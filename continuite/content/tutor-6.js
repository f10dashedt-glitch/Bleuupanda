/* La continuité · tutor help, part 6: k11 (bijection theorem, inverse function) and k12 (arctan). */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  S.tutor = S.tutor || {};
  const add = (id, hints, steps, mistakes, solution) => {
    S.tutor[id] = { hints, guidedSteps: steps.map(([goal, text, q, a]) => ({ goal, text, check: q ? { q, a } : undefined })), commonMistakes: mistakes, completeSolution: solution };
  };

  /* ───── k11 · bijection theorem, inverse function ───── */
  add('k11-u2',
    [L(R`Pour trouver la réciproque, résous $y=f(x)$ en exprimant $x$ en fonction de $y$.`, R`To find the inverse, solve $y=f(x)$ for $x$ in terms of $y$.`, R`لإيجاد الدالة العكسية حل $y=f(x)$ بالتعبير عن $x$ بدلالة $y$.`),
     L(R`Ne confonds pas la réciproque $f^{-1}$ avec l’inverse $\frac1f$.`, R`Don’t confuse the inverse function $f^{-1}$ with the reciprocal $\frac1f$.`, R`لا تخلط بين الدالة العكسية $f^{-1}$ ومقلوب الدالة $\frac1f$.`)],
    [[L('résoudre', 'solve', 'الحل'),
      L(R`$y=2x+1\iff2x=y-1$.`, R`$y=2x+1\iff2x=y-1$.`, R`$y=2x+1\iff2x=y-1$.`),
      L(R`Que vaut $x$ en fonction de $y$ ?`, R`What is $x$ in terms of $y$?`, R`ما قيمة $x$ بدلالة $y$؟`),
      L(R`$x=\frac{y-1}{2}$.`, R`$x=\frac{y-1}{2}$.`, R`$x=\frac{y-1}{2}$.`)],
     [L('vérifier', 'check', 'التحقق'),
      L(R`Renomme la variable ($y\to x$) et vérifie que $f\big(f^{-1}(x)\big)=x$.`, R`Rename the variable ($y\to x$) and check that $f\big(f^{-1}(x)\big)=x$.`, R`غيّر اسم المتغير ($y\to x$) وتحقق أن $f\big(f^{-1}(x)\big)=x$.`)]],
    [L(R`Donner $\frac{1}{2x+1}$ (c’est $\frac1f$).`, R`Giving $\frac{1}{2x+1}$ (that’s $\frac1f$).`, R`إعطاء $\frac{1}{2x+1}$ (هذه $\frac1f$).`),
     L(R`Une erreur de signe en isolant $x$.`, R`A sign error when isolating $x$.`, R`خطأ في الإشارة عند عزل $x$.`)],
    L(R`<p>$y=2x+1\iff x=\frac{y-1}{2}$, donc $f^{-1}(x)=\dfrac{x-1}{2}$.</p><p>Vérification : $f\!\left(\frac{x-1}{2}\right)=2\cdot\frac{x-1}{2}+1=x$.</p>`,
      R`<p>$y=2x+1\iff x=\frac{y-1}{2}$, so $f^{-1}(x)=\dfrac{x-1}{2}$.</p><p>Check: $f\!\left(\frac{x-1}{2}\right)=2\cdot\frac{x-1}{2}+1=x$.</p>`,
      R`<p>$y=2x+1\iff x=\frac{y-1}{2}$، إذن $f^{-1}(x)=\dfrac{x-1}{2}$.</p><p>تحقق: $f\!\left(\frac{x-1}{2}\right)=2\cdot\frac{x-1}{2}+1=x$.</p>`));

  add('k11-a1',
    [L(R`Écris $f$ sous forme canonique : $x^2-2x+5=(x-1)^2+4$. Puis résous $y=f(x)$.`, R`Write $f$ in vertex form: $x^2-2x+5=(x-1)^2+4$. Then solve $y=f(x)$.`, R`اكتب $f$ على الشكل النموذجي: $x^2-2x+5=(x-1)^2+4$. ثم حل $y=f(x)$.`),
     L(R`En prenant la racine, deux signes sont possibles : le domaine $x\ge1$ décide.`, R`When taking the root, two signs are possible: the domain $x\ge1$ decides.`, R`عند أخذ الجذر توجد إشارتان ممكنتان: المجال $x\ge1$ هو الذي يحسم.`)],
    [[L('isoler le carré', 'isolate the square', 'عزل المربع'),
      L(R`$y=(x-1)^2+4\iff(x-1)^2=y-4$ (possible car $y\ge4$).`, R`$y=(x-1)^2+4\iff(x-1)^2=y-4$ (possible as $y\ge4$).`, R`$y=(x-1)^2+4\iff(x-1)^2=y-4$ (ممكن لأن $y\ge4$).`),
      L(R`Quel est le signe de $x-1$ sur $[1;+\infty[$ ?`, R`What is the sign of $x-1$ on $[1;+\infty[$?`, R`ما إشارة $x-1$ على $[1;+\infty[$؟`),
      L(R`Positif ou nul.`, R`Non-negative.`, R`موجبة أو منعدمة.`)],
     [L('prendre la racine', 'take the root', 'أخذ الجذر'),
      L(R`Donc $x-1=+\sqrt{y-4}$ (pas $-$). Isole $x$ et renomme la variable.`, R`So $x-1=+\sqrt{y-4}$ (not $-$). Isolate $x$ and rename the variable.`, R`إذن $x-1=+\sqrt{y-4}$ (وليس $-$). اعزل $x$ وغيّر اسم المتغير.`)]],
    [L(R`Choisir le signe moins : la valeur obtenue serait $\le1$, hors de $[1;+\infty[$.`, R`Choosing the minus sign: the value would be $\le1$, outside $[1;+\infty[$.`, R`اختيار إشارة الناقص: القيمة تكون $\le1$ خارج $[1;+\infty[$.`),
     L(R`Écrire $y+4$ au lieu de $y-4$.`, R`Writing $y+4$ instead of $y-4$.`, R`كتابة $y+4$ بدل $y-4$.`)],
    L(R`<p>$y=(x-1)^2+4\iff(x-1)^2=y-4\iff x-1=\sqrt{y-4}$, car $x-1\ge0$ sur $[1;+\infty[$.</p><p>Pour $x\ge4$ : $f^{-1}(x)=1+\sqrt{x-4}$.</p>`,
      R`<p>$y=(x-1)^2+4\iff(x-1)^2=y-4\iff x-1=\sqrt{y-4}$, since $x-1\ge0$ on $[1;+\infty[$.</p><p>For $x\ge4$: $f^{-1}(x)=1+\sqrt{x-4}$.</p>`,
      R`<p>$y=(x-1)^2+4\iff(x-1)^2=y-4\iff x-1=\sqrt{y-4}$، لأن $x-1\ge0$ على $[1;+\infty[$.</p><p>من أجل $x\ge4$: $f^{-1}(x)=1+\sqrt{x-4}$.</p>`));

  add('k11-a2',
    [L(R`Forme canonique : $4x-x^2=4-(x-2)^2$. Résous $y=f(x)$.`, R`Vertex form: $4x-x^2=4-(x-2)^2$. Solve $y=f(x)$.`, R`الشكل النموذجي: $4x-x^2=4-(x-2)^2$. حل $y=f(x)$.`),
     L(R`$f^{-1}$ est définie sur l’image $J=]-\infty;4[$, et ses valeurs sont dans $I=]-\infty;2[$ : cela fixe le signe devant la racine.`, R`$f^{-1}$ is defined on the image $J=]-\infty;4[$, and its values lie in $I=]-\infty;2[$: this fixes the sign in front of the root.`, R`$f^{-1}$ معرفة على الصورة $J=]-\infty;4[$ وقيمها في $I=]-\infty;2[$: هذا يحدد الإشارة أمام الجذر.`)],
    [[L('isoler le carré', 'isolate the square', 'عزل المربع'),
      L(R`$y=4-(x-2)^2\iff(x-2)^2=4-y$, avec $4-y>0$ pour $y<4$.`, R`$y=4-(x-2)^2\iff(x-2)^2=4-y$, with $4-y>0$ for $y<4$.`, R`$y=4-(x-2)^2\iff(x-2)^2=4-y$، مع $4-y>0$ من أجل $y<4$.`),
      L(R`Quel est le signe de $x-2$ sur $]-\infty;2[$ ?`, R`What is the sign of $x-2$ on $]-\infty;2[$?`, R`ما إشارة $x-2$ على $]-\infty;2[$؟`),
      L(R`Strictement négatif.`, R`Strictly negative.`, R`سالبة قطعا.`)],
     [L('prendre la racine', 'take the root', 'أخذ الجذر'),
      L(R`Donc $x-2=-\sqrt{4-y}$. Isole $x$, renomme la variable, et indique l’ensemble de définition de $f^{-1}$ (c’est $J$, pas $I$).`, R`So $x-2=-\sqrt{4-y}$. Isolate $x$, rename the variable, and state the domain of $f^{-1}$ (it’s $J$, not $I$).`, R`إذن $x-2=-\sqrt{4-y}$. اعزل $x$ وغيّر اسم المتغير وحدد مجال تعريف $f^{-1}$ (هو $J$ وليس $I$).`)]],
    [L(R`Prendre le signe $+$ : les valeurs seraient $>2$.`, R`Taking the $+$ sign: the values would be $>2$.`, R`أخذ الإشارة $+$: تكون القيم $>2$.`),
     L(R`Donner $I$ comme ensemble de définition de $f^{-1}$.`, R`Giving $I$ as the domain of $f^{-1}$.`, R`إعطاء $I$ مجالا لتعريف $f^{-1}$.`)],
    L(R`<p>$y=4-(x-2)^2\iff(x-2)^2=4-y\iff x-2=-\sqrt{4-y}$, car $x-2<0$ sur $I$.</p><p>$f^{-1}(x)=2-\sqrt{4-x}$ pour $x<4$.</p>`,
      R`<p>$y=4-(x-2)^2\iff(x-2)^2=4-y\iff x-2=-\sqrt{4-y}$, since $x-2<0$ on $I$.</p><p>$f^{-1}(x)=2-\sqrt{4-x}$ for $x<4$.</p>`,
      R`<p>$y=4-(x-2)^2\iff(x-2)^2=4-y\iff x-2=-\sqrt{4-y}$، لأن $x-2<0$ على $I$.</p><p>$f^{-1}(x)=2-\sqrt{4-x}$ من أجل $x<4$.</p>`));

  add('k11-m1',
    [L(R`Étudie le signe de $f'(x)=\frac{2-x^2}{(x^2+2)^2}$ sur $[0;\sqrt2]$ pour obtenir la monotonie.`, R`Study the sign of $f'(x)=\frac{2-x^2}{(x^2+2)^2}$ on $[0;\sqrt2]$ to get the monotonicity.`, R`ادرس إشارة $f'(x)=\frac{2-x^2}{(x^2+2)^2}$ على $[0;\sqrt2]$ للحصول على الرتابة.`),
     L(R`Une fonction continue strictement croissante sur un segment est une bijection sur le segment $[f(a);f(b)]$.`, R`A continuous strictly increasing function on a closed interval is a bijection onto $[f(a);f(b)]$.`, R`دالة متصلة تزايدية قطعا على قطعة هي تقابل نحو القطعة $[f(a);f(b)]$.`)],
    [[L('monotonie', 'monotonicity', 'الرتابة'),
      L(R`Pour $0\le x<\sqrt2$, $x^2<2$, donc $f'(x)>0$ ($f'$ ne s’annule qu’en $\sqrt2$).`, R`For $0\le x<\sqrt2$, $x^2<2$, so $f'(x)>0$ ($f'$ vanishes only at $\sqrt2$).`, R`من أجل $0\le x<\sqrt2$: $x^2<2$، إذن $f'(x)>0$ ($f'$ تنعدم فقط عند $\sqrt2$).`),
      L(R`Que valent $f(0)$ et $f(\sqrt2)=\frac{\sqrt2}{2+2}$ ?`, R`What are $f(0)$ and $f(\sqrt2)=\frac{\sqrt2}{2+2}$?`, R`ما قيمتا $f(0)$ و$f(\sqrt2)=\frac{\sqrt2}{2+2}$؟`),
      L(R`$f(0)=0$ et $f(\sqrt2)=\frac{\sqrt2}{4}$.`, R`$f(0)=0$ and $f(\sqrt2)=\frac{\sqrt2}{4}$.`, R`$f(0)=0$ و$f(\sqrt2)=\frac{\sqrt2}{4}$.`)],
     [L('l’image', 'the image', 'الصورة'),
      L(R`$f$ est continue sur le segment : les deux valeurs sont atteintes. Écris l’intervalle image avec les bons crochets.`, R`$f$ is continuous on the closed interval: both values are reached. Write the image interval with the right brackets.`, R`$f$ متصلة على القطعة: القيمتان مبلوغتان. اكتب مجال الصورة بالأقواس المناسبة.`)]],
    [L(R`Écrire $\frac{\sqrt2}{2}$ en oubliant que $(\sqrt2)^2+2=4$.`, R`Writing $\frac{\sqrt2}{2}$, forgetting that $(\sqrt2)^2+2=4$.`, R`كتابة $\frac{\sqrt2}{2}$ بنسيان أن $(\sqrt2)^2+2=4$.`),
     L(R`Ouvrir les crochets alors que l’intervalle de départ est un segment.`, R`Opening the brackets although the starting interval is closed.`, R`فتح الأقواس رغم أن المجال الأصلي قطعة.`)],
    L(R`<p>$f'>0$ sur $[0;\sqrt2[$ : $f$ est continue et strictement croissante sur $I$.</p><p>C’est donc une bijection de $I$ sur $[f(0);f(\sqrt2)]=\left[0;\frac{\sqrt2}{4}\right]$.</p>`,
      R`<p>$f'>0$ on $[0;\sqrt2[$: $f$ is continuous and strictly increasing on $I$.</p><p>So it is a bijection from $I$ onto $[f(0);f(\sqrt2)]=\left[0;\frac{\sqrt2}{4}\right]$.</p>`,
      R`<p>$f'>0$ على $[0;\sqrt2[$: $f$ متصلة وتزايدية قطعا على $I$.</p><p>إذن هي تقابل من $I$ نحو $[f(0);f(\sqrt2)]=\left[0;\frac{\sqrt2}{4}\right]$.</p>`));

  add('k11-m2',
    [L(R`Résous $y=\frac{x}{x^2+2}$ : en multipliant par $x^2+2$, tu obtiens une équation du second degré en $x$.`, R`Solve $y=\frac{x}{x^2+2}$: multiplying by $x^2+2$ gives a quadratic equation in $x$.`, R`حل $y=\frac{x}{x^2+2}$: بالضرب في $x^2+2$ تحصل على معادلة من الدرجة الثانية في $x$.`),
     L(R`Il y aura deux racines : garde celle qui est dans $[0;\sqrt2]$. Teste avec $y$ petit ou $y=\frac{\sqrt2}{4}$.`, R`There will be two roots: keep the one in $[0;\sqrt2]$. Test with small $y$ or with $y=\frac{\sqrt2}{4}$.`, R`سيكون هناك جذران: احتفظ بالموجود في $[0;\sqrt2]$. اختبر بـ $y$ صغير أو بـ $y=\frac{\sqrt2}{4}$.`)],
    [[L('l’équation', 'the equation', 'المعادلة'),
      L(R`$y(x^2+2)=x\iff yx^2-x+2y=0$.`, R`$y(x^2+2)=x\iff yx^2-x+2y=0$.`, R`$y(x^2+2)=x\iff yx^2-x+2y=0$.`),
      L(R`Quel est son discriminant ?`, R`What is its discriminant?`, R`ما مميزها؟`),
      L(R`$\Delta=(-1)^2-4\cdot y\cdot2y=1-8y^2$.`, R`$\Delta=(-1)^2-4\cdot y\cdot2y=1-8y^2$.`, R`$\Delta=(-1)^2-4\cdot y\cdot2y=1-8y^2$.`)],
     [L('choisir la racine', 'choose the root', 'اختيار الجذر'),
      L(R`Les racines sont $\frac{1\pm\sqrt{\Delta}}{2y}$. Pour $y$ proche de $0$, l’une est énorme (environ $\frac1y$). Laquelle reste dans $[0;\sqrt2]$ ? Vérifie en $y=\frac{\sqrt2}{4}$ ($\Delta=0$).`, R`The roots are $\frac{1\pm\sqrt{\Delta}}{2y}$. For $y$ near $0$, one is huge (about $\frac1y$). Which one stays in $[0;\sqrt2]$? Check at $y=\frac{\sqrt2}{4}$ ($\Delta=0$).`, R`الجذران هما $\frac{1\pm\sqrt{\Delta}}{2y}$. من أجل $y$ قريب من $0$ يكون أحدهما ضخما (حوالي $\frac1y$). أيهما يبقى في $[0;\sqrt2]$؟ تحقق عند $y=\frac{\sqrt2}{4}$ ($\Delta=0$).`)]],
    [L(R`Garder la racine avec le $+$, qui sort de l’intervalle.`, R`Keeping the root with $+$, which leaves the interval.`, R`الاحتفاظ بالجذر ذي الإشارة $+$ الذي يخرج من المجال.`),
     L(R`Se tromper dans le discriminant ($1+8y^2$).`, R`Getting the discriminant wrong ($1+8y^2$).`, R`الخطأ في المميز ($1+8y^2$).`)],
    L(R`<p>$y=\frac{x}{x^2+2}\iff yx^2-x+2y=0$, de discriminant $\Delta=1-8y^2\ge0$ pour $y\in\left]0;\frac{\sqrt2}{4}\right]$. Les racines sont $\frac{1\pm\sqrt{\Delta}}{2y}$.</p><p>La plus petite est dans $[0;\sqrt2]$ (en $y=\frac{\sqrt2}{4}$ elle vaut $\frac{1}{2y}=\sqrt2$) : $f^{-1}(y)=\dfrac{1-\sqrt{1-8y^2}}{2y}$.</p>`,
      R`<p>$y=\frac{x}{x^2+2}\iff yx^2-x+2y=0$, with discriminant $\Delta=1-8y^2\ge0$ for $y\in\left]0;\frac{\sqrt2}{4}\right]$. The roots are $\frac{1\pm\sqrt{\Delta}}{2y}$.</p><p>The smaller one lies in $[0;\sqrt2]$ (at $y=\frac{\sqrt2}{4}$ it equals $\frac{1}{2y}=\sqrt2$): $f^{-1}(y)=\dfrac{1-\sqrt{1-8y^2}}{2y}$.</p>`,
      R`<p>$y=\frac{x}{x^2+2}\iff yx^2-x+2y=0$، مميزها $\Delta=1-8y^2\ge0$ من أجل $y\in\left]0;\frac{\sqrt2}{4}\right]$. الجذران هما $\frac{1\pm\sqrt{\Delta}}{2y}$.</p><p>الأصغر يوجد في $[0;\sqrt2]$ (عند $y=\frac{\sqrt2}{4}$ يساوي $\frac{1}{2y}=\sqrt2$): $f^{-1}(y)=\dfrac{1-\sqrt{1-8y^2}}{2y}$.</p>`));

  /* ───── k12 · arctan ───── */
  add('k12-u1',
    [L(R`$\arctan$ renvoie toujours un angle de $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$. Or $\frac{3\pi}{4}$ n’est pas dans cet intervalle.`, R`$\arctan$ always returns an angle in $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$. But $\frac{3\pi}{4}$ isn’t in that interval.`, R`$\arctan$ تعطي دائما زاوية من $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$. لكن $\frac{3\pi}{4}$ ليست في هذا المجال.`),
     L(R`Utilise la période $\pi$ de $\tan$ pour trouver un angle de cet intervalle ayant la même tangente.`, R`Use the period $\pi$ of $\tan$ to find an angle in that interval with the same tangent.`, R`استعمل دور $\tan$ الذي يساوي $\pi$ لإيجاد زاوية من هذا المجال لها نفس الظل.`)],
    [[L('la tangente', 'the tangent', 'الظل'),
      L(R`$\tan\frac{3\pi}{4}=\tan\left(\frac{3\pi}{4}-\pi\right)$.`, R`$\tan\frac{3\pi}{4}=\tan\left(\frac{3\pi}{4}-\pi\right)$.`, R`$\tan\frac{3\pi}{4}=\tan\left(\frac{3\pi}{4}-\pi\right)$.`),
      L(R`Que vaut $\tan\frac{3\pi}{4}$ ?`, R`What is $\tan\frac{3\pi}{4}$?`, R`ما قيمة $\tan\frac{3\pi}{4}$؟`),
      L(R`$-1$.`, R`$-1$.`, R`$-1$.`)],
     [L('l’angle', 'the angle', 'الزاوية'),
      L(R`Calcule $\frac{3\pi}{4}-\pi$ et vérifie qu’il est dans $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ : c’est la réponse.`, R`Compute $\frac{3\pi}{4}-\pi$ and check it lies in $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$: that’s the answer.`, R`احسب $\frac{3\pi}{4}-\pi$ وتحقق أنها في $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$: هذا هو الجواب.`)]],
    [L(R`Répondre $\frac{3\pi}{4}$ : $\arctan(\tan x)=x$ seulement si $x\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$.`, R`Answering $\frac{3\pi}{4}$: $\arctan(\tan x)=x$ only if $x\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$.`, R`الإجابة بـ $\frac{3\pi}{4}$: $\arctan(\tan x)=x$ فقط إذا كان $x\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$.`)],
    L(R`<p>$\tan\frac{3\pi}{4}=\tan\left(\frac{3\pi}{4}-\pi\right)=\tan\left(-\frac{\pi}{4}\right)=-1$ (période $\pi$), et $-\frac{\pi}{4}\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$.</p><p>Donc $\arctan\left(\tan\frac{3\pi}{4}\right)=-\frac{\pi}{4}$.</p>`,
      R`<p>$\tan\frac{3\pi}{4}=\tan\left(\frac{3\pi}{4}-\pi\right)=\tan\left(-\frac{\pi}{4}\right)=-1$ (period $\pi$), and $-\frac{\pi}{4}\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$.</p><p>So $\arctan\left(\tan\frac{3\pi}{4}\right)=-\frac{\pi}{4}$.</p>`,
      R`<p>$\tan\frac{3\pi}{4}=\tan\left(\frac{3\pi}{4}-\pi\right)=\tan\left(-\frac{\pi}{4}\right)=-1$ (الدور $\pi$)، و$-\frac{\pi}{4}\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$.</p><p>إذن $\arctan\left(\tan\frac{3\pi}{4}\right)=-\frac{\pi}{4}$.</p>`));

  add('k12-u2',
    [L(R`$\arctan$ est impaire : $\arctan(-a)=-\arctan a$.`, R`$\arctan$ is odd: $\arctan(-a)=-\arctan a$.`, R`$\arctan$ فردية: $\arctan(-a)=-\arctan a$.`),
     L(R`Quel angle de $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ a pour tangente $\sqrt3$ ?`, R`Which angle in $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ has tangent $\sqrt3$?`, R`أي زاوية من $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ ظلها $\sqrt3$؟`)],
    [[L('valeur remarquable', 'special value', 'قيمة خاصة'),
      L(R`$\tan\frac{\pi}{3}=\frac{\sin(\pi/3)}{\cos(\pi/3)}=\frac{\sqrt3/2}{1/2}=\sqrt3$, et $\tan\frac{\pi}{6}=\frac{\sqrt3}{3}$.`, R`$\tan\frac{\pi}{3}=\frac{\sin(\pi/3)}{\cos(\pi/3)}=\frac{\sqrt3/2}{1/2}=\sqrt3$, and $\tan\frac{\pi}{6}=\frac{\sqrt3}{3}$.`, R`$\tan\frac{\pi}{3}=\frac{\sin(\pi/3)}{\cos(\pi/3)}=\frac{\sqrt3/2}{1/2}=\sqrt3$، و$\tan\frac{\pi}{6}=\frac{\sqrt3}{3}$.`),
      L(R`Que vaut $\arctan\sqrt3$ ?`, R`What is $\arctan\sqrt3$?`, R`ما قيمة $\arctan\sqrt3$؟`),
      L(R`$\frac{\pi}{3}$.`, R`$\frac{\pi}{3}$.`, R`$\frac{\pi}{3}$.`)],
     [L('imparité', 'oddness', 'الفردية'),
      L(R`Applique l’imparité. ($\frac{2\pi}{3}$ a aussi pour tangente $-\sqrt3$, mais il est hors de l’intervalle des valeurs.)`, R`Apply oddness. ($\frac{2\pi}{3}$ also has tangent $-\sqrt3$, but it lies outside the range.)`, R`طبّق الفردية. ($\frac{2\pi}{3}$ ظلها أيضا $-\sqrt3$ لكنها خارج مجال القيم.)`)]],
    [L(R`Confondre $\tan\frac{\pi}{3}$ et $\tan\frac{\pi}{6}$.`, R`Confusing $\tan\frac{\pi}{3}$ with $\tan\frac{\pi}{6}$.`, R`الخلط بين $\tan\frac{\pi}{3}$ و$\tan\frac{\pi}{6}$.`)],
    L(R`<p>$\arctan\sqrt3=\frac{\pi}{3}$ car $\tan\frac{\pi}{3}=\sqrt3$ et $\frac{\pi}{3}\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$. Par imparité, $\arctan(-\sqrt3)=-\frac{\pi}{3}$.</p>`,
      R`<p>$\arctan\sqrt3=\frac{\pi}{3}$ since $\tan\frac{\pi}{3}=\sqrt3$ and $\frac{\pi}{3}\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$. By oddness, $\arctan(-\sqrt3)=-\frac{\pi}{3}$.</p>`,
      R`<p>$\arctan\sqrt3=\frac{\pi}{3}$ لأن $\tan\frac{\pi}{3}=\sqrt3$ و$\frac{\pi}{3}\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$. بالفردية، $\arctan(-\sqrt3)=-\frac{\pi}{3}$.</p>`));

  add('k12-a1',
    [L(R`La limite de référence est $\lim\limits_{u\to0}\frac{\arctan u}{u}=1$. Fais apparaître $3x$ au dénominateur.`, R`The reference limit is $\lim\limits_{u\to0}\frac{\arctan u}{u}=1$. Make $3x$ appear in the denominator.`, R`النهاية المرجعية هي $\lim\limits_{u\to0}\frac{\arctan u}{u}=1$. أظهر $3x$ في المقام.`),
     L(R`Multiplier et diviser par le même nombre ne change rien.`, R`Multiplying and dividing by the same number changes nothing.`, R`الضرب والقسمة على نفس العدد لا يغيران شيئا.`)],
    [[L('réécrire', 'rewrite', 'إعادة الكتابة'),
      L(R`$\dfrac{\arctan 3x}{x}=3\cdot\dfrac{\arctan 3x}{3x}$.`, R`$\dfrac{\arctan 3x}{x}=3\cdot\dfrac{\arctan 3x}{3x}$.`, R`$\dfrac{\arctan 3x}{x}=3\cdot\dfrac{\arctan 3x}{3x}$.`),
      L(R`Vers quoi tend $\dfrac{\arctan 3x}{3x}$ ?`, R`What does $\dfrac{\arctan 3x}{3x}$ tend to?`, R`إلى ماذا يؤول $\dfrac{\arctan 3x}{3x}$؟`),
      L(R`Vers $1$, car $u=3x\to0$.`, R`To $1$, since $u=3x\to0$.`, R`إلى $1$ لأن $u=3x\to0$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'),
      L(R`Multiplie par le facteur placé devant.`, R`Multiply by the factor in front.`, R`اضرب في العامل الموجود في المقدمة.`)]],
    [L(R`Oublier le facteur ou l’inverser.`, R`Forgetting the factor, or inverting it.`, R`نسيان العامل أو قلبه.`)],
    L(R`<p>$\dfrac{\arctan 3x}{x}=3\cdot\dfrac{\arctan 3x}{3x}\xrightarrow[x\to0]{}3\times1=3$.</p>`,
      R`<p>$\dfrac{\arctan 3x}{x}=3\cdot\dfrac{\arctan 3x}{3x}\xrightarrow[x\to0]{}3\times1=3$.</p>`,
      R`<p>$\dfrac{\arctan 3x}{x}=3\cdot\dfrac{\arctan 3x}{3x}\xrightarrow[x\to0]{}3\times1=3$.</p>`));

  add('k12-a2',
    [L(R`Composition : calcule d’abord la limite de $\frac{x+1}{1-x}$ en $+\infty$ (rapport des termes dominants).`, R`Composition: first find the limit of $\frac{x+1}{1-x}$ at $+\infty$ (ratio of leading terms).`, R`التركيب: احسب أولا نهاية $\frac{x+1}{1-x}$ في $+\infty$ (خارج الحدين الرئيسيين).`),
     L(R`$\arctan$ est continue sur $\mathbb{R}$ : applique-la à cette limite.`, R`$\arctan$ is continuous on $\mathbb{R}$: apply it to that limit.`, R`$\arctan$ متصلة على $\mathbb{R}$: طبّقها على هذه النهاية.`)],
    [[L('limite intérieure', 'inner limit', 'النهاية الداخلية'),
      L(R`$\dfrac{x+1}{1-x}=\dfrac{1+\frac1x}{\frac1x-1}$.`, R`$\dfrac{x+1}{1-x}=\dfrac{1+\frac1x}{\frac1x-1}$.`, R`$\dfrac{x+1}{1-x}=\dfrac{1+\frac1x}{\frac1x-1}$.`),
      L(R`Vers quoi tend ce quotient ?`, R`What does this quotient tend to?`, R`إلى ماذا يؤول هذا الخارج؟`),
      L(R`$\frac{1+0}{0-1}$, c’est-à-dire $-1$.`, R`$\frac{1+0}{0-1}$, i.e. $-1$.`, R`$\frac{1+0}{0-1}$، أي $-1$.`)],
     [L('composer', 'compose', 'التركيب'),
      L(R`Calcule $\arctan(-1)$ : quel angle de $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ a pour tangente $-1$ ?`, R`Compute $\arctan(-1)$: which angle in $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ has tangent $-1$?`, R`احسب $\arctan(-1)$: أي زاوية من $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ ظلها $-1$؟`)]],
    [L(R`Croire que le quotient tend vers $\pm\infty$ et répondre $\pm\frac{\pi}{2}$.`, R`Believing the quotient tends to $\pm\infty$ and answering $\pm\frac{\pi}{2}$.`, R`الاعتقاد أن الخارج يؤول إلى $\pm\infty$ والإجابة بـ $\pm\frac{\pi}{2}$.`)],
    L(R`<p>$\dfrac{x+1}{1-x}\to-1$ en $+\infty$, et $\arctan$ est continue en $-1$.</p><p>La limite vaut $\arctan(-1)=-\frac{\pi}{4}$.</p>`,
      R`<p>$\dfrac{x+1}{1-x}\to-1$ at $+\infty$, and $\arctan$ is continuous at $-1$.</p><p>The limit is $\arctan(-1)=-\frac{\pi}{4}$.</p>`,
      R`<p>$\dfrac{x+1}{1-x}\to-1$ في $+\infty$، و$\arctan$ متصلة في $-1$.</p><p>النهاية تساوي $\arctan(-1)=-\frac{\pi}{4}$.</p>`));

  add('k12-m1',
    [L(R`$\arctan$ prend ses valeurs dans $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$, alors que $\tan$ prend toutes les valeurs réelles.`, R`$\arctan$ takes its values in $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$, while $\tan$ takes every real value.`, R`$\arctan$ تأخذ قيمها في $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$، بينما $\tan$ تأخذ كل القيم الحقيقية.`),
     L(R`Pour chaque équation « $\arctan x=c$ », compare $c$ à $\pm\frac{\pi}{2}\approx\pm1{,}571$.`, R`For each equation “$\arctan x=c$”, compare $c$ with $\pm\frac{\pi}{2}\approx\pm1.571$.`, R`لكل معادلة «$\arctan x=c$» قارن $c$ بـ $\pm\frac{\pi}{2}\approx\pm1{,}571$.`)],
    [[L(R`l’équation en $\tan$`, R`the $\tan$ equation`, R`معادلة $\tan$`),
      L(R`$\tan x=c$ a toujours des solutions : $x=\arctan c+k\pi$.`, R`$\tan x=c$ always has solutions: $x=\arctan c+k\pi$.`, R`$\tan x=c$ لها دائما حلول: $x=\arctan c+k\pi$.`),
      L(R`$-1{,}5$ est-il dans $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ ?`, R`Is $-1.5$ in $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$?`, R`هل $-1{,}5$ في $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$؟`),
      L(R`Oui : $-1{,}571<-1{,}5$.`, R`Yes: $-1.571<-1.5$.`, R`نعم: $-1{,}571<-1{,}5$.`)],
     [L('trouver l’intrus', 'find the odd one out', 'إيجاد الدخيل'),
      L(R`Compare $\frac{\pi}{4}$ et $\frac{2\pi}{3}$ à $\frac{\pi}{2}$. Laquelle des valeurs est hors de l’intervalle des valeurs d’$\arctan$ ?`, R`Compare $\frac{\pi}{4}$ and $\frac{2\pi}{3}$ with $\frac{\pi}{2}$. Which value is outside the range of $\arctan$?`, R`قارن $\frac{\pi}{4}$ و$\frac{2\pi}{3}$ بـ $\frac{\pi}{2}$. أي قيمة خارج مجال قيم $\arctan$؟`)]],
    [L(R`Confondre les équations en $\arctan$ et en $\tan$.`, R`Confusing the $\arctan$ and $\tan$ equations.`, R`الخلط بين معادلات $\arctan$ و$\tan$.`)],
    L(R`<p>$\arctan$ prend ses valeurs dans $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ et $\frac{2\pi}{3}>\frac{\pi}{2}$ : l’équation $\arctan x=\frac{2\pi}{3}$ n’a aucune solution.</p><p>Les autres en ont : $\arctan x=-1{,}5$ ($-1{,}5>-\frac{\pi}{2}$), $\arctan x=\frac{\pi}{4}$ ($x=1$), et $\tan x=\frac{2\pi}{3}$ ($x=\arctan\frac{2\pi}{3}+k\pi$).</p>`,
      R`<p>$\arctan$ takes its values in $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ and $\frac{2\pi}{3}>\frac{\pi}{2}$: the equation $\arctan x=\frac{2\pi}{3}$ has no solution.</p><p>The others do: $\arctan x=-1.5$ ($-1.5>-\frac{\pi}{2}$), $\arctan x=\frac{\pi}{4}$ ($x=1$), and $\tan x=\frac{2\pi}{3}$ ($x=\arctan\frac{2\pi}{3}+k\pi$).</p>`,
      R`<p>$\arctan$ تأخذ قيمها في $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ و$\frac{2\pi}{3}>\frac{\pi}{2}$: المعادلة $\arctan x=\frac{2\pi}{3}$ ليس لها حل.</p><p>الأخرى لها حلول: $\arctan x=-1{,}5$ ($-1{,}5>-\frac{\pi}{2}$)، $\arctan x=\frac{\pi}{4}$ ($x=1$)، و$\tan x=\frac{2\pi}{3}$ ($x=\arctan\frac{2\pi}{3}+k\pi$).</p>`));

  add('k12-m2',
    [L(R`Forme $\infty\times0$. Pour $x>0$, $\frac{\pi}{2}-\arctan x$ s’exprime avec $\arctan\frac1x$.`, R`Form $\infty\times0$. For $x>0$, $\frac{\pi}{2}-\arctan x$ can be written with $\arctan\frac1x$.`, R`شكل $\infty\times0$. من أجل $x>0$ يمكن كتابة $\frac{\pi}{2}-\arctan x$ بدلالة $\arctan\frac1x$.`),
     L(R`Pose ensuite $u=\frac1x$ : quand $x\to+\infty$, $u\to0^+$.`, R`Then set $u=\frac1x$: as $x\to+\infty$, $u\to0^+$.`, R`ضع بعد ذلك $u=\frac1x$: عندما $x\to+\infty$ يؤول $u$ إلى $0^+$.`)],
    [[L('la relation', 'the identity', 'العلاقة'),
      L(R`Pour $x>0$ : $\arctan x+\arctan\frac1x=\frac{\pi}{2}$, donc $\frac{\pi}{2}-\arctan x=\arctan\frac1x$.`, R`For $x>0$: $\arctan x+\arctan\frac1x=\frac{\pi}{2}$, so $\frac{\pi}{2}-\arctan x=\arctan\frac1x$.`, R`من أجل $x>0$: $\arctan x+\arctan\frac1x=\frac{\pi}{2}$، إذن $\frac{\pi}{2}-\arctan x=\arctan\frac1x$.`),
      L(R`Avec $u=\frac1x$, que devient $x\arctan\frac1x$ ?`, R`With $u=\frac1x$, what does $x\arctan\frac1x$ become?`, R`مع $u=\frac1x$، ماذا تصبح $x\arctan\frac1x$؟`),
      L(R`$\dfrac{\arctan u}{u}$.`, R`$\dfrac{\arctan u}{u}$.`, R`$\dfrac{\arctan u}{u}$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'),
      L(R`Utilise la limite de référence de $\frac{\arctan u}{u}$ quand $u\to0$.`, R`Use the reference limit of $\frac{\arctan u}{u}$ as $u\to0$.`, R`استعمل النهاية المرجعية لـ $\frac{\arctan u}{u}$ عندما $u\to0$.`)]],
    [L(R`Conclure zéro devant « $\infty\times0$ ».`, R`Concluding zero from “$\infty\times0$”.`, R`استنتاج الصفر أمام «$\infty\times0$».`)],
    L(R`<p>Pour $x>0$, $\frac{\pi}{2}-\arctan x=\arctan\frac1x$. Avec $u=\frac1x\to0^+$ :</p><p>$$x\left(\frac{\pi}{2}-\arctan x\right)=x\arctan\frac1x=\frac{\arctan u}{u}\to1.$$</p><p>La limite vaut $1$.</p>`,
      R`<p>For $x>0$, $\frac{\pi}{2}-\arctan x=\arctan\frac1x$. With $u=\frac1x\to0^+$:</p><p>$$x\left(\frac{\pi}{2}-\arctan x\right)=x\arctan\frac1x=\frac{\arctan u}{u}\to1.$$</p><p>The limit is $1$.</p>`,
      R`<p>من أجل $x>0$: $\frac{\pi}{2}-\arctan x=\arctan\frac1x$. مع $u=\frac1x\to0^+$:</p><p>$$x\left(\frac{\pi}{2}-\arctan x\right)=x\arctan\frac1x=\frac{\arctan u}{u}\to1.$$</p><p>النهاية تساوي $1$.</p>`));
})(window.SUITES);
