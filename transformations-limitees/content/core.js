/* Transformations limitées (2ᵉ Bac, chimie) : course structure, configuration, source notes, misconceptions, authoring helpers.
   Runs on the shared engine in ../suites/app.js. Source: photographed pages of a printed booklet, Unité 3 (see course-plan.md).
   To complete the course later: add to a concept, or add a new id at the end of S.outline and in S.parts. Never rename an id (t1, t4-a1…): saved progress depends on it. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const formula = (f) => { let s = f, end = ''; const p = s.match(/\((aq|s|l|g)\)$/); if (p) { end = `_{(${p[1]})}`; s = s.slice(0, -p[0].length); } const c = s.match(/\^?(\d?[+-])$/) && s.match(/(?:\^(\d?[+-])|([+-]))$/); if (c) { end = `^{${c[1] || c[2]}}${end}`; s = s.slice(0, -c[0].length); } return s.replace(/[A-Za-z]+|\d+/g, (m) => (/\d/.test(m) ? `_{${m}}` : `\\text{${m}}`)) + end; };
  const ce = (s) => (s || '').replace(/\\ce\{([^}]*)\}/g, (_, f) => formula(f));
  const L = (fr, en, ar, ary) => { const o = { fr: ce(fr), en: ce(en).replace(/\{,\}/g, '.'), ar: ce(ar) }; if (ary) o.ary = ce(ary); return o; };
  S.config = {
    courseId: 'transformations-limitees',
    thresholds: { understand: 2 / 3, apply: 1, mastery: 1, challenge: 2 / 3 },
    points: { understand: 10, apply: 15, mastery: 20, challenge: 30, improvement: 5, stagePass: 20, conceptMastered: 50, cardGood: 2, cardHard: 1, recallGood: 3, recallHard: 1 },
    newCardsPerSession: 10,
    storageKey: 'bleuupanda.transformations-limitees.v1'
  };

  S.outline = [
    { id: 't1', ready: true, pdf: 'Unité 3', requires: [], title: L('Acide, base et couple acide/base', 'Acid, base and acid/base pair', 'الحمض والقاعدة والمزدوجة قاعدة/حمض') },
    { id: 't2', ready: true, pdf: 'Unité 3', requires: ['t1'], title: L('Écrire l’équation d’une réaction acido-basique', 'Writing the equation of an acid-base reaction', 'كتابة معادلة تفاعل حمض-قاعدة') },
    { id: 't3', ready: true, pdf: 'Unité 3', requires: ['t1'], title: L('Le pH et sa mesure', 'pH and how to measure it', 'pH وقياسه') },
    { id: 't4', ready: true, pdf: 'Unité 3, p. 104', requires: ['t2', 't3'], title: L('Transformation totale ou limitée : le taux $\\tau$', 'Complete or limited transformation: the ratio $\\tau$', 'تحول كلي أو محدود: نسبة التقدم $\\tau$') },
    { id: 't5', ready: true, pdf: 'Unité 3', requires: ['t4'], title: L('L’équilibre chimique est dynamique', 'Chemical equilibrium is dynamic', 'التوازن الكيميائي ديناميكي') }
  ];

  S.parts = [
    { ids: ['t1', 't2', 't3'], title: L('I · Les réactions acido-basiques et le pH', 'I · Acid-base reactions and pH', 'I · التفاعلات حمض-قاعدة وpH'), note: L('Qui donne le proton, qui le prend, et comment mesurer l’acidité.', 'Who gives the proton, who takes it, and how to measure acidity.', 'من يعطي البروتون ومن يكتسبه وكيف نقيس الحمضية.') },
    { ids: ['t4', 't5'], title: L('II · Transformations non totales', 'II · Transformations that are not complete', 'II · التحولات غير الكلية'), note: L('Une réaction peut s’arrêter alors qu’il reste de tous les réactifs.', 'A reaction can stop while every reactant is still there.', 'قد يتوقف التفاعل رغم بقاء جميع المتفاعلات.') }
  ];

  S.courseUi = {
    fr: { pageTitle: 'Transformations limitées', title: 'Transformations chimiques s’effectuant dans les deux sens', eyebrow: '2ᵉ Bac · Chimie', allDone: 'Les 5 concepts sont maîtrisés. Le défi et le livret du prof t’attendent.', footer: 'Source : livret du professeur, Unité 3 (photographiée). Les explications et corrections sont rédigées par BleuPanda.' },
    en: { pageTitle: 'Limited transformations', title: 'Chemical transformations that go both ways', eyebrow: '2nd year Bac · Chemistry', allDone: 'All 5 concepts are mastered. The challenge and the teacher’s booklet are waiting.', footer: 'Source: the teacher’s booklet, Unit 3 (photographed). Explanations and corrections are written by BleuPanda.' },
    ar: { pageTitle: 'التحولات المحدودة', title: 'التحولات الكيميائية التي تحدث في المنحيين', eyebrow: 'الثانية باك · الكيمياء', allDone: 'أتقنت المفاهيم الخمسة. التحدي وكراسة الأستاذ في انتظارك.', footer: 'المصدر: كراسة الأستاذ، الوحدة 3 (مصورة). الشروح والتصحيحات من تحرير BleuPanda.' }
  };

  // What is unreadable, corrected or still to be completed. Shown on the overview page.
  S.sourceNotes = [
    L(R`<strong>À compléter.</strong> Série d’exercices, exercice 1 (mélange de $\ce{HCOOH}$ et d’éthanoate de sodium, étude par conductivité) : la photo est floue. On ne lit pas avec certitude les volumes, les concentrations et $\lambda(\ce{HCOO-})$. L’exercice n’est pas ajouté ; une photo nette suffira.`, R`<strong>To be completed.</strong> Exercise set, exercise 1 (mixture of $\ce{HCOOH}$ and sodium ethanoate, studied by conductivity): the photo is blurred. The volumes, concentrations and $\lambda(\ce{HCOO-})$ cannot be read with certainty. The exercise is not added; a sharp photo is enough.`, R`<strong>قيد الإكمال.</strong> سلسلة التمارين، التمرين 1 (خليط $\ce{HCOOH}$ وإيثانوات الصوديوم، دراسة بالموصلية): الصورة غير واضحة. لا يمكن قراءة الحجوم والتراكيز و$\lambda(\ce{HCOO-})$ بيقين. لم نضف التمرين؛ تكفي صورة واضحة.`),
    L(R`<strong>À confirmer.</strong> Même série, exercice 2 : on lit $V_0=500\,\text{mL}$, $\sigma_0=34{,}3\,\text{mS/m}$ et $\sigma_1=10{,}7\,\text{mS/m}$ avec un doute. Ces valeurs sont cohérentes entre elles (même constante d’équilibre), mais compare avec ta feuille.`, R`<strong>To confirm.</strong> Same set, exercise 2: we read $V_0=500\,\text{mL}$, $\sigma_0=34{,}3\,\text{mS/m}$ and $\sigma_1=10{,}7\,\text{mS/m}$ with some doubt. These values agree with each other (same equilibrium constant), but compare with your sheet.`, R`<strong>للتأكيد.</strong> نفس السلسلة، التمرين 2: قرأنا $V_0=500\,\text{mL}$ و$\sigma_0=34{,}3\,\text{mS/m}$ و$\sigma_1=10{,}7\,\text{mS/m}$ مع بعض الشك. هذه القيم منسجمة فيما بينها (نفس ثابتة التوازن)، لكن قارنها بورقتك.`),
    L(R`<strong>Corrigé.</strong> La formule de la méthylamine est imprimée $\ce{CH3NH3}$. La base est $\ce{CH3NH2}$ ; son acide conjugué est $\ce{CH3NH3+}$.`, R`<strong>Corrected.</strong> The formula of methylamine is printed $\ce{CH3NH3}$. The base is $\ce{CH3NH2}$; its conjugate acid is $\ce{CH3NH3+}$.`, R`<strong>تصحيح.</strong> طبعت صيغة ميثيل أمين $\ce{CH3NH3}$. القاعدة هي $\ce{CH3NH2}$ وحمضها المرافق $\ce{CH3NH3+}$.`)
  ];

  // Every wrong option points to one of these. The first word tells an understanding mistake from a calculation mistake.
  const I = (fr, en, ar) => L('Compréhension · ' + fr, 'Understanding · ' + en, 'الفهم · ' + ar), K = (fr, en, ar) => L('Calcul · ' + fr, 'Calculation · ' + en, 'الحساب · ' + ar);
  S.misconceptions = {
    proton: I('acide = donne $\\ce{H+}$, base = capte $\\ce{H+}$', 'acid = gives $\\ce{H+}$, base = takes $\\ce{H+}$', 'الحمض يعطي $\\ce{H+}$ والقاعدة تكتسبه'),
    couple: I('acide et base conjugués : un seul $\\ce{H+}$ d’écart', 'conjugate acid and base: exactly one $\\ce{H+}$ apart', 'الحمض والقاعدة المرافقان: فرق $\\ce{H+}$ واحد'),
    ampho: I('ampholyte : acide dans un couple, base dans un autre', 'ampholyte: acid in one pair, base in another', 'الأمفوليت: حمض في مزدوجة وقاعدة في أخرى'),
    bilan: I('conservation des éléments et de la charge', 'conservation of elements and charge', 'انحفاظ العناصر والشحنة'),
    ph: I('sens de variation du pH avec $[\\ce{H3O+}]$', 'how pH changes with $[\\ce{H3O+}]$', 'منحى تغير pH مع $[\\ce{H3O+}]$'),
    mesure: I('étalonnage et précision du pH-mètre', 'calibration and precision of the pH meter', 'معايرة مقياس pH ودقته'),
    avanc: I('confusion entre $x_f$ et $x_{max}$', 'mixing up $x_f$ and $x_{max}$', 'الخلط بين $x_f$ و$x_{max}$'),
    tau: I('sens du taux d’avancement $\\tau$', 'meaning of the ratio $\\tau$', 'مدلول نسبة التقدم $\\tau$'),
    equil: I('à l’équilibre, les deux réactions continuent', 'at equilibrium, both reactions go on', 'عند التوازن يستمر التفاعلان'),
    unite: K('unité : mol/L, mol/m³, mL', 'unit: mol/L, mol/m³, mL', 'الوحدة: mol/L وmol/m³ وmL'),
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
