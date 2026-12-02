// Offline copy of the app's own files: network first, saved copy when there is no internet.
// The data itself is kept by the page (localStorage), never here.
const C = 'life-1';
const F = ['./', 'index.html', 'czas.html', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(new URL('./', location).pathname)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(C).then(x => x.put(u.origin + u.pathname, c)); }
    return r;
  }).catch(() => caches.match(u.origin + u.pathname).then(r => r || Response.error())));
});
