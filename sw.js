const CACHE_NAME = 'nagoya-trip-pages-20260613-v1';
const APP_SHELL = [
  './',
  './manifest.webmanifest',
  './assets/img/aeon-noritake.jpg',
  './assets/img/akafuku-mochi.jpg',
  './assets/img/anpanman-museum.jpg',
  './assets/img/atsuta-jingu.jpg',
  './assets/img/bakuroichidai.jpg',
  './assets/img/centrair-airport.jpg',
  './assets/img/citeeth-white-toothpaste.jpg',
  './assets/img/dhc-collagen.jpg',
  './assets/img/dhc-vitamin-c.jpg',
  './assets/img/dhc-zinc.jpg',
  './assets/img/eve-quick-dx.jpg',
  './assets/img/eve-three-shot-premium.jpg',
  './assets/img/houraiken.jpg',
  './assets/img/ichiran.jpg',
  './assets/img/jazz-dream.jpg',
  './assets/img/kao-megrhythm-lavender.jpg',
  './assets/img/kinshachi-yokocho.jpg',
  './assets/img/komeda.jpg',
  './assets/img/legoland.jpg',
  './assets/img/loxonin-ex-tape.jpg',
  './assets/img/misen.jpg',
  './assets/img/miyabi-japo.jpg',
  './assets/img/nagoya-castle.jpg',
  './assets/img/nagoya-station-sweets.jpg',
  './assets/img/ogura-toast-cookie.jpg',
  './assets/img/osu-shopping.jpg',
  './assets/img/periodontal-toothpaste.jpg',
  './assets/img/science-museum.jpg',
  './assets/img/shirotori-garden.jpg',
  './assets/img/solo-pizza.jpg',
  './assets/img/sugar-butter-tree-matcha.jpg',
  './assets/img/toribura.jpg',
  './assets/img/toyota-museum.jpg',
  './assets/img/yabaton.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if(event.request.method !== 'GET' || new URL(event.request.url).pathname === '/api/luggage-state') return;
  if(event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put('/', copy));
          return response;
        })
        .catch(() => caches.match('/'))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      if(response.ok) caches.open(CACHE_NAME).then(cache => cache.put(event.request, response.clone()));
      return response;
    }))
  );
});
