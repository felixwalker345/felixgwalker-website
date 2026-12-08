// Slow, faint cell pattern behind page headers.
// Uses the CELLS effect from Vanta.js (MIT) running on three.js (MIT), tinted with the site's gold and blue.
// Skipped for reduced motion and data saver. Phones render it at a lower resolution to save battery.

type Effect = { setOptions: (o: Record<string, unknown>) => void; destroy: () => void };

const backdrop = document.querySelector<HTMLElement>('.backdrop');
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

// The shader draws light cell walls on black, so only the walls carry colour.
// Dark mode screens it straight onto the page. Light mode inverts it in CSS,
// so the light-mode value is the inverse of the gold you see.
const palette = () =>
  root.dataset.theme === 'dark' ? { color1: 0x000000, color2: 0x7a5a1c } : { color1: 0x000000, color2: 0x3672e0 };

async function start() {
  if (!backdrop) return;
  const host = document.createElement('div');
  host.className = 'cells';
  host.setAttribute('aria-hidden', 'true');
  backdrop.prepend(host);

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
  requestAnimationFrame(() => host.classList.add('on'));

  new MutationObserver(() => effect.setOptions(palette())).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
}

if (backdrop && !calm && !saveData) {
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback;
  idle ? idle(() => start()) : setTimeout(start, 400);
}
