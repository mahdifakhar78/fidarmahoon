/* ============================================================
   FIDARMAHOON · MODULE · CINEMATIC HERO
   A slow Ken-Burns micro-zoom on the hero image.
   12-second loop, scale 1.0 → 1.03. Imperceptible per second.
   ============================================================ */

import { gsap } from 'gsap';

/**
 * Adds a 12-second slow zoom to the hero image.
 * This is the *cinematic* technique — a subtle drift that makes
 * the image feel alive without ever being noticed consciously.
 * Used in Wim Wenders documentaries and Wong Kar-wai's films.
 */

export const initCinematicHero = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const heroImage = document.querySelector('.hero__image img');
  if (!heroImage) return;

  // 12-second slow zoom, then reset and repeat
  gsap.to(heroImage, {
    scale: 1.03,
    duration: 12,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
  });

  // Project cover images also get the same treatment
  const projectCover = document.querySelector('.project-cover__image img');
  if (projectCover) {
    gsap.to(projectCover, {
      scale: 1.04,
      duration: 16,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      delay: 1.5, // Wait for entry animation to settle
    });
  }
};
