/* BleuPanda · updates of the Android application.
   The site publishes latest-version.json once the new APK can really be downloaded. The application compares it with the installed
   version (given by Android itself) and shows a window. Nothing is downloaded or installed here: the student opens the official page.
   Used by app/shell.js (Android only), download/index.html, tools/*.js and app/verify-update.js. */
(function (root) {
  'use strict';
  const SITE = 'https://f10dashedt-glitch.github.io/Bleuupanda/', SOURCE = SITE + 'latest-version.json', PAGE = SITE + 'download/index.html';
  const APPROVED = [['github.com', '/f10dashedt-glitch/Bleuupanda/releases/'], ['f10dashedt-glitch.github.io', '/Bleuupanda/']];
  const KEY = 'bleuupanda.update', HOUR = 3600000, FRESH = 6 * HOUR, SNOOZE = 24 * HOUR, AWAY = HOUR / 2;
  const T = {
    fr: { opt: 'Nouvelle version', must: 'Mise à jour nécessaire', mustp: 'Cette version de BleuPanda n’est plus prise en charge. Installe la nouvelle pour continuer.', inst: 'Version installée', next: 'Nouvelle version', news: 'Nouveautés', go: 'Mettre à jour', later: 'Plus tard', close: 'Fermer',
      keep: 'Tes progrès, tes résultats et tes réglages restent sur l’appareil.', how: 'Installer la mise à jour', again: 'Ouvrir de nouveau la page', off: 'Pas de connexion. Réessaie quand internet revient.', without: 'Continuer sans connexion', checking: 'Recherche…', last: 'BleuPanda est à jour.', fail: 'Impossible de vérifier pour le moment. L’application fonctionne normalement.',
      steps: ['Sur la page de téléchargement, touche « Télécharger ».', 'Ouvre le fichier BleuPanda téléchargé. Il est aussi dans l’application Fichiers, dossier Téléchargements.', 'Si Android le demande, autorise ton navigateur à installer des applications, puis reviens en arrière.', 'Touche « Mettre à jour », puis ouvre BleuPanda.'], warn: 'Ne désinstalle pas BleuPanda : la nouvelle version s’installe par-dessus l’ancienne.' },
    en: { opt: 'New version', must: 'Update needed', mustp: 'This version of BleuPanda is no longer supported. Install the new one to continue.', inst: 'Installed version', next: 'New version', news: 'What is new', go: 'Update', later: 'Later', close: 'Close',
      keep: 'Your progress, results and settings stay on the device.', how: 'Install the update', again: 'Open the page again', off: 'No connection. Try again when the internet is back.', without: 'Continue without connection', checking: 'Searching…', last: 'BleuPanda is up to date.', fail: 'Cannot check right now. The application works normally.',
      steps: ['On the download page, tap “Download”.', 'Open the downloaded BleuPanda file. It is also in the Files application, in the Downloads folder.', 'If Android asks, allow your browser to install applications, then go back.', 'Tap “Update”, then open BleuPanda.'], warn: 'Do not uninstall BleuPanda: the new version installs over the old one.' },
    ar: { opt: 'إصدار جديد', must: 'التحديث ضروري', mustp: 'لم يعد هذا الإصدار من BleuPanda مدعوما. ثبت الإصدار الجديد للمتابعة.', inst: 'الإصدار المثبت', next: 'الإصدار الجديد', news: 'الجديد', go: 'تحديث', later: 'لاحقا', close: 'إغلاق',
      keep: 'يبقى تقدمك ونتائجك وإعداداتك على الجهاز.', how: 'تثبيت التحديث', again: 'افتح الصفحة من جديد', off: 'لا يوجد اتصال. أعد المحاولة عند عودة الإنترنت.', without: 'المتابعة دون اتصال', checking: 'جار البحث…', last: 'BleuPanda محدث.', fail: 'يتعذر التحقق الآن. يعمل التطبيق بشكل عادي.',
      steps: ['في صفحة التحميل اضغط على «تحميل».', 'افتح ملف BleuPanda الذي تم تحميله. تجده أيضا في تطبيق الملفات، مجلد التنزيلات.', 'إذا طلب Android ذلك، اسمح للمتصفح بتثبيت التطبيقات ثم ارجع.', 'اضغط على «تحديث» ثم افتح BleuPanda.'], warn: 'لا تحذف BleuPanda: يثبت الإصدار الجديد فوق القديم.' }
  };
  const texts = (l) => T[l === 'ary' ? 'ar' : l] || T.fr;

  /* ───────── Rules, without screen or network ───────── */
  const isCode = (n) => Number.isSafeInteger(n) && n > 0 && n <= 2100000000;       // 2100000000: the limit of Android
  const isText = (s, max) => typeof s === 'string' && s.trim() !== '' && s.length <= max;
  const isList = (a) => Array.isArray(a) && a.length > 0 && a.length <= 20 && a.every((x) => isText(x, 300));
  const isDate = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;
  function approved(url) {
    let u; try { u = new URL(url); } catch (e) { return false; }
    return typeof url === 'string' && u.protocol === 'https:' && !u.username && !u.password && !u.port && !/%2e|%2f|%5c/i.test(u.pathname) && APPROVED.some(([h, p]) => u.hostname === h && u.pathname.startsWith(p));
  }
  /* What is wrong in a description of a version; empty when it is good. app/version.json has no download address yet. */
  function problems(x, local) {
    if (!x || typeof x !== 'object' || Array.isArray(x)) return ['not an object'];
    const b = []; if (typeof x.versionName !== 'string' || !/^\d{1,4}\.\d{1,4}\.\d{1,4}$/.test(x.versionName)) b.push('versionName');
    if (!isCode(x.versionCode)) b.push('versionCode'); if (!isCode(x.minimumVersionCode) || x.minimumVersionCode > x.versionCode) b.push('minimumVersionCode');
    if (!isDate(x.releaseDate)) b.push('releaseDate'); if (!isText(x.title, 120)) b.push('title'); if (!isList(x.changelog)) b.push('changelog'); if (!local && !approved(x.downloadUrl)) b.push('downloadUrl');
    return b;
  }
  /* The text of the file, or null when it cannot be trusted. */
  function parse(text) {
    if (typeof text !== 'string' || text.length > 20000) return null; let x; try { x = JSON.parse(text); } catch (e) { return null; }
    return problems(x).length ? null : x;
  }
  /* Only the number decides; the name is for people. */
  const decide = (installed, x) => (!isCode(installed) || !x || x.versionCode <= installed ? 'none' : installed < x.minimumVersionCode ? 'mandatory' : 'optional');
  /* An optional version is shown once, then again only after a day, or if a still newer one appears. A clock moved back does not hide it for ever. */
  const snoozed = (seen, x, now) => !!(seen && seen.code === x.versionCode && now >= seen.at && now - seen.at < SNOOZE);
  const words = (x, l) => { const k = l === 'ary' ? 'ar' : l, t = x.translations && typeof x.translations === 'object' && x.translations[k]; return { title: t && isText(t.title, 120) ? t.title : x.title, list: t && isList(t.changelog) ? t.changelog : x.changelog }; };
  async function download(get) {
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 8000);
    try { const r = await get(SOURCE + '?t=' + Date.now(), { cache: 'no-store', credentials: 'omit', signal: stop.signal }); return r.ok ? parse(await r.text()) : null; } catch (e) { return null; } finally { clearTimeout(timer); }
  }

  /* ───────── In the Android application ───────── */
  const read = (s, k) => { try { return JSON.parse(s.getItem(k) || 'null'); } catch (e) { return null; } }, save = (s, k, v) => { try { s.setItem(k, JSON.stringify(v)); } catch (e) { /* full: only the reminder is lost */ } };
  let me = null, box = null, busy = null, open = (u) => { location.href = u; };            // Capacitor gives an outside address to the browser of the device
  const lang = () => (root.BP_SHELL ? root.BP_SHELL.lang() : 'fr');
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
  function close() { if (!box) return; const b = box; box = null; delete b.dataset.locked; b.close(); b.remove(); }
  function show(x, how) {
    close(); const l = lang(), t = texts(l), w = words(x, l), must = how === 'mandatory', d = el('dialog', 'bp-up'); d.lang = l === 'ary' ? 'ar' : l; d.dir = d.lang === 'ar' ? 'rtl' : 'ltr'; d.setAttribute('aria-labelledby', 'bp-up-h');
    const head = el('header'), logo = el('img'); logo.src = '../app/img/mark.webp'; logo.alt = ''; logo.width = logo.height = 56; const h = el('h2', '', must ? t.must : t.opt); h.id = 'bp-up-h'; h.tabIndex = -1; const ht = el('div'); ht.append(h, el('p', '', must ? t.mustp : w.title)); head.append(logo, ht);
    const v = el('dl'); [[t.inst, me.version], [t.next, x.versionName]].forEach(([a, b], i) => { const c = el('div', i ? 'is-new' : ''), n = el('dd', '', b); n.dir = 'ltr'; c.append(el('dt', '', a), n); v.append(c); });
    const body = el('div', 'bp-up-body'), ul = el('ul'); w.list.forEach((s) => ul.append(el('li', '', s))); body.append(el('h3', '', t.news), ul, el('p', 'bp-up-keep', t.keep));
    const msg = el('p', 'bp-up-msg'); msg.setAttribute('role', 'status'); const acts = el('footer'), go = el('button', 'bp-up-go', t.go), later = el('button', 'bp-up-later', t.later); go.type = later.type = 'button'; acts.append(go); if (!must) acts.append(later);
    later.onclick = close;
    go.onclick = async () => {
      go.disabled = true; msg.textContent = ''; const now = await download(root.fetch.bind(root)); go.disabled = false; if (box !== d) return;
      if (!now || decide(me.code, now) === 'none') { msg.textContent = t.off; if (must) { later.textContent = t.without; if (!later.isConnected) acts.append(later); } return; }
      if (later.textContent === t.without) later.remove();
      h.textContent = t.how; const ol = el('ol'); t.steps.forEach((s) => ol.append(el('li', '', s))); body.replaceChildren(ol, el('p', 'bp-up-keep', t.warn)); go.textContent = t.again; if (!must) later.textContent = t.close; h.focus();
      open(`${PAGE}?lang=${d.lang}`);
    };
    d.append(head, v, body, msg, acts); if (must) d.dataset.locked = '1';
    d.addEventListener('cancel', (e) => { if (must) e.preventDefault(); }); d.addEventListener('close', () => { if (box !== d) return; if (must) d.showModal(); else close(); });
    document.body.append(d); box = d; d.showModal(); h.focus();
    if (!must) save(root.localStorage, KEY, { code: x.versionCode, at: Date.now() });
  }
  /* by: 'page' (start, or another page), 'back' (after an absence, or the connection returned), 'hand' (button in the settings). Answers none, optional, mandatory or failed. */
  async function check(by) {
    if (!me) return 'failed'; if (busy) { await busy; if (by !== 'hand') return 'none'; }
    let done; busy = new Promise((r) => { done = r; });
    try {
      const kept = read(root.sessionStorage, KEY); let x = kept && Date.now() - kept.at >= 0 && Date.now() - kept.at < FRESH ? parse(kept.text) : null;
      if (by !== 'page' || !x || decide(me.code, x) === 'mandatory') { x = await download(root.fetch.bind(root)); if (x) save(root.sessionStorage, KEY, { at: Date.now(), text: JSON.stringify(x) }); }
      if (!x) return 'failed';
      const how = decide(me.code, x); if (how === 'none') { if (box) close(); return how; }
      if (box && box.dataset.locked) return how;
      // A version that can wait never interrupts a lesson: it is shown on the screens of the application only.
      if (how === 'mandatory' || by === 'hand' || (document.documentElement.dataset.app === 'shell' && !snoozed(read(root.localStorage, KEY), x, Date.now()))) show(x, how);
      return how;
    } finally { busy = null; done(); }
  }
  async function start(App, opts) {
    const i = await App.getInfo(); me = { version: i.version, code: Number(i.build) }; if (opts && opts.open) open = opts.open;
    let left = 0; App.addListener('pause', () => { left = Date.now(); }); App.addListener('resume', () => { if (left && Date.now() - left >= AWAY) check('back'); });
    addEventListener('online', () => check('back')); dispatchEvent(new CustomEvent('bp:update')); return check('page');
  }
  const api = { SITE, SOURCE, PAGE, SNOOZE, texts, approved, problems, parse, decide, snoozed, words, download, start, check, installed: () => me };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.BP_UPDATE = api;
})(typeof window !== 'undefined' ? window : globalThis);
