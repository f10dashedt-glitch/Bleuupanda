/* État d’équilibre d’un système chimique (2ᵉ Bac, chimie) : course structure, configuration, source notes, misconceptions, authoring helpers.
   Runs on the shared engine in ../suites/app.js. Source: photographed pages of a printed booklet, Unité 4 (see course-plan.md).
   To complete the course later: add to a concept, or add a new id at the end of S.outline and in S.parts. Never rename an id (e1, e3-a1…): saved progress depends on it. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const formula = (f) => { let s = f, end = ''; const p = s.match(/\((aq|s|l|g)\)$/); if (p) { end = `_{(${p[1]})}`; s = s.slice(0, -p[0].length); } const c = s.match(/\^?(\d?[+-])$/) && s.match(/(?:\^(\d?[+-])|([+-]))$/); if (c) { end = `^{${c[1] || c[2]}}${end}`; s = s.slice(0, -c[0].length); } return s.replace(/[A-Za-z]+|\d+/g, (m) => (/\d/.test(m) ? `_{${m}}` : `\\text{${m}}`)) + end; };
  const ce = (s) => (s || '').replace(/\\ce\{([^}]*)\}/g, (_, f) => formula(f));
  const L = (fr, en, ar, ary) => { const o = { fr: ce(fr), en: ce(en).replace(/\{,\}/g, '.'), ar: ce(ar) }; if (ary) o.ary = ce(ary); return o; };
  S.config = {
    courseId: 'etat-equilibre',
    thresholds: { understand: 2 / 3, apply: 1, mastery: 1, challenge: 2 / 3 },
    points: { understand: 10, apply: 15, mastery: 20, challenge: 30, improvement: 5, stagePass: 20, conceptMastered: 50, cardGood: 2, cardHard: 1, recallGood: 3, recallHard: 1 },
    newCardsPerSession: 10,
    storageKey: 'bleuupanda.etat-equilibre.v1'
  };

  S.outline = [
    { id: 'e1', ready: true, pdf: 'Unité 4', requires: [], title: L('Le quotient de réaction $Q_r$', 'The reaction quotient $Q_r$', 'خارج التفاعل $Q_r$') },
    { id: 'e2', ready: true, pdf: 'Unité 4', requires: ['e1'], title: L('La constante d’équilibre $K$', 'The equilibrium constant $K$', 'ثابتة التوازن $K$') },
    { id: 'e3', ready: true, pdf: 'Unité 4', requires: ['e2'], title: L('Trouver $\\tau$ et $K$ avec la conductivité', 'Finding $\\tau$ and $K$ from conductivity', 'تحديد $\\tau$ و$K$ بواسطة الموصلية') },
    { id: 'e4', ready: true, pdf: 'p. 111', requires: ['e3'], title: L('Ce qui fait varier $\\tau$', 'What changes $\\tau$', 'العوامل المؤثرة في $\\tau$') }
  ];

  S.parts = [
    { ids: ['e1', 'e2', 'e3', 'e4'], title: L('I · Quotient de réaction et constante d’équilibre', 'I · Reaction quotient and equilibrium constant', 'I · خارج التفاعل وثابتة التوازن'), note: L('Un nombre pour décrire le mélange, un autre pour savoir où il s’arrête.', 'One number to describe the mixture, another to know where it stops.', 'عدد يصف الخليط وعدد آخر يحدد أين يتوقف.') }
  ];

  S.courseUi = {
    fr: { pageTitle: 'État d’équilibre', title: 'État d’équilibre d’un système chimique', eyebrow: '2ᵉ Bac · Chimie', allDone: 'Les 4 concepts sont maîtrisés. Le défi et le livret du prof t’attendent.', footer: 'Source : livret du professeur, Unité 4 (photographiée). Les explications et corrections sont rédigées par BleuPanda.' },
    en: { pageTitle: 'Equilibrium state', title: 'Equilibrium state of a chemical system', eyebrow: '2nd year Bac · Chemistry', allDone: 'All 4 concepts are mastered. The challenge and the teacher’s booklet are waiting.', footer: 'Source: the teacher’s booklet, Unit 4 (photographed). Explanations and corrections are written by BleuPanda.' },
    ar: { pageTitle: 'حالة التوازن', title: 'حالة توازن مجموعة كيميائية', eyebrow: 'الثانية باك · الكيمياء', allDone: 'أتقنت المفاهيم الأربعة. التحدي وكراسة الأستاذ في انتظارك.', footer: 'المصدر: كراسة الأستاذ، الوحدة 4 (مصورة). الشروح والتصحيحات من تحرير BleuPanda.' }
  };

  // What is corrected or still to be completed. Shown on the overview page.
  S.sourceNotes = [
    L(R`<strong>Page 112, exercice 2.</strong> L’énoncé donne la formule $\ce{HCOOH}$ mais écrit « acide ascorbique ». Avec $M=46\,\text{g/mol}$ et la formule, il s’agit de l’acide <strong>méthanoïque</strong>.`, R`<strong>Page 112, exercise 2.</strong> The statement gives the formula $\ce{HCOOH}$ but writes “ascorbic acid”. With $M=46\,\text{g/mol}$ and the formula, it is <strong>methanoic</strong> acid.`, R`<strong>الصفحة 112، التمرين 2.</strong> يعطي النص الصيغة $\ce{HCOOH}$ ويكتب «حمض الأسكوربيك». حسب $M=46\,\text{g/mol}$ والصيغة فهو حمض <strong>الميثانويك</strong>.`),
    L(R`<strong>Corrigé.</strong> Dans la liste des réactions, un « + » manque entre $\ce{S2O8^2-}$ et $2\,\ce{I-}$, et le coefficient 3 manque devant $\ce{Ag+}$. Les équations sont équilibrées ici.`, R`<strong>Corrected.</strong> In the list of reactions, a “+” is missing between $\ce{S2O8^2-}$ and $2\,\ce{I-}$, and the coefficient 3 is missing before $\ce{Ag+}$. The equations are balanced here.`, R`<strong>تصحيح.</strong> في لائحة التفاعلات تنقص «+» بين $\ce{S2O8^2-}$ و$2\,\ce{I-}$، وينقص المعامل 3 أمام $\ce{Ag+}$. المعادلات متوازنة هنا.`)
  ];

  // Every wrong option points to one of these. The first word tells an understanding mistake from a calculation mistake.
  const I = (fr, en, ar) => L('Compréhension · ' + fr, 'Understanding · ' + en, 'الفهم · ' + ar), K = (fr, en, ar) => L('Calcul · ' + fr, 'Calculation · ' + en, 'الحساب · ' + ar);
  S.misconceptions = {
    sens: I('$Q_r$ : produits en haut, réactifs en bas', '$Q_r$: products on top, reactants below', '$Q_r$: النواتج في البسط والمتفاعلات في المقام'),
    phase: I('solvant et solides ne figurent pas dans $Q_r$', 'the solvent and solids do not appear in $Q_r$', 'المذيب والأجسام الصلبة لا تظهر في $Q_r$'),
    expo: I('les coefficients deviennent des exposants', 'coefficients become exponents', 'المعاملات تصبح أسسا'),
    kconst: I('$K$ ne dépend que de la température', '$K$ depends only on temperature', '$K$ لا تتعلق إلا بدرجة الحرارة'),
    taille: I('sens de la valeur de $K$', 'meaning of the value of $K$', 'مدلول قيمة $K$'),
    cond: I('seuls les ions conduisent', 'only ions conduct', 'الأيونات فقط توصل التيار'),
    equil: I('concentrations à l’équilibre, pas initiales', 'equilibrium concentrations, not initial ones', 'تراكيز التوازن لا البدئية'),
    dilue: I('diluer augmente $\\tau$, pas $K$', 'diluting increases $\\tau$, not $K$', 'التخفيف يزيد $\\tau$ لا $K$'),
    inverse: I('réaction inverse : $\\frac1K$', 'reverse reaction: $\\frac1K$', 'التفاعل المعاكس: $\\frac1K$'),
    unite: K('unité : mol/m³ et mol/L', 'unit: mol/m³ and mol/L', 'الوحدة: mol/m³ وmol/L'),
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
