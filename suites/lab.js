/* "Séance" tab: the BleuPanda learning methods for a science course.
   learn/engine.js plans the session, this file is the subject module (which methods fit which concept) and the player.
   Material: S.lab[conceptId] (see dipole-rl/content/lab-a.js). Curves: window.SU_MODEL (dipole-rl/content/model.js).
   Progress lives inside the course state (state.learn, state.lab), so backup, import and reset cover it.
   The page works from answers and simple rules; there is no AI and no server. */
(function () {
  'use strict';
  const S = window.SUITES, DAY = 86400000, WAIT = 600000;
  const UI = {
    fr: {
      tabLab: 'Séance', tabExam: 'Examen', lab_exam: 'Tu peux aussi passer une vraie épreuve sur papier : sujet complet, montre et barème.', lab_examGo: 'Ouvrir l’examen sur papier', lab_open: 'Séance sur ce concept', lab_title: 'Prépare ta séance', lab_intro: 'Dis ce que tu veux faire et combien de temps tu as. La séance se construit avec tes réponses précédentes.',
      lab_goal: 'Ton objectif', lab_time: 'Ton temps', lab_min: '{n} min', lab_how: 'Comment tu travailles', lab_screen: 'Écran seul', lab_paper: 'Téléphone et papier', lab_screenCap: 'Partout : tu réponds sur l’écran.', lab_paperCap: 'Tu résous sur papier d’abord, puis tu vérifies ici.', lab_kit: 'Prépare : cahier, stylo, règle, calculatrice.',
      lab_topic: 'Concept', lab_auto: 'Choisi selon mes réponses', lab_plan: 'Ta séance', lab_total: 'environ {n} min', lab_start: 'Commencer', lab_resume: 'Reprendre ma séance', lab_resumeAt: 'Étape {i} sur {n}', lab_drop: 'Abandonner cette séance', lab_first: 'Rien à réviser pour l’instant : cette séance commence par apprendre.',
      lab_map: 'Ce que montrent tes réponses', lab_due: 'à revoir maintenant', lab_leave: 'Enregistrer et quitter', lab_step: '{i} sur {n}', lab_next: 'Continuer', lab_again: 'Préparer une autre séance',
      g_new: 'Apprendre du nouveau', g_review: 'Réviser avant d’oublier', g_weak: 'Réparer un point faible', g_hard: 'M’entraîner sur du difficile', g_exam: 'Préparer un contrôle', g_explore: 'Explorer par curiosité',
      m_problem: 'Un problème d’abord', m_discovery: 'Découverte', m_visual: 'Voir', m_recall: 'Rappel actif', m_practice: 'Entraînement', m_explain: 'Expliquer', m_transfer: 'Situation nouvelle', m_interleave: 'Mélange', m_independent: 'Sur papier', m_repair: 'Réparation', m_predict: 'Prédire', m_simulation: 'Expérience', m_derivation: 'Démonstration',
      w_problem: 'une question avant la règle', w_discovery: 'tu trouves la règle toi-même', w_visual: 'voir la relation bouger', w_recall: 'que te reste-t-il en mémoire ?', w_practice: 'utiliser l’idée tout de suite', w_explain: 'si tu l’expliques, tu l’as comprise', w_transfer: 'un cas que tu n’as pas encore vu', w_interleave: 'choisir la bonne loi toi-même', w_independent: 'une réponse complète, seul', w_repair: 'tes erreurs reviennent autrement', w_predict: 'décider avant de regarder', w_simulation: 'changer une grandeur et observer', w_derivation: 'savoir d’où vient la formule',
      k_new: 'Pas commencé', k_met: 'Découvert', x_met: 'Tu l’as découvert. Il manque encore des questions pour savoir si c’est acquis.', k_not: 'Pas encore compris', k_developing: 'En progrès', k_reinforce: 'À renforcer', k_mastered: 'Maîtrisé',
      x_new: 'Aucune réponse pour l’instant.', x_not: 'Moins de la moitié de tes dernières réponses sont justes.', x_developing: 'Bon départ : il faut encore quelques questions différentes.', x_reinforce: 'À revoir : le temps passe, ou une même confusion revient.', x_mastered: 'Des questions différentes réussies, aussi dans un cas nouveau.',
      p_ask: 'Quelle est ta première idée ? Il n’y a pas de mauvaise réponse ici.', p_keep: 'Garde cette idée en tête. La suite va la confirmer ou la corriger.',
      d_look: 'Observe, puis trouve la règle', d_found: 'Ta règle est confirmée', q_right: 'Oui.', q_no: 'Pas encore. Essaie autrement.', pr_head: 'Avant de regarder, prédis', pr_ok: 'Ta prédiction est bonne. Vérifie-la maintenant.', pr_no: 'Bonne chose à découvrir : ta prédiction ne tient pas. Voici pourquoi.',
      s_change: 'Change une grandeur', s_first: 'Déplace d’abord le curseur demandé.', s_reset: 'Valeurs de départ', s_ghost: 'En pointillés : la courbe de départ.', s_sum: 'somme', s_look: 'Observe', s_other: 'Voir une autre explication', s_model: 'Modèle calculé : générateur idéal, bobine linéaire.', s_graph: 'Graphique calculé. Les valeurs au curseur sont écrites au-dessus.',
      der_head: 'Construis la formule ligne par ligne', der_step: 'Ligne {i} sur {n}', der_done: 'Tu l’as construite.',
      r_head: 'Ferme le cours et cherche dans ta mémoire', r_tip: 'Prends ton temps. Dis-le ou écris-le avant de regarder.', r_show: 'Comparer', r_no: 'Rien', r_part: 'Une partie', r_yes: 'Je l’avais', 
      e_head: 'Explique à un ami', e_tip: 'À voix haute, sur papier ou ici. Des mots simples suffisent.', e_ph: 'Facultatif : écris ton explication', e_done: 'J’ai expliqué', e_cmp: 'Une bonne explication contient', e_then: 'Une question va vérifier ce point.',
      a_head: 'Prends ta feuille', a_away: 'Tu peux poser le téléphone.', a_done: 'J’ai fini', a_hint: 'Un indice', a_enter: 'Entre tes résultats', a_check: 'Vérifier', a_sol: 'Voir la solution', a_unit: 'Bons chiffres, mais regarde l’unité ou la puissance de 10.', a_sign: 'Bonne valeur, mais regarde le signe.', a_off: 'Ce n’est pas ça. Relis ta ligne de calcul.', a_empty: 'Écris un nombre.', a_cmp: 'Compare avec ta feuille', a_yes: 'Oui', a_not: 'Pas encore', a_one: 'Une solution possible',
      gate_t: 'Résous d’abord sur papier.', gate_p: 'Écris ta réponse avant de voir les choix.', gate_go: 'J’ai ma réponse',
      c_sure: 'Je suis sûr de moi', c_not: 'J’hésite', c_pick: 'Choisis une réponse, puis dis si tu es sûr.', c_blind: 'Tu étais sûr : note bien cette erreur, elle reviendra.', c_fix: 'Une ancienne erreur, sous une autre forme.', c_fixed: 'Erreur réparée.',
      end_all: 'Aucune erreur au premier essai.', end_good: 'Solide. Regarde quand même les points ci-dessous.', end_low: 'Tu sais maintenant quoi travailler. C’est utile.', end_none: 'Séance terminée.', end_first: 'Au premier essai', end_time: 'Durée', end_steps: 'Étapes', end_show: 'Ce que montrent tes réponses', end_next: 'Prochaine révision : {d}', end_day: 'demain', end_days: 'dans {n} jours'
    },
    en: {
      tabLab: 'Session', tabExam: 'Exam', lab_exam: 'You can also sit a real paper exam: a complete paper, a clock and a marking scheme.', lab_examGo: 'Open the paper exam', lab_open: 'Session on this concept', lab_title: 'Plan your session', lab_intro: 'Say what you want to do and how much time you have. The session is built from your earlier answers.',
      lab_goal: 'Your goal', lab_time: 'Your time', lab_min: '{n} min', lab_how: 'How you work', lab_screen: 'Screen only', lab_paper: 'Phone and paper', lab_screenCap: 'Anywhere: you answer on the screen.', lab_paperCap: 'Solve on paper first, then check here.', lab_kit: 'Get ready: notebook, pen, ruler, calculator.',
      lab_topic: 'Concept', lab_auto: 'Chosen from my answers', lab_plan: 'Your session', lab_total: 'about {n} min', lab_start: 'Start', lab_resume: 'Resume my session', lab_resumeAt: 'Step {i} of {n}', lab_drop: 'Drop this session', lab_first: 'Nothing to review yet: this session teaches first.',
      lab_map: 'What your answers show', lab_due: 'review now', lab_leave: 'Save and leave', lab_step: '{i} of {n}', lab_next: 'Continue', lab_again: 'Plan another session',
      g_new: 'Learn something new', g_review: 'Review before I forget', g_weak: 'Fix a weak point', g_hard: 'Practise difficult exercises', g_exam: 'Prepare for a test', g_explore: 'Explore out of curiosity',
      m_problem: 'Problem first', m_discovery: 'Discovery', m_visual: 'See it', m_recall: 'Active recall', m_practice: 'Practice', m_explain: 'Explain it', m_transfer: 'New situation', m_interleave: 'Mixed practice', m_independent: 'On paper', m_repair: 'Repair', m_predict: 'Predict', m_simulation: 'Experiment', m_derivation: 'Derive it',
      w_problem: 'a question before the rule', w_discovery: 'you find the rule yourself', w_visual: 'watch the relation move', w_recall: 'what is left in your memory?', w_practice: 'use the idea at once', w_explain: 'if you can explain it, you own it', w_transfer: 'a case you have not seen yet', w_interleave: 'choose the right law yourself', w_independent: 'a complete answer, alone', w_repair: 'your mistakes return in another form', w_predict: 'decide before you look', w_simulation: 'change one quantity and observe', w_derivation: 'know where the formula comes from',
      k_new: 'Not started', k_met: 'Discovered', x_met: 'You have discovered it. Some questions are still needed to know if it is solid.', k_not: 'Not understood yet', k_developing: 'Developing', k_reinforce: 'Needs reinforcement', k_mastered: 'Mastered',
      x_new: 'No answers yet.', x_not: 'Less than half of your last answers were right.', x_developing: 'Good start: a few more different questions are needed.', x_reinforce: 'Worth another look: time has passed, or the same confusion came back.', x_mastered: 'Different questions right, also in a new situation.',
      p_ask: 'What is your first idea? There is no wrong answer here.', p_keep: 'Keep this idea in mind. What follows will confirm it or correct it.',
      d_look: 'Observe, then find the rule', d_found: 'Your rule is confirmed', q_right: 'Yes.', q_no: 'Not yet. Try another way.', pr_head: 'Before you look, predict', pr_ok: 'Your prediction is right. Now check it.', pr_no: 'Good thing to discover: your prediction does not hold. Here is why.',
      s_change: 'Change one quantity', s_first: 'Move the requested slider first.', s_reset: 'Starting values', s_ghost: 'Dotted: the starting curve.', s_sum: 'sum', s_look: 'Observe', s_other: 'See another explanation', s_model: 'Computed model: ideal generator, linear coil.', s_graph: 'Computed graph. The values at the cursor are written above.',
      der_head: 'Build the formula line by line', der_step: 'Line {i} of {n}', der_done: 'You built it.',
      r_head: 'Close the lesson and search your memory', r_tip: 'Take your time. Say it or write it before you look.', r_show: 'Compare', r_no: 'Nothing', r_part: 'A part', r_yes: 'I had it',
      e_head: 'Explain it to a friend', e_tip: 'Out loud, on paper or here. Simple words are enough.', e_ph: 'Optional: type your explanation', e_done: 'I have explained it', e_cmp: 'A good explanation contains', e_then: 'One question will check this point.',
      a_head: 'Take your paper', a_away: 'You can put the phone down.', a_done: 'I have finished', a_hint: 'A hint', a_enter: 'Enter your results', a_check: 'Check', a_sol: 'See the solution', a_unit: 'Right digits, but look at the unit or the power of 10.', a_sign: 'Right value, but look at the sign.', a_off: 'That is not it. Read your working again.', a_empty: 'Write a number.', a_cmp: 'Compare with your paper', a_yes: 'Yes', a_not: 'Not yet', a_one: 'One possible solution',
      gate_t: 'Solve it on paper first.', gate_p: 'Write your answer before you see the choices.', gate_go: 'I have my answer',
      c_sure: 'I am sure', c_not: 'I am not sure', c_pick: 'Choose an answer, then say if you are sure.', c_blind: 'You were sure: note this mistake, it will come back.', c_fix: 'An old mistake, in another form.', c_fixed: 'Mistake repaired.',
      end_all: 'Not a single mistake on the first try.', end_good: 'Solid. Still look at the points below.', end_low: 'You found out what to work on. That is useful.', end_none: 'Session finished.', end_first: 'First try', end_time: 'Time', end_steps: 'Steps', end_show: 'What your answers show', end_next: 'Next review: {d}', end_day: 'tomorrow', end_days: 'in {n} days'
    },
    ar: {
      tabLab: 'حصة', tabExam: 'امتحان', lab_exam: 'يمكنك أيضا اجتياز امتحان حقيقي على الورقة: موضوع كامل وساعة وسلم تنقيط.', lab_examGo: 'فتح الامتحان على الورقة', lab_open: 'حصة حول هذا المفهوم', lab_title: 'حضر حصتك', lab_intro: 'حدد ما تريد فعله والوقت المتوفر لديك. تُبنى الحصة انطلاقا من أجوبتك السابقة.',
      lab_goal: 'هدفك', lab_time: 'وقتك', lab_min: '{n} دقيقة', lab_how: 'كيف تعمل', lab_screen: 'الشاشة فقط', lab_paper: 'الهاتف والورقة', lab_screenCap: 'في أي مكان: تجيب على الشاشة.', lab_paperCap: 'تحل على الورقة أولا ثم تتحقق هنا.', lab_kit: 'حضر: دفترا وقلما ومسطرة وآلة حاسبة.',
      lab_topic: 'المفهوم', lab_auto: 'حسب أجوبتي', lab_plan: 'حصتك', lab_total: 'حوالي {n} دقيقة', lab_start: 'ابدأ', lab_resume: 'أتابع حصتي', lab_resumeAt: 'المرحلة {i} من {n}', lab_drop: 'إلغاء هذه الحصة', lab_first: 'لا يوجد ما تراجعه الآن: تبدأ هذه الحصة بالتعلم.',
      lab_map: 'ما تبينه أجوبتك', lab_due: 'للمراجعة الآن', lab_leave: 'حفظ وخروج', lab_step: '{i} من {n}', lab_next: 'متابعة', lab_again: 'تحضير حصة أخرى',
      g_new: 'أتعلم شيئا جديدا', g_review: 'أراجع قبل أن أنسى', g_weak: 'أصلح نقطة ضعف', g_hard: 'أتمرن على الصعب', g_exam: 'أستعد لفرض', g_explore: 'أستكشف بدافع الفضول',
      m_problem: 'المشكلة أولا', m_discovery: 'اكتشاف', m_visual: 'أرى', m_recall: 'استرجاع نشط', m_practice: 'تدريب', m_explain: 'أشرح', m_transfer: 'وضعية جديدة', m_interleave: 'تمارين مختلطة', m_independent: 'على الورقة', m_repair: 'إصلاح', m_predict: 'أتوقع', m_simulation: 'تجربة', m_derivation: 'برهان',
      w_problem: 'سؤال قبل القاعدة', w_discovery: 'تجد القاعدة بنفسك', w_visual: 'ترى العلاقة تتحرك', w_recall: 'ماذا بقي في ذاكرتك؟', w_practice: 'تستعمل الفكرة فورا', w_explain: 'إذا شرحتها فقد فهمتها', w_transfer: 'حالة لم ترها من قبل', w_interleave: 'تختار القانون المناسب بنفسك', w_independent: 'جواب كامل بمفردك', w_repair: 'أخطاؤك تعود بشكل آخر', w_predict: 'تقرر قبل أن تنظر', w_simulation: 'تغير مقدارا وتلاحظ', w_derivation: 'تعرف من أين تأتي الصيغة',
      k_new: 'لم يبدأ', k_met: 'تم اكتشافه', x_met: 'لقد اكتشفته. تلزم بعض الأسئلة لمعرفة هل هو مكتسب.', k_not: 'غير مفهوم بعد', k_developing: 'في تقدم', k_reinforce: 'يحتاج إلى تعزيز', k_mastered: 'متقن',
      x_new: 'لا توجد أجوبة بعد.', x_not: 'أقل من نصف أجوبتك الأخيرة صحيح.', x_developing: 'بداية جيدة: تلزم بعض الأسئلة المختلفة.', x_reinforce: 'يستحق المراجعة: مر الوقت أو تكرر نفس الخلط.', x_mastered: 'أسئلة مختلفة صحيحة، حتى في وضعية جديدة.',
      p_ask: 'ما فكرتك الأولى؟ لا يوجد جواب خاطئ هنا.', p_keep: 'احتفظ بهذه الفكرة. ما يلي سيؤكدها أو يصححها.',
      d_look: 'لاحظ ثم أوجد القاعدة', d_found: 'قاعدتك صحيحة', q_right: 'نعم.', q_no: 'ليس بعد. حاول بطريقة أخرى.', pr_head: 'قبل أن تنظر، توقع', pr_ok: 'توقعك صحيح. تحقق منه الآن.', pr_no: 'اكتشاف مفيد: توقعك غير صحيح. إليك السبب.',
      s_change: 'غير مقدارا واحدا', s_first: 'حرك أولا المؤشر المطلوب.', s_reset: 'قيم البداية', s_ghost: 'المتقطع: منحنى البداية.', s_sum: 'المجموع', s_look: 'لاحظ', s_other: 'شرح آخر', s_model: 'نموذج محسوب: مولد مثالي ووشيعة خطية.', s_graph: 'مبيان محسوب. القيم عند المؤشر مكتوبة في الأعلى.',
      der_head: 'ابن الصيغة سطرا بسطر', der_step: 'السطر {i} من {n}', der_done: 'لقد بنيتها.',
      r_head: 'أغلق الدرس وابحث في ذاكرتك', r_tip: 'خذ وقتك. قلها أو اكتبها قبل أن تنظر.', r_show: 'قارن', r_no: 'لا شيء', r_part: 'جزء منه', r_yes: 'كان عندي',
      e_head: 'اشرح لصديقك', e_tip: 'بصوت عال أو على الورقة أو هنا. كلمات بسيطة تكفي.', e_ph: 'اختياري: اكتب شرحك', e_done: 'لقد شرحت', e_cmp: 'الشرح الجيد يتضمن', e_then: 'سؤال واحد سيتحقق من هذه النقطة.',
      a_head: 'خذ ورقتك', a_away: 'يمكنك وضع الهاتف جانبا.', a_done: 'انتهيت', a_hint: 'تلميح', a_enter: 'أدخل نتائجك', a_check: 'تحقق', a_sol: 'رؤية الحل', a_unit: 'الأرقام صحيحة لكن انتبه للوحدة أو لقوة 10.', a_sign: 'القيمة صحيحة لكن انتبه للإشارة.', a_off: 'ليست هذه. أعد قراءة حسابك.', a_empty: 'اكتب عددا.', a_cmp: 'قارن مع ورقتك', a_yes: 'نعم', a_not: 'ليس بعد', a_one: 'حل ممكن',
      gate_t: 'حل على الورقة أولا.', gate_p: 'اكتب جوابك قبل رؤية الاختيارات.', gate_go: 'عندي جوابي',
      c_sure: 'أنا متأكد', c_not: 'لست متأكدا', c_pick: 'اختر جوابا ثم حدد هل أنت متأكد.', c_blind: 'كنت متأكدا: سجل هذا الخطأ جيدا، سيعود.', c_fix: 'خطأ قديم بشكل آخر.', c_fixed: 'تم إصلاح الخطأ.',
      end_all: 'لا خطأ من أول محاولة.', end_good: 'جيد. انظر مع ذلك إلى النقط أسفله.', end_low: 'عرفت الآن ما يجب أن تعمل عليه. وهذا مفيد.', end_none: 'انتهت الحصة.', end_first: 'من أول محاولة', end_time: 'المدة', end_steps: 'المراحل', end_show: 'ما تبينه أجوبتك', end_next: 'المراجعة القادمة: {d}', end_day: 'غدا', end_days: 'بعد {n} أيام'
    }
  };
  Object.keys(UI).forEach((l) => { S.ui[l] = Object.assign({}, UI[l], S.ui[l]); });

  const SIZE = { paper_first_kit: [1296, 960], paper_first_feedback: [1200, 900], paper_first_solving: [1200, 900], paper_first_lap_desk: [1200, 896], paper_first_places: [1376, 768] };
  const img = (n, cls) => { const [w, h] = SIZE[n] || [1024, 1024]; return `<img class="${cls}" src="../learn/img/${n}.webp" width="${w}" height="${h}" alt="" decoding="async">`; };
  const PIC = { problem: 'learning_problem_based', discovery: 'learning_discovery', visual: 'learning_visual', recall: 'learning_active_recall', practice: 'bleupanda_writing', explain: 'learning_feynman', transfer: 'bleupanda_investigating', interleave: 'learning_interleaved_practice', independent: 'paper_first_solving', repair: 'learning_spaced_repetition', predict: 'bleupanda_thinking', simulation: 'learning_simulation', derivation: 'bleupanda_equations' };
  const GOALS = ['new', 'review', 'weak', 'hard', 'exam', 'explore'], STAGES = ['understand', 'apply', 'mastery'];

  /* Reads a number typed by a student: 5,7 · 5.7 · 1,6×10^4 · 1.6e4 · −4 */
  function parseNum(x) {
    const s = String(x).trim().replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[−–]/g, '-').replace(/[\s\u00a0\u202f]/g, '').replace(/[,٫]/g, '.').replace(/[×x*·]10\^?\(?([+-]?\d+)\)?/i, 'e$1');
    return /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s) ? Number(s) : NaN;
  }
  /* 'ok' | 'empty' | 'sign' | 'unit' | 'off'. Tolerance 3 %: rounding is accepted, a wrong method is not. */
  function judge(text, want) {
    const v = parseNum(text); if (isNaN(v)) return 'empty';
    const near = (a, b) => Math.abs(a - b) <= 0.03 * Math.abs(b);
    if (near(v, want)) return 'ok';
    if (near(-v, want)) return 'sign';
    if (v && want && v / want > 0) { const e = Math.log10(v / want), r = Math.round(e); if (r && near(v / Math.pow(10, r), want)) return 'unit'; }
    return 'off';
  }

  function create(api) {
    const { L, t, typeset } = api, X = S.lab, IDS = S.outline.map((o) => o.id).filter((id) => X[id]);
    const shuffle = (a) => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
    const title = (id) => L(S.outline.find((o) => o.id === id).title), num = (id) => S.outline.findIndex((o) => o.id === id) + 1;
    const QS = {}; IDS.forEach((c) => STAGES.forEach((g) => S.concepts[c].stages[g].forEach((q) => { QS[q.id] = Object.assign({ concept: c, stage: g }, q); })));
    const pool = (c) => Object.values(QS).filter((q) => q.concept === c);
    const store = () => { const st = api.state(); if (!st.lab || typeof st.lab !== 'object') st.lab = {}; ['last', 'miss', 'found', 'pred'].forEach((k) => { if (!st.lab[k] || typeof st.lab[k] !== 'object') st.lab[k] = {}; }); if (!Array.isArray(st.lab.log)) st.lab.log = []; return st.lab; };

    /* ───────── Facts from checked answers ───────── */
    let fixing = null;   // id of the old mistake that the current question repairs
    function seen(q, ok, mis) {
      if (!QS[q.id]) return;
      const s = store(), now = Date.now();
      s.last[q.id] = { ok: ok ? 1 : 0, at: now };
      s.log.push({ q: q.id, c: q.concept, ok: ok ? 1 : 0, m: mis || '' }); s.log = s.log.slice(-300);
      if (ok) { delete s.miss[q.id]; if (fixing) delete s.miss[fixing]; } else s.miss[q.id] = { m: mis || '', at: now };
    }
    // Open mistakes: recorded here, or never answered right in the course quizzes before this tab existed.
    function misses(now) {
      const s = store(), rec = api.state().questions;
      return Object.values(QS).filter((q) => (s.miss[q.id] ? now - s.miss[q.id].at >= WAIT : !s.last[q.id] && rec[q.id] && rec[q.id].attempts && !rec[q.id].firstCorrect)).sort((a, b) => ((s.miss[a.id] || {}).at || 0) - ((s.miss[b.id] || {}).at || 0));
    }
    const age = (q) => { const s = store(), r = api.state().questions[q.id]; return s.last[q.id] ? s.last[q.id].at : r && r.attempts ? 1 : 0; };
    const fresh = (l, used) => shuffle(l.filter((q) => !used.includes(q.id))).sort((a, b) => age(a) - age(b));
    const ex = (q, x) => Object.assign({ type: 'ex', id: q.id, c: q.concept }, x);

    const mod = {
      concepts: () => IDS, kind: (id) => X[id].kind, title,
      signals(id) {
        const s = store(), rec = api.state().questions, qs = pool(id), log = s.log.filter((x) => x.c === id), last = log.slice(-6);
        const old = qs.filter((q) => rec[q.id] && rec[q.id].attempts), n = Math.max(log.length, old.length);
        const acc = last.length >= 3 ? last.filter((x) => x.ok).length / last.length : old.length ? old.reduce((a, q) => a + rec[q.id].firstCorrect / rec[q.id].attempts, 0) / old.length : 0;
        const right = qs.filter((q) => (s.last[q.id] ? s.last[q.id].ok : rec[q.id] && rec[q.id].firstCorrect)), transfer = right.filter((q) => q.difficulty === 3).length;
        const tags = {}; log.slice(-10).forEach((x) => { if (!x.ok && x.m) tags[x.m] = (tags[x.m] || 0) + 1; });
        const done = api.mastered(id) && acc >= 0.7;
        return { n, acc, right: right.length, transfer, repeated: Object.keys(tags).filter((k) => tags[k] >= 2), mastered: done || (right.length >= 4 && transfer >= 1 && acc >= 0.75), open: qs.filter((q) => s.miss[q.id]).length };
      },
      has(m, id, ctx) {
        if (m === 'repair') return misses(ctx.now).length > 0;
        if (m === 'interleave') return IDS.filter((c) => mod.signals(c).n).length >= 3;
        if (!id) return false;
        const x = X[id], s = store();
        if (m === 'practice' || m === 'transfer' || m === 'recall' || m === 'visual') return true;
        if (m === 'problem') return !s.found[id] || ctx.goal === 'explore';
        if (m === 'discovery') return !!x.disc && !s.found[id];
        if (m === 'predict') return !!x.predict && !s.pred[id];
        if (m === 'simulation') return !!x.ask;
        if (m === 'derivation') return !!x.derive;
        if (m === 'independent') return !!x.paper && !!ctx.paper;   // never asks for paper in a screen-only session
        return m === 'explain' && !!x.explain;
      },
      build(st, ctx) {
        const c = st.c, used = ctx.used, gate = ctx.paper;
        if (st.method === 'repair') return misses(ctx.now).slice(0, 4).map((q) => {
          // The same confusion in another question; the same question only when no other one exists.
          const m = (store().miss[q.id] || {}).m, alt = pool(q.concept).filter((o) => o.id !== q.id && !used.includes(o.id) && o.options.some((p) => p.mis === m))[0] || q;
          used.push(alt.id); return ex(alt, { gate, fix: q.id });
        });
        if (st.method === 'interleave') { const l = IDS.filter((id) => mod.signals(id).n), out = []; shuffle(l).slice(0, 4).forEach((id) => { const q = fresh(pool(id).filter((o) => o.difficulty > 1), used)[0]; if (q) out.push(ex(q, { gate })); }); return out; }
        if (st.method === 'practice') return fresh(pool(c).filter((q) => q.difficulty < 3), used).slice(0, 3).sort((a, b) => QS[a.id].difficulty - QS[b.id].difficulty).map((q) => ex(q, { gate }));
        if (st.method === 'transfer') return fresh(pool(c).filter((q) => q.difficulty === 3), used).slice(0, 1).map((q) => ex(q, { gate }));
        if (st.method === 'explain') { const q = used.includes(X[c].explain.next) ? fresh(pool(c).filter((o) => o.difficulty > 1), used)[0] : QS[X[c].explain.next]; return [{ type: 'explain', c }].concat(q ? [ex(q)] : []); }
        if (st.method === 'recall') { const r = api.state().recall, l = S.recall.filter((x) => x.concept === c).sort((a, b) => ((r[a.id] || {}).due || 0) - ((r[b.id] || {}).due || 0)); return [{ type: 'recall', c, ids: l.slice(0, 2).map((x) => x.id) }]; }
        return [{ type: st.method, c }];
      }
    };
    const LEARN = window.BP_ENGINE.create(mod, 'learn', {
      getItem: () => JSON.stringify(api.state().learn || null),
      setItem: (k, v) => { api.state().learn = JSON.parse(v); api.save(); }
    });
    // Two practice blocks at most: a concept has five questions below the "new situation" level.
    function makePlan(o) {
      const p = LEARN.plan(Object.assign({ now: Date.now() }, o)), n = {};
      p.steps = p.steps.filter((s) => s.method !== 'practice' || (n[s.c] = (n[s.c] || 0) + 1) <= 2);
      // Within a concept, practise before the unfamiliar case and the long paper task.
      const late = (s) => (s.method === 'transfer' || s.method === 'independent' ? 1 : 0), at = (s) => (s.c ? p.steps.findIndex((k) => k.c === s.c) : p.steps.indexOf(s));
      p.steps = p.steps.map((s) => ({ s, a: at(s), l: late(s) })).sort((x, y) => x.a - y.a || x.l - y.l).map((x) => x.s);
      p.total = Math.round(p.steps.reduce((a, s) => a + s.min, 0));
      return p;
    }

    /* ───────── Player ───────── */
    let host = null, pick = null, plan = null, simOff = null;
    const run = () => LEARN.data.open, item = () => { const r = run(); const it = r.queue[r.i]; if (!it.s) it.s = {}; return it; };
    const keep = () => LEARN.save();
    const btn = (act, label, ghost, dis) => `<button class="button ${ghost ? 'su-button-ghost' : 'button-primary'}" type="button" data-l="${act}"${dis ? ' disabled' : ''}>${label}</button>`;
    const nextBtn = () => `<div class="su-actions">${btn('next', `${t('lab_next')} <span aria-hidden="true">→</span>`)}</div>`;
    const talk = (n, text) => `<div class="lab-talk">${img(n, 'lab-char')}<div class="lab-bubble">${text}</div></div>`;
    const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const fmt = (v) => { const n = Math.abs(v) < 1e-9 ? 0 : Number(v.toPrecision(3)); return api.lang() === 'en' ? String(n) : String(n).replace('.', ','); };
    function score(c, ok) { const r = run(); r.total += 1; if (ok) r.right += 1; if (!r.by[c]) r.by[c] = [0, 0]; r.by[c][1] += 1; if (ok) r.by[c][0] += 1; }

    /* A three-choice question: the first option of Q is right, wrong picks show the hint and can be retried. */
    function choice(Q, s, key) {
      const a = s[key] || (s[key] = { o: shuffle([0, 1, 2]), bad: [], ok: false });
      return `<p class="lab-q">${L(Q.q)}</p><div class="su-options">${a.o.map((i) => `<button type="button" class="su-option lab-opt${a.ok && i === 0 ? ' is-correct' : ''}${a.bad.includes(i) ? ' is-wrong' : ''}" data-l="ans:${key}:${i}"${a.ok || a.bad.includes(i) ? ' disabled' : ''}><span class="su-otext">${L(Q.o[i])}</span></button>`).join('')}</div>
        <div class="su-feedback" aria-live="polite">${a.ok ? '' : a.bad.length ? `<div class="su-fb su-fb-ko"><p><strong>${t('q_no')}</strong> ${L(Q.h)}</p></div>` : ''}</div>`;
    }

    const VIEW = {
      problem(it) {
        const x = X[it.c].prob, s = it.s;
        return `<div class="lab-situation">${L(x.s)}</div><p class="su-muted">${t('p_ask')}</p>
          <div class="su-options">${x.o.map((o, i) => `<button type="button" class="su-option lab-opt${s.pick === i ? ' is-picked' : ''}" data-l="idea:${i}" aria-pressed="${s.pick === i}"><span class="su-otext">${L(o)}</span></button>`).join('')}</div>
          ${s.pick === undefined ? '' : `<p class="su-note lab-gap">${t('p_keep')}</p>${nextBtn()}`}`;
      },
      discovery(it) {
        const x = X[it.c].disc, s = it.s, a = s.a && s.a.ok, b = s.b && s.b.ok;
        if (a && b) return `<div class="lab-found">${img('bleupanda_discovering', 'lab-char lab-big')}<div><h2 class="su-h2">${t('d_found')}</h2><div class="su-key">${L(x.rule)}</div></div></div>${nextBtn()}`;
        return `<h2 class="su-h2">${t('d_look')}</h2><div class="lab-see">${L(x.see)}</div>${a ? `<p class="su-note su-note-ok lab-gap">${t('q_right')} ${L(x.a.o[0])}</p>${choice(x.b, s, 'b')}` : choice(x.a, s, 'a')}`;
      },
      predict(it) {
        const Q = X[it.c].predict, s = it.s;
        const o = s.o || (s.o = shuffle([0, 1, 2]));
        return `<h2 class="su-h2">${t('pr_head')}</h2><p class="lab-q">${L(Q.q)}</p><div class="su-options">${o.map((i) => `<button type="button" class="su-option lab-opt${s.p !== undefined && i === 0 ? ' is-correct' : s.p === i ? ' is-wrong' : ''}" data-l="pred:${i}"${s.p !== undefined ? ' disabled' : ''}><span class="su-otext">${L(Q.o[i])}</span></button>`).join('')}</div>
          <div class="su-feedback" aria-live="polite">${s.p === undefined ? '' : `<div class="su-fb ${s.p === 0 ? 'su-fb-ok' : 'su-fb-ko'}"><p><strong>${t(s.p === 0 ? 'pr_ok' : 'pr_no')}</strong></p><p>${L(Q.h)}</p></div>`}</div>${s.p === undefined ? '' : nextBtn()}`;
      },
      simulation(it) {
        const x = X[it.c], s = it.s;
        return `<h2 class="su-h2">${t('s_change')}</h2><div class="lab-situation">${L(x.ask.s)}</div><div id="lab-sim"></div>
          <div id="lab-ask">${s.moved ? choice(x.ask.q, s, 'q') : `<p class="su-note lab-gap">${t('s_first')}</p>`}</div>${s.q && s.q.ok ? `<div class="su-fb su-fb-ok"><p><strong>${t('q_right')}</strong> ${L(x.ask.q.h)}</p></div>${nextBtn()}` : ''}`;
      },
      visual(it) {
        const x = X[it.c], alt = (S.concepts[it.c].alt || [])[0];
        return `<p class="lab-situation"><strong>${t('s_look')}.</strong> ${L(x.sim.look)}</p><div id="lab-sim"></div>${alt ? `<details class="lab-more"><summary>${t('s_other')}</summary><div class="su-prose">${L(alt.text)}</div></details>` : ''}${nextBtn()}`;
      },
      derivation(it) {
        const x = X[it.c].derive, s = it.s, n = s.n || 0, done = n >= x.st.length;
        return `<h2 class="su-h2">${t('der_head')}</h2><p class="lab-situation">${L(x.g)}</p>
          ${n ? `<ol class="lab-lines">${x.st.slice(0, n).map((k) => `<li>$$${k.l}$$</li>`).join('')}</ol>` : ''}
          ${done ? `<div class="su-fb su-fb-ok"><p><strong>${t('der_done')}</strong></p></div>${nextBtn()}` : `<p class="su-muted">${t('der_step', { i: n + 1, n: x.st.length })}</p>${choice(x.st[n].q, s, 'l' + n)}`}`;
      },
      recall(it) {
        const s = it.s, k = s.k || 0, r = S.recall.find((x) => x.id === it.ids[k]);
        return `<h2 class="su-h2">${t('r_head')}</h2><p class="lab-q">${L(r.q)}</p>${s.show ? `<div class="su-fb su-fb-sol"><div class="su-prose">${L(r.a)}</div></div>
          <div class="su-grades su-grades-3">${[['again', 'r_no'], ['hard', 'r_part'], ['good', 'r_yes']].map(([g, w]) => `<button class="su-grade su-grade-${g}" type="button" data-l="grade:${g}"><strong>${t(w)}</strong></button>`).join('')}</div>` : `${talk('bleupanda_thinking', t('r_tip'))}<div class="su-actions">${btn('show', t('r_show'))}</div>`}`;
      },
      explain(it) {
        const x = X[it.c].explain, s = it.s;
        return `<h2 class="su-h2">${t('e_head')}</h2><p class="lab-q">${L(x.q)}</p>${s.done ? `${s.txt ? `<blockquote class="lab-mine">${esc(s.txt)}</blockquote>` : ''}<div class="su-fb su-fb-sol"><p><strong>${t('e_cmp')}</strong></p><ul class="su-list">${x.pts.map((p) => `<li>${L(p)}</li>`).join('')}</ul></div><p class="su-muted lab-gap">${t('e_then')}</p>${nextBtn()}`
          : `${talk('bleupanda_explaining', t('e_tip'))}<label class="su-sr" for="lab-txt">${t('e_ph')}</label><textarea id="lab-txt" class="su-textarea" rows="4" placeholder="${t('e_ph')}">${esc(s.txt || '')}</textarea><div class="su-actions">${btn('told', t('e_done'))}</div>`}`;
      },
      independent(it) {
        const x = X[it.c].paper, s = it.s, ph = s.ph || 0;
        const task = (pic) => `<div class="lab-sheet"><div class="lab-sheet-in">${pic ? img('paper_first_solving', 'lab-paper-pic') : ''}<p><strong>${t('a_head')}.</strong> ${pic ? t('a_away') : ''}</p><p>${L(x.s)}</p></div></div>`;
        const hint = s.hint ? `<div class="su-fb su-fb-sol lab-gap"><p>${L(x.h)}</p></div>` : '';
        if (ph === 0) return `${task(true)}${hint}<div class="su-actions">${btn('ph:1', t('a_done'))}${s.hint ? '' : btn('hint', t('a_hint'), true)}</div>`;
        if (ph === 1) {
          const r = s.res || [], all = r.length && r.every((v) => v === 'ok');
          return `${task()}<h2 class="su-h2">${t('a_enter')}</h2><form class="lab-fields" id="lab-form" novalidate>${x.f.map((f, i) => `<div class="lab-field${r[i] === 'ok' ? ' is-ok' : r[i] ? ' is-ko' : ''}"><label for="lab-f${i}">$${f.l}$ <span aria-hidden="true">=</span></label><input id="lab-f${i}" inputmode="text" autocomplete="off" dir="ltr" value="${esc((s.val || [])[i] || '')}"${r[i] === 'ok' ? ' readonly' : ''}${r[i] && r[i] !== 'ok' ? ` aria-describedby="lab-e${i}"` : ''}><span class="lab-unit">${f.u}</span>${r[i] ? `<p id="lab-e${i}" class="lab-verdict">${r[i] === 'ok' ? t('q_right') : t('a_' + r[i])}</p>` : ''}</div>`).join('')}</form>${hint}
            <div class="su-actions" aria-live="polite">${all ? btn('ph:2', `${t('lab_next')} <span aria-hidden="true">→</span>`) : `${btn('check', t('a_check'))}${s.hint ? '' : btn('hint', t('a_hint'), true)}${r.length ? btn('ph:2', t('a_sol'), true) : ''}`}</div>`;
        }
        const c = s.crit || [];
        return `<div class="lab-goal"><div><h2 class="su-h2">${t('a_cmp')}</h2></div>${img('paper_first_feedback', 'lab-cmp-pic')}</div><div class="su-fb su-fb-sol"><p><strong>${t('a_one')}</strong></p><p class="lab-sol">${L(x.sol)}</p></div>
          <ul class="lab-crit">${x.c.map((k, i) => `<li><span>${L(k)}</span><span class="lab-yn">${[1, 0].map((v) => `<button type="button" class="button su-button-ghost${c[i] === v ? ' is-on' : ''}" data-l="crit:${i}:${v}" aria-pressed="${c[i] === v}">${t(v ? 'a_yes' : 'a_not')}</button>`).join('')}</span></li>`).join('')}</ul>
          ${x.c.every((k, i) => c[i] !== undefined) ? nextBtn() : ''}`;
      },
      ex(it) {
        const q = QS[it.id], s = it.s, o = s.o || (s.o = shuffle([0, 1, 2, 3])), bad = s.bad || (s.bad = []), over = s.ok || s.sol;
        const head = `${it.fix ? `<p class="su-muted">${t('c_fix')}</p>` : ''}<p class="su-qmeta"><span>${t('conceptN', { n: num(q.concept) })} · ${title(q.concept)}</span></p><p class="su-stem">${L(q.stem)}</p>`;
        if (it.gate && !s.gate) return `${head}<div class="lab-sheet"><div class="lab-sheet-in">${img('bleupanda_notebook', 'lab-paper-pic')}<p><strong>${t('gate_t')}</strong></p><p>${t('gate_p')}</p></div></div><div class="su-actions">${btn('gate', t('gate_go'))}</div>`;
        const w = bad.length ? q.options[bad[bad.length - 1]] : null;
        const fb = s.ok ? `<div class="su-fb su-fb-ok"><p><strong>${t(s.first ? 'correct' : 'correctRetry')}</strong>${s.fixed ? ' ' + t('c_fixed') : ''}</p><p>${L(q.explanation)}</p></div>`
          : (w ? `<div class="su-fb su-fb-ko"><p><strong>${t('wrong')}</strong></p>${w.why ? `<p>${L(w.why)}</p>` : ''}${s.blind ? `<p>${t('c_blind')}</p>` : ''}</div>` : '') + (s.sol ? `<div class="su-fb su-fb-sol"><p><strong>${t('solution')}</strong></p><p>${L(q.explanation)}</p></div>` : '');
        const act = over ? nextBtn() : s.first === undefined ? `<p class="su-muted lab-gap">${t('c_pick')}</p><div class="su-actions">${btn('sure', t('c_sure'), false, s.sel === undefined)}${btn('unsure', t('c_not'), true, s.sel === undefined)}</div>` : `<div class="su-actions">${btn('unsure', t('submit'), false, s.sel === undefined)}${btn('sol', t('showSolution'), true)}</div>`;
        return `${head}<div class="su-options">${o.map((i, k) => `<button type="button" class="su-option lab-opt${s.sel === i ? ' is-picked' : ''}${bad.includes(i) ? ' is-wrong' : ''}${over && i === q.answer ? ' is-correct' : ''}" data-l="sel:${i}" aria-pressed="${s.sel === i}"${over || bad.includes(i) ? ' disabled' : ''}><span class="su-letter" aria-hidden="true">${'ABCD'[k]}</span><span class="su-otext">${L(q.options[i].t)}</span></button>`).join('')}</div>
          <div class="su-feedback" aria-live="polite">${fb}</div>${act}<div class="su-tutor-slot"></div>`;
      }
    };

    /* ───────── Computed graph with sliders ───────── */
    const sub = (n) => n.replace(/_([A-Za-z0-9]+)/, '<sub>$1</sub>'), tsub = (n) => n.replace(/_([A-Za-z0-9]+)/, '<tspan dy="3" font-size="10">$1</tspan>');
    const nice = (min, max, n) => { const raw = (max - min) / n, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p, step = (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p, out = []; for (let v = Math.ceil(min / step - 1e-9) * step; v <= max + step * 1e-6; v += step) out.push(Math.abs(v) < step * 1e-6 ? 0 : v); return out; };
    function mountSim(box, x, s, onMove) {
      const sm = x.sim, p0 = Object.assign({}, sm.p); sm.w.forEach((w) => { p0[w.k] = w.val; });
      if (!s.p) { s.p = Object.assign({}, p0); s.x = sm.x; }
      const base = window.SU_MODEL.modes[sm.mode](p0), ax = base.x;
      box.innerHTML = `<div class="lab-sim" dir="ltr"><div class="lab-read" aria-live="off"></div><div class="lab-graph" role="img" aria-label="${t('s_graph')}"></div>
        <div class="lab-ctl">${sm.w.map((w) => `<label class="lab-slide"><span>$${w.l}$ <output data-out="${w.k}"></output></span><input type="range" data-w="${w.k}" min="${w.min}" max="${w.max}" step="${w.step}" value="${s.p[w.k]}"></label>`).join('')}
        <label class="lab-slide lab-cur"><span>${ax.n === 'di/dt' ? '$\\frac{di}{dt}$' : `$${ax.n}$`} <output data-out="x"></output></span><input type="range" data-w="x" min="${ax.min}" max="${ax.max}" step="${(ax.max - ax.min) / 200}" value="${s.x}"></label></div>
        <div class="lab-facts">${base.facts.map((f, i) => `<span>$${f.l}$ = <b data-fact="${i}"></b></span>`).join('')}</div>
        <p class="lab-foot"><button type="button" class="text-link" data-reset>${t('s_reset')}</button> <span dir="auto">${t('s_ghost')} ${t('s_model')}</span></p></div>`;
      const $$ = (q) => box.querySelector(q), unit = (u) => (u ? ' ' + u : '');
      function draw() {
        const m = window.SU_MODEL.modes[sm.mode](s.p), moved = sm.w.some((w) => Math.abs(s.p[w.k] - p0[w.k]) > w.step / 2), W = Math.max(280, Math.min(760, Math.round($$('.lab-graph').clientWidth || 600)));
        const n = m.panels.length, ph = n > 1 ? 150 : 250, l = 46, r = 14, top = 14, bot = 34, H = n * (ph + 10) + top + bot, X0 = (v) => l + (v - ax.min) / (ax.max - ax.min) * (W - l - r);
        let g = '';
        m.panels.forEach((P, k) => {
          const y0 = top + k * (ph + 10), Y = (v) => y0 + ph - (clamp(v * P.s, P.min, P.max) - P.min) / (P.max - P.min) * ph;
          nice(P.min, P.max, n > 1 ? 4 : 5).forEach((v) => { const y = Y(v / P.s); g += `<line class="gr${v === 0 ? ' g0' : ''}" x1="${l}" x2="${W - r}" y1="${y}" y2="${y}"/><text class="tk" x="${l - 6}" y="${y + 4}" text-anchor="end">${fmt(v)}</text>`; });
          g += `<text class="ax" x="${l + 6}" y="${y0 + 12}">${P.curves.map((c) => tsub(c.n)).join(', ')}${P.u ? ` (${P.u})` : ''}</text>`;
          const path = (f) => { let d = ''; for (let i = 0; i <= 320; i++) { const v = ax.min + (ax.max - ax.min) * i / 320; d += `${i ? 'L' : 'M'}${X0(v).toFixed(1)} ${Y(f(v)).toFixed(1)}`; } return d; };
          if (m.level !== undefined) g += `<line class="lv" x1="${l}" x2="${W - r}" y1="${Y(m.level)}" y2="${Y(m.level)}"/>`;
          if (moved) base.panels[k].curves.forEach((c) => { g += `<path class="gh" d="${path(c.f)}"/>`; });
          P.curves.forEach((c, i) => { const ci = c.c === undefined ? i : c.c; g += `<path class="cv c${ci}" d="${path(c.f)}"/><circle class="dt c${ci}" r="5" cx="${X0(s.x)}" cy="${Y(c.f(s.x))}"/>`; });
        });
        const yb = top + n * (ph + 10) - 10;
        nice(ax.min * ax.s, ax.max * ax.s, W < 420 ? 5 : 8).forEach((v) => { g += `<text class="tk" x="${X0(v / ax.s)}" y="${yb + 16}" text-anchor="middle">${fmt(v)}</text>`; });
        g += `<text class="ax" x="${W - r}" y="${yb + 31}" text-anchor="end">${ax.n} (${ax.u})</text>`;
        m.marks.filter((k) => k.x <= ax.max).forEach((k) => { g += `<line class="mk" x1="${X0(k.x)}" x2="${X0(k.x)}" y1="${top}" y2="${yb}"/><text class="mt" x="${X0(k.x) + 5}" y="${yb - 6}">${k.l}</text>`; });
        g += `<line class="cu" x1="${X0(s.x)}" x2="${X0(s.x)}" y1="${top}" y2="${yb}"/>`;
        $$('.lab-graph').innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${g}</svg>`;
        let sum = 0, u = '', rd = '';
        m.panels.forEach((P) => P.curves.forEach((c, i) => { const v = c.f(s.x) * P.s; sum += v; u = P.u; rd += `<span class="rd c${c.c === undefined ? i : c.c}"><i></i>${sub(c.n)} = <b>${fmt(v)}${unit(P.u)}</b></span>`; }));
        if (m.sum) rd += `<span class="rd">${t('s_sum')} = <b>${fmt(sum)}${unit(u)}</b></span>`;
        if (m.lamps) rd += m.lamps.map((k) => { const b = clamp(k.f(s.x), 0, 1); return `<span class="lab-lamp"><i style="--b:${b.toFixed(3)}"></i>${k.n}</span>`; }).join('');
        $$('.lab-read').innerHTML = rd;
        sm.w.forEach((w) => { $$(`[data-out="${w.k}"]`).textContent = fmt(s.p[w.k] * w.s) + unit(w.u); });
        $$('[data-out="x"]').textContent = fmt(s.x * ax.s) + unit(ax.u);
        m.facts.forEach((f, i) => { $$(`[data-fact="${i}"]`).textContent = fmt(f.v * f.s) + unit(f.u); });
        box.querySelectorAll('input[type=range]').forEach((i) => i.setAttribute('aria-valuetext', $$(`[data-out="${i.dataset.w}"]`).textContent));
      }
      box.addEventListener('input', (e) => { const k = e.target.dataset.w; if (!k) return; if (k === 'x') s.x = Number(e.target.value); else s.p[k] = Number(e.target.value); draw(); if (k !== 'x' && onMove) onMove(k, Math.abs(s.p[k] - p0[k])); });
      box.addEventListener('change', keep);
      $$('[data-reset]').addEventListener('click', () => { s.p = Object.assign({}, p0); s.x = sm.x; box.querySelectorAll('input[type=range]').forEach((i) => { i.value = i.dataset.w === 'x' ? s.x : s.p[i.dataset.w]; }); draw(); keep(); });
      typeset(box); draw();
      const re = () => { if (box.isConnected) draw(); }; window.addEventListener('resize', re);
      return () => window.removeEventListener('resize', re);
    }
    const level = (m) => (m.k === 'new' && m.last ? 'met' : m.k);
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

    /* ───────── Screens ───────── */
    function planner(arg) {
      const d = LEARN.data, set = d.set;
      if (!pick) pick = { goal: GOALS.includes(set.goal) ? set.goal : 'new', min: [5, 10, 20, 30].includes(set.min) ? set.min : 10, paper: !!set.paper, c: '' };
      if (arg && X[arg]) pick.c = arg;
      plan = makePlan({ goal: pick.goal, minutes: pick.min, paper: pick.paper, concept: pick.c });
      const now = Date.now(), chip = (k, v, label, on) => `<button type="button" class="lab-chip${on ? ' is-on' : ''}" data-l="set:${k}:${v}" aria-pressed="${on}">${label}</button>`;
      const r = d.open;
      return `<section class="su-block"><h1 class="su-h1">${t('lab_title')}</h1><p class="su-lead">${t('lab_intro')}</p>
        ${r ? `<div class="su-panel lab-resume"><div><strong>${t('lab_resumeAt', { i: r.i + 1, n: r.queue.length })}</strong><p class="su-muted">${t('m_' + r.queue[r.i].m)} · ${title(r.queue[r.i].c)}</p></div><div class="su-actions">${btn('resume', t('lab_resume'))}<button type="button" class="text-link" data-l="drop">${t('lab_drop')}</button></div></div>` : ''}
        <div class="lab-plan"><div class="su-panel lab-form">
          <h2 class="su-h2">${t('lab_goal')}</h2><div class="lab-chips">${GOALS.map((g) => chip('goal', g, t('g_' + g), pick.goal === g)).join('')}</div>
          <h2 class="su-h2">${t('lab_time')}</h2><div class="lab-chips">${[5, 10, 20, 30].map((n) => chip('min', n, t('lab_min', { n }), pick.min === n)).join('')}</div>
          <h2 class="su-h2">${t('lab_how')}</h2><div class="lab-chips">${chip('paper', 0, t('lab_screen'), !pick.paper)}${chip('paper', 1, t('lab_paper'), pick.paper)}</div>
          <figure class="lab-where">${img(pick.paper ? 'paper_first_lap_desk' : 'paper_first_places', 'lab-where-pic')}<figcaption>${t(pick.paper ? 'lab_paperCap' : 'lab_screenCap')}</figcaption></figure>
          <h2 class="su-h2"><label for="lab-c">${t('lab_topic')}</label></h2><select id="lab-c" class="lab-select"><option value="">${t('lab_auto')}</option>${IDS.map((id) => `<option value="${id}"${pick.c === id ? ' selected' : ''}>${num(id)}. ${plain(title(id))}</option>`).join('')}</select>
        </div><div class="su-panel lab-steps"><h2 class="su-h2">${t('lab_plan')} <span class="su-muted">${t('lab_total', { n: plan.total })}</span></h2>
          ${pick.goal === 'exam' && S.papers ? `<p class="su-note">${t('lab_exam')} <a class="text-link" href="#/exam">${t('lab_examGo')}</a></p>` : ''}${plan.note ? `<p class="su-note">${t('lab_first')}</p>` : ''}
          <ol>${plan.steps.map((x) => `<li>${img(PIC[x.method], 'lab-m')}<div><strong>${t('m_' + x.method)}</strong>${x.c ? ` <span>${title(x.c)}</span>` : ''}<p class="su-muted">${t('w_' + x.method)}</p></div></li>`).join('')}</ol>
          ${pick.paper ? `<div class="lab-kit">${img('paper_first_kit', 'lab-kit-pic')}<p>${t('lab_kit')}</p></div>` : ''}
          <div class="su-actions">${btn('start', `${t('lab_start')} <span aria-hidden="true">→</span>`)}</div></div></div>
        <h2 class="su-h2">${t('lab_map')}</h2><ol class="lab-map">${IDS.map((id) => { const m = LEARN.model(id, now); return `<li><button type="button" data-l="one:${id}"><span class="su-path-num" aria-hidden="true">${num(id)}</span><span class="lab-map-t">${title(id)}</span><span class="su-status lab-k-${level(m)}">${t('k_' + level(m))}${m.late ? ' · ' + t('lab_due') : ''}</span></button></li>`; }).join('')}</ol></section>`;
    }
    // <option> cannot hold KaTeX: a readable plain version of the title.
    const plain = (x) => x.replace(/\$([^$]*)\$/g, (m, a) => a.replace(/\\d?frac12/g, '½').replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2').replace(/e\^\{([^{}]*)\}/g, 'e^($1)').replace(/\\tau/g, 'τ').replace(/\\[,;]/g, ' ').replace(/i\^2/g, 'i²').replace(/_\{?([A-Za-z]+)\}?/g, '$1').replace(/[{}\\]/g, ''));
    function player() {
      const r = run(), it = item();
      return `<section class="su-block lab-play"><div class="lab-top"><strong>${t('lab_step', { i: r.i + 1, n: r.queue.length })}</strong><button type="button" class="text-link" data-l="leave">${t('lab_leave')}</button></div>
        <div class="lab-prog" aria-hidden="true">${r.queue.map((x, i) => `<i class="${i < r.i ? 'ok' : i === r.i ? 'cur' : ''}"></i>`).join('')}</div>
        <div class="lab-meth">${img(PIC[it.m], 'lab-m')}<div><h1>${t('m_' + it.m)}</h1><p class="su-muted">${it.type === 'ex' ? t('w_' + it.m) : title(it.c)}</p></div></div>
        <div class="su-panel lab-body">${VIEW[it.type](it)}</div></section>`;
    }
    function finish() {
      const r = run(), now = Date.now(), ids = [...new Set(r.queue.map((x) => x.c))];
      const rows = ids.map((c) => { const b = r.by[c], rc = r.rec[c]; if (b || rc) LEARN.reviewed(c, b ? b[0] / b[1] : rc.reduce((a, v) => a + v, 0) / rc.length, now); const m = LEARN.model(c, now), n = m.due ? Math.max(1, Math.round((m.due - now) / DAY)) : 0; return { c, m, n }; });
      const q = r.total ? r.right / r.total : null;
      LEARN.data.sessions += 1; LEARN.data.open = null; LEARN.save(); api.markDay();
      const full = q === 1 && r.total >= 3;
      host.innerHTML = `<section class="su-block lab-end">${img(full ? 'bleupanda_celebrating' : 'bleupanda_encouraging', 'lab-end-pic')}<div><h1 class="su-h1">${t(q === null ? 'end_none' : full ? 'end_all' : q >= 0.7 ? 'end_good' : 'end_low')}</h1>
        <div class="su-tiles">${q === null ? '' : `<div class="su-tile"><span>${t('end_first')}</span><strong dir="ltr">${r.right} / ${r.total}</strong></div>`}<div class="su-tile"><span>${t('end_time')}</span><strong>${t('lab_min', { n: Math.max(1, Math.round((r.ms || 0) / 60000)) })}</strong></div><div class="su-tile"><span>${t('end_steps')}</span><strong>${r.plan.steps.length}</strong></div></div>
        <h2 class="su-h2">${t('end_show')}</h2><ul class="lab-rows">${rows.map((x) => `<li><strong>${title(x.c)}</strong> <span class="su-status lab-k-${level(x.m)}">${t('k_' + level(x.m))}</span><p class="su-muted">${t('x_' + level(x.m))}${x.n ? ` ${t('end_next', { d: x.n === 1 ? t('end_day') : t('end_days', { n: x.n }) })}.` : ''}</p></li>`).join('')}</ul>
        <div class="su-actions">${btn('again', t('lab_again'))}</div></div></section>`;
      typeset(host); focusTop();
    }
    const focusTop = () => { const h = host.querySelector('h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } window.scrollTo(0, 0); };

    let playing = false, arg0 = '', seenAt = 0;
    function draw(mode) {
      if (simOff) { simOff(); simOff = null; }
      if (!playing || !run()) { playing = false; host.innerHTML = planner(arg0); arg0 = ''; typeset(host); if (mode === 'top') focusTop(); return; }
      host.innerHTML = player(); typeset(host);
      const it = item(), sb = host.querySelector('#lab-sim');
      if (sb) simOff = mountSim(sb, X[it.c], it.s, it.type === 'simulation' ? (k, by) => { if (!it.s.moved && k === X[it.c].ask.k && by > 0) { it.s.moved = true; const a = host.querySelector('#lab-ask'); a.innerHTML = choice(X[it.c].ask.q, it.s, 'q'); typeset(a); keep(); } } : null);
      const slot = host.querySelector('.su-tutor-slot'), help = it.type === 'ex' && S.tutor && S.tutor[it.id];
      if (slot && help && window.BleuTutor) window.BleuTutor.mount(slot, help, { L, t, typeset, ui: it.s.tut || (it.s.tut = {}), canSolve: () => it.s.first !== undefined });
      if (mode === 'top') focusTop();
      else if (mode === 'in') { const f = host.querySelector('[data-l="next"]') || host.querySelector('.su-feedback .su-fb') || host.querySelector('.lab-q') || host.querySelector('.su-stem, .lab-body h2'); if (f) { if (!f.matches('button')) f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); const b = f.getBoundingClientRect(); if (b.top < 60 || b.bottom > window.innerHeight) f.scrollIntoView({ block: 'center', behavior: 'smooth' }); } }
      else if (mode) { const f = host.querySelector(`[data-l="${mode}"]`); if (f) f.focus({ preventScroll: true }); }
    }
    const tick = () => { const r = run(), now = Date.now(); if (r && seenAt) r.ms = (r.ms || 0) + Math.min(now - seenAt, 300000); seenAt = now; };
    function begin() { const q = LEARN.items(plan, Date.now()); if (!q.length) return; Object.assign(LEARN.data.set, { min: pick.min, paper: pick.paper, goal: pick.goal }); LEARN.data.open = { plan, queue: q, i: 0, right: 0, total: 0, by: {}, rec: {}, ms: 0 }; keep(); playing = true; seenAt = Date.now(); draw('top'); }
    function next() { const r = run(); tick(); if (r.i + 1 >= r.queue.length) { playing = false; finish(); return; } r.i += 1; keep(); draw('top'); }

    function answer(it, key, i) {
      const s = it.s, a = s[key]; if (!a || a.ok || a.bad.includes(i)) return;
      if (!a.bad.length && !a.done) { a.done = 1; score(it.c, i === 0); }
      if (i) a.bad.push(i);
      else {
        a.ok = true;
        if (it.type === 'discovery' && s.a && s.a.ok && s.b && s.b.ok) store().found[it.c] = 1;
        if (it.type === 'derivation') s.n = (s.n || 0) + 1;
      }
      keep(); draw('in');
    }
    function submit(it, sure) {
      const s = it.s, q = QS[it.id]; if (s.sel === undefined || s.ok) return;
      const ok = s.sel === q.answer, mis = ok ? null : q.options[s.sel].mis;
      if (s.first === undefined) {
        s.first = ok; s.blind = sure && !ok; s.fixed = !!it.fix && ok; score(q.concept, ok);
        fixing = it.fix || null; api.record(q, ok, mis, q.stage); fixing = null;
        LEARN.observe(q.concept, 'conf', { sure, ok });
      }
      if (ok) s.ok = true; else s.bad.push(s.sel);
      s.sel = undefined; keep(); draw('in');
    }
    function act(name, a, b) {
      if (name === 'set') { pick[a] = a === 'goal' ? b : a === 'min' ? Number(b) : b === '1'; draw(`set:${a}:${b}`); return; }
      if (name === 'one') { pick.c = a; draw('top'); return; }
      if (name === 'start') { begin(); return; }
      if (name === 'resume') { playing = true; seenAt = Date.now(); draw('top'); return; }
      if (name === 'drop') { LEARN.data.open = null; keep(); draw('top'); return; }
      if (name === 'again') { pick = null; draw('top'); return; }
      if (name === 'leave') { tick(); keep(); playing = false; draw('top'); return; }
      const it = item(), s = it.s; tick();
      if (name === 'next') return next();
      if (name === 'ans') return answer(it, a, Number(b));
      if (name === 'idea') s.pick = Number(a);
      if (name === 'pred') { if (s.p !== undefined) return; s.p = Number(a); store().pred[it.c] = 1; }
      if (name === 'show') s.show = 1;
      if (name === 'grade') { const v = { again: 0, hard: 0.5, good: 1 }[a]; LEARN.observe(it.c, 'recall', v); (run().rec[it.c] = run().rec[it.c] || []).push(v); api.recall(it.ids[s.k || 0], a); if ((s.k || 0) + 1 >= it.ids.length) return next(); s.k = (s.k || 0) + 1; s.show = 0; }
      if (name === 'told') { s.done = 1; LEARN.observe(it.c, 'told'); }
      if (name === 'hint') s.hint = 1;
      if (name === 'ph') { s.ph = Number(a); if (s.ph === 2) LEARN.observe(it.c, 'paper'); }
      if (name === 'check') { const f = X[it.c].paper.f, first = !s.res; s.val = f.map((x, i) => host.querySelector('#lab-f' + i).value); s.res = f.map((x, i) => judge(s.val[i], x.v)); if (first) s.res.forEach((v) => score(it.c, v === 'ok')); }
      if (name === 'crit') { s.crit = s.crit || []; s.crit[Number(a)] = Number(b); keep(); draw(`crit:${a}:${b}`); return; }
      if (name === 'gate') s.gate = 1;
      if (name === 'sel') { s.sel = Number(a); keep(); draw(`sel:${a}`); return; }
      if (name === 'sure' || name === 'unsure') return submit(it, name === 'sure');
      if (name === 'sol') s.sol = 1;
      keep(); draw(name === 'idea' ? `idea:${a}` : 'in');
    }

    return {
      seen, LEARN, mod, makePlan, misses, get playing() { return playing; },
      mount(el, arg) {
        host = el; arg0 = arg || ''; LEARN.load();
        const r = run(); if (r && !(r.queue || []).every((x) => X[x.c] && VIEW[x.type] && (x.type !== 'ex' || QS[x.id]))) LEARN.data.open = null;   // content changed since: drop only the unfinished session
        if (arg) playing = false;
        host.addEventListener('click', (e) => { const b = e.target.closest('[data-l]'); if (!b || b.disabled) return; const p = b.dataset.l.split(':'); act(p[0], p[1], p[2]); });
        host.addEventListener('change', (e) => { if (e.target.id === 'lab-c') { pick.c = e.target.value; draw(); host.querySelector('#lab-c').focus(); } });
        host.addEventListener('input', (e) => { if (e.target.id === 'lab-txt') { item().s.txt = e.target.value.slice(0, 2000); } });
        host.addEventListener('focusout', (e) => { if (e.target.id === 'lab-txt') keep(); });
        host.addEventListener('submit', (e) => { e.preventDefault(); if (e.target.id === 'lab-form') act('check'); });
        seenAt = Date.now(); draw();
      },
      stop() { if (simOff) { simOff(); simOff = null; } }
    };
  }
  window.SuLab = { create, parseNum, judge, UI };
})();
