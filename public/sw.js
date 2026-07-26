/* ============================================================
   FIDARMAHOON · SERVICE WORKER
   Stale-while-revalidate caching for offline resilience
   ============================================================ */

const CACHE_NAME = 'fidarmahoon-v1';
const STATIC_CACHE = 'fidarmahoon-static-v1';
const IMAGE_CACHE = 'fidarmahoon-images-v1';
const FONT_CACHE = 'fidarmahoon-fonts-v1';

/* ─── PRECACHE ESSENTIALS ──────────────────────────────
   Cached on first visit; ensures critical resources are
   available offline.
   ──────────────────────────────────────────────────────── */

const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/offline.html',
  '/favicon.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

/* ─── CLEAN OLD CACHES ─────────────────────────────── */

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (![STATIC_CACHE, IMAGE_CACHE, FONT_CACHE].includes(key)) {
            return caches.delete(key);
          }
        })
      )
    )
  );
  self.clients.claim();
});

/* ─── FETCH STRATEGY ────────────────────────────────────
   - HTML: network-first, fall back to cache
   - Images: cache-first (long-lived)
   - Fonts: cache-first (long-lived)
   - Everything else: stale-while-revalidate
   ──────────────────────────────────────────────────────── */

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') return;

  // Skip cross-origin requests (analytics, CDN, etc)
  if (url.origin !== self.location.origin) return;

  // HTML: network-first
  if (request.mode === 'navigate' || request.destination === 'document') {
    event.respondWith(networkFirst(request));
    return;
  }

  // Images: cache-first
  if (request.destination === 'image') {
    event.respondWith(cacheFirst(request, IMAGE_CACHE));
    return;
  }

  // Fonts: cache-first
  if (request.destination === 'font' || url.pathname.match(/\.woff2?$/)) {
    event.respondWith(cacheFirst(request, FONT_CACHE));
    return;
  }

  // CSS/JS: stale-while-revalidate
  if (request.destination === 'style' || request.destination === 'script') {
    event.respondWith(staleWhileRevalidate(request, STATIC_CACHE));
    return;
  }
});

/* ─── STRATEGIES ──────────────────────────────────────── */

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    const cache = await caches.open(STATIC_CACHE);
    cache.put(request, response.clone());
    return response;
  } catch {
    const cached = await caches.match(request);
    return cached || caches.match('/offline.html');
  }
}

async function cacheFirst(request, cacheName) {
  const cached = await caches.match(request);
  if (cached) return cached;

  try {
    const response = await fetch(request);
    const cache = await caches.open(cacheName);
    cache.put(request, response.clone());
    return response;
  } catch {
    // For images, fall back to a placeholder; for fonts, the system font takes over
    if (request.destination === 'image') {
      return new Response(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><rect fill="#F5F2EC" width="1" height="1"/></svg>',
        { headers: { 'Content-Type': 'image/svg+xml' } }
      );
    }
    return new Response('', { status: 404 });
  }
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);

  const fetchPromise = fetch(request).then((response) => {
    cache.put(request, response.clone());
    return response;
  });

  return cached || fetchPromise;
}
