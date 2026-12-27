/* BleuPanda · Paper-First session. One lesson worked with a phone or tablet beside a real sheet of paper.
   The screen asks, waits, checks and corrects; the thinking and the writing happen on paper.

   It invents no content. Everything comes from the course: recall prompts, the explanation, the exercises of the three
   stages, their hints, guided steps, corrections and the misconception attached to each wrong answer.
   A course may add S.explore[conceptId] = { sim, ask: { s, k, q: { q, o: [right, wrong, wrong], h } } } (S.lab has the same shape).

   Order: recall → predict → observe → understand → rebuild → check → paper → transfer → end.
   - The options of a paper exercise stay hidden until the student says a result is written.
   - Hints come one at a time; the full correction only after an answer or on request. No timer.
   - After a mistake, one short extra task on the same misconception is added (three at most).
   - Only checked first answers count for the stages. What the student ticks about their own sheet is kept, never scored. */
(function (root) {
  'use strict';
  const UI = {
    fr: {
      start: 'Leçon sur papier', resume: 'Reprendre la leçon sur papier', again: 'Refaire la leçon sur papier', steps: 'Voir les étapes une par une', quit: 'Quitter', saved: 'Ta place est gardée.',
      g_recall: 'Rappel', g_predict: 'Prédire', g_sim: 'Observer', g_learn: 'Comprendre', g_rebuild: 'Reconstruire', g_ask: 'Vérifier', g_paper: 'Feuille', g_transfer: 'Transfert', g_fix: 'Corriger une erreur', g_end: 'Bilan',
      recall_h: 'Avant de commencer', recall_p: 'Réponds de mémoire sur ta feuille, puis compare.', compare: 'Comparer', answer: 'Réponse', m_no: 'Je ne savais pas', m_part: 'En partie', m_yes: 'Je l’avais écrit',
      predict_h: 'Que prévois-tu ?', predict_p: 'Le cours vient après. Écris ton idée et ta raison sur la feuille, même si tu n’es pas sûr de toi.', written: 'C’est écrit', keep: 'Garder cette prévision', kept: 'Ta prévision est gardée. Tu la vérifieras plus loin.',
      sim_h: 'Fais l’expérience', sim_first: 'Déplace d’abord le curseur demandé.', sim_done: 'Voir la réponse', was: 'Ta prévision', right: 'Ta prévision était juste.', notyet: 'Ta prévision était différente. C’est utile : tu sais maintenant quoi surveiller.', because: 'Pourquoi',
      learn_h: 'Le cours', learn_p: 'Lis avec ton stylo : note sur ta feuille la relation et sa condition d’utilisation.', simple: 'Explication simple', formal: 'Explication du cours',
      rebuild_h: 'Sans regarder le cours', rebuild_p: 'Écris la réponse complète sur ta feuille.',
      ask_h: 'As-tu compris l’idée ?', ask_was: 'Avant le cours, tu avais prévu « {p} ». Tu gardes ou tu changes ?', check: 'Vérifier', next: 'Continuer', skip: 'Passer cette étape',
      paper_h: 'Sur ta feuille', transfer_h: 'Autre situation, même idée', paper_p: 'Écris le raisonnement complet. Prends le temps qu’il te faut.', transfer_p: 'Pas d’indice avant ta première réponse. Écris tout sur ta feuille.',
      have: 'J’ai un résultat', hint: 'Un indice ({i}/{n})', nohint: 'Tous les indices sont ouverts', stuck: 'Voir la correction', course: 'Revoir le cours', pick: 'Quel est ton résultat ?', none: 'Il n’est pas dans la liste', none_p: 'Alors une étape est à revoir. Relis ton calcul ligne par ligne, ou ouvre un indice.',
      ok: 'Exact.', okHelp: 'C’est ça, cette fois.', ko: 'Pas encore.', think: 'Ce que cette réponse suppose', trap: 'Erreur à surveiller', fixit: 'Corriger ma feuille', sol: 'La correction', self: 'Coche ce que tu as vraiment écrit', self_p: 'Pour toi seulement : cela ne change pas ta note.', concl: 'une conclusion claire',
      fix_h: 'Encore cette erreur ?', fix_p: 'Un court exercice sur le même point.', hintn: 'Indice {i}', stepn: 'Étape {i}',
      end_h: 'Leçon terminée', end_first: '{c} réponses justes du premier coup sur {n}', st_pass: 'validé', st_fail: 'à reprendre', st_understand: 'Comprendre', st_apply: 'Appliquer sur papier', st_mastery: 'Transfert',
      end_mis: 'À surveiller', end_none: 'Aucune erreur repérée dans cette séance.', end_mast: 'Les deux exercices de transfert sont justes : le concept est maîtrisé. Il reviendra en révision pour vérifier qu’il tient.', end_not: 'Le concept n’est pas encore maîtrisé : il faut réussir les deux exercices de transfert du premier coup.', nextc: 'Leçon suivante', redo: 'Recommencer', back: 'Retour au parcours',
      s_reset: 'Valeurs de départ', s_ghost: 'En pointillés : la courbe de départ.', s_sum: 'somme', s_graph: 'Graphique calculé. Les valeurs au curseur sont écrites au-dessus.', s_model: 'Graphique calculé.', skill: 'Compétence', step: 'Étape {i} sur {n}'
    },
    en: {
      start: 'Lesson on paper', resume: 'Continue the lesson on paper', again: 'Do the lesson on paper again', steps: 'See the steps one by one', quit: 'Leave', saved: 'Your place is kept.',
      g_recall: 'Recall', g_predict: 'Predict', g_sim: 'Observe', g_learn: 'Understand', g_rebuild: 'Rebuild', g_ask: 'Check', g_paper: 'Paper', g_transfer: 'Transfer', g_fix: 'Fix a mistake', g_end: 'Summary',
      recall_h: 'Before you start', recall_p: 'Answer from memory on your sheet, then compare.', compare: 'Compare', answer: 'Answer', m_no: 'I did not know', m_part: 'Partly', m_yes: 'I had written it',
      predict_h: 'What do you expect?', predict_p: 'The lesson comes after. Write your idea and your reason on the sheet, even if you are not sure.', written: 'It is written', keep: 'Keep this prediction', kept: 'Your prediction is kept. You will check it later.',
      sim_h: 'Try it', sim_first: 'Move the requested slider first.', sim_done: 'See the answer', was: 'Your prediction', right: 'Your prediction was right.', notyet: 'Your prediction was different. That helps: now you know what to watch.', because: 'Why',
      learn_h: 'The lesson', learn_p: 'Read with your pen: write the relation and when it can be used on your sheet.', simple: 'Simple explanation', formal: 'Course explanation',
      rebuild_h: 'Without looking at the lesson', rebuild_p: 'Write the complete answer on your sheet.',
      ask_h: 'Is the idea clear?', ask_was: 'Before the lesson you predicted “{p}”. Keep it or change it?', check: 'Check', next: 'Continue', skip: 'Skip this step',
      paper_h: 'On your sheet', transfer_h: 'New situation, same idea', paper_p: 'Write the full reasoning. Take the time you need.', transfer_p: 'No hint before your first answer. Write everything on your sheet.',
      have: 'I have a result', hint: 'A hint ({i}/{n})', nohint: 'All hints are open', stuck: 'Show the correction', course: 'Look at the lesson', pick: 'What is your result?', none: 'It is not in the list', none_p: 'Then one step needs another look. Read your work line by line, or open a hint.',
      ok: 'Correct.', okHelp: 'Correct this time.', ko: 'Not yet.', think: 'What this answer assumes', trap: 'Mistake to watch', fixit: 'Correct my sheet', sol: 'The correction', self: 'Tick what you really wrote', self_p: 'Only for you: it does not change your score.', concl: 'a clear conclusion',
      fix_h: 'That mistake again?', fix_p: 'A short exercise on the same point.', hintn: 'Hint {i}', stepn: 'Step {i}',
      end_h: 'Lesson finished', end_first: '{c} of {n} answers right the first time', st_pass: 'passed', st_fail: 'to redo', st_understand: 'Understand', st_apply: 'Apply on paper', st_mastery: 'Transfer',
      end_mis: 'To watch', end_none: 'No mistake found in this session.', end_mast: 'Both transfer exercises are right: the concept is mastered. It will come back in review to check that it lasts.', end_not: 'The concept is not mastered yet: both transfer exercises must be right the first time.', nextc: 'Next lesson', redo: 'Start again', back: 'Back to the path',
      s_reset: 'Starting values', s_ghost: 'Dotted: the starting curve.', s_sum: 'sum', s_graph: 'Computed graph. The values at the cursor are written above.', s_model: 'Computed graph.', skill: 'Skill', step: 'Step {i} of {n}'
    },
    ar: {
      start: 'الدرس على الورق', resume: 'تابع الدرس على الورق', again: 'أعد الدرس على الورق', steps: 'عرض المراحل واحدة واحدة', quit: 'خروج', saved: 'مكانك محفوظ.',
      g_recall: 'استرجاع', g_predict: 'توقع', g_sim: 'لاحظ', g_learn: 'افهم', g_rebuild: 'أعد البناء', g_ask: 'تحقق', g_paper: 'الورقة', g_transfer: 'نقل', g_fix: 'صحح خطأ', g_end: 'الحصيلة',
      recall_h: 'قبل أن تبدأ', recall_p: 'أجب من الذاكرة على ورقتك ثم قارن.', compare: 'قارن', answer: 'الجواب', m_no: 'لم أكن أعرف', m_part: 'جزئيا', m_yes: 'كنت قد كتبته',
      predict_h: 'ماذا تتوقع؟', predict_p: 'الدرس يأتي بعد ذلك. اكتب فكرتك وسببها على الورقة، حتى لو لم تكن متأكدا.', written: 'كتبت', keep: 'احفظ هذا التوقع', kept: 'توقعك محفوظ. ستتحقق منه لاحقا.',
      sim_h: 'جرب بنفسك', sim_first: 'حرك أولا المؤشر المطلوب.', sim_done: 'أظهر الجواب', was: 'توقعك', right: 'كان توقعك صحيحا.', notyet: 'كان توقعك مختلفا. هذا مفيد: تعرف الآن ما يجب الانتباه إليه.', because: 'لماذا',
      learn_h: 'الدرس', learn_p: 'اقرأ والقلم في يدك: اكتب على ورقتك العلاقة وشرط استعمالها.', simple: 'شرح مبسط', formal: 'شرح الدرس',
      rebuild_h: 'دون النظر إلى الدرس', rebuild_p: 'اكتب الجواب الكامل على ورقتك.',
      ask_h: 'هل الفكرة واضحة؟', ask_was: 'قبل الدرس توقعت «{p}». هل تحتفظ به أم تغيره؟', check: 'تحقق', next: 'متابعة', skip: 'تجاوز هذه المرحلة',
      paper_h: 'على ورقتك', transfer_h: 'وضعية جديدة، نفس الفكرة', paper_p: 'اكتب الاستدلال كاملا. خذ الوقت الذي تحتاجه.', transfer_p: 'لا تلميح قبل جوابك الأول. اكتب كل شيء على ورقتك.',
      have: 'لدي نتيجة', hint: 'تلميح ({i}/{n})', nohint: 'كل التلميحات مفتوحة', stuck: 'أظهر التصحيح', course: 'راجع الدرس', pick: 'ما هي نتيجتك؟', none: 'ليست في القائمة', none_p: 'إذن هناك مرحلة تحتاج مراجعة. أعد قراءة حسابك سطرا سطرا أو افتح تلميحا.',
      ok: 'صحيح.', okHelp: 'صحيح هذه المرة.', ko: 'ليس بعد.', think: 'ما يفترضه هذا الجواب', trap: 'خطأ يجب الانتباه إليه', fixit: 'أصحح ورقتي', sol: 'التصحيح', self: 'ضع علامة على ما كتبته فعلا', self_p: 'لك وحدك: لا يغير نقطتك.', concl: 'خلاصة واضحة',
      fix_h: 'نفس الخطأ مرة أخرى؟', fix_p: 'تمرين قصير حول نفس النقطة.', hintn: 'تلميح {i}', stepn: 'المرحلة {i}',
      end_h: 'انتهى الدرس', end_first: '{c} أجوبة صحيحة من أول محاولة من أصل {n}', st_pass: 'ناجح', st_fail: 'يعاد', st_understand: 'الفهم', st_apply: 'التطبيق على الورق', st_mastery: 'النقل',
      end_mis: 'للانتباه', end_none: 'لم يظهر أي خطأ في هذه الحصة.', end_mast: 'تمرينا النقل صحيحان: المفهوم متقن. سيعود في المراجعة للتأكد من ثباته.', end_not: 'المفهوم غير متقن بعد: يجب إنجاز تمريني النقل بشكل صحيح من أول محاولة.', nextc: 'الدرس التالي', redo: 'ابدأ من جديد', back: 'العودة إلى المسار',
      s_reset: 'قيم البداية', s_ghost: 'المتقطع: منحنى البداية.', s_sum: 'المجموع', s_graph: 'مبيان محسوب. القيم عند المؤشر مكتوبة في الأعلى.', s_model: 'مبيان محسوب.', skill: 'المهارة', step: 'المرحلة {i} من {n}'
    }
  };
  const FIRM = ['definition', 'relation', 'theorem', 'property', 'pattern', 'condition'];
  const TYPES = ['recall', 'predict', 'sim', 'learn', 'rebuild', 'ask', 'paper', 'transfer', 'fix', 'end'];

  /* ───────── Plan (no DOM, checked by learn/verify-session.js) ───────── */
  const exploreOf = (S, id) => { const x = (S.explore && S.explore[id]) || (S.lab && S.lab[id]); return x && x.sim && x.ask && x.ask.q ? x : null; };
  const allQ = (S) => { const m = {}; Object.keys(S.concepts).forEach((c) => ['understand', 'apply', 'mastery'].forEach((s) => S.concepts[c].stages[s].forEach((q) => { m[q.id] = Object.assign({ concept: c, stage: s }, q); }))); return m; };
  // Prompt to work on: never seen first, then the one that failed most, then the oldest; exact statements before open reasoning.
  function promptFor(S, id, recs) {
    const score = (r) => { const x = recs[r.id]; return (FIRM.includes(r.kind) ? 0 : 10) + (x ? 3 - Math.min(2, x.lapses || 0) : 0); };
    return S.recall.filter((r) => r.concept === id).sort((a, b) => score(a) - score(b))[0] || null;
  }
  function plan(S, id, recs) {
    const c = S.concepts[id].stages, o = S.outline.find((x) => x.id === id), out = [], prev = (o.requires || []).filter((r) => S.concepts[r]).pop();
    const warm = prev && promptFor(S, prev, recs), own = promptFor(S, id, recs), x = exploreOf(S, id);
    if (warm) out.push({ t: 'recall', r: warm.id });
    if (x) out.push({ t: 'predict' }, { t: 'sim' }); else out.push({ t: 'predict', q: c.understand[0].id });
    out.push({ t: 'learn' });
    if (own) out.push({ t: 'rebuild', r: own.id });
    c.understand.forEach((q) => out.push({ t: 'ask', q: q.id }));
    c.apply.forEach((q) => out.push({ t: 'paper', q: q.id }));
    c.mastery.forEach((q) => out.push({ t: 'transfer', q: q.id }));
    out.push({ t: 'end' });
    return out.map((s) => Object.assign(s, { s: {} }));
  }
  // The next exercise that can repair a misconception: same concept first, never one already in this session.
  function repair(S, id, mis, used) {
    const all = Object.values(allQ(S)).filter((q) => !used.includes(q.id) && q.options.some((o) => o.mis === mis));
    all.sort((a, b) => (a.concept === id ? 0 : 1) - (b.concept === id ? 0 : 1) || a.difficulty - b.difficulty);
    return all[0] || null;
  }

  function create(h) {
    const { S, L, lang, typeset } = h, Q = allQ(S), R = {}; S.recall.forEach((r) => { R[r.id] = r; });
    const base = () => (lang() === 'ary' ? 'ar' : lang());
    const t = (k, v) => { let s = (UI[base()] || UI.fr)[k] || UI.fr[k] || k; if (v) Object.keys(v).forEach((x) => { s = s.split('{' + x + '}').join(v[x]); }); return s; };
    let host = null, id = null, off = null, view = {};
    const db = () => { const st = h.state(); if (!st.session || typeof st.session !== 'object') st.session = { open: {}, log: {} }; st.session.open = st.session.open || {}; st.session.log = st.session.log || {}; return st.session; };
    const run = () => db().open[id], cur = () => run().q[run().i];
    // Saved sessions survive content updates: one that names an exercise that no longer exists is planned again.
    const usable = (r) => r && Array.isArray(r.q) && r.q[r.i] && r.q.every((s) => s && TYPES.includes(s.t) && s.s && (!s.q || Q[s.q]) && (!s.r || R[s.r]));
    const btn = (act, label, ghost, dis) => `<button type="button" class="button ${ghost ? 'su-button-ghost' : 'button-primary'}" data-p="${act}"${dis ? ' disabled' : ''}>${label}</button>`;
    const link = (act, label) => `<button type="button" class="text-link ps-link" data-p="${act}">${label}</button>`;
    const pic = (n) => `<img class="ps-pic" src="../learn/img/${n}.webp" width="1024" height="1024" alt="" decoding="async">`;
    const order = (it, n) => { if (!it.s.o) { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } it.s.o = a; } return it.s.o; };
    const opts = (it, list, right, over) => `<div class="su-options ps-options">${order(it, list.length).map((i, k) => `<button type="button" class="su-option ps-opt${it.s.sel === i ? ' is-picked' : ''}${(it.s.bad || []).includes(i) ? ' is-wrong' : ''}${over && i === right ? ' is-correct' : ''}" data-p="sel:${i}" aria-pressed="${it.s.sel === i}"${over || (it.s.bad || []).includes(i) ? ' disabled' : ''}><span class="su-letter" aria-hidden="true">${'ABCD'[k]}</span><span class="su-otext">${L(list[i])}</span></button>`).join('')}</div>`;
    const two = (a, b) => `<div class="ps-split"><div class="ps-main">${a}</div><div class="ps-side">${b}</div></div>`;
    const noteC = (c) => (c ? ` data-note-c="${c}"` : '');
    const stem = (q) => `<div class="ps-sheet" data-note="question/${q.id}/stem"${noteC(q.concept)}><p class="ps-stem" data-note-q>${L(q.stem)}</p><p class="ps-skill">${t('skill')} : ${L(q.skill)}</p></div>`;

    /* ───────── Screens ───────── */
    const D = {
      recall(it) { return prompt(it, 'recall_h', 'recall_p', 'learning_active_recall'); },
      rebuild(it) { return prompt(it, 'rebuild_h', 'rebuild_p', 'bleupanda_writing'); },
      predict(it) {
        const x = !it.q && exploreOf(S, id), q = it.q ? Q[it.q] : null, list = x ? x.ask.q.o : q.options.map((o) => o.t), s = it.s;
        const left = `<div class="ps-sheet" data-note="${x ? `concept/${id}/experiment` : `question/${q.id}/stem`}"${noteC(id)}>${x ? `<p>${L(x.ask.s)}</p>` : ''}<p class="ps-stem">${L(x ? x.ask.q.q : q.stem)}</p></div>`;
        const right = s.gate ? `${opts(it, list)}<div class="su-actions">${btn('keep', t('keep'), false, s.sel === undefined)}</div>` : `<div class="ps-wait">${pic('bleupanda_thinking')}<p>${t('predict_p')}</p></div><div class="su-actions">${btn('gate', t('written'))}${link('skip', t('skip'))}</div>`;
        return [t('predict_h'), two(left, right)];
      },
      sim(it) {
        const x = exploreOf(S, id), a = x.ask, p = run().q.find((k) => k.t === 'predict').s.sel, s = it.s;
        const verdict = s.done ? `<div class="su-fb ${p === 0 ? 'su-fb-ok' : 'su-fb-sol'}">${p !== undefined ? `<p><strong>${t(p === 0 ? 'right' : 'notyet')}</strong></p>` : ''}<p>${L(a.q.o[0])}</p><p><strong>${t('because')}</strong> · ${L(a.q.h)}</p></div>` : '';
        return [t('sim_h'), two(`<div id="ps-sim"></div>`, `<div class="ps-sheet" data-note="concept/${id}/experiment"><p>${L(a.s)}</p><p class="ps-stem">${L(a.q.q)}</p></div>${p !== undefined ? `<p class="su-muted">${t('was')} : ${L(a.q.o[p])}</p>` : ''}${verdict}<div class="su-actions">${s.done ? btn('next', t('next')) : `${btn('simdone', t('sim_done'), false, !s.moved)}<span class="su-muted" id="ps-first"${s.moved ? ' hidden' : ''}>${t('sim_first')}</span>`}</div>`)];
      },
      learn(it) {
        const c = S.concepts[id], k = it.s.child ? 'child' : 'sci';
        h.viewed(id, k);
        return [t('learn_h'), `<p class="ps-do">${t('learn_p')}</p><div class="ps-tabs" role="group"><button type="button" class="lab-chip${k === 'sci' ? ' is-on' : ''}" aria-pressed="${k === 'sci'}" data-p="ex:sci">${t('formal')}</button><button type="button" class="lab-chip${k === 'child' ? ' is-on' : ''}" aria-pressed="${k === 'child'}" data-p="ex:child">${t('simple')}</button></div><div class="su-prose ps-prose" data-note="concept/${id}/${k}">${L(c[k])}</div><div class="su-actions">${btn('next', t('next'))}</div>`];
      },
      ask(it) { return question(it, 'ask_h'); },
      fix(it) { return question(it, 'fix_h', t('fix_p')); },
      paper(it) { return sheet(it, 'paper_h', 'paper_p'); },
      transfer(it) { return sheet(it, 'transfer_h', 'transfer_p'); },
      end() {
        const r = run(), qs = r.q.filter((k) => ['ask', 'paper', 'transfer'].includes(k.t)), c = qs.filter((k) => k.s.first).length, mis = {};
        r.q.forEach((k) => (k.s.mis || []).forEach((m) => { mis[m] = 1; }));
        const list = Object.keys(mis).filter((m) => S.misconceptions[m]), mastered = h.mastered(id), nx = h.next(id);
        const st = ['understand', 'apply', 'mastery'].map((s) => { const p = (r.res || {})[s]; return p === undefined ? '' : `<li><span>${t('st_' + s)}</span><b class="${p ? 'is-ok' : 'is-ko'}">${t(p ? 'st_pass' : 'st_fail')}</b></li>`; }).join('');
        return [t('end_h'), two(`<div class="ps-wait">${pic(mastered ? 'bleupanda_celebrating' : 'bleupanda_encouraging')}<p class="ps-score">${t('end_first', { c, n: qs.length })}</p></div><ul class="ps-res">${st}</ul>`,
          `<p>${t(mastered ? 'end_mast' : 'end_not')}</p><h3 class="su-h3">${t('end_mis')}</h3>${list.length ? `<ul class="su-list">${list.map((m) => `<li>${L(S.misconceptions[m])}</li>`).join('')}</ul>` : `<p class="su-muted">${t('end_none')}</p>`}<div class="su-actions">${nx ? `<a class="button button-primary" href="#/session/${nx}">${t('nextc')}</a>` : ''}${btn('redo', t('redo'), true)}<a class="text-link" href="#/overview">${t('back')}</a></div>`)];
      }
    };
    function prompt(it, title, text, image) {
      const r = R[it.r], s = it.s;
      return [t(title), two(`<div class="ps-sheet" data-note="recall/${r.id}/question"${noteC(r.concept)}><p class="ps-from">${h.title(r.concept)}</p><p class="ps-stem" data-note-q>${L(r.q)}</p></div>`,
        s.open ? `<div class="su-fb su-fb-sol" data-note="recall/${r.id}/answer"${noteC(r.concept)}><p><strong>${t('answer')}</strong></p><p>${L(r.a)}</p></div><div class="su-actions ps-grade">${btn('grade:good', t('m_yes'))}${btn('grade:hard', t('m_part'), true)}${btn('grade:again', t('m_no'), true)}</div>`
          : `<div class="ps-wait">${pic(image)}<p>${t(text)}</p></div><div class="su-actions">${btn('open', t('compare'))}${link('skip', t('skip'))}</div>`)];
    }
    // What a wrong option says about the reasoning. The diagnosis is written in the course for that exact option.
    function wrongBox(q, i) {
      const o = q.options[i], m = o.mis && S.misconceptions[o.mis];
      return `<div class="su-fb su-fb-ko" data-note="question/${q.id}/mistake"${noteC(q.concept)}><p><strong>${t('ko')}</strong></p>${o.why ? `<p><b>${t('think')}</b> · ${L(o.why)}</p>` : ''}${m ? `<p class="su-mis">${t('trap')} : ${L(m)}</p>` : ''}</div>`;
    }
    function question(it, title, note) {
      const q = Q[it.q], s = it.s, over = s.ok || s.sol, bad = s.bad || [], pre = it.t === 'ask' && run().q.find((k) => k.t === 'predict' && k.q === it.q), was = pre && pre.s.sel !== undefined && s.first === undefined ? `<p class="ps-do">${t('ask_was', { p: L(q.options[pre.s.sel].t) })}</p>` : '';
      const fb = (bad.length && !s.ok ? wrongBox(q, bad[bad.length - 1]) : '') + (over ? `<div class="su-fb ${s.ok ? 'su-fb-ok' : 'su-fb-sol'}" data-note="question/${q.id}/correction"${noteC(q.concept)}><p><strong>${t(s.ok ? (s.first ? 'ok' : 'okHelp') : 'sol')}</strong></p><p>${L(q.explanation)}</p></div>` : '');
      return [t(title), two(stem(q), `${note ? `<p class="ps-do">${note}</p>` : ''}${was}${opts(it, q.options.map((o) => o.t), q.answer, over)}<div class="su-feedback" aria-live="polite">${fb}</div><div class="su-actions">${over ? btn('next', t('next')) : btn('check', t('check'), false, s.sel === undefined) + (bad.length ? link('sol', t('stuck')) : '')}</div>`)];
    }
    /* A paper exercise: write (nothing to tap but help) → check (the options appear) → correction beside the sheet. */
    function helps(q) { const x = (S.tutor || {})[q.id] || {}; return (x.hints || []).map((k, i) => ({ l: t('hintn', { i: i + 1 }), b: L(k) })).concat((x.guidedSteps || []).map((g, i) => ({ l: `${t('stepn', { i: i + 1 })} · ${L(g.goal)}`, n: i + 1, b: L(g.text) + (g.check ? `<details class="su-think"><summary>${L(g.check.q)}</summary>${L(g.check.a)}</details>` : '') }))); }
    function sheet(it, title, text) {
      const q = Q[it.q], x = (S.tutor || {})[q.id] || {}, s = it.s, over = s.ok || s.sol, bad = s.bad || [], H = helps(q), n = Math.min(s.h || 0, H.length), free = it.t !== 'transfer' || s.first !== undefined;
      const open = n && !over ? `<ol class="ps-hints">${H.slice(0, n).map((k) => `<li${k.n ? ` data-note="question/${q.id}/step-${k.n}"${noteC(q.concept)}` : ''}><b>${k.l}</b><div>${k.b}</div></li>`).join('')}</ol>` : '';
      const lesson = free && !over ? `<details class="ps-course"><summary>${t('course')}</summary><div class="su-prose" data-note="concept/${q.concept}/sci">${L(S.concepts[q.concept].sci)}</div></details>` : '';
      let side;
      if (over) {
        const goals = (x.guidedSteps || []).map((g) => L(g.goal)).concat(t('concl')), tick = s.tick || [];
        side = `<div class="su-fb ${s.ok ? 'su-fb-ok' : 'su-fb-sol'}"><p><strong>${t(s.ok ? (s.first ? 'ok' : 'okHelp') : 'sol')}</strong> ${L(q.options[q.answer].t)}</p></div>
          ${bad.length ? wrongBox(q, bad[0]).replace(`<p><strong>${t('ko')}</strong></p>`, '') : ''}
          <div class="ps-sol" data-note="question/${q.id}/correction"${noteC(q.concept)}><h3 class="su-h3">${t('sol')}</h3>${x.completeSolution ? L(x.completeSolution) : `<p>${L(q.explanation)}</p>`}</div>
          <fieldset class="ps-self"><legend>${t('self')}</legend>${goals.map((g, i) => `<label><input type="checkbox" data-tick="${i}"${tick.includes(i) ? ' checked' : ''}> <span>${g}</span></label>`).join('')}<p class="su-muted">${t('self_p')}</p></fieldset>
          <div class="su-actions">${btn('next', t('next'))}</div>`;
      } else if (s.gate) {
        side = `<h3 class="su-h3">${t('pick')}</h3>${opts(it, q.options.map((o) => o.t), q.answer, false)}<div class="su-actions">${btn('check', t('check'), false, s.sel === undefined)}${link('none', t('none'))}</div>`;
      } else {
        side = `${bad.length ? `<div aria-live="polite">${wrongBox(q, bad[bad.length - 1])}</div>` : s.none ? `<p class="su-fb su-fb-sol">${t('none_p')}</p>` : `<p class="ps-do">${t(text)}</p>`}
          <div class="su-actions">${btn('gate', t('have'))}${free && H.length ? (n < H.length ? btn('hint', t('hint', { i: n + 1, n: H.length }), true) : `<span class="su-muted">${t('nohint')}</span>`) : ''}</div>${open}${lesson}<p class="ps-out">${link('sol', t('stuck'))}</p>`;
      }
      return [t(title), two(stem(q), side)];
    }

    /* ───────── Actions ───────── */
    function settle(stage) {
      const r = run(), key = { understand: 'ask', apply: 'paper', mastery: 'transfer' }[stage], l = r.q.filter((k) => k.t === key);
      if ((r.res || {})[stage] !== undefined || l.some((k) => k.s.first === undefined)) return;
      r.res = r.res || {}; r.res[stage] = h.finish(id, stage, l.map((k) => !!k.s.first), l.flatMap((k) => k.s.mis || []));
    }
    // Counts an answer once: the first one. Asking for the correction before answering is not a right answer.
    function first(it, ok, mis) {
      if (it.s.first !== undefined) return;
      const q = Q[it.q]; it.s.first = ok; if (mis) it.s.mis = (it.s.mis || []).concat(mis);
      h.record(q, ok, mis, q.stage);
      if (it.t === 'fix') return;
      if (!ok && mis) {
        const r = run(), n = r.q.filter((k) => k.t === 'fix').length, used = r.q.filter((k) => k.q).map((k) => k.q), f = n < 3 && repair(S, id, mis, used);
        if (f) r.q.splice(r.i + 1, 0, { t: 'fix', q: f.id, s: {} });
      }
      settle(q.stage);
    }
    function go(d) { const r = run(); r.i = Math.max(0, Math.min(r.q.length - 1, r.i + d)); if (cur().t === 'end' && !r.done) { r.done = Date.now(); const l = db().log, x = l[id] || { n: 0 }; l[id] = { n: x.n + 1, at: r.done }; } h.save(); draw(true); }
    function act(name, arg) {
      const it = cur(), s = it.s, q = it.q && Q[it.q];
      if (name === 'next' || name === 'skip') return go(1);
      if (name === 'open' || name === 'gate') { s[name] = true; s.none = false; }
      else if (name === 'sel') s.sel = Number(arg);
      else if (name === 'grade') { h.grade(it.r, arg); return go(1); }
      else if (name === 'keep') { h.flash(t('kept')); return go(1); }
      else if (name === 'simdone') s.done = true;
      else if (name === 'ex') s.child = arg === 'child';
      else if (name === 'hint') s.h = (s.h || 0) + 1;
      else if (name === 'none') { s.gate = false; s.none = true; s.sel = undefined; }
      else if (name === 'sol') { first(it, false, null); s.sol = true; }
      else if (name === 'redo') { db().open[id] = { at: Date.now(), i: 0, q: plan(S, id, h.state().recall) }; h.save(); return draw(true); }
      else if (name === 'check') {
        if (s.sel === undefined) return;
        const ok = s.sel === q.answer, m = ok ? null : q.options[s.sel].mis;
        first(it, ok, m);
        if (ok) s.ok = true; else { s.bad = (s.bad || []).concat(s.sel); s.sel = undefined; if (it.t === 'paper' || it.t === 'transfer') s.gate = false; if (s.bad.length >= 3) s.sol = true; }
      }
      h.save(); draw(false, name);
    }
    function draw(top, name) {
      if (off) { off(); off = null; }
      if (!host) return;
      const r = run(), it = cur(), [title, body] = D[it.t](it), n = r.q.length, seen = host.querySelector('.ps-side'), y = window.scrollY;
      host.innerHTML = `<section class="ps at-${it.t}"><header class="ps-top"><a class="text-link" href="#/overview">${t('quit')}</a><p class="ps-where"><b>${t('g_' + it.t)}</b> <span>${h.num(id)}. ${h.title(id)}</span></p><p class="ps-n">${r.i + 1}/${n}</p><div class="ps-line" role="progressbar" aria-valuemin="1" aria-valuemax="${n}" aria-valuenow="${r.i + 1}" aria-label="${t('step', { i: r.i + 1, n })}">${r.q.map((k, i) => `<i class="${i < r.i ? 'is-done' : i === r.i ? 'is-cur' : ''}${k.t === 'fix' ? ' is-fix' : ''}"></i>`).join('')}</div></header>
        <h1 class="su-h1 ps-title" tabindex="-1">${title}</h1>${body}</section>`;
      typeset(host);
      const box = it.t === 'sim' && host.querySelector('#ps-sim');
      if (box) { const x = exploreOf(S, id), s = it.s; off = root.BP_SIM.mount(box, x.sim, s, { t, typeset, lang, keep: h.save, note: x.note ? L(x.note) : t('s_model'), onMove: (k, by) => { if (!s.moved && k === x.ask.k && by > 0) { s.moved = true; h.save(); const b = host.querySelector('[data-p="simdone"]'); if (b) b.disabled = false; const f = host.querySelector('#ps-first'); if (f) f.hidden = true; } } }); }
      if (top) { host.querySelector('h1').focus({ preventScroll: true }); window.scrollTo(0, 0); return; }
      window.scrollTo(0, y);
      if (!seen) return;
      const f = name === 'sel' ? host.querySelector('.ps-opt.is-picked') : host.querySelector('.ps-side .button:not([disabled]), .ps-side .ps-opt');
      if (f) f.focus({ preventScroll: true });
      const fb = name !== 'sel' && host.querySelector('.ps-side'); if (fb && ['check', 'gate', 'sol'].includes(name) && fb.getBoundingClientRect().top < 0) fb.scrollIntoView({ block: 'start' });
    }
    function onClick(e) { const b = e.target.closest('[data-p]'); if (!b || !host.contains(b) || b.disabled) return; const [n, a] = b.dataset.p.split(':'); act(n, a); }
    function onChange(e) { const k = e.target.dataset.tick; if (k === undefined) return; const s = cur().s, i = Number(k); s.tick = (s.tick || []).filter((x) => x !== i).concat(e.target.checked ? i : []); h.save(); }
    return {
      mount(el, cid) {
        if (!S.concepts[cid]) return false;
        host = el; id = cid;
        const r = run(); if (!usable(r) || r.done) { db().open[id] = { at: Date.now(), i: 0, q: plan(S, id, h.state().recall) }; h.save(); }
        host.addEventListener('click', onClick); host.addEventListener('change', onChange);
        document.body.classList.add('ps-on'); draw(true); return true;
      },
      stop() { if (off) { off(); off = null; } host = null; document.body.classList.remove('ps-on'); },
      status(cid) { const r = db().open[cid]; return usable(r) && !r.done && r.i > 0 ? 'open' : db().log[cid] ? 'done' : 'new'; },
      label(cid) { return t({ open: 'resume', done: 'again', new: 'start' }[this.status(cid)]); },
      last() { const o = db().open; return Object.keys(o).filter((k) => usable(o[k]) && !o[k].done && o[k].i > 0).sort((a, b) => o[b].at - o[a].at)[0] || null; },
      stepsLabel: () => t('steps')
    };
  }
  root.BP_SESSION = { create, plan, repair, exploreOf, promptFor, UI };
})(typeof window !== 'undefined' ? window : globalThis);
