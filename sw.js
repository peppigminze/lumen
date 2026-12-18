// LUMEN Service Worker – App-Shell offline. Same-Origin: Netzwerk zuerst, Cache als Rückfall.
const CACHE = 'lumen-v2';
const ASSETS = [
  "./",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/icon.svg",
  "./index.html",
  "./js/audio.js",
  "./js/boss.js",
  "./js/content.js",
  "./js/fx.js",
  "./js/game.js",
  "./js/input.js",
  "./js/main.js",
  "./js/post.js",
  "./js/render.js",
  "./js/ui.js",
  "./js/util.js",
  "./manifest.webmanifest",
  "./pm-board.js",
  "./pm-cloud.js",
  "./pm-kit.js",
  "./pm-setup.js"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(ASSETS.map((a) => c.add(a).catch(() => {})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('lumen-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(fetch(req).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined))));
});
