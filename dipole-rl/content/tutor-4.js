/* Le dipôle RL · "Je ne comprends pas" tutor help, part 4: l13–l14 and the three challenges.
   Data only; uses S.tutorAdd and S.tutorM from tutor-1.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const add = S.tutorAdd;
  const M = S.tutorM;

  /* ───── l13 ───── */
  add('l13-u2',
    [L(R`L’énergie dépend-elle de $i$ ou de $\frac{di}{dt}$ ?`, R`Does the energy depend on $i$ or on $\frac{di}{dt}$?`, R`هل تتعلق الطاقة بـ $i$ أم بـ $\frac{di}{dt}$؟`),
     L(R`En régime permanent, $i=I_P\neq0$.`, R`In steady state, $i=I_P\neq0$.`, R`في النظام الدائم $i=I_P\neq0$.`)],
    [[L('valeur', 'value', 'القيمة'), L(R`$E_m=\frac12Li^2$ avec $i=I_P$ : un nombre positif, non nul.`, R`$E_m=\frac12Li^2$ with $i=I_P$: a positive, non-zero number.`, R`$E_m=\frac12Li^2$ مع $i=I_P$: عدد موجب غير منعدم.`),
      L(R`Que signifie $\frac{di}{dt}=0$ pour l’énergie ?`, R`What does $\frac{di}{dt}=0$ mean for the energy?`, R`ماذا يعني $\frac{di}{dt}=0$ بالنسبة للطاقة؟`), L(R`Qu’elle ne varie plus.`, R`That it no longer changes.`, R`أنها لم تعد تتغير.`)]],
    M.energy);
  add('l13-u3',
    [L(R`Le générateur est déconnecté : peut-il recevoir de l’énergie ?`, R`The generator is disconnected: can it receive energy?`, R`المولد مفصول: هل يمكنه تلقي الطاقة؟`),
     L(R`Quels dipôles le courant de rupture traverse-t-il ?`, R`Which components does the breaking current flow through?`, R`ما ثنائيات القطب التي يعبرها تيار الانقطاع؟`)],
    [[L('le chemin du courant', 'the current’s path', 'مسار التيار'), L(R`La boucle {bobine, $R$, diode}.`, R`The loop {coil, $R$, diode}.`, R`الحلقة {الوشيعة، $R$، الصمام}.`),
      L(R`Que fait un courant dans une résistance ?`, R`What does a current do in a resistance?`, R`ماذا يفعل التيار في مقاومة؟`), L(R`Il la chauffe : effet Joule.`, R`It heats it: Joule effect.`, R`يسخنها: مفعول جول.`)]],
    M.energy);
  add('l13-a1',
    [L(R`$E_m=\frac12LI^2$ : commence par le carré de $I$.`, R`$E_m=\frac12LI^2$: start with the square of $I$.`, R`$E_m=\frac12LI^2$: ابدأ بمربع $I$.`),
     L(R`Le résultat est en joules ; convertis en mJ.`, R`The result is in joules; convert to mJ.`, R`النتيجة بالجول؛ حولها إلى mJ.`)],
    [[L('le carré', 'the square', 'المربع'), L(R`$0{,}24^2=0{,}0576$.`, R`$0.24^2=0.0576$.`, R`$0{,}24^2=0{,}0576$.`),
      L(R`Que vaut $\frac12\times0{,}5$ ?`, R`What is $\frac12\times0.5$?`, R`كم يساوي $\frac12\times0{,}5$؟`), L(R`$0{,}25$.`, R`$0.25$.`, R`$0{,}25$.`)],
     [L('produit', 'product', 'الجداء'), L(R`Multiplie $0{,}25$ par $0{,}0576$, puis passe en millijoules.`, R`Multiply $0.25$ by $0.0576$, then convert to millijoules.`, R`اضرب $0{,}25$ في $0{,}0576$ ثم حول إلى الميلي جول.`)]],
    M.energy);
  add('l13-a2',
    [L(R`Isole $i^2$ dans $E_m=\frac12Li^2$.`, R`Isolate $i^2$ in $E_m=\frac12Li^2$.`, R`استخرج $i^2$ من $E_m=\frac12Li^2$.`),
     L(R`Convertis $20\,\text{mJ}$ en joules ; n’oublie pas la racine carrée à la fin.`, R`Convert $20\,\text{mJ}$ to joules; do not forget the square root at the end.`, R`حول $20\,\text{mJ}$ إلى جول؛ لا تنس الجذر المربع في النهاية.`)],
    [[L('isoler', 'isolate', 'الاستخراج'), L(R`$i^2=\frac{2E_m}{L}=\frac{2\times0{,}02}{0{,}4}$.`, R`$i^2=\frac{2E_m}{L}=\frac{2\times0.02}{0.4}$.`, R`$i^2=\frac{2E_m}{L}=\frac{2\times0{,}02}{0{,}4}$.`),
      L(R`Que vaut $i^2$ ?`, R`What is $i^2$?`, R`كم يساوي $i^2$؟`), L(R`$0{,}1\,\text{A}^2$.`, R`$0.1\,\text{A}^2$.`, R`$0{,}1\,\text{A}^2$.`)],
     [L('racine', 'root', 'الجذر'), L(R`Prends $\sqrt{0{,}1}$.`, R`Take $\sqrt{0.1}$.`, R`خذ $\sqrt{0{,}1}$.`)]],
    M.energy);
  add('l13-m1',
    [L(R`La puissance reçue par un dipôle vaut $p=u\cdot i$. Pour la partie pure, $u=L\frac{di}{dt}$.`, R`The power received by a component is $p=u\cdot i$. For the pure part, $u=L\frac{di}{dt}$.`, R`القدرة التي يكتسبها ثنائي القطب $p=u\cdot i$. وبالنسبة للجزء المثالي $u=L\frac{di}{dt}$.`),
     L(R`Dérive $i^2$ par rapport au temps.`, R`Differentiate $i^2$ with respect to time.`, R`اشتق $i^2$ بالنسبة للزمن.`)],
    [[L('puissance', 'power', 'القدرة'), L(R`$p=L\,i\,\frac{di}{dt}$.`, R`$p=L\,i\,\frac{di}{dt}$.`, R`$p=L\,i\,\frac{di}{dt}$.`),
      L(R`Que vaut $\frac{d}{dt}(i^2)$ ?`, R`What is $\frac{d}{dt}(i^2)$?`, R`كم يساوي $\frac{d}{dt}(i^2)$؟`), L(R`$2\,i\frac{di}{dt}$ (dérivée d’une fonction composée).`, R`$2\,i\frac{di}{dt}$ (chain rule).`, R`$2\,i\frac{di}{dt}$ (مشتقة دالة مركبة).`)],
     [L('reconnaître une dérivée', 'spot a derivative', 'التعرف على مشتقة'), L(R`$L\,i\frac{di}{dt}$ est donc la moitié de $L\frac{d}{dt}(i^2)$.`, R`So $L\,i\frac{di}{dt}$ is half of $L\frac{d}{dt}(i^2)$.`, R`إذن $L\,i\frac{di}{dt}$ هو نصف $L\frac{d}{dt}(i^2)$.`)]],
    M.energy);
  add('l13-m2',
    [L(R`Pendant la rupture, $i=I_0e^{-t/\tau}$ : écris $E_m$ en fonction de $t$.`, R`During the break, $i=I_0e^{-t/\tau}$: write $E_m$ as a function of $t$.`, R`أثناء الانقطاع $i=I_0e^{-t/\tau}$: اكتب $E_m$ بدلالة $t$.`),
     L(R`Élever l’exponentielle au carré double son exposant.`, R`Squaring the exponential doubles its exponent.`, R`تربيع الأسية يضاعف أسها.`)],
    [[L('énergie au cours du temps', 'energy over time', 'الطاقة عبر الزمن'), L(R`$E_m=\frac12LI_0^2\,e^{-2t/\tau}$.`, R`$E_m=\frac12LI_0^2\,e^{-2t/\tau}$.`, R`$E_m=\frac12LI_0^2\,e^{-2t/\tau}$.`),
      L(R`Quelle équation traduit « divisée par 2 » ?`, R`Which equation means “halved”?`, R`أي معادلة تترجم «مقسومة على 2»؟`), L(R`$e^{-2t/\tau}=\frac12$.`, R`$e^{-2t/\tau}=\frac12$.`, R`$e^{-2t/\tau}=\frac12$.`)],
     [L('résoudre', 'solve', 'الحل'), L(R`Prends le logarithme : $\frac{2t}{\tau}=\ln2$.`, R`Take the logarithm: $\frac{2t}{\tau}=\ln2$.`, R`خذ اللوغاريتم: $\frac{2t}{\tau}=\ln2$.`)]],
    M.energy);

  /* ───── l14 ───── */
  add('l14-u2',
    [L(R`Loi d’Ohm pour le conducteur ohmique en régime permanent.`, R`Ohm’s law for the resistor in steady state.`, R`قانون أوم للموصل الأومي في النظام الدائم.`),
     L(R`Convertis $60\,\text{mA}$ en ampères.`, R`Convert $60\,\text{mA}$ to amperes.`, R`حول $60\,\text{mA}$ إلى الأمبير.`)],
    [[L('écrire', 'write', 'الكتابة'), L(R`$R=\frac{u_{R,\infty}}{I_P}=\frac{5{,}4}{0{,}06}$.`, R`$R=\frac{u_{R,\infty}}{I_P}=\frac{5.4}{0.06}$.`, R`$R=\frac{u_{R,\infty}}{I_P}=\frac{5{,}4}{0{,}06}$.`),
      L(R`Pourquoi ne pas utiliser $E$ ici ?`, R`Why not use $E$ here?`, R`لماذا لا نستعمل $E$ هنا؟`), L(R`$\frac{E}{I_P}$ donnerait la résistance totale.`, R`$\frac{E}{I_P}$ would give the total resistance.`, R`$\frac{E}{I_P}$ تعطي المقاومة الكلية.`)]],
    M.curves);
  add('l14-u3',
    [L(R`Calcule la résistance totale avec $E$ et $I_P$.`, R`Compute the total resistance with $E$ and $I_P$.`, R`احسب المقاومة الكلية بـ $E$ و$I_P$.`),
     L(R`Retire ensuite la résistance $R$ connue.`, R`Then subtract the known resistance $R$.`, R`ثم اطرح المقاومة المعروفة $R$.`)],
    [[L('résistance totale', 'total resistance', 'المقاومة الكلية'), L(R`$R+r=\frac{6}{0{,}06}$.`, R`$R+r=\frac{6}{0.06}$.`, R`$R+r=\frac{6}{0{,}06}$.`),
      L(R`Valeur ?`, R`Value?`, R`القيمة؟`), L(R`$100\,\Omega$.`, R`$100\,\Omega$.`, R`$100\,\Omega$.`)],
     [L('soustraire', 'subtract', 'الطرح'), L(R`Enlève $R=90\,\Omega$.`, R`Subtract $R=90\,\Omega$.`, R`اطرح $R=90\,\Omega$.`)]],
    M.curves);
  add('l14-a1',
    [L(R`En régime permanent, l’équation donne $(R'+r)\,I_P=E$.`, R`In steady state the equation gives $(R'+r)\,I_P=E$.`, R`في النظام الدائم تعطي المعادلة $(R'+r)\,I_P=E$.`),
     L(R`Calcule $\frac{E}{I_P}$, puis retire $R'$.`, R`Compute $\frac{E}{I_P}$, then subtract $R'$.`, R`احسب $\frac{E}{I_P}$ ثم اطرح $R'$.`)],
    [[L('résistance totale', 'total resistance', 'المقاومة الكلية'), L(R`$\frac{4}{0{,}30}\approx13{,}3\,\Omega$.`, R`$\frac{4}{0.30}\approx13.3\,\Omega$.`, R`$\frac{4}{0{,}30}\approx13{,}3\,\Omega$.`),
      L(R`Que reste-t-il après avoir retiré $R'=10\,\Omega$ ?`, R`What is left after subtracting $R'=10\,\Omega$?`, R`ماذا يبقى بعد طرح $R'=10\,\Omega$؟`), L(R`La résistance de la bobine.`, R`The coil’s resistance.`, R`مقاومة الوشيعة.`)]],
    M.curves);
  add('l14-a2',
    [L(R`De $\tau=\frac{L}{R_T}$, isole $L$.`, R`From $\tau=\frac{L}{R_T}$, isolate $L$.`, R`من $\tau=\frac{L}{R_T}$ استخرج $L$.`),
     L(R`$1{,}0\,\text{ms}=10^{-3}\,\text{s}$.`, R`$1.0\,\text{ms}=10^{-3}\,\text{s}$.`, R`$1{,}0\,\text{ms}=10^{-3}\,\text{s}$.`)],
    [[L('isoler', 'isolate', 'الاستخراج'), L(R`$L=\tau\,R_T$.`, R`$L=\tau\,R_T$.`, R`$L=\tau\,R_T$.`),
      L(R`Calcule $10^{-3}\times100$.`, R`Compute $10^{-3}\times100$.`, R`احسب $10^{-3}\times100$.`), L(R`$0{,}1$, en henry.`, R`$0.1$, in henry.`, R`$0{,}1$ بالهنري.`)]],
    M.henry);
  add('l14-m1',
    [L(R`$u_L$ décroît de $E$ vers $u_{L,\infty}\neq0$ : à $t=\tau$, il reste $37\,\%$ de l’<em>écart</em> $E-u_{L,\infty}$.`, R`$u_L$ falls from $E$ to $u_{L,\infty}\neq0$: at $t=\tau$, $37\,\%$ of the <em>gap</em> $E-u_{L,\infty}$ remains.`, R`$u_L$ يتناقص من $E$ نحو $u_{L,\infty}\neq0$: عند $t=\tau$ يبقى $37\,\%$ من <em>الفرق</em> $E-u_{L,\infty}$.`),
     L(R`Ajoute ce reste à la valeur finale.`, R`Add what remains to the final value.`, R`أضف هذا الباقي إلى القيمة النهائية.`)],
    [[L('écart', 'gap', 'الفرق'), L(R`$E-u_{L,\infty}=6-0{,}29=5{,}71\,\text{V}$.`, R`$E-u_{L,\infty}=6-0.29=5.71\,\text{V}$.`, R`$E-u_{L,\infty}=6-0{,}29=5{,}71\,\text{V}$.`),
      L(R`Que vaut $0{,}37\times5{,}71$ ?`, R`What is $0.37\times5.71$?`, R`كم يساوي $0{,}37\times5{,}71$؟`), L(R`Environ $2{,}1\,\text{V}$.`, R`About $2.1\,\text{V}$.`, R`حوالي $2{,}1\,\text{V}$.`)],
     [L('valeur cherchée', 'target value', 'القيمة المطلوبة'), L(R`Ajoute $0{,}29\,\text{V}$.`, R`Add $0.29\,\text{V}$.`, R`أضف $0{,}29\,\text{V}$.`)]],
    M.tau);
  add('l14-m2',
    [L(R`$L=\tau\,(R+r)$ : la résistance totale, pas seulement $R$.`, R`$L=\tau\,(R+r)$: the total resistance, not just $R$.`, R`$L=\tau\,(R+r)$: المقاومة الكلية وليس $R$ وحدها.`),
     L(R`$2\,\text{ms}=2\times10^{-3}\,\text{s}$.`, R`$2\,\text{ms}=2\times10^{-3}\,\text{s}$.`, R`$2\,\text{ms}=2\times10^{-3}\,\text{s}$.`)],
    [[L('résistance totale', 'total resistance', 'المقاومة الكلية'), L(R`$R+r=210\,\Omega$.`, R`$R+r=210\,\Omega$.`, R`$R+r=210\,\Omega$.`),
      L(R`Calcule $2\times10^{-3}\times210$.`, R`Compute $2\times10^{-3}\times210$.`, R`احسب $2\times10^{-3}\times210$.`), L(R`$0{,}42$.`, R`$0.42$.`, R`$0{,}42$.`)]],
    M.henry);

  /* ───── Défi 1 ───── */
  add('ch1-q1',
    [L(R`Laquelle des tensions du circuit est constante ? Laquelle part de $0$ ?`, R`Which voltage in the circuit is constant? Which starts at $0$?`, R`أي توتر في الدارة ثابت؟ وأيها ينطلق من $0$؟`),
     L(R`À $t=0$, $i=0$ par continuité.`, R`At $t=0$, $i=0$ by continuity.`, R`عند $t=0$ يكون $i=0$ بالاتصال.`)],
    [[L('courbe (1)', 'curve (1)', 'المنحنى (1)'), L(R`Constante à $6\,\text{V}$ : c’est $E$.`, R`Constant at $6\,\text{V}$: it is $E$.`, R`ثابت عند $6\,\text{V}$: إنه $E$.`),
      L(R`Quelle tension est proportionnelle à $i$ ?`, R`Which voltage is proportional to $i$?`, R`أي توتر يتناسب مع $i$؟`), L(R`Celle du conducteur ohmique.`, R`The resistor’s.`, R`توتر الموصل الأومي.`)]],
    M.cont);
  add('ch1-q2',
    [L(R`Quel dipôle du circuit peut s’opposer à une variation de courant ?`, R`Which component can oppose a change of current?`, R`أي ثنائي قطب في الدارة يمكنه ممانعة تغير التيار؟`),
     L(R`Quel terme de la loi de la bobine agit pendant l’établissement ?`, R`Which term of the coil law acts during the build-up?`, R`أي حد من قانون الوشيعة يعمل أثناء الإقامة؟`)],
    [[L('identifier', 'identify', 'التحديد'), L(R`Le terme $L\frac{di}{dt}$, non nul tant que $i$ augmente.`, R`The term $L\frac{di}{dt}$, non-zero while $i$ rises.`, R`الحد $L\frac{di}{dt}$، غير منعدم ما دام $i$ يتزايد.`),
      L(R`Un conducteur ohmique peut-il retarder le courant ?`, R`Can a resistor delay the current?`, R`هل يمكن لموصل أومي تأخير التيار؟`), L(R`Non : $u=Ri$ à chaque instant.`, R`No: $u=Ri$ at every instant.`, R`لا: $u=Ri$ في كل لحظة.`)]],
    M.role);
  add('ch1-q3',
    [L(R`Écris $E=u_R+u_L$ avec les lois de chaque dipôle.`, R`Write $E=u_R+u_L$ with each component’s law.`, R`اكتب $E=u_R+u_L$ بقوانين ثنائيات القطب.`),
     L(R`Divise par $R+r$ pour avoir $i$ avec le coefficient $1$.`, R`Divide by $R+r$ so that $i$ has coefficient $1$.`, R`اقسم على $R+r$ ليكون معامل $i$ يساوي $1$.`)],
    [[L('lois', 'laws', 'القوانين'), L(R`$E=Ri+ri+L\frac{di}{dt}$.`, R`$E=Ri+ri+L\frac{di}{dt}$.`, R`$E=Ri+ri+L\frac{di}{dt}$.`),
      L(R`Regroupe les termes en $i$.`, R`Group the $i$ terms.`, R`اجمع الحدود التي فيها $i$.`), L(R`$(R+r)\,i$.`, R`$(R+r)\,i$.`, R`$(R+r)\,i$.`)]],
    M.ode);
  add('ch1-q4',
    [L(R`Compare avec la forme $\tau\frac{di}{dt}+i=I_P$.`, R`Compare with the form $\tau\frac{di}{dt}+i=I_P$.`, R`قارن مع الشكل $\tau\frac{di}{dt}+i=I_P$.`),
     L(R`Contrôle les unités : $\tau$ en secondes, $I_P$ en ampères.`, R`Check units: $\tau$ in seconds, $I_P$ in amperes.`, R`راقب الوحدات: $\tau$ بالثانية و$I_P$ بالأمبير.`)],
    [[L('identifier', 'identify', 'المطابقة'), L(R`Le coefficient de $\frac{di}{dt}$ est $\tau$, le second membre est $I_P$.`, R`The coefficient of $\frac{di}{dt}$ is $\tau$, the right-hand side is $I_P$.`, R`معامل $\frac{di}{dt}$ هو $\tau$ والطرف الثاني هو $I_P$.`),
      L(R`$\frac{\text{H}}{\Omega}$ est-il un temps ?`, R`Is $\frac{\text{H}}{\Omega}$ a time?`, R`هل $\frac{\text{H}}{\Omega}$ زمن؟`), L(R`Oui, car $\text{H}=\Omega\cdot\text{s}$.`, R`Yes, since $\text{H}=\Omega\cdot\text{s}$.`, R`نعم لأن $\text{H}=\Omega\cdot\text{s}$.`)]],
    M.tau);
  add('ch1-q5',
    [L(R`$R$ se calcule avec la tension de $R$ ; $R+r$ avec $E$.`, R`$R$ is computed from the resistor’s voltage; $R+r$ from $E$.`, R`$R$ تحسب بتوتر $R$؛ و$R+r$ بـ $E$.`),
     L(R`$60\,\text{mA}=0{,}06\,\text{A}$.`, R`$60\,\text{mA}=0.06\,\text{A}$.`, R`$60\,\text{mA}=0{,}06\,\text{A}$.`)],
    [[L('$R$', '$R$', '$R$'), L(R`$\frac{5{,}4}{0{,}06}$.`, R`$\frac{5.4}{0.06}$.`, R`$\frac{5{,}4}{0{,}06}$.`),
      L(R`Et $\frac{6}{0{,}06}$ ?`, R`And $\frac{6}{0.06}$?`, R`و$\frac{6}{0{,}06}$؟`), L(R`$100\,\Omega$, la résistance totale.`, R`$100\,\Omega$, the total resistance.`, R`$100\,\Omega$، المقاومة الكلية.`)],
     [L('$r$', '$r$', '$r$'), L(R`Fais la différence des deux résultats.`, R`Take the difference of the two results.`, R`احسب فرق النتيجتين.`)]],
    M.curves);
  add('ch1-q6',
    [L(R`Calcule d’abord $L=\tau(R+r)$, puis la résistance totale qui donne $\tau'=2\,\text{ms}$.`, R`First compute $L=\tau(R+r)$, then the total resistance giving $\tau'=2\,\text{ms}$.`, R`احسب أولا $L=\tau(R+r)$ ثم المقاومة الكلية التي تعطي $\tau'=2\,\text{ms}$.`),
     L(R`La bobine ne change pas : $r=10\,\Omega$ reste dans la résistance totale.`, R`The coil does not change: $r=10\,\Omega$ stays in the total resistance.`, R`الوشيعة لا تتغير: $r=10\,\Omega$ تبقى في المقاومة الكلية.`)],
    [[L('nouvelle résistance totale', 'new total resistance', 'المقاومة الكلية الجديدة'), L(R`$R+r=\frac{L}{\tau'}=\frac{0{,}1}{2\times10^{-3}}$.`, R`$R+r=\frac{L}{\tau'}=\frac{0.1}{2\times10^{-3}}$.`, R`$R+r=\frac{L}{\tau'}=\frac{0{,}1}{2\times10^{-3}}$.`),
      L(R`Valeur ?`, R`Value?`, R`القيمة؟`), L(R`$50\,\Omega$.`, R`$50\,\Omega$.`, R`$50\,\Omega$.`)],
     [L('en déduire $R$', 'deduce $R$', 'استنتاج $R$'), L(R`Retire $r$.`, R`Subtract $r$.`, R`اطرح $r$.`)]],
    M.tau);

  /* ───── Défi 2 ───── */
  add('ch2-q1',
    [L(R`Entre A et B : une bobine réelle. Entre B et C : un conducteur ohmique.`, R`Between A and B: a real coil. Between B and C: a resistor.`, R`بين A وB: وشيعة حقيقية. بين B وC: موصل أومي.`),
     L(R`La bobine a une résistance $r=10\,\Omega$ : ne l’oublie pas.`, R`The coil has a resistance $r=10\,\Omega$: do not forget it.`, R`للوشيعة مقاومة $r=10\,\Omega$: لا تنسها.`)],
    [[L('bobine', 'coil', 'الوشيعة'), L(R`Deux termes : résistif et inductif.`, R`Two terms: resistive and inductive.`, R`حدان: مقاومي وتحريضي.`),
      L(R`Et le conducteur ohmique ?`, R`And the resistor?`, R`والموصل الأومي؟`), L(R`Loi d’Ohm, sans dérivée.`, R`Ohm’s law, no derivative.`, R`قانون أوم دون مشتقة.`)]],
    M.coil);
  add('ch2-q2',
    [L(R`À $t=0$, quelle tension est nulle ? Laquelle vaut $E$ ?`, R`At $t=0$, which voltage is zero? Which equals $E$?`, R`عند $t=0$ أي توتر منعدم؟ وأيها يساوي $E$؟`),
     L(R`La tension proportionnelle à $i$ démarre à $0$.`, R`The voltage proportional to $i$ starts at $0$.`, R`التوتر المتناسب مع $i$ ينطلق من $0$.`)],
    [[L('valeurs initiales', 'initial values', 'القيم البدئية'), L(R`$u_{BC}(0)=0$ et $u_{AB}(0)=E$.`, R`$u_{BC}(0)=0$ and $u_{AB}(0)=E$.`, R`$u_{BC}(0)=0$ و$u_{AB}(0)=E$.`),
      L(R`Quelle courbe part de $0$ ?`, R`Which curve starts at $0$?`, R`أي منحنى ينطلق من $0$؟`), L(R`La courbe (1).`, R`Curve (1).`, R`المنحنى (1).`)]],
    M.curves);
  add('ch2-q3',
    [L(R`$I_P=\frac{E}{R+r}$ : la résistance totale de la maille.`, R`$I_P=\frac{E}{R+r}$: the total resistance of the loop.`, R`$I_P=\frac{E}{R+r}$: المقاومة الكلية للحلقة.`),
     L(R`Vérifie avec la courbe : $\frac{5{,}71}{200}$ doit donner le même courant.`, R`Check with the curve: $\frac{5.71}{200}$ must give the same current.`, R`تحقق بالمنحنى: $\frac{5{,}71}{200}$ يجب أن يعطي نفس التيار.`)],
    [[L('calcul', 'computation', 'الحساب'), L(R`$\frac{6}{210}$ en ampères.`, R`$\frac{6}{210}$ in amperes.`, R`$\frac{6}{210}$ بالأمبير.`),
      L(R`En mA ?`, R`In mA?`, R`بـ mA؟`), L(R`Multiplie par $1000$.`, R`Multiply by $1000$.`, R`اضرب في $1000$.`)]],
    M.curves);
  add('ch2-q4',
    [L(R`Combien de temps dure le régime transitoire ?`, R`How long does the transient last?`, R`كم يدوم النظام الانتقالي؟`),
     L(R`Le phénomène se répète-t-il, ou ne se produit-il qu’une fois ?`, R`Does the phenomenon repeat, or happen only once?`, R`هل تتكرر الظاهرة أم تحدث مرة واحدة؟`)],
    [[L('durée', 'duration', 'المدة'), L(R`Environ $5\tau$, soit une dizaine de millisecondes.`, R`About $5\tau$, roughly ten milliseconds.`, R`حوالي $5\tau$، أي نحو عشر ميلي ثوان.`),
      L(R`Un oscilloscope ordinaire affiche-t-il bien un événement unique ?`, R`Does an ordinary oscilloscope display a single event well?`, R`هل يعرض راسم التذبذب العادي حدثا وحيدا بشكل جيد؟`), L(R`Non : il lui faut un signal périodique.`, R`No: it needs a periodic signal.`, R`لا: يحتاج إشارة دورية.`)]],
    M.scope);
  add('ch2-q5',
    [L(R`La courbe (1) est croissante : à $t=\tau$ elle atteint $63\,\%$ de sa valeur finale.`, R`Curve (1) rises: at $t=\tau$ it reaches $63\,\%$ of its final value.`, R`المنحنى (1) تزايدي: عند $t=\tau$ يبلغ $63\,\%$ من قيمته النهائية.`),
     L(R`Sa valeur finale est $5{,}71\,\text{V}$, pas $6\,\text{V}$.`, R`Its final value is $5.71\,\text{V}$, not $6\,\text{V}$.`, R`قيمته النهائية $5{,}71\,\text{V}$ وليس $6\,\text{V}$.`)],
    [[L('ordonnée', 'ordinate', 'الأرتوب'), L(R`$0{,}63\times5{,}71$.`, R`$0.63\times5.71$.`, R`$0{,}63\times5{,}71$.`),
      L(R`Valeur ?`, R`Value?`, R`القيمة؟`), L(R`Environ $3{,}6\,\text{V}$.`, R`About $3.6\,\text{V}$.`, R`حوالي $3{,}6\,\text{V}$.`)],
     [L('lecture', 'reading', 'القراءة'), L(R`L’énoncé indique l’instant où la courbe passe par cette valeur.`, R`The statement gives the time at which the curve passes this value.`, R`النص يعطي اللحظة التي يمر فيها المنحنى من هذه القيمة.`)]],
    M.tau);
  add('ch2-q6',
    [L(R`$L=\tau\,(R+r)$ avec $\tau$ en secondes.`, R`$L=\tau\,(R+r)$ with $\tau$ in seconds.`, R`$L=\tau\,(R+r)$ مع $\tau$ بالثانية.`),
     L(R`Pour les unités : $u=L\frac{di}{dt}$ donne l’unité de $L$, $u=Ri$ celle de $R$.`, R`For units: $u=L\frac{di}{dt}$ gives the unit of $L$, $u=Ri$ that of $R$.`, R`بالنسبة للوحدات: $u=L\frac{di}{dt}$ يعطي وحدة $L$ و$u=Ri$ وحدة $R$.`)],
    [[L('valeur', 'value', 'القيمة'), L(R`$2\times10^{-3}\times210$.`, R`$2\times10^{-3}\times210$.`, R`$2\times10^{-3}\times210$.`),
      L(R`Unité de $L$ ?`, R`Unit of $L$?`, R`وحدة $L$؟`), L(R`$\text{V}\cdot\text{s}\cdot\text{A}^{-1}$.`, R`$\text{V}\cdot\text{s}\cdot\text{A}^{-1}$.`, R`$\text{V}\cdot\text{s}\cdot\text{A}^{-1}$.`)],
     [L('rapport', 'ratio', 'النسبة'), L(R`Divise l’unité de $L$ par celle de $R$ : les volts et les ampères se simplifient.`, R`Divide the unit of $L$ by that of $R$: volts and amperes cancel.`, R`اقسم وحدة $L$ على وحدة $R$: يختزل الفولط والأمبير.`)]],
    M.henry);

  /* ───── Défi 3 ───── */
  add('ch3-q1',
    [L(R`Avant l’ouverture, le régime permanent est atteint.`, R`Before opening, the steady state is reached.`, R`قبل الفتح يكون النظام الدائم قد بلغ.`),
     L(R`Le courant d’une bobine ne saute pas.`, R`The current in a coil does not jump.`, R`تيار الوشيعة لا يقفز.`)],
    [[L('résistance totale', 'total resistance', 'المقاومة الكلية'), L(R`$R+r=72+8$.`, R`$R+r=72+8$.`, R`$R+r=72+8$.`),
      L(R`Calcule $\frac{12}{80}$.`, R`Compute $\frac{12}{80}$.`, R`احسب $\frac{12}{80}$.`), L(R`En ampères : $0{,}15$.`, R`In amperes: $0.15$.`, R`بالأمبير: $0{,}15$.`)]],
    M.cont);
  add('ch3-q2',
    [L(R`Loi d’additivité dans la boucle {bobine, $R$, diode} : $u_R+u_L=0$.`, R`Addition law in the loop {coil, $R$, diode}: $u_R+u_L=0$.`, R`قانون الإضافية في الحلقة {الوشيعة، $R$، الصمام}: $u_R+u_L=0$.`),
     L(R`Puis $\tau=\frac ab$.`, R`Then $\tau=\frac ab$.`, R`ثم $\tau=\frac ab$.`)],
    [[L('coefficients', 'coefficients', 'المعاملات'), L(R`$a=L=0{,}8$ et $b=R+r=80$ ; pas de générateur, donc $c=0$.`, R`$a=L=0.8$ and $b=R+r=80$; no generator, so $c=0$.`, R`$a=L=0{,}8$ و$b=R+r=80$؛ لا مولد، إذن $c=0$.`),
      L(R`$\frac{0{,}8}{80}$ en secondes ?`, R`$\frac{0.8}{80}$ in seconds?`, R`$\frac{0{,}8}{80}$ بالثانية؟`), L(R`$0{,}01\,\text{s}$.`, R`$0.01\,\text{s}$.`, R`$0{,}01\,\text{s}$.`)]],
    M.brk);
  add('ch3-q3',
    [L(R`Juste après l’ouverture, $i=I_0$ et $u_L=-u_R$.`, R`Just after opening, $i=I_0$ and $u_L=-u_R$.`, R`مباشرة بعد الفتح $i=I_0$ و$u_L=-u_R$.`),
     L(R`$u_R=RI_0$ avec $R=72\,\Omega$.`, R`$u_R=RI_0$ with $R=72\,\Omega$.`, R`$u_R=RI_0$ مع $R=72\,\Omega$.`)],
    [[L('tension de $R$', 'voltage of $R$', 'توتر $R$'), L(R`$72\times0{,}15$.`, R`$72\times0.15$.`, R`$72\times0{,}15$.`),
      L(R`Valeur ?`, R`Value?`, R`القيمة؟`), L(R`$10{,}8\,\text{V}$.`, R`$10.8\,\text{V}$.`, R`$10{,}8\,\text{V}$.`)],
     [L('signe', 'sign', 'الإشارة'), L(R`Applique $u_L=-u_R$.`, R`Apply $u_L=-u_R$.`, R`طبق $u_L=-u_R$.`)]],
    M.brk);
  add('ch3-q4',
    [L(R`$E_m=\frac12LI_0^2$ avec le courant juste avant l’ouverture.`, R`$E_m=\frac12LI_0^2$ with the current just before opening.`, R`$E_m=\frac12LI_0^2$ بالتيار مباشرة قبل الفتح.`),
     L(R`$0{,}15^2=0{,}0225$.`, R`$0.15^2=0.0225$.`, R`$0{,}15^2=0{,}0225$.`)],
    [[L('calcul', 'computation', 'الحساب'), L(R`$\frac12\times0{,}8=0{,}4$, puis $0{,}4\times0{,}0225$.`, R`$\frac12\times0.8=0.4$, then $0.4\times0.0225$.`, R`$\frac12\times0{,}8=0{,}4$ ثم $0{,}4\times0{,}0225$.`),
      L(R`En joules ?`, R`In joules?`, R`بالجول؟`), L(R`$0{,}009\,\text{J}$.`, R`$0.009\,\text{J}$.`, R`$0{,}009\,\text{J}$.`)]],
    M.energy);
  add('ch3-q5',
    [L(R`$4{,}5\,\text{mJ}$ est la moitié de l’énergie initiale.`, R`$4.5\,\text{mJ}$ is half the initial energy.`, R`$4{,}5\,\text{mJ}$ هي نصف الطاقة البدئية.`),
     L(R`L’énergie décroît comme $e^{-2t/\tau}$.`, R`The energy decays like $e^{-2t/\tau}$.`, R`الطاقة تتناقص مثل $e^{-2t/\tau}$.`)],
    [[L('équation', 'equation', 'المعادلة'), L(R`$e^{-2t/\tau}=\frac12$, donc $t=\frac{\tau\ln2}{2}$.`, R`$e^{-2t/\tau}=\frac12$, so $t=\frac{\tau\ln2}{2}$.`, R`$e^{-2t/\tau}=\frac12$، إذن $t=\frac{\tau\ln2}{2}$.`),
      L(R`Avec $\tau=10\,\text{ms}$ ?`, R`With $\tau=10\,\text{ms}$?`, R`مع $\tau=10\,\text{ms}$؟`), L(R`$5\times0{,}693$ ms.`, R`$5\times0.693$ ms.`, R`$5\times0{,}693$ ms.`)]],
    M.energy);
  add('ch3-q6',
    [L(R`$L=\tau\,(R+r)$ avec la valeur mesurée de $\tau$.`, R`$L=\tau\,(R+r)$ with the measured $\tau$.`, R`$L=\tau\,(R+r)$ بالقيمة المقيسة لـ $\tau$.`),
     L(R`$12{,}5\,\text{ms}=1{,}25\times10^{-2}\,\text{s}$.`, R`$12.5\,\text{ms}=1.25\times10^{-2}\,\text{s}$.`, R`$12{,}5\,\text{ms}=1{,}25\times10^{-2}\,\text{s}$.`)],
    [[L('calcul', 'computation', 'الحساب'), L(R`$1{,}25\times10^{-2}\times80$.`, R`$1.25\times10^{-2}\times80$.`, R`$1{,}25\times10^{-2}\times80$.`),
      L(R`Un $\tau$ plus long que prévu signifie quoi pour $L$ ?`, R`What does a longer $\tau$ than expected mean for $L$?`, R`ماذا تعني $\tau$ أطول من المتوقع بالنسبة لـ $L$؟`), L(R`Une inductance plus grande que $0{,}8\,\text{H}$.`, R`An inductance larger than $0.8\,\text{H}$.`, R`معامل تحريض أكبر من $0{,}8\,\text{H}$.`)]],
    M.henry);
})(window.SUITES);
