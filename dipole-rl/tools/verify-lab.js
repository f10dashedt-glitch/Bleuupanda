/* Checks for the "Séance" tab of the Dipôle RL course. Run: node dipole-rl/tools/verify-lab.js
   1. Material: 3 languages, delimiters, KaTeX-safe strings, options, ids, sliders that contain their start value.
   2. Physics: curves against direct integration and known values; every paper result recomputed from its data.
   3. Engine: 14 concepts x goals x times x modes, sessions are never empty and never repeat a question. */
'use strict';
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..', '..');
global.window = global;
const page = fs.readFileSync(path.join(root, 'dipole-rl', 'index.html'), 'utf8');
[...page.matchAll(/<script src="([^"?]+)/g)].map((m) => m[1]).filter((f) => !/^https?:/.test(f) && !/(app|theme|tutor|magnifier|hub)\.js$/.test(f) && !/^\.\.\/(app|vendor)\//.test(f)).forEach((f) => (0, eval)(fs.readFileSync(path.join(root, 'dipole-rl', f), 'utf8')));
const S = window.SUITES, M = window.SU_MODEL, LAB = window.SuLab; let n = 0; const bad = [];
const ok = (c, m) => { n++; if (!c) bad.push(m); }, near = (a, b, m, tol) => ok(Math.abs(a - b) <= (tol || 1e-3) * Math.max(1e-12, Math.abs(b)), `${m}: ${a} ≠ ${b}`);

/* 1 · material */
const text = (o, w) => ['fr', 'en', 'ar'].forEach((l) => {
  const s = o && o[l]; ok(typeof s === 'string' && s.trim(), `${w} missing ${l}`); if (!s) return;
  ok((s.match(/\$/g) || []).length % 2 === 0, `${w} [${l}] odd $`); ok((s.match(/\\left/g) || []).length === (s.match(/\\right/g) || []).length, `${w} [${l}] left/right`);
  let d = 0; for (const c of s.replace(/\\[{}]/g, '')) { if (c === '{') d++; if (c === '}') d--; } ok(d === 0, `${w} [${l}] braces`);
  ok(!/[A-Za-z]\t|\f|\x08|\x0b|\r/.test(s), `${w} [${l}] lost backslash`);
  (s.match(/\$[^$]+\$/g) || []).forEach((m) => { ok(!/[<’]/.test(m), `${w} [${l}] unsafe math ${m}`); if (l === 'en') ok(!/\{,\}/.test(m), `${w} en decimal comma ${m}`); });
  if (l !== 'en') ok(!/\d\.\d/.test(s), `${w} [${l}] decimal point: ${(s.match(/.{0,8}\d\.\d.{0,5}/) || [])[0]}`);
  if (l === 'ar') { const words = s.replace(/<[^>]+>/g, '').replace(/\$[^$]+\$/g, ''); ok(!/[A-Za-zéèà]{4,}/.test(words), `${w} [ar] Latin words: ${words.slice(0, 60)}`); }
});
const quest = (q, w) => { text(q.q, w + '.q'); text(q.h, w + '.h'); ok(q.o.length === 3, w + ' options'); q.o.forEach((o, i) => text(o, `${w}.o${i}`)); ok(new Set(q.o.map((o) => o.fr)).size === 3, w + ' duplicate options'); };
S.outline.forEach(({ id }) => {
  const x = S.lab[id]; ok(x, id + ' has no material'); if (!x) return;
  text(x.prob.s, id + '.prob'); x.prob.o.forEach((o) => text(o, id + '.prob.o'));
  ok(x.kind === 'formula' ? x.disc : x.predict && x.ask, id + ' first contact');
  if (x.disc) { text(x.disc.see, id + '.see'); quest(x.disc.a, id + '.disc.a'); quest(x.disc.b, id + '.disc.b'); text(x.disc.rule, id + '.rule'); }
  if (x.predict) quest(x.predict, id + '.predict');
  if (x.ask) { text(x.ask.s, id + '.ask'); quest(x.ask.q, id + '.ask.q'); ok(x.sim.w.some((w) => w.k === x.ask.k), id + ' ask slider'); }
  if (x.derive) { text(x.derive.g, id + '.goal'); x.derive.st.forEach((s, i) => { quest(s.q, `${id}.d${i}`); text({ fr: `$${s.l}$`, en: `$${s.l}$`, ar: `$${s.l}$` }, `${id}.l${i}`); }); }
  text(x.explain.q, id + '.explain'); x.explain.pts.forEach((p) => text(p, id + '.pt')); ok(Object.values(S.concepts[id].stages).some((g) => g.some((q) => q.id === x.explain.next)), id + ' next question');
  text(x.paper.s, id + '.paper'); text(x.paper.h, id + '.paper.h'); text(x.paper.sol, id + '.sol'); x.paper.c.forEach((c) => text(c, id + '.crit'));
  text(x.sim.look, id + '.look'); ok(M.modes[x.sim.mode], id + ' mode');
  x.sim.w.forEach((w) => { ok(w.val >= w.min && w.val <= w.max && Math.abs((w.val - w.min) / w.step - Math.round((w.val - w.min) / w.step)) < 1e-6, `${id} slider ${w.k} start`); });
  // every corner of the sliders: finite values inside the graph
  const corners = x.sim.w.reduce((a, w) => a.flatMap((p) => [w.min, w.max, w.val].map((v) => Object.assign({}, p, { [w.k]: v }))), [Object.assign({}, x.sim.p)]);
  corners.forEach((p) => { const m = M.modes[x.sim.mode](p); m.panels.forEach((P) => P.curves.forEach((c) => { for (let i = 0; i <= 60; i++) { const v = c.f(m.x.min + (m.x.max - m.x.min) * i / 60) * P.s; if (!(isFinite(v) && v >= P.min - 1e-6 && v <= P.max + 1e-6)) { ok(false, `${id} ${c.n} leaves the graph: ${v} ${JSON.stringify(p)}`); break; } } n++; })); });
});
Object.keys(LAB.UI.fr).forEach((k) => ['en', 'ar'].forEach((l) => ok(LAB.UI[l][k], `ui ${l}.${k}`)));

/* 2 · physics */
const euler = (f, y0, t) => { const k = 40000, h = t / k; let y = y0; for (let i = 0; i < k; i++) y += h * f(y); return y; };
[[6, .1, 90, 10], [12, .3, 45, 5], [6, .2, 50, 0]].forEach(([E, L, R, r]) => { const m = M.rise({ E, L, R, r }); [0.4, 1, 3].forEach((k) => { const t = k * m.tau; near(m.i(t), euler((i) => (E - (R + r) * i) / L, 0, t), 'rise', 1e-3); near(m.uR(t) + m.uL(t), E, 'uR+uL=E'); }); near(m.uL(0), E, 'uL(0)'); near(m.i(m.tau) / m.I, 0.632, '63 %', 1e-3);
  const f = M.fall({ E, L, R, r }); near(f.i(0), E / (R + r), 'no jump'); near(f.i(2 * f.tau), euler((i) => -(R + r) * i / L, f.I0, 2 * f.tau), 'fall', 1e-3); near(f.uL(f.tau), -f.uR(f.tau), 'uL=-uR'); near(f.i(f.tau) / f.I0, 0.368, '37 %', 1e-3); });
{ const a = M.tri({ U: 6, R: 1500, L: .1, h: 4e-4 }); near(a.k, 3e4, 'slope'); near(a.ub(1e-4), 2, 'exercise 1 u_b'); near(a.ub(5e-4), -2, 'other half'); near(M.tri({ U: 6, R: 1500, L: .1, h: 2e-4 }).ub(1e-4), 4, 'half period, double step'); }
near(M.energy(.8, .5), .1, 'energy'); near(M.modes.kick({ R: 200, L: .25 }).panels[0].curves[1].f(0), -48, 'kick'); near(M.modes.lamps({ L: .4 }).lamps[1].f(1), 1, 'lamps end equal');
const e = Math.exp, want = {
  l1: [3 / 60 * 1e3, 1 / .05], l2: [5 * .4 + .3 * 10, 5 * .4 - .3 * 20, 5 * .4], l3: [8 / .5e-3, 1.2 * 2000 / (8 / .5e-3) * 1e3], l4: [12 / .4, 12 / 24, 8 * 12 / 24], l5: [.3 / 60 * 1e3, 9 / 60 * 1e3],
  l6: [50 / .25, .2 * (1 - e(-1)) * 1e3, .005 * Math.log(2) * 1e3], l7: [.12 / 60 * 1e3, 6 / 60 * 1e3, 100 * (1 - e(-1))], l8: [.2 / 80 * 1e3, 10 * 8 / 80, 70 * 8 / 80], l9: [50 * 12 / 60, 10 * 12 / 60, 2 + 10 * e(-1)],
  l10: [.04 / 20 * 1e3, 5 / 20, 1 / 250 * 1e3, 50 / 250], l11: [9 / 90 * 1e3, .27 / 90 * 1e3, 100 * e(-2)], l12: [10 * .15, -70 * .15, 70 * .15 * e(-2)], l13: [.5 * .8 * .25 * 1e3, .5 * .8 * .0625 * 1e3, 75], l14: [8 / .1, 10 / .1 - 80, 1.5e-3 * 100 * 1e3]
};
Object.keys(want).forEach((id) => { ok(want[id].length === S.lab[id].paper.f.length, id + ' result count'); want[id].forEach((v, i) => near(S.lab[id].paper.f[i].v, v, `${id} paper ${i}`)); });
near(.1 / 120 * 1e3, .83, 'l14 table', 5e-3);
[['5,7', 5.6788, 'ok'], ['5.68', 5.6788, 'ok'], ['1,6×10^4', 16000, 'ok'], ['1.6e4', 16000, 'ok'], ['16 000', 16000, 'ok'], ['0,05', 50, 'unit'], ['4', -4, 'sign'], ['−4', -4, 'ok'], ['٢٫٥', 2.5, 'ok'], ['', 5, 'empty'], ['abc', 5, 'empty'], ['60', 50, 'off'], ['37', 63.21, 'off'], ['0', 5, 'off']].forEach(([a, b, c]) => ok(LAB.judge(a, b) === c, `judge ${a} for ${b}: ${LAB.judge(a, b)}`));

/* 3 · sessions */
let state; const api = { L: (o) => o.fr, t: (k) => k, typeset() {}, lang: () => 'fr', state: () => state, save() {}, mastered: () => false, markDay() {}, record() {}, recall() {} };
const fresh = () => ({ questions: {}, recall: {} }), qids = (it) => it.filter((x) => x.type === 'ex').map((x) => x.id);
const every = (lab, label) => ['new', 'review', 'weak', 'hard', 'exam', 'explore'].forEach((goal) => [5, 10, 20, 30].forEach((minutes) => [false, true].forEach((paper) => [''].concat(S.outline.map((o) => o.id)).forEach((concept) => {
  const p = lab.makePlan({ goal, minutes, paper, concept }), it = lab.LEARN.items(p, Date.now()), q = qids(it), w = `${label} ${goal} ${minutes} ${paper} ${concept}`;
  ok(it.length, w + ' empty'); ok(new Set(q).size === q.length, w + ' repeats ' + q); ok(p.total <= minutes + 1, w + ' too long ' + p.total); ok(p.steps.every((s) => lab.LEARN.items({ goal, minutes, paper, steps: [s] }, Date.now()).length), w + ' empty step'); ok(paper || !p.steps.some((s) => s.method === 'independent'), w + ' paper on screen'); ok(!p.steps.some((s, i) => s.method === 'practice' && p.steps.slice(0, i).some((k) => k.c === s.c && k.method === 'transfer')), w + ' practice after transfer');
}))));
state = fresh(); let lab = LAB.create(api); every(lab, 'new'); ok(lab.LEARN.model('l1', Date.now()).k === 'new', 'starts new');
const all = S.outline.flatMap((o) => Object.values(S.concepts[o.id].stages).flat().map((q) => Object.assign({ concept: o.id }, q)));
all.forEach((q, i) => lab.seen(q, i % 3 > 0, i % 3 ? null : q.options.find((o) => o.mis).mis)); every(lab, 'mixed');
Object.values(state.lab.miss).forEach((m) => { m.at -= 7e5; }); const open = lab.misses(Date.now()).length; ok(open === Math.ceil(all.length / 3), 'open mistakes ' + open);
const rep = lab.LEARN.items({ goal: 'review', minutes: 10, paper: false, steps: [{ method: 'repair', c: null }] }, Date.now()); ok(rep.length === 4 && rep.filter((x) => x.fix !== x.id).length >= 3, 'repair uses new questions'); every(lab, 'due');
state = fresh(); lab = LAB.create(api); all.filter((q) => q.concept === 'l5').forEach((q) => lab.seen(q, true)); ok(lab.LEARN.model('l5', Date.now()).k === 'mastered', 'mastered'); all.filter((q) => q.concept === 'l6').forEach((q) => lab.seen(q, false, 'x')); ok(lab.LEARN.model('l6', Date.now()).k === 'not', 'not understood');
state = fresh(); state.questions['l2-u1'] = { attempts: 1, firstCorrect: 0, wrong: 1, firstEver: false }; lab = LAB.create(api); ok(lab.misses(Date.now()).length === 1 && lab.LEARN.model('l2', Date.now()).n === 1, 'older quiz answers count');
console.log(`${n} checks`); if (bad.length) { console.log(bad.slice(0, 25).join('\n')); console.log(bad.length + ' problems'); process.exit(1); } console.log('ALL OK');
