/* ============================================================
   FIDARMAHOON · MODULE · HASHTI TRANSITION
   The dark vestibule moment between projects.
   Cultural reference: the octagonal entry hall in Persian
   architecture that marks the threshold between rooms.
   ============================================================ */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/* ─── HASHTI: NEXT-PROJECT TRANSITION ──────────────────
   As the user approaches the next-project block:
   1. The current page content subtly desaturates
   2. The next-project image scales from 1.1 → 1.0
   3. The next-project text reveals with staggered drift
   ──────────────────────────────────────────────────────── */

const initNextProjectHashti = () => {
  const nextProject = document.querySelector('.next-project');
  if (!nextProject) return;

  const image = nextProject.querySelector('.next-project__image img');
  const content = nextProject.querySelector('.next-project__content');
  const main = document.querySelector('main');

  // Subtle current-page desaturation as user approaches threshold
  if (main) {
    gsap.to(main, {
      filter: 'brightness(0.85)',
      scrollTrigger: {
        trigger: nextProject,
        start: 'top 50%',
        end: 'top 0%',
        scrub: 1.5,
      },
    });
  }

  // Image: scales from 1.1 to 1.0 as it enters
  if (image) {
    gsap.fromTo(
      image,
      {
        scale: 1.1,
        opacity: 0.6,
      },
      {
        scale: 1.0,
        opacity: 0.85,
        ease: 'none',
        scrollTrigger: {
          trigger: nextProject,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: 1.5,
        },
      }
    );
  }

  // Content reveals with staggered drift when threshold is crossed
  if (content) {
    const contentChildren = Array.from(content.children);
    gsap.fromTo(
      contentChildren,
      {
        opacity: 0,
        y: 24,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: nextProject,
          start: 'top 60%',
          toggleActions: 'play none none none',
        },
      }
    );
  }
};

/* ─── HASHTI: PROJECT COVER ENTRY ──────────────────────
   When a project page loads, the cover image arrives with
   the same hashti logic — emerging from darkness into light
   ──────────────────────────────────────────────────────── */

const initProjectCoverEntry = () => {
  const cover = document.querySelector('.project-cover');
  if (!cover) return;

  const image = cover.querySelector('.project-cover__image img');
  const panel = cover.querySelector('.project-cover__title-panel');

  const tl = gsap.timeline({ delay: 0.3 });

  if (image) {
    tl.fromTo(
      image,
      {
        scale: 1.08,
        opacity: 0,
        filter: 'brightness(0.6) saturate(0.6)',
      },
      {
        scale: 1.0,
        opacity: 1,
        filter: 'saturate(0.85) brightness(0.9) contrast(1.05)',
        duration: 1.8,
        ease: 'expo.out',
      },
      0
    );
  }

  if (panel) {
    const panelChildren = Array.from(panel.children);
    tl.fromTo(
      panelChildren,
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        stagger: 0.08,
        ease: 'power3.out',
      },
      0.6
    );
  }
};

/* ─── PUBLIC INIT ──────────────────────────────────────── */

export const initHashti = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  initNextProjectHashti();
  initProjectCoverEntry();
};
