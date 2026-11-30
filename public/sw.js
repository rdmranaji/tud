// TUD Spaces service worker: opens instantly on repeat visits and keeps working offline.
// Pages: network first, cached copy when offline. Scripts, styles, fonts and images: cache first.
const V = 'tud-v1';
const SCOPE = self.registration.scope; // e.g. https://tudspaces.com/ or https://rdmranaji.github.io/tud/
const CORE = ['', 'design-gallery/', 'price-calculator/', 'design-your-home/', 'offers/', 'experience-center/'].map((p) => SCOPE + p);

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(V).then((c) => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.pathname.includes('/api/')) return; // never cache the lead API
  const isPage = r.mode === 'navigate';
  const isStatic = /\/_next\/static\/|\/media\/|\/assets\/|fonts\.(googleapis|gstatic)\.com/.test(r.url);
  if (isPage) {
    e.respondWith(fetch(r).then((res) => { const c = res.clone(); caches.open(V).then((ca) => ca.put(r, c)); return res; })
      .catch(() => caches.match(r).then((m) => m || caches.match(SCOPE))));
  } else if (isStatic) {
    e.respondWith(caches.match(r).then((m) => m || fetch(r).then((res) => { if (res.ok || res.type === 'opaque') { const c = res.clone(); caches.open(V).then((ca) => ca.put(r, c)); } return res; })));
  }
});
