/* Les suites · tutor help, concepts c9–c11 (squeeze and comparison, monotone convergence, adjacent sequences). */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  S.tutor = S.tutor || {};
  const add = (id, hints, steps, mistakes, solution) => {
    S.tutor[id] = { hints, guidedSteps: steps.map(([goal, text, q, a]) => ({ goal, text, check: q ? { q, a } : undefined })), commonMistakes: mistakes, completeSolution: solution };
  };

  /* ───── c9 · squeeze theorem, limits and inequalities ───── */
  add('c9-a1',
    [L(R`$\sin n$ n’a pas de limite, donc les règles d’opérations ne s’appliquent pas. Mais $\sin n$ est borné : encadre-le.`, R`$\sin n$ has no limit, so the operation rules don’t apply. But $\sin n$ is bounded: squeeze it.`, R`$\sin n$ ليست لها نهاية، فقواعد العمليات لا تطبق. لكن $\sin n$ محدودة: أطّرها.`),
     L(R`Pars de $-1\le\sin n\le1$, ajoute $n$, puis divise par $n>0$.`, R`Start from $-1\le\sin n\le1$, add $n$, then divide by $n>0$.`, R`انطلق من $-1\le\sin n\le1$، أضف $n$ ثم اقسم على $n>0$.`)],
    [[L('encadrer', 'squeeze', 'التأطير'),
      L(R`$n-1\le n+\sin n\le n+1$, donc $\dfrac{n-1}{n}\le\dfrac{n+\sin n}{n}\le\dfrac{n+1}{n}$.`, R`$n-1\le n+\sin n\le n+1$, so $\dfrac{n-1}{n}\le\dfrac{n+\sin n}{n}\le\dfrac{n+1}{n}$.`, R`$n-1\le n+\sin n\le n+1$، إذن $\dfrac{n-1}{n}\le\dfrac{n+\sin n}{n}\le\dfrac{n+1}{n}$.`),
      L(R`Pourquoi a-t-on le droit de diviser sans changer le sens ?`, R`Why can we divide without reversing the inequalities?`, R`لماذا يحق لنا القسمة دون تغيير الاتجاه؟`),
      L(R`Parce que $n>0$.`, R`Because $n>0$.`, R`لأن $n>0$.`)],
     [L('limites des bornes', 'limits of the bounds', 'نهايتا الحدين'),
      L(R`$\dfrac{n-1}{n}=1-\dfrac1n$ et $\dfrac{n+1}{n}=1+\dfrac1n$. Calcule leurs limites et applique le théorème des gendarmes.`, R`$\dfrac{n-1}{n}=1-\dfrac1n$ and $\dfrac{n+1}{n}=1+\dfrac1n$. Find their limits and apply the squeeze theorem.`, R`$\dfrac{n-1}{n}=1-\dfrac1n$ و$\dfrac{n+1}{n}=1+\dfrac1n$. احسب نهايتيهما وطبّق مبرهنة الدرك.`)]],
    [L(R`Conclure « pas de limite » parce que $\sin n$ n’en a pas.`, R`Concluding “no limit” because $\sin n$ has none.`, R`استنتاج «لا نهاية» لأن $\sin n$ ليست لها نهاية.`),
     L(R`Remplacer $\sin n$ par $1$ : on obtient un majorant, pas la limite.`, R`Replacing $\sin n$ by $1$: that gives an upper bound, not the limit.`, R`تعويض $\sin n$ بـ $1$: نحصل على حد أعلى وليس على النهاية.`)],
    L(R`<p>$-1\le\sin n\le1$ et $n>0$ donnent $1-\dfrac1n\le\dfrac{n+\sin n}{n}\le1+\dfrac1n$.</p><p>Les deux bornes tendent vers $1$ : par le théorème des gendarmes, la limite vaut $1$.</p>`,
      R`<p>$-1\le\sin n\le1$ and $n>0$ give $1-\dfrac1n\le\dfrac{n+\sin n}{n}\le1+\dfrac1n$.</p><p>Both bounds tend to $1$: by the squeeze theorem, the limit is $1$.</p>`,
      R`<p>$-1\le\sin n\le1$ و$n>0$ تعطيان $1-\dfrac1n\le\dfrac{n+\sin n}{n}\le1+\dfrac1n$.</p><p>الحدان يؤولان إلى $1$: حسب مبرهنة الدرك النهاية تساوي $1$.</p>`));

  add('c9-a2',
    [L(R`Le terme $\cos n$ oscille mais reste entre $-1$ et $1$ : encadre le numérateur.`, R`The term $\cos n$ oscillates but stays between $-1$ and $1$: bound the numerator.`, R`الحد $\cos n$ يتذبذب لكنه يبقى بين $-1$ و$1$: أطّر البسط.`),
     L(R`Les deux bornes obtenues sont des fractions rationnelles : compare leurs termes dominants.`, R`Both bounds are rational fractions: compare their leading terms.`, R`الحدان المحصل عليهما كسران جذريان: قارن حديهما الرئيسيين.`)],
    [[L('encadrer', 'squeeze', 'التأطير'),
      L(R`$2n-1\le2n+\cos n\le2n+1$ et $n+1>0$ : $\dfrac{2n-1}{n+1}\le u_n\le\dfrac{2n+1}{n+1}$.`, R`$2n-1\le2n+\cos n\le2n+1$ and $n+1>0$: $\dfrac{2n-1}{n+1}\le u_n\le\dfrac{2n+1}{n+1}$.`, R`$2n-1\le2n+\cos n\le2n+1$ و$n+1>0$: $\dfrac{2n-1}{n+1}\le u_n\le\dfrac{2n+1}{n+1}$.`),
      L(R`Écris $\dfrac{2n+1}{n+1}$ en factorisant par $n$.`, R`Write $\dfrac{2n+1}{n+1}$ by factoring out $n$.`, R`اكتب $\dfrac{2n+1}{n+1}$ بالتعميل بـ $n$.`),
      L(R`$\dfrac{2+\frac1n}{1+\frac1n}$.`, R`$\dfrac{2+\frac1n}{1+\frac1n}$.`, R`$\dfrac{2+\frac1n}{1+\frac1n}$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'),
      L(R`Fais de même pour la borne inférieure, compare les deux limites, puis conclus avec les gendarmes.`, R`Do the same for the lower bound, compare both limits, then conclude by squeezing.`, R`افعل نفس الشيء مع الحد الأدنى، قارن النهايتين ثم استنتج بالدرك.`)]],
    [L(R`Croire que remplacer $\cos n$ par $1$ change la limite : le terme borné ne pèse rien face à $n$.`, R`Believing that replacing $\cos n$ by $1$ changes the limit: the bounded term is negligible next to $n$.`, R`الاعتقاد أن تعويض $\cos n$ بـ $1$ يغير النهاية: الحد المحدود لا وزن له أمام $n$.`)],
    L(R`<p>$-1\le\cos n\le1$ donne $\dfrac{2n-1}{n+1}\le u_n\le\dfrac{2n+1}{n+1}$.</p><p>$\dfrac{2n\pm1}{n+1}=\dfrac{2\pm\frac1n}{1+\frac1n}\to2$ : par les gendarmes, la limite vaut $2$.</p>`,
      R`<p>$-1\le\cos n\le1$ gives $\dfrac{2n-1}{n+1}\le u_n\le\dfrac{2n+1}{n+1}$.</p><p>$\dfrac{2n\pm1}{n+1}=\dfrac{2\pm\frac1n}{1+\frac1n}\to2$: by squeezing, the limit is $2$.</p>`,
      R`<p>$-1\le\cos n\le1$ يعطي $\dfrac{2n-1}{n+1}\le u_n\le\dfrac{2n+1}{n+1}$.</p><p>$\dfrac{2n\pm1}{n+1}=\dfrac{2\pm\frac1n}{1+\frac1n}\to2$: بالدرك النهاية تساوي $2$.</p>`));

  add('c9-m1',
    [L(R`Chaque terme tend vers $0$, mais il y en a $n$ : on ne peut pas sommer les limites. Encadre chaque terme par le plus petit et le plus grand.`, R`Each term tends to $0$, but there are $n$ of them: limits can’t be summed. Bound every term by the smallest and the largest.`, R`كل حد يؤول إلى $0$ لكن عددها $n$: لا يمكن جمع النهايات. أطّر كل حد بأصغرها وأكبرها.`),
     L(R`Pour $1\le k\le n$, le dénominateur $n^2+k$ est compris entre $n^2+1$ et $n^2+n$.`, R`For $1\le k\le n$, the denominator $n^2+k$ lies between $n^2+1$ and $n^2+n$.`, R`من أجل $1\le k\le n$، المقام $n^2+k$ محصور بين $n^2+1$ و$n^2+n$.`)],
    [[L('encadrer un terme', 'bound one term', 'تأطير حد واحد'),
      L(R`$\dfrac{n}{n^2+n}\le\dfrac{n}{n^2+k}\le\dfrac{n}{n^2+1}$ (un plus grand dénominateur donne une plus petite fraction).`, R`$\dfrac{n}{n^2+n}\le\dfrac{n}{n^2+k}\le\dfrac{n}{n^2+1}$ (a larger denominator gives a smaller fraction).`, R`$\dfrac{n}{n^2+n}\le\dfrac{n}{n^2+k}\le\dfrac{n}{n^2+1}$ (مقام أكبر يعطي كسرا أصغر).`),
      L(R`Combien de termes contient $T_n$ ?`, R`How many terms does $T_n$ have?`, R`كم حدا يحتوي $T_n$؟`),
      L(R`$n$ termes, un pour chaque $k\in\{1,\dots,n\}$.`, R`$n$ terms, one for each $k\in\{1,\dots,n\}$.`, R`$n$ حدا، واحد لكل $k\in\{1,\dots,n\}$.`)],
     [L('sommer et conclure', 'sum and conclude', 'الجمع والاستنتاج'),
      L(R`En sommant : $\dfrac{n^2}{n^2+n}\le T_n\le\dfrac{n^2}{n^2+1}$. Calcule la limite de chaque borne en factorisant par $n^2$.`, R`Summing: $\dfrac{n^2}{n^2+n}\le T_n\le\dfrac{n^2}{n^2+1}$. Find each bound’s limit by factoring out $n^2$.`, R`بالجمع: $\dfrac{n^2}{n^2+n}\le T_n\le\dfrac{n^2}{n^2+1}$. احسب نهاية كل حد بالتعميل بـ $n^2$.`)]],
    [L(R`Dire « chaque terme tend vers $0$, donc la somme aussi » alors que le nombre de termes grandit.`, R`Saying “each term tends to $0$, so does the sum” although the number of terms grows.`, R`قول «كل حد يؤول إلى $0$ إذن المجموع أيضا» رغم أن عدد الحدود يكبر.`)],
    L(R`<p>Pour $1\le k\le n$ : $\dfrac{n}{n^2+n}\le\dfrac{n}{n^2+k}\le\dfrac{n}{n^2+1}$. En sommant les $n$ termes :</p><p>$$\frac{n^2}{n^2+n}\le T_n\le\frac{n^2}{n^2+1}.$$</p><p>$\dfrac{n^2}{n^2+n}=\dfrac{1}{1+\frac1n}\to1$ et $\dfrac{n^2}{n^2+1}=\dfrac{1}{1+\frac{1}{n^2}}\to1$ : par les gendarmes, $\lim T_n=1$.</p>`,
      R`<p>For $1\le k\le n$: $\dfrac{n}{n^2+n}\le\dfrac{n}{n^2+k}\le\dfrac{n}{n^2+1}$. Summing the $n$ terms:</p><p>$$\frac{n^2}{n^2+n}\le T_n\le\frac{n^2}{n^2+1}.$$</p><p>$\dfrac{n^2}{n^2+n}=\dfrac{1}{1+\frac1n}\to1$ and $\dfrac{n^2}{n^2+1}=\dfrac{1}{1+\frac{1}{n^2}}\to1$: by squeezing, $\lim T_n=1$.</p>`,
      R`<p>من أجل $1\le k\le n$: $\dfrac{n}{n^2+n}\le\dfrac{n}{n^2+k}\le\dfrac{n}{n^2+1}$. بجمع الحدود الـ $n$:</p><p>$$\frac{n^2}{n^2+n}\le T_n\le\frac{n^2}{n^2+1}.$$</p><p>$\dfrac{n^2}{n^2+n}=\dfrac{1}{1+\frac1n}\to1$ و$\dfrac{n^2}{n^2+1}=\dfrac{1}{1+\frac{1}{n^2}}\to1$: بالدرك $\lim T_n=1$.</p>`));

  add('c9-m2',
    [L(R`Le passage à la limite conserve les inégalités larges, mais pas forcément les strictes.`, R`Taking limits preserves non-strict inequalities, but not necessarily strict ones.`, R`المرور إلى النهاية يحفظ المتفاوتات الواسعة وليس بالضرورة القطعية.`),
     L(R`Cherche un exemple de suite avec $u_n<2$ pour tout $n$ et de limite exactement $2$.`, R`Look for a sequence with $u_n<2$ for every $n$ and limit exactly $2$.`, R`ابحث عن متتالية تحقق $u_n<2$ لكل $n$ ونهايتها $2$ بالضبط.`)],
    [[L('contre-exemple', 'counterexample', 'مثال مضاد'),
      L(R`$u_n=2-\frac1n$ vérifie $u_n<2$ et tend vers $2$ : l’inégalité stricte peut devenir une égalité à la limite.`, R`$u_n=2-\frac1n$ satisfies $u_n<2$ and tends to $2$: the strict inequality can become an equality in the limit.`, R`$u_n=2-\frac1n$ تحقق $u_n<2$ وتؤول إلى $2$: المتفاوتة القطعية قد تصبح مساواة في النهاية.`),
      L(R`La limite vaut-elle forcément $2$ ?`, R`Must the limit be $2$?`, R`هل النهاية تساوي $2$ بالضرورة؟`),
      L(R`Non : la suite nulle vérifie $u_n<2$ et tend vers $0$.`, R`No: the zero sequence satisfies $u_n<2$ and tends to $0$.`, R`لا: المتتالية المنعدمة تحقق $u_n<2$ وتؤول إلى $0$.`)],
     [L('ce qui est sûr', 'what is certain', 'ما هو مؤكد'),
      L(R`$u_n<2$ entraîne l’inégalité large correspondante, qui, elle, passe à la limite. Écris la conclusion.`, R`$u_n<2$ implies the corresponding non-strict inequality, which does pass to the limit. Write the conclusion.`, R`$u_n<2$ تستلزم المتفاوتة الواسعة الموافقة، وهذه تمر إلى النهاية. اكتب الخلاصة.`)]],
    [L(R`Garder l’inégalité stricte à la limite.`, R`Keeping the strict inequality in the limit.`, R`الإبقاء على المتفاوتة القطعية في النهاية.`)],
    L(R`<p>$u_n<2$ implique $u_n\le2$ pour tout $n$, et le passage à la limite conserve les inégalités larges : $\ell\le 2$.</p><p>On ne peut pas dire mieux : $2-\frac1n\to2$ (égalité possible) et $0\to0$ (inégalité stricte possible).</p>`,
      R`<p>$u_n<2$ implies $u_n\le2$ for every $n$, and taking limits preserves non-strict inequalities: $\ell\le 2$.</p><p>Nothing sharper holds: $2-\frac1n\to2$ (equality possible) and $0\to0$ (strict inequality possible).</p>`,
      R`<p>$u_n<2$ تستلزم $u_n\le2$ لكل $n$، والمرور إلى النهاية يحفظ المتفاوتات الواسعة: $\ell\le 2$.</p><p>لا يمكن قول أكثر: $2-\frac1n\to2$ (المساواة ممكنة) و$0\to0$ (المتفاوتة القطعية ممكنة).</p>`));

  /* ───── c10 · monotone convergence theorem ───── */
  add('c10-a1',
    [L(R`On veut un majorant qui ne dépend pas de $n$ (pour appliquer le théorème de convergence monotone). Utilise l’inégalité donnée pour $k\ge2$, et garde le premier terme à part.`, R`We want an upper bound independent of $n$ (to apply the monotone convergence theorem). Use the given inequality for $k\ge2$, keeping the first term apart.`, R`نريد مكبورا لا يتعلق بـ $n$ (لتطبيق مبرهنة التقارب الرتيب). استعمل المتفاوتة المعطاة من أجل $k\ge2$ مع إبقاء الحد الأول جانبا.`),
     L(R`La somme $\displaystyle\sum_{k=2}^{n}\left(\frac{1}{k-1}-\frac1k\right)$ est télescopique : écris ses premiers termes, presque tout se simplifie.`, R`The sum $\displaystyle\sum_{k=2}^{n}\left(\frac{1}{k-1}-\frac1k\right)$ telescopes: write its first terms, almost everything cancels.`, R`المجموع $\displaystyle\sum_{k=2}^{n}\left(\frac{1}{k-1}-\frac1k\right)$ تلسكوبي: اكتب حدوده الأولى، كل شيء تقريبا يُختزل.`)],
    [[L('séparer le premier terme', 'separate the first term', 'فصل الحد الأول'),
      L(R`$u_n=1+\displaystyle\sum_{k=2}^{n}\frac{1}{k^2}\le1+\sum_{k=2}^{n}\left(\frac{1}{k-1}-\frac1k\right)$.`, R`$u_n=1+\displaystyle\sum_{k=2}^{n}\frac{1}{k^2}\le1+\sum_{k=2}^{n}\left(\frac{1}{k-1}-\frac1k\right)$.`, R`$u_n=1+\displaystyle\sum_{k=2}^{n}\frac{1}{k^2}\le1+\sum_{k=2}^{n}\left(\frac{1}{k-1}-\frac1k\right)$.`),
      L(R`Que vaut $\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\dots+\left(\frac{1}{n-1}-\frac1n\right)$ ?`, R`What is $\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\dots+\left(\frac{1}{n-1}-\frac1n\right)$?`, R`ما قيمة $\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\dots+\left(\frac{1}{n-1}-\frac1n\right)$؟`),
      L(R`$1-\frac1n$ : seuls le premier et le dernier terme restent.`, R`$1-\frac1n$: only the first and last terms remain.`, R`$1-\frac1n$: يبقى الحد الأول والأخير فقط.`)],
     [L('assembler', 'put it together', 'التجميع'),
      L(R`Ajoute le premier terme mis à part. Vérifie ta borne avec $u_2=\frac54$ et $u_3=\frac{49}{36}$.`, R`Add back the first term. Check your bound with $u_2=\frac54$ and $u_3=\frac{49}{36}$.`, R`أضف الحد الأول الذي وضعته جانبا. تحقق من حدك بـ $u_2=\frac54$ و$u_3=\frac{49}{36}$.`)]],
    [L(R`Oublier le terme $k=1$ (qui vaut $1$) laissé hors de la somme télescopique.`, R`Forgetting the $k=1$ term (equal to $1$) left out of the telescoping sum.`, R`نسيان الحد $k=1$ (الذي يساوي $1$) المتروك خارج المجموع التلسكوبي.`),
     L(R`Proposer un majorant qui dépend de $n$, comme $n$.`, R`Proposing an upper bound that depends on $n$, like $n$.`, R`اقتراح مكبور يتعلق بـ $n$ مثل $n$.`)],
    L(R`<p>Pour $k\ge2$, $\dfrac{1}{k^2}\le\dfrac{1}{k(k-1)}=\dfrac{1}{k-1}-\dfrac1k$. Donc</p><p>$$u_n\le1+\sum_{k=2}^{n}\left(\frac{1}{k-1}-\frac1k\right)=1+1-\frac1n,$$</p><p>c’est-à-dire $u_n\le 2-\dfrac{1}{n}<2$. Contrôle : $u_2=\frac54\le\frac32$, $u_3=\frac{49}{36}\le\frac53$. Croissante et majorée par $2$, $(u_n)$ converge.</p>`,
      R`<p>For $k\ge2$, $\dfrac{1}{k^2}\le\dfrac{1}{k(k-1)}=\dfrac{1}{k-1}-\dfrac1k$. Hence</p><p>$$u_n\le1+\sum_{k=2}^{n}\left(\frac{1}{k-1}-\frac1k\right)=1+1-\frac1n,$$</p><p>that is $u_n\le 2-\dfrac{1}{n}<2$. Check: $u_2=\frac54\le\frac32$, $u_3=\frac{49}{36}\le\frac53$. Increasing and bounded above by $2$, $(u_n)$ converges.</p>`,
      R`<p>من أجل $k\ge2$: $\dfrac{1}{k^2}\le\dfrac{1}{k(k-1)}=\dfrac{1}{k-1}-\dfrac1k$. إذن</p><p>$$u_n\le1+\sum_{k=2}^{n}\left(\frac{1}{k-1}-\frac1k\right)=1+1-\frac1n,$$</p><p>أي $u_n\le 2-\dfrac{1}{n}<2$. تحقق: $u_2=\frac54\le\frac32$، $u_3=\frac{49}{36}\le\frac53$. تزايدية ومكبورة بـ $2$، إذن $(u_n)$ متقاربة.</p>`));

  add('c10-m1',
    [L(R`Fixe un rang $p$. Pour $n\ge p$, la croissance compare $u_n$ et $u_p$. Fais ensuite tendre $n$ vers $+\infty$.`, R`Fix a rank $p$. For $n\ge p$, monotonicity compares $u_n$ and $u_p$. Then let $n$ tend to $+\infty$.`, R`ثبّت رتبة $p$. من أجل $n\ge p$ التزايد يقارن $u_n$ و$u_p$. ثم اجعل $n$ يؤول إلى $+\infty$.`),
     L(R`Pense au cas d’une suite constante : est-elle croissante ? que vaut sa limite ?`, R`Think of a constant sequence: is it increasing? what is its limit?`, R`فكّر في المتتالية الثابتة: هل هي تزايدية؟ ما نهايتها؟`)],
    [[L('comparer à un rang fixé', 'compare with a fixed rank', 'المقارنة برتبة مثبتة'),
      L(R`Pour $n\ge p$ : $u_n\ge u_p$. Cette inégalité large passe à la limite quand $n\to+\infty$.`, R`For $n\ge p$: $u_n\ge u_p$. This non-strict inequality passes to the limit as $n\to+\infty$.`, R`من أجل $n\ge p$: $u_n\ge u_p$. هذه المتفاوتة الواسعة تمر إلى النهاية عندما $n\to+\infty$.`),
      L(R`Qu’obtient-on à la limite ?`, R`What do we get in the limit?`, R`ماذا نحصل عليه في النهاية؟`),
      L(R`$\ell\ge u_p$, et ce pour tout rang $p$.`, R`$\ell\ge u_p$, for every rank $p$.`, R`$\ell\ge u_p$، وذلك لكل رتبة $p$.`)],
     [L('stricte ou large ?', 'strict or not?', 'قطعية أم واسعة؟'),
      L(R`Une suite constante est croissante et égale à sa limite. Qu’en déduis-tu sur le type d’inégalité ? Et un majorant $M$ est-il forcément égal à $\ell$ ?`, R`A constant sequence is increasing and equal to its limit. What does that tell you about the type of inequality? And must an upper bound $M$ equal $\ell$?`, R`المتتالية الثابتة تزايدية وتساوي نهايتها. ماذا تستنتج عن نوع المتفاوتة؟ وهل كل مكبور $M$ يساوي $\ell$ بالضرورة؟`)]],
    [L(R`Écrire une inégalité stricte : une suite constante l’infirme.`, R`Writing a strict inequality: a constant sequence disproves it.`, R`كتابة متفاوتة قطعية: المتتالية الثابتة تنفيها.`),
     L(R`Confondre la limite et un majorant trouvé : on a seulement $\ell\le M$.`, R`Confusing the limit with an upper bound found: only $\ell\le M$ holds.`, R`الخلط بين النهاية ومكبور تم إيجاده: لدينا فقط $\ell\le M$.`)],
    L(R`<p>Fixons $p$. Pour $n\ge p$, $u_n\ge u_p$ ; le passage à la limite donne $\ell\ge u_p$. Ainsi $u_n\le\ell$ pour tout $n$.</p><p>L’égalité est possible (suite constante), donc l’inégalité stricte n’est pas toujours vraie ; et un majorant $M$ vérifie seulement $\ell\le M$.</p>`,
      R`<p>Fix $p$. For $n\ge p$, $u_n\ge u_p$; taking the limit gives $\ell\ge u_p$. So $u_n\le\ell$ for every $n$.</p><p>Equality is possible (constant sequence), so the strict inequality isn’t always true; and an upper bound $M$ only satisfies $\ell\le M$.</p>`,
      R`<p>نثبت $p$. من أجل $n\ge p$: $u_n\ge u_p$؛ المرور إلى النهاية يعطي $\ell\ge u_p$. إذن $u_n\le\ell$ لكل $n$.</p><p>المساواة ممكنة (متتالية ثابتة)، فالمتفاوتة القطعية ليست صحيحة دائما؛ وكل مكبور $M$ يحقق فقط $\ell\le M$.</p>`));

  add('c10-m2',
    [L(R`D’abord la convergence : la suite est décroissante et minorée. Quel théorème s’applique ?`, R`First convergence: the sequence is decreasing and bounded below. Which theorem applies?`, R`أولا التقارب: المتتالية تناقصية ومصغورة. أي مبرهنة تطبق؟`),
     L(R`Ensuite la valeur : passe à la limite dans $u_{n+1}=\frac12\left(u_n+\frac{4}{u_n}\right)$ (la fonction est continue en $\ell>0$), puis utilise $u_n\ge2$ pour choisir la bonne solution.`, R`Then the value: take the limit in $u_{n+1}=\frac12\left(u_n+\frac{4}{u_n}\right)$ (the function is continuous at $\ell>0$), then use $u_n\ge2$ to pick the right solution.`, R`ثم القيمة: مرّر إلى النهاية في $u_{n+1}=\frac12\left(u_n+\frac{4}{u_n}\right)$ (الدالة متصلة في $\ell>0$)، ثم استعمل $u_n\ge2$ لاختيار الحل المناسب.`)],
    [[L('convergence', 'convergence', 'التقارب'),
      L(R`Décroissante et minorée (car $u_n\ge2$) : $(u_n)$ converge vers un réel $\ell$, et $\ell\ge2$ (inégalité large conservée).`, R`Decreasing and bounded below (as $u_n\ge2$): $(u_n)$ converges to a real $\ell$, and $\ell\ge2$ (non-strict inequality preserved).`, R`تناقصية ومصغورة (لأن $u_n\ge2$): $(u_n)$ تتقارب نحو عدد حقيقي $\ell$، و$\ell\ge2$ (المتفاوتة الواسعة محفوظة).`),
      L(R`Pourquoi $3$ n’est-il pas la limite ?`, R`Why isn’t $3$ the limit?`, R`لماذا ليست $3$ هي النهاية؟`),
      L(R`$3=u_0$ et la suite décroît : $u_1=\frac{13}{6}<3$.`, R`$3=u_0$ and the sequence decreases: $u_1=\frac{13}{6}<3$.`, R`$3=u_0$ والمتتالية تتناقص: $u_1=\frac{13}{6}<3$.`)],
     [L('équation du point fixe', 'fixed-point equation', 'معادلة النقطة الصامدة'),
      L(R`$\ell=\frac12\left(\ell+\frac4\ell\right)\iff2\ell=\ell+\frac4\ell\iff\ell^2=4$. Deux solutions : laquelle est compatible avec $\ell\ge2$ ?`, R`$\ell=\frac12\left(\ell+\frac4\ell\right)\iff2\ell=\ell+\frac4\ell\iff\ell^2=4$. Two solutions: which one is compatible with $\ell\ge2$?`, R`$\ell=\frac12\left(\ell+\frac4\ell\right)\iff2\ell=\ell+\frac4\ell\iff\ell^2=4$. حلان: أيهما يتوافق مع $\ell\ge2$؟`)]],
    [L(R`Garder $-2$, qui vérifie $\ell^2=4$ mais contredit $\ell\ge2$.`, R`Keeping $-2$, which satisfies $\ell^2=4$ but contradicts $\ell\ge2$.`, R`الاحتفاظ بـ $-2$ الذي يحقق $\ell^2=4$ لكنه يناقض $\ell\ge2$.`)],
    L(R`<p>Décroissante et minorée par $2$ : $(u_n)$ converge vers $\ell\ge2$.</p><p>$x\mapsto\frac12\left(x+\frac4x\right)$ est continue en $\ell>0$, donc $\ell=\frac12\left(\ell+\frac4\ell\right)$, soit $\ell^2=4$.</p><p>Comme $\ell\ge2$, $\ell=2$.</p>`,
      R`<p>Decreasing and bounded below by $2$: $(u_n)$ converges to $\ell\ge2$.</p><p>$x\mapsto\frac12\left(x+\frac4x\right)$ is continuous at $\ell>0$, so $\ell=\frac12\left(\ell+\frac4\ell\right)$, i.e. $\ell^2=4$.</p><p>Since $\ell\ge2$, $\ell=2$.</p>`,
      R`<p>تناقصية ومصغورة بـ $2$: $(u_n)$ تتقارب نحو $\ell\ge2$.</p><p>الدالة $x\mapsto\frac12\left(x+\frac4x\right)$ متصلة في $\ell>0$، إذن $\ell=\frac12\left(\ell+\frac4\ell\right)$، أي $\ell^2=4$.</p><p>وبما أن $\ell\ge2$ فإن $\ell=2$.</p>`));

  /* ───── c11 · adjacent sequences ───── */
  add('c11-u2',
    [L(R`Deux suites sont adjacentes si : l’une croît, l’autre décroît, et leur écart tend vers $0$. Vérifie chaque condition séparément.`, R`Two sequences are adjacent if one increases, the other decreases, and their difference tends to $0$. Check each condition separately.`, R`متتاليتان متجاورتان إذا كانت إحداهما تزايدية والأخرى تناقصية وفرقهما يؤول إلى $0$. تحقق من كل شرط على حدة.`),
     L(R`Le signe des termes ne fait pas partie de la définition, et les suites n’ont pas besoin de se rejoindre.`, R`The sign of the terms is not part of the definition, and the sequences don’t need to meet.`, R`إشارة الحدود ليست من التعريف، والمتتاليتان لا تحتاجان إلى الالتقاء.`)],
    [[L('monotonie', 'monotonicity', 'الرتابة'),
      L(R`$\frac1n$ décroît, donc $v_n$ décroît et $u_n=-\frac1n$ croît.`, R`$\frac1n$ decreases, so $v_n$ decreases and $u_n=-\frac1n$ increases.`, R`$\frac1n$ تتناقص، إذن $v_n$ تناقصية و$u_n=-\frac1n$ تزايدية.`),
      L(R`Que vaut $v_n-u_n$, et vers quoi tend-il ?`, R`What is $v_n-u_n$, and what does it tend to?`, R`ما قيمة $v_n-u_n$ وإلى ماذا يؤول؟`),
      L(R`$v_n-u_n=\frac2n\to0$.`, R`$v_n-u_n=\frac2n\to0$.`, R`$v_n-u_n=\frac2n\to0$.`)],
     [L('la limite commune', 'the common limit', 'النهاية المشتركة'),
      L(R`La limite commune est entre $u_n$ et $v_n$ pour tout $n$, donc dans $\left[-\frac1n,\frac1n\right]$. Quel est le seul réel dans tous ces intervalles ?`, R`The common limit lies between $u_n$ and $v_n$ for every $n$, so in $\left[-\frac1n,\frac1n\right]$. What is the only real in all these intervals?`, R`النهاية المشتركة محصورة بين $u_n$ و$v_n$ لكل $n$، أي في $\left[-\frac1n,\frac1n\right]$. ما العدد الحقيقي الوحيد في كل هذه المجالات؟`)]],
    [L(R`Refuser parce que les suites ne sont jamais égales, ou parce que l’une est négative.`, R`Saying no because the sequences are never equal, or because one is negative.`, R`الرفض لأن المتتاليتين لا تتساويان أبدا أو لأن إحداهما سالبة.`)],
    L(R`<p>$(u_n)$ croît, $(v_n)$ décroît, et $v_n-u_n=\frac2n\to0$ : elles sont adjacentes.</p><p>Leur limite commune vérifie $-\frac1n\le\ell\le\frac1n$ pour tout $n$, donc $\ell=0$. Oui, de limite commune $0$.</p>`,
      R`<p>$(u_n)$ increases, $(v_n)$ decreases, and $v_n-u_n=\frac2n\to0$: they are adjacent.</p><p>Their common limit satisfies $-\frac1n\le\ell\le\frac1n$ for every $n$, so $\ell=0$. Yes, with common limit $0$.</p>`,
      R`<p>$(u_n)$ تزايدية و$(v_n)$ تناقصية و$v_n-u_n=\frac2n\to0$: إنهما متجاورتان.</p><p>نهايتهما المشتركة تحقق $-\frac1n\le\ell\le\frac1n$ لكل $n$، إذن $\ell=0$. نعم، بنهاية مشتركة $0$.</p>`));

  add('c11-a1',
    [L(R`Pour deux suites adjacentes, la limite est toujours entre elles : $u_n\le\ell\le v_n$ pour tout $n$. Il suffit de calculer $u_3$ et $v_3$.`, R`For two adjacent sequences, the limit always lies between them: $u_n\le\ell\le v_n$ for every $n$. Just compute $u_3$ and $v_3$.`, R`في المتتاليتين المتجاورتين النهاية دائما بينهما: $u_n\le\ell\le v_n$ لكل $n$. يكفي حساب $u_3$ و$v_3$.`),
     L(R`Utilise le dénominateur commun $36$.`, R`Use the common denominator $36$.`, R`استعمل المقام المشترك $36$.`)],
    [[L('calculer $u_3$', 'compute $u_3$', 'حساب $u_3$'),
      L(R`$u_3=1+\frac14+\frac19=\frac{36+9+4}{36}$.`, R`$u_3=1+\frac14+\frac19=\frac{36+9+4}{36}$.`, R`$u_3=1+\frac14+\frac19=\frac{36+9+4}{36}$.`),
      L(R`Que vaut $\frac13$ en trente-sixièmes ?`, R`What is $\frac13$ in thirty-sixths?`, R`كم يساوي $\frac13$ بالأجزاء من 36؟`),
      L(R`$\frac{12}{36}$.`, R`$\frac{12}{36}$.`, R`$\frac{12}{36}$.`)],
     [L('placer la limite', 'place the limit', 'تحديد موضع النهاية'),
      L(R`$v_3=u_3+\frac13$. La croissante $(u_n)$ reste sous $\ell$, la décroissante $(v_n)$ au-dessus. Écris l’encadrement.`, R`$v_3=u_3+\frac13$. The increasing $(u_n)$ stays below $\ell$, the decreasing $(v_n)$ above. Write the bounds.`, R`$v_3=u_3+\frac13$. التزايدية $(u_n)$ تبقى تحت $\ell$ والتناقصية $(v_n)$ فوقها. اكتب التأطير.`)]],
    [L(R`Placer $\ell$ du mauvais côté de $u_3$ ou de $v_3$.`, R`Putting $\ell$ on the wrong side of $u_3$ or $v_3$.`, R`وضع $\ell$ في الجهة الخطأ من $u_3$ أو $v_3$.`),
     L(R`Prendre la moyenne $\frac{u_3+v_3}{2}$ pour la limite.`, R`Taking the average $\frac{u_3+v_3}{2}$ as the limit.`, R`أخذ المعدل $\frac{u_3+v_3}{2}$ نهايةً.`)],
    L(R`<p>$u_3=1+\frac14+\frac19=\frac{49}{36}$ et $v_3=\frac{49}{36}+\frac{12}{36}=\frac{61}{36}$.</p><p>Le théorème des suites adjacentes donne $u_3\le\ell\le v_3$, soit $\dfrac{49}{36}\le\ell\le\dfrac{61}{36}$.</p>`,
      R`<p>$u_3=1+\frac14+\frac19=\frac{49}{36}$ and $v_3=\frac{49}{36}+\frac{12}{36}=\frac{61}{36}$.</p><p>The adjacent-sequences theorem gives $u_3\le\ell\le v_3$, i.e. $\dfrac{49}{36}\le\ell\le\dfrac{61}{36}$.</p>`,
      R`<p>$u_3=1+\frac14+\frac19=\frac{49}{36}$ و$v_3=\frac{49}{36}+\frac{12}{36}=\frac{61}{36}$.</p><p>مبرهنة المتتاليتين المتجاورتين تعطي $u_3\le\ell\le v_3$، أي $\dfrac{49}{36}\le\ell\le\dfrac{61}{36}$.</p>`));

  add('c11-a2',
    [L(R`En passant de $v_n$ à $v_{n+1}$, la somme gagne un terme, et le terme $\frac1n$ est remplacé par $\frac{1}{n+1}$.`, R`Going from $v_n$ to $v_{n+1}$, the sum gains one term, and $\frac1n$ is replaced by $\frac{1}{n+1}$.`, R`عند الانتقال من $v_n$ إلى $v_{n+1}$ يكسب المجموع حدا واحدا، ويُعوَّض $\frac1n$ بـ $\frac{1}{n+1}$.`),
     L(R`Réduis les trois fractions au dénominateur commun $n(n+1)^2$.`, R`Bring the three fractions to the common denominator $n(n+1)^2$.`, R`وحّد مقامات الكسور الثلاثة على $n(n+1)^2$.`)],
    [[L('écrire la différence', 'write the difference', 'كتابة الفرق'),
      L(R`$v_{n+1}-v_n=\dfrac{1}{(n+1)^2}+\dfrac{1}{n+1}-\dfrac1n$.`, R`$v_{n+1}-v_n=\dfrac{1}{(n+1)^2}+\dfrac{1}{n+1}-\dfrac1n$.`, R`$v_{n+1}-v_n=\dfrac{1}{(n+1)^2}+\dfrac{1}{n+1}-\dfrac1n$.`),
      L(R`Quel est le numérateur au dénominateur commun $n(n+1)^2$ ?`, R`What is the numerator over the common denominator $n(n+1)^2$?`, R`ما البسط على المقام المشترك $n(n+1)^2$؟`),
      L(R`$n+n(n+1)-(n+1)^2$.`, R`$n+n(n+1)-(n+1)^2$.`, R`$n+n(n+1)-(n+1)^2$.`)],
     [L('simplifier', 'simplify', 'التبسيط'),
      L(R`Développe : $n+n^2+n-(n^2+2n+1)$. Il reste une constante ; écris la fraction et contrôle avec $n=1$ : $v_2-v_1=\frac54+\frac12-2$.`, R`Expand: $n+n^2+n-(n^2+2n+1)$. A constant remains; write the fraction and check with $n=1$: $v_2-v_1=\frac54+\frac12-2$.`, R`انشر: $n+n^2+n-(n^2+2n+1)$. يبقى ثابت؛ اكتب الكسر وتحقق بـ $n=1$: $v_2-v_1=\frac54+\frac12-2$.`)]],
    [L(R`Oublier un des trois morceaux (le nouveau terme de la somme, le $+\frac{1}{n+1}$ ou le $-\frac1n$).`, R`Forgetting one of the three pieces (the new sum term, the $+\frac{1}{n+1}$ or the $-\frac1n$).`, R`نسيان أحد الأجزاء الثلاثة (الحد الجديد في المجموع أو $+\frac{1}{n+1}$ أو $-\frac1n$).`)],
    L(R`<p>$$v_{n+1}-v_n=\frac{1}{(n+1)^2}+\frac{1}{n+1}-\frac1n=\frac{n+n(n+1)-(n+1)^2}{n(n+1)^2}=\frac{-1}{n(n+1)^2}.$$</p><p>Donc $v_{n+1}-v_n=-\dfrac{1}{n(n+1)^2}<0$ : $(v_n)$ est décroissante. Contrôle $n=1$ : $\frac54+\frac12-2=-\frac14$.</p>`,
      R`<p>$$v_{n+1}-v_n=\frac{1}{(n+1)^2}+\frac{1}{n+1}-\frac1n=\frac{n+n(n+1)-(n+1)^2}{n(n+1)^2}=\frac{-1}{n(n+1)^2}.$$</p><p>So $v_{n+1}-v_n=-\dfrac{1}{n(n+1)^2}<0$: $(v_n)$ is decreasing. Check $n=1$: $\frac54+\frac12-2=-\frac14$.</p>`,
      R`<p>$$v_{n+1}-v_n=\frac{1}{(n+1)^2}+\frac{1}{n+1}-\frac1n=\frac{n+n(n+1)-(n+1)^2}{n(n+1)^2}=\frac{-1}{n(n+1)^2}.$$</p><p>إذن $v_{n+1}-v_n=-\dfrac{1}{n(n+1)^2}<0$: $(v_n)$ تناقصية. تحقق عند $n=1$: $\frac54+\frac12-2=-\frac14$.</p>`));

  add('c11-m1',
    [L(R`Trois morceaux changent : la somme gagne $\frac{1}{(n+1)!}$, et $\frac{1}{n\cdot n!}$ devient $\frac{1}{(n+1)(n+1)!}$.`, R`Three pieces change: the sum gains $\frac{1}{(n+1)!}$, and $\frac{1}{n\cdot n!}$ becomes $\frac{1}{(n+1)(n+1)!}$.`, R`ثلاثة أجزاء تتغير: المجموع يكسب $\frac{1}{(n+1)!}$، و$\frac{1}{n\cdot n!}$ يصبح $\frac{1}{(n+1)(n+1)!}$.`),
     L(R`Utilise $(n+1)!=(n+1)\,n!$ pour tout écrire sur le dénominateur commun $n(n+1)(n+1)!$.`, R`Use $(n+1)!=(n+1)\,n!$ to put everything over the common denominator $n(n+1)(n+1)!$.`, R`استعمل $(n+1)!=(n+1)\,n!$ لكتابة كل شيء على المقام المشترك $n(n+1)(n+1)!$.`)],
    [[L('écrire la différence', 'write the difference', 'كتابة الفرق'),
      L(R`$v_{n+1}-v_n=\dfrac{1}{(n+1)!}+\dfrac{1}{(n+1)(n+1)!}-\dfrac{1}{n\cdot n!}$.`, R`$v_{n+1}-v_n=\dfrac{1}{(n+1)!}+\dfrac{1}{(n+1)(n+1)!}-\dfrac{1}{n\cdot n!}$.`, R`$v_{n+1}-v_n=\dfrac{1}{(n+1)!}+\dfrac{1}{(n+1)(n+1)!}-\dfrac{1}{n\cdot n!}$.`),
      L(R`Par quoi multiplier $n\cdot n!$ pour obtenir $n(n+1)(n+1)!$ ?`, R`What must $n\cdot n!$ be multiplied by to get $n(n+1)(n+1)!$?`, R`في ماذا نضرب $n\cdot n!$ للحصول على $n(n+1)(n+1)!$؟`),
      L(R`Par $(n+1)^2$.`, R`By $(n+1)^2$.`, R`في $(n+1)^2$.`)],
     [L('numérateur', 'numerator', 'البسط'),
      L(R`Le numérateur vaut $n(n+1)+n-(n+1)^2$. Développe-le, conclus sur le signe, puis contrôle avec $n=2$.`, R`The numerator is $n(n+1)+n-(n+1)^2$. Expand it, conclude on the sign, then check with $n=2$.`, R`البسط يساوي $n(n+1)+n-(n+1)^2$. انشره واستنتج الإشارة ثم تحقق بـ $n=2$.`)]],
    [L(R`Ne calculer que $u_{n+1}-u_n$ en oubliant la variation de $\frac{1}{n\cdot n!}$.`, R`Computing only $u_{n+1}-u_n$ and forgetting how $\frac{1}{n\cdot n!}$ changes.`, R`حساب $u_{n+1}-u_n$ فقط ونسيان تغير $\frac{1}{n\cdot n!}$.`),
     L(R`Une erreur de signe dans $n(n+1)+n-(n+1)^2$.`, R`A sign error in $n(n+1)+n-(n+1)^2$.`, R`خطأ في الإشارة في $n(n+1)+n-(n+1)^2$.`)],
    L(R`<p>Au dénominateur commun $n(n+1)(n+1)!=n(n+1)^2\,n!$ :</p><p>$$v_{n+1}-v_n=\frac{n(n+1)+n-(n+1)^2}{n(n+1)(n+1)!}=-\dfrac{1}{n(n+1)\,(n+1)!}<0.$$</p><p>Contrôle $n=2$ : $\frac16+\frac1{18}-\frac14=-\frac1{36}$ et $-\frac{1}{2\cdot3\cdot6}=-\frac1{36}$. $(v_n)$ décroît ; avec $(u_n)$ croissante et $v_n-u_n\to0$, ces suites sont adjacentes, de limite $e\approx2{,}718$.</p>`,
      R`<p>Over the common denominator $n(n+1)(n+1)!=n(n+1)^2\,n!$:</p><p>$$v_{n+1}-v_n=\frac{n(n+1)+n-(n+1)^2}{n(n+1)(n+1)!}=-\dfrac{1}{n(n+1)\,(n+1)!}<0.$$</p><p>Check $n=2$: $\frac16+\frac1{18}-\frac14=-\frac1{36}$ and $-\frac{1}{2\cdot3\cdot6}=-\frac1{36}$. $(v_n)$ decreases; with $(u_n)$ increasing and $v_n-u_n\to0$, these sequences are adjacent, with limit $e\approx2.718$.</p>`,
      R`<p>على المقام المشترك $n(n+1)(n+1)!=n(n+1)^2\,n!$:</p><p>$$v_{n+1}-v_n=\frac{n(n+1)+n-(n+1)^2}{n(n+1)(n+1)!}=-\dfrac{1}{n(n+1)\,(n+1)!}<0.$$</p><p>تحقق عند $n=2$: $\frac16+\frac1{18}-\frac14=-\frac1{36}$ و$-\frac{1}{2\cdot3\cdot6}=-\frac1{36}$. $(v_n)$ تناقصية؛ ومع $(u_n)$ تزايدية و$v_n-u_n\to0$، المتتاليتان متجاورتان ونهايتهما $e\approx2{,}718$.</p>`));

  add('c11-m2',
    [L(R`L’amplitude de l’encadrement $u_n\le\ell\le v_n$ est $v_n-u_n$. Traduis « à moins de $10^{-3}$ près » en une inégalité sur $n\cdot n!$.`, R`The width of $u_n\le\ell\le v_n$ is $v_n-u_n$. Turn “within $10^{-3}$” into an inequality on $n\cdot n!$.`, R`سعة التأطير $u_n\le\ell\le v_n$ هي $v_n-u_n$. ترجم «بدقة $10^{-3}$» إلى متفاوتة على $n\cdot n!$.`),
     L(R`La factorielle grandit très vite : calcule $n\cdot n!$ pour les petites valeurs de $n$.`, R`The factorial grows very fast: compute $n\cdot n!$ for small values of $n$.`, R`العاملي يكبر بسرعة كبيرة: احسب $n\cdot n!$ للقيم الصغيرة لـ $n$.`)],
    [[L('traduire', 'translate', 'الترجمة'),
      L(R`$\dfrac{1}{n\cdot n!}<10^{-3}\iff n\cdot n!>1000$.`, R`$\dfrac{1}{n\cdot n!}<10^{-3}\iff n\cdot n!>1000$.`, R`$\dfrac{1}{n\cdot n!}<10^{-3}\iff n\cdot n!>1000$.`),
      L(R`Que vaut $5\cdot5!$ ?`, R`What is $5\cdot5!$?`, R`ما قيمة $5\cdot5!$؟`),
      L(R`$5\times120=600<1000$ : pas encore suffisant.`, R`$5\times120=600<1000$: not enough yet.`, R`$5\times120=600<1000$: غير كاف بعد.`)],
     [L('le rang suivant', 'the next rank', 'الرتبة الموالية'),
      L(R`Calcule $n\cdot n!$ au rang suivant et compare à $1000$. Comme $n\cdot n!$ croît, le premier rang qui convient est la réponse.`, R`Compute $n\cdot n!$ at the next rank and compare with $1000$. Since $n\cdot n!$ increases, the first rank that works is the answer.`, R`احسب $n\cdot n!$ في الرتبة الموالية وقارنه بـ $1000$. بما أن $n\cdot n!$ تزايدي فأول رتبة مناسبة هي الجواب.`)]],
    [L(R`Résoudre $n>1000$ au lieu de $n\cdot n!>1000$.`, R`Solving $n>1000$ instead of $n\cdot n!>1000$.`, R`حل $n>1000$ بدل $n\cdot n!>1000$.`)],
    L(R`<p>On veut $\dfrac{1}{n\cdot n!}<10^{-3}$, soit $n\cdot n!>1000$.</p><p>$5\cdot5!=600$ ne suffit pas ; $6\cdot6!=6\times720=4320>1000$ suffit. Le plus petit rang est $n=6$.</p>`,
      R`<p>We want $\dfrac{1}{n\cdot n!}<10^{-3}$, i.e. $n\cdot n!>1000$.</p><p>$5\cdot5!=600$ is not enough; $6\cdot6!=6\times720=4320>1000$ is. The smallest rank is $n=6$.</p>`,
      R`<p>نريد $\dfrac{1}{n\cdot n!}<10^{-3}$، أي $n\cdot n!>1000$.</p><p>$5\cdot5!=600$ لا يكفي؛ $6\cdot6!=6\times720=4320>1000$ يكفي. أصغر رتبة هي $n=6$.</p>`));
})(window.SUITES);
