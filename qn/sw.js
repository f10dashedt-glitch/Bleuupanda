/* BleuPanda Qn on the website, without internet: everything the Mushaf needs is saved at the first visit. Network first, so a new version is seen at once.
   The Android application does not use this: it contains every file. */
const NAME = 'bleupandaqn-8', FILES = ['app/index.html', 'app/app.css', 'app/text.js', 'app/quran.js', 'app/plan.js', 'app/store.js', 'app/shape.js', 'app/meaning.js', 'app/words.js', 'data/words.json', 'app/mouth.js', 'app/tajweed.js', 'data/tajweed.json', 'data/warsh-tajweed.json', 'app/topics.js', 'app/library.js', 'data/topics.json', 'app/ink.js', 'app/page.js', 'app/pdf.js', 'app/update.js', 'app/curl.js', 'app/sticky.js', 'app/reader.js', 'app/app.js', 'app/manifest.webmanifest', 'vendor/perfect-freehand.js', 'data/warsh.json', 'data/hafs.json', 'data/muyassar.json', 'fonts/kfgqpc_warsh_v30.ttf', 'fonts/kfgqpc_hafs_v30.ttf', 'img/paper.png', 'img/icon-96.webp', 'img/icon-192.png', 'img/icon-512.png', 'img/logo-640.webp'];
const key = (u) => { const x = new URL(u); x.search = ''; x.hash = ''; if (x.pathname.endsWith('/app/')) x.pathname += 'index.html'; return x.href; };
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(NAME).then((c) => Promise.all(FILES.map((f) => c.add(new Request(f, { cache: 'reload' })))))); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('bleupandaqn-') && n !== NAME).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || /latest\.json$|\.apk$/.test(u.pathname)) return;
  e.respondWith((async () => {
    const saved = await caches.match(key(r.url), { cacheName: NAME }), net = fetch(r).then((x) => { if (x.ok && saved) { const c = x.clone(); e.waitUntil(caches.open(NAME).then((s) => s.put(key(r.url), c)).catch(() => {})); } return x; });
    if (!saved) return net; net.catch(() => {}); return Promise.race([net.catch(() => saved), new Promise((ok) => setTimeout(() => ok(saved), 4000))]);
  })());
});
