/* BleuPanda Qn · reading plans. A sitting never stops in the middle of a section: it ends with a surah or with a ruku, the traditional
   division of the surahs by subject (boundaries: Tanzil metadata). No stop is invented here. Rules only, no screen. */
(function (root) {
  'use strict';
  const size = (q) => { if (!q.sum) { q.sum = [0]; q.ayat.forEach((a, i) => q.sum.push(q.sum[i] + a.w.reduce((n, w) => n + w.replace(/[^\u0621-\u064a\u0870-\u0882\u0671\u06d1\u06d2]/g, '').length, 0))); } return q.sum; };
  /* Cuts [from, to] (ayah numbers) into n parts of nearly equal length; the end of a surah is preferred to the end of a section. */
  function cut(q, from, to, n) {
    const S = size(q), surah = new Set(q.surahs.map((s) => s.start)), open = [...new Set([...q.ruku, ...surah])].filter((i) => i > from && i <= to).sort((a, b) => a - b);
    const all = S[to + 1] - S[from], one = all / n, out = []; let start = from;
    for (let d = 1; d <= n && start <= to; d += 1) {
      let end = to + 1;
      if (d < n) { let best = Infinity; const goal = S[from] + one * d; open.forEach((i) => { if (i <= start) return; const c = Math.abs(S[i] - goal) / one - (surah.has(i) ? 0.12 : 0); if (c < best) { best = c; end = i; } }); }
      out.push([start, end - 1]); start = end;
    }
    return out;
  }
  const pages = (q, a, b) => q.ayat[b].page - q.ayat[a].page + 1;
  /* A plan: days, each divided into n sittings as chosen by the reader, or without a choice into sittings of about 20 pages at most.
     A day with few sections has fewer sittings than asked: none is cut in the middle to make the number. */
  const make = (q, days, n) => cut(q, 0, q.ayat.length - 1, days).map(([a, b]) => ({ from: a, to: b, parts: cut(q, a, b, n || Math.max(1, Math.round(pages(q, a, b) / 20))) }));
  /* Why a sitting may stop after ayah b: the surah ends, or a section does. */
  const why = (q, b) => (b + 1 >= q.ayat.length || q.ayat[b + 1].s !== q.ayat[b].s ? 'surah' : q.ruku.includes(b + 1) ? 'ruku' : '');
  /* Another number of sittings: what was read stays read. A new sitting is done only when every ayah of it was. */
  function keep(old, done, now) { const read = new Set(); old.forEach((d, i) => d.parts.forEach(([a, b], k) => { if (done.includes(`${i}:${k}`)) for (let x = a; x <= b; x += 1) read.add(x); })); const out = []; now.forEach((d, i) => d.parts.forEach(([a, b], k) => { let all = true; for (let x = a; x <= b && all; x += 1) all = read.has(x); if (all) out.push(`${i}:${k}`); })); return out; }
  const api = { cut, make, pages, why, keep, SITTINGS: [0, 1, 2, 3, 4, 5, 7], DAYS: [3, 7, 10, 30, 60] };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.QN_PLAN = api;
})(typeof window !== 'undefined' ? window : globalThis);
