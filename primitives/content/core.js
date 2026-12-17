/* Les primitives (2ᵉ Bac Sciences Maths): course structure, configuration, source notes, misconceptions.
   Runs on the shared engine in ../suites/app.js. Every concept, question and card is pre-authored.
   Source: "PRIMITIVES — le poster maître", bleuupanda, 2BAC SM (need_image/Primitives_poster_bleupanda.pdf). */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });

  S.config = {
    courseId: 'primitives',
    thresholds: { understand: 2 / 3, apply: 1, mastery: 1, challenge: 2 / 3 },
    points: { understand: 10, apply: 15, mastery: 20, challenge: 30, improvement: 5, stagePass: 20, conceptMastered: 50, cardGood: 2, cardHard: 1, recallGood: 3, recallHard: 1 },
    newCardsPerSession: 10,
    storageKey: 'bleuupanda.primitives.v1'
  };

  // "requires" records the logical prerequisites (used for the challenge tips); nothing is locked.
  S.outline = [
    { id: 'p1', ready: true, pdf: '§01', requires: [], title: L('Définition d’une primitive', 'Definition of an antiderivative', 'تعريف الدالة الأصلية') },
    { id: 'p2', ready: true, pdf: '§02', requires: ['p1'], title: L('Existence et primitive nulle en $a$', 'Existence and the antiderivative vanishing at $a$', 'الوجود والدالة الأصلية المنعدمة في $a$') },
    { id: 'p3', ready: true, pdf: '§03', requires: ['p1'], title: L('Toutes les primitives : $F+c$', 'All the antiderivatives: $F+c$', 'جميع الدوال الأصلية: $F+c$') },
    { id: 'p4', ready: true, pdf: '§03, §07', requires: ['p3'], title: L('Condition initiale', 'Initial condition', 'الشرط البدئي') },
    { id: 'p5', ready: true, pdf: '§03', requires: ['p1'], title: L('Linéarité', 'Linearity', 'الخطية') },
    { id: 'p6', ready: true, pdf: '§04', requires: ['p5'], title: L('Puissances, racines et $x^r$', 'Powers, roots and $x^r$', 'القوى والجذور و$x^r$') },
    { id: 'p7', ready: true, pdf: '§04', requires: ['p5'], title: L('Logarithme et exponentielles', 'Logarithm and exponentials', 'اللوغاريتم والدوال الأسية') },
    { id: 'p8', ready: true, pdf: '§04', requires: ['p5'], title: L('Trigonométrie et $\\arctan$', 'Trigonometry and $\\arctan$', 'الدوال المثلثية و$\\arctan$') },
    { id: 'p9', ready: true, pdf: '§05', requires: ['p6'], title: L('Forme $u\'u^r$', 'The form $u\'u^r$', 'الشكل $u\'u^r$') },
    { id: 'p10', ready: true, pdf: '§05', requires: ['p7'], title: L('Forme $\\frac{u\'}{u}$ et $\\ln|u|$', 'The form $\\frac{u\'}{u}$ and $\\ln|u|$', 'الشكل $\\frac{u\'}{u}$ و$\\ln|u|$') },
    { id: 'p11', ready: true, pdf: '§05', requires: ['p7', 'p8'], title: L('Autres formes composées', 'Other composite forms', 'أشكال مركبة أخرى') },
    { id: 'p12', ready: true, pdf: '§06, §07', requires: ['p9', 'p10', 'p11'], title: L('Ajuster, décomposer, linéariser', 'Adjust, decompose, linearise', 'التعديل، التفكيك، الإخطاط') },
    { id: 'p13', ready: true, pdf: '§06, §08', requires: ['p12'], title: L('Vérifier et éviter les pièges', 'Checking and avoiding traps', 'التحقق وتجنب الأخطاء') }
  ];

  S.parts = [
    { ids: ['p1', 'p2', 'p3', 'p4', 'p5'], title: L('A · La notion de primitive', 'A · The notion of antiderivative', 'أ · مفهوم الدالة الأصلية'),
      note: L('Ce qu’est une primitive, quand elle existe, combien il y en a, et comment on en choisit une.', 'What an antiderivative is, when one exists, how many there are, and how to pick one.', 'ما هي الدالة الأصلية، ومتى توجد، وكم عددها، وكيف نختار إحداها.') },
    { ids: ['p6', 'p7', 'p8'], title: L('B · Primitives usuelles', 'B · Standard antiderivatives', 'ب · الدوال الأصلية الاعتيادية'),
      note: L('Le tableau des dérivées lu à l’envers, avec l’intervalle de validité de chaque ligne.', 'The table of derivatives read backwards, with the interval where each line holds.', 'جدول المشتقات مقروءا بالعكس، مع مجال صلاحية كل سطر.') },
    { ids: ['p9', 'p10', 'p11'], title: L('C · Formes composées', 'C · Composite forms', 'ج · الأشكال المركبة'),
      note: L('Reconnaître $u$ et $u\'$ dans une expression, puis lire la colonne de droite.', 'Spotting $u$ and $u\'$ in an expression, then reading the right-hand column.', 'التعرف على $u$ و$u\'$ في تعبير، ثم قراءة العمود الأيمن.') },
    { ids: ['p12', 'p13'], title: L('D · Méthodes', 'D · Methods', 'د · الطرق'),
      note: L('Transformer une expression pour faire apparaître une forme connue, puis vérifier en dérivant.', 'Rewriting an expression to reveal a known form, then checking by differentiating.', 'تحويل تعبير لإظهار شكل معروف، ثم التحقق بالاشتقاق.') }
  ];

  // Course-specific UI strings (the shared strings live in ../suites/i18n.js).
  S.courseUi = {
    fr: { pageTitle: 'Les primitives', title: 'Les primitives', eyebrow: '2ᵉ Bac Sciences Maths · Analyse', allDone: 'Les 13 concepts sont maîtrisés. Les trois défis de synthèse t’attendent.', footer: 'Cours source : Primitives, le poster maître (2BAC SM), bleuupanda' },
    en: { pageTitle: 'Antiderivatives', title: 'Antiderivatives', eyebrow: '2nd year Bac Sciences Maths · Analysis', allDone: 'All 13 concepts mastered. The three synthesis challenges are waiting for you.', footer: 'Source course: Primitives, le poster maître (2BAC SM), bleuupanda' },
    ar: { pageTitle: 'الدوال الأصلية', title: 'الدوال الأصلية', eyebrow: 'الثانية باك علوم رياضية · التحليل', allDone: 'أتقنت المفاهيم الـ13. التحديات التركيبية الثلاثة في انتظارك.', footer: 'الدرس المصدر: Primitives, le poster maître (2BAC SM)، bleuupanda' }
  };

  // Points the poster leaves implicit. Shown on the overview page.
  S.sourceNotes = [
    L(R`§03 « Condition initiale » : l’existence et l’unicité de $F_0$ supposent que $f$ admet des primitives sur l’intervalle $I$ (par exemple $f$ continue sur $I$). L’unicité vient de ce que deux primitives sur un <em>intervalle</em> diffèrent d’une constante.`,
      R`§03 “Initial condition”: the existence and uniqueness of $F_0$ assume that $f$ has antiderivatives on the interval $I$ (for instance $f$ continuous on $I$). Uniqueness comes from the fact that two antiderivatives on an <em>interval</em> differ by a constant.`,
      R`§03 «الشرط البدئي»: وجود ووحدانية $F_0$ يفترضان أن $f$ تقبل دوالا أصلية على المجال $I$ (مثلا $f$ متصلة على $I$). والوحدانية تأتي من أن دالتين أصليتين على <em>مجال</em> تختلفان بثابتة.`),
    L(R`§04 et §08 : sur une réunion d’intervalles comme $\mathbb R^*=]-\infty,0[\cup]0,+\infty[$, la constante peut être différente sur chaque morceau (par exemple $\ln|x|+1$ sur $]-\infty,0[$ et $\ln|x|-3$ sur $]0,+\infty[$). C’est pourquoi on travaille toujours sur <strong>un</strong> intervalle.`,
      R`§04 and §08: on a union of intervals such as $\mathbb R^*=]-\infty,0[\cup]0,+\infty[$, the constant may differ on each piece (for example $\ln|x|+1$ on $]-\infty,0[$ and $\ln|x|-3$ on $]0,+\infty[$). That is why we always work on <strong>one</strong> interval.`,
      R`§04 و§08: على اتحاد مجالات مثل $\mathbb R^*=]-\infty,0[\cup]0,+\infty[$ يمكن أن تختلف الثابتة على كل جزء (مثلا $\ln|x|+1$ على $]-\infty,0[$ و$\ln|x|-3$ على $]0,+\infty[$). لهذا نشتغل دائما على مجال <strong>واحد</strong>.`),
    L(R`§02 : la notation $\int_a^x f(t)\,dt$ désigne ici la primitive de $f$ qui s’annule en $a$ ; le calcul intégral proprement dit est l’objet du chapitre suivant. Le module n’utilise que cette propriété et sa conséquence $\left(\int_a^{u(x)}f(t)\,dt\right)'=u'(x)\,f(u(x))$.`,
      R`§02: the notation $\int_a^x f(t)\,dt$ here means the antiderivative of $f$ that vanishes at $a$; integral calculus itself is the next chapter. The module only uses this property and its consequence $\left(\int_a^{u(x)}f(t)\,dt\right)'=u'(x)\,f(u(x))$.`,
      R`§02: الرمز $\int_a^x f(t)\,dt$ يعني هنا الدالة الأصلية لـ $f$ المنعدمة في $a$؛ أما حساب التكامل فهو موضوع الفصل الموالي. لا تستعمل الوحدة إلا هذه الخاصية ونتيجتها $\left(\int_a^{u(x)}f(t)\,dt\right)'=u'(x)\,f(u(x))$.`),
    L(R`Chaque primitive donnée dans le module (tableaux, exemples, exercices) a été vérifiée en la dérivant numériquement en de nombreux points de son intervalle (fichier <code>tools/math.js</code>).`,
      R`Every antiderivative given in the module (tables, examples, exercises) was checked by differentiating it numerically at many points of its interval (file <code>tools/math.js</code>).`,
      R`كل دالة أصلية واردة في الوحدة (الجداول، الأمثلة، التمارين) روقبت باشتقاقها عدديا في نقط عديدة من مجالها (الملف <code>tools/math.js</code>).`)
  ];

  // Misconception catalogue: every wrong answer option points to one of these tags.
  S.misconceptions = {
    'definition': L('Définition mal comprise ($f\'=F$ au lieu de $F\'=f$, dérivabilité oubliée)', 'Definition misunderstood ($f\'=F$ instead of $F\'=f$, differentiability forgotten)', 'سوء فهم التعريف ($f\'=F$ بدل $F\'=f$، نسيان قابلية الاشتقاق)'),
    'derive-vs-primitive': L('Dériver au lieu de primitiver (tableau lu dans le mauvais sens)', 'Differentiating instead of antidifferentiating (table read the wrong way)', 'الاشتقاق بدل البحث عن دالة أصلية (قراءة الجدول في الاتجاه الخاطئ)'),
    'existence': L('Existence mal comprise (continuité, condition suffisante / nécessaire)', 'Existence misunderstood (continuity, sufficient / necessary condition)', 'سوء فهم الوجود (الاتصال، شرط كاف / لازم)'),
    'missing-constant': L('Constante oubliée ou mal fixée ($+c$, primitive « unique »)', 'Constant forgotten or wrongly fixed ($+c$, “unique” antiderivative)', 'نسيان الثابتة أو تحديدها خطأ ($+c$، دالة أصلية «وحيدة»)'),
    'interval': L('Intervalle oublié ou mal choisi', 'Interval forgotten or wrongly chosen', 'نسيان المجال أو اختياره خطأ'),
    'product-rule': L('Règle « produit » ou « quotient » inventée pour les primitives', 'An invented “product” or “quotient” rule for antiderivatives', 'قاعدة «جداء» أو «خارج» مختلقة للدوال الأصلية'),
    'power-rule': L('Règle des puissances mal appliquée ($n+1$, cas $r=-1$)', 'Power rule misapplied ($n+1$, the case $r=-1$)', 'سوء تطبيق قاعدة القوى ($n+1$، حالة $r=-1$)'),
    'chain-factor': L('Facteur d’ajustement oublié ($\\frac1a$, $u\'$ absent)', 'Adjusting factor forgotten ($\\frac1a$, missing $u\'$)', 'نسيان معامل التعديل ($\\frac1a$، غياب $u\'$)'),
    'log-abs': L('$\\ln$ mal utilisé (valeur absolue, $\\ln$ quand $r\\neq-1$)', '$\\ln$ misused (absolute value, $\\ln$ when $r\\neq-1$)', 'سوء استعمال $\\ln$ (القيمة المطلقة، $\\ln$ عندما $r\\neq-1$)'),
    'trig-sign': L('Signe ou facteur trigonométrique erroné ($\\sin$, $\\cos$, $\\frac1a$)', 'Wrong trigonometric sign or factor ($\\sin$, $\\cos$, $\\frac1a$)', 'إشارة أو معامل مثلثي خاطئ ($\\sin$، $\\cos$، $\\frac1a$)'),
    'form-recognition': L('Forme mal reconnue ($u$ et $u\'$ mal identifiés)', 'Form not recognised ($u$ and $u\'$ misidentified)', 'سوء التعرف على الشكل (خطأ في تحديد $u$ و$u\'$)'),
    'linearization': L('Linéarisation ou décomposition erronée', 'Wrong linearisation or decomposition', 'إخطاط أو تفكيك خاطئ'),
    'algebra': L('Erreur de calcul', 'Calculation slip', 'خطأ في الحساب')
  };
})(window.SUITES);
