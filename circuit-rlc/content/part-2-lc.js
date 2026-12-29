/* Circuit RLC · II. Le circuit LC idéal : o4 solution u_C(t), o5 période propre, o6 charge et intensité (booklet pages 59 to 61). */
(function (S) {
  const { R, L, q, review, alt } = S.kit;

  /* ───────── o4 · solution ───────── */
  const s4 = L('Écrire et exploiter la solution $u_C(t)$', 'Write and use the solution $u_C(t)$', 'كتابة الحل $u_C(t)$ واستغلاله');
  S.concepts.o4 = {
    sci: L(
R`${S.fig('lc', 'Circuit idéal : $R=0$, il ne reste que $L$ et $C$.')}
<p>On fait $R=0$ dans l’équation du circuit RLC. Le terme d’amortissement disparaît :</p>
<div class="su-key"><p>$$\frac{d^2u_C}{dt^2}+\frac1{LC}u_C=0$$</p><p><strong>Solution :</strong> $u_C(t)=U_m\cos\left(\frac{2\pi}{T_0}t+\varphi\right)$.</p></div>
<ul><li>$U_m$ : amplitude, en volts, positive.</li><li>$T_0$ : période propre, en secondes.</li><li>$\frac{2\pi}{T_0}t+\varphi$ : phase à l’instant $t$ ; $\varphi$ : phase à l’origine, en <strong>radians</strong>.</li></ul>
<p><strong>Trouver $U_m$ et $\varphi$</strong> avec les conditions initiales. Si $u_C(0)=E$ et $i(0)=0$ : la dérivée est nulle à $t=0$, donc $\sin\varphi=0$ ; et $U_m\cos\varphi=E>0$ donne $\varphi=0$ et $U_m=E$.</p>
${S.fig('uc', '$U_m=6\\,\\text{V}$, $T_0=2\\,\\text{ms}$, $\\varphi=0$.')}
<aside class="su-focus" data-kind="mistake"><p>Une phase n’est pas un temps. $\varphi$ se donne en rad, jamais en secondes.</p></aside>`,
R`${S.fig('lc', 'Ideal circuit: $R=0$, only $L$ and $C$ remain.')}
<p>Put $R=0$ in the equation of the RLC circuit. The damping term disappears:</p>
<div class="su-key"><p>$$\frac{d^2u_C}{dt^2}+\frac1{LC}u_C=0$$</p><p><strong>Solution:</strong> $u_C(t)=U_m\cos\left(\frac{2\pi}{T_0}t+\varphi\right)$.</p></div>
<ul><li>$U_m$: amplitude, in volts, positive.</li><li>$T_0$: natural period, in seconds.</li><li>$\frac{2\pi}{T_0}t+\varphi$: phase at time $t$; $\varphi$: initial phase, in <strong>radians</strong>.</li></ul>
<p><strong>Finding $U_m$ and $\varphi$</strong> with the initial conditions. If $u_C(0)=E$ and $i(0)=0$: the derivative is zero at $t=0$, so $\sin\varphi=0$; and $U_m\cos\varphi=E>0$ gives $\varphi=0$ and $U_m=E$.</p>
${S.fig('uc', '$U_m=6\\,\\text{V}$, $T_0=2\\,\\text{ms}$, $\\varphi=0$.')}
<aside class="su-focus" data-kind="mistake"><p>A phase is not a time. $\varphi$ is given in rad, never in seconds.</p></aside>`,
R`${S.fig('lc', 'دارة مثالية: $R=0$ ولا يبقى إلا $L$ و$C$.')}
<p>نضع $R=0$ في معادلة الدارة RLC. فيختفي حد الخمود:</p>
<div class="su-key"><p>$$\frac{d^2u_C}{dt^2}+\frac1{LC}u_C=0$$</p><p><strong>الحل:</strong> $u_C(t)=U_m\cos\left(\frac{2\pi}{T_0}t+\varphi\right)$.</p></div>
<ul><li>$U_m$: الوسع بالفولط وهو موجب.</li><li>$T_0$: الدور الخاص بالثانية.</li><li>$\frac{2\pi}{T_0}t+\varphi$: الطور عند اللحظة $t$؛ و$\varphi$: الطور عند أصل التواريخ <strong>بالراديان</strong>.</li></ul>
<p><strong>تحديد $U_m$ و$\varphi$</strong> بالشروط البدئية. إذا كان $u_C(0)=E$ و$i(0)=0$: المشتقة منعدمة عند $t=0$ إذن $\sin\varphi=0$؛ و$U_m\cos\varphi=E>0$ تعطي $\varphi=0$ و$U_m=E$.</p>
${S.fig('uc', '$U_m=6\\,\\text{V}$ و$T_0=2\\,\\text{ms}$ و$\\varphi=0$.')}
<aside class="su-focus" data-kind="mistake"><p>الطور ليس زمنا. تعطى $\varphi$ بالراديان وليس بالثواني أبدا.</p></aside>`),
    child: L(
R`<p>L’équation dit : « l’accélération de $u_C$ est toujours opposée à $u_C$ ». Plus on s’éloigne de zéro, plus on est rappelé vers zéro. C’est un ressort, et un ressort fait un cosinus.</p><p>$U_m$ dit jusqu’où on va. $\varphi$ dit d’où on part.</p>`,
R`<p>The equation says: “the acceleration of $u_C$ is always opposite to $u_C$”. The further from zero, the stronger the pull back. That is a spring, and a spring draws a cosine.</p><p>$U_m$ says how far we go. $\varphi$ says where we start.</p>`,
R`<p>المعادلة تقول: «تسارع $u_C$ دائما معاكس لـ$u_C$». كلما ابتعدنا عن الصفر زاد الإرجاع نحوه. هذا نابض، والنابض يرسم جيب تمام.</p><p>$U_m$ يحدد أقصى ابتعاد. و$\varphi$ تحدد نقطة الانطلاق.</p>`),
    alt: [alt('example', R`<p><strong>Autre départ : $u_C(0)=0$, tension croissante.</strong></p><ol><li>$u_C(0)=U_m\cos\varphi=0$, donc $\varphi=\frac\pi2$ ou $\varphi=-\frac\pi2$.</li><li>La pente à $t=0$ vaut $-\frac{2\pi}{T_0}U_m\sin\varphi$. Elle est positive, donc $\sin\varphi\lt0$.</li><li>$\varphi=-\frac\pi2$, et $u_C=U_m\sin\left(\frac{2\pi}{T_0}t\right)$.</li></ol><p>Tension décroissante au départ : $\varphi=+\frac\pi2$. La valeur seule ne suffit pas, il faut aussi la pente.</p>`, R`<p><strong>Another start: $u_C(0)=0$, voltage increasing.</strong></p><ol><li>$u_C(0)=U_m\cos\varphi=0$, so $\varphi=\frac\pi2$ or $\varphi=-\frac\pi2$.</li><li>The slope at $t=0$ is $-\frac{2\pi}{T_0}U_m\sin\varphi$. It is positive, so $\sin\varphi\lt0$.</li><li>$\varphi=-\frac\pi2$, and $u_C=U_m\sin\left(\frac{2\pi}{T_0}t\right)$.</li></ol><p>Voltage decreasing at the start: $\varphi=+\frac\pi2$. The value alone is not enough, the slope is needed too.</p>`, R`<p><strong>بداية أخرى: $u_C(0)=0$ والتوتر متزايد.</strong></p><ol><li>$u_C(0)=U_m\cos\varphi=0$ إذن $\varphi=\frac\pi2$ أو $\varphi=-\frac\pi2$.</li><li>الميل عند $t=0$ هو $-\frac{2\pi}{T_0}U_m\sin\varphi$. إنه موجب إذن $\sin\varphi\lt0$.</li><li>$\varphi=-\frac\pi2$ و$u_C=U_m\sin\left(\frac{2\pi}{T_0}t\right)$.</li></ol><p>إذا كان التوتر متناقصا في البداية: $\varphi=+\frac\pi2$. القيمة وحدها لا تكفي، يلزم الميل أيضا.</p>`), alt('proof', R`<p>On vérifie en dérivant deux fois :</p><p>$\frac{du_C}{dt}=-\frac{2\pi}{T_0}U_m\sin\left(\frac{2\pi}{T_0}t+\varphi\right)$ puis $\frac{d^2u_C}{dt^2}=-\frac{4\pi^2}{T_0^2}u_C$.</p><p>L’équation devient $\left(\frac1{LC}-\frac{4\pi^2}{T_0^2}\right)u_C=0$ à chaque instant, donc $\frac{4\pi^2}{T_0^2}=\frac1{LC}$.</p>`, R`<p>Check by differentiating twice:</p><p>$\frac{du_C}{dt}=-\frac{2\pi}{T_0}U_m\sin\left(\frac{2\pi}{T_0}t+\varphi\right)$ then $\frac{d^2u_C}{dt^2}=-\frac{4\pi^2}{T_0^2}u_C$.</p><p>The equation becomes $\left(\frac1{LC}-\frac{4\pi^2}{T_0^2}\right)u_C=0$ at every time, so $\frac{4\pi^2}{T_0^2}=\frac1{LC}$.</p>`, R`<p>نتحقق بالاشتقاق مرتين:</p><p>$\frac{du_C}{dt}=-\frac{2\pi}{T_0}U_m\sin\left(\frac{2\pi}{T_0}t+\varphi\right)$ ثم $\frac{d^2u_C}{dt^2}=-\frac{4\pi^2}{T_0^2}u_C$.</p><p>تصبح المعادلة $\left(\frac1{LC}-\frac{4\pi^2}{T_0^2}\right)u_C=0$ في كل لحظة، إذن $\frac{4\pi^2}{T_0^2}=\frac1{LC}$.</p>`)],
    stages: {
      understand: [
        q('o4-u1', 1, s4, L('Quelle est l’équation vérifiée par $u_C$ dans le circuit LC idéal ?', 'Which equation does $u_C$ satisfy in the ideal LC circuit?', 'ما المعادلة التي يحققها $u_C$ في الدارة LC المثالية؟'), '$\\frac{d^2u_C}{dt^2}+\\frac1{LC}u_C=0$', [
          ['$\\frac{d^2u_C}{dt^2}-\\frac1{LC}u_C=0$', L('Avec un signe moins, la solution n’oscille pas.', 'With a minus sign, the solution does not oscillate.', 'مع إشارة ناقص لا يتذبذب الحل.'), 'signe'],
          ['$\\frac{du_C}{dt}+\\frac1{LC}u_C=0$', L('Une seule dérivée : c’est la forme d’un circuit RC.', 'Only one derivative: that is the form of an RC circuit.', 'مشتقة واحدة: هذا شكل دارة RC.'), 'eqd'],
          ['$\\frac{d^2u_C}{dt^2}+LC\\,u_C=0$', L('Le coefficient est $\\frac1{LC}$.', 'The coefficient is $\\frac1{LC}$.', 'المعامل هو $\\frac1{LC}$.'), 'eqd']],
          L('On prend l’équation du circuit RLC avec $R=0$ : $\\frac{d^2u_C}{dt^2}+\\frac1{LC}u_C=0$.', 'Take the RLC equation with $R=0$: $\\frac{d^2u_C}{dt^2}+\\frac1{LC}u_C=0$.', 'نأخذ معادلة RLC مع $R=0$: $\\frac{d^2u_C}{dt^2}+\\frac1{LC}u_C=0$.')),
        q('o4-u2', 1, s4, L('Dans $U_m\\cos\\left(\\frac{2\\pi}{T_0}t+\\varphi\\right)$, quelle est l’unité de $\\varphi$ ?', 'In $U_m\\cos\\left(\\frac{2\\pi}{T_0}t+\\varphi\\right)$, what is the unit of $\\varphi$?', 'في $U_m\\cos\\left(\\frac{2\\pi}{T_0}t+\\varphi\\right)$ ما وحدة $\\varphi$؟'), L('le radian', 'the radian', 'الراديان'), [
          [L('la seconde', 'the second', 'الثانية'), L('On l’ajoute à $\\frac{2\\pi}{T_0}t$, qui est un angle.', 'It is added to $\\frac{2\\pi}{T_0}t$, which is an angle.', 'تضاف إلى $\\frac{2\\pi}{T_0}t$ وهو زاوية.'), 'phase'],
          [L('le volt', 'the volt', 'الفولط'), L('C’est l’unité de $U_m$.', 'That is the unit of $U_m$.', 'هذه وحدة $U_m$.'), 'phase'],
          [L('le hertz', 'the hertz', 'الهرتز'), L('C’est l’unité d’une fréquence.', 'That is the unit of a frequency.', 'هذه وحدة التردد.'), 'unite']],
          L('On prend le cosinus d’un angle : $\\varphi$ est en radians.', 'We take the cosine of an angle: $\\varphi$ is in radians.', 'نأخذ جيب تمام زاوية: $\\varphi$ بالراديان.')),
        q('o4-u3', 1, s4, L('$u_C(t)=5\\cos(1000\\pi t)$ en volts. Quelle est l’amplitude ?', '$u_C(t)=5\\cos(1000\\pi t)$ in volts. What is the amplitude?', '$u_C(t)=5\\cos(1000\\pi t)$ بالفولط. ما الوسع؟'), '$5\\,\\text{V}$', [
          ['$10\\,\\text{V}$', L('C’est l’écart entre le maximum et le minimum.', 'That is the gap between maximum and minimum.', 'هذا الفارق بين القصوى والدنيا.'), 'calc'],
          ['$1000\\pi\\,\\text{V}$', L('C’est $\\frac{2\\pi}{T_0}$.', 'That is $\\frac{2\\pi}{T_0}$.', 'هذا هو $\\frac{2\\pi}{T_0}$.'), 'phase'],
          ['$0\\,\\text{V}$', L('C’est la valeur moyenne.', 'That is the mean value.', 'هذه القيمة المتوسطة.'), 'calc']],
          L('L’amplitude est le facteur devant le cosinus : $5\\,\\text{V}$.', 'The amplitude is the factor in front of the cosine: $5\\,\\text{V}$.', 'الوسع هو العامل أمام جيب التمام: $5\\,\\text{V}$.'))],
      apply: [
        q('o4-a1', 2, s4, L('$u_C(t)=5\\cos(1000\\pi t)$. Quelle est la période $T_0$ ?', '$u_C(t)=5\\cos(1000\\pi t)$. What is the period $T_0$?', '$u_C(t)=5\\cos(1000\\pi t)$. ما الدور $T_0$؟'), '$2{,}0\\,\\text{ms}$', [
          ['$1{,}0\\,\\text{ms}$', L('Le facteur $2$ de $2\\pi$ a disparu.', 'The factor $2$ of $2\\pi$ is gone.', 'اختفى العامل $2$ من $2\\pi$.'), 'calc'],
          ['$500\\,\\text{ms}$', L('$500$ est la fréquence en Hz.', '$500$ is the frequency in Hz.', '$500$ هو التردد بـHz.'), 'unite'],
          ['$2{,}0\\,\\text{s}$', L('$\\frac{2}{1000}$ donne des millièmes de seconde.', '$\\frac{2}{1000}$ gives thousandths of a second.', '$\\frac{2}{1000}$ يعطي أجزاء من ألف من الثانية.'), 'unite']],
          L('$\\frac{2\\pi}{T_0}=1000\\pi$, donc $T_0=\\frac2{1000}\\,\\text{s}=2{,}0\\,\\text{ms}$.', '$\\frac{2\\pi}{T_0}=1000\\pi$, so $T_0=\\frac2{1000}\\,\\text{s}=2{,}0\\,\\text{ms}$.', '$\\frac{2\\pi}{T_0}=1000\\pi$ إذن $T_0=\\frac2{1000}\\,\\text{s}=2{,}0\\,\\text{ms}$.'),
          [L('Compare avec $\\frac{2\\pi}{T_0}t$.', 'Compare with $\\frac{2\\pi}{T_0}t$.', 'قارن مع $\\frac{2\\pi}{T_0}t$.'), L('Simplifie par $\\pi$.', 'Simplify by $\\pi$.', 'اختزل بـ$\\pi$.')],
          [[L('Identifier', 'Identify', 'المطابقة'), L('$\\frac{2\\pi}{T_0}=1000\\pi$.', '$\\frac{2\\pi}{T_0}=1000\\pi$.', '$\\frac{2\\pi}{T_0}=1000\\pi$.')], [L('Isoler', 'Isolate', 'العزل'), L('Isole $T_0$, puis convertis en ms.', 'Isolate $T_0$, then convert to ms.', 'اعزل $T_0$ ثم حول إلى ms.')]]),
        q('o4-a2', 2, s4, L('$U_m=6\\,\\text{V}$, $T_0=2\\,\\text{ms}$, $\\varphi=0$. Que vaut $u_C$ à $t=0{,}5\\,\\text{ms}$ ?', '$U_m=6\\,\\text{V}$, $T_0=2\\,\\text{ms}$, $\\varphi=0$. What is $u_C$ at $t=0.5\\,\\text{ms}$?', '$U_m=6\\,\\text{V}$ و$T_0=2\\,\\text{ms}$ و$\\varphi=0$. كم يساوي $u_C$ عند $t=0{,}5\\,\\text{ms}$؟'), '$0\\,\\text{V}$', [
          ['$-6\\,\\text{V}$', L('C’est la valeur à $\\frac{T_0}2$.', 'That is the value at $\\frac{T_0}2$.', 'هذه القيمة عند $\\frac{T_0}2$.'), 'calc'],
          ['$3\\,\\text{V}$', L('Le cosinus ne varie pas en ligne droite.', 'The cosine does not change along a straight line.', 'جيب التمام لا يتغير خطيا.'), 'calc'],
          ['$6\\,\\text{V}$', L('C’est la valeur à $t=0$.', 'That is the value at $t=0$.', 'هذه القيمة عند $t=0$.'), 'phase']],
          L('$t=\\frac{T_0}4$ : $u_C=6\\cos\\frac\\pi2=0$, soit $0\\,\\text{V}$.', '$t=\\frac{T_0}4$: $u_C=6\\cos\\frac\\pi2=0$, that is $0\\,\\text{V}$.', '$t=\\frac{T_0}4$: $u_C=6\\cos\\frac\\pi2=0$ أي $0\\,\\text{V}$.'),
          [L('Quelle fraction de $T_0$ est-ce ?', 'What fraction of $T_0$ is it?', 'ما نسبتها من $T_0$؟'), L('Calcule la phase $\\frac{2\\pi}{T_0}t$.', 'Compute the phase $\\frac{2\\pi}{T_0}t$.', 'احسب الطور $\\frac{2\\pi}{T_0}t$.')],
          [[L('Fraction', 'Fraction', 'النسبة'), L('$\\frac{0{,}5}2=\\frac14$ de période.', '$\\frac{0.5}2=\\frac14$ of a period.', '$\\frac{0{,}5}2=\\frac14$ من الدور.')], [L('Phase', 'Phase', 'الطور'), L('$2\\pi\\times\\frac14=\\frac\\pi2$.', '$2\\pi\\times\\frac14=\\frac\\pi2$.', '$2\\pi\\times\\frac14=\\frac\\pi2$.')]])],
      mastery: [
        q('o4-m1', 3, s4, L('À $t=0$, $u_C=0$ et $u_C$ est en train d’augmenter. Que vaut $\\varphi$ ?', 'At $t=0$, $u_C=0$ and $u_C$ is increasing. What is $\\varphi$?', 'عند $t=0$: $u_C=0$ وهو في تزايد. ما قيمة $\\varphi$؟'), '$-\\frac\\pi2$', [
          ['$\\frac\\pi2$', L('Alors $\\frac{du_C}{dt}$ serait négative à $t=0$.', 'Then $\\frac{du_C}{dt}$ would be negative at $t=0$.', 'عندئذ تكون $\\frac{du_C}{dt}$ سالبة عند $t=0$.'), 'phase'],
          ['$0$', L('$\\cos0=1$ : on partirait du maximum.', '$\\cos0=1$: we would start from the maximum.', '$\\cos0=1$: ننطلق من القيمة القصوى.'), 'phase'],
          ['$\\pi$', L('$\\cos\\pi=-1$ : on partirait du minimum.', '$\\cos\\pi=-1$: we would start from the minimum.', '$\\cos\\pi=-1$: ننطلق من القيمة الدنيا.'), 'phase']],
          L('$\\cos\\varphi=0$ et $-\\sin\\varphi>0$, donc $\\varphi=-\\frac\\pi2$.', '$\\cos\\varphi=0$ and $-\\sin\\varphi>0$, so $\\varphi=-\\frac\\pi2$.', '$\\cos\\varphi=0$ و$-\\sin\\varphi>0$ إذن $\\varphi=-\\frac\\pi2$.'),
          [L('Deux conditions : la valeur, puis le sens de variation.', 'Two conditions: the value, then the direction of change.', 'شرطان: القيمة ثم منحى التغير.')], [[L('Valeur', 'Value', 'القيمة'), L('$\\cos\\varphi=0$ laisse deux possibilités.', '$\\cos\\varphi=0$ leaves two possibilities.', '$\\cos\\varphi=0$ تترك إمكانيتين.')], [L('Sens', 'Direction', 'المنحى'), L('La dérivée à $t=0$ a le signe de $-\\sin\\varphi$.', 'The derivative at $t=0$ has the sign of $-\\sin\\varphi$.', 'المشتقة عند $t=0$ لها إشارة $-\\sin\\varphi$.')]]),
        q('o4-m2', 3, s4, L('$U_m=8\\,\\text{V}$, $u_C(0)=4\\,\\text{V}$ et $u_C$ diminue à $t=0$. Que vaut $\\varphi$ ?', '$U_m=8\\,\\text{V}$, $u_C(0)=4\\,\\text{V}$ and $u_C$ decreases at $t=0$. What is $\\varphi$?', '$U_m=8\\,\\text{V}$ و$u_C(0)=4\\,\\text{V}$ و$u_C$ يتناقص عند $t=0$. ما قيمة $\\varphi$؟'), '$\\frac\\pi3$', [
          ['$-\\frac\\pi3$', L('Alors $u_C$ augmenterait à $t=0$.', 'Then $u_C$ would increase at $t=0$.', 'عندئذ يتزايد $u_C$ عند $t=0$.'), 'signe'],
          ['$\\frac\\pi6$', L('$\\cos\\frac\\pi6\\approx0{,}87$, pas $0{,}5$.', '$\\cos\\frac\\pi6\\approx0.87$, not $0.5$.', '$\\cos\\frac\\pi6\\approx0{,}87$ وليس $0{,}5$.'), 'calc'],
          ['$\\frac12$', L('C’est $\\cos\\varphi$, pas $\\varphi$.', 'That is $\\cos\\varphi$, not $\\varphi$.', 'هذه $\\cos\\varphi$ وليست $\\varphi$.'), 'phase']],
          L('$\\cos\\varphi=\\frac48=\\frac12$ et $u_C$ diminue, donc $\\sin\\varphi>0$ : $\\varphi=\\frac\\pi3$.', '$\\cos\\varphi=\\frac48=\\frac12$ and $u_C$ decreases, so $\\sin\\varphi>0$: $\\varphi=\\frac\\pi3$.', '$\\cos\\varphi=\\frac48=\\frac12$ و$u_C$ يتناقص إذن $\\sin\\varphi>0$: $\\varphi=\\frac\\pi3$.'),
          [L('Écris $u_C(0)=U_m\\cos\\varphi$.', 'Write $u_C(0)=U_m\\cos\\varphi$.', 'اكتب $u_C(0)=U_m\\cos\\varphi$.')], [[L('Cosinus', 'Cosine', 'جيب التمام'), L('Calcule $\\cos\\varphi$.', 'Compute $\\cos\\varphi$.', 'احسب $\\cos\\varphi$.')], [L('Signe', 'Sign', 'الإشارة'), L('$u_C$ diminue si $\\sin\\varphi>0$.', '$u_C$ decreases if $\\sin\\varphi>0$.', '$u_C$ يتناقص إذا كان $\\sin\\varphi>0$.')]])]
    }
  };
  review('o4', [
    ['property', L('Solution du circuit LC idéal', 'Solution of the ideal LC circuit', 'حل الدارة LC المثالية'), '$u_C(t)=U_m\\cos\\left(\\frac{2\\pi}{T_0}t+\\varphi\\right)$'],
    ['condition', L('Si $u_C(0)=E$ et $i(0)=0$', 'If $u_C(0)=E$ and $i(0)=0$', 'إذا كان $u_C(0)=E$ و$i(0)=0$'), '$U_m=E,\\quad\\varphi=0$'],
    ['mistake', L('Unité de $\\varphi$', 'Unit of $\\varphi$', 'وحدة $\\varphi$'), L('Le radian, pas la seconde.', 'The radian, not the second.', 'الراديان وليس الثانية.')]], [
    ['reasoning', L('Comment détermine-t-on $\\varphi$ sans se tromper de signe ?', 'How do you find $\\varphi$ without a sign mistake?', 'كيف نحدد $\\varphi$ دون خطأ في الإشارة؟'), L('La valeur à $t=0$ donne $\\cos\\varphi$ ; le sens de variation donne le signe de $\\sin\\varphi$.', 'The value at $t=0$ gives $\\cos\\varphi$; the direction of change gives the sign of $\\sin\\varphi$.', 'القيمة عند $t=0$ تعطي $\\cos\\varphi$؛ ومنحى التغير يعطي إشارة $\\sin\\varphi$.')],
    ['relation', L('Écris l’équation différentielle du circuit LC.', 'Write the differential equation of the LC circuit.', 'اكتب المعادلة التفاضلية للدارة LC.'), '$\\frac{d^2u_C}{dt^2}+\\frac1{LC}u_C=0$'],
    ['definition', L('Que représente $\\frac{2\\pi}{T_0}t+\\varphi$ ?', 'What is $\\frac{2\\pi}{T_0}t+\\varphi$?', 'ماذا يمثل $\\frac{2\\pi}{T_0}t+\\varphi$؟'), L('La phase à l’instant $t$, un angle en radians.', 'The phase at time $t$, an angle in radians.', 'الطور عند اللحظة $t$، زاوية بالراديان.')]]);

  /* ───────── o5 · période propre ───────── */
  const s5 = L('Calculer et exploiter la période propre', 'Compute and use the natural period', 'حساب الدور الخاص واستغلاله');
  S.concepts.o5 = {
    sci: L(
R`<p>On reporte la solution dans l’équation. Comme $\frac{d^2u_C}{dt^2}=-\left(\frac{2\pi}{T_0}\right)^2u_C$, il faut $\left(\frac{2\pi}{T_0}\right)^2=\frac1{LC}$.</p>
<div class="su-key"><p><strong>Période propre :</strong> $$T_0=2\pi\sqrt{LC}$$ avec $L$ en henrys, $C$ en farads, $T_0$ en secondes.</p></div>
<p><strong>Dimension.</strong> $u_L=L\frac{di}{dt}$ donne $[L]=\frac{[U]\,T}{[I]}$ ; $i=C\frac{du_C}{dt}$ donne $[C]=\frac{[I]\,T}{[U]}$. Donc $[LC]=T^2$ et $[\sqrt{LC}]=T$ : c’est bien un temps.</p>
<p><strong>Fréquence propre :</strong> $N_0=\frac1{T_0}$, en hertz.</p>
<ul><li>$T_0$ ne dépend pas de $E$ : charger plus fort ne change pas le rythme.</li><li>Multiplier $C$ (ou $L$) par $4$ multiplie $T_0$ par $2$ seulement.</li></ul>
<aside class="su-focus" data-kind="exam"><p>Pour trouver $L$ ou $C$, élève au carré <strong>d’abord</strong> : $T_0^2=4\pi^2LC$, puis $L=\frac{T_0^2}{4\pi^2C}$.</p></aside>`,
R`<p>Put the solution into the equation. Since $\frac{d^2u_C}{dt^2}=-\left(\frac{2\pi}{T_0}\right)^2u_C$, we need $\left(\frac{2\pi}{T_0}\right)^2=\frac1{LC}$.</p>
<div class="su-key"><p><strong>Natural period:</strong> $$T_0=2\pi\sqrt{LC}$$ with $L$ in henrys, $C$ in farads, $T_0$ in seconds.</p></div>
<p><strong>Dimension.</strong> $u_L=L\frac{di}{dt}$ gives $[L]=\frac{[U]\,T}{[I]}$; $i=C\frac{du_C}{dt}$ gives $[C]=\frac{[I]\,T}{[U]}$. So $[LC]=T^2$ and $[\sqrt{LC}]=T$: it is a time.</p>
<p><strong>Natural frequency:</strong> $N_0=\frac1{T_0}$, in hertz.</p>
<ul><li>$T_0$ does not depend on $E$: a stronger charge does not change the rhythm.</li><li>Multiplying $C$ (or $L$) by $4$ multiplies $T_0$ by $2$ only.</li></ul>
<aside class="su-focus" data-kind="exam"><p>To find $L$ or $C$, square <strong>first</strong>: $T_0^2=4\pi^2LC$, then $L=\frac{T_0^2}{4\pi^2C}$.</p></aside>`,
R`<p>نعوض الحل في المعادلة. بما أن $\frac{d^2u_C}{dt^2}=-\left(\frac{2\pi}{T_0}\right)^2u_C$ يجب أن يكون $\left(\frac{2\pi}{T_0}\right)^2=\frac1{LC}$.</p>
<div class="su-key"><p><strong>الدور الخاص:</strong> $$T_0=2\pi\sqrt{LC}$$ مع $L$ بالهنري و$C$ بالفاراد و$T_0$ بالثانية.</p></div>
<p><strong>البعد.</strong> $u_L=L\frac{di}{dt}$ تعطي $[L]=\frac{[U]\,T}{[I]}$؛ و$i=C\frac{du_C}{dt}$ تعطي $[C]=\frac{[I]\,T}{[U]}$. إذن $[LC]=T^2$ و$[\sqrt{LC}]=T$: هو فعلا زمن.</p>
<p><strong>التردد الخاص:</strong> $N_0=\frac1{T_0}$ بالهرتز.</p>
<ul><li>$T_0$ لا يتعلق بـ$E$: شحن أقوى لا يغير الإيقاع.</li><li>ضرب $C$ (أو $L$) في $4$ يضرب $T_0$ في $2$ فقط.</li></ul>
<aside class="su-focus" data-kind="exam"><p>لإيجاد $L$ أو $C$ ارفع إلى المربع <strong>أولا</strong>: $T_0^2=4\pi^2LC$ ثم $L=\frac{T_0^2}{4\pi^2C}$.</p></aside>`),
    child: L(
R`<p>Un gros condensateur met plus de temps à se vider. Une grosse bobine met plus de temps à laisser changer le courant. Les deux ralentissent le rythme.</p><p>Tirer plus fort la balançoire la fait monter plus haut, pas battre plus vite.</p>`,
R`<p>A big capacitor takes longer to empty. A big coil takes longer to let the current change. Both slow the rhythm down.</p><p>Pulling the swing harder makes it go higher, not faster in rhythm.</p>`,
R`<p>مكثف كبير يحتاج وقتا أطول ليفرغ. ووشيعة كبيرة تحتاج وقتا أطول ليتغير التيار. كلاهما يبطئ الإيقاع.</p><p>سحب الأرجوحة بقوة أكبر يجعلها ترتفع أكثر دون أن يتغير إيقاعها.</p>`),
    alt: [alt('example', R`<p>$L=0{,}10\,\text{H}$, $C=10\,\mu\text{F}$.</p><p>$LC=0{,}10\times10^{-5}=10^{-6}\,\text{s}^2$, $\sqrt{LC}=10^{-3}\,\text{s}$, donc $T_0=2\pi\times10^{-3}\,\text{s}\approx6{,}3\,\text{ms}$ et $N_0\approx159\,\text{Hz}$.</p>`, R`<p>$L=0.10\,\text{H}$, $C=10\,\mu\text{F}$.</p><p>$LC=0.10\times10^{-5}=10^{-6}\,\text{s}^2$, $\sqrt{LC}=10^{-3}\,\text{s}$, so $T_0=2\pi\times10^{-3}\,\text{s}\approx6.3\,\text{ms}$ and $N_0\approx159\,\text{Hz}$.</p>`, R`<p>$L=0{,}10\,\text{H}$ و$C=10\,\mu\text{F}$.</p><p>$LC=0{,}10\times10^{-5}=10^{-6}\,\text{s}^2$ و$\sqrt{LC}=10^{-3}\,\text{s}$ إذن $T_0=2\pi\times10^{-3}\,\text{s}\approx6{,}3\,\text{ms}$ و$N_0\approx159\,\text{Hz}$.</p>`)],
    stages: {
      understand: [
        q('o5-u1', 1, s5, L('Quelle est l’expression de la période propre ?', 'What is the expression of the natural period?', 'ما تعبير الدور الخاص؟'), '$T_0=2\\pi\\sqrt{LC}$', [
          ['$T_0=2\\pi LC$', L('$LC$ est un temps au carré : il faut la racine.', '$LC$ is a time squared: the root is needed.', '$LC$ زمن مربع: يجب الجذر.'), 'periode'],
          ['$T_0=2\\pi\\sqrt{\\frac LC}$', L('$\\sqrt{\\frac LC}$ s’exprime en ohms.', '$\\sqrt{\\frac LC}$ is in ohms.', '$\\sqrt{\\frac LC}$ وحدتها الأوم.'), 'periode'],
          ['$T_0=\\frac1{2\\pi\\sqrt{LC}}$', L('C’est la fréquence propre $N_0$.', 'That is the natural frequency $N_0$.', 'هذا هو التردد الخاص $N_0$.'), 'periode']],
          L('$\\left(\\frac{2\\pi}{T_0}\\right)^2=\\frac1{LC}$ donne $T_0=2\\pi\\sqrt{LC}$.', '$\\left(\\frac{2\\pi}{T_0}\\right)^2=\\frac1{LC}$ gives $T_0=2\\pi\\sqrt{LC}$.', '$\\left(\\frac{2\\pi}{T_0}\\right)^2=\\frac1{LC}$ تعطي $T_0=2\\pi\\sqrt{LC}$.')),
        q('o5-u2', 1, s5, L('On double la tension de charge $E$. La période propre…', 'The charging voltage $E$ is doubled. The natural period…', 'نضاعف توتر الشحن $E$. الدور الخاص…'), L('ne change pas', 'does not change', 'لا يتغير'), [
          [L('double', 'doubles', 'يتضاعف'), L('$E$ n’apparaît pas dans $2\\pi\\sqrt{LC}$.', '$E$ does not appear in $2\\pi\\sqrt{LC}$.', '$E$ لا يظهر في $2\\pi\\sqrt{LC}$.'), 'periode'],
          [L('est divisée par 2', 'is halved', 'يقسم على 2'), L('Seule l’amplitude dépend de $E$.', 'Only the amplitude depends on $E$.', 'الوسع وحده يتعلق بـ$E$.'), 'periode'],
          [L('est multipliée par $\\sqrt2$', 'is multiplied by $\\sqrt2$', 'يضرب في $\\sqrt2$'), L('Ce serait vrai en doublant $C$ ou $L$.', 'That would be true for doubling $C$ or $L$.', 'هذا صحيح عند مضاعفة $C$ أو $L$.'), 'periode']],
          L('$T_0$ dépend seulement de $L$ et de $C$.', '$T_0$ depends only on $L$ and $C$.', '$T_0$ يتعلق فقط بـ$L$ و$C$.')),
        q('o5-u3', 1, s5, L('Quelle est la dimension du produit $LC$ ?', 'What is the dimension of the product $LC$?', 'ما بعد الجداء $LC$؟'), L('un temps au carré', 'a time squared', 'زمن مربع'), [
          [L('un temps', 'a time', 'زمن'), L('C’est $\\sqrt{LC}$ qui est un temps.', 'It is $\\sqrt{LC}$ that is a time.', '$\\sqrt{LC}$ هي التي تمثل زمنا.'), 'periode'],
          [L('une fréquence', 'a frequency', 'تردد'), L('Une fréquence est l’inverse d’un temps.', 'A frequency is the inverse of a time.', 'التردد مقلوب زمن.'), 'periode'],
          [L('sans dimension', 'no dimension', 'بدون بعد'), L('Alors $T_0$ ne serait pas une durée.', 'Then $T_0$ would not be a time.', 'عندئذ لا يكون $T_0$ مدة.'), 'periode']],
          L('$[L]=\\frac{[U]T}{[I]}$ et $[C]=\\frac{[I]T}{[U]}$ : le produit est $T^2$.', '$[L]=\\frac{[U]T}{[I]}$ and $[C]=\\frac{[I]T}{[U]}$: the product is $T^2$.', '$[L]=\\frac{[U]T}{[I]}$ و$[C]=\\frac{[I]T}{[U]}$: الجداء هو $T^2$.'))],
      apply: [
        q('o5-a1', 2, s5, L('$L=0{,}40\\,\\text{H}$ et $C=10\\,\\mu\\text{F}$. Calcule $T_0$.', '$L=0.40\\,\\text{H}$ and $C=10\\,\\mu\\text{F}$. Find $T_0$.', '$L=0{,}40\\,\\text{H}$ و$C=10\\,\\mu\\text{F}$. احسب $T_0$.'), '$\\approx12{,}6\\,\\text{ms}$', [
          ['$\\approx2{,}0\\,\\text{ms}$', L('C’est $\\sqrt{LC}$ : il manque $2\\pi$.', 'That is $\\sqrt{LC}$: $2\\pi$ is missing.', 'هذه $\\sqrt{LC}$: ينقص $2\\pi$.'), 'calc'],
          ['$\\approx12{,}6\\,\\text{s}$', L('Convertis $\\mu\\text{F}$ en F avant de calculer.', 'Convert $\\mu\\text{F}$ to F before computing.', 'حول $\\mu\\text{F}$ إلى F قبل الحساب.'), 'unite'],
          ['$\\approx0{,}025\\,\\text{ms}$', L('Tu as oublié la racine carrée.', 'You forgot the square root.', 'نسيت الجذر المربع.'), 'calc']],
          L('$LC=4{,}0\\times10^{-6}$, $\\sqrt{LC}=2{,}0\\times10^{-3}\\,\\text{s}$, donc $T_0=2\\pi\\sqrt{LC}$ : $\\approx12{,}6\\,\\text{ms}$.', '$LC=4.0\\times10^{-6}$, $\\sqrt{LC}=2.0\\times10^{-3}\\,\\text{s}$, so $T_0=2\\pi\\sqrt{LC}$: $\\approx12{,}6\\,\\text{ms}$.', '$LC=4{,}0\\times10^{-6}$ و$\\sqrt{LC}=2{,}0\\times10^{-3}\\,\\text{s}$ إذن $T_0=2\\pi\\sqrt{LC}$: $\\approx12{,}6\\,\\text{ms}$.'),
          [L('Calcule d’abord $LC$ en unités SI.', 'First compute $LC$ in SI units.', 'احسب أولا $LC$ بوحدات النظام العالمي.'), L('Une racine de $4\\times10^{-6}$ est facile.', 'The root of $4\\times10^{-6}$ is easy.', 'جذر $4\\times10^{-6}$ سهل.')],
          [[L('Produit', 'Product', 'الجداء'), L('$0{,}40\\times10^{-5}$.', '$0.40\\times10^{-5}$.', '$0{,}40\\times10^{-5}$.')], [L('Racine', 'Root', 'الجذر'), L('Prends la racine, puis multiplie par $2\\pi$.', 'Take the root, then multiply by $2\\pi$.', 'خذ الجذر ثم اضرب في $2\\pi$.')]]),
        q('o5-a2', 2, s5, L('On remplace $C$ par $4C$, avec la même bobine. $T_0$ est…', '$C$ is replaced by $4C$, with the same coil. $T_0$ is…', 'نعوض $C$ بـ$4C$ مع نفس الوشيعة. $T_0$…'), L('multipliée par 2', 'multiplied by 2', 'يضرب في 2'), [
          [L('multipliée par 4', 'multiplied by 4', 'يضرب في 4'), L('$C$ est sous une racine.', '$C$ is under a root.', '$C$ تحت الجذر.'), 'periode'],
          [L('multipliée par 16', 'multiplied by 16', 'يضرب في 16'), L('On prend la racine, pas le carré.', 'We take the root, not the square.', 'نأخذ الجذر وليس المربع.'), 'periode'],
          [L('divisée par 2', 'divided by 2', 'يقسم على 2'), L('Un condensateur plus grand ralentit le circuit.', 'A larger capacitor slows the circuit down.', 'مكثف أكبر يبطئ الدارة.'), 'periode']],
          L('$\\sqrt{L\\times4C}=2\\sqrt{LC}$.', '$\\sqrt{L\\times4C}=2\\sqrt{LC}$.', '$\\sqrt{L\\times4C}=2\\sqrt{LC}$.'),
          [L('Écris la nouvelle période avec $4C$.', 'Write the new period with $4C$.', 'اكتب الدور الجديد مع $4C$.'), L('Sors le $4$ de la racine.', 'Take the $4$ out of the root.', 'أخرج $4$ من الجذر.')],
          [[L('Écrire', 'Write', 'الكتابة'), L('$2\\pi\\sqrt{L\\times4C}$.', '$2\\pi\\sqrt{L\\times4C}$.', '$2\\pi\\sqrt{L\\times4C}$.')], [L('Simplifier', 'Simplify', 'الاختزال'), L('Utilise $\\sqrt4$.', 'Use $\\sqrt4$.', 'استعمل $\\sqrt4$.')]])],
      mastery: [
        q('o5-m1', 3, s5, L('On mesure $T_0=2{,}0\\,\\text{ms}$ avec $C=1{,}0\\,\\mu\\text{F}$. Calcule $L$ (prends $\\pi^2=10$).', '$T_0=2.0\\,\\text{ms}$ is measured with $C=1.0\\,\\mu\\text{F}$. Find $L$ (use $\\pi^2=10$).', 'نقيس $T_0=2{,}0\\,\\text{ms}$ مع $C=1{,}0\\,\\mu\\text{F}$. احسب $L$ (خذ $\\pi^2=10$).'), '$0{,}10\\,\\text{H}$', [
          ['$0{,}40\\,\\text{H}$', L('Le carré porte aussi sur le $2$ de $2\\pi$ : $4\\pi^2$.', 'The square also applies to the $2$ of $2\\pi$: $4\\pi^2$.', 'المربع يشمل أيضا $2$ في $2\\pi$: $4\\pi^2$.'), 'calc'],
          ['$50\\,\\text{H}$', L('$T_0$ doit être au carré.', '$T_0$ must be squared.', 'يجب رفع $T_0$ إلى المربع.'), 'calc'],
          ['$0{,}10\\,\\text{mH}$', L('$\\frac{4\\times10^{-6}}{40\\times10^{-6}}=0{,}1$ : résultat en henrys.', '$\\frac{4\\times10^{-6}}{40\\times10^{-6}}=0.1$: the result is in henrys.', '$\\frac{4\\times10^{-6}}{40\\times10^{-6}}=0{,}1$: النتيجة بالهنري.'), 'unite']],
          L('$L=\\frac{T_0^2}{4\\pi^2C}=\\frac{4{,}0\\times10^{-6}}{40\\times10^{-6}}=0{,}10\\,\\text{H}$.', '$L=\\frac{T_0^2}{4\\pi^2C}=\\frac{4.0\\times10^{-6}}{40\\times10^{-6}}=0{,}10\\,\\text{H}$.', '$L=\\frac{T_0^2}{4\\pi^2C}=\\frac{4{,}0\\times10^{-6}}{40\\times10^{-6}}=0{,}10\\,\\text{H}$.'),
          [L('Élève $T_0=2\\pi\\sqrt{LC}$ au carré.', 'Square $T_0=2\\pi\\sqrt{LC}$.', 'ارفع $T_0=2\\pi\\sqrt{LC}$ إلى المربع.')], [[L('Carré', 'Square', 'المربع'), L('$T_0^2=4\\pi^2LC$.', '$T_0^2=4\\pi^2LC$.', '$T_0^2=4\\pi^2LC$.')], [L('Isoler', 'Isolate', 'العزل'), L('Divise par $4\\pi^2C$, tout en SI.', 'Divide by $4\\pi^2C$, all in SI.', 'اقسم على $4\\pi^2C$ والكل بالنظام العالمي.')]]),
        q('o5-m2', 3, s5, L('Avec la même bobine, la capacité est divisée par $9$. La fréquence propre $N_0$ est…', 'With the same coil, the capacitance is divided by $9$. The natural frequency $N_0$ is…', 'مع نفس الوشيعة تقسم السعة على $9$. التردد الخاص $N_0$…'), L('multipliée par 3', 'multiplied by 3', 'يضرب في 3'), [
          [L('divisée par 3', 'divided by 3', 'يقسم على 3'), L('C’est $T_0$ qui est divisée par 3.', 'It is $T_0$ that is divided by 3.', '$T_0$ هو الذي يقسم على 3.'), 'periode'],
          [L('multipliée par 9', 'multiplied by 9', 'يضرب في 9'), L('N’oublie pas la racine carrée.', 'Do not forget the square root.', 'لا تنس الجذر المربع.'), 'periode'],
          [L('inchangée', 'unchanged', 'لا يتغير'), L('$N_0$ dépend de $C$.', '$N_0$ depends on $C$.', '$N_0$ يتعلق بـ$C$.'), 'periode']],
          L('$\\sqrt{\\frac{LC}9}=\\frac{\\sqrt{LC}}3$ : $T_0$ est divisée par $3$, et $N_0=\\frac1{T_0}$.', '$\\sqrt{\\frac{LC}9}=\\frac{\\sqrt{LC}}3$: $T_0$ is divided by $3$, and $N_0=\\frac1{T_0}$.', '$\\sqrt{\\frac{LC}9}=\\frac{\\sqrt{LC}}3$: يقسم $T_0$ على $3$ و$N_0=\\frac1{T_0}$.'),
          [L('Trouve l’effet sur $T_0$, puis inverse.', 'Find the effect on $T_0$, then invert.', 'أوجد الأثر على $T_0$ ثم اقلب.')], [[L('Période', 'Period', 'الدور'), L('Mets $\\frac C9$ sous la racine.', 'Put $\\frac C9$ under the root.', 'ضع $\\frac C9$ تحت الجذر.')], [L('Fréquence', 'Frequency', 'التردد'), L('$N_0=\\frac1{T_0}$ : le sens de variation s’inverse.', '$N_0=\\frac1{T_0}$: the direction of change is reversed.', '$N_0=\\frac1{T_0}$: ينعكس منحى التغير.')]])]
    }
  };
  review('o5', [
    ['theorem', L('Période propre', 'Natural period', 'الدور الخاص'), '$T_0=2\\pi\\sqrt{LC}$'],
    ['property', L('Trouver $L$ à partir de $T_0$', 'Find $L$ from $T_0$', 'إيجاد $L$ من $T_0$'), '$L=\\frac{T_0^2}{4\\pi^2C}$'],
    ['mistake', L('$T_0$ dépend-elle de $E$ ?', 'Does $T_0$ depend on $E$?', 'هل يتعلق $T_0$ بـ$E$؟'), L('Non, seulement de $L$ et $C$.', 'No, only on $L$ and $C$.', 'لا، فقط بـ$L$ و$C$.')]], [
    ['reasoning', L('Montre que $\\sqrt{LC}$ est un temps.', 'Show that $\\sqrt{LC}$ is a time.', 'بين أن $\\sqrt{LC}$ زمن.'), L('$[L]=\\frac{[U]T}{[I]}$ et $[C]=\\frac{[I]T}{[U]}$, donc $[LC]=T^2$.', '$[L]=\\frac{[U]T}{[I]}$ and $[C]=\\frac{[I]T}{[U]}$, so $[LC]=T^2$.', '$[L]=\\frac{[U]T}{[I]}$ و$[C]=\\frac{[I]T}{[U]}$ إذن $[LC]=T^2$.')],
    ['relation', L('Relation entre $N_0$ et $T_0$', 'Relation between $N_0$ and $T_0$', 'العلاقة بين $N_0$ و$T_0$'), '$N_0=\\frac1{T_0}=\\frac1{2\\pi\\sqrt{LC}}$'],
    ['reasoning', L('Que devient $T_0$ si $L$ est multipliée par 4 ?', 'What happens to $T_0$ if $L$ is multiplied by 4?', 'ماذا يحدث لـ$T_0$ إذا ضربت $L$ في 4؟'), L('Elle double, à cause de la racine.', 'It doubles, because of the root.', 'يتضاعف بسبب الجذر.')]]);

  /* ───────── o6 · charge et intensité ───────── */
  const s6 = L('Passer de $q(t)$ à $i(t)$', 'Go from $q(t)$ to $i(t)$', 'الانتقال من $q(t)$ إلى $i(t)$');
  S.concepts.o6 = {
    sci: L(
R`<p><strong>La charge</strong> suit la tension : $q=Cu_C$, donc $q(t)=q_m\cos\left(\frac{2\pi}{T_0}t+\varphi\right)$ avec $q_m=CU_m$.</p>
<p><strong>L’intensité</strong> est sa dérivée :</p>
<div class="su-key"><p>$$i(t)=\frac{dq}{dt}=-\frac{2\pi}{T_0}q_m\sin\left(\frac{2\pi}{T_0}t+\varphi\right)$$</p><p><strong>Amplitude :</strong> $I_m=\frac{2\pi}{T_0}q_m=\frac{q_m}{\sqrt{LC}}=U_m\sqrt{\frac CL}$.</p></div>
${S.fig('qi', 'Les deux courbes sont divisées par leur maximum ($\\varphi=0$, $T_0=2\\,\\text{ms}$).')}
<ul><li>Même période $T_0$ pour $q$, $u_C$ et $i$.</li><li>Quand $q$ est maximale ou minimale, $i=0$ (tangente horizontale).</li><li>Quand $q=0$, $|i|=I_m$ (pente la plus forte).</li></ul>
<aside class="su-focus" data-kind="obs"><p>Juste après $t=0$, $q$ diminue : sa pente est négative, donc $i\lt0$. Le signe moins de la formule le dit aussi.</p></aside>`,
R`<p><strong>The charge</strong> follows the voltage: $q=Cu_C$, so $q(t)=q_m\cos\left(\frac{2\pi}{T_0}t+\varphi\right)$ with $q_m=CU_m$.</p>
<p><strong>The current</strong> is its derivative:</p>
<div class="su-key"><p>$$i(t)=\frac{dq}{dt}=-\frac{2\pi}{T_0}q_m\sin\left(\frac{2\pi}{T_0}t+\varphi\right)$$</p><p><strong>Amplitude:</strong> $I_m=\frac{2\pi}{T_0}q_m=\frac{q_m}{\sqrt{LC}}=U_m\sqrt{\frac CL}$.</p></div>
${S.fig('qi', 'Both curves are divided by their maximum ($\\varphi=0$, $T_0=2\\,\\text{ms}$).')}
<ul><li>Same period $T_0$ for $q$, $u_C$ and $i$.</li><li>When $q$ is maximum or minimum, $i=0$ (horizontal tangent).</li><li>When $q=0$, $|i|=I_m$ (steepest slope).</li></ul>
<aside class="su-focus" data-kind="obs"><p>Just after $t=0$, $q$ decreases: its slope is negative, so $i\lt0$. The minus sign of the formula says it too.</p></aside>`,
R`<p><strong>الشحنة</strong> تتبع التوتر: $q=Cu_C$ إذن $q(t)=q_m\cos\left(\frac{2\pi}{T_0}t+\varphi\right)$ مع $q_m=CU_m$.</p>
<p><strong>شدة التيار</strong> هي مشتقتها:</p>
<div class="su-key"><p>$$i(t)=\frac{dq}{dt}=-\frac{2\pi}{T_0}q_m\sin\left(\frac{2\pi}{T_0}t+\varphi\right)$$</p><p><strong>الوسع:</strong> $I_m=\frac{2\pi}{T_0}q_m=\frac{q_m}{\sqrt{LC}}=U_m\sqrt{\frac CL}$.</p></div>
${S.fig('qi', 'قسم كل منحنى على قيمته القصوى ($\\varphi=0$ و$T_0=2\\,\\text{ms}$).')}
<ul><li>نفس الدور $T_0$ لـ$q$ و$u_C$ و$i$.</li><li>عندما تكون $q$ قصوى أو دنيا يكون $i=0$ (مماس أفقي).</li><li>عندما $q=0$ يكون $|i|=I_m$ (أكبر ميل).</li></ul>
<aside class="su-focus" data-kind="obs"><p>مباشرة بعد $t=0$ تتناقص $q$: ميلها سالب إذن $i\lt0$. وهذا ما تقوله إشارة ناقص في الصيغة.</p></aside>`),
    child: L(
R`<p>$q$ est le niveau d’eau dans un réservoir, $i$ est le débit. Au sommet, le niveau ne bouge plus un instant : débit nul. Quand le niveau traverse le milieu, il change le plus vite : débit maximal.</p>`,
R`<p>$q$ is the water level in a tank, $i$ is the flow. At the top, the level stops for an instant: zero flow. When the level crosses the middle, it changes fastest: maximum flow.</p>`,
R`<p>$q$ هي مستوى الماء في خزان و$i$ هو الصبيب. في الأعلى يتوقف المستوى لحظة: صبيب منعدم. وعندما يعبر الوسط يتغير بأقصى سرعة: صبيب أقصى.</p>`),
    alt: [alt('example', R`<p>$C=10\,\mu\text{F}$, $U_m=6\,\text{V}$, $T_0=2{,}0\,\text{ms}$.</p><p>$q_m=60\,\mu\text{C}$ et $I_m=\frac{2\pi}{2{,}0\times10^{-3}}\times6{,}0\times10^{-5}\approx0{,}19\,\text{A}$.</p>`, R`<p>$C=10\,\mu\text{F}$, $U_m=6\,\text{V}$, $T_0=2.0\,\text{ms}$.</p><p>$q_m=60\,\mu\text{C}$ and $I_m=\frac{2\pi}{2.0\times10^{-3}}\times6.0\times10^{-5}\approx0.19\,\text{A}$.</p>`, R`<p>$C=10\,\mu\text{F}$ و$U_m=6\,\text{V}$ و$T_0=2{,}0\,\text{ms}$.</p><p>$q_m=60\,\mu\text{C}$ و$I_m=\frac{2\pi}{2{,}0\times10^{-3}}\times6{,}0\times10^{-5}\approx0{,}19\,\text{A}$.</p>`)],
    stages: {
      understand: [
        q('o6-u1', 1, s6, L('En convention récepteur, l’intensité est…', 'In the receiver convention, the current is…', 'في اصطلاح مستقبل، شدة التيار هي…'), '$i=\\frac{dq}{dt}$', [
          ['$i=\\frac qt$', L('Vrai seulement pour un courant constant.', 'True only for a constant current.', 'صحيح فقط لتيار ثابت.'), 'courant'],
          ['$i=Cq$', L('$C$ relie $q$ et $u_C$.', '$C$ links $q$ and $u_C$.', '$C$ تربط $q$ و$u_C$.'), 'courant'],
          ['$i=-\\frac{dq}{dt}$', L('Ce signe est celui de l’autre convention.', 'That sign belongs to the other convention.', 'هذه إشارة الاصطلاح الآخر.'), 'signe']],
          L('L’intensité est la variation de la charge par seconde : $i=\\frac{dq}{dt}$.', 'The current is the change of the charge per second: $i=\\frac{dq}{dt}$.', 'شدة التيار هي تغير الشحنة في الثانية: $i=\\frac{dq}{dt}$.')),
        q('o6-u2', 1, s6, L('À l’instant où $q$ est maximale, $i$ est…', 'When $q$ is maximum, $i$ is…', 'عندما تكون $q$ قصوى تكون $i$…'), L('nulle', 'zero', 'منعدمة'), [
          [L('maximale', 'maximum', 'قصوى'), L('Regarde la pente de $q$ au sommet.', 'Look at the slope of $q$ at the top.', 'انظر إلى ميل $q$ عند القمة.'), 'courant'],
          [L('minimale et négative', 'minimum and negative', 'دنيا وسالبة'), L('Cela arrive un quart de période plus tard.', 'That happens a quarter period later.', 'يحدث ذلك بعد ربع دور.'), 'courant'],
          [L('égale à $q_m$', 'equal to $q_m$', 'تساوي $q_m$'), L('$i$ et $q$ n’ont pas la même unité.', '$i$ and $q$ do not have the same unit.', '$i$ و$q$ ليس لهما نفس الوحدة.'), 'unite']],
          L('Au sommet, la tangente est horizontale : la dérivée est nulle.', 'At the top, the tangent is horizontal: the derivative is zero.', 'عند القمة المماس أفقي: المشتقة منعدمة.')),
        q('o6-u3', 1, s6, L('$q$ a la période $T_0$. Quelle est la période de $i$ ?', '$q$ has period $T_0$. What is the period of $i$?', 'دور $q$ هو $T_0$. ما دور $i$؟'), '$T_0$', [
          ['$\\frac{T_0}2$', L('C’est la période des énergies.', 'That is the period of the energies.', 'هذا دور الطاقات.'), 'energie'],
          ['$2T_0$', L('Dériver un cosinus ne change pas sa période.', 'Differentiating a cosine does not change its period.', 'اشتقاق جيب التمام لا يغير دوره.'), 'periode'],
          ['$\\frac{2\\pi}{T_0}$', L('C’est la pulsation.', 'That is the angular frequency.', 'هذا هو النبض.'), 'periode']],
          L('La dérivée du cosinus est un sinus de même période $T_0$.', 'The derivative of the cosine is a sine with the same period $T_0$.', 'مشتقة جيب التمام جيب له نفس الدور $T_0$.'))],
      apply: [
        q('o6-a1', 2, s6, L('$q_m=60\\,\\mu\\text{C}$ et $T_0=2{,}0\\,\\text{ms}$. Calcule $I_m$.', '$q_m=60\\,\\mu\\text{C}$ and $T_0=2.0\\,\\text{ms}$. Find $I_m$.', '$q_m=60\\,\\mu\\text{C}$ و$T_0=2{,}0\\,\\text{ms}$. احسب $I_m$.'), '$\\approx0{,}19\\,\\text{A}$', [
          ['$\\approx0{,}030\\,\\text{A}$', L('Il manque le facteur $2\\pi$.', 'The factor $2\\pi$ is missing.', 'ينقص العامل $2\\pi$.'), 'calc'],
          ['$\\approx0{,}19\\,\\text{mA}$', L('$T_0$ est en ms : vérifie les puissances de 10.', '$T_0$ is in ms: check the powers of ten.', '$T_0$ بـms: تحقق من قوى 10.'), 'unite'],
          ['$\\approx0{,}094\\,\\text{A}$', L('Tu as utilisé $\\pi$ au lieu de $2\\pi$.', 'You used $\\pi$ instead of $2\\pi$.', 'استعملت $\\pi$ بدل $2\\pi$.'), 'calc']],
          L('$I_m=\\frac{2\\pi}{T_0}q_m=\\frac{2\\pi}{2{,}0\\times10^{-3}}\\times60\\times10^{-6}$ : $\\approx0{,}19\\,\\text{A}$.', '$I_m=\\frac{2\\pi}{T_0}q_m=\\frac{2\\pi}{2.0\\times10^{-3}}\\times60\\times10^{-6}$: $\\approx0{,}19\\,\\text{A}$.', '$I_m=\\frac{2\\pi}{T_0}q_m=\\frac{2\\pi}{2{,}0\\times10^{-3}}\\times60\\times10^{-6}$: $\\approx0{,}19\\,\\text{A}$.'),
          [L('L’amplitude de la dérivée est $\\frac{2\\pi}{T_0}$ fois celle de $q$.', 'The amplitude of the derivative is $\\frac{2\\pi}{T_0}$ times that of $q$.', 'وسع المشتقة هو $\\frac{2\\pi}{T_0}$ في وسع $q$.'), L('Tout en secondes et en coulombs.', 'Everything in seconds and coulombs.', 'الكل بالثانية والكولوم.')],
          [[L('Pulsation', 'Angular frequency', 'النبض'), L('$\\frac{2\\pi}{T_0}=1000\\pi\\,\\text{rad/s}$.', '$\\frac{2\\pi}{T_0}=1000\\pi\\,\\text{rad/s}$.', '$\\frac{2\\pi}{T_0}=1000\\pi\\,\\text{rad/s}$.')], [L('Produit', 'Product', 'الجداء'), L('Multiplie par $6\\times10^{-5}\\,\\text{C}$.', 'Multiply by $6\\times10^{-5}\\,\\text{C}$.', 'اضرب في $6\\times10^{-5}\\,\\text{C}$.')]]),
        q('o6-a2', 2, s6, L('$q(t)=q_m\\cos\\left(\\frac{2\\pi}{T_0}t\\right)$. Quel est le signe de $i$ pour $0\\lt t\\lt\\frac{T_0}2$ ?', '$q(t)=q_m\\cos\\left(\\frac{2\\pi}{T_0}t\\right)$. What is the sign of $i$ for $0\\lt t\\lt\\frac{T_0}2$?', '$q(t)=q_m\\cos\\left(\\frac{2\\pi}{T_0}t\\right)$. ما إشارة $i$ في المجال $0\\lt t\\lt\\frac{T_0}2$؟'), L('négatif', 'negative', 'سالبة'), [
          [L('positif', 'positive', 'موجبة'), L('Tu as oublié le signe moins de la dérivée du cosinus.', 'You forgot the minus sign of the derivative of the cosine.', 'نسيت إشارة ناقص في مشتقة جيب التمام.'), 'signe'],
          [L('positif puis négatif', 'positive then negative', 'موجبة ثم سالبة'), L('C’est le signe de $q$, pas de sa pente.', 'That is the sign of $q$, not of its slope.', 'هذه إشارة $q$ وليست إشارة ميلها.'), 'courant'],
          [L('nul', 'zero', 'منعدمة'), L('$i$ est nulle seulement aux bornes.', '$i$ is zero only at the ends.', '$i$ منعدمة عند الطرفين فقط.'), 'courant']],
          L('Pendant cette demi-période, $q$ décroît de $q_m$ à $-q_m$ : sa dérivée est négative.', 'During this half-period, $q$ decreases from $q_m$ to $-q_m$: its derivative is negative.', 'خلال نصف الدور هذا تتناقص $q$ من $q_m$ إلى $-q_m$: مشتقتها سالبة.'),
          [L('$q$ augmente ou diminue ?', 'Does $q$ increase or decrease?', 'هل $q$ تتزايد أم تتناقص؟'), L('Le signe de $i$ est celui de la pente de $q$.', 'The sign of $i$ is that of the slope of $q$.', 'إشارة $i$ هي إشارة ميل $q$.')],
          [[L('Bornes', 'Ends', 'الطرفان'), L('Calcule $q(0)$ et $q\\left(\\frac{T_0}2\\right)$.', 'Compute $q(0)$ and $q\\left(\\frac{T_0}2\\right)$.', 'احسب $q(0)$ و$q\\left(\\frac{T_0}2\\right)$.')], [L('Pente', 'Slope', 'الميل'), L('Déduis le sens de variation.', 'Deduce the direction of change.', 'استنتج منحى التغير.')]])],
      mastery: [
        q('o6-m1', 3, s6, L('$U_m=10\\,\\text{V}$, $C=4{,}0\\,\\mu\\text{F}$, $L=0{,}040\\,\\text{H}$. Calcule $I_m$.', '$U_m=10\\,\\text{V}$, $C=4.0\\,\\mu\\text{F}$, $L=0.040\\,\\text{H}$. Find $I_m$.', '$U_m=10\\,\\text{V}$ و$C=4{,}0\\,\\mu\\text{F}$ و$L=0{,}040\\,\\text{H}$. احسب $I_m$.'), '$0{,}10\\,\\text{A}$', [
          ['$1{,}0\\times10^{3}\\,\\text{A}$', L('Tu as pris $\\sqrt{\\frac LC}$ au lieu de $\\sqrt{\\frac CL}$.', 'You took $\\sqrt{\\frac LC}$ instead of $\\sqrt{\\frac CL}$.', 'أخذت $\\sqrt{\\frac LC}$ بدل $\\sqrt{\\frac CL}$.'), 'courant'],
          ['$1{,}0\\,\\text{mA}$', L('Tu as oublié la racine : $\\frac CL=10^{-4}$.', 'You forgot the root: $\\frac CL=10^{-4}$.', 'نسيت الجذر: $\\frac CL=10^{-4}$.'), 'calc'],
          ['$40\\,\\mu\\text{A}$', L('$CU_m$ est une charge, pas un courant.', '$CU_m$ is a charge, not a current.', '$CU_m$ شحنة وليست تيارا.'), 'courant']],
          L('$I_m=U_m\\sqrt{\\frac CL}=10\\times\\sqrt{10^{-4}}=0{,}10\\,\\text{A}$.', '$I_m=U_m\\sqrt{\\frac CL}=10\\times\\sqrt{10^{-4}}=0{,}10\\,\\text{A}$.', '$I_m=U_m\\sqrt{\\frac CL}=10\\times\\sqrt{10^{-4}}=0{,}10\\,\\text{A}$.'),
          [L('Pars de $I_m=\\frac{q_m}{\\sqrt{LC}}$ avec $q_m=CU_m$.', 'Start from $I_m=\\frac{q_m}{\\sqrt{LC}}$ with $q_m=CU_m$.', 'انطلق من $I_m=\\frac{q_m}{\\sqrt{LC}}$ مع $q_m=CU_m$.')], [[L('Simplifier', 'Simplify', 'التبسيط'), L('$\\frac C{\\sqrt{LC}}=\\sqrt{\\frac CL}$.', '$\\frac C{\\sqrt{LC}}=\\sqrt{\\frac CL}$.', '$\\frac C{\\sqrt{LC}}=\\sqrt{\\frac CL}$.')], [L('Rapport', 'Ratio', 'النسبة'), L('Calcule $\\frac CL$ en SI, puis sa racine.', 'Compute $\\frac CL$ in SI, then its root.', 'احسب $\\frac CL$ بالنظام العالمي ثم جذرها.')]]),
        q('o6-m2', 3, s6, L('$q$ passe par zéro en diminuant. Décris le circuit à cet instant.', '$q$ goes through zero while decreasing. Describe the circuit at that moment.', '$q$ تنعدم وهي تتناقص. صف الدارة في هذه اللحظة.'), '$u_C=0,\\ i=-I_m$', [
          ['$u_C=0,\\ i=I_m$', L('$q$ diminue : sa dérivée est négative.', '$q$ decreases: its derivative is negative.', '$q$ تتناقص: مشتقتها سالبة.'), 'signe'],
          ['$u_C=0,\\ i=0$', L('La pente de $q$ est la plus forte à cet instant.', 'The slope of $q$ is steepest at that moment.', 'ميل $q$ أكبر ما يكون في هذه اللحظة.'), 'courant'],
          ['$u_C=U_m,\\ i=-I_m$', L('$u_C=\\frac qC$ : elle est nulle avec $q$.', '$u_C=\\frac qC$: it is zero with $q$.', '$u_C=\\frac qC$: ينعدم مع $q$.'), 'phase']],
          L('$u_C=\\frac qC=0$ et la pente de $q$ est la plus forte, vers le bas : $i=-I_m$.', '$u_C=\\frac qC=0$ and the slope of $q$ is steepest, downwards: $i=-I_m$.', '$u_C=\\frac qC=0$ وميل $q$ أكبر ما يكون نحو الأسفل: $i=-I_m$.'),
          [L('Traite $u_C$ et $i$ séparément.', 'Treat $u_C$ and $i$ separately.', 'عالج $u_C$ و$i$ كلا على حدة.')], [[L('Tension', 'Voltage', 'التوتر'), L('$u_C=\\frac qC$.', '$u_C=\\frac qC$.', '$u_C=\\frac qC$.')], [L('Courant', 'Current', 'التيار'), L('Donne la valeur absolue, puis le signe de la pente.', 'Give the absolute value, then the sign of the slope.', 'أعط القيمة المطلقة ثم إشارة الميل.')]])]
    }
  };
  review('o6', [
    ['property', L('Amplitude du courant', 'Amplitude of the current', 'وسع التيار'), '$I_m=\\frac{2\\pi}{T_0}q_m=U_m\\sqrt{\\frac CL}$'],
    ['pattern', L('$q$ est à un extremum. Et $i$ ?', '$q$ is at an extremum. And $i$?', '$q$ عند قيمة حدية. و$i$؟'), L('$i=0$ : la tangente est horizontale.', '$i=0$: the tangent is horizontal.', '$i=0$: المماس أفقي.')],
    ['mistake', L('Signe de $i$ juste après $t=0$ (condensateur chargé, $q>0$)', 'Sign of $i$ just after $t=0$ (charged capacitor, $q>0$)', 'إشارة $i$ بعد $t=0$ مباشرة (مكثف مشحون، $q>0$)'), L('Négatif : $q$ diminue.', 'Negative: $q$ decreases.', 'سالبة: $q$ تتناقص.')]], [
    ['relation', L('Donne $i(t)$ à partir de $q(t)=q_m\\cos\\left(\\frac{2\\pi}{T_0}t+\\varphi\\right)$.', 'Give $i(t)$ from $q(t)=q_m\\cos\\left(\\frac{2\\pi}{T_0}t+\\varphi\\right)$.', 'أعط $i(t)$ انطلاقا من $q(t)=q_m\\cos\\left(\\frac{2\\pi}{T_0}t+\\varphi\\right)$.'), '$i(t)=-\\frac{2\\pi}{T_0}q_m\\sin\\left(\\frac{2\\pi}{T_0}t+\\varphi\\right)$'],
    ['reasoning', L('Pourquoi $|i|$ est-elle maximale quand $q=0$ ?', 'Why is $|i|$ maximum when $q=0$?', 'لماذا تكون $|i|$ قصوى عندما $q=0$؟'), L('C’est là que la pente de $q$ est la plus forte ; toute l’énergie est dans la bobine.', 'That is where the slope of $q$ is steepest; all the energy is in the coil.', 'هناك يكون ميل $q$ أكبر؛ وكل الطاقة في الوشيعة.')],
    ['definition', L('Que vaut $q_m$ ?', 'What is $q_m$?', 'كم تساوي $q_m$؟'), '$q_m=C\\,U_m$']]);
})(window.SUITES);
