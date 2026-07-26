/* ============================================================
   FIDARMAHOON · MODULE · SMOOTH SCROLL
   Lenis momentum-based smooth scrolling
   ============================================================ */

import Lenis from 'lenis';

let lenis = null;

/* ─── INIT ──────────────────────────────────────────────
   Tuned for cinematic feel — slightly slower than default
   ──────────────────────────────────────────────────────── */

export const initSmoothScroll = () => {
  // Respect reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return null;
  }

  lenis = new Lenis({
    duration: 1.4,                    // Longer than default 1.2 — more cinematic
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom expo-out
    direction: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1.0,             // Standard wheel sensitivity
    touchMultiplier: 1.5,             // Slightly amplified for touch devices
    infinite: false,
  });

  /* ─── RAF LOOP ──────────────────────────────────────── */

  const raf = (time) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);

  /* ─── HASH NAVIGATION SUPPORT ───────────────────────── */
  // Lenis intercepts anchor links and animates to them

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#' || !targetId) return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, {
          offset: -80,                // Account for fixed nav
          duration: 1.6,
        });
      }
    });
  });

  return lenis;
};

/* ─── PUBLIC HELPERS ───────────────────────────────────
   Other modules can call these to control scroll
   ──────────────────────────────────────────────────────── */

export const getLenis = () => lenis;

export const scrollTo = (target, options = {}) => {
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.4, ...options });
  } else {
    // Fallback to native scrollIntoView
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: 'smooth' });
  }
};

export const stopScroll = () => lenis?.stop();
export const startScroll = () => lenis?.start();
