/* Le dipôle RC · concepts r12–r14: discharge, periodic charge/discharge, stored energy and the Joule effect.
   Pre-authored; numeric answers rechecked by dipole-rc/tools/math.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const N = (s) => L(s, s.replace(/\{,\}/g, '.'), s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  S.concepts = S.concepts || {};

  /* ───────── r12 · Décharge ───────── */
  S.concepts.r12 = {
    sci: L(
R`<p><strong>Situation.</strong> Le condensateur, chargé sous $E$ ($u_c(0)=E$), est relié à $t=0$ à un conducteur ohmique $R$, sans générateur : c’est un échelon descendant ($E\to0$).</p>
<p><strong>Équation différentielle.</strong> Additivité des tensions dans la maille : $u_c+u_R=0$, avec $u_R=R\,i$ et $i=C\frac{du_c}{dt}$ (même orientation que pour la charge) :</p>
<p>$$u_c+\tau\,\frac{du_c}{dt}=0,\qquad \tau=RC .$$</p>
<p><strong>Solution.</strong> $u_c=A\,e^{-t/\tau}+B$ avec $B=0$ (second membre nul) et $A=u_c(0)=E$ :</p>
<p>$$u_c(t)=E\,e^{-t/\tau},\qquad q(t)=CE\,e^{-t/\tau}.$$</p>
<p><strong>Intensité.</strong> $i=C\frac{du_c}{dt}=-\frac ER\,e^{-t/\tau}$ : elle est <strong>négative</strong>, le courant circule dans le sens opposé à celui de la charge. Juste après la bascule, $i$ saute de $0$ à $-\frac ER$ (le graphe du cours indique $I_0$ là où il faut lire $-I_0$).</p>
<p><strong>Repères.</strong> $u_c(\tau)=Ee^{-1}\approx0{,}37\,E$ ; la tangente à l’origine coupe l’axe des temps en $t=\tau$ ; après $5\tau$, $u_c< 1\,\%$ de $E$ : le condensateur est déchargé. Quand $t\to\infty$, $u_c\to0$ (et non l’infini).</p>`,
R`<p><strong>Situation.</strong> The capacitor, charged at $E$ ($u_c(0)=E$), is connected at $t=0$ to a resistor $R$ with no generator: a falling step ($E\to0$).</p>
<p><strong>Differential equation.</strong> Voltage addition around the loop: $u_c+u_R=0$, with $u_R=R\,i$ and $i=C\frac{du_c}{dt}$ (same orientation as for charging):</p>
<p>$$u_c+\tau\,\frac{du_c}{dt}=0,\qquad \tau=RC .$$</p>
<p><strong>Solution.</strong> $u_c=A\,e^{-t/\tau}+B$ with $B=0$ (zero right-hand side) and $A=u_c(0)=E$:</p>
<p>$$u_c(t)=E\,e^{-t/\tau},\qquad q(t)=CE\,e^{-t/\tau}.$$</p>
<p><strong>Current.</strong> $i=C\frac{du_c}{dt}=-\frac ER\,e^{-t/\tau}$: it is <strong>negative</strong>, the current flows the opposite way to the charging current. Just after the switch flips, $i$ jumps from $0$ to $-\frac ER$ (the course graph shows $I_0$ where $-I_0$ should be read).</p>
<p><strong>Markers.</strong> $u_c(\tau)=Ee^{-1}\approx0.37\,E$; the tangent at the origin meets the time axis at $t=\tau$; after $5\tau$, $u_c< 1\,\%$ of $E$: the capacitor is discharged. As $t\to\infty$, $u_c\to0$ (not infinity).</p>`,
R`<p><strong>الوضعية.</strong> المكثف المشحون تحت $E$ ($u_c(0)=E$) يربط عند $t=0$ بموصل أومي $R$ دون مولد: إنها رتبة نازلة ($E\to0$).</p>
<p><strong>المعادلة التفاضلية.</strong> إضافية التوترات في الحلقة: $u_c+u_R=0$، مع $u_R=R\,i$ و$i=C\frac{du_c}{dt}$ (نفس التوجيه المعتمد في الشحن):</p>
<p>$$u_c+\tau\,\frac{du_c}{dt}=0,\qquad \tau=RC .$$</p>
<p><strong>الحل.</strong> $u_c=A\,e^{-t/\tau}+B$ مع $B=0$ (الطرف الثاني منعدم) و$A=u_c(0)=E$:</p>
<p>$$u_c(t)=E\,e^{-t/\tau},\qquad q(t)=CE\,e^{-t/\tau}.$$</p>
<p><strong>الشدة.</strong> $i=C\frac{du_c}{dt}=-\frac ER\,e^{-t/\tau}$: إنها <strong>سالبة</strong>، أي أن التيار يمر في المنحى المعاكس لمنحى الشحن. مباشرة بعد تأرجح القاطع تقفز $i$ من $0$ إلى $-\frac ER$ (المبيان في الدرس يشير إلى $I_0$ حيث يجب قراءة $-I_0$).</p>
<p><strong>معالم.</strong> $u_c(\tau)=Ee^{-1}\approx0{,}37\,E$؛ المماس عند الأصل يقطع محور الأزمنة في $t=\tau$؛ بعد $5\tau$ يصبح $u_c< 1\,\%$ من $E$: المكثف مفرغ. وعندما $t\to\infty$ فإن $u_c\to0$ (وليس اللانهاية).</p>`),
    child: L(
R`<p>Cette fois on vide le seau par le tuyau étroit. Au début, il est plein : l’eau sort fort. Plus il se vide, moins elle pousse, plus elle sort lentement. Au bout d’un $\tau$, il reste environ un tiers de l’eau (37 %).</p>
<p>L’eau sort dans l’autre sens que lorsqu’on remplissait : voilà pourquoi le courant de décharge est négatif. Le seau ne se vide jamais <em>parfaitement</em> en théorie, mais après cinq $\tau$ il n’y a plus rien de visible.</p>`,
R`<p>This time we empty the bucket through the narrow pipe. At the start it is full: water rushes out. The emptier it gets, the less it pushes, the slower it flows. After one $\tau$, about a third of the water is left (37 %).</p>
<p>The water flows the opposite way to when we were filling: that is why the discharge current is negative. In theory the bucket never empties <em>perfectly</em>, but after five $\tau$ nothing visible is left.</p>`,
R`<p>هذه المرة نفرغ الدلو عبر الأنبوب الضيق. في البداية يكون ممتلئا: يخرج الماء بقوة. وكلما فرغ قل دفعه فخرج ببطء أكبر. بعد $\tau$ واحدة يبقى حوالي ثلث الماء (37 %).</p>
<p>يخرج الماء في المنحى المعاكس لمنحى الملء: لهذا يكون تيار التفريغ سالبا. نظريا لا يفرغ الدلو <em>كليا</em> أبدا، لكن بعد خمس مرات $\tau$ لا يبقى شيء مرئي.</p>`),
    stages: {
      understand: [
        { id: 'r12-u1', difficulty: 1, skill: L('Équation de la décharge', 'The discharge equation', 'معادلة التفريغ'),
          stem: L('Quelle équation différentielle vérifie $u_c$ pendant la décharge dans $R$ ?', 'Which differential equation does $u_c$ satisfy while discharging through $R$?', 'ما المعادلة التفاضلية التي يحققها $u_c$ أثناء التفريغ في $R$؟'),
          options: [
            ok(same(R`$u_c+RC\,\dfrac{du_c}{dt}=0$`)),
            no(same(R`$u_c+RC\,\dfrac{du_c}{dt}=E$`), L(R`Pendant la décharge, il n’y a plus de générateur dans la maille : le second membre est nul.`, R`During the discharge there is no generator in the loop any more: the right-hand side is zero.`, R`أثناء التفريغ لا يوجد مولد في الحلقة: الطرف الثاني منعدم.`), 'diff-equation'),
            no(same(R`$u_c-RC\,\dfrac{du_c}{dt}=0$`), L(R`Avec ce signe, la solution serait $e^{+t/\tau}$ et la tension exploserait.`, R`With this sign the solution would be $e^{+t/\tau}$ and the voltage would blow up.`, R`بهذه الإشارة يكون الحل $e^{+t/\tau}$ وينفجر التوتر.`), 'diff-equation'),
            no(same(R`$\dfrac{du_c}{dt}=0$`), L(R`Ce serait une tension constante ; or le condensateur se vide.`, R`That would be a constant voltage; but the capacitor empties.`, R`هذا يعني توترا ثابتا؛ لكن المكثف يفرغ.`), 'regime')
          ], answer: 0,
          explanation: L(R`$u_c+u_R=0$ avec $u_R=Ri=RC\frac{du_c}{dt}$ : $u_c+RC\frac{du_c}{dt}=0$.`, R`$u_c+u_R=0$ with $u_R=Ri=RC\frac{du_c}{dt}$: $u_c+RC\frac{du_c}{dt}=0$.`, R`$u_c+u_R=0$ مع $u_R=Ri=RC\frac{du_c}{dt}$: $u_c+RC\frac{du_c}{dt}=0$.`) },
        { id: 'r12-u2', difficulty: 1, skill: L('Solution de la décharge', 'The discharge solution', 'حل التفريغ'),
          stem: L(R`Le condensateur, chargé sous $E$, se décharge dans $R$ à partir de $t=0$. Quelle est l’expression de $u_c(t)$ ?`, R`The capacitor, charged at $E$, discharges through $R$ from $t=0$. What is $u_c(t)$?`, R`المكثف المشحون تحت $E$ يفرغ في $R$ ابتداء من $t=0$. ما تعبير $u_c(t)$؟`),
          options: [
            ok(same(R`$u_c(t)=E\,e^{-t/\tau}$`)),
            no(same(R`$u_c(t)=E\left(1-e^{-t/\tau}\right)$`), L(R`Cette expression vaut $0$ à $t=0$ : c’est la charge.`, R`This is $0$ at $t=0$: it is the charge.`, R`هذا التعبير يساوي $0$ عند $t=0$: إنه الشحن.`), 'solution-form'),
            no(same(R`$u_c(t)=-E\,e^{-t/\tau}$`), L(R`Le condensateur part de $u_c(0)=E>0$ ; c’est l’intensité qui est négative, pas la tension.`, R`The capacitor starts at $u_c(0)=E>0$; it is the current that is negative, not the voltage.`, R`المكثف ينطلق من $u_c(0)=E>0$؛ الشدة هي السالبة وليس التوتر.`), 'current-sign'),
            no(same(R`$u_c(t)=E\,e^{t/\tau}$`), L(R`Avec $e^{+t/\tau}$, la tension tendrait vers l’infini : le cours rectifié donne $u_c\to0$.`, R`With $e^{+t/\tau}$ the voltage would go to infinity: the corrected course gives $u_c\to0$.`, R`مع $e^{+t/\tau}$ يؤول التوتر إلى اللانهاية: والدرس المصحح يعطي $u_c\to0$.`), 'exp-log')
          ], answer: 0,
          explanation: L(R`$u_c=Ae^{-t/\tau}+B$ avec $B=0$ et $A=u_c(0)=E$ : $u_c(t)=Ee^{-t/\tau}$.`, R`$u_c=Ae^{-t/\tau}+B$ with $B=0$ and $A=u_c(0)=E$: $u_c(t)=Ee^{-t/\tau}$.`, R`$u_c=Ae^{-t/\tau}+B$ مع $B=0$ و$A=u_c(0)=E$: $u_c(t)=Ee^{-t/\tau}$.`) },
        { id: 'r12-u3', difficulty: 2, skill: L('Signe du courant de décharge', 'Sign of the discharge current', 'إشارة تيار التفريغ'),
          stem: L('Avec l’orientation utilisée pour la charge, pourquoi l’intensité est-elle négative pendant la décharge ?', 'With the orientation used for charging, why is the current negative during the discharge?', 'بالتوجيه المعتمد في الشحن، لماذا تكون الشدة سالبة أثناء التفريغ؟'),
          options: [
            ok(L(R`Parce que $q$ diminue, donc $i=\frac{dq}{dt}< 0$`, R`Because $q$ decreases, so $i=\frac{dq}{dt}< 0$`, R`لأن $q$ تتناقص، إذن $i=\frac{dq}{dt}< 0$`)),
            no(L('Parce que la résistance inverse le courant', 'Because the resistor reverses the current', 'لأن المقاومة تعكس التيار'), L('Une résistance n’impose pas de sens ; c’est le condensateur, qui se vide, qui fait circuler le courant dans l’autre sens.', 'A resistor imposes no direction; it is the emptying capacitor that drives the current the other way.', 'المقاومة لا تفرض منحى؛ المكثف الذي يفرغ هو الذي يمرر التيار في المنحى الآخر.'), 'current-sign'),
            no(L(R`Parce que $u_c$ devient négative`, R`Because $u_c$ becomes negative`, R`لأن $u_c$ يصبح سالبا`), L(R`$u_c=Ee^{-t/\tau}$ reste positive ; c’est sa dérivée qui est négative.`, R`$u_c=Ee^{-t/\tau}$ stays positive; it is its derivative that is negative.`, R`$u_c=Ee^{-t/\tau}$ يبقى موجبا؛ مشتقته هي السالبة.`), 'derivative-relation'),
            no(L('Par convention, une décharge est toujours notée négative', 'By convention a discharge is always written negative', 'اصطلاحا يكتب التفريغ دائما سالبا'), L(R`Le signe n’est pas une convention arbitraire : il découle de $i=C\frac{du_c}{dt}$ avec $u_c$ décroissante.`, R`The sign is not an arbitrary convention: it follows from $i=C\frac{du_c}{dt}$ with $u_c$ decreasing.`, R`الإشارة ليست اصطلاحا اعتباطيا: إنها نتيجة $i=C\frac{du_c}{dt}$ مع $u_c$ تناقصي.`), 'current-sign')
          ], answer: 0,
          explanation: L(R`$i=\frac{dq}{dt}=C\frac{du_c}{dt}=-\frac ERe^{-t/\tau}< 0$ : les électrons repartent en sens inverse de la charge.`, R`$i=\frac{dq}{dt}=C\frac{du_c}{dt}=-\frac ERe^{-t/\tau}< 0$: the electrons flow back the opposite way to the charge.`, R`$i=\frac{dq}{dt}=C\frac{du_c}{dt}=-\frac ERe^{-t/\tau}< 0$: تعود الإلكترونات في المنحى المعاكس لمنحى الشحن.`) }
      ],
      apply: [
        { id: 'r12-a1', difficulty: 2, skill: L('Tension après une durée $\\tau$', 'Voltage after one $\\tau$', 'التوتر بعد مدة $\\tau$'),
          stem: L(R`Un condensateur chargé sous $E=10\,\text{V}$ se décharge. Que vaut $u_c$ à $t=\tau$ ?`, R`A capacitor charged at $E=10\,\text{V}$ discharges. What is $u_c$ at $t=\tau$?`, R`مكثف مشحون تحت $E=10\,\text{V}$ يفرغ. ما قيمة $u_c$ عند $t=\tau$؟`),
          options: [
            ok(N(R`$u_c\approx3{,}7\,\text{V}$`)),
            no(N(R`$u_c\approx6{,}3\,\text{V}$`), L(R`$63\,\%$ est le repère de la charge ; en décharge, il reste $e^{-1}\approx37\,\%$.`, R`$63\,\%$ is the charging marker; in a discharge, $e^{-1}\approx37\,\%$ is left.`, R`$63\,\%$ معلم الشحن؛ عند التفريغ يبقى $e^{-1}\approx37\,\%$.`), 'tau-reading'),
            no(same(R`$u_c=5\,\text{V}$`), L(R`La moitié est atteinte à $\tau\ln2\approx0{,}69\,\tau$, pas à $\tau$.`, R`Half is reached at $\tau\ln2\approx0.69\,\tau$, not at $\tau$.`, R`النصف يبلغ عند $\tau\ln2\approx0{,}69\,\tau$ وليس عند $\tau$.`), 'tau-reading'),
            no(same(R`$u_c=0$`), L(R`Le condensateur n’est pratiquement vide qu’après $5\tau$.`, R`The capacitor is only practically empty after $5\tau$.`, R`لا يفرغ المكثف عمليا إلا بعد $5\tau$.`), 'regime')
          ], answer: 0,
          explanation: L(R`$u_c(\tau)=10\,e^{-1}\approx3{,}7\,\text{V}$.`, R`$u_c(\tau)=10\,e^{-1}\approx3.7\,\text{V}$.`, R`$u_c(\tau)=10\,e^{-1}\approx3{,}7\,\text{V}$.`) },
        { id: 'r12-a2', difficulty: 2, skill: L('Résistance de décharge (exercice 2)', 'Discharge resistance (exercise 2)', 'مقاومة التفريغ (التمرين 2)'),
          stem: L(R`$C=50\,\mu\text{F}$ se décharge dans $R_2$. Sur l’oscillogramme, la tangente à l’origine de la décharge coupe l’axe des temps $2\,\text{ms}$ après le début. Que vaut $R_2$ ?`, R`$C=50\,\mu\text{F}$ discharges through $R_2$. On the trace, the tangent at the start of the discharge meets the time axis $2\,\text{ms}$ after it begins. What is $R_2$?`, R`المكثف $C=50\,\mu\text{F}$ يفرغ في $R_2$. على الرسم التذبذبي، المماس عند بداية التفريغ يقطع محور الأزمنة بعد $2\,\text{ms}$ من بدايته. ما قيمة $R_2$؟`),
          options: [
            ok(same(R`$R_2=40\,\Omega$`)),
            no(same(R`$R_2=100\,\text{k}\Omega$`), L(R`On a calculé $\frac{C}{\tau}$ à l’envers ; $R_2=\frac{\tau_2}{C}$.`, R`$\frac{C}{\tau}$ was computed upside down; $R_2=\frac{\tau_2}{C}$.`, R`حسبنا $\frac{C}{\tau}$ مقلوبا؛ $R_2=\frac{\tau_2}{C}$.`), 'tau-formula'),
            no(same(R`$R_2=40\,\text{k}\Omega$`), L(R`$2\,\text{ms}=2\times10^{-3}\,\text{s}$ et $50\,\mu\text{F}=5\times10^{-5}\,\text{F}$ : le quotient vaut $40$, sans kilo.`, R`$2\,\text{ms}=2\times10^{-3}\,\text{s}$ and $50\,\mu\text{F}=5\times10^{-5}\,\text{F}$: the ratio is $40$, no kilo.`, R`$2\,\text{ms}=2\times10^{-3}\,\text{s}$ و$50\,\mu\text{F}=5\times10^{-5}\,\text{F}$: الخارج $40$ دون كيلو.`), 'units'),
            no(same(R`$R_2=20\,\Omega$`), L(R`$20\,\Omega$ correspond à $\tau=1\,\text{ms}$, la constante de la charge ($R_1$).`, R`$20\,\Omega$ corresponds to $\tau=1\,\text{ms}$, the charging constant ($R_1$).`, R`$20\,\Omega$ توافق $\tau=1\,\text{ms}$، ثابتة الشحن ($R_1$).`), 'tau-reading')
          ], answer: 0,
          explanation: L(R`La tangente donne $\tau_2=2\,\text{ms}$, donc $R_2=\frac{\tau_2}{C}=\frac{2\times10^{-3}}{5\times10^{-5}}=40\,\Omega$.`, R`The tangent gives $\tau_2=2\,\text{ms}$, so $R_2=\frac{\tau_2}{C}=\frac{2\times10^{-3}}{5\times10^{-5}}=40\,\Omega$.`, R`المماس يعطي $\tau_2=2\,\text{ms}$، إذن $R_2=\frac{\tau_2}{C}=\frac{2\times10^{-3}}{5\times10^{-5}}=40\,\Omega$.`) }
      ],
      mastery: [
        { id: 'r12-m1', difficulty: 3, skill: L('Durée pour atteindre une tension', 'Time to reach a voltage', 'المدة لبلوغ توتر'),
          stem: L(R`$E=12\,\text{V}$, $\tau=0{,}5\,\text{s}$. Au bout de combien de temps la tension de décharge vaut-elle $3\,\text{V}$ ?`, R`$E=12\,\text{V}$, $\tau=0.5\,\text{s}$. After how long does the discharge voltage reach $3\,\text{V}$?`, R`$E=12\,\text{V}$ و$\tau=0{,}5\,\text{s}$. بعد كم من الزمن يصبح توتر التفريغ $3\,\text{V}$؟`),
          options: [
            ok(N(R`$t=\tau\ln4\approx0{,}69\,\text{s}$`)),
            no(N(R`$t=\tau\ln\frac34\approx-0{,}14\,\text{s}$`), L(R`$e^{-t/\tau}=\frac{3}{12}=\frac14$, donc $t=\tau\ln4$ ; un temps négatif signale une fraction inversée.`, R`$e^{-t/\tau}=\frac{3}{12}=\frac14$, so $t=\tau\ln4$; a negative time signals an inverted fraction.`, R`$e^{-t/\tau}=\frac{3}{12}=\frac14$، إذن $t=\tau\ln4$؛ والزمن السالب يدل على كسر مقلوب.`), 'exp-log'),
            no(same(R`$t=2\,\text{s}$`), L(R`La décroissance n’est pas linéaire : $\frac{12}{3}=4$ ne se multiplie pas par $\tau$, il faut le logarithme.`, R`The decay is not linear: $\frac{12}{3}=4$ is not multiplied by $\tau$; you need the logarithm.`, R`التناقص ليس خطيا: لا نضرب $\frac{12}{3}=4$ في $\tau$، بل يلزم اللوغاريتم.`), 'exp-log'),
            no(N(R`$t=\tau\ln\frac43\approx0{,}14\,\text{s}$`), L(R`$\ln\frac43$ correspond à une tension restante de $9\,\text{V}$, pas $3\,\text{V}$.`, R`$\ln\frac43$ corresponds to $9\,\text{V}$ left, not $3\,\text{V}$.`, R`$\ln\frac43$ يوافق توترا متبقيا قدره $9\,\text{V}$ وليس $3\,\text{V}$.`), 'exp-log')
          ], answer: 0,
          explanation: L(R`$12\,e^{-t/\tau}=3\iff e^{-t/\tau}=\frac14\iff t=\tau\ln4=0{,}5\times1{,}386\approx0{,}69\,\text{s}$.`, R`$12\,e^{-t/\tau}=3\iff e^{-t/\tau}=\frac14\iff t=\tau\ln4=0.5\times1.386\approx0.69\,\text{s}$.`, R`$12\,e^{-t/\tau}=3\iff e^{-t/\tau}=\frac14\iff t=\tau\ln4=0{,}5\times1{,}386\approx0{,}69\,\text{s}$.`) },
        { id: 'r12-m2', difficulty: 3, skill: L('Intensité au début de la décharge', 'Current at the start of the discharge', 'الشدة في بداية التفريغ'),
          stem: L(R`Exercice 2 : $C$ chargé sous $U=6\,\text{V}$ se décharge dans $R_2=40\,\Omega$. Que vaut $i$ juste après la bascule (orientation de la charge) ?`, R`Exercise 2: $C$, charged at $U=6\,\text{V}$, discharges through $R_2=40\,\Omega$. What is $i$ just after the switch flips (charging orientation)?`, R`التمرين 2: المكثف المشحون تحت $U=6\,\text{V}$ يفرغ في $R_2=40\,\Omega$. ما قيمة $i$ مباشرة بعد تأرجح القاطع (توجيه الشحن)؟`),
          options: [
            ok(same(R`$i=-150\,\text{mA}$`)),
            no(same(R`$i=150\,\text{mA}$`), L(R`La valeur absolue est juste, mais le courant de décharge circule en sens inverse : $i< 0$.`, R`The magnitude is right, but the discharge current flows the other way: $i< 0$.`, R`القيمة المطلقة صحيحة، لكن تيار التفريغ يمر في المنحى المعاكس: $i< 0$.`), 'current-sign'),
            no(same(R`$i=0$`), L(R`C’est $u_c$ qui est continue ; l’intensité, elle, saute immédiatement.`, R`It is $u_c$ that is continuous; the current jumps immediately.`, R`$u_c$ هو المتصل؛ أما الشدة فتقفز فورا.`), 'continuity'),
            no(same(R`$i=-300\,\text{mA}$`), L(R`$-300\,\text{mA}$ utiliserait $R_1=20\,\Omega$ ; la décharge se fait dans $R_2=40\,\Omega$.`, R`$-300\,\text{mA}$ would use $R_1=20\,\Omega$; the discharge goes through $R_2=40\,\Omega$.`, R`$-300\,\text{mA}$ تستعمل $R_1=20\,\Omega$؛ والتفريغ يتم في $R_2=40\,\Omega$.`), 'tau-reading')
          ], answer: 0,
          explanation: L(R`$u_c(0)=6\,\text{V}$ (continuité), donc $u_R=-u_c=-6\,\text{V}$ et $i=\frac{-6}{40}=-0{,}15\,\text{A}=-150\,\text{mA}$.`, R`$u_c(0)=6\,\text{V}$ (continuity), so $u_R=-u_c=-6\,\text{V}$ and $i=\frac{-6}{40}=-0.15\,\text{A}=-150\,\text{mA}$.`, R`$u_c(0)=6\,\text{V}$ (الاتصال)، إذن $u_R=-u_c=-6\,\text{V}$ و$i=\frac{-6}{40}=-0{,}15\,\text{A}=-150\,\text{mA}$.`) },
        /* Détermination de B et τ (décharge): same method as r9-m3, but here B comes from the initial condition. */
        { id: 'r12-m3', difficulty: 3, skill: L('Détermination de $B$ et $\\tau$', 'Finding $B$ and $\\tau$', 'تحديد $B$ و$\\tau$'),
          stem: L(R`<strong>Détermination de $B$ et $\tau$.</strong> Le condensateur, chargé sous la tension $E$, se décharge dans la résistance $R$ à partir de $t=0$. La tension $u_C$ est solution de l’équation différentielle de la décharge. On considère l’expression $u_C(t)=B\,e^{-t/\tau}$. Trouver l’expression de $B$ et de $\tau$.`,
                  R`<strong>Finding $B$ and $\tau$.</strong> The capacitor, charged at voltage $E$, discharges through the resistor $R$ from $t=0$. The voltage $u_C$ is a solution of the discharge differential equation. Consider the expression $u_C(t)=B\,e^{-t/\tau}$. Find the expressions of $B$ and $\tau$.`,
                  R`<strong>تحديد $B$ و$\tau$.</strong> المكثف المشحون تحت التوتر $E$ يفرغ في المقاومة $R$ ابتداء من $t=0$. التوتر $u_C$ حل للمعادلة التفاضلية للتفريغ. نعتبر التعبير $u_C(t)=B\,e^{-t/\tau}$. أوجد تعبير $B$ و$\tau$.`),
          options: [
            ok(same(R`$B=E$ ; $\tau=RC$`)),
            no(same(R`$B=E$ ; $\tau=\dfrac{1}{RC}$`), L(R`La factorisation donne $1-\frac{RC}{\tau}=0$, soit $\frac{RC}{\tau}=1$ : $\tau$ est égal à $RC$, pas à son inverse. Contrôle : $\tau$ doit être en secondes.`, R`Factoring gives $1-\frac{RC}{\tau}=0$, i.e. $\frac{RC}{\tau}=1$: $\tau$ equals $RC$, not its reciprocal. Check: $\tau$ must be in seconds.`, R`التعميل يعطي $1-\frac{RC}{\tau}=0$ أي $\frac{RC}{\tau}=1$: $\tau$ تساوي $RC$ وليس مقلوبها. تحقق: يجب أن تكون $\tau$ بالثانية.`), 'tau-formula'),
            no(same(R`$B=0$ ; $\tau=RC$`), L(R`L’équation de la décharge n’a pas de terme constant : elle ne fixe pas $B$. Avec $B=0$, $u_C$ serait nulle dès le départ et il n’y aurait rien à décharger. $B$ vient de la condition initiale : $u_C(0)=E$.`, R`The discharge equation has no constant term: it does not fix $B$. With $B=0$, $u_C$ would be zero from the start and there would be nothing to discharge. $B$ comes from the initial condition: $u_C(0)=E$.`, R`معادلة التفريغ ليس فيها حد ثابت: إنها لا تحدد $B$. مع $B=0$ يكون $u_C$ منعدما منذ البداية ولا يوجد ما يفرغ. $B$ تأتي من الشرط البدئي: $u_C(0)=E$.`), 'continuity'),
            no(same(R`$B=-E$ ; $\tau=RC$`), L(R`C’est l’intensité qui est négative pendant la décharge, pas la tension : à $t=0$, $u_C=B$ et le condensateur est chargé sous $+E$.`, R`It is the current that is negative during the discharge, not the voltage: at $t=0$, $u_C=B$ and the capacitor is charged at $+E$.`, R`الشدة هي السالبة أثناء التفريغ وليس التوتر: عند $t=0$ يكون $u_C=B$ والمكثف مشحون تحت $+E$.`), 'current-sign')
          ], answer: 0,
          explanation: L(R`<strong>1. Dériver :</strong> $u'_C(t)=-\dfrac{B}{\tau}e^{-t/\tau}$.<br><strong>2. Remplacer</strong> dans $u_C+RC\dfrac{du_C}{dt}=0$ : $Be^{-t/\tau}-RC\dfrac{B}{\tau}e^{-t/\tau}=0$.<br><strong>3. Factoriser :</strong> $Be^{-t/\tau}\left(1-\dfrac{RC}{\tau}\right)=0$.<br><strong>4. Identifier :</strong> $e^{-t/\tau}>0$ et $B\neq0$, donc $1-\dfrac{RC}{\tau}=0$, d’où $\boxed{\tau=RC}$.<br><strong>5. Condition initiale :</strong> $u_C(0)=B$ et, par continuité, $u_C(0)=E$, d’où $\boxed{B=E}$.`,
                         R`<strong>1. Differentiate:</strong> $u'_C(t)=-\dfrac{B}{\tau}e^{-t/\tau}$.<br><strong>2. Substitute</strong> into $u_C+RC\dfrac{du_C}{dt}=0$: $Be^{-t/\tau}-RC\dfrac{B}{\tau}e^{-t/\tau}=0$.<br><strong>3. Factor:</strong> $Be^{-t/\tau}\left(1-\dfrac{RC}{\tau}\right)=0$.<br><strong>4. Identify:</strong> $e^{-t/\tau}>0$ and $B\neq0$, so $1-\dfrac{RC}{\tau}=0$, hence $\boxed{\tau=RC}$.<br><strong>5. Initial condition:</strong> $u_C(0)=B$ and, by continuity, $u_C(0)=E$, hence $\boxed{B=E}$.`,
                         R`<strong>1. الاشتقاق:</strong> $u'_C(t)=-\dfrac{B}{\tau}e^{-t/\tau}$.<br><strong>2. التعويض</strong> في $u_C+RC\dfrac{du_C}{dt}=0$: $Be^{-t/\tau}-RC\dfrac{B}{\tau}e^{-t/\tau}=0$.<br><strong>3. التعميل:</strong> $Be^{-t/\tau}\left(1-\dfrac{RC}{\tau}\right)=0$.<br><strong>4. المطابقة:</strong> $e^{-t/\tau}>0$ و$B\neq0$، إذن $1-\dfrac{RC}{\tau}=0$، ومنه $\boxed{\tau=RC}$.<br><strong>5. الشرط البدئي:</strong> $u_C(0)=B$ وبالاتصال $u_C(0)=E$، ومنه $\boxed{B=E}$.`) }
      ]
    }
  };

  /* ───────── r13 · Charge et décharge périodiques ───────── */
  S.concepts.r13 = {
    sci: L(
R`<p><strong>Montage.</strong> Un générateur basse fréquence délivre une tension en créneaux : $E$ pendant une demi-période $\frac T2$, puis $0$ pendant $\frac T2$. Le condensateur se charge puis se décharge périodiquement à travers $R$.</p>
<p><strong>Continuité de la tension.</strong> L’énergie $\frac12Cu_c^2$ ne peut pas varier instantanément (il faudrait une puissance infinie) : <strong>$u_c$ est continue</strong>, même au moment d’un basculement. L’intensité $i=C\frac{du_c}{dt}$, elle, <strong>peut être discontinue</strong> : elle saute de $+\frac ER$ à $-\frac ER$ (environ) à chaque front.</p>
<p><strong>Comparer $\frac T2$ et $\tau$.</strong></p>
<ul><li>Si $\frac T2\ge5\tau$ : le condensateur a le temps de se charger complètement puis de se décharger complètement ; on voit les deux courbes exponentielles entières.</li>
<li>Si $\frac T2$ est de l’ordre de $\tau$ ou plus petit : la charge n’est pas terminée quand la décharge commence ; $u_c$ oscille entre deux valeurs intermédiaires.</li></ul>
<p><strong>Exercice 2 du cours.</strong> Charge dans $R_1=20\,\Omega$ ($\tau_1=1\,\text{ms}$), puis décharge dans $R_2=40\,\Omega$ ($\tau_2=2\,\text{ms}$) : la décharge est deux fois plus lente que la charge.</p>`,
R`<p><strong>Circuit.</strong> A low-frequency generator delivers a square voltage: $E$ for half a period $\frac T2$, then $0$ for $\frac T2$. The capacitor charges then discharges periodically through $R$.</p>
<p><strong>Continuity of the voltage.</strong> The energy $\frac12Cu_c^2$ cannot change instantly (that would take infinite power): <strong>$u_c$ is continuous</strong>, even at a switch-over. The current $i=C\frac{du_c}{dt}$ <strong>can be discontinuous</strong>: it jumps from about $+\frac ER$ to $-\frac ER$ at each edge.</p>
<p><strong>Compare $\frac T2$ with $\tau$.</strong></p>
<ul><li>If $\frac T2\ge5\tau$: the capacitor has time to charge fully, then discharge fully; both full exponential curves are visible.</li>
<li>If $\frac T2$ is about $\tau$ or smaller: the charge is not finished when the discharge starts; $u_c$ swings between two intermediate values.</li></ul>
<p><strong>Exercise 2 of the course.</strong> Charging through $R_1=20\,\Omega$ ($\tau_1=1\,\text{ms}$), then discharging through $R_2=40\,\Omega$ ($\tau_2=2\,\text{ms}$): the discharge is twice as slow as the charge.</p>`,
R`<p><strong>التركيب.</strong> يزود مولد للترددات المنخفضة توترا مربعا: $E$ خلال نصف دور $\frac T2$، ثم $0$ خلال $\frac T2$. يشحن المكثف ثم يفرغ دوريا عبر $R$.</p>
<p><strong>اتصال التوتر.</strong> الطاقة $\frac12Cu_c^2$ لا يمكن أن تتغير لحظيا (يلزم ذلك قدرة لانهائية): <strong>$u_c$ متصل</strong> حتى عند لحظة التأرجح. أما الشدة $i=C\frac{du_c}{dt}$ <strong>فيمكن أن تكون منقطعة</strong>: تقفز من حوالي $+\frac ER$ إلى $-\frac ER$ عند كل جبهة.</p>
<p><strong>مقارنة $\frac T2$ و$\tau$.</strong></p>
<ul><li>إذا كان $\frac T2\ge5\tau$: يكون للمكثف الوقت الكافي ليشحن كليا ثم يفرغ كليا؛ ونرى المنحنيين الأسيين كاملين.</li>
<li>إذا كان $\frac T2$ من رتبة $\tau$ أو أصغر: لا ينتهي الشحن عندما يبدأ التفريغ؛ ويتذبذب $u_c$ بين قيمتين وسيطتين.</li></ul>
<p><strong>التمرين 2 من الدرس.</strong> الشحن عبر $R_1=20\,\Omega$ ($\tau_1=1\,\text{ms}$)، ثم التفريغ عبر $R_2=40\,\Omega$ ($\tau_2=2\,\text{ms}$): التفريغ أبطأ من الشحن مرتين.</p>`),
    child: L(
R`<p>Imagine qu’on ouvre et ferme le robinet à intervalles réguliers. Le niveau du seau ne peut pas sauter d’un coup : il monte et descend en douceur. Mais le débit, lui, change de sens instantanément dès qu’on bascule.</p>
<p>Si on laisse assez de temps (au moins cinq $\tau$) à chaque étape, le seau se remplit et se vide en entier. Si on bascule trop vite, il n’a jamais le temps d’être plein ni vide : le niveau fait des petites vagues au milieu.</p>`,
R`<p>Imagine opening and closing the tap at regular intervals. The bucket’s level cannot jump all at once: it rises and falls smoothly. But the flow reverses instantly as soon as you switch.</p>
<p>If you leave enough time (at least five $\tau$) at each step, the bucket fills and empties completely. If you switch too fast, it never has time to be full or empty: the level makes small waves in the middle.</p>`,
R`<p>تخيل أننا نفتح الصنبور ونغلقه على فترات منتظمة. مستوى الدلو لا يمكنه أن يقفز دفعة واحدة: يرتفع وينخفض بسلاسة. أما الصبيب فيغير منحاه فورا بمجرد التأرجح.</p>
<p>إذا تركنا وقتا كافيا (خمس مرات $\tau$ على الأقل) في كل مرحلة، يمتلئ الدلو ويفرغ كليا. وإذا تأرجحنا بسرعة كبيرة لا يجد الوقت ليمتلئ أو يفرغ: يصنع المستوى موجات صغيرة في الوسط.</p>`),
    stages: {
      understand: [
        { id: 'r13-u1', difficulty: 1, skill: L('Grandeur continue', 'The continuous quantity', 'المقدار المتصل'),
          stem: L('Au moment d’un basculement (charge → décharge), quelle grandeur est nécessairement continue ?', 'At a switch-over (charge → discharge), which quantity is necessarily continuous?', 'عند لحظة التأرجح (شحن → تفريغ)، أي مقدار متصل بالضرورة؟'),
          options: [
            ok(L(R`La tension $u_c$ aux bornes du condensateur`, R`The voltage $u_c$ across the capacitor`, R`التوتر $u_c$ بين مربطي المكثف`)),
            no(L(R`L’intensité $i$ du courant`, R`The current $i$`, R`شدة التيار $i$`), L(R`L’intensité peut sauter (de $+\frac ER$ à $-\frac ER$) ; c’est $u_c$ qui ne le peut pas.`, R`The current can jump (from $+\frac ER$ to $-\frac ER$); it is $u_c$ that cannot.`, R`الشدة يمكن أن تقفز (من $+\frac ER$ إلى $-\frac ER$)؛ $u_c$ هو الذي لا يمكنه ذلك.`), 'continuity'),
            no(L(R`La tension $u_R$ aux bornes de la résistance`, R`The voltage $u_R$ across the resistor`, R`التوتر $u_R$ بين مربطي المقاومة`), L(R`$u_R=Ri$ saute en même temps que $i$.`, R`$u_R=Ri$ jumps together with $i$.`, R`$u_R=Ri$ يقفز مع $i$.`), 'continuity'),
            no(L('La tension du générateur', 'The generator voltage', 'توتر المولد'), L('C’est précisément elle qui bascule brutalement (échelon).', 'It is exactly the one that switches abruptly (step).', 'إنه بالضبط الذي يتأرجح فجأة (رتبة).'), 'continuity')
          ], answer: 0,
          explanation: L(R`$u_c$ est continue car l’énergie $\frac12Cu_c^2$ ne peut pas varier instantanément ; $i$ et $u_R$ peuvent être discontinues.`, R`$u_c$ is continuous because the energy $\frac12Cu_c^2$ cannot change instantly; $i$ and $u_R$ can be discontinuous.`, R`$u_c$ متصل لأن الطاقة $\frac12Cu_c^2$ لا يمكن أن تتغير لحظيا؛ أما $i$ و$u_R$ فيمكن أن يكونا منقطعين.`) },
        { id: 'r13-u2', difficulty: 1, skill: L('Charge complète en créneaux', 'Full charge with a square wave', 'الشحن الكامل بإشارة مربعة'),
          stem: L(R`Avec une tension en créneaux de période $T$, quelle condition permet au condensateur de se charger complètement à chaque demi-période ?`, R`With a square voltage of period $T$, which condition lets the capacitor charge fully during each half-period?`, R`بتوتر مربع دوره $T$، أي شرط يمكن المكثف من الشحن الكامل خلال كل نصف دور؟`),
          options: [
            ok(same(R`$\dfrac T2\ge5\tau$`)),
            no(same(R`$\dfrac T2=\tau$`), L(R`Au bout de $\tau$, la charge n’est qu’à $63\,\%$.`, R`After $\tau$ the charge is only at $63\,\%$.`, R`بعد $\tau$ لا يتجاوز الشحن $63\,\%$.`), 'tau-reading'),
            no(same(R`$T\le\tau$`), L(R`Une période plus courte que $\tau$ laisse encore moins de temps pour charger.`, R`A period shorter than $\tau$ leaves even less time to charge.`, R`دور أقصر من $\tau$ يترك وقتا أقل للشحن.`), 'regime'),
            no(L('Aucune : la charge est toujours complète', 'None: the charge is always complete', 'لا شرط: الشحن دائما كامل'), L(R`Si on bascule avant $\approx5\tau$, la décharge commence avant la fin de la charge.`, R`If you switch before $\approx5\tau$, the discharge begins before the charge ends.`, R`إذا تأرجحنا قبل $\approx5\tau$ يبدأ التفريغ قبل نهاية الشحن.`), 'regime')
          ], answer: 0,
          explanation: L(R`La charge dure environ $5\tau$ ; elle est complète si chaque demi-période dure au moins $5\tau$.`, R`Charging takes about $5\tau$; it is complete if each half-period lasts at least $5\tau$.`, R`يدوم الشحن حوالي $5\tau$؛ ويكون كاملا إذا دام كل نصف دور $5\tau$ على الأقل.`) },
        { id: 'r13-u3', difficulty: 2, skill: L('Pourquoi $u_c$ est continue', 'Why $u_c$ is continuous', 'لماذا $u_c$ متصل'),
          stem: L(R`Quelle raison physique interdit à $u_c$ de sauter brusquement ?`, R`What physical reason forbids $u_c$ from jumping suddenly?`, R`ما السبب الفيزيائي الذي يمنع $u_c$ من القفز فجأة؟`),
          options: [
            ok(L(R`L’énergie stockée $\frac12Cu_c^2$ ne peut pas varier instantanément`, R`The stored energy $\frac12Cu_c^2$ cannot change instantly`, R`الطاقة المخزونة $\frac12Cu_c^2$ لا يمكن أن تتغير لحظيا`)),
            no(L('La capacité change au moment du basculement', 'The capacitance changes at the switch-over', 'السعة تتغير عند التأرجح'), L('La capacité est une caractéristique fixe du condensateur.', 'Capacitance is a fixed property of the capacitor.', 'السعة مميزة ثابتة للمكثف.'), 'capacity-def'),
            no(L('Le courant est nul au moment du basculement', 'The current is zero at the switch-over', 'التيار منعدم عند التأرجح'), L(R`Le courant est au contraire maximal (en valeur absolue) juste après le basculement.`, R`On the contrary, the current is largest (in magnitude) just after the switch-over.`, R`بالعكس، التيار قصوي (بالقيمة المطلقة) مباشرة بعد التأرجح.`), 'continuity'),
            no(L('Le générateur maintient $u_c$ constante', 'The generator keeps $u_c$ constant', 'المولد يحافظ على $u_c$ ثابتا'), L(R`Le générateur impose la tension du dipôle RC, pas celle du condensateur.`, R`The generator imposes the RC dipole’s voltage, not the capacitor’s.`, R`المولد يفرض توتر ثنائي القطب RC وليس توتر المكثف.`), 'physical-meaning')
          ], answer: 0,
          explanation: L(R`Un saut de $u_c$ serait un saut d’énergie, donc une puissance $\frac{dE_e}{dt}$ infinie, impossible.`, R`A jump in $u_c$ would be a jump in energy, hence an infinite power $\frac{dE_e}{dt}$, which is impossible.`, R`قفزة في $u_c$ تعني قفزة في الطاقة، أي قدرة $\frac{dE_e}{dt}$ لانهائية، وهذا مستحيل.`) }
      ],
      apply: [
        { id: 'r13-a1', difficulty: 2, skill: L('Fréquence maximale', 'Maximum frequency', 'التردد الأقصى'),
          stem: L(R`$R=1\,\text{k}\Omega$, $C=1\,\mu\text{F}$. Quelle fréquence maximale du créneau permet encore une charge complète à chaque demi-période ?`, R`$R=1\,\text{k}\Omega$, $C=1\,\mu\text{F}$. What is the highest square-wave frequency that still allows a full charge each half-period?`, R`$R=1\,\text{k}\Omega$ و$C=1\,\mu\text{F}$. ما التردد الأقصى للإشارة المربعة الذي يسمح بشحن كامل خلال كل نصف دور؟`),
          options: [
            ok(same(R`$f=100\,\text{Hz}$`)),
            no(same(R`$f=1\,\text{kHz}$`), L(R`$\frac1\tau=1\,\text{kHz}$ ne tient pas compte des $5\tau$ par demi-période : $T=10\tau$.`, R`$\frac1\tau=1\,\text{kHz}$ ignores the $5\tau$ per half-period: $T=10\tau$.`, R`$\frac1\tau=1\,\text{kHz}$ لا يأخذ بعين الاعتبار $5\tau$ لكل نصف دور: $T=10\tau$.`), 'regime'),
            no(same(R`$f=200\,\text{Hz}$`), L(R`$\frac{1}{5\tau}$ suppose que $5\tau$ est la période entière ; c’est la demi-période qui doit valoir $5\tau$.`, R`$\frac{1}{5\tau}$ assumes $5\tau$ is the whole period; it is the half-period that must be $5\tau$.`, R`$\frac{1}{5\tau}$ يفترض أن $5\tau$ هو الدور كاملا؛ نصف الدور هو الذي يجب أن يساوي $5\tau$.`), 'regime'),
            no(same(R`$f=100\,\text{kHz}$`), L(R`$1\,\mu\text{F}=10^{-6}\,\text{F}$ : $\tau=10^{-3}\,\text{s}$, pas $10^{-6}\,\text{s}$.`, R`$1\,\mu\text{F}=10^{-6}\,\text{F}$: $\tau=10^{-3}\,\text{s}$, not $10^{-6}\,\text{s}$.`, R`$1\,\mu\text{F}=10^{-6}\,\text{F}$: $\tau=10^{-3}\,\text{s}$ وليس $10^{-6}\,\text{s}$.`), 'units')
          ], answer: 0,
          explanation: L(R`$\tau=RC=1\,\text{ms}$ ; il faut $\frac T2\ge5\tau=5\,\text{ms}$, donc $T\ge10\,\text{ms}$ et $f\le100\,\text{Hz}$.`, R`$\tau=RC=1\,\text{ms}$; we need $\frac T2\ge5\tau=5\,\text{ms}$, so $T\ge10\,\text{ms}$ and $f\le100\,\text{Hz}$.`, R`$\tau=RC=1\,\text{ms}$؛ يلزم $\frac T2\ge5\tau=5\,\text{ms}$، إذن $T\ge10\,\text{ms}$ و$f\le100\,\text{Hz}$.`) },
        { id: 'r13-a2', difficulty: 2, skill: L('Saut de courant au basculement', 'Current jump at the switch-over', 'قفزة التيار عند التأرجح'),
          stem: L(R`Le condensateur est complètement chargé sous $E=6\,\text{V}$ quand le créneau passe à $0$ ; $R=1\,\text{k}\Omega$. Comment varie $i$ au basculement ?`, R`The capacitor is fully charged at $E=6\,\text{V}$ when the square wave drops to $0$; $R=1\,\text{k}\Omega$. How does $i$ change at the switch-over?`, R`المكثف مشحون كليا تحت $E=6\,\text{V}$ عندما تنزل الإشارة المربعة إلى $0$؛ $R=1\,\text{k}\Omega$. كيف تتغير $i$ عند التأرجح؟`),
          options: [
            ok(L(R`Elle saute de $0$ à $-6\,\text{mA}$`, R`It jumps from $0$ to $-6\,\text{mA}$`, R`تقفز من $0$ إلى $-6\,\text{mA}$`)),
            no(L(R`Elle reste nulle, car $u_c$ est continue`, R`It stays zero, because $u_c$ is continuous`, R`تبقى منعدمة لأن $u_c$ متصل`), L(R`$u_c$ est continue, mais $u_R=-u_c$ saute à $-6\,\text{V}$ : le courant aussi.`, R`$u_c$ is continuous, but $u_R=-u_c$ jumps to $-6\,\text{V}$: so does the current.`, R`$u_c$ متصل، لكن $u_R=-u_c$ يقفز إلى $-6\,\text{V}$: وكذلك التيار.`), 'continuity'),
            no(L(R`Elle saute de $0$ à $+6\,\text{mA}$`, R`It jumps from $0$ to $+6\,\text{mA}$`, R`تقفز من $0$ إلى $+6\,\text{mA}$`), L('En décharge, le courant circule dans l’autre sens : il est négatif.', 'During discharge the current flows the other way: it is negative.', 'أثناء التفريغ يمر التيار في المنحى الآخر: إنه سالب.'), 'current-sign'),
            no(L(R`Elle décroît progressivement de $6\,\text{mA}$ à $0$`, R`It decreases gradually from $6\,\text{mA}$ to $0$`, R`تتناقص تدريجيا من $6\,\text{mA}$ إلى $0$`), L(R`À la fin de la charge complète, le courant était déjà nul ; il saute au basculement.`, R`At the end of a full charge the current was already zero; it jumps at the switch-over.`, R`في نهاية الشحن الكامل كان التيار منعدما أصلا؛ ويقفز عند التأرجح.`), 'regime')
          ], answer: 0,
          explanation: L(R`Juste avant : régime permanent, $i=0$. Juste après : $u_c=6\,\text{V}$ (continue), $u_R=-6\,\text{V}$ et $i=\frac{-6}{1000}=-6\,\text{mA}$.`, R`Just before: steady state, $i=0$. Just after: $u_c=6\,\text{V}$ (continuous), $u_R=-6\,\text{V}$ and $i=\frac{-6}{1000}=-6\,\text{mA}$.`, R`مباشرة قبل: نظام دائم، $i=0$. مباشرة بعد: $u_c=6\,\text{V}$ (متصل)، $u_R=-6\,\text{V}$ و$i=\frac{-6}{1000}=-6\,\text{mA}$.`) }
      ],
      mastery: [
        { id: 'r13-m1', difficulty: 3, skill: L('Lire l’exercice 2', 'Reading exercise 2', 'قراءة التمرين 2'),
          stem: L(R`Exercice 2 : charge sous $6\,\text{V}$ avec $\tau_1=1\,\text{ms}$, puis à $t_1=5\,\text{ms}$ décharge avec $\tau_2=2\,\text{ms}$. Que vaut $u_c$ à $t=7\,\text{ms}$ ?`, R`Exercise 2: charge at $6\,\text{V}$ with $\tau_1=1\,\text{ms}$, then at $t_1=5\,\text{ms}$ discharge with $\tau_2=2\,\text{ms}$. What is $u_c$ at $t=7\,\text{ms}$?`, R`التمرين 2: شحن تحت $6\,\text{V}$ مع $\tau_1=1\,\text{ms}$، ثم عند $t_1=5\,\text{ms}$ تفريغ مع $\tau_2=2\,\text{ms}$. ما قيمة $u_c$ عند $t=7\,\text{ms}$؟`),
          options: [
            ok(N(R`$u_c\approx2{,}2\,\text{V}$`)),
            no(N(R`$u_c\approx0{,}81\,\text{V}$`), L(R`$6e^{-2}$ utilise $\tau_1$ ; la décharge se fait avec $\tau_2=2\,\text{ms}$, soit $\frac{t-t_1}{\tau_2}=1$.`, R`$6e^{-2}$ uses $\tau_1$; the discharge uses $\tau_2=2\,\text{ms}$, i.e. $\frac{t-t_1}{\tau_2}=1$.`, R`$6e^{-2}$ تستعمل $\tau_1$؛ التفريغ يتم بـ $\tau_2=2\,\text{ms}$ أي $\frac{t-t_1}{\tau_2}=1$.`), 'tau-reading'),
            no(N(R`$u_c\approx0{,}18\,\text{V}$`), L(R`Le temps se compte depuis le début de la décharge, $t-t_1=2\,\text{ms}$, pas depuis $t=0$.`, R`Time is counted from the start of the discharge, $t-t_1=2\,\text{ms}$, not from $t=0$.`, R`يحسب الزمن ابتداء من بداية التفريغ $t-t_1=2\,\text{ms}$ وليس من $t=0$.`), 'solution-form'),
            no(N(R`$u_c\approx3{,}8\,\text{V}$`), L(R`$6(1-e^{-1})$ est une charge ; ici le condensateur se décharge.`, R`$6(1-e^{-1})$ is a charge; here the capacitor is discharging.`, R`$6(1-e^{-1})$ شحن؛ هنا المكثف يفرغ.`), 'solution-form')
          ], answer: 0,
          explanation: L(R`À $t_1=5\,\text{ms}=5\tau_1$, le condensateur est chargé ($\approx6\,\text{V}$). Puis $u_c=6\,e^{-(t-t_1)/\tau_2}$ : à $7\,\text{ms}$, $6\,e^{-1}\approx2{,}2\,\text{V}$.`, R`At $t_1=5\,\text{ms}=5\tau_1$, the capacitor is charged ($\approx6\,\text{V}$). Then $u_c=6\,e^{-(t-t_1)/\tau_2}$: at $7\,\text{ms}$, $6\,e^{-1}\approx2.2\,\text{V}$.`, R`عند $t_1=5\,\text{ms}=5\tau_1$ يكون المكثف مشحونا ($\approx6\,\text{V}$). ثم $u_c=6\,e^{-(t-t_1)/\tau_2}$: عند $7\,\text{ms}$ نجد $6\,e^{-1}\approx2{,}2\,\text{V}$.`) },
        { id: 'r13-m2', difficulty: 3, skill: L('Créneau trop rapide', 'A square wave that is too fast', 'إشارة مربعة سريعة جدا'),
          stem: L(R`On augmente la fréquence du créneau jusqu’à $\frac T2\ll\tau$. Comment évolue $u_c$ ?`, R`The square-wave frequency is raised until $\frac T2\ll\tau$. How does $u_c$ behave?`, R`نرفع تردد الإشارة المربعة حتى $\frac T2\ll\tau$. كيف يتطور $u_c$؟`),
          options: [
            ok(L(R`Elle n’a le temps ni de monter à $E$ ni de redescendre à $0$ : elle oscille faiblement autour d’une valeur intermédiaire`, R`It has time neither to rise to $E$ nor to fall to $0$: it swings slightly around an intermediate value`, R`لا يجد الوقت ليرتفع إلى $E$ ولا لينزل إلى $0$: يتذبذب قليلا حول قيمة وسيطة`)),
            no(L(R`Elle reproduit exactement le créneau`, R`It reproduces the square wave exactly`, R`يعيد إنتاج الإشارة المربعة بالضبط`), L(R`$u_c$ est continue : elle ne peut pas suivre des sauts instantanés.`, R`$u_c$ is continuous: it cannot follow instant jumps.`, R`$u_c$ متصل: لا يمكنه تتبع القفزات اللحظية.`), 'continuity'),
            no(L(R`Elle reste nulle`, R`It stays at zero`, R`يبقى منعدما`), L(R`Chaque demi-période apporte un peu de charge : $u_c$ s’établit autour d’une valeur non nulle.`, R`Each half-period adds a little charge: $u_c$ settles around a non-zero value.`, R`كل نصف دور يضيف قليلا من الشحنة: يستقر $u_c$ حول قيمة غير منعدمة.`), 'regime'),
            no(L(R`Elle atteint $E$ plus vite`, R`It reaches $E$ faster`, R`يبلغ $E$ بسرعة أكبر`), L(R`La rapidité de charge est fixée par $\tau=RC$, pas par la fréquence du générateur.`, R`The charging speed is set by $\tau=RC$, not by the generator frequency.`, R`سرعة الشحن تحددها $\tau=RC$ وليس تردد المولد.`), 'physical-meaning')
          ], answer: 0,
          explanation: L(R`Avec $\frac T2\ll\tau$, chaque phase ne change $u_c$ que d’une petite fraction ; $u_c$ fait de petites dents de scie autour d’une valeur intermédiaire ($\frac E2$ si charge et décharge ont le même $\tau$).`, R`With $\frac T2\ll\tau$, each phase changes $u_c$ by only a small fraction; $u_c$ makes small saw-teeth around an intermediate value ($\frac E2$ if charge and discharge share the same $\tau$).`, R`مع $\frac T2\ll\tau$ لا تغير كل مرحلة $u_c$ إلا بجزء صغير؛ ويرسم $u_c$ أسنانا صغيرة حول قيمة وسيطة ($\frac E2$ إذا كان للشحن والتفريغ نفس $\tau$).`) }
      ]
    }
  };

  /* ───────── r14 · Énergie ───────── */
  S.concepts.r14 = {
    sci: L(
R`<p><strong>Énergie emmagasinée.</strong> Un condensateur de capacité $C$, sous la tension $u_c$, emmagasine l’énergie électrique</p>
<p>$$E_e=\frac12\,C\,u_c^2=\frac{q^2}{2C}\qquad(\text{en joules}).$$</p>
<p><strong>D’où vient le facteur $\frac12$ ?</strong> La puissance reçue est $p=u_c\,i=u_c\,C\frac{du_c}{dt}=\frac{d}{dt}\left(\frac12Cu_c^2\right)$ : l’énergie reçue de $0$ à $U$ est $\frac12CU^2$.</p>
<p><strong>Effet Joule.</strong> Pendant la charge ou la décharge, le conducteur ohmique transforme de l’énergie électrique en chaleur : $p_J=R\,i^2$. Lors d’une décharge complète, toute l’énergie $\frac12CU^2$ du condensateur est dissipée dans $R$. Entre deux tensions $U_1$ et $U_2$ :</p>
<p>$$E_J=\frac12\,C\left(U_1^2-U_2^2\right),\qquad P_{moy}=\frac{E_J}{\Delta t}.$$</p>
<p><strong>Exercice 4 du cours (supercondensateur).</strong> $C=1800\,\text{F}$ chargé à courant constant $I=100\,\text{A}$ jusqu’à $U_1=2\,\text{V}$ : $t_1=\frac{CU_1}{I}=36\,\text{s}$ et $E_e=\frac12\times1800\times2^2=3600\,\text{J}$. Décharge dans $R=2\,\Omega$ ($\tau=3600\,\text{s}$) jusqu’à $U_2=1{,}5\,\text{V}$ : $E_J=\frac12\times1800\times(4-2{,}25)=1575\,\text{J}$.</p>`,
R`<p><strong>Stored energy.</strong> A capacitor of capacitance $C$ at voltage $u_c$ stores the electrical energy</p>
<p>$$E_e=\frac12\,C\,u_c^2=\frac{q^2}{2C}\qquad(\text{in joules}).$$</p>
<p><strong>Where does the $\frac12$ come from?</strong> The power received is $p=u_c\,i=u_c\,C\frac{du_c}{dt}=\frac{d}{dt}\left(\frac12Cu_c^2\right)$: the energy received from $0$ to $U$ is $\frac12CU^2$.</p>
<p><strong>Joule effect.</strong> During charging or discharging, the resistor turns electrical energy into heat: $p_J=R\,i^2$. In a complete discharge, all the capacitor’s energy $\frac12CU^2$ is dissipated in $R$. Between two voltages $U_1$ and $U_2$:</p>
<p>$$E_J=\frac12\,C\left(U_1^2-U_2^2\right),\qquad P_{avg}=\frac{E_J}{\Delta t}.$$</p>
<p><strong>Exercise 4 of the course (supercapacitor).</strong> $C=1800\,\text{F}$ charged at constant current $I=100\,\text{A}$ up to $U_1=2\,\text{V}$: $t_1=\frac{CU_1}{I}=36\,\text{s}$ and $E_e=\frac12\times1800\times2^2=3600\,\text{J}$. Discharge through $R=2\,\Omega$ ($\tau=3600\,\text{s}$) down to $U_2=1.5\,\text{V}$: $E_J=\frac12\times1800\times(4-2.25)=1575\,\text{J}$.</p>`,
R`<p><strong>الطاقة المخزونة.</strong> يخزن مكثف سعته $C$ تحت التوتر $u_c$ الطاقة الكهربائية</p>
<p>$$E_e=\frac12\,C\,u_c^2=\frac{q^2}{2C}\qquad(\text{بالجول}).$$</p>
<p><strong>من أين يأتي المعامل $\frac12$؟</strong> القدرة المكتسبة هي $p=u_c\,i=u_c\,C\frac{du_c}{dt}=\frac{d}{dt}\left(\frac12Cu_c^2\right)$: الطاقة المكتسبة من $0$ إلى $U$ هي $\frac12CU^2$.</p>
<p><strong>مفعول جول.</strong> أثناء الشحن أو التفريغ يحول الموصل الأومي الطاقة الكهربائية إلى حرارة: $p_J=R\,i^2$. خلال تفريغ كامل تتبدد كل طاقة المكثف $\frac12CU^2$ في $R$. وبين توترين $U_1$ و$U_2$:</p>
<p>$$E_J=\frac12\,C\left(U_1^2-U_2^2\right),\qquad P_{moy}=\frac{E_J}{\Delta t}.$$</p>
<p><strong>التمرين 4 من الدرس (مكثف فائق).</strong> $C=1800\,\text{F}$ يشحن بتيار ثابت $I=100\,\text{A}$ حتى $U_1=2\,\text{V}$: $t_1=\frac{CU_1}{I}=36\,\text{s}$ و$E_e=\frac12\times1800\times2^2=3600\,\text{J}$. ثم يفرغ في $R=2\,\Omega$ ($\tau=3600\,\text{s}$) حتى $U_2=1{,}5\,\text{V}$: $E_J=\frac12\times1800\times(4-2{,}25)=1575\,\text{J}$.</p>`),
    child: L(
R`<p>Un condensateur chargé, c’est comme un ressort comprimé : il garde de l’énergie, prête à être rendue. Plus la tension est grande, plus il en garde, et <em>beaucoup</em> plus : doubler la tension multiplie l’énergie par quatre (à cause du carré).</p>
<p>Quand il se vide à travers une résistance, cette énergie ne disparaît pas : elle chauffe la résistance (effet Joule), comme les freins d’un vélo qui chauffent en ralentissant.</p>`,
R`<p>A charged capacitor is like a compressed spring: it holds energy, ready to give back. The higher the voltage, the more it holds, and <em>much</em> more: doubling the voltage multiplies the energy by four (because of the square).</p>
<p>When it empties through a resistor, that energy does not vanish: it heats the resistor (Joule effect), like bike brakes heating up as they slow you down.</p>`,
R`<p>المكثف المشحون يشبه نابضا مضغوطا: يحتفظ بطاقة جاهزة للإرجاع. كلما كان التوتر أكبر احتفظ بطاقة أكبر، و<em>أكبر بكثير</em>: مضاعفة التوتر تضرب الطاقة في أربعة (بسبب المربع).</p>
<p>عندما يفرغ عبر مقاومة لا تختفي هذه الطاقة: إنها تسخن المقاومة (مفعول جول)، مثل فرامل الدراجة التي تسخن وهي تبطئ.</p>`),
    stages: {
      understand: [
        { id: 'r14-u1', difficulty: 1, skill: L('Énergie emmagasinée', 'Stored energy', 'الطاقة المخزونة'),
          stem: L(R`Quelle est l’énergie emmagasinée par un condensateur de capacité $C$ sous la tension $u_c$ ?`, R`What energy does a capacitor of capacitance $C$ store at voltage $u_c$?`, R`ما الطاقة التي يخزنها مكثف سعته $C$ تحت التوتر $u_c$؟`),
          options: [
            ok(same(R`$E_e=\dfrac12\,C\,u_c^2$`)),
            no(same(R`$E_e=C\,u_c^2$`), L(R`Il manque le facteur $\frac12$, qui vient de l’intégration de $Cu\,du$.`, R`The $\frac12$ factor is missing; it comes from integrating $Cu\,du$.`, R`ينقص المعامل $\frac12$ الذي يأتي من تكامل $Cu\,du$.`), 'energy-formula'),
            no(same(R`$E_e=\dfrac12\,C\,u_c$`), L(R`$Cu_c$ est une charge : $\frac12Cu_c$ s’exprimerait en coulombs, pas en joules.`, R`$Cu_c$ is a charge: $\frac12Cu_c$ would be in coulombs, not joules.`, R`$Cu_c$ شحنة: $\frac12Cu_c$ يقاس بالكولوم وليس بالجول.`), 'energy-formula'),
            no(same(R`$E_e=\dfrac12\,C^2\,u_c$`), L(R`Ni les unités ni la dérivation ne donnent $C^2$ : c’est la tension qui est au carré.`, R`Neither the units nor the derivation give $C^2$: it is the voltage that is squared.`, R`لا الوحدات ولا الاشتقاق يعطيان $C^2$: التوتر هو المربع.`), 'energy-formula')
          ], answer: 0,
          explanation: L(R`$E_e=\frac12Cu_c^2=\frac{q^2}{2C}$, en joules.`, R`$E_e=\frac12Cu_c^2=\frac{q^2}{2C}$, in joules.`, R`$E_e=\frac12Cu_c^2=\frac{q^2}{2C}$ بالجول.`) },
        { id: 'r14-u2', difficulty: 1, skill: L('Énergie en fonction de $q$', 'Energy in terms of $q$', 'الطاقة بدلالة $q$'),
          stem: L(R`Exprimée avec la charge $q$, l’énergie emmagasinée vaut :`, R`Written with the charge $q$, the stored energy is:`, R`بدلالة الشحنة $q$، تساوي الطاقة المخزونة:`),
          options: [
            ok(same(R`$E_e=\dfrac{q^2}{2C}$`)),
            no(same(R`$E_e=\dfrac{q^2C}{2}$`), L(R`Avec $u_c=\frac qC$ : $\frac12C\frac{q^2}{C^2}=\frac{q^2}{2C}$ ; $C$ est au dénominateur.`, R`With $u_c=\frac qC$: $\frac12C\frac{q^2}{C^2}=\frac{q^2}{2C}$; $C$ goes in the denominator.`, R`مع $u_c=\frac qC$: $\frac12C\frac{q^2}{C^2}=\frac{q^2}{2C}$؛ $C$ في المقام.`), 'algebra'),
            no(same(R`$E_e=\dfrac{q}{2C}$`), L(R`$\frac qC$ est une tension : l’énergie fait intervenir $q^2$.`, R`$\frac qC$ is a voltage: the energy involves $q^2$.`, R`$\frac qC$ توتر: الطاقة تتضمن $q^2$.`), 'energy-formula'),
            no(same(R`$E_e=\dfrac12\,q\,C$`), L(R`Les unités ne conviennent pas : $\text{C}\cdot\text{F}$ n’est pas un joule.`, R`The units do not work: $\text{C}\cdot\text{F}$ is not a joule.`, R`الوحدات غير ملائمة: $\text{C}\cdot\text{F}$ ليس جولا.`), 'units')
          ], answer: 0,
          explanation: L(R`$u_c=\frac qC$, donc $\frac12Cu_c^2=\frac12C\frac{q^2}{C^2}=\frac{q^2}{2C}$.`, R`$u_c=\frac qC$, so $\frac12Cu_c^2=\frac12C\frac{q^2}{C^2}=\frac{q^2}{2C}$.`, R`$u_c=\frac qC$، إذن $\frac12Cu_c^2=\frac12C\frac{q^2}{C^2}=\frac{q^2}{2C}$.`) },
        { id: 'r14-u3', difficulty: 2, skill: L('Où va l’énergie', 'Where the energy goes', 'أين تذهب الطاقة'),
          stem: L('Pendant une décharge complète dans un conducteur ohmique, que devient l’énergie du condensateur ?', 'During a complete discharge through a resistor, what happens to the capacitor’s energy?', 'خلال تفريغ كامل في موصل أومي، ماذا يحدث لطاقة المكثف؟'),
          options: [
            ok(L('Elle est dissipée en chaleur par effet Joule dans le conducteur ohmique', 'It is dissipated as heat by the Joule effect in the resistor', 'تتبدد على شكل حرارة بمفعول جول في الموصل الأومي')),
            no(L('Elle est rendue au générateur', 'It is returned to the generator', 'ترجع إلى المولد'), L('Pendant la décharge, le générateur n’est plus dans le circuit.', 'During the discharge the generator is no longer in the circuit.', 'أثناء التفريغ لا يوجد المولد في الدارة.'), 'physical-meaning'),
            no(L('Elle reste stockée dans le diélectrique', 'It stays stored in the dielectric', 'تبقى مخزونة في العازل'), L(R`En fin de décharge, $u_c=0$, donc $E_e=\frac12Cu_c^2=0$ : rien ne reste.`, R`At the end of the discharge $u_c=0$, so $E_e=\frac12Cu_c^2=0$: nothing remains.`, R`في نهاية التفريغ $u_c=0$، إذن $E_e=\frac12Cu_c^2=0$: لا يبقى شيء.`), 'energy-formula'),
            no(L('Elle disparaît : l’énergie n’est pas conservée dans un circuit', 'It vanishes: energy is not conserved in a circuit', 'تختفي: الطاقة لا تنحفظ في الدارة'), L('L’énergie se conserve toujours : elle change de forme (électrique → thermique).', 'Energy is always conserved: it changes form (electrical → thermal).', 'الطاقة تنحفظ دائما: تغير شكلها (كهربائية ← حرارية).'), 'physical-meaning')
          ], answer: 0,
          explanation: L(R`Le conducteur ohmique reçoit la puissance $Ri^2>0$ et la transforme en chaleur : au total, $\frac12CU^2$ est dissipée.`, R`The resistor receives the power $Ri^2>0$ and turns it into heat: in total, $\frac12CU^2$ is dissipated.`, R`يتلقى الموصل الأومي القدرة $Ri^2>0$ ويحولها إلى حرارة: في المجموع تتبدد $\frac12CU^2$.`) }
      ],
      apply: [
        { id: 'r14-a1', difficulty: 2, skill: L('Calculer $E_e$', 'Computing $E_e$', 'حساب $E_e$'),
          stem: L(R`$C=100\,\mu\text{F}$, $u_c=12\,\text{V}$. Que vaut l’énergie emmagasinée ?`, R`$C=100\,\mu\text{F}$, $u_c=12\,\text{V}$. What is the stored energy?`, R`$C=100\,\mu\text{F}$ و$u_c=12\,\text{V}$. ما قيمة الطاقة المخزونة؟`),
          options: [
            ok(N(R`$E_e=7{,}2\,\text{mJ}$`)),
            no(N(R`$E_e=14{,}4\,\text{mJ}$`), L(R`Le facteur $\frac12$ a été oublié.`, R`The $\frac12$ factor was left out.`, R`نسينا المعامل $\frac12$.`), 'energy-formula'),
            no(N(R`$E_e=0{,}6\,\text{mJ}$`), L(R`$\frac12CU$ (sans le carré) donne $0{,}6\,\text{mJ}$ ; la tension doit être au carré.`, R`$\frac12CU$ (no square) gives $0.6\,\text{mJ}$; the voltage must be squared.`, R`$\frac12CU$ (دون مربع) يعطي $0{,}6\,\text{mJ}$؛ يجب تربيع التوتر.`), 'energy-formula'),
            no(same(R`$E_e=7200\,\text{J}$`), L(R`$100\,\mu\text{F}=10^{-4}\,\text{F}$ : il faut convertir avant de calculer.`, R`$100\,\mu\text{F}=10^{-4}\,\text{F}$: convert before computing.`, R`$100\,\mu\text{F}=10^{-4}\,\text{F}$: يجب التحويل قبل الحساب.`), 'units')
          ], answer: 0,
          explanation: L(R`$E_e=\frac12\times10^{-4}\times12^2=\frac12\times10^{-4}\times144=7{,}2\times10^{-3}\,\text{J}$.`, R`$E_e=\frac12\times10^{-4}\times12^2=\frac12\times10^{-4}\times144=7.2\times10^{-3}\,\text{J}$.`, R`$E_e=\frac12\times10^{-4}\times12^2=\frac12\times10^{-4}\times144=7{,}2\times10^{-3}\,\text{J}$.`) },
        { id: 'r14-a2', difficulty: 2, skill: L('Charge à courant constant (exercice 4)', 'Charging at constant current (exercise 4)', 'الشحن بتيار ثابت (التمرين 4)'),
          stem: L(R`Un supercondensateur $C=1800\,\text{F}$ est chargé par un courant constant $I=100\,\text{A}$. Au bout de combien de temps $u_c$ atteint-elle $U_1=2\,\text{V}$ ?`, R`A supercapacitor $C=1800\,\text{F}$ is charged by a constant current $I=100\,\text{A}$. After how long does $u_c$ reach $U_1=2\,\text{V}$?`, R`مكثف فائق $C=1800\,\text{F}$ يشحن بتيار ثابت $I=100\,\text{A}$. بعد كم من الزمن يبلغ $u_c$ القيمة $U_1=2\,\text{V}$؟`),
          options: [
            ok(same(R`$t_1=36\,\text{s}$`)),
            no(same(R`$t_1=3600\,\text{s}$`), L(R`$3600\,\text{s}$ est la constante de temps $RC$ de la décharge ; ici la charge est à courant constant.`, R`$3600\,\text{s}$ is the discharge time constant $RC$; here the charge is at constant current.`, R`$3600\,\text{s}$ هي ثابتة الزمن $RC$ للتفريغ؛ هنا الشحن بتيار ثابت.`), 'tau-formula'),
            no(N(R`$t_1\approx0{,}11\,\text{s}$`), L(R`$\frac{2\times100}{1800}$ est inversé : $q=It$ donne $t=\frac{CU_1}{I}$.`, R`$\frac{2\times100}{1800}$ is upside down: $q=It$ gives $t=\frac{CU_1}{I}$.`, R`$\frac{2\times100}{1800}$ مقلوب: $q=It$ تعطي $t=\frac{CU_1}{I}$.`), 'algebra'),
            no(same(R`$t_1=18\,\text{s}$`), L(R`$\frac{1800}{100}=18$ est le temps pour gagner $1\,\text{V}$ ; il en faut $2$.`, R`$\frac{1800}{100}=18$ is the time to gain $1\,\text{V}$; we need $2$.`, R`$\frac{1800}{100}=18$ هو الزمن اللازم لربح $1\,\text{V}$؛ ونحتاج $2$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`À courant constant, $q=I\,t$ ; or $q=CU_1$, donc $t_1=\frac{CU_1}{I}=\frac{1800\times2}{100}=36\,\text{s}$.`, R`At constant current, $q=I\,t$; and $q=CU_1$, so $t_1=\frac{CU_1}{I}=\frac{1800\times2}{100}=36\,\text{s}$.`, R`بتيار ثابت $q=I\,t$؛ و$q=CU_1$، إذن $t_1=\frac{CU_1}{I}=\frac{1800\times2}{100}=36\,\text{s}$.`) }
      ],
      mastery: [
        { id: 'r14-m1', difficulty: 3, skill: L('Énergie dissipée entre deux tensions', 'Energy dissipated between two voltages', 'الطاقة المبددة بين توترين'),
          stem: N(R`Exercice 4 : $C=1800\,\text{F}$ se décharge dans $R$ de $U_1=2\,\text{V}$ à $U_2=1{,}5\,\text{V}$. Quelle énergie est dissipée par effet Joule ?`),
          options: [
            ok(same(R`$E_J=1575\,\text{J}$`)),
            no(same(R`$E_J=225\,\text{J}$`), L(R`$\frac12C(U_1-U_2)^2$ : on soustrait les énergies, pas les tensions avant de mettre au carré.`, R`$\frac12C(U_1-U_2)^2$: subtract the energies, not the voltages before squaring.`, R`$\frac12C(U_1-U_2)^2$: نطرح الطاقات وليس التوترات قبل التربيع.`), 'energy-formula'),
            no(same(R`$E_J=3600\,\text{J}$`), L(R`$3600\,\text{J}$ serait l’énergie d’une décharge <em>complète</em> ; ici il reste $1{,}5\,\text{V}$.`, R`$3600\,\text{J}$ would be a <em>complete</em> discharge; here $1.5\,\text{V}$ is left.`, R`$3600\,\text{J}$ تكون طاقة تفريغ <em>كامل</em>؛ هنا يبقى $1{,}5\,\text{V}$.`), 'energy-formula'),
            no(same(R`$E_J=2025\,\text{J}$`), L(R`$2025\,\text{J}$ est l’énergie qui <em>reste</em> à $1{,}5\,\text{V}$, pas celle qui a été dissipée.`, R`$2025\,\text{J}$ is the energy <em>left</em> at $1.5\,\text{V}$, not the energy dissipated.`, R`$2025\,\text{J}$ هي الطاقة <em>المتبقية</em> عند $1{,}5\,\text{V}$ وليست الطاقة المبددة.`), 'energy-formula')
          ], answer: 0,
          explanation: L(R`$E_J=\frac12C\left(U_1^2-U_2^2\right)=900\times(4-2{,}25)=1575\,\text{J}$.`, R`$E_J=\frac12C\left(U_1^2-U_2^2\right)=900\times(4-2.25)=1575\,\text{J}$.`, R`$E_J=\frac12C\left(U_1^2-U_2^2\right)=900\times(4-2{,}25)=1575\,\text{J}$.`) },
        { id: 'r14-m2', difficulty: 3, skill: L('Doubler la tension', 'Doubling the voltage', 'مضاعفة التوتر'),
          stem: L('On double la tension de charge d’un condensateur. Son énergie emmagasinée est :', 'The charging voltage of a capacitor is doubled. Its stored energy is:', 'نضاعف توتر شحن مكثف. طاقته المخزونة:'),
          options: [
            ok(L('multipliée par 4', 'multiplied by 4', 'تضرب في 4')),
            no(L('multipliée par 2', 'multiplied by 2', 'تضرب في 2'), L(R`C’est la charge $q=Cu$ qui double ; l’énergie dépend de $u^2$.`, R`It is the charge $q=Cu$ that doubles; the energy depends on $u^2$.`, R`الشحنة $q=Cu$ هي التي تتضاعف؛ الطاقة تتعلق بـ $u^2$.`), 'energy-formula'),
            no(L('inchangée', 'unchanged', 'لا تتغير'), L(R`Seule la capacité est inchangée ; $E_e=\frac12Cu^2$ dépend de $u$.`, R`Only the capacitance is unchanged; $E_e=\frac12Cu^2$ depends on $u$.`, R`السعة وحدها لا تتغير؛ $E_e=\frac12Cu^2$ تتعلق بـ $u$.`), 'capacity-def'),
            no(L('divisée par 2', 'halved', 'تقسم على 2'), L('Plus de tension, c’est plus d’énergie, pas moins.', 'More voltage means more energy, not less.', 'توتر أكبر يعني طاقة أكبر وليس أقل.'), 'physical-meaning')
          ], answer: 0,
          explanation: L(R`$E_e'=\frac12C(2u)^2=4\times\frac12Cu^2=4E_e$.`, R`$E_e'=\frac12C(2u)^2=4\times\frac12Cu^2=4E_e$.`, R`$E_e'=\frac12C(2u)^2=4\times\frac12Cu^2=4E_e$.`) }
      ]
    }
  };
})(window.SUITES);
