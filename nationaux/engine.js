/* BleuPanda · Pro in Analyse. National exam questions worked on paper, with a diagnosis of each mistake.
   No exercise text here: everything comes from data/<id>.json (format: nationaux/README.md).
   Reused: the help panel of the lessons (suites/tutor.js), the number reader of the teacher's notebook (learn/notebook.js),
   the storage pattern bleuupanda.<course>.v1 (so backup and synchronization work without a change).

   One question: think on paper → decisions (stages) → rebuild on paper → final check → correction → own marking.
   A wrong answer opens: kind of mistake → short diagnostic question → reminder of the concept really missing → small task → same stage again.
   A guess does not pay: some right choices ask for the reason, options are shuffled at each try, and only a run without a mistake
   and without help counts as « réussi seul ». */
(function (root) {
  'use strict';
  const read = (s) => root.BP_NOTEBOOK.parse(s);

  /* Concepts and mistakes shared by several exercises live in data/commun.json; an exercise can add its own */
  const join = (x, c) => Object.assign({}, x, { skills: Object.assign({}, c.skills, x.skills), errors: Object.assign({}, c.errors, x.errors) });

  /* ───────── Judging (no DOM) ───────── */
  function judge(st, a) {
    if (st.type === 'valeur') {
      const x = read(a); if (!x || Math.abs(x[1]) > 1e-9) return { r: 'bad' };
      if (Math.abs(x[0] - st.v) < (st.tol || 0.006)) return { r: 'ok' };
      const k = (st.traps || []).find((q) => Math.abs(q[0] - x[0]) < 0.006); return { r: 'ko', err: k ? k[1] : st.err, why: k && k[2] };
    }
    if (st.type === 'ordre') { let n = 0; while (n < a.length && a[n] === n) n += 1; return n === st.items.length ? { r: 'ok' } : { r: 'ko', err: st.err, placed: n }; }
    if (st.type === 'hypotheses') {
      const miss = st.o.find((o, i) => o.need && !a.includes(i)), more = st.o.find((o, i) => !o.need && a.includes(i));
      return miss || more ? { r: 'ko', err: (miss || more).err } : { r: 'ok' };
    }
    const o = (st.lines || st.o)[a]; return o.ok ? { r: 'ok' } : { r: 'ko', err: o.err };
  }
  const skillOf = (ex, q, st) => { const l = st.o || st.lines || [], e = st.err || (l.find((o) => o.err) || {}).err; return e ? ex.errors[e].skill : q.help.skill; };
  const level = (r) => (!r || !r.p ? 'new' : r.solo ? 'solo' : r.done ? (r.last === 'weak' ? 'weak' : 'helped') : 'open');
  function mix(n, seed) { const l = Array.from({ length: n }, (_, i) => i); let s = seed || 1; for (let i = n - 1; i > 0; i--) { s = (s * 16807 + 11) % 2147483647; const j = s % (i + 1); [l[i], l[j]] = [l[j], l[i]]; } return n > 1 && l.every((x, i) => x === i) ? l.reverse() : l; }

  const UI = {
    fr: { h: 'Pro in Analyse', p: 'Des questions du Bac national, travaillées sur ta feuille. Tu prends les décisions, tu écris la preuve, et chaque erreur est expliquée.', back: 'Retour', open: 'Commencer', cont: 'Continuer', redo: 'Refaire', pts: '{n} pts', ctx: 'Données de l’exercice', src: 'Sources',
      s_new: 'À faire', s_open: 'En cours', s_solo: 'Réussi seul', s_helped: 'Réussi avec aide', s_weak: 'À reprendre', stem: 'Énoncé', bar: 'Étape {i} sur {n}',
      think: 'Cherche d’abord sur ta feuille', thinkp: 'Recopie les données utiles et écris une première idée, même incomplète. Prends le temps qu’il te faut.', wrote: 'J’ai écrit une idée', check: 'Vérifier', next: 'Continuer', up: 'Monter', down: 'Descendre', num: 'Ta réponse', numh: 'Tu peux écrire 2/3, √2 ou 1,26.', bad: 'Je ne sais pas lire ce nombre. Exemple : 2/3', pick: 'Choisis une réponse.', why: 'Et la raison ?',
      ok: 'Exact.', ko: 'Pas encore.', placed: 'Bien placées depuis le début : {n}.', kind: 'Type d’erreur', cause: 'Cause possible', diag: 'Vérifions d’où ça vient', d_ok: 'Tu connais cette idée. L’erreur vient sans doute de la lecture ou de la rédaction, pas du concept.', d_ko: 'Voilà ce qui manque : {s}', remind: 'Rappel', small: 'Petite application', again: 'Revenir à l’étape', lesson: 'Ouvrir la leçon', reveal: 'On regarde ensemble', revealp: 'Trois essais sans succès : voici la réponse de cette étape. La question sera à reprendre plus tard.',
      paper: 'Reconstruis la solution', paperp: 'Ferme les étapes dans ta tête. Écris maintenant la solution complète sur ta feuille, comme le jour de l’examen.', did: 'Ma solution est écrite', final: 'Contrôle final', finalp: 'Un calcul de BleuPanda pour vérifier que ta solution tient. Il n’est pas dans le sujet.', skip: 'Voir la correction', corr: 'La correction', idea: 'L’idée', calcul: 'Calcul', justification: 'Justification', because: 'Pourquoi', other: 'Autre méthode', noff: 'Corrigé officiel non retrouvé. Correction rédigée par BleuPanda.', off: 'Éléments officiels', bareme: 'Le document officiel donne seulement les points.', crit: 'Ma copie contient', critp: 'Compare avec ta feuille et coche ce que tu as vraiment écrit. Pour toi seulement.', end: 'Terminer', nextq: 'Question suivante', all: 'Toutes les questions',
      e_solo: 'Réussi seul, sans erreur ni aide.', e_helped: 'Tu es arrivé au bout avec de l’aide ou après une erreur. Refais-la dans quelques jours pour la réussir seul.', e_weak: 'À reprendre dans quelques jours. Commence par la leçon indiquée.', fr: '', tutorL3: 'Rappel du concept', tutorTitle: 'Aide', tutorIntro: 'Commence par l’indice. Une aide utilisée est notée : la question comptera comme réussie avec aide.', tutorLocked: 'Ouvre d’abord l’explication guidée. Le rappel vient après.', tutorLast: 'Reviens à ta feuille et essaie encore.' },
    en: { h: 'Pro in Analyse', p: 'National exam questions, worked on your own paper. You make the decisions, you write the proof, and every mistake is explained.', back: 'Back', open: 'Start', cont: 'Continue', redo: 'Do it again', pts: '{n} pts', ctx: 'Given in the exercise', src: 'Sources',
      s_new: 'To do', s_open: 'In progress', s_solo: 'Done alone', s_helped: 'Done with help', s_weak: 'To do again', stem: 'Question', bar: 'Step {i} of {n}',
      think: 'Think on paper first', thinkp: 'Copy the useful data and write a first idea, even an incomplete one. Take the time you need.', wrote: 'I wrote an idea', check: 'Check', next: 'Continue', up: 'Move up', down: 'Move down', num: 'Your answer', numh: 'You can write 2/3, √2 or 1.26.', bad: 'I cannot read this number. Example: 2/3', pick: 'Choose an answer.', why: 'And the reason?',
      ok: 'Correct.', ko: 'Not yet.', placed: 'Correctly placed from the start: {n}.', kind: 'Kind of mistake', cause: 'Possible cause', diag: 'Let us find where it comes from', d_ok: 'You know this idea. The mistake probably comes from reading or writing, not from the concept.', d_ko: 'This is what is missing: {s}', remind: 'Reminder', small: 'Small task', again: 'Back to the step', lesson: 'Open the lesson', reveal: 'Let us look together', revealp: 'Three tries without success: here is the answer of this step. The question will have to be done again later.',
      paper: 'Rebuild the solution', paperp: 'Do not look back at the steps. Write the complete solution on your paper now, as in the exam.', did: 'My solution is written', final: 'Final check', finalp: 'A calculation by BleuPanda to check that your solution holds. It is not in the exam paper.', skip: 'See the correction', corr: 'Correction', idea: 'The idea', calcul: 'Calculation', justification: 'Justification', because: 'Why', other: 'Another method', noff: 'No official correction was found. Correction written by BleuPanda.', off: 'Official elements', bareme: 'The official document only gives the points.', crit: 'My paper contains', critp: 'Compare with your paper and tick what you really wrote. Only for you.', end: 'Finish', nextq: 'Next question', all: 'All questions',
      e_solo: 'Done alone, without a mistake or help.', e_helped: 'You reached the end with help or after a mistake. Do it again in a few days to succeed alone.', e_weak: 'Do it again in a few days. Start with the lesson shown.', fr: 'The exercise stays in French, as in class.', tutorOpen: 'I don’t understand', tutorL1: 'Hint', tutorL2: 'Guided explanation', tutorL3: 'Concept reminder', tutorTitle: 'Help', tutorIntro: 'Start with the hint. Help is recorded: the question will count as done with help.', tutorLocked: 'Open the guided explanation first. The reminder comes after.', tutorLast: 'Go back to your paper and try again.' },
    ar: { h: 'Pro in Analyse', p: 'أسئلة من الامتحان الوطني، تشتغل عليها فوق ورقتك. أنت تقرر وتكتب البرهان، وكل خطأ له تفسير.', back: 'رجوع', open: 'ابدأ', cont: 'تابع', redo: 'أعد المحاولة', pts: '{n} ن', ctx: 'معطيات التمرين', src: 'المصادر',
      s_new: 'لم يبدأ', s_open: 'في الطريق', s_solo: 'أنجزته وحدك', s_helped: 'أنجزته بمساعدة', s_weak: 'يحتاج إعادة', stem: 'السؤال', bar: 'المرحلة {i} من {n}',
      think: 'ابحث أولا على ورقتك', thinkp: 'انقل المعطيات المفيدة واكتب فكرة أولى، ولو ناقصة. خذ وقتك.', wrote: 'كتبت فكرة', check: 'تحقق', next: 'تابع', up: 'إلى أعلى', down: 'إلى أسفل', num: 'جوابك', numh: 'يمكنك كتابة 2/3 أو √2 أو 1,26.', bad: 'لم أستطع قراءة هذا العدد. مثال: 2/3', pick: 'اختر جوابا.', why: 'وما السبب؟',
      ok: 'صحيح.', ko: 'ليس بعد.', placed: 'المرتبة جيدا من البداية: {n}.', kind: 'نوع الخطأ', cause: 'السبب المحتمل', diag: 'لنبحث عن مصدر الخطأ', d_ok: 'أنت تعرف هذه الفكرة. الخطأ غالبا من القراءة أو الصياغة، لا من المفهوم.', d_ko: 'هذا ما ينقصك: {s}', remind: 'تذكير', small: 'تطبيق صغير', again: 'عد إلى المرحلة', lesson: 'افتح الدرس', reveal: 'لننظر معا', revealp: 'ثلاث محاولات دون نجاح: هذا جواب هذه المرحلة. سيبقى السؤال للإعادة لاحقا.',
      paper: 'أعد بناء الحل', paperp: 'لا ترجع إلى المراحل. اكتب الآن الحل كاملا على ورقتك، كما في يوم الامتحان.', did: 'كتبت الحل', final: 'التحقق النهائي', finalp: 'حساب من BleuPanda للتأكد من حلك. ليس من نص الامتحان.', skip: 'أظهر التصحيح', corr: 'التصحيح', idea: 'الفكرة', calcul: 'حساب', justification: 'تعليل', because: 'لماذا', other: 'طريقة أخرى', noff: 'لم نجد تصحيحا رسميا. هذا التصحيح من إعداد BleuPanda.', off: 'عناصر رسمية', bareme: 'الوثيقة الرسمية تعطي النقط فقط.', crit: 'ورقتي تتضمن', critp: 'قارن مع ورقتك وأشر على ما كتبته فعلا. لك وحدك.', end: 'إنهاء', nextq: 'السؤال التالي', all: 'كل الأسئلة',
      e_solo: 'أنجزته وحدك، دون خطأ ودون مساعدة.', e_helped: 'وصلت إلى النهاية بمساعدة أو بعد خطأ. أعده بعد أيام لتنجزه وحدك.', e_weak: 'أعده بعد أيام. ابدأ بالدرس المقترح.', fr: 'نص التمرين يبقى بالفرنسية، كما في القسم.', tutorOpen: 'لم أفهم', tutorClose: 'إغلاق المساعدة', tutorL1: 'تلميح', tutorL2: 'شرح موجه', tutorL3: 'تذكير بالمفهوم', tutorTitle: 'المساعدة', tutorIntro: 'ابدأ بالتلميح. المساعدة تسجل: سيحسب السؤال منجزا بمساعدة.', tutorHintOf: 'تلميح {i} من {n}', tutorNextHint: 'التلميح التالي', tutorStepOf: 'خطوة {i} من {n}', tutorNextStep: 'الخطوة التالية', tutorThink: 'فكر', tutorCheck: 'تحقق من جوابي', tutorLocked: 'افتح أولا الشرح الموجه. التذكير يأتي بعده.', tutorLast: 'عد إلى ورقتك وحاول مرة أخرى.' }
  };
  const TU = { fr: { tutorOpen: 'Je ne comprends pas', tutorClose: 'Fermer l’aide', tutorL1: 'Indice', tutorL2: 'Explication guidée', tutorHintOf: 'Indice {i} sur {n}', tutorNextHint: 'Indice suivant', tutorStepOf: 'Étape {i} sur {n}', tutorNextStep: 'Étape suivante', tutorThink: 'À toi de réfléchir', tutorCheck: 'Vérifier ma réponse' }, en: { tutorClose: 'Close help', tutorHintOf: 'Hint {i} of {n}', tutorNextHint: 'Next hint', tutorStepOf: 'Step {i} of {n}', tutorNextStep: 'Next step', tutorThink: 'Think', tutorCheck: 'Check my answer' } };

  /* ───────── Screens ───────── */
  function create(h) {
    const t = (k, v) => { const l = h.lang() === 'ary' ? 'ar' : UI[h.lang()] ? h.lang() : 'fr'; let s = UI[l][k] !== undefined ? UI[l][k] : (TU[l] || {})[k] || UI.fr[k] || TU.fr[k] || ''; Object.keys(v || {}).forEach((x) => { s = s.split('{' + x + '}').join(v[x]); }); return s; };
    const db = h.state, rec = (id) => { const q = db().questions; return q[id] || (q[id] = {}); }, btn = (a, txt, ghost) => `<button type="button" class="button ${ghost ? 'su-button-ghost' : 'button-primary'}" data-n="${a}">${txt}</button>`;
    const F = (s, tag) => `<${tag || 'div'} lang="fr" dir="ltr" class="nx-fr">${s}</${tag || 'div'}>`, pts = (n) => t('pts', { n: h.lang() === 'en' ? n : String(n).replace('.', ',') }).replace(/s$/, n < 2 ? '' : 's');
    let ex = null, q = null, msg = '';
    const stages = () => q.stages, at = () => rec(q.id), link = (k) => { const s = ex.skills[k]; return `../${s.course}/index.html#/session/${s.c}`; };
    function mark(k, bad) { const s = ex.skills[k], id = `${s.course}.${s.c}`, m = db().skills, x = m[id] || (m[id] = { n: 0, w: 0, course: s.course, c: s.c }); x.n += 1; if (bad) x.w += 1; x.at = Date.now(); }
    const start = (r) => { const old = { solo: r.solo, runs: r.runs || 0, last: r.last, done: r.done }; Object.keys(r).forEach((k) => delete r[k]); Object.assign(r, old, { p: 'think', i: 0, w: 0, err: 0, help: {}, crit: {}, seed: 1 + Date.now() % 9973 }); };

    function options(st, name, multi) {
      const l = st.lines || st.o, ord = st.lines ? l.map((_, i) => i) : mix(l.length, at().seed + name.length + at().err * 7);
      return `<div class="su-options" role="group">${ord.map((i, k) => `<label class="su-option"><input type="${multi ? 'checkbox' : 'radio'}" name="${name}" value="${i}"><span class="su-letter">${st.lines ? k + 1 : multi ? '' : 'ABCD'[k]}</span>${F(l[i].t, 'span')}</label>`).join('')}</div>`;
    }
    const number = () => `<label class="nx-num"><span>${t('num')}</span><input type="text" id="nx-v" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" dir="ltr"><small>${t('numh')}</small></label>`;
    function order(st) { const r = at(); if (!r.ord || r.ord.length !== st.items.length) r.ord = mix(st.items.length, r.seed + r.i + r.err); return `<ol class="nx-order">${r.ord.map((x, k) => `<li>${F(st.items[x], 'span')}<span class="nx-move"><button type="button" data-n="up:${k}" aria-label="${t('up')} ${k + 1}"${k ? '' : ' disabled'}>↑</button><button type="button" data-n="down:${k}" aria-label="${t('down')} ${k + 1}"${k < r.ord.length - 1 ? '' : ' disabled'}>↓</button></span></li>`).join('')}</ol>`; }
    const body = (st) => (st.type === 'valeur' || st.v !== undefined ? number() : st.type === 'ordre' ? order(st) : options(st, 'nx', st.type === 'hypotheses'));
    const answer = (st) => (st.show ? st.show : st.type === 'ordre' ? `<ol>${st.items.map((x) => `<li>${x}</li>`).join('')}</ol>` : `<ul>${(st.lines || st.o).filter((o) => o.ok || o.need).map((o) => `<li>${o.t}</li>`).join('')}</ul>`);
    const note = () => (msg ? `<p class="su-fb su-fb-warn" role="status">${msg}</p>` : '');
    const good = (txt) => `<div class="su-fb su-fb-ok" role="status" tabindex="-1" id="nx-fb"><p><strong>${t('ok')}</strong></p>${F(txt)}</div><div class="su-actions">${btn('next', t('next'))}</div>`;

    function repair(r) {
      const f = r.fix, e = ex.errors[f.e], s = ex.skills[f.s || e.skill];
      const top = `<div class="su-fb su-fb-ko" role="status" tabindex="-1" id="nx-fb"><p><strong>${t('ko')}</strong>${f.placed !== undefined ? ' ' + t('placed', { n: f.placed }) : ''}</p>${f.why ? F(f.why) : ''}<p><b>${t('kind')}</b> · ${F(e.type, 'span')}</p><p><b>${t('cause')}</b> · ${F(e.cause, 'span')}</p></div>`;
      if (f.k === 'diag') return `${top}<h3 class="su-h3">${t('diag')}</h3>${F(e.diag.q)}${options(e.diag, 'nx-diag')}${note()}<div class="su-actions">${btn('diag', t('check'))}</div>`;
      if (f.k === 'known') return `<div class="su-fb su-fb-ok" role="status" tabindex="-1" id="nx-fb"><p>${t('d_ok')}</p></div><h3 class="su-h3">${t('remind')}</h3>${F(s.rappel)}<div class="su-actions">${btn('return', t('again'))}</div>`;
      if (f.k === 'reveal') return `<div class="su-fb su-fb-sol" role="status" tabindex="-1" id="nx-fb"><p><strong>${t('reveal')}</strong></p><p>${t('revealp')}</p>${F(answer(f.st === 'final' ? q.final : f.st === 'why' ? stages()[r.i].why : stages()[r.i]))}${F((f.st === 'final' ? q.final : f.st === 'why' ? stages()[r.i].why : stages()[r.i]).ok)}</div><div class="su-actions">${btn('revealed', t('next'))}</div>`;
      const les = `<a class="text-link" href="${link(f.s)}">${t('lesson')} : ${F(s.title, 'span')}</a>`;
      if (f.k === 'fixed') return `<div class="su-fb ${f.ok ? 'su-fb-ok' : 'su-fb-ko'}" role="status" tabindex="-1" id="nx-fb"><p><strong>${f.ok ? t('ok') : t('ko')}</strong></p>${f.why ? F(f.why) : ''}${F(s.fix.sol)}</div><p>${f.ok ? '' : les}</p><div class="su-actions">${btn('return', t('again'))}</div>`;
      return `<div class="su-fb su-fb-warn" role="status" tabindex="-1" id="nx-fb"><p><strong>${t('d_ko', { s: F(s.title, 'span') })}</strong></p>${F(s.rappel)}<p>${les}</p></div><h3 class="su-h3">${t('small')}</h3>${F(s.fix.q)}${body(s.fix)}${note()}<div class="su-actions">${btn('fix', t('check'))}</div>`;
    }
    function work(r) {
      if (r.fix) return repair(r);
      if (r.p === 'think') return `<h2 class="su-h2">${t('think')}</h2><p>${t('thinkp')}</p>${F(q.think, 'div')}<div class="su-actions">${btn('wrote', t('wrote'))}</div>`;
      if (r.p === 'stage') {
        const st = stages()[r.i];
        if (r.good) return `<h2 class="su-h2">${F(st.goal, 'span')}</h2>${good(r.why ? st.why.ok : st.ok)}`;
        const w = r.why ? st.why : st;
        return `<h2 class="su-h2">${r.why ? t('why') : F(st.goal, 'span')}</h2>${F(w.q)}${body(w)}${note()}<div class="su-actions">${btn('check', t('check'))}</div>`;
      }
      if (r.p === 'paper') return `<h2 class="su-h2">${t('paper')}</h2><p>${t('paperp')}</p><div class="su-actions">${btn('did', t('did'))}</div>`;
      if (r.p === 'final') return r.good ? `<h2 class="su-h2">${t('final')}</h2>${good(q.final.ok)}` : `<h2 class="su-h2">${t('final')}</h2><p class="su-muted">${t('finalp')}</p>${F(q.final.q)}${number()}${note()}<div class="su-actions">${btn('check', t('check'))}${btn('skip', t('skip'), 1)}</div>`;
      const c = q.correction, i = ex.questions.indexOf(q), nx = ex.questions[i + 1], lv = level(r);
      return `<h2 class="su-h2">${t('corr')}</h2><div class="su-note">${q.official.kind === 'absent' ? t('noff') : q.official.kind === 'bareme' ? t('bareme') : `<b>${t('off')}</b>${F(q.official.text)}`}</div><p><b>${t('idea')}</b></p>${F(c.idea)}
        <ol class="nx-corr">${c.lines.map((l) => `<li class="is-${l[0]}"><b>${t(l[0])}</b>${F(l[1])}<p class="nx-why"><i>${t('because')}</i> ${F(l[2], 'span')}</p></li>`).join('')}</ol>${c.figure ? `<img class="nx-fig" src="${c.figure.src}" alt="${c.figure.alt}" width="${c.figure.w}" height="${c.figure.h}" loading="lazy">` : ''}${c.other ? `<details class="nx-other"><summary>${t('other')}</summary>${F(c.other)}</details>` : ''}
        <h3 class="su-h3">${t('crit')}</h3><p class="su-muted">${t('critp')}</p><div class="nx-crit">${q.crit.map((x, k) => `<label><input type="checkbox" data-crit="${k}"${r.crit[k] ? ' checked' : ''}>${F(x, 'span')}</label>`).join('')}</div>
        ${r.p === 'end' ? `<div class="su-fb ${r.last === 'solo' ? 'su-fb-ok' : 'su-fb-warn'}" role="status" tabindex="-1" id="nx-fb"><p><strong>${t('s_' + r.last)}</strong></p><p>${t('e_' + r.last)}</p>${r.last === 'weak' && r.miss ? `<p><a class="text-link" href="${link(r.miss)}">${t('lesson')} : ${F(ex.skills[r.miss].title, 'span')}</a></p>` : ''}</div><div class="su-actions">${nx ? `<a class="button button-primary" href="#/${ex.id}/${nx.id.split('-').pop()}">${t('nextq')}</a>` : ''}<a class="button su-button-ghost" href="#/${ex.id}">${t('all')}</a>${btn('redo', t('redo'), 1)}</div>` : `<div class="su-actions">${btn('end', t('end'))}</div>`}<span hidden data-level="${lv}"></span>`;
    }
    const position = (r) => ({ think: 1, stage: 2 + r.i, paper: 2 + stages().length, final: 3 + stages().length, corr: 4 + stages().length, end: 4 + stages().length }[r.p]);
    function question(host, x, one) {
      ex = x; q = one; const r = at(); if (!r.p) start(r);
      const n = 4 + stages().length, i = position(r);
      host.innerHTML = `<header class="nx-top"><a class="text-link" href="#/${ex.id}">${t('back')}</a><p>${ex.year} · ${F(ex.session, 'span')} · ${F(q.num, 'span')}</p><p class="su-muted">${t('bar', { i, n })}</p><div class="su-bar-track" role="progressbar" aria-label="${t('bar', { i, n })}" aria-valuemin="1" aria-valuemax="${n}" aria-valuenow="${i}"><span style="width:${Math.round(i / n * 100)}%"></span></div></header>
        <div class="nx-split"><section class="nx-sheet" aria-label="${t('stem')}"><h1 class="nx-h" tabindex="-1">${F(q.short, 'span')}</h1>${q.before ? F(q.before) : ''}<div class="nx-stem"><b>${t('stem')}</b> <span class="su-muted">${pts(q.points)}</span>${F(q.stem)}</div><details${r.p === 'think' ? ' open' : ''}><summary>${t('ctx')}</summary>${ex.context.map((c) => F(c)).join('')}</details></section>
        <section class="nx-work">${work(r)}${!r.fix && !r.good && ['think', 'stage', 'paper', 'final'].includes(r.p) ? '<div class="su-tutor-slot" id="nx-tutor"></div>' : ''}</section></div>`;
      const slot = host.querySelector('#nx-tutor');
      if (slot) {
        const H = q.help, u = r.help, s = ex.skills[H.skill];
        const seen = () => { if (u.open && !r.helped) { r.helped = true; h.save(); } if (u.open && u.level === 2) u.two = true; };
        slot.addEventListener('click', seen, true);                       // what was open before this click
        root.BleuTutor.mount(slot, { hints: H.hints, guidedSteps: H.steps.map((k) => ({ text: k[0], check: { q: k[1], a: k[2] } })), completeSolution: `<strong>${s.title}</strong><p>${s.rappel}</p>` }, { L: (z) => F(z, 'span'), t, typeset: h.typeset, ui: u, canSolve: () => !!u.two });
        slot.addEventListener('click', seen);
      }
      h.typeset(host); msg = '';
    }
    function list(host, all) {
      host.innerHTML = `<header class="nx-head"><h1 class="su-h1" tabindex="-1">${t('h')}</h1><p>${t('p')}</p>${t('fr') ? `<p class="su-muted">${t('fr')}</p>` : ''}</header><ul class="nx-list">${all.map((x) => { const l = x.questions.map((k) => level(db().questions[k.id])), solo = l.filter((k) => k === 'solo').length; return `<li><a href="#/${x.id}"><b>${x.year} · ${F(x.session, 'span')}</b><strong>${F(x.title, 'span')}</strong><span class="su-muted">${F(x.exercise, 'span')} · ${pts(x.points)} · ${t('s_solo')} : ${solo}/${x.questions.length}</span></a></li>`; }).join('')}</ul>`;
      h.typeset(host);
    }
    function exercise(host, x) {
      ex = x;
      host.innerHTML = `<header class="nx-head"><a class="text-link" href="#/">${t('back')}</a><h1 class="su-h1" tabindex="-1">${F(x.title, 'span')}</h1><p>${F(`Bac national ${x.year}, session de ${x.session} · ${x.exercise} · ${x.track}`, 'span')}</p></header>
        <div class="su-panel"><h2 class="su-h2">${t('ctx')}</h2>${x.context.map((c) => F(c)).join('')}</div>
        <ol class="nx-qs">${x.questions.map((k) => { const s = level(db().questions[k.id]); return `<li><a class="is-${s}" href="#/${x.id}/${k.id.split('-').pop()}"><b>${F(k.num, 'span')}</b><span>${F(k.short, 'span')}</span><small>${pts(k.points)}</small><em>${t('s_' + s)}</em></a></li>`; }).join('')}</ol>
        <details class="nx-src"><summary>${t('src')}</summary>${F(x.sources.subject)}${F(x.sources.correction)}</details>`;
      h.typeset(host);
    }

    /* ───────── Actions ───────── */
    function wrong(r, where, j) {
      r.err += 1; r.w += 1; r.ord = null;
      r.fix = r.w >= 3 ? { k: 'reveal', st: where, e: j.err } : { k: 'diag', e: j.err, st: where, why: j.why, placed: j.placed };
      if (r.w >= 3) { r.weak = true; r.miss = r.miss || ex.errors[j.err].skill; mark(ex.errors[j.err].skill, true); }
    }
    function forward(r) { r.good = false; r.why = false; r.w = 0; r.ord = null; r.fix = null; if (r.p === 'final') r.p = 'corr'; else if (r.i < stages().length - 1) r.i += 1; else r.p = 'paper'; }
    function right(r, st) { if (!r.w) mark(skillOf(ex, q, st), false); if (st.why && !r.why) { r.why = true; r.w = 0; r.err += 0; r.seed += 3; return; } r.good = true; }
    const picked = (host, name) => [...host.querySelectorAll(`input[name="${name}"]:checked`)].map((x) => Number(x.value));
    function given(host, st, name) { if (st.type === 'valeur' || st.v !== undefined) { const v = host.querySelector('#nx-v').value; return v.trim() ? v : null; } if (st.type === 'ordre') return at().ord; const l = picked(host, name); return st.type === 'hypotheses' ? (l.length ? l : null) : l.length ? l[0] : null; }
    function act(host, name) {
      const r = at(), [a, b] = name.split(':');
      if (a === 'wrote') { r.p = 'stage'; r.i = 0; }
      else if (a === 'up' || a === 'down') { const i = Number(b), j = a === 'up' ? i - 1 : i + 1; [r.ord[i], r.ord[j]] = [r.ord[j], r.ord[i]]; h.save(); return `[data-n="${a}:${j}"]:not([disabled]), [data-n="${a === 'up' ? 'down' : 'up'}:${j}"]`; }
      else if (a === 'check') {
        const st = r.p === 'final' ? Object.assign({ type: 'valeur' }, q.final) : r.why ? stages()[r.i].why : stages()[r.i], v = given(host, st, 'nx'); if (v === null) { msg = t('pick'); return '#nx-v, .nx-work input'; }
        const j = judge(st, v); if (j.r === 'bad') { msg = t('bad'); return '#nx-v'; }
        if (j.r === 'ok') { if (r.p === 'final') { if (!r.w) mark(skillOf(ex, q, st), false); r.good = true; } else right(r, st); } else wrong(r, r.p === 'final' ? 'final' : r.why ? 'why' : 'stage', j);
      } else if (a === 'diag') {
        const e = ex.errors[r.fix.e], v = picked(host, 'nx-diag'); if (!v.length) { msg = t('pick'); return '.nx-work input'; }
        const o = e.diag.o[v[0]]; if (o.ok) { r.fix.k = 'known'; r.fix.s = e.skill; } else { r.fix.k = 'rappel'; r.fix.s = o.skill; r.miss = r.miss || o.skill; mark(o.skill, true); }
      } else if (a === 'fix') {
        const f = ex.skills[r.fix.s].fix, st = f.v !== undefined ? { type: 'valeur', v: f.v, traps: f.traps.map((k) => [k[0], '', k[1]]) } : f, v = given(host, st, 'nx'); if (v === null) { msg = t('pick'); return '#nx-v, .nx-work input'; }
        const j = judge(st, v); if (j.r === 'bad') { msg = t('bad'); return '#nx-v'; }
        r.fix.k = 'fixed'; r.fix.ok = j.r === 'ok'; r.fix.why = j.why; mark(r.fix.s, j.r !== 'ok');
      } else if (a === 'return') { r.fix = null; r.seed += 5; }
      else if (a === 'revealed' || a === 'next') forward(r);
      else if (a === 'did') r.p = 'final';
      else if (a === 'skip') { r.weak = true; r.w = 0; r.p = 'corr'; }
      else if (a === 'end') { r.last = r.weak ? 'weak' : r.err || r.helped ? 'helped' : 'solo'; if (r.last === 'solo') r.solo = true; r.done = true; r.runs = (r.runs || 0) + 1; r.at = Date.now(); r.p = 'end'; }
      else if (a === 'redo') start(r);
      h.save(); return a === 'redo' ? 'h1' : '#nx-fb, .nx-work h2';
    }
    function tick(k, on) { at().crit[k] = on; h.save(); }
    return { t, list, exercise, question, act, tick };
  }
  root.BP_NATIONAL = { join, create, judge, level, mix, skillOf, UI };
})(typeof window !== 'undefined' ? window : globalThis);
