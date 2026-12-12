/* La continuité · tutor help, part 3: k5 (extension by continuity) and k6 (continuity on an interval). */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  S.tutor = S.tutor || {};
  const add = (id, hints, steps, mistakes, solution) => {
    S.tutor[id] = { hints, guidedSteps: steps.map(([goal, text, q, a]) => ({ goal, text, check: q ? { q, a } : undefined })), commonMistakes: mistakes, completeSolution: solution };
  };

  /* ───── k5 · extension by continuity ───── */
  add('k5-u1',
    [L(R`Prolonger par continuité en $0$, c’est poser en $0$ la valeur de la limite de $f$ en $0$ (si elle est finie).`, R`Extending by continuity at $0$ means setting, at $0$, the value of the limit of $f$ at $0$ (if it is finite).`, R`التمديد بالاتصال في $0$ يعني وضع قيمة نهاية $f$ في $0$ (إذا كانت منتهية).`),
     L(R`Quelle est la limite de référence $\lim\limits_{x\to0}\frac{\sin x}{x}$ ?`, R`What is the reference limit $\lim\limits_{x\to0}\frac{\sin x}{x}$?`, R`ما النهاية المرجعية $\lim\limits_{x\to0}\frac{\sin x}{x}$؟`)],
    [[L('pourquoi c’est possible', 'why it is possible', 'لماذا هذا ممكن'),
      L(R`$f$ n’est pas définie en $0$ : c’est exactement la situation où l’on prolonge, à condition que la limite soit un réel.`, R`$f$ is not defined at $0$: exactly the situation where we extend, provided the limit is a real number.`, R`$f$ غير معرفة في $0$: هذه بالضبط الحالة التي نمدد فيها، بشرط أن تكون النهاية عددا حقيقيا.`),
      L(R`Pourrait-on choisir n’importe quelle valeur en $0$ ?`, R`Could any value be chosen at $0$?`, R`هل يمكن اختيار أي قيمة في $0$؟`),
      L(R`Non : une seule valeur rend $g$ continue, la limite.`, R`No: only one value makes $g$ continuous, the limit.`, R`لا: قيمة واحدة فقط تجعل $g$ متصلة، هي النهاية.`)],
     [L('la valeur', 'the value', 'القيمة'),
      L(R`Attention : $\sin0=0$ ne donne pas la limite de $\frac{\sin x}{x}$ (forme $\frac00$). Utilise la limite de référence pour écrire $g(0)$.`, R`Careful: $\sin0=0$ doesn’t give the limit of $\frac{\sin x}{x}$ (form $\frac00$). Use the reference limit to write $g(0)$.`, R`انتبه: $\sin0=0$ لا يعطي نهاية $\frac{\sin x}{x}$ (شكل $\frac00$). استعمل النهاية المرجعية لكتابة $g(0)$.`)]],
    [L(R`Prendre $\sin0$ pour la valeur du prolongement.`, R`Taking $\sin0$ as the value of the extension.`, R`أخذ $\sin0$ قيمةً للتمديد.`)],
    L(R`<p>$\lim\limits_{x\to0}\frac{\sin x}{x}=1$ est finie. Le prolongement est $g(x)=\frac{\sin x}{x}$ pour $x\neq0$ et $g(0)=1$.</p>`,
      R`<p>$\lim\limits_{x\to0}\frac{\sin x}{x}=1$ is finite. The extension is $g(x)=\frac{\sin x}{x}$ for $x\neq0$ and $g(0)=1$.</p>`,
      R`<p>$\lim\limits_{x\to0}\frac{\sin x}{x}=1$ منتهية. التمديد هو $g(x)=\frac{\sin x}{x}$ من أجل $x\neq0$ و$g(0)=1$.</p>`));

  add('k5-u2',
    [L(R`Une fonction non définie en $0$ est prolongeable par continuité en $0$ si sa limite en $0$ existe et est finie.`, R`A function not defined at $0$ can be extended by continuity at $0$ if its limit at $0$ exists and is finite.`, R`الدالة غير المعرفة في $0$ قابلة للتمديد بالاتصال في $0$ إذا كانت نهايتها في $0$ موجودة ومنتهية.`),
     L(R`Pour chaque fonction : limite infinie ? limites à gauche et à droite différentes ? limite réelle ?`, R`For each function: infinite limit? different left and right limits? real limit?`, R`لكل دالة: نهاية لانهائية؟ نهايتان مختلفتان على اليسار واليمين؟ نهاية حقيقية؟`)],
    [[L('éliminer', 'rule out', 'الاستبعاد'),
      L(R`$\frac1{x^2}\to+\infty$ ; $\frac{|x|}{x}$ vaut $1$ à droite et $-1$ à gauche ; $\frac{\sin x}{x^2}=\frac{\sin x}{x}\cdot\frac1x$ tend vers l’infini.`, R`$\frac1{x^2}\to+\infty$; $\frac{|x|}{x}$ is $1$ on the right and $-1$ on the left; $\frac{\sin x}{x^2}=\frac{\sin x}{x}\cdot\frac1x$ tends to infinity.`, R`$\frac1{x^2}\to+\infty$؛ $\frac{|x|}{x}$ تساوي $1$ على اليمين و$-1$ على اليسار؛ $\frac{\sin x}{x^2}=\frac{\sin x}{x}\cdot\frac1x$ تؤول إلى اللانهاية.`),
      L(R`Pourquoi des limites latérales différentes empêchent-elles le prolongement ?`, R`Why do different one-sided limits prevent the extension?`, R`لماذا تمنع النهايتان الجانبيتان المختلفتان التمديد؟`),
      L(R`Une seule valeur en $0$ ne peut pas raccorder les deux côtés.`, R`A single value at $0$ cannot join both sides.`, R`قيمة واحدة في $0$ لا يمكن أن تربط الجهتين.`)],
     [L('la fonction restante', 'the remaining function', 'الدالة المتبقية'),
      L(R`Rappelle la limite de référence en $0$ qui contient $1-\cos x$ et $x^2$. Est-elle finie ?`, R`Recall the reference limit at $0$ involving $1-\cos x$ and $x^2$. Is it finite?`, R`تذكر النهاية المرجعية في $0$ التي تحتوي على $1-\cos x$ و$x^2$. هل هي منتهية؟`)]],
    [L(R`Croire qu’une fonction non définie en $0$ n’est jamais prolongeable.`, R`Believing a function undefined at $0$ can never be extended.`, R`الاعتقاد أن الدالة غير المعرفة في $0$ لا تقبل التمديد أبدا.`)],
    L(R`<p>$x\mapsto\dfrac{1-\cos x}{x^2}$ tend vers $\frac12$ en $0$ : on la prolonge en posant $\frac12$ en $0$.</p><p>Les autres ne le sont pas : limite infinie ($\frac1{x^2}$, $\frac{\sin x}{x^2}$) ou limites latérales distinctes ($\frac{|x|}{x}$).</p>`,
      R`<p>$x\mapsto\dfrac{1-\cos x}{x^2}$ tends to $\frac12$ at $0$: it is extended by setting $\frac12$ at $0$.</p><p>The others cannot be: infinite limit ($\frac1{x^2}$, $\frac{\sin x}{x^2}$) or distinct one-sided limits ($\frac{|x|}{x}$).</p>`,
      R`<p>$x\mapsto\dfrac{1-\cos x}{x^2}$ تؤول إلى $\frac12$ في $0$: نمددها بوضع $\frac12$ في $0$.</p><p>الأخرى لا تقبل التمديد: نهاية لانهائية ($\frac1{x^2}$ و$\frac{\sin x}{x^2}$) أو نهايتان جانبيتان مختلفتان ($\frac{|x|}{x}$).</p>`));

  add('k5-a1',
    [L(R`En $-1$, numérateur et dénominateur s’annulent : le numérateur est divisible par $x+1$.`, R`At $-1$, numerator and denominator both vanish: the numerator is divisible by $x+1$.`, R`عند $-1$ ينعدم البسط والمقام: البسط قابل للقسمة على $x+1$.`),
     L(R`Fais la division (ou identifie les coefficients) : $x^3-2x^2+3x+6=(x+1)(x^2+bx+c)$.`, R`Divide (or match coefficients): $x^3-2x^2+3x+6=(x+1)(x^2+bx+c)$.`, R`أنجز القسمة (أو طابق المعاملات): $x^3-2x^2+3x+6=(x+1)(x^2+bx+c)$.`)],
    [[L('factoriser', 'factor', 'التعميل'),
      L(R`En développant $(x+1)(x^2+bx+c)$ : $b+1=-2$ et $c=6$.`, R`Expanding $(x+1)(x^2+bx+c)$: $b+1=-2$ and $c=6$.`, R`بنشر $(x+1)(x^2+bx+c)$: $b+1=-2$ و$c=6$.`),
      L(R`Quel est le quotient ?`, R`What is the quotient?`, R`ما الخارج؟`),
      L(R`$x^2-3x+6$ (contrôle : le coefficient de $x$ vaut $c+b=3$).`, R`$x^2-3x+6$ (check: the coefficient of $x$ is $c+b=3$).`, R`$x^2-3x+6$ (تحقق: معامل $x$ هو $c+b=3$).`)],
     [L('la valeur', 'the value', 'القيمة'),
      L(R`Calcule $x^2-3x+6$ en $x=-1$. Attention : $-3\times(-1)$ est positif.`, R`Evaluate $x^2-3x+6$ at $x=-1$. Careful: $-3\times(-1)$ is positive.`, R`احسب $x^2-3x+6$ عند $x=-1$. انتبه: $-3\times(-1)$ موجب.`)]],
    [L(R`Une erreur de signe sur $-3\times(-1)$.`, R`A sign error on $-3\times(-1)$.`, R`خطأ في الإشارة في $-3\times(-1)$.`),
     L(R`Conclure qu’aucun prolongement n’existe devant $\frac00$.`, R`Concluding no extension exists from $\frac00$.`, R`استنتاج عدم وجود تمديد أمام $\frac00$.`)],
    L(R`<p>$x^3-2x^2+3x+6=(x+1)(x^2-3x+6)$, donc pour $x\neq-1$ : $f(x)=x^2-3x+6\xrightarrow[x\to-1]{}1+3+6=10$.</p><p>On prolonge $f$ en posant la valeur $10$ en $-1$.</p>`,
      R`<p>$x^3-2x^2+3x+6=(x+1)(x^2-3x+6)$, so for $x\neq-1$: $f(x)=x^2-3x+6\xrightarrow[x\to-1]{}1+3+6=10$.</p><p>Extend $f$ by setting the value $10$ at $-1$.</p>`,
      R`<p>$x^3-2x^2+3x+6=(x+1)(x^2-3x+6)$، إذن من أجل $x\neq-1$: $f(x)=x^2-3x+6\xrightarrow[x\to-1]{}1+3+6=10$.</p><p>نمدد $f$ بوضع القيمة $10$ عند $-1$.</p>`));

  add('k5-a2',
    [L(R`Commence par la valeur absolue : quel est le signe de $x^2+4x=x(x+4)$ près de $-3$ ?`, R`Start with the absolute value: what is the sign of $x^2+4x=x(x+4)$ near $-3$?`, R`ابدأ بالقيمة المطلقة: ما إشارة $x^2+4x=x(x+4)$ قرب $-3$؟`),
     L(R`Une fois la valeur absolue enlevée, le numérateur s’annule en $-3$ : factorise par $x+3$.`, R`Once the absolute value is removed, the numerator vanishes at $-3$: factor out $x+3$.`, R`بعد إزالة القيمة المطلقة ينعدم البسط عند $-3$: عمّل بـ $x+3$.`)],
    [[L('enlever la valeur absolue', 'remove the absolute value', 'إزالة القيمة المطلقة'),
      L(R`Pour $x\in\,]-4;0[$, $x<0$ et $x+4>0$, donc $x^2+4x<0$ et $|x^2+4x|=-x^2-4x$.`, R`For $x\in\,]-4;0[$, $x<0$ and $x+4>0$, so $x^2+4x<0$ and $|x^2+4x|=-x^2-4x$.`, R`من أجل $x\in\,]-4;0[$: $x<0$ و$x+4>0$، إذن $x^2+4x<0$ و$|x^2+4x|=-x^2-4x$.`),
      L(R`Factorise $-x^2-4x-3$.`, R`Factor $-x^2-4x-3$.`, R`عمّل $-x^2-4x-3$.`),
      L(R`$-(x+1)(x+3)$.`, R`$-(x+1)(x+3)$.`, R`$-(x+1)(x+3)$.`)],
     [L('simplifier et conclure', 'simplify and conclude', 'التبسيط والاستنتاج'),
      L(R`Après simplification par $x+3$, il reste $-(x+1)$. Calcule sa valeur en $-3$ en surveillant les signes.`, R`After cancelling $x+3$, $-(x+1)$ remains. Evaluate it at $-3$, watching the signs.`, R`بعد الاختزال بـ $x+3$ يبقى $-(x+1)$. احسب قيمته عند $-3$ مع الانتباه للإشارات.`)]],
    [L(R`Oublier la valeur absolue : on croit alors à une limite infinie ($9-12-3\neq0$).`, R`Forgetting the absolute value: you then believe in an infinite limit ($9-12-3\neq0$).`, R`نسيان القيمة المطلقة: نعتقد حينئذ بنهاية لانهائية ($9-12-3\neq0$).`),
     L(R`Une erreur de signe dans $-(-3+1)$.`, R`A sign error in $-(-3+1)$.`, R`خطأ في الإشارة في $-(-3+1)$.`)],
    L(R`<p>Pour $x\in\,]-4;0[$ : $|x^2+4x|-3=-x^2-4x-3=-(x+1)(x+3)$, donc $f(x)=-(x+1)$ pour $x\neq-3$.</p><p>$\lim\limits_{x\to-3}f(x)=-(-3+1)=2$ : le prolongement vaut $2$ en $-3$.</p>`,
      R`<p>For $x\in\,]-4;0[$: $|x^2+4x|-3=-x^2-4x-3=-(x+1)(x+3)$, so $f(x)=-(x+1)$ for $x\neq-3$.</p><p>$\lim\limits_{x\to-3}f(x)=-(-3+1)=2$: the extension takes the value $2$ at $-3$.</p>`,
      R`<p>من أجل $x\in\,]-4;0[$: $|x^2+4x|-3=-x^2-4x-3=-(x+1)(x+3)$، إذن $f(x)=-(x+1)$ من أجل $x\neq-3$.</p><p>$\lim\limits_{x\to-3}f(x)=-(-3+1)=2$: التمديد يأخذ القيمة $2$ عند $-3$.</p>`));

  add('k5-m1',
    [L(R`$\sin\frac{1}{x-1}$ n’a pas de limite en $1$, mais il est borné. Le facteur $x-1$, lui, tend vers une limite connue.`, R`$\sin\frac{1}{x-1}$ has no limit at $1$, but it is bounded. The factor $x-1$ has a known limit.`, R`$\sin\frac{1}{x-1}$ ليست لها نهاية في $1$ لكنها محدودة. أما العامل $x-1$ فله نهاية معروفة.`),
     L(R`Majore $|f(x)|$ en utilisant $|\sin|\le1$.`, R`Bound $|f(x)|$ using $|\sin|\le1$.`, R`كبّر $|f(x)|$ باستعمال $|\sin|\le1$.`)],
    [[L('majorer', 'bound', 'التكبير'),
      L(R`$|f(x)|=|x-1|\cdot\left|\sin\frac{1}{x-1}\right|\le|x-1|$.`, R`$|f(x)|=|x-1|\cdot\left|\sin\frac{1}{x-1}\right|\le|x-1|$.`, R`$|f(x)|=|x-1|\cdot\left|\sin\frac{1}{x-1}\right|\le|x-1|$.`),
      L(R`Peut-on utiliser $\frac{\sin u}{u}\to1$ ici ?`, R`Can $\frac{\sin u}{u}\to1$ be used here?`, R`هل يمكن استعمال $\frac{\sin u}{u}\to1$ هنا؟`),
      L(R`Non : $u=\frac{1}{x-1}$ tend vers l’infini, pas vers $0$.`, R`No: $u=\frac{1}{x-1}$ tends to infinity, not to $0$.`, R`لا: $u=\frac{1}{x-1}$ يؤول إلى اللانهاية وليس إلى $0$.`)],
     [L('conclure avec la définition', 'conclude with the definition', 'الاستنتاج بالتعريف'),
      L(R`Avec $\alpha=\varepsilon$ : si $0<|x-1|<\alpha$, que peux-tu dire de $|f(x)|$ ? Déduis-en la limite, puis la valeur du prolongement.`, R`With $\alpha=\varepsilon$: if $0<|x-1|<\alpha$, what can you say about $|f(x)|$? Deduce the limit, then the value of the extension.`, R`مع $\alpha=\varepsilon$: إذا كان $0<|x-1|<\alpha$، ماذا تقول عن $|f(x)|$؟ استنتج النهاية ثم قيمة التمديد.`)]],
    [L(R`Conclure « pas de prolongement » parce qu’un facteur n’a pas de limite.`, R`Concluding “no extension” because one factor has no limit.`, R`استنتاج «لا تمديد» لأن أحد العاملين ليست له نهاية.`),
     L(R`Appliquer $\frac{\sin u}{u}\to1$ alors que $u\to\infty$.`, R`Applying $\frac{\sin u}{u}\to1$ although $u\to\infty$.`, R`تطبيق $\frac{\sin u}{u}\to1$ رغم أن $u\to\infty$.`)],
    L(R`<p>$|f(x)|\le|x-1|$ car $|\sin|\le1$. Avec $\alpha=\varepsilon$ : $0<|x-1|<\alpha\Rightarrow|f(x)-0|<\varepsilon$. Donc $\lim\limits_{x\to1}f(x)=0$.</p><p>$f$ est prolongeable par continuité en $1$, avec la valeur $0$ : on pose $g(1)=0$.</p>`,
      R`<p>$|f(x)|\le|x-1|$ since $|\sin|\le1$. With $\alpha=\varepsilon$: $0<|x-1|<\alpha\Rightarrow|f(x)-0|<\varepsilon$. So $\lim\limits_{x\to1}f(x)=0$.</p><p>$f$ can be extended by continuity at $1$, with the value $0$: set $g(1)=0$.</p>`,
      R`<p>$|f(x)|\le|x-1|$ لأن $|\sin|\le1$. مع $\alpha=\varepsilon$: إذا كان $0<|x-1|<\alpha$ فإن $|f(x)-0|<\varepsilon$. إذن $\lim\limits_{x\to1}f(x)=0$.</p><p>$f$ قابلة للتمديد بالاتصال في $1$ بالقيمة $0$: نضع $g(1)=0$.</p>`));

  add('k5-m2',
    [L(R`Si le numérateur ne s’annule pas en $2$, le quotient tend vers l’infini : pas de prolongement. Écris donc la condition « numérateur nul en $2$ ».`, R`If the numerator doesn’t vanish at $2$, the quotient tends to infinity: no extension. So write the condition “numerator zero at $2$”.`, R`إذا لم ينعدم البسط عند $2$ يؤول الخارج إلى اللانهاية: لا تمديد. اكتب إذن الشرط «البسط منعدم عند $2$».`),
     L(R`Avec la valeur de $m$ trouvée, factorise le numérateur par $x-2$ et calcule la limite.`, R`With the value of $m$ found, factor the numerator by $x-2$ and compute the limit.`, R`بقيمة $m$ المحصل عليها، عمّل البسط بـ $x-2$ واحسب النهاية.`)],
    [[L('condition nécessaire', 'necessary condition', 'الشرط اللازم'),
      L(R`Le numérateur en $2$ vaut $4+2m-6=2m-2$.`, R`The numerator at $2$ is $4+2m-6=2m-2$.`, R`البسط عند $2$ يساوي $4+2m-6=2m-2$.`),
      L(R`Pour quelle valeur de $m$ s’annule-t-il ?`, R`For which $m$ does it vanish?`, R`من أجل أي قيمة لـ $m$ ينعدم؟`),
      L(R`$2m-2=0$, une seule valeur.`, R`$2m-2=0$, a single value.`, R`$2m-2=0$، قيمة واحدة.`)],
     [L('factoriser et conclure', 'factor and conclude', 'التعميل والاستنتاج'),
      L(R`Avec cette valeur, le numérateur est $x^2+x-6$. Trouve l’autre racine (produit des racines $=-6$), simplifie et calcule la limite en $2$.`, R`With that value, the numerator is $x^2+x-6$. Find the other root (product of roots $=-6$), simplify and compute the limit at $2$.`, R`بهذه القيمة يصبح البسط $x^2+x-6$. أوجد الجذر الآخر (جداء الجذرين $=-6$)، بسّط واحسب النهاية عند $2$.`)]],
    [L(R`Croire que définir $f(2)$ suffit, quel que soit $m$.`, R`Believing that defining $f(2)$ is enough, whatever $m$.`, R`الاعتقاد أن تعريف $f(2)$ يكفي مهما كان $m$.`),
     L(R`Donner la valeur du numérateur ($0$) au lieu de la limite du quotient.`, R`Giving the numerator’s value ($0$) instead of the quotient’s limit.`, R`إعطاء قيمة البسط ($0$) بدل نهاية الخارج.`)],
    L(R`<p>Condition nécessaire : $4+2m-6=0$, soit $m=1$. Alors $x^2+x-6=(x-2)(x+3)$ et, pour $x\neq2$, $f(x)=x+3\to5$.</p><p>$m=1$, valeur $5$.</p>`,
      R`<p>Necessary condition: $4+2m-6=0$, i.e. $m=1$. Then $x^2+x-6=(x-2)(x+3)$ and, for $x\neq2$, $f(x)=x+3\to5$.</p><p>$m=1$, value $5$.</p>`,
      R`<p>شرط لازم: $4+2m-6=0$، أي $m=1$. إذن $x^2+x-6=(x-2)(x+3)$، ومن أجل $x\neq2$: $f(x)=x+3\to5$.</p><p>$m=1$، القيمة $5$.</p>`));

  /* ───── k6 · continuity on an interval ───── */
  add('k6-u2',
    [L(R`Sur un intervalle, il faut la continuité en chaque point intérieur, à droite en une borne gauche incluse, à gauche en une borne droite incluse.`, R`On an interval, you need continuity at every interior point, right-continuity at an included left endpoint, left-continuity at an included right endpoint.`, R`على مجال يلزم الاتصال في كل نقطة داخلية، وعلى اليمين في طرف أيسر مغلق، وعلى اليسار في طرف أيمن مغلق.`),
     L(R`$g(x)=x-E(x)$ saute aux entiers : à gauche d’un entier $n$, $g\to1$, alors que $g(n)=0$.`, R`$g(x)=x-E(x)$ jumps at integers: left of an integer $n$, $g\to1$, while $g(n)=0$.`, R`$g(x)=x-E(x)$ تقفز عند الأعداد الصحيحة: على يسار عدد صحيح $n$ تؤول $g$ إلى $1$ بينما $g(n)=0$.`)],
    [[L('formule par morceaux', 'piecewise formula', 'الصيغة بالأجزاء'),
      L(R`Sur $[n;n+1[$, $g(x)=x-n$ : affine, donc continue, et continue à droite en $n$.`, R`On $[n;n+1[$, $g(x)=x-n$: affine, hence continuous, and right-continuous at $n$.`, R`على $[n;n+1[$: $g(x)=x-n$ تآلفية، إذن متصلة، ومتصلة على اليمين في $n$.`),
      L(R`Que vaut $\lim\limits_{x\to n^-}g(x)$ ?`, R`What is $\lim\limits_{x\to n^-}g(x)$?`, R`ما قيمة $\lim\limits_{x\to n^-}g(x)$؟`),
      L(R`$1$, différent de $g(n)=0$.`, R`$1$, different from $g(n)=0$.`, R`$1$، تختلف عن $g(n)=0$.`)],
     [L('tester les intervalles', 'test the intervals', 'اختبار المجالات'),
      L(R`Un intervalle qui contient un entier en point intérieur ou en borne droite incluse ne convient pas. Lequel ne contient un entier qu’en borne gauche ?`, R`An interval containing an integer as an interior point or as an included right endpoint fails. Which one contains an integer only as its left endpoint?`, R`المجال الذي يحتوي على عدد صحيح كنقطة داخلية أو كطرف أيمن مغلق لا يصلح. أيها يحتوي على عدد صحيح فقط كطرف أيسر؟`)]],
    [L(R`Exiger la continuité des deux côtés en une borne de l’intervalle.`, R`Requiring two-sided continuity at an endpoint of the interval.`, R`اشتراط الاتصال من الجهتين في طرف المجال.`)],
    L(R`<p>Sur $[1;2[$, $g(x)=x-1$ : polynomiale, donc continue en tout point intérieur, et continue à droite en $1$. $g$ est continue sur $[1;2[$.</p><p>Les autres échouent : en $2$ ($[1;2]$) et en $1$ ($[0;1]$, $]0;2[$), la limite à gauche vaut $1\neq0$.</p>`,
      R`<p>On $[1;2[$, $g(x)=x-1$: polynomial, hence continuous at every interior point, and right-continuous at $1$. $g$ is continuous on $[1;2[$.</p><p>The others fail: at $2$ ($[1;2]$) and at $1$ ($[0;1]$, $]0;2[$), the left limit is $1\neq0$.</p>`,
      R`<p>على $[1;2[$: $g(x)=x-1$ حدودية، إذن متصلة في كل نقطة داخلية ومتصلة على اليمين في $1$. $g$ متصلة على $[1;2[$.</p><p>المجالات الأخرى تفشل: في $2$ ($[1;2]$) وفي $1$ ($[0;1]$ و$]0;2[$) النهاية على اليسار تساوي $1\neq0$.</p>`));

  add('k6-a1',
    [L(R`Deux contraintes : la racine exige $4-x^2\ge0$, le quotient exige $x-1\neq0$.`, R`Two constraints: the root needs $4-x^2\ge0$, the quotient needs $x-1\neq0$.`, R`قيدان: الجذر يتطلب $4-x^2\ge0$ والخارج يتطلب $x-1\neq0$.`),
     L(R`Aux bornes où $4-x^2=0$, la racine est continue du côté intérieur : ces bornes sont incluses.`, R`At the endpoints where $4-x^2=0$, the root is continuous from the inside: those endpoints are included.`, R`في الطرفين حيث $4-x^2=0$ يكون الجذر متصلا من الجهة الداخلية: هذان الطرفان مشمولان.`)],
    [[L('la racine', 'the root', 'الجذر'),
      L(R`$4-x^2\ge0\iff x^2\le4\iff-2\le x\le2$.`, R`$4-x^2\ge0\iff x^2\le4\iff-2\le x\le2$.`, R`$4-x^2\ge0\iff x^2\le4\iff-2\le x\le2$.`),
      L(R`Où le dénominateur s’annule-t-il ?`, R`Where does the denominator vanish?`, R`أين ينعدم المقام؟`),
      L(R`En $x=1$, qui est dans $[-2;2]$.`, R`At $x=1$, which lies in $[-2;2]$.`, R`عند $x=1$، وهو في $[-2;2]$.`)],
     [L('assembler', 'put it together', 'التجميع'),
      L(R`Retire $1$ de $[-2;2]$ en gardant les bornes $\pm2$ : écris l’ensemble obtenu comme une réunion de deux intervalles.`, R`Remove $1$ from $[-2;2]$, keeping the endpoints $\pm2$: write the result as a union of two intervals.`, R`احذف $1$ من $[-2;2]$ مع الإبقاء على الطرفين $\pm2$: اكتب المجموعة المحصل عليها كاتحاد مجالين.`)]],
    [L(R`Exclure $\pm2$ : la racine y est continue du côté intérieur.`, R`Excluding $\pm2$: the root is continuous there from the inside.`, R`استبعاد $\pm2$: الجذر متصل فيهما من الجهة الداخلية.`),
     L(R`Se tromper de sens dans $4-x^2\ge0$.`, R`Getting $4-x^2\ge0$ the wrong way round.`, R`الخطأ في اتجاه $4-x^2\ge0$.`)],
    L(R`<p>$x\mapsto\sqrt{4-x^2}$ est continue sur $[-2;2]$, et $x-1$ est continue et non nulle sur $[-2;1[$ et sur $]1;2]$.</p><p>Comme quotient, $f$ est continue sur $[-2;1[\,\cup\,]1;2]$.</p>`,
      R`<p>$x\mapsto\sqrt{4-x^2}$ is continuous on $[-2;2]$, and $x-1$ is continuous and nonzero on $[-2;1[$ and on $]1;2]$.</p><p>As a quotient, $f$ is continuous on $[-2;1[\,\cup\,]1;2]$.</p>`,
      R`<p>$x\mapsto\sqrt{4-x^2}$ متصلة على $[-2;2]$، و$x-1$ متصلة وغير منعدمة على $[-2;1[$ وعلى $]1;2]$.</p><p>كخارج، $f$ متصلة على $[-2;1[\,\cup\,]1;2]$.</p>`));

  add('k6-a2',
    [L(R`$E$ n’est pas continue sur $[0;2]$, donc la règle du produit ne s’applique pas directement. Écris $f$ morceau par morceau.`, R`$E$ isn’t continuous on $[0;2]$, so the product rule doesn’t apply directly. Write $f$ piece by piece.`, R`$E$ ليست متصلة على $[0;2]$، فقاعدة الجداء لا تطبق مباشرة. اكتب $f$ جزءا جزءا.`),
     L(R`Examine les points où $E$ saute : $1$ et $2$.`, R`Examine the points where $E$ jumps: $1$ and $2$.`, R`افحص النقط التي تقفز فيها $E$: $1$ و$2$.`)],
    [[L('par morceaux', 'piecewise', 'بالأجزاء'),
      L(R`Sur $[0;1[$, $E(x)=0$ donc $f(x)=0$ ; sur $[1;2[$, $E(x)=1$ donc $f(x)=x$ ; et $f(2)=2E(2)=4$.`, R`On $[0;1[$, $E(x)=0$ so $f(x)=0$; on $[1;2[$, $E(x)=1$ so $f(x)=x$; and $f(2)=2E(2)=4$.`, R`على $[0;1[$: $E(x)=0$ إذن $f(x)=0$؛ على $[1;2[$: $E(x)=1$ إذن $f(x)=x$؛ و$f(2)=2E(2)=4$.`),
      L(R`Que vaut la limite à gauche en $1$, et $f(1)$ ?`, R`What are the left limit at $1$ and $f(1)$?`, R`ما قيمة النهاية على اليسار في $1$، و$f(1)$؟`),
      L(R`$\lim\limits_{x\to1^-}f(x)=0$ alors que $f(1)=1$.`, R`$\lim\limits_{x\to1^-}f(x)=0$ while $f(1)=1$.`, R`$\lim\limits_{x\to1^-}f(x)=0$ بينما $f(1)=1$.`)],
     [L('en $0$ et en $2$', 'at $0$ and at $2$', 'في $0$ وفي $2$'),
      L(R`En $0$ (borne gauche), seule la continuité à droite compte. En $2$, compare $\lim\limits_{x\to2^-}f(x)$ et $f(2)$. Rassemble tes conclusions.`, R`At $0$ (left endpoint), only right-continuity matters. At $2$, compare $\lim\limits_{x\to2^-}f(x)$ with $f(2)$. Gather your conclusions.`, R`في $0$ (طرف أيسر) يهم الاتصال على اليمين فقط. في $2$ قارن $\lim\limits_{x\to2^-}f(x)$ بـ $f(2)$. اجمع استنتاجاتك.`)]],
    [L(R`Appliquer la règle du produit avec $E$, qui n’est pas continue.`, R`Applying the product rule with $E$, which is not continuous.`, R`تطبيق قاعدة الجداء مع $E$ غير المتصلة.`),
     L(R`Oublier le saut en $1$, ou exiger la continuité à gauche en $0$.`, R`Missing the jump at $1$, or requiring left-continuity at $0$.`, R`إغفال القفزة في $1$ أو اشتراط الاتصال على اليسار في $0$.`)],
    L(R`<p>$f=0$ sur $[0;1[$, $f(x)=x$ sur $[1;2[$, $f(2)=4$. Ces deux formules sont continues (et à droite en $0$ et en $1$).</p><p>En $1$ : $\lim\limits_{x\to1^-}f=0\neq1=f(1)$. En $2$ : $\lim\limits_{x\to2^-}f=2\neq4=f(2)$.</p><p>Continue sur $[0;1[$ et sur $[1;2[$, mais pas sur $[0;2]$.</p>`,
      R`<p>$f=0$ on $[0;1[$, $f(x)=x$ on $[1;2[$, $f(2)=4$. Both formulas are continuous (and right-continuous at $0$ and at $1$).</p><p>At $1$: $\lim\limits_{x\to1^-}f=0\neq1=f(1)$. At $2$: $\lim\limits_{x\to2^-}f=2\neq4=f(2)$.</p><p>Continuous on $[0;1[$ and on $[1;2[$, but not on $[0;2]$.</p>`,
      R`<p>$f=0$ على $[0;1[$، $f(x)=x$ على $[1;2[$، $f(2)=4$. الصيغتان متصلتان (ومتصلتان على اليمين في $0$ وفي $1$).</p><p>في $1$: $\lim\limits_{x\to1^-}f=0\neq1=f(1)$. في $2$: $\lim\limits_{x\to2^-}f=2\neq4=f(2)$.</p><p>متصلة على $[0;1[$ وعلى $[1;2[$ لكنها غير متصلة على $[0;2]$.</p>`));

  add('k6-m1',
    [L(R`Le seul point délicat est le point de jonction $b$ : de quelle continuité a-t-on besoin en $b$ pour être continue sur l’intervalle réuni ?`, R`The only delicate point is the junction $b$: which continuity is needed at $b$ to be continuous on the joined interval?`, R`النقطة الدقيقة الوحيدة هي نقطة الالتقاء $b$: أي اتصال نحتاجه في $b$ لتكون الدالة متصلة على المجال الموحد؟`),
     L(R`Pour les autres propositions, cherche un contre-exemple simple (partie entière, $\frac{|x|}{x}$, fonction signe).`, R`For the other statements, look for a simple counterexample (floor function, $\frac{|x|}{x}$, sign function).`, R`بالنسبة للعبارات الأخرى ابحث عن مثال مضاد بسيط (الجزء الصحيح، $\frac{|x|}{x}$، دالة الإشارة).`)],
    [[L('le point de jonction', 'the junction point', 'نقطة الالتقاء'),
      L(R`La continuité sur un intervalle fermé à droite en $b$ donne la continuité à gauche en $b$ ; sur un intervalle fermé à gauche en $b$, la continuité à droite.`, R`Continuity on an interval closed on the right at $b$ gives left-continuity at $b$; on an interval closed on the left at $b$, right-continuity.`, R`الاتصال على مجال مغلق يمينا في $b$ يعطي الاتصال على اليسار في $b$؛ وعلى مجال مغلق يسارا في $b$ يعطي الاتصال على اليمين.`),
      L(R`Si l’un des intervalles est ouvert en $b$, que manque-t-il ?`, R`If one of the intervals is open at $b$, what is missing?`, R`إذا كان أحد المجالين مفتوحا في $b$، ماذا ينقص؟`),
      L(R`Une continuité latérale en $b$ (exemple : $E$ sur $[0;1[$ et $[1;2]$).`, R`A one-sided continuity at $b$ (example: $E$ on $[0;1[$ and $[1;2]$).`, R`اتصال جانبي في $b$ (مثال: $E$ على $[0;1[$ و$[1;2]$).`)],
     [L('la valeur absolue', 'the absolute value', 'القيمة المطلقة'),
      L(R`Si $f=1$ sur $[0;+\infty[$ et $f=-1$ ailleurs, $|f|$ est continue : et $f$ ? Choisis alors la seule affirmation toujours vraie.`, R`If $f=1$ on $[0;+\infty[$ and $f=-1$ elsewhere, $|f|$ is continuous: and $f$? Then pick the only statement that is always true.`, R`إذا كانت $f=1$ على $[0;+\infty[$ و$f=-1$ في الباقي فإن $|f|$ متصلة: وماذا عن $f$؟ اختر إذن العبارة الوحيدة الصحيحة دائما.`)]],
    [L(R`Oublier qu’en $b$ il faut les deux continuités latérales, avec la même valeur $f(b)$.`, R`Forgetting that both one-sided continuities are needed at $b$, with the same value $f(b)$.`, R`نسيان أنه يلزم في $b$ الاتصالان الجانبيان بنفس القيمة $f(b)$.`)],
    L(R`<p>En $b$ : la continuité sur $[a,b]$ donne la continuité à gauche, celle sur $[b,c]$ la continuité à droite, avec la même valeur $f(b)$ ; donc $f$ est continue en $b$, et partout ailleurs sur $[a,c]$.</p><p>Continue sur $[a,b]$ et sur $[b,c]$ $\Rightarrow$ continue sur $[a,c]$.</p><p>Contre-exemples pour les autres : $E$ sur $[0;1[$ et $[1;2]$ ; $\frac{|x|}{x}$ prolongée en $0$ ; la fonction signe, dont la valeur absolue est constante.</p>`,
      R`<p>At $b$: continuity on $[a,b]$ gives left-continuity, continuity on $[b,c]$ gives right-continuity, with the same value $f(b)$; so $f$ is continuous at $b$, and everywhere else on $[a,c]$.</p><p>Continuous on $[a,b]$ and on $[b,c]$ $\Rightarrow$ continuous on $[a,c]$.</p><p>Counterexamples for the others: $E$ on $[0;1[$ and $[1;2]$; $\frac{|x|}{x}$ extended at $0$; the sign function, whose absolute value is constant.</p>`,
      R`<p>في $b$: الاتصال على $[a,b]$ يعطي الاتصال على اليسار، والاتصال على $[b,c]$ يعطي الاتصال على اليمين، بنفس القيمة $f(b)$؛ إذن $f$ متصلة في $b$ وفي كل نقطة أخرى من $[a,c]$.</p><p>متصلة على $[a,b]$ وعلى $[b,c]$ $\Leftarrow$ متصلة على $[a,c]$.</p><p>أمثلة مضادة للعبارات الأخرى: $E$ على $[0;1[$ و$[1;2]$؛ $\frac{|x|}{x}$ ممددة في $0$؛ دالة الإشارة التي قيمتها المطلقة ثابتة.</p>`));

  add('k6-m2',
    [L(R`Deux conditions : $\tan x$ doit être défini, et non nul (on divise par lui).`, R`Two conditions: $\tan x$ must be defined, and nonzero (we divide by it).`, R`شرطان: يجب أن يكون $\tan x$ معرفا وغير منعدم (نقسم عليه).`),
     L(R`Où $\tan$ n’est-il pas défini ? Où s’annule-t-il ? Réunis les deux familles de points.`, R`Where is $\tan$ undefined? Where does it vanish? Combine both families of points.`, R`أين لا تكون $\tan$ معرفة؟ وأين تنعدم؟ اجمع عائلتي النقط.`)],
    [[L('les valeurs interdites', 'the forbidden values', 'القيم الممنوعة'),
      L(R`$\tan x$ n’existe pas en $\frac{\pi}{2}+k\pi$ et s’annule en $k\pi$.`, R`$\tan x$ doesn’t exist at $\frac{\pi}{2}+k\pi$ and vanishes at $k\pi$.`, R`$\tan x$ غير موجودة عند $\frac{\pi}{2}+k\pi$ وتنعدم عند $k\pi$.`),
      L(R`Comment décrire ensemble ces deux familles ?`, R`How can both families be described together?`, R`كيف نصف العائلتين معا؟`),
      L(R`Ce sont tous les multiples entiers de $\frac{\pi}{2}$.`, R`They are all integer multiples of $\frac{\pi}{2}$.`, R`إنها كل المضاعفات الصحيحة لـ $\frac{\pi}{2}$.`)],
     [L('les intervalles de continuité', 'the intervals of continuity', 'مجالات الاتصال'),
      L(R`Entre deux multiples consécutifs de $\frac{\pi}{2}$, $\frac{1}{\tan x}$ est un quotient de fonctions continues à dénominateur non nul. Écris ces intervalles avec un entier $k$.`, R`Between two consecutive multiples of $\frac{\pi}{2}$, $\frac{1}{\tan x}$ is a quotient of continuous functions with nonzero denominator. Write these intervals with an integer $k$.`, R`بين مضاعفين متتاليين لـ $\frac{\pi}{2}$ تكون $\frac{1}{\tan x}$ خارج دالتين متصلتين مقامه غير منعدم. اكتب هذه المجالات بعدد صحيح $k$.`)]],
    [L(R`Oublier que $\tan$ s’annule en $k\pi$.`, R`Forgetting that $\tan$ vanishes at $k\pi$.`, R`نسيان أن $\tan$ تنعدم عند $k\pi$.`),
     L(R`Oublier que $\tan$ n’est pas défini en $\frac{\pi}{2}+k\pi$.`, R`Forgetting that $\tan$ is undefined at $\frac{\pi}{2}+k\pi$.`, R`نسيان أن $\tan$ غير معرفة عند $\frac{\pi}{2}+k\pi$.`)],
    L(R`<p>Il faut $x\neq\frac{\pi}{2}+k\pi$ ($\tan$ défini) et $x\neq k\pi$ ($\tan$ non nul) : on retire tous les multiples de $\frac{\pi}{2}$.</p><p>$x\mapsto\frac{1}{\tan x}$ est continue sur chaque intervalle $\left]k\frac{\pi}{2},(k+1)\frac{\pi}{2}\right[$, $k\in\mathbb{Z}$, comme quotient de fonctions continues à dénominateur non nul.</p>`,
      R`<p>We need $x\neq\frac{\pi}{2}+k\pi$ ($\tan$ defined) and $x\neq k\pi$ ($\tan$ nonzero): all multiples of $\frac{\pi}{2}$ are removed.</p><p>$x\mapsto\frac{1}{\tan x}$ is continuous on each interval $\left]k\frac{\pi}{2},(k+1)\frac{\pi}{2}\right[$, $k\in\mathbb{Z}$, as a quotient of continuous functions with nonzero denominator.</p>`,
      R`<p>يلزم $x\neq\frac{\pi}{2}+k\pi$ ($\tan$ معرفة) و$x\neq k\pi$ ($\tan$ غير منعدمة): نحذف كل مضاعفات $\frac{\pi}{2}$.</p><p>$x\mapsto\frac{1}{\tan x}$ متصلة على كل مجال $\left]k\frac{\pi}{2},(k+1)\frac{\pi}{2}\right[$ حيث $k\in\mathbb{Z}$، كخارج دالتين متصلتين مقامه غير منعدم.</p>`));
})(window.SUITES);
