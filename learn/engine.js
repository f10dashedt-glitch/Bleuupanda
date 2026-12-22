/* BleuPanda learning engine · student model, method selector, session planner, review schedule.
   Deterministic rules, no AI: every choice carries the reason that is shown to the student.

   A subject module provides:
     concepts()            → [id]              kind(id)   → a key of SEQ
     signals(id)           → { n, acc, right, transfer, repeated:[…], mastered, open }   (facts from checked answers)
     has(method, id, ctx)  → can it build this method for this concept now?
     build(step, ctx)      → items for the player     titles via title(id)                                            */
(function (root) {
  'use strict';
  const DAY = 86400000, GAP = [1, 3, 7, 16, 35], M = root.BP_METHODS;
  const CLASS = { new: 'Not started', not: 'Not understood yet', developing: 'Developing', reinforce: 'Needs reinforcement', mastered: 'Mastered' };

  /* What to do, by kind of knowledge and by what the student already shows. Order = order in the session. */
  const SEQ = {
    rule: { new: ['problem', 'discovery', 'practice', 'recall', 'explain', 'transfer'], not: ['recall', 'visual', 'practice', 'explain', 'transfer'], developing: ['recall', 'practice', 'explain', 'transfer'], reinforce: ['recall', 'practice', 'explain', 'transfer'], mastered: ['recall', 'transfer'] },
    words: { new: ['visual', 'practice', 'recall', 'compare'], not: ['visual', 'practice', 'compare', 'recall'], developing: ['recall', 'practice', 'compare'], reinforce: ['recall', 'compare', 'practice'], mastered: ['recall', 'transfer'] },
    situation: { new: ['problem', 'discovery', 'practice', 'recall', 'transfer'], not: ['visual', 'practice', 'recall', 'transfer'], developing: ['recall', 'practice', 'transfer'], reinforce: ['recall', 'practice', 'transfer'], mastered: ['recall', 'transfer'] },
    theme: { new: ['problem', 'discovery', 'practice', 'recall', 'construct', 'transfer'], not: ['visual', 'practice', 'recall', 'explain', 'transfer'], developing: ['recall', 'practice', 'construct', 'transfer'], reinforce: ['recall', 'practice', 'construct', 'transfer'], mastered: ['recall', 'construct', 'transfer'] },
    // Science kinds: ready for the future modules, see learn/README.md
    formula: { new: ['problem', 'discovery', 'derivation', 'recall', 'independent', 'transfer'], not: ['visual', 'derivation', 'practice', 'independent'], developing: ['recall', 'practice', 'independent', 'transfer'], reinforce: ['recall', 'practice', 'transfer'], mastered: ['recall', 'transfer'] },
    phenomenon: { new: ['predict', 'simulation', 'explain', 'derivation', 'independent', 'transfer'], not: ['visual', 'predict', 'simulation', 'explain', 'practice'], developing: ['recall', 'predict', 'simulation', 'independent', 'transfer'], reinforce: ['recall', 'practice', 'transfer'], mastered: ['recall', 'transfer'] }
  };
  /* When time is short, lower numbers stay. */
  const KEEP = { discovery: 1, recall: 2, practice: 2.5, visual: 2.2, predict: 1, simulation: 1.5, repair: 0, derivation: 2, transfer: 3, compare: 3.2, problem: 3.5, explain: 4, independent: 3, construct: 4.5, reading: 5, interleave: 3 };
  const GOALS = {
    new: { name: 'Learn something new', hint: 'topics you have not met yet' },
    review: { name: 'Review before I forget', hint: 'topics and mistakes that are due' },
    weak: { name: 'Fix a weak point', hint: 'where your answers show confusion' },
    hard: { name: 'Practise difficult exercises', hint: 'new situations and longer tasks' },
    exam: { name: 'Prepare for an exam', hint: 'recall, mixed questions, reading' },
    explore: { name: 'Explore out of curiosity', hint: 'problems and pictures, no pressure' }
  };

  function create(mod, key, storage) {
    const V = 1, blank = () => ({ v: V, topics: {}, causes: {}, sessions: 0, set: { min: 10, paper: false, goal: '' }, open: null });
    let d = blank();
    function load() {
      d = blank();
      try {
        const raw = JSON.parse(storage.getItem(key) || 'null');
        // A future version would be migrated here. Unknown or damaged fields fall back to their default.
        if (raw && raw.v === V) Object.keys(d).forEach((k) => { const a = d[k], b = raw[k]; if (b === undefined || b === null) return; if (k === 'open') { if (b && Array.isArray(b.queue) && b.queue.length && b.plan) d.open = b; } else if (typeof a === typeof b && !Array.isArray(b)) d[k] = typeof a === 'object' ? Object.assign(a, b) : b; });
      } catch (e) { d = blank(); }
      return d;
    }
    function save() { try { storage.setItem(key, JSON.stringify(d)); return true; } catch (e) { return false; } }
    const topic = (id) => { const t = d.topics[id] && typeof d.topics[id] === 'object' ? d.topics[id] : (d.topics[id] = {}); if (!Array.isArray(t.recall)) t.recall = []; if (!Array.isArray(t.conf)) t.conf = []; t.level = Number(t.level) || 0; t.due = Number(t.due) || 0; t.last = Number(t.last) || 0; t.paper = Number(t.paper) || 0; t.told = Number(t.told) || 0; return t; };
    const mean = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);

    /* ── Student model: checked answers decide, memory and time can lower the estimate, self-reports never raise it. ── */
    function model(id, now) {
      const s = mod.signals(id), t = topic(id), mem = mean(t.recall.slice(-3)), late = t.due && now > t.due;
      const blind = t.conf.slice(-6).filter((c) => c.sure && !c.ok).length;   // sure, but wrong
      let k = 'developing', why = 'Good start: a few more different questions are needed.';
      if (!s.n) { k = 'new'; why = 'No answers yet.'; }
      else if (s.n >= 2 && s.acc < 0.5) { k = 'not'; why = 'Less than half of your last answers were right.'; }
      else if (s.mastered && mem !== null && mem < 0.5) { k = 'reinforce'; why = 'Your answers are right, but recalling it from memory was hard.'; }
      else if (s.mastered && late) { k = 'reinforce'; why = 'You knew it. It is time to check that it is still there.'; }
      else if (s.mastered) { k = 'mastered'; why = 'Different questions right, also in a new situation.'; }
      else if (s.repeated.length) { k = 'reinforce'; why = 'The same confusion came back more than once.'; }
      else if (blind >= 2) { k = 'reinforce'; why = 'You were sure of some answers that were wrong.'; }
      else if (s.n >= 5 && s.acc < 0.75) { k = 'reinforce'; why = 'Several recent answers were wrong.'; }
      return { k, label: CLASS[k], why, n: s.n, acc: s.acc, transfer: s.transfer, open: s.open, repeated: s.repeated, recall: mem, last: t.last, due: t.due, late: !!late, paper: t.paper, told: t.told };
    }
    /* Evidence that is not a normal exercise answer */
    function observe(id, what, x) {
      const t = topic(id);
      if (what === 'recall') { t.recall.push(Math.max(0, Math.min(1, x))); t.recall = t.recall.slice(-6); }
      if (what === 'conf') { t.conf.push({ sure: !!x.sure, ok: !!x.ok }); t.conf = t.conf.slice(-8); }
      if (what === 'paper') t.paper += 1;
      if (what === 'told') t.told += 1;
      if (what === 'cause') d.causes[x] = (d.causes[x] || 0) + 1;
      save();
    }
    /* Review schedule: 1, 3, 7, 16, 35 days while it goes well, back to 1 day when it does not. */
    function reviewed(id, score, now) { const t = topic(id); if (score < 0.7) t.level = 0; else if (!t.last || now >= t.due - DAY / 2) t.level = Math.min(GAP.length, t.level + 1); t.last = now; t.due = now + GAP[Math.max(0, t.level - 1)] * DAY; save(); }

    /* ── Method selector ── */
    const REASON = {
      problem: () => 'a question before the rule', discovery: () => 'you have not found this rule yet', visual: (m) => (m.k === 'not' ? 'another way to see it, because answers are still wrong' : 'see how it works first'),
      recall: (m) => (m.late ? 'it is time to check your memory' : m.k === 'new' ? 'close the page and keep the idea' : 'before any explanation: what do you remember?'), practice: (m) => (m.k === 'mastered' ? 'keep it alive' : 'use it at once'), compare: () => 'these are easy to confuse',
      explain: (m) => (m.repeated.length ? 'explaining shows where the confusion is' : 'if you can explain it, you own it'), transfer: (m) => (m.transfer ? 'one more unfamiliar case' : 'you have not used it in a new situation yet'), interleave: () => 'choose the right rule yourself',
      independent: () => 'a complete answer, alone', repair: () => 'your own mistakes, in a new form', reading: () => 'meaning in a real text', construct: () => 'from one sentence to a paragraph', predict: () => 'commit before you look', simulation: () => 'change it and watch', derivation: () => 'find where it comes from'
    };
    function select(id, ctx) {
      const m = model(id, ctx.now), base = (SEQ[mod.kind(id)] || SEQ.rule)[m.k]; let seq = base.slice();
      if (ctx.goal === 'hard') seq = m.k === 'new' ? ['discovery', 'practice', 'transfer', 'independent'] : ['recall', 'transfer', 'independent'];
      if (ctx.goal === 'explore') seq = ['problem', 'visual', 'compare', 'explain'];
      if (ctx.goal === 'exam') seq = m.k === 'new' || m.k === 'not' ? ['discovery', 'practice', 'recall'] : ['recall', 'transfer'];
      if (ctx.paper && !seq.includes('independent') && ctx.goal !== 'explore' && m.k !== 'not') seq.push('independent');
      seq = seq.filter((x) => mod.has(x, id, ctx));
      if (!seq.length) seq = ['practice', 'recall', 'visual'].filter((x) => mod.has(x, id, ctx));
      return seq.map((x) => ({ method: x, c: id, min: M[x].min, why: REASON[x](m) }));
    }

    /* ── Which topics fit the goal ── */
    function pick(goal, now) {
      const all = mod.concepts().map((id) => ({ id, m: model(id, now) })), rank = { not: 0, reinforce: 1, developing: 2, new: 3, mastered: 4 };
      const by = (f) => all.slice().sort((a, b) => f(a) - f(b)).map((x) => x.id);
      if (goal === 'new') return by((x) => ({ new: 0, not: 1, developing: 2, reinforce: 3, mastered: 4 }[x.m.k]));
      if (goal === 'review') { const l = all.filter((x) => x.m.last).sort((a, b) => a.m.due - b.m.due).map((x) => x.id); return l.length ? l : by((x) => rank[x.m.k]); }
      if (goal === 'hard') return by((x) => ({ mastered: 0, reinforce: 1, developing: 1, not: 3, new: 4 }[x.m.k]) - (x.m.transfer ? 0 : 0.5));
      if (goal === 'explore') { const day = Math.floor(now / DAY); return mod.concepts().map((id, i, a) => a[(i + day) % a.length]); }
      return by((x) => rank[x.m.k] + (x.m.k === 'new' ? 0 : x.m.acc * 0.9));
    }

    /* ── Session planner ── */
    function plan(o) {
      const ctx = { goal: GOALS[o.goal] ? o.goal : 'weak', minutes: [5, 10, 20, 30].includes(o.minutes) ? o.minutes : 10, paper: !!o.paper, now: o.now, used: [] };
      const ids = o.concept ? [o.concept] : pick(ctx.goal, ctx.now).slice(0, ctx.goal === 'explore' ? Math.ceil(ctx.minutes / 6) : ctx.minutes <= 10 ? 1 : ctx.minutes === 20 ? 2 : 3), out = []; let left = ctx.minutes + 0.5;
      const add = (s, rank) => { if (s.min > left) return false; left -= s.min; out.push(Object.assign({ rank }, s)); return true; };
      const whole = (method, rank) => mod.has(method, null, ctx) && add({ method, c: null, min: M[method].min, why: REASON[method]({ repeated: [] }) }, rank);
      if (!o.concept && ctx.goal === 'review') whole('repair', 0);
      if (!o.concept && ctx.goal === 'exam' && ctx.minutes >= 20) whole('reading', 900);
      const cand = []; ids.forEach((id, i) => select(id, ctx).forEach((s, j) => cand.push({ s, rank: 10 + i * 100 + j, keep: KEEP[s.method] + i * 1.5 })));
      const mix = !o.concept && ctx.minutes >= 10 && ctx.goal !== 'new' && ctx.goal !== 'explore'; if (mix) left -= M.interleave.min;
      cand.sort((a, b) => a.keep - b.keep).forEach((x) => add(x.s, x.rank));
      if (mix) { left += M.interleave.min; whole('interleave', 800); }
      // Time left: more practice on the same topics, never a third identical block.
      for (let r = 0; r < 2; r++) ids.forEach((id, i) => { if (left >= M.practice.min && ctx.goal !== 'explore' && mod.has('practice', id, ctx)) add({ method: 'practice', c: id, min: M.practice.min, why: 'you have time: another set, a little harder' }, 10 + i * 100 + 50 + r); });
      if (left >= 3 && ctx.goal !== 'explore' && ctx.goal !== 'new' && !out.some((s) => s.method === 'interleave')) whole('interleave', 800);
      out.sort((a, b) => a.rank - b.rank);
      const note = ctx.goal === 'review' && !o.concept && !mod.concepts().some((id) => topic(id).last || mod.signals(id).n) ? 'There is nothing to review yet, so this session teaches first.' : '';
      return { note, goal: ctx.goal, minutes: ctx.minutes, paper: ctx.paper, concept: o.concept || '', steps: out.map(({ rank, ...s }) => s), total: Math.round(out.reduce((n, s) => n + s.min, 0)) };
    }
    /* Steps → player items. `used` stops the same question from appearing twice in one session. */
    function items(p, now) { const ctx = { goal: p.goal, minutes: p.minutes, paper: p.paper, now, used: [], touched: [...new Set(p.steps.map((s) => s.c).filter(Boolean))] }; return p.steps.flatMap((s) => mod.build(s, ctx).map((x, i) => { if (x.id) ctx.used.push(x.id); return Object.assign({ m: s.method, why: i ? '' : s.why }, x); })); }

    load();
    return { get data() { return d; }, load, save, topic, model, observe, reviewed, select, pick, plan, items, dueTopics: (now) => mod.concepts().filter((id) => { const t = topic(id); return t.last && t.due <= now; }) };
  }
  root.BP_ENGINE = { create, SEQ, GOALS, CLASS, GAP };
})(typeof window !== 'undefined' ? window : globalThis);
