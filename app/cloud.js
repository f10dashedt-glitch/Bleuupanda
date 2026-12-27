/* BleuPanda · the student's account (Firebase Authentication) and the cloud used by app/sync.js (Cloud Firestore).
   Both are called through their public web addresses, without the Firebase library: nothing to download, the same code on the site and in the APK.

   account(cfg, storage)  who the student is: signUp, signIn, reset, signOut, token
   cloud(cfg, account)    what app/sync.js expects: user(), pull(cursor), push(ops, cursor)
   Data:  students/{uid}               { rev }                      one number, raised by each writing
          students/{uid}/courses/{c}   { rev, r: { record: { d, v, s } } }
   Cost:  nothing new → 1 reading. A push → 1 writing for the student and 1 for each course that changed, with only the changed records inside.
   Sticky Notes are not known here: only the records made by app/progress.js can be sent. */
(function (root) {
  'use strict';
  const fail = (code) => Object.assign(new Error(code), { code });
  const KNOWN = { EMAIL_EXISTS: 'exists', EMAIL_NOT_FOUND: 'login', INVALID_PASSWORD: 'login', INVALID_LOGIN_CREDENTIALS: 'login', INVALID_EMAIL: 'email', MISSING_EMAIL: 'email', WEAK_PASSWORD: 'weak', MISSING_PASSWORD: 'weak', TOO_MANY_ATTEMPTS_TRY_LATER: 'wait', USER_DISABLED: 'gone', USER_NOT_FOUND: 'gone', TOKEN_EXPIRED: 'gone', INVALID_REFRESH_TOKEN: 'gone', CREDENTIAL_TOO_OLD_LOGIN_AGAIN: 'again' };
  async function call(net, url, body, headers, method) {
    let r, x; const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 20000);
    try { r = await net(url, { method: method || (body === undefined ? 'GET' : 'POST'), headers: Object.assign(body === undefined ? {} : { 'Content-Type': 'application/json' }, headers), body: body === undefined ? undefined : JSON.stringify(body), signal: stop.signal }); x = await r.json().catch(() => ({})); } catch (e) { throw fail('net'); } finally { clearTimeout(timer); }
    if (r.ok) return x; const e = (Array.isArray(x) ? x[0] : x).error || {}, m = String(e.message || '').split(/[ :]/)[0]; throw Object.assign(fail(KNOWN[m] || 'server'), { http: r.status, status: e.status });
  }

  function account(cfg, storage, opt) {
    const o = opt || {}, net = o.fetch || root.fetch.bind(root), now = o.now || Date.now, K = 'bleuupanda.account', q = '?key=' + encodeURIComponent(cfg.apiKey);
    const ID = (o.auth ? o.auth + '/' : 'https://') + 'identitytoolkit.googleapis.com/v1/accounts:', TK = (o.auth ? o.auth + '/' : 'https://') + 'securetoken.googleapis.com/v1/token' + q;
    const load = () => { try { const a = JSON.parse(storage.getItem(K) || 'null'); return a && a.uid && a.refresh ? a : null; } catch (e) { return null; } };
    let me = load(), live = null, wait = null;
    const keep = (x) => { me = { uid: x.localId, email: x.email, refresh: x.refreshToken }; live = { t: x.idToken, end: now() + (Number(x.expiresIn) - 120) * 1000 }; storage.setItem(K, JSON.stringify(me)); return me; };
    const enter = (way) => (email, password) => call(net, ID + way + q, { email: String(email).trim(), password, returnSecureToken: true }).then(keep);
    const forget = () => { me = live = null; storage.removeItem(K); };
    async function token() {
      if (!me) throw fail('gone'); if (live && live.end > now()) return live.t; if (wait) return wait; const uid = me.uid;
      wait = call(net, TK, { grant_type: 'refresh_token', refresh_token: me.refresh }).then((x) => { if (!me || me.uid !== uid) throw fail('gone'); if (x.refresh_token !== me.refresh) { me.refresh = x.refresh_token; storage.setItem(K, JSON.stringify(me)); } live = { t: x.id_token, end: now() + (Number(x.expires_in) - 120) * 1000 }; return live.t; }).finally(() => { wait = null; });
      return wait;
    }
    return { user: () => (me ? { uid: me.uid, email: me.email } : null), token, signUp: enter('signUp'), signIn: enter('signInWithPassword'), reset: (email) => call(net, ID + 'sendOobCode' + q, { requestType: 'PASSWORD_RESET', email: String(email).trim() }), signOut: forget,
      remove: async () => { await call(net, ID + 'delete' + q, { idToken: await token() }); forget(); }, renew() { live = null; }, look() { const a = load(); if ((a && a.uid) !== (me && me.uid)) { me = a; live = null; } } };
  }

  /* One name inside a Firestore document: `suites/questions/c1-u1` keeps what follows the course, between back quotes. */
  const path = (s) => '`' + s.replace(/\\/g, '\\\\').replace(/`/g, '\\`') + '`', int = (n) => ({ integerValue: String(n) }), read = (v) => (v && v.integerValue !== undefined ? Number(v.integerValue) : 0);
  function cloud(cfg, acc, opt) {
    const o = opt || {}, net = o.fetch || root.fetch.bind(root), DB = `projects/${cfg.projectId}/databases/(default)/documents`, API = (o.store || 'https://firestore.googleapis.com') + '/v1/'; let head = null;
    const ask = async (url, body, method) => { const go = async () => call(net, API + url, body, { Authorization: 'Bearer ' + await acc.token() }, method); try { return await go(); } catch (e) { if (e.http !== 401) throw e; acc.renew(); return go(); } };
    const mine = () => `${DB}/students/${acc.user().uid}`;
    const look = async () => { try { const x = await ask(mine()); head = { uid: acc.user().uid, rev: read(x.fields && x.fields.rev), at: x.updateTime }; } catch (e) { if (e.http !== 404) throw e; head = { uid: acc.user().uid, rev: 0, at: null }; } return head; };
    return {
      user: () => (acc.user() ? acc.user().uid : null),
      async pull(cursor) {
        const h = await look(), from = Number(cursor) || 0, records = []; if (h.rev <= from) return { records, cursor: h.rev < from ? h.rev : from };
        const l = await ask(mine() + ':runQuery', { structuredQuery: { from: [{ collectionId: 'courses' }], where: { fieldFilter: { field: { fieldPath: 'rev' }, op: 'GREATER_THAN', value: int(from) } } } });
        l.forEach((x) => { if (!x.document) return; const c = x.document.name.split('/').pop(), r = ((x.document.fields.r || {}).mapValue || {}).fields || {}; Object.keys(r).forEach((k) => { const f = r[k].mapValue.fields, v = read(f.v); if (v <= from) return; const seen = {}, s = ((f.s || {}).mapValue || {}).fields || {}; Object.keys(s).forEach((d) => { seen[d] = read(s[d]); }); records.push({ record: `${c}/${k}`, data: JSON.parse(f.d.stringValue), rev: v, seen }); }); });
        return { records, cursor: h.rev };
      },
      /* Everything or nothing. Refused when another device wrote since `cursor`: sync.js then pulls, merges and tries again. */
      async push(ops, cursor) {
        const all = ops.map((x) => x.record), from = Number(cursor) || 0, stale = { acked: [], stale: all }; if (!head || head.uid !== acc.user().uid || head.rev !== from) await look(); if (head.rev !== from) return stale;
        const rev = from + 1, by = {}; ops.forEach((x) => { const [c, ...k] = x.record.split('/'); (by[c] = by[c] || {})[k.join('/')] = { mapValue: { fields: { d: { stringValue: JSON.stringify(x.data) }, v: int(rev), s: { mapValue: { fields: Object.fromEntries(Object.entries(x.seen).map(([d, n]) => [d, int(n)])) } } } } }; });
        const writes = [{ update: { name: mine(), fields: { rev: int(rev) } }, currentDocument: head.at ? { updateTime: head.at } : { exists: false } }].concat(Object.keys(by).map((c) => ({ update: { name: `${mine()}/courses/${c}`, fields: { rev: int(rev), r: { mapValue: { fields: by[c] } } } }, updateMask: { fieldPaths: ['rev'].concat(Object.keys(by[c]).map((k) => 'r.' + path(k))) } })));
        let r; try { r = await ask(`${DB}:commit`, { writes }); } catch (e) { head = null; if (['FAILED_PRECONDITION', 'ABORTED', 'ALREADY_EXISTS'].includes(e.status)) return stale; throw e; }
        head = { uid: head.uid, rev, at: r.writeResults[0].updateTime }; return { acked: ops.map((x) => x.id), stale: [], revs: Object.fromEntries(all.map((k) => [k, rev])), cursor: rev };
      },
      /* Before the account itself is deleted. */
      async erase() { const l = await ask(mine() + '/courses?pageSize=300&mask.fieldPaths=rev'); for (const d of l.documents || []) await ask(d.name, undefined, 'DELETE'); await ask(mine(), undefined, 'DELETE'); head = null; }
    };
  }
  root.BP_CLOUD = { account, cloud };
  if (typeof document === 'undefined' || !root.BP_SYNC || !root.BP_SYNC.live) return;

  /* ───────── In the page ───────── */
  const cfg = root.BP_CLOUD_CONFIG || {}; if (!cfg.apiKey || !cfg.projectId) return;
  const acc = account(cfg, localStorage), C = cloud(cfg, acc), live = root.BP_SYNC.live, quiet = root.BP_SYNC.quiet;
  if (acc.user()) quiet(live.owner().then((o) => (o === null || o === acc.user().uid ? live.connect(C, true) : null)));
  root.BP_ACCOUNT = {
    user: acc.user, reset: acc.reset,
    /* way: signUp or signIn. ask() is called when the progress on this device belongs to another account; false: nothing changes. */
    async enter(way, email, password, ask) {
      const me = await acc[way](email, password), o = await live.owner();
      if (o && o !== me.uid && !(await ask())) { acc.signOut(); return null; }
      await live.own(me.uid); live.connect(C); return me;
    },
    async leave() { live.disconnect(); acc.signOut(); },
    /* The cloud copy and the account are removed; the progress on this device stays. */
    async remove(password) { const u = acc.user(); await acc.signIn(u.email, password); live.disconnect(); try { await C.erase(); await acc.remove(); } catch (e) { live.connect(C); throw e; } await live.own(null); }
  };
  addEventListener('storage', (e) => { if (e.key !== 'bleuupanda.account') return; acc.look(); if (acc.user()) location.reload(); else live.disconnect(); });
})(typeof window !== 'undefined' ? window : globalThis);
