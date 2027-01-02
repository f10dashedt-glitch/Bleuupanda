/* BleuPanda Qn · new versions of the Android application. The site writes qn/latest.json once the APK can be downloaded; the application
   only compares and shows the page. Nothing is installed here. Used by app.js, ../index.html and ../tools. */
(function (root) {
  'use strict';
  const SITE = 'https://f10dashedt-glitch.github.io/Bleuupanda/qn/', FILES = 'https://github.com/f10dashedt-glitch/Bleuupanda/releases/download/';
  const text = (s, n) => typeof s === 'string' && s.trim() !== '' && s.length <= n, list = (a) => Array.isArray(a) && a.length > 0 && a.length <= 12 && a.every((s) => text(s, 300));
  function read(x) {
    if (!x || !/^\d+\.\d+\.\d+$/.test(x.versionName) || !Number.isSafeInteger(x.versionCode) || x.versionCode < 1 || !/^\d{4}-\d\d-\d\d$/.test(x.date)) return null;
    if (!['ar', 'fr', 'en'].every((l) => x.news && list(x.news[l]))) return null; if (x.url !== undefined && !(text(x.url, 300) && x.url.startsWith(FILES + 'qn-v') && x.url.endsWith('.apk'))) return null; return x;
  }
  async function look(code) { const r = await fetch(SITE + 'latest.json?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) throw new Error('offline'); const x = read(await r.json()); if (!x || !x.url) throw new Error('not valid'); return x.versionCode > code ? x : null; }
  const api = { SITE, FILES, read, look };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.QN_UPDATE = api;
})(typeof window !== 'undefined' ? window : globalThis);
