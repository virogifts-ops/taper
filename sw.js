// Keeps Taper available offline. Only caches the app itself.
const CACHE = 'taper-ebdcd0442a';
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.add(new Request('./', { cache: 'reload' }))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('taper-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.mode === 'navigate') e.respondWith(caches.match('./', { cacheName: CACHE }).then((hit) => hit || fetch(e.request)));
});
