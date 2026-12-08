// Floating scrollbar for mouse and trackpad screens.
// The browser's own bar is hidden only once this has loaded, so without JavaScript the styled native bar remains.
// It appears while you scroll and fades out shortly after you stop. Moving the pointer to the right edge brings it back
// so it can be dragged, and clicking the rail jumps to that point in the page.

const fine = matchMedia('(hover: hover) and (pointer: fine)');
const root = document.documentElement;

function start() {
  const rail = document.createElement('div');
  rail.className = 'rail';
  rail.setAttribute('aria-hidden', 'true');
  const thumb = document.createElement('div');
  thumb.className = 'rail-thumb';
  rail.append(thumb);
  document.body.append(rail);
  root.classList.add('has-rail');

  let thumbH = 0;
  let travel = 0; // how far the thumb can move, in pixels
  let range = 0; // how far the page can scroll, in pixels
  let hideTimer = 0;
  let drag: { y: number; top: number } | null = null;

  const measure = () => {
    range = root.scrollHeight - innerHeight;
    rail.hidden = range < 2;
    const railH = rail.clientHeight;
    thumbH = Math.max(44, Math.round((railH * innerHeight) / root.scrollHeight));
    travel = Math.max(railH - thumbH, 1);
    thumb.style.height = `${thumbH}px`;
    place();
  };
  const place = () => {
    const y = range > 0 ? (scrollY / range) * travel : 0;
    thumb.style.transform = `translateY(${Math.round(y)}px)`;
  };
  const show = () => {
    rail.classList.add('is-visible');
    clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => {
      if (!drag && !rail.matches(':hover')) rail.classList.remove('is-visible');
    }, 900);
  };

  addEventListener('scroll', () => { place(); show(); }, { passive: true });
  addEventListener('resize', measure);
  new ResizeObserver(measure).observe(document.body);

  // Near the right edge, bring the bar back so it can be grabbed.
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && e.clientX >= innerWidth - 24) show(); }, { passive: true });
  rail.addEventListener('pointerleave', show);

  thumb.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    drag = { y: e.clientY, top: scrollY };
    thumb.setPointerCapture(e.pointerId);
    rail.classList.add('is-dragging');
    root.classList.add('rail-dragging');
  });
  thumb.addEventListener('pointermove', (e) => {
    if (!drag) return;
    window.scrollTo({ top: drag.top + ((e.clientY - drag.y) * range) / travel, behavior: 'instant' as ScrollBehavior });
  });
  const release = () => {
    if (!drag) return;
    drag = null;
    rail.classList.remove('is-dragging');
    root.classList.remove('rail-dragging');
    show();
  };
  thumb.addEventListener('pointerup', release);
  thumb.addEventListener('pointercancel', release);

  // Clicking the rail above or below the thumb jumps there.
  rail.addEventListener('pointerdown', (e) => {
    if (e.target !== rail || e.button !== 0) return;
    const y = e.clientY - rail.getBoundingClientRect().top - thumbH / 2;
    window.scrollTo({ top: (Math.min(Math.max(y, 0), travel) / travel) * range, behavior: 'smooth' });
  });

  measure();
}

if (fine.matches) start();
