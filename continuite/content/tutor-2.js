/* La continuité · tutor help, part 2: k3 (continuity at a point) and k4 (one-sided continuity). */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  S.tutor = S.tutor || {};
  const add = (id, hints, steps, mistakes, solution) => {
    S.tutor[id] = { hints, guidedSteps: steps.map(([goal, text, q, a]) => ({ goal, text, check: q ? { q, a } : undefined })), commonMistakes: mistakes, completeSolution: solution };
  };

  /* ───── k3 · continuity at a point ───── */
  add('k3-u2',
    [L(R`$f$ est continue en $0$ si et seulement si $\lim\limits_{x\to0}f(x)=f(0)$. Pour chaque fonction, compare la limite et la valeur.`, R`$f$ is continuous at $0$ if and only if $\lim\limits_{x\to0}f(x)=f(0)$. For each function, compare the limit with the value.`, R`$f$ متصلة في $0$ إذا وفقط إذا كان $\lim\limits_{x\to0}f(x)=f(0)$. لكل دالة قارن النهاية بالقيمة.`),
     L(R`Un « coin » sur la courbe n’est pas une discontinuité : seul un saut l’est.`, R`A “corner” on the graph is not a discontinuity: only a jump is.`, R`«الزاوية» في المنحنى ليست انقطاعا: القفزة فقط هي الانقطاع.`)],
    [[L('les cas simples', 'the easy cases', 'الحالات البسيطة'),
      L(R`$|x|\to0=|0|$ et $\sqrt x\to0=\sqrt0$ (dans le domaine $[0;+\infty[$) : ces deux fonctions sont continues en $0$.`, R`$|x|\to0=|0|$ and $\sqrt x\to0=\sqrt0$ (within the domain $[0;+\infty[$): both are continuous at $0$.`, R`$|x|\to0=|0|$ و$\sqrt x\to0=\sqrt0$ (داخل المجال $[0;+\infty[$): الدالتان متصلتان في $0$.`),
      L(R`Que vaut $\lim\limits_{x\to0}\frac{1-\cos x}{x}$ ?`, R`What is $\lim\limits_{x\to0}\frac{1-\cos x}{x}$?`, R`ما قيمة $\lim\limits_{x\to0}\frac{1-\cos x}{x}$؟`),
      L(R`$0$ (c’est $x\cdot\frac{1-\cos x}{x^2}$), égal à la valeur imposée en $0$.`, R`$0$ (it is $x\cdot\frac{1-\cos x}{x^2}$), equal to the value given at $0$.`, R`$0$ (إنها $x\cdot\frac{1-\cos x}{x^2}$)، وتساوي القيمة المفروضة في $0$.`)],
     [L('le dernier candidat', 'the last candidate', 'المرشح الأخير'),
      L(R`Quelle est la limite de référence $\lim\limits_{x\to0}\frac{\sin x}{x}$ ? Compare-la à la valeur posée en $0$ pour cette fonction.`, R`What is the reference limit $\lim\limits_{x\to0}\frac{\sin x}{x}$? Compare it with the value set at $0$ for that function.`, R`ما النهاية المرجعية $\lim\limits_{x\to0}\frac{\sin x}{x}$؟ قارنها بالقيمة الموضوعة في $0$ لهذه الدالة.`)]],
    [L(R`Croire qu’un point anguleux (comme pour $|x|$) rend la fonction discontinue.`, R`Believing an angular point (as for $|x|$) makes the function discontinuous.`, R`الاعتقاد أن نقطة زاوية (كما في $|x|$) تجعل الدالة غير متصلة.`)],
    L(R`<p>$|x|$, $\sqrt x$ et $h$ sont continues en $0$ : leurs limites valent $0$, comme leurs valeurs.</p><p>Pour $f(x)=\frac{\sin x}{x}$ si $x\neq0$, $f(0)=0$ : $\frac{\sin x}{x}\to1\neq f(0)$. La limite diffère de la valeur, donc $f$ est discontinue en $0$ (il faudrait poser $f(0)=1$).</p>`,
      R`<p>$|x|$, $\sqrt x$ and $h$ are continuous at $0$: their limits are $0$, like their values.</p><p>For $f(x)=\frac{\sin x}{x}$ if $x\neq0$, $f(0)=0$: $\frac{\sin x}{x}\to1\neq f(0)$. The limit differs from the value, so $f$ is discontinuous at $0$ (one would need $f(0)=1$).</p>`,
      R`<p>$|x|$ و$\sqrt x$ و$h$ متصلة في $0$: نهاياتها تساوي $0$ مثل قيمها.</p><p>بالنسبة لـ $f(x)=\frac{\sin x}{x}$ إذا كان $x\neq0$ و$f(0)=0$: $\frac{\sin x}{x}\to1\neq f(0)$. النهاية تختلف عن القيمة، إذن $f$ غير متصلة في $0$ (يلزم وضع $f(0)=1$).</p>`));

  add('k3-u3',
    [L(R`Être défini en $-1$ ne suffit pas : il faut comparer $\lim\limits_{x\to-1}f(x)$ à $f(-1)$.`, R`Being defined at $-1$ isn’t enough: compare $\lim\limits_{x\to-1}f(x)$ with $f(-1)$.`, R`كون الدالة معرفة في $-1$ لا يكفي: يجب مقارنة $\lim\limits_{x\to-1}f(x)$ بـ $f(-1)$.`),
     L(R`Forme $\frac00$ en $-1$ : le numérateur est divisible par $x+1$. Factorise-le.`, R`Form $\frac00$ at $-1$: the numerator is divisible by $x+1$. Factor it.`, R`شكل $\frac00$ عند $-1$: البسط قابل للقسمة على $x+1$. عمّله.`)],
    [[L('factoriser', 'factor', 'التعميل'),
      L(R`$-2x^2-x+1=-(2x^2+x-1)=-(2x-1)(x+1)$.`, R`$-2x^2-x+1=-(2x^2+x-1)=-(2x-1)(x+1)$.`, R`$-2x^2-x+1=-(2x^2+x-1)=-(2x-1)(x+1)$.`),
      L(R`Que devient $f(x)$ pour $x\neq-1$ ?`, R`What is $f(x)$ for $x\neq-1$?`, R`ماذا تصبح $f(x)$ من أجل $x\neq-1$؟`),
      L(R`$f(x)=-(2x-1)$.`, R`$f(x)=-(2x-1)$.`, R`$f(x)=-(2x-1)$.`)],
     [L('comparer', 'compare', 'المقارنة'),
      L(R`Calcule la limite de $-(2x-1)$ en $-1$ (attention aux signes), puis compare-la à $f(-1)$.`, R`Find the limit of $-(2x-1)$ at $-1$ (mind the signs), then compare it with $f(-1)$.`, R`احسب نهاية $-(2x-1)$ عند $-1$ (انتبه للإشارات) ثم قارنها بـ $f(-1)$.`)]],
    [L(R`Conclure « pas de limite » devant $\frac00$.`, R`Concluding “no limit” from $\frac00$.`, R`استنتاج «لا نهاية» أمام $\frac00$.`),
     L(R`Croire qu’une fonction définie en un point y est continue.`, R`Believing a function defined at a point is continuous there.`, R`الاعتقاد أن الدالة المعرفة في نقطة متصلة فيها.`)],
    L(R`<p>$-2x^2-x+1=-(2x-1)(x+1)$, donc pour $x\neq-1$ : $f(x)=-(2x-1)\xrightarrow[x\to-1]{}-(-3)=3$.</p><p>Non : $\lim\limits_{x\to-1}f(x)=3\neq1=f(-1)$, donc $f$ est discontinue en $-1$.</p>`,
      R`<p>$-2x^2-x+1=-(2x-1)(x+1)$, so for $x\neq-1$: $f(x)=-(2x-1)\xrightarrow[x\to-1]{}-(-3)=3$.</p><p>No: $\lim\limits_{x\to-1}f(x)=3\neq1=f(-1)$, so $f$ is discontinuous at $-1$.</p>`,
      R`<p>$-2x^2-x+1=-(2x-1)(x+1)$، إذن من أجل $x\neq-1$: $f(x)=-(2x-1)\xrightarrow[x\to-1]{}-(-3)=3$.</p><p>لا: $\lim\limits_{x\to-1}f(x)=3\neq1=f(-1)$، إذن $f$ غير متصلة في $-1$.</p>`));

  add('k3-a1',
    [L(R`$f$ est continue en $0$ si $m$ est égal à la limite de $f$ en $0$. Calcule donc cette limite (forme $\frac00$).`, R`$f$ is continuous at $0$ if $m$ equals the limit of $f$ at $0$. So compute that limit (form $\frac00$).`, R`$f$ متصلة في $0$ إذا كان $m$ يساوي نهاية $f$ في $0$. احسب إذن هذه النهاية (شكل $\frac00$).`),
     L(R`Avec une racine, multiplie par la quantité conjuguée $\sqrt{x+4}+2$.`, R`With a root, multiply by the conjugate $\sqrt{x+4}+2$.`, R`مع جذر، اضرب في المرافق $\sqrt{x+4}+2$.`)],
    [[L('quantité conjuguée', 'conjugate', 'المرافق'),
      L(R`$\dfrac{\sqrt{x+4}-2}{x}=\dfrac{(x+4)-4}{x(\sqrt{x+4}+2)}$.`, R`$\dfrac{\sqrt{x+4}-2}{x}=\dfrac{(x+4)-4}{x(\sqrt{x+4}+2)}$.`, R`$\dfrac{\sqrt{x+4}-2}{x}=\dfrac{(x+4)-4}{x(\sqrt{x+4}+2)}$.`),
      L(R`Simplifie par $x$ (pour $x\neq0$).`, R`Cancel $x$ (for $x\neq0$).`, R`اختزل $x$ (من أجل $x\neq0$).`),
      L(R`$\dfrac{1}{\sqrt{x+4}+2}$.`, R`$\dfrac{1}{\sqrt{x+4}+2}$.`, R`$\dfrac{1}{\sqrt{x+4}+2}$.`)],
     [L('limite et valeur', 'limit and value', 'النهاية والقيمة'),
      L(R`Remplace $x$ par $0$ dans $\dfrac{1}{\sqrt{x+4}+2}$ (fonction continue en $0$) ; $m$ doit être égal au résultat.`, R`Substitute $x=0$ into $\dfrac{1}{\sqrt{x+4}+2}$ (continuous at $0$); $m$ must equal the result.`, R`عوّض $x$ بـ $0$ في $\dfrac{1}{\sqrt{x+4}+2}$ (متصلة في $0$)؛ يجب أن يساوي $m$ النتيجة.`)]],
    [L(R`Oublier le $+2$ du dénominateur après le conjugué.`, R`Forgetting the $+2$ in the denominator after the conjugate.`, R`نسيان $+2$ في المقام بعد المرافق.`),
     L(R`Inverser le résultat.`, R`Inverting the result.`, R`قلب النتيجة.`)],
    L(R`<p>$$\frac{\sqrt{x+4}-2}{x}=\frac{(x+4)-4}{x(\sqrt{x+4}+2)}=\frac{1}{\sqrt{x+4}+2}\xrightarrow[x\to0]{}\frac{1}{2+2}=\frac14.$$</p><p>$f$ est continue en $0$ si et seulement si $m=\frac14$.</p>`,
      R`<p>$$\frac{\sqrt{x+4}-2}{x}=\frac{(x+4)-4}{x(\sqrt{x+4}+2)}=\frac{1}{\sqrt{x+4}+2}\xrightarrow[x\to0]{}\frac{1}{2+2}=\frac14.$$</p><p>$f$ is continuous at $0$ if and only if $m=\frac14$.</p>`,
      R`<p>$$\frac{\sqrt{x+4}-2}{x}=\frac{(x+4)-4}{x(\sqrt{x+4}+2)}=\frac{1}{\sqrt{x+4}+2}\xrightarrow[x\to0]{}\frac{1}{2+2}=\frac14.$$</p><p>$f$ متصلة في $0$ إذا وفقط إذا كان $m=\frac14$.</p>`));

  add('k3-a2',
    [L(R`$g$ est continue en $0$ si $a=\lim\limits_{x\to0}g(x)$. Écris $\frac{\sin^2(3x)}{x^2}$ comme un carré.`, R`$g$ is continuous at $0$ if $a=\lim\limits_{x\to0}g(x)$. Write $\frac{\sin^2(3x)}{x^2}$ as a square.`, R`$g$ متصلة في $0$ إذا كان $a=\lim\limits_{x\to0}g(x)$. اكتب $\frac{\sin^2(3x)}{x^2}$ على شكل مربع.`),
     L(R`Pour $\frac{\sin(3x)}{x}$, fais apparaître $\frac{\sin(3x)}{3x}$.`, R`For $\frac{\sin(3x)}{x}$, make $\frac{\sin(3x)}{3x}$ appear.`, R`بالنسبة لـ $\frac{\sin(3x)}{x}$ أظهر $\frac{\sin(3x)}{3x}$.`)],
    [[L('écrire un carré', 'write a square', 'كتابة مربع'),
      L(R`$\dfrac{\sin^2 3x}{x^2}=\left(\dfrac{\sin 3x}{x}\right)^2$ et $\dfrac{\sin 3x}{x}=3\cdot\dfrac{\sin 3x}{3x}$.`, R`$\dfrac{\sin^2 3x}{x^2}=\left(\dfrac{\sin 3x}{x}\right)^2$ and $\dfrac{\sin 3x}{x}=3\cdot\dfrac{\sin 3x}{3x}$.`, R`$\dfrac{\sin^2 3x}{x^2}=\left(\dfrac{\sin 3x}{x}\right)^2$ و$\dfrac{\sin 3x}{x}=3\cdot\dfrac{\sin 3x}{3x}$.`),
      L(R`Vers quoi tend $\dfrac{\sin 3x}{x}$ ?`, R`What does $\dfrac{\sin 3x}{x}$ tend to?`, R`إلى ماذا يؤول $\dfrac{\sin 3x}{x}$؟`),
      L(R`Vers $3\times1$.`, R`To $3\times1$.`, R`إلى $3\times1$.`)],
     [L('ne pas oublier le carré', 'don’t forget the square', 'لا تنس المربع'),
      L(R`La fonction carré est continue : élève la limite trouvée au carré. $a$ doit être égal à ce résultat.`, R`The square function is continuous: square the limit you found. $a$ must equal that result.`, R`دالة المربع متصلة: ربّع النهاية المحصل عليها. يجب أن يساوي $a$ هذه النتيجة.`)]],
    [L(R`Oublier le carré, ou le facteur $3$ dans le sinus.`, R`Forgetting the square, or the factor $3$ inside the sine.`, R`نسيان المربع أو العامل $3$ داخل الجيب.`)],
    L(R`<p>$$\frac{\sin^2 3x}{x^2}=\left(3\cdot\frac{\sin 3x}{3x}\right)^2\xrightarrow[x\to0]{}(3\times1)^2=9.$$</p><p>$g$ est continue en $0$ si et seulement si $a=9$.</p>`,
      R`<p>$$\frac{\sin^2 3x}{x^2}=\left(3\cdot\frac{\sin 3x}{3x}\right)^2\xrightarrow[x\to0]{}(3\times1)^2=9.$$</p><p>$g$ is continuous at $0$ if and only if $a=9$.</p>`,
      R`<p>$$\frac{\sin^2 3x}{x^2}=\left(3\cdot\frac{\sin 3x}{3x}\right)^2\xrightarrow[x\to0]{}(3\times1)^2=9.$$</p><p>$g$ متصلة في $0$ إذا وفقط إذا كان $a=9$.</p>`));

  add('k3-m1',
    [L(R`Raisonne par l’absurde : suppose $f+g$ continue en $x_0$.`, R`Argue by contradiction: assume $f+g$ is continuous at $x_0$.`, R`استدل بالخلف: افترض أن $f+g$ متصلة في $x_0$.`),
     L(R`Comment retrouver $g$ à partir de $f+g$ et de $f$ ?`, R`How do you recover $g$ from $f+g$ and $f$?`, R`كيف نسترجع $g$ انطلاقا من $f+g$ و$f$؟`)],
    [[L('isoler $g$', 'isolate $g$', 'عزل $g$'),
      L(R`$g$ s’écrit comme une différence : $(f+g)$ moins $f$.`, R`$g$ is a difference: $(f+g)$ minus $f$.`, R`$g$ تُكتب على شكل فرق: $(f+g)$ ناقص $f$.`),
      L(R`Que sait-on de la différence de deux fonctions continues en $x_0$ ?`, R`What do we know about the difference of two functions continuous at $x_0$?`, R`ماذا نعرف عن فرق دالتين متصلتين في $x_0$؟`),
      L(R`Elle est continue en $x_0$.`, R`It is continuous at $x_0$.`, R`إنه متصل في $x_0$.`)],
     [L('la contradiction', 'the contradiction', 'التناقض'),
      L(R`Si $f+g$ était continue, $g$ le serait aussi. Est-ce compatible avec l’énoncé ? Conclus. (Pour une compensation, il faudrait que $f$ soit discontinue elle aussi.)`, R`If $f+g$ were continuous, so would $g$. Is that compatible with the statement? Conclude. (Compensation would need $f$ discontinuous too.)`, R`لو كانت $f+g$ متصلة لكانت $g$ متصلة أيضا. هل يتوافق ذلك مع المعطيات؟ استنتج. (التعويض يتطلب أن تكون $f$ أيضا غير متصلة.)`)]],
    [L(R`Croire qu’une discontinuité peut être compensée par une fonction continue.`, R`Believing a discontinuity can be cancelled by a continuous function.`, R`الاعتقاد أن دالة متصلة يمكن أن تعوض انقطاعا.`)],
    L(R`<p>Par l’absurde, si $f+g$ était continue en $x_0$, alors $g=(f+g)-f$ serait une différence de fonctions continues en $x_0$, donc continue : contradiction.</p><p>Elle est discontinue : sinon $g=(f+g)-f$ serait continue.</p>`,
      R`<p>By contradiction, if $f+g$ were continuous at $x_0$, then $g=(f+g)-f$ would be a difference of functions continuous at $x_0$, hence continuous: contradiction.</p><p>It is discontinuous: otherwise $g=(f+g)-f$ would be continuous.</p>`,
      R`<p>بالخلف، لو كانت $f+g$ متصلة في $x_0$ لكانت $g=(f+g)-f$ فرقا لدالتين متصلتين في $x_0$، إذن متصلة: تناقض.</p><p>غير متصلة: وإلا لكانت $g=(f+g)-f$ متصلة.</p>`));

  add('k3-m2',
    [L(R`Pour la somme, on pouvait isoler $g$. Pour le produit, il faudrait diviser par $f$ : est-ce toujours possible ?`, R`For the sum, $g$ could be isolated. For the product, you would divide by $f$: is that always possible?`, R`في المجموع أمكن عزل $g$. في الجداء يجب القسمة على $f$: هل هذا ممكن دائما؟`),
     L(R`Teste deux fonctions continues très simples : la fonction nulle et la fonction constante égale à un.`, R`Test two very simple continuous functions: the zero function and the constant function equal to one.`, R`اختبر دالتين متصلتين بسيطتين جدا: الدالة المنعدمة والدالة الثابتة التي تساوي واحدا.`)],
    [[L('premier essai', 'first test', 'التجربة الأولى'),
      L(R`Avec la fonction nulle, le produit $fg$ est la fonction nulle.`, R`With the zero function, the product $fg$ is the zero function.`, R`مع الدالة المنعدمة يكون الجداء $fg$ هو الدالة المنعدمة.`),
      L(R`La fonction nulle est-elle continue en $x_0$ ?`, R`Is the zero function continuous at $x_0$?`, R`هل الدالة المنعدمة متصلة في $x_0$؟`),
      L(R`Oui.`, R`Yes.`, R`نعم.`)],
     [L('second essai', 'second test', 'التجربة الثانية'),
      L(R`Avec la constante égale à un, que vaut le produit, et est-il continu ? Que peux-tu conclure avec ces deux exemples ?`, R`With the constant equal to one, what is the product, and is it continuous? What can you conclude from these two examples?`, R`مع الثابتة التي تساوي واحدا، ما الجداء وهل هو متصل؟ ماذا تستنتج من هذين المثالين؟`)]],
    [L(R`Appliquer au produit le raisonnement de la somme : diviser par $f$ n’est possible que si $f(x_0)\neq0$.`, R`Applying the sum argument to the product: dividing by $f$ is only possible if $f(x_0)\neq0$.`, R`تطبيق استدلال المجموع على الجداء: القسمة على $f$ ممكنة فقط إذا كان $f(x_0)\neq0$.`)],
    L(R`<p>Avec $f=0$ : $fg=0$ est continue. Avec $f=1$ : $fg=g$ est discontinue.</p><p>Rien en général : $f=0$ donne $fg=0$ continue, $f=1$ donne $fg=g$ discontinue. (Si $f(x_0)\neq0$, alors $g=\frac{fg}{f}$ près de $x_0$ et $fg$ est discontinue.)</p>`,
      R`<p>With $f=0$: $fg=0$ is continuous. With $f=1$: $fg=g$ is discontinuous.</p><p>Nothing in general: $f=0$ gives $fg=0$, continuous; $f=1$ gives $fg=g$, discontinuous. (If $f(x_0)\neq0$, then $g=\frac{fg}{f}$ near $x_0$ and $fg$ is discontinuous.)</p>`,
      R`<p>مع $f=0$: $fg=0$ متصلة. مع $f=1$: $fg=g$ غير متصلة.</p><p>لا شيء عموما: $f=0$ تعطي $fg=0$ متصلة، و$f=1$ تعطي $fg=g$ غير متصلة. (إذا كان $f(x_0)\neq0$ فإن $g=\frac{fg}{f}$ قرب $x_0$ و$fg$ غير متصلة.)</p>`));

  /* ───── k4 · one-sided continuity ───── */
  add('k4-u1',
    [L(R`Calcule séparément $\lim\limits_{x\to1^-}E(x)$ et $\lim\limits_{x\to1^+}E(x)$, puis compare chacune à $E(1)$.`, R`Compute $\lim\limits_{x\to1^-}E(x)$ and $\lim\limits_{x\to1^+}E(x)$ separately, then compare each with $E(1)$.`, R`احسب $\lim\limits_{x\to1^-}E(x)$ و$\lim\limits_{x\to1^+}E(x)$ كلا على حدة ثم قارن كلا منهما بـ $E(1)$.`),
     L(R`Sur $[0;1[$ et sur $[1;2[$, $E$ est constante : quelles valeurs ?`, R`On $[0;1[$ and on $[1;2[$, $E$ is constant: which values?`, R`على $[0;1[$ وعلى $[1;2[$ تكون $E$ ثابتة: ما القيمتان؟`)],
    [[L('les deux côtés', 'both sides', 'الجهتان'),
      L(R`Pour $0\le x<1$, $E(x)=0$ ; pour $1\le x<2$, $E(x)=1$ ; et $E(1)=1$.`, R`For $0\le x<1$, $E(x)=0$; for $1\le x<2$, $E(x)=1$; and $E(1)=1$.`, R`من أجل $0\le x<1$: $E(x)=0$؛ ومن أجل $1\le x<2$: $E(x)=1$؛ و$E(1)=1$.`),
      L(R`Que valent les limites à gauche et à droite en $1$ ?`, R`What are the left and right limits at $1$?`, R`ما قيمتا النهايتين على اليسار وعلى اليمين في $1$؟`),
      L(R`À gauche $0$, à droite $1$.`, R`Left $0$, right $1$.`, R`على اليسار $0$ وعلى اليمين $1$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'),
      L(R`Laquelle de ces limites est égale à $E(1)$ ? Déduis-en de quel côté $E$ est continue.`, R`Which of these limits equals $E(1)$? Deduce on which side $E$ is continuous.`, R`أي النهايتين تساوي $E(1)$؟ استنتج من أي جهة تكون $E$ متصلة.`)]],
    [L(R`Inverser les côtés : c’est sur $[1;2[$ que $E$ vaut $E(1)$.`, R`Swapping the sides: it is on $[1;2[$ that $E$ equals $E(1)$.`, R`عكس الجهتين: على $[1;2[$ تساوي $E$ القيمة $E(1)$.`)],
    L(R`<p>$\lim\limits_{x\to1^+}E(x)=1=E(1)$ : continue à droite. $\lim\limits_{x\to1^-}E(x)=0\neq E(1)$ : pas continue à gauche.</p><p>En $1$, $E$ est continue à droite, pas à gauche.</p>`,
      R`<p>$\lim\limits_{x\to1^+}E(x)=1=E(1)$: right-continuous. $\lim\limits_{x\to1^-}E(x)=0\neq E(1)$: not left-continuous.</p><p>At $1$, $E$ is right-continuous, not left-continuous.</p>`,
      R`<p>$\lim\limits_{x\to1^+}E(x)=1=E(1)$: متصلة على اليمين. $\lim\limits_{x\to1^-}E(x)=0\neq E(1)$: غير متصلة على اليسار.</p><p>في $1$ تكون $E$ متصلة على اليمين وليس على اليسار.</p>`));

  add('k4-u3',
    [L(R`Avec deux formules, calcule $f(0)$ avec la bonne formule, puis la limite à gauche et la limite à droite.`, R`With two formulas, compute $f(0)$ using the right one, then the left limit and the right limit.`, R`مع صيغتين، احسب $f(0)$ بالصيغة المناسبة، ثم النهاية على اليسار والنهاية على اليمين.`),
     L(R`Des formules différentes peuvent se raccorder : seules les limites comptent.`, R`Different formulas can join up: only the limits matter.`, R`الصيغ المختلفة قد تلتحم: النهايات وحدها هي التي تهم.`)],
    [[L('valeur et limite à gauche', 'value and left limit', 'القيمة والنهاية على اليسار'),
      L(R`$0\le0$, donc $f(0)=\frac{0}{0+1}=0$, et $\frac{x}{x+1}\to0$ quand $x\to0^-$.`, R`$0\le0$, so $f(0)=\frac{0}{0+1}=0$, and $\frac{x}{x+1}\to0$ as $x\to0^-$.`, R`$0\le0$، إذن $f(0)=\frac{0}{0+1}=0$، و$\frac{x}{x+1}\to0$ عندما $x\to0^-$.`),
      L(R`Que vaut $\lim\limits_{x\to0^+}\dfrac{x^2-x}{x+3}$ ?`, R`What is $\lim\limits_{x\to0^+}\dfrac{x^2-x}{x+3}$?`, R`ما قيمة $\lim\limits_{x\to0^+}\dfrac{x^2-x}{x+3}$؟`),
      L(R`$\dfrac{0-0}{3}$, c’est-à-dire $0$.`, R`$\dfrac{0-0}{3}$, i.e. $0$.`, R`$\dfrac{0-0}{3}$، أي $0$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'),
      L(R`Compare les deux limites latérales à $f(0)$ et conclus.`, R`Compare both one-sided limits with $f(0)$ and conclude.`, R`قارن النهايتين الجانبيتين بـ $f(0)$ واستنتج.`)]],
    [L(R`Croire que deux formules différentes empêchent la continuité.`, R`Believing two different formulas prevent continuity.`, R`الاعتقاد أن صيغتين مختلفتين تمنعان الاتصال.`)],
    L(R`<p>$f(0)=0$ ; $\lim\limits_{x\to0^-}\frac{x}{x+1}=0$ ; $\lim\limits_{x\to0^+}\frac{x^2-x}{x+3}=0$.</p><p>Oui : les deux limites latérales valent $0=f(0)$. $f$ est continue à gauche et à droite, donc continue en $0$.</p>`,
      R`<p>$f(0)=0$; $\lim\limits_{x\to0^-}\frac{x}{x+1}=0$; $\lim\limits_{x\to0^+}\frac{x^2-x}{x+3}=0$.</p><p>Yes: both one-sided limits equal $0=f(0)$. $f$ is left- and right-continuous, hence continuous at $0$.</p>`,
      R`<p>$f(0)=0$؛ $\lim\limits_{x\to0^-}\frac{x}{x+1}=0$؛ $\lim\limits_{x\to0^+}\frac{x^2-x}{x+3}=0$.</p><p>نعم: النهايتان الجانبيتان تساويان $0=f(0)$. $f$ متصلة على اليسار وعلى اليمين، إذن متصلة في $0$.</p>`));

  add('k4-a1',
    [L(R`À gauche, $g$ est polynomiale et $g(1)$ est donnée par cette formule : calcule $g(1)$.`, R`On the left, $g$ is polynomial and $g(1)$ comes from that formula: compute $g(1)$.`, R`على اليسار $g$ حدودية و$g(1)$ تُعطى بهذه الصيغة: احسب $g(1)$.`),
     L(R`À droite, utilise $\lim\limits_{u\to0}\frac{\sin u}{u}=1$ avec $u=x-1$.`, R`On the right, use $\lim\limits_{u\to0}\frac{\sin u}{u}=1$ with $u=x-1$.`, R`على اليمين استعمل $\lim\limits_{u\to0}\frac{\sin u}{u}=1$ مع $u=x-1$.`)],
    [[L('valeur en $1$', 'value at $1$', 'القيمة في $1$'),
      L(R`$g(1)=1^2+2\times1$, et $g$ est continue à gauche (polynôme).`, R`$g(1)=1^2+2\times1$, and $g$ is left-continuous (polynomial).`, R`$g(1)=1^2+2\times1$، و$g$ متصلة على اليسار (حدودية).`),
      L(R`Que vaut $\lim\limits_{x\to1^+}a\dfrac{\sin(x-1)}{x-1}$ ?`, R`What is $\lim\limits_{x\to1^+}a\dfrac{\sin(x-1)}{x-1}$?`, R`ما قيمة $\lim\limits_{x\to1^+}a\dfrac{\sin(x-1)}{x-1}$؟`),
      L(R`$a\times1$, car $u=x-1\to0$.`, R`$a\times1$, since $u=x-1\to0$.`, R`$a\times1$، لأن $u=x-1\to0$.`)],
     [L('raccorder', 'join up', 'الالتحام'),
      L(R`La continuité en $1$ exige que la limite à droite soit égale à $g(1)$. Écris l’équation et résous-la.`, R`Continuity at $1$ requires the right limit to equal $g(1)$. Write the equation and solve it.`, R`الاتصال في $1$ يتطلب أن تساوي النهاية على اليمين $g(1)$. اكتب المعادلة وحلها.`)]],
    [L(R`Croire que tout $a$ convient parce que $g(1)$ existe.`, R`Believing any $a$ works because $g(1)$ exists.`, R`الاعتقاد أن كل $a$ يصلح لأن $g(1)$ موجودة.`)],
    L(R`<p>$g(1)=1+2=3$, et $g$ est continue à gauche en $1$. À droite : $\lim\limits_{x\to1^+}g(x)=a\cdot1=a$.</p><p>$g$ est continue en $1$ si et seulement si $a=3$.</p>`,
      R`<p>$g(1)=1+2=3$, and $g$ is left-continuous at $1$. On the right: $\lim\limits_{x\to1^+}g(x)=a\cdot1=a$.</p><p>$g$ is continuous at $1$ if and only if $a=3$.</p>`,
      R`<p>$g(1)=1+2=3$، و$g$ متصلة على اليسار في $1$. على اليمين: $\lim\limits_{x\to1^+}g(x)=a\cdot1=a$.</p><p>$g$ متصلة في $1$ إذا وفقط إذا كان $a=3$.</p>`));

  add('k4-a2',
    [L(R`Ici $k(2)$ est donnée par la formule de droite ($x\ge2$) : calcule-la. La continuité à droite est automatique.`, R`Here $k(2)$ comes from the right-hand formula ($x\ge2$): compute it. Right-continuity is automatic.`, R`هنا $k(2)$ تُعطى بالصيغة اليمنى ($x\ge2$): احسبها. الاتصال على اليمين تلقائي.`),
     L(R`Il reste à imposer que la limite à gauche soit égale à $k(2)$.`, R`It remains to require that the left limit equal $k(2)$.`, R`يبقى فرض أن تساوي النهاية على اليسار $k(2)$.`)],
    [[L('valeur et limite à gauche', 'value and left limit', 'القيمة والنهاية على اليسار'),
      L(R`$k(2)=3\times2-1=5$.`, R`$k(2)=3\times2-1=5$.`, R`$k(2)=3\times2-1=5$.`),
      L(R`Que vaut $\lim\limits_{x\to2^-}(x^2+bx)$ ?`, R`What is $\lim\limits_{x\to2^-}(x^2+bx)$?`, R`ما قيمة $\lim\limits_{x\to2^-}(x^2+bx)$؟`),
      L(R`$4+2b$.`, R`$4+2b$.`, R`$4+2b$.`)],
     [L('résoudre', 'solve', 'الحل'),
      L(R`Résous $4+2b=5$ (attention au signe en isolant $2b$).`, R`Solve $4+2b=5$ (mind the sign when isolating $2b$).`, R`حل $4+2b=5$ (انتبه للإشارة عند عزل $2b$).`)]],
    [L(R`Une erreur de signe : $2b=5-4$, pas $4-5$.`, R`A sign error: $2b=5-4$, not $4-5$.`, R`خطأ في الإشارة: $2b=5-4$ وليس $4-5$.`)],
    L(R`<p>$k(2)=5$ et $k$ est continue à droite en $2$. À gauche : $\lim\limits_{x\to2^-}k(x)=4+2b$.</p><p>Continuité en $2$ $\iff4+2b=5\iff b=\frac12$.</p>`,
      R`<p>$k(2)=5$ and $k$ is right-continuous at $2$. On the left: $\lim\limits_{x\to2^-}k(x)=4+2b$.</p><p>Continuity at $2$ $\iff4+2b=5\iff b=\frac12$.</p>`,
      R`<p>$k(2)=5$ و$k$ متصلة على اليمين في $2$. على اليسار: $\lim\limits_{x\to2^-}k(x)=4+2b$.</p><p>الاتصال في $2$ يكافئ $4+2b=5$، أي $b=\frac12$.</p>`));

  add('k4-m1',
    [L(R`Écris $4x-\pi=4\left(x-\frac{\pi}{4}\right)$ : sans la valeur absolue, on reconnaîtrait un taux d’accroissement de $x\mapsto-2\cos x$ en $\frac{\pi}{4}$.`, R`Write $4x-\pi=4\left(x-\frac{\pi}{4}\right)$: without the absolute value, you would recognise a difference quotient of $x\mapsto-2\cos x$ at $\frac{\pi}{4}$.`, R`اكتب $4x-\pi=4\left(x-\frac{\pi}{4}\right)$: بدون القيمة المطلقة نتعرف على معدل تغير الدالة $x\mapsto-2\cos x$ في $\frac{\pi}{4}$.`),
     L(R`La valeur absolue change le signe du numérateur d’un côté : étudie le signe de $\sqrt2-2\cos x$ à gauche et à droite de $\frac{\pi}{4}$.`, R`The absolute value flips the numerator’s sign on one side: study the sign of $\sqrt2-2\cos x$ left and right of $\frac{\pi}{4}$.`, R`القيمة المطلقة تغير إشارة البسط من جهة واحدة: ادرس إشارة $\sqrt2-2\cos x$ على يسار $\frac{\pi}{4}$ وعلى يمينها.`)],
    [[L('le taux d’accroissement', 'the difference quotient', 'معدل التغير'),
      L(R`$\dfrac{\sqrt2-2\cos x}{x-\frac{\pi}{4}}$ tend vers la dérivée de $-2\cos x$ en $\frac{\pi}{4}$, soit $2\sin\frac{\pi}{4}=\sqrt2$.`, R`$\dfrac{\sqrt2-2\cos x}{x-\frac{\pi}{4}}$ tends to the derivative of $-2\cos x$ at $\frac{\pi}{4}$, i.e. $2\sin\frac{\pi}{4}=\sqrt2$.`, R`$\dfrac{\sqrt2-2\cos x}{x-\frac{\pi}{4}}$ يؤول إلى مشتقة $-2\cos x$ في $\frac{\pi}{4}$، أي $2\sin\frac{\pi}{4}=\sqrt2$.`),
      L(R`Pour $x$ un peu plus grand que $\frac{\pi}{4}$, quel est le signe de $\sqrt2-2\cos x$ ?`, R`For $x$ slightly larger than $\frac{\pi}{4}$, what is the sign of $\sqrt2-2\cos x$?`, R`من أجل $x$ أكبر قليلا من $\frac{\pi}{4}$، ما إشارة $\sqrt2-2\cos x$؟`),
      L(R`Positif : $\cos x<\frac{\sqrt2}{2}$, donc la valeur absolue ne change rien.`, R`Positive: $\cos x<\frac{\sqrt2}{2}$, so the absolute value changes nothing.`, R`موجبة: $\cos x<\frac{\sqrt2}{2}$، فالقيمة المطلقة لا تغير شيئا.`)],
     [L('les deux côtés', 'both sides', 'الجهتان'),
      L(R`À droite, $h(x)=\frac14\cdot\frac{\sqrt2-2\cos x}{x-\pi/4}$. À gauche, le numérateur est négatif et la valeur absolue ajoute un signe moins. Calcule les deux limites et compare-les à $h\!\left(\frac{\pi}{4}\right)=\frac{\sqrt2}{4}$.`, R`On the right, $h(x)=\frac14\cdot\frac{\sqrt2-2\cos x}{x-\pi/4}$. On the left, the numerator is negative and the absolute value adds a minus sign. Find both limits and compare them with $h\!\left(\frac{\pi}{4}\right)=\frac{\sqrt2}{4}$.`, R`على اليمين $h(x)=\frac14\cdot\frac{\sqrt2-2\cos x}{x-\pi/4}$. على اليسار البسط سالب والقيمة المطلقة تضيف علامة ناقص. احسب النهايتين وقارنهما بـ $h\!\left(\frac{\pi}{4}\right)=\frac{\sqrt2}{4}$.`)]],
    [L(R`Oublier que $4x-\pi$ change de signe en $\frac{\pi}{4}$ alors que le numérateur reste positif.`, R`Forgetting that $4x-\pi$ changes sign at $\frac{\pi}{4}$ while the numerator stays positive.`, R`نسيان أن $4x-\pi$ يغير إشارته في $\frac{\pi}{4}$ بينما يبقى البسط موجبا.`)],
    L(R`<p>$\dfrac{\sqrt2-2\cos x}{x-\frac{\pi}{4}}\to2\sin\frac{\pi}{4}=\sqrt2$ et $4x-\pi=4\left(x-\frac{\pi}{4}\right)$.</p><p>À droite, $\sqrt2-2\cos x>0$ : $h(x)=\frac14\cdot\frac{\sqrt2-2\cos x}{x-\pi/4}\to\frac{\sqrt2}{4}=h\!\left(\frac{\pi}{4}\right)$. À gauche, $\sqrt2-2\cos x<0$ : $h(x)=-\frac14\cdot\frac{\sqrt2-2\cos x}{x-\pi/4}\to-\frac{\sqrt2}{4}$.</p><p>En $\frac{\pi}{4}$, $h$ est continue à droite, pas à gauche.</p>`,
      R`<p>$\dfrac{\sqrt2-2\cos x}{x-\frac{\pi}{4}}\to2\sin\frac{\pi}{4}=\sqrt2$ and $4x-\pi=4\left(x-\frac{\pi}{4}\right)$.</p><p>On the right, $\sqrt2-2\cos x>0$: $h(x)=\frac14\cdot\frac{\sqrt2-2\cos x}{x-\pi/4}\to\frac{\sqrt2}{4}=h\!\left(\frac{\pi}{4}\right)$. On the left, $\sqrt2-2\cos x<0$: $h(x)=-\frac14\cdot\frac{\sqrt2-2\cos x}{x-\pi/4}\to-\frac{\sqrt2}{4}$.</p><p>At $\frac{\pi}{4}$, $h$ is right-continuous, not left-continuous.</p>`,
      R`<p>$\dfrac{\sqrt2-2\cos x}{x-\frac{\pi}{4}}\to2\sin\frac{\pi}{4}=\sqrt2$ و$4x-\pi=4\left(x-\frac{\pi}{4}\right)$.</p><p>على اليمين $\sqrt2-2\cos x>0$: $h(x)=\frac14\cdot\frac{\sqrt2-2\cos x}{x-\pi/4}\to\frac{\sqrt2}{4}=h\!\left(\frac{\pi}{4}\right)$. على اليسار $\sqrt2-2\cos x<0$: $h(x)=-\frac14\cdot\frac{\sqrt2-2\cos x}{x-\pi/4}\to-\frac{\sqrt2}{4}$.</p><p>في $\frac{\pi}{4}$ تكون $h$ متصلة على اليمين وليس على اليسار.</p>`));

  add('k4-m2',
    [L(R`Attention : $E(-x)\neq-E(x)$ en général. Teste $x=0{,}5$.`, R`Careful: $E(-x)\neq-E(x)$ in general. Test $x=0.5$.`, R`انتبه: $E(-x)\neq-E(x)$ عموما. اختبر $x=0{,}5$.`),
     L(R`Calcule $\varphi(x)$ séparément pour $0< x<1$ et pour $-1< x<0$, puis $\varphi(0)$.`, R`Compute $\varphi(x)$ separately for $0< x<1$ and for $-1< x<0$, then $\varphi(0)$.`, R`احسب $\varphi(x)$ على حدة من أجل $0< x<1$ ومن أجل $-1< x<0$، ثم $\varphi(0)$.`)],
    [[L('à droite de $0$', 'right of $0$', 'على يمين $0$'),
      L(R`Si $0< x<1$ : $E(x)=0$ et $-1<-x<0$, donc $E(-x)=-1$.`, R`If $0< x<1$: $E(x)=0$ and $-1<-x<0$, so $E(-x)=-1$.`, R`إذا كان $0< x<1$: $E(x)=0$ و$-1<-x<0$، إذن $E(-x)=-1$.`),
      L(R`Et si $-1< x<0$ ?`, R`And if $-1< x<0$?`, R`وإذا كان $-1< x<0$؟`),
      L(R`$E(x)=-1$ et $E(-x)=0$ : la somme est la même qu’à droite.`, R`$E(x)=-1$ and $E(-x)=0$: the sum is the same as on the right.`, R`$E(x)=-1$ و$E(-x)=0$: المجموع نفسه كما على اليمين.`)],
     [L(R`comparer à $\varphi(0)$`, R`compare with $\varphi(0)$`, R`المقارنة بـ $\varphi(0)$`),
      L(R`Que vaut $\varphi(0)=E(0)+E(0)$ ? Compare-le aux deux limites latérales et conclus (la limite existe-t-elle ?).`, R`What is $\varphi(0)=E(0)+E(0)$? Compare it with both one-sided limits and conclude (does the limit exist?).`, R`ما قيمة $\varphi(0)=E(0)+E(0)$؟ قارنها بالنهايتين الجانبيتين واستنتج (هل النهاية موجودة؟).`)]],
    [L(R`Croire que $\varphi\equiv0$ en confondant $E(-x)$ avec $-E(x)$.`, R`Believing $\varphi\equiv0$ by confusing $E(-x)$ with $-E(x)$.`, R`الاعتقاد أن $\varphi\equiv0$ بالخلط بين $E(-x)$ و$-E(x)$.`)],
    L(R`<p>Si $0< x<1$ : $\varphi(x)=0+(-1)=-1$. Si $-1< x<0$ : $\varphi(x)=-1+0=-1$. Et $\varphi(0)=0$.</p><p>Les deux limites latérales valent $-1$ et $\varphi(0)=0$ : $\varphi$ a une limite en $0$, mais différente de sa valeur ; elle est discontinue des deux côtés.</p>`,
      R`<p>If $0< x<1$: $\varphi(x)=0+(-1)=-1$. If $-1< x<0$: $\varphi(x)=-1+0=-1$. And $\varphi(0)=0$.</p><p>Both one-sided limits are $-1$ and $\varphi(0)=0$: $\varphi$ has a limit at $0$, but it differs from the value; it is discontinuous on both sides.</p>`,
      R`<p>إذا كان $0< x<1$: $\varphi(x)=0+(-1)=-1$. إذا كان $-1< x<0$: $\varphi(x)=-1+0=-1$. و$\varphi(0)=0$.</p><p>النهايتان الجانبيتان تساويان $-1$ و$\varphi(0)=0$: لـ $\varphi$ نهاية في $0$ لكنها تختلف عن القيمة؛ فهي غير متصلة من الجهتين.</p>`));
})(window.SUITES);
