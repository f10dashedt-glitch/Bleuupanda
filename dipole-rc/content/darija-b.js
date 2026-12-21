/* Dipôle RC: Moroccan Darija (ary) explanations, concepts r8 to r14 (see darija-a.js). */
(function () {
  'use strict';
  const C = window.SUITES.concepts, R = String.raw;

  C.r8.sci.ary = R`<p><strong>السؤال:</strong> كيفاش نوصفو بالرياضيات الطريقة اللي كيتشحن بيها le condensateur؟ نبنيو <strong>l’équation différentielle</strong> خطوة بخطوة.</p>
<div class="su-board"><div class="su-board-step" data-role="hyp"><p>Loi d’additivité فوقت الشحن: $E=u_c+u_R$</p></div>
<div class="su-board-step" data-role="step"><p>Loi d’Ohm: $E=u_c+R\,i$</p></div>
<div class="su-board-step" data-role="step"><p>$i=\frac{dq}{dt}$: $E=u_c+R\,\frac{dq}{dt}$</p></div>
<div class="su-board-step" data-role="step"><p>$q=C\,u_c$: $E=u_c+RC\,\frac{du_c}{dt}$</p></div>
<div class="su-board-step" data-role="concl"><p>$$u_c+\tau\,\frac{du_c}{dt}=E\qquad\text{avec}\qquad \tau=RC$$</p></div></div>
<div class="su-def"><p><strong>La constante de temps</strong> $\tau=RC$ متجانسة مع زمن: $[R]=\text{V}\cdot\text{A}^{-1}$ و $[C]=\text{C}\cdot\text{V}^{-1}=\text{A}\cdot\text{s}\cdot\text{V}^{-1}$، إذن $[RC]=\text{s}$.</p></div>
<p><strong>مثال:</strong> $R=10\,\text{k}\Omega$ و $C=1\,\mu\text{F}$ كيعطيو $\tau=10\,\text{ms}$.</p>
<p><strong>نسخ أخرى.</strong> إلا ضربنا فـ $C$، كنلقاو المعادلة بدلالة الشحنة: $q+\tau\frac{dq}{dt}=CE$. وللتفريغ ($E$ كتولي $0$): $u_c+\tau\frac{du_c}{dt}=0$.</p>
<aside class="su-focus" data-kind="mistake"><p>رد البال: $i$ هي $\frac{dq}{dt}$، ماشي $q$. وفالتفريغ، le second membre صفر حيت ما بقاش générateur.</p></aside>`;
  C.r8.child.ary = R`<p>المعادلة كتقول حاجة بسيطة: فكل لحظة، التوتر ديال le générateur كيتقسم بين le condensateur ($u_c$) و la résistance ($R\,i$). والتيار هو السرعة اللي كيعمر بيها le condensateur.</p>
<p>إذن كلما قربات $u_c$ لـ $E$، كلما بقى توتر قليل لـ la résistance، كلما ضعف التيار، كلما تبطأت العمارة. معادلة كتربط مقدار بسرعة التغير ديالو هي équation différentielle.</p>
<p>$\tau=RC$ كتقيس البطء: تيو أضيق ($R$ كبيرة) ولا سطل أعرض ($C$ كبيرة)، والعمارة كتاخد وقت كثر.</p>`;

  C.r9.sci.ary = R`<p><strong>عندنا المعادلة، دابا الحل.</strong> المعادلة $u_c+\tau\frac{du_c}{dt}=E$ عندها حل على شكل:</p>
<p>$$u_c(t)=A\,e^{-\lambda t}+B$$</p>
<p><strong>نلقاو الثوابت.</strong> نعوضو: $\frac{du_c}{dt}=-\lambda A\,e^{-\lambda t}$، إذن</p>
<p>$$A\,e^{-\lambda t}\,(1-\lambda\tau)+B=E\quad\text{pour tout }t$$</p>
<aside class="su-focus" data-kind="obs"><p>ركز معايا: المساواة صحيحة لكل $t$، و $e^{-\lambda t}$ كيتبدل مع $t$. إذن الطرف ديال $e^{-\lambda t}$ خاصو يمشي.</p></aside>
<ul><li>$\lambda=\frac{1}{\tau}=\frac{1}{RC}$؛</li>
<li>كيبقى $B=E$ (القيمة ديال le régime permanent)؛</li>
<li>الشرط البدئي $u_c(0)=0$ (condensateur فارغ) كيعطي $A+B=0$، يعني $A=-E$.</li></ul>
<div class="su-key"><p>$$u_c(t)=E\left(1-e^{-t/\tau}\right),\qquad q(t)=CE\left(1-e^{-t/\tau}\right)$$</p></div>
<details class="su-think"><summary>كيفاش تتأكد من الحل فثانيتين؟</summary><p>$u_c(0)=E(1-1)=0$ ✓؛ ومنين $t\to+\infty$، $e^{-t/\tau}\to0$ و $u_c\to E$ ✓.</p></details>
<aside class="su-focus" data-kind="exam"><p>فالتمرين 1 ديال الدرس، الحل مكتوب $u_C=A\left(1-e^{-\alpha t}\right)$: بالمطابقة، $A=E$ و $\alpha=\frac1{RC}$. نفس الحل، غير الأسماء تبدلو: قارن ديما الشكل قبل ما تحسب.</p></aside>`;
  C.r9.child.ary = R`<p>منحنى الشحن كيبدا بالزربة ومن بعد كيتبطأ، وكيقرب لـ $E$ بلا ما يفوتها. هادا هو الشكل "$1-e^{-t/\tau}$": فالبداية بعيدين على الهدف، كنمشيو بالزربة؛ وكلما قربنا، كنتبطأو.</p>
<p>كل مدة $\tau$ كتكمل تقريبا 63 % من اللي بقى. من بعد $\tau$ كيبقى 37 % من الطريق؛ من بعد $2\tau$، 37 % من 37 %… Le condensateur عمرو ما كيوصل <em>بالضبط</em> لـ $E$، ولكن من بعد شي $\tau$ الفرق ما كيبانش.</p>`;

  C.r10.sci.ary = R`<p><strong>كيفاش نقراو $\tau$ فمنحنى الشحن؟</strong> جوج طرق، وكلشي كيخرج من الحل.</p>
<ul><li><strong>القيمة فـ $t=\tau$:</strong> $u_c(\tau)=E\left(1-e^{-1}\right)\approx0{,}63\,E$. يعني $\tau$ هي l’abscisse ديال النقطة اللي l’ordonnée ديالها $0{,}63\,E$.</li>
<li><strong>طريقة المماس:</strong> المماس فالأصل الميل ديالو $\frac{du_c}{dt}(0)=\frac E\tau$؛ كيقطع l’asymptote $u_c=E$ فـ $t=\tau$.</li></ul>
<p><strong>شحال كيدوم le régime transitoire؟</strong> $u_c(5\tau)=E(1-e^{-5})\approx0{,}993\,E$: كنعتبرو بلي le régime permanent وصل من بعد تقريبا $5\tau$.</p>
<p><strong>المعنى الفيزيائي.</strong> $\tau=RC$ كتقيس السرعة ديال الشحن: كلما كبرات $\tau$، كلما كان الشحن بطيء. بنفس la résistance، condensateur ديال capacité أكبر كيتشحن <em>بشوية كثر</em>.</p>
<details class="su-think"><summary>فالتمرين 3 ديال الدرس، المنحنى ديال $C_2$ كيطلع بشوية على ديال $C_1$. شكون الأكبر؟</summary><p>$C_2$ كيطلع بشوية، إذن $\tau_2>\tau_1$، وبنفس $R$: $C_2>C_1$.</p></details>
<aside class="su-focus" data-kind="mistake"><p>63 % ديال <strong>القيمة النهائية</strong>، ماشي ديال أي قيمة. فالشحن هي $E$؛ وفالتفريغ كنقراو 37 % ديال القيمة البدئية.</p></aside>`;
  C.r10.child.ary = R`<p>$\tau$ هي الساعة الخاصة بالدارة. من بعد $\tau$ واحدة، le condensateur دار تقريبا الثلثين ديال الطريق (63 %). ومن بعد خمسة د $\tau$، تقريبا سالا.</p>
<p>باش تقراها، جوج حيل: قلب على الوقت اللي المنحنى كيوصل فيه لـ 63 % من $E$، ولا مد الميل ديال البداية حتى لخط الوصول $E$: إلا كان le condensateur حافظ على السرعة الأولى ديالو، كان غادي يوصل بالضبط فـ $t=\tau$.</p>
<p>سطل كبير ولا تيو ضيق، والساعة كتدور بشوية: $\tau$ كتكبر مع $R$ ومع $C$.</p>`;

  C.r11.sci.ary = R`<p><strong>عرفنا $u_c$. ودابا التيار؟</strong> مع $i=C\frac{du_c}{dt}$ و $u_c=E\left(1-e^{-t/\tau}\right)$:</p>
<div class="su-board"><div class="su-board-step" data-role="step"><p>$i=C\,\frac{E}{\tau}\,e^{-t/\tau}$</p></div>
<div class="su-board-step" data-role="step"><p>$\frac C\tau=\frac{C}{RC}=\frac1R$</p></div>
<div class="su-board-step" data-role="concl"><p>$$i(t)=\frac ER\,e^{-t/\tau}=I_0\,e^{-t/\tau}\qquad\left(I_0=\frac ER\right)$$</p></div></div>
<p><strong>الشكل ديالو.</strong> $i$ فالأقصى فـ $t=0$، فين كيساوي $I_0=\frac ER$، ومن بعد كينقص نحو $0$. فـ $t=\tau$، $i=I_0e^{-1}\approx0{,}37\,I_0$؛ والمماس فالأصل كيقطع محور الزمن فـ $t=\tau$.</p>
<aside class="su-focus" data-kind="obs"><p>غير قبل ما نسدو، $i=0$؛ غير من بعد، $i=I_0$: الشدة <em>كتقفز</em>، أما $u_c$ فهي continue.</p></aside>
<p><strong>التوتر بين الطرفين ديال $R$:</strong> $u_R=R\,i=E\,e^{-t/\tau}$؛ وكنتأكدو بلي $u_c+u_R=E$ فكل لحظة.</p>`;
  C.r11.child.ary = R`<p>التيار هو الصبيب اللي كيعمر السطل. فالبداية السطل خاوي: والو ما كيفرني الما، والصبيب فالأقصى، $\frac ER$ (غير la résistance اللي كتحدو). ومن بعد السطل كيعمر، كيدفع الما، والصبيب كيدوب شوية بشوية.</p>
<p>هي نفس l’exponentielle ديال التوتر، ولكن "بالمقلوب": ملي التوتر كيدير 63 % من الطريق، كيبقى 37 % من التيار. وبخلاف العلو ديال السطل، الصبيب يقدر يدوز دقة وحدة من $0$ للأقصى: كافي تحل الروبيني.</p>`;

  C.r12.sci.ary = R`<p><strong>ودابا نخويو le condensateur.</strong> Le condensateur مشحون تحت $E$ ($u_c(0)=E$)، وفـ $t=0$ كنربطوه بـ conducteur ohmique $R$، بلا générateur: هادا échelon descendant ($E\to0$).</p>
<div class="su-board"><div class="su-board-step" data-role="hyp"><p>Additivité فالحلقة: $u_c+u_R=0$، مع $u_R=R\,i$ و $i=C\frac{du_c}{dt}$ (نفس التوجيه ديال الشحن)</p></div>
<div class="su-board-step" data-role="result"><p>$u_c+\tau\,\frac{du_c}{dt}=0$، $\tau=RC$</p></div>
<div class="su-board-step" data-role="step"><p>$u_c=A\,e^{-t/\tau}+B$: $B=0$ (le second membre صفر) و $A=u_c(0)=E$</p></div>
<div class="su-board-step" data-role="concl"><p>$$u_c(t)=E\,e^{-t/\tau},\qquad q(t)=CE\,e^{-t/\tau}$$</p></div></div>
<p><strong>الشدة.</strong> $i=C\frac{du_c}{dt}=-\frac ER\,e^{-t/\tau}$: هي <strong>سالبة</strong>، التيار كيدور فالاتجاه المعاكس للشحن. غير من بعد ما نبدلو، $i$ كيقفز من $0$ لـ $-\frac ER$.</p>
<aside class="su-focus" data-kind="obs"><p>المبيان ديال الدرس مكتوب فيه $I_0$ فين خاصنا نقراو $-I_0$: الإشارة ناقص جات من التوجيه اللي اخترنا للتيار.</p></aside>
<p><strong>علامات.</strong> $u_c(\tau)=Ee^{-1}\approx0{,}37\,E$؛ المماس فالأصل كيقطع محور الزمن فـ $t=\tau$؛ من بعد $5\tau$، $u_c\lt1\,\%$ ديال $E$: le condensateur تفرغ. ومنين $t\to\infty$، $u_c\to0$ (ماشي اللانهاية).</p>`;
  C.r12.child.ary = R`<p>هاد المرة كنخويو السطل من التيو الضيق. فالبداية عامر: الما كيخرج بالقوة. كلما خوا، كلما ضعف الدفع، كلما خرج الما بشوية. من بعد $\tau$ كيبقى تقريبا الثلث ديال الما (37 %).</p>
<p>الما كيخرج فالاتجاه المعاكس للعمارة: على داكشي التيار ديال التفريغ سالب. نظريا السطل عمرو ما كيخوا <em>مزيان</em>، ولكن من بعد خمسة د $\tau$ ما كيبقى والو كيبان.</p>`;

  C.r13.sci.ary = R`<p><strong>شنو كيوقع إلا بدلنا بين الشحن والتفريغ بزاف د المرات؟</strong></p>
<p><strong>Le montage.</strong> GBF كيعطي tension en créneaux: $E$ فنص دورة $\frac T2$، ومن بعد $0$ فـ $\frac T2$. Le condensateur كيتشحن ومن بعد كيتفرغ بشكل دوري عبر $R$.</p>
<aside class="su-focus" data-kind="obs"><p>الطاقة $\frac12Cu_c^2$ ما يمكنش تتبدل دقة وحدة (خاص قدرة لا نهائية): <strong>$u_c$ continue</strong>، حتى فلحظة التبديل. أما الشدة $i=C\frac{du_c}{dt}$ <strong>تقدر تكون discontinue</strong>: كتقفز من $+\frac ER$ لـ $-\frac ER$ (تقريبا) فكل front.</p></aside>
<p><strong>نقارنو $\frac T2$ مع $\tau$.</strong></p>
<ul><li>إلا $\frac T2\ge5\tau$: le condensateur عندو الوقت يتشحن كامل ويتفرغ كامل؛ كنشوفو جوج المنحنيات exponentielles كاملين.</li>
<li>إلا $\frac T2$ قريبة من $\tau$ ولا أصغر: الشحن ما كيكملش قبل ما يبدا التفريغ؛ $u_c$ كتطلع وتهبط بين جوج قيم وسيطة.</li></ul>
<details class="su-think"><summary>فالتمرين 2 ديال الدرس، الشحن فـ $R_1=20\,\Omega$ والتفريغ فـ $R_2=40\,\Omega$. شكون الأسرع؟</summary><p>$\tau_1=1\,\text{ms}$ و $\tau_2=2\,\text{ms}$: التفريغ أبطأ بجوج د المرات من الشحن.</p></details>`;
  C.r13.child.ary = R`<p>تخيل كنحلو ونسدو الروبيني فأوقات منتظمة. العلو ديال السطل ما يقدرش يقفز: كيطلع وكيهبط بالشوية. ولكن الصبيب كيبدل الاتجاه دقة وحدة غير كنبدلو.</p>
<p>إلا خلينا الوقت الكافي (على الأقل خمسة د $\tau$) فكل مرحلة، السطل كيعمر وكيخوا كامل. إلا بدلنا بالزربة، عمرو ما كيلحق يعمر ولا يخوا: العلو كيدير موجات صغار فالوسط.</p>`;

  C.r14.sci.ary = R`<p><strong>السؤال:</strong> condensateur مشحون، شحال ديال الطاقة فيه؟ ومنين جات؟</p>
<div class="su-key"><p>Condensateur ديال capacité $C$، تحت التوتر $u_c$، كيخزن طاقة كهربائية:</p><p>$$E_e=\frac12\,C\,u_c^2=\frac{q^2}{2C}\qquad(\text{en joules})$$</p></div>
<div class="su-board"><div class="su-board-step" data-role="hyp"><p>القدرة اللي كياخد: $p=u_c\,i$ مع $i=C\frac{du_c}{dt}$</p></div>
<div class="su-board-step" data-role="step"><p>$p=u_c\,C\frac{du_c}{dt}=\frac{d}{dt}\left(\frac12Cu_c^2\right)$</p></div>
<div class="su-board-step" data-role="concl"><p>الطاقة من $0$ لـ $U$: $\frac12CU^2$، ومن هنا جا $\frac12$</p></div></div>
<p><strong>L’effet Joule.</strong> فالشحن والتفريغ، le conducteur ohmique كيحول طاقة كهربائية لحرارة: $p_J=R\,i^2$. فتفريغ كامل، الطاقة كاملة $\frac12CU^2$ كتضيع فـ $R$. وبين جوج توترات $U_1$ و $U_2$:</p>
<p>$$E_J=\frac12\,C\left(U_1^2-U_2^2\right),\qquad P_{moy}=\frac{E_J}{\Delta t}$$</p>
<aside class="su-focus" data-kind="mistake"><p>$E_J$ هي الفرق ديال <strong>المربعات</strong>: $\frac12C(U_1^2-U_2^2)$، ماشي $\frac12C(U_1-U_2)^2$.</p></aside>
<p><strong>التمرين 4 ديال الدرس (supercondensateur).</strong> $C=1800\,\text{F}$ تشحن بتيار ثابت $I=100\,\text{A}$ حتى لـ $U_1=2\,\text{V}$: $t_1=\frac{CU_1}{I}=36\,\text{s}$ و $E_e=\frac12\times1800\times2^2=3600\,\text{J}$. التفريغ فـ $R=2\,\Omega$ ($\tau=3600\,\text{s}$) حتى لـ $U_2=1{,}5\,\text{V}$: $E_J=\frac12\times1800\times(4-2{,}25)=1575\,\text{J}$.</p>`;
  C.r14.child.ary = R`<p>Condensateur مشحون بحال ressort مزيور: كيخبي الطاقة، وجاهز يرجعها. كلما كبر التوتر، كلما خبى كثر، و<em>بزاف</em> كثر: إلا ضاعفتي التوتر، الطاقة كتضرب فـ 4 (بسبب المربع).</p>
<p>ملي كيتفرغ عبر résistance، هاد الطاقة ما كتمشيش: كتسخن la résistance (effet Joule)، بحال الفرانات ديال البشكليط اللي كيسخنو ملي كتنقص السرعة.</p>`;
})();
