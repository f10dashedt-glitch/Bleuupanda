/* BleuPanda · what the saved progress says: what is due, what is weak, what was left open. Only reads.
   Used by the screens (app.js) and by the reminders (reminders.js). BP_INSIGHT(progress, registry, catalogue) */
(function (root) {
  'use strict';
  root.BP_INSIGHT = function (P, REG, CAT) {
    const COURSES = REG.lessons.filter((l) => l.kind === 'course' && CAT[l.id]), SCI = (id) => id !== 'english';
    const read = (id) => (P.read ? P.read(id) : null) || {};
    function due(id, at) {
      const s = read(id), now = at || Date.now(), n = (m) => Object.values(m || {}).filter((r) => r && typeof r.due === 'number' && r.due <= now && !r.done).length;
      return SCI(id) ? { cards: n(s.cards), recall: n(s.recall), total: n(s.cards) + n(s.recall) } : { mistakes: n(s.mistakes), total: n(s.mistakes) };
    }
    function weak(id) {
      const s = read(id), log = read('grand').log || [], by = {}, add = (c, ok, n) => { const x = by[c] || (by[c] = { n: 0, w: 0 }); x.n += n; x.w += n - ok; };
      if (SCI(id)) Object.keys(s.questions || {}).forEach((q) => { const m = /^([a-z]+\d+)-[uam]\d+$/.exec(q), r = s.questions[q]; if (m) add(m[1], r.firstCorrect, r.attempts); });
      else Object.keys(s.concepts || {}).forEach((c) => ((s.concepts[c] || {}).hist || []).slice(-12).forEach((h) => add(c, h.ok ? 1 : 0, 1)));
      (log[0] && log[0].miss || []).filter((m) => m[0] === id).forEach((m) => add(m[1], 0, 1));
      Object.values(read('nationaux').skills || {}).filter((k) => k && k.course === id).forEach((k) => add(k.c, k.n - k.w, k.n));   // mistakes diagnosed in Pro in Analyse
      return CAT[id].c.filter((c) => by[c.id] && by[c.id].w >= 2 && by[c.id].w / by[c.id].n > 0.3).map((c) => ({ id, c: c.id, n: by[c.id].n, w: by[c.id].w }));
    }
    const weakAll = () => COURSES.flatMap((l) => weak(l.id)).sort((a, b) => b.w / b.n - a.w / a.n || b.w - a.w);
    function openSession() {
      let best = null; COURSES.filter((l) => SCI(l.id)).forEach((l) => { const o = (read(l.id).session || {}).open || {}; Object.keys(o).forEach((c) => { const r = o[c]; if (r && !r.done && r.i > 0 && r.q && CAT[l.id].c.some((x) => x.id === c) && (!best || r.at > best.r.at)) best = { id: l.id, c, r }; }); });
      return best;
    }
    function state(id, c) { const s = read(id), k = (s.concepts || {})[c], o = ((s.session || {}).open || {})[c]; if (k && k.stages && k.stages.mastery && k.stages.mastery.passed) return 'done'; if (o && !o.done && o.i > 0) return 'open'; return k && (Object.values(k.viewed || {}).some(Boolean) || Object.values(k.stages || {}).some((x) => x && x.attempts) || (k.hist || []).length) ? 'seen' : 'new'; }
    return { COURSES, SCI, read, due, weak, weakAll, openSession, state };
  };
})(typeof window !== 'undefined' ? window : globalThis);
