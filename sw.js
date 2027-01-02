/* NoPop PWA service worker — cache the page shell, always prefer fresh content. */
var CACHE = 'nopop-shell-v15';
var SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './mark.svg',
  './pwa/icon-192.png',
  './pwa/icon-512.png',
  './pwa/icon-maskable-512.png',
  './pwa/apple-touch-icon.png',
  './icons/nopop-store.png',
  './icons/rev-ride.png',
  './icons/pocket-pdf.png',
  './icons/dino-park.png',
  './icons/piano-tiles.png',
  './icons/video-gen.png',
  './icons/tiny-bakery.png',
  './icons/tile-trio.png',
  './icons/quickqr.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(SHELL); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  /* Only handle our own origin — never cache GitHub API, counters or APKs. */
  if (url.origin !== self.location.origin) return;

  /* Page loads: network first so new apps appear immediately, cache as offline fallback. */
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put('./index.html', copy); });
        return res;
      }).catch(function () {
        return caches.match('./index.html').then(function (r) { return r || caches.match('./'); });
      })
    );
    return;
  }

  /* Catalogue + counts feeds: network first, cached copy offline. */
  if (url.pathname.endsWith('/catalogue.json') || url.pathname.endsWith('/counts.json')) {
    e.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () { return caches.match(req); })
    );
    return;
  }

  /* Static assets (icons, QRs, manifest): serve cache instantly, refresh in background. */
  e.respondWith(
    caches.match(req).then(function (cached) {
      var network = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return cached; });
      return cached || network;
    })
  );
});
