/* La dérivabilité · "Je ne comprends pas" tutor help, part 2: d5–d8 (rules, chain rule, inverse, Arctan and roots).
   Uses S.tutorAdd from tutor-1.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const add = S.tutorAdd;
  const M = {
    chain: L(R`Méthode : repérer la fonction extérieure et la fonction intérieure $u$ ; dériver l’extérieure <em>au point</em> $u(x)$, puis multiplier par $u'(x)$.`, R`Method: identify the outer function and the inner function $u$; differentiate the outer one <em>at</em> $u(x)$, then multiply by $u'(x)$.`, R`طريقة: نحدد الدالة الخارجية والدالة الداخلية $u$؛ نشتق الخارجية <em>في النقطة</em> $u(x)$ ثم نضرب في $u'(x)$.`),
    inv: L(R`Méthode : trouver $x_0$ tel que $f(x_0)=y_0$, vérifier $f'(x_0)\neq0$, puis inverser $f'(x_0)$.`, R`Method: find $x_0$ with $f(x_0)=y_0$, check $f'(x_0)\neq0$, then invert $f'(x_0)$.`, R`طريقة: نوجد $x_0$ بحيث $f(x_0)=y_0$، نتحقق من $f'(x_0)\neq0$، ثم نقلب $f'(x_0)$.`)
  };

  /* ───── d5 ───── */
  add('d5-u2',
    [L(R`Le tableau donne $\tan'=1+\tan^2$.`, R`The table gives $\tan'=1+\tan^2$.`, R`الجدول يعطي $\tan'=1+\tan^2$.`),
     L(R`Il suffit donc de connaître $\tan\frac{\pi}{4}$.`, R`So you only need $\tan\frac{\pi}{4}$.`, R`يكفي إذن معرفة $\tan\frac{\pi}{4}$.`)],
    [[L('valeur de la tangente', 'value of tan', 'قيمة الظل'), L(R`$\tan\frac{\pi}{4}=\frac{\sin\frac{\pi}{4}}{\cos\frac{\pi}{4}}$.`, R`$\tan\frac{\pi}{4}=\frac{\sin\frac{\pi}{4}}{\cos\frac{\pi}{4}}$.`, R`$\tan\frac{\pi}{4}=\frac{\sin\frac{\pi}{4}}{\cos\frac{\pi}{4}}$.`),
      L(R`Que vaut $\tan\frac{\pi}{4}$ ?`, R`What is $\tan\frac{\pi}{4}$?`, R`ما قيمة $\tan\frac{\pi}{4}$؟`), L(R`$1$ (sinus et cosinus égaux).`, R`$1$ (sine and cosine are equal).`, R`$1$ (الجيب وجيب التمام متساويان).`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Calcule $1+\tan^2\frac{\pi}{4}$. Contrôle avec $\frac{1}{\cos^2\frac{\pi}{4}}$.`, R`Compute $1+\tan^2\frac{\pi}{4}$. Check with $\frac{1}{\cos^2\frac{\pi}{4}}$.`, R`احسب $1+\tan^2\frac{\pi}{4}$. تحقق بـ $\frac{1}{\cos^2\frac{\pi}{4}}$.`)]]);
  add('d5-u3',
    [L(R`C’est $\sqrt{f}$ avec $f(x)=x^2+1>0$ : utilise $\left(\sqrt f\right)'=\frac{f'}{2\sqrt f}$.`, R`It is $\sqrt{f}$ with $f(x)=x^2+1>0$: use $\left(\sqrt f\right)'=\frac{f'}{2\sqrt f}$.`, R`إنها $\sqrt{f}$ مع $f(x)=x^2+1>0$: استعمل $\left(\sqrt f\right)'=\frac{f'}{2\sqrt f}$.`),
     L(R`N’oublie pas le facteur $f'(x)$ au numérateur.`, R`Don’t forget the factor $f'(x)$ in the numerator.`, R`لا تنس العامل $f'(x)$ في البسط.`)],
    [[L('dérivée intérieure', 'inner derivative', 'المشتقة الداخلية'), L(R`$f(x)=x^2+1$.`, R`$f(x)=x^2+1$.`, R`$f(x)=x^2+1$.`),
      L(R`Que vaut $f'(x)$ ?`, R`What is $f'(x)$?`, R`ما هي $f'(x)$؟`), L(R`$2x$.`, R`$2x$.`, R`$2x$.`)],
     [L('simplifier', 'simplify', 'التبسيط'), L(R`Écris $\frac{2x}{2\sqrt{x^2+1}}$ et simplifie par $2$.`, R`Write $\frac{2x}{2\sqrt{x^2+1}}$ and cancel the $2$.`, R`اكتب $\frac{2x}{2\sqrt{x^2+1}}$ واختزل $2$.`)]]);
  add('d5-a1',
    [L(R`Règle du quotient : $\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$ avec $u=2x+1$, $v=x-1$.`, R`Quotient rule: $\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$ with $u=2x+1$, $v=x-1$.`, R`قاعدة الخارج: $\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$ مع $u=2x+1$ و$v=x-1$.`),
     L(R`$u'=2$ et $v'=1$ ; développe soigneusement le numérateur.`, R`$u'=2$ and $v'=1$; expand the numerator carefully.`, R`$u'=2$ و$v'=1$؛ انشر البسط بعناية.`)],
    [[L('numérateur', 'numerator', 'البسط'), L(R`$u'v-uv'=2(x-1)-(2x+1)$.`, R`$u'v-uv'=2(x-1)-(2x+1)$.`, R`$u'v-uv'=2(x-1)-(2x+1)$.`),
      L(R`Que donne ce développement ?`, R`What does that expand to?`, R`ماذا يعطي هذا النشر؟`), L(R`Les termes en $x$ s’annulent : il reste une constante négative.`, R`The $x$ terms cancel: a negative constant remains.`, R`الحدود في $x$ تختزل: تبقى ثابتة سالبة.`)],
     [L('dénominateur', 'denominator', 'المقام'), L(R`Le dénominateur est $v^2$ : n’oublie pas le carré.`, R`The denominator is $v^2$: keep the square.`, R`المقام هو $v^2$: لا تنس المربع.`)]]);
  add('d5-a2',
    [L(R`Produit $u\,v$ avec $u=x^2$ et $v=\sin x$ : $(uv)'=u'v+uv'$.`, R`Product $u\,v$ with $u=x^2$ and $v=\sin x$: $(uv)'=u'v+uv'$.`, R`جداء $u\,v$ مع $u=x^2$ و$v=\sin x$: $(uv)'=u'v+uv'$.`),
     L(R`Évalue ensuite en $\pi$ : $\sin\pi$ et $\cos\pi$ sont à connaître.`, R`Then evaluate at $\pi$: you need $\sin\pi$ and $\cos\pi$.`, R`ثم احسب في $\pi$: يلزم معرفة $\sin\pi$ و$\cos\pi$.`)],
    [[L('dériver', 'differentiate', 'الاشتقاق'), L(R`$f'(x)=2x\sin x+x^2\cos x$.`, R`$f'(x)=2x\sin x+x^2\cos x$.`, R`$f'(x)=2x\sin x+x^2\cos x$.`),
      L(R`Que valent $\sin\pi$ et $\cos\pi$ ?`, R`What are $\sin\pi$ and $\cos\pi$?`, R`ما قيمتا $\sin\pi$ و$\cos\pi$؟`), L(R`$\sin\pi=0$ et $\cos\pi=-1$.`, R`$\sin\pi=0$ and $\cos\pi=-1$.`, R`$\sin\pi=0$ و$\cos\pi=-1$.`)],
     [L('évaluer', 'evaluate', 'الحساب'), L(R`Le premier terme s’annule ; calcule le second avec son signe.`, R`The first term vanishes; compute the second with its sign.`, R`الحد الأول ينعدم؛ احسب الثاني بإشارته.`)]]);
  add('d5-a3',
    [L(R`Forme $f^n$ avec $f(x)=3x-2$ et $n=4$ : $(f^n)'=nf'f^{n-1}$.`, R`Form $f^n$ with $f(x)=3x-2$ and $n=4$: $(f^n)'=nf'f^{n-1}$.`, R`الشكل $f^n$ مع $f(x)=3x-2$ و$n=4$: $(f^n)'=nf'f^{n-1}$.`),
     L(R`Trois facteurs : l’exposant, la dérivée intérieure, la puissance diminuée de $1$.`, R`Three factors: the exponent, the inner derivative, the power lowered by $1$.`, R`ثلاثة عوامل: الأس، المشتقة الداخلية، والقوة منقوصة بـ $1$.`)],
    [[L('dérivée intérieure', 'inner derivative', 'المشتقة الداخلية'), L(R`$f(x)=3x-2$.`, R`$f(x)=3x-2$.`, R`$f(x)=3x-2$.`),
      L(R`Que vaut $f'(x)$ ?`, R`What is $f'(x)$?`, R`ما هي $f'(x)$؟`), L(R`La constante $3$.`, R`The constant $3$.`, R`الثابتة $3$.`)],
     [L('assembler', 'put together', 'التجميع'), L(R`Multiplie $4\times f'(x)$ et écris la puissance $f^{3}$.`, R`Multiply $4\times f'(x)$ and write the power $f^{3}$.`, R`اضرب $4\times f'(x)$ واكتب القوة $f^{3}$.`)]]);
  add('d5-m1',
    [L(R`La règle $\left(\sqrt u\right)'=\frac{u'}{2\sqrt u}$ exige $u>0$ <strong>strictement</strong>.`, R`The rule $\left(\sqrt u\right)'=\frac{u'}{2\sqrt u}$ requires $u>0$ <strong>strictly</strong>.`, R`القاعدة $\left(\sqrt u\right)'=\frac{u'}{2\sqrt u}$ تتطلب $u>0$ <strong>قطعا</strong>.`),
     L(R`Factorise $x^2-4x+3$ et étudie son signe.`, R`Factor $x^2-4x+3$ and study its sign.`, R`عمّل $x^2-4x+3$ وادرس إشارته.`)],
    [[L('racines', 'roots', 'الجذور'), L(R`$x^2-4x+3=(x-1)(x-3)$.`, R`$x^2-4x+3=(x-1)(x-3)$.`, R`$x^2-4x+3=(x-1)(x-3)$.`),
      L(R`Où ce trinôme est-il strictement positif ?`, R`Where is this trinomial strictly positive?`, R`أين تكون ثلاثية الحدود هذه موجبة قطعا؟`), L(R`À l’extérieur de ses racines $1$ et $3$.`, R`Outside its roots $1$ and $3$.`, R`خارج جذريها $1$ و$3$.`)],
     [L('les bornes', 'the endpoints', 'الطرفان'), L(R`En $1$ et en $3$, la règle ne s’applique pas : le taux d’accroissement y tend vers l’infini. Ces points sont-ils inclus ?`, R`At $1$ and $3$ the rule does not apply: the rate tends to infinity there. Are those points included?`, R`في $1$ و$3$ لا تطبق القاعدة: المعدل يؤول فيهما إلى اللانهاية. هل هاتان النقطتان مشمولتان؟`)]]);
  add('d5-m2',
    [L(R`Quotient avec $u=x$, $v=x^2+1$ (qui ne s’annule jamais).`, R`Quotient with $u=x$, $v=x^2+1$ (never zero).`, R`خارج مع $u=x$ و$v=x^2+1$ (لا ينعدم أبدا).`),
     L(R`Numérateur : $u'v-uv'$, dans cet ordre.`, R`Numerator: $u'v-uv'$, in that order.`, R`البسط: $u'v-uv'$ بهذا الترتيب.`)],
    [[L('numérateur', 'numerator', 'البسط'), L(R`$u'v-uv'=1\cdot(x^2+1)-x\cdot2x$.`, R`$u'v-uv'=1\cdot(x^2+1)-x\cdot2x$.`, R`$u'v-uv'=1\cdot(x^2+1)-x\cdot2x$.`),
      L(R`Que vaut ce numérateur réduit ?`, R`What is this numerator once simplified?`, R`ما قيمة هذا البسط بعد التبسيط؟`), L(R`Une constante moins $x^2$.`, R`A constant minus $x^2$.`, R`ثابتة ناقص $x^2$.`)],
     [L('dénominateur', 'denominator', 'المقام'), L(R`Le dénominateur est $v^2=(x^2+1)^2$.`, R`The denominator is $v^2=(x^2+1)^2$.`, R`المقام هو $v^2=(x^2+1)^2$.`)]]);

  /* ───── d6 ───── */
  add('d6-u2',
    [L(R`Extérieure : $\sin$. Intérieure : $u(x)=x^2$.`, R`Outer: $\sin$. Inner: $u(x)=x^2$.`, R`الخارجية: $\sin$. الداخلية: $u(x)=x^2$.`),
     L(R`$\sin'=\cos$, à évaluer au point $u(x)$, puis multiplier par $u'(x)$.`, R`$\sin'=\cos$, evaluated at $u(x)$, then multiplied by $u'(x)$.`, R`$\sin'=\cos$ تحسب في $u(x)$ ثم تضرب في $u'(x)$.`)],
    [[L('dérivée intérieure', 'inner derivative', 'المشتقة الداخلية'), L(R`$u(x)=x^2$.`, R`$u(x)=x^2$.`, R`$u(x)=x^2$.`),
      L(R`Que vaut $u'(x)$ ?`, R`What is $u'(x)$?`, R`ما هي $u'(x)$؟`), L(R`$2x$.`, R`$2x$.`, R`$2x$.`)],
     [L('assembler', 'put together', 'التجميع'), L(R`Produit : $u'(x)\times\cos\big(u(x)\big)$.`, R`Product: $u'(x)\times\cos\big(u(x)\big)$.`, R`الجداء: $u'(x)\times\cos\big(u(x)\big)$.`)]],
    M.chain);
  add('d6-a1',
    [L(R`$\cos^3x=(\cos x)^3$ : forme $f^n$ avec $f=\cos$, $n=3$.`, R`$\cos^3x=(\cos x)^3$: form $f^n$ with $f=\cos$, $n=3$.`, R`$\cos^3x=(\cos x)^3$: الشكل $f^n$ مع $f=\cos$ و$n=3$.`),
     L(R`$(f^n)'=nf'f^{n-1}$ : il faut $\cos'$.`, R`$(f^n)'=nf'f^{n-1}$: you need $\cos'$.`, R`$(f^n)'=nf'f^{n-1}$: يلزم $\cos'$.`)],
    [[L('dérivée de cos', 'derivative of cos', 'مشتقة cos'), L(R`Rappelle-toi le signe dans le tableau.`, R`Remember the sign in the table.`, R`تذكر الإشارة في الجدول.`),
      L(R`Que vaut $\cos'(x)$ ?`, R`What is $\cos'(x)$?`, R`ما هي $\cos'(x)$؟`), L(R`$-\sin x$.`, R`$-\sin x$.`, R`$-\sin x$.`)],
     [L('assembler', 'put together', 'التجميع'), L(R`$3\times(-\sin x)\times\cos^2x$ : range les facteurs.`, R`$3\times(-\sin x)\times\cos^2x$: tidy the factors.`, R`$3\times(-\sin x)\times\cos^2x$: رتب العوامل.`)]],
    M.chain);
  add('d6-a2',
    [L(R`$h=\sqrt u$ avec $u(x)=1+\sin x$ ; vérifie $u(0)>0$.`, R`$h=\sqrt u$ with $u(x)=1+\sin x$; check $u(0)>0$.`, R`$h=\sqrt u$ مع $u(x)=1+\sin x$؛ تحقق من $u(0)>0$.`),
     L(R`$h'=\frac{u'}{2\sqrt u}$ : calcule $u(0)$ et $u'(0)$.`, R`$h'=\frac{u'}{2\sqrt u}$: compute $u(0)$ and $u'(0)$.`, R`$h'=\frac{u'}{2\sqrt u}$: احسب $u(0)$ و$u'(0)$.`)],
    [[L('valeurs en 0', 'values at 0', 'القيم في 0'), L(R`$u(0)=1+\sin0$ et $u'(x)=\cos x$.`, R`$u(0)=1+\sin0$ and $u'(x)=\cos x$.`, R`$u(0)=1+\sin0$ و$u'(x)=\cos x$.`),
      L(R`Que valent $u(0)$ et $u'(0)$ ?`, R`What are $u(0)$ and $u'(0)$?`, R`ما قيمتا $u(0)$ و$u'(0)$؟`), L(R`Les deux valent $1$.`, R`Both equal $1$.`, R`كلاهما يساوي $1$.`)],
     [L('formule', 'formula', 'الصيغة'), L(R`Remplace dans $\frac{u'(0)}{2\sqrt{u(0)}}$.`, R`Substitute into $\frac{u'(0)}{2\sqrt{u(0)}}$.`, R`عوض في $\frac{u'(0)}{2\sqrt{u(0)}}$.`)]]);
  add('d6-m1',
    [L(R`$(g\circ f)'(1)=g'\big(f(1)\big)\times f'(1)$ : $g'$ s’évalue au point $f(1)$.`, R`$(g\circ f)'(1)=g'\big(f(1)\big)\times f'(1)$: $g'$ is evaluated at $f(1)$.`, R`$(g\circ f)'(1)=g'\big(f(1)\big)\times f'(1)$: $g'$ تحسب في $f(1)$.`),
     L(R`Parmi les données, une ne sert à rien : laquelle ?`, R`One of the given values is useless: which one?`, R`إحدى المعطيات لا فائدة منها: أيها؟`)],
    [[L('le bon point', 'the right point', 'النقطة المناسبة'), L(R`$f(1)=2$, donc on a besoin de $g'(2)$, pas de $g'(1)$.`, R`$f(1)=2$, so we need $g'(2)$, not $g'(1)$.`, R`$f(1)=2$، إذن نحتاج $g'(2)$ وليس $g'(1)$.`),
      L(R`Quel produit faut-il calculer ?`, R`Which product must be computed?`, R`أي جداء يجب حسابه؟`), L(R`$g'(2)\times f'(1)$.`, R`$g'(2)\times f'(1)$.`, R`$g'(2)\times f'(1)$.`)],
     [L('calculer', 'compute', 'الحساب'), L(R`Remplace par les valeurs données.`, R`Plug in the given values.`, R`عوض بالقيم المعطاة.`)]],
    M.chain);
  add('d6-m2',
    [L(R`Pars de l’égalité $f(-x)=f(x)$, vraie pour tout $x$.`, R`Start from $f(-x)=f(x)$, true for all $x$.`, R`انطلق من المتساوية $f(-x)=f(x)$ الصحيحة لكل $x$.`),
     L(R`Dérive les deux membres ; à gauche, c’est une composée avec $x\mapsto-x$.`, R`Differentiate both sides; the left one is a composition with $x\mapsto-x$.`, R`اشتق الطرفين؛ الأيسر مركب مع $x\mapsto-x$.`)],
    [[L('dériver le membre de gauche', 'differentiate the left side', 'اشتقاق الطرف الأيسر'), L(R`$(x\mapsto-x)'=-1$.`, R`$(x\mapsto-x)'=-1$.`, R`$(x\mapsto-x)'=-1$.`),
      L(R`Que vaut la dérivée de $x\mapsto f(-x)$ ?`, R`What is the derivative of $x\mapsto f(-x)$?`, R`ما هي مشتقة $x\mapsto f(-x)$؟`), L(R`$-f'(-x)$.`, R`$-f'(-x)$.`, R`$-f'(-x)$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Tu obtiens $-f'(-x)=f'(x)$. Quelle parité cela décrit-il ?`, R`You get $-f'(-x)=f'(x)$. Which parity is that?`, R`تحصل على $-f'(-x)=f'(x)$. أي زوجية تصف هذه؟`)]]);

  /* ───── d7 ───── */
  add('d7-u2',
    [L(R`On ne connaît pas $f^{-1}$ : cherche d’abord le réel $x_0$ tel que $f(x_0)=2$.`, R`We don’t know $f^{-1}$: first find $x_0$ with $f(x_0)=2$.`, R`لا نعرف $f^{-1}$: ابحث أولا عن العدد $x_0$ بحيث $f(x_0)=2$.`),
     L(R`Essaie de petits entiers dans $x^3+x=2$.`, R`Try small integers in $x^3+x=2$.`, R`جرب أعدادا صحيحة صغيرة في $x^3+x=2$.`)],
    [[L('antécédent', 'preimage', 'السابق'), L(R`$1^3+1=2$, donc $f^{-1}(2)=1$.`, R`$1^3+1=2$, so $f^{-1}(2)=1$.`, R`$1^3+1=2$، إذن $f^{-1}(2)=1$.`),
      L(R`Que vaut $f'(1)$ ?`, R`What is $f'(1)$?`, R`ما قيمة $f'(1)$؟`), L(R`$3\times1^2+1$, soit quatre.`, R`$3\times1^2+1$, i.e. four.`, R`$3\times1^2+1$، أي أربعة.`)],
     [L('inverser', 'invert', 'القلب'), L(R`La dérivée de la réciproque en $2$ est l’inverse de ce nombre.`, R`The derivative of the inverse at $2$ is the reciprocal of that number.`, R`مشتقة العكسية في $2$ هي مقلوب هذا العدد.`)]],
    M.inv);
  add('d7-u3',
    [L(R`La proposition 6 a une hypothèse sur $f'(x_0)$. Est-elle vérifiée par $x^3$ en $0$ ?`, R`Proposition 6 has a hypothesis on $f'(x_0)$. Does $x^3$ satisfy it at $0$?`, R`الخاصية 6 لها فرضية حول $f'(x_0)$. هل تحققها $x^3$ في $0$؟`),
     L(R`Pense au miroir $y=x$ : que devient une tangente horizontale ?`, R`Think of the mirror $y=x$: what does a horizontal tangent become?`, R`فكر في المرآة $y=x$: ماذا يصبح المماس الأفقي؟`)],
    [[L('dérivée de $x^3$', 'derivative of $x^3$', 'مشتقة $x^3$'), L(R`$(x^3)'=3x^2$.`, R`$(x^3)'=3x^2$.`, R`$(x^3)'=3x^2$.`),
      L(R`Que vaut-elle en $0$ ?`, R`What is it at $0$?`, R`كم تساوي في $0$؟`), L(R`Elle s’annule.`, R`It vanishes.`, R`تنعدم.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Avec une pente nulle, l’inverse $\frac{1}{f'(x_0)}$ n’existe pas : la tangente de la réciproque est verticale.`, R`With zero slope, $\frac{1}{f'(x_0)}$ does not exist: the inverse has a vertical tangent.`, R`بميل منعدم لا يوجد $\frac{1}{f'(x_0)}$: مماس العكسية عمودي.`)]]);
  add('d7-a1',
    [L(R`Cherche l’angle $x_0\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ tel que $\tan x_0=1$.`, R`Find the angle $x_0\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ with $\tan x_0=1$.`, R`ابحث عن الزاوية $x_0\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ بحيث $\tan x_0=1$.`),
     L(R`Puis calcule $\tan'(x_0)=1+\tan^2x_0$.`, R`Then compute $\tan'(x_0)=1+\tan^2x_0$.`, R`ثم احسب $\tan'(x_0)=1+\tan^2x_0$.`)],
    [[L('antécédent', 'preimage', 'السابق'), L(R`$\tan\frac{\pi}{4}=1$.`, R`$\tan\frac{\pi}{4}=1$.`, R`$\tan\frac{\pi}{4}=1$.`),
      L(R`Que vaut $\tan'\!\left(\frac{\pi}{4}\right)$ ?`, R`What is $\tan'\!\left(\frac{\pi}{4}\right)$?`, R`ما قيمة $\tan'\!\left(\frac{\pi}{4}\right)$؟`), L(R`$1+1^2$.`, R`$1+1^2$.`, R`$1+1^2$.`)],
     [L('inverser', 'invert', 'القلب'), L(R`Prends l’inverse de ce nombre.`, R`Take the reciprocal of that number.`, R`خذ مقلوب هذا العدد.`)]],
    M.inv);
  add('d7-a2',
    [L(R`Trouve $x_0\ge0$ tel que $x_0^2+1=5$.`, R`Find $x_0\ge0$ with $x_0^2+1=5$.`, R`أوجد $x_0\ge0$ بحيث $x_0^2+1=5$.`),
     L(R`$f'$ se calcule en $x_0$, pas en $5$.`, R`$f'$ is computed at $x_0$, not at $5$.`, R`$f'$ تحسب في $x_0$ وليس في $5$.`)],
    [[L('antécédent', 'preimage', 'السابق'), L(R`$x_0^2=4$ et $x_0\ge0$.`, R`$x_0^2=4$ and $x_0\ge0$.`, R`$x_0^2=4$ و$x_0\ge0$.`),
      L(R`Que vaut $f'(x_0)=2x_0$ ?`, R`What is $f'(x_0)=2x_0$?`, R`ما قيمة $f'(x_0)=2x_0$؟`), L(R`Quatre.`, R`Four.`, R`أربعة.`)],
     [L('inverser et contrôler', 'invert and check', 'القلب والتحقق'), L(R`Inverse, puis contrôle avec $f^{-1}(y)=\sqrt{y-1}$.`, R`Invert, then check with $f^{-1}(y)=\sqrt{y-1}$.`, R`اقلب ثم تحقق بـ $f^{-1}(y)=\sqrt{y-1}$.`)]],
    M.inv);
  add('d7-m1',
    [L(R`$f^{-1}$ est dérivable en $f(x_0)$ dès que $f'(x_0)\neq0$. Où $f'$ s’annule-t-elle ?`, R`$f^{-1}$ is differentiable at $f(x_0)$ whenever $f'(x_0)\neq0$. Where does $f'$ vanish?`, R`$f^{-1}$ قابلة للاشتقاق في $f(x_0)$ كلما كان $f'(x_0)\neq0$. أين تنعدم $f'$؟`),
     L(R`Attention : la question porte sur les points $y=f(x_0)$, pas sur les $x_0$.`, R`Careful: the question is about the points $y=f(x_0)$, not the $x_0$.`, R`انتبه: السؤال يخص النقط $y=f(x_0)$ وليس $x_0$.`)],
    [[L('zéros de $f\'$', 'zeros of $f\'$', 'أصفار $f\'$'), L(R`$f'(x)=1+\cos x$.`, R`$f'(x)=1+\cos x$.`, R`$f'(x)=1+\cos x$.`),
      L(R`Pour quels $x$ a-t-on $\cos x=-1$ ?`, R`For which $x$ is $\cos x=-1$?`, R`من أجل أي $x$ يكون $\cos x=-1$؟`), L(R`$x=\pi+2k\pi$, $k\in\mathbb{Z}$.`, R`$x=\pi+2k\pi$, $k\in\mathbb{Z}$.`, R`$x=\pi+2k\pi$، $k\in\mathbb{Z}$.`)],
     [L('images', 'images', 'الصور'), L(R`Calcule $f(\pi+2k\pi)$ : que vaut $\sin(\pi+2k\pi)$ ?`, R`Compute $f(\pi+2k\pi)$: what is $\sin(\pi+2k\pi)$?`, R`احسب $f(\pi+2k\pi)$: ما قيمة $\sin(\pi+2k\pi)$؟`)]]);
  add('d7-m2',
    [L(R`Cherche $x_0$ tel que $x_0^5+x_0^3+x_0=3$ : essaie un petit entier.`, R`Find $x_0$ with $x_0^5+x_0^3+x_0=3$: try a small integer.`, R`ابحث عن $x_0$ بحيث $x_0^5+x_0^3+x_0=3$: جرب عددا صحيحا صغيرا.`),
     L(R`Puis $g'(3)=\frac{1}{f'(x_0)}$.`, R`Then $g'(3)=\frac{1}{f'(x_0)}$.`, R`ثم $g'(3)=\frac{1}{f'(x_0)}$.`)],
    [[L('antécédent', 'preimage', 'السابق'), L(R`$1+1+1=3$, donc $g(3)=1$.`, R`$1+1+1=3$, so $g(3)=1$.`, R`$1+1+1=3$، إذن $g(3)=1$.`),
      L(R`Que vaut $f'(1)$, avec $f'(x)=5x^4+3x^2+1$ ?`, R`What is $f'(1)$, with $f'(x)=5x^4+3x^2+1$?`, R`ما قيمة $f'(1)$ مع $f'(x)=5x^4+3x^2+1$؟`), L(R`$5+3+1$, soit neuf.`, R`$5+3+1$, i.e. nine.`, R`$5+3+1$، أي تسعة.`)],
     [L('inverser', 'invert', 'القلب'), L(R`Prends l’inverse.`, R`Take the reciprocal.`, R`خذ المقلوب.`)]],
    M.inv);

  /* ───── d8 ───── */
  add('d8-u2',
    [L(R`$(\arctan u)'=\frac{u'}{1+u^2}$ avec $u(x)=2x$.`, R`$(\arctan u)'=\frac{u'}{1+u^2}$ with $u(x)=2x$.`, R`$(\arctan u)'=\frac{u'}{1+u^2}$ مع $u(x)=2x$.`),
     L(R`Calcule $u'$ et $u^2$ séparément.`, R`Compute $u'$ and $u^2$ separately.`, R`احسب $u'$ و$u^2$ كلا على حدة.`)],
    [[L('les morceaux', 'the pieces', 'الأجزاء'), L(R`$u'(x)=2$.`, R`$u'(x)=2$.`, R`$u'(x)=2$.`),
      L(R`Que vaut $u(x)^2$ ?`, R`What is $u(x)^2$?`, R`ما قيمة $u(x)^2$؟`), L(R`$(2x)^2=4x^2$.`, R`$(2x)^2=4x^2$.`, R`$(2x)^2=4x^2$.`)],
     [L('assembler', 'put together', 'التجميع'), L(R`Place $u'$ au numérateur et $1+u^2$ au dénominateur.`, R`Put $u'$ on top and $1+u^2$ below.`, R`ضع $u'$ في البسط و$1+u^2$ في المقام.`)]],
    M.chain);
  add('d8-u3',
    [L(R`$\left(\sqrt[3]{x}\right)'=\frac{1}{3\sqrt[3]{x^2}}$ (proposition 8 avec $n=3$).`, R`$\left(\sqrt[3]{x}\right)'=\frac{1}{3\sqrt[3]{x^2}}$ (Proposition 8 with $n=3$).`, R`$\left(\sqrt[3]{x}\right)'=\frac{1}{3\sqrt[3]{x^2}}$ (الخاصية 8 مع $n=3$).`),
     L(R`En $8$ : il faut $\sqrt[3]{8^2}=\sqrt[3]{64}$.`, R`At $8$: you need $\sqrt[3]{8^2}=\sqrt[3]{64}$.`, R`في $8$: يلزم $\sqrt[3]{8^2}=\sqrt[3]{64}$.`)],
    [[L('racine cubique', 'cube root', 'الجذر المكعب'), L(R`$4^3=64$.`, R`$4^3=64$.`, R`$4^3=64$.`),
      L(R`Que vaut $\sqrt[3]{64}$ ?`, R`What is $\sqrt[3]{64}$?`, R`ما قيمة $\sqrt[3]{64}$؟`), L(R`Quatre.`, R`Four.`, R`أربعة.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Calcule $\frac{1}{3\times\sqrt[3]{64}}$.`, R`Compute $\frac{1}{3\times\sqrt[3]{64}}$.`, R`احسب $\frac{1}{3\times\sqrt[3]{64}}$.`)]]);
  add('d8-a1',
    [L(R`Écris $x\sqrt x$ comme une puissance de $x$.`, R`Write $x\sqrt x$ as a power of $x$.`, R`اكتب $x\sqrt x$ كقوة لـ $x$.`),
     L(R`$x\cdot x^{\frac12}=x^{1+\frac12}$ ; puis $(x^r)'=rx^{r-1}$.`, R`$x\cdot x^{\frac12}=x^{1+\frac12}$; then $(x^r)'=rx^{r-1}$.`, R`$x\cdot x^{\frac12}=x^{1+\frac12}$؛ ثم $(x^r)'=rx^{r-1}$.`)],
    [[L('exposant', 'exponent', 'الأس'), L(R`$x\sqrt x=x^{\frac32}$.`, R`$x\sqrt x=x^{\frac32}$.`, R`$x\sqrt x=x^{\frac32}$.`),
      L(R`Que vaut $f'(x)$ ?`, R`What is $f'(x)$?`, R`ما هي $f'(x)$؟`), L(R`$\frac32x^{\frac12}=\frac32\sqrt x$.`, R`$\frac32x^{\frac12}=\frac32\sqrt x$.`, R`$\frac32x^{\frac12}=\frac32\sqrt x$.`)],
     [L('évaluer', 'evaluate', 'الحساب'), L(R`Remplace $x$ par $4$ : $\sqrt4$ est simple.`, R`Put $x=4$: $\sqrt4$ is easy.`, R`عوض $x$ بـ $4$: $\sqrt4$ سهل.`)]]);
  add('d8-a2',
    [L(R`Proposition 8 avec $n=3$ et $u(x)=x^2+1>0$ : $\left(\sqrt[3]{u}\right)'=\frac{u'}{3\left(\sqrt[3]{u}\right)^{2}}$.`, R`Proposition 8 with $n=3$ and $u(x)=x^2+1>0$: $\left(\sqrt[3]{u}\right)'=\frac{u'}{3\left(\sqrt[3]{u}\right)^{2}}$.`, R`الخاصية 8 مع $n=3$ و$u(x)=x^2+1>0$: $\left(\sqrt[3]{u}\right)'=\frac{u'}{3\left(\sqrt[3]{u}\right)^{2}}$.`),
     L(R`$\left(\sqrt[3]{u}\right)^2=\sqrt[3]{u^2}$.`, R`$\left(\sqrt[3]{u}\right)^2=\sqrt[3]{u^2}$.`, R`$\left(\sqrt[3]{u}\right)^2=\sqrt[3]{u^2}$.`)],
    [[L('dérivée intérieure', 'inner derivative', 'المشتقة الداخلية'), L(R`$u(x)=x^2+1$.`, R`$u(x)=x^2+1$.`, R`$u(x)=x^2+1$.`),
      L(R`Que vaut $u'(x)$ ?`, R`What is $u'(x)$?`, R`ما هي $u'(x)$؟`), L(R`$2x$.`, R`$2x$.`, R`$2x$.`)],
     [L('assembler', 'put together', 'التجميع'), L(R`Écris $u'$ au numérateur et $3\sqrt[3]{u^2}$ au dénominateur.`, R`Write $u'$ on top and $3\sqrt[3]{u^2}$ below.`, R`اكتب $u'$ في البسط و$3\sqrt[3]{u^2}$ في المقام.`)]],
    M.chain);
  add('d8-a3',
    [L(R`Composée $\arctan u$ avec $u=\sqrt x$ : $\frac{u'}{1+u^2}$.`, R`Composition $\arctan u$ with $u=\sqrt x$: $\frac{u'}{1+u^2}$.`, R`مركب $\arctan u$ مع $u=\sqrt x$: $\frac{u'}{1+u^2}$.`),
     L(R`$u^2=(\sqrt x)^2$ se simplifie.`, R`$u^2=(\sqrt x)^2$ simplifies.`, R`$u^2=(\sqrt x)^2$ يبسط.`)],
    [[L('les morceaux', 'the pieces', 'الأجزاء'), L(R`$u'(x)=\frac{1}{2\sqrt x}$.`, R`$u'(x)=\frac{1}{2\sqrt x}$.`, R`$u'(x)=\frac{1}{2\sqrt x}$.`),
      L(R`Que vaut $1+u^2$ ?`, R`What is $1+u^2$?`, R`ما قيمة $1+u^2$؟`), L(R`$1+x$.`, R`$1+x$.`, R`$1+x$.`)],
     [L('assembler', 'put together', 'التجميع'), L(R`Divise $u'$ par $1+u^2$.`, R`Divide $u'$ by $1+u^2$.`, R`اقسم $u'$ على $1+u^2$.`)]],
    M.chain);
  add('d8-m1',
    [L(R`La proposition 8 demande $u>0$ <strong>strictement</strong>, avec ici $u(x)=x-1$.`, R`Proposition 8 needs $u>0$ <strong>strictly</strong>, here with $u(x)=x-1$.`, R`الخاصية 8 تتطلب $u>0$ <strong>قطعا</strong>، وهنا $u(x)=x-1$.`),
     L(R`Que se passe-t-il au point où $u$ s’annule ? Écris le taux d’accroissement.`, R`What happens where $u$ vanishes? Write the rate of change.`, R`ماذا يحدث حيث تنعدم $u$؟ اكتب معدل التغير.`)],
    [[L('où $u>0$', 'where $u>0$', 'حيث $u>0$'), L(R`$x-1>0\iff x>1$.`, R`$x-1>0\iff x>1$.`, R`$x-1>0\iff x>1$.`),
      L(R`Simplifie le taux $\frac{\sqrt[3]{x-1}}{x-1}$ en $1$.`, R`Simplify the rate $\frac{\sqrt[3]{x-1}}{x-1}$ at $1$.`, R`بسّط المعدل $\frac{\sqrt[3]{x-1}}{x-1}$ في $1$.`), L(R`$\frac{1}{\sqrt[3]{(x-1)^2}}$, qui tend vers $+\infty$.`, R`$\frac{1}{\sqrt[3]{(x-1)^2}}$, which tends to $+\infty$.`, R`$\frac{1}{\sqrt[3]{(x-1)^2}}$ الذي يؤول إلى $+\infty$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Le point $1$ fait-il partie de l’ensemble de dérivabilité ?`, R`Is the point $1$ in the set of differentiability?`, R`هل النقطة $1$ ضمن مجموعة قابلية الاشتقاق؟`)]]);
  add('d8-m2',
    [L(R`$u(x)=\frac1x$, donc $u'(x)=-\frac{1}{x^2}$.`, R`$u(x)=\frac1x$, so $u'(x)=-\frac{1}{x^2}$.`, R`$u(x)=\frac1x$، إذن $u'(x)=-\frac{1}{x^2}$.`),
     L(R`Écris $\frac{u'}{1+u^2}$, puis multiplie numérateur et dénominateur par $x^2$.`, R`Write $\frac{u'}{1+u^2}$, then multiply top and bottom by $x^2$.`, R`اكتب $\frac{u'}{1+u^2}$ ثم اضرب البسط والمقام في $x^2$.`)],
    [[L('écrire', 'write', 'الكتابة'), L(R`$\dfrac{-\frac{1}{x^2}}{1+\frac{1}{x^2}}$.`, R`$\dfrac{-\frac{1}{x^2}}{1+\frac{1}{x^2}}$.`, R`$\dfrac{-\frac{1}{x^2}}{1+\frac{1}{x^2}}$.`),
      L(R`Que devient le dénominateur multiplié par $x^2$ ?`, R`What does the denominator become times $x^2$?`, R`ماذا يصبح المقام مضروبا في $x^2$؟`), L(R`$x^2+1$.`, R`$x^2+1$.`, R`$x^2+1$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Le numérateur devient $-1$ : écris le quotient.`, R`The numerator becomes $-1$: write the quotient.`, R`البسط يصبح $-1$: اكتب الخارج.`)]],
    M.chain);
})(window.SUITES);
