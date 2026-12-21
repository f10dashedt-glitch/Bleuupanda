/* Suites numériques: Moroccan Darija (ary) explanations, concepts c8 to c13 (see darija-a.js). */
(function () {
  'use strict';
  const C = window.SUITES.concepts, R = String.raw;

  C.c8.sci.ary = R`<p><strong>النهايات المعروفة</strong> (ملي $n\to+\infty$):</p>
<ul><li>القوى: لـ $\alpha>0$، $n^\alpha\to+\infty$ و $\dfrac{1}{n^\alpha}\to 0$؛ خصوصا $\sqrt{n}\to+\infty$.</li>
<li>Suites géométriques: $q^n\to 0$ إلا $|q|\lt 1$؛ $q^n\to+\infty$ إلا $q>1$؛ $q^n=1$ إلا $q=1$؛ ما كايناش نهاية إلا $q\le -1$.</li>
<li>Croissances comparées: لـ $a>1$ و $p>0$، $\dfrac{n^p}{a^n}\to 0$؛ $\dfrac{n^p}{e^n}\to 0$؛ $\dfrac{\ln n}{n^p}\to 0$.</li></ul>
<aside class="su-focus" data-kind="obs"><p>الترتيب ديال "الأبطال": l’exponentielle كتغلب القوة، والقوة كتغلب اللوغاريتم.</p></aside>
<p><strong>العمليات</strong>، إلا $u_n\to\ell$ و $v_n\to m$ (حقيقيين): $u_n+v_n\to\ell+m$؛ $u_nv_n\to\ell m$؛ $\dfrac{u_n}{v_n}\to\dfrac{\ell}{m}$ إلا $m\ne 0$؛ $f(u_n)\to f(\ell)$ إلا $f$ continue فـ $\ell$.</p>
<p><strong>مع اللانهايات</strong>: $+\infty+(+\infty)=+\infty$؛ $+\infty\times a=+\infty$ و $\dfrac{+\infty}{a}=+\infty$ إلا $a>0$؛ $\dfrac{a}{\pm\infty}\to 0$. و: (suite bornée) $\times$ (suite كتؤول لـ $0$) $\to 0$؛ $\dfrac{\text{suite bornée}}{\text{suite}\to+\infty}\to 0$.</p>
<aside class="su-focus" data-kind="mistake"><p><strong>Formes indéterminées</strong>: $+\infty-\infty$، $0\times\infty$، $\dfrac{0}{0}$، $\dfrac{\infty}{\infty}$. هادي ماشي نتيجة: هي إشارة بلي خاصك تحول التعبير.</p></aside>
<div class="su-board"><div class="su-board-step" data-role="step"><p>نعملو le terme dominant فالعامل</p></div>
<div class="su-board-step" data-role="step"><p>نوحدو المقامات، ولا نضربو فالمرافق (الجذور)</p></div>
<div class="su-board-step" data-role="step"><p>Croissances comparées، ولا التأطير</p></div></div>`;
  C.c8.child.ary = R`<p>النهاية هي السؤال: "ملي $n$ كيولي كبير بزاف، شكون اللي كيربح؟"</p>
<p>فـ $3n^2-5n+1$، تخيل ثلاثة د الدراري كيجرو حبل. لـ $n=1000$، الأول كيجر بـ $3\,000\,000$، الثاني بـ $5\,000$، واللخر بـ $1$. غير الأقوى اللي كيحسب: هو <strong>le terme dominant</strong>. ومن هنا الرد الفعل: كنعملوه فالعامل.</p>
<p>شكل بحال $\infty-\infty$ هو جوج فرق قويين بزاف كيجرو فاتجاهات متعاكسة: ما تقدرش تعرف شكون غادي يربح بلا ما تشوف مزيان. على داكشي كنقولو "indéterminée".</p>
<p>وبين الأبطال: l’exponentielle ($2^n$) كتجري أزرب من أي قوة ($n^{10}$)، والقوة كتجري أزرب من اللوغاريتم.</p>`;

  C.c9.sci.ary = R`<p><strong>مبرهنات المقارنة.</strong> إلا، ابتداء من شي rang، $u_n\le v_n$:</p>
<ul><li>$u_n\to+\infty\ \Rightarrow\ v_n\to+\infty$ (الصغيرة كتدفع الكبيرة للفوق)؛</li>
<li>$v_n\to-\infty\ \Rightarrow\ u_n\to-\infty$ (الكبيرة كتجر الصغيرة للتحت).</li></ul>
<aside class="su-focus" data-kind="mistake"><p>الاتجاه مهم: إلا $v_n\to+\infty$، ما تقدر تقول والو على $u_n$.</p></aside>
<div class="su-key"><p><strong>Théorème des gendarmes.</strong> إلا، ابتداء من شي rang، $u_n\le v_n\le w_n$، مع $u_n\to\ell$ و $w_n\to\ell$ (<em>نفس</em> النهاية)، إذن $v_n\to\ell$.</p></div>
<p>حالة كتجي بزاف: إلا $|v_n-\ell|\le a_n$ مع $a_n\to 0$، إذن $v_n\to\ell$.</p>
<p><strong>مثال.</strong> $-\dfrac{1}{n}\le\dfrac{\sin n}{n}\le\dfrac{1}{n}$، إذن $\dfrac{\sin n}{n}\to 0$.</p>
<aside class="su-focus" data-kind="exam"><p>قدام تعبير صعيب، تقلب على جوج تعابير ساهلين كيأطروه، بزاف ديال المرات أنجع من أنك تحولو.</p></aside>
<p><strong>نمرو للنهاية فمتفاوتة.</strong> إلا $u_n\le v_n$ ابتداء من شي rang وجوج الـ suites convergentes، إذن $\lim u_n\le\lim v_n$.</p>
<aside class="su-focus" data-kind="cond"><p>متفاوتة <em>قطعية</em> كتولي <em>واسعة</em> فالنهاية: $\frac{1}{n}>0$ ولكن $\lim\frac{1}{n}=0$.</p></aside>`;
  C.c9.child.ary = R`<p>تخيل متهم ماشي بين جوج بوليسية، واحد من كل جهة. يقدر يتزكزك كيف بغا بيناتهم، ولكن ما يقدرش يخرج.</p>
<p>إلا جوج البوليسية وصلو لنفس الكوميسارية، المتهم حتى هو كيوصل ليها: ما عندو حتى اختيار. هادي هي théorème des gendarmes.</p>
<p>رد البال: إلا جوج البوليسية مشاو لجوج كوميساريات مختلفين، ما كنعرفوش فين غادي المتهم.</p>
<p>والمقارنة هي l’ascenseur: إلا الأرض كتطلع بلا حد، كلشي اللي فوقها كيطلع معاها. ولكن إلا السقف هو اللي كيطلع، هادشي ما كيفرض والو على اللي تحتو.</p>`;

  C.c10.sci.ary = R`<div class="su-key"><p><strong>Théorème de la convergence monotone.</strong></p><ul><li>أي suite <strong>croissante et majorée</strong> هي convergente.</li><li>أي suite <strong>décroissante et minorée</strong> هي convergente.</li></ul></div>
<aside class="su-focus" data-kind="obs"><p>هاد الـ théorème كيبرهن بلي النهاية <em>كاينة</em>، بلا ما يعطيك القيمة ديالها. باش تلقاها خاصك حجة أخرى (شكل صريح، المعادلة $\ell=f(\ell)$، تأطير…).</p></aside>
<p><strong>فين كاينة النهاية؟</strong> إلا $(u_n)$ croissante و convergente نحو $\ell$، إذن $u_n\le\ell$ لكل $n$؛ وإلا $u_n\le M$ لكل $n$، إذن $\ell\le M$.</p>
<aside class="su-focus" data-kind="mistake"><p>Le majorant اللي لقيتي ماشي بالضرورة هو النهاية: $1-\frac{1}{n}\le 5$، ولكن النهاية هي $1$.</p></aside>
<p><strong>إلا الحد ناقص.</strong> Suite croissante ماشي majorée كتؤول لـ $+\infty$؛ suite décroissante ماشي minorée كتؤول لـ $-\infty$. إذن suite monotone ديما عندها نهاية، منتهية ولا لا.</p>
<div class="su-board"><div class="su-board-step" data-role="step"><p>نبرهنو la monotonie</p></div>
<div class="su-board-step" data-role="step"><p>نبرهنو الحد من الجهة الصحيحة (majorant إلا croissante، minorant إلا décroissante)</p></div>
<div class="su-board-step" data-role="result"><p>نستنتجو la convergence</p></div>
<div class="su-board-step" data-role="concl"><p>غير من بعد، نقلبو على القيمة ديال $\ell$</p></div></div>`;
  C.c10.child.ary = R`<p>تخيل واحد طالع فدروج، دروجة بدروجة، عمرو ما كيهبط. الفوق من راسو كاين سقف ما يقدرش يقطعو.</p>
<p>ما يقدرش يبقى طالع ديما بدروجات كبار: السقف كيمنعو. إذن الخطوات ديالو كيوليو صغار وصغار، وكيقرب من شي علو. هادا هو "croissante et majorée، إذن convergente".</p>
<p>رد البال: العلو اللي كيوصل ليه ماشي بالضرورة هو السقف. يقدر يحبس بعيد تحتو. الـ théorème كيقول غير بلي كيقرب من <em>شي</em> علو.</p>
<p>بلا سقف، اللي طالع ديما كيوصل لأي علو بغيتي.</p>`;

  C.c11.sci.ary = R`<div class="su-def"><p>جوج suites $(u_n)$ و $(v_n)$ <strong>adjacentes</strong> إلا تحققو <strong>الربعة</strong> ديال الشروط:</p><ol><li>$(u_n)$ croissante؛</li><li>$(v_n)$ décroissante؛</li><li>$u_n\le v_n$ لكل $n$؛</li><li>$v_n-u_n\to 0$.</li></ol></div>
<div class="su-key"><p><strong>Théorème.</strong> جوج suites adjacentes كيتقاربو لنفس النهاية $\ell$، ولكل $n$: $$u_n\le\ell\le v_n .$$</p></div>
<p>إذن كل rang كيعطي تأطير لـ $\ell$، السعة ديالو $v_n-u_n$.</p>
<aside class="su-focus" data-kind="mistake"><p>خاصك تتأكد من الربعة ديال الشروط، ماشي غير $v_n-u_n\to 0$: $u_n=n$ و $v_n=n+\frac{1}{n}$ الفرق بيناتهم كيؤول لـ $0$، ومع ذلك حتى وحدة ما converge.</p></aside>
<p><strong>مثال.</strong> $u_n=\displaystyle\sum_{k=1}^{n}\frac{1}{k^2}$ و $v_n=u_n+\dfrac{1}{n}$.</p>
<div class="su-board"><div class="su-board-step" data-role="step"><p>$u_{n+1}-u_n=\frac{1}{(n+1)^2}>0$</p></div>
<div class="su-board-step" data-role="step"><p>$v_{n+1}-v_n=\frac{1}{(n+1)^2}+\frac{1}{n+1}-\frac{1}{n}=-\frac{1}{n(n+1)^2}\lt 0$</p></div>
<div class="su-board-step" data-role="step"><p>$v_n-u_n=\frac{1}{n}>0$ و $\frac{1}{n}\to 0$</p></div>
<div class="su-board-step" data-role="concl"><p>إذن هوما adjacentes</p></div></div>`;
  C.c11.child.ary = R`<p>جوج صحاب فكولوار طويل. الأول ديما كيتقدم لليمين، الثاني ديما كيرجع لليسار، وعمرهم ما كيتقاطعو: الأول كيبقى على اليسار ديال الثاني.</p>
<p>إلا المسافة بيناتهم كتولي صغيرة قد ما بغيتي، بالضرورة كيتلاقاو فنفس البلاصة. هاد نقطة اللقاء هي النهاية المشتركة.</p>
<p>وفكل لحظة، نقطة اللقاء كاينة <em>بيناتهم</em>: على داكشي الـ suites adjacentes كيصلحو باش نأطرو عدد بدقة كتزيد.</p>`;

  C.c12.sci.ary = R`<p>طريقة فربعة د المراحل لـ suite $u_{n+1}=f(u_n)$:</p>
<div class="su-board"><div class="su-board-step" data-role="step"><p><strong>A. Intervalle stable.</strong> إلا $u_0\in I$ و $f(I)\subset I$، إذن بالترجع $u_n\in I$ لكل $n$. كنربحو فمرة وحدة الحدود والضمان بلي $f(u_n)$ معرفة.</p></div>
<div class="su-board-step" data-role="step"><p><strong>B. Monotonie.</strong> إما إشارة $u_{n+1}-u_n=f(u_n)-u_n$، يعني إشارة $f(x)-x$ على $I$؛ ولا، إلا $f$ croissante على $I$: $u_n\le u_{n+1}\Rightarrow f(u_n)\le f(u_{n+1})$، يعني $u_{n+1}\le u_{n+2}$. الـ suite كتحافظ على الاتجاه ديال أول مقارنة ($u_0\le u_1$: croissante؛ $u_0\ge u_1$: décroissante).</p></div>
<div class="su-board-step" data-role="result"><p><strong>C. Convergence.</strong> Monotone و bornée $\Rightarrow$ converge نحو عدد حقيقي $\ell$.</p></div>
<div class="su-board-step" data-role="concl"><p><strong>D. قيمة النهاية.</strong> إلا $f$ continue فـ $\ell$: $u_{n+1}\to\ell$ و $f(u_n)\to f(\ell)$، إذن $\ell=f(\ell)$.</p></div></div>
<aside class="su-focus" data-kind="mistake"><p>المعادلة $\ell=f(\ell)$ كتعطي النهايات <em>الممكنة</em> (points fixes، تقاطعات $y=f(x)$ و $y=x$)، ولكن ما كتبرهنش la convergence. إلا كانو بزاف ديال points fixes، l’intervalle فين عايشين الـ termes هو اللي كيختار: إلا $0\le u_n\le 1$، إذن $0\le\ell\le 1$.</p></aside>
<p><strong>نهاية دالة مركبة.</strong> إلا $u_n\to\ell$ و $f$ continue فـ $\ell$، إذن $f(u_n)\to f(\ell)$. مثال: $u_n\to 2\Rightarrow u_n^2+3u_n\to 10$؛ $\sqrt{u_n}\to\sqrt{\ell}$ إلا $\ell>0$.</p>
<aside class="su-focus" data-kind="cond"><p>ديما تأكد من مجموعة التعريف ومن la continuité.</p></aside>`;
  C.c12.child.ary = R`<p>تخيل ماكينة: كتدخل فيها عدد، كتخرج عدد آخر. كتعاود تدخل هاد العدد الجديد، مرة ومرة. هادا هو $u_{n+1}=f(u_n)$.</p>
<p>الأول، كنقلبو على <strong>صندوق</strong> عمرنا ما نخرجو منو: إلا بديتي فالصندوق، الماكينة كتخليك فيه. هادا هو l’intervalle stable.</p>
<p>من بعد كنشوفو واش الأعداد كيطلعو ولا كيهبطو. إلا كيمشيو ديما فنفس الاتجاه بلا ما يقدرو يخرجو من الصندوق، فالأخير كيحطو فشي بلاصة.</p>
<p>هاد "شي بلاصة" بالضرورة بلاصة فين الماكينة ما كتبدل والو: كتدخل $\ell$، كترجع $\ell$. ولكن رد البال: تلقى هاد البلايص ما كيبرهنش بلي كنوصلو ليها. خاصك قبل تبين بلي كنحطو.</p>`;

  C.c13.sci.ary = R`<p><strong>قبل ما تحسب، عرف الشكل.</strong></p>
<ul><li>$u_{n+1}-u_n$ ثابت ← جرب suite <strong>arithmétique</strong>.</li>
<li>$\dfrac{u_{n+1}}{u_n}$ ثابت (termes ماشي صفر) ← جرب suite <strong>géométrique</strong>.</li>
<li>$u_{n+1}=au_n+b$ ← <strong>point fixe + suite auxiliaire</strong>.</li>
<li>$u_{n+1}=f(u_n)$ ← <strong>intervalle stable، monotonie، points fixes</strong>.</li>
<li>$u_n=f(n)$ ← ندرسو التعبير، ولا الدالة المرتبطة.</li>
<li>Terme كيتذبذب ($\sin n$، $(-1)^n$) مضروب فشي حاجة كتؤول لـ $0$ ← <strong>تأطير، gendarmes</strong>.</li>
<li>جوج suites monotones والفرق بيناتهم كيؤول لـ $0$ ← <strong>suites adjacentes</strong>.</li>
<li>قوى، جذور ← <strong>croissances comparées، المرافق</strong>.</li></ul>
<aside class="su-focus" data-kind="mistake"><p><strong>الأخطاء العشرة اللي كتعاود بزاف.</strong> (1) تستنتج la monotonie من شي termes. (2) "Bornée إذن convergente". (3) تكتب $\ell=f(\ell)$ قبل ما تبرهن la convergence. (4) تنسى الـ terme البدئي. (5) تقسم على $u_n$ بلا ما تتأكد $u_n\ne 0$. (6) تضرب متفاوتة فتعبير ما عارفش الإشارة ديالو. (7) تخلط بين $u_n$ و $u_{n+1}$. (8) تنسى بلي كاينين $n-p+1$ termes من $u_p$ لـ $u_n$. (9) تحسب le point fixe برهان على la convergence. (10) تخلط raison سالبة مع la monotonie.</p></aside>
<div class="su-board"><div class="su-board-step" data-role="step"><p>Intervalle stable ← حدود</p></div>
<div class="su-board-step" data-role="step"><p>Monotonie ← convergence</p></div>
<div class="su-board-step" data-role="concl"><p>معادلة النهاية $\ell=f(\ell)$، والاختيار بـ l’intervalle</p></div></div>
<aside class="su-focus" data-kind="exam"><p>تحرير نموذجي: «الـ suite croissante و majorée، إذن converge نحو $\ell$. وحيت $f$ continue فـ $\ell$، عندنا $\ell=f(\ell)$. وحيت $\ell\in[a,b]$، الحل الوحيد هو…»</p></aside>`;
  C.c13.child.ary = R`<p>الميكانيسيان ما كيفككش الطوموبيل كاملة على الله: الأول كيسمع الصوت، والصوت كيقول ليه أي أداة ياخد.</p>
<p>فالرياضيات نفس الشي. قبل ما تبدا الحساب، شوف <strong>الشكل</strong> ديال الـ suite. "$u_{n+1}=au_n+b$"؟ ساروت le point fixe. $\sin n$ كيتحرك؟ Les gendarmes. جوج suites كيتقربو؟ Adjacentes.</p>
<p>وخلي فبالك لائحة الفخاخ: ديما هوما نفسهم اللي كيرجعو فالأوراق. تعرفهم، يعني تفادى نص الأخطاء.</p>`;
})();
