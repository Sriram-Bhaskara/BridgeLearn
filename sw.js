const CACHE_VERSION = 'bridgelearn-v34';
const PRECACHE = [
  './',
  'index.html',
  'manifest.json',
  'assets/icon.svg',
  'assets/fonts/space-grotesk-latin.woff2',
  'assets/fonts/jetbrains-mono-latin.woff2',
  'css/fonts.css',
  'css/app.css',
  'css/buttons.css',
  'css/games.css',
  'css/games-theme.css',
  'css/tutor.css',
  'js/config.js',
  'js/audio.js',
  'js/fx.js',
  'data/covers.js',
  'js/covers.js',
  'js/kinetic.js',
  'js/explainer.js',
  'data/explainers.js',
  'js/art.js',
  'js/tutor.js',
  'js/games.js',
  'js/lesson.js',
  'js/cards.js',
  'js/flowchart.js',
  'js/engine.js',
  'assets/vendor/supabase.js',
  'js/db.js',
  'js/app.js',
  'js/arcade-bg.js',
  'data/concepts.js',
  'data/journeys.js',
  'data/questions.js',
  'data/game-why.js',
  'data/advanced.js',
  'data/chapter-notes-11.js',
  'data/chapter-notes-12.js',
  'data/chapter-briefs.js',
  'data/chapter-briefs-2.js',
  'data/clusters.js',
  'data/lessons.js',
  'data/syllabus/cbse.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_VERSION).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) {
    if (url.hostname === 'cdn.jsdelivr.net') {
      event.respondWith(
        caches.match(req).then((hit) => hit || fetch(req).then((res) => {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((c) => c.put(req, copy));
          return res;
        }))
      );
    }
    return;
  }
  if (url.pathname.startsWith('/api/')) return;
  event.respondWith(
    fetch(req).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE_VERSION).then((c) => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true })
      .then((hit) => hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});
