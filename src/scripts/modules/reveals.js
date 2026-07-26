/* ============================================================
   FIDARMAHOON · MODULE · REVEAL ANIMATIONS
   Scroll-triggered content reveals using GSAP
   ============================================================ */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getLenis } from './smooth-scroll.js';

gsap.registerPlugin(ScrollTrigger);

// Only hide [data-reveal] content (see _motion.css) once this module has
// actually loaded — guarantees content can't be stuck invisible if GSAP
// fails to load.
document.documentElement.classList.add('reveal-armed');

/* ─── BRIDGE LENIS WITH SCROLLTRIGGER ────────────────── 
   ScrollTrigger needs to know when Lenis has scrolled
   ──────────────────────────────────────────────────────── */

const bridgeLenisToScrollTrigger = () => {
  const lenis = getLenis();
  if (!lenis) return;

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);
};

/* ─── REVEAL: SINGLE ELEMENT ─────────────────────────── 
   Used for [data-reveal] elements — they drift up 16px
   and fade to full opacity over 1000ms
   ──────────────────────────────────────────────────────── */

const initSingleReveals = () => {
  const elements = document.querySelectorAll('[data-reveal]');

  elements.forEach((el) => {
    // Read optional data attributes
    const delay = parseFloat(el.dataset.revealDelay) || 0;
    const distance = parseInt(el.dataset.revealDistance, 10) || 16;
    const duration = parseFloat(el.dataset.revealDuration) || 1.0;

    gsap.fromTo(
      el,
      {
        opacity: 0,
        y: distance,
      },
      {
        opacity: 1,
        y: 0,
        duration,
        delay,
        ease: 'power3.out', // ease-out-quart equivalent
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
};

/* ─── REVEAL: STAGGERED CHILDREN ─────────────────────── 
   Used for [data-reveal-stagger] containers — each child
   reveals 60ms after the previous
   ──────────────────────────────────────────────────────── */

const initStaggerReveals = () => {
  const containers = document.querySelectorAll('[data-reveal-stagger]');

  containers.forEach((container) => {
    const children = Array.from(container.children);
    const staggerDelay = parseFloat(container.dataset.revealStagger) || 0.06;
    const distance = parseInt(container.dataset.revealDistance, 10) || 16;

    gsap.fromTo(
      children,
      {
        opacity: 0,
        y: distance,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        ease: 'power3.out',
        stagger: staggerDelay,
        scrollTrigger: {
          trigger: container,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
};

/* ─── PARALLAX: HERO & FEATURE IMAGES ────────────────── 
   Subtle vertical drift on scroll — establishes depth
   ──────────────────────────────────────────────────────── */

const initParallax = () => {
  const elements = document.querySelectorAll('[data-parallax]');

  elements.forEach((el) => {
    const speed = parseFloat(el.dataset.parallax) || -8; // % offset

    gsap.fromTo(
      el,
      {
        yPercent: 0,
      },
      {
        yPercent: speed,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5, // Smooth interpolation matching Lenis tempo
        },
      }
    );
  });
};

/* ─── HERO TITLE: SLIGHTLY ELEVATED REVEAL ───────────── 
   Special treatment for the homepage hero
   ──────────────────────────────────────────────────────── */

const initHeroReveal = () => {
  const heroText = document.querySelector('.hero__text');
  const heroImage = document.querySelector('.hero__image');
  if (!heroText && !heroImage) return;

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    delay: 0.2, // Page entry pause
  });

  if (heroText) {
    const heroChildren = heroText.children;
    tl.fromTo(
      heroChildren,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.08,
      },
      0
    );
  }

  if (heroImage) {
    tl.fromTo(
      heroImage,
      { opacity: 0, scale: 1.04, clipPath: 'inset(20% 0% 0% 0%)' },
      {
        opacity: 1,
        scale: 1.0,
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.6,
        ease: 'expo.out',
      },
      0.1
    );
  }
};

/* ─── PROJECT TILE IMAGE: SCROLL-LINKED SCALE ─────────── 
   Tiles in the archive get a subtle scale-on-scroll effect
   that adds depth without being theatrical
   ──────────────────────────────────────────────────────── */

const initProjectTileMotion = () => {
  const tiles = document.querySelectorAll('.project__image img');

  tiles.forEach((img) => {
    gsap.fromTo(
      img,
      { scale: 1.08 },
      {
        scale: 1.0,
        ease: 'none',
        scrollTrigger: {
          trigger: img.closest('.project'),
          start: 'top bottom',
          end: 'bottom center',
          scrub: 1,
        },
      }
    );
  });
};

/* ─── NAV BACKGROUND ON SCROLL ───────────────────────── 
   Subtle progress indicator
   ──────────────────────────────────────────────────────── */

const initNavScrollProgress = () => {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  // Create progress bar if it doesn't exist
  let progress = nav.querySelector('.nav__progress');
  if (!progress) {
    progress = document.createElement('div');
    progress.className = 'nav__progress';
    progress.style.cssText = `
      position: absolute;
      bottom: 0;
      inset-inline-start: 0;
      height: 0.5px;
      background: var(--ink);
      width: 0%;
      transform-origin: left center;
      pointer-events: none;
    `;
    nav.appendChild(progress);
  }

  ScrollTrigger.create({
    trigger: 'main',
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      const pct = self.progress * 100;
      progress.style.width = `${pct}%`;
    },
  });
};

/* ─── PUBLIC INIT ────────────────────────────────────── */

export const initReveals = () => {
  // Respect reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Show everything immediately
    document.querySelectorAll('[data-reveal], [data-reveal-stagger] > *').forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  bridgeLenisToScrollTrigger();
  initSingleReveals();
  initStaggerReveals();
  initParallax();
  initHeroReveal();
  initProjectTileMotion();
  initNavScrollProgress();

  // Refresh ScrollTrigger after fonts load (prevents layout shift)
  document.fonts?.ready.then(() => {
    ScrollTrigger.refresh();
  });
};

/* ─── REFRESH HELPER ──────────────────────────────────── 
   Call when content changes (e.g. archive filter)
   ──────────────────────────────────────────────────────── */

export const refreshReveals = () => {
  ScrollTrigger.refresh();
};
