/* Le dipôle RL · integrated challenges, flashcards and active-recall prompts. Pre-authored.
   Challenge 1 follows exercise 2 of the course, challenge 2 exercise 4. Challenge 3 is a synthesis exercise written for
   this module (not an official exam subject). Graph readings are given as measured values (see sourceNotes). */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const N = (s) => L(s, s.replace(/\{,\}/g, '.'), s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });

  S.challenges = [
    /* ───────── Défi 1 · exercice 2 ───────── */
    { id: 'ch1', requires: ['l4', 'l5', 'l6', 'l7', 'l9', 'l14'],
      title: L('Défi 1 · Établissement du courant (exercice 2)', 'Challenge 1 · Current build-up (exercise 2)', 'التحدي 1 · إقامة التيار (التمرين 2)'),
      intro: L(
R`<p>Un générateur idéal $E=6\,\text{V}$, un conducteur ohmique de résistance $R$ et une bobine $(L,r)$ sont montés en série. À $t=0$ on ferme K. Un système d’acquisition enregistre deux tensions : la courbe (1) reste constante à $6\,\text{V}$ ; la courbe (2) part de $0$ et se stabilise à $5{,}4\,\text{V}$. En régime permanent l’ampèremètre indique $I_P=60\,\text{mA}$. La courbe (2) atteint $63\,\%$ de sa valeur finale à $t=1{,}0\,\text{ms}$.</p>`,
R`<p>An ideal source $E=6\,\text{V}$, a resistor $R$ and a coil $(L,r)$ are connected in series. At $t=0$ K is closed. A data logger records two voltages: curve (1) stays at $6\,\text{V}$; curve (2) starts at $0$ and levels off at $5.4\,\text{V}$. In steady state the ammeter reads $I_P=60\,\text{mA}$. Curve (2) reaches $63\,\%$ of its final value at $t=1.0\,\text{ms}$.</p>`,
R`<p>نركب على التوالي مولدا مثاليا $E=6\,\text{V}$ وموصلا أوميا مقاومته $R$ ووشيعة $(L,r)$. عند $t=0$ نغلق K. يسجل نظام معلوماتي توترين: المنحنى (1) يبقى ثابتا عند $6\,\text{V}$؛ والمنحنى (2) ينطلق من $0$ ويستقر عند $5{,}4\,\text{V}$. في النظام الدائم يشير الأمبيرمتر إلى $I_P=60\,\text{mA}$. يبلغ المنحنى (2) نسبة $63\,\%$ من قيمته النهائية عند $t=1{,}0\,\text{ms}$.</p>`),
      questions: [
        { id: 'ch1-q1', concept: 'l9', difficulty: 2, skill: L('Identifier la courbe', 'Identifying the curve', 'التعرف على المنحنى'),
          stem: L(R`Quelle tension représente la courbe (2) ?`, R`Which voltage does curve (2) show?`, R`أي توتر يمثله المنحنى (2)؟`),
          options: [
            ok(L(R`$u_R$, la tension aux bornes du conducteur ohmique`, R`$u_R$, the voltage across the resistor`, R`$u_R$، التوتر بين مربطي الموصل الأومي`)),
            no(L(R`$u_L$, la tension aux bornes de la bobine`, R`$u_L$, the voltage across the coil`, R`$u_L$، التوتر بين مربطي الوشيعة`), L(R`$u_L$ part de $E=6\,\text{V}$ à $t=0$ ; la courbe (2) part de $0$.`, R`$u_L$ starts at $E=6\,\text{V}$ at $t=0$; curve (2) starts at $0$.`, R`$u_L$ ينطلق من $E=6\,\text{V}$ عند $t=0$؛ والمنحنى (2) ينطلق من $0$.`), 'continuity'),
            no(L(R`La tension du générateur`, R`The generator’s voltage`, R`توتر المولد`), L(R`La tension du générateur est constante : c’est la courbe (1).`, R`The generator’s voltage is constant: it is curve (1).`, R`توتر المولد ثابت: إنه المنحنى (1).`), 'additivity'),
            no(L(R`$u_R+u_L$`, R`$u_R+u_L$`, R`$u_R+u_L$`), L(R`$u_R+u_L=E$ est constante à chaque instant.`, R`$u_R+u_L=E$ is constant at every instant.`, R`$u_R+u_L=E$ ثابت في كل لحظة.`), 'additivity')
          ], answer: 0,
          explanation: L(R`$u_R=Ri$ suit le courant : nulle à $t=0$ (continuité de $i$), croissante, puis constante en régime permanent.`, R`$u_R=Ri$ follows the current: zero at $t=0$ (continuity of $i$), rising, then constant in steady state.`, R`$u_R=Ri$ يتبع التيار: منعدم عند $t=0$ (اتصال $i$)، متزايد، ثم ثابت في النظام الدائم.`) },
        { id: 'ch1-q2', concept: 'l4', difficulty: 1, skill: L('Le phénomène observé', 'The observed phenomenon', 'الظاهرة الملاحظة'),
          stem: L(R`Pourquoi $u_R$ (donc $i$) n’atteint-elle pas instantanément sa valeur finale ?`, R`Why does $u_R$ (hence $i$) not reach its final value instantly?`, R`لماذا لا يبلغ $u_R$ (أي $i$) قيمته النهائية لحظيا؟`),
          options: [
            ok(L(R`La bobine s’oppose à la variation du courant (auto-induction) : elle retarde son établissement`, R`The coil opposes the change of current (self-induction): it delays its build-up`, R`الوشيعة تمانع تغير التيار (التحريض الذاتي): تؤخر إقامته`)),
            no(L(R`Le générateur met du temps à fournir sa tension`, R`The generator takes time to supply its voltage`, R`المولد يستغرق وقتا ليعطي توتره`), L(R`La courbe (1) montre que $E$ est établie dès $t=0$.`, R`Curve (1) shows $E$ is present from $t=0$.`, R`المنحنى (1) يبين أن $E$ مقام منذ $t=0$.`), 'role-coil'),
            no(L(R`La résistance $r$ de la bobine freine le courant`, R`The coil’s resistance $r$ slows the current down`, R`مقاومة الوشيعة $r$ تبطئ التيار`), L(R`$r$ diminue la valeur finale, mais le retard vient de $L$ (une résistance seule n’introduit aucun retard).`, R`$r$ lowers the final value, but the delay comes from $L$ (a resistor alone causes no delay).`, R`$r$ تنقص القيمة النهائية، لكن التأخر يأتي من $L$ (المقاومة وحدها لا تحدث أي تأخر).`), 'coil-model'),
            no(L(R`Le conducteur ohmique se charge comme un condensateur`, R`The resistor charges up like a capacitor`, R`الموصل الأومي يشحن كمكثف`), L(R`Un conducteur ohmique ne stocke rien : $u_R=Ri$ à chaque instant.`, R`A resistor stores nothing: $u_R=Ri$ at every instant.`, R`الموصل الأومي لا يخزن شيئا: $u_R=Ri$ في كل لحظة.`), 'physical-meaning')
          ], answer: 0,
          explanation: L(R`Le terme $L\frac{di}{dt}$ crée une tension qui s’oppose à l’augmentation de $i$ : le courant s’établit progressivement (régime transitoire).`, R`The term $L\frac{di}{dt}$ creates a voltage that opposes the rise of $i$: the current builds up gradually (transient).`, R`الحد $L\frac{di}{dt}$ يحدث توترا يمانع ازدياد $i$: يقام التيار تدريجيا (نظام انتقالي).`) },
        { id: 'ch1-q3', concept: 'l5', difficulty: 2, skill: L('Équation différentielle', 'Differential equation', 'المعادلة التفاضلية'),
          stem: L(R`Quelle équation différentielle vérifie $i$ ?`, R`Which differential equation does $i$ satisfy?`, R`ما المعادلة التفاضلية التي يحققها $i$؟`),
          options: [
            ok(same(R`$\dfrac{L}{R+r}\,\dfrac{di}{dt}+i=\dfrac{E}{R+r}$`)),
            no(same(R`$\dfrac{L}{R}\,\dfrac{di}{dt}+i=\dfrac{E}{R}$`), L(R`La bobine a une résistance $r$ : le courant traverse $R$ et $r$.`, R`The coil has a resistance $r$: the current flows through $R$ and $r$.`, R`للوشيعة مقاومة $r$: التيار يعبر $R$ و$r$.`), 'coil-model'),
            no(same(R`$\dfrac{R+r}{L}\,\dfrac{di}{dt}+i=\dfrac{E}{R+r}$`), L(R`Le coefficient de $\frac{di}{dt}$ est un temps : $\frac{L}{R+r}$.`, R`The coefficient of $\frac{di}{dt}$ is a time: $\frac{L}{R+r}$.`, R`معامل $\frac{di}{dt}$ زمن: $\frac{L}{R+r}$.`), 'tau-formula'),
            no(same(R`$\dfrac{L}{R+r}\,\dfrac{di}{dt}+i=0$`), L(R`Le générateur alimente le circuit : le second membre n’est pas nul.`, R`The generator supplies the circuit: the right-hand side is not zero.`, R`المولد يغذي الدارة: الطرف الثاني غير منعدم.`), 'diff-equation')
          ], answer: 0,
          explanation: L(R`$E=Ri+ri+L\frac{di}{dt}$, puis division par $R+r$ : $\frac{L}{R+r}\frac{di}{dt}+i=\frac{E}{R+r}$.`, R`$E=Ri+ri+L\frac{di}{dt}$, then divide by $R+r$: $\frac{L}{R+r}\frac{di}{dt}+i=\frac{E}{R+r}$.`, R`$E=Ri+ri+L\frac{di}{dt}$ ثم القسمة على $R+r$: $\frac{L}{R+r}\frac{di}{dt}+i=\frac{E}{R+r}$.`) },
        { id: 'ch1-q4', concept: 'l7', difficulty: 2, skill: L('$\\tau$ et $I_P$ littéraux', 'Symbolic $\\tau$ and $I_P$', '$\\tau$ و$I_P$ حرفيا'),
          stem: L(R`La solution s’écrit $i=I_P\left(1-e^{-t/\tau}\right)$. Quelles sont les expressions de $\tau$ et de $I_P$ ?`, R`The solution is $i=I_P\left(1-e^{-t/\tau}\right)$. What are the expressions of $\tau$ and $I_P$?`, R`يكتب الحل $i=I_P\left(1-e^{-t/\tau}\right)$. ما تعبيرا $\tau$ و$I_P$؟`),
          options: [
            ok(same(R`$\tau=\dfrac{L}{R+r}$ ; $I_P=\dfrac{E}{R+r}$`)),
            no(same(R`$\tau=\dfrac{R+r}{L}$ ; $I_P=\dfrac{E}{R+r}$`), L(R`$\frac{R+r}{L}$ est en $\text{s}^{-1}$ : c’est $\frac1\tau$.`, R`$\frac{R+r}{L}$ is in $\text{s}^{-1}$: it is $\frac1\tau$.`, R`$\frac{R+r}{L}$ بالوحدة $\text{s}^{-1}$: إنه $\frac1\tau$.`), 'tau-formula'),
            no(same(R`$\tau=\dfrac{L}{R+r}$ ; $I_P=\dfrac{E}{R}$`), L(R`En régime permanent la bobine garde sa résistance $r$ : $I_P=\frac{E}{R+r}$.`, R`In steady state the coil keeps its resistance $r$: $I_P=\frac{E}{R+r}$.`, R`في النظام الدائم تحتفظ الوشيعة بمقاومتها $r$: $I_P=\frac{E}{R+r}$.`), 'coil-model'),
            no(same(R`$\tau=L(R+r)$ ; $I_P=\dfrac{E}{R+r}$`), L(R`$L(R+r)$ n’est pas un temps ; $\text{H}\cdot\Omega^{-1}=\text{s}$.`, R`$L(R+r)$ is not a time; $\text{H}\cdot\Omega^{-1}=\text{s}$.`, R`$L(R+r)$ ليس زمنا؛ $\text{H}\cdot\Omega^{-1}=\text{s}$.`), 'units')
          ], answer: 0,
          explanation: L(R`Par identification avec $\tau\frac{di}{dt}+i=I_P$ : $\tau=\frac{L}{R+r}$ et $I_P=\frac{E}{R+r}$.`, R`By comparison with $\tau\frac{di}{dt}+i=I_P$: $\tau=\frac{L}{R+r}$ and $I_P=\frac{E}{R+r}$.`, R`بالمطابقة مع $\tau\frac{di}{dt}+i=I_P$: $\tau=\frac{L}{R+r}$ و$I_P=\frac{E}{R+r}$.`) },
        { id: 'ch1-q5', concept: 'l14', difficulty: 2, skill: L('Calculer $R$ et $r$', 'Computing $R$ and $r$', 'حساب $R$ و$r$'),
          stem: L(R`Que valent $R$ et $r$ ?`, R`What are $R$ and $r$?`, R`ما قيمتا $R$ و$r$؟`),
          options: [
            ok(same(R`$R=90\,\Omega$ ; $r=10\,\Omega$`)),
            no(same(R`$R=100\,\Omega$ ; $r=0$`), L(R`$100\,\Omega=\frac{E}{I_P}$ est $R+r$ ; or $u_R$ ne vaut que $5{,}4\,\text{V}$, donc $r\neq0$.`, R`$100\,\Omega=\frac{E}{I_P}$ is $R+r$; but $u_R$ is only $5.4\,\text{V}$, so $r\neq0$.`, R`$100\,\Omega=\frac{E}{I_P}$ هي $R+r$؛ و$u_R$ لا يساوي إلا $5{,}4\,\text{V}$، إذن $r\neq0$.`), 'coil-model'),
            no(same(R`$R=10\,\Omega$ ; $r=90\,\Omega$`), L(R`$R=\frac{u_{R,\infty}}{I_P}=\frac{5{,}4}{0{,}06}$ : les rôles sont inversés.`, R`$R=\frac{u_{R,\infty}}{I_P}=\frac{5.4}{0.06}$: the roles are swapped.`, R`$R=\frac{u_{R,\infty}}{I_P}=\frac{5{,}4}{0{,}06}$: الدوران معكوسان.`), 'additivity'),
            no(same(R`$R=90\,\Omega$ ; $r=100\,\Omega$`), L(R`$100\,\Omega$ est la résistance totale ; $r=100-90$.`, R`$100\,\Omega$ is the total resistance; $r=100-90$.`, R`$100\,\Omega$ هي المقاومة الكلية؛ و$r=100-90$.`), 'coil-model')
          ], answer: 0,
          explanation: L(R`$R=\frac{5{,}4}{0{,}06}=90\,\Omega$ ; $R+r=\frac{6}{0{,}06}=100\,\Omega$, donc $r=10\,\Omega$.`, R`$R=\frac{5.4}{0.06}=90\,\Omega$; $R+r=\frac{6}{0.06}=100\,\Omega$, so $r=10\,\Omega$.`, R`$R=\frac{5{,}4}{0{,}06}=90\,\Omega$؛ $R+r=\frac{6}{0{,}06}=100\,\Omega$، إذن $r=10\,\Omega$.`) },
        { id: 'ch1-q6', concept: 'l14', difficulty: 3, skill: L('Inductance et réglage de $\\tau$', 'Inductance and adjusting $\\tau$', 'معامل التحريض وضبط $\\tau$'),
          stem: L(R`Avec $\tau=1{,}0\,\text{ms}$, on trouve $L=0{,}1\,\text{H}$. Quelle valeur donner à $R$ pour doubler la durée du régime transitoire, avec la même bobine ?`, R`With $\tau=1.0\,\text{ms}$, $L=0.1\,\text{H}$. What value of $R$ doubles the length of the transient, with the same coil?`, R`مع $\tau=1{,}0\,\text{ms}$ نجد $L=0{,}1\,\text{H}$. ما القيمة التي نعطيها لـ $R$ لمضاعفة مدة النظام الانتقالي بنفس الوشيعة؟`),
          options: [
            ok(same(R`$R=40\,\Omega$`)),
            no(same(R`$R=180\,\Omega$`), L(R`Augmenter $R$ diminue $\tau=\frac{L}{R+r}$ : le régime serait plus court.`, R`Increasing $R$ lowers $\tau=\frac{L}{R+r}$: the transient would be shorter.`, R`زيادة $R$ تنقص $\tau=\frac{L}{R+r}$: يصبح النظام أقصر.`), 'tau-formula'),
            no(same(R`$R=45\,\Omega$`), L(R`Il faut diviser $R+r$ par 2, pas $R$ seul : $R+r=50\,\Omega$.`, R`$R+r$ must be halved, not $R$ alone: $R+r=50\,\Omega$.`, R`يجب قسمة $R+r$ على 2 وليس $R$ وحدها: $R+r=50\,\Omega$.`), 'coil-model'),
            no(same(R`$R=50\,\Omega$`), L(R`$50\,\Omega$ est la nouvelle résistance totale ; il faut retirer $r=10\,\Omega$.`, R`$50\,\Omega$ is the new total resistance; subtract $r=10\,\Omega$.`, R`$50\,\Omega$ هي المقاومة الكلية الجديدة؛ يجب طرح $r=10\,\Omega$.`), 'coil-model')
          ], answer: 0,
          explanation: L(R`$L=\tau(R+r)=10^{-3}\times100=0{,}1\,\text{H}$. Pour $\tau'=2\,\text{ms}$ : $R+r=\frac{0{,}1}{2\times10^{-3}}=50\,\Omega$, donc $R=40\,\Omega$ (le courant final passe aussi à $120\,\text{mA}$).`, R`$L=\tau(R+r)=10^{-3}\times100=0.1\,\text{H}$. For $\tau'=2\,\text{ms}$: $R+r=\frac{0.1}{2\times10^{-3}}=50\,\Omega$, so $R=40\,\Omega$ (the final current also rises to $120\,\text{mA}$).`, R`$L=\tau(R+r)=10^{-3}\times100=0{,}1\,\text{H}$. من أجل $\tau'=2\,\text{ms}$: $R+r=\frac{0{,}1}{2\times10^{-3}}=50\,\Omega$، إذن $R=40\,\Omega$ (ويصبح التيار النهائي أيضا $120\,\text{mA}$).`) }
      ] },

    /* ───────── Défi 2 · exercice 4 ───────── */
    { id: 'ch2', requires: ['l2', 'l7', 'l9', 'l14'],
      title: L('Défi 2 · Deux voies de l’oscilloscope (exercice 4)', 'Challenge 2 · Two oscilloscope channels (exercise 4)', 'التحدي 2 · مدخلا راسم التذبذب (التمرين 4)'),
      intro: L(
R`<p>Une bobine $(L,\ r=10\,\Omega)$ entre A et B et un conducteur ohmique $R=200\,\Omega$ entre B et C sont alimentés par $E=6\,\text{V}$. On visualise $u_{AB}$ et $u_{BC}$. La courbe (1) part de $0$ et tend vers $5{,}71\,\text{V}$ ; la courbe (2) part de $6\,\text{V}$ et tend vers $0{,}29\,\text{V}$. La courbe (1) passe par $3{,}6\,\text{V}$ à $t\approx2\,\text{ms}$.</p>`,
R`<p>A coil $(L,\ r=10\,\Omega)$ between A and B and a resistor $R=200\,\Omega$ between B and C are supplied by $E=6\,\text{V}$. $u_{AB}$ and $u_{BC}$ are displayed. Curve (1) starts at $0$ and tends to $5.71\,\text{V}$; curve (2) starts at $6\,\text{V}$ and tends to $0.29\,\text{V}$. Curve (1) passes through $3.6\,\text{V}$ at $t\approx2\,\text{ms}$.</p>`,
R`<p>وشيعة $(L,\ r=10\,\Omega)$ بين A وB وموصل أومي $R=200\,\Omega$ بين B وC يغذيهما $E=6\,\text{V}$. نعاين $u_{AB}$ و$u_{BC}$. المنحنى (1) ينطلق من $0$ ويؤول إلى $5{,}71\,\text{V}$؛ والمنحنى (2) ينطلق من $6\,\text{V}$ ويؤول إلى $0{,}29\,\text{V}$. يمر المنحنى (1) من $3{,}6\,\text{V}$ عند $t\approx2\,\text{ms}$.</p>`),
      questions: [
        { id: 'ch2-q1', concept: 'l2', difficulty: 1, skill: L('Expressions des tensions', 'Voltage expressions', 'تعابير التوترات'),
          stem: L(R`Quelles sont les expressions de $u_{AB}$ et de $u_{BC}$ ?`, R`What are the expressions of $u_{AB}$ and $u_{BC}$?`, R`ما تعبيرا $u_{AB}$ و$u_{BC}$؟`),
          options: [
            ok(same(R`$u_{AB}=ri+L\dfrac{di}{dt}$ ; $u_{BC}=Ri$`)),
            no(same(R`$u_{AB}=L\dfrac{di}{dt}$ ; $u_{BC}=Ri$`), L(R`La bobine a une résistance $r=10\,\Omega$ : il manque $ri$.`, R`The coil has a resistance $r=10\,\Omega$: $ri$ is missing.`, R`للوشيعة مقاومة $r=10\,\Omega$: ينقص $ri$.`), 'coil-model'),
            no(same(R`$u_{AB}=ri+L\dfrac{di}{dt}$ ; $u_{BC}=R\dfrac{di}{dt}$`), L(R`Loi d’Ohm : $u_{BC}=Ri$, sans dérivée.`, R`Ohm’s law: $u_{BC}=Ri$, no derivative.`, R`قانون أوم: $u_{BC}=Ri$ دون مشتقة.`), 'derivative-relation'),
            no(same(R`$u_{AB}=ri-L\dfrac{di}{dt}$ ; $u_{BC}=Ri$`), L(R`En convention récepteur, $u_L=ri+L\frac{di}{dt}$ (signe plus).`, R`With the receiver convention, $u_L=ri+L\frac{di}{dt}$ (plus sign).`, R`في اصطلاح المستقبل $u_L=ri+L\frac{di}{dt}$ (إشارة موجبة).`), 'sign')
          ], answer: 0,
          explanation: L(R`Bobine réelle : $u_{AB}=ri+L\frac{di}{dt}$ ; conducteur ohmique : $u_{BC}=Ri$.`, R`Real coil: $u_{AB}=ri+L\frac{di}{dt}$; resistor: $u_{BC}=Ri$.`, R`وشيعة حقيقية: $u_{AB}=ri+L\frac{di}{dt}$؛ موصل أومي: $u_{BC}=Ri$.`) },
        { id: 'ch2-q2', concept: 'l9', difficulty: 2, skill: L('Attribuer les courbes', 'Matching the curves', 'نسب المنحنيات'),
          stem: L(R`Quelle courbe correspond à $u_{BC}$ et laquelle à $u_{AB}$ ?`, R`Which curve is $u_{BC}$ and which is $u_{AB}$?`, R`أي منحنى يوافق $u_{BC}$ وأيهما يوافق $u_{AB}$؟`),
          options: [
            ok(L(R`Courbe (1) : $u_{BC}$ ; courbe (2) : $u_{AB}$`, R`Curve (1): $u_{BC}$; curve (2): $u_{AB}$`, R`المنحنى (1): $u_{BC}$؛ المنحنى (2): $u_{AB}$`)),
            no(L(R`Courbe (1) : $u_{AB}$ ; courbe (2) : $u_{BC}$`, R`Curve (1): $u_{AB}$; curve (2): $u_{BC}$`, R`المنحنى (1): $u_{AB}$؛ المنحنى (2): $u_{BC}$`), L(R`À $t=0$, $i=0$ donc $u_{BC}=0$ : la courbe qui part de $0$ est $u_{BC}$.`, R`At $t=0$, $i=0$ so $u_{BC}=0$: the curve starting at $0$ is $u_{BC}$.`, R`عند $t=0$ يكون $i=0$ إذن $u_{BC}=0$: المنحنى الذي ينطلق من $0$ هو $u_{BC}$.`), 'continuity'),
            no(L(R`Les deux courbes représentent $u_{BC}$ à deux échelles`, R`Both curves show $u_{BC}$ at two scales`, R`المنحنيان يمثلان $u_{BC}$ بسلمين مختلفين`), L(R`L’une croît, l’autre décroît, et leur somme vaut $6\,\text{V}$ : ce sont deux tensions différentes.`, R`One rises, the other falls, and they add up to $6\,\text{V}$: they are two different voltages.`, R`أحدهما يتزايد والآخر يتناقص ومجموعهما $6\,\text{V}$: إنهما توتران مختلفان.`), 'additivity'),
            no(L(R`On ne peut pas savoir sans connaître $L$`, R`Impossible to tell without knowing $L$`, R`لا يمكن المعرفة دون معرفة $L$`), L(R`Les valeurs initiales et finales suffisent.`, R`The initial and final values are enough.`, R`القيم البدئية والنهائية تكفي.`), 'physical-meaning')
          ], answer: 0,
          explanation: L(R`$u_{BC}=Ri$ part de $0$ et tend vers $RI_P\approx5{,}71\,\text{V}$ : courbe (1). $u_{AB}$ part de $E=6\,\text{V}$ et tend vers $rI_P\approx0{,}29\,\text{V}$ : courbe (2).`, R`$u_{BC}=Ri$ starts at $0$ and tends to $RI_P\approx5.71\,\text{V}$: curve (1). $u_{AB}$ starts at $E=6\,\text{V}$ and tends to $rI_P\approx0.29\,\text{V}$: curve (2).`, R`$u_{BC}=Ri$ ينطلق من $0$ ويؤول إلى $RI_P\approx5{,}71\,\text{V}$: المنحنى (1). و$u_{AB}$ ينطلق من $E=6\,\text{V}$ ويؤول إلى $rI_P\approx0{,}29\,\text{V}$: المنحنى (2).`) },
        { id: 'ch2-q3', concept: 'l7', difficulty: 2, skill: L('Intensité en régime permanent', 'Steady-state current', 'الشدة في النظام الدائم'),
          stem: L(R`Que vaut l’intensité $I_P$ en régime permanent ?`, R`What is the steady-state current $I_P$?`, R`ما قيمة الشدة $I_P$ في النظام الدائم؟`),
          options: [
            ok(N(R`$I_P\approx28{,}6\,\text{mA}$`)),
            no(same(R`$I_P=30\,\text{mA}$`), L(R`$\frac{6}{200}$ oublie la résistance $r$ de la bobine.`, R`$\frac{6}{200}$ forgets the coil’s resistance $r$.`, R`$\frac{6}{200}$ تنسى مقاومة الوشيعة $r$.`), 'coil-model'),
            no(same(R`$I_P=0{,}6\,\text{A}$`), L(R`$\frac{6}{10}$ ne compte que $r$ ; le courant traverse aussi $R$.`, R`$\frac{6}{10}$ counts only $r$; the current also flows through $R$.`, R`$\frac{6}{10}$ لا تحسب إلا $r$؛ التيار يعبر أيضا $R$.`), 'coil-model'),
            no(N(R`$I_P\approx1{,}36\,\text{mA}$`), L(R`$\frac{0{,}29}{210}$ mélange une tension partielle et la résistance totale.`, R`$\frac{0.29}{210}$ mixes a partial voltage with the total resistance.`, R`$\frac{0{,}29}{210}$ تخلط توترا جزئيا مع المقاومة الكلية.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$I_P=\frac{E}{R+r}=\frac{6}{210}\approx0{,}0286\,\text{A}=28{,}6\,\text{mA}$ (ou $\frac{5{,}71}{200}$).`, R`$I_P=\frac{E}{R+r}=\frac{6}{210}\approx0.0286\,\text{A}=28.6\,\text{mA}$ (or $\frac{5.71}{200}$).`, R`$I_P=\frac{E}{R+r}=\frac{6}{210}\approx0{,}0286\,\text{A}=28{,}6\,\text{mA}$ (أو $\frac{5{,}71}{200}$).`) },
        { id: 'ch2-q4', concept: 'l7', difficulty: 1, skill: L('Pourquoi un enregistrement', 'Why a recording', 'لماذا التسجيل'),
          stem: L(R`Pourquoi faut-il un oscilloscope à mémoire (ou une interface d’acquisition) pour observer ce phénomène ?`, R`Why is a storage oscilloscope (or a data logger) needed to observe this phenomenon?`, R`لماذا نحتاج راسم تذبذب ذا ذاكرة (أو وسيطا معلوماتيا) لملاحظة هذه الظاهرة؟`),
          options: [
            ok(L(R`Le régime transitoire est un phénomène unique et bref (environ $5\tau\approx10\,\text{ms}$)`, R`The transient is a single, brief event (about $5\tau\approx10\,\text{ms}$)`, R`النظام الانتقالي حدث وحيد وقصير (حوالي $5\tau\approx10\,\text{ms}$)`)),
            no(L(R`Parce que les tensions sont trop grandes pour un voltmètre`, R`Because the voltages are too large for a voltmeter`, R`لأن التوترات كبيرة جدا بالنسبة للفولطمتر`), L(R`$6\,\text{V}$ se mesure facilement ; le problème est la durée, pas la valeur.`, R`$6\,\text{V}$ is easy to measure; the issue is the duration, not the value.`, R`$6\,\text{V}$ تقاس بسهولة؛ المشكلة هي المدة وليست القيمة.`), 'physical-meaning'),
            no(L(R`Parce que le courant est alternatif`, R`Because the current is alternating`, R`لأن التيار متناوب`), L(R`Le générateur est continu ; seul le régime transitoire varie, une seule fois.`, R`The source is DC; only the transient varies, once.`, R`المولد مستمر؛ النظام الانتقالي وحده يتغير مرة واحدة.`), 'regime'),
            no(L(R`Parce que le phénomène dure plusieurs minutes`, R`Because the phenomenon lasts several minutes`, R`لأن الظاهرة تدوم عدة دقائق`), L(R`$\tau\approx2\,\text{ms}$ : tout est terminé en une dizaine de millisecondes.`, R`$\tau\approx2\,\text{ms}$: everything is over in about ten milliseconds.`, R`$\tau\approx2\,\text{ms}$: كل شيء ينتهي في حوالي عشر ميلي ثوان.`), 'tau-reading')
          ], answer: 0,
          explanation: L(R`Le phénomène ne se produit qu’une fois, à la fermeture, et dure quelques millisecondes : il faut l’enregistrer pour le lire.`, R`The phenomenon happens only once, on closing, and lasts a few milliseconds: it must be recorded to be read.`, R`الظاهرة تحدث مرة واحدة عند الغلق وتدوم بضع ميلي ثوان: يجب تسجيلها لقراءتها.`) },
        { id: 'ch2-q5', concept: 'l14', difficulty: 2, skill: L('Lire $\\tau$', 'Reading $\\tau$', 'قراءة $\\tau$'),
          stem: L(R`Comment lire $\tau$ sur la courbe (1), et quelle valeur obtient-on ?`, R`How is $\tau$ read on curve (1), and what value do you get?`, R`كيف تقرأ $\tau$ على المنحنى (1)، وما القيمة المحصل عليها؟`),
          options: [
            ok(L(R`Abscisse du point d’ordonnée $0{,}63\times5{,}71\approx3{,}6\,\text{V}$ : $\tau\approx2\,\text{ms}$`, R`Time of the point at $0.63\times5.71\approx3.6\,\text{V}$: $\tau\approx2\,\text{ms}$`, R`أفصول النقطة ذات الأرتوب $0{,}63\times5{,}71\approx3{,}6\,\text{V}$: $\tau\approx2\,\text{ms}$`)),
            no(L(R`Abscisse du point d’ordonnée $0{,}63\times6\approx3{,}8\,\text{V}$`, R`Time of the point at $0.63\times6\approx3.8\,\text{V}$`, R`أفصول النقطة ذات الأرتوب $0{,}63\times6\approx3{,}8\,\text{V}$`), L(R`$63\,\%$ de la valeur <em>finale</em> de la courbe, $5{,}71\,\text{V}$, pas de $E$.`, R`$63\,\%$ of the curve’s <em>final</em> value, $5.71\,\text{V}$, not of $E$.`, R`$63\,\%$ من القيمة <em>النهائية</em> للمنحنى $5{,}71\,\text{V}$ وليس من $E$.`), 'tau-reading'),
            no(L(R`Abscisse du point d’ordonnée $0{,}37\times5{,}71\approx2{,}1\,\text{V}$`, R`Time of the point at $0.37\times5.71\approx2.1\,\text{V}$`, R`أفصول النقطة ذات الأرتوب $0{,}37\times5{,}71\approx2{,}1\,\text{V}$`), L(R`$37\,\%$ sert pour une courbe décroissante ; la courbe (1) croît.`, R`$37\,\%$ is for a falling curve; curve (1) rises.`, R`$37\,\%$ تستعمل لمنحنى تناقصي؛ والمنحنى (1) تزايدي.`), 'tau-reading'),
            no(L(R`Instant où la courbe atteint sa valeur finale`, R`The instant the curve reaches its final value`, R`اللحظة التي يبلغ فيها المنحنى قيمته النهائية`), L(R`La valeur finale est atteinte vers $5\tau$, pas à $\tau$.`, R`The final value is reached around $5\tau$, not at $\tau$.`, R`القيمة النهائية تبلغ حوالي $5\tau$ وليس عند $\tau$.`), 'regime')
          ], answer: 0,
          explanation: L(R`À $t=\tau$, $u_{BC}=0{,}63\,u_{BC,\infty}\approx3{,}6\,\text{V}$, atteint vers $2\,\text{ms}$ : $\tau\approx2\,\text{ms}$.`, R`At $t=\tau$, $u_{BC}=0.63\,u_{BC,\infty}\approx3.6\,\text{V}$, reached around $2\,\text{ms}$: $\tau\approx2\,\text{ms}$.`, R`عند $t=\tau$ يكون $u_{BC}=0{,}63\,u_{BC,\infty}\approx3{,}6\,\text{V}$، ويبلغ حوالي $2\,\text{ms}$: $\tau\approx2\,\text{ms}$.`) },
        { id: 'ch2-q6', concept: 'l14', difficulty: 3, skill: L('Inductance et homogénéité', 'Inductance and units', 'معامل التحريض والتجانس'),
          stem: L(R`Que vaut $L$, et pourquoi $\tau=\frac{L}{R+r}$ est-elle bien un temps ?`, R`What is $L$, and why is $\tau=\frac{L}{R+r}$ a time?`, R`ما قيمة $L$، ولماذا $\tau=\frac{L}{R+r}$ زمن فعلا؟`),
          options: [
            ok(N(R`$L\approx0{,}42\,\text{H}$ ; $\frac{\text{H}}{\Omega}=\frac{\text{V}\cdot\text{s}\cdot\text{A}^{-1}}{\text{V}\cdot\text{A}^{-1}}=\text{s}$`)),
            no(N(R`$L\approx0{,}40\,\text{H}$ ; $\frac{\text{H}}{\Omega}=\text{s}$`), L(R`$\tau R$ oublie $r$ : $R+r=210\,\Omega$.`, R`$\tau R$ forgets $r$: $R+r=210\,\Omega$.`, R`$\tau R$ تنسى $r$: $R+r=210\,\Omega$.`), 'coil-model'),
            no(same(R`$L\approx10^{5}\,\text{H}$ ; $\frac{\Omega}{\text{H}}=\text{s}$`), L(R`$L=\tau(R+r)$, pas $\frac{R+r}{\tau}$ ; et $\frac{\Omega}{\text{H}}=\text{s}^{-1}$.`, R`$L=\tau(R+r)$, not $\frac{R+r}{\tau}$; and $\frac{\Omega}{\text{H}}=\text{s}^{-1}$.`, R`$L=\tau(R+r)$ وليس $\frac{R+r}{\tau}$؛ و$\frac{\Omega}{\text{H}}=\text{s}^{-1}$.`), 'tau-formula'),
            no(N(R`$L\approx0{,}42\,\text{H}$ ; $\frac{\text{H}}{\Omega}=\text{V}$`), L(R`La valeur est juste, mais l’analyse dimensionnelle donne une seconde.`, R`The value is right, but the dimensional analysis gives a second.`, R`القيمة صحيحة، لكن التحليل البعدي يعطي ثانية.`), 'units')
          ], answer: 0,
          explanation: L(R`$L=\tau(R+r)=2\times10^{-3}\times210=0{,}42\,\text{H}$. $[L]=\text{V}\cdot\text{s}\cdot\text{A}^{-1}$ (de $u=L\frac{di}{dt}$) et $[R]=\text{V}\cdot\text{A}^{-1}$ : le rapport est en secondes.`, R`$L=\tau(R+r)=2\times10^{-3}\times210=0.42\,\text{H}$. $[L]=\text{V}\cdot\text{s}\cdot\text{A}^{-1}$ (from $u=L\frac{di}{dt}$) and $[R]=\text{V}\cdot\text{A}^{-1}$: the ratio is in seconds.`, R`$L=\tau(R+r)=2\times10^{-3}\times210=0{,}42\,\text{H}$. $[L]=\text{V}\cdot\text{s}\cdot\text{A}^{-1}$ (من $u=L\frac{di}{dt}$) و$[R]=\text{V}\cdot\text{A}^{-1}$: النسبة بالثانية.`) }
      ] },

    /* ───────── Défi 3 · synthèse (exercice inventé) ───────── */
    { id: 'ch3', requires: ['l10', 'l11', 'l12', 'l13', 'l14'],
      title: L('Défi 3 · Synthèse : rupture et énergie', 'Challenge 3 · Synthesis: break and energy', 'التحدي 3 · تركيب: الانقطاع والطاقة'),
      intro: L(
R`<p><em>Exercice de synthèse rédigé pour ce module (ce n’est pas un sujet officiel).</em> Un générateur $E=12\,\text{V}$ alimente une bobine $(L=0{,}8\,\text{H},\ r=8\,\Omega)$ en série avec $R=72\,\Omega$. Une diode est montée en sens inverse aux bornes de l’ensemble {bobine + $R$}. Le régime permanent est atteint ; à $t=0$ on ouvre K.</p>`,
R`<p><em>Synthesis exercise written for this module (not an official exam subject).</em> A source $E=12\,\text{V}$ supplies a coil $(L=0.8\,\text{H},\ r=8\,\Omega)$ in series with $R=72\,\Omega$. A diode is connected, reverse-biased, across the {coil + $R$} pair. The steady state is reached; at $t=0$ K is opened.</p>`,
R`<p><em>تمرين تركيبي محرر لهذه الوحدة (ليس موضوعا رسميا).</em> مولد $E=12\,\text{V}$ يغذي وشيعة $(L=0{,}8\,\text{H},\ r=8\,\Omega)$ مركبة على التوالي مع $R=72\,\Omega$. صمام ثنائي مركب في المنحى المعاكس بين مربطي المجموعة {الوشيعة + $R$}. النظام الدائم مقام؛ وعند $t=0$ نفتح K.</p>`),
      questions: [
        { id: 'ch3-q1', concept: 'l11', difficulty: 1, skill: L('Courant à l’ouverture', 'Current on opening', 'التيار عند الفتح'),
          stem: L(R`Que vaut le courant juste après l’ouverture ?`, R`What is the current just after opening?`, R`ما قيمة التيار مباشرة بعد الفتح؟`),
          options: [
            ok(N(R`$I_0=0{,}15\,\text{A}$`)),
            no(same(R`$I_0=0$`), L(R`Le courant dans une bobine est continu : $i(0^+)=i(0^-)$.`, R`The current in a coil is continuous: $i(0^+)=i(0^-)$.`, R`التيار في الوشيعة متصل: $i(0^+)=i(0^-)$.`), 'continuity'),
            no(N(R`$I_0\approx0{,}167\,\text{A}$`), L(R`$\frac{12}{72}$ oublie $r$ : $R+r=80\,\Omega$.`, R`$\frac{12}{72}$ forgets $r$: $R+r=80\,\Omega$.`, R`$\frac{12}{72}$ تنسى $r$: $R+r=80\,\Omega$.`), 'coil-model'),
            no(same(R`$I_0=15\,\text{A}$`), L(R`$\frac{12}{0{,}8}$ divise par $L$ : un courant se calcule avec une résistance.`, R`$\frac{12}{0.8}$ divides by $L$: a current is computed with a resistance.`, R`$\frac{12}{0{,}8}$ تقسم على $L$: التيار يحسب بمقاومة.`), 'units')
          ], answer: 0,
          explanation: L(R`$I_0=\frac{E}{R+r}=\frac{12}{80}=0{,}15\,\text{A}$, conservé à $t=0^+$ par continuité.`, R`$I_0=\frac{E}{R+r}=\frac{12}{80}=0.15\,\text{A}$, kept at $t=0^+$ by continuity.`, R`$I_0=\frac{E}{R+r}=\frac{12}{80}=0{,}15\,\text{A}$، يحتفظ به عند $t=0^+$ بالاتصال.`) },
        { id: 'ch3-q2', concept: 'l10', difficulty: 2, skill: L('Équation et $\\tau$', 'Equation and $\\tau$', 'المعادلة و$\\tau$'),
          stem: L(R`Quelle équation vérifie $i$ après l’ouverture, et que vaut $\tau$ ?`, R`Which equation does $i$ satisfy after opening, and what is $\tau$?`, R`ما المعادلة التي يحققها $i$ بعد الفتح، وما قيمة $\tau$؟`),
          options: [
            ok(N(R`$0{,}8\,\frac{di}{dt}+80\,i=0$ ; $\tau=10\,\text{ms}$`)),
            no(N(R`$0{,}8\,\frac{di}{dt}+80\,i=12$ ; $\tau=10\,\text{ms}$`), L(R`Après l’ouverture le générateur est hors circuit : second membre nul.`, R`After opening the generator is out of the circuit: zero right-hand side.`, R`بعد الفتح يكون المولد خارج الدارة: الطرف الثاني منعدم.`), 'diff-equation'),
            no(N(R`$0{,}8\,\frac{di}{dt}+80\,i=0$ ; $\tau=100\,\text{s}$`), L(R`$\frac{80}{0{,}8}=100\,\text{s}^{-1}$ est $\frac1\tau$.`, R`$\frac{80}{0.8}=100\,\text{s}^{-1}$ is $\frac1\tau$.`, R`$\frac{80}{0{,}8}=100\,\text{s}^{-1}$ هو $\frac1\tau$.`), 'tau-formula'),
            no(N(R`$0{,}8\,\frac{di}{dt}+72\,i=0$ ; $\tau\approx11\,\text{ms}$`), L(R`Le courant traverse aussi le fil de la bobine : $b=R+r=80\,\Omega$.`, R`The current also flows through the coil’s wire: $b=R+r=80\,\Omega$.`, R`التيار يعبر أيضا سلك الوشيعة: $b=R+r=80\,\Omega$.`), 'coil-model')
          ], answer: 0,
          explanation: L(R`$u_R+u_L=0$ : $L\frac{di}{dt}+(R+r)i=0$, soit $0{,}8\frac{di}{dt}+80i=0$ ; $\tau=\frac ab=\frac{0{,}8}{80}=10\,\text{ms}$.`, R`$u_R+u_L=0$: $L\frac{di}{dt}+(R+r)i=0$, i.e. $0.8\frac{di}{dt}+80i=0$; $\tau=\frac ab=\frac{0.8}{80}=10\,\text{ms}$.`, R`$u_R+u_L=0$: $L\frac{di}{dt}+(R+r)i=0$، أي $0{,}8\frac{di}{dt}+80i=0$؛ $\tau=\frac ab=\frac{0{,}8}{80}=10\,\text{ms}$.`) },
        { id: 'ch3-q3', concept: 'l12', difficulty: 2, skill: L('Tension de la bobine à $0^+$', 'Coil voltage at $0^+$', 'توتر الوشيعة عند $0^+$'),
          stem: L(R`Que vaut $u_L$ juste après l’ouverture ?`, R`What is $u_L$ just after opening?`, R`ما قيمة $u_L$ مباشرة بعد الفتح؟`),
          options: [
            ok(N(R`$u_L(0^+)=-10{,}8\,\text{V}$`)),
            no(N(R`$u_L(0^+)=1{,}2\,\text{V}$`), L(R`$rI_0=1{,}2\,\text{V}$ est la valeur juste avant l’ouverture ; $u_L$ n’est pas continue.`, R`$rI_0=1.2\,\text{V}$ is the value just before opening; $u_L$ is not continuous.`, R`$rI_0=1{,}2\,\text{V}$ هي القيمة مباشرة قبل الفتح؛ و$u_L$ غير متصل.`), 'continuity'),
            no(same(R`$u_L(0^+)=-12\,\text{V}$`), L(R`$-RI_0=-72\times0{,}15$, pas $-E$ : la bobine a une résistance.`, R`$-RI_0=-72\times0.15$, not $-E$: the coil has a resistance.`, R`$-RI_0=-72\times0{,}15$ وليس $-E$: للوشيعة مقاومة.`), 'coil-model'),
            no(N(R`$u_L(0^+)=+10{,}8\,\text{V}$`), L(R`$u_L=-u_R$ dans la boucle de rupture.`, R`$u_L=-u_R$ in the breaking loop.`, R`$u_L=-u_R$ في حلقة الانقطاع.`), 'sign')
          ], answer: 0,
          explanation: N(R`$u_L(0^+)=-u_R(0^+)=-RI_0=-72\times0{,}15=-10{,}8\,\text{V}$.`) },
        { id: 'ch3-q4', concept: 'l13', difficulty: 2, skill: L('Énergie stockée', 'Stored energy', 'الطاقة المخزونة'),
          stem: L(R`Quelle énergie la bobine a-t-elle emmagasinée avant l’ouverture ?`, R`What energy had the coil stored before opening?`, R`ما الطاقة التي خزنتها الوشيعة قبل الفتح؟`),
          options: [
            ok(same(R`$E_m=9\,\text{mJ}$`)),
            no(same(R`$E_m=18\,\text{mJ}$`), L(R`Il manque le facteur $\frac12$.`, R`The factor $\frac12$ is missing.`, R`ينقص العامل $\frac12$.`), 'energy-formula'),
            no(same(R`$E_m=60\,\text{mJ}$`), L(R`$\frac12\times0{,}8\times0{,}15$ oublie le carré de $I_0$.`, R`$\frac12\times0.8\times0.15$ forgets to square $I_0$.`, R`$\frac12\times0{,}8\times0{,}15$ تنسى مربع $I_0$.`), 'energy-formula'),
            no(same(R`$E_m=0$`), L(R`En régime permanent $\frac{di}{dt}=0$, mais $i\neq0$ : l’énergie $\frac12LI_0^2$ est stockée.`, R`In steady state $\frac{di}{dt}=0$, but $i\neq0$: the energy $\frac12LI_0^2$ is stored.`, R`في النظام الدائم $\frac{di}{dt}=0$ لكن $i\neq0$: الطاقة $\frac12LI_0^2$ مخزونة.`), 'derivative-relation')
          ], answer: 0,
          explanation: N(R`$E_m=\frac12LI_0^2=\frac12\times0{,}8\times0{,}15^2=0{,}009\,\text{J}=9\,\text{mJ}$.`) },
        { id: 'ch3-q5', concept: 'l13', difficulty: 3, skill: L('Énergie divisée par deux', 'Energy halved', 'الطاقة مقسومة على اثنين'),
          stem: L(R`À quel instant l’énergie de la bobine vaut-elle $4{,}5\,\text{mJ}$ ?`, R`At what instant is the coil’s energy $4.5\,\text{mJ}$?`, R`في أي لحظة تساوي طاقة الوشيعة $4{,}5\,\text{mJ}$؟`),
          options: [
            ok(N(R`$t=\frac{\tau}{2}\ln2\approx3{,}47\,\text{ms}$`)),
            no(N(R`$t=\tau\ln2\approx6{,}93\,\text{ms}$`), L(R`À $\tau\ln2$ c’est le <em>courant</em> qui est divisé par 2 ; l’énergie, en $i^2$, l’est déjà avant.`, R`At $\tau\ln2$ the <em>current</em> is halved; the energy, going as $i^2$, is halved earlier.`, R`عند $\tau\ln2$ يقسم <em>التيار</em> على 2؛ والطاقة، بدلالة $i^2$، تقسم قبل ذلك.`), 'energy-formula'),
            no(same(R`$t=5\,\text{ms}$`), L(R`$\frac\tau2$ sans logarithme : il faut résoudre $e^{-2t/\tau}=\frac12$.`, R`$\frac\tau2$ without a logarithm: solve $e^{-2t/\tau}=\frac12$.`, R`$\frac\tau2$ دون لوغاريتم: يجب حل $e^{-2t/\tau}=\frac12$.`), 'exp-log'),
            no(same(R`$t=10\,\text{ms}$`), L(R`À $t=\tau$, $E_m=e^{-2}E_{m0}\approx0{,}14\,E_{m0}$, bien moins que la moitié.`, R`At $t=\tau$, $E_m=e^{-2}E_{m0}\approx0.14\,E_{m0}$, far less than half.`, R`عند $t=\tau$ تكون $E_m=e^{-2}E_{m0}\approx0{,}14\,E_{m0}$، أقل بكثير من النصف.`), 'tau-reading')
          ], answer: 0,
          explanation: N(R`$E_m=\frac12LI_0^2e^{-2t/\tau}$ ; $e^{-2t/\tau}=\frac12\iff t=\frac{\tau\ln2}{2}=\frac{10\times0{,}693}{2}\approx3{,}47\,\text{ms}$.`) },
        { id: 'ch3-q6', concept: 'l14', difficulty: 3, skill: L('Corriger $L$ par la mesure', 'Correcting $L$ from a measurement', 'تصحيح $L$ بالقياس'),
          stem: L(R`L’enregistrement de $u_R$ pendant la rupture donne en fait $\tau=12{,}5\,\text{ms}$ ($R$ et $r$ inchangés). Quelle est la vraie valeur de $L$ ?`, R`The recording of $u_R$ during the break actually gives $\tau=12.5\,\text{ms}$ ($R$ and $r$ unchanged). What is the true value of $L$?`, R`تسجيل $u_R$ أثناء الانقطاع يعطي في الواقع $\tau=12{,}5\,\text{ms}$ ($R$ و$r$ دون تغيير). ما القيمة الحقيقية لـ $L$؟`),
          options: [
            ok(same(R`$L=1{,}0\,\text{H}$`)),
            no(N(R`$L=0{,}9\,\text{H}$`), L(R`$\tau R$ oublie $r$ : $L=\tau(R+r)$.`, R`$\tau R$ forgets $r$: $L=\tau(R+r)$.`, R`$\tau R$ تنسى $r$: $L=\tau(R+r)$.`), 'coil-model'),
            no(N(R`$L=0{,}64\,\text{H}$`), L(R`Un $\tau$ plus grand correspond à une inductance plus grande, pas plus petite.`, R`A larger $\tau$ means a larger inductance, not a smaller one.`, R`$\tau$ أكبر توافق معامل تحريض أكبر وليس أصغر.`), 'tau-formula'),
            no(same(R`$L=6400\,\text{H}$`), L(R`$\frac{R+r}{\tau}$ est l’inverse de la bonne relation.`, R`$\frac{R+r}{\tau}$ is the inverse of the right relation.`, R`$\frac{R+r}{\tau}$ هو مقلوب العلاقة الصحيحة.`), 'tau-formula')
          ], answer: 0,
          explanation: N(R`$L=\tau(R+r)=12{,}5\times10^{-3}\times80=1{,}0\,\text{H}$.`) }
      ] }
  ];

  /* ───────── Flashcards (spaced repetition) ───────── */
  const card = (id, concept, kind, front, back) => ({ id, concept, kind, front, back });
  const C = (id, concept, kind, f, b) => card(id, concept, kind, L(f[0], f[1], f[2]), L(b[0], b[1], b[2]));
  S.flashcards = [
    C('f-l1-1', 'l1', 'definition', [R`Bobine`, R`Coil`, R`الوشيعة`],
      [R`Un fil conducteur enroulé (souvent autour d’un noyau de fer). Caractérisée par son inductance $L$ et sa résistance $r$.`, R`A conducting wire wound in turns (often around an iron core). Described by its inductance $L$ and resistance $r$.`, R`سلك موصل ملفوف (غالبا حول نواة حديدية). تتميز بمعامل تحريضها $L$ ومقاومتها $r$.`]),
    C('f-l1-2', 'l1', 'property', [R`Unité de l’inductance`, R`Unit of inductance`, R`وحدة معامل التحريض`],
      [R`Le henry : $1\,\text{H}=1\,\text{V}\cdot\text{s}\cdot\text{A}^{-1}$.`, R`The henry: $1\,\text{H}=1\,\text{V}\cdot\text{s}\cdot\text{A}^{-1}$.`, R`الهنري: $1\,\text{H}=1\,\text{V}\cdot\text{s}\cdot\text{A}^{-1}$.`]),
    C('f-l1-3', 'l1', 'mistake', [R`« $L$ est la pente de $u$ en fonction de $i$ »`, R`“$L$ is the slope of $u$ against $i$”`, R`«$L$ هو ميل $u$ بدلالة $i$»`],
      [R`Faux : $L$ est le coefficient de $u$ en fonction de $\frac{di}{dt}$ (bobine pure : $u=L\frac{di}{dt}$).`, R`False: $L$ is the coefficient of $u$ against $\frac{di}{dt}$ (pure coil: $u=L\frac{di}{dt}$).`, R`خطأ: $L$ هو معامل $u$ بدلالة $\frac{di}{dt}$ (وشيعة مثالية: $u=L\frac{di}{dt}$).`]),
    C('f-l2-1', 'l2', 'property', [R`Tension aux bornes d’une bobine réelle (convention récepteur)`, R`Voltage across a real coil (receiver convention)`, R`التوتر بين مربطي وشيعة حقيقية (اصطلاح المستقبل)`],
      [R`$u_L=r\,i+L\dfrac{di}{dt}$.`, R`$u_L=r\,i+L\dfrac{di}{dt}$.`, R`$u_L=r\,i+L\dfrac{di}{dt}$.`]),
    C('f-l2-2', 'l2', 'condition', [R`Bobine en courant constant`, R`Coil with a constant current`, R`وشيعة في تيار ثابت`],
      [R`$\frac{di}{dt}=0$ : $u_L=r\,i$. La bobine se comporte comme un conducteur ohmique de résistance $r$.`, R`$\frac{di}{dt}=0$: $u_L=r\,i$. The coil behaves like a resistor $r$.`, R`$\frac{di}{dt}=0$: $u_L=r\,i$. تتصرف الوشيعة كموصل أومي مقاومته $r$.`]),
    C('f-l2-3', 'l2', 'property', [R`Signe de $L\frac{di}{dt}$`, R`Sign of $L\frac{di}{dt}$`, R`إشارة $L\frac{di}{dt}$`],
      [R`Positif si $i$ augmente, négatif si $i$ diminue.`, R`Positive if $i$ increases, negative if $i$ decreases.`, R`موجب إذا ازداد $i$، وسالب إذا تناقص $i$.`]),
    C('f-l3-1', 'l3', 'pattern', [R`Signal triangulaire dans une bobine pure`, R`Triangular signal in a pure coil`, R`إشارة مثلثية في وشيعة مثالية`],
      [R`$i$ triangulaire ⇒ $\frac{di}{dt}$ constant par morceaux ⇒ $u_b$ en créneaux.`, R`Triangular $i$ ⇒ piecewise-constant $\frac{di}{dt}$ ⇒ square-wave $u_b$.`, R`$i$ مثلثي ⇐ $\frac{di}{dt}$ ثابت على مجالات ⇐ $u_b$ مربعي.`]),
    C('f-l3-2', 'l3', 'property', [R`Mesure de $L$ (montage du III)`, R`Measuring $L$ (section III set-up)`, R`قياس $L$ (تركيب III)`],
      [R`$u_b=L\frac{di}{dt}=\frac{L}{R}\frac{du_R}{dt}$, donc $L=\frac{R\,u_b}{du_R/dt}$ (au signe près selon le branchement).`, R`$u_b=L\frac{di}{dt}=\frac{L}{R}\frac{du_R}{dt}$, so $L=\frac{R\,u_b}{du_R/dt}$ (up to sign, depending on wiring).`, R`$u_b=L\frac{di}{dt}=\frac{L}{R}\frac{du_R}{dt}$، إذن $L=\frac{R\,u_b}{du_R/dt}$ (بغض النظر عن الإشارة حسب الربط).`]),
    C('f-l3-3', 'l3', 'mistake', [R`« L’oscilloscope mesure le courant »`, R`“The oscilloscope measures the current”`, R`«راسم التذبذب يقيس التيار»`],
      [R`Faux : il mesure des tensions. On obtient $i$ via $u_R=Ri$.`, R`False: it measures voltages. $i$ is obtained via $u_R=Ri$.`, R`خطأ: يقيس التوترات. نحصل على $i$ بواسطة $u_R=Ri$.`]),
    C('f-l4-1', 'l4', 'property', [R`Rôle de la bobine`, R`Role of the coil`, R`دور الوشيعة`],
      [R`Elle s’oppose aux variations du courant : elle retarde son établissement et sa rupture.`, R`It opposes changes of current: it delays both its build-up and its break.`, R`تمانع تغيرات التيار: تؤخر إقامته وانقطاعه.`]),
    C('f-l4-2', 'l4', 'theorem', [R`Continuité du courant`, R`Continuity of the current`, R`اتصال التيار`],
      [R`Le courant dans une bobine est une fonction continue du temps : il ne peut pas sauter.`, R`The current in a coil is a continuous function of time: it cannot jump.`, R`التيار في الوشيعة دالة متصلة بالزمن: لا يمكن أن يقفز.`]),
    C('f-l4-3', 'l4', 'mistake', [R`« La bobine empêche le courant de passer »`, R`“The coil stops the current from flowing”`, R`«الوشيعة تمنع مرور التيار»`],
      [R`Faux : elle ne s’oppose qu’aux <em>variations</em> ; en régime permanent elle laisse passer $I_P$.`, R`False: it only opposes <em>changes</em>; in steady state it lets $I_P$ through.`, R`خطأ: تمانع <em>التغيرات</em> فقط؛ في النظام الدائم تمرر $I_P$.`]),
    C('f-l5-1', 'l5', 'theorem', [R`Équation de l’établissement en $i$`, R`Build-up equation in $i$`, R`معادلة الإقامة بدلالة $i$`],
      [R`$L\dfrac{di}{dt}+(R+r)\,i=E$, soit $\dfrac{L}{R_T}\dfrac{di}{dt}+i=\dfrac{E}{R_T}$.`, R`$L\dfrac{di}{dt}+(R+r)\,i=E$, i.e. $\dfrac{L}{R_T}\dfrac{di}{dt}+i=\dfrac{E}{R_T}$.`, R`$L\dfrac{di}{dt}+(R+r)\,i=E$، أي $\dfrac{L}{R_T}\dfrac{di}{dt}+i=\dfrac{E}{R_T}$.`]),
    C('f-l5-2', 'l5', 'pattern', [R`Forme générale $a\frac{di}{dt}+b\,i=c$`, R`General form $a\frac{di}{dt}+b\,i=c$`, R`الشكل العام $a\frac{di}{dt}+b\,i=c$`],
      [R`$a=L$, $b=R+r$, $c=E$.`, R`$a=L$, $b=R+r$, $c=E$.`, R`$a=L$ و$b=R+r$ و$c=E$.`]),
    C('f-l5-3', 'l5', 'pattern', [R`Trois lois pour l’équation`, R`Three laws for the equation`, R`ثلاثة قوانين للمعادلة`],
      [R`Additivité $E=u_L+u_R$ ; bobine $u_L=ri+L\frac{di}{dt}$ ; Ohm $u_R=Ri$.`, R`Addition $E=u_L+u_R$; coil $u_L=ri+L\frac{di}{dt}$; Ohm $u_R=Ri$.`, R`الإضافية $E=u_L+u_R$؛ الوشيعة $u_L=ri+L\frac{di}{dt}$؛ أوم $u_R=Ri$.`]),
    C('f-l6-1', 'l6', 'property', [R`Solution de l’établissement`, R`Build-up solution`, R`حل الإقامة`],
      [R`$i=A\,e^{-mt}+B$ avec $B=\frac{E}{R_T}$, $m=\frac{R_T}{L}$, $A=-\frac{E}{R_T}$ : $i=\frac{E}{R_T}\left(1-e^{-t/\tau}\right)$.`, R`$i=A\,e^{-mt}+B$ with $B=\frac{E}{R_T}$, $m=\frac{R_T}{L}$, $A=-\frac{E}{R_T}$: $i=\frac{E}{R_T}\left(1-e^{-t/\tau}\right)$.`, R`$i=A\,e^{-mt}+B$ مع $B=\frac{E}{R_T}$ و$m=\frac{R_T}{L}$ و$A=-\frac{E}{R_T}$: $i=\frac{E}{R_T}\left(1-e^{-t/\tau}\right)$.`]),
    C('f-l6-2', 'l6', 'pattern', [R`D’où vient $A$ ?`, R`Where does $A$ come from?`, R`من أين تأتي $A$؟`],
      [R`De la condition initiale $i(0)=0$ (continuité) : $A+B=0$.`, R`From the initial condition $i(0)=0$ (continuity): $A+B=0$.`, R`من الشرط البدئي $i(0)=0$ (الاتصال): $A+B=0$.`]),
    C('f-l6-3', 'l6', 'mistake', [R`« $A$ se lit dans l’équation »`, R`“$A$ is read from the equation”`, R`«$A$ تقرأ في المعادلة»`],
      [R`Faux : l’équation donne $m$ et $B$ ; $A$ vient de la condition initiale.`, R`False: the equation gives $m$ and $B$; $A$ comes from the initial condition.`, R`خطأ: المعادلة تعطي $m$ و$B$؛ و$A$ تأتي من الشرط البدئي.`]),
    C('f-l7-1', 'l7', 'definition', [R`Constante de temps du dipôle RL`, R`Time constant of the RL circuit`, R`ثابتة الزمن لثنائي القطب RL`],
      [R`$\tau=\dfrac{L}{R+r}$, en secondes.`, R`$\tau=\dfrac{L}{R+r}$, in seconds.`, R`$\tau=\dfrac{L}{R+r}$ بالثانية.`]),
    C('f-l7-2', 'l7', 'pattern', [R`Lire $\tau$ sur $i(t)$ croissant`, R`Reading $\tau$ on a rising $i(t)$`, R`قراءة $\tau$ على $i(t)$ تزايدي`],
      [R`Abscisse du point $0{,}63\,I_P$, ou intersection de la tangente à l’origine avec $i=I_P$.`, R`Time of the point $0.63\,I_P$, or where the tangent at the origin meets $i=I_P$.`, R`أفصول النقطة $0{,}63\,I_P$، أو تقاطع المماس عند الأصل مع $i=I_P$.`]),
    C('f-l7-3', 'l7', 'property', [R`Pente initiale de $i$`, R`Initial slope of $i$`, R`الميل البدئي لـ $i$`],
      [R`$\frac{di}{dt}(0)=\frac{E}{L}$, indépendante de $R$ et $r$.`, R`$\frac{di}{dt}(0)=\frac{E}{L}$, independent of $R$ and $r$.`, R`$\frac{di}{dt}(0)=\frac{E}{L}$، لا يتعلق بـ $R$ و$r$.`]),
    C('f-l8-1', 'l8', 'theorem', [R`Équation en $u_L$ (bobine réelle)`, R`Equation in $u_L$ (real coil)`, R`المعادلة بدلالة $u_L$ (وشيعة حقيقية)`],
      [R`$L\dfrac{du_L}{dt}+(R+r)\,u_L=r\,E$.`, R`$L\dfrac{du_L}{dt}+(R+r)\,u_L=r\,E$.`, R`$L\dfrac{du_L}{dt}+(R+r)\,u_L=r\,E$.`]),
    C('f-l8-2', 'l8', 'theorem', [R`Équation en $u_R$`, R`Equation in $u_R$`, R`المعادلة بدلالة $u_R$`],
      [R`$u_R+\dfrac{L}{R_T}\dfrac{du_R}{dt}=\dfrac{RE}{R_T}$.`, R`$u_R+\dfrac{L}{R_T}\dfrac{du_R}{dt}=\dfrac{RE}{R_T}$.`, R`$u_R+\dfrac{L}{R_T}\dfrac{du_R}{dt}=\dfrac{RE}{R_T}$.`]),
    C('f-l8-3', 'l8', 'pattern', [R`Pourquoi le même $\tau$ pour $i$, $u_R$, $u_L$ ?`, R`Why the same $\tau$ for $i$, $u_R$, $u_L$?`, R`لماذا نفس $\tau$ لـ $i$ و$u_R$ و$u_L$؟`],
      [R`$u_R=Ri$ et $u_L=E-Ri$ sont des fonctions affines de $i$ : même exponentielle. $\tau$ est une propriété du circuit.`, R`$u_R=Ri$ and $u_L=E-Ri$ are affine functions of $i$: same exponential. $\tau$ is a property of the circuit.`, R`$u_R=Ri$ و$u_L=E-Ri$ دالتان تآلفيتان لـ $i$: نفس الأسية. $\tau$ خاصية للدارة.`]),
    C('f-l9-1', 'l9', 'property', [R`$u_L(t)$ pendant l’établissement`, R`$u_L(t)$ during the build-up`, R`$u_L(t)$ أثناء الإقامة`],
      [R`$u_L=\dfrac{rE}{R_T}+\dfrac{RE}{R_T}\,e^{-t/\tau}$ ; bobine pure : $u_L=E\,e^{-t/\tau}$.`, R`$u_L=\dfrac{rE}{R_T}+\dfrac{RE}{R_T}\,e^{-t/\tau}$; pure coil: $u_L=E\,e^{-t/\tau}$.`, R`$u_L=\dfrac{rE}{R_T}+\dfrac{RE}{R_T}\,e^{-t/\tau}$؛ وشيعة مثالية: $u_L=E\,e^{-t/\tau}$.`]),
    C('f-l9-2', 'l9', 'property', [R`Valeurs extrêmes de $u_L$`, R`End values of $u_L$`, R`القيم الحدية لـ $u_L$`],
      [R`$u_L(0^+)=E$ ; $u_L(\infty)=rI_P=\frac{rE}{R_T}$.`, R`$u_L(0^+)=E$; $u_L(\infty)=rI_P=\frac{rE}{R_T}$.`, R`$u_L(0^+)=E$؛ $u_L(\infty)=rI_P=\frac{rE}{R_T}$.`]),
    C('f-l9-3', 'l9', 'mistake', [R`« $u_L$ est continue comme $i$ »`, R`“$u_L$ is continuous like $i$”`, R`«$u_L$ متصل مثل $i$»`],
      [R`Faux : $u_L$ saute de $0$ à $E$ à la fermeture ; seul $i$ est continu.`, R`False: $u_L$ jumps from $0$ to $E$ on closing; only $i$ is continuous.`, R`خطأ: $u_L$ يقفز من $0$ إلى $E$ عند الغلق؛ $i$ وحده متصل.`]),
    C('f-l10-1', 'l10', 'theorem', [R`$a\frac{dy}{dt}+b\,y=c$ : constante de temps`, R`$a\frac{dy}{dt}+b\,y=c$: time constant`, R`$a\frac{dy}{dt}+b\,y=c$: ثابتة الزمن`],
      [R`$\tau=\dfrac ab$.`, R`$\tau=\dfrac ab$.`, R`$\tau=\dfrac ab$.`]),
    C('f-l10-2', 'l10', 'theorem', [R`$a\frac{dy}{dt}+b\,y=c$ : valeur finale`, R`$a\frac{dy}{dt}+b\,y=c$: final value`, R`$a\frac{dy}{dt}+b\,y=c$: القيمة النهائية`],
      [R`$y_\infty=\dfrac cb$ (régime permanent : $\frac{dy}{dt}=0$).`, R`$y_\infty=\dfrac cb$ (steady state: $\frac{dy}{dt}=0$).`, R`$y_\infty=\dfrac cb$ (النظام الدائم: $\frac{dy}{dt}=0$).`]),
    C('f-l10-3', 'l10', 'mistake', [R`Lire $b$ sans ranger l’équation`, R`Reading $b$ without tidying the equation`, R`قراءة $b$ دون ترتيب المعادلة`],
      [R`Dans $\frac{di}{dt}=30-200\,i$, $b=+200$ (après passage à gauche), pas $-200$.`, R`In $\frac{di}{dt}=30-200\,i$, $b=+200$ (after moving it left), not $-200$.`, R`في $\frac{di}{dt}=30-200\,i$ يكون $b=+200$ (بعد النقل إلى اليسار) وليس $-200$.`]),
    C('f-l11-1', 'l11', 'theorem', [R`Équation de la rupture`, R`Break equation`, R`معادلة الانقطاع`],
      [R`$L\dfrac{di}{dt}+(R+r)\,i=0$.`, R`$L\dfrac{di}{dt}+(R+r)\,i=0$.`, R`$L\dfrac{di}{dt}+(R+r)\,i=0$.`]),
    C('f-l11-2', 'l11', 'property', [R`Courant de rupture`, R`Breaking current`, R`تيار الانقطاع`],
      [R`$i=I_0\,e^{-t/\tau}$ avec $I_0=\frac{E}{R_T}$ ; $i(\tau)\approx0{,}37\,I_0$.`, R`$i=I_0\,e^{-t/\tau}$ with $I_0=\frac{E}{R_T}$; $i(\tau)\approx0.37\,I_0$.`, R`$i=I_0\,e^{-t/\tau}$ مع $I_0=\frac{E}{R_T}$؛ $i(\tau)\approx0{,}37\,I_0$.`]),
    C('f-l11-3', 'l11', 'property', [R`Rôle de la diode`, R`Role of the diode`, R`دور الصمام`],
      [R`Bloquée quand K est fermé ; à l’ouverture, elle ferme la boucle et évite la surtension.`, R`Off while K is closed; on opening it closes the loop and prevents the overvoltage.`, R`مسدود عندما يكون K مغلقا؛ عند الفتح يغلق الحلقة ويمنع فرط التوتر.`]),
    C('f-l12-1', 'l12', 'property', [R`Tensions pendant la rupture`, R`Voltages during the break`, R`التوترات أثناء الانقطاع`],
      [R`$u_R=\frac{RE}{R_T}e^{-t/\tau}$ ; $u_L=-u_R$.`, R`$u_R=\frac{RE}{R_T}e^{-t/\tau}$; $u_L=-u_R$.`, R`$u_R=\frac{RE}{R_T}e^{-t/\tau}$؛ $u_L=-u_R$.`]),
    C('f-l12-2', 'l12', 'property', [R`Saut de $u_L$ à l’ouverture`, R`Jump of $u_L$ on opening`, R`قفزة $u_L$ عند الفتح`],
      [R`De $rI_0$ (avant) à $-RI_0$ (après).`, R`From $rI_0$ (before) to $-RI_0$ (after).`, R`من $rI_0$ (قبل) إلى $-RI_0$ (بعد).`]),
    C('f-l12-3', 'l12', 'pattern', [R`Identifier $\tau$ avec $u_R=Be^{-t/\tau}$`, R`Identifying $\tau$ with $u_R=Be^{-t/\tau}$`, R`تحديد $\tau$ بـ $u_R=Be^{-t/\tau}$`],
      [R`$Be^{-t/\tau}\left(1-\frac{L}{R_T\tau}\right)=0$ ⇒ $\tau=\frac{L}{R_T}$ ; $B=u_R(0)=\frac{RE}{R_T}$.`, R`$Be^{-t/\tau}\left(1-\frac{L}{R_T\tau}\right)=0$ ⇒ $\tau=\frac{L}{R_T}$; $B=u_R(0)=\frac{RE}{R_T}$.`, R`$Be^{-t/\tau}\left(1-\frac{L}{R_T\tau}\right)=0$ ⇐ $\tau=\frac{L}{R_T}$؛ $B=u_R(0)=\frac{RE}{R_T}$.`]),
    C('f-l13-1', 'l13', 'property', [R`Énergie magnétique`, R`Magnetic energy`, R`الطاقة المغناطيسية`],
      [R`$E_m=\frac12\,L\,i^2$ (J).`, R`$E_m=\frac12\,L\,i^2$ (J).`, R`$E_m=\frac12\,L\,i^2$ (J).`]),
    C('f-l13-2', 'l13', 'pattern', [R`Origine du $\frac12$`, R`Origin of the $\frac12$`, R`أصل $\frac12$`],
      [R`$p=Li\frac{di}{dt}=\frac{d}{dt}\left(\frac12Li^2\right)$.`, R`$p=Li\frac{di}{dt}=\frac{d}{dt}\left(\frac12Li^2\right)$.`, R`$p=Li\frac{di}{dt}=\frac{d}{dt}\left(\frac12Li^2\right)$.`]),
    C('f-l13-3', 'l13', 'mistake', [R`« En régime permanent la bobine n’a plus d’énergie »`, R`“In steady state the coil has no energy left”`, R`«في النظام الدائم لم تعد للوشيعة طاقة»`],
      [R`Faux : $E_m=\frac12LI_P^2$, constante mais non nulle.`, R`False: $E_m=\frac12LI_P^2$, constant but not zero.`, R`خطأ: $E_m=\frac12LI_P^2$ ثابتة لكنها غير منعدمة.`]),
    C('f-l14-1', 'l14', 'pattern', [R`Trouver $r$ à partir des courbes`, R`Finding $r$ from the curves`, R`إيجاد $r$ من المنحنيات`],
      [R`$R_T=\frac{E}{I_P}$ puis $r=R_T-R$ ; ou $r=\frac{u_{L,\infty}}{I_P}$.`, R`$R_T=\frac{E}{I_P}$ then $r=R_T-R$; or $r=\frac{u_{L,\infty}}{I_P}$.`, R`$R_T=\frac{E}{I_P}$ ثم $r=R_T-R$؛ أو $r=\frac{u_{L,\infty}}{I_P}$.`]),
    C('f-l14-2', 'l14', 'pattern', [R`Trouver $L$`, R`Finding $L$`, R`إيجاد $L$`],
      [R`Lire $\tau$, puis $L=\tau\,(R+r)$.`, R`Read $\tau$, then $L=\tau\,(R+r)$.`, R`نقرأ $\tau$ ثم $L=\tau\,(R+r)$.`]),
    C('f-l14-3', 'l14', 'mistake', [R`Lire $\tau$ à $0{,}63\,E$`, R`Reading $\tau$ at $0.63\,E$`, R`قراءة $\tau$ عند $0{,}63\,E$`],
      [R`Faux si $r\neq0$ : on prend $63\,\%$ de la valeur <em>finale</em> de la courbe ($RI_P$ pour $u_R$).`, R`Wrong if $r\neq0$: take $63\,\%$ of the curve’s <em>final</em> value ($RI_P$ for $u_R$).`, R`خطأ إذا كان $r\neq0$: نأخذ $63\,\%$ من القيمة <em>النهائية</em> للمنحنى ($RI_P$ بالنسبة لـ $u_R$).`])
  ];

  /* ───────── Active recall (answer from memory, then compare) ───────── */
  const rec = (id, concept, kind, q, a) => ({ id, concept, kind, q, a });
  const Q = (id, concept, kind, q, a) => rec(id, concept, kind, L(q[0], q[1], q[2]), L(a[0], a[1], a[2]));
  S.recall = [
    Q('r-l1-1', 'l1', 'definition', [R`Qu’est-ce qu’une bobine, et quelles grandeurs la caractérisent ?`, R`What is a coil, and which quantities describe it?`, R`ما الوشيعة، وما المقادير التي تميزها؟`],
      [R`Un fil enroulé en spires ; elle est caractérisée par son inductance $L$ (H) et sa résistance interne $r$ ($\Omega$).`, R`A wire wound in turns; described by its inductance $L$ (H) and internal resistance $r$ ($\Omega$).`, R`سلك ملفوف على شكل لفات؛ تتميز بمعامل تحريضها $L$ (H) ومقاومتها الداخلية $r$ ($\Omega$).`]),
    Q('r-l1-2', 'l1', 'property', [R`Exprime le henry avec le volt, la seconde et l’ampère.`, R`Express the henry in volts, seconds and amperes.`, R`عبر عن الهنري بالفولط والثانية والأمبير.`],
      [R`$u=L\frac{di}{dt}$ donne $1\,\text{H}=1\,\text{V}\cdot\text{s}\cdot\text{A}^{-1}$.`, R`$u=L\frac{di}{dt}$ gives $1\,\text{H}=1\,\text{V}\cdot\text{s}\cdot\text{A}^{-1}$.`, R`$u=L\frac{di}{dt}$ تعطي $1\,\text{H}=1\,\text{V}\cdot\text{s}\cdot\text{A}^{-1}$.`]),
    Q('r-l1-3', 'l1', 'reasoning', [R`Une bobine pure a $u=2\,\text{V}$ quand $\frac{di}{dt}=40\,\text{A/s}$. Que vaut $L$ ?`, R`A pure coil has $u=2\,\text{V}$ when $\frac{di}{dt}=40\,\text{A/s}$. What is $L$?`, R`وشيعة مثالية توترها $u=2\,\text{V}$ عندما $\frac{di}{dt}=40\,\text{A/s}$. ما قيمة $L$؟`],
      [R`$L=\frac{2}{40}=0{,}05\,\text{H}=50\,\text{mH}$.`, R`$L=\frac{2}{40}=0.05\,\text{H}=50\,\text{mH}$.`, R`$L=\frac{2}{40}=0{,}05\,\text{H}=50\,\text{mH}$.`]),
    Q('r-l2-1', 'l2', 'relation', [R`Écris la tension aux bornes d’une bobine réelle.`, R`Write the voltage across a real coil.`, R`اكتب التوتر بين مربطي وشيعة حقيقية.`],
      [R`$u_L=ri+L\frac{di}{dt}$ (convention récepteur).`, R`$u_L=ri+L\frac{di}{dt}$ (receiver convention).`, R`$u_L=ri+L\frac{di}{dt}$ (اصطلاح المستقبل).`]),
    Q('r-l2-2', 'l2', 'condition', [R`Dans quel cas $u_L=ri$ ?`, R`When is $u_L=ri$?`, R`متى يكون $u_L=ri$؟`],
      [R`Quand le courant est constant ($\frac{di}{dt}=0$), par exemple en régime permanent.`, R`When the current is constant ($\frac{di}{dt}=0$), e.g. in steady state.`, R`عندما يكون التيار ثابتا ($\frac{di}{dt}=0$)، مثلا في النظام الدائم.`]),
    Q('r-l2-3', 'l2', 'reasoning', [R`$r=10\,\Omega$, $L=0{,}2\,\text{H}$, $i=0{,}5\,\text{A}$ et $\frac{di}{dt}=25\,\text{A/s}$. Que vaut $u_L$ ?`, R`$r=10\,\Omega$, $L=0.2\,\text{H}$, $i=0.5\,\text{A}$ and $\frac{di}{dt}=25\,\text{A/s}$. What is $u_L$?`, R`$r=10\,\Omega$ و$L=0{,}2\,\text{H}$ و$i=0{,}5\,\text{A}$ و$\frac{di}{dt}=25\,\text{A/s}$. ما قيمة $u_L$؟`],
      [R`$u_L=10\times0{,}5+0{,}2\times25=5+5=10\,\text{V}$.`, R`$u_L=10\times0.5+0.2\times25=5+5=10\,\text{V}$.`, R`$u_L=10\times0{,}5+0{,}2\times25=5+5=10\,\text{V}$.`]),
    Q('r-l3-1', 'l3', 'reasoning', [R`Pourquoi utiliser un courant triangulaire pour mesurer $L$ ?`, R`Why use a triangular current to measure $L$?`, R`لماذا نستعمل تيارا مثلثيا لقياس $L$؟`],
      [R`$\frac{di}{dt}$ y est constant par morceaux : $u_b$ est constante sur chaque demi-période, facile à lire.`, R`Its $\frac{di}{dt}$ is piecewise constant: $u_b$ is constant on each half-period, easy to read.`, R`$\frac{di}{dt}$ ثابت على مجالات: $u_b$ ثابت على كل نصف دور، فتسهل قراءته.`]),
    Q('r-l3-2', 'l3', 'relation', [R`Comment obtient-on $\frac{di}{dt}$ à l’oscilloscope ?`, R`How is $\frac{di}{dt}$ obtained on the oscilloscope?`, R`كيف نحصل على $\frac{di}{dt}$ في راسم التذبذب؟`],
      [R`Par la pente de $u_R$ : $\frac{di}{dt}=\frac1R\frac{du_R}{dt}$.`, R`From the slope of $u_R$: $\frac{di}{dt}=\frac1R\frac{du_R}{dt}$.`, R`من ميل $u_R$: $\frac{di}{dt}=\frac1R\frac{du_R}{dt}$.`]),
    Q('r-l3-3', 'l3', 'reasoning', [R`Que devient $u_b$ si on double la fréquence du signal triangulaire (même amplitude) ?`, R`What happens to $u_b$ if the triangular signal’s frequency is doubled (same amplitude)?`, R`ماذا يصبح $u_b$ إذا ضاعفنا تردد الإشارة المثلثية (نفس الوسع)؟`],
      [R`La pente double, donc $|u_b|$ double.`, R`The slope doubles, so $|u_b|$ doubles.`, R`يتضاعف الميل، إذن يتضاعف $|u_b|$.`]),
    Q('r-l4-1', 'l4', 'property', [R`Comment se comporte une bobine face à une variation de courant ?`, R`How does a coil react to a change of current?`, R`كيف تتصرف الوشيعة أمام تغير التيار؟`],
      [R`Elle s’y oppose : elle retarde l’établissement et la rupture du courant.`, R`It opposes it: it delays both the build-up and the break of the current.`, R`تمانعه: تؤخر إقامة التيار وانقطاعه.`]),
    Q('r-l4-2', 'l4', 'theorem', [R`Quelle grandeur est continue dans une bobine ?`, R`Which quantity is continuous in a coil?`, R`ما المقدار المتصل في الوشيعة؟`],
      [R`L’intensité $i$ du courant (pas la tension).`, R`The current $i$ (not the voltage).`, R`شدة التيار $i$ (وليس التوتر).`]),
    Q('r-l4-3', 'l4', 'reasoning', [R`Pourquoi une étincelle apparaît-elle quand on ouvre brutalement un circuit inductif ?`, R`Why does a spark appear when an inductive circuit is opened suddenly?`, R`لماذا تظهر شرارة عند الفتح المفاجئ لدارة تحريضية؟`],
      [R`$\frac{di}{dt}$ devient énorme, donc $L\frac{di}{dt}$ aussi : surtension aux bornes de l’interrupteur.`, R`$\frac{di}{dt}$ becomes huge, and so does $L\frac{di}{dt}$: an overvoltage across the switch.`, R`يصبح $\frac{di}{dt}$ ضخما وكذلك $L\frac{di}{dt}$: فرط توتر بين مربطي القاطع.`]),
    Q('r-l5-1', 'l5', 'theorem', [R`Établis l’équation différentielle en $i$ du circuit RL série.`, R`Set up the differential equation in $i$ for the series RL circuit.`, R`أثبت المعادلة التفاضلية بدلالة $i$ لدارة RL على التوالي.`],
      [R`$E=Ri+ri+L\frac{di}{dt}$, soit $L\frac{di}{dt}+R_T\,i=E$.`, R`$E=Ri+ri+L\frac{di}{dt}$, i.e. $L\frac{di}{dt}+R_T\,i=E$.`, R`$E=Ri+ri+L\frac{di}{dt}$، أي $L\frac{di}{dt}+R_T\,i=E$.`]),
    Q('r-l5-2', 'l5', 'pattern', [R`Identifie $a$, $b$, $c$ dans $0{,}2\frac{di}{dt}+40\,i=12$.`, R`Identify $a$, $b$, $c$ in $0.2\frac{di}{dt}+40\,i=12$.`, R`حدد $a$ و$b$ و$c$ في $0{,}2\frac{di}{dt}+40\,i=12$.`],
      [R`$a=L=0{,}2\,\text{H}$, $b=R_T=40\,\Omega$, $c=E=12\,\text{V}$.`, R`$a=L=0.2\,\text{H}$, $b=R_T=40\,\Omega$, $c=E=12\,\text{V}$.`, R`$a=L=0{,}2\,\text{H}$ و$b=R_T=40\,\Omega$ و$c=E=12\,\text{V}$.`]),
    Q('r-l5-3', 'l5', 'reasoning', [R`Avec deux résistances $R_1$ et $R_2$ en série avec la bobine, que devient $b$ ?`, R`With two resistors $R_1$ and $R_2$ in series with the coil, what does $b$ become?`, R`مع مقاومتين $R_1$ و$R_2$ على التوالي مع الوشيعة، ماذا يصبح $b$؟`],
      [R`$b=R_1+R_2+r$ : toutes les résistances traversées par $i$ s’additionnent.`, R`$b=R_1+R_2+r$: all resistances carrying $i$ add up.`, R`$b=R_1+R_2+r$: كل المقاومات التي يعبرها $i$ تجمع.`]),
    Q('r-l6-1', 'l6', 'relation', [R`Donne $i(t)$ pendant l’établissement.`, R`Give $i(t)$ during the build-up.`, R`أعط $i(t)$ أثناء الإقامة.`],
      [R`$i=\frac{E}{R_T}\left(1-e^{-t/\tau}\right)$, $\tau=\frac{L}{R_T}$.`, R`$i=\frac{E}{R_T}\left(1-e^{-t/\tau}\right)$, $\tau=\frac{L}{R_T}$.`, R`$i=\frac{E}{R_T}\left(1-e^{-t/\tau}\right)$، $\tau=\frac{L}{R_T}$.`]),
    Q('r-l6-2', 'l6', 'reasoning', [R`Comment trouve-t-on $B$ et $m$ dans $i=Ae^{-mt}+B$ ?`, R`How are $B$ and $m$ found in $i=Ae^{-mt}+B$?`, R`كيف نجد $B$ و$m$ في $i=Ae^{-mt}+B$؟`],
      [R`On remplace dans l’équation : $Ae^{-mt}(R_T-Lm)+R_TB=E$ pour tout $t$, donc $m=\frac{R_T}{L}$ et $B=\frac{E}{R_T}$.`, R`Substitute into the equation: $Ae^{-mt}(R_T-Lm)+R_TB=E$ for all $t$, so $m=\frac{R_T}{L}$ and $B=\frac{E}{R_T}$.`, R`نعوض في المعادلة: $Ae^{-mt}(R_T-Lm)+R_TB=E$ لكل $t$، إذن $m=\frac{R_T}{L}$ و$B=\frac{E}{R_T}$.`]),
    Q('r-l6-3', 'l6', 'reasoning', [R`Au bout de combien de temps $i=\frac23I_P$ ?`, R`After how long is $i=\frac23I_P$?`, R`بعد كم من الزمن يكون $i=\frac23I_P$؟`],
      [R`$1-e^{-t/\tau}=\frac23\iff t=\tau\ln3\approx1{,}1\,\tau$.`, R`$1-e^{-t/\tau}=\frac23\iff t=\tau\ln3\approx1.1\,\tau$.`, R`$1-e^{-t/\tau}=\frac23\iff t=\tau\ln3\approx1{,}1\,\tau$.`]),
    Q('r-l7-1', 'l7', 'definition', [R`Donne l’expression de $\tau$ et vérifie que c’est un temps.`, R`Give $\tau$ and check that it is a time.`, R`أعط تعبير $\tau$ وتحقق أنه زمن.`],
      [R`$\tau=\frac{L}{R+r}$ ; $\frac{\text{V}\cdot\text{s}\cdot\text{A}^{-1}}{\text{V}\cdot\text{A}^{-1}}=\text{s}$.`, R`$\tau=\frac{L}{R+r}$; $\frac{\text{V}\cdot\text{s}\cdot\text{A}^{-1}}{\text{V}\cdot\text{A}^{-1}}=\text{s}$.`, R`$\tau=\frac{L}{R+r}$؛ $\frac{\text{V}\cdot\text{s}\cdot\text{A}^{-1}}{\text{V}\cdot\text{A}^{-1}}=\text{s}$.`]),
    Q('r-l7-2', 'l7', 'pattern', [R`Cite deux méthodes graphiques pour lire $\tau$.`, R`Name two graphical methods to read $\tau$.`, R`اذكر طريقتين مبيانيتين لقراءة $\tau$.`],
      [R`Point à $63\,\%$ de la valeur finale ; tangente à l’origine qui coupe l’asymptote en $t=\tau$.`, R`The point at $63\,\%$ of the final value; the tangent at the origin meeting the asymptote at $t=\tau$.`, R`النقطة عند $63\,\%$ من القيمة النهائية؛ المماس عند الأصل الذي يقطع المقارب عند $t=\tau$.`]),
    Q('r-l7-3', 'l7', 'reasoning', [R`Comment raccourcir le régime transitoire ?`, R`How can the transient be shortened?`, R`كيف نقصر النظام الانتقالي؟`],
      [R`Diminuer $L$ ou augmenter $R$ : $\tau=\frac{L}{R+r}$ diminue (mais $I_P$ diminue aussi si $R$ augmente).`, R`Decrease $L$ or increase $R$: $\tau=\frac{L}{R+r}$ falls (but $I_P$ also falls if $R$ increases).`, R`ننقص $L$ أو نزيد $R$: تنقص $\tau=\frac{L}{R+r}$ (لكن $I_P$ تنقص أيضا إذا زادت $R$).`]),
    Q('r-l8-1', 'l8', 'reasoning', [R`Donne les étapes pour passer de l’équation en $i$ à l’équation en $u_L$.`, R`Give the steps from the equation in $i$ to the equation in $u_L$.`, R`أعط مراحل الانتقال من المعادلة بدلالة $i$ إلى المعادلة بدلالة $u_L$.`],
      [R`$i=\frac{E-u_L}{R}$ ; $\frac{di}{dt}=-\frac1R\frac{du_L}{dt}$ ; remplacer dans $u_L=ri+L\frac{di}{dt}$ ; multiplier par $R$ et regrouper.`, R`$i=\frac{E-u_L}{R}$; $\frac{di}{dt}=-\frac1R\frac{du_L}{dt}$; substitute into $u_L=ri+L\frac{di}{dt}$; multiply by $R$ and collect.`, R`$i=\frac{E-u_L}{R}$؛ $\frac{di}{dt}=-\frac1R\frac{du_L}{dt}$؛ نعوض في $u_L=ri+L\frac{di}{dt}$؛ نضرب في $R$ ونجمع.`]),
    Q('r-l8-2', 'l8', 'theorem', [R`Écris l’équation en $u_L$ et donne sa valeur finale.`, R`Write the equation in $u_L$ and give its final value.`, R`اكتب المعادلة بدلالة $u_L$ وأعط قيمتها النهائية.`],
      [R`$L\frac{du_L}{dt}+R_Tu_L=rE$ ; $u_{L,\infty}=\frac{rE}{R_T}$.`, R`$L\frac{du_L}{dt}+R_Tu_L=rE$; $u_{L,\infty}=\frac{rE}{R_T}$.`, R`$L\frac{du_L}{dt}+R_Tu_L=rE$؛ $u_{L,\infty}=\frac{rE}{R_T}$.`]),
    Q('r-l8-3', 'l8', 'reasoning', [R`L’équation en $u_L$ a-t-elle la même constante de temps que celle en $i$ ? Pourquoi ?`, R`Does the equation in $u_L$ have the same time constant as the one in $i$? Why?`, R`هل لمعادلة $u_L$ نفس ثابتة الزمن التي لمعادلة $i$؟ لماذا؟`],
      [R`Oui, $\tau=\frac{L}{R_T}$ : $u_L=E-Ri$ ne diffère de $i$ que par un facteur et une constante.`, R`Yes, $\tau=\frac{L}{R_T}$: $u_L=E-Ri$ differs from $i$ only by a factor and a constant.`, R`نعم، $\tau=\frac{L}{R_T}$: $u_L=E-Ri$ لا يختلف عن $i$ إلا بعامل وثابتة.`]),
    Q('r-l9-1', 'l9', 'relation', [R`Donne $u_R(t)$ et $u_L(t)$ pendant l’établissement.`, R`Give $u_R(t)$ and $u_L(t)$ during the build-up.`, R`أعط $u_R(t)$ و$u_L(t)$ أثناء الإقامة.`],
      [R`$u_R=\frac{RE}{R_T}\left(1-e^{-t/\tau}\right)$ ; $u_L=\frac{rE}{R_T}+\frac{RE}{R_T}e^{-t/\tau}$.`, R`$u_R=\frac{RE}{R_T}\left(1-e^{-t/\tau}\right)$; $u_L=\frac{rE}{R_T}+\frac{RE}{R_T}e^{-t/\tau}$.`, R`$u_R=\frac{RE}{R_T}\left(1-e^{-t/\tau}\right)$؛ $u_L=\frac{rE}{R_T}+\frac{RE}{R_T}e^{-t/\tau}$.`]),
    Q('r-l9-2', 'l9', 'property', [R`Que valent $u_R$ et $u_L$ à $t=0^+$ et en régime permanent ?`, R`What are $u_R$ and $u_L$ at $t=0^+$ and in steady state?`, R`ما قيمتا $u_R$ و$u_L$ عند $t=0^+$ وفي النظام الدائم؟`],
      [R`$t=0^+$ : $u_R=0$, $u_L=E$. Permanent : $u_R=RI_P$, $u_L=rI_P$.`, R`$t=0^+$: $u_R=0$, $u_L=E$. Steady state: $u_R=RI_P$, $u_L=rI_P$.`, R`عند $t=0^+$: $u_R=0$ و$u_L=E$. في النظام الدائم: $u_R=RI_P$ و$u_L=rI_P$.`]),
    Q('r-l9-3', 'l9', 'reasoning', [R`Comment reconnaître $u_R$ et $u_L$ sur un même écran ?`, R`How do you tell $u_R$ from $u_L$ on one screen?`, R`كيف تميز $u_R$ و$u_L$ على نفس الشاشة؟`],
      [R`$u_R$ part de $0$ et croît ; $u_L$ part de $E$ et décroît ; leur somme vaut $E$.`, R`$u_R$ starts at $0$ and rises; $u_L$ starts at $E$ and falls; they add up to $E$.`, R`$u_R$ ينطلق من $0$ ويتزايد؛ $u_L$ ينطلق من $E$ ويتناقص؛ مجموعهما $E$.`]),
    Q('r-l10-1', 'l10', 'theorem', [R`Pour $a\frac{dy}{dt}+by=c$, donne $\tau$ et $y_\infty$, et justifie $y_\infty$.`, R`For $a\frac{dy}{dt}+by=c$, give $\tau$ and $y_\infty$, and justify $y_\infty$.`, R`بالنسبة لـ $a\frac{dy}{dt}+by=c$، أعط $\tau$ و$y_\infty$ وعلل $y_\infty$.`],
      [R`$\tau=\frac ab$, $y_\infty=\frac cb$ (en régime permanent $\frac{dy}{dt}=0$).`, R`$\tau=\frac ab$, $y_\infty=\frac cb$ (in steady state $\frac{dy}{dt}=0$).`, R`$\tau=\frac ab$ و$y_\infty=\frac cb$ (في النظام الدائم $\frac{dy}{dt}=0$).`]),
    Q('r-l10-2', 'l10', 'reasoning', [R`$\frac{di}{dt}=30-200\,i$ : donne $\tau$ et $I_P$.`, R`$\frac{di}{dt}=30-200\,i$: give $\tau$ and $I_P$.`, R`$\frac{di}{dt}=30-200\,i$: أعط $\tau$ و$I_P$.`],
      [R`$\frac{di}{dt}+200i=30$ : $\tau=5\,\text{ms}$, $I_P=0{,}15\,\text{A}$.`, R`$\frac{di}{dt}+200i=30$: $\tau=5\,\text{ms}$, $I_P=0.15\,\text{A}$.`, R`$\frac{di}{dt}+200i=30$: $\tau=5\,\text{ms}$ و$I_P=0{,}15\,\text{A}$.`]),
    Q('r-l10-3', 'l10', 'condition', [R`La valeur initiale $y(0)$ se lit-elle dans l’équation ?`, R`Is the initial value $y(0)$ read from the equation?`, R`هل تقرأ القيمة البدئية $y(0)$ في المعادلة؟`],
      [R`Non : elle vient de la condition initiale (continuité de $i$).`, R`No: it comes from the initial condition (continuity of $i$).`, R`لا: تأتي من الشرط البدئي (اتصال $i$).`]),
    Q('r-l11-1', 'l11', 'theorem', [R`Établis l’équation de la rupture (montage avec diode).`, R`Set up the break equation (circuit with diode).`, R`أثبت معادلة الانقطاع (تركيب بالصمام).`],
      [R`$u_R+u_L=0$ : $Ri+ri+L\frac{di}{dt}=0$, soit $L\frac{di}{dt}+R_Ti=0$.`, R`$u_R+u_L=0$: $Ri+ri+L\frac{di}{dt}=0$, i.e. $L\frac{di}{dt}+R_Ti=0$.`, R`$u_R+u_L=0$: $Ri+ri+L\frac{di}{dt}=0$، أي $L\frac{di}{dt}+R_Ti=0$.`]),
    Q('r-l11-2', 'l11', 'relation', [R`Donne $i(t)$ pendant la rupture et la valeur de $A$, $B$, $m$.`, R`Give $i(t)$ during the break and the values of $A$, $B$, $m$.`, R`أعط $i(t)$ أثناء الانقطاع وقيم $A$ و$B$ و$m$.`],
      [R`$i=\frac{E}{R_T}e^{-t/\tau}$ : $A=\frac{E}{R_T}$, $B=0$, $m=\frac{R_T}{L}$.`, R`$i=\frac{E}{R_T}e^{-t/\tau}$: $A=\frac{E}{R_T}$, $B=0$, $m=\frac{R_T}{L}$.`, R`$i=\frac{E}{R_T}e^{-t/\tau}$: $A=\frac{E}{R_T}$ و$B=0$ و$m=\frac{R_T}{L}$.`]),
    Q('r-l11-3', 'l11', 'reasoning', [R`Pourquoi monte-t-on une diode en parallèle sur la bobine ?`, R`Why is a diode connected across the coil?`, R`لماذا نركب صماما على التوازي مع الوشيعة؟`],
      [R`Pour offrir au courant un chemin à l’ouverture : il décroît progressivement, sans surtension.`, R`To give the current a path on opening: it decreases gradually, without overvoltage.`, R`لتوفير مسار للتيار عند الفتح: يتناقص تدريجيا دون فرط توتر.`]),
    Q('r-l12-1', 'l12', 'relation', [R`Donne $u_R(t)$ et $u_L(t)$ pendant la rupture.`, R`Give $u_R(t)$ and $u_L(t)$ during the break.`, R`أعط $u_R(t)$ و$u_L(t)$ أثناء الانقطاع.`],
      [R`$u_R=\frac{RE}{R_T}e^{-t/\tau}$ ; $u_L=-\frac{RE}{R_T}e^{-t/\tau}$.`, R`$u_R=\frac{RE}{R_T}e^{-t/\tau}$; $u_L=-\frac{RE}{R_T}e^{-t/\tau}$.`, R`$u_R=\frac{RE}{R_T}e^{-t/\tau}$؛ $u_L=-\frac{RE}{R_T}e^{-t/\tau}$.`]),
    Q('r-l12-2', 'l12', 'reasoning', [R`Retrouve $\tau$ et $B$ en remplaçant $u_R=Be^{-t/\tau}$ dans $u_R+\frac{L}{R_T}\frac{du_R}{dt}=0$.`, R`Find $\tau$ and $B$ by substituting $u_R=Be^{-t/\tau}$ into $u_R+\frac{L}{R_T}\frac{du_R}{dt}=0$.`, R`جد $\tau$ و$B$ بتعويض $u_R=Be^{-t/\tau}$ في $u_R+\frac{L}{R_T}\frac{du_R}{dt}=0$.`],
      [R`$Be^{-t/\tau}\left(1-\frac{L}{R_T\tau}\right)=0$ ⇒ $\tau=\frac{L}{R_T}$ ; $u_R(0)=RI_0$ ⇒ $B=\frac{RE}{R_T}$.`, R`$Be^{-t/\tau}\left(1-\frac{L}{R_T\tau}\right)=0$ ⇒ $\tau=\frac{L}{R_T}$; $u_R(0)=RI_0$ ⇒ $B=\frac{RE}{R_T}$.`, R`$Be^{-t/\tau}\left(1-\frac{L}{R_T\tau}\right)=0$ ⇐ $\tau=\frac{L}{R_T}$؛ $u_R(0)=RI_0$ ⇐ $B=\frac{RE}{R_T}$.`]),
    Q('r-l12-3', 'l12', 'property', [R`Pourquoi $u_L$ est-elle négative pendant la rupture ?`, R`Why is $u_L$ negative during the break?`, R`لماذا يكون $u_L$ سالبا أثناء الانقطاع؟`],
      [R`$u_L=-u_R$ et $i>0$ diminue : la bobine se comporte en générateur et restitue son énergie.`, R`$u_L=-u_R$ and $i>0$ is decreasing: the coil acts as a generator, giving back its energy.`, R`$u_L=-u_R$ و$i>0$ يتناقص: تتصرف الوشيعة كمولد وتعيد طاقتها.`]),
    Q('r-l13-1', 'l13', 'relation', [R`Donne l’énergie stockée dans une bobine et ses unités.`, R`Give the energy stored in a coil and its units.`, R`أعط الطاقة المخزونة في وشيعة ووحداتها.`],
      [R`$E_m=\frac12Li^2$ : J, H, A.`, R`$E_m=\frac12Li^2$: J, H, A.`, R`$E_m=\frac12Li^2$: J وH وA.`]),
    Q('r-l13-2', 'l13', 'reasoning', [R`Démontre $E_m=\frac12Li^2$.`, R`Prove $E_m=\frac12Li^2$.`, R`برهن $E_m=\frac12Li^2$.`],
      [R`$p=L\frac{di}{dt}\,i=\frac{d}{dt}\left(\frac12Li^2\right)$ ; l’énergie reçue de $0$ à $I$ vaut $\frac12LI^2$.`, R`$p=L\frac{di}{dt}\,i=\frac{d}{dt}\left(\frac12Li^2\right)$; the energy received from $0$ to $I$ is $\frac12LI^2$.`, R`$p=L\frac{di}{dt}\,i=\frac{d}{dt}\left(\frac12Li^2\right)$؛ الطاقة المكتسبة من $0$ إلى $I$ هي $\frac12LI^2$.`]),
    Q('r-l13-3', 'l13', 'reasoning', [R`$L=0{,}5\,\text{H}$, $I=0{,}24\,\text{A}$ : quelle énergie stockée ?`, R`$L=0.5\,\text{H}$, $I=0.24\,\text{A}$: what stored energy?`, R`$L=0{,}5\,\text{H}$ و$I=0{,}24\,\text{A}$: ما الطاقة المخزونة؟`],
      [R`$\frac12\times0{,}5\times0{,}24^2=14{,}4\,\text{mJ}$.`, R`$\frac12\times0.5\times0.24^2=14.4\,\text{mJ}$.`, R`$\frac12\times0{,}5\times0{,}24^2=14{,}4\,\text{mJ}$.`]),
    Q('r-l14-1', 'l14', 'pattern', [R`Donne la démarche pour trouver $R$, $r$ et $L$ à partir des courbes.`, R`Give the method for finding $R$, $r$ and $L$ from the curves.`, R`أعط منهجية إيجاد $R$ و$r$ و$L$ من المنحنيات.`],
      [R`$R=\frac{u_{R,\infty}}{I_P}$ ; $r=\frac{E}{I_P}-R$ ; lire $\tau$ ; $L=\tau(R+r)$.`, R`$R=\frac{u_{R,\infty}}{I_P}$; $r=\frac{E}{I_P}-R$; read $\tau$; $L=\tau(R+r)$.`, R`$R=\frac{u_{R,\infty}}{I_P}$؛ $r=\frac{E}{I_P}-R$؛ نقرأ $\tau$؛ $L=\tau(R+r)$.`]),
    Q('r-l14-2', 'l14', 'reasoning', [R`Exercice 2 : $E=6\,\text{V}$, $u_{R,\infty}=5{,}4\,\text{V}$, $I_P=60\,\text{mA}$, $\tau=1\,\text{ms}$. Donne $R$, $r$, $L$.`, R`Exercise 2: $E=6\,\text{V}$, $u_{R,\infty}=5.4\,\text{V}$, $I_P=60\,\text{mA}$, $\tau=1\,\text{ms}$. Give $R$, $r$, $L$.`, R`التمرين 2: $E=6\,\text{V}$ و$u_{R,\infty}=5{,}4\,\text{V}$ و$I_P=60\,\text{mA}$ و$\tau=1\,\text{ms}$. أعط $R$ و$r$ و$L$.`],
      [R`$R=90\,\Omega$, $r=10\,\Omega$, $L=0{,}1\,\text{H}$.`, R`$R=90\,\Omega$, $r=10\,\Omega$, $L=0.1\,\text{H}$.`, R`$R=90\,\Omega$ و$r=10\,\Omega$ و$L=0{,}1\,\text{H}$.`]),
    Q('r-l14-3', 'l14', 'condition', [R`Sur la courbe décroissante $u_L$ d’une bobine réelle, quel point donne $\tau$ ?`, R`On the falling $u_L$ curve of a real coil, which point gives $\tau$?`, R`على المنحنى التناقصي $u_L$ لوشيعة حقيقية، أي نقطة تعطي $\tau$؟`],
      [R`$u_L=u_{L,\infty}+0{,}37\,(E-u_{L,\infty})$, pas $0{,}37\,E$.`, R`$u_L=u_{L,\infty}+0.37\,(E-u_{L,\infty})$, not $0.37\,E$.`, R`$u_L=u_{L,\infty}+0{,}37\,(E-u_{L,\infty})$ وليس $0{,}37\,E$.`])
  ];
})(window.SUITES);
