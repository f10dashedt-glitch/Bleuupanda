/* BleuPanda Qn · what the reader keeps, on this device only. Small things in localStorage, handwriting in IndexedDB. */
(function (root) {
  'use strict';
  const KEY = 'bleupandaqn.v1', DB = 'bleupandaqn', EMPTY = { v: 1, set: { lang: '', theme: 'paper', turn: true, sound: true, volume: 0.5, finger: 'auto' }, r: '', last: {}, marks: {}, saved: [], notes: {}, plan: null };
  const isObj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
  const KEYED = /^(warsh|hafs):\d{1,3}:\d{1,3}$/;
  /* Anything read from a file or an older version is checked; what is not understood is left out, never invented. */
  function clean(x) {
    const s = JSON.parse(JSON.stringify(EMPTY)); if (!isObj(x)) return s;
    if (isObj(x.set)) { const a = x.set; if (['ar', 'fr', 'en'].includes(a.lang)) s.set.lang = a.lang; if (['paper', 'white', 'night'].includes(a.theme)) s.set.theme = a.theme; ['turn', 'sound'].forEach((k) => { if (typeof a[k] === 'boolean') s.set[k] = a[k]; }); if (a.volume >= 0 && a.volume <= 1) s.set.volume = +a.volume; if (['auto', 'yes', 'no'].includes(a.finger)) s.set.finger = a.finger; }
    if (['warsh', 'hafs'].includes(x.r)) s.r = x.r;
    if (isObj(x.last)) ['warsh', 'hafs'].forEach((r) => { const l = x.last[r]; if (isObj(l) && Number.isInteger(l.a) && l.a >= 0 && l.a < (r === 'warsh' ? 6214 : 6236)) s.last[r] = { a: l.a, t: +l.t || 0, put: !!l.put }; });
    const keep = (from, to, ok) => { if (isObj(from)) Object.entries(from).forEach(([k, v]) => { if (KEYED.test(k) && ok(v)) to[k] = v; }); };
    keep(x.marks, s.marks, (v) => Number.isInteger(v) && v >= 0 && v < 4); keep(x.notes, s.notes, (v) => typeof v === 'string' && v.trim() !== '' && v.length <= 20000);
    if (Array.isArray(x.saved)) s.saved = x.saved.filter((b) => isObj(b) && KEYED.test(b.k)).map((b) => ({ k: b.k, t: +b.t || 0 }));
    if (isObj(x.plan) && ['warsh', 'hafs'].includes(x.plan.r) && Number.isInteger(x.plan.days) && x.plan.days >= 1 && x.plan.days <= 120 && Array.isArray(x.plan.done)) s.plan = { r: x.plan.r, days: x.plan.days, t: +x.plan.t || 0, done: x.plan.done.filter((d) => /^\d+:\d+$/.test(d)), ...(Number.isInteger(x.plan.n) && x.plan.n >= 1 && x.plan.n <= 10 ? { n: x.plan.n } : {}) };
    return s;
  }
  const inkOk = (k, a) => /^(nb:)?(warsh|hafs):\d{1,3}$/.test(k) && Array.isArray(a) && a.every((s) => isObj(s) && ['pen', 'mark', 'line'].includes(s.t) && /^#[0-9a-f]{6}$/.test(s.c) && s.w > 0 && s.w < 0.2 && Array.isArray(s.p) && s.p.length % 3 === 0 && s.p.every(Number.isFinite));
  if (typeof module !== 'undefined' && module.exports) { module.exports = { clean, inkOk, EMPTY }; return; }

  let state; try { state = clean(JSON.parse(localStorage.getItem(KEY))); } catch (e) { state = clean(null); }
  const open = new Promise((yes, no) => { const q = indexedDB.open(DB, 1); q.onupgradeneeded = () => q.result.createObjectStore('ink'); q.onsuccess = () => yes(q.result); q.onerror = () => no(q.error); });
  const tx = async (mode, f) => { const db = await open; return new Promise((yes, no) => { const t = db.transaction('ink', mode), r = f(t.objectStore('ink')); t.oncomplete = () => yes(r && r.result); t.onerror = t.onabort = () => no(t.error); }); };
  const ink = { get: (k) => tx('readonly', (s) => s.get(k)).then((x) => x || []), put: (k, v) => tx('readwrite', (s) => (v.length ? s.put(v, k) : s.delete(k))), keys: () => tx('readonly', (s) => s.getAllKeys()) };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch (e) { return false; } };
  async function backup() { const all = {}; for (const k of await ink.keys()) all[k] = await ink.get(k); return JSON.stringify({ app: 'BleuPanda Qn', v: 1, date: new Date().toISOString(), state, ink: all }); }
  /* Reads a backup. Gives what it holds, and a function that writes it over the present content. */
  function restore(text) {
    const x = JSON.parse(text); if (!isObj(x) || x.app !== 'BleuPanda Qn' || x.v !== 1 || !isObj(x.ink)) throw new Error('not a backup'); const s = clean(x.state), sheets = Object.entries(x.ink).filter(([k, v]) => inkOk(k, v));
    return { date: x.date, sheets: sheets.length, notes: Object.keys(s.notes).length, saved: s.saved.length, async write() { await tx('readwrite', (o) => { o.clear(); sheets.forEach(([k, v]) => o.put(v, k)); }); localStorage.setItem(KEY, JSON.stringify(s)); } };
  }
  root.QN_STORE = { state, save, ink, backup, restore };
})(typeof window !== 'undefined' ? window : globalThis);
