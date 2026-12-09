// Minimal service worker: makes the site installable and opens offline with the last loaded version.
// Network-first for this site's files, revalidated with the server every time (cache: 'no-cache') so updates show up at once; API calls (script.google.com, POST) are never touched.
const CACHE = 'sss-v2';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r, { cache: 'no-cache' }).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(ca => ca.put(r, c)); } return res; })
    .catch(() => caches.match(r).then(m => m || caches.match('./'))));
});
