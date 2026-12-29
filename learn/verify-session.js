/* node learn/verify-session.js · checks the Paper-First session of every science course: a full plan for each concept, the texts in
   three languages, the computed experiments against known values, and a complete run (right, wrong, helped) without a browser. */
const fs = require('fs'), path = require('path'), vm = require('vm'), ROOT = path.join(__dirname, '..');
let n = 0; const bad = []; const ok = (c, m) => { n += 1; if (!c) bad.push(m); };
const near = (a, b, m) => ok(Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b)), `${m}: ${a} instead of ${b}`);
const COURSES = ['suites', 'continuite', 'derivabilite', 'primitives', 'logarithme', 'complexes', 'dipole-rc', 'dipole-rl', 'circuit-rlc', 'transformations-limitees', 'etat-equilibre', 'acide-base', 'transmission'];
const tex = (o, m) => ['fr', 'en', 'ar'].forEach((l) => { ok(o && o[l] && o[l].trim(), `${m}: no ${l} text`); if (o && o[l]) ok((o[l].match(/\$/g) || []).length % 2 === 0, `${m}: open $ in ${l}`); });
const mode = (c, k, p) => c.w.SU_MODEL.modes[k](p), f = (m, x, p = 0, i = 0) => m.panels[p].curves[i].f(x), fact = (m, i) => m.facts[i].v;
// A figure of the complex plane: every point, end of segment and value is finite, and every point is inside the frame.
const checkPlane = (m, w) => { const [a, b, c, d] = m.plane.box, inside = (x, y) => isFinite(x) && isFinite(y) && x >= a && x <= b && y >= c && y <= d; m.plane.pts.forEach((p) => ok(inside(p.x, p.y), `${w}: point ${p.n} outside the plane`)); (m.plane.seg || []).forEach((s) => ok(inside(s.p[0], s.p[1]) && inside(s.p[2], s.p[3]), `${w}: segment outside the plane`)); (m.plane.circ || []).forEach((k) => ok(k.r > 0 && inside(k.x - k.r, k.y - k.r) && inside(k.x + k.r, k.y + k.r), `${w}: circle outside the plane`)); m.facts.forEach((x) => ok(isFinite(x.v), `${w}: ${x.l} not finite`)); };
const total = {};
function load(c) {
  const w = { Math, JSON, Object, Array, Number, String, Date }; w.window = w; vm.createContext(w);
  const run = (p) => vm.runInContext(fs.readFileSync(path.join(ROOT, p), 'utf8'), w, { filename: p });
  [...fs.readFileSync(path.join(ROOT, c, 'index.html'), 'utf8').matchAll(/src="(content\/[^"?]+)/g)].forEach((m) => run(c + '/' + m[1]));
  run('learn/paper-session.js');
  return { w, S: w.SUITES, B: w.BP_SESSION };
}
for (const name of COURSES) {
  const c = load(name), { S, B } = c, ids = S.outline.filter((o) => o.ready).map((o) => o.id);
  let sims = 0;
  for (const id of ids) {
    const p = B.plan(S, id, {}), at = (t) => p.filter((s) => s.t === t), first = (t) => p.findIndex((s) => s.t === t), w = `${name}/${id}`;
    ok(at('predict').length === 1 && first('predict') < first('learn'), `${w}: prediction before the lesson`);
    ok(at('rebuild').length === 1 && first('rebuild') > first('learn'), `${w}: rebuild after the lesson`);
    ok(at('ask').length === S.concepts[id].stages.understand.length && at('paper').length === S.concepts[id].stages.apply.length && at('transfer').length === S.concepts[id].stages.mastery.length, `${w}: every exercise is in the plan`);
    ok(at('transfer').length >= 2, `${w}: mastery needs two exercises`); ok(p[p.length - 1].t === 'end', `${w}: end`);
    at('paper').concat(at('transfer')).forEach((s) => { const x = S.tutor[s.q]; ok(x && x.hints.length >= 1 && x.guidedSteps.length >= 1 && x.completeSolution, `${w}/${s.q}: hints, steps and full correction`); });
    ['understand', 'apply', 'mastery'].forEach((k) => S.concepts[id].stages[k].forEach((q) => q.options.forEach((o, i) => { if (i !== q.answer) ok(o.why && S.misconceptions[o.mis], `${q.id}: diagnosis of option ${i}`); })));
    const x = B.exploreOf(S, id);
    if (x) {
      sims += 1; ok(first('sim') === first('predict') + 1, `${w}: observe after predict`);
      [x.ask.s, x.ask.q.q, x.ask.q.h].concat(x.ask.q.o).forEach((o, i) => tex(o, `${w} ask ${i}`)); ok(x.ask.q.o.length === 3, `${w}: three predictions`);
      ok(x.sim.w.some((k) => k.k === x.ask.k), `${w}: the requested slider exists`);
      // Every slider position gives finite values that stay on the graph.
      const base = Object.assign({}, x.sim.p); x.sim.w.forEach((k) => { base[k.k] = k.val; });
      x.sim.w.forEach((k) => [k.min, k.val, k.max].forEach((v) => { const m = c.w.SU_MODEL.modes[x.sim.mode](Object.assign({}, base, { [k.k]: v })); if (m.plane) checkPlane(m, `${w}, ${k.k}=${v}`); m.panels.forEach((P) => P.curves.forEach((cv) => { for (let i = 0; i <= 40; i++) { const y = cv.f(m.x.min + (m.x.max - m.x.min) * i / 40) * P.s; ok(isFinite(y), `${w}: ${cv.n} not finite`); if (S.explore) ok(y >= P.min - 1e-6 && y <= P.max + 1e-6 || cv.n === 'sécante' || cv.n === 'T', `${w}: ${cv.n}=${y} outside the graph, ${k.k}=${v}`); } })); }));
    }
  }
  total[name] = `${ids.length} concepts, ${sims} experiments`;
  if (name === 'suites') { near(f(mode(c, 'geo', { u0: 4, q: 0.5 }), 3), 0.5, 'geo'); near(fact(mode(c, 'aff', { a: 0.5, b: 3, u: 9 }), 0), 6, 'aff limit'); near(f(mode(c, 'aff', { a: 0.5, b: 3, u: 0 }), 2), 4.5, 'aff u2'); near(f(mode(c, 'root2', { u: 7 }), 1), 3, 'root2'); }
  if (name === 'continuite') { near(fact(mode(c, 'tvi', { k: 2 }), 2), 1, 'tvi root'); near(fact(mode(c, 'join', { a: 2 }), 0), 3, 'join'); near(f(mode(c, 'atan', { a: 1 }), 1), Math.PI / 4, 'atan'); }
  if (name === 'derivabilite') { near(fact(mode(c, 'secant', { h: 0.1 }), 0), (1.1 * 1.1 - 1) / 0.1, 'secant'); near(f(mode(c, 'tangent', { a: 2 }), 3, 0, 1), 8, 'tangent'); near(f(mode(c, 'sign', { a: 1 }), 1, 1), 0, 'sign'); }
  if (name === 'primitives') { const m = mode(c, 'family', { c: 1 }); near((f(m, 1 + 1e-5) - f(m, 1 - 1e-5)) / 2e-5, f(m, 1, 1), "F' = f"); near(f(mode(c, 'through', { c: 2 }), 1), 3, 'through'); }
  if (name === 'complexes') { near(fact(mode(c, 'cxturn', { a: 2, b: -3 }), 2), 3, 'Re(iz)'); near(fact(mode(c, 'cxmod', { b: -2 }), 1), Math.sqrt(13), '|3-2i|'); near(fact(mode(c, 'cxtri', { t: 0 }), 1), 3.5, 'triangle equality'); near(fact(mode(c, 'cxline', { m: 1 }), 0), 0, 'aligned'); near(fact(mode(c, 'cxcircle', { t: 75 }), 2), 2, 'circle'); near(fact(mode(c, 'cxmid', { a: 3, b: 1 }), 0), 0, 'midpoint'); }
  if (name === 'logarithme') { near(fact(mode(c, 'lnfam', { c: 0 }), 0), 0, 'ln 1'); near(fact(mode(c, 'lntan', { a: 2 }), 0), 0.5, 'slope of ln'); near(fact(mode(c, 'expgap', { m: 1 }), 0), 0, 'e^x >= x+1'); near(f(mode(c, 'lncmp', { n: 1 }), Math.E), 1 / Math.E, 'max of ln x / x'); }
  if (name === 'circuit-rlc') {
    near(fact(mode(c, 'lcC', { C: 1e-5 }), 0), 2 * Math.PI * 1e-3, 'T0'); near(fact(mode(c, 'lcqi', { C: 4e-6 }), 1), 6 * Math.sqrt(4e-5), 'Im'); near(fact(mode(c, 'lcen', { U: 10 }), 0), 5e-4, 'LC energy');
    const s = mode(c, 'rlcsum', { R: 300 }); [0, 0.002, 0.009].forEach((t) => near(f(s, t) + f(s, t, 0, 1) + f(s, t, 0, 2), 0, 'sum of the voltages')); near(f(mode(c, 'rlck', { K: 400 }), 2 * Math.PI * 1e-3), 6, 'sustained amplitude');
  }
  if (name === 'dipole-rc') {
    const m = mode(c, 'charge', { E: 10, R: 1000, C: 1e-5 }), h = 1e-7; near(fact(m, 0), 0.01, 'tau'); near(f(m, 0.01), 6.321205588, 'uc(tau)');
    [0.002, 0.03].forEach((t) => near(0.01 * (f(m, t + h) - f(m, t - h)) / (2 * h) + f(m, t), 10, 'RC equation'));
    near(f(mode(c, 'current', { E: 6, R: 500, C: 1e-5 }), 0), 0.012, 'i(0)'); near(f(mode(c, 'discharge', { E: 6, R: 1000, C: 1e-5 }), 0.01), 6 / Math.E, 'discharge'); near(f(mode(c, 'stored', { C: 1e-5 }), 6), 1.8e-4, 'energy'); near(f(mode(c, 'cap', { C: 5e-6 }), 6), 3e-5, 'q=Cu');
  }
  if (name === 'transmission') { near(f(mode(c, 'rim', { R: 0.1 }), 1500), 15.7079632679, 'V'); near(f(mode(c, 'torque', { P: 1500 }), 1500), 9.5492965855, 'C'); near(f(mode(c, 'gear', { Z1: 20, Z2: 40 }), 1500), 750, 'N2'); near(f(mode(c, 'output', { r: 0.5, eta: 0.9 }), 5), 9, 'Cs'); }

  // A complete run with a fake page: the first concept answered right, then wrong once on every exercise.
  [0, 1].forEach((mistakes) => {
    const id = ids[1], st = { recall: {} }, log = { rec: [], fin: [], grades: 0 }; let click = null, html = '';
    const el = { addEventListener: (k, g) => { if (k === 'click') click = g; }, contains: () => true, querySelector: () => ({ focus() {}, getBoundingClientRect: () => ({ top: 0 }) }), set innerHTML(v) { html = v; }, get innerHTML() { return html; } };
    c.w.document = { body: { classList: { add() {}, remove() {} } } }; c.w.scrollY = 0; c.w.scrollTo = () => {}; c.w.BP_SIM = { mount: () => () => {} };
    const ses = B.create({ S, L: (o) => o.en, lang: () => 'en', typeset() {}, save() {}, flash() {}, state: () => st, num: () => 1, title: () => 'x', mastered: () => false, viewed() {}, next: () => null, record: (q, r, m, s) => log.rec.push([q.id, r, m, s]), grade: () => { log.grades += 1; }, finish: (i, s, r) => { log.fin.push([s, r]); return r.every(Boolean); } });
    ses.mount(el, id);
    const tap = (a) => click({ target: { closest: () => ({ dataset: { p: a } }) } }), cur = () => st.session.open[id].q[st.session.open[id].i];
    let guard = 0;
    while (cur().t !== 'end' && guard++ < 60) {
      const it = cur(), q = it.q && Object.values(S.concepts).flatMap((k) => Object.values(k.stages).flat()).find((z) => z.id === it.q);
      if (it.t === 'recall' || it.t === 'rebuild') { ok(!html.includes('grade:'), 'no grade before writing'); tap('open'); tap('grade:good'); }
      else if (it.t === 'predict') { ok(!html.includes('data-p="sel:'), 'prediction: options hidden first'); tap('gate'); tap('sel:0'); tap('keep'); }
      else if (it.t === 'sim') { it.s.moved = true; tap('simdone'); tap('next'); }
      else if (it.t === 'learn') tap('next');
      else {
        const paper = it.t === 'paper' || it.t === 'transfer';
        if (paper) { ok(!html.includes('data-p="sel:'), `${it.q}: options hidden while writing`); ok(html.includes('data-p="hint"') === (it.t === 'paper'), `${it.q}: hints only when allowed`); tap('gate'); ok(html.includes('data-p="sel:'), `${it.q}: options shown after writing`); }
        if (mistakes && it.t !== 'fix') { tap('sel:' + ((q.answer + 1) % 4)); tap('check'); ok(html.includes('What this answer assumes'), `${it.q}: diagnosis shown`); ok(!html.includes('ps-sol'), `${it.q}: no correction yet`); if (paper) tap('gate'); }
        tap('sel:' + q.answer); tap('check'); tap('next');
      }
    }
    ok(cur().t === 'end', `${name}: the session reaches the end`); ok(log.fin.length === 3, `${name}: three stages recorded once`);
    ok(log.fin.every(([, r]) => r.every((v) => v === !mistakes)), `${name}: only first answers count`);
    const own = st.session.open[id].q.filter((k) => ['ask', 'paper', 'transfer'].includes(k.t)).length, fix = st.session.open[id].q.filter((k) => k.t === 'fix').length;
    ok(log.rec.length === own + fix, `${name}: each answer recorded once`); ok(mistakes ? fix >= 1 && fix <= 3 : fix === 0, `${name}: ${fix} targeted exercises`);
    const at = st.session.open[id].i; ses.stop(); JSON.parse(JSON.stringify(st)); ok(at > 5, 'saved position');
  });
}
if (bad.length) { console.error([...new Set(bad)].slice(0, 25).join('\n')); console.error(`${bad.length} problems in ${n} checks`); process.exit(1); }
console.log(`Paper-First sessions OK (${n} checks): ${Object.entries(total).map(([k, v]) => `${k} ${v}`).join('; ')}`);
