/* Service Worker — يخلي التطبيق يفتح بدون إنترنت */
const CACHE = 'ict-v9';
const SHELL = [
  './',
  './index.html',
  './app.html',
  './manifest.webmanifest',
  './app.css',
  './config.js',
  './grades.js',
  './cloud.js',
  './engine.js',
  './central.js',
  './bank-g4.js',
  './bank-g5.js',
  './bank-g6.js',
  './bank-p1.js',
  './bank-p2.js',
  './bank-p3.js',
  './bank-s1.js',
  './bank-s1g.js',
  './brand.js',
  './final.html',
  './final.webmanifest'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // أي طلب للسيرفر (Firebase) مايتدخلش فيه
  if (url.origin !== location.origin) return;

  // صفحات: network-first عشان التحديثات توصل
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    e.respondWith(
      fetch(req).then((r) => {
        const copy = r.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return r;
      }).catch(() => caches.match(req).then((m) => m || caches.match('./app.html')))
    );
    return;
  }

  // أصول: cache-first
  e.respondWith(
    caches.match(req).then((m) => m || fetch(req).then((r) => {
      const copy = r.clone();
      caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      return r;
    }).catch(() => m))
  );
});
