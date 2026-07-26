/* ============================================================
   FIDARMAHOON · MODULE · HOVER CHOREOGRAPHY
   GSAP-enhanced hover states for premium feel
   ============================================================ */

import { gsap } from 'gsap';

/* ─── PROJECT TILE HOVER ───────────────────────────────
   Image scales 1.02 over 800ms with the slightest brightness lift
   ──────────────────────────────────────────────────────── */

const initProjectHovers = () => {
  const projects = document.querySelectorAll('.project');
  if (!projects.length) return;

  projects.forEach((project) => {
    const img = project.querySelector('.project__image img');
    const arrow = project.querySelector('.project__arrow');
    if (!img) return;

    let hoverIn, hoverOut;

    hoverIn = () => {
      gsap.to(img, {
        scale: 1.02,
        filter: 'saturate(0.9) brightness(0.98) contrast(1.05)',
        duration: 0.8,
        ease: 'expo.out',
      });
      if (arrow) {
        gsap.to(arrow, {
          x: 8,
          duration: 0.6,
          ease: 'expo.out',
        });
      }
    };

    hoverOut = () => {
      gsap.to(img, {
        scale: 1.0,
        filter: 'saturate(0.85) brightness(0.95) contrast(1.05)',
        duration: 0.8,
        ease: 'expo.out',
      });
      if (arrow) {
        gsap.to(arrow, {
          x: 0,
          duration: 0.6,
          ease: 'expo.out',
        });
      }
    };

    project.addEventListener('mouseenter', hoverIn);
    project.addEventListener('mouseleave', hoverOut);

    // Touch devices: trigger reveal once on first touch
    project.addEventListener('touchstart', hoverIn, { passive: true });
  });
};

/* ─── DISCIPLINE ROW HOVER ─────────────────────────────
   Row background subtly fills on hover; arrow translates
   ──────────────────────────────────────────────────────── */

const initDisciplineHovers = () => {
  const disciplines = document.querySelectorAll('.discipline');
  if (!disciplines.length) return;

  disciplines.forEach((disc) => {
    const arrow = disc.querySelector('.discipline__arrow');

    disc.addEventListener('mouseenter', () => {
      if (arrow) {
        gsap.to(arrow, {
          x: 8,
          duration: 0.6,
          ease: 'expo.out',
        });
      }
    });

    disc.addEventListener('mouseleave', () => {
      if (arrow) {
        gsap.to(arrow, {
          x: 0,
          duration: 0.6,
          ease: 'expo.out',
        });
      }
    });
  });
};

/* ─── CTA UNDERLINE ANIMATION ─────────────────────────
   Underlines animate from 0% to 100% over 600ms
   This is largely CSS-driven but we add a subtle text lift
   ──────────────────────────────────────────────────────── */

const initCTAHovers = () => {
  const ctas = document.querySelectorAll('.cta');
  if (!ctas.length) return;

  ctas.forEach((cta) => {
    cta.addEventListener('mouseenter', () => {
      gsap.to(cta, {
        letterSpacing: '0.06em',
        duration: 0.6,
        ease: 'expo.out',
      });
    });

    cta.addEventListener('mouseleave', () => {
      gsap.to(cta, {
        letterSpacing: '0.04em',
        duration: 0.6,
        ease: 'expo.out',
      });
    });
  });
};

/* ─── PUBLIC INIT ──────────────────────────────────────── */

export const initHovers = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.matchMedia('(hover: none)').matches) {
    // Touch devices — minimal hover effects
    return;
  }

  initProjectHovers();
  initDisciplineHovers();
  initCTAHovers();
};
