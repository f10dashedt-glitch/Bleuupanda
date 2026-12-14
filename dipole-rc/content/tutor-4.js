/* Le dipôle RC · "Je ne comprends pas" tutor help, part 4: r13–r14 and the three challenges.
   Uses S.tutorAdd from tutor-1.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const N = (s) => L(s, s.replace(/\{,\}/g, '.'), s);
  const add = S.tutorAdd;
  const M = {
    cont: L(R`Principe : $u_c$ (donc $q$ et l’énergie $\frac12Cu_c^2$) est continue, car une variation instantanée demanderait une puissance infinie. $i=C\frac{du_c}{dt}$ dépend de la pente, qui peut changer brusquement. Comparer $\frac T2$ à $5\tau$ dit si le condensateur a le temps de se charger ou se décharger complètement.`, R`Principle: $u_c$ (so $q$ and the energy $\frac12Cu_c^2$) is continuous, because an instant change would require infinite power. $i=C\frac{du_c}{dt}$ depends on the slope, which can change abruptly. Comparing $\frac T2$ with $5\tau$ tells whether the capacitor has time to fully charge or discharge.`, R`مبدأ: $u_c$ (إذن $q$ والطاقة $\frac12Cu_c^2$) متصل، لأن تغيرا لحظيا يتطلب قدرة لانهائية. $i=C\frac{du_c}{dt}$ تتعلق بالميل الذي يمكن أن يتغير فجأة. مقارنة $\frac T2$ بـ $5\tau$ تبين هل للمكثف الوقت ليشحن أو يفرغ كليا.`),
    en: L(R`Loi : $E_e=\frac12Cu_c^2=\frac{q^2}{2C}$, en joules, avec $C$ en farads et $u_c$ en volts. L’énergie dépend du <em>carré</em> de la tension. L’énergie perdue par le condensateur est dissipée par effet Joule dans la résistance ($E_J=\frac12C(U_1^2-U_2^2)$).`, R`Law: $E_e=\frac12Cu_c^2=\frac{q^2}{2C}$, in joules, with $C$ in farads and $u_c$ in volts. The energy depends on the <em>square</em> of the voltage. Energy lost by the capacitor is dissipated by the Joule effect in the resistor ($E_J=\frac12C(U_1^2-U_2^2)$).`, R`قانون: $E_e=\frac12Cu_c^2=\frac{q^2}{2C}$ بالجول، مع $C$ بالفاراد و$u_c$ بالفولط. الطاقة تتعلق <em>بمربع</em> التوتر. والطاقة التي يفقدها المكثف تتبدد بمفعول جول في المقاومة ($E_J=\frac12C(U_1^2-U_2^2)$).`),
    ch1: L(R`Démarche : (1) écrire la maille et l’équation différentielle ; (2) lire $\tau$ sur la courbe ($0{,}63E$) ; (3) en déduire $C=\frac\tau R$ ; (4) contrôler les unités et l’ordre de grandeur ($5\tau$ pour la durée de charge).`, R`Approach: (1) write the loop and the differential equation; (2) read $\tau$ on the curve ($0.63E$); (3) deduce $C=\frac\tau R$; (4) check units and orders of magnitude ($5\tau$ for the charging time).`, R`المنهجية: (1) كتابة الحلقة والمعادلة التفاضلية؛ (2) قراءة $\tau$ على المنحنى ($0{,}63E$)؛ (3) استنتاج $C=\frac\tau R$؛ (4) مراقبة الوحدات ورتب القدر ($5\tau$ لمدة الشحن).`),
    ch2: L(R`Démarche : chaque phase a sa propre constante de temps ($\tau_1=R_1C$ pour la charge, $\tau_2=R_2C$ pour la décharge) et son propre instant de départ ; au basculement, on utilise la continuité de $u_C$ pour raccorder les deux phases.`, R`Approach: each phase has its own time constant ($\tau_1=R_1C$ for the charge, $\tau_2=R_2C$ for the discharge) and its own start time; at the switch-over, continuity of $u_C$ links the two phases.`, R`المنهجية: لكل مرحلة ثابتة زمنها ($\tau_1=R_1C$ للشحن و$\tau_2=R_2C$ للتفريغ) ولحظة انطلاقها؛ وعند التأرجح نستعمل اتصال $u_C$ لربط المرحلتين.`),
    ch3: L(R`Démarche : distinguer les deux régimes. Charge à <em>courant</em> constant : $q=It$, $u$ linéaire. Décharge dans $R$ : exponentielle avec $\tau=RC$. L’énergie se calcule par $\frac12Cu^2$ à chaque instant, et ce que perd le condensateur part en chaleur dans $R$.`, R`Approach: tell the two regimes apart. Charging at constant <em>current</em>: $q=It$, $u$ linear. Discharging through $R$: exponential with $\tau=RC$. Energy is $\frac12Cu^2$ at each instant, and what the capacitor loses goes into heat in $R$.`, R`المنهجية: التمييز بين النظامين. الشحن <em>بتيار</em> ثابت: $q=It$ و$u$ خطي. التفريغ في $R$: أسي مع $\tau=RC$. الطاقة تحسب بـ $\frac12Cu^2$ في كل لحظة، وما يفقده المكثف يتحول إلى حرارة في $R$.`)
  };

  /* ───── r13 ───── */
  add('r13-u2',
    [L(R`Combien de temps faut-il pour qu’une charge soit pratiquement complète ?`, R`How long does a charge take to be practically complete?`, R`كم من الزمن يلزم ليكون الشحن كاملا عمليا؟`),
     L(R`Pendant une période $T$, la charge ne dispose que d’une demi-période.`, R`Within a period $T$, the charge only has half a period.`, R`خلال دور $T$ لا يتوفر الشحن إلا على نصف دور.`)],
    [[L('durée nécessaire', 'time needed', 'المدة اللازمة'), L(R`Après environ $5\tau$, $u_c$ est à plus de $99\,\%$ de $E$.`, R`After about $5\tau$, $u_c$ is above $99\,\%$ of $E$.`, R`بعد حوالي $5\tau$ يتجاوز $u_c$ نسبة $99\,\%$ من $E$.`),
      L(R`Et à l’instant $\tau$ seulement ?`, R`And at time $\tau$ only?`, R`وعند اللحظة $\tau$ فقط؟`), L(R`$63\,\%$ seulement.`, R`Only $63\,\%$.`, R`$63\,\%$ فقط.`)],
     [L('comparer', 'compare', 'المقارنة'), L(R`La durée disponible (une demi-période) doit être au moins égale à la durée nécessaire.`, R`The time available (half a period) must be at least the time needed.`, R`يجب أن تكون المدة المتاحة (نصف دور) مساوية على الأقل للمدة اللازمة.`)]],
    M.cont);
  add('r13-u3',
    [L(R`Exprime l’énergie stockée en fonction de $u_c$.`, R`Express the stored energy in terms of $u_c$.`, R`عبر عن الطاقة المخزونة بدلالة $u_c$.`),
     L(R`La puissance est la vitesse de variation de l’énergie : que vaudrait-elle pour un saut instantané ?`, R`Power is the rate of change of energy: what would it be for an instant jump?`, R`القدرة هي سرعة تغير الطاقة: ماذا تكون في حالة قفزة لحظية؟`)],
    [[L('relier tension et énergie', 'link voltage and energy', 'ربط التوتر بالطاقة'), L(R`$E_e=\frac12Cu_c^2$ : un saut de $u_c$ serait un saut d’énergie.`, R`$E_e=\frac12Cu_c^2$: a jump in $u_c$ would be a jump in energy.`, R`$E_e=\frac12Cu_c^2$: قفزة في $u_c$ تكون قفزة في الطاقة.`),
      L(R`Que vaut $\frac{\Delta E}{\Delta t}$ si $\Delta t\to0$ avec $\Delta E\neq0$ ?`, R`What is $\frac{\Delta E}{\Delta t}$ if $\Delta t\to0$ with $\Delta E\neq0$?`, R`ما قيمة $\frac{\Delta E}{\Delta t}$ إذا $\Delta t\to0$ مع $\Delta E\neq0$؟`), L(R`L’infini.`, R`Infinity.`, R`اللانهاية.`)],
     [L('écarter les fausses pistes', 'rule out false leads', 'استبعاد المسارات الخاطئة'), L(R`$C$ est fixe, le courant est au contraire maximal juste après le basculement, et le générateur n’impose que la tension du dipôle entier.`, R`$C$ is fixed, the current is in fact largest just after the switch-over, and the generator only imposes the voltage of the whole dipole.`, R`$C$ ثابتة، والتيار بالعكس قصوي مباشرة بعد التأرجح، والمولد لا يفرض إلا توتر ثنائي القطب كله.`)]],
    M.cont);
  add('r13-a1',
    [L(R`Calcule $\tau=RC$, puis impose $\frac T2\ge5\tau$.`, R`Compute $\tau=RC$, then require $\frac T2\ge5\tau$.`, R`احسب $\tau=RC$ ثم اشترط $\frac T2\ge5\tau$.`),
     L(R`La fréquence est l’inverse de la période : une période minimale donne une fréquence maximale.`, R`Frequency is the reciprocal of period: a minimum period gives a maximum frequency.`, R`التردد مقلوب الدور: دور أدنى يعطي ترددا أقصى.`)],
    [[L('constante de temps', 'time constant', 'ثابتة الزمن'), L(R`$\tau=10^3\times10^{-6}$.`, R`$\tau=10^3\times10^{-6}$.`, R`$\tau=10^3\times10^{-6}$.`),
      L(R`Que vaut $\tau$ ?`, R`What is $\tau$?`, R`ما قيمة $\tau$؟`), L(R`$1\,\text{ms}$.`, R`$1\,\text{ms}$.`, R`$1\,\text{ms}$.`)],
     [L('période minimale', 'minimum period', 'الدور الأدنى'), L(R`$T\ge10\tau$ : calcule cette période minimale puis son inverse.`, R`$T\ge10\tau$: compute this minimum period, then its reciprocal.`, R`$T\ge10\tau$: احسب هذا الدور الأدنى ثم مقلوبه.`)]],
    M.cont);
  add('r13-a2',
    [L(R`Juste avant le basculement, la charge est complète : que vaut le courant ?`, R`Just before the switch-over the charge is complete: what is the current?`, R`مباشرة قبل التأرجح يكون الشحن كاملا: ما قيمة التيار؟`),
     L(R`Juste après, $u_c$ n’a pas changé ; la maille devient $u_c+u_R=0$.`, R`Just after, $u_c$ has not changed; the loop becomes $u_c+u_R=0$.`, R`مباشرة بعد ذلك لم يتغير $u_c$؛ وتصبح الحلقة $u_c+u_R=0$.`)],
    [[L('avant', 'before', 'قبل'), L(R`Régime permanent : $u_c=E$ et le courant est nul.`, R`Steady state: $u_c=E$ and the current is zero.`, R`النظام الدائم: $u_c=E$ والتيار منعدم.`)],
     [L('après', 'after', 'بعد'), L(R`$u_R=-u_c=-6\,\text{V}$, puis $i=\frac{u_R}{R}$.`, R`$u_R=-u_c=-6\,\text{V}$, then $i=\frac{u_R}{R}$.`, R`$u_R=-u_c=-6\,\text{V}$ ثم $i=\frac{u_R}{R}$.`),
      L(R`Quel est le signe de $i$ juste après ?`, R`What is the sign of $i$ just after?`, R`ما إشارة $i$ مباشرة بعد؟`), L(R`Négatif : décharge.`, R`Negative: discharge.`, R`سالبة: تفريغ.`)]],
    M.cont);
  add('r13-m1',
    [L(R`À $t_1=5\,\text{ms}$, combien de constantes $\tau_1$ se sont écoulées ? Le condensateur est-il chargé ?`, R`At $t_1=5\,\text{ms}$, how many time constants $\tau_1$ have passed? Is the capacitor charged?`, R`عند $t_1=5\,\text{ms}$، كم ثابتة زمن $\tau_1$ مرت؟ هل المكثف مشحون؟`),
     L(R`Pendant la décharge, le temps se compte depuis $t_1$ et la constante est $\tau_2$.`, R`During the discharge, time is counted from $t_1$ and the constant is $\tau_2$.`, R`أثناء التفريغ يحسب الزمن ابتداء من $t_1$ والثابتة هي $\tau_2$.`)],
    [[L('état à $t_1$', 'state at $t_1$', 'الحالة عند $t_1$'), L(R`$5\tau_1$ : charge pratiquement complète, $u_C\approx6\,\text{V}$ (continuité).`, R`$5\tau_1$: charge practically complete, $u_C\approx6\,\text{V}$ (continuity).`, R`$5\tau_1$: شحن كامل عمليا، $u_C\approx6\,\text{V}$ (الاتصال).`)],
     [L('écrire la décharge', 'write the discharge', 'كتابة التفريغ'), L(R`$u_C=6\,e^{-(t-t_1)/\tau_2}$.`, R`$u_C=6\,e^{-(t-t_1)/\tau_2}$.`, R`$u_C=6\,e^{-(t-t_1)/\tau_2}$.`),
      L(R`Que vaut $\frac{t-t_1}{\tau_2}$ à $7\,\text{ms}$ ?`, R`What is $\frac{t-t_1}{\tau_2}$ at $7\,\text{ms}$?`, R`ما قيمة $\frac{t-t_1}{\tau_2}$ عند $7\,\text{ms}$؟`), L(R`$1$.`, R`$1$.`, R`$1$.`)]],
    M.ch2);
  add('r13-m2',
    [L(R`Si $\frac T2\ll\tau$, de quelle fraction $u_c$ peut-elle varier pendant une demi-période ?`, R`If $\frac T2\ll\tau$, by what fraction can $u_c$ change in half a period?`, R`إذا كان $\frac T2\ll\tau$، بأي جزء يمكن لـ $u_c$ أن يتغير خلال نصف دور؟`),
     L(R`$u_c$ est continue : elle ne peut pas suivre les sauts du créneau.`, R`$u_c$ is continuous: it cannot follow the square wave’s jumps.`, R`$u_c$ متصل: لا يمكنه تتبع قفزات الإشارة المربعة.`)],
    [[L('petite variation', 'small change', 'تغير صغير'), L(R`Sur une durée très inférieure à $\tau$, l’exponentielle se confond avec sa tangente : $u_c$ monte puis descend un tout petit peu.`, R`Over a time much shorter than $\tau$, the exponential is close to its tangent: $u_c$ rises and falls only very slightly.`, R`خلال مدة أصغر بكثير من $\tau$ تقترب الدالة الأسية من مماسها: يرتفع $u_c$ ثم ينخفض قليلا جدا.`),
      L(R`Quelle forme prend la courbe ?`, R`What shape does the curve take?`, R`ما شكل المنحنى؟`), L(R`De petites dents de scie.`, R`Small saw-teeth.`, R`أسنان منشار صغيرة.`)],
     [L('niveau moyen', 'average level', 'المستوى المتوسط'), L(R`Après quelques périodes, ce qui est gagné en charge compense ce qui est perdu en décharge : $u_c$ se stabilise autour d’une valeur intermédiaire. La rapidité reste fixée par $RC$, pas par la fréquence.`, R`After a few periods, what is gained while charging balances what is lost while discharging: $u_c$ settles around an intermediate value. The speed is still set by $RC$, not by the frequency.`, R`بعد بضعة أدوار يعوض ما يكتسب أثناء الشحن ما يفقد أثناء التفريغ: يستقر $u_c$ حول قيمة وسيطة. والسرعة تبقى محددة بـ $RC$ وليس بالتردد.`)]],
    M.cont);

  /* ───── r14 ───── */
  add('r14-u2',
    [L(R`Pars de $E_e=\frac12Cu_c^2$ et remplace $u_c$ en fonction de $q$.`, R`Start from $E_e=\frac12Cu_c^2$ and replace $u_c$ in terms of $q$.`, R`انطلق من $E_e=\frac12Cu_c^2$ وعوض $u_c$ بدلالة $q$.`),
     L(R`$q=Cu_c$, donc $u_c=\frac qC$.`, R`$q=Cu_c$, so $u_c=\frac qC$.`, R`$q=Cu_c$، إذن $u_c=\frac qC$.`)],
    [[L('substituer', 'substitute', 'التعويض'), L(R`$\frac12C\left(\frac qC\right)^2=\frac12C\frac{q^2}{C^2}$.`, R`$\frac12C\left(\frac qC\right)^2=\frac12C\frac{q^2}{C^2}$.`, R`$\frac12C\left(\frac qC\right)^2=\frac12C\frac{q^2}{C^2}$.`),
      L(R`Combien de facteurs $C$ restent au dénominateur ?`, R`How many factors of $C$ remain in the denominator?`, R`كم عاملا $C$ يبقى في المقام؟`), L(R`Un seul.`, R`Just one.`, R`واحد فقط.`)],
     [L('contrôler l’unité', 'check the unit', 'مراقبة الوحدة'), L(R`$\frac{\text{C}^2}{\text{F}}=\text{C}\cdot\text{V}=\text{J}$ : c’est bien une énergie.`, R`$\frac{\text{C}^2}{\text{F}}=\text{C}\cdot\text{V}=\text{J}$: it is indeed an energy.`, R`$\frac{\text{C}^2}{\text{F}}=\text{C}\cdot\text{V}=\text{J}$: إنها فعلا طاقة.`)]],
    M.en);
  add('r14-u3',
    [L(R`Pendant la décharge, quel dipôle reçoit de l’énergie ? Le générateur est-il encore branché ?`, R`During the discharge, which component receives energy? Is the generator still connected?`, R`أثناء التفريغ، أي ثنائي قطب يتلقى الطاقة؟ هل ما زال المولد موصولا؟`),
     L(R`À la fin, $u_c=0$ : combien d’énergie reste-t-il dans le condensateur ?`, R`At the end $u_c=0$: how much energy is left in the capacitor?`, R`في النهاية $u_c=0$: كم من الطاقة يبقى في المكثف؟`)],
    [[L('bilan', 'balance', 'الحصيلة'), L(R`Seule la résistance reçoit de l’énergie : sa puissance $Ri^2$ est toujours positive.`, R`Only the resistor receives energy: its power $Ri^2$ is always positive.`, R`المقاومة وحدها تتلقى الطاقة: قدرتها $Ri^2$ موجبة دائما.`),
      L(R`Sous quelle forme cette énergie apparaît-elle ?`, R`In what form does this energy appear?`, R`على أي شكل تظهر هذه الطاقة؟`), L(R`Thermique (la résistance chauffe).`, R`Thermal (the resistor heats up).`, R`حرارية (تسخن المقاومة).`)],
     [L('conservation', 'conservation', 'الانحفاظ'), L(R`L’énergie ne disparaît jamais : elle change de forme, de l’électrique vers le thermique.`, R`Energy never vanishes: it changes form, from electrical to thermal.`, R`الطاقة لا تختفي أبدا: تتغير من الشكل الكهربائي إلى الحراري.`)]],
    M.en);
  add('r14-a1',
    [L(R`Applique $E_e=\frac12Cu^2$ en unités SI.`, R`Apply $E_e=\frac12Cu^2$ in SI units.`, R`طبق $E_e=\frac12Cu^2$ بالوحدات العالمية.`),
     L(R`$100\,\mu\text{F}=10^{-4}\,\text{F}$ ; n’oublie ni le $\frac12$ ni le carré.`, R`$100\,\mu\text{F}=10^{-4}\,\text{F}$; forget neither the $\frac12$ nor the square.`, R`$100\,\mu\text{F}=10^{-4}\,\text{F}$؛ لا تنس $\frac12$ ولا المربع.`)],
    [[L('le carré', 'the square', 'المربع'), L(R`$12^2=144$.`, R`$12^2=144$.`, R`$12^2=144$.`),
      L(R`Que vaut $\frac12\times144$ ?`, R`What is $\frac12\times144$?`, R`ما قيمة $\frac12\times144$؟`), L(R`$72$.`, R`$72$.`, R`$72$.`)],
     [L('l’ordre de grandeur', 'the order of magnitude', 'رتبة القدر'), L(R`Multiplie par $10^{-4}$ et exprime en millijoules.`, R`Multiply by $10^{-4}$ and express in millijoules.`, R`اضرب في $10^{-4}$ وعبر بالميلي جول.`)]],
    M.en);
  add('r14-a2',
    [L(R`À courant constant, la charge reçue est $q=I\,t$.`, R`At constant current the charge received is $q=I\,t$.`, R`بتيار ثابت تكون الشحنة المكتسبة $q=I\,t$.`),
     L(R`Quelle charge faut-il pour atteindre $U_1$ ?`, R`What charge is needed to reach $U_1$?`, R`ما الشحنة اللازمة لبلوغ $U_1$؟`)],
    [[L('charge visée', 'target charge', 'الشحنة المستهدفة'), L(R`$q=CU_1=1800\times2$.`, R`$q=CU_1=1800\times2$.`, R`$q=CU_1=1800\times2$.`),
      L(R`Combien de coulombs ?`, R`How many coulombs?`, R`كم كولوما؟`), L(R`$3600\,\text{C}$.`, R`$3600\,\text{C}$.`, R`$3600\,\text{C}$.`)],
     [L('durée', 'duration', 'المدة'), L(R`Divise par $I=100\,\text{A}$. La constante $RC$ n’intervient pas : aucune résistance ne limite ici le courant, il est imposé par le générateur.`, R`Divide by $I=100\,\text{A}$. The constant $RC$ plays no part: no resistor limits the current here; the generator imposes it.`, R`اقسم على $I=100\,\text{A}$. الثابتة $RC$ لا تتدخل: لا مقاومة تحد التيار هنا، بل يفرضه المولد.`)]],
    M.ch3);
  add('r14-m1',
    [L(R`Énergie dissipée = énergie perdue par le condensateur = énergie au début − énergie à la fin.`, R`Energy dissipated = energy lost by the capacitor = energy at the start − energy at the end.`, R`الطاقة المبددة = الطاقة التي فقدها المكثف = الطاقة في البداية − الطاقة في النهاية.`),
     L(R`Calcule chaque énergie avec $\frac12CU^2$ avant de soustraire.`, R`Compute each energy with $\frac12CU^2$ before subtracting.`, R`احسب كل طاقة بـ $\frac12CU^2$ قبل الطرح.`)],
    [[L('énergie initiale', 'initial energy', 'الطاقة البدئية'), L(R`$\frac12\times1800\times2^2$.`, R`$\frac12\times1800\times2^2$.`, R`$\frac12\times1800\times2^2$.`),
      L(R`Combien ?`, R`How much?`, R`كم؟`), L(R`$3600\,\text{J}$.`, R`$3600\,\text{J}$.`, R`$3600\,\text{J}$.`)],
     [L('énergie finale', 'final energy', 'الطاقة النهائية'), L(R`$\frac12\times1800\times1{,}5^2$ ; soustrais-la de l’énergie initiale. Erreur fréquente : élever au carré la différence $U_1-U_2$.`, R`$\frac12\times1800\times1.5^2$; subtract it from the initial energy. Common mistake: squaring the difference $U_1-U_2$.`, R`$\frac12\times1800\times1{,}5^2$؛ اطرحها من الطاقة البدئية. خطأ شائع: تربيع الفرق $U_1-U_2$.`)]],
    M.en);
  add('r14-m2',
    [L(R`Dans $E_e=\frac12Cu^2$, la tension apparaît au carré.`, R`In $E_e=\frac12Cu^2$, the voltage is squared.`, R`في $E_e=\frac12Cu^2$ يظهر التوتر مربعا.`),
     L(R`Remplace $u$ par $2u$.`, R`Replace $u$ with $2u$.`, R`عوض $u$ بـ $2u$.`)],
    [[L('calculer', 'compute', 'الحساب'), L(R`$(2u)^2=4u^2$.`, R`$(2u)^2=4u^2$.`, R`$(2u)^2=4u^2$.`)],
     [L('distinguer charge et énergie', 'tell charge from energy', 'التمييز بين الشحنة والطاقة'), L(R`La charge $q=Cu$ est proportionnelle à $u$ ; l’énergie l’est à $u^2$.`, R`The charge $q=Cu$ is proportional to $u$; the energy to $u^2$.`, R`الشحنة $q=Cu$ تتناسب مع $u$؛ والطاقة مع $u^2$.`),
      L(R`Si $u$ double, que fait $q$ ?`, R`If $u$ doubles, what does $q$ do?`, R`إذا تضاعف $u$، ماذا تفعل $q$؟`), L(R`Elle double.`, R`It doubles.`, R`تتضاعف.`)]],
    M.en);

  /* ───── Défi 1 ───── */
  add('ch1-q1',
    [L(R`Écris la loi d’additivité des tensions dans la maille.`, R`Write the voltage addition law around the loop.`, R`اكتب قانون إضافية التوترات في الحلقة.`),
     L(R`Exprime $u_R$ uniquement à l’aide de $u_C$ et de sa dérivée.`, R`Express $u_R$ only in terms of $u_C$ and its derivative.`, R`عبر عن $u_R$ بدلالة $u_C$ ومشتقته فقط.`)],
    [[L('maille', 'loop', 'الحلقة'), L(R`$E=u_C+u_R$ (générateur présent pendant la charge).`, R`$E=u_C+u_R$ (generator present while charging).`, R`$E=u_C+u_R$ (المولد حاضر أثناء الشحن).`)],
     [L('substitutions', 'substitutions', 'التعويضات'), L(R`$u_R=Ri$ puis $i=C\frac{du_C}{dt}$.`, R`$u_R=Ri$ then $i=C\frac{du_C}{dt}$.`, R`$u_R=Ri$ ثم $i=C\frac{du_C}{dt}$.`),
      L(R`Quel est le coefficient de la dérivée ?`, R`What is the derivative’s coefficient?`, R`ما معامل المشتقة؟`), L(R`Le produit $RC$, une durée.`, R`The product $RC$, a duration.`, R`الجداء $RC$، وهو مدة.`)]],
    M.ch1);
  add('ch1-q2',
    [L(R`Calcule $0{,}63\,E$ et compare avec la valeur lue sur la courbe.`, R`Compute $0.63\,E$ and compare with the value read on the curve.`, R`احسب $0{,}63\,E$ وقارن مع القيمة المقروءة على المنحنى.`),
     L(R`La constante de temps est l’instant où ce niveau est atteint.`, R`The time constant is the time at which that level is reached.`, R`ثابتة الزمن هي اللحظة التي يبلغ فيها هذا المستوى.`)],
    [[L('le repère', 'the marker', 'المعلم'), L(R`$0{,}63\times5$.`, R`$0.63\times5$.`, R`$0{,}63\times5$.`),
      L(R`Quelle valeur obtiens-tu ?`, R`What value do you get?`, R`ما القيمة التي تحصل عليها؟`), N(R`$3{,}15\,\text{V}$, celle de l’énoncé.`)],
     [L('lire l’abscisse', 'read the time', 'قراءة الأفصول'), L(R`L’énoncé indique à quel instant la courbe passe par cette tension. Ne confonds pas avec $5\tau$, la fin du régime transitoire.`, R`The statement says when the curve passes through this voltage. Do not confuse it with $5\tau$, the end of the transient.`, R`النص يحدد اللحظة التي يمر فيها المنحنى من هذا التوتر. لا تخلط مع $5\tau$، نهاية النظام الانتقالي.`)]],
    M.ch1);
  add('ch1-q3',
    [L(R`Quand $t\to\infty$, vers quoi tend $A(1-e^{-\alpha t})$ ? Et la tension mesurée ?`, R`As $t\to\infty$, what does $A(1-e^{-\alpha t})$ tend to? And the measured voltage?`, R`عندما $t\to\infty$، إلى أين تؤول $A(1-e^{-\alpha t})$؟ والتوتر المقاس؟`),
     L(R`$\alpha$ est l’inverse de la constante de temps.`, R`$\alpha$ is the reciprocal of the time constant.`, R`$\alpha$ مقلوب ثابتة الزمن.`)],
    [[L('$A$', '$A$', '$A$'), L(R`La courbe se stabilise à la tension du générateur.`, R`The curve levels off at the generator’s voltage.`, R`يستقر المنحنى عند توتر المولد.`)],
     [L('$\\alpha$', '$\\alpha$', '$\\alpha$'), L(R`$\alpha=\frac1\tau$ avec $\tau$ en secondes.`, R`$\alpha=\frac1\tau$ with $\tau$ in seconds.`, R`$\alpha=\frac1\tau$ مع $\tau$ بالثانية.`),
      L(R`Que vaut $\frac{1}{10^{-2}}$ ?`, R`What is $\frac{1}{10^{-2}}$?`, R`ما قيمة $\frac{1}{10^{-2}}$؟`), L(R`$100$.`, R`$100$.`, R`$100$.`)]],
    M.ch1);
  add('ch1-q4',
    [L(R`$\tau=RC$ donne $C=\frac\tau R$.`, R`$\tau=RC$ gives $C=\frac\tau R$.`, R`$\tau=RC$ تعطي $C=\frac\tau R$.`),
     L(R`Convertis : $\tau$ en secondes, $R$ en ohms.`, R`Convert: $\tau$ to seconds, $R$ to ohms.`, R`حول: $\tau$ إلى الثانية و$R$ إلى الأوم.`)],
    [[L('valeurs SI', 'SI values', 'القيم بالوحدات العالمية'), L(R`$\tau=10^{-2}\,\text{s}$ et $R=10^4\,\Omega$.`, R`$\tau=10^{-2}\,\text{s}$ and $R=10^4\,\Omega$.`, R`$\tau=10^{-2}\,\text{s}$ و$R=10^4\,\Omega$.`),
      L(R`Que vaut $\frac{10^{-2}}{10^4}$ ?`, R`What is $\frac{10^{-2}}{10^4}$?`, R`ما قيمة $\frac{10^{-2}}{10^4}$؟`), L(R`$10^{-6}$.`, R`$10^{-6}$.`, R`$10^{-6}$.`)],
     [L('préfixe', 'prefix', 'البادئة'), L(R`Exprime ces farads avec le préfixe adapté ; c’est une valeur courante pour un condensateur de TP.`, R`Express these farads with the suitable prefix; it is a common value for a lab capacitor.`, R`عبر عن هذه الفارادات بالبادئة المناسبة؛ إنها قيمة شائعة لمكثف في الأشغال التطبيقية.`)]],
    M.ch1);
  add('ch1-q5',
    [L(R`À l’instant de la fermeture, que vaut $u_C$ ? Donc que vaut $u_R$ ?`, R`At the moment of closing, what is $u_C$? So what is $u_R$?`, R`لحظة الغلق، ما قيمة $u_C$؟ إذن ما قيمة $u_R$؟`),
     L(R`Applique ensuite la loi d’Ohm.`, R`Then apply Ohm’s law.`, R`ثم طبق قانون أوم.`)],
    [[L('continuité', 'continuity', 'الاتصال'), L(R`Déchargé au départ, $u_C=0$ : toute la tension $E$ est aux bornes de $R$.`, R`Uncharged at the start, $u_C=0$: all of $E$ is across $R$.`, R`غير مشحون في البداية $u_C=0$: كل التوتر $E$ بين مربطي $R$.`)],
     [L('loi d’Ohm', 'Ohm’s law', 'قانون أوم'), L(R`$I_0=\frac ER=\frac{5}{10^4}$.`, R`$I_0=\frac ER=\frac{5}{10^4}$.`, R`$I_0=\frac ER=\frac{5}{10^4}$.`),
      L(R`En ampères, combien ?`, R`How much in amperes?`, R`كم بالأمبير؟`), L(R`$5\times10^{-4}\,\text{A}$.`, R`$5\times10^{-4}\,\text{A}$.`, R`$5\times10^{-4}\,\text{A}$.`)]],
    M.ch1);
  add('ch1-q6',
    [L(R`Une nouvelle résistance donne une nouvelle constante de temps $\tau'=R'C$.`, R`A new resistor gives a new time constant $\tau'=R'C$.`, R`مقاومة جديدة تعطي ثابتة زمن جديدة $\tau'=R'C$.`),
     L(R`La charge est terminée au bout d’environ cinq constantes de temps.`, R`The charge is complete after about five time constants.`, R`ينتهي الشحن بعد حوالي خمس ثوابت زمن.`)],
    [[L('nouvelle constante', 'new constant', 'الثابتة الجديدة'), L(R`$R'$ est le double de $R$, et $C$ n’a pas changé.`, R`$R'$ is twice $R$, and $C$ has not changed.`, R`$R'$ ضعف $R$ و$C$ لم تتغير.`),
      L(R`Que vaut $\tau'$ ?`, R`What is $\tau'$?`, R`ما قيمة $\tau'$؟`), L(R`$20\,\text{ms}$.`, R`$20\,\text{ms}$.`, R`$20\,\text{ms}$.`)],
     [L('durée de charge', 'charging time', 'مدة الشحن'), L(R`Multiplie $\tau'$ par $5$. Sens : une résistance plus grande freine le courant, la charge est plus lente.`, R`Multiply $\tau'$ by $5$. Meaning: a larger resistor holds back the current, so the charge is slower.`, R`اضرب $\tau'$ في $5$. المعنى: مقاومة أكبر تكبح التيار، فيكون الشحن أبطأ.`)]],
    M.ch1);

  /* ───── Défi 2 ───── */
  add('ch2-q1',
    [L(R`Calcule $0{,}63\times6$ et compare avec la mesure donnée.`, R`Compute $0.63\times6$ and compare with the measurement given.`, R`احسب $0{,}63\times6$ وقارن مع القياس المعطى.`),
     L(R`Utilise la phase de <em>charge</em> : la décharge a une autre constante.`, R`Use the <em>charging</em> phase: the discharge has a different constant.`, R`استعمل مرحلة <em>الشحن</em>: للتفريغ ثابتة أخرى.`)],
    [[L('le repère', 'the marker', 'المعلم'), L(R`$0{,}63\times6\approx3{,}8\,\text{V}$.`, R`$0.63\times6\approx3.8\,\text{V}$.`, R`$0{,}63\times6\approx3{,}8\,\text{V}$.`),
      L(R`À quel instant cette tension est-elle mesurée ?`, R`At what time is this voltage measured?`, R`في أي لحظة يقاس هذا التوتر؟`), N(R`À $t=1{,}0\,\text{ms}$.`)],
     [L('contrôle', 'check', 'المراقبة'), L(R`Avec cette valeur, $t_1=5\,\text{ms}$ représente $5\tau_1$ : cohérent avec une charge complète avant le basculement.`, R`With this value, $t_1=5\,\text{ms}$ is $5\tau_1$: consistent with a complete charge before switching.`, R`بهذه القيمة يمثل $t_1=5\,\text{ms}$ المدة $5\tau_1$: منسجم مع شحن كامل قبل التأرجح.`)]],
    M.ch2);
  add('ch2-q2',
    [L(R`$\tau_1=R_1C$ : isole $C$.`, R`$\tau_1=R_1C$: solve for $C$.`, R`$\tau_1=R_1C$: استخرج $C$.`),
     L(R`La charge se fait à travers $R_1$, pas $R_2$.`, R`The charge goes through $R_1$, not $R_2$.`, R`الشحن يتم عبر $R_1$ وليس $R_2$.`)],
    [[L('calcul', 'calculation', 'الحساب'), L(R`$C=\frac{10^{-3}}{20}$ en farads.`, R`$C=\frac{10^{-3}}{20}$ in farads.`, R`$C=\frac{10^{-3}}{20}$ بالفاراد.`),
      L(R`Écris le résultat en notation scientifique.`, R`Write the result in scientific notation.`, R`اكتب النتيجة بالكتابة العلمية.`), L(R`$5\times10^{-5}\,\text{F}$.`, R`$5\times10^{-5}\,\text{F}$.`, R`$5\times10^{-5}\,\text{F}$.`)],
     [L('préfixe', 'prefix', 'البادئة'), L(R`Convertis en microfarads ($1\,\mu\text{F}=10^{-6}\,\text{F}$).`, R`Convert to microfarads ($1\,\mu\text{F}=10^{-6}\,\text{F}$).`, R`حول إلى الميكروفاراد ($1\,\mu\text{F}=10^{-6}\,\text{F}$).`)]],
    M.ch2);
  add('ch2-q3',
    [L(R`$t_1=5\,\text{ms}$ correspond à combien de $\tau_1$ ? Le condensateur est-il chargé ?`, R`How many $\tau_1$ is $t_1=5\,\text{ms}$? Is the capacitor charged?`, R`كم $\tau_1$ يمثل $t_1=5\,\text{ms}$؟ هل المكثف مشحون؟`),
     L(R`La tension d’un condensateur peut-elle sauter au moment du basculement ?`, R`Can a capacitor’s voltage jump at the switch-over?`, R`هل يمكن لتوتر المكثف أن يقفز لحظة التأرجح؟`)],
    [[L('juste avant', 'just before', 'مباشرة قبل'), L(R`$u_C=6(1-e^{-5})$ : calcule-le.`, R`$u_C=6(1-e^{-5})$: compute it.`, R`$u_C=6(1-e^{-5})$: احسبه.`),
      L(R`Résultat ?`, R`Result?`, R`النتيجة؟`), N(R`Environ $5{,}96\,\text{V}$.`)],
     [L('juste après', 'just after', 'مباشرة بعد'), L(R`Le générateur disparaît du circuit, mais pas la charge stockée : $u_C$ garde sa valeur. C’est $u_R$, et donc $i$, qui change brusquement.`, R`The generator leaves the circuit, but the stored charge does not: $u_C$ keeps its value. It is $u_R$, hence $i$, that changes abruptly.`, R`المولد يغادر الدارة لكن الشحنة المخزونة لا تغادر: يحتفظ $u_C$ بقيمته. $u_R$ ومنه $i$ هما اللذان يتغيران فجأة.`)]],
    M.cont);
  add('ch2-q4',
    [L(R`La tangente à l’origine d’une décharge coupe l’axe des temps à une durée $\tau$ <em>après le début de la décharge</em>.`, R`The tangent at the start of a discharge meets the time axis a time $\tau$ <em>after the discharge begins</em>.`, R`المماس عند بداية التفريغ يقطع محور الأزمنة بعد مدة $\tau$ <em>من بداية التفريغ</em>.`),
     L(R`Puis $R_2=\frac{\tau_2}{C}$.`, R`Then $R_2=\frac{\tau_2}{C}$.`, R`ثم $R_2=\frac{\tau_2}{C}$.`)],
    [[L('lire $\\tau_2$', 'read $\\tau_2$', 'قراءة $\\tau_2$'), L(R`La décharge commence à $5\,\text{ms}$ et la tangente coupe l’axe à $7\,\text{ms}$.`, R`The discharge starts at $5\,\text{ms}$ and the tangent meets the axis at $7\,\text{ms}$.`, R`يبدأ التفريغ عند $5\,\text{ms}$ والمماس يقطع المحور عند $7\,\text{ms}$.`),
      L(R`Que vaut $\tau_2$ ?`, R`What is $\tau_2$?`, R`ما قيمة $\tau_2$؟`), L(R`$2\,\text{ms}$.`, R`$2\,\text{ms}$.`, R`$2\,\text{ms}$.`)],
     [L('calculer', 'compute', 'الحساب'), L(R`$\frac{2\times10^{-3}}{5\times10^{-5}}$. Contrôle : $\tau_2=2\tau_1$ avec le même $C$, donc $R_2=2R_1$.`, R`$\frac{2\times10^{-3}}{5\times10^{-5}}$. Check: $\tau_2=2\tau_1$ with the same $C$, so $R_2=2R_1$.`, R`$\frac{2\times10^{-3}}{5\times10^{-5}}$. تحقق: $\tau_2=2\tau_1$ بنفس $C$، إذن $R_2=2R_1$.`)]],
    M.ch2);
  add('ch2-q5',
    [L(R`$i=C\times$ pente de $u_C(t)$ ; juste après $t_1$, la pente est celle de la tangente.`, R`$i=C\times$ slope of $u_C(t)$; just after $t_1$, the slope is the tangent’s.`, R`$i=C\times$ ميل $u_C(t)$؛ مباشرة بعد $t_1$ يكون الميل هو ميل المماس.`),
     L(R`La tangente va de $(5\,\text{ms}\,;\,6\,\text{V})$ à $(7\,\text{ms}\,;\,0)$.`, R`The tangent goes from $(5\,\text{ms}\,;\,6\,\text{V})$ to $(7\,\text{ms}\,;\,0)$.`, R`المماس يمتد من $(5\,\text{ms}\,;\,6\,\text{V})$ إلى $(7\,\text{ms}\,;\,0)$.`)],
    [[L('pente', 'slope', 'الميل'), L(R`$\frac{0-6}{2\times10^{-3}}$ en V/s.`, R`$\frac{0-6}{2\times10^{-3}}$ in V/s.`, R`$\frac{0-6}{2\times10^{-3}}$ بـ V/s.`),
      L(R`Que vaut la pente ?`, R`What is the slope?`, R`ما قيمة الميل؟`), L(R`$-3000\,\text{V/s}$.`, R`$-3000\,\text{V/s}$.`, R`$-3000\,\text{V/s}$.`)],
     [L('intensité', 'current', 'الشدة'), L(R`Multiplie par $C=5\times10^{-5}\,\text{F}$ et garde le signe. Vérifie avec la loi d’Ohm : $-\frac{U}{R_2}$ doit donner la même valeur.`, R`Multiply by $C=5\times10^{-5}\,\text{F}$ and keep the sign. Check with Ohm’s law: $-\frac{U}{R_2}$ must give the same value.`, R`اضرب في $C=5\times10^{-5}\,\text{F}$ واحتفظ بالإشارة. تحقق بقانون أوم: يجب أن يعطي $-\frac{U}{R_2}$ نفس القيمة.`)]],
    M.ch2);
  add('ch2-q6',
    [L(R`Le régime transitoire dure environ $5\tau_1$.`, R`The transient lasts about $5\tau_1$.`, R`يدوم النظام الانتقالي حوالي $5\tau_1$.`),
     L(R`Compare cette durée à celle de la phase de charge.`, R`Compare this duration with the length of the charging phase.`, R`قارن هذه المدة بمدة مرحلة الشحن.`)],
    [[L('durée du transitoire', 'length of the transient', 'مدة النظام الانتقالي'), L(R`$5\times1\,\text{ms}$.`, R`$5\times1\,\text{ms}$.`, R`$5\times1\,\text{ms}$.`),
      L(R`Combien dure la phase de charge ?`, R`How long is the charging phase?`, R`كم تدوم مرحلة الشحن؟`), L(R`De $0$ à $5\,\text{ms}$.`, R`From $0$ to $5\,\text{ms}$.`, R`من $0$ إلى $5\,\text{ms}$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`À $\tau_1$, la tension évolue encore nettement ($63\,\%$) ; elle ne saute pas. Le régime permanent n’est atteint qu’en fin de phase.`, R`At $\tau_1$ the voltage is still clearly changing ($63\,\%$); it does not jump. Steady state is only reached at the end of the phase.`, R`عند $\tau_1$ ما زال التوتر يتغير بوضوح ($63\,\%$)؛ ولا يقفز. لا يتحقق النظام الدائم إلا في نهاية المرحلة.`)]],
    M.ch2);

  /* ───── Défi 3 ───── */
  add('ch3-q1',
    [L(R`Le générateur impose un <em>courant</em> constant, pas une tension.`, R`The generator imposes a constant <em>current</em>, not a voltage.`, R`المولد يفرض <em>تيارا</em> ثابتا وليس توترا.`),
     L(R`Utilise $i=C\frac{du_C}{dt}$ avec $i=I$.`, R`Use $i=C\frac{du_C}{dt}$ with $i=I$.`, R`استعمل $i=C\frac{du_C}{dt}$ مع $i=I$.`)],
    [[L('pente', 'slope', 'الميل'), L(R`$\frac{du_C}{dt}=\frac IC=\frac{100}{1800}$, constante.`, R`$\frac{du_C}{dt}=\frac IC=\frac{100}{1800}$, constant.`, R`$\frac{du_C}{dt}=\frac IC=\frac{100}{1800}$ ثابتة.`),
      L(R`Valeur approchée ?`, R`Approximate value?`, R`القيمة التقريبية؟`), N(R`Environ $0{,}056\,\text{V/s}$.`)],
     [L('forme de la courbe', 'shape of the curve', 'شكل المنحنى'), L(R`Une dérivée constante et $u_C(0)=0$ donnent une droite passant par l’origine. L’exponentielle ne concerne que la charge sous tension constante à travers une résistance.`, R`A constant derivative and $u_C(0)=0$ give a straight line through the origin. The exponential only applies to charging at constant voltage through a resistor.`, R`مشتقة ثابتة و$u_C(0)=0$ يعطيان مستقيما يمر من الأصل. والدالة الأسية لا تخص إلا الشحن تحت توتر ثابت عبر مقاومة.`)]],
    M.ch3);
  add('ch3-q2',
    [L(R`La charge stockée sous $U_1$ : $Q=CU_1$.`, R`The charge stored at $U_1$: $Q=CU_1$.`, R`الشحنة المخزونة تحت $U_1$: $Q=CU_1$.`),
     L(R`À courant constant, $Q=It_1$ : isole $t_1$.`, R`At constant current, $Q=It_1$: solve for $t_1$.`, R`بتيار ثابت $Q=It_1$: استخرج $t_1$.`)],
    [[L('charge', 'charge', 'الشحنة'), L(R`$1800\times2$ coulombs.`, R`$1800\times2$ coulombs.`, R`$1800\times2$ كولوم.`)],
     [L('durée', 'duration', 'المدة'), L(R`Divise la charge par $100\,\text{A}$. La constante $RC$ ne sert pas ici : elle ne concerne que la décharge dans $R$.`, R`Divide the charge by $100\,\text{A}$. The constant $RC$ is not used here: it only concerns the discharge through $R$.`, R`اقسم الشحنة على $100\,\text{A}$. الثابتة $RC$ لا تستعمل هنا: إنها تخص التفريغ في $R$ فقط.`),
      L(R`Un supercondensateur se charge-t-il vite à $100\,\text{A}$ ?`, R`Does a supercapacitor charge quickly at $100\,\text{A}$?`, R`هل يشحن مكثف فائق بسرعة تحت $100\,\text{A}$؟`), L(R`Oui, en moins d’une minute.`, R`Yes, in under a minute.`, R`نعم، في أقل من دقيقة.`)]],
    M.ch3);
  add('ch3-q3',
    [L(R`$E_e=\frac12CU_1^2$.`, R`$E_e=\frac12CU_1^2$.`, R`$E_e=\frac12CU_1^2$.`),
     L(R`Le produit $U_1\times I$ est une puissance, pas une énergie.`, R`The product $U_1\times I$ is a power, not an energy.`, R`الجداء $U_1\times I$ قدرة وليس طاقة.`)],
    [[L('le carré', 'the square', 'المربع'), L(R`$U_1^2=4\,\text{V}^2$.`, R`$U_1^2=4\,\text{V}^2$.`, R`$U_1^2=4\,\text{V}^2$.`),
      L(R`Que vaut $\frac12\times1800$ ?`, R`What is $\frac12\times1800$?`, R`ما قيمة $\frac12\times1800$؟`), L(R`$900$.`, R`$900$.`, R`$900$.`)],
     [L('multiplier', 'multiply', 'الضرب'), L(R`Multiplie les deux résultats ; l’unité est le joule.`, R`Multiply the two results; the unit is the joule.`, R`اضرب النتيجتين؛ الوحدة هي الجول.`)]],
    M.en);
  add('ch3-q4',
    [L(R`Calcule $\tau=RC$, puis résous $2\,e^{-(t_2-t_1)/\tau}=1{,}5$.`, R`Compute $\tau=RC$, then solve $2\,e^{-(t_2-t_1)/\tau}=1.5$.`, R`احسب $\tau=RC$ ثم حل $2\,e^{-(t_2-t_1)/\tau}=1{,}5$.`),
     L(R`$t_2$ se compte depuis le début de la charge : n’oublie pas $t_1$.`, R`$t_2$ is counted from the start of the charge: remember $t_1$.`, R`$t_2$ يحسب ابتداء من بداية الشحن: لا تنس $t_1$.`)],
    [[L('constante de temps', 'time constant', 'ثابتة الزمن'), L(R`$\tau=2\times1800$ secondes.`, R`$\tau=2\times1800$ seconds.`, R`$\tau=2\times1800$ ثانية.`),
      L(R`Que vaut $\tau$ ?`, R`What is $\tau$?`, R`ما قيمة $\tau$؟`), L(R`$3600\,\text{s}$, une heure.`, R`$3600\,\text{s}$, one hour.`, R`$3600\,\text{s}$، ساعة.`)],
     [L('logarithme', 'logarithm', 'اللوغاريتم'), L(R`$e^{-x}=\frac34$ donne $x=\ln\frac43\approx0{,}288$ ; la durée de décharge est $\tau x$. Ajoute ensuite $t_1=36\,\text{s}$.`, R`$e^{-x}=\frac34$ gives $x=\ln\frac43\approx0.288$; the discharge lasts $\tau x$. Then add $t_1=36\,\text{s}$.`, R`$e^{-x}=\frac34$ تعطي $x=\ln\frac43\approx0{,}288$؛ مدة التفريغ هي $\tau x$. ثم أضف $t_1=36\,\text{s}$.`)]],
    L(R`Résoudre $e^{-x}=k$ : $x=\ln\frac1k$. Une décroissance exponentielle n’est pas linéaire : on ne peut pas faire de règle de trois sur $\tau$.`, R`Solving $e^{-x}=k$: $x=\ln\frac1k$. An exponential decay is not linear: no rule of three on $\tau$.`, R`حل $e^{-x}=k$: $x=\ln\frac1k$. التناقص الأسي ليس خطيا: لا نطبق قاعدة الثلاثة على $\tau$.`));
  add('ch3-q5',
    [L(R`Puissance moyenne = énergie dissipée ÷ durée pendant laquelle elle est dissipée.`, R`Average power = energy dissipated ÷ time over which it is dissipated.`, R`القدرة المتوسطة = الطاقة المبددة ÷ المدة التي تبددت خلالها.`),
     L(R`La dissipation dans $R$ a lieu pendant la décharge seulement.`, R`Dissipation in $R$ only happens during the discharge.`, R`التبدد في $R$ يحدث أثناء التفريغ فقط.`)],
    [[L('la bonne durée', 'the right duration', 'المدة الصحيحة'), L(R`$\Delta t=t_2-t_1$.`, R`$\Delta t=t_2-t_1$.`, R`$\Delta t=t_2-t_1$.`),
      L(R`Combien vaut-elle ?`, R`How long is it?`, R`كم تساوي؟`), L(R`Environ $1036\,\text{s}$.`, R`About $1036\,\text{s}$.`, R`حوالي $1036\,\text{s}$.`)],
     [L('diviser', 'divide', 'القسمة'), L(R`Divise $1575\,\text{J}$ par cette durée. Ordre de grandeur : quelques watts, comme une petite lampe.`, R`Divide $1575\,\text{J}$ by this duration. Order of magnitude: a few watts, like a small lamp.`, R`اقسم $1575\,\text{J}$ على هذه المدة. رتبة القدر: بضع واطات، مثل مصباح صغير.`)]],
    M.en);
  add('ch3-q6',
    [L(R`La lenteur d’une décharge est mesurée par $\tau=RC$.`, R`How slow a discharge is, is measured by $\tau=RC$.`, R`بطء التفريغ تقيسه $\tau=RC$.`),
     L(R`Calcule $\tau$ : un petit $R$ peut-il compenser un $C$ énorme ?`, R`Compute $\tau$: can a small $R$ make up for a huge $C$?`, R`احسب $\tau$: هل يمكن لـ $R$ صغيرة أن تعوض $C$ ضخمة؟`)],
    [[L('calculer $\\tau$', 'compute $\\tau$', 'حساب $\\tau$'), L(R`$\tau=2\times1800$ secondes.`, R`$\tau=2\times1800$ seconds.`, R`$\tau=2\times1800$ ثانية.`),
      L(R`Et pour un condensateur de TP de $1\,\mu\text{F}$ avec la même $R$ ?`, R`And for a $1\,\mu\text{F}$ lab capacitor with the same $R$?`, R`وبالنسبة لمكثف أشغال تطبيقية سعته $1\,\mu\text{F}$ بنفس $R$؟`), L(R`$2\,\mu\text{s}$.`, R`$2\,\mu\text{s}$.`, R`$2\,\mu\text{s}$.`)],
     [L('interpréter', 'interpret', 'التأويل'), L(R`La tension de départ et le mode de charge n’influent pas sur $\tau$ ; seul le produit $RC$ compte.`, R`The starting voltage and the way it was charged do not affect $\tau$; only the product $RC$ matters.`, R`التوتر البدئي وطريقة الشحن لا يؤثران على $\tau$؛ الجداء $RC$ وحده يهم.`)]],
    M.ch3);
})(window.SUITES);
