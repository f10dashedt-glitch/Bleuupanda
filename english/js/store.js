/* English · saved state and learning engine (no DOM here, so tools/verify.js can run it).
   Everything lives in one localStorage key. `concepts[id].viewed/stages` and `activity` keep the shape
   that lessons/hub.js reads, so the home page shows real progress without any change to the hub. */
(function (root) {
  'use strict';
  const S = root.SUITES, VERBS = root.EN_VERBS;
  const KEY = S.config.storageKey, MIN = 60000, DAY = 86400000;
  const STEPS = [10 * MIN, 8 * 60 * MIN, 2 * DAY, 5 * DAY];   // spaced repetition of mistakes
  const verbById = VERBS.reduce((m, v) => { m[v.id] = v; return m; }, {});
  const verbByName = VERBS.reduce((m, v) => { m[v.v] = v; return m; }, {});
  const isPv = (c) => /^pv\d$/.test(c);

  const fresh = () => ({
    v: 1, xp: 0, streak: { n: 0, best: 0, last: '' }, day: { d: '', ids: [], xp: 0 },
    concepts: {}, verbs: {}, mistakes: {}, ach: {}, diag: 0, fixed: 0, boss: { best: 0, n: 0 }, drafts: {}, plan: {},
    set: { sound: true, vol: 0.4, hearts: true, help: 'fr' }, activity: []
  });
  let st = fresh(), blocked = false;
  function load() {
    st = fresh();
    try {
      const raw = JSON.parse(root.localStorage.getItem(KEY) || 'null');
      if (raw && typeof raw === 'object') Object.keys(st).forEach((k) => {
        const d = st[k], r = raw[k];
        if (r === undefined || r === null || typeof r !== typeof d || Array.isArray(r) !== Array.isArray(d)) return;
        st[k] = (typeof d === 'object' && !Array.isArray(d)) ? Object.assign(d, r) : r;
      });
    } catch (e) { /* unreadable or blocked storage: start clean in memory */ }
    return st;
  }
  function save() { try { root.localStorage.setItem(KEY, JSON.stringify(st)); blocked = false; } catch (e) { blocked = true; } return !blocked; }

  const dayKey = (t) => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  function today(now) { const d = dayKey(now); if (st.day.d !== d) st.day = { d, ids: [], xp: 0 }; return st.day; }
  function concept(id) {
    const c = st.concepts[id] || (st.concepts[id] = {});
    c.hist = c.hist || []; c.viewed = c.viewed || {}; c.stages = c.stages || {}; c.right = c.right || {};
    return c;
  }

  /* ───── XP: full value once a day for each exercise, 1 point after that (no reward for repetition). ───── */
  function gain(n, now) { const d = today(now); st.xp += n; d.xp += n; return n; }
  function xpFor(ex, now) {
    const d = today(now);
    if (d.ids.includes(ex.id)) return 1;
    d.ids.push(ex.id);
    return [0, 10, 12, 15][ex.l] || 10;
  }

  /* ───── Streak: a day counts after a finished session. A missed day restarts gently, the record stays. ───── */
  function touchStreak(now) {
    const s = st.streak, d = dayKey(now), y = new Date(now); y.setDate(y.getDate() - 1);
    if (s.last === d) return false;
    s.n = s.last === dayKey(y.getTime()) ? s.n + 1 : 1; s.last = d; s.best = Math.max(s.best, s.n);
    return true;
  }
  function streakNow(now) {
    const s = st.streak, y = new Date(now); y.setDate(y.getDate() - 1);
    return s.last === dayKey(now) || s.last === dayKey(y.getTime()) ? s.n : 0;
  }

  /* ───── Mastery of a concept, from its last answers. One right answer is never enough. ───── */
  function status(id) {
    const c = concept(id), h = c.hist.slice(-10);
    const n = h.length, right = Object.keys(c.right), acc = n ? h.filter((x) => x.ok).length / n : 0;
    const lv = (l) => right.filter((k) => c.right[k] >= l).length;
    const tags = {}; h.slice(-8).forEach((x) => { if (!x.ok && x.mis) tags[x.mis] = (tags[x.mis] || 0) + 1; });
    const repeated = Object.keys(tags).filter((t) => tags[t] >= 2);
    let k = 'new';
    if (n) {
      if (right.length >= 5 && lv(2) >= 3 && lv(3) >= 1 && acc >= 0.8 && !repeated.length) k = 'mastered';
      else if (n >= 2 && acc < 0.5) k = 'weak';
      else k = 'learning';
    }
    const pct = k === 'mastered' ? 100 : Math.min(90, Math.round((Math.min(right.length, 5) / 5) * 45 + (Math.min(lv(2), 3) / 3) * 25 + (lv(3) ? 20 : 0)) * (n ? 0.4 + 0.6 * acc : 0));
    return { k, n, acc, pct: Math.round(pct), repeated };
  }
  const LABEL = { new: 'Not started', learning: 'Needs reinforcement', weak: 'Not understood yet', mastered: 'Mastered' };
  function mirror(id) {   // progress shape read by lessons/hub.js
    const c = concept(id), lv = (l) => Object.keys(c.right).filter((k) => c.right[k] === l).length;
    if (c.found || (isPv(id) && c.hist.length >= 4)) c.viewed.sci = true;
    if (Object.keys(c.right).length >= 2) c.viewed.child = true;
    if (lv(1) >= 1 || lv(2) >= 2) c.stages.understand = { passed: true };
    if (lv(2) >= 2) c.stages.apply = { passed: true };
    if (status(id).k === 'mastered') c.stages.mastery = { passed: true };
  }

  /* ───── Phrasal-verb exercises are generated from the class sheet: pv:<verb>:<kind>
     c = guess the meaning from a sentence, m = verb → meaning, r = meaning → verb, g = fill the sentence, t = type it ───── */
  function fillGap(v) {
    const parts = v.s.split('___');
    if (parts.length === 2) return parts[0] + `*${parts[0] ? v.v : v.v[0].toUpperCase() + v.v.slice(1)}*` + parts[1];
    const w = v.v.split(' '), last = w.slice(1).join(' ');
    return `${parts[0]}*${parts[0] ? w[0] : w[0][0].toUpperCase() + w[0].slice(1)}*${parts[1]}*${last}*${parts[2]}`;
  }
  function pvEx(id) {
    const [, vid, kind] = id.split(':'), v = verbById[vid];
    if (!v) return null;
    const ds = v.d.map((n) => verbByName[n]);
    const near = (d) => (d.v.split(' ')[0] === v.v.split(' ')[0] ? 'pv-particle' : 'pv-meaning');
    const e = { id, c: v.g, verb: v.id, tag: 'pv-meaning', why: `*${v.v}* = ${v.m}. ${fillGap(v)}` };
    if (kind === 'c') return Object.assign(e, { t: 'mc', l: 1, q: `Guess from the sentence. What does *${v.v}* mean?`, quote: fillGap(v), a: v.m, o: ds.map((d) => [d.m, near(d), d.v]) });
    if (kind === 'm') return Object.assign(e, { t: 'mc', l: 1, q: `*${v.v}* means …`, a: v.m, o: ds.map((d) => [d.m, near(d), d.v]) });
    if (kind === 'r') return Object.assign(e, { t: 'mc', l: 1, q: `Which verb means “${v.m}”?`, a: v.v, o: ds.map((d) => [d.v, near(d), d.v]) });
    if (kind === 'g') return Object.assign(e, { t: 'mc', l: 2, q: v.s, a: v.v, o: ds.map((d) => [d.v, near(d), d.v]) });
    return Object.assign(e, { t: 'fill', l: 3, q: `Type the phrasal verb (${v.v.split(' ').map((w) => w[0] + '…').join(' ')}): ${v.s}`, hint: v.m, a: [v.v], bad: [] });
  }
  function pvMatch(ids) {
    const vs = ids.map((i) => verbById[i]);
    return { id: 'pvm:' + ids.join('+'), c: vs[0].g, t: 'match', l: 1, tag: 'pv-meaning', q: 'Match each phrasal verb with its meaning.', p: vs.map((v) => [v.v, v.m]), vids: ids, why: 'Say each pair aloud once: verb, then meaning.' };
  }
  function get(id) {
    if (id.startsWith('pv:')) return pvEx(id);
    if (id.startsWith('pvm:')) return pvMatch(id.slice(4).split('+'));
    return S.exById[id] || null;
  }
  const clash = (a, b) => (root.EN_VERB_SYN || []).some((g) => g.includes(a.v) && g.includes(b.v));

  const shuffle = (a, rnd) => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor((rnd || Math.random)() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

  /* A different exercise on the same difficulty: same misconception first, then same concept. */
  function sibling(ex, used) {
    const no = new Set(used || []); no.add(ex.id);
    const vid = ex.verb || (ex.vids && (ex.miss || ex.vids[0]));
    if (vid) return (ex.vids ? ['g', 'r', 't', 'c', 'm'] : ['m', 'g', 'r', 'c', 't']).map((k) => `pv:${vid}:${k}`).find((i) => !no.has(i)) || null;
    if (isPv(ex.c)) return null;
    const tag = ex.miss || ex.tag, same = S.ex.filter((e) => e.c === ex.c && !e.read && !no.has(e.id) && (e.t !== 'listen'));
    const hit = same.filter((e) => e.tag === tag || (e.o || []).some((o) => o[1] === tag));
    const list = hit.length ? hit : same;
    if (!list.length) return null;
    const c = concept(ex.c), seen = (e) => (c.hist.some((h) => h.id === e.id) ? 1 : 0);
    return shuffle(list).sort((a, b) => seen(a) - seen(b) || a.l - b.l)[0].id;
  }

  /* ───── Recording an answer ───── */
  const mkKey = (ex) => (ex.verb ? 'pv:' + ex.verb : ex.id);
  function record(ex, res, ctx, now) {
    const c = concept(ex.c), out = { xp: 0, fixed: false, repeated: false };
    c.hist.push({ id: ex.id, ok: !!res.ok, l: ex.l, mis: res.ok ? '' : res.mis || ex.tag, at: now });
    if (c.hist.length > 40) c.hist = c.hist.slice(-40);
    if (res.ok) {
      c.right[ex.id] = ex.l;
      out.xp = gain(xpFor(ex, now), now);
      (ex.vids || (ex.verb ? [ex.verb] : [])).forEach((v) => { st.verbs[v] = Math.max(st.verbs[v] || 0, ex.l); });
      const key = (ctx && ctx.mk) || mkKey(ex), m = st.mistakes[key];
      if (m && !m.done) {
        // Only the first success after each waiting period counts, so repeating at once earns nothing.
        if (m.box === 0 || now >= m.due) {
          m.box += 1; m.due = now + (STEPS[m.box] || 0); m.done = m.box >= STEPS.length;
          if (m.box === 1) { st.fixed += 1; out.fixed = true; out.xp += gain(20, now); }
        }
      }
    } else {
      const key = (ctx && ctx.mk) || mkKey(ex), old = st.mistakes[key];
      st.mistakes[key] = { ex: ctx && ctx.mk && old ? old.ex : ex.id, c: ex.c, mis: res.mis || ex.tag, given: String(res.given || '').slice(0, 160), n: (old ? old.n : 0) + 1, box: 0, due: now + STEPS[0], at: now, done: false };
      out.repeated = c.hist.slice(-8).filter((h) => !h.ok && h.mis === (res.mis || ex.tag)).length >= 2;
    }
    mirror(ex.c);
    return out;
  }
  function mistakes() { return Object.keys(st.mistakes).map((k) => Object.assign({ key: k }, st.mistakes[k])).filter((m) => get(m.ex)); }
  const due = (now) => mistakes().filter((m) => !m.done && m.due <= now);

  /* ───── Sessions: lists of {type, …} items ───── */
  const EX = (id, extra) => Object.assign({ type: 'ex', id }, extra);
  function conceptSession(id, opt) {
    const o = Object.assign({ listen: true, n: 8 }, opt), c = concept(id), s = status(id), items = [];
    // All phrasal-verb stages share one discovery, shown once.
    const seen = isPv(id) ? ['pv1', 'pv2', 'pv3'].some((k) => concept(k).found) : c.found;
    if (!seen && !(s.n && s.acc === 1)) items.push({ type: 'disc', c: id });
    if (isPv(id)) return items.concat(verbItems(VERBS.filter((v) => v.g === id), 4));
    let pool = S.ex.filter((e) => e.c === id && !e.read && (o.listen || e.t !== 'listen'));
    const right = (e) => (c.right[e.id] ? 1 : 0);
    // Struggling: start from recognition. Doing well: skip what is known, go to new and harder exercises.
    if (s.k === 'weak') pool = shuffle(pool).sort((a, b) => a.l - b.l || right(a) - right(b));
    else pool = shuffle(pool).sort((a, b) => right(a) - right(b) || (s.acc >= 0.8 && s.n >= 3 ? b.l - a.l : a.l - b.l));
    pool = pool.slice(0, o.n).sort((a, b) => a.l - b.l);
    for (let i = 1; i < pool.length; i++) if (pool[i].t === pool[i - 1].t) { const j = pool.findIndex((e, k) => k > i && e.t !== pool[i - 1].t && e.l <= pool[i].l + 1); if (j > 0) pool.splice(i, 0, pool.splice(j, 1)[0]); }
    return items.concat(pool.map((e) => EX(e.id)));
  }
  function verbItems(list, n) {
    const need = shuffle(list).sort((a, b) => (st.verbs[a.id] || 0) - (st.verbs[b.id] || 0)), four = [];
    need.forEach((v) => { if (four.length < n && !four.some((x) => clash(x, v))) four.push(v); });
    const ids = four.map((v) => v.id), later = shuffle(ids);
    return ids.map((i) => EX(`pv:${i}:${st.verbs[i] ? 'm' : 'c'}`)).concat(EX('pvm:' + ids.join('+')), later.map((i) => EX(`pv:${i}:g`)), shuffle(ids).slice(0, 2).map((i) => EX(`pv:${i}:t`)));
  }
  const essentials = () => VERBS.filter((v) => v.page);
  function diagSession() { return S.outline.map((o) => EX(o.diag[0], { diag: o.diag[1] })); }
  function reviewSession(keys) {
    const used = [];   // two mistakes never come back as the same question
    return keys.slice(0, 10).map((k) => { const m = st.mistakes[k], ex = get(m.ex); if (m.mis) ex.miss = ex.vids ? undefined : m.mis; const s = sibling(ex, used) || m.ex; if (!ex.vids) delete ex.miss; if (used.includes(s)) return null; used.push(s); return EX(s, { mk: k }); }).filter(Boolean);
  }
  function mixed(n, minLevel, listen) {
    const order = S.outline.map((o) => ({ id: o.id, s: status(o.id) })).sort((a, b) => a.s.pct - b.s.pct), out = [], used = new Set();
    for (let round = 0; out.length < n && round < 6; round++) order.forEach(({ id }) => {
      if (out.length >= n) return;
      let e;
      if (isPv(id)) { const v = shuffle(essentials().filter((x) => x.g === id && !used.has('pv' + x.id)))[0]; if (v) { used.add('pv' + v.id); e = `pv:${v.id}:${round % 2 ? 't' : 'g'}`; } }
      else { const x = shuffle(S.ex.filter((q) => q.c === id && !q.read && q.l >= minLevel && !used.has(q.id) && (listen || q.t !== 'listen')))[0]; if (x) { used.add(x.id); e = x.id; } }
      if (e) out.push(EX(e));
    });
    return shuffle(out);
  }
  const weakest = () => S.outline.map((o) => ({ o, s: status(o.id) })).filter((x) => x.s.k !== 'mastered').sort((a, b) => ({ weak: 0, learning: 1, new: 2 }[a.s.k] - { weak: 0, learning: 1, new: 2 }[b.s.k]) || a.s.pct - b.s.pct);
  function recommend(now) {
    if (!st.diag && !st.activity.length) return { go: 'diag', title: 'Find out what you already know', text: 'A short diagnostic: about 5 minutes, 10 to 20 questions.' };
    const d = due(now); if (d.length >= 3) return { go: 'review', title: `Repair ${d.length} mistakes`, text: 'They are ready to come back, in a new form.' };
    const w = weakest()[0];
    if (w) return { go: 'c:' + w.o.id, title: w.o.title, text: w.s.k === 'weak' ? 'This one is still unclear. Let us look at it another way.' : w.s.k === 'new' ? 'Something new to discover.' : 'Almost there: confirm it with new questions.' };
    return { go: 'boss', title: 'The final challenge', text: 'Everything is mastered. Show it.' };
  }

  /* ───── Achievements ───── */
  const learnt = () => (root.LEARN ? Object.values(root.LEARN.data.topics) : []);
  const ACH = [
    { id: 'first', n: 'First Discovery', d: 'Find a rule by yourself', ok: () => Object.values(st.concepts).some((c) => c.found) },
    { id: 'grammar', n: 'Grammar Explorer', d: 'Master the passive and “used to”', ok: () => ['passive', 'usedto'].every((c) => (concept(c).stages.mastery || {}).passed) },
    { id: 'vocab', n: 'Vocabulary Master', d: 'Use 30 phrasal verbs in a sentence', ok: () => Object.values(st.verbs).filter((l) => l >= 2).length >= 30 },
    { id: 'crusher', n: 'Error Crusher', d: 'Repair 10 mistakes', ok: () => st.fixed >= 10 },
    { id: 'perfect', n: 'Perfect Challenge', d: 'Finish a session of 8 or more without a mistake', ok: (c) => !!(c && c.perfect) },
    { id: 'thinker', n: 'Independent Thinker', d: 'Find 4 rules at the first try', ok: () => Object.values(st.concepts).filter((c) => c.alone).length >= 4 },
    { id: 'paper', n: 'Pen and Paper', d: 'Compare 5 paper tasks with their correction', ok: () => learnt().reduce((n, t) => n + (t.paper || 0), 0) >= 5 },
    { id: 'teacher', n: 'Clear Explanation', d: 'Explain 3 ideas in your own words', ok: () => learnt().filter((t) => t.fx).length >= 3 },
    { id: 'streak', n: 'Three-Day Flame', d: 'Learn three days in a row', ok: () => st.streak.best >= 3 },
    { id: 'boss', n: 'Exam Ready', d: 'Score 80 % or more in the final challenge', ok: () => st.boss.best >= 80 }
  ];
  function award(ctx, now) { return ACH.filter((a) => !st.ach[a.id] && a.ok(ctx)).map((a) => { st.ach[a.id] = now; return a; }); }

  function finish(kind, info, now) {
    const out = { streak: touchStreak(now), bonus: 0 };
    if (info.total) out.bonus += gain(info.right === info.total && info.total >= 8 ? 30 : 10, now);
    if (kind === 'diag') st.diag = now;
    if (kind === 'boss') { st.boss.n += 1; st.boss.best = Math.max(st.boss.best, Math.round((info.right / info.total) * 100)); }
    st.activity.unshift({ at: now, kind, c: info.c || '', right: info.right, total: info.total }); st.activity = st.activity.slice(0, 30);
    out.ach = award({ perfect: info.total >= 8 && info.right === info.total }, now);
    save(); return out;
  }
  function discovered(id, alone, now) {
    const c = concept(id), first = !c.found; c.found = now; if (alone) c.alone = true;
    const xp = first ? gain(alone ? 25 : 10, now) : 0; mirror(id); save(); return xp;
  }

  /* ───── Typed answers ───── */
  function norm(s) {
    return String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/\bcan't\b|\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not')
      .replace(/\bi'm\b/g, 'i am').replace(/[.,!?;:"“”]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function dist(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  function judge(ex, text) {
    const g = norm(text), answers = ex.a.map(norm);
    if (answers.includes(g)) return { ok: true, given: text };
    const hit = (ex.bad || []).find(([re]) => new RegExp(re).test(g));
    if (hit) return { ok: false, given: text, mis: hit[1] };
    if (ex.verb) { const o = VERBS.find((v) => v.v === g); if (o) return { ok: false, given: text, mis: o.v.split(' ')[0] === ex.a[0].split(' ')[0] ? 'pv-particle' : 'pv-meaning', other: o.v }; }
    // One wrong letter inside a word is a spelling slip, not a misunderstanding: ask to look again.
    if (answers.some((a) => { const x = a.split(' '), y = g.split(' '); if (x.length !== y.length) return false; const df = x.map((w, i) => [w, y[i]]).filter(([p, q]) => p !== q); if (df.length !== 1) return false; const [p, q] = df[0], [lo, sh] = p.length > q.length ? [p, q] : [q, p]; return p.length >= 5 && dist(p, q) === 1 && lo !== sh + 's' && lo !== sh + 'd'; })) return { slip: true, given: text };
    return { ok: false, given: text, mis: ex.tag };
  }

  root.EN = { KEY, load, save, fresh, get state() { return st; }, set state(v) { st = v; }, get blocked() { return blocked; }, concept, status, LABEL, get, sibling, record, mistakes, due, conceptSession, diagSession, reviewSession, mixed,
    verbItems, essentials, weakest, recommend, ACH, award, finish, discovered, norm, judge, shuffle, fillGap, streakNow, today, isPv, verbById, verbByName, clash, gain, STEPS };
  load();
})(typeof window !== 'undefined' ? window : globalThis);
