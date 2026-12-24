/* Offline support for the English pages. Network first, so an online student always gets the newest version;
   the saved copy is used only when the network fails. Lesson files are saved on the first visit, pictures and fonts as they are seen. */
const NAME = 'bleuupanda-english-v2';
const CORE = ['./', 'english.css', 'content/verbs.js', 'content/course.js', 'content/methods.js', 'content/papers.js', 'js/grade.js', 'js/store.js', 'js/module.js', 'js/sound.js', 'js/art.js', 'js/exercises.js', 'js/diagrams.js', 'js/activities.js', 'js/app.js',
  '../learn/methods.js', '../learn/engine.js', '../learn/paper-exam.js', '../learn/paper-exam.css', '../lessons/registry.js', '../lessons/hub.js', '../lessons/hub.css', '../style.css', '../vendor/fonts/fonts.css', '../app/shell.css', '../app/progress.js', '../app/sync.js', '../app/shell.js', '../theme.js', '../need_image/bleuupand.svg'];
const key = (url) => { const u = new URL(url); if (u.origin === location.origin) { u.search = ''; u.hash = ''; u.pathname = u.pathname.replace(/index\.html$/, ''); } return u.href; };
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(NAME).then((c) => Promise.all(CORE.map((p) => fetch(p, { cache: 'no-cache' }).then((r) => r.ok && c.put(key(r.url), r)).catch(() => {}))))); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((n) => n.startsWith('bleuupanda-english-') && n !== NAME).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || !(u.origin === location.origin || /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))) return;
  e.respondWith(fetch(r).then((x) => { if (x.ok) { const copy = x.clone(); e.waitUntil(caches.open(NAME).then((c) => c.put(key(r.url), copy))); } return x; }).catch(() => caches.match(key(r.url)).then((x) => x || Response.error())));
});
