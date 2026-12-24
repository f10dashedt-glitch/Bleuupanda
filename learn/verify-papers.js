/* Checks the paper exams of English and Dipôle RL. Run: node learn/verify-papers.js */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '..');
let n = 0; const bad = [], ok = (c, m) => { n++; if (!c) bad.push(m); }, near = (a, b, m) => ok(Math.abs(a - b) <= 2e-3 * Math.abs(b), `${m}: ${a} ≠ ${b}`);
const load = (files) => { const w = { console }; w.window = w; vm.createContext(w); files.forEach((f) => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), w, { filename: f })); return w; };
const rl = load(['core', 'lab-a', 'lab-b', 'papers'].map((f) => `dipole-rl/content/${f}.js`).concat('suites/i18n.js', 'learn/sim.js', 'suites/lab.js'));
const en = load(['english/content/verbs.js', 'english/content/course.js', 'english/content/papers.js', 'english/js/grade.js', 'english/js/store.js', 'learn/paper-exam.js']);
const P = en.BP_PAPER, LG = ['fr', 'en', 'ar'];

function shape(papers, ids, langs, total) {
  papers.forEach((p) => {
    const w = p.id, qs = P.questions(p), texts = [p.title, p.about];
    ok(P.max(p) === total, `${w} total ${P.max(p)}`); ok(new Set(qs.map((q) => q.part + q.n)).size === qs.length, w + ' question numbers');
    p.parts.forEach((s, i) => { texts.push(s.title); if (s.intro) texts.push(s.intro); const m = s.q.reduce((a, q) => a + q.p, 0); ok(Math.abs(m - s.pts) < 1e-9, `${w} part ${i + 1}: ${m} of ${s.pts}`); (s.fig || []).forEach((f) => { texts.push(f.cap); ok(!/NaN|undefined/.test(f.svg), w + ' figure'); }); });
    qs.forEach((q) => {
      ok(ids.includes(q.c), `${w} ${q.n} concept ${q.c}`); const m = q.m.reduce((a, x) => a + x[0], 0); ok(Math.abs(m - q.p) < 1e-9, `${w} ${q.n}: marks ${m} of ${q.p}`);
      texts.push(q.ask, q.sol); if (q.h) texts.push(q.h); q.m.forEach((x) => { texts.push(x[1]); ok(x[2] === undefined || (q.f && q.f[x[2]]), `${w} ${q.n} field of mark`); });
      (q.f || []).forEach((f, k) => { texts.push(f.l); ok(q.m.some((x) => x[2] === k), `${w} ${q.n} result ${k} gives no mark`); });
    });
    texts.forEach((x) => langs.forEach((l) => {
      const s = langs.length > 1 ? x[l] : x; if (s === '' && langs.length === 1) return; ok(typeof s === 'string' && s.trim(), `${w} text ${l} ${JSON.stringify(x)}`.slice(0, 120)); if (!s) return;
      ok((s.match(/\$/g) || []).length % 2 === 0, `${w} $ ${s.slice(0, 50)}`); ok(!/undefined|NaN/.test(s), w + ' undefined'); ['p', 'b', 'u'].forEach((t) => ok((s.match(new RegExp(`<${t}>`, 'g')) || []).length === (s.match(new RegExp(`</${t}>`, 'g')) || []).length, `${w} <${t}> ${s.slice(0, 40)}`));
      if (langs.length > 1) { let d = 0; for (const c of s) { if (c === '{') d++; if (c === '}') d--; } ok(d === 0, `${w} braces ${s.slice(0, 60)}`); ok(!/\f|\t|\x08|\r/.test(s), w + ' lost backslash'); if (l === 'en') ok(!/\{,\}/.test(s), `${w} en comma ${s.slice(0, 60)}`); else ok(!/\d\.\d/.test(s), `${w} ${l} point ${s.slice(0, 60)}`); }
    }));
    const all = {}, none = P.score(p, {}); qs.forEach((q) => q.m.forEach((m, i) => { all[q.key + '.' + i] = 1; })); const full = P.score(p, all);
    ok(full.score === total && !full.lost.length, w + ' full mark'); ok(none.score === 0 && none.lost.length === qs.length, w + ' empty paper');
  });
}
shape(rl.SUITES.papers, rl.SUITES.outline.map((o) => o.id), LG, 20); shape(en.SUITES.papers, en.SUITES.outline.map((o) => o.id), ['en'], 40);
LG.forEach((l) => Object.keys(P.UI.fr).forEach((k) => ok(P.UI[l][k], `ui ${l}.${k}`)));

/* physics: every result from its data */
const e = Math.exp, ln2 = Math.LN2, want = {
  'rl-1': { 1.2: [8 / .5e-3], 1.3: [1000 * 1.6 / 16000 * 1e3], 1.4: [.1 / 1000 * 8 / .25e-3], 2.5: [12 / 60 * 1e3, .3 / 60 * 1e3], 2.6: [12 / .2 - 50, 5e-3 * 60], 2.7: [12, 10 * .2], 3.2: [.5 * .3 * .04 * 1e3], 3.3: [200 * e(-2)], 3.4: [2.5 * ln2] },
  'rl-2': { 1.3: [9 / 60 * 1e3, .24 / 60 * 1e3], 1.4: [9 / .15 - 40, 4e-3 * 60], 2.2: [1 / 500 * 1e3, 2400 / 500], 2.3: [80 * 6 / 2400, .2 / 2e-3 - 80], 2.4: [4.8 * (1 - e(-1))], 2.5: [6, 20 * 6 / 100], 3.2: [.5 * .2 * .06 * .06 * 1e3], 3.3: [.4 / 100 * 1e3, 6 / 100 * 1e3], 3.4: [2 * ln2] }
};
rl.SUITES.papers.forEach((p) => { const qs = P.questions(p).filter((q) => q.f); ok(qs.length === Object.keys(want[p.id]).length, p.id + ' all results recomputed'); qs.forEach((q) => { const w = want[p.id][Number(q.n)]; ok(w && w.length === q.f.length, `${p.id} ${q.n} count`); q.f.forEach((f, i) => { near(f.v, w[i], `${p.id} ${q.n}.${i}`); ok(rl.SuLab.judge(String(f.v).replace('.', ','), f.v) === 'ok', `${p.id} ${q.n} accepts its answer`); }); }); });

/* English: the course's own comparison accepts the listed answers and refuses near misses */
const norm = en.EN_GRADE.norm, right = (f, v) => f.a.some((a) => norm(a) === norm(v) || (f.s && norm(f.s + ' ' + a) === norm(v))), find = (i, k) => P.questions(en.SUITES.papers[i]).find((q) => q.n === k && q.part === 1).f[0];
en.SUITES.papers.forEach((p) => P.questions(p).forEach((q) => (q.f || []).forEach((f) => { f.a.forEach((a) => { ok(right(f, a), `${p.id} ${q.n} ${a}`); ok(right(f, ` ${a.toUpperCase()}. `), `${p.id} ${q.n} capitals ${a}`); }); if (f.s) ok(right(f, `${f.s} ${f.a[0]}.`), `${p.id} ${q.n} whole sentence`); ok(!right(f, '') && !right(f, 'xyz'), `${p.id} ${q.n} refuses`); })));
[[0, 'A1', 'ran out of'], [0, 'A4', 'look for'], [0, 'B1', 'painted by the volunteers every year'], [0, 'B2', 'has been collected'], [0, 'B4', 'for break your window'], [1, 'A3', 'looking forward'], [1, 'A4', 'take after'], [1, 'B2', 'is repaired'], [1, 'B3', 'used to go to school'], [1, 'D2', 'b']].forEach(([i, k, v]) => ok(!right(find(i, k), v), `refuses ${v}`));
en.SUITES.papers.forEach((p) => { const words = p.parts[0].intro.replace(/<[^>]+>/g, ' ').split(/\s+/).filter((x) => /[A-Za-z]/.test(x)).length, model = p.parts[2].q[0].sol.replace(/<[^>]+>/g, ' ').split(/\s+/).filter((x) => /[A-Za-z]/.test(x)).length; ok(words > 180 && words < 320, `${p.id} text ${words}`); ok(model > 105 && model < 175, `${p.id} model ${model}`); });
// words quoted from the text are really in the text
[[0, 'turned down'], [0, 'gained more than they have given'], [0, 'turned down their first request for a room'], [1, 'found out'], [1, 'supported'], [1, 'were made by men'], [1, 'Girls have time to go to school'], [1, 'Nobody asked the women what they thought']].forEach(([i, s]) => ok(en.SUITES.papers[i].parts[0].intro.includes(s), `text has “${s}”`));
console.log(`${n} checks`); if (bad.length) { console.log(bad.slice(0, 25).join('\n')); console.log(bad.length + ' problems'); process.exit(1); } console.log('ALL OK');
