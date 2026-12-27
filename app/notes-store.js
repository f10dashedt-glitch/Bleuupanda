/* BleuPanda · where the Sticky Notes live. Their own IndexedDB database ("bleupanda-notes") on this device, and nowhere else:
   app/sync.js and app/cloud.js never open it, and app/verify-notes.js checks that. The only way out is the file made by "Export".

   Note:  { id, v, at, mod, color, text, strokes, w, h, x, y, aw, open, ctx }
     strokes  [{ c: ink 0-4, s: thickness, p: [x, y, pressure, x, y, pressure…] }]   whole numbers, tenths of a pixel; pressure 0-100
     x y aw   place beside the content, and the width that content had (another screen gives another width)
     ctx      { course, kind, item, part, concept, quote }   stable ids of the content, never a page address
   Rules without screen or database first: app/verify-notes.js runs them. */
(function (root) {
  'use strict';
  const FORMAT = 'bleupanda-notes', VERSION = 1, COLORS = ['blue', 'yellow', 'pink', 'green'], KINDS = ['concept', 'question', 'recall', 'notebook', 'exam', 'sheet', 'exercise'];
  const MAX = 60e6, isObj = (x) => x !== null && typeof x === 'object' && !Array.isArray(x), num = (n, a, b) => typeof n === 'number' && isFinite(n) && n >= a && n <= b;
  const ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/, KEY = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,79}$/;
  const uuid = () => { if (root.crypto && root.crypto.randomUUID) return root.crypto.randomUUID(); const b = root.crypto.getRandomValues(new Uint8Array(16)); b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128; const h = [...b].map((x) => x.toString(16).padStart(2, '0')).join(''); return [h.slice(0, 8), h.slice(8, 12), h.slice(12, 16), h.slice(16, 20), h.slice(20)].join('-'); };

  /* A note with only known, bounded fields, or null when one of them is wrong. */
  function clean(n) {
    if (!isObj(n) || !ID.test(n.id) || n.v !== 1 || !num(n.at, 0, 1e14) || !num(n.mod, 0, 1e14) || !COLORS.includes(n.color) || typeof n.text !== 'string' || n.text.length > 20000) return null;
    if (!num(n.w, 120, 2000) || !num(n.h, 80, 4000) || !num(n.x, -5000, 5000) || !num(n.y, -20000, 20000) || !num(n.aw, 1, 10000) || !Array.isArray(n.strokes) || n.strokes.length > 20000) return null;
    const c = n.ctx; if (!isObj(c) || !KEY.test(c.course) || !KINDS.includes(c.kind) || !KEY.test(c.item) || !(c.part === '' || KEY.test(c.part)) || !(c.concept === '' || KEY.test(c.concept)) || typeof c.quote !== 'string' || c.quote.length > 400) return null;
    const strokes = []; for (const s of n.strokes) { if (!isObj(s) || !Number.isInteger(s.c) || !num(s.c, 0, 4) || !num(s.s, 1, 40) || !Array.isArray(s.p) || !s.p.length || s.p.length % 3 || s.p.length > 60000 || !s.p.every((x) => Number.isInteger(x) && x > -50000 && x < 50000)) return null; strokes.push({ c: s.c, s: s.s, p: s.p.slice() }); }
    return { id: n.id, v: 1, at: n.at, mod: n.mod, color: n.color, text: n.text, strokes, w: n.w, h: n.h, x: n.x, y: n.y, aw: n.aw, open: n.open === true, ctx: { course: c.course, kind: c.kind, item: c.item, part: c.part, concept: c.concept, quote: c.quote } };
  }
  const labelsOf = (l) => { const o = {}; if (isObj(l)) COLORS.forEach((c) => { if (typeof l[c] === 'string' && l[c].trim()) o[c] = l[c].trim().slice(0, 30); }); return o; };
  /* Finds a file cut or changed by accident. It is not a signature. */
  function sum(s) { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(16); }

  function pack(notes, labels, now) {
    const list = notes.map(clean).filter(Boolean).sort((a, b) => a.at - b.at || (a.id < b.id ? -1 : 1));
    return JSON.stringify({ format: FORMAT, version: VERSION, exportedAt: new Date(now).toISOString(), count: list.length, check: sum(JSON.stringify(list)), labels: labelsOf(labels), notes: list });
  }
  /* A future version 2 adds here how to read version 1: { 1: (file) => file of version 2 }. Old backups then stay readable for ever. */
  const MIGRATE = {};
  /* Reads a backup completely before anything is written. Throws 'big', 'json', 'format', 'newer' or 'damaged'. */
  function unpack(text) {
    const no = (m) => { throw new Error(m); }; if (typeof text !== 'string') no('json'); if (text.length > MAX) no('big');
    let b; try { b = JSON.parse(text); } catch (e) { no('json'); }
    if (!isObj(b) || b.format !== FORMAT || !Number.isInteger(b.version) || b.version < 1) no('format'); if (b.version > VERSION) no('newer');
    if (!Array.isArray(b.notes) || b.count !== b.notes.length || b.check !== sum(JSON.stringify(b.notes))) no('damaged');
    while (b.version < VERSION) b = MIGRATE[b.version](b);
    const notes = b.notes.map(clean); if (notes.includes(null) || new Set(notes.map((n) => n.id)).size !== notes.length) no('damaged');
    return { notes, labels: labelsOf(b.labels), at: b.exportedAt };
  }
  /* Same id: the same note. The most recent change wins, and an older one from the file never replaces it. */
  function merge(here, file) {
    const m = new Map(here.map((n) => [n.id, n])), r = { add: [], update: [], same: 0, kept: 0 };
    file.forEach((n) => { const o = m.get(n.id); if (!o) r.add.push(n); else if (n.mod > o.mod) r.update.push(n); else if (n.mod < o.mod) r.kept += 1; else r.same += 1; }); return r;
  }
  const empty = (n) => !n.text.trim() && !n.strokes.length;
  /* The reminder: something changed since the last export, and enough days went by. */
  function reminder(list, meta, now) { const days = meta.remind === undefined ? 30 : meta.remind; if (!days || !list.length) return false; const from = Math.max(meta.exported || 0, meta.asked || 0) || Math.min(...list.map((n) => n.at)); return now - from >= days * 864e5 && list.some((n) => n.mod > (meta.exported || 0)); }
  const rules = { FORMAT, VERSION, COLORS, KINDS, uuid, clean, pack, unpack, merge, sum, empty, reminder };
  if (typeof module !== 'undefined' && module.exports) { module.exports = rules; return; }

  /* ───────── Database ───────── */
  let db = null;
  const open = () => db || (db = new Promise((yes, no) => { const r = root.indexedDB.open('bleupanda-notes', 1); r.onupgradeneeded = () => { r.result.createObjectStore('notes', { keyPath: 'id' }); r.result.createObjectStore('meta'); }; r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); db = null; }; yes(r.result); }; r.onerror = () => { db = null; no(r.error); }; }));
  const run = (mode, f) => open().then((d) => new Promise((yes, no) => { const t = d.transaction(['notes', 'meta'], mode), q = f(t.objectStore('notes'), t.objectStore('meta')); t.oncomplete = () => yes(q && q.result); t.onerror = t.onabort = () => no(t.error || new Error('write')); }));
  const chan = root.BroadcastChannel ? new BroadcastChannel('bleupanda-notes') : null, tell = () => { if (chan) chan.postMessage(1); }, after = (p) => p.then((x) => { tell(); return x; });
  root.BP_NOTES_STORE = Object.assign({
    all: () => run('readonly', (n) => n.getAll()), put: (x) => after(run('readwrite', (n) => { n.put(x); })), remove: (id) => after(run('readwrite', (n) => { n.delete(id); })),
    get: (k) => run('readonly', (n, m) => m.get(k)), set: (k, v) => run('readwrite', (n, m) => { m.put(v, k); }),
    /* All or nothing: one transaction. "replace" keeps the former notes aside, so that it can be undone. */
    addAll: (list) => after(run('readwrite', (n) => { list.forEach((x) => n.put(x)); })),
    replaceAll: (list, old) => after(run('readwrite', (n, m) => { if (old) m.put(old, 'before'); else m.delete('before'); n.clear(); list.forEach((x) => n.put(x)); })),
    onChange: (f) => { if (chan) chan.onmessage = f; }
  }, rules);
})(typeof window !== 'undefined' ? window : globalThis);
