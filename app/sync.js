/* BleuPanda · synchronization. Local first: lessons never wait for this file.
   capture()  compares each course with its last known records and puts what changed in a queue kept on the device (IndexedDB).
   sync()     sends the queue and brings back newer records, only when a cloud is connected and a student is signed in.

   A cloud is any object with these three functions (app/cloud.js: Firebase Authentication + Cloud Firestore):
     user()        → the student's id, or null
     pull(cursor)  → { records: [{ record, data, rev, seen }], cursor }
     push(ops, cursor) → { acked: [op id], stale: [record], cursor }     each op: { id, student, device, seq, type, record, at, data, rev, seen, status, tries }
   `seen` is { device: last seq included }. It lets a device recognise its own work after an interrupted synchronization,
   so nothing is counted twice. Without a student signed in, state() answers "local" and never "synced".
   Sticky Notes have their own database (app/notes-store.js) that this file never opens. */
(function (root) {
  'use strict';
  const P = root.BP_PROGRESS;
  const memory = () => { const m = new Map(); return { get: async (k) => P.copy(m.get(k)), set: async (k, v) => { m.set(k, P.copy(v)); } }; };
  function idb(name) {
    let db = null;
    const open = () => db || (db = new Promise((yes, no) => { const r = root.indexedDB.open(name, 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => yes(r.result); r.onerror = () => { db = null; no(r.error); }; }));
    const run = (mode, f) => open().then((d) => new Promise((yes, no) => { const t = d.transaction('kv', mode), q = f(t.objectStore('kv')); t.oncomplete = () => yes(q.result); t.onerror = t.onabort = () => no(t.error); }));
    return { get: (k) => run('readonly', (s) => s.get(k)), set: (k, v) => run('readwrite', (s) => s.put(v, k)) };
  }
  const RETRY = [5, 15, 60, 300, 900];     // seconds between two attempts after a failure

  function create({ repo, kv, online, now, onState, onRemote }) {
    let D = null, cloud = null, phase = 'idle', busy = null, timer = null, chain = Promise.resolve();
    const raws = {};
    const load = async () => { if (!D) { D = Object.assign({ device: Math.random().toString(36).slice(2, 10) + now().toString(36), seq: 0, cursor: null, last: 0, tries: 0, queue: {}, shadow: {}, base: {}, rev: {}, seen: {}, sent: {} }, await kv.get('sync') || {}); } return D; };
    const keep = () => kv.set('sync', D);
    const lock = (f) => { const p = chain.then(f, f); chain = p.catch(() => {}); return p; };   // one writer at a time
    const student = () => (cloud ? cloud.user() : null);
    function state() {
      const n = D ? Object.keys(D.queue).length : 0, up = online();
      if (!student()) return { k: up ? 'local' : 'offline', n };
      if (!up) return { k: n ? 'waiting' : 'offline', n };
      if (phase === 'run') return { k: 'syncing', n };
      if (phase === 'fail') return { k: 'failed', n };
      return { k: n || !D || !D.last ? 'queued' : 'synced', n, at: D ? D.last : 0 };
    }
    const tell = () => { if (onState) onState(state()); };
    function put(rec, data) {
      const old = D.queue[rec], seq = D.seq += 1;
      D.queue[rec] = { id: `${D.device}-${seq}`, student: student(), device: D.device, seq, type: rec.split('/')[1], record: rec, at: old ? old.at : now(), data: P.copy(data), status: 'pending', tries: 0 };
    }
    // What changed since the last look. One operation per record: a newer change replaces the one still waiting.
    function detect() {
      let changed = 0;
      Object.keys(repo.keys()).forEach((c) => {
        const raw = repo.raw(c); if (raws[c] === raw) return; raws[c] = raw;
        const recs = P.toRecords(c, repo.read(c) || {});
        Object.keys(recs).forEach((id) => { if (/^english\/drafts\//.test(id)) return; const s = P.stable(recs[id]);        // texts written by the student stay here
           if (D.shadow[id] === s) return; D.shadow[id] = s; put(id, recs[id]); changed += 1; });
      });
      return changed;
    }
    async function scan() { await load(); const n = detect(); if (n) await keep(); return n; }
    const capture = () => lock(scan).then((n) => { tell(); return n; });

    async function receive(r) {
      detect();                                                                  // work done while we were waiting for the network
      const by = {};
      r.records.forEach((x) => {
        const id = x.record, c = id.split('/')[0], op = D.queue[id], sent = D.sent[id], mine = (x.seen || {})[D.device] || 0;
        let base = D.base[id];
        if (sent && mine >= sent.seq) base = sent.data;                          // our own work came back: it is the common version
        by[c] = by[c] || { local: P.toRecords(c, repo.read(c) || {}), out: {} };
        const here = by[c].local[id], m = here === undefined ? P.copy(x.data) : P.merge(here, x.data, base, id.split('/')[2] ? undefined : id.split('/')[1]);
        D.base[id] = P.copy(x.data); D.rev[id] = x.rev; D.seen[id] = x.seen || {}; if (sent && mine >= sent.seq) delete D.sent[id];
        by[c].out[id] = m; D.shadow[id] = P.stable(m);
        if (P.stable(m) === P.stable(x.data)) delete D.queue[id]; else if (!op || P.stable(op.data) !== P.stable(m)) put(id, m);
      });
      const touched = Object.keys(by);
      touched.forEach((c) => { const s = P.applyRecords(c, repo.read(c) || skeleton(c), by[c].out); repo.write(c, s); raws[c] = repo.raw(c); });
      D.cursor = r.cursor; await keep();
      if (touched.length && onRemote) onRemote(touched);
    }
    // A course met for the first time on this device: only the fields its loader needs.
    const skeleton = (c) => (c === 'english' ? { v: 1, xp: 0 } : c === 'grand' || c === 'prefs' ? { v: 1 } : { v: 2, course: c, points: 0 });

    async function once(allowPull) {
      await scan();
      if (!student() || !online()) return state();
      for (let round = 0; round < 4; round++) {
        if (allowPull) await receive(await cloud.pull(D.cursor));
        const ops = Object.values(D.queue).slice(0, 200); if (!ops.length) break;
        ops.forEach((o) => { o.student = student(); o.rev = D.rev[o.record] || 0; o.seen = Object.assign({}, D.seen[o.record], { [D.device]: o.seq }); o.status = 'sent'; D.sent[o.record] = { seq: o.seq, data: o.data }; });
        await keep();                                                            // written before sending: a cut here is recognised later
        const a = await cloud.push(P.copy(ops), D.cursor); if (a.cursor !== undefined && !a.stale.length) D.cursor = a.cursor;
        ops.forEach((o) => { if (!a.acked.includes(o.id)) return; D.base[o.record] = o.data; D.rev[o.record] = (a.revs || {})[o.record] || o.rev + 1; D.seen[o.record] = o.seen; delete D.sent[o.record]; if (D.queue[o.record] && D.queue[o.record].id === o.id) delete D.queue[o.record]; });
        await keep();
        if (!allowPull && a.stale.length) break;                                 // needs a merge: done on the next app screen
      }
      D.last = now(); D.tries = 0; await keep();
      return state();
    }
    function sync(opt) {
      if (busy) return busy;
      clearTimeout(timer);
      if (!student() || !online()) return capture().then(state);
      phase = 'run'; tell();
      busy = lock(() => once(!(opt && opt.pushOnly))).then(() => { phase = 'idle'; }, async () => {
        phase = 'fail'; try { Object.values(D.queue).forEach((o) => { if (o.status === 'sent') { o.status = 'pending'; o.tries += 1; } }); D.tries += 1; await keep(); } catch (e) { /* the device storage failed too: retried later */ }
        if (typeof setTimeout === 'function' && online()) { timer = setTimeout(() => sync(opt), RETRY[Math.min(RETRY.length, D.tries) - 1] * 1000); if (timer.unref) timer.unref(); }
      }).then(() => { busy = null; tell(); return state(); });
      return busy;
    }
    /* One device, several students. The progress of the one who leaves is put aside on the device, whole, and comes back with their account.
       Progress made before any account joins the first account that signs in. */
    const owner = () => load().then(() => D.owner || null);
    const own = (uid) => lock(async () => {
      await load(); detect(); const old = D.owner || null; if (uid === old) return; if (!old || !uid) { D.owner = uid; if (!uid) { D.cursor = null; D.last = 0; ['base', 'rev', 'seen', 'sent', 'shadow'].forEach((k) => { D[k] = {}; }); Object.keys(raws).forEach((k) => delete raws[k]); detect(); } await keep(); return; }
      const names = Object.keys(repo.keys()), texts = {}; names.forEach((c) => { texts[c] = repo.raw(c); }); await kv.set('kept:' + old, { D, texts });
      const back = await kv.get('kept:' + uid); names.forEach((c) => repo.drop(c)); Object.keys(raws).forEach((k) => delete raws[k]); D = null; await kv.set('sync', back ? back.D : null); await load(); D.owner = uid;
      if (back) Object.keys(back.texts).forEach((c) => repo.put(c, back.texts[c])); await keep(); await kv.set('kept:' + uid, null); if (onRemote) onRemote(names);
    });
    return { capture, sync, state, owner, own, ready: load, connect(c, calm) { cloud = c; tell(); return calm ? capture() : sync(); }, disconnect() { cloud = null; phase = 'idle'; tell(); }, get data() { return D; }, stop() { clearTimeout(timer); } };
  }

  root.BP_SYNC = { create, memory, idb };
  if (typeof document === 'undefined' || !root.indexedDB || !P.keys) return;
  /* ───────── In the page ───────── */
  const app = document.documentElement.dataset.app === 'shell';                  // lessons hold their state in memory: they send, only app screens merge
  const live = create({ repo: P, kv: idb('bleupanda'), online: () => navigator.onLine !== false, now: () => Date.now(), onState: (s) => dispatchEvent(new CustomEvent('bp:sync', { detail: s })), onRemote: (l) => dispatchEvent(new CustomEvent('bp:progress', { detail: l })) });
  const quiet = (p) => p.catch(() => {});                                        // private windows may refuse IndexedDB: lessons still save by themselves
  root.BP_SYNC.live = live; root.BP_SYNC.quiet = quiet;
  /* Few exchanges, to stay inside the free plan: work leaves after 5 minutes, at the end of a lesson or when the connection returns; news of another device are asked every 15 minutes at most. */
  const go = (min) => quiet(live.ready().then(() => { const s = live.state(), old = Date.now() - live.data.last; return s.k !== 'failed' && old >= 0 && old < (s.n ? (min === undefined ? 5 : min) : app ? 15 : 1e9) * 60000 ? live.capture() : live.sync({ pushOnly: !app }); }));
  addEventListener('online', () => go(0)); addEventListener('offline', () => quiet(live.capture()));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') quiet(live.capture().then((n) => (live.state().n ? go(0) : n))); else go(1); });
  addEventListener('pagehide', () => quiet(live.capture()));
  setInterval(() => { if (document.visibilityState === 'visible') go(); }, 60000);
  setTimeout(() => go(app ? 0 : 5), 1500);
  /* The account is loaded only when there is one; app/app.js loads it for the settings. */
  let had = null; try { had = localStorage.getItem('bleuupanda.account'); } catch (e) { /* blocked */ }
  root.BP_SYNC.account = () => root.BP_SYNC.loading || (root.BP_SYNC.loading = ['cloud-config.js', 'cloud.js'].reduce((p, f) => p.then(() => new Promise((yes) => { const s = document.createElement('script'); s.src = '../app/' + f; s.onload = s.onerror = yes; document.body.appendChild(s); })), Promise.resolve()).then(() => root.BP_ACCOUNT || null));
  if (had) root.BP_SYNC.account();
})(typeof window !== 'undefined' ? window : globalThis);
