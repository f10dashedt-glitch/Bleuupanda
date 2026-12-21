/* Dérivabilité: Moroccan Darija (ary) explanations, concepts d1 to d7.
   A Moroccan teacher's voice, French mathematical terms kept; same content and results as the
   French page of each concept. Uses the teaching components labelled by suites/app.js. */
(function () {
  'use strict';
  const C = window.SUITES.concepts, R = String.raw;

  C.d1.sci.ary = R`<div class="su-def"><p>$f$ معرفة على intervalle مفتوح $I$ و $x_0\in I$. كنقولو بلي $f$ dérivable فـ $x_0$ إلا كان كاين عدد حقيقي $t$ بحيث</p><p>$$\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}=t .$$</p></div>
<p>هاد العدد هو <strong>le nombre dérivé</strong> ديال $f$ فـ $x_0$، كنكتبوه $f'(x_0)$ (فالفيزياء: $\frac{df}{dx}(x_0)$، ولا $\dot f(x_0)$ ملي المتغير هو الزمن). الخارج $\frac{f(x)-f(x_0)}{x-x_0}$ سميتو <strong>le taux d’accroissement</strong> ديال $f$ بين $x_0$ و $x$.</p>
<p><strong>الكتابة الثانية.</strong> ملي نضعو $x=x_0+h$: $f$ dérivable فـ $x_0$ إلا وفقط إلا $h\mapsto\frac{f(x_0+h)-f(x_0)}{h}$ عندها نهاية منتهية فـ $0$، وإذن $f'(x_0)=\lim\limits_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}$.</p>
<p><strong>تمييز (Proposition 1).</strong> $f$ dérivable فـ $x_0$ إلا وفقط إلا كاين $l\in\mathbb{R}$ ودالة $\varphi$ بحيث، لكل $x\in I$، $f(x)=f(x_0)+l(x-x_0)+(x-x_0)\varphi(x)$ مع $\lim\limits_{x\to x_0}\varphi(x)=0$. وإذن $f'(x_0)=l$.</p>
<div class="su-board"><div class="su-board-step" data-role="step"><p>نكتبو le taux</p></div>
<div class="su-board-step" data-role="step"><p>نبسطو بـ $x-x_0$ (تعميل، المرافق)</p></div>
<div class="su-board-step" data-role="concl"><p>نمرو للنهاية</p></div></div>
<aside class="su-focus" data-kind="obs"><p>La dérivabilité مفهوم <strong>محلي</strong>: غير القيم ديال $f$ القريبة من $x_0$ اللي كتحسب.</p></aside>`;
  C.d1.child.ary = R`<p>نتا سايق طوموبيل. السرعة <em>المتوسطة</em> ديالك بين جوج لحظات هي المسافة اللي قطعتي مقسومة على الوقت اللي دازت: هادا هو le taux d’accroissement.</p>
<p>Le compteur، هو، كيبين السرعة <em>فهاد اللحظة بالضبط</em>. باش تلقاها، كناخدو مدات ديال الوقت قصار وقصار: السرعة المتوسطة كتقرب من عدد. هاد العدد هو le nombre dérivé.</p>
<p>الحساب المباشر ديما كيعطي $\frac00$ فالنقطة بالضبط؛ على داكشي كنبسطو الأول، ومن بعد كنشوفو فين <em>غادي</em> الخارج. وغير الجوار اللي كيحسب: شنو كدير الدالة بعيد على $x_0$ ما عندو حتى تأثير.</p>`;

  C.d2.sci.ary = R`<div class="su-def"><p><strong>Définition 2.</strong> إلا $f$ dérivable فـ $x_0$، المستقيم $(T)$ اللي معادلتو</p><p>$$y=f'(x_0)(x-x_0)+f(x_0)$$</p><p>هو <strong>المماس</strong> لـ $\mathcal{C}_f$ فالنقطة اللي الأفصول ديالها $x_0$. الميل ديالو $f'(x_0)$ وكيدوز من $\big(x_0,f(x_0)\big)$.</p></div>
<p><strong>L’approximation affine.</strong> الدالة $x\mapsto f'(x_0)(x-x_0)+f(x_0)$ هي التقريب التآلفي ديال $f$ بجوار $x_0$: كنكتبو $f(x)\approx f'(x_0)(x-x_0)+f(x_0)$، ولا $f(x_0+h)\approx f(x_0)+hf'(x_0)$ لـ $h$ قريب من $0$.</p>
<aside class="su-focus" data-kind="obs"><p>الخطأ هو $(x-x_0)\varphi(x)$ مع $\varphi(x)\to0$ (proposition 1): مهمل بالمقارنة مع $x-x_0$.</p></aside>
<div class="su-board"><div class="su-board-step" data-role="step"><p><strong>مماس فنقطة:</strong> نحسبو $f(x_0)$ و $f'(x_0)$.</p></div>
<div class="su-board-step" data-role="step"><p><strong>مماس أفقي:</strong> نحلو $f'(x)=0$.</p></div>
<div class="su-board-step" data-role="step"><p><strong>مماس الميل ديالو $m$:</strong> نحلو $f'(x)=m$.</p></div>
<div class="su-board-step" data-role="step"><p><strong>مماس كيدوز من نقطة $A$ برا المنحنى:</strong> نكتبو المماس فنقطة $a$ مجهولة ونفرضو بلي كيدوز من $A$.</p></div></div>`;
  C.d2.child.ary = R`<p>دير zoom قوي بزاف على منحنى مملس: حول النقطة، فالأخير كيولي كيشبه لمستقيم. هاد المستقيم هو المماس.</p>
<p>على داكشي نقدرو "نبدلو" الدالة بمستقيم قريب من النقطة: تحسب $\sqrt{4{,}02}$ باليد صعيب، ولكن تتبع المماس ديال $\sqrt x$ فـ $4$ كيعطي $2+\frac{0{,}02}{4}=2{,}005$، والخطأ صغير بزاف.</p>
<p>الوصفة ديال المعادلة فيها جوج حوايج: نقطة التماس $\big(x_0,f(x_0)\big)$ والميل $f'(x_0)$.</p>`;

  C.d3.sci.ary = R`<div class="su-def"><p><strong>Définition 3.</strong> $f$ معرفة على $[x_0,x_0+r[$ ($r>0$). $f$ <strong>dérivable à droite</strong> فـ $x_0$ إلا كان كاين عدد حقيقي $l_1$ بحيث $\lim\limits_{x\to x_0^+}\frac{f(x)-f(x_0)}{x-x_0}=l_1$؛ كنكتبو $f'_d(x_0)=l_1$. ونفس الشي، على $]x_0-r,x_0]$، $f$ <strong>dérivable à gauche</strong> إلا $\lim\limits_{x\to x_0^-}\frac{f(x)-f(x_0)}{x-x_0}=l_2\in\mathbb{R}$؛ كنكتبو $f'_g(x_0)=l_2$.</p></div>
<div class="su-key"><p><strong>Proposition 2.</strong> لـ $x_0$ داخل l’intervalle، $f$ dérivable فـ $x_0$ إلا وفقط إلا كانت dérivable à droite و à gauche فـ $x_0$ <strong>مع</strong> $f'_d(x_0)=f'_g(x_0)$؛ وإذن $f'(x_0)=f'_d(x_0)=f'_g(x_0)$.</p></div>
<aside class="su-focus" data-kind="exam"><p>فدالة معرفة بأجزاء فنقطة الربط، ولا مع valeur absolue كتنعدم فـ $x_0$: كنحسبو كل taux بـ<strong>الصيغة الصالحة فديك الجهة</strong>، ومن بعد كنقارنو.</p></aside>
<p><strong>مثال.</strong> $|x|$ فـ $0$ عندها $1$ à droite و $-1$ à gauche؛ إذن ماشي dérivable فـ $0$.</p>
<aside class="su-focus" data-kind="mistake"><p>Taux كيؤول لـ $\pm\infty$ ماشي nombre dérivé: الدالة ماشي dérivable من ديك الجهة (هادي حالة $\sqrt x$ à droite فـ $0$).</p></aside>`;
  C.d3.child.ary = R`<p>تخيل بلي نتا ماشي على المنحنى نحو النقطة $x_0$، مرة جاي من اليسار، ومرة جاي من اليمين. فكل مرة، كتقيس الميل اللي تحت رجليك قبل ما توصل بشوية.</p>
<p>إلا جوج الميولات بحال بحال، الطريق مملس: الدالة dérivable. إلا مختلفين، كاين "كوع" (بحال الراس ديال V ديال $|x|$): ما كايناش مشتقة فهاد النقطة، واخا الطريق ما مقطوعش.</p>
<p>وإلا واحد من الميولات ولا لا نهائي، معناها المنحنى وقف عمودي: تما حتى هو، ما كاينش nombre dérivé.</p>`;

  C.d4.sci.ary = R`<div class="su-key"><p><strong>Proposition 4.</strong> إلا $f$ dérivable فـ $x_0$، إذن $f$ continue فـ $x_0$.</p></div>
<div class="su-board"><div class="su-board-step" data-role="hyp"><p>لـ $x\neq x_0$: $f(x)-f(x_0)=(x-x_0)\cdot\frac{f(x)-f(x_0)}{x-x_0}$</p></div>
<div class="su-board-step" data-role="step"><p>العامل اللول كيؤول لـ $0$، والثاني لـ $f'(x_0)$</p></div>
<div class="su-board-step" data-role="concl"><p>الجداء كيؤول لـ $0\times f'(x_0)=0$، إذن $f(x)\to f(x_0)$</p></div></div>
<aside class="su-focus" data-kind="exam"><p>بالمضاد العكسي: <strong>إلا $f$ ماشي continue فـ $x_0$، ماشي dérivable فيها</strong>. هادا بزاف ديال المرات أزرب اختبار.</p></aside>
<aside class="su-focus" data-kind="mistake"><p>العكس غالط. $x\mapsto|x|$ continue فـ $0$ ولكن ماشي dérivable ($f'_d(0)=1\neq f'_g(0)=-1$)؛ $x\mapsto\sqrt[3]{x}$ continue فـ $0$ ولكن le taux ديالها $\frac{1}{\sqrt[3]{x^2}}$ كيؤول لـ $+\infty$. إذن "$f$ ماشي dérivable فـ $x_0$" ما كتخليك تستنتج والو على la continuité.</p></aside>`;
  C.d4.child.ary = R`<p>باش يكون عندك ميل فنقطة، خاص الأول المنحنى يكون تما طرف واحد: ما كنقيسوش الميل ديال قنطرة مقطوعة. إذن dérivable كتعطي continue.</p>
<p>ولكن العكس ما كيخدمش: طريق تقدر تكون متصلة وفيها دورة حادة (الـ V ديال $|x|$)، ولا توقف عمودية (بحال $\sqrt[3]{x}$ فـ $0$). ما كاين حتى قطع، ومع ذلك ما كاينش ميل محدد.</p>
<p>الرد الفعل المفيد: قبل ما تحسب taux معقدين، تأكد من la continuité. إلا ناقصة، سالينا: ماشي dérivable.</p>`;

  C.d5.sci.ary = R`<div class="su-def"><p><strong>Définition 4.</strong> $f$ dérivable على intervalle $I$ إلا كانت dérivable فكل نقطة من $I$. الدالة $f'\colon x\mapsto f'(x)$ هي <strong>la fonction dérivée</strong> (كنكتبو حتى $f'=\frac{df}{dx}$).</p></div>
<p><strong>المشتقات الاعتيادية</strong> (مع المجال ديالها): $(a)'=0$؛ $(ax)'=a$؛ $(x^n)'=nx^{n-1}$ ($n\in\mathbb{N}^*$، على $\mathbb{R}$)؛ $\left(\frac1x\right)'=-\frac{1}{x^2}$ (على $\mathbb{R}^*$)؛ $(\sqrt x)'=\frac{1}{2\sqrt x}$ (على $\mathbb{R}_+^*$، ماشي فـ $0$)؛ $\sin'=\cos$؛ $\cos'=-\sin$؛ $\tan'=1+\tan^2=\frac{1}{\cos^2}$ (على كل $\left]-\frac{\pi}{2}+k\pi;\frac{\pi}{2}+k\pi\right[$)؛ $\big(\sin(ax+b)\big)'=a\cos(ax+b)$؛ $\big(\cos(ax+b)\big)'=-a\sin(ax+b)$.</p>
<div class="su-key"><p><strong>Proposition 3.</strong> إلا $f$ و $g$ dérivables على $I$ و $\alpha\in\mathbb{R}$:</p><p>$$(f+g)'=f'+g',\quad(\alpha f)'=\alpha f',\quad(fg)'=f'g+fg',\quad(f^n)'=nf'f^{n-1}.$$</p></div>
<p>إلا $g$ ما كتنعدمش على $I$: $\left(\frac1g\right)'=-\frac{g'}{g^2}$ و $\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$. إلا $f>0$ على $I$: $\left(\sqrt f\right)'=\frac{f'}{2\sqrt f}$.</p>
<aside class="su-focus" data-kind="cond"><p>القاعدة ديال $\sqrt f$ كتفرض $f>0$ (قطعا)؛ فين $f$ كتنعدم، خاصك ترجع لـ le taux d’accroissement.</p></aside>
<aside class="su-focus" data-kind="mistake"><p>مشتقة الجداء ماشي هي جداء المشتقات: $(fg)'=f'g+fg'$.</p></aside>`;
  C.d5.child.ary = R`<p>قواعد الاشتقاق بحال وصفة: كتعرف المشتقات ديال المكونات الأساسية (الجدول)، والقواعد كتقول ليك كيفاش تجمعهم.</p>
<p>فالجداء، كل عامل كي"تحرك" فالنوبة ديالو والآخر واقف: $f'g+fg'$. <em>عمرنا</em> ما كنضربو غير المشتقات فبعضياتهم.</p>
<p>فالخارج، نفس الفكرة مع ناقص ومربع المقام. وكل قاعدة عندها الشروط ديالها: ما كايناش قسمة على صفر، ما كاينش جذر ديال صفر.</p>`;

  C.d6.sci.ary = R`<div class="su-key"><p><strong>Proposition 5.</strong> $I$ و $J$ جوج intervalles مفتوحين، $f\colon I\to\mathbb{R}$ و $g\colon J\to\mathbb{R}$ مع $f(I)\subset J$، و $x_0\in I$. إلا $f$ dérivable فـ $x_0$ و $g$ dérivable فـ $y_0=f(x_0)$، إذن $g\circ f$ dérivable فـ $x_0$ و</p><p>$$(g\circ f)'(x_0)=g'\big(f(x_0)\big)\times f'(x_0).$$</p></div>
<p><strong>نتيجة.</strong> إلا $f$ dérivable على $I$، $g$ dérivable على $J$ و $f(I)\subset J$، إذن لكل $x\in I$: $(g\circ f)'(x)=f'(x)\times g'\big(f(x)\big)$.</p>
<aside class="su-focus" data-kind="mistake"><p>كنشتقو الدالة "اللي برا" $g$ <strong>فالنقطة $f(x)$</strong>، ماشي فـ $x$، ومن بعد كنضربو فالمشتقة "اللي داخل" $f'(x)$.</p></aside>
<p>الصيغ $\big(\sin(ax+b)\big)'=a\cos(ax+b)$، $(f^n)'=nf'f^{n-1}$ و $\left(\sqrt f\right)'=\frac{f'}{2\sqrt f}$ حالات خاصة من هادي.</p>
<p><strong>نتيجة مفيدة.</strong> إلا $f$ زوجية و dérivable، ملي نشتقو $f(-x)=f(x)$ كنلقاو $-f'(-x)=f'(x)$: $f'$ فردية (ودالة فردية dérivable المشتقة ديالها زوجية).</p>`;
  C.d6.child.ary = R`<p>فكر فالمسننات: الرويضة $f$ كتدور $3$ د المرات أزرب من $x$، والرويضة $g$ كتدور $5$ د المرات أزرب من $f$. إذن $g$ كتدور $3\times5=15$ مرة أزرب من $x$. السرعات ديال الدوران كيت<strong>ضربو</strong>.</p>
<p>الفخ: السرعة ديال الرويضة $g$ كتقاس فين كتتحرك، يعني فالنقطة $f(x)$، ماشي فالنقطة $x$.</p>
<p>إذن لـ $\sin(x^2)$: الدالة اللي برا $\sin$ كتتشتق لـ $\cos(x^2)$ (فالنقطة $x^2$)، ومن بعد كنضربو فالسرعة اللي داخل $2x$.</p>`;

  C.d7.sci.ary = R`<div class="su-key"><p><strong>Proposition 6.</strong> $f$ continue و strictement monotone على intervalle $I$، و $x_0\in I$. إلا $f$ dérivable فـ $x_0$ <strong>مع $f'(x_0)\neq0$</strong>، إذن $f^{-1}$ dérivable فـ $y_0=f(x_0)$ و</p><p>$$\left(f^{-1}\right)'(y_0)=\frac{1}{f'(x_0)} .$$</p></div>
<p><strong>نتيجة.</strong> إلا $f$ continue، strictement monotone و dérivable على $I$ و $f'$ ما كتنعدمش على $I$، إذن $f^{-1}$ dérivable على $J=f(I)$ و، لكل $x\in J$: $\left(f^{-1}\right)'(x)=\dfrac{1}{f'\big(f^{-1}(x)\big)}$.</p>
<div class="su-board"><div class="su-board-step" data-role="step"><p>نقلبو على $x_0$ بحيث $f(x_0)=y_0$</p></div>
<div class="su-board-step" data-role="step"><p>نحسبو $f'(x_0)$</p></div>
<div class="su-board-step" data-role="concl"><p>$\left(f^{-1}\right)'(y_0)=\frac{1}{f'(x_0)}$</p></div></div>
<aside class="su-focus" data-kind="mistake"><p><strong>ما تحسبش</strong> $f'(y_0)$: المشتقة كتحسب فـ $x_0$، النقطة اللي كتعطي $y_0$.</p></aside>
<aside class="su-focus" data-kind="cond"><p><strong>إلا $f'(x_0)=0$</strong>، $f^{-1}$ ماشي dérivable فـ $y_0$: وإلا، ملي نشتقو $f\big(f^{-1}(y)\big)=y$ فـ $y_0$، غادي يكون $f'(x_0)\times\left(f^{-1}\right)'(y_0)=1$، مستحيل. هندسيا، المماس الأفقي كيولي عمودي بالتماثل بالنسبة لـ $y=x$.</p></aside>`;
  C.d7.child.ary = R`<p>المنحنى ديال $f^{-1}$ هو الانعكاس ديال المنحنى ديال $f$ فالمراية $y=x$. الانعكاس كيبدل المحاور: ميل $\frac{\text{الطلوع}}{\text{التقدم}}$ كيولي $\frac{\text{التقدم}}{\text{الطلوع}}$، يعني المقلوب ديالو.</p>
<p>ولكن رد البال لـ"فين": النقطة $(x_0,y_0)$ ديال $f$ كتولي النقطة $(y_0,x_0)$ ديال $f^{-1}$. إذن الميل ديال $f^{-1}$ فـ $y_0$ هو مقلوب الميل ديال $f$ فـ $x_0$.</p>
<p>وميل صفر (مماس أفقي) كينعكس لمماس عمودي: ما كاين حتى ميل. على داكشي خاص $f'(x_0)\neq0$.</p>`;
})();
