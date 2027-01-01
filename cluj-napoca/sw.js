// The page itself comes from the network when there is one, so a new version shows at once; everything else is hashed or small and comes from the cache.
const PREFIX = 'cluj-napoca-', CACHE_NAME = PREFIX + '25867e53';
const APP_SHELL = ['./', './manifest.webmanifest', './icons/icon.svg', './assets/index-cd987a9f.js', './assets/index-389895d4.css', './fonts/overpass.woff2', './fonts/shrikhand.woff2'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});

// Other games share this origin: clear only this game's old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith(PREFIX) && key !== CACHE_NAME).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') event.respondWith(fetch(request).catch(() => caches.open(CACHE_NAME).then((cache) => cache.match('./'))));
  else event.respondWith(caches.open(CACHE_NAME).then((cache) => cache.match(request)).then((hit) => hit || fetch(request)));
});
