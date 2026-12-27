/* Logarithme népérien et exponentielle (2ᵉ Bac Sciences Maths): course structure, configuration, source notes, misconceptions, authoring helpers.
   Runs on the shared engine in ../suites/app.js. Source: the teacher's notebook, 12 photographed pages (see course-plan.md).
   Never renumber or reuse an id (n1, n6-a1, app-taf…): saved progress depends on it. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });

  S.config = {
    courseId: 'logarithme',
    thresholds: { understand: 2 / 3, apply: 1, mastery: 1, challenge: 2 / 3 },
    points: { understand: 10, apply: 15, mastery: 20, challenge: 30, improvement: 5, stagePass: 20, conceptMastered: 50, cardGood: 2, cardHard: 1, recallGood: 3, recallHard: 1 },
    newCardsPerSession: 10,
    storageKey: 'bleuupanda.logarithme.v1'
  };

  S.outline = [
    { id: 'n1', ready: true, pdf: 'p. 1', requires: [], title: L('La fonction $\\ln$ : définition et domaine', 'The function $\\ln$: definition and domain', 'الدالة $\\ln$: التعريف والمجال') },
    { id: 'n2', ready: true, pdf: 'p. 1', requires: ['n1'], title: L('Propriétés algébriques de $\\ln$', 'Algebraic properties of $\\ln$', 'الخاصيات الجبرية للدالة $\\ln$') },
    { id: 'n3', ready: true, pdf: 'p. 2, 5', requires: ['n1'], title: L('Variations, signe et courbe de $\\ln$', 'Variations, sign and curve of $\\ln$', 'تغيرات وإشارة ومنحنى $\\ln$') },
    { id: 'n4', ready: true, pdf: 'p. 2, 6', requires: ['n3'], title: L('Limites usuelles de $\\ln$', 'Standard limits of $\\ln$', 'النهايات الاعتيادية للدالة $\\ln$') },
    { id: 'n5', ready: true, pdf: 'p. 6-7', requires: ['n3'], title: L('L’exponentielle, réciproque de $\\ln$', 'The exponential, inverse of $\\ln$', 'الدالة الأسية، الدالة العكسية لـ$\\ln$') },
    { id: 'n6', ready: true, pdf: 'p. 7-8', requires: ['n5'], title: L('Propriétés algébriques de l’exponentielle', 'Algebraic properties of the exponential', 'الخاصيات الجبرية للدالة الأسية') },
    { id: 'n7', ready: true, pdf: 'p. 6', requires: ['n2', 'n5'], title: L('Équations et inéquations', 'Equations and inequalities', 'المعادلات والمتراجحات') },
    { id: 'n8', ready: true, pdf: 'p. 8-10', requires: ['n4', 'n5'], title: L('Limites et courbe de l’exponentielle', 'Limits and curve of the exponential', 'نهايات ومنحنى الدالة الأسية') },
    { id: 'n9', ready: true, pdf: 'p. 8', requires: ['n3', 'n5'], title: L('Dériver $\\ln(u)$ et $e^{u}$', 'Differentiating $\\ln(u)$ and $e^{u}$', 'اشتقاق $\\ln(u)$ و$e^{u}$') },
    { id: 'n10', ready: true, pdf: 'p. 3-4, 11-12', requires: ['n4', 'n8', 'n9'], title: L('Démontrer une inégalité', 'Proving an inequality', 'البرهنة على متفاوتة') }
  ];

  S.parts = [
    { ids: ['n1', 'n2', 'n3', 'n4'], title: L('I · La fonction logarithme népérien', 'I · The natural logarithm', 'I · دالة اللوغاريتم النبيري'), note: L('Une primitive de $\\frac1x$ qui transforme les produits en sommes.', 'A primitive of $\\frac1x$ that turns products into sums.', 'دالة أصلية لـ$\\frac1x$ تحول الجداء إلى مجموع.') },
    { ids: ['n5', 'n6', 'n7', 'n8'], title: L('II · La fonction exponentielle', 'II · The exponential function', 'II · الدالة الأسية'), note: L('Le chemin inverse de $\\ln$ : tout ce que tu sais de $\\ln$ se lit à l’envers.', 'The way back from $\\ln$: everything you know about $\\ln$ is read backwards.', 'الطريق المعاكس لـ$\\ln$: كل ما تعرفه عن $\\ln$ يقرأ بالعكس.') },
    { ids: ['n9', 'n10'], title: L('III · Étudier et démontrer', 'III · Studying and proving', 'III · الدراسة والبرهان'), note: L('Dériver des fonctions composées, puis encadrer.', 'Differentiate composite functions, then find bounds.', 'اشتقاق الدوال المركبة ثم التأطير.') }
  ];

  S.courseUi = {
    fr: { pageTitle: 'Logarithme et exponentielle', title: 'Logarithme népérien et exponentielle', eyebrow: '2ᵉ Bac Sciences Maths · Analyse', allDone: 'Les 10 concepts sont maîtrisés. Les deux défis et le cahier du prof t’attendent.', footer: 'Source : le cours du professeur (cahier, 12 pages photographiées).' },
    en: { pageTitle: 'Logarithm and exponential', title: 'Natural logarithm and exponential', eyebrow: '2nd year Bac Sciences Maths · Analysis', allDone: 'All 10 concepts are mastered. The two challenges and the teacher’s notebook are waiting.', footer: 'Source: the teacher’s course (notebook, 12 photographed pages).' },
    ar: { pageTitle: 'اللوغاريتم والأسية', title: 'اللوغاريتم النبيري والدالة الأسية', eyebrow: 'الثانية باك علوم رياضية · التحليل', allDone: 'أتقنت المفاهيم العشرة. التحديان ودفتر الأستاذ في انتظارك.', footer: 'المصدر: درس الأستاذ (الدفتر، 12 صفحة مصورة).' }
  };

  // What the notebook leaves unclear, unfinished, or needs to be made precise. Shown on the overview page.
  S.sourceNotes = [
    L(R`<strong>À confirmer, page 3.</strong> La question ② « En déduire que $(\forall x\geq1)$… » est coupée. La correction démontre $0\leq\ln x\leq2\sqrt x$ : c’est l’énoncé retenu.`, R`<strong>To confirm, page 3.</strong> Question ② “Deduce that $(\forall x\geq1)$…” is cut off. The correction proves $0\leq\ln x\leq2\sqrt x$: this is the statement we kept.`, R`<strong>للتأكيد، الصفحة 3.</strong> السؤال ② «استنتج أن $(\forall x\geq1)$…» مقطوع. التصحيح يبرهن على $0\leq\ln x\leq2\sqrt x$: وهو النص الذي اعتمدناه.`),
    L(R`<strong>À confirmer, page 6.</strong> Dans la première limite, l’exposant de $\ln$ a été lu $2$ : $\frac{\ln^2x}{x}$. Il pourrait être une lettre $\alpha$ ; le résultat $0$ serait le même.`, R`<strong>To confirm, page 6.</strong> In the first limit, the exponent of $\ln$ was read as $2$: $\frac{\ln^2x}{x}$. It could be a letter $\alpha$; the result $0$ would be the same.`, R`<strong>للتأكيد، الصفحة 6.</strong> في النهاية الأولى قرأنا أس $\ln$ على أنه $2$: $\frac{\ln^2x}{x}$. قد يكون الحرف $\alpha$؛ والنتيجة $0$ لا تتغير.`),
    L(R`<strong>Complété.</strong> Les limites des pages 6 et 10 n’ont pas de correction dans le cahier, et la question ③ de la page 3 s’arrête à la première ligne : ces corrections sont rédigées ici.`, R`<strong>Completed.</strong> The limits on pages 6 and 10 have no correction in the notebook, and question ③ of page 3 stops after one line: these corrections are written here.`, R`<strong>أكملناه.</strong> نهايات الصفحتين 6 و10 بلا تصحيح في الدفتر، والسؤال ③ من الصفحة 3 يتوقف عند السطر الأول: هذه التصحيحات محررة هنا.`),
    L(R`<strong>Signes corrigés.</strong> Page 8 : $xe^x\to0$ en $-\infty$ et $\frac{e^x}{x}\to+\infty$ en $+\infty$. Page 9 : c’est en $-\infty$ que $e^x\to0$ (asymptote $y=0$), et la branche parabolique vient de $\frac{e^x}{x}$.`, R`<strong>Signs corrected.</strong> Page 8: $xe^x\to0$ at $-\infty$ and $\frac{e^x}{x}\to+\infty$ at $+\infty$. Page 9: it is at $-\infty$ that $e^x\to0$ (asymptote $y=0$), and the parabolic branch comes from $\frac{e^x}{x}$.`, R`<strong>إشارات صححناها.</strong> الصفحة 8: $xe^x\to0$ عند $-\infty$ و$\frac{e^x}{x}\to+\infty$ عند $+\infty$. الصفحة 9: $e^x\to0$ عند $-\infty$ (المقارب $y=0$)، والفرع الشلجمي يأتي من $\frac{e^x}{x}$.`),
    L(R`<strong>Petites erreurs de copie corrigées.</strong> Page 4 : le minimum de $g$ <em>vaut</em> $0$ et il est atteint en $1$. Page 7 : $(e^x)'=e^x$ (il est écrit « $x\,e^x$ »). Page 12 : $e^x\geq1+x$ au sens large, car il y a égalité en $0$.`, R`<strong>Small copying slips corrected.</strong> Page 4: the minimum of $g$ <em>equals</em> $0$ and is reached at $1$. Page 7: $(e^x)'=e^x$ (it is written “$x\,e^x$”). Page 12: $e^x\geq1+x$ is not strict, because there is equality at $0$.`, R`<strong>أخطاء نقل بسيطة صححناها.</strong> الصفحة 4: القيمة الدنيا للدالة $g$ <em>تساوي</em> $0$ وتبلغها عند $1$. الصفحة 7: $(e^x)'=e^x$ (كتب «$x\,e^x$»). الصفحة 12: $e^x\geq1+x$ متفاوتة واسعة لأن التساوي يتحقق عند $0$.`),
    L(R`<strong>Conditions ajoutées.</strong> $\ln\left(\prod x_k\right)=\sum\ln x_k$ demande tous les $x_k\gt0$. $(\ln f)'=\frac{f'}f$ demande $f\gt0$. Page 6, la limite de $x^\beta(\ln x)^\alpha$ est prise en $0^+$ avec $|\ln x|$, car $\ln x$ y est négatif.`, R`<strong>Conditions added.</strong> $\ln\left(\prod x_k\right)=\sum\ln x_k$ needs every $x_k\gt0$. $(\ln f)'=\frac{f'}f$ needs $f\gt0$. Page 6, the limit of $x^\beta(\ln x)^\alpha$ is taken at $0^+$ with $|\ln x|$, because $\ln x$ is negative there.`, R`<strong>شروط أضفناها.</strong> $\ln\left(\prod x_k\right)=\sum\ln x_k$ تتطلب أن تكون كل $x_k\gt0$. و$(\ln f)'=\frac{f'}f$ تتطلب $f\gt0$. في الصفحة 6 تؤخذ نهاية $x^\beta(\ln x)^\alpha$ عند $0^+$ مع $|\ln x|$ لأن $\ln x$ سالب هناك.`)
  ];

  // Every wrong option points to one of these. The first word tells an understanding mistake from a calculation mistake.
  const I = (fr, en, ar) => L('Compréhension · ' + fr, 'Understanding · ' + en, 'الفهم · ' + ar), K = (fr, en, ar) => L('Calcul · ' + fr, 'Calculation · ' + en, 'الحساب · ' + ar);
  S.misconceptions = {
    domaine: I('$\\ln u$ n’existe que si $u\\gt0$', '$\\ln u$ exists only if $u\\gt0$', '$\\ln u$ معرف فقط إذا كان $u\\gt0$'),
    defln: I('définition de $\\ln$ (primitive de $\\frac1x$, nulle en $1$)', 'definition of $\\ln$ (primitive of $\\frac1x$, zero at $1$)', 'تعريف $\\ln$ (دالة أصلية لـ$\\frac1x$ تنعدم في $1$)'),
    prodsum: I('$\\ln$ transforme un produit en somme, pas une somme', '$\\ln$ turns a product into a sum, not a sum', '$\\ln$ تحول الجداء إلى مجموع وليس المجموع'),
    etude: I('lecture du sens de variation, du signe, d’un extremum', 'reading variations, a sign, an extremum', 'قراءة التغيرات أو الإشارة أو القيمة القصوى'),
    limite: I('limite usuelle ou forme indéterminée mal reconnue', 'standard limit or indeterminate form not recognised', 'عدم التعرف على نهاية اعتيادية أو شكل غير محدد'),
    croiss: I('comparaison : $e^x$ l’emporte sur $x^n$, qui l’emporte sur $\\ln x$', 'comparison: $e^x$ beats $x^n$, which beats $\\ln x$', 'المقارنة: $e^x$ تتغلب على $x^n$ التي تتغلب على $\\ln x$'),
    recip: I('$\\ln$ et $\\exp$ se défont l’une l’autre', '$\\ln$ and $\\exp$ undo each other', '$\\ln$ و$\\exp$ كل منهما تلغي الأخرى'),
    expop: I('règles des puissances de $e$', 'rules for powers of $e$', 'قواعد قوى $e$'),
    compo: I('dérivée d’une composée : le facteur $u\'$', 'derivative of a composite: the factor $u\'$', 'مشتقة دالة مركبة: العامل $u\'$'),
    ineg: I('méthode pour démontrer une inégalité', 'method for proving an inequality', 'طريقة البرهنة على متفاوتة'),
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
