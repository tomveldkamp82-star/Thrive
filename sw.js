const CACHE = 'min5-v4';
const ASSETS = ['./', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
const TIPS = [
  'Glas water? Je nieren sturen alvast een bedankkaartje.',
  'Klein bord, één keer opscheppen. Jij bent de baas, niet de pan.',
  'Stappen tellen ook. Rondje om het blok?',
  'Log je dag even. Data or it didn\'t happen.'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(ASSETS.map(a => c.add(a).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== 'min5-fonts').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  // Lettertypes van Google Fonts: één keer ophalen, daarna offline uit de cache.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open('min5-fonts').then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(r => { c.put(e.request, r.clone()); return r; }))));
    return;
  }
  if (url.origin !== location.origin) return;
  e.respondWith(caches.match(e.request).then(hit => {
    const net = fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./');
  }));
});
// Bonus op Android (geïnstalleerde app): de browser bepaalt zelf hoe vaak dit draait.
self.addEventListener('periodicsync', e => {
  if (e.tag !== 'min5-tip') return;
  const h = new Date().getHours();
  if (h < 8 || h > 21) return;
  e.waitUntil(self.registration.showNotification('Min 5', { body: TIPS[Math.floor(Math.random() * TIPS.length)], icon: 'icon-192.png', tag: 'periodic' }));
});
