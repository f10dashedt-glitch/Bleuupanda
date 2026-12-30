/* Checks the timed revision: its content, then whole sessions played by simulated students with a simulated clock. node nationaux/verify-revision.js [--table] */
'use strict';
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), w = globalThis, bad = []; let n = 0; w.window = w;
const ok = (c, m) => { n += 1; if (!c && bad.length < 40) bad.push(m); }, json = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, 'data', f + '.json'), 'utf8'));
w.katex = require(path.join(root, 'vendor/katex/katex.min.js')); ['learn/notebook.js', 'nationaux/engine.js', 'nationaux/revision.js', 'learn/ai-provider.js'].forEach((f) => (0, eval)(fs.readFileSync(path.join(root, f), 'utf8')));
const V = w.BP_REVISION, N = w.BP_NATIONAL, cfg = json('revision'), com = json('commun'), index = json('index'), exs = cfg.exercises.map((e) => N.join(json(e), com)), M = V.machine(cfg, exs);

/* Content */
const strings = (o, at) => { if (typeof o === 'string') { const p = o.split('$'); ok(p.length % 2, `${at}: odd number of $`); p.forEach((x, i) => { if (i % 2) { try { w.katex.renderToString(x, { throwOnError: true, strict: false }); } catch (e) { bad.push(`${at}: ${e.message}`); } ok(!/[<>]/.test(x), `${at}: < or >`); } else ok(!/\\[a-z]/.test(x), `${at}: LaTeX outside $`); }); } else if (o && typeof o === 'object') Object.keys(o).forEach((k) => strings(o[k], `${at}.${k}`)); };
strings(cfg, 'revision'); const ids = new Set(index.flatMap((e) => e.questions.map((q) => q.id))); ok(cfg.all === ids.size, 'number of questions');
cfg.ideas.forEach((i) => { ok(i.in.length > 1 && i.in.every((q) => ids.has(q)), `idea « ${i.t} »: at least two real questions`); });
M.qs.forEach((x) => { const c = cfg.questions[x.id]; ok(c && c.c && c.trap && c.just && x.q.correction.idea, `${x.id}: priorities`); ok((!c.given || c.needs) && (!c.needs || c.given || x.q.before) && (c.needs || []).every((q) => M.find(q)), `${x.id}: given and needs`); x.keys.forEach((k, i) => ok(k.length && k.every((s) => cfg.skills[s]), `${x.id} step ${i + 1}: concept without a line in revision.json (${k})`)); });
Object.keys(cfg.questions).forEach((q) => ok(M.find(q), `${q}: not in the exercises`));
M.K.forEach((k) => { const s = cfg.skills[k]; ok(s.rel && s.model && cfg.bank[k], `${k}: incomplete`); ok(M.qs.some((x) => x.keys.some((l) => l.includes(k))), `${k}: no question to apply it`); const m = M.mini(M.firstMini(k)); ok(m.type === 'valeur' || m.o.filter((o) => o.ok).length === 1, `${k}: diagnostic question`); ok(!/f\(|f'|\(C\)|a_n|b_n/.test(JSON.stringify([m.q, m.o])), `${k}: the diagnostic question must not need the exercise`); });
Object.values(cfg.pre).flat().concat(Object.keys(cfg.pre)).forEach((k) => ok(cfg.skills[k], `pre: ${k}`));
const same = (o) => Object.keys(o).sort().join(); ['en', 'ar'].forEach((l) => ok(same(V.UI[l]) === same(V.UI.fr), `interface: texts missing in ${l}`));
[15, 30, 45, 60, 90, 120, 180].forEach((t) => { const p = V.split(t); ok(p.diag + p.work + p.mix + p.recall === t && Object.values(p).every((x) => x >= 2), `split ${t}`); }); ok(JSON.stringify(V.split(90)) === JSON.stringify({ diag: 10, work: 50, mix: 20, recall: 10 }), 'split 90');
ok(V.minutes('') === 90 && V.minutes(5) === 15 && V.minutes(999) === 180 && V.minutes('50') === 50, 'custom length');

/* Students: weak = concepts not mastered, learn = chance to use a concept after its reminder, slow = reading and writing speed. Minutes per action are our estimate. */
const right = (st) => (st.type === 'valeur' || st.v !== undefined ? String(st.v) : st.type === 'ordre' ? st.items.map((_, i) => i) : st.type === 'hypotheses' ? st.o.map((o, i) => (o.need ? i : -1)).filter((i) => i >= 0) : (st.lines || st.o).findIndex((o) => o.ok));
function wrong(st, ex, k) { if (st.v !== undefined) return st.traps && st.traps.length ? String(st.traps[0][0]) : '987'; if (st.type === 'ordre') return st.items.map((_, i) => st.items.length - 1 - i); if (st.type === 'hypotheses') return [st.o.findIndex((o) => !o.need)]; const l = st.lines || st.o, i = l.findIndex((o) => !o.ok && o.err && ex.errors[o.err] && ex.errors[o.err].skill === k); return i >= 0 ? i : l.findIndex((o) => !o.ok); }
function play(total, P, rnd) {
  const st = P.st || { skills: {}, questions: {} }; let now = 1.8e12, steps = 0; const t0 = now, S = M.begin(total, st, now), know = Object.fromEntries(M.K.map((k) => [k, !P.weak.includes(k)])), log = { first: null, natWork: 0, natMix: 0, order: [], phase: {}, paper: 0, twice: 0 }, seen = {}, minisSeen = {};
  const spend = (m) => { now += m * P.slow * 60000; }, min = () => (now - t0) / 60000, go = (a, v) => { const r = M.act(S, a, v, now, () => {}); ok(r !== 'bad', `${total}/${P.name}: answer refused`); JSON.stringify(S); };
  while (S.phase !== 'end') {
    if ((steps += 1) > 900) { bad.push(`${total}/${P.name}: endless session (${S.phase})`); break; }
    const u = S.u, was = S.phase, m0 = min(); if (log.phase[was] === undefined) log.phase[was] = m0;
    if (was === 'diag') { const k = S.list[S.i], m = M.mini(M.firstMini(k)); spend(0.75); if (know[k]) go('ans', right(m)); else if (rnd() < 0.4) go('dk'); else go('ans', m.v !== undefined ? '987' : m.o.findIndex((o) => !o.ok)); }
    else if (was === 'plan') { spend(0.5); go('go'); }
    else if (was === 'recall') { spend(0.4); go('flip'); spend(0.2); go(know[S.list[S.i]] ? 'knew' : 'forgot'); }
    else {
      const { x, cur } = M.at(S), ex = x && x.ex;
      if (u.step === 'mini' || u.step === 'fix') {
        const k = u.step === 'fix' ? u.fk : u.k, m = u.mini && M.mini(u.mini, ex); if (u.step === 'mini' && !u.fb) log.order.push(k);
        if (u.fb || !m) { spend(0.4); if (u.fb && !u.fb.ok && u.tries > 1 && rnd() < 0.5) go('show'); else go('cont'); } else { ok(!minisSeen[u.mini], `${total}/${P.name}: the same small question twice`); minisSeen[u.mini] = 1; spend(u.step === 'fix' ? 1.2 : 1.8); if (rnd() < P.learn) know[k] = true; go('mini', know[k] ? right(m) : (m.v !== undefined ? '987' : m.o.findIndex((o) => !o.ok))); }
      } else if (u.step === 'paper') { if (log.first === null) log.first = min(); const c = Math.max(2, x.min * u.st.length / x.keys.length); u.st.forEach((i) => { const id = `${x.id}:${i}`; if (seen[id]) log.twice += 1; seen[id] = 1; }); if (u.k) { log.natWork += 1; ok(u.st.some((i) => x.keys[i].includes(u.k)), `${total}/${P.name}: ${x.id} does not use ${u.k}`); } else log.natMix += 1; log.paper += c * P.slow; spend(c); go('wrote'); }
      else if (u.step === 'stage') { const k = x.keys[u.st[u.i]], miss = k.find((j) => !know[j]); spend(0.6); go('check', miss && u.tries < 3 ? wrong(cur, ex, miss) : right(cur)); }
      else { spend(u.step === 'corr' ? 1 : 0.2); go('cont'); }
    }
  }
  const R = M.summary(S, now); return Object.assign(log, { used: min(), S, R, know });
}
function lcg(s) { return () => { s = (s * 48271) % 2147483647; return s / 2147483647; }; }
const all = M.K, SOME = ['branche', 'oper', 'tvi'], PRO = [{ name: 'aucune lacune', weak: [], learn: 1, slow: 1 }, { name: '3 lacunes', weak: SOME, learn: 0.8, slow: 1 }, { name: '3 lacunes, lent', weak: SOME, learn: 0.6, slow: 1.5 }, { name: '7 lacunes', weak: ['branche', 'oper', 'tvi', 'limln', 'lncomp', 'mono', 'asym'], learn: 0.7, slow: 1 }, { name: 'tout à revoir', weak: all, learn: 0.6, slow: 1 }, { name: 'tout à revoir, lent', weak: all, learn: 0.4, slow: 1.5 }, { name: 'rapide', weak: SOME, learn: 0.9, slow: 0.6 }];
const table = [];
[15, 30, 45, 60, 90, 120, 180].forEach((T) => PRO.forEach((P) => {
  const l = Array.from({ length: 40 }, (_, i) => play(T, P, lcg(101 + i * 77 + T))), at = `${T} min, ${P.name}`, max = (f) => Math.max(...l.map(f)), avg = (f) => l.reduce((a, x) => a + f(x), 0) / l.length;
  l.forEach((x) => {
    ok(x.first !== null, `${at}: no national question`); ok(x.twice === 0, `${at}: the same step twice`);
    ok(new Set(x.order).size === x.order.length, `${at}: a concept repaired twice`); x.order.forEach((k) => ok(P.weak.includes(k), `${at}: ${k} was already mastered`));
    x.R.errs.forEach((e) => ok(e.k && e.e, `${at}: mistake without a cause`)); ok(Object.values(x.R.sk).every((s) => ['known', 'ok', 'later', 'todo'].includes(s)), `${at}: summary`);
    ok(x.S.phase === 'end' && x.phase.recall !== undefined, `${at}: no recall`);
  });
  table.push({ temps: T, eleve: P.name, 'national dès': +avg((x) => x.first || 0).toFixed(1), 'min sur feuille': +avg((x) => x.paper).toFixed(0), 'q. ciblées': +avg((x) => x.natWork).toFixed(1), 'q. mélangées': +avg((x) => x.natMix).toFixed(1), 'fin (moy.)': +avg((x) => x.used).toFixed(0), 'fin (max)': +max((x) => x.used).toFixed(0), 'revus': +avg((x) => Object.values(x.R.sk).filter((s) => s === 'ok').length).toFixed(1), 'plus tard': +avg((x) => Object.values(x.R.sk).filter((s) => s === 'later').length).toFixed(1), _l: l, _p: P });
}));
/* What « useful practice in the time given » means here */
table.forEach((r) => { const at = `${r.temps} min, ${r.eleve}`, slow = r._p.slow; if (r.temps >= 30) { ok(r['national dès'] <= Math.max(10, r.temps * 0.25) * Math.max(1, slow), `${at}: national question too late (${r['national dès']})`); ok(r['fin (max)'] <= r.temps * 1.12 + 4 * slow, `${at}: ends too late (${r['fin (max)']})`); } else ok(r['fin (max)'] <= r.temps * 1.35 + 4, `${at}: ends too late (${r['fin (max)']})`); if (r.temps === 90) ok(r['min sur feuille'] >= 20, `${at}: too little work on paper`); });

/* Records decide before the diagnosis; a record shared by several concepts only asks for a test */
const idOf = (k) => `${exs[0].skills[k].course}.${exs[0].skills[k].c}`, rec = (l) => ({ skills: Object.fromEntries(l.map(([k, n1, w1]) => [idOf(k), { n: n1, w: w1 }])), questions: {} });
let S = M.begin(90, rec([['tvi', 5, 3], ['oper', 6, 0], ['branche', 4, 2]]), 1e12); ok(S.sk.tvi.s === 'weak' && !S.list.includes('tvi'), 'recorded weakness is not tested again'); ok(S.sk.oper.s === 'known' && !S.list.includes('oper'), 'mastered concept is not tested'); ok(S.list.includes('branche') && S.sk.branche.s === 'todo', 'shared record asks for a test');
S = M.begin(90, { skills: {}, questions: { q: { miss: 'image', last: 'weak' } }, rev: { 5: { sk: { asym: 'later' } } } }, 1e12); ok(S.sk.image.s === 'weak' && S.sk.asym.s === 'weak', 'missed question and last revision');
/* Lessons chosen: nothing from another lesson */
[['suites'], ['logarithme'], ['continuite', 'derivabilite'], ['continuite', 'derivabilite', 'logarithme']].forEach((c) => { const l = M.open(c); ok(l.length >= 4, `${c}: too few questions`); const z = M.begin(120, rec([]), 1e12, c); ok(z.list.every((k) => c.includes(exs[0].skills[k].course)), `${c}: diagnosis outside the lessons`); while (z.phase === 'diag') M.act(z, 'dk', null, 1e12); M.act(z, 'go', null, 1e12); let g = 0; while (['work', 'mix'].includes(z.phase) && (g += 1) < 300) { if (z.u.q) ok(l.includes(M.find(z.u.q)), `${c}: ${z.u.q} belongs to another lesson`); M.act(z, 'skip', null, 1e12); } ok(g < 300 && z.phase === 'recall', `${c}: ends`); });
/* A second revision prefers other questions */
{ const st = rec([]), a = play(90, { name: 'x', weak: [], learn: 1, slow: 1, st }, lcg(5)); st.rev = { 1: a.R }; const b = play(90, { name: 'x', weak: [], learn: 1, slow: 1, st }, lcg(5)); ok(b.R.qs.filter((q) => a.R.qs.includes(q)).length <= 1, 'second revision repeats questions'); }
/* Clock, pause, skip, change of part */
S = M.begin(60, rec([]), 0); ok(Math.abs(M.left(S, 6e5) - 50) < 1e-9, 'clock'); M.act(S, 'pause', null, 6e5); ok(Math.abs(M.left(S, 9e6) - 50) < 1e-9, 'pause'); M.act(S, 'resume', null, 9e6); ok(Math.abs(M.left(S, 9.06e6) - 49) < 1e-9, 'resume');
S = M.begin(90, rec([]), 0); M.act(S, 'phase', null, 1); ok(S.phase === 'plan', 'leave the diagnosis'); M.act(S, 'go', null, 1); ok(S.phase === 'mix' && S.u.q, 'no weak concept: straight to national questions'); for (let i = 0; i < 100 && S.phase === 'mix'; i += 1) M.act(S, 'skip', null, 1); ok(S.phase === 'recall', 'skipping ends'); M.act(S, 'finish', null, 2); ok(S.phase === 'end', 'finish');
S = M.begin(90, rec(all.map((k) => [k, 4, 4])), 0); ['go', 'phase', 'phase'].forEach((a) => M.act(S, a === 'go' && S.phase !== 'plan' ? 'phase' : a, null, 1)); for (let i = 0; i < 4 && S.phase !== 'recall'; i += 1) M.act(S, 'phase', null, 1); ok(S.phase === 'recall' && S.list.length >= 4, 'change of part'); S = M.begin(90, rec([]), 0); M.act(S, 'phase', null, 1); M.act(S, 'go', null, 1 + 95 * 60000); ok(S.phase === 'recall', 'time over: memory, then the sheet');
/* Three failures show the answer and never block; the AI context follows the real step */
S = M.begin(90, { skills: {}, questions: { q: { miss: 'inflexion', last: 'weak' } } }, 0); S.list = []; S.phase = 'plan'; M.act(S, 'go', null, 1); ok(S.u.k === 'inflexion' && M.at(S).x.keys[S.u.st[0]].includes('inflexion') && S.u.st.length < M.at(S).x.q.stages.length, 'only the useful steps'); M.act(S, 'cont', null, 1); M.act(S, 'wrote', null, 1);
for (let i = 0; i < 3; i += 1) { const a = M.at(S); M.act(S, 'check', a.cur.o.findIndex((o) => !o.ok), 1); const r = M.record(S), c = w.BP_AI.context(M.find(S.u.q).ex, M.find(S.u.q).q, r, 'aide'); if (i < 2) { ok(S.u.step === 'fix' && c.erreur && c.niveau !== 'complet', 'mistake: cause and AI context'); M.act(S, 'cont', null, 1); } }
ok(S.u.step === 'show', 'third failure shows the answer'); M.act(S, 'cont', null, 1); ok(S.sk.inflexion.s === 'later', 'shown answer: to review later');
const c = w.BP_AI.context(exs[0], exs[0].questions[0], { p: 'think' }, 'x'); ok(w.BP_AI.message(c, true).system.includes('Mode révision rapide') && !w.BP_AI.message(c).system.includes('Mode révision rapide'), 'AI: short style only in revision');

if (process.argv.includes('--table')) console.table(table.map((r) => { const o = Object.assign({}, r); delete o._l; delete o._p; return o; }));
if (bad.length) { console.error(`${bad.length} problems\n` + bad.join('\n')); process.exit(1); }
console.log(`Revision OK (${n} checks): ${M.K.length} concepts, ${M.qs.length} questions, ${table.length * 40} simulated sessions`);
