const CACHE_NAME = 'viva-messenger-v1';
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./data/index.js",
  "./data/lec01.js",
  "./data/lec02.js",
  "./data/lec03.js",
  "./data/lec04.js",
  "./data/lec05.js",
  "./data/lec06.js",
  "./data/lec07.js",
  "./data/lec08.js",
  "./data/lec09.js",
  "./data/lec10.js",
  "./data/lec11.js",
  "./data/lec12.js",
  "./data/lec13.js",
  "./data/lec14.js",
  "./data/lec15.js",
  "./data/lec16.js",
  "./data/lec17.js",
  "./data/lec18.js",
  "./data/lec19.js",
  "./data/lec20.js",
  "./data/lec21.js",
  "./data/lec22.js",
  "./data/lec23.js",
  "./data/lec24.js",
  "./data/lec25.js",
  "./data/lec26.js"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request))
  );
});
