const CACHE_NAME = 'vehicle-mission-pwa-v11';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/splash_emblem.png',
  './assets/Amiri-Regular.ttf',
  './assets/Amiri-Bold.ttf',
  './assets/qrcode.js',
  './assets/jsQR.js',
  './assets/jspdf.umd.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
