// 網絡優先：有網就攞最新版，冇網就用上次存低嘅版本
const CACHE = 'hk27-v3';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './favicon.ico', './favicon-32.png', './coupons/alpen-s.jpg', './coupons/alpen.jpg', './coupons/barneys-s.jpg', './coupons/barneys.jpg', './coupons/biccamera-s.jpg', './coupons/biccamera.jpg', './coupons/daimaru-s.jpg', './coupons/daimaru.jpg', './coupons/edion-s.jpg', './coupons/edion.jpg', './coupons/megane-s.jpg', './coupons/megane.jpg', './coupons/satudora-s.jpg', './coupons/satudora.jpg', './coupons/sugi-s.jpg', './coupons/sugi.jpg', './coupons/sundrug-s.jpg', './coupons/sundrug.jpg', './coupons/yamada-s.jpg', './coupons/yamada.jpg'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, {ignoreSearch: true}).then(r => r || caches.match('./index.html')))
  );
});
