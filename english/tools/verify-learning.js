/* node english/tools/verify-learning.js : checks the learning engine, its English module and its material. */
const fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '..', '..');
const mem = {}, w = { console, localStorage: { getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); } } }; w.window = w; vm.createContext(w);
['english/content/verbs.js', 'english/content/course.js', 'english/js/grade.js', 'english/js/store.js', 'learn/methods.js', 'learn/engine.js', 'english/content/methods.js', 'english/js/module.js'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), w, { filename: f }));
const { SUITES: S, EN, LEARN: L, EN_MOD: M, EN_METH: X, BP_ENGINE: E, BP_METHODS: METH } = w, bad = new Set(), DAY = 864e5, T = 1.8e12; let n = 0;
const ok = (c, m) => { n++; if (!c) bad.add(m); }, reset = () => { Object.keys(mem).forEach((k) => delete mem[k]); EN.load(); L.load(); };
const ids = S.outline.map((o) => o.id), topics = ids.filter((i) => !EN.isPv(i)), answer = (c, list, now) => list.forEach(([id, good], i) => EN.record(EN.get(id), good ? { ok: true } : { ok: false, given: 'x', mis: EN.get(id).tag }, {}, (now || T) + i));

// Material: every reference exists, every gap leads to an exercise
topics.forEach((c) => {
  ok(X.problem[c] && X.problem[c].o.filter((o) => o[1]).length === 1, `${c}: problem needs one fitting idea`); ok(X.recall[c] && X.recall[c].p.length >= 3, `${c}: recall points`);
  X.explain[c].k.forEach(([, re, tag]) => { ok(S.mis[tag], `${c}: explain tag ${tag}`); ok(new RegExp('(^|[^a-z])(' + re + ')', 'i').test(X.explain[c].m), `${c}: model explanation misses “${re}”`); ok(M.byTag(c, tag, []), `${c}: no exercise for ${tag}`); });
  const p = X.paper[c]; ok(p.d.length >= 2 && p.h.length >= 2 && p.c.length === 3 && p.m, `${c}: paper task`); p.c.forEach((k) => { ok(S.mis[k[2]], `${c}: paper tag ${k[2]}`); ok(M.byTag(c, k[2], []), `${c}: paper follow-up`); }); ok(!M.inspect(p.m).length, `${c}: model flagged: ${JSON.stringify(M.inspect(p.m))}`);
});
Object.entries(X.construct).forEach(([c, l]) => l.forEach((s, i) => { ok(new RegExp(s.re, 'i').test(s.m.replace(/’/g, "'")), `construct ${c} step ${i + 1}`); ok(!M.inspect(s.m).length, `construct ${c} ${i + 1} flagged`); }));
X.compare.forEach((x) => { [x.a, x.b].forEach((v) => ok(EN.verbByName[v], `compare: ${v} not on the sheet`)); ok(x.o.length === 2 && x.d.length === 2 && /^[ab]$/.test(x.r), `compare ${x.a}`); });
S.readings.forEach((r) => { r.qs.forEach((q) => (X.proof[q.id] || []).forEach((k) => ok(r.text.join(' ').includes(k), `${q.id}: evidence not in the text`))); Object.entries(X.gloss[r.id]).forEach(([k, v]) => ok(r.text.join(' ').toLowerCase().includes(k) && v.length === 3 && v.every(Boolean), `${r.id}: gloss ${k}`)); });
S.writing.forEach((x) => ok(!M.inspect(x.model).length, `${x.id}: model flagged`)); S.ex.filter((e) => e.t === 'build').forEach((e) => ok(!M.inspect(e.a).length, `${e.id}: correct sentence flagged ${JSON.stringify(M.inspect(e.a))}`));
[['We must to help.', 1], ['She used to played.', 1], ['He didn’t used to smoke.', 1], ['We should allow them speak.', 1], ['Women was weak.', 1], ['She is used to working. They used to need help. They must bring food.', 0], ['The role of women has changed.', 0], ['I must admit it. We should allow them to speak. Did you use to walk?', 0], ['We should be allowed in.', 0]].forEach(([t, k]) => ok(!!M.inspect(t).length === !!k, `inspect: ${t} ${JSON.stringify(M.inspect(t))}`));

// Every plan is buildable, fits the time, repeats nothing, and has reasons
for (let round = 0; round < 12; round++) {
  reset(); if (round) ids.forEach((c) => { const l = EN.conceptSession(c).filter((i) => i.type === 'ex').map((i) => [i.id, Math.random() < round / 12]); answer(c, l); if (round % 2) EN.discovered(c, true, T); if (round % 3) L.reviewed(c, Math.random(), T - round * DAY); });
  Object.keys(E.GOALS).forEach((goal) => [5, 10, 20, 30].forEach((minutes) => [false, true].forEach((paper) => {
    const p = L.plan({ goal, minutes, paper, now: T + DAY }), q = L.items(p, T + DAY), name = `${goal} ${minutes} ${paper}`, ex = q.filter((i) => i.type === 'ex').map((i) => i.id);
    ok(p.steps.length && q.length, `${name}: empty`); ok(p.total <= minutes + 1, `${name}: ${p.total} min`); ok(p.total >= minutes * 0.5, `${name}: too short, ${p.total}`); ok(new Set(ex).size === ex.length, `${name}: repeated question`);
    ok(p.steps.every((s) => s.why && METH[s.method]), `${name}: reason`); ex.forEach((i) => ok(EN.get(i), `${name}: ${i}`)); ok(paper || !q.some((i) => i.gate), `${name}: paper on screen`);
    p.steps.forEach((s, i) => ok(!i || s.method !== 'explain' || p.steps[i - 1].method !== 'explain', `${name}: two explanations`));
  })));
}
// B · two students, two sessions
reset(); const fresh = L.plan({ concept: 'passive', minutes: 10, now: T }).steps.map((s) => s.method); answer('passive', [['ps1', 0], ['ps2', 0], ['ps3', 0]]); const lost = L.plan({ concept: 'passive', minutes: 10, now: T }).steps.map((s) => s.method);
ok(fresh.includes('discovery') && L.model('passive', T).k === 'not' && lost.includes('visual') && fresh.join() !== lost.join(), 'B: adaptation');
reset(); const all = S.ex.filter((e) => e.c === 'passive' && !e.read).map((e) => [e.id, 1]); EN.discovered('passive', true, T); answer('passive', all); L.reviewed('passive', 1, T); ok(L.model('passive', T).k === 'mastered', 'mastered'); ok(!L.plan({ concept: 'passive', minutes: 10, now: T }).steps.some((s) => ['discovery', 'visual', 'explain'].includes(s.method)), 'B: mastered students do not repeat explanations');
ok(L.model('passive', T + 3 * DAY).k === 'reinforce', 'forgetting lowers mastery'); L.observe('passive', 'recall', 0.2); ok(L.model('passive', T).k === 'reinforce', 'failed recall lowers mastery');
reset(); L.observe('usedto', 'recall', 1); L.observe('usedto', 'paper'); ok(L.model('usedto', T).k === 'new', 'self-report alone proves nothing');
// Schedule grows 1, 3, 7 … and falls back
reset(); let t = T; const gaps = [1, 1, 1, 1, 0].map((s) => { L.reviewed('gifts', s, t); const g = (L.topic('gifts').due - t) / DAY; t = L.topic('gifts').due; return g; }); ok(gaps.join() === '1,3,7,16,1', `schedule ${gaps}`); L.reviewed('youth', 1, T); L.reviewed('youth', 1, T + 1000); ok(L.topic('youth').level === 1, 'repeating at once does not raise the level');
// F · mastery needs a new situation
reset(); answer('gifts', S.ex.filter((e) => e.c === 'gifts' && e.l < 3).map((e) => [e.id, 1])); ok(L.model('gifts', T).k !== 'mastered', 'F: no mastery without transfer');
// Storage: damage never crashes and never touches the other key
reset(); EN.state.xp = 77; EN.save(); L.save(); const before = mem[EN.KEY]; const KEY = 'bleuupanda.english.learn.v1';
['not json', '[]', '{"v":1,"topics":{"gifts":5,"youth":{"recall":"x","due":"y"}},"set":null,"open":{"queue":[]}}', '{"v":99}', 'null'].forEach((b) => { mem[KEY] = b; L.load(); ids.forEach((i) => ok(L.model(i, T).label, 'damaged: ' + b)); ok(L.items(L.plan({ goal: 'weak', minutes: 10, now: T }), T).length && !L.data.open, 'damaged plan: ' + b); }); ok(mem[EN.KEY] === before, 'progress key untouched');
// Another subject plugs in: a stub, not a real module
const stub = { concepts: () => ['rc'], kind: () => 'phenomenon', title: () => 'RC', signals: () => ({ n: 0, acc: 0, right: 0, transfer: 0, repeated: [], mastered: false, open: 0 }), has: (m) => ['predict', 'simulation', 'explain'].includes(m), build: (s) => [{ type: s.method }] };
const phys = E.create(stub, 'stub', { getItem: () => null, setItem() {} }).plan({ goal: 'new', minutes: 20, now: T }); ok(phys.steps.map((s) => s.method).join() === 'predict,simulation,explain', `stub: ${phys.steps.map((s) => s.method)}`); ok(!ids.some((c) => M.has('simulation', c, { now: T })), 'English must not claim a simulation');
console.log(`Learning engine: ${n} checks`); if (bad.size) { console.log([...bad].slice(0, 25).map((b) => ' - ' + b).join('\n')); process.exit(1); } console.log('All checks passed.');
