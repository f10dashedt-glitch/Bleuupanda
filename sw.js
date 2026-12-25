/* Offline support for the website (the Android application does not need it: it contains every file).
   Network first, so an online student gets the newest version; the saved copy answers when the network fails or is very slow.
   Pages are saved as they are visited; "Settings > Without internet" saves everything (app/files.js). */
const NAME = 'bleupanda-pages', SLOW = 5000;
const key = (url) => { const u = new URL(url); u.search = ''; u.hash = ''; u.pathname = u.pathname.replace(/index\.html$/, ''); return u.href; };
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin || r.headers.has('range') || /\.(pdf|apk)$|latest-version\.json$/.test(new URL(r.url).pathname)) return;
  e.respondWith((async () => {
    const saved = await caches.match(key(r.url));
    const net = fetch(r).then((x) => { if (x.ok) { const c = x.clone(); e.waitUntil(caches.open(NAME).then((s) => s.put(key(r.url), c)).catch(() => {})); } return x; });
    if (!saved) return net;
    net.catch(() => {});
    return Promise.race([net.catch(() => saved), new Promise((ok) => setTimeout(() => ok(saved), SLOW))]);
  })());
});
