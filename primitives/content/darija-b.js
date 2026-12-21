/* Primitives: Moroccan Darija (ary) explanations, concepts p8 to p13 (see darija-a.js). */
(function () {
  'use strict';
  const C = window.SUITES.concepts, R = String.raw;

  C.p8.sci.ary = R`<p><strong>الجدول الثالث: الدوال المثلثية.</strong> (poster §04) مع $a\neq0$:</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>$f(x)$</th><th>primitives $F(x)$</th><th>intervalle</th></tr></thead><tbody>
<tr><td>$\sin(ax+b)$</td><td>$-\dfrac1a\cos(ax+b)+c$</td><td>$\mathbb R$</td></tr>
<tr><td>$\cos(ax+b)$</td><td>$\dfrac1a\sin(ax+b)+c$</td><td>$\mathbb R$</td></tr>
<tr><td>$1+\tan^2x=\dfrac{1}{\cos^2x}$</td><td>$\tan x+c$</td><td>$\left]-\frac\pi2+k\pi,\frac\pi2+k\pi\right[$</td></tr>
<tr><td>$\dfrac{1}{1+x^2}$</td><td>$\arctan x+c$</td><td>$\mathbb R$</td></tr>
</tbody></table></div>
<details class="su-think"><summary>primitive ديال $\sin$: واش $\cos$ ولا $-\cos$؟ فكر بالمشتقة.</summary><p>$(\cos)'=-\sin$، إذن primitive ديال $\sin$ هي $-\cos$. و $(\sin)'=\cos$، إذن primitive ديال $\cos$ هي $\sin$. الناقص ديما كيمشي مع الدوزة من $\sin$ لـ $\cos$ فهاد الاتجاه.</p></details>
<aside class="su-focus" data-kind="mistake"><p>المعامل $\frac1a$: بحال $e^{ax}$، المشتقة ديال $\cos(ax+b)$ كتخرج $a$؛ فالـ primitive كنقسمو على $a$. أما $b$ ما عندها حتى دور فهاد المعامل.</p></aside>
<p><strong>$\tan$ و $\arctan$.</strong> هوما السطور "مشتقة $\tan$" و"مشتقة $\arctan$" مقريين بالمقلوب. بالنسبة لـ $\tan$، خاصنا intervalle فين $\cos x\neq0$.</p>`;
  C.p8.child.ary = R`<p>Sinus و cosinus كيدورو فدورة: اشتق $\sin$ تلقى $\cos$؛ اشتق $\cos$ تلقى $-\sin$. La primitive هي تدور فالاتجاه الآخر.</p>
<p>الـ $a$ ديال $\sin(ax+b)$ كتقول بأي سرعة كتدور. كلما دارت بالزربة، كلما كبرات المشتقة؛ إذن la primitive كتقسم على هاد السرعة.</p>
<p>أما $b$، غير تأخير فالبداية: ما كيبدلش السرعة.</p>`;

  C.p9.sci.ary = R`<p><strong>المبدأ ديال الجزء C كامل:</strong> إلا كانت $u$ dérivable، $(g\circ u)'=u'\times(g'\circ u)$. إذن تعبير على شكل $u'\times(g'\circ u)$ primitive ديالو هي $g\circ u$.</p>
<aside class="su-focus" data-kind="cond"><p>خاصك <strong>تعرف $u$</strong> و<strong>تتأكد بلي $u'$ كاينة</strong> (بمعامل ثابت). بلا هاد الشرط، الشكل ما كيتطبقش.</p></aside>
<p><strong>الجدول (poster §05)</strong>، $u$ dérivable على $I$:</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>شكل $f$</th><th>primitives</th><th>شرط</th></tr></thead><tbody>
<tr><td>$u'u^n$، $n\in\mathbb N$</td><td>$\dfrac{u^{n+1}}{n+1}+c$</td><td>—</td></tr>
<tr><td>$\dfrac{u'}{u^2}$</td><td>$-\dfrac1u+c$</td><td>$u(x)\neq0$</td></tr>
<tr><td>$\dfrac{u'}{2\sqrt u}$</td><td>$\sqrt u+c$</td><td>$u(x)>0$</td></tr>
<tr><td>$u'\sqrt[n]u$، $n\ge2$</td><td>$\dfrac{n}{n+1}\sqrt[n]{u^{n+1}}+c$</td><td>$u(x)>0$</td></tr>
<tr><td>$u'u^r$، $r\in\mathbb Q\setminus\{-1\}$</td><td>$\dfrac{u^{r+1}}{r+1}+c$</td><td>$u(x)>0$</td></tr>
</tbody></table></div>
<p><strong>علاش؟</strong> $\left(\frac{u^{r+1}}{r+1}\right)'=\frac{(r+1)u'u^r}{r+1}=u'u^r$: قاعدة القوى، مع $u$ فبلاصة $x$ والمعامل $u'$ زايد.</p>
<div class="su-board"><div class="su-board-step" data-role="hyp"><p>$\frac{x}{(x^2+1)^2}$: نختارو $u=x^2+1$، $u'=2x$</p></div>
<div class="su-board-step" data-role="step"><p>$x=\frac12u'$، إذن $\frac{x}{(x^2+1)^2}=\frac12\cdot\frac{u'}{u^2}$</p></div>
<div class="su-board-step" data-role="concl"><p>primitive: $\frac12\cdot\left(-\frac{1}{x^2+1}\right)$</p></div></div>
<aside class="su-focus" data-kind="mistake"><p>إلا كانت $u'$ ناقصة بصح (ماشي غير معامل ثابت)، الشكل ما كيتطبقش: خاص طريقة أخرى.</p></aside>`;
  C.p9.child.ary = R`<p>الشكل المركب بحال poupée russe: دالة $u$ مخبية داخل قوة.</p>
<p>باش تحلها، خاصك ساروت: المشتقة $u'$ خاصها تكون حداها، مضروبة. إلا الساروت كاين، كتلقى primitive بحال إلا $u$ هي $x$.</p>
<p>إلا الساروت كاين ولكن بعدد غالط (مثلا $x$ فبلاصة $2x$)، كتصلح العدد. وإلا الساروت ما كاينش نهائيا، هاد la poupée ما كتحلش بهاد الطريقة.</p>`;

  C.p10.sci.ary = R`<p><strong>السؤال:</strong> شنو كيوقع للشكل $u'u^r$ ملي $r=-1$؟ كيجي اللوغاريتم.</p>
<div class="su-key"><p>إلا كانت $u$ dérivable على $I$ و<strong>ما كتنعدمش</strong> على $I$، primitive ديال $\dfrac{u'}{u}$ على $I$ هي</p><p>$$\ln|u|+c$$</p><p>وإلا زادة $u>0$ على $I$، كنكتبو غير $\ln u$.</p></div>
<p><strong>علاش؟</strong> إلا $u>0$: $(\ln u)'=\frac{u'}{u}$. إلا $u\lt0$: $(\ln(-u))'=\frac{-u'}{-u}=\frac{u'}{u}$. جوج الحالات كيعطيو $\ln|u|$.</p>
<p><strong>هي الحالة $r=-1$ ديال $u'u^r$</strong>: الصيغة $\frac{u^{r+1}}{r+1}$ غادي تقسم على $0$، ومن هنا اللوغاريتم (poster §05).</p>
<p><strong>أمثلة (poster §07).</strong></p>
<ul><li>$\frac{x}{x^2+1}=\frac12\cdot\frac{2x}{x^2+1}$: primitive $\frac12\ln(x^2+1)$ على $\mathbb R$.</li>
<li>$\tan x=\frac{\sin x}{\cos x}=-\frac{(\cos x)'}{\cos x}$: primitive $-\ln(\cos x)$ على $\left]-\frac\pi2,\frac\pi2\right[$، فين $\cos x>0$.</li></ul>
<aside class="su-focus" data-kind="mistake"><p>$\frac{u'}{u^2}$ ماشي من هاد الشكل (الأس $-2$): primitive ديالها $-\frac1u$، بلا لوغاريتم.</p></aside>`;
  C.p10.child.ary = R`<p>كسر اللي الفوق ديالو هو بالضبط المشتقة ديال اللي التحت: هادي هي الإمضاء ديال اللوغاريتم.</p>
<p>شوف اللي التحت، اشتقو فراسك، وقارنو مع اللي الفوق. إلا توافقو (بعدد)، الجواب هو "$\ln$ ديال اللي التحت".</p>
<p>La valeur absolue بحال السمطة ديال السلامة: اللوغاريتم ما كيقبلش الأعداد السالبة، إذن كنحميو اللي التحت بـ $|\ |$ إلا يقدر يكون سالب.</p>`;

  C.p11.sci.ary = R`<p><strong>نفس الفكرة مع الدوال الأخرى.</strong> (poster §05)، $u$ dérivable على $I$:</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>شكل $f$</th><th>primitives</th><th>شرط</th></tr></thead><tbody>
<tr><td>$u'e^u$</td><td>$e^u+c$</td><td>—</td></tr>
<tr><td>$u'a^u$</td><td>$\dfrac{a^u}{\ln a}+c$</td><td>$a>0$، $a\neq1$</td></tr>
<tr><td>$u'\cos u$</td><td>$\sin u+c$</td><td>—</td></tr>
<tr><td>$u'\sin u$</td><td>$-\cos u+c$</td><td>—</td></tr>
<tr><td>$u'(1+\tan^2u)$</td><td>$\tan u+c$</td><td>$\cos u(x)\neq0$</td></tr>
<tr><td>$\dfrac{u'}{1+u^2}$</td><td>$\arctan u+c$</td><td>—</td></tr>
<tr><td>$u'\times(v'\circ u)$</td><td>$v\circ u+c$</td><td>$v$ dérivable على $J\supset u(I)$</td></tr>
</tbody></table></div>
<aside class="su-focus" data-kind="obs"><p>السطر اللخر فيه كاع الآخرين. هو مشتقة الدالة المركبة مقرية بالمقلوب: $(v\circ u)'=u'\times(v'\circ u)$. مع $v=\exp$ كنلقاو $u'e^u$؛ مع $v=\sin$، $u'\cos u$؛ إلخ.</p></aside>
<div class="su-board"><div class="su-board-step" data-role="step"><p>نعرفو الدالة "اللي برا" ($e^{\cdots}$، $\cos(\cdots)$، $\frac{1}{1+(\cdots)^2}$…)</p></div>
<div class="su-board-step" data-role="step"><p>نسميو $u$ اللي داخل، ونحسبو $u'$</p></div>
<div class="su-board-step" data-role="concl"><p>نتأكدو بلي $u'$ مضروبة، بثابتة، ونكتبو $v\circ u$</p></div></div>
<p><strong>أمثلة (poster §07).</strong> $(2x+1)e^{x^2+x}$: $u=x^2+x$، primitive $e^{x^2+x}$. $\frac{1}{1+4x^2}=\frac12\cdot\frac{2}{1+(2x)^2}$: primitive $\frac12\arctan(2x)$.</p>`;
  C.p11.child.ary = R`<p>ديما نفس القصة: دالة معروفة ($e$، $\sin$، $\cos$، $\arctan$…) وداخلها شي حاجة مخبية، هي $u$.</p>
<p>القاعدة: إلا المشتقة ديال اللي مخبي كاينة قدام، تقدر "تحيد" هاد المشتقة وترجع للدالة المعروفة، بلا ما تقيس اللي داخل.</p>
<p>مثلا $2x\cos(x^2)$: داخل كاين $x^2$، وقدام كاينة المشتقة ديالو $2x$. الجواب: $\sin(x^2)$.</p>`;

  C.p12.sci.ary = R`<p><strong>ملي حتى سطر من الجدول ما كيتطابق نيشان</strong>، كنحولو $f$ قبل ما نلقاو primitive (poster §06).</p>
<div class="su-board"><div class="su-board-step" data-role="step"><p><strong>نصلحو الثابتة.</strong> الشكل كاين، بمعامل ثابت. كنكتبو المعامل وكنعوضوه. مثال: $\frac{x}{x^2+1}=\frac12\cdot\frac{2x}{x^2+1}$، primitive: $\frac12\ln(x^2+1)$.</p></div>
<div class="su-board-step" data-role="step"><p><strong>نفككو.</strong> كسر، درجة البسط ديالو أكبر ولا تساوي درجة المقام، كيتفكك. مثال: $\frac{x+2}{x+1}=1+\frac{1}{x+1}$، primitive على $]-1,+\infty[$: $x+\ln(x+1)$.</p></div>
<div class="su-board-step" data-role="step"><p><strong>Linéariser.</strong> قوة ديال $\cos$ ولا $\sin$ كتولي مجموع بصيغ duplication: $$\begin{gathered}\cos^2x=\frac{1+\cos2x}{2},\\ \sin^2x=\frac{1-\cos2x}{2}.\end{gathered}$$ مثال: primitive ديال $\cos^2x$ هي $\frac x2+\frac14\sin2x$.</p></div></div>
<aside class="su-focus" data-kind="mistake"><p>شنو ما يمكنش نصلحو؟ معامل ثابت كيتعوض؛ معامل فيه $x$، لا. فـ $\frac{1}{x^2+1}$ ما كاينش $2x$ فالبسط وما يمكنش "نخترعوه": هي $\arctan x$، سطر آخر فالجدول.</p></aside>`;
  C.p12.child.ary = R`<p>مرات الدالة تقريبا فالجدول، ولكن "لابسة حوايج غالطين". كنلبسوها بطريقة أخرى بلا ما نبدلوها.</p>
<p>ناقص $2$؟ كنضربو فـ $2$ وكنقسمو على $2$: نفس الحاجة. كسر تقيل؟ كنقطعوه لطرفات ساهلين. $\cos^2$؟ كنحولوه لمجموع بصيغة.</p>
<p>الحاجة الوحيدة الممنوعة: تزيد $x$ ما كانش. عدد، إيه؛ $x$، لا.</p>`;

  C.p13.sci.ary = R`<p><strong>الطريقة فربعة د المراحل (poster §08).</strong></p>
<div class="su-board"><div class="su-board-step" data-role="hyp"><p><strong>L’intervalle:</strong> على أي intervalle خدامين؟ واش $f$ continue فيه؟</p></div>
<div class="su-board-step" data-role="step"><p><strong>الشكل:</strong> أي سطر فالجدول (عادي ولا مركب)؟ واش خاص نصلحو، نفككو، ولا linéariser؟</p></div>
<div class="su-board-step" data-role="result"><p><strong>La primitive:</strong> نكتبو $F$، مع $+c$ إلا طلبو جميع les primitives.</p></div>
<div class="su-board-step" data-role="concl"><p><strong>نتأكدو:</strong> نشتقو $F$ ونرجعو لـ $f$. هادا هو البرهان الوحيد اللي كيحسب.</p></div></div>
<p><strong>الفخاخ ديال le poster.</strong></p>
<ul><li>primitive ديال $e^{3x}$ هي $\frac13e^{3x}$، ماشي $e^{3x}$: المعامل $\frac1a$.</li>
<li>primitive ديال $\frac1f$ ماشي $\frac1F$ ولا $\ln F$.</li>
<li>$\frac{1}{x^2}$ primitive ديالها $-\frac1x$: هي $x^{-2}$ (شكل قوة)، ماشي لوغاريتم.</li>
<li>ديما حدد l’intervalle: $\ln|x|$ على $]-\infty,0[$ <em>ولا</em> على $]0,+\infty[$.</li>
<li>زيد $+c$ ملي كيطلبو <em>جميع</em> les primitives؛ وحددها ملي كيفرضو شرط.</li></ul>
<aside class="su-focus" data-kind="exam"><p>علاش التحقق كافي؟ بالتعريف، $F$ primitive ديال $f$ على $I$ إلا وفقط إلا $F'=f$ على $I$. الاشتقاق آلي؛ و la primitive لا. إذن كنراقبو الصعيب بالساهل.</p></aside>`;
  C.p13.child.ary = R`<p>La primitive هي تخمين؛ والاشتقاق هو التحقق. المحقق المزيان ما كيقنعش بالتخمين: كيتأكد.</p>
<p>قبل ما تجاوب، اشتق الجواب ديالك. إلا رجعتي للدالة ديال البداية، ربحتي. وإلا لا، كتعرف دغيا بلي كاين غلط، قبل الأستاذ.</p>
<p>وما تنساش تقول <em>فين</em> كيخدم الجواب ديالك (l’intervalle)، وتزيد $+c$ ملي كيطلبو كاع الأجوبة.</p>`;
})();
