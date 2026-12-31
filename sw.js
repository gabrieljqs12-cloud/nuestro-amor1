self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('nuestro-amor-v1').then((cache) => cache.addAll([
      './',
      './index.html',
      './manifest.json',
      './icon.svg'
    ]))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
      const copy = response.clone();
      caches.open('nuestro-amor-v1').then((cache) => cache.put(event.request, copy)).catch(() => {});
      return response;
    }).catch(() => cached))
  );
});
