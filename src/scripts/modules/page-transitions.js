/* ============================================================
   FIDARMAHOON · MODULE · PAGE TRANSITIONS
   Cinematic transitions between routes
   ============================================================ */

import { gsap } from 'gsap';

/* ─── CREATE THE VEIL ──────────────────────────────────
   A paper-colored panel that wipes across the screen
   ──────────────────────────────────────────────────────── */

const createVeil = () => {
  let veil = document.querySelector('.page-veil');
  if (!veil) {
    veil = document.createElement('div');
    veil.className = 'page-veil';
    document.body.appendChild(veil);
  }
  return veil;
};

/* ─── ENTRY: REVEAL THE PAGE ───────────────────────────
   On page load, the veil retracts from bottom-to-top
   This is the "curtain rising" moment
   ──────────────────────────────────────────────────────── */

const animatePageEntry = () => {
  const veil = createVeil();
  gsap.set(veil, {
    scaleY: 1,
    transformOrigin: 'top',
  });

  gsap.to(veil, {
    scaleY: 0,
    duration: 1.2,
    ease: 'expo.out',
    transformOrigin: 'bottom',
    onComplete: () => {
      gsap.set(veil, { scaleY: 0 });
    },
  });
};

/* ─── EXIT: HIDE BEFORE NAVIGATION ─────────────────────
   When the user clicks an internal link, the veil rises
   from bottom-to-top before the actual navigation happens
   ──────────────────────────────────────────────────────── */

const animatePageExit = (href) => {
  const veil = createVeil();

  gsap.set(veil, {
    scaleY: 0,
    transformOrigin: 'bottom',
  });

  gsap.to(veil, {
    scaleY: 1,
    duration: 0.8,
    ease: 'expo.inOut',
    transformOrigin: 'bottom',
    onComplete: () => {
      window.location.href = href;
    },
  });
};

/* ─── INTERCEPT INTERNAL LINKS ─────────────────────────
   For every same-origin link, intercept the click and
   trigger the exit animation before navigating.
   External links and special URLs bypass this.
   ──────────────────────────────────────────────────────── */

const interceptInternalLinks = () => {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href) return;

    // Bypass conditions
    if (
      href.startsWith('#') || // Hash links
      href.startsWith('mailto:') || // Email
      href.startsWith('tel:') || // Phone
      href.startsWith('http') && !href.includes(window.location.host) || // External
      link.target === '_blank' || // New tab
      link.hasAttribute('download') || // Download
      e.metaKey || e.ctrlKey || e.shiftKey // Modifier keys
    ) {
      return;
    }

    e.preventDefault();
    animatePageExit(href);
  });
};

/* ─── PUBLIC INIT ──────────────────────────────────────── */

export const initPageTransitions = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  animatePageEntry();
  interceptInternalLinks();

  // Re-trigger entry animation when user navigates with back/forward
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      // Page restored from bfcache — re-animate
      animatePageEntry();
    }
  });
};
