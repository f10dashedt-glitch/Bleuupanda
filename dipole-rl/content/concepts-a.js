/* Le dipôle RL · concepts l1–l4: the coil, u_L = ri + L di/dt, measuring L, the coil opposes changes of current.
   Pre-authored; numeric answers rechecked by dipole-rl/tools/math.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const N = (s) => L(s, s.replace(/\{,\}/g, '.'), s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  S.concepts = S.concepts || {};

  /* ───────── l1 · La bobine et son inductance ───────── */
  S.concepts.l1 = {
    sci: L(
R`<p><strong>Définition.</strong> Une bobine est un enroulement cylindrique d’un fil conducteur recouvert d’une couche isolante (gaine ou vernis). Elle est caractérisée par deux grandeurs :</p>
<ul><li>son <strong>inductance</strong> $L$, en henry ($\text{H}$) ;</li>
<li>sa <strong>résistance interne</strong> $r$, en ohm, due au fil.</li></ul>
<p>On la note $(L,r)$. Son modèle est une résistance $r$ en série avec une bobine « pure » d’inductance $L$. Quand $r\simeq0$, on dit que la bobine est <strong>pure</strong> (ou idéale).</p>
<p><strong>Expérience (2-3).</strong> On fait passer dans une bobine de très faible résistance un courant variable et on trace $u_{AB}$ en fonction de $\frac{di}{dt}$. On obtient une droite passant par l’origine :</p>
<p>$$u_{AB}=L\,\frac{di}{dt}.$$</p>
<p>L’inductance $L$ est le <strong>coefficient directeur</strong> de cette droite : c’est un nombre positif, propre à la bobine (nombre de spires, dimensions, présence d’un noyau de fer).</p>
<p><strong>Interprétation physique.</strong> Un courant qui varie crée dans la bobine un champ magnétique qui varie ; cette variation fait apparaître une tension aux bornes de la bobine elle-même (auto-induction). Plus le courant varie vite, plus cette tension est grande. Si le courant ne varie pas, cette tension disparaît.</p>
<p><strong>Unité.</strong> De $u=L\frac{di}{dt}$ : $1\,\text{H}=1\,\text{V}\cdot\text{s}\cdot\text{A}^{-1}$.</p>
<p><strong>Erreur fréquente.</strong> Croire que la tension dépend de la <em>valeur</em> de $i$. Elle dépend de la <em>vitesse de variation</em> de $i$.</p>`,
R`<p><strong>Definition.</strong> A coil is a cylindrical winding of conducting wire covered by an insulating layer (sheath or varnish). Two quantities characterise it:</p>
<ul><li>its <strong>inductance</strong> $L$, in henry ($\text{H}$);</li>
<li>its <strong>internal resistance</strong> $r$, in ohms, due to the wire.</li></ul>
<p>It is written $(L,r)$. Its model is a resistance $r$ in series with a “pure” coil of inductance $L$. When $r\simeq0$ the coil is called <strong>pure</strong> (or ideal).</p>
<p><strong>Experiment (2-3).</strong> A varying current is passed through a coil of very small resistance, and $u_{AB}$ is plotted against $\frac{di}{dt}$. The result is a straight line through the origin:</p>
<p>$$u_{AB}=L\,\frac{di}{dt}.$$</p>
<p>The inductance $L$ is the <strong>slope</strong> of this line: a positive number belonging to the coil (number of turns, dimensions, presence of an iron core).</p>
<p><strong>Physical interpretation.</strong> A changing current creates a changing magnetic field inside the coil; that change produces a voltage across the coil itself (self-induction). The faster the current changes, the larger this voltage. If the current does not change, this voltage disappears.</p>
<p><strong>Unit.</strong> From $u=L\frac{di}{dt}$: $1\,\text{H}=1\,\text{V}\cdot\text{s}\cdot\text{A}^{-1}$.</p>
<p><strong>Common mistake.</strong> Believing the voltage depends on the <em>value</em> of $i$. It depends on how <em>fast</em> $i$ changes.</p>`,
R`<p><strong>تعريف.</strong> الوشيعة لف أسطواني لسلك موصل مغطى بطبقة عازلة (غلاف أو ورنيش). تتميز بمقدارين:</p>
<ul><li><strong>معامل التحريض</strong> $L$ بالهنري ($\text{H}$)؛</li>
<li><strong>المقاومة الداخلية</strong> $r$ بالأوم، الناتجة عن السلك.</li></ul>
<p>نرمز لها بـ $(L,r)$. نموذجها مقاومة $r$ على التوالي مع وشيعة «مثالية» معامل تحريضها $L$. عندما $r\simeq0$ نقول إن الوشيعة <strong>مثالية</strong>.</p>
<p><strong>تجربة (2-3).</strong> نمرر في وشيعة مقاومتها ضعيفة جدا تيارا متغيرا ونخط $u_{AB}$ بدلالة $\frac{di}{dt}$. نحصل على مستقيم يمر من الأصل:</p>
<p>$$u_{AB}=L\,\frac{di}{dt}.$$</p>
<p>معامل التحريض $L$ هو <strong>المعامل الموجه</strong> لهذا المستقيم: عدد موجب خاص بالوشيعة (عدد اللفات، الأبعاد، وجود نواة حديدية).</p>
<p><strong>تأويل فيزيائي.</strong> التيار المتغير يحدث في الوشيعة مجالا مغناطيسيا متغيرا؛ وهذا التغير يظهر توترا بين مربطي الوشيعة نفسها (التحريض الذاتي). كلما تغير التيار بسرعة أكبر كان هذا التوتر أكبر. وإذا لم يتغير التيار اختفى هذا التوتر.</p>
<p><strong>الوحدة.</strong> من $u=L\frac{di}{dt}$: $1\,\text{H}=1\,\text{V}\cdot\text{s}\cdot\text{A}^{-1}$.</p>
<p><strong>خطأ شائع.</strong> الاعتقاد أن التوتر يتعلق <em>بقيمة</em> $i$. إنه يتعلق <em>بسرعة تغير</em> $i$.</p>`),
    child: L(
R`<p>Imagine un vélo lourd. Le pousser à vitesse constante ne coûte presque rien ; ce qui est dur, c’est de le faire <em>accélérer</em> ou de le <em>freiner</em>. Une bobine fait la même chose avec le courant : elle ne gêne pas un courant constant, mais elle résiste à tout changement de courant.</p>
<p>$L$ dit à quel point le « vélo » est lourd : plus $L$ est grand, plus la bobine résiste aux changements. Et $r$ est simplement la petite résistance du fil enroulé.</p>`,
R`<p>Picture a heavy bicycle. Pushing it at a steady speed costs almost nothing; what is hard is making it <em>speed up</em> or <em>slow down</em>. A coil does the same with current: it does not hinder a steady current, but it resists any change of current.</p>
<p>$L$ says how heavy the “bicycle” is: the larger $L$, the more the coil resists changes. And $r$ is just the small resistance of the wound wire.</p>`,
R`<p>تخيل دراجة ثقيلة. دفعها بسرعة ثابتة لا يكلف شيئا تقريبا؛ الصعب هو جعلها <em>تتسارع</em> أو <em>تتباطأ</em>. الوشيعة تفعل نفس الشيء مع التيار: لا تعرقل تيارا ثابتا، لكنها تقاوم كل تغير للتيار.</p>
<p>$L$ يبين كم هي «الدراجة» ثقيلة: كلما كبر $L$ قاومت الوشيعة التغيرات أكثر. أما $r$ فهي فقط المقاومة الصغيرة للسلك الملفوف.</p>`),
    stages: {
      understand: [
        { id: 'l1-u1', difficulty: 1, skill: L('Unité de l’inductance', 'Unit of inductance', 'وحدة معامل التحريض'),
          stem: L(R`En quelle unité s’exprime l’inductance $L$ d’une bobine ?`, R`In which unit is the inductance $L$ of a coil expressed?`, R`بأي وحدة يعبر عن معامل التحريض $L$ لوشيعة؟`),
          options: [
            ok(L(R`Le henry ($\text{H}$)`, R`The henry ($\text{H}$)`, R`الهنري ($\text{H}$)`)),
            no(L(R`L’ohm ($\Omega$)`, R`The ohm ($\Omega$)`, R`الأوم ($\Omega$)`), L(R`L’ohm est l’unité de la résistance interne $r$, l’autre grandeur de la bobine.`, R`The ohm is the unit of the internal resistance $r$, the coil’s other quantity.`, R`الأوم وحدة المقاومة الداخلية $r$، المقدار الآخر للوشيعة.`), 'coil-model'),
            no(L(R`Le farad ($\text{F}$)`, R`The farad ($\text{F}$)`, R`الفاراد ($\text{F}$)`), L(R`Le farad est l’unité de la capacité d’un condensateur.`, R`The farad is the unit of a capacitor’s capacitance.`, R`الفاراد وحدة سعة المكثف.`), 'units'),
            no(L(R`Le tesla ($\text{T}$)`, R`The tesla ($\text{T}$)`, R`التسلا ($\text{T}$)`), L(R`Le tesla mesure un champ magnétique, pas l’inductance.`, R`The tesla measures a magnetic field, not inductance.`, R`التسلا يقيس المجال المغناطيسي وليس معامل التحريض.`), 'units')
          ], answer: 0,
          explanation: L(R`L’inductance s’exprime en henry : $1\,\text{H}=1\,\text{V}\cdot\text{s}\cdot\text{A}^{-1}$.`, R`Inductance is in henry: $1\,\text{H}=1\,\text{V}\cdot\text{s}\cdot\text{A}^{-1}$.`, R`يعبر عن معامل التحريض بالهنري: $1\,\text{H}=1\,\text{V}\cdot\text{s}\cdot\text{A}^{-1}$.`) },
        { id: 'l1-u2', difficulty: 1, skill: L('Bobine pure', 'Pure coil', 'وشيعة مثالية'),
          stem: L(R`Qu’appelle-t-on une bobine « pure » ?`, R`What is called a “pure” coil?`, R`ماذا نسمي وشيعة «مثالية»؟`),
          options: [
            ok(L(R`Une bobine dont la résistance interne est négligeable : $r\simeq0$`, R`A coil whose internal resistance is negligible: $r\simeq0$`, R`وشيعة مقاومتها الداخلية مهملة: $r\simeq0$`)),
            no(L(R`Une bobine d’inductance nulle : $L=0$`, R`A coil of zero inductance: $L=0$`, R`وشيعة معامل تحريضها منعدم: $L=0$`), L(R`Avec $L=0$, ce ne serait plus qu’un fil : c’est $r$ qui est négligée, pas $L$.`, R`With $L=0$ it would be just a wire: it is $r$ that is neglected, not $L$.`, R`مع $L=0$ لن تكون إلا سلكا: الذي نهمله هو $r$ وليس $L$.`), 'coil-model'),
            no(L(R`Une bobine parcourue par un courant constant`, R`A coil carrying a constant current`, R`وشيعة يمر فيها تيار ثابت`), L(R`« Pure » décrit la bobine elle-même, pas le courant qui la traverse.`, R`“Pure” describes the coil itself, not the current through it.`, R`«مثالية» تصف الوشيعة نفسها وليس التيار الذي يعبرها.`), 'coil-model'),
            no(L(R`Une bobine sans noyau de fer`, R`A coil without an iron core`, R`وشيعة بدون نواة حديدية`), L(R`Le noyau change la valeur de $L$, pas le fait que $r$ soit négligeable.`, R`The core changes the value of $L$, not whether $r$ is negligible.`, R`النواة تغير قيمة $L$ وليس كون $r$ مهملة.`), 'coil-model')
          ], answer: 0,
          explanation: L(R`Une bobine pure est un modèle où l’on néglige la résistance du fil : $r\simeq0$, la bobine n’est plus caractérisée que par $L$.`, R`A pure coil is a model in which the wire’s resistance is neglected: $r\simeq0$, so the coil is described by $L$ alone.`, R`الوشيعة المثالية نموذج نهمل فيه مقاومة السلك: $r\simeq0$، فلا تتميز الوشيعة إلا بـ $L$.`) },
        { id: 'l1-u3', difficulty: 1, skill: L('Lire la droite $u=f\\left(\\frac{di}{dt}\\right)$', 'Reading the line $u=f\\left(\\frac{di}{dt}\\right)$', 'قراءة المستقيم $u=f\\left(\\frac{di}{dt}\\right)$'),
          stem: L(R`Le tracé de $u_{AB}$ en fonction de $\frac{di}{dt}$ est une droite passant par l’origine. Que représente son coefficient directeur ?`, R`The plot of $u_{AB}$ against $\frac{di}{dt}$ is a straight line through the origin. What does its slope represent?`, R`منحنى $u_{AB}$ بدلالة $\frac{di}{dt}$ مستقيم يمر من الأصل. ماذا يمثل معامله الموجه؟`),
          options: [
            ok(L(R`L’inductance $L$ de la bobine`, R`The inductance $L$ of the coil`, R`معامل التحريض $L$ للوشيعة`)),
            no(L(R`La résistance interne $r$`, R`The internal resistance $r$`, R`المقاومة الداخلية $r$`), L(R`$r$ relie $u$ à $i$ (loi d’Ohm), pas à $\frac{di}{dt}$.`, R`$r$ links $u$ to $i$ (Ohm’s law), not to $\frac{di}{dt}$.`, R`$r$ تربط $u$ بـ $i$ (قانون أوم) وليس بـ $\frac{di}{dt}$.`), 'coil-model'),
            no(L(R`L’inverse de l’inductance, $\frac1L$`, R`The reciprocal of the inductance, $\frac1L$`, R`مقلوب معامل التحريض $\frac1L$`), L(R`$u$ est en ordonnée : $u=L\frac{di}{dt}$, donc la pente est $L$ et non $\frac1L$.`, R`$u$ is on the vertical axis: $u=L\frac{di}{dt}$, so the slope is $L$, not $\frac1L$.`, R`$u$ في محور الأراتيب: $u=L\frac{di}{dt}$، إذن الميل هو $L$ وليس $\frac1L$.`), 'derivative-relation'),
            no(L(R`L’intensité $i$ du courant`, R`The current $i$`, R`شدة التيار $i$`), L(R`$i$ varie ; une pente constante ne peut être qu’une caractéristique fixe de la bobine.`, R`$i$ varies; a constant slope can only be a fixed property of the coil.`, R`$i$ يتغير؛ والميل الثابت لا يمكن أن يكون إلا مميزة ثابتة للوشيعة.`), 'derivative-relation')
          ], answer: 0,
          explanation: L(R`La droite traduit $u_{AB}=L\frac{di}{dt}$ : son coefficient directeur est l’inductance $L$.`, R`The line expresses $u_{AB}=L\frac{di}{dt}$: its slope is the inductance $L$.`, R`المستقيم يترجم $u_{AB}=L\frac{di}{dt}$: معامله الموجه هو معامل التحريض $L$.`) }
      ],
      apply: [
        { id: 'l1-a1', difficulty: 2, skill: L('Calculer $L$ à partir du graphe', 'Computing $L$ from the graph', 'حساب $L$ انطلاقا من المبيان'),
          stem: L(R`Sur la droite du paragraphe 2-3, on lit le point $\frac{di}{dt}=40\,\text{A}\cdot\text{s}^{-1}$, $u_{AB}=2{,}0\,\text{V}$. Que vaut $L$ ?`, R`On the line of section 2-3 we read the point $\frac{di}{dt}=40\,\text{A}\cdot\text{s}^{-1}$, $u_{AB}=2.0\,\text{V}$. What is $L$?`, R`على مستقيم الفقرة 2-3 نقرأ النقطة $\frac{di}{dt}=40\,\text{A}\cdot\text{s}^{-1}$ و$u_{AB}=2{,}0\,\text{V}$. ما قيمة $L$؟`),
          options: [
            ok(same(R`$L=50\,\text{mH}$`)),
            no(same(R`$L=80\,\text{H}$`), L(R`On a multiplié $u$ par $\frac{di}{dt}$ ; il faut diviser : $L=\frac{u}{di/dt}$.`, R`You multiplied $u$ by $\frac{di}{dt}$; you must divide: $L=\frac{u}{di/dt}$.`, R`ضربت $u$ في $\frac{di}{dt}$؛ يجب القسمة: $L=\frac{u}{di/dt}$.`), 'algebra'),
            no(same(R`$L=20\,\text{H}$`), L(R`C’est $\frac{di/dt}{u}$, l’inverse de la pente.`, R`That is $\frac{di/dt}{u}$, the reciprocal of the slope.`, R`هذا هو $\frac{di/dt}{u}$، مقلوب الميل.`), 'derivative-relation'),
            no(same(R`$L=5\,\text{mH}$`), L(R`$\frac{2}{40}=0{,}05\,\text{H}=50\,\text{mH}$ : attention à la conversion.`, R`$\frac{2}{40}=0.05\,\text{H}=50\,\text{mH}$: watch the conversion.`, R`$\frac{2}{40}=0{,}05\,\text{H}=50\,\text{mH}$: انتبه للتحويل.`), 'units')
          ], answer: 0,
          explanation: N(R`$L=\dfrac{u_{AB}}{di/dt}=\dfrac{2{,}0}{40}=0{,}05\,\text{H}=50\,\text{mH}$.`) },
        { id: 'l1-a2', difficulty: 2, skill: L('Unité du henry', 'The henry in base units', 'الهنري بوحدات أساسية'),
          stem: L(R`À partir de $u=L\frac{di}{dt}$, à quoi est égal $1\,\text{H}$ ?`, R`From $u=L\frac{di}{dt}$, what is $1\,\text{H}$ equal to?`, R`انطلاقا من $u=L\frac{di}{dt}$، بماذا يساوي $1\,\text{H}$؟`),
          options: [
            ok(same(R`$1\,\text{V}\cdot\text{s}\cdot\text{A}^{-1}$`)),
            no(same(R`$1\,\text{V}\cdot\text{A}\cdot\text{s}^{-1}$`), L(R`$L=\frac{u}{di/dt}=\frac{u\,dt}{di}$ : les secondes sont au numérateur, les ampères au dénominateur.`, R`$L=\frac{u}{di/dt}=\frac{u\,dt}{di}$: seconds go on top, amperes below.`, R`$L=\frac{u}{di/dt}=\frac{u\,dt}{di}$: الثواني في البسط والأمبيرات في المقام.`), 'units'),
            no(same(R`$1\,\Omega\cdot\text{s}^{-1}$`), L(R`$\frac{\text{V}}{\text{A}}=\Omega$, puis on multiplie par des secondes : $\Omega\cdot\text{s}$.`, R`$\frac{\text{V}}{\text{A}}=\Omega$, then multiply by seconds: $\Omega\cdot\text{s}$.`, R`$\frac{\text{V}}{\text{A}}=\Omega$، ثم نضرب في الثواني: $\Omega\cdot\text{s}$.`), 'units'),
            no(same(R`$1\,\text{A}\cdot\text{s}\cdot\text{V}^{-1}$`), L(R`C’est l’unité du farad ($q=Cu$). Pour $L$, il faut $\frac{\text{V}}{\text{A}/\text{s}}$.`, R`That is the farad ($q=Cu$). For $L$ you need $\frac{\text{V}}{\text{A}/\text{s}}$.`, R`هذه وحدة الفاراد ($q=Cu$). بالنسبة لـ $L$ نحتاج $\frac{\text{V}}{\text{A}/\text{s}}$.`), 'units')
          ], answer: 0,
          explanation: L(R`$L=\dfrac{u}{di/dt}$ s’exprime en $\dfrac{\text{V}}{\text{A}\cdot\text{s}^{-1}}=\text{V}\cdot\text{s}\cdot\text{A}^{-1}$, soit aussi $\Omega\cdot\text{s}$.`, R`$L=\dfrac{u}{di/dt}$ is in $\dfrac{\text{V}}{\text{A}\cdot\text{s}^{-1}}=\text{V}\cdot\text{s}\cdot\text{A}^{-1}$, also $\Omega\cdot\text{s}$.`, R`$L=\dfrac{u}{di/dt}$ وحدتها $\dfrac{\text{V}}{\text{A}\cdot\text{s}^{-1}}=\text{V}\cdot\text{s}\cdot\text{A}^{-1}$، أي كذلك $\Omega\cdot\text{s}$.`) }
      ],
      mastery: [
        { id: 'l1-m1', difficulty: 3, skill: L('Comparer deux bobines', 'Comparing two coils', 'مقارنة وشيعتين'),
          stem: L(R`Pour la bobine 1, $u=1{,}5\,\text{V}$ quand $\frac{di}{dt}=30\,\text{A}\cdot\text{s}^{-1}$. Pour la bobine 2, $u=1{,}5\,\text{V}$ quand $\frac{di}{dt}=60\,\text{A}\cdot\text{s}^{-1}$. Laquelle a la plus grande inductance ?`, R`For coil 1, $u=1.5\,\text{V}$ when $\frac{di}{dt}=30\,\text{A}\cdot\text{s}^{-1}$. For coil 2, $u=1.5\,\text{V}$ when $\frac{di}{dt}=60\,\text{A}\cdot\text{s}^{-1}$. Which has the larger inductance?`, R`بالنسبة للوشيعة 1، $u=1{,}5\,\text{V}$ عندما $\frac{di}{dt}=30\,\text{A}\cdot\text{s}^{-1}$. وبالنسبة للوشيعة 2، $u=1{,}5\,\text{V}$ عندما $\frac{di}{dt}=60\,\text{A}\cdot\text{s}^{-1}$. أيهما لها أكبر معامل تحريض؟`),
          options: [
            ok(L(R`La bobine 1 : $L_1=50\,\text{mH}$, le double de $L_2$`, R`Coil 1: $L_1=50\,\text{mH}$, twice $L_2$`, R`الوشيعة 1: $L_1=50\,\text{mH}$، ضعف $L_2$`)),
            no(L(R`La bobine 2, car son courant varie plus vite`, R`Coil 2, because its current changes faster`, R`الوشيعة 2، لأن تيارها يتغير بسرعة أكبر`), L(R`Il faut une variation deux fois plus rapide dans la bobine 2 pour obtenir la même tension : elle « résiste » moins, son $L$ est plus petit.`, R`Coil 2 needs a change twice as fast to give the same voltage: it “resists” less, its $L$ is smaller.`, R`الوشيعة 2 تحتاج تغيرا أسرع بمرتين لتعطي نفس التوتر: إنها «تمانع» أقل، فـ $L$ لها أصغر.`), 'derivative-relation'),
            no(L(R`Elles ont la même inductance, car la tension est la même`, R`They have the same inductance, because the voltage is the same`, R`لهما نفس معامل التحريض لأن التوتر هو نفسه`), L(R`$L$ est le rapport $\frac{u}{di/dt}$ : même $u$ mais $\frac{di}{dt}$ différent donne des $L$ différents.`, R`$L$ is the ratio $\frac{u}{di/dt}$: same $u$ but different $\frac{di}{dt}$ gives different $L$.`, R`$L$ هو النسبة $\frac{u}{di/dt}$: نفس $u$ مع $\frac{di}{dt}$ مختلف يعطي $L$ مختلفا.`), 'derivative-relation'),
            no(L(R`La bobine 1 : $L_1=45\,\text{H}$`, R`Coil 1: $L_1=45\,\text{H}$`, R`الوشيعة 1: $L_1=45\,\text{H}$`), L(R`$1{,}5\times30$ est un produit ; $L_1=\frac{1{,}5}{30}=0{,}05\,\text{H}$.`, R`$1.5\times30$ is a product; $L_1=\frac{1.5}{30}=0.05\,\text{H}$.`, R`$1{,}5\times30$ جداء؛ $L_1=\frac{1{,}5}{30}=0{,}05\,\text{H}$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$L_1=\frac{1{,}5}{30}=0{,}05\,\text{H}=50\,\text{mH}$ et $L_2=\frac{1{,}5}{60}=25\,\text{mH}$ : pour la même tension, la bobine 1 ne laisse le courant varier que deux fois moins vite.`, R`$L_1=\frac{1.5}{30}=0.05\,\text{H}=50\,\text{mH}$ and $L_2=\frac{1.5}{60}=25\,\text{mH}$: for the same voltage, coil 1 lets the current change only half as fast.`, R`$L_1=\frac{1{,}5}{30}=0{,}05\,\text{H}=50\,\text{mH}$ و$L_2=\frac{1{,}5}{60}=25\,\text{mH}$: من أجل نفس التوتر، لا تسمح الوشيعة 1 للتيار بالتغير إلا بسرعة أقل بمرتين.`) },
        { id: 'l1-m2', difficulty: 3, skill: L('Tension et valeur du courant', 'Voltage and current value', 'التوتر وقيمة التيار'),
          stem: L(R`Une bobine pure est traversée par un courant triangulaire. Si l’on traçait $u$ en fonction de $i$ (et non de $\frac{di}{dt}$), obtiendrait-on une droite passant par l’origine ?`, R`A pure coil carries a triangular current. If we plotted $u$ against $i$ (not against $\frac{di}{dt}$), would we get a straight line through the origin?`, R`يعبر وشيعة مثالية تيار مثلثي. إذا خططنا $u$ بدلالة $i$ (وليس بدلالة $\frac{di}{dt}$)، هل نحصل على مستقيم يمر من الأصل؟`),
          options: [
            ok(L(R`Non : pour une même valeur de $i$, $u$ vaut $+U$ si $i$ croît et $-U$ si $i$ décroît`, R`No: for the same value of $i$, $u$ is $+U$ when $i$ rises and $-U$ when $i$ falls`, R`لا: لنفس قيمة $i$، يكون $u$ مساويا لـ $+U$ إذا كان $i$ يتزايد و$-U$ إذا كان يتناقص`)),
            no(L(R`Oui, de pente $L$`, R`Yes, with slope $L$`, R`نعم، ميله $L$`), L(R`Ce serait vrai pour une résistance ($u=Ri$). Pour une bobine, $u$ dépend de la pente de $i(t)$, pas de sa valeur.`, R`That would be true for a resistor ($u=Ri$). For a coil, $u$ depends on the slope of $i(t)$, not its value.`, R`هذا صحيح بالنسبة لموصل أومي ($u=Ri$). أما الوشيعة فـ $u$ يتعلق بميل $i(t)$ وليس بقيمته.`), 'derivative-relation'),
            no(L(R`Oui, de pente $r$`, R`Yes, with slope $r$`, R`نعم، ميله $r$`), L(R`La bobine est pure : $r\simeq0$. Une pente $r$ donnerait une droite horizontale, et ce n’est pas ce qu’on observe.`, R`The coil is pure: $r\simeq0$. A slope $r$ would give a flat line, which is not what is observed.`, R`الوشيعة مثالية: $r\simeq0$. ميل $r$ يعطي مستقيما أفقيا، وليس هذا ما نلاحظه.`), 'coil-model'),
            no(L(R`Non : $u$ est nulle tout le temps, car la bobine est pure`, R`No: $u$ is zero all the time, because the coil is pure`, R`لا: $u$ منعدم دائما لأن الوشيعة مثالية`), L(R`Une bobine pure a une tension nulle seulement si le courant est <em>constant</em>. Ici, il varie.`, R`A pure coil has zero voltage only if the current is <em>constant</em>. Here it varies.`, R`الوشيعة المثالية توترها منعدم فقط إذا كان التيار <em>ثابتا</em>. وهنا هو متغير.`), 'role-coil')
          ], answer: 0,
          explanation: L(R`$u=L\frac{di}{dt}$ ne prend que deux valeurs, $+U$ sur les montées et $-U$ sur les descentes, alors que $i$ parcourt toutes les valeurs : le tracé $u(i)$ est formé de deux segments horizontaux, pas d’une droite passant par l’origine.`, R`$u=L\frac{di}{dt}$ takes only two values, $+U$ on the rises and $-U$ on the falls, while $i$ goes through every value: the plot $u(i)$ is two horizontal segments, not a line through the origin.`, R`$u=L\frac{di}{dt}$ لا يأخذ إلا قيمتين، $+U$ في الصعود و$-U$ في النزول، بينما يمر $i$ بكل القيم: منحنى $u(i)$ قطعتان أفقيتان وليس مستقيما يمر من الأصل.`) }
      ]
    }
  };

  /* ───────── l2 · Tension aux bornes d’une bobine ───────── */
  S.concepts.l2 = {
    sci: L(
R`<p><strong>Loi.</strong> En convention récepteur (flèche de $u_L$ opposée à celle de $i$), la tension aux bornes d’une bobine $(L,r)$ est :</p>
<p>$$u_L=r\,i+L\,\frac{di}{dt}.$$</p>
<ul><li>$r\,i$ : la chute de tension dans le fil (loi d’Ohm) ;</li>
<li>$L\frac{di}{dt}$ : la tension d’auto-induction, présente seulement quand $i$ varie.</li></ul>
<p><strong>Démonstration du modèle.</strong> La bobine réelle se comporte comme une résistance $r$ en série avec une bobine pure. Les tensions s’ajoutent : $u_L=u_r+u_{\text{pure}}=r\,i+L\frac{di}{dt}$.</p>
<p><strong>Cas particuliers.</strong></p>
<ul><li><strong>Courant continu</strong> ($i=I$ constant) : $\frac{di}{dt}=0$, donc $u_L=r\,I$. La bobine se comporte comme un conducteur ohmique de résistance $r$.</li>
<li><strong>Bobine pure</strong> ($r\simeq0$) : $u_L=L\frac{di}{dt}$.</li></ul>
<p><strong>Interprétation physique.</strong> Quand $i$ augmente, $\frac{di}{dt}>0$ : $u_L>ri$, la bobine « freine » la montée. Quand $i$ diminue, $\frac{di}{dt}<0$ : $u_L< ri$ et peut devenir négative, la bobine « pousse » pour retenir le courant.</p>
<p><strong>Erreurs fréquentes.</strong> Écrire $u_L=L\,i$ ; oublier $r\,i$ pour une bobine réelle ; croire que $u_L=0$ en régime permanent pour une bobine réelle (c’est $r\,I$).</p>`,
R`<p><strong>Law.</strong> In receiver convention (arrow of $u_L$ opposite to that of $i$), the voltage across a coil $(L,r)$ is:</p>
<p>$$u_L=r\,i+L\,\frac{di}{dt}.$$</p>
<ul><li>$r\,i$: the voltage drop in the wire (Ohm’s law);</li>
<li>$L\frac{di}{dt}$: the self-induced voltage, present only while $i$ changes.</li></ul>
<p><strong>Where the model comes from.</strong> A real coil behaves like a resistance $r$ in series with a pure coil. The voltages add: $u_L=u_r+u_{\text{pure}}=r\,i+L\frac{di}{dt}$.</p>
<p><strong>Special cases.</strong></p>
<ul><li><strong>Direct current</strong> ($i=I$ constant): $\frac{di}{dt}=0$, so $u_L=r\,I$. The coil behaves like a resistor of resistance $r$.</li>
<li><strong>Pure coil</strong> ($r\simeq0$): $u_L=L\frac{di}{dt}$.</li></ul>
<p><strong>Physical interpretation.</strong> When $i$ rises, $\frac{di}{dt}>0$: $u_L>ri$, the coil “brakes” the rise. When $i$ falls, $\frac{di}{dt}<0$: $u_L< ri$ and can become negative, the coil “pushes” to hold the current back.</p>
<p><strong>Common mistakes.</strong> Writing $u_L=L\,i$; forgetting $r\,i$ for a real coil; believing $u_L=0$ in steady state for a real coil (it is $r\,I$).</p>`,
R`<p><strong>قانون.</strong> في اصطلاح مستقبل (سهم $u_L$ معاكس لسهم $i$)، التوتر بين مربطي وشيعة $(L,r)$ هو:</p>
<p>$$u_L=r\,i+L\,\frac{di}{dt}.$$</p>
<ul><li>$r\,i$: هبوط التوتر في السلك (قانون أوم)؛</li>
<li>$L\frac{di}{dt}$: توتر التحريض الذاتي، لا يوجد إلا عندما يتغير $i$.</li></ul>
<p><strong>من أين يأتي النموذج.</strong> الوشيعة الحقيقية تتصرف كمقاومة $r$ على التوالي مع وشيعة مثالية. التوترات تضاف: $u_L=u_r+u_{\text{pure}}=r\,i+L\frac{di}{dt}$.</p>
<p><strong>حالات خاصة.</strong></p>
<ul><li><strong>تيار مستمر</strong> ($i=I$ ثابت): $\frac{di}{dt}=0$ إذن $u_L=r\,I$. تتصرف الوشيعة كموصل أومي مقاومته $r$.</li>
<li><strong>وشيعة مثالية</strong> ($r\simeq0$): $u_L=L\frac{di}{dt}$.</li></ul>
<p><strong>تأويل فيزيائي.</strong> عندما يتزايد $i$ يكون $\frac{di}{dt}>0$: $u_L>ri$، الوشيعة «تكبح» الصعود. وعندما يتناقص $i$ يكون $\frac{di}{dt}<0$: $u_L< ri$ ويمكن أن يصبح سالبا، الوشيعة «تدفع» لتحافظ على التيار.</p>
<p><strong>أخطاء شائعة.</strong> كتابة $u_L=L\,i$؛ نسيان $r\,i$ في وشيعة حقيقية؛ الاعتقاد أن $u_L=0$ في النظام الدائم لوشيعة حقيقية (إنه $r\,I$).</p>`),
    child: L(
R`<p>La tension de la bobine a deux morceaux. Le premier, $r\,i$, est celui de n’importe quel fil : il existe dès qu’il y a du courant. Le second, $L\frac{di}{dt}$, n’apparaît que quand le courant <em>change</em> : c’est la « résistance au changement ».</p>
<p>Quand le courant est devenu constant, le second morceau disparaît : il ne reste que le fil, $r\,i$.</p>`,
R`<p>The coil’s voltage has two pieces. The first, $r\,i$, is that of any wire: it exists as soon as there is current. The second, $L\frac{di}{dt}$, only appears when the current <em>changes</em>: it is the “resistance to change”.</p>
<p>Once the current has become constant, the second piece disappears: only the wire remains, $r\,i$.</p>`,
R`<p>توتر الوشيعة جزءان. الأول $r\,i$ هو توتر أي سلك: يوجد بمجرد وجود تيار. والثاني $L\frac{di}{dt}$ لا يظهر إلا عندما <em>يتغير</em> التيار: إنه «مقاومة التغير».</p>
<p>عندما يصبح التيار ثابتا يختفي الجزء الثاني: لا يبقى إلا السلك $r\,i$.</p>`),
    stages: {
      understand: [
        { id: 'l2-u1', difficulty: 1, skill: L('La loi de la bobine', 'The coil’s law', 'قانون الوشيعة'),
          stem: L(R`En convention récepteur, quelle est la tension aux bornes d’une bobine $(L,r)$ ?`, R`In receiver convention, what is the voltage across a coil $(L,r)$?`, R`في اصطلاح مستقبل، ما التوتر بين مربطي وشيعة $(L,r)$؟`),
          options: [
            ok(same(R`$u_L=r\,i+L\,\dfrac{di}{dt}$`)),
            no(same(R`$u_L=L\,i+r\,\dfrac{di}{dt}$`), L(R`Les rôles sont inversés : $r$ multiplie $i$ (loi d’Ohm), $L$ multiplie $\frac{di}{dt}$.`, R`The roles are swapped: $r$ multiplies $i$ (Ohm’s law), $L$ multiplies $\frac{di}{dt}$.`, R`الأدوار معكوسة: $r$ تضرب $i$ (قانون أوم)، و$L$ تضرب $\frac{di}{dt}$.`), 'derivative-relation'),
            no(same(R`$u_L=r\,i-L\,\dfrac{di}{dt}$`), L(R`En convention récepteur, les deux termes s’ajoutent.`, R`In receiver convention the two terms add.`, R`في اصطلاح مستقبل يضاف الحدان.`), 'sign'),
            no(same(R`$u_L=L\,\dfrac{di}{dt}$`), L(R`C’est vrai seulement pour une bobine pure ; une bobine $(L,r)$ a aussi le terme $r\,i$.`, R`That holds only for a pure coil; a coil $(L,r)$ also has the $r\,i$ term.`, R`هذا صحيح فقط لوشيعة مثالية؛ الوشيعة $(L,r)$ لها أيضا الحد $r\,i$.`), 'coil-model')
          ], answer: 0,
          explanation: L(R`Modèle : résistance $r$ en série avec une bobine pure, donc $u_L=r\,i+L\frac{di}{dt}$.`, R`Model: resistance $r$ in series with a pure coil, so $u_L=r\,i+L\frac{di}{dt}$.`, R`النموذج: مقاومة $r$ على التوالي مع وشيعة مثالية، إذن $u_L=r\,i+L\frac{di}{dt}$.`) },
        { id: 'l2-u2', difficulty: 1, skill: L('Régime permanent', 'Steady state', 'النظام الدائم'),
          stem: L(R`Une bobine $(L,r)$ est parcourue par un courant constant $I$. Que vaut $u_L$ ?`, R`A coil $(L,r)$ carries a constant current $I$. What is $u_L$?`, R`يمر في وشيعة $(L,r)$ تيار ثابت $I$. ما قيمة $u_L$؟`),
          options: [
            ok(same(R`$u_L=r\,I$`)),
            no(same(R`$u_L=0$`), L(R`$u_L=0$ seulement pour une bobine pure. Ici, il reste la chute de tension $rI$ dans le fil.`, R`$u_L=0$ only for a pure coil. Here the drop $rI$ in the wire remains.`, R`$u_L=0$ فقط لوشيعة مثالية. هنا يبقى هبوط التوتر $rI$ في السلك.`), 'regime'),
            no(same(R`$u_L=L\,I$`), L(R`$L$ multiplie $\frac{di}{dt}$, qui est nul ici ; $L\,I$ n’est pas une tension.`, R`$L$ multiplies $\frac{di}{dt}$, which is zero here; $L\,I$ is not a voltage.`, R`$L$ تضرب $\frac{di}{dt}$ المنعدم هنا؛ و$L\,I$ ليس توترا.`), 'derivative-relation'),
            no(same(R`$u_L=(r+L)\,I$`), L(R`On n’additionne pas une résistance et une inductance ; le terme en $L$ s’annule car $\frac{dI}{dt}=0$.`, R`You cannot add a resistance and an inductance; the $L$ term vanishes because $\frac{dI}{dt}=0$.`, R`لا نجمع مقاومة ومعامل تحريض؛ الحد الذي فيه $L$ ينعدم لأن $\frac{dI}{dt}=0$.`), 'units')
          ], answer: 0,
          explanation: L(R`$i=I$ constant donne $\frac{di}{dt}=0$, donc $u_L=rI$ : en continu, la bobine se comporte comme un conducteur ohmique de résistance $r$.`, R`$i=I$ constant gives $\frac{di}{dt}=0$, so $u_L=rI$: in DC the coil behaves like a resistor of resistance $r$.`, R`$i=I$ ثابت يعطي $\frac{di}{dt}=0$، إذن $u_L=rI$: في التيار المستمر تتصرف الوشيعة كموصل أومي مقاومته $r$.`) },
        { id: 'l2-u3', difficulty: 1, skill: L('Signe de $u_L$', 'Sign of $u_L$', 'إشارة $u_L$'),
          stem: L(R`Dans une bobine pure, le courant $i$ (positif) est en train de diminuer. Quel est le signe de $u_L$ ?`, R`In a pure coil, the (positive) current $i$ is decreasing. What is the sign of $u_L$?`, R`في وشيعة مثالية، التيار $i$ (الموجب) في تناقص. ما إشارة $u_L$؟`),
          options: [
            ok(L(R`Négatif, car $\frac{di}{dt}<0$`, R`Negative, because $\frac{di}{dt}<0$`, R`سالبة، لأن $\frac{di}{dt}<0$`)),
            no(L(R`Positif, car $i>0$`, R`Positive, because $i>0$`, R`موجبة، لأن $i>0$`), L(R`Le signe de $u_L=L\frac{di}{dt}$ est celui de $\frac{di}{dt}$, pas celui de $i$.`, R`The sign of $u_L=L\frac{di}{dt}$ is that of $\frac{di}{dt}$, not of $i$.`, R`إشارة $u_L=L\frac{di}{dt}$ هي إشارة $\frac{di}{dt}$ وليس إشارة $i$.`), 'derivative-relation'),
            no(L(R`Nul, car la bobine est pure`, R`Zero, because the coil is pure`, R`منعدم، لأن الوشيعة مثالية`), L(R`Pure veut dire $r\simeq0$ ; le terme $L\frac{di}{dt}$ existe dès que $i$ varie.`, R`Pure means $r\simeq0$; the term $L\frac{di}{dt}$ exists as soon as $i$ changes.`, R`مثالية تعني $r\simeq0$؛ والحد $L\frac{di}{dt}$ يوجد بمجرد تغير $i$.`), 'coil-model'),
            no(L(R`On ne peut pas savoir sans connaître $L$`, R`Impossible to tell without knowing $L$`, R`لا يمكن معرفة ذلك دون معرفة $L$`), L(R`$L$ est toujours positif : il ne change pas le signe.`, R`$L$ is always positive: it does not change the sign.`, R`$L$ موجب دائما: لا يغير الإشارة.`), 'derivative-relation')
          ], answer: 0,
          explanation: L(R`$u_L=L\frac{di}{dt}$ avec $L>0$ et $\frac{di}{dt}<0$ : $u_L<0$. La bobine se comporte alors comme un générateur qui tente de maintenir le courant.`, R`$u_L=L\frac{di}{dt}$ with $L>0$ and $\frac{di}{dt}<0$: $u_L<0$. The coil then acts like a generator trying to keep the current going.`, R`$u_L=L\frac{di}{dt}$ مع $L>0$ و$\frac{di}{dt}<0$: $u_L<0$. تتصرف الوشيعة حينئذ كمولد يحاول الحفاظ على التيار.`) }
      ],
      apply: [
        { id: 'l2-a1', difficulty: 2, skill: L('Calculer $u_L$', 'Computing $u_L$', 'حساب $u_L$'),
          stem: L(R`Bobine $L=0{,}2\,\text{H}$, $r=8\,\Omega$. À un instant, $i=0{,}5\,\text{A}$ et $\frac{di}{dt}=30\,\text{A}\cdot\text{s}^{-1}$. Que vaut $u_L$ ?`, R`Coil $L=0.2\,\text{H}$, $r=8\,\Omega$. At some instant $i=0.5\,\text{A}$ and $\frac{di}{dt}=30\,\text{A}\cdot\text{s}^{-1}$. What is $u_L$?`, R`وشيعة $L=0{,}2\,\text{H}$ و$r=8\,\Omega$. في لحظة ما $i=0{,}5\,\text{A}$ و$\frac{di}{dt}=30\,\text{A}\cdot\text{s}^{-1}$. ما قيمة $u_L$؟`),
          options: [
            ok(same(R`$u_L=10\,\text{V}$`)),
            no(same(R`$u_L=6\,\text{V}$`), L(R`C’est seulement $L\frac{di}{dt}$ : il manque $ri=4\,\text{V}$.`, R`That is only $L\frac{di}{dt}$: $ri=4\,\text{V}$ is missing.`, R`هذا فقط $L\frac{di}{dt}$: ينقص $ri=4\,\text{V}$.`), 'coil-model'),
            no(same(R`$u_L=4\,\text{V}$`), L(R`C’est seulement $ri$ : le courant varie, il faut ajouter $L\frac{di}{dt}=6\,\text{V}$.`, R`That is only $ri$: the current is changing, add $L\frac{di}{dt}=6\,\text{V}$.`, R`هذا فقط $ri$: التيار متغير، يجب إضافة $L\frac{di}{dt}=6\,\text{V}$.`), 'derivative-relation'),
            no(same(R`$u_L=-2\,\text{V}$`), L(R`En convention récepteur, les deux termes s’ajoutent : $4+6$.`, R`In receiver convention the two terms add: $4+6$.`, R`في اصطلاح مستقبل يضاف الحدان: $4+6$.`), 'sign')
          ], answer: 0,
          explanation: L(R`$u_L=ri+L\frac{di}{dt}=8\times0{,}5+0{,}2\times30=4+6=10\,\text{V}$.`, R`$u_L=ri+L\frac{di}{dt}=8\times0.5+0.2\times30=4+6=10\,\text{V}$.`, R`$u_L=ri+L\frac{di}{dt}=8\times0{,}5+0{,}2\times30=4+6=10\,\text{V}$.`) },
        { id: 'l2-a2', difficulty: 2, skill: L('Mesurer $r$ en continu', 'Measuring $r$ with DC', 'قياس $r$ في التيار المستمر'),
          stem: L(R`Une bobine est parcourue par un courant continu $I=0{,}25\,\text{A}$ ; on mesure $u_L=3\,\text{V}$. Qu’en déduit-on ?`, R`A coil carries a direct current $I=0.25\,\text{A}$; we measure $u_L=3\,\text{V}$. What can we deduce?`, R`يمر في وشيعة تيار مستمر $I=0{,}25\,\text{A}$؛ نقيس $u_L=3\,\text{V}$. ماذا نستنتج؟`),
          options: [
            ok(same(R`$r=12\,\Omega$`)),
            no(same(R`$L=12\,\text{H}$`), L(R`En continu, le terme $L\frac{di}{dt}$ est nul : la mesure ne donne aucune information sur $L$.`, R`With DC the term $L\frac{di}{dt}$ is zero: the measurement says nothing about $L$.`, R`في التيار المستمر الحد $L\frac{di}{dt}$ منعدم: القياس لا يعطي أي معلومة عن $L$.`), 'derivative-relation'),
            no(same(R`$r=0{,}75\,\Omega$`), L(R`$3\times0{,}25$ est un produit ; la loi d’Ohm donne $r=\frac{u_L}{I}$.`, R`$3\times0.25$ is a product; Ohm’s law gives $r=\frac{u_L}{I}$.`, R`$3\times0{,}25$ جداء؛ قانون أوم يعطي $r=\frac{u_L}{I}$.`), 'algebra'),
            no(L(R`Rien : une bobine a une tension nulle en continu`, R`Nothing: a coil has zero voltage with DC`, R`لا شيء: توتر الوشيعة منعدم في التيار المستمر`), L(R`C’est vrai pour une bobine pure. Une tension de $3\,\text{V}$ en continu révèle justement $r$.`, R`That holds for a pure coil. A $3\,\text{V}$ DC voltage reveals precisely $r$.`, R`هذا صحيح لوشيعة مثالية. توتر $3\,\text{V}$ في التيار المستمر يكشف بالضبط عن $r$.`), 'coil-model')
          ], answer: 0,
          explanation: L(R`En continu, $u_L=rI$, donc $r=\frac{u_L}{I}=\frac{3}{0{,}25}=12\,\Omega$.`, R`In DC, $u_L=rI$, so $r=\frac{u_L}{I}=\frac{3}{0.25}=12\,\Omega$.`, R`في التيار المستمر $u_L=rI$، إذن $r=\frac{u_L}{I}=\frac{3}{0{,}25}=12\,\Omega$.`) }
      ],
      mastery: [
        { id: 'l2-m1', difficulty: 3, skill: L('Courant en rampe', 'A ramp current', 'تيار على شكل منحدر'),
          stem: L(R`Une bobine pure ($L=0{,}1\,\text{H}$) est traversée par $i(t)=2t$ ($i$ en $\text{A}$, $t$ en $\text{s}$) pour $0\le t\le1\,\text{s}$. Que vaut $u_L$ sur cet intervalle ?`, R`A pure coil ($L=0.1\,\text{H}$) carries $i(t)=2t$ ($i$ in $\text{A}$, $t$ in $\text{s}$) for $0\le t\le1\,\text{s}$. What is $u_L$ on this interval?`, R`يعبر وشيعة مثالية ($L=0{,}1\,\text{H}$) التيار $i(t)=2t$ ($i$ بـ $\text{A}$ و$t$ بـ $\text{s}$) من أجل $0\le t\le1\,\text{s}$. ما قيمة $u_L$ في هذا المجال؟`),
          options: [
            ok(L(R`$u_L=0{,}2\,\text{V}$, constante`, R`$u_L=0.2\,\text{V}$, constant`, R`$u_L=0{,}2\,\text{V}$، ثابت`)),
            no(L(R`$u_L=0{,}2\,t$ (en V)`, R`$u_L=0.2\,t$ (in V)`, R`$u_L=0{,}2\,t$ (بالفولط)`), L(R`C’est $L\,i$ : on a oublié de dériver. $u_L=L\frac{di}{dt}$ avec $\frac{di}{dt}=2$.`, R`That is $L\,i$: you forgot to differentiate. $u_L=L\frac{di}{dt}$ with $\frac{di}{dt}=2$.`, R`هذا $L\,i$: نسيت الاشتقاق. $u_L=L\frac{di}{dt}$ مع $\frac{di}{dt}=2$.`), 'derivative-relation'),
            no(same(R`$u_L=0$`), L(R`Le courant augmente : $\frac{di}{dt}=2\,\text{A}\cdot\text{s}^{-1}\neq0$.`, R`The current is rising: $\frac{di}{dt}=2\,\text{A}\cdot\text{s}^{-1}\neq0$.`, R`التيار يتزايد: $\frac{di}{dt}=2\,\text{A}\cdot\text{s}^{-1}\neq0$.`), 'role-coil'),
            no(L(R`$u_L=20\,\text{V}$, constante`, R`$u_L=20\,\text{V}$, constant`, R`$u_L=20\,\text{V}$، ثابت`), L(R`$L\frac{di}{dt}=0{,}1\times2$ ; on a divisé au lieu de multiplier.`, R`$L\frac{di}{dt}=0.1\times2$; you divided instead of multiplying.`, R`$L\frac{di}{dt}=0{,}1\times2$؛ قسمت بدل أن تضرب.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$\frac{di}{dt}=2\,\text{A}\cdot\text{s}^{-1}$ (constante), donc $u_L=L\frac{di}{dt}=0{,}1\times2=0{,}2\,\text{V}$ : un courant qui croît à vitesse constante donne une tension constante.`, R`$\frac{di}{dt}=2\,\text{A}\cdot\text{s}^{-1}$ (constant), so $u_L=L\frac{di}{dt}=0.1\times2=0.2\,\text{V}$: a current rising at a constant rate gives a constant voltage.`, R`$\frac{di}{dt}=2\,\text{A}\cdot\text{s}^{-1}$ (ثابت)، إذن $u_L=L\frac{di}{dt}=0{,}1\times2=0{,}2\,\text{V}$: تيار يتزايد بسرعة ثابتة يعطي توترا ثابتا.`) },
        { id: 'l2-m2', difficulty: 3, skill: L('Tension à $t=0$', 'Voltage at $t=0$', 'التوتر عند $t=0$'),
          stem: L(R`Bobine $L=50\,\text{mH}$, $r=20\,\Omega$, traversée par $i(t)=0{,}3\left(1-e^{-t/\tau}\right)$ (en A) avec $\tau=5\,\text{ms}$. Que vaut $u_L$ à $t=0$ ?`, R`Coil $L=50\,\text{mH}$, $r=20\,\Omega$, carrying $i(t)=0.3\left(1-e^{-t/\tau}\right)$ (in A) with $\tau=5\,\text{ms}$. What is $u_L$ at $t=0$?`, R`وشيعة $L=50\,\text{mH}$ و$r=20\,\Omega$ يعبرها $i(t)=0{,}3\left(1-e^{-t/\tau}\right)$ (بـ A) مع $\tau=5\,\text{ms}$. ما قيمة $u_L$ عند $t=0$؟`),
          options: [
            ok(same(R`$u_L(0)=3\,\text{V}$`)),
            no(same(R`$u_L(0)=0$`), L(R`$i(0)=0$ annule seulement $ri$ ; à $t=0$, $i$ varie le plus vite, donc $L\frac{di}{dt}$ est maximal.`, R`$i(0)=0$ only cancels $ri$; at $t=0$ the current changes fastest, so $L\frac{di}{dt}$ is largest.`, R`$i(0)=0$ يلغي فقط $ri$؛ عند $t=0$ يتغير $i$ بأكبر سرعة، إذن $L\frac{di}{dt}$ قصوي.`), 'derivative-relation'),
            no(same(R`$u_L(0)=6\,\text{V}$`), L(R`$6\,\text{V}=r\times0{,}3$ est la valeur finale, en régime permanent.`, R`$6\,\text{V}=r\times0.3$ is the final, steady-state value.`, R`$6\,\text{V}=r\times0{,}3$ هي القيمة النهائية في النظام الدائم.`), 'regime'),
            no(N(R`$u_L(0)=0{,}015\,\text{V}$`), L(R`C’est $L\times0{,}3$ : on a pris $i$ au lieu de $\frac{di}{dt}$. À $t=0$, $\frac{di}{dt}=\frac{0{,}3}{\tau}=60\,\text{A}\cdot\text{s}^{-1}$.`, R`That is $L\times0.3$: you used $i$ instead of $\frac{di}{dt}$. At $t=0$, $\frac{di}{dt}=\frac{0.3}{\tau}=60\,\text{A}\cdot\text{s}^{-1}$.`, R`هذا $L\times0{,}3$: أخذت $i$ عوض $\frac{di}{dt}$. عند $t=0$ لدينا $\frac{di}{dt}=\frac{0{,}3}{\tau}=60\,\text{A}\cdot\text{s}^{-1}$.`), 'derivative-relation')
          ], answer: 0,
          explanation: L(R`$\frac{di}{dt}=\frac{0{,}3}{\tau}e^{-t/\tau}$, soit $60\,\text{A}\cdot\text{s}^{-1}$ à $t=0$. Avec $i(0)=0$ : $u_L(0)=r\times0+0{,}05\times60=3\,\text{V}$.`, R`$\frac{di}{dt}=\frac{0.3}{\tau}e^{-t/\tau}$, i.e. $60\,\text{A}\cdot\text{s}^{-1}$ at $t=0$. With $i(0)=0$: $u_L(0)=r\times0+0.05\times60=3\,\text{V}$.`, R`$\frac{di}{dt}=\frac{0{,}3}{\tau}e^{-t/\tau}$ أي $60\,\text{A}\cdot\text{s}^{-1}$ عند $t=0$. ومع $i(0)=0$: $u_L(0)=r\times0+0{,}05\times60=3\,\text{V}$.`) }
      ]
    }
  };

  /* ───────── l3 · Mesurer L avec un signal triangulaire ───────── */
  S.concepts.l3 = {
    sci: L(
R`<p><strong>Montage (III et exercice 1).</strong> Un GBF délivre une tension triangulaire ; il alimente en série une bobine de résistance négligeable et un conducteur ohmique de grande résistance $R$. La masse de l’oscilloscope est placée <em>entre</em> la bobine et $R$.</p>
<ul><li>Voie $Y_1$ : $u_1=u_L=L\frac{di}{dt}$ ;</li>
<li>Voie $Y_2$ : elle affiche la tension de $R$ orientée dans l’autre sens, $u_2=-u_R=-R\,i$.</li></ul>
<p><strong>Démonstration.</strong> De $u_2=-Ri$ on tire $i=-\frac{u_2}{R}$, donc $\frac{di}{dt}=-\frac1R\frac{du_2}{dt}$. En reportant dans $u_1=L\frac{di}{dt}$ :</p>
<p>$$u_1=-\frac{L}{R}\,\frac{du_2}{dt}\quad\Longrightarrow\quad L=-\frac{u_1\,R}{\dfrac{du_2}{dt}}.$$</p>
<p><strong>Pourquoi un signal triangulaire ?</strong> Sur chaque demi-période, $u_2$ (donc $i$) varie linéairement : $\frac{du_2}{dt}$ est constant, et $u_1$ est constante. On voit donc un <strong>créneau</strong> sur $Y_1$ : la bobine « dérive » le courant. Il suffit de lire un palier de $u_1$ et la pente de $u_2$ sur la même demi-période.</p>
<p><strong>Valeurs du cours (III).</strong> $R=20\,\text{k}\Omega$, $u_1=-0{,}05\,\text{V}$ et $\frac{du_2}{dt}=4\times10^{3}\,\text{V}\cdot\text{s}^{-1}$ : $L=\frac{0{,}05\times20\times10^{3}}{4\times10^{3}}=0{,}25\,\text{H}$.</p>
<p><strong>Pourquoi $r$ doit être négligeable.</strong> Sinon $u_1=ri+L\frac{di}{dt}$ : le terme $ri$ ajouterait une partie triangulaire et $u_1$ ne serait plus un créneau.</p>`,
R`<p><strong>Set-up (III and exercise 1).</strong> A function generator delivers a triangular voltage; it feeds, in series, a coil of negligible resistance and a resistor of large resistance $R$. The oscilloscope ground is placed <em>between</em> the coil and $R$.</p>
<ul><li>Channel $Y_1$: $u_1=u_L=L\frac{di}{dt}$;</li>
<li>Channel $Y_2$: it shows the voltage of $R$ taken the other way round, $u_2=-u_R=-R\,i$.</li></ul>
<p><strong>Derivation.</strong> From $u_2=-Ri$ we get $i=-\frac{u_2}{R}$, so $\frac{di}{dt}=-\frac1R\frac{du_2}{dt}$. Substituting into $u_1=L\frac{di}{dt}$:</p>
<p>$$u_1=-\frac{L}{R}\,\frac{du_2}{dt}\quad\Longrightarrow\quad L=-\frac{u_1\,R}{\dfrac{du_2}{dt}}.$$</p>
<p><strong>Why a triangular signal?</strong> On each half-period $u_2$ (hence $i$) varies linearly: $\frac{du_2}{dt}$ is constant, and $u_1$ is constant. So a <strong>square wave</strong> appears on $Y_1$: the coil “differentiates” the current. Read one level of $u_1$ and the slope of $u_2$ on the same half-period.</p>
<p><strong>Values of the course (III).</strong> $R=20\,\text{k}\Omega$, $u_1=-0.05\,\text{V}$ and $\frac{du_2}{dt}=4\times10^{3}\,\text{V}\cdot\text{s}^{-1}$: $L=\frac{0.05\times20\times10^{3}}{4\times10^{3}}=0.25\,\text{H}$.</p>
<p><strong>Why $r$ must be negligible.</strong> Otherwise $u_1=ri+L\frac{di}{dt}$: the $ri$ term would add a triangular part and $u_1$ would no longer be a square wave.</p>`,
R`<p><strong>التركيب (III والتمرين 1).</strong> يعطي GBF توترا مثلثيا؛ يغذي على التوالي وشيعة مقاومتها مهملة وموصلا أوميا مقاومته $R$ كبيرة. توضع كتلة راسم التذبذب <em>بين</em> الوشيعة و$R$.</p>
<ul><li>المدخل $Y_1$: $u_1=u_L=L\frac{di}{dt}$؛</li>
<li>المدخل $Y_2$: يعرض توتر $R$ موجها في المنحى المعاكس، $u_2=-u_R=-R\,i$.</li></ul>
<p><strong>البرهان.</strong> من $u_2=-Ri$ نستنتج $i=-\frac{u_2}{R}$، إذن $\frac{di}{dt}=-\frac1R\frac{du_2}{dt}$. وبالتعويض في $u_1=L\frac{di}{dt}$:</p>
<p>$$u_1=-\frac{L}{R}\,\frac{du_2}{dt}\quad\Longrightarrow\quad L=-\frac{u_1\,R}{\dfrac{du_2}{dt}}.$$</p>
<p><strong>لماذا إشارة مثلثية؟</strong> في كل نصف دور يتغير $u_2$ (أي $i$) خطيا: $\frac{du_2}{dt}$ ثابت، و$u_1$ ثابت. نرى إذن <strong>إشارة مربعية</strong> على $Y_1$: الوشيعة «تشتق» التيار. يكفي قراءة مستوى $u_1$ وميل $u_2$ في نفس نصف الدور.</p>
<p><strong>قيم الدرس (III).</strong> $R=20\,\text{k}\Omega$ و$u_1=-0{,}05\,\text{V}$ و$\frac{du_2}{dt}=4\times10^{3}\,\text{V}\cdot\text{s}^{-1}$: $L=\frac{0{,}05\times20\times10^{3}}{4\times10^{3}}=0{,}25\,\text{H}$.</p>
<p><strong>لماذا يجب أن تكون $r$ مهملة.</strong> وإلا فإن $u_1=ri+L\frac{di}{dt}$: الحد $ri$ يضيف جزءا مثلثيا ولن يبقى $u_1$ إشارة مربعية.</p>`),
    child: L(
R`<p>La voie $Y_2$ montre le courant (au signe près) : une rampe qui monte, puis qui descend. La voie $Y_1$ montre la bobine : elle ne regarde que la <em>pente</em> du courant. Pente constante vers le haut → tension constante ; pente constante vers le bas → tension constante de signe opposé. D’où le créneau.</p>
<p>Comparer la hauteur du créneau avec la pente de la rampe donne directement $L$.</p>`,
R`<p>Channel $Y_2$ shows the current (up to a sign): a ramp going up, then down. Channel $Y_1$ shows the coil: it only looks at the <em>slope</em> of the current. Constant upward slope → constant voltage; constant downward slope → constant voltage of opposite sign. Hence the square wave.</p>
<p>Comparing the height of the square wave with the slope of the ramp gives $L$ directly.</p>`,
R`<p>المدخل $Y_2$ يبين التيار (إلى الإشارة): منحدر يصعد ثم ينزل. والمدخل $Y_1$ يبين الوشيعة: إنها لا تنظر إلا إلى <em>ميل</em> التيار. ميل ثابت نحو الأعلى ← توتر ثابت؛ ميل ثابت نحو الأسفل ← توتر ثابت بإشارة معاكسة. ومن هنا الإشارة المربعية.</p>
<p>مقارنة ارتفاع الإشارة المربعية بميل المنحدر تعطي $L$ مباشرة.</p>`),
    stages: {
      understand: [
        { id: 'l3-u1', difficulty: 1, skill: L('Rôle du signal triangulaire', 'Role of the triangular signal', 'دور الإشارة المثلثية'),
          stem: L(R`Pourquoi utilise-t-on un signal triangulaire pour mesurer $L$ ?`, R`Why is a triangular signal used to measure $L$?`, R`لماذا نستعمل إشارة مثلثية لقياس $L$؟`),
          options: [
            ok(L(R`Sur chaque demi-période, $\frac{di}{dt}$ est constant, donc $u_L$ est constante et facile à lire`, R`On each half-period $\frac{di}{dt}$ is constant, so $u_L$ is constant and easy to read`, R`في كل نصف دور يكون $\frac{di}{dt}$ ثابتا، إذن $u_L$ ثابت وسهل القراءة`)),
            no(L(R`Pour que le courant soit constant`, R`So that the current is constant`, R`لكي يكون التيار ثابتا`), L(R`Un courant constant donnerait $u_L=0$ : impossible de mesurer $L$.`, R`A constant current would give $u_L=0$: $L$ could not be measured.`, R`التيار الثابت يعطي $u_L=0$: لا يمكن قياس $L$.`), 'role-coil'),
            no(L(R`Pour que $u_L$ soit aussi triangulaire`, R`So that $u_L$ is triangular too`, R`لكي يكون $u_L$ مثلثيا أيضا`), L(R`$u_L$ suit la pente du courant, pas sa valeur : elle est en créneau.`, R`$u_L$ follows the slope of the current, not its value: it is a square wave.`, R`$u_L$ يتبع ميل التيار وليس قيمته: إنه إشارة مربعية.`), 'derivative-relation'),
            no(L(R`Pour annuler la résistance de la bobine`, R`To cancel the coil’s resistance`, R`لإلغاء مقاومة الوشيعة`), L(R`La forme du signal ne change pas $r$ ; c’est le choix d’une bobine de faible $r$ qui permet de la négliger.`, R`The signal’s shape does not change $r$; choosing a low-$r$ coil is what allows it to be neglected.`, R`شكل الإشارة لا يغير $r$؛ اختيار وشيعة ذات $r$ صغيرة هو الذي يسمح بإهمالها.`), 'coil-model')
          ], answer: 0,
          explanation: L(R`Un courant triangulaire varie à vitesse constante sur chaque demi-période ; $u_L=L\frac{di}{dt}$ y est donc constante : on lit un palier.`, R`A triangular current changes at a constant rate on each half-period; $u_L=L\frac{di}{dt}$ is therefore constant there: you read a level.`, R`التيار المثلثي يتغير بسرعة ثابتة في كل نصف دور؛ $u_L=L\frac{di}{dt}$ إذن ثابت: نقرأ مستوى.`) },
        { id: 'l3-u2', difficulty: 1, skill: L('Signe de la voie $Y_2$', 'Sign on channel $Y_2$', 'إشارة المدخل $Y_2$'),
          stem: L(R`Pourquoi la voie $Y_2$ affiche-t-elle $u_2=-R\,i$ et non $+R\,i$ ?`, R`Why does channel $Y_2$ show $u_2=-R\,i$ and not $+R\,i$?`, R`لماذا يعرض المدخل $Y_2$ التوتر $u_2=-R\,i$ وليس $+R\,i$؟`),
          options: [
            ok(L(R`La masse est entre la bobine et $R$ : $Y_2$ mesure la tension de $R$ orientée en sens inverse`, R`The ground is between the coil and $R$: $Y_2$ measures the voltage of $R$ taken the other way round`, R`الكتلة بين الوشيعة و$R$: يقيس $Y_2$ توتر $R$ موجها في المنحى المعاكس`)),
            no(L(R`Parce que la résistance $R$ est négative`, R`Because the resistance $R$ is negative`, R`لأن المقاومة $R$ سالبة`), L(R`Une résistance est toujours positive ; le signe vient du branchement de l’oscilloscope.`, R`A resistance is always positive; the sign comes from how the oscilloscope is connected.`, R`المقاومة موجبة دائما؛ الإشارة تأتي من طريقة ربط راسم التذبذب.`), 'additivity'),
            no(L(R`Parce que la bobine inverse le courant`, R`Because the coil reverses the current`, R`لأن الوشيعة تعكس التيار`), L(R`Le même courant $i$ traverse la bobine et $R$ (montage série).`, R`The same current $i$ flows through the coil and $R$ (series circuit).`, R`نفس التيار $i$ يعبر الوشيعة و$R$ (تركيب على التوالي).`), 'additivity'),
            no(L(R`Parce que le courant est toujours négatif`, R`Because the current is always negative`, R`لأن التيار سالب دائما`), L(R`$i$ change de signe avec le signal ; le signe moins est le même pour toutes les valeurs.`, R`$i$ changes sign with the signal; the minus sign is the same for every value.`, R`$i$ تتغير إشارته مع الإشارة؛ والإشارة السالبة هي نفسها لكل القيم.`), 'additivity')
          ], answer: 0,
          explanation: L(R`Les deux voies sont référencées à la masse commune, placée au milieu : $Y_2$ mesure le potentiel de l’autre borne de $R$ par rapport à ce point, soit $-u_R=-Ri$.`, R`Both channels are referenced to the common ground in the middle: $Y_2$ measures the potential of the other end of $R$ relative to that point, i.e. $-u_R=-Ri$.`, R`المدخلان مرجعهما الكتلة المشتركة في الوسط: يقيس $Y_2$ جهد المربط الآخر لـ $R$ بالنسبة لهذه النقطة، أي $-u_R=-Ri$.`) },
        { id: 'l3-u3', difficulty: 1, skill: L('Forme de $u_b$', 'Shape of $u_b$', 'شكل $u_b$'),
          stem: L(R`Pendant une demi-période où $u_R$ croît linéairement, comment est $u_b$, la tension de la bobine pure ?`, R`During a half-period in which $u_R$ rises linearly, what does $u_b$, the pure coil’s voltage, look like?`, R`خلال نصف دور يتزايد فيه $u_R$ خطيا، كيف يكون $u_b$، توتر الوشيعة المثالية؟`),
          options: [
            ok(L(R`Constante (un palier du créneau)`, R`Constant (one level of the square wave)`, R`ثابت (مستوى من الإشارة المربعية)`)),
            no(L(R`Elle croît linéairement elle aussi`, R`It rises linearly too`, R`يتزايد خطيا هو أيضا`), L(R`$u_b$ dépend de la pente de $u_R$, constante sur la demi-période, pas de sa valeur.`, R`$u_b$ depends on the slope of $u_R$, constant on the half-period, not on its value.`, R`$u_b$ يتعلق بميل $u_R$ الثابت في نصف الدور وليس بقيمته.`), 'derivative-relation'),
            no(L(R`Nulle`, R`Zero`, R`منعدم`), L(R`Le courant varie, donc $L\frac{di}{dt}\neq0$.`, R`The current is changing, so $L\frac{di}{dt}\neq0$.`, R`التيار يتغير، إذن $L\frac{di}{dt}\neq0$.`), 'role-coil'),
            no(L(R`Elle décroît linéairement`, R`It falls linearly`, R`يتناقص خطيا`), L(R`Une dérivée d’une fonction affine est constante : pas de rampe sur $u_b$.`, R`The derivative of a linear function is constant: no ramp on $u_b$.`, R`مشتقة دالة تآلفية ثابتة: لا منحدر على $u_b$.`), 'derivative-relation')
          ], answer: 0,
          explanation: L(R`$u_b=-\frac LR\frac{du_R}{dt}$ et $\frac{du_R}{dt}$ est constant sur la demi-période : $u_b$ est constante. On obtient un créneau.`, R`$u_b=-\frac LR\frac{du_R}{dt}$ and $\frac{du_R}{dt}$ is constant on the half-period: $u_b$ is constant. A square wave results.`, R`$u_b=-\frac LR\frac{du_R}{dt}$ و$\frac{du_R}{dt}$ ثابت في نصف الدور: $u_b$ ثابت. نحصل على إشارة مربعية.`) }
      ],
      apply: [
        { id: 'l3-a1', difficulty: 2, skill: L('Pente de $u_R$ (exercice 1)', 'Slope of $u_R$ (exercise 1)', 'ميل $u_R$ (التمرين 1)'),
          stem: L(R`Exercice 1 : pendant la première demi-période ($0{,}4\,\text{ms}$), $u_R$ passe de $-6\,\text{V}$ à $+6\,\text{V}$. Que vaut $\frac{du_R}{dt}$ ?`, R`Exercise 1: during the first half-period ($0.4\,\text{ms}$), $u_R$ goes from $-6\,\text{V}$ to $+6\,\text{V}$. What is $\frac{du_R}{dt}$?`, R`التمرين 1: خلال نصف الدور الأول ($0{,}4\,\text{ms}$) ينتقل $u_R$ من $-6\,\text{V}$ إلى $+6\,\text{V}$. ما قيمة $\frac{du_R}{dt}$؟`),
          options: [
            ok(same(R`$3\times10^{4}\,\text{V}\cdot\text{s}^{-1}$`)),
            no(same(R`$30\,\text{V}\cdot\text{s}^{-1}$`), L(R`$0{,}4\,\text{ms}=4\times10^{-4}\,\text{s}$ : il faut convertir avant de diviser.`, R`$0.4\,\text{ms}=4\times10^{-4}\,\text{s}$: convert before dividing.`, R`$0{,}4\,\text{ms}=4\times10^{-4}\,\text{s}$: يجب التحويل قبل القسمة.`), 'units'),
            no(same(R`$1{,}5\times10^{4}\,\text{V}\cdot\text{s}^{-1}$`), L(R`La variation est de $-6$ à $+6$, soit $12\,\text{V}$, pas $6\,\text{V}$.`, R`The change is from $-6$ to $+6$, i.e. $12\,\text{V}$, not $6\,\text{V}$.`, R`التغير من $-6$ إلى $+6$ أي $12\,\text{V}$ وليس $6\,\text{V}$.`), 'algebra'),
            no(same(R`$3\times10^{-5}\,\text{V}\cdot\text{s}^{-1}$`), L(R`C’est l’inverse : une pente est $\frac{\Delta u}{\Delta t}$.`, R`That is the reciprocal: a slope is $\frac{\Delta u}{\Delta t}$.`, R`هذا المقلوب: الميل هو $\frac{\Delta u}{\Delta t}$.`), 'algebra')
          ], answer: 0,
          explanation: N(R`$\frac{du_R}{dt}=\frac{\Delta u_R}{\Delta t}=\frac{6-(-6)}{0{,}4\times10^{-3}}=\frac{12}{4\times10^{-4}}=3\times10^{4}\,\text{V}\cdot\text{s}^{-1}$.`) },
        { id: 'l3-a2', difficulty: 2, skill: L('En déduire $L$ (exercice 1)', 'Deducing $L$ (exercise 1)', 'استنتاج $L$ (التمرين 1)'),
          stem: L(R`Sur la même demi-période, $u_b=-2\,\text{V}$, avec $R=1{,}5\,\text{k}\Omega$ et $\frac{du_R}{dt}=3\times10^{4}\,\text{V}\cdot\text{s}^{-1}$. Sachant que $u_b=-\frac LR\frac{du_R}{dt}$, que vaut $L$ ?`, R`On the same half-period $u_b=-2\,\text{V}$, with $R=1.5\,\text{k}\Omega$ and $\frac{du_R}{dt}=3\times10^{4}\,\text{V}\cdot\text{s}^{-1}$. Given $u_b=-\frac LR\frac{du_R}{dt}$, what is $L$?`, R`في نفس نصف الدور $u_b=-2\,\text{V}$، مع $R=1{,}5\,\text{k}\Omega$ و$\frac{du_R}{dt}=3\times10^{4}\,\text{V}\cdot\text{s}^{-1}$. علما أن $u_b=-\frac LR\frac{du_R}{dt}$، ما قيمة $L$؟`),
          options: [
            ok(N(R`$L=0{,}1\,\text{H}$`)),
            no(same(R`$L=10\,\text{H}$`), L(R`On a inversé le rapport : $L=-\frac{u_b\,R}{du_R/dt}$.`, R`The ratio is upside down: $L=-\frac{u_b\,R}{du_R/dt}$.`, R`النسبة مقلوبة: $L=-\frac{u_b\,R}{du_R/dt}$.`), 'algebra'),
            no(same(R`$L=10^{-4}\,\text{H}$`), L(R`$R=1{,}5\,\text{k}\Omega=1500\,\Omega$ : le kilo a été oublié.`, R`$R=1.5\,\text{k}\Omega=1500\,\Omega$: the kilo was forgotten.`, R`$R=1{,}5\,\text{k}\Omega=1500\,\Omega$: نسيت الكيلو.`), 'units'),
            no(N(R`$L=-0{,}1\,\text{H}$`), L(R`Une inductance est positive : le signe moins de la formule compense celui de $u_b$.`, R`An inductance is positive: the minus sign of the formula cancels that of $u_b$.`, R`معامل التحريض موجب: الإشارة السالبة في العلاقة تعوض إشارة $u_b$.`), 'sign')
          ], answer: 0,
          explanation: L(R`$L=-\dfrac{u_b\,R}{du_R/dt}=-\dfrac{(-2)\times1500}{3\times10^{4}}=0{,}1\,\text{H}$ : c’est la valeur annoncée dans l’exercice.`, R`$L=-\dfrac{u_b\,R}{du_R/dt}=-\dfrac{(-2)\times1500}{3\times10^{4}}=0.1\,\text{H}$: the value given in the exercise.`, R`$L=-\dfrac{u_b\,R}{du_R/dt}=-\dfrac{(-2)\times1500}{3\times10^{4}}=0{,}1\,\text{H}$: وهي القيمة المعطاة في التمرين.`) }
      ],
      mastery: [
        { id: 'l3-m1', difficulty: 3, skill: L('Changer la fréquence', 'Changing the frequency', 'تغيير التردد'),
          stem: L(R`On double la fréquence du GBF sans changer l’amplitude du signal triangulaire. Qu’observe-t-on ?`, R`The generator’s frequency is doubled without changing the triangular signal’s amplitude. What is observed?`, R`نضاعف تردد GBF دون تغيير وسع الإشارة المثلثية. ماذا نلاحظ؟`),
          options: [
            ok(L(R`Les paliers de $u_1$ doublent en valeur absolue ; $L$ calculée ne change pas`, R`The levels of $u_1$ double in magnitude; the computed $L$ does not change`, R`مستويات $u_1$ تتضاعف بالقيمة المطلقة؛ و$L$ المحسوبة لا تتغير`)),
            no(L(R`$u_1$ ne change pas, car l’amplitude est la même`, R`$u_1$ does not change, because the amplitude is the same`, R`$u_1$ لا يتغير لأن الوسع هو نفسه`), L(R`Même amplitude parcourue en deux fois moins de temps : la pente double, donc $u_1$ double.`, R`The same amplitude covered in half the time: the slope doubles, so $u_1$ doubles.`, R`نفس الوسع يقطع في نصف المدة: الميل يتضاعف، إذن $u_1$ يتضاعف.`), 'derivative-relation'),
            no(L(R`$u_1$ double, donc $L$ double`, R`$u_1$ doubles, so $L$ doubles`, R`$u_1$ يتضاعف، إذن $L$ يتضاعف`), L(R`$L$ est une caractéristique de la bobine : $u_1$ et la pente doublent ensemble, leur rapport reste $L$.`, R`$L$ belongs to the coil: $u_1$ and the slope double together, their ratio stays $L$.`, R`$L$ مميزة للوشيعة: $u_1$ والميل يتضاعفان معا، ونسبتهما تبقى $L$.`), 'physical-meaning'),
            no(L(R`$u_1$ est divisée par deux`, R`$u_1$ is halved`, R`$u_1$ يقسم على اثنين`), L(R`Plus de fréquence = variations plus rapides = tension plus grande, pas plus petite.`, R`Higher frequency = faster changes = larger voltage, not smaller.`, R`تردد أكبر = تغيرات أسرع = توتر أكبر وليس أصغر.`), 'derivative-relation')
          ], answer: 0,
          explanation: L(R`À amplitude fixe, doubler la fréquence double $\left|\frac{du_2}{dt}\right|$, donc $|u_1|=\frac LR\left|\frac{du_2}{dt}\right|$ double. Le rapport, donc $L$, est inchangé : c’est une propriété de la bobine.`, R`At fixed amplitude, doubling the frequency doubles $\left|\frac{du_2}{dt}\right|$, so $|u_1|=\frac LR\left|\frac{du_2}{dt}\right|$ doubles. The ratio, hence $L$, is unchanged: it is a property of the coil.`, R`عند تثبيت الوسع، مضاعفة التردد تضاعف $\left|\frac{du_2}{dt}\right|$، إذن $|u_1|=\frac LR\left|\frac{du_2}{dt}\right|$ يتضاعف. النسبة، أي $L$، لا تتغير: إنها خاصية للوشيعة.`) },
        { id: 'l3-m2', difficulty: 3, skill: L('Si $r$ n’est pas négligeable', 'If $r$ is not negligible', 'إذا لم تكن $r$ مهملة'),
          stem: L(R`On refait la mesure avec une bobine de résistance $r$ non négligeable. Comment change la courbe de $u_1$ ?`, R`The measurement is repeated with a coil whose resistance $r$ is not negligible. How does the curve of $u_1$ change?`, R`نعيد القياس بوشيعة مقاومتها $r$ غير مهملة. كيف يتغير منحنى $u_1$؟`),
          options: [
            ok(L(R`Les paliers deviennent inclinés : le terme $ri$ ajoute une partie triangulaire au créneau`, R`The levels become tilted: the $ri$ term adds a triangular part to the square wave`, R`تصبح المستويات مائلة: الحد $ri$ يضيف جزءا مثلثيا إلى الإشارة المربعية`)),
            no(L(R`Elle ne change pas`, R`It does not change`, R`لا يتغير`), L(R`$u_1=ri+L\frac{di}{dt}$ : le terme $ri$ suit le courant triangulaire.`, R`$u_1=ri+L\frac{di}{dt}$: the $ri$ term follows the triangular current.`, R`$u_1=ri+L\frac{di}{dt}$: الحد $ri$ يتبع التيار المثلثي.`), 'coil-model'),
            no(L(R`Elle devient nulle`, R`It becomes zero`, R`ينعدم`), L(R`Ajouter $r$ ajoute une tension ; le terme $L\frac{di}{dt}$ reste présent.`, R`Adding $r$ adds a voltage; the $L\frac{di}{dt}$ term is still there.`, R`إضافة $r$ تضيف توترا؛ والحد $L\frac{di}{dt}$ يبقى موجودا.`), 'coil-model'),
            no(L(R`Les paliers sont simplement décalés vers le haut d’une constante`, R`The levels are simply shifted up by a constant`, R`المستويات تزاح فقط نحو الأعلى بثابتة`), L(R`$ri$ n’est pas constant : $i$ varie linéairement, donc $ri$ aussi.`, R`$ri$ is not constant: $i$ varies linearly, so does $ri$.`, R`$ri$ ليس ثابتا: $i$ يتغير خطيا، و$ri$ كذلك.`), 'derivative-relation')
          ], answer: 0,
          explanation: L(R`$u_1=ri+L\frac{di}{dt}$. Sur une demi-période, $L\frac{di}{dt}$ est constant, mais $ri$ varie linéairement : chaque palier devient une rampe. C’est pourquoi on choisit une bobine de résistance négligeable devant $R$.`, R`$u_1=ri+L\frac{di}{dt}$. On a half-period $L\frac{di}{dt}$ is constant but $ri$ varies linearly: each level becomes a ramp. That is why a coil with resistance negligible compared with $R$ is chosen.`, R`$u_1=ri+L\frac{di}{dt}$. في نصف دور يكون $L\frac{di}{dt}$ ثابتا لكن $ri$ يتغير خطيا: يصبح كل مستوى منحدرا. لهذا نختار وشيعة مقاومتها مهملة أمام $R$.`) }
      ]
    }
  };

  /* ───────── l4 · La bobine s’oppose aux variations du courant ───────── */
  S.concepts.l4 = {
    sci: L(
R`<p><strong>Expérience (IV).</strong> Deux lampes identiques sont alimentées en parallèle : $L_1$ en série avec un conducteur ohmique $R$, $L_2$ en série avec une bobine $(L,r)$ telle que $r=R$.</p>
<p><strong>Observations.</strong></p>
<ul><li>À la fermeture de l’interrupteur, $L_2$ s’allume <em>après</em> $L_1$ ; à l’ouverture, elle s’éteint avec un retard.</li>
<li>En régime permanent, les deux lampes brillent de la même façon.</li></ul>
<p><strong>Interprétation</strong> avec $u_L=ri+L\frac{di}{dt}$ :</p>
<ul><li>fermeture : $i$ passe de $0$ à $I$, $\frac{di}{dt}>0$ ; le terme $L\frac{di}{dt}$ s’oppose à la montée, le courant s’établit progressivement ;</li>
<li>ouverture : $i$ passe de $I$ à $0$, $\frac{di}{dt}<0$ ; la bobine s’oppose à la baisse, le courant s’annule progressivement ;</li>
<li>régime permanent : $\frac{di}{dt}=0$, la bobine se comporte comme sa résistance $r=R$ : même courant, même éclat.</li></ul>
<p><strong>Conclusion.</strong> La bobine s’oppose à l’établissement et à l’annulation du courant : elle retarde les <em>variations</em> de $i$. Le courant qui traverse une bobine ne peut donc pas subir de saut : il est <strong>continu</strong>.</p>
<p><strong>Interprétation physique.</strong> Analogie mécanique : $u_L=L\frac{di}{dt}$ ressemble à $F=m\frac{dv}{dt}$. L’inductance joue le rôle d’une masse (inertie), le courant celui d’une vitesse.</p>
<p><strong>Surtension.</strong> Si l’on coupe brutalement le courant, $\left|\frac{di}{dt}\right|$ devient très grand, donc $|u_L|$ aussi : une étincelle peut jaillir. C’est le principe de l’allumage des moteurs (introduction du cours), et la raison de la diode de protection (VI).</p>`,
R`<p><strong>Experiment (IV).</strong> Two identical lamps are supplied in parallel: $L_1$ in series with a resistor $R$, $L_2$ in series with a coil $(L,r)$ such that $r=R$.</p>
<p><strong>Observations.</strong></p>
<ul><li>When the switch is closed, $L_2$ lights up <em>after</em> $L_1$; when it is opened, it goes out with a delay.</li>
<li>In steady state both lamps shine equally.</li></ul>
<p><strong>Interpretation</strong> with $u_L=ri+L\frac{di}{dt}$:</p>
<ul><li>closing: $i$ goes from $0$ to $I$, $\frac{di}{dt}>0$; the $L\frac{di}{dt}$ term opposes the rise, the current builds up gradually;</li>
<li>opening: $i$ goes from $I$ to $0$, $\frac{di}{dt}<0$; the coil opposes the drop, the current dies away gradually;</li>
<li>steady state: $\frac{di}{dt}=0$, the coil behaves like its resistance $r=R$: same current, same brightness.</li></ul>
<p><strong>Conclusion.</strong> The coil opposes the build-up and the breaking of the current: it delays <em>changes</em> of $i$. The current through a coil therefore cannot jump: it is <strong>continuous</strong>.</p>
<p><strong>Physical interpretation.</strong> Mechanical analogy: $u_L=L\frac{di}{dt}$ looks like $F=m\frac{dv}{dt}$. Inductance plays the role of a mass (inertia), the current that of a velocity.</p>
<p><strong>Overvoltage.</strong> If the current is cut abruptly, $\left|\frac{di}{dt}\right|$ becomes very large, and so does $|u_L|$: a spark can fly. This is how engine ignition works (introduction of the course), and why a protective diode is used (VI).</p>`,
R`<p><strong>تجربة (IV).</strong> نغذي مصباحين متماثلين على التوازي: $L_1$ على التوالي مع موصل أومي $R$، و$L_2$ على التوالي مع وشيعة $(L,r)$ بحيث $r=R$.</p>
<p><strong>ملاحظات.</strong></p>
<ul><li>عند غلق قاطع التيار يضيء $L_2$ <em>بعد</em> $L_1$؛ وعند فتحه ينطفئ بتأخر.</li>
<li>في النظام الدائم يضيء المصباحان بنفس الكيفية.</li></ul>
<p><strong>التأويل</strong> بواسطة $u_L=ri+L\frac{di}{dt}$:</p>
<ul><li>الغلق: ينتقل $i$ من $0$ إلى $I$، $\frac{di}{dt}>0$؛ الحد $L\frac{di}{dt}$ يمانع الصعود، فيقام التيار تدريجيا؛</li>
<li>الفتح: ينتقل $i$ من $I$ إلى $0$، $\frac{di}{dt}<0$؛ الوشيعة تمانع النقصان، فينعدم التيار تدريجيا؛</li>
<li>النظام الدائم: $\frac{di}{dt}=0$، تتصرف الوشيعة كمقاومتها $r=R$: نفس التيار ونفس الإضاءة.</li></ul>
<p><strong>خلاصة.</strong> الوشيعة تمانع إقامة التيار وانعدامه: إنها تؤخر <em>تغيرات</em> $i$. فالتيار الذي يعبر الوشيعة لا يمكن أن يقفز: إنه <strong>متصل</strong>.</p>
<p><strong>تأويل فيزيائي.</strong> تشابه ميكانيكي: $u_L=L\frac{di}{dt}$ يشبه $F=m\frac{dv}{dt}$. معامل التحريض يلعب دور الكتلة (القصور)، والتيار دور السرعة.</p>
<p><strong>فرط التوتر.</strong> إذا قطعنا التيار فجأة يصبح $\left|\frac{di}{dt}\right|$ كبيرا جدا، و$|u_L|$ كذلك: قد تنبعث شرارة. هذا مبدأ الإشعال في المحركات (مقدمة الدرس)، وسبب استعمال صمام الحماية (VI).</p>`),
    child: L(
R`<p>La bobine est comme un volant d’inertie : elle met du temps à se lancer et du temps à s’arrêter. Quand on ferme le circuit, la lampe derrière la bobine « traîne » un peu avant de briller ; quand on l’ouvre, elle continue un instant à briller.</p>
<p>Une fois lancée à vitesse constante, la bobine ne gêne plus : ce n’est plus qu’un fil de résistance $r$. Comme $r=R$, les deux lampes finissent par briller pareil.</p>`,
R`<p>The coil is like a flywheel: it takes time to get going and time to stop. When the circuit is closed, the lamp behind the coil “lags” a little before shining; when it is opened, it keeps shining for a moment.</p>
<p>Once running at a steady speed the coil no longer hinders anything: it is just a wire of resistance $r$. Since $r=R$, both lamps end up shining the same.</p>`,
R`<p>الوشيعة كالحذافة: تحتاج وقتا لتنطلق ووقتا لتتوقف. عند غلق الدارة «يتأخر» المصباح الموجود بعد الوشيعة قليلا قبل أن يضيء؛ وعند فتحها يستمر في الإضاءة لحظة.</p>
<p>بعد انطلاقها بسرعة ثابتة لا تعرقل الوشيعة شيئا: إنها مجرد سلك مقاومته $r$. وبما أن $r=R$ ينتهي المصباحان إلى نفس الإضاءة.</p>`),
    stages: {
      understand: [
        { id: 'l4-u1', difficulty: 1, skill: L('Rôle de la bobine', 'Role of the coil', 'دور الوشيعة'),
          stem: L(R`À quoi une bobine s’oppose-t-elle dans un circuit ?`, R`What does a coil oppose in a circuit?`, R`ماذا تمانع الوشيعة في دارة؟`),
          options: [
            ok(L(R`Aux variations du courant (établissement et annulation)`, R`Changes of the current (build-up and breaking)`, R`تغيرات التيار (الإقامة والانعدام)`)),
            no(L(R`Au passage d’un courant continu`, R`The passage of a direct current`, R`مرور تيار مستمر`), L(R`En régime permanent, la bobine laisse passer le courant comme une simple résistance $r$.`, R`In steady state the coil lets the current through like a plain resistance $r$.`, R`في النظام الدائم تمرر الوشيعة التيار كمقاومة بسيطة $r$.`), 'role-coil'),
            no(L(R`Seulement à l’ouverture du circuit`, R`Only to opening the circuit`, R`فقط لفتح الدارة`), L(R`Elle retarde aussi l’établissement : la lampe $L_2$ s’allume en retard.`, R`It also delays the build-up: lamp $L_2$ lights up late.`, R`إنها تؤخر الإقامة أيضا: المصباح $L_2$ يضيء متأخرا.`), 'role-coil'),
            no(L(R`À la tension du générateur`, R`The generator’s voltage`, R`توتر المولد`), L(R`Ce qui compte est la variation du courant, $\frac{di}{dt}$, pas la tension appliquée.`, R`What matters is the change of current, $\frac{di}{dt}$, not the applied voltage.`, R`المهم هو تغير التيار $\frac{di}{dt}$ وليس التوتر المطبق.`), 'role-coil')
          ], answer: 0,
          explanation: L(R`Le terme $L\frac{di}{dt}$ n’existe que si $i$ varie : la bobine retarde l’établissement et l’annulation du courant, et ne gêne pas un courant constant.`, R`The term $L\frac{di}{dt}$ exists only while $i$ changes: the coil delays the build-up and the breaking of the current, and does not hinder a steady current.`, R`الحد $L\frac{di}{dt}$ لا يوجد إلا إذا تغير $i$: الوشيعة تؤخر إقامة التيار وانعدامه، ولا تعرقل تيارا ثابتا.`) },
        { id: 'l4-u2', difficulty: 1, skill: L('Quelle lampe d’abord ?', 'Which lamp first?', 'أي مصباح أولا؟'),
          stem: L(R`À la fermeture de l’interrupteur, quelle lampe brille la première ?`, R`When the switch is closed, which lamp shines first?`, R`عند غلق قاطع التيار، أي مصباح يضيء أولا؟`),
          options: [
            ok(L(R`$L_1$, la lampe en série avec le conducteur ohmique`, R`$L_1$, the lamp in series with the resistor`, R`$L_1$، المصباح المركب على التوالي مع الموصل الأومي`)),
            no(L(R`$L_2$, la lampe en série avec la bobine`, R`$L_2$, the lamp in series with the coil`, R`$L_2$، المصباح المركب على التوالي مع الوشيعة`), L(R`La bobine retarde la montée du courant dans sa branche : $L_2$ s’allume après.`, R`The coil delays the rise of current in its branch: $L_2$ lights up later.`, R`الوشيعة تؤخر صعود التيار في فرعها: $L_2$ يضيء بعد ذلك.`), 'role-coil'),
            no(L(R`Les deux en même temps, car $r=R$`, R`Both at once, because $r=R$`, R`الاثنان في نفس الوقت لأن $r=R$`), L(R`$r=R$ explique l’égalité en régime permanent, pas pendant le régime transitoire.`, R`$r=R$ explains equality in steady state, not during the transient.`, R`$r=R$ يفسر التساوي في النظام الدائم وليس خلال النظام الانتقالي.`), 'regime'),
            no(L(R`$L_2$ ne s’allume jamais`, R`$L_2$ never lights up`, R`$L_2$ لا يضيء أبدا`), L(R`La bobine conduit le courant continu : $L_2$ finit par briller comme $L_1$.`, R`The coil conducts direct current: $L_2$ ends up shining like $L_1$.`, R`الوشيعة توصل التيار المستمر: $L_2$ ينتهي إلى الإضاءة مثل $L_1$.`), 'role-coil')
          ], answer: 0,
          explanation: L(R`Dans la branche de $L_1$, le courant s’établit presque instantanément. Dans celle de $L_2$, la bobine s’oppose à $\frac{di}{dt}>0$ : le courant monte progressivement, la lampe s’allume en retard.`, R`In $L_1$’s branch the current builds up almost instantly. In $L_2$’s branch the coil opposes $\frac{di}{dt}>0$: the current rises gradually, the lamp lights up late.`, R`في فرع $L_1$ يقام التيار تقريبا لحظيا. وفي فرع $L_2$ تمانع الوشيعة $\frac{di}{dt}>0$: يصعد التيار تدريجيا فيضيء المصباح متأخرا.`) },
        { id: 'l4-u3', difficulty: 1, skill: L('Régime permanent', 'Steady state', 'النظام الدائم'),
          stem: L(R`Pourquoi les deux lampes brillent-elles de la même façon en régime permanent ?`, R`Why do both lamps shine the same in steady state?`, R`لماذا يضيء المصباحان بنفس الكيفية في النظام الدائم؟`),
          options: [
            ok(L(R`Car $\frac{di}{dt}=0$ : la bobine se comporte comme sa résistance $r$, égale à $R$`, R`Because $\frac{di}{dt}=0$: the coil behaves like its resistance $r$, equal to $R$`, R`لأن $\frac{di}{dt}=0$: تتصرف الوشيعة كمقاومتها $r$ المساوية لـ $R$`)),
            no(L(R`Car $L=R$`, R`Because $L=R$`, R`لأن $L=R$`), L(R`$L$ (en henry) et $R$ (en ohm) ne se comparent pas ; c’est $r=R$ qui compte.`, R`$L$ (henry) and $R$ (ohm) cannot be compared; what matters is $r=R$.`, R`$L$ (بالهنري) و$R$ (بالأوم) لا يقارنان؛ المهم هو $r=R$.`), 'units'),
            no(L(R`Car la bobine ne conduit plus`, R`Because the coil no longer conducts`, R`لأن الوشيعة لم تعد توصل`), L(R`Si elle ne conduisait plus, $L_2$ serait éteinte.`, R`If it no longer conducted, $L_2$ would be off.`, R`لو لم تعد توصل لكان $L_2$ منطفئا.`), 'role-coil'),
            no(L(R`Car les lampes sont identiques, quel que soit le reste du circuit`, R`Because the lamps are identical, whatever the rest of the circuit`, R`لأن المصباحين متماثلان مهما كانت بقية الدارة`), L(R`Il faut aussi que chaque branche ait la même résistance : c’est pourquoi on a choisi $r=R$.`, R`Each branch must also have the same resistance: that is why $r=R$ was chosen.`, R`يجب أيضا أن تكون لكل فرع نفس المقاومة: لهذا اخترنا $r=R$.`), 'coil-model')
          ], answer: 0,
          explanation: L(R`En régime permanent $u_L=rI$ : la bobine est équivalente à une résistance $r$. Avec $r=R$, les deux branches sont identiques et parcourues par le même courant.`, R`In steady state $u_L=rI$: the coil is equivalent to a resistance $r$. With $r=R$ the two branches are identical and carry the same current.`, R`في النظام الدائم $u_L=rI$: الوشيعة تكافئ مقاومة $r$. ومع $r=R$ يتماثل الفرعان ويعبرهما نفس التيار.`) }
      ],
      apply: [
        { id: 'l4-a1', difficulty: 2, skill: L('Pente initiale du courant', 'Initial slope of the current', 'الميل البدئي للتيار'),
          stem: L(R`Juste après la fermeture ($i\approx0$), la tension aux bornes d’une bobine $L=0{,}5\,\text{H}$ vaut $6\,\text{V}$. Que vaut $\frac{di}{dt}$ à cet instant ?`, R`Just after closing ($i\approx0$), the voltage across a coil $L=0.5\,\text{H}$ is $6\,\text{V}$. What is $\frac{di}{dt}$ at that instant?`, R`مباشرة بعد الغلق ($i\approx0$)، التوتر بين مربطي وشيعة $L=0{,}5\,\text{H}$ يساوي $6\,\text{V}$. ما قيمة $\frac{di}{dt}$ في هذه اللحظة؟`),
          options: [
            ok(same(R`$12\,\text{A}\cdot\text{s}^{-1}$`)),
            no(same(R`$3\,\text{A}\cdot\text{s}^{-1}$`), L(R`On a multiplié par $L$ ; il faut diviser : $\frac{di}{dt}=\frac{u_L}{L}$.`, R`You multiplied by $L$; divide instead: $\frac{di}{dt}=\frac{u_L}{L}$.`, R`ضربت في $L$؛ يجب القسمة: $\frac{di}{dt}=\frac{u_L}{L}$.`), 'algebra'),
            no(L(R`$0$, car $i=0$`, R`$0$, because $i=0$`, R`$0$، لأن $i=0$`), L(R`$i=0$ n’implique pas $\frac{di}{dt}=0$ : le courant part de zéro mais monte déjà.`, R`$i=0$ does not imply $\frac{di}{dt}=0$: the current starts from zero but is already rising.`, R`$i=0$ لا يعني $\frac{di}{dt}=0$: التيار ينطلق من الصفر لكنه يصعد مسبقا.`), 'derivative-relation'),
            no(N(R`$0{,}083\,\text{A}\cdot\text{s}^{-1}$`), L(R`C’est $\frac{L}{u_L}$, l’inverse.`, R`That is $\frac{L}{u_L}$, the reciprocal.`, R`هذا $\frac{L}{u_L}$، المقلوب.`), 'algebra')
          ], answer: 0,
          explanation: L(R`Avec $i\approx0$, $u_L\approx L\frac{di}{dt}$, donc $\frac{di}{dt}=\frac{u_L}{L}=\frac{6}{0{,}5}=12\,\text{A}\cdot\text{s}^{-1}$.`, R`With $i\approx0$, $u_L\approx L\frac{di}{dt}$, so $\frac{di}{dt}=\frac{u_L}{L}=\frac{6}{0.5}=12\,\text{A}\cdot\text{s}^{-1}$.`, R`مع $i\approx0$ يكون $u_L\approx L\frac{di}{dt}$، إذن $\frac{di}{dt}=\frac{u_L}{L}=\frac{6}{0{,}5}=12\,\text{A}\cdot\text{s}^{-1}$.`) },
        { id: 'l4-a2', difficulty: 2, skill: L('Tension en régime permanent', 'Steady-state voltage', 'التوتر في النظام الدائم'),
          stem: L(R`Une branche comporte une bobine ($L=0{,}4\,\text{H}$, $r=10\,\Omega$) et une lampe de résistance $20\,\Omega$, sous $E=6\,\text{V}$. Que vaut $u_L$ en régime permanent ?`, R`A branch contains a coil ($L=0.4\,\text{H}$, $r=10\,\Omega$) and a lamp of resistance $20\,\Omega$, at $E=6\,\text{V}$. What is $u_L$ in steady state?`, R`فرع يحتوي على وشيعة ($L=0{,}4\,\text{H}$ و$r=10\,\Omega$) ومصباح مقاومته $20\,\Omega$ تحت $E=6\,\text{V}$. ما قيمة $u_L$ في النظام الدائم؟`),
          options: [
            ok(same(R`$u_L=2\,\text{V}$`)),
            no(same(R`$u_L=0$`), L(R`La bobine a une résistance $r=10\,\Omega$ : $u_L=rI\neq0$.`, R`The coil has a resistance $r=10\,\Omega$: $u_L=rI\neq0$.`, R`للوشيعة مقاومة $r=10\,\Omega$: $u_L=rI\neq0$.`), 'regime'),
            no(same(R`$u_L=4\,\text{V}$`), L(R`$4\,\text{V}$ est la tension de la lampe ($20\times0{,}2$).`, R`$4\,\text{V}$ is the lamp’s voltage ($20\times0.2$).`, R`$4\,\text{V}$ هو توتر المصباح ($20\times0{,}2$).`), 'additivity'),
            no(same(R`$u_L=6\,\text{V}$`), L(R`C’est la valeur à $t=0$ (courant nul), pas en régime permanent.`, R`That is the value at $t=0$ (zero current), not in steady state.`, R`هذه القيمة عند $t=0$ (تيار منعدم) وليس في النظام الدائم.`), 'regime')
          ], answer: 0,
          explanation: L(R`En régime permanent la bobine équivaut à $r$ : $I=\frac{E}{r+20}=\frac{6}{30}=0{,}2\,\text{A}$, puis $u_L=rI=10\times0{,}2=2\,\text{V}$.`, R`In steady state the coil is equivalent to $r$: $I=\frac{E}{r+20}=\frac{6}{30}=0.2\,\text{A}$, then $u_L=rI=10\times0.2=2\,\text{V}$.`, R`في النظام الدائم تكافئ الوشيعة $r$: $I=\frac{E}{r+20}=\frac{6}{30}=0{,}2\,\text{A}$، ثم $u_L=rI=10\times0{,}2=2\,\text{V}$.`) }
      ],
      mastery: [
        { id: 'l4-m1', difficulty: 3, skill: L('Analogie mécanique', 'Mechanical analogy', 'تشابه ميكانيكي'),
          stem: L(R`Dans l’analogie $u_L=L\frac{di}{dt}\leftrightarrow F=m\frac{dv}{dt}$, à quoi correspond l’inductance $L$ ?`, R`In the analogy $u_L=L\frac{di}{dt}\leftrightarrow F=m\frac{dv}{dt}$, what does the inductance $L$ correspond to?`, R`في التشابه $u_L=L\frac{di}{dt}\leftrightarrow F=m\frac{dv}{dt}$، بماذا يقابل معامل التحريض $L$؟`),
          options: [
            ok(L(R`À la masse : une mesure de l’inertie du courant`, R`To the mass: a measure of the current’s inertia`, R`إلى الكتلة: قياس لقصور التيار`)),
            no(L(R`À la vitesse`, R`To the velocity`, R`إلى السرعة`), L(R`C’est le courant $i$ qui joue le rôle de la vitesse $v$.`, R`It is the current $i$ that plays the role of the velocity $v$.`, R`التيار $i$ هو الذي يلعب دور السرعة $v$.`), 'physical-meaning'),
            no(L(R`À la force`, R`To the force`, R`إلى القوة`), L(R`C’est la tension $u_L$ qui correspond à la force.`, R`It is the voltage $u_L$ that corresponds to the force.`, R`التوتر $u_L$ هو الذي يقابل القوة.`), 'physical-meaning'),
            no(L(R`Au frottement`, R`To friction`, R`إلى الاحتكاك`), L(R`Le frottement (qui dissipe) correspond plutôt à la résistance $r$.`, R`Friction (which dissipates) corresponds rather to the resistance $r$.`, R`الاحتكاك (الذي يبدد) يقابل بالأحرى المقاومة $r$.`), 'physical-meaning')
          ], answer: 0,
          explanation: L(R`$L$ multiplie la dérivée de $i$ comme $m$ multiplie la dérivée de $v$ : plus $L$ est grand, plus il faut de tension pour faire varier le courant, comme une grande masse demande une grande force pour changer de vitesse.`, R`$L$ multiplies the derivative of $i$ as $m$ multiplies that of $v$: the larger $L$, the more voltage is needed to change the current, just as a large mass needs a large force to change speed.`, R`$L$ تضرب مشتقة $i$ كما تضرب $m$ مشتقة $v$: كلما كبر $L$ احتجنا توترا أكبر لتغيير التيار، كما تحتاج كتلة كبيرة قوة كبيرة لتغيير سرعتها.`) },
        { id: 'l4-m2', difficulty: 3, skill: L('Surtension à la rupture', 'Overvoltage when breaking', 'فرط التوتر عند القطع'),
          stem: L(R`On ouvre brutalement un circuit contenant une bobine, sans diode de protection. Pourquoi une étincelle peut-elle jaillir aux bornes de l’interrupteur ?`, R`A circuit containing a coil is opened abruptly, without a protective diode. Why can a spark fly across the switch?`, R`نفتح فجأة دارة تحتوي على وشيعة، دون صمام حماية. لماذا قد تنبعث شرارة بين مربطي قاطع التيار؟`),
          options: [
            ok(L(R`$\left|\frac{di}{dt}\right|$ devient très grand, donc $|u_L|$ aussi : c’est une surtension`, R`$\left|\frac{di}{dt}\right|$ becomes very large, so does $|u_L|$: an overvoltage`, R`يصبح $\left|\frac{di}{dt}\right|$ كبيرا جدا، و$|u_L|$ كذلك: إنه فرط توتر`)),
            no(L(R`Parce que le courant devient très grand`, R`Because the current becomes very large`, R`لأن التيار يصبح شديدا جدا`), L(R`Le courant diminue ; c’est sa <em>vitesse de variation</em> qui devient énorme.`, R`The current decreases; it is its <em>rate of change</em> that becomes huge.`, R`التيار يتناقص؛ <em>سرعة تغيره</em> هي التي تصبح ضخمة.`), 'derivative-relation'),
            no(L(R`Parce que $u_L=0$ quand $i=0$`, R`Because $u_L=0$ when $i=0$`, R`لأن $u_L=0$ عندما $i=0$`), L(R`$u_L$ dépend de $\frac{di}{dt}$, pas de la valeur de $i$ ; et une tension nulle ne produirait pas d’étincelle.`, R`$u_L$ depends on $\frac{di}{dt}$, not on the value of $i$; and zero voltage would make no spark.`, R`$u_L$ يتعلق بـ $\frac{di}{dt}$ وليس بقيمة $i$؛ والتوتر المنعدم لا يحدث شرارة.`), 'derivative-relation'),
            no(L(R`Parce que la bobine perd son inductance`, R`Because the coil loses its inductance`, R`لأن الوشيعة تفقد معامل تحريضها`), L(R`$L$ est une constante de la bobine ; elle ne disparaît pas à l’ouverture.`, R`$L$ is a constant of the coil; it does not vanish on opening.`, R`$L$ ثابتة خاصة بالوشيعة؛ لا تختفي عند الفتح.`), 'coil-model')
          ], answer: 0,
          explanation: L(R`Couper le courant en un temps très court donne $\left|\frac{di}{dt}\right|$ énorme. La bobine crée alors une tension $|u_L|=L\left|\frac{di}{dt}\right|$ très élevée qui peut ioniser l’air entre les contacts. La diode de roue libre (VI) offre au courant un chemin pour décroître doucement.`, R`Cutting the current in a very short time gives a huge $\left|\frac{di}{dt}\right|$. The coil then produces a very high voltage $|u_L|=L\left|\frac{di}{dt}\right|$ that can ionise the air between the contacts. The freewheeling diode (VI) gives the current a path to decay gently.`, R`قطع التيار في مدة قصيرة جدا يعطي $\left|\frac{di}{dt}\right|$ ضخما. تحدث الوشيعة حينئذ توترا $|u_L|=L\left|\frac{di}{dt}\right|$ مرتفعا جدا قد يؤين الهواء بين الملامسين. الصمام (VI) يوفر للتيار مسارا ليتناقص بهدوء.`) }
      ]
    }
  };
})(window.SUITES);
