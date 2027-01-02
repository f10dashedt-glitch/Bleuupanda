/* BleuPanda Qn · the library of topics. data/topics.json holds only references to ayat, never their text: the words of the Quran always come from
   the official file. The reason shown under an ayah is a sentence copied from al-Tafsir al-Muyassar, not written here. Numbers follow Hafs. */
(function (root) {
  'use strict';
  const TYPES = ['direct', 'guidance', 'context'], STATUS = ['draft', 'review', 'verified', 'published'];
  let got = null;
  function load(base) { if (!got) got = fetch(base + 'topics.json?v=1').then((r) => { if (!r.ok) throw new Error('missing'); return r.json(); }).then((d) => { d.topics = d.topics.filter((x) => x.status !== 'draft'); d.topics.forEach((x) => { x.refs = x.refs.filter((r) => r.status !== 'draft'); }); return d; }).catch((e) => { got = null; throw e; }); return got; }

  /* Every reference in the numbers of the riwaya being read. m: the file of meanings, which also says what ayat of Hafs an ayah of Warsh holds. */
  function bind(d, m, q) {
    const start = []; d.ayat.reduce((n, x, i) => { start[i] = n; return n + x; }, 0); const back = [];
    if (q.r !== 'hafs') m.warsh.forEach(([f, t], i) => { for (let h = f; h <= t; h += 1) back[h] = back[h] || [i, i], back[h][1] = i; });
    const here = (h) => (q.r === 'hafs' ? [h, h] : back[h]), by = new Map();
    const refs = new Map(d.topics.map((x) => [x.id, x.refs.map((r) => { const from = here(start[r.s - 1] + r.a - 1)[0], to = here(start[r.s - 1] + r.b - 1)[1]; for (let a = from; a <= to; a += 1) { if (!by.has(a)) by.set(a, []); if (!by.get(a).includes(x)) by.get(a).push(x); } return { from, to, type: r.type, why: r.why, status: r.status }; })]));
    return { d, q, refs: (id) => refs.get(id), of: (a) => by.get(a) || [], get: (id) => d.topics.find((x) => x.id === id), in: (c) => d.topics.filter((x) => x.cats.includes(c)) };
  }

  /* ───── Search: titles, keywords, then the place or the words of an ayah. No guessing: every result can be explained. ───── */
  const SMALL = new Set(['في', 'من', 'على', 'عن', 'الى', 'و', 'le', 'la', 'les', 'l', 'de', 'des', 'du', 'd', 'et', 'the', 'of', 'and', 'in', 'to']);
  const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0655\u0670\u0640]/g, '').toLowerCase().replace(/\u0629/g, '\u0647').replace(/\u0649/g, '\u064a').replace(/[^a-z0-9\u0621-\u064a\u0660-\u0669]+/g, ' ').trim();
  const stem = (w) => { const x = w.replace(/^(وال|بال|فال|كال|ال|لل)(?=..)/, ''); return x; };
  const words = (s) => plain(s).split(' ').filter((w) => w && !SMALL.has(w)).map(stem);
  const near = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i += 1) { const c = [i]; for (let j = 1; j <= b.length; j += 1) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[b.length] <= 1; };
  const hit = (w, list) => { let best = 0; list.forEach((x) => { const v = x === w ? 3 : w.length > 2 && x.startsWith(w) ? 2 : w.length > 3 && x.includes(w) ? 1 : 0; if (v > best) best = v; }); return best; };
  /* [{topic, score, ayat}] ; cat: only this category. text: the search of the Mushaf (QN_TEXT) */
  function search(lib, ask, cat, text) {
    const W = words(ask); if (!W.length) return []; const out = [], whole = W.join(' ');
    lib.d.topics.forEach((x) => {
      if (cat && !x.cats.includes(cat)) return; const T = x.title.map(words), K = x.keys.flatMap(words), C = x.cats.flatMap((c) => lib.d.cats.find((k) => k.id === c).name.flatMap(words)), A = words(x.about);
      let s = T.some((v) => v.join(' ') === whole) ? 100 : 0, all = true; W.forEach((w) => { const v = Math.max(...T.map((l) => hit(w, l))) * 10 || hit(w, K) * 6 || hit(w, A) * 2 || hit(w, C) * 1; if (!v) all = false; s += v; }); if (all) out.push({ topic: x, score: s, ayat: [] });
    });
    const at = text.place(lib.q, ask), ayat = at !== null ? whereIs(lib.q, ask, at, text) : ask.trim().length > 2 ? text.search(lib.q, ask, 400).list : [];
    ayat.forEach((a) => lib.of(a).forEach((x) => { if (cat && !x.cats.includes(cat)) return; let o = out.find((v) => v.topic === x); if (!o) { o = { topic: x, score: 0, ayat: [] }; out.push(o); } if (o.ayat.length < 3) o.ayat.push(a); o.score += at !== null ? 5 : 0.5; }));
    return out.sort((a, b) => b.score - a.score);
  }
  /* "البقرة 255" is one ayah; "البقرة" alone is the whole surah. */
  const whereIs = (q, ask, at, text) => { const x = q.ayat[at]; if (/[0-9\u0660-\u0669]/.test(ask)) return [at]; const out = []; for (let a = at; a < q.ayat.length && q.ayat[a].s === x.s; a += 1) out.push(a); return out; };
  /* Nothing found: the topics whose words are one letter away, or that share one of the words. */
  function suggest(lib, ask) { const W = words(ask); return lib.d.topics.filter((x) => { const K = x.title.flatMap(words).concat(x.keys.flatMap(words)); return W.some((w) => w.length > 2 && K.some((k) => near(w, k) || (w.length > 3 && k.length > 3 && (k.startsWith(w) || w.startsWith(k))))); }).slice(0, 6); }
  const api = { TYPES, STATUS, load, bind, search, suggest, words }; if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.QN_TOPICS = api;
})(typeof window !== 'undefined' ? window : globalThis);
