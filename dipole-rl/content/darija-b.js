/* Dipôle RL: Moroccan Darija (ary) explanations, concepts l8 to l14 (see darija-a.js). */
(function () {
  'use strict';
  const C = window.SUITES.concepts, R = String.raw;

  C.l8.sci.ary = R`<p><strong>عندنا المعادلة ديال $i$. ولكن l’oscilloscope ما كيقيس غير التوترات!</strong> إذن خاصنا معادلة بدلالة $u_R$ ولا $u_L$. الفكرة: نعبرو على $i$ (و $\frac{di}{dt}$) بدلالة المقدار الجديد، ونعوضو.</p>
<p><strong>أ. المعادلة بدلالة $u_R$.</strong> $u_R=R\,i$، إذن $i=\frac{u_R}{R}$ و $\frac{di}{dt}=\frac1R\frac{du_R}{dt}$. فـ $i+\frac{L}{R_T}\frac{di}{dt}=\frac{E}{R_T}$:</p>
<p>$$\frac{u_R}{R}+\frac{L}{R_T}\cdot\frac1R\frac{du_R}{dt}=\frac{E}{R_T}\quad\overset{\times R}{\Longrightarrow}\quad u_R+\frac{L}{R_T}\,\frac{du_R}{dt}=\frac{R\,E}{R_T}$$</p>
<p><strong>ب. المعادلة بدلالة $u_L$ (bobine réelle)، خطوة بخطوة:</strong></p>
<div class="su-board"><div class="su-board-step" data-role="hyp"><p>Loi d’additivité: $E=u_L+R\,i$، إذن $i=\frac{E-u_L}{R}$</p></div>
<div class="su-board-step" data-role="step"><p>نشتقو ($E$ ثابتة): $\frac{di}{dt}=-\frac1R\frac{du_L}{dt}$</p></div>
<div class="su-board-step" data-role="step"><p>نعوضو فـ $u_L=r\,i+L\frac{di}{dt}$: $u_L=\frac{r(E-u_L)}{R}-\frac LR\frac{du_L}{dt}$</p></div>
<div class="su-board-step" data-role="result"><p>نضربو فـ $R$ ونجمعو: $R\,u_L+r\,u_L+L\frac{du_L}{dt}=rE$</p></div>
<div class="su-board-step" data-role="concl"><p>$$L\,\frac{du_L}{dt}+R_T\,u_L=r\,E$$</p></div></div>
<p>كنلقاو $\tau=\frac{L}{R_T}$ والقيمة النهائية $\frac{rE}{R_T}=r\,I_P$. وإلا كانت la bobine pure ($r=0$): $\tau\frac{du_L}{dt}+u_L=0$.</p>
<p><strong>علاش نفس $\tau$؟</strong> $u_R=R\,i$ و $u_L=E-R\,i$ ما كيختالفوش على $i$ غير بمعامل وثابتة، إذن فيهم نفس l’exponentielle $e^{-t/\tau}$. $\tau$ كتميز <em>الدارة</em>، ماشي المقدار اللي اخترنا: غير le second membre والشرط البدئي اللي كيتبدلو.</p>
<aside class="su-focus" data-kind="mistake"><p>نسيان الإشارة ناقص ملي كنشتقو $E-u_L$؛ خلية $E$ فالـ second membre ديال المعادلة ديال $u_L$ (راه $rE$)؛ الظن بلي المعادلة ديال $u_L$ عندها $\tau$ آخر.</p></aside>`;
  C.l8.child.ary = R`<p>بحال إلا كنترجمو جملة للغة أخرى. المعادلة كتهضر أولا بـ $i$. باش نخليوها تهضر بـ $u_R$ ولا $u_L$، كنستعملو قاموس: $i=\frac{u_R}{R}$، ولا $i=\frac{E-u_L}{R}$. كنبدلو كل كلمة، ومن بعد كنرتبو.</p>
<p>المعنى ما كيتبدلش: السرعة ديال الدارة، $\tau$، كتبقى هي هي. غير "النهاية ديال القصة" (القيمة النهائية) اللي كتبدل على حساب المقدار اللي كنشوفو.</p>`;

  C.l9.sci.ary = R`<p><strong>عندنا $i(t)$. دابا نستنتجو $u_R$ و $u_L$، ونتعلمو نميزو المنحنيات ديالهم.</strong> مع $I_P=\frac{E}{R_T}$ و $i=I_P\left(1-e^{-t/\tau}\right)$:</p>
<ul><li>$u_R=R\,i=\dfrac{R\,E}{R_T}\left(1-e^{-t/\tau}\right)$: كتبدا من $0$ وكتمشي لـ $\frac{RE}{R_T}$.</li>
<li>$u_L=E-u_R=\dfrac{rE}{R_T}+\dfrac{RE}{R_T}\,e^{-t/\tau}$: كتبدا من $E$ وكتمشي لـ $\frac{rE}{R_T}=r\,I_P$.</li></ul>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th></th><th>$t=0$</th><th>$t\to\infty$</th></tr></thead><tbody>
<tr><td>$i$</td><td>$0$</td><td>$\frac{E}{R_T}$</td></tr>
<tr><td>$u_R$</td><td>$0$</td><td>$\frac{RE}{R_T}$</td></tr>
<tr><td>$u_L$</td><td>$E$</td><td>$\frac{rE}{R_T}$</td></tr></tbody></table></div>
<details class="su-think"><summary>علاش فـ $t=0$ التوتر $E$ كامل كيكون على la bobine؟</summary><p>حيت التيار صفر: ما كاين حتى توتر على $R$ ($u_R=R\times0=0$)، إذن $u_L=E$. La bobine هي اللي "كتبلوكي".</p></details>
<p>فالـ régime permanent، la bobine ولات غير résistance $r$: $E$ كتقسم بين $R$ و $r$ على حساب القيم ديالهم.</p>
<aside class="su-focus" data-kind="obs"><p>$u_L$ كتقفز من $0$ لـ $E$ ملي كنسدو: <strong>$u_L$ ماشي continue</strong>، واخا $i$ continu.</p></aside>
<p><strong>Bobine pure:</strong> $u_L=E\,e^{-t/\tau}$، كتساوي $0{,}37E$ فـ $t=\tau$؛ والمماس فالأصل كيقطع محور الزمن فـ $t=\tau$.</p>
<aside class="su-focus" data-kind="exam"><p>باش تميز المنحنيات: اللي كيطلع من $0$ هو $u_R$ (ولا $i$)؛ اللي كيهبط من $E$ هو $u_L$. والنسبة ديال القيم النهائية: $\frac{u_{L,\infty}}{u_{R,\infty}}=\frac rR$.</p></aside>`;
  C.l9.child.ary = R`<p>فكر فـ $E$ بحال شي كيكة مقسومة بين la bobine و la résistance. فالبداية، la bobine كتاخد <em>الكيكة كاملة</em> ($u_L=E$، $u_R=0$). شوية بشوية، la résistance كتاخد كثر وكثر. فاللخر، la bobine ما كيبقى عندها غير طرف صغير، ديال السلك ديالها: $r\,I_P$.</p>
<p>إذن جوج المنحنيات بحال مراية: ملي واحد كيطلع، الآخر كيهبط، والمجموع ديالهم ديما $E$.</p>`;

  C.l10.sci.ary = R`<p><strong>كاينة واحد الطريقة كتخدم مع أي معادلة من الرتبة الأولى فهاد الدرس.</strong> أي معادلة تقدر ترتبها على هاد الشكل:</p>
<div class="su-key"><p>$$a\,\frac{dy}{dt}+b\,y=c\qquad(a,\ b,\ c\ \text{constantes})$$</p></div>
<p>فين $y$ هي $i$، $u_R$، $u_L$ (ولا $u_C$ فدارة RC).</p>
<div class="su-board"><div class="su-board-step" data-role="step"><p><strong>نرتبو:</strong> $y$ و $\frac{dy}{dt}$ فجهة، والثابتة فالجهة الأخرى.</p></div>
<div class="su-board-step" data-role="step"><p><strong>نقراو</strong> $a$ (قدام المشتقة)، $b$ (قدام $y$)، $c$ (le second membre).</p></div>
<div class="su-board-step" data-role="step"><p><strong>نقسمو على $b$:</strong> $\frac ab\frac{dy}{dt}+y=\frac cb$، ونقارنو مع $\tau\frac{dy}{dt}+y=y_\infty$</p></div>
<div class="su-board-step" data-role="concl"><p>$$\boxed{\tau=\frac ab}\qquad\boxed{y_\infty=\frac cb}\qquad m=\alpha=\frac1\tau=\frac ba$$</p></div></div>
<p><strong>علاش $y_\infty=\frac cb$؟</strong> فالـ régime permanent $\frac{dy}{dt}=0$، كيبقى $b\,y_\infty=c$.</p>
<p><strong>علاش $\tau=\frac ab$؟</strong> إلا عوضنا $y=Ae^{-mt}+B$، المعامل ديال $e^{-mt}$ هو $A(b-am)$؛ خاصو يكون صفر، إذن $m=\frac ba$.</p>
<aside class="su-focus" data-kind="cond"><p>القيمة البدئية $y(0)$ <em>ما كتقراش</em> من المعادلة: كتجي من la continuité ديال $i$. وإلا ضربتي المعادلة كاملة فعدد، $\tau$ و $y_\infty$ ما كيتبدلوش.</p></aside>
<aside class="su-focus" data-kind="exam"><p>$\tau$ خاصو يكون موجب وبالثانية: هادا contrôle سريع. وفدارة RL، إلا كانت المعادلة مكتوبة بلا قسمة، $a=L$ و $b=R_T$: تقدر تستخرج منها $L$ ولا $R_T$.</p></aside>`;
  C.l10.child.ary = R`<p>معادلة بحال هادي، هي وصفة فيها ثلاثة د المكونات: $a$، $b$، $c$. باش تعرف السرعة ديال الدارة، دير "$a$ تقسيم $b$". باش تعرف القيمة اللي غادي توصل ليها، دير "$c$ تقسيم $b$".</p>
<p>الفخ: الوصفة خاصها تكون مرتبة مزيان قبل (المشتقة والمجهول فنفس الجهة)، وإلا غادي تقرا مكونات غالطين.</p>`;

  C.l11.sci.ary = R`<p><strong>دابا العكس: شنو كيوقع ملي نحلو K؟</strong></p>
<p><strong>Le montage.</strong> كنزيدو diode مركبة en sens inverse على الطرفين ديال {bobine + $R$}. مادام K مسدود، la diode bloquée: le générateur كيقطبها فالاتجاه اللي ما كتوصلش فيه. Le régime permanent وصل: $i=I_0=\frac{E}{R_T}$.</p>
<p><strong>فـ $t=0$ كنحلو K.</strong> Le générateur تقطع. ولكن التيار ما يقدرش يولي صفر دقة وحدة فـ la bobine: كيكمل فالحلقة {bobine، $R$، diode}، و la diode كتولي passante.</p>
<aside class="su-focus" data-kind="obs"><p>بلا diode، $\frac{di}{dt}$ غادي تكون كبيرة بزاف وغادي تعطي surtension (étincelle). La diode كتعطي للتيار طريق باش ينقص بشوية.</p></aside>
<div class="su-board"><div class="su-board-step" data-role="hyp"><p>Diode idéale ($u_D\approx0$): $u_R+u_L=0$</p></div>
<div class="su-board-step" data-role="step"><p>$R\,i+r\,i+L\frac{di}{dt}=0$</p></div>
<div class="su-board-step" data-role="result"><p>$\tau\frac{di}{dt}+i=0$، مع $\tau=\frac{L}{R_T}$</p></div>
<div class="su-board-step" data-role="step"><p>$i=A\,e^{-mt}+B$: المعادلة كتعطي $m=\frac1\tau$ و $B=0$ (le second membre صفر: ما بقاش générateur)</p></div>
<div class="su-board-step" data-role="step"><p>La continuité ديال $i$: $i(0)=I_0$، إذن $A=I_0$</p></div>
<div class="su-board-step" data-role="concl"><p>$$i(t)=\frac{E}{R_T}\,e^{-t/\tau}$$</p></div></div>
<p><strong>القراءة المبيانية:</strong> $i(\tau)=e^{-1}I_0\approx0{,}37\,I_0$؛ المماس فالأصل كيقطع محور الزمن فـ $t=\tau$؛ من بعد $5\tau$، $i\approx0$.</p>
<p><strong>الفيزياء:</strong> la bobine هي اللي كتحافظ على التيار: كتولي بحال générateur فوقت la rupture، وكترجع الطاقة اللي كانت خازنة.</p>`;
  C.l11.child.ary = R`<p>التيار فـ bobine بحال بشكليط مطلوق: ملي كتحبس ما تبقاش تبدّل (كنحلو K)، ما كيوقفش دقة وحدة، كينقص شوية بشوية. ولكن خاصو طريق باش يكمل: la diode هي اللي كتعطيه هاد الطريق.</p>
<p>بلا هاد الطريق، التيار غادي "يتهرس" دقة وحدة، و la bobine غادي تعطي توتر كبير بزاف باش تمنعو: هادي هي l’étincelle.</p>`;

  C.l12.sci.ary = R`<p><strong>التيار كينقص بشوية. ولكن شنو واقع للتوترات؟</strong> مع $i=I_0e^{-t/\tau}$ و $I_0=\frac{E}{R_T}$:</p>
<ul><li>$u_R=R\,i=\dfrac{RE}{R_T}\,e^{-t/\tau}$ (موجبة، تناقصية)؛</li>
<li>$u_L=-u_R=-\dfrac{RE}{R_T}\,e^{-t/\tau}$ (<strong>سالبة!</strong>)، حيت $u_L+u_R=0$ فالحلقة.</li></ul>
<details class="su-think"><summary>شحال كانت $u_L$ قبل ما نحلو K بشوية، وشحال ولات من بعد؟</summary><p>قبل: $u_L(0^-)=r\,I_0>0$. من بعد: $u_L(0^+)=-R\,I_0\lt0$. التوتر ديال la bobine قفز، و $i$ بقى continu.</p></details>
<aside class="su-focus" data-kind="obs"><p>$u_L$ سالبة و $i>0$: هادشي كيعني بلي la bobine <strong>كتعطي</strong> الطاقة. كتلعب دور générateur.</p></aside>
<p><strong>المعادلة بدلالة $u_R$:</strong> مع $i=\frac{u_R}{R}$ فـ $i+\frac{L}{R_T}\frac{di}{dt}=0$:</p>
<p>$$u_R+\frac{L}{R_T}\,\frac{du_R}{dt}=0$$</p>
<p><strong>نلقاو $B$ و $\tau$ (نفس الطريقة ديال الدارة RC):</strong> نجربو $u_R=B\,e^{-t/\tau}$.</p>
<div class="su-board"><div class="su-board-step" data-role="step"><p>نشتقو: $\frac{du_R}{dt}=-\frac{B}{\tau}e^{-t/\tau}$</p></div>
<div class="su-board-step" data-role="step"><p>نعوضو ونعاملو: $Be^{-t/\tau}\left(1-\frac{L}{R_T\,\tau}\right)=0$ لكل $t$</p></div>
<div class="su-board-step" data-role="result"><p>$B\neq0$ و $e^{-t/\tau}\neq0$، إذن $\tau=\frac{L}{R_T}$</p></div>
<div class="su-board-step" data-role="concl"><p>المعادلة ما كتحددش $B$؛ الشرط البدئي $u_R(0)=R\,I_0$ كيعطي $B=\frac{RE}{R_T}$</p></div></div>
<p><strong>الفيزياء:</strong> كلما كانت la résistance ديال الحلقة كبيرة، كلما كانت la rupture سريعة ($\tau$ صغير)، ولكن $|u_L(0^+)|=RI_0$ كيكبر. بلا diode، "la résistance" ديال الهوا بين les contacts كبيرة بزاف: هادا هو الأصل ديال la surtension.</p>`;
  C.l12.child.ary = R`<p>فوقت la rupture، la bobine كتبدل الخدمة ديالها: ما بقاتش "فران"، ولات بحال pile صغيرة كتدفع التيار باش يطول. على هاد الشي التوتر ديالها كيبدل الإشارة دقة وحدة.</p>
<p>أما التيار، عمرو ما كيقفز: كيهبط بشوية، و $u_R$ كتهبط معاه.</p>`;

  C.l13.sci.ary = R`<p><strong>السؤال:</strong> ملي كنحلو K، منين كتجي الطاقة اللي كتخلي التيار يكمل؟</p>
<p><strong>التجربة.</strong> موطور مركب en parallèle مع bobine عندها inductance كبيرة. كنسدو K، ومن بعد كنحلوه: الموطور كيدور واحد اللحظة وكيعطي شغل. هاد الطاقة عطاتها ليه la bobine.</p>
<div class="su-key"><p>Bobine ديال inductance $L$ كيدوز فيها تيار $i$ كتخزن طاقة مغناطيسية:</p><p>$$E_m=\frac12\,L\,i^2\qquad(E_m\ \text{en J},\ L\ \text{en H},\ i\ \text{en A})$$</p></div>
<p><strong>البرهان</strong>، للجزء pure ديال la bobine:</p>
<div class="su-board"><div class="su-board-step" data-role="hyp"><p>$p=u\,i$ و $u=L\frac{di}{dt}$</p></div>
<div class="su-board-step" data-role="step"><p>$p=L\,\frac{di}{dt}\,i=\frac{d}{dt}\left(\frac12\,L\,i^2\right)$</p></div>
<div class="su-board-step" data-role="concl"><p>الطاقة اللي كتاخد ملي التيار كيدوز من $0$ لـ $I$: $\frac12LI^2-0=\frac12LI^2$</p></div></div>
<p>أما الطرف $ri\cdot i=ri^2$، فهو القدرة اللي كتضيع بـ l’effet Joule فالسلك؛ ما كتخزنش.</p>
<p><strong>الحصيلة:</strong></p>
<ul><li>التأسيس: le générateur كيعطي الطاقة؛ جزء كيضيع بـ l’effet Joule فـ $R_T$، وجزء كيتخزن فـ la bobine.</li>
<li>Régime permanent: $E_m=\frac12LI_P^2$ كتبقى ثابتة؛ le générateur ما بقاش كيعوض غير l’effet Joule.</li>
<li>La rupture: الطاقة $\frac12LI_0^2$ كترجع وكتضيع فـ $R$ و $r$ (و la diode)، ولا كتمشي للموطور.</li></ul>
<aside class="su-focus" data-kind="obs"><p>الطاقة ما يمكنش تتبدل دقة وحدة (خاص قدرة لا نهائية). وحيت $E_m=\frac12Li^2$، التيار فـ bobine ما يمكنش يقفز: هادي طريقة أخرى باش نفهمو la continuité ديال $i$.</p></aside>`;
  C.l13.child.ary = R`<p>Bobine كيدوز فيها التيار بحال طرومبية كتدور: عندها طاقة "ديال الحركة". كلما كان التيار قوي، كلما كانت عندها كثر، وبزاف كثر: إلا ضاعفتي التيار، الطاقة كتضرب فـ 4 (بسبب المربع).</p>
<p>ملي كنقطعو le générateur، الطرومبية كتبقى تدور واحد الوقت، وتقدر تدور موطور صغير: هادي هي الطاقة المخزونة اللي كتخرج.</p>`;

  C.l14.sci.ary = R`<p><strong>كيفاش نتعاملو مع تمرين فيه منحنيات ديال الدارة RL؟</strong> هاد la fiche méthode كتجمع اللي شفنا فالتمارين 2 و 3 و 4 ديال الدرس.</p>
<div class="su-board"><div class="su-board-step" data-role="step"><p><strong>نعرفو المنحنيات:</strong> $u_R=Ri$ هي صورة التيار: كتبدا من $0$ وكتطلع. $u_L$ كتبدا من $E$ وكتهبط. منحنى ثابت كيساوي $E$ هو التوتر ديال le générateur.</p></div>
<div class="su-board-step" data-role="step"><p><strong>Le régime permanent:</strong> $I_P=\frac{u_{R,\infty}}{R}$ (ولا كنقراوه نيشان)؛ $R_T=\frac{E}{I_P}$، من بعد $r=R_T-R$، ولا $r=\frac{u_{L,\infty}}{I_P}$.</p></div>
<div class="su-board-step" data-role="step"><p><strong>$\tau$:</strong> طريقة 63 % على $u_R$ ولا $i$؛ المماس فالأصل؛ بالنسبة لـ $u_L$، النقطة $u_{L,\infty}+0{,}37\,(E-u_{L,\infty})$.</p></div>
<div class="su-board-step" data-role="concl"><p><strong>L’inductance:</strong> $L=\tau\,R_T$</p></div></div>
<p><strong>Contrôles:</strong> الوحدات SI؛ $r>0$؛ $u_R+u_L=E$ فكل لحظة؛ le régime transitoire تقريبا $5\tau$.</p>
<details class="su-think"><summary>علاش التمرين 3 كيطلب نسجلو $u_R$، ماشي $i$ نيشان؟</summary><p>L’oscilloscope ما كيقيس غير التوترات. وحيت $u_R=Ri$ و $R$ معروفة، $u_R$ كتعطينا $i(t)$ بمعامل.</p></details>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>التمرين</th><th>المعطيات</th><th>النتائج</th></tr></thead><tbody>
<tr><td>2</td><td>$E=6\,\text{V}$، $u_{R,\infty}=5{,}4\,\text{V}$، $I_P=60\,\text{mA}$، $\tau=1{,}0\,\text{ms}$</td><td>$R=90\,\Omega$، $r=10\,\Omega$، $L=0{,}1\,\text{H}$</td></tr>
<tr><td>3</td><td>$E=4\,\text{V}$، $R'=10\,\Omega$، $L=11\,\text{mH}$، $I_P\approx0{,}30\,\text{A}$</td><td>$R_T\approx13{,}3\,\Omega$، $r\approx3{,}3\,\Omega$، $\tau\approx0{,}83\,\text{ms}$</td></tr>
<tr><td>4</td><td>$E=6\,\text{V}$، $r=10\,\Omega$، $R=200\,\Omega$، $\tau\approx2\,\text{ms}$</td><td>$I_P\approx28{,}6\,\text{mA}$، $L\approx0{,}42\,\text{H}$</td></tr></tbody></table></div>
<aside class="su-focus" data-kind="mistake"><p>تاخد $R_T=\frac{E}{I_P}$ على أساس هي $r$؛ تقرا $\tau$ فـ 63 % ديال $E$ فبلاصة 63 % ديال القيمة النهائية؛ تنسا تحول les mA و les ms.</p></aside>`;
  C.l14.child.ary = R`<p>تمرين على الدارة RL غالبا هو تحقيق: كيوريوك منحنيات، وخاصك تلقى "المتهمين" $L$ و $r$ و $R$.</p>
<p>الأدلة ديما هي هي: اللخر ديال المنحنى (le régime permanent) كيعطيك les résistances؛ السرعة اللي كيوصل بيها كتعطيك $\tau$؛ و $\tau$ مضروب فـ la résistance totale كيعطيك $L$.</p>`;
})();
