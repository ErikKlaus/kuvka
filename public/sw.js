// Service worker PWA Kuvka dengan cache versi dan bypass Supabase/API.
const CACHE_NAME = 'kuvka-pwa-v1';
const PRECACHE_URLS = ['/', '/manifest.json', '/favicon.svg'];

// Periksa apakah permintaan menuju Supabase, auth, realtime, atau origin lain.
function shouldBypassCache(requestUrl) {
  if (requestUrl.origin !== self.location.origin) {
    return true;
  }
  const path = requestUrl.pathname;
  if (
    path.startsWith('/auth/') ||
    path.startsWith('/rest/') ||
    path.startsWith('/realtime/') ||
    path.startsWith('/functions/') ||
    path.startsWith('/api/')
  ) {
    return true;
  }
  return requestUrl.hostname.includes('supabase');
}

// Precache aset inti saat service worker dipasang.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  );
});

// Hapus cache lama saat versi service worker baru aktif.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  );
});

// Strategi network-first untuk navigasi dan stale-while-revalidate untuk aset statis.
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') {
    return;
  }

  const requestUrl = new URL(request.url);
  if (shouldBypassCache(requestUrl)) {
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('/'))),
    );
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(request).then((cached) => {
        const networkFetch = fetch(request)
          .then((response) => {
            if (response.ok) {
              cache.put(request, response.clone());
            }
            return response;
          })
          .catch(() => cached);

        return cached || networkFetch;
      }),
    ),
  );
});
