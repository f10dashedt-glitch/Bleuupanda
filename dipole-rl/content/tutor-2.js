/* Le dipôle RL · "Je ne comprends pas" tutor help, part 2: l5–l8 (the differential equations).
   Data only; uses S.tutorAdd and S.tutorM from tutor-1.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const add = S.tutorAdd;
  const M = S.tutorM;

  /* ───── l5 ───── */
  add('l5-u2',
    [L(R`Remplace chaque tension de $E=u_L+u_R$ par sa loi.`, R`Replace each voltage in $E=u_L+u_R$ by its law.`, R`عوض كل توتر في $E=u_L+u_R$ بقانونه.`),
     L(R`Loi d’Ohm pour $R$ ; loi de la bobine réelle pour $u_L$.`, R`Ohm’s law for $R$; the real-coil law for $u_L$.`, R`قانون أوم لـ $R$؛ وقانون الوشيعة الحقيقية لـ $u_L$.`)],
    [[L('les deux lois', 'the two laws', 'القانونان'), L(R`$u_R=Ri$ et $u_L=ri+L\frac{di}{dt}$.`, R`$u_R=Ri$ and $u_L=ri+L\frac{di}{dt}$.`, R`$u_R=Ri$ و$u_L=ri+L\frac{di}{dt}$.`),
      L(R`Combien de termes contient $u_L$ ?`, R`How many terms does $u_L$ contain?`, R`كم حدا يحتوي $u_L$؟`), L(R`Deux : un terme résistif et un terme inductif.`, R`Two: a resistive term and an inductive term.`, R`حدين: حد مقاومي وحد تحريضي.`)],
     [L('assembler', 'assemble', 'التجميع'), L(R`Ajoute les trois termes et écris-les égaux à $E$, sans en oublier aucun.`, R`Add the three terms and set them equal to $E$, without leaving any out.`, R`اجمع الحدود الثلاثة واجعلها تساوي $E$ دون نسيان أي حد.`)]],
    M.coil);
  add('l5-u3',
    [L(R`Regroupe les deux termes en $i$ avant d’identifier.`, R`Group the two $i$ terms before identifying.`, R`اجمع الحدين اللذين فيهما $i$ قبل المطابقة.`),
     L(R`$a$ multiplie la dérivée, $b$ multiplie $i$, $c$ est seul à droite.`, R`$a$ multiplies the derivative, $b$ multiplies $i$, $c$ stands alone on the right.`, R`$a$ يضرب المشتقة و$b$ يضرب $i$ و$c$ وحده في اليمين.`)],
    [[L('regrouper', 'group', 'التجميع'), L(R`$ri+Ri=(R+r)\,i$, donc $L\frac{di}{dt}+(R+r)\,i=E$.`, R`$ri+Ri=(R+r)\,i$, so $L\frac{di}{dt}+(R+r)\,i=E$.`, R`$ri+Ri=(R+r)\,i$، إذن $L\frac{di}{dt}+(R+r)\,i=E$.`),
      L(R`Quel coefficient est devant $\frac{di}{dt}$ ?`, R`Which coefficient stands before $\frac{di}{dt}$?`, R`أي معامل يوجد أمام $\frac{di}{dt}$؟`), L(R`L’inductance.`, R`The inductance.`, R`معامل التحريض.`)]],
    M.ode);
  add('l5-a1',
    [L(R`Écris la forme générale $L\frac{di}{dt}+(R+r)\,i=E$, puis remplace.`, R`Write the general form $L\frac{di}{dt}+(R+r)\,i=E$, then substitute.`, R`اكتب الشكل العام $L\frac{di}{dt}+(R+r)\,i=E$ ثم عوض.`),
     L(R`N’oublie pas la résistance interne de la bobine dans $b$.`, R`Do not forget the coil’s internal resistance in $b$.`, R`لا تنس المقاومة الداخلية للوشيعة في $b$.`)],
    [[L('calculer $b$', 'compute $b$', 'حساب $b$'), L(R`$R+r=36+4$.`, R`$R+r=36+4$.`, R`$R+r=36+4$.`),
      L(R`Combien ?`, R`How much?`, R`كم؟`), L(R`$40\,\Omega$.`, R`$40\,\Omega$.`, R`$40\,\Omega$.`)],
     [L('écrire l’équation', 'write the equation', 'كتابة المعادلة'), L(R`$a=L=0{,}2\,\text{H}$, $c=E=12\,\text{V}$ : place les trois nombres.`, R`$a=L=0.2\,\text{H}$, $c=E=12\,\text{V}$: put the three numbers in place.`, R`$a=L=0{,}2\,\text{H}$ و$c=E=12\,\text{V}$: ضع الأعداد الثلاثة في أماكنها.`)]],
    M.ode);
  add('l5-a2',
    [L(R`Divise chacun des trois termes par $40$.`, R`Divide each of the three terms by $40$.`, R`اقسم كل حد من الحدود الثلاثة على $40$.`),
     L(R`Le coefficient de $i$ devient $1$ : c’est la forme « $\tau\frac{di}{dt}+i=I_P$ ».`, R`The coefficient of $i$ becomes $1$: this is the form “$\tau\frac{di}{dt}+i=I_P$”.`, R`يصبح معامل $i$ يساوي $1$: إنه الشكل «$\tau\frac{di}{dt}+i=I_P$».`)],
    [[L('coefficient de la dérivée', 'derivative coefficient', 'معامل المشتقة'), L(R`$\frac{0{,}2}{40}$ : un temps en secondes.`, R`$\frac{0.2}{40}$: a time in seconds.`, R`$\frac{0{,}2}{40}$: زمن بالثانية.`),
      L(R`Valeur ?`, R`Value?`, R`القيمة؟`), L(R`$0{,}005\,\text{s}$.`, R`$0.005\,\text{s}$.`, R`$0{,}005\,\text{s}$.`)],
     [L('second membre', 'right-hand side', 'الطرف الثاني'), L(R`$\frac{12}{40}$ : un courant en ampères, le courant final.`, R`$\frac{12}{40}$: a current in amperes, the final current.`, R`$\frac{12}{40}$: تيار بالأمبير، التيار النهائي.`)]],
    M.ode);
  add('l5-m1',
    [L(R`Tous les termes d’une équation ont la même unité. Quelle est celle de $i$ ?`, R`All the terms of an equation have the same unit. What is that of $i$?`, R`كل حدود المعادلة لها نفس الوحدة. ما وحدة $i$؟`),
     L(R`$\frac{L}{R_T}\cdot\frac{di}{dt}$ doit donc être en ampères.`, R`$\frac{L}{R_T}\cdot\frac{di}{dt}$ must therefore be in amperes.`, R`يجب إذن أن يكون $\frac{L}{R_T}\cdot\frac{di}{dt}$ بالأمبير.`)],
    [[L('unités', 'units', 'الوحدات'), L(R`$\frac{di}{dt}$ est en $\text{A}\cdot\text{s}^{-1}$ : pour obtenir des ampères, il faut multiplier par des secondes.`, R`$\frac{di}{dt}$ is in $\text{A}\cdot\text{s}^{-1}$: to get amperes, multiply by seconds.`, R`$\frac{di}{dt}$ بـ $\text{A}\cdot\text{s}^{-1}$: للحصول على الأمبير يجب الضرب في ثوان.`),
      L(R`Vérifie avec $\text{H}=\Omega\cdot\text{s}$.`, R`Check with $\text{H}=\Omega\cdot\text{s}$.`, R`تحقق بـ $\text{H}=\Omega\cdot\text{s}$.`), L(R`$\frac{\Omega\cdot\text{s}}{\Omega}=\text{s}$.`, R`$\frac{\Omega\cdot\text{s}}{\Omega}=\text{s}$.`, R`$\frac{\Omega\cdot\text{s}}{\Omega}=\text{s}$.`)]],
    M.henry);
  add('l5-m2',
    [L(R`La loi d’additivité contient maintenant trois tensions : $u_L$, $u_{R_1}$ et $u_{R_2}$.`, R`The addition law now has three voltages: $u_L$, $u_{R_1}$ and $u_{R_2}$.`, R`قانون الإضافية يحتوي الآن على ثلاثة توترات: $u_L$ و$u_{R_1}$ و$u_{R_2}$.`),
     L(R`Toutes les résistances parcourues par $i$ s’additionnent dans $b$.`, R`All the resistances carrying $i$ add up in $b$.`, R`كل المقاومات التي يعبرها $i$ تجمع في $b$.`)],
    [[L('résistance totale', 'total resistance', 'المقاومة الكلية'), L(R`$R_T=r+R_1+R_2=10+30+60$.`, R`$R_T=r+R_1+R_2=10+30+60$.`, R`$R_T=r+R_1+R_2=10+30+60$.`),
      L(R`Combien ?`, R`How much?`, R`كم؟`), L(R`$100\,\Omega$.`, R`$100\,\Omega$.`, R`$100\,\Omega$.`)],
     [L('l’équation', 'the equation', 'المعادلة'), L(R`Même forme qu’avant : $a=L=0{,}5$, $b=R_T$, $c=E=10$.`, R`Same form as before: $a=L=0.5$, $b=R_T$, $c=E=10$.`, R`نفس الشكل السابق: $a=L=0{,}5$ و$b=R_T$ و$c=E=10$.`)]],
    M.ode);

  /* ───── l6 ───── */
  add('l6-u2',
    [L(R`Que vaut le courant avant la fermeture ?`, R`What is the current before closing?`, R`ما قيمة التيار قبل الغلق؟`),
     L(R`Le courant d’une bobine peut-il sauter d’une valeur à une autre ?`, R`Can the current in a coil jump from one value to another?`, R`هل يمكن لتيار الوشيعة أن يقفز من قيمة إلى أخرى؟`)],
    [[L('avant', 'before', 'قبل'), L(R`K ouvert : aucun courant, $i(0^-)=0$.`, R`K open: no current, $i(0^-)=0$.`, R`K مفتوح: لا تيار، $i(0^-)=0$.`),
      L(R`Que coûterait un saut de courant ?`, R`What would a current jump cost?`, R`ما ثمن قفزة في التيار؟`), L(R`Une tension $L\frac{di}{dt}$ infinie.`, R`An infinite voltage $L\frac{di}{dt}$.`, R`توتر $L\frac{di}{dt}$ لانهائي.`)]],
    M.cont);
  add('l6-u3',
    [L(R`Que devient $e^{-mt}$ quand $t$ devient très grand ($m>0$) ?`, R`What does $e^{-mt}$ become when $t$ gets very large ($m>0$)?`, R`ماذا يصبح $e^{-mt}$ عندما يصبح $t$ كبيرا جدا ($m>0$)؟`),
     L(R`Il reste alors $i\to B$ : comment s’appelle le courant à la fin ?`, R`Then $i\to B$: what is the current at the end called?`, R`يبقى حينئذ $i\to B$: ما اسم التيار في النهاية؟`)],
    [[L('limite', 'limit', 'النهاية'), L(R`$e^{-mt}\to0$, donc $i\to B$.`, R`$e^{-mt}\to0$, so $i\to B$.`, R`$e^{-mt}\to0$، إذن $i\to B$.`),
      L(R`En régime permanent, que donne l’équation ($\frac{di}{dt}=0$) ?`, R`In steady state, what does the equation give ($\frac{di}{dt}=0$)?`, R`في النظام الدائم، ماذا تعطي المعادلة ($\frac{di}{dt}=0$)؟`), L(R`$R_T\,i=E$.`, R`$R_T\,i=E$.`, R`$R_T\,i=E$.`)]],
    M.sol);
  add('l6-a1',
    [L(R`L’égalité est vraie pour <em>tout</em> $t$ ; $e^{-mt}$ varie mais le reste est constant.`, R`The equality holds for <em>every</em> $t$; $e^{-mt}$ varies but the rest is constant.`, R`المساواة صحيحة <em>لكل</em> $t$؛ $e^{-mt}$ يتغير والباقي ثابت.`),
     L(R`Le facteur qui multiplie $A\,e^{-mt}$ doit donc être nul.`, R`So the factor multiplying $A\,e^{-mt}$ must be zero.`, R`إذن العامل الذي يضرب $A\,e^{-mt}$ يجب أن ينعدم.`)],
    [[L('annuler le facteur', 'set the factor to zero', 'إلغاء العامل'), L(R`$1-\frac{mL}{R_T}=0$ (on suppose $A\neq0$, sinon le courant serait constant).`, R`$1-\frac{mL}{R_T}=0$ (assuming $A\neq0$, otherwise the current would be constant).`, R`$1-\frac{mL}{R_T}=0$ (نفترض $A\neq0$، وإلا لكان التيار ثابتا).`),
      L(R`Isole $m$.`, R`Isolate $m$.`, R`استخرج $m$.`), L(R`$m\,L=R_T$.`, R`$m\,L=R_T$.`, R`$m\,L=R_T$.`)]],
    M.sol);
  add('l6-a2',
    [L(R`Calcule $R_T$, puis $I_P=\frac{E}{R_T}$ et $m=\frac{R_T}{L}$.`, R`Compute $R_T$, then $I_P=\frac{E}{R_T}$ and $m=\frac{R_T}{L}$.`, R`احسب $R_T$ ثم $I_P=\frac{E}{R_T}$ و$m=\frac{R_T}{L}$.`),
     L(R`La forme attendue est $i=I_P\left(1-e^{-mt}\right)$.`, R`The expected form is $i=I_P\left(1-e^{-mt}\right)$.`, R`الشكل المنتظر هو $i=I_P\left(1-e^{-mt}\right)$.`)],
    [[L('courant final', 'final current', 'التيار النهائي'), L(R`$R_T=40\,\Omega$, $I_P=\frac{12}{40}$.`, R`$R_T=40\,\Omega$, $I_P=\frac{12}{40}$.`, R`$R_T=40\,\Omega$ و$I_P=\frac{12}{40}$.`),
      L(R`Valeur ?`, R`Value?`, R`القيمة؟`), L(R`$0{,}3\,\text{A}$.`, R`$0.3\,\text{A}$.`, R`$0{,}3\,\text{A}$.`)],
     [L('coefficient $m$', 'coefficient $m$', 'المعامل $m$'), L(R`$m=\frac{40}{0{,}2}$ en $\text{s}^{-1}$ ; place-le dans l’exponentielle.`, R`$m=\frac{40}{0.2}$ in $\text{s}^{-1}$; put it in the exponential.`, R`$m=\frac{40}{0{,}2}$ بـ $\text{s}^{-1}$؛ ضعه في الأسية.`)]],
    M.sol);
  add('l6-m1',
    [L(R`Calcule $i(0)$ avec la solution de l’élève : $e^{0}=1$.`, R`Compute $i(0)$ with the student’s solution: $e^{0}=1$.`, R`احسب $i(0)$ بحل التلميذ: $e^{0}=1$.`),
     L(R`Compare avec la valeur imposée par la continuité.`, R`Compare with the value required by continuity.`, R`قارن مع القيمة التي يفرضها الاتصال.`)],
    [[L('valeur initiale', 'initial value', 'القيمة البدئية'), L(R`$i(0)=A+B$ avec $A=B=\frac{E}{R_T}$.`, R`$i(0)=A+B$ with $A=B=\frac{E}{R_T}$.`, R`$i(0)=A+B$ مع $A=B=\frac{E}{R_T}$.`),
      L(R`Que devrait valoir $i(0)$ ?`, R`What should $i(0)$ be?`, R`كم يجب أن يكون $i(0)$؟`), L(R`$0$, par continuité.`, R`$0$, by continuity.`, R`$0$ بالاتصال.`)]],
    M.cont);
  add('l6-m2',
    [L(R`Écris $0{,}3\left(1-e^{-t/\tau}\right)=0{,}2$ et isole l’exponentielle.`, R`Write $0.3\left(1-e^{-t/\tau}\right)=0.2$ and isolate the exponential.`, R`اكتب $0{,}3\left(1-e^{-t/\tau}\right)=0{,}2$ واستخرج الأسية.`),
     L(R`Pour sortir $t$ d’une exponentielle, on prend le logarithme népérien.`, R`To get $t$ out of an exponential, take the natural logarithm.`, R`لإخراج $t$ من الأسية نأخذ اللوغاريتم النيبيري.`)],
    [[L('isoler', 'isolate', 'الاستخراج'), L(R`$1-e^{-t/\tau}=\frac23$, donc $e^{-t/\tau}=\frac13$.`, R`$1-e^{-t/\tau}=\frac23$, so $e^{-t/\tau}=\frac13$.`, R`$1-e^{-t/\tau}=\frac23$، إذن $e^{-t/\tau}=\frac13$.`),
      L(R`Applique $\ln$ : que vaut $\frac t\tau$ ?`, R`Apply $\ln$: what is $\frac t\tau$?`, R`طبق $\ln$: ما قيمة $\frac t\tau$؟`), L(R`$\ln3\approx1{,}1$.`, R`$\ln3\approx1.1$.`, R`$\ln3\approx1{,}1$.`)],
     [L('valeur numérique', 'numerical value', 'القيمة العددية'), L(R`Multiplie par $\tau=5\,\text{ms}$.`, R`Multiply by $\tau=5\,\text{ms}$.`, R`اضرب في $\tau=5\,\text{ms}$.`)]],
    L(R`Contrôle : la réponse est un peu plus grande que $\tau$, ce qui est cohérent car $0{,}2\,\text{A}$ dépasse $63\,\%$ de $0{,}3\,\text{A}$.`, R`Check: the answer is a little more than $\tau$, which is consistent since $0.2\,\text{A}$ is more than $63\,\%$ of $0.3\,\text{A}$.`, R`مراقبة: الجواب أكبر قليلا من $\tau$، وهذا منسجم لأن $0{,}2\,\text{A}$ تتجاوز $63\,\%$ من $0{,}3\,\text{A}$.`));

  /* ───── l7 ───── */
  add('l7-u2',
    [L(R`Remplace $t$ par $\tau$ dans $i=I_P\left(1-e^{-t/\tau}\right)$.`, R`Replace $t$ by $\tau$ in $i=I_P\left(1-e^{-t/\tau}\right)$.`, R`عوض $t$ بـ $\tau$ في $i=I_P\left(1-e^{-t/\tau}\right)$.`),
     L(R`$e^{-1}\approx0{,}37$.`, R`$e^{-1}\approx0.37$.`, R`$e^{-1}\approx0{,}37$.`)],
    [[L('calculer', 'compute', 'الحساب'), L(R`$i(\tau)=I_P\left(1-e^{-1}\right)$.`, R`$i(\tau)=I_P\left(1-e^{-1}\right)$.`, R`$i(\tau)=I_P\left(1-e^{-1}\right)$.`),
      L(R`Que vaut $1-0{,}37$ ?`, R`What is $1-0.37$?`, R`كم يساوي $1-0{,}37$؟`), L(R`$0{,}63$.`, R`$0.63$.`, R`$0{,}63$.`)]],
    M.tau);
  add('l7-u3',
    [L(R`La durée du régime transitoire est d’environ $5\tau$.`, R`The transient lasts about $5\tau$.`, R`مدة النظام الانتقالي حوالي $5\tau$.`),
     L(R`Dans $\tau=\frac{L}{R+r}$, $R$ est au numérateur ou au dénominateur ?`, R`In $\tau=\frac{L}{R+r}$, is $R$ in the numerator or the denominator?`, R`في $\tau=\frac{L}{R+r}$، هل $R$ في البسط أم في المقام؟`)],
    [[L('sens de variation', 'direction of change', 'منحى التغير'), L(R`Un dénominateur plus petit donne une fraction plus grande.`, R`A smaller denominator gives a larger fraction.`, R`مقام أصغر يعطي كسرا أكبر.`),
      L(R`Pour allonger $\tau$, faut-il un dénominateur plus grand ou plus petit ?`, R`To lengthen $\tau$, should the denominator be larger or smaller?`, R`لتطويل $\tau$، هل يجب مقام أكبر أم أصغر؟`), L(R`Plus petit.`, R`Smaller.`, R`أصغر.`)]],
    M.tau);
  add('l7-a1',
    [L(R`$\tau=\frac{L}{R+r}$ : calcule d’abord $R+r$.`, R`$\tau=\frac{L}{R+r}$: compute $R+r$ first.`, R`$\tau=\frac{L}{R+r}$: احسب أولا $R+r$.`),
     L(R`Le résultat est en secondes ; convertis en ms.`, R`The result is in seconds; convert to ms.`, R`النتيجة بالثانية؛ حولها إلى ms.`)],
    [[L('résistance totale', 'total resistance', 'المقاومة الكلية'), L(R`$R+r=40\,\Omega$.`, R`$R+r=40\,\Omega$.`, R`$R+r=40\,\Omega$.`),
      L(R`Que vaut $\frac{0{,}2}{40}$ ?`, R`What is $\frac{0.2}{40}$?`, R`كم يساوي $\frac{0{,}2}{40}$؟`), L(R`$5\times10^{-3}\,\text{s}$.`, R`$5\times10^{-3}\,\text{s}$.`, R`$5\times10^{-3}\,\text{s}$.`)]],
    M.tau);
  add('l7-a2',
    [L(R`Calcule $63\,\%$ de la valeur finale $60\,\text{mA}$.`, R`Compute $63\,\%$ of the final value $60\,\text{mA}$.`, R`احسب $63\,\%$ من القيمة النهائية $60\,\text{mA}$.`),
     L(R`Cherche à quel instant la courbe atteint cette valeur.`, R`Find when the curve reaches that value.`, R`ابحث متى يبلغ المنحنى هذه القيمة.`)],
    [[L('valeur à $\\tau$', 'value at $\\tau$', 'القيمة عند $\\tau$'), L(R`$0{,}63\times60\approx38\,\text{mA}$.`, R`$0.63\times60\approx38\,\text{mA}$.`, R`$0{,}63\times60\approx38\,\text{mA}$.`),
      L(R`L’énoncé donne-t-il cet instant ?`, R`Does the statement give that instant?`, R`هل يعطي النص هذه اللحظة؟`), L(R`Oui : la courbe passe par $38\,\text{mA}$ à l’instant indiqué.`, R`Yes: the curve passes through $38\,\text{mA}$ at the given time.`, R`نعم: يمر المنحنى من $38\,\text{mA}$ في اللحظة المعطاة.`)]],
    M.tau);
  add('l7-m1',
    [L(R`À $t=0$, $i=0$ : que reste-t-il de $L\frac{di}{dt}+R_T\,i=E$ ?`, R`At $t=0$, $i=0$: what is left of $L\frac{di}{dt}+R_T\,i=E$?`, R`عند $t=0$ يكون $i=0$: ماذا يبقى من $L\frac{di}{dt}+R_T\,i=E$؟`),
     L(R`Le terme qui contient $R_T$ disparaît.`, R`The term containing $R_T$ disappears.`, R`الحد الذي يحتوي $R_T$ يختفي.`)],
    [[L('équation à l’origine', 'equation at the origin', 'المعادلة عند الأصل'), L(R`$L\frac{di}{dt}(0)=E$, donc $\frac{di}{dt}(0)=\frac EL$.`, R`$L\frac{di}{dt}(0)=E$, so $\frac{di}{dt}(0)=\frac EL$.`, R`$L\frac{di}{dt}(0)=E$، إذن $\frac{di}{dt}(0)=\frac EL$.`),
      L(R`Calcule $\frac{6}{0{,}1}$.`, R`Compute $\frac{6}{0.1}$.`, R`احسب $\frac{6}{0{,}1}$.`), L(R`$60$.`, R`$60$.`, R`$60$.`)],
     [L('autre vérification', 'another check', 'تحقق آخر'), L(R`La pente à l’origine vaut aussi $\frac{I_P}{\tau}=\frac{E/R_T}{L/R_T}$ : $R_T$ se simplifie.`, R`The slope at the origin is also $\frac{I_P}{\tau}=\frac{E/R_T}{L/R_T}$: $R_T$ cancels.`, R`الميل عند الأصل يساوي أيضا $\frac{I_P}{\tau}=\frac{E/R_T}{L/R_T}$: $R_T$ تختزل.`)]],
    M.tau);
  add('l7-m2',
    [L(R`Calcule l’ancienne et la nouvelle valeur de $R_T=R+r$.`, R`Compute the old and new values of $R_T=R+r$.`, R`احسب القيمة القديمة والجديدة لـ $R_T=R+r$.`),
     L(R`$\tau$ et $I_P$ ont tous deux $R_T$ au dénominateur ; la pente $\frac EL$ ne contient pas $R_T$.`, R`$\tau$ and $I_P$ both have $R_T$ in the denominator; the slope $\frac EL$ does not contain $R_T$.`, R`$\tau$ و$I_P$ كلاهما فيه $R_T$ في المقام؛ والميل $\frac EL$ لا يحتوي $R_T$.`)],
    [[L('résistance totale', 'total resistance', 'المقاومة الكلية'), L(R`Avant : $90+10$ ; après : $190+10$.`, R`Before: $90+10$; after: $190+10$.`, R`قبل: $90+10$؛ بعد: $190+10$.`),
      L(R`Par combien $R_T$ est-elle multipliée ?`, R`By how much is $R_T$ multiplied?`, R`في كم تضرب $R_T$؟`), L(R`Par $2$.`, R`By $2$.`, R`في $2$.`)],
     [L('conséquences', 'consequences', 'النتائج'), L(R`Une grandeur en $\frac{1}{R_T}$ est divisée par le même facteur ; une grandeur sans $R_T$ ne change pas.`, R`A quantity in $\frac{1}{R_T}$ is divided by the same factor; a quantity without $R_T$ does not change.`, R`مقدار بدلالة $\frac{1}{R_T}$ يقسم على نفس العامل؛ ومقدار لا يحتوي $R_T$ لا يتغير.`)]],
    M.tau);

  /* ───── l8 ───── */
  add('l8-u2',
    [L(R`Quelle loi relie $u_L$, $u_R$ et $E$ à chaque instant ?`, R`Which law links $u_L$, $u_R$ and $E$ at every instant?`, R`أي قانون يربط $u_L$ و$u_R$ و$E$ في كل لحظة؟`),
     L(R`Exprime $u_R$ avec $u_L$, puis utilise $u_R=Ri$.`, R`Express $u_R$ with $u_L$, then use $u_R=Ri$.`, R`عبر عن $u_R$ بدلالة $u_L$ ثم استعمل $u_R=Ri$.`)],
    [[L('additivité', 'addition law', 'الإضافية'), L(R`$E=u_L+u_R$, donc $u_R=E-u_L$.`, R`$E=u_L+u_R$, so $u_R=E-u_L$.`, R`$E=u_L+u_R$، إذن $u_R=E-u_L$.`),
      L(R`Et avec la loi d’Ohm ?`, R`And with Ohm’s law?`, R`وبقانون أوم؟`), L(R`$Ri=E-u_L$ ; il reste à diviser par $R$.`, R`$Ri=E-u_L$; it remains to divide by $R$.`, R`$Ri=E-u_L$؛ يبقى القسمة على $R$.`)]],
    M.ode);
  add('l8-u3',
    [L(R`Exprime $u_L$ en fonction de $i$ seulement.`, R`Express $u_L$ in terms of $i$ only.`, R`عبر عن $u_L$ بدلالة $i$ فقط.`),
     L(R`Si $i$ contient $e^{-t/\tau}$, que contient $E-Ri$ ?`, R`If $i$ contains $e^{-t/\tau}$, what does $E-Ri$ contain?`, R`إذا احتوى $i$ على $e^{-t/\tau}$، فعلى ماذا يحتوي $E-Ri$؟`)],
    [[L('relation affine', 'affine relation', 'علاقة تآلفية'), L(R`$u_L=E-Ri$ : on multiplie $i$ par une constante et on ajoute une constante.`, R`$u_L=E-Ri$: $i$ is multiplied by a constant and a constant is added.`, R`$u_L=E-Ri$: نضرب $i$ في ثابتة ونضيف ثابتة.`),
      L(R`Ces opérations changent-elles l’exposant $-\frac t\tau$ ?`, R`Do these operations change the exponent $-\frac t\tau$?`, R`هل تغير هذه العمليات الأس $-\frac t\tau$؟`), L(R`Non.`, R`No.`, R`لا.`)]],
    L(R`Sens physique : $\tau$ décrit la « lenteur » du circuit tout entier. Toutes les grandeurs du circuit évoluent au même rythme ; seules leurs valeurs initiales et finales diffèrent.`, R`Physical meaning: $\tau$ describes how “slow” the whole circuit is. Every quantity of the circuit changes at the same pace; only their initial and final values differ.`, R`المعنى الفيزيائي: $\tau$ تصف «بطء» الدارة كلها. كل مقادير الدارة تتطور بنفس الإيقاع؛ وتختلف فقط قيمها البدئية والنهائية.`));
  add('l8-a1',
    [L(R`Dérive le numérateur $E-u_L$ : que vaut la dérivée de $E$ ?`, R`Differentiate the numerator $E-u_L$: what is the derivative of $E$?`, R`اشتق البسط $E-u_L$: ما مشتقة $E$؟`),
     L(R`$R$ est constante : elle reste au dénominateur.`, R`$R$ is constant: it stays in the denominator.`, R`$R$ ثابتة: تبقى في المقام.`)],
    [[L('dériver terme à terme', 'differentiate term by term', 'الاشتقاق حدا بحد'), L(R`$\frac{dE}{dt}=0$ et la dérivée de $-u_L$ est $-\frac{du_L}{dt}$.`, R`$\frac{dE}{dt}=0$ and the derivative of $-u_L$ is $-\frac{du_L}{dt}$.`, R`$\frac{dE}{dt}=0$ ومشتقة $-u_L$ هي $-\frac{du_L}{dt}$.`),
      L(R`Quel signe porte le résultat ?`, R`What sign does the result carry?`, R`ما إشارة النتيجة؟`), L(R`Un signe moins.`, R`A minus sign.`, R`إشارة سالبة.`)]],
    M.ode);
  add('l8-a2',
    [L(R`Remplace $i=\frac{E-u_L}{R}$ et $\frac{di}{dt}=-\frac1R\frac{du_L}{dt}$ dans $u_L=ri+L\frac{di}{dt}$.`, R`Substitute $i=\frac{E-u_L}{R}$ and $\frac{di}{dt}=-\frac1R\frac{du_L}{dt}$ into $u_L=ri+L\frac{di}{dt}$.`, R`عوض $i=\frac{E-u_L}{R}$ و$\frac{di}{dt}=-\frac1R\frac{du_L}{dt}$ في $u_L=ri+L\frac{di}{dt}$.`),
     L(R`Multiplie tout par $R$, puis mets tous les termes en $u_L$ à gauche.`, R`Multiply everything by $R$, then move all the $u_L$ terms to the left.`, R`اضرب الكل في $R$ ثم انقل كل الحدود التي فيها $u_L$ إلى اليسار.`)],
    [[L('remplacer', 'substitute', 'التعويض'), L(R`$u_L=\frac{r(E-u_L)}{R}-\frac LR\frac{du_L}{dt}$.`, R`$u_L=\frac{r(E-u_L)}{R}-\frac LR\frac{du_L}{dt}$.`, R`$u_L=\frac{r(E-u_L)}{R}-\frac LR\frac{du_L}{dt}$.`),
      L(R`Après multiplication par $R$ ?`, R`After multiplying by $R$?`, R`بعد الضرب في $R$؟`), L(R`$Ru_L=rE-ru_L-L\frac{du_L}{dt}$.`, R`$Ru_L=rE-ru_L-L\frac{du_L}{dt}$.`, R`$Ru_L=rE-ru_L-L\frac{du_L}{dt}$.`)],
     [L('ranger', 'tidy up', 'الترتيب'), L(R`Passe $-ru_L$ et $-L\frac{du_L}{dt}$ à gauche : les deux termes en $u_L$ se regroupent, $rE$ reste seul à droite.`, R`Move $-ru_L$ and $-L\frac{du_L}{dt}$ to the left: the two $u_L$ terms combine, $rE$ stays alone on the right.`, R`انقل $-ru_L$ و$-L\frac{du_L}{dt}$ إلى اليسار: يجتمع الحدان اللذان فيهما $u_L$ ويبقى $rE$ وحده في اليمين.`)]],
    M.ode);
  add('l8-m1',
    [L(R`Lis $a$, $b$, $c$ dans l’équation.`, R`Read $a$, $b$, $c$ from the equation.`, R`اقرأ $a$ و$b$ و$c$ في المعادلة.`),
     L(R`$\tau=\frac ab$ et valeur finale $=\frac cb$.`, R`$\tau=\frac ab$ and final value $=\frac cb$.`, R`$\tau=\frac ab$ والقيمة النهائية $=\frac cb$.`)],
    [[L('constante de temps', 'time constant', 'ثابتة الزمن'), L(R`$\frac{0{,}1}{100}=10^{-3}\,\text{s}$.`, R`$\frac{0.1}{100}=10^{-3}\,\text{s}$.`, R`$\frac{0{,}1}{100}=10^{-3}\,\text{s}$.`),
      L(R`Et $\frac{60}{100}$ ?`, R`And $\frac{60}{100}$?`, R`و$\frac{60}{100}$؟`), L(R`$0{,}6$, en volts.`, R`$0.6$, in volts.`, R`$0{,}6$ بالفولط.`)],
     [L('interpréter', 'interpret', 'التأويل'), L(R`Cette valeur finale est $rI_P$ : la tension du fil de la bobine en régime permanent.`, R`This final value is $rI_P$: the voltage of the coil’s wire in steady state.`, R`هذه القيمة النهائية هي $rI_P$: توتر سلك الوشيعة في النظام الدائم.`)]],
    M.ode);
  add('l8-m2',
    [L(R`Avec $r=0$, que devient le second membre $rE$ ?`, R`With $r=0$, what does the right-hand side $rE$ become?`, R`مع $r=0$ ماذا يصبح الطرف الثاني $rE$؟`),
     L(R`La solution d’une équation sans second membre est $Ke^{-t/\tau}$ ; $K$ vient de $u_L(0)$.`, R`The solution of an equation with zero right-hand side is $Ke^{-t/\tau}$; $K$ comes from $u_L(0)$.`, R`حل معادلة طرفها الثاني منعدم هو $Ke^{-t/\tau}$؛ و$K$ يأتي من $u_L(0)$.`)],
    [[L('équation', 'equation', 'المعادلة'), L(R`$L\frac{du_L}{dt}+Ru_L=0$ ; divise par $R$.`, R`$L\frac{du_L}{dt}+Ru_L=0$; divide by $R$.`, R`$L\frac{du_L}{dt}+Ru_L=0$؛ اقسم على $R$.`),
      L(R`Que vaut $u_L(0)$ ?`, R`What is $u_L(0)$?`, R`ما قيمة $u_L(0)$؟`), L(R`$E$, car $i(0)=0$ donne $u_R(0)=0$.`, R`$E$, because $i(0)=0$ gives $u_R(0)=0$.`, R`$E$، لأن $i(0)=0$ يعطي $u_R(0)=0$.`)]],
    M.cont);
})(window.SUITES);
