// Slow, faint cell pattern behind the whole page.
// Uses the CELLS effect from Vanta.js (MIT) running on three.js (MIT), tinted with the site's gold and blue.
// As you scroll, the pattern drifts at about a third of the scroll speed and sways sideways,
// and the patch of the page where it shows travels round the screen: top, right, bottom, left, and back.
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

const PARALLAX = 0.32; // pattern speed as a fraction of scroll speed
const SWAY = 110; // sideways drift of the pattern, in CSS pixels
const LOOP = 3200; // pixels of scrolling for the visible patch to go once round the screen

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

  // Give the shader a pixel offset so the pattern can move independently of the page.
  const offset = new THREE.Vector2(0, 0);
  effect.uniforms.uOffset = { value: offset };
  const material = effect.scene.children.find((c) => c.material)?.material;
  if (material) {
    material.fragmentShader = material.fragmentShader
      .replace('uniform float iTime;', 'uniform float iTime;\nuniform vec2 uOffset;')
      .replace('fworley(uv * iResolution.xy / 1500.0)', 'fworley((gl_FragCoord.xy + uOffset) / 1500.0)')
      // The original fades towards the bottom left of the screen; even it out so the pattern shows wherever the patch goes.
      .replace('t *= exp(-length2(abs(0.7*uv - 1.0)));', 't *= 0.62;');
    material.needsUpdate = true;
  }

  const canvas = host.querySelector('canvas');
  let current = scrollY;
  let raf = 0;
  const frame = () => {
    const target = scrollY;
    current += (target - current) * 0.09;
    if (Math.abs(target - current) < 0.5) current = target;

    // Pattern: drifts up more slowly than the page, and sways from side to side.
    const px = canvas ? canvas.width / Math.max(canvas.clientWidth, 1) : 1;
    offset.set(Math.sin(current / 900) * SWAY * px, -current * PARALLAX * px);

    // Visible patch: starts top centre, then circles the screen as you read down the page.
    const a = (current / LOOP) * Math.PI * 2;
    host.style.setProperty('--mx', `${50 + 38 * Math.sin(a)}%`);
    host.style.setProperty('--my', `${50 * (1 - Math.cos(a))}%`);

    raf = current === target ? 0 : requestAnimationFrame(frame);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', kick);
  frame();

  requestAnimationFrame(() => host.classList.add('on'));
  new MutationObserver(() => effect.setOptions(palette())).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
}

if (!calm && !saveData) {
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback;
  idle ? idle(() => start()) : setTimeout(start, 400);
}
