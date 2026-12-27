/* BleuPanda · the frame shared by every screen of the application: navigation, language, theme colour, synchronization state,
   and the few things Android needs (back button, no new windows). Lessons stay separate pages; this file makes them one application.
   Phone: bar at the bottom. From 700px: rail on the side. From 1200px: rail with names. Hidden while the student works on paper. */
(function () {
  'use strict';
  const T = {
    fr: { home: 'Accueil', subjects: 'Matières', review: 'Réviser', challenge: 'Défi', weak: 'À renforcer', progress: 'Progrès', notes: 'Notes', settings: 'Réglages', nav: 'Application',
      local: 'Enregistré sur cet appareil', offline: 'Hors ligne : enregistré sur l’appareil', waiting: 'En attente de connexion', queued: 'Enregistré ici, envoi bientôt', syncing: 'Synchronisation…', synced: 'Progrès synchronisés', failed: 'Échec de la synchronisation, nouvel essai prévu' },
    en: { home: 'Home', subjects: 'Subjects', review: 'Review', challenge: 'Challenge', weak: 'Weak points', progress: 'Progress', notes: 'Notes', settings: 'Settings', nav: 'Application',
      local: 'Saved on this device', offline: 'Offline: saved on this device', waiting: 'Waiting for connection', queued: 'Saved here, sent soon', syncing: 'Synchronizing…', synced: 'Progress synchronized', failed: 'Synchronization failed, will retry' },
    ar: { home: 'الرئيسية', subjects: 'المواد', review: 'المراجعة', challenge: 'التحدي', weak: 'نقط الضعف', progress: 'التقدم', notes: 'ملاحظاتي', settings: 'الإعدادات', nav: 'التطبيق',
      local: 'محفوظ على هذا الجهاز', offline: 'دون اتصال: محفوظ على الجهاز', waiting: 'في انتظار الاتصال', queued: 'محفوظ هنا، يرسل قريبا', syncing: 'جار المزامنة…', synced: 'تمت مزامنة التقدم', failed: 'فشلت المزامنة، ستعاد المحاولة' }
  };
  const I = {
    home: '<path d="M4 11l8-7 8 7v9h-6v-6h-4v6H4z"/>', subjects: '<path d="M4 5.5C7 4 10 4 12 6c2-2 5-2 8-.5V19c-3-1.4-6-1.4-8 .5-2-1.900-5-1.900-8-.5zM12 6v13.500"/>',
    review: '<path d="M20 12a8 8 0 1 1-2.500-5.800M20 3v4.500h-4.500M12 8v4.500l3 2"/>', challenge: '<path d="M5 21V4M5 5h13l-3 4 3 4H5"/>', weak: '<path d="M12 4l9 16H3zM12 10v4.500M12 17.500v.1"/>',
    notes: '<path d="M5 4h14v10l-5 6H5zM14 20v-6h5M8.5 8.5h7M8.5 12h4"/>',
    progress: '<path d="M4 20h16M7 20v-6M12 20V9M17 20V5"/>', settings: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'
  };
  const ITEMS = ['home', 'subjects', 'review', 'challenge', 'weak', 'notes', 'progress', 'settings'];
  const root = document.documentElement, isApp = root.dataset.app === 'shell', P = window.BP_PROGRESS || {}, cap = window.Capacitor, native = !!(cap && cap.isNativePlatform && cap.isNativePlatform());
  const ok = (l) => ['fr', 'en', 'ar', 'ary'].includes(l);
  /* The student's language: the chosen one, else the one of a lesson already studied, else the device's, else French. */
  function lang() {
    const p = P.pref ? P.pref('lang') : null; if (ok(p)) return p;
    if (P.keys) for (const c of Object.keys(P.keys())) { const s = c !== 'english' && P.read(c); if (s && ok(s.lang)) return s.lang; }
    const n = (navigator.language || '').slice(0, 2); return ok(n) ? n : 'fr';
  }
  const here = () => (isApp || /\/english\//.test(location.pathname) ? lang() : root.lang || lang());
  const tr = (l) => T[l === 'ary' ? 'ar' : l] || T.fr;
  const active = () => (isApp ? ({ '': 'home', lesson: 'subjects', doc: 'subjects', note: 'notes' }[location.hash.replace(/^#\/?/, '').split('/')[0]] || location.hash.replace(/^#\/?/, '').split('/')[0]) : 'subjects');
  const nav = document.createElement('nav'); nav.className = 'bp-nav';
  let sync = { k: navigator.onLine === false ? 'offline' : 'local' }, drawn = '';
  function draw() {
    const t = tr(here()), a = active(), key = [here(), a, sync.k].join(); if (key === drawn) return; drawn = key;
    nav.setAttribute('aria-label', t.nav);
    nav.innerHTML = `<a class="bp-nav-logo" href="../app/index.html#/" tabindex="-1" aria-hidden="true"><img src="../app/img/mark.webp" width="44" height="44" alt=""></a>${ITEMS.map((k) => `<a href="../app/index.html#/${k === 'home' ? '' : k}" data-k="${k}"${k === a ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg><span>${t[k]}</span></a>`).join('')}<p class="bp-sync is-${sync.k}" title="${t[sync.k]}"><i aria-hidden="true"></i><span>${t[sync.k]}</span></p>`;
    document.querySelectorAll('[data-sync]').forEach((el) => { el.className = `bp-sync is-${sync.k}`; el.innerHTML = `<i aria-hidden="true"></i><span>${t[sync.k]}</span>`; });
  }
  document.body.appendChild(nav); document.body.classList.add('has-shell'); if (native) document.body.classList.add('is-native');
  draw();
  addEventListener('hashchange', draw);
  addEventListener('bp:sync', (e) => { sync = e.detail; draw(); });
  new MutationObserver(draw).observe(root, { attributes: true, attributeFilter: ['lang'] });

  /* Sticky Notes, on every lesson and screen (app/notes.js). They stay on this device. */
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = '../app/notes.css?v=5'; document.head.appendChild(css);
  const ready = ['notes-store.js?v=1', 'notes.js?v=5'].reduce((p, f) => p.then(() => new Promise((yes) => { const s = document.createElement('script'); s.src = '../app/' + f; s.onload = s.onerror = yes; document.body.appendChild(s); })), Promise.resolve());

  /* Web: keep a copy of the visited pages, so that they open again without internet. The Android application already contains everything. */
  if (!native && 'serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register('../sw.js').catch(() => {}));

  let remOk; const reminders = new Promise((yes) => { remOk = yes; });
  if (native) {
    document.addEventListener('click', (e) => { const a = e.target.closest('a[target="_blank"]'); if (a && a.origin === location.origin) a.removeAttribute('target'); }, true);
    const s = document.createElement('script'); s.src = '../vendor/capacitor.js';
    s.onload = () => {
      const App = window.capacitorExports.registerPlugin('App');
      // Back: close what is open, then go to the previous screen; on the home screen, leave the application.
      App.addListener('backButton', (x) => {
        if (window.BP_NOTES && window.BP_NOTES.back()) return;                         // a note is open: put it away
        const pop = document.querySelector('.hub-pop:not([hidden]), dialog[open]');
        if (pop && pop.dataset.locked) { App.minimizeApp(); return; }                    // an update that cannot wait: leave, not close
        if (pop) { if (pop.close) pop.close(); else document.querySelector('.hub-switch-btn').click(); return; }
        if (isApp && active() === 'home') { App.minimizeApp(); return; }
        if (x.canGoBack && history.length > 1) history.back(); else location.href = '../app/index.html#/';
      });
      const c = document.createElement('link'), u = document.createElement('script'); c.rel = 'stylesheet'; c.href = '../app/update.css'; u.src = '../app/update.js';
      u.onload = () => window.BP_UPDATE.start(App).catch(() => {}); document.head.appendChild(c); document.body.appendChild(u);
      const r = document.createElement('script'); r.src = '../app/reminders.js';
      r.onload = () => { const M = window.BP_REMINDERS; M.start(window.capacitorExports.registerPlugin('LocalNotifications')).catch(() => {}); remOk(M); }; r.onerror = () => remOk(null); document.body.appendChild(r);
    };
    document.body.appendChild(s);
  }
  window.BP_SHELL = { lang, native, notes: ready, reminders, state: () => sync, redraw() { drawn = ''; draw(); }, syncText: (l) => tr(l)[sync.k] };
})();
