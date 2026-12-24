// Selalu ambil versi terbaru dari internet; salinan tersimpan hanya dipakai saat offline
const NAMA = 'portal-rs-v14';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(n => n !== NAMA && n.startsWith('portal')).map(n => caches.delete(n)))).then(() => clients.claim())
));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  // hanya berkas portal ini, bukan aplikasi lain di alamat yang sama
  const milik = ['', 'index.html', 'manifest.json', 'konfig.js', 'gerbang.js', 'admin.html', 'icon-192.png', 'icon-512.png'].map(f => new URL(f, self.registration.scope).pathname);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !milik.includes(u.pathname)) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
    if (r.ok) { const s = r.clone(); caches.open(NAMA).then(c => c.put(e.request, s)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
