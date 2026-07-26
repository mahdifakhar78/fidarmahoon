/* ============================================================
   FIDARMAHOON · MODULE · THEME TOGGLE
   Light / Dark mode with system preference & persistence
   ============================================================ */

const THEME_KEY = 'fm-theme';

const getStoredTheme = () => {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
};

const setStoredTheme = (theme) => {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* localStorage unavailable — fail silently */
  }
};

const getSystemPreference = () => {
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
};

export const initTheme = () => {
  const stored = getStoredTheme();
  const initial = stored || getSystemPreference();
  applyTheme(initial);
};

export const applyTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  setStoredTheme(theme);

  // Update any theme indicators in the UI
  document.querySelectorAll('[data-theme-indicator]').forEach((el) => {
    el.textContent = theme === 'dark' ? 'Light' : 'Dark';
  });
};

export const toggleTheme = () => {
  const current = document.documentElement.getAttribute('data-theme') || getSystemPreference();
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
};

export const initThemeToggle = (selector = '[data-theme-toggle]') => {
  initTheme();
  document.querySelectorAll(selector).forEach((btn) => {
    btn.addEventListener('click', toggleTheme);
  });

  // React to system preference changes if user hasn't manually set
  if (!getStoredTheme()) {
    window
      .matchMedia('(prefers-color-scheme: dark)')
      .addEventListener('change', (e) => {
        if (!getStoredTheme()) {
          applyTheme(e.matches ? 'dark' : 'light');
        }
      });
  }
};
