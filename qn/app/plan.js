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
  /* A plan: days, each with sittings of about 20 pages at most. */
  const make = (q, days) => cut(q, 0, q.ayat.length - 1, days).map(([a, b]) => ({ from: a, to: b, parts: cut(q, a, b, Math.max(1, Math.round(pages(q, a, b) / 20))) }));
  const api = { cut, make, pages, DAYS: [3, 7, 10, 30, 60] };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.QN_PLAN = api;
})(typeof window !== 'undefined' ? window : globalThis);
