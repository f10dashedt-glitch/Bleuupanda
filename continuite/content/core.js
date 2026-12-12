/* La continuité (2BAC Sciences Maths): course structure, prerequisites, configuration, misconceptions.
   Runs on the shared engine in ../suites/app.js. Every concept, question and card is pre-authored.
   Sources: AlloSchool, Mr Cheddadi, Séances 1-1-1, 1-2-1, 1-3-1 and 1-4 (Limites et continuité). */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });

  S.config = {
    courseId: 'continuite',
    thresholds: { understand: 2 / 3, apply: 1, mastery: 1, challenge: 2 / 3 },
    points: { understand: 10, apply: 15, mastery: 20, challenge: 30, improvement: 5, stagePass: 20, conceptMastered: 50, cardGood: 2, cardHard: 1, recallGood: 3, recallHard: 1 },
    newCardsPerSession: 10,
    storageKey: 'bleuupanda.continuite.v1'
  };

  // Prerequisites follow the logic of the course, not only its page order:
  // extension by continuity (k5) needs continuity at a point, not one-sided continuity;
  // the inverse-function theorem (k11) needs images of monotone functions (k9), not the IVT (k10);
  // Arctan (k12) and n-th roots (k13) are two applications of k11 and can be studied in either order.
  S.outline = [
    { id: 'k1', ready: true, pdf: '1-1', requires: [], title: L(R`Limite en un point : la définition $\varepsilon$–$\alpha$`, R`Limit at a point: the $\varepsilon$–$\alpha$ definition`, R`النهاية في نقطة: التعريف بـ $\varepsilon$ و$\alpha$`) },
    { id: 'k2', ready: true, pdf: '1-3, 1-4', requires: ['k1'], title: L('Limites usuelles et opérations', 'Standard limits and limit laws', 'النهايات الاعتيادية والعمليات عليها') },
    { id: 'k3', ready: true, pdf: '3-1', requires: ['k2'], title: L('Continuité en un point', 'Continuity at a point', 'الاتصال في نقطة') },
    { id: 'k4', ready: true, pdf: '3-2', requires: ['k3'], title: L('Continuité à droite et à gauche', 'Right and left continuity', 'الاتصال على اليمين وعلى اليسار') },
    { id: 'k5', ready: true, pdf: '3-3', requires: ['k3'], title: L('Prolongement par continuité', 'Extension by continuity', 'التمديد بالاتصال') },
    { id: 'k6', ready: true, pdf: '3-4, 3-5', requires: ['k4'], title: L('Continuité sur un intervalle et opérations', 'Continuity on an interval and operations', 'الاتصال على مجال والعمليات') },
    { id: 'k7', ready: true, pdf: '3-6, 3-7', requires: ['k5', 'k6'], title: L('Composée : continuité et limites', 'Composition: continuity and limits', 'المركب: الاتصال والنهايات') },
    { id: 'k8', ready: true, pdf: '4-1', requires: ['k7'], title: L('Image d’un segment, image d’un intervalle', 'Image of a segment, image of an interval', 'صورة قطعة وصورة مجال') },
    { id: 'k9', ready: true, pdf: '4-2', requires: ['k8'], title: L('Image par une fonction strictement monotone', 'Image under a strictly monotone function', 'الصورة بدالة رتيبة قطعا') },
    { id: 'k10', ready: true, pdf: '4-3, 4-4', requires: ['k9'], title: L('Valeurs intermédiaires et dichotomie', 'Intermediate values and bisection', 'القيم الوسيطية وطريقة التفرع الثنائي') },
    { id: 'k11', ready: true, pdf: '6-1, 6-2', requires: ['k9'], title: L('Fonction réciproque', 'Inverse function', 'الدالة العكسية') },
    { id: 'k12', ready: true, pdf: '7-1', requires: ['k11'], title: L('La fonction Arctan', 'The Arctan function', 'الدالة Arctan') },
    { id: 'k13', ready: true, pdf: '7-2, 7-3', requires: ['k11'], title: L('Racine $n$-ième et puissances rationnelles', 'n-th roots and rational powers', 'الجذر من الرتبة $n$ والقوى الجذرية') }
  ];

  S.parts = [
    { ids: ['k1', 'k2'], title: L('A · Limites en un point', 'A · Limits at a point', 'أ · النهايات في نقطة'), note: L('Le langage $\\varepsilon$–$\\alpha$ et les outils de calcul utilisés partout ensuite.', 'The $\\varepsilon$–$\\alpha$ language and the computing tools used everywhere afterwards.', 'لغة $\\varepsilon$–$\\alpha$ وأدوات الحساب المستعملة في كل ما يلي.') },
    { ids: ['k3', 'k4', 'k5'], title: L('B · Continuité en un point', 'B · Continuity at a point', 'ب · الاتصال في نقطة'), note: L('D’abord le dessin, puis la définition, puis les cas délicats : fonctions par morceaux et prolongement.', 'The picture first, then the definition, then the delicate cases: piecewise functions and extensions.', 'أولا الرسم، ثم التعريف، ثم الحالات الدقيقة: الدوال المعرفة بأجزاء والتمديد.') },
    { ids: ['k6', 'k7'], title: L('C · Continuité sur un intervalle', 'C · Continuity on an interval', 'ج · الاتصال على مجال'), note: L('Bornes des intervalles, opérations et composées.', 'Interval endpoints, operations and compositions.', 'أطراف المجالات والعمليات والمركب.') },
    { ids: ['k8', 'k9', 'k10'], title: L('D · Image d’un intervalle et valeurs intermédiaires', 'D · Image of an interval and intermediate values', 'د · صورة مجال والقيم الوسيطية'), note: L('Ce que la continuité garantit sur un intervalle entier : images, existence et unicité de solutions.', 'What continuity guarantees on a whole interval: images, existence and uniqueness of solutions.', 'ما يضمنه الاتصال على مجال كامل: الصور، ووجود الحلول ووحدانيتها.') },
    { ids: ['k11', 'k12', 'k13'], title: L('E · Fonctions réciproques', 'E · Inverse functions', 'هـ · الدوال العكسية'), note: L('Le théorème de la bijection et ses deux grandes applications : Arctan et la racine $n$-ième.', 'The bijection theorem and its two main applications: Arctan and the n-th root.', 'مبرهنة التقابل وتطبيقاه الأساسيان: Arctan والجذر من الرتبة $n$.') }
  ];

  // Course-specific UI strings (the shared strings live in ../suites/i18n.js).
  S.courseUi = {
    fr: { pageTitle: 'La continuité', title: 'La continuité', allDone: 'Les 13 concepts sont maîtrisés. Les trois défis intégrés sont ouverts.', footer: 'Cours source : Limites et continuité, séances 1-1 à 1-4 (AlloSchool)' },
    en: { pageTitle: 'Continuity', title: 'Continuity', allDone: 'All 13 concepts mastered. The three integrated challenges are open.', footer: 'Source course: Limites et continuité, sessions 1-1 to 1-4 (AlloSchool)' },
    ar: { pageTitle: 'الاتصال', title: 'الاتصال', allDone: 'أتقنت المفاهيم الـ13. التحديات الشاملة الثلاثة مفتوحة.', footer: 'الدرس المصدر: النهايات والاتصال، الحصص 1-1 إلى 1-4 (AlloSchool)' }
  };

  // Points in the source files that are missing, mistyped or implicit. Shown on the overview page.
  S.sourceNotes = [
    L(R`Les fichiers couvrent les sections I, III, IV, VI, VII et IX. Les sections II, V et VIII n’y figurent pas : le module n’invente pas leur contenu. Seul l’encadrement $|(x-1)\sin\frac{1}{x-1}|\le|x-1|$, utilisé par un exemple de la section 3-3, s’appuie sur la propriété « limites et ordre » sans doute traitée en section II ; il est signalé là où il sert.`,
      R`The files cover sections I, III, IV, VI, VII and IX. Sections II, V and VIII are not included, so the module does not invent them. Only the bound $|(x-1)\sin\frac{1}{x-1}|\le|x-1|$, used by an example in section 3-3, relies on the “limits and order” property, probably taught in section II; it is flagged where it is used.`,
      R`الملفات تغطي الفقرات I وIII وIV وVI وVII وIX. الفقرات II وV وVIII غير موجودة، لذلك لا تخترع الوحدة محتواها. وحده التأطير $|(x-1)\sin\frac{1}{x-1}|\le|x-1|$، المستعمل في مثال من الفقرة 3-3، يعتمد على خاصية «النهايات والترتيب» التي تدرس غالبا في الفقرة II؛ وقد أشير إليه حيث يستعمل.`),
    L(R`Proposition 3 (séance 1-1-1) : le PDF écrit $\lim\left(\frac{f}{g}\right)=\frac{1}{l'}$. La formule correcte est $\frac{l}{l'}$ (avec $l'\neq 0$) ; le module utilise $\frac{l}{l'}$.`,
      R`Proposition 3 (session 1-1-1): the PDF writes $\lim\left(\frac{f}{g}\right)=\frac{1}{l'}$. The correct formula is $\frac{l}{l'}$ (with $l'\neq 0$); the module uses $\frac{l}{l'}$.`,
      R`الخاصية 3 (الحصة 1-1-1): يكتب الملف $\lim\left(\frac{f}{g}\right)=\frac{1}{l'}$. والصيغة الصحيحة هي $\frac{l}{l'}$ (مع $l'\neq 0$)، وهي التي تستعملها الوحدة.`),
    L(R`Section 3-3, exemple 1 : « $x^3-2x^3+3x+6$ » est une coquille ; le module lit $x^3-2x^2+3x+6=(x+1)(x^2-3x+6)$, qui s’annule bien en $-1$. Section 3-2 : la fonction $h$ a pour dénominateur $4x-\pi$ (le PDF affiche « $4\pi-x$ », qui ne s’annule pas en $\frac{\pi}{4}$).`,
      R`Section 3-3, example 1: “$x^3-2x^3+3x+6$” is a typo; the module reads $x^3-2x^2+3x+6=(x+1)(x^2-3x+6)$, which does vanish at $-1$. Section 3-2: the denominator of $h$ is $4x-\pi$ (the PDF shows “$4\pi-x$”, which does not vanish at $\frac{\pi}{4}$).`,
      R`الفقرة 3-3، المثال 1: «$x^3-2x^3+3x+6$» خطأ مطبعي؛ تقرأ الوحدة $x^3-2x^2+3x+6=(x+1)(x^2-3x+6)$ الذي ينعدم فعلا في $-1$. الفقرة 3-2: مقام الدالة $h$ هو $4x-\pi$ (الملف يكتب «$4\pi-x$» الذي لا ينعدم في $\frac{\pi}{4}$).`),
    L(R`Proposition 15 (séance 1-3-1) dit « soit $a$ et $b$ deux réels » : les racines $n$-ièmes n’étant définies que sur $\mathbb{R}^+$, il faut $a\ge 0$ et $b\ge 0$ (et $a>0$, $b>0$ là où ils sont au dénominateur). Le module l’écrit ainsi.`,
      R`Proposition 15 (session 1-3-1) says “let $a$ and $b$ be two reals”: since n-th roots are only defined on $\mathbb{R}^+$, it needs $a\ge 0$ and $b\ge 0$ (and $a>0$, $b>0$ where they are in a denominator). The module states it that way.`,
      R`الخاصية 15 (الحصة 1-3-1) تقول «ليكن $a$ و$b$ عددين حقيقيين»: بما أن الجذر من الرتبة $n$ معرف فقط على $\mathbb{R}^+$، يلزم $a\ge 0$ و$b\ge 0$ (و$a>0$، $b>0$ حيث يكونان في المقام). هكذا تكتبها الوحدة.`),
    L(R`Pour trouver $f^{-1}$, pour la monotonie dans le théorème des valeurs intermédiaires et dans le problème de synthèse, le module utilise le signe de la dérivée, connu depuis la 1ʳᵉ année du bac, même si les fichiers ne le rappellent pas.`,
      R`To find $f^{-1}$, and for monotonicity in the intermediate value theorem and the synthesis problem, the module uses the sign of the derivative, known since the first year of the bac, although the files don’t restate it.`,
      R`لإيجاد $f^{-1}$، ولدراسة الرتابة في مبرهنة القيم الوسيطية وفي المسألة التركيبية، تستعمل الوحدة إشارة المشتقة المعروفة منذ الأولى باك، رغم أن الملفات لا تذكرها.`)
  ];

  // Misconception catalogue: every wrong answer option points to one of these tags.
  S.misconceptions = {
    'quantifier-order': L('Ordre des quantificateurs inversé ou mal nié', 'Quantifiers in the wrong order or wrongly negated', 'ترتيب خاطئ للمكممات أو نفي خاطئ'),
    'alpha-depends': L(R`Un $\alpha$ qui dépend de $x$`, R`An $\alpha$ that depends on $x$`, R`$\alpha$ يتعلق بـ $x$`),
    'bound-validity': L('Utiliser une majoration hors de l’intervalle où elle est prouvée', 'Using a bound outside the interval where it was proved', 'استعمال تكبير خارج المجال الذي برهن فيه'),
    'limit-vs-value': L(R`Confondre la limite en $x_0$ et la valeur $f(x_0)$`, R`Confusing the limit at $x_0$ with the value $f(x_0)$`, R`الخلط بين النهاية في $x_0$ والقيمة $f(x_0)$`),
    'uniqueness': L('Croire qu’une fonction peut avoir deux limites en un point', 'Thinking a function can have two limits at a point', 'الاعتقاد بأن للدالة نهايتين في نقطة'),
    'proof-logic': L('Raisonnement logique incomplet ou circulaire', 'Incomplete or circular logical reasoning', 'استدلال منطقي ناقص أو دائري'),
    'trig-limit': L(R`Limite trigonométrique usuelle mal adaptée ($\frac{\sin ax}{x}$, $\frac{1-\cos x}{x^2}$…)`, R`Standard trigonometric limit misapplied ($\frac{\sin ax}{x}$, $\frac{1-\cos x}{x^2}$…)`, R`تطبيق خاطئ لنهاية مثلثية اعتيادية ($\frac{\sin ax}{x}$، $\frac{1-\cos x}{x^2}$…)`),
    'limit-ops': L('Opération sur les limites mal appliquée (forme indéterminée, limite nulle au dénominateur…)', 'Misapplied limit law (indeterminate form, zero limit in a denominator…)', 'تطبيق خاطئ للعمليات على النهايات (شكل غير محدد، نهاية منعدمة في المقام…)'),
    'algebra': L('Erreur de calcul algébrique', 'Algebra slip', 'خطأ في الحساب الجبري'),
    'abs-value': L('Valeur absolue mal traitée', 'Absolute value mishandled', 'سوء التعامل مع القيمة المطلقة'),
    'defined-not-continuous': L('« Définie en $x_0$, donc continue en $x_0$ »', '“Defined at $x_0$, so continuous at $x_0$”', '«معرفة في $x_0$، إذن متصلة في $x_0$»'),
    'one-side-enough': L('Croire qu’un seul côté suffit', 'Thinking one side is enough', 'الاعتقاد بأن جهة واحدة تكفي'),
    'floor-function': L(R`Sauts de la partie entière $E$ oubliés`, R`Forgetting the jumps of the floor function $E$`, R`نسيان قفزات دالة الجزء الصحيح $E$`),
    'extension-domain': L('Conditions du prolongement par continuité mal comprises', 'Misunderstanding when an extension by continuity exists', 'سوء فهم شروط التمديد بالاتصال'),
    'endpoint': L('Continuité aux bornes d’un intervalle mal traitée', 'Continuity at interval endpoints mishandled', 'سوء معالجة الاتصال في أطراف المجال'),
    'composite-domain': L(R`Composée : condition $f(I)\subset J$ ou point de continuité oubliés`, R`Composition: forgetting $f(I)\subset J$ or where continuity is needed`, R`المركب: نسيان الشرط $f(I)\subset J$ أو نقطة الاتصال المطلوبة`),
    'sufficient-necessary': L('Confondre condition suffisante et condition nécessaire', 'Confusing a sufficient condition with a necessary one', 'الخلط بين الشرط الكافي والشرط اللازم'),
    'image-endpoints': L(R`Croire que $f([a,b])=[f(a),f(b)]$ sans monotonie`, R`Believing $f([a,b])=[f(a),f(b)]$ without monotonicity`, R`الاعتقاد بأن $f([a,b])=[f(a),f(b)]$ دون رتابة`),
    'image-nature': L(R`Croire que $I$ et $f(I)$ sont de même nature (ouvert, fermé…)`, R`Believing $I$ and $f(I)$ are of the same type (open, closed…)`, R`الاعتقاد بأن $I$ و$f(I)$ من نفس النوع (مفتوح، مغلق…)`),
    'monotone-direction': L('Bornes inversées pour une fonction décroissante', 'Bounds swapped for a decreasing function', 'قلب الأطراف في حالة دالة تناقصية'),
    'ivt-converse': L('Confondre existence et unicité, ou utiliser la réciproque du TVI', 'Confusing existence with uniqueness, or using the converse of the IVT', 'الخلط بين الوجود والوحدانية، أو استعمال عكس مبرهنة القيم الوسيطية'),
    'ivt-hypothesis': L('Appliquer le TVI sans continuité sur tout le segment', 'Applying the IVT without continuity on the whole segment', 'تطبيق مبرهنة القيم الوسيطية دون اتصال على القطعة كلها'),
    'bisection-step': L('Mauvaise moitié choisie dans la dichotomie', 'Wrong half chosen in the bisection', 'اختيار النصف الخاطئ في التفرع الثنائي'),
    'bijection-monotone': L('Bijection sans stricte monotonie (ou sans continuité)', 'A bijection claimed without strict monotonicity (or continuity)', 'ادعاء تقابل دون رتابة قطعية (أو دون اتصال)'),
    'inverse-not-reciprocal': L(R`Confondre $f^{-1}$ et $\frac{1}{f}$`, R`Confusing $f^{-1}$ with $\frac{1}{f}$`, R`الخلط بين $f^{-1}$ و$\frac{1}{f}$`),
    'inverse-monotonicity': L(R`Croire que $f^{-1}$ a le sens de variation contraire`, R`Believing $f^{-1}$ has the opposite monotonicity`, R`الاعتقاد بأن $f^{-1}$ لها منحى تغير معاكس`),
    'inverse-symmetry': L(R`Mauvais axe de symétrie entre $\mathcal{C}_f$ et $\mathcal{C}_{f^{-1}}$`, R`Wrong symmetry axis between $\mathcal{C}_f$ and $\mathcal{C}_{f^{-1}}$`, R`محور تماثل خاطئ بين $\mathcal{C}_f$ و$\mathcal{C}_{f^{-1}}$`),
    'inverse-branch': L(R`Mauvaise racine gardée en résolvant $y=f(x)$`, R`Keeping the wrong root when solving $y=f(x)$`, R`الاحتفاظ بالجذر الخاطئ عند حل $y=f(x)$`),
    'arctan-range': L(R`Oublier que $\arctan$ prend ses valeurs dans $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$`, R`Forgetting that $\arctan$ takes values in $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$`, R`نسيان أن قيم $\arctan$ توجد في $\left]-\frac{\pi}{2},\frac{\pi}{2}\right[$`),
    'root-negative': L(R`Racine $n$-ième et signe : solutions de $x^n=a$ mal comptées`, R`n-th roots and sign: miscounting the solutions of $x^n=a$`, R`الجذر من الرتبة $n$ والإشارة: خطأ في عدد حلول $x^n=a$`),
    'power-rules': L('Règles des puissances rationnelles mal appliquées', 'Rational power rules misapplied', 'تطبيق خاطئ لقواعد القوى الجذرية')
  };
})(window.SUITES);
