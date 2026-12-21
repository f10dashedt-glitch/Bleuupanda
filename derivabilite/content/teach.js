/* Dérivabilité: "explain it differently". Two prepared alternatives per concept, each with an
   approach different from the scientific page and from the simple version (which uses everyday
   pictures). Written in advance, not generated; examples are invented and none solves a course
   exercise. */
(function () {
  'use strict';
  const C = window.SUITES.concepts, R = String.raw;
  const A = (kind, fr, en, ar, ary) => ({ kind, text: { fr, en, ar, ary } });

  C.d1.alt = [
    A('example',
      R`<p>Deux taux d’accroissement simplifiés :</p><ul><li>$x^2$ en $3$ : $\dfrac{x^2-9}{x-3}=x+3\to6$, donc $f'(3)=6$ ;</li><li>$\sqrt x$ en $4$ : $\dfrac{\sqrt x-2}{x-4}=\dfrac{1}{\sqrt x+2}\to\dfrac14$ (on a utilisé $x-4=(\sqrt x-2)(\sqrt x+2)$).</li></ul>`,
      R`<p>Two simplified rates of change:</p><ul><li>$x^2$ at $3$: $\dfrac{x^2-9}{x-3}=x+3\to6$, so $f'(3)=6$;</li><li>$\sqrt x$ at $4$: $\dfrac{\sqrt x-2}{x-4}=\dfrac{1}{\sqrt x+2}\to\dfrac14$ (using $x-4=(\sqrt x-2)(\sqrt x+2)$).</li></ul>`,
      R`<p>معدلا تغير مبسطان:</p><ul><li>$x^2$ في $3$: $\dfrac{x^2-9}{x-3}=x+3\to6$، إذن $f'(3)=6$؛</li><li>$\sqrt x$ في $4$: $\dfrac{\sqrt x-2}{x-4}=\dfrac{1}{\sqrt x+2}\to\dfrac14$ (استعملنا $x-4=(\sqrt x-2)(\sqrt x+2)$).</li></ul>`,
      R`<p>جوج taux d’accroissement مبسطين:</p><ul><li>$x^2$ فـ $3$: $\dfrac{x^2-9}{x-3}=x+3\to6$، إذن $f'(3)=6$؛</li><li>$\sqrt x$ فـ $4$: $\dfrac{\sqrt x-2}{x-4}=\dfrac{1}{\sqrt x+2}\to\dfrac14$ (استعملنا $x-4=(\sqrt x-2)(\sqrt x+2)$).</li></ul>`),
    A('visual',
      R`<p>Le taux $\frac{f(x)-f(x_0)}{x-x_0}$ est la pente de la <strong>sécante</strong> qui relie $\big(x_0,f(x_0)\big)$ à $\big(x,f(x)\big)$.</p><p>Fais glisser le second point vers le premier : la sécante pivote autour de $\big(x_0,f(x_0)\big)$ et se stabilise sur une position limite. La pente de cette position, c’est $f'(x_0)$.</p>`,
      R`<p>The rate $\frac{f(x)-f(x_0)}{x-x_0}$ is the slope of the <strong>secant</strong> joining $\big(x_0,f(x_0)\big)$ to $\big(x,f(x)\big)$.</p><p>Slide the second point towards the first: the secant pivots around $\big(x_0,f(x_0)\big)$ and settles into a limit position. The slope of that position is $f'(x_0)$.</p>`,
      R`<p>المعدل $\frac{f(x)-f(x_0)}{x-x_0}$ هو ميل <strong>القاطع</strong> الذي يربط $\big(x_0,f(x_0)\big)$ بـ $\big(x,f(x)\big)$.</p><p>حرّك النقطة الثانية نحو الأولى: يدور القاطع حول $\big(x_0,f(x_0)\big)$ ويستقر في وضعية حدية. ميل هذه الوضعية هو $f'(x_0)$.</p>`,
      R`<p>Le taux $\frac{f(x)-f(x_0)}{x-x_0}$ هو الميل ديال <strong>القاطع</strong> اللي كيربط $\big(x_0,f(x_0)\big)$ بـ $\big(x,f(x)\big)$.</p><p>زلق النقطة الثانية نحو اللولة: القاطع كيدور حول $\big(x_0,f(x_0)\big)$ وكيستقر فوضعية حدية. الميل ديال هاد الوضعية هو $f'(x_0)$.</p>`),
  ];

  C.d2.alt = [
    A('example',
      R`<p>$f(x)=x^2-x$ en $x_0=2$ : $f(2)=2$, $f'(x)=2x-1$, $f'(2)=3$. Tangente : $y=3(x-2)+2=3x-4$.</p><p>Approximation : $f(2{,}01)\approx2+0{,}01\times3=2{,}03$. Valeur exacte : $2{,}0301$. L’erreur ($0{,}0001$) est bien plus petite que le pas $0{,}01$.</p>`,
      R`<p>$f(x)=x^2-x$ at $x_0=2$: $f(2)=2$, $f'(x)=2x-1$, $f'(2)=3$. Tangent: $y=3(x-2)+2=3x-4$.</p><p>Approximation: $f(2.01)\approx2+0.01\times3=2.03$. Exact value: $2.0301$. The error ($0.0001$) is far smaller than the step $0.01$.</p>`,
      R`<p>$f(x)=x^2-x$ في $x_0=2$: $f(2)=2$ و $f'(x)=2x-1$ و $f'(2)=3$. المماس: $y=3(x-2)+2=3x-4$.</p><p>التقريب: $f(2{,}01)\approx2+0{,}01\times3=2{,}03$. القيمة المضبوطة: $2{,}0301$. الخطأ ($0{,}0001$) أصغر بكثير من الخطوة $0{,}01$.</p>`,
      R`<p>$f(x)=x^2-x$ فـ $x_0=2$: $f(2)=2$، $f'(x)=2x-1$، $f'(2)=3$. المماس: $y=3(x-2)+2=3x-4$.</p><p>التقريب: $f(2{,}01)\approx2+0{,}01\times3=2{,}03$. القيمة المضبوطة: $2{,}0301$. الخطأ ($0{,}0001$) صغير بزاف من الخطوة $0{,}01$.</p>`),
    A('steps',
      R`<p>Tangentes horizontales de $f(x)=x^3-3x$ :</p><ol><li>dériver : $f'(x)=3x^2-3$ ;</li><li>résoudre $f'(x)=0$ : $x=1$ ou $x=-1$ ;</li><li>calculer les ordonnées : $f(1)=-2$, $f(-1)=2$ ;</li><li>écrire : $y=-2$ et $y=2$.</li></ol>`,
      R`<p>Horizontal tangents of $f(x)=x^3-3x$:</p><ol><li>differentiate: $f'(x)=3x^2-3$;</li><li>solve $f'(x)=0$: $x=1$ or $x=-1$;</li><li>compute the ordinates: $f(1)=-2$, $f(-1)=2$;</li><li>write: $y=-2$ and $y=2$.</li></ol>`,
      R`<p>المماسات الأفقية لـ $f(x)=x^3-3x$:</p><ol><li>اشتق: $f'(x)=3x^2-3$؛</li><li>حل $f'(x)=0$: $x=1$ أو $x=-1$؛</li><li>احسب الأراتيب: $f(1)=-2$ و $f(-1)=2$؛</li><li>اكتب: $y=-2$ و $y=2$.</li></ol>`,
      R`<p>المماسات الأفقية ديال $f(x)=x^3-3x$:</p><ol><li>اشتق: $f'(x)=3x^2-3$؛</li><li>حل $f'(x)=0$: $x=1$ ولا $x=-1$؛</li><li>حسب الأراتيب: $f(1)=-2$، $f(-1)=2$؛</li><li>كتب: $y=-2$ و $y=2$.</li></ol>`),
  ];

  C.d3.alt = [
    A('example',
      R`<p>$f(x)=x^2$ si $x\le1$, $f(x)=2x-1$ si $x>1$ ; $f(1)=1$.</p><ul><li>à gauche : $\dfrac{x^2-1}{x-1}=x+1\to2$ ;</li><li>à droite : $\dfrac{(2x-1)-1}{x-1}=2\to2$ ;</li><li>égales : $f$ est dérivable en $1$ et $f'(1)=2$.</li></ul><p>À l’inverse, $|x-2|$ en $2$ donne $1$ à droite et $-1$ à gauche : pas dérivable.</p>`,
      R`<p>$f(x)=x^2$ if $x\le1$, $f(x)=2x-1$ if $x>1$; $f(1)=1$.</p><ul><li>left: $\dfrac{x^2-1}{x-1}=x+1\to2$;</li><li>right: $\dfrac{(2x-1)-1}{x-1}=2\to2$;</li><li>equal: $f$ is differentiable at $1$ and $f'(1)=2$.</li></ul><p>By contrast, $|x-2|$ at $2$ gives $1$ on the right and $-1$ on the left: not differentiable.</p>`,
      R`<p>$f(x)=x^2$ إذا كان $x\le1$ و $f(x)=2x-1$ إذا كان $x>1$؛ $f(1)=1$.</p><ul><li>على اليسار: $\dfrac{x^2-1}{x-1}=x+1\to2$؛</li><li>على اليمين: $\dfrac{(2x-1)-1}{x-1}=2\to2$؛</li><li>متساويان: $f$ قابلة للاشتقاق في $1$ و $f'(1)=2$.</li></ul><p>بالعكس، $|x-2|$ في $2$ تعطي $1$ على اليمين و $-1$ على اليسار: غير قابلة للاشتقاق.</p>`,
      R`<p>$f(x)=x^2$ إلا $x\le1$، $f(x)=2x-1$ إلا $x>1$؛ $f(1)=1$.</p><ul><li>على اليسار: $\dfrac{x^2-1}{x-1}=x+1\to2$؛</li><li>على اليمين: $\dfrac{(2x-1)-1}{x-1}=2\to2$؛</li><li>متساويين: $f$ dérivable فـ $1$ و $f'(1)=2$.</li></ul><p>بالعكس، $|x-2|$ فـ $2$ كتعطي $1$ على اليمين و $-1$ على اليسار: ماشي dérivable.</p>`),
    A('visual',
      R`<p>Chaque nombre dérivé à gauche ou à droite donne une <strong>demi-tangente</strong> : une demi-droite qui part du point.</p><ul><li>les deux demi-tangentes forment une seule droite : dérivable ;</li><li>elles font un angle : <strong>point anguleux</strong> ;</li><li>une demi-tangente est verticale (taux infini) : pas de nombre dérivé de ce côté.</li></ul>`,
      R`<p>Each left or right derivative gives a <strong>half-tangent</strong>: a half-line starting at the point.</p><ul><li>the two half-tangents form a single line: differentiable;</li><li>they make an angle: <strong>corner point</strong>;</li><li>one half-tangent is vertical (infinite rate): no derivative on that side.</li></ul>`,
      R`<p>كل عدد مشتق على اليسار أو على اليمين يعطي <strong>نصف مماس</strong>: نصف مستقيم ينطلق من النقطة.</p><ul><li>نصفا المماس يكوّنان مستقيما واحدا: قابلة للاشتقاق؛</li><li>يكوّنان زاوية: <strong>نقطة مزواة</strong>؛</li><li>نصف مماس عمودي (معدل لانهائي): لا عدد مشتق من تلك الجهة.</li></ul>`,
      R`<p>كل nombre dérivé à gauche ولا à droite كيعطي <strong>نص مماس</strong>: نص مستقيم كيبدا من النقطة.</p><ul><li>جوج أنصاف المماس كيديرو مستقيم واحد: dérivable؛</li><li>كيديرو زاوية: <strong>point anguleux</strong>؛</li><li>نص مماس عمودي (taux لا نهائي): ما كاينش nombre dérivé من ديك الجهة.</li></ul>`),
  ];

  C.d4.alt = [
    A('example',
      R`<p>$f(x)=x+1$ si $x\lt0$, $f(x)=x^2$ si $x\ge0$. Est-elle dérivable en $0$ ?</p><p>Inutile de calculer un taux : $\lim\limits_{x\to0^-}f(x)=1\neq f(0)=0$. Pas continue, donc pas dérivable. Une ligne suffit.</p>`,
      R`<p>$f(x)=x+1$ if $x\lt0$, $f(x)=x^2$ if $x\ge0$. Is it differentiable at $0$?</p><p>No need for a rate: $\lim\limits_{x\to0^-}f(x)=1\neq f(0)=0$. Not continuous, so not differentiable. One line is enough.</p>`,
      R`<p>$f(x)=x+1$ إذا كان $x\lt0$ و $f(x)=x^2$ إذا كان $x\ge0$. هل هي قابلة للاشتقاق في $0$؟</p><p>لا داعي لحساب معدل: $\lim\limits_{x\to0^-}f(x)=1\neq f(0)=0$. غير متصلة إذن غير قابلة للاشتقاق. يكفي سطر واحد.</p>`,
      R`<p>$f(x)=x+1$ إلا $x\lt0$، $f(x)=x^2$ إلا $x\ge0$. واش dérivable فـ $0$؟</p><p>ما محتاجش تحسب taux: $\lim\limits_{x\to0^-}f(x)=1\neq f(0)=0$. ماشي continue، إذن ماشي dérivable. سطر واحد كافي.</p>`),
    A('visual',
      R`<p>Trois graphes en $x_0$ :</p><ul><li><strong>courbe coupée</strong> (saut) : ni continue ni dérivable ;</li><li><strong>courbe d’un seul tenant avec un coin</strong> ou une tangente verticale : continue mais pas dérivable ;</li><li><strong>courbe lisse</strong> : continue et dérivable.</li></ul><p>Il n’existe pas de quatrième cas « dérivable mais coupée ».</p>`,
      R`<p>Three graphs at $x_0$:</p><ul><li><strong>broken curve</strong> (jump): neither continuous nor differentiable;</li><li><strong>unbroken curve with a corner</strong> or a vertical tangent: continuous but not differentiable;</li><li><strong>smooth curve</strong>: continuous and differentiable.</li></ul><p>There is no fourth case “differentiable but broken”.</p>`,
      R`<p>ثلاثة تمثيلات في $x_0$:</p><ul><li><strong>منحنى مقطوع</strong> (قفزة): لا متصل ولا قابل للاشتقاق؛</li><li><strong>منحنى متصل فيه زاوية</strong> أو مماس عمودي: متصل لكن غير قابل للاشتقاق؛</li><li><strong>منحنى أملس</strong>: متصل وقابل للاشتقاق.</li></ul><p>لا توجد حالة رابعة «قابل للاشتقاق لكنه مقطوع».</p>`,
      R`<p>ثلاثة د المنحنيات فـ $x_0$:</p><ul><li><strong>منحنى مقطوع</strong> (نقزة): لا continue لا dérivable؛</li><li><strong>منحنى طرف واحد فيه كوع</strong> ولا مماس عمودي: continue ولكن ماشي dérivable؛</li><li><strong>منحنى مملس</strong>: continue و dérivable.</li></ul><p>ما كايناش حالة رابعة "dérivable ولكن مقطوع".</p>`),
  ];

  C.d5.alt = [
    A('example',
      R`<p>Produit et quotient :</p><ul><li>$\left(x^2\sin x\right)'=2x\sin x+x^2\cos x$ ;</li><li>$\left(\dfrac{x+1}{x-1}\right)'=\dfrac{1\cdot(x-1)-(x+1)\cdot1}{(x-1)^2}=\dfrac{-2}{(x-1)^2}$ sur chaque intervalle de $\mathbb R\setminus\{1\}$.</li></ul>`,
      R`<p>Product and quotient:</p><ul><li>$\left(x^2\sin x\right)'=2x\sin x+x^2\cos x$;</li><li>$\left(\dfrac{x+1}{x-1}\right)'=\dfrac{1\cdot(x-1)-(x+1)\cdot1}{(x-1)^2}=\dfrac{-2}{(x-1)^2}$ on each interval of $\mathbb R\setminus\{1\}$.</li></ul>`,
      R`<p>جداء وخارج:</p><ul><li>$\left(x^2\sin x\right)'=2x\sin x+x^2\cos x$؛</li><li>$\left(\dfrac{x+1}{x-1}\right)'=\dfrac{1\cdot(x-1)-(x+1)\cdot1}{(x-1)^2}=\dfrac{-2}{(x-1)^2}$ على كل مجال من $\mathbb R\setminus\{1\}$.</li></ul>`,
      R`<p>جداء وخارج:</p><ul><li>$\left(x^2\sin x\right)'=2x\sin x+x^2\cos x$؛</li><li>$\left(\dfrac{x+1}{x-1}\right)'=\dfrac{1\cdot(x-1)-(x+1)\cdot1}{(x-1)^2}=\dfrac{-2}{(x-1)^2}$ على كل intervalle من $\mathbb R\setminus\{1\}$.</li></ul>`),
    A('steps',
      R`<p>Dériver une expression compliquée :</p><ol><li>donner le domaine où l’on dérive (pas de dénominateur nul, racine d’un nombre $>0$) ;</li><li>repérer l’opération <strong>principale</strong> (somme, produit, quotient, puissance) ;</li><li>appliquer sa règle, en notant à part $u$, $v$, $u'$, $v'$ ;</li><li>simplifier, surtout le numérateur d’un quotient, pour en étudier le signe.</li></ol>`,
      R`<p>Differentiating a complicated expression:</p><ol><li>state the domain where you differentiate (no zero denominator, root of a number $>0$);</li><li>spot the <strong>main</strong> operation (sum, product, quotient, power);</li><li>apply its rule, writing $u$, $v$, $u'$, $v'$ separately;</li><li>simplify, especially a quotient’s numerator, to study its sign.</li></ol>`,
      R`<p>اشتقاق تعبير معقد:</p><ol><li>حدد المجال الذي نشتق فيه (لا مقام منعدم، جذر لعدد $>0$)؛</li><li>حدد العملية <strong>الرئيسية</strong> (مجموع، جداء، خارج، قوة)؛</li><li>طبق قاعدتها مع كتابة $u$ و $v$ و $u'$ و $v'$ جانبا؛</li><li>بسّط، خاصة بسط الخارج، لدراسة إشارته.</li></ol>`,
      R`<p>نشتقو تعبير معقد:</p><ol><li>عطي المجال فين كتشتق (ما كاينش مقام صفر، جذر ديال عدد $>0$)؛</li><li>عرف العملية <strong>الرئيسية</strong> (مجموع، جداء، خارج، قوة)؛</li><li>طبق القاعدة ديالها، وكتب على جنب $u$، $v$، $u'$، $v'$؛</li><li>بسط، خصوصا البسط ديال الخارج، باش تدرس الإشارة ديالو.</li></ol>`),
  ];

  C.d6.alt = [
    A('example',
      R`<p>Trois composées :</p><ul><li>$\left(\sqrt{x^2+1}\right)'=\dfrac{2x}{2\sqrt{x^2+1}}=\dfrac{x}{\sqrt{x^2+1}}$ ;</li><li>$\left(\cos(3x^2)\right)'=-6x\sin(3x^2)$ ;</li><li>$\left((2x+1)^5\right)'=5\times2\times(2x+1)^4=10(2x+1)^4$.</li></ul>`,
      R`<p>Three composites:</p><ul><li>$\left(\sqrt{x^2+1}\right)'=\dfrac{2x}{2\sqrt{x^2+1}}=\dfrac{x}{\sqrt{x^2+1}}$;</li><li>$\left(\cos(3x^2)\right)'=-6x\sin(3x^2)$;</li><li>$\left((2x+1)^5\right)'=5\times2\times(2x+1)^4=10(2x+1)^4$.</li></ul>`,
      R`<p>ثلاث دوال مركبة:</p><ul><li>$\left(\sqrt{x^2+1}\right)'=\dfrac{2x}{2\sqrt{x^2+1}}=\dfrac{x}{\sqrt{x^2+1}}$؛</li><li>$\left(\cos(3x^2)\right)'=-6x\sin(3x^2)$؛</li><li>$\left((2x+1)^5\right)'=5\times2\times(2x+1)^4=10(2x+1)^4$.</li></ul>`,
      R`<p>ثلاثة د الدوال المركبة:</p><ul><li>$\left(\sqrt{x^2+1}\right)'=\dfrac{2x}{2\sqrt{x^2+1}}=\dfrac{x}{\sqrt{x^2+1}}$؛</li><li>$\left(\cos(3x^2)\right)'=-6x\sin(3x^2)$؛</li><li>$\left((2x+1)^5\right)'=5\times2\times(2x+1)^4=10(2x+1)^4$.</li></ul>`),
    A('steps',
      R`<p>La méthode des deux étiquettes :</p><ol><li>entoure ce qui est « dedans » et appelle-le $u$ ;</li><li>écris la fonction « dehors » $g$ avec $u$ à la place : $g(u)$ ;</li><li>dérive $g$ comme d’habitude, mais garde $u$ dedans : $g'(u)$ ;</li><li>multiplie par $u'$ ;</li><li>remplace $u$ par son expression.</li></ol>`,
      R`<p>The two-label method:</p><ol><li>circle what is “inside” and call it $u$;</li><li>write the “outside” function $g$ with $u$ instead: $g(u)$;</li><li>differentiate $g$ as usual, but keep $u$ inside: $g'(u)$;</li><li>multiply by $u'$;</li><li>replace $u$ by its expression.</li></ol>`,
      R`<p>طريقة الملصقين:</p><ol><li>أحط ما هو «في الداخل» وسمّه $u$؛</li><li>اكتب الدالة «الخارجية» $g$ مع $u$ مكانه: $g(u)$؛</li><li>اشتق $g$ كالعادة مع الإبقاء على $u$ في الداخل: $g'(u)$؛</li><li>اضرب في $u'$؛</li><li>عوّض $u$ بتعبيره.</li></ol>`,
      R`<p>الطريقة ديال جوج الإتيكيتات:</p><ol><li>دور على اللي "داخل" وسميه $u$؛</li><li>كتب الدالة "اللي برا" $g$ مع $u$ فبلاصتو: $g(u)$؛</li><li>اشتق $g$ عادي، ولكن خلي $u$ داخل: $g'(u)$؛</li><li>ضرب فـ $u'$؛</li><li>بدل $u$ بالتعبير ديالو.</li></ol>`),
  ];

  C.d7.alt = [
    A('example',
      R`<p>$f(x)=x^3+x$ est continue, strictement croissante sur $\mathbb R$. Calculons $\left(f^{-1}\right)'(2)$ sans connaître $f^{-1}$ :</p><ul><li>$f(x_0)=2$ donne $x_0=1$ ;</li><li>$f'(x)=3x^2+1$, donc $f'(1)=4\neq0$ ;</li><li>$\left(f^{-1}\right)'(2)=\frac14$.</li></ul><p>Le piège serait de calculer $f'(2)=13$.</p>`,
      R`<p>$f(x)=x^3+x$ is continuous, strictly increasing on $\mathbb R$. Let us compute $\left(f^{-1}\right)'(2)$ without knowing $f^{-1}$:</p><ul><li>$f(x_0)=2$ gives $x_0=1$;</li><li>$f'(x)=3x^2+1$, so $f'(1)=4\neq0$;</li><li>$\left(f^{-1}\right)'(2)=\frac14$.</li></ul><p>The trap would be to compute $f'(2)=13$.</p>`,
      R`<p>$f(x)=x^3+x$ متصلة وتزايدية قطعا على $\mathbb R$. لنحسب $\left(f^{-1}\right)'(2)$ دون معرفة $f^{-1}$:</p><ul><li>$f(x_0)=2$ تعطي $x_0=1$؛</li><li>$f'(x)=3x^2+1$ إذن $f'(1)=4\neq0$؛</li><li>$\left(f^{-1}\right)'(2)=\frac14$.</li></ul><p>الفخ هو حساب $f'(2)=13$.</p>`,
      R`<p>$f(x)=x^3+x$ continue و strictement croissante على $\mathbb R$. نحسبو $\left(f^{-1}\right)'(2)$ بلا ما نعرفو $f^{-1}$:</p><ul><li>$f(x_0)=2$ كتعطي $x_0=1$؛</li><li>$f'(x)=3x^2+1$، إذن $f'(1)=4\neq0$؛</li><li>$\left(f^{-1}\right)'(2)=\frac14$.</li></ul><p>الفخ هو تحسب $f'(2)=13$.</p>`),
    A('proof',
      R`<p>D’où vient $\frac{1}{f'(x_0)}$ ? Pour tout $y\in J$ : $f\big(f^{-1}(y)\big)=y$. Si l’on admet que $f^{-1}$ est dérivable, on dérive les deux membres avec la règle de la composée :</p><p>$$f'\big(f^{-1}(y)\big)\times\left(f^{-1}\right)'(y)=1 .$$</p><p>En $y_0$, $f^{-1}(y_0)=x_0$, d’où $\left(f^{-1}\right)'(y_0)=\frac{1}{f'(x_0)}$. Cette ligne montre aussi pourquoi il faut $f'(x_0)\neq0$.</p>`,
      R`<p>Where does $\frac{1}{f'(x_0)}$ come from? For all $y\in J$: $f\big(f^{-1}(y)\big)=y$. Assuming $f^{-1}$ is differentiable, differentiate both sides with the chain rule:</p><p>$$f'\big(f^{-1}(y)\big)\times\left(f^{-1}\right)'(y)=1 .$$</p><p>At $y_0$, $f^{-1}(y_0)=x_0$, so $\left(f^{-1}\right)'(y_0)=\frac{1}{f'(x_0)}$. The same line shows why $f'(x_0)\neq0$ is needed.</p>`,
      R`<p>من أين يأتي $\frac{1}{f'(x_0)}$؟ لكل $y\in J$: $f\big(f^{-1}(y)\big)=y$. إذا قبلنا أن $f^{-1}$ قابلة للاشتقاق نشتق الطرفين بقاعدة المركبة:</p><p>$$f'\big(f^{-1}(y)\big)\times\left(f^{-1}\right)'(y)=1 .$$</p><p>عند $y_0$ لدينا $f^{-1}(y_0)=x_0$، إذن $\left(f^{-1}\right)'(y_0)=\frac{1}{f'(x_0)}$. ويبين نفس السطر لماذا يلزم $f'(x_0)\neq0$.</p>`,
      R`<p>منين جات $\frac{1}{f'(x_0)}$؟ لكل $y\in J$: $f\big(f^{-1}(y)\big)=y$. إلا قبلنا بلي $f^{-1}$ dérivable، كنشتقو جوج الأطراف بقاعدة الدالة المركبة:</p><p>$$f'\big(f^{-1}(y)\big)\times\left(f^{-1}\right)'(y)=1 .$$</p><p>فـ $y_0$، $f^{-1}(y_0)=x_0$، إذن $\left(f^{-1}\right)'(y_0)=\frac{1}{f'(x_0)}$. ونفس السطر كيبين علاش خاص $f'(x_0)\neq0$.</p>`),
  ];

  C.d8.alt = [
    A('example',
      R`<p>Deux dérivées avec $u'$ :</p><ul><li>$\left(\arctan(2x)\right)'=\dfrac{2}{1+4x^2}$ sur $\mathbb R$ ;</li><li>$\left(\sqrt[3]{x^2+1}\right)'=\dfrac{2x}{3\left(\sqrt[3]{x^2+1}\right)^2}$ sur $\mathbb R$ (car $x^2+1>0$).</li></ul>`,
      R`<p>Two derivatives with $u'$:</p><ul><li>$\left(\arctan(2x)\right)'=\dfrac{2}{1+4x^2}$ on $\mathbb R$;</li><li>$\left(\sqrt[3]{x^2+1}\right)'=\dfrac{2x}{3\left(\sqrt[3]{x^2+1}\right)^2}$ on $\mathbb R$ (since $x^2+1>0$).</li></ul>`,
      R`<p>مشتقتان مع $u'$:</p><ul><li>$\left(\arctan(2x)\right)'=\dfrac{2}{1+4x^2}$ على $\mathbb R$؛</li><li>$\left(\sqrt[3]{x^2+1}\right)'=\dfrac{2x}{3\left(\sqrt[3]{x^2+1}\right)^2}$ على $\mathbb R$ (لأن $x^2+1>0$).</li></ul>`,
      R`<p>جوج مشتقات مع $u'$:</p><ul><li>$\left(\arctan(2x)\right)'=\dfrac{2}{1+4x^2}$ على $\mathbb R$؛</li><li>$\left(\sqrt[3]{x^2+1}\right)'=\dfrac{2x}{3\left(\sqrt[3]{x^2+1}\right)^2}$ على $\mathbb R$ (حيت $x^2+1>0$).</li></ul>`),
    A('steps',
      R`<p>Dériver une racine $n$-ième ou une puissance rationnelle :</p><ol><li>réécrire en puissance : $\sqrt[n]{u}=u^{1/n}$, $\frac{1}{\sqrt u}=u^{-1/2}$ ;</li><li>vérifier $u>0$ sur l’intervalle ;</li><li>appliquer $(u^r)'=r\,u'\,u^{r-1}$ ;</li><li>revenir à l’écriture avec racines si l’énoncé le demande.</li></ol>`,
      R`<p>Differentiating an $n$-th root or a rational power:</p><ol><li>rewrite as a power: $\sqrt[n]{u}=u^{1/n}$, $\frac{1}{\sqrt u}=u^{-1/2}$;</li><li>check $u>0$ on the interval;</li><li>apply $(u^r)'=r\,u'\,u^{r-1}$;</li><li>go back to root notation if the question asks.</li></ol>`,
      R`<p>اشتقاق جذر نوني أو قوة جذرية:</p><ol><li>أعد الكتابة كقوة: $\sqrt[n]{u}=u^{1/n}$ و $\frac{1}{\sqrt u}=u^{-1/2}$؛</li><li>تحقق أن $u>0$ على المجال؛</li><li>طبق $(u^r)'=r\,u'\,u^{r-1}$؛</li><li>عد إلى الكتابة بالجذور إذا طلب النص ذلك.</li></ol>`,
      R`<p>نشتقو جذر نوني ولا قوة جذرية:</p><ol><li>عاود كتب على شكل قوة: $\sqrt[n]{u}=u^{1/n}$، $\frac{1}{\sqrt u}=u^{-1/2}$؛</li><li>تأكد بلي $u>0$ على l’intervalle؛</li><li>طبق $(u^r)'=r\,u'\,u^{r-1}$؛</li><li>رجع للكتابة بالجذور إلا طلبها التمرين.</li></ol>`),
  ];

  C.d9.alt = [
    A('example',
      R`<p>$f(x)=x^2-4x+1$ sur $[0,4]$ : continue, dérivable, et $f(0)=f(4)=1$. Rolle annonce un $c\in]0,4[$ avec $f'(c)=0$.</p><p>Ici on peut le trouver : $f'(c)=2c-4=0$ donne $c=2$, le sommet de la parabole. En général, Rolle donne l’existence sans calcul.</p>`,
      R`<p>$f(x)=x^2-4x+1$ on $[0,4]$: continuous, differentiable, and $f(0)=f(4)=1$. Rolle promises a $c\in]0,4[$ with $f'(c)=0$.</p><p>Here we can find it: $f'(c)=2c-4=0$ gives $c=2$, the vertex of the parabola. In general Rolle gives existence without computing.</p>`,
      R`<p>$f(x)=x^2-4x+1$ على $[0,4]$: متصلة وقابلة للاشتقاق و $f(0)=f(4)=1$. يضمن رول وجود $c\in]0,4[$ بحيث $f'(c)=0$.</p><p>هنا يمكن إيجاده: $f'(c)=2c-4=0$ تعطي $c=2$، رأس الشلجم. وعموما يعطي رول الوجود دون حساب.</p>`,
      R`<p>$f(x)=x^2-4x+1$ على $[0,4]$: continue، dérivable، و $f(0)=f(4)=1$. Rolle كيضمن $c\in]0,4[$ مع $f'(c)=0$.</p><p>هنا نقدرو نلقاوه: $f'(c)=2c-4=0$ كتعطي $c=2$، الراس ديال la parabole. وعموما، Rolle كيعطي الوجود بلا حساب.</p>`),
    A('proof',
      R`<p>Montrons que $x^3+x+1=0$ a <strong>au plus une</strong> solution. Supposons deux solutions $a\lt b$. Rolle s’applique à $f(x)=x^3+x+1$ sur $[a,b]$ et donne $c$ avec $f'(c)=0$.</p><p>Or $f'(x)=3x^2+1\ge1>0$ : contradiction. Il y a donc au plus une solution (et le TVI montre qu’il y en a une).</p>`,
      R`<p>Let us show $x^3+x+1=0$ has <strong>at most one</strong> solution. Suppose two solutions $a\lt b$. Rolle applies to $f(x)=x^3+x+1$ on $[a,b]$ and gives $c$ with $f'(c)=0$.</p><p>But $f'(x)=3x^2+1\ge1>0$: contradiction. So there is at most one solution (and the IVT shows there is one).</p>`,
      R`<p>لنبين أن $x^3+x+1=0$ لها <strong>حل واحد على الأكثر</strong>. نفترض حلين $a\lt b$. تنطبق مبرهنة رول على $f(x)=x^3+x+1$ في $[a,b]$ وتعطي $c$ بحيث $f'(c)=0$.</p><p>لكن $f'(x)=3x^2+1\ge1>0$: تناقض. إذن يوجد حل واحد على الأكثر (ومبرهنة القيم الوسيطية تبين وجوده).</p>`,
      R`<p>نبينو بلي $x^3+x+1=0$ عندها <strong>على الأكثر حل واحد</strong>. نفترضو جوج حلول $a\lt b$. Rolle كتطبق على $f(x)=x^3+x+1$ فـ $[a,b]$ وكتعطي $c$ مع $f'(c)=0$.</p><p>ولكن $f'(x)=3x^2+1\ge1>0$: تناقض. إذن كاين على الأكثر حل واحد (والـ TVI كيبين بلي كاين).</p>`),
  ];

  C.d10.alt = [
    A('example',
      R`<p>Encadrer $\sqrt{101}$ avec $f(x)=\sqrt x$ sur $[100,101]$. Ici $f'(x)=\frac{1}{2\sqrt x}$ et, sur cet intervalle, $\frac{1}{22}\le\frac{1}{2\sqrt{101}}\le f'(x)\le\frac{1}{20}$.</p><p>L’IAF donne $\frac{1}{22}\le\sqrt{101}-10\le\frac{1}{20}$, soit $10{,}045\le\sqrt{101}\le10{,}05$. (Valeur réelle : $10{,}0499\ldots$)</p>`,
      R`<p>Bounding $\sqrt{101}$ with $f(x)=\sqrt x$ on $[100,101]$. Here $f'(x)=\frac{1}{2\sqrt x}$ and, on this interval, $\frac{1}{22}\le\frac{1}{2\sqrt{101}}\le f'(x)\le\frac{1}{20}$.</p><p>The MVI gives $\frac{1}{22}\le\sqrt{101}-10\le\frac{1}{20}$, so $10.045\le\sqrt{101}\le10.05$. (True value: $10.0499\ldots$)</p>`,
      R`<p>تأطير $\sqrt{101}$ بـ $f(x)=\sqrt x$ على $[100,101]$. هنا $f'(x)=\frac{1}{2\sqrt x}$ وعلى هذا المجال $\frac{1}{22}\le\frac{1}{2\sqrt{101}}\le f'(x)\le\frac{1}{20}$.</p><p>متفاوتة التزايدات المنتهية تعطي $\frac{1}{22}\le\sqrt{101}-10\le\frac{1}{20}$، أي $10{,}045\le\sqrt{101}\le10{,}05$. (القيمة الحقيقية: $10{,}0499\ldots$)</p>`,
      R`<p>نأطرو $\sqrt{101}$ بـ $f(x)=\sqrt x$ على $[100,101]$. هنا $f'(x)=\frac{1}{2\sqrt x}$ و، على هاد l’intervalle، $\frac{1}{22}\le\frac{1}{2\sqrt{101}}\le f'(x)\le\frac{1}{20}$.</p><p>الـ IAF كتعطي $\frac{1}{22}\le\sqrt{101}-10\le\frac{1}{20}$، يعني $10{,}045\le\sqrt{101}\le10{,}05$. (القيمة الحقيقية: $10{,}0499\ldots$)</p>`),
    A('visual',
      R`<p>Trace la corde entre $A\big(a,f(a)\big)$ et $B\big(b,f(b)\big)$ ; sa pente est $\frac{f(b)-f(a)}{b-a}$. Fais glisser une règle parallèle à cette corde au-dessus de la courbe, puis descends-la.</p><p>Le premier point où elle touche la courbe (entre $a$ et $b$) est un point $c$ où la tangente a exactement la pente de la corde : $f'(c)=\frac{f(b)-f(a)}{b-a}$.</p>`,
      R`<p>Draw the chord between $A\big(a,f(a)\big)$ and $B\big(b,f(b)\big)$; its slope is $\frac{f(b)-f(a)}{b-a}$. Slide a ruler parallel to this chord above the curve, then lower it.</p><p>The first point where it touches the curve (between $a$ and $b$) is a point $c$ where the tangent has exactly the chord’s slope: $f'(c)=\frac{f(b)-f(a)}{b-a}$.</p>`,
      R`<p>ارسم الوتر بين $A\big(a,f(a)\big)$ و $B\big(b,f(b)\big)$؛ ميله $\frac{f(b)-f(a)}{b-a}$. حرّك مسطرة موازية لهذا الوتر فوق المنحنى ثم أنزلها.</p><p>أول نقطة تلمس فيها المنحنى (بين $a$ و $b$) هي نقطة $c$ يكون فيها للمماس بالضبط ميل الوتر: $f'(c)=\frac{f(b)-f(a)}{b-a}$.</p>`,
      R`<p>رسم الوتر بين $A\big(a,f(a)\big)$ و $B\big(b,f(b)\big)$؛ الميل ديالو $\frac{f(b)-f(a)}{b-a}$. زلق مسطرة موازية لهاد الوتر فوق المنحنى، ومن بعد هبطها.</p><p>أول نقطة فين كتلمس المنحنى (بين $a$ و $b$) هي نقطة $c$ فين المماس عندو بالضبط الميل ديال الوتر: $f'(c)=\frac{f(b)-f(a)}{b-a}$.</p>`),
  ];

  C.d11.alt = [
    A('example',
      R`<p>Montrons $\sin x\le x$ pour $x\ge0$. Posons $\varphi(x)=x-\sin x$ sur $[0,+\infty[$ :</p><ul><li>$\varphi'(x)=1-\cos x\ge0$, donc $\varphi$ est croissante ;</li><li>$\varphi(0)=0$ ;</li><li>donc $\varphi(x)\ge\varphi(0)=0$, c’est-à-dire $\sin x\le x$.</li></ul>`,
      R`<p>Let us show $\sin x\le x$ for $x\ge0$. Let $\varphi(x)=x-\sin x$ on $[0,+\infty[$:</p><ul><li>$\varphi'(x)=1-\cos x\ge0$, so $\varphi$ is increasing;</li><li>$\varphi(0)=0$;</li><li>so $\varphi(x)\ge\varphi(0)=0$, that is $\sin x\le x$.</li></ul>`,
      R`<p>لنبين $\sin x\le x$ لـ $x\ge0$. نضع $\varphi(x)=x-\sin x$ على $[0,+\infty[$:</p><ul><li>$\varphi'(x)=1-\cos x\ge0$ إذن $\varphi$ تزايدية؛</li><li>$\varphi(0)=0$؛</li><li>إذن $\varphi(x)\ge\varphi(0)=0$ أي $\sin x\le x$.</li></ul>`,
      R`<p>نبينو $\sin x\le x$ لـ $x\ge0$. نضعو $\varphi(x)=x-\sin x$ على $[0,+\infty[$:</p><ul><li>$\varphi'(x)=1-\cos x\ge0$، إذن $\varphi$ croissante؛</li><li>$\varphi(0)=0$؛</li><li>إذن $\varphi(x)\ge\varphi(0)=0$، يعني $\sin x\le x$.</li></ul>`),
    A('steps',
      R`<p>Le tableau de variations, dans l’ordre :</p><ol><li>domaine de dérivabilité, découpé en intervalles ;</li><li>$f'(x)$ factorisée au maximum ;</li><li>signe de chaque facteur, puis de $f'$ ;</li><li>flèches sur chaque intervalle ;</li><li>valeurs aux extremums et limites aux bornes ouvertes.</li></ol>`,
      R`<p>The variation table, in order:</p><ol><li>domain of differentiability, split into intervals;</li><li>$f'(x)$ factored as much as possible;</li><li>sign of each factor, then of $f'$;</li><li>arrows on each interval;</li><li>values at the extrema and limits at the open endpoints.</li></ol>`,
      R`<p>جدول التغيرات بالترتيب:</p><ol><li>مجال قابلية الاشتقاق مقسما إلى مجالات؛</li><li>$f'(x)$ معملة قدر الإمكان؛</li><li>إشارة كل عامل ثم إشارة $f'$؛</li><li>الأسهم على كل مجال؛</li><li>القيم عند القيم القصوى والنهايات عند الأطراف المفتوحة.</li></ol>`,
      R`<p>جدول التغيرات، بالترتيب:</p><ol><li>مجال الاشتقاق، مقسوم لـ intervalles؛</li><li>$f'(x)$ معملة قد ما يمكن؛</li><li>إشارة كل عامل، ومن بعد إشارة $f'$؛</li><li>الفليشات على كل intervalle؛</li><li>القيم فـ les extremums والنهايات فالأطراف المفتوحة.</li></ol>`),
  ];

  C.d12.alt = [
    A('example',
      R`<p><strong>Axe.</strong> $f(x)=x^2-4x+5$ : $f(4-x)=(4-x)^2-4(4-x)+5=x^2-4x+5=f(x)$, et $D_f=\mathbb R$ : la droite $x=2$ est un axe de symétrie.</p><p><strong>Centre.</strong> $g(x)=1+\frac{2}{x-1}$ : si $x\neq1$ alors $2-x\neq1$, et $g(2-x)+g(x)=1-\frac{2}{x-1}+1+\frac{2}{x-1}=2$ : $\Omega(1,1)$ est un centre de symétrie.</p>`,
      R`<p><strong>Axis.</strong> $f(x)=x^2-4x+5$: $f(4-x)=(4-x)^2-4(4-x)+5=x^2-4x+5=f(x)$, and $D_f=\mathbb R$: the line $x=2$ is an axis of symmetry.</p><p><strong>Centre.</strong> $g(x)=1+\frac{2}{x-1}$: if $x\neq1$ then $2-x\neq1$, and $g(2-x)+g(x)=1-\frac{2}{x-1}+1+\frac{2}{x-1}=2$: $\Omega(1,1)$ is a centre of symmetry.</p>`,
      R`<p><strong>محور.</strong> $f(x)=x^2-4x+5$: $f(4-x)=(4-x)^2-4(4-x)+5=x^2-4x+5=f(x)$ و $D_f=\mathbb R$: المستقيم $x=2$ محور تماثل.</p><p><strong>مركز.</strong> $g(x)=1+\frac{2}{x-1}$: إذا كان $x\neq1$ فإن $2-x\neq1$، و $g(2-x)+g(x)=1-\frac{2}{x-1}+1+\frac{2}{x-1}=2$: $\Omega(1,1)$ مركز تماثل.</p>`,
      R`<p><strong>محور.</strong> $f(x)=x^2-4x+5$: $f(4-x)=(4-x)^2-4(4-x)+5=x^2-4x+5=f(x)$، و $D_f=\mathbb R$: المستقيم $x=2$ محور تماثل.</p><p><strong>مركز.</strong> $g(x)=1+\frac{2}{x-1}$: إلا $x\neq1$ إذن $2-x\neq1$، و $g(2-x)+g(x)=1-\frac{2}{x-1}+1+\frac{2}{x-1}=2$: $\Omega(1,1)$ مركز تماثل.</p>`),
    A('steps',
      R`<p>Réduire le domaine d’étude, par exemple pour $f(x)=\cos(2x)$ :</p><ol><li>période : $\frac{2\pi}{2}=\pi$, on étudie sur un intervalle de longueur $\pi$, comme $\left[-\frac\pi2,\frac\pi2\right]$ ;</li><li>parité : $f$ est paire, on réduit à $\left[0,\frac\pi2\right]$ ;</li><li>on trace sur $\left[0,\frac\pi2\right]$, on complète par symétrie d’axe $(Oy)$, puis par translations de $\pi\,\vec i$.</li></ol>`,
      R`<p>Reducing the study domain, for example for $f(x)=\cos(2x)$:</p><ol><li>period: $\frac{2\pi}{2}=\pi$, study on an interval of length $\pi$, such as $\left[-\frac\pi2,\frac\pi2\right]$;</li><li>parity: $f$ is even, reduce to $\left[0,\frac\pi2\right]$;</li><li>draw on $\left[0,\frac\pi2\right]$, complete by symmetry in $(Oy)$, then by translations of $\pi\,\vec i$.</li></ol>`,
      R`<p>تقليص مجال الدراسة، مثلا لـ $f(x)=\cos(2x)$:</p><ol><li>الدور: $\frac{2\pi}{2}=\pi$، ندرس على مجال طوله $\pi$ مثل $\left[-\frac\pi2,\frac\pi2\right]$؛</li><li>الزوجية: $f$ زوجية، نقلص إلى $\left[0,\frac\pi2\right]$؛</li><li>نرسم على $\left[0,\frac\pi2\right]$ ونكمل بالتماثل بالنسبة لـ $(Oy)$ ثم بالإزاحات ذات المتجهة $\pi\,\vec i$.</li></ol>`,
      R`<p>نصغرو مجال الدراسة، مثلا لـ $f(x)=\cos(2x)$:</p><ol><li>الدور: $\frac{2\pi}{2}=\pi$، كندرسو على intervalle طولو $\pi$، بحال $\left[-\frac\pi2,\frac\pi2\right]$؛</li><li>الزوجية: $f$ زوجية، كنصغرو لـ $\left[0,\frac\pi2\right]$؛</li><li>كنرسمو على $\left[0,\frac\pi2\right]$، كنكملو بالتماثل بالنسبة لـ $(Oy)$، ومن بعد بالإزاحات ديال $\pi\,\vec i$.</li></ol>`),
  ];

  C.d13.alt = [
    A('example',
      R`<p><strong>Inflexion.</strong> $f(x)=x^3-3x$ : $f''(x)=6x$, négatif puis positif, nul en $0$. Donc $(0,0)$ est un point d’inflexion, $\mathcal C_f$ concave sur $]-\infty,0]$ et convexe sur $[0,+\infty[$.</p><p><strong>Asymptote.</strong> $g(x)=\frac{x^2+1}{x}=x+\frac1x$ : $\frac{g(x)}{x}\to1$ et $g(x)-x=\frac1x\to0$ en $+\infty$, donc $y=x$ est asymptote ; $\frac1x>0$ : la courbe est au-dessus.</p>`,
      R`<p><strong>Inflection.</strong> $f(x)=x^3-3x$: $f''(x)=6x$, negative then positive, zero at $0$. So $(0,0)$ is an inflection point, $\mathcal C_f$ concave on $]-\infty,0]$ and convex on $[0,+\infty[$.</p><p><strong>Asymptote.</strong> $g(x)=\frac{x^2+1}{x}=x+\frac1x$: $\frac{g(x)}{x}\to1$ and $g(x)-x=\frac1x\to0$ at $+\infty$, so $y=x$ is an asymptote; $\frac1x>0$: the curve is above it.</p>`,
      R`<p><strong>انعطاف.</strong> $f(x)=x^3-3x$: $f''(x)=6x$ سالبة ثم موجبة وتنعدم في $0$. إذن $(0,0)$ نقطة انعطاف، و $\mathcal C_f$ مقعرة على $]-\infty,0]$ ومحدبة على $[0,+\infty[$.</p><p><strong>مقارب.</strong> $g(x)=\frac{x^2+1}{x}=x+\frac1x$: $\frac{g(x)}{x}\to1$ و $g(x)-x=\frac1x\to0$ عند $+\infty$، إذن $y=x$ مقارب؛ و $\frac1x>0$: المنحنى فوقه.</p>`,
      R`<p><strong>Inflexion.</strong> $f(x)=x^3-3x$: $f''(x)=6x$، سالبة ومن بعد موجبة، صفر فـ $0$. إذن $(0,0)$ point d’inflexion، $\mathcal C_f$ concave على $]-\infty,0]$ و convexe على $[0,+\infty[$.</p><p><strong>Asymptote.</strong> $g(x)=\frac{x^2+1}{x}=x+\frac1x$: $\frac{g(x)}{x}\to1$ و $g(x)-x=\frac1x\to0$ فـ $+\infty$، إذن $y=x$ asymptote؛ $\frac1x>0$: المنحنى فوقها.</p>`),
    A('steps',
      R`<p>Branche infinie en $+\infty$, l’arbre de décision :</p><ol><li>$\lim f$ finie $=b$ → asymptote $y=b$, fini ;</li><li>sinon, calculer $\lim\frac{f(x)}{x}$ ;</li><li>infinie → branche parabolique verticale ; nulle → branche parabolique horizontale ;</li><li>finie $a\neq0$ → calculer $\lim(f(x)-ax)$ : finie $b$ → asymptote $y=ax+b$ ; infinie → branche parabolique de direction $y=ax$.</li></ol>`,
      R`<p>Infinite branch at $+\infty$, the decision tree:</p><ol><li>$\lim f$ finite $=b$ → asymptote $y=b$, done;</li><li>otherwise, compute $\lim\frac{f(x)}{x}$;</li><li>infinite → vertical parabolic branch; zero → horizontal parabolic branch;</li><li>finite $a\neq0$ → compute $\lim(f(x)-ax)$: finite $b$ → asymptote $y=ax+b$; infinite → parabolic branch in direction $y=ax$.</li></ol>`,
      R`<p>الفرع اللانهائي عند $+\infty$، شجرة القرار:</p><ol><li>$\lim f$ منتهية $=b$ ← مقارب $y=b$، انتهى؛</li><li>وإلا احسب $\lim\frac{f(x)}{x}$؛</li><li>لانهائية ← فرع شلجمي عمودي؛ منعدمة ← فرع شلجمي أفقي؛</li><li>منتهية $a\neq0$ ← احسب $\lim(f(x)-ax)$: منتهية $b$ ← مقارب $y=ax+b$؛ لانهائية ← فرع شلجمي في اتجاه $y=ax$.</li></ol>`,
      R`<p>La branche infinie فـ $+\infty$، الشجرة ديال القرار:</p><ol><li>$\lim f$ منتهية $=b$ ← asymptote $y=b$، سالينا؛</li><li>وإلا، حسب $\lim\frac{f(x)}{x}$؛</li><li>لا نهائية ← branche parabolique عمودية؛ صفر ← branche parabolique أفقية؛</li><li>منتهية $a\neq0$ ← حسب $\lim(f(x)-ax)$: منتهية $b$ ← asymptote $y=ax+b$؛ لا نهائية ← branche parabolique فاتجاه $y=ax$.</li></ol>`),
  ];

  C.d14.alt = [
    A('example',
      R`<p>Primitive de $f(x)=3x^2+\cos x$ telle que $F(0)=2$ :</p><ul><li>toutes : $x^3+\sin x+c$ ;</li><li>$F(0)=0+0+c=2$, donc $c=2$ ;</li><li>$F(x)=x^3+\sin x+2$.</li></ul><p>Forme composée : $\dfrac{2x}{1+x^4}=\dfrac{u'}{1+u^2}$ avec $u=x^2$, primitive $\arctan(x^2)$.</p>`,
      R`<p>Antiderivative of $f(x)=3x^2+\cos x$ with $F(0)=2$:</p><ul><li>all of them: $x^3+\sin x+c$;</li><li>$F(0)=0+0+c=2$, so $c=2$;</li><li>$F(x)=x^3+\sin x+2$.</li></ul><p>Composite form: $\dfrac{2x}{1+x^4}=\dfrac{u'}{1+u^2}$ with $u=x^2$, antiderivative $\arctan(x^2)$.</p>`,
      R`<p>الدالة الأصلية لـ $f(x)=3x^2+\cos x$ بحيث $F(0)=2$:</p><ul><li>جميعها: $x^3+\sin x+c$؛</li><li>$F(0)=0+0+c=2$ إذن $c=2$؛</li><li>$F(x)=x^3+\sin x+2$.</li></ul><p>شكل مركب: $\dfrac{2x}{1+x^4}=\dfrac{u'}{1+u^2}$ مع $u=x^2$، الدالة الأصلية $\arctan(x^2)$.</p>`,
      R`<p>Primitive ديال $f(x)=3x^2+\cos x$ بحيث $F(0)=2$:</p><ul><li>كاملين: $x^3+\sin x+c$؛</li><li>$F(0)=0+0+c=2$، إذن $c=2$؛</li><li>$F(x)=x^3+\sin x+2$.</li></ul><p>شكل مركب: $\dfrac{2x}{1+x^4}=\dfrac{u'}{1+u^2}$ مع $u=x^2$، primitive $\arctan(x^2)$.</p>`),
    A('proof',
      R`<p>Pourquoi deux primitives diffèrent d’une constante ? Si $F'=f$ et $G'=f$ sur l’intervalle $I$, alors $(G-F)'=0$ sur $I$.</p><p>Par la proposition 10 (qui repose sur le TAF), une fonction de dérivée nulle sur un <strong>intervalle</strong> est constante : $G-F=c$. Sur une réunion d’intervalles, la constante pourrait changer d’un morceau à l’autre.</p>`,
      R`<p>Why do two antiderivatives differ by a constant? If $F'=f$ and $G'=f$ on the interval $I$, then $(G-F)'=0$ on $I$.</p><p>By proposition 10 (which rests on the MVT), a function with zero derivative on an <strong>interval</strong> is constant: $G-F=c$. On a union of intervals, the constant could change from one piece to another.</p>`,
      R`<p>لماذا تختلف دالتان أصليتان بثابتة؟ إذا كان $F'=f$ و $G'=f$ على المجال $I$ فإن $(G-F)'=0$ على $I$.</p><p>حسب الخاصية 10 (المبنية على مبرهنة التزايدات المنتهية)، دالة مشتقتها منعدمة على <strong>مجال</strong> ثابتة: $G-F=c$. وعلى اتحاد مجالات قد تتغير الثابتة من جزء لآخر.</p>`,
      R`<p>علاش جوج primitives الفرق بيناتهم ثابتة؟ إلا $F'=f$ و $G'=f$ على l’intervalle $I$، إذن $(G-F)'=0$ على $I$.</p><p>بالـ proposition 10 (اللي مبنية على الـ TAF)، دالة مشتقتها صفر على <strong>intervalle</strong> ثابتة: $G-F=c$. على اتحاد ديال intervalles، الثابتة تقدر تتبدل من طرف لطرف.</p>`),
  ];
})();
