/* Le dipôle RC · "Je ne comprends pas" tutor help, part 1: r1–r4.
   Data only, read by ../suites/tutor.js through S.tutor[questionId].
   Each entry says which law applies and why, what is assumed, which equation to pick, the units, and what the
   result means physically. Common mistakes are the course's misconception labels for the question's wrong options;
   the complete correction is the question's worked explanation followed by a method note. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  S.tutor = S.tutor || {};
  /* Pure recall questions (a definition or law quoted from the course): the course text is their explanation. */
  S.tutorExcluded = ['r1-u1', 'r2-u1', 'r3-u1', 'r4-u1', 'r5-u1', 'r6-u1', 'r7-u1', 'r7-u2', 'r8-u1', 'r9-u1', 'r10-u1',
    'r11-u1', 'r12-u1', 'r13-u1', 'r14-u1'];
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
  /* Method notes shared by several questions (law, assumption, units, physical meaning). */
  S.tutorM = S.tutorM || {
    neutral: L(R`Principe : un condensateur ne crée ni ne détruit de charge ; il <em>déplace</em> des électrons d’une armature à l’autre par le circuit extérieur. D’où $q_A=-q_B$ à chaque instant.`, R`Principle: a capacitor neither creates nor destroys charge; it <em>moves</em> electrons from one plate to the other through the external circuit. Hence $q_A=-q_B$ at every instant.`, R`مبدأ: المكثف لا يخلق الشحنة ولا يفنيها؛ بل <em>ينقل</em> الإلكترونات من لبوس إلى آخر عبر الدارة الخارجية. ومنه $q_A=-q_B$ في كل لحظة.`),
    dq: L(R`Loi : $i=\frac{dq}{dt}$ (débit de charge), avec la flèche de $i$ orientée vers l’armature qui porte $q$. Unités SI : coulombs, secondes, ampères. Le signe de $i$ dit si $q$ augmente ou diminue.`, R`Law: $i=\frac{dq}{dt}$ (rate of flow of charge), with the arrow of $i$ pointing to the plate carrying $q$. SI units: coulombs, seconds, amperes. The sign of $i$ tells whether $q$ is rising or falling.`, R`قانون: $i=\frac{dq}{dt}$ (صبيب الشحنة)، مع توجيه سهم $i$ نحو اللبوس الذي يحمل $q$. الوحدات: الكولوم والثانية والأمبير. إشارة $i$ تبين هل $q$ تتزايد أم تتناقص.`),
    qcu: L(R`Loi : $q=C\,u$, où $C$ est une constante propre au condensateur (géométrie et isolant). Convertir d’abord en unités SI ($1\,\mu\text{F}=10^{-6}\,\text{F}$, $1\,\text{mC}=10^{-3}\,\text{C}$).`, R`Law: $q=C\,u$, where $C$ is a constant of the capacitor (geometry and insulator). Convert to SI units first ($1\,\mu\text{F}=10^{-6}\,\text{F}$, $1\,\text{mC}=10^{-3}\,\text{C}$).`, R`قانون: $q=C\,u$ حيث $C$ ثابتة خاصة بالمكثف (الشكل الهندسي والعازل). نحول أولا إلى الوحدات العالمية ($1\,\mu\text{F}=10^{-6}\,\text{F}$ و$1\,\text{mC}=10^{-3}\,\text{C}$).`),
    icdu: L(R`Loi : $i=C\frac{du}{dt}$ (convention récepteur), qui combine $i=\frac{dq}{dt}$ et $q=Cu$ avec $C$ constante. C’est la <em>vitesse</em> de variation de $u$ qui fixe le courant, pas la valeur de $u$.`, R`Law: $i=C\frac{du}{dt}$ (receiver convention), combining $i=\frac{dq}{dt}$ and $q=Cu$ with $C$ constant. It is how <em>fast</em> $u$ changes that sets the current, not the value of $u$.`, R`قانون: $i=C\frac{du}{dt}$ (اصطلاح مستقبل)، يجمع $i=\frac{dq}{dt}$ و$q=Cu$ مع $C$ ثابتة. <em>سرعة</em> تغير $u$ هي التي تحدد التيار وليس قيمة $u$.`)
  };
  const M = S.tutorM;

  /* ───── r1 ───── */
  add('r1-u2',
    [L(R`Le condensateur ne fabrique pas de charge : il en déplace d’une armature vers l’autre.`, R`The capacitor makes no charge: it moves charge from one plate to the other.`, R`المكثف لا يصنع الشحنة: إنه ينقلها من لبوس إلى آخر.`),
     L(R`Si $A$ a perdu des électrons, que s’est-il passé sur $B$ ?`, R`If $A$ has lost electrons, what happened on $B$?`, R`إذا فقد $A$ إلكترونات، فماذا حدث على $B$؟`)],
    [[L('relier les deux armatures', 'link the two plates', 'ربط اللبوسين'), L(R`Chaque électron qui quitte $A$ arrive sur $B$ : les deux charges ont la même valeur absolue et des signes opposés.`, R`Every electron leaving $A$ arrives on $B$: both charges have the same magnitude and opposite signs.`, R`كل إلكترون يغادر $A$ يصل إلى $B$: للشحنتين نفس القيمة المطلقة وإشارتان متعاكستان.`),
      L(R`Quelle est la somme $q_A+q_B$ ?`, R`What is the sum $q_A+q_B$?`, R`ما مجموع $q_A+q_B$؟`), L(R`Zéro : le condensateur reste neutre.`, R`Zero: the capacitor stays neutral.`, R`صفر: يبقى المكثف متعادلا.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Écris $q_B=-q_A$ et remplace $q_A$ par sa valeur.`, R`Write $q_B=-q_A$ and substitute the value of $q_A$.`, R`اكتب $q_B=-q_A$ وعوض $q_A$ بقيمتها.`)]],
    M.neutral);
  add('r1-u3',
    [L(R`Le diélectrique est un isolant : peut-il être traversé par des électrons ?`, R`The dielectric is an insulator: can electrons cross it?`, R`العازل لا يوصل: هل يمكن للإلكترونات عبوره؟`),
     L(R`La borne $+$ du générateur attire les électrons. De quelle armature partent-ils ?`, R`The $+$ terminal of the generator attracts electrons. Which plate do they leave?`, R`المربط $+$ للمولد يجذب الإلكترونات. من أي لبوس تنطلق؟`)],
    [[L('le point de départ', 'the starting point', 'نقطة الانطلاق'), L(R`$A$ est relié à la borne $+$ : ses électrons sont attirés vers le générateur et $A$ devient positive.`, R`$A$ is connected to the $+$ terminal: its electrons are pulled towards the generator and $A$ becomes positive.`, R`$A$ مرتبط بالمربط $+$: تنجذب إلكتروناته نحو المولد فيصبح موجبا.`),
      L(R`Quelle armature devient négative ?`, R`Which plate becomes negative?`, R`أي لبوس يصبح سالبا؟`), L(R`$B$, qui reçoit les électrons.`, R`$B$, which receives the electrons.`, R`$B$ الذي يتلقى الإلكترونات.`)],
     [L('le chemin', 'the path', 'المسار'), L(R`Comme l’isolant les bloque, les électrons ne peuvent atteindre $B$ qu’en faisant le tour par les fils et le générateur.`, R`Since the insulator blocks them, the electrons can only reach $B$ by going round through the wires and the generator.`, R`بما أن العازل يوقفها، لا يمكن للإلكترونات بلوغ $B$ إلا بالدوران عبر الأسلاك والمولد.`)]],
    M.neutral);
  add('r1-a1',
    [L(R`Une fois débranché, le condensateur est-il relié à un circuit fermé ?`, R`Once disconnected, is the capacitor part of a closed circuit?`, R`بعد فصله، هل المكثف موصول بدارة مغلقة؟`),
     L(R`Les électrons accumulés sur $B$ ont-ils un chemin pour revenir vers $A$ ?`, R`Do the electrons piled up on $B$ have a path back to $A$?`, R`هل للإلكترونات المتراكمة على $B$ مسار للعودة إلى $A$؟`)],
    [[L('la charge est conservée', 'the charge is conserved', 'الشحنة تنحفظ'), L(R`Sans circuit fermé, aucun courant : $q$ ne change pas (on suppose le condensateur idéal, sans fuite).`, R`With no closed circuit there is no current: $q$ does not change (assuming an ideal capacitor, no leakage).`, R`دون دارة مغلقة لا يوجد تيار: $q$ لا تتغير (نفترض المكثف مثاليا دون تسرب).`),
      L(R`Que vaut $i$ quand le circuit est ouvert ?`, R`What is $i$ when the circuit is open?`, R`ما قيمة $i$ عندما تكون الدارة مفتوحة؟`), L(R`Zéro.`, R`Zero.`, R`صفر.`)],
     [L('en déduire la tension', 'deduce the voltage', 'استنتاج التوتر'), L(R`Avec $q$ inchangée et $C$ constante, $u=\frac qC$ garde sa valeur de fin de charge, celle imposée par le générateur.`, R`With $q$ unchanged and $C$ constant, $u=\frac qC$ keeps its end-of-charge value, the one set by the generator.`, R`مع $q$ ثابتة و$C$ ثابتة يحتفظ $u=\frac qC$ بقيمته في نهاية الشحن، أي القيمة التي فرضها المولد.`)]],
    L(R`Sens physique : un condensateur idéal est une <em>réserve</em> de charge ; il ne se vide que si on lui offre un chemin.`, R`Physical meaning: an ideal capacitor is a <em>store</em> of charge; it only empties if given a path.`, R`المعنى الفيزيائي: المكثف المثالي <em>خزان</em> للشحنة؛ ولا يفرغ إلا إذا وجد مسارا.`));
  add('r1-a2',
    [L(R`Par convention, quelle armature définit la « charge du condensateur » ?`, R`By convention, which plate defines “the capacitor’s charge”?`, R`اصطلاحا، أي لبوس يحدد «شحنة المكثف»؟`),
     L(R`Que vaut $q_B$ en fonction de $q_A$ ?`, R`What is $q_B$ in terms of $q_A$?`, R`ما قيمة $q_B$ بدلالة $q_A$؟`)],
    [[L('la charge du condensateur', 'the capacitor’s charge', 'شحنة المكثف'), L(R`On note $q=q_A$ : on ne fait <em>pas</em> la somme des valeurs absolues des deux armatures.`, R`We write $q=q_A$: we do <em>not</em> add the magnitudes of both plates.`, R`نرمز $q=q_A$: <em>لا</em> نجمع القيمتين المطلقتين للبوسين.`)],
     [L('la somme', 'the sum', 'المجموع'), L(R`$q_B=-q_A$, donc $q_A+q_B$ se calcule immédiatement.`, R`$q_B=-q_A$, so $q_A+q_B$ follows at once.`, R`$q_B=-q_A$، إذن يحسب $q_A+q_B$ مباشرة.`),
      L(R`Le condensateur est-il globalement chargé ?`, R`Is the capacitor charged overall?`, R`هل المكثف مشحون إجمالا؟`), L(R`Non, il reste électriquement neutre.`, R`No, it stays electrically neutral.`, R`لا، يبقى متعادلا كهربائيا.`)]],
    M.neutral);
  add('r1-m1',
    [L(R`Qu’est-ce qui met les électrons en mouvement dans le circuit ?`, R`What sets the electrons moving in the circuit?`, R`ما الذي يحرك الإلكترونات في الدارة؟`),
     L(R`Pendant la charge, la tension $u_{AB}$ du condensateur augmente. Jusqu’à quelle valeur ?`, R`While charging, the capacitor voltage $u_{AB}$ rises. Up to what value?`, R`أثناء الشحن يتزايد توتر المكثف $u_{AB}$. إلى أي قيمة؟`)],
    [[L('comparer deux tensions', 'compare two voltages', 'مقارنة توترين'), L(R`Le courant existe tant que la tension du générateur dépasse celle du condensateur : c’est leur <em>différence</em> qui pousse les électrons.`, R`Current flows as long as the generator voltage exceeds the capacitor’s: it is their <em>difference</em> that pushes the electrons.`, R`يمر التيار ما دام توتر المولد يفوق توتر المكثف: <em>الفرق</em> بينهما هو الذي يدفع الإلكترونات.`),
      L(R`Que devient cette différence quand $u_{AB}$ atteint $E$ ?`, R`What happens to this difference when $u_{AB}$ reaches $E$?`, R`ماذا يصبح هذا الفرق عندما يبلغ $u_{AB}$ القيمة $E$؟`), L(R`Elle s’annule.`, R`It vanishes.`, R`ينعدم.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Le diélectrique reste isolant du début à la fin : ce n’est pas lui qui « laisse passer » ou non, c’est l’équilibre des tensions qui arrête le courant.`, R`The dielectric stays insulating throughout: it is not what lets current through or not; the balance of voltages stops the current.`, R`العازل يبقى عازلا من البداية إلى النهاية: ليس هو الذي «يمرر» التيار أو لا، بل توازن التوترات هو الذي يوقفه.`)]]);
  add('r1-m2',
    [L(R`Chaque électron transporte la charge élémentaire $e$ (en valeur absolue).`, R`Each electron carries the elementary charge $e$ (in magnitude).`, R`كل إلكترون يحمل الشحنة الابتدائية $e$ (بالقيمة المطلقة).`),
     L(R`La charge totale déplacée est donc $N$ fois $e$.`, R`The total charge moved is therefore $N$ times $e$.`, R`الشحنة الكلية المنقولة إذن هي $N$ مرة $e$.`)],
    [[L('poser la relation', 'set up the relation', 'وضع العلاقة'), L(R`$q=N\,e$, donc $N=\frac qe$. Convertis d’abord $q$ en coulombs.`, R`$q=N\,e$, so $N=\frac qe$. First convert $q$ to coulombs.`, R`$q=N\,e$، إذن $N=\frac qe$. حول أولا $q$ إلى الكولوم.`),
      L(R`Combien vaut $12\,\mu\text{C}$ en coulombs ?`, R`What is $12\,\mu\text{C}$ in coulombs?`, R`كم تساوي $12\,\mu\text{C}$ بالكولوم؟`), L(R`$12\times10^{-6}\,\text{C}$.`, R`$12\times10^{-6}\,\text{C}$.`, R`$12\times10^{-6}\,\text{C}$.`)],
     [L('calculer', 'compute', 'الحساب'), L(R`Divise $12$ par $1{,}6$, puis soustrais les exposants : $-6-(-19)=13$.`, R`Divide $12$ by $1.6$, then subtract the exponents: $-6-(-19)=13$.`, R`اقسم $12$ على $1{,}6$ ثم اطرح الأسس: $-6-(-19)=13$.`)]],
    L(R`Contrôle : un nombre d’électrons est un nombre pur, énorme et positif ; un résultat inférieur à $1$ signale une division inversée.`, R`Check: a number of electrons is a pure number, huge and positive; a result below $1$ signals an upside-down division.`, R`تحقق: عدد الإلكترونات عدد بدون وحدة، ضخم وموجب؛ ونتيجة أصغر من $1$ تدل على قسمة مقلوبة.`));

  /* ───── r2 ───── */
  add('r2-u2',
    [L(R`Pendant la charge, les électrons vont de $A$ vers $B$. Pendant la décharge, que doivent-ils faire pour que le condensateur se vide ?`, R`While charging, electrons go from $A$ to $B$. While discharging, what must they do for the capacitor to empty?`, R`أثناء الشحن تنتقل الإلكترونات من $A$ إلى $B$. أثناء التفريغ، ماذا يجب أن تفعل ليفرغ المكثف؟`),
     L(R`Le sens conventionnel du courant est opposé au mouvement des électrons.`, R`The conventional direction of current is opposite to the electrons’ motion.`, R`المنحى الاصطلاحي للتيار معاكس لحركة الإلكترونات.`)],
    [[L('le mouvement des électrons', 'the electrons’ motion', 'حركة الإلكترونات'), L(R`Pour se vider, $B$ doit rendre à $A$ les électrons reçus : ils parcourent le circuit dans l’autre sens.`, R`To empty, $B$ must give back to $A$ the electrons it received: they travel round the circuit the other way.`, R`ليفرغ يجب أن يرد $B$ إلى $A$ الإلكترونات التي تلقاها: فتجتاز الدارة في المنحى الآخر.`)],
     [L('le sens du courant', 'the direction of current', 'منحى التيار'), L(R`Si les électrons changent de sens, le courant conventionnel change aussi de sens. Le condensateur joue alors le rôle de générateur.`, R`If the electrons reverse, the conventional current reverses too. The capacitor then acts as the generator.`, R`إذا غيرت الإلكترونات منحاها غير التيار الاصطلاحي منحاه أيضا. ويلعب المكثف آنذاك دور المولد.`),
      L(R`Qui fournit l’énergie pendant la décharge ?`, R`What supplies the energy during the discharge?`, R`من يمنح الطاقة أثناء التفريغ؟`), L(R`Le condensateur lui-même.`, R`The capacitor itself.`, R`المكثف نفسه.`)]],
    M.dq);
  add('r2-u3',
    [L(R`Avec cette orientation, $i=\frac{dq}{dt}$. Pendant la décharge, $q$ augmente-t-elle ou diminue-t-elle ?`, R`With this orientation, $i=\frac{dq}{dt}$. During the discharge, does $q$ increase or decrease?`, R`بهذا التوجيه $i=\frac{dq}{dt}$. أثناء التفريغ، هل تتزايد $q$ أم تتناقص؟`),
     L(R`Quel est le signe de la dérivée d’une fonction décroissante ?`, R`What is the sign of the derivative of a decreasing function?`, R`ما إشارة مشتقة دالة تناقصية؟`)],
    [[L('le sens de variation de $q$', 'how $q$ changes', 'منحى تغير $q$'), L(R`Le condensateur se vide : $q$ décroît dans le temps.`, R`The capacitor empties: $q$ decreases over time.`, R`المكثف يفرغ: $q$ تتناقص مع الزمن.`),
      L(R`Quel est le signe de $\frac{dq}{dt}$ ?`, R`What is the sign of $\frac{dq}{dt}$?`, R`ما إشارة $\frac{dq}{dt}$؟`), L(R`Négatif.`, R`Negative.`, R`سالبة.`)],
     [L('interpréter', 'interpret', 'التأويل'), L(R`Un courant négatif ne veut pas dire « pas de courant » : il circule dans le sens opposé à la flèche choisie. Le signe ne dépend pas de $R$.`, R`A negative current does not mean “no current”: it flows opposite to the chosen arrow. The sign does not depend on $R$.`, R`تيار سالب لا يعني «انعدام التيار»: إنه يمر في المنحى المعاكس للسهم المختار. والإشارة لا تتعلق بـ $R$.`)]],
    M.dq);
  add('r2-a1',
    [L(R`L’intensité est la dérivée de $q$ par rapport au temps.`, R`The current is the derivative of $q$ with respect to time.`, R`الشدة هي مشتقة $q$ بالنسبة للزمن.`),
     L(R`Quelle est la dérivée de $k\,t$, avec $k$ constante ?`, R`What is the derivative of $k\,t$, with $k$ constant?`, R`ما مشتقة $k\,t$ مع $k$ ثابتة؟`)],
    [[L('dériver', 'differentiate', 'الاشتقاق'), L(R`$\frac{d}{dt}(4\times10^{-6}\,t)=4\times10^{-6}$ : le $t$ disparaît, le courant est constant.`, R`$\frac{d}{dt}(4\times10^{-6}\,t)=4\times10^{-6}$: the $t$ disappears, the current is constant.`, R`$\frac{d}{dt}(4\times10^{-6}\,t)=4\times10^{-6}$: يختفي $t$ والتيار ثابت.`),
      L(R`Dans quelle unité est ce résultat ?`, R`What unit is this result in?`, R`بأي وحدة هذه النتيجة؟`), L(R`En ampères (C/s).`, R`In amperes (C/s).`, R`بالأمبير (C/s).`)],
     [L('convertir', 'convert', 'التحويل'), L(R`$10^{-6}\,\text{A}$ correspond au préfixe micro.`, R`$10^{-6}\,\text{A}$ corresponds to the micro prefix.`, R`$10^{-6}\,\text{A}$ يوافق البادئة ميكرو.`)]],
    M.dq);
  add('r2-a2',
    [L(R`La variation est « régulière » : la dérivée est donc égale au taux $\frac{\Delta q}{\Delta t}$.`, R`The change is “steady”: the derivative equals the rate $\frac{\Delta q}{\Delta t}$.`, R`التغير «منتظم»: المشتقة إذن تساوي المعدل $\frac{\Delta q}{\Delta t}$.`),
     L(R`Attention au signe : $\Delta q=q_{final}-q_{initial}$.`, R`Watch the sign: $\Delta q=q_{final}-q_{initial}$.`, R`انتبه للإشارة: $\Delta q=q_{final}-q_{initial}$.`)],
    [[L('la variation de charge', 'the change in charge', 'تغير الشحنة'), L(R`$\Delta q=0-30\times10^{-6}\,\text{C}$ : elle est négative, le condensateur se vide.`, R`$\Delta q=0-30\times10^{-6}\,\text{C}$: it is negative, the capacitor empties.`, R`$\Delta q=0-30\times10^{-6}\,\text{C}$: إنه سالب، المكثف يفرغ.`)],
     [L('la durée en secondes', 'the time in seconds', 'المدة بالثانية'), L(R`$\Delta t=10\,\text{ms}=10^{-2}\,\text{s}$. Divise ensuite $\Delta q$ par $\Delta t$.`, R`$\Delta t=10\,\text{ms}=10^{-2}\,\text{s}$. Then divide $\Delta q$ by $\Delta t$.`, R`$\Delta t=10\,\text{ms}=10^{-2}\,\text{s}$. ثم اقسم $\Delta q$ على $\Delta t$.`),
      L(R`Que vaut $\frac{30\times10^{-6}}{10^{-2}}$ ?`, R`What is $\frac{30\times10^{-6}}{10^{-2}}$?`, R`ما قيمة $\frac{30\times10^{-6}}{10^{-2}}$؟`), L(R`$3\times10^{-3}$.`, R`$3\times10^{-3}$.`, R`$3\times10^{-3}$.`)]],
    M.dq);
  add('r2-m1',
    [L(R`Dérive $e^{-t/\tau}$ avec la règle $(e^{u})'=u'e^{u}$.`, R`Differentiate $e^{-t/\tau}$ with the rule $(e^{u})'=u'e^{u}$.`, R`اشتق $e^{-t/\tau}$ بالقاعدة $(e^{u})'=u'e^{u}$.`),
     L(R`$Q_0$ et $\tau$ sont des constantes.`, R`$Q_0$ and $\tau$ are constants.`, R`$Q_0$ و$\tau$ ثابتتان.`)],
    [[L('dériver l’exposant', 'differentiate the exponent', 'اشتقاق الأس'), L(R`Ici $u=-\frac t\tau$.`, R`Here $u=-\frac t\tau$.`, R`هنا $u=-\frac t\tau$.`),
      L(R`Que vaut $u'$ ?`, R`What is $u'$?`, R`ما قيمة $u'$؟`), L(R`$-\frac1\tau$.`, R`$-\frac1\tau$.`, R`$-\frac1\tau$.`)],
     [L('contrôler le signe et l’unité', 'check the sign and unit', 'مراقبة الإشارة والوحدة'), L(R`Le résultat doit être négatif (décharge) et en ampères : $\frac{Q_0}{\tau}$ est bien des coulombs par seconde.`, R`The result must be negative (discharge) and in amperes: $\frac{Q_0}{\tau}$ is indeed coulombs per second.`, R`يجب أن تكون النتيجة سالبة (تفريغ) وبالأمبير: $\frac{Q_0}{\tau}$ فعلا كولوم لكل ثانية.`)]],
    M.dq);
  add('r2-m2',
    [L(R`$i(t_1)$ est la dérivée de $q$ en $t_1$, c’est-à-dire la pente de la tangente.`, R`$i(t_1)$ is the derivative of $q$ at $t_1$, that is the slope of the tangent.`, R`$i(t_1)$ هي مشتقة $q$ عند $t_1$، أي ميل المماس.`),
     L(R`Pente $=\frac{\Delta q}{\Delta t}$ entre deux points de la tangente.`, R`Slope $=\frac{\Delta q}{\Delta t}$ between two points of the tangent.`, R`الميل $=\frac{\Delta q}{\Delta t}$ بين نقطتين من المماس.`)],
    [[L('lire les variations', 'read the changes', 'قراءة التغيرات'), L(R`Entre les deux points, $q$ passe de $10\,\mu\text{C}$ à $0$ pendant que $t$ passe de $0$ à $5\,\text{ms}$.`, R`Between the two points, $q$ goes from $10\,\mu\text{C}$ to $0$ while $t$ goes from $0$ to $5\,\text{ms}$.`, R`بين النقطتين تنتقل $q$ من $10\,\mu\text{C}$ إلى $0$ بينما ينتقل $t$ من $0$ إلى $5\,\text{ms}$.`),
      L(R`Quel est le signe de $\Delta q$ ?`, R`What is the sign of $\Delta q$?`, R`ما إشارة $\Delta q$؟`), L(R`Négatif.`, R`Negative.`, R`سالبة.`)],
     [L('calculer en unités SI', 'compute in SI units', 'الحساب بالوحدات العالمية'), L(R`Convertis $10\,\mu\text{C}$ et $5\,\text{ms}$ en C et en s avant de diviser.`, R`Convert $10\,\mu\text{C}$ and $5\,\text{ms}$ to C and s before dividing.`, R`حول $10\,\mu\text{C}$ و$5\,\text{ms}$ إلى C وs قبل القسمة.`)]],
    M.dq);

  /* ───── r3 ───── */
  add('r3-u2',
    [L(R`La droite $q=f(u)$ passe par l’origine : $q$ est proportionnelle à $u$.`, R`The line $q=f(u)$ goes through the origin: $q$ is proportional to $u$.`, R`المستقيم $q=f(u)$ يمر من الأصل: $q$ تتناسب مع $u$.`),
     L(R`Le coefficient de proportionnalité, c’est la capacité.`, R`The proportionality constant is the capacitance.`, R`معامل التناسب هو السعة.`)],
    [[L('identifier la pente', 'identify the slope', 'تحديد الميل'), L(R`$q=C\,u$ : $C$ est la pente $\frac qu$, charge divisée par tension.`, R`$q=C\,u$: $C$ is the slope $\frac qu$, charge divided by voltage.`, R`$q=C\,u$: $C$ هي الميل $\frac qu$، الشحنة مقسومة على التوتر.`),
      L(R`Dans quel ordre divise-t-on ?`, R`Which way round do you divide?`, R`بأي ترتيب نقسم؟`), L(R`$q$ divisé par $u$.`, R`$q$ divided by $u$.`, R`$q$ مقسومة على $u$.`)],
     [L('unités', 'units', 'الوحدات'), L(R`Avec $q$ en microcoulombs et $u$ en volts, le quotient est en microfarads.`, R`With $q$ in microcoulombs and $u$ in volts, the quotient is in microfarads.`, R`مع $q$ بالميكروكولوم و$u$ بالفولط، يكون الخارج بالميكروفاراد.`)]],
    M.qcu);
  add('r3-u3',
    [L(R`De quoi dépend la capacité d’un condensateur plan ?`, R`What does the capacitance of a parallel-plate capacitor depend on?`, R`بماذا تتعلق سعة مكثف مستو؟`),
     L(R`Dans $q=Cu$, si $u$ double et que $C$ ne bouge pas, qui compense ?`, R`In $q=Cu$, if $u$ doubles and $C$ stays put, what makes up the difference?`, R`في $q=Cu$، إذا تضاعف $u$ ولم تتغير $C$، فمن يعوض؟`)],
    [[L('nature de $C$', 'what $C$ is', 'طبيعة $C$'), L(R`$C$ est fixée par la fabrication : surface des armatures, distance, isolant. Changer la tension ne modifie pas le condensateur.`, R`$C$ is set by how it is built: plate area, distance, insulator. Changing the voltage does not change the capacitor.`, R`$C$ تحددها صناعة المكثف: مساحة اللبوسين والمسافة والعازل. وتغيير التوتر لا يغير المكثف.`)],
     [L('ce qui change', 'what changes', 'ما يتغير'), L(R`Avec $C$ constante, $q$ suit $u$ proportionnellement.`, R`With $C$ constant, $q$ follows $u$ in proportion.`, R`مع $C$ ثابتة تتبع $q$ التوتر $u$ تناسبيا.`),
      L(R`Si $u$ double, que fait $q$ ?`, R`If $u$ doubles, what does $q$ do?`, R`إذا تضاعف $u$، ماذا تفعل $q$؟`), L(R`Elle double.`, R`It doubles.`, R`تتضاعف.`)]],
    M.qcu);
  add('r3-a1',
    [L(R`Applique $q=Cu$.`, R`Apply $q=Cu$.`, R`طبق $q=Cu$.`),
     L(R`Convertis d’abord $470\,\mu\text{F}$ en farads.`, R`First convert $470\,\mu\text{F}$ to farads.`, R`حول أولا $470\,\mu\text{F}$ إلى الفاراد.`)],
    [[L('convertir', 'convert', 'التحويل'), L(R`$470\,\mu\text{F}=470\times10^{-6}\,\text{F}$.`, R`$470\,\mu\text{F}=470\times10^{-6}\,\text{F}$.`, R`$470\,\mu\text{F}=470\times10^{-6}\,\text{F}$.`),
      L(R`Combien fait $470\times12$ ?`, R`What is $470\times12$?`, R`كم يساوي $470\times12$؟`), L(R`$5640$.`, R`$5640$.`, R`$5640$.`)],
     [L('choisir le préfixe', 'choose the prefix', 'اختيار البادئة'), L(R`$5640\times10^{-6}\,\text{C}$ : exprime-le avec la puissance $10^{-3}$.`, R`$5640\times10^{-6}\,\text{C}$: write it with the power $10^{-3}$.`, R`$5640\times10^{-6}\,\text{C}$: اكتبه بالقوة $10^{-3}$.`)]],
    M.qcu);
  add('r3-a2',
    [L(R`La capacité d’un condensateur plan est $C=\varepsilon\frac Se$.`, R`A parallel-plate capacitor has $C=\varepsilon\frac Se$.`, R`سعة مكثف مستو هي $C=\varepsilon\frac Se$.`),
     L(R`Quelles grandeurs figurent dans cette formule ? La tension en fait-elle partie ?`, R`Which quantities appear in this formula? Is the voltage one of them?`, R`ما المقادير التي تظهر في هذه العلاقة؟ هل التوتر من بينها؟`)],
    [[L('lire la formule', 'read the formula', 'قراءة العلاقة'), L(R`$S$ est au numérateur (augmenter $S$ augmente $C$) ; $e$ au dénominateur (éloigner diminue $C$) ; $\varepsilon$ dépend de l’isolant, pas du métal des armatures.`, R`$S$ is in the numerator (larger $S$, larger $C$); $e$ in the denominator (moving apart lowers $C$); $\varepsilon$ depends on the insulator, not on the plate metal.`, R`$S$ في البسط (زيادة $S$ تزيد $C$)؛ $e$ في المقام (الإبعاد ينقص $C$)؛ و$\varepsilon$ تتعلق بالعازل لا بمعدن اللبوسين.`),
      L(R`La tension intervient-elle ?`, R`Does the voltage play a part?`, R`هل يتدخل التوتر؟`), L(R`Non.`, R`No.`, R`لا.`)],
     [L('choisir', 'choose', 'الاختيار'), L(R`Garde la seule modification qui agit sur un facteur placé au numérateur.`, R`Keep the only change that acts on a factor in the numerator.`, R`احتفظ بالتغيير الوحيد الذي يؤثر على عامل في البسط.`)]],
    M.qcu);
  add('r3-m1',
    [L(R`C’est le même condensateur : sa capacité ne change pas.`, R`It is the same capacitor: its capacitance does not change.`, R`إنه نفس المكثف: سعته لا تتغير.`),
     L(R`Calcule d’abord $C$ avec les premières données.`, R`First compute $C$ from the first data.`, R`احسب أولا $C$ بالمعطيات الأولى.`)],
    [[L('trouver $C$', 'find $C$', 'إيجاد $C$'), L(R`$C=\frac qu$ avec $3\,\mu\text{C}$ et $6\,\text{V}$.`, R`$C=\frac qu$ with $3\,\mu\text{C}$ and $6\,\text{V}$.`, R`$C=\frac qu$ بـ $3\,\mu\text{C}$ و$6\,\text{V}$.`),
      L(R`Que vaut $C$ ?`, R`What is $C$?`, R`ما قيمة $C$؟`), L(R`$0{,}5\,\mu\text{F}$.`, R`$0.5\,\mu\text{F}$.`, R`$0{,}5\,\mu\text{F}$.`)],
     [L('nouvelle charge', 'new charge', 'الشحنة الجديدة'), L(R`Applique $q=Cu$ avec la nouvelle tension. Raccourci : la charge est multipliée par le même facteur que la tension ($\frac96=1{,}5$).`, R`Apply $q=Cu$ with the new voltage. Shortcut: the charge is multiplied by the same factor as the voltage ($\frac96=1.5$).`, R`طبق $q=Cu$ بالتوتر الجديد. اختصار: تضرب الشحنة في نفس معامل التوتر ($\frac96=1{,}5$).`)]],
    M.qcu);
  add('r3-m2',
    [L(R`Deux lois s’enchaînent : la charge apportée par un courant constant, puis la définition de la capacité.`, R`Two laws chain together: the charge brought by a constant current, then the definition of capacitance.`, R`قانونان يتتابعان: الشحنة التي يجلبها تيار ثابت، ثم تعريف السعة.`),
     L(R`À courant constant, $q=I\,t$.`, R`At constant current, $q=I\,t$.`, R`بتيار ثابت $q=I\,t$.`)],
    [[L('la charge reçue', 'the charge received', 'الشحنة المكتسبة'), L(R`$I=0{,}5\times10^{-3}\,\text{A}$ et $t=20\times10^{-3}\,\text{s}$.`, R`$I=0.5\times10^{-3}\,\text{A}$ and $t=20\times10^{-3}\,\text{s}$.`, R`$I=0{,}5\times10^{-3}\,\text{A}$ و$t=20\times10^{-3}\,\text{s}$.`),
      L(R`Que vaut $q$ ?`, R`What is $q$?`, R`ما قيمة $q$؟`), L(R`$10^{-5}\,\text{C}$.`, R`$10^{-5}\,\text{C}$.`, R`$10^{-5}\,\text{C}$.`)],
     [L('la capacité', 'the capacitance', 'السعة'), L(R`Divise cette charge par la tension atteinte, $5\,\text{V}$.`, R`Divide this charge by the voltage reached, $5\,\text{V}$.`, R`اقسم هذه الشحنة على التوتر المحصل عليه $5\,\text{V}$.`)]],
    L(R`Hypothèse : le condensateur part déchargé ($q(0)=0$), sinon il faudrait ajouter la charge initiale.`, R`Assumption: the capacitor starts uncharged ($q(0)=0$); otherwise the initial charge would have to be added.`, R`فرضية: المكثف ينطلق غير مشحون ($q(0)=0$)، وإلا وجب إضافة الشحنة البدئية.`));

  /* ───── r4 ───── */
  add('r4-u2',
    [L(R`Utilise $i=C\frac{du}{dt}$ avec $i=I$ constant.`, R`Use $i=C\frac{du}{dt}$ with $i=I$ constant.`, R`استعمل $i=C\frac{du}{dt}$ مع $i=I$ ثابت.`),
     L(R`Si la dérivée d’une fonction est constante, quelle est la forme de cette fonction ?`, R`If a function’s derivative is constant, what shape is the function?`, R`إذا كانت مشتقة دالة ثابتة، فما شكل هذه الدالة؟`)],
    [[L('la pente', 'the slope', 'الميل'), L(R`$\frac{du}{dt}=\frac IC$ : la tension augmente à vitesse constante.`, R`$\frac{du}{dt}=\frac IC$: the voltage rises at a constant rate.`, R`$\frac{du}{dt}=\frac IC$: يتزايد التوتر بسرعة ثابتة.`),
      L(R`Quelle condition initiale utilise-t-on ?`, R`Which initial condition is used?`, R`أي شرط بدئي نستعمل؟`), L(R`$u(0)=0$ (déchargé).`, R`$u(0)=0$ (uncharged).`, R`$u(0)=0$ (غير مشحون).`)],
     [L('distinguer les cas', 'tell the cases apart', 'التمييز بين الحالات'), L(R`L’exponentielle apparaît quand on charge sous <em>tension</em> constante à travers une résistance ; ici c’est le <em>courant</em> qui est imposé.`, R`The exponential appears when charging at constant <em>voltage</em> through a resistor; here it is the <em>current</em> that is imposed.`, R`تظهر الدالة الأسية عند الشحن تحت <em>توتر</em> ثابت عبر مقاومة؛ هنا <em>التيار</em> هو المفروض.`)]],
    M.icdu);
  add('r4-u3',
    [L(R`Dans $i=C\frac{du}{dt}$, ce qui compte est la <em>variation</em> de $u$, pas sa valeur.`, R`In $i=C\frac{du}{dt}$ what matters is how $u$ <em>changes</em>, not its value.`, R`في $i=C\frac{du}{dt}$ ما يهم هو <em>تغير</em> $u$ وليس قيمته.`),
     L(R`Quelle est la dérivée d’une constante ?`, R`What is the derivative of a constant?`, R`ما مشتقة ثابتة؟`)],
    [[L('dériver', 'differentiate', 'الاشتقاق'), L(R`$u$ reste à $12\,\text{V}$ : $\frac{du}{dt}$ est nul sur cette minute.`, R`$u$ stays at $12\,\text{V}$: $\frac{du}{dt}$ is zero over that minute.`, R`يبقى $u$ عند $12\,\text{V}$: $\frac{du}{dt}$ منعدمة خلال هذه الدقيقة.`)],
     [L('interpréter', 'interpret', 'التأويل'), L(R`Un condensateur sous tension constante est « plein » : il se comporte comme un interrupteur ouvert. C’est le régime permanent.`, R`A capacitor at constant voltage is “full”: it behaves like an open switch. That is the steady state.`, R`المكثف تحت توتر ثابت «ممتلئ»: يتصرف كقاطع تيار مفتوح. هذا هو النظام الدائم.`),
      L(R`La valeur $12\,\text{V}$ intervient-elle dans le calcul ?`, R`Does the value $12\,\text{V}$ enter the calculation?`, R`هل تتدخل القيمة $12\,\text{V}$ في الحساب؟`), L(R`Non, seule sa variation compte.`, R`No, only its change matters.`, R`لا، تغيرها وحده يهم.`)]],
    M.icdu);
  add('r4-a1',
    [L(R`Calcule $\frac{du}{dt}$ à partir de $u(t)=200\,t$.`, R`Compute $\frac{du}{dt}$ from $u(t)=200\,t$.`, R`احسب $\frac{du}{dt}$ انطلاقا من $u(t)=200\,t$.`),
     L(R`Puis multiplie par $C$ en farads.`, R`Then multiply by $C$ in farads.`, R`ثم اضرب في $C$ بالفاراد.`)],
    [[L('la pente', 'the slope', 'الميل'), L(R`$u$ croît de $200\,\text{V}$ par seconde.`, R`$u$ rises by $200\,\text{V}$ per second.`, R`يتزايد $u$ بـ $200\,\text{V}$ في الثانية.`),
      L(R`Que vaut $\frac{du}{dt}$ ?`, R`What is $\frac{du}{dt}$?`, R`ما قيمة $\frac{du}{dt}$؟`), L(R`$200\,\text{V/s}$.`, R`$200\,\text{V/s}$.`, R`$200\,\text{V/s}$.`)],
     [L('le produit', 'the product', 'الجداء'), L(R`$C=10\,\mu\text{F}=10^{-5}\,\text{F}$ ; fais le produit et choisis le bon préfixe.`, R`$C=10\,\mu\text{F}=10^{-5}\,\text{F}$; multiply and pick the right prefix.`, R`$C=10\,\mu\text{F}=10^{-5}\,\text{F}$؛ احسب الجداء واختر البادئة المناسبة.`)]],
    M.icdu);
  add('r4-a2',
    [L(R`À courant constant, $u=\frac IC\,t$ : isole $t$.`, R`At constant current, $u=\frac IC\,t$: solve for $t$.`, R`بتيار ثابت $u=\frac IC\,t$: استخرج $t$.`),
     L(R`Travaille en unités SI : farads, ampères, volts.`, R`Work in SI units: farads, amperes, volts.`, R`اشتغل بالوحدات العالمية: الفاراد والأمبير والفولط.`)],
    [[L('isoler $t$', 'solve for $t$', 'استخراج $t$'), L(R`$t=\frac{C\,u}{I}$ : c’est la charge à fournir divisée par le débit.`, R`$t=\frac{C\,u}{I}$: the charge to supply divided by the rate of flow.`, R`$t=\frac{C\,u}{I}$: الشحنة اللازمة مقسومة على الصبيب.`),
      L(R`Quelle charge faut-il apporter ?`, R`What charge has to be supplied?`, R`ما الشحنة التي يجب جلبها؟`), L(R`$C\,u=10^{-3}\,\text{C}$.`, R`$C\,u=10^{-3}\,\text{C}$.`, R`$C\,u=10^{-3}\,\text{C}$.`)],
     [L('diviser', 'divide', 'القسمة'), L(R`Divise par $I=2\times10^{-2}\,\text{A}$ et exprime en millisecondes.`, R`Divide by $I=2\times10^{-2}\,\text{A}$ and express in milliseconds.`, R`اقسم على $I=2\times10^{-2}\,\text{A}$ وعبر بالميليثانية.`)]],
    M.icdu);
  add('r4-m1',
    [L(R`Il y a deux phases : traite-les séparément.`, R`There are two phases: treat them separately.`, R`هناك مرحلتان: عالج كل واحدة على حدة.`),
     L(R`Dans chaque phase, quelle est la pente de $u(t)$ ?`, R`In each phase, what is the slope of $u(t)$?`, R`في كل مرحلة، ما ميل $u(t)$؟`)],
    [[L('phase 1 : la rampe', 'phase 1: the ramp', 'المرحلة 1: التزايد'), L(R`$u$ gagne $5\,\text{V}$ en $10^{-2}\,\text{s}$.`, R`$u$ gains $5\,\text{V}$ in $10^{-2}\,\text{s}$.`, R`يكتسب $u$ قيمة $5\,\text{V}$ خلال $10^{-2}\,\text{s}$.`),
      L(R`Que vaut la pente ?`, R`What is the slope?`, R`ما قيمة الميل؟`), L(R`$500\,\text{V/s}$.`, R`$500\,\text{V/s}$.`, R`$500\,\text{V/s}$.`)],
     [L('phase 2 : le palier', 'phase 2: the plateau', 'المرحلة 2: الاستقرار'), L(R`$u$ ne varie plus, donc sa dérivée est nulle. Applique $i=C\frac{du}{dt}$ aux deux phases.`, R`$u$ no longer changes, so its derivative is zero. Apply $i=C\frac{du}{dt}$ to both phases.`, R`لم يعد $u$ يتغير، إذن مشتقته منعدمة. طبق $i=C\frac{du}{dt}$ على المرحلتين.`)]],
    M.icdu);
  add('r4-m2',
    [L(R`Que vaudrait $\frac{du}{dt}$ si $u$ variait de $5\,\text{V}$ en une durée nulle ?`, R`What would $\frac{du}{dt}$ be if $u$ changed by $5\,\text{V}$ in zero time?`, R`ماذا تكون $\frac{du}{dt}$ لو تغير $u$ بـ $5\,\text{V}$ في مدة منعدمة؟`),
     L(R`Relie cette dérivée au courant par $i=C\frac{du}{dt}$.`, R`Link this derivative to the current through $i=C\frac{du}{dt}$.`, R`اربط هذه المشتقة بالتيار بواسطة $i=C\frac{du}{dt}$.`)],
    [[L('le taux', 'the rate', 'المعدل'), L(R`$\frac{\Delta u}{\Delta t}$ avec $\Delta t\to0$ et $\Delta u=5\,\text{V}$ tend vers l’infini.`, R`$\frac{\Delta u}{\Delta t}$ with $\Delta t\to0$ and $\Delta u=5\,\text{V}$ goes to infinity.`, R`$\frac{\Delta u}{\Delta t}$ مع $\Delta t\to0$ و$\Delta u=5\,\text{V}$ تؤول إلى اللانهاية.`)],
     [L('conséquence physique', 'physical consequence', 'النتيجة الفيزيائية'), L(R`Un courant infini est impossible dans un circuit réel (toute résistance, tout générateur le limite). C’est la tension du condensateur qui est continue ; l’intensité, elle, peut sauter.`, R`An infinite current is impossible in a real circuit (any resistor or generator limits it). It is the capacitor’s voltage that is continuous; the current itself can jump.`, R`تيار لانهائي مستحيل في دارة حقيقية (كل مقاومة أو مولد يحده). توتر المكثف هو المتصل؛ أما الشدة فيمكن أن تقفز.`),
      L(R`Et l’énergie $\frac12Cu^2$ ?`, R`And the energy $\frac12Cu^2$?`, R`وماذا عن الطاقة $\frac12Cu^2$؟`), L(R`Elle ne peut pas non plus sauter.`, R`It cannot jump either.`, R`لا يمكنها القفز أيضا.`)]],
    M.icdu);
})(window.SUITES);
