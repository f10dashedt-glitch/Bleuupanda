/* Primitives: Moroccan Darija (ary) explanations, concepts p1 to p7.
   A Moroccan teacher's voice, French mathematical terms kept; same content and results as the
   French page of each concept. Uses the teaching components labelled by suites/app.js. */
(function () {
  'use strict';
  const C = window.SUITES.concepts, R = String.raw;

  C.p1.sci.ary = R`<p><strong>نبداو بسؤال:</strong> عرفنا كيفاش نشتقو. ولكن إلا عطاوك المشتقة، واش تقدر ترجع للدالة الأصلية؟ هادي هي <strong>la primitive</strong>.</p>
<div class="su-def"><p>$f$ دالة معرفة على <strong>intervalle</strong> $I$. كنقولو بلي $F$ هي <strong>primitive</strong> ديال $f$ على $I$ إلا:</p><ul><li>$F$ dérivable على $I$؛</li><li>لكل $x\in I$، $F'(x)=f(x)$.</li></ul></div>
<p><strong>الاشتقاق والعكس ديالو.</strong> نشتقو يعني ندوزو من $F$ لـ $f=F'$. ونلقاو primitive يعني الطريق المعاكس: عندنا المشتقة $f$ وكنقلبو على $F$ اللي $f$ هي المشتقة ديالها. بحال إلا كنقراو <em>جدول المشتقات بالمقلوب</em>.</p>
<p><strong>مثال.</strong> $F(x)=3x^2+x-1$ هي primitive ديال $f(x)=6x+1$ على $\mathbb R$: $F$ حدودية، إذن dérivable على $\mathbb R$، و $F'(x)=6x+1=f(x)$.</p>
<aside class="su-focus" data-kind="exam"><p>باش تعرف واش شي دالة مقترحة هي primitive ديال $f$، ما تقلبش على primitive: <strong>اشتق</strong> الدالة المقترحة وقارنها مع $f$. هادي هي أضمن طريقة فالفصل كامل.</p></aside>
<aside class="su-focus" data-kind="mistake"><p>كنقولو "<em>une</em> primitive" ماشي "la primitive": غادي نشوفو بلي كاين ما لا نهاية منهم. وديما كنهضرو على primitive <strong>على intervalle</strong>.</p></aside>`;
  C.p1.child.ary = R`<p>فكر فطوموبيل. إلا كنتي عارف <strong>البلاصة</strong> ديالها فكل لحظة، تقدر تحسب <strong>السرعة</strong> ديالها: هادا هو الاشتقاق.</p>
<p>La primitive هي العكس: le compteur كيعطيك السرعة فكل لحظة، وخاصك تلقى البلاصة. كترجع الفيلم للور.</p>
<p>باش تتأكد من الجواب، ساهلة: اشتق البلاصة اللي لقيتي، وخاصك ترجع بالضبط للسرعة ديال le compteur.</p>`;

  C.p2.sci.ary = R`<p><strong>السؤال:</strong> واش كل دالة عندها primitive؟ ماشي ديما، ولكن كاين شرط كيضمنها.</p>
<div class="su-key"><p><strong>Théorème d’existence:</strong> أي دالة <strong>continue</strong> على intervalle $I$ عندها primitives على $I$.</p></div>
<aside class="su-focus" data-kind="cond"><p>La continuité شرط كافي، ماشي لازم: دالة تقدر تكون عندها primitives بلا ما تكون continue. فالباك، كنبررو الوجود هكا: "$f$ continue على $I$، إذن عندها primitives على $I$".</p></aside>
<p><strong>La primitive اللي كتنعدم فـ $a$.</strong> إلا كانت $f$ continue على $I$ و $a\in I$، الدالة</p>
<p>$$F(x)=\int_a^x f(t)\,dt$$</p>
<p>هي la primitive <strong>الوحيدة</strong> ديال $f$ على $I$ اللي كتنعدم فـ $a$: $F'=f$ و $F(a)=0$. الحرف $t$ "muette": تقدر تسميه بشي حرف آخر.</p>
<p><strong>نتيجة كتجي فالباك.</strong> إلا كانت $u$ dérivable و $u(x)\in I$، إذن $x\mapsto\int_a^{u(x)}f(t)\,dt=F(u(x))$، وبمشتقة دالة مركبة:</p>
<div class="su-board"><div class="su-board-step" data-role="hyp"><p>$\int_a^{u(x)}f(t)\,dt=F\big(u(x)\big)$ و $F'=f$</p></div>
<div class="su-board-step" data-role="step"><p>$\big(F\circ u\big)'(x)=u'(x)\,F'\big(u(x)\big)$</p></div>
<div class="su-board-step" data-role="concl"><p>$$\left(\int_a^{u(x)}f(t)\,dt\right)'=u'(x)\,f\big(u(x)\big)$$</p></div></div>
<aside class="su-focus" data-kind="exam"><p>ما تحسبش التكامل: اشتق نيشان، بدل $t$ بـ $u(x)$ وضرب فـ $u'(x)$.</p></aside>`;
  C.p2.child.ary = R`<p>دالة continue هي منحنى تقدر ترسمو بلا ما تهز القلم. الـ théorème كيقول: إلا قدرتي ترسم $f$ بخطة وحدة على $I$، إذن كاينة primitive بالضرورة.</p>
<p>$\int_a^x f(t)\,dt$ هي compteur كنرجعوه للصفر فالنقطة $a$: كيبدا من $0$ فـ $a$ وكيزيد بالإيقاع ديال $f$.</p>
<p>إلا الحد الفوقاني ما بقاش $x$ وولا $u(x)$، le compteur كيمشي بالإيقاع $f(u(x))$، مضروب فالسرعة $u'(x)$ اللي كيتحرك بيها الحد.</p>`;

  C.p3.sci.ary = R`<p><strong>السؤال:</strong> لقينا primitive وحدة. واش كاينين أخرين؟ وشحال؟</p>
<div class="su-key"><p>إلا كانت $F$ primitive ديال $f$ على <strong>intervalle</strong> $I$، إذن les primitives ديال $f$ على $I$ هوما بالضبط الدوال</p><p>$$x\mapsto F(x)+c,\qquad c\in\mathbb R$$</p></div>
<div class="su-board"><div class="su-board-step" data-role="step"><p>$(F+c)'=F'=f$: كل $F+c$ هي primitive</p></div>
<div class="su-board-step" data-role="hyp"><p>بالعكس: $G$ primitive أخرى</p></div>
<div class="su-board-step" data-role="result"><p>$(G-F)'=f-f=0$ على $I$</p></div>
<div class="su-board-step" data-role="concl"><p>دالة مشتقتها صفر على <em>intervalle</em> ثابتة: $G-F=c$</p></div></div>
<aside class="su-focus" data-kind="cond"><p>علاش intervalle؟ على اتحاد ديال intervalles، الخطوة اللخرة كتطيح: الثابتة تقدر تتبدل من طرف لطرف. مثلا على $\mathbb R^*$، الدالة اللي كتساوي $-\frac1x+1$ لـ $x\lt0$ و $-\frac1x+5$ لـ $x>0$ مشتقتها $\frac{1}{x^2}$ فكل بلاصة.</p></aside>
<p><strong>فالمبيان.</strong> المنحنيات ديال les primitives كيتستنتجو من بعضياتهم بـ <strong>translations verticales</strong>: نفس الشكل، نفس الميل فكل abscisse، غير العلو اللي كيتبدل.</p>
<aside class="su-focus" data-kind="exam"><p>ملي كيطلبو "<em>جميع</em> les primitives"، كتب ديما $+\,c$، $c\in\mathbb R$.</p></aside>`;
  C.p3.child.ary = R`<p>Le compteur ديال السرعة كيقول ليك بشحال غادي، ولكن ما كيقولش منين بديتي. جوج طوموبيلات غاديين بنفس السرعة بالضبط، وحدة بدات من الرباط والأخرى من 5 km من قدام، ديما كيبقى بيناتهم 5 km.</p>
<p>هادي هي الثابتة $c$: نفس السرعة (نفس المشتقة)، ونقطة انطلاق مختلفة.</p>
<p>فالمنحنى، كاع les primitives هوما نفس المنحنى طالع ولا هابط، بحال l’ascenseur.</p>`;

  C.p4.sci.ary = R`<p><strong>السؤال:</strong> بين ما لا نهاية ديال primitives، كيفاش نختارو وحدة؟ بشرط بدئي.</p>
<div class="su-key"><p>$f$ عندها primitives على $I$ (مثلا continue). لكل $x_0\in I$ ولكل $y_0\in\mathbb R$، كاينة primitive <strong>وحيدة</strong> $F_0$ ديال $f$ على $I$ بحيث $F_0(x_0)=y_0$.</p></div>
<p><strong>علاش؟</strong> Les primitives هوما $F+c$. والشرط $F(x_0)+c=y_0$ كيعطي قيمة وحدة: $c=y_0-F(x_0)$.</p>
<div class="su-board"><div class="su-board-step" data-role="step"><p>نلقاو <em>وحدة</em> primitive $F$ ديال $f$</p></div>
<div class="su-board-step" data-role="step"><p>نكتبو كاع les primitives: $F(x)+c$</p></div>
<div class="su-board-step" data-role="step"><p>نترجمو الشرط: $F(x_0)+c=y_0$</p></div>
<div class="su-board-step" data-role="concl"><p>نحلو فـ $c$، ونكتبو $F_0$</p></div></div>
<p><strong>مثال (poster §07).</strong> Primitive ديال $f(x)=3x^2-2x+1$ بحيث $F(1)=2$: $F(x)=x^3-x^2+x+c$، $F(1)=1+c=2$، إذن $c=1$ و $F(x)=x^3-x^2+x+1$.</p>
<aside class="su-focus" data-kind="mistake"><p>$c$ ماشي هي $y_0$: هي $y_0-F(x_0)$. ما كيتساواوش غير إلا كانت $F(x_0)=0$.</p></aside>`;
  C.p4.child.ary = R`<p>كاع les primitives هوما كاع الطوموبيلات اللي غاديين بنفس السرعة، كل وحدة بدات من بلاصة.</p>
<p>الشرط البدئي هو تصويرة: "فالعشرة، الطوموبيل كانت فالكيلومتر 2". طوموبيل وحدة هي اللي كتوافق هاد التصويرة.</p>
<p>باش تلقاها، خود أي طوموبيل، شوف فين كانت فالعشرة، وزيحها بالعدد الصحيح ديال الكيلومترات.</p>`;

  C.p5.sci.ary = R`<p><strong>السؤال:</strong> كيفاش نتعاملو مع مجموع ولا مع عدد مضروب فدالة؟</p>
<div class="su-key"><p>إلا كانت $F$ و $G$ primitives ديال $f$ و $g$ على $I$، و $\alpha\in\mathbb R$:</p><ul><li>$F+G$ primitive ديال $f+g$؛</li><li>$\alpha F$ primitive ديال $\alpha f$.</li></ul></div>
<p><strong>البرهان.</strong> هي la linéarité ديال الاشتقاق: $(F+G)'=F'+G'=f+g$ و $(\alpha F)'=\alpha F'=\alpha f$.</p>
<p><strong>فالتطبيق.</strong> كنقسمو المجموع لطرفات، كنخرجو الثوابت اللي مضروبين، كنلقاو primitive لكل طرف من الجدول، ومن بعد كنجمعو. مثال: primitive ديال $5x^4-3$ هي $x^5-3x$.</p>
<aside class="su-focus" data-kind="mistake"><p>ما كايناش قاعدة للجداء ولا للخارج. primitive ديال $fg$ <strong>ماشي</strong> $FG$، حيت $(FG)'=fG+Fg$. مثلا $f=g=x$: $FG=\frac{x^4}{4}$، المشتقة ديالها $x^3$ ماشي $x^2$. وprimitive ديال $\frac1f$ ماشي $\frac1F$ ولا $\ln F$.</p></aside>
<p>قدام جداء ولا خارج، كن<strong>حولو</strong> التعبير (ننشرو، نبسطو) ولا كن<strong>تعرفو على شكل مركب</strong> (الجزء C).</p>`;
  C.p5.child.ary = R`<p>نلقاو primitive ديال مجموع بحال إلا كنرتبو صاك: كتخرج كل حاجة، كترتبها فبلاصتها (الجدول)، ومن بعد كترجع كلشي مع بعضو.</p>
<p>عدد اللي قدام، بحال $5$ فـ $5x^4$، كيبقى قدام: ما كيضرش.</p>
<p>ولكن فالجداء، ما كاينش طريق مختصر: جوج حوايج لاصقين ما كيترتبوش بوحدهم. خاصك تفكهم قبل (تنشر) ولا تعرف موديل معروف.</p>`;

  C.p6.sci.ary = R`<p><strong>الجدول الأول: القوى.</strong> (poster §04)</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>$f(x)$</th><th>primitives $F(x)$</th><th>intervalle</th></tr></thead><tbody>
<tr><td>$k$ (ثابتة)</td><td>$kx+c$</td><td>$\mathbb R$</td></tr>
<tr><td>$x^n$، $n\in\mathbb N$</td><td>$\dfrac{x^{n+1}}{n+1}+c$</td><td>$\mathbb R$</td></tr>
<tr><td>$\dfrac{1}{x^n}$، $n\ge2$</td><td>$-\dfrac{1}{(n-1)x^{n-1}}+c$</td><td>$]-\infty,0[$ ولا $]0,+\infty[$</td></tr>
<tr><td>$\sqrt x$</td><td>$\dfrac23x\sqrt x+c$</td><td>$]0,+\infty[$</td></tr>
<tr><td>$\sqrt[n]x$، $n\ge2$</td><td>$\dfrac{n}{n+1}\sqrt[n]{x^{n+1}}+c$</td><td>$]0,+\infty[$</td></tr>
<tr><td>$x^r$، $r\in\mathbb Q\setminus\{-1\}$</td><td>$\dfrac{x^{r+1}}{r+1}+c$</td><td>$]0,+\infty[$</td></tr>
</tbody></table></div>
<aside class="su-focus" data-kind="obs"><p>ركز معايا: كاع هاد السطور هوما قاعدة وحدة. كن<strong>زيدو 1 فالأس</strong> وكن<strong>قسمو على الأس الجديد</strong>. كافي تكتب الدالة على شكل قوة: $\frac{1}{x^3}=x^{-3}$، $\sqrt x=x^{1/2}$، $\sqrt[3]x=x^{1/3}$.</p></aside>
<aside class="su-focus" data-kind="cond"><p>الحالة $r=-1$: الصيغة غادي تقسم على $r+1=0$. ما كتطبقش على $x^{-1}=\frac1x$، اللي primitive ديالها هي $\ln|x|$ (المفهوم اللي من بعد).</p></aside>
<p><strong>التحقق.</strong> $\left(\frac{x^{r+1}}{r+1}\right)'=\frac{(r+1)x^r}{r+1}=x^r$.</p>`;
  C.p6.child.ary = R`<p>نشتقو قوة: الأس كيهبط قدام وكينقص بـ 1. نلقاو primitive، يعني نرجعو للور: الأس كيطلع بـ 1، وكنقسمو عليه باش نعوضو.</p>
<p>حيلة: قبل ما تبدا، عاود كتب كلشي على شكل قوة ديال $x$. الجذر المربع هو $x^{1/2}$؛ و $\frac1{x^2}$ هو $x^{-2}$.</p>
<p>الفخ الوحيد: $\frac1x=x^{-1}$. إلا طلعنا الأس غادي نلقاو $x^0$ مقسوم على $0$، مستحيل. هاد الحالة عندها الجواب ديالها: اللوغاريتم.</p>`;

  C.p7.sci.ary = R`<p><strong>الجدول الثاني: اللوغاريتم والأسية.</strong> (poster §04)</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>$f(x)$</th><th>primitives $F(x)$</th><th>intervalle / شرط</th></tr></thead><tbody>
<tr><td>$\dfrac1x$</td><td>$\ln|x|+c$</td><td>$]-\infty,0[$ ولا $]0,+\infty[$</td></tr>
<tr><td>$e^x$</td><td>$e^x+c$</td><td>$\mathbb R$</td></tr>
<tr><td>$e^{ax}$</td><td>$\dfrac1a\,e^{ax}+c$</td><td>$\mathbb R$، $a\neq0$</td></tr>
<tr><td>$a^x$</td><td>$\dfrac{a^x}{\ln a}+c$</td><td>$\mathbb R$، $a>0$، $a\neq1$</td></tr>
</tbody></table></div>
<details class="su-think"><summary>علاش $\ln|x|$ ماشي غير $\ln x$؟</summary><p>على $]0,+\infty[$، $(\ln x)'=\frac1x$. على $]-\infty,0[$، $\ln x$ ما كايناش، ولكن $(\ln(-x))'=\frac{-1}{-x}=\frac1x$. جوج الحالات كيتكتبو $\ln|x|$، على <strong>واحد</strong> من جوج intervalles.</p></details>
<aside class="su-focus" data-kind="mistake"><p>المعامل $\frac1a$: $(e^{ax})'=a\,e^{ax}$، إذن باش نرجعو لـ $e^{ax}$ كنقسمو على $a$. هادا هو النسيان اللي كيتعاود كثر.</p></aside>
<p><strong>$a^x$.</strong> $a^x=e^{x\ln a}$، على شكل $e^{kx}$ مع $k=\ln a$: primitive ديالها $\frac{1}{\ln a}a^x$ (خاص $\ln a\neq0$، يعني $a\neq1$).</p>`;
  C.p7.child.ary = R`<p>L’exponentielle هي الدالة "العيانة": المشتقة ديالها هي براسها. إذن حتى primitive ديالها.</p>
<p>ولكن $e^{3x}$ كتمشي ثلاثة د المرات بالزربة: ملي كنشتقوها، كيخرج $3$ قدام. باش نلقاو primitive، خاصنا نلغيو هاد $3$ ونقسمو على $3$.</p>
<p>و $\frac1x$ هي الحالة الخاصة ديال القوى: primitive ديالها هي اللوغاريتم، مع valeur absolue باش تخدم حتى ملي $x$ سالب.</p>`;
})();
