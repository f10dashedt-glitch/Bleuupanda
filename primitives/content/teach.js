/* Primitives: "explain it differently". Two prepared alternatives per concept, each with an
   approach different from the scientific page and from the simple version (which uses the car
   picture). Written in advance, not generated; examples are invented and none solves a course
   exercise. */
(function () {
  'use strict';
  const C = window.SUITES.concepts, R = String.raw;
  const A = (kind, fr, en, ar, ary) => ({ kind, text: { fr, en, ar, ary } });

  C.p1.alt = [
    A('example',
      R`<p>Est-ce que $F(x)=x\,e^x-e^x$ est une primitive de $f(x)=x\,e^x$ sur $\mathbb R$ ? On ne cherche rien : on dérive.</p><p>$$F'(x)=e^x+x\,e^x-e^x=x\,e^x=f(x)\ ✓$$</p><p>Trouver $F$ était difficile ; vérifier a pris une ligne.</p>`,
      R`<p>Is $F(x)=x\,e^x-e^x$ an antiderivative of $f(x)=x\,e^x$ on $\mathbb R$? We do not search: we differentiate.</p><p>$$F'(x)=e^x+x\,e^x-e^x=x\,e^x=f(x)\ ✓$$</p><p>Finding $F$ was hard; checking took one line.</p>`,
      R`<p>هل $F(x)=x\,e^x-e^x$ دالة أصلية لـ $f(x)=x\,e^x$ على $\mathbb R$؟ لا نبحث عن شيء: نشتق.</p><p>$$F'(x)=e^x+x\,e^x-e^x=x\,e^x=f(x)\ ✓$$</p><p>إيجاد $F$ كان صعبا، أما التحقق فتطلب سطرا واحدا.</p>`,
      R`<p>واش $F(x)=x\,e^x-e^x$ هي primitive ديال $f(x)=x\,e^x$ على $\mathbb R$؟ ما كنقلبو على والو: كنشتقو.</p><p>$$F'(x)=e^x+x\,e^x-e^x=x\,e^x=f(x)\ ✓$$</p><p>تلقى $F$ كان صعيب؛ التحقق خدا سطر واحد.</p>`),
    A('steps',
      R`<p>Pour répondre à « $F$ est-elle une primitive de $f$ sur $I$ ? » :</p><ol><li>vérifier que $F$ est dérivable sur $I$ ;</li><li>calculer $F'(x)$ ;</li><li>simplifier et comparer avec $f(x)$ pour tout $x\in I$ ;</li><li>conclure : oui si $F'=f$ sur tout $I$, non sinon.</li></ol>`,
      R`<p>To answer “is $F$ an antiderivative of $f$ on $I$?”:</p><ol><li>check that $F$ is differentiable on $I$;</li><li>compute $F'(x)$;</li><li>simplify and compare with $f(x)$ for every $x\in I$;</li><li>conclude: yes if $F'=f$ on all of $I$, no otherwise.</li></ol>`,
      R`<p>للإجابة عن «هل $F$ دالة أصلية لـ $f$ على $I$؟»:</p><ol><li>تحقق أن $F$ قابلة للاشتقاق على $I$؛</li><li>احسب $F'(x)$؛</li><li>بسّط وقارن مع $f(x)$ لكل $x\in I$؛</li><li>استنتج: نعم إذا كان $F'=f$ على $I$ كله، ولا في غير ذلك.</li></ol>`,
      R`<p>باش تجاوب على "واش $F$ primitive ديال $f$ على $I$؟":</p><ol><li>تأكد بلي $F$ dérivable على $I$؛</li><li>حسب $F'(x)$؛</li><li>بسط وقارن مع $f(x)$ لكل $x\in I$؛</li><li>استنتج: إيه إلا $F'=f$ على $I$ كامل، لا إلا ماشي هكا.</li></ol>`),
  ];

  C.p2.alt = [
    A('visual',
      R`<p>Vois $\int_a^x f(t)\,dt$ (pour $f\ge0$) comme l’<strong>aire</strong> sous la courbe de $f$, entre $a$ et $x$. Quand $x$ avance d’un tout petit pas $h$, l’aire gagne une fine bande de largeur $h$ et de hauteur $f(x)$.</p><p>L’aire grandit donc au rythme $f(x)$ : sa dérivée est $f$. Et en $x=a$, la bande est vide : l’aire vaut $0$.</p>`,
      R`<p>See $\int_a^x f(t)\,dt$ (for $f\ge0$) as the <strong>area</strong> under the curve of $f$, between $a$ and $x$. When $x$ moves a tiny step $h$, the area gains a thin strip of width $h$ and height $f(x)$.</p><p>So the area grows at rate $f(x)$: its derivative is $f$. And at $x=a$ the strip is empty: the area is $0$.</p>`,
      R`<p>انظر إلى $\int_a^x f(t)\,dt$ (عندما $f\ge0$) كـ<strong>مساحة</strong> تحت منحنى $f$ بين $a$ و $x$. عندما يتقدم $x$ بخطوة صغيرة $h$ تكسب المساحة شريطا رقيقا عرضه $h$ وارتفاعه $f(x)$.</p><p>إذن تكبر المساحة بإيقاع $f(x)$: مشتقتها $f$. وعند $x=a$ يكون الشريط فارغا: المساحة $0$.</p>`,
      R`<p>شوف $\int_a^x f(t)\,dt$ (ملي $f\ge0$) بحال <strong>المساحة</strong> اللي تحت المنحنى ديال $f$، بين $a$ و $x$. ملي $x$ كيتقدم بخطوة صغيرة $h$، المساحة كتربح شريط رقيق، العرض ديالو $h$ والعلو $f(x)$.</p><p>إذن المساحة كتكبر بالإيقاع $f(x)$: المشتقة ديالها $f$. وفـ $x=a$ الشريط خاوي: المساحة $0$.</p>`),
    A('example',
      R`<p>Dérivons $G(x)=\int_0^{x^2}e^{t^2}\,dt$ sans calculer l’intégrale (on ne saurait pas). Ici $u(x)=x^2$, $u'(x)=2x$ et $f(t)=e^{t^2}$ :</p><p>$$G'(x)=2x\,e^{(x^2)^2}=2x\,e^{x^4}.$$</p>`,
      R`<p>Let us differentiate $G(x)=\int_0^{x^2}e^{t^2}\,dt$ without computing the integral (we could not). Here $u(x)=x^2$, $u'(x)=2x$ and $f(t)=e^{t^2}$:</p><p>$$G'(x)=2x\,e^{(x^2)^2}=2x\,e^{x^4}.$$</p>`,
      R`<p>لنشتق $G(x)=\int_0^{x^2}e^{t^2}\,dt$ دون حساب التكامل (لا نستطيع). هنا $u(x)=x^2$ و $u'(x)=2x$ و $f(t)=e^{t^2}$:</p><p>$$G'(x)=2x\,e^{(x^2)^2}=2x\,e^{x^4}.$$</p>`,
      R`<p>نشتقو $G(x)=\int_0^{x^2}e^{t^2}\,dt$ بلا ما نحسبو التكامل (ما نقدروش). هنا $u(x)=x^2$، $u'(x)=2x$ و $f(t)=e^{t^2}$:</p><p>$$G'(x)=2x\,e^{(x^2)^2}=2x\,e^{x^4}.$$</p>`),
  ];

  C.p3.alt = [
    A('visual',
      R`<p>Trace les primitives de $f(x)=2x$ : $x^2$, $x^2+1$, $x^2-3$… Ce sont des paraboles identiques, empilées verticalement.</p><p>À une même abscisse, elles ont toutes la même pente ($2x$) : c’est pour ça qu’elles ont la même dérivée. Une seule information les distingue : leur hauteur, c’est-à-dire $c$.</p>`,
      R`<p>Draw the antiderivatives of $f(x)=2x$: $x^2$, $x^2+1$, $x^2-3$… They are identical parabolas, stacked vertically.</p><p>At the same abscissa they all have the same slope ($2x$): that is why they share a derivative. Only one thing tells them apart: their height, that is $c$.</p>`,
      R`<p>ارسم الدوال الأصلية لـ $f(x)=2x$: $x^2$ و $x^2+1$ و $x^2-3$… إنها شلجميات متطابقة مكدسة عموديا.</p><p>عند نفس الأفصول لها جميعا نفس الميل ($2x$)، ولذلك لها نفس المشتقة. شيء واحد يميزها: ارتفاعها، أي $c$.</p>`,
      R`<p>رسم les primitives ديال $f(x)=2x$: $x^2$، $x^2+1$، $x^2-3$… كلهم paraboles متشابهين، فوق بعضياتهم.</p><p>فنفس l’abscisse، عندهم كاملين نفس الميل ($2x$): على داكشي عندهم نفس المشتقة. حاجة وحدة كتفرق بيناتهم: العلو، يعني $c$.</p>`),
    A('example',
      R`<p>$F(x)=x^2+2x$ et $G(x)=(x+1)^2$ sont-elles toutes deux des primitives de $2x+2$ ? $F'(x)=2x+2$ et $G'(x)=2(x+1)=2x+2$ : oui.</p><p>Elles ne se ressemblent pas, mais $G(x)-F(x)=x^2+2x+1-x^2-2x=1$ : elles diffèrent d’une constante, comme le théorème l’annonce.</p>`,
      R`<p>Are $F(x)=x^2+2x$ and $G(x)=(x+1)^2$ both antiderivatives of $2x+2$? $F'(x)=2x+2$ and $G'(x)=2(x+1)=2x+2$: yes.</p><p>They do not look alike, but $G(x)-F(x)=x^2+2x+1-x^2-2x=1$: they differ by a constant, as the theorem says.</p>`,
      R`<p>هل $F(x)=x^2+2x$ و $G(x)=(x+1)^2$ دالتان أصليتان لـ $2x+2$؟ $F'(x)=2x+2$ و $G'(x)=2(x+1)=2x+2$: نعم.</p><p>لا تتشابهان، لكن $G(x)-F(x)=x^2+2x+1-x^2-2x=1$: تختلفان بثابتة كما تنص المبرهنة.</p>`,
      R`<p>واش $F(x)=x^2+2x$ و $G(x)=(x+1)^2$ بجوج primitives ديال $2x+2$؟ $F'(x)=2x+2$ و $G'(x)=2(x+1)=2x+2$: إيه.</p><p>ما كيتشابهوش، ولكن $G(x)-F(x)=x^2+2x+1-x^2-2x=1$: الفرق بيناتهم ثابتة، كيف قال الـ théorème.</p>`),
  ];

  C.p4.alt = [
    A('example',
      R`<p>Primitive de $f(x)=e^{2x}$ sur $\mathbb R$ qui vaut $1$ en $0$ :</p><ul><li>une primitive : $\frac12e^{2x}$ ;</li><li>toutes : $\frac12e^{2x}+c$ ;</li><li>condition : $\frac12+c=1$, donc $c=\frac12$ ;</li><li>$F_0(x)=\frac12e^{2x}+\frac12$.</li></ul><p>Contrôle : $F_0(0)=\frac12+\frac12=1$ ✓.</p>`,
      R`<p>Antiderivative of $f(x)=e^{2x}$ on $\mathbb R$ equal to $1$ at $0$:</p><ul><li>one antiderivative: $\frac12e^{2x}$;</li><li>all of them: $\frac12e^{2x}+c$;</li><li>condition: $\frac12+c=1$, so $c=\frac12$;</li><li>$F_0(x)=\frac12e^{2x}+\frac12$.</li></ul><p>Check: $F_0(0)=\frac12+\frac12=1$ ✓.</p>`,
      R`<p>الدالة الأصلية لـ $f(x)=e^{2x}$ على $\mathbb R$ التي تساوي $1$ عند $0$:</p><ul><li>دالة أصلية: $\frac12e^{2x}$؛</li><li>جميعها: $\frac12e^{2x}+c$؛</li><li>الشرط: $\frac12+c=1$ إذن $c=\frac12$؛</li><li>$F_0(x)=\frac12e^{2x}+\frac12$.</li></ul><p>تحقق: $F_0(0)=\frac12+\frac12=1$ ✓.</p>`,
      R`<p>Primitive ديال $f(x)=e^{2x}$ على $\mathbb R$ اللي كتساوي $1$ فـ $0$:</p><ul><li>وحدة: $\frac12e^{2x}$؛</li><li>كاملين: $\frac12e^{2x}+c$؛</li><li>الشرط: $\frac12+c=1$، إذن $c=\frac12$؛</li><li>$F_0(x)=\frac12e^{2x}+\frac12$.</li></ul><p>التحقق: $F_0(0)=\frac12+\frac12=1$ ✓.</p>`),
    A('visual',
      R`<p>Imagine toute la famille des primitives : des courbes identiques empilées verticalement, qui remplissent le plan sans se croiser. Par un point $(x_0,y_0)$ donné passe <strong>exactement une</strong> de ces courbes.</p><p>La condition initiale, c’est choisir ce point : elle sélectionne une courbe et une seule.</p>`,
      R`<p>Picture the whole family of antiderivatives: identical curves stacked vertically, filling the plane without crossing. Through a given point $(x_0,y_0)$ passes <strong>exactly one</strong> of these curves.</p><p>The initial condition is choosing that point: it selects one curve and only one.</p>`,
      R`<p>تخيل عائلة الدوال الأصلية كلها: منحنيات متطابقة مكدسة عموديا تملأ المستوى دون أن تتقاطع. من نقطة معطاة $(x_0,y_0)$ يمر <strong>منحنى واحد بالضبط</strong>.</p><p>الشرط البدئي هو اختيار هذه النقطة: يختار منحنى واحدا لا غير.</p>`,
      R`<p>تخيل العائلة كاملة ديال les primitives: منحنيات متشابهين فوق بعضياتهم، كيعمرو المستوى بلا ما يتقاطعو. من نقطة $(x_0,y_0)$ كيدوز <strong>منحنى واحد بالضبط</strong>.</p><p>الشرط البدئي هو تختار هاد النقطة: كيختار منحنى واحد وصافي.</p>`),
  ];

  C.p5.alt = [
    A('example',
      R`<p>Primitive de $f(x)=4x^3-6x+\frac{2}{x^2}$ sur $]0,+\infty[$, morceau par morceau :</p><ul><li>$4x^3\to x^4$ ;</li><li>$-6x\to-3x^2$ ;</li><li>$2x^{-2}\to2\cdot\frac{x^{-1}}{-1}=-\frac2x$.</li></ul><p>Donc $F(x)=x^4-3x^2-\frac2x$. Contrôle : $F'(x)=4x^3-6x+\frac2{x^2}$ ✓.</p>`,
      R`<p>Antiderivative of $f(x)=4x^3-6x+\frac{2}{x^2}$ on $]0,+\infty[$, piece by piece:</p><ul><li>$4x^3\to x^4$;</li><li>$-6x\to-3x^2$;</li><li>$2x^{-2}\to2\cdot\frac{x^{-1}}{-1}=-\frac2x$.</li></ul><p>So $F(x)=x^4-3x^2-\frac2x$. Check: $F'(x)=4x^3-6x+\frac2{x^2}$ ✓.</p>`,
      R`<p>دالة أصلية لـ $f(x)=4x^3-6x+\frac{2}{x^2}$ على $]0,+\infty[$، جزءا جزءا:</p><ul><li>$4x^3\to x^4$؛</li><li>$-6x\to-3x^2$؛</li><li>$2x^{-2}\to2\cdot\frac{x^{-1}}{-1}=-\frac2x$.</li></ul><p>إذن $F(x)=x^4-3x^2-\frac2x$. تحقق: $F'(x)=4x^3-6x+\frac2{x^2}$ ✓.</p>`,
      R`<p>Primitive ديال $f(x)=4x^3-6x+\frac{2}{x^2}$ على $]0,+\infty[$، طرف بطرف:</p><ul><li>$4x^3\to x^4$؛</li><li>$-6x\to-3x^2$؛</li><li>$2x^{-2}\to2\cdot\frac{x^{-1}}{-1}=-\frac2x$.</li></ul><p>إذن $F(x)=x^4-3x^2-\frac2x$. التحقق: $F'(x)=4x^3-6x+\frac2{x^2}$ ✓.</p>`),
    A('proof',
      R`<p>Pourquoi « primitive du produit = produit des primitives » est faux, sur un autre exemple : $f(x)=1$ et $g(x)=x$, de primitives $F=x$ et $G=\frac{x^2}{2}$.</p><p>$FG=\frac{x^3}{2}$ a pour dérivée $\frac{3x^2}{2}$, alors que $fg=x$. Un seul contre-exemple suffit à tuer une règle.</p>`,
      R`<p>Why “antiderivative of a product = product of antiderivatives” is false, on another example: $f(x)=1$ and $g(x)=x$, with antiderivatives $F=x$ and $G=\frac{x^2}{2}$.</p><p>$FG=\frac{x^3}{2}$ has derivative $\frac{3x^2}{2}$, while $fg=x$. One counterexample is enough to kill a rule.</p>`,
      R`<p>لماذا «أصلية الجداء = جداء الأصليتين» خاطئة، بمثال آخر: $f(x)=1$ و $g(x)=x$، أصليتاهما $F=x$ و $G=\frac{x^2}{2}$.</p><p>مشتقة $FG=\frac{x^3}{2}$ هي $\frac{3x^2}{2}$، بينما $fg=x$. مثال مضاد واحد يكفي لإسقاط قاعدة.</p>`,
      R`<p>علاش "primitive ديال الجداء = جداء les primitives" غالطة، بمثال آخر: $f(x)=1$ و $g(x)=x$، les primitives ديالهم $F=x$ و $G=\frac{x^2}{2}$.</p><p>$FG=\frac{x^3}{2}$ المشتقة ديالها $\frac{3x^2}{2}$، و $fg=x$. مثال مضاد واحد كافي باش يطيح قاعدة.</p>`),
  ];

  C.p6.alt = [
    A('example',
      R`<p>Deux racines réécrites en puissances, sur $]0,+\infty[$ :</p><ul><li>$\frac{1}{\sqrt x}=x^{-1/2}$ : exposant $+1$ donne $\frac12$, on divise par $\frac12$ : $2\sqrt x$ ;</li><li>$x\sqrt x=x^{3/2}$ : exposant $\frac52$, on divise par $\frac52$ : $\frac25x^{5/2}=\frac25x^2\sqrt x$.</li></ul>`,
      R`<p>Two roots rewritten as powers, on $]0,+\infty[$:</p><ul><li>$\frac{1}{\sqrt x}=x^{-1/2}$: exponent $+1$ gives $\frac12$, divide by $\frac12$: $2\sqrt x$;</li><li>$x\sqrt x=x^{3/2}$: exponent $\frac52$, divide by $\frac52$: $\frac25x^{5/2}=\frac25x^2\sqrt x$.</li></ul>`,
      R`<p>جذران يُعاد كتابتهما كقوى على $]0,+\infty[$:</p><ul><li>$\frac{1}{\sqrt x}=x^{-1/2}$: الأس زائد 1 يعطي $\frac12$، نقسم على $\frac12$: $2\sqrt x$؛</li><li>$x\sqrt x=x^{3/2}$: الأس $\frac52$، نقسم على $\frac52$: $\frac25x^{5/2}=\frac25x^2\sqrt x$.</li></ul>`,
      R`<p>جوج جذور مكتوبين على شكل قوى، على $]0,+\infty[$:</p><ul><li>$\frac{1}{\sqrt x}=x^{-1/2}$: الأس زايد 1 كيعطي $\frac12$، كنقسمو على $\frac12$: $2\sqrt x$؛</li><li>$x\sqrt x=x^{3/2}$: الأس $\frac52$، كنقسمو على $\frac52$: $\frac25x^{5/2}=\frac25x^2\sqrt x$.</li></ul>`),
    A('steps',
      R`<p>Cinq gestes pour toute puissance :</p><ol><li>réécrire en $x^r$ ;</li><li>vérifier $r\neq-1$ ;</li><li>ajouter 1 à l’exposant ;</li><li>diviser par le nouvel exposant ;</li><li>revenir à l’écriture avec racines, et dériver pour contrôler.</li></ol>`,
      R`<p>Five moves for any power:</p><ol><li>rewrite as $x^r$;</li><li>check $r\neq-1$;</li><li>add 1 to the exponent;</li><li>divide by the new exponent;</li><li>go back to root notation, and differentiate to check.</li></ol>`,
      R`<p>خمس حركات لكل قوة:</p><ol><li>أعد الكتابة على شكل $x^r$؛</li><li>تحقق أن $r\neq-1$؛</li><li>أضف 1 إلى الأس؛</li><li>اقسم على الأس الجديد؛</li><li>عد إلى الكتابة بالجذور، واشتق للتحقق.</li></ol>`,
      R`<p>خمسة د الحركات لأي قوة:</p><ol><li>عاود كتب على شكل $x^r$؛</li><li>تأكد بلي $r\neq-1$؛</li><li>زيد 1 فالأس؛</li><li>قسم على الأس الجديد؛</li><li>رجع للكتابة بالجذور، واشتق باش تتأكد.</li></ol>`),
  ];

  C.p7.alt = [
    A('example',
      R`<p>Trois lignes du tableau en action :</p><ul><li>$e^{-2x}$ : $a=-2$, primitive $-\frac12e^{-2x}$ ;</li><li>$2^x$ : primitive $\frac{2^x}{\ln2}$ ;</li><li>$\frac3x$ sur $]0,+\infty[$ : primitive $3\ln x$.</li></ul><p>Contrôle de la première : $\left(-\frac12e^{-2x}\right)'=-\frac12\times(-2)e^{-2x}=e^{-2x}$ ✓.</p>`,
      R`<p>Three table rows in action:</p><ul><li>$e^{-2x}$: $a=-2$, antiderivative $-\frac12e^{-2x}$;</li><li>$2^x$: antiderivative $\frac{2^x}{\ln2}$;</li><li>$\frac3x$ on $]0,+\infty[$: antiderivative $3\ln x$.</li></ul><p>Check of the first: $\left(-\frac12e^{-2x}\right)'=-\frac12\times(-2)e^{-2x}=e^{-2x}$ ✓.</p>`,
      R`<p>ثلاثة أسطر من الجدول في التطبيق:</p><ul><li>$e^{-2x}$: $a=-2$، دالة أصلية $-\frac12e^{-2x}$؛</li><li>$2^x$: دالة أصلية $\frac{2^x}{\ln2}$؛</li><li>$\frac3x$ على $]0,+\infty[$: دالة أصلية $3\ln x$.</li></ul><p>تحقق من الأولى: $\left(-\frac12e^{-2x}\right)'=-\frac12\times(-2)e^{-2x}=e^{-2x}$ ✓.</p>`,
      R`<p>ثلاثة د السطور ديال الجدول فالخدمة:</p><ul><li>$e^{-2x}$: $a=-2$، primitive $-\frac12e^{-2x}$؛</li><li>$2^x$: primitive $\frac{2^x}{\ln2}$؛</li><li>$\frac3x$ على $]0,+\infty[$: primitive $3\ln x$.</li></ul><p>التحقق ديال الأولى: $\left(-\frac12e^{-2x}\right)'=-\frac12\times(-2)e^{-2x}=e^{-2x}$ ✓.</p>`),
    A('visual',
      R`<p>Trace $\frac1x$ : deux branches séparées par l’axe des ordonnées. Une primitive se construit sur <strong>une</strong> branche à la fois : $\ln x$ à droite, $\ln(-x)$ à gauche.</p><p>$\ln|x|$ réunit les deux écritures, mais on travaille toujours sur un seul des deux intervalles : on ne « traverse » pas $0$.</p>`,
      R`<p>Draw $\frac1x$: two branches separated by the vertical axis. An antiderivative is built on <strong>one</strong> branch at a time: $\ln x$ on the right, $\ln(-x)$ on the left.</p><p>$\ln|x|$ merges the two formulas, but you always work on only one of the two intervals: you never “cross” $0$.</p>`,
      R`<p>ارسم $\frac1x$: فرعان يفصلهما محور الأراتيب. تُبنى الدالة الأصلية على فرع <strong>واحد</strong> في كل مرة: $\ln x$ على اليمين و $\ln(-x)$ على اليسار.</p><p>$\ln|x|$ تجمع الكتابتين، لكننا نشتغل دائما على مجال واحد من المجالين: لا «نعبر» $0$.</p>`,
      R`<p>رسم $\frac1x$: جوج فروع مفرقين بمحور الأراتيب. La primitive كتتبنى على فرع <strong>واحد</strong> فكل مرة: $\ln x$ على اليمين، و $\ln(-x)$ على اليسار.</p><p>$\ln|x|$ كتجمع جوج الكتابات، ولكن ديما خدامين على intervalle واحد من جوج: ما كنقطعوش $0$.</p>`),
  ];

  C.p8.alt = [
    A('example',
      R`<p>Le facteur $\frac1a$ en pratique :</p><ul><li>$\sin(3x)$ : primitive $-\frac13\cos(3x)$ ;</li><li>$\cos\left(2x+\frac\pi3\right)$ : primitive $\frac12\sin\left(2x+\frac\pi3\right)$.</li></ul><p>Contrôle : $\left(-\frac13\cos3x\right)'=-\frac13\times(-3\sin3x)=\sin3x$ ✓. Le $\frac\pi3$ ne change rien au facteur.</p>`,
      R`<p>The $\frac1a$ factor in practice:</p><ul><li>$\sin(3x)$: antiderivative $-\frac13\cos(3x)$;</li><li>$\cos\left(2x+\frac\pi3\right)$: antiderivative $\frac12\sin\left(2x+\frac\pi3\right)$.</li></ul><p>Check: $\left(-\frac13\cos3x\right)'=-\frac13\times(-3\sin3x)=\sin3x$ ✓. The $\frac\pi3$ changes nothing in the factor.</p>`,
      R`<p>المعامل $\frac1a$ في التطبيق:</p><ul><li>$\sin(3x)$: دالة أصلية $-\frac13\cos(3x)$؛</li><li>$\cos\left(2x+\frac\pi3\right)$: دالة أصلية $\frac12\sin\left(2x+\frac\pi3\right)$.</li></ul><p>تحقق: $\left(-\frac13\cos3x\right)'=-\frac13\times(-3\sin3x)=\sin3x$ ✓. والحد $\frac\pi3$ لا يغير شيئا في المعامل.</p>`,
      R`<p>المعامل $\frac1a$ فالخدمة:</p><ul><li>$\sin(3x)$: primitive $-\frac13\cos(3x)$؛</li><li>$\cos\left(2x+\frac\pi3\right)$: primitive $\frac12\sin\left(2x+\frac\pi3\right)$.</li></ul><p>التحقق: $\left(-\frac13\cos3x\right)'=-\frac13\times(-3\sin3x)=\sin3x$ ✓. و $\frac\pi3$ ما كتبدل والو فالمعامل.</p>`),
    A('visual',
      R`<p>Place $\sin$, $\cos$, $-\sin$, $-\cos$ aux quatre coins d’un carré, dans cet ordre. Dériver, c’est avancer d’un coin : $\sin\to\cos\to-\sin\to-\cos\to\sin$.</p><p>Primitiver, c’est reculer d’un coin : la primitive de $\sin$ est le coin d’avant, $-\cos$ ; celle de $\cos$ est $\sin$.</p>`,
      R`<p>Put $\sin$, $\cos$, $-\sin$, $-\cos$ at the four corners of a square, in that order. Differentiating moves one corner forward: $\sin\to\cos\to-\sin\to-\cos\to\sin$.</p><p>Taking an antiderivative moves one corner back: the antiderivative of $\sin$ is the previous corner, $-\cos$; that of $\cos$ is $\sin$.</p>`,
      R`<p>ضع $\sin$ و $\cos$ و $-\sin$ و $-\cos$ في الزوايا الأربع لمربع بهذا الترتيب. الاشتقاق تقدم بزاوية: $\sin\to\cos\to-\sin\to-\cos\to\sin$.</p><p>والدالة الأصلية رجوع بزاوية: أصلية $\sin$ هي الزاوية السابقة $-\cos$، وأصلية $\cos$ هي $\sin$.</p>`,
      R`<p>حط $\sin$، $\cos$، $-\sin$، $-\cos$ فربعة د الزوايا ديال مربع، بهاد الترتيب. الاشتقاق هو تقدم بزاوية: $\sin\to\cos\to-\sin\to-\cos\to\sin$.</p><p>La primitive هي ترجع بزاوية: primitive ديال $\sin$ هي الزاوية اللي قبل، $-\cos$؛ وديال $\cos$ هي $\sin$.</p>`),
  ];

  C.p9.alt = [
    A('example',
      R`<p>Deux formes composées reconnues :</p><ul><li>$2x\,(x^2+1)^3$ : $u=x^2+1$, $u'=2x$ présent ; primitive $\frac{(x^2+1)^4}{4}$ ;</li><li>$\frac{x}{\sqrt{x^2+1}}=\frac{2x}{2\sqrt{x^2+1}}$ : forme $\frac{u'}{2\sqrt u}$ ; primitive $\sqrt{x^2+1}$.</li></ul>`,
      R`<p>Two composite forms recognised:</p><ul><li>$2x\,(x^2+1)^3$: $u=x^2+1$, $u'=2x$ present; antiderivative $\frac{(x^2+1)^4}{4}$;</li><li>$\frac{x}{\sqrt{x^2+1}}=\frac{2x}{2\sqrt{x^2+1}}$: form $\frac{u'}{2\sqrt u}$; antiderivative $\sqrt{x^2+1}$.</li></ul>`,
      R`<p>شكلان مركبان تم التعرف عليهما:</p><ul><li>$2x\,(x^2+1)^3$: $u=x^2+1$ و $u'=2x$ موجودة؛ الدالة الأصلية $\frac{(x^2+1)^4}{4}$؛</li><li>$\frac{x}{\sqrt{x^2+1}}=\frac{2x}{2\sqrt{x^2+1}}$: الشكل $\frac{u'}{2\sqrt u}$؛ الدالة الأصلية $\sqrt{x^2+1}$.</li></ul>`,
      R`<p>جوج أشكال مركبين عرفناهم:</p><ul><li>$2x\,(x^2+1)^3$: $u=x^2+1$، و $u'=2x$ كاينة؛ primitive $\frac{(x^2+1)^4}{4}$؛</li><li>$\frac{x}{\sqrt{x^2+1}}=\frac{2x}{2\sqrt{x^2+1}}$: الشكل $\frac{u'}{2\sqrt u}$؛ primitive $\sqrt{x^2+1}$.</li></ul>`),
    A('steps',
      R`<p>Devant une expression compliquée :</p><ol><li>repérer la « coquille » (puissance, racine, inverse du carré) ;</li><li>noter $u$ ce qu’il y a dedans ;</li><li>calculer $u'$ ;</li><li>chercher $u'$ en facteur : présent, présent à une constante près, ou absent ;</li><li>présent : lire le tableau ; à une constante près : ajuster ; absent : changer de méthode.</li></ol>`,
      R`<p>Facing a complicated expression:</p><ol><li>spot the “shell” (power, root, inverse square);</li><li>call $u$ what is inside;</li><li>compute $u'$;</li><li>look for $u'$ as a factor: present, present up to a constant, or absent;</li><li>present: read the table; up to a constant: adjust; absent: change method.</li></ol>`,
      R`<p>أمام تعبير معقد:</p><ol><li>حدد «الغلاف» (قوة، جذر، مقلوب مربع)؛</li><li>سمّ $u$ ما بداخله؛</li><li>احسب $u'$؛</li><li>ابحث عن $u'$ كعامل: موجود، أو موجود بمعامل ثابت، أو غائب؛</li><li>موجود: اقرأ الجدول؛ بمعامل ثابت: صحح؛ غائب: غيّر الطريقة.</li></ol>`,
      R`<p>قدام تعبير معقد:</p><ol><li>عرف "القشرة" (قوة، جذر، مقلوب مربع)؛</li><li>سمي $u$ اللي داخل؛</li><li>حسب $u'$؛</li><li>قلب على $u'$ مضروبة: كاينة، كاينة بثابتة، ولا ما كايناش؛</li><li>كاينة: قرا الجدول؛ بثابتة: صلح؛ ما كايناش: بدل الطريقة.</li></ol>`),
  ];

  C.p10.alt = [
    A('example',
      R`<p>Deux fractions « dérivée sur fonction » :</p><ul><li>$\frac{3x^2}{x^3+1}$ sur $]-1,+\infty[$ : le haut est la dérivée du bas, qui y est positif ; primitive $\ln(x^3+1)$ ;</li><li>$\frac{1}{2x+5}=\frac12\cdot\frac{2}{2x+5}$ : primitive $\frac12\ln|2x+5|$ sur chaque intervalle où $2x+5\neq0$.</li></ul>`,
      R`<p>Two “derivative over function” fractions:</p><ul><li>$\frac{3x^2}{x^3+1}$ on $]-1,+\infty[$: the top is the derivative of the bottom, which is positive there; antiderivative $\ln(x^3+1)$;</li><li>$\frac{1}{2x+5}=\frac12\cdot\frac{2}{2x+5}$: antiderivative $\frac12\ln|2x+5|$ on each interval where $2x+5\neq0$.</li></ul>`,
      R`<p>كسران من نوع «مشتقة على دالة»:</p><ul><li>$\frac{3x^2}{x^3+1}$ على $]-1,+\infty[$: البسط مشتقة المقام، والمقام موجب هناك؛ الدالة الأصلية $\ln(x^3+1)$؛</li><li>$\frac{1}{2x+5}=\frac12\cdot\frac{2}{2x+5}$: الدالة الأصلية $\frac12\ln|2x+5|$ على كل مجال يكون فيه $2x+5\neq0$.</li></ul>`,
      R`<p>جوج كسور من نوع "المشتقة على الدالة":</p><ul><li>$\frac{3x^2}{x^3+1}$ على $]-1,+\infty[$: اللي الفوق هو المشتقة ديال اللي التحت، واللي التحت موجب تما؛ primitive $\ln(x^3+1)$؛</li><li>$\frac{1}{2x+5}=\frac12\cdot\frac{2}{2x+5}$: primitive $\frac12\ln|2x+5|$ على كل intervalle فين $2x+5\neq0$.</li></ul>`),
    A('steps',
      R`<p>Le test en trois questions, devant une fraction :</p><ol><li>le bas est-il élevé à une puissance ? Si oui (comme $u^2$), ce n’est <strong>pas</strong> un logarithme ;</li><li>la dérivée du bas est-elle en haut, à une constante près ? Si oui, c’est $k\ln|u|$ ;</li><li>le bas garde-t-il un signe fixe sur l’intervalle ? Si positif, on écrit $\ln u$ sans valeur absolue.</li></ol>`,
      R`<p>The three-question test, facing a fraction:</p><ol><li>is the bottom raised to a power? If so (like $u^2$), it is <strong>not</strong> a logarithm;</li><li>is the derivative of the bottom on top, up to a constant? If so, it is $k\ln|u|$;</li><li>does the bottom keep one sign on the interval? If positive, write $\ln u$ without absolute value.</li></ol>`,
      R`<p>الاختبار في ثلاثة أسئلة أمام كسر:</p><ol><li>هل المقام مرفوع إلى قوة؟ إذا كان كذلك (مثل $u^2$) فهو <strong>ليس</strong> لوغاريتما؛</li><li>هل مشتقة المقام في البسط بمعامل ثابت؟ إذا كان كذلك فهو $k\ln|u|$؛</li><li>هل يحافظ المقام على إشارة ثابتة في المجال؟ إذا كان موجبا نكتب $\ln u$ دون قيمة مطلقة.</li></ol>`,
      R`<p>الاختبار فثلاثة د الأسئلة، قدام كسر:</p><ol><li>واش اللي التحت مرفوع لقوة؟ إلا إيه (بحال $u^2$)، <strong>ماشي</strong> لوغاريتم؛</li><li>واش المشتقة ديال اللي التحت كاينة الفوق، بثابتة؟ إلا إيه، هي $k\ln|u|$؛</li><li>واش اللي التحت عندو إشارة ثابتة فـ l’intervalle؟ إلا موجب، كنكتبو $\ln u$ بلا valeur absolue.</li></ol>`),
  ];

  C.p11.alt = [
    A('example',
      R`<p>Deux composées lues à l’envers :</p><ul><li>$\cos x\,e^{\sin x}$ : dedans $u=\sin x$, devant $u'=\cos x$ ; primitive $e^{\sin x}$ ;</li><li>$x\sin(x^2)=\frac12\cdot2x\sin(x^2)$ : $u=x^2$ ; primitive $-\frac12\cos(x^2)$.</li></ul>`,
      R`<p>Two composites read backwards:</p><ul><li>$\cos x\,e^{\sin x}$: inside $u=\sin x$, in front $u'=\cos x$; antiderivative $e^{\sin x}$;</li><li>$x\sin(x^2)=\frac12\cdot2x\sin(x^2)$: $u=x^2$; antiderivative $-\frac12\cos(x^2)$.</li></ul>`,
      R`<p>دالتان مركبتان مقروءتان بالعكس:</p><ul><li>$\cos x\,e^{\sin x}$: في الداخل $u=\sin x$ وأمامها $u'=\cos x$؛ الدالة الأصلية $e^{\sin x}$؛</li><li>$x\sin(x^2)=\frac12\cdot2x\sin(x^2)$: $u=x^2$؛ الدالة الأصلية $-\frac12\cos(x^2)$.</li></ul>`,
      R`<p>جوج دوال مركبين مقريين بالمقلوب:</p><ul><li>$\cos x\,e^{\sin x}$: داخل $u=\sin x$، وقدام $u'=\cos x$؛ primitive $e^{\sin x}$؛</li><li>$x\sin(x^2)=\frac12\cdot2x\sin(x^2)$: $u=x^2$؛ primitive $-\frac12\cos(x^2)$.</li></ul>`),
    A('proof',
      R`<p>Vérifions un résultat du tableau en le dérivant. On annonce qu’une primitive de $\frac{1}{1+4x^2}$ est $\frac12\arctan(2x)$ :</p><p>$$\left(\tfrac12\arctan(2x)\right)'=\frac12\cdot\frac{2}{1+(2x)^2}=\frac{1}{1+4x^2}\ ✓$$</p><p>La règle « dérivée d’une composée » appliquée dans un sens donne la forme de la primitive dans l’autre.</p>`,
      R`<p>Let us check a table result by differentiating it. We claim an antiderivative of $\frac{1}{1+4x^2}$ is $\frac12\arctan(2x)$:</p><p>$$\left(\tfrac12\arctan(2x)\right)'=\frac12\cdot\frac{2}{1+(2x)^2}=\frac{1}{1+4x^2}\ ✓$$</p><p>The chain rule applied one way gives the antiderivative form the other way.</p>`,
      R`<p>لنتحقق من نتيجة في الجدول باشتقاقها. نقول إن دالة أصلية لـ $\frac{1}{1+4x^2}$ هي $\frac12\arctan(2x)$:</p><p>$$\left(\tfrac12\arctan(2x)\right)'=\frac12\cdot\frac{2}{1+(2x)^2}=\frac{1}{1+4x^2}\ ✓$$</p><p>قاعدة مشتقة دالة مركبة في اتجاه تعطي شكل الدالة الأصلية في الاتجاه الآخر.</p>`,
      R`<p>نتأكدو من نتيجة فالجدول بالاشتقاق. كنقولو بلي primitive ديال $\frac{1}{1+4x^2}$ هي $\frac12\arctan(2x)$:</p><p>$$\left(\tfrac12\arctan(2x)\right)'=\frac12\cdot\frac{2}{1+(2x)^2}=\frac{1}{1+4x^2}\ ✓$$</p><p>قاعدة مشتقة الدالة المركبة فاتجاه كتعطي الشكل ديال la primitive فالاتجاه الآخر.</p>`),
  ];

  C.p12.alt = [
    A('example',
      R`<p>Deux transformations :</p><ul><li><strong>linéariser</strong> $\sin^2x=\frac{1-\cos2x}{2}$ : primitive $\frac x2-\frac14\sin2x$ ;</li><li><strong>décomposer</strong> $\frac{x^2+1}{x}=x+\frac1x$ sur $]0,+\infty[$ : primitive $\frac{x^2}{2}+\ln x$.</li></ul><p>Dans les deux cas, la fonction n’a pas changé : seule son écriture a changé.</p>`,
      R`<p>Two transformations:</p><ul><li><strong>linearise</strong> $\sin^2x=\frac{1-\cos2x}{2}$: antiderivative $\frac x2-\frac14\sin2x$;</li><li><strong>split</strong> $\frac{x^2+1}{x}=x+\frac1x$ on $]0,+\infty[$: antiderivative $\frac{x^2}{2}+\ln x$.</li></ul><p>In both cases the function did not change: only how it is written.</p>`,
      R`<p>تحويلان:</p><ul><li><strong>الخطية</strong> $\sin^2x=\frac{1-\cos2x}{2}$: الدالة الأصلية $\frac x2-\frac14\sin2x$؛</li><li><strong>التفكيك</strong> $\frac{x^2+1}{x}=x+\frac1x$ على $]0,+\infty[$: الدالة الأصلية $\frac{x^2}{2}+\ln x$.</li></ul><p>في الحالتين لم تتغير الدالة: تغيرت كتابتها فقط.</p>`,
      R`<p>جوج تحويلات:</p><ul><li><strong>Linéariser</strong> $\sin^2x=\frac{1-\cos2x}{2}$: primitive $\frac x2-\frac14\sin2x$؛</li><li><strong>نفككو</strong> $\frac{x^2+1}{x}=x+\frac1x$ على $]0,+\infty[$: primitive $\frac{x^2}{2}+\ln x$.</li></ul><p>فجوج الحالات، الدالة ما تبدلاتش: غير الكتابة ديالها اللي تبدلات.</p>`),
    A('steps',
      R`<p>L’ordre des questions quand rien ne colle :</p><ol><li>la forme est-elle là à un <strong>nombre</strong> près ? → ajuster ;</li><li>est-ce une fraction « trop lourde » (degré du haut $\ge$ degré du bas) ? → décomposer ;</li><li>est-ce un $\cos^2$ ou un $\sin^2$ ? → linéariser ;</li><li>sinon, il manque un facteur en $x$ : ce n’est pas cette forme, cherche une autre ligne.</li></ol>`,
      R`<p>The order of questions when nothing fits:</p><ol><li>is the form there up to a <strong>number</strong>? → adjust;</li><li>is it a “top-heavy” fraction (degree of top $\ge$ degree of bottom)? → split;</li><li>is it a $\cos^2$ or $\sin^2$? → linearise;</li><li>otherwise a factor in $x$ is missing: it is not this form, look for another row.</li></ol>`,
      R`<p>ترتيب الأسئلة عندما لا يتطابق شيء:</p><ol><li>هل الشكل موجود بـ<strong>عدد</strong>؟ ← صحح؛</li><li>هل هو كسر «ثقيل» (درجة البسط $\ge$ درجة المقام)؟ ← فكك؛</li><li>هل هو $\cos^2$ أو $\sin^2$؟ ← حوله إلى مجموع؛</li><li>وإلا فهناك عامل بـ $x$ ناقص: ليس هذا الشكل، ابحث عن سطر آخر.</li></ol>`,
      R`<p>الترتيب ديال الأسئلة ملي حتى حاجة ما كتطابق:</p><ol><li>واش الشكل كاين بـ<strong>عدد</strong>؟ ← صلح؛</li><li>واش كسر "تقيل" (درجة الفوق $\ge$ درجة التحت)؟ ← فكك؛</li><li>واش $\cos^2$ ولا $\sin^2$؟ ← linéariser؛</li><li>وإلا لا، ناقص معامل فيه $x$: ماشي هاد الشكل، قلب على سطر آخر.</li></ol>`),
  ];

  C.p13.alt = [
    A('example',
      R`<p>La méthode complète sur $f(x)=\frac{2x}{x^2+4}$ :</p><ol><li><strong>intervalle :</strong> $\mathbb R$, où $f$ est continue ;</li><li><strong>forme :</strong> $\frac{u'}{u}$ avec $u=x^2+4>0$ ;</li><li><strong>primitives :</strong> $\ln(x^2+4)+c$ ;</li><li><strong>vérifier :</strong> $\left(\ln(x^2+4)\right)'=\frac{2x}{x^2+4}$ ✓.</li></ol>`,
      R`<p>The full method on $f(x)=\frac{2x}{x^2+4}$:</p><ol><li><strong>interval:</strong> $\mathbb R$, where $f$ is continuous;</li><li><strong>form:</strong> $\frac{u'}{u}$ with $u=x^2+4>0$;</li><li><strong>antiderivatives:</strong> $\ln(x^2+4)+c$;</li><li><strong>check:</strong> $\left(\ln(x^2+4)\right)'=\frac{2x}{x^2+4}$ ✓.</li></ol>`,
      R`<p>الطريقة كاملة على $f(x)=\frac{2x}{x^2+4}$:</p><ol><li><strong>المجال:</strong> $\mathbb R$ حيث $f$ متصلة؛</li><li><strong>الشكل:</strong> $\frac{u'}{u}$ مع $u=x^2+4>0$؛</li><li><strong>الدوال الأصلية:</strong> $\ln(x^2+4)+c$؛</li><li><strong>التحقق:</strong> $\left(\ln(x^2+4)\right)'=\frac{2x}{x^2+4}$ ✓.</li></ol>`,
      R`<p>الطريقة كاملة على $f(x)=\frac{2x}{x^2+4}$:</p><ol><li><strong>L’intervalle:</strong> $\mathbb R$، فين $f$ continue؛</li><li><strong>الشكل:</strong> $\frac{u'}{u}$ مع $u=x^2+4>0$؛</li><li><strong>Les primitives:</strong> $\ln(x^2+4)+c$؛</li><li><strong>التحقق:</strong> $\left(\ln(x^2+4)\right)'=\frac{2x}{x^2+4}$ ✓.</li></ol>`),
    A('analogy',
      R`<p>À l’école primaire, on vérifie une division par une multiplication : si $84\div7=12$, alors $12\times7$ doit redonner $84$. La division est l’opération difficile, la multiplication l’opération sûre.</p><p>Ici c’est pareil : primitiver est l’opération difficile, dériver l’opération sûre. Une réponse non vérifiée, c’est une division jamais remultipliée.</p>`,
      R`<p>In primary school, you check a division with a multiplication: if $84\div7=12$, then $12\times7$ must give back $84$. Division is the hard operation, multiplication the safe one.</p><p>Here it is the same: finding an antiderivative is the hard operation, differentiating the safe one. An unchecked answer is a division never multiplied back.</p>`,
      R`<p>في الابتدائي نتحقق من القسمة بالضرب: إذا كان $84\div7=12$ فإن $12\times7$ يجب أن يعطي $84$. القسمة هي العملية الصعبة والضرب هو العملية الأكيدة.</p><p>والأمر نفسه هنا: إيجاد الدالة الأصلية هو العملية الصعبة، والاشتقاق هو العملية الأكيدة. جواب غير متحقق منه قسمةٌ لم نُعد ضربها.</p>`,
      R`<p>فالابتدائي، كنتأكدو من القسمة بالضرب: إلا $84\div7=12$، إذن $12\times7$ خاصها ترجع $84$. القسمة هي العملية الصعيبة، والضرب هو العملية المضمونة.</p><p>هنا نفس الشي: نلقاو primitive هي الصعيبة، والاشتقاق هو المضمون. جواب ما تأكدتيش منو، بحال قسمة عمرك ما رجعتي ضربتيها.</p>`),
  ];
})();
