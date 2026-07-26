/* ============================================================
   FIDARMAHOON · MODULE · SERVICE WORKER REGISTRATION
   Registers /sw.js for offline support and caching
   ============================================================ */

export const registerServiceWorker = () => {
  if (!('serviceWorker' in navigator)) return;

  // Only register in production
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return;
  }

  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .then((registration) => {
        // SW registered. Watch for updates.
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          newWorker?.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              // New SW available — page will use it on next load
              console.log('A new version of the site is available.');
            }
          });
        });
      })
      .catch((err) => {
        console.warn('Service worker registration failed:', err);
      });
  });
};
