/* Transmission de puissance (2ᵉ Bac Sciences et Technologies / SM B, Sciences de l'ingénieur): course structure,
   configuration, source notes, misconceptions. Runs on the shared engine in ../suites/app.js. Every concept,
   question and card is pre-authored.
   Source: "Transmission de puissance — le poster maître", bleuupanda, SI 2BAC (need_image/Transmission_poster_bleupanda.pdf). */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });

  S.config = {
    courseId: 'transmission',
    thresholds: { understand: 2 / 3, apply: 1, mastery: 1, challenge: 2 / 3 },
    points: { understand: 10, apply: 15, mastery: 20, challenge: 30, improvement: 5, stagePass: 20, conceptMastered: 50, cardGood: 2, cardHard: 1, recallGood: 3, recallHard: 1 },
    newCardsPerSession: 10,
    storageKey: 'bleuupanda.transmission.v1'
  };

  // "requires" records the logical prerequisites (used for the challenge tips); nothing is locked.
  S.outline = [
    { id: 't1', ready: true, pdf: '§00', requires: [], title: L('La chaîne de puissance', 'The power chain', 'سلسلة القدرة') },
    { id: 't2', ready: true, pdf: '§01', requires: ['t1'], title: L('Vitesses : $V=R\\omega$ et $\\omega=\\frac{\\pi N}{30}$', 'Speeds: $V=R\\omega$ and $\\omega=\\frac{\\pi N}{30}$', 'السرعات: $V=R\\omega$ و$\\omega=\\frac{\\pi N}{30}$') },
    { id: 't3', ready: true, pdf: '§02', requires: ['t2'], title: L('Puissance et couple', 'Power and torque', 'القدرة والمزدوجة') },
    { id: 't4', ready: true, pdf: '§03', requires: ['t3'], title: L('Le rendement', 'Efficiency', 'المردود') },
    { id: 't5', ready: true, pdf: '§04', requires: ['t2'], title: L('Le rapport de transmission', 'The transmission ratio', 'نسبة النقل') },
    { id: 't6', ready: true, pdf: '§04', requires: ['t5'], title: L('Trains à plusieurs étages et sens de rotation', 'Multi-stage trains and direction of rotation', 'المجموعات متعددة الطوابق واتجاه الدوران') },
    { id: 't7', ready: true, pdf: '§04', requires: ['t3', 't4', 't5'], title: L('Le couple de sortie : $C_s=\\frac{\\eta C_e}{r}$', 'Output torque: $C_s=\\frac{\\eta C_e}{r}$', 'مزدوجة الخروج: $C_s=\\frac{\\eta C_e}{r}$') },
    { id: 't8', ready: true, pdf: '§05', requires: ['t5'], title: L('Engrenage cylindrique : dimensions', 'Spur gear: dimensions', 'المسننة الأسطوانية: الأبعاد') },
    { id: 't9', ready: true, pdf: '§05', requires: ['t8'], title: L('Entraxe et calcul des nombres de dents', 'Centre distance and finding the numbers of teeth', 'المسافة بين المحورين وحساب عدد الأسنان') },
    { id: 't10', ready: true, pdf: '§06', requires: ['t6', 't8'], title: L('Les types d’engrenages', 'Types of gears', 'أنواع المسننات') },
    { id: 't11', ready: true, pdf: '§07', requires: ['t2', 't8'], title: L('Transformation de mouvement', 'Motion transformation', 'تحويل الحركة') },
    { id: 't12', ready: true, pdf: '§08', requires: [], title: L('Liaison entre deux solides', 'Joining two parts', 'الربط بين جسمين صلبين') },
    { id: 't13', ready: true, pdf: 'Méthode', requires: ['t4', 't6', 't7', 't11'], title: L('Méthode : étudier une chaîne complète', 'Method: studying a complete chain', 'الطريقة: دراسة سلسلة كاملة') }
  ];

  S.parts = [
    { ids: ['t1', 't2', 't3', 't4'], title: L('A · Grandeurs de la chaîne', 'A · Quantities of the chain', 'أ · مقادير السلسلة'),
      note: L('Ce qui circule dans une chaîne de puissance : vitesse, effort, puissance, et ce qui se perd en route.', 'What flows through a power chain: speed, force or torque, power, and what is lost on the way.', 'ما يمر في سلسلة القدرة: السرعة، والقوة أو المزدوجة، والقدرة، وما يضيع في الطريق.') },
    { ids: ['t5', 't6', 't7'], title: L('B · Le rapport de transmission', 'B · The transmission ratio', 'ب · نسبة النقل'),
      note: L('Comment un réducteur échange de la vitesse contre du couple, étage après étage.', 'How a reducer trades speed for torque, stage after stage.', 'كيف يبادل المخفض السرعة بالمزدوجة، طابقا بعد طابق.') },
    { ids: ['t8', 't9', 't10'], title: L('C · Les engrenages', 'C · Gears', 'ج · المسننات'),
      note: L('Module, nombre de dents, diamètres, entraxe, et le bon engrenage pour chaque disposition d’axes.', 'Module, number of teeth, diameters, centre distance, and the right gear for each axis layout.', 'المعيار، عدد الأسنان، الأقطار، المسافة بين المحورين، والمسننة المناسبة لكل وضعية محاور.') },
    { ids: ['t11', 't12', 't13'], title: L('D · Transformer, lier, conclure', 'D · Transform, join, conclude', 'د · التحويل، الربط، الخلاصة'),
      note: L('Passer de la rotation à la translation, caractériser une liaison, puis enchaîner toute la méthode.', 'Going from rotation to translation, describing a joint, then running the whole method.', 'الانتقال من الدوران إلى الإزاحة، وصف الربط، ثم تطبيق الطريقة كاملة.') }
  ];

  // Course-specific UI strings (the shared strings live in ../suites/i18n.js).
  S.courseUi = {
    fr: { pageTitle: 'Transmission de puissance', title: 'Transmission de puissance', eyebrow: '2ᵉ Bac · Sciences de l’ingénieur', allDone: 'Les 13 concepts sont maîtrisés. Les trois défis de synthèse t’attendent.', footer: 'Cours source : Transmission de puissance, le poster maître (SI 2BAC), bleuupanda' },
    en: { pageTitle: 'Power transmission', title: 'Power transmission', eyebrow: '2nd year Bac · Engineering science', allDone: 'All 13 concepts mastered. The three synthesis challenges are waiting for you.', footer: 'Source course: Transmission de puissance, le poster maître (SI 2BAC), bleuupanda' },
    ar: { pageTitle: 'نقل القدرة', title: 'نقل القدرة', eyebrow: 'الثانية باك · علوم المهندس', allDone: 'أتقنت المفاهيم الـ13. التحديات التركيبية الثلاثة في انتظارك.', footer: 'الدرس المصدر: Transmission de puissance, le poster maître (SI 2BAC)، bleuupanda' }
  };

  // Points the poster leaves implicit or states briefly. Shown on the overview page.
  S.sourceNotes = [
    L(R`§04 : le poster définit $r=\frac{N_s}{N_e}$ (sortie sur entrée). Certains manuels utilisent l’inverse $\frac{N_e}{N_s}$ ; dans ce cours, on garde toujours la convention du poster, donc $r< 1$ pour un réducteur.`,
      R`§04: the poster defines $r=\frac{N_s}{N_e}$ (output over input). Some textbooks use the inverse $\frac{N_e}{N_s}$; this course always keeps the poster’s convention, so $r< 1$ for a reducer.`,
      R`§04: الملصق يعرف $r=\frac{N_s}{N_e}$ (الخروج على الدخول). بعض الكتب تستعمل المقلوب $\frac{N_e}{N_s}$؛ في هذا الدرس نحتفظ دائما باصطلاح الملصق، إذن $r< 1$ بالنسبة للمخفض.`),
    L(R`§04 : le signe $(-1)^n$ sert seulement à trouver le <strong>sens</strong> de rotation de la sortie. Dans $N_s=rN_e$ et $C_s=\frac{\eta C_e}{r}$, on utilise la valeur positive de $r$.`,
      R`§04: the sign $(-1)^n$ only tells the <strong>direction</strong> of the output. In $N_s=rN_e$ and $C_s=\frac{\eta C_e}{r}$, the positive value of $r$ is used.`,
      R`§04: الإشارة $(-1)^n$ تفيد فقط في معرفة <strong>اتجاه</strong> دوران الخروج. في $N_s=rN_e$ و$C_s=\frac{\eta C_e}{r}$ نستعمل القيمة الموجبة لـ $r$.`),
    L(R`§05 : les formules $Z_2=\frac{2a}{m(1+r)}$ (extérieur) et $Z_2=\frac{2a}{m(1-r)}$ (intérieur) supposent $r=\frac{Z_1}{Z_2}$, avec $Z_1$ le pignon menant. Un nombre de dents doit être entier : si le calcul ne donne pas un entier, les données ne sont pas compatibles.`,
      R`§05: the formulas $Z_2=\frac{2a}{m(1+r)}$ (external) and $Z_2=\frac{2a}{m(1-r)}$ (internal) assume $r=\frac{Z_1}{Z_2}$, with $Z_1$ the driving pinion. A number of teeth must be a whole number: if the calculation does not give one, the data are not compatible.`,
      R`§05: الصيغتان $Z_2=\frac{2a}{m(1+r)}$ (خارجي) و$Z_2=\frac{2a}{m(1-r)}$ (داخلي) تفترضان $r=\frac{Z_1}{Z_2}$ حيث $Z_1$ هو الترس القائد. عدد الأسنان يجب أن يكون عددا صحيحا: إذا لم يعط الحساب عددا صحيحا فالمعطيات غير متوافقة.`),
    L(R`§07 : pour une vis à plusieurs filets, le « pas réel » $p$ de la formule $C=n\cdot p$ est l’avance par tour, égale au nombre de filets multiplié par le pas apparent (distance entre deux filets voisins). Avec $N$ en tr/min et $p$ en mm, $V=N\cdot p$ est en mm/min.`,
      R`§07: for a multi-start screw, the “real pitch” $p$ in $C=n\cdot p$ is the lead (advance per turn), equal to the number of starts times the apparent pitch (distance between neighbouring threads). With $N$ in rpm and $p$ in mm, $V=N\cdot p$ is in mm/min.`,
      R`§07: بالنسبة للولب متعدد الخيوط، «الخطوة الحقيقية» $p$ في $C=n\cdot p$ هي التقدم في كل دورة، وتساوي عدد الخيوط مضروبا في الخطوة الظاهرية (المسافة بين خيطين متجاورين). مع $N$ بـ tr/min و$p$ بـ mm تكون $V=N\cdot p$ بـ mm/min.`),
    L(R`§07 : dans le débit de pompe $Q=N\cdot C\cdot\pi R_{piston}^2$, on suppose une pompe à simple effet (un refoulement par tour). L’unité de $Q$ dépend des unités choisies : $N$ en tr/min et longueurs en m donnent des m³/min.`,
      R`§07: the pump flow $Q=N\cdot C\cdot\pi R_{piston}^2$ assumes a single-acting pump (one delivery per turn). The unit of $Q$ follows the chosen units: $N$ in rpm and lengths in m give m³/min.`,
      R`§07: في صبيب المضخة $Q=N\cdot C\cdot\pi R_{piston}^2$ نفترض مضخة أحادية الفعل (دفع واحد في كل دورة). وحدة $Q$ تتبع الوحدات المختارة: $N$ بـ tr/min والأطوال بـ m تعطي m³/min.`),
    L(R`Les exercices et défis de ce cours sont des exercices d’entraînement inventés pour ce module, dans le style du programme. Ce ne sont pas des sujets officiels du baccalauréat.`,
      R`The exercises and challenges in this course are practice exercises written for this module, in the style of the syllabus. They are not official baccalauréat papers.`,
      R`تمارين وتحديات هذا الدرس تمارين تدريبية كتبت لهذه الوحدة على نمط المقرر. ليست مواضيع رسمية للبكالوريا.`)
  ];

  // Misconception catalogue: each wrong option points to one of these.
  S.misconceptions = {
    'rpm-rad': L(R`Oublier de convertir les tr/min en rad/s : $\omega=\frac{\pi N}{30}$ avant tout calcul de $V=R\omega$ ou de $P=C\omega$.`, R`Forgetting to convert rpm into rad/s: $\omega=\frac{\pi N}{30}$ before any calculation of $V=R\omega$ or $P=C\omega$.`, R`نسيان تحويل tr/min إلى rad/s: $\omega=\frac{\pi N}{30}$ قبل أي حساب لـ $V=R\omega$ أو $P=C\omega$.`),
    'mm-m': L(R`Laisser des longueurs en mm dans une formule en unités SI : $V=R\omega$ ou $C=F\cdot R$ demandent $R$ en mètres.`, R`Leaving lengths in mm in an SI formula: $V=R\omega$ or $C=F\cdot R$ need $R$ in metres.`, R`ترك الأطوال بـ mm في صيغة بوحدات النظام الدولي: $V=R\omega$ أو $C=F\cdot R$ تتطلبان $R$ بالمتر.`),
    'diam-radius': L(R`Confondre diamètre et rayon : $R=\frac{D}{2}$, et pour une roue dentée $R=\frac{mZ}{2}$.`, R`Mixing up diameter and radius: $R=\frac{D}{2}$, and for a gear wheel $R=\frac{mZ}{2}$.`, R`الخلط بين القطر والشعاع: $R=\frac{D}{2}$، وبالنسبة لعجلة مسننة $R=\frac{mZ}{2}$.`),
    'formula-swap': L(R`Inverser une relation : par exemple écrire $C=\frac{\omega}{P}$ au lieu de $C=\frac{P}{\omega}$, ou $F=C\cdot R$ au lieu de $F=\frac{C}{R}$. Vérifier par les unités.`, R`Inverting a relation: for example writing $C=\frac{\omega}{P}$ instead of $C=\frac{P}{\omega}$, or $F=C\cdot R$ instead of $F=\frac{C}{R}$. Check with units.`, R`قلب علاقة: مثلا كتابة $C=\frac{\omega}{P}$ بدل $C=\frac{P}{\omega}$، أو $F=C\cdot R$ بدل $F=\frac{C}{R}$. تحقق بالوحدات.`),
    'power-gain': L(R`Croire qu’une transmission peut fournir plus de puissance qu’elle n’en reçoit : toujours $P_s\le P_e$, car $\eta\le1$.`, R`Believing a transmission can deliver more power than it receives: always $P_s\le P_e$, because $\eta\le1$.`, R`الاعتقاد أن النقل يمكن أن يعطي قدرة أكبر مما يستقبل: دائما $P_s\le P_e$ لأن $\eta\le1$.`),
    'eta-inverse': L(R`Appliquer le rendement dans le mauvais sens : $P_s=\eta P_e$ (on perd en allant vers la sortie) et $P_e=\frac{P_s}{\eta}$ (il faut fournir plus à l’entrée).`, R`Applying efficiency the wrong way: $P_s=\eta P_e$ (losses on the way to the output) and $P_e=\frac{P_s}{\eta}$ (more must be supplied at the input).`, R`تطبيق المردود في الاتجاه الخاطئ: $P_s=\eta P_e$ (نخسر في الطريق نحو الخروج) و$P_e=\frac{P_s}{\eta}$ (يجب إعطاء أكثر عند الدخول).`),
    'eta-add': L(R`Additionner les rendements de plusieurs étages : ils se <strong>multiplient</strong>, $\eta_g=\eta_1\times\eta_2\times\cdots$.`, R`Adding the efficiencies of several stages: they <strong>multiply</strong>, $\eta_g=\eta_1\times\eta_2\times\cdots$.`, R`جمع مردودات عدة طوابق: إنها <strong>تضرب</strong>، $\eta_g=\eta_1\times\eta_2\times\cdots$.`),
    'percent': L(R`Utiliser un pourcentage tel quel : $90\,\%$ s’écrit $0{,}9$ dans les calculs.`, R`Using a percentage as it is: $90\,\%$ is written $0.9$ in calculations.`, R`استعمال النسبة المئوية كما هي: $90\,\%$ تكتب $0{,}9$ في الحسابات.`),
    'ratio-inverse': L(R`Inverser le rapport de transmission : $r=\frac{N_s}{N_e}=\frac{Z_e}{Z_s}$ ; les vitesses vont « sortie sur entrée », les dents « entrée sur sortie ».`, R`Inverting the transmission ratio: $r=\frac{N_s}{N_e}=\frac{Z_e}{Z_s}$; speeds go “output over input”, teeth “input over output”.`, R`قلب نسبة النقل: $r=\frac{N_s}{N_e}=\frac{Z_e}{Z_s}$؛ السرعات «خروج على دخول» والأسنان «دخول على خروج».`),
    'ratio-add': L(R`Additionner les rapports de plusieurs étages : ils se multiplient, $r_g=r_1\times r_2\times\cdots$.`, R`Adding the ratios of several stages: they multiply, $r_g=r_1\times r_2\times\cdots$.`, R`جمع نسب عدة طوابق: إنها تضرب، $r_g=r_1\times r_2\times\cdots$.`),
    'reducer-torque': L(R`Penser qu’un réducteur réduit aussi le couple : il réduit la vitesse et <strong>augmente</strong> le couple, $C_s=\frac{\eta C_e}{r}$ avec $r< 1$.`, R`Thinking a reducer also reduces torque: it reduces speed and <strong>increases</strong> torque, $C_s=\frac{\eta C_e}{r}$ with $r< 1$.`, R`الاعتقاد أن المخفض يخفض المزدوجة أيضا: إنه يخفض السرعة و<strong>يزيد</strong> المزدوجة، $C_s=\frac{\eta C_e}{r}$ مع $r< 1$.`),
    'sign-contact': L(R`Se tromper sur le sens : un contact <strong>extérieur</strong> inverse le sens, un contact <strong>intérieur</strong> le conserve ; on compte seulement les contacts extérieurs dans $(-1)^n$.`, R`Getting the direction wrong: an <strong>external</strong> contact reverses it, an <strong>internal</strong> contact keeps it; only external contacts count in $(-1)^n$.`, R`الخطأ في الاتجاه: التماس <strong>الخارجي</strong> يعكس الاتجاه، والتماس <strong>الداخلي</strong> يحافظ عليه؛ نعد التماسات الخارجية فقط في $(-1)^n$.`),
    'gear-formula': L(R`Mélanger les formules de denture : $d=mZ$, $p=\pi m$, $h_a=m$, $h_f=1{,}25m$, $d_a=d+2m$, $d_f=d-2{,}5m$.`, R`Mixing up the tooth formulas: $d=mZ$, $p=\pi m$, $h_a=m$, $h_f=1.25m$, $d_a=d+2m$, $d_f=d-2.5m$.`, R`الخلط بين صيغ التسنين: $d=mZ$ و$p=\pi m$ و$h_a=m$ و$h_f=1{,}25m$ و$d_a=d+2m$ و$d_f=d-2{,}5m$.`),
    'module-mismatch': L(R`Oublier que deux roues ne s’engrènent que si elles ont le <strong>même module</strong>.`, R`Forgetting that two wheels mesh only if they have the <strong>same module</strong>.`, R`نسيان أن عجلتين لا تتعاشقان إلا إذا كان لهما <strong>نفس المعيار</strong>.`),
    'entraxe-type': L(R`Utiliser la mauvaise formule d’entraxe : $a=\frac{m(Z_1+Z_2)}{2}$ pour un contact extérieur, $a=\frac{m(Z_2-Z_1)}{2}$ pour un contact intérieur.`, R`Using the wrong centre-distance formula: $a=\frac{m(Z_1+Z_2)}{2}$ for an external contact, $a=\frac{m(Z_2-Z_1)}{2}$ for an internal one.`, R`استعمال صيغة المسافة الخاطئة: $a=\frac{m(Z_1+Z_2)}{2}$ للتماس الخارجي و$a=\frac{m(Z_2-Z_1)}{2}$ للتماس الداخلي.`),
    'gear-type': L(R`Confondre les types d’engrenages : axes parallèles (droit, hélicoïdal, intérieur), axes concourants (conique), axes orthogonaux non concourants (roue et vis sans fin), rotation ↔ translation (pignon-crémaillère).`, R`Mixing up gear types: parallel axes (spur, helical, internal), intersecting axes (bevel), orthogonal non-intersecting axes (worm and wheel), rotation ↔ translation (rack and pinion).`, R`الخلط بين أنواع المسننات: محاور متوازية (مستقيمة، حلزونية، داخلية)، محاور متقاطعة (مخروطية)، محاور متعامدة غير متقاطعة (عجلة ولولب لا نهائي)، دوران ↔ إزاحة (ترس وجريدة مسننة).`),
    'transform': L(R`Se tromper de formule de course : vis-écrou $C=n\cdot p$, pignon-crémaillère $C=n\pi mZ$, excentrique $C=2e$, bielle-manivelle $C=2R$.`, R`Using the wrong stroke formula: screw and nut $C=n\cdot p$, rack and pinion $C=n\pi mZ$, eccentric $C=2e$, crank and connecting rod $C=2R$.`, R`الخطأ في صيغة الشوط: لولب وصامولة $C=n\cdot p$، ترس وجريدة $C=n\pi mZ$، لامركزي $C=2e$، ذراع ومرفق $C=2R$.`),
    'link-criteria': L(R`Confondre les critères d’une liaison : démontable veut dire « on sépare sans détériorer » ; par obstacle veut dire « une forme empêche le mouvement » ; indirecte veut dire « avec un élément intermédiaire ».`, R`Mixing up the criteria of a joint: removable means “separated without damage”; by obstacle means “a shape blocks the motion”; indirect means “with an intermediate part”.`, R`الخلط بين معايير الربط: قابل للفك يعني «نفصل دون إتلاف»؛ بالعائق يعني «شكل يمنع الحركة»؛ غير مباشر يعني «بعنصر وسيط».`),
    'chain-order': L(R`Mal enchaîner la méthode : on calcule d’abord les vitesses ($r$), puis les puissances ($\eta$), et seulement ensuite le couple $C_s=\frac{P_s}{\omega_s}$.`, R`Running the method in the wrong order: first speeds ($r$), then powers ($\eta$), and only then the torque $C_s=\frac{P_s}{\omega_s}$.`, R`ترتيب الطريقة بشكل خاطئ: نحسب أولا السرعات ($r$)، ثم القدرات ($\eta$)، وبعدها فقط المزدوجة $C_s=\frac{P_s}{\omega_s}$.`)
  };
})(window.SUITES);
