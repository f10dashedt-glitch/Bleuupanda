/* Le dipôle RL · "Je ne comprends pas" tutor help, part 3: l9–l12 (curves, finding τ, breaking the current).
   Data only; uses S.tutorAdd and S.tutorM from tutor-1.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const add = S.tutorAdd;
  const M = S.tutorM;

  /* ───── l9 ───── */
  add('l9-u2',
    [L(R`En régime permanent, que devient la bobine ?`, R`In steady state, what does the coil become?`, R`في النظام الدائم، ماذا تصبح الوشيعة؟`),
     L(R`Quel courant la traverse alors ?`, R`What current flows through it then?`, R`ما التيار الذي يعبرها حينئذ؟`)],
    [[L('modèle', 'model', 'النموذج'), L(R`$\frac{di}{dt}=0$ : la bobine se réduit à sa résistance $r$.`, R`$\frac{di}{dt}=0$: the coil reduces to its resistance $r$.`, R`$\frac{di}{dt}=0$: تقتصر الوشيعة على مقاومتها $r$.`),
      L(R`Que vaut le courant ?`, R`What is the current?`, R`ما قيمة التيار؟`), L(R`$I_P=\frac{E}{R_T}$.`, R`$I_P=\frac{E}{R_T}$.`, R`$I_P=\frac{E}{R_T}$.`)],
     [L('tension', 'voltage', 'التوتر'), L(R`Applique la loi d’Ohm à $r$ avec ce courant.`, R`Apply Ohm’s law to $r$ with that current.`, R`طبق قانون أوم على $r$ بهذا التيار.`)]],
    M.coil);
  add('l9-u3',
    [L(R`Que vaut $i$ à $t=0$ ? Et donc $u_R=Ri$ ?`, R`What is $i$ at $t=0$? So what is $u_R=Ri$?`, R`ما قيمة $i$ عند $t=0$؟ وبالتالي $u_R=Ri$؟`),
     L(R`Laquelle des deux courbes part de $0$ ?`, R`Which of the two curves starts at $0$?`, R`أي المنحنيين ينطلق من $0$؟`)],
    [[L('valeur initiale', 'initial value', 'القيمة البدئية'), L(R`Par continuité, $i(0)=0$, donc $u_R(0)=0$.`, R`By continuity, $i(0)=0$, so $u_R(0)=0$.`, R`بالاتصال $i(0)=0$، إذن $u_R(0)=0$.`),
      L(R`Et ensuite ?`, R`And then?`, R`وبعد ذلك؟`), L(R`$u_R$ suit $i$, qui augmente vers $I_P$.`, R`$u_R$ follows $i$, which increases towards $I_P$.`, R`$u_R$ يتبع $i$ الذي يتزايد نحو $I_P$.`)]],
    M.cont);
  add('l9-a1',
    [L(R`Calcule d’abord $I_P=\frac{E}{R+r}$.`, R`First compute $I_P=\frac{E}{R+r}$.`, R`احسب أولا $I_P=\frac{E}{R+r}$.`),
     L(R`En régime permanent : $u_R=RI_P$ et $u_L=rI_P$.`, R`In steady state: $u_R=RI_P$ and $u_L=rI_P$.`, R`في النظام الدائم: $u_R=RI_P$ و$u_L=rI_P$.`)],
    [[L('courant', 'current', 'التيار'), L(R`$I_P=\frac{6}{210}$.`, R`$I_P=\frac{6}{210}$.`, R`$I_P=\frac{6}{210}$.`),
      L(R`Valeur en mA ?`, R`Value in mA?`, R`القيمة بـ mA؟`), L(R`Environ $28{,}6\,\text{mA}$.`, R`About $28.6\,\text{mA}$.`, R`حوالي $28{,}6\,\text{mA}$.`)],
     [L('partage de $E$', 'sharing of $E$', 'توزيع $E$'), L(R`Multiplie par $200$ puis par $10$ ; vérifie que la somme redonne $6\,\text{V}$.`, R`Multiply by $200$ then by $10$; check that the sum gives back $6\,\text{V}$.`, R`اضرب في $200$ ثم في $10$؛ تحقق أن المجموع يعطي $6\,\text{V}$.`)]],
    M.curves);
  add('l9-a2',
    [L(R`Utilise $u_L=\frac{rE}{R_T}+\frac{RE}{R_T}e^{-t/\tau}$ avec $t=\tau$.`, R`Use $u_L=\frac{rE}{R_T}+\frac{RE}{R_T}e^{-t/\tau}$ with $t=\tau$.`, R`استعمل $u_L=\frac{rE}{R_T}+\frac{RE}{R_T}e^{-t/\tau}$ مع $t=\tau$.`),
     L(R`Calcule séparément la partie constante et la partie exponentielle.`, R`Compute the constant part and the exponential part separately.`, R`احسب الجزء الثابت والجزء الأسي على حدة.`)],
    [[L('les deux coefficients', 'the two coefficients', 'المعاملان'), L(R`$\frac{rE}{R_T}=\frac{60}{100}$ et $\frac{RE}{R_T}=\frac{540}{100}$.`, R`$\frac{rE}{R_T}=\frac{60}{100}$ and $\frac{RE}{R_T}=\frac{540}{100}$.`, R`$\frac{rE}{R_T}=\frac{60}{100}$ و$\frac{RE}{R_T}=\frac{540}{100}$.`),
      L(R`Que vaut $5{,}4\,e^{-1}$ ?`, R`What is $5.4\,e^{-1}$?`, R`كم يساوي $5{,}4\,e^{-1}$؟`), L(R`Environ $1{,}99$.`, R`About $1.99$.`, R`حوالي $1{,}99$.`)],
     [L('additionner', 'add', 'الجمع'), L(R`Ajoute la partie constante ; contrôle avec $u_R(\tau)=0{,}63\times5{,}4$.`, R`Add the constant part; check with $u_R(\tau)=0.63\times5.4$.`, R`أضف الجزء الثابت؛ وتحقق بـ $u_R(\tau)=0{,}63\times5{,}4$.`)]],
    M.tau);
  add('l9-m1',
    [L(R`Pars de $u_L=E-Ri$ et remplace $i$ par son expression.`, R`Start from $u_L=E-Ri$ and replace $i$ by its expression.`, R`انطلق من $u_L=E-Ri$ وعوض $i$ بتعبيره.`),
     L(R`Contrôle ta réponse avec deux valeurs : $u_L(0)$ et $u_L(\infty)$.`, R`Check your answer with two values: $u_L(0)$ and $u_L(\infty)$.`, R`راقب جوابك بقيمتين: $u_L(0)$ و$u_L(\infty)$.`)],
    [[L('développer', 'expand', 'النشر'), L(R`$u_L=E-\frac{RE}{R_T}+\frac{RE}{R_T}e^{-t/\tau}$.`, R`$u_L=E-\frac{RE}{R_T}+\frac{RE}{R_T}e^{-t/\tau}$.`, R`$u_L=E-\frac{RE}{R_T}+\frac{RE}{R_T}e^{-t/\tau}$.`),
      L(R`Simplifie $E-\frac{RE}{R_T}$.`, R`Simplify $E-\frac{RE}{R_T}$.`, R`بسط $E-\frac{RE}{R_T}$.`), L(R`$\frac{(R_T-R)E}{R_T}$, avec $R_T-R=r$.`, R`$\frac{(R_T-R)E}{R_T}$, with $R_T-R=r$.`, R`$\frac{(R_T-R)E}{R_T}$ مع $R_T-R=r$.`)],
     [L('contrôler', 'check', 'المراقبة'), L(R`À $t=0$ on doit trouver $E$ ; à l’infini, $rI_P$.`, R`At $t=0$ you must get $E$; at infinity, $rI_P$.`, R`عند $t=0$ يجب أن نجد $E$؛ وفي اللانهاية $rI_P$.`)]],
    M.cont);
  add('l9-m2',
    [L(R`La tension de $R$ en régime permanent vaut $E-u_{L,\infty}$.`, R`The resistor’s steady-state voltage is $E-u_{L,\infty}$.`, R`توتر $R$ في النظام الدائم يساوي $E-u_{L,\infty}$.`),
     L(R`Avec $R$ connue, tu trouves $I_P$, puis $r=\frac{u_{L,\infty}}{I_P}$.`, R`With $R$ known you find $I_P$, then $r=\frac{u_{L,\infty}}{I_P}$.`, R`بمعرفة $R$ تجد $I_P$ ثم $r=\frac{u_{L,\infty}}{I_P}$.`)],
    [[L('tension de $R$', 'voltage of $R$', 'توتر $R$'), L(R`$6-0{,}6=5{,}4\,\text{V}$.`, R`$6-0.6=5.4\,\text{V}$.`, R`$6-0{,}6=5{,}4\,\text{V}$.`),
      L(R`Courant $I_P$ ?`, R`Current $I_P$?`, R`التيار $I_P$؟`), L(R`$\frac{5{,}4}{90}=0{,}06\,\text{A}$.`, R`$\frac{5.4}{90}=0.06\,\text{A}$.`, R`$\frac{5{,}4}{90}=0{,}06\,\text{A}$.`)],
     [L('résistance de la bobine', 'coil resistance', 'مقاومة الوشيعة'), L(R`Divise $0{,}6$ par $0{,}06$.`, R`Divide $0.6$ by $0.06$.`, R`اقسم $0{,}6$ على $0{,}06$.`)]],
    M.curves);

  /* ───── l10 ───── */
  add('l10-u2',
    [L(R`Repère $a$ (devant la dérivée) et $b$ (devant $i$).`, R`Spot $a$ (before the derivative) and $b$ (before $i$).`, R`حدد $a$ (أمام المشتقة) و$b$ (أمام $i$).`),
     L(R`$\tau=\frac ab$, et un temps se donne en secondes ou en millisecondes.`, R`$\tau=\frac ab$, and a time is given in seconds or milliseconds.`, R`$\tau=\frac ab$، والزمن يعطى بالثانية أو بالميلي ثانية.`)],
    [[L('lire', 'read', 'القراءة'), L(R`$a=0{,}02$ et $b=4$.`, R`$a=0.02$ and $b=4$.`, R`$a=0{,}02$ و$b=4$.`),
      L(R`$\frac{0{,}02}{4}$ en secondes ?`, R`$\frac{0.02}{4}$ in seconds?`, R`$\frac{0{,}02}{4}$ بالثانية؟`), L(R`$0{,}005\,\text{s}$.`, R`$0.005\,\text{s}$.`, R`$0{,}005\,\text{s}$.`)]],
    M.ode);
  add('l10-u3',
    [L(R`En régime permanent, le courant ne varie plus : $\frac{di}{dt}=0$.`, R`In steady state the current no longer changes: $\frac{di}{dt}=0$.`, R`في النظام الدائم لم يعد التيار يتغير: $\frac{di}{dt}=0$.`),
     L(R`Que reste-t-il de l’équation ?`, R`What is left of the equation?`, R`ماذا يبقى من المعادلة؟`)],
    [[L('simplifier', 'simplify', 'التبسيط'), L(R`$4\,i_\infty=1{,}2$.`, R`$4\,i_\infty=1.2$.`, R`$4\,i_\infty=1{,}2$.`),
      L(R`Isole $i_\infty$.`, R`Isolate $i_\infty$.`, R`استخرج $i_\infty$.`), L(R`$\frac{1{,}2}{4}$, en ampères.`, R`$\frac{1.2}{4}$, in amperes.`, R`$\frac{1{,}2}{4}$ بالأمبير.`)]],
    M.ode);
  add('l10-a1',
    [L(R`Avant de lire $a$, $b$, $c$, range l’équation : dérivée et $i$ du même côté.`, R`Before reading $a$, $b$, $c$, tidy the equation: derivative and $i$ on the same side.`, R`قبل قراءة $a$ و$b$ و$c$ رتب المعادلة: المشتقة و$i$ في نفس الطرف.`),
     L(R`Passer $-200\,i$ de l’autre côté change son signe.`, R`Moving $-200\,i$ to the other side changes its sign.`, R`نقل $-200\,i$ إلى الطرف الآخر يغير إشارته.`)],
    [[L('ranger', 'tidy up', 'الترتيب'), L(R`$\frac{di}{dt}+200\,i=30$.`, R`$\frac{di}{dt}+200\,i=30$.`, R`$\frac{di}{dt}+200\,i=30$.`),
      L(R`Que valent $a$, $b$, $c$ ?`, R`What are $a$, $b$, $c$?`, R`ما قيم $a$ و$b$ و$c$؟`), L(R`$1$, $200$ et $30$.`, R`$1$, $200$ and $30$.`, R`$1$ و$200$ و$30$.`)],
     [L('appliquer la règle', 'apply the rule', 'تطبيق القاعدة'), L(R`Calcule $\frac ab$ et $\frac cb$.`, R`Compute $\frac ab$ and $\frac cb$.`, R`احسب $\frac ab$ و$\frac cb$.`)]],
    M.ode);
  add('l10-a2',
    [L(R`La règle $\tau=\frac ab$, $y_\infty=\frac cb$ vaut pour n’importe quelle grandeur $y$.`, R`The rule $\tau=\frac ab$, $y_\infty=\frac cb$ works for any quantity $y$.`, R`القاعدة $\tau=\frac ab$ و$y_\infty=\frac cb$ صالحة لأي مقدار $y$.`),
     L(R`Ici $y=u_L$ : la valeur finale est donc une tension.`, R`Here $y=u_L$: the final value is therefore a voltage.`, R`هنا $y=u_L$: القيمة النهائية إذن توتر.`)],
    [[L('constante de temps', 'time constant', 'ثابتة الزمن'), L(R`$\frac{0{,}05}{25}$ en secondes.`, R`$\frac{0.05}{25}$ in seconds.`, R`$\frac{0{,}05}{25}$ بالثانية.`),
      L(R`Valeur ?`, R`Value?`, R`القيمة؟`), L(R`$0{,}002\,\text{s}$.`, R`$0.002\,\text{s}$.`, R`$0{,}002\,\text{s}$.`)],
     [L('valeur finale', 'final value', 'القيمة النهائية'), L(R`$\frac{12{,}5}{25}$, en volts.`, R`$\frac{12.5}{25}$, in volts.`, R`$\frac{12{,}5}{25}$ بالفولط.`)]],
    M.ode);
  add('l10-m1',
    [L(R`Identifie $L$, $R_T$ et $E$ grâce à la forme $L\frac{di}{dt}+R_Ti=E$.`, R`Identify $L$, $R_T$ and $E$ from the form $L\frac{di}{dt}+R_Ti=E$.`, R`حدد $L$ و$R_T$ و$E$ بفضل الشكل $L\frac{di}{dt}+R_Ti=E$.`),
     L(R`$\tau=\frac{L}{R_T}$ et $I_P=\frac{E}{R_T}$ : on divise toujours par $b$.`, R`$\tau=\frac{L}{R_T}$ and $I_P=\frac{E}{R_T}$: always divide by $b$.`, R`$\tau=\frac{L}{R_T}$ و$I_P=\frac{E}{R_T}$: نقسم دائما على $b$.`)],
    [[L('identifier', 'identify', 'المطابقة'), L(R`$L=0{,}5\,\text{H}$, $R_T=125\,\Omega$, $E=6\,\text{V}$.`, R`$L=0.5\,\text{H}$, $R_T=125\,\Omega$, $E=6\,\text{V}$.`, R`$L=0{,}5\,\text{H}$ و$R_T=125\,\Omega$ و$E=6\,\text{V}$.`),
      L(R`$\frac{0{,}5}{125}$ en secondes ?`, R`$\frac{0.5}{125}$ in seconds?`, R`$\frac{0{,}5}{125}$ بالثانية؟`), L(R`$0{,}004\,\text{s}$.`, R`$0.004\,\text{s}$.`, R`$0{,}004\,\text{s}$.`)],
     [L('courant final', 'final current', 'التيار النهائي'), L(R`$\frac{6}{125}$ A, à convertir en mA.`, R`$\frac{6}{125}$ A, to convert to mA.`, R`$\frac{6}{125}$ A، يحول إلى mA.`)]],
    M.ode);
  add('l10-m2',
    [L(R`L’équation est « à l’envers » : mets le terme en $\frac{di}{dt}$ du côté de $i$.`, R`The equation is “backwards”: move the $\frac{di}{dt}$ term to the side of $i$.`, R`المعادلة «مقلوبة»: انقل الحد $\frac{di}{dt}$ إلى جهة $i$.`),
     L(R`Une constante de temps est toujours positive.`, R`A time constant is always positive.`, R`ثابتة الزمن موجبة دائما.`)],
    [[L('ranger', 'tidy up', 'الترتيب'), L(R`$5\times10^{-3}\,\frac{di}{dt}+i=0{,}3$.`, R`$5\times10^{-3}\,\frac{di}{dt}+i=0.3$.`, R`$5\times10^{-3}\,\frac{di}{dt}+i=0{,}3$.`),
      L(R`Que vaut $b$ ?`, R`What is $b$?`, R`ما قيمة $b$؟`), L(R`$1$ : $\tau$ est directement le coefficient de la dérivée.`, R`$1$: $\tau$ is directly the derivative’s coefficient.`, R`$1$: $\tau$ هي مباشرة معامل المشتقة.`)]],
    M.ode);

  /* ───── l11 ───── */
  add('l11-u2',
    [L(R`À l’ouverture de K, le courant de la bobine peut-il s’annuler instantanément ?`, R`When K opens, can the coil’s current drop to zero instantly?`, R`عند فتح K، هل يمكن لتيار الوشيعة أن ينعدم لحظيا؟`),
     L(R`Il lui faut un chemin pour continuer à circuler.`, R`It needs a path to keep flowing.`, R`يحتاج إلى مسار ليستمر في المرور.`)],
    [[L('sans diode', 'without a diode', 'بدون صمام'), L(R`Le circuit est ouvert : $\frac{di}{dt}$ énorme, donc tension énorme.`, R`The circuit is open: huge $\frac{di}{dt}$, hence huge voltage.`, R`الدارة مفتوحة: $\frac{di}{dt}$ ضخم، إذن توتر ضخم.`),
      L(R`Avec la diode ?`, R`With the diode?`, R`مع الصمام؟`), L(R`Le courant tourne dans la boucle {bobine, $R$, diode} et décroît exponentiellement.`, R`The current flows round the loop {coil, $R$, diode} and decays exponentially.`, R`يدور التيار في الحلقة {الوشيعة، $R$، الصمام} ويتناقص أسيا.`)]],
    M.brk);
  add('l11-u3',
    [L(R`Une diode ne conduit que dans un sens.`, R`A diode conducts in one direction only.`, R`الصمام يمرر في منحى واحد فقط.`),
     L(R`Comment est-elle branchée par rapport au générateur ?`, R`How is it connected relative to the generator?`, R`كيف هو مركب بالنسبة للمولد؟`)],
    [[L('polarisation', 'biasing', 'الاستقطاب'), L(R`Montée en sens inverse, la tension du générateur la polarise en sens bloquant.`, R`Reverse-connected, the generator’s voltage biases it in its blocking direction.`, R`مركب في المنحى المعاكس، يستقطبه توتر المولد في منحى الانسداد.`),
      L(R`Quand devient-elle passante ?`, R`When does it conduct?`, R`متى يصبح موصلا؟`), L(R`Après l’ouverture, quand la bobine impose le courant.`, R`After opening, when the coil drives the current.`, R`بعد الفتح، عندما تفرض الوشيعة التيار.`)]],
    M.brk);
  add('l11-a1',
    [L(R`Avant l’ouverture, le régime permanent est établi.`, R`Before opening, the steady state is reached.`, R`قبل الفتح يكون النظام الدائم قد أقيم.`),
     L(R`Le courant juste après est le même que juste avant (continuité).`, R`The current just after equals the current just before (continuity).`, R`التيار مباشرة بعد يساوي التيار مباشرة قبل (الاتصال).`)],
    [[L('régime permanent', 'steady state', 'النظام الدائم'), L(R`$I_0=\frac{E}{R+r}$ avec $R+r=50\,\Omega$.`, R`$I_0=\frac{E}{R+r}$ with $R+r=50\,\Omega$.`, R`$I_0=\frac{E}{R+r}$ مع $R+r=50\,\Omega$.`),
      L(R`Calcule $\frac{12}{50}$.`, R`Compute $\frac{12}{50}$.`, R`احسب $\frac{12}{50}$.`), L(R`En ampères : $0{,}24$.`, R`In amperes: $0.24$.`, R`بالأمبير: $0{,}24$.`)]],
    M.cont);
  add('l11-a2',
    [L(R`Pendant la rupture, $i=I_0e^{-t/\tau}$ : remplace $t$ par $2\tau$.`, R`During the break, $i=I_0e^{-t/\tau}$: replace $t$ by $2\tau$.`, R`أثناء الانقطاع $i=I_0e^{-t/\tau}$: عوض $t$ بـ $2\tau$.`),
     L(R`$e^{-2}\approx0{,}135$.`, R`$e^{-2}\approx0.135$.`, R`$e^{-2}\approx0{,}135$.`)],
    [[L('remplacer', 'substitute', 'التعويض'), L(R`$i(2\tau)=0{,}24\,e^{-2}$.`, R`$i(2\tau)=0.24\,e^{-2}$.`, R`$i(2\tau)=0{,}24\,e^{-2}$.`),
      L(R`Valeur en A ?`, R`Value in A?`, R`القيمة بـ A؟`), L(R`Environ $0{,}0325$.`, R`About $0.0325$.`, R`حوالي $0{,}0325$.`)]],
    M.tau);
  add('l11-m1',
    [L(R`Remplace $i=Ae^{-mt}+B$ dans $L\frac{di}{dt}+R_Ti=0$.`, R`Substitute $i=Ae^{-mt}+B$ into $L\frac{di}{dt}+R_Ti=0$.`, R`عوض $i=Ae^{-mt}+B$ في $L\frac{di}{dt}+R_Ti=0$.`),
     L(R`Le second membre est nul : que doit valoir le terme constant ?`, R`The right-hand side is zero: what must the constant term be?`, R`الطرف الثاني منعدم: كم يجب أن يكون الحد الثابت؟`)],
    [[L('remplacer', 'substitute', 'التعويض'), L(R`$Ae^{-mt}(R_T-Lm)+R_TB=0$ pour tout $t$.`, R`$Ae^{-mt}(R_T-Lm)+R_TB=0$ for every $t$.`, R`$Ae^{-mt}(R_T-Lm)+R_TB=0$ لكل $t$.`),
      L(R`Ce qui donne $m$ et $B$ ?`, R`Which gives $m$ and $B$?`, R`مما يعطي $m$ و$B$؟`), L(R`$R_T-Lm=0$ et $R_TB=0$.`, R`$R_T-Lm=0$ and $R_TB=0$.`, R`$R_T-Lm=0$ و$R_TB=0$.`)],
     [L('condition initiale', 'initial condition', 'الشرط البدئي'), L(R`$i(0)=A+B=I_0$ : déduis $A$.`, R`$i(0)=A+B=I_0$: deduce $A$.`, R`$i(0)=A+B=I_0$: استنتج $A$.`)]],
    M.sol);
  add('l11-m2',
    [L(R`Écris $I_0e^{-t/\tau}=0{,}1\,I_0$ et simplifie par $I_0$.`, R`Write $I_0e^{-t/\tau}=0.1\,I_0$ and cancel $I_0$.`, R`اكتب $I_0e^{-t/\tau}=0{,}1\,I_0$ واختزل $I_0$.`),
     L(R`Prends le logarithme : $\ln(0{,}1)=-\ln10$.`, R`Take the logarithm: $\ln(0.1)=-\ln10$.`, R`خذ اللوغاريتم: $\ln(0{,}1)=-\ln10$.`)],
    [[L('isoler', 'isolate', 'الاستخراج'), L(R`$e^{-t/\tau}=0{,}1$ donc $-\frac t\tau=-\ln10$.`, R`$e^{-t/\tau}=0.1$ so $-\frac t\tau=-\ln10$.`, R`$e^{-t/\tau}=0{,}1$ إذن $-\frac t\tau=-\ln10$.`),
      L(R`Que vaut $\ln10$ ?`, R`What is $\ln10$?`, R`كم يساوي $\ln10$؟`), L(R`Environ $2{,}3$.`, R`About $2.3$.`, R`حوالي $2{,}3$.`)]],
    M.tau);

  /* ───── l12 ───── */
  add('l12-u2',
    [L(R`Juste avant l’ouverture : régime permanent, que vaut $u_L$ ?`, R`Just before opening: steady state, what is $u_L$?`, R`مباشرة قبل الفتح: نظام دائم، ما قيمة $u_L$؟`),
     L(R`Juste après : la boucle impose $u_L=-u_R$, avec $i=I_0$.`, R`Just after: the loop forces $u_L=-u_R$, with $i=I_0$.`, R`مباشرة بعد: الحلقة تفرض $u_L=-u_R$ مع $i=I_0$.`)],
    [[L('avant', 'before', 'قبل'), L(R`$\frac{di}{dt}=0$ donc $u_L=rI_0$.`, R`$\frac{di}{dt}=0$ so $u_L=rI_0$.`, R`$\frac{di}{dt}=0$ إذن $u_L=rI_0$.`),
      L(R`Après ?`, R`After?`, R`بعد؟`), L(R`$u_L=-RI_0$ : le signe et la valeur changent d’un coup.`, R`$u_L=-RI_0$: sign and value change at once.`, R`$u_L=-RI_0$: تتغير الإشارة والقيمة فجأة.`)]],
    M.cont);
  add('l12-u3',
    [L(R`Pars de $i+\frac{L}{R_T}\frac{di}{dt}=0$ et remplace $i=\frac{u_R}{R}$.`, R`Start from $i+\frac{L}{R_T}\frac{di}{dt}=0$ and replace $i=\frac{u_R}{R}$.`, R`انطلق من $i+\frac{L}{R_T}\frac{di}{dt}=0$ وعوض $i=\frac{u_R}{R}$.`),
     L(R`Multiplie ensuite par $R$ ; le second membre reste nul.`, R`Then multiply by $R$; the right-hand side stays zero.`, R`اضرب بعد ذلك في $R$؛ ويبقى الطرف الثاني منعدما.`)],
    [[L('remplacer', 'substitute', 'التعويض'), L(R`$\frac{u_R}{R}+\frac{L}{R_T}\cdot\frac1R\frac{du_R}{dt}=0$.`, R`$\frac{u_R}{R}+\frac{L}{R_T}\cdot\frac1R\frac{du_R}{dt}=0$.`, R`$\frac{u_R}{R}+\frac{L}{R_T}\cdot\frac1R\frac{du_R}{dt}=0$.`),
      L(R`Multiplier par $R$ change-t-il le second membre ?`, R`Does multiplying by $R$ change the right-hand side?`, R`هل يغير الضرب في $R$ الطرف الثاني؟`), L(R`Non : $0\times R=0$.`, R`No: $0\times R=0$.`, R`لا: $0\times R=0$.`)]],
    M.brk);
  add('l12-a1',
    [L(R`Calcule $I_0=\frac{E}{R+r}$.`, R`Compute $I_0=\frac{E}{R+r}$.`, R`احسب $I_0=\frac{E}{R+r}$.`),
     L(R`Juste après l’ouverture, $u_L=-u_R=-RI_0$.`, R`Just after opening, $u_L=-u_R=-RI_0$.`, R`مباشرة بعد الفتح $u_L=-u_R=-RI_0$.`)],
    [[L('courant', 'current', 'التيار'), L(R`$I_0=\frac{12}{50}=0{,}24\,\text{A}$.`, R`$I_0=\frac{12}{50}=0.24\,\text{A}$.`, R`$I_0=\frac{12}{50}=0{,}24\,\text{A}$.`),
      L(R`Que vaut $RI_0$ ?`, R`What is $RI_0$?`, R`ما قيمة $RI_0$؟`), L(R`$45\times0{,}24=10{,}8\,\text{V}$.`, R`$45\times0.24=10.8\,\text{V}$.`, R`$45\times0{,}24=10{,}8\,\text{V}$.`)],
     [L('signe', 'sign', 'الإشارة'), L(R`N’oublie pas le signe imposé par $u_L=-u_R$.`, R`Do not forget the sign imposed by $u_L=-u_R$.`, R`لا تنس الإشارة التي يفرضها $u_L=-u_R$.`)]],
    M.brk);
  add('l12-a2',
    [L(R`Le produit $Be^{-t/\tau}\left(1-\frac{L}{R_T\tau}\right)$ est nul pour tout $t$. Quel facteur peut s’annuler ?`, R`The product $Be^{-t/\tau}\left(1-\frac{L}{R_T\tau}\right)$ is zero for every $t$. Which factor can vanish?`, R`الجداء $Be^{-t/\tau}\left(1-\frac{L}{R_T\tau}\right)$ منعدم لكل $t$. أي عامل يمكن أن ينعدم؟`),
     L(R`Une exponentielle n’est jamais nulle ; $B=0$ contredirait $u_R(0)=RI_0$.`, R`An exponential is never zero; $B=0$ would contradict $u_R(0)=RI_0$.`, R`الأسية لا تنعدم أبدا؛ و$B=0$ يناقض $u_R(0)=RI_0$.`)],
    [[L('annuler le facteur', 'set the factor to zero', 'إلغاء العامل'), L(R`$1-\frac{L}{R_T\tau}=0$ ; isole $\tau$.`, R`$1-\frac{L}{R_T\tau}=0$; isolate $\tau$.`, R`$1-\frac{L}{R_T\tau}=0$؛ استخرج $\tau$.`),
      L(R`$B$ apparaît-il dans cette condition ?`, R`Does $B$ appear in that condition?`, R`هل يظهر $B$ في هذا الشرط؟`), L(R`Non : il faut une autre information pour le trouver.`, R`No: another piece of information is needed to find it.`, R`لا: نحتاج معلومة أخرى لإيجاده.`)]],
    M.sol);
  add('l12-m1',
    [L(R`$B$ est la valeur de $u_R$ à $t=0$ : remplace $t=0$ dans $Be^{-t/\tau}$.`, R`$B$ is the value of $u_R$ at $t=0$: put $t=0$ in $Be^{-t/\tau}$.`, R`$B$ هي قيمة $u_R$ عند $t=0$: ضع $t=0$ في $Be^{-t/\tau}$.`),
     L(R`Le courant est continu : à $t=0^+$ il vaut encore $I_0$.`, R`The current is continuous: at $t=0^+$ it is still $I_0$.`, R`التيار متصل: عند $t=0^+$ ما زال يساوي $I_0$.`)],
    [[L('valeur initiale', 'initial value', 'القيمة البدئية'), L(R`$u_R(0)=RI_0=R\cdot\frac{E}{R_T}$.`, R`$u_R(0)=RI_0=R\cdot\frac{E}{R_T}$.`, R`$u_R(0)=RI_0=R\cdot\frac{E}{R_T}$.`),
      L(R`Calcule $\frac{45\times12}{50}$.`, R`Compute $\frac{45\times12}{50}$.`, R`احسب $\frac{45\times12}{50}$.`), L(R`$10{,}8$.`, R`$10.8$.`, R`$10{,}8$.`)]],
    M.cont);
  add('l12-m2',
    [L(R`Dans $\tau=\frac{L}{R+r}$, que fait une augmentation de $R$ ?`, R`In $\tau=\frac{L}{R+r}$, what does a larger $R$ do?`, R`في $\tau=\frac{L}{R+r}$، ماذا تفعل زيادة $R$؟`),
     L(R`Et dans $|u_L(0^+)|=RI_0$, à $I_0$ fixé ?`, R`And in $|u_L(0^+)|=RI_0$, with $I_0$ fixed?`, R`وفي $|u_L(0^+)|=RI_0$ مع تثبيت $I_0$؟`)],
    [[L('constante de temps', 'time constant', 'ثابتة الزمن'), L(R`$R$ est au dénominateur : $\tau$ diminue, la rupture est plus rapide.`, R`$R$ is in the denominator: $\tau$ decreases, the break is faster.`, R`$R$ في المقام: تنقص $\tau$ ويصبح الانقطاع أسرع.`),
      L(R`Et la tension initiale ?`, R`And the initial voltage?`, R`والتوتر البدئي؟`), L(R`Proportionnelle à $R$ : elle augmente.`, R`Proportional to $R$: it increases.`, R`يتناسب مع $R$: يزداد.`)]],
    L(R`Sens physique : faire chuter un courant plus vite exige une tension plus grande. À la limite $R\to\infty$ (pas de diode, circuit ouvert), la tension devient énorme : c’est l’étincelle de rupture.`, R`Physical meaning: making a current fall faster requires a larger voltage. In the limit $R\to\infty$ (no diode, open circuit) the voltage becomes enormous: that is the breaking spark.`, R`المعنى الفيزيائي: جعل التيار ينزل أسرع يتطلب توترا أكبر. في الحالة الحدية $R\to\infty$ (بدون صمام، دارة مفتوحة) يصبح التوتر ضخما: إنها شرارة الانقطاع.`));
})(window.SUITES);
