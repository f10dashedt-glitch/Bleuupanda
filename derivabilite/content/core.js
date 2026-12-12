/* La dérivabilité (2BAC Sciences Maths): course structure, prerequisites, configuration, misconceptions.
   Runs on the shared engine in ../suites/app.js. Every concept, question and card is pre-authored.
   Sources: AlloSchool, Mr Cheddadi, Séances 3-1-1, 3-2-1, 3-3-1 and 3-4 (Dérivation et étude des fonctions). */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });

  S.config = {
    courseId: 'derivabilite',
    thresholds: { understand: 2 / 3, apply: 1, mastery: 1, challenge: 2 / 3 },
    points: { understand: 10, apply: 15, mastery: 20, challenge: 30, improvement: 5, stagePass: 20, conceptMastered: 50, cardGood: 2, cardHard: 1, recallGood: 3, recallHard: 1 },
    newCardsPerSession: 10,
    storageKey: 'bleuupanda.derivabilite.v1'
  };

  // Prerequisites follow the logic of the course, not only its page order:
  // computing derivatives (d5) only needs the definition (d1); Rolle (d9) needs continuity and derivability (d4, d5);
  // symmetry and periodicity (d12) only need derivatives; primitives (d14) need the full derivative table (d8).
  S.outline = [
    { id: 'd1', ready: true, pdf: '1-1', requires: [], title: L('Nombre dérivé en un point', 'Derivative at a point', 'العدد المشتق في نقطة') },
    { id: 'd2', ready: true, pdf: '1-1', requires: ['d1'], title: L('Tangente et approximation affine', 'Tangent line and affine approximation', 'المماس والتقريب التآلفي') },
    { id: 'd3', ready: true, pdf: '1-2', requires: ['d1'], title: L('Dérivabilité à droite et à gauche', 'Right and left derivatives', 'قابلية الاشتقاق على اليمين وعلى اليسار') },
    { id: 'd4', ready: true, pdf: '2-1', requires: ['d3'], title: L('Dérivabilité et continuité', 'Differentiability and continuity', 'قابلية الاشتقاق والاتصال') },
    { id: 'd5', ready: true, pdf: '1-3, 1-4', requires: ['d1'], title: L('Fonction dérivée et opérations', 'The derivative function and operations', 'الدالة المشتقة والعمليات') },
    { id: 'd6', ready: true, pdf: '2-2', requires: ['d5'], title: L('Dérivée d’une fonction composée', 'Derivative of a composite function', 'مشتقة دالة مركبة') },
    { id: 'd7', ready: true, pdf: '2-3', requires: ['d6'], title: L('Dérivée de la fonction réciproque', 'Derivative of the inverse function', 'مشتقة الدالة العكسية') },
    { id: 'd8', ready: true, pdf: '2-4, 2-5', requires: ['d7'], title: L('Arctan, racines $n$-ièmes et puissances rationnelles', 'Arctan, n-th roots and rational powers', 'Arctan والجذور من الرتبة $n$ والقوى الجذرية') },
    { id: 'd9', ready: true, pdf: '4-1', requires: ['d4', 'd5'], title: L('Théorème de Rolle', 'Rolle’s theorem', 'مبرهنة رول') },
    { id: 'd10', ready: true, pdf: '4-2, 4-3', requires: ['d9'], title: L('Accroissements finis : égalité et inégalité', 'Mean value theorem and inequality', 'مبرهنة التزايدات المنتهية ومتفاوتتها') },
    { id: 'd11', ready: true, pdf: '6-1', requires: ['d10'], title: L('Monotonie et signe de la dérivée', 'Monotonicity and the sign of the derivative', 'الرتابة وإشارة المشتقة') },
    { id: 'd12', ready: true, pdf: '6-2, 6-3', requires: ['d5'], title: L('Symétries et périodicité', 'Symmetry and periodicity', 'التماثل والدورية') },
    { id: 'd13', ready: true, pdf: '6-4, 6-5', requires: ['d11'], title: L('Concavité, inflexion et branches infinies', 'Concavity, inflection and infinite branches', 'التقعر ونقط الانعطاف والفروع اللانهائية') },
    { id: 'd14', ready: true, pdf: '7-1 à 7-4', requires: ['d8'], title: L('Fonctions primitives', 'Antiderivatives', 'الدوال الأصلية') }
  ];

  S.parts = [
    { ids: ['d1', 'd2', 'd3', 'd4'], title: L('A · Le nombre dérivé', 'A · The derivative at a point', 'أ · العدد المشتق'), note: L('Une limite de taux d’accroissement, sa lecture géométrique (la tangente) et ses deux côtés.', 'A limit of rates of change, its geometric meaning (the tangent) and its two sides.', 'نهاية معدل التغير، وقراءتها الهندسية (المماس)، وجهتاها.') },
    { ids: ['d5', 'd6', 'd7', 'd8'], title: L('B · Calcul des dérivées', 'B · Computing derivatives', 'ب · حساب المشتقات'), note: L('Les règles de calcul, puis les trois outils nouveaux : composée, réciproque, Arctan et racines.', 'The rules, then three new tools: composition, inverse, Arctan and roots.', 'قواعد الحساب، ثم الأدوات الجديدة: المركب، العكسية، Arctan والجذور.') },
    { ids: ['d9', 'd10'], title: L('C · Rolle et accroissements finis', 'C · Rolle and the mean value theorems', 'ج · رول والتزايدات المنتهية'), note: L('Ce que la dérivée dit d’une fonction entre deux points : existence d’un $c$, encadrements.', 'What the derivative says about a function between two points: existence of a $c$, bounds.', 'ما تقوله المشتقة عن دالة بين نقطتين: وجود $c$، والتأطيرات.') },
    { ids: ['d11', 'd12', 'd13'], title: L('D · Étude des fonctions', 'D · Studying a function', 'د · دراسة الدوال'), note: L('Variations, symétries, période, concavité et comportement à l’infini : de quoi tracer une courbe.', 'Variations, symmetry, period, concavity and behaviour at infinity: everything needed to draw a curve.', 'التغيرات، التماثل، الدور، التقعر والسلوك في اللانهاية: كل ما يلزم لرسم منحنى.') },
    { ids: ['d14'], title: L('E · Primitives', 'E · Antiderivatives', 'هـ · الدوال الأصلية'), note: L('Remonter d’une dérivée à la fonction : la lecture inverse du tableau des dérivées.', 'Going back from a derivative to the function: the derivative table read backwards.', 'الرجوع من المشتقة إلى الدالة: قراءة جدول المشتقات في الاتجاه المعاكس.') }
  ];

  // Course-specific UI strings (the shared strings live in ../suites/i18n.js).
  S.courseUi = {
    fr: { pageTitle: 'La dérivabilité', title: 'La dérivabilité', allDone: 'Les 14 concepts sont maîtrisés. Les trois défis intégrés sont ouverts.', footer: 'Cours source : Dérivation et étude des fonctions, séances 3-1 à 3-4 (AlloSchool)' },
    en: { pageTitle: 'Differentiability', title: 'Differentiability', allDone: 'All 14 concepts mastered. The three integrated challenges are open.', footer: 'Source course: Dérivation et étude des fonctions, sessions 3-1 to 3-4 (AlloSchool)' },
    ar: { pageTitle: 'قابلية الاشتقاق', title: 'قابلية الاشتقاق', allDone: 'أتقنت المفاهيم الـ14. التحديات الشاملة الثلاثة مفتوحة.', footer: 'الدرس المصدر: الاشتقاق ودراسة الدوال، الحصص 3-1 إلى 3-4 (AlloSchool)' }
  };

  // Points in the source files that are missing, mistyped or implicit. Shown on the overview page.
  S.sourceNotes = [
    L(R`Les fichiers couvrent les sections I, II, IV, VI, VII et IX. Les sections III, V et VIII n’y figurent pas : le module n’invente pas leur contenu. Les notions de limites, de continuité, de bijection, d’$\arctan$ et de racine $n$-ième viennent du cours « La continuité ». Le logarithme et l’exponentielle ne sont pas encore connus : aucun exercice ne les utilise.`,
      R`The files cover sections I, II, IV, VI, VII and IX. Sections III, V and VIII are not included, so the module does not invent them. Limits, continuity, bijections, $\arctan$ and n-th roots come from the “La continuité” course. Logarithms and exponentials are not known yet: no exercise uses them.`,
      R`الملفات تغطي الفقرات I وII وIV وVI وVII وIX. الفقرات III وV وVIII غير موجودة، لذلك لا تخترع الوحدة محتواها. النهايات والاتصال والتقابل و$\arctan$ والجذر من الرتبة $n$ مأخوذة من درس «الاتصال». اللوغاريتم والأسية غير معروفين بعد: لا يستعملهما أي تمرين.`),
    L(R`Tableau des primitives (séance 3-3-1) : les lignes $x\mapsto x^r$ et $u'u^r$ portent « $r\in\mathbb{Q}^*-\{1\}$ ». La valeur à exclure est $r=-1$ (on divise par $r+1$) ; le module utilise $r\in\mathbb{Q}-\{-1\}$.`,
      R`Antiderivative table (session 3-3-1): the rows $x\mapsto x^r$ and $u'u^r$ say “$r\in\mathbb{Q}^*-\{1\}$”. The value to exclude is $r=-1$ (we divide by $r+1$); the module uses $r\in\mathbb{Q}-\{-1\}$.`,
      R`جدول الدوال الأصلية (الحصة 3-3-1): السطران $x\mapsto x^r$ و$u'u^r$ يذكران «$r\in\mathbb{Q}^*-\{1\}$». القيمة التي يجب استثناؤها هي $r=-1$ (لأننا نقسم على $r+1$)؛ تستعمل الوحدة $r\in\mathbb{Q}-\{-1\}$.`),
    L(R`Corollaire de l’inégalité des accroissements finis (séance 3-2-1) : « $k\in\mathbb{R}^*$ » doit se lire $k>0$, puisque $k$ majore $|f'(x)|\ge0$. Définition 3 (séance 3-1-1) : « on dit que est dérivable à gauche » ; il manque $f$.`,
      R`Corollary of the mean value inequality (session 3-2-1): “$k\in\mathbb{R}^*$” should read $k>0$, since $k$ bounds $|f'(x)|\ge0$. Definition 3 (session 3-1-1): “on dit que est dérivable à gauche” is missing $f$.`,
      R`نتيجة متفاوتة التزايدات المنتهية (الحصة 3-2-1): «$k\in\mathbb{R}^*$» يجب أن تقرأ $k>0$، لأن $k$ يكبر $|f'(x)|\ge0$. التعريف 3 (الحصة 3-1-1): في «on dit que est dérivable à gauche» ينقص $f$.`),
    L(R`Pour le problème de synthèse (défis 1 et 2), le module ajoute les étapes intermédiaires nécessaires (récurrence $u_n\in I$, point fixe $\frac{\sqrt3}{3}$) ; elles ne contiennent aucun résultat hors programme.`,
      R`For the synthesis problem (challenges 1 and 2), the module adds the intermediate steps it needs (induction $u_n\in I$, fixed point $\frac{\sqrt3}{3}$); they use nothing outside the syllabus.`,
      R`في المسألة التركيبية (التحديان 1 و2) تضيف الوحدة الخطوات الوسيطة اللازمة (الترجع $u_n\in I$، النقطة الصامدة $\frac{\sqrt3}{3}$)؛ ولا تستعمل أي نتيجة خارج المقرر.`)
  ];

  // Misconception catalogue: every wrong answer option points to one of these tags.
  S.misconceptions = {
    'rate-vs-value': L('Confondre le nombre dérivé avec la valeur $f(x_0)$ ou avec le taux sans limite', 'Confusing the derivative with the value $f(x_0)$ or with a rate without a limit', 'الخلط بين العدد المشتق والقيمة $f(x_0)$ أو معدل التغير دون نهاية'),
    'limit-calc': L('Limite du taux d’accroissement mal calculée (forme $\\frac00$ mal levée)', 'Limit of the rate of change miscomputed (badly resolved $\\frac00$ form)', 'حساب خاطئ لنهاية معدل التغير (شكل $\\frac00$ غير مرفوع بشكل صحيح)'),
    'tangent-formula': L('Équation de la tangente mal écrite', 'Tangent line equation written wrongly', 'كتابة خاطئة لمعادلة المماس'),
    'one-side-enough': L('Croire qu’un seul côté suffit, ou oublier de comparer les deux nombres dérivés', 'Thinking one side is enough, or forgetting to compare both one-sided derivatives', 'الاعتقاد بأن جهة واحدة تكفي أو نسيان مقارنة العددين المشتقين'),
    'piecewise-formula': L('Utiliser la mauvaise formule d’une fonction définie par morceaux', 'Using the wrong formula of a piecewise function', 'استعمال الصيغة الخاطئة لدالة معرفة بأجزاء'),
    'continuity-derivability': L('Confondre continuité et dérivabilité (« continue donc dérivable »)', 'Confusing continuity and differentiability (“continuous so differentiable”)', 'الخلط بين الاتصال وقابلية الاشتقاق («متصلة إذن قابلة للاشتقاق»)'),
    'derivative-table': L('Dérivée usuelle ou domaine de dérivabilité mal retenus', 'Standard derivative or domain of differentiability misremembered', 'خطأ في مشتقة اعتيادية أو في مجال قابلية الاشتقاق'),
    'product-quotient': L('Règle du produit ou du quotient mal appliquée', 'Product or quotient rule misapplied', 'تطبيق خاطئ لقاعدة الجداء أو الخارج'),
    'chain-rule': L('Composée : dérivée intérieure oubliée ou mal placée', 'Composition: inner derivative forgotten or misplaced', 'المركب: نسيان المشتقة الداخلية أو وضعها في غير مكانها'),
    'inverse-derivative': L(R`Dérivée de $f^{-1}$ : mauvais point d’évaluation ou condition $f'\neq0$ oubliée`, R`Derivative of $f^{-1}$: wrong evaluation point or forgetting $f'\neq0$`, R`مشتقة $f^{-1}$: نقطة حساب خاطئة أو نسيان الشرط $f'\neq0$`),
    'root-power': L('Racine $n$-ième ou puissance rationnelle mal dérivée (ou dérivée en $0$)', 'n-th root or rational power differentiated wrongly (or at $0$)', 'اشتقاق خاطئ لجذر من الرتبة $n$ أو لقوة جذرية (أو في $0$)'),
    'arctan-derivative': L('Dérivée d’$\\arctan$ ou d’$\\arctan u$ mal écrite', 'Derivative of $\\arctan$ or $\\arctan u$ written wrongly', 'كتابة خاطئة لمشتقة $\\arctan$ أو $\\arctan u$'),
    'theorem-hypotheses': L('Hypothèse d’un théorème oubliée (continuité sur le segment, dérivabilité sur l’ouvert, $f(a)=f(b)$…)', 'A theorem’s hypothesis forgotten (continuity on the closed interval, differentiability on the open one, $f(a)=f(b)$…)', 'نسيان فرضية من فرضيات مبرهنة (الاتصال على القطعة، الاشتقاق على المجال المفتوح، $f(a)=f(b)$…)'),
    'theorem-conclusion': L('Conclusion d’un théorème déformée (unicité de $c$, $c$ aux bornes, valeur de $c$ connue…)', 'A theorem’s conclusion distorted (uniqueness of $c$, $c$ at an endpoint, known value of $c$…)', 'تحريف خلاصة مبرهنة (وحدانية $c$، $c$ عند الطرف، قيمة $c$ معروفة…)'),
    'inequality-direction': L('Encadrement mal orienté ou mal multiplié par $b-a$', 'Bounds in the wrong direction or wrongly multiplied by $b-a$', 'تأطير في اتجاه خاطئ أو ضرب خاطئ في $b-a$'),
    'sign-monotonicity': L('Lien signe de $f\'$ / sens de variation mal appliqué (hors d’un intervalle, stricte ou non)', 'Sign of $f\'$ and monotonicity misapplied (outside an interval, strict or not)', 'تطبيق خاطئ للعلاقة بين إشارة $f\'$ والرتابة (خارج مجال، قطعا أم لا)'),
    'symmetry-condition': L('Condition d’axe ou de centre de symétrie mal écrite', 'Axis or centre of symmetry condition written wrongly', 'كتابة خاطئة لشرط محور أو مركز التماثل'),
    'period': L('Période mal identifiée (plus petite période, ou égalité vraie pour un seul $x$)', 'Period misidentified (smallest period, or equality true for a single $x$)', 'خطأ في تحديد الدور (أصغر دور، أو متساوية صحيحة من أجل $x$ واحد)'),
    'inflection': L(R`Croire que $f''(x_0)=0$ suffit pour un point d’inflexion, ou confondre convexe et concave`, R`Thinking $f''(x_0)=0$ is enough for an inflection point, or mixing up convex and concave`, R`الاعتقاد بأن $f''(x_0)=0$ يكفي لنقطة انعطاف، أو الخلط بين محدب ومقعر`),
    'asymptote': L('Branche infinie mal classée (asymptote oblique conclue trop tôt, direction parabolique…)', 'Infinite branch misclassified (oblique asymptote concluded too early, parabolic direction…)', 'تصنيف خاطئ لفرع لانهائي (استنتاج مقارب مائل قبل الأوان، اتجاه شلجمي…)'),
    'primitive-constant': L('Primitive : constante oubliée, condition initiale mal utilisée ou intervalle ignoré', 'Antiderivative: constant forgotten, initial condition misused or interval ignored', 'الدالة الأصلية: نسيان الثابتة، سوء استعمال الشرط البدئي أو تجاهل المجال'),
    'primitive-formula': L('Primitive usuelle mal retenue (facteur $\\frac1a$, exposant, signe…)', 'Standard antiderivative misremembered (factor $\\frac1a$, exponent, sign…)', 'دالة أصلية اعتيادية خاطئة (العامل $\\frac1a$، الأس، الإشارة…)'),
    'algebra': L('Erreur de calcul algébrique', 'Algebra slip', 'خطأ في الحساب الجبري'),
    'proof-logic': L('Raisonnement logique incomplet ou circulaire', 'Incomplete or circular logical reasoning', 'استدلال منطقي ناقص أو دائري')
  };
})(window.SUITES);
