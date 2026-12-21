/* Le dipôle RL (2ᵉ Bac, physique): course structure, configuration, source notes, misconceptions.
   Runs on the shared engine in ../suites/app.js. Every concept, question and card is pre-authored.
   Sources: AlloSchool, Physique et Chimie 2ème Année Bac, Séance 11 (Dipôle RL), Mr El Goufifa Jihad;
   and the student's class notebook (method: i(t) = A e^{-mt} + B, B and m from the equation, A from the start value). */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });

  S.config = {
    courseId: 'dipole-rl',
    thresholds: { understand: 2 / 3, apply: 1, mastery: 1, challenge: 2 / 3 },
    points: { understand: 10, apply: 15, mastery: 20, challenge: 30, improvement: 5, stagePass: 20, conceptMastered: 50, cardGood: 2, cardHard: 1, recallGood: 3, recallHard: 1 },
    newCardsPerSession: 10,
    storageKey: 'bleuupanda.dipole-rl.v1'
  };

  // "requires" records the logical prerequisites (used for the challenge tips); nothing is locked.
  S.outline = [
    { id: 'l1', ready: true, pdf: '2-1, 2-2, 2-3', requires: [], title: L('La bobine et son inductance', 'The coil and its inductance', 'الوشيعة ومعامل تحريضها') },
    { id: 'l2', ready: true, pdf: '2-3, 2-4', requires: ['l1'], title: L('Tension aux bornes : $u_L=ri+L\\frac{di}{dt}$', 'Voltage across it: $u_L=ri+L\\frac{di}{dt}$', 'التوتر بين مربطيها: $u_L=ri+L\\frac{di}{dt}$') },
    { id: 'l3', ready: true, pdf: 'III, Ex 1', requires: ['l2'], title: L('Mesurer $L$ avec un signal triangulaire', 'Measuring $L$ with a triangular signal', 'قياس $L$ بإشارة مثلثية') },
    { id: 'l4', ready: true, pdf: 'IV', requires: ['l2'], title: L('La bobine s’oppose aux variations du courant', 'The coil opposes changes of current', 'الوشيعة تمانع تغيرات التيار') },
    { id: 'l5', ready: true, pdf: '5-1, 5-2', requires: ['l2'], title: L('Découvrir l’équation différentielle en $i$', 'Discovering the differential equation in $i$', 'اكتشاف المعادلة التفاضلية بدلالة $i$') },
    { id: 'l6', ready: true, pdf: '5-2', requires: ['l5'], title: L('Résoudre : $i=Ae^{-mt}+B$', 'Solving it: $i=Ae^{-mt}+B$', 'الحل: $i=Ae^{-mt}+B$') },
    { id: 'l7', ready: true, pdf: '5-3', requires: ['l6'], title: L('La constante de temps $\\tau=\\frac{L}{R_T}$', 'The time constant $\\tau=\\frac{L}{R_T}$', 'ثابتة الزمن $\\tau=\\frac{L}{R_T}$') },
    { id: 'l8', ready: true, pdf: '5-4', requires: ['l5'], title: L('Équations différentielles en $u_R$ et en $u_L$', 'Differential equations in $u_R$ and in $u_L$', 'المعادلتان التفاضليتان بدلالة $u_R$ و$u_L$') },
    { id: 'l9', ready: true, pdf: '5-4', requires: ['l6', 'l8'], title: L('Expressions et courbes de $u_R$ et $u_L$', 'Expressions and curves of $u_R$ and $u_L$', 'تعابير ومنحنيات $u_R$ و$u_L$') },
    { id: 'l10', ready: true, pdf: '5-2, 5-4', requires: ['l7'], title: L('Trouver $\\tau$ à partir de l’équation', 'Finding $\\tau$ from the equation', 'إيجاد $\\tau$ انطلاقا من المعادلة') },
    { id: 'l11', ready: true, pdf: '6-1, 6-2', requires: ['l6'], title: L('Rupture du courant : $i=I_0\\,e^{-t/\\tau}$', 'Breaking the current: $i=I_0\\,e^{-t/\\tau}$', 'انقطاع التيار: $i=I_0\\,e^{-t/\\tau}$') },
    { id: 'l12', ready: true, pdf: '6-2', requires: ['l11'], title: L('Tensions pendant la rupture', 'Voltages while the current dies', 'التوترات أثناء انقطاع التيار') },
    { id: 'l13', ready: true, pdf: 'VII', requires: ['l2'], title: L('Énergie magnétique $E_m=\\frac12Li^2$', 'Magnetic energy $E_m=\\frac12Li^2$', 'الطاقة المغناطيسية $E_m=\\frac12Li^2$') },
    { id: 'l14', ready: true, pdf: 'Ex 2, 3, 4', requires: ['l7', 'l9'], title: L('Déterminer $L$, $r$ et $R$ à partir des courbes', 'Finding $L$, $r$ and $R$ from curves', 'تحديد $L$ و$r$ و$R$ انطلاقا من المنحنيات') }
  ];

  S.parts = [
    { ids: ['l1', 'l2', 'l3', 'l4'], title: L('A · La bobine', 'A · The coil', 'أ · الوشيعة'),
      note: L('Ce qu’est une bobine, la relation qui la décrit, comment on mesure $L$, et pourquoi elle retarde le courant.', 'What a coil is, the relation that describes it, how $L$ is measured, and why it delays the current.', 'ما هي الوشيعة، والعلاقة التي تصفها، وكيف نقيس $L$، ولماذا تؤخر التيار.') },
    { ids: ['l5', 'l6', 'l7', 'l8', 'l9', 'l10'], title: L('B · Établissement du courant', 'B · Building up the current', 'ب · إقامة التيار'),
      note: L('Construire soi-même l’équation différentielle, la résoudre, en tirer $\\tau$, puis faire de même pour $u_R$ et $u_L$.', 'Building the differential equation yourself, solving it, extracting $\\tau$, then doing the same for $u_R$ and $u_L$.', 'بناء المعادلة التفاضلية بنفسك، وحلها، واستخراج $\\tau$، ثم القيام بنفس الشيء بالنسبة لـ $u_R$ و$u_L$.') },
    { ids: ['l11', 'l12'], title: L('C · Rupture du courant', 'C · Breaking the current', 'ج · انقطاع التيار'),
      note: L('La même équation sans générateur : le courant ne peut pas s’annuler d’un coup.', 'The same equation without the generator: the current cannot drop to zero at once.', 'نفس المعادلة بدون مولد: لا يمكن للتيار أن ينعدم فجأة.') },
    { ids: ['l13', 'l14'], title: L('D · Énergie et exploitation des courbes', 'D · Energy and reading curves', 'د · الطاقة واستغلال المنحنيات'),
      note: L('Ce que la bobine stocke, et comment un exercice d’examen fait trouver $L$, $r$ et $R$.', 'What the coil stores, and how an exam exercise makes you find $L$, $r$ and $R$.', 'ما تخزنه الوشيعة، وكيف يجعلك تمرين امتحان تجد $L$ و$r$ و$R$.') }
  ];

  // Course-specific UI strings (the shared strings live in ../suites/i18n.js).
  S.courseUi = {
    fr: { pageTitle: 'Le dipôle RL', title: 'Le dipôle RL', eyebrow: '2ᵉ Bac · Physique · Électricité', allDone: 'Les 14 concepts sont maîtrisés. Les trois défis de synthèse t’attendent.', footer: 'Cours source : Physique et Chimie 2ème Année Bac, Séance 11 (Dipôle RL), AlloSchool, et cahier de cours' },
    en: { pageTitle: 'The RL circuit', title: 'The RL circuit', eyebrow: '2nd year Bac · Physics · Electricity', allDone: 'All 14 concepts mastered. The three synthesis challenges are waiting for you.', footer: 'Source course: Physique et Chimie 2ème Année Bac, Séance 11 (Dipôle RL), AlloSchool, and class notebook' },
    ar: { pageTitle: 'ثنائي القطب RL', title: 'ثنائي القطب RL', eyebrow: 'الثانية باك · الفيزياء · الكهرباء', allDone: 'أتقنت المفاهيم الـ14. التحديات التركيبية الثلاثة في انتظارك.', footer: 'الدرس المصدر: Physique et Chimie 2ème Année Bac، الحصة 11 (ثنائي القطب RL)، AlloSchool، ودفتر الدرس' }
  };

  // Points in the source that are mistyped, inaccurate or implicit. Shown on the overview page.
  S.sourceNotes = [
    L(R`Paragraphe 5-2 : « on pose $\tau=\frac LR$ » doit se lire $\tau=\frac{L}{R_T}$ avec $R_T=R+r$ (résistance totale du circuit) ; l’équation écrite juste après contient d’ailleurs $\frac{E}{R_T}$. Dans ce même paragraphe, la résistance est notée $r'$ dans les calculs et $R$ sur le schéma : le module note $R$ la résistance, $r$ celle de la bobine.`,
      R`Section 5-2: “we set $\tau=\frac LR$” should read $\tau=\frac{L}{R_T}$ with $R_T=R+r$ (total resistance of the circuit); the equation written just after it indeed contains $\frac{E}{R_T}$. In the same section the resistor is called $r'$ in the working and $R$ on the diagram: the module writes $R$ for the resistor and $r$ for the coil.`,
      R`الفقرة 5-2: «نضع $\tau=\frac LR$» يجب أن تقرأ $\tau=\frac{L}{R_T}$ مع $R_T=R+r$ (المقاومة الكلية للدارة)؛ والمعادلة المكتوبة بعدها تحتوي فعلا على $\frac{E}{R_T}$. وفي نفس الفقرة يرمز للموصل الأومي بـ $r'$ في الحساب وبـ $R$ في التبيانة: تستعمل الوحدة $R$ للموصل الأومي و$r$ للوشيعة.`),
    L(R`Paragraphe 5-4 : « si on néglige $r$ devant $r'$, on obtient $R=r$ » doit se lire $R_T\approx R$ ; on obtient alors $u_L=E\,e^{-t/\tau}$. Paragraphe 6-2 : sur la courbe, $I_0=\frac ER$ n’est exact que si $r$ est négligeable ; avec une bobine réelle, $I_0=\frac{E}{R_T}$.`,
      R`Section 5-4: “if we neglect $r$ compared with $r'$, we get $R=r$” should read $R_T\approx R$; we then get $u_L=E\,e^{-t/\tau}$. Section 6-2: on the graph, $I_0=\frac ER$ is exact only if $r$ is negligible; with a real coil, $I_0=\frac{E}{R_T}$.`,
      R`الفقرة 5-4: «إذا أهملنا $r$ أمام $r'$ نحصل على $R=r$» يجب أن تقرأ $R_T\approx R$؛ ونحصل حينئذ على $u_L=E\,e^{-t/\tau}$. الفقرة 6-2: على المنحنى، $I_0=\frac ER$ لا تصح إلا إذا كانت $r$ مهملة؛ مع وشيعة حقيقية $I_0=\frac{E}{R_T}$.`),
    L(R`Paragraphe VII : le titre « Démonstration » n’a pas de contenu. Le module démontre $E_m=\frac12Li^2$ à partir de la puissance $p=u_L\,i$ reçue par une bobine pure.`,
      R`Section VII: the heading “Démonstration” has no content. The module proves $E_m=\frac12Li^2$ from the power $p=u_L\,i$ received by a pure coil.`,
      R`الفقرة VII: العنوان «برهان» بدون محتوى. تبرهن الوحدة $E_m=\frac12Li^2$ انطلاقا من القدرة $p=u_L\,i$ التي تتلقاها وشيعة مثالية.`),
    L(R`Exercice 2 : la question 8 écrit « constante du temps $\zeta$ » : il s’agit de $\tau$. La courbe imprimée est tracée à main levée (sa tangente et son point à $63\,\%$ ne concordent pas) ; le module donne la valeur mesurée $\tau=1{,}0\,\text{ms}$, cohérente avec un régime transitoire d’environ $5\,\text{ms}$. Exercices 3 et 4 : valeurs lues sur les figures, $I_P\approx0{,}30\,\text{A}$ et $\tau\approx2\,\text{ms}$, contrôlées en plusieurs points avec le modèle exponentiel.`,
      R`Exercise 2: question 8 writes “time constant $\zeta$”: it means $\tau$. The printed curve is drawn freehand (its tangent and its $63\,\%$ point disagree); the module gives the measured value $\tau=1.0\,\text{ms}$, consistent with a transient of about $5\,\text{ms}$. Exercises 3 and 4: values read off the figures, $I_P\approx0.30\,\text{A}$ and $\tau\approx2\,\text{ms}$, checked at several points against the exponential model.`,
      R`التمرين 2: يكتب السؤال 8 «ثابتة الزمن $\zeta$»: والمقصود $\tau$. المنحنى المطبوع مرسوم باليد (مماسه ونقطة $63\,\%$ لا يتوافقان)؛ تعطي الوحدة القيمة المقيسة $\tau=1{,}0\,\text{ms}$، المنسجمة مع نظام انتقالي مدته حوالي $5\,\text{ms}$. التمرينان 3 و4: قيم مقروءة على الأشكال، $I_P\approx0{,}30\,\text{A}$ و$\tau\approx2\,\text{ms}$، روقبت في عدة نقط بالنموذج الأسي.`),
    L(R`Cahier de cours : sous le troisième graphique, la légende imprimée dit « tension $u_R$ » ; la courbe est celle de $u_L$, qui tend vers $\frac{rE}{R_T}$ comme écrit à la main. Dans la remarque manuscrite du paragraphe ④, la ligne du milieu est peu lisible ; le module utilise le début et la fin de la ligne, qui concordent : avec $i=\frac{u_R}{R}$, on obtient $u_R+\frac{L}{R_T}\frac{du_R}{dt}=0$.`,
      R`Class notebook: under the third graph the printed caption says “voltage $u_R$”; the curve is $u_L$, which tends to $\frac{rE}{R_T}$ as written by hand. In the handwritten remark of section ④ the middle line is hard to read; the module uses the start and end of the line, which agree: with $i=\frac{u_R}{R}$ we get $u_R+\frac{L}{R_T}\frac{du_R}{dt}=0$.`,
      R`دفتر الدرس: تحت المبيان الثالث تقول التسمية المطبوعة «التوتر $u_R$»؛ والمنحنى هو منحنى $u_L$ الذي يؤول إلى $\frac{rE}{R_T}$ كما كتب باليد. في الملاحظة المكتوبة باليد في الفقرة ④ السطر الأوسط صعب القراءة؛ تستعمل الوحدة بداية السطر ونهايته، وهما متوافقتان: مع $i=\frac{u_R}{R}$ نحصل على $u_R+\frac{L}{R_T}\frac{du_R}{dt}=0$.`),
    L(R`Le module ajoute seulement les étapes que le cours laisse implicites : la règle générale $\tau=\frac ab$ pour $a\frac{dy}{dt}+by=c$, l’équation en $u_L$ pour une bobine réelle, la continuité de $i$ dans une bobine, et la résolution de $e^{-x}=k$ avec $\ln$. Le défi 3 est un exercice de synthèse écrit pour le module dans le style de l’examen ; ce n’est pas un sujet officiel.`,
      R`The module only adds the steps the course leaves implicit: the general rule $\tau=\frac ab$ for $a\frac{dy}{dt}+by=c$, the equation in $u_L$ for a real coil, the continuity of $i$ through a coil, and solving $e^{-x}=k$ with $\ln$. Challenge 3 is a synthesis exercise written for the module in the exam style; it is not an official paper.`,
      R`لا تضيف الوحدة إلا الخطوات التي يتركها الدرس ضمنية: القاعدة العامة $\tau=\frac ab$ بالنسبة لـ $a\frac{dy}{dt}+by=c$، والمعادلة بدلالة $u_L$ لوشيعة حقيقية، واتصال $i$ في وشيعة، وحل $e^{-x}=k$ بواسطة $\ln$. التحدي 3 تمرين تركيبي كتب للوحدة على نمط الامتحان؛ وليس موضوعا رسميا.`)
  ];

  // Misconception catalogue: every wrong answer option points to one of these tags.
  S.misconceptions = {
    'coil-model': L('Bobine mal modélisée (résistance interne $r$ oubliée, bobine pure et bobine réelle confondues)', 'Coil modelled wrongly (internal resistance $r$ forgotten, pure and real coils confused)', 'نمذجة خاطئة للوشيعة (نسيان المقاومة الداخلية $r$، الخلط بين الوشيعة المثالية والحقيقية)'),
    'derivative-relation': L('$i$ et $\\frac{di}{dt}$ confondus (écrire $u_L=Li$, croire qu’un grand courant donne une grande tension)', '$i$ and $\\frac{di}{dt}$ confused (writing $u_L=Li$, thinking a large current gives a large voltage)', 'الخلط بين $i$ و$\\frac{di}{dt}$ (كتابة $u_L=Li$، الاعتقاد أن تيارا شديدا يعطي توترا كبيرا)'),
    'units': L('Unité ou préfixe mal converti (mH, ms, mA, k$\\Omega$…)', 'Unit or prefix converted wrongly (mH, ms, mA, k$\\Omega$…)', 'تحويل خاطئ لوحدة أو بادئة (mH، ms، mA، k$\\Omega$…)'),
    'additivity': L('Loi d’additivité des tensions ou loi d’Ohm mal appliquée (orientation, signe)', 'Voltage addition law or Ohm’s law misapplied (orientation, sign)', 'سوء تطبيق قانون إضافية التوترات أو قانون أوم (التوجيه، الإشارة)'),
    'diff-equation': L('Équation différentielle mal écrite (coefficient de la dérivée, $R$ au lieu de $R_T$, second membre)', 'Differential equation written wrongly (coefficient of the derivative, $R$ instead of $R_T$, right-hand side)', 'كتابة خاطئة للمعادلة التفاضلية (معامل المشتقة، $R$ عوض $R_T$، الطرف الثاني)'),
    'solution-form': L('Constantes $A$, $B$, $m$ de la solution mal déterminées', 'Constants $A$, $B$, $m$ of the solution found wrongly', 'تحديد خاطئ للثوابت $A$ و$B$ و$m$ في الحل'),
    'continuity': L('Continuité de $i$ dans une bobine ignorée (ou croire que $u_L$ est continue)', 'Continuity of $i$ through a coil ignored (or believing $u_L$ is continuous)', 'تجاهل اتصال $i$ في الوشيعة (أو الاعتقاد أن $u_L$ متصل)'),
    'tau-formula': L('Constante de temps mal exprimée ($\\frac RL$, $LR$, $\\frac LR$ au lieu de $\\frac{L}{R_T}$) ou mal interprétée', 'Time constant written wrongly ($\\frac RL$, $LR$, $\\frac LR$ instead of $\\frac{L}{R_T}$) or misread', 'تعبير خاطئ عن ثابتة الزمن ($\\frac RL$، $LR$، $\\frac LR$ عوض $\\frac{L}{R_T}$) أو تأويل خاطئ'),
    'tau-reading': L('Lecture de $\\tau$ erronée (63 % et 37 % confondus, tangente mal exploitée)', 'Reading of $\\tau$ wrong (63 % and 37 % mixed up, tangent misused)', 'قراءة خاطئة لـ $\\tau$ (الخلط بين 63 % و37 %، سوء استغلال المماس)'),
    'regime': L('Régimes transitoire et permanent confondus (durée, valeurs finales, $u_L\\to ri$ et non $0$)', 'Transient and steady state confused (duration, final values, $u_L\\to ri$ not $0$)', 'الخلط بين النظامين الانتقالي والدائم (المدة، القيم النهائية، $u_L\\to ri$ وليس $0$)'),
    'role-coil': L('Rôle de la bobine mal compris (elle s’oppose aux <em>variations</em> du courant, pas au courant)', 'Role of the coil misunderstood (it opposes <em>changes</em> of current, not the current)', 'سوء فهم دور الوشيعة (تمانع <em>تغيرات</em> التيار وليس التيار)'),
    'sign': L('Signe de $u_L$ ou de $\\frac{di}{dt}$ mal établi pendant la rupture', 'Sign of $u_L$ or of $\\frac{di}{dt}$ wrong while the current dies', 'خطأ في إشارة $u_L$ أو $\\frac{di}{dt}$ أثناء انقطاع التيار'),
    'energy-formula': L('Expression de l’énergie mal retenue (facteur $\\frac12$, carré)', 'Energy expression misremembered (factor $\\frac12$, square)', 'تعبير خاطئ للطاقة (العامل $\\frac12$، المربع)'),
    'exp-log': L('Calcul avec $e$ ou $\\ln$ mal mené', 'Working with $e$ or $\\ln$ done wrongly', 'خطأ في الحساب بـ $e$ أو $\\ln$'),
    'physical-meaning': L('Interprétation physique erronée d’un résultat', 'Wrong physical interpretation of a result', 'تأويل فيزيائي خاطئ لنتيجة'),
    'algebra': L('Erreur de calcul', 'Calculation slip', 'خطأ في الحساب')
  };
})(window.SUITES);
