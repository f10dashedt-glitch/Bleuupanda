/* BleuPanda · "Cahier du prof": the teacher's own examples, applications and proofs, worked on paper beside the screen.
   Only for courses that provide S.notebook = { groups: [{ id, title, ids }], items: { id: item } }. Data only: no text of a course is written here.

   item = { page, type: 'ex' | 'app' | 'demo', c: conceptId, own: true when the correction is not in the notebook, title, stem,
            flag?  (what could not be read with certainty),
            notion (the tool), see (how to recognise the situation), goal, todo: [..], hints: [..],
            parts: [{ l: label, v: [re, im], traps: [[re, im, 'idea' | 'calc', text]] }],
sol: [[line, why it is allowed]], crit: [..], variant: { stem, hint, parts, sol } }
   bp: true: an item written by BleuPanda, not found in the notebook (page = its number in the workshop).
   S.notebook.real = true: a course without complex numbers (no key i, other examples). part.tol: accepted difference (default 0.006), for values read on a graph;
   page can be a text { fr, en, ar } when the page number is not visible on the photo (« Unité 3 »).
   part.u: unit shown after the box.  S.notebook.book = 'livret': the source is a printed booklet, not the teacher's notebook; 'serie': a set of exercises.
   Order: statement → which tool? → paper (hints one at a time) → results checked → correction line by line → what blocked me → variant.
   The correction never opens before a try or an explicit request. State: state.book[id], kept with the course (ids are stable). */
(function (root) {
  'use strict';
  const UI = {
    fr: { bp: 'Atelier BleuPanda · {n}', bpSrc: 'Écrit par BleuPanda. Ce n’est pas dans le cahier.', tab: 'Cahier du prof', h: 'Le cahier du prof', p: 'Les exemples, applications et démonstrations de ton professeur. Tu cherches sur ta feuille ; l’écran guide, vérifie, puis corrige.', page: 'page {n} du cahier', ex: 'Exemple', app: 'Application', demo: 'Démonstration', s_new: 'à faire', s_run: 'commencé', s_ok: 'réussi', s_redo: 'à refaire', all: 'Toutes les applications', done: '{c} sur {n} réussis',
      own: 'Énoncé du professeur. La correction n’est pas dans le cahier : elle est rédigée ici.', theirs: 'Énoncé et résultat du cahier ; rédaction détaillée ici.', flag: 'Lecture du cahier à confirmer',
      q0: 'Avant de calculer : quel outil du cours vas-tu utiliser, et pourquoi ? Écris-le sur ta feuille.', tool: 'Comparer', notion: 'La notion', see: 'Comment reconnaître la situation', paper: 'Sur ma feuille', goal: 'Objectif', begin: 'Je commence', hint: 'Un indice ({i}/{n})', nohint: 'Tous les indices sont ouverts', lost: 'Je n’ai pas compris', course: 'Revoir ce point du cours', courseP: 'Relis l’outil ci-dessous. Si ce n’est pas clair, ouvre la leçon : ta place ici est gardée.', have: 'Ma rédaction est écrite', sol: 'Voir la correction',
      check: 'Vérifier', checkH: 'Tes résultats', checkP: 'Recopie les résultats de ta feuille. Tu peux écrire 1/2, √2, 3-2i.', empty: 'Écris un résultat dans chaque case.', bad: 'Je ne sais pas lire « {x} ». Exemple : -1/2+3i', ok: 'Exact.', ko: 'Ce n’est pas ce résultat.', idea: 'Erreur de compréhension', calc: 'Erreur de calcul', other: 'La méthode peut être bonne : relis d’abord les signes et i² = −1, ligne par ligne.', again: 'Je corrige sur ma feuille',
      corr: 'La correction', why: 'Pourquoi c’est permis', critH: 'Ma rédaction contient', critP: 'Coche ce que tu as vraiment écrit. Pour toi seulement.', blockH: 'Qu’est-ce qui t’a bloqué ?', b_none: 'Rien', b_idea: 'L’idée, la méthode', b_calc: 'Un calcul, un signe', b_write: 'La rédaction', r_none: 'Bien. La variante vérifie que la méthode est à toi.', r_idea: 'C’est la notion qu’il faut reprendre, pas le calcul.', r_calc: 'Ta méthode est bonne. Refais le calcul sans regarder, une ligne par étape.', r_write: 'Recopie la correction une fois, puis réécris-la feuille cachée, avec les phrases « donc », « car », « or ».',
      varB: 'La variante', varP: 'Même outil, autre énoncé. Cherche sur ta feuille.', vhint: 'Un indice', next: 'Application suivante', redo: 'Refaire', end: 'Application terminée.', endKo: 'À refaire dans quelques jours, sans aide.', back: 'Retour au cahier' },
    en: { bp: 'BleuPanda workshop · {n}', bpSrc: 'Written by BleuPanda. It is not in the notebook.', tab: 'Teacher’s notebook', h: 'The teacher’s notebook', p: 'Your teacher’s examples, applications and proofs. You search on your sheet; the screen guides, checks, then corrects.', page: 'notebook page {n}', ex: 'Example', app: 'Application', demo: 'Proof', s_new: 'to do', s_run: 'started', s_ok: 'done', s_redo: 'to redo', all: 'All the applications', done: '{c} of {n} done',
      own: 'The teacher’s statement. The correction is not in the notebook: it is written here.', theirs: 'Statement and result from the notebook; detailed write-up here.', flag: 'Notebook reading to confirm',
      q0: 'Before computing: which tool of the course will you use, and why? Write it on your sheet.', tool: 'Compare', notion: 'The notion', see: 'How to recognise the situation', paper: 'On my sheet', goal: 'Goal', begin: 'I start', hint: 'A hint ({i}/{n})', nohint: 'All hints are open', lost: 'I did not understand', course: 'Go back to this point of the course', courseP: 'Read the tool below again. If it is not clear, open the lesson: your place here is kept.', have: 'My work is written', sol: 'Show the correction',
      check: 'Check', checkH: 'Your results', checkP: 'Copy the results from your sheet. You can write 1/2, √2, 3-2i.', empty: 'Write a result in every box.', bad: 'I cannot read “{x}”. Example: -1/2+3i', ok: 'Correct.', ko: 'That is not the result.', idea: 'Understanding mistake', calc: 'Calculation mistake', other: 'The method may be right: first check the signs and i² = −1, line by line.', again: 'I correct my sheet',
      corr: 'The correction', why: 'Why this is allowed', critH: 'My write-up contains', critP: 'Tick what you really wrote. Only for you.', blockH: 'What blocked you?', b_none: 'Nothing', b_idea: 'The idea, the method', b_calc: 'A calculation, a sign', b_write: 'The write-up', r_none: 'Good. The variant checks that the method is yours.', r_idea: 'The notion needs another look, not the calculation.', r_calc: 'Your method is right. Redo the calculation without looking, one line per step.', r_write: 'Copy the correction once, then rewrite it with the sheet hidden, with “so”, “because”, “but”.',
      varB: 'The variant', varP: 'Same tool, another statement. Search on your sheet.', vhint: 'A hint', next: 'Next application', redo: 'Do it again', end: 'Application finished.', endKo: 'Do it again in a few days, without help.', back: 'Back to the notebook' },
    ar: { bp: 'ورشة BleuPanda · {n}', bpSrc: 'من إعداد BleuPanda وليس من الدفتر.', tab: 'دفتر الأستاذ', h: 'دفتر الأستاذ', p: 'أمثلة أستاذك وتطبيقاته وبراهينه. تبحث على ورقتك، والشاشة توجه وتتحقق ثم تصحح.', page: 'الصفحة {n} من الدفتر', ex: 'مثال', app: 'تطبيق', demo: 'برهان', s_new: 'للإنجاز', s_run: 'بدأ', s_ok: 'ناجح', s_redo: 'للإعادة', all: 'كل التطبيقات', done: '{c} من أصل {n}',
      own: 'نص الأستاذ. التصحيح غير موجود في الدفتر: كتب هنا.', theirs: 'النص والنتيجة من الدفتر، والتحرير المفصل هنا.', flag: 'قراءة تحتاج تأكيدا من الدفتر',
      q0: 'قبل الحساب: أي أداة من الدرس ستستعمل ولماذا؟ اكتبها على ورقتك.', tool: 'قارن', notion: 'المفهوم', see: 'كيف أتعرف على الوضعية', paper: 'على ورقتي', goal: 'الهدف', begin: 'أبدأ', hint: 'تلميح ({i}/{n})', nohint: 'كل التلميحات مفتوحة', lost: 'لم أفهم', course: 'راجع هذه النقطة من الدرس', courseP: 'أعد قراءة الأداة أسفله. إذا لم تكن واضحة افتح الدرس: مكانك هنا محفوظ.', have: 'كتبت جوابي', sol: 'أظهر التصحيح',
      check: 'تحقق', checkH: 'نتائجك', checkP: 'انقل النتائج من ورقتك. يمكنك كتابة 1/2 أو √2 أو 3-2i.', empty: 'اكتب نتيجة في كل خانة.', bad: 'لا أستطيع قراءة «{x}». مثال: ‎-1/2+3i', ok: 'صحيح.', ko: 'ليست هذه هي النتيجة.', idea: 'خطأ في الفهم', calc: 'خطأ في الحساب', other: 'قد تكون الطريقة صحيحة: راجع أولا الإشارات و i² = −1 سطرا سطرا.', again: 'أصحح على ورقتي',
      corr: 'التصحيح', why: 'لماذا يجوز ذلك', critH: 'يتضمن تحريري', critP: 'ضع علامة على ما كتبته فعلا. لك وحدك.', blockH: 'ما الذي أوقفك؟', b_none: 'لا شيء', b_idea: 'الفكرة أو الطريقة', b_calc: 'حساب أو إشارة', b_write: 'التحرير', r_none: 'جيد. التمرين المشابه يتأكد أن الطريقة صارت لك.', r_idea: 'يجب مراجعة المفهوم وليس الحساب.', r_calc: 'طريقتك صحيحة. أعد الحساب دون النظر، سطر لكل مرحلة.', r_write: 'انسخ التصحيح مرة، ثم أعد كتابته والورقة مخفية مع أدوات الربط «إذن»، «لأن»، «ولدينا».',
      varB: 'تمرين مشابه', varP: 'نفس الأداة ونص آخر. ابحث على ورقتك.', vhint: 'تلميح', next: 'التطبيق التالي', redo: 'أعد', end: 'انتهى التطبيق.', endKo: 'أعده بعد أيام قليلة دون مساعدة.', back: 'العودة إلى الدفتر' }
  };

  /* Same interface for a course of real numbers, and for a printed booklet. */
  const REAL = {
    fr: { checkP: 'Recopie les résultats de ta feuille. Tu peux écrire 1/2, √2, 0,5.', bad: 'Je ne sais pas lire « {x} ». Exemple : -1/2', other: 'La méthode peut être bonne : relis d’abord les signes, les puissances et les unités, ligne par ligne.' },
    en: { checkP: 'Copy the results from your sheet. You can write 1/2, √2, 0.5.', bad: 'I cannot read “{x}”. Example: -1/2', other: 'The method may be right: first check the signs, the powers and the units, line by line.' },
    ar: { checkP: 'انقل النتائج من ورقتك. يمكنك كتابة 1/2 أو √2 أو 0,5.', bad: 'لا أستطيع قراءة «{x}». مثال: ‎-1/2', other: 'قد تكون الطريقة صحيحة: راجع أولا الإشارات والقوى والوحدات سطرا سطرا.' }
  };
  const BOOKLET = {
    fr: { tab: 'Livret du prof', h: 'Le livret du prof', p: 'Les démonstrations et les exercices du livret de ton professeur. Tu cherches sur ta feuille ; l’écran guide, vérifie, puis corrige.', page: 'page {n} du livret', ex: 'Exercice', own: 'Situation du livret. Les cases y sont vides : la correction est rédigée ici.', theirs: 'Énoncé et résultat du livret ; rédaction détaillée ici.', flag: 'Lecture du livret à confirmer', back: 'Retour au livret' },
    en: { tab: 'Teacher’s booklet', h: 'The teacher’s booklet', p: 'The proofs and exercises of your teacher’s booklet. You search on your sheet; the screen guides, checks, then corrects.', page: 'booklet page {n}', ex: 'Exercise', own: 'Situation from the booklet. Its boxes are empty: the correction is written here.', theirs: 'Statement and result from the booklet; detailed write-up here.', flag: 'Booklet reading to confirm', back: 'Back to the booklet' },
    ar: { tab: 'كراسة الأستاذ', h: 'كراسة الأستاذ', p: 'براهين وتمارين كراسة أستاذك. تبحث على ورقتك، والشاشة توجه وتتحقق ثم تصحح.', page: 'الصفحة {n} من الكراسة', ex: 'تمرين', own: 'وضعية من الكراسة. الخانات فيها فارغة: التصحيح محرر هنا.', theirs: 'النص والنتيجة من الكراسة، والتحرير المفصل هنا.', flag: 'قراءة تحتاج تأكيدا من الكراسة', back: 'العودة إلى الكراسة' }
  };

  /* A set of exercises given by the teacher: page is the number of the exercise. */
  const SERIE = {
    fr: { tab: 'Série du prof', h: 'La série du prof', p: 'Des exercices choisis dans les séries de ton professeur, un pour chaque méthode. Tu cherches sur ta feuille ; l’écran guide, vérifie, puis corrige.', page: 'exercice {n}', ex: 'Série', all: 'Tous les exercices', own: 'Énoncé tiré de la série du professeur, resserré sur une méthode. La correction est rédigée ici.', theirs: 'Énoncé et résultats de la série du professeur, resserrés sur une méthode ; rédaction détaillée ici.', flag: 'Lecture de la série à confirmer', next: 'Exercice suivant', end: 'Exercice terminé.', back: 'Retour à la série' },
    en: { tab: 'Teacher’s exercises', h: 'The teacher’s exercises', p: 'Exercises chosen from your teacher’s sets, one for each method. You search on your sheet; the screen guides, checks, then corrects.', page: 'exercise {n}', ex: 'Set', all: 'All the exercises', own: 'Statement from the teacher’s set, focused on one method. The correction is written here.', theirs: 'Statement and results from the teacher’s set, focused on one method; detailed write-up here.', flag: 'Reading of the set to confirm', next: 'Next exercise', end: 'Exercise finished.', back: 'Back to the exercises' },
    ar: { tab: 'سلسلة الأستاذ', h: 'سلسلة الأستاذ', p: 'تمارين مختارة من سلاسل أستاذك، تمرين لكل طريقة. تبحث على ورقتك، والشاشة توجه وتتحقق ثم تصحح.', page: 'التمرين {n}', ex: 'سلسلة', all: 'كل التمارين', own: 'نص من سلسلة الأستاذ مركز على طريقة واحدة. التصحيح محرر هنا.', theirs: 'النص والنتائج من سلسلة الأستاذ مركزة على طريقة واحدة، والتحرير المفصل هنا.', flag: 'قراءة تحتاج تأكيدا من السلسلة', next: 'التمرين التالي', end: 'انتهى التمرين.', back: 'العودة إلى السلسلة' }
  };
  const BOOKS = { livret: BOOKLET, serie: SERIE };

  /* Reads a complex number written by hand: -1/2+3i, 2√5, i√3, (1+i)/2, 0,5. Returns [re, im] or null. */
  function parse(text) {
    const s = String(text).toLowerCase().replace(/\s+/g, '').replace(/,/g, '.').replace(/[−–—]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/sqrt|racine|rac/g, '√').replace(/²/g, '^2').replace(/^[a-z]=/, '');
    let p = 0; const fail = () => { throw new Error('x'); };
    const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], div = (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; if (!d) fail(); return mul(a, [b[0] / d, -b[1] / d]); };
    function atom() {
      const c = s[p];
      if (c === '(') { p += 1; const v = sum(); if (s[p] !== ')') fail(); p += 1; return pow(v); }
      if (c === '√') { p += 1; const v = atom(); if (Math.abs(v[1]) > 1e-12 || v[0] < 0) fail(); return [Math.sqrt(v[0]), 0]; }
      if (c === 'i') { p += 1; return pow([0, 1]); }
      const m = /^\d+(\.\d+)?|^\.\d+/.exec(s.slice(p)); if (!m) fail(); p += m[0].length; return pow([Number(m[0]), 0]);
    }
    function pow(v) { if (s[p] !== '^') return v; const m = /^\^(\d{1,2})/.exec(s.slice(p)); if (!m) fail(); p += m[0].length; let r = [1, 0]; for (let k = 0; k < Number(m[1]); k++) r = mul(r, v); return r; }
    function product() { let v = atom(); for (;;) { const c = s[p]; if (c === '*') { p += 1; v = mul(v, atom()); } else if (c === '/') { p += 1; v = div(v, atom()); } else if (c !== undefined && /[\d.(√i]/.test(c)) v = mul(v, atom()); else return v; } }
    function sum() { let g = 1; if (s[p] === '-' || s[p] === '+') { if (s[p] === '-') g = -1; p += 1; } let v = product(); v = [v[0] * g, v[1] * g]; while (s[p] === '+' || s[p] === '-') { const k = s[p] === '-' ? -1 : 1; p += 1; const w = product(); v = [v[0] + k * w[0], v[1] + k * w[1]]; } return v; }
    try { if (!s) return null; const v = sum(); return p === s.length && isFinite(v[0]) && isFinite(v[1]) ? v : null; } catch (e) { return null; }
  }
  const same = (a, b, tol) => Math.abs(a[0] - b[0]) < (tol || 0.006) && Math.abs(a[1] - b[1]) < (tol || 0.006);
  /* One answer: right, a known mistake (understanding or calculation), or an unknown one. */
  function judge(part, text) {
    const x = parse(text); if (!x) return { r: 'bad' };
    if (same(x, part.v, part.tol)) return { r: 'ok' };
    const k = (part.traps || []).find((q) => same(x, q)); return k ? { r: 'ko', kind: k[2], why: k[3] } : { r: 'ko', kind: '' };
  }

  function create(h) {
    const N = h.book, L = h.L, order = [].concat(...N.groups.map((g) => g.ids));
    const t = (k, v) => { const l = UI[h.lang()] ? h.lang() : h.lang() === 'ary' ? 'ar' : 'fr', u = Object.assign({}, UI[l], N.real && REAL[l], N.book && BOOKS[N.book][l]); let s = u[k] || UI.fr[k]; Object.keys(v || {}).forEach((x) => { s = s.split('{' + x + '}').join(v[x]); }); return s; };
    const all = () => { const s = h.state(); if (!s.book) s.book = {}; return s.book; }, rec = (id) => { const b = all(); if (!b[id]) b[id] = { s: 0, h: 0, a: {}, tries: 0, crit: {} }; return b[id]; };
    const esc = (x) => String(x || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const stat = (id) => { const r = all()[id]; return !r || (!r.s && !r.end) ? 'new' : r.end ? (r.end === 'ok' ? 'ok' : 'redo') : 'run'; };
    const from = (it) => (it.bp ? t('bp', { n: it.page }) : `${t(it.type)} · ${typeof it.page === 'object' ? L(it.page) : t('page', { n: it.page })}`);
    let host = null, cur = null, fb = null, vfb = null, lost = false;

    const list = () => `<section class="su-block nb"><h1 class="su-h1" tabindex="-1">${t('h')}</h1><p class="su-lead">${t('p')}</p><p class="su-muted">${t('done', { c: order.filter((i) => stat(i) === 'ok').length, n: order.length })}</p>
      ${N.groups.map((g) => `<h2 class="su-h2">${L(g.title)}</h2><ul class="nb-list">${g.ids.map((id) => { const it = N.items[id], st = stat(id); return `<li><a href="#/cahier/${id}"><span class="nb-kind">${from(it)}</span><strong>${L(it.title)}</strong><span class="nb-st nb-${st}">${t('s_' + st)}</span></a></li>`; }).join('')}</ul>`).join('')}
      ${N.next ? `<p class="su-note">${L(N.next)}</p>` : ''}</section>`;

    const say = (f) => (f ? `<div class="nb-fb nb-fb-${f.r === 'ok' ? 'ok' : 'ko'}" role="status">${f.html}</div>` : '');
    const boxes = (parts, vals, key) => `<div class="nb-in">${parts.map((q, i) => `<label><span>${L(q.l)}</span><input type="text" dir="ltr" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-f="${key}${i}" value="${esc(vals[key + i])}">${q.u ? `<span class="nb-unit" dir="ltr">${q.u}</span>` : ''}</label>`).join('')}</div>
      <div class="nb-keys" dir="ltr">${(N.real ? [',', '√', '-', '+', '/', '(', ')'] : ['i', '√', '-', '+', '/', '(', ')']).map((k) => `<button type="button" data-k="${k}">${k === '-' ? '−' : k}</button>`).join('')}</div>`;
    const btn = (a, label, main) => `<button type="button" class="button ${main ? 'button-primary' : 'su-button-ghost'}" data-b="${a}">${label}</button>`;
    const link = (a, label) => `<button type="button" class="ps-link" data-b="${a}">${label}</button>`;

    function item(id) {
      const it = N.items[id], r = rec(id), n = it.hints.length, tool = `<div class="nb-tool"><p><b>${t('notion')}</b></p>${L(it.notion)}<p><b>${t('see')}</b></p>${L(it.see)}</div>`;
      const left = `<div class="ps-sheet nb-stem" data-note="notebook/${id}/stem"><p class="ps-from">${from(it)}</p><div class="ps-stem" data-note-q>${L(it.stem)}</div></div>
        <p class="su-muted nb-src">${t(it.bp ? 'bpSrc' : it.own ? 'own' : 'theirs')}</p>${it.flag ? `<aside class="nb-flag"><b>${t('flag')}</b><p>${L(it.flag)}</p></aside>` : ''}
        ${r.s > 0 ? `<details class="ps-course"${lost ? ' open' : ''}><summary>${t('notion')}</summary>${tool}</details>` : ''}`;
      let right = '';
      if (r.s === 0) right = r.tool ? `${tool}<div class="su-actions">${btn('begin', t('begin'), 1)}<a class="text-link" href="#/session/${it.c}">${t('course')}</a></div>` : `<p class="ps-do">${t('q0')}</p><div class="su-actions">${btn('tool', t('tool'), 1)}</div>`;
      if (r.s === 1 || r.s === 2) {
        right = `<h2 class="su-h2">${t('paper')}</h2><p class="ps-do"><b>${t('goal')} :</b> ${L(it.goal)}</p><ol class="nb-todo">${it.todo.map((x) => `<li>${L(x)}</li>`).join('')}</ol>
          ${lost ? `<p class="su-note">${t('courseP')} <a class="text-link" href="#/session/${it.c}">${t('course')}</a></p>` : ''}
          ${r.h ? `<ol class="ps-hints">${it.hints.slice(0, r.h).map((x, i) => `<li><b>${t('hint', { i: i + 1, n })}</b>${L(x)}</li>`).join('')}</ol>` : ''}`;
        right += r.s === 1 ? `<div class="su-actions">${btn('have', t('have'), 1)}${r.h < n ? btn('hint', t('hint', { i: r.h + 1, n })) : `<span class="su-muted">${t('nohint')}</span>`}</div><div class="su-actions">${link('lost', t('lost'))}</div>`
          : `<h2 class="su-h2">${t('checkH')}</h2><p class="su-muted">${t('checkP')}</p>${boxes(it.parts, r.a, 'p')}${say(fb)}<div class="su-actions">${btn('check', t('check'), 1)}${r.h < n ? btn('hint', t('hint', { i: r.h + 1, n })) : ''}</div><div class="su-actions">${link('lost', t('lost'))}${link('sol', t('sol'))}</div>`;
      }
      if (r.s >= 3) {
        const v = it.variant;
        right = `${say(fb)}<h2 class="su-h2">${t('corr')}</h2><ol class="nb-sol">${it.sol.map(([a, b], i) => `<li data-note="notebook/${id}/step-${i + 1}"><div>${L(a)}</div><p class="nb-why"><b>${t('why')}</b> ${L(b)}</p></li>`).join('')}</ol>
          <fieldset class="nb-crit"><legend>${t('critH')}</legend><p class="su-muted">${t('critP')}</p>${it.crit.map((x, i) => `<label><input type="checkbox" data-c="${i}"${r.crit[i] ? ' checked' : ''}> <span>${L(x)}</span></label>`).join('')}</fieldset>
          <h3 class="su-h3">${t('blockH')}</h3><div class="nb-block">${['none', 'idea', 'calc', 'write'].map((k) => `<button type="button" class="button su-button-ghost" aria-pressed="${r.b === k}" data-b="b:${k}">${t('b_' + k)}</button>`).join('')}</div>
          ${r.b ? `<p class="su-note" role="status">${t('r_' + r.b)}${r.b === 'idea' ? ` <a class="text-link" href="#/session/${it.c}">${t('course')}</a>` : ''}</p>` : ''}`;
        if (r.s === 3) right += `<div class="su-actions">${btn('var', t('varB'), 1)}</div>`;
        if (r.s >= 4) right += `<section class="nb-var" id="nb-var" tabindex="-1"><h2 class="su-h2">${t('varB')}</h2><p class="su-muted">${t('varP')}</p><div class="ps-sheet" data-note="notebook/${id}/variant"><div class="ps-stem">${L(v.stem)}</div></div>${r.vh ? `<p class="su-note">${L(v.hint)}</p>` : ''}
          ${r.s === 4 ? `${boxes(v.parts, r.a, 'v')}${say(vfb)}<div class="su-actions">${btn('vcheck', t('check'), 1)}${r.vh ? '' : btn('vhint', t('vhint'))}${link('vsol', t('sol'))}</div>` : `${say(vfb)}<div class="nb-vsol">${L(v.sol)}</div><p class="su-note su-note-ok">${t(r.end === 'ok' ? 'end' : 'endKo')}</p><div class="su-actions">${order[order.indexOf(id) + 1] ? `<a class="button button-primary" href="#/cahier/${order[order.indexOf(id) + 1]}">${t('next')}</a>` : ''}<a class="button su-button-ghost" href="#/cahier">${t('back')}</a>${link('redo', t('redo'))}</div>`}</section>`;
      }
      return `<section class="ps nb" data-note-c="${it.c}"><p class="su-crumb"><a href="#/cahier">${t('tab')}</a></p><h1 class="ps-title su-h1" tabindex="-1">${L(it.title)}</h1><div class="ps-split"><div class="ps-main">${left}</div><div class="ps-side">${right}</div></div></section>`;
    }
    const paint = (focus) => { host.innerHTML = cur ? item(cur) : list(); h.typeset(host); if (focus) { const e = host.querySelector(focus); if (e) { e.focus({ preventScroll: true }); e.scrollIntoView({ block: 'nearest' }); } } };

    // Reads every box; returns null while one is empty or unreadable, else whether everything is right.
    function verify(parts, vals, key) {
      const res = parts.map((q, i) => (String(vals[key + i] || '').trim() ? judge(q, vals[key + i]) : { r: 'empty' }));
      if (res.some((x) => x.r === 'empty')) return { ok: null, f: { r: 'ko', html: `<p>${t('empty')}</p>` } };
      const b = res.findIndex((x) => x.r === 'bad'); if (b >= 0) return { ok: null, f: { r: 'ko', html: `<p>${t('bad', { x: esc(vals[key + b]) })}</p>` } };
      if (res.every((x) => x.r === 'ok')) return { ok: true, f: { r: 'ok', html: `<p><b>${t('ok')}</b></p>` } };
      return { ok: false, f: { r: 'ko', html: res.map((x, i) => (x.r === 'ok' ? `<p>${L(parts[i].l)} : <b>${t('ok')}</b></p>` : `<p>${L(parts[i].l)} : <b>${t('ko')}</b> ${x.kind ? `<span class="nb-tag">${t(x.kind)}</span> ${L(x.why)}` : t('other')}</p>`)).join('') } };
    }
    function act(a) {
      const it = N.items[cur], r = rec(cur); let f = null;
      if (a === 'tool') r.tool = 1;
      else if (a === 'begin') { r.s = 1; h.touch(); }
      else if (a === 'hint') { r.h += 1; f = '.ps-hints li:last-child'; }
      else if (a === 'lost') lost = !lost;
      else if (a === 'have') r.s = it.parts.length ? 2 : 3;
      else if (a === 'check') { const v = verify(it.parts, r.a, 'p'); fb = v.f; if (v.ok !== null) r.tries += 1; if (v.ok) { r.s = 3; r.right = r.tries === 1 && !r.h ? 1 : 2; } else f = '.nb-fb'; }
      else if (a === 'sol') { r.s = 3; r.seen = 1; fb = null; }
      else if (a.startsWith('b:')) r.b = a.slice(2);
      else if (a === 'var') { r.s = 4; f = '#nb-var'; }
      else if (a === 'vhint') r.vh = 1;
      else if (a === 'vcheck') { const v = verify(it.variant.parts, r.a, 'v'); vfb = v.f; if (v.ok) { r.s = 5; r.end = 'ok'; } f = '.nb-var .nb-fb'; }
      else if (a === 'vsol') { r.s = 5; r.end = 'redo'; vfb = null; }
      else if (a === 'redo') { all()[cur] = { s: 1, h: 0, a: {}, tries: 0, crit: {}, tool: 1, end: r.end }; fb = vfb = null; lost = false; }
      if (r.s >= 3) lost = false;
      all()[cur].at = Date.now();   // two devices: the most recent work decides (app/progress.js)
      h.save(); paint(f || (['begin', 'have', 'sol', 'redo'].includes(a) || (a === 'check' && r.s === 3) ? 'h1' : ''));
    }
    return {
      tab: () => t('tab'), ids: order,
      mount(el, id) {
        host = el; cur = N.items[id] ? id : null; fb = vfb = null; lost = false; let last = null;
        el.addEventListener('click', (e) => { const k = e.target.closest('[data-k]'), b = e.target.closest('[data-b]'); if (k) { const i = last && el.contains(last) ? last : el.querySelector('.nb-in input'); if (i) { const s = i.selectionStart === null ? i.value.length : i.selectionStart; i.value = i.value.slice(0, s) + k.dataset.k + i.value.slice(i.selectionEnd); i.focus(); i.setSelectionRange(s + 1, s + 1); rec(cur).a[i.dataset.f] = i.value; h.save(); } } else if (b) act(b.dataset.b); });
        el.addEventListener('focusin', (e) => { if (e.target.dataset.f) last = e.target; });
        el.addEventListener('input', (e) => { if (e.target.dataset.f) { rec(cur).a[e.target.dataset.f] = e.target.value; h.save(); } });
        el.addEventListener('change', (e) => { if (e.target.dataset.c !== undefined) { rec(cur).crit[e.target.dataset.c] = e.target.checked ? 1 : 0; h.save(); } });
        el.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.dataset.f) { e.preventDefault(); act(e.target.dataset.f[0] === 'v' ? 'vcheck' : 'check'); } });
        paint('h1');
      }
    };
  }
  root.BP_NOTEBOOK = { create, parse, judge, UI };
})(typeof window !== 'undefined' ? window : globalThis);
