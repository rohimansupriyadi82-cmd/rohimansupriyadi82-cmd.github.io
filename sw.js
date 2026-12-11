// Hanya menyimpan file portal; aplikasi lain di alamat yang sama tidak disentuh
const NAMA = 'portal-rs-v1';
const FILE = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png'].map(f => new URL(f, self.location).href);
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(NAMA).then(c => c.addAll(FILE))); });
self.addEventListener('fetch', e => {
  const url = e.request.url.split('?')[0];
  if (e.request.method !== 'GET' || !FILE.includes(url)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const s = r.clone(); caches.open(NAMA).then(c => c.put(url, s)); }
    return r;
  }).catch(() => caches.match(url)));
});
