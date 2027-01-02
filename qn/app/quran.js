/* BleuPanda Qn · the text. Loads the official text, refuses it if one character changed, and indexes it. No screen here.
   Nothing in the application writes, completes or corrects the text: it is always shown exactly as in the file. */
(function (root) {
  'use strict';
  const SHA = { warsh: '8c8d05ea4331295aeda321753a96ffe0748f6e98f40aa7029ef42cc7b186ff9b', hafs: '4444a046cc2d1f860a539472ca61ebf9e21c8ee2f7b3952dacd420416da648de' };   // made by tools/build-quran.py
  const END = '\u06dd', RUB = '\u06de';

  /* Pages, lines and words as in the file; each word knows its ayah. */
  function index(d) {
    const ayat = [], starts = []; d.surahs.forEach((s, i) => { starts.push(ayat.length); for (let n = 1; n <= s[2]; n += 1) ayat.push({ s: i, n, page: 0, w: [] }); });
    let a = 0, su = -1;
    const pages = d.pages.map((lines, p) => {
      const from = a;
      const out = lines.map((l) => {
        if (typeof l !== 'string') { if (l[0] === 's') su += 1; return { k: l[0], t: l[1], s: su }; }
        return { k: 't', w: l.split(' ').map((t) => { const x = ayat[a]; if (!x.w.length) x.page = p; x.w.push(t); const r = { t, a }; if (t.includes(END)) a += 1; return r; }) };
      });
      const last = out[out.length - 1].w; return { lines: out, from: lines.some((l) => typeof l === 'string') ? out.find((l) => l.k === 't').w[0].a : from, to: last[last.length - 1].a };
    });
    const juz = d.juz, q = { r: d.riwaya, pages, ayat, surahs: d.surahs.map((s, i) => ({ ar: s[0], la: s[1], n: s[2], start: starts[i] })), juz, ruku: d.ruku, hafs: d.hafs || null };
    q.text = (i) => ayat[i].w.join(' ').replace(/[ \u00a0]*\u06dd[\u0660-\u0669]+/, '');
    q.at = (s, n) => (q.surahs[s] && n >= 1 && n <= q.surahs[s].n ? q.surahs[s].start + n - 1 : -1);
    q.juzOf = (i) => { let j = 0; while (j < 29 && juz[j + 1] <= i) j += 1; return j; };
    q.section = (i) => { let k = 0; while (k + 1 < q.ruku.length && q.ruku[k + 1] <= i) k += 1; const from = Math.max(q.ruku[k], q.surahs[ayat[i].s].start), end = Math.min(k + 1 < q.ruku.length ? q.ruku[k + 1] : ayat.length, q.surahs[ayat[i].s].start + q.surahs[ayat[i].s].n); return [from, end - 1]; };
    return q;
  }

  /* Search: the spelling of the Mushaf and today's spelling differ (ٱلۡعَٰلَمِينَ, العالمين), so both are reduced to the same skeleton.
     tight keeps the alefs, including the small one; loose drops them. Used only to find, never to show. */
  function plain(s, tight) {
    s = s.replace(/[\u06dd\u06de\u06e9\u0660-\u0669\u06d6-\u06dc\u00a0\u200f\u0640]/g, '').normalize('NFC')
      .replace(/[\u0623\u0625\u0622\u0671\u0870-\u0882]/g, '\u0627').replace(/\u0624/g, '\u0648').replace(/\u0626/g, '\u064a')
      .replace(/[\u0648\u0649\u064a\u08cc]\u0670(?=[^\u0621-\u064a]*[\u0621-\u064a])/g, '\u0670').replace(/[\u0649\u06cc\u06d2\u06d1]/g, '\u064a').replace(/\u0629/g, '\u0647').replace(/\u0670/g, tight ? '\u0627' : '');
    s = s.replace(/[^\u0627-\u063a\u0641-\u064a]/g, '').replace(/\u064a+/g, '\u064a').replace(/\u0648+/g, '\u0648'); return tight ? s : s.replace(/\u0627/g, '');
  }
  function search(q, ask, max) {
    const say = ask.trim().split(/\s+/); const t = say.map((w) => plain(w, true)).filter(Boolean), l = say.map((w) => plain(w, false)).filter(Boolean); if (!l.length || l.join('').length < 2) return { n: 0, list: [] };
    if (!q.find) q.find = q.ayat.map((a) => ({ t: ' ' + a.w.map((w) => plain(w, true)).filter(Boolean).join(' ') + ' ', l: ' ' + a.w.map((w) => plain(w, false)).filter(Boolean).join(' ') + ' ' }));
    const T = t.join(' '), L = l.join(' '), best = [], more = [], rest = [];
    q.find.forEach((f, i) => { if (f.t.includes(' ' + T + ' ')) best.push(i); else if (f.l.includes(' ' + L + ' ')) more.push(i); else if (f.t.includes(T) || (L.length > 3 && (f.l.includes(L) || f.l.replace(/ /g, '').includes(l.join(''))))) rest.push(i); });   // without spaces: يَٰٓأَيُّهَا is one word in the Mushaf
    const all = best.concat(more, rest); return { n: all.length, list: all.slice(0, max || 60) };
  }
  /* "2:255", "البقرة 255", "البقرة": a place instead of words */
  const digits = (s) => s.replace(/[٠-٩]/g, (c) => c.charCodeAt(0) - 0x660);
  function place(q, ask) {
    const s = digits(ask.trim()); let m = s.match(/^(\d{1,3})\s*[:\s/.،-]\s*(\d{1,3})$/); if (m) { const i = q.at(m[1] - 1, +m[2]); return i < 0 ? null : i; }
    m = s.match(/^(?:سورة\s+)?(.+?)(?:\s+(?:آية\s*|الآية\s*)?(\d{1,3}))?$/); if (!m) return null;
    const la = (x) => x.normalize('NFD').replace(/[^a-zA-Z]/g, '').toLowerCase(), k = plain(m[1], true), e = la(m[1]), i = q.surahs.findIndex((x) => (k && plain(x.ar, true) === k) || (e.length > 2 && (la(x.la) === e || la(x.la).replace(/^a[a-z]?(?=[a-z]{3})/, '') === e)));
    if (i < 0) return null; const a = q.at(i, m[2] ? +m[2] : 1); return a < 0 ? null : a;
  }
  /* The same place in the other riwaya. */
  function move(from, to, i) { if (from.r === to.r) return i; if (from.hafs) return from.hafs[i]; let k = to.hafs.indexOf(i); if (k < 0) to.hafs.forEach((h, j) => { if (h < i) k = j; }); return Math.max(0, k); }

  const cache = {};
  async function load(r, base) {
    if (cache[r]) return cache[r];
    const x = await fetch(base + r + '.json'); if (!x.ok) throw new Error('missing'); const b = await x.arrayBuffer();
    const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map((n) => n.toString(16).padStart(2, '0')).join('');
    if (h !== SHA[r]) throw new Error('changed');
    return (cache[r] = index(JSON.parse(new TextDecoder().decode(b))));
  }
  const api = { SHA, END, RUB, index, plain, search, place, move, load };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.QN_TEXT = api;
})(typeof window !== 'undefined' ? window : globalThis);
