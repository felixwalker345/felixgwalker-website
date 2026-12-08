// Slow, faint cell pattern behind the whole page.
// Uses the CELLS effect from Vanta.js (MIT) running on three.js (MIT), tinted with the site's gold and blue.
// The shader is adjusted so the cells jostle and reshape one another, the pattern drifts slowly as you scroll,
// and, with a mouse, the cells under the pointer swell and press into their neighbours while their walls
// turn from gold to violet, then settle back when the pointer moves away.
// The animation's clock carries over between pages, so it continues rather than restarting on each one.
// Skipped for reduced motion and data saver. Phones render it at a lower resolution to save battery.

type Uniform<T> = { value: T };
type Vec3 = { set: (x: number, y: number, z: number) => void };
type Effect = {
  setOptions: (o: Record<string, unknown>) => void;
  destroy: () => void;
  uniforms: Record<string, Uniform<unknown>>;
  scene: { children: { material?: { fragmentShader: string; needsUpdate: boolean } }[] };
};

const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
const hover = matchMedia('(hover: hover) and (pointer: fine)').matches;
const dark = () => root.dataset.theme === 'dark';

// The shader draws light cell walls on black, so only the walls carry colour.
// Dark mode screens it straight onto the page. Light mode inverts it in CSS,
// so every light-mode value is the inverse of the colour you see.
const palette = () => (dark() ? { color1: 0x000000, color2: 0x7a5a1c } : { color1: 0x000000, color2: 0x3672e0 });
// Pointer highlight: violet at the centre, warm gold towards the edge.
const highlight = () =>
  dark()
    ? { centre: 0x7550d6, edge: 0xc4974e } // violet and gold
    : { centre: 0x75aa17, edge: 0x3f75c5 }; // inverses of #8a55e8 violet and #c08a3a gold

const PARALLAX = 0.14; // pattern speed as a fraction of scroll speed
const SWAY = 60; // sideways drift of the pattern, in CSS pixels
const SPEED = 0.45; // the effect's own animation speed
const CLOCK = 'cells-clock'; // sessionStorage key for carrying the animation's clock between pages
const GLOW_RADIUS = 240; // reach of the pointer highlight, in CSS pixels
const SWELL = 0.2; // how much the cells under the pointer grow: 0.2 makes them about 1.25 times larger
const SWELL_RADIUS = 120; // reach of the swelling, in CSS pixels

// The cells' own changes: seed points that drift so neighbouring cells push and reshape each other,
// a stronger pulse through the walls, an even brightness across the screen, and the pointer highlight.
const patchShader = (src: string) =>
  src
    .replace('uniform float iTime;', 'uniform float iTime;\nuniform float uPx;\nuniform vec2 uOffset;\nuniform vec2 uPointer;\nuniform float uGlow;\nuniform float uRadius;\nuniform vec3 uHiCentre;\nuniform vec3 uHiEdge;')
    // Work in CSS pixels, not screen pixels, so the pattern looks the same on phones and high-density screens.
    // The original pulse used screen proportions, which on a narrow, dense phone screen squeezed it into diagonal stripes.
    .replace(
      'vec2 uv = gl_FragCoord.xy / iResolution.xy;\n    float timeOffset =  0.15 * sin(iTime * 2.0 + 10.0*(uv.x - uv.y));',
      'vec2 css = gl_FragCoord.xy / uPx;\n    float timeOffset = 0.2 * sin(iTime * 2.0 + 0.008 * (css.x - css.y));',
    )
    .replace(
      'd = min(d, length2(p - tp - vec2(noise(tp))));',
      'float n = noise(tp);\n            vec2 seed = vec2(n, noise(tp + 7.31)) + 0.24 * sin(iTime * 0.9 + 6.2831 * vec2(n, noise(tp + 3.17)));\n            d = min(d, length2(p - tp - seed));',
    )
    // Swell: magnify the pattern around the pointer. Cells near it grow, and the ring around them is
    // squeezed, so they push into their neighbours. Strength follows uGlow, so it eases in and out.
    .replace(
      'void main() {',
      `vec2 swell(vec2 q) {\n    vec2 c = (uPointer + uOffset) / 1500.0;\n    vec2 dq = q - c;\n    float r = uRadius * ${(SWELL_RADIUS / GLOW_RADIUS).toFixed(3)} / 1500.0;\n    float k = uGlow * ${SWELL.toFixed(2)} * exp(-dot(dq, dq) / (r * r));\n    return c + dq * (1.0 - k);\n}\n\nvoid main() {`,
    )
    .replace('fworley(uv * iResolution.xy / 1500.0)', 'fworley(swell((gl_FragCoord.xy / uPx + uOffset) / 1500.0))')
    .replace(
      't *= exp(-length2(abs(0.7*uv - 1.0)));',
      'vec2 here = gl_FragCoord.xy / uPx;\n    float g = uGlow * exp(-length2((here - uPointer) / uRadius));\n    float core = exp(-length2((here - uPointer) / (uRadius * 0.55)));\n    t *= 0.74 + g * 0.16;',
    )
    .replace('vec3 c2 = color2 * tExp;', 'vec3 c2 = mix(color2, mix(uHiEdge, uHiCentre, core), g * 0.6) * tExp;');

async function start() {
  const host = document.createElement('div');
  host.className = 'cells';
  host.setAttribute('aria-hidden', 'true');
  document.body.prepend(host);

  const THREE = await import('three');
  (window as unknown as { THREE: unknown }).THREE = THREE;
  const CELLS = (await import('vanta/dist/vanta.cells.min.js')).default as (o: Record<string, unknown>) => Effect;

  let effect: Effect;
  try {
    effect = CELLS({
      el: host,
      THREE,
      mouseControls: false,
      touchControls: false,
      gyroControls: false,
      size: 1.6,
      speed: SPEED,
      scale: 1,
      scaleMobile: 2,
      ...palette(),
    });
  } catch {
    host.remove(); // No WebGL: keep the static backdrop.
    return;
  }

  // Pick the animation up where the last page left it, allowing for the time spent loading this one.
  const clock = effect as unknown as { t2: number };
  let carried = false;
  try {
    const saved = JSON.parse(sessionStorage.getItem(CLOCK) ?? 'null') as { t2: number; at: number } | null;
    if (saved && Number.isFinite(saved.t2)) {
      const frames = Math.min(Math.max((Date.now() - saved.at) / (1000 / 60), 0), 60 * 60 * 30);
      clock.t2 = saved.t2 + frames * SPEED;
      carried = true;
    }
  } catch { /* storage unavailable: start fresh */ }
  const save = () => {
    try { sessionStorage.setItem(CLOCK, JSON.stringify({ t2: clock.t2, at: Date.now() })); } catch { /* ignore */ }
  };
  addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });

  const offset = new THREE.Vector2(0, 0);
  const pointer = new THREE.Vector2(-9999, -9999);
  const glow = { value: 0 };
  const radius = { value: GLOW_RADIUS };
  const pxRatio = { value: 1 };
  const hiCentre: Vec3 = new THREE.Vector3();
  const hiEdge: Vec3 = new THREE.Vector3();
  const setHighlight = () => {
    const h = highlight();
    const a = new THREE.Color(h.centre);
    const b = new THREE.Color(h.edge);
    hiCentre.set(a.r, a.g, a.b);
    hiEdge.set(b.r, b.g, b.b);
  };
  setHighlight();
  Object.assign(effect.uniforms, {
    uOffset: { value: offset },
    uPointer: { value: pointer },
    uGlow: glow,
    uRadius: radius,
    uPx: pxRatio,
    uHiCentre: { value: hiCentre },
    uHiEdge: { value: hiEdge },
  });
  const material = effect.scene.children.find((c) => c.material)?.material;
  if (material) {
    material.fragmentShader = patchShader(material.fragmentShader);
    material.needsUpdate = true;
  }

  const canvas = host.querySelector('canvas');
  let current = scrollY;
  let mouse = { x: -9999, y: -9999, on: 0 };
  let seen = { x: -9999, y: -9999 };

  const frame = () => {
    current += (scrollY - current) * 0.06;

    // Canvas pixels per CSS pixel, and where the canvas sits on screen. The shader works in CSS pixels.
    pxRatio.value = canvas ? canvas.width / Math.max(canvas.clientWidth, 1) : 1;
    const box = canvas?.getBoundingClientRect();

    // Pattern: drifts up far more slowly than the page, and sways gently from side to side.
    offset.set(Math.sin(current / 1600) * SWAY, -current * PARALLAX);

    // Pointer highlight: follows with a little lag, and fades in and out.
    seen.x += (mouse.x - seen.x) * 0.18;
    seen.y += (mouse.y - seen.y) * 0.18;
    glow.value += (mouse.on - glow.value) * 0.07;
    if (box) pointer.set(seen.x - box.left, box.bottom - seen.y);

    requestAnimationFrame(frame);
  };

  if (hover) {
    addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse') return;
        if (mouse.on === 0 && glow.value < 0.02) seen = { x: e.clientX, y: e.clientY };
        mouse = { x: e.clientX, y: e.clientY, on: 1 };
      },
      { passive: true },
    );
    root.addEventListener('mouseleave', () => {
      mouse.on = 0;
    });
  }
  requestAnimationFrame(frame);

  // Fade in on the first page of a visit; on later pages it is simply there.
  if (carried) host.classList.add('instant');
  requestAnimationFrame(() => host.classList.add('on'));
  new MutationObserver(() => {
    effect.setOptions(palette());
    setHighlight();
  }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
}

if (!calm && !saveData) {
  let returning = false;
  try { returning = sessionStorage.getItem(CLOCK) !== null; } catch { /* ignore */ }
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback;
  if (returning) start();
  else idle ? idle(() => start()) : setTimeout(start, 400);
}
