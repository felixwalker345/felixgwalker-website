// Slow, faint cell pattern behind the whole page.
// Uses the CELLS effect from Vanta.js (MIT) running on three.js (MIT), tinted with the site's gold and blue.
// As you scroll, the pattern drifts slowly behind the page and sways sideways,
// and the patch of the page where it shows travels round the screen: top, right, bottom, left, and back.
// With a mouse, the cell walls brighten a little around the pointer.
// Skipped for reduced motion and data saver. Phones render it at a lower resolution to save battery.

type Uniform<T> = { value: T };
type Effect = {
  setOptions: (o: Record<string, unknown>) => void;
  destroy: () => void;
  uniforms: Record<string, Uniform<unknown>>;
  scene: { children: { material?: { fragmentShader: string; needsUpdate: boolean } }[] };
};

const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

// The shader draws light cell walls on black, so only the walls carry colour.
// Dark mode screens it straight onto the page. Light mode inverts it in CSS,
// so the light-mode value is the inverse of the gold you see.
const palette = () =>
  root.dataset.theme === 'dark' ? { color1: 0x000000, color2: 0x7a5a1c } : { color1: 0x000000, color2: 0x3672e0 };

const PARALLAX = 0.14; // pattern speed as a fraction of scroll speed
const SWAY = 60; // sideways drift of the pattern, in CSS pixels
const LOOP = 5200; // pixels of scrolling for the visible patch to go once round the screen
const GLOW_RADIUS = 240; // reach of the brightening around the pointer, in CSS pixels
const hover = matchMedia('(hover: hover) and (pointer: fine)').matches;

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

  // Extra uniforms: a pixel offset so the pattern can move independently of the page,
  // and a pointer position and strength for the glow.
  const offset = new THREE.Vector2(0, 0);
  const pointer = new THREE.Vector2(-9999, -9999);
  const glow = { value: 0 };
  const radius = { value: GLOW_RADIUS };
  Object.assign(effect.uniforms, { uOffset: { value: offset }, uPointer: { value: pointer }, uGlow: glow, uRadius: radius });
  const material = effect.scene.children.find((c) => c.material)?.material;
  if (material) {
    material.fragmentShader = material.fragmentShader
      .replace('uniform float iTime;', 'uniform float iTime;\nuniform vec2 uOffset;\nuniform vec2 uPointer;\nuniform float uGlow;\nuniform float uRadius;')
      .replace('fworley(uv * iResolution.xy / 1500.0)', 'fworley((gl_FragCoord.xy + uOffset) / 1500.0)')
      // A stronger pulse through the cell walls than the original.
      .replace('0.15 * sin(iTime * 2.0', '0.26 * sin(iTime * 2.0')
      // The original fades towards the bottom left of the screen; even it out so the pattern shows wherever the patch goes,
      // and brighten the walls near the pointer.
      .replace(
        't *= exp(-length2(abs(0.7*uv - 1.0)));',
        't *= 0.74 + uGlow * 0.42 * exp(-length2((gl_FragCoord.xy - uPointer) / uRadius));',
      );
    material.needsUpdate = true;
  }

  const canvas = host.querySelector('canvas');
  let current = scrollY;
  let mouse = { x: -9999, y: -9999, on: 0 };
  let seen = { x: -9999, y: -9999 };
  let raf = 0;
  const near = (a: number, b: number, e: number) => Math.abs(a - b) < e;
  const frame = () => {
    const target = scrollY;
    current += (target - current) * 0.06;
    if (near(target, current, 0.5)) current = target;

    // Canvas pixels per CSS pixel, and where the canvas sits on screen.
    const px = canvas ? canvas.width / Math.max(canvas.clientWidth, 1) : 1;
    const box = canvas?.getBoundingClientRect();

    // Pattern: drifts up far more slowly than the page, and sways gently from side to side.
    offset.set(Math.sin(current / 1600) * SWAY * px, -current * PARALLAX * px);

    // Visible patch: starts top centre, then circles the screen as you read down the page.
    const a = (current / LOOP) * Math.PI * 2;
    host.style.setProperty('--mx', `${50 + 38 * Math.sin(a)}%`);
    host.style.setProperty('--my', `${50 * (1 - Math.cos(a))}%`);

    // Glow: follows the pointer with a little lag, and fades in and out.
    seen.x += (mouse.x - seen.x) * 0.18;
    seen.y += (mouse.y - seen.y) * 0.18;
    glow.value += (mouse.on - glow.value) * 0.08;
    if (box) pointer.set((seen.x - box.left) * px, (box.bottom - seen.y) * px);
    radius.value = GLOW_RADIUS * px;

    const settled = current === target && near(seen.x, mouse.x, 0.5) && near(seen.y, mouse.y, 0.5) && near(glow.value, mouse.on, 0.01);
    raf = settled ? 0 : requestAnimationFrame(frame);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', kick);
  if (hover) {
    addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (mouse.on === 0 && seen.x < -9000) seen = { x: e.clientX, y: e.clientY };
      mouse = { x: e.clientX, y: e.clientY, on: 1 };
      kick();
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => { mouse.on = 0; kick(); });
  }
  frame();

  requestAnimationFrame(() => host.classList.add('on'));
  new MutationObserver(() => effect.setOptions(palette())).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
}

if (!calm && !saveData) {
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback;
  idle ? idle(() => start()) : setTimeout(start, 400);
}
