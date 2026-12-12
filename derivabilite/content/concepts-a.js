/* La dérivabilité · concepts d1–d4: derivative at a point, tangent line, one-sided derivatives, differentiability and continuity.
   Pre-authored; numeric answers rechecked by derivabilite/tools/math.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  S.concepts = S.concepts || {};

  /* ───────── d1 · Nombre dérivé ───────── */
  S.concepts.d1 = {
    sci: L(
R`<p><strong>Définition.</strong> Soit $f$ définie sur un intervalle ouvert $I$ et $x_0\in I$. On dit que $f$ est dérivable en $x_0$ s’il existe un réel $t$ tel que</p>
<p>$$\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}=t .$$</p>
<p>Ce réel est le <strong>nombre dérivé</strong> de $f$ en $x_0$, noté $f'(x_0)$ (en physique : $\frac{df}{dx}(x_0)$, ou $\dot f(x_0)$ quand la variable est le temps). Le quotient $\frac{f(x)-f(x_0)}{x-x_0}$ s’appelle le <strong>taux d’accroissement</strong> de $f$ entre $x_0$ et $x$.</p>
<p><strong>Deuxième écriture.</strong> En posant $x=x_0+h$ : $f$ est dérivable en $x_0$ si et seulement si $h\mapsto\frac{f(x_0+h)-f(x_0)}{h}$ a une limite finie en $0$, et alors $f'(x_0)=\lim\limits_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}$.</p>
<p><strong>Caractérisation (Proposition 1).</strong> $f$ est dérivable en $x_0$ si et seulement s’il existe $l\in\mathbb{R}$ et une fonction $\varphi$ tels que, pour tout $x\in I$, $f(x)=f(x_0)+l(x-x_0)+(x-x_0)\varphi(x)$ avec $\lim\limits_{x\to x_0}\varphi(x)=0$. Alors $f'(x_0)=l$.</p>
<p><strong>Méthode.</strong> Écrire le taux, simplifier par $x-x_0$ (factorisation, quantité conjuguée), puis passer à la limite. La dérivabilité est une notion <strong>locale</strong> : seules les valeurs de $f$ près de $x_0$ comptent.</p>`,
R`<p><strong>Definition.</strong> Let $f$ be defined on an open interval $I$ and $x_0\in I$. We say $f$ is differentiable at $x_0$ if there is a real number $t$ such that</p>
<p>$$\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}=t .$$</p>
<p>This number is the <strong>derivative</strong> of $f$ at $x_0$, written $f'(x_0)$ (in physics: $\frac{df}{dx}(x_0)$, or $\dot f(x_0)$ when the variable is time). The quotient $\frac{f(x)-f(x_0)}{x-x_0}$ is the <strong>rate of change</strong> of $f$ between $x_0$ and $x$.</p>
<p><strong>Second form.</strong> Setting $x=x_0+h$: $f$ is differentiable at $x_0$ if and only if $h\mapsto\frac{f(x_0+h)-f(x_0)}{h}$ has a finite limit at $0$, and then $f'(x_0)=\lim\limits_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}$.</p>
<p><strong>Characterisation (Proposition 1).</strong> $f$ is differentiable at $x_0$ if and only if there are $l\in\mathbb{R}$ and a function $\varphi$ such that, for all $x\in I$, $f(x)=f(x_0)+l(x-x_0)+(x-x_0)\varphi(x)$ with $\lim\limits_{x\to x_0}\varphi(x)=0$. Then $f'(x_0)=l$.</p>
<p><strong>Method.</strong> Write the rate, cancel $x-x_0$ (factorising, conjugate), then take the limit. Differentiability is a <strong>local</strong> notion: only the values of $f$ near $x_0$ matter.</p>`,
R`<p><strong>تعريف.</strong> لتكن $f$ معرفة على مجال مفتوح $I$ و$x_0\in I$. نقول إن $f$ قابلة للاشتقاق في $x_0$ إذا وجد عدد حقيقي $t$ بحيث</p>
<p>$$\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}=t .$$</p>
<p>هذا العدد هو <strong>العدد المشتق</strong> للدالة $f$ في $x_0$، ونرمز له بـ $f'(x_0)$ (في الفيزياء: $\frac{df}{dx}(x_0)$، أو $\dot f(x_0)$ عندما يكون المتغير هو الزمن). الخارج $\frac{f(x)-f(x_0)}{x-x_0}$ يسمى <strong>معدل تغير</strong> $f$ بين $x_0$ و$x$.</p>
<p><strong>كتابة ثانية.</strong> بوضع $x=x_0+h$: تكون $f$ قابلة للاشتقاق في $x_0$ إذا وفقط إذا كانت للدالة $h\mapsto\frac{f(x_0+h)-f(x_0)}{h}$ نهاية منتهية في $0$، وعندئذ $f'(x_0)=\lim\limits_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}$.</p>
<p><strong>تمييز (الخاصية 1).</strong> تكون $f$ قابلة للاشتقاق في $x_0$ إذا وفقط إذا وجد $l\in\mathbb{R}$ ودالة $\varphi$ بحيث لكل $x\in I$: $f(x)=f(x_0)+l(x-x_0)+(x-x_0)\varphi(x)$ مع $\lim\limits_{x\to x_0}\varphi(x)=0$. وعندئذ $f'(x_0)=l$.</p>
<p><strong>طريقة.</strong> نكتب معدل التغير، ونختزل $x-x_0$ (بالتعميل أو بالمرافق)، ثم نمر إلى النهاية. قابلية الاشتقاق مفهوم <strong>محلي</strong>: وحدها قيم $f$ قرب $x_0$ تهم.</p>`),
    child: L(
R`<p>Tu roules en voiture. Ta vitesse <em>moyenne</em> entre deux instants, c’est la distance parcourue divisée par le temps écoulé : c’est le taux d’accroissement.</p>
<p>Le compteur, lui, affiche la vitesse <em>à cet instant précis</em>. Pour la trouver, on prend des intervalles de temps de plus en plus courts : la vitesse moyenne se rapproche d’un nombre. Ce nombre, c’est le nombre dérivé.</p>
<p>Le calcul direct donne toujours $\frac00$ au point exact ; c’est pourquoi on simplifie d’abord, puis on regarde où le quotient <em>va</em>. Et seul le voisinage compte : ce que fait la fonction loin de $x_0$ n’a aucune influence.</p>`,
R`<p>You are driving. Your <em>average</em> speed between two moments is the distance covered divided by the time elapsed: that is the rate of change.</p>
<p>The speedometer shows your speed <em>at this exact moment</em>. To find it, take shorter and shorter time intervals: the average speed gets closer to a number. That number is the derivative.</p>
<p>Plugging in the exact point always gives $\frac00$; that is why we simplify first, then look at where the quotient is <em>heading</em>. And only the neighbourhood matters: what the function does far from $x_0$ has no influence.</p>`,
R`<p>أنت تسوق سيارة. سرعتك <em>المتوسطة</em> بين لحظتين هي المسافة المقطوعة مقسومة على المدة: هذا هو معدل التغير.</p>
<p>أما العداد فيعرض السرعة <em>في هذه اللحظة بالضبط</em>. لإيجادها نأخذ مددا زمنية تقصر أكثر فأكثر، فتقترب السرعة المتوسطة من عدد. هذا العدد هو العدد المشتق.</p>
<p>التعويض المباشر في النقطة يعطي دائما $\frac00$؛ لذلك نبسط أولا، ثم ننظر إلى أين <em>يتجه</em> الخارج. ووحده الجوار يهم: ما تفعله الدالة بعيدا عن $x_0$ لا تأثير له.</p>`),
    stages: {
      understand: [
        { id: 'd1-u1', difficulty: 1, skill: L('Lire la définition', 'Reading the definition', 'قراءة التعريف'),
          stem: L(R`Que vaut $f'(x_0)$, quand il existe ?`, R`What is $f'(x_0)$, when it exists?`, R`ما هو $f'(x_0)$ عندما يوجد؟`),
          options: [
            ok(same(R`$\lim\limits_{x\to x_0}\dfrac{f(x)-f(x_0)}{x-x_0}$`)),
            no(same(R`$\lim\limits_{x\to x_0}\big(f(x)-f(x_0)\big)$`), L(R`Cette limite vaut $0$ dès que $f$ est continue en $x_0$ : on a oublié de diviser par $x-x_0$.`, R`This limit is $0$ whenever $f$ is continuous at $x_0$: the division by $x-x_0$ is missing.`, R`هذه النهاية تساوي $0$ كلما كانت $f$ متصلة في $x_0$: نسينا القسمة على $x-x_0$.`), 'rate-vs-value'),
            no(same(R`$\dfrac{f(x_0+1)-f(x_0)}{1}$`), L(R`C’est un taux d’accroissement sur un intervalle fixé de longueur $1$ : il manque le passage à la limite.`, R`That is a rate of change over a fixed interval of length $1$: the limit is missing.`, R`هذا معدل تغير على مجال ثابت طوله $1$: ينقص المرور إلى النهاية.`), 'rate-vs-value'),
            no(same(R`$\dfrac{f(x_0)}{x_0}$`), L(R`Ce quotient ne mesure pas une variation de $f$ ; il n’a pas de lien avec la pente de la courbe en $x_0$.`, R`This quotient does not measure a change in $f$; it has nothing to do with the slope of the curve at $x_0$.`, R`هذا الخارج لا يقيس تغيرا في $f$؛ ولا علاقة له بميل المنحنى في $x_0$.`), 'rate-vs-value')
          ], answer: 0,
          explanation: L(R`Le nombre dérivé est la limite (finie) du taux d’accroissement $\frac{f(x)-f(x_0)}{x-x_0}$ quand $x$ tend vers $x_0$.`, R`The derivative is the (finite) limit of the rate of change $\frac{f(x)-f(x_0)}{x-x_0}$ as $x$ tends to $x_0$.`, R`العدد المشتق هو النهاية (المنتهية) لمعدل التغير $\frac{f(x)-f(x_0)}{x-x_0}$ عندما يؤول $x$ إلى $x_0$.`) },
        { id: 'd1-u2', difficulty: 1, skill: L('Calculer un nombre dérivé', 'Computing a derivative', 'حساب عدد مشتق'),
          stem: L(R`Soit $f(x)=x^2$. Que vaut $f'(3)$ ?`, R`Let $f(x)=x^2$. What is $f'(3)$?`, R`لتكن $f(x)=x^2$. ما قيمة $f'(3)$؟`),
          options: [
            ok(same('$6$')),
            no(same('$9$'), L(R`$9=f(3)$ est la valeur de la fonction, pas la limite du taux d’accroissement.`, R`$9=f(3)$ is the value of the function, not the limit of the rate of change.`, R`$9=f(3)$ هي قيمة الدالة، وليست نهاية معدل التغير.`), 'rate-vs-value'),
            no(same('$3$'), L(R`Pour $x\neq3$, $\frac{x^2-9}{x-3}=x+3$, qui tend vers $3+3$, pas vers $3$.`, R`For $x\neq3$, $\frac{x^2-9}{x-3}=x+3$, which tends to $3+3$, not to $3$.`, R`من أجل $x\neq3$: $\frac{x^2-9}{x-3}=x+3$ الذي يؤول إلى $3+3$ وليس إلى $3$.`), 'algebra'),
            no(L('Il n’existe pas (forme $\\frac00$)', 'It does not exist (a $\\frac00$ form)', 'غير موجود (شكل $\\frac00$)'), L(R`$\frac00$ est une forme indéterminée, pas une absence de limite : on simplifie par $x-3$.`, R`$\frac00$ is an indeterminate form, not a missing limit: cancel $x-3$.`, R`$\frac00$ شكل غير محدد وليس انعداما للنهاية: نختزل $x-3$.`), 'limit-calc')
          ], answer: 0,
          explanation: L(R`Pour $x\neq3$ : $\frac{x^2-9}{x-3}=\frac{(x-3)(x+3)}{x-3}=x+3\to6$. Donc $f'(3)=6$.`, R`For $x\neq3$: $\frac{x^2-9}{x-3}=\frac{(x-3)(x+3)}{x-3}=x+3\to6$. So $f'(3)=6$.`, R`من أجل $x\neq3$: $\frac{x^2-9}{x-3}=\frac{(x-3)(x+3)}{x-3}=x+3\to6$. إذن $f'(3)=6$.`) },
        { id: 'd1-u3', difficulty: 2, skill: L('Une notion locale', 'A local notion', 'مفهوم محلي'),
          stem: L(R`$f(x)=3x-1$ si $|x-2|<1$, et $f(x)=x^3$ sinon. Que vaut $f'(2)$ ?`, R`$f(x)=3x-1$ if $|x-2|<1$, and $f(x)=x^3$ otherwise. What is $f'(2)$?`, R`$f(x)=3x-1$ إذا كان $|x-2|<1$، و$f(x)=x^3$ في الحالات الأخرى. ما قيمة $f'(2)$؟`),
          options: [
            ok(same('$3$')),
            no(same('$12$'), L(R`$12$ serait la dérivée de $x^3$ en $2$, mais près de $2$ (pour $1< x<3$) c’est la formule $3x-1$ qui s’applique.`, R`$12$ would be the derivative of $x^3$ at $2$, but near $2$ (for $1< x<3$) the formula $3x-1$ applies.`, R`$12$ هو مشتق $x^3$ في $2$، لكن قرب $2$ (من أجل $1< x<3$) تطبق الصيغة $3x-1$.`), 'piecewise-formula'),
            no(same('$5$'), L(R`$5=f(2)$ est une valeur, pas un nombre dérivé.`, R`$5=f(2)$ is a value, not a derivative.`, R`$5=f(2)$ قيمة وليست عددا مشتقا.`), 'rate-vs-value'),
            no(L('$f$ n’est pas dérivable en $2$ : elle est définie par morceaux', '$f$ is not differentiable at $2$: it is piecewise-defined', '$f$ غير قابلة للاشتقاق في $2$: إنها معرفة بأجزاء'), L(R`Le changement de formule a lieu en $1$ et en $3$, loin de $2$. La dérivabilité ne dépend que du voisinage de $2$.`, R`The formula changes at $1$ and $3$, away from $2$. Differentiability only depends on a neighbourhood of $2$.`, R`تغير الصيغة يقع في $1$ و$3$، بعيدا عن $2$. قابلية الاشتقاق لا تتعلق إلا بجوار $2$.`), 'piecewise-formula')
          ], answer: 0,
          explanation: L(R`Sur $]1;3[$, $f(x)=3x-1$, donc pour $x$ proche de $2$ : $\frac{f(x)-f(2)}{x-2}=\frac{3x-6}{x-2}=3$. Ainsi $f'(2)=3$.`, R`On $]1;3[$, $f(x)=3x-1$, so for $x$ near $2$: $\frac{f(x)-f(2)}{x-2}=\frac{3x-6}{x-2}=3$. Hence $f'(2)=3$.`, R`على $]1;3[$ لدينا $f(x)=3x-1$، إذن من أجل $x$ قريب من $2$: $\frac{f(x)-f(2)}{x-2}=\frac{3x-6}{x-2}=3$. وبالتالي $f'(2)=3$.`) }
      ],
      apply: [
        { id: 'd1-a1', difficulty: 2, skill: L('Quantité conjuguée', 'Using the conjugate', 'استعمال المرافق'),
          stem: L(R`Soit $f(x)=\sqrt{x}$. En utilisant le taux d’accroissement, que vaut $f'(4)$ ?`, R`Let $f(x)=\sqrt{x}$. Using the rate of change, what is $f'(4)$?`, R`لتكن $f(x)=\sqrt{x}$. باستعمال معدل التغير، ما قيمة $f'(4)$؟`),
          options: [
            ok(same(R`$\frac14$`)),
            no(same('$2$'), L(R`$2=f(4)$ : c’est la valeur de $\sqrt x$ en $4$.`, R`$2=f(4)$: the value of $\sqrt x$ at $4$.`, R`$2=f(4)$: قيمة $\sqrt x$ في $4$.`), 'rate-vs-value'),
            no(same(R`$\frac12$`), L(R`Après la quantité conjuguée, le quotient vaut $\frac{1}{\sqrt x+2}$, qui tend vers $\frac{1}{2+2}$.`, R`After the conjugate, the quotient is $\frac{1}{\sqrt x+2}$, which tends to $\frac{1}{2+2}$.`, R`بعد الضرب في المرافق يصبح الخارج $\frac{1}{\sqrt x+2}$ الذي يؤول إلى $\frac{1}{2+2}$.`), 'algebra'),
            no(same('$0$'), L(R`Le numérateur tend vers $0$, mais le dénominateur aussi : forme $\frac00$, pas $0$.`, R`The numerator tends to $0$, but so does the denominator: a $\frac00$ form, not $0$.`, R`البسط يؤول إلى $0$، والمقام أيضا: شكل $\frac00$ وليس $0$.`), 'limit-calc')
          ], answer: 0,
          explanation: L(R`Pour $x\neq4$ : $\frac{\sqrt x-2}{x-4}=\frac{\sqrt x-2}{(\sqrt x-2)(\sqrt x+2)}=\frac{1}{\sqrt x+2}\to\frac14$.`, R`For $x\neq4$: $\frac{\sqrt x-2}{x-4}=\frac{\sqrt x-2}{(\sqrt x-2)(\sqrt x+2)}=\frac{1}{\sqrt x+2}\to\frac14$.`, R`من أجل $x\neq4$: $\frac{\sqrt x-2}{x-4}=\frac{\sqrt x-2}{(\sqrt x-2)(\sqrt x+2)}=\frac{1}{\sqrt x+2}\to\frac14$.`) },
        { id: 'd1-a2', difficulty: 2, skill: L('Dérivabilité malgré une valeur absolue', 'Differentiable despite an absolute value', 'قابلية الاشتقاق رغم القيمة المطلقة'),
          stem: L(R`Soit $f(x)=x|x|$. Que vaut $f'(0)$ ?`, R`Let $f(x)=x|x|$. What is $f'(0)$?`, R`لتكن $f(x)=x|x|$. ما قيمة $f'(0)$؟`),
          options: [
            ok(same('$0$')),
            no(L('Il n’existe pas : $|x|$ n’est pas dérivable en $0$', 'It does not exist: $|x|$ is not differentiable at $0$', 'غير موجود: $|x|$ غير قابلة للاشتقاق في $0$'), L(R`Un facteur non dérivable n’empêche pas le produit de l’être. Ici le taux vaut $\frac{x|x|}{x}=|x|$, qui a une limite.`, R`A non-differentiable factor does not stop the product from being differentiable. Here the rate is $\frac{x|x|}{x}=|x|$, which has a limit.`, R`عامل غير قابل للاشتقاق لا يمنع الجداء من أن يكون قابلا للاشتقاق. هنا المعدل يساوي $\frac{x|x|}{x}=|x|$ وله نهاية.`), 'proof-logic'),
            no(same('$1$'), L(R`Le taux vaut $|x|$, qui tend vers $0$, pas vers $1$.`, R`The rate is $|x|$, which tends to $0$, not to $1$.`, R`المعدل يساوي $|x|$ الذي يؤول إلى $0$ وليس إلى $1$.`), 'limit-calc'),
            no(same('$-1$'), L(R`À gauche, $x|x|=-x^2$, donc le taux vaut $-x\to0$ : il n’y a pas de $-1$.`, R`On the left, $x|x|=-x^2$, so the rate is $-x\to0$: no $-1$ appears.`, R`على اليسار $x|x|=-x^2$، إذن المعدل يساوي $-x\to0$: لا يظهر $-1$.`), 'limit-calc')
          ], answer: 0,
          explanation: L(R`Pour $x\neq0$ : $\frac{f(x)-f(0)}{x-0}=\frac{x|x|}{x}=|x|\to0$. Donc $f$ est dérivable en $0$ et $f'(0)=0$.`, R`For $x\neq0$: $\frac{f(x)-f(0)}{x-0}=\frac{x|x|}{x}=|x|\to0$. So $f$ is differentiable at $0$ and $f'(0)=0$.`, R`من أجل $x\neq0$: $\frac{f(x)-f(0)}{x-0}=\frac{x|x|}{x}=|x|\to0$. إذن $f$ قابلة للاشتقاق في $0$ و$f'(0)=0$.`) }
      ],
      mastery: [
        { id: 'd1-m1', difficulty: 3, skill: L('Reconnaître un nombre dérivé', 'Recognising a derivative', 'التعرف على عدد مشتق'),
          stem: L(R`Que vaut $\lim\limits_{x\to\frac{\pi}{3}}\dfrac{\cos x-\frac12}{x-\frac{\pi}{3}}$ ?`, R`What is $\lim\limits_{x\to\frac{\pi}{3}}\dfrac{\cos x-\frac12}{x-\frac{\pi}{3}}$?`, R`ما قيمة $\lim\limits_{x\to\frac{\pi}{3}}\dfrac{\cos x-\frac12}{x-\frac{\pi}{3}}$؟`),
          options: [
            ok(same(R`$-\frac{\sqrt3}{2}$`)),
            no(same(R`$\frac{\sqrt3}{2}$`), L(R`La dérivée de $\cos$ est $-\sin$ : le signe moins a été perdu.`, R`The derivative of $\cos$ is $-\sin$: the minus sign was lost.`, R`مشتقة $\cos$ هي $-\sin$: ضاعت إشارة الناقص.`), 'derivative-table'),
            no(same(R`$-\frac12$`), L(R`$-\frac12=-\cos\frac{\pi}{3}$ : c’est $\sin$ qu’il faut évaluer, pas $\cos$.`, R`$-\frac12=-\cos\frac{\pi}{3}$: you must evaluate $\sin$, not $\cos$.`, R`$-\frac12=-\cos\frac{\pi}{3}$: يجب حساب $\sin$ وليس $\cos$.`), 'derivative-table'),
            no(same('$0$'), L(R`Le numérateur tend vers $0$ mais le dénominateur aussi : forme $\frac00$.`, R`The numerator tends to $0$ but so does the denominator: a $\frac00$ form.`, R`البسط يؤول إلى $0$ والمقام كذلك: شكل $\frac00$.`), 'limit-calc')
          ], answer: 0,
          explanation: L(R`Comme $\cos\frac{\pi}{3}=\frac12$, c’est le taux d’accroissement de $\cos$ en $\frac{\pi}{3}$ : la limite vaut $\cos'\!\left(\frac{\pi}{3}\right)=-\sin\frac{\pi}{3}=-\frac{\sqrt3}{2}$.`, R`Since $\cos\frac{\pi}{3}=\frac12$, this is the rate of change of $\cos$ at $\frac{\pi}{3}$: the limit is $\cos'\!\left(\frac{\pi}{3}\right)=-\sin\frac{\pi}{3}=-\frac{\sqrt3}{2}$.`, R`بما أن $\cos\frac{\pi}{3}=\frac12$ فهذا معدل تغير $\cos$ في $\frac{\pi}{3}$: النهاية تساوي $\cos'\!\left(\frac{\pi}{3}\right)=-\sin\frac{\pi}{3}=-\frac{\sqrt3}{2}$.`) },
        { id: 'd1-m2', difficulty: 3, skill: L('La caractérisation avec $\\varphi$', 'The characterisation with $\\varphi$', 'التمييز بواسطة $\\varphi$'),
          stem: L(R`On écrit $x^3=1+3(x-1)+(x-1)\varphi(x)$ pour tout $x\in\mathbb{R}$. Quelle fonction $\varphi$ convient, et montre ainsi que $f'(1)=3$ pour $f(x)=x^3$ ?`, R`We write $x^3=1+3(x-1)+(x-1)\varphi(x)$ for all $x\in\mathbb{R}$. Which function $\varphi$ works, thereby showing $f'(1)=3$ for $f(x)=x^3$?`, R`نكتب $x^3=1+3(x-1)+(x-1)\varphi(x)$ لكل $x\in\mathbb{R}$. أي دالة $\varphi$ تصلح، وتبين بذلك أن $f'(1)=3$ من أجل $f(x)=x^3$؟`),
          options: [
            ok(same(R`$\varphi(x)=x^2+x-2$`)),
            no(same(R`$\varphi(x)=x^2+x+1$`), L(R`Avec ce $\varphi$, l’égalité est fausse (on a oublié de retirer $3$), et $\varphi(x)\to3\neq0$.`, R`With this $\varphi$ the identity is false (the $3$ was not subtracted), and $\varphi(x)\to3\neq0$.`, R`بهذه الدالة تكون المتساوية خاطئة (نسينا طرح $3$)، و$\varphi(x)\to3\neq0$.`), 'algebra'),
            no(same(R`$\varphi(x)=3x^2$`), L(R`$3x^2$ est la dérivée de $x^3$, pas le reste $\varphi$ ; et $3x^2\to3$, pas $0$.`, R`$3x^2$ is the derivative of $x^3$, not the remainder $\varphi$; and $3x^2\to3$, not $0$.`, R`$3x^2$ هي مشتقة $x^3$ وليست الباقي $\varphi$؛ و$3x^2\to3$ وليس $0$.`), 'rate-vs-value'),
            no(same(R`$\varphi(x)=(x-1)^2$`), L(R`Développe : $1+3(x-1)+(x-1)^3=x^3-3x^2+6x-3\neq x^3$.`, R`Expand: $1+3(x-1)+(x-1)^3=x^3-3x^2+6x-3\neq x^3$.`, R`انشر: $1+3(x-1)+(x-1)^3=x^3-3x^2+6x-3\neq x^3$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$x^3-1-3(x-1)=(x-1)(x^2+x+1)-3(x-1)=(x-1)(x^2+x-2)$. Donc $\varphi(x)=x^2+x-2=(x-1)(x+2)\to0$ en $1$, et la proposition 1 donne $f'(1)=3$.`, R`$x^3-1-3(x-1)=(x-1)(x^2+x+1)-3(x-1)=(x-1)(x^2+x-2)$. So $\varphi(x)=x^2+x-2=(x-1)(x+2)\to0$ at $1$, and Proposition 1 gives $f'(1)=3$.`, R`$x^3-1-3(x-1)=(x-1)(x^2+x+1)-3(x-1)=(x-1)(x^2+x-2)$. إذن $\varphi(x)=x^2+x-2=(x-1)(x+2)\to0$ في $1$، والخاصية 1 تعطي $f'(1)=3$.`) }
      ]
    }
  };

  /* ───────── d2 · Tangente ───────── */
  S.concepts.d2 = {
    sci: L(
R`<p><strong>Définition 2.</strong> Si $f$ est dérivable en $x_0$, la droite $(T)$ d’équation</p>
<p>$$y=f'(x_0)(x-x_0)+f(x_0)$$</p>
<p>est la <strong>tangente</strong> à $\mathcal{C}_f$ au point d’abscisse $x_0$. Sa pente est $f'(x_0)$ et elle passe par $\big(x_0,f(x_0)\big)$.</p>
<p><strong>Approximation affine.</strong> La fonction $x\mapsto f'(x_0)(x-x_0)+f(x_0)$ est l’approximation affine de $f$ au voisinage de $x_0$ : on écrit $f(x)\approx f'(x_0)(x-x_0)+f(x_0)$, ou $f(x_0+h)\approx f(x_0)+hf'(x_0)$ pour $h$ proche de $0$. L’erreur commise est $(x-x_0)\varphi(x)$ avec $\varphi(x)\to0$ (proposition 1) : elle est négligeable devant $x-x_0$.</p>
<p><strong>Méthodes.</strong> Tangente en un point : calculer $f(x_0)$ et $f'(x_0)$. Tangente horizontale : résoudre $f'(x)=0$. Tangente de pente donnée $m$ : résoudre $f'(x)=m$. Tangente passant par un point $A$ hors de la courbe : écrire la tangente en un point $a$ inconnu et imposer qu’elle passe par $A$.</p>`,
R`<p><strong>Definition 2.</strong> If $f$ is differentiable at $x_0$, the line $(T)$ with equation</p>
<p>$$y=f'(x_0)(x-x_0)+f(x_0)$$</p>
<p>is the <strong>tangent</strong> to $\mathcal{C}_f$ at the point with abscissa $x_0$. Its slope is $f'(x_0)$ and it goes through $\big(x_0,f(x_0)\big)$.</p>
<p><strong>Affine approximation.</strong> The function $x\mapsto f'(x_0)(x-x_0)+f(x_0)$ is the affine approximation of $f$ near $x_0$: we write $f(x)\approx f'(x_0)(x-x_0)+f(x_0)$, or $f(x_0+h)\approx f(x_0)+hf'(x_0)$ for $h$ close to $0$. The error is $(x-x_0)\varphi(x)$ with $\varphi(x)\to0$ (Proposition 1): it is negligible compared with $x-x_0$.</p>
<p><strong>Methods.</strong> Tangent at a point: compute $f(x_0)$ and $f'(x_0)$. Horizontal tangent: solve $f'(x)=0$. Tangent with a given slope $m$: solve $f'(x)=m$. Tangent through a point $A$ off the curve: write the tangent at an unknown point $a$ and require it to pass through $A$.</p>`,
R`<p><strong>التعريف 2.</strong> إذا كانت $f$ قابلة للاشتقاق في $x_0$ فإن المستقيم $(T)$ ذا المعادلة</p>
<p>$$y=f'(x_0)(x-x_0)+f(x_0)$$</p>
<p>هو <strong>المماس</strong> للمنحنى $\mathcal{C}_f$ في النقطة ذات الأفصول $x_0$. ميله $f'(x_0)$ ويمر من $\big(x_0,f(x_0)\big)$.</p>
<p><strong>التقريب التآلفي.</strong> الدالة $x\mapsto f'(x_0)(x-x_0)+f(x_0)$ هي التقريب التآلفي للدالة $f$ بجوار $x_0$: نكتب $f(x)\approx f'(x_0)(x-x_0)+f(x_0)$، أو $f(x_0+h)\approx f(x_0)+hf'(x_0)$ من أجل $h$ قريب من $0$. الخطأ المرتكب هو $(x-x_0)\varphi(x)$ مع $\varphi(x)\to0$ (الخاصية 1): إنه مهمل أمام $x-x_0$.</p>
<p><strong>طرق.</strong> المماس في نقطة: نحسب $f(x_0)$ و$f'(x_0)$. مماس أفقي: نحل $f'(x)=0$. مماس ميله $m$: نحل $f'(x)=m$. مماس يمر من نقطة $A$ خارج المنحنى: نكتب المماس في نقطة $a$ مجهولة ونفرض أنه يمر من $A$.</p>`),
    child: L(
R`<p>Zoome très fort sur une courbe lisse : autour du point, elle finit par ressembler à une droite. Cette droite, c’est la tangente.</p>
<p>C’est pour cela qu’on peut « remplacer » la fonction par une droite près du point : calculer $\sqrt{4{,}02}$ à la main est difficile, mais suivre la tangente de $\sqrt x$ en $4$ donne $2+\frac{0{,}02}{4}=2{,}005$, et l’erreur est minuscule.</p>
<p>La recette de l’équation tient en deux ingrédients : le point de contact $\big(x_0,f(x_0)\big)$ et la pente $f'(x_0)$.</p>`,
R`<p>Zoom in hard on a smooth curve: around the point, it ends up looking like a straight line. That line is the tangent.</p>
<p>That is why we can “replace” the function by a line near the point: computing $\sqrt{4.02}$ by hand is hard, but following the tangent of $\sqrt x$ at $4$ gives $2+\frac{0.02}{4}=2.005$, and the error is tiny.</p>
<p>The recipe for its equation has two ingredients: the point of contact $\big(x_0,f(x_0)\big)$ and the slope $f'(x_0)$.</p>`,
R`<p>كبّر بقوة منحنى أملس: حول النقطة ينتهي به الأمر إلى أن يشبه مستقيما. هذا المستقيم هو المماس.</p>
<p>لهذا يمكن «تعويض» الدالة بمستقيم قرب النقطة: حساب $\sqrt{4{,}02}$ باليد صعب، لكن اتباع مماس $\sqrt x$ في $4$ يعطي $2+\frac{0{,}02}{4}=2{,}005$، والخطأ ضئيل جدا.</p>
<p>وصفة معادلته فيها مكونان: نقطة التماس $\big(x_0,f(x_0)\big)$ والميل $f'(x_0)$.</p>`),
    stages: {
      understand: [
        { id: 'd2-u1', difficulty: 1, skill: L('Équation de la tangente', 'Tangent line equation', 'معادلة المماس'),
          stem: L(R`Quelle est l’équation de la tangente à $\mathcal{C}_f$ au point d’abscisse $x_0$ ?`, R`What is the equation of the tangent to $\mathcal{C}_f$ at the point with abscissa $x_0$?`, R`ما معادلة المماس للمنحنى $\mathcal{C}_f$ في النقطة ذات الأفصول $x_0$؟`),
          options: [
            ok(same(R`$y=f'(x_0)(x-x_0)+f(x_0)$`)),
            no(same(R`$y=f(x_0)(x-x_0)+f'(x_0)$`), L(R`Les rôles sont échangés : la pente est $f'(x_0)$ et le point de contact a pour ordonnée $f(x_0)$.`, R`The roles are swapped: the slope is $f'(x_0)$ and the point of contact has ordinate $f(x_0)$.`, R`الأدوار معكوسة: الميل هو $f'(x_0)$ ونقطة التماس أرتوبها $f(x_0)$.`), 'tangent-formula'),
            no(same(R`$y=f'(x_0)\,x+f(x_0)$`), L(R`Cette droite a la bonne pente mais passe par $\big(0,f(x_0)\big)$, pas par $\big(x_0,f(x_0)\big)$.`, R`This line has the right slope but goes through $\big(0,f(x_0)\big)$, not $\big(x_0,f(x_0)\big)$.`, R`لهذا المستقيم الميل الصحيح لكنه يمر من $\big(0,f(x_0)\big)$ وليس من $\big(x_0,f(x_0)\big)$.`), 'tangent-formula'),
            no(same(R`$y=f'(x_0)(x+x_0)+f(x_0)$`), L(R`En $x=x_0$, cette droite donne $2x_0f'(x_0)+f(x_0)$ : elle ne passe pas par le point de contact.`, R`At $x=x_0$, this line gives $2x_0f'(x_0)+f(x_0)$: it misses the point of contact.`, R`عند $x=x_0$ يعطي هذا المستقيم $2x_0f'(x_0)+f(x_0)$: لا يمر من نقطة التماس.`), 'tangent-formula')
          ], answer: 0,
          explanation: L(R`La tangente passe par $\big(x_0,f(x_0)\big)$ avec la pente $f'(x_0)$ : $y=f'(x_0)(x-x_0)+f(x_0)$.`, R`The tangent goes through $\big(x_0,f(x_0)\big)$ with slope $f'(x_0)$: $y=f'(x_0)(x-x_0)+f(x_0)$.`, R`المماس يمر من $\big(x_0,f(x_0)\big)$ بالميل $f'(x_0)$: $y=f'(x_0)(x-x_0)+f(x_0)$.`) },
        { id: 'd2-u2', difficulty: 1, skill: L('Tangente en un point', 'Tangent at a point', 'المماس في نقطة'),
          stem: L(R`Soit $f(x)=x^2+1$. Quelle est l’équation de la tangente à $\mathcal{C}_f$ au point d’abscisse $1$ ?`, R`Let $f(x)=x^2+1$. What is the equation of the tangent to $\mathcal{C}_f$ at the point with abscissa $1$?`, R`لتكن $f(x)=x^2+1$. ما معادلة المماس للمنحنى $\mathcal{C}_f$ في النقطة ذات الأفصول $1$؟`),
          options: [
            ok(same('$y=2x$')),
            no(same('$y=2x+2$'), L(R`C’est $f'(1)\,x+f(1)$ : le terme $-x_0$ a disparu. Cette droite ne passe pas par $(1,2)$.`, R`That is $f'(1)\,x+f(1)$: the $-x_0$ term disappeared. This line misses $(1,2)$.`, R`هذا هو $f'(1)\,x+f(1)$: اختفى الحد $-x_0$. هذا المستقيم لا يمر من $(1,2)$.`), 'tangent-formula'),
            no(same('$y=2x-2$'), L(R`C’est $f'(1)(x-1)$ : on a oublié d’ajouter $f(1)=2$.`, R`That is $f'(1)(x-1)$: $f(1)=2$ was not added.`, R`هذا هو $f'(1)(x-1)$: نسينا إضافة $f(1)=2$.`), 'tangent-formula'),
            no(same('$y=2$'), L(R`Une tangente horizontale demanderait $f'(1)=0$ ; or $f'(1)=2$.`, R`A horizontal tangent would need $f'(1)=0$; but $f'(1)=2$.`, R`مماس أفقي يتطلب $f'(1)=0$؛ لكن $f'(1)=2$.`), 'rate-vs-value')
          ], answer: 0,
          explanation: L(R`$f(1)=2$ et $f'(x)=2x$ donc $f'(1)=2$ : $y=2(x-1)+2=2x$.`, R`$f(1)=2$ and $f'(x)=2x$ so $f'(1)=2$: $y=2(x-1)+2=2x$.`, R`$f(1)=2$ و$f'(x)=2x$ إذن $f'(1)=2$: $y=2(x-1)+2=2x$.`) },
        { id: 'd2-u3', difficulty: 2, skill: L('Approximation affine', 'Affine approximation', 'التقريب التآلفي'),
          stem: L(R`Avec l’approximation affine de $\sqrt{x}$ au voisinage de $4$, quelle valeur approchée obtient-on pour $\sqrt{4{,}02}$ ?`, R`Using the affine approximation of $\sqrt{x}$ near $4$, which approximate value do we get for $\sqrt{4.02}$?`, R`باستعمال التقريب التآلفي للدالة $\sqrt{x}$ بجوار $4$، ما القيمة المقربة التي نحصل عليها للعدد $\sqrt{4{,}02}$؟`),
          options: [
            ok(L(R`$2{,}005$`, R`$2.005$`, R`$2{,}005$`)),
            no(L(R`$2{,}01$`, R`$2.01$`, R`$2{,}01$`), L(R`C’est $2+\frac{0{,}02}{2}$ : la dérivée de $\sqrt x$ en $4$ est $\frac{1}{2\sqrt4}=\frac14$, pas $\frac12$.`, R`That is $2+\frac{0.02}{2}$: the derivative of $\sqrt x$ at $4$ is $\frac{1}{2\sqrt4}=\frac14$, not $\frac12$.`, R`هذا هو $2+\frac{0{,}02}{2}$: مشتقة $\sqrt x$ في $4$ هي $\frac{1}{2\sqrt4}=\frac14$ وليست $\frac12$.`), 'derivative-table'),
            no(L(R`$2{,}02$`, R`$2.02$`, R`$2{,}02$`), L(R`On a ajouté $h=0{,}02$ sans le multiplier par $f'(4)$.`, R`$h=0.02$ was added without multiplying it by $f'(4)$.`, R`أضفنا $h=0{,}02$ دون ضربه في $f'(4)$.`), 'tangent-formula'),
            no(L(R`$2{,}0025$`, R`$2.0025$`, R`$2{,}0025$`), L(R`$\frac{0{,}02}{8}$ : on a divisé deux fois par $2$. $f'(4)=\frac{1}{2\times2}$.`, R`$\frac{0.02}{8}$: divided by $2$ once too often. $f'(4)=\frac{1}{2\times2}$.`, R`$\frac{0{,}02}{8}$: قسمنا على $2$ مرة زائدة. $f'(4)=\frac{1}{2\times2}$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$f(4+h)\approx f(4)+hf'(4)=2+\frac{h}{4}$ ; avec $h=0{,}02$ : $\sqrt{4{,}02}\approx2{,}005$ (valeur exacte $\approx2{,}004994$).`, R`$f(4+h)\approx f(4)+hf'(4)=2+\frac{h}{4}$; with $h=0.02$: $\sqrt{4.02}\approx2.005$ (exact value $\approx2.004994$).`, R`$f(4+h)\approx f(4)+hf'(4)=2+\frac{h}{4}$؛ مع $h=0{,}02$: $\sqrt{4{,}02}\approx2{,}005$ (القيمة المضبوطة $\approx2{,}004994$).`) }
      ],
      apply: [
        { id: 'd2-a1', difficulty: 2, skill: L('Tangente à une hyperbole', 'Tangent to a hyperbola', 'مماس هذلول'),
          stem: L(R`Soit $f(x)=\frac1x$. Quelle est l’équation de la tangente à $\mathcal{C}_f$ au point d’abscisse $2$ ?`, R`Let $f(x)=\frac1x$. What is the equation of the tangent to $\mathcal{C}_f$ at the point with abscissa $2$?`, R`لتكن $f(x)=\frac1x$. ما معادلة المماس للمنحنى $\mathcal{C}_f$ في النقطة ذات الأفصول $2$؟`),
          options: [
            ok(same(R`$y=-\frac14x+1$`)),
            no(same(R`$y=-\frac14x+\frac12$`), L(R`C’est $f'(2)\,x+f(2)$ : le $-x_0$ a été oublié.`, R`That is $f'(2)\,x+f(2)$: the $-x_0$ was forgotten.`, R`هذا هو $f'(2)\,x+f(2)$: نسينا $-x_0$.`), 'tangent-formula'),
            no(same(R`$y=\frac14x$`), L(R`$\left(\frac1x\right)'=-\frac{1}{x^2}$ : la pente est négative.`, R`$\left(\frac1x\right)'=-\frac{1}{x^2}$: the slope is negative.`, R`$\left(\frac1x\right)'=-\frac{1}{x^2}$: الميل سالب.`), 'derivative-table'),
            no(same(R`$y=\frac12x-\frac54$`), L(R`C’est $f(2)(x-2)+f'(2)$ : pente et ordonnée sont échangées.`, R`That is $f(2)(x-2)+f'(2)$: slope and ordinate are swapped.`, R`هذا هو $f(2)(x-2)+f'(2)$: الميل والأرتوب معكوسان.`), 'tangent-formula')
          ], answer: 0,
          explanation: L(R`$f(2)=\frac12$, $f'(x)=-\frac{1}{x^2}$ donc $f'(2)=-\frac14$ : $y=-\frac14(x-2)+\frac12=-\frac14x+1$.`, R`$f(2)=\frac12$, $f'(x)=-\frac{1}{x^2}$ so $f'(2)=-\frac14$: $y=-\frac14(x-2)+\frac12=-\frac14x+1$.`, R`$f(2)=\frac12$ و$f'(x)=-\frac{1}{x^2}$ إذن $f'(2)=-\frac14$: $y=-\frac14(x-2)+\frac12=-\frac14x+1$.`) },
        { id: 'd2-a2', difficulty: 2, skill: L('Tangentes horizontales', 'Horizontal tangents', 'المماسات الأفقية'),
          stem: L(R`Soit $f(x)=x^3-3x$. En quels points $\mathcal{C}_f$ admet-elle une tangente horizontale ?`, R`Let $f(x)=x^3-3x$. At which points does $\mathcal{C}_f$ have a horizontal tangent?`, R`لتكن $f(x)=x^3-3x$. في أي نقط يقبل $\mathcal{C}_f$ مماسا أفقيا؟`),
          options: [
            ok(L('Aux points d’abscisses $-1$ et $1$', 'At the points with abscissas $-1$ and $1$', 'في النقطتين ذواتي الأفصولين $-1$ و$1$')),
            no(L('Au point d’abscisse $0$', 'At the point with abscissa $0$', 'في النقطة ذات الأفصول $0$'), L(R`$f'(0)=-3\neq0$ : en $0$ la tangente a pour pente $-3$.`, R`$f'(0)=-3\neq0$: at $0$ the tangent has slope $-3$.`, R`$f'(0)=-3\neq0$: في $0$ ميل المماس $-3$.`), 'rate-vs-value'),
            no(L('Aux points d’abscisses $-\\sqrt3$, $0$ et $\\sqrt3$', 'At the points with abscissas $-\\sqrt3$, $0$ and $\\sqrt3$', 'في النقط ذات الأفاصيل $-\\sqrt3$ و$0$ و$\\sqrt3$'), L(R`Ce sont les zéros de $f$ (là où la courbe coupe l’axe des abscisses), pas ceux de $f'$.`, R`Those are the zeros of $f$ (where the curve meets the x-axis), not of $f'$.`, R`هذه أصفار $f$ (حيث يقطع المنحنى محور الأفاصيل)، وليست أصفار $f'$.`), 'rate-vs-value'),
            no(L('Seulement au point d’abscisse $1$', 'Only at the point with abscissa $1$', 'فقط في النقطة ذات الأفصول $1$'), L(R`$3x^2-3=0$ a deux solutions : $x^2=1$ donne aussi $x=-1$.`, R`$3x^2-3=0$ has two solutions: $x^2=1$ also gives $x=-1$.`, R`$3x^2-3=0$ لها حلان: $x^2=1$ يعطي أيضا $x=-1$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`Tangente horizontale $\iff f'(x)=0$. Or $f'(x)=3x^2-3=3(x-1)(x+1)$ s’annule en $-1$ et $1$ : points $(-1,2)$ et $(1,-2)$.`, R`Horizontal tangent $\iff f'(x)=0$. Now $f'(x)=3x^2-3=3(x-1)(x+1)$ vanishes at $-1$ and $1$: points $(-1,2)$ and $(1,-2)$.`, R`مماس أفقي $\iff f'(x)=0$. لكن $f'(x)=3x^2-3=3(x-1)(x+1)$ تنعدم في $-1$ و$1$: النقطتان $(-1,2)$ و$(1,-2)$.`) },
        { id: 'd2-a3', difficulty: 2, skill: L('Tangente de pente donnée', 'Tangent with a given slope', 'مماس ذو ميل معلوم'),
          stem: L(R`Pour quelle valeur de $b$ la droite $y=4x+b$ est-elle tangente à la courbe de $f(x)=x^2$ ?`, R`For which value of $b$ is the line $y=4x+b$ tangent to the curve of $f(x)=x^2$?`, R`ما قيمة $b$ التي تجعل المستقيم $y=4x+b$ مماسا لمنحنى الدالة $f(x)=x^2$؟`),
          options: [
            ok(same('$b=-4$')),
            no(same('$b=4$'), L(R`Le point de contact est $(2,4)$ : $4=4\times2+b$ donne $b=-4$, pas $4$.`, R`The point of contact is $(2,4)$: $4=4\times2+b$ gives $b=-4$, not $4$.`, R`نقطة التماس هي $(2,4)$: $4=4\times2+b$ يعطي $b=-4$ وليس $4$.`), 'algebra'),
            no(same('$b=0$'), L(R`La droite $y=4x$ coupe la parabole en $0$ et en $4$ : elle n’est pas tangente.`, R`The line $y=4x$ cuts the parabola at $0$ and $4$: it is not tangent.`, R`المستقيم $y=4x$ يقطع الشلجم في $0$ و$4$: ليس مماسا.`), 'tangent-formula'),
            no(same('$b=-2$'), L(R`On a pris $x_0=2$ comme ordonnée à l’origine ; il faut écrire la tangente en $x_0=2$ : $y=4(x-2)+4$.`, R`$x_0=2$ was used as the intercept; write the tangent at $x_0=2$: $y=4(x-2)+4$.`, R`أخذنا $x_0=2$ كأرتوب عند الأصل؛ يجب كتابة المماس في $x_0=2$: $y=4(x-2)+4$.`), 'tangent-formula')
          ], answer: 0,
          explanation: L(R`Pente $4$ : $f'(x_0)=2x_0=4$ donne $x_0=2$ et $f(2)=4$. Tangente : $y=4(x-2)+4=4x-4$, donc $b=-4$.`, R`Slope $4$: $f'(x_0)=2x_0=4$ gives $x_0=2$ and $f(2)=4$. Tangent: $y=4(x-2)+4=4x-4$, so $b=-4$.`, R`الميل $4$: $f'(x_0)=2x_0=4$ يعطي $x_0=2$ و$f(2)=4$. المماس: $y=4(x-2)+4=4x-4$، إذن $b=-4$.`) }
      ],
      mastery: [
        { id: 'd2-m1', difficulty: 3, skill: L('Tangentes passant par un point extérieur', 'Tangents through an outside point', 'المماسات المارة من نقطة خارجية'),
          stem: L(R`Combien de tangentes à la parabole $y=x^2$ passent par le point $A(1,-3)$, et en quels points de contact ?`, R`How many tangents to the parabola $y=x^2$ pass through the point $A(1,-3)$, and at which points of contact?`, R`كم مماسا للشلجم $y=x^2$ يمر من النقطة $A(1,-3)$، وما نقط التماس؟`),
          options: [
            ok(L('Deux, aux points d’abscisses $-1$ et $3$', 'Two, at the points with abscissas $-1$ and $3$', 'اثنان، في النقطتين ذواتي الأفصولين $-1$ و$3$')),
            no(L('Une seule, au point d’abscisse $1$', 'Just one, at the point with abscissa $1$', 'مماس واحد، في النقطة ذات الأفصول $1$'), L(R`$A$ n’est pas sur la parabole ($1^2\neq-3$) : la tangente en $1$, $y=2x-1$, ne passe pas par $A$.`, R`$A$ is not on the parabola ($1^2\neq-3$): the tangent at $1$, $y=2x-1$, misses $A$.`, R`$A$ ليست على الشلجم ($1^2\neq-3$): المماس في $1$، $y=2x-1$، لا يمر من $A$.`), 'tangent-formula'),
            no(L('Deux, aux points d’abscisses $1$ et $-3$', 'Two, at the points with abscissas $1$ and $-3$', 'اثنان، في النقطتين ذواتي الأفصولين $1$ و$-3$'), L(R`L’équation $a^2-2a-3=0$ a pour racines $3$ et $-1$ (somme $2$, produit $-3$) ; les signes sont inversés.`, R`The equation $a^2-2a-3=0$ has roots $3$ and $-1$ (sum $2$, product $-3$); the signs are reversed.`, R`المعادلة $a^2-2a-3=0$ جذراها $3$ و$-1$ (المجموع $2$ والجداء $-3$)؛ الإشارتان معكوستان.`), 'algebra'),
            no(L('Aucune', 'None', 'لا يوجد أي مماس'), L(R`$A$ est sous la parabole : l’équation en $a$ a un discriminant $16>0$, donc deux solutions.`, R`$A$ lies below the parabola: the equation in $a$ has discriminant $16>0$, hence two solutions.`, R`$A$ تحت الشلجم: مميز المعادلة في $a$ هو $16>0$، إذن حلان.`), 'algebra')
          ], answer: 0,
          explanation: L(R`Tangente en $a$ : $y=2a(x-a)+a^2=2ax-a^2$. Elle passe par $A$ si $-3=2a-a^2$, soit $a^2-2a-3=(a-3)(a+1)=0$ : $a=-1$ ou $a=3$.`, R`Tangent at $a$: $y=2a(x-a)+a^2=2ax-a^2$. It passes through $A$ if $-3=2a-a^2$, i.e. $a^2-2a-3=(a-3)(a+1)=0$: $a=-1$ or $a=3$.`, R`المماس في $a$: $y=2a(x-a)+a^2=2ax-a^2$. يمر من $A$ إذا كان $-3=2a-a^2$، أي $a^2-2a-3=(a-3)(a+1)=0$: $a=-1$ أو $a=3$.`) },
        { id: 'd2-m2', difficulty: 3, skill: L('Position courbe / tangente', 'Curve versus tangent', 'وضع المنحنى بالنسبة للمماس'),
          stem: L(R`Soit $f(x)=x^3$ et $(T)$ sa tangente au point d’abscisse $1$. Que vaut $f(x)-\big(3x-2\big)$, et que peut-on en dire ?`, R`Let $f(x)=x^3$ and $(T)$ its tangent at the point with abscissa $1$. What is $f(x)-\big(3x-2\big)$, and what does it tell us?`, R`لتكن $f(x)=x^3$ و$(T)$ مماسها في النقطة ذات الأفصول $1$. ما قيمة $f(x)-\big(3x-2\big)$ وماذا نستنتج؟`),
          options: [
            ok(L(R`$(x-1)^2(x+2)$ : $\mathcal{C}_f$ est au-dessus de $(T)$ pour $x>-2$`, R`$(x-1)^2(x+2)$: $\mathcal{C}_f$ lies above $(T)$ for $x>-2$`, R`$(x-1)^2(x+2)$: $\mathcal{C}_f$ فوق $(T)$ من أجل $x>-2$`)),
            no(L(R`$(x-1)^3$ : $\mathcal{C}_f$ traverse $(T)$ en $1$`, R`$(x-1)^3$: $\mathcal{C}_f$ crosses $(T)$ at $1$`, R`$(x-1)^3$: $\mathcal{C}_f$ يخترق $(T)$ في $1$`), L(R`$(x-1)^3=x^3-3x^2+3x-1$, pas $x^3-3x+2$.`, R`$(x-1)^3=x^3-3x^2+3x-1$, not $x^3-3x+2$.`, R`$(x-1)^3=x^3-3x^2+3x-1$ وليس $x^3-3x+2$.`), 'algebra'),
            no(L(R`$(x-1)^2(x+2)$ : $\mathcal{C}_f$ est au-dessus de $(T)$ sur $\mathbb{R}$`, R`$(x-1)^2(x+2)$: $\mathcal{C}_f$ lies above $(T)$ on all of $\mathbb{R}$`, R`$(x-1)^2(x+2)$: $\mathcal{C}_f$ فوق $(T)$ على $\mathbb{R}$ كله`), L(R`Pour $x< -2$, le facteur $x+2$ est négatif : la courbe passe sous la tangente.`, R`For $x< -2$, the factor $x+2$ is negative: the curve goes below the tangent.`, R`من أجل $x< -2$ يكون العامل $x+2$ سالبا: يمر المنحنى تحت المماس.`), 'algebra'),
            no(L(R`$0$ : $\mathcal{C}_f$ et $(T)$ sont confondues près de $1$`, R`$0$: $\mathcal{C}_f$ and $(T)$ coincide near $1$`, R`$0$: $\mathcal{C}_f$ و$(T)$ منطبقان قرب $1$`), L(R`La tangente approche la courbe mais ne coïncide pas avec elle : la différence est petite, pas nulle.`, R`The tangent approximates the curve but does not coincide with it: the difference is small, not zero.`, R`المماس يقارب المنحنى ولا ينطبق عليه: الفرق صغير وليس منعدما.`), 'rate-vs-value')
          ], answer: 0,
          explanation: L(R`$f(1)=1$, $f'(1)=3$ : $(T)\colon y=3x-2$. Puis $x^3-3x+2=(x-1)^2(x+2)$, du signe de $x+2$ : positif pour $x>-2$, nul en $1$ et en $-2$.`, R`$f(1)=1$, $f'(1)=3$: $(T)\colon y=3x-2$. Then $x^3-3x+2=(x-1)^2(x+2)$, with the sign of $x+2$: positive for $x>-2$, zero at $1$ and $-2$.`, R`$f(1)=1$ و$f'(1)=3$: $(T)\colon y=3x-2$. ثم $x^3-3x+2=(x-1)^2(x+2)$ وإشارته هي إشارة $x+2$: موجب من أجل $x>-2$، ومنعدم في $1$ و$-2$.`) }
      ]
    }
  };

  /* ───────── d3 · Dérivabilité à droite et à gauche ───────── */
  S.concepts.d3 = {
    sci: L(
R`<p><strong>Définition 3.</strong> Soit $f$ définie sur $[x_0,x_0+r[$ ($r>0$). $f$ est <strong>dérivable à droite</strong> en $x_0$ s’il existe un réel $l_1$ tel que $\lim\limits_{x\to x_0^+}\frac{f(x)-f(x_0)}{x-x_0}=l_1$ ; on note $f'_d(x_0)=l_1$. De même, sur $]x_0-r,x_0]$, $f$ est <strong>dérivable à gauche</strong> si $\lim\limits_{x\to x_0^-}\frac{f(x)-f(x_0)}{x-x_0}=l_2\in\mathbb{R}$ ; on note $f'_g(x_0)=l_2$.</p>
<p><strong>Proposition 2.</strong> Pour $x_0$ intérieur à l’intervalle, $f$ est dérivable en $x_0$ si et seulement si elle est dérivable à droite et à gauche en $x_0$ <strong>avec</strong> $f'_d(x_0)=f'_g(x_0)$ ; alors $f'(x_0)=f'_d(x_0)=f'_g(x_0)$.</p>
<p><strong>Quand s’en servir.</strong> Pour une fonction définie par morceaux au point de raccord, ou avec une valeur absolue qui s’annule en $x_0$ : on calcule chaque taux avec <strong>la formule valable de ce côté</strong>, puis on compare. Exemple : $|x|$ en $0$ a pour nombres dérivés $1$ à droite et $-1$ à gauche ; elle n’est pas dérivable en $0$.</p>
<p>Un taux qui tend vers $\pm\infty$ n’est pas un nombre dérivé : la fonction n’est pas dérivable de ce côté (c’est le cas de $\sqrt x$ à droite en $0$).</p>`,
R`<p><strong>Definition 3.</strong> Let $f$ be defined on $[x_0,x_0+r[$ ($r>0$). $f$ is <strong>right-differentiable</strong> at $x_0$ if there is a real $l_1$ with $\lim\limits_{x\to x_0^+}\frac{f(x)-f(x_0)}{x-x_0}=l_1$; we write $f'_d(x_0)=l_1$. Likewise, on $]x_0-r,x_0]$, $f$ is <strong>left-differentiable</strong> if $\lim\limits_{x\to x_0^-}\frac{f(x)-f(x_0)}{x-x_0}=l_2\in\mathbb{R}$; we write $f'_g(x_0)=l_2$.</p>
<p><strong>Proposition 2.</strong> For $x_0$ inside the interval, $f$ is differentiable at $x_0$ if and only if it is right- and left-differentiable at $x_0$ <strong>with</strong> $f'_d(x_0)=f'_g(x_0)$; then $f'(x_0)=f'_d(x_0)=f'_g(x_0)$.</p>
<p><strong>When to use it.</strong> For a piecewise function at the joining point, or with an absolute value that vanishes at $x_0$: compute each rate with <strong>the formula valid on that side</strong>, then compare. Example: $|x|$ at $0$ has derivatives $1$ on the right and $-1$ on the left; it is not differentiable at $0$.</p>
<p>A rate that tends to $\pm\infty$ is not a derivative: the function is not differentiable on that side (as with $\sqrt x$ on the right of $0$).</p>`,
R`<p><strong>التعريف 3.</strong> لتكن $f$ معرفة على $[x_0,x_0+r[$ ($r>0$). تكون $f$ <strong>قابلة للاشتقاق على اليمين</strong> في $x_0$ إذا وجد عدد حقيقي $l_1$ بحيث $\lim\limits_{x\to x_0^+}\frac{f(x)-f(x_0)}{x-x_0}=l_1$؛ ونكتب $f'_d(x_0)=l_1$. وبالمثل على $]x_0-r,x_0]$ تكون $f$ <strong>قابلة للاشتقاق على اليسار</strong> إذا كان $\lim\limits_{x\to x_0^-}\frac{f(x)-f(x_0)}{x-x_0}=l_2\in\mathbb{R}$؛ ونكتب $f'_g(x_0)=l_2$.</p>
<p><strong>الخاصية 2.</strong> إذا كان $x_0$ داخل المجال، تكون $f$ قابلة للاشتقاق في $x_0$ إذا وفقط إذا كانت قابلة للاشتقاق على اليمين وعلى اليسار في $x_0$ <strong>مع</strong> $f'_d(x_0)=f'_g(x_0)$؛ وعندئذ $f'(x_0)=f'_d(x_0)=f'_g(x_0)$.</p>
<p><strong>متى نستعملها.</strong> لدالة معرفة بأجزاء في نقطة الالتحام، أو بقيمة مطلقة تنعدم في $x_0$: نحسب كل معدل بـ<strong>الصيغة الصالحة في تلك الجهة</strong>، ثم نقارن. مثال: للدالة $|x|$ في $0$ عدد مشتق $1$ على اليمين و$-1$ على اليسار؛ فهي غير قابلة للاشتقاق في $0$.</p>
<p>المعدل الذي يؤول إلى $\pm\infty$ ليس عددا مشتقا: الدالة غير قابلة للاشتقاق من تلك الجهة (كحالة $\sqrt x$ على يمين $0$).</p>`),
    child: L(
R`<p>Imagine que tu marches sur la courbe vers le point $x_0$, une fois en venant de la gauche, une fois en venant de la droite. À chaque fois, tu mesures la pente sous tes pieds juste avant d’arriver.</p>
<p>Si les deux pentes sont les mêmes, le chemin est lisse : la fonction est dérivable. Si elles diffèrent, il y a un « coude » (comme la pointe du V de $|x|$) : pas de dérivée en ce point, même si le chemin n’est pas coupé.</p>
<p>Et si l’une des pentes devient infinie, c’est que la courbe se dresse à la verticale : là non plus, pas de nombre dérivé.</p>`,
R`<p>Imagine walking along the curve towards the point $x_0$, once coming from the left, once from the right. Each time, you measure the slope under your feet just before arriving.</p>
<p>If both slopes are the same, the path is smooth: the function is differentiable. If they differ, there is a “kink” (like the tip of the V of $|x|$): no derivative at that point, even though the path is not broken.</p>
<p>And if one of the slopes becomes infinite, the curve stands up vertically: no derivative there either.</p>`,
R`<p>تخيل أنك تمشي على المنحنى نحو النقطة $x_0$، مرة قادما من اليسار ومرة من اليمين. وفي كل مرة تقيس الميل تحت قدميك قبيل الوصول.</p>
<p>إذا كان الميلان متساويين فالطريق أملس: الدالة قابلة للاشتقاق. وإذا اختلفا فهناك «زاوية» (مثل رأس حرف V في $|x|$): لا عدد مشتق في تلك النقطة، رغم أن الطريق غير مقطوع.</p>
<p>وإذا صار أحد الميلين لانهائيا فالمنحنى ينتصب عموديا: لا عدد مشتق هنا أيضا.</p>`),
    stages: {
      understand: [
        { id: 'd3-u1', difficulty: 1, skill: L('Énoncé de la proposition 2', 'Statement of Proposition 2', 'نص الخاصية 2'),
          stem: L(R`$x_0$ est intérieur à l’intervalle de définition de $f$. Quand $f$ est-elle dérivable en $x_0$ ?`, R`$x_0$ lies inside the domain interval of $f$. When is $f$ differentiable at $x_0$?`, R`$x_0$ داخل مجال تعريف $f$. متى تكون $f$ قابلة للاشتقاق في $x_0$؟`),
          options: [
            ok(L(R`Si et seulement si $f'_d(x_0)$ et $f'_g(x_0)$ existent et sont égaux`, R`If and only if $f'_d(x_0)$ and $f'_g(x_0)$ exist and are equal`, R`إذا وفقط إذا وجد $f'_d(x_0)$ و$f'_g(x_0)$ وكانا متساويين`)),
            no(L(R`Dès que $f'_d(x_0)$ existe`, R`As soon as $f'_d(x_0)$ exists`, R`بمجرد وجود $f'_d(x_0)$`), L(R`Un seul côté ne suffit pas : $|x|$ est dérivable à droite en $0$ sans être dérivable en $0$.`, R`One side is not enough: $|x|$ is right-differentiable at $0$ without being differentiable at $0$.`, R`جهة واحدة لا تكفي: $|x|$ قابلة للاشتقاق على اليمين في $0$ دون أن تكون قابلة للاشتقاق في $0$.`), 'one-side-enough'),
            no(L(R`Dès que $f'_d(x_0)$ et $f'_g(x_0)$ existent`, R`As soon as $f'_d(x_0)$ and $f'_g(x_0)$ exist`, R`بمجرد وجود $f'_d(x_0)$ و$f'_g(x_0)$`), L(R`Il faut aussi qu’ils soient égaux : pour $|x|$ en $0$ ils valent $1$ et $-1$.`, R`They must also be equal: for $|x|$ at $0$ they are $1$ and $-1$.`, R`يجب أيضا أن يكونا متساويين: بالنسبة لـ $|x|$ في $0$ هما $1$ و$-1$.`), 'one-side-enough'),
            no(L('Dès que $f$ est continue en $x_0$', 'As soon as $f$ is continuous at $x_0$', 'بمجرد أن تكون $f$ متصلة في $x_0$'), L(R`La continuité ne suffit pas : $|x|$ est continue en $0$ mais pas dérivable.`, R`Continuity is not enough: $|x|$ is continuous at $0$ but not differentiable.`, R`الاتصال لا يكفي: $|x|$ متصلة في $0$ لكنها غير قابلة للاشتقاق.`), 'continuity-derivability')
          ], answer: 0,
          explanation: L(R`Proposition 2 : dérivable en $x_0$ $\iff$ dérivable à droite et à gauche avec $f'_d(x_0)=f'_g(x_0)$.`, R`Proposition 2: differentiable at $x_0$ $\iff$ right- and left-differentiable with $f'_d(x_0)=f'_g(x_0)$.`, R`الخاصية 2: قابلة للاشتقاق في $x_0$ $\iff$ قابلة للاشتقاق على اليمين وعلى اليسار مع $f'_d(x_0)=f'_g(x_0)$.`) },
        { id: 'd3-u2', difficulty: 1, skill: L('Nombre dérivé à gauche', 'Left derivative', 'العدد المشتق على اليسار'),
          stem: L(R`Soit $f(x)=|x-2|$. Que vaut $f'_g(2)$ ?`, R`Let $f(x)=|x-2|$. What is $f'_g(2)$?`, R`لتكن $f(x)=|x-2|$. ما قيمة $f'_g(2)$؟`),
          options: [
            ok(same('$-1$')),
            no(same('$1$'), L(R`$1$ est le nombre dérivé à droite ; à gauche de $2$, $|x-2|=2-x$.`, R`$1$ is the right derivative; to the left of $2$, $|x-2|=2-x$.`, R`$1$ هو العدد المشتق على اليمين؛ على يسار $2$ لدينا $|x-2|=2-x$.`), 'one-side-enough'),
            no(same('$0$'), L(R`$0=f(2)$ : c’est une valeur. Le taux à gauche vaut $\frac{2-x}{x-2}=-1$.`, R`$0=f(2)$: that is a value. The left rate is $\frac{2-x}{x-2}=-1$.`, R`$0=f(2)$: هذه قيمة. المعدل على اليسار يساوي $\frac{2-x}{x-2}=-1$.`), 'rate-vs-value'),
            no(L('Il n’existe pas', 'It does not exist', 'غير موجود'), L(R`Le taux à gauche est constant égal à $-1$ : sa limite existe. C’est $f'(2)$ qui n’existe pas.`, R`The left rate is constantly $-1$: its limit exists. It is $f'(2)$ that does not exist.`, R`المعدل على اليسار ثابت يساوي $-1$: نهايته موجودة. الذي لا يوجد هو $f'(2)$.`), 'one-side-enough')
          ], answer: 0,
          explanation: L(R`Pour $x< 2$ : $f(x)=2-x$ et $\frac{f(x)-f(2)}{x-2}=\frac{2-x}{x-2}=-1$. Donc $f'_g(2)=-1$ (et $f'_d(2)=1$).`, R`For $x< 2$: $f(x)=2-x$ and $\frac{f(x)-f(2)}{x-2}=\frac{2-x}{x-2}=-1$. So $f'_g(2)=-1$ (and $f'_d(2)=1$).`, R`من أجل $x< 2$: $f(x)=2-x$ و$\frac{f(x)-f(2)}{x-2}=\frac{2-x}{x-2}=-1$. إذن $f'_g(2)=-1$ (و$f'_d(2)=1$).`) },
        { id: 'd3-u3', difficulty: 2, skill: L('Raccord de deux formules', 'Joining two formulas', 'التحام صيغتين'),
          stem: L(R`$f(x)=x^2$ si $x\ge1$ et $f(x)=2x-1$ si $x< 1$. $f$ est-elle dérivable en $1$ ?`, R`$f(x)=x^2$ if $x\ge1$ and $f(x)=2x-1$ if $x< 1$. Is $f$ differentiable at $1$?`, R`$f(x)=x^2$ إذا كان $x\ge1$ و$f(x)=2x-1$ إذا كان $x< 1$. هل $f$ قابلة للاشتقاق في $1$؟`),
          options: [
            ok(L(R`Oui, et $f'(1)=2$`, R`Yes, and $f'(1)=2$`, R`نعم، و$f'(1)=2$`)),
            no(L('Non : une fonction définie par morceaux n’est pas dérivable au raccord', 'No: a piecewise function is not differentiable at the join', 'لا: الدالة المعرفة بأجزاء غير قابلة للاشتقاق في نقطة الالتحام'), L(R`Ce n’est pas une règle : on calcule les deux nombres dérivés. Ici ils valent tous les deux $2$.`, R`That is not a rule: compute both one-sided derivatives. Here both equal $2$.`, R`هذه ليست قاعدة: نحسب العددين المشتقين. هنا كلاهما يساوي $2$.`), 'piecewise-formula'),
            no(L(R`Oui, et $f'(1)=1$`, R`Yes, and $f'(1)=1$`, R`نعم، و$f'(1)=1$`), L(R`$1=f(1)$ est la valeur, pas le nombre dérivé.`, R`$1=f(1)$ is the value, not the derivative.`, R`$1=f(1)$ هي القيمة وليست العدد المشتق.`), 'rate-vs-value'),
            no(L(R`Non : $f'_d(1)=2$ mais $f'_g(1)=1$`, R`No: $f'_d(1)=2$ but $f'_g(1)=1$`, R`لا: $f'_d(1)=2$ لكن $f'_g(1)=1$`), L(R`À gauche, le taux vaut $\frac{2x-1-1}{x-1}=2$ : $f'_g(1)=2$, pas $1$.`, R`On the left, the rate is $\frac{2x-1-1}{x-1}=2$: $f'_g(1)=2$, not $1$.`, R`على اليسار المعدل يساوي $\frac{2x-1-1}{x-1}=2$: $f'_g(1)=2$ وليس $1$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`À droite : $\frac{x^2-1}{x-1}=x+1\to2$. À gauche : $\frac{(2x-1)-1}{x-1}=2$. Les deux valent $2$ : $f$ est dérivable en $1$ et $f'(1)=2$.`, R`Right: $\frac{x^2-1}{x-1}=x+1\to2$. Left: $\frac{(2x-1)-1}{x-1}=2$. Both equal $2$: $f$ is differentiable at $1$ and $f'(1)=2$.`, R`على اليمين: $\frac{x^2-1}{x-1}=x+1\to2$. على اليسار: $\frac{(2x-1)-1}{x-1}=2$. كلاهما يساوي $2$: $f$ قابلة للاشتقاق في $1$ و$f'(1)=2$.`) }
      ],
      apply: [
        { id: 'd3-a1', difficulty: 2, skill: L('Trouver un paramètre', 'Finding a parameter', 'إيجاد وسيط'),
          stem: L(R`$f(x)=x^2+ax$ si $x\ge0$ et $f(x)=\sin x$ si $x< 0$. Pour quelle valeur de $a$ la fonction $f$ est-elle dérivable en $0$ ?`, R`$f(x)=x^2+ax$ if $x\ge0$ and $f(x)=\sin x$ if $x< 0$. For which value of $a$ is $f$ differentiable at $0$?`, R`$f(x)=x^2+ax$ إذا كان $x\ge0$ و$f(x)=\sin x$ إذا كان $x< 0$. ما قيمة $a$ التي تجعل $f$ قابلة للاشتقاق في $0$؟`),
          options: [
            ok(same('$a=1$')),
            no(same('$a=0$'), L(R`Avec $a=0$, $f'_d(0)=0$ alors que $f'_g(0)=\lim\frac{\sin x}{x}=1$.`, R`With $a=0$, $f'_d(0)=0$ while $f'_g(0)=\lim\frac{\sin x}{x}=1$.`, R`مع $a=0$ يكون $f'_d(0)=0$ بينما $f'_g(0)=\lim\frac{\sin x}{x}=1$.`), 'one-side-enough'),
            no(same('$a=-1$'), L(R`La dérivée à gauche est $\cos0=1$, pas $-1$.`, R`The left derivative is $\cos0=1$, not $-1$.`, R`المشتق على اليسار هو $\cos0=1$ وليس $-1$.`), 'derivative-table'),
            no(L('Aucune valeur', 'No value', 'لا توجد أي قيمة'), L(R`$f$ est continue en $0$ pour tout $a$ ($f(0)=0$, $\sin x\to0$), et le choix $a=1$ égalise les deux nombres dérivés.`, R`$f$ is continuous at $0$ for every $a$ ($f(0)=0$, $\sin x\to0$), and $a=1$ makes the two derivatives equal.`, R`$f$ متصلة في $0$ مهما كان $a$ ($f(0)=0$، $\sin x\to0$)، والاختيار $a=1$ يساوي بين العددين المشتقين.`), 'proof-logic')
          ], answer: 0,
          explanation: L(R`À droite : $\frac{x^2+ax}{x}=x+a\to a$. À gauche : $\frac{\sin x}{x}\to1$. Dérivable en $0$ $\iff a=1$.`, R`Right: $\frac{x^2+ax}{x}=x+a\to a$. Left: $\frac{\sin x}{x}\to1$. Differentiable at $0$ $\iff a=1$.`, R`على اليمين: $\frac{x^2+ax}{x}=x+a\to a$. على اليسار: $\frac{\sin x}{x}\to1$. قابلة للاشتقاق في $0$ $\iff a=1$.`) },
        { id: 'd3-a2', difficulty: 2, skill: L('Dérivée à droite en une borne', 'Right derivative at an endpoint', 'المشتق على اليمين في طرف'),
          stem: L(R`Soit $f(x)=x\sqrt{x}$ sur $[0;+\infty[$. Que vaut $f'_d(0)$ ?`, R`Let $f(x)=x\sqrt{x}$ on $[0;+\infty[$. What is $f'_d(0)$?`, R`لتكن $f(x)=x\sqrt{x}$ على $[0;+\infty[$. ما قيمة $f'_d(0)$؟`),
          options: [
            ok(same('$0$')),
            no(L(R`Il n’existe pas : $\sqrt{x}$ n’est pas dérivable en $0$`, R`It does not exist: $\sqrt{x}$ is not differentiable at $0$`, R`غير موجود: $\sqrt{x}$ غير قابلة للاشتقاق في $0$`), L(R`Le facteur $x$ compense : le taux vaut $\frac{x\sqrt x}{x}=\sqrt x$, qui a une limite.`, R`The factor $x$ compensates: the rate is $\frac{x\sqrt x}{x}=\sqrt x$, which has a limit.`, R`العامل $x$ يعوض: المعدل يساوي $\frac{x\sqrt x}{x}=\sqrt x$، وله نهاية.`), 'proof-logic'),
            no(same(R`$+\infty$`), L(R`C’est le cas de $\sqrt x$ seule ($\frac{\sqrt x}{x}=\frac{1}{\sqrt x}$). Ici le taux est $\sqrt x\to0$.`, R`That is what happens for $\sqrt x$ alone ($\frac{\sqrt x}{x}=\frac{1}{\sqrt x}$). Here the rate is $\sqrt x\to0$.`, R`هذا ما يحدث لـ $\sqrt x$ وحدها ($\frac{\sqrt x}{x}=\frac{1}{\sqrt x}$). هنا المعدل $\sqrt x\to0$.`), 'limit-calc'),
            no(same('$1$'), L(R`Le taux est $\sqrt{x}$, qui tend vers $\sqrt0$.`, R`The rate is $\sqrt{x}$, which tends to $\sqrt0$.`, R`المعدل هو $\sqrt{x}$ الذي يؤول إلى $\sqrt0$.`), 'limit-calc')
          ], answer: 0,
          explanation: L(R`Pour $x>0$ : $\frac{f(x)-f(0)}{x-0}=\frac{x\sqrt x}{x}=\sqrt x\to0$. Donc $f$ est dérivable à droite en $0$ et $f'_d(0)=0$.`, R`For $x>0$: $\frac{f(x)-f(0)}{x-0}=\frac{x\sqrt x}{x}=\sqrt x\to0$. So $f$ is right-differentiable at $0$ and $f'_d(0)=0$.`, R`من أجل $x>0$: $\frac{f(x)-f(0)}{x-0}=\frac{x\sqrt x}{x}=\sqrt x\to0$. إذن $f$ قابلة للاشتقاق على اليمين في $0$ و$f'_d(0)=0$.`) }
      ],
      mastery: [
        { id: 'd3-m1', difficulty: 3, skill: L('Taux infini', 'An infinite rate', 'معدل لانهائي'),
          stem: L(R`Que peut-on dire de $f(x)=\sqrt{x}$ en $0$ ?`, R`What can be said about $f(x)=\sqrt{x}$ at $0$?`, R`ماذا يمكن أن نقول عن $f(x)=\sqrt{x}$ في $0$؟`),
          options: [
            ok(L(R`Elle n’est pas dérivable à droite en $0$ : le taux d’accroissement tend vers $+\infty$`, R`It is not right-differentiable at $0$: the rate of change tends to $+\infty$`, R`غير قابلة للاشتقاق على اليمين في $0$: معدل التغير يؤول إلى $+\infty$`)),
            no(L(R`$f'_d(0)=0$`, R`$f'_d(0)=0$`, R`$f'_d(0)=0$`), L(R`$0=f(0)$. Le taux vaut $\frac{\sqrt x}{x}=\frac{1}{\sqrt x}$, qui n’a pas de limite finie.`, R`$0=f(0)$. The rate is $\frac{\sqrt x}{x}=\frac{1}{\sqrt x}$, which has no finite limit.`, R`$0=f(0)$. المعدل يساوي $\frac{\sqrt x}{x}=\frac{1}{\sqrt x}$ الذي ليست له نهاية منتهية.`), 'rate-vs-value'),
            no(L(R`$f'_d(0)=\frac{1}{2\sqrt0}$`, R`$f'_d(0)=\frac{1}{2\sqrt0}$`, R`$f'_d(0)=\frac{1}{2\sqrt0}$`), L(R`La formule $\frac{1}{2\sqrt x}$ n’est valable que sur $]0;+\infty[$ ; en $0$ elle n’a même pas de sens.`, R`The formula $\frac{1}{2\sqrt x}$ only holds on $]0;+\infty[$; at $0$ it makes no sense.`, R`الصيغة $\frac{1}{2\sqrt x}$ صالحة فقط على $]0;+\infty[$؛ وفي $0$ لا معنى لها.`), 'derivative-table'),
            no(L('Elle est dérivable à droite en $0$ puisqu’elle y est continue', 'It is right-differentiable at $0$ since it is continuous there', 'قابلة للاشتقاق على اليمين في $0$ لأنها متصلة فيه'), L(R`Continue n’entraîne pas dérivable : ici le taux explose.`, R`Continuous does not imply differentiable: here the rate blows up.`, R`الاتصال لا يستلزم قابلية الاشتقاق: هنا المعدل ينفجر.`), 'continuity-derivability')
          ], answer: 0,
          explanation: L(R`Pour $x>0$ : $\frac{\sqrt x-0}{x-0}=\frac{1}{\sqrt x}\to+\infty$. La limite n’est pas un réel : $\sqrt x$ n’est pas dérivable à droite en $0$ (d’où le domaine $\mathbb{R}_+^*$ du tableau).`, R`For $x>0$: $\frac{\sqrt x-0}{x-0}=\frac{1}{\sqrt x}\to+\infty$. The limit is not a real number: $\sqrt x$ is not right-differentiable at $0$ (hence the domain $\mathbb{R}_+^*$ in the table).`, R`من أجل $x>0$: $\frac{\sqrt x-0}{x-0}=\frac{1}{\sqrt x}\to+\infty$. النهاية ليست عددا حقيقيا: $\sqrt x$ غير قابلة للاشتقاق على اليمين في $0$ (ومنه المجال $\mathbb{R}_+^*$ في الجدول).`) },
        { id: 'd3-m2', difficulty: 3, skill: L('Taux borné fois oscillant', 'Bounded times oscillating', 'محدود مضروب في متذبذب'),
          stem: L(R`$f(x)=x^2\sin\frac1x$ pour $x\neq0$ et $f(0)=0$. Que vaut $f'(0)$ ?`, R`$f(x)=x^2\sin\frac1x$ for $x\neq0$ and $f(0)=0$. What is $f'(0)$?`, R`$f(x)=x^2\sin\frac1x$ من أجل $x\neq0$ و$f(0)=0$. ما قيمة $f'(0)$؟`),
          options: [
            ok(same('$0$')),
            no(L(R`Il n’existe pas, car $\sin\frac1x$ n’a pas de limite en $0$`, R`It does not exist, because $\sin\frac1x$ has no limit at $0$`, R`غير موجود، لأن $\sin\frac1x$ ليست لها نهاية في $0$`), L(R`Le taux est $x\sin\frac1x$, et $\left|x\sin\frac1x\right|\le|x|\to0$ : le facteur $x$ écrase l’oscillation.`, R`The rate is $x\sin\frac1x$, and $\left|x\sin\frac1x\right|\le|x|\to0$: the factor $x$ crushes the oscillation.`, R`المعدل هو $x\sin\frac1x$، و$\left|x\sin\frac1x\right|\le|x|\to0$: العامل $x$ يسحق التذبذب.`), 'limit-calc'),
            no(same('$1$'), L(R`Ce serait $\lim\frac{\sin u}{u}$ ; ici $\frac1x$ ne tend pas vers $0$.`, R`That would be $\lim\frac{\sin u}{u}$; here $\frac1x$ does not tend to $0$.`, R`هذا سيكون $\lim\frac{\sin u}{u}$؛ لكن هنا $\frac1x$ لا يؤول إلى $0$.`), 'limit-calc'),
            no(L(R`Il n’existe pas, car $f$ n’est pas continue en $0$`, R`It does not exist, because $f$ is not continuous at $0$`, R`غير موجود، لأن $f$ غير متصلة في $0$`), L(R`$|f(x)|\le x^2\to0=f(0)$ : $f$ est continue en $0$.`, R`$|f(x)|\le x^2\to0=f(0)$: $f$ is continuous at $0$.`, R`$|f(x)|\le x^2\to0=f(0)$: $f$ متصلة في $0$.`), 'continuity-derivability')
          ], answer: 0,
          explanation: L(R`Pour $x\neq0$ : $\frac{f(x)-f(0)}{x}=x\sin\frac1x$, et $\left|x\sin\frac1x\right|\le|x|$. Par encadrement, le taux tend vers $0$ : $f'(0)=0$.`, R`For $x\neq0$: $\frac{f(x)-f(0)}{x}=x\sin\frac1x$, and $\left|x\sin\frac1x\right|\le|x|$. By squeezing, the rate tends to $0$: $f'(0)=0$.`, R`من أجل $x\neq0$: $\frac{f(x)-f(0)}{x}=x\sin\frac1x$، و$\left|x\sin\frac1x\right|\le|x|$. بالتأطير يؤول المعدل إلى $0$: $f'(0)=0$.`) }
      ]
    }
  };

  /* ───────── d4 · Dérivabilité et continuité ───────── */
  S.concepts.d4 = {
    sci: L(
R`<p><strong>Proposition 4.</strong> Si $f$ est dérivable en $x_0$, alors $f$ est continue en $x_0$.</p>
<p><strong>Preuve.</strong> Pour $x\neq x_0$ : $f(x)-f(x_0)=(x-x_0)\cdot\frac{f(x)-f(x_0)}{x-x_0}$. Le premier facteur tend vers $0$, le second vers $f'(x_0)$ : le produit tend vers $0\times f'(x_0)=0$, donc $f(x)\to f(x_0)$.</p>
<p><strong>Conséquences.</strong> Toute fonction dérivable sur un intervalle y est continue. Par contraposée : <strong>si $f$ n’est pas continue en $x_0$, elle n’y est pas dérivable</strong> — c’est souvent le test le plus rapide.</p>
<p><strong>La réciproque est fausse.</strong> $x\mapsto|x|$ est continue en $0$ mais pas dérivable ($f'_d(0)=1\neq f'_g(0)=-1$) ; $x\mapsto\sqrt[3]{x}$ est continue en $0$ mais son taux $\frac{1}{\sqrt[3]{x^2}}$ tend vers $+\infty$. Donc « $f$ n’est pas dérivable en $x_0$ » ne permet de rien conclure sur la continuité.</p>`,
R`<p><strong>Proposition 4.</strong> If $f$ is differentiable at $x_0$, then $f$ is continuous at $x_0$.</p>
<p><strong>Proof.</strong> For $x\neq x_0$: $f(x)-f(x_0)=(x-x_0)\cdot\frac{f(x)-f(x_0)}{x-x_0}$. The first factor tends to $0$, the second to $f'(x_0)$: the product tends to $0\times f'(x_0)=0$, so $f(x)\to f(x_0)$.</p>
<p><strong>Consequences.</strong> Every function differentiable on an interval is continuous there. By contraposition: <strong>if $f$ is not continuous at $x_0$, it is not differentiable there</strong> — often the quickest test.</p>
<p><strong>The converse is false.</strong> $x\mapsto|x|$ is continuous at $0$ but not differentiable ($f'_d(0)=1\neq f'_g(0)=-1$); $x\mapsto\sqrt[3]{x}$ is continuous at $0$ but its rate $\frac{1}{\sqrt[3]{x^2}}$ tends to $+\infty$. So “$f$ is not differentiable at $x_0$” tells us nothing about continuity.</p>`,
R`<p><strong>الخاصية 4.</strong> إذا كانت $f$ قابلة للاشتقاق في $x_0$ فإن $f$ متصلة في $x_0$.</p>
<p><strong>البرهان.</strong> من أجل $x\neq x_0$: $f(x)-f(x_0)=(x-x_0)\cdot\frac{f(x)-f(x_0)}{x-x_0}$. العامل الأول يؤول إلى $0$ والثاني إلى $f'(x_0)$: الجداء يؤول إلى $0\times f'(x_0)=0$، إذن $f(x)\to f(x_0)$.</p>
<p><strong>نتائج.</strong> كل دالة قابلة للاشتقاق على مجال متصلة عليه. وبالاستلزام المضاد: <strong>إذا لم تكن $f$ متصلة في $x_0$ فهي غير قابلة للاشتقاق فيه</strong> — وهو غالبا أسرع اختبار.</p>
<p><strong>العكس خاطئ.</strong> $x\mapsto|x|$ متصلة في $0$ لكنها غير قابلة للاشتقاق ($f'_d(0)=1\neq f'_g(0)=-1$)؛ و$x\mapsto\sqrt[3]{x}$ متصلة في $0$ لكن معدلها $\frac{1}{\sqrt[3]{x^2}}$ يؤول إلى $+\infty$. إذن «$f$ غير قابلة للاشتقاق في $x_0$» لا تسمح بأي استنتاج حول الاتصال.</p>`),
    child: L(
R`<p>Pour avoir une pente en un point, il faut d’abord que la courbe y soit en un seul morceau : on ne mesure pas la pente d’un pont coupé. Donc dérivable entraîne continue.</p>
<p>Mais l’inverse ne marche pas : une route peut être d’un seul tenant et faire un virage en épingle (le V de $|x|$), ou se dresser à la verticale (comme $\sqrt[3]{x}$ en $0$). Pas de coupure, et pourtant pas de pente bien définie.</p>
<p>Le réflexe utile : avant de calculer des taux compliqués, vérifie la continuité. Si elle manque, c’est terminé : pas dérivable.</p>`,
R`<p>To have a slope at a point, the curve must first be in one piece there: you cannot measure the slope of a broken bridge. So differentiable implies continuous.</p>
<p>But the reverse fails: a road can be in one piece and make a hairpin turn (the V of $|x|$), or stand up vertically (like $\sqrt[3]{x}$ at $0$). No break, and yet no well-defined slope.</p>
<p>The useful reflex: before computing complicated rates, check continuity. If it fails, you are done: not differentiable.</p>`,
R`<p>لكي يكون للمنحنى ميل في نقطة، يجب أولا أن يكون قطعة واحدة فيها: لا نقيس ميل جسر مقطوع. إذن قابلية الاشتقاق تستلزم الاتصال.</p>
<p>لكن العكس لا يصح: يمكن لطريق أن تكون قطعة واحدة وتنعطف انعطافة حادة (حرف V في $|x|$)، أو أن تنتصب عموديا (مثل $\sqrt[3]{x}$ في $0$). لا انقطاع، ومع ذلك لا ميل محدد.</p>
<p>الرد المفيد: قبل حساب معدلات معقدة، تحقق من الاتصال. إذا غاب، انتهى الأمر: غير قابلة للاشتقاق.</p>`),
    stages: {
      understand: [
        { id: 'd4-u1', difficulty: 1, skill: L('Sens de l’implication', 'Direction of the implication', 'اتجاه الاستلزام'),
          stem: L(R`Laquelle de ces affirmations est vraie pour toute fonction $f$ et tout $x_0$ de son domaine ?`, R`Which statement is true for every function $f$ and every $x_0$ in its domain?`, R`أي عبارة صحيحة لكل دالة $f$ ولكل $x_0$ من مجال تعريفها؟`),
          options: [
            ok(L(R`Si $f$ est dérivable en $x_0$, alors $f$ est continue en $x_0$`, R`If $f$ is differentiable at $x_0$, then $f$ is continuous at $x_0$`, R`إذا كانت $f$ قابلة للاشتقاق في $x_0$ فإن $f$ متصلة في $x_0$`)),
            no(L(R`Si $f$ est continue en $x_0$, alors $f$ est dérivable en $x_0$`, R`If $f$ is continuous at $x_0$, then $f$ is differentiable at $x_0$`, R`إذا كانت $f$ متصلة في $x_0$ فإن $f$ قابلة للاشتقاق في $x_0$`), L(R`C’est la réciproque, fausse : $|x|$ est continue en $0$ sans y être dérivable.`, R`That is the converse, which is false: $|x|$ is continuous at $0$ without being differentiable there.`, R`هذا هو العكس، وهو خاطئ: $|x|$ متصلة في $0$ دون أن تكون قابلة للاشتقاق فيه.`), 'continuity-derivability'),
            no(L(R`Si $f$ n’est pas dérivable en $x_0$, alors $f$ n’est pas continue en $x_0$`, R`If $f$ is not differentiable at $x_0$, then $f$ is not continuous at $x_0$`, R`إذا لم تكن $f$ قابلة للاشتقاق في $x_0$ فإنها غير متصلة في $x_0$`), L(R`C’est la contraposée de la réciproque, fausse elle aussi ($|x|$ en $0$).`, R`That is the contrapositive of the converse, also false ($|x|$ at $0$).`, R`هذا هو الاستلزام المضاد للعكس، وهو خاطئ أيضا ($|x|$ في $0$).`), 'continuity-derivability'),
            no(L(R`$f$ est continue en $x_0$ si et seulement si elle y est dérivable`, R`$f$ is continuous at $x_0$ if and only if it is differentiable there`, R`$f$ متصلة في $x_0$ إذا وفقط إذا كانت قابلة للاشتقاق فيه`), L(R`Seul le sens « dérivable $\Rightarrow$ continue » est vrai.`, R`Only “differentiable $\Rightarrow$ continuous” is true.`, R`وحده الاتجاه «قابلة للاشتقاق $\Rightarrow$ متصلة» صحيح.`), 'continuity-derivability')
          ], answer: 0,
          explanation: L(R`Proposition 4 : dérivable $\Rightarrow$ continue. La réciproque est fausse ($|x|$, $\sqrt[3]{x}$ en $0$).`, R`Proposition 4: differentiable $\Rightarrow$ continuous. The converse is false ($|x|$, $\sqrt[3]{x}$ at $0$).`, R`الخاصية 4: قابلة للاشتقاق $\Rightarrow$ متصلة. والعكس خاطئ ($|x|$ و$\sqrt[3]{x}$ في $0$).`) },
        { id: 'd4-u2', difficulty: 1, skill: L('Test de continuité', 'The continuity test', 'اختبار الاتصال'),
          stem: L(R`$f(x)=x+1$ si $x< 0$ et $f(x)=x^2$ si $x\ge0$. $f$ est-elle dérivable en $0$ ?`, R`$f(x)=x+1$ if $x< 0$ and $f(x)=x^2$ if $x\ge0$. Is $f$ differentiable at $0$?`, R`$f(x)=x+1$ إذا كان $x< 0$ و$f(x)=x^2$ إذا كان $x\ge0$. هل $f$ قابلة للاشتقاق في $0$؟`),
          options: [
            ok(L(R`Non, car $f$ n’est pas continue en $0$`, R`No, because $f$ is not continuous at $0$`, R`لا، لأن $f$ غير متصلة في $0$`)),
            no(L('Oui, car les deux formules sont dérivables', 'Yes, because both formulas are differentiable', 'نعم، لأن الصيغتين قابلتان للاشتقاق'), L(R`Chaque formule est dérivable sur son morceau, mais au raccord il faut étudier $f$ elle-même : $\lim\limits_{0^-}f=1\neq f(0)=0$.`, R`Each formula is differentiable on its own piece, but at the join you must study $f$ itself: $\lim\limits_{0^-}f=1\neq f(0)=0$.`, R`كل صيغة قابلة للاشتقاق على جزئها، لكن في نقطة الالتحام يجب دراسة $f$ نفسها: $\lim\limits_{0^-}f=1\neq f(0)=0$.`), 'piecewise-formula'),
            no(L(R`Oui, et $f'(0)=0$`, R`Yes, and $f'(0)=0$`, R`نعم، و$f'(0)=0$`), L(R`$f'_d(0)=0$ ne suffit pas ; à gauche, $\frac{x+1-0}{x}\to-\infty$.`, R`$f'_d(0)=0$ is not enough; on the left, $\frac{x+1-0}{x}\to-\infty$.`, R`$f'_d(0)=0$ لا يكفي؛ على اليسار $\frac{x+1-0}{x}\to-\infty$.`), 'one-side-enough'),
            no(L(R`On ne peut pas conclure sans calculer $f'_g(0)$`, R`We cannot conclude without computing $f'_g(0)$`, R`لا يمكن الاستنتاج دون حساب $f'_g(0)$`), L(R`La discontinuité suffit : par contraposée de la proposition 4, $f$ n’est pas dérivable.`, R`The discontinuity is enough: by the contrapositive of Proposition 4, $f$ is not differentiable.`, R`عدم الاتصال يكفي: بالاستلزام المضاد للخاصية 4، $f$ غير قابلة للاشتقاق.`), 'proof-logic')
          ], answer: 0,
          explanation: L(R`$\lim\limits_{x\to0^-}f(x)=1$ alors que $f(0)=0$ : $f$ n’est pas continue en $0$, donc pas dérivable en $0$.`, R`$\lim\limits_{x\to0^-}f(x)=1$ while $f(0)=0$: $f$ is not continuous at $0$, hence not differentiable at $0$.`, R`$\lim\limits_{x\to0^-}f(x)=1$ بينما $f(0)=0$: $f$ غير متصلة في $0$، إذن غير قابلة للاشتقاق في $0$.`) },
        { id: 'd4-u3', difficulty: 2, skill: L('Continue sans être dérivable', 'Continuous but not differentiable', 'متصلة دون أن تكون قابلة للاشتقاق'),
          stem: L(R`Laquelle de ces fonctions est continue en $0$ mais <strong>pas</strong> dérivable en $0$ ?`, R`Which of these functions is continuous at $0$ but <strong>not</strong> differentiable at $0$?`, R`أي من هذه الدوال متصلة في $0$ لكنها <strong>غير</strong> قابلة للاشتقاق في $0$؟`),
          options: [
            ok(same(R`$x\mapsto\sqrt[3]{x}$`)),
            no(same(R`$x\mapsto x|x|$`), L(R`Son taux en $0$ vaut $|x|\to0$ : elle est dérivable, $f'(0)=0$.`, R`Its rate at $0$ is $|x|\to0$: it is differentiable, $f'(0)=0$.`, R`معدلها في $0$ يساوي $|x|\to0$: إنها قابلة للاشتقاق، $f'(0)=0$.`), 'proof-logic'),
            no(same(R`$x\mapsto\sin x$`), L(R`$\sin$ est dérivable sur $\mathbb{R}$, avec $\sin'(0)=\cos0=1$.`, R`$\sin$ is differentiable on $\mathbb{R}$, with $\sin'(0)=\cos0=1$.`, R`$\sin$ قابلة للاشتقاق على $\mathbb{R}$، مع $\sin'(0)=\cos0=1$.`), 'derivative-table'),
            no(same(R`$x\mapsto E(x)$`), L(R`La partie entière n’est même pas continue en $0$ : $\lim\limits_{0^-}E=-1\neq E(0)=0$.`, R`The floor function is not even continuous at $0$: $\lim\limits_{0^-}E=-1\neq E(0)=0$.`, R`دالة الجزء الصحيح ليست حتى متصلة في $0$: $\lim\limits_{0^-}E=-1\neq E(0)=0$.`), 'continuity-derivability')
          ], answer: 0,
          explanation: L(R`$\sqrt[3]{x}$ (prolongée aux négatifs par imparité) est continue en $0$, mais $\frac{\sqrt[3]{x}}{x}=\frac{1}{\sqrt[3]{x^2}}\to+\infty$ : pas de nombre dérivé.`, R`$\sqrt[3]{x}$ (extended to negatives by oddness) is continuous at $0$, but $\frac{\sqrt[3]{x}}{x}=\frac{1}{\sqrt[3]{x^2}}\to+\infty$: no derivative.`, R`$\sqrt[3]{x}$ (الممددة إلى السالبات بالفردية) متصلة في $0$، لكن $\frac{\sqrt[3]{x}}{x}=\frac{1}{\sqrt[3]{x^2}}\to+\infty$: لا عدد مشتق.`) }
      ],
      apply: [
        { id: 'd4-a1', difficulty: 2, skill: L('Raccord continu et dérivable', 'A continuous and differentiable join', 'التحام متصل وقابل للاشتقاق'),
          stem: L(R`$f(x)=ax+b$ si $x< 1$ et $f(x)=x^2$ si $x\ge1$. Pour quels réels $a$ et $b$ la fonction $f$ est-elle dérivable en $1$ ?`, R`$f(x)=ax+b$ if $x< 1$ and $f(x)=x^2$ if $x\ge1$. For which reals $a$ and $b$ is $f$ differentiable at $1$?`, R`$f(x)=ax+b$ إذا كان $x< 1$ و$f(x)=x^2$ إذا كان $x\ge1$. ما العددان $a$ و$b$ اللذان يجعلان $f$ قابلة للاشتقاق في $1$؟`),
          options: [
            ok(L(R`$a=2$ et $b=-1$`, R`$a=2$ and $b=-1$`, R`$a=2$ و$b=-1$`)),
            no(L(R`$a=2$ et $b=1$`, R`$a=2$ and $b=1$`, R`$a=2$ و$b=1$`), L(R`Les pentes sont égales, mais $\lim\limits_{1^-}f=3\neq f(1)=1$ : $f$ n’est pas continue, donc pas dérivable.`, R`The slopes match, but $\lim\limits_{1^-}f=3\neq f(1)=1$: $f$ is not continuous, so not differentiable.`, R`الميلان متساويان لكن $\lim\limits_{1^-}f=3\neq f(1)=1$: $f$ غير متصلة، إذن غير قابلة للاشتقاق.`), 'continuity-derivability'),
            no(L(R`$a=1$ et $b=0$`, R`$a=1$ and $b=0$`, R`$a=1$ و$b=0$`), L(R`$f$ est continue ($a+b=1$), mais $f'_g(1)=1\neq f'_d(1)=2$.`, R`$f$ is continuous ($a+b=1$), but $f'_g(1)=1\neq f'_d(1)=2$.`, R`$f$ متصلة ($a+b=1$) لكن $f'_g(1)=1\neq f'_d(1)=2$.`), 'one-side-enough'),
            no(L(R`Tout couple vérifiant $a+b=1$`, R`Any pair with $a+b=1$`, R`كل زوج يحقق $a+b=1$`), L(R`$a+b=1$ assure seulement la continuité ; il faut aussi $a=f'_d(1)=2$.`, R`$a+b=1$ only ensures continuity; we also need $a=f'_d(1)=2$.`, R`$a+b=1$ يضمن الاتصال فقط؛ يلزم أيضا $a=f'_d(1)=2$.`), 'continuity-derivability')
          ], answer: 0,
          explanation: L(R`Continuité en $1$ : $a+b=1$. Avec cette condition, à gauche $\frac{ax+b-1}{x-1}=\frac{a(x-1)}{x-1}=a$ ; à droite $\frac{x^2-1}{x-1}\to2$. Donc $a=2$ et $b=-1$.`, R`Continuity at $1$: $a+b=1$. With it, on the left $\frac{ax+b-1}{x-1}=\frac{a(x-1)}{x-1}=a$; on the right $\frac{x^2-1}{x-1}\to2$. So $a=2$ and $b=-1$.`, R`الاتصال في $1$: $a+b=1$. بهذا الشرط، على اليسار $\frac{ax+b-1}{x-1}=\frac{a(x-1)}{x-1}=a$؛ وعلى اليمين $\frac{x^2-1}{x-1}\to2$. إذن $a=2$ و$b=-1$.`) },
        { id: 'd4-a2', difficulty: 2, skill: L('Partie entière', 'Floor function', 'الجزء الصحيح'),
          stem: L(R`Soit $f(x)=x\,E(x)$. Que peut-on dire de $f$ en $0$ ?`, R`Let $f(x)=x\,E(x)$. What can be said about $f$ at $0$?`, R`لتكن $f(x)=x\,E(x)$. ماذا يمكن أن نقول عن $f$ في $0$؟`),
          options: [
            ok(L(R`Elle est continue en $0$ mais pas dérivable en $0$`, R`It is continuous at $0$ but not differentiable at $0$`, R`متصلة في $0$ لكنها غير قابلة للاشتقاق في $0$`)),
            no(L(R`Elle est dérivable en $0$ et $f'(0)=0$`, R`It is differentiable at $0$ and $f'(0)=0$`, R`قابلة للاشتقاق في $0$ و$f'(0)=0$`), L(R`$f'_d(0)=0$ mais à gauche, sur $[-1;0[$, $f(x)=-x$ et $f'_g(0)=-1$.`, R`$f'_d(0)=0$ but on the left, on $[-1;0[$, $f(x)=-x$ and $f'_g(0)=-1$.`, R`$f'_d(0)=0$ لكن على اليسار، على $[-1;0[$، $f(x)=-x$ و$f'_g(0)=-1$.`), 'one-side-enough'),
            no(L('Elle n’est ni continue ni dérivable en $0$', 'It is neither continuous nor differentiable at $0$', 'ليست متصلة ولا قابلة للاشتقاق في $0$'), L(R`Le saut de $E$ est « écrasé » par le facteur $x$ : $f(x)=-x\to0$ à gauche et $f(x)=0$ à droite, donc $f$ est continue.`, R`The jump of $E$ is “crushed” by the factor $x$: $f(x)=-x\to0$ on the left and $f(x)=0$ on the right, so $f$ is continuous.`, R`قفزة $E$ «يسحقها» العامل $x$: $f(x)=-x\to0$ على اليسار و$f(x)=0$ على اليمين، إذن $f$ متصلة.`), 'continuity-derivability'),
            no(L('Elle est dérivable en $0$, comme produit de fonctions dérivables', 'It is differentiable at $0$, as a product of differentiable functions', 'قابلة للاشتقاق في $0$ كجداء دوال قابلة للاشتقاق'), L(R`$E$ n’est pas dérivable (ni même continue) en $0$ : la règle du produit ne s’applique pas.`, R`$E$ is not differentiable (not even continuous) at $0$: the product rule does not apply.`, R`$E$ غير قابلة للاشتقاق (ولا حتى متصلة) في $0$: قاعدة الجداء لا تطبق.`), 'product-quotient')
          ], answer: 0,
          explanation: L(R`Sur $[-1;0[$, $E(x)=-1$ et $f(x)=-x$ ; sur $[0;1[$, $f(x)=0$. Continuité : les deux côtés tendent vers $0=f(0)$. Taux : $-1$ à gauche, $0$ à droite : non dérivable.`, R`On $[-1;0[$, $E(x)=-1$ and $f(x)=-x$; on $[0;1[$, $f(x)=0$. Continuity: both sides tend to $0=f(0)$. Rates: $-1$ on the left, $0$ on the right: not differentiable.`, R`على $[-1;0[$: $E(x)=-1$ و$f(x)=-x$؛ وعلى $[0;1[$: $f(x)=0$. الاتصال: الجهتان تؤولان إلى $0=f(0)$. المعدلات: $-1$ على اليسار و$0$ على اليمين: غير قابلة للاشتقاق.`) }
      ],
      mastery: [
        { id: 'd4-m1', difficulty: 3, skill: L('Démontrer la proposition 4', 'Proving Proposition 4', 'البرهان على الخاصية 4'),
          stem: L(R`Pour démontrer que « dérivable en $x_0$ $\Rightarrow$ continue en $x_0$ », quelle écriture de $f(x)-f(x_0)$ (pour $x\neq x_0$) faut-il utiliser ?`, R`To prove “differentiable at $x_0$ $\Rightarrow$ continuous at $x_0$”, which expression of $f(x)-f(x_0)$ (for $x\neq x_0$) should be used?`, R`للبرهان على «قابلة للاشتقاق في $x_0$ $\Rightarrow$ متصلة في $x_0$»، أي كتابة لـ $f(x)-f(x_0)$ (من أجل $x\neq x_0$) يجب استعمالها؟`),
          options: [
            ok(same(R`$(x-x_0)\cdot\dfrac{f(x)-f(x_0)}{x-x_0}$`)),
            no(same(R`$\dfrac{f(x)-f(x_0)}{x-x_0}$`), L(R`Ce n’est pas égal à $f(x)-f(x_0)$ ; et ce quotient tend vers $f'(x_0)$, pas vers $0$.`, R`This is not equal to $f(x)-f(x_0)$; and the quotient tends to $f'(x_0)$, not $0$.`, R`هذا لا يساوي $f(x)-f(x_0)$؛ وهذا الخارج يؤول إلى $f'(x_0)$ وليس إلى $0$.`), 'proof-logic'),
            no(same(R`$f'(x_0)(x-x_0)$`), L(R`C’est l’approximation affine, pas une égalité : il manque le terme $(x-x_0)\varphi(x)$.`, R`That is the affine approximation, not an equality: the term $(x-x_0)\varphi(x)$ is missing.`, R`هذا هو التقريب التآلفي وليس متساوية: ينقص الحد $(x-x_0)\varphi(x)$.`), 'proof-logic'),
            no(same(R`$\big(f(x)-f(x_0)\big)\cdot\dfrac{x-x_0}{x-x_0}$`), L(R`Cette écriture est juste mais n’avance à rien : on ne sait pas encore que $f(x)-f(x_0)\to0$, c’est ce qu’on veut prouver.`, R`This is correct but leads nowhere: we don’t know yet that $f(x)-f(x_0)\to0$; that is what we want to prove.`, R`هذه الكتابة صحيحة لكنها لا تفيد: لا نعرف بعد أن $f(x)-f(x_0)\to0$، وهذا ما نريد إثباته.`), 'proof-logic')
          ], answer: 0,
          explanation: L(R`$f(x)-f(x_0)=(x-x_0)\cdot\frac{f(x)-f(x_0)}{x-x_0}\to0\times f'(x_0)=0$, donc $\lim\limits_{x\to x_0}f(x)=f(x_0)$.`, R`$f(x)-f(x_0)=(x-x_0)\cdot\frac{f(x)-f(x_0)}{x-x_0}\to0\times f'(x_0)=0$, so $\lim\limits_{x\to x_0}f(x)=f(x_0)$.`, R`$f(x)-f(x_0)=(x-x_0)\cdot\frac{f(x)-f(x_0)}{x-x_0}\to0\times f'(x_0)=0$، إذن $\lim\limits_{x\to x_0}f(x)=f(x_0)$.`) },
        { id: 'd4-m2', difficulty: 3, skill: L('Ce qu’on peut conclure', 'What can be concluded', 'ما يمكن استنتاجه'),
          stem: L(R`On sait seulement que $f$ n’est <strong>pas</strong> dérivable en $x_0$. Que peut-on en déduire sur la continuité de $f$ en $x_0$ ?`, R`We only know that $f$ is <strong>not</strong> differentiable at $x_0$. What can we deduce about the continuity of $f$ at $x_0$?`, R`نعلم فقط أن $f$ <strong>غير</strong> قابلة للاشتقاق في $x_0$. ماذا نستنتج حول اتصال $f$ في $x_0$؟`),
          options: [
            ok(L('Rien : elle peut être continue ou non', 'Nothing: it may or may not be continuous', 'لا شيء: قد تكون متصلة وقد لا تكون')),
            no(L(R`Elle n’est pas continue en $x_0$`, R`It is not continuous at $x_0$`, R`غير متصلة في $x_0$`), L(R`Contre-exemple : $|x|$ en $0$, continue et non dérivable.`, R`Counterexample: $|x|$ at $0$, continuous and not differentiable.`, R`مثال مضاد: $|x|$ في $0$، متصلة وغير قابلة للاشتقاق.`), 'continuity-derivability'),
            no(L(R`Elle est continue en $x_0$`, R`It is continuous at $x_0$`, R`متصلة في $x_0$`), L(R`Contre-exemple : $E$ en $0$, ni continue ni dérivable.`, R`Counterexample: $E$ at $0$, neither continuous nor differentiable.`, R`مثال مضاد: $E$ في $0$، لا متصلة ولا قابلة للاشتقاق.`), 'continuity-derivability'),
            no(L(R`Elle n’est pas définie en $x_0$`, R`It is not defined at $x_0$`, R`غير معرفة في $x_0$`), L(R`$|x|$ est définie en $0$ et pourtant non dérivable : être définie ne garantit rien.`, R`$|x|$ is defined at $0$ and yet not differentiable: being defined guarantees nothing.`, R`$|x|$ معرفة في $0$ ومع ذلك غير قابلة للاشتقاق: كونها معرفة لا يضمن شيئا.`), 'proof-logic')
          ], answer: 0,
          explanation: L(R`La proposition 4 n’autorise que « dérivable $\Rightarrow$ continue » et sa contraposée « non continue $\Rightarrow$ non dérivable ». « Non dérivable » ne dit rien : $|x|$ (continue) et $E$ (discontinue) ne sont pas dérivables en $0$.`, R`Proposition 4 only gives “differentiable $\Rightarrow$ continuous” and its contrapositive “not continuous $\Rightarrow$ not differentiable”. “Not differentiable” says nothing: $|x|$ (continuous) and $E$ (discontinuous) are both non-differentiable at $0$.`, R`الخاصية 4 تعطي فقط «قابلة للاشتقاق $\Rightarrow$ متصلة» واستلزامها المضاد «غير متصلة $\Rightarrow$ غير قابلة للاشتقاق». «غير قابلة للاشتقاق» لا تقول شيئا: $|x|$ (متصلة) و$E$ (غير متصلة) كلتاهما غير قابلة للاشتقاق في $0$.`) }
      ]
    }
  };
})(window.SUITES);
