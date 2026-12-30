/* BleuPanda · Pro in Analyse · timed revision (90 minutes by default). Everything is decided on the device, from the student's records.

   machine(): the session, without screen (nationaux/verify-revision.js plays it with simulated students).
   create():  the screens. Questions, mistakes, reminders and corrections come from data/<exercise>.json and data/commun.json; relations, traps and
   justifications from data/revision.json. Judging is the engine's (engine.js).

   diag (one short question per concept not known yet) → plan → work (weak concept: reminder, small question, then only the useful steps of a national
   question) → mix (national questions, concept not announced) → recall (relations from memory) → end (Flash Final).
   The next activity is chosen when the previous one ends, from the minutes really left: nothing is timed out, nothing is forced. */
(function (root) {
  'use strict';
  const MIN = 60000, CARD = 3, N = () => root.BP_NATIONAL;
  const parts = (st) => [st].concat(st.why || []).reduce((l, s) => l.concat(s.err || [], (s.o || s.lines || []).map((o) => o.err || []).flat(), (s.traps || []).map((k) => k[1] || [])), []);
  const keysOf = (ex, st) => [...new Set(parts(st).filter((e) => ex.errors[e]).map((e) => ex.errors[e].skill))];
  const minutes = (n) => Math.min(180, Math.max(15, Math.round(Number(n)) || 90));
  /* 90 → 10, 50, 20, 10 */
  function split(total) { const diag = Math.max(2, Math.round(total / 9)), mix = Math.round(total * 2 / 9), recall = Math.max(2, Math.round(total / 9)); return { diag, work: total - diag - mix - recall, mix, recall }; }

  function machine(cfg, exs) {
    const K = Object.keys(cfg.skills), qs = [], all = { skills: exs[0].skills, errors: Object.assign({}, ...exs.map((x) => x.errors)) }, top = Math.max(...K.map((k) => cfg.bank[k] || 0));
    exs.forEach((ex) => ex.questions.forEach((q) => qs.push({ id: q.id, ex, q, more: cfg.questions[q.id], keys: q.stages.map((s) => keysOf(ex, s)), main: q.stages.map((s) => N().skillOf(ex, q, s)), min: Math.max(3, q.points * 12), courses: [...new Set(q.stages.map((s) => all.skills[N().skillOf(ex, q, s)].course))] })));   // 4 h for 20 points: 12 minutes a point
    const find = (id) => qs.find((x) => x.id === id), linked = {}; K.forEach((k) => { const s = new Set(); qs.forEach((x) => x.keys.forEach((l) => { if (l.includes(k)) l.forEach((j) => s.add(j)); })); linked[k] = Math.max(0, s.size - 1); });
    const maxLink = Math.max(1, ...K.map((k) => linked[k]));
    const score = (S, k) => 0.4 * (cfg.bank[k] || 0) / top + 0.4 * Math.min(S.sk[k].r, 3) / 3 + 0.2 * linked[k] / maxLink;

    /* What the records already say. A lesson record shared by several concepts proves nothing on its own: the concept is then tested, first. */
    function known(st) {
      const out = {}, idOf = (s) => `${s.course}.${s.c}`, count = {}; Object.values(all.skills).forEach((s) => { count[idOf(s)] = (count[idOf(s)] || 0) + 1; });
      const past = Object.keys(st.rev || {}).sort((a, b) => b - a).map((k) => st.rev[k])[0], rec = Object.values(st.questions || {});
      K.forEach((k) => {
        const id = idOf(all.skills[k]), m = (st.skills || {})[id], miss = rec.filter((r) => r && r.miss === k && r.last !== 'solo').length, own = count[id] === 1; let s = 'todo';
        if (miss || (past && past.sk && past.sk[k] === 'later') || (own && m && m.w && m.w / m.n >= 0.34)) s = 'weak'; else if (own && m && m.n >= 3 && !m.w) s = 'known';
        out[k] = { s, r: miss + (m ? Math.min(m.w, 3) : 0), src: s === 'weak' ? 'rec' : '' };
      });
      return out;
    }
    const pending = (S) => K.filter((k) => S.sk[k].s === 'weak').sort((a, b) => score(S, b) - score(S, a) || K.indexOf(a) - K.indexOf(b));
    /* A weak concept comes after the weak ones it needs */
    const queue = (S) => { const weak = pending(S), order = [], add = (k) => { if (order.includes(k)) return; ((cfg.pre || {})[k] || []).filter((p) => weak.includes(p)).forEach(add); order.push(k); }; weak.forEach(add); return order; };
    const left = (S, now) => (S.total * MIN - ((S.pauseAt || now) - S.t0 - S.paused)) / MIN;

    /* Lessons chosen by the student: a question is used only if every step belongs to one of them */
    const open = (courses) => qs.filter((x) => !courses || x.courses.every((c) => courses.includes(c)));
    function begin(total, st, now, courses) {
      const past = Object.keys(st.rev || {}).sort((a, b) => b - a).slice(0, 2).flatMap((k) => st.rev[k].qs || []);
      const S = { v: 2, courses: courses || null, old: past, met: {}, total: minutes(total), t0: now, paused: 0, pauseAt: 0, sk: known(st), mini: {}, done: {}, left: {}, pace: 1, qs: [], errs: [], units: 0, solo: qs.filter((x) => ((st.questions || {})[x.id] || {}).solo).map((x) => x.id), seed: 1 + now % 9973 };
      const pool = open(S.courses); K.forEach((k) => { if (!pool.some((x) => x.keys.some((l) => l.includes(k))) || (courses && !courses.includes(all.skills[k].course))) S.sk[k].s = 'out'; });
      S.part = split(S.total); S.list = K.filter((k) => S.sk[k].s === 'todo').sort((a, b) => score(S, b) - score(S, a)).slice(0, Math.max(2, Math.floor(S.part.diag * 60 / 45))); S.i = 0;
      S.phase = S.list.length ? 'diag' : 'plan'; return S;
    }
    /* Short questions of a concept, each used once. `free` leaves out those that speak about the exercise. */
    function minis(S, k, e, free) {
      const s = all.skills[k], ex = S.u ? find(S.u.q || qs[0].id).ex : all, l = [], shared = cfg.shared || {};
      if (e && ex.errors[e].skill === k) l.push('e:' + e); l.unshift('s:' + k);
      Object.keys(ex.errors).forEach((x) => { if (ex.errors[x].skill === k && x !== e && shared[x]) l.push('e:' + x); });
      return s ? l.filter((id) => !S.mini[id] && !(free && id[0] === 'e' && !shared[id.slice(2)])) : [];
    }
    function mini(id, ex) {
      const x = id.slice(2); ex = ex || all; if (id[0] === 'e') { const d = ex.errors[x].diag; return { q: d.q, type: 'choix', o: d.o.map((o) => ({ t: o.t, ok: o.ok, err: x })), sol: d.o.find((o) => o.ok).t }; }
      const f = ex.skills[x].fix; return f.v !== undefined ? { q: f.q, type: 'valeur', v: f.v, tol: f.tol, traps: (f.traps || []).map((k) => [k[0], '', k[1]]), sol: f.sol } : { q: f.q, type: 'choix', o: f.o, sol: f.sol };
    }
    const firstMini = (k) => { const e = cfg.skills[k].d; return e ? 'e:' + e : 's:' + k; };

    /* Only the steps not done yet; for a weak concept, only those that use it, or that use another weak one */
    const todo = (S, x) => (S.left[x.id] || (S.courses && !x.courses.every((c) => S.courses.includes(c))) ? [] : x.keys).map((_, i) => i).filter((i) => !S.done[`${x.id}:${i}`]);
    const cost = (S, x, st) => (Math.max(2, x.min * st.length / x.keys.length) + 0.8 * st.length + 1 + 1.5 * st.filter((i) => S.sk[x.main[i]].s === 'weak').length) * S.pace, card = (S) => CARD * S.pace;   // paper, then the steps, a repair where the concept is weak, and the correction
    /* The student's own speed, measured on what has just been done: the choices that follow use it */
    const learnPace = (S, est, real) => { if (est > 0) S.pace = Math.min(2, Math.max(0.6, S.pace * 0.5 + 0.5 * Math.min(2.5, Math.max(0.4, real / est)))); };
    function apply(S, k) {
      const weak = pending(S);
      return qs.map((x) => { const free = todo(S, x), hit = free.filter((i) => x.keys[i].includes(k)); if (!hit.length) return null; const st = free.filter((i) => hit.includes(i) || weak.includes(x.main[i]));
        const others = new Set(st.map((i) => x.main[i]).filter((j) => j !== k && weak.includes(j))).size, spoil = ((x.more || {}).needs || []).filter((n) => !S.qs.includes(n)).length;
        return { q: x.id, st, min: cost(S, x, st), v: (hit.some((i) => x.main[i] === k) ? 3 : 0) + others + x.q.points - Math.min(2, spoil) * 0.5 - (S.solo.includes(x.id) ? 1 : 0) - (S.old.includes(x.id) ? 1 : 0) }; }).filter(Boolean).sort((a, b) => b.v - a.v);
    }
    const unit = (S, o) => { S.units += 1; S.u = Object.assign({ k: '', q: '', st: [], i: 0, tries: 0, why: false, shown: [], idea: false }, o); if (S.u.q && !S.qs.includes(S.u.q)) S.qs.push(S.u.q); S.seed += 7; };

    /* Mixed part: one long question must not take a whole short session; come back to today's mistakes, meet concepts not seen yet, not twice the same kind of question */
    function worth(S, x, st, past) {
      const m = [...new Set(st.map((i) => x.main[i]))], share = (f) => m.filter(f).length / Math.max(1, m.length);
      return x.q.points + 1.5 * share((k) => past.has(k)) + share((k) => S.sk[k].s === 'todo') + share((k) => !S.met[k]) + m.reduce((a, k) => a + (cfg.bank[k] || 0) / top, 0) / Math.max(1, m.length) - (S.solo.includes(x.id) ? 3 : 0) - (S.old.includes(x.id) ? 1.5 : 0) - Math.min(2, ((x.more || {}).needs || []).filter((n) => !S.qs.includes(n)).length) * 0.4;
    }
    function next(S, now) {
      const L = left(S, now), was = S.u; if (was && was.est && was.step === 'corr' && !was.lost) learnPace(S, was.est, was.from - L); S.u = null;
      if (S.phase === 'work') {
        const room = L - S.part.recall - S.part.mix / 2, order = queue(S);                                   // many weak points may use half of the mixed part
        for (const k of order) { const a = apply(S, k).find((c) => c.min + card(S) <= room); if (a) return unit(S, { k, q: a.q, st: a.st, est: (a.min + card(S)) / S.pace, from: L, step: 'mini', mini: minis(S, k, null, true)[0] || '' }); }
        const k = order.find((x) => !S.sk[x].seen); if (k && room >= card(S)) { S.sk[k].seen = true; return unit(S, { k, step: 'mini', mini: minis(S, k, null, true)[0] || '' }); }
        S.phase = 'mix';
      }
      if (S.phase === 'mix') {
        const room = L - S.part.recall, past = new Set(S.errs.map((e) => e.k)), given = new Set(S.qs.flatMap((id) => (find(id).more || {}).needs || []));
        const l = qs.map((x) => { const st = todo(S, x), m = cost(S, x, st); return { x, st, m, v: worth(S, x, st, past) - (given.has(x.id) ? 1 : 0) - Math.max(0, m / Math.max(1, room) - 0.5) };  }).filter((c) => c.st.length && c.m <= room).sort((a, b) => b.v - a.v);
        if (l.length) return unit(S, { q: l[0].x.id, st: l[0].st, est: l[0].m / S.pace, from: L, step: 'paper' });
        return cards(S, L);
      }
      S.phase = 'end'; return undefined;
    }
    /* From memory: what was weak or repaired today comes first */
    function cards(S, L) {
      S.phase = 'recall'; const seen = K.filter((k) => ['weak', 'ok', 'later'].includes(S.sk[k].s)), met = K.filter((k) => !seen.includes(k) && S.sk[k].s !== 'out').sort((a, b) => (S.met[b] ? 1 : 0) - (S.met[a] ? 1 : 0) || score(S, b) - score(S, a));
        S.list = seen.concat(met).slice(0, Math.max(4, Math.floor(Math.min(S.part.recall, Math.max(2, L)) / 0.6 / S.pace))); S.i = 0; S.flip = false;
    }

    const now0 = (S) => { const u = S.u, x = u.q && find(u.q), st = x && x.q.stages[u.st[u.i]]; return { x, st, cur: st && (u.why ? st.why : st) }; };
    const mistake = (S, k, e, q) => { S.sk[k] = S.sk[k] || { s: 'known', r: 0 }; S.sk[k].r += 1; S.errs.push({ k, e, q, ok: false }); };

    /* One step is over: right, or shown */
    function pass(S, shown) {
      const u = S.u, { x } = now0(S), i = u.st[u.i], key = x.main[i], hit = u.bad || [];
      if (shown) u.shown.push(...new Set(hit.concat(key))); else S.errs.forEach((e) => { if (e.q === u.q && hit.includes(e.k)) e.ok = true; });
      S.done[`${x.id}:${i}`] = shown ? 2 : 1; S.met[key] = 1; hit.concat(key).forEach((k) => { if (S.sk[k] && !shown && S.sk[k].s !== 'later' && (hit.length || S.sk[k].s === 'weak')) S.sk[k].s = 'ok'; if (S.sk[k] && !shown && S.sk[k].s === 'todo') S.sk[k].s = 'known'; if (S.sk[k] && shown && (hit.includes(k) || S.sk[k].s === 'weak')) S.sk[k].s = 'later'; });
      u.tries = 0; u.bad = []; u.why = false; u.fb = null; if (u.i < u.st.length - 1) { u.i += 1; u.step = 'stage'; } else u.step = 'corr';
    }
    function close(S) {
      const u = S.u; if (!u || !u.k || !S.sk[u.k]) return; const s = S.sk[u.k], n = S.errs.filter((e) => e.k === u.k).length;
      if (!u.q || u.shown.includes(u.k) || n >= 3) s.s = 'later'; else if (s.s === 'weak') s.s = u.step === 'corr' ? 'ok' : 'later';
    }

    /* v: the answer (index, indexes, order or text). mark(k, bad): the lesson record of Pro in Analyse. Returns 'bad' for a number that cannot be read. */
    function act(S, name, v, now, mark) {
      mark = mark || (() => {}); const u = S.u, J = (st, a) => N().judge(st.v !== undefined ? Object.assign({ type: 'valeur' }, st) : st, a);
      if (name === 'pause') { if (!S.pauseAt) S.pauseAt = now; return ''; }
      if (name === 'resume') { if (S.pauseAt) { S.paused += now - S.pauseAt; S.pauseAt = 0; } return ''; }
      if (name === 'finish') { close(S); S.u = null; S.phase = 'end'; return ''; }
      if (name === 'phase') { if (S.phase === 'diag') S.phase = 'plan'; else if (S.phase === 'recall') S.phase = 'end'; else { close(S); S.phase = S.phase === 'plan' ? 'work' : S.phase === 'work' ? 'mix' : 'recall'; S.u = null; if (S.phase === 'recall') cards(S, left(S, now)); else next(S, now); } return ''; }
      if (S.phase === 'diag') {
        const k = S.list[S.i], id = firstMini(k), m = mini(id), j = name === 'dk' ? { r: 'ko' } : J(m, v); if (j.r === 'bad') return 'bad'; S.mini[id] = 1;
        if (j.r === 'ok') S.sk[k].s = 'known'; else { S.sk[k].s = 'weak'; S.sk[k].r += 1; S.sk[k].src = name === 'dk' ? 'dk' : 'diag'; if (id[0] === 'e' && name !== 'dk') S.errs.push({ k, e: id.slice(2), q: '', ok: false }); }
        mark(k, j.r !== 'ok'); S.i += 1; if (S.i >= S.list.length) { S.phase = 'plan'; learnPace(S, S.list.length * 0.75, S.total - left(S, now)); } return '';
      }
      if (S.phase === 'plan') { S.phase = 'work'; next(S, now); return ''; }
      if (S.phase === 'recall') {
        if (name === 'flip') { S.flip = true; return ''; } const k = S.list[S.i]; if (name === 'forgot') { S.sk[k].s = 'later'; S.sk[k].r += 1; } S.flip = false; S.i += 1; if (S.i >= S.list.length) S.phase = 'end'; return '';
      }
      if (!u) return '';
      if (name === 'idea') { u.idea = true; return ''; }
      if (name === 'skip') { if (u.q && u.step !== 'mini') S.left[u.q] = 1; close(S); next(S, now); return ''; }
      if (name === 'mini') { const m = mini(u.mini, u.q ? find(u.q).ex : all), j = J(m, v), k = u.step === 'fix' ? u.fk : u.k; if (j.r === 'bad') return 'bad'; S.mini[u.mini] = 1; if (j.r !== 'ok' && S.sk[k]) S.sk[k].r += 1; if (j.r === 'ok') S.errs.forEach((e) => { if (e.k === k && !e.q) e.ok = true; }); mark(k, j.r !== 'ok'); u.fb = { ok: j.r === 'ok', why: j.why || '', sol: m.sol }; return ''; }
      if (name === 'cont') {
        if (u.step === 'mini') { u.fb = null; if (!u.q) { close(S); next(S, now); } else u.step = 'paper'; }
        else if (u.step === 'fix') { u.fb = null; u.step = 'stage'; S.seed += 5; } else if (u.step === 'good') pass(S, false); else if (u.step === 'show') pass(S, true); else if (u.step === 'corr') { close(S); next(S, now); } return '';
      }
      if (name === 'wrote') { u.step = 'stage'; return ''; }
      if (name === 'show') { u.step = 'show'; u.fb = null; mark(u.fk, true); return ''; }
      if (name === 'check') {
        const { x, st, cur } = now0(S), j = J(cur, v); if (j.r === 'bad') return 'bad';
        if (j.r === 'ok') { if (st.why && !u.why) { u.why = true; S.seed += 3; return ''; } if (!u.tries) mark(x.main[u.st[u.i]], false); u.step = 'good'; return ''; }
        const e = x.ex.errors[j.err], k = e.skill; u.tries += 1; u.lost = u.tries > 1; u.bad = (u.bad || []).concat(k); u.fe = j.err; u.fk = k; u.fw = j.why || ''; mistake(S, k, j.err, u.q); mark(k, true); S.seed += 11;
        if (u.tries >= 3) { u.step = 'show'; return ''; } u.step = 'fix'; u.fb = null; u.mini = minis(S, k, j.err)[0] || ''; return '';
      }
      return '';
    }
    /* What stays after the session: small, never changed afterwards */
    const summary = (S, now) => { const sk = {}; K.forEach((k) => { sk[k] = S.sk[k].s === 'weak' ? 'later' : S.sk[k].s; }); return { at: now, courses: S.courses, total: S.total, used: Math.max(1, Math.round(S.total - left(S, now))), sk, errs: S.errs.map((e) => ({ k: e.k, e: e.e, q: e.q, ok: e.ok })), qs: S.qs.slice() }; };
    /* The same shape as a record of engine.js, for BP_AI.context: the help allowed depends on the real step */
    const record = (S) => { const u = S.u; if (!u || !u.q) return null; return { p: u.step === 'corr' ? 'corr' : ['mini', 'paper'].includes(u.step) ? 'think' : 'stage', i: u.st[u.i], err: u.tries, why: u.why, fix: u.step === 'fix' ? { e: u.fe, s: u.fk } : null }; };
    return { K, qs, all, open, find, begin, act, left, pending, queue, score, known, summary, record, mini, firstMini, at: now0, linked, minis };
  }

  const UI = {
    fr: { h: 'Révision {n} minutes', tag: 'Dernière ligne droite', entry: 'Il te reste peu de temps avant le contrôle ? On va droit à ce qui te manque.', p: 'Un diagnostic rapide, puis seulement ce qui te manque : un rappel court, une petite question, et la partie utile d’une question du national.', go: 'Commencer', resume: 'Reprendre la révision', drop: 'Abandonner et recommencer', flash: 'Dernière feuille Flash Final', time: 'Temps dont tu disposes', other: 'Autre durée (15 à 180 min)', min: '{n} min',
      diag: 'Diagnostic', work: 'Points faibles', mix: 'Questions mélangées', recall: 'De mémoire', plan: 'Ton plan', end: 'Flash Final', scope: '{t} questions des nationaux 2008 à 2011, {n} concepts. Choisis les leçons que tu as faites : on ne te posera rien d’autre.', les: 'Leçons à réviser', avail: '{n} questions possibles', few: 'Ajoute une leçon : presque toutes nos questions en mélangent plusieurs.', c_f: 'Continuité et dérivabilité', c_l: 'Logarithme et exponentielle', c_s: 'Suites', rec: 'Déjà repéré dans Pro in Analyse', none: 'Rien d’enregistré pour l’instant : le diagnostic va chercher.', bank: '{n} de nos {t} questions utilisent ce concept',
      left: 'Temps restant', over: 'Temps écoulé', overp: 'Tu peux finir cette question ou passer à la feuille finale.', pause: 'Pause', paused: 'En pause. Le temps ne compte plus.', cont: 'Continuer', track: 'Suivi', t_ok: 'Concepts revus', t_err: 'Erreurs corrigées', t_later: 'À revoir plus tard', t_un: 'Pas testé, faute de temps', nothing: 'Rien pour l’instant', suggest: '{n} min conseillées', skipphase: 'Passer à la partie suivante', skip: 'Passer', tofinal: 'Aller à la feuille finale',
      dq: 'Question {i} sur {n}', dk: 'Je ne sais pas', check: 'Vérifier', pick: 'Choisis une réponse.', bad: 'Je ne sais pas lire ce nombre. Exemple : 2/3', num: 'Ta réponse', numh: 'Tu peux écrire 2/3, √2 ou 1,26.', planp: 'On commence par le plus utile : tes erreurs, le nombre de nos questions qui utilisent le concept, et ses liens avec les autres. Un prérequis fragile passe avant.', all: 'Aucun point faible trouvé. On passe directement aux questions du national.', s_rec: 'Déjà noté', s_diag: 'Vu au diagnostic', s_dk: 'Tu ne savais pas', start: 'C’est parti',
      must: 'À savoir', cond: 'Conditions', small: 'Petite question', ok: 'Exact.', ko: 'Pas encore.', toq: 'Appliquer sur le national', next: 'Continuer', part: 'Seulement la partie utile : {i} étape(s) sur {n}', about: 'environ {n} min sur ta feuille', pts: '{n} pt', think: 'À ta feuille', thinkp: 'Lis l’énoncé et écris ta réponse. Continue dès que tu es prêt.', thinkpart: 'Travaille seulement cette partie :', wrote: 'C’est écrit', idea: 'Voir l’idée clé', ctx: 'Données de l’exercice', given: 'Résultats admis', set: 'Déjà établi', stem: 'Énoncé', why: 'Et la raison ?',
      cause: 'Cause la plus probable', remind: 'Rappel', back: 'Revenir à la question', deep: 'Explication plus détaillée', lesson: 'Ouvrir la leçon', show: 'Voir la réponse et avancer', shown: 'La réponse', shownp: 'On avance. Ce concept est noté « à revoir plus tard ».', prio: 'Priorités', p_c: 'Concept testé', p_i: 'Idée clé', p_t: 'Piège', p_j: 'À justifier sur la copie', corr: 'Correction courte', corrp: 'Compare avec ta feuille.',
      rq: 'Écris la relation de mémoire', rp: 'Écris-la sur ta feuille, puis vérifie.', flip: 'Vérifier', knew: 'Je savais', forgot: 'À revoir', f_p: 'Relis cette feuille juste avant le contrôle. Tu la retrouves ici à tout moment.', f_rel: 'Relations', f_hyp: 'Conditions des théorèmes', f_idea: 'Idées qui reviennent', f_err: 'Mes erreurs', f_model: 'Phrases pour justifier', f_none: 'Aucune erreur pendant cette révision.', in: 'Vu dans', you: 'à toi', fixed: 'corrigée', open: 'à revoir', print: 'Imprimer', again: 'Nouvelle révision', home: 'Pro in Analyse', sum: '{u} min sur {t} · {q} question(s) du national', more: 'Il te reste {n} min : continue avec un autre exercice de Pro in Analyse, ou relis cette feuille.', noflash: 'Pas encore de feuille. Elle se crée à la fin d’une révision.', fr: '' },
    en: { h: '{n}-minute revision', tag: 'Final stretch', entry: 'Not much time before the test? Go straight to what you are missing.', p: 'A quick diagnosis, then only what you are missing: a short reminder, a small question, and the useful part of a national exam question.', go: 'Start', resume: 'Resume the revision', drop: 'Drop it and start again', flash: 'Last Flash Final sheet', time: 'Time you have', other: 'Another length (15 to 180 min)', min: '{n} min',
      diag: 'Diagnosis', work: 'Weak points', mix: 'Mixed questions', recall: 'From memory', plan: 'Your plan', end: 'Flash Final', scope: '{t} questions from the 2008 to 2011 national exams, {n} concepts. Choose the lessons you have done: nothing else will be asked.', les: 'Lessons to review', avail: '{n} questions possible', few: 'Add a lesson: almost all our questions mix several.', c_f: 'Continuity and derivatives', c_l: 'Logarithm and exponential', c_s: 'Sequences', rec: 'Already noticed in Pro in Analyse', none: 'Nothing recorded yet: the diagnosis will look for it.', bank: '{n} of our {t} questions use this concept',
      left: 'Time left', over: 'Time is up', overp: 'You can finish this question or go to the final sheet.', pause: 'Pause', paused: 'Paused. The clock is stopped.', cont: 'Continue', track: 'Progress', t_ok: 'Concepts reviewed', t_err: 'Mistakes corrected', t_later: 'To review later', t_un: 'Not tested, no time', nothing: 'Nothing yet', suggest: '{n} min suggested', skipphase: 'Go to the next part', skip: 'Skip', tofinal: 'Go to the final sheet',
      dq: 'Question {i} of {n}', dk: 'I don’t know', check: 'Check', pick: 'Choose an answer.', bad: 'I cannot read this number. Example: 2/3', num: 'Your answer', numh: 'You can write 2/3, √2 or 1.26.', planp: 'Most useful first: your mistakes, how many of our questions use the concept, and its links with the others. A weak prerequisite goes first.', all: 'No weak point found. Straight to national exam questions.', s_rec: 'Already recorded', s_diag: 'Seen in the diagnosis', s_dk: 'You did not know', start: 'Let’s go',
      must: 'To know', cond: 'Conditions', small: 'Small question', ok: 'Correct.', ko: 'Not yet.', toq: 'Apply it to the national exam', next: 'Continue', part: 'Only the useful part: {i} step(s) of {n}', about: 'about {n} min on paper', pts: '{n} pt', think: 'On your paper', thinkp: 'Read the question and write your answer. Continue as soon as you are ready.', thinkpart: 'Work on this part only:', wrote: 'It is written', idea: 'See the key idea', ctx: 'Given in the exercise', given: 'Results you may use', set: 'Already established', stem: 'Question', why: 'And the reason?',
      cause: 'Most likely cause', remind: 'Reminder', back: 'Back to the question', deep: 'More detailed explanation', lesson: 'Open the lesson', show: 'See the answer and move on', shown: 'The answer', shownp: 'We move on. This concept is noted “to review later”.', prio: 'Priorities', p_c: 'Concept tested', p_i: 'Key idea', p_t: 'Trap', p_j: 'To justify on paper', corr: 'Short correction', corrp: 'Compare with your paper.',
      rq: 'Write the relation from memory', rp: 'Write it on your paper, then check.', flip: 'Check', knew: 'I knew it', forgot: 'To review', f_p: 'Read this sheet again just before the test. You can find it here at any time.', f_rel: 'Relations', f_hyp: 'Conditions of the theorems', f_idea: 'Ideas that come back', f_err: 'My mistakes', f_model: 'Sentences to justify', f_none: 'No mistake during this revision.', in: 'Seen in', you: 'for you', fixed: 'corrected', open: 'to review', print: 'Print', again: 'New revision', home: 'Pro in Analyse', sum: '{u} min of {t} · {q} national question(s)', more: 'You have {n} min left: go on with another exercise of Pro in Analyse, or read this sheet again.', noflash: 'No sheet yet. It is made at the end of a revision.', fr: 'The mathematics stays in French, as in class.' },
    ar: { h: 'مراجعة {n} دقيقة', tag: 'الأمتار الأخيرة', entry: 'بقي وقت قليل قبل الفرض؟ نمر مباشرة إلى ما ينقصك.', p: 'تشخيص سريع، ثم ما ينقصك فقط: تذكير قصير، سؤال صغير، والجزء المفيد من سؤال وطني.', go: 'ابدأ', resume: 'تابع المراجعة', drop: 'اتركها وابدأ من جديد', flash: 'آخر ورقة Flash Final', time: 'الوقت المتوفر لديك', other: 'مدة أخرى (من 15 إلى 180 دقيقة)', min: '{n} د',
      diag: 'التشخيص', work: 'نقاط الضعف', mix: 'أسئلة مختلطة', recall: 'من الذاكرة', plan: 'خطتك', end: 'Flash Final', scope: '{t} سؤالا من وطنيات 2008 إلى 2011، و{n} مفهوما. اختر الدروس التي درستها: لن نسألك عن غيرها.', les: 'الدروس التي تراجعها', avail: 'الأسئلة الممكنة: {n}', few: 'أضف درسا: أغلب أسئلتنا تمزج عدة دروس.', c_f: 'الاتصال والاشتقاق', c_l: 'اللوغاريتم والأسية', c_s: 'المتتاليات', rec: 'مسجل من قبل في Pro in Analyse', none: 'لا شيء مسجل بعد: التشخيص سيبحث.', bank: '{n} من أسئلتنا الـ{t} تستعمل هذا المفهوم',
      left: 'الوقت المتبقي', over: 'انتهى الوقت', overp: 'يمكنك إنهاء هذا السؤال أو المرور إلى الورقة النهائية.', pause: 'توقف', paused: 'متوقف. الوقت لا يحسب.', cont: 'تابع', track: 'المتابعة', t_ok: 'مفاهيم راجعتها', t_err: 'أخطاء صححتها', t_later: 'تراجع لاحقا', t_un: 'لم يختبر لضيق الوقت', nothing: 'لا شيء بعد', suggest: '{n} د مقترحة', skipphase: 'مر إلى الجزء التالي', skip: 'تجاوز', tofinal: 'إلى الورقة النهائية',
      dq: 'السؤال {i} من {n}', dk: 'لا أعرف', check: 'تحقق', pick: 'اختر جوابا.', bad: 'لم أستطع قراءة هذا العدد. مثال: 2/3', num: 'جوابك', numh: 'يمكنك كتابة 2/3 أو √2 أو 1,26.', planp: 'نبدأ بالأكثر فائدة: أخطاؤك، وعدد أسئلتنا التي تستعمل المفهوم، وارتباطه بالمفاهيم الأخرى. وما يحتاجه مفهوم آخر يأتي قبله.', all: 'لم نجد نقطة ضعف. نمر مباشرة إلى أسئلة الوطني.', s_rec: 'مسجل من قبل', s_diag: 'ظهر في التشخيص', s_dk: 'لم تكن تعرفه', start: 'هيا بنا',
      must: 'ما يجب معرفته', cond: 'الشروط', small: 'سؤال صغير', ok: 'صحيح.', ko: 'ليس بعد.', toq: 'طبق على الوطني', next: 'تابع', part: 'الجزء المفيد فقط: {i} من {n} مراحل', about: 'حوالي {n} د على ورقتك', pts: '{n} ن', think: 'إلى ورقتك', thinkp: 'اقرأ السؤال واكتب جوابك. تابع متى كنت جاهزا.', thinkpart: 'اشتغل على هذا الجزء فقط:', wrote: 'كتبت الجواب', idea: 'أظهر الفكرة الأساسية', ctx: 'معطيات التمرين', given: 'نتائج مقبولة', set: 'نتيجة ثابتة', stem: 'السؤال', why: 'وما السبب؟',
      cause: 'السبب الأكثر احتمالا', remind: 'تذكير', back: 'عد إلى السؤال', deep: 'شرح أعمق', lesson: 'افتح الدرس', show: 'أظهر الجواب وتابع', shown: 'الجواب', shownp: 'نواصل. سجلنا هذا المفهوم للمراجعة لاحقا.', prio: 'الأولويات', p_c: 'المفهوم المختبر', p_i: 'الفكرة الأساسية', p_t: 'الفخ', p_j: 'تبرير لا تنسه في التحرير', corr: 'تصحيح مختصر', corrp: 'قارن مع ورقتك.',
      rq: 'اكتب العلاقة من الذاكرة', rp: 'اكتبها على ورقتك ثم تحقق.', flip: 'تحقق', knew: 'كنت أعرفها', forgot: 'تحتاج مراجعة', f_p: 'أعد قراءة هذه الورقة قبل الفرض مباشرة. تجدها هنا في أي وقت.', f_rel: 'العلاقات', f_hyp: 'شروط المبرهنات', f_idea: 'أفكار متكررة', f_err: 'أخطائي', f_model: 'جمل للتبرير', f_none: 'لا خطأ في هذه المراجعة.', in: 'في', you: 'لك', fixed: 'صححته', open: 'يحتاج مراجعة', print: 'اطبع', again: 'مراجعة جديدة', home: 'Pro in Analyse', sum: '{u} د من {t} · أسئلة وطنية: {q}', more: 'بقيت لك {n} د: تابع مع تمرين آخر من Pro in Analyse، أو أعد قراءة هذه الورقة.', noflash: 'لا توجد ورقة بعد. تنشأ في نهاية المراجعة.', fr: 'الرياضيات تبقى بالفرنسية، كما في القسم.' }
  };

  /* ───────── Screens ─────────
     h: { lang, typeset, state (Pro in Analyse records), save, live: { get, set } (the running session, kept on this device only), native } */
  function create(h, cfg, exs) {
    const M = machine(cfg, exs), SK = exs[0].skills, PACK = { f: ['continuite', 'derivabilite'], l: ['logarithme'], s: ['suites'] }, chosen = () => { const l = Object.keys(PACK).filter((k) => packs[k]); return l.length === 3 ? null : l.flatMap((k) => PACK[k]); }, lang = () => (h.lang() === 'ary' ? 'ar' : UI[h.lang()] ? h.lang() : 'fr');
    const t = (k, v) => { let s = UI[lang()][k]; Object.keys(v || {}).forEach((x) => { s = s.split(`{${x}}`).join(v[x]); }); return s; };
    const F = (s, tag) => `<${tag || 'div'} lang="fr" dir="ltr" class="nx-fr">${s}</${tag || 'div'}>`, num = (n) => (lang() === 'en' ? String(n) : String(n).replace('.', ','));
    const btn = (a, s, ghost) => `<button type="button" class="button ${ghost ? 'su-button-ghost' : 'button-primary'}" data-r="${a}">${s}</button>`, fb = (kind, html) => `<div class="su-fb su-fb-${kind}" role="status" tabindex="-1" id="nx-fb">${html}</div>`;
    let S = h.live.get(), msg = '', total = 90, ord = null, host = null, packs = { f: true, l: true, s: true };
    if (S && (S.v !== 2 || !S.sk || M.K.some((k) => !S.sk[k]) || S.qs.some((q) => !M.find(q)))) S = null;
    const keep = () => h.live.set(S), link = (k) => `../${SK[k].course}/index.html#/session/${SK[k].c}`, les = (k) => `<a class="text-link" href="${link(k)}">${t('lesson')} : ${F(SK[k].title, 'span')}</a>`;
    function mark(k, bad) { const s = SK[k], id = `${s.course}.${s.c}`, m = h.state().skills, x = m[id] || (m[id] = { n: 0, w: 0, course: s.course, c: s.c }); x.n += 1; if (bad) x.w += 1; x.at = Date.now(); h.save(); }

    function body(st) {
      if (st.type === 'valeur' || st.v !== undefined) return `<label class="nx-num"><span>${t('num')}</span><input type="text" id="nx-v" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" dir="ltr"><small>${t('numh')}</small></label>`;
      if (st.type === 'ordre') { if (!ord || ord.length !== st.items.length) ord = N().mix(st.items.length, S.seed); return `<ol class="nx-order">${ord.map((x, k) => `<li>${F(st.items[x], 'span')}<span class="nx-move"><button type="button" data-r="up:${k}" aria-label="↑ ${k + 1}"${k ? '' : ' disabled'}>↑</button><button type="button" data-r="down:${k}" aria-label="↓ ${k + 1}"${k < ord.length - 1 ? '' : ' disabled'}>↓</button></span></li>`).join('')}</ol>`; }
      const l = st.lines || st.o, multi = st.type === 'hypotheses', o = st.lines ? l.map((_, i) => i) : N().mix(l.length, S.seed + S.i * 13);
      return `<div class="su-options" role="group">${o.map((i, k) => `<label class="su-option"><input type="${multi ? 'checkbox' : 'radio'}" name="rv" value="${i}"><span class="su-letter">${st.lines ? k + 1 : multi ? '' : 'ABCD'[k]}</span>${F(l[i].t, 'span')}</label>`).join('')}</div>`;
    }
    const note = () => (msg ? `<p class="su-fb su-fb-warn" role="status">${msg}</p>` : '');
    const fault = (e) => { const x = e.q && M.find(e.q); return (x ? x.ex : M.all).errors[e.e]; };                  // an exercise may have its own mistakes
    const answer = (st) => (st.show ? st.show : st.type === 'ordre' ? `<ol>${st.items.map((x) => `<li>${x}</li>`).join('')}</ol>` : `<ul>${(st.lines || st.o).filter((o) => o.ok || o.need).map((o) => `<li>${o.t}</li>`).join('')}</ul>`);
    const rel = (k) => `${F(cfg.skills[k].rel)}${cfg.skills[k].hyp ? `<p class="rv-hyp"><b>${t('cond')}</b> · ${F(cfg.skills[k].hyp, 'span')}</p>` : ''}`;

    /* ── the clock and what has been done ── */
    const clock = () => { const s = Math.max(0, Math.ceil(M.left(S, Date.now()) * 60)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
    const names = (l) => (l.length ? `<ul>${l.map((k) => `<li>${F(SK[k].title, 'span')}</li>`).join('')}</ul>` : `<p class="su-muted">${t('nothing')}</p>`), by = (s) => M.K.filter((k) => S.sk[k].s === s);
    function bar() {
      const P = ['diag', 'work', 'mix', 'recall'], p = S.phase === 'plan' ? 'work' : S.phase, fixed = [...new Map(S.errs.filter((e) => e.ok).map((e) => [e.e, fault(e)])).values()];
      return `<div class="rv-bar"><div class="rv-line"><p><span class="su-muted">${t('left')}</span><strong id="rv-time" role="timer" aria-live="off" dir="ltr">${clock()}</strong></p><p class="rv-now"><b>${t(p)}</b><span class="su-muted">${t('suggest', { n: S.part[p] })}</span></p>${btn('pause', t('pause'), 1)}</div>
        <ol class="rv-steps" aria-hidden="true">${P.map((x) => `<li class="${x === p ? 'is-on' : P.indexOf(x) < P.indexOf(p) ? 'is-past' : ''}" style="flex:${S.part[x]}"></li>`).join('')}</ol>
        <p class="su-note su-note-lock" id="rv-over" hidden>${t('over')}. ${t('overp')} <button type="button" class="rv-link" data-r="finish">${t('tofinal')}</button></p>
        <details class="rv-track"><summary>${t('track')}</summary><div><section><h3>${t('t_ok')}</h3>${names(by('ok'))}</section><section><h3>${t('t_err')}</h3>${fixed.length ? `<ul>${fixed.map((e) => `<li>${F(e.type, 'span')}</li>`).join('')}</ul>` : `<p class="su-muted">${t('nothing')}</p>`}</section><section><h3>${t('t_later')}</h3>${names(by('later'))}</section></div><button type="button" class="rv-link" data-r="phase">${t('skipphase')}</button></details></div>`;
    }

    function setup() {
      const p = M.known(h.state()), w = M.K.filter((k) => p[k].s === 'weak').sort((a, b) => M.score({ sk: p }, b) - M.score({ sk: p }, a)), part = split(total), free = M.open(chosen()).length, last = Object.keys(h.state().rev || {}).length;
      return `<header class="nx-head"><a class="text-link" href="#/">${t('home')}</a><p class="su-muted">${t('tag')}</p><h1 class="su-h1" tabindex="-1">${t('h', { n: total })}</h1><p>${t('p')}</p>${t('fr') ? `<p class="su-muted">${t('fr')}</p>` : ''}</header>
        ${S ? `<div class="su-panel"><p><b>${t(S.phase)}</b> · ${t('left')} : <span dir="ltr">${clock()}</span></p><div class="su-actions">${btn('back', t('resume'))}${btn('drop', t('drop'), 1)}</div></div>` : `
        <section class="su-panel"><h2 class="su-h2">${t('time')}</h2><div class="rv-times" role="group" aria-label="${t('time')}">${[30, 45, 60, 90, 120].map((n) => `<button type="button" data-r="time:${n}" aria-pressed="${n === total}">${t('min', { n })}</button>`).join('')}</div>
        <label class="nx-num"><span>${t('other')}</span><input type="number" id="rv-total" min="15" max="180" step="5" value="${total}" inputmode="numeric" dir="ltr"></label>
        <h2 class="su-h2 rv-gap">${t('les')}</h2><div class="nx-crit">${Object.keys(PACK).map((k) => `<label><input type="checkbox" data-pack="${k}"${packs[k] ? ' checked' : ''}><span>${t('c_' + k)}</span></label>`).join('')}</div><p class="${free < 4 ? 'su-note su-note-lock' : 'su-muted'}" role="status">${t('avail', { n: free })}${free < 4 ? '. ' + t('few') : ''}</p>
        <ul class="rv-plan">${['diag', 'work', 'mix', 'recall'].map((k) => `<li><span>${t(k)}</span><b>${t('min', { n: part[k] })}</b></li>`).join('')}</ul><div class="su-actions">${free < 4 ? '' : btn('go', t('go'))}</div></section>`}
        ${last ? `<p class="rv-gap"><a class="text-link" href="#/revision/flash">${t('flash')}</a></p>` : ''}
        <section class="rv-gap"><h2 class="su-h2">${t('rec')}</h2>${w.length ? why(w, p) : `<p class="su-muted">${t('none')}</p>`}</section><p class="su-note rv-gap">${t('scope', { n: M.K.length, t: M.qs.length })}</p>`;
    }
    const why = (l, p) => `<ol class="rv-weak">${l.map((k) => `<li><b>${F(SK[k].title, 'span')}</b><small>${p[k].src ? t('s_' + p[k].src) + ' · ' : ''}${t('bank', { n: cfg.bank[k], t: cfg.all })}</small></li>`).join('')}</ol>`;

    function diag() {
      const k = S.list[S.i], m = M.mini(M.firstMini(k));
      return `<section class="nx-work rv-one"><p class="su-muted">${t('dq', { i: S.i + 1, n: S.list.length })}</p><h2 class="su-h2">${t('diag')}</h2>${F(m.q)}${body(m)}${note()}<div class="su-actions">${btn('ans', t('check'))}${btn('dk', t('dk'), 1)}</div></section>`;
    }
    function plan() { const w = M.queue(S); return `<section class="nx-work rv-one"><h2 class="su-h2">${t('plan')}</h2><p>${w.length ? t('planp') : t('all')}</p>${w.length ? why(w, S.sk) : ''}<div class="su-actions">${btn('begin', t('start'))}</div></section>`; }
    const prio = (x) => `<h3 class="su-h3">${t('prio')}</h3><dl class="rv-prio"><dt>${t('p_c')}</dt><dd>${F(x.more.c)}</dd><dt>${t('p_i')}</dt><dd>${F(x.q.correction.idea)}</dd><dt>${t('p_t')}</dt><dd>${F(x.more.trap)}</dd><dt>${t('p_j')}</dt><dd>${F(x.more.just)}</dd></dl>`;
    const after = (u, label) => `${fb(u.fb.ok ? 'ok' : 'ko', `<p><strong>${u.fb.ok ? t('ok') : t('ko')}</strong></p>${u.fb.why ? F(u.fb.why) : ''}${F(u.fb.sol)}`)}<div class="su-actions">${btn('cont', label)}</div>`;

    function work() {
      const u = S.u; let { x, st, cur } = M.at(S);
      if (u.step === 'mini') { const m = u.mini && M.mini(u.mini, x && x.ex), nx = u.q ? t('toq') : t('next'); return `<section class="nx-work rv-one"><h2 class="su-h2">${F(SK[u.k].title, 'span')}</h2><p class="su-muted">${t('must')}</p>${rel(u.k)}${m ? `<h3 class="su-h3">${t('small')}</h3>${F(m.q)}${u.fb ? after(u, nx) : `${body(m)}${note()}<div class="su-actions">${btn('mini', t('check'))}${btn('skip', t('skip'), 1)}</div>`}` : `<div class="su-actions">${btn('cont', nx)}</div>`}</section>`; }
      const q = x.q, n = q.stages.length, before = q.stages.map((_, i) => i).filter((i) => i < u.st[u.i] && (!u.st.includes(i) || u.st.indexOf(i) < u.i)), partial = u.st.length < n;
      const sheet = `<section class="nx-sheet" aria-label="${t('stem')}"><p class="su-muted">Bac ${x.ex.year}, session ${F(x.ex.session, 'span')} · ${F(q.num, 'span')} · ${t('pts', { n: num(q.points) })}</p>${u.k ? `<p><b>${t('p_c')}</b> · ${F(x.more.c, 'span')}</p>` : ''}${q.before ? F(q.before) : ''}<div class="nx-stem"><b>${t('stem')}</b>${F(q.stem)}</div>${x.more.given ? `<p class="rv-gap"><b>${t('given')}</b></p>${F(x.more.given)}` : ''}
        ${u.step !== 'corr' && before.length ? `<p class="rv-gap"><b>${t('set')}</b></p>${before.map((i) => F(`<p><b>${q.stages[i].goal}</b></p>${q.stages[i].type === 'valeur' ? '' : answer(q.stages[i])}<p>${q.stages[i].ok}</p>`)).join('')}` : ''}<details${u.step === 'paper' ? ' open' : ''}><summary>${t('ctx')}</summary>${x.ex.context.map((c) => F(c)).join('')}</details></section>`;
      let w = '';
      if (u.step === 'paper') w = `<h2 class="su-h2">${t('think')}</h2><p class="su-muted">${partial ? t('part', { i: u.st.length, n }) + ' · ' : ''}${t('about', { n: Math.max(2, Math.round(x.min * u.st.length / n)) })}</p><p>${partial ? t('thinkpart') : t('thinkp')}</p>${partial ? `<ul class="rv-goals">${u.st.map((i) => `<li>${F(q.stages[i].goal, 'span')}</li>`).join('')}</ul>` : ''}${u.idea ? F(q.correction.idea) : ''}<div class="su-actions">${btn('wrote', t('wrote'))}${u.idea ? '' : btn('idea', t('idea'), 1)}${btn('skip', t('skip'), 1)}</div>`;
      else if (u.step === 'stage') w = `<h2 class="su-h2">${u.why ? t('why') : F(st.goal, 'span')}</h2>${F(cur.q)}${body(cur)}${note()}<div class="su-actions">${btn('check', t('check'))}${btn('skip', t('skip'), 1)}</div>`;
      else if (u.step === 'good') w = `<h2 class="su-h2">${F(st.goal, 'span')}</h2>${fb('ok', `<p><strong>${t('ok')}</strong></p>${F(cur.ok)}`)}<div class="su-actions">${btn('cont', t('next'))}</div>`;
      else if (u.step === 'show') w = `<h2 class="su-h2">${t('shown')}</h2>${fb('sol', `${F(answer(cur))}${F(cur.ok)}<p class="su-muted">${t('shownp')}</p>`)}<div class="su-actions">${btn('cont', t('next'))}</div>`;
      else if (u.step === 'fix') {
        const e = x.ex.errors[u.fe], m = u.mini && M.mini(u.mini, x.ex);
        w = u.fb ? after(u, t('back')) : `${fb('ko', `<p><strong>${t('ko')}</strong> ${F(e.type, 'span')}</p>${u.fw ? F(u.fw) : ''}<p><b>${t('cause')}</b> · ${F(e.cause, 'span')}</p><p><b>${t('remind')}</b></p>${rel(u.fk)}`)}${m ? `<h3 class="su-h3">${t('small')}</h3>${F(m.q)}${body(m)}${note()}` : ''}<div class="su-actions">${m ? btn('mini', t('check')) : ''}${btn('cont', t('back'), m ? 1 : 0)}</div>
          ${u.tries > 1 ? `<details class="nx-other"><summary>${t('deep')}</summary>${F(SK[u.fk].rappel)}<ol class="rv-deep">${q.help.steps.map((k) => `<li>${F(k[0])}${F(`<b>${k[1]}</b> ${k[2]}`)}</li>`).join('')}</ol><p>${les(u.fk)}</p></details><div class="su-actions">${btn('show', t('show'), 1)}</div>` : ''}`;
      } else w = `<h2 class="su-h2" tabindex="-1">${F(q.short, 'span')}</h2>${prio(x)}<h3 class="su-h3">${t('corr')}</h3><p class="su-muted">${t('corrp')}</p><ol class="nx-corr">${q.correction.lines.map((l) => `<li class="is-${l[0]}">${F(l[1])}</li>`).join('')}</ol>${q.correction.figure ? `<img class="nx-fig" src="${q.correction.figure.src}" alt="${q.correction.figure.alt}" width="${q.correction.figure.w}" height="${q.correction.figure.h}">` : ''}<div class="su-actions">${btn('cont', t('next'))}</div>`;
      return `<div class="nx-split">${sheet}<section class="nx-work">${w}</section></div>`;
    }
    function recall() { const k = S.list[S.i]; return `<section class="nx-work rv-one"><p class="su-muted">${S.i + 1} / ${S.list.length}</p><h2 class="su-h2">${F(SK[k].title, 'span')}</h2>${S.flip ? `${fb('sol', rel(k))}<div class="su-actions">${btn('knew', t('knew'))}${btn('forgot', t('forgot'), 1)}</div>` : `<p>${t('rq')}. ${t('rp')}</p><div class="su-actions">${btn('flip', t('flip'))}</div>`}</section>`; }

    function flash() {
      const R = h.state().rev || {}, id = Object.keys(R).sort((a, b) => b - a)[0], r = R[id]; if (!r) return `<header class="nx-head"><a class="text-link" href="#/revision">${t('again')}</a><h1 class="su-h1" tabindex="-1">${t('end')}</h1><p>${t('noflash')}</p></header>`;
      const errs = r.errs.filter((e, i) => e.e && r.errs.findIndex((o) => o.e === e.e) === i).map((e) => Object.assign({ x: (!e.q || M.find(e.q)) && fault(e), fixed: r.errs.filter((o) => o.e === e.e).every((o) => o.ok) }, e)).filter((e) => e.x);
      const mine = M.K.filter((k) => ['ok', 'later'].includes(r.sk[k]) || errs.some((e) => e.k === k)), met = M.K.filter((k) => !mine.includes(k) && r.qs.some((q) => M.find(q) && M.find(q).main.includes(k))), order = mine.concat(met), full = order.concat(M.K.filter((k) => !order.includes(k) && r.sk[k] && r.sk[k] !== 'out').sort((a, b) => cfg.bank[b] - cfg.bank[a]).slice(0, Math.max(0, 10 - order.length))), ideas = cfg.ideas.map((i) => ({ i, n: i.in.filter((q) => r.qs.includes(q)).length })).sort((a, b) => b.n - a.n).slice(0, 5).map((x) => x.i), later = M.K.filter((k) => r.sk[k] === 'later'), un = M.K.filter((k) => r.sk[k] === 'todo');
      const row = (k, s) => `<li>${mine.includes(k) ? `<em>${t('you')}</em> ` : ''}<b>${F(SK[k].title, 'span')}</b>${F(s)}</li>`, tag = (q) => { const e = (h.index() || []).find((x) => x.questions.some((y) => y.id === q)); return e ? `${e.year} ${e.session} ${e.questions.find((y) => y.id === q).num}` : ''; }, spare = r.total - r.used;
      return `<article class="rv-flash"><header class="nx-head"><a class="text-link" href="#/revision">${t('again')}</a><h1 class="su-h1" tabindex="-1">${t('end')}</h1><p class="su-muted">${t('sum', { u: r.used, t: r.total, q: r.qs.length })}</p><p>${t('f_p')}</p>${spare >= 10 && Date.now() - r.at < 36e5 ? `<p class="su-note">${t('more', { n: spare })}</p>` : ''}</header>
        <section><h2 class="su-h2">${t('f_err')}</h2>${errs.length ? `<ul class="rv-list">${errs.map((e) => `<li><em class="${e.fixed ? 'is-ok' : ''}">${t(e.fixed ? 'fixed' : 'open')}</em> <b>${F(e.x.type, 'span')}</b>${F(cfg.skills[e.k] ? cfg.skills[e.k].rel : SK[e.k].rappel)}</li>`).join('')}</ul>` : `<p class="su-muted">${t('f_none')}</p>`}</section>
        <section><h2 class="su-h2">${t('f_rel')}</h2><ul class="rv-list">${full.map((k) => row(k, cfg.skills[k].rel)).join('')}</ul></section>
        <section><h2 class="su-h2">${t('f_hyp')}</h2><ul class="rv-list">${full.filter((k) => cfg.skills[k].hyp).map((k) => row(k, cfg.skills[k].hyp)).join('')}</ul></section>
        <section><h2 class="su-h2">${t('f_idea')}</h2><ul class="rv-list">${ideas.map((i) => `<li>${F(i.t)}<small class="su-muted">${t('in')} : ${F(i.in.map(tag).join(' · '), 'span')}</small></li>`).join('')}</ul></section>
        <section><h2 class="su-h2">${t('f_model')}</h2><ul class="rv-list">${(order.length ? order : full).map((k) => row(k, cfg.skills[k].model)).join('')}</ul></section>
        ${later.length || un.length ? `<section class="rv-screen"><h2 class="su-h2">${t('t_later')}</h2><ul class="rv-list">${later.map((k) => `<li>${les(k)}</li>`).join('')}${un.map((k) => `<li>${les(k)} <small class="su-muted">${t('t_un')}</small></li>`).join('')}</ul></section>` : ''}
        <div class="su-actions rv-screen">${h.native ? '' : btn('print', t('print'))}<a class="button su-button-ghost" href="#/">${t('home')}</a></div></article>`;
    }

    let page = '';
    function draw(el, sub) {
      host = el; page = sub || page || 'setup'; if (sub === 'setup' && S && el.dataset.rv === 'on') page = 'on'; el.dataset.rv = page === 'on' ? 'on' : '';
      if (page === 'on' && S && S.phase === 'end') finish();
      if (page === 'on' && !S) page = 'setup';
      el.innerHTML = page === 'flash' ? flash() : page === 'setup' ? setup() : S.pauseAt ? `<section class="nx-work rv-one"><h1 class="su-h1" tabindex="-1">${t('pause')}</h1><p>${t('paused')}</p><p><strong dir="ltr">${clock()}</strong></p><div class="su-actions">${btn('resume', t('cont'))}${btn('drop', t('drop'), 1)}<a class="button su-button-ghost" href="#/">${t('home')}</a></div></section>` : `<h1 class="rv-hide">${t('h', { n: S.total })}</h1>${bar()}${S.phase === 'diag' ? diag() : S.phase === 'plan' ? plan() : S.phase === 'recall' ? recall() : work()}`;
      document.body.classList.toggle('rv-on', page === 'on'); h.typeset(el); msg = ''; tick();
    }
    function finish() { const st = h.state(), R = st.rev || (st.rev = {}), now = Date.now(); R[S.t0] = M.summary(S, now); Object.keys(R).sort((a, b) => b - a).slice(8).forEach((k) => delete R[k]); h.save(); S = null; keep(); page = 'flash'; if (location.hash !== '#/revision/flash') history.replaceState(null, '', '#/revision/flash'); }
    function tick() { const e = host && host.querySelector('#rv-time'); if (!e || !S) return; e.textContent = clock(); const over = M.left(S, Date.now()) <= 0, o = host.querySelector('#rv-over'); if (o && o.hidden === over) o.hidden = !over; }

    /* Returns what must receive the focus */
    function act(name) {
      const [a, b] = name.split(':'), now = Date.now(), FOCUS = '#nx-fb, .nx-work h2, h1';
      if (a === 'time') { total = minutes(b); page = 'setup'; return `[data-r="time:${total}"]`; }
      if (a === 'pack') { packs[b] = !packs[b]; page = 'setup'; return `[data-pack="${b}"]`; }
      if (a === 'print') { root.print(); return ''; }
      if (a === 'go') { const i = host.querySelector('#rv-total'); total = minutes(i.value); S = M.begin(total, h.state(), now, chosen()); ord = null; page = 'on'; keep(); return FOCUS; }
      if (a === 'back') { M.act(S, 'resume', null, now); page = 'on'; keep(); return FOCUS; }
      if (a === 'drop') { S = null; keep(); page = 'setup'; return 'h1'; }
      if (a === 'up' || a === 'down') { const i = Number(b), j = a === 'up' ? i - 1 : i + 1; [ord[i], ord[j]] = [ord[j], ord[i]]; return `[data-r="${a}:${j}"]:not([disabled]), [data-r="${a === 'up' ? 'down' : 'up'}:${j}"]`; }
      let v = null;
      if (['ans', 'mini', 'check'].includes(a)) {
        const st = a === 'check' ? M.at(S).cur : a === 'ans' ? M.mini(M.firstMini(S.list[S.i])) : M.mini(S.u.mini, S.u.q ? M.find(S.u.q).ex : null), l = [...host.querySelectorAll('input[name="rv"]:checked')].map((x) => Number(x.value)), i = host.querySelector('#nx-v');
        v = st.type === 'valeur' || st.v !== undefined ? i.value.trim() || null : st.type === 'ordre' ? ord : st.type === 'hypotheses' ? (l.length ? l : null) : l.length ? l[0] : null;
        if (v === null) { msg = t('pick'); return '#nx-v, .nx-work input'; }
      }
      if (M.act(S, a, v, now, mark) === 'bad') { msg = t('bad'); return '#nx-v'; }
      ord = null; page = 'on'; keep(); return FOCUS;
    }
    /* The part to work on comes right under the clock: on a phone the statement is above it, one gesture away */
    function place() { const w = host.querySelector('.nx-split .nx-work'), b = host.querySelector('.rv-bar'), top = w && S && S.u && S.u.step !== 'paper' ? w.getBoundingClientRect().top + root.scrollY - b.offsetHeight - 18 : 0; root.scrollTo({ top: Math.max(0, top), behavior: 'instant' }); }
    return { draw, act, tick, place };
  }
  /* The link on the list of exercises: nothing to load for it */
  function entry(lang, S) { const l = lang === 'ary' ? 'ar' : UI[lang] ? lang : 'fr', t = (k, v) => UI[l][k].replace('{n}', v); return `<a class="rv-entry" href="#/revision"><small>${t('tag')}</small><strong>${t('h', S ? S.total : 90)}</strong><span>${S ? t('resume') : t('entry')}</span></a>`; }
  root.BP_REVISION = { machine, create, entry, split, minutes, keysOf, UI };
})(typeof window !== 'undefined' ? window : globalThis);
