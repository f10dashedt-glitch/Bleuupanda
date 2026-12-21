/* Le dipôle RL · "Je ne comprends pas" tutor help, part 1: l1–l4.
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
  S.tutorExcluded = ['l1-u1', 'l2-u1', 'l3-u1', 'l4-u1', 'l5-u1', 'l6-u1', 'l7-u1', 'l8-u1', 'l9-u1', 'l10-u1',
    'l11-u1', 'l12-u1', 'l13-u1', 'l14-u1'];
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
    coil: L(R`Loi : $u_L=r\,i+L\frac{di}{dt}$ en convention récepteur (bobine réelle = résistance $r$ en série avec une bobine pure). Le terme $L\frac{di}{dt}$ n’existe que si le courant <em>varie</em>.`, R`Law: $u_L=r\,i+L\frac{di}{dt}$ in receiver convention (real coil = resistance $r$ in series with a pure coil). The term $L\frac{di}{dt}$ exists only while the current <em>changes</em>.`, R`قانون: $u_L=r\,i+L\frac{di}{dt}$ في اصطلاح المستقبل (الوشيعة الحقيقية = مقاومة $r$ على التوالي مع وشيعة مثالية). الحد $L\frac{di}{dt}$ لا يوجد إلا عندما <em>يتغير</em> التيار.`),
    henry: L(R`Unités : $L$ en henry ($1\,\text{H}=1\,\text{V}\cdot\text{s}\cdot\text{A}^{-1}=1\,\Omega\cdot\text{s}$), $\frac{di}{dt}$ en $\text{A}\cdot\text{s}^{-1}$. Convertir les mH, mA et ms avant de calculer.`, R`Units: $L$ in henry ($1\,\text{H}=1\,\text{V}\cdot\text{s}\cdot\text{A}^{-1}=1\,\Omega\cdot\text{s}$), $\frac{di}{dt}$ in $\text{A}\cdot\text{s}^{-1}$. Convert mH, mA and ms before computing.`, R`الوحدات: $L$ بالهنري ($1\,\text{H}=1\,\text{V}\cdot\text{s}\cdot\text{A}^{-1}=1\,\Omega\cdot\text{s}$) و$\frac{di}{dt}$ بـ $\text{A}\cdot\text{s}^{-1}$. حول mH وmA وms قبل الحساب.`),
    cont: L(R`Principe : l’intensité du courant dans une bobine est continue (un saut demanderait une tension $L\frac{di}{dt}$ infinie). La tension $u_L$, elle, peut sauter.`, R`Principle: the current in a coil is continuous (a jump would need an infinite voltage $L\frac{di}{dt}$). The voltage $u_L$, however, can jump.`, R`مبدأ: شدة التيار في الوشيعة متصلة (القفزة تتطلب توترا $L\frac{di}{dt}$ لانهائيا). أما التوتر $u_L$ فيمكن أن يقفز.`),
    scope: L(R`Méthode de l’oscilloscope : il ne mesure que des tensions. On lit $i$ à travers $u_R=Ri$, et le signe d’une voie dépend du point relié à la masse.`, R`Oscilloscope method: it only measures voltages. $i$ is read through $u_R=Ri$, and a channel’s sign depends on which point is grounded.`, R`منهجية راسم التذبذب: لا يقيس إلا التوترات. نقرأ $i$ بواسطة $u_R=Ri$، وإشارة المدخل تتعلق بالنقطة الموصولة بالهيكل.`),
    role: L(R`Sens physique : une bobine agit comme une « inertie » du courant. Elle ne gêne pas un courant constant, mais elle retarde toute variation, à l’établissement comme à la rupture.`, R`Physical meaning: a coil acts as an “inertia” of the current. It does not hinder a steady current, but it delays every change, both at build-up and at break.`, R`المعنى الفيزيائي: تعمل الوشيعة «كقصور ذاتي» للتيار. لا تعيق التيار الثابت، لكنها تؤخر كل تغير، سواء عند الإقامة أو عند الانقطاع.`),
    ode: L(R`Méthode : ranger l’équation sous la forme $a\frac{dy}{dt}+b\,y=c$ (dérivée et inconnue à gauche). Alors $\tau=\frac ab$ et $y_\infty=\frac cb$ ; la valeur initiale vient de la continuité de $i$, pas de l’équation.`, R`Method: put the equation in the form $a\frac{dy}{dt}+b\,y=c$ (derivative and unknown on the left). Then $\tau=\frac ab$ and $y_\infty=\frac cb$; the initial value comes from the continuity of $i$, not from the equation.`, R`منهجية: نرتب المعادلة على الشكل $a\frac{dy}{dt}+b\,y=c$ (المشتقة والمجهول في اليسار). حينئذ $\tau=\frac ab$ و$y_\infty=\frac cb$؛ والقيمة البدئية تأتي من اتصال $i$ وليس من المعادلة.`),
    sol: L(R`Méthode du cours : on pose $i=Ae^{-mt}+B$. Remplacer dans l’équation donne $m$ (le terme en $e^{-mt}$ doit s’annuler pour tout $t$) et $B$ (le reste). La condition initiale donne ensuite $A$.`, R`Course method: set $i=Ae^{-mt}+B$. Substituting into the equation gives $m$ (the $e^{-mt}$ term must vanish for every $t$) and $B$ (what is left). The initial condition then gives $A$.`, R`طريقة الدرس: نضع $i=Ae^{-mt}+B$. التعويض في المعادلة يعطي $m$ (يجب أن ينعدم الحد $e^{-mt}$ لكل $t$) و$B$ (الباقي). ثم يعطي الشرط البدئي $A$.`),
    tau: L(R`Constante de temps : $\tau=\frac{L}{R+r}$, en secondes. À $t=\tau$ une grandeur croissante atteint $63\,\%$ de sa variation totale, une grandeur décroissante en garde $37\,\%$ ; la tangente à l’origine atteint l’asymptote en $t=\tau$.`, R`Time constant: $\tau=\frac{L}{R+r}$, in seconds. At $t=\tau$ a rising quantity has covered $63\,\%$ of its total change, a falling one keeps $37\,\%$; the tangent at the origin reaches the asymptote at $t=\tau$.`, R`ثابتة الزمن: $\tau=\frac{L}{R+r}$ بالثانية. عند $t=\tau$ يقطع المقدار التزايدي $63\,\%$ من تغيره الكلي، ويحتفظ المقدار التناقصي بـ $37\,\%$؛ والمماس عند الأصل يبلغ المقارب عند $t=\tau$.`),
    brk: L(R`Rupture : le générateur est hors circuit, la diode ferme la boucle {bobine, $R$}. Loi d’additivité de la boucle : $u_R+u_L=0$. Le second membre est nul, le courant part de $I_0$ par continuité.`, R`Break: the generator is out of the circuit, the diode closes the loop {coil, $R$}. Loop addition law: $u_R+u_L=0$. The right-hand side is zero; the current starts at $I_0$ by continuity.`, R`الانقطاع: المولد خارج الدارة، والصمام يغلق الحلقة {الوشيعة، $R$}. قانون الإضافية في الحلقة: $u_R+u_L=0$. الطرف الثاني منعدم، والتيار ينطلق من $I_0$ بالاتصال.`),
    energy: L(R`Énergie : $E_m=\frac12Li^2$ (J, H, A). Elle dépend du <em>carré</em> du courant : diviser $i$ par 2 divise l’énergie par 4. Elle varie continûment, comme $i$.`, R`Energy: $E_m=\frac12Li^2$ (J, H, A). It depends on the <em>square</em> of the current: halving $i$ divides the energy by 4. It changes continuously, like $i$.`, R`الطاقة: $E_m=\frac12Li^2$ (J وH وA). تتعلق <em>بمربع</em> التيار: قسمة $i$ على 2 تقسم الطاقة على 4. وتتغير باتصال مثل $i$.`),
    curves: L(R`Exploitation des courbes : régime permanent → résistances ($R=\frac{u_{R,\infty}}{I_P}$, $R+r=\frac{E}{I_P}$) ; vitesse d’évolution → $\tau$ ; puis $L=\tau\,(R+r)$. Toujours contrôler que $u_R+u_L=E$.`, R`Using the curves: steady state → resistances ($R=\frac{u_{R,\infty}}{I_P}$, $R+r=\frac{E}{I_P}$); speed of change → $\tau$; then $L=\tau\,(R+r)$. Always check that $u_R+u_L=E$.`, R`استغلال المنحنيات: النظام الدائم ← المقاومات ($R=\frac{u_{R,\infty}}{I_P}$ و$R+r=\frac{E}{I_P}$)؛ سرعة التطور ← $\tau$؛ ثم $L=\tau\,(R+r)$. تحقق دائما من $u_R+u_L=E$.`)
  };
  const M = S.tutorM;

  /* ───── l1 ───── */
  add('l1-u2',
    [L(R`Une bobine réelle, c’est un fil enroulé : ce fil a une résistance $r$.`, R`A real coil is a wound wire: that wire has a resistance $r$.`, R`الوشيعة الحقيقية سلك ملفوف: لهذا السلك مقاومة $r$.`),
     L(R`Que devient le modèle si cette résistance est très petite devant le reste du circuit ?`, R`What happens to the model if that resistance is very small compared with the rest of the circuit?`, R`ماذا يصبح النموذج إذا كانت هذه المقاومة صغيرة جدا أمام باقي الدارة؟`)],
    [[L('le modèle de la bobine', 'the coil model', 'نموذج الوشيعة'), L(R`On modélise une bobine par deux grandeurs : son inductance $L$ et sa résistance interne $r$.`, R`A coil is modelled by two quantities: its inductance $L$ and its internal resistance $r$.`, R`نمذج الوشيعة بمقدارين: معامل تحريضها $L$ ومقاومتها الداخلية $r$.`),
      L(R`Laquelle des deux disparaît pour une bobine « idéale » ?`, R`Which of the two disappears for an “ideal” coil?`, R`أيهما يختفي في الوشيعة «المثالية»؟`), L(R`La résistance $r$ : on la néglige.`, R`The resistance $r$: it is neglected.`, R`المقاومة $r$: نهملها.`)],
     [L('ce qui reste', 'what remains', 'ما يبقى'), L(R`Sans $r$, la tension de la bobine se réduit au seul terme $L\frac{di}{dt}$.`, R`Without $r$, the coil’s voltage reduces to the single term $L\frac{di}{dt}$.`, R`دون $r$ يقتصر توتر الوشيعة على الحد $L\frac{di}{dt}$ وحده.`)]],
    M.coil);
  add('l1-u3',
    [L(R`Écris la loi d’une bobine pure : $u$ en fonction de $\frac{di}{dt}$.`, R`Write the law of a pure coil: $u$ in terms of $\frac{di}{dt}$.`, R`اكتب قانون الوشيعة المثالية: $u$ بدلالة $\frac{di}{dt}$.`),
     L(R`Une droite passant par l’origine s’écrit $y=k\,x$. Identifie $y$, $x$ et $k$.`, R`A straight line through the origin is $y=k\,x$. Identify $y$, $x$ and $k$.`, R`المستقيم المار من الأصل يكتب $y=k\,x$. حدد $y$ و$x$ و$k$.`)],
    [[L('comparer les deux écritures', 'compare the two forms', 'مقارنة الكتابتين'), L(R`$u_{AB}=L\cdot\frac{di}{dt}$ a la forme $y=k\,x$ avec $y=u_{AB}$ et $x=\frac{di}{dt}$.`, R`$u_{AB}=L\cdot\frac{di}{dt}$ has the form $y=k\,x$ with $y=u_{AB}$ and $x=\frac{di}{dt}$.`, R`$u_{AB}=L\cdot\frac{di}{dt}$ على الشكل $y=k\,x$ مع $y=u_{AB}$ و$x=\frac{di}{dt}$.`),
      L(R`Quel est alors le coefficient $k$ ?`, R`What is the coefficient $k$ then?`, R`ما المعامل $k$ إذن؟`), L(R`Le facteur qui multiplie $\frac{di}{dt}$.`, R`The factor multiplying $\frac{di}{dt}$.`, R`العامل الذي يضرب $\frac{di}{dt}$.`)]],
    M.henry);
  add('l1-a1',
    [L(R`Pour une bobine pure, $u_{AB}=L\frac{di}{dt}$ : isole $L$.`, R`For a pure coil, $u_{AB}=L\frac{di}{dt}$: isolate $L$.`, R`بالنسبة لوشيعة مثالية $u_{AB}=L\frac{di}{dt}$: استخرج $L$.`),
     L(R`Le résultat sort en henry ; pense à le convertir en millihenry.`, R`The result comes out in henry; remember to convert it to millihenry.`, R`النتيجة بالهنري؛ لا تنس تحويلها إلى الميلي هنري.`)],
    [[L('isoler $L$', 'isolate $L$', 'استخراج $L$'), L(R`$L=\dfrac{u_{AB}}{di/dt}$ : c’est la pente de la droite.`, R`$L=\dfrac{u_{AB}}{di/dt}$: it is the slope of the line.`, R`$L=\dfrac{u_{AB}}{di/dt}$: إنه ميل المستقيم.`),
      L(R`Calcule $\frac{2{,}0}{40}$ en henry.`, R`Compute $\frac{2.0}{40}$ in henry.`, R`احسب $\frac{2{,}0}{40}$ بالهنري.`), L(R`$0{,}05\,\text{H}$.`, R`$0.05\,\text{H}$.`, R`$0{,}05\,\text{H}$.`)],
     [L('convertir', 'convert', 'التحويل'), L(R`$1\,\text{H}=1000\,\text{mH}$ : multiplie par $1000$.`, R`$1\,\text{H}=1000\,\text{mH}$: multiply by $1000$.`, R`$1\,\text{H}=1000\,\text{mH}$: اضرب في $1000$.`)]],
    M.henry);
  add('l1-a2',
    [L(R`Isole $L$ dans $u=L\frac{di}{dt}$, puis remplace chaque grandeur par son unité.`, R`Isolate $L$ in $u=L\frac{di}{dt}$, then replace each quantity by its unit.`, R`استخرج $L$ من $u=L\frac{di}{dt}$ ثم عوض كل مقدار بوحدته.`),
     L(R`Quelle est l’unité de $\frac{di}{dt}$ ?`, R`What is the unit of $\frac{di}{dt}$?`, R`ما وحدة $\frac{di}{dt}$؟`)],
    [[L('écrire $L$', 'write $L$', 'كتابة $L$'), L(R`$L=\dfrac{u}{di/dt}$.`, R`$L=\dfrac{u}{di/dt}$.`, R`$L=\dfrac{u}{di/dt}$.`),
      L(R`Unité de $\frac{di}{dt}$ ?`, R`Unit of $\frac{di}{dt}$?`, R`وحدة $\frac{di}{dt}$؟`), L(R`$\text{A}\cdot\text{s}^{-1}$ (ampères par seconde).`, R`$\text{A}\cdot\text{s}^{-1}$ (amperes per second).`, R`$\text{A}\cdot\text{s}^{-1}$ (أمبير في الثانية).`)],
     [L('simplifier', 'simplify', 'التبسيط'), L(R`Diviser par $\text{A}\cdot\text{s}^{-1}$, c’est multiplier par $\text{s}\cdot\text{A}^{-1}$.`, R`Dividing by $\text{A}\cdot\text{s}^{-1}$ means multiplying by $\text{s}\cdot\text{A}^{-1}$.`, R`القسمة على $\text{A}\cdot\text{s}^{-1}$ تعني الضرب في $\text{s}\cdot\text{A}^{-1}$.`)]],
    L(R`Contrôle : comme $1\,\Omega=1\,\text{V}\cdot\text{A}^{-1}$, on a aussi $1\,\text{H}=1\,\Omega\cdot\text{s}$, ce qui rendra $\frac{L}{R}$ homogène à un temps.`, R`Check: since $1\,\Omega=1\,\text{V}\cdot\text{A}^{-1}$, also $1\,\text{H}=1\,\Omega\cdot\text{s}$, which will make $\frac{L}{R}$ a time.`, R`مراقبة: بما أن $1\,\Omega=1\,\text{V}\cdot\text{A}^{-1}$ فإن $1\,\text{H}=1\,\Omega\cdot\text{s}$ أيضا، مما سيجعل $\frac{L}{R}$ متجانسة مع زمن.`));
  add('l1-m1',
    [L(R`Calcule $L$ pour chaque bobine avec $L=\frac{u}{di/dt}$.`, R`Compute $L$ for each coil with $L=\frac{u}{di/dt}$.`, R`احسب $L$ لكل وشيعة بـ $L=\frac{u}{di/dt}$.`),
     L(R`Même tension : la bobine qui laisse le courant varier le plus lentement a la plus grande inductance.`, R`Same voltage: the coil that lets the current change more slowly has the larger inductance.`, R`نفس التوتر: الوشيعة التي تسمح للتيار بالتغير ببطء أكبر لها معامل تحريض أكبر.`)],
    [[L('bobine 1', 'coil 1', 'الوشيعة 1'), L(R`$L_1=\frac{1{,}5}{30}$.`, R`$L_1=\frac{1.5}{30}$.`, R`$L_1=\frac{1{,}5}{30}$.`),
      L(R`Valeur en henry ?`, R`Value in henry?`, R`القيمة بالهنري؟`), L(R`$0{,}05\,\text{H}$.`, R`$0.05\,\text{H}$.`, R`$0{,}05\,\text{H}$.`)],
     [L('bobine 2 et comparaison', 'coil 2 and comparison', 'الوشيعة 2 والمقارنة'), L(R`$L_2=\frac{1{,}5}{60}=0{,}025\,\text{H}$ : compare les deux valeurs et leur rapport.`, R`$L_2=\frac{1.5}{60}=0.025\,\text{H}$: compare the two values and their ratio.`, R`$L_2=\frac{1{,}5}{60}=0{,}025\,\text{H}$: قارن القيمتين ونسبتهما.`)]],
    M.role);
  add('l1-m2',
    [L(R`Pour un courant triangulaire, quelles valeurs prend $\frac{di}{dt}$ ?`, R`For a triangular current, what values does $\frac{di}{dt}$ take?`, R`بالنسبة لتيار مثلثي، ما القيم التي يأخذها $\frac{di}{dt}$؟`),
     L(R`Prends une même valeur de $i$, une fois pendant une montée et une fois pendant une descente.`, R`Take the same value of $i$, once on a rise and once on a fall.`, R`خذ نفس قيمة $i$، مرة أثناء الصعود ومرة أثناء النزول.`)],
    [[L('valeurs de $u$', 'values of $u$', 'قيم $u$'), L(R`$\frac{di}{dt}$ ne prend que deux valeurs opposées, donc $u=L\frac{di}{dt}$ aussi.`, R`$\frac{di}{dt}$ takes only two opposite values, so does $u=L\frac{di}{dt}$.`, R`$\frac{di}{dt}$ لا يأخذ إلا قيمتين متعاكستين، وكذلك $u=L\frac{di}{dt}$.`),
      L(R`Pour un même $i$, $u$ est-elle unique ?`, R`For a given $i$, is $u$ unique?`, R`من أجل نفس $i$، هل $u$ وحيد؟`), L(R`Non : elle dépend du sens de variation.`, R`No: it depends on whether $i$ is rising or falling.`, R`لا: يتعلق بمنحى التغير.`)],
     [L('tracé $u(i)$', 'the plot $u(i)$', 'المنحنى $u(i)$'), L(R`Une fonction qui donne deux valeurs pour un même $i$ ne peut pas être une droite passant par l’origine.`, R`A relation giving two values for one $i$ cannot be a line through the origin.`, R`علاقة تعطي قيمتين لنفس $i$ لا يمكن أن تكون مستقيما مارا من الأصل.`)]],
    L(R`À retenir : la tension d’une bobine pure dépend de la <em>vitesse</em> de variation du courant, pas de sa valeur. C’est la grande différence avec un conducteur ohmique.`, R`Remember: a pure coil’s voltage depends on how <em>fast</em> the current changes, not on its value. That is the big difference from a resistor.`, R`تذكر: توتر الوشيعة المثالية يتعلق <em>بسرعة</em> تغير التيار وليس بقيمته. هذا هو الفرق الكبير مع الموصل الأومي.`));

  /* ───── l2 ───── */
  add('l2-u2',
    [L(R`Si $i=I$ est constant, que vaut $\frac{di}{dt}$ ?`, R`If $i=I$ is constant, what is $\frac{di}{dt}$?`, R`إذا كان $i=I$ ثابتا، فما قيمة $\frac{di}{dt}$؟`),
     L(R`Remplace dans $u_L=ri+L\frac{di}{dt}$.`, R`Substitute into $u_L=ri+L\frac{di}{dt}$.`, R`عوض في $u_L=ri+L\frac{di}{dt}$.`)],
    [[L('la dérivée', 'the derivative', 'المشتقة'), L(R`La dérivée d’une constante est nulle : le terme inductif disparaît.`, R`The derivative of a constant is zero: the inductive term vanishes.`, R`مشتقة الثابتة منعدمة: يختفي الحد التحريضي.`),
      L(R`Que reste-t-il ?`, R`What remains?`, R`ماذا يبقى؟`), L(R`Seulement le terme résistif.`, R`Only the resistive term.`, R`الحد المقاومي فقط.`)]],
    M.coil);
  add('l2-u3',
    [L(R`Si $i$ diminue, quel est le signe de $\frac{di}{dt}$ ?`, R`If $i$ decreases, what is the sign of $\frac{di}{dt}$?`, R`إذا تناقص $i$، فما إشارة $\frac{di}{dt}$؟`),
     L(R`Pour une bobine pure, $u_L$ a le signe de $L\frac{di}{dt}$, avec $L>0$.`, R`For a pure coil, $u_L$ has the sign of $L\frac{di}{dt}$, with $L>0$.`, R`بالنسبة لوشيعة مثالية $u_L$ له إشارة $L\frac{di}{dt}$، مع $L>0$.`)],
    [[L('signe de la dérivée', 'sign of the derivative', 'إشارة المشتقة'), L(R`Une fonction décroissante a une dérivée négative, même si la fonction elle-même est positive.`, R`A decreasing function has a negative derivative, even if the function itself is positive.`, R`الدالة التناقصية مشتقتها سالبة، حتى لو كانت الدالة نفسها موجبة.`),
      L(R`Le signe de $i$ compte-t-il ?`, R`Does the sign of $i$ matter?`, R`هل لإشارة $i$ أهمية؟`), L(R`Non, seul le sens de variation compte pour une bobine pure.`, R`No, only the direction of change matters for a pure coil.`, R`لا، منحى التغير وحده يهم في الوشيعة المثالية.`)]],
    M.role);
  add('l2-a1',
    [L(R`Utilise la loi complète : terme résistif $+$ terme inductif.`, R`Use the full law: resistive term $+$ inductive term.`, R`استعمل القانون الكامل: الحد المقاومي $+$ الحد التحريضي.`),
     L(R`Calcule chaque terme séparément avant d’additionner.`, R`Compute each term separately before adding.`, R`احسب كل حد على حدة قبل الجمع.`)],
    [[L('terme résistif', 'resistive term', 'الحد المقاومي'), L(R`$r\,i=8\times0{,}5$.`, R`$r\,i=8\times0.5$.`, R`$r\,i=8\times0{,}5$.`),
      L(R`Combien ?`, R`How much?`, R`كم؟`), L(R`$4\,\text{V}$.`, R`$4\,\text{V}$.`, R`$4\,\text{V}$.`)],
     [L('terme inductif', 'inductive term', 'الحد التحريضي'), L(R`$L\frac{di}{dt}=0{,}2\times30=6\,\text{V}$ ; additionne les deux.`, R`$L\frac{di}{dt}=0.2\times30=6\,\text{V}$; add the two.`, R`$L\frac{di}{dt}=0{,}2\times30=6\,\text{V}$؛ اجمع الحدين.`)]],
    M.coil);
  add('l2-a2',
    [L(R`En courant continu, $\frac{di}{dt}=0$ : que devient $u_L$ ?`, R`With direct current, $\frac{di}{dt}=0$: what does $u_L$ become?`, R`في التيار المستمر $\frac{di}{dt}=0$: ماذا يصبح $u_L$؟`),
     L(R`Une mesure en continu ne peut pas donner $L$ : le terme inductif est nul.`, R`A DC measurement cannot give $L$: the inductive term is zero.`, R`القياس في التيار المستمر لا يعطي $L$: الحد التحريضي منعدم.`)],
    [[L('loi en continu', 'law in DC', 'القانون في المستمر'), L(R`$u_L=rI$ : la bobine se comporte comme un conducteur ohmique.`, R`$u_L=rI$: the coil behaves like a resistor.`, R`$u_L=rI$: تتصرف الوشيعة كموصل أومي.`),
      L(R`Quelle grandeur peut-on donc calculer ?`, R`Which quantity can be computed then?`, R`أي مقدار يمكن حسابه إذن؟`), L(R`La résistance $r=\frac{u_L}{I}$.`, R`The resistance $r=\frac{u_L}{I}$.`, R`المقاومة $r=\frac{u_L}{I}$.`)],
     [L('calculer', 'compute', 'الحساب'), L(R`Divise $3$ par $0{,}25$.`, R`Divide $3$ by $0.25$.`, R`اقسم $3$ على $0{,}25$.`)]],
    M.coil);
  add('l2-m1',
    [L(R`Dérive $i(t)=2t$.`, R`Differentiate $i(t)=2t$.`, R`اشتق $i(t)=2t$.`),
     L(R`Une dérivée constante donne une tension constante.`, R`A constant derivative gives a constant voltage.`, R`مشتقة ثابتة تعطي توترا ثابتا.`)],
    [[L('dériver', 'differentiate', 'الاشتقاق'), L(R`$\frac{di}{dt}=2\,\text{A}\cdot\text{s}^{-1}$ sur tout l’intervalle.`, R`$\frac{di}{dt}=2\,\text{A}\cdot\text{s}^{-1}$ on the whole interval.`, R`$\frac{di}{dt}=2\,\text{A}\cdot\text{s}^{-1}$ على كل المجال.`),
      L(R`Que vaut $L\frac{di}{dt}$ ?`, R`What is $L\frac{di}{dt}$?`, R`ما قيمة $L\frac{di}{dt}$؟`), L(R`$0{,}1\times2$ volts.`, R`$0.1\times2$ volts.`, R`$0{,}1\times2$ فولط.`)]],
    M.coil);
  add('l2-m2',
    [L(R`À $t=0$, que vaut $i$ ? Le terme $ri$ compte-t-il ?`, R`At $t=0$, what is $i$? Does the term $ri$ count?`, R`عند $t=0$ ما قيمة $i$؟ هل للحد $ri$ دور؟`),
     L(R`Dérive $0{,}3\left(1-e^{-t/\tau}\right)$ : la dérivée de $e^{-t/\tau}$ est $-\frac1\tau e^{-t/\tau}$.`, R`Differentiate $0.3\left(1-e^{-t/\tau}\right)$: the derivative of $e^{-t/\tau}$ is $-\frac1\tau e^{-t/\tau}$.`, R`اشتق $0{,}3\left(1-e^{-t/\tau}\right)$: مشتقة $e^{-t/\tau}$ هي $-\frac1\tau e^{-t/\tau}$.`)],
    [[L('la dérivée à l’origine', 'the derivative at the origin', 'المشتقة عند الأصل'), L(R`$\frac{di}{dt}(0)=\frac{0{,}3}{\tau}$ avec $\tau=5\times10^{-3}\,\text{s}$.`, R`$\frac{di}{dt}(0)=\frac{0.3}{\tau}$ with $\tau=5\times10^{-3}\,\text{s}$.`, R`$\frac{di}{dt}(0)=\frac{0{,}3}{\tau}$ مع $\tau=5\times10^{-3}\,\text{s}$.`),
      L(R`Valeur ?`, R`Value?`, R`القيمة؟`), L(R`$60\,\text{A}\cdot\text{s}^{-1}$.`, R`$60\,\text{A}\cdot\text{s}^{-1}$.`, R`$60\,\text{A}\cdot\text{s}^{-1}$.`)],
     [L('la tension', 'the voltage', 'التوتر'), L(R`$i(0)=0$, donc seul $L\frac{di}{dt}$ reste : $0{,}05\times60$.`, R`$i(0)=0$, so only $L\frac{di}{dt}$ remains: $0.05\times60$.`, R`$i(0)=0$، إذن يبقى $L\frac{di}{dt}$ وحده: $0{,}05\times60$.`)]],
    M.cont);

  /* ───── l3 ───── */
  add('l3-u2',
    [L(R`Repère où est la masse : entre la bobine et $R$.`, R`Find the ground: it is between the coil and $R$.`, R`حدد موضع الهيكل: بين الوشيعة و$R$.`),
     L(R`Une voie mesure le potentiel de son point par rapport à la masse.`, R`A channel measures the potential of its point relative to ground.`, R`المدخل يقيس جهد نقطته بالنسبة للهيكل.`)],
    [[L('orientation', 'orientation', 'التوجيه'), L(R`La flèche de $u_R=Ri$ part d’un côté de $R$ ; la voie $Y_2$ regarde la résistance depuis l’autre côté.`, R`The arrow of $u_R=Ri$ points one way across $R$; channel $Y_2$ looks at the resistor from the other side.`, R`سهم $u_R=Ri$ في اتجاه بين مربطي $R$؛ والمدخل $Y_2$ ينظر إلى الموصل من الجهة الأخرى.`),
      L(R`Inverser le sens de mesure d’une tension change quoi ?`, R`Reversing how a voltage is measured changes what?`, R`ماذا يغير عكس منحى قياس توتر؟`), L(R`Son signe.`, R`Its sign.`, R`إشارته.`)]],
    M.scope);
  add('l3-u3',
    [L(R`$u_R$ croît linéairement : que dire de $\frac{du_R}{dt}$ ?`, R`$u_R$ rises linearly: what about $\frac{du_R}{dt}$?`, R`$u_R$ يتزايد خطيا: ماذا عن $\frac{du_R}{dt}$؟`),
     L(R`Relie $u_b$ à $\frac{du_R}{dt}$ par $i=\frac{u_R}{R}$.`, R`Link $u_b$ to $\frac{du_R}{dt}$ through $i=\frac{u_R}{R}$.`, R`اربط $u_b$ بـ $\frac{du_R}{dt}$ عبر $i=\frac{u_R}{R}$.`)],
    [[L('pente constante', 'constant slope', 'ميل ثابت'), L(R`Une droite a une pente constante : $\frac{du_R}{dt}$ est constant sur la demi-période.`, R`A straight line has a constant slope: $\frac{du_R}{dt}$ is constant on the half-period.`, R`للمستقيم ميل ثابت: $\frac{du_R}{dt}$ ثابت على نصف الدور.`),
      L(R`Et $u_b=L\frac{di}{dt}$ ?`, R`And $u_b=L\frac{di}{dt}$?`, R`و$u_b=L\frac{di}{dt}$؟`), L(R`Proportionnelle à cette pente, donc elle aussi constante.`, R`Proportional to that slope, so also constant.`, R`يتناسب مع هذا الميل، إذن ثابت أيضا.`)]],
    M.scope);
  add('l3-a1',
    [L(R`Une pente se calcule par $\frac{\Delta u}{\Delta t}$.`, R`A slope is $\frac{\Delta u}{\Delta t}$.`, R`الميل يحسب بـ $\frac{\Delta u}{\Delta t}$.`),
     L(R`Attention au signe de la valeur de départ, et convertis les ms en s.`, R`Watch the sign of the starting value, and convert ms to s.`, R`انتبه لإشارة القيمة البدئية، وحول ms إلى s.`)],
    [[L('variation de tension', 'voltage change', 'تغير التوتر'), L(R`$\Delta u_R=6-(-6)$.`, R`$\Delta u_R=6-(-6)$.`, R`$\Delta u_R=6-(-6)$.`),
      L(R`Combien ?`, R`How much?`, R`كم؟`), L(R`$12\,\text{V}$.`, R`$12\,\text{V}$.`, R`$12\,\text{V}$.`)],
     [L('durée', 'duration', 'المدة'), L(R`$\Delta t=0{,}4\,\text{ms}=4\times10^{-4}\,\text{s}$ ; divise.`, R`$\Delta t=0.4\,\text{ms}=4\times10^{-4}\,\text{s}$; divide.`, R`$\Delta t=0{,}4\,\text{ms}=4\times10^{-4}\,\text{s}$؛ اقسم.`)]],
    M.scope);
  add('l3-a2',
    [L(R`Isole $L$ dans $u_b=-\frac LR\frac{du_R}{dt}$.`, R`Isolate $L$ in $u_b=-\frac LR\frac{du_R}{dt}$.`, R`استخرج $L$ من $u_b=-\frac LR\frac{du_R}{dt}$.`),
     L(R`$R=1{,}5\,\text{k}\Omega=1500\,\Omega$ ; garde le signe de $u_b$.`, R`$R=1.5\,\text{k}\Omega=1500\,\Omega$; keep the sign of $u_b$.`, R`$R=1{,}5\,\text{k}\Omega=1500\,\Omega$؛ احتفظ بإشارة $u_b$.`)],
    [[L('isoler', 'isolate', 'الاستخراج'), L(R`$L=-\dfrac{u_b\,R}{du_R/dt}$.`, R`$L=-\dfrac{u_b\,R}{du_R/dt}$.`, R`$L=-\dfrac{u_b\,R}{du_R/dt}$.`),
      L(R`Que vaut $-u_b\,R$ ?`, R`What is $-u_b\,R$?`, R`ما قيمة $-u_b\,R$؟`), L(R`$-(-2)\times1500=3000$.`, R`$-(-2)\times1500=3000$.`, R`$-(-2)\times1500=3000$.`)],
     [L('diviser', 'divide', 'القسمة'), L(R`Divise par $3\times10^{4}$ : le résultat est positif, comme une inductance doit l’être.`, R`Divide by $3\times10^{4}$: the result is positive, as an inductance must be.`, R`اقسم على $3\times10^{4}$: النتيجة موجبة كما يجب لمعامل التحريض.`)]],
    M.henry);
  add('l3-m1',
    [L(R`À amplitude fixée, doubler la fréquence fait-il monter le courant plus vite ?`, R`At fixed amplitude, does doubling the frequency make the current rise faster?`, R`عند تثبيت الوسع، هل مضاعفة التردد تجعل التيار يصعد أسرع؟`),
     L(R`$L$ dépend-elle du signal envoyé ?`, R`Does $L$ depend on the signal sent?`, R`هل يتعلق $L$ بالإشارة المرسلة؟`)],
    [[L('la pente', 'the slope', 'الميل'), L(R`Même variation en deux fois moins de temps : la pente double.`, R`Same change in half the time: the slope doubles.`, R`نفس التغير في نصف المدة: يتضاعف الميل.`),
      L(R`Et la tension de la bobine ?`, R`And the coil’s voltage?`, R`وتوتر الوشيعة؟`), L(R`Elle est proportionnelle à la pente.`, R`It is proportional to the slope.`, R`يتناسب مع الميل.`)],
     [L('le rapport', 'the ratio', 'النسبة'), L(R`$L$ est le rapport tension/pente : les deux doublent, le rapport ne change pas.`, R`$L$ is the voltage/slope ratio: both double, the ratio is unchanged.`, R`$L$ هو نسبة التوتر على الميل: كلاهما يتضاعف والنسبة لا تتغير.`)]],
    L(R`Sens physique : $L$ est une caractéristique de la bobine (spires, noyau), pas du générateur.`, R`Physical meaning: $L$ is a property of the coil (turns, core), not of the generator.`, R`المعنى الفيزيائي: $L$ مميز للوشيعة (اللفات، النواة) وليس للمولد.`));
  add('l3-m2',
    [L(R`Avec $r\neq0$, $u_1=ri+L\frac{di}{dt}$ : comment évolue chaque terme sur une demi-période ?`, R`With $r\neq0$, $u_1=ri+L\frac{di}{dt}$: how does each term change over a half-period?`, R`مع $r\neq0$ يكون $u_1=ri+L\frac{di}{dt}$: كيف يتطور كل حد على نصف دور؟`),
     L(R`Un terme constant plus un terme linéaire donne quoi ?`, R`A constant term plus a linear term gives what?`, R`حد ثابت زائد حد خطي يعطي ماذا؟`)],
    [[L('deux termes', 'two terms', 'حدان'), L(R`$L\frac{di}{dt}$ reste constant ; $ri$ suit le courant triangulaire.`, R`$L\frac{di}{dt}$ stays constant; $ri$ follows the triangular current.`, R`$L\frac{di}{dt}$ يبقى ثابتا؛ و$ri$ يتبع التيار المثلثي.`),
      L(R`Quelle forme a la somme ?`, R`What shape is the sum?`, R`ما شكل المجموع؟`), L(R`Une rampe : un palier incliné.`, R`A ramp: a tilted level.`, R`منحدر: مستوى مائل.`)]],
    M.coil);

  /* ───── l4 ───── */
  add('l4-u2',
    [L(R`Dans quelle branche le courant peut-il s’établir sans obstacle ?`, R`In which branch can the current build up unhindered?`, R`في أي فرع يمكن للتيار أن يقام دون عائق؟`),
     L(R`La bobine s’oppose à $\frac{di}{dt}>0$.`, R`The coil opposes $\frac{di}{dt}>0$.`, R`الوشيعة تمانع $\frac{di}{dt}>0$.`)],
    [[L('branche avec résistance', 'branch with the resistor', 'الفرع مع الموصل الأومي'), L(R`Un conducteur ohmique n’introduit aucun retard : $u=Ri$ à chaque instant.`, R`A resistor introduces no delay: $u=Ri$ at every instant.`, R`الموصل الأومي لا يحدث أي تأخر: $u=Ri$ في كل لحظة.`),
      L(R`Et la branche avec la bobine ?`, R`And the branch with the coil?`, R`والفرع مع الوشيعة؟`), L(R`Le courant y monte progressivement.`, R`The current rises gradually there.`, R`يصعد فيه التيار تدريجيا.`)]],
    M.role);
  add('l4-u3',
    [L(R`En régime permanent, que vaut $\frac{di}{dt}$ ?`, R`In steady state, what is $\frac{di}{dt}$?`, R`في النظام الدائم، ما قيمة $\frac{di}{dt}$؟`),
     L(R`Que reste-t-il de la bobine dans ce cas ?`, R`What is left of the coil then?`, R`ماذا يبقى من الوشيعة في هذه الحالة؟`)],
    [[L('régime permanent', 'steady state', 'النظام الدائم'), L(R`Le courant ne varie plus : la bobine n’est plus qu’une résistance $r$.`, R`The current no longer changes: the coil is just a resistance $r$.`, R`التيار لم يعد يتغير: لم تعد الوشيعة إلا مقاومة $r$.`),
      L(R`Quand deux branches ont-elles le même courant sous la même tension ?`, R`When do two branches carry the same current under the same voltage?`, R`متى يمر نفس التيار في فرعين تحت نفس التوتر؟`), L(R`Quand elles ont la même résistance.`, R`When they have the same resistance.`, R`عندما تكون لهما نفس المقاومة.`)]],
    M.role);
  add('l4-a1',
    [L(R`Juste après la fermeture, $i\approx0$ : le terme $ri$ est négligeable.`, R`Just after closing, $i\approx0$: the term $ri$ is negligible.`, R`مباشرة بعد الغلق $i\approx0$: الحد $ri$ مهمل.`),
     L(R`Il reste $u_L\approx L\frac{di}{dt}$ : isole la dérivée.`, R`What remains is $u_L\approx L\frac{di}{dt}$: isolate the derivative.`, R`يبقى $u_L\approx L\frac{di}{dt}$: استخرج المشتقة.`)],
    [[L('isoler', 'isolate', 'الاستخراج'), L(R`$\frac{di}{dt}=\frac{u_L}{L}$.`, R`$\frac{di}{dt}=\frac{u_L}{L}$.`, R`$\frac{di}{dt}=\frac{u_L}{L}$.`),
      L(R`Calcule $\frac{6}{0{,}5}$.`, R`Compute $\frac{6}{0.5}$.`, R`احسب $\frac{6}{0{,}5}$.`), L(R`$12$, en ampères par seconde.`, R`$12$, in amperes per second.`, R`$12$ بالأمبير في الثانية.`)]],
    L(R`Sens physique : le courant est nul mais il <em>démarre</em> vite ; une valeur nulle n’implique pas une dérivée nulle.`, R`Physical meaning: the current is zero but it <em>starts</em> quickly; a zero value does not imply a zero derivative.`, R`المعنى الفيزيائي: التيار منعدم لكنه <em>ينطلق</em> بسرعة؛ القيمة المنعدمة لا تعني مشتقة منعدمة.`));
  add('l4-a2',
    [L(R`En régime permanent, remplace la bobine par sa résistance $r$.`, R`In steady state, replace the coil by its resistance $r$.`, R`في النظام الدائم عوض الوشيعة بمقاومتها $r$.`),
     L(R`Calcule d’abord le courant de la branche, puis la tension de la bobine.`, R`First compute the branch current, then the coil’s voltage.`, R`احسب أولا تيار الفرع ثم توتر الوشيعة.`)],
    [[L('le courant', 'the current', 'التيار'), L(R`$I=\frac{E}{r+20}=\frac{6}{30}$.`, R`$I=\frac{E}{r+20}=\frac{6}{30}$.`, R`$I=\frac{E}{r+20}=\frac{6}{30}$.`),
      L(R`Valeur ?`, R`Value?`, R`القيمة؟`), L(R`$0{,}2\,\text{A}$.`, R`$0.2\,\text{A}$.`, R`$0{,}2\,\text{A}$.`)],
     [L('la tension de la bobine', 'the coil’s voltage', 'توتر الوشيعة'), L(R`$u_L=rI$ avec $r=10\,\Omega$ ; $L$ n’intervient pas.`, R`$u_L=rI$ with $r=10\,\Omega$; $L$ plays no part.`, R`$u_L=rI$ مع $r=10\,\Omega$؛ $L$ لا يتدخل.`)]],
    M.coil);
  add('l4-m1',
    [L(R`Compare les deux formules terme à terme : quelle grandeur multiplie la dérivée ?`, R`Compare the two formulas term by term: which quantity multiplies the derivative?`, R`قارن العلاقتين حدا بحد: أي مقدار يضرب المشتقة؟`),
     L(R`$i$ joue le rôle de $v$, $u_L$ celui de $F$.`, R`$i$ plays the part of $v$, $u_L$ that of $F$.`, R`$i$ يلعب دور $v$ و$u_L$ دور $F$.`)],
    [[L('l’analogie', 'the analogy', 'التماثل'), L(R`Une grande masse résiste aux changements de vitesse ; une grande $L$ résiste aux changements de courant.`, R`A large mass resists changes of speed; a large $L$ resists changes of current.`, R`الكتلة الكبيرة تقاوم تغيرات السرعة؛ و$L$ الكبيرة تقاوم تغيرات التيار.`),
      L(R`Comment s’appelle cette propriété en mécanique ?`, R`What is this property called in mechanics?`, R`ما اسم هذه الخاصية في الميكانيك؟`), L(R`L’inertie.`, R`Inertia.`, R`القصور الذاتي.`)]],
    M.role);
  add('l4-m2',
    [L(R`Couper un courant en un temps très court : que vaut alors $\left|\frac{di}{dt}\right|$ ?`, R`Cutting a current in a very short time: what is $\left|\frac{di}{dt}\right|$ then?`, R`قطع تيار في مدة قصيرة جدا: ما قيمة $\left|\frac{di}{dt}\right|$ حينئذ؟`),
     L(R`Que fait la bobine face à une variation brutale ?`, R`What does the coil do facing an abrupt change?`, R`ماذا تفعل الوشيعة أمام تغير مفاجئ؟`)],
    [[L('la tension produite', 'the voltage produced', 'التوتر المحدث'), L(R`$|u_L|=L\left|\frac{di}{dt}\right|$ devient très grande quand la durée de coupure tend vers $0$.`, R`$|u_L|=L\left|\frac{di}{dt}\right|$ becomes very large when the cut-off time tends to $0$.`, R`$|u_L|=L\left|\frac{di}{dt}\right|$ يصبح كبيرا جدا عندما تؤول مدة القطع إلى $0$.`),
      L(R`Où apparaît cette tension ?`, R`Where does this voltage appear?`, R`أين يظهر هذا التوتر؟`), L(R`Entre les contacts de l’interrupteur qui s’ouvre.`, R`Across the contacts of the opening switch.`, R`بين ملامسي القاطع الذي يفتح.`)]],
    M.role);
})(window.SUITES);
