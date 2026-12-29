/* Oscillations libres dans un circuit RLC série (2ᵉ Bac): course structure, configuration, source notes, misconceptions, authoring helpers.
   Runs on the shared engine in ../suites/app.js. Source: a printed booklet, 6 photographed pages (58 to 63), whose boxes are empty (see course-plan.md).
   Never renumber or reuse an id (o1, o6-a1, ex1…): saved progress depends on it. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });

  S.config = {
    courseId: 'circuit-rlc',
    thresholds: { understand: 2 / 3, apply: 1, mastery: 1, challenge: 2 / 3 },
    points: { understand: 10, apply: 15, mastery: 20, challenge: 30, improvement: 5, stagePass: 20, conceptMastered: 50, cardGood: 2, cardHard: 1, recallGood: 3, recallHard: 1 },
    newCardsPerSession: 10,
    storageKey: 'bleuupanda.circuit-rlc.v1'
  };

  S.outline = [
    { id: 'o1', ready: true, pdf: 'p. 58', requires: [], title: L('Décharge d’un condensateur dans une bobine', 'Discharging a capacitor through a coil', 'تفريغ مكثف في وشيعة') },
    { id: 'o2', ready: true, pdf: 'p. 58', requires: ['o1'], title: L('Les trois régimes', 'The three regimes', 'الأنظمة الثلاثة') },
    { id: 'o3', ready: true, pdf: 'p. 58-59', requires: ['o1'], title: L('L’équation différentielle du circuit RLC', 'The differential equation of the RLC circuit', 'المعادلة التفاضلية للدارة RLC') },
    { id: 'o4', ready: true, pdf: 'p. 59-60', requires: ['o3'], title: L('Circuit LC idéal : la solution $u_C(t)$', 'Ideal LC circuit: the solution $u_C(t)$', 'الدارة LC المثالية: الحل $u_C(t)$') },
    { id: 'o5', ready: true, pdf: 'p. 60', requires: ['o4'], title: L('La période propre $T_0$', 'The natural period $T_0$', 'الدور الخاص $T_0$') },
    { id: 'o6', ready: true, pdf: 'p. 61', requires: ['o4'], title: L('La charge $q(t)$ et l’intensité $i(t)$', 'The charge $q(t)$ and the current $i(t)$', 'الشحنة $q(t)$ وشدة التيار $i(t)$') },
    { id: 'o7', ready: true, pdf: 'p. 61', requires: ['o6'], title: L('Échange d’énergie dans le circuit LC', 'Energy exchange in the LC circuit', 'تبادل الطاقة في الدارة LC') },
    { id: 'o8', ready: true, pdf: 'p. 62', requires: ['o3', 'o7'], title: L('Énergie dissipée dans le circuit RLC', 'Energy lost in the RLC circuit', 'الطاقة المبددة في الدارة RLC') },
    { id: 'o9', ready: true, pdf: 'p. 62', requires: ['o8'], title: L('Entretien des oscillations', 'Sustaining the oscillations', 'صيانة التذبذبات') }
  ];

  S.parts = [
    { ids: ['o1', 'o2', 'o3'], title: L('I · Oscillations libres amorties', 'I · Damped free oscillations', 'I · التذبذبات الحرة المخمدة'), note: L('Un condensateur chargé, une bobine, et la résistance qui freine.', 'A charged capacitor, a coil, and the resistance that slows things down.', 'مكثف مشحون ووشيعة ومقاومة تخمد.') },
    { ids: ['o4', 'o5', 'o6'], title: L('II · Le circuit LC idéal', 'II · The ideal LC circuit', 'II · الدارة LC المثالية'), note: L('Sans résistance, tout devient sinusoïdal.', 'Without resistance, everything becomes sinusoidal.', 'بدون مقاومة يصبح كل شيء جيبيا.') },
    { ids: ['o7', 'o8', 'o9'], title: L('III · L’énergie, de l’échange à l’entretien', 'III · Energy, from exchange to sustaining', 'III · الطاقة من التبادل إلى الصيانة'), note: L('Suivre l’énergie : qui l’a, qui la perd, qui la rend.', 'Follow the energy: who has it, who loses it, who gives it back.', 'تتبع الطاقة: من يخزنها ومن يبددها ومن يعوضها.') }
  ];

  S.courseUi = {
    fr: { pageTitle: 'Le circuit RLC', title: 'Oscillations libres dans un circuit RLC série', eyebrow: '2ᵉ Bac · Physique · Électricité', allDone: 'Les 9 concepts sont maîtrisés. Les deux défis et le livret du prof t’attendent.', footer: 'Source : livret du professeur, pages 58 à 63 (photographiées). Les démonstrations sont rédigées par BleuPanda.' },
    en: { pageTitle: 'The RLC circuit', title: 'Free oscillations in a series RLC circuit', eyebrow: '2nd year Bac · Physics · Electricity', allDone: 'All 9 concepts are mastered. The two challenges and the teacher’s booklet are waiting.', footer: 'Source: the teacher’s booklet, pages 58 to 63 (photographed). The proofs are written by BleuPanda.' },
    ar: { pageTitle: 'الدارة RLC', title: 'التذبذبات الحرة في دارة RLC متوالية', eyebrow: 'الثانية باك · الفيزياء · الكهرباء', allDone: 'أتقنت المفاهيم التسعة. التحديان وكراسة الأستاذ في انتظارك.', footer: 'المصدر: كراسة الأستاذ، الصفحات 58 إلى 63 (مصورة). البراهين محررة من طرف BleuPanda.' }
  };

  // What the booklet leaves empty, unclear, or needs to be made precise. Shown on the overview page.
  S.sourceNotes = [
    L(R`<strong>Cases vides.</strong> Le livret laisse vides toutes les démonstrations et les deux « Remarque » de la page 59. Elles sont rédigées ici à partir des lois du programme ; compare avec ce que ton professeur a écrit en classe.`, R`<strong>Empty boxes.</strong> The booklet leaves every proof and the two “Remarks” of page 59 empty. They are written here from the laws of the syllabus; compare with what your teacher wrote in class.`, R`<strong>خانات فارغة.</strong> الكراسة تترك كل البراهين و«الملاحظتين» في الصفحة 59 فارغة. حررناها هنا انطلاقا من قوانين المقرر؛ قارنها بما كتبه أستاذك في القسم.`),
    L(R`<strong>Corrigé, page 60.</strong> La phase $\varphi$ est imprimée « en (s) ». Une phase est un angle : elle s’exprime en radians (rad).`, R`<strong>Corrected, page 60.</strong> The phase $\varphi$ is printed “in (s)”. A phase is an angle: it is in radians (rad).`, R`<strong>تصحيح، الصفحة 60.</strong> طبع الطور $\varphi$ بوحدة «(s)». الطور زاوية: وحدته الراديان (rad).`),
    L(R`<strong>Confirmé, pages 58 et 63.</strong> Sur deux courbes $q(t)$, l’axe est noté $t(\text{ms})$, mais les graduations ($0{,}01$ à $0{,}06$) sont des <strong>secondes</strong> : la correction faite en classe l’écrit. La pseudo-période de l’exercice 1 est donc $6\,\text{ms}$.`, R`<strong>Confirmed, pages 58 and 63.</strong> On two $q(t)$ curves the axis is labelled $t(\text{ms})$, but the marks ($0.01$ to $0.06$) are <strong>seconds</strong>: the correction done in class says so. The pseudo-period of exercise 1 is therefore $6\,\text{ms}$.`, R`<strong>مؤكد، الصفحتان 58 و63.</strong> على منحنيين $q(t)$ كتب المحور $t(\text{ms})$ لكن التدريجات ($0{,}01$ إلى $0{,}06$) <strong>بالثواني</strong>: هذا ما كتب في تصحيح القسم. إذن شبه الدور في التمرين 1 هو $6\,\text{ms}$.`),
    L(R`<strong>À confirmer, page 61.</strong> Les courbes $q(t)$ ($T_0=2\,\text{ms}$) et $i(t)$ ($T_0=20\,\text{ms}$) n’ont pas la même période : elles viennent de deux circuits différents. On ne les a pas superposées.`, R`<strong>To confirm, page 61.</strong> The curves $q(t)$ ($T_0=2\,\text{ms}$) and $i(t)$ ($T_0=20\,\text{ms}$) do not have the same period: they come from two different circuits. We did not put them together.`, R`<strong>للتأكيد، الصفحة 61.</strong> المنحنيان $q(t)$ ($T_0=2\,\text{ms}$) و$i(t)$ ($T_0=20\,\text{ms}$) ليس لهما نفس الدور: هما لدارتين مختلفتين. لم نجمعهما في شكل واحد.`),
    L(R`<strong>Page 63.</strong> Exercice 1 : $q(0{,}03\,\text{s})=40\,\mu\text{C}$, valeur confirmée par la correction du tableau (nous avions lu $50$ sur la photo). À confirmer, exercice 2 : l’axe du temps de la figure 3 n’a pas de valeurs ; on utilise seulement son maximum, $0{,}4\,\text{mJ}$. La période de $E_m$ calculée ici est $\frac{T_0}2=0{,}7\,\text{ms}$.`, R`<strong>Page 63.</strong> Exercise 1: $q(0.03\,\text{s})=40\,\mu\text{C}$, a value confirmed by the correction on the whiteboard (we had read $50$ on the photo). To confirm, exercise 2: the time axis of figure 3 has no values; only its maximum, $0.4\,\text{mJ}$, is used. The period of $E_m$ calculated here is $\frac{T_0}2=0.7\,\text{ms}$.`, R`<strong>الصفحة 63.</strong> التمرين 1: $q(0{,}03\,\text{s})=40\,\mu\text{C}$ قيمة أكدها تصحيح السبورة (كنا قد قرأنا $50$ على الصورة). للتأكيد، التمرين 2: محور الزمن في الشكل 3 بدون قيم؛ نستعمل فقط قيمته القصوى $0{,}4\,\text{mJ}$. دور $E_m$ المحسوب هنا هو $\frac{T_0}2=0{,}7\,\text{ms}$.`)
  ];

  // Every wrong option points to one of these. The first word tells an understanding mistake from a calculation mistake.
  const I = (fr, en, ar) => L('Compréhension · ' + fr, 'Understanding · ' + en, 'الفهم · ' + ar), K = (fr, en, ar) => L('Calcul · ' + fr, 'Calculation · ' + en, 'الحساب · ' + ar);
  S.misconceptions = {
    libre: I('oscillations libres : aucune source après $t=0$', 'free oscillations: no source after $t=0$', 'تذبذبات حرة: لا منبع بعد $t=0$'),
    regime: I('confusion entre les régimes', 'mixing up the regimes', 'الخلط بين الأنظمة'),
    maille: I('loi d’additivité des tensions', 'law of addition of voltages', 'قانون إضافية التوترات'),
    eqd: I('forme de l’équation différentielle', 'form of the differential equation', 'شكل المعادلة التفاضلية'),
    phase: I('phase à l’origine $\\varphi$ et conditions initiales', 'initial phase $\\varphi$ and initial conditions', 'الطور عند أصل التواريخ $\\varphi$ والشروط البدئية'),
    periode: I('$T_0=2\\pi\\sqrt{LC}$ : rôle de $L$ et de $C$', '$T_0=2\\pi\\sqrt{LC}$: role of $L$ and $C$', '$T_0=2\\pi\\sqrt{LC}$: دور $L$ و$C$'),
    courant: I('$i=\\frac{dq}{dt}$ : l’intensité est une dérivée', '$i=\\frac{dq}{dt}$: the current is a derivative', '$i=\\frac{dq}{dt}$: شدة التيار مشتقة'),
    energie: I('où se trouve l’énergie', 'where the energy is', 'أين توجد الطاقة'),
    joule: I('effet Joule et énergie totale', 'Joule effect and total energy', 'مفعول جول والطاقة الكلية'),
    entretien: I('rôle du générateur d’entretien $u_g=Ki$', 'role of the sustaining generator $u_g=Ki$', 'دور مولد الصيانة $u_g=Ki$'),
    unite: K('erreur d’unité ou de puissance de 10', 'unit or power-of-ten mistake', 'خطأ في الوحدة أو في قوة 10'),
    signe: K('erreur de signe', 'sign mistake', 'خطأ في الإشارة'),
    calc: K('calcul incomplet ou faux', 'incomplete or wrong calculation', 'حساب ناقص أو خاطئ')
  };

  /* Authoring helpers, same as in complexes/content/core.js. A plain string is the same text in the three languages.
     q(id, difficulty, skill, stem, right, [[wrong, why, misconception] × 3], explanation, hints, steps): one question and its tutor help.
     steps: [[goal, text]]. The hints and steps never quote the right answer (checked by suites/tools/verify.js). */
  const X = (o) => (typeof o === 'string' ? L(o, o, o) : o);
  S.tutor = S.tutor || {}; S.concepts = S.concepts || {}; S.flashcards = S.flashcards || []; S.recall = S.recall || []; S.tutorExcluded = S.tutorExcluded || [];
  function q(id, difficulty, skill, stem, right, wrong, explanation, hints, steps) {
    const ANS = { fr: 'Réponse :', en: 'Answer:', ar: 'الجواب:' }, options = [{ t: X(right) }].concat(wrong.map(([t, why, mis]) => ({ t: X(t), why: X(why), mis })));
    if (hints) {
      const sol = {}; ['fr', 'en', 'ar'].forEach((l) => { sol[l] = `<p>${X(explanation)[l]}</p><p><strong>${ANS[l]}</strong> ${X(right)[l]}</p>`; });
      S.tutor[id] = { hints: hints.map(X), guidedSteps: steps.map(([goal, text]) => ({ goal: X(goal), text: X(text) })), commonMistakes: [...new Set(wrong.map((w) => w[2]))].map((m) => S.misconceptions[m]), completeSolution: sol };
    } else S.tutorExcluded.push(id);
    return { id, difficulty, skill: X(skill), stem: X(stem), options, answer: 0, explanation: X(explanation) };
  }
  // review(concept, [[kind, front, back]…], [[kind, question, answer]…]): flashcards and recall prompts of a concept.
  function review(c, cards, recall) {
    cards.forEach(([kind, front, back], i) => S.flashcards.push({ id: `f-${c}-${i + 1}`, concept: c, kind, front: X(front), back: X(back) }));
    recall.forEach(([kind, a, b], i) => S.recall.push({ id: `r-${c}-${i + 1}`, concept: c, kind, q: X(a), a: X(b) }));
  }
  const alt = (kind, fr, en, ar) => ({ kind, text: L(fr, en, ar) });
  S.kit = { R, L, X, q, review, alt };
})(window.SUITES);
