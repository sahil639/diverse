/* Keeps lite.html on the phone: the saved copy opens at once, and a fresh one is fetched quietly for next time */
const BOX = 'equal-lite';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.mode !== 'navigate' || !u.pathname.endsWith('/lite.html')) return;
  const key = `${u.origin}${u.pathname}?v=${u.searchParams.get('v') || ''}`; // the same file for every option
  const fresh = fetch(e.request).then(r => { if (!r.ok) return r; const c = r.clone(); return caches.open(BOX).then(b => b.put(key, c)).then(() => r); });
  e.respondWith(caches.open(BOX).then(b => b.match(key)).then(hit => hit || fresh)); e.waitUntil(fresh.catch(() => {}));
});
