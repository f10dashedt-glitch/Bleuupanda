/* BleuPanda Qn · the meaning of an ayah: "al-Tafsir al-Muyassar" of the King Fahd Complex, shown exactly as in its file.
   Nothing here writes, shortens or translates an explanation: if the file is missing or changed, nothing is shown. */
(function (root) {
  'use strict';
  const SHA = '50e497328191702c8654472bf1335652d83c8771f7ec21e61e7d3cced7ad78d1';   // made by tools/build-tafsir.py
  let got = null;
  function load(base) {
    if (!got) got = (async () => {
      const x = await fetch(base + 'muyassar.json'); if (!x.ok) throw new Error('missing'); const b = await x.arrayBuffer();
      const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map((n) => n.toString(16).padStart(2, '0')).join(''); if (h !== SHA) throw new Error('changed');
      return JSON.parse(new TextDecoder().decode(b));
    })().catch((e) => { got = null; throw e; });
    return got;
  }
  /* The explanation follows the ayat of Hafs: an ayah of Warsh may need two or three of them. */
  const range = (m, q, a) => (q.r === 'hafs' ? [a, a] : m.warsh[a]);
  function of(m, q, a) { const [f, t] = range(m, q, a), out = []; for (let i = f; i <= t; i += 1) if (!out.length || bare(m.ayat[i]) !== bare(out[out.length - 1])) out.push(m.ayat[i]); return out; }
  const bare = (s) => s.replace(/^\[[^\]]*\]\s*/, '');
  /* Ayat that follow each other and have the same explanation are shown together: [[from, to, texts]] */
  function group(m, q, from, to) { const out = []; for (let a = from; a <= to; a += 1) { const x = of(m, q, a), l = out[out.length - 1]; if (l && l[2].map(bare).join() === x.map(bare).join()) l[1] = a; else out.push([a, a, x]); } return out; }
  /* [text, is it a quotation of the Quran?] */
  const parts = (s) => s.split(/(\ufd61[^\ufd60]*\ufd60)/).filter(Boolean).map((x) => (x[0] === '\ufd61' ? [x.slice(1, -1), true] : [x, false]));
  const api = { SHA, load, range, of, group, parts };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.QN_MEANING = api;
})(typeof window !== 'undefined' ? window : globalThis);
