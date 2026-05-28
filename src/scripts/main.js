import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = window.innerWidth < 768;

/* ── Smooth scroll (desktop only; mobile uses native) ── */

let lenis = null;

if (!isMobile && !prefersReducedMotion) {
  lenis = new Lenis({
    duration: 1.8,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.9,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);
}

/* ── Hero entrance ── */

const heroEls = document.querySelectorAll('.hero-animate');

if (heroEls.length) {
  if (prefersReducedMotion) {
    gsap.fromTo(heroEls, { opacity: 0 }, {
      opacity: 1, duration: 0.8, stagger: 0.12, delay: 0.15, ease: 'power2.out',
    });
  } else {
    gsap.fromTo(heroEls, { opacity: 0, y: 22 }, {
      opacity: 1, y: 0, duration: 0.9, stagger: 0.13, delay: 0.2,
      ease: 'power3.out',
    });
  }
}

const scrollIndicator = document.querySelector('.hero-scroll-indicator');
if (scrollIndicator) {
  gsap.to(scrollIndicator, { opacity: 0.45, duration: 0.6, delay: 1.6, ease: 'power2.out' });
}

/* ── Strand setup ── */

const strandLetters = [...document.querySelectorAll('.strand-letter')];
const sections = [...document.querySelectorAll('section[data-section]')];

// Start all strand letters hidden; JS reveals them on scroll
gsap.set(strandLetters, { opacity: 0, ...(prefersReducedMotion ? {} : { y: 8 }) });

function setActiveStrand(index) {
  strandLetters.forEach((l, i) => {
    l.classList.toggle('is-active', i === index);
  });
}

/* ── Per-section animations ── */

sections.forEach((section, i) => {
  const letter = strandLetters[i];

  // Section content reveal
  const revealEls = section.querySelectorAll('.reveal');
  if (revealEls.length) {
    const from = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 };
    const to   = prefersReducedMotion
      ? { opacity: 1, duration: 0.7, stagger: 0.06, ease: 'power2.out' }
      : { opacity: 1, y: 0, duration: 0.85, stagger: 0.09, ease: 'power3.out' };

    gsap.set(revealEls, from);

    ScrollTrigger.create({
      trigger: section,
      start: 'top 78%',
      once: true,
      onEnter: () => gsap.to(revealEls, to),
    });
  }

  // Strand letter reveal (triggered slightly earlier than content)
  if (letter) {
    ScrollTrigger.create({
      trigger: section,
      start: 'top 62%',
      once: true,
      onEnter: () => {
        gsap.to(letter, {
          opacity: 1, y: 0, duration: 0.7,
          ease: 'power3.out',
        });
      },
    });

    // Active state: whichever section straddles the viewport midpoint
    ScrollTrigger.create({
      trigger: section,
      start: 'top 50%',
      end: 'bottom 50%',
      onEnter:      () => setActiveStrand(i),
      onEnterBack:  () => setActiveStrand(i),
    });
  }
});

/* ── Strand letter click / keyboard scroll-to ── */

strandLetters.forEach((letter) => {
  const targetId = letter.dataset.target;

  const scrollTo = () => {
    const target = document.getElementById(targetId);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, {
        duration: 2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  letter.addEventListener('click', scrollTo);

  letter.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      scrollTo();
    }
  });
});
