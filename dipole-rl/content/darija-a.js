/* Dipôle RL: Moroccan Darija (ary) explanations, concepts l1 to l7.
   Written as a Moroccan teacher would explain in class: Darija sentences, French scientific
   terms kept as students meet them in the exam. Same physics and same results as the French
   page of each concept; the order follows the teaching sequence (question, idea, why, formal
   result, use, common mistakes). Uses the teaching components labelled by suites/app.js. */
(function () {
  'use strict';
  const C = window.SUITES.concepts, R = String.raw;

  C.l1.sci.ary = R`<p><strong>نبداو بسؤال:</strong> علاش كاينين شي circuits فيهم la lampe كتشعل بالتأخير، وملي كنطفيو كتبقى ضاوية شوية؟ الجواب عندو علاقة بواحد الجهاز: <strong>la bobine</strong>.</p>
<div class="su-def"><p>La bobine هي سلك موصل ملفوف بشكل أسطواني، ومغطي بطبقة عازلة (gaine ولا vernis). كتميز بجوج د المقادير:</p>
<ul><li><strong>l’inductance</strong> $L$، بالـ henry ($\text{H}$)؛</li>
<li><strong>la résistance interne</strong> $r$، بالـ ohm، جاية من السلك.</li></ul>
<p>كنرمزو ليها بـ $(L,r)$: résistance $r$ en série مع bobine pure ديال $L$. وإلا كانت $r\simeq0$ كنقولو بلي la bobine <strong>pure</strong> (idéale).</p></div>
<p><strong>شوف معايا التجربة.</strong> كندوزو فواحد la bobine (résistance ديالها صغيرة بزاف) تيار كيتبدل، ونرسمو $u_{AB}$ بدلالة $\frac{di}{dt}$. كنلقاو خط مستقيم كيدوز من الأصل:</p>
<div class="su-key"><p>$$u_{AB}=L\,\frac{di}{dt}$$</p></div>
<p>يعني $L$ هي <strong>le coefficient directeur</strong> ديال هاد الخط: عدد موجب، خاص بالبوبين (عدد les spires، الأبعاد ديالها، واش فيها noyau de fer ولا لا).</p>
<p><strong>علاش كيبان هاد التوتر؟</strong> التيار اللي كيتبدل كيخلق champ magnétique كيتبدل، وهاد التبدال كيولد توتر فالبوبين براسها: هادي هي <strong>l’auto-induction</strong>. كلما تبدل التيار بالزربة، كلما كبر التوتر. وإلا ما تبدلش، التوتر كيمشي.</p>
<details class="su-think"><summary>شنو كتساوي $1\,\text{H}$ بوحدات أخرى؟ جاوب قبل ما تشوف.</summary><p>من $u=L\frac{di}{dt}$ كنلقاو $L=\frac{u}{di/dt}$، يعني $1\,\text{H}=1\,\text{V}\cdot\text{s}\cdot\text{A}^{-1}$.</p></details>
<aside class="su-focus" data-kind="mistake"><p>بزاف د التلاميذ كيظنو بلي التوتر كيتعلق بـ<em>القيمة</em> ديال $i$. لا! كيتعلق بـ<em>سرعة التغير</em> ديال $i$، يعني $\frac{di}{dt}$.</p></aside>`;
  C.l1.child.ary = R`<p>تخيل معايا بشكليط تقيل. تدفعو بسرعة ثابتة ما كيكلفك تقريبا والو؛ الصعيب هو تخليه <em>يزيد فالسرعة</em> ولا <em>توقفو</em>. La bobine كتدير نفس الشي مع التيار: ما كتضايقش التيار الثابت، ولكن كتقاوم أي تبدال فيه.</p>
<p>$L$ كتقول لينا شحال هاد "البشكليط" تقيل: كلما كبرات $L$، كلما قاومات la bobine التبدال كثر. و $r$ غير la résistance الصغيرة ديال السلك الملفوف.</p>`;

  C.l2.sci.ary = R`<p><strong>السؤال:</strong> شحال ديال التوتر كاين بين الطرفين ديال la bobine؟ واش غير $L\frac{di}{dt}$؟ لا، حيت la bobine الحقيقية راه سلك، والسلك عندو résistance.</p>
<div class="su-key"><p>En convention récepteur (السهم ديال $u_L$ عكس السهم ديال $i$):</p><p>$$u_L=r\,i+L\,\frac{di}{dt}$$</p></div>
<ul><li>$r\,i$: التوتر اللي كيضيع فالسلك (loi d’Ohm)، كاين ديما ملي يكون التيار؛</li>
<li>$L\frac{di}{dt}$: توتر l’auto-induction، كيبان غير ملي $i$ كيتبدل.</li></ul>
<p><strong>منين جات هاد العلاقة؟</strong> La bobine الحقيقية كتصرف بحال résistance $r$ en série مع bobine pure، والتوترات ديال جوج ثنائيات en série كيتجمعو:</p>
<div class="su-board"><div class="su-board-step" data-role="hyp"><p>النموذج: $r$ en série مع bobine pure ديال $L$</p></div>
<div class="su-board-step" data-role="step"><p>$u_L=u_r+u_{\text{pure}}$</p></div>
<div class="su-board-step" data-role="concl"><p>$u_L=r\,i+L\frac{di}{dt}$</p></div></div>
<p><strong>جوج حالات خاصين:</strong></p>
<ul><li><strong>Courant continu</strong> ($i=I$ ثابت): $\frac{di}{dt}=0$، إذن $u_L=r\,I$. La bobine كتولي بحال conducteur ohmique ديال $r$.</li>
<li><strong>Bobine pure</strong> ($r\simeq0$): $u_L=L\frac{di}{dt}$.</li></ul>
<p><strong>دابا نفهمو الفيزياء:</strong> ملي $i$ كيطلع، $\frac{di}{dt}>0$ و $u_L>ri$: la bobine كتفرني الطلوع. وملي $i$ كيهبط، $\frac{di}{dt}\lt0$ و $u_L\lt ri$، وتقدر حتى تولي سالبة: la bobine كتدفع باش تحبس التيار.</p>
<aside class="su-focus" data-kind="mistake"><p>رد البال: ما تكتبش $u_L=L\,i$؛ ما تنساش $r\,i$ فبوبين حقيقية؛ وفالـ régime permanent، $u_L$ ماشي صفر فبوبين حقيقية: كتساوي $r\,I$.</p></aside>`;
  C.l2.child.ary = R`<p>التوتر ديال la bobine فيه جوج طرفات. الأول، $r\,i$، هو ديال أي سلك: كاين غير يكون التيار. والثاني، $L\frac{di}{dt}$، كيبان غير ملي التيار <em>كيتبدل</em>: هو "المقاومة ديال التبدال".</p>
<p>ملي التيار كيولي ثابت، الطرف الثاني كيمشي، وما كيبقى غير السلك: $r\,i$.</p>`;

  C.l3.sci.ary = R`<p><strong>كيفاش نقيسو $L$ فالمختبر؟</strong> الفكرة: نعطيو la bobine تيار كيتبدل بسرعة ثابتة، ونشوفو كيفاش كتجاوب.</p>
<p><strong>Le montage.</strong> GBF كيعطي tension triangulaire، وكيغذي en série bobine ($r$ مهملة) و conducteur ohmique ديال résistance كبيرة $R$. La masse ديال l’oscilloscope كتكون <em>بين</em> la bobine و $R$.</p>
<ul><li>La voie $Y_1$: $u_1=u_L=L\frac{di}{dt}$؛</li>
<li>La voie $Y_2$: كتبين التوتر ديال $R$ فالاتجاه المعاكس، $u_2=-u_R=-R\,i$.</li></ul>
<div class="su-board"><div class="su-board-step" data-role="hyp"><p>$u_2=-R\,i$ و $u_1=L\frac{di}{dt}$</p></div>
<div class="su-board-step" data-role="step"><p>$i=-\frac{u_2}{R}$، إذن $\frac{di}{dt}=-\frac1R\frac{du_2}{dt}$</p></div>
<div class="su-board-step" data-role="result"><p>$u_1=-\frac{L}{R}\,\frac{du_2}{dt}$</p></div>
<div class="su-board-step" data-role="concl"><p>$$L=-\frac{u_1\,R}{\dfrac{du_2}{dt}}$$</p></div></div>
<p><strong>علاش signal triangulaire بالضبط؟</strong> فكل نص دورة، $u_2$ (يعني $i$) كيتبدل بشكل خطي: $\frac{du_2}{dt}$ ثابت، إذن $u_1$ ثابتة. على هاد الشي كنشوفو <strong>créneau</strong> فـ $Y_1$. كافي نقراو palier ديال $u_1$ والميل ديال $u_2$ فنفس نص الدورة.</p>
<p><strong>بالأرقام ديال الدرس:</strong> $R=20\,\text{k}\Omega$، $u_1=-0{,}05\,\text{V}$ و $\frac{du_2}{dt}=4\times10^{3}\,\text{V}\cdot\text{s}^{-1}$، إذن $L=\frac{0{,}05\times20\times10^{3}}{4\times10^{3}}=0{,}25\,\text{H}$.</p>
<aside class="su-focus" data-kind="cond"><p>هاد الطريقة كتخدم غير إلا كانت $r$ مهملة. وإلا ماشي هكا، $u_1=ri+L\frac{di}{dt}$: الطرف $ri$ غادي يزيد جزء triangulaire، و $u_1$ ما تبقاش créneau.</p></aside>`;
  C.l3.child.ary = R`<p>La voie $Y_2$ كتورينا التيار (بالإشارة معكوسة): rampe كتطلع، ومن بعد كتهبط. La voie $Y_1$ كتورينا la bobine: هي ما كتشوف غير <em>الميل</em> ديال التيار. ميل ثابت للفوق ← توتر ثابت؛ ميل ثابت للتحت ← توتر ثابت بالإشارة المعاكسة. هادا هو le créneau.</p>
<p>نقارنو العلو ديال le créneau مع الميل ديال la rampe، ونلقاو $L$ نيشان.</p>`;

  C.l4.sci.ary = R`<p><strong>شوف معايا هاد التجربة.</strong> جوج lampes متشابهين مركبين en parallèle: $L_1$ en série مع conducteur ohmique $R$، و $L_2$ en série مع bobine $(L,r)$ بحيث $r=R$.</p>
<details class="su-think"><summary>قبل ما تكمل: شكون فيهم غادي تشعل اللولة ملي نسدو l’interrupteur؟</summary><p>$L_1$ كتشعل دغيا، و $L_2$ (اللي مع la bobine) كتشعل <em>من بعد</em>. وملي نحلو l’interrupteur، $L_2$ كتطفى بالتأخير. وفالـ régime permanent بجوج كيضويو بحال بحال.</p></details>
<p><strong>علاش؟</strong> نستعملو $u_L=ri+L\frac{di}{dt}$:</p>
<ul><li>فالإغلاق: $i$ كيدوز من $0$ لـ $I$، $\frac{di}{dt}>0$؛ الطرف $L\frac{di}{dt}$ كيقاوم الطلوع، والتيار كيتأسس شوية بشوية؛</li>
<li>فالفتح: $i$ كيدوز من $I$ لـ $0$، $\frac{di}{dt}\lt0$؛ la bobine كتقاوم الهبوط، والتيار كيوصل للصفر شوية بشوية؛</li>
<li>فالـ régime permanent: $\frac{di}{dt}=0$، la bobine كتولي غير résistance $r=R$: نفس التيار، نفس الضو.</li></ul>
<div class="su-key"><p>La bobine كتقاوم التأسيس والانعدام ديال التيار: كتأخر <em>التغيرات</em> ديال $i$. إذن التيار اللي كيدوز فـ bobine ما يمكنش يقفز: هو <strong>continu</strong>.</p></div>
<p><strong>تشبيه ميكانيكي:</strong> $u_L=L\frac{di}{dt}$ كتشبه $F=m\frac{dv}{dt}$. L’inductance كتلعب دور الكتلة (l’inertie)، والتيار دور السرعة.</p>
<aside class="su-focus" data-kind="obs"><p>إلا قطعنا التيار فجأة، $\left|\frac{di}{dt}\right|$ كتولي كبيرة بزاف، إذن حتى $|u_L|$: تقدر تطلع étincelle. هادا هو المبدأ ديال l’allumage فالموطورات، وهادا هو السبب ديال la diode de protection.</p></aside>`;
  C.l4.child.ary = R`<p>La bobine بحال volant d’inertie: كتاخد الوقت باش تنطلق والوقت باش توقف. ملي كنسدو الدارة، اللولة اللي مع la bobine كتعطل شوية عاد تشعل؛ وملي كنحلوها، كتبقى ضاوية واحد اللحظة.</p>
<p>ملي كتوصل لسرعة ثابتة، la bobine ما بقاتش كتضايق: ولات غير سلك ديال $r$. وحيت $r=R$، بجوج اللولات كيساليو كيضويو بحال بحال.</p>`;

  C.l5.sci.ary = R`<p><strong>السؤال ديال اليوم:</strong> ملي كنسدو K، كيفاش كيتطور التيار $i$ مع الزمن؟ باش نجاوبو، خاصنا <strong>équation différentielle</strong>. ونبنيوها مع بعضياتنا، خطوة بخطوة.</p>
<p><strong>الدارة:</strong> générateur idéal ديال f.é.m. $E$، interrupteur K، bobine $(L,r)$ و conducteur ohmique $R$، كلهم en série. فـ $t=0$ كنسدو K: هادا <strong>échelon montant</strong> ديال التوتر. نفس التيار $i$ كيدوز فكاع الثنائيات.</p>
<div class="su-board"><div class="su-board-step" data-role="hyp"><p>Loi d’additivité des tensions (صالحة فكل لحظة): $E=u_L+u_R$</p></div>
<div class="su-board-step" data-role="hyp"><p>Loi d’Ohm: $u_R=R\,i$، وقانون la bobine: $u_L=r\,i+L\frac{di}{dt}$</p></div>
<div class="su-board-step" data-role="step"><p>نعوضو: $E=r\,i+L\frac{di}{dt}+R\,i$</p></div>
<div class="su-board-step" data-role="result"><p>نجمعو الأطراف ديال $i$: $L\frac{di}{dt}+(R+r)\,i=E$، ونسميو $R_T=R+r$</p></div>
<div class="su-board-step" data-role="concl"><p>نقسمو على $R_T$: $$\tau\,\frac{di}{dt}+i=\frac{E}{R_T}\quad\text{avec}\quad \tau=\frac{L}{R_T}$$</p></div></div>
<p><strong>منين جا كل طرف؟</strong></p>
<ul><li>$L\frac{di}{dt}$: la bobine اللي كتقاوم الطلوع ديال التيار؛</li>
<li>$R_T\,i$: جوج résistances، ديال السلك ديال la bobine وديال $R$؛</li>
<li>$E$: التوتر اللي كيدفع التيار، le second membre، ثابت.</li></ul>
<p><strong>علاش كنسميوها équation différentielle؟</strong> حيت كتربط $i$ والمشتقة ديالو فكل لحظة. هي من الرتبة الأولى، بمعاملات ثابتة.</p>
<details class="su-think"><summary>واش الوحدات متوافقين فهاد المعادلة؟ جرب قبل ما تشوف.</summary><p>$L\frac{di}{dt}$ بالـ $\text{H}\cdot\text{A}\cdot\text{s}^{-1}=\text{V}$، بحال $R_T\,i$ و $E$ ✓.</p></details>
<aside class="su-focus" data-kind="mistake"><p>الأخطاء اللي كتعاود: نسيان $r$ (كتابة $R$ فبلاصة $R_T$)؛ كتابة $L\,i$ فبلاصة $L\frac{di}{dt}$؛ حطان $0$ فالـ second membre واخا le générateur مركب.</p></aside>`;
  C.l5.child.ary = R`<p>Le générateur كيعطي "دفعة" $E$. هاد الدفعة كتقسم فكل لحظة بين جوج حوايج: نغلبو les résistances ($R_T\,i$)، ونغلبو la bobine اللي ما بغاتش التيار يتبدل ($L\frac{di}{dt}$).</p>
<p>فالبداية التيار صفر: الدفعة كاملة كتمشي باش يطلع التيار. فاللخر التيار ما بقاش كيتبدل: الدفعة كاملة كتمشي للـ résistances. المعادلة كتقول غير: <em>الدفعة = نصيب la bobine + نصيب les résistances</em>.</p>`;

  C.l6.sci.ary = R`<p><strong>عندنا المعادلة، دابا خاصنا الحل.</strong> الشكل المقبول (فالكراسة): $i(t)=A\,e^{-mt}+B$، فين $A$ و $B$ و $m$ ثوابت. (الدرس كيكتبها $Ae^{-\alpha t}+B$: $m$ و $\alpha$ نفس الثابتة.) الخدمة ديالنا: نلقاو هاد الثلاثة.</p>
<p><strong>1. $B$ و $m$ كيخرجو من المعادلة.</strong> $\frac{di}{dt}=-mA\,e^{-mt}$. نعوضو:</p>
<p>$$A\,e^{-mt}\left(1-\frac{mL}{R_T}\right)+B=\frac{E}{R_T}$$</p>
<aside class="su-focus" data-kind="obs"><p>ركز هنا: هاد المساواة صحيحة <strong>لكل $t$</strong>. ولكن $e^{-mt}$ كيتبدل مع $t$، والباقي ثابت. الحل الوحيد: المعامل ديال $e^{-mt}$ خاصو يكون صفر ($A\neq0$)، والثوابت يتساواو.</p></aside>
<ul><li>$1-\frac{mL}{R_T}=0\iff m=\frac{R_T}{L}=\frac1\tau$؛</li>
<li>$B=\frac{E}{R_T}=I_P$: التيار ديال le régime permanent.</li></ul>
<p><strong>2. $A$ كيخرج من الشرط البدئي.</strong> قبل ما نسدو، $i=0$. والتيار فـ bobine <strong>continu</strong> (ما كيقفزش): $i(0)=0$. إذن $A+B=0$، يعني $A=-\frac{E}{R_T}$.</p>
<div class="su-key"><p>$$i(t)=\frac{E}{R_T}\left(1-e^{-t/\tau}\right),\qquad \tau=\frac{L}{R_T},\quad I_P=\frac{E}{R_T}$$</p></div>
<details class="su-think"><summary>كيفاش نتأكدو بلي الحل صحيح بلا ما نعاودو الحساب كامل؟</summary><p>$i(0)=0$ ✓؛ ومنين $t\to+\infty$، $i\to\frac{E}{R_T}$ ✓، وهي نفس القيمة اللي كنلقاو فالـ régime permanent ملي $\frac{di}{dt}=0$.</p></details>
<p><strong>علاش $A$ ما كتخرجش من المعادلة؟</strong> حيت أي قيمة ديال $A$ كتحقق المعادلة؛ الحالة ديال الدارة فـ $t=0$ هي اللي كتختار المنحنى الصحيح.</p>
<aside class="su-focus" data-kind="exam"><p>فالتحرير، كتب ديما الجملة "المساواة صحيحة لكل $t$" قبل ما تستنتج $m$ و $B$: هي اللي كتبرر الاستنتاج.</p></aside>`;
  C.l6.child.ary = R`<p>الحل عندو ثلاثة د الإعدادات. $B$ كتقول <em>فين غادي يوصل التيار</em>: فين la bobine ما بقاتش كتضايق، $\frac{E}{R_T}$. $m$ كتقول <em>بأي سرعة غادي يوصل</em>. و $A$ كتقول <em>منين بدا</em>.</p>
<p>المعادلة كتعرف الوجهة والسرعة، ولكن ما كتعرفش نقطة الانطلاق: على داكشي كنشوفو شنو واقع فـ $t=0$. وحيت التيار فـ bobine عمرو ما كيقفز، كيبدا من $0$.</p>`;

  C.l7.sci.ary = R`<p><strong>شحال ديال الوقت كيدير التيار باش يوصل؟</strong> الجواب كيتلخص فعدد واحد: $\tau$.</p>
<div class="su-def"><p>$\tau=\frac{L}{R_T}$ مع $R_T=R+r$. هو المعامل ديال $\frac{di}{dt}$ ملي المعادلة مكتوبة $\tau\frac{di}{dt}+i=\frac{E}{R_T}$.</p></div>
<p><strong>الوحدة:</strong> $[\tau]=\frac{[L]}{[R]}=\frac{[U]\cdot[t]\cdot[I]^{-1}}{[U]\cdot[I]^{-1}}=[t]$: $\tau$ زمن، بالثانية.</p>
<p><strong>كيفاش نقراوها فالمنحنى؟</strong></p>
<ul><li><strong>الطريقة 1:</strong> $i(\tau)=\frac{E}{R_T}\left(1-e^{-1}\right)\approx0{,}63\,I_P$. كنقراو l’abscisse ديال النقطة اللي l’ordonnée ديالها $0{,}63\,I_P$.</li>
<li><strong>الطريقة 2:</strong> المماس ديال المنحنى فـ $t=0$ كيقطع l’asymptote $i=I_P$ فـ $t=\tau$.</li></ul>
<details class="su-think"><summary>علاش الطريقة 2 صحيحة؟ حاول تبرهن عليها.</summary><p>الميل فالأصل: $\frac{di}{dt}(0)=\frac{I_P}{\tau}$. المعادلة ديال المماس: $i=\frac{I_P}{\tau}\,t$، وكيوصل لـ $I_P$ فـ $t=\tau$.</p></details>
<p><strong>شحال كيدوم le régime transitoire؟</strong> فـ $t=5\tau$، $i=\left(1-e^{-5}\right)I_P\approx0{,}993\,I_P$: كنعتبرو بلي le régime permanent وصل من بعد تقريبا $5\tau$.</p>
<p><strong>الفيزياء:</strong> $L$ كتقيس l’inertie ديال التيار، و $R_T$ كتحدد القيمة النهائية. $L$ كبيرة ← التأسيس بطيء؛ $R_T$ كبيرة ← سريع (التيار النهائي صغير، كيوصل ليه دغيا).</p>
<aside class="su-focus" data-kind="exam"><p>الميل البدئي $\frac{I_P}{\tau}=\frac{E}{L}$ ما كيتعلقش بـ $R_T$: فـ $t=0$ التيار صفر، والتوتر $E$ كامل على la bobine. رد البال ليه فالتمارين.</p></aside>`;
  C.l7.child.ary = R`<p>$\tau$ هو "وقت الرد" ديال الدارة. من بعد $\tau$، التيار كيكون دار 63 % من الطريق؛ ومن بعد $5\tau$ كيكون تقريبا وصل.</p>
<p>Bobine كبيرة ($L$ كبيرة) كتخلي الدارة "عيانة"؛ résistances كبار كيخليوها سريعة. باش تقرا $\tau$ فمنحنى، قلب على النقطة اللي فـ 63 % من العلو النهائي، ولا مد الميل ديال البداية حتى لخط الوصول.</p>`;
})();
