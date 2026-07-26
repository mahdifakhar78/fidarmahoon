/* ============================================================
   FIDARMAHOON · WORK ARCHIVE SCRIPT
   Connects the filter/search UI to the data + motion
   ============================================================ */

import './main.js';
import {
  setDiscipline,
  setYear,
  debouncedSearch,
  subscribe,
} from './modules/archive-search.js';
import { refreshReveals } from './modules/reveals.js';
import { gsap } from 'gsap';

/* ─── RENDER PROJECT TILE ────────────────────────────── */

const renderProject = (project) => `
  <a href="/work/${project.id}.html" class="project" data-discipline="${project.discipline}">
    <div class="project__index">${project.index} / 047</div>
    <div class="project__image project__image--persian">
      <img src="${project.coverImage}" alt="${project.titleEn} — ${project.location}, ${project.city}" loading="lazy" />
    </div>
    <div class="project__meta">
      <div>
        <div class="project__title-fa">${project.titleFa}</div>
        <div class="project__title-en">${project.titleEn}</div>
        <div class="project__detail">${project.disciplineLabel.en} · ${project.location} · ${project.year}</div>
      </div>
      <div class="project__arrow">→</div>
    </div>
  </a>
`;

/* ─── RENDER ARCHIVE WITH FADE TRANSITION ────────────── */

let isFirstRender = true;

const renderArchive = (projects) => {
  const container = document.querySelector('[data-archive]');
  if (!container) return;

  // First render: just place content, animation handled by reveal system
  if (isFirstRender) {
    if (projects.length === 0) {
      container.innerHTML = '<div class="archive-empty"><p class="t-caption">No works match. Try broader terms.</p></div>';
    } else {
      container.innerHTML = projects.map(renderProject).join('');
    }
    isFirstRender = false;
    refreshReveals();
    return;
  }

  // Subsequent renders: fade out, replace, fade in
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    container.innerHTML = projects.length === 0
      ? '<div class="archive-empty"><p class="t-caption">No works match. Try broader terms.</p></div>'
      : projects.map(renderProject).join('');
    refreshReveals();
    return;
  }

  gsap.to(container.children, {
    opacity: 0,
    y: -8,
    duration: 0.4,
    stagger: 0.02,
    ease: 'power2.out',
    onComplete: () => {
      container.innerHTML = projects.length === 0
        ? '<div class="archive-empty"><p class="t-caption">No works match. Try broader terms.</p></div>'
        : projects.map(renderProject).join('');

      gsap.fromTo(container.children,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.06,
          ease: 'power3.out',
          onComplete: () => refreshReveals(),
        }
      );
    },
  });
};

/* ─── WIRE UP FILTER CHIPS ───────────────────────────── */

const initFilters = () => {
  document.querySelectorAll('[data-filter]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const filterType = chip.getAttribute('data-filter-type');
      const filterValue = chip.getAttribute('data-filter');

      document
        .querySelectorAll(`[data-filter-type="${filterType}"]`)
        .forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');

      if (filterType === 'discipline') {
        setDiscipline(filterValue);
      } else if (filterType === 'year') {
        setYear(filterValue === 'all' ? null : parseInt(filterValue, 10));
      }
    });
  });
};

/* ─── WIRE UP SEARCH ─────────────────────────────────── */

const initSearch = () => {
  const input = document.querySelector('[data-search]');
  if (!input) return;
  input.addEventListener('input', (e) => {
    debouncedSearch(e.target.value);
  });
};

/* ─── INIT ───────────────────────────────────────────── */

const init = () => {
  initFilters();
  initSearch();
  subscribe(renderArchive);
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
