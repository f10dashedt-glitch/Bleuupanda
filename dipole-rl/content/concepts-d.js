/* Le dipôle RL · concepts l11–l14: breaking the current (diode, equation, i = I0 e^{-t/τ}), voltages during the break
   and identification of B and τ, magnetic energy, finding L, r and R from curves (exercises 2, 3, 4).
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

  /* ───────── l11 · Rupture du courant ───────── */
  S.concepts.l11 = {
    sci: L(
R`<p><strong>Montage (6-1).</strong> On ajoute une diode montée en sens inverse aux bornes de l’ensemble {bobine + $R$}. Tant que K est fermé, la diode est bloquée : le générateur la polarise dans le sens où elle ne conduit pas. Le régime permanent est établi : $i=I_0=\frac{E}{R_T}$.</p>
<p><strong>À $t=0$, on ouvre K.</strong> Le générateur est déconnecté. Le courant ne peut pas s’annuler d’un coup dans la bobine : il continue à circuler dans la boucle {bobine, $R$, diode}, qui devient passante. Sans diode, $\frac{di}{dt}$ serait énorme et provoquerait une surtension (étincelle).</p>
<p><strong>Équation (cahier ④).</strong> Diode idéale ($u_D\approx0$) : $u_R+u_L=0$, avec $u_R=Ri$ et $u_L=ri+L\frac{di}{dt}$ :</p>
<p>$$R\,i+r\,i+L\frac{di}{dt}=0\iff L\frac{di}{dt}+R_T\,i=0\iff \tau\frac{di}{dt}+i=0,\quad \tau=\frac{L}{R_T}.$$</p>
<p><strong>Solution, méthode du cahier.</strong> $i(t)=A\,e^{-mt}+B$.</p>
<ul><li>Équation : $A\,e^{-mt}(1-m\tau)+B=0$ pour tout $t$, donc $m=\frac1\tau$ et $B=0$ (le second membre est nul : plus de générateur).</li>
<li>Condition initiale : continuité de $i$, donc $i(0)=I_0=\frac{E}{R_T}$ et $A=I_0$.</li></ul>
<p>$$i(t)=\frac{E}{R_T}\,e^{-t/\tau}.$$</p>
<p><strong>Lecture graphique.</strong> $i(\tau)=e^{-1}I_0\approx0{,}37\,I_0$ ; la tangente à l’origine coupe l’axe des temps en $t=\tau$ ; après $5\tau$, $i\approx0$.</p>
<p><strong>Interprétation physique.</strong> C’est la bobine qui maintient le courant : elle se comporte comme un générateur pendant la rupture, en restituant l’énergie qu’elle avait emmagasinée.</p>`,
R`<p><strong>Set-up (6-1).</strong> A diode is connected, reverse-biased, across the {coil + $R$} pair. While K is closed the diode is off: the generator biases it in its non-conducting direction. The steady state is reached: $i=I_0=\frac{E}{R_T}$.</p>
<p><strong>At $t=0$, K is opened.</strong> The generator is disconnected. The current cannot drop to zero at once in the coil: it keeps flowing round the loop {coil, $R$, diode}, which now conducts. Without the diode, $\frac{di}{dt}$ would be huge and cause an overvoltage (spark).</p>
<p><strong>Equation (notebook ④).</strong> Ideal diode ($u_D\approx0$): $u_R+u_L=0$, with $u_R=Ri$ and $u_L=ri+L\frac{di}{dt}$:</p>
<p>$$R\,i+r\,i+L\frac{di}{dt}=0\iff L\frac{di}{dt}+R_T\,i=0\iff \tau\frac{di}{dt}+i=0,\quad \tau=\frac{L}{R_T}.$$</p>
<p><strong>Solution, notebook method.</strong> $i(t)=A\,e^{-mt}+B$.</p>
<ul><li>Equation: $A\,e^{-mt}(1-m\tau)+B=0$ for every $t$, so $m=\frac1\tau$ and $B=0$ (zero right-hand side: no generator any more).</li>
<li>Initial condition: continuity of $i$, so $i(0)=I_0=\frac{E}{R_T}$ and $A=I_0$.</li></ul>
<p>$$i(t)=\frac{E}{R_T}\,e^{-t/\tau}.$$</p>
<p><strong>Reading the graph.</strong> $i(\tau)=e^{-1}I_0\approx0.37\,I_0$; the tangent at the origin meets the time axis at $t=\tau$; after $5\tau$, $i\approx0$.</p>
<p><strong>Physical interpretation.</strong> The coil is what keeps the current going: it acts as a generator during the break, giving back the energy it had stored.</p>`,
R`<p><strong>التركيب (6-1).</strong> نضيف صماما ثنائيا مركبا في المنحى المعاكس بين مربطي المجموعة {الوشيعة + $R$}. ما دام K مغلقا يكون الصمام مسدودا: المولد يستقطبه في المنحى الذي لا يمرر فيه. النظام الدائم مقام: $i=I_0=\frac{E}{R_T}$.</p>
<p><strong>عند $t=0$ نفتح K.</strong> يفصل المولد. لا يمكن للتيار أن ينعدم فجأة في الوشيعة: يستمر في المرور في الحلقة {الوشيعة، $R$، الصمام} التي يصبح فيها الصمام موصلا. بدون الصمام يكون $\frac{di}{dt}$ ضخما ويحدث فرط توتر (شرارة).</p>
<p><strong>المعادلة (الدفتر ④).</strong> صمام مثالي ($u_D\approx0$): $u_R+u_L=0$ مع $u_R=Ri$ و$u_L=ri+L\frac{di}{dt}$:</p>
<p>$$R\,i+r\,i+L\frac{di}{dt}=0\iff L\frac{di}{dt}+R_T\,i=0\iff \tau\frac{di}{dt}+i=0,\quad \tau=\frac{L}{R_T}.$$</p>
<p><strong>الحل بطريقة الدفتر.</strong> $i(t)=A\,e^{-mt}+B$.</p>
<ul><li>المعادلة: $A\,e^{-mt}(1-m\tau)+B=0$ لكل $t$، إذن $m=\frac1\tau$ و$B=0$ (الطرف الثاني منعدم: لم يعد هناك مولد).</li>
<li>الشرط البدئي: اتصال $i$، إذن $i(0)=I_0=\frac{E}{R_T}$ و$A=I_0$.</li></ul>
<p>$$i(t)=\frac{E}{R_T}\,e^{-t/\tau}.$$</p>
<p><strong>القراءة المبيانية.</strong> $i(\tau)=e^{-1}I_0\approx0{,}37\,I_0$؛ المماس عند الأصل يقطع محور الزمن عند $t=\tau$؛ بعد $5\tau$ يكون $i\approx0$.</p>
<p><strong>تأويل فيزيائي.</strong> الوشيعة هي التي تحافظ على التيار: تتصرف كمولد أثناء الانقطاع، فتعيد الطاقة التي خزنتها.</p>`),
    child: L(
R`<p>Le courant dans une bobine est comme un vélo lancé : quand on arrête de pédaler (on ouvre K), il ne s’arrête pas net, il ralentit. Mais il lui faut une route pour continuer : c’est la diode qui offre ce chemin.</p>
<p>Sans cette route, le courant « s’écraserait » d’un coup, et la bobine produirait une énorme tension pour l’en empêcher : l’étincelle.</p>`,
R`<p>The current in a coil is like a moving bicycle: when you stop pedalling (open K) it does not stop dead, it slows down. But it needs a road to keep going: the diode provides that path.</p>
<p>Without this road, the current would “crash” at once, and the coil would produce a huge voltage to prevent it: the spark.</p>`,
R`<p>التيار في الوشيعة كدراجة منطلقة: عندما نتوقف عن الدواسة (نفتح K) لا تتوقف فجأة بل تتباطأ. لكنها تحتاج طريقا لتستمر: الصمام هو الذي يوفر هذا المسار.</p>
<p>بدون هذا الطريق «يتحطم» التيار فجأة، وتحدث الوشيعة توترا ضخما لتمنع ذلك: إنها الشرارة.</p>`),
    stages: {
      understand: [
        { id: 'l11-u1', difficulty: 1, skill: L('Équation de la rupture', 'The break equation', 'معادلة الانقطاع'),
          stem: L(R`Après l’ouverture de K (diode idéale), quelle équation vérifie $i$ ?`, R`After K is opened (ideal diode), which equation does $i$ satisfy?`, R`بعد فتح K (صمام مثالي)، ما المعادلة التي يحققها $i$؟`),
          options: [
            ok(same(R`$L\,\dfrac{di}{dt}+(R+r)\,i=0$`)),
            no(same(R`$L\,\dfrac{di}{dt}+(R+r)\,i=E$`), L(R`Le générateur est déconnecté : le second membre est nul.`, R`The generator is disconnected: the right-hand side is zero.`, R`المولد مفصول: الطرف الثاني منعدم.`), 'diff-equation'),
            no(same(R`$L\,\dfrac{di}{dt}+R\,i=0$`), L(R`Le courant traverse aussi le fil de la bobine : $R_T=R+r$.`, R`The current also flows through the coil’s wire: $R_T=R+r$.`, R`التيار يعبر أيضا سلك الوشيعة: $R_T=R+r$.`), 'coil-model'),
            no(same(R`$(R+r)\,\dfrac{di}{dt}+L\,i=0$`), L(R`$L$ multiplie la dérivée, les résistances multiplient $i$.`, R`$L$ multiplies the derivative, the resistances multiply $i$.`, R`$L$ تضرب المشتقة، والمقاومات تضرب $i$.`), 'derivative-relation')
          ], answer: 0,
          explanation: L(R`$u_R+u_L=0$ : $Ri+ri+L\frac{di}{dt}=0$, soit $L\frac{di}{dt}+R_Ti=0$.`, R`$u_R+u_L=0$: $Ri+ri+L\frac{di}{dt}=0$, i.e. $L\frac{di}{dt}+R_Ti=0$.`, R`$u_R+u_L=0$: $Ri+ri+L\frac{di}{dt}=0$، أي $L\frac{di}{dt}+R_Ti=0$.`) },
        { id: 'l11-u2', difficulty: 1, skill: L('Rôle de la diode', 'Role of the diode', 'دور الصمام'),
          stem: L(R`Quel est le rôle de la diode montée en sens inverse ?`, R`What is the role of the reverse-connected diode?`, R`ما دور الصمام المركب في المنحى المعاكس؟`),
          options: [
            ok(L(R`Offrir au courant un chemin pour décroître progressivement à l’ouverture, et éviter la surtension`, R`To give the current a path to decrease gradually on opening, and avoid the overvoltage`, R`توفير مسار للتيار ليتناقص تدريجيا عند الفتح، وتجنب فرط التوتر`)),
            no(L(R`Couper le courant instantanément à l’ouverture`, R`To cut the current instantly on opening`, R`قطع التيار لحظيا عند الفتح`), L(R`C’est l’inverse : la diode permet au courant de continuer à circuler et de s’annuler doucement.`, R`It is the opposite: the diode lets the current keep flowing and die away gently.`, R`العكس هو الصحيح: الصمام يسمح للتيار بالاستمرار والانعدام بهدوء.`), 'role-coil'),
            no(L(R`Augmenter le courant pendant l’établissement`, R`To increase the current during the build-up`, R`زيادة التيار أثناء الإقامة`), L(R`Pendant l’établissement la diode est bloquée : elle ne joue aucun rôle.`, R`During the build-up the diode is off: it plays no part.`, R`أثناء الإقامة يكون الصمام مسدودا: لا يلعب أي دور.`), 'physical-meaning'),
            no(L(R`Protéger le générateur contre un court-circuit permanent`, R`To protect the generator from a permanent short circuit`, R`حماية المولد من دارة قصيرة دائمة`), L(R`Montée en sens inverse, la diode ne conduit pas quand le générateur alimente le circuit.`, R`Reverse-connected, the diode does not conduct while the generator supplies the circuit.`, R`الصمام المركب في المنحى المعاكس لا يمرر عندما يغذي المولد الدارة.`), 'physical-meaning')
          ], answer: 0,
          explanation: L(R`À l’ouverture, la diode ferme la boucle {bobine, $R$} : le courant décroît exponentiellement au lieu de s’arrêter brutalement, ce qui évite une tension $L\frac{di}{dt}$ énorme.`, R`On opening, the diode closes the loop {coil, $R$}: the current decays exponentially instead of stopping abruptly, which avoids a huge voltage $L\frac{di}{dt}$.`, R`عند الفتح يغلق الصمام الحلقة {الوشيعة، $R$}: يتناقص التيار أسيا بدل أن يتوقف فجأة، مما يجنب توترا $L\frac{di}{dt}$ ضخما.`) },
        { id: 'l11-u3', difficulty: 1, skill: L('Diode bloquée quand K est fermé', 'Diode off while K is closed', 'الصمام مسدود عندما يكون K مغلقا'),
          stem: L(R`Pourquoi la diode ne conduit-elle pas tant que K est fermé ?`, R`Why does the diode not conduct while K is closed?`, R`لماذا لا يمرر الصمام ما دام K مغلقا؟`),
          options: [
            ok(L(R`Elle est montée en sens inverse : la tension imposée par le générateur la bloque`, R`It is reverse-connected: the voltage set by the generator turns it off`, R`إنه مركب في المنحى المعاكس: التوتر الذي يفرضه المولد يسده`)),
            no(L(R`Parce que le courant est nul quand K est fermé`, R`Because the current is zero while K is closed`, R`لأن التيار منعدم عندما يكون K مغلقا`), L(R`Quand K est fermé, le courant vaut $I_0\neq0$ dans la bobine.`, R`While K is closed, the current in the coil is $I_0\neq0$.`, R`عندما يكون K مغلقا يساوي التيار $I_0\neq0$ في الوشيعة.`), 'regime'),
            no(L(R`Parce qu’une diode ne conduit jamais en courant continu`, R`Because a diode never conducts direct current`, R`لأن الصمام لا يمرر أبدا التيار المستمر`), L(R`Une diode conduit le continu dans son sens passant ; tout dépend du sens.`, R`A diode conducts DC in its forward direction; it all depends on the direction.`, R`الصمام يمرر التيار المستمر في منحاه المار؛ كل شيء يتعلق بالمنحى.`), 'physical-meaning'),
            no(L(R`Parce que la bobine l’en empêche`, R`Because the coil prevents it`, R`لأن الوشيعة تمنعه`), L(R`C’est le sens de branchement par rapport au générateur qui décide, pas la bobine.`, R`It is the direction of connection relative to the generator that decides, not the coil.`, R`منحى الربط بالنسبة للمولد هو الذي يحسم وليس الوشيعة.`), 'role-coil')
          ], answer: 0,
          explanation: L(R`Le générateur impose à la diode une tension dans son sens bloquant. Elle ne devient passante qu’après l’ouverture, quand c’est la bobine qui impose le sens du courant.`, R`The generator applies a voltage to the diode in its blocking direction. It only conducts after opening, when the coil sets the direction of the current.`, R`المولد يطبق على الصمام توترا في منحى انسداده. لا يصبح موصلا إلا بعد الفتح، عندما تفرض الوشيعة منحى التيار.`) }
      ],
      apply: [
        { id: 'l11-a1', difficulty: 2, skill: L('Courant initial', 'Initial current', 'التيار البدئي'),
          stem: L(R`$E=12\,\text{V}$, $R=45\,\Omega$, $r=5\,\Omega$. Que vaut l’intensité juste après l’ouverture de K ?`, R`$E=12\,\text{V}$, $R=45\,\Omega$, $r=5\,\Omega$. What is the current just after K is opened?`, R`$E=12\,\text{V}$ و$R=45\,\Omega$ و$r=5\,\Omega$. ما شدة التيار مباشرة بعد فتح K؟`),
          options: [
            ok(N(R`$I_0=0{,}24\,\text{A}$`)),
            no(N(R`$I_0\approx0{,}27\,\text{A}$`), L(R`$\frac{12}{45}$ oublie $r$ : $R_T=50\,\Omega$.`, R`$\frac{12}{45}$ forgets $r$: $R_T=50\,\Omega$.`, R`$\frac{12}{45}$ تنسى $r$: $R_T=50\,\Omega$.`), 'coil-model'),
            no(same(R`$I_0=0$`), L(R`Le courant dans une bobine est continu : il garde sa valeur $I_0$ à $t=0^+$.`, R`The current in a coil is continuous: it keeps its value $I_0$ at $t=0^+$.`, R`التيار في الوشيعة متصل: يحتفظ بقيمته $I_0$ عند $t=0^+$.`), 'continuity'),
            no(N(R`$I_0=2{,}4\,\text{A}$`), L(R`$\frac{12}{5}$ ne prend que $r$ : le courant traverse $R$ et $r$.`, R`$\frac{12}{5}$ uses only $r$: the current flows through $R$ and $r$.`, R`$\frac{12}{5}$ لا تأخذ إلا $r$: التيار يعبر $R$ و$r$.`), 'coil-model')
          ], answer: 0,
          explanation: L(R`Avant l’ouverture, régime permanent : $I_0=\frac{E}{R+r}=\frac{12}{50}=0{,}24\,\text{A}$. Par continuité, $i(0^+)=0{,}24\,\text{A}$.`, R`Before opening, steady state: $I_0=\frac{E}{R+r}=\frac{12}{50}=0.24\,\text{A}$. By continuity, $i(0^+)=0.24\,\text{A}$.`, R`قبل الفتح، النظام الدائم: $I_0=\frac{E}{R+r}=\frac{12}{50}=0{,}24\,\text{A}$. وبالاتصال $i(0^+)=0{,}24\,\text{A}$.`) },
        { id: 'l11-a2', difficulty: 2, skill: L('Courant à $t=2\\tau$', 'Current at $t=2\\tau$', 'التيار عند $t=2\\tau$'),
          stem: L(R`Avec $I_0=0{,}24\,\text{A}$, que vaut $i$ à $t=2\tau$ après l’ouverture ?`, R`With $I_0=0.24\,\text{A}$, what is $i$ at $t=2\tau$ after opening?`, R`مع $I_0=0{,}24\,\text{A}$، ما قيمة $i$ عند $t=2\tau$ بعد الفتح؟`),
          options: [
            ok(N(R`$i\approx32{,}5\,\text{mA}$`)),
            no(N(R`$i\approx88{,}3\,\text{mA}$`), L(R`$0{,}37\,I_0$ correspond à $t=\tau$ ; ici $t=2\tau$, donc $e^{-2}$.`, R`$0.37\,I_0$ is at $t=\tau$; here $t=2\tau$, so $e^{-2}$.`, R`$0{,}37\,I_0$ تقابل $t=\tau$؛ هنا $t=2\tau$ إذن $e^{-2}$.`), 'tau-reading'),
            no(N(R`$i\approx207{,}5\,\text{mA}$`), L(R`$I_0\left(1-e^{-2}\right)$ est la formule de l’établissement.`, R`$I_0\left(1-e^{-2}\right)$ is the build-up formula.`, R`$I_0\left(1-e^{-2}\right)$ هي علاقة الإقامة.`), 'solution-form'),
            no(same(R`$i=0$`), L(R`Le courant ne s’annule pratiquement qu’après environ $5\tau$.`, R`The current only practically vanishes after about $5\tau$.`, R`لا ينعدم التيار عمليا إلا بعد حوالي $5\tau$.`), 'regime')
          ], answer: 0,
          explanation: N(R`$i(2\tau)=I_0\,e^{-2}=0{,}24\times0{,}1353\approx0{,}0325\,\text{A}=32{,}5\,\text{mA}$.`) }
      ],
      mastery: [
        { id: 'l11-m1', difficulty: 3, skill: L('Constantes $A$, $B$, $m$ (cahier)', 'Constants $A$, $B$, $m$ (notebook)', 'الثوابت $A$ و$B$ و$m$ (الدفتر)'),
          stem: L(R`Pour la rupture, on écrit $i(t)=A\,e^{-mt}+B$. Que valent $A$, $B$ et $m$ ?`, R`For the break we write $i(t)=A\,e^{-mt}+B$. What are $A$, $B$ and $m$?`, R`بالنسبة للانقطاع نكتب $i(t)=A\,e^{-mt}+B$. ما قيم $A$ و$B$ و$m$؟`),
          options: [
            ok(same(R`$A=\dfrac{E}{R_T}$ ; $B=0$ ; $m=\dfrac{R_T}{L}$`)),
            no(same(R`$A=-\dfrac{E}{R_T}$ ; $B=\dfrac{E}{R_T}$ ; $m=\dfrac{R_T}{L}$`), L(R`Ce sont les constantes de l’établissement. Ici le second membre est nul, donc $B=0$.`, R`Those are the build-up constants. Here the right-hand side is zero, so $B=0$.`, R`هذه ثوابت الإقامة. هنا الطرف الثاني منعدم، إذن $B=0$.`), 'solution-form'),
            no(same(R`$A=\dfrac{E}{R_T}$ ; $B=0$ ; $m=\dfrac{L}{R_T}$`), L(R`$m=\frac1\tau=\frac{R_T}{L}$, en $\text{s}^{-1}$.`, R`$m=\frac1\tau=\frac{R_T}{L}$, in $\text{s}^{-1}$.`, R`$m=\frac1\tau=\frac{R_T}{L}$ بالوحدة $\text{s}^{-1}$.`), 'tau-formula'),
            no(same(R`$A=0$ ; $B=\dfrac{E}{R_T}$ ; $m=\dfrac{R_T}{L}$`), L(R`Avec $A=0$, le courant serait constant et ne s’annulerait jamais.`, R`With $A=0$ the current would be constant and never die out.`, R`مع $A=0$ يكون التيار ثابتا ولا ينعدم أبدا.`), 'solution-form')
          ], answer: 0,
          explanation: L(R`Équation : $Ae^{-mt}(1-m\tau)+B=0$ pour tout $t$ : $m=\frac{R_T}{L}$ et $B=0$. Condition initiale : $i(0)=A=I_0=\frac{E}{R_T}$.`, R`Equation: $Ae^{-mt}(1-m\tau)+B=0$ for every $t$: $m=\frac{R_T}{L}$ and $B=0$. Initial condition: $i(0)=A=I_0=\frac{E}{R_T}$.`, R`المعادلة: $Ae^{-mt}(1-m\tau)+B=0$ لكل $t$: $m=\frac{R_T}{L}$ و$B=0$. الشرط البدئي: $i(0)=A=I_0=\frac{E}{R_T}$.`) },
        { id: 'l11-m2', difficulty: 3, skill: L('Durée pour descendre à 10 %', 'Time to fall to 10 %', 'المدة اللازمة للنزول إلى 10 %'),
          stem: L(R`Au bout de combien de temps le courant de rupture tombe-t-il à $10\,\%$ de $I_0$ ?`, R`After how long does the breaking current fall to $10\,\%$ of $I_0$?`, R`بعد كم من الزمن ينزل تيار الانقطاع إلى $10\,\%$ من $I_0$؟`),
          options: [
            ok(N(R`$t=\tau\ln10\approx2{,}3\,\tau$`)),
            no(N(R`$t=0{,}1\,\tau$`), L(R`Le pourcentage ne se reporte pas sur le temps : il faut résoudre $e^{-t/\tau}=0{,}1$.`, R`The percentage does not carry over to the time: solve $e^{-t/\tau}=0.1$.`, R`النسبة لا تنقل إلى الزمن: يجب حل $e^{-t/\tau}=0{,}1$.`), 'exp-log'),
            no(same(R`$t=10\,\tau$`), L(R`$e^{-t/\tau}=0{,}1$ donne $\frac t\tau=\ln10$, pas $10$.`, R`$e^{-t/\tau}=0.1$ gives $\frac t\tau=\ln10$, not $10$.`, R`$e^{-t/\tau}=0{,}1$ تعطي $\frac t\tau=\ln10$ وليس $10$.`), 'exp-log'),
            no(N(R`$t=\tau\ln\frac{10}{9}\approx0{,}11\,\tau$`), L(R`C’est l’instant où le courant a perdu $10\,\%$ (il en reste $90\,\%$).`, R`That is when the current has lost $10\,\%$ ($90\,\%$ remains).`, R`هذه لحظة فقدان التيار $10\,\%$ (يبقى $90\,\%$).`), 'exp-log')
          ], answer: 0,
          explanation: N(R`$I_0e^{-t/\tau}=0{,}1\,I_0\iff e^{-t/\tau}=0{,}1\iff t=\tau\ln10\approx2{,}3\,\tau$.`) }
      ]
    }
  };

  /* ───────── l12 · Tensions pendant la rupture ───────── */
  S.concepts.l12 = {
    sci: L(
R`<p><strong>Expressions.</strong> Avec $i=I_0e^{-t/\tau}$ et $I_0=\frac{E}{R_T}$ :</p>
<ul><li>$u_R=R\,i=\dfrac{RE}{R_T}\,e^{-t/\tau}$ (positive, décroissante) ;</li>
<li>$u_L=-u_R=-\dfrac{RE}{R_T}\,e^{-t/\tau}$ (négative !), car $u_L+u_R=0$ dans la boucle.</li></ul>
<p><strong>Discontinuité de $u_L$.</strong> Juste avant l’ouverture, $u_L(0^-)=r\,I_0>0$. Juste après, $u_L(0^+)=-R\,I_0< 0$. La tension de la bobine saute, alors que $i$ est continu. Une tension $u_L$ négative avec $i>0$ signifie que la bobine fournit de l’énergie : elle joue le rôle de générateur.</p>
<p><strong>Équation en $u_R$ (remarque du cahier).</strong> Avec $i=\frac{u_R}{R}$ dans $i+\frac{L}{R_T}\frac{di}{dt}=0$ :</p>
<p>$$u_R+\frac{L}{R_T}\,\frac{du_R}{dt}=0.$$</p>
<p><strong>Détermination de $B$ et $\tau$ (même méthode que pour le dipôle RC).</strong> On essaie $u_R=B\,e^{-t/\tau}$.</p>
<ol><li><strong>Dériver :</strong> $\frac{du_R}{dt}=-\frac{B}{\tau}e^{-t/\tau}$.</li>
<li><strong>Remplacer :</strong> $Be^{-t/\tau}-\frac{L}{R_T}\frac{B}{\tau}e^{-t/\tau}=0$.</li>
<li><strong>Factoriser :</strong> $Be^{-t/\tau}\left(1-\frac{L}{R_T\,\tau}\right)=0$ pour tout $t$.</li>
<li><strong>Identifier :</strong> $B\neq0$ et $e^{-t/\tau}\neq0$, donc $1-\frac{L}{R_T\tau}=0$ : $\tau=\frac{L}{R_T}$.</li>
<li><strong>Condition initiale :</strong> l’équation ne fixe pas $B$ ; $u_R(0)=R\,I_0$ donne $B=\frac{RE}{R_T}$.</li></ol>
<p><strong>Interprétation physique.</strong> Plus la résistance de la boucle est grande, plus la rupture est rapide ($\tau$ petit) mais plus $|u_L(0^+)|=RI_0$ est grand. Sans diode, la « résistance » de l’air entre les contacts est énorme : c’est l’origine de la surtension.</p>`,
R`<p><strong>Expressions.</strong> With $i=I_0e^{-t/\tau}$ and $I_0=\frac{E}{R_T}$:</p>
<ul><li>$u_R=R\,i=\dfrac{RE}{R_T}\,e^{-t/\tau}$ (positive, decreasing);</li>
<li>$u_L=-u_R=-\dfrac{RE}{R_T}\,e^{-t/\tau}$ (negative!), because $u_L+u_R=0$ in the loop.</li></ul>
<p><strong>Discontinuity of $u_L$.</strong> Just before opening, $u_L(0^-)=r\,I_0>0$. Just after, $u_L(0^+)=-R\,I_0< 0$. The coil’s voltage jumps, while $i$ is continuous. A negative $u_L$ with $i>0$ means the coil supplies energy: it plays the part of a generator.</p>
<p><strong>Equation in $u_R$ (notebook remark).</strong> With $i=\frac{u_R}{R}$ in $i+\frac{L}{R_T}\frac{di}{dt}=0$:</p>
<p>$$u_R+\frac{L}{R_T}\,\frac{du_R}{dt}=0.$$</p>
<p><strong>Finding $B$ and $\tau$ (same method as for the RC circuit).</strong> Try $u_R=B\,e^{-t/\tau}$.</p>
<ol><li><strong>Differentiate:</strong> $\frac{du_R}{dt}=-\frac{B}{\tau}e^{-t/\tau}$.</li>
<li><strong>Substitute:</strong> $Be^{-t/\tau}-\frac{L}{R_T}\frac{B}{\tau}e^{-t/\tau}=0$.</li>
<li><strong>Factor:</strong> $Be^{-t/\tau}\left(1-\frac{L}{R_T\,\tau}\right)=0$ for every $t$.</li>
<li><strong>Identify:</strong> $B\neq0$ and $e^{-t/\tau}\neq0$, so $1-\frac{L}{R_T\tau}=0$: $\tau=\frac{L}{R_T}$.</li>
<li><strong>Initial condition:</strong> the equation does not fix $B$; $u_R(0)=R\,I_0$ gives $B=\frac{RE}{R_T}$.</li></ol>
<p><strong>Physical interpretation.</strong> The larger the loop resistance, the faster the break ($\tau$ small) but the larger $|u_L(0^+)|=RI_0$. Without a diode, the “resistance” of the air between the contacts is enormous: that is where the overvoltage comes from.</p>`,
R`<p><strong>التعابير.</strong> مع $i=I_0e^{-t/\tau}$ و$I_0=\frac{E}{R_T}$:</p>
<ul><li>$u_R=R\,i=\dfrac{RE}{R_T}\,e^{-t/\tau}$ (موجب ومتناقص)؛</li>
<li>$u_L=-u_R=-\dfrac{RE}{R_T}\,e^{-t/\tau}$ (سالب!)، لأن $u_L+u_R=0$ في الحلقة.</li></ul>
<p><strong>انقطاع $u_L$.</strong> مباشرة قبل الفتح $u_L(0^-)=r\,I_0>0$. ومباشرة بعده $u_L(0^+)=-R\,I_0< 0$. توتر الوشيعة يقفز بينما $i$ متصل. $u_L$ سالب مع $i>0$ يعني أن الوشيعة تعطي الطاقة: إنها تلعب دور المولد.</p>
<p><strong>المعادلة بدلالة $u_R$ (ملاحظة الدفتر).</strong> مع $i=\frac{u_R}{R}$ في $i+\frac{L}{R_T}\frac{di}{dt}=0$:</p>
<p>$$u_R+\frac{L}{R_T}\,\frac{du_R}{dt}=0.$$</p>
<p><strong>تحديد $B$ و$\tau$ (نفس طريقة ثنائي القطب RC).</strong> نجرب $u_R=B\,e^{-t/\tau}$.</p>
<ol><li><strong>الاشتقاق:</strong> $\frac{du_R}{dt}=-\frac{B}{\tau}e^{-t/\tau}$.</li>
<li><strong>التعويض:</strong> $Be^{-t/\tau}-\frac{L}{R_T}\frac{B}{\tau}e^{-t/\tau}=0$.</li>
<li><strong>التعميل:</strong> $Be^{-t/\tau}\left(1-\frac{L}{R_T\,\tau}\right)=0$ لكل $t$.</li>
<li><strong>المطابقة:</strong> $B\neq0$ و$e^{-t/\tau}\neq0$، إذن $1-\frac{L}{R_T\tau}=0$: $\tau=\frac{L}{R_T}$.</li>
<li><strong>الشرط البدئي:</strong> المعادلة لا تحدد $B$؛ و$u_R(0)=R\,I_0$ يعطي $B=\frac{RE}{R_T}$.</li></ol>
<p><strong>تأويل فيزيائي.</strong> كلما كبرت مقاومة الحلقة كان الانقطاع أسرع ($\tau$ صغيرة) لكن $|u_L(0^+)|=RI_0$ أكبر. بدون صمام تكون «مقاومة» الهواء بين الملامسين ضخمة: هذا مصدر فرط التوتر.</p>`),
    child: L(
R`<p>Pendant la rupture, la bobine change de métier : elle n’est plus un « frein », elle devient une petite pile qui pousse le courant pour le faire durer. C’est pour cela que sa tension change de signe d’un coup.</p>
<p>Le courant, lui, ne fait jamais de saut : il descend doucement, et $u_R$ descend avec lui.</p>`,
R`<p>During the break the coil changes jobs: it is no longer a “brake”, it becomes a small battery pushing the current to keep it going. That is why its voltage suddenly changes sign.</p>
<p>The current itself never jumps: it goes down gently, and $u_R$ goes down with it.</p>`,
R`<p>أثناء الانقطاع تغير الوشيعة مهنتها: لم تعد «فرملة» بل تصبح بطارية صغيرة تدفع التيار لتطيل مدته. لهذا يتغير إشارة توترها فجأة.</p>
<p>أما التيار فلا يقفز أبدا: ينزل بهدوء، و$u_R$ ينزل معه.</p>`),
    stages: {
      understand: [
        { id: 'l12-u1', difficulty: 1, skill: L('Signe de $u_L$', 'Sign of $u_L$', 'إشارة $u_L$'),
          stem: L(R`Pendant la rupture (après l’ouverture de K), quel est le signe de $u_L$ ?`, R`During the break (after K is opened), what is the sign of $u_L$?`, R`أثناء الانقطاع (بعد فتح K)، ما إشارة $u_L$؟`),
          options: [
            ok(L(R`Négatif : $u_L=-u_R$`, R`Negative: $u_L=-u_R$`, R`سالبة: $u_L=-u_R$`)),
            no(L(R`Positif, comme pendant l’établissement`, R`Positive, as during the build-up`, R`موجبة، كما أثناء الإقامة`), L(R`Dans la boucle {bobine, $R$, diode}, $u_L+u_R=0$ avec $u_R=Ri>0$.`, R`In the loop {coil, $R$, diode}, $u_L+u_R=0$ with $u_R=Ri>0$.`, R`في الحلقة {الوشيعة، $R$، الصمام} $u_L+u_R=0$ مع $u_R=Ri>0$.`), 'sign'),
            no(L(R`Nul, car le générateur est déconnecté`, R`Zero, because the generator is disconnected`, R`منعدمة، لأن المولد مفصول`), L(R`Le courant varie encore : $L\frac{di}{dt}\neq0$.`, R`The current is still changing: $L\frac{di}{dt}\neq0$.`, R`التيار ما زال يتغير: $L\frac{di}{dt}\neq0$.`), 'role-coil'),
            no(L(R`Égal à $E$`, R`Equal to $E$`, R`يساوي $E$`), L(R`Le générateur ne fait plus partie de la boucle.`, R`The generator is no longer part of the loop.`, R`المولد لم يعد جزءا من الحلقة.`), 'additivity')
          ], answer: 0,
          explanation: L(R`$u_L+u_R=0$ et $u_R=Ri>0$, donc $u_L< 0$ : la bobine se comporte en générateur.`, R`$u_L+u_R=0$ and $u_R=Ri>0$, so $u_L< 0$: the coil acts as a generator.`, R`$u_L+u_R=0$ و$u_R=Ri>0$، إذن $u_L< 0$: الوشيعة تتصرف كمولد.`) },
        { id: 'l12-u2', difficulty: 1, skill: L('Saut de $u_L$', 'Jump of $u_L$', 'قفزة $u_L$'),
          stem: L(R`Comment évolue $u_L$ entre $t=0^-$ (K encore fermé, régime permanent) et $t=0^+$ ?`, R`How does $u_L$ change between $t=0^-$ (K still closed, steady state) and $t=0^+$?`, R`كيف يتطور $u_L$ بين $t=0^-$ (K ما زال مغلقا، نظام دائم) و$t=0^+$؟`),
          options: [
            ok(L(R`Elle saute de $rI_0$ à $-RI_0$ : $u_L$ n’est pas continue, seul $i$ l’est`, R`It jumps from $rI_0$ to $-RI_0$: $u_L$ is not continuous, only $i$ is`, R`يقفز من $rI_0$ إلى $-RI_0$: $u_L$ غير متصل، $i$ وحده متصل`)),
            no(L(R`Elle reste égale à $rI_0$, par continuité`, R`It stays equal to $rI_0$, by continuity`, R`يبقى مساويا لـ $rI_0$ بالاتصال`), L(R`La continuité concerne le courant dans la bobine, pas sa tension.`, R`Continuity applies to the current in the coil, not to its voltage.`, R`الاتصال يخص التيار في الوشيعة وليس توترها.`), 'continuity'),
            no(L(R`Elle passe de $rI_0$ à $0$`, R`It goes from $rI_0$ to $0$`, R`ينتقل من $rI_0$ إلى $0$`), L(R`À $t=0^+$, $u_L=-u_R=-RI_0\neq0$.`, R`At $t=0^+$, $u_L=-u_R=-RI_0\neq0$.`, R`عند $t=0^+$ يكون $u_L=-u_R=-RI_0\neq0$.`), 'sign'),
            no(L(R`Elle passe de $0$ à $E$`, R`It goes from $0$ to $E$`, R`ينتقل من $0$ إلى $E$`), L(R`C’est ce qui se passe à la <em>fermeture</em>, pas à l’ouverture.`, R`That is what happens on <em>closing</em>, not on opening.`, R`هذا ما يحدث عند <em>الغلق</em> وليس عند الفتح.`), 'regime')
          ], answer: 0,
          explanation: L(R`Avant : régime permanent, $u_L=rI_0$. Après : $u_L=-Ri=-RI_0$ car $i(0^+)=I_0$. Le courant est continu, la tension saute.`, R`Before: steady state, $u_L=rI_0$. After: $u_L=-Ri=-RI_0$ since $i(0^+)=I_0$. The current is continuous, the voltage jumps.`, R`قبل: نظام دائم، $u_L=rI_0$. بعد: $u_L=-Ri=-RI_0$ لأن $i(0^+)=I_0$. التيار متصل والتوتر يقفز.`) },
        { id: 'l12-u3', difficulty: 1, skill: L('Équation en $u_R$', 'Equation in $u_R$', 'المعادلة بدلالة $u_R$'),
          stem: L(R`Pendant la rupture, quelle équation vérifie $u_R$ ?`, R`During the break, which equation does $u_R$ satisfy?`, R`أثناء الانقطاع، ما المعادلة التي يحققها $u_R$؟`),
          options: [
            ok(same(R`$u_R+\dfrac{L}{R_T}\,\dfrac{du_R}{dt}=0$`)),
            no(same(R`$u_R+\dfrac{L}{R_T}\,\dfrac{du_R}{dt}=\dfrac{RE}{R_T}$`), L(R`C’est l’équation de l’établissement ; sans générateur, le second membre est nul.`, R`That is the build-up equation; without the generator, the right-hand side is zero.`, R`هذه معادلة الإقامة؛ بدون مولد يكون الطرف الثاني منعدما.`), 'diff-equation'),
            no(same(R`$u_R-\dfrac{L}{R_T}\,\dfrac{du_R}{dt}=0$`), L(R`Avec ce signe, $u_R$ croîtrait exponentiellement : impossible pour une rupture.`, R`With this sign $u_R$ would grow exponentially: impossible for a break.`, R`بهذه الإشارة سيتزايد $u_R$ أسيا: مستحيل في الانقطاع.`), 'sign'),
            no(same(R`$u_R+\dfrac{R_T}{L}\,\dfrac{du_R}{dt}=0$`), L(R`Le coefficient de la dérivée est un temps : $\frac{L}{R_T}$.`, R`The derivative’s coefficient is a time: $\frac{L}{R_T}$.`, R`معامل المشتقة زمن: $\frac{L}{R_T}$.`), 'tau-formula')
          ], answer: 0,
          explanation: L(R`$i=\frac{u_R}{R}$ dans $i+\frac{L}{R_T}\frac{di}{dt}=0$, puis multiplication par $R$ : $u_R+\frac{L}{R_T}\frac{du_R}{dt}=0$.`, R`$i=\frac{u_R}{R}$ in $i+\frac{L}{R_T}\frac{di}{dt}=0$, then multiply by $R$: $u_R+\frac{L}{R_T}\frac{du_R}{dt}=0$.`, R`$i=\frac{u_R}{R}$ في $i+\frac{L}{R_T}\frac{di}{dt}=0$ ثم الضرب في $R$: $u_R+\frac{L}{R_T}\frac{du_R}{dt}=0$.`) }
      ],
      apply: [
        { id: 'l12-a1', difficulty: 2, skill: L('Valeur de $u_L(0^+)$', 'Value of $u_L(0^+)$', 'قيمة $u_L(0^+)$'),
          stem: L(R`$E=12\,\text{V}$, $R=45\,\Omega$, $r=5\,\Omega$. Que vaut $u_L$ juste après l’ouverture ?`, R`$E=12\,\text{V}$, $R=45\,\Omega$, $r=5\,\Omega$. What is $u_L$ just after opening?`, R`$E=12\,\text{V}$ و$R=45\,\Omega$ و$r=5\,\Omega$. ما قيمة $u_L$ مباشرة بعد الفتح؟`),
          options: [
            ok(N(R`$u_L(0^+)=-10{,}8\,\text{V}$`)),
            no(N(R`$u_L(0^+)=+10{,}8\,\text{V}$`), L(R`$u_L=-u_R$ pendant la rupture : le signe est négatif.`, R`$u_L=-u_R$ during the break: the sign is negative.`, R`$u_L=-u_R$ أثناء الانقطاع: الإشارة سالبة.`), 'sign'),
            no(same(R`$u_L(0^+)=-12\,\text{V}$`), L(R`$-E$ supposerait $r=0$ ; ici $RI_0=45\times0{,}24$.`, R`$-E$ would assume $r=0$; here $RI_0=45\times0.24$.`, R`$-E$ تفترض $r=0$؛ هنا $RI_0=45\times0{,}24$.`), 'coil-model'),
            no(N(R`$u_L(0^+)=1{,}2\,\text{V}$`), L(R`$rI_0=1{,}2\,\text{V}$ est la valeur juste <em>avant</em> l’ouverture.`, R`$rI_0=1.2\,\text{V}$ is the value just <em>before</em> opening.`, R`$rI_0=1{,}2\,\text{V}$ هي القيمة مباشرة <em>قبل</em> الفتح.`), 'continuity')
          ], answer: 0,
          explanation: L(R`$I_0=\frac{12}{50}=0{,}24\,\text{A}$ et $u_L(0^+)=-R\,I_0=-45\times0{,}24=-10{,}8\,\text{V}$.`, R`$I_0=\frac{12}{50}=0.24\,\text{A}$ and $u_L(0^+)=-R\,I_0=-45\times0.24=-10.8\,\text{V}$.`, R`$I_0=\frac{12}{50}=0{,}24\,\text{A}$ و$u_L(0^+)=-R\,I_0=-45\times0{,}24=-10{,}8\,\text{V}$.`) },
        { id: 'l12-a2', difficulty: 2, skill: L('Identifier $\\tau$', 'Identifying $\\tau$', 'تحديد $\\tau$ بالمطابقة'),
          stem: L(R`En remplaçant $u_R=B\,e^{-t/\tau}$ dans $u_R+\frac{L}{R_T}\frac{du_R}{dt}=0$, on obtient $Be^{-t/\tau}\left(1-\frac{L}{R_T\tau}\right)=0$ pour tout $t$. Qu’en conclut-on ?`, R`Substituting $u_R=B\,e^{-t/\tau}$ into $u_R+\frac{L}{R_T}\frac{du_R}{dt}=0$ gives $Be^{-t/\tau}\left(1-\frac{L}{R_T\tau}\right)=0$ for every $t$. What follows?`, R`بتعويض $u_R=B\,e^{-t/\tau}$ في $u_R+\frac{L}{R_T}\frac{du_R}{dt}=0$ نحصل على $Be^{-t/\tau}\left(1-\frac{L}{R_T\tau}\right)=0$ لكل $t$. ماذا نستنتج؟`),
          options: [
            ok(L(R`$\tau=\frac{L}{R_T}$ ; $B$ se détermine ensuite par la condition initiale`, R`$\tau=\frac{L}{R_T}$; $B$ is then found from the initial condition`, R`$\tau=\frac{L}{R_T}$؛ ثم تحدد $B$ بالشرط البدئي`)),
            no(L(R`$B=0$, quel que soit $\tau$`, R`$B=0$, whatever $\tau$`, R`$B=0$ مهما كانت $\tau$`), L(R`$B=0$ donnerait $u_R=0$ tout le temps, ce qui contredit $u_R(0)=RI_0$.`, R`$B=0$ would give $u_R=0$ at all times, contradicting $u_R(0)=RI_0$.`, R`$B=0$ يعطي $u_R=0$ دائما، وهذا يناقض $u_R(0)=RI_0$.`), 'solution-form'),
            no(L(R`$\tau=\frac{R_T}{L}$`, R`$\tau=\frac{R_T}{L}$`, R`$\tau=\frac{R_T}{L}$`), L(R`$1-\frac{L}{R_T\tau}=0$ donne $\tau=\frac{L}{R_T}$.`, R`$1-\frac{L}{R_T\tau}=0$ gives $\tau=\frac{L}{R_T}$.`, R`$1-\frac{L}{R_T\tau}=0$ تعطي $\tau=\frac{L}{R_T}$.`), 'tau-formula'),
            no(L(R`$\tau=\frac{L}{R_T}$ et $B=\frac{L}{R_T}$`, R`$\tau=\frac{L}{R_T}$ and $B=\frac{L}{R_T}$`, R`$\tau=\frac{L}{R_T}$ و$B=\frac{L}{R_T}$`), L(R`L’équation ne fixe pas $B$ ; $B$ est une tension, $\frac{L}{R_T}$ un temps.`, R`The equation does not fix $B$; $B$ is a voltage, $\frac{L}{R_T}$ a time.`, R`المعادلة لا تحدد $B$؛ $B$ توتر و$\frac{L}{R_T}$ زمن.`), 'solution-form')
          ], answer: 0,
          explanation: L(R`$B\neq0$ et $e^{-t/\tau}>0$ : seul le facteur peut s’annuler, $1-\frac{L}{R_T\tau}=0$, donc $\tau=\frac{L}{R_T}$. Toute valeur de $B$ convient à l’équation : on la fixe avec $u_R(0)$.`, R`$B\neq0$ and $e^{-t/\tau}>0$: only the factor can vanish, $1-\frac{L}{R_T\tau}=0$, so $\tau=\frac{L}{R_T}$. Any value of $B$ suits the equation: it is fixed by $u_R(0)$.`, R`$B\neq0$ و$e^{-t/\tau}>0$: العامل وحده يمكن أن ينعدم، $1-\frac{L}{R_T\tau}=0$، إذن $\tau=\frac{L}{R_T}$. كل قيمة لـ $B$ تناسب المعادلة: نحددها بـ $u_R(0)$.`) }
      ],
      mastery: [
        { id: 'l12-m1', difficulty: 3, skill: L('Valeur de $B$', 'Value of $B$', 'قيمة $B$'),
          stem: L(R`Avec $E=12\,\text{V}$, $R=45\,\Omega$, $r=5\,\Omega$, que vaut $B$ dans $u_R=B\,e^{-t/\tau}$ ?`, R`With $E=12\,\text{V}$, $R=45\,\Omega$, $r=5\,\Omega$, what is $B$ in $u_R=B\,e^{-t/\tau}$?`, R`مع $E=12\,\text{V}$ و$R=45\,\Omega$ و$r=5\,\Omega$، ما قيمة $B$ في $u_R=B\,e^{-t/\tau}$؟`),
          options: [
            ok(N(R`$B=\dfrac{RE}{R_T}=10{,}8\,\text{V}$`)),
            no(same(R`$B=E=12\,\text{V}$`), L(R`Juste avant l’ouverture, $u_R=RI_0$, pas $E$ : une partie de $E$ était aux bornes de $r$.`, R`Just before opening $u_R=RI_0$, not $E$: part of $E$ was across $r$.`, R`مباشرة قبل الفتح $u_R=RI_0$ وليس $E$: جزء من $E$ كان بين مربطي $r$.`), 'coil-model'),
            no(same(R`$B=0$`), L(R`$B=u_R(0)$ et le courant vaut $I_0\neq0$ à $t=0^+$.`, R`$B=u_R(0)$ and the current is $I_0\neq0$ at $t=0^+$.`, R`$B=u_R(0)$ والتيار يساوي $I_0\neq0$ عند $t=0^+$.`), 'continuity'),
            no(N(R`$B=-10{,}8\,\text{V}$`), L(R`C’est $u_L(0^+)$ qui vaut $-10{,}8\,\text{V}$ ; $u_R=Ri$ reste positive.`, R`It is $u_L(0^+)$ that equals $-10.8\,\text{V}$; $u_R=Ri$ stays positive.`, R`$u_L(0^+)$ هو الذي يساوي $-10{,}8\,\text{V}$؛ و$u_R=Ri$ يبقى موجبا.`), 'sign')
          ], answer: 0,
          explanation: L(R`$u_R(0)=B$ et, par continuité de $i$, $u_R(0)=RI_0=\frac{RE}{R_T}=\frac{45\times12}{50}=10{,}8\,\text{V}$.`, R`$u_R(0)=B$ and, by continuity of $i$, $u_R(0)=RI_0=\frac{RE}{R_T}=\frac{45\times12}{50}=10.8\,\text{V}$.`, R`$u_R(0)=B$، وباتصال $i$: $u_R(0)=RI_0=\frac{RE}{R_T}=\frac{45\times12}{50}=10{,}8\,\text{V}$.`) },
        { id: 'l12-m2', difficulty: 3, skill: L('Résistance de la boucle et surtension', 'Loop resistance and overvoltage', 'مقاومة الحلقة وفرط التوتر'),
          stem: L(R`On augmente la résistance $R$ de la boucle de rupture, à $I_0$ fixé. Que se passe-t-il ?`, R`The resistance $R$ of the breaking loop is increased, with $I_0$ fixed. What happens?`, R`نزيد المقاومة $R$ لحلقة الانقطاع مع تثبيت $I_0$. ماذا يحدث؟`),
          options: [
            ok(L(R`$\tau$ diminue (rupture plus rapide), mais $|u_L(0^+)|=RI_0$ augmente`, R`$\tau$ decreases (faster break), but $|u_L(0^+)|=RI_0$ increases`, R`$\tau$ تنقص (انقطاع أسرع)، لكن $|u_L(0^+)|=RI_0$ يزداد`)),
            no(L(R`$\tau$ augmente et $|u_L(0^+)|$ diminue`, R`$\tau$ increases and $|u_L(0^+)|$ decreases`, R`$\tau$ تزداد و$|u_L(0^+)|$ ينقص`), L(R`$R$ est au dénominateur de $\tau$ et au numérateur de $RI_0$ : c’est l’inverse.`, R`$R$ is in the denominator of $\tau$ and the numerator of $RI_0$: it is the opposite.`, R`$R$ في مقام $\tau$ وفي بسط $RI_0$: العكس هو الصحيح.`), 'tau-formula'),
            no(L(R`Rien ne change, car $I_0$ est fixé`, R`Nothing changes, because $I_0$ is fixed`, R`لا شيء يتغير لأن $I_0$ ثابت`), L(R`$\tau=\frac{L}{R+r}$ dépend de $R$.`, R`$\tau=\frac{L}{R+r}$ depends on $R$.`, R`$\tau=\frac{L}{R+r}$ تتعلق بـ $R$.`), 'tau-formula'),
            no(L(R`$\tau$ diminue et $|u_L(0^+)|$ diminue aussi`, R`$\tau$ decreases and $|u_L(0^+)|$ decreases too`, R`$\tau$ تنقص و$|u_L(0^+)|$ ينقص أيضا`), L(R`$|u_L(0^+)|=RI_0$ croît avec $R$ : un courant qui doit chuter plus vite demande une tension plus grande.`, R`$|u_L(0^+)|=RI_0$ grows with $R$: a current that must drop faster needs a larger voltage.`, R`$|u_L(0^+)|=RI_0$ يزداد مع $R$: تيار يجب أن ينزل بسرعة أكبر يتطلب توترا أكبر.`), 'physical-meaning')
          ], answer: 0,
          explanation: L(R`$\tau=\frac{L}{R+r}$ diminue et $|u_L(0^+)|=RI_0$ augmente. À la limite, sans diode, la boucle est « ouverte » ($R\to\infty$) : la tension devient énorme, d’où l’étincelle.`, R`$\tau=\frac{L}{R+r}$ decreases and $|u_L(0^+)|=RI_0$ increases. In the limit, with no diode, the loop is “open” ($R\to\infty$): the voltage becomes enormous, hence the spark.`, R`$\tau=\frac{L}{R+r}$ تنقص و$|u_L(0^+)|=RI_0$ يزداد. في الحالة الحدية، بدون صمام، تكون الحلقة «مفتوحة» ($R\to\infty$): يصبح التوتر ضخما، ومن هنا الشرارة.`) }
      ]
    }
  };

  /* ───────── l13 · Énergie magnétique ───────── */
  S.concepts.l13 = {
    sci: L(
R`<p><strong>Expérience (VII).</strong> Un moteur est branché en parallèle sur une bobine de grande inductance. On ferme K, puis on l’ouvre : le moteur tourne un instant et fournit un travail. Cette énergie lui est fournie par la bobine.</p>
<p><strong>Conclusion.</strong> Une bobine d’inductance $L$ parcourue par un courant $i$ emmagasine une énergie magnétique</p>
<p>$$E_m=\frac12\,L\,i^2\qquad(E_m\text{ en J},\ L\text{ en H},\ i\text{ en A}).$$</p>
<p><strong>Démonstration</strong> (le titre du cours est vide). Pour la partie pure de la bobine, la puissance reçue est</p>
<p>$$p=u\,i=L\,\frac{di}{dt}\,i=\frac{d}{dt}\left(\frac12\,L\,i^2\right).$$</p>
<p>L’énergie reçue quand le courant passe de $0$ à $I$ est donc $\frac12LI^2-0=\frac12LI^2$. Le terme $ri\cdot i=ri^2$ est la puissance perdue par effet Joule dans le fil ; elle n’est pas stockée.</p>
<p><strong>Bilan.</strong></p>
<ul><li>Établissement : le générateur fournit de l’énergie ; une partie est dissipée par effet Joule dans $R_T$, une partie est stockée dans la bobine.</li>
<li>Régime permanent : $E_m=\frac12LI_P^2$ reste constante ; le générateur ne compense plus que l’effet Joule.</li>
<li>Rupture : l’énergie $\frac12LI_0^2$ est restituée et dissipée dans $R$, $r$ (et la diode), ou fournie au moteur.</li></ul>
<p><strong>Interprétation physique.</strong> Une énergie ne peut pas varier instantanément (il faudrait une puissance infinie). Comme $E_m=\frac12Li^2$, le courant dans une bobine ne peut pas sauter : c’est une autre façon de voir la continuité de $i$.</p>`,
R`<p><strong>Experiment (VII).</strong> A motor is connected in parallel with a coil of large inductance. K is closed, then opened: the motor turns for a moment and does work. That energy is supplied by the coil.</p>
<p><strong>Conclusion.</strong> A coil of inductance $L$ carrying a current $i$ stores a magnetic energy</p>
<p>$$E_m=\frac12\,L\,i^2\qquad(E_m\text{ in J},\ L\text{ in H},\ i\text{ in A}).$$</p>
<p><strong>Proof</strong> (the course heading is empty). For the pure part of the coil, the power received is</p>
<p>$$p=u\,i=L\,\frac{di}{dt}\,i=\frac{d}{dt}\left(\frac12\,L\,i^2\right).$$</p>
<p>The energy received while the current goes from $0$ to $I$ is therefore $\frac12LI^2-0=\frac12LI^2$. The term $ri\cdot i=ri^2$ is the power lost to Joule heating in the wire; it is not stored.</p>
<p><strong>Energy balance.</strong></p>
<ul><li>Build-up: the generator supplies energy; part is dissipated by Joule heating in $R_T$, part is stored in the coil.</li>
<li>Steady state: $E_m=\frac12LI_P^2$ stays constant; the generator only makes up for the Joule losses.</li>
<li>Break: the energy $\frac12LI_0^2$ is given back and dissipated in $R$, $r$ (and the diode), or supplied to the motor.</li></ul>
<p><strong>Physical interpretation.</strong> An energy cannot change instantly (that would need infinite power). Since $E_m=\frac12Li^2$, the current in a coil cannot jump: another way to see the continuity of $i$.</p>`,
R`<p><strong>تجربة (VII).</strong> نركب محركا على التوازي مع وشيعة معامل تحريضها كبير. نغلق K ثم نفتحه: يدور المحرك لحظة وينجز شغلا. هذه الطاقة تمنحها له الوشيعة.</p>
<p><strong>خلاصة.</strong> وشيعة معامل تحريضها $L$ يعبرها تيار $i$ تخزن طاقة مغناطيسية</p>
<p>$$E_m=\frac12\,L\,i^2\qquad(E_m\text{ بـ J}،\ L\text{ بـ H}،\ i\text{ بـ A}).$$</p>
<p><strong>البرهان</strong> (عنوان الدرس فارغ). بالنسبة للجزء المثالي من الوشيعة، القدرة المكتسبة هي</p>
<p>$$p=u\,i=L\,\frac{di}{dt}\,i=\frac{d}{dt}\left(\frac12\,L\,i^2\right).$$</p>
<p>فالطاقة المكتسبة عندما ينتقل التيار من $0$ إلى $I$ هي $\frac12LI^2-0=\frac12LI^2$. أما الحد $ri\cdot i=ri^2$ فهو القدرة المبددة بمفعول جول في السلك؛ ولا تخزن.</p>
<p><strong>الحصيلة.</strong></p>
<ul><li>الإقامة: المولد يعطي طاقة؛ جزء منها يتبدد بمفعول جول في $R_T$ وجزء يخزن في الوشيعة.</li>
<li>النظام الدائم: $E_m=\frac12LI_P^2$ تبقى ثابتة؛ والمولد لا يعوض إلا مفعول جول.</li>
<li>الانقطاع: الطاقة $\frac12LI_0^2$ تعاد وتتبدد في $R$ و$r$ (والصمام)، أو تعطى للمحرك.</li></ul>
<p><strong>تأويل فيزيائي.</strong> لا يمكن لطاقة أن تتغير لحظيا (يلزم ذلك قدرة لانهائية). وبما أن $E_m=\frac12Li^2$ فإن التيار في الوشيعة لا يمكن أن يقفز: طريقة أخرى لرؤية اتصال $i$.</p>`),
    child: L(
R`<p>Une bobine parcourue par un courant est comme une toupie qui tourne : elle a de l’énergie « de mouvement ». Plus le courant est fort, plus elle en a, et même beaucoup plus : doubler le courant multiplie l’énergie par quatre (à cause du carré).</p>
<p>Quand on coupe le générateur, la toupie continue de tourner un moment et peut faire tourner un petit moteur : c’est l’énergie stockée qui ressort.</p>`,
R`<p>A coil carrying a current is like a spinning top: it has “motion” energy. The stronger the current, the more it has, and much more: doubling the current multiplies the energy by four (because of the square).</p>
<p>When the generator is cut off, the top keeps spinning for a while and can turn a small motor: that is the stored energy coming out.</p>`,
R`<p>الوشيعة التي يعبرها تيار كالخذروف الذي يدور: لها طاقة «حركة». كلما كان التيار أشد كانت لها طاقة أكبر، وأكبر بكثير: مضاعفة التيار تضرب الطاقة في أربعة (بسبب المربع).</p>
<p>عندما نقطع المولد يستمر الخذروف في الدوران مدة ويمكنه أن يدير محركا صغيرا: إنها الطاقة المخزونة تخرج.</p>`),
    stages: {
      understand: [
        { id: 'l13-u1', difficulty: 1, skill: L('Expression de l’énergie', 'Energy expression', 'تعبير الطاقة'),
          stem: L(R`Quelle est l’énergie magnétique emmagasinée dans une bobine d’inductance $L$ parcourue par $i$ ?`, R`What magnetic energy is stored in a coil of inductance $L$ carrying $i$?`, R`ما الطاقة المغناطيسية المخزونة في وشيعة معامل تحريضها $L$ يعبرها $i$؟`),
          options: [
            ok(same(R`$E_m=\dfrac12\,L\,i^2$`)),
            no(same(R`$E_m=L\,i^2$`), L(R`Il manque le facteur $\frac12$, qui vient de la dérivée de $i^2$ : $\frac{d}{dt}(i^2)=2i\frac{di}{dt}$.`, R`The factor $\frac12$ is missing; it comes from the derivative of $i^2$: $\frac{d}{dt}(i^2)=2i\frac{di}{dt}$.`, R`ينقص العامل $\frac12$ الذي يأتي من مشتقة $i^2$: $\frac{d}{dt}(i^2)=2i\frac{di}{dt}$.`), 'energy-formula'),
            no(same(R`$E_m=\dfrac12\,L\,i$`), L(R`L’énergie dépend du carré du courant : $L\,i$ n’est même pas en joules.`, R`The energy depends on the square of the current: $L\,i$ is not even in joules.`, R`الطاقة تتعلق بمربع التيار: $L\,i$ ليس حتى بالجول.`), 'energy-formula'),
            no(same(R`$E_m=\dfrac12\,L^2\,i$`), L(R`C’est $i$ qui est au carré, pas $L$.`, R`It is $i$ that is squared, not $L$.`, R`$i$ هو المربع وليس $L$.`), 'energy-formula')
          ], answer: 0,
          explanation: L(R`$E_m=\frac12Li^2$, en joules, avec $L$ en henry et $i$ en ampères.`, R`$E_m=\frac12Li^2$, in joules, with $L$ in henry and $i$ in amperes.`, R`$E_m=\frac12Li^2$ بالجول، مع $L$ بالهنري و$i$ بالأمبير.`) },
        { id: 'l13-u2', difficulty: 1, skill: L('Énergie en régime permanent', 'Energy in steady state', 'الطاقة في النظام الدائم'),
          stem: L(R`En régime permanent ($\frac{di}{dt}=0$, $i=I_P$), la bobine stocke-t-elle de l’énergie ?`, R`In steady state ($\frac{di}{dt}=0$, $i=I_P$), does the coil store energy?`, R`في النظام الدائم ($\frac{di}{dt}=0$ و$i=I_P$)، هل تخزن الوشيعة طاقة؟`),
          options: [
            ok(L(R`Oui : $E_m=\frac12LI_P^2$, constante`, R`Yes: $E_m=\frac12LI_P^2$, constant`, R`نعم: $E_m=\frac12LI_P^2$ ثابتة`)),
            no(L(R`Non, car $\frac{di}{dt}=0$`, R`No, because $\frac{di}{dt}=0$`, R`لا، لأن $\frac{di}{dt}=0$`), L(R`$\frac{di}{dt}=0$ signifie que l’énergie ne <em>change</em> plus ; elle dépend de $i$, pas de $\frac{di}{dt}$.`, R`$\frac{di}{dt}=0$ means the energy no longer <em>changes</em>; it depends on $i$, not on $\frac{di}{dt}$.`, R`$\frac{di}{dt}=0$ يعني أن الطاقة لم تعد <em>تتغير</em>؛ إنها تتعلق بـ $i$ وليس بـ $\frac{di}{dt}$.`), 'derivative-relation'),
            no(L(R`Non, car la bobine se comporte comme une résistance`, R`No, because the coil behaves like a resistor`, R`لا، لأن الوشيعة تتصرف كمقاومة`), L(R`Elle se comporte comme une résistance pour la <em>tension</em>, mais garde son énergie magnétique $\frac12LI_P^2$.`, R`It behaves like a resistor for the <em>voltage</em>, but keeps its magnetic energy $\frac12LI_P^2$.`, R`إنها تتصرف كمقاومة بالنسبة <em>للتوتر</em>، لكنها تحتفظ بطاقتها المغناطيسية $\frac12LI_P^2$.`), 'role-coil'),
            no(L(R`Oui, et elle augmente sans cesse`, R`Yes, and it keeps increasing`, R`نعم، وتتزايد باستمرار`), L(R`$i$ est constant, donc $E_m$ aussi ; le générateur ne compense plus que l’effet Joule.`, R`$i$ is constant, so is $E_m$; the generator only makes up for the Joule losses.`, R`$i$ ثابت و$E_m$ كذلك؛ المولد لا يعوض إلا مفعول جول.`), 'regime')
          ], answer: 0,
          explanation: L(R`$E_m=\frac12Li^2$ dépend de la valeur de $i$. En régime permanent elle vaut $\frac12LI_P^2$ et ne varie plus.`, R`$E_m=\frac12Li^2$ depends on the value of $i$. In steady state it equals $\frac12LI_P^2$ and no longer changes.`, R`$E_m=\frac12Li^2$ تتعلق بقيمة $i$. في النظام الدائم تساوي $\frac12LI_P^2$ ولا تتغير.`) },
        { id: 'l13-u3', difficulty: 1, skill: L('Où va l’énergie à la rupture ?', 'Where does the energy go in a break?', 'أين تذهب الطاقة عند الانقطاع؟'),
          stem: L(R`Pendant la rupture (montage avec diode), que devient l’énergie stockée dans la bobine ?`, R`During the break (circuit with diode), what becomes of the energy stored in the coil?`, R`أثناء الانقطاع (تركيب بالصمام)، ماذا تصبح الطاقة المخزونة في الوشيعة؟`),
          options: [
            ok(L(R`Elle est dissipée par effet Joule dans $R$ et $r$ (et un peu dans la diode)`, R`It is dissipated by Joule heating in $R$ and $r$ (and a little in the diode)`, R`تتبدد بمفعول جول في $R$ و$r$ (وقليل منها في الصمام)`)),
            no(L(R`Elle retourne au générateur`, R`It goes back to the generator`, R`تعود إلى المولد`), L(R`Le générateur est déconnecté à l’ouverture de K.`, R`The generator is disconnected when K opens.`, R`المولد مفصول عند فتح K.`), 'physical-meaning'),
            no(L(R`Elle reste dans la bobine`, R`It stays in the coil`, R`تبقى في الوشيعة`), L(R`$i\to0$ donc $E_m=\frac12Li^2\to0$ : l’énergie quitte la bobine.`, R`$i\to0$ so $E_m=\frac12Li^2\to0$: the energy leaves the coil.`, R`$i\to0$ إذن $E_m=\frac12Li^2\to0$: الطاقة تغادر الوشيعة.`), 'energy-formula'),
            no(L(R`Elle disparaît d’un coup à $t=0$`, R`It vanishes at once at $t=0$`, R`تختفي فجأة عند $t=0$`), L(R`Une énergie ne varie pas instantanément : elle décroît comme $i^2$.`, R`An energy does not change instantly: it decays like $i^2$.`, R`الطاقة لا تتغير لحظيا: تتناقص مثل $i^2$.`), 'continuity')
          ], answer: 0,
          explanation: L(R`Le courant qui continue à circuler dans la boucle chauffe $R$, $r$ et la diode : toute l’énergie $\frac12LI_0^2$ y est dissipée.`, R`The current that keeps flowing round the loop heats $R$, $r$ and the diode: the whole energy $\frac12LI_0^2$ is dissipated there.`, R`التيار الذي يستمر في الحلقة يسخن $R$ و$r$ والصمام: تتبدد فيها كل الطاقة $\frac12LI_0^2$.`) }
      ],
      apply: [
        { id: 'l13-a1', difficulty: 2, skill: L('Calculer $E_m$', 'Computing $E_m$', 'حساب $E_m$'),
          stem: L(R`$L=0{,}5\,\text{H}$, $I=0{,}24\,\text{A}$. Que vaut l’énergie stockée ?`, R`$L=0.5\,\text{H}$, $I=0.24\,\text{A}$. What is the stored energy?`, R`$L=0{,}5\,\text{H}$ و$I=0{,}24\,\text{A}$. ما الطاقة المخزونة؟`),
          options: [
            ok(N(R`$E_m=14{,}4\,\text{mJ}$`)),
            no(N(R`$E_m=28{,}8\,\text{mJ}$`), L(R`Le facteur $\frac12$ a été oublié.`, R`The factor $\frac12$ was forgotten.`, R`نسيت العامل $\frac12$.`), 'energy-formula'),
            no(same(R`$E_m=60\,\text{mJ}$`), L(R`$\frac12\times0{,}5\times0{,}24$ oublie le carré de $I$.`, R`$\frac12\times0.5\times0.24$ forgets to square $I$.`, R`$\frac12\times0{,}5\times0{,}24$ تنسى مربع $I$.`), 'energy-formula'),
            no(N(R`$E_m=1{,}44\,\text{J}$`), L(R`$0{,}24^2=0{,}0576$ : la conversion en mJ a déraillé.`, R`$0.24^2=0.0576$: the mJ conversion went wrong.`, R`$0{,}24^2=0{,}0576$: أخطأت في التحويل إلى mJ.`), 'units')
          ], answer: 0,
          explanation: N(R`$E_m=\frac12\times0{,}5\times0{,}24^2=0{,}25\times0{,}0576=0{,}0144\,\text{J}=14{,}4\,\text{mJ}$.`) },
        { id: 'l13-a2', difficulty: 2, skill: L('Courant à partir de l’énergie', 'Current from the energy', 'التيار انطلاقا من الطاقة'),
          stem: L(R`Une bobine $L=0{,}4\,\text{H}$ stocke $E_m=20\,\text{mJ}$. Quel courant la traverse ?`, R`A coil $L=0.4\,\text{H}$ stores $E_m=20\,\text{mJ}$. What current flows through it?`, R`وشيعة $L=0{,}4\,\text{H}$ تخزن $E_m=20\,\text{mJ}$. ما التيار الذي يعبرها؟`),
          options: [
            ok(N(R`$i\approx0{,}32\,\text{A}$`)),
            no(N(R`$i=0{,}1\,\text{A}$`), L(R`$\frac{2E_m}{L}=0{,}1$ est $i^2$ ; il faut prendre la racine carrée.`, R`$\frac{2E_m}{L}=0.1$ is $i^2$; take the square root.`, R`$\frac{2E_m}{L}=0{,}1$ هو $i^2$؛ يجب أخذ الجذر المربع.`), 'energy-formula'),
            no(N(R`$i\approx0{,}22\,\text{A}$`), L(R`$\sqrt{\frac{E_m}{L}}$ oublie le facteur $2$ venu du $\frac12$.`, R`$\sqrt{\frac{E_m}{L}}$ forgets the factor $2$ from the $\frac12$.`, R`$\sqrt{\frac{E_m}{L}}$ تنسى العامل $2$ الآتي من $\frac12$.`), 'energy-formula'),
            no(N(R`$i=0{,}05\,\text{A}$`), L(R`$\frac{E_m}{L}$ n’est ni le carré ni le courant : $i=\sqrt{\frac{2E_m}{L}}$.`, R`$\frac{E_m}{L}$ is neither the square nor the current: $i=\sqrt{\frac{2E_m}{L}}$.`, R`$\frac{E_m}{L}$ ليس المربع ولا التيار: $i=\sqrt{\frac{2E_m}{L}}$.`), 'algebra')
          ], answer: 0,
          explanation: N(R`$i=\sqrt{\frac{2E_m}{L}}=\sqrt{\frac{2\times0{,}02}{0{,}4}}=\sqrt{0{,}1}\approx0{,}316\,\text{A}$.`) }
      ],
      mastery: [
        { id: 'l13-m1', difficulty: 3, skill: L('Démontrer $E_m=\\frac12Li^2$', 'Proving $E_m=\\frac12Li^2$', 'برهنة $E_m=\\frac12Li^2$'),
          stem: L(R`Quelle égalité est la clé de la démonstration de $E_m=\frac12Li^2$ ?`, R`Which equality is the key to proving $E_m=\frac12Li^2$?`, R`ما المساواة التي هي مفتاح برهنة $E_m=\frac12Li^2$؟`),
          options: [
            ok(same(R`$L\,i\,\dfrac{di}{dt}=\dfrac{d}{dt}\left(\dfrac12\,L\,i^2\right)$`)),
            no(same(R`$L\,\dfrac{di}{dt}=\dfrac{d}{dt}\left(\dfrac12\,L\,i^2\right)$`), L(R`La puissance est $u\cdot i$ : il faut multiplier $L\frac{di}{dt}$ par $i$.`, R`Power is $u\cdot i$: $L\frac{di}{dt}$ must be multiplied by $i$.`, R`القدرة هي $u\cdot i$: يجب ضرب $L\frac{di}{dt}$ في $i$.`), 'energy-formula'),
            no(same(R`$r\,i^2=\dfrac{d}{dt}\left(\dfrac12\,L\,i^2\right)$`), L(R`$ri^2$ est la puissance dissipée par effet Joule ; elle n’est pas stockée.`, R`$ri^2$ is the power dissipated by Joule heating; it is not stored.`, R`$ri^2$ هي القدرة المبددة بمفعول جول؛ ولا تخزن.`), 'physical-meaning'),
            no(same(R`$L\,i\,\dfrac{di}{dt}=\dfrac{d}{dt}\left(L\,i^2\right)$`), L(R`$\frac{d}{dt}(i^2)=2i\frac{di}{dt}$ : il faut le $\frac12$ pour compenser le $2$.`, R`$\frac{d}{dt}(i^2)=2i\frac{di}{dt}$: the $\frac12$ is needed to cancel the $2$.`, R`$\frac{d}{dt}(i^2)=2i\frac{di}{dt}$: نحتاج $\frac12$ لتعويض $2$.`), 'energy-formula')
          ], answer: 0,
          explanation: L(R`Puissance reçue par la partie pure : $p=L\frac{di}{dt}\cdot i$. Comme $\frac{d}{dt}(i^2)=2i\frac{di}{dt}$, on a $p=\frac{d}{dt}\left(\frac12Li^2\right)$ : l’énergie stockée est $\frac12Li^2$.`, R`Power received by the pure part: $p=L\frac{di}{dt}\cdot i$. Since $\frac{d}{dt}(i^2)=2i\frac{di}{dt}$, $p=\frac{d}{dt}\left(\frac12Li^2\right)$: the stored energy is $\frac12Li^2$.`, R`القدرة التي يكتسبها الجزء المثالي: $p=L\frac{di}{dt}\cdot i$. وبما أن $\frac{d}{dt}(i^2)=2i\frac{di}{dt}$ فإن $p=\frac{d}{dt}\left(\frac12Li^2\right)$: الطاقة المخزونة هي $\frac12Li^2$.`) },
        { id: 'l13-m2', difficulty: 3, skill: L('Moitié de l’énergie', 'Half the energy', 'نصف الطاقة'),
          stem: L(R`Pendant la rupture, au bout de combien de temps l’énergie de la bobine est-elle divisée par 2 ?`, R`During the break, after how long is the coil’s energy halved?`, R`أثناء الانقطاع، بعد كم من الزمن تقسم طاقة الوشيعة على 2؟`),
          options: [
            ok(N(R`$t=\dfrac{\tau}{2}\ln2\approx0{,}35\,\tau$`)),
            no(N(R`$t=\tau\ln2\approx0{,}69\,\tau$`), L(R`C’est le <em>courant</em> qui est divisé par 2 à $\tau\ln2$ ; l’énergie varie comme $i^2$, donc deux fois plus vite.`, R`It is the <em>current</em> that is halved at $\tau\ln2$; the energy goes like $i^2$, so twice as fast.`, R`<em>التيار</em> هو الذي يقسم على 2 عند $\tau\ln2$؛ الطاقة تتغير مثل $i^2$ أي أسرع بمرتين.`), 'energy-formula'),
            no(same(R`$t=\dfrac{\tau}{2}$`), L(R`Il faut résoudre $e^{-2t/\tau}=\frac12$ : un $\ln2$ apparaît.`, R`Solve $e^{-2t/\tau}=\frac12$: a $\ln2$ appears.`, R`يجب حل $e^{-2t/\tau}=\frac12$: يظهر $\ln2$.`), 'exp-log'),
            no(N(R`$t=2\tau\ln2\approx1{,}39\,\tau$`), L(R`Le carré accélère la décroissance : on divise par 2, on ne multiplie pas.`, R`The square speeds up the decay: divide by 2, do not multiply.`, R`المربع يسرع التناقص: نقسم على 2 ولا نضرب.`), 'exp-log')
          ], answer: 0,
          explanation: N(R`$E_m=\frac12LI_0^2e^{-2t/\tau}$. $e^{-2t/\tau}=\frac12\iff t=\frac\tau2\ln2\approx0{,}35\,\tau$.`) }
      ]
    }
  };

  /* ───────── l14 · Déterminer L, r et R à partir des courbes ───────── */
  S.concepts.l14 = {
    sci: L(
R`<p><strong>Fiche méthode (exercices 2, 3 et 4 du cours).</strong></p>
<ol><li><strong>Identifier les courbes.</strong> $u_R=Ri$ est l’image du courant : elle part de $0$ et croît. $u_L$ part de $E$ et décroît. Une courbe constante égale à $E$ est la tension du générateur.</li>
<li><strong>Régime permanent.</strong> On lit les valeurs finales :
<ul><li>$I_P=\frac{u_{R,\infty}}{R}$ (ou lue directement) ;</li>
<li>$R_T=\frac{E}{I_P}$, puis $r=R_T-R$, ou $r=\frac{u_{L,\infty}}{I_P}$.</li></ul></li>
<li><strong>Constante de temps.</strong> Méthode des $63\,\%$ sur $u_R$ ou $i$ ; tangente à l’origine ; pour $u_L$, le point $u_{L,\infty}+0{,}37\,(E-u_{L,\infty})$.</li>
<li><strong>Inductance.</strong> $L=\tau\,R_T$.</li>
<li><strong>Contrôles.</strong> Unités SI ; $r>0$ ; $u_R+u_L=E$ à chaque instant ; régime transitoire d’environ $5\tau$.</li></ol>
<p><strong>Pourquoi relever $u_R$ (exercice 3, question 1) ?</strong> L’oscilloscope ne mesure que des tensions. Comme $u_R=Ri$ avec $R$ connue, $u_R$ donne $i(t)$ à un facteur près.</p>
<p><strong>Valeurs des exercices.</strong></p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>Exercice</th><th>Données</th><th>Résultats</th></tr></thead><tbody>
<tr><td>2</td><td>$E=6\,\text{V}$, $u_{R,\infty}=5{,}4\,\text{V}$, $I_P=60\,\text{mA}$, $\tau=1{,}0\,\text{ms}$</td><td>$R=90\,\Omega$, $r=10\,\Omega$, $L=0{,}1\,\text{H}$</td></tr>
<tr><td>3</td><td>$E=4\,\text{V}$, $R'=10\,\Omega$, $L=11\,\text{mH}$, $I_P\approx0{,}30\,\text{A}$</td><td>$R_T\approx13{,}3\,\Omega$, $r\approx3{,}3\,\Omega$, $\tau\approx0{,}83\,\text{ms}$</td></tr>
<tr><td>4</td><td>$E=6\,\text{V}$, $r=10\,\Omega$, $R=200\,\Omega$, $\tau\approx2\,\text{ms}$</td><td>$I_P\approx28{,}6\,\text{mA}$, $L\approx0{,}42\,\text{H}$</td></tr></tbody></table></div>
<p><strong>Erreurs fréquentes :</strong> prendre $R_T=\frac{E}{I_P}$ pour $r$ ; lire $\tau$ à $63\,\%$ de $E$ au lieu de $63\,\%$ de la valeur finale ; oublier de convertir les mA et les ms.</p>`,
R`<p><strong>Method sheet (exercises 2, 3 and 4 of the course).</strong></p>
<ol><li><strong>Identify the curves.</strong> $u_R=Ri$ is the image of the current: it starts at $0$ and rises. $u_L$ starts at $E$ and falls. A constant curve equal to $E$ is the generator’s voltage.</li>
<li><strong>Steady state.</strong> Read the final values:
<ul><li>$I_P=\frac{u_{R,\infty}}{R}$ (or read directly);</li>
<li>$R_T=\frac{E}{I_P}$, then $r=R_T-R$, or $r=\frac{u_{L,\infty}}{I_P}$.</li></ul></li>
<li><strong>Time constant.</strong> The $63\,\%$ method on $u_R$ or $i$; the tangent at the origin; for $u_L$, the point $u_{L,\infty}+0.37\,(E-u_{L,\infty})$.</li>
<li><strong>Inductance.</strong> $L=\tau\,R_T$.</li>
<li><strong>Checks.</strong> SI units; $r>0$; $u_R+u_L=E$ at every instant; transient of about $5\tau$.</li></ol>
<p><strong>Why record $u_R$ (exercise 3, question 1)?</strong> The oscilloscope only measures voltages. Since $u_R=Ri$ with $R$ known, $u_R$ gives $i(t)$ up to a factor.</p>
<p><strong>Values of the exercises.</strong></p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>Exercise</th><th>Data</th><th>Results</th></tr></thead><tbody>
<tr><td>2</td><td>$E=6\,\text{V}$, $u_{R,\infty}=5.4\,\text{V}$, $I_P=60\,\text{mA}$, $\tau=1.0\,\text{ms}$</td><td>$R=90\,\Omega$, $r=10\,\Omega$, $L=0.1\,\text{H}$</td></tr>
<tr><td>3</td><td>$E=4\,\text{V}$, $R'=10\,\Omega$, $L=11\,\text{mH}$, $I_P\approx0.30\,\text{A}$</td><td>$R_T\approx13.3\,\Omega$, $r\approx3.3\,\Omega$, $\tau\approx0.83\,\text{ms}$</td></tr>
<tr><td>4</td><td>$E=6\,\text{V}$, $r=10\,\Omega$, $R=200\,\Omega$, $\tau\approx2\,\text{ms}$</td><td>$I_P\approx28.6\,\text{mA}$, $L\approx0.42\,\text{H}$</td></tr></tbody></table></div>
<p><strong>Common mistakes:</strong> taking $R_T=\frac{E}{I_P}$ for $r$; reading $\tau$ at $63\,\%$ of $E$ instead of $63\,\%$ of the final value; forgetting to convert mA and ms.</p>`,
R`<p><strong>بطاقة منهجية (التمارين 2 و3 و4 من الدرس).</strong></p>
<ol><li><strong>التعرف على المنحنيات.</strong> $u_R=Ri$ صورة للتيار: ينطلق من $0$ ويتزايد. $u_L$ ينطلق من $E$ ويتناقص. المنحنى الثابت المساوي لـ $E$ هو توتر المولد.</li>
<li><strong>النظام الدائم.</strong> نقرأ القيم النهائية:
<ul><li>$I_P=\frac{u_{R,\infty}}{R}$ (أو تقرأ مباشرة)؛</li>
<li>$R_T=\frac{E}{I_P}$ ثم $r=R_T-R$، أو $r=\frac{u_{L,\infty}}{I_P}$.</li></ul></li>
<li><strong>ثابتة الزمن.</strong> طريقة $63\,\%$ على $u_R$ أو $i$؛ المماس عند الأصل؛ وبالنسبة لـ $u_L$ النقطة $u_{L,\infty}+0{,}37\,(E-u_{L,\infty})$.</li>
<li><strong>معامل التحريض.</strong> $L=\tau\,R_T$.</li>
<li><strong>مراقبات.</strong> الوحدات العالمية؛ $r>0$؛ $u_R+u_L=E$ في كل لحظة؛ نظام انتقالي مدته حوالي $5\tau$.</li></ol>
<p><strong>لماذا نسجل $u_R$ (التمرين 3، السؤال 1)؟</strong> راسم التذبذب لا يقيس إلا التوترات. وبما أن $u_R=Ri$ و$R$ معروفة فإن $u_R$ يعطي $i(t)$ إلى عامل.</p>
<p><strong>قيم التمارين.</strong></p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>التمرين</th><th>المعطيات</th><th>النتائج</th></tr></thead><tbody>
<tr><td>2</td><td>$E=6\,\text{V}$ و$u_{R,\infty}=5{,}4\,\text{V}$ و$I_P=60\,\text{mA}$ و$\tau=1{,}0\,\text{ms}$</td><td>$R=90\,\Omega$ و$r=10\,\Omega$ و$L=0{,}1\,\text{H}$</td></tr>
<tr><td>3</td><td>$E=4\,\text{V}$ و$R'=10\,\Omega$ و$L=11\,\text{mH}$ و$I_P\approx0{,}30\,\text{A}$</td><td>$R_T\approx13{,}3\,\Omega$ و$r\approx3{,}3\,\Omega$ و$\tau\approx0{,}83\,\text{ms}$</td></tr>
<tr><td>4</td><td>$E=6\,\text{V}$ و$r=10\,\Omega$ و$R=200\,\Omega$ و$\tau\approx2\,\text{ms}$</td><td>$I_P\approx28{,}6\,\text{mA}$ و$L\approx0{,}42\,\text{H}$</td></tr></tbody></table></div>
<p><strong>أخطاء شائعة:</strong> أخذ $R_T=\frac{E}{I_P}$ على أنها $r$؛ قراءة $\tau$ عند $63\,\%$ من $E$ بدل $63\,\%$ من القيمة النهائية؛ نسيان تحويل mA وms.</p>`),
    child: L(
R`<p>Un exercice d’examen sur le dipôle RL, c’est souvent une enquête : on te montre des courbes, et tu dois retrouver les « suspects » $L$, $r$ et $R$.</p>
<p>Les indices sont toujours les mêmes : la fin de la courbe (le régime permanent) donne les résistances ; la vitesse à laquelle la courbe y arrive donne $\tau$ ; et $\tau$ multiplié par la résistance totale donne $L$.</p>`,
R`<p>An exam exercise on the RL circuit is often a detective story: you are shown curves and must track down the “suspects” $L$, $r$ and $R$.</p>
<p>The clues are always the same: the end of the curve (steady state) gives the resistances; how fast the curve gets there gives $\tau$; and $\tau$ times the total resistance gives $L$.</p>`,
R`<p>تمرين الامتحان حول ثنائي القطب RL غالبا ما يكون تحقيقا: نريك منحنيات وعليك أن تجد «المشتبه بهم» $L$ و$r$ و$R$.</p>
<p>الأدلة هي نفسها دائما: نهاية المنحنى (النظام الدائم) تعطي المقاومات؛ وسرعة وصول المنحنى إليها تعطي $\tau$؛ و$\tau$ مضروبة في المقاومة الكلية تعطي $L$.</p>`),
    stages: {
      understand: [
        { id: 'l14-u1', difficulty: 1, skill: L('Pourquoi relever $u_R$', 'Why record $u_R$', 'لماذا نسجل $u_R$'),
          stem: L(R`Exercice 3 : quel est l’intérêt de relever la tension $u_{R'}$ aux bornes du conducteur ohmique ?`, R`Exercise 3: what is the point of recording the voltage $u_{R'}$ across the resistor?`, R`التمرين 3: ما الفائدة من تسجيل التوتر $u_{R'}$ بين مربطي الموصل الأومي؟`),
          options: [
            ok(L(R`$u_{R'}=R'i$ est proportionnelle à $i$ : elle donne l’évolution du courant`, R`$u_{R'}=R'i$ is proportional to $i$: it shows how the current changes`, R`$u_{R'}=R'i$ يتناسب مع $i$: يعطي تطور التيار`)),
            no(L(R`Elle donne directement $L$`, R`It gives $L$ directly`, R`يعطي $L$ مباشرة`), L(R`$L$ s’obtient ensuite à partir de $\tau$ et $R_T$ ; $u_{R'}$ ne donne d’abord que $i(t)$.`, R`$L$ comes later from $\tau$ and $R_T$; $u_{R'}$ first gives only $i(t)$.`, R`$L$ يحصل عليه لاحقا من $\tau$ و$R_T$؛ $u_{R'}$ لا يعطي أولا إلا $i(t)$.`), 'physical-meaning'),
            no(L(R`Elle est égale à $E$ à chaque instant`, R`It equals $E$ at every instant`, R`يساوي $E$ في كل لحظة`), L(R`$u_{R'}+u_L=E$ : $u_{R'}$ seule n’est égale à $E$ que si $u_L=0$.`, R`$u_{R'}+u_L=E$: $u_{R'}$ alone equals $E$ only if $u_L=0$.`, R`$u_{R'}+u_L=E$: $u_{R'}$ وحده لا يساوي $E$ إلا إذا كان $u_L=0$.`), 'additivity'),
            no(L(R`Elle est égale à la tension de la bobine`, R`It equals the coil’s voltage`, R`يساوي توتر الوشيعة`), L(R`Les deux tensions sont complémentaires ($u_{R'}+u_L=E$), pas égales.`, R`The two voltages are complementary ($u_{R'}+u_L=E$), not equal.`, R`التوتران متكاملان ($u_{R'}+u_L=E$) وليسا متساويين.`), 'additivity')
          ], answer: 0,
          explanation: L(R`Un oscilloscope ou une interface mesure des tensions ; $u_{R'}=R'i$ permet de calculer $i=\frac{u_{R'}}{R'}$ à chaque instant.`, R`An oscilloscope or interface measures voltages; $u_{R'}=R'i$ lets you compute $i=\frac{u_{R'}}{R'}$ at every instant.`, R`راسم التذبذب أو الوسيط يقيس التوترات؛ و$u_{R'}=R'i$ يسمح بحساب $i=\frac{u_{R'}}{R'}$ في كل لحظة.`) },
        { id: 'l14-u2', difficulty: 1, skill: L('Trouver $R$ (exercice 2)', 'Finding $R$ (exercise 2)', 'إيجاد $R$ (التمرين 2)'),
          stem: L(R`Exercice 2 : $u_R$ se stabilise à $5{,}4\,\text{V}$ et l’ampèremètre indique $I_P=60\,\text{mA}$. Que vaut $R$ ?`, R`Exercise 2: $u_R$ levels off at $5.4\,\text{V}$ and the ammeter reads $I_P=60\,\text{mA}$. What is $R$?`, R`التمرين 2: يستقر $u_R$ عند $5{,}4\,\text{V}$ ويشير الأمبيرمتر إلى $I_P=60\,\text{mA}$. ما قيمة $R$؟`),
          options: [
            ok(same(R`$R=90\,\Omega$`)),
            no(same(R`$R=100\,\Omega$`), L(R`$\frac{E}{I_P}=100\,\Omega$ est la résistance totale $R+r$.`, R`$\frac{E}{I_P}=100\,\Omega$ is the total resistance $R+r$.`, R`$\frac{E}{I_P}=100\,\Omega$ هي المقاومة الكلية $R+r$.`), 'coil-model'),
            no(same(R`$R=10\,\Omega$`), L(R`$10\,\Omega$ est $r$, la résistance de la bobine.`, R`$10\,\Omega$ is $r$, the coil’s resistance.`, R`$10\,\Omega$ هي $r$، مقاومة الوشيعة.`), 'coil-model'),
            no(N(R`$R=0{,}09\,\Omega$`), L(R`$60\,\text{mA}=0{,}06\,\text{A}$ : convertir avant de diviser.`, R`$60\,\text{mA}=0.06\,\text{A}$: convert before dividing.`, R`$60\,\text{mA}=0{,}06\,\text{A}$: يجب التحويل قبل القسمة.`), 'units')
          ], answer: 0,
          explanation: L(R`Loi d’Ohm en régime permanent : $R=\frac{u_{R,\infty}}{I_P}=\frac{5{,}4}{0{,}06}=90\,\Omega$.`, R`Ohm’s law in steady state: $R=\frac{u_{R,\infty}}{I_P}=\frac{5.4}{0.06}=90\,\Omega$.`, R`قانون أوم في النظام الدائم: $R=\frac{u_{R,\infty}}{I_P}=\frac{5{,}4}{0{,}06}=90\,\Omega$.`) },
        { id: 'l14-u3', difficulty: 1, skill: L('Trouver $r$ (exercice 2)', 'Finding $r$ (exercise 2)', 'إيجاد $r$ (التمرين 2)'),
          stem: L(R`Toujours dans l’exercice 2 ($E=6\,\text{V}$, $I_P=60\,\text{mA}$, $R=90\,\Omega$), que vaut $r$ ?`, R`Still in exercise 2 ($E=6\,\text{V}$, $I_P=60\,\text{mA}$, $R=90\,\Omega$), what is $r$?`, R`دائما في التمرين 2 ($E=6\,\text{V}$ و$I_P=60\,\text{mA}$ و$R=90\,\Omega$)، ما قيمة $r$؟`),
          options: [
            ok(same(R`$r=10\,\Omega$`)),
            no(same(R`$r=100\,\Omega$`), L(R`$\frac{E}{I_P}=100\,\Omega$ est $R_T$ ; il faut retirer $R$.`, R`$\frac{E}{I_P}=100\,\Omega$ is $R_T$; subtract $R$.`, R`$\frac{E}{I_P}=100\,\Omega$ هي $R_T$؛ يجب طرح $R$.`), 'coil-model'),
            no(N(R`$r=0{,}6\,\Omega$`), L(R`$0{,}6\,\text{V}$ est la tension $rI_P$ ; $r=\frac{0{,}6}{0{,}06}$.`, R`$0.6\,\text{V}$ is the voltage $rI_P$; $r=\frac{0.6}{0.06}$.`, R`$0{,}6\,\text{V}$ هو التوتر $rI_P$؛ و$r=\frac{0{,}6}{0{,}06}$.`), 'algebra'),
            no(same(R`$r=0$`), L(R`$u_R$ ne monte qu’à $5{,}4\,\text{V}$ et non $6\,\text{V}$ : les $0{,}6\,\text{V}$ manquants sont dans la bobine.`, R`$u_R$ only reaches $5.4\,\text{V}$, not $6\,\text{V}$: the missing $0.6\,\text{V}$ is across the coil.`, R`$u_R$ لا يصل إلا إلى $5{,}4\,\text{V}$ وليس $6\,\text{V}$: الـ $0{,}6\,\text{V}$ الناقصة في الوشيعة.`), 'regime')
          ], answer: 0,
          explanation: L(R`$R_T=\frac{E}{I_P}=\frac{6}{0{,}06}=100\,\Omega$, donc $r=R_T-R=10\,\Omega$ (ou $r=\frac{6-5{,}4}{0{,}06}$).`, R`$R_T=\frac{E}{I_P}=\frac{6}{0.06}=100\,\Omega$, so $r=R_T-R=10\,\Omega$ (or $r=\frac{6-5.4}{0.06}$).`, R`$R_T=\frac{E}{I_P}=\frac{6}{0{,}06}=100\,\Omega$، إذن $r=R_T-R=10\,\Omega$ (أو $r=\frac{6-5{,}4}{0{,}06}$).`) }
      ],
      apply: [
        { id: 'l14-a1', difficulty: 2, skill: L('Exercice 3 : résistance de la bobine', 'Exercise 3: coil resistance', 'التمرين 3: مقاومة الوشيعة'),
          stem: L(R`Exercice 3 : $E=4{,}0\,\text{V}$, $R'=10\,\Omega$, et la courbe $i(t)$ se stabilise à $I_P\approx0{,}30\,\text{A}$. Que vaut $r$ ?`, R`Exercise 3: $E=4.0\,\text{V}$, $R'=10\,\Omega$, and the curve $i(t)$ levels off at $I_P\approx0.30\,\text{A}$. What is $r$?`, R`التمرين 3: $E=4{,}0\,\text{V}$ و$R'=10\,\Omega$، والمنحنى $i(t)$ يستقر عند $I_P\approx0{,}30\,\text{A}$. ما قيمة $r$؟`),
          options: [
            ok(N(R`$r\approx3{,}3\,\Omega$`)),
            no(N(R`$r\approx13{,}3\,\Omega$`), L(R`$\frac{E}{I_P}\approx13{,}3\,\Omega$ est $R'+r$.`, R`$\frac{E}{I_P}\approx13.3\,\Omega$ is $R'+r$.`, R`$\frac{E}{I_P}\approx13{,}3\,\Omega$ هي $R'+r$.`), 'coil-model'),
            no(same(R`$r=0$`), L(R`Si $r=0$, on aurait $I_P=\frac{4}{10}=0{,}4\,\text{A}$, pas $0{,}30\,\text{A}$.`, R`If $r=0$, $I_P=\frac{4}{10}=0.4\,\text{A}$, not $0.30\,\text{A}$.`, R`لو كان $r=0$ لكان $I_P=\frac{4}{10}=0{,}4\,\text{A}$ وليس $0{,}30\,\text{A}$.`), 'regime'),
            no(N(R`$r=1{,}2\,\Omega$`), L(R`$E\times I_P=1{,}2$ n’est pas une résistance.`, R`$E\times I_P=1.2$ is not a resistance.`, R`$E\times I_P=1{,}2$ ليس مقاومة.`), 'algebra')
          ], answer: 0,
          explanation: L(R`En régime permanent, l’équation devient $(R'+r)\,I_P=E$, d’où $r=\frac{E}{I_P}-R'=\frac{4}{0{,}30}-10\approx3{,}3\,\Omega$. Contrôle : $\tau=\frac{L}{R_T}=\frac{0{,}011}{13{,}3}\approx0{,}83\,\text{ms}$, compatible avec la courbe.`, R`In steady state the equation becomes $(R'+r)\,I_P=E$, hence $r=\frac{E}{I_P}-R'=\frac{4}{0.30}-10\approx3.3\,\Omega$. Check: $\tau=\frac{L}{R_T}=\frac{0.011}{13.3}\approx0.83\,\text{ms}$, consistent with the curve.`, R`في النظام الدائم تصبح المعادلة $(R'+r)\,I_P=E$، ومنه $r=\frac{E}{I_P}-R'=\frac{4}{0{,}30}-10\approx3{,}3\,\Omega$. مراقبة: $\tau=\frac{L}{R_T}=\frac{0{,}011}{13{,}3}\approx0{,}83\,\text{ms}$، وهذا يوافق المنحنى.`) },
        { id: 'l14-a2', difficulty: 2, skill: L('Exercice 2 : l’inductance', 'Exercise 2: the inductance', 'التمرين 2: معامل التحريض'),
          stem: L(R`Exercice 2 : on mesure $\tau=1{,}0\,\text{ms}$ et on a trouvé $R_T=100\,\Omega$. Que vaut $L$ ?`, R`Exercise 2: $\tau=1.0\,\text{ms}$ is measured and $R_T=100\,\Omega$ was found. What is $L$?`, R`التمرين 2: نقيس $\tau=1{,}0\,\text{ms}$ ووجدنا $R_T=100\,\Omega$. ما قيمة $L$؟`),
          options: [
            ok(N(R`$L=0{,}1\,\text{H}$`)),
            no(N(R`$L=0{,}09\,\text{H}$`), L(R`$\tau\times R$ oublie $r$ : $L=\tau\,R_T$.`, R`$\tau\times R$ forgets $r$: $L=\tau\,R_T$.`, R`$\tau\times R$ تنسى $r$: $L=\tau\,R_T$.`), 'coil-model'),
            no(same(R`$L=10^{-5}\,\text{H}$`), L(R`$\frac{\tau}{R_T}$ : il faut multiplier, $\tau=\frac{L}{R_T}$.`, R`$\frac{\tau}{R_T}$: multiply instead, $\tau=\frac{L}{R_T}$.`, R`$\frac{\tau}{R_T}$: يجب الضرب، $\tau=\frac{L}{R_T}$.`), 'tau-formula'),
            no(same(R`$L=100\,\text{H}$`), L(R`$1{,}0\,\text{ms}=10^{-3}\,\text{s}$ : les millisecondes n’ont pas été converties.`, R`$1.0\,\text{ms}=10^{-3}\,\text{s}$: the milliseconds were not converted.`, R`$1{,}0\,\text{ms}=10^{-3}\,\text{s}$: لم تحول الميلي ثواني.`), 'units')
          ], answer: 0,
          explanation: N(R`$L=\tau\,R_T=10^{-3}\times100=0{,}1\,\text{H}$.`) }
      ],
      mastery: [
        { id: 'l14-m1', difficulty: 3, skill: L('Lire $\\tau$ sur $u_L$ (exercice 4)', 'Reading $\\tau$ on $u_L$ (exercise 4)', 'قراءة $\\tau$ على $u_L$ (التمرين 4)'),
          stem: L(R`Exercice 4 : $u_{AB}=u_L$ part de $6\,\text{V}$ et tend vers $0{,}29\,\text{V}$. Quelle valeur de $u_{AB}$ faut-il chercher sur la courbe pour lire $\tau$ ?`, R`Exercise 4: $u_{AB}=u_L$ starts at $6\,\text{V}$ and tends to $0.29\,\text{V}$. Which value of $u_{AB}$ should you look for on the curve to read $\tau$?`, R`التمرين 4: $u_{AB}=u_L$ ينطلق من $6\,\text{V}$ ويؤول إلى $0{,}29\,\text{V}$. ما قيمة $u_{AB}$ التي يجب البحث عنها على المنحنى لقراءة $\tau$؟`),
          options: [
            ok(N(R`$u_{AB}\approx2{,}4\,\text{V}$`)),
            no(N(R`$u_{AB}\approx2{,}2\,\text{V}$`), L(R`$0{,}37\times6$ suppose que $u_L$ tend vers $0$ ; il faut $0{,}29+0{,}37\times(6-0{,}29)$.`, R`$0.37\times6$ assumes $u_L$ tends to $0$; use $0.29+0.37\times(6-0.29)$.`, R`$0{,}37\times6$ تفترض أن $u_L$ يؤول إلى $0$؛ يجب $0{,}29+0{,}37\times(6-0{,}29)$.`), 'coil-model'),
            no(N(R`$u_{AB}\approx3{,}8\,\text{V}$`), L(R`$0{,}63\times6$ concerne une courbe croissante ; $u_L$ décroît.`, R`$0.63\times6$ applies to a rising curve; $u_L$ falls.`, R`$0{,}63\times6$ يخص منحنى تزايديا؛ و$u_L$ يتناقص.`), 'tau-reading'),
            no(N(R`$u_{AB}\approx0{,}29\,\text{V}$`), L(R`$0{,}29\,\text{V}$ est la valeur finale, atteinte vers $5\tau$.`, R`$0.29\,\text{V}$ is the final value, reached around $5\tau$.`, R`$0{,}29\,\text{V}$ هي القيمة النهائية، تبلغ حوالي $5\tau$.`), 'regime')
          ], answer: 0,
          explanation: L(R`$u_L(\tau)=u_{L,\infty}+(E-u_{L,\infty})e^{-1}=0{,}29+5{,}71\times0{,}368\approx2{,}39\,\text{V}$ : on lit $t\approx2\,\text{ms}$ sur la courbe 2. Sur la courbe 1, $0{,}63\times5{,}71\approx3{,}6\,\text{V}$ donne le même instant.`, R`$u_L(\tau)=u_{L,\infty}+(E-u_{L,\infty})e^{-1}=0.29+5.71\times0.368\approx2.39\,\text{V}$: read $t\approx2\,\text{ms}$ on curve 2. On curve 1, $0.63\times5.71\approx3.6\,\text{V}$ gives the same instant.`, R`$u_L(\tau)=u_{L,\infty}+(E-u_{L,\infty})e^{-1}=0{,}29+5{,}71\times0{,}368\approx2{,}39\,\text{V}$: نقرأ $t\approx2\,\text{ms}$ على المنحنى 2. وعلى المنحنى 1 تعطي $0{,}63\times5{,}71\approx3{,}6\,\text{V}$ نفس اللحظة.`) },
        { id: 'l14-m2', difficulty: 3, skill: L('Exercice 4 : calculer $L$', 'Exercise 4: computing $L$', 'التمرين 4: حساب $L$'),
          stem: L(R`Exercice 4 : $\tau\approx2\,\text{ms}$, $r=10\,\Omega$, $R=200\,\Omega$. Que vaut $L$ ?`, R`Exercise 4: $\tau\approx2\,\text{ms}$, $r=10\,\Omega$, $R=200\,\Omega$. What is $L$?`, R`التمرين 4: $\tau\approx2\,\text{ms}$ و$r=10\,\Omega$ و$R=200\,\Omega$. ما قيمة $L$؟`),
          options: [
            ok(N(R`$L\approx0{,}42\,\text{H}$`)),
            no(N(R`$L=0{,}40\,\text{H}$`), L(R`$\tau\times R$ oublie $r$ : $R_T=210\,\Omega$.`, R`$\tau\times R$ forgets $r$: $R_T=210\,\Omega$.`, R`$\tau\times R$ تنسى $r$: $R_T=210\,\Omega$.`), 'coil-model'),
            no(N(R`$L=0{,}02\,\text{H}$`), L(R`$\tau\times r$ ne garde que la résistance de la bobine.`, R`$\tau\times r$ keeps only the coil’s resistance.`, R`$\tau\times r$ لا تأخذ إلا مقاومة الوشيعة.`), 'coil-model'),
            no(same(R`$L\approx10^{5}\,\text{H}$`), L(R`$\frac{R_T}{\tau}$ est le contraire : $L=\tau R_T$.`, R`$\frac{R_T}{\tau}$ is the opposite: $L=\tau R_T$.`, R`$\frac{R_T}{\tau}$ هو العكس: $L=\tau R_T$.`), 'tau-formula')
          ], answer: 0,
          explanation: L(R`$L=\tau\,(R+r)=2\times10^{-3}\times210=0{,}42\,\text{H}$. Homogénéité : $\Omega\cdot\text{s}=\text{H}$ ✓.`, R`$L=\tau\,(R+r)=2\times10^{-3}\times210=0.42\,\text{H}$. Units: $\Omega\cdot\text{s}=\text{H}$ ✓.`, R`$L=\tau\,(R+r)=2\times10^{-3}\times210=0{,}42\,\text{H}$. التجانس: $\Omega\cdot\text{s}=\text{H}$ ✓.`) }
      ]
    }
  };
})(window.SUITES);
