/* Le dipôle RC · integrated challenges, flashcards and active-recall prompts. Pre-authored.
   Challenge 1 follows exercise 1 of the course, challenge 2 exercise 2, challenge 3 exercise 4 (supercapacitor).
   Graph readings are given as measured values (see sourceNotes). */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const N = (s) => L(s, s.replace(/\{,\}/g, '.'), s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });

  S.challenges = [
    /* ───────── Défi 1 · exercice 1 ───────── */
    { id: 'ch1', requires: ['r7', 'r8', 'r9', 'r10', 'r11'],
      title: L('Défi 1 · Charger un condensateur et lire $\\tau$', 'Challenge 1 · Charging a capacitor and reading $\\tau$', 'التحدي 1 · شحن مكثف وقراءة $\\tau$'),
      intro: L(
R`<p>Un générateur idéal de tension $E=5\,\text{V}$, un conducteur ohmique $R=10\,\text{k}\Omega$ et un condensateur initialement déchargé sont montés en série. À $t=0$, on ferme l’interrupteur. L’oscilloscope enregistre $u_C(t)$ : la courbe part de $0$, passe par $3{,}15\,\text{V}$ à $t=10\,\text{ms}$ et se stabilise à $5\,\text{V}$.</p>`,
R`<p>An ideal voltage source $E=5\,\text{V}$, a resistor $R=10\,\text{k}\Omega$ and an initially uncharged capacitor are connected in series. At $t=0$ the switch is closed. The oscilloscope records $u_C(t)$: the curve starts at $0$, passes through $3.15\,\text{V}$ at $t=10\,\text{ms}$ and levels off at $5\,\text{V}$.</p>`,
R`<p>نركب على التوالي مولدا مثاليا للتوتر $E=5\,\text{V}$ وموصلا أوميا $R=10\,\text{k}\Omega$ ومكثفا غير مشحون بدئيا. عند $t=0$ نغلق قاطع التيار. يسجل راسم التذبذب $u_C(t)$: ينطلق المنحنى من $0$ ويمر من $3{,}15\,\text{V}$ عند $t=10\,\text{ms}$ ثم يستقر عند $5\,\text{V}$.</p>`),
      questions: [
        { id: 'ch1-q1', concept: 'r8', difficulty: 2, skill: L('Établir l’équation', 'Setting up the equation', 'إثبات المعادلة'),
          stem: L(R`Quelle équation différentielle vérifie $u_C$ ?`, R`Which differential equation does $u_C$ satisfy?`, R`ما المعادلة التفاضلية التي يحققها $u_C$؟`),
          options: [
            ok(same(R`$u_C+RC\,\dfrac{du_C}{dt}=E$`)),
            no(same(R`$u_C+RC\,\dfrac{du_C}{dt}=0$`), L(R`Le générateur est présent pendant la charge : le second membre vaut $E$.`, R`The generator is present while charging: the right-hand side is $E$.`, R`المولد موجود أثناء الشحن: الطرف الثاني يساوي $E$.`), 'diff-equation'),
            no(same(R`$RC\,u_C+\dfrac{du_C}{dt}=E$`), L(R`$RC$ multiplie la dérivée : il provient de $u_R=Ri=RC\frac{du_C}{dt}$.`, R`$RC$ multiplies the derivative: it comes from $u_R=Ri=RC\frac{du_C}{dt}$.`, R`$RC$ يضرب المشتقة: يأتي من $u_R=Ri=RC\frac{du_C}{dt}$.`), 'diff-equation'),
            no(same(R`$u_C+\dfrac{1}{RC}\,\dfrac{du_C}{dt}=E$`), L(R`Le coefficient a la dimension d’un temps : c’est $RC$, pas son inverse.`, R`The coefficient has the dimension of a time: it is $RC$, not its reciprocal.`, R`المعامل له بعد زمن: إنه $RC$ وليس مقلوبه.`), 'tau-formula')
          ], answer: 0,
          explanation: L(R`$E=u_C+u_R$, $u_R=Ri$ et $i=C\frac{du_C}{dt}$ : $u_C+RC\frac{du_C}{dt}=E$.`, R`$E=u_C+u_R$, $u_R=Ri$ and $i=C\frac{du_C}{dt}$: $u_C+RC\frac{du_C}{dt}=E$.`, R`$E=u_C+u_R$ و$u_R=Ri$ و$i=C\frac{du_C}{dt}$: $u_C+RC\frac{du_C}{dt}=E$.`) },
        { id: 'ch1-q2', concept: 'r10', difficulty: 2, skill: L('Lire $\\tau$', 'Reading $\\tau$', 'قراءة $\\tau$'),
          stem: L(R`Quelle est la constante de temps du circuit ?`, R`What is the time constant of the circuit?`, R`ما ثابتة الزمن للدارة؟`),
          options: [
            ok(same(R`$\tau=10\,\text{ms}$`)),
            no(same(R`$\tau=50\,\text{ms}$`), L(R`$50\,\text{ms}=5\tau$ est la durée du régime transitoire, pas $\tau$.`, R`$50\,\text{ms}=5\tau$ is the length of the transient, not $\tau$.`, R`$50\,\text{ms}=5\tau$ مدة النظام الانتقالي وليست $\tau$.`), 'regime'),
            no(N(R`$\tau=6{,}3\,\text{ms}$`), L(R`$0{,}63$ porte sur la tension ($0{,}63E$), pas sur le temps.`, R`$0.63$ is about the voltage ($0.63E$), not the time.`, R`$0{,}63$ يخص التوتر ($0{,}63E$) وليس الزمن.`), 'tau-reading'),
            no(same(R`$\tau=5\,\text{ms}$`), L(R`À $t=\tau$, $u_C=0{,}63E$, pas $\frac E2$ ; ici $3{,}15\,\text{V}=0{,}63\times5\,\text{V}$ est atteint à $10\,\text{ms}$.`, R`At $t=\tau$, $u_C=0.63E$, not $\frac E2$; here $3.15\,\text{V}=0.63\times5\,\text{V}$ is reached at $10\,\text{ms}$.`, R`عند $t=\tau$ يكون $u_C=0{,}63E$ وليس $\frac E2$؛ هنا $3{,}15\,\text{V}=0{,}63\times5\,\text{V}$ يبلغ عند $10\,\text{ms}$.`), 'tau-reading')
          ], answer: 0,
          explanation: L(R`$0{,}63\,E=0{,}63\times5=3{,}15\,\text{V}$ est atteinte à $10\,\text{ms}$ : $\tau=10\,\text{ms}$.`, R`$0.63\,E=0.63\times5=3.15\,\text{V}$ is reached at $10\,\text{ms}$: $\tau=10\,\text{ms}$.`, R`$0{,}63\,E=0{,}63\times5=3{,}15\,\text{V}$ يبلغ عند $10\,\text{ms}$: $\tau=10\,\text{ms}$.`) },
        { id: 'ch1-q3', concept: 'r9', difficulty: 2, skill: L('Constantes de la solution', 'Constants of the solution', 'ثوابت الحل'),
          stem: L(R`La solution s’écrit $u_C=A\left(1-e^{-\alpha t}\right)$. Quelles sont les valeurs numériques de $A$ et $\alpha$ ?`, R`The solution is $u_C=A\left(1-e^{-\alpha t}\right)$. What are the numerical values of $A$ and $\alpha$?`, R`يكتب الحل على شكل $u_C=A\left(1-e^{-\alpha t}\right)$. ما القيمتان العدديتان لـ $A$ و$\alpha$؟`),
          options: [
            ok(same(R`$A=5\,\text{V}$ ; $\alpha=100\,\text{s}^{-1}$`)),
            no(same(R`$A=5\,\text{V}$ ; $\alpha=10^{-2}\,\text{s}^{-1}$`), L(R`$10^{-2}\,\text{s}$ est $\tau$ ; $\alpha=\frac1\tau$ s’exprime en $\text{s}^{-1}$.`, R`$10^{-2}\,\text{s}$ is $\tau$; $\alpha=\frac1\tau$ is in $\text{s}^{-1}$.`, R`$10^{-2}\,\text{s}$ هي $\tau$؛ و$\alpha=\frac1\tau$ بالوحدة $\text{s}^{-1}$.`), 'tau-formula'),
            no(same(R`$A=-5\,\text{V}$ ; $\alpha=100\,\text{s}^{-1}$`), L(R`Quand $t\to\infty$, $u_C\to A$ ; la tension finale est $+5\,\text{V}$.`, R`As $t\to\infty$, $u_C\to A$; the final voltage is $+5\,\text{V}$.`, R`عندما $t\to\infty$ فإن $u_C\to A$؛ والتوتر النهائي $+5\,\text{V}$.`), 'solution-form'),
            no(N(R`$A=3{,}15\,\text{V}$ ; $\alpha=100\,\text{s}^{-1}$`), L(R`$3{,}15\,\text{V}$ est la valeur à $t=\tau$ ; $A$ est la valeur finale.`, R`$3.15\,\text{V}$ is the value at $t=\tau$; $A$ is the final value.`, R`$3{,}15\,\text{V}$ هي القيمة عند $t=\tau$؛ و$A$ هي القيمة النهائية.`), 'tau-reading')
          ], answer: 0,
          explanation: L(R`$A=E=5\,\text{V}$ (valeur finale) et $\alpha=\frac{1}{RC}=\frac{1}{10^{-2}}=100\,\text{s}^{-1}$.`, R`$A=E=5\,\text{V}$ (final value) and $\alpha=\frac{1}{RC}=\frac{1}{10^{-2}}=100\,\text{s}^{-1}$.`, R`$A=E=5\,\text{V}$ (القيمة النهائية) و$\alpha=\frac{1}{RC}=\frac{1}{10^{-2}}=100\,\text{s}^{-1}$.`) },
        { id: 'ch1-q4', concept: 'r10', difficulty: 2, skill: L('En déduire $C$', 'Deducing $C$', 'استنتاج $C$'),
          stem: L(R`En déduire la capacité $C$.`, R`Deduce the capacitance $C$.`, R`استنتج السعة $C$.`),
          options: [
            ok(same(R`$C=1\,\mu\text{F}$`)),
            no(same(R`$C=1\,\text{F}$`), L(R`$\tau=10\,\text{ms}=10^{-2}\,\text{s}$ et $R=10^4\,\Omega$ : $\frac{10^{-2}}{10^4}=10^{-6}$.`, R`$\tau=10\,\text{ms}=10^{-2}\,\text{s}$ and $R=10^4\,\Omega$: $\frac{10^{-2}}{10^4}=10^{-6}$.`, R`$\tau=10\,\text{ms}=10^{-2}\,\text{s}$ و$R=10^4\,\Omega$: $\frac{10^{-2}}{10^4}=10^{-6}$.`), 'units'),
            no(same(R`$C=100\,\text{F}$`), L(R`$C=\frac\tau R$, pas $R\,\tau$.`, R`$C=\frac\tau R$, not $R\,\tau$.`, R`$C=\frac\tau R$ وليس $R\,\tau$.`), 'tau-formula'),
            no(same(R`$C=1\,\text{nF}$`), L(R`Une puissance de dix a été perdue : $\frac{10^{-2}}{10^{4}}=10^{-6}\,\text{F}$.`, R`A power of ten was lost: $\frac{10^{-2}}{10^{4}}=10^{-6}\,\text{F}$.`, R`ضاعت قوة للعدد عشرة: $\frac{10^{-2}}{10^{4}}=10^{-6}\,\text{F}$.`), 'units')
          ], answer: 0,
          explanation: L(R`$C=\frac\tau R=\frac{10^{-2}}{10^4}=10^{-6}\,\text{F}=1\,\mu\text{F}$.`, R`$C=\frac\tau R=\frac{10^{-2}}{10^4}=10^{-6}\,\text{F}=1\,\mu\text{F}$.`, R`$C=\frac\tau R=\frac{10^{-2}}{10^4}=10^{-6}\,\text{F}=1\,\mu\text{F}$.`) },
        { id: 'ch1-q5', concept: 'r11', difficulty: 2, skill: L('Courant initial', 'Initial current', 'التيار البدئي'),
          stem: L(R`Que vaut l’intensité du courant juste après la fermeture ?`, R`What is the current just after the switch closes?`, R`ما شدة التيار مباشرة بعد الغلق؟`),
          options: [
            ok(N(R`$I_0=0{,}5\,\text{mA}$`)),
            no(same(R`$I_0=0$`), L(R`$u_C$ part de $0$, mais $i$ saute aussitôt à $\frac ER$.`, R`$u_C$ starts at $0$, but $i$ jumps straight to $\frac ER$.`, R`$u_C$ ينطلق من $0$ لكن $i$ تقفز مباشرة إلى $\frac ER$.`), 'continuity'),
            no(N(R`$I_0=0{,}5\,\text{A}$`), L(R`$10\,\text{k}\Omega=10^4\,\Omega$ : $\frac{5}{10^4}=5\times10^{-4}\,\text{A}$.`, R`$10\,\text{k}\Omega=10^4\,\Omega$: $\frac{5}{10^4}=5\times10^{-4}\,\text{A}$.`, R`$10\,\text{k}\Omega=10^4\,\Omega$: $\frac{5}{10^4}=5\times10^{-4}\,\text{A}$.`), 'units'),
            no(N(R`$I_0\approx0{,}32\,\text{mA}$`), L(R`$\frac{3{,}15}{R}$ utilise la tension à $t=\tau$ ; à $t=0$, toute la tension $E$ est aux bornes de $R$.`, R`$\frac{3.15}{R}$ uses the voltage at $t=\tau$; at $t=0$ all of $E$ is across $R$.`, R`$\frac{3{,}15}{R}$ يستعمل التوتر عند $t=\tau$؛ عند $t=0$ يكون كل $E$ بين مربطي $R$.`), 'additivity')
          ], answer: 0,
          explanation: L(R`$u_C(0)=0$, donc $I_0=\frac ER=\frac{5}{10^4}=5\times10^{-4}\,\text{A}=0{,}5\,\text{mA}$.`, R`$u_C(0)=0$, so $I_0=\frac ER=\frac{5}{10^4}=5\times10^{-4}\,\text{A}=0.5\,\text{mA}$.`, R`$u_C(0)=0$، إذن $I_0=\frac ER=\frac{5}{10^4}=5\times10^{-4}\,\text{A}=0{,}5\,\text{mA}$.`) },
        { id: 'ch1-q6', concept: 'r10', difficulty: 3, skill: L('Changer la résistance', 'Changing the resistor', 'تغيير المقاومة'),
          stem: L(R`On remplace $R$ par $R'=20\,\text{k}\Omega$. Au bout de combien de temps environ la charge est-elle terminée ?`, R`$R$ is replaced by $R'=20\,\text{k}\Omega$. Roughly how long until the charge is complete?`, R`نعوض $R$ بـ $R'=20\,\text{k}\Omega$. بعد كم من الزمن تقريبا ينتهي الشحن؟`),
          options: [
            ok(same(R`$\approx100\,\text{ms}$`)),
            no(same(R`$\approx50\,\text{ms}$`), L(R`$50\,\text{ms}=5\tau$ avec l’ancienne résistance ; $\tau$ a doublé.`, R`$50\,\text{ms}=5\tau$ with the old resistor; $\tau$ has doubled.`, R`$50\,\text{ms}=5\tau$ بالمقاومة القديمة؛ لقد تضاعفت $\tau$.`), 'tau-formula'),
            no(same(R`$\approx20\,\text{ms}$`), L(R`$20\,\text{ms}$ est la nouvelle constante $\tau'$ ; il faut $5\tau'$ pour finir.`, R`$20\,\text{ms}$ is the new constant $\tau'$; it takes $5\tau'$ to finish.`, R`$20\,\text{ms}$ هي الثابتة الجديدة $\tau'$؛ يلزم $5\tau'$ للانتهاء.`), 'regime'),
            no(same(R`$\approx25\,\text{ms}$`), L(R`Une résistance plus grande ralentit la charge : la durée augmente, elle ne diminue pas.`, R`A larger resistor slows the charge: the time goes up, not down.`, R`مقاومة أكبر تبطئ الشحن: تزداد المدة ولا تنقص.`), 'physical-meaning')
          ], answer: 0,
          explanation: L(R`$\tau'=R'C=2\times10^4\times10^{-6}=20\,\text{ms}$ ; la charge est pratiquement terminée après $5\tau'=100\,\text{ms}$.`, R`$\tau'=R'C=2\times10^4\times10^{-6}=20\,\text{ms}$; the charge is practically complete after $5\tau'=100\,\text{ms}$.`, R`$\tau'=R'C=2\times10^4\times10^{-6}=20\,\text{ms}$؛ ينتهي الشحن عمليا بعد $5\tau'=100\,\text{ms}$.`) }
      ] },

    /* ───────── Défi 2 · exercice 2 ───────── */
    { id: 'ch2', requires: ['r4', 'r7', 'r10', 'r12', 'r13'],
      title: L('Défi 2 · Charge rapide, décharge lente', 'Challenge 2 · Fast charge, slow discharge', 'التحدي 2 · شحن سريع وتفريغ بطيء'),
      intro: L(
R`<p>Un condensateur de capacité $C$, initialement déchargé, est chargé sous $U=6\,\text{V}$ à travers $R_1=20\,\Omega$ (interrupteur en position 1 à $t=0$). À $t_1=5\,\text{ms}$, on bascule en position 2 : il se décharge dans $R_2$.</p><p>Mesures sur l’oscillogramme : pendant la charge, $u_C=3{,}8\,\text{V}$ à $t=1{,}0\,\text{ms}$ ; la tangente à la courbe de décharge en $t_1$ coupe l’axe des temps à $t=7\,\text{ms}$.</p>`,
R`<p>A capacitor of capacitance $C$, initially uncharged, is charged at $U=6\,\text{V}$ through $R_1=20\,\Omega$ (switch in position 1 at $t=0$). At $t_1=5\,\text{ms}$ the switch moves to position 2: it discharges through $R_2$.</p><p>Measurements on the trace: while charging, $u_C=3.8\,\text{V}$ at $t=1.0\,\text{ms}$; the tangent to the discharge curve at $t_1$ meets the time axis at $t=7\,\text{ms}$.</p>`,
R`<p>مكثف سعته $C$ غير مشحون بدئيا يشحن تحت $U=6\,\text{V}$ عبر $R_1=20\,\Omega$ (قاطع التيار في الموضع 1 عند $t=0$). عند $t_1=5\,\text{ms}$ نؤرجح القاطع إلى الموضع 2: يفرغ المكثف في $R_2$.</p><p>قياسات على الرسم التذبذبي: أثناء الشحن $u_C=3{,}8\,\text{V}$ عند $t=1{,}0\,\text{ms}$؛ والمماس لمنحنى التفريغ عند $t_1$ يقطع محور الأزمنة عند $t=7\,\text{ms}$.</p>`),
      questions: [
        { id: 'ch2-q1', concept: 'r10', difficulty: 2, skill: L('Constante de charge', 'Charging constant', 'ثابتة الشحن'),
          stem: L(R`Que vaut la constante de temps $\tau_1$ de la charge ?`, R`What is the charging time constant $\tau_1$?`, R`ما قيمة ثابتة الزمن $\tau_1$ للشحن؟`),
          options: [
            ok(same(R`$\tau_1=1\,\text{ms}$`)),
            no(same(R`$\tau_1=5\,\text{ms}$`), L(R`$5\,\text{ms}$ est l’instant du basculement ($t_1=5\tau_1$), pas $\tau_1$.`, R`$5\,\text{ms}$ is the switching time ($t_1=5\tau_1$), not $\tau_1$.`, R`$5\,\text{ms}$ هي لحظة التأرجح ($t_1=5\tau_1$) وليست $\tau_1$.`), 'regime'),
            no(same(R`$\tau_1=2\,\text{ms}$`), L(R`$2\,\text{ms}$ se lit sur la <em>décharge</em> (de $5$ à $7\,\text{ms}$).`, R`$2\,\text{ms}$ is read on the <em>discharge</em> (from $5$ to $7\,\text{ms}$).`, R`$2\,\text{ms}$ تقرأ على <em>التفريغ</em> (من $5$ إلى $7\,\text{ms}$).`), 'tau-reading'),
            no(N(R`$\tau_1=0{,}63\,\text{ms}$`), L(R`Le coefficient $0{,}63$ s’applique à la tension, pas au temps.`, R`The $0.63$ factor applies to the voltage, not the time.`, R`المعامل $0{,}63$ يطبق على التوتر وليس على الزمن.`), 'tau-reading')
          ], answer: 0,
          explanation: L(R`$0{,}63\times6\approx3{,}8\,\text{V}$ est atteinte à $1{,}0\,\text{ms}$ : $\tau_1=1\,\text{ms}$.`, R`$0.63\times6\approx3.8\,\text{V}$ is reached at $1.0\,\text{ms}$: $\tau_1=1\,\text{ms}$.`, R`$0{,}63\times6\approx3{,}8\,\text{V}$ يبلغ عند $1{,}0\,\text{ms}$: $\tau_1=1\,\text{ms}$.`) },
        { id: 'ch2-q2', concept: 'r10', difficulty: 2, skill: L('Capacité', 'Capacitance', 'السعة'),
          stem: L(R`En déduire $C$.`, R`Deduce $C$.`, R`استنتج $C$.`),
          options: [
            ok(same(R`$C=50\,\mu\text{F}$`)),
            no(same(R`$C=20\,\text{mF}$`), L(R`$R_1\,\tau_1$ n’est pas une capacité ; $C=\frac{\tau_1}{R_1}$.`, R`$R_1\,\tau_1$ is not a capacitance; $C=\frac{\tau_1}{R_1}$.`, R`$R_1\,\tau_1$ ليست سعة؛ $C=\frac{\tau_1}{R_1}$.`), 'tau-formula'),
            no(same(R`$C=50\,\text{mF}$`), L(R`$1\,\text{ms}=10^{-3}\,\text{s}$ : $\frac{10^{-3}}{20}=5\times10^{-5}\,\text{F}$.`, R`$1\,\text{ms}=10^{-3}\,\text{s}$: $\frac{10^{-3}}{20}=5\times10^{-5}\,\text{F}$.`, R`$1\,\text{ms}=10^{-3}\,\text{s}$: $\frac{10^{-3}}{20}=5\times10^{-5}\,\text{F}$.`), 'units'),
            no(same(R`$C=25\,\mu\text{F}$`), L(R`La charge se fait dans $R_1=20\,\Omega$ ; $25\,\mu\text{F}$ supposerait $R=40\,\Omega$.`, R`The charge goes through $R_1=20\,\Omega$; $25\,\mu\text{F}$ would assume $R=40\,\Omega$.`, R`الشحن يتم عبر $R_1=20\,\Omega$؛ $25\,\mu\text{F}$ تفترض $R=40\,\Omega$.`), 'tau-reading')
          ], answer: 0,
          explanation: L(R`$C=\frac{\tau_1}{R_1}=\frac{10^{-3}}{20}=5\times10^{-5}\,\text{F}=50\,\mu\text{F}$.`, R`$C=\frac{\tau_1}{R_1}=\frac{10^{-3}}{20}=5\times10^{-5}\,\text{F}=50\,\mu\text{F}$.`, R`$C=\frac{\tau_1}{R_1}=\frac{10^{-3}}{20}=5\times10^{-5}\,\text{F}=50\,\mu\text{F}$.`) },
        { id: 'ch2-q3', concept: 'r13', difficulty: 2, skill: L('État au basculement', 'State at the switch-over', 'الحالة عند التأرجح'),
          stem: L(R`Que valent $u_C$ juste avant et juste après $t_1$ ?`, R`What is $u_C$ just before and just after $t_1$?`, R`ما قيمة $u_C$ مباشرة قبل $t_1$ ومباشرة بعدها؟`),
          options: [
            ok(L(R`$\approx6\,\text{V}$ avant et $\approx6\,\text{V}$ après`, R`$\approx6\,\text{V}$ before and $\approx6\,\text{V}$ after`, R`$\approx6\,\text{V}$ قبل و$\approx6\,\text{V}$ بعد`)),
            no(L(R`$6\,\text{V}$ avant et $0$ après`, R`$6\,\text{V}$ before and $0$ after`, R`$6\,\text{V}$ قبل و$0$ بعد`), L(R`$u_C$ ne peut pas sauter : c’est la tension du générateur qui disparaît, pas celle du condensateur.`, R`$u_C$ cannot jump: it is the generator voltage that disappears, not the capacitor’s.`, R`$u_C$ لا يمكنه القفز: توتر المولد هو الذي يختفي وليس توتر المكثف.`), 'continuity'),
            no(L(R`$3{,}8\,\text{V}$ avant et $3{,}8\,\text{V}$ après`, R`$3.8\,\text{V}$ before and $3.8\,\text{V}$ after`, R`$3{,}8\,\text{V}$ قبل و$3{,}8\,\text{V}$ بعد`), L(R`$3{,}8\,\text{V}$ est la valeur à $\tau_1$ ; à $t_1=5\tau_1$, la charge est pratiquement complète.`, R`$3.8\,\text{V}$ is the value at $\tau_1$; at $t_1=5\tau_1$ the charge is practically complete.`, R`$3{,}8\,\text{V}$ هي القيمة عند $\tau_1$؛ عند $t_1=5\tau_1$ يكون الشحن كاملا عمليا.`), 'tau-reading'),
            no(L(R`$6\,\text{V}$ avant et $-6\,\text{V}$ après`, R`$6\,\text{V}$ before and $-6\,\text{V}$ after`, R`$6\,\text{V}$ قبل و$-6\,\text{V}$ بعد`), L(R`C’est $u_{R}$ (et $i$) qui change de signe ; $u_C$ reste positive.`, R`It is $u_{R}$ (and $i$) that changes sign; $u_C$ stays positive.`, R`$u_{R}$ (و$i$) هو الذي يغير إشارته؛ $u_C$ يبقى موجبا.`), 'current-sign')
          ], answer: 0,
          explanation: L(R`$t_1=5\tau_1$ : $u_C=6(1-e^{-5})\approx5{,}96\,\text{V}\approx6\,\text{V}$, et $u_C$ est continue au basculement.`, R`$t_1=5\tau_1$: $u_C=6(1-e^{-5})\approx5.96\,\text{V}\approx6\,\text{V}$, and $u_C$ is continuous at the switch-over.`, R`$t_1=5\tau_1$: $u_C=6(1-e^{-5})\approx5{,}96\,\text{V}\approx6\,\text{V}$، و$u_C$ متصل عند التأرجح.`) },
        { id: 'ch2-q4', concept: 'r12', difficulty: 2, skill: L('Résistance de décharge', 'Discharge resistance', 'مقاومة التفريغ'),
          stem: L(R`Que vaut $R_2$ ?`, R`What is $R_2$?`, R`ما قيمة $R_2$؟`),
          options: [
            ok(same(R`$R_2=40\,\Omega$`)),
            no(same(R`$R_2=140\,\Omega$`), L(R`La tangente coupe l’axe à $7\,\text{ms}$, mais $\tau_2$ se mesure depuis $t_1=5\,\text{ms}$ : $\tau_2=2\,\text{ms}$.`, R`The tangent meets the axis at $7\,\text{ms}$, but $\tau_2$ is measured from $t_1=5\,\text{ms}$: $\tau_2=2\,\text{ms}$.`, R`المماس يقطع المحور عند $7\,\text{ms}$، لكن $\tau_2$ تقاس ابتداء من $t_1=5\,\text{ms}$: $\tau_2=2\,\text{ms}$.`), 'tau-reading'),
            no(same(R`$R_2=20\,\Omega$`), L(R`La décharge est deux fois plus lente que la charge : $R_2\neq R_1$.`, R`The discharge is twice as slow as the charge: $R_2\neq R_1$.`, R`التفريغ أبطأ من الشحن مرتين: $R_2\neq R_1$.`), 'tau-formula'),
            no(same(R`$R_2=10\,\Omega$`), L(R`Une décharge plus lente demande une résistance plus <em>grande</em>.`, R`A slower discharge needs a <em>larger</em> resistor.`, R`التفريغ الأبطأ يتطلب مقاومة <em>أكبر</em>.`), 'physical-meaning')
          ], answer: 0,
          explanation: L(R`$\tau_2=7-5=2\,\text{ms}$, donc $R_2=\frac{\tau_2}{C}=\frac{2\times10^{-3}}{5\times10^{-5}}=40\,\Omega$.`, R`$\tau_2=7-5=2\,\text{ms}$, so $R_2=\frac{\tau_2}{C}=\frac{2\times10^{-3}}{5\times10^{-5}}=40\,\Omega$.`, R`$\tau_2=7-5=2\,\text{ms}$، إذن $R_2=\frac{\tau_2}{C}=\frac{2\times10^{-3}}{5\times10^{-5}}=40\,\Omega$.`) },
        { id: 'ch2-q5', concept: 'r4', difficulty: 3, skill: L('Courant à partir de la tangente', 'Current from the tangent', 'التيار انطلاقا من المماس'),
          stem: L(R`En utilisant la pente de la tangente en $t_1$ et $i=C\frac{du_C}{dt}$, que vaut $i$ juste après $t_1$ ?`, R`Using the slope of the tangent at $t_1$ and $i=C\frac{du_C}{dt}$, what is $i$ just after $t_1$?`, R`باستعمال ميل المماس عند $t_1$ و$i=C\frac{du_C}{dt}$، ما قيمة $i$ مباشرة بعد $t_1$؟`),
          options: [
            ok(same(R`$i=-150\,\text{mA}$`)),
            no(same(R`$i=-150\,\text{A}$`), L(R`$C=50\,\mu\text{F}=5\times10^{-5}\,\text{F}$ : $5\times10^{-5}\times3000=0{,}15\,\text{A}$.`, R`$C=50\,\mu\text{F}=5\times10^{-5}\,\text{F}$: $5\times10^{-5}\times3000=0.15\,\text{A}$.`, R`$C=50\,\mu\text{F}=5\times10^{-5}\,\text{F}$: $5\times10^{-5}\times3000=0{,}15\,\text{A}$.`), 'units'),
            no(same(R`$i=+150\,\text{mA}$`), L(R`La pente est négative ($u_C$ décroît) : $i< 0$.`, R`The slope is negative ($u_C$ decreases): $i< 0$.`, R`الميل سالب ($u_C$ يتناقص): $i< 0$.`), 'derivative-relation'),
            no(same(R`$i=-300\,\text{mA}$`), L(R`La tangente descend de $6\,\text{V}$ en $2\,\text{ms}$ (pente $-3000\,\text{V/s}$), pas en $1\,\text{ms}$.`, R`The tangent drops $6\,\text{V}$ in $2\,\text{ms}$ (slope $-3000\,\text{V/s}$), not in $1\,\text{ms}$.`, R`المماس ينزل بـ $6\,\text{V}$ خلال $2\,\text{ms}$ (ميل $-3000\,\text{V/s}$) وليس خلال $1\,\text{ms}$.`), 'tau-reading')
          ], answer: 0,
          explanation: L(R`Pente : $\frac{0-6}{2\times10^{-3}}=-3000\,\text{V/s}$ ; $i=5\times10^{-5}\times(-3000)=-0{,}15\,\text{A}=-150\,\text{mA}$ (comme $-\frac{U}{R_2}$).`, R`Slope: $\frac{0-6}{2\times10^{-3}}=-3000\,\text{V/s}$; $i=5\times10^{-5}\times(-3000)=-0.15\,\text{A}=-150\,\text{mA}$ (same as $-\frac{U}{R_2}$).`, R`الميل: $\frac{0-6}{2\times10^{-3}}=-3000\,\text{V/s}$؛ $i=5\times10^{-5}\times(-3000)=-0{,}15\,\text{A}=-150\,\text{mA}$ (مثل $-\frac{U}{R_2}$).`) },
        { id: 'ch2-q6', concept: 'r7', difficulty: 3, skill: L('Lire les régimes', 'Reading the regimes', 'قراءة الأنظمة'),
          stem: L(R`Pendant la phase de charge ($0\le t\le5\,\text{ms}$), où se situe le régime transitoire ?`, R`During the charging phase ($0\le t\le5\,\text{ms}$), where is the transient?`, R`خلال مرحلة الشحن ($0\le t\le5\,\text{ms}$)، أين يقع النظام الانتقالي؟`),
          options: [
            ok(L(R`Sur pratiquement toute la phase : à $5\,\text{ms}=5\tau_1$ on atteint juste le régime permanent`, R`Over practically the whole phase: at $5\,\text{ms}=5\tau_1$ the steady state is only just reached`, R`على المرحلة كلها تقريبا: عند $5\,\text{ms}=5\tau_1$ نبلغ بالكاد النظام الدائم`)),
            no(L(R`Seulement entre $0$ et $1\,\text{ms}$`, R`Only between $0$ and $1\,\text{ms}$`, R`فقط بين $0$ و$1\,\text{ms}$`), L(R`À $\tau_1=1\,\text{ms}$, on n’est qu’à $63\,\%$ : la tension évolue encore nettement.`, R`At $\tau_1=1\,\text{ms}$ we are only at $63\,\%$: the voltage is still clearly changing.`, R`عند $\tau_1=1\,\text{ms}$ لا نكون إلا عند $63\,\%$: التوتر ما زال يتغير بوضوح.`), 'regime'),
            no(L('Il n’y en a pas : la tension saute à 6 V', 'There is none: the voltage jumps to 6 V', 'لا يوجد: التوتر يقفز إلى 6 V'), L(R`$u_C$ est continue : elle monte progressivement.`, R`$u_C$ is continuous: it rises gradually.`, R`$u_C$ متصل: يرتفع تدريجيا.`), 'continuity'),
            no(L('Il dure au-delà de $t_1$, la charge n’étant pas finie', 'It lasts beyond $t_1$, the charge not being finished', 'يمتد بعد $t_1$ لأن الشحن لم ينته'), L(R`$t_1=5\tau_1$ : la charge est terminée à $99\,\%$.`, R`$t_1=5\tau_1$: the charge is $99\,\%$ complete.`, R`$t_1=5\tau_1$: الشحن منته بنسبة $99\,\%$.`), 'regime')
          ], answer: 0,
          explanation: L(R`Le régime transitoire dure environ $5\tau_1=5\,\text{ms}$ : il couvre toute la phase de charge, et le basculement a lieu au moment où le régime permanent est atteint.`, R`The transient lasts about $5\tau_1=5\,\text{ms}$: it covers the whole charging phase, and the switch-over happens just as steady state is reached.`, R`يدوم النظام الانتقالي حوالي $5\tau_1=5\,\text{ms}$: يغطي كل مرحلة الشحن، ويحدث التأرجح لحظة بلوغ النظام الدائم.`) }
      ] },

    /* ───────── Défi 3 · exercice 4 ───────── */
    { id: 'ch3', requires: ['r3', 'r4', 'r12', 'r14'],
      title: L('Défi 3 · Le supercondensateur', 'Challenge 3 · The supercapacitor', 'التحدي 3 · المكثف الفائق'),
      intro: L(
R`<p>Un supercondensateur de capacité $C=1800\,\text{F}$, initialement déchargé, est chargé par un générateur de courant d’intensité constante $I=100\,\text{A}$ jusqu’à $U_1=2\,\text{V}$ (instant $t_1$). Il se décharge ensuite dans un conducteur ohmique $R=2\,\Omega$ jusqu’à $U_2=1{,}5\,\text{V}$ (instant $t_2$).</p>`,
R`<p>A supercapacitor of capacitance $C=1800\,\text{F}$, initially uncharged, is charged by a current source of constant current $I=100\,\text{A}$ up to $U_1=2\,\text{V}$ (time $t_1$). It then discharges through a resistor $R=2\,\Omega$ down to $U_2=1.5\,\text{V}$ (time $t_2$).</p>`,
R`<p>مكثف فائق سعته $C=1800\,\text{F}$ غير مشحون بدئيا يشحن بواسطة مولد للتيار شدته ثابتة $I=100\,\text{A}$ حتى $U_1=2\,\text{V}$ (اللحظة $t_1$). ثم يفرغ في موصل أومي $R=2\,\Omega$ حتى $U_2=1{,}5\,\text{V}$ (اللحظة $t_2$).</p>`),
      questions: [
        { id: 'ch3-q1', concept: 'r4', difficulty: 2, skill: L('Charge à courant constant', 'Constant-current charge', 'الشحن بتيار ثابت'),
          stem: L(R`Pendant la charge, comment évolue $u_C(t)$ ?`, R`While charging, how does $u_C(t)$ evolve?`, R`أثناء الشحن، كيف يتطور $u_C(t)$؟`),
          options: [
            ok(N(R`Linéairement : $u_C=\frac IC\,t\approx0{,}056\,t$ (en V, $t$ en s)`)),
            no(L(R`Exponentiellement : $u_C=U_1\left(1-e^{-t/RC}\right)$`, R`Exponentially: $u_C=U_1\left(1-e^{-t/RC}\right)$`, R`أسيا: $u_C=U_1\left(1-e^{-t/RC}\right)$`), L(R`L’exponentielle décrit une charge sous tension constante ; ici, c’est le courant qui est constant.`, R`The exponential describes a charge at constant voltage; here it is the current that is constant.`, R`الدالة الأسية تصف شحنا تحت توتر ثابت؛ هنا التيار هو الثابت.`), 'regime'),
            no(N(R`Linéairement : $u_C=\frac CI\,t=18\,t$`), L(R`$\frac{du}{dt}=\frac iC$ : la pente est $\frac IC$, pas $\frac CI$.`, R`$\frac{du}{dt}=\frac iC$: the slope is $\frac IC$, not $\frac CI$.`, R`$\frac{du}{dt}=\frac iC$: الميل هو $\frac IC$ وليس $\frac CI$.`), 'derivative-relation'),
            no(L(R`Elle reste constante, égale à $U_1$`, R`It stays constant, equal to $U_1$`, R`يبقى ثابتا ويساوي $U_1$`), L(R`Un courant non nul fait varier $u_C$ : $\frac{du_C}{dt}=\frac IC\neq0$.`, R`A non-zero current makes $u_C$ change: $\frac{du_C}{dt}=\frac IC\neq0$.`, R`تيار غير منعدم يغير $u_C$: $\frac{du_C}{dt}=\frac IC\neq0$.`), 'derivative-relation')
          ], answer: 0,
          explanation: L(R`$\frac{du_C}{dt}=\frac IC=\frac{100}{1800}\approx0{,}056\,\text{V/s}$, constant : $u_C$ est une fonction linéaire du temps.`, R`$\frac{du_C}{dt}=\frac IC=\frac{100}{1800}\approx0.056\,\text{V/s}$, constant: $u_C$ is a linear function of time.`, R`$\frac{du_C}{dt}=\frac IC=\frac{100}{1800}\approx0{,}056\,\text{V/s}$ ثابتة: $u_C$ دالة خطية للزمن.`) },
        { id: 'ch3-q2', concept: 'r3', difficulty: 2, skill: L('Charge stockée et durée', 'Stored charge and duration', 'الشحنة المخزونة والمدة'),
          stem: L(R`Quelle charge porte le condensateur à $t_1$, et que vaut $t_1$ ?`, R`What charge does the capacitor carry at $t_1$, and what is $t_1$?`, R`ما الشحنة التي يحملها المكثف عند $t_1$، وما قيمة $t_1$؟`),
          options: [
            ok(same(R`$Q=3600\,\text{C}$ ; $t_1=36\,\text{s}$`)),
            no(same(R`$Q=900\,\text{C}$ ; $t_1=9\,\text{s}$`), L(R`$\frac C{U_1}$ n’est pas une charge ; $Q=CU_1$.`, R`$\frac C{U_1}$ is not a charge; $Q=CU_1$.`, R`$\frac C{U_1}$ ليست شحنة؛ $Q=CU_1$.`), 'capacity-def'),
            no(same(R`$Q=3600\,\text{C}$ ; $t_1=3600\,\text{s}$`), L(R`À courant constant, $t_1=\frac QI$ ; $3600\,\text{s}$ est la constante $RC$ de la décharge.`, R`At constant current, $t_1=\frac QI$; $3600\,\text{s}$ is the discharge constant $RC$.`, R`بتيار ثابت $t_1=\frac QI$؛ $3600\,\text{s}$ هي ثابتة التفريغ $RC$.`), 'tau-formula'),
            no(same(R`$Q=3600\,\text{C}$ ; $t_1=360\,\text{s}$`), L(R`$\frac{3600}{100}=36$ : une erreur de facteur $10$ s’est glissée.`, R`$\frac{3600}{100}=36$: a factor of $10$ slipped in.`, R`$\frac{3600}{100}=36$: تسرب خطأ بعامل $10$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$Q=CU_1=1800\times2=3600\,\text{C}$ et $Q=It_1$, donc $t_1=\frac{3600}{100}=36\,\text{s}$.`, R`$Q=CU_1=1800\times2=3600\,\text{C}$ and $Q=It_1$, so $t_1=\frac{3600}{100}=36\,\text{s}$.`, R`$Q=CU_1=1800\times2=3600\,\text{C}$ و$Q=It_1$، إذن $t_1=\frac{3600}{100}=36\,\text{s}$.`) },
        { id: 'ch3-q3', concept: 'r14', difficulty: 2, skill: L('Énergie stockée', 'Stored energy', 'الطاقة المخزونة'),
          stem: L(R`Quelle énergie est emmagasinée à $t_1$ ?`, R`What energy is stored at $t_1$?`, R`ما الطاقة المخزونة عند $t_1$؟`),
          options: [
            ok(same(R`$E_e=3600\,\text{J}$`)),
            no(same(R`$E_e=7200\,\text{J}$`), L(R`Le facteur $\frac12$ manque : $\frac12CU_1^2$.`, R`The $\frac12$ factor is missing: $\frac12CU_1^2$.`, R`ينقص المعامل $\frac12$: $\frac12CU_1^2$.`), 'energy-formula'),
            no(same(R`$E_e=1800\,\text{J}$`), L(R`$\frac12CU_1$ oublie le carré de la tension.`, R`$\frac12CU_1$ forgets to square the voltage.`, R`$\frac12CU_1$ ينسى تربيع التوتر.`), 'energy-formula'),
            no(same(R`$E_e=200\,\text{J}$`), L(R`$U_1\times I$ est une puissance ($200\,\text{W}$) à un instant, pas une énergie.`, R`$U_1\times I$ is a power ($200\,\text{W}$) at one instant, not an energy.`, R`$U_1\times I$ قدرة ($200\,\text{W}$) في لحظة وليست طاقة.`), 'energy-formula')
          ], answer: 0,
          explanation: L(R`$E_e=\frac12CU_1^2=\frac12\times1800\times4=3600\,\text{J}$.`, R`$E_e=\frac12CU_1^2=\frac12\times1800\times4=3600\,\text{J}$.`, R`$E_e=\frac12CU_1^2=\frac12\times1800\times4=3600\,\text{J}$.`) },
        { id: 'ch3-q4', concept: 'r12', difficulty: 3, skill: L('Durée de la décharge', 'Length of the discharge', 'مدة التفريغ'),
          stem: L(R`Pendant la décharge, $u_C=U_1\,e^{-(t-t_1)/\tau}$ avec $\tau=RC$. Que vaut $t_2$ ?`, R`During the discharge, $u_C=U_1\,e^{-(t-t_1)/\tau}$ with $\tau=RC$. What is $t_2$?`, R`أثناء التفريغ $u_C=U_1\,e^{-(t-t_1)/\tau}$ مع $\tau=RC$. ما قيمة $t_2$؟`),
          options: [
            ok(same(R`$t_2\approx1072\,\text{s}$`)),
            no(same(R`$t_2\approx1036\,\text{s}$`), L(R`C’est la durée de la décharge $t_2-t_1$ ; il faut ajouter $t_1=36\,\text{s}$.`, R`That is the discharge duration $t_2-t_1$; add $t_1=36\,\text{s}$.`, R`هذه مدة التفريغ $t_2-t_1$؛ يجب إضافة $t_1=36\,\text{s}$.`), 'solution-form'),
            no(same(R`$t_2\approx936\,\text{s}$`), L(R`$900\,\text{s}$ suppose une décroissance linéaire ($25\,\%$ de $\tau$) ; elle est exponentielle.`, R`$900\,\text{s}$ assumes a linear decrease ($25\,\%$ of $\tau$); it is exponential.`, R`$900\,\text{s}$ يفترض تناقصا خطيا ($25\,\%$ من $\tau$)؛ لكنه أسي.`), 'exp-log'),
            no(same(R`$t_2\approx-1000\,\text{s}$`), L(R`$\ln\frac{U_2}{U_1}< 0$ : avec $e^{-x}=\frac34$, on a $x=\ln\frac43>0$.`, R`$\ln\frac{U_2}{U_1}< 0$: with $e^{-x}=\frac34$, $x=\ln\frac43>0$.`, R`$\ln\frac{U_2}{U_1}< 0$: مع $e^{-x}=\frac34$ نجد $x=\ln\frac43>0$.`), 'exp-log')
          ], answer: 0,
          explanation: L(R`$\tau=2\times1800=3600\,\text{s}$ ; $e^{-(t_2-t_1)/\tau}=\frac{1{,}5}{2}$ donne $t_2-t_1=3600\ln\frac43\approx1036\,\text{s}$, d’où $t_2\approx36+1036\approx1072\,\text{s}$.`, R`$\tau=2\times1800=3600\,\text{s}$; $e^{-(t_2-t_1)/\tau}=\frac{1.5}{2}$ gives $t_2-t_1=3600\ln\frac43\approx1036\,\text{s}$, hence $t_2\approx36+1036\approx1072\,\text{s}$.`, R`$\tau=2\times1800=3600\,\text{s}$؛ $e^{-(t_2-t_1)/\tau}=\frac{1{,}5}{2}$ تعطي $t_2-t_1=3600\ln\frac43\approx1036\,\text{s}$، ومنه $t_2\approx36+1036\approx1072\,\text{s}$.`) },
        { id: 'ch3-q5', concept: 'r14', difficulty: 3, skill: L('Puissance moyenne dissipée', 'Average power dissipated', 'القدرة المتوسطة المبددة'),
          stem: L(R`L’énergie dissipée par effet Joule entre $t_1$ et $t_2$ vaut $1575\,\text{J}$. Quelle est la puissance moyenne dissipée pendant la décharge ?`, R`The energy dissipated by the Joule effect between $t_1$ and $t_2$ is $1575\,\text{J}$. What is the average power dissipated during the discharge?`, R`الطاقة المبددة بمفعول جول بين $t_1$ و$t_2$ تساوي $1575\,\text{J}$. ما القدرة المتوسطة المبددة أثناء التفريغ؟`),
          options: [
            ok(N(R`$P\approx1{,}52\,\text{W}$`)),
            no(N(R`$P\approx1{,}47\,\text{W}$`), L(R`On a divisé par $t_2$ ; la décharge dure $t_2-t_1\approx1036\,\text{s}$.`, R`This divides by $t_2$; the discharge lasts $t_2-t_1\approx1036\,\text{s}$.`, R`قسمنا على $t_2$؛ التفريغ يدوم $t_2-t_1\approx1036\,\text{s}$.`), 'algebra'),
            no(N(R`$P\approx3{,}48\,\text{W}$`), L(R`$3600\,\text{J}$ est l’énergie initiale ; seule $1575\,\text{J}$ est dissipée jusqu’à $U_2$.`, R`$3600\,\text{J}$ is the initial energy; only $1575\,\text{J}$ is dissipated down to $U_2$.`, R`$3600\,\text{J}$ هي الطاقة البدئية؛ لا يتبدد إلا $1575\,\text{J}$ حتى $U_2$.`), 'energy-formula'),
            no(N(R`$P\approx43{,}8\,\text{W}$`), L(R`$36\,\text{s}$ est la durée de la <em>charge</em>, pas de la décharge.`, R`$36\,\text{s}$ is the length of the <em>charge</em>, not the discharge.`, R`$36\,\text{s}$ مدة <em>الشحن</em> وليست مدة التفريغ.`), 'tau-reading')
          ], answer: 0,
          explanation: L(R`$P_{moy}=\frac{E_J}{t_2-t_1}=\frac{1575}{1036}\approx1{,}52\,\text{W}$.`, R`$P_{avg}=\frac{E_J}{t_2-t_1}=\frac{1575}{1036}\approx1.52\,\text{W}$.`, R`$P_{moy}=\frac{E_J}{t_2-t_1}=\frac{1575}{1036}\approx1{,}52\,\text{W}$.`) },
        { id: 'ch3-q6', concept: 'r12', difficulty: 3, skill: L('Un supercondensateur lent', 'A slow supercapacitor', 'مكثف فائق بطيء'),
          stem: L(R`Pourquoi la décharge de ce supercondensateur est-elle si lente alors que $R$ ne vaut que $2\,\Omega$ ?`, R`Why is this supercapacitor’s discharge so slow when $R$ is only $2\,\Omega$?`, R`لماذا يكون تفريغ هذا المكثف الفائق بطيئا جدا مع أن $R$ لا تساوي إلا $2\,\Omega$؟`),
          options: [
            ok(L(R`Parce que $C$ est énorme : $\tau=RC=3600\,\text{s}$, une heure`, R`Because $C$ is huge: $\tau=RC=3600\,\text{s}$, one hour`, R`لأن $C$ ضخمة: $\tau=RC=3600\,\text{s}$ أي ساعة`)),
            no(L(R`Parce que la tension $U_1$ est faible`, R`Because the voltage $U_1$ is low`, R`لأن التوتر $U_1$ ضعيف`), L(R`La rapidité ne dépend que de $\tau=RC$, pas de la tension de départ.`, R`The speed depends only on $\tau=RC$, not on the starting voltage.`, R`السرعة لا تتعلق إلا بـ $\tau=RC$ وليس بالتوتر البدئي.`), 'physical-meaning'),
            no(L(R`Parce que le courant de décharge est constant`, R`Because the discharge current is constant`, R`لأن تيار التفريغ ثابت`), L(R`Dans $R$, le courant de décharge décroît exponentiellement ; seule la charge était à courant constant.`, R`Through $R$ the discharge current decays exponentially; only the charge was at constant current.`, R`في $R$ يتناقص تيار التفريغ أسيا؛ الشحن وحده كان بتيار ثابت.`), 'regime'),
            no(L(R`Parce qu’une faible résistance ralentit toujours la décharge`, R`Because a small resistance always slows the discharge`, R`لأن المقاومة الضعيفة تبطئ التفريغ دائما`), L(R`C’est l’inverse : à $C$ fixée, une $R$ plus petite accélère la décharge.`, R`It is the opposite: for fixed $C$, a smaller $R$ speeds up the discharge.`, R`العكس هو الصحيح: عند تثبيت $C$ تسرع $R$ الأصغر التفريغ.`), 'tau-formula')
          ], answer: 0,
          explanation: L(R`$\tau=RC=2\times1800=3600\,\text{s}$ : avec une capacité de $1800\,\text{F}$, même une petite résistance donne une constante de temps d’une heure.`, R`$\tau=RC=2\times1800=3600\,\text{s}$: with a capacitance of $1800\,\text{F}$, even a small resistor gives a one-hour time constant.`, R`$\tau=RC=2\times1800=3600\,\text{s}$: بسعة $1800\,\text{F}$ تعطي حتى مقاومة صغيرة ثابتة زمن قدرها ساعة.`) }
      ] }
  ];

  /* ───────── Flashcards (spaced repetition) ───────── */
  const card = (id, concept, kind, front, back) => ({ id, concept, kind, front, back });
  const C = (id, concept, kind, f, b) => card(id, concept, kind, L(f[0], f[1], f[2]), L(b[0], b[1], b[2]));
  S.flashcards = [
    C('f-r1-1', 'r1', 'definition', [R`Condensateur`, R`Capacitor`, R`المكثف`],
      [R`Deux armatures conductrices séparées par un isolant (diélectrique). Symbole : deux traits parallèles.`, R`Two conducting plates separated by an insulator (dielectric). Symbol: two parallel lines.`, R`لبوسان موصلان يفصل بينهما عازل. رمزه: خطان متوازيان.`]),
    C('f-r1-2', 'r1', 'property', [R`Charges des armatures`, R`Charges on the plates`, R`شحنتا اللبوسين`],
      [R`$q_A=-q_B$ à chaque instant : le condensateur reste globalement neutre. On note $q=q_A$.`, R`$q_A=-q_B$ at every instant: the capacitor stays neutral overall. Write $q=q_A$.`, R`$q_A=-q_B$ في كل لحظة: يبقى المكثف متعادلا كهربائيا. نرمز $q=q_A$.`]),
    C('f-r1-3', 'r1', 'mistake', [R`« Les électrons traversent le diélectrique »`, R`“The electrons cross the dielectric”`, R`«الإلكترونات تعبر العازل»`],
      [R`Faux : le diélectrique est isolant. Les électrons passent par le circuit extérieur, d’une armature à l’autre.`, R`False: the dielectric is an insulator. The electrons go through the external circuit, from one plate to the other.`, R`خطأ: العازل لا يوصل. تمر الإلكترونات عبر الدارة الخارجية من لبوس إلى آخر.`]),
    C('f-r2-1', 'r2', 'definition', [R`Intensité et charge`, R`Current and charge`, R`الشدة والشحنة`],
      [R`$i=\frac{dq}{dt}$, où $q$ est la charge de l’armature vers laquelle pointe la flèche de $i$. En régime continu : $q=I\,t$.`, R`$i=\frac{dq}{dt}$, where $q$ is the charge of the plate the arrow of $i$ points to. With a constant current: $q=I\,t$.`, R`$i=\frac{dq}{dt}$ حيث $q$ شحنة اللبوس الذي يشير إليه سهم $i$. بتيار ثابت: $q=I\,t$.`]),
    C('f-r2-2', 'r2', 'property', [R`Signe de $i$`, R`Sign of $i$`, R`إشارة $i$`],
      [R`$i>0$ si $q$ augmente (charge), $i< 0$ si $q$ diminue (décharge), avec la même orientation.`, R`$i>0$ if $q$ increases (charge), $i< 0$ if $q$ decreases (discharge), with the same orientation.`, R`$i>0$ إذا تزايدت $q$ (شحن) و$i< 0$ إذا تناقصت (تفريغ) بنفس التوجيه.`]),
    C('f-r2-3', 'r2', 'pattern', [R`Calculer un courant à partir de $q(t)$`, R`Getting a current from $q(t)$`, R`حساب تيار انطلاقا من $q(t)$`],
      [R`Dériver $q(t)$ : pour $q=Q_0e^{-t/\tau}$, $i=-\frac{Q_0}{\tau}e^{-t/\tau}$.`, R`Differentiate $q(t)$: for $q=Q_0e^{-t/\tau}$, $i=-\frac{Q_0}{\tau}e^{-t/\tau}$.`, R`نشتق $q(t)$: من أجل $q=Q_0e^{-t/\tau}$ نجد $i=-\frac{Q_0}{\tau}e^{-t/\tau}$.`]),
    C('f-r3-1', 'r3', 'definition', [R`Capacité $C$`, R`Capacitance $C$`, R`السعة $C$`],
      [R`$q=C\,u$ ; $C$ en farads ($\text{F}=\text{C}\cdot\text{V}^{-1}$). Sous-multiples usuels : $\mu$F, nF, pF.`, R`$q=C\,u$; $C$ in farads ($\text{F}=\text{C}\cdot\text{V}^{-1}$). Usual sub-units: $\mu$F, nF, pF.`, R`$q=C\,u$؛ $C$ بالفاراد ($\text{F}=\text{C}\cdot\text{V}^{-1}$). الأجزاء المعتادة: $\mu$F وnF وpF.`]),
    C('f-r3-2', 'r3', 'property', [R`Capacité d’un condensateur plan`, R`Capacitance of a parallel-plate capacitor`, R`سعة مكثف مستو`],
      [R`$C=\varepsilon\frac Se$ : proportionnelle à la surface $S$, inversement proportionnelle à l’épaisseur $e$ ; ne dépend ni de $u$ ni de $q$.`, R`$C=\varepsilon\frac Se$: proportional to the area $S$, inversely proportional to the thickness $e$; independent of $u$ and $q$.`, R`$C=\varepsilon\frac Se$: تتناسب مع المساحة $S$ وعكسيا مع السمك $e$؛ ولا تتعلق بـ $u$ ولا بـ $q$.`]),
    C('f-r3-3', 'r3', 'mistake', [R`« Doubler $u$ double $C$ »`, R`“Doubling $u$ doubles $C$”`, R`«مضاعفة $u$ تضاعف $C$»`],
      [R`Faux : c’est $q$ qui double ; $C$ est une caractéristique du condensateur.`, R`False: it is $q$ that doubles; $C$ is a property of the capacitor.`, R`خطأ: $q$ هي التي تتضاعف؛ $C$ مميزة للمكثف.`]),
    C('f-r4-1', 'r4', 'theorem', [R`Relation courant–tension`, R`Current–voltage relation`, R`العلاقة بين التيار والتوتر`],
      [R`$i=C\frac{du_c}{dt}$ (convention récepteur), conséquence de $i=\frac{dq}{dt}$ et $q=Cu_c$.`, R`$i=C\frac{du_c}{dt}$ (receiver convention), from $i=\frac{dq}{dt}$ and $q=Cu_c$.`, R`$i=C\frac{du_c}{dt}$ (اصطلاح مستقبل)، نتيجة $i=\frac{dq}{dt}$ و$q=Cu_c$.`]),
    C('f-r4-2', 'r4', 'property', [R`Tension constante`, R`Constant voltage`, R`توتر ثابت`],
      [R`Si $u_c$ est constante, $i=0$ : en régime permanent, un condensateur se comporte comme un interrupteur ouvert.`, R`If $u_c$ is constant, $i=0$: in steady state a capacitor acts like an open switch.`, R`إذا كان $u_c$ ثابتا فإن $i=0$: في النظام الدائم يتصرف المكثف كقاطع تيار مفتوح.`]),
    C('f-r4-3', 'r4', 'pattern', [R`Courant à partir d’une pente`, R`Current from a slope`, R`التيار انطلاقا من ميل`],
      [R`Lire la pente $\frac{\Delta u}{\Delta t}$ de $u_c(t)$ (ou de la tangente), puis $i=C\times$ pente.`, R`Read the slope $\frac{\Delta u}{\Delta t}$ of $u_c(t)$ (or of the tangent), then $i=C\times$ slope.`, R`نقرأ الميل $\frac{\Delta u}{\Delta t}$ لـ $u_c(t)$ (أو للمماس) ثم $i=C\times$ الميل.`]),
    C('f-r5-1', 'r5', 'theorem', [R`Condensateurs en série`, R`Capacitors in series`, R`المكثفات على التوالي`],
      [R`$\frac1{C_{eq}}=\sum\frac1{C_i}$ ; même charge $q$ pour tous ; tensions qui s’ajoutent.`, R`$\frac1{C_{eq}}=\sum\frac1{C_i}$; same charge $q$ for all; voltages add up.`, R`$\frac1{C_{eq}}=\sum\frac1{C_i}$؛ نفس الشحنة $q$ للجميع؛ والتوترات تتجمع.`]),
    C('f-r5-2', 'r5', 'property', [R`Deux condensateurs en série`, R`Two capacitors in series`, R`مكثفان على التوالي`],
      [R`$C_{eq}=\frac{C_1C_2}{C_1+C_2}$, plus petite que $C_1$ et que $C_2$. $n$ identiques : $\frac Cn$.`, R`$C_{eq}=\frac{C_1C_2}{C_1+C_2}$, smaller than both $C_1$ and $C_2$. $n$ identical: $\frac Cn$.`, R`$C_{eq}=\frac{C_1C_2}{C_1+C_2}$ أصغر من $C_1$ ومن $C_2$. $n$ متماثلة: $\frac Cn$.`]),
    C('f-r5-3', 'r5', 'pattern', [R`Tension de chaque condensateur en série`, R`Voltage of each capacitor in series`, R`توتر كل مكثف على التوالي`],
      [R`Calculer $q=C_{eq}U$, puis $U_k=\frac{q}{C_k}$ : le plus petit $C$ prend la plus grande tension.`, R`Compute $q=C_{eq}U$, then $U_k=\frac{q}{C_k}$: the smallest $C$ gets the largest voltage.`, R`نحسب $q=C_{eq}U$ ثم $U_k=\frac{q}{C_k}$: أصغر $C$ يأخذ أكبر توتر.`]),
    C('f-r6-1', 'r6', 'theorem', [R`Condensateurs en parallèle`, R`Capacitors in parallel`, R`المكثفات على التوازي`],
      [R`$C_{eq}=\sum C_i$ ; même tension $U$ ; charges $q_k=C_kU$ qui s’ajoutent.`, R`$C_{eq}=\sum C_i$; same voltage $U$; charges $q_k=C_kU$ add up.`, R`$C_{eq}=\sum C_i$؛ نفس التوتر $U$؛ والشحنات $q_k=C_kU$ تتجمع.`]),
    C('f-r6-2', 'r6', 'property', [R`Intérêt du montage parallèle`, R`Why use a parallel connection`, R`فائدة التركيب على التوازي`],
      [R`Obtenir une capacité plus grande que chacune (comme si les surfaces s’ajoutaient).`, R`To get a capacitance larger than each one (as if the areas were added).`, R`الحصول على سعة أكبر من كل واحدة (كأن المساحات تتجمع).`]),
    C('f-r6-3', 'r6', 'mistake', [R`Confondre série et parallèle`, R`Mixing up series and parallel`, R`الخلط بين التوالي والتوازي`],
      [R`Pour les condensateurs, c’est l’inverse des résistances : parallèle → somme, série → somme des inverses.`, R`For capacitors it is the opposite of resistors: parallel → sum, series → sum of reciprocals.`, R`بالنسبة للمكثفات العكس مقارنة بالمقاومات: التوازي ← مجموع، التوالي ← مجموع المقلوبات.`]),
    C('f-r7-1', 'r7', 'definition', [R`Dipôle RC`, R`RC dipole`, R`ثنائي القطب RC`],
      [R`Conducteur ohmique $R$ et condensateur $C$ montés en série.`, R`A resistor $R$ and a capacitor $C$ in series.`, R`موصل أومي $R$ ومكثف $C$ مركبان على التوالي.`]),
    C('f-r7-2', 'r7', 'definition', [R`Échelon de tension`, R`Voltage step`, R`رتبة التوتر`],
      [R`Montant : $u$ passe instantanément de $0$ à $E$ constante. Descendant : de $E$ à $0$.`, R`Rising: $u$ jumps instantly from $0$ to a constant $E$. Falling: from $E$ to $0$.`, R`صاعدة: ينتقل $u$ لحظيا من $0$ إلى $E$ ثابتة. نازلة: من $E$ إلى $0$.`]),
    C('f-r7-3', 'r7', 'property', [R`Les deux régimes de la charge`, R`The two regimes of charging`, R`نظاما الشحن`],
      [R`Transitoire : $u_c$ croît, $i$ décroît. Permanent : $u_c=E$, $i=0$, $u_R=0$.`, R`Transient: $u_c$ rises, $i$ falls. Steady: $u_c=E$, $i=0$, $u_R=0$.`, R`انتقالي: يتزايد $u_c$ وتتناقص $i$. دائم: $u_c=E$ و$i=0$ و$u_R=0$.`]),
    C('f-r8-1', 'r8', 'theorem', [R`Équation de la charge`, R`Charging equation`, R`معادلة الشحن`],
      [R`$u_c+RC\frac{du_c}{dt}=E$, obtenue par $E=u_c+Ri$ et $i=C\frac{du_c}{dt}$.`, R`$u_c+RC\frac{du_c}{dt}=E$, from $E=u_c+Ri$ and $i=C\frac{du_c}{dt}$.`, R`$u_c+RC\frac{du_c}{dt}=E$، من $E=u_c+Ri$ و$i=C\frac{du_c}{dt}$.`]),
    C('f-r8-2', 'r8', 'property', [R`Dimension de $\tau=RC$`, R`Dimension of $\tau=RC$`, R`بعد $\tau=RC$`],
      [R`Un temps : $\Omega\cdot\text{F}=\frac{\text{V}}{\text{A}}\cdot\frac{\text{C}}{\text{V}}=\frac{\text{C}}{\text{A}}=\text{s}$.`, R`A time: $\Omega\cdot\text{F}=\frac{\text{V}}{\text{A}}\cdot\frac{\text{C}}{\text{V}}=\frac{\text{C}}{\text{A}}=\text{s}$.`, R`زمن: $\Omega\cdot\text{F}=\frac{\text{V}}{\text{A}}\cdot\frac{\text{C}}{\text{V}}=\frac{\text{C}}{\text{A}}=\text{s}$.`]),
    C('f-r8-3', 'r8', 'pattern', [R`Équation pour $q$ ou pour $u_R$`, R`Equation for $q$ or for $u_R$`, R`المعادلة بدلالة $q$ أو $u_R$`],
      [R`$q+RC\frac{dq}{dt}=CE$ ; $u_R+RC\frac{du_R}{dt}=0$ (dériver $E=u_c+u_R$).`, R`$q+RC\frac{dq}{dt}=CE$; $u_R+RC\frac{du_R}{dt}=0$ (differentiate $E=u_c+u_R$).`, R`$q+RC\frac{dq}{dt}=CE$؛ $u_R+RC\frac{du_R}{dt}=0$ (نشتق $E=u_c+u_R$).`]),
    C('f-r9-1', 'r9', 'theorem', [R`Solution de la charge`, R`Charging solution`, R`حل الشحن`],
      [R`$u_c(t)=E\left(1-e^{-t/\tau}\right)$, $q(t)=CE\left(1-e^{-t/\tau}\right)$, avec $u_c(0)=0$.`, R`$u_c(t)=E\left(1-e^{-t/\tau}\right)$, $q(t)=CE\left(1-e^{-t/\tau}\right)$, with $u_c(0)=0$.`, R`$u_c(t)=E\left(1-e^{-t/\tau}\right)$ و$q(t)=CE\left(1-e^{-t/\tau}\right)$ مع $u_c(0)=0$.`]),
    C('f-r9-2', 'r9', 'pattern', [R`Trouver $A$, $\lambda$, $B$ dans $Ae^{-\lambda t}+B$`, R`Finding $A$, $\lambda$, $B$ in $Ae^{-\lambda t}+B$`, R`إيجاد $A$ و$\lambda$ و$B$ في $Ae^{-\lambda t}+B$`],
      [R`Remplacer dans l’équation : $\lambda=\frac1\tau$, $B=E$ ; puis condition initiale : $A=-E$.`, R`Substitute into the equation: $\lambda=\frac1\tau$, $B=E$; then the initial condition: $A=-E$.`, R`نعوض في المعادلة: $\lambda=\frac1\tau$ و$B=E$؛ ثم الشرط البدئي: $A=-E$.`]),
    C('f-r9-3', 'r9', 'mistake', [R`Écrire $e^{-\tau t}$`, R`Writing $e^{-\tau t}$`, R`كتابة $e^{-\tau t}$`],
      [R`Faux : l’exposant doit être sans unité, c’est $-\frac t\tau$.`, R`Wrong: the exponent must have no unit; it is $-\frac t\tau$.`, R`خطأ: يجب أن يكون الأس بدون وحدة، إنه $-\frac t\tau$.`]),
    C('f-r10-1', 'r10', 'property', [R`Valeur à $t=\tau$ (charge)`, R`Value at $t=\tau$ (charging)`, R`القيمة عند $t=\tau$ (شحن)`],
      [R`$u_c(\tau)=E(1-e^{-1})\approx0{,}63\,E$.`, R`$u_c(\tau)=E(1-e^{-1})\approx0.63\,E$.`, R`$u_c(\tau)=E(1-e^{-1})\approx0{,}63\,E$.`]),
    C('f-r10-2', 'r10', 'pattern', [R`Deux méthodes pour lire $\tau$`, R`Two ways to read $\tau$`, R`طريقتان لقراءة $\tau$`],
      [R`Abscisse du point d’ordonnée $0{,}63E$ ; ou intersection de la tangente à l’origine avec l’asymptote $u=E$.`, R`Time at which $u=0.63E$; or where the tangent at the origin meets the asymptote $u=E$.`, R`أفصول النقطة ذات الأرتوب $0{,}63E$؛ أو تقاطع المماس عند الأصل مع المقارب $u=E$.`]),
    C('f-r10-3', 'r10', 'condition', [R`Fin du régime transitoire`, R`End of the transient`, R`نهاية النظام الانتقالي`],
      [R`Après environ $5\tau$ : $u_c\approx0{,}99\,E$. Plus $\tau$ est grand ($R$ ou $C$ grands), plus la charge est lente.`, R`After about $5\tau$: $u_c\approx0.99\,E$. The larger $\tau$ (large $R$ or $C$), the slower the charge.`, R`بعد حوالي $5\tau$: $u_c\approx0{,}99\,E$. كلما كبرت $\tau$ ($R$ أو $C$ كبيرة) كان الشحن أبطأ.`]),
    C('f-r11-1', 'r11', 'theorem', [R`Courant de charge`, R`Charging current`, R`تيار الشحن`],
      [R`$i(t)=\frac ER\,e^{-t/\tau}=I_0e^{-t/\tau}$, avec $I_0=\frac ER$ maximal à $t=0$.`, R`$i(t)=\frac ER\,e^{-t/\tau}=I_0e^{-t/\tau}$, with $I_0=\frac ER$ largest at $t=0$.`, R`$i(t)=\frac ER\,e^{-t/\tau}=I_0e^{-t/\tau}$ مع $I_0=\frac ER$ قصوية عند $t=0$.`]),
    C('f-r11-2', 'r11', 'property', [R`Courant à $t=\tau$`, R`Current at $t=\tau$`, R`التيار عند $t=\tau$`],
      [R`$i(\tau)=I_0e^{-1}\approx0{,}37\,I_0$ ; la tangente à l’origine coupe l’axe des temps en $\tau$.`, R`$i(\tau)=I_0e^{-1}\approx0.37\,I_0$; the tangent at the origin meets the time axis at $\tau$.`, R`$i(\tau)=I_0e^{-1}\approx0{,}37\,I_0$؛ والمماس عند الأصل يقطع محور الأزمنة في $\tau$.`]),
    C('f-r11-3', 'r11', 'mistake', [R`« $i=0$ à la fermeture, car le condensateur est vide »`, R`“$i=0$ when the switch closes, since the capacitor is empty”`, R`«$i=0$ عند الغلق لأن المكثف فارغ»`],
      [R`Faux : c’est $u_c$ qui vaut $0$ ; toute la tension est sur $R$, donc $i=\frac ER$ (maximal).`, R`False: it is $u_c$ that is $0$; the whole voltage is across $R$, so $i=\frac ER$ (largest).`, R`خطأ: $u_c$ هو الذي يساوي $0$؛ كل التوتر على $R$، إذن $i=\frac ER$ (قصوية).`]),
    C('f-r12-1', 'r12', 'theorem', [R`Décharge`, R`Discharge`, R`التفريغ`],
      [R`$u_c+RC\frac{du_c}{dt}=0$ ; $u_c=Ee^{-t/\tau}$ ; $i=-\frac ERe^{-t/\tau}$.`, R`$u_c+RC\frac{du_c}{dt}=0$; $u_c=Ee^{-t/\tau}$; $i=-\frac ERe^{-t/\tau}$.`, R`$u_c+RC\frac{du_c}{dt}=0$؛ $u_c=Ee^{-t/\tau}$؛ $i=-\frac ERe^{-t/\tau}$.`]),
    C('f-r12-2', 'r12', 'property', [R`Valeur à $t=\tau$ (décharge)`, R`Value at $t=\tau$ (discharge)`, R`القيمة عند $t=\tau$ (تفريغ)`],
      [R`$u_c(\tau)=Ee^{-1}\approx0{,}37\,E$ ; la tangente à l’origine coupe l’axe des temps en $t=\tau$.`, R`$u_c(\tau)=Ee^{-1}\approx0.37\,E$; the tangent at the origin meets the time axis at $t=\tau$.`, R`$u_c(\tau)=Ee^{-1}\approx0{,}37\,E$؛ والمماس عند الأصل يقطع محور الأزمنة في $t=\tau$.`]),
    C('f-r12-3', 'r12', 'pattern', [R`Instant où $u_c$ atteint $U$ (décharge)`, R`When $u_c$ reaches $U$ (discharge)`, R`لحظة بلوغ $u_c$ القيمة $U$ (تفريغ)`],
      [R`$Ee^{-t/\tau}=U\iff t=\tau\ln\frac EU$.`, R`$Ee^{-t/\tau}=U\iff t=\tau\ln\frac EU$.`, R`$Ee^{-t/\tau}=U\iff t=\tau\ln\frac EU$.`]),
    C('f-r13-1', 'r13', 'property', [R`Continuité`, R`Continuity`, R`الاتصال`],
      [R`$u_c$ (donc $q$ et $E_e$) est toujours continue ; $i$ et $u_R$ peuvent être discontinues.`, R`$u_c$ (so $q$ and $E_e$) is always continuous; $i$ and $u_R$ can be discontinuous.`, R`$u_c$ (إذن $q$ و$E_e$) متصل دائما؛ و$i$ و$u_R$ يمكن أن يكونا منقطعين.`]),
    C('f-r13-2', 'r13', 'condition', [R`Charge et décharge complètes en créneaux`, R`Full charge and discharge with a square wave`, R`شحن وتفريغ كاملان بإشارة مربعة`],
      [R`Il faut $\frac T2\ge5\tau$, soit $f\le\frac{1}{10\tau}$.`, R`You need $\frac T2\ge5\tau$, i.e. $f\le\frac{1}{10\tau}$.`, R`يلزم $\frac T2\ge5\tau$ أي $f\le\frac{1}{10\tau}$.`]),
    C('f-r13-3', 'r13', 'mistake', [R`« $i$ est continue car $u_c$ l’est »`, R`“$i$ is continuous because $u_c$ is”`, R`«$i$ متصلة لأن $u_c$ متصل»`],
      [R`Faux : $i=C\frac{du_c}{dt}$ dépend de la <em>pente</em>, qui peut changer brutalement.`, R`False: $i=C\frac{du_c}{dt}$ depends on the <em>slope</em>, which can change abruptly.`, R`خطأ: $i=C\frac{du_c}{dt}$ تتعلق <em>بالميل</em> الذي يمكن أن يتغير فجأة.`]),
    C('f-r14-1', 'r14', 'theorem', [R`Énergie emmagasinée`, R`Stored energy`, R`الطاقة المخزونة`],
      [R`$E_e=\frac12Cu_c^2=\frac{q^2}{2C}$ (en J).`, R`$E_e=\frac12Cu_c^2=\frac{q^2}{2C}$ (in J).`, R`$E_e=\frac12Cu_c^2=\frac{q^2}{2C}$ (بالجول).`]),
    C('f-r14-2', 'r14', 'property', [R`Énergie dissipée par effet Joule`, R`Energy dissipated by the Joule effect`, R`الطاقة المبددة بمفعول جول`],
      [R`Entre $U_1$ et $U_2$ : $E_J=\frac12C\left(U_1^2-U_2^2\right)$ ; puissance moyenne $\frac{E_J}{\Delta t}$.`, R`Between $U_1$ and $U_2$: $E_J=\frac12C\left(U_1^2-U_2^2\right)$; average power $\frac{E_J}{\Delta t}$.`, R`بين $U_1$ و$U_2$: $E_J=\frac12C\left(U_1^2-U_2^2\right)$؛ والقدرة المتوسطة $\frac{E_J}{\Delta t}$.`]),
    C('f-r14-3', 'r14', 'mistake', [R`« $E_J=\frac12C(U_1-U_2)^2$ »`, R`“$E_J=\frac12C(U_1-U_2)^2$”`, R`«$E_J=\frac12C(U_1-U_2)^2$»`],
      [R`Faux : on soustrait les énergies, $\frac12CU_1^2-\frac12CU_2^2$, pas les tensions.`, R`False: subtract the energies, $\frac12CU_1^2-\frac12CU_2^2$, not the voltages.`, R`خطأ: نطرح الطاقات $\frac12CU_1^2-\frac12CU_2^2$ وليس التوترات.`])
  ];

  /* ───────── Active recall (answer from memory, then compare) ───────── */
  const rec = (id, concept, kind, q, a) => ({ id, concept, kind, q, a });
  const Q = (id, concept, kind, q, a) => rec(id, concept, kind, L(q[0], q[1], q[2]), L(a[0], a[1], a[2]));
  S.recall = [
    Q('r-r1-1', 'r1', 'definition', [R`Décris un condensateur en une phrase et dessine son symbole.`, R`Describe a capacitor in one sentence and draw its symbol.`, R`صف المكثف في جملة وارسم رمزه.`],
      [R`Deux armatures conductrices séparées par un isolant ; symbole : deux traits parallèles.`, R`Two conducting plates separated by an insulator; symbol: two parallel lines.`, R`لبوسان موصلان يفصل بينهما عازل؛ رمزه خطان متوازيان.`]),
    Q('r-r1-2', 'r1', 'reasoning', [R`Pendant la charge, quel chemin suivent les électrons ?`, R`While charging, which path do the electrons take?`, R`أثناء الشحن، ما المسار الذي تسلكه الإلكترونات؟`],
      [R`Ils quittent une armature et rejoignent l’autre par le circuit extérieur (via le générateur), jamais à travers le diélectrique.`, R`They leave one plate and reach the other through the external circuit (via the generator), never through the dielectric.`, R`تغادر لبوسا وتصل إلى الآخر عبر الدارة الخارجية (عبر المولد)، ولا تعبر العازل أبدا.`]),
    Q('r-r1-3', 'r1', 'relation', [R`Quelle relation lie $q_A$ et $q_B$ ?`, R`What relation links $q_A$ and $q_B$?`, R`ما العلاقة بين $q_A$ و$q_B$؟`],
      [R`$q_A=-q_B$ : le condensateur est globalement neutre.`, R`$q_A=-q_B$: the capacitor is neutral overall.`, R`$q_A=-q_B$: المكثف متعادل كهربائيا.`]),
    Q('r-r2-1', 'r2', 'relation', [R`Écris la relation entre $i$ et $q$.`, R`Write the relation between $i$ and $q$.`, R`اكتب العلاقة بين $i$ و$q$.`],
      [R`$i=\frac{dq}{dt}$ ($q$ : charge de l’armature vers laquelle pointe la flèche de $i$).`, R`$i=\frac{dq}{dt}$ ($q$: charge of the plate the arrow of $i$ points to).`, R`$i=\frac{dq}{dt}$ ($q$: شحنة اللبوس الذي يشير إليه سهم $i$).`]),
    Q('r-r2-2', 'r2', 'reasoning', [R`Un courant constant de $2\,\text{mA}$ charge un condensateur pendant $3\,\text{s}$. Quelle charge reçoit-il ?`, R`A constant $2\,\text{mA}$ current charges a capacitor for $3\,\text{s}$. What charge does it receive?`, R`تيار ثابت شدته $2\,\text{mA}$ يشحن مكثفا خلال $3\,\text{s}$. ما الشحنة التي يتلقاها؟`],
      [R`$q=It=2\times10^{-3}\times3=6\,\text{mC}$.`, R`$q=It=2\times10^{-3}\times3=6\,\text{mC}$.`, R`$q=It=2\times10^{-3}\times3=6\,\text{mC}$.`]),
    Q('r-r2-3', 'r2', 'reasoning', [R`Pourquoi $i$ est-il négatif pendant une décharge ?`, R`Why is $i$ negative during a discharge?`, R`لماذا تكون $i$ سالبة أثناء التفريغ؟`],
      [R`Avec la même orientation, $q$ diminue, donc $i=\frac{dq}{dt}< 0$.`, R`With the same orientation, $q$ decreases, so $i=\frac{dq}{dt}< 0$.`, R`بنفس التوجيه تتناقص $q$، إذن $i=\frac{dq}{dt}< 0$.`]),
    Q('r-r3-1', 'r3', 'definition', [R`Définis la capacité et donne son unité.`, R`Define capacitance and give its unit.`, R`عرف السعة وأعط وحدتها.`],
      [R`$C=\frac qu$, en farads (F).`, R`$C=\frac qu$, in farads (F).`, R`$C=\frac qu$ بالفاراد (F).`]),
    Q('r-r3-2', 'r3', 'reasoning', [R`Quelle charge porte $C=4{,}7\,\mu\text{F}$ sous $10\,\text{V}$ ?`, R`What charge does $C=4.7\,\mu\text{F}$ carry at $10\,\text{V}$?`, R`ما الشحنة التي يحملها $C=4{,}7\,\mu\text{F}$ تحت $10\,\text{V}$؟`],
      [R`$q=Cu=4{,}7\times10^{-6}\times10=47\,\mu\text{C}$.`, R`$q=Cu=4.7\times10^{-6}\times10=47\,\mu\text{C}$.`, R`$q=Cu=4{,}7\times10^{-6}\times10=47\,\mu\text{C}$.`]),
    Q('r-r3-3', 'r3', 'condition', [R`De quoi dépend la capacité d’un condensateur plan ?`, R`What does the capacitance of a parallel-plate capacitor depend on?`, R`بماذا تتعلق سعة مكثف مستو؟`],
      [R`De la surface $S$ (proportionnelle), de l’épaisseur $e$ (inversement) et de l’isolant ($\varepsilon$) ; pas de $u$ ni de $q$.`, R`On the area $S$ (proportional), the thickness $e$ (inversely) and the insulator ($\varepsilon$); not on $u$ or $q$.`, R`بالمساحة $S$ (تناسب) والسمك $e$ (تناسب عكسي) والعازل ($\varepsilon$)؛ وليس بـ $u$ ولا $q$.`]),
    Q('r-r4-1', 'r4', 'relation', [R`Établis $i=C\frac{du_c}{dt}$ en une ligne.`, R`Derive $i=C\frac{du_c}{dt}$ in one line.`, R`أثبت $i=C\frac{du_c}{dt}$ في سطر واحد.`],
      [R`$i=\frac{dq}{dt}$ et $q=Cu_c$ avec $C$ constante : $i=C\frac{du_c}{dt}$.`, R`$i=\frac{dq}{dt}$ and $q=Cu_c$ with $C$ constant: $i=C\frac{du_c}{dt}$.`, R`$i=\frac{dq}{dt}$ و$q=Cu_c$ مع $C$ ثابتة: $i=C\frac{du_c}{dt}$.`]),
    Q('r-r4-2', 'r4', 'reasoning', [R`$u_c$ croît de $3\,\text{V}$ en $1\,\text{ms}$, linéairement, avec $C=2\,\mu\text{F}$. Que vaut $i$ ?`, R`$u_c$ rises linearly by $3\,\text{V}$ in $1\,\text{ms}$, with $C=2\,\mu\text{F}$. What is $i$?`, R`يتزايد $u_c$ خطيا بـ $3\,\text{V}$ خلال $1\,\text{ms}$، مع $C=2\,\mu\text{F}$. ما قيمة $i$؟`],
      [R`$i=C\frac{\Delta u}{\Delta t}=2\times10^{-6}\times3000=6\,\text{mA}$.`, R`$i=C\frac{\Delta u}{\Delta t}=2\times10^{-6}\times3000=6\,\text{mA}$.`, R`$i=C\frac{\Delta u}{\Delta t}=2\times10^{-6}\times3000=6\,\text{mA}$.`]),
    Q('r-r4-3', 'r4', 'reasoning', [R`Pourquoi $u_c$ ne peut-elle pas sauter instantanément ?`, R`Why can $u_c$ not jump instantly?`, R`لماذا لا يمكن لـ $u_c$ أن يقفز لحظيا؟`],
      [R`Un saut donnerait $\frac{du_c}{dt}$ infini, donc un courant infini (et une puissance infinie) : impossible.`, R`A jump would give an infinite $\frac{du_c}{dt}$, so an infinite current (and power): impossible.`, R`القفزة تعطي $\frac{du_c}{dt}$ لانهائيا، إذن تيارا لانهائيا (وقدرة لانهائية): مستحيل.`]),
    Q('r-r5-1', 'r5', 'relation', [R`Donne la capacité équivalente de condensateurs en série.`, R`Give the equivalent capacitance of capacitors in series.`, R`أعط السعة المكافئة لمكثفات على التوالي.`],
      [R`$\frac1{C_{eq}}=\sum\frac1{C_i}$.`, R`$\frac1{C_{eq}}=\sum\frac1{C_i}$.`, R`$\frac1{C_{eq}}=\sum\frac1{C_i}$.`]),
    Q('r-r5-2', 'r5', 'reasoning', [R`Pourquoi tous les condensateurs en série portent-ils la même charge ?`, R`Why do all capacitors in series carry the same charge?`, R`لماذا تحمل جميع المكثفات على التوالي نفس الشحنة؟`],
      [R`Le même courant les traverse pendant la même durée ; partis déchargés, ils reçoivent la même charge $q$.`, R`The same current flows through them for the same time; starting uncharged, they receive the same charge $q$.`, R`يعبرها نفس التيار خلال نفس المدة؛ وبما أنها انطلقت غير مشحونة تتلقى نفس الشحنة $q$.`]),
    Q('r-r5-3', 'r5', 'reasoning', [R`Calcule $C_{eq}$ pour $4\,\mu\text{F}$ et $12\,\mu\text{F}$ en série.`, R`Compute $C_{eq}$ for $4\,\mu\text{F}$ and $12\,\mu\text{F}$ in series.`, R`احسب $C_{eq}$ لـ $4\,\mu\text{F}$ و$12\,\mu\text{F}$ على التوالي.`],
      [R`$\frac{4\times12}{16}=3\,\mu\text{F}$.`, R`$\frac{4\times12}{16}=3\,\mu\text{F}$.`, R`$\frac{4\times12}{16}=3\,\mu\text{F}$.`]),
    Q('r-r6-1', 'r6', 'relation', [R`Donne la capacité équivalente de condensateurs en parallèle.`, R`Give the equivalent capacitance of capacitors in parallel.`, R`أعط السعة المكافئة لمكثفات على التوازي.`],
      [R`$C_{eq}=\sum C_i$.`, R`$C_{eq}=\sum C_i$.`, R`$C_{eq}=\sum C_i$.`]),
    Q('r-r6-2', 'r6', 'reasoning', [R`Démontre la formule du montage parallèle.`, R`Prove the parallel formula.`, R`أثبت علاقة التركيب على التوازي.`],
      [R`Même $U$ ; $q=\sum q_k=\sum C_kU$ et $q=C_{eq}U$, d’où $C_{eq}=\sum C_k$.`, R`Same $U$; $q=\sum q_k=\sum C_kU$ and $q=C_{eq}U$, hence $C_{eq}=\sum C_k$.`, R`نفس $U$؛ $q=\sum q_k=\sum C_kU$ و$q=C_{eq}U$، ومنه $C_{eq}=\sum C_k$.`]),
    Q('r-r6-3', 'r6', 'reasoning', [R`$C_1=2\,\mu\text{F}$ et $C_2=8\,\mu\text{F}$ en parallèle sous $5\,\text{V}$ : quelle charge porte $C_2$ ?`, R`$C_1=2\,\mu\text{F}$ and $C_2=8\,\mu\text{F}$ in parallel at $5\,\text{V}$: what charge does $C_2$ carry?`, R`$C_1=2\,\mu\text{F}$ و$C_2=8\,\mu\text{F}$ على التوازي تحت $5\,\text{V}$: ما شحنة $C_2$؟`],
      [R`$q_2=C_2U=8\times10^{-6}\times5=40\,\mu\text{C}$.`, R`$q_2=C_2U=8\times10^{-6}\times5=40\,\mu\text{C}$.`, R`$q_2=C_2U=8\times10^{-6}\times5=40\,\mu\text{C}$.`]),
    Q('r-r7-1', 'r7', 'definition', [R`Qu’est-ce qu’un échelon de tension montant ?`, R`What is a rising voltage step?`, R`ما رتبة التوتر الصاعدة؟`],
      [R`Une tension qui passe instantanément de $0$ à une valeur constante $E$.`, R`A voltage that jumps instantly from $0$ to a constant value $E$.`, R`توتر ينتقل لحظيا من $0$ إلى قيمة ثابتة $E$.`]),
    Q('r-r7-2', 'r7', 'reasoning', [R`Donne $u_c$, $u_R$ et $i$ juste après la fermeture, puis en régime permanent.`, R`Give $u_c$, $u_R$ and $i$ just after the switch closes, then in steady state.`, R`أعط $u_c$ و$u_R$ و$i$ مباشرة بعد الغلق، ثم في النظام الدائم.`],
      [R`À $t=0^+$ : $u_c=0$, $u_R=E$, $i=\frac ER$. Régime permanent : $u_c=E$, $u_R=0$, $i=0$.`, R`At $t=0^+$: $u_c=0$, $u_R=E$, $i=\frac ER$. Steady state: $u_c=E$, $u_R=0$, $i=0$.`, R`عند $t=0^+$: $u_c=0$ و$u_R=E$ و$i=\frac ER$. النظام الدائم: $u_c=E$ و$u_R=0$ و$i=0$.`]),
    Q('r-r7-3', 'r7', 'reasoning', [R`Comment visualiser $i(t)$ à l’oscilloscope ?`, R`How do you display $i(t)$ on an oscilloscope?`, R`كيف نعاين $i(t)$ على راسم التذبذب؟`],
      [R`On visualise $u_R=Ri$, proportionnelle à $i$.`, R`Display $u_R=Ri$, which is proportional to $i$.`, R`نعاين $u_R=Ri$ الذي يتناسب مع $i$.`]),
    Q('r-r8-1', 'r8', 'reasoning', [R`Établis l’équation différentielle de la charge.`, R`Derive the charging differential equation.`, R`أثبت المعادلة التفاضلية للشحن.`],
      [R`$E=u_c+u_R=u_c+Ri=u_c+RC\frac{du_c}{dt}$.`, R`$E=u_c+u_R=u_c+Ri=u_c+RC\frac{du_c}{dt}$.`, R`$E=u_c+u_R=u_c+Ri=u_c+RC\frac{du_c}{dt}$.`]),
    Q('r-r8-2', 'r8', 'reasoning', [R`Montre que $RC$ est un temps.`, R`Show that $RC$ is a time.`, R`بين أن $RC$ زمن.`],
      [R`$[R]=\frac{\text{V}}{\text{A}}$, $[C]=\frac{\text{C}}{\text{V}}$ ; $[RC]=\frac{\text{C}}{\text{A}}=\text{s}$ car $1\,\text{C}=1\,\text{A}\cdot\text{s}$.`, R`$[R]=\frac{\text{V}}{\text{A}}$, $[C]=\frac{\text{C}}{\text{V}}$; $[RC]=\frac{\text{C}}{\text{A}}=\text{s}$ since $1\,\text{C}=1\,\text{A}\cdot\text{s}$.`, R`$[R]=\frac{\text{V}}{\text{A}}$ و$[C]=\frac{\text{C}}{\text{V}}$؛ $[RC]=\frac{\text{C}}{\text{A}}=\text{s}$ لأن $1\,\text{C}=1\,\text{A}\cdot\text{s}$.`]),
    Q('r-r8-3', 'r8', 'reasoning', [R`Calcule $\tau$ pour $R=47\,\text{k}\Omega$ et $C=2{,}2\,\mu\text{F}$.`, R`Compute $\tau$ for $R=47\,\text{k}\Omega$ and $C=2.2\,\mu\text{F}$.`, R`احسب $\tau$ من أجل $R=47\,\text{k}\Omega$ و$C=2{,}2\,\mu\text{F}$.`],
      [R`$\tau=4{,}7\times10^4\times2{,}2\times10^{-6}\approx0{,}10\,\text{s}$.`, R`$\tau=4.7\times10^4\times2.2\times10^{-6}\approx0.10\,\text{s}$.`, R`$\tau=4{,}7\times10^4\times2{,}2\times10^{-6}\approx0{,}10\,\text{s}$.`]),
    Q('r-r9-1', 'r9', 'reasoning', [R`Résous $u_c+\tau\frac{du_c}{dt}=E$ avec $u_c(0)=0$, en justifiant chaque constante.`, R`Solve $u_c+\tau\frac{du_c}{dt}=E$ with $u_c(0)=0$, justifying each constant.`, R`حل $u_c+\tau\frac{du_c}{dt}=E$ مع $u_c(0)=0$ مع تعليل كل ثابتة.`],
      [R`$u_c=Ae^{-\lambda t}+B$ ; l’équation impose $\lambda=\frac1\tau$ et $B=E$ ; $u_c(0)=0$ donne $A=-E$ : $u_c=E(1-e^{-t/\tau})$.`, R`$u_c=Ae^{-\lambda t}+B$; the equation forces $\lambda=\frac1\tau$ and $B=E$; $u_c(0)=0$ gives $A=-E$: $u_c=E(1-e^{-t/\tau})$.`, R`$u_c=Ae^{-\lambda t}+B$؛ المعادلة تفرض $\lambda=\frac1\tau$ و$B=E$؛ و$u_c(0)=0$ يعطي $A=-E$: $u_c=E(1-e^{-t/\tau})$.`]),
    Q('r-r9-2', 'r9', 'reasoning', [R`Vérifie les deux valeurs extrêmes de $u_c=E(1-e^{-t/\tau})$.`, R`Check the two end values of $u_c=E(1-e^{-t/\tau})$.`, R`تحقق من القيمتين الحديتين لـ $u_c=E(1-e^{-t/\tau})$.`],
      [R`$u_c(0)=0$ et $u_c\to E$ quand $t\to\infty$.`, R`$u_c(0)=0$ and $u_c\to E$ as $t\to\infty$.`, R`$u_c(0)=0$ و$u_c\to E$ عندما $t\to\infty$.`]),
    Q('r-r9-3', 'r9', 'relation', [R`Écris $q(t)$ pendant la charge.`, R`Write $q(t)$ while charging.`, R`اكتب $q(t)$ أثناء الشحن.`],
      [R`$q(t)=CE\left(1-e^{-t/\tau}\right)$.`, R`$q(t)=CE\left(1-e^{-t/\tau}\right)$.`, R`$q(t)=CE\left(1-e^{-t/\tau}\right)$.`]),
    Q('r-r10-1', 'r10', 'reasoning', [R`Pourquoi lit-on $\tau$ à $0{,}63\,E$ ?`, R`Why is $\tau$ read at $0.63\,E$?`, R`لماذا نقرأ $\tau$ عند $0{,}63\,E$؟`],
      [R`$u_c(\tau)=E(1-e^{-1})$ et $1-e^{-1}\approx0{,}63$.`, R`$u_c(\tau)=E(1-e^{-1})$ and $1-e^{-1}\approx0.63$.`, R`$u_c(\tau)=E(1-e^{-1})$ و$1-e^{-1}\approx0{,}63$.`]),
    Q('r-r10-2', 'r10', 'reasoning', [R`Explique la méthode de la tangente à l’origine.`, R`Explain the tangent-at-the-origin method.`, R`اشرح طريقة المماس عند الأصل.`],
      [R`Sa pente est $\frac E\tau$ : elle atteint la droite $u=E$ à $t=\tau$.`, R`Its slope is $\frac E\tau$: it reaches the line $u=E$ at $t=\tau$.`, R`ميله $\frac E\tau$: يبلغ المستقيم $u=E$ عند $t=\tau$.`]),
    Q('r-r10-3', 'r10', 'condition', [R`Avec la même $R$, quel condensateur se charge le plus vite : $C_1$ ou $C_2>C_1$ ?`, R`With the same $R$, which capacitor charges faster: $C_1$ or $C_2>C_1$?`, R`بنفس $R$، أي مكثف يشحن أسرع: $C_1$ أم $C_2>C_1$؟`],
      [R`$C_1$ : $\tau_1=RC_1$ est plus petite.`, R`$C_1$: $\tau_1=RC_1$ is smaller.`, R`$C_1$: لأن $\tau_1=RC_1$ أصغر.`]),
    Q('r-r11-1', 'r11', 'reasoning', [R`Déduis $i(t)$ de $u_c(t)$ pendant la charge.`, R`Derive $i(t)$ from $u_c(t)$ while charging.`, R`استنتج $i(t)$ من $u_c(t)$ أثناء الشحن.`],
      [R`$i=C\frac{du_c}{dt}=C\frac E\tau e^{-t/\tau}=\frac ERe^{-t/\tau}$.`, R`$i=C\frac{du_c}{dt}=C\frac E\tau e^{-t/\tau}=\frac ERe^{-t/\tau}$.`, R`$i=C\frac{du_c}{dt}=C\frac E\tau e^{-t/\tau}=\frac ERe^{-t/\tau}$.`]),
    Q('r-r11-2', 'r11', 'relation', [R`Écris $u_R(t)$ pendant la charge et vérifie l’additivité.`, R`Write $u_R(t)$ while charging and check voltage addition.`, R`اكتب $u_R(t)$ أثناء الشحن وتحقق من الإضافية.`],
      [R`$u_R=Ee^{-t/\tau}$ ; $u_c+u_R=E(1-e^{-t/\tau})+Ee^{-t/\tau}=E$.`, R`$u_R=Ee^{-t/\tau}$; $u_c+u_R=E(1-e^{-t/\tau})+Ee^{-t/\tau}=E$.`, R`$u_R=Ee^{-t/\tau}$؛ $u_c+u_R=E(1-e^{-t/\tau})+Ee^{-t/\tau}=E$.`]),
    Q('r-r11-3', 'r11', 'reasoning', [R`$E=9\,\text{V}$, $R=3\,\text{k}\Omega$ : que vaut $i$ à $t=\tau$ ?`, R`$E=9\,\text{V}$, $R=3\,\text{k}\Omega$: what is $i$ at $t=\tau$?`, R`$E=9\,\text{V}$ و$R=3\,\text{k}\Omega$: ما قيمة $i$ عند $t=\tau$؟`],
      [R`$I_0=3\,\text{mA}$, donc $i(\tau)\approx0{,}37\times3\approx1{,}1\,\text{mA}$.`, R`$I_0=3\,\text{mA}$, so $i(\tau)\approx0.37\times3\approx1.1\,\text{mA}$.`, R`$I_0=3\,\text{mA}$، إذن $i(\tau)\approx0{,}37\times3\approx1{,}1\,\text{mA}$.`]),
    Q('r-r12-1', 'r12', 'reasoning', [R`Établis et résous l’équation de la décharge.`, R`Derive and solve the discharge equation.`, R`أثبت معادلة التفريغ وحلها.`],
      [R`$u_c+Ri=0$ et $i=C\frac{du_c}{dt}$ : $u_c+RC\frac{du_c}{dt}=0$ ; avec $u_c(0)=E$ : $u_c=Ee^{-t/\tau}$.`, R`$u_c+Ri=0$ and $i=C\frac{du_c}{dt}$: $u_c+RC\frac{du_c}{dt}=0$; with $u_c(0)=E$: $u_c=Ee^{-t/\tau}$.`, R`$u_c+Ri=0$ و$i=C\frac{du_c}{dt}$: $u_c+RC\frac{du_c}{dt}=0$؛ ومع $u_c(0)=E$: $u_c=Ee^{-t/\tau}$.`]),
    Q('r-r12-2', 'r12', 'relation', [R`Donne $i(t)$ pendant la décharge et commente son signe.`, R`Give $i(t)$ during the discharge and comment on its sign.`, R`أعط $i(t)$ أثناء التفريغ وعلق على إشارتها.`],
      [R`$i=-\frac ERe^{-t/\tau}< 0$ : le courant circule dans le sens opposé à celui de la charge.`, R`$i=-\frac ERe^{-t/\tau}< 0$: the current flows opposite to the charging current.`, R`$i=-\frac ERe^{-t/\tau}< 0$: يمر التيار في المنحى المعاكس لمنحى الشحن.`]),
    Q('r-r12-3', 'r12', 'reasoning', [R`Au bout de combien de $\tau$ la tension de décharge est-elle divisée par 2 ?`, R`After how many $\tau$ is the discharge voltage halved?`, R`بعد كم مرة $\tau$ ينقسم توتر التفريغ على 2؟`],
      [R`$e^{-t/\tau}=\frac12\iff t=\tau\ln2\approx0{,}69\,\tau$.`, R`$e^{-t/\tau}=\frac12\iff t=\tau\ln2\approx0.69\,\tau$.`, R`$e^{-t/\tau}=\frac12\iff t=\tau\ln2\approx0{,}69\,\tau$.`]),
    Q('r-r13-1', 'r13', 'reasoning', [R`Quelle grandeur est continue au basculement, laquelle ne l’est pas, et pourquoi ?`, R`Which quantity is continuous at a switch-over, which is not, and why?`, R`أي مقدار متصل عند التأرجح، وأيها ليس كذلك، ولماذا؟`],
      [R`$u_c$ est continue (l’énergie $\frac12Cu_c^2$ ne saute pas) ; $i$ peut sauter.`, R`$u_c$ is continuous (the energy $\frac12Cu_c^2$ cannot jump); $i$ can jump.`, R`$u_c$ متصل (الطاقة $\frac12Cu_c^2$ لا تقفز)؛ و$i$ يمكن أن تقفز.`]),
    Q('r-r13-2', 'r13', 'condition', [R`Quelle condition sur $T$ pour voir charges et décharges complètes ?`, R`What condition on $T$ shows complete charges and discharges?`, R`ما الشرط على $T$ لرؤية شحن وتفريغ كاملين؟`],
      [R`$\frac T2\ge5\tau$.`, R`$\frac T2\ge5\tau$.`, R`$\frac T2\ge5\tau$.`]),
    Q('r-r13-3', 'r13', 'reasoning', [R`Exercice 2 : pourquoi la décharge est-elle deux fois plus lente que la charge ?`, R`Exercise 2: why is the discharge twice as slow as the charge?`, R`التمرين 2: لماذا يكون التفريغ أبطأ من الشحن مرتين؟`],
      [R`Même $C$, mais $R_2=40\,\Omega=2R_1$ : $\tau_2=2\tau_1$.`, R`Same $C$, but $R_2=40\,\Omega=2R_1$: $\tau_2=2\tau_1$.`, R`نفس $C$ لكن $R_2=40\,\Omega=2R_1$: $\tau_2=2\tau_1$.`]),
    Q('r-r14-1', 'r14', 'relation', [R`Donne les deux expressions de l’énergie emmagasinée.`, R`Give both expressions of the stored energy.`, R`أعط تعبيري الطاقة المخزونة.`],
      [R`$E_e=\frac12Cu_c^2=\frac{q^2}{2C}$.`, R`$E_e=\frac12Cu_c^2=\frac{q^2}{2C}$.`, R`$E_e=\frac12Cu_c^2=\frac{q^2}{2C}$.`]),
    Q('r-r14-2', 'r14', 'reasoning', [R`D’où vient le facteur $\frac12$ ?`, R`Where does the $\frac12$ factor come from?`, R`من أين يأتي المعامل $\frac12$؟`],
      [R`$p=u_ci=Cu_c\frac{du_c}{dt}=\frac{d}{dt}\left(\frac12Cu_c^2\right)$ : on intègre de $0$ à $U$.`, R`$p=u_ci=Cu_c\frac{du_c}{dt}=\frac{d}{dt}\left(\frac12Cu_c^2\right)$: integrate from $0$ to $U$.`, R`$p=u_ci=Cu_c\frac{du_c}{dt}=\frac{d}{dt}\left(\frac12Cu_c^2\right)$: نكامل من $0$ إلى $U$.`]),
    Q('r-r14-3', 'r14', 'reasoning', [R`Quelle énergie est dissipée quand $C=10\,\mu\text{F}$ se décharge de $10\,\text{V}$ à $0$ ?`, R`What energy is dissipated when $C=10\,\mu\text{F}$ discharges from $10\,\text{V}$ to $0$?`, R`ما الطاقة المبددة عندما يفرغ $C=10\,\mu\text{F}$ من $10\,\text{V}$ إلى $0$؟`],
      [R`$\frac12\times10^{-5}\times100=0{,}5\,\text{mJ}$, entièrement dissipée par effet Joule.`, R`$\frac12\times10^{-5}\times100=0.5\,\text{mJ}$, all dissipated by the Joule effect.`, R`$\frac12\times10^{-5}\times100=0{,}5\,\text{mJ}$ تتبدد كلها بمفعول جول.`])
  ];
})(window.SUITES);
