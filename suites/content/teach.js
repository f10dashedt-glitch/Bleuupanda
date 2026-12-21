/* Suites numériques: "explain it differently". Two prepared alternatives per concept, each with an
   approach different from the scientific page and from the simple version (which uses everyday
   pictures). Written in advance, not generated; examples are invented and none solves a course
   exercise. */
(function () {
  'use strict';
  const C = window.SUITES.concepts, R = String.raw;
  const A = (kind, fr, en, ar, ary) => ({ kind, text: { fr, en, ar, ary } });

  C.c1.alt = [
    A('example',
      R`<p>Avec $u_n=n^2-1$ pour $n\ge0$ : $u_0=-1$, $u_1=0$, $u_2=3$, $u_3=8$.</p><p>Le quatrième terme est $u_3=8$, pas $u_4$. Et $(u_n)$ est toute la liste $-1,0,3,8,\dots$, alors que $u_2$ est le seul nombre $3$.</p>`,
      R`<p>With $u_n=n^2-1$ for $n\ge0$: $u_0=-1$, $u_1=0$, $u_2=3$, $u_3=8$.</p><p>The fourth term is $u_3=8$, not $u_4$. And $(u_n)$ is the whole list $-1,0,3,8,\dots$, while $u_2$ is the single number $3$.</p>`,
      R`<p>مع $u_n=n^2-1$ لـ $n\ge0$: $u_0=-1$ و $u_1=0$ و $u_2=3$ و $u_3=8$.</p><p>الحد الرابع هو $u_3=8$ وليس $u_4$. و $(u_n)$ هي اللائحة كلها $-1,0,3,8,\dots$، بينما $u_2$ هو العدد الوحيد $3$.</p>`,
      R`<p>مع $u_n=n^2-1$ لـ $n\ge0$: $u_0=-1$، $u_1=0$، $u_2=3$، $u_3=8$.</p><p>الـ terme الرابع هو $u_3=8$، ماشي $u_4$. و $(u_n)$ هي اللائحة كاملة $-1,0,3,8,\dots$، أما $u_2$ غير العدد $3$ بوحدو.</p>`),
    A('visual',
      R`<p>Trace une suite dans un repère : en abscisse le rang $n$, en ordonnée $u_n$. On obtient des <strong>points isolés</strong>, un au-dessus de chaque entier, jamais une courbe continue.</p><p>S’il n’y a pas de point au-dessus de $0$, c’est que $0\notin I$.</p>`,
      R`<p>Plot a sequence: rank $n$ on the horizontal axis, $u_n$ on the vertical one. You get <strong>separate dots</strong>, one above each integer, never a continuous curve.</p><p>If there is no dot above $0$, then $0\notin I$.</p>`,
      R`<p>ارسم متتالية في معلم: الرتبة $n$ على محور الأفاصيل و $u_n$ على محور الأراتيب. نحصل على <strong>نقط منفصلة</strong>، نقطة فوق كل عدد صحيح، وليس منحنى متصلا.</p><p>إذا لم توجد نقطة فوق $0$ فإن $0\notin I$.</p>`,
      R`<p>رسم suite فمعلم: فالأفاصيل le rang $n$، وفالأراتيب $u_n$. كتلقى <strong>نقط منفصلين</strong>، نقطة فوق كل عدد صحيح، عمرها ما تكون منحنى متصل.</p><p>إلا ما كايناش نقطة فوق $0$، معناها $0\notin I$.</p>`),
  ];

  C.c2.alt = [
    A('example',
      R`<p>Même relation $u_{n+1}=2u_n$, deux départs :</p><ul><li>$u_0=1$ : $1,2,4,8,\dots$ ;</li><li>$u_0=3$ : $3,6,12,24,\dots$</li></ul><p>Deux suites différentes : la relation seule ne suffit pas, le terme initial fait partie de la définition.</p>`,
      R`<p>Same relation $u_{n+1}=2u_n$, two starts:</p><ul><li>$u_0=1$: $1,2,4,8,\dots$;</li><li>$u_0=3$: $3,6,12,24,\dots$</li></ul><p>Two different sequences: the relation alone is not enough, the first term is part of the definition.</p>`,
      R`<p>نفس العلاقة $u_{n+1}=2u_n$ ببدايتين:</p><ul><li>$u_0=1$: $1,2,4,8,\dots$؛</li><li>$u_0=3$: $3,6,12,24,\dots$</li></ul><p>متتاليتان مختلفتان: العلاقة وحدها لا تكفي، والحد الأول جزء من التعريف.</p>`,
      R`<p>نفس العلاقة $u_{n+1}=2u_n$، جوج بدايات:</p><ul><li>$u_0=1$: $1,2,4,8,\dots$؛</li><li>$u_0=3$: $3,6,12,24,\dots$</li></ul><p>جوج suites مختلفين: العلاقة بوحدها ما كافياش، الـ terme البدئي جزء من التعريف.</p>`),
    A('steps',
      R`<p>Compter les passages, sur $u_1=5$ et $u_{n+1}=u_n+3$ :</p><ol><li>premier terme : $u_1$ ;</li><li>de $u_1$ à $u_n$ il y a $n-1$ passages ;</li><li>chaque passage ajoute $3$ ;</li><li>donc $u_n=5+3(n-1)$.</li></ol><p>Contrôle : $u_2=5+3=8$ ✓. Avec $5+3n$, on aurait faux dès $u_1$.</p>`,
      R`<p>Counting the steps, with $u_1=5$ and $u_{n+1}=u_n+3$:</p><ol><li>first term: $u_1$;</li><li>from $u_1$ to $u_n$ there are $n-1$ steps;</li><li>each step adds $3$;</li><li>so $u_n=5+3(n-1)$.</li></ol><p>Check: $u_2=5+3=8$ ✓. With $5+3n$, it would already be wrong at $u_1$.</p>`,
      R`<p>عدّ المرور، مع $u_1=5$ و $u_{n+1}=u_n+3$:</p><ol><li>الحد الأول: $u_1$؛</li><li>من $u_1$ إلى $u_n$ يوجد $n-1$ مرورا؛</li><li>كل مرور يضيف $3$؛</li><li>إذن $u_n=5+3(n-1)$.</li></ol><p>تحقق: $u_2=5+3=8$ ✓. ومع $5+3n$ يكون الخطأ منذ $u_1$.</p>`,
      R`<p>حسب الدوزات، مع $u_1=5$ و $u_{n+1}=u_n+3$:</p><ol><li>أول terme: $u_1$؛</li><li>من $u_1$ لـ $u_n$ كاينين $n-1$ دوزات؛</li><li>كل دوزة كتزيد $3$؛</li><li>إذن $u_n=5+3(n-1)$.</li></ol><p>التحقق: $u_2=5+3=8$ ✓. مع $5+3n$ كون غلطتي من $u_1$.</p>`),
  ];

  C.c3.alt = [
    A('example',
      R`<p>Piège des premiers termes : $u_n=n^2-5n$ donne $0,-4,-6,-6,-4,0,6,\dots$ Elle descend d’abord, puis monte.</p><p>Méthode A : $u_{n+1}-u_n=(n+1)^2-5(n+1)-n^2+5n=2n-4$, positif pour $n\ge2$. La suite est croissante <strong>à partir du rang 2</strong>, pas depuis le début.</p>`,
      R`<p>The first-terms trap: $u_n=n^2-5n$ gives $0,-4,-6,-6,-4,0,6,\dots$ It goes down first, then up.</p><p>Method A: $u_{n+1}-u_n=(n+1)^2-5(n+1)-n^2+5n=2n-4$, non-negative for $n\ge2$. The sequence is increasing <strong>from rank 2</strong>, not from the start.</p>`,
      R`<p>فخ الحدود الأولى: $u_n=n^2-5n$ تعطي $0,-4,-6,-6,-4,0,6,\dots$ تنزل أولا ثم تصعد.</p><p>الطريقة A: $u_{n+1}-u_n=(n+1)^2-5(n+1)-n^2+5n=2n-4$، موجب لـ $n\ge2$. المتتالية تزايدية <strong>ابتداء من الرتبة 2</strong> وليس من البداية.</p>`,
      R`<p>فخ الـ termes اللولين: $u_n=n^2-5n$ كتعطي $0,-4,-6,-6,-4,0,6,\dots$ كتهبط الأول، ومن بعد كتطلع.</p><p>الطريقة A: $u_{n+1}-u_n=(n+1)^2-5(n+1)-n^2+5n=2n-4$، موجب لـ $n\ge2$. الـ suite croissante <strong>ابتداء من الـ rang 2</strong>، ماشي من البداية.</p>`),
    A('proof',
      R`<p>Montrons que $u_n=\dfrac{n}{n+1}$ est croissante, par la différence :</p><p>$$u_{n+1}-u_n=\frac{n+1}{n+2}-\frac{n}{n+1}=\frac{(n+1)^2-n(n+2)}{(n+1)(n+2)}=\frac{1}{(n+1)(n+2)}>0.$$</p><p>Le numérateur se simplifie en $1$ : c’est souvent le signe qu’on a bien réduit au même dénominateur.</p>`,
      R`<p>Let us show $u_n=\dfrac{n}{n+1}$ is increasing, using the difference:</p><p>$$u_{n+1}-u_n=\frac{n+1}{n+2}-\frac{n}{n+1}=\frac{(n+1)^2-n(n+2)}{(n+1)(n+2)}=\frac{1}{(n+1)(n+2)}>0.$$</p><p>The numerator simplifies to $1$: often a sign the common denominator was done right.</p>`,
      R`<p>لنبين أن $u_n=\dfrac{n}{n+1}$ تزايدية بالفرق:</p><p>$$u_{n+1}-u_n=\frac{n+1}{n+2}-\frac{n}{n+1}=\frac{(n+1)^2-n(n+2)}{(n+1)(n+2)}=\frac{1}{(n+1)(n+2)}>0.$$</p><p>البسط يُبسَّط إلى $1$: غالبا علامة على أن توحيد المقامات صحيح.</p>`,
      R`<p>نبينو بلي $u_n=\dfrac{n}{n+1}$ croissante، بالفرق:</p><p>$$u_{n+1}-u_n=\frac{n+1}{n+2}-\frac{n}{n+1}=\frac{(n+1)^2-n(n+2)}{(n+1)(n+2)}=\frac{1}{(n+1)(n+2)}>0.$$</p><p>البسط كيتبسط لـ $1$: بزاف ديال المرات علامة بلي وحدتي المقامات مزيان.</p>`),
  ];

  C.c4.alt = [
    A('example',
      R`<p>$u_n=\dfrac{2n+1}{n+1}$ pour $n\ge0$. Réécrivons : $u_n=2-\dfrac{1}{n+1}$.</p><p>Comme $0\lt\frac{1}{n+1}\le1$, on lit directement $1\le u_n\lt2$ : la suite est bornée, avec $M=2$ choisi une fois pour toutes.</p>`,
      R`<p>$u_n=\dfrac{2n+1}{n+1}$ for $n\ge0$. Rewrite: $u_n=2-\dfrac{1}{n+1}$.</p><p>Since $0\lt\frac{1}{n+1}\le1$, we read directly $1\le u_n\lt2$: the sequence is bounded, with $M=2$ chosen once and for all.</p>`,
      R`<p>$u_n=\dfrac{2n+1}{n+1}$ لـ $n\ge0$. نعيد الكتابة: $u_n=2-\dfrac{1}{n+1}$.</p><p>بما أن $0\lt\frac{1}{n+1}\le1$ نقرأ مباشرة $1\le u_n\lt2$: المتتالية محدودة، و $M=2$ مختار مرة واحدة.</p>`,
      R`<p>$u_n=\dfrac{2n+1}{n+1}$ لـ $n\ge0$. نعاودو الكتابة: $u_n=2-\dfrac{1}{n+1}$.</p><p>حيت $0\lt\frac{1}{n+1}\le1$، كنقراو نيشان $1\le u_n\lt2$: الـ suite bornée، و $M=2$ مختار مرة وحدة.</p>`),
    A('visual',
      R`<p>Sur le graphe des points $(n,u_n)$, « majorée par $M$ » veut dire : on peut tracer <strong>une droite horizontale</strong> $y=M$ que tous les points laissent en dessous.</p><p>Une droite qui devrait se déplacer pour chaque point, comme $y=n+1$, n’est pas horizontale : elle ne prouve rien.</p>`,
      R`<p>On the plot of the dots $(n,u_n)$, “bounded above by $M$” means: you can draw <strong>one horizontal line</strong> $y=M$ with every dot below it.</p><p>A line that has to move for each dot, like $y=n+1$, is not horizontal: it proves nothing.</p>`,
      R`<p>على تمثيل النقط $(n,u_n)$، «مكبورة بـ $M$» تعني: يمكن رسم <strong>مستقيم أفقي</strong> $y=M$ تبقى كل النقط تحته.</p><p>مستقيم يجب أن يتحرك مع كل نقطة، مثل $y=n+1$، ليس أفقيا: لا يثبت شيئا.</p>`,
      R`<p>فالرسم ديال النقط $(n,u_n)$، "majorée بـ $M$" معناها: تقدر ترسم <strong>مستقيم أفقي</strong> $y=M$ وكاع النقط تحتو.</p><p>مستقيم خاصو يتحرك مع كل نقطة، بحال $y=n+1$، ماشي أفقي: ما كيبرهن والو.</p>`),
  ];

  C.c5.alt = [
    A('example',
      R`<p><strong>Arithmétique</strong> $u_0=4$, $r=3$ : $u_{10}=4+30=34$. Somme de $u_0$ à $u_{10}$ : $11$ termes, donc $11\times\frac{4+34}{2}=209$.</p><p><strong>Géométrique</strong> $u_0=3$, $q=2$ : $u_5=3\times2^5=96$. Somme de $u_0$ à $u_5$ : $3\times\frac{1-2^6}{1-2}=189$. Contrôle : $3+6+12+24+48+96=189$ ✓.</p>`,
      R`<p><strong>Arithmetic</strong> $u_0=4$, $r=3$: $u_{10}=4+30=34$. Sum from $u_0$ to $u_{10}$: $11$ terms, so $11\times\frac{4+34}{2}=209$.</p><p><strong>Geometric</strong> $u_0=3$, $q=2$: $u_5=3\times2^5=96$. Sum from $u_0$ to $u_5$: $3\times\frac{1-2^6}{1-2}=189$. Check: $3+6+12+24+48+96=189$ ✓.</p>`,
      R`<p><strong>حسابية</strong> $u_0=4$ و $r=3$: $u_{10}=4+30=34$. المجموع من $u_0$ إلى $u_{10}$: $11$ حدا، إذن $11\times\frac{4+34}{2}=209$.</p><p><strong>هندسية</strong> $u_0=3$ و $q=2$: $u_5=3\times2^5=96$. المجموع من $u_0$ إلى $u_5$: $3\times\frac{1-2^6}{1-2}=189$. تحقق: $3+6+12+24+48+96=189$ ✓.</p>`,
      R`<p><strong>Arithmétique</strong> $u_0=4$، $r=3$: $u_{10}=4+30=34$. المجموع من $u_0$ لـ $u_{10}$: $11$ terme، إذن $11\times\frac{4+34}{2}=209$.</p><p><strong>Géométrique</strong> $u_0=3$، $q=2$: $u_5=3\times2^5=96$. المجموع من $u_0$ لـ $u_5$: $3\times\frac{1-2^6}{1-2}=189$. التحقق: $3+6+12+24+48+96=189$ ✓.</p>`),
    A('visual',
      R`<p>Place les points $(n,u_n)$ :</p><ul><li>arithmétique : ils sont <strong>alignés</strong>, sur une droite de pente $r$ ;</li><li>géométrique avec $q>1$ : ils s’envolent de plus en plus vite ;</li><li>géométrique avec $0\lt q\lt1$ : ils s’écrasent vers l’axe ;</li><li>géométrique avec $q\lt0$ : ils sautent d’un côté à l’autre de l’axe.</li></ul>`,
      R`<p>Plot the dots $(n,u_n)$:</p><ul><li>arithmetic: they are <strong>in a line</strong>, of slope $r$;</li><li>geometric with $q>1$: they shoot up faster and faster;</li><li>geometric with $0\lt q\lt1$: they flatten onto the axis;</li><li>geometric with $q\lt0$: they jump from one side of the axis to the other.</li></ul>`,
      R`<p>ضع النقط $(n,u_n)$:</p><ul><li>حسابية: <strong>مستقيمية</strong>، على مستقيم ميله $r$؛</li><li>هندسية مع $q>1$: تصعد بسرعة متزايدة؛</li><li>هندسية مع $0\lt q\lt1$: تنسحق نحو المحور؛</li><li>هندسية مع $q\lt0$: تقفز من جهة المحور إلى الأخرى.</li></ul>`,
      R`<p>حط النقط $(n,u_n)$:</p><ul><li>arithmétique: <strong>على خط واحد</strong>، مستقيم الميل ديالو $r$؛</li><li>géométrique مع $q>1$: كيطيرو بالزربة كثر وكثر؛</li><li>géométrique مع $0\lt q\lt1$: كيتلصقو مع المحور؛</li><li>géométrique مع $q\lt0$: كينقزو من جهة ديال المحور للجهة الأخرى.</li></ul>`),
  ];

  C.c6.alt = [
    A('example',
      R`<p>$u_0=5$, $u_{n+1}=3u_n-4$. Point fixe : $\ell=3\ell-4$, donc $\ell=2$. Puis $v_0=5-2=3$ et $u_n=2+3\times3^n$.</p><p>Contrôle : $u_1=11=2+9$ ✓, $u_2=29=2+27$ ✓. Ici $u_n\to+\infty$ : le point fixe $2$ n’est <strong>pas</strong> la limite. Il servait seulement au calcul.</p>`,
      R`<p>$u_0=5$, $u_{n+1}=3u_n-4$. Fixed point: $\ell=3\ell-4$, so $\ell=2$. Then $v_0=5-2=3$ and $u_n=2+3\times3^n$.</p><p>Check: $u_1=11=2+9$ ✓, $u_2=29=2+27$ ✓. Here $u_n\to+\infty$: the fixed point $2$ is <strong>not</strong> the limit. It only served the computation.</p>`,
      R`<p>$u_0=5$ و $u_{n+1}=3u_n-4$. النقطة الصامدة: $\ell=3\ell-4$ إذن $\ell=2$. ثم $v_0=5-2=3$ و $u_n=2+3\times3^n$.</p><p>تحقق: $u_1=11=2+9$ ✓ و $u_2=29=2+27$ ✓. هنا $u_n\to+\infty$: النقطة الصامدة $2$ <strong>ليست</strong> النهاية، بل أداة حساب فقط.</p>`,
      R`<p>$u_0=5$، $u_{n+1}=3u_n-4$. Point fixe: $\ell=3\ell-4$، إذن $\ell=2$. من بعد $v_0=5-2=3$ و $u_n=2+3\times3^n$.</p><p>التحقق: $u_1=11=2+9$ ✓، $u_2=29=2+27$ ✓. هنا $u_n\to+\infty$: le point fixe $2$ <strong>ماشي</strong> هو النهاية. كان غير أداة ديال الحساب.</p>`),
    A('visual',
      R`<p>Sur une droite graduée, marque $\ell$. À chaque étape, l’écart entre $u_n$ et $\ell$ est multiplié par $a$ :</p><ul><li>$|a|\lt1$ : l’écart rétrécit, les termes se resserrent autour de $\ell$ ;</li><li>$|a|>1$ : l’écart grandit, les termes s’éloignent de $\ell$ ;</li><li>$a\lt0$ : les termes passent alternativement d’un côté et de l’autre de $\ell$.</li></ul>`,
      R`<p>On a number line, mark $\ell$. At each step the gap between $u_n$ and $\ell$ is multiplied by $a$:</p><ul><li>$|a|\lt1$: the gap shrinks, the terms close in on $\ell$;</li><li>$|a|>1$: the gap grows, the terms move away from $\ell$;</li><li>$a\lt0$: the terms alternate from one side of $\ell$ to the other.</li></ul>`,
      R`<p>على مستقيم مدرج، علّم $\ell$. في كل مرحلة يُضرب البعد بين $u_n$ و $\ell$ في $a$:</p><ul><li>$|a|\lt1$: يتقلص البعد وتقترب الحدود من $\ell$؛</li><li>$|a|>1$: يكبر البعد وتبتعد الحدود عن $\ell$؛</li><li>$a\lt0$: تنتقل الحدود بالتناوب من جهة $\ell$ إلى الأخرى.</li></ul>`,
      R`<p>على مستقيم مدرج، علم $\ell$. فكل مرحلة، الفرق بين $u_n$ و $\ell$ كيتضرب فـ $a$:</p><ul><li>$|a|\lt1$: الفرق كيصغار، الـ termes كيتجمعو حول $\ell$؛</li><li>$|a|>1$: الفرق كيكبر، الـ termes كيبعدو على $\ell$؛</li><li>$a\lt0$: الـ termes كيدوزو مرة من جهة ومرة من الجهة الأخرى ديال $\ell$.</li></ul>`),
  ];

  C.c7.alt = [
    A('example',
      R`<p>$u_n=\frac1n\to0$. Prenons $\varepsilon=0{,}01$ : on veut $\frac1n\lt0{,}01$, soit $n>100$. Donc $N=101$ convient.</p><p>Avec $\varepsilon=0{,}0001$, il faut $N=10\,001$. Le rang dépend de $\varepsilon$, mais il existe toujours : c’est exactement la définition.</p>`,
      R`<p>$u_n=\frac1n\to0$. Take $\varepsilon=0.01$: we want $\frac1n\lt0.01$, that is $n>100$. So $N=101$ works.</p><p>With $\varepsilon=0.0001$ we need $N=10\,001$. The rank depends on $\varepsilon$, but it always exists: that is exactly the definition.</p>`,
      R`<p>$u_n=\frac1n\to0$. نأخذ $\varepsilon=0{,}01$: نريد $\frac1n\lt0{,}01$ أي $n>100$. إذن $N=101$ مناسب.</p><p>مع $\varepsilon=0{,}0001$ نحتاج $N=10\,001$. الرتبة تتعلق بـ $\varepsilon$ لكنها موجودة دائما: هذا هو التعريف بالضبط.</p>`,
      R`<p>$u_n=\frac1n\to0$. ناخدو $\varepsilon=0{,}01$: بغينا $\frac1n\lt0{,}01$، يعني $n>100$. إذن $N=101$ كيصلح.</p><p>مع $\varepsilon=0{,}0001$، خاص $N=10\,001$. الـ rang كيتعلق بـ $\varepsilon$، ولكن ديما كاين: هادا هو التعريف بالضبط.</p>`),
    A('visual',
      R`<p>Sur le graphe des points $(n,u_n)$, trace une <strong>bande horizontale</strong> entre $y=\ell-\varepsilon$ et $y=\ell+\varepsilon$.</p><p>Converger vers $\ell$, c’est : quelle que soit la largeur de la bande, à partir d’un certain $N$ <strong>tous</strong> les points restent dedans. Les points d’avant $N$ peuvent être n’importe où.</p>`,
      R`<p>On the plot of the dots $(n,u_n)$, draw a <strong>horizontal band</strong> between $y=\ell-\varepsilon$ and $y=\ell+\varepsilon$.</p><p>Converging to $\ell$ means: however thin the band, from some $N$ on <strong>all</strong> dots stay inside. The dots before $N$ can be anywhere.</p>`,
      R`<p>على تمثيل النقط $(n,u_n)$ ارسم <strong>شريطا أفقيا</strong> بين $y=\ell-\varepsilon$ و $y=\ell+\varepsilon$.</p><p>التقارب نحو $\ell$ يعني: مهما كان عرض الشريط، ابتداء من $N$ ما تبقى <strong>كل</strong> النقط داخله. أما النقط قبل $N$ فيمكن أن تكون في أي مكان.</p>`,
      R`<p>فالرسم ديال النقط $(n,u_n)$، رسم <strong>شريط أفقي</strong> بين $y=\ell-\varepsilon$ و $y=\ell+\varepsilon$.</p><p>Converger نحو $\ell$ معناها: كيفما كان العرض ديال الشريط، ابتداء من شي $N$ <strong>كاع</strong> النقط كيبقاو داخلو. النقط اللي قبل $N$ يقدرو يكونو فين ما بغاو.</p>`),
  ];

  C.c8.alt = [
    A('example',
      R`<p>Forme $\frac{\infty}{\infty}$ : $\dfrac{2n^2+1}{n^2-n}=\dfrac{n^2\left(2+\frac1{n^2}\right)}{n^2\left(1-\frac1n\right)}\to\dfrac{2}{1}=2$.</p><p>Forme $\infty-\infty$ avec racines : $\sqrt{n+1}-\sqrt n=\dfrac{1}{\sqrt{n+1}+\sqrt n}\to0$ (on a multiplié par le conjugué).</p>`,
      R`<p>Form $\frac{\infty}{\infty}$: $\dfrac{2n^2+1}{n^2-n}=\dfrac{n^2\left(2+\frac1{n^2}\right)}{n^2\left(1-\frac1n\right)}\to\dfrac{2}{1}=2$.</p><p>Form $\infty-\infty$ with roots: $\sqrt{n+1}-\sqrt n=\dfrac{1}{\sqrt{n+1}+\sqrt n}\to0$ (multiplied by the conjugate).</p>`,
      R`<p>الشكل $\frac{\infty}{\infty}$: $\dfrac{2n^2+1}{n^2-n}=\dfrac{n^2\left(2+\frac1{n^2}\right)}{n^2\left(1-\frac1n\right)}\to\dfrac{2}{1}=2$.</p><p>الشكل $\infty-\infty$ مع الجذور: $\sqrt{n+1}-\sqrt n=\dfrac{1}{\sqrt{n+1}+\sqrt n}\to0$ (ضربنا في المرافق).</p>`,
      R`<p>الشكل $\frac{\infty}{\infty}$: $\dfrac{2n^2+1}{n^2-n}=\dfrac{n^2\left(2+\frac1{n^2}\right)}{n^2\left(1-\frac1n\right)}\to\dfrac{2}{1}=2$.</p><p>الشكل $\infty-\infty$ مع الجذور: $\sqrt{n+1}-\sqrt n=\dfrac{1}{\sqrt{n+1}+\sqrt n}\to0$ (ضربنا فالمرافق).</p>`),
    A('steps',
      R`<p>Devant une limite :</p><ol><li>remplacer mentalement chaque morceau par sa limite ;</li><li>si le résultat est déterminé, c’est fini ;</li><li>si c’est une forme indéterminée, identifier le type ;</li><li>polynôme ou fraction : factoriser le terme dominant ; racines : conjugué ; exponentielle, puissance, logarithme : croissances comparées ; terme oscillant : encadrer.</li></ol>`,
      R`<p>Facing a limit:</p><ol><li>mentally replace each piece by its limit;</li><li>if the result is determined, you are done;</li><li>if it is an indeterminate form, identify its type;</li><li>polynomial or fraction: factor the dominant term; roots: conjugate; exponential, power, logarithm: compared growth; oscillating term: squeeze.</li></ol>`,
      R`<p>أمام نهاية:</p><ol><li>عوّض ذهنيا كل جزء بنهايته؛</li><li>إذا كانت النتيجة محددة انتهى الأمر؛</li><li>إذا كانت شكلا غير محدد فحدد نوعه؛</li><li>حدودية أو كسر: عامل الحد المهيمن؛ جذور: المرافق؛ أسية وقوة ولوغاريتم: التزايدات المقارنة؛ حد متذبذب: التأطير.</li></ol>`,
      R`<p>قدام نهاية:</p><ol><li>بدل فراسك كل طرف بالنهاية ديالو؛</li><li>إلا النتيجة محددة، سالينا؛</li><li>إلا forme indéterminée، عرف النوع ديالها؛</li><li>حدودية ولا كسر: le terme dominant فالعامل؛ جذور: المرافق؛ exponentielle، قوة، لوغاريتم: croissances comparées؛ terme كيتذبذب: التأطير.</li></ol>`),
  ];

  C.c9.alt = [
    A('example',
      R`<p><strong>Gendarmes :</strong> $\dfrac{n-1}{n}\le\dfrac{n+\cos n}{n}\le\dfrac{n+1}{n}$, et les deux bords tendent vers $1$, donc $\dfrac{n+\cos n}{n}\to1$.</p><p><strong>Comparaison :</strong> $n+\sin n\ge n-1$ et $n-1\to+\infty$, donc $n+\sin n\to+\infty$. Un seul minorant suffit ici.</p>`,
      R`<p><strong>Squeeze:</strong> $\dfrac{n-1}{n}\le\dfrac{n+\cos n}{n}\le\dfrac{n+1}{n}$, and both bounds tend to $1$, so $\dfrac{n+\cos n}{n}\to1$.</p><p><strong>Comparison:</strong> $n+\sin n\ge n-1$ and $n-1\to+\infty$, so $n+\sin n\to+\infty$. One lower bound is enough here.</p>`,
      R`<p><strong>الدركيان:</strong> $\dfrac{n-1}{n}\le\dfrac{n+\cos n}{n}\le\dfrac{n+1}{n}$ والطرفان يؤولان إلى $1$، إذن $\dfrac{n+\cos n}{n}\to1$.</p><p><strong>المقارنة:</strong> $n+\sin n\ge n-1$ و $n-1\to+\infty$، إذن $n+\sin n\to+\infty$. مصغور واحد يكفي هنا.</p>`,
      R`<p><strong>Gendarmes:</strong> $\dfrac{n-1}{n}\le\dfrac{n+\cos n}{n}\le\dfrac{n+1}{n}$، وجوج الأطراف كيؤولو لـ $1$، إذن $\dfrac{n+\cos n}{n}\to1$.</p><p><strong>المقارنة:</strong> $n+\sin n\ge n-1$ و $n-1\to+\infty$، إذن $n+\sin n\to+\infty$. Minorant واحد كافي هنا.</p>`),
    A('visual',
      R`<p>Trace trois suites de points : en bas $(u_n)$, au milieu $(v_n)$, en haut $(w_n)$. Si les nuages du bas et du haut se resserrent vers la même hauteur $\ell$, le nuage du milieu n’a plus de place ailleurs.</p><p>Si au contraire ils visent deux hauteurs différentes, le nuage du milieu peut flotter n’importe où entre les deux.</p>`,
      R`<p>Draw three rows of dots: $(u_n)$ at the bottom, $(v_n)$ in the middle, $(w_n)$ at the top. If the bottom and top clouds close in on the same height $\ell$, the middle cloud has no room anywhere else.</p><p>If instead they aim at two different heights, the middle cloud can float anywhere between them.</p>`,
      R`<p>ارسم ثلاث متتاليات من النقط: $(u_n)$ في الأسفل و $(v_n)$ في الوسط و $(w_n)$ في الأعلى. إذا تقارب السحابان السفلي والعلوي نحو نفس الارتفاع $\ell$ فلن يبقى للسحاب الأوسط مكان آخر.</p><p>أما إذا اتجها إلى ارتفاعين مختلفين فقد يطفو السحاب الأوسط في أي مكان بينهما.</p>`,
      R`<p>رسم ثلاثة د الصفوف ديال النقط: التحت $(u_n)$، الوسط $(v_n)$، الفوق $(w_n)$. إلا السحابة اللي التحت واللي الفوق تقربو لنفس العلو $\ell$، السحابة اللي فالوسط ما بقا عندها فين تمشي.</p><p>وإلا مشاو لجوج علوات مختلفين، اللي فالوسط تقدر تبقى عايمة فأي بلاصة بيناتهم.</p>`),
  ];

  C.c10.alt = [
    A('example',
      R`<p>$u_0=0$, $u_{n+1}=\sqrt{u_n+2}$. On sait que $0\le u_n\le2$. Comme $u_1=\sqrt2\ge u_0$ et que $x\mapsto\sqrt{x+2}$ est croissante, la suite est croissante.</p><p>Croissante et majorée : elle converge. Ensuite seulement, $\ell=\sqrt{\ell+2}$ donne $\ell^2-\ell-2=0$, soit $\ell=2$ ou $\ell=-1$ ; comme $\ell\ge0$, $\ell=2$.</p>`,
      R`<p>$u_0=0$, $u_{n+1}=\sqrt{u_n+2}$. We know $0\le u_n\le2$. Since $u_1=\sqrt2\ge u_0$ and $x\mapsto\sqrt{x+2}$ is increasing, the sequence is increasing.</p><p>Increasing and bounded above: it converges. Only then does $\ell=\sqrt{\ell+2}$ give $\ell^2-\ell-2=0$, so $\ell=2$ or $\ell=-1$; since $\ell\ge0$, $\ell=2$.</p>`,
      R`<p>$u_0=0$ و $u_{n+1}=\sqrt{u_n+2}$. نعلم أن $0\le u_n\le2$. وبما أن $u_1=\sqrt2\ge u_0$ وأن $x\mapsto\sqrt{x+2}$ تزايدية، فالمتتالية تزايدية.</p><p>تزايدية ومكبورة: إذن متقاربة. بعد ذلك فقط تعطي $\ell=\sqrt{\ell+2}$ المعادلة $\ell^2-\ell-2=0$، أي $\ell=2$ أو $\ell=-1$؛ وبما أن $\ell\ge0$ فإن $\ell=2$.</p>`,
      R`<p>$u_0=0$، $u_{n+1}=\sqrt{u_n+2}$. عارفين بلي $0\le u_n\le2$. وحيت $u_1=\sqrt2\ge u_0$ و $x\mapsto\sqrt{x+2}$ croissante، الـ suite croissante.</p><p>Croissante و majorée: converge. غير من بعد، $\ell=\sqrt{\ell+2}$ كتعطي $\ell^2-\ell-2=0$، يعني $\ell=2$ ولا $\ell=-1$؛ وحيت $\ell\ge0$، $\ell=2$.</p>`),
    A('proof',
      R`<p>Pourquoi une suite croissante qui converge vers $\ell$ reste sous $\ell$ ? Supposons un rang $p$ avec $u_p>\ell$.</p><p>Par croissance, $u_n\ge u_p$ pour tout $n\ge p$. En passant à la limite, $\ell\ge u_p>\ell$ : contradiction. Donc $u_n\le\ell$ pour tout $n$.</p>`,
      R`<p>Why does an increasing sequence converging to $\ell$ stay below $\ell$? Suppose a rank $p$ with $u_p>\ell$.</p><p>By monotonicity, $u_n\ge u_p$ for all $n\ge p$. Taking the limit, $\ell\ge u_p>\ell$: contradiction. So $u_n\le\ell$ for all $n$.</p>`,
      R`<p>لماذا تبقى متتالية تزايدية متقاربة نحو $\ell$ تحت $\ell$؟ لنفترض رتبة $p$ بحيث $u_p>\ell$.</p><p>بالتزايد، $u_n\ge u_p$ لكل $n\ge p$. وبالمرور إلى النهاية $\ell\ge u_p>\ell$: تناقض. إذن $u_n\le\ell$ لكل $n$.</p>`,
      R`<p>علاش suite croissante كتقارب لـ $\ell$ كتبقى تحت $\ell$؟ نفترضو rang $p$ فيه $u_p>\ell$.</p><p>حيت croissante، $u_n\ge u_p$ لكل $n\ge p$. ملي نمرو للنهاية، $\ell\ge u_p>\ell$: تناقض. إذن $u_n\le\ell$ لكل $n$.</p>`),
  ];

  C.c11.alt = [
    A('example',
      R`<p>Pour $n\ge1$ : $u_n=1-\frac1n$ et $v_n=1+\frac1n$.</p><ul><li>$(u_n)$ croissante, $(v_n)$ décroissante ;</li><li>$u_n\le v_n$ ;</li><li>$v_n-u_n=\frac2n\to0$.</li></ul><p>Adjacentes, de limite commune $1$, et $1-\frac1n\le1\le1+\frac1n$ à chaque rang.</p>`,
      R`<p>For $n\ge1$: $u_n=1-\frac1n$ and $v_n=1+\frac1n$.</p><ul><li>$(u_n)$ increasing, $(v_n)$ decreasing;</li><li>$u_n\le v_n$;</li><li>$v_n-u_n=\frac2n\to0$.</li></ul><p>Adjacent, with common limit $1$, and $1-\frac1n\le1\le1+\frac1n$ at every rank.</p>`,
      R`<p>لـ $n\ge1$: $u_n=1-\frac1n$ و $v_n=1+\frac1n$.</p><ul><li>$(u_n)$ تزايدية و $(v_n)$ تناقصية؛</li><li>$u_n\le v_n$؛</li><li>$v_n-u_n=\frac2n\to0$.</li></ul><p>متجاورتان، نهايتهما المشتركة $1$، و $1-\frac1n\le1\le1+\frac1n$ عند كل رتبة.</p>`,
      R`<p>لـ $n\ge1$: $u_n=1-\frac1n$ و $v_n=1+\frac1n$.</p><ul><li>$(u_n)$ croissante، $(v_n)$ décroissante؛</li><li>$u_n\le v_n$؛</li><li>$v_n-u_n=\frac2n\to0$.</li></ul><p>Adjacentes، النهاية المشتركة $1$، و $1-\frac1n\le1\le1+\frac1n$ فكل rang.</p>`),
    A('visual',
      R`<p>Dessine les intervalles $[u_n,v_n]$ les uns sous les autres. Chacun est contenu dans le précédent (le bord gauche avance, le bord droit recule), et leur longueur tend vers $0$.</p><p>Ces intervalles emboîtés se resserrent sur un seul point : la limite commune, présente dans tous.</p>`,
      R`<p>Draw the intervals $[u_n,v_n]$ one under the other. Each sits inside the previous one (left end moves right, right end moves left), and their length tends to $0$.</p><p>These nested intervals close in on a single point: the common limit, present in all of them.</p>`,
      R`<p>ارسم المجالات $[u_n,v_n]$ الواحد تحت الآخر. كل مجال محتوى في سابقه (الطرف الأيسر يتقدم والأيمن يتراجع)، وطولها يؤول إلى $0$.</p><p>هذه المجالات المتداخلة تنضغط على نقطة واحدة: النهاية المشتركة الموجودة فيها كلها.</p>`,
      R`<p>رسم les intervalles $[u_n,v_n]$ واحد تحت الآخر. كل واحد داخل اللي قبلو (الطرف اليسري كيتقدم، واليمني كيرجع)، والطول ديالهم كيؤول لـ $0$.</p><p>هاد المجالات اللي داخلين فبعضياتهم كيتزيرو على نقطة وحدة: النهاية المشتركة، اللي كاينة فيهم كاملين.</p>`),
  ];

  C.c12.alt = [
    A('example',
      R`<p>$u_0=1$, $u_{n+1}=\sqrt{2u_n}$, avec $f(x)=\sqrt{2x}$.</p><ol><li>$f([1,2])=[\sqrt2,2]\subset[1,2]$ : intervalle stable ;</li><li>$f$ croissante et $u_1=\sqrt2\ge u_0$ : suite croissante ;</li><li>croissante et majorée par $2$ : converge ;</li><li>$\ell=\sqrt{2\ell}$ donne $\ell=0$ ou $\ell=2$ ; or $\ell\in[1,2]$, donc $\ell=2$.</li></ol>`,
      R`<p>$u_0=1$, $u_{n+1}=\sqrt{2u_n}$, with $f(x)=\sqrt{2x}$.</p><ol><li>$f([1,2])=[\sqrt2,2]\subset[1,2]$: stable interval;</li><li>$f$ increasing and $u_1=\sqrt2\ge u_0$: increasing sequence;</li><li>increasing and bounded by $2$: converges;</li><li>$\ell=\sqrt{2\ell}$ gives $\ell=0$ or $\ell=2$; but $\ell\in[1,2]$, so $\ell=2$.</li></ol>`,
      R`<p>$u_0=1$ و $u_{n+1}=\sqrt{2u_n}$ مع $f(x)=\sqrt{2x}$.</p><ol><li>$f([1,2])=[\sqrt2,2]\subset[1,2]$: مجال مستقر؛</li><li>$f$ تزايدية و $u_1=\sqrt2\ge u_0$: متتالية تزايدية؛</li><li>تزايدية ومكبورة بـ $2$: متقاربة؛</li><li>$\ell=\sqrt{2\ell}$ تعطي $\ell=0$ أو $\ell=2$؛ لكن $\ell\in[1,2]$ إذن $\ell=2$.</li></ol>`,
      R`<p>$u_0=1$، $u_{n+1}=\sqrt{2u_n}$، مع $f(x)=\sqrt{2x}$.</p><ol><li>$f([1,2])=[\sqrt2,2]\subset[1,2]$: intervalle stable؛</li><li>$f$ croissante و $u_1=\sqrt2\ge u_0$: suite croissante؛</li><li>croissante و majorée بـ $2$: converge؛</li><li>$\ell=\sqrt{2\ell}$ كتعطي $\ell=0$ ولا $\ell=2$؛ ولكن $\ell\in[1,2]$، إذن $\ell=2$.</li></ol>`),
    A('visual',
      R`<p>Le dessin « en escalier » : trace $y=f(x)$ et la droite $y=x$. Pars de $u_0$ sur l’axe, monte verticalement jusqu’à la courbe (tu lis $u_1$), puis va horizontalement jusqu’à la droite $y=x$ (tu reportes $u_1$ en abscisse), et recommence.</p><p>L’escalier se dirige vers une intersection de la courbe et de la droite : c’est là que vivent les points fixes.</p>`,
      R`<p>The “staircase” drawing: draw $y=f(x)$ and the line $y=x$. Start from $u_0$ on the axis, go up vertically to the curve (you read $u_1$), then horizontally to the line $y=x$ (you carry $u_1$ to the x-axis), and repeat.</p><p>The staircase heads to an intersection of the curve and the line: that is where the fixed points live.</p>`,
      R`<p>رسم «الدرج»: ارسم $y=f(x)$ والمستقيم $y=x$. انطلق من $u_0$ على المحور، اصعد عموديا إلى المنحنى (تقرأ $u_1$)، ثم أفقيا إلى المستقيم $y=x$ (تنقل $u_1$ إلى محور الأفاصيل)، وأعد.</p><p>يتجه الدرج نحو نقطة تقاطع المنحنى والمستقيم: هناك توجد النقط الصامدة.</p>`,
      R`<p>الرسم "بالدروج": رسم $y=f(x)$ والمستقيم $y=x$. بدا من $u_0$ على المحور، طلع عموديا حتى للمنحنى (كتقرا $u_1$)، من بعد مشي أفقيا حتى للمستقيم $y=x$ (كتنقل $u_1$ للأفاصيل)، وعاود.</p><p>الدروج كيمشي نحو نقطة تقاطع المنحنى والمستقيم: تما فين عايشين les points fixes.</p>`),
  ];

  C.c13.alt = [
    A('example',
      R`<p>Trois suites, trois outils :</p><ul><li>$u_{n+1}=0{,}5u_n+3$ → point fixe $6$ et suite auxiliaire ;</li><li>$\dfrac{(-1)^n}{n^2}$ → encadrement par $\pm\frac1{n^2}$, gendarmes ;</li><li>$\dfrac{n^3}{2^n}$ → croissances comparées, limite $0$.</li></ul><p>Reconnaître la forme a choisi la méthode avant tout calcul.</p>`,
      R`<p>Three sequences, three tools:</p><ul><li>$u_{n+1}=0.5u_n+3$ → fixed point $6$ and auxiliary sequence;</li><li>$\dfrac{(-1)^n}{n^2}$ → bounds $\pm\frac1{n^2}$, squeeze;</li><li>$\dfrac{n^3}{2^n}$ → compared growth, limit $0$.</li></ul><p>Recognising the form picked the method before any computation.</p>`,
      R`<p>ثلاث متتاليات وثلاث أدوات:</p><ul><li>$u_{n+1}=0{,}5u_n+3$ ← النقطة الصامدة $6$ ومتتالية مساعدة؛</li><li>$\dfrac{(-1)^n}{n^2}$ ← التأطير بـ $\pm\frac1{n^2}$، الدركيان؛</li><li>$\dfrac{n^3}{2^n}$ ← التزايدات المقارنة، النهاية $0$.</li></ul><p>التعرف على الشكل اختار الطريقة قبل أي حساب.</p>`,
      R`<p>ثلاثة د الـ suites، ثلاثة د الأدوات:</p><ul><li>$u_{n+1}=0{,}5u_n+3$ ← point fixe $6$ و suite auxiliaire؛</li><li>$\dfrac{(-1)^n}{n^2}$ ← تأطير بـ $\pm\frac1{n^2}$، gendarmes؛</li><li>$\dfrac{n^3}{2^n}$ ← croissances comparées، النهاية $0$.</li></ul><p>تعرف الشكل اختار الطريقة قبل أي حساب.</p>`),
    A('steps',
      R`<p>Avant de rendre une copie sur les suites, relis-toi avec ces questions :</p><ol><li>ai-je donné le terme initial et compté juste les termes ?</li><li>ai-je prouvé la monotonie pour <em>tout</em> $n$, pas sur quelques termes ?</li><li>ai-je prouvé la convergence <em>avant</em> d’écrire $\ell=f(\ell)$ ?</li><li>ai-je choisi la bonne solution grâce à l’intervalle ?</li><li>ai-je vérifié $u_n\ne0$ avant chaque division ?</li></ol>`,
      R`<p>Before handing in a sequences paper, reread with these questions:</p><ol><li>did I give the first term and count the terms correctly?</li><li>did I prove monotonicity for <em>every</em> $n$, not on a few terms?</li><li>did I prove convergence <em>before</em> writing $\ell=f(\ell)$?</li><li>did I pick the right solution using the interval?</li><li>did I check $u_n\ne0$ before each division?</li></ol>`,
      R`<p>قبل تسليم ورقة حول المتتاليات، راجع نفسك بهذه الأسئلة:</p><ol><li>هل أعطيت الحد الأول وعددت الحدود بشكل صحيح؟</li><li>هل أثبت الرتابة لـ<em>كل</em> $n$ وليس على بضعة حدود؟</li><li>هل أثبت التقارب <em>قبل</em> كتابة $\ell=f(\ell)$؟</li><li>هل اخترت الحل الصحيح بفضل المجال؟</li><li>هل تحققت من $u_n\ne0$ قبل كل قسمة؟</li></ol>`,
      R`<p>قبل ما تسلم ورقة على الـ suites، عاود قرا براسك بهاد الأسئلة:</p><ol><li>واش عطيت الـ terme البدئي وحسبت الـ termes مزيان؟</li><li>واش برهنت la monotonie لـ<em>كل</em> $n$، ماشي على شي termes؟</li><li>واش برهنت la convergence <em>قبل</em> ما تكتب $\ell=f(\ell)$؟</li><li>واش اخترت الحل الصحيح بـ l’intervalle؟</li><li>واش تأكدت من $u_n\ne0$ قبل كل قسمة؟</li></ol>`),
  ];
})();
