/* Les nombres complexes (2ᵉ Bac Sciences Maths B): course structure, configuration, source notes, misconceptions, authoring helpers.
   Runs on the shared engine in ../suites/app.js. Source: the teacher's course, 11 notebook pages. THE COURSE IS NOT FINISHED:
   see course-plan.md to add the next pages. Never renumber or reuse an id (z1, z6-a1, ex1…): saved progress depends on it. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });

  S.config = {
    courseId: 'complexes',
    thresholds: { understand: 2 / 3, apply: 1, mastery: 1, challenge: 2 / 3 },
    points: { understand: 10, apply: 15, mastery: 20, challenge: 30, improvement: 5, stagePass: 20, conceptMastered: 50, cardGood: 2, cardHard: 1, recallGood: 3, recallHard: 1 },
    newCardsPerSession: 10,
    storageKey: 'bleuupanda.complexes.v1'
  };

  S.outline = [
    { id: 'z1', ready: true, pdf: 'p. 1', requires: [], title: L('L’ensemble $\\mathbb C$ et la forme algébrique', 'The set $\\mathbb C$ and the algebraic form', 'المجموعة $\\mathbb C$ والكتابة الجبرية') },
    { id: 'z2', ready: true, pdf: 'p. 1', requires: ['z1'], title: L('Partie réelle, partie imaginaire, égalité', 'Real part, imaginary part, equality', 'الجزء الحقيقي والجزء التخيلي والتساوي') },
    { id: 'z3', ready: true, pdf: 'p. 2', requires: ['z2'], title: L('Propriétés de $\\mathrm{Re}$ et $\\mathrm{Im}$', 'Properties of $\\mathrm{Re}$ and $\\mathrm{Im}$', 'خاصيات $\\mathrm{Re}$ و$\\mathrm{Im}$') },
    { id: 'z4', ready: true, pdf: 'p. 2-3', requires: ['z2'], title: L('Conjugué d’un nombre complexe', 'Conjugate of a complex number', 'مرافق عدد عقدي') },
    { id: 'z5', ready: true, pdf: 'p. 3', requires: ['z4'], title: L('Conjugué et opérations', 'Conjugate and operations', 'المرافق والعمليات') },
    { id: 'z6', ready: true, pdf: 'p. 4', requires: ['z4'], title: L('Mettre un quotient sous forme algébrique', 'Writing a quotient in algebraic form', 'كتابة خارج على الشكل الجبري') },
    { id: 'z7', ready: true, pdf: 'p. 4-6', requires: ['z4'], title: L('Module d’un nombre complexe', 'Modulus of a complex number', 'معيار عدد عقدي') },
    { id: 'z8', ready: true, pdf: 'p. 5, 11', requires: ['z7'], title: L('Module et opérations', 'Modulus and operations', 'المعيار والعمليات') },
    { id: 'z9', ready: true, pdf: 'p. 6', requires: ['z5', 'z7'], title: L('Montrer qu’un complexe est réel ou imaginaire pur', 'Proving that a number is real or purely imaginary', 'إثبات أن عددا حقيقي أو تخيلي صرف') },
    { id: 'z10', ready: true, pdf: 'p. 6-8', requires: ['z2'], title: L('Affixe d’un point, d’un vecteur, d’un milieu', 'Affix of a point, a vector, a midpoint', 'لحق نقطة ومتجهة ومنتصف') },
    { id: 'z11', ready: true, pdf: 'p. 9-10', requires: ['z6', 'z10'], title: L('Points alignés et droites parallèles', 'Collinear points and parallel lines', 'نقط مستقيمية ومستقيمات متوازية') },
    { id: 'z12', ready: true, pdf: 'p. 10-11', requires: ['z8', 'z10'], title: L('Distances et ensembles de points', 'Distances and sets of points', 'المسافات ومجموعات النقط') }
  ];

  S.parts = [
    { ids: ['z1', 'z2', 'z3'], title: L('I · L’ensemble $\\mathbb C$', 'I · The set $\\mathbb C$', 'I · المجموعة $\\mathbb C$'), note: L('Un nouveau nombre $i$ avec $i^2=-1$, et deux coordonnées réelles pour chaque nombre.', 'A new number $i$ with $i^2=-1$, and two real coordinates for each number.', 'عدد جديد $i$ حيث $i^2=-1$، وإحداثيتان حقيقيتان لكل عدد.') },
    { ids: ['z4', 'z5', 'z6'], title: L('II · Le conjugué', 'II · The conjugate', 'II · المرافق'), note: L('L’outil qui rend un dénominateur réel et qui teste si un nombre est réel.', 'The tool that makes a denominator real and tests whether a number is real.', 'الأداة التي تجعل المقام حقيقيا وتختبر هل العدد حقيقي.') },
    { ids: ['z7', 'z8', 'z9'], title: L('III · Le module', 'III · The modulus', 'III · المعيار'), note: L('La taille d’un nombre complexe, et sa relation avec le conjugué : $|z|^2=z\\,\\overline z$.', 'The size of a complex number, and its link with the conjugate: $|z|^2=z\\,\\overline z$.', 'قياس العدد العقدي وعلاقته بالمرافق: $|z|^2=z\\,\\overline z$.') },
    { ids: ['z10', 'z11', 'z12'], title: L('IV · Représentation géométrique', 'IV · Geometric representation', 'IV · التمثيل الهندسي'), note: L('Traduire une figure en calcul, puis un calcul en figure. Le professeur continue ce chapitre : la suite sera ajoutée ici.', 'Turning a figure into a calculation, then a calculation into a figure. The teacher is still giving this chapter: the rest will be added here.', 'ترجمة شكل إلى حساب ثم حساب إلى شكل. الأستاذ يواصل هذا الفصل: ستضاف البقية هنا.') }
  ];

  S.courseUi = {
    fr: { pageTitle: 'Les nombres complexes', title: 'Les nombres complexes', eyebrow: '2ᵉ Bac Sciences Maths B · Algèbre et géométrie · cours en cours', allDone: 'Les 12 concepts de cette première partie sont maîtrisés. Les deux défis et le cahier du prof t’attendent.', footer: 'Source : le cours du professeur (cahier, pages 1 à 11). La suite sera ajoutée.' },
    en: { pageTitle: 'Complex numbers', title: 'Complex numbers', eyebrow: '2nd year Bac Sciences Maths B · Algebra and geometry · course in progress', allDone: 'All 12 concepts of this first part are mastered. The two challenges and the teacher’s notebook are waiting.', footer: 'Source: the teacher’s course (notebook, pages 1 to 11). More will be added.' },
    ar: { pageTitle: 'الأعداد العقدية', title: 'الأعداد العقدية', eyebrow: 'الثانية باك علوم رياضية ب · الجبر والهندسة · الدرس متواصل', allDone: 'أتقنت المفاهيم الـ12 لهذا الجزء الأول. التحديان ودفتر الأستاذ في انتظارك.', footer: 'المصدر: درس الأستاذ (الدفتر، الصفحات 1 إلى 11). ستضاف البقية.' }
  };

  // What the notebook leaves unclear, unfinished, or needs to be made precise. Shown on the overview page.
  S.sourceNotes = [
    L(R`<strong>Cours non terminé.</strong> Le cahier s’arrête page 11, dans la partie IV. Rien n’a été inventé pour la suite.`, R`<strong>Unfinished course.</strong> The notebook stops at page 11, in part IV. Nothing was invented for the rest.`, R`<strong>الدرس غير مكتمل.</strong> يتوقف الدفتر في الصفحة 11 ضمن الجزء IV. لم نخترع شيئا للبقية.`),
    L(R`<strong>À confirmer, page 10.</strong> Dans l’application $|z-1\,?\,i|=4$, le signe devant $i$ n’est pas lisible avec certitude. Les deux lectures sont traitées.`, R`<strong>To confirm, page 10.</strong> In the application $|z-1\,?\,i|=4$, the sign before $i$ cannot be read with certainty. Both readings are treated.`, R`<strong>للتأكيد، الصفحة 10.</strong> في التطبيق $|z-1\,?\,i|=4$ الإشارة قبل $i$ غير مقروءة بيقين. عالجنا القراءتين.`),
    L(R`<strong>À confirmer, page 11.</strong> La fin de l’égalité $|iz+3|=\left|\frac1i z-4i+\ldots\right|$ est coupée au bord de la photo. On lit $+1$ ; vérifie sur ton cahier.`, R`<strong>To confirm, page 11.</strong> The end of the equality $|iz+3|=\left|\frac1i z-4i+\ldots\right|$ is cut at the edge of the photo. It reads $+1$; check your notebook.`, R`<strong>للتأكيد، الصفحة 11.</strong> نهاية المتساوية $|iz+3|=\left|\frac1i z-4i+\ldots\right|$ مقطوعة في حافة الصورة. نقرأ $+1$؛ تحقق من دفترك.`),
    L(R`<strong>À confirmer, page 11.</strong> Dans $z_1=(3-2i)(1\pm i)$, le signe est peu lisible, et un $i$ isolé suit $z_2$. Les modules demandés ne changent pas, car $|1+i|=|1-i|$ et $|i|=1$.`, R`<strong>To confirm, page 11.</strong> In $z_1=(3-2i)(1\pm i)$ the sign is hard to read, and a lone $i$ follows $z_2$. The moduli asked for do not change, because $|1+i|=|1-i|$ and $|i|=1$.`, R`<strong>للتأكيد، الصفحة 11.</strong> في $z_1=(3-2i)(1\pm i)$ الإشارة غير واضحة، وهناك $i$ منفرد بعد $z_2$. المعايير المطلوبة لا تتغير لأن $|1+i|=|1-i|$ و$|i|=1$.`),
    L(R`<strong>À confirmer, page 8.</strong> La première propriété des vecteurs est écrite « $\vec u+\vec v\iff z_{\vec u}+z_{\vec v}$ ». Une équivalence relie deux phrases, pas deux objets : on a retenu $\vec u=\vec v\iff z_{\vec u}=z_{\vec v}$.`, R`<strong>To confirm, page 8.</strong> The first property of vectors is written “$\vec u+\vec v\iff z_{\vec u}+z_{\vec v}$”. An equivalence links two statements, not two objects: we kept $\vec u=\vec v\iff z_{\vec u}=z_{\vec v}$.`, R`<strong>للتأكيد، الصفحة 8.</strong> كتبت الخاصية الأولى للمتجهات «$\vec u+\vec v\iff z_{\vec u}+z_{\vec v}$». التكافؤ يربط بين عبارتين لا بين كائنين: اعتمدنا $\vec u=\vec v\iff z_{\vec u}=z_{\vec v}$.`),
    L(R`<strong>Complété, page 1.</strong> La phrase « si $\mathrm{Re}(z)=0$, on dit que $z$ est… » s’arrête là. Le terme du programme est <strong>imaginaire pur</strong>. La page 2 annonce aussi une démonstration pour $\mathrm{Re}(z+z')$ sans l’écrire : elle est rédigée ici sur le modèle de celle de $\mathrm{Im}$.`, R`<strong>Completed, page 1.</strong> The sentence “if $\mathrm{Re}(z)=0$, we say that $z$ is…” stops there. The syllabus term is <strong>purely imaginary</strong>. Page 2 also announces a proof for $\mathrm{Re}(z+z')$ without writing it: it is written here on the model of the one for $\mathrm{Im}$.`, R`<strong>أكملناه، الصفحة 1.</strong> تتوقف الجملة «إذا كان $\mathrm{Re}(z)=0$ نقول إن $z$…» هنا. مصطلح المقرر هو <strong>عدد تخيلي صرف</strong>. كما تعلن الصفحة 2 عن برهان لـ $\mathrm{Re}(z+z')$ دون كتابته: حررناه هنا على نموذج برهان $\mathrm{Im}$.`),
    L(R`<strong>Précisé.</strong> L’écriture $z=x+iy$, le conjugué et le module existent pour <em>tout</em> complexe, y compris $0$ (le cahier dit « non nul »). La propriété $\overline{z^n}=\overline z^{\,n}$ avec $n$ négatif demande $z\neq0$.`, R`<strong>Made precise.</strong> The form $z=x+iy$, the conjugate and the modulus exist for <em>every</em> complex number, including $0$ (the notebook says “nonzero”). The property $\overline{z^n}=\overline z^{\,n}$ with negative $n$ needs $z\neq0$.`, R`<strong>تدقيق.</strong> الكتابة $z=x+iy$ والمرافق والمعيار موجودة <em>لكل</em> عدد عقدي بما فيه $0$ (الدفتر يقول «غير منعدم»). والخاصية $\overline{z^n}=\overline z^{\,n}$ مع $n$ سالب تتطلب $z\neq0$.`),
    L(R`<strong>Petites erreurs de copie corrigées.</strong> Page 2 : $z+z'=(x+x')+i(y+y')$ (un « $=$ » à la place du « $+$ »). Page 5 : $x^2-(iy)^2=x^2-i^2y^2=x^2+y^2$. Page 6 : $|z_1|=\sqrt{\mathrm{Re}(z_1)^2+\mathrm{Im}(z_1)^2}$ (carrés oubliés) et $|z_3|=\sqrt{5^2}=5$. Page 8 : les deux affixes s’appellent $z_A$ ; le second est $z_B$.`, R`<strong>Small copying slips corrected.</strong> Page 2: $z+z'=(x+x')+i(y+y')$ (an “$=$” instead of “$+$”). Page 5: $x^2-(iy)^2=x^2-i^2y^2=x^2+y^2$. Page 6: $|z_1|=\sqrt{\mathrm{Re}(z_1)^2+\mathrm{Im}(z_1)^2}$ (squares missing) and $|z_3|=\sqrt{5^2}=5$. Page 8: both affixes are called $z_A$; the second is $z_B$.`, R`<strong>أخطاء نقل بسيطة صححناها.</strong> الصفحة 2: $z+z'=(x+x')+i(y+y')$ (كتب «$=$» مكان «$+$»). الصفحة 5: $x^2-(iy)^2=x^2-i^2y^2=x^2+y^2$. الصفحة 6: $|z_1|=\sqrt{\mathrm{Re}(z_1)^2+\mathrm{Im}(z_1)^2}$ (نسيان المربعات) و$|z_3|=\sqrt{5^2}=5$. الصفحة 8: سمي اللحقان معا $z_A$؛ والثاني هو $z_B$.`)
  ];

  // Every wrong option points to one of these. The first word tells an understanding mistake from a calculation mistake.
  const I = (fr, en, ar) => L('Compréhension · ' + fr, 'Understanding · ' + en, 'الفهم · ' + ar), K = (fr, en, ar) => L('Calcul · ' + fr, 'Calculation · ' + en, 'الحساب · ' + ar);
  S.misconceptions = {
    forme: I('forme algébrique ($y$ est un réel, sans $i$)', 'algebraic form ($y$ is a real number, without $i$)', 'الكتابة الجبرية ($y$ عدد حقيقي بدون $i$)'),
    egalite: I('égalité, réel, imaginaire pur mal traduits', 'equality, real, purely imaginary wrongly translated', 'سوء ترجمة التساوي أو الحقيقي أو التخيلي الصرف'),
    lin: I('$\\mathrm{Re}$ et $\\mathrm{Im}$ ne respectent ni les produits ni les facteurs complexes', '$\\mathrm{Re}$ and $\\mathrm{Im}$ respect neither products nor complex factors', '$\\mathrm{Re}$ و$\\mathrm{Im}$ لا تحترمان الجداء ولا المعامل العقدي'),
    conj: I('le conjugué change seulement le signe de la partie imaginaire', 'the conjugate only changes the sign of the imaginary part', 'المرافق يغير إشارة الجزء التخيلي فقط'),
    conjop: I('conjugué d’un produit, d’un quotient, de $i$', 'conjugate of a product, a quotient, of $i$', 'مرافق جداء أو خارج أو $i$'),
    quotient: I('méthode du quotient', 'method for a quotient', 'طريقة الخارج'),
    module: I('définition du module', 'definition of the modulus', 'تعريف المعيار'),
    modop: I('module d’une somme, d’un produit, d’une puissance', 'modulus of a sum, a product, a power', 'معيار مجموع أو جداء أو قوة'),
    reel: I('critère « réel » ou « imaginaire pur »', '“real” or “purely imaginary” test', 'معيار «حقيقي» أو «تخيلي صرف»'),
    affixe: I('affixe d’un vecteur, d’un milieu', 'affix of a vector, of a midpoint', 'لحق متجهة أو منتصف'),
    align: I('critère d’alignement ou de parallélisme', 'collinearity or parallelism test', 'معيار الاستقامية أو التوازي'),
    ensemble: I('centre, rayon, médiatrice', 'centre, radius, perpendicular bisector', 'المركز والشعاع والواسط'),
    signe: K('erreur de signe', 'sign mistake', 'خطأ في الإشارة'),
    i2: K('$i^2=-1$ oublié', '$i^2=-1$ forgotten', 'نسيان $i^2=-1$'),
    calc: K('calcul incomplet ou faux', 'incomplete or wrong calculation', 'حساب ناقص أو خاطئ')
  };

  /* Authoring helpers. A plain string is the same text in the three languages.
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
