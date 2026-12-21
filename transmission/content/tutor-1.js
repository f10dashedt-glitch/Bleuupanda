/* Transmission de puissance · "Je ne comprends pas" tutor help, part 1: shared helpers and t1–t4.
   Data only, read by ../suites/tutor.js through S.tutor[questionId].
   Each entry gives two hints, guided steps with a self-check, and a method note. Common mistakes are the course's
   misconception labels for the question's wrong options; the complete correction is the question's worked
   explanation followed by the method note. Hints and steps never quote the correct option. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  S.tutor = S.tutor || {};
  /* Pure recall questions (a definition or formula quoted from the course): the course text is their explanation. */
  S.tutorExcluded = ['t1-u1', 't2-u1', 't3-u1', 't4-u1', 't5-u1', 't6-u1', 't7-u1', 't8-u1', 't9-u1', 't10-u1',
    't11-u1', 't12-u1', 't13-u1'];
  S.tutorAdd = S.tutorAdd || function (id, hints, steps, note) {
    let q = null;
    Object.keys(S.concepts).forEach((c) => ['understand', 'apply', 'mastery'].forEach((s) => S.concepts[c].stages[s].forEach((x) => { if (x.id === id) q = x; })));
    (S.challenges || []).forEach((ch) => ch.questions.forEach((x) => { if (x.id === id) q = x; }));
    if (!q) throw new Error('tutor: no question ' + id);
    const tags = [...new Set(q.options.map((o) => o.mis).filter(Boolean))];
    const sol = {}, ANS = { fr: 'Réponse :', en: 'Answer:', ar: 'الجواب:' };
    ['fr', 'en', 'ar'].forEach((l) => { sol[l] = `<p>${q.explanation[l]}</p>` + (note ? `<p>${note[l]}</p>` : '') + `<p><strong>${ANS[l]}</strong> ${q.options[q.answer].t[l]}</p>`; });
    S.tutor[id] = {
      hints,
      guidedSteps: steps.map(([goal, text, cq, ca]) => ({ goal, text, check: cq ? { q: cq, a: ca } : undefined })),
      commonMistakes: tags.map((t) => S.misconceptions[t]).filter(Boolean),
      completeSolution: sol
    };
  };
  const add = S.tutorAdd;
  /* Method notes shared by several questions. */
  S.tutorM = S.tutorM || {
    chain: L(R`Méthode : la puissance va du moteur au récepteur en perdant un peu à chaque élément. On écrit toujours $P_s=\eta P_e$, $P_p=P_e-P_s=(1-\eta)P_e$, et on vérifie que $P_s\le P_e$.`, R`Method: power goes from the motor to the receiver, losing a little at each component. Always write $P_s=\eta P_e$, $P_p=P_e-P_s=(1-\eta)P_e$, and check that $P_s\le P_e$.`, R`الطريقة: القدرة تنتقل من المحرك إلى المستقبل وتضيع قليلا في كل عنصر. نكتب دائما $P_s=\eta P_e$ و$P_p=P_e-P_s=(1-\eta)P_e$ ونتحقق من أن $P_s\le P_e$.`),
    speed: L(R`Méthode : convertir d’abord ($\omega=\frac{\pi N}{30}$, $R=\frac{D}{2}$ en m), puis appliquer $V=R\omega$. Retour aux tr/min : $N=\frac{30\omega}{\pi}$.`, R`Method: convert first ($\omega=\frac{\pi N}{30}$, $R=\frac{D}{2}$ in m), then apply $V=R\omega$. Back to rpm: $N=\frac{30\omega}{\pi}$.`, R`الطريقة: نحول أولا ($\omega=\frac{\pi N}{30}$ و$R=\frac{D}{2}$ بالمتر) ثم نطبق $V=R\omega$. للرجوع إلى tr/min: $N=\frac{30\omega}{\pi}$.`),
    power: L(R`Méthode : choisir $P=FV$ (translation) ou $P=C\omega$ (rotation), isoler l’inconnue, puis contrôler l’unité obtenue (W, N, N·m, rad/s). Pour un couple : $C=F\cdot R$ avec $R$ en mètres.`, R`Method: choose $P=FV$ (translation) or $P=C\omega$ (rotation), isolate the unknown, then check the unit obtained (W, N, N·m, rad/s). For a torque: $C=F\cdot R$ with $R$ in metres.`, R`الطريقة: نختار $P=FV$ (إزاحة) أو $P=C\omega$ (دوران)، نعزل المجهول، ثم نراقب الوحدة المحصل عليها (W، N، N·m، rad/s). بالنسبة للعزم: $C=F\cdot R$ مع $R$ بالمتر.`),
    eta: L(R`Méthode : écrire $\eta$ en décimal, multiplier les rendements des étages en série ($\eta_g=\prod\eta_i$), puis $P_s=\eta_gP_e$ vers la sortie ou $P_e=\frac{P_s}{\eta_g}$ vers l’entrée.`, R`Method: write $\eta$ as a decimal, multiply the efficiencies of the stages in series ($\eta_g=\prod\eta_i$), then $P_s=\eta_gP_e$ towards the output or $P_e=\frac{P_s}{\eta_g}$ towards the input.`, R`الطريقة: نكتب $\eta$ عددا عشريا، ونضرب مردودات الطوابق على التوالي ($\eta_g=\prod\eta_i$)، ثم $P_s=\eta_gP_e$ نحو الخروج أو $P_e=\frac{P_s}{\eta_g}$ نحو الدخول.`)
  };
  const M = S.tutorM;
  const G = {
    conv: L('convertir les unités', 'convert the units', 'تحويل الوحدات'),
    form: L('choisir la formule', 'choose the formula', 'اختيار الصيغة'),
    calc: L('calculer', 'compute', 'الحساب'),
    check: L('contrôler le résultat', 'check the result', 'مراقبة النتيجة'),
    idf: L('identifier les données', 'identify the data', 'تحديد المعطيات'),
    concl: L('conclure', 'conclude', 'الاستنتاج')
  };
  S.tutorG = G;

  /* ───── t1 ───── */
  add('t1-u2',
    [L('La puissance perdue est ce qui entre mais ne sort pas.', 'The power lost is what goes in but does not come out.', 'القدرة الضائعة هي ما يدخل ولا يخرج.'),
     L('Fais une soustraction, dans le bon ordre.', 'Do a subtraction, in the right order.', 'قم بطرح، بالترتيب الصحيح.')],
    [[G.form, L(R`$P_p=P_e-P_s$ : entrée moins sortie.`, R`$P_p=P_e-P_s$: input minus output.`, R`$P_p=P_e-P_s$: الدخول ناقص الخروج.`),
      L('Une puissance perdue peut-elle être négative ?', 'Can a power lost be negative?', 'هل يمكن أن تكون القدرة الضائعة سالبة؟'), L('Non, car $P_s\\le P_e$.', 'No, because $P_s\\le P_e$.', 'لا، لأن $P_s\\le P_e$.')],
     [G.calc, L('Remplace $P_e=2000$ W et $P_s=1600$ W.', 'Substitute $P_e=2000$ W and $P_s=1600$ W.', 'عوض $P_e=2000$ W و$P_s=1600$ W.')]],
    M.chain);
  add('t1-u3',
    [L('Pense aux frottements dans une transmission réelle.', 'Think about friction in a real transmission.', 'فكر في الاحتكاكات في نقل حقيقي.'),
     L('Que devient l’énergie perdue par frottement ?', 'What becomes of the energy lost to friction?', 'ماذا تصبح الطاقة الضائعة بالاحتكاك؟')],
    [[G.idf, L('Dans une machine réelle, les pertes $P_p$ sont strictement positives.', 'In a real machine, the losses $P_p$ are strictly positive.', 'في آلة حقيقية الضياعات $P_p$ موجبة قطعا.'),
      L('Que vaut $\\eta$ pour une machine réelle ?', 'What is $\\eta$ for a real machine?', 'كم يساوي $\\eta$ لآلة حقيقية؟'), L('Strictement moins que $1$.', 'Strictly less than $1$.', 'أصغر قطعا من $1$.')],
     [G.concl, L('Compare $P_s=P_e-P_p$ avec $P_e$ quand $P_p>0$.', 'Compare $P_s=P_e-P_p$ with $P_e$ when $P_p>0$.', 'قارن $P_s=P_e-P_p$ مع $P_e$ عندما $P_p>0$.')]],
    M.chain);
  add('t1-a1',
    [L('Convertis d’abord les kW en W.', 'First convert kW into W.', 'حول أولا kW إلى W.'),
     L('La part perdue est $1-\\eta$, pas $\\eta$.', 'The share lost is $1-\\eta$, not $\\eta$.', 'الحصة الضائعة هي $1-\\eta$ وليس $\\eta$.')],
    [[G.conv, L('$1{,}2$ kW $=1200$ W.', '$1.2$ kW $=1200$ W.', '$1{,}2$ kW $=1200$ W.'),
      L('Quelle fraction de la puissance est perdue ?', 'What fraction of the power is lost?', 'ما الجزء الضائع من القدرة؟'), L('$1-0{,}75=0{,}25$.', '$1-0.75=0.25$.', '$1-0{,}75=0{,}25$.')],
     [G.calc, L('Multiplie cette fraction par $P_e$.', 'Multiply that fraction by $P_e$.', 'اضرب هذا الجزء في $P_e$.')]],
    M.chain);
  add('t1-a2',
    [L('C’est une rotation : quelle formule de puissance ?', 'It is a rotation: which power formula?', 'إنه دوران: أي صيغة للقدرة؟'),
     L('Les unités sont déjà SI : N·m et rad/s.', 'The units are already SI: N·m and rad/s.', 'الوحدات أصلا من النظام الدولي: N·m وrad/s.')],
    [[G.form, L('$P_e=C_m\\,\\omega_m$.', '$P_e=C_m\\,\\omega_m$.', '$P_e=C_m\\,\\omega_m$.'),
      L('N·m $\\times$ rad/s donne quelle unité ?', 'N·m $\\times$ rad/s gives which unit?', 'N·m $\\times$ rad/s تعطي أي وحدة؟'), L('Des watts.', 'Watts.', 'الواط.')],
     [G.calc, L('Multiplie $10$ par $100$.', 'Multiply $10$ by $100$.', 'اضرب $10$ في $100$.')]],
    M.power);
  add('t1-m1',
    [L('Trouve d’abord la puissance de sortie.', 'First find the output power.', 'أوجد أولا قدرة الخروج.'),
     L('Le rendement est sortie sur entrée.', 'Efficiency is output over input.', 'المردود هو الخروج على الدخول.')],
    [[G.calc, L('$P_s=P_e-P_p=5000-750$.', '$P_s=P_e-P_p=5000-750$.', '$P_s=P_e-P_p=5000-750$.'),
      L('Que vaut $P_s$ ?', 'What is $P_s$?', 'كم تساوي $P_s$؟'), L('$4250$ W.', '$4250$ W.', '$4250$ W.')],
     [G.concl, L('Divise $P_s$ par $P_e$ et vérifie que le résultat est entre $0$ et $1$.', 'Divide $P_s$ by $P_e$ and check the result is between $0$ and $1$.', 'اقسم $P_s$ على $P_e$ وتحقق من أن النتيجة بين $0$ و$1$.')]],
    M.eta);
  add('t1-m2',
    [L('Le récepteur se déplace en translation : $P_s=F_sV_s$.', 'The receiver moves in translation: $P_s=F_sV_s$.', 'المستقبل يتحرك بالإزاحة: $P_s=F_sV_s$.'),
     L('On remonte vers le moteur : il doit fournir plus que $P_s$.', 'Go back up towards the motor: it must supply more than $P_s$.', 'نصعد نحو المحرك: يجب أن يعطي أكثر من $P_s$.')],
    [[G.calc, L('$P_s=2000\\times0{,}5$.', '$P_s=2000\\times0.5$.', '$P_s=2000\\times0{,}5$.'),
      L('Que vaut $P_s$ ?', 'What is $P_s$?', 'كم تساوي $P_s$؟'), L('$1000$ W.', '$1000$ W.', '$1000$ W.')],
     [G.form, L('Pour remonter : $P_e=\\frac{P_s}{\\eta}$. Divise par $0{,}8$.', 'Going back up: $P_e=\\frac{P_s}{\\eta}$. Divide by $0.8$.', 'للصعود: $P_e=\\frac{P_s}{\\eta}$. اقسم على $0{,}8$.')]],
    M.eta);

  /* ───── t2 ───── */
  add('t2-u2',
    [L('Une fréquence en tr/min doit être convertie.', 'A frequency in rpm must be converted.', 'التردد بـ tr/min يجب تحويله.'),
     L('Utilise $\\omega=\\frac{\\pi N}{30}$.', 'Use $\\omega=\\frac{\\pi N}{30}$.', 'استعمل $\\omega=\\frac{\\pi N}{30}$.')],
    [[G.calc, L('$\\frac{1500}{30}=50$, donc $\\omega=50\\times\\pi$.', '$\\frac{1500}{30}=50$, so $\\omega=50\\times\\pi$.', '$\\frac{1500}{30}=50$ إذن $\\omega=50\\times\\pi$.'),
      L('Combien vaut $\\pi$ environ ?', 'What is $\\pi$ roughly?', 'كم يساوي $\\pi$ تقريبا؟'), L('$3{,}1416$.', '$3.1416$.', '$3{,}1416$.')],
     [G.check, L('Un résultat de $1500$ ou de $25$ signale une conversion oubliée ou incomplète.', 'A result of $1500$ or $25$ signals a forgotten or incomplete conversion.', 'نتيجة $1500$ أو $25$ تدل على تحويل منسي أو ناقص.')]],
    M.speed);
  add('t2-u3',
    [L('$V=R\\omega$ est une formule du système international.', '$V=R\\omega$ is an SI formula.', '$V=R\\omega$ صيغة من النظام الدولي.'),
     L('Quelles sont les unités SI d’une longueur et d’une vitesse angulaire ?', 'What are the SI units of a length and an angular speed?', 'ما وحدات النظام الدولي للطول وللسرعة الزاوية؟')],
    [[G.conv, L('Longueur : le mètre. Vitesse angulaire : le rad/s.', 'Length: the metre. Angular speed: rad/s.', 'الطول: المتر. السرعة الزاوية: rad/s.'),
      L('$R$ est-il le rayon ou le diamètre ?', 'Is $R$ the radius or the diameter?', 'هل $R$ الشعاع أم القطر؟'), L('Le rayon.', 'The radius.', 'الشعاع.')],
     [G.concl, L('Garde la proposition qui respecte ces trois points.', 'Keep the option that respects these three points.', 'احتفظ بالاقتراح الذي يحترم هذه النقاط الثلاث.')]],
    M.speed);
  add('t2-a1',
    [L('On va des rad/s vers les tr/min.', 'We go from rad/s to rpm.', 'ننتقل من rad/s إلى tr/min.'),
     L('$N=\\frac{30\\omega}{\\pi}$.', '$N=\\frac{30\\omega}{\\pi}$.', '$N=\\frac{30\\omega}{\\pi}$.')],
    [[G.calc, L('Dans $\\frac{30\\times20\\pi}{\\pi}$, les $\\pi$ se simplifient.', 'In $\\frac{30\\times20\\pi}{\\pi}$, the $\\pi$ cancel.', 'في $\\frac{30\\times20\\pi}{\\pi}$ يختزل $\\pi$.'),
      L('Que reste-t-il ?', 'What is left?', 'ماذا يبقى؟'), L('$30\\times20$.', '$30\\times20$.', '$30\\times20$.')],
     [G.check, L('Contrôle : reconvertis ton résultat avec $\\omega=\\frac{\\pi N}{30}$, tu dois retrouver $20\\pi$.', 'Check: convert your result back with $\\omega=\\frac{\\pi N}{30}$; you must get $20\\pi$.', 'تحقق: أعد تحويل نتيجتك بـ $\\omega=\\frac{\\pi N}{30}$؛ يجب أن تجد $20\\pi$.')]],
    M.speed);
  add('t2-a2',
    [L('Deux conversions : $N$ en rad/s, $D$ en rayon en mètres.', 'Two conversions: $N$ into rad/s, $D$ into a radius in metres.', 'تحويلان: $N$ إلى rad/s و$D$ إلى شعاع بالمتر.'),
     L('Puis $V=R\\omega$.', 'Then $V=R\\omega$.', 'ثم $V=R\\omega$.')],
    [[G.conv, L('$\\omega=\\frac{\\pi\\times300}{30}=10\\pi$ rad/s.', '$\\omega=\\frac{\\pi\\times300}{30}=10\\pi$ rad/s.', '$\\omega=\\frac{\\pi\\times300}{30}=10\\pi$ rad/s.'),
      L('Que vaut $R$ en mètres ?', 'What is $R$ in metres?', 'كم يساوي $R$ بالمتر؟'), L('$\\frac{400}{2}=200$ mm $=0{,}2$ m.', '$\\frac{400}{2}=200$ mm $=0.2$ m.', '$\\frac{400}{2}=200$ mm $=0{,}2$ m.')],
     [G.calc, L('Multiplie $0{,}2$ par $10\\pi$.', 'Multiply $0.2$ by $10\\pi$.', 'اضرب $0{,}2$ في $10\\pi$.')]],
    M.speed);
  add('t2-m1',
    [L('On connaît $V$ et on cherche la rotation : $\\omega=\\frac{V}{R}$.', 'We know $V$ and seek the rotation: $\\omega=\\frac{V}{R}$.', 'نعرف $V$ ونبحث عن الدوران: $\\omega=\\frac{V}{R}$.'),
     L('Le rayon du tambour est la moitié de $200$ mm, en mètres.', 'The drum radius is half of $200$ mm, in metres.', 'شعاع الأسطوانة نصف $200$ mm بالمتر.')],
    [[G.calc, L('$R=0{,}1$ m, donc $\\omega=\\frac{0{,}5}{0{,}1}$.', '$R=0.1$ m, so $\\omega=\\frac{0.5}{0.1}$.', '$R=0{,}1$ m إذن $\\omega=\\frac{0{,}5}{0{,}1}$.'),
      L('Que vaut $\\omega$ ?', 'What is $\\omega$?', 'كم تساوي $\\omega$؟'), L('$5$ rad/s.', '$5$ rad/s.', '$5$ rad/s.')],
     [G.conv, L('Convertis en tr/min avec $N=\\frac{30\\omega}{\\pi}$.', 'Convert to rpm with $N=\\frac{30\\omega}{\\pi}$.', 'حول إلى tr/min بـ $N=\\frac{30\\omega}{\\pi}$.')]],
    M.speed);
  add('t2-m2',
    [L('Commence par la vitesse du robot : $V=\\frac{d}{\\Delta t}$.', 'Start with the robot’s speed: $V=\\frac{d}{\\Delta t}$.', 'ابدأ بسرعة الروبوت: $V=\\frac{d}{\\Delta t}$.'),
     L('Sans glissement, la vitesse du robot est celle de la périphérie des roues.', 'Without slipping, the robot’s speed is the speed of the wheels’ rim.', 'دون انزلاق، سرعة الروبوت هي سرعة محيط العجلات.')],
    [[G.calc, L('$V=\\frac{120}{15}=8$ m/s, puis $\\omega=\\frac{V}{R}=\\frac{8}{0{,}32}$.', '$V=\\frac{120}{15}=8$ m/s, then $\\omega=\\frac{V}{R}=\\frac{8}{0.32}$.', '$V=\\frac{120}{15}=8$ m/s ثم $\\omega=\\frac{V}{R}=\\frac{8}{0{,}32}$.'),
      L('Que vaut $\\omega$ ?', 'What is $\\omega$?', 'كم تساوي $\\omega$؟'), L('$25$ rad/s.', '$25$ rad/s.', '$25$ rad/s.')],
     [G.conv, L('Passe en tr/min : multiplie par $30$ et divise par $\\pi$.', 'Go to rpm: multiply by $30$ and divide by $\\pi$.', 'انتقل إلى tr/min: اضرب في $30$ واقسم على $\\pi$.')]],
    M.speed);

  /* ───── t3 ───── */
  add('t3-u2',
    [L('Rotation : $P=C\\omega$.', 'Rotation: $P=C\\omega$.', 'دوران: $P=C\\omega$.'),
     L('Les unités sont déjà N·m et rad/s.', 'The units are already N·m and rad/s.', 'الوحدات أصلا N·m وrad/s.')],
    [[G.calc, L('Multiplie $20$ par $50$.', 'Multiply $20$ by $50$.', 'اضرب $20$ في $50$.'),
      L('Quelle unité obtient-on ?', 'Which unit do you get?', 'أي وحدة نحصل عليها؟'), L('Des watts.', 'Watts.', 'الواط.')]],
    M.power);
  add('t3-u3',
    [L('Pars de $C=F\\cdot R$.', 'Start from $C=F\\cdot R$.', 'انطلق من $C=F\\cdot R$.'),
     L('Pour isoler $F$, que fais-tu de $R$ ?', 'To isolate $F$, what do you do with $R$?', 'لعزل $F$، ماذا تفعل بـ $R$؟')],
    [[G.form, L('On divise les deux membres de $C=FR$ par $R$.', 'Divide both sides of $C=FR$ by $R$.', 'نقسم طرفي $C=FR$ على $R$.'),
      L('Quelle unité doit avoir le résultat ?', 'What unit must the result have?', 'أي وحدة يجب أن تكون للنتيجة؟'), L('Des newtons : N·m $\\div$ m.', 'Newtons: N·m $\\div$ m.', 'النيوتن: N·m $\\div$ m.')],
     [G.check, L('Élimine les propositions dont l’unité n’est pas le newton, ou qui utilisent un diamètre.', 'Rule out options whose unit is not the newton, or that use a diameter.', 'استبعد الاقتراحات التي وحدتها ليست النيوتن أو التي تستعمل قطرا.')]],
    M.power);
  add('t3-a1',
    [L('$C=\\frac{P}{\\omega}$, avec $\\omega$ en rad/s et $P$ en W.', '$C=\\frac{P}{\\omega}$, with $\\omega$ in rad/s and $P$ in W.', '$C=\\frac{P}{\\omega}$ مع $\\omega$ بـ rad/s و$P$ بـ W.'),
     L('Commence par convertir $1500$ tr/min.', 'Start by converting $1500$ rpm.', 'ابدأ بتحويل $1500$ tr/min.')],
    [[G.conv, L('$\\omega=50\\pi\\approx157{,}1$ rad/s et $P=3000$ W.', '$\\omega=50\\pi\\approx157.1$ rad/s and $P=3000$ W.', '$\\omega=50\\pi\\approx157{,}1$ rad/s و$P=3000$ W.'),
      L('Faut-il multiplier ou diviser $P$ par $\\omega$ ?', 'Should $P$ be multiplied or divided by $\\omega$?', 'هل نضرب $P$ في $\\omega$ أم نقسم؟'), L('Diviser.', 'Divide.', 'نقسم.')],
     [G.calc, L('Calcule $\\frac{3000}{157{,}1}$.', 'Compute $\\frac{3000}{157.1}$.', 'احسب $\\frac{3000}{157{,}1}$.')]],
    M.power);
  add('t3-a2',
    [L('$F=\\frac{C}{R}$.', '$F=\\frac{C}{R}$.', '$F=\\frac{C}{R}$.'),
     L('$R$ doit être en mètres.', '$R$ must be in metres.', '$R$ يجب أن يكون بالمتر.')],
    [[G.conv, L('$60$ mm $=0{,}06$ m.', '$60$ mm $=0.06$ m.', '$60$ mm $=0{,}06$ m.'),
      L('Est-ce un rayon ou un diamètre ?', 'Is it a radius or a diameter?', 'هل هو شعاع أم قطر؟'), L('Un rayon, l’énoncé le dit.', 'A radius, the statement says so.', 'شعاع، النص يقول ذلك.')],
     [G.calc, L('Calcule $\\frac{12}{0{,}06}$.', 'Compute $\\frac{12}{0.06}$.', 'احسب $\\frac{12}{0{,}06}$.')]],
    M.power);
  add('t3-m1',
    [L('Le bras de levier est le rayon primitif $\\frac{mZ}{2}$.', 'The lever arm is the pitch radius $\\frac{mZ}{2}$.', 'الذراع هو الشعاع الابتدائي $\\frac{mZ}{2}$.'),
     L('Il est en mm : convertis-le.', 'It is in mm: convert it.', 'إنه بـ mm: حوله.')],
    [[G.calc, L('$R=\\frac{2\\times30}{2}=30$ mm.', '$R=\\frac{2\\times30}{2}=30$ mm.', '$R=\\frac{2\\times30}{2}=30$ mm.'),
      L('Combien de mètres ?', 'How many metres?', 'كم مترا؟'), L('$0{,}03$ m.', '$0.03$ m.', '$0{,}03$ m.')],
     [G.form, L('Applique $C=F\\cdot R$ avec $F=500$ N.', 'Apply $C=F\\cdot R$ with $F=500$ N.', 'طبق $C=F\\cdot R$ مع $F=500$ N.')]],
    M.power);
  add('t3-m2',
    [L('Le couple sur le tambour vient de la force du câble et du rayon du tambour.', 'The torque on the drum comes from the cable force and the drum radius.', 'العزم على الأسطوانة يأتي من قوة الحبل وشعاع الأسطوانة.'),
     L('La vitesse $V$ ne sert qu’au contrôle.', 'The speed $V$ is only for checking.', 'السرعة $V$ تفيد فقط في المراقبة.')],
    [[G.conv, L('$D=250$ mm, donc $R=125$ mm $=0{,}125$ m.', '$D=250$ mm, so $R=125$ mm $=0.125$ m.', '$D=250$ mm إذن $R=125$ mm $=0{,}125$ m.'),
      L('Quelle formule relie $C$, $F$ et $R$ ?', 'Which formula links $C$, $F$ and $R$?', 'أي صيغة تربط $C$ و$F$ و$R$؟'), L('$C=F\\cdot R$.', '$C=F\\cdot R$.', '$C=F\\cdot R$.')],
     [G.check, L('Vérifie ensuite que $C\\omega$ redonne $FV=1200$ W, avec $\\omega=\\frac{V}{R}$.', 'Then check that $C\\omega$ gives back $FV=1200$ W, with $\\omega=\\frac{V}{R}$.', 'تحقق بعد ذلك من أن $C\\omega$ تعطي $FV=1200$ W مع $\\omega=\\frac{V}{R}$.')]],
    M.power);

  /* ───── t4 ───── */
  add('t4-u2',
    [L('Écris $90\\,\\%$ en décimal.', 'Write $90\\,\\%$ as a decimal.', 'اكتب $90\\,\\%$ عددا عشريا.'),
     L('Vers la sortie, on multiplie par $\\eta$.', 'Towards the output, multiply by $\\eta$.', 'نحو الخروج نضرب في $\\eta$.')],
    [[G.conv, L('$90\\,\\%=0{,}9$ et $2$ kW $=2000$ W.', '$90\\,\\%=0.9$ and $2$ kW $=2000$ W.', '$90\\,\\%=0{,}9$ و$2$ kW $=2000$ W.'),
      L('La sortie peut-elle dépasser $2000$ W ?', 'Can the output exceed $2000$ W?', 'هل يمكن أن يتجاوز الخروج $2000$ W؟'), L('Non.', 'No.', 'لا.')],
     [G.calc, L('Calcule $0{,}9\\times2000$.', 'Compute $0.9\\times2000$.', 'احسب $0{,}9\\times2000$.')]],
    M.eta);
  add('t4-u3',
    [L('Le second étage ne reçoit que ce que le premier lui laisse.', 'The second stage only receives what the first leaves it.', 'الطابق الثاني لا يستقبل إلا ما يتركه له الأول.'),
     L('« Une fraction d’une fraction » : on multiplie.', '“A fraction of a fraction”: multiply.', '«جزء من جزء»: نضرب.')],
    [[G.calc, L('Avec $1000$ W en entrée : $900$ W après l’étage 1, puis $0{,}8\\times900$ après l’étage 2.', 'With $1000$ W in: $900$ W after stage 1, then $0.8\\times900$ after stage 2.', 'مع $1000$ W في الدخول: $900$ W بعد الطابق 1 ثم $0{,}8\\times900$ بعد الطابق 2.'),
      L('Quelle fraction des $1000$ W reste-t-il ?', 'What fraction of the $1000$ W remains?', 'أي جزء من $1000$ W يبقى؟'), L('$\\frac{720}{1000}$.', '$\\frac{720}{1000}$.', '$\\frac{720}{1000}$.')],
     [G.concl, L('Ce rapport est le rendement global ; il est plus petit que chacun des deux rendements.', 'This ratio is the overall efficiency; it is smaller than each of the two efficiencies.', 'هذه النسبة هي المردود الإجمالي؛ إنها أصغر من كل من المردودين.')]],
    M.eta);
  add('t4-a1',
    [L('On remonte de la sortie vers l’entrée.', 'We go back from the output to the input.', 'نصعد من الخروج نحو الدخول.'),
     L('L’entrée doit être plus grande que la sortie.', 'The input must be larger than the output.', 'الدخول يجب أن يكون أكبر من الخروج.')],
    [[G.form, L('$P_s=\\eta P_e$, donc $P_e=\\frac{P_s}{\\eta}$.', '$P_s=\\eta P_e$, so $P_e=\\frac{P_s}{\\eta}$.', '$P_s=\\eta P_e$ إذن $P_e=\\frac{P_s}{\\eta}$.'),
      L('Diviser par $0{,}9$ augmente-t-il ou diminue-t-il le nombre ?', 'Does dividing by $0.9$ increase or decrease the number?', 'هل القسمة على $0{,}9$ تزيد العدد أم تنقصه؟'), L('Elle l’augmente.', 'It increases it.', 'تزيده.')],
     [G.calc, L('Calcule $\\frac{1350}{0{,}9}$.', 'Compute $\\frac{1350}{0.9}$.', 'احسب $\\frac{1350}{0{,}9}$.')]],
    M.eta);
  add('t4-a2',
    [L('Trois étages en série : on multiplie les trois rendements.', 'Three stages in series: multiply the three efficiencies.', 'ثلاثة طوابق على التوالي: نضرب المردودات الثلاثة.'),
     L('Le résultat doit être plus petit que $0{,}8$.', 'The result must be smaller than $0.8$.', 'النتيجة يجب أن تكون أصغر من $0{,}8$.')],
    [[G.calc, L('$0{,}95\\times0{,}9=0{,}855$.', '$0.95\\times0.9=0.855$.', '$0{,}95\\times0{,}9=0{,}855$.'),
      L('Et ensuite ?', 'And then?', 'ثم ماذا؟'), L('Multiplier par $0{,}8$.', 'Multiply by $0.8$.', 'نضرب في $0{,}8$.')]],
    M.eta);
  add('t4-m1',
    [L('Le moteur est lui-même un étage de la chaîne, avec son rendement.', 'The motor is itself a stage of the chain, with its own efficiency.', 'المحرك نفسه طابق من السلسلة بمردوده.'),
     L('Rendement global : $0{,}85\\times0{,}9$.', 'Overall efficiency: $0.85\\times0.9$.', 'المردود الإجمالي: $0{,}85\\times0{,}9$.')],
    [[G.calc, L('$\\eta_g=0{,}765$.', '$\\eta_g=0.765$.', '$\\eta_g=0{,}765$.'),
      L('Combien sort du moteur seul ?', 'How much leaves the motor alone?', 'كم يخرج من المحرك وحده؟'), L('$0{,}85\\times4000=3400$ W.', '$0.85\\times4000=3400$ W.', '$0{,}85\\times4000=3400$ W.')],
     [G.calc, L('Applique ensuite le rendement du réducteur à ces $3400$ W.', 'Then apply the reducer’s efficiency to those $3400$ W.', 'طبق بعد ذلك مردود المخفض على هذه $3400$ W.')]],
    M.eta);
  add('t4-m2',
    [L('Calcule d’abord le rendement global.', 'First compute the overall efficiency.', 'احسب أولا المردود الإجمالي.'),
     L('On cherche l’entrée : on divise.', 'We seek the input: divide.', 'نبحث عن الدخول: نقسم.')],
    [[G.calc, L('$\\eta_g=0{,}8\\times0{,}9=0{,}72$.', '$\\eta_g=0.8\\times0.9=0.72$.', '$\\eta_g=0{,}8\\times0{,}9=0{,}72$.'),
      L('Le moteur doit-il fournir plus ou moins que $2$ kW ?', 'Must the motor supply more or less than $2$ kW?', 'هل يجب أن يعطي المحرك أكثر أم أقل من $2$ kW؟'), L('Plus.', 'More.', 'أكثر.')],
     [G.calc, L('Calcule $\\frac{2000}{0{,}72}$ puis exprime en kW.', 'Compute $\\frac{2000}{0.72}$ then express in kW.', 'احسب $\\frac{2000}{0{,}72}$ ثم عبر بـ kW.')]],
    M.eta);
})(window.SUITES);
