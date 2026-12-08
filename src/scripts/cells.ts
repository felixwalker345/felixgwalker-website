// Slow, faint cell pattern behind the whole page.
// Uses the CELLS effect from Vanta.js (MIT) running on three.js (MIT), tinted with the site's gold and blue.
// The shader is adjusted so the cells jostle and reshape one another, the pattern drifts slowly as you scroll,
// the patch where it shows wanders the screen along an irregular, wavy path, and, with a mouse,
// the cell walls near the pointer turn from gold to violet and fade back when the pointer leaves.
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
    ? { centre: 0x8f5cff, edge: 0xe8b35a } // violet and gold
    : { centre: 0x8fd31a, edge: 0x4a8ae6 }; // inverses of #7029e5 violet and #b5751a gold

const PARALLAX = 0.14; // pattern speed as a fraction of scroll speed
const SWAY = 60; // sideways drift of the pattern, in CSS pixels
const WANDER_SCROLL = 1100; // pixels of scrolling per radian along the patch's path
const WANDER_TIME = 0.045; // radians per second the path also advances on its own
const GLOW_RADIUS = 240; // reach of the pointer highlight, in CSS pixels

// The cells' own changes: seed points that drift so neighbouring cells push and reshape each other,
// a stronger pulse through the walls, an even brightness across the screen, and the pointer highlight.
const patchShader = (src: string) =>
  src
    .replace('uniform float iTime;', 'uniform float iTime;\nuniform vec2 uOffset;\nuniform vec2 uPointer;\nuniform float uGlow;\nuniform float uRadius;\nuniform vec3 uHiCentre;\nuniform vec3 uHiEdge;')
    .replace(
      'd = min(d, length2(p - tp - vec2(noise(tp))));',
      'float n = noise(tp);\n            vec2 seed = vec2(n, noise(tp + 7.31)) + 0.24 * sin(iTime * 0.9 + 6.2831 * vec2(n, noise(tp + 3.17)));\n            d = min(d, length2(p - tp - seed));',
    )
    .replace('0.15 * sin(iTime * 2.0', '0.26 * sin(iTime * 2.0')
    .replace('fworley(uv * iResolution.xy / 1500.0)', 'fworley((gl_FragCoord.xy + uOffset) / 1500.0)')
    .replace(
      't *= exp(-length2(abs(0.7*uv - 1.0)));',
      'float g = uGlow * exp(-length2((gl_FragCoord.xy - uPointer) / uRadius));\n    float core = exp(-length2((gl_FragCoord.xy - uPointer) / (uRadius * 0.55)));\n    t *= 0.74 + g * 0.3;',
    )
    .replace('vec3 c2 = color2 * tExp;', 'vec3 c2 = mix(color2, mix(uHiEdge, uHiCentre, core), g) * tExp;');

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
      speed: 0.45,
      scale: 1,
      scaleMobile: 2,
      ...palette(),
    });
  } catch {
    host.remove(); // No WebGL: keep the static backdrop.
    return;
  }

  const offset = new THREE.Vector2(0, 0);
  const pointer = new THREE.Vector2(-9999, -9999);
  const glow = { value: 0 };
  const radius = { value: GLOW_RADIUS };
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
    uHiCentre: { value: hiCentre },
    uHiEdge: { value: hiEdge },
  });
  const material = effect.scene.children.find((c) => c.material)?.material;
  if (material) {
    material.fragmentShader = patchShader(material.fragmentShader);
    material.needsUpdate = true;
  }

  const canvas = host.querySelector('canvas');
  const began = performance.now();
  let current = scrollY;
  let mouse = { x: -9999, y: -9999, on: 0 };
  let seen = { x: -9999, y: -9999 };

  const frame = (now: number) => {
    current += (scrollY - current) * 0.06;

    // Canvas pixels per CSS pixel, and where the canvas sits on screen.
    const px = canvas ? canvas.width / Math.max(canvas.clientWidth, 1) : 1;
    const box = canvas?.getBoundingClientRect();

    // Pattern: drifts up far more slowly than the page, and sways gently from side to side.
    offset.set(Math.sin(current / 1600) * SWAY * px, -current * PARALLAX * px);

    // Visible patch: wanders the screen along a wavy, never-repeating path, driven by scrolling and, slowly, by time.
    // Unrelated frequencies keep it from settling into a loop. It starts near the top centre.
    const a = current / WANDER_SCROLL + ((now - began) / 1000) * WANDER_TIME;
    const x = 50 + 30 * Math.sin(0.83 * a) + 12 * Math.sin(2.31 * a + 0.4 * Math.sin(0.37 * a));
    const y = 45 - 26 * Math.cos(0.61 * a) - 14 * Math.cos(1.73 * a + 0.5 * Math.sin(0.29 * a));
    host.style.setProperty('--mx', `${x}%`);
    host.style.setProperty('--my', `${Math.max(2, Math.min(98, y))}%`);

    // Pointer highlight: follows with a little lag, and fades in and out.
    seen.x += (mouse.x - seen.x) * 0.18;
    seen.y += (mouse.y - seen.y) * 0.18;
    glow.value += (mouse.on - glow.value) * 0.07;
    if (box) pointer.set((seen.x - box.left) * px, (box.bottom - seen.y) * px);
    radius.value = GLOW_RADIUS * px;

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

  requestAnimationFrame(() => host.classList.add('on'));
  new MutationObserver(() => {
    effect.setOptions(palette());
    setHighlight();
  }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
}

if (!calm && !saveData) {
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback;
  idle ? idle(() => start()) : setTimeout(start, 400);
}
