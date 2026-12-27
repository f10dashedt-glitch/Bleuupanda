/* node app/verify-cloud.js             account, synchronization and privacy with a pretend Firebase (same addresses, same answers)
   node app/verify-cloud.js --emulator  the same story with the real Firebase Authentication and Firestore emulators and the real rules
                                        (GitHub Actions: .github/workflows/firebase.yml) */
const fs = require('fs'), path = require('path'), vm = require('vm'), REAL = process.argv.includes('--emulator');
let n = 0; const bad = []; const ok = (c, m) => { n += 1; if (!c) bad.push(m); }; const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m}: ${JSON.stringify(a)} instead of ${JSON.stringify(b)}`);
const w = { console, setTimeout, clearTimeout, AbortController }; w.window = w; vm.createContext(w);
['progress.js', 'sync.js', 'cloud.js'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(__dirname, f), 'utf8'), w, { filename: f }));
const P = w.BP_PROGRESS, SY = w.BP_SYNC, CL = w.BP_CLOUD, PROJECT = 'demo-bleupanda', cfg = { apiKey: 'demo', projectId: PROJECT };
const disk = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => { m.set(k, String(v)); }, removeItem: (k) => m.delete(k), key: (i) => [...m.keys()][i], get length() { return m.size; } }; };

/* ───────── The pretend Firebase ───────── */
function pretend() {
  const users = new Map(), docs = new Map(); let clock = 0; const stamp = () => new Date(1.8e12 + (clock += 1)).toISOString();
  const res = (code, x) => ({ ok: code < 400, status: code, json: async () => x }), no = (code, status, message) => res(code, { error: { code, status, message: message || status } }), tok = (u) => ({ idToken: 't:' + u.id, refreshToken: 'r:' + u.id, expiresIn: '3600', localId: u.id, email: u.email });
  return async (url, o) => {
    const b = o.body ? JSON.parse(o.body) : {}, act = (/accounts:(\w+)/.exec(url) || [])[1];
    if (act === 'signUp') { if (users.has(b.email)) return no(400, '', 'EMAIL_EXISTS'); if (b.password.length < 6) return no(400, '', 'WEAK_PASSWORD : 6 characters'); const u = { id: 'u' + (users.size + 1), email: b.email, pw: b.password }; users.set(b.email, u); return res(200, tok(u)); }
    if (act === 'signInWithPassword') { const u = users.get(b.email); return u && u.pw === b.password ? res(200, tok(u)) : no(400, '', 'INVALID_LOGIN_CREDENTIALS'); }
    if (act === 'delete') { users.forEach((u, k) => { if ('t:' + u.id === b.idToken) users.delete(k); }); return res(200, {}); }
    if (url.includes('securetoken')) { const u = [...users.values()].find((x) => 'r:' + x.id === b.refresh_token); return u ? res(200, { id_token: 't:' + u.id, refresh_token: b.refresh_token, expires_in: '3600' }) : no(400, '', 'USER_NOT_FOUND'); }
    const uid = ((o.headers || {}).Authorization || '').replace('Bearer t:', ''), full = decodeURIComponent(url.split('/v1/')[1].split('?')[0]), mine = (p) => new RegExp(`/documents/students/${uid}(/|$|:)`).test(p); if (!uid) return no(403, 'PERMISSION_DENIED');
    if (full.endsWith(':commit')) {
      if (!b.writes.every((x) => mine(x.update.name))) return no(403, 'PERMISSION_DENIED');
      for (const x of b.writes) { const d = docs.get(x.update.name), c = x.currentDocument; if (c && (c.exists === false ? d : !d || d.updateTime !== c.updateTime)) return no(400, 'FAILED_PRECONDITION'); }
      const t = stamp(); b.writes.forEach((x) => { const u = x.update, d = docs.get(u.name) || { name: u.name, fields: {} }; if (!x.updateMask) d.fields = u.fields; else x.updateMask.fieldPaths.forEach((f) => { const m = /^r\.`(.*)`$/.exec(f); if (!m) d.fields[f] = u.fields[f]; else { d.fields.r = d.fields.r || { mapValue: { fields: {} } }; d.fields.r.mapValue.fields[m[1]] = u.fields.r.mapValue.fields[m[1]]; } }); d.updateTime = t; docs.set(u.name, JSON.parse(JSON.stringify(d))); });
      return res(200, { writeResults: b.writes.map(() => ({ updateTime: t })) });
    }
    if (!mine(full)) return no(403, 'PERMISSION_DENIED');
    if (full.endsWith(':runQuery')) { const base = full.replace(':runQuery', '/courses/'), from = Number(b.structuredQuery.where.fieldFilter.value.integerValue), l = [...docs.values()].filter((d) => d.name.startsWith(base) && Number(d.fields.rev.integerValue) > from); return res(200, l.length ? l.map((document) => ({ document })) : [{ readTime: 'x' }]); }
    if (o.method === 'DELETE') { docs.delete(full); return res(200, {}); }
    if (full.endsWith('/courses')) return res(200, { documents: [...docs.values()].filter((d) => d.name.startsWith(full + '/')) }); return docs.has(full) ? res(200, docs.get(full)) : no(404, 'NOT_FOUND');
  };
}
const server = REAL ? fetch : pretend(), opt = REAL ? { auth: 'http://127.0.0.1:9099', store: 'http://127.0.0.1:8080' } : {}, wire = []; let T = Date.now();
const net = async (url, o) => { const r = await server(url, o); wire.push({ url, method: o.method, body: o.body || '', code: r.status }); return r; }, o = Object.assign({ fetch: net, now: () => T }, opt);
const device = () => { const d = { disk: disk(), kv: SY.memory(), up: true }; d.repo = P.repo(d.disk); d.acc = CL.account(cfg, d.disk, o); d.cloud = CL.cloud(cfg, d.acc, o); d.start = () => { d.sync = SY.create({ repo: d.repo, kv: d.kv, online: () => d.up, now: () => (T += 1000) }); return d; };
  d.enter = async (way, mail, pw) => { const u = await d.acc[way](mail, pw); await d.sync.own(u.uid); await d.sync.connect(d.cloud); return u; }; return d.start(); };
const q = (a, f) => ({ attempts: a, firstCorrect: f, wrong: a - f, firstEver: true }), base = (over) => Object.assign({ v: 2, course: 'suites', lang: 'fr', points: 0, concepts: {}, questions: {}, misconceptions: {}, cards: {}, recall: {}, challenges: {}, stats: { first: 0, firstCorrect: 0 }, activity: [], days: [], newCards: { day: '', n: 0 }, session: null }, over);
const same = (a, b, m) => ok(P.stable(P.toRecords('suites', a.repo.read('suites'))) === P.stable(P.toRecords('suites', b.repo.read('suites'))), m), fails = async (f, code, m) => { let e = null; try { await f(); } catch (x) { e = x; } eq(e && e.code, code, m); };
const count = async (f) => { const a = wire.length; await f(); return wire.slice(a).filter((x) => /\/v1\/projects/.test(x.url)); };

(async () => {
  const mail = `a${T}@example.com`, mail2 = `b${T}@example.com`, A = device(), B = device();
  /* 1. Progress made before the account; notes and drafts on the same device */
  A.repo.write('suites', base({ questions: { 'c1-u1': q(1, 1) }, concepts: { c1: { viewed: { sci: true, child: false }, stages: { understand: { passed: true, attempts: 1, best: 1 } } } } })); A.disk.setItem('bleuupanda.notes.fake', 'HANDWRITING');
  A.repo.write('english', { v: 2, drafts: { x: { text: 'MY PRIVATE ESSAY', at: 5 } } });
  const before = P.stable(A.repo.read('suites'));
  await fails(() => A.acc.signUp(mail, '123'), 'weak', 'short password refused'); await A.enter('signUp', mail, 'secret-1');
  eq(A.sync.state().k, 'synced', 'first device synchronized'); eq(P.stable(A.repo.read('suites')), before, 'progress made without an account is unchanged');
  await fails(() => B.acc.signUp(mail, 'secret-1'), 'exists', 'address already used'); await fails(() => B.acc.signIn(mail, 'wrong-pw'), 'login', 'wrong password');
  await B.enter('signIn', mail, 'secret-1'); same(A, B, 'second device receives the progress'); eq(B.sync.state().k, 'synced', 'second device synchronized');

  /* 2. Cost */
  let c = await count(() => B.sync.sync()); eq(c.length, 1, 'nothing new: one reading only');
  const s = A.repo.read('suites'); s.questions['c1-u2'] = q(2, 1); A.repo.write('suites', s); c = await count(() => A.sync.sync()); const sent = c.filter((x) => x.url.endsWith(':commit'));
  eq(sent.length, 1, 'one writing request'); eq(JSON.parse(sent[0].body).writes.length, 2, 'the student and one course only'); ok(!sent[0].body.includes('c1-u1') && sent[0].body.includes('c1-u2'), 'only the changed record is sent');
  await B.sync.sync(); same(A, B, 'the change reaches the other device');

  /* 3. Both work offline, then meet */
  A.up = B.up = false; const a = A.repo.read('suites'), b = B.repo.read('suites'); a.questions['c1-u3'] = q(1, 1); a.questions['c1-u2'].attempts = 5; a.questions['c1-u2'].wrong = 4; b.questions['c1-a1'] = q(1, 0); A.repo.write('suites', a); B.repo.write('suites', b); await A.sync.sync(); await B.sync.sync(); eq(A.sync.state().k, 'waiting', 'offline: waiting');
  A.up = B.up = true; await A.sync.sync(); await B.sync.sync(); await A.sync.sync(); same(A, B, 'both sides kept after a conflict'); const f = A.repo.read('suites').questions; ok(f['c1-u3'] && f['c1-a1'] && f['c1-u2'].attempts === 5, 'no attempt lost');
  // An old state must not erase a newer one: B forgets its cursor and pushes at the same time as A.
  const a2 = A.repo.read('suites'); a2.questions['c1-u4'] = q(1, 1); A.repo.write('suites', a2); const b2 = B.repo.read('suites'); b2.questions['c1-u5'] = q(1, 1); B.repo.write('suites', b2); await Promise.all([A.sync.sync(), B.sync.sync()]); await A.sync.sync(); await B.sync.sync(); await A.sync.sync(); same(A, B, 'two pushes at the same moment'); ok(A.repo.read('suites').questions['c1-u4'] && A.repo.read('suites').questions['c1-u5'], 'both pushes kept');

  /* 4. Language follows the account */
  A.repo.pref('lang', 'en'); await A.sync.sync(); await B.sync.sync(); eq(B.repo.pref('lang'), 'en', 'language received'); eq(B.repo.read('suites').lang, 'en', 'language of the lessons too');

  /* 5. Sign out, another student, and back */
  const kept = P.stable(P.toRecords('suites', A.repo.read('suites'))); A.sync.disconnect(); A.acc.signOut(); eq(A.acc.user(), null, 'signed out'); eq(P.stable(P.toRecords('suites', A.repo.read('suites'))), kept, 'progress stays on the device'); eq(A.disk.getItem('bleuupanda.notes.fake'), 'HANDWRITING', 'signing out does not touch the rest of the device'); eq(A.sync.state().k, 'local', 'state says local');
  await A.enter('signUp', mail2, 'secret-2'); eq(A.repo.read('suites'), null, 'the second student starts with their own progress'); A.repo.write('suites', base({ questions: { 'c2-u1': q(1, 1) } })); await A.sync.sync();
  await B.sync.sync(); ok(!B.repo.read('suites').questions['c2-u1'], 'the two students are never mixed'); A.sync.disconnect(); A.acc.signOut(); await A.enter('signIn', mail, 'secret-1'); same(A, B, 'the first student finds everything again'); ok(!A.repo.read('suites').questions['c2-u1'], 'without the other student');

  /* 6. Restart, and an expired token */
  A.sync.disconnect(); T += 7200e3; A.acc = CL.account(cfg, A.disk, o); A.cloud = CL.cloud(cfg, A.acc, o); A.start(); await A.sync.connect(A.cloud); eq(A.sync.state().k, 'synced', 'signed in after a restart, token renewed');

  /* 7. Only the student */
  const uid = A.acc.user().uid, api = (REAL ? opt.store : 'https://firestore.googleapis.com') + '/v1/', DB = `projects/${PROJECT}/databases/(default)/documents`, call = async (p, token, body, method) => (await server(api + p, { method: method || (body ? 'POST' : 'GET'), headers: Object.assign({ 'Content-Type': 'application/json' }, token ? { Authorization: 'Bearer ' + token } : {}), body: body && JSON.stringify(body) })).status;
  const X = CL.account(cfg, disk(), o); await X.signIn(mail2, 'secret-2'); const xt = await X.token(), at = await A.acc.token();
  eq([await call(`${DB}/students/${uid}`, at), await call(`${DB}/students/${uid}`, xt), await call(`${DB}/students/${uid}/courses/suites`, xt), await call(`${DB}/students/${uid}`, null)], [200, 403, 403, 403], 'only the owner reads');
  const put = (who, fields, token, doc) => call(`${DB}:commit`, token, { writes: [{ update: { name: `${DB}/students/${who}${doc || ''}`, fields } }] }); eq(await put(uid, { rev: { integerValue: '99' } }, xt), 403, 'only the owner writes');
  if (REAL) eq([await put(uid, { rev: { integerValue: '1' } }, at), await put(uid, { rev: { integerValue: '1' }, notes: { stringValue: 'x' } }, at), await put(uid, { rev: { integerValue: '1' }, r: { mapValue: { fields: {} } }, strokes: { stringValue: 'x' } }, at, '/courses/suites'), await put(uid, { v: { stringValue: 'x' } }, at, '/notes/n1'), await call(`${DB}/students`, at)], [403, 403, 403, 403, 403], 'rules: no step back, no other field, no other collection, no list of students');

  /* 8. What travelled */
  const all = wire.filter((x) => /\/v1\/projects/.test(x.url)).map((x) => x.url + x.body).join('\n'); ok(!/HANDWRITING|PRIVATE ESSAY|strokes|bleupanda-notes/.test(all), 'no note, no handwriting, no text of the student sent'); ok(!all.includes(mail), 'the address is not stored with the progress');

  /* 9. The account is deleted on request */
  await A.cloud.erase(); eq(await call(`${DB}/students/${uid}`, at), 404, 'cloud copy erased'); await A.acc.remove(); await fails(() => B.acc.signIn(mail, 'secret-1'), 'login', 'account deleted'); ok(A.repo.read('suites').questions['c1-u1'], 'progress still on the device');
  if (bad.length) { console.error(bad.join('\n')); process.exit(1); } console.log(`Account and cloud OK (${n} checks, ${REAL ? 'real Firebase emulators and rules' : 'pretend Firebase'}).`);
})().catch((e) => { console.error(e, bad); process.exit(1); });
