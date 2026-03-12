const CACHE_NAME = 'jp-dict-v1';
const assets = [
  './',
  './INDEX.html',
  './data.js',
  './logo.png',
  './COVER-1.jpg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(assets)));
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});