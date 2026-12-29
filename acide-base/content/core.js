/* Transformations liées aux réactions acido-basiques (2ᵉ Bac, chimie) : course structure, configuration, source notes, misconceptions, authoring helpers.
   Runs on the shared engine in ../suites/app.js. Source: photographed pages of a handwritten notebook and a printed booklet, Unité 5 (see course-plan.md).
   To complete the course later: add to a concept, or add a new id at the end of S.outline and in S.parts. Never rename an id (k1, k6-a1…): saved progress depends on it. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const formula = (f) => { let s = f, end = ''; const p = s.match(/\((aq|s|l|g)\)$/); if (p) { end = `_{(${p[1]})}`; s = s.slice(0, -p[0].length); } const c = s.match(/\^?(\d?[+-])$/) && s.match(/(?:\^(\d?[+-])|([+-]))$/); if (c) { end = `^{${c[1] || c[2]}}${end}`; s = s.slice(0, -c[0].length); } return s.replace(/[A-Za-z]+|\d+/g, (m) => (/\d/.test(m) ? `_{${m}}` : `\\text{${m}}`)) + end; };
  const ce = (s) => (s || '').replace(/\\ce\{([^}]*)\}/g, (_, f) => formula(f));
  const L = (fr, en, ar, ary) => { const o = { fr: ce(fr), en: ce(en).replace(/\{,\}/g, '.'), ar: ce(ar) }; if (ary) o.ary = ce(ary); return o; };
  S.config = {
    courseId: 'acide-base',
    thresholds: { understand: 2 / 3, apply: 1, mastery: 1, challenge: 2 / 3 },
    points: { understand: 10, apply: 15, mastery: 20, challenge: 30, improvement: 5, stagePass: 20, conceptMastered: 50, cardGood: 2, cardHard: 1, recallGood: 3, recallHard: 1 },
    newCardsPerSession: 10,
    storageKey: 'bleuupanda.acide-base.v1'
  };

  S.outline = [
    { id: 'k1', ready: true, pdf: 'Unité 5', requires: [], title: L('Le produit ionique de l’eau $K_e$', 'The ionic product of water $K_e$', 'الجداء الأيوني للماء $K_e$') },
    { id: 'k2', ready: true, pdf: 'Unité 5', requires: ['k1'], title: L('La constante d’acidité $K_A$', 'The acidity constant $K_A$', 'ثابتة الحمضية $K_A$') },
    { id: 'k3', ready: true, pdf: 'Unité 5', requires: ['k2'], title: L('La relation entre pH et $pK_A$', 'The relation between pH and $pK_A$', 'العلاقة بين pH و$pK_A$') },
    { id: 'k4', ready: true, pdf: 'Unité 5', requires: ['k3'], title: L('Prédominance et distribution', 'Predominance and distribution', 'الهيمنة والتوزيع') },
    { id: 'k5', ready: true, pdf: 'Unité 5', requires: ['k2'], title: L('Le dosage pH-métrique : montage et courbe', 'pH titration: setup and curve', 'المعايرة pH-مترية: التركيب والمنحنى') },
    { id: 'k6', ready: true, pdf: 'Unité 5', requires: ['k5'], title: L('L’équivalence : trouver une concentration', 'Equivalence: finding a concentration', 'التكافؤ: تحديد تركيز') },
    { id: 'k7', ready: true, pdf: 'Unité 5', requires: ['k3', 'k6'], title: L('Pourquoi un dosage est une réaction totale', 'Why a titration is a complete reaction', 'لماذا تفاعل المعايرة كلي') }
  ];

  S.parts = [
    { ids: ['k1', 'k2', 'k3', 'k4'], title: L('I · Constantes d’acidité et couples', 'I · Acidity constants and pairs', 'I · ثابتات الحمضية والمزدوجات'), note: L('Deux constantes, $K_e$ et $K_A$, expliquent tout le reste.', 'Two constants, $K_e$ and $K_A$, explain all the rest.', 'ثابتتان، $K_e$ و$K_A$، تفسران كل الباقي.') },
    { ids: ['k5', 'k6', 'k7'], title: L('II · Le dosage acido-basique', 'II · Acid-base titration', 'II · المعايرة حمض-قاعدة'), note: L('Trouver une concentration inconnue avec une réaction bien choisie.', 'Find an unknown concentration with a well-chosen reaction.', 'تحديد تركيز مجهول بتفاعل مختار بعناية.') }
  ];

  S.courseUi = {
    fr: { pageTitle: 'Réactions acido-basiques et dosages', title: 'Transformations liées aux réactions acido-basiques dans une solution aqueuse', eyebrow: '2ᵉ Bac · Chimie', allDone: 'Les 7 concepts sont maîtrisés. Les deux défis et le cahier du prof t’attendent.', footer: 'Source : cahier et livret du professeur, Unité 5 (photographiés). Les explications et corrections sont rédigées par BleuPanda.' },
    en: { pageTitle: 'Acid-base reactions and titrations', title: 'Transformations linked to acid-base reactions in aqueous solution', eyebrow: '2nd year Bac · Chemistry', allDone: 'All 7 concepts are mastered. The two challenges and the teacher’s notebook are waiting.', footer: 'Source: the teacher’s notebook and booklet, Unit 5 (photographed). Explanations and corrections are written by BleuPanda.' },
    ar: { pageTitle: 'التفاعلات حمض-قاعدة والمعايرة', title: 'التحولات المقرونة بالتفاعلات حمض-قاعدة في محلول مائي', eyebrow: 'الثانية باك · الكيمياء', allDone: 'أتقنت المفاهيم السبعة. التحديان ودفتر الأستاذ في انتظارك.', footer: 'المصدر: دفتر الأستاذ وكراسته، الوحدة 5 (مصوران). الشروح والتصحيحات من تحرير BleuPanda.' }
  };

  // What the notebook contains that had to be corrected, and what is still to be completed. Shown on the overview page.
  S.sourceNotes = [
    L(R`<strong>À compléter.</strong> Les pages imprimées de l’Unité 5 (échelle de pH et neutralité, force des acides et des bases, indicateurs colorés, dosage colorimétrique) ne sont pas dans la première série de photos. Elles compléteront ces concepts sans les remplacer.`, R`<strong>To be completed.</strong> The printed pages of Unit 5 (pH scale and neutrality, strength of acids and bases, coloured indicators, colour titration) are not in the first set of photos. They will complete these concepts without replacing them.`, R`<strong>قيد الإكمال.</strong> الصفحات المطبوعة للوحدة 5 (سلم pH والحياد، قوة الأحماض والقواعد، الكواشف الملونة، المعايرة الملوانية) ليست ضمن المجموعة الأولى من الصور. ستكمل هذه المفاهيم دون تعويضها.`),
    L(R`<strong>Corrigé.</strong> Le cahier écrit $\text{pH}=pK_e-\log[\ce{HO-}]$. La démonstration donne $\text{pH}=pK_e+\log[\ce{HO-}]$ : plus il y a d’ions $\ce{HO-}$, plus le pH est grand.`, R`<strong>Corrected.</strong> The notebook writes $\text{pH}=pK_e-\log[\ce{HO-}]$. The proof gives $\text{pH}=pK_e+\log[\ce{HO-}]$: the more $\ce{HO-}$ ions, the higher the pH.`, R`<strong>تصحيح.</strong> كتب في الدفتر $\text{pH}=pK_e-\log[\ce{HO-}]$. البرهان يعطي $\text{pH}=pK_e+\log[\ce{HO-}]$: كلما زادت أيونات $\ce{HO-}$ ارتفع pH.`),
    L(R`<strong>Corrigé.</strong> Pour la base dans l’eau, une page écrit $K=\frac1{K_A}$ et une autre $K=\frac{K_e}{K_A}$. C’est la seconde qui est juste. $\frac1{K_A}$ est la constante de la réaction de la base avec $\ce{H3O+}$ (dosage).`, R`<strong>Corrected.</strong> For the base in water, one page writes $K=\frac1{K_A}$ and another $K=\frac{K_e}{K_A}$. The second is right. $\frac1{K_A}$ is the constant of the reaction of the base with $\ce{H3O+}$ (titration).`, R`<strong>تصحيح.</strong> بالنسبة للقاعدة في الماء كتبت صفحة $K=\frac1{K_A}$ وأخرى $K=\frac{K_e}{K_A}$. الثانية هي الصحيحة. $\frac1{K_A}$ هي ثابتة تفاعل القاعدة مع $\ce{H3O+}$ (المعايرة).`),
    L(R`<strong>Corrigé.</strong> Dosage d’une base : l’inconnue est $C_B=\frac{C_AV_{AE}}{V_B}$ ; le cahier isole $C_A$ et échange $C_AV_A$ et $C_BV_B$ dans le tableau. Dosage d’un acide : dans la dernière expression de $\tau$, il faut $10^{+\text{pH}}$, pas $10^{-\text{pH}}$.`, R`<strong>Corrected.</strong> Titration of a base: the unknown is $C_B=\frac{C_AV_{AE}}{V_B}$; the notebook isolates $C_A$ and swaps $C_AV_A$ and $C_BV_B$ in the table. Titration of an acid: the last expression of $\tau$ needs $10^{+\text{pH}}$, not $10^{-\text{pH}}$.`, R`<strong>تصحيح.</strong> معايرة قاعدة: المجهول هو $C_B=\frac{C_AV_{AE}}{V_B}$؛ الدفتر عزل $C_A$ وبدل بين $C_AV_A$ و$C_BV_B$ في الجدول. معايرة حمض: في آخر تعبير لـ$\tau$ يجب $10^{+\text{pH}}$ وليس $10^{-\text{pH}}$.`)
  ];

  // Every wrong option points to one of these. The first word tells an understanding mistake from a calculation mistake.
  const I = (fr, en, ar) => L('Compréhension · ' + fr, 'Understanding · ' + en, 'الفهم · ' + ar), K = (fr, en, ar) => L('Calcul · ' + fr, 'Calculation · ' + en, 'الحساب · ' + ar);
  S.misconceptions = {
    ke: I('$K_e=[\\ce{H3O+}][\\ce{HO-}]$ dans toute solution aqueuse', '$K_e=[\\ce{H3O+}][\\ce{HO-}]$ in every aqueous solution', '$K_e=[\\ce{H3O+}][\\ce{HO-}]$ في كل محلول مائي'),
    ka: I('$K_A$ : réaction de l’acide avec l’eau', '$K_A$: reaction of the acid with water', '$K_A$: تفاعل الحمض مع الماء'),
    cas: I('choisir la bonne expression de $K$', 'choosing the right expression of $K$', 'اختيار التعبير الصحيح لـ$K$'),
    hh: I('$\\log\\frac{[\\text{base}]}{[\\text{acide}]}$ : base en haut', '$\\log\\frac{[\\text{base}]}{[\\text{acid}]}$: base on top', '$\\log\\frac{[\\text{base}]}{[\\text{acide}]}$: القاعدة في البسط'),
    pred: I('$\\text{pH}\\lt pK_A$ : l’acide domine', '$\\text{pH}\\lt pK_A$: the acid dominates', '$\\text{pH}\\lt pK_A$: الحمض مهيمن'),
    montage: I('rôle de la burette et du bécher', 'role of the burette and the beaker', 'دور السحاحة والكأس'),
    equiv: I('définition de l’équivalence', 'definition of equivalence', 'تعريف التكافؤ'),
    dil: I('solution dosée ou solution mère', 'titrated solution or stock solution', 'المحلول المعاير أو المحلول الأصلي'),
    limit: I('réactif limitant avant l’équivalence', 'limiting reactant before equivalence', 'المتفاعل المحد قبل التكافؤ'),
    unite: K('unité ou volume total', 'unit or total volume', 'الوحدة أو الحجم الكلي'),
    calc: K('calcul incomplet ou faux', 'incomplete or wrong calculation', 'حساب ناقص أو خاطئ')
  };

  /* Authoring helpers. A plain string is the same text in the three languages; English gets a decimal point instead of {,}.
     \ce{…} writes a formula: \ce{CH3COO-}, \ce{Cu^2+}, \ce{Zn(s)}.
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
