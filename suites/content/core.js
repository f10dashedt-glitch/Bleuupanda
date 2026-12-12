/* Les suites numériques: course structure, configuration and misconception catalogue.
   All learning content is pre-authored in suites/content/*.js. Nothing is generated at runtime.
   Math is LaTeX between $...$ (inline) or $$...$$ (display), rendered by KaTeX. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;

  // Thresholds are first-try accuracy needed to pass each stage (0..1). Change them here.
  S.config = {
    thresholds: { understand: 2 / 3, apply: 1, mastery: 1, challenge: 2 / 3 },
    points: { understand: 10, apply: 15, mastery: 20, challenge: 30, improvement: 5, stagePass: 20, conceptMastered: 50, cardGood: 2, cardHard: 1, recallGood: 3, recallHard: 1 },
    newCardsPerSession: 10,
    storageKey: 'bleuupanda.suites.v1'
  };

  // The 13 course sections follow the order of Suites_numeriques_Cours_bleupanda.pdf.
  // "ready: false" marks concepts whose lesson content has not been written yet: they stay locked.
  S.part1 = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'];
  S.part2 = ['c7', 'c8', 'c9', 'c10', 'c11', 'c12', 'c13'];
  S.outline = [
    { id: 'c1', ready: true, pdf: 1, title: { fr: 'Qu’est-ce qu’une suite ?', en: 'What is a sequence?', ar: 'ما هي المتتالية العددية؟' } },
    { id: 'c2', ready: true, pdf: 1, title: { fr: 'Forme explicite et récurrence', en: 'Explicit and recursive definitions', ar: 'الصيغة الصريحة والعلاقة الترجعية' } },
    { id: 'c3', ready: true, pdf: 2, title: { fr: 'Sens de variation', en: 'Monotonicity', ar: 'منحى تغير متتالية' } },
    { id: 'c4', ready: true, pdf: 3, title: { fr: 'Majorée, minorée, bornée', en: 'Bounded sequences', ar: 'متتالية مكبورة، مصغورة، محدودة' } },
    { id: 'c5', ready: true, pdf: 4, title: { fr: 'Suites arithmétiques et géométriques', en: 'Arithmetic and geometric sequences', ar: 'المتتاليات الحسابية والهندسية' } },
    { id: 'c6', ready: true, pdf: 5, title: { fr: R`Suite auxiliaire : $u_{n+1}=au_n+b$`, en: R`Auxiliary sequence: $u_{n+1}=au_n+b$`, ar: R`المتتالية المساعدة: $u_{n+1}=au_n+b$` } },
    { id: 'c7', ready: true, pdf: 6, title: { fr: 'Limite d’une suite', en: 'Limit of a sequence', ar: 'نهاية متتالية' } },
    { id: 'c8', ready: true, pdf: 7, title: { fr: 'Limites usuelles et opérations', en: 'Standard limits and limit laws', ar: 'النهايات الاعتيادية والعمليات عليها' } },
    { id: 'c9', ready: true, pdf: 9, title: { fr: 'Comparaison et gendarmes', en: 'Comparison and squeeze theorems', ar: 'المقارنة ومبرهنة التأطير' } },
    { id: 'c10', ready: true, pdf: 10, title: { fr: 'Convergence monotone', en: 'Monotone convergence', ar: 'تقارب المتتاليات الرتيبة' } },
    { id: 'c11', ready: true, pdf: 11, title: { fr: 'Suites adjacentes', en: 'Adjacent sequences', ar: 'المتتاليات المتحاذية' } },
    { id: 'c12', ready: true, pdf: 12, title: { fr: R`Étudier $u_{n+1}=f(u_n)$`, en: R`Studying $u_{n+1}=f(u_n)$`, ar: R`دراسة $u_{n+1}=f(u_n)$` } },
    { id: 'c13', ready: true, pdf: 13, title: { fr: 'Reconnaître la structure', en: 'Recognising the structure', ar: 'التعرف على البنية' } }
  ];

  // Points in the source PDF that were unclear or incomplete. Shown on the overview page.
  S.sourceNotes = [
    { fr: R`Section 4 du PDF : le comportement de $u_n=u_0q^n$ n’est donné que pour $u_0>0$. Le module en déduit le cas $u_0<0$ (même comportement, signe opposé), en le signalant comme une conséquence de $u_n=u_0q^n$.`,
      en: R`PDF section 4 only gives the behaviour of $u_n=u_0q^n$ for $u_0>0$. The module derives the $u_0<0$ case (same behaviour, opposite sign) and labels it as a consequence of $u_n=u_0q^n$.`,
      ar: R`في الفقرة 4 من الملف، سلوك $u_n=u_0q^n$ مذكور فقط في حالة $u_0>0$. الوحدة تستنتج حالة $u_0<0$ (نفس السلوك بإشارة معاكسة) وتشير إلى أنها نتيجة مباشرة لـ $u_n=u_0q^n$.` },
    { fr: R`Section 3 du PDF : « croissante $\Rightarrow$ minorée par son premier terme » n’y figure pas. Le module l’utilise avec sa preuve en une ligne.`,
      en: R`PDF section 3 does not state “increasing $\Rightarrow$ bounded below by its first term”. The module uses it with its one-line proof.`,
      ar: R`الفقرة 3 من الملف لا تذكر أن «كل متتالية تزايدية مصغورة بحدها الأول». الوحدة تستعمل هذه الخاصية مع برهانها في سطر واحد.` },
    { fr: R`Section 6 du PDF : la limite est définie par « les termes se rapprochent autant qu’on veut de $\ell$ ». Le module précise cette idée par la définition avec intervalles ouverts (ou $\varepsilon$), qui est celle du programme marocain.`,
      en: R`PDF section 6 defines the limit as “the terms get as close as you like to $\ell$”. The module makes this precise with the open-interval (or $\varepsilon$) definition used in the Moroccan syllabus.`,
      ar: R`الفقرة 6 من الملف تعرف النهاية بأن «الحدود تقترب من $\ell$ كما نشاء». الوحدة تدقق هذه الفكرة بالتعريف بواسطة المجالات المفتوحة (أو $\varepsilon$) المعتمد في المقرر المغربي.` },
    { fr: R`Le passage à la limite dans une inégalité ($u_n\le v_n\Rightarrow\ell\le\ell'$, une inégalité stricte devenant large) n’est pas énoncé dans le PDF. Le module l’utilise en sections 9 et 10 avec un contre-exemple.`,
      en: R`Taking limits in an inequality ($u_n\le v_n\Rightarrow\ell\le\ell'$, a strict inequality becoming non-strict) is not stated in the PDF. The module uses it in sections 9 and 10, with a counterexample.`,
      ar: R`المرور إلى النهاية في متفاوتة ($u_n\le v_n\Rightarrow\ell\le\ell'$، والمتفاوتة القطعية تصبح واسعة) غير مذكور في الملف. الوحدة تستعمله في الفقرتين 9 و10 مع مثال مضاد.` },
    { fr: R`Section 10 du PDF : « croissante non majorée $\Rightarrow$ $+\infty$ » et « croissante de limite $\ell$ $\Rightarrow$ $u_n\le\ell$ » n’y figurent pas. Le module les ajoute, avec leur justification.`,
      en: R`PDF section 10 does not state “increasing and not bounded above $\Rightarrow$ $+\infty$” or “increasing with limit $\ell$ $\Rightarrow$ $u_n\le\ell$”. The module adds both, with their justification.`,
      ar: R`الفقرة 10 من الملف لا تذكر أن «كل متتالية تزايدية وغير مكبورة تؤول إلى $+\infty$» ولا أن «المتتالية التزايدية ذات النهاية $\ell$ تحقق $u_n\le\ell$». الوحدة تضيفهما مع تعليلهما.` }
  ];

  // Misconception catalogue: every wrong answer option points to one of these tags.
  S.misconceptions = {
    'rank-position': { fr: 'Confondre rang et position du terme', en: 'Confusing a term’s rank with its position', ar: 'الخلط بين رتبة الحد وموقعه' },
    'domain': { fr: 'Ignorer l’ensemble de définition des indices', en: 'Ignoring where the index is defined', ar: 'إهمال مجموعة تعريف المؤشرات' },
    'sequence-vs-term': { fr: 'Confondre la suite $(u_n)$ et le terme $u_n$', en: 'Confusing the sequence $(u_n)$ with the term $u_n$', ar: 'الخلط بين المتتالية $(u_n)$ والحد $u_n$' },
    'sign-power': { fr: 'Erreur de signe avec $(-1)^n$ ou une puissance', en: 'Sign error with $(-1)^n$ or a power', ar: 'خطأ في الإشارة مع $(-1)^n$ أو مع قوة' },
    'index-shift': { fr: 'Décalage d’indice (un terme trop tôt ou trop tard)', en: 'Index shift (one term too early or too late)', ar: 'إزاحة في المؤشر (حد قبل أو بعد المطلوب)' },
    'count-terms': { fr: 'Oublier qu’il y a $n-p+1$ termes de $u_p$ à $u_n$', en: 'Forgetting there are $n-p+1$ terms from $u_p$ to $u_n$', ar: 'نسيان أن عدد الحدود من $u_p$ إلى $u_n$ هو $n-p+1$' },
    'f-of-index': { fr: 'Appliquer $f$ à l’indice au lieu du terme précédent', en: 'Applying $f$ to the index instead of the previous term', ar: 'تطبيق $f$ على المؤشر بدل الحد السابق' },
    'initial-term': { fr: 'Oublier le rôle du terme initial', en: 'Forgetting the role of the initial term', ar: 'إهمال دور الحد الأول' },
    'few-terms': { fr: 'Conclure à partir de quelques termes', en: 'Drawing a conclusion from a few terms', ar: 'الاستنتاج انطلاقا من بعض الحدود فقط' },
    'ratio-sign': { fr: 'Comparer $u_{n+1}/u_n$ à 1 sans connaître le signe de $u_n$', en: 'Comparing $u_{n+1}/u_n$ with 1 without knowing the sign of $u_n$', ar: 'مقارنة $u_{n+1}/u_n$ مع 1 دون معرفة إشارة $u_n$' },
    'algebra': { fr: 'Erreur de calcul algébrique', en: 'Algebra slip', ar: 'خطأ في الحساب الجبري' },
    'bound-depends-n': { fr: 'Un « majorant » qui dépend de $n$', en: 'A “bound” that depends on $n$', ar: '«مكبور» يتعلق بـ $n$' },
    'bounded-convergent': { fr: '« Bornée donc convergente »', en: '“Bounded, so convergent”', ar: '«محدودة إذن متقاربة»' },
    'induction-logic': { fr: 'Raisonnement par récurrence mal construit', en: 'Badly built proof by induction', ar: 'استدلال بالترجع غير سليم' },
    'monotone-bound': { fr: 'Confondre monotone et bornée', en: 'Confusing monotone with bounded', ar: 'الخلط بين الرتابة والمحدودية' },
    'negative-ratio': { fr: 'Confondre raison négative et décroissance', en: 'Confusing a negative ratio with decreasing', ar: 'الخلط بين أساس سالب والتناقص' },
    'geometric-test': { fr: 'Reconnaître une suite géométrique sur quelques termes', en: 'Recognising a geometric sequence from a few terms', ar: 'التعرف على متتالية هندسية من بعض الحدود فقط' },
    'sum-formula': { fr: 'Mauvaise formule de somme', en: 'Wrong sum formula', ar: 'صيغة مجموع خاطئة' },
    'fixed-point-limit': { fr: 'Prendre le point fixe pour une limite démontrée', en: 'Treating the fixed point as a proven limit', ar: 'اعتبار النقطة الصامدة نهاية مبرهنة' },
    'aux-initial': { fr: 'Utiliser $u_0$ au lieu de $u_0-\\ell$', en: 'Using $u_0$ instead of $u_0-\\ell$', ar: 'استعمال $u_0$ بدل $u_0-\\ell$' },
    'a-equals-1': { fr: 'Appliquer la méthode du point fixe quand $a=1$', en: 'Using the fixed-point method when $a=1$', ar: 'تطبيق طريقة النقطة الصامدة عندما $a=1$' },
    'variation-q': { fr: 'Sens de variation d’une suite géométrique sans regarder $u_0$', en: 'Monotonicity of a geometric sequence without looking at $u_0$', ar: 'منحى تغير متتالية هندسية دون النظر إلى $u_0$' },
    'infinite-limit': { fr: 'Confondre « tend vers $+\\infty$ » et « converge »', en: 'Confusing “tends to $+\\infty$” with “converges”', ar: 'الخلط بين «تؤول إلى $+\\infty$» و«متقاربة»' },
    'limit-reached': { fr: 'Croire que la suite doit atteindre sa limite', en: 'Thinking the sequence must reach its limit', ar: 'الاعتقاد بأن المتتالية يجب أن تبلغ نهايتها' },
    'limit-bound': { fr: 'Confondre limite et borne', en: 'Confusing a limit with a bound', ar: 'الخلط بين النهاية والحد' },
    'limit-quantifiers': { fr: 'Mauvais ordre des quantificateurs dans la définition de la limite', en: 'Wrong order of quantifiers in the definition of a limit', ar: 'ترتيب خاطئ للمكممات في تعريف النهاية' },
    'indeterminate': { fr: 'Mal identifier une forme indéterminée', en: 'Misidentifying an indeterminate form', ar: 'خطأ في التعرف على شكل غير محدد' },
    'compared-growth': { fr: 'Mauvaise hiérarchie des croissances comparées', en: 'Wrong ranking in compared growth', ar: 'ترتيب خاطئ في التزايد المقارن' },
    'limit-laws': { fr: 'Opération sur les limites mal appliquée', en: 'Misapplied limit law', ar: 'تطبيق خاطئ لعملية على النهايات' },
    'power-limit': { fr: 'Limite de $q^n$ mal connue', en: 'Getting the limit of $q^n$ wrong', ar: 'خطأ في نهاية $q^n$' },
    'comparison-direction': { fr: 'Utiliser une comparaison dans le mauvais sens', en: 'Using a comparison the wrong way round', ar: 'استعمال المقارنة في الاتجاه الخاطئ' },
    'squeeze-limits': { fr: 'Gendarmes sans limite commune', en: 'Squeezing between different limits', ar: 'تأطير بين نهايتين مختلفتين' },
    'sum-of-zeros': { fr: '« Une somme de termes qui tendent vers $0$ tend vers $0$ » (nombre de termes variable)', en: '“A sum of terms tending to $0$ tends to $0$” (with a growing number of terms)', ar: '«مجموع حدود تؤول إلى $0$ يؤول إلى $0$» (مع عدد متغير من الحدود)' },
    'strict-limit': { fr: 'Garder une inégalité stricte en passant à la limite', en: 'Keeping a strict inequality when taking limits', ar: 'الإبقاء على متفاوتة قطعية عند المرور إلى النهاية' },
    'bound-is-limit': { fr: 'Prendre un majorant (ou minorant) pour la limite', en: 'Taking a bound for the limit', ar: 'اعتبار المكبور (أو المصغور) هو النهاية' },
    'theorem-hypotheses': { fr: 'Hypothèses d’un théorème oubliées ou inversées', en: 'Missing or swapped theorem hypotheses', ar: 'شروط مبرهنة منسية أو معكوسة' },
    'fixed-point-choice': { fr: 'Garder un point fixe hors de l’intervalle des termes', en: 'Keeping a fixed point outside the terms’ interval', ar: 'الإبقاء على نقطة صامدة خارج مجال الحدود' },
    'adjacent-conditions': { fr: 'Conditions des suites adjacentes incomplètes', en: 'Incomplete conditions for adjacent sequences', ar: 'شروط المتتاليات المتحاذية غير مكتملة' },
    'adjacent-order': { fr: 'Placer la limite du mauvais côté de $u_n$ ou $v_n$', en: 'Putting the limit on the wrong side of $u_n$ or $v_n$', ar: 'وضع النهاية في الجهة الخاطئة من $u_n$ أو $v_n$' },
    'stable-interval': { fr: 'Mal comprendre le rôle de l’intervalle stable', en: 'Misunderstanding what a stable interval gives', ar: 'سوء فهم دور المجال المستقر' }
  };
})(window.SUITES);
