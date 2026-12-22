/* English · subject module of the BleuPanda learning engine (learn/engine.js). It says which methods fit each topic
   and turns a planned step into items for the player. No DOM. */
(function (root) {
  'use strict';
  const S = root.SUITES, EN = root.EN, X = root.EN_METH, VERBS = root.EN_VERBS;
  const KIND = { passive: 'rule', usedto: 'rule', gifts: 'theme', youth: 'theme', women: 'theme', complaints: 'situation', apologies: 'situation', pv1: 'words', pv2: 'words', pv3: 'words' };
  const pv = EN.isPv, item = (type, x) => Object.assign({ type }, x), ex = (id, x) => item('ex', Object.assign({ id }, x));
  let speech = true;   // set by the app: can this device read English aloud?
  const pool = (c) => S.ex.filter((e) => e.c === c && !e.read && (speech || e.t !== 'listen'));
  const found = (id) => (pv(id) ? ['pv1', 'pv2', 'pv3'].some((k) => EN.concept(k).found) : !!EN.concept(id).found);
  const ONPAPER = ['mc', 'build', 'fill', 'error'];   // kinds that work as “write it on paper, then enter your result”
  const onPaper = (e) => e.t === 'error' || (ONPAPER.includes(e.t) && !e.chat && !/which|what does|what do|true or false|this sentence is|best way/i.test(e.q));
  const byTag = (c, tag, used) => { const l = pool(c).filter((e) => !used.includes(e.id)), hit = l.filter((e) => e.tag === tag || (e.o || []).some((o) => o[1] === tag)); return (hit[0] || l[0] || {}).id || ''; };

  const mod = {
    id: 'english', concepts: () => S.outline.map((o) => o.id), kind: (id) => KIND[id], title: (id) => S.outline.find((o) => o.id === id).title,
    signals(id) {
      const c = EN.concept(id), s = EN.status(id);
      return { n: s.n, acc: s.acc, right: Object.keys(c.right).length, transfer: Object.keys(c.right).filter((k) => c.right[k] === 3).length, repeated: s.repeated, mastered: s.k === 'mastered', open: EN.mistakes().filter((m) => m.c === id && !m.done).length };
    },
    has(m, id, ctx) {
      if (m === 'repair') return EN.due(ctx.now).length > 0;
      if (m === 'interleave' || m === 'reading') return true;
      if (!id) return false;
      if (m === 'discovery') return !found(id);
      if (m === 'visual' || m === 'practice' || m === 'transfer' || m === 'recall') return true;
      if (m === 'compare') return pv(id);
      if (m === 'problem') return !found(id) || ctx.goal === 'explore';
      if (m === 'independent') return !!X.paper[id];
      return !!(X[m] && X[m][id]);
    },
    build(s, ctx) {
      const c = s.c, used = ctx.used;
      if (s.method === 'repair') return EN.reviewSession(EN.due(ctx.now).sort((a, b) => b.n - a.n).slice(0, 5).map((m) => m.key));
      if (s.method === 'interleave') return EN.mixed(14, 2, speech).filter((i) => !used.includes(i.id)).sort((a, b) => ctx.touched.includes(EN.get(b.id).c) - ctx.touched.includes(EN.get(a.id).c)).slice(0, 5).sort((a, b) => (a.id < b.id ? -1 : 1)).filter((i, k, l) => k === l.findIndex((x) => x.id === i.id));
      if (s.method === 'reading') { const last = EN.state.activity.find((a) => a.kind === 'reading'), r = S.readings.slice().sort((a, b) => score(a) - score(b) || (last && last.c === a.c ? 1 : -1))[0]; return mod.reading(r.id); }
      if (s.method === 'problem') return [item('problem', { c })];
      if (s.method === 'discovery') return [item('disc', { c })];
      if (s.method === 'visual') return [item('visual', { c })];
      if (s.method === 'recall') return pv(c) ? [item('cards', { c, ids: verbs(c, 4, true) })] : [item('recall', { c })];
      if (s.method === 'compare') { const l = X.compare.map((x, i) => i).filter((i) => [X.compare[i].a, X.compare[i].b].some((v) => EN.verbByName[v].g === c)), n = EN.concept(c).hist.length; return [item('compare', { c, i: l[n % l.length] })]; }
      if (s.method === 'explain') return [item('explain', { c })];
      if (s.method === 'construct') return [item('construct', { c, paper: ctx.paper })];
      if (s.method === 'independent') return [item('paper', { c })];
      if (s.method === 'transfer') {
        if (pv(c)) return verbs(c, 2).map((v) => ex(`pv:${v}:t`, { gate: ctx.paper }));
        const l = pool(c).filter((e) => e.l === 3 && !used.includes(e.id)), seen = EN.concept(c).right;
        return EN.shuffle(l).sort((a, b) => (seen[a.id] ? 1 : 0) - (seen[b.id] ? 1 : 0)).slice(0, 2).map((e) => ex(e.id, { gate: ctx.paper && onPaper(e) }));
      }
      // practice: easy to harder, never the same kind twice in a row
      if (pv(c)) { const ids = verbs(c, 3).filter((v) => !used.some((u) => u.includes(':' + v + ':'))), list = ids.length ? ids : verbs(c, 3); return list.map((v) => ex(`pv:${v}:${EN.state.verbs[v] ? 'r' : 'c'}`)).concat(EN.shuffle(list).map((v) => ex(`pv:${v}:g`, { gate: ctx.paper }))).filter((i) => !used.includes(i.id)); }
      const l = EN.conceptSession(c, { listen: speech, n: 12 }).filter((i) => i.type === 'ex' && !used.includes(i.id)).map((i) => EN.get(i.id));
      const keep3 = l.filter((e) => e.l === 3).slice(0, 2).map((e) => e.id), pick = l.filter((e) => !keep3.includes(e.id)), first = ctx.paper ? pick.filter(onPaper).slice(0, 3).concat(pick.filter((e) => !onPaper(e))) : pick;
      return (first.length ? first : l).slice(0, 4).map((e) => ex(e.id, { gate: ctx.paper && onPaper(e) }));
    },
    reading(id) { const r = S.readings.find((x) => x.id === id); return [item('text', { r: id, c: r.c, m: 'reading' })].concat(r.qs.flatMap((q) => [ex(q.id, { m: 'reading' })].concat(X.proof[q.id] ? [item('proof', { q: q.id, r: id, c: r.c, m: 'reading' })] : []))); },
    byTag, onPaper, set speech(v) { speech = v; }, get speech() { return speech; },
    /* Common mistakes in a free text: only what a rule can really recognise. */
    inspect(text) { const out = [], t = String(text); X.check.forEach(([re, name, fix]) => { const r = new RegExp(re, 'gi' + (name === 'Capital letter' ? '' : '')), rx = name === 'Capital letter' ? new RegExp(re, 'g') : r; let m; while ((m = rx.exec(t)) && out.length < 12) { if (!m[0]) { rx.lastIndex++; continue; } out.push({ at: m.index, found: m[0].trim(), name, fix }); } }); return out.sort((a, b) => a.at - b.at).filter((x, i, l) => !l.slice(0, i).some((y) => x.at < y.at + y.found.length && y.at < x.at + x.found.length)); }
  };
  const score = (r) => r.qs.filter((q) => EN.concept(r.c).right[q.id]).length;
  function verbs(g, n, known) { const st = EN.state.verbs, out = []; EN.shuffle(VERBS.filter((v) => v.g === g)).sort((a, b) => (known ? (st[b.id] ? 1 : 0) - (st[a.id] ? 1 : 0) || (st[a.id] || 0) - (st[b.id] || 0) : (st[a.id] || 0) - (st[b.id] || 0) || (b.page ? 1 : 0) - (a.page ? 1 : 0))).forEach((v) => { if (out.length < n && !out.some((x) => EN.clash(EN.verbById[x], v))) out.push(v.id); }); return out; }
  root.EN_MOD = mod;
  root.LEARN = root.BP_ENGINE.create(mod, 'bleuupanda.english.learn.v1', { getItem: (k) => root.localStorage.getItem(k), setItem: (k, v) => root.localStorage.setItem(k, v) });
})(typeof window !== 'undefined' ? window : globalThis);
