/* BleuPanda · the application screens: home, subjects, lesson, review, weak points, Grand Challenge, progress, settings, documents.
   Reads the progress of every lesson through BP_PROGRESS and never changes it (except when the student imports a backup).
   Its own data (Grand Challenge, document sheets) is one key: bleuupanda.grand. */
(function () {
  'use strict';
  const P = window.BP_PROGRESS, REG = window.BLEU_LESSONS, CAT = window.BP_CATALOG, DOCS = window.BP_DOCS, HUB = window.BleuHub, SH = window.BP_SHELL;
  const view = document.getElementById('app');
  const UI = {
    fr: {
      tag: 'Le téléphone guide. La feuille travaille.', hello: 'Prends une feuille et un stylo.', cont: 'Continuer', start: 'Commencer', startp: 'Choisis une matière. Chaque leçon te fait prévoir, écrire, vérifier, puis comprendre tes erreurs.', choose: 'Choisir une matière', at: 'étape {i} sur {n}', due: 'À réviser aujourd’hui', duen: '{n} à revoir', duenone: 'Rien à réviser pour le moment.', weakt: 'À renforcer', weaknone: 'Aucun point faible repéré. Il en faut quelques-uns pour progresser : attaque un exercice sur feuille.', all: 'Tout voir', gc: 'Grand Défi', gcp: 'Plusieurs matières, sur feuille, corrigé à la fin.',
      subjects: 'Matières', more: 'D’autres matières et d’autres leçons sont en préparation.', concepts: '{m}/{n} concepts maîtrisés', lessons: 'Leçons', open: 'Ouvrir', doc: 'Document', tools: 'Dans cette leçon', t_ch: 'Défi', t_cards: 'Flashcards', t_recall: 'Rappel actif', t_exam: 'Examen sur feuille', t_lab: 'Séance libre', t_book: 'Cahier du prof', t_steps: 'Tout le parcours', t_dash: 'Tableau de bord', s_new: 'À commencer', s_open: 'En cours', s_seen: 'Commencé', s_done: 'Maîtrisé', p_intro: 'Chaque leçon s’ouvre en séance sur papier.', book: 'Livre 3D', e_home: 'Séance du jour', e_exam: 'Examen sur feuille', e_mist: 'Mes erreurs',
      review: 'Réviser', reviewp: 'Ce qui revient aujourd’hui, avant que tu l’oublies.', cards: 'Flashcards', recall: 'Rappel actif', mistakes: 'Erreurs à reprendre', newp: 'Pas encore commencé : tu peux aussi réviser librement.', free: 'Réviser librement',
      weak: 'À renforcer', weakp: 'Repéré à partir de tes réponses vérifiées, jamais deviné.', wrongn: '{w} erreurs sur {n} réponses', repair: 'Reprendre sur feuille',
      grand: 'Grand Défi', grandp: 'Un problème par leçon choisie, dans l’esprit d’un contrôle. Tu travailles sur feuille. Aucune correction avant la fin.', pick: 'Choisis de une à quatre leçons', go: 'Commencer le défi', maxp: 'Quatre leçons au maximum.', resume: 'Reprendre le défi', drop: 'Abandonner ce défi', q: 'Question {i} sur {n}', have: 'J’ai un résultat', write: 'Écris le raisonnement sur ta feuille. La correction arrive à la fin du défi.', mine: 'Quel est ton résultat ?', none: 'Je n’ai pas trouvé', valid: 'Valider', res: 'Résultat', score: '{c} sur {n}', by: 'Par leçon', fixp: 'Prends un stylo d’une autre couleur et corrige ta feuille.', right: 'Juste', wrong: 'À corriger', blank: 'Sans réponse', yours: 'Ta réponse', good: 'Bonne réponse', supposes: 'Ce que cette réponse suppose', again: 'Nouveau défi', hist: 'Tes défis', enfinal: 'Anglais : défi final', enfinalp: 'Il se trouve dans la leçon d’anglais, onglet Lab.', best: 'Meilleur : {p} %', lesson: 'Reprendre la leçon', loading: 'Chargement…',
      progress: 'Progrès', xp: 'points', days: 'jours de travail', mast: 'concepts maîtrisés', papers: 'séances sur papier terminées', none0: 'Commence une leçon : tes progrès apparaîtront ici.', last: 'Dernière séance',
      settings: 'Réglages', lang: 'Langue', theme: 'Affichage', light: 'Clair', dark: 'Sombre', save: 'Sauvegarde', savep: 'Un fichier avec tous tes progrès. Pour passer du site à l’application, exporte ici et importe là-bas : rien n’est remplacé, tout est réuni.', exp: 'Exporter mes progrès', imp: 'Importer un fichier', expd: 'Fichier créé.', impd: 'Progrès réunis : {n} leçons.', bad: 'Ce fichier n’a pas été importé. Rien n’a changé.', newer: 'Ce fichier vient d’une version plus récente. Rien n’a changé.', notes: 'Mes erreurs et mes notes', notesp: 'Tes papiers collés dans les leçons, à relire avant l’examen.', ndue: 'Pense à exporter tes notes : elles sont seulement sur cet appareil.', nexp: 'Voir la sauvegarde', upd: 'Mises à jour', updp: 'L’application cherche les nouvelles versions quand il y a internet. Tes progrès restent sur l’appareil.', updb: 'Rechercher une mise à jour', sync: 'Synchronisation', syncp: 'Tes progrès sont enregistrés sur cet appareil, avec ou sans internet. Les comptes et la synchronisation entre appareils ne sont pas encore disponibles.', off: 'Sans internet', offn: 'Toutes les leçons sont dans l’application. Internet n’est pas nécessaire.', offw: 'Enregistre toutes les leçons dans ce navigateur pour les ouvrir sans internet (environ {m} Mo).', offb: 'Enregistrer les leçons', offp: '{i} fichiers sur {n}', offd: 'Toutes les leçons sont enregistrées.', offe: 'Enregistrement incomplet. Vérifie la connexion, puis recommence.', about: 'Version {v}', weakl: 'À renforcer',
      d_tasks: 'Travailler sur feuille', d_read: 'Lire le document', d_q: 'Question {i} sur {n}', d_hint: 'Un indice', d_cmp: 'Comparer', d_ans: 'Correction', d_no: 'À refaire', d_part: 'En partie', d_yes: 'Réussi', d_end: 'Fiche terminée', d_endp: '{c} réussies sur {n}. Garde les autres pour demain.', d_again: 'Recommencer', d_pdf: 'Télécharger le PDF', d_page: 'Page {i}', zoom: 'Agrandir', back: 'Retour'
    },
    en: {
      tag: 'The phone guides. The paper does the work.', hello: 'Take a sheet and a pen.', cont: 'Continue', start: 'Start', startp: 'Choose a subject. Every lesson makes you predict, write, check, then understand your mistakes.', choose: 'Choose a subject', at: 'step {i} of {n}', due: 'To review today', duen: '{n} to review', duenone: 'Nothing to review right now.', weakt: 'Weak points', weaknone: 'No weak point found yet. You need a few to improve: try an exercise on paper.', all: 'See all', gc: 'Grand Challenge', gcp: 'Several subjects, on paper, corrected at the end.',
      subjects: 'Subjects', more: 'More subjects and lessons are being prepared.', concepts: '{m}/{n} concepts mastered', lessons: 'Lessons', open: 'Open', doc: 'Document', tools: 'In this lesson', t_ch: 'Challenge', t_cards: 'Flashcards', t_recall: 'Active recall', t_exam: 'Exam on paper', t_lab: 'Free session', t_book: 'Teacher’s notebook', t_steps: 'The whole path', t_dash: 'Dashboard', s_new: 'To start', s_open: 'In progress', s_seen: 'Started', s_done: 'Mastered', p_intro: 'Every lesson opens as a session on paper.', book: '3D book', e_home: 'Today’s session', e_exam: 'Exam on paper', e_mist: 'My mistakes',
      review: 'Review', reviewp: 'What comes back today, before you forget it.', cards: 'Flashcards', recall: 'Active recall', mistakes: 'Mistakes to fix', newp: 'Not started yet: you can also review freely.', free: 'Review freely',
      weak: 'Weak points', weakp: 'Found from your checked answers, never guessed.', wrongn: '{w} mistakes in {n} answers', repair: 'Work on it on paper',
      grand: 'Grand Challenge', grandp: 'One problem for each lesson you choose, in the spirit of a test. You work on paper. No correction before the end.', pick: 'Choose one to four lessons', go: 'Start the challenge', maxp: 'Four lessons at most.', resume: 'Continue the challenge', drop: 'Give up this challenge', q: 'Question {i} of {n}', have: 'I have a result', write: 'Write the reasoning on your sheet. The correction comes at the end of the challenge.', mine: 'What is your result?', none: 'I did not find it', valid: 'Confirm', res: 'Result', score: '{c} out of {n}', by: 'By lesson', fixp: 'Take a pen of another colour and correct your sheet.', right: 'Right', wrong: 'To correct', blank: 'No answer', yours: 'Your answer', good: 'Right answer', supposes: 'What this answer assumes', again: 'New challenge', hist: 'Your challenges', enfinal: 'English: final challenge', enfinalp: 'It is in the English lesson, Lab tab.', best: 'Best: {p}%', lesson: 'Back to the lesson', loading: 'Loading…',
      progress: 'Progress', xp: 'points', days: 'days of work', mast: 'concepts mastered', papers: 'paper sessions finished', none0: 'Start a lesson: your progress will appear here.', last: 'Last session',
      settings: 'Settings', lang: 'Language', theme: 'Appearance', light: 'Light', dark: 'Dark', save: 'Backup', savep: 'One file with all your progress. To move from the website to the application, export here and import there: nothing is replaced, everything is joined.', exp: 'Export my progress', imp: 'Import a file', expd: 'File created.', impd: 'Progress joined: {n} lessons.', bad: 'This file was not imported. Nothing changed.', newer: 'This file comes from a newer version. Nothing changed.', notes: 'My mistakes and notes', notesp: 'The papers you stuck on the lessons, to read again before the exam.', ndue: 'Think of exporting your notes: they are on this device only.', nexp: 'See the backup', upd: 'Updates', updp: 'The application looks for new versions when there is internet. Your progress stays on the device.', updb: 'Look for an update', sync: 'Synchronization', syncp: 'Your progress is saved on this device, with or without internet. Accounts and synchronization between devices are not available yet.', off: 'Without internet', offn: 'All lessons are inside the application. Internet is not needed.', offw: 'Save all lessons in this browser to open them without internet (about {m} MB).', offb: 'Save the lessons', offp: '{i} of {n} files', offd: 'All lessons are saved.', offe: 'Not everything was saved. Check the connection, then try again.', about: 'Version {v}', weakl: 'Weak points',
      d_tasks: 'Work on paper', d_read: 'Read the document', d_q: 'Question {i} of {n}', d_hint: 'A hint', d_cmp: 'Compare', d_ans: 'Correction', d_no: 'To redo', d_part: 'Partly', d_yes: 'Done well', d_end: 'Sheet finished', d_endp: '{c} of {n} done well. Keep the others for tomorrow.', d_again: 'Start again', d_pdf: 'Download the PDF', d_page: 'Page {i}', zoom: 'Enlarge', back: 'Back'
    },
    ar: {
      tag: 'الهاتف يوجه والورقة تعمل.', hello: 'خذ ورقة وقلما.', cont: 'متابعة', start: 'ابدأ', startp: 'اختر مادة. كل درس يجعلك تتوقع وتكتب وتتحقق ثم تفهم أخطاءك.', choose: 'اختر مادة', at: 'المرحلة {i} من {n}', due: 'للمراجعة اليوم', duen: '{n} للمراجعة', duenone: 'لا شيء للمراجعة الآن.', weakt: 'نقط الضعف', weaknone: 'لا توجد نقط ضعف بعد. تحتاج إلى بعضها لتتقدم: جرب تمرينا على الورق.', all: 'عرض الكل', gc: 'التحدي الكبير', gcp: 'عدة مواد، على الورق، والتصحيح في النهاية.',
      subjects: 'المواد', more: 'مواد ودروس أخرى قيد التحضير.', concepts: '{m}/{n} مفاهيم متقنة', lessons: 'الدروس', open: 'افتح', doc: 'وثيقة', tools: 'في هذا الدرس', t_ch: 'تحد', t_cards: 'بطاقات', t_recall: 'استرجاع نشط', t_exam: 'امتحان على الورق', t_lab: 'حصة حرة', t_book: 'دفتر الأستاذ', t_steps: 'المسار كاملا', t_dash: 'لوحة القيادة', s_new: 'لم يبدأ', s_open: 'جار', s_seen: 'بدأ', s_done: 'متقن', p_intro: 'كل درس يفتح كحصة على الورق.', book: 'الكتاب ثلاثي الأبعاد', e_home: 'حصة اليوم', e_exam: 'امتحان على الورق', e_mist: 'أخطائي',
      review: 'المراجعة', reviewp: 'ما يعود اليوم قبل أن تنساه.', cards: 'بطاقات', recall: 'استرجاع نشط', mistakes: 'أخطاء للتصحيح', newp: 'لم يبدأ بعد: يمكنك المراجعة بحرية.', free: 'مراجعة حرة',
      weak: 'نقط الضعف', weakp: 'مستخرجة من أجوبتك المصححة وليست تخمينا.', wrongn: '{w} أخطاء من {n} أجوبة', repair: 'اعمل عليها على الورق',
      grand: 'التحدي الكبير', grandp: 'مسألة لكل درس تختاره، بروح الفرض. تعمل على الورق. لا تصحيح قبل النهاية.', pick: 'اختر من درس إلى أربعة', go: 'ابدأ التحدي', maxp: 'أربعة دروس على الأكثر.', resume: 'تابع التحدي', drop: 'التخلي عن هذا التحدي', q: 'السؤال {i} من {n}', have: 'لدي نتيجة', write: 'اكتب الاستدلال على ورقتك. التصحيح في نهاية التحدي.', mine: 'ما هي نتيجتك؟', none: 'لم أجد', valid: 'تأكيد', res: 'النتيجة', score: '{c} من {n}', by: 'حسب الدرس', fixp: 'خذ قلما من لون آخر وصحح ورقتك.', right: 'صحيح', wrong: 'للتصحيح', blank: 'دون جواب', yours: 'جوابك', good: 'الجواب الصحيح', supposes: 'ما يفترضه هذا الجواب', again: 'تحد جديد', hist: 'تحدياتك', enfinal: 'الإنجليزية: التحدي النهائي', enfinalp: 'يوجد في درس الإنجليزية، تبويب Lab.', best: 'الأفضل: {p}%', lesson: 'العودة إلى الدرس', loading: 'جار التحميل…',
      progress: 'التقدم', xp: 'نقطة', days: 'أيام عمل', mast: 'مفاهيم متقنة', papers: 'حصص على الورق منتهية', none0: 'ابدأ درسا وسيظهر تقدمك هنا.', last: 'آخر حصة',
      settings: 'الإعدادات', lang: 'اللغة', theme: 'المظهر', light: 'فاتح', dark: 'داكن', save: 'نسخة احتياطية', savep: 'ملف يضم كل تقدمك. للانتقال من الموقع إلى التطبيق صدره هنا واستورده هناك: لا شيء يستبدل، كل شيء يجمع.', exp: 'تصدير تقدمي', imp: 'استيراد ملف', expd: 'تم إنشاء الملف.', impd: 'تم جمع التقدم: {n} دروس.', bad: 'لم يستورد هذا الملف. لم يتغير شيء.', newer: 'هذا الملف من نسخة أحدث. لم يتغير شيء.', notes: 'أخطائي وملاحظاتي', notesp: 'الأوراق التي ألصقتها في الدروس، لمراجعتها قبل الامتحان.', ndue: 'فكر في تصدير ملاحظاتك: توجد على هذا الجهاز فقط.', nexp: 'النسخة الاحتياطية', upd: 'التحديثات', updp: 'يبحث التطبيق عن الإصدارات الجديدة عند توفر الإنترنت. يبقى تقدمك على الجهاز.', updb: 'البحث عن تحديث', sync: 'المزامنة', syncp: 'تقدمك محفوظ على هذا الجهاز مع الإنترنت أو دونه. الحسابات والمزامنة بين الأجهزة غير متاحة بعد.', off: 'دون إنترنت', offn: 'كل الدروس داخل التطبيق. لا حاجة إلى الإنترنت.', offw: 'احفظ كل الدروس في هذا المتصفح لفتحها دون إنترنت (حوالي {m} ميغابايت).', offb: 'حفظ الدروس', offp: '{i} من {n} ملفات', offd: 'كل الدروس محفوظة.', offe: 'الحفظ غير مكتمل. تحقق من الاتصال ثم أعد المحاولة.', about: 'الإصدار {v}', weakl: 'نقط الضعف',
      d_tasks: 'العمل على الورق', d_read: 'قراءة الوثيقة', d_q: 'السؤال {i} من {n}', d_hint: 'تلميح', d_cmp: 'قارن', d_ans: 'التصحيح', d_no: 'يعاد', d_part: 'جزئيا', d_yes: 'ناجح', d_end: 'انتهت الورقة', d_endp: '{c} ناجحة من {n}. احتفظ بالباقي للغد.', d_again: 'ابدأ من جديد', d_pdf: 'تحميل PDF', d_page: 'الصفحة {i}', zoom: 'تكبير', back: 'رجوع'
    }
  };
  let LG = 'fr';
  const base = () => (LG === 'ary' ? 'ar' : LG), esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const t = (k, v) => { let s = UI[base()][k] || UI.fr[k] || k; if (v) Object.keys(v).forEach((x) => { s = s.split('{' + x + '}').join(v[x]); }); return s; };
  const L = (o) => (o ? o[LG] || o[base()] || o.fr || '' : '');
  const typeset = (el) => { if (window.renderMathInElement) window.renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false }); };
  const pct = (x) => Math.round(x * 100), GO = document.dir === 'rtl' ? '←' : '→';
  const COURSES = REG.lessons.filter((l) => l.kind === 'course'), lesson = (id) => REG.lessons.find((l) => l.id === id), SCI = (id) => id !== 'english';
  const read = (id) => (P.read ? P.read(id) : null) || {};
  const own = () => { const g = read('grand'); return Object.assign({ v: 1, log: [], sheets: {} }, g); };
  const keepOwn = (g) => { try { P.write('grand', g); } catch (e) { /* storage full or blocked: the challenge goes on in memory */ } mem = g; };
  let mem = null;
  const G = () => mem || (mem = own());
  const link = (id, hash) => `../${lesson(id).href}${hash || ''}`, conceptHref = (id, c) => link(id, SCI(id) ? `#/session/${c}` : `#/c/${c}`);
  const cname = (id, c) => { const x = CAT[id].c.find((o) => o.id === c); return x ? L(x.t) : c; };
  const bar = (p) => `<span class="ap-bar" aria-hidden="true"><i style="width:${p}%"></i></span>`;

  /* ───────── What the saved progress says ───────── */
  function due(id) {
    const s = read(id), now = Date.now(), n = (m) => Object.values(m || {}).filter((r) => r && typeof r.due === 'number' && r.due <= now && !r.done).length;
    return SCI(id) ? { cards: n(s.cards), recall: n(s.recall), total: n(s.cards) + n(s.recall) } : { mistakes: n(s.mistakes), total: n(s.mistakes) };
  }
  function weak(id) {
    const s = read(id), by = {}, add = (c, ok, n) => { const x = by[c] || (by[c] = { n: 0, w: 0 }); x.n += n; x.w += n - ok; };
    if (SCI(id)) Object.keys(s.questions || {}).forEach((q) => { const m = /^([a-z]+\d+)-[uam]\d+$/.exec(q), r = s.questions[q]; if (m) add(m[1], r.firstCorrect, r.attempts); });
    else Object.keys(s.concepts || {}).forEach((c) => ((s.concepts[c] || {}).hist || []).slice(-12).forEach((h) => add(c, h.ok ? 1 : 0, 1)));
    (G().log[0] && G().log[0].miss || []).filter((m) => m[0] === id).forEach((m) => add(m[1], 0, 1));
    return CAT[id].c.filter((c) => by[c.id] && by[c.id].w >= 2 && by[c.id].w / by[c.id].n > 0.3).map((c) => ({ id, c: c.id, n: by[c.id].n, w: by[c.id].w }));
  }
  const weakAll = () => COURSES.flatMap((l) => weak(l.id)).sort((a, b) => b.w / b.n - a.w / a.n || b.w - a.w);
  function openSession() {
    let best = null; COURSES.filter((l) => SCI(l.id)).forEach((l) => { const o = (read(l.id).session || {}).open || {}; Object.keys(o).forEach((c) => { const r = o[c]; if (r && !r.done && r.i > 0 && r.q && CAT[l.id].c.some((x) => x.id === c) && (!best || r.at > best.r.at)) best = { id: l.id, c, r }; }); });
    return best;
  }
  function state(id, c) { const s = read(id), k = (s.concepts || {})[c], o = ((s.session || {}).open || {})[c]; if (k && k.stages && k.stages.mastery && k.stages.mastery.passed) return 'done'; if (o && !o.done && o.i > 0) return 'open'; return k && (Object.values(k.viewed || {}).some(Boolean) || Object.values(k.stages || {}).some((x) => x && x.attempts) || (k.hist || []).length) ? 'seen' : 'new'; }

  /* ───────── Screens ───────── */
  const head = (h, p, back) => `<header class="ap-head">${back ? `<a class="text-link" href="${back}">${t('back')}</a>` : ''}<h1 tabindex="-1">${h}</h1>${p ? `<p>${p}</p>` : ''}</header>`;
  const weakRow = (w) => `<li><a class="ap-row" href="${conceptHref(w.id, w.c)}"><span><b>${cname(w.id, w.c)}</b><small><bdi>${L(lesson(w.id).title)}</bdi> · ${t('wrongn', { w: w.w, n: w.n })}</small></span><em>${t('repair')}</em></a></li>`;
  const V = {
    home() {
      const o = openSession(), r = HUB.recent(), d = COURSES.map((l) => ({ l, d: due(l.id) })).filter((x) => x.d.total), w = weakAll().slice(0, 3);
      const next = o ? { h: conceptHref(o.id, o.c), t: cname(o.id, o.c), s: `<bdi>${L(lesson(o.id).title)}</bdi> · ${t('at', { i: o.r.i + 1, n: o.r.q.length })}`, p: Math.round(o.r.i / (o.r.q.length - 1) * 100) } : r ? { h: link(r.l.id), t: L(r.l.title), s: t('concepts', { m: r.p.mastered, n: r.p.total }), p: r.p.pct } : null;
      return `<section class="ap-hero"><img src="img/logo-640.webp" width="640" height="640" alt="BleuPanda"><div><h1 tabindex="-1">${t('hello')}</h1>${next ? `<p class="ap-kick">${t('cont')}</p><p class="ap-next">${next.t}</p><p>${next.s}</p>${bar(next.p)}<a class="button ap-go" href="${next.h}">${t('cont')}</a>` : `<p>${t('startp')}</p><a class="button ap-go" href="#/subjects">${t('choose')}</a>`}<p class="ap-tag">${t('tag')}</p></div></section>
        <div class="ap-cols"><section><h2>${t('due')}</h2>${d.length ? `<ul class="ap-list">${d.slice(0, 4).map((x) => `<li><a class="ap-row" href="#/review"><span><b>${L(x.l.title)}</b></span><em>${t('duen', { n: x.d.total })}</em></a></li>`).join('')}</ul>` : `<p class="ap-mute">${t('duenone')}</p>`}</section>
        <section><h2>${t('weakt')}</h2>${w.length ? `<ul class="ap-list">${w.map(weakRow).join('')}</ul><a class="text-link" href="#/weak">${t('all')}</a>` : `<p class="ap-mute">${t('weaknone')}</p>`}</section></div>
        <section class="ap-grand"><img src="../learn/img/paper_first_solving.webp" width="1200" height="900" alt="" loading="lazy"><div><h2>${t('gc')}</h2><p>${t('gcp')}</p><a class="button button-primary" href="#/challenge">${t('open')}</a></div></section>
        <div id="ap-ndue" hidden></div><p class="ap-foot"><span data-sync class="bp-sync"></span><a class="text-link" href="#/notes">${t('notes')}</a><a class="text-link" href="#/settings">${t('settings')}</a></p>`;
    },
    subjects() {
      return head(t('subjects'), t('p_intro')) + REG.subjects.map((s) => {
        const ls = REG.lessons.filter((l) => l.subject === s.id); if (!ls.length) return '';
        return `<section class="ap-subject"><h2>${L(s.title)}</h2><ul class="ap-list ap-two">${ls.map((l) => {
          const p = l.kind === 'course' && HUB.progress(l); return `<li><a class="ap-row" href="#/${l.kind === 'course' ? 'lesson' : 'doc'}/${l.id}"><span><b>${L(l.title)}</b><small>${p ? t('concepts', { m: p.mastered, n: p.total }) : t('doc')}</small>${p ? bar(p.pct) : ''}</span><em>${t('open')}</em></a></li>`; }).join('')}</ul></section>`;
      }).join('') + `<p class="ap-mute">${t('more')}</p>`;
    },
    lesson(id) {
      const l = lesson(id); if (!l || !CAT[id]) return V.subjects();
      const c = CAT[id], tools = SCI(id) ? [['#/overview', 't_steps'], c.book && ['#/cahier', 't_book'], ['#/challenge', 't_ch'], ['#/flashcards', 't_cards'], ['#/recall', 't_recall'], c.papers && ['#/exam', 't_exam'], c.lab && ['#/lab', 't_lab'], ['#/dashboard', 't_dash']] : [['#/', 'e_home'], ['#/exam/paper', 'e_exam'], ['#/mistakes', 'e_mist'], ['#/me', 't_dash']];
      const extras = (l.extras || []).map((x) => `<a class="ap-tool" href="${x.doc ? `#/doc/${x.doc}` : '../' + x.href}">${x.doc ? L(x.label) : t('book')}</a>`).join('');
      return `${head(L(l.title), L(l.desc), '#/subjects')}<div class="ap-lesson"><ol class="ap-list">${c.c.map((k, i) => { const s = state(id, k.id); return `<li><a class="ap-row is-${s}" href="${conceptHref(id, k.id)}"><i class="ap-num">${i + 1}</i><span><b>${L(k.t)}</b></span><em>${t('s_' + s)}</em></a></li>`; }).join('')}</ol><aside><h2>${t('tools')}</h2><div class="ap-tools">${tools.filter(Boolean).map((x) => `<a class="ap-tool" href="${link(id, x[0])}">${t(x[1])}</a>`).join('')}${extras}</div></aside></div>`;
    },
    review() {
      const rows = COURSES.map((l) => { const d = due(l.id), a = (n, k, h) => `<a class="ap-tool${n ? ' is-due' : ''}" href="${link(l.id, h)}">${t(k)}${n ? ` <b>${n}</b>` : ''}</a>`; return { n: d.total, h: `<li class="ap-block"><h2>${L(l.title)}</h2><div class="ap-tools">${SCI(l.id) ? a(d.cards, 'cards', '#/flashcards') + a(d.recall, 'recall', '#/recall') : a(d.mistakes, 'mistakes', '#/mistakes')}</div></li>` }; });
      const now = rows.filter((r) => r.n), rest = rows.filter((r) => !r.n);
      return `${head(t('review'), t('reviewp'))}${now.length ? `<ul class="ap-list ap-two">${now.map((r) => r.h).join('')}</ul>` : `<p class="ap-mute">${t('duenone')}</p>`}<h2 class="ap-h2">${t('free')}</h2><ul class="ap-list ap-two">${rest.map((r) => r.h).join('')}</ul>`;
    },
    weak() { const w = weakAll(); return `${head(t('weak'), t('weakp'))}<p><a class="ap-row" href="#/notes"><span><b>${t('notes')}</b><small>${t('notesp')}</small></span><em>${t('open')}</em></a></p>${w.length ? `<ul class="ap-list">${w.map(weakRow).join('')}</ul>` : `<p class="ap-mute">${t('weaknone')}</p>`}`; },
    progress() {
      const S = COURSES.map((l) => ({ l, s: read(l.id), p: HUB.progress(l) })), xp = S.reduce((n, x) => n + (x.s.points || x.s.xp || 0), 0), days = new Set(S.flatMap((x) => x.s.days || [])), m = S.reduce((n, x) => n + x.p.mastered, 0), pp = S.reduce((n, x) => n + Object.values((x.s.session || {}).log || {}).reduce((a, k) => a + (k.n || 0), 0), 0);
      return `${head(t('progress'))}<dl class="ap-stats">${[[m, 'mast'], [pp, 'papers'], [days.size, 'days'], [xp, 'xp']].map(([n, k]) => `<div><dt>${t(k)}</dt><dd>${n}</dd></div>`).join('')}</dl>${S.some((x) => x.p.started) ? '' : `<p class="ap-mute">${t('none0')}</p>`}<ul class="ap-list ap-two">${S.map((x) => `<li><a class="ap-row" href="#/lesson/${x.l.id}"><span><b>${L(x.l.title)}</b><small>${t('concepts', { m: x.p.mastered, n: x.p.total })}</small>${bar(x.p.pct)}</span><em>${x.p.pct} %</em></a></li>`).join('')}</ul><p class="ap-foot"><span data-sync class="bp-sync"></span></p>`;
    },
    settings() {
      const th = document.documentElement.dataset.theme, seg = (n, l, cur) => `<div class="ap-seg" role="group">${l.map(([k, x]) => `<button type="button" data-a="${n}:${k}" aria-pressed="${k === cur}">${x}</button>`).join('')}</div>`;
      return `${head(t('settings'))}<div class="ap-set"><section><h2>${t('lang')}</h2>${seg('lang', [['fr', 'Français'], ['en', 'English'], ['ar', 'العربية'], ['ary', 'الدارجة']], LG)}</section><section><h2>${t('theme')}</h2>${seg('theme', [['light', t('light')], ['dark', t('dark')]], th)}</section>
        <section><h2>${t('save')}</h2><p>${t('savep')}</p><div class="ap-acts"><button type="button" class="button button-primary" data-a="export">${t('exp')}</button><label class="button ap-file">${t('imp')}<input type="file" accept=".json,application/json" data-import></label></div><p role="status" id="ap-save"></p></section>
        <section><h2>${t('off')}</h2>${SH.native ? `<p>${t('offn')}</p>` : `<p>${t('offw', { m: 13 })}</p><button type="button" class="button ap-ghost" data-a="offline">${t('offb')}</button><p role="status" id="ap-off"></p>`}</section>
        <section id="ap-account"><h2>${t('sync')}</h2><p><span data-sync class="bp-sync"></span></p><p>${t('syncp')}</p></section>${SH.native ? `<section><h2>${t('upd')}</h2><p>${t('updp')}</p><button type="button" class="button ap-ghost" data-a="update">${t('updb')}</button><p role="status" id="ap-up"></p></section>` : ''}</div><p class="ap-mute">BleuPanda · <span id="ap-ver">${t('about', { v: version || '…' })}</span> <button type="button" class="ap-flower" data-a="secret" aria-label="Secret">✿</button></p>`;
    },
    notes() { return '<div id="notes-page"></div>'; },
    /* One task of a document, to read again beside its notes. */
    note(kind, id) { const m = /^(.+)\.(\d+)$/.exec(id || ''), d = kind === 'sheet' && m && DOCS[m[1]], k = d && d.tasks && d.tasks[m[2]]; return head(d ? L(d.title) : t('notes'), '', '#/notes') + (k ? `<div data-note-course="${m[1]}"><div class="ap-sheet" data-note="sheet/${id}/question"><p class="ap-stem">${L(k.q)}</p></div><details class="ap-block"><summary><b>${t('d_ans')}</b></summary><div data-note="sheet/${id}/answer">${L(k.a)}</div></details></div>` : ''); },
    challenge() { return grand(); },
    doc(id) { return doc(id); }
  };

  /* ───────── Grand Challenge: one real problem per chosen lesson, on paper, corrected at the end ───────── */
  let chosen = null, loading = false;
  function needGrand() {
    if (window.BP_GRAND) return true;
    if (!loading) { loading = true; const s = document.createElement('script'); s.src = 'grand.js?v=2'; s.onload = () => { loading = false; render(); }; s.onerror = () => { loading = false; }; document.body.appendChild(s); }
    return false;
  }
  const flat = (o) => o.set.flatMap((id) => { const g = window.BP_GRAND.find((x) => x.id === id); return g ? g.q.map((q) => ({ g, q })) : []; });
  function grand() {
    if (!needGrand()) return head(t('grand'), t('loading'));
    const g = G(), o = g.open; if (o && !o.pause) { const l = flat(o); if (l.length) return o.i < l.length ? question(o, l) : report(o, l); g.open = null; }
    if (!chosen) chosen = COURSES.filter((l) => SCI(l.id) && HUB.progress(l).started).slice(0, 2).map((l) => l.id);
    return `${head(t('grand'), t('grandp'))}${g.open ? `<div class="ap-block ap-resume"><button type="button" class="button button-primary" data-a="g-resume">${t('resume')}</button><button type="button" class="ap-text" data-a="g-drop">${t('drop')}</button></div>` : ''}
      <h2 class="ap-h2">${t('pick')}</h2><div class="ap-pick">${COURSES.filter((l) => SCI(l.id)).map((l) => `<button type="button" data-a="g-pick:${l.id}" aria-pressed="${chosen.includes(l.id)}">${L(l.title)}</button>`).join('')}</div><p class="ap-mute" id="ap-max" role="status"></p><button type="button" class="button button-primary" data-a="g-go"${chosen.length ? '' : ' disabled'}>${t('go')}</button>
      <div class="ap-cols"><section><h2>${t('hist')}</h2>${g.log.length ? `<ul class="ap-list">${g.log.slice(0, 5).map((r) => `<li class="ap-row"><span><b>${t('score', { c: r.c, n: r.n })}</b><small>${r.set.map((x) => L(lesson(x.split('/')[0]).title)).join(', ')}</small></span><em>${pct(r.c / r.n)} %</em></li>`).join('')}</ul><p class="ap-mute">${t('best', { p: Math.max(...g.log.map((r) => pct(r.c / r.n))) })}</p>` : `<p class="ap-mute">${t('gcp')}</p>`}</section><section><h2>${t('enfinal')}</h2><p class="ap-mute">${t('enfinalp')}</p><a class="text-link" href="../english/index.html#/">${t('open')}</a></section></div>`;
  }
  const work = (o, l, main, side, note) => `<header class="ap-work"><button type="button" class="ap-text" data-a="g-pause">${t('back')}</button><p>${t('q', { i: o.i + 1, n: l.length })}</p>${bar(Math.round(o.i / l.length * 100))}</header><div class="ap-split"><div class="ap-sheet"${note}>${main}</div><div>${side}</div></div>`;
  function question(o, l) {
    const { g, q } = l[o.i], ord = o.ord[o.i] || (o.ord[o.i] = q.o.map((_, i) => i).sort(() => Math.random() - 0.5));
    return work(o, l, `<p class="ap-kick">${L(lesson(g.course).title)}</p><h1 tabindex="-1">${L(g.title)}</h1>${L(g.intro)}<hr><p class="ap-stem" data-note-q>${L(q.stem)}</p>`,
      o.gate ? `<h2>${t('mine')}</h2><div class="ap-opts">${ord.map((i, k) => `<button type="button" data-a="g-sel:${i}" aria-pressed="${o.sel === i}"><b>${'ABCD'[k]}</b><span>${L(q.o[i].t)}</span></button>`).join('')}</div><div class="ap-acts"><button type="button" class="button button-primary" data-a="g-ok"${o.sel === undefined || o.sel === null ? ' disabled' : ''}>${t('valid')}</button><button type="button" class="ap-text" data-a="g-none">${t('none')}</button></div>`
        : `<div class="ap-wait"><img src="../learn/img/bleupanda_writing.webp" width="1024" height="1024" alt=""><p>${t('write')}</p></div><div class="ap-acts"><button type="button" class="button button-primary" data-a="g-gate">${t('have')}</button><button type="button" class="ap-text" data-a="g-none">${t('none')}</button></div>`, ` data-note-course="${g.course}" data-note="question/${q.id}/stem"${q.c ? ` data-note-c="${q.c}"` : ''}`);
  }
  function report(o, l) {
    const by = {}, good = l.filter(({ g, q }, i) => { const k = o.ans[i] === q.a; by[g.course] = by[g.course] || [0, 0]; by[g.course][1] += 1; if (k) by[g.course][0] += 1; return k; }).length;
    return `<header class="ap-head"><h1 tabindex="-1">${t('res')} : ${t('score', { c: good, n: l.length })}</h1><p>${t('fixp')}</p></header><h2 class="ap-h2">${t('by')}</h2><ul class="ap-list ap-two">${Object.keys(by).map((c) => `<li class="ap-row"><span><b>${L(lesson(c).title)}</b>${bar(pct(by[c][0] / by[c][1]))}</span><em>${by[c][0]}/${by[c][1]}</em></li>`).join('')}</ul>
      <ol class="ap-review">${l.map(({ g, q }, i) => { const a = o.ans[i], k = a === q.a, w = a === null || a === undefined ? null : q.o[a]; return `<li class="${k ? 'is-ok' : 'is-ko'}"><details${k ? '' : ' open'}><summary><b>${k ? t('right') : w ? t('wrong') : t('blank')}</b> <span>${L(q.stem)}</span></summary><div data-note-course="${g.course}" data-note="question/${q.id}/${k ? 'correction' : 'mistake'}"${q.c ? ` data-note-c="${q.c}"` : ''}>${!k && w ? `<p><b>${t('yours')}</b> · ${L(w.t)}</p>${w.why ? `<p><b>${t('supposes')}</b> · ${L(w.why)}</p>` : ''}` : ''}<p><b>${t('good')}</b> · ${L(q.o[q.a].t)}</p><p>${L(q.e)}</p>${k ? '' : `<a class="text-link" href="${conceptHref(g.course, q.c)}">${t('lesson')} : ${cname(g.course, q.c)}</a>`}</div></details></li>`; }).join('')}</ol><div class="ap-acts"><button type="button" class="button button-primary" data-a="g-end">${t('again')}</button></div>`;
  }
  function answer(v) {
    const g = G(), o = g.open, l = flat(o); o.ans[o.i] = v; o.i += 1; o.gate = false; o.sel = null; o.pause = false;
    if (o.i === l.length) { const miss = []; let c = 0; l.forEach((x, i) => { if (o.ans[i] === x.q.a) c += 1; else miss.push([x.g.course, x.q.c]); }); g.log.unshift({ id: 'g' + o.at, at: o.at, set: o.set, c, n: l.length, miss }); g.log = g.log.slice(0, 40); }
    keepOwn(g); render(true);
  }

  /* ───────── Documents ───────── */
  let page = {};
  function doc(id) {
    const d = DOCS[id]; if (!d) return V.subjects();
    const back = d.of ? `#/lesson/${d.of}` : '#/subjects', s = page.id === id ? page : (page = { id, tab: d.tasks ? 'tasks' : 'read' }), n = d.tasks ? d.tasks.length : 0, r = Object.assign({ i: 0, g: [] }, G().sheets[id]);
    const tabs = d.tasks ? `<div class="ap-seg">${['tasks', 'read'].map((k) => `<button type="button" data-a="d-tab:${k}" aria-pressed="${s.tab === k}">${t('d_' + k)}</button>`).join('')}</div>` : '';
    let body;
    if (s.tab === 'read') body = `<div class="ap-pages">${Array.from({ length: d.pages }, (_, i) => `<img src="../need_image/pages/${d.file}-${i + 1}.webp" alt="${t('d_page', { i: i + 1 })}" loading="${i ? 'lazy' : 'eager'}" data-a="d-zoom">`).join('')}</div>${SH.native ? '' : `<p><a class="text-link" href="../need_image/${d.file}.pdf" download>${t('d_pdf')}</a></p>`}`;
    else if (r.i >= n) { const c = r.g.filter((x) => x === 2).length; body = `<div class="ap-block"><h2>${t('d_end')}</h2><p>${t('d_endp', { c, n })}</p><div class="ap-acts"><button type="button" class="button button-primary" data-a="d-tab:read">${t('d_read')}</button><button type="button" class="ap-text" data-a="d-again">${t('d_again')}</button></div></div>`; }
    else { const k = d.tasks[r.i]; body = `<div class="ap-split" data-note-course="${id}"><div class="ap-sheet" data-note="sheet/${id}.${r.i}/question"><p class="ap-kick">${t('d_q', { i: r.i + 1, n })}</p><p class="ap-stem" data-note-q>${L(k.q)}</p></div><div>${s.show ? `<div class="ap-block" data-note="sheet/${id}.${r.i}/answer"><h2>${t('d_ans')}</h2><p>${L(k.a)}</p></div><div class="ap-acts"><button type="button" class="button button-primary" data-a="d-g:2">${t('d_yes')}</button><button type="button" class="button ap-ghost" data-a="d-g:1">${t('d_part')}</button><button type="button" class="button ap-ghost" data-a="d-g:0">${t('d_no')}</button></div>` : `<div class="ap-wait"><img src="../learn/img/bleupanda_notebook.webp" width="1024" height="1024" alt=""><p>${t('hello')}</p></div>${s.hint ? `<div class="ap-block"><p>${L(k.h)}</p></div>` : ''}<div class="ap-acts"><button type="button" class="button button-primary" data-a="d-show">${t('d_cmp')}</button>${k.h && !s.hint ? `<button type="button" class="button ap-ghost" data-a="d-hint">${t('d_hint')}</button>` : ''}</div>`}</div></div>`; }
    return head(L(d.title), '', back) + tabs + body;
  }
  function docAct(name, arg) {
    const g = G(), id = page.id, r = Object.assign({ i: 0, g: [] }, g.sheets[id]);
    if (name === 'd-tab') page.tab = arg; else if (name === 'd-show') page.show = true; else if (name === 'd-hint') page.hint = true;
    else { if (name === 'd-again') { r.i = 0; r.g = []; } else { r.g[r.i] = Number(arg); r.i += 1; } r.at = Date.now(); g.sheets[id] = r; keepOwn(g); page.show = page.hint = false; }
    render(true);
  }

  /* ───────── Backup and offline copy ───────── */
  /* app/version.json is the only place where the version is written: the Android build reads the same file. */
  let version = ''; fetch('version.json').then((r) => r.json()).then((x) => { version = x.versionName; say('ap-ver', t('about', { v: version })); }).catch(() => {});
  const say = (id, m) => { const el = document.getElementById(id); if (el) el.textContent = m; };
  /* Gives a file to the student: the share window of Android (Files, Drive…), or a download. Refused when the student closes the window. */
  async function give(name, text) {
      if (SH.native) {
        const reg = window.capacitorExports.registerPlugin, f = await reg('Filesystem').writeFile({ path: name, data: text, directory: 'CACHE', encoding: 'utf8' });
        await reg('Share').share({ title: name, files: [f.uri] });
      } else { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
  }
  async function exportAll() {
    try {
      await give(`bleupanda-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(P.backup(Date.now()))); say('ap-save', t('expd'));
    } catch (e) { /* the student closed the share window */ }
  }
  function importFile(f) {
    if (!f || f.size > 8e6) return say('ap-save', t('bad'));
    f.text().then((x) => { const l = P.restore(JSON.parse(x)); mem = null; if (window.BP_SYNC.live) window.BP_SYNC.quiet(window.BP_SYNC.live.capture()); say('ap-save', t('impd', { n: l.length })); }).catch((e) => say('ap-save', t(e.message === 'newer' ? 'newer' : 'bad')));
  }
  async function saveOffline(b) {
    b.disabled = true; let i = 0, miss = 0;
    try {
      if (!window.BP_FILES) await new Promise((yes, no) => { const s = document.createElement('script'); s.src = 'files.js?v=4'; s.onload = yes; s.onerror = no; document.body.appendChild(s); });
      const c = await caches.open('bleupanda-pages'), l = window.BP_FILES.slice(), n = l.length;
      const one = async () => { while (l.length) { const u = new URL('../' + l.shift().split('/').map(encodeURIComponent).join('/'), location.href); try { const r = await fetch(u, { cache: 'no-cache' }); if (!r.ok) throw new Error(r.status); u.pathname = u.pathname.replace(/index\.html$/, ''); await c.put(u.href, r); i += 1; } catch (e) { miss += 1; } say('ap-off', t('offp', { i, n })); } };
      await Promise.all([one(), one(), one(), one()]);
      say('ap-off', t(miss ? 'offe' : 'offd'));
    } catch (e) { say('ap-off', t('offe')); }
    b.disabled = false;
  }

  /* ───────── Actions and router ───────── */
  function act(b) {
    const [n, ...rest] = b.dataset.a.split(':'), a = rest.join(':'), g = G(), o = g.open;
    if (n === 'lang') { P.pref('lang', a); P.speak(a); return render(true); }
    if (n === 'theme') { document.documentElement.dataset.theme = a; P.pref('theme', a); return render(true); }
    if (n === 'export') return exportAll(); if (n === 'offline') return saveOffline(b);
    if (n === 'update') { const U = window.BP_UPDATE; if (!U) return; const x = U.texts(LG); say('ap-up', x.checking); b.disabled = true; U.check('hand').then((r) => { b.disabled = false; say('ap-up', { none: x.last, failed: x.fail }[r] || ''); }); return; }
    if (n === 'secret') { const go = () => window.BP_SECRET.open(b); if (window.BP_SECRET) return go(); const s = document.createElement('script'); s.src = '../secret/secret.js?v=2'; s.onload = go; document.body.append(s); return; }
    if (n === 'd-zoom') { b.classList.toggle('is-big'); return; } if (n.startsWith('d-')) return docAct(n, a);
    if (n === 'g-pick') { if (chosen.includes(a)) chosen = chosen.filter((x) => x !== a); else if (chosen.length < 4) chosen.push(a); else return say('ap-max', t('maxp')); return render(true); }
    if (n === 'g-go') { const seen = (id) => { const i = g.log.findIndex((r) => r.set.includes(id)); return i < 0 ? 1e9 : i; }; g.open = { id: 'open', at: Date.now(), i: 0, ans: [], ord: [], set: chosen.map((c) => window.BP_GRAND.filter((x) => x.course === c).sort((x, y) => seen(y.id) - seen(x.id))[0].id) }; keepOwn(g); return render(); }
    if (n === 'g-gate') o.gate = true; else if (n === 'g-sel') o.sel = Number(a); else if (n === 'g-ok') return answer(o.sel); else if (n === 'g-none') return answer(null);
    else if (n === 'g-pause') o.pause = true; else if (n === 'g-resume') o.pause = false; else if (n === 'g-drop' || n === 'g-end') g.open = null;
    keepOwn(g); render(n === 'g-sel' || n === 'g-gate');
  }
  const script = (f) => new Promise((yes, no) => { const s = document.createElement('script'); s.src = f; s.onload = yes; s.onerror = no; document.body.appendChild(s); });
  /* The parts that wait for the device: the notes, the account. */
  async function extra(r) {
    if (r === 'notes') { await SH.notes; if (!window.BP_NOTES_PAGE) await script('notes-page.js?v=1').catch(() => {}); const e = document.getElementById('notes-page'); if (e && window.BP_NOTES_PAGE) window.BP_NOTES_PAGE.mount(e, { L, lang: () => LG, cname: (id, c) => (CAT[id] ? cname(id, c) : ''), typeset, give }); }
    if (r === 'home') { await SH.notes; const S = window.BP_NOTES_STORE, e = document.getElementById('ap-ndue'); if (S && e) { const l = await S.all().catch(() => []), m = await S.get('backup').catch(() => null); if (S.reminder(l, m || {}, Date.now())) { e.hidden = false; e.className = 'ap-block np-due'; e.innerHTML = `<p>${t('ndue')}</p><a class="text-link" href="#/notes">${t('nexp')}</a>`; } } }
    if (r === 'settings') { const e = document.getElementById('ap-account'), A = e && await window.BP_SYNC.account(); if (A && e.isConnected) { if (!window.BP_ACCOUNT_PAGE) await script('account.js?v=1').catch(() => {}); if (window.BP_ACCOUNT_PAGE) window.BP_ACCOUNT_PAGE(e, LG); } }
  }
  function render(stay) {
    LG = SH.lang(); const y = scrollY; document.documentElement.lang = LG; document.documentElement.dir = base() === 'ar' ? 'rtl' : 'ltr';
    const [r, a, b] = location.hash.replace(/^#\/?/, '').split('/'), f = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.a : '';
    view.innerHTML = (V[r || 'home'] || V.home)(a, b); typeset(view); extra(r || 'home');
    document.title = `${(view.querySelector('h1') || {}).textContent || ''} | BleuPanda`;
    document.body.classList.toggle('ap-on', r === 'challenge' && !!view.querySelector('.ap-work'));
    SH.redraw(); const x = f && view.querySelector(`[data-a="${f}"]`);
    if (stay) { scrollTo(0, y); if (x) x.focus({ preventScroll: true }); } else scrollTo(0, 0);
  }
  view.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) act(b); });
  view.addEventListener('change', (e) => { if (e.target.dataset.import !== undefined) { importFile(e.target.files[0]); e.target.value = ''; } });
  addEventListener('hashchange', () => { page.show = page.hint = false; render(); const h = view.querySelector('h1'); if (h) h.focus({ preventScroll: true }); });
  addEventListener('bp:progress', () => { mem = null; render(true); });
  addEventListener('pageshow', (e) => { if (e.persisted) { mem = null; render(true); } });      // back from a lesson: show the new progress
  render();
})();
