/* La dérivabilité · "Je ne comprends pas" tutor help, part 3: d9–d11 (Rolle, mean value theorem, monotonicity).
   Uses S.tutorAdd from tutor-1.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const add = S.tutorAdd;
  const M = {
    hyp: L(R`Méthode : avant d’appliquer un théorème, cocher ses trois hypothèses une par une (continuité sur le fermé, dérivabilité sur l’ouvert, et la condition propre au théorème).`, R`Method: before applying a theorem, tick its three hypotheses one by one (continuity on the closed interval, differentiability on the open one, and the theorem’s own condition).`, R`طريقة: قبل تطبيق مبرهنة، نتحقق من فرضياتها الثلاث واحدة واحدة (الاتصال على المجال المغلق، قابلية الاشتقاق على المفتوح، والشرط الخاص بالمبرهنة).`),
    var: L(R`Méthode : dériver, factoriser $f'$, dresser son tableau de signes, puis en déduire le tableau de variations.`, R`Method: differentiate, factor $f'$, build its sign chart, then deduce the variation table.`, R`طريقة: نشتق، نعمل $f'$، ننجز جدول إشارتها، ثم نستنتج جدول التغيرات.`)
  };

  /* ───── d9 ───── */
  add('d9-u2',
    [L(R`Trois hypothèses : continue sur $[-1,1]$, dérivable sur $]-1,1[$, $f(-1)=f(1)$.`, R`Three hypotheses: continuous on $[-1,1]$, differentiable on $]-1,1[$, $f(-1)=f(1)$.`, R`ثلاث فرضيات: متصلة على $[-1,1]$، قابلة للاشتقاق على $]-1,1[$، $f(-1)=f(1)$.`),
     L(R`Teste chaque fonction : souvent une seule hypothèse tombe.`, R`Test each function: often just one hypothesis fails.`, R`اختبر كل دالة: غالبا تسقط فرضية واحدة فقط.`)],
    [[L('valeurs aux bornes', 'endpoint values', 'القيم في الطرفين'), L(R`Une fonction strictement monotone comme $x^3$ ne peut pas avoir $f(-1)=f(1)$.`, R`A strictly monotonic function like $x^3$ cannot have $f(-1)=f(1)$.`, R`دالة رتيبة قطعا مثل $x^3$ لا يمكن أن تحقق $f(-1)=f(1)$.`),
      L(R`$|x|$ et $\frac1x$ : quelle hypothèse échoue pour chacune ?`, R`$|x|$ and $\frac1x$: which hypothesis fails for each?`, R`$|x|$ و$\frac1x$: أي فرضية تسقط لكل منهما؟`), L(R`$|x|$ n’est pas dérivable en $0$ ; $\frac1x$ n’est même pas définie en $0$.`, R`$|x|$ is not differentiable at $0$; $\frac1x$ is not even defined at $0$.`, R`$|x|$ غير قابلة للاشتقاق في $0$؛ و$\frac1x$ غير معرفة أصلا في $0$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Garde la fonction polynôme paire : elle coche les trois cases.`, R`Keep the even polynomial: it ticks all three boxes.`, R`احتفظ بالدالة الحدودية الزوجية: تحقق الشروط الثلاثة.`)]],
    M.hyp);
  add('d9-u3',
    [L(R`Vérifie d’abord $f(1)=f(3)$, puis résous $f'(c)=0$.`, R`First check $f(1)=f(3)$, then solve $f'(c)=0$.`, R`تحقق أولا من $f(1)=f(3)$، ثم حل $f'(c)=0$.`),
     L(R`$f'(x)=2x-4$.`, R`$f'(x)=2x-4$.`, R`$f'(x)=2x-4$.`)],
    [[L('les bornes', 'the endpoints', 'الطرفان'), L(R`$f(1)=1-4+3$ et $f(3)=9-12+3$.`, R`$f(1)=1-4+3$ and $f(3)=9-12+3$.`, R`$f(1)=1-4+3$ و$f(3)=9-12+3$.`),
      L(R`Sont-elles égales ?`, R`Are they equal?`, R`هل هما متساويتان؟`), L(R`Oui, les deux sont nulles.`, R`Yes, both are zero.`, R`نعم، كلاهما منعدم.`)],
     [L('résoudre', 'solve', 'الحل'), L(R`Résous $2c-4=0$ et vérifie que la solution est bien dans $]1,3[$.`, R`Solve $2c-4=0$ and check the solution lies in $]1,3[$.`, R`حل $2c-4=0$ وتحقق أن الحل ينتمي إلى $]1,3[$.`)]]);
  add('d9-a1',
    [L(R`$f(0)=f(1)=0$ : Rolle s’applique. Résous $f'(c)=0$.`, R`$f(0)=f(1)=0$: Rolle applies. Solve $f'(c)=0$.`, R`$f(0)=f(1)=0$: مبرهنة رول تطبق. حل $f'(c)=0$.`),
     L(R`$f'(x)=3x^2-1$ ; garde la solution qui est dans $]0,1[$.`, R`$f'(x)=3x^2-1$; keep the solution lying in $]0,1[$.`, R`$f'(x)=3x^2-1$؛ احتفظ بالحل الذي ينتمي إلى $]0,1[$.`)],
    [[L('résoudre', 'solve', 'الحل'), L(R`$3c^2=1\iff c^2=\frac13$.`, R`$3c^2=1\iff c^2=\frac13$.`, R`$3c^2=1\iff c^2=\frac13$.`),
      L(R`Laquelle des deux racines est positive ?`, R`Which of the two roots is positive?`, R`أي الجذرين موجب؟`), L(R`$\frac{1}{\sqrt3}$.`, R`$\frac{1}{\sqrt3}$.`, R`$\frac{1}{\sqrt3}$.`)],
     [L('rendre rationnel', 'rationalise', 'جعل المقام جذريا'), L(R`Multiplie numérateur et dénominateur par $\sqrt3$.`, R`Multiply top and bottom by $\sqrt3$.`, R`اضرب البسط والمقام في $\sqrt3$.`)]]);
  add('d9-a2',
    [L(R`Range les racines : $a_1< a_2< a_3< a_4$. Applique Rolle sur chaque intervalle $[a_i,a_{i+1}]$.`, R`Order the roots: $a_1< a_2< a_3< a_4$. Apply Rolle on each interval $[a_i,a_{i+1}]$.`, R`رتب الجذور: $a_1< a_2< a_3< a_4$. طبق رول على كل مجال $[a_i,a_{i+1}]$.`),
     L(R`Chaque intervalle fournit une racine de $P'$, et ces intervalles ouverts sont disjoints.`, R`Each interval gives a root of $P'$, and these open intervals are disjoint.`, R`كل مجال يعطي جذرا لـ $P'$، وهذه المجالات المفتوحة منفصلة.`)],
    [[L('compter les intervalles', 'count the intervals', 'عد المجالات'), L(R`Entre quatre points consécutifs, il y a des « trous » entre voisins.`, R`Between four consecutive points there are gaps between neighbours.`, R`بين أربع نقط متتالية توجد فجوات بين المتجاورات.`),
      L(R`Combien d’intervalles $[a_i,a_{i+1}]$ ?`, R`How many intervals $[a_i,a_{i+1}]$?`, R`كم عدد المجالات $[a_i,a_{i+1}]$؟`), L(R`Un de moins que le nombre de racines.`, R`One fewer than the number of roots.`, R`واحد أقل من عدد الجذور.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Des racines dans des intervalles disjoints sont distinctes. Le degré de $P'$ (trois) confirme qu’on ne peut pas en avoir plus.`, R`Roots in disjoint intervals are distinct. The degree of $P'$ (three) confirms there cannot be more.`, R`الجذور في مجالات منفصلة متمايزة. ودرجة $P'$ (ثلاثة) تؤكد أنه لا يمكن أن تكون أكثر.`)]]);
  add('d9-m1',
    [L(R`Un théorème n’est jamais contredit si une de ses hypothèses est fausse.`, R`A theorem is never contradicted if one of its hypotheses fails.`, R`المبرهنة لا تتناقض أبدا إذا سقطت إحدى فرضياتها.`),
     L(R`Coche les trois hypothèses pour $|x|$ sur $[-1,1]$.`, R`Tick the three hypotheses for $|x|$ on $[-1,1]$.`, R`تحقق من الفرضيات الثلاث لـ $|x|$ على $[-1,1]$.`)],
    [[L('continuité', 'continuity', 'الاتصال'), L(R`$|x|$ est continue partout.`, R`$|x|$ is continuous everywhere.`, R`$|x|$ متصلة في كل مكان.`),
      L(R`Et la dérivabilité sur $]-1,1[$ ?`, R`And differentiability on $]-1,1[$?`, R`وماذا عن قابلية الاشتقاق على $]-1,1[$؟`), L(R`Elle échoue en un point : nombres dérivés $-1$ et $1$.`, R`It fails at one point: one-sided derivatives $-1$ and $1$.`, R`تسقط في نقطة واحدة: العددان المشتقان $-1$ و$1$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Le point anguleux est exactement là où Rolle aurait placé $c$.`, R`The corner is exactly where Rolle would have put $c$.`, R`النقطة الزاوية هي بالضبط حيث كانت رول ستضع $c$.`)]],
    M.hyp);
  add('d9-m2',
    [L(R`Raisonne par l’absurde : suppose deux solutions $a< b$.`, R`Argue by contradiction: suppose two solutions $a< b$.`, R`استدل بالخلف: افترض حلين $a< b$.`),
     L(R`Alors $f(a)=f(b)=0$ avec $f(x)=x^3+3x-1$ : Rolle s’applique sur $[a,b]$.`, R`Then $f(a)=f(b)=0$ with $f(x)=x^3+3x-1$: Rolle applies on $[a,b]$.`, R`إذن $f(a)=f(b)=0$ مع $f(x)=x^3+3x-1$: رول تطبق على $[a,b]$.`)],
    [[L('dériver', 'differentiate', 'الاشتقاق'), L(R`$f'(x)=3x^2+3$.`, R`$f'(x)=3x^2+3$.`, R`$f'(x)=3x^2+3$.`),
      L(R`$f'$ peut-elle s’annuler ?`, R`Can $f'$ vanish?`, R`هل يمكن أن تنعدم $f'$؟`), L(R`Non : $3x^2+3\ge3>0$.`, R`No: $3x^2+3\ge3>0$.`, R`لا: $3x^2+3\ge3>0$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Le $c$ promis par Rolle ne peut pas exister : l’hypothèse de départ est fausse.`, R`The $c$ promised by Rolle cannot exist: the starting assumption is false.`, R`العدد $c$ الذي تضمنه رول لا يمكن أن يوجد: الافتراض الأولي خاطئ.`)]]);

  /* ───── d10 ───── */
  add('d10-u2',
    [L(R`Calcule le taux moyen $\frac{f(3)-f(1)}{3-1}$, puis cherche où la pente instantanée lui est égale.`, R`Compute the average rate $\frac{f(3)-f(1)}{3-1}$, then find where the instantaneous slope equals it.`, R`احسب المعدل المتوسط $\frac{f(3)-f(1)}{3-1}$، ثم ابحث أين يساويه الميل اللحظي.`),
     L(R`$f'(c)=2c$.`, R`$f'(c)=2c$.`, R`$f'(c)=2c$.`)],
    [[L('taux moyen', 'average rate', 'المعدل المتوسط'), L(R`$\frac{9-1}{2}$.`, R`$\frac{9-1}{2}$.`, R`$\frac{9-1}{2}$.`),
      L(R`Que vaut ce taux ?`, R`What is this rate?`, R`كم يساوي هذا المعدل؟`), L(R`Quatre.`, R`Four.`, R`أربعة.`)],
     [L('résoudre', 'solve', 'الحل'), L(R`Résous $2c=4$ et vérifie $c\in\,]1,3[$.`, R`Solve $2c=4$ and check $c\in\,]1,3[$.`, R`حل $2c=4$ وتحقق من $c\in\,]1,3[$.`)]]);
  add('d10-u3',
    [L(R`Inégalité des accroissements finis sur $[0,3]$ : $m(b-a)\le f(b)-f(a)\le M(b-a)$.`, R`Mean value inequality on $[0,3]$: $m(b-a)\le f(b)-f(a)\le M(b-a)$.`, R`متفاوتة التزايدات المنتهية على $[0,3]$: $m(b-a)\le f(b)-f(a)\le M(b-a)$.`),
     L(R`Ici $m=1$, $M=2$, $b-a=3$. N’oublie pas d’ajouter $f(0)$ à la fin.`, R`Here $m=1$, $M=2$, $b-a=3$. Remember to add $f(0)$ at the end.`, R`هنا $m=1$ و$M=2$ و$b-a=3$. لا تنس إضافة $f(0)$ في النهاية.`)],
    [[L('encadrer l’accroissement', 'bound the increase', 'تأطير التزايد'), L(R`$1\times3\le f(3)-f(0)\le2\times3$.`, R`$1\times3\le f(3)-f(0)\le2\times3$.`, R`$1\times3\le f(3)-f(0)\le2\times3$.`),
      L(R`Que vaut $f(0)$ ?`, R`What is $f(0)$?`, R`ما قيمة $f(0)$؟`), L(R`$1$.`, R`$1$.`, R`$1$.`)],
     [L('ajouter', 'add', 'الإضافة'), L(R`Ajoute $f(0)$ aux deux bornes.`, R`Add $f(0)$ to both bounds.`, R`أضف $f(0)$ إلى الحدين.`)]]);
  add('d10-a1',
    [L(R`Le corollaire : si $|f'|\le k$ sur l’intervalle, alors $|f(x)-f(y)|\le k|x-y|$.`, R`The corollary: if $|f'|\le k$ on the interval, then $|f(x)-f(y)|\le k|x-y|$.`, R`النتيجة: إذا كان $|f'|\le k$ على المجال فإن $|f(x)-f(y)|\le k|x-y|$.`),
     L(R`Cherche le maximum de $\frac{1}{2\sqrt x}$ sur $[1,4]$ : la fonction est décroissante.`, R`Find the maximum of $\frac{1}{2\sqrt x}$ on $[1,4]$: the function is decreasing.`, R`ابحث عن قيمة $\frac{1}{2\sqrt x}$ القصوى على $[1,4]$: الدالة تناقصية.`)],
    [[L('le maximum', 'the maximum', 'القيمة القصوى'), L(R`Une fonction décroissante atteint son maximum à la borne gauche.`, R`A decreasing function reaches its maximum at the left endpoint.`, R`الدالة التناقصية تبلغ قيمتها القصوى في الطرف الأيسر.`),
      L(R`Que vaut $\frac{1}{2\sqrt1}$ ?`, R`What is $\frac{1}{2\sqrt1}$?`, R`ما قيمة $\frac{1}{2\sqrt1}$؟`), L(R`Un demi.`, R`One half.`, R`النصف.`)],
     [L('meilleure constante', 'best constant', 'أفضل ثابتة'), L(R`Une constante plus petite échouerait pour $x,y$ proches de $1$, où le taux vaut presque ce maximum.`, R`A smaller constant would fail for $x,y$ near $1$, where the rate is almost that maximum.`, R`ثابتة أصغر ستفشل من أجل $x,y$ قريبين من $1$، حيث المعدل يقارب هذه القيمة القصوى.`)]]);
  add('d10-a2',
    [L(R`TAF : $\sqrt{101}-\sqrt{100}=(101-100)\,f'(c)=\frac{1}{2\sqrt c}$ avec $100< c<101$.`, R`MVT: $\sqrt{101}-\sqrt{100}=(101-100)\,f'(c)=\frac{1}{2\sqrt c}$ with $100< c<101$.`, R`ت.ت.م: $\sqrt{101}-\sqrt{100}=(101-100)\,f'(c)=\frac{1}{2\sqrt c}$ مع $100< c<101$.`),
     L(R`Encadre $\frac{1}{2\sqrt c}$ : attention, la fonction $c\mapsto\frac{1}{2\sqrt c}$ est décroissante.`, R`Bound $\frac{1}{2\sqrt c}$: careful, $c\mapsto\frac{1}{2\sqrt c}$ is decreasing.`, R`أطّر $\frac{1}{2\sqrt c}$: انتبه، الدالة $c\mapsto\frac{1}{2\sqrt c}$ تناقصية.`)],
    [[L('encadrer $\\sqrt c$', 'bound $\\sqrt c$', 'تأطير $\\sqrt c$'), L(R`$10<\sqrt c<\sqrt{101}$.`, R`$10<\sqrt c<\sqrt{101}$.`, R`$10<\sqrt c<\sqrt{101}$.`),
      L(R`En passant à l’inverse, que deviennent les inégalités ?`, R`Taking reciprocals, what happens to the inequalities?`, R`عند القلب، ماذا يحدث للمتفاوتات؟`), L(R`Elles changent de sens.`, R`They reverse.`, R`ينعكس اتجاهها.`)],
     [L('assembler', 'put together', 'التجميع'), L(R`La plus petite borne contient $\sqrt{101}$, la plus grande contient $10$.`, R`The lower bound contains $\sqrt{101}$, the upper one contains $10$.`, R`الحد الأدنى يحتوي $\sqrt{101}$ والأعلى يحتوي $10$.`)]]);
  add('d10-m1',
    [L(R`TAF sur $[0,x]$ : $\arctan x-\arctan0=x\cdot\frac{1}{1+c^2}$ avec $0< c< x$.`, R`MVT on $[0,x]$: $\arctan x-\arctan0=x\cdot\frac{1}{1+c^2}$ with $0< c< x$.`, R`ت.ت.م على $[0,x]$: $\arctan x-\arctan0=x\cdot\frac{1}{1+c^2}$ مع $0< c< x$.`),
     L(R`Encadre $\frac{1}{1+c^2}$ en utilisant $0< c< x$.`, R`Bound $\frac{1}{1+c^2}$ using $0< c< x$.`, R`أطّر $\frac{1}{1+c^2}$ باستعمال $0< c< x$.`)],
    [[L('encadrer', 'bound', 'التأطير'), L(R`$1< 1+c^2< 1+x^2$.`, R`$1< 1+c^2< 1+x^2$.`, R`$1< 1+c^2< 1+x^2$.`),
      L(R`Encadrement de $\frac{1}{1+c^2}$ ?`, R`Bounds for $\frac{1}{1+c^2}$?`, R`تأطير $\frac{1}{1+c^2}$؟`), L(R`$\frac{1}{1+x^2}<\frac{1}{1+c^2}< 1$.`, R`$\frac{1}{1+x^2}<\frac{1}{1+c^2}< 1$.`, R`$\frac{1}{1+x^2}<\frac{1}{1+c^2}< 1$.`)],
     [L('multiplier', 'multiply', 'الضرب'), L(R`Multiplie par $x>0$ (le sens est conservé).`, R`Multiply by $x>0$ (the direction is kept).`, R`اضرب في $x>0$ (يحفظ الاتجاه).`)]]);
  add('d10-m2',
    [L(R`Applique le corollaire entre $u_n$ et $\ell$ : $|f(u_n)-f(\ell)|\le\frac12|u_n-\ell|$.`, R`Apply the corollary between $u_n$ and $\ell$: $|f(u_n)-f(\ell)|\le\frac12|u_n-\ell|$.`, R`طبق النتيجة بين $u_n$ و$\ell$: $|f(u_n)-f(\ell)|\le\frac12|u_n-\ell|$.`),
     L(R`$f(u_n)=u_{n+1}$ et $f(\ell)=\ell$ ; puis récurrence.`, R`$f(u_n)=u_{n+1}$ and $f(\ell)=\ell$; then induction.`, R`$f(u_n)=u_{n+1}$ و$f(\ell)=\ell$؛ ثم الترجع.`)],
    [[L('une étape', 'one step', 'خطوة واحدة'), L(R`$|u_{n+1}-\ell|\le\frac12|u_n-\ell|$ (valable car $u_n\in I$).`, R`$|u_{n+1}-\ell|\le\frac12|u_n-\ell|$ (valid because $u_n\in I$).`, R`$|u_{n+1}-\ell|\le\frac12|u_n-\ell|$ (صالحة لأن $u_n\in I$).`),
      L(R`Après $n$ étapes, combien de facteurs $\frac12$ ?`, R`After $n$ steps, how many factors $\frac12$?`, R`بعد $n$ خطوة، كم عاملا $\frac12$؟`), L(R`$n$ facteurs.`, R`$n$ factors.`, R`$n$ عاملا.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Utilise $|u_0-\ell|\le1$ pour terminer.`, R`Use $|u_0-\ell|\le1$ to finish.`, R`استعمل $|u_0-\ell|\le1$ للإنهاء.`)]]);

  /* ───── d11 ───── */
  add('d11-u2',
    [L(R`Le théorème « $f'>0$ ⇒ croissante » est énoncé sur un <strong>intervalle</strong>. $\mathbb{R}^*$ en est-il un ?`, R`The theorem “$f'>0$ ⇒ increasing” is stated on an <strong>interval</strong>. Is $\mathbb{R}^*$ one?`, R`المبرهنة «$f'>0$ ⇒ تزايدية» تنص على <strong>مجال</strong>. هل $\mathbb{R}^*$ مجال؟`),
     L(R`Teste deux valeurs de part et d’autre de $0$.`, R`Test two values on either side of $0$.`, R`جرب قيمتين من جهتي $0$.`)],
    [[L('contre-exemple', 'counterexample', 'مثال مضاد'), L(R`Prends $-1$ et $1$.`, R`Take $-1$ and $1$.`, R`خذ $-1$ و$1$.`),
      L(R`Que valent $f(-1)$ et $f(1)$ ?`, R`What are $f(-1)$ and $f(1)$?`, R`ما قيمتا $f(-1)$ و$f(1)$؟`), L(R`$1$ et $-1$.`, R`$1$ and $-1$.`, R`$1$ و$-1$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`L’ordre est inversé : $f$ est croissante sur chaque intervalle séparément, pas sur la réunion.`, R`The order is reversed: $f$ is increasing on each interval separately, not on the union.`, R`الترتيب انعكس: $f$ تزايدية على كل مجال على حدة، لا على الاتحاد.`)]],
    L(R`À retenir : le théorème ne vaut que sur un intervalle.`, R`Remember: the theorem only holds on an interval.`, R`تذكر: المبرهنة لا تصح إلا على مجال.`));
  add('d11-u3',
    [L(R`$f'(x)=3x^2-3=3(x-1)(x+1)$.`, R`$f'(x)=3x^2-3=3(x-1)(x+1)$.`, R`$f'(x)=3x^2-3=3(x-1)(x+1)$.`),
     L(R`Un trinôme est du signe de son coefficient dominant à l’extérieur des racines.`, R`A trinomial has the sign of its leading coefficient outside its roots.`, R`ثلاثية الحدود لها إشارة معاملها الرئيسي خارج الجذرين.`)],
    [[L('signe', 'sign', 'الإشارة'), L(R`Racines $-1$ et $1$, coefficient $3>0$.`, R`Roots $-1$ and $1$, coefficient $3>0$.`, R`الجذران $-1$ و$1$، المعامل $3>0$.`),
      L(R`Où $f'$ est-elle négative ?`, R`Where is $f'$ negative?`, R`أين تكون $f'$ سالبة؟`), L(R`Entre les racines.`, R`Between the roots.`, R`بين الجذرين.`)],
     [L('variations', 'variations', 'التغيرات'), L(R`Traduis chaque signe en sens de variation.`, R`Translate each sign into a direction of variation.`, R`ترجم كل إشارة إلى منحى تغير.`)]],
    M.var);
  add('d11-a1',
    [L(R`$f'(x)=3x^2\ge0$, et $f'$ ne s’annule qu’en un seul point.`, R`$f'(x)=3x^2\ge0$, and $f'$ vanishes at only one point.`, R`$f'(x)=3x^2\ge0$، و$f'$ لا تنعدم إلا في نقطة واحدة.`),
     L(R`Rappelle-toi la version « stricte » du théorème de monotonie.`, R`Recall the “strict” version of the monotonicity theorem.`, R`تذكر الصيغة «القطعية» لمبرهنة الرتابة.`)],
    [[L('l’énoncé', 'the statement', 'النص'), L(R`Si $f'\ge0$ et $f'$ ne s’annule qu’en des points isolés, $f$ est strictement croissante.`, R`If $f'\ge0$ and $f'$ vanishes only at isolated points, $f$ is strictly increasing.`, R`إذا كان $f'\ge0$ ولا تنعدم $f'$ إلا في نقط منعزلة فإن $f$ تزايدية قطعا.`),
      L(R`Contrôle : $-1< 1$ ; compare $f(-1)$ et $f(1)$.`, R`Check: $-1< 1$; compare $f(-1)$ and $f(1)$.`, R`تحقق: $-1< 1$؛ قارن $f(-1)$ و$f(1)$.`), L(R`$-1< 1$ : l’ordre est conservé.`, R`$-1< 1$: the order is kept.`, R`$-1< 1$: الترتيب محفوظ.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Une annulation isolée de $f'$ ne crée ni palier ni extremum.`, R`An isolated zero of $f'$ creates neither a plateau nor an extremum.`, R`انعدام منعزل لـ $f'$ لا يخلق لا استواء ولا قيمة قصوى.`)]]);
  add('d11-a2',
    [L(R`Pour montrer $\varphi\ge0$ : étudie le signe de $\varphi'$, puis regarde $\varphi(0)$.`, R`To show $\varphi\ge0$: study the sign of $\varphi'$, then look at $\varphi(0)$.`, R`لإثبات $\varphi\ge0$: ادرس إشارة $\varphi'$ ثم انظر إلى $\varphi(0)$.`),
     L(R`$\cos x\le1$ pour tout $x$.`, R`$\cos x\le1$ for all $x$.`, R`$\cos x\le1$ لكل $x$.`)],
    [[L('dériver', 'differentiate', 'الاشتقاق'), L(R`$\varphi'(x)=1-\cos x$.`, R`$\varphi'(x)=1-\cos x$.`, R`$\varphi'(x)=1-\cos x$.`),
      L(R`Quel est le signe de $1-\cos x$ ?`, R`What is the sign of $1-\cos x$?`, R`ما إشارة $1-\cos x$؟`), L(R`Positif ou nul.`, R`Non-negative.`, R`موجب أو منعدم.`)],
     [L('point de départ', 'starting point', 'نقطة الانطلاق'), L(R`Une fonction croissante sur $[0;+\infty[$ reste au-dessus de sa valeur en $0$. Que vaut $\varphi(0)$ ?`, R`A function increasing on $[0;+\infty[$ stays above its value at $0$. What is $\varphi(0)$?`, R`دالة تزايدية على $[0;+\infty[$ تبقى فوق قيمتها في $0$. ما قيمة $\varphi(0)$؟`)]]);
  add('d11-a3',
    [L(R`$g'=0$ sur chaque <strong>intervalle</strong> $]-\infty;0[$ et $]0;+\infty[$ : $g$ y est constante, mais pas forcément la même constante.`, R`$g'=0$ on each <strong>interval</strong> $]-\infty;0[$ and $]0;+\infty[$: $g$ is constant there, but not necessarily the same constant.`, R`$g'=0$ على كل <strong>مجال</strong> $]-\infty;0[$ و$]0;+\infty[$: $g$ ثابتة فيه لكن ليس بالضرورة نفس الثابتة.`),
     L(R`Calcule $g$ en une valeur négative simple.`, R`Compute $g$ at a simple negative value.`, R`احسب $g$ في قيمة سالبة بسيطة.`)],
    [[L('choisir un point', 'choose a point', 'اختيار نقطة'), L(R`Prends $x=-1$ : $g(-1)=2\arctan(-1)$.`, R`Take $x=-1$: $g(-1)=2\arctan(-1)$.`, R`خذ $x=-1$: $g(-1)=2\arctan(-1)$.`),
      L(R`Que vaut $\arctan(-1)$ ?`, R`What is $\arctan(-1)$?`, R`ما قيمة $\arctan(-1)$؟`), L(R`$-\frac{\pi}{4}$ (arctan est impaire).`, R`$-\frac{\pi}{4}$ (arctan is odd).`, R`$-\frac{\pi}{4}$ (arctan فردية).`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Double ce nombre : c’est la constante sur tout $]-\infty;0[$.`, R`Double that number: it is the constant on all of $]-\infty;0[$.`, R`ضاعف هذا العدد: هو الثابتة على كل $]-\infty;0[$.`)]]);
  add('d11-m1',
    [L(R`Pense à $f(x)=x^3$ en $0$.`, R`Think of $f(x)=x^3$ at $0$.`, R`فكر في $f(x)=x^3$ في $0$.`),
     L(R`Un extremum exige que $f$ change de sens de variation.`, R`An extremum requires $f$ to change direction.`, R`القيمة القصوى تتطلب أن تغير $f$ منحى تغيرها.`)],
    [[L('le contre-exemple', 'the counterexample', 'المثال المضاد'), L(R`$(x^3)'=3x^2$ s’annule en $0$.`, R`$(x^3)'=3x^2$ vanishes at $0$.`, R`$(x^3)'=3x^2$ تنعدم في $0$.`),
      L(R`$x^3$ a-t-elle un extremum en $0$ ?`, R`Does $x^3$ have an extremum at $0$?`, R`هل لـ $x^3$ قيمة قصوى في $0$؟`), L(R`Non : elle est strictement croissante.`, R`No: it is strictly increasing.`, R`لا: إنها تزايدية قطعا.`)],
     [L('la bonne condition', 'the right condition', 'الشرط الصحيح'), L(R`Qu’est-ce qui doit se passer pour le signe de $f'$ autour de $x_0$ ?`, R`What must happen to the sign of $f'$ around $x_0$?`, R`ماذا يجب أن يحدث لإشارة $f'$ حول $x_0$؟`)]]);
  add('d11-m2',
    [L(R`Dresse les variations : $f'(x)=3(x-1)(x+1)$.`, R`Build the variations: $f'(x)=3(x-1)(x+1)$.`, R`أنجز التغيرات: $f'(x)=3(x-1)(x+1)$.`),
     L(R`Sur chaque intervalle de stricte monotonie, compte les changements de signe de $f$ (TVI strictement monotone).`, R`On each interval of strict monotonicity, count sign changes of $f$ (strictly monotonic IVT).`, R`على كل مجال رتابة قطعية، عد تغيرات إشارة $f$ (م.ق.و مع رتابة قطعية).`)],
    [[L('valeurs clés', 'key values', 'القيم المفتاحية'), L(R`Calcule le maximum local $f(-1)$ et le minimum local $f(1)$.`, R`Compute the local maximum $f(-1)$ and the local minimum $f(1)$.`, R`احسب القيمة القصوى المحلية $f(-1)$ والدنيا المحلية $f(1)$.`),
      L(R`Quels sont leurs signes ?`, R`What are their signs?`, R`ما إشارتاهما؟`), L(R`$f(-1)>0$ et $f(1)< 0$.`, R`$f(-1)>0$ and $f(1)< 0$.`, R`$f(-1)>0$ و$f(1)< 0$.`)],
     [L('compter', 'count', 'العد'), L(R`Avec les limites $-\infty$ et $+\infty$, le signe change une fois sur chacun des trois intervalles.`, R`With limits $-\infty$ and $+\infty$, the sign changes once on each of the three intervals.`, R`مع النهايتين $-\infty$ و$+\infty$، تتغير الإشارة مرة على كل من المجالات الثلاثة.`)]],
    M.var);
})(window.SUITES);
