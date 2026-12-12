/* La continuité · tutor help, part 5: k9 (image by a strictly monotone function) and k10 (intermediate value theorem, bisection). */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  S.tutor = S.tutor || {};
  const add = (id, hints, steps, mistakes, solution) => {
    S.tutor[id] = { hints, guidedSteps: steps.map(([goal, text, q, a]) => ({ goal, text, check: q ? { q, a } : undefined })), commonMistakes: mistakes, completeSolution: solution };
  };

  /* ───── k9 · image of an interval by a continuous strictly monotone function ───── */
  add('k9-u2',
    [L(R`$f(x)=x^2-2x+3=(x-1)^2+2$ : sur quel intervalle est-elle décroissante ? $]-\infty;0]$ y est-il inclus ?`, R`$f(x)=x^2-2x+3=(x-1)^2+2$: on which interval is it decreasing? Is $]-\infty;0]$ inside it?`, R`$f(x)=x^2-2x+3=(x-1)^2+2$: على أي مجال تكون تناقصية؟ هل $]-\infty;0]$ ضمنه؟`),
     L(R`Pour une fonction continue strictement décroissante sur $]-\infty;0]$, l’image est délimitée par $f(0)$ (atteint) et par la limite en $-\infty$ (non atteinte).`, R`For a continuous strictly decreasing function on $]-\infty;0]$, the image is bounded by $f(0)$ (reached) and by the limit at $-\infty$ (not reached).`, R`لدالة متصلة تناقصية قطعا على $]-\infty;0]$، الصورة محدودة بـ $f(0)$ (مبلوغة) وبالنهاية في $-\infty$ (غير مبلوغة).`)],
    [[L('monotonie', 'monotonicity', 'الرتابة'),
      L(R`$(x-1)^2+2$ décroît strictement sur $]-\infty;1]$, qui contient $]-\infty;0]$.`, R`$(x-1)^2+2$ is strictly decreasing on $]-\infty;1]$, which contains $]-\infty;0]$.`, R`$(x-1)^2+2$ تناقصية قطعا على $]-\infty;1]$ الذي يحتوي على $]-\infty;0]$.`),
      L(R`Que valent $f(0)$ et $\lim\limits_{x\to-\infty}f(x)$ ?`, R`What are $f(0)$ and $\lim\limits_{x\to-\infty}f(x)$?`, R`ما قيمتا $f(0)$ و$\lim\limits_{x\to-\infty}f(x)$؟`),
      L(R`$f(0)=0-0+3$ et la limite est $+\infty$.`, R`$f(0)=0-0+3$ and the limit is $+\infty$.`, R`$f(0)=0-0+3$ والنهاية $+\infty$.`)],
     [L('écrire l’image', 'write the image', 'كتابة الصورة'),
      L(R`Le sommet ($x=1$) n’est pas dans l’intervalle, donc son ordonnée n’intervient pas. Écris l’image en ordonnant les bornes et en précisant les crochets.`, R`The vertex ($x=1$) isn’t in the interval, so its height plays no role. Write the image with ordered bounds and the right brackets.`, R`الرأس ($x=1$) ليس في المجال فترتيبه لا يتدخل. اكتب الصورة بترتيب الحدين وتحديد الأقواس.`)]],
    [L(R`Utiliser le minimum global $2$, atteint en $1\notin\,]-\infty;0]$.`, R`Using the global minimum $2$, reached at $1\notin\,]-\infty;0]$.`, R`استعمال القيمة الدنيا الكلية $2$ المبلوغة عند $1\notin\,]-\infty;0]$.`),
     L(R`Exclure $f(0)$, qui est atteint.`, R`Excluding $f(0)$, which is reached.`, R`استبعاد $f(0)$ وهي مبلوغة.`)],
    L(R`<p>Sur $]-\infty;0]\subset\,]-\infty;1]$, $f$ est continue et strictement décroissante, avec $f(0)=3$ et $\lim\limits_{-\infty}f=+\infty$.</p><p>$f(]-\infty;0])=\left[f(0);\lim\limits_{-\infty}f\right[=[3;+\infty[$.</p>`,
      R`<p>On $]-\infty;0]\subset\,]-\infty;1]$, $f$ is continuous and strictly decreasing, with $f(0)=3$ and $\lim\limits_{-\infty}f=+\infty$.</p><p>$f(]-\infty;0])=\left[f(0);\lim\limits_{-\infty}f\right[=[3;+\infty[$.</p>`,
      R`<p>على $]-\infty;0]\subset\,]-\infty;1]$ تكون $f$ متصلة وتناقصية قطعا، مع $f(0)=3$ و$\lim\limits_{-\infty}f=+\infty$.</p><p>$f(]-\infty;0])=\left[f(0);\lim\limits_{-\infty}f\right[=[3;+\infty[$.</p>`));

  add('k9-a1',
    [L(R`$]-5;-1[$ est à gauche du sommet $x=1$ : $f$ y est continue et strictement décroissante.`, R`$]-5;-1[$ lies left of the vertex $x=1$: $f$ is continuous and strictly decreasing there.`, R`$]-5;-1[$ على يسار الرأس $x=1$: $f$ متصلة وتناقصية قطعا عليه.`),
     L(R`Intervalle ouvert et stricte monotonie : les valeurs aux bornes ne sont pas atteintes. Pour une fonction décroissante, la plus petite valeur est à droite.`, R`Open interval and strict monotonicity: the endpoint values aren’t reached. For a decreasing function, the smallest value is on the right.`, R`مجال مفتوح ورتابة قطعية: القيم عند الطرفين غير مبلوغة. لدالة تناقصية تكون أصغر قيمة على اليمين.`)],
    [[L('valeurs aux bornes', 'endpoint values', 'القيم عند الطرفين'),
      L(R`$f(-1)=1+2+3$ et $f(-5)=25+10+3$.`, R`$f(-1)=1+2+3$ and $f(-5)=25+10+3$.`, R`$f(-1)=1+2+3$ و$f(-5)=25+10+3$.`),
      L(R`Laquelle est la borne inférieure de l’image ?`, R`Which one is the lower bound of the image?`, R`أيهما الحد الأدنى للصورة؟`),
      L(R`$f(-1)$, car $f$ décroît.`, R`$f(-1)$, since $f$ decreases.`, R`$f(-1)$ لأن $f$ تتناقص.`)],
     [L('écrire l’image', 'write the image', 'كتابة الصورة'),
      L(R`L’image est $]f(-1);f(-5)[$ : calcule les deux nombres et garde des crochets ouverts.`, R`The image is $]f(-1);f(-5)[$: compute both numbers and keep open brackets.`, R`الصورة هي $]f(-1);f(-5)[$: احسب العددين واحتفظ بأقواس مفتوحة.`)]],
    [L(R`Fermer les crochets alors que l’intervalle de départ est ouvert.`, R`Closing the brackets although the starting interval is open.`, R`إغلاق الأقواس رغم أن المجال الأصلي مفتوح.`),
     L(R`Écrire les bornes dans le mauvais ordre.`, R`Writing the bounds in the wrong order.`, R`كتابة الحدين بترتيب خاطئ.`)],
    L(R`<p>Sur $]-5;-1[$, $f$ est continue et strictement décroissante : $f(]-5;-1[)=]f(-1);f(-5)[$.</p><p>$f(-1)=6$ et $f(-5)=38$, donc $f(]-5;-1[)=]6;38[$.</p>`,
      R`<p>On $]-5;-1[$, $f$ is continuous and strictly decreasing: $f(]-5;-1[)=]f(-1);f(-5)[$.</p><p>$f(-1)=6$ and $f(-5)=38$, so $f(]-5;-1[)=]6;38[$.</p>`,
      R`<p>على $]-5;-1[$ تكون $f$ متصلة وتناقصية قطعا: $f(]-5;-1[)=]f(-1);f(-5)[$.</p><p>$f(-1)=6$ و$f(-5)=38$، إذن $f(]-5;-1[)=]6;38[$.</p>`));

  add('k9-a2',
    [L(R`Compare $\sqrt2$ au sommet $x=1$ : sur $[\sqrt2;+\infty[$, $f$ est-elle monotone ?`, R`Compare $\sqrt2$ with the vertex $x=1$: is $f$ monotone on $[\sqrt2;+\infty[$?`, R`قارن $\sqrt2$ بالرأس $x=1$: هل $f$ رتيبة على $[\sqrt2;+\infty[$؟`),
     L(R`Calcule $f(\sqrt2)$ avec soin : $(\sqrt2)^2=2$.`, R`Compute $f(\sqrt2)$ carefully: $(\sqrt2)^2=2$.`, R`احسب $f(\sqrt2)$ بعناية: $(\sqrt2)^2=2$.`)],
    [[L('monotonie', 'monotonicity', 'الرتابة'),
      L(R`$1<\sqrt2$, donc $[\sqrt2;+\infty[\subset[1;+\infty[$, où $f$ est continue et strictement croissante.`, R`$1<\sqrt2$, so $[\sqrt2;+\infty[\subset[1;+\infty[$, where $f$ is continuous and strictly increasing.`, R`$1<\sqrt2$، إذن $[\sqrt2;+\infty[\subset[1;+\infty[$ حيث $f$ متصلة وتزايدية قطعا.`),
      L(R`Que vaut $f(\sqrt2)=(\sqrt2)^2-2\sqrt2+3$ ?`, R`What is $f(\sqrt2)=(\sqrt2)^2-2\sqrt2+3$?`, R`ما قيمة $f(\sqrt2)=(\sqrt2)^2-2\sqrt2+3$؟`),
      L(R`$2-2\sqrt2+3$ ; regroupe les constantes.`, R`$2-2\sqrt2+3$; collect the constants.`, R`$2-2\sqrt2+3$؛ اجمع الثوابت.`)],
     [L('écrire l’image', 'write the image', 'كتابة الصورة'),
      L(R`$\sqrt2$ appartient à l’intervalle : $f(\sqrt2)$ est atteint. La limite en $+\infty$ est $+\infty$. Écris l’image.`, R`$\sqrt2$ belongs to the interval: $f(\sqrt2)$ is reached. The limit at $+\infty$ is $+\infty$. Write the image.`, R`$\sqrt2$ ينتمي إلى المجال: $f(\sqrt2)$ مبلوغة. والنهاية في $+\infty$ هي $+\infty$. اكتب الصورة.`)]],
    [L(R`Utiliser le minimum $2$ du sommet, qui n’est pas dans l’intervalle.`, R`Using the vertex minimum $2$, which isn’t in the interval.`, R`استعمال القيمة الدنيا $2$ للرأس وهو ليس في المجال.`),
     L(R`Une erreur de signe sur $-2\sqrt2$.`, R`A sign error on $-2\sqrt2$.`, R`خطأ في الإشارة في $-2\sqrt2$.`)],
    L(R`<p>$[\sqrt2;+\infty[\subset[1;+\infty[$, où $f$ est continue et strictement croissante ; $f(\sqrt2)=2-2\sqrt2+3=5-2\sqrt2$ et $\lim\limits_{+\infty}f=+\infty$.</p><p>$f([\sqrt2;+\infty[)=[5-2\sqrt2;+\infty[$.</p>`,
      R`<p>$[\sqrt2;+\infty[\subset[1;+\infty[$, where $f$ is continuous and strictly increasing; $f(\sqrt2)=2-2\sqrt2+3=5-2\sqrt2$ and $\lim\limits_{+\infty}f=+\infty$.</p><p>$f([\sqrt2;+\infty[)=[5-2\sqrt2;+\infty[$.</p>`,
      R`<p>$[\sqrt2;+\infty[\subset[1;+\infty[$ حيث $f$ متصلة وتزايدية قطعا؛ $f(\sqrt2)=2-2\sqrt2+3=5-2\sqrt2$ و$\lim\limits_{+\infty}f=+\infty$.</p><p>$f([\sqrt2;+\infty[)=[5-2\sqrt2;+\infty[$.</p>`));

  add('k9-m1',
    [L(R`Sur $[3;5]$, $2x$ et $\sqrt{x+1}$ sont positives et strictement croissantes : que dire de leur produit ?`, R`On $[3;5]$, $2x$ and $\sqrt{x+1}$ are positive and strictly increasing: what about their product?`, R`على $[3;5]$ تكون $2x$ و$\sqrt{x+1}$ موجبتين وتزايديتين قطعا: ماذا عن جدائهما؟`),
     L(R`Image d’un segment par une fonction continue strictement croissante : $[f(3);f(5)]$.`, R`Image of a closed interval by a continuous strictly increasing function: $[f(3);f(5)]$.`, R`صورة قطعة بدالة متصلة تزايدية قطعا: $[f(3);f(5)]$.`)],
    [[L('monotonie du produit', 'monotonicity of the product', 'رتابة الجداء'),
      L(R`Si $0< u_1< u_2$ et $0< v_1< v_2$, alors $u_1v_1< u_2v_2$ : le produit de deux fonctions positives strictement croissantes est strictement croissant.`, R`If $0< u_1< u_2$ and $0< v_1< v_2$, then $u_1v_1< u_2v_2$: the product of two positive strictly increasing functions is strictly increasing.`, R`إذا كان $0< u_1< u_2$ و$0< v_1< v_2$ فإن $u_1v_1< u_2v_2$: جداء دالتين موجبتين تزايديتين قطعا تزايدي قطعا.`),
      L(R`Que vaut $f(3)=6\sqrt{4}$ ?`, R`What is $f(3)=6\sqrt{4}$?`, R`ما قيمة $f(3)=6\sqrt{4}$؟`),
      L(R`$6\times2$.`, R`$6\times2$.`, R`$6\times2$.`)],
     [L('autre extrémité', 'other endpoint', 'الطرف الآخر'),
      L(R`Calcule $f(5)=10\sqrt{5+1}$ et écris l’image, bornes atteintes.`, R`Compute $f(5)=10\sqrt{5+1}$ and write the image, endpoints reached.`, R`احسب $f(5)=10\sqrt{5+1}$ واكتب الصورة مع الطرفين المبلوغين.`)]],
    [L(R`Écrire $\sqrt5$ au lieu de $\sqrt{5+1}$.`, R`Writing $\sqrt5$ instead of $\sqrt{5+1}$.`, R`كتابة $\sqrt5$ بدل $\sqrt{5+1}$.`),
     L(R`Exclure les bornes d’un segment.`, R`Excluding the endpoints of a closed interval.`, R`استبعاد طرفي قطعة.`)],
    L(R`<p>Sur $[3;5]$, $2x$ et $\sqrt{x+1}$ sont continues, positives et strictement croissantes, donc $f$ aussi.</p><p>$f([3;5])=[f(3);f(5)]=[6\sqrt4;10\sqrt6]=[12;10\sqrt6]$.</p>`,
      R`<p>On $[3;5]$, $2x$ and $\sqrt{x+1}$ are continuous, positive and strictly increasing, so $f$ is too.</p><p>$f([3;5])=[f(3);f(5)]=[6\sqrt4;10\sqrt6]=[12;10\sqrt6]$.</p>`,
      R`<p>على $[3;5]$ تكون $2x$ و$\sqrt{x+1}$ متصلتين وموجبتين وتزايديتين قطعا، إذن $f$ كذلك.</p><p>$f([3;5])=[f(3);f(5)]=[6\sqrt4;10\sqrt6]=[12;10\sqrt6]$.</p>`));

  add('k9-m2',
    [L(R`Pour une fonction continue strictement croissante sur un intervalle ouvert, l’image est l’intervalle ouvert entre les deux limites aux bornes.`, R`For a continuous strictly increasing function on an open interval, the image is the open interval between the two limits at the ends.`, R`لدالة متصلة تزايدية قطعا على مجال مفتوح، الصورة هي المجال المفتوح بين النهايتين عند الطرفين.`),
     L(R`Une limite n’est pas atteinte par une fonction strictement monotone. Et combien d’antécédents une valeur de l’image peut-elle avoir ?`, R`A limit isn’t reached by a strictly monotone function. And how many preimages can a value of the image have?`, R`النهاية لا تُبلغ بدالة رتيبة قطعا. وكم سابقا يمكن أن تكون لقيمة من الصورة؟`)],
    [[L('l’image', 'the image', 'الصورة'),
      L(R`Image $=\left]\lim\limits_{0^+}f;\lim\limits_{+\infty}f\right[$.`, R`Image $=\left]\lim\limits_{0^+}f;\lim\limits_{+\infty}f\right[$.`, R`الصورة $=\left]\lim\limits_{0^+}f;\lim\limits_{+\infty}f\right[$.`),
      L(R`La valeur $2$ est-elle atteinte ?`, R`Is the value $2$ reached?`, R`هل القيمة $2$ مبلوغة؟`),
      L(R`Non : si $f(a)=2$, alors pour $x>a$ on aurait $f(x)>2$, ce qui contredit la limite.`, R`No: if $f(a)=2$, then for $x>a$ we would have $f(x)>2$, contradicting the limit.`, R`لا: لو كان $f(a)=2$ لكان $f(x)>2$ من أجل $x>a$، وهذا يناقض النهاية.`)],
     [L('l’équation', 'the equation', 'المعادلة'),
      L(R`$1$ est-il dans l’image ? Si oui, il a un antécédent ; la stricte monotonie dit combien.`, R`Is $1$ in the image? If so, it has a preimage; strict monotonicity tells how many.`, R`هل $1$ في الصورة؟ إذا كان كذلك فله سابق؛ والرتابة القطعية تحدد عددها.`)]],
    [L(R`Inclure la limite $2$ dans l’image.`, R`Including the limit $2$ in the image.`, R`إدراج النهاية $2$ في الصورة.`),
     L(R`Oublier que la stricte monotonie garantit l’unicité.`, R`Forgetting that strict monotonicity guarantees uniqueness.`, R`نسيان أن الرتابة القطعية تضمن الوحدانية.`)],
    L(R`<p>Image : $\left]\lim\limits_{0^+}f;\lim\limits_{+\infty}f\right[=]-\infty;2[$, donc $f(]0;+\infty[)=]-\infty;2[$.</p><p>$1\in\,]-\infty;2[$ a un antécédent, unique par stricte monotonie : $f(x)=1$ a exactement une solution. (C’est l’idée du théorème de la bijection.)</p>`,
      R`<p>Image: $\left]\lim\limits_{0^+}f;\lim\limits_{+\infty}f\right[=]-\infty;2[$, so $f(]0;+\infty[)=]-\infty;2[$.</p><p>$1\in\,]-\infty;2[$ has a preimage, unique by strict monotonicity: $f(x)=1$ has exactly one solution. (This is the idea of the bijection theorem.)</p>`,
      R`<p>الصورة: $\left]\lim\limits_{0^+}f;\lim\limits_{+\infty}f\right[=]-\infty;2[$، إذن $f(]0;+\infty[)=]-\infty;2[$.</p><p>$1\in\,]-\infty;2[$ له سابق وحيد بالرتابة القطعية: المعادلة $f(x)=1$ تقبل حلا وحيدا. (هذه فكرة مبرهنة التقابل.)</p>`));

  /* ───── k10 · intermediate value theorem, bisection ───── */
  add('k10-u2',
    [L(R`Relis les hypothèses du théorème des valeurs intermédiaires : sur quel ensemble la fonction doit-elle être continue ?`, R`Reread the hypotheses of the intermediate value theorem: on which set must the function be continuous?`, R`أعد قراءة فرضيات مبرهنة القيم الوسيطية: على أي مجموعة يجب أن تكون الدالة متصلة؟`),
     L(R`Le changement de signe est bien là. Quelle hypothèse manque donc pour $\frac1x$ sur $[-1;1]$ ?`, R`The sign change is there. So which hypothesis is missing for $\frac1x$ on $[-1;1]$?`, R`تغير الإشارة موجود. أي فرضية تنقص إذن بالنسبة لـ $\frac1x$ على $[-1;1]$؟`)],
    [[L('les hypothèses', 'the hypotheses', 'الفرضيات'),
      L(R`TVI : $f$ continue sur tout le segment $[a,b]$ et $f(a)f(b)<0$ $\Rightarrow$ il existe $c$ avec $f(c)=0$.`, R`IVT: $f$ continuous on the whole closed interval $[a,b]$ and $f(a)f(b)<0$ $\Rightarrow$ there is $c$ with $f(c)=0$.`, R`مبرهنة القيم الوسيطية: إذا كانت $f$ متصلة على كل القطعة $[a,b]$ و$f(a)f(b)<0$ فيوجد $c$ بحيث $f(c)=0$.`),
      L(R`$\frac1x$ est-elle définie en tout point de $[-1;1]$ ?`, R`Is $\frac1x$ defined at every point of $[-1;1]$?`, R`هل $\frac1x$ معرفة في كل نقطة من $[-1;1]$؟`),
      L(R`Non : pas en $x=0$.`, R`No: not at $x=0$.`, R`لا: ليست معرفة عند $x=0$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'),
      L(R`Une fonction non définie en un point d’un segment ne peut pas être continue sur ce segment. La monotonie, elle, ne sert qu’à l’unicité.`, R`A function undefined at a point of an interval can’t be continuous on it. Monotonicity only matters for uniqueness.`, R`دالة غير معرفة في نقطة من قطعة لا يمكن أن تكون متصلة عليها. أما الرتابة فلا تفيد إلا في الوحدانية.`)]],
    [L(R`Croire qu’un changement de signe suffit sans la continuité.`, R`Believing a sign change is enough without continuity.`, R`الاعتقاد أن تغير الإشارة يكفي بدون الاتصال.`)],
    L(R`<p>Le TVI exige la continuité sur tout le segment. Ici $f$ n’est pas continue sur $[-1;1]$ (elle n’est pas définie en $0$) : le théorème ne s’applique pas, et en effet $f$ ne s’annule jamais.</p>`,
      R`<p>The IVT requires continuity on the whole closed interval. Here $f$ is not continuous on $[-1;1]$ (it isn’t defined at $0$): the theorem doesn’t apply, and indeed $f$ never vanishes.</p>`,
      R`<p>مبرهنة القيم الوسيطية تتطلب الاتصال على كل القطعة. هنا $f$ غير متصلة على $[-1;1]$ (غير معرفة في $0$): المبرهنة لا تطبق، وفعلا $f$ لا تنعدم أبدا.</p>`));

  add('k10-a1',
    [L(R`Existence : calcule $f(0)$ et $f(1)$ pour $f(x)=x^4+x^2+4x-1$ et regarde leurs signes.`, R`Existence: compute $f(0)$ and $f(1)$ for $f(x)=x^4+x^2+4x-1$ and look at their signs.`, R`الوجود: احسب $f(0)$ و$f(1)$ للدالة $f(x)=x^4+x^2+4x-1$ وانظر إلى إشارتيهما.`),
     L(R`Unicité : sur $[0;1]$, $x^4$, $x^2$ et $4x$ sont croissantes. Que dire de $f$ ?`, R`Uniqueness: on $[0;1]$, $x^4$, $x^2$ and $4x$ are increasing. What about $f$?`, R`الوحدانية: على $[0;1]$ تكون $x^4$ و$x^2$ و$4x$ تزايدية. ماذا عن $f$؟`)],
    [[L('changement de signe', 'sign change', 'تغير الإشارة'),
      L(R`$f(0)=-1<0$ et $f(1)=1+1+4-1$.`, R`$f(0)=-1<0$ and $f(1)=1+1+4-1$.`, R`$f(0)=-1<0$ و$f(1)=1+1+4-1$.`),
      L(R`Quel est le signe de $f(1)$ ?`, R`What is the sign of $f(1)$?`, R`ما إشارة $f(1)$؟`),
      L(R`Positif : $f(1)=5$.`, R`Positive: $f(1)=5$.`, R`موجبة: $f(1)=5$.`)],
     [L('unicité', 'uniqueness', 'الوحدانية'),
      L(R`$f$ est continue et strictement croissante sur $[0;1]$ (somme de fonctions croissantes, dont $4x$ strictement). Une fonction strictement croissante peut-elle prendre deux fois la valeur zéro ? Conclus sur le nombre de solutions.`, R`$f$ is continuous and strictly increasing on $[0;1]$ (sum of increasing functions, $4x$ strictly). Can a strictly increasing function take the value zero twice? Conclude on the number of solutions.`, R`$f$ متصلة وتزايدية قطعا على $[0;1]$ (مجموع دوال تزايدية منها $4x$ قطعا). هل يمكن لدالة تزايدية قطعا أن تأخذ القيمة صفر مرتين؟ استنتج عدد الحلول.`)]],
    [L(R`S’arrêter à « au moins une » sans utiliser la stricte monotonie.`, R`Stopping at “at least one” without using strict monotonicity.`, R`التوقف عند «حل واحد على الأقل» دون استعمال الرتابة القطعية.`)],
    L(R`<p>$f$ est continue et strictement croissante sur $[0;1]$, avec $f(0)=-1<0$ et $f(1)=5>0$.</p><p>Par le TVI et la stricte monotonie, l’équation a exactement une solution dans $[0;1]$ (et elle est dans $]0;1[$). Réponse : exactement une.</p>`,
      R`<p>$f$ is continuous and strictly increasing on $[0;1]$, with $f(0)=-1<0$ and $f(1)=5>0$.</p><p>By the IVT and strict monotonicity, the equation has exactly one solution in $[0;1]$ (and it lies in $]0;1[$). Answer: exactly one.</p>`,
      R`<p>$f$ متصلة وتزايدية قطعا على $[0;1]$، مع $f(0)=-1<0$ و$f(1)=5>0$.</p><p>حسب مبرهنة القيم الوسيطية والرتابة القطعية، المعادلة تقبل حلا واحدا بالضبط في $[0;1]$ (وهو في $]0;1[$). الجواب: حل واحد بالضبط.</p>`));

  add('k10-a2',
    [L(R`Une étape de dichotomie : calcule $f$ au milieu $m$ de $[-2;0]$ et compare son signe à ceux des bornes.`, R`One bisection step: compute $f$ at the midpoint $m$ of $[-2;0]$ and compare its sign with the endpoints’.`, R`خطوة تفرع ثنائي واحدة: احسب $f$ في المنتصف $m$ للمجال $[-2;0]$ وقارن إشارتها بإشارتي الطرفين.`),
     L(R`La racine se trouve dans la moitié où il y a un changement de signe.`, R`The root lies in the half where the sign changes.`, R`الجذر يوجد في النصف الذي يحدث فيه تغير الإشارة.`)],
    [[L('le milieu', 'the midpoint', 'المنتصف'),
      L(R`$m=\frac{-2+0}{2}=-1$ et $f(-1)=(-1)^3-6(-1)^2+6=-1-6+6$.`, R`$m=\frac{-2+0}{2}=-1$ and $f(-1)=(-1)^3-6(-1)^2+6=-1-6+6$.`, R`$m=\frac{-2+0}{2}=-1$ و$f(-1)=(-1)^3-6(-1)^2+6=-1-6+6$.`),
      L(R`Quel est le signe de $f(-1)$ ?`, R`What is the sign of $f(-1)$?`, R`ما إشارة $f(-1)$؟`),
      L(R`Négatif, comme $f(-2)=-26$.`, R`Negative, like $f(-2)=-26$.`, R`سالبة، مثل $f(-2)=-26$.`)],
     [L('choisir la moitié', 'pick the half', 'اختيار النصف'),
      L(R`Entre $-2$ et $-1$, pas de changement de signe. Entre $-1$ et $0$ ($f(0)=6>0$) ? Écris l’intervalle obtenu.`, R`Between $-2$ and $-1$, no sign change. Between $-1$ and $0$ ($f(0)=6>0$)? Write the resulting interval.`, R`بين $-2$ و$-1$ لا يوجد تغير في الإشارة. وبين $-1$ و$0$ ($f(0)=6>0$)؟ اكتب المجال المحصل عليه.`)]],
    [L(R`Faire deux étapes au lieu d’une.`, R`Doing two steps instead of one.`, R`إنجاز خطوتين بدل خطوة واحدة.`),
     L(R`Garder la moitié sans changement de signe.`, R`Keeping the half without a sign change.`, R`الاحتفاظ بالنصف الذي لا تتغير فيه الإشارة.`)],
    L(R`<p>$m=-1$ et $f(-1)=-1-6+6=-1<0$, de même signe que $f(-2)$. Le changement de signe est entre $-1$ et $0$ ($f(0)=6>0$).</p><p>Donc $\alpha\in\,]-1;0[$.</p>`,
      R`<p>$m=-1$ and $f(-1)=-1-6+6=-1<0$, the same sign as $f(-2)$. The sign change is between $-1$ and $0$ ($f(0)=6>0$).</p><p>So $\alpha\in\,]-1;0[$.</p>`,
      R`<p>$m=-1$ و$f(-1)=-1-6+6=-1<0$، بنفس إشارة $f(-2)$. تغير الإشارة بين $-1$ و$0$ ($f(0)=6>0$).</p><p>إذن $\alpha\in\,]-1;0[$.</p>`));

  add('k10-a3',
    [L(R`Chaque étape divise l’amplitude par $2$. Après $n$ étapes en partant de $[-2;0]$, l’amplitude vaut $\frac{2}{2^n}$.`, R`Each step halves the width. After $n$ steps from $[-2;0]$, the width is $\frac{2}{2^n}$.`, R`كل خطوة تقسم السعة على $2$. بعد $n$ خطوة انطلاقا من $[-2;0]$ تصبح السعة $\frac{2}{2^n}$.`),
     L(R`Traduis $\frac{2}{2^n}\le10^{-2}$ en une condition sur $2^n$, puis compare aux puissances de $2$.`, R`Turn $\frac{2}{2^n}\le10^{-2}$ into a condition on $2^n$, then compare with powers of $2$.`, R`ترجم $\frac{2}{2^n}\le10^{-2}$ إلى شرط على $2^n$ ثم قارن بقوى $2$.`)],
    [[L('la condition', 'the condition', 'الشرط'),
      L(R`$\frac{2}{2^n}\le\frac{1}{100}\iff2^n\ge200$.`, R`$\frac{2}{2^n}\le\frac{1}{100}\iff2^n\ge200$.`, R`$\frac{2}{2^n}\le\frac{1}{100}\iff2^n\ge200$.`),
      L(R`Que vaut $2^7$ ? Est-ce suffisant ?`, R`What is $2^7$? Is it enough?`, R`ما قيمة $2^7$؟ هل هي كافية؟`),
      L(R`$2^7=128<200$ : pas encore.`, R`$2^7=128<200$: not yet.`, R`$2^7=128<200$: ليس بعد.`)],
     [L('le rang suivant', 'the next one', 'الموالي'),
      L(R`Calcule la puissance suivante et conclus. (La décroissance est géométrique, pas arithmétique.)`, R`Compute the next power and conclude. (The decrease is geometric, not arithmetic.)`, R`احسب القوة الموالية واستنتج. (التناقص هندسي وليس حسابيا.)`)]],
    [L(R`Croire que l’amplitude diminue de $0{,}01$ à chaque étape.`, R`Believing the width decreases by $0.01$ per step.`, R`الاعتقاد أن السعة تنقص بـ $0{,}01$ في كل خطوة.`)],
    L(R`<p>Il faut $\frac{2}{2^n}\le\frac{1}{100}$, soit $2^n\ge200$. Or $2^7=128<200$ et $2^8=256\ge200$.</p><p>Il faut au minimum $8$ étapes (amplitude $\frac{2}{256}\approx0{,}0078$).</p>`,
      R`<p>We need $\frac{2}{2^n}\le\frac{1}{100}$, i.e. $2^n\ge200$. Now $2^7=128<200$ and $2^8=256\ge200$.</p><p>At least $8$ steps are needed (width $\frac{2}{256}\approx0.0078$).</p>`,
      R`<p>يلزم $\frac{2}{2^n}\le\frac{1}{100}$، أي $2^n\ge200$. لكن $2^7=128<200$ و$2^8=256\ge200$.</p><p>يلزم على الأقل $8$ خطوات (السعة $\frac{2}{256}\approx0{,}0078$).</p>`));

  add('k10-m1',
    [L(R`La continuité n’est requise que sur le segment $\left[\frac{\pi}{4};\frac{\pi}{3}\right]$, où $\tan$ est bien définie.`, R`Continuity is only needed on the closed interval $\left[\frac{\pi}{4};\frac{\pi}{3}\right]$, where $\tan$ is defined.`, R`الاتصال مطلوب فقط على القطعة $\left[\frac{\pi}{4};\frac{\pi}{3}\right]$ حيث $\tan$ معرفة.`),
     L(R`Calcule $h\!\left(\frac{\pi}{4}\right)$ et $h\!\left(\frac{\pi}{3}\right)$ (avec $\pi^2\approx9{,}87$), puis étudie la monotonie de $h$.`, R`Compute $h\!\left(\frac{\pi}{4}\right)$ and $h\!\left(\frac{\pi}{3}\right)$ (with $\pi^2\approx9.87$), then study the monotonicity of $h$.`, R`احسب $h\!\left(\frac{\pi}{4}\right)$ و$h\!\left(\frac{\pi}{3}\right)$ (مع $\pi^2\approx9{,}87$) ثم ادرس رتابة $h$.`)],
    [[L('valeurs aux bornes', 'endpoint values', 'القيم عند الطرفين'),
      L(R`$h\!\left(\frac{\pi}{4}\right)=1+\frac{\pi^2}{16}-2=\frac{\pi^2}{16}-1$.`, R`$h\!\left(\frac{\pi}{4}\right)=1+\frac{\pi^2}{16}-2=\frac{\pi^2}{16}-1$.`, R`$h\!\left(\frac{\pi}{4}\right)=1+\frac{\pi^2}{16}-2=\frac{\pi^2}{16}-1$.`),
      L(R`Quel est son signe ? Et celui de $h\!\left(\frac{\pi}{3}\right)=\sqrt3+\frac{\pi^2}{9}-2$ ?`, R`What is its sign? And that of $h\!\left(\frac{\pi}{3}\right)=\sqrt3+\frac{\pi^2}{9}-2$?`, R`ما إشارتها؟ وإشارة $h\!\left(\frac{\pi}{3}\right)=\sqrt3+\frac{\pi^2}{9}-2$؟`),
      L(R`$\frac{\pi^2}{16}\approx0{,}62<1$ : négatif ; $1{,}73+1{,}10-2\approx0{,}83$ : positif.`, R`$\frac{\pi^2}{16}\approx0.62<1$: negative; $1.73+1.10-2\approx0.83$: positive.`, R`$\frac{\pi^2}{16}\approx0{,}62<1$: سالبة؛ $1{,}73+1{,}10-2\approx0{,}83$: موجبة.`)],
     [L('unicité', 'uniqueness', 'الوحدانية'),
      L(R`Sur cet intervalle (de réels positifs), $\tan x$ et $x^2$ sont strictement croissantes. Que dire de $h$, et donc du nombre de solutions ?`, R`On this interval (of positive reals), $\tan x$ and $x^2$ are strictly increasing. What about $h$, and hence the number of solutions?`, R`على هذا المجال (من الأعداد الموجبة) تكون $\tan x$ و$x^2$ تزايديتين قطعا. ماذا عن $h$، ومنه عدد الحلول؟`)]],
    [L(R`Exiger la continuité de $\tan$ sur $\mathbb{R}$ entier.`, R`Requiring $\tan$ to be continuous on all of $\mathbb{R}$.`, R`اشتراط اتصال $\tan$ على $\mathbb{R}$ كله.`),
     L(R`Se tromper sur le signe de $h\!\left(\frac{\pi}{4}\right)$.`, R`Getting the sign of $h\!\left(\frac{\pi}{4}\right)$ wrong.`, R`الخطأ في إشارة $h\!\left(\frac{\pi}{4}\right)$.`)],
    L(R`<p>$h$ est continue et strictement croissante sur $\left[\frac{\pi}{4};\frac{\pi}{3}\right]$, avec $h\!\left(\frac{\pi}{4}\right)=\frac{\pi^2}{16}-1\approx-0{,}38<0$ et $h\!\left(\frac{\pi}{3}\right)=\sqrt3+\frac{\pi^2}{9}-2\approx0{,}83>0$.</p><p>Elle a exactement une solution, située dans l’intervalle ouvert.</p>`,
      R`<p>$h$ is continuous and strictly increasing on $\left[\frac{\pi}{4};\frac{\pi}{3}\right]$, with $h\!\left(\frac{\pi}{4}\right)=\frac{\pi^2}{16}-1\approx-0.38<0$ and $h\!\left(\frac{\pi}{3}\right)=\sqrt3+\frac{\pi^2}{9}-2\approx0.83>0$.</p><p>It has exactly one solution, lying in the open interval.</p>`,
      R`<p>$h$ متصلة وتزايدية قطعا على $\left[\frac{\pi}{4};\frac{\pi}{3}\right]$، مع $h\!\left(\frac{\pi}{4}\right)=\frac{\pi^2}{16}-1\approx-0{,}38<0$ و$h\!\left(\frac{\pi}{3}\right)=\sqrt3+\frac{\pi^2}{9}-2\approx0{,}83>0$.</p><p>تقبل حلا واحدا بالضبط، يوجد في المجال المفتوح.</p>`));

  add('k10-m2',
    [L(R`$f(c)=c$ équivaut à $f(c)-c=0$ : on cherche un zéro d’une nouvelle fonction.`, R`$f(c)=c$ is equivalent to $f(c)-c=0$: we look for a zero of a new function.`, R`$f(c)=c$ تكافئ $f(c)-c=0$: نبحث عن صفر لدالة جديدة.`),
     L(R`Utilise $f(0)\in[0;1]$ et $f(1)\in[0;1]$ pour trouver le signe de cette fonction en $0$ et en $1$.`, R`Use $f(0)\in[0;1]$ and $f(1)\in[0;1]$ to find the sign of that function at $0$ and at $1$.`, R`استعمل $f(0)\in[0;1]$ و$f(1)\in[0;1]$ لإيجاد إشارة هذه الدالة في $0$ وفي $1$.`)],
    [[L('la fonction auxiliaire', 'the auxiliary function', 'الدالة المساعدة'),
      L(R`Posons $g(x)=f(x)-x$, continue sur $[0;1]$ (différence de fonctions continues).`, R`Set $g(x)=f(x)-x$, continuous on $[0;1]$ (difference of continuous functions).`, R`نضع $g(x)=f(x)-x$، متصلة على $[0;1]$ (فرق دالتين متصلتين).`),
      L(R`Quels sont les signes de $g(0)$ et $g(1)$ ?`, R`What are the signs of $g(0)$ and $g(1)$?`, R`ما إشارتا $g(0)$ و$g(1)$؟`),
      L(R`$g(0)=f(0)\ge0$ et $g(1)=f(1)-1\le0$.`, R`$g(0)=f(0)\ge0$ and $g(1)=f(1)-1\le0$.`, R`$g(0)=f(0)\ge0$ و$g(1)=f(1)-1\le0$.`)],
     [L('appliquer le TVI', 'apply the IVT', 'تطبيق المبرهنة'),
      L(R`$0$ est compris entre $g(1)$ et $g(0)$ (inégalités larges : si l’une est nulle, le point fixe est une borne). Conclus avec le TVI.`, R`$0$ lies between $g(1)$ and $g(0)$ (non-strict: if one is zero, the fixed point is an endpoint). Conclude with the IVT.`, R`$0$ محصور بين $g(1)$ و$g(0)$ (متفاوتات واسعة: إذا انعدمت إحداهما فالنقطة الصامدة طرف). استنتج بمبرهنة القيم الوسيطية.`)]],
    [L(R`Appliquer le TVI à $f$ : un zéro de $f$ n’est pas un point fixe.`, R`Applying the IVT to $f$: a zero of $f$ isn’t a fixed point.`, R`تطبيق المبرهنة على $f$: صفر $f$ ليس نقطة صامدة.`),
     L(R`Exiger $g(0)g(1)<0$ strictement.`, R`Requiring $g(0)g(1)<0$ strictly.`, R`اشتراط $g(0)g(1)<0$ قطعا.`)],
    L(R`<p>On applique le TVI à $g(x)=f(x)-x$, qui vérifie $g(0)\ge0\ge g(1)$ : $g$ est continue sur $[0;1]$, $g(0)=f(0)\ge0$ et $g(1)=f(1)-1\le0$.</p><p>$0$ est entre $g(1)$ et $g(0)$, donc il existe $c\in[0;1]$ avec $g(c)=0$, soit $f(c)=c$.</p>`,
      R`<p>Apply the IVT to $g(x)=f(x)-x$, which satisfies $g(0)\ge0\ge g(1)$: $g$ is continuous on $[0;1]$, $g(0)=f(0)\ge0$ and $g(1)=f(1)-1\le0$.</p><p>$0$ lies between $g(1)$ and $g(0)$, so there is $c\in[0;1]$ with $g(c)=0$, i.e. $f(c)=c$.</p>`,
      R`<p>نطبق مبرهنة القيم الوسيطية على $g(x)=f(x)-x$ التي تحقق $g(0)\ge0\ge g(1)$: $g$ متصلة على $[0;1]$، $g(0)=f(0)\ge0$ و$g(1)=f(1)-1\le0$.</p><p>$0$ محصور بين $g(1)$ و$g(0)$، إذن يوجد $c\in[0;1]$ بحيث $g(c)=0$، أي $f(c)=c$.</p>`));
})(window.SUITES);
