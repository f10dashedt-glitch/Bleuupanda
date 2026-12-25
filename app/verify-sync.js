/* node app/verify-sync.js · progress repository, merge rules, queue and synchronization, with a pretend cloud and two devices.
   It proves the logic. It does not prove a real cloud: none is connected yet. */
const fs = require('fs'), path = require('path'), vm = require('vm');
let n = 0; const bad = []; const ok = (c, m) => { n += 1; if (!c) bad.push(m); }; const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m}: ${JSON.stringify(a)} instead of ${JSON.stringify(b)}`);
const w = { console, setTimeout, clearTimeout }; w.window = w; vm.createContext(w);
['progress.js', 'sync.js'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(__dirname, f), 'utf8'), w, { filename: f }));
const P = w.BP_PROGRESS, SY = w.BP_SYNC;
const disk = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => { m.set(k, String(v)); }, removeItem: (k) => m.delete(k), key: (i) => [...m.keys()][i], get length() { return m.size; } }; };
function cloud() {
  const db = new Map(); let rev = 0; const c = { who: 'student-1', pushes: 0, ops: 0, fail: '', db,
    user: () => c.who,
    pull: async (cur) => { if (c.fail === 'pull') throw new Error('cut'); return P.copy({ records: [...db.values()].filter((r) => r.rev > (cur || 0)), cursor: rev }); },
    push: async (ops) => { if (c.fail === 'push') throw new Error('cut'); c.pushes += 1; const acked = [], stale = [], revs = {}; ops.forEach((o) => { c.ops += 1; const r = db.get(o.record); if (r && r.op === o.id) { acked.push(o.id); revs[o.record] = r.rev; return; } if ((r ? r.rev : 0) !== o.rev) { stale.push(o.record); return; } rev += 1; db.set(o.record, { record: o.record, data: o.data, rev, seen: o.seen, op: o.id }); acked.push(o.id); revs[o.record] = rev; }); if (c.fail === 'answer') throw new Error('cut after writing'); return { acked, stale, revs }; } };
  return c;
}
let T = 1e12;
const device = () => { const d = { disk: disk(), up: true, kv: SY.memory() }; d.repo = P.repo(d.disk); d.start = () => { d.sync = SY.create({ repo: d.repo, kv: d.kv, online: () => d.up, now: () => (T += 1000) }); return d; }; return d.start(); };
const q = (a, f, first) => ({ attempts: a, firstCorrect: f, wrong: a - f, firstEver: first });
const stage = (p, a, b) => ({ passed: p, attempts: a, best: b });
const base = (over) => Object.assign({ v: 2, course: 'suites', lang: 'fr', points: 0, concepts: {}, questions: {}, misconceptions: {}, cards: {}, recall: {}, challenges: {}, stats: { first: 0, firstCorrect: 0 }, activity: [], days: [], newCards: { day: '', n: 0 } }, over);

(async () => {
  /* 1. Merge rules */
  const a = base({ points: 30, concepts: { c1: { viewed: { sci: true, child: false }, stages: { understand: stage(true, 1, 1) } } }, questions: { 'c1-u1': q(1, 1, true) }, cards: { k: { due: 5, ease: 2.5, last: 100, lapses: 2 } }, days: ['2026-12-01'], activity: [{ type: 'view', at: 5 }] });
  const b = base({ lang: 'ar', points: 35, concepts: { c1: { viewed: { sci: true, child: true }, stages: { understand: stage(false, 2, 0.5), apply: stage(true, 1, 1) } } }, questions: { 'c1-a1': q(1, 1, true) }, cards: { k: { due: 9, ease: 2.3, last: 200, lapses: 1 } }, days: ['2026-12-02'], activity: [{ type: 'view', at: 9 }] });
  const m = P.mergeState(a, b), r = P.mergeState(b, a), no = (x) => { const c = P.copy(x); delete c.lang; return P.stable(c); };
  ok(no(m) === no(r), 'merge gives the same result in both orders'); ok(P.stable(P.mergeState(m, b)) === P.stable(m), 'merging again changes nothing');
  ok(m.concepts.c1.stages.understand.passed && m.concepts.c1.stages.apply.passed && m.concepts.c1.viewed.child, 'completions of both sides kept');
  eq(m.points, 10 + 15 + 20 + 20, 'XP from unique exercises, not 30 + 35 + anything'); eq([m.cards.k.due, m.cards.k.lapses], [9, 2], 'latest review wins, lapses kept');
  eq(m.days, ['2026-12-01', '2026-12-02'], 'days'); eq(m.activity.map((x) => x.at), [9, 5], 'activity order'); eq(m.lang, 'fr', 'language stays local');
  eq(P.mergeState(a, a).points, 30, 'same work merged with itself gives no XP');
  eq(P.merge(q(5, 3, true), q(4, 4, true), q(3, 3, true)).attempts, 6, 'independent attempts are added when the common version is known');
  const e1 = { v: 1, xp: 40, streak: { n: 3, best: 5, last: '2026-12-9' }, concepts: { g: { right: { x: 1, y: 2 }, hist: [{ id: 'x', at: 1, ok: true }] } }, activity: [] }, e2 = { v: 1, xp: 25, streak: { n: 1, best: 9, last: '2026-12-10' }, concepts: { g: { right: { x: 1, z: 3 }, hist: [{ id: 'z', at: 2, ok: true }] } }, activity: [] }, e = P.mergeState(e1, e2);
  eq(e.xp, 18 + 10 + 12 + 15, 'English XP'); eq(e.streak, { n: 1, best: 9, last: '2026-12-10' }, 'streak'); eq(e.concepts.g.hist.length, 2, 'answers of both');
{ const n1 = { book: { x: { at: 9, s: 5, end: 'ok', a: { p0: 'i' } } } }, n2 = { book: { x: { at: 4, s: 5, end: 'redo', a: {} }, y: { at: 2, s: 1 } } }, m = P.merge(n1, n2); eq(m.book.x.end, 'ok', 'notebook: the most recent work decides'); eq(m.book.y.s, 1, 'notebook: work of the other device is kept'); }
  const s1 = { open: { c1: { at: 5, i: 3, q: [1] } } }, s2 = { open: { c1: { at: 5, i: 7, q: [2] } } }; eq(P.merge(s1, s2).open.c1.i, 7, 'the session that went further');
  /* 2. Records rebuild the same state */
  ['suites', 'english'].forEach((c) => { const s = c === 'english' ? e1 : a, z = P.applyRecords(c, c === 'english' ? { v: 1, xp: 0 } : { v: 2, course: 'suites', points: 0, lang: 'fr' }, P.toRecords(c, s)); const x = P.copy(s); if (c === 'suites') ok(Object.keys(x).every((k) => P.stable(x[k]) === P.stable(z[k]) || (typeof x[k] === 'object' && !Object.keys(x[k]).length)), 'records round trip ' + c); else eq(z.xp, 40, 'records XP'); });
  /* 3. Backup: merge, refusal, nothing written on error */
  { const d1 = device(), d2 = device(); d1.repo.write('suites', a); d1.repo.write('grand', { v: 1, log: [{ id: 'g', at: 3 }] }); d2.repo.write('suites', b); const file = JSON.parse(JSON.stringify(d1.repo.backup(T))); eq(d2.repo.restore(file).sort(), ['grand', 'suites'], 'restore'); eq(d2.repo.read('suites').points, 65, 'restore merges'); d2.repo.restore(file); eq(d2.repo.read('suites').points, 65, 'restoring twice adds nothing'); const before = d2.repo.raw('suites'); ['x', { format: 'bleuupanda-progress', schema: 9 }, { format: 'bleuupanda-progress', schema: 1, courses: { suites: { data: 4 } } }].forEach((x) => { let t = false; try { d2.repo.restore(x); } catch (er) { t = true; } ok(t, 'bad file refused'); }); eq(d2.repo.raw('suites'), before, 'bad file changes nothing'); }
  /* 4. No cloud: saved, queued, never "synced" */
  const A = device(), B = device(), C = cloud();
  A.repo.write('suites', a); await A.sync.sync(); eq(A.sync.state().k, 'local', 'no account'); ok(A.sync.state().n > 5, 'changes queued'); const n0 = A.sync.state().n;
  eq(await A.sync.capture(), 0, 'nothing new, nothing queued'); A.up = false; eq(A.sync.state().k, 'offline', 'offline');
  const op = Object.values(A.sync.data.queue)[0]; ok(['id', 'student', 'type', 'record', 'at', 'data', 'status', 'tries'].every((k) => k in op), 'operation fields');
  A.start(); await A.sync.ready(); eq(Object.keys(A.sync.data.queue).length, n0, 'the queue survives a restart');
  /* 5. Offline, then back online */
  await A.sync.connect(C); eq(C.pushes, 0, 'nothing sent offline'); eq(A.sync.state().k, 'waiting', 'waiting for connection');
  A.up = true; await A.sync.sync(); eq(A.sync.state(), { k: 'synced', n: 0, at: A.sync.data.last }, 'synced after a real answer');
  const o1 = C.ops; const s = A.repo.read('suites'); s.questions['c1-u2'] = q(1, 1, true); s.points += 10; A.repo.write('suites', s); await A.sync.sync(); eq(C.ops - o1, 1, 'only the changed record travels');
  /* 6. Second device */
  await B.sync.connect(C); eq(B.repo.read('suites').points, 40, 'progress arrives on the second device'); eq(B.repo.read('suites').concepts.c1.stages.understand.passed, true, 'stage arrives');
  /* 7. Both work offline on the same exercise, then meet */
  A.up = B.up = false;
  const wA = A.repo.read('suites'), wB = B.repo.read('suites');
  wA.questions['c1-u1'].attempts += 2; wA.questions['c1-u1'].wrong += 2; wA.questions['c1-a1'] = q(1, 1, true); wA.points += 15;
  wB.questions['c1-u1'].attempts += 1; wB.questions['c1-u1'].firstCorrect += 1; wB.questions['c1-a1'] = q(1, 1, true); wB.questions['c2-m1'] = q(1, 1, true); wB.points += 35;
  A.repo.write('suites', wA); B.repo.write('suites', wB); await A.sync.capture(); await B.sync.capture(); A.up = B.up = true;
  await A.sync.sync(); await B.sync.sync(); await A.sync.sync();
  const zA = A.repo.read('suites'), zB = B.repo.read('suites');
  eq(zA.questions['c1-u1'].attempts, 4, 'both devices’ attempts are kept'); eq(zA.points, 40 + 15 + 20, 'the same exercise done twice gives its XP once'); eq(zB.points, zA.points, 'same XP on both'); Object.keys(zA).forEach((k) => { if (k !== 'lang' && P.stable(zA[k]) !== '{}') ok(P.stable(zA[k]) === P.stable(zB[k]), `both devices agree on ${k}: ${P.stable(zA[k])} / ${P.stable(zB[k])}`); });
  await A.sync.sync(); await B.sync.sync(); eq(A.repo.read('suites').questions['c1-u1'].attempts, 4, 'more synchronizations change nothing');
  /* 8. Interrupted synchronization: before sending, and after the cloud wrote but before its answer */
  for (const cut of ['pull', 'push', 'answer']) {
    const s0 = A.repo.read('suites'), at0 = s0.questions['c1-u1'].attempts, p0 = s0.points; s0.questions['c1-u1'].attempts += 1; s0.questions['x-m' + cut.length] = q(1, 1, true); s0.points += 20; A.repo.write('suites', s0);
    C.fail = cut; await A.sync.sync(); eq(A.sync.state().k, 'failed', `${cut}: failure is shown`); ok(Object.values(A.sync.data.queue).length > 0, `${cut}: work still queued`); A.sync.stop();
    A.start(); await A.sync.ready(); C.fail = '';
    if (cut === 'answer') { const s2 = B.repo.read('suites'); await B.sync.sync(); const s3 = B.repo.read('suites'); s3.questions['c1-u1'].attempts += 1; B.repo.write('suites', s3); await B.sync.sync(); void s2; }
    await A.sync.connect(C); eq(A.repo.read('suites').questions['c1-u1'].attempts, at0 + (cut === 'answer' ? 2 : 1), `${cut}: attempts not doubled`); eq(A.repo.read('suites').points, p0 + 20, `${cut}: XP not doubled`); eq(A.sync.state().k, 'synced', `${cut}: recovered`); await B.sync.sync();
  }
  /* 9. Learning goes on while a synchronization is running */
  { const slow = Object.assign({}, C, { user: C.user, pull: C.pull, push: async (o) => { const x = A.repo.read('suites'); if (!x.questions['late-u1']) { x.questions['late-u1'] = q(1, 1, true); x.points += 10; A.repo.write('suites', x); } return C.push(o); } }); const x = A.repo.read('suites'); x.days = ['2026-12-05']; A.repo.write('suites', x); const p = x.points; await A.sync.connect(slow); await A.sync.sync(); eq(A.repo.read('suites').points, p + 10, 'work done during the synchronization is kept'); await B.sync.sync(); eq(B.repo.read('suites').points, p + 10, 'and arrives later'); }
  if (bad.length) { console.error(bad.join('\n')); console.error(`${bad.length} problems in ${n} checks`); process.exit(1); }
  console.log(`Progress and synchronization logic OK (${n} checks, pretend cloud).`);
})();
