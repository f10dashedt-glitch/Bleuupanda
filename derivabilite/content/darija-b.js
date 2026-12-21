/* Dérivabilité: Moroccan Darija (ary) explanations, concepts d8 to d14 (see darija-a.js). */
(function () {
  'use strict';
  const C = window.SUITES.concepts, R = String.raw;

  C.d8.sci.ary = R`<div class="su-key"><p><strong>Proposition 7.</strong> $\arctan$ dérivable على $\mathbb{R}$ و $\arctan'(x)=\dfrac{1}{1+x^2}$. إلا $u$ dérivable على $I$، $x\mapsto\arctan\big(u(x)\big)$ dérivable على $I$، والمشتقة ديالها $\dfrac{u'(x)}{1+u^2(x)}$.</p></div>
<p><strong>Proposition 8.</strong> لـ $n\ge2$، $x\mapsto\sqrt[n]{x}$ dérivable على $\mathbb{R}_+^*$ و</p>
<p>$$\left(\sqrt[n]{x}\right)'=\left(x^{\frac1n}\right)'=\frac1n x^{\frac1n-1}=\frac{1}{n\sqrt[n]{x^{n-1}}} .$$</p>
<p>إلا $u$ dérivable و<strong>موجبة قطعا</strong> على $I$: $\left(\sqrt[n]{u}\right)'=\dfrac{u'}{n\left(\sqrt[n]{u}\right)^{n-1}}$.</p>
<p><strong>Proposition 9.</strong> لـ $r\in\mathbb{Q}^*$، $x\mapsto x^r$ dérivable على $\mathbb{R}_+^*$ والمشتقة ديالها $rx^{r-1}$؛ إلا $u>0$ dérivable على $I$، $(u^r)'=ru'u^{r-1}$.</p>
<details class="su-think"><summary>منين جاو هاد الصيغ؟</summary><p>$\arctan$ هي العكسية ديال $\tan$: $\arctan'(x)=\frac{1}{\tan'(\arctan x)}=\frac{1}{1+x^2}$. ونفس الشي $\sqrt[n]{\ }$ هي العكسية ديال $x\mapsto x^n$ على $\mathbb{R}_+$، اللي المشتقة ديالها كتنعدم فـ $0$: ومن هنا كنستثنيو $0$.</p></details>
<aside class="su-focus" data-kind="mistake"><p>مع $\arctan(u)$ ولا $\sqrt[n]{u}$، ما تنساش تضرب فـ $u'$.</p></aside>`;
  C.d8.child.ary = R`<p>خبار مزيان: ما كاين حتى جديد بصح هنا. $\arctan$ و $\sqrt[n]{\ }$ دوال عكسية، وقاعدة العكسية كتعطي المشتقات ديالهم مرة وحدة وصافي.</p>
<p>بالنسبة للجذور، فكر بالقوى: $\sqrt[3]{x}=x^{1/3}$، والقاعدة "الأس كيهبط قدام وكينقص بـ $1$" باقا خدامة: $\frac13x^{-2/3}$.</p>
<p>جوج ردود فعل: المتغير خاصو يكون موجب قطعا (ما كايناش مشتقة فـ $0$ للجذر)، ولـ $\arctan(u)$ ولا $\sqrt[n]{u}$ عمرك ما تنسى تضرب فـ $u'$.</p>`;

  C.d9.sci.ary = R`<div class="su-key"><p><strong>Théorème de Rolle.</strong> $f$ دالة</p><ul><li>continue على $[a,b]$،</li><li>dérivable على $]a,b[$،</li><li>بحيث $f(a)=f(b)$.</li></ul><p>إذن كاين <strong>على الأقل</strong> عدد حقيقي $c\in\,]a,b[$ بحيث $f'(c)=0$.</p></div>
<p><strong>التأويل.</strong> المنحنى عندو على الأقل مماس أفقي بين جوج النقط اللي عندهم نفس العلو.</p>
<aside class="su-focus" data-kind="cond"><p>الفرضيات الثلاثة ضروريين. $|x|$ على $[-1,1]$: $f(-1)=f(1)$ و $f$ continue، ولكن ماشي dérivable فـ $0$، و $f'$ عمرها ما كتنعدم.</p></aside>
<aside class="su-focus" data-kind="obs"><p>الخلاصة كتعطي الوجود ديال $c$، لا الوحدانية ديالو ولا القيمة ديالو.</p></aside>
<p><strong>الاستعمال المعتاد (الجذور).</strong> إلا $f$ dérivable وكتنعدم فجوج نقط $a\lt b$، إذن $f'$ كتنعدم بيناتهم. بالمضاد العكسي: إلا $f'$ ما كتنعدمش على intervalle، $f$ عندها فيه <strong>على الأكثر جذر واحد</strong>. وبصفة عامة، $n$ جذور مختلفين ديال $f$ كيعطيو على الأقل $n-1$ جذر ديال $f'$.</p>`;
  C.d9.child.ary = R`<p>كتلوح كورة للفوق وكتشدها فنفس العلو. فشي لحظة، بالضرورة كانت "واقفة" الفوق: السرعة العمودية ديالها كانت صفر. هادا هو Rolle.</p>
<p>ولكن خاص حركة بلا نقزة (continuité) وبلا ضربة قوية (dérivabilité): كورة كتضرب فالسقف كترجع للتحت بلا ما توقف أبدا.</p>
<p>الـ théorème كيوعدك بلي هاد اللحظة كاينة، بلا ما يقول ليك فوقاش.</p>`;

  C.d10.sci.ary = R`<div class="su-key"><p><strong>Théorème des accroissements finis (TAF).</strong> إلا $f$ continue على $[a,b]$ و dérivable على $]a,b[$، كاين $c\in\,]a,b[$ بحيث</p><p>$$f(b)-f(a)=(b-a)\,f'(c).$$</p></div>
<p><strong>التأويل.</strong> كاينة نقطة فين المماس موازي للوتر اللي كيربط $\big(a,f(a)\big)$ و $\big(b,f(b)\big)$. Rolle هو الحالة $f(a)=f(b)$.</p>
<div class="su-key"><p><strong>Inégalité des accroissements finis (IAF).</strong> إلا زادة $m\le f'(x)\le M$ لكل $x\in\,]a,b[$، إذن</p><p>$$m(b-a)\le f(b)-f(a)\le M(b-a).$$</p></div>
<p><strong>نتيجة.</strong> إلا $|f'(x)|\le k$ على $]a,b[$ (مع $k>0$)، إذن لكل $x,y\in[a,b]$: $|f(x)-f(y)|\le k|x-y|$.</p>
<aside class="su-focus" data-kind="exam"><p>الاستعمالات: تأطير شي كمية ($\sqrt{101}$، $\arctan x$...)، برهان متفاوتة، ومراقبة suite $u_{n+1}=f(u_n)$: إلا $f(I)\subset I$، $|f'|\le k\lt 1$ على $I$ و $f(\ell)=\ell$، إذن $|u_{n+1}-\ell|\le k|u_n-\ell|$، ومنها $|u_n-\ell|\le k^n|u_0-\ell|\to0$.</p></aside>`;
  C.d10.child.ary = R`<p>قطعتي $120$ km ف$2$ سوايع: السرعة المتوسطة ديالك $60$ km/h. الـ TAF كيقول بلي فعلى الأقل لحظة وحدة، le compteur بين $60$ بالضبط. مستحيل تبقى ديما تحت، ولا ديما فوق.</p>
<p>المتفاوتة هي النسخة الحذرة: إلا le compteur بقا ديما بين $50$ و $90$، إذن ف$2$ سوايع قطعتي بين $100$ و $180$ km.</p>
<p>وإلا السرعة محدودة بـ $k$، ما تقدرش تبعد كثر من $k$ مرة الوقت اللي دازت: هادي هي النتيجة.</p>`;

  C.d11.sci.ary = R`<div class="su-key"><p><strong>Proposition 10.</strong> $f$ dérivable على <strong>intervalle</strong> $I$.</p><ul><li>$f$ ثابتة على $I$ $\iff$ $f'(x)=0$ لكل $x\in I$؛</li><li>$f$ croissante على $I$ $\iff$ $f'(x)\ge0$ لكل $x\in I$؛</li><li>$f$ décroissante على $I$ $\iff$ $f'(x)\le0$ لكل $x\in I$.</li></ul></div>
<p><strong>Stricte monotonie.</strong> إلا $f'\ge0$ على $I$ وما كتنعدمش غير فعدد منتهي ديال النقط، $f$ strictement croissante على $I$ (ونفس الشي لـ décroissante). مثال: $x^3$، المشتقة ديالها كتنعدم غير فـ $0$.</p>
<aside class="su-focus" data-kind="cond"><p>علاش intervalle؟ البرهان كيستعمل الـ TAF بين أي جوج نقط من $I$. على $\mathbb{R}^*$، $f(x)=-\frac1x$ عندها $f'(x)=\frac{1}{x^2}>0$، ولكن $f(-1)=1>f(1)=-1$: croissante غير على كل واحد من $]-\infty;0[$ و $]0;+\infty[$.</p></aside>
<p><strong>Les extremums.</strong> إلا $f$ عندها extremum محلي فنقطة داخلية $x_0$ فين هي dérivable، إذن $f'(x_0)=0$.</p>
<aside class="su-focus" data-kind="mistake"><p>العكس غالط ($x^3$ فـ $0$)؛ الـ extremum مضمون إلا $f'$ كتنعدم <strong>وكتبدل الإشارة</strong>.</p></aside>
<div class="su-board"><div class="su-board-step" data-role="hyp"><p>بغينا $g(x)\ge h(x)$ على $[a,+\infty[$</p></div>
<div class="su-board-step" data-role="step"><p>ندرسو $\varphi=g-h$</p></div>
<div class="su-board-step" data-role="concl"><p>إلا $\varphi'\ge0$ و $\varphi(a)\ge0$، ربحنا</p></div></div>`;
  C.d11.child.ary = R`<p>المشتقة هي الميلان ديال الطريق اللي تحت رجليك. إلا كانت موجبة فكل بلاصة فالطريق ديالك، راك طالع ديما.</p>
<p>ولكن خاص الطريق تكون طرف واحد (intervalle): إلا نقزتي فوق شي واد، تقدر تلقى راسك أهبط وما درتي غير الطلوع من كل جهة.</p>
<p>وبلاصة مسطحة (مشتقة صفر) ماشي بالضرورة قمة: على $x^3$ كتحبس شوية فالمسطح فـ $0$، ومن بعد كتكمل الطلوع.</p>`;

  C.d12.sci.ary = R`<div class="su-key"><p><strong>محور التماثل (proposition 11).</strong> المستقيم $x=a$ محور تماثل لـ $\mathcal{C}_f$ إلا وفقط إلا، لكل $x\in D_f$: $2a-x\in D_f$ و $f(2a-x)=f(x)$.</p>
<p><strong>مركز التماثل (proposition 12).</strong> النقطة $\Omega(a,b)$ مركز تماثل لـ $\mathcal{C}_f$ إلا وفقط إلا، لكل $x\in D_f$: $2a-x\in D_f$ و $f(2a-x)+f(x)=2b$.</p></div>
<aside class="su-focus" data-kind="cond"><p>ما تنساش الشرط $2a-x\in D_f$: مجموعة التعريف خاصها تكون متماثلة حتى هي.</p></aside>
<p>حالات خاصة: $f$ زوجية ($a=0$، محور الأراتيب) و $f$ فردية ($\Omega=O$). تقدر تدرس $f$ على $D_f\cap[a;+\infty[$ وتكمل المنحنى بالتماثل.</p>
<p><strong>الدورية (définition 5).</strong> $f$ دورية إلا كان كاين $T\neq0$ بحيث لكل $x\in D_f$: $x\pm T\in D_f$ و $f(x+T)=f(x)$. <strong>الدور</strong> هو أصغر $T>0$ بهاد الخاصية. أمثلة: $\sin$ و $\cos$ الدور ديالهم $2\pi$، $\tan$ الدور ديالها $\pi$، و $x\mapsto\sin(\omega x)$ الدور ديالها $\frac{2\pi}{|\omega|}$.</p>
<p><strong>Proposition 13.</strong> إلا $T$ دور، $nT$ ($n\in\mathbb{Z}^*$) حتى هو دور؛ المنحنى ما كيتبدلش بالإزاحات ديال المتجهة $nT\,\vec{i}$. كندرسو $f$ على intervalle طولو $T$ (ولا $\frac T2$ إلا $f$ زادة زوجية ولا فردية).</p>`;
  C.d12.child.ary = R`<p>محور التماثل هو مراية عمودية: النقطة اللي على بعد $h$ على اليسار ديال $a$ واللي على بعد $h$ على اليمين فنفس العلو. و"$a-h$" و"$a+h$" هوما بالضبط $x$ و $2a-x$.</p>
<p>مركز التماثل هو دورة ديال نص دورة: جوج النقط المتماثلين المنتصف ديالهم $\Omega$، إذن العلوات ديالهم المعدل ديالها $b$.</p>
<p>الدالة الدورية هي بحال الورق ديال الحيط: موتيف واحد العرض ديالو $T$، معاود للا نهاية. ما محتاجش تدرس الحيط كامل.</p>`;

  C.d13.sci.ary = R`<div class="su-key"><p><strong>Proposition 14.</strong> $f$ قابلة للاشتقاق مرتين على intervalle $I$.</p><ul><li>إلا $f''\ge0$ على $I$، $\mathcal{C}_f$ <strong>convexe</strong> على $I$: فوق المماسات ديالها.</li><li>إلا $f''\le0$ على $I$، $\mathcal{C}_f$ <strong>concave</strong> على $I$: تحت المماسات ديالها.</li><li>$A\big(x_0,f(x_0)\big)$ <strong>point d’inflexion</strong> إلا $f''$ كتنعدم فـ $x_0$ <strong>وكتبدل الإشارة</strong>: المنحنى كيقطع المماس ديالو.</li></ul></div>
<aside class="su-focus" data-kind="mistake"><p>$f''(x_0)=0$ بوحدها ما كافياش: $x^4$ عندها $f''(0)=0$ ولكن $f''=12x^2\ge0$ ما كتبدلش الإشارة (ما كاينش inflexion).</p></aside>
<p><strong>Les branches infinies</strong> (لـ $x\to\pm\infty$ ولا $x\to a$):</p>
<ul><li>$\lim\limits_{x\to a}f(x)=\pm\infty$: asymptote عمودية $x=a$؛</li>
<li>$\lim\limits_{x\to\pm\infty}f(x)=b$: asymptote أفقية $y=b$؛</li>
<li>$\lim f=\pm\infty$ و $\lim\frac{f(x)}{x}=\pm\infty$: branche parabolique فاتجاه محور الأراتيب؛</li>
<li>$\lim\frac{f(x)}{x}=0$: branche parabolique فاتجاه محور الأفاصيل؛</li>
<li>$\lim\frac{f(x)}{x}=a\neq0$ ومن بعد $\lim\big(f(x)-ax\big)=b$: asymptote مائلة $y=ax+b$؛ إلا $\lim\big(f(x)-ax\big)=\pm\infty$: branche parabolique فاتجاه $y=ax$.</li></ul>
<aside class="su-focus" data-kind="exam"><p>الإشارة ديال $f(x)-(ax+b)$ كتعطي الوضع ديال المنحنى بالنسبة لـ l’asymptote.</p></aside>`;
  C.d13.child.ary = R`<p>Convexe هو منحنى بشكل زلافة، كي"تبسم": الميل كيكبر ($f''\ge0$). Concave هو قبة: الميل كيصغار.</p>
<p>Point d’inflexion هو البلاصة فين الفولان كيدور للجهة الأخرى: المنحنى كيدوز من زلافة لقبة (ولا العكس).</p>
<p>Les branches infinies كيوصفو شنو كيدير المنحنى "فآخر الدنيا": يلصق مع مستقيم (asymptote) ولا يهرب فاتجاه بلا ما يلصق أبدا (branche parabolique).</p>`;

  C.d14.sci.ary = R`<div class="su-def"><p><strong>Définition 7.</strong> $f$ معرفة على intervalle $I$. دالة $F$ هي <strong>primitive</strong> ديال $f$ على $I$ إلا كانت $F$ dérivable على $I$ و $F'(x)=f(x)$ لكل $x\in I$.</p></div>
<p><strong>Proposition 15.</strong> أي دالة continue على intervalle عندها primitive على هاد l’intervalle.</p>
<div class="su-key"><p><strong>Proposition 16.</strong> إلا $F$ primitive ديال $f$ على $I$، les primitives ديال $f$ على $I$ هوما بالضبط الدوال $x\mapsto F(x)+c$، $c\in\mathbb{R}$ (حيت جوج primitives الفرق بيناتهم مشتقتو صفر على intervalle). لـ $x_0\in I$ و $y_0\in\mathbb{R}$، كاينة primitive <strong>وحيدة</strong> $G$ بحيث $G(x_0)=y_0$.</p></div>
<p><strong>Proposition 17.</strong> إلا $F$، $G$ primitives ديال $f$، $g$ و $\alpha\in\mathbb{R}$: $F+G$ primitive ديال $f+g$ و $\alpha F$ primitive ديال $\alpha f$.</p>
<p><strong>Primitives اعتيادية</strong> (بثابتة): $x^n\to\frac{x^{n+1}}{n+1}$؛ $\frac{1}{x^n}\to-\frac{1}{(n-1)x^{n-1}}$ ($n\ge2$، على $\mathbb{R}_+^*$ ولا $\mathbb{R}_-^*$)؛ $x^r\to\frac{x^{r+1}}{r+1}$ ($r\in\mathbb{Q}\setminus\{-1\}$، على $\mathbb{R}_+^*$)؛ $\cos\to\sin$؛ $\sin\to-\cos$؛ $1+\tan^2\to\tan$؛ $\cos(ax+b)\to\frac1a\sin(ax+b)$؛ $\sin(ax+b)\to-\frac1a\cos(ax+b)$ ($a\neq0$)؛ $\frac{1}{1+x^2}\to\arctan$.</p>
<p><strong>أشكال مركبة</strong>: $u'v+uv'\to uv$؛ $-\frac{u'}{u^2}\to\frac1u$؛ $\frac{u'v-uv'}{v^2}\to\frac uv$؛ $u'u^r\to\frac{u^{r+1}}{r+1}$ ($r\neq-1$)؛ $\frac{u'}{2\sqrt u}\to\sqrt u$؛ $\frac{u'}{1+u^2}\to\arctan u$.</p>
<aside class="su-focus" data-kind="exam"><p>باش تتأكد من primitive، اشتقها: خاصك ترجع لـ $f$.</p></aside>`;
  C.d14.child.ary = R`<p>نشتقو يعني ندوزو من البلاصة للسرعة. نقلبو على primitive هو العكس: نلقاو البلاصة ملي كنعرفو السرعة.</p>
<p>ولكن السرعة ما كتقولش منين بديتي: جوج طوموبيلات كيسوقو بحال بحال، وحدة $5$ km قدام الأخرى، عندهم نفس السرعة. ومن هنا "$+c$": كاع les primitives كيتشابهو بفرق ديال إزاحة.</p>
<p>إلا عطاوك زادة نقطة انطلاق ($G(x_0)=y_0$)، ما بقا غير جواب واحد. وباش تتأكد من النتيجة ديالك: اشتقها، خاصك ترجع لـ $f$.</p>`;
})();
