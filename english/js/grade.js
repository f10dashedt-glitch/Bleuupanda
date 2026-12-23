/* English · the one place where a written answer is judged (no DOM, so tools/verify-grading.js can run it).
   Every exercise has one definition in content/. From it come the check, the correction and the explanation.
     a    the model answer(s)          alt   other word orders or wordings that are fully right (tiles)
     also [text, note]  correct English that is not the form asked for: a free new try, and never a mistake
     part [text, note]  right, but something is missing: one free new try
     bad  [regex, mis]  usual errors, to give the right explanation
   judge() returns { ok } or { ok: false, mis } or { again: true, msg } (nothing is counted, the student tries again). */
(function (root) {
  'use strict';
  const NEG = 'do|does|did|is|are|was|were|has|have|had|should|would|could|must|might|need';
  /* Same sentence, same text: capitals, punctuation, spaces, apostrophes, short forms and -ise/-ize do not count. */
  function norm(s) {
    return String(s).normalize('NFKC').toLowerCase().replace(/[\u200b-\u200f\u2060\ufeff]/g, '').replace(/[’‘`´ʼ′]/g, "'").replace(/\s*'\s*(?=(t|s|re|ve|ll|m|d)\b)/g, "'")
      .replace(new RegExp(`\\b(${NEG})nt\\b`, 'g'), "$1n't").replace(/\bcan'?t\b|\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not')
      .replace(/\bi'?m\b/g, 'i am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will')
      .replace(/([a-z]{3})iz(e|es|ed|ing)\b/g, '$1is$2').replace(/[^\p{L}\p{N}' ]/gu, ' ').replace(/(^|\s)'+|'+(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim();
  }
  /* ’s is “is” or “has”, ’d is “would” or “had”: the answer decides which one was meant. */
  function readings(text) {
    let l = [norm(text)];
    [["'s", [' is', ' has']], ["'d", [' would', ' had']]].forEach(([k, v]) => { if (l[0].includes(k)) l = l.concat(...v.map((x) => l.map((t) => t.split(k).join(x)))); });
    return [...new Set(l)];
  }
  function dist(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  /* One wrong letter in one longer word. A missing -s or -d is grammar, not spelling. */
  function slip(answer, given) {
    const x = answer.split(' '), y = given.split(' '); if (x.length !== y.length) return false;
    const df = x.map((w, i) => [w, y[i]]).filter(([p, q]) => p !== q); if (df.length !== 1) return false;
    const [p, q] = df[0], [lo, sh] = p.length > q.length ? [p, q] : [q, p];
    return p.length >= 5 && dist(p, q) === 1 && lo !== sh + 's' && lo !== sh + 'd';
  }

  /* The printed sentence around the blank, or '' when the whole sentence must be written. */
  function sentence(e) {
    if (e.t !== 'fill' || !e.q.includes('___')) return '';
    return e.frame || e.q.replace(/\*/g, '').split('→').pop().replace(/\([^)]*\)\s*$/, '').replace(/^.*?one (word|verb)[^:]*: /, '').trim();
  }
  const words = (s) => norm(s).split(' ').filter(Boolean);
  function around(e) {
    const p = sentence(e).split('___'); if (p.length < 2) return null;
    const v = e.a[0].split(' ');
    // “cross it out”: the verb is written around a word of the sentence.
    return { pre: words(p[0]), post: words(p[p.length - 1]), more: p.length === 3 ? [norm(`${v[0]} ${p[1]} ${v.slice(1).join(' ')}`)] : [] };
  }
  const starts = (l, x) => x.every((w, i) => l[i] === w);
  /* What was written in the blank, when words that are already printed were typed too (even the full sentence). */
  function cores(f, g) {
    const t = g.split(' '), out = [];
    for (let i = Math.min(f.pre.length, t.length - 1); i >= 0; i--) {
      if (!starts(t, f.pre.slice(f.pre.length - i))) continue;
      for (let j = Math.min(f.post.length, t.length - i - 1); j >= 0; j--) if (starts(t.slice(t.length - j), f.post.slice(0, j))) out.push(t.slice(i, t.length - j).join(' '));
    }
    return out;
  }

  /* Passive: read the answer as BE + past participle and name what is really wrong. */
  const BE = ['am', 'is', 'are', 'was', 'were', 'be', 'been', 'being'], one = (w) => ({ has: 'have', is: 'be1', are: 'be1', am: 'be1', was: 'be2', were: 'be2' }[w] || w);
  function passive(answer, given) {
    const a = answer.split(' '), g = given.split(' '), v3 = a.pop(), aux = g.slice(0, -1);
    if (!g.some((w) => BE.includes(w))) return 'passive-be';
    if (g[g.length - 1] !== v3) return 'passive-pp';
    return aux.length && aux.map(one).join(' ') === a.map(one).join(' ') ? 'passive-agree' : 'passive-tense';
  }

  const COPY = (f) => `The missing part is right! But another word is not the same as in the sentence. Read it again, or write only the missing words${f.post.length ? ` before “${f.post.slice(0, 4).join(' ')}”` : ''}.`;
  const find = (l, g) => (l || []).find(([t]) => g.includes(norm(t)));

  /* Typed answers. `tries` = how many free new tries this question has already given. */
  function judge(e, text, tries) {
    const n = tries || 0, f = around(e), all = readings(text), right = e.a.map(norm).concat(f ? f.more : []);
    const near = f ? [...new Set(all.concat(...all.map((g) => cores(f, g))))] : all;
    const yes = (note) => ({ ok: true, given: text, note }), no = (mis, x) => Object.assign({ ok: false, given: text, mis }, x), again = (msg) => ({ again: true, given: text, msg });
    const hit = near.find((g) => right.includes(g));
    if (hit !== undefined) return yes(right.indexOf(hit) > 0 && !(f && f.more.includes(hit)) ? 'Your version is correct too.' : '');
    const also = find(e.also, near); if (also) return n ? yes(also[1]) : again(also[1]);
    const part = find(e.part, near); if (part) return n ? no('missing') : again(part[1]);
    // The most complete reading first: the sentence without its printed words.
    const core = near.slice().sort((a, b) => a.length - b.length);
    for (const g of core) { const b = (e.bad || []).find(([re]) => new RegExp(re).test(g)); if (b) return no(b[1]); }
    if (near.some((g) => right.some((a) => slip(a, g)))) return n ? no('spell') : again('So close! One letter is wrong. Look at the spelling and try again.');
    if (e.verb) {
      const V = root.EN_VERBS || [], o = V.find((v) => near.includes(v.v)); if (o) return no(o.v.split(' ')[0] === e.a[0].split(' ')[0] ? 'pv-particle' : 'pv-meaning', { other: o.v });
      const w = e.a[0].split(' '); let at = 0; all[0].split(' ').forEach((x) => { if (x === w[at]) at += 1; }); if (at === w.length && !n) return again('I can see the verb, but not the same sentence. Write only the phrasal verb.');
    } else if (f) {
      // The blank is right, but a printed word was changed or something was added.
      const inside = right.filter((a) => a.includes(' ')).find((a) => all.some((g) => ` ${g} `.includes(` ${a} `)));
      if (inside) {
        const g = all.find((x) => ` ${x} `.includes(` ${inside} `)), [l, r] = ` ${g} `.split(` ${inside} `).map((x) => x.split(' ').filter(Boolean));
        const same = l.filter((x) => f.pre.includes(x)).length + r.filter((x) => f.post.includes(x)).length;
        return !n && l.length <= f.pre.length && r.length <= f.post.length && same * 2 >= l.length + r.length ? again(COPY(f)) : no('copy');
      }
      if (e.c === 'passive') return no(passive(right[0], core[0]));
    }
    return no(e.tag);
  }

  /* Sentences built from tiles: the tiles “The” and “the” are the same word. */
  function judgeTiles(e, given, tries) {
    const g = norm(given), a = norm(e.a), n = tries || 0, res = (ok, x) => Object.assign({ ok, given }, x);
    if (g === a) return res(true);
    if ((e.alt || []).some((t) => norm(t) === g)) return res(true, { note: 'Your version is correct too.' });
    const also = find(e.also, [g]); if (also) return n ? res(true, { note: also[1] }) : { again: true, given, msg: also[1] };
    const part = find(e.part, [g]); if (part) return n ? res(false, { mis: 'missing' }) : { again: true, given, msg: part[1] };
    const pool = a.split(' '), extra = g.split(' ').filter((w) => { const i = pool.indexOf(w); if (i < 0) return true; pool.splice(i, 1); return false; });
    if (extra.length) return res(false, { mis: e.tag });
    if (pool.length) return res(false, { mis: 'missing' });
    const [s, by] = a.split(' by '), [s2, by2] = g.split(' by ');
    return res(false, { mis: e.c === 'passive' && by && by2 && s2.startsWith(by + ' ') && s.startsWith(by2 + ' ') ? 'passive-swap' : 'order' });
  }

  root.EN_GRADE = { norm, judge, judgeTiles, sentence };
})(typeof window !== 'undefined' ? window : globalThis);
