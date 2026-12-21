/* Continuité: Moroccan Darija (ary) explanations, concepts k1 to k7.
   A Moroccan teacher's voice, French mathematical terms kept; same content and results as the
   French page of each concept. Uses the teaching components labelled by suites/app.js. */
(function () {
  'use strict';
  const C = window.SUITES.concepts, R = String.raw;

  C.k1.sci.ary = R`<div class="su-def"><p>$f$ معرفة على intervalle مفتوح فيه $x_0$، يمكن غير ماشي فـ $x_0$. كنقولو بلي $f$ كتؤول للعدد الحقيقي $l$ ملي $x$ كيؤول لـ $x_0$ إلا:</p><p>$$(\forall\varepsilon>0)(\exists\alpha>0)(\forall x\in D_f)\quad 0\lt|x-x_0|\lt\alpha\ \Longrightarrow\ |f(x)-l|\lt\varepsilon .$$</p></div>
<p>كنكتبو $\lim\limits_{x\to x_0}f(x)=l$.</p>
<aside class="su-focus" data-kind="mistake"><p>الترتيب مهم: $\varepsilon$ كنختاروها الأولى (أي وحدة)، ومن بعد $\alpha$ تقدر تتعلق بـ $\varepsilon$، <strong>عمرها ما تتعلق بـ $x$</strong>.</p></aside>
<p><strong>الطريقة باش تبرهن نهاية.</strong> كنكبرو $|f(x)-l|$ بـ $k|x-x_0|$ على intervalle $]x_0-r,x_0+r[$، ومن بعد كناخدو $\alpha=\min\left(r,\frac{\varepsilon}{k}\right)$.</p>
<div class="su-board"><div class="su-board-step" data-role="hyp"><p>$f(x)=\frac{2x+1}{x+1}$: $f(x)-\frac32=\frac{x-1}{2(x+1)}$</p></div>
<div class="su-board-step" data-role="step"><p>على $]0;2[$، $x+1>1$ إذن $\left|f(x)-\frac32\right|\le\frac12|x-1|$</p></div>
<div class="su-board-step" data-role="concl"><p>مع $\alpha=\min(1,2\varepsilon)$: $\lim\limits_{x\to1}f(x)=\frac32$</p></div></div>
<p><strong>الوحدانية.</strong> إلا كانت عند $f$ نهاية فـ $x_0$، فهي وحيدة: إلا $l\lt l'$، الاختيار $\varepsilon=\frac{l'-l}{2}$ كيخلي مستحيل يكون $|f(x)-l|\lt\varepsilon$ و $|f(x)-l'|\lt\varepsilon$ فنفس الوقت.</p>
<div class="su-key"><p>الشرط $0\lt|x-x_0|$ كيستثني $x_0$: النهاية ما كتتعلقش بـ $f(x_0)$، اللي يقدر حتى ما يكونش موجود.</p></div>`;
  C.k1.child.ary = R`<p>تخيل لعبة: صاحبك كيحدد <strong>tolérance</strong> $\varepsilon$، صغيرة قد ما بغا ("بغيت $f(x)$ تكون بعيدة على $l$ بأقل من $0{,}001$"). نتا خاصك تجاوب بـ<strong>منطقة</strong> حول $x_0$، الشعاع ديالها $\alpha$، فين هاد الوعد كيتحقق لكاع الـ $x$ (من غير $x_0$ براسو).</p>
<p>إلا ربحتي كل مرة، كيفما كانت la tolérance، إذن $l$ هي النهاية. المنطقة ديالك تقدر تصغار ملي la tolérance كتصغار، ولكن خاصك تعلنها <strong>قبل</strong> ما تعرف الـ $x$ اللي غادي يجربو: على داكشي $\alpha$ ما كتتعلقش بـ $x$.</p>
<p>وشنو كيوقع بالضبط فـ $x_0$ ما كيحسبش: كنشوفو فين <em>غادية</em> الدالة، ماشي فين <em>كاينة</em>.</p>`;

  C.k2.sci.ary = R`<p><strong>الدوال الاعتيادية.</strong> لكل حدودية $P$: $\lim\limits_{x\to x_0}P(x)=P(x_0)$. لدالة جذرية، $\lim\limits_{x\to x_0}\frac{P(x)}{Q(x)}=\frac{P(x_0)}{Q(x_0)}$ إلا $Q(x_0)\neq0$. ونفس الشي $\sin x\to\sin x_0$، $\cos x\to\cos x_0$، $\tan x\to\tan x_0$ إلا $x_0\neq\frac{\pi}{2}+k\pi$، و $\sqrt{x}\to\sqrt{x_0}$ إلا $x_0\ge0$.</p>
<div class="su-key"><p><strong>ثلاثة د النهايات المرجعية فـ $0$:</strong></p><p>$$\lim_{x\to0}\frac{\sin x}{x}=1,\qquad \lim_{x\to0}\frac{\tan x}{x}=1,\qquad \lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12 .$$</p></div>
<p><strong>النتائج:</strong> لـ $a\neq0$، $\frac{\sin(ax)}{x}=a\cdot\frac{\sin(ax)}{ax}\to a$؛ $\frac{1-\cos(ax)}{x^2}\to\frac{a^2}{2}$؛ $\frac{1-\cos x}{x}=x\cdot\frac{1-\cos x}{x^2}\to0$.</p>
<p><strong>العمليات.</strong> إلا $f\to l$ و $g\to l'$ فـ $x_0$: $f+g\to l+l'$، $fg\to ll'$، وإلا $l'\neq0$: $\frac1g\to\frac{1}{l'}$ و $\frac{f}{g}\to\frac{l}{l'}$.</p>
<aside class="su-focus" data-kind="mistake"><p><strong>الشكل $\frac00$:</strong> حتى قاعدة ما كتعطي الجواب. كنعملو (كيتبسط $x-x_0$)، ولا كنضربو فالمرافق، ولا كنبينو نهاية مرجعية.</p></aside>`;
  C.k2.child.ary = R`<p>دير zoom على المنحنى ديال $\sin$ قريب من $0$: كلما زوميتي، كلما ولا كيشبه المستقيم $y=x$. هادشي اللي كتقولو $\frac{\sin x}{x}\to1$: قريب من $0$، $\sin x$ و $x$ تقريبا توام.</p>
<p>بالنسبة لـ $\cos$، المنحنى كيشبه لواحد الكدية صغيرة مدورة: $1-\cos x$ كيشبه $\frac{x^2}{2}$. ومن هنا الـ $\frac12$.</p>
<p>الشكل $\frac00$ بحال سباق بين جوج عدائين بجوج واصلين للصفر: خاصك تعرف شكون فيهم أزرب، والحساب هو اللي كيقولها، ماشي قاعدة أوتوماتيكية.</p>`;

  C.k3.sci.ary = R`<div class="su-def"><p>$f$ معرفة على intervalle مفتوح فيه $x_0$. $f$ <strong>continue فـ $x_0$</strong> إلا $\lim\limits_{x\to x_0}f(x)=f(x_0)$، يعني:</p><p>$$(\forall\varepsilon>0)(\exists\alpha>0)(\forall x\in D_f)\quad |x-x_0|\lt\alpha\Rightarrow|f(x)-f(x_0)|\lt\varepsilon .$$</p></div>
<div class="su-board"><div class="su-board-step" data-role="step"><p>$f(x_0)$ موجودة</p></div>
<div class="su-board-step" data-role="step"><p>$\lim\limits_{x\to x_0}f(x)$ موجودة ومنتهية</p></div>
<div class="su-board-step" data-role="concl"><p>بجوج متساويين</p></div></div>
<p>إلا النهاية ما كايناش، ولا لا منتهية، ولا مختلفة على $f(x_0)$، $f$ <strong>discontinue</strong> فـ $x_0$.</p>
<p><strong>الدوال continues المعروفة:</strong> الحدوديات، الدوال الجذرية، $\sin$، $\cos$، $\tan$ و $\sqrt{\ }$ continues فكل نقطة من مجموعة التعريف ديالهم.</p>
<p><strong>أمثلة من الدرس.</strong> $f(x)=\frac{-2x^2-x+1}{x+1}$، $f(-1)=1$: حيت $-2x^2-x+1=-(2x-1)(x+1)$، $\lim\limits_{x\to-1}f(x)=3\neq1$، إذن $f$ discontinue فـ $-1$. $g(x)=\frac{x+\tan 2x}{\sin 3x}$، $g(0)=1$: النهاية هي $\frac{1+2}{3}=1=g(0)$، إذن $g$ continue فـ $0$.</p>
<aside class="su-focus" data-kind="exam"><p>"نرسمو بلا ما نهزو القلم" كيعاون باش تتخيل، ولكن غير المساواة النهاية = القيمة اللي كتبرهن la continuité.</p></aside>`;
  C.k3.child.ary = R`<p>نتا ماشي نحو باب وكتشوف فالخريطة: الخريطة كتقول ليك فين غادي توصل (هادي هي النهاية). La continuité هي ملي الباب كاين <strong>بصح</strong> فالبلاصة اللي قالت الخريطة (هادي هي القيمة $f(x_0)$).</p>
<p>ثلاثة د الطرق باش تفشل: ما كاين حتى باب ($f(x_0)$ ما كايناش)، الخريطة ما كتوديك لحتى بلاصة محددة (ما كايناش نهاية)، ولا الباب تحول لبلاصة أخرى (النهاية $\neq f(x_0)$).</p>`;

  C.k4.sci.ary = R`<div class="su-def"><p>$f$ <strong>continue à droite</strong> فـ $x_0$ إلا كانت $f$ معرفة على $[x_0,x_0+r[$ و $\lim\limits_{x\to x_0^+}f(x)=f(x_0)$. وكتكون <strong>continue à gauche</strong> إلا كانت معرفة على $]x_0-r,x_0]$ و $\lim\limits_{x\to x_0^-}f(x)=f(x_0)$.</p></div>
<div class="su-key"><p>$f$ continue فـ $x_0$ $\iff$ $f$ continue à droite <strong>و</strong> à gauche فـ $x_0$:</p><p>$$\lim_{x\to x_0^-}f(x)=\lim_{x\to x_0^+}f(x)=f(x_0).$$</p></div>
<aside class="su-focus" data-kind="exam"><p>فالدوال المعرفة بأجزاء: كنحسبو كل نهاية بالصيغة ديال الجهة المعنية، و $f(x_0)$ بالصيغة اللي فيها $x_0$.</p></aside>
<p><strong>أمثلة من الدرس.</strong> $g(x)=x^2+2x$ إلا $x\le1$، $g(x)=a\frac{\sin(x-1)}{x-1}$ إلا $x>1$: على اليسار عندنا $3=g(1)$، على اليمين $a$؛ إذن $g$ continue فـ $1$ $\iff a=3$.</p>
<p>La partie entière $E$ continue à droite فكل عدد صحيح $n$، ولكن ماشي à gauche: $\lim\limits_{x\to n^-}E(x)=n-1\neq n$.</p>`;
  C.k4.child.ary = R`<p>تخيل قنطرة مبنية من جوج جهات ديال الواد. باش نقدرو نقطعو، جوج النصات خاصهم يوصلو <strong>لنفس البلاصة</strong>، وهاد النقطة خاصها تكون بالضبط فين كاينة الركيزة اللي فالوسط $f(x_0)$.</p>
<p>إلا النص اللي على اليمين واصل للركيزة واللي على اليسار لا، تقدر تجي غير من اليمين: هادي هي la continuité à droite. الدروج ديال la partie entière بحال هكا: كل دروجة كتبدا نيشان على العدد الصحيح ديالها، ولكن كتطيح ملي كتجي من اليسار.</p>`;

  C.k5.sci.ary = R`<div class="su-def"><p>$f$ معرفة بجوار $x_0$ ولكن <strong>ماشي فـ $x_0$</strong>. إلا $\lim\limits_{x\to x_0}f(x)=l$ مع $l\in\mathbb{R}$، الدالة $g$ المعرفة بـ</p><p>$$g(x)=f(x)\ \text{si}\ x\neq x_0,\qquad g(x_0)=l$$</p><p>continue فـ $x_0$: هادا هو <strong>le prolongement par continuité</strong> ديال $f$ فـ $x_0$.</p></div>
<p>هي دالة جديدة ($D_g=D_f\cup\{x_0\}$)، كتساوي $f$ فكل بلاصة فين $f$ موجودة.</p>
<aside class="su-focus" data-kind="cond"><p>النهاية خاصها تكون موجودة و<strong>منتهية</strong>. إلا كانت لا منتهية، ولا النهايات على اليمين وعلى اليسار مختلفين، حتى prolongement ما ممكن.</p></aside>
<p><strong>أمثلة من الدرس.</strong></p>
<ul><li>$\frac{x^3-2x^2+3x+6}{x+1}=x^2-3x+6\to10$ فـ $-1$؛</li>
<li>$\frac{x\sin x}{\cos x-1}\to-2$ فـ $0$؛</li>
<li>$\frac{|x^2+4x|-3}{x+3}\to2$ فـ $-3$ (قريب من $-3$، $x^2+4x\lt0$)؛</li>
<li>$(x-1)\sin\frac{1}{x-1}\to0$ فـ $1$، حيت $\left|(x-1)\sin\frac{1}{x-1}\right|\le|x-1|$ (تأطير).</li></ul>`;
  C.k5.child.ary = R`<p>تخيل puzzle تقريبا كامل: ناقصة غير طرف وحدة، ولكن كاع الطرفات اللي داير بيها كيبينو بالضبط الشكل واللون ديال الثقبة. Le prolongement par continuité هو تصنع <strong>الطرف</strong> اللي كيجي تما، الوحيدة اللي كتكمل الرسمة.</p>
<p>إلا الطرفات اللي داير ما متافقينش (الرسمة طالعة على اليسار وهابطة على اليمين)، ولا الرسمة مشات للا نهاية، حتى طرف ما تقدر تسد الثقبة.</p>`;

  C.k6.sci.ary = R`<p><strong>La continuité على intervalle.</strong> $f$ continue على $]a,b[$ إلا كانت continue فكل نقطة من $]a,b[$. وكتكون continue على $[a,b]$ إلا كانت continue على $]a,b[$، <strong>à droite فـ $a$</strong> و<strong>à gauche فـ $b$</strong>. ونفس الشي لـ $[a,b[$ و $]a,b]$.</p>
<aside class="su-focus" data-kind="obs"><p>فالأطراف، كنشوفو غير الجهة اللي داخل l’intervalle.</p></aside>
<p><strong>مثال.</strong> $f(x)=x-E(x)$ كتساوي $x-k$ على $[k,k+1[$: continue على $[k,k+1[$، ولكن ماشي على $[k,k+1]$ (فـ $k+1$، النهاية على اليسار $1\neq f(k+1)=0$).</p>
<p><strong>العمليات (Prop. 5).</strong> إلا $f$ و $g$ continues على $I$ و $k\in\mathbb{R}$: $f+g$، $kf$، $fg$، $f^n$ و $|f|$ continues على $I$.</p>
<aside class="su-focus" data-kind="cond"><p>$\frac1g$ و $\frac fg$ continues غير إلا $g$ <strong>ما كتنعدمش</strong> على $I$؛ و $\sqrt f$ غير إلا $f\ge0$ على $I$.</p></aside>
<p><strong>النتائج.</strong> الحدوديات، $\sin$، $\cos$: continues على $\mathbb{R}$. الدوال الجذرية: continues على كل intervalle من مجموعة التعريف. $\tan$: continue على كل $\left]-\frac{\pi}{2}+k\pi,\frac{\pi}{2}+k\pi\right[$. مثال: $\frac{\sqrt{x-2}}{4-x}$ continue على $[2;4[$ وعلى $]4;+\infty[$.</p>
<aside class="su-focus" data-kind="mistake"><p>هاد القواعد كافية، ماشي لازمة. $|f|$ تقدر تكون continue بلا ما تكون $f$ continue.</p></aside>`;
  C.k6.child.ary = R`<p>طريق صالحة على طول واحد التراك إلا كانت كل نقطة فيه صالحة. فالبيبان ديال الدخول والخروج (الأطراف)، كنتأكدو غير من الجهة اللي <strong>داخل</strong> التراك: اللي برا ما كيهمناش.</p>
<p>وملي كنجمعو طرقان صالحين (كنزيدوهم، كنضربوهم…)، كنلقاو ديما طريق صالحة، من غير إلا قسمنا على طريق كتدوز من الصفر: تما كاينة حفرة.</p>`;

  C.k7.sci.ary = R`<div class="su-key"><p><strong>Prop. 6.</strong> إلا $f$ continue فـ $x_0$ و $g$ continue فـ $f(x_0)$، إذن $g\circ f$ continue فـ $x_0$.</p></div>
<p><strong>نتيجة.</strong> إلا $f$ continue على $I$، $g$ continue على $J$ و $f(I)\subset J$، إذن $g\circ f$ continue على $I$. أمثلة: $\sqrt{\frac{x-3}{x+2}}$ continue على $]-\infty;-2[$ وعلى $[3;+\infty[$؛ $\cos\sqrt{x^2+1}$ و $\sqrt{1-\sin x}$ على $\mathbb{R}$؛ $\cos(\tan^2x)$ على كل intervalle فين $\tan$ معرفة.</p>
<div class="su-key"><p><strong>Prop. 7 (نهاية دالة مركبة).</strong> إلا $\lim\limits_{x\to x_0}f(x)=l$ و $g$ <strong>continue فـ $l$</strong>، إذن</p><p>$$\lim_{x\to x_0}g(f(x))=g(l).$$</p></div>
<p>صالحة حتى à droite، à gauche وفـ $\pm\infty$. أمثلة: $\lim\limits_{x\to0}\tan\left(\frac{\pi\sin x}{3x}\right)=\tan\frac{\pi}{3}=\sqrt3$؛ $\lim\limits_{x\to-\infty}\cos\left(\frac{\pi x+1}{x+2}\right)=\cos\pi=-1$؛ $\lim\limits_{x\to+\infty}\cos\left(\sin\frac1x\right)=\cos0=1$.</p>
<aside class="su-focus" data-kind="cond"><p>الفرضية مهمة: مع $g=E$ (ماشي continue فـ $1$) و $f(x)=1-x^2$: $f(x)\to1$ فـ $0$ ولكن $E(1-x^2)=0$ لـ $0\lt|x|\lt1$، إذن النهاية $0\neq E(1)$.</p></aside>`;
  C.k7.child.ary = R`<p>فكر فسلسلة ديال جوج ماكينات: الأولى كتحول $x$ لـ $f(x)$، والثانية كتحول النتيجة لـ $g(f(x))$. إلا كل ماكينة "رطبة" (تبديل صغير فالدخول كيعطي تبديل صغير فالخروج)، السلسلة كاملة رطبة.</p>
<p>ولكن الماكينة الثانية خاصها تكون رطبة <strong>فالبلاصة بالضبط</strong> فين كتوصل النتيجة ديال الأولى. إلا كان فيها درجة فهاد البلاصة (بحال $E$ فـ $1$)، حتى دخول كيقرب بشوية يقدر يخلي الخروج ينقز.</p>`;
})();
