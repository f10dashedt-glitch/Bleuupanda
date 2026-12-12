/* La dérivabilité · "Je ne comprends pas" tutor help, part 1: d1–d4.
   Data only, read by ../suites/tutor.js through S.tutor[questionId].
   Common mistakes are the course's misconception labels for the question's wrong options (generic wording, so they
   never point at a specific option before the student answers); the complete correction is the question's worked
   explanation, optionally followed by a method note. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  S.tutor = S.tutor || {};
  /* Pure recall questions (a definition or statement quoted from the course): the course text is their explanation. */
  S.tutorExcluded = ['d1-u1', 'd2-u1', 'd3-u1', 'd4-u1', 'd5-u1', 'd6-u1', 'd6-u3', 'd7-u1', 'd8-u1', 'd9-u1', 'd10-u1',
    'd11-u1', 'd12-u1', 'd12-u2', 'd13-u1', 'd14-u1'];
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
  const M = {
    rate: L(R`Méthode : écrire le taux d’accroissement, simplifier par $x-x_0$, puis passer à la limite.`, R`Method: write the rate of change, cancel $x-x_0$, then take the limit.`, R`طريقة: نكتب معدل التغير، ونختزل $x-x_0$، ثم نمر إلى النهاية.`),
    tan: L(R`Méthode : calculer $f(x_0)$ et $f'(x_0)$, puis écrire $y=f'(x_0)(x-x_0)+f(x_0)$.`, R`Method: compute $f(x_0)$ and $f'(x_0)$, then write $y=f'(x_0)(x-x_0)+f(x_0)$.`, R`طريقة: نحسب $f(x_0)$ و$f'(x_0)$، ثم نكتب $y=f'(x_0)(x-x_0)+f(x_0)$.`),
    side: L(R`Méthode : chaque taux se calcule avec la formule valable de son côté ; on compare ensuite les deux limites.`, R`Method: each rate uses the formula valid on its side; then compare the two limits.`, R`طريقة: كل معدل يحسب بالصيغة الصالحة في جهته؛ ثم نقارن النهايتين.`)
  };

  /* ───── d1 ───── */
  add('d1-u2',
    [L(R`Écris le taux d’accroissement de $f$ entre $3$ et $x$.`, R`Write the rate of change of $f$ between $3$ and $x$.`, R`اكتب معدل تغير $f$ بين $3$ و$x$.`),
     L(R`Le numérateur $x^2-9$ est une identité remarquable.`, R`The numerator $x^2-9$ is a special product.`, R`البسط $x^2-9$ متطابقة هامة.`)],
    [[L('simplifier', 'simplify', 'التبسيط'), L(R`Factorise $x^2-9$ et simplifie par $x-3$ (permis car $x\neq3$).`, R`Factor $x^2-9$ and cancel $x-3$ (allowed since $x\neq3$).`, R`عمّل $x^2-9$ واختزل $x-3$ (مسموح لأن $x\neq3$).`),
      L(R`Que vaut $\frac{x^2-9}{x-3}$ pour $x\neq3$ ?`, R`What is $\frac{x^2-9}{x-3}$ for $x\neq3$?`, R`ما قيمة $\frac{x^2-9}{x-3}$ من أجل $x\neq3$؟`), L(R`$x+3$.`, R`$x+3$.`, R`$x+3$.`)],
     [L('passer à la limite', 'take the limit', 'المرور إلى النهاية'), L(R`Il ne reste plus qu’à remplacer $x$ par $3$ dans l’expression simplifiée.`, R`Now just substitute $x=3$ in the simplified expression.`, R`لم يبق إلا تعويض $x$ بـ $3$ في العبارة المبسطة.`)]],
    M.rate);
  add('d1-u3',
    [L(R`La dérivabilité en $2$ ne dépend que des valeurs de $f$ <em>près</em> de $2$.`, R`Differentiability at $2$ only depends on the values of $f$ <em>near</em> $2$.`, R`قابلة الاشتقاق في $2$ لا تتعلق إلا بقيم $f$ <em>قرب</em> $2$.`),
     L(R`Quelle formule s’applique quand $|x-2|<1$ ?`, R`Which formula applies when $|x-2|<1$?`, R`أي صيغة تطبق عندما $|x-2|<1$؟`)],
    [[L('choisir la bonne formule', 'pick the right formula', 'اختيار الصيغة المناسبة'), L(R`Pour $1< x<3$, on a $|x-2|<1$, donc $f(x)=3x-1$.`, R`For $1< x<3$, $|x-2|<1$, so $f(x)=3x-1$.`, R`من أجل $1< x<3$ لدينا $|x-2|<1$، إذن $f(x)=3x-1$.`),
      L(R`Que vaut $f(2)$ ?`, R`What is $f(2)$?`, R`ما قيمة $f(2)$؟`), L(R`$f(2)=5$.`, R`$f(2)=5$.`, R`$f(2)=5$.`)],
     [L('calculer le taux', 'compute the rate', 'حساب المعدل'), L(R`Simplifie $\frac{(3x-1)-5}{x-2}$ : le résultat ne dépend même pas de $x$.`, R`Simplify $\frac{(3x-1)-5}{x-2}$: the result does not even depend on $x$.`, R`بسّط $\frac{(3x-1)-5}{x-2}$: النتيجة لا تتعلق حتى بـ $x$.`)]]);
  add('d1-a1',
    [L(R`Le taux $\frac{\sqrt x-2}{x-4}$ donne $\frac00$ en $4$ : il faut d’abord le transformer.`, R`The rate $\frac{\sqrt x-2}{x-4}$ gives $\frac00$ at $4$: transform it first.`, R`المعدل $\frac{\sqrt x-2}{x-4}$ يعطي $\frac00$ في $4$: يجب تحويله أولا.`),
     L(R`Écris $x-4$ comme un produit faisant apparaître $\sqrt x-2$.`, R`Write $x-4$ as a product containing $\sqrt x-2$.`, R`اكتب $x-4$ كجداء يظهر فيه $\sqrt x-2$.`)],
    [[L('factoriser', 'factor', 'التعميل'), L(R`Pour $x>0$ : $x-4=(\sqrt x)^2-2^2$.`, R`For $x>0$: $x-4=(\sqrt x)^2-2^2$.`, R`من أجل $x>0$: $x-4=(\sqrt x)^2-2^2$.`),
      L(R`Que devient le taux après simplification ?`, R`What does the rate become after cancelling?`, R`ماذا يصبح المعدل بعد الاختزال؟`), L(R`$\frac{1}{\sqrt x+2}$.`, R`$\frac{1}{\sqrt x+2}$.`, R`$\frac{1}{\sqrt x+2}$.`)],
     [L('passer à la limite', 'take the limit', 'المرور إلى النهاية'), L(R`Quand $x\to4$, $\sqrt x\to2$. Calcule la limite du dénominateur $\sqrt x+2$.`, R`As $x\to4$, $\sqrt x\to2$. Find the limit of the denominator $\sqrt x+2$.`, R`عندما $x\to4$ يكون $\sqrt x\to2$. احسب نهاية المقام $\sqrt x+2$.`)]],
    M.rate);
  add('d1-a2',
    [L(R`Inutile de dériver $|x|$ : reviens à la définition avec le taux en $x_0=0$.`, R`No need to differentiate $|x|$: go back to the definition with the rate at $x_0=0$.`, R`لا حاجة لاشتقاق $|x|$: ارجع إلى التعريف بمعدل التغير في $x_0=0$.`),
     L(R`Pour $x\neq0$, simplifie $\frac{x|x|-0}{x}$.`, R`For $x\neq0$, simplify $\frac{x|x|-0}{x}$.`, R`من أجل $x\neq0$ بسّط $\frac{x|x|-0}{x}$.`)],
    [[L('simplifier', 'simplify', 'التبسيط'), L(R`Le facteur $x$ se simplifie, il reste $|x|$.`, R`The factor $x$ cancels and $|x|$ remains.`, R`يختزل العامل $x$ ويبقى $|x|$.`),
      L(R`$|x|$ a-t-elle une limite quand $x\to0$, des deux côtés ?`, R`Does $|x|$ have a limit as $x\to0$, from both sides?`, R`هل لـ $|x|$ نهاية عندما $x\to0$ من الجهتين؟`), L(R`Oui, la même des deux côtés.`, R`Yes, the same from both sides.`, R`نعم، نفس النهاية من الجهتين.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Une limite finie du taux est exactement le nombre dérivé. Le facteur non dérivable $|x|$ n’empêche rien ici.`, R`A finite limit of the rate is exactly the derivative. The non-differentiable factor $|x|$ prevents nothing here.`, R`النهاية المنتهية للمعدل هي بالضبط العدد المشتق. والعامل غير القابل للاشتقاق $|x|$ لا يمنع شيئا هنا.`)]]);
  add('d1-m1',
    [L(R`Compare avec $\frac{f(x)-f(x_0)}{x-x_0}$ : quelle fonction $f$, quel point $x_0$ ?`, R`Compare with $\frac{f(x)-f(x_0)}{x-x_0}$: which function $f$, which point $x_0$?`, R`قارن مع $\frac{f(x)-f(x_0)}{x-x_0}$: أي دالة $f$ وأي نقطة $x_0$؟`),
     L(R`$\frac12$ est la valeur de $\cos$ en $\frac{\pi}{3}$.`, R`$\frac12$ is the value of $\cos$ at $\frac{\pi}{3}$.`, R`$\frac12$ هي قيمة $\cos$ في $\frac{\pi}{3}$.`)],
    [[L('reconnaître le taux', 'spot the rate', 'التعرف على المعدل'), L(R`C’est le taux de $\cos$ en $\frac{\pi}{3}$ ; la limite est donc $\cos'\!\left(\frac{\pi}{3}\right)$.`, R`It is the rate of $\cos$ at $\frac{\pi}{3}$; so the limit is $\cos'\!\left(\frac{\pi}{3}\right)$.`, R`إنه معدل تغير $\cos$ في $\frac{\pi}{3}$؛ إذن النهاية هي $\cos'\!\left(\frac{\pi}{3}\right)$.`),
      L(R`Quelle est la dérivée de $\cos$ ?`, R`What is the derivative of $\cos$?`, R`ما هي مشتقة $\cos$؟`), L(R`$-\sin$.`, R`$-\sin$.`, R`$-\sin$.`)],
     [L('évaluer', 'evaluate', 'الحساب'), L(R`Il reste à calculer $\sin\frac{\pi}{3}$, sans oublier le signe.`, R`Now compute $\sin\frac{\pi}{3}$, keeping the sign.`, R`يبقى حساب $\sin\frac{\pi}{3}$ دون نسيان الإشارة.`)]],
    L(R`Réflexe : une limite de la forme $\frac{f(x)-f(a)}{x-a}$ est un nombre dérivé.`, R`Reflex: a limit of the form $\frac{f(x)-f(a)}{x-a}$ is a derivative.`, R`رد فعل: نهاية من الشكل $\frac{f(x)-f(a)}{x-a}$ هي عدد مشتق.`));
  add('d1-m2',
    [L(R`Isole $(x-1)\varphi(x)$ : $\ (x-1)\varphi(x)=x^3-1-3(x-1)$.`, R`Isolate $(x-1)\varphi(x)$: $\ (x-1)\varphi(x)=x^3-1-3(x-1)$.`, R`اعزل $(x-1)\varphi(x)$: $\ (x-1)\varphi(x)=x^3-1-3(x-1)$.`),
     L(R`Factorise $x^3-1$ par $x-1$, puis mets $x-1$ en facteur commun.`, R`Factor $x^3-1$ by $x-1$, then take $x-1$ out as a common factor.`, R`عمّل $x^3-1$ على $x-1$، ثم أخرج $x-1$ عاملا مشتركا.`)],
    [[L('factoriser', 'factor', 'التعميل'), L(R`$x^3-1=(x-1)(x^2+x+1)$.`, R`$x^3-1=(x-1)(x^2+x+1)$.`, R`$x^3-1=(x-1)(x^2+x+1)$.`),
      L(R`Que vaut $(x^2+x+1)-3$ ?`, R`What is $(x^2+x+1)-3$?`, R`ما قيمة $(x^2+x+1)-3$؟`), L(R`$x^2+x-2$, soit $(x-1)(x+2)$.`, R`$x^2+x-2$, i.e. $(x-1)(x+2)$.`, R`$x^2+x-2$، أي $(x-1)(x+2)$.`)],
     [L('vérifier la limite', 'check the limit', 'التحقق من النهاية'), L(R`La proposition 1 exige $\varphi(x)\to0$ quand $x\to1$ : vérifie-le pour ton $\varphi$.`, R`Proposition 1 requires $\varphi(x)\to0$ as $x\to1$: check it for your $\varphi$.`, R`الخاصية 1 تتطلب $\varphi(x)\to0$ عندما $x\to1$: تحقق من ذلك.`)]]);

  /* ───── d2 ───── */
  add('d2-u2',
    [L(R`Il faut deux ingrédients : $f(1)$ et $f'(1)$.`, R`Two ingredients: $f(1)$ and $f'(1)$.`, R`يلزم مكونان: $f(1)$ و$f'(1)$.`),
     L(R`$f'(x)=2x$. Remplace ensuite dans $y=f'(x_0)(x-x_0)+f(x_0)$.`, R`$f'(x)=2x$. Then substitute into $y=f'(x_0)(x-x_0)+f(x_0)$.`, R`$f'(x)=2x$. ثم عوض في $y=f'(x_0)(x-x_0)+f(x_0)$.`)],
    [[L('les deux nombres', 'the two numbers', 'العددان'), L(R`Calcule la valeur et la pente au point d’abscisse $1$.`, R`Compute the value and the slope at abscissa $1$.`, R`احسب القيمة والميل في النقطة ذات الأفصول $1$.`),
      L(R`Que valent $f(1)$ et $f'(1)$ ?`, R`What are $f(1)$ and $f'(1)$?`, R`ما قيمتا $f(1)$ و$f'(1)$؟`), L(R`Tous les deux valent $2$.`, R`Both equal $2$.`, R`كلاهما يساوي $2$.`)],
     [L('développer', 'expand', 'النشر'), L(R`Écris $y=2(x-1)+2$ et développe.`, R`Write $y=2(x-1)+2$ and expand.`, R`اكتب $y=2(x-1)+2$ وانشر.`)]],
    M.tan);
  add('d2-u3',
    [L(R`Approximation affine : $f(x_0+h)\approx f(x_0)+hf'(x_0)$. Ici $x_0=4$ et $h=0{,}02$.`, R`Affine approximation: $f(x_0+h)\approx f(x_0)+hf'(x_0)$. Here $x_0=4$ and $h=0.02$.`, R`التقريب التآلفي: $f(x_0+h)\approx f(x_0)+hf'(x_0)$. هنا $x_0=4$ و$h=0{,}02$.`),
     L(R`$(\sqrt x)'=\frac{1}{2\sqrt x}$ : évalue-la en $4$.`, R`$(\sqrt x)'=\frac{1}{2\sqrt x}$: evaluate it at $4$.`, R`$(\sqrt x)'=\frac{1}{2\sqrt x}$: احسبها في $4$.`)],
    [[L('la pente', 'the slope', 'الميل'), L(R`$f'(4)=\frac{1}{2\times2}$.`, R`$f'(4)=\frac{1}{2\times2}$.`, R`$f'(4)=\frac{1}{2\times2}$.`),
      L(R`Que vaut $h\,f'(4)$ ?`, R`What is $h\,f'(4)$?`, R`ما قيمة $h\,f'(4)$؟`), L(R`$\frac{0{,}02}{4}=0{,}005$.`, R`$\frac{0.02}{4}=0.005$.`, R`$\frac{0{,}02}{4}=0{,}005$.`)],
     [L('assembler', 'put together', 'التجميع'), L(R`Ajoute $f(4)=2$.`, R`Add $f(4)=2$.`, R`أضف $f(4)=2$.`)]]);
  add('d2-a1',
    [L(R`Calcule $f(2)$ et $f'(2)$ avec $\left(\frac1x\right)'=-\frac{1}{x^2}$.`, R`Compute $f(2)$ and $f'(2)$ using $\left(\frac1x\right)'=-\frac{1}{x^2}$.`, R`احسب $f(2)$ و$f'(2)$ باستعمال $\left(\frac1x\right)'=-\frac{1}{x^2}$.`),
     L(R`N’oublie pas le terme $-x_0$ dans $(x-x_0)$ en développant.`, R`Don’t forget the $-x_0$ in $(x-x_0)$ when expanding.`, R`لا تنس الحد $-x_0$ في $(x-x_0)$ عند النشر.`)],
    [[L('les deux nombres', 'the two numbers', 'العددان'), L(R`$f(2)=\frac12$.`, R`$f(2)=\frac12$.`, R`$f(2)=\frac12$.`),
      L(R`Que vaut $f'(2)$ ?`, R`What is $f'(2)$?`, R`ما قيمة $f'(2)$؟`), L(R`$-\frac14$.`, R`$-\frac14$.`, R`$-\frac14$.`)],
     [L('développer', 'expand', 'النشر'), L(R`Développe $-\frac14(x-2)+\frac12$ : le produit $-\frac14\times(-2)$ donne un terme constant à ajouter à $\frac12$.`, R`Expand $-\frac14(x-2)+\frac12$: the product $-\frac14\times(-2)$ gives a constant to add to $\frac12$.`, R`انشر $-\frac14(x-2)+\frac12$: الجداء $-\frac14\times(-2)$ يعطي ثابتة تضاف إلى $\frac12$.`)]],
    M.tan);
  add('d2-a2',
    [L(R`Une tangente horizontale a une pente nulle.`, R`A horizontal tangent has zero slope.`, R`المماس الأفقي ميله منعدم.`),
     L(R`Résous donc $f'(x)=0$, pas $f(x)=0$.`, R`So solve $f'(x)=0$, not $f(x)=0$.`, R`إذن حل $f'(x)=0$ وليس $f(x)=0$.`)],
    [[L('dériver', 'differentiate', 'الاشتقاق'), L(R`$f'(x)=3x^2-3$.`, R`$f'(x)=3x^2-3$.`, R`$f'(x)=3x^2-3$.`),
      L(R`À quoi équivaut $3x^2-3=0$ ?`, R`What is $3x^2-3=0$ equivalent to?`, R`بماذا تكافئ $3x^2-3=0$؟`), L(R`$x^2=1$.`, R`$x^2=1$.`, R`$x^2=1$.`)],
     [L('toutes les solutions', 'all solutions', 'كل الحلول'), L(R`Une équation $x^2=c$ avec $c>0$ a deux solutions opposées.`, R`An equation $x^2=c$ with $c>0$ has two opposite solutions.`, R`المعادلة $x^2=c$ مع $c>0$ لها حلان متقابلان.`)]]);
  add('d2-a3',
    [L(R`Une tangente de pente $4$ touche la parabole en un point où $f'(x_0)=4$.`, R`A tangent with slope $4$ touches the parabola where $f'(x_0)=4$.`, R`المماس ذو الميل $4$ يمس الشلجم في نقطة حيث $f'(x_0)=4$.`),
     L(R`Trouve ce point, puis écris la tangente en ce point et lis son ordonnée à l’origine.`, R`Find that point, then write the tangent there and read its intercept.`, R`أوجد هذه النقطة، ثم اكتب المماس فيها واقرأ أرتوبه عند الأصل.`)],
    [[L('le point de contact', 'the contact point', 'نقطة التماس'), L(R`$2x_0=4$.`, R`$2x_0=4$.`, R`$2x_0=4$.`),
      L(R`Quel est le point de contact ?`, R`What is the contact point?`, R`ما هي نقطة التماس؟`), L(R`$(2,4)$.`, R`$(2,4)$.`, R`$(2,4)$.`)],
     [L('la tangente', 'the tangent', 'المماس'), L(R`Développe $y=4(x-2)+4$ et compare avec $y=4x+b$.`, R`Expand $y=4(x-2)+4$ and compare with $y=4x+b$.`, R`انشر $y=4(x-2)+4$ وقارن مع $y=4x+b$.`)]],
    M.tan);
  add('d2-m1',
    [L(R`$A$ n’est pas sur la parabole : on ne connaît pas le point de contact. Appelle-le $(a,a^2)$.`, R`$A$ is not on the parabola: the contact point is unknown. Call it $(a,a^2)$.`, R`$A$ ليست على الشلجم: نقطة التماس مجهولة. سمها $(a,a^2)$.`),
     L(R`Écris la tangente en $a$, puis impose qu’elle passe par $A(1,-3)$.`, R`Write the tangent at $a$, then require it to pass through $A(1,-3)$.`, R`اكتب المماس في $a$، ثم افرض أنه يمر من $A(1,-3)$.`)],
    [[L('tangente en $a$', 'tangent at $a$', 'المماس في $a$'), L(R`$y=2a(x-a)+a^2=2ax-a^2$.`, R`$y=2a(x-a)+a^2=2ax-a^2$.`, R`$y=2a(x-a)+a^2=2ax-a^2$.`),
      L(R`Quelle équation en $a$ obtient-on en remplaçant par $A$ ?`, R`Which equation in $a$ do you get by plugging in $A$?`, R`ما المعادلة في $a$ التي نحصل عليها بالتعويض بـ $A$؟`), L(R`$-3=2a-a^2$, soit $a^2-2a-3=0$.`, R`$-3=2a-a^2$, i.e. $a^2-2a-3=0$.`, R`$-3=2a-a^2$، أي $a^2-2a-3=0$.`)],
     [L('résoudre', 'solve', 'الحل'), L(R`Cherche deux nombres de somme $2$ et de produit $-3$ (ou calcule le discriminant).`, R`Look for two numbers with sum $2$ and product $-3$ (or use the discriminant).`, R`ابحث عن عددين مجموعهما $2$ وجداؤهما $-3$ (أو احسب المميز).`)]]);
  add('d2-m2',
    [L(R`D’abord la tangente en $1$ : $f(1)=1$ et $f'(1)=3$.`, R`First the tangent at $1$: $f(1)=1$ and $f'(1)=3$.`, R`أولا المماس في $1$: $f(1)=1$ و$f'(1)=3$.`),
     L(R`La différence $x^3-3x+2$ s’annule en $1$ : $x-1$ est en facteur, et même deux fois.`, R`The difference $x^3-3x+2$ vanishes at $1$: $x-1$ is a factor, even twice.`, R`الفرق $x^3-3x+2$ ينعدم في $1$: $x-1$ عامل فيه، بل مرتين.`)],
    [[L('factoriser', 'factor', 'التعميل'), L(R`Divise $x^3-3x+2$ par $(x-1)^2=x^2-2x+1$.`, R`Divide $x^3-3x+2$ by $(x-1)^2=x^2-2x+1$.`, R`اقسم $x^3-3x+2$ على $(x-1)^2=x^2-2x+1$.`),
      L(R`Quel est le quotient ?`, R`What is the quotient?`, R`ما هو الخارج؟`), L(R`$x+2$.`, R`$x+2$.`, R`$x+2$.`)],
     [L('étudier le signe', 'study the sign', 'دراسة الإشارة'), L(R`Un carré est positif : le signe de la différence est celui du facteur restant. Où est-il positif ?`, R`A square is non-negative: the sign of the difference is that of the remaining factor. Where is it positive?`, R`المربع موجب: إشارة الفرق هي إشارة العامل الباقي. أين يكون موجبا؟`)]],
    L(R`Conclusion : $\mathcal{C}_f$ est au-dessus de $(T)$ sur $]-2;+\infty[$, la touche en $1$ et la coupe en $-2$.`, R`Conclusion: $\mathcal{C}_f$ lies above $(T)$ on $]-2;+\infty[$, touches it at $1$ and crosses it at $-2$.`, R`خلاصة: $\mathcal{C}_f$ فوق $(T)$ على $]-2;+\infty[$، يمسه في $1$ ويقطعه في $-2$.`));

  /* ───── d3 ───── */
  add('d3-u2',
    [L(R`« À gauche » veut dire $x<2$. Que vaut $|x-2|$ dans ce cas ?`, R`“On the left” means $x<2$. What is $|x-2|$ then?`, R`«على اليسار» يعني $x<2$. ما قيمة $|x-2|$ في هذه الحالة؟`),
     L(R`Pour $x<2$, $x-2$ est négatif.`, R`For $x<2$, $x-2$ is negative.`, R`من أجل $x<2$ يكون $x-2$ سالبا.`)],
    [[L('enlever la valeur absolue', 'remove the absolute value', 'إزالة القيمة المطلقة'), L(R`Pour $x<2$ : $|x-2|=2-x$.`, R`For $x<2$: $|x-2|=2-x$.`, R`من أجل $x<2$: $|x-2|=2-x$.`),
      L(R`Simplifie $\frac{2-x}{x-2}$.`, R`Simplify $\frac{2-x}{x-2}$.`, R`بسّط $\frac{2-x}{x-2}$.`), L(R`C’est l’opposé de $\frac{x-2}{x-2}$.`, R`It is the opposite of $\frac{x-2}{x-2}$.`, R`إنه مقابل $\frac{x-2}{x-2}$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Le taux est constant à gauche : sa limite est cette constante.`, R`The rate is constant on the left: its limit is that constant.`, R`المعدل ثابت على اليسار: نهايته هي هذه الثابتة.`)]],
    M.side);
  add('d3-u3',
    [L(R`$1$ est le point de raccord : calcule séparément le taux à droite et à gauche.`, R`$1$ is the joining point: compute the right and left rates separately.`, R`$1$ هي نقطة الالتحام: احسب المعدل على اليمين وعلى اليسار كلا على حدة.`),
     L(R`$f(1)=1^2=1$ ; à gauche, utilise $2x-1$.`, R`$f(1)=1^2=1$; on the left, use $2x-1$.`, R`$f(1)=1^2=1$؛ على اليسار استعمل $2x-1$.`)],
    [[L('à droite', 'right side', 'على اليمين'), L(R`$\frac{x^2-1}{x-1}=x+1$ pour $x>1$.`, R`$\frac{x^2-1}{x-1}=x+1$ for $x>1$.`, R`$\frac{x^2-1}{x-1}=x+1$ من أجل $x>1$.`),
      L(R`Et à gauche, que vaut $\frac{(2x-1)-1}{x-1}$ ?`, R`And on the left, what is $\frac{(2x-1)-1}{x-1}$?`, R`وعلى اليسار، ما قيمة $\frac{(2x-1)-1}{x-1}$؟`), L(R`$\frac{2(x-1)}{x-1}$, une constante.`, R`$\frac{2(x-1)}{x-1}$, a constant.`, R`$\frac{2(x-1)}{x-1}$، ثابتة.`)],
     [L('comparer', 'compare', 'المقارنة'), L(R`Calcule les deux limites et compare-les (proposition 2).`, R`Compute both limits and compare them (Proposition 2).`, R`احسب النهايتين وقارنهما (الخاصية 2).`)]],
    M.side);
  add('d3-a1',
    [L(R`Écris les deux taux en $x_0=0$, chacun avec sa formule ; $f(0)=0$.`, R`Write both rates at $x_0=0$, each with its formula; $f(0)=0$.`, R`اكتب المعدلين في $x_0=0$، كلا بصيغته؛ $f(0)=0$.`),
     L(R`À gauche, tu reconnais une limite usuelle.`, R`On the left you will recognise a standard limit.`, R`على اليسار ستتعرف على نهاية اعتيادية.`)],
    [[L('à droite', 'right side', 'على اليمين'), L(R`$\frac{x^2+ax}{x}=x+a$.`, R`$\frac{x^2+ax}{x}=x+a$.`, R`$\frac{x^2+ax}{x}=x+a$.`),
      L(R`Vers quoi tend $\frac{\sin x}{x}$ quand $x\to0$ ?`, R`What does $\frac{\sin x}{x}$ tend to as $x\to0$?`, R`إلى ماذا يؤول $\frac{\sin x}{x}$ عندما $x\to0$؟`), L(R`Vers $\cos(0)$, c’est-à-dire l’unité.`, R`To $\cos(0)$, i.e. one.`, R`إلى $\cos(0)$، أي الواحد.`)],
     [L('égaliser', 'make them equal', 'المساواة'), L(R`La dérivabilité exige l’égalité des deux limites : écris l’équation en $a$.`, R`Differentiability requires both limits to be equal: write the equation in $a$.`, R`قابلية الاشتقاق تتطلب تساوي النهايتين: اكتب المعادلة في $a$.`)]],
    M.side);
  add('d3-a2',
    [L(R`Écris le taux à droite en $x_0=0$ : $\frac{x\sqrt x-0}{x-0}$.`, R`Write the right-hand rate at $x_0=0$: $\frac{x\sqrt x-0}{x-0}$.`, R`اكتب المعدل على اليمين في $x_0=0$: $\frac{x\sqrt x-0}{x-0}$.`),
     L(R`Le facteur $x$ se simplifie.`, R`The factor $x$ cancels.`, R`العامل $x$ يختزل.`)],
    [[L('simplifier', 'simplify', 'التبسيط'), L(R`Pour $x>0$, le taux vaut $\sqrt x$.`, R`For $x>0$ the rate equals $\sqrt x$.`, R`من أجل $x>0$ المعدل يساوي $\sqrt x$.`),
      L(R`$\sqrt x$ a-t-elle une limite finie quand $x\to0^+$ ?`, R`Does $\sqrt x$ have a finite limit as $x\to0^+$?`, R`هل لـ $\sqrt x$ نهاية منتهية عندما $x\to0^+$؟`), L(R`Oui : $\sqrt x$ est continue à droite en l’origine.`, R`Yes: $\sqrt x$ is right-continuous at the origin.`, R`نعم: $\sqrt x$ متصلة على يمين الأصل.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Cette limite est le nombre dérivé à droite.`, R`That limit is the right-hand derivative.`, R`هذه النهاية هي العدد المشتق على اليمين.`)]]);
  add('d3-m1',
    [L(R`Reviens au taux en $x_0=0$ : $\frac{\sqrt x}{x}$ pour $x>0$.`, R`Go back to the rate at $x_0=0$: $\frac{\sqrt x}{x}$ for $x>0$.`, R`ارجع إلى المعدل في $x_0=0$: $\frac{\sqrt x}{x}$ من أجل $x>0$.`),
     L(R`La formule $\frac{1}{2\sqrt x}$ n’a pas de sens en $x=0$ : ne l’utilise pas.`, R`The formula $\frac{1}{2\sqrt x}$ makes no sense at $x=0$: don’t use it.`, R`الصيغة $\frac{1}{2\sqrt x}$ لا معنى لها في $x=0$: لا تستعملها.`)],
    [[L('simplifier', 'simplify', 'التبسيط'), L(R`$\frac{\sqrt x}{x}=\frac{1}{\sqrt x}$.`, R`$\frac{\sqrt x}{x}=\frac{1}{\sqrt x}$.`, R`$\frac{\sqrt x}{x}=\frac{1}{\sqrt x}$.`),
      L(R`Que fait $\frac{1}{\sqrt x}$ quand $x\to0^+$ ?`, R`What does $\frac{1}{\sqrt x}$ do as $x\to0^+$?`, R`ماذا يفعل $\frac{1}{\sqrt x}$ عندما $x\to0^+$؟`), L(R`Il devient arbitrairement grand.`, R`It becomes arbitrarily large.`, R`يصبح كبيرا بلا حدود.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Un nombre dérivé doit être une limite <em>finie</em>. Qu’en déduis-tu ?`, R`A derivative must be a <em>finite</em> limit. What do you deduce?`, R`العدد المشتق يجب أن يكون نهاية <em>منتهية</em>. ماذا تستنتج؟`)]]);
  add('d3-m2',
    [L(R`Taux en $x_0=0$ : $\frac{x^2\sin\frac1x}{x}$. Simplifie par $x$.`, R`Rate at $x_0=0$: $\frac{x^2\sin\frac1x}{x}$. Cancel $x$.`, R`المعدل في $x_0=0$: $\frac{x^2\sin\frac1x}{x}$. اختزل $x$.`),
     L(R`$\sin\frac1x$ oscille mais reste bornée : $\left|\sin\frac1x\right|\le1$.`, R`$\sin\frac1x$ oscillates but stays bounded: $\left|\sin\frac1x\right|\le1$.`, R`$\sin\frac1x$ يتذبذب لكنه يبقى محدودا: $\left|\sin\frac1x\right|\le1$.`)],
    [[L('majorer', 'bound', 'التكبير'), L(R`Le taux vaut $x\sin\frac1x$.`, R`The rate is $x\sin\frac1x$.`, R`المعدل يساوي $x\sin\frac1x$.`),
      L(R`Par quoi majorer $\left|x\sin\frac1x\right|$ ?`, R`What bounds $\left|x\sin\frac1x\right|$?`, R`بماذا نكبر $\left|x\sin\frac1x\right|$؟`), L(R`Par $|x|$.`, R`By $|x|$.`, R`بـ $|x|$.`)],
     [L('encadrer', 'squeeze', 'التأطير'), L(R`$|x|\to0$ : le théorème des gendarmes donne la limite du taux.`, R`$|x|\to0$: the squeeze theorem gives the limit of the rate.`, R`$|x|\to0$: مبرهنة الإحاطة تعطي نهاية المعدل.`)]]);

  /* ───── d4 ───── */
  add('d4-u2',
    [L(R`Avant de calculer des taux, regarde si $f$ est continue en $0$.`, R`Before computing rates, check whether $f$ is continuous at $0$.`, R`قبل حساب المعدلات، تحقق هل $f$ متصلة في $0$.`),
     L(R`Compare $\lim\limits_{x\to0^-}(x+1)$ avec $f(0)=0^2$.`, R`Compare $\lim\limits_{x\to0^-}(x+1)$ with $f(0)=0^2$.`, R`قارن $\lim\limits_{x\to0^-}(x+1)$ مع $f(0)=0^2$.`)],
    [[L('limite à gauche', 'left limit', 'النهاية على اليسار'), L(R`À gauche, $f(x)=x+1$.`, R`On the left, $f(x)=x+1$.`, R`على اليسار $f(x)=x+1$.`),
      L(R`Cette limite est-elle égale à $f(0)$ ?`, R`Is this limit equal to $f(0)$?`, R`هل هذه النهاية تساوي $f(0)$؟`), L(R`Non : la limite à gauche vaut l’unité, $f(0)$ est nul.`, R`No: the left limit is one, $f(0)$ is zero.`, R`لا: النهاية على اليسار تساوي الواحد و$f(0)$ منعدم.`)],
     [L('contraposée', 'contrapositive', 'الاستلزام المضاد'), L(R`Dérivable $\Rightarrow$ continue. Que dit la contraposée ici ?`, R`Differentiable $\Rightarrow$ continuous. What does the contrapositive say here?`, R`قابلة للاشتقاق $\Rightarrow$ متصلة. ماذا يقول الاستلزام المضاد هنا؟`)]]);
  add('d4-u3',
    [L(R`Pour chaque fonction, pose deux questions : continue en $0$ ? taux en $0$ fini ?`, R`For each function ask two questions: continuous at $0$? finite rate at $0$?`, R`لكل دالة اطرح سؤالين: متصلة في $0$؟ معدل منته في $0$؟`),
     L(R`Pour une racine cubique, le taux en $0$ s’écrit $\frac{\sqrt[3]{x}}{x}=\frac{1}{\sqrt[3]{x^2}}$.`, R`For a cube root, the rate at $0$ is $\frac{\sqrt[3]{x}}{x}=\frac{1}{\sqrt[3]{x^2}}$.`, R`بالنسبة للجذر المكعب، المعدل في $0$ هو $\frac{\sqrt[3]{x}}{x}=\frac{1}{\sqrt[3]{x^2}}$.`)],
    [[L('éliminer', 'eliminate', 'الإقصاء'), L(R`La partie entière saute en $0$ ; $\sin$ et $x|x|$ ont des taux qui convergent.`, R`The floor function jumps at $0$; $\sin$ and $x|x|$ have converging rates.`, R`الجزء الصحيح يقفز في $0$؛ و$\sin$ و$x|x|$ معدلاتهما متقاربة.`),
      L(R`Que fait $\frac{1}{\sqrt[3]{x^2}}$ quand $x\to0$ ?`, R`What does $\frac{1}{\sqrt[3]{x^2}}$ do as $x\to0$?`, R`ماذا يفعل $\frac{1}{\sqrt[3]{x^2}}$ عندما $x\to0$؟`), L(R`Il tend vers $+\infty$.`, R`It tends to $+\infty$.`, R`يؤول إلى $+\infty$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Garde la fonction continue en $0$ dont le taux n’a pas de limite finie.`, R`Keep the function continuous at $0$ whose rate has no finite limit.`, R`احتفظ بالدالة المتصلة في $0$ التي ليس لمعدلها نهاية منتهية.`)]]);
  add('d4-a1',
    [L(R`Deux conditions : continuité en $1$, puis égalité des nombres dérivés à gauche et à droite.`, R`Two conditions: continuity at $1$, then equal left and right derivatives.`, R`شرطان: الاتصال في $1$، ثم تساوي العددين المشتقين على اليسار وعلى اليمين.`),
     L(R`La continuité donne une équation reliant $a$ et $b$.`, R`Continuity gives an equation linking $a$ and $b$.`, R`الاتصال يعطي معادلة تربط $a$ و$b$.`)],
    [[L('continuité', 'continuity', 'الاتصال'), L(R`$\lim\limits_{1^-}f=a+b$ et $f(1)=1$.`, R`$\lim\limits_{1^-}f=a+b$ and $f(1)=1$.`, R`$\lim\limits_{1^-}f=a+b$ و$f(1)=1$.`),
      L(R`Quelle est la pente à droite, $\lim\limits_{x\to1^+}\frac{x^2-1}{x-1}$ ?`, R`What is the right slope, $\lim\limits_{x\to1^+}\frac{x^2-1}{x-1}$?`, R`ما هو الميل على اليمين $\lim\limits_{x\to1^+}\frac{x^2-1}{x-1}$؟`), L(R`$1+1$.`, R`$1+1$.`, R`$1+1$.`)],
     [L('pente à gauche', 'left slope', 'الميل على اليسار'), L(R`Avec $a+b=1$, le taux à gauche $\frac{ax+b-1}{x-1}$ vaut $a$. Égalise et déduis $b$.`, R`With $a+b=1$, the left rate $\frac{ax+b-1}{x-1}$ equals $a$. Equate and deduce $b$.`, R`مع $a+b=1$ المعدل على اليسار $\frac{ax+b-1}{x-1}$ يساوي $a$. ساو واستنتج $b$.`)]]);
  add('d4-a2',
    [L(R`Près de l’origine, $E(x)$ ne prend que deux valeurs : sur $[-1;0[$ et sur $[0;1[$.`, R`Near the origin, $E(x)$ takes only two values: on $[-1;0[$ and on $[0;1[$.`, R`قرب الأصل لا يأخذ $E(x)$ إلا قيمتين: على $[-1;0[$ وعلى $[0;1[$.`),
     L(R`Écris $f$ sans partie entière de chaque côté.`, R`Write $f$ without the floor function on each side.`, R`اكتب $f$ دون الجزء الصحيح في كل جهة.`)],
    [[L('réécrire', 'rewrite', 'إعادة الكتابة'), L(R`À gauche $f(x)=-x$, à droite $f(x)=x\times0$.`, R`On the left $f(x)=-x$, on the right $f(x)=x\times0$.`, R`على اليسار $f(x)=-x$، وعلى اليمين $f(x)=x\times0$.`),
      L(R`Les deux côtés tendent-ils vers $f(0)$ ?`, R`Do both sides tend to $f(0)$?`, R`هل تؤول الجهتان إلى $f(0)$؟`), L(R`Oui : $f$ est continue à l’origine.`, R`Yes: $f$ is continuous at the origin.`, R`نعم: $f$ متصلة في الأصل.`)],
     [L('les taux', 'the rates', 'المعدلات'), L(R`Calcule les taux à gauche et à droite et compare-les.`, R`Compute the left and right rates and compare them.`, R`احسب المعدلين على اليسار وعلى اليمين وقارنهما.`)]],
    M.side);
  add('d4-m1',
    [L(R`On veut montrer $f(x)-f(x_0)\to0$, en utilisant ce qu’on sait : le taux a une limite.`, R`We want $f(x)-f(x_0)\to0$, using what we know: the rate has a limit.`, R`نريد $f(x)-f(x_0)\to0$، باستعمال ما نعرفه: للمعدل نهاية.`),
     L(R`Fais apparaître le taux dans $f(x)-f(x_0)$ en multipliant et divisant par la même quantité.`, R`Make the rate appear in $f(x)-f(x_0)$ by multiplying and dividing by the same quantity.`, R`أظهر المعدل في $f(x)-f(x_0)$ بالضرب والقسمة على نفس الكمية.`)],
    [[L('écrire un produit', 'write a product', 'كتابة جداء'), L(R`Il faut un produit de deux facteurs dont on connaît les limites.`, R`We need a product of two factors with known limits.`, R`نحتاج جداء عاملين نعرف نهايتيهما.`),
      L(R`Vers quoi tend chacun des deux facteurs ?`, R`What does each factor tend to?`, R`إلى ماذا يؤول كل عامل؟`), L(R`L’un vers $0$, l’autre vers $f'(x_0)$.`, R`One to $0$, the other to $f'(x_0)$.`, R`أحدهما إلى $0$ والآخر إلى $f'(x_0)$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Le produit tend vers $0\times f'(x_0)$ : c’est la continuité.`, R`The product tends to $0\times f'(x_0)$: that is continuity.`, R`الجداء يؤول إلى $0\times f'(x_0)$: هذا هو الاتصال.`)]]);
  add('d4-m2',
    [L(R`La proposition 4 ne marche que dans un sens. Que dit-elle quand $f$ n’est <em>pas</em> dérivable ?`, R`Proposition 4 works in one direction only. What does it say when $f$ is <em>not</em> differentiable?`, R`الخاصية 4 تعمل في اتجاه واحد. ماذا تقول عندما تكون $f$ <em>غير</em> قابلة للاشتقاق؟`),
     L(R`Cherche deux exemples non dérivables en $0$ : l’un continu, l’autre non.`, R`Look for two examples not differentiable at $0$: one continuous, one not.`, R`ابحث عن مثالين غير قابلين للاشتقاق في $0$: أحدهما متصل والآخر لا.`)],
    [[L('exemple continu', 'continuous example', 'مثال متصل'), L(R`$|x|$ est continue en $0$, sans y être dérivable.`, R`$|x|$ is continuous at $0$ without being differentiable there.`, R`$|x|$ متصلة في $0$ دون أن تكون قابلة للاشتقاق فيه.`),
      L(R`Une fonction non continue en $0$ peut-elle être dérivable en $0$ ?`, R`Can a function discontinuous at $0$ be differentiable at $0$?`, R`هل يمكن لدالة غير متصلة في $0$ أن تكون قابلة للاشتقاق فيه؟`), L(R`Non : la partie entière en est un exemple non dérivable.`, R`No: the floor function is a non-differentiable example.`, R`لا: الجزء الصحيح مثال غير قابل للاشتقاق.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Les deux situations existent : que peut-on donc affirmer à coup sûr ?`, R`Both situations occur: so what can be asserted for sure?`, R`الحالتان موجودتان: فماذا يمكن تأكيده يقينا؟`)]]);
})(window.SUITES);
