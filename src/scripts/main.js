/* ============================================================
   FIDARMAHOON · MAIN SCRIPT
   Loaded on every page · initializes global behavior
   ============================================================ */

import '../styles/main.css';
import { initNav } from './modules/nav.js';
import { initThemeToggle } from './modules/theme.js';
import { initSmoothScroll } from './modules/smooth-scroll.js';
import { initReveals } from './modules/reveals.js';
import { initHovers } from './modules/hovers.js';
import { initHashti } from './modules/hashti.js';
import { initPageTransitions } from './modules/page-transitions.js';
import { initCinematicHero } from './modules/cinematic-hero.js';
import { registerServiceWorker } from './modules/sw-register.js';

/* ─── INIT ORDER ─────────────────────────────────────────
   Order matters:
   1. Theme — set immediately to prevent flash
   2. Page transitions — must intercept clicks before other handlers
   3. Smooth scroll — must initialize before ScrollTrigger
   4. Nav — depends on scroll position
   5. Reveals — depends on smooth scroll being initialized
   6. Hovers — independent
   7. Hashti — depends on ScrollTrigger
   ──────────────────────────────────────────────────────── */

const init = () => {
  // Phase 1: synchronous, paint-blocking
  initThemeToggle();

  // Phase 2: scroll system
  initSmoothScroll();

  // Phase 3: page-level behavior
  initNav();
  initPageTransitions();

  // Phase 4: motion (after a frame to ensure layout is settled)
  requestAnimationFrame(() => {
    initReveals();
    initHovers();
    initHashti();
    initCinematicHero();
  });

  // Phase 5: service worker (deferred to idle)
  if ('requestIdleCallback' in window) {
    requestIdleCallback(() => registerServiceWorker());
  } else {
    setTimeout(() => registerServiceWorker(), 2000);
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
