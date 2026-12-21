/* Continuité: Moroccan Darija (ary) explanations, concepts k8 to k13 (see darija-a.js). */
(function () {
  'use strict';
  const C = window.SUITES.concepts, R = String.raw;

  C.k8.sci.ary = R`<div class="su-key"><p><strong>Prop. 8.</strong> صورة segment بدالة continue هي segment: إلا $f$ continue على $[a,b]$، إذن $f([a,b])=[m,M]$ فين $m=\min\limits_{[a,b]}f$ و $M=\max\limits_{[a,b]}f$. الأصغر والأكبر <strong>كيتوصلو</strong>.</p></div>
<p><strong>Prop. 9.</strong> صورة intervalle بدالة continue هي intervalle.</p>
<aside class="su-focus" data-kind="mistake"><p>عموما $[m,M]\neq[f(a),f(b)]$: $x^2+2$ على $[-1;3]$ كتعطي $[2;11]$، و $f(-1)=3$.</p></aside>
<aside class="su-focus" data-kind="obs"><p>$I$ و $f(I)$ ماشي بالضرورة من نفس النوع: $x\mapsto x^2$ كتصيفط $]-1;2]$ لـ $[0;4]$.</p></aside>
<aside class="su-focus" data-kind="cond"><p>La continuité <strong>كافية، ماشي لازمة</strong>: $f(x)=2x$ على $[-1;1]$ و $f(x)=x-1$ على $]1;2]$ discontinue فـ $1$، ومع ذلك $f([-1;2])=[-2;2]$ هي intervalle.</p></aside>
<div class="su-board"><div class="su-board-step" data-role="step"><p>ندرسو التغيرات ديال $f$ على $I$</p></div>
<div class="su-board-step" data-role="step"><p>نحددو les extremums</p></div>
<div class="su-board-step" data-role="concl"><p>نقراو الصورة</p></div></div>`;
  C.k8.child.ary = R`<p>تخيل واحد كيتمشى فالجبل على ثنية متصلة بين جوج علامات (الـ segment $[a,b]$). العلو ديالو كيدوز من <strong>كاع</strong> العلوات بين الأهبط والأعلى فالطريق، بلا ما ينقز حتى وحدة: مجموعة العلوات ديالو هي segment.</p>
<p>ولكن رد البال: أعلى نقطة ماشي بالضرورة فالبداية ولا فالوصول. يقدر يكون شي قمة فالوسط، ولا شي وادي. على داكشي ما كنقراوش الصورة غير بـ $f(a)$ و $f(b)$.</p>`;

  C.k9.sci.ary = R`<p>$f$ continue و<strong>strictement croissante</strong> على $I$. إذن:</p>
<ul><li>$f([a,b])=[f(a),f(b)]$؛ $f([a,b[)=\left[f(a),\lim\limits_{b^-}f\right[$؛ $f(]a,b])=\left]\lim\limits_{a^+}f,f(b)\right]$؛</li>
<li>$f(]a,b[)=\left]\lim\limits_{a^+}f,\lim\limits_{b^-}f\right[$؛ $f(]-\infty,a])=\left]\lim\limits_{-\infty}f,f(a)\right]$؛ $f(\mathbb{R})=\left]\lim\limits_{-\infty}f,\lim\limits_{+\infty}f\right[$.</li></ul>
<p>إلا $f$ <strong>strictement décroissante</strong>، كنبدلو الأطراف: $f([a,b])=[f(b),f(a)]$، $f(]a,b[)=\left]\lim\limits_{b^-}f,\lim\limits_{a^+}f\right[$، إلخ.</p>
<div class="su-key"><p><strong>القاعدة:</strong> طرف مغلق ديال $I$ كيعطي طرف مغلق ديال $f(I)$ (قيمة كتوصل)؛ طرف مفتوح كيعطي نهاية، مستثناة.</p></div>
<p><strong>مثال من الدرس.</strong> $f(x)=x^2-2x+3=(x-1)^2+2$ تناقصية على $]-\infty;1]$ وتزايدية على $[1;+\infty[$: $f(]-\infty;0])=[3;+\infty[$، $f([1;2])=[2;3]$، $f(]-5;-1[)=]6;38[$، $f([\sqrt2;+\infty[)=[5-2\sqrt2;+\infty[$.</p>
<aside class="su-focus" data-kind="cond"><p>إلا $f$ ماشي monotone على $I$، كنقطعو $I$ فـ l’extremum.</p></aside>`;
  C.k9.child.ary = R`<p>دالة strictement croissante هي ascenseur غير طالع: الطابق اللي كتوصل ليه كيوافق أعلى بلاصة ديال الانطلاق، والطابق الأهبط كيوافق أهبط بلاصة. دالة décroissante هي زلاقة: كلشي مقلوب.</p>
<p>إلا باب ديال l’intervalle مسدود (تقدر توقف على الطرف)، الطابق اللي كيوافقو كتوصل ليه. إلا كان مفتوح، كتقرب ليه بلا ما توصل.</p>`;

  C.k10.sci.ary = R`<div class="su-key"><p><strong>Théorème des valeurs intermédiaires (Prop. 10).</strong> إلا $f$ continue على $[a,b]$، إذن لكل عدد حقيقي $k$ محصور بين $f(a)$ و $f(b)$، كاين <strong>على الأقل</strong> $c\in[a,b]$ بحيث $f(c)=k$.</p></div>
<p><strong>نتيجة.</strong> إلا $f$ continue على $[a,b]$ و $f(a)\cdot f(b)\lt0$، المعادلة $f(x)=0$ عندها على الأقل حل فـ $]a,b[$. وإلا زادة $f$ <strong>strictement monotone</strong> على $[a,b]$، هاد الحل <strong>وحيد</strong>.</p>
<p><strong>نتيجة.</strong> دالة continue ما كتنعدمش على intervalle $I$ كتحافظ على إشارة ثابتة على $I$.</p>
<aside class="su-focus" data-kind="mistake"><p>شنو ما كيقولش الـ théorème: العكس غالط ($x^2$ كتنعدم على $[-1;1]$ و $f(-1)f(1)>0$)؛ بلا continuité كلشي يقدر يفشل ($\frac1x$ على $[-1;1]$ كتبدل الإشارة بلا ما تنعدم)؛ والوجود ما كيعطيش الوحدانية.</p></aside>
<p><strong>La dichotomie.</strong> إلا $f(a)f(b)\lt0$:</p>
<div class="su-board"><div class="su-board-step" data-role="step"><p>نحسبو $m=\frac{a+b}{2}$</p></div>
<div class="su-board-step" data-role="step"><p>إلا $f(a)f(m)\lt0$، الحل فـ $]a,m[$؛ إلا $f(m)=0$، هو $m$؛ وإلا لا، فـ $]m,b[$</p></div>
<div class="su-board-step" data-role="result"><p>من بعد $n$ مراحل، عندنا تأطير السعة ديالو $\frac{b-a}{2^n}$</p></div></div>`;
  C.k10.child.ary = R`<p>كتبدا من القبو (تحت الصفر) وكتوصل للطابق اللول (فوق الصفر) <strong>بالدروج</strong>، بلا ما تنقز. بالضرورة غادي تدوز من البلاصة ديال الرضشوصي: هادا هو théorème des valeurs intermédiaires.</p>
<p>إلا خديتي ascenseur سحري كيتيليبورطيك (دالة ماشي continue)، تقدر تتفادى هاد البلاصة. وإلا الدروج ديما طالع بلا ما يهبط (دالة strictement monotone)، كتدوز من تما مرة وحدة بركة.</p>
<p>La dichotomie هي لعبة "كبر / صغر": فكل سؤال، كنقسمو منطقة التقلاب على جوج.</p>`;

  C.k11.sci.ary = R`<div class="su-key"><p><strong>Prop. 11.</strong> إلا $f$ <strong>continue و strictement monotone</strong> على intervalle $I$، إذن $f$ bijection من $I$ نحو l’intervalle $J=f(I)$. الدالة العكسية ديالها $f^{-1}:J\to I$ معرفة بـ</p><p>$$f^{-1}(y)=x\iff\big(y=f(x)\ \text{et}\ x\in I\big).$$</p></div>
<p>عندنا $f^{-1}(f(x))=x$ لـ $x\in I$ و $f(f^{-1}(y))=y$ لـ $y\in J$.</p>
<p><strong>Prop. 12.</strong> $f^{-1}$ continue على $J$ و strictement monotone، <strong>بنفس الاتجاه</strong> ديال $f$. فمعلم متعامد ممنظم، $\mathcal{C}_{f^{-1}}$ هو المماثل ديال $\mathcal{C}_f$ بالنسبة للمستقيم $y=x$.</p>
<div class="su-board"><div class="su-board-step" data-role="hyp"><p>$f(x)=x^2-2x+5$ على $[1;+\infty[$؛ $J=[4;+\infty[$</p></div>
<div class="su-board-step" data-role="step"><p>نحلو $y=(x-1)^2+4$ بالمجهول $x\in I$</p></div>
<div class="su-board-step" data-role="result"><p>$x=1+\sqrt{y-4}$ (حيت $x\ge1$)</p></div>
<div class="su-board-step" data-role="concl"><p>$f^{-1}(x)=1+\sqrt{x-4}$</p></div></div>
<aside class="su-focus" data-kind="mistake"><p>$f^{-1}$ ماشي هي $\frac1f$.</p></aside>`;
  C.k11.child.ary = R`<p>فكر فالفيسطيار ديال مسرح: كل كبوط كياخد تيكي، وكل تيكي كيوافق كبوط واحد. الدالة $f$ كتمشي من الكبوط للتيكي؛ والعكسية $f^{-1}$ كدير الطريق المعاكس، من التيكي للكبوط.</p>
<p>باش تخدم، جوج كبابط عمرهم ما يكون عندهم نفس التيكي: la stricte monotonie هي اللي كتضمن هادشي. وفالرسم، الرجوع للور هو تشوف المنحنى فمراية محطوطة على القطر $y=x$.</p>`;

  C.k12.sci.ary = R`<div class="su-def"><p><strong>Définition 6.</strong> $\tan$ continue و strictement croissante على $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$، والصورة ديالها $\mathbb{R}$. العكسية ديالها هي $\arctan:\mathbb{R}\to\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$:</p><p>$$\arctan x=y\iff\left(\tan y=x\ \text{et}\ y\in\left]-\tfrac{\pi}{2};\tfrac{\pi}{2}\right[\right).$$</p></div>
<aside class="su-focus" data-kind="mistake"><p>$\tan(\arctan x)=x$ لكل $x\in\mathbb{R}$، ولكن $\arctan(\tan x)=x$ <strong>غير</strong> لـ $x\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$.</p></aside>
<p>$\arctan$ continue، strictement croissante و فردية؛ $\lim\limits_{+\infty}\arctan=\frac{\pi}{2}$، $\lim\limits_{-\infty}\arctan=-\frac{\pi}{2}$، $\lim\limits_{x\to0}\frac{\arctan x}{x}=1$.</p>
<p><strong>قيم:</strong> $\arctan0=0$، $\arctan\frac{\sqrt3}{3}=\frac{\pi}{6}$، $\arctan1=\frac{\pi}{4}$، $\arctan\sqrt3=\frac{\pi}{3}$.</p>
<p><strong>نتيجة مبرهنة.</strong> لـ $x>0$: $\arctan x+\arctan\frac1x=\frac{\pi}{2}$.</p>
<div class="su-board"><div class="su-board-step" data-role="hyp"><p>$a=\arctan x\in\left]0;\frac{\pi}{2}\right[$</p></div>
<div class="su-board-step" data-role="step"><p>إذن $\frac{\pi}{2}-a\in\left]0;\frac{\pi}{2}\right[$</p></div>
<div class="su-board-step" data-role="concl"><p>و $\tan\left(\frac{\pi}{2}-a\right)=\frac{1}{\tan a}=\frac1x$</p></div></div>`;
  C.k12.child.ary = R`<p>La tangente كتحول زاوية لميل. $\arctan$ كدير العكس: كتعطيها ميل، كترجع ليك الزاوية. ولكن باش يكون جواب واحد، كنخليو غير الزوايا بين $-90°$ و $+90°$ (مستثناة): بحال إلا الماكينة عندها غير هاد الشرجم الصغير ديال الأجوبة.</p>
<p>ميل كبير بزاف؟ الزاوية كتقرب من $90°$ بلا ما توصل ليها. ميل صفر؟ زاوية صفر.</p>`;

  C.k13.sci.ary = R`<div class="su-def"><p><strong>Définition 7.</strong> لـ $n\in\mathbb{N}^*$، $x\mapsto x^n$ continue و strictement croissante على $\mathbb{R}^+$، والصورة ديالها $\mathbb{R}^+$. العكسية ديالها هي <strong>la racine $n$-ième</strong>: لـ $x,y\ge0$، $\sqrt[n]{x}=y\iff y^n=x$.</p></div>
<p><strong>Prop. 14.</strong> $\sqrt[n]{\ }$ continue و strictement croissante على $\mathbb{R}^+$؛ $\sqrt[n]{a}=\sqrt[n]{b}\iff a=b$؛ $\sqrt[n]{a}\lt\sqrt[n]{b}\iff a\lt b$؛ $\lim\limits_{+\infty}\sqrt[n]{x}=+\infty$.</p>
<p><strong>المعادلة $x^n=a$:</strong> إلا $a>0$: $\pm\sqrt[n]{a}$ ($n$ زوجي) ولا $\sqrt[n]{a}$ ($n$ فردي)؛ إلا $a\lt0$: حتى حل ($n$ زوجي) ولا $-\sqrt[n]{-a}$ ($n$ فردي)؛ إلا $a=0$: $0$.</p>
<aside class="su-focus" data-kind="mistake"><p>مع أس زوجي، ما تنساش الحل السالب: $x^4=16$ عندها جوج حلول، $2$ و $-2$.</p></aside>
<p><strong>Prop. 15</strong> (لـ $a,b\ge0$، و $b>0$ فالمقام): $\sqrt[n]{a}\sqrt[n]{b}=\sqrt[n]{ab}$، $\frac{\sqrt[n]{a}}{\sqrt[n]{b}}=\sqrt[n]{\frac ab}$، $\sqrt[np]{a^p}=\sqrt[n]{a}$، $\sqrt[p]{\sqrt[n]{a}}=\sqrt[np]{a}$، $\left(\sqrt[n]{a}\right)^p=\sqrt[n]{a^p}$.</p>
<p><strong>Prop. 16.</strong> إلا $u\ge0$ continue على $I$، $\sqrt[n]{u}$ continue؛ إلا $u\to l\ge0$، $\sqrt[n]{u}\to\sqrt[n]{l}$؛ إلا $u\to+\infty$، $\sqrt[n]{u}\to+\infty$.</p>
<p><strong>Définition 8 و Prop. 17.</strong> لـ $a>0$ و $r=\frac pq$ ($p\in\mathbb{Z}$، $q\in\mathbb{N}^*$): $a^r=\sqrt[q]{a^p}$؛ خصوصا $\sqrt[n]{a}=a^{\frac1n}$. القواعد $a^ra^{r'}=a^{r+r'}$، $(a^r)^{r'}=a^{rr'}$، $(ab)^r=a^rb^r$، $a^{-r}=\frac{1}{a^r}$ كتبقى صحيحة.</p>
<aside class="su-focus" data-kind="exam"><p><strong>أداة:</strong> $\sqrt[3]{A}-\sqrt[3]{B}=\dfrac{A-B}{\sqrt[3]{A^2}+\sqrt[3]{AB}+\sqrt[3]{B^2}}$ (من $a^3-b^3=(a-b)(a^2+ab+b^2)$).</p></aside>`;
  C.k13.child.ary = R`<p>إلا قالو ليك "ضربت عدد موجب فراسو ثلاثة د المرات ولقيت $8$"، تقدر تلقى العدد ديال البداية: هو $2$. الجذر المكعب هو هاد الرجوع للور. وحيت $x^3$ غير طالعة على الموجبين، عمرو ما يكون جوج أجوبة.</p>
<p>مع قوة زوجية، رد البال: $2^4$ و $(-2)^4$ بجوج كيعطيو $16$. على داكشي الجذر الرابع كيشوف غير الأعداد الموجبة، والمعادلة $x^4=16$ عندها جوج حلول.</p>`;
})();
