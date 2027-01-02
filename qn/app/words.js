/* BleuPanda Qn · the words of the Quran explained: "al-Muyassar fi Gharib al-Quran" of the King Fahd Complex, shown exactly as in its file.
   Nothing here explains a word by itself: if the file is missing or changed, nothing is shown. */
(function (root) {
  'use strict';
  const SHA = '3b7e8271599fd4a38835c696fc28bc2fcb676298d0d373c7b67d510c3f3dd899';   // made by tools/build-words.py
  let got = null;
  function load(base) {
    if (!got) got = (async () => {
      const x = await fetch(base + 'words.json?v=1'); if (!x.ok) throw new Error('missing'); const b = await x.arrayBuffer();
      const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map((n) => n.toString(16).padStart(2, '0')).join(''); if (h !== SHA) throw new Error('changed');
      return JSON.parse(new TextDecoder().decode(b));
    })().catch((e) => { got = null; throw e; });
    return got;
  }
  /* The file follows Hafs. In Warsh each phrase is on the same words; other: the two Mushafs do not write it alike, so both are shown. */
  const seen = new WeakMap();
  function index(d, q) {
    let m = seen.get(q); if (m) return m; m = new Map();
    d.words.forEach((x, k) => { const w = q.r === 'hafs' ? x : d.warsh[k]; if (!w) return; const o = { a: w[0], i: w[1], n: w[2], phrase: x[3], why: x[4], other: q.r !== 'hafs' && w[3] === 1 }; if (!m.has(o.a)) m.set(o.a, []); m.get(o.a).push(o); });
    m.forEach((l) => l.sort((x, y) => x.i - y.i || y.n - x.n)); seen.set(q, m); return m;
  }
  const of = (d, q, a) => index(d, q).get(a) || [];
  /* The phrase as the Mushaf writes it, without the number of the ayah. It may run into the next ayah. */
  const text = (q, o) => { const out = []; let a = o.a, i = o.i; while (out.length < o.n && q.ayat[a]) { if (i >= q.ayat[a].w.length) { a += 1; i = 0; continue; } out.push(q.ayat[a].w[i]); i += 1; } return out.join(' ').replace(/[ \u00a0]*\u06dd[\u0660-\u0669]+/g, '').replace(/[\u06de\u06e9]\s*/g, '').trim(); };
  /* Every place where the same letters form a word. Only a comparison of letters: no root, no meaning. */
  function places(q, plain, a, i) { const w = plain(q.ayat[a].w[i], true), out = []; if (!w) return out; q.ayat.forEach((x, k) => { const n = x.w.filter((v) => plain(v, true) === w).length; if (n) out.push([k, n]); }); return out; }
  const parts = (s) => s.split(/(\ufd3f[^\ufd3e]*\ufd3e)/).filter(Boolean).map((x) => (x[0] === '\ufd3f' ? [x.slice(1, -1), true] : [x, false]));
  const api = { SHA, load, of, text, places, parts }; if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.QN_GHARIB = api;
})(typeof window !== 'undefined' ? window : globalThis);
