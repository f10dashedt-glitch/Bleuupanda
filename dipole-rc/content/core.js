/* Le dipôle RC (2ᵉ Bac, physique): course structure, configuration, source notes, misconceptions.
   Runs on the shared engine in ../suites/app.js. Every concept, question and card is pre-authored.
   Source: AlloSchool, Physique et Chimie 2ème Année Bac, Séance 10 (Dipôle RC), Mr El Goufifa Jihad. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });

  S.config = {
    courseId: 'dipole-rc',
    thresholds: { understand: 2 / 3, apply: 1, mastery: 1, challenge: 2 / 3 },
    points: { understand: 10, apply: 15, mastery: 20, challenge: 30, improvement: 5, stagePass: 20, conceptMastered: 50, cardGood: 2, cardHard: 1, recallGood: 3, recallHard: 1 },
    newCardsPerSession: 10,
    storageKey: 'bleuupanda.dipole-rc.v1'
  };

  // "requires" records the logical prerequisites (used for the challenge tips); nothing is locked.
  S.outline = [
    { id: 'r1', ready: true, pdf: '1-1, 1-2', requires: [], title: L('Le condensateur et sa charge', 'The capacitor and its charge', 'المكثف وشحنته') },
    { id: 'r2', ready: true, pdf: '1-3, 1-4', requires: ['r1'], title: L('Décharge et intensité du courant', 'Discharge and electric current', 'التفريغ وشدة التيار') },
    { id: 'r3', ready: true, pdf: '1-5', requires: ['r1'], title: L('La capacité : $q=C\\,u$', 'Capacitance: $q=C\\,u$', 'السعة: $q=C\\,u$') },
    { id: 'r4', ready: true, pdf: '1-6', requires: ['r2', 'r3'], title: L('Relation $i=C\\,\\frac{du}{dt}$', 'The relation $i=C\\,\\frac{du}{dt}$', 'العلاقة $i=C\\,\\frac{du}{dt}$') },
    { id: 'r5', ready: true, pdf: '2-1', requires: ['r3'], title: L('Association en série', 'Capacitors in series', 'التركيب على التوالي') },
    { id: 'r6', ready: true, pdf: '2-2', requires: ['r3'], title: L('Association en parallèle', 'Capacitors in parallel', 'التركيب على التوازي') },
    { id: 'r7', ready: true, pdf: '3-1, 3-2', requires: ['r3'], title: L('Dipôle RC et échelon de tension', 'The RC circuit and a voltage step', 'ثنائي القطب RC ورتبة التوتر') },
    { id: 'r8', ready: true, pdf: '3-2', requires: ['r4', 'r7'], title: L('Équation différentielle de la charge', 'The charging differential equation', 'المعادلة التفاضلية للشحن') },
    { id: 'r9', ready: true, pdf: '3-2', requires: ['r8'], title: L('Solution : $u_c=E\\left(1-e^{-t/\\tau}\\right)$', 'Solution: $u_c=E\\left(1-e^{-t/\\tau}\\right)$', 'الحل: $u_c=E\\left(1-e^{-t/\\tau}\\right)$') },
    { id: 'r10', ready: true, pdf: '3-2', requires: ['r9'], title: L('La constante de temps $\\tau=RC$', 'The time constant $\\tau=RC$', 'ثابتة الزمن $\\tau=RC$') },
    { id: 'r11', ready: true, pdf: '3-2', requires: ['r9'], title: L('Intensité du courant de charge', 'The charging current', 'شدة تيار الشحن') },
    { id: 'r12', ready: true, pdf: '3-3', requires: ['r8', 'r10'], title: L('Décharge du condensateur', 'Discharging the capacitor', 'تفريغ المكثف') },
    { id: 'r13', ready: true, pdf: '3-4', requires: ['r11', 'r12'], title: L('Charge et décharge périodiques', 'Periodic charging and discharging', 'الشحن والتفريغ الدوريان') },
    { id: 'r14', ready: true, pdf: 'IV', requires: ['r3'], title: L('Énergie emmagasinée et effet Joule', 'Stored energy and Joule heating', 'الطاقة المخزونة ومفعول جول') }
  ];

  S.parts = [
    { ids: ['r1', 'r2', 'r3', 'r4'], title: L('A · Le condensateur', 'A · The capacitor', 'أ · المكثف'),
      note: L('Ce qu’est un condensateur, ce qu’il stocke, et les deux relations qui le décrivent : $q=Cu$ et $i=\\frac{dq}{dt}$.', 'What a capacitor is, what it stores, and the two relations that describe it: $q=Cu$ and $i=\\frac{dq}{dt}$.', 'ما هو المكثف، وماذا يخزن، والعلاقتان اللتان تصفانه: $q=Cu$ و$i=\\frac{dq}{dt}$.') },
    { ids: ['r5', 'r6'], title: L('B · Associations de condensateurs', 'B · Combining capacitors', 'ب · تجميع المكثفات'),
      note: L('Remplacer plusieurs condensateurs par un seul, équivalent.', 'Replacing several capacitors by a single equivalent one.', 'تعويض عدة مكثفات بمكثف واحد مكافئ.') },
    { ids: ['r7', 'r8', 'r9', 'r10', 'r11'], title: L('C · Charge à travers une résistance', 'C · Charging through a resistor', 'ج · الشحن عبر موصل أومي'),
      note: L('Du circuit à l’équation différentielle, de l’équation à la courbe, de la courbe à $\\tau$.', 'From the circuit to the differential equation, from the equation to the curve, from the curve to $\\tau$.', 'من الدارة إلى المعادلة التفاضلية، ومن المعادلة إلى المنحنى، ومن المنحنى إلى $\\tau$.') },
    { ids: ['r12', 'r13'], title: L('D · Décharge et régime périodique', 'D · Discharge and periodic operation', 'د · التفريغ والنظام الدوري'),
      note: L('La même équation avec un second membre nul, puis l’alternance charge / décharge.', 'The same equation with a zero right-hand side, then alternating charge and discharge.', 'نفس المعادلة بطرف ثان منعدم، ثم تناوب الشحن والتفريغ.') },
    { ids: ['r14'], title: L('E · Énergie', 'E · Energy', 'هـ · الطاقة'),
      note: L('Ce que le condensateur stocke vraiment, et où cette énergie part pendant la décharge.', 'What the capacitor really stores, and where that energy goes during the discharge.', 'ما يخزنه المكثف فعلا، وإلى أين تذهب هذه الطاقة أثناء التفريغ.') }
  ];

  // Course-specific UI strings (the shared strings live in ../suites/i18n.js).
  S.courseUi = {
    fr: { pageTitle: 'Le dipôle RC', title: 'Le dipôle RC', eyebrow: '2ᵉ Bac · Physique · Électricité', allDone: 'Les 14 concepts sont maîtrisés. Les trois défis de synthèse t’attendent.', footer: 'Cours source : Physique et Chimie 2ème Année Bac, Séance 10 (Dipôle RC), AlloSchool' },
    en: { pageTitle: 'The RC circuit', title: 'The RC circuit', eyebrow: '2nd year Bac · Physics · Electricity', allDone: 'All 14 concepts mastered. The three synthesis challenges are waiting for you.', footer: 'Source course: Physique et Chimie 2ème Année Bac, Séance 10 (Dipôle RC), AlloSchool' },
    ar: { pageTitle: 'ثنائي القطب RC', title: 'ثنائي القطب RC', eyebrow: 'الثانية باك · الفيزياء · الكهرباء', allDone: 'أتقنت المفاهيم الـ14. التحديات التركيبية الثلاثة في انتظارك.', footer: 'الدرس المصدر: Physique et Chimie 2ème Année Bac، الحصة 10 (ثنائي القطب RC)، AlloSchool' }
  };

  // Points in the source that are mistyped, inaccurate or implicit. Shown on the overview page.
  S.sourceNotes = [
    L(R`Paragraphe 1-5 : parmi les facteurs dont dépend $C$, le cours cite « son épaisseur » et « la matière de l’armature ». Pour un condensateur plan, $C$ dépend de la surface en regard des armatures, de la distance qui les sépare (l’épaisseur du diélectrique) et de la nature du diélectrique ; le métal des armatures ne joue pas.`,
      R`Section 1-5: among the factors $C$ depends on, the course lists “its thickness” and “the material of the armature”. For a plane capacitor, $C$ depends on the facing area of the armatures, the distance between them (the thickness of the dielectric) and the nature of the dielectric; the metal of the armatures plays no part.`,
      R`الفقرة 1-5: من بين العوامل التي تتعلق بها $C$ يذكر الدرس «سمكه» و«مادة اللبوس». بالنسبة لمكثف مستو، تتعلق $C$ بالمساحة المتقابلة للبوسين، وبالمسافة الفاصلة بينهما (سمك العازل)، وبطبيعة العازل؛ ولا دور لفلز اللبوسين.`),
    L(R`Paragraphe 3-3 : « lorsque $t\to\infty$, alors $u_c\to\infty$ » doit se lire $u_c\to0$ : pendant la décharge, la tension s’annule. Sur la courbe du courant de décharge, le point de départ est $-I_0$ (et non $I_0$).`,
      R`Section 3-3: “when $t\to\infty$, then $u_c\to\infty$” should read $u_c\to0$: during the discharge the voltage dies out. On the discharge current graph, the starting point is $-I_0$ (not $I_0$).`,
      R`الفقرة 3-3: «عندما $t\to\infty$ فإن $u_c\to\infty$» يجب أن تقرأ $u_c\to0$: أثناء التفريغ ينعدم التوتر. وعلى منحنى تيار التفريغ نقطة البداية هي $-I_0$ (وليست $I_0$).`),
    L(R`Paragraphe 1-2 : les électrons vont de l’armature A vers l’armature B <strong>à travers le circuit extérieur</strong> (et le générateur), jamais à travers le diélectrique, qui est isolant.`,
      R`Section 1-2: the electrons go from armature A to armature B <strong>through the external circuit</strong> (and the generator), never through the dielectric, which is an insulator.`,
      R`الفقرة 1-2: تنتقل الإلكترونات من اللبوس A إلى اللبوس B <strong>عبر الدارة الخارجية</strong> (والمولد)، ولا تعبر أبدا العازل.`),
    L(R`Exercices 2 et 3 : les courbes sont lues sur des figures imprimées. Le module donne les valeurs lues comme des mesures : $\tau_1=1{,}0\,\text{ms}$ et $\tau_2=2{,}0\,\text{ms}$ (exercice 2) ; $\tau_1\approx0{,}4\,\text{s}$ et $\tau_2\approx1{,}3\,\text{s}$ (exercice 3). Chaque valeur a été contrôlée en plusieurs points de la courbe avec le modèle exponentiel.`,
      R`Exercises 2 and 3: the curves are read off printed figures. The module states the readings as measurements: $\tau_1=1.0\,\text{ms}$ and $\tau_2=2.0\,\text{ms}$ (exercise 2); $\tau_1\approx0.4\,\text{s}$ and $\tau_2\approx1.3\,\text{s}$ (exercise 3). Each value was checked at several points of the curve against the exponential model.`,
      R`التمرينان 2 و3: المنحنيات تقرأ على أشكال مطبوعة. تعطي الوحدة القيم المقروءة كقياسات: $\tau_1=1{,}0\,\text{ms}$ و$\tau_2=2{,}0\,\text{ms}$ (التمرين 2)؛ $\tau_1\approx0{,}4\,\text{s}$ و$\tau_2\approx1{,}3\,\text{s}$ (التمرين 3). وقد روقبت كل قيمة في عدة نقط من المنحنى بالنموذج الأسي.`),
    L(R`Le module ajoute seulement les étapes que le cours laisse implicites : dérivée de $e^{-t/\tau}$, dimension de $RC$, signification de $5\tau$, et résolution de $e^{-x}=k$ avec $\ln$ (nécessaire à l’exercice 4). Aucune notion hors programme.`,
      R`The module only adds the steps the course leaves implicit: derivative of $e^{-t/\tau}$, dimension of $RC$, meaning of $5\tau$, and solving $e^{-x}=k$ with $\ln$ (needed in exercise 4). Nothing outside the syllabus.`,
      R`لا تضيف الوحدة إلا الخطوات التي يتركها الدرس ضمنية: مشتقة $e^{-t/\tau}$، بعد $RC$، معنى $5\tau$، وحل $e^{-x}=k$ بواسطة $\ln$ (اللازم في التمرين 4). لا شيء خارج المقرر.`)
  ];

  // Misconception catalogue: every wrong answer option points to one of these tags.
  S.misconceptions = {
    'armature-charge': L('Charges des armatures mal comprises ($q_A=-q_B$, charge totale nulle, électrons qui traverseraient le diélectrique)', 'Armature charges misunderstood ($q_A=-q_B$, zero total charge, electrons supposedly crossing the dielectric)', 'سوء فهم شحنتي اللبوسين ($q_A=-q_B$، الشحنة الكلية منعدمة، إلكترونات تعبر العازل)'),
    'current-sign': L('Sens ou signe du courant mal relié à la charge ou à la décharge', 'Direction or sign of the current wrongly linked to charging or discharging', 'ربط خاطئ لمنحى أو إشارة التيار بالشحن أو التفريغ'),
    'capacity-def': L('Capacité mal comprise ($C$ qui dépendrait de $u$ ou de $q$, facteurs mal identifiés)', 'Capacitance misunderstood ($C$ supposedly depending on $u$ or $q$, wrong factors)', 'سوء فهم السعة ($C$ تتعلق بـ $u$ أو $q$، عوامل خاطئة)'),
    'units': L('Unité ou préfixe mal converti ($\\mu$F, nF, k$\\Omega$, ms…)', 'Unit or prefix converted wrongly ($\\mu$F, nF, k$\\Omega$, ms…)', 'تحويل خاطئ لوحدة أو بادئة ($\\mu$F، nF، k$\\Omega$، ms…)'),
    'derivative-relation': L('Relation $i=C\\frac{du}{dt}$ mal utilisée (confondre $u$ et sa dérivée)', 'The relation $i=C\\frac{du}{dt}$ misused (confusing $u$ with its derivative)', 'سوء استعمال العلاقة $i=C\\frac{du}{dt}$ (الخلط بين $u$ ومشتقتها)'),
    'series-parallel': L('Formules série et parallèle inversées', 'Series and parallel formulas swapped', 'الخلط بين علاقتي التوالي والتوازي'),
    'additivity': L('Loi d’additivité des tensions ou loi d’Ohm mal appliquée', 'Voltage addition law or Ohm’s law misapplied', 'سوء تطبيق قانون إضافية التوترات أو قانون أوم'),
    'diff-equation': L('Équation différentielle mal écrite (place de $\\tau$, second membre)', 'Differential equation written wrongly (position of $\\tau$, right-hand side)', 'كتابة خاطئة للمعادلة التفاضلية (موضع $\\tau$، الطرف الثاني)'),
    'solution-form': L('Solution ou constantes $A$, $B$, $\\lambda$ mal déterminées', 'Solution or constants $A$, $B$, $\\lambda$ determined wrongly', 'تحديد خاطئ للحل أو للثوابت $A$ و$B$ و$\\lambda$'),
    'tau-reading': L('Lecture de $\\tau$ erronée (63 % et 37 % confondus, tangente mal exploitée)', 'Reading of $\\tau$ wrong (63 % and 37 % mixed up, tangent misused)', 'قراءة خاطئة لـ $\\tau$ (الخلط بين 63 % و37 %، سوء استغلال المماس)'),
    'tau-formula': L('Constante de temps mal exprimée ($\\frac RC$, $\\frac1{RC}$…) ou mal interprétée', 'Time constant written wrongly ($\\frac RC$, $\\frac1{RC}$…) or misread', 'تعبير خاطئ عن ثابتة الزمن ($\\frac RC$، $\\frac1{RC}$…) أو تأويل خاطئ'),
    'regime': L('Régimes transitoire et permanent confondus (durée, valeurs finales)', 'Transient and steady state confused (duration, final values)', 'الخلط بين النظامين الانتقالي والدائم (المدة، القيم النهائية)'),
    'continuity': L('Continuité de $u_c$ et discontinuité de $i$ confondues', 'Continuity of $u_c$ and discontinuity of $i$ confused', 'الخلط بين اتصال $u_c$ وانقطاع $i$'),
    'energy-formula': L('Expression de l’énergie mal retenue (facteur $\\frac12$, carré, $q^2/2C$)', 'Energy expression misremembered (factor $\\frac12$, square, $q^2/2C$)', 'تعبير خاطئ للطاقة (العامل $\\frac12$، المربع، $q^2/2C$)'),
    'exp-log': L('Calcul avec $e$ ou $\\ln$ mal mené', 'Working with $e$ or $\\ln$ done wrongly', 'خطأ في الحساب بـ $e$ أو $\\ln$'),
    'physical-meaning': L('Interprétation physique erronée d’un résultat', 'Wrong physical interpretation of a result', 'تأويل فيزيائي خاطئ لنتيجة'),
    'algebra': L('Erreur de calcul', 'Calculation slip', 'خطأ في الحساب')
  };
})(window.SUITES);
