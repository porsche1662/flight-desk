// Flight Desk offline cache. Bump VERSION in build_site.py to push an update (a build_data.py rerun also changes DATA).
const CACHE = 'flight-desk-sw-2026-12-07b-d20261207T1814Z';
const CORE = ['./', './manifest.webmanifest', './icon-180.png', './icon-512.png', './checklists.json', './data/meta.json'];
const clean = async r => r.redirected ? new Response(await r.blob(), {status: r.status, statusText: r.statusText, headers: r.headers}) : r;
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => fetch(u, {cache: 'reload'})
    .then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return clean(r); }).then(r => c.put(u, r)))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('flight-desk-sw-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const font = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !font) return;
  const key = req.mode === 'navigate' ? './' : req;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(key, {ignoreSearch: true});
    if (hit) return hit;
    try {
      const r = await fetch(req);
      if (r && (r.ok || r.type === 'opaque')) { const k = await clean(r); await c.put(key, k.clone()); return k; }
      return r;
    } catch (err) {
      return new Response('Offline and not saved yet. Open Flight Desk once with signal.', {status: 503});
    }
  }));
});
