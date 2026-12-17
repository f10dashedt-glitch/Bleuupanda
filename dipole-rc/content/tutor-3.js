/* Le dipôle RC · "Je ne comprends pas" tutor help, part 3: r9–r12 (solution, time constant, current, discharge).
   Uses S.tutorAdd from tutor-1.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const N = (s) => L(s, s.replace(/\{,\}/g, '.'), s);
  const add = S.tutorAdd;
  const M = {
    sol: L(R`Méthode : la forme $Ae^{-t/\tau}+B$ est imposée par l’équation (une fonction dont la dérivée lui est proportionnelle) ; $B$ est la valeur finale (régime permanent), $A$ se fixe avec la condition initiale. Toujours contrôler $t=0$ et $t\to\infty$.`, R`Method: the form $Ae^{-t/\tau}+B$ is forced by the equation (a function whose derivative is proportional to itself); $B$ is the final value (steady state), $A$ is set by the initial condition. Always check $t=0$ and $t\to\infty$.`, R`طريقة: الشكل $Ae^{-t/\tau}+B$ تفرضه المعادلة (دالة مشتقتها تتناسب معها)؛ $B$ هي القيمة النهائية (النظام الدائم)، و$A$ يحددها الشرط البدئي. نتحقق دائما من $t=0$ و$t\to\infty$.`),
    tau: L(R`Repères : à l’instant $\tau$, la charge a fait $63\,\%$ du chemin ($1-e^{-1}$), la décharge en a gardé $37\,\%$ ($e^{-1}$) ; la tangente à l’origine atteint la valeur finale à l’instant $\tau$ ; au bout de $5\tau$ le régime permanent est atteint. $\tau=RC$ ne dépend pas de $E$.`, R`Markers: at time $\tau$, a charge has covered $63\,\%$ of the way ($1-e^{-1}$), a discharge has kept $37\,\%$ ($e^{-1}$); the tangent at the origin reaches the final value at time $\tau$; after $5\tau$ steady state is reached. $\tau=RC$ does not depend on $E$.`, R`معالم: عند اللحظة $\tau$ يكون الشحن قد قطع $63\,\%$ من الطريق ($1-e^{-1}$) ويكون التفريغ قد احتفظ بـ $37\,\%$ ($e^{-1}$)؛ المماس عند الأصل يبلغ القيمة النهائية عند اللحظة $\tau$؛ وبعد $5\tau$ يتحقق النظام الدائم. $\tau=RC$ لا تتعلق بـ $E$.`),
    exp: L(R`Résoudre $e^{-x}=k$ ($0< k< 1$) : $x=\ln\frac1k$. Un temps négatif signale une fraction inversée ; une proportionnalité simple signale qu’on a oublié l’exponentielle.`, R`Solving $e^{-x}=k$ ($0< k< 1$): $x=\ln\frac1k$. A negative time signals an inverted fraction; a simple proportion signals a forgotten exponential.`, R`حل $e^{-x}=k$ ($0< k< 1$): $x=\ln\frac1k$. الزمن السالب يدل على كسر مقلوب، والتناسب البسيط يدل على نسيان الدالة الأسية.`),
    cur: L(R`Lois : $i=C\frac{du_c}{dt}$ pour le condensateur, $u_R=Ri$ pour la résistance. $u_c$ est continue, $i$ peut sauter ; le signe de $i$ indique le sens réel du courant par rapport à l’orientation choisie.`, R`Laws: $i=C\frac{du_c}{dt}$ for the capacitor, $u_R=Ri$ for the resistor. $u_c$ is continuous, $i$ can jump; the sign of $i$ gives the real direction relative to the chosen orientation.`, R`قوانين: $i=C\frac{du_c}{dt}$ للمكثف و$u_R=Ri$ للمقاومة. $u_c$ متصل و$i$ يمكن أن تقفز؛ وإشارة $i$ تبين المنحى الحقيقي للتيار بالنسبة للتوجيه المختار.`)
  };

  /* ───── r9 ───── */
  add('r9-u2',
    [L(R`Remplace $u_c=Ae^{-\lambda t}+B$ dans l’équation : calcule d’abord $\frac{du_c}{dt}$.`, R`Substitute $u_c=Ae^{-\lambda t}+B$ into the equation: first compute $\frac{du_c}{dt}$.`, R`عوض $u_c=Ae^{-\lambda t}+B$ في المعادلة: احسب أولا $\frac{du_c}{dt}$.`),
     L(R`L’égalité doit être vraie pour <em>tout</em> $t$ : le terme en $e^{-\lambda t}$ doit disparaître.`, R`The equality must hold for <em>every</em> $t$: the $e^{-\lambda t}$ term must vanish.`, R`يجب أن يتحقق التساوي لـ<em>كل</em> $t$: يجب أن يختفي الحد الذي يحتوي $e^{-\lambda t}$.`)],
    [[L('regrouper', 'group terms', 'التجميع'), L(R`On obtient $Ae^{-\lambda t}(1-\lambda\tau)+B=E$.`, R`We get $Ae^{-\lambda t}(1-\lambda\tau)+B=E$.`, R`نحصل على $Ae^{-\lambda t}(1-\lambda\tau)+B=E$.`),
      L(R`Quelle condition annule le terme variable ?`, R`Which condition cancels the varying term?`, R`أي شرط يلغي الحد المتغير؟`), L(R`$1-\lambda\tau=0$.`, R`$1-\lambda\tau=0$.`, R`$1-\lambda\tau=0$.`)],
     [L('unité', 'unit', 'الوحدة'), L(R`$\lambda t$ est sans unité, donc $\lambda$ est en $\text{s}^{-1}$ : c’est l’inverse d’une durée.`, R`$\lambda t$ has no unit, so $\lambda$ is in $\text{s}^{-1}$: the reciprocal of a duration.`, R`$\lambda t$ بدون وحدة، إذن $\lambda$ بالوحدة $\text{s}^{-1}$: مقلوب مدة.`)]],
    M.sol);
  add('r9-u3',
    [L(R`L’équation différentielle fixe $\lambda$ et $B$, mais laisse $A$ libre.`, R`The differential equation fixes $\lambda$ and $B$, but leaves $A$ free.`, R`المعادلة التفاضلية تحدد $\lambda$ و$B$، لكنها تترك $A$ حرة.`),
     L(R`Quelle information sur le condensateur connais-tu à l’instant où l’on ferme l’interrupteur ?`, R`What do you know about the capacitor at the moment the switch is closed?`, R`ماذا تعرف عن المكثف لحظة غلق قاطع التيار؟`)],
    [[L('ce que donne l’infini', 'what infinity gives', 'ما تعطيه اللانهاية'), L(R`Quand $t\to\infty$, $Ae^{-t/\tau}\to0$ quel que soit $A$ : la limite ne renseigne que sur $B$.`, R`As $t\to\infty$, $Ae^{-t/\tau}\to0$ whatever $A$: the limit only tells us about $B$.`, R`عندما $t\to\infty$ فإن $Ae^{-t/\tau}\to0$ كيفما كانت $A$: النهاية لا تخبر إلا عن $B$.`)],
     [L('ce que donne $t=0$', 'what $t=0$ gives', 'ما تعطيه $t=0$'), L(R`À $t=0$, $e^0=1$, donc $u_c(0)=A+B$. Le condensateur est déchargé au départ.`, R`At $t=0$, $e^0=1$, so $u_c(0)=A+B$. The capacitor starts uncharged.`, R`عند $t=0$ لدينا $e^0=1$، إذن $u_c(0)=A+B$. والمكثف غير مشحون في البداية.`),
      L(R`Que vaut alors $A$ ?`, R`What is $A$ then?`, R`ما قيمة $A$ إذن؟`), L(R`$A=-B=-E$.`, R`$A=-B=-E$.`, R`$A=-B=-E$.`)]],
    M.sol);
  add('r9-a1',
    [L(R`Développe $A(1-e^{-\alpha t})=A-Ae^{-\alpha t}$ et compare avec $E-Ee^{-t/\tau}$.`, R`Expand $A(1-e^{-\alpha t})=A-Ae^{-\alpha t}$ and compare with $E-Ee^{-t/\tau}$.`, R`انشر $A(1-e^{-\alpha t})=A-Ae^{-\alpha t}$ وقارن مع $E-Ee^{-t/\tau}$.`),
     L(R`Quelle valeur prend $u_C$ quand $t\to\infty$ ?`, R`What value does $u_C$ take as $t\to\infty$?`, R`ما القيمة التي يأخذها $u_C$ عندما $t\to\infty$؟`)],
    [[L('identifier $A$', 'identify $A$', 'تحديد $A$'), L(R`$u_C\to A$ à l’infini, et la tension finale est celle du générateur.`, R`$u_C\to A$ at infinity, and the final voltage is the generator’s.`, R`$u_C\to A$ في اللانهاية، والتوتر النهائي هو توتر المولد.`)],
     [L('identifier $\alpha$', 'identify $\alpha$', 'تحديد $\alpha$'), L(R`Les exposants doivent coïncider : $\alpha t=\frac t\tau$.`, R`The exponents must match: $\alpha t=\frac t\tau$.`, R`يجب أن يتطابق الأسان: $\alpha t=\frac t\tau$.`),
      L(R`Quelle est l’unité de $\alpha$ ?`, R`What is the unit of $\alpha$?`, R`ما وحدة $\alpha$؟`), L(R`$\text{s}^{-1}$.`, R`$\text{s}^{-1}$.`, R`$\text{s}^{-1}$.`)]],
    M.sol);
  add('r9-a2',
    [L(R`Calcule d’abord le rapport $\frac t\tau$.`, R`First compute the ratio $\frac t\tau$.`, R`احسب أولا النسبة $\frac t\tau$.`),
     L(R`Pendant la charge, $u_c=E(1-e^{-t/\tau})$.`, R`While charging, $u_c=E(1-e^{-t/\tau})$.`, R`أثناء الشحن $u_c=E(1-e^{-t/\tau})$.`)],
    [[L('rapport sans unité', 'unitless ratio', 'نسبة بدون وحدة'), L(R`$\frac{20\,\text{ms}}{10\,\text{ms}}$ : les unités se simplifient.`, R`$\frac{20\,\text{ms}}{10\,\text{ms}}$: the units cancel.`, R`$\frac{20\,\text{ms}}{10\,\text{ms}}$: تختزل الوحدات.`),
      L(R`Combien vaut $e^{-2}$ ?`, R`What is $e^{-2}$?`, R`كم تساوي $e^{-2}$؟`), N(R`Environ $0{,}135$.`)],
     [L('calculer et contrôler', 'compute and check', 'الحساب والمراقبة'), L(R`Multiplie $5$ par $(1-e^{-2})$. Contrôle : à $2\tau$, on doit être entre $0{,}63E$ et $E$.`, R`Multiply $5$ by $(1-e^{-2})$. Check: at $2\tau$, you must be between $0.63E$ and $E$.`, R`اضرب $5$ في $(1-e^{-2})$. تحقق: عند $2\tau$ يجب أن نكون بين $0{,}63E$ و$E$.`)]],
    M.tau);
  add('r9-m1',
    [L(R`Dérive $E-Ee^{-t/\tau}$ terme à terme ; $E$ est une constante.`, R`Differentiate $E-Ee^{-t/\tau}$ term by term; $E$ is a constant.`, R`اشتق $E-Ee^{-t/\tau}$ حدا حدا؛ $E$ ثابتة.`),
     L(R`$(e^{-t/\tau})'=-\frac1\tau e^{-t/\tau}$ : attention aux deux signes moins.`, R`$(e^{-t/\tau})'=-\frac1\tau e^{-t/\tau}$: watch the two minus signs.`, R`$(e^{-t/\tau})'=-\frac1\tau e^{-t/\tau}$: انتبه للإشارتين السالبتين.`)],
    [[L('dériver', 'differentiate', 'الاشتقاق'), L(R`$\frac{du_c}{dt}=-E\times\left(-\frac1\tau\right)e^{-t/\tau}$.`, R`$\frac{du_c}{dt}=-E\times\left(-\frac1\tau\right)e^{-t/\tau}$.`, R`$\frac{du_c}{dt}=-E\times\left(-\frac1\tau\right)e^{-t/\tau}$.`),
      L(R`Quel est le signe de $\frac{du_c}{dt}$ ?`, R`What is the sign of $\frac{du_c}{dt}$?`, R`ما إشارة $\frac{du_c}{dt}$؟`), L(R`Positif : $u_c$ croît.`, R`Positive: $u_c$ rises.`, R`موجبة: $u_c$ يتزايد.`)],
     [L('multiplier par $\\tau$', 'multiply by $\\tau$', 'الضرب في $\\tau$'), L(R`Le facteur $\frac1\tau$ se simplifie. Ajoute ensuite $u_c$ pour vérifier qu’on retrouve bien $E$.`, R`The factor $\frac1\tau$ cancels. Then add $u_c$ to check that you get $E$ back.`, R`يختزل العامل $\frac1\tau$. ثم أضف $u_c$ للتحقق من أننا نجد $E$.`)]],
    M.sol);
  add('r9-m2',
    [L(R`Écris l’équation $E(1-e^{-t/\tau})=0{,}99\,E$ et simplifie par $E$.`, R`Write $E(1-e^{-t/\tau})=0.99\,E$ and divide by $E$.`, R`اكتب $E(1-e^{-t/\tau})=0{,}99\,E$ واختزل $E$.`),
     L(R`Isole l’exponentielle, puis prends le logarithme.`, R`Isolate the exponential, then take the logarithm.`, R`اعزل الدالة الأسية ثم خذ اللوغاريتم.`)],
    [[L('isoler', 'isolate', 'العزل'), L(R`$e^{-t/\tau}=1-0{,}99$.`, R`$e^{-t/\tau}=1-0.99$.`, R`$e^{-t/\tau}=1-0{,}99$.`),
      L(R`Que vaut le second membre ?`, R`What is the right-hand side?`, R`ما قيمة الطرف الثاني؟`), N(R`$0{,}01=\frac1{100}$.`)],
     [L('logarithme', 'logarithm', 'اللوغاريتم'), L(R`$-\frac t\tau=\ln\frac1{100}=-\ln100$. Calcule $\ln100\approx4{,}6$ et interprète : c’est pourquoi on retient « environ $5\tau$ ».`, R`$-\frac t\tau=\ln\frac1{100}=-\ln100$. Compute $\ln100\approx4.6$ and interpret: that is why we remember “about $5\tau$”.`, R`$-\frac t\tau=\ln\frac1{100}=-\ln100$. احسب $\ln100\approx4{,}6$ وأول: لهذا نحفظ «حوالي $5\tau$».`)]],
    M.exp);

  /* ───── r10 ───── */
  add('r10-u2',
    [L(R`Écris l’équation de la tangente à l’origine : elle passe par $(0;0)$ avec la pente $\frac{du_c}{dt}(0)$.`, R`Write the tangent at the origin: it goes through $(0;0)$ with slope $\frac{du_c}{dt}(0)$.`, R`اكتب معادلة المماس عند الأصل: يمر من $(0;0)$ بالميل $\frac{du_c}{dt}(0)$.`),
     L(R`Calcule $\frac{du_c}{dt}(0)$ à partir de $u_c=E(1-e^{-t/\tau})$.`, R`Compute $\frac{du_c}{dt}(0)$ from $u_c=E(1-e^{-t/\tau})$.`, R`احسب $\frac{du_c}{dt}(0)$ انطلاقا من $u_c=E(1-e^{-t/\tau})$.`)],
    [[L('la pente initiale', 'the initial slope', 'الميل البدئي'), L(R`$\frac{du_c}{dt}=\frac E\tau e^{-t/\tau}$, donc à l’origine la pente vaut $\frac E\tau$.`, R`$\frac{du_c}{dt}=\frac E\tau e^{-t/\tau}$, so at the origin the slope is $\frac E\tau$.`, R`$\frac{du_c}{dt}=\frac E\tau e^{-t/\tau}$، إذن الميل عند الأصل هو $\frac E\tau$.`),
      L(R`Quelle est l’équation de la tangente ?`, R`What is the tangent’s equation?`, R`ما معادلة المماس؟`), L(R`$u=\frac E\tau\,t$.`, R`$u=\frac E\tau\,t$.`, R`$u=\frac E\tau\,t$.`)],
     [L('intersection', 'intersection', 'التقاطع'), L(R`Résous $\frac E\tau\,t=E$. Sens : si le condensateur gardait sa vitesse initiale, il serait chargé au bout de cette durée.`, R`Solve $\frac E\tau\,t=E$. Meaning: if the capacitor kept its initial rate, it would be charged after this time.`, R`حل $\frac E\tau\,t=E$. المعنى: لو حافظ المكثف على سرعته البدئية لشحن بعد هذه المدة.`)]],
    M.tau);
  add('r10-u3',
    [L(R`Calcule $1-e^{-n}$ pour $n=1,2,3,5$.`, R`Compute $1-e^{-n}$ for $n=1,2,3,5$.`, R`احسب $1-e^{-n}$ من أجل $n=1,2,3,5$.`),
     L(R`À partir de quel multiple de $\tau$ l’écart à $E$ devient-il inférieur à $1\,\%$ ?`, R`From which multiple of $\tau$ is the gap to $E$ below $1\,\%$?`, R`ابتداء من أي مضاعف لـ $\tau$ يصبح الفرق مع $E$ أقل من $1\,\%$؟`)],
    [[L('quelques valeurs', 'a few values', 'بعض القيم'), L(R`$63\,\%$, $86\,\%$, $95\,\%$, $98\,\%$, $99{,}3\,\%$ pour $1$, $2$, $3$, $4$, $5$ constantes de temps.`, R`$63\,\%$, $86\,\%$, $95\,\%$, $98\,\%$, $99.3\,\%$ for $1$, $2$, $3$, $4$, $5$ time constants.`, R`$63\,\%$ و$86\,\%$ و$95\,\%$ و$98\,\%$ و$99{,}3\,\%$ من أجل $1$ و$2$ و$3$ و$4$ و$5$ ثوابت زمن.`)],
     [L('mathématiques et physique', 'maths and physics', 'الرياضيات والفيزياء'), L(R`Mathématiquement, $E$ n’est jamais atteinte ; physiquement, un écart inférieur à $1\,\%$ n’est plus mesurable.`, R`Mathematically $E$ is never reached; physically a gap below $1\,\%$ can no longer be measured.`, R`رياضيا لا تبلغ $E$ أبدا؛ فيزيائيا لا يمكن قياس فرق أقل من $1\,\%$.`),
      L(R`Que vaut $e^{-5}$ environ ?`, R`Roughly what is $e^{-5}$?`, R`كم تساوي $e^{-5}$ تقريبا؟`), N(R`$0{,}007$.`)]],
    M.tau);
  add('r10-a1',
    [L(R`$3{,}15\,\text{V}$ : quelle fraction de $E=5\,\text{V}$ est-ce ?`, R`$3.15\,\text{V}$: what fraction of $E=5\,\text{V}$ is that?`, R`$3{,}15\,\text{V}$: أي جزء من $E=5\,\text{V}$ هذا؟`),
     L(R`Une fois $\tau$ lue, utilise $\tau=RC$.`, R`Once $\tau$ is read, use $\tau=RC$.`, R`بعد قراءة $\tau$ استعمل $\tau=RC$.`)],
    [[L('reconnaître le repère', 'recognise the marker', 'التعرف على المعلم'), L(R`$\frac{3{,}15}{5}=0{,}63$ : c’est le repère de l’instant $\tau$.`, R`$\frac{3.15}{5}=0.63$: that is the marker for time $\tau$.`, R`$\frac{3{,}15}{5}=0{,}63$: إنه معلم اللحظة $\tau$.`),
      L(R`Que vaut $\tau$ en secondes ?`, R`What is $\tau$ in seconds?`, R`ما قيمة $\tau$ بالثانية؟`), L(R`$10^{-2}\,\text{s}$.`, R`$10^{-2}\,\text{s}$.`, R`$10^{-2}\,\text{s}$.`)],
     [L('isoler $C$', 'solve for $C$', 'استخراج $C$'), L(R`$C=\frac\tau R$ avec $R=10^4\,\Omega$ ; exprime le résultat avec un préfixe adapté.`, R`$C=\frac\tau R$ with $R=10^4\,\Omega$; express the result with a suitable prefix.`, R`$C=\frac\tau R$ مع $R=10^4\,\Omega$؛ عبر عن النتيجة ببادئة مناسبة.`)]],
    M.tau);
  add('r10-a2',
    [L(R`Les deux dipôles ont la même $R$ : $C_k=\frac{\tau_k}{R}$.`, R`Both dipoles have the same $R$: $C_k=\frac{\tau_k}{R}$.`, R`لثنائيي القطب نفس $R$: $C_k=\frac{\tau_k}{R}$.`),
     L(R`Utilise la constante de temps du <em>deuxième</em> condensateur.`, R`Use the time constant of the <em>second</em> capacitor.`, R`استعمل ثابتة زمن المكثف <em>الثاني</em>.`)],
    [[L('poser le calcul', 'set up the calculation', 'وضع الحساب'), L(R`$C_2=\frac{1{,}3}{2200}$ en farads.`, R`$C_2=\frac{1.3}{2200}$ in farads.`, R`$C_2=\frac{1{,}3}{2200}$ بالفاراد.`),
      L(R`Quel ordre de grandeur ?`, R`What order of magnitude?`, R`ما رتبة القدر؟`), L(R`$10^{-4}\,\text{F}$.`, R`$10^{-4}\,\text{F}$.`, R`$10^{-4}\,\text{F}$.`)],
     [L('interpréter', 'interpret', 'التأويل'), L(R`$\tau_2>\tau_1$ avec la même $R$ : le condensateur le plus lent a la plus grande capacité.`, R`$\tau_2>\tau_1$ with the same $R$: the slower capacitor has the larger capacitance.`, R`$\tau_2>\tau_1$ بنفس $R$: المكثف الأبطأ له السعة الأكبر.`)]],
    M.tau);
  add('r10-m1',
    [L(R`Qu’est-ce qui mesure la rapidité de la charge ?`, R`What measures how fast the charge goes?`, R`ما الذي يقيس سرعة الشحن؟`),
     L(R`Si $C$ augmente avec $R$ fixée, que fait $\tau$ ?`, R`If $C$ increases with $R$ fixed, what does $\tau$ do?`, R`إذا تزايدت $C$ مع تثبيت $R$، ماذا تفعل $\tau$؟`)],
    [[L('le critère', 'the criterion', 'المعيار'), L(R`La durée de charge vaut environ $5\tau$ : plus $\tau$ est grande, plus c’est long.`, R`The charging time is about $5\tau$: the larger $\tau$, the longer.`, R`مدة الشحن حوالي $5\tau$: كلما كبرت $\tau$ طالت المدة.`)],
     [L('image physique', 'physical picture', 'صورة فيزيائية'), L(R`Un grand condensateur doit recevoir plus de charge ($q=CE$) à travers la même résistance, qui limite le débit : il lui faut plus de temps.`, R`A large capacitor must receive more charge ($q=CE$) through the same resistor, which limits the flow: it needs more time.`, R`مكثف كبير يجب أن يتلقى شحنة أكبر ($q=CE$) عبر نفس المقاومة التي تحد الصبيب: يحتاج وقتا أطول.`),
      L(R`La tension $E$ change-t-elle $\tau$ ?`, R`Does the voltage $E$ change $\tau$?`, R`هل يغير التوتر $E$ قيمة $\tau$؟`), L(R`Non.`, R`No.`, R`لا.`)]],
    M.tau);
  add('r10-m2',
    [L(R`À l’instant $\tau$, quelle fraction de $E$ a atteint la tension de charge ?`, R`At time $\tau$, what fraction of $E$ has the charging voltage reached?`, R`عند اللحظة $\tau$، أي جزء من $E$ بلغه توتر الشحن؟`),
     L(R`Ne confonds pas avec la décharge, où il reste $37\,\%$.`, R`Do not confuse it with the discharge, where $37\,\%$ remains.`, R`لا تخلط مع التفريغ حيث يبقى $37\,\%$.`)],
    [[L('le facteur', 'the factor', 'المعامل'), L(R`$1-e^{-1}\approx0{,}63$.`, R`$1-e^{-1}\approx0.63$.`, R`$1-e^{-1}\approx0{,}63$.`)],
     [L('appliquer', 'apply', 'التطبيق'), L(R`Multiplie $0{,}63$ par $12$, puis cherche cette ordonnée sur la courbe et lis l’abscisse.`, R`Multiply $0.63$ by $12$, then find this value on the curve and read the time.`, R`اضرب $0{,}63$ في $12$ ثم ابحث عن هذا الأرتوب على المنحنى واقرأ الأفصول.`),
      L(R`Combien fait $0{,}63\times12$ ?`, R`What is $0.63\times12$?`, R`كم يساوي $0{,}63\times12$؟`), N(R`$7{,}56$.`)]],
    M.tau);

  /* ───── r11 ───── */
  add('r11-u2',
    [L(R`Remplace $t$ par $\tau$ dans $i=I_0e^{-t/\tau}$.`, R`Replace $t$ by $\tau$ in $i=I_0e^{-t/\tau}$.`, R`عوض $t$ بـ $\tau$ في $i=I_0e^{-t/\tau}$.`),
     L(R`Le courant <em>décroît</em> : il garde une fraction de $I_0$, il ne la gagne pas.`, R`The current <em>decreases</em>: it keeps a fraction of $I_0$, it does not gain it.`, R`التيار <em>يتناقص</em>: يحتفظ بجزء من $I_0$ ولا يكتسبه.`)],
    [[L('calculer', 'compute', 'الحساب'), L(R`$e^{-1}\approx0{,}37$.`, R`$e^{-1}\approx0.37$.`, R`$e^{-1}\approx0{,}37$.`),
      L(R`Et $1-e^{-1}$, à quoi correspond-il ?`, R`And what does $1-e^{-1}$ correspond to?`, R`وماذا يوافق $1-e^{-1}$؟`), L(R`À la tension de charge, $63\,\%$ de $E$.`, R`To the charging voltage, $63\,\%$ of $E$.`, R`لتوتر الشحن، $63\,\%$ من $E$.`)],
     [L('cohérence', 'consistency', 'الانسجام'), L(R`$u_R=Ri$ et $u_c$ se complètent : quand $u_c$ a fait $63\,\%$, il reste $37\,\%$ pour $u_R$, donc pour $i$.`, R`$u_R=Ri$ and $u_c$ complement each other: when $u_c$ is at $63\,\%$, $37\,\%$ is left for $u_R$, hence for $i$.`, R`$u_R=Ri$ و$u_c$ يتكاملان: عندما يبلغ $u_c$ نسبة $63\,\%$ يبقى $37\,\%$ لـ $u_R$ أي لـ $i$.`)]],
    M.cur);
  add('r11-u3',
    [L(R`Écris $i=\frac{u_R}{R}=\frac{E-u_c}{R}$.`, R`Write $i=\frac{u_R}{R}=\frac{E-u_c}{R}$.`, R`اكتب $i=\frac{u_R}{R}=\frac{E-u_c}{R}$.`),
     L(R`Quand $u_c$ est-elle la plus petite pendant la charge ?`, R`When is $u_c$ smallest during the charge?`, R`متى يكون $u_c$ أصغر ما يمكن أثناء الشحن؟`)],
    [[L('lire la formule', 'read the formula', 'قراءة العلاقة'), L(R`$i$ est grand quand $E-u_c$ est grand, c’est-à-dire quand le condensateur est encore vide.`, R`$i$ is large when $E-u_c$ is large, that is while the capacitor is still empty.`, R`تكون $i$ كبيرة عندما يكون $E-u_c$ كبيرا، أي عندما يكون المكثف ما زال فارغا.`),
      L(R`Que vaut $i$ à la fin ?`, R`What is $i$ at the end?`, R`ما قيمة $i$ في النهاية؟`), L(R`Zéro (régime permanent).`, R`Zero (steady state).`, R`صفر (النظام الدائم).`)],
     [L('le saut', 'the jump', 'القفزة'), L(R`Avant la fermeture, $i=0$ ; immédiatement après, $i$ prend sa valeur la plus grande, puis décroît exponentiellement.`, R`Before closing, $i=0$; immediately after, $i$ takes its largest value, then decays exponentially.`, R`قبل الغلق $i=0$؛ وفورا بعده تأخذ $i$ أكبر قيمة لها ثم تتناقص أسيا.`)]],
    M.cur);
  add('r11-a1',
    [L(R`À $t=0$, le condensateur est vide : toute la tension $E$ est aux bornes de $R$.`, R`At $t=0$ the capacitor is empty: all of $E$ is across $R$.`, R`عند $t=0$ يكون المكثف فارغا: كل التوتر $E$ بين مربطي $R$.`),
     L(R`Convertis $4\,\text{k}\Omega$ en ohms.`, R`Convert $4\,\text{k}\Omega$ to ohms.`, R`حول $4\,\text{k}\Omega$ إلى الأوم.`)],
    [[L('loi d’Ohm', 'Ohm’s law', 'قانون أوم'), L(R`$I_0=\frac ER$.`, R`$I_0=\frac ER$.`, R`$I_0=\frac ER$.`),
      L(R`Que vaut $\frac{12}{4000}$ ?`, R`What is $\frac{12}{4000}$?`, R`ما قيمة $\frac{12}{4000}$؟`), L(R`$3\times10^{-3}$.`, R`$3\times10^{-3}$.`, R`$3\times10^{-3}$.`)],
     [L('unité', 'unit', 'الوحدة'), L(R`Le résultat est en ampères ; choisis le préfixe adapté.`, R`The result is in amperes; pick the suitable prefix.`, R`النتيجة بالأمبير؛ اختر البادئة المناسبة.`)]],
    M.cur);
  add('r11-a2',
    [L(R`$u_R=R\,i$ : multiplie l’expression du courant par $R$.`, R`$u_R=R\,i$: multiply the current’s expression by $R$.`, R`$u_R=R\,i$: اضرب تعبير التيار في $R$.`),
     L(R`Tu peux aussi utiliser $u_R=E-u_c$.`, R`You can also use $u_R=E-u_c$.`, R`يمكنك أيضا استعمال $u_R=E-u_c$.`)],
    [[L('par la loi d’Ohm', 'via Ohm’s law', 'بقانون أوم'), L(R`$R\times\frac ER$ : les $R$ se simplifient.`, R`$R\times\frac ER$: the $R$’s cancel.`, R`$R\times\frac ER$: تختزل $R$.`)],
     [L('vérifier par la maille', 'check with the loop', 'التحقق بالحلقة'), L(R`$E-E(1-e^{-t/\tau})$ : développe et simplifie.`, R`$E-E(1-e^{-t/\tau})$: expand and simplify.`, R`$E-E(1-e^{-t/\tau})$: انشر وبسط.`),
      L(R`Que vaut $u_R(0)$ ?`, R`What is $u_R(0)$?`, R`ما قيمة $u_R(0)$؟`), L(R`$E$.`, R`$E$.`, R`$E$.`)]],
    M.cur);
  add('r11-m1',
    [L(R`Calcule $\tau=RC$ et $I_0=\frac ER$ séparément.`, R`Compute $\tau=RC$ and $I_0=\frac ER$ separately.`, R`احسب $\tau=RC$ و$I_0=\frac ER$ كلا على حدة.`),
     L(R`Exprime l’instant $0{,}2\,\text{s}$ en nombre de constantes de temps.`, R`Express the time $0.2\,\text{s}$ as a number of time constants.`, R`عبر عن اللحظة $0{,}2\,\text{s}$ بعدد ثوابت الزمن.`)],
    [[L('les deux constantes', 'the two constants', 'الثابتتان'), L(R`$\tau=10^3\times10^{-4}$ et $I_0=\frac{10}{10^3}$.`, R`$\tau=10^3\times10^{-4}$ and $I_0=\frac{10}{10^3}$.`, R`$\tau=10^3\times10^{-4}$ و$I_0=\frac{10}{10^3}$.`),
      L(R`Que vaut $\frac t\tau$ ?`, R`What is $\frac t\tau$?`, R`ما قيمة $\frac t\tau$؟`), L(R`$2$.`, R`$2$.`, R`$2$.`)],
     [L('appliquer', 'apply', 'التطبيق'), L(R`Le courant décroît : $i=I_0e^{-2}$, avec $e^{-2}\approx0{,}135$.`, R`The current decays: $i=I_0e^{-2}$, with $e^{-2}\approx0.135$.`, R`التيار يتناقص: $i=I_0e^{-2}$ مع $e^{-2}\approx0{,}135$.`)]],
    M.cur);
  add('r11-m2',
    [L(R`Remplace $\tau$ par son expression en fonction de $R$ et $C$.`, R`Replace $\tau$ with its expression in terms of $R$ and $C$.`, R`عوض $\tau$ بتعبيرها بدلالة $R$ و$C$.`),
     L(R`Que reste-t-il de $\frac C\tau$ ?`, R`What is left of $\frac C\tau$?`, R`ماذا يبقى من $\frac C\tau$؟`)],
    [[L('simplifier', 'simplify', 'التبسيط'), L(R`$\frac{C}{RC}$ : le $C$ se simplifie.`, R`$\frac{C}{RC}$: the $C$ cancels.`, R`$\frac{C}{RC}$: تختزل $C$.`),
      L(R`Le résultat a-t-il l’unité d’un courant ?`, R`Does the result have the unit of a current?`, R`هل للنتيجة وحدة تيار؟`), L(R`Oui : volts par ohm.`, R`Yes: volts per ohm.`, R`نعم: فولط لكل أوم.`)],
     [L('sens physique', 'physical meaning', 'المعنى الفيزيائي'), L(R`$\frac ER$ est le courant qu’on aurait sans condensateur : c’est bien le courant initial, quand le condensateur vide ne s’oppose encore à rien.`, R`$\frac ER$ is the current you would have with no capacitor: exactly the initial current, when the empty capacitor opposes nothing yet.`, R`$\frac ER$ هو التيار الذي نحصل عليه دون مكثف: إنه بالضبط التيار البدئي، عندما لا يعارض المكثف الفارغ أي شيء بعد.`)]],
    M.cur);

  /* ───── r12 ───── */
  add('r12-u2',
    [L(R`Pendant la décharge, l’équation est $u_c+\tau\frac{du_c}{dt}=0$ : quelle est la valeur finale ?`, R`During the discharge the equation is $u_c+\tau\frac{du_c}{dt}=0$: what is the final value?`, R`أثناء التفريغ المعادلة هي $u_c+\tau\frac{du_c}{dt}=0$: ما القيمة النهائية؟`),
     L(R`Quelle est la tension du condensateur au début de la décharge ?`, R`What is the capacitor voltage at the start of the discharge?`, R`ما توتر المكثف في بداية التفريغ؟`)],
    [[L('valeur finale', 'final value', 'القيمة النهائية'), L(R`Second membre nul $\Rightarrow$ $B=0$ : le condensateur se vide complètement.`, R`Zero right-hand side $\Rightarrow$ $B=0$: the capacitor empties completely.`, R`طرف ثان منعدم $\Leftarrow$ $B=0$: المكثف يفرغ كليا.`)],
     [L('condition initiale', 'initial condition', 'الشرط البدئي'), L(R`$u_c(0)=A+B=A$ ; le condensateur était chargé sous $E$.`, R`$u_c(0)=A+B=A$; the capacitor was charged at $E$.`, R`$u_c(0)=A+B=A$؛ المكثف كان مشحونا تحت $E$.`),
      L(R`La tension peut-elle devenir négative ?`, R`Can the voltage become negative?`, R`هل يمكن أن يصبح التوتر سالبا؟`), L(R`Non : elle décroît vers $0$.`, R`No: it decays towards $0$.`, R`لا: يتناقص نحو $0$.`)]],
    M.sol);
  add('r12-u3',
    [L(R`L’orientation est la même que pour la charge : $i=\frac{dq}{dt}$.`, R`The orientation is the same as for charging: $i=\frac{dq}{dt}$.`, R`التوجيه هو نفسه المعتمد في الشحن: $i=\frac{dq}{dt}$.`),
     L(R`Pendant la décharge, $q$ augmente-t-elle ou diminue-t-elle ?`, R`During the discharge, does $q$ increase or decrease?`, R`أثناء التفريغ، هل تتزايد $q$ أم تتناقص؟`)],
    [[L('sens de variation', 'direction of change', 'منحى التغير'), L(R`Le condensateur perd sa charge : $q$ est décroissante.`, R`The capacitor loses its charge: $q$ is decreasing.`, R`المكثف يفقد شحنته: $q$ تناقصية.`),
      L(R`Quel est alors le signe de la dérivée ?`, R`What is the sign of the derivative then?`, R`ما إشارة المشتقة آنذاك؟`), L(R`Négatif.`, R`Negative.`, R`سالبة.`)],
     [L('ne pas confondre', 'do not confuse', 'عدم الخلط'), L(R`$u_c$ reste positive ; c’est sa <em>pente</em> qui est négative. Le sens réel du courant s’inverse par rapport à la charge.`, R`$u_c$ stays positive; it is its <em>slope</em> that is negative. The real current direction reverses compared with the charge.`, R`$u_c$ يبقى موجبا؛ <em>ميله</em> هو السالب. ينعكس المنحى الحقيقي للتيار مقارنة بالشحن.`)]],
    M.cur);
  add('r12-a1',
    [L(R`Décharge : $u_c=Ee^{-t/\tau}$.`, R`Discharge: $u_c=Ee^{-t/\tau}$.`, R`التفريغ: $u_c=Ee^{-t/\tau}$.`),
     L(R`À l’instant $\tau$, l’exposant vaut $-1$.`, R`At time $\tau$, the exponent is $-1$.`, R`عند اللحظة $\tau$ يساوي الأس $-1$.`)],
    [[L('le facteur', 'the factor', 'المعامل'), L(R`$e^{-1}\approx0{,}37$ : il reste $37\,\%$ de la tension initiale.`, R`$e^{-1}\approx0.37$: $37\,\%$ of the initial voltage remains.`, R`$e^{-1}\approx0{,}37$: يبقى $37\,\%$ من التوتر البدئي.`),
      L(R`Le repère $63\,\%$ concerne quel phénomène ?`, R`Which phenomenon does the $63\,\%$ marker belong to?`, R`أي ظاهرة يخص المعلم $63\,\%$؟`), L(R`La charge.`, R`The charge.`, R`الشحن.`)],
     [L('calculer', 'compute', 'الحساب'), L(R`Multiplie $10$ par $0{,}37$.`, R`Multiply $10$ by $0.37$.`, R`اضرب $10$ في $0{,}37$.`)]],
    M.tau);
  add('r12-a2',
    [L(R`Pendant une décharge, la tangente à l’origine coupe l’axe des temps à une durée $\tau$ après le début.`, R`During a discharge, the tangent at the start meets the time axis a time $\tau$ after the start.`, R`أثناء التفريغ يقطع المماس عند البداية محور الأزمنة بعد مدة $\tau$ من البداية.`),
     L(R`Puis $\tau_2=R_2C$ : isole $R_2$.`, R`Then $\tau_2=R_2C$: solve for $R_2$.`, R`ثم $\tau_2=R_2C$: استخرج $R_2$.`)],
    [[L('lire $\\tau_2$', 'read $\\tau_2$', 'قراءة $\\tau_2$'), L(R`$\tau_2=2\,\text{ms}=2\times10^{-3}\,\text{s}$.`, R`$\tau_2=2\,\text{ms}=2\times10^{-3}\,\text{s}$.`, R`$\tau_2=2\,\text{ms}=2\times10^{-3}\,\text{s}$.`)],
     [L('isoler $R_2$', 'solve for $R_2$', 'استخراج $R_2$'), L(R`$R_2=\frac{\tau_2}{C}$ avec $C=5\times10^{-5}\,\text{F}$.`, R`$R_2=\frac{\tau_2}{C}$ with $C=5\times10^{-5}\,\text{F}$.`, R`$R_2=\frac{\tau_2}{C}$ مع $C=5\times10^{-5}\,\text{F}$.`),
      L(R`$R_2$ est-elle plus grande ou plus petite que $R_1=20\,\Omega$ ?`, R`Is $R_2$ larger or smaller than $R_1=20\,\Omega$?`, R`هل $R_2$ أكبر أم أصغر من $R_1=20\,\Omega$؟`), L(R`Plus grande : la décharge est plus lente.`, R`Larger: the discharge is slower.`, R`أكبر: التفريغ أبطأ.`)]],
    M.tau);
  add('r12-m1',
    [L(R`Écris $12\,e^{-t/\tau}=3$ et isole l’exponentielle.`, R`Write $12\,e^{-t/\tau}=3$ and isolate the exponential.`, R`اكتب $12\,e^{-t/\tau}=3$ واعزل الدالة الأسية.`),
     L(R`Prends le logarithme népérien des deux membres.`, R`Take the natural logarithm of both sides.`, R`خذ اللوغاريتم النيبيري للطرفين.`)],
    [[L('isoler', 'isolate', 'العزل'), L(R`$e^{-t/\tau}=\frac3{12}$.`, R`$e^{-t/\tau}=\frac3{12}$.`, R`$e^{-t/\tau}=\frac3{12}$.`),
      L(R`Simplifie la fraction.`, R`Simplify the fraction.`, R`بسط الكسر.`), L(R`$\frac14$.`, R`$\frac14$.`, R`$\frac14$.`)],
     [L('logarithme', 'logarithm', 'اللوغاريتم'), L(R`$-\frac t\tau=\ln\frac14=-\ln4$, puis multiplie par $\tau=0{,}5\,\text{s}$ ($\ln4\approx1{,}386$). Contrôle : $\frac14$ est entre $e^{-1}$ et $e^{-2}$, donc $t$ est entre $\tau$ et $2\tau$.`, R`$-\frac t\tau=\ln\frac14=-\ln4$, then multiply by $\tau=0.5\,\text{s}$ ($\ln4\approx1.386$). Check: $\frac14$ lies between $e^{-1}$ and $e^{-2}$, so $t$ lies between $\tau$ and $2\tau$.`, R`$-\frac t\tau=\ln\frac14=-\ln4$، ثم اضرب في $\tau=0{,}5\,\text{s}$ ($\ln4\approx1{,}386$). تحقق: $\frac14$ محصور بين $e^{-1}$ و$e^{-2}$، إذن $t$ محصور بين $\tau$ و$2\tau$.`)]],
    M.exp);
  add('r12-m2',
    [L(R`Juste après la bascule, que vaut $u_c$ ? (Elle ne peut pas sauter.)`, R`Just after switching, what is $u_c$? (It cannot jump.)`, R`مباشرة بعد التأرجح، ما قيمة $u_c$؟ (لا يمكنه القفز.)`),
     L(R`Dans la maille de décharge, $u_c+u_R=0$.`, R`In the discharge loop, $u_c+u_R=0$.`, R`في حلقة التفريغ $u_c+u_R=0$.`)],
    [[L('continuité', 'continuity', 'الاتصال'), L(R`$u_c$ vaut encore $6\,\text{V}$, donc $u_R=-6\,\text{V}$.`, R`$u_c$ is still $6\,\text{V}$, so $u_R=-6\,\text{V}$.`, R`ما زال $u_c$ يساوي $6\,\text{V}$، إذن $u_R=-6\,\text{V}$.`),
      L(R`Quelle résistance utiliser ?`, R`Which resistor do you use?`, R`أي مقاومة نستعمل؟`), L(R`$R_2=40\,\Omega$, celle de la décharge.`, R`$R_2=40\,\Omega$, the discharge one.`, R`$R_2=40\,\Omega$، مقاومة التفريغ.`)],
     [L('loi d’Ohm', 'Ohm’s law', 'قانون أوم'), L(R`$i=\frac{u_R}{R_2}$ : garde le signe et exprime en milliampères. Le courant saute de $0$ à cette valeur.`, R`$i=\frac{u_R}{R_2}$: keep the sign and express in milliamperes. The current jumps from $0$ to this value.`, R`$i=\frac{u_R}{R_2}$: احتفظ بالإشارة وعبر بالميلي أمبير. يقفز التيار من $0$ إلى هذه القيمة.`)]],
    M.cur);

  /* r9-m3 · Détermination de A et τ: the four steps of the class method (dériver, remplacer, regrouper, identifier).
     The guided steps ask before they tell, so the student does each step before seeing it confirmed. */
  add('r9-m3',
    [L(R`$u_C(t)$ est <em>solution</em> de l’équation différentielle : elle doit donc la vérifier. Quelle équation, et de quoi as-tu besoin pour y remplacer $u_C$ ?`,
       R`$u_C(t)$ is a <em>solution</em> of the differential equation, so it must satisfy it. Which equation, and what do you need in order to substitute $u_C$ into it?`,
       R`$u_C(t)$ <em>حل</em> للمعادلة التفاضلية، إذن يجب أن يحققها. أي معادلة، وماذا تحتاج لتعويض $u_C$ فيها؟`),
     L(R`Après substitution, écris le second membre sous la forme « un terme constant $+$ (un coefficient)$\times e^{-t/\tau}$ ». L’égalité doit être vraie <em>pour tout</em> $t$ : qu’est-ce que cela impose à chaque partie ?`,
       R`After substituting, write the right-hand side as “a constant term $+$ (a coefficient)$\times e^{-t/\tau}$”. The equality must hold <em>for every</em> $t$: what does that impose on each part?`,
       R`بعد التعويض، اكتب الطرف الثاني على شكل «حد ثابت $+$ (معامل)$\times e^{-t/\tau}$». يجب أن تتحقق المساواة <em>لكل</em> $t$: ماذا يفرض ذلك على كل جزء؟`)],
    [[L('dériver l’expression', 'differentiate the expression', 'اشتقاق التعبير'),
      L(R`L’équation différentielle contient $\frac{du_C}{dt}$ : avant de remplacer, il faut donc calculer la dérivée. Développe d’abord : $u_C(t)=A-Ae^{-t/\tau}$. La constante $A$ a une dérivée nulle, et $\left(e^{-t/\tau}\right)'=-\frac1\tau e^{-t/\tau}$ (règle $(e^{u})'=u'e^{u}$ avec $u=-\frac t\tau$).`,
        R`The differential equation contains $\frac{du_C}{dt}$, so before substituting you need the derivative. Expand first: $u_C(t)=A-Ae^{-t/\tau}$. The constant $A$ has derivative zero, and $\left(e^{-t/\tau}\right)'=-\frac1\tau e^{-t/\tau}$ (rule $(e^{u})'=u'e^{u}$ with $u=-\frac t\tau$).`,
        R`المعادلة التفاضلية تحتوي على $\frac{du_C}{dt}$، لذا يجب حساب المشتقة قبل التعويض. انشر أولا: $u_C(t)=A-Ae^{-t/\tau}$. مشتقة الثابتة $A$ منعدمة، و$\left(e^{-t/\tau}\right)'=-\frac1\tau e^{-t/\tau}$ (القاعدة $(e^{u})'=u'e^{u}$ مع $u=-\frac t\tau$).`),
      L(R`Que vaut $u'_C(t)$ ? Attention aux deux signes moins.`, R`What is $u'_C(t)$? Watch the two minus signs.`, R`ما قيمة $u'_C(t)$؟ انتبه للإشارتين السالبتين.`),
      L(R`$u'_C(t)=-A\times\left(-\frac1\tau\right)e^{-t/\tau}=\dfrac{A}{\tau}e^{-t/\tau}$ : les deux signes moins se compensent, la dérivée est positive (la tension augmente).`,
        R`$u'_C(t)=-A\times\left(-\frac1\tau\right)e^{-t/\tau}=\dfrac{A}{\tau}e^{-t/\tau}$: the two minus signs cancel, the derivative is positive (the voltage is rising).`,
        R`$u'_C(t)=-A\times\left(-\frac1\tau\right)e^{-t/\tau}=\dfrac{A}{\tau}e^{-t/\tau}$: الإشارتان السالبتان تتعادلان، والمشتقة موجبة (التوتر يتزايد).`)],
     [L('remplacer dans l’équation différentielle', 'substitute into the differential equation', 'التعويض في المعادلة التفاضلية'),
      L(R`Pourquoi remplacer ? Dire que $u_C$ est solution, c’est dire qu’en la remplaçant dans l’équation on obtient une égalité <em>vraie à chaque instant</em>. C’est cette exigence qui va fixer $A$ et $\tau$. L’équation de la charge vient de la loi d’additivité des tensions : $E=u_C+u_R$ avec $u_R=Ri=RC\frac{du_C}{dt}$, soit $E=u_C+RC\dfrac{du_C}{dt}$.`,
        R`Why substitute? Saying $u_C$ is a solution means that substituting it into the equation gives an equality that is <em>true at every instant</em>. That requirement is what will fix $A$ and $\tau$. The charging equation comes from the voltage addition law: $E=u_C+u_R$ with $u_R=Ri=RC\frac{du_C}{dt}$, i.e. $E=u_C+RC\dfrac{du_C}{dt}$.`,
        R`لماذا نعوض؟ القول إن $u_C$ حل يعني أن تعويضه في المعادلة يعطي مساواة <em>صحيحة في كل لحظة</em>. وهذا الشرط هو الذي سيحدد $A$ و$\tau$. معادلة الشحن تأتي من قانون إضافية التوترات: $E=u_C+u_R$ مع $u_R=Ri=RC\frac{du_C}{dt}$، أي $E=u_C+RC\dfrac{du_C}{dt}$.`),
      L(R`Remplace $u_C$ et $\frac{du_C}{dt}$ par leurs expressions. Qu’obtiens-tu ?`, R`Replace $u_C$ and $\frac{du_C}{dt}$ with their expressions. What do you get?`, R`عوض $u_C$ و$\frac{du_C}{dt}$ بتعبيريهما. ماذا تحصل؟`),
      L(R`$E=A\left(1-e^{-t/\tau}\right)+RC\dfrac{A}{\tau}e^{-t/\tau}$. Remarque : en $t=0$ seulement, on aurait une seule équation pour deux inconnues ; c’est le « pour tout $t$ » qui en donnera deux.`,
        R`$E=A\left(1-e^{-t/\tau}\right)+RC\dfrac{A}{\tau}e^{-t/\tau}$. Note: at $t=0$ alone you would get only one equation for two unknowns; it is “for every $t$” that will give two.`,
        R`$E=A\left(1-e^{-t/\tau}\right)+RC\dfrac{A}{\tau}e^{-t/\tau}$. ملاحظة: عند $t=0$ وحدها نحصل على معادلة واحدة لمجهولين؛ عبارة «لكل $t$» هي التي ستعطي معادلتين.`)],
     [L('regrouper les termes', 'regroup the terms', 'تجميع الحدود'),
      L(R`Développe : $E=A-Ae^{-t/\tau}+\dfrac{RCA}{\tau}e^{-t/\tau}$. Les deux derniers termes contiennent $Ae^{-t/\tau}$ : mets-le en facteur pour séparer ce qui est constant de ce qui varie avec $t$.`,
        R`Expand: $E=A-Ae^{-t/\tau}+\dfrac{RCA}{\tau}e^{-t/\tau}$. The last two terms both contain $Ae^{-t/\tau}$: factor it out to separate what is constant from what varies with $t$.`,
        R`انشر: $E=A-Ae^{-t/\tau}+\dfrac{RCA}{\tau}e^{-t/\tau}$. الحدان الأخيران يحتويان على $Ae^{-t/\tau}$: أخرجه عاملا مشتركا لفصل ما هو ثابت عما يتغير مع $t$.`),
      L(R`Écris l’égalité regroupée. Quel est le terme constant, et quel est le coefficient de $e^{-t/\tau}$ ?`, R`Write the regrouped equality. What is the constant term, and what is the coefficient of $e^{-t/\tau}$?`, R`اكتب المساواة بعد التجميع. ما الحد الثابت، وما معامل $e^{-t/\tau}$؟`),
      L(R`$E=A+Ae^{-t/\tau}\left(-1+\dfrac{RC}{\tau}\right)$. Terme constant : $A$ ; coefficient de $e^{-t/\tau}$ : $A\left(-1+\dfrac{RC}{\tau}\right)$.`,
        R`$E=A+Ae^{-t/\tau}\left(-1+\dfrac{RC}{\tau}\right)$. Constant term: $A$; coefficient of $e^{-t/\tau}$: $A\left(-1+\dfrac{RC}{\tau}\right)$.`,
        R`$E=A+Ae^{-t/\tau}\left(-1+\dfrac{RC}{\tau}\right)$. الحد الثابت: $A$؛ معامل $e^{-t/\tau}$: $A\left(-1+\dfrac{RC}{\tau}\right)$.`)],
     [L('identification', 'identification', 'المطابقة'),
      L(R`Pourquoi identifier ? Écris l’égalité sous la forme $E-A=-Ae^{-t/\tau}\left(-1+\frac{RC}{\tau}\right)$. À gauche, un nombre fixe ; à droite, une quantité qui change avec $t$ tant que son coefficient n’est pas nul. Une constante ne peut pas être égale à une fonction qui varie : l’égalité n’est vraie pour tout $t$ que si les deux côtés sont nuls. Comme $A\neq0$ (sinon $u_C$ resterait nulle et le condensateur ne se chargerait jamais), on obtient le système $\begin{cases}E-A=0\\-1+\dfrac{RC}{\tau}=0\end{cases}$`,
        R`Why identify? Write the equality as $E-A=-Ae^{-t/\tau}\left(-1+\frac{RC}{\tau}\right)$. On the left, a fixed number; on the right, a quantity that changes with $t$ unless its coefficient is zero. A constant cannot equal a varying function: the equality holds for every $t$ only if both sides are zero. Since $A\neq0$ (otherwise $u_C$ would stay zero and the capacitor would never charge), we get the system $\begin{cases}E-A=0\\-1+\dfrac{RC}{\tau}=0\end{cases}$`,
        R`لماذا نطابق؟ اكتب المساواة على شكل $E-A=-Ae^{-t/\tau}\left(-1+\frac{RC}{\tau}\right)$. على اليسار عدد ثابت؛ وعلى اليمين مقدار يتغير مع $t$ ما لم ينعدم معامله. لا يمكن لثابتة أن تساوي دالة متغيرة: المساواة لا تتحقق لكل $t$ إلا إذا انعدم الطرفان. وبما أن $A\neq0$ (وإلا بقي $u_C$ منعدما ولن يشحن المكثف أبدا)، نحصل على النظمة $\begin{cases}E-A=0\\-1+\dfrac{RC}{\tau}=0\end{cases}$`),
      L(R`Résous chacune des deux équations. Que valent $A$ et $\tau$ ? Contrôle l’unité de $\tau$.`, R`Solve each of the two equations. What are $A$ and $\tau$? Check the unit of $\tau$.`, R`حل كلا من المعادلتين. ما قيمتا $A$ و$\tau$؟ راقب وحدة $\tau$.`),
      L(R`$\boxed{A=E}$ et $\boxed{\tau=RC}$. Unité : $\Omega\cdot\text{F}=\frac{\text{V}}{\text{A}}\cdot\frac{\text{C}}{\text{V}}=\frac{\text{C}}{\text{A}}=\text{s}$ ✓. Sens physique : $u_C\to A$ quand $t\to\infty$, le condensateur chargé a la tension du générateur.`,
        R`$\boxed{A=E}$ and $\boxed{\tau=RC}$. Unit: $\Omega\cdot\text{F}=\frac{\text{V}}{\text{A}}\cdot\frac{\text{C}}{\text{V}}=\frac{\text{C}}{\text{A}}=\text{s}$ ✓. Physical meaning: $u_C\to A$ as $t\to\infty$, so the charged capacitor has the generator’s voltage.`,
        R`$\boxed{A=E}$ و$\boxed{\tau=RC}$. الوحدة: $\Omega\cdot\text{F}=\frac{\text{V}}{\text{A}}\cdot\frac{\text{C}}{\text{V}}=\frac{\text{C}}{\text{A}}=\text{s}$ ✓. المعنى الفيزيائي: $u_C\to A$ عندما $t\to\infty$، فالمكثف المشحون له توتر المولد.`)]],
    L(R`Méthode à retenir (« identification ») : (1) dériver l’expression proposée ; (2) la remplacer, avec sa dérivée, dans l’équation différentielle ; (3) regrouper en « constante $+$ coefficient $\times e^{-t/\tau}$ » ; (4) l’égalité étant vraie pour tout $t$, annuler séparément le terme constant et le coefficient de l’exponentielle. La même méthode donne $B$ et $\tau$ pour la décharge.`,
      R`Method to remember (“identification”): (1) differentiate the proposed expression; (2) substitute it, with its derivative, into the differential equation; (3) regroup as “constant $+$ coefficient $\times e^{-t/\tau}$”; (4) since the equality holds for every $t$, set the constant term and the exponential’s coefficient to zero separately. The same method gives $B$ and $\tau$ for the discharge.`,
      R`المنهجية التي يجب حفظها («المطابقة»): (1) اشتقاق التعبير المقترح؛ (2) تعويضه مع مشتقته في المعادلة التفاضلية؛ (3) التجميع على شكل «ثابتة $+$ معامل $\times e^{-t/\tau}$»؛ (4) بما أن المساواة صحيحة لكل $t$، نعدم الحد الثابت ومعامل الدالة الأسية كلا على حدة. نفس المنهجية تعطي $B$ و$\tau$ للتفريغ.`));
})(window.SUITES);
