/* Continuité: "explain it differently". Two prepared alternatives per concept, each with an
   approach different from the scientific page and from the simple version (which uses everyday
   pictures). Written in advance, not generated; examples are invented and none solves a course
   exercise. */
(function () {
  'use strict';
  const C = window.SUITES.concepts, R = String.raw;
  const A = (kind, fr, en, ar, ary) => ({ kind, text: { fr, en, ar, ary } });

  C.k1.alt = [
    A('example',
      R`<p>Montrons $\lim\limits_{x\to2}(3x-1)=5$. On calcule $|(3x-1)-5|=3|x-2|$.</p><p>Pour $\varepsilon$ donné, $\alpha=\frac{\varepsilon}{3}$ convient : si $0\lt|x-2|\lt\alpha$, alors $|f(x)-5|\lt3\alpha=\varepsilon$. Par exemple $\varepsilon=0{,}03$ donne $\alpha=0{,}01$.</p>`,
      R`<p>Let us show $\lim\limits_{x\to2}(3x-1)=5$. Compute $|(3x-1)-5|=3|x-2|$.</p><p>For a given $\varepsilon$, $\alpha=\frac{\varepsilon}{3}$ works: if $0\lt|x-2|\lt\alpha$, then $|f(x)-5|\lt3\alpha=\varepsilon$. For instance $\varepsilon=0.03$ gives $\alpha=0.01$.</p>`,
      R`<p>لنبين $\lim\limits_{x\to2}(3x-1)=5$. نحسب $|(3x-1)-5|=3|x-2|$.</p><p>لـ $\varepsilon$ معطى، $\alpha=\frac{\varepsilon}{3}$ مناسب: إذا كان $0\lt|x-2|\lt\alpha$ فإن $|f(x)-5|\lt3\alpha=\varepsilon$. مثلا $\varepsilon=0{,}03$ تعطي $\alpha=0{,}01$.</p>`,
      R`<p>نبينو $\lim\limits_{x\to2}(3x-1)=5$. كنحسبو $|(3x-1)-5|=3|x-2|$.</p><p>لـ $\varepsilon$ معطية، $\alpha=\frac{\varepsilon}{3}$ كتصلح: إلا $0\lt|x-2|\lt\alpha$، إذن $|f(x)-5|\lt3\alpha=\varepsilon$. مثلا $\varepsilon=0{,}03$ كتعطي $\alpha=0{,}01$.</p>`),
    A('visual',
      R`<p>Sur le graphe, trace une bande horizontale de demi-largeur $\varepsilon$ autour de $y=l$. Prouver la limite, c’est trouver une bande verticale de demi-largeur $\alpha$ autour de $x=x_0$ telle que, dans cette bande (sauf en $x_0$), la courbe reste dans la bande horizontale.</p><p>Bande horizontale plus fine → bande verticale souvent plus fine aussi.</p>`,
      R`<p>On the graph, draw a horizontal band of half-width $\varepsilon$ around $y=l$. Proving the limit means finding a vertical band of half-width $\alpha$ around $x=x_0$ such that, inside it (except at $x_0$), the curve stays in the horizontal band.</p><p>Thinner horizontal band → usually a thinner vertical band too.</p>`,
      R`<p>على التمثيل المبياني، ارسم شريطا أفقيا نصف عرضه $\varepsilon$ حول $y=l$. إثبات النهاية هو إيجاد شريط عمودي نصف عرضه $\alpha$ حول $x=x_0$ بحيث يبقى المنحنى داخله (باستثناء $x_0$) في الشريط الأفقي.</p><p>شريط أفقي أرق ← غالبا شريط عمودي أرق أيضا.</p>`,
      R`<p>فالمبيان، رسم شريط أفقي نص العرض ديالو $\varepsilon$ حول $y=l$. تبرهن النهاية هو تلقى شريط عمودي نص العرض ديالو $\alpha$ حول $x=x_0$ بحيث، داخلو (من غير $x_0$)، المنحنى كيبقى فالشريط الأفقي.</p><p>شريط أفقي أرق ← بزاف ديال المرات شريط عمودي أرق حتى هو.</p>`),
  ];

  C.k2.alt = [
    A('example',
      R`<p>Trois limites en $0$ ou en $x_0$ :</p><ul><li>$\dfrac{\sin 5x}{2x}=\dfrac52\cdot\dfrac{\sin5x}{5x}\to\dfrac52$ ;</li><li>$\dfrac{x^2-4}{x-2}=x+2\to4$ en $2$ ;</li><li>$\dfrac{1-\cos2x}{x^2}\to\dfrac{2^2}{2}=2$.</li></ul>`,
      R`<p>Three limits at $0$ or at $x_0$:</p><ul><li>$\dfrac{\sin 5x}{2x}=\dfrac52\cdot\dfrac{\sin5x}{5x}\to\dfrac52$;</li><li>$\dfrac{x^2-4}{x-2}=x+2\to4$ at $2$;</li><li>$\dfrac{1-\cos2x}{x^2}\to\dfrac{2^2}{2}=2$.</li></ul>`,
      R`<p>ثلاث نهايات في $0$ أو في $x_0$:</p><ul><li>$\dfrac{\sin 5x}{2x}=\dfrac52\cdot\dfrac{\sin5x}{5x}\to\dfrac52$؛</li><li>$\dfrac{x^2-4}{x-2}=x+2\to4$ عند $2$؛</li><li>$\dfrac{1-\cos2x}{x^2}\to\dfrac{2^2}{2}=2$.</li></ul>`,
      R`<p>ثلاثة د النهايات فـ $0$ ولا فـ $x_0$:</p><ul><li>$\dfrac{\sin 5x}{2x}=\dfrac52\cdot\dfrac{\sin5x}{5x}\to\dfrac52$؛</li><li>$\dfrac{x^2-4}{x-2}=x+2\to4$ فـ $2$؛</li><li>$\dfrac{1-\cos2x}{x^2}\to\dfrac{2^2}{2}=2$.</li></ul>`),
    A('steps',
      R`<p>Devant une forme $\frac00$ :</p><ol><li>polynômes ou fractions : factoriser par $x-x_0$ et simplifier ;</li><li>racines : multiplier par la quantité conjuguée ;</li><li>$\sin$, $\tan$, $\cos$ en $0$ : faire apparaître $\frac{\sin u}{u}$, $\frac{\tan u}{u}$ ou $\frac{1-\cos u}{u^2}$ avec le <strong>même</strong> $u$ en haut et en bas ;</li><li>remplacer à nouveau : si la forme est déterminée, c’est fini.</li></ol>`,
      R`<p>Facing a $\frac00$ form:</p><ol><li>polynomials or fractions: factor by $x-x_0$ and simplify;</li><li>roots: multiply by the conjugate;</li><li>$\sin$, $\tan$, $\cos$ at $0$: make $\frac{\sin u}{u}$, $\frac{\tan u}{u}$ or $\frac{1-\cos u}{u^2}$ appear with the <strong>same</strong> $u$ top and bottom;</li><li>substitute again: if the form is determined, you are done.</li></ol>`,
      R`<p>أمام شكل $\frac00$:</p><ol><li>حدوديات أو كسور: عامل بـ $x-x_0$ وبسّط؛</li><li>جذور: اضرب في المرافق؛</li><li>$\sin$ و $\tan$ و $\cos$ عند $0$: أظهر $\frac{\sin u}{u}$ أو $\frac{\tan u}{u}$ أو $\frac{1-\cos u}{u^2}$ بـ<strong>نفس</strong> $u$ في البسط والمقام؛</li><li>عوّض من جديد: إذا كان الشكل محددا انتهى الأمر.</li></ol>`,
      R`<p>قدام شكل $\frac00$:</p><ol><li>حدوديات ولا كسور: عمل بـ $x-x_0$ وبسط؛</li><li>جذور: ضرب فالمرافق؛</li><li>$\sin$، $\tan$، $\cos$ فـ $0$: بين $\frac{\sin u}{u}$ ولا $\frac{\tan u}{u}$ ولا $\frac{1-\cos u}{u^2}$ بـ<strong>نفس</strong> $u$ الفوق والتحت؛</li><li>عوض من جديد: إلا الشكل محدد، سالينا.</li></ol>`),
  ];

  C.k3.alt = [
    A('example',
      R`<p>$f(x)=\dfrac{x^2-9}{x-3}$ pour $x\neq3$, et $f(3)=5$.</p><ul><li>$f(3)$ existe : $5$ ;</li><li>limite : $\dfrac{(x-3)(x+3)}{x-3}=x+3\to6$ ;</li><li>$6\neq5$ : discontinue en $3$.</li></ul><p>Si l’énoncé avait posé $f(3)=6$, la même fonction serait continue en $3$.</p>`,
      R`<p>$f(x)=\dfrac{x^2-9}{x-3}$ for $x\neq3$, and $f(3)=5$.</p><ul><li>$f(3)$ exists: $5$;</li><li>limit: $\dfrac{(x-3)(x+3)}{x-3}=x+3\to6$;</li><li>$6\neq5$: discontinuous at $3$.</li></ul><p>Had the statement set $f(3)=6$, the same function would be continuous at $3$.</p>`,
      R`<p>$f(x)=\dfrac{x^2-9}{x-3}$ لـ $x\neq3$ و $f(3)=5$.</p><ul><li>$f(3)$ موجودة: $5$؛</li><li>النهاية: $\dfrac{(x-3)(x+3)}{x-3}=x+3\to6$؛</li><li>$6\neq5$: غير متصلة في $3$.</li></ul><p>لو وضع النص $f(3)=6$ لكانت نفس الدالة متصلة في $3$.</p>`,
      R`<p>$f(x)=\dfrac{x^2-9}{x-3}$ لـ $x\neq3$، و $f(3)=5$.</p><ul><li>$f(3)$ موجودة: $5$؛</li><li>النهاية: $\dfrac{(x-3)(x+3)}{x-3}=x+3\to6$؛</li><li>$6\neq5$: discontinue فـ $3$.</li></ul><p>كون كان التمرين حاط $f(3)=6$، نفس الدالة كون continue فـ $3$.</p>`),
    A('visual',
      R`<p>Les trois façons d’être discontinue en $x_0$, vues sur un graphe :</p><ul><li><strong>trou</strong> : la courbe arrive vers un point vide, et $f(x_0)$ n’existe pas ;</li><li><strong>point déplacé</strong> : la courbe arrive vers un point vide, mais $f(x_0)$ est dessiné ailleurs ;</li><li><strong>saut ou explosion</strong> : les deux côtés n’arrivent pas au même endroit, ou partent vers l’infini.</li></ul>`,
      R`<p>The three ways to be discontinuous at $x_0$, seen on a graph:</p><ul><li><strong>hole</strong>: the curve heads to an empty point, and $f(x_0)$ does not exist;</li><li><strong>moved point</strong>: the curve heads to an empty point, but $f(x_0)$ is drawn elsewhere;</li><li><strong>jump or blow-up</strong>: the two sides do not arrive at the same place, or go to infinity.</li></ul>`,
      R`<p>الطرق الثلاث لعدم الاتصال في $x_0$ على تمثيل مبياني:</p><ul><li><strong>ثقب</strong>: يتجه المنحنى نحو نقطة فارغة و $f(x_0)$ غير موجودة؛</li><li><strong>نقطة منقولة</strong>: يتجه المنحنى نحو نقطة فارغة لكن $f(x_0)$ مرسومة في مكان آخر؛</li><li><strong>قفزة أو انفجار</strong>: الجهتان لا تصلان إلى نفس المكان أو تذهبان نحو اللانهاية.</li></ul>`,
      R`<p>الطرق الثلاثة باش تكون discontinue فـ $x_0$، فالمبيان:</p><ul><li><strong>ثقبة</strong>: المنحنى غادي لنقطة خاوية، و $f(x_0)$ ما كايناش؛</li><li><strong>نقطة محولة</strong>: المنحنى غادي لنقطة خاوية، ولكن $f(x_0)$ مرسومة فبلاصة أخرى؛</li><li><strong>نقزة ولا انفجار</strong>: جوج الجهات ما كيوصلوش لنفس البلاصة، ولا كيمشيو للا نهاية.</li></ul>`),
  ];

  C.k4.alt = [
    A('example',
      R`<p>$f(x)=2x+1$ si $x\lt1$, $f(x)=x^2+b$ si $x\ge1$. Pour quel $b$ est-elle continue en $1$ ?</p><ul><li>à gauche : $\lim\limits_{x\to1^-}(2x+1)=3$ ;</li><li>valeur et droite : $f(1)=\lim\limits_{x\to1^+}f(x)=1+b$ ;</li><li>continuité $\iff1+b=3\iff b=2$.</li></ul>`,
      R`<p>$f(x)=2x+1$ if $x\lt1$, $f(x)=x^2+b$ if $x\ge1$. For which $b$ is it continuous at $1$?</p><ul><li>left: $\lim\limits_{x\to1^-}(2x+1)=3$;</li><li>value and right: $f(1)=\lim\limits_{x\to1^+}f(x)=1+b$;</li><li>continuity $\iff1+b=3\iff b=2$.</li></ul>`,
      R`<p>$f(x)=2x+1$ إذا كان $x\lt1$ و $f(x)=x^2+b$ إذا كان $x\ge1$. لأي قيمة لـ $b$ تكون متصلة في $1$؟</p><ul><li>على اليسار: $\lim\limits_{x\to1^-}(2x+1)=3$؛</li><li>القيمة واليمين: $f(1)=\lim\limits_{x\to1^+}f(x)=1+b$؛</li><li>الاتصال $\iff1+b=3\iff b=2$.</li></ul>`,
      R`<p>$f(x)=2x+1$ إلا $x\lt1$، $f(x)=x^2+b$ إلا $x\ge1$. شحال خاص $b$ باش تكون continue فـ $1$؟</p><ul><li>على اليسار: $\lim\limits_{x\to1^-}(2x+1)=3$؛</li><li>القيمة واليمين: $f(1)=\lim\limits_{x\to1^+}f(x)=1+b$؛</li><li>continue $\iff1+b=3\iff b=2$.</li></ul>`),
    A('steps',
      R`<p>Fonction définie par morceaux, en $x_0$ :</p><ol><li>repérer quelle formule contient $x_0$ (signe $\le$ ou $\ge$) : elle donne $f(x_0)$ ;</li><li>calculer la limite à gauche avec la formule de gauche ;</li><li>calculer la limite à droite avec la formule de droite ;</li><li>comparer les trois nombres : tous égaux ⇔ continue.</li></ol>`,
      R`<p>Piecewise function, at $x_0$:</p><ol><li>find which formula contains $x_0$ (sign $\le$ or $\ge$): it gives $f(x_0)$;</li><li>compute the left limit with the left formula;</li><li>compute the right limit with the right formula;</li><li>compare the three numbers: all equal ⇔ continuous.</li></ol>`,
      R`<p>دالة معرفة بأجزاء عند $x_0$:</p><ol><li>حدد الصيغة التي تحتوي $x_0$ (الرمز $\le$ أو $\ge$): تعطي $f(x_0)$؛</li><li>احسب النهاية على اليسار بصيغة اليسار؛</li><li>احسب النهاية على اليمين بصيغة اليمين؛</li><li>قارن الأعداد الثلاثة: كلها متساوية ⇔ متصلة.</li></ol>`,
      R`<p>دالة معرفة بأجزاء، فـ $x_0$:</p><ol><li>شوف أي صيغة فيها $x_0$ (العلامة $\le$ ولا $\ge$): هي اللي كتعطي $f(x_0)$؛</li><li>حسب النهاية على اليسار بالصيغة ديال اليسار؛</li><li>حسب النهاية على اليمين بالصيغة ديال اليمين؛</li><li>قارن الثلاثة د الأعداد: كلهم متساويين ⇔ continue.</li></ol>`),
  ];

  C.k5.alt = [
    A('example',
      R`<p>$f(x)=\dfrac{\sin x}{x}$ sur $\mathbb R^*$ : la limite en $0$ vaut $1$, finie. Le prolongement est $g(x)=\frac{\sin x}{x}$ si $x\neq0$, $g(0)=1$.</p><p>À l’inverse, $\frac{|x|}{x}$ vaut $-1$ à gauche et $1$ à droite de $0$ : aucun prolongement. Et $\frac1x$ explose : aucun non plus.</p>`,
      R`<p>$f(x)=\dfrac{\sin x}{x}$ on $\mathbb R^*$: the limit at $0$ is $1$, finite. The extension is $g(x)=\frac{\sin x}{x}$ if $x\neq0$, $g(0)=1$.</p><p>By contrast, $\frac{|x|}{x}$ is $-1$ left of $0$ and $1$ right of it: no extension. And $\frac1x$ blows up: none either.</p>`,
      R`<p>$f(x)=\dfrac{\sin x}{x}$ على $\mathbb R^*$: النهاية في $0$ تساوي $1$، منتهية. التمديد هو $g(x)=\frac{\sin x}{x}$ إذا كان $x\neq0$ و $g(0)=1$.</p><p>بالعكس، $\frac{|x|}{x}$ تساوي $-1$ على يسار $0$ و $1$ على يمينه: لا تمديد. و $\frac1x$ تنفجر: لا تمديد أيضا.</p>`,
      R`<p>$f(x)=\dfrac{\sin x}{x}$ على $\mathbb R^*$: النهاية فـ $0$ هي $1$، منتهية. Le prolongement هو $g(x)=\frac{\sin x}{x}$ إلا $x\neq0$، $g(0)=1$.</p><p>بالعكس، $\frac{|x|}{x}$ كتساوي $-1$ على اليسار ديال $0$ و $1$ على اليمين: حتى prolongement. و $\frac1x$ كتفرقع: حتى هي لا.</p>`),
    A('visual',
      R`<p>Sur le graphe de $f$, en $x_0$ il y a un petit cercle vide : la courbe y arrive des deux côtés, mais le point manque.</p><p>Prolonger par continuité, c’est <strong>colorier ce cercle</strong> : on ajoute exactement le point $(x_0,l)$ où la courbe arrive. Si les deux côtés n’arrivent pas au même cercle, il n’y a rien à colorier.</p>`,
      R`<p>On the graph of $f$, at $x_0$ there is a small empty circle: the curve reaches it from both sides, but the point is missing.</p><p>Extending by continuity means <strong>filling in that circle</strong>: we add exactly the point $(x_0,l)$ the curve arrives at. If the two sides do not reach the same circle, there is nothing to fill.</p>`,
      R`<p>على منحنى $f$ توجد في $x_0$ دائرة صغيرة فارغة: يصلها المنحنى من الجهتين لكن النقطة ناقصة.</p><p>التمديد بالاتصال هو <strong>تلوين هذه الدائرة</strong>: نضيف بالضبط النقطة $(x_0,l)$ التي يصل إليها المنحنى. إذا لم تصل الجهتان إلى نفس الدائرة فلا شيء يُلوَّن.</p>`,
      R`<p>فالمنحنى ديال $f$، فـ $x_0$ كاينة دويرة صغيرة خاوية: المنحنى كيوصل ليها من جوج الجهات، ولكن النقطة ناقصة.</p><p>Le prolongement par continuité هو <strong>تعمر هاد الدويرة</strong>: كنزيدو بالضبط النقطة $(x_0,l)$ فين كيوصل المنحنى. إلا جوج الجهات ما وصلوش لنفس الدويرة، ما كاين ما يتعمر.</p>`),
  ];

  C.k6.alt = [
    A('example',
      R`<p>$f(x)=\dfrac{\sqrt x}{x-1}$ :</p><ul><li>$\sqrt x$ continue sur $[0,+\infty[$ ;</li><li>$x-1$ continue sur $\mathbb R$, nulle seulement en $1$ ;</li><li>donc $f$ est continue sur $[0,1[$ et sur $]1,+\infty[$.</li></ul><p>On écrit deux intervalles : « continue sur $[0,+\infty[\setminus\{1\}$ » n’est pas un intervalle.</p>`,
      R`<p>$f(x)=\dfrac{\sqrt x}{x-1}$:</p><ul><li>$\sqrt x$ is continuous on $[0,+\infty[$;</li><li>$x-1$ is continuous on $\mathbb R$, zero only at $1$;</li><li>so $f$ is continuous on $[0,1[$ and on $]1,+\infty[$.</li></ul><p>Write two intervals: “$[0,+\infty[\setminus\{1\}$” is not an interval.</p>`,
      R`<p>$f(x)=\dfrac{\sqrt x}{x-1}$:</p><ul><li>$\sqrt x$ متصلة على $[0,+\infty[$؛</li><li>$x-1$ متصلة على $\mathbb R$ ولا تنعدم إلا في $1$؛</li><li>إذن $f$ متصلة على $[0,1[$ وعلى $]1,+\infty[$.</li></ul><p>نكتب مجالين: «$[0,+\infty[\setminus\{1\}$» ليس مجالا.</p>`,
      R`<p>$f(x)=\dfrac{\sqrt x}{x-1}$:</p><ul><li>$\sqrt x$ continue على $[0,+\infty[$؛</li><li>$x-1$ continue على $\mathbb R$، كتنعدم غير فـ $1$؛</li><li>إذن $f$ continue على $[0,1[$ وعلى $]1,+\infty[$.</li></ul><p>كنكتبو جوج intervalles: "$[0,+\infty[\setminus\{1\}$" ماشي intervalle.</p>`),
    A('steps',
      R`<p>Prouver « $f$ continue sur $I$ » sans epsilon :</p><ol><li>décomposer $f$ en briques connues (polynômes, $\sin$, $\cos$, $\sqrt{\ }$…) ;</li><li>vérifier que chaque brique est continue là où on l’utilise ;</li><li>pour chaque quotient : le dénominateur ne s’annule pas sur $I$ ;</li><li>pour chaque racine : ce qui est dessous est $\ge0$ sur $I$ ;</li><li>conclure par les opérations sur les fonctions continues.</li></ol>`,
      R`<p>Proving “$f$ continuous on $I$” without epsilon:</p><ol><li>break $f$ into known bricks (polynomials, $\sin$, $\cos$, $\sqrt{\ }$…);</li><li>check each brick is continuous where it is used;</li><li>for each quotient: the denominator does not vanish on $I$;</li><li>for each root: what is under it is $\ge0$ on $I$;</li><li>conclude by the operations on continuous functions.</li></ol>`,
      R`<p>إثبات «$f$ متصلة على $I$» دون إبسيلون:</p><ol><li>فكك $f$ إلى لبنات معروفة (حدوديات، $\sin$، $\cos$، $\sqrt{\ }$…)؛</li><li>تحقق أن كل لبنة متصلة حيث تُستعمل؛</li><li>لكل خارج: المقام لا ينعدم على $I$؛</li><li>لكل جذر: ما تحته $\ge0$ على $I$؛</li><li>استنتج بالعمليات على الدوال المتصلة.</li></ol>`,
      R`<p>نبرهنو "$f$ continue على $I$" بلا epsilon:</p><ol><li>فكك $f$ لحجرات معروفة (حدوديات، $\sin$، $\cos$، $\sqrt{\ }$…)؛</li><li>تأكد بلي كل حجرة continue فين كتستعملها؛</li><li>لكل خارج: المقام ما كينعدمش على $I$؛</li><li>لكل جذر: اللي تحتو $\ge0$ على $I$؛</li><li>استنتج بالعمليات على الدوال continues.</li></ol>`),
  ];

  C.k7.alt = [
    A('example',
      R`<p>$\lim\limits_{x\to+\infty}\sqrt{\dfrac{4x+1}{x+3}}$ : l’intérieur tend vers $4$, et $\sqrt{\ }$ est continue en $4$, donc la limite vaut $\sqrt4=2$.</p><p>Continuité de $\sqrt{x^2-1}$ : $x^2-1$ est continue sur $\mathbb R$ et positive sur $]-\infty,-1]$ et $[1,+\infty[$ ; $\sqrt{\ }$ est continue sur $[0,+\infty[$ ; donc la composée est continue sur chacun de ces deux intervalles.</p>`,
      R`<p>$\lim\limits_{x\to+\infty}\sqrt{\dfrac{4x+1}{x+3}}$: the inside tends to $4$, and $\sqrt{\ }$ is continuous at $4$, so the limit is $\sqrt4=2$.</p><p>Continuity of $\sqrt{x^2-1}$: $x^2-1$ is continuous on $\mathbb R$ and non-negative on $]-\infty,-1]$ and $[1,+\infty[$; $\sqrt{\ }$ is continuous on $[0,+\infty[$; so the composite is continuous on each of those two intervals.</p>`,
      R`<p>$\lim\limits_{x\to+\infty}\sqrt{\dfrac{4x+1}{x+3}}$: ما بالداخل يؤول إلى $4$ و $\sqrt{\ }$ متصلة في $4$، إذن النهاية $\sqrt4=2$.</p><p>اتصال $\sqrt{x^2-1}$: $x^2-1$ متصلة على $\mathbb R$ وموجبة على $]-\infty,-1]$ و $[1,+\infty[$؛ و $\sqrt{\ }$ متصلة على $[0,+\infty[$؛ إذن المركبة متصلة على كل من المجالين.</p>`,
      R`<p>$\lim\limits_{x\to+\infty}\sqrt{\dfrac{4x+1}{x+3}}$: اللي داخل كيؤول لـ $4$، و $\sqrt{\ }$ continue فـ $4$، إذن النهاية $\sqrt4=2$.</p><p>La continuité ديال $\sqrt{x^2-1}$: $x^2-1$ continue على $\mathbb R$ وموجبة على $]-\infty,-1]$ و $[1,+\infty[$؛ $\sqrt{\ }$ continue على $[0,+\infty[$؛ إذن المركبة continue على كل واحد من جوج intervalles.</p>`),
    A('proof',
      R`<p>Pourquoi la composée est continue (idée de la preuve) : on veut $g(f(x))$ proche de $g(f(x_0))$ à $\varepsilon$ près.</p><ol><li>$g$ continue en $f(x_0)$ : il existe $\beta$ tel que $|y-f(x_0)|\lt\beta\Rightarrow|g(y)-g(f(x_0))|\lt\varepsilon$ ;</li><li>$f$ continue en $x_0$, utilisée avec la tolérance $\beta$ : il existe $\alpha$ tel que $|x-x_0|\lt\alpha\Rightarrow|f(x)-f(x_0)|\lt\beta$ ;</li><li>on enchaîne : $|x-x_0|\lt\alpha\Rightarrow|g(f(x))-g(f(x_0))|\lt\varepsilon$.</li></ol>`,
      R`<p>Why the composite is continuous (proof idea): we want $g(f(x))$ within $\varepsilon$ of $g(f(x_0))$.</p><ol><li>$g$ continuous at $f(x_0)$: there is $\beta$ with $|y-f(x_0)|\lt\beta\Rightarrow|g(y)-g(f(x_0))|\lt\varepsilon$;</li><li>$f$ continuous at $x_0$, used with tolerance $\beta$: there is $\alpha$ with $|x-x_0|\lt\alpha\Rightarrow|f(x)-f(x_0)|\lt\beta$;</li><li>chain them: $|x-x_0|\lt\alpha\Rightarrow|g(f(x))-g(f(x_0))|\lt\varepsilon$.</li></ol>`,
      R`<p>لماذا المركبة متصلة (فكرة البرهان): نريد $g(f(x))$ قريبة من $g(f(x_0))$ بأقل من $\varepsilon$.</p><ol><li>$g$ متصلة في $f(x_0)$: يوجد $\beta$ بحيث $|y-f(x_0)|\lt\beta\Rightarrow|g(y)-g(f(x_0))|\lt\varepsilon$؛</li><li>$f$ متصلة في $x_0$، نستعملها بالتسامح $\beta$: يوجد $\alpha$ بحيث $|x-x_0|\lt\alpha\Rightarrow|f(x)-f(x_0)|\lt\beta$؛</li><li>نربط: $|x-x_0|\lt\alpha\Rightarrow|g(f(x))-g(f(x_0))|\lt\varepsilon$.</li></ol>`,
      R`<p>علاش المركبة continue (فكرة البرهان): بغينا $g(f(x))$ قريبة من $g(f(x_0))$ بأقل من $\varepsilon$.</p><ol><li>$g$ continue فـ $f(x_0)$: كاين $\beta$ بحيث $|y-f(x_0)|\lt\beta\Rightarrow|g(y)-g(f(x_0))|\lt\varepsilon$؛</li><li>$f$ continue فـ $x_0$، كنستعملوها بـ la tolérance $\beta$: كاين $\alpha$ بحيث $|x-x_0|\lt\alpha\Rightarrow|f(x)-f(x_0)|\lt\beta$؛</li><li>كنربطو: $|x-x_0|\lt\alpha\Rightarrow|g(f(x))-g(f(x_0))|\lt\varepsilon$.</li></ol>`),
  ];

  C.k8.alt = [
    A('example',
      R`<p>$f(x)=(x-1)^2-1$ sur $[0,3]$ : $f(0)=0$ et $f(3)=3$, mais le minimum est atteint en $1$ : $f(1)=-1$.</p><p>Donc $f([0,3])=[-1,3]$, et non $[0,3]$. Lire seulement les bornes aurait oublié la vallée.</p>`,
      R`<p>$f(x)=(x-1)^2-1$ on $[0,3]$: $f(0)=0$ and $f(3)=3$, but the minimum is reached at $1$: $f(1)=-1$.</p><p>So $f([0,3])=[-1,3]$, not $[0,3]$. Reading only the endpoints would have missed the valley.</p>`,
      R`<p>$f(x)=(x-1)^2-1$ على $[0,3]$: $f(0)=0$ و $f(3)=3$، لكن القيمة الدنيا تُبلغ في $1$: $f(1)=-1$.</p><p>إذن $f([0,3])=[-1,3]$ وليس $[0,3]$. قراءة الطرفين فقط كانت ستنسى الوادي.</p>`,
      R`<p>$f(x)=(x-1)^2-1$ على $[0,3]$: $f(0)=0$ و $f(3)=3$، ولكن الأصغر كيتوصل فـ $1$: $f(1)=-1$.</p><p>إذن $f([0,3])=[-1,3]$، ماشي $[0,3]$. كون قريتي غير الأطراف كون نسيتي الوادي.</p>`),
    A('visual',
      R`<p>Pour lire $f([a,b])$ sur un graphe : regarde seulement la partie de la courbe au-dessus de $[a,b]$. Trace une droite horizontale par son point le plus bas, une autre par son point le plus haut.</p><p>L’image est exactement l’intervalle vertical entre ces deux droites : la courbe, continue, passe par toutes les hauteurs intermédiaires.</p>`,
      R`<p>To read $f([a,b])$ on a graph: look only at the part of the curve above $[a,b]$. Draw a horizontal line through its lowest point, another through its highest point.</p><p>The image is exactly the vertical interval between these two lines: the continuous curve passes through every height in between.</p>`,
      R`<p>لقراءة $f([a,b])$ على تمثيل مبياني: انظر فقط إلى جزء المنحنى فوق $[a,b]$. ارسم مستقيما أفقيا من أدنى نقطة فيه وآخر من أعلى نقطة.</p><p>الصورة هي بالضبط المجال العمودي بين المستقيمين: المنحنى المتصل يمر بكل الارتفاعات بينهما.</p>`,
      R`<p>باش تقرا $f([a,b])$ فالمبيان: شوف غير الجزء ديال المنحنى اللي فوق $[a,b]$. رسم مستقيم أفقي من أهبط نقطة فيه، وآخر من أعلى نقطة.</p><p>الصورة هي بالضبط l’intervalle العمودي بين هاد جوج المستقيمات: المنحنى continue كيدوز من كاع العلوات اللي بيناتهم.</p>`),
  ];

  C.k9.alt = [
    A('example',
      R`<p>$f(x)=\frac1x$, continue et strictement <strong>décroissante</strong> sur $]0,+\infty[$ :</p><ul><li>$f(]0,1])=\left[f(1),\lim\limits_{0^+}f\right[=[1,+\infty[$ ;</li><li>$f([1,4[)=\left]\lim\limits_{4^-}f,f(1)\right]=\left]\frac14,1\right]$.</li></ul><p>Bornes échangées, et le crochet suit la borne : $1$ fermé (atteint), $4$ ouvert (limite).</p>`,
      R`<p>$f(x)=\frac1x$, continuous and strictly <strong>decreasing</strong> on $]0,+\infty[$:</p><ul><li>$f(]0,1])=\left[f(1),\lim\limits_{0^+}f\right[=[1,+\infty[$;</li><li>$f([1,4[)=\left]\lim\limits_{4^-}f,f(1)\right]=\left]\frac14,1\right]$.</li></ul><p>Endpoints swapped, and the bracket follows its endpoint: $1$ closed (reached), $4$ open (limit).</p>`,
      R`<p>$f(x)=\frac1x$ متصلة و<strong>تناقصية</strong> قطعا على $]0,+\infty[$:</p><ul><li>$f(]0,1])=\left[f(1),\lim\limits_{0^+}f\right[=[1,+\infty[$؛</li><li>$f([1,4[)=\left]\lim\limits_{4^-}f,f(1)\right]=\left]\frac14,1\right]$.</li></ul><p>الطرفان متبادلان، والمعقوف يتبع طرفه: $1$ مغلق (مبلوغ) و $4$ مفتوح (نهاية).</p>`,
      R`<p>$f(x)=\frac1x$، continue و strictement <strong>décroissante</strong> على $]0,+\infty[$:</p><ul><li>$f(]0,1])=\left[f(1),\lim\limits_{0^+}f\right[=[1,+\infty[$؛</li><li>$f([1,4[)=\left]\lim\limits_{4^-}f,f(1)\right]=\left]\frac14,1\right]$.</li></ul><p>الأطراف تبدلو، والمعقوف كيتبع الطرف ديالو: $1$ مسدود (كيتوصل)، $4$ مفتوح (نهاية).</p>`),
    A('steps',
      R`<p>Calculer $f(I)$ :</p><ol><li>vérifier que $f$ est continue sur $I$ ;</li><li>trouver son sens de variation ; si elle change de sens, couper $I$ à l’extremum ;</li><li>pour chaque borne de $I$ : fermée → calculer $f$ ; ouverte ou infinie → calculer la limite ;</li><li>croissante : même ordre ; décroissante : ordre inversé ;</li><li>réunir les morceaux si on a coupé.</li></ol>`,
      R`<p>Computing $f(I)$:</p><ol><li>check $f$ is continuous on $I$;</li><li>find its direction of variation; if it changes, cut $I$ at the extremum;</li><li>for each endpoint of $I$: closed → compute $f$; open or infinite → compute the limit;</li><li>increasing: same order; decreasing: reversed order;</li><li>join the pieces if you cut.</li></ol>`,
      R`<p>حساب $f(I)$:</p><ol><li>تحقق أن $f$ متصلة على $I$؛</li><li>حدد منحى تغيرها؛ وإذا تغير فاقطع $I$ عند القيمة القصوى؛</li><li>لكل طرف من $I$: مغلق ← احسب $f$؛ مفتوح أو لانهائي ← احسب النهاية؛</li><li>تزايدية: نفس الترتيب؛ تناقصية: ترتيب معكوس؛</li><li>اجمع الأجزاء إذا قطعت.</li></ol>`,
      R`<p>نحسبو $f(I)$:</p><ol><li>تأكد بلي $f$ continue على $I$؛</li><li>لقى الاتجاه ديال التغير؛ إلا تبدل، قطع $I$ فـ l’extremum؛</li><li>لكل طرف ديال $I$: مسدود ← حسب $f$؛ مفتوح ولا لا نهائي ← حسب النهاية؛</li><li>croissante: نفس الترتيب؛ décroissante: ترتيب مقلوب؛</li><li>جمع الأجزاء إلا قطعتي.</li></ol>`),
  ];

  C.k10.alt = [
    A('example',
      R`<p>$x^3+x-1=0$ sur $[0,1]$ : $f$ continue, strictement croissante (somme de deux fonctions croissantes), $f(0)=-1\lt0$, $f(1)=1>0$. Une solution unique $\alpha$.</p><p>Dichotomie : $f(0{,}5)=-0{,}375\lt0$ → $\alpha\in]0{,}5;1[$ ; $f(0{,}75)\approx0{,}17>0$ → $\alpha\in]0{,}5;0{,}75[$. Deux étapes, amplitude $\frac14$.</p>`,
      R`<p>$x^3+x-1=0$ on $[0,1]$: $f$ continuous, strictly increasing (sum of two increasing functions), $f(0)=-1\lt0$, $f(1)=1>0$. A unique solution $\alpha$.</p><p>Bisection: $f(0.5)=-0.375\lt0$ → $\alpha\in]0.5;1[$; $f(0.75)\approx0.17>0$ → $\alpha\in]0.5;0.75[$. Two steps, width $\frac14$.</p>`,
      R`<p>$x^3+x-1=0$ على $[0,1]$: $f$ متصلة وتزايدية قطعا (مجموع دالتين تزايديتين) و $f(0)=-1\lt0$ و $f(1)=1>0$. حل وحيد $\alpha$.</p><p>التفرع الثنائي: $f(0{,}5)=-0{,}375\lt0$ ← $\alpha\in]0{,}5;1[$؛ $f(0{,}75)\approx0{,}17>0$ ← $\alpha\in]0{,}5;0{,}75[$. مرحلتان، السعة $\frac14$.</p>`,
      R`<p>$x^3+x-1=0$ على $[0,1]$: $f$ continue، strictement croissante (مجموع جوج دوال croissantes)، $f(0)=-1\lt0$، $f(1)=1>0$. حل وحيد $\alpha$.</p><p>La dichotomie: $f(0{,}5)=-0{,}375\lt0$ ← $\alpha\in]0{,}5;1[$؛ $f(0{,}75)\approx0{,}17>0$ ← $\alpha\in]0{,}5;0{,}75[$. جوج مراحل، السعة $\frac14$.</p>`),
    A('visual',
      R`<p>Trace la droite horizontale $y=k$. Si la courbe continue part d’un point sous cette droite (en $a$) et finit au-dessus (en $b$), elle doit la <strong>couper</strong> : chaque point de coupure donne un $c$ avec $f(c)=k$.</p><p>Si la courbe ne fait que monter, elle ne peut couper la droite qu’une fois : c’est l’unicité.</p>`,
      R`<p>Draw the horizontal line $y=k$. If the continuous curve starts below it (at $a$) and ends above it (at $b$), it must <strong>cross</strong> it: each crossing gives a $c$ with $f(c)=k$.</p><p>If the curve only goes up, it can cross the line only once: that is uniqueness.</p>`,
      R`<p>ارسم المستقيم الأفقي $y=k$. إذا انطلق المنحنى المتصل من نقطة تحته (عند $a$) وانتهى فوقه (عند $b$) فلا بد أن <strong>يقطعه</strong>: كل نقطة تقاطع تعطي $c$ بحيث $f(c)=k$.</p><p>وإذا كان المنحنى صاعدا فقط فلا يقطع المستقيم إلا مرة واحدة: هذه هي الوحدانية.</p>`,
      R`<p>رسم المستقيم الأفقي $y=k$. إلا المنحنى continue بدا من نقطة تحتو (فـ $a$) وسالا فوقو (فـ $b$)، بالضرورة غادي <strong>يقطعو</strong>: كل نقطة تقاطع كتعطي $c$ بحيث $f(c)=k$.</p><p>وإلا المنحنى غير طالع، ما يقدرش يقطع المستقيم غير مرة وحدة: هادي هي الوحدانية.</p>`),
  ];

  C.k11.alt = [
    A('example',
      R`<p>$f(x)=2x+3$ sur $\mathbb R$ : continue, strictement croissante, $J=\mathbb R$. On résout $y=2x+3$ : $x=\frac{y-3}{2}$. Donc $f^{-1}(x)=\frac{x-3}{2}$.</p><p>Contrôle : $f\left(f^{-1}(x)\right)=2\cdot\frac{x-3}{2}+3=x$ ✓. Et ce n’est pas $\frac{1}{2x+3}$.</p>`,
      R`<p>$f(x)=2x+3$ on $\mathbb R$: continuous, strictly increasing, $J=\mathbb R$. Solve $y=2x+3$: $x=\frac{y-3}{2}$. So $f^{-1}(x)=\frac{x-3}{2}$.</p><p>Check: $f\left(f^{-1}(x)\right)=2\cdot\frac{x-3}{2}+3=x$ ✓. And it is not $\frac{1}{2x+3}$.</p>`,
      R`<p>$f(x)=2x+3$ على $\mathbb R$: متصلة وتزايدية قطعا و $J=\mathbb R$. نحل $y=2x+3$: $x=\frac{y-3}{2}$. إذن $f^{-1}(x)=\frac{x-3}{2}$.</p><p>تحقق: $f\left(f^{-1}(x)\right)=2\cdot\frac{x-3}{2}+3=x$ ✓. وهي ليست $\frac{1}{2x+3}$.</p>`,
      R`<p>$f(x)=2x+3$ على $\mathbb R$: continue، strictement croissante، $J=\mathbb R$. كنحلو $y=2x+3$: $x=\frac{y-3}{2}$. إذن $f^{-1}(x)=\frac{x-3}{2}$.</p><p>التحقق: $f\left(f^{-1}(x)\right)=2\cdot\frac{x-3}{2}+3=x$ ✓. وماشي هي $\frac{1}{2x+3}$.</p>`),
    A('visual',
      R`<p>Si le point $(a,b)$ est sur $\mathcal C_f$, alors $f(a)=b$, donc $f^{-1}(b)=a$ : le point $(b,a)$ est sur $\mathcal C_{f^{-1}}$.</p><p>Échanger les coordonnées, c’est faire la symétrie par rapport à $y=x$. Plie la feuille le long de cette diagonale : les deux courbes se superposent.</p>`,
      R`<p>If the point $(a,b)$ is on $\mathcal C_f$, then $f(a)=b$, so $f^{-1}(b)=a$: the point $(b,a)$ is on $\mathcal C_{f^{-1}}$.</p><p>Swapping coordinates is the reflection in $y=x$. Fold the sheet along that diagonal: the two curves overlap.</p>`,
      R`<p>إذا كانت النقطة $(a,b)$ على $\mathcal C_f$ فإن $f(a)=b$، إذن $f^{-1}(b)=a$: النقطة $(b,a)$ على $\mathcal C_{f^{-1}}$.</p><p>تبادل الإحداثيات هو التماثل بالنسبة لـ $y=x$. اطو الورقة على هذا القطر: ينطبق المنحنيان.</p>`,
      R`<p>إلا النقطة $(a,b)$ على $\mathcal C_f$، إذن $f(a)=b$، يعني $f^{-1}(b)=a$: النقطة $(b,a)$ على $\mathcal C_{f^{-1}}$.</p><p>تبدل الإحداثيات هو التماثل بالنسبة لـ $y=x$. طوي الورقة على هاد القطر: جوج المنحنيات كيطابقو.</p>`),
  ];

  C.k12.alt = [
    A('example',
      R`<p>$\arctan\left(\tan\frac{3\pi}{4}\right)$ n’est pas $\frac{3\pi}{4}$ : $\tan\frac{3\pi}{4}=-1$, et l’angle de $\left]-\frac\pi2,\frac\pi2\right[$ dont la tangente vaut $-1$ est $-\frac\pi4$.</p><p>Donc $\arctan\left(\tan\frac{3\pi}{4}\right)=-\frac{\pi}{4}$. La simplification n’est permise que si l’angle est déjà dans la fenêtre.</p>`,
      R`<p>$\arctan\left(\tan\frac{3\pi}{4}\right)$ is not $\frac{3\pi}{4}$: $\tan\frac{3\pi}{4}=-1$, and the angle in $\left]-\frac\pi2,\frac\pi2\right[$ with tangent $-1$ is $-\frac\pi4$.</p><p>So $\arctan\left(\tan\frac{3\pi}{4}\right)=-\frac{\pi}{4}$. Simplifying is allowed only if the angle is already in the window.</p>`,
      R`<p>$\arctan\left(\tan\frac{3\pi}{4}\right)$ ليست $\frac{3\pi}{4}$: $\tan\frac{3\pi}{4}=-1$، والزاوية من $\left]-\frac\pi2,\frac\pi2\right[$ التي ظلها $-1$ هي $-\frac\pi4$.</p><p>إذن $\arctan\left(\tan\frac{3\pi}{4}\right)=-\frac{\pi}{4}$. التبسيط مسموح فقط إذا كانت الزاوية داخل النافذة.</p>`,
      R`<p>$\arctan\left(\tan\frac{3\pi}{4}\right)$ ماشي هي $\frac{3\pi}{4}$: $\tan\frac{3\pi}{4}=-1$، والزاوية من $\left]-\frac\pi2,\frac\pi2\right[$ اللي la tangente ديالها $-1$ هي $-\frac\pi4$.</p><p>إذن $\arctan\left(\tan\frac{3\pi}{4}\right)=-\frac{\pi}{4}$. التبسيط مسموح غير إلا كانت الزاوية ديجا داخل الشرجم.</p>`),
    A('visual',
      R`<p>Le graphe de $\arctan$ est celui de $\tan$ (sur $\left]-\frac\pi2,\frac\pi2\right[$) retourné par rapport à $y=x$. Les asymptotes verticales $x=\pm\frac\pi2$ de $\tan$ deviennent les asymptotes <strong>horizontales</strong> $y=\pm\frac\pi2$ de $\arctan$.</p><p>La courbe monte toujours, passe par l’origine avec une pente $1$, et reste coincée entre ces deux droites.</p>`,
      R`<p>The graph of $\arctan$ is that of $\tan$ (on $\left]-\frac\pi2,\frac\pi2\right[$) reflected in $y=x$. The vertical asymptotes $x=\pm\frac\pi2$ of $\tan$ become the <strong>horizontal</strong> asymptotes $y=\pm\frac\pi2$ of $\arctan$.</p><p>The curve always rises, goes through the origin with slope $1$, and stays trapped between those two lines.</p>`,
      R`<p>منحنى $\arctan$ هو منحنى $\tan$ (على $\left]-\frac\pi2,\frac\pi2\right[$) مقلوبا بالنسبة لـ $y=x$. المقاربات العمودية $x=\pm\frac\pi2$ لـ $\tan$ تصبح المقاربات <strong>الأفقية</strong> $y=\pm\frac\pi2$ لـ $\arctan$.</p><p>يصعد المنحنى دائما ويمر بالأصل بميل $1$ ويبقى محصورا بين المستقيمين.</p>`,
      R`<p>المنحنى ديال $\arctan$ هو ديال $\tan$ (على $\left]-\frac\pi2,\frac\pi2\right[$) مقلوب بالنسبة لـ $y=x$. Les asymptotes العموديين $x=\pm\frac\pi2$ ديال $\tan$ كيوليو asymptotes <strong>أفقيين</strong> $y=\pm\frac\pi2$ ديال $\arctan$.</p><p>المنحنى ديما طالع، كيدوز من الأصل بميل $1$، وكيبقى محصور بين هاد جوج المستقيمات.</p>`),
  ];

  C.k13.alt = [
    A('example',
      R`<p>Calculs avec les racines $n$-ièmes :</p><ul><li>$\sqrt[3]{54}=\sqrt[3]{27\times2}=3\sqrt[3]2$ ;</li><li>$8^{2/3}=\left(\sqrt[3]8\right)^2=2^2=4$ ;</li><li>$x^3=-27$ : $n$ impair, $x=-\sqrt[3]{27}=-3$ ;</li><li>$x^4=-16$ : $n$ pair et $a\lt0$, aucune solution.</li></ul>`,
      R`<p>Computations with $n$-th roots:</p><ul><li>$\sqrt[3]{54}=\sqrt[3]{27\times2}=3\sqrt[3]2$;</li><li>$8^{2/3}=\left(\sqrt[3]8\right)^2=2^2=4$;</li><li>$x^3=-27$: $n$ odd, $x=-\sqrt[3]{27}=-3$;</li><li>$x^4=-16$: $n$ even and $a\lt0$, no solution.</li></ul>`,
      R`<p>حسابات بالجذور النونية:</p><ul><li>$\sqrt[3]{54}=\sqrt[3]{27\times2}=3\sqrt[3]2$؛</li><li>$8^{2/3}=\left(\sqrt[3]8\right)^2=2^2=4$؛</li><li>$x^3=-27$: $n$ فردي، $x=-\sqrt[3]{27}=-3$؛</li><li>$x^4=-16$: $n$ زوجي و $a\lt0$، لا حل.</li></ul>`,
      R`<p>حسابات بالجذور النونية:</p><ul><li>$\sqrt[3]{54}=\sqrt[3]{27\times2}=3\sqrt[3]2$؛</li><li>$8^{2/3}=\left(\sqrt[3]8\right)^2=2^2=4$؛</li><li>$x^3=-27$: $n$ فردي، $x=-\sqrt[3]{27}=-3$؛</li><li>$x^4=-16$: $n$ زوجي و $a\lt0$، حتى حل.</li></ul>`),
    A('proof',
      R`<p>L’outil « conjugué cubique » en action : $\lim\limits_{x\to+\infty}\left(\sqrt[3]{x+1}-\sqrt[3]{x}\right)$ est une forme $\infty-\infty$. Avec $A=x+1$, $B=x$ :</p><p>$$\sqrt[3]{x+1}-\sqrt[3]{x}=\frac{1}{\sqrt[3]{(x+1)^2}+\sqrt[3]{x(x+1)}+\sqrt[3]{x^2}}.$$</p><p>Le dénominateur tend vers $+\infty$, donc la limite vaut $0$.</p>`,
      R`<p>The “cubic conjugate” tool in action: $\lim\limits_{x\to+\infty}\left(\sqrt[3]{x+1}-\sqrt[3]{x}\right)$ is an $\infty-\infty$ form. With $A=x+1$, $B=x$:</p><p>$$\sqrt[3]{x+1}-\sqrt[3]{x}=\frac{1}{\sqrt[3]{(x+1)^2}+\sqrt[3]{x(x+1)}+\sqrt[3]{x^2}}.$$</p><p>The denominator tends to $+\infty$, so the limit is $0$.</p>`,
      R`<p>أداة «المرافق المكعب» في التطبيق: $\lim\limits_{x\to+\infty}\left(\sqrt[3]{x+1}-\sqrt[3]{x}\right)$ شكل $\infty-\infty$. مع $A=x+1$ و $B=x$:</p><p>$$\sqrt[3]{x+1}-\sqrt[3]{x}=\frac{1}{\sqrt[3]{(x+1)^2}+\sqrt[3]{x(x+1)}+\sqrt[3]{x^2}}.$$</p><p>المقام يؤول إلى $+\infty$، إذن النهاية $0$.</p>`,
      R`<p>الأداة ديال "المرافق المكعب" فالخدمة: $\lim\limits_{x\to+\infty}\left(\sqrt[3]{x+1}-\sqrt[3]{x}\right)$ شكل $\infty-\infty$. مع $A=x+1$، $B=x$:</p><p>$$\sqrt[3]{x+1}-\sqrt[3]{x}=\frac{1}{\sqrt[3]{(x+1)^2}+\sqrt[3]{x(x+1)}+\sqrt[3]{x^2}}.$$</p><p>المقام كيؤول لـ $+\infty$، إذن النهاية $0$.</p>`),
  ];
})();
