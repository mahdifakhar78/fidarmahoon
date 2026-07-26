/* ============================================================
   FIDARMAHOON · MODULE · ARCHIVE SEARCH & FILTER
   Uses Fuse.js for fuzzy search across project metadata
   ============================================================ */

import Fuse from 'fuse.js';
import { projects } from '../../data/projects.js';

/* ─── FUSE CONFIGURATION ─────────────────────────────── */

const fuseOptions = {
  keys: [
    { name: 'titleFa', weight: 2 },
    { name: 'titleEn', weight: 2 },
    { name: 'location', weight: 1.5 },
    { name: 'city', weight: 1.5 },
    { name: 'materials', weight: 1 },
    { name: 'materialsFa', weight: 1 },
    { name: 'industry', weight: 0.8 },
    { name: 'disciplineLabel.en', weight: 0.5 },
    { name: 'disciplineLabel.fa', weight: 0.5 },
    { name: 'year', weight: 1.2 },
  ],
  threshold: 0.35, // Lower = stricter match
  includeScore: true,
  minMatchCharLength: 2,
};

const fuse = new Fuse(projects, fuseOptions);

/* ─── STATE ──────────────────────────────────────────── */

const state = {
  discipline: 'all',
  year: null,
  searchTerm: '',
};

const listeners = new Set();

const notify = () => {
  const filtered = getFilteredProjects();
  listeners.forEach((cb) => cb(filtered));
};

/* ─── PUBLIC API ─────────────────────────────────────── */

export const setDiscipline = (discipline) => {
  state.discipline = discipline;
  notify();
};

export const setYear = (year) => {
  state.year = year;
  notify();
};

export const setSearchTerm = (term) => {
  state.searchTerm = term.trim();
  notify();
};

export const subscribe = (cb) => {
  listeners.add(cb);
  cb(getFilteredProjects());
  return () => listeners.delete(cb);
};

export const getFilteredProjects = () => {
  let results = [...projects];

  // Filter by discipline
  if (state.discipline !== 'all') {
    results = results.filter((p) => p.discipline === state.discipline);
  }

  // Filter by year
  if (state.year) {
    results = results.filter((p) => p.year === state.year);
  }

  // Apply search (fuzzy match on full project list, then intersect with filters)
  if (state.searchTerm.length >= 2) {
    const searchResults = fuse.search(state.searchTerm).map((r) => r.item);
    const ids = new Set(results.map((p) => p.id));
    results = searchResults.filter((p) => ids.has(p.id));
  }

  return results;
};

export const getState = () => ({ ...state });

/* ─── DEBOUNCED SEARCH HELPER ────────────────────────── */

let searchDebounce;
export const debouncedSearch = (term, delay = 300) => {
  clearTimeout(searchDebounce);
  searchDebounce = setTimeout(() => setSearchTerm(term), delay);
};
