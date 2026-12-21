/* Dipôle RC: Moroccan Darija (ary) explanations, concepts r1 to r7.
   A Moroccan teacher's voice, French scientific terms kept; same physics and results as the
   French page of each concept. Uses the teaching components labelled by suites/app.js. */
(function () {
  'use strict';
  const C = window.SUITES.concepts, R = String.raw;

  C.r1.sci.ary = R`<p><strong>نبداو بسؤال:</strong> واش يمكن نخزنو الكهرباء ونرجعو ليها من بعد؟ إيه، بواحد الجهاز بسيط: <strong>le condensateur</strong>.</p>
<div class="su-def"><p>Le condensateur مكون من جوج موصلات معدنية، <strong>les armatures</strong>، قدام بعضياتهم، وبيناتهم عازل سميتو <strong>le diélectrique</strong> (الهوا، الكاغيط، céramique…). الرمز ديالو: جوج خطوط متوازيين.</p></div>
<p><strong>شوف معايا تجربة الشحن.</strong> كنربطو le condensateur بـ générateur ديال توتر مستمر $E$. غير كنسدو l’interrupteur، كيدوز تيار واحد المدة قصيرة بزاف، ومن بعد كيولي صفر؛ و le voltmètre كيبين $u_{AB}=E$. Le condensateur ولا <strong>chargé</strong>، والتيار اللي دوز هو <strong>le courant de charge</strong>.</p>
<p><strong>علاش؟</strong> Le générateur كيحرك les électrons: كيخرجو من l’armature $A$ (المربوطة بالـ $+$) وكيوصلو لـ l’armature $B$ <em>دايزين من الدارة اللي برا</em>. وحيت le diélectrique عازل، حتى électron ما كيقطعو: كيتجمعو فـ $B$. $A$ كتخسر بالضبط شحال ربحات $B$:</p>
<div class="su-key"><p>$$q_A=-q_B$$</p></div>
<p>كنسميو <strong>la charge du condensateur</strong> المقدار $q=q_A=-q_B$ (بالـ coulomb، C)، اللي كتحملو l’armature المربوطة بالـ $+$. والشحنة الكلية $q_A+q_B$ كتبقى صفر.</p>
<details class="su-think"><summary>إلا شحنا le condensateur ومن بعد فصلناه، شنو كيوقع للتوتر ديالو؟</summary><p>كيبقى محافظ على الشحنة $q$ وعلى التوتر $u_{AB}=E$ (condensateur idéal، بلا تسرب): عندو "ذاكرة".</p></details>
<aside class="su-focus" data-kind="mistake"><p>Le condensateur ما كيصنعش الشحنة: غير كينقلها من armature للأخرى. على داكشي الشحنة الكلية ديما صفر.</p></aside>`;
  C.r1.child.ary = R`<p>تخيل جوج صواني قدام بعضياتهم، وبيناتهم زاج. Le générateur بحال بومبة: كياخد les électrons من الصينية $A$ وكيدفعهم، فالخيوط، حتى للصينية $B$. والزاج كيمنعهم يرجعو نيشان.</p>
<p>كلما تجمعو électrons كثر فـ $B$، كلما دفعو اللي جايين. ملي "الضغط" ديال le condensateur كيساوي الضغط ديال البومبة ($u_{AB}=E$)، والو ما بقى كيتحرك: التيار كيوقف.</p>
<p>Le condensateur ما صنع والو: $A$ خسرات اللي ربحات $B$، وهادي هي $q_A=-q_B$. وإلا فصلناه، les électrons كيبقاو محبوسين: بحال خزان مسدود.</p>`;

  C.r2.sci.ary = R`<p><strong>السؤال:</strong> عندنا condensateur chargé. كيفاش نخويوه، وشنو كيوقع للتيار؟</p>
<p><strong>تجربة التفريغ.</strong> Condensateur مشحون تحت $E$ كنربطوه بدارة بلا générateur (l’interrupteur فالوضع 2). Le voltmètre كيبين بلي $u_{AB}$ كتولي صفر بالزربة: le condensateur كي<strong>تفرغ</strong> (se décharge).</p>
<p><strong>التفسير.</strong> الدارة كتربط جوج armatures. Les électrons اللي متجمعين فـ $B$ كيرجعو لـ $A$ من الدارة: كيبان <strong>courant de décharge</strong>، الاتجاه ديالو <strong>معاكس</strong> للـ courant de charge.</p>
<p><strong>العلاقة بين الشحنة والشدة.</strong> الشدة هي الصبيب ديال الشحنات: الشحنة اللي كتقطع مقطع من الدارة فكل وحدة زمن. إلا كان $i$ موجه نحو l’armature اللي كتحمل $q$:</p>
<div class="su-key"><p>$$i(t)=\frac{dq}{dt}$$</p></div>
<p>يعني $i(t)$ هي المشتقة ديال $q(t)$. وهاد العلاقة صالحة فالشحن وفالتفريغ:</p>
<ul><li>الشحن: $q$ كتزيد، إذن $\frac{dq}{dt}>0$ و $i>0$؛</li><li>التفريغ: $q$ كتنقص، إذن $\frac{dq}{dt}\lt0$ و $i\lt0$ (التيار كيدور فالاتجاه الآخر).</li></ul>
<p><strong>الوحدات:</strong> $q$ بالـ coulomb، $t$ بالثانية، $i$ بالـ ampère: $1\,\text{A}=1\,\text{C}\cdot\text{s}^{-1}$.</p>
<aside class="su-focus" data-kind="obs"><p>ركز هنا: الإشارة ديال $i$ كتقول ليك واش $q$ طالعة ولا هابطة. $i$ سالبة فالتفريغ ماشي غلط فالحساب: هي اتجاه التيار.</p></aside>`;
  C.r2.child.ary = R`<p>رجع للخزان ديال les électrons. إلا ربطتي جوج الصواني بخيط، بلا بومبة، les électrons اللي متكدسين فـ $B$ كيجريو نحو $A$: هادا هو التفريغ. كيمشيو فالاتجاه المعاكس للعمارة، إذن التيار كيبدل الاتجاه.</p>
<p>الشدة هي <em>الصبيب</em>: شحال د الشحنة كتدوز فالثانية، بحال اللترات فالثانية فشي تيو. إلا الخزان كيعمر، الصبيب موجب؛ إلا كيخوا، سالب. وهادشي اللي كتقولو $i=\frac{dq}{dt}$.</p>`;

  C.r3.sci.ary = R`<p><strong>السؤال:</strong> شحال د الشحنة كيقدر يهز condensateur تحت توتر معين؟</p>
<p><strong>التجربة.</strong> كنشحنو condensateur بـ <strong>générateur de courant</strong>، اللي كيعطي شدة ثابتة $I$ كيفما كان التوتر. كنسجلو $q_A$ بدلالة $u_{AB}$: كنلقاو خط مستقيم كيدوز من الأصل.</p>
<div class="su-key"><p>الشحنة ديال condensateur متناسبة مع التوتر بين les armatures ديالو:</p><p>$$q(t)=C\,u(t)$$</p></div>
<div class="su-def"><p>المعامل $C>0$ هو <strong>la capacité</strong> ديال le condensateur، بالـ <strong>farad</strong> (F): $1\,\text{F}=1\,\text{C}\cdot\text{V}^{-1}$.</p></div>
<p>Le farad وحدة كبيرة بزاف؛ غالبا كنستعملو $\text{mF}$، $\mu\text{F}$، $\text{nF}$، $\text{pF}$ ($10^{-3}$، $10^{-6}$، $10^{-9}$، $10^{-12}$).</p>
<p><strong>القراءة المبيانية.</strong> $C$ هي le coefficient directeur ديال الخط $q=f(u)$. فالمنحنى ديال الدرس، $q=5\,\mu\text{C}$ لـ $u=2{,}5\,\text{V}$: $C=2\,\mu\text{F}$.</p>
<details class="su-think"><summary>إلا زدنا التوتر، واش $C$ كتكبر؟</summary><p>لا. $C$ كتتعلق غير بالبنية ديال le condensateur: المساحة ديال les armatures اللي قدام بعضياتهم (كبرات ← $C$ كتكبر)، المسافة بيناتهم يعني السمك ديال le diélectrique (كبرات ← $C$ كتصغر)، والنوع ديال le diélectrique. $C$ ما كتتعلقش لا بـ $u$ لا بـ $q$.</p></details>`;
  C.r3.child.ary = R`<p>فكر فسطل القاع ديالو عريض. العلو ديال الما هو التوتر $u$؛ الكمية ديال الما هي الشحنة $q$. كلما كان السطل عريض، كلما خاصك ما كثر باش يطلع سنتيم واحد: العرض ديال السطل هو la capacité $C$.</p>
<p>صب جوج د المرات كثر، العلو كيطلع جوج د المرات كثر: هادي $q=C\,u$. ولكن العرض ديال السطل ما كيتبدلش ملي كتعمرو: $C$ كتتعلق بالسطل، عمرها ما كتتعلق باللي حطيتي فيه.</p>`;

  C.r4.sci.ary = R`<p><strong>جمعنا جوج علاقات، شنو كنلقاو؟</strong> مع $q=C\,u$ و $i=\frac{dq}{dt}$، و $C$ ثابتة:</p>
<div class="su-board"><div class="su-board-step" data-role="hyp"><p>$q=C\,u$ و $i=\frac{dq}{dt}$</p></div>
<div class="su-board-step" data-role="step"><p>نعوضو $q$: $i=\frac{d(Cu)}{dt}$، و $C$ ثابتة كتخرج من المشتقة</p></div>
<div class="su-board-step" data-role="concl"><p>$$i(t)=C\,\frac{du}{dt}$$</p></div></div>
<p>هنا $u$ هي التوتر بين الطرفين ديال le condensateur، و $i$ موجه نحو l’armature اللي كتحمل $q$ (convention récepteur).</p>
<p><strong>شنو كنستنتجو؟</strong></p>
<ul><li>الشدة كتتعلق بـ<em>سرعة التغير</em> ديال $u$، ماشي بالقيمة ديالها: condensateur تحت توتر ثابت ما كيدوز فيه حتى تيار ($i=0$).</li>
<li>بتيار ثابت $I$، $\frac{du}{dt}=\frac IC$ ثابتة: $u$ كتتبدل بشكل خطي، $u(t)=\frac IC\,t+u(0)$.</li></ul>
<aside class="su-focus" data-kind="obs"><p>التوتر ديال condensateur ما يمكنش يقفز دقة وحدة: قفزة ديال $u$ كتطلب $\frac{du}{dt}$ لا نهائية، يعني تيار لا نهائي. <strong>$u_c$ دالة متصلة (continue) بدلالة الزمن.</strong></p></aside>`;
  C.r4.child.ary = R`<p>رجع للسطل. الصبيب ديال الروبيني هو التيار؛ والسرعة اللي كيطلع بيها العلو هي $\frac{du}{dt}$. صبيب كبير كيطلع العلو بالزربة، صبيب صغير بشوية. وإلا العلو ما كيتحركش، معناه الروبيني مسدود: $i=0$.</p>
<p>والعلو ديال سطل ما يمكنش يدوز دقة وحدة من 2 cm لـ 10 cm: خاصك تصب الما فزمن صفر، صبيب لا نهائي. على داكشي التوتر ديال condensateur عمرو ما كيقفز.</p>`;

  C.r5.sci.ary = R`<p><strong>السؤال:</strong> إلا ركبنا بزاف د les condensateurs واحد من بعد الآخر، شحال كتكون la capacité ديال المجموعة؟</p>
<p><strong>Le montage.</strong> $n$ condensateurs $C_1,\dots,C_n$ مركبين en série. كنقلبو على condensateur واحد $C_{eq}$ اللي، تحت نفس التوتر $U$، كيحمل نفس الشحنة.</p>
<div class="su-board"><div class="su-board-step" data-role="hyp"><p><strong>المشترك:</strong> نفس التيار كيدوز فكلهم، $i=i_1=\dots=i_n$. بداو فارغين، إذن كلهم عندهم <strong>نفس الشحنة</strong> $q$.</p></div>
<div class="su-board-step" data-role="hyp"><p><strong>اللي كيتجمع:</strong> التوترات، $U=U_1+\dots+U_n$، مع $U_k=\frac{q}{C_k}$</p></div>
<div class="su-board-step" data-role="step"><p>$\frac{q}{C_{eq}}=\sum_k\frac{q}{C_k}$، ونقسمو على $q$</p></div>
<div class="su-board-step" data-role="concl"><p>$$\frac{1}{C_{eq}}=\sum_k\frac{1}{C_k}$$</p></div></div>
<div class="su-key"><p>$C_{eq}$ أصغر من أصغر capacité. لجوج: $C_{eq}=\frac{C_1C_2}{C_1+C_2}$؛ لـ $n$ متشابهين: $C_{eq}=\frac Cn$.</p></div>
<aside class="su-focus" data-kind="obs"><p>التوتر كيتقسم بالعكس ديال les capacités: le condensateur الأصغر هو اللي كياخد التوتر الأكبر.</p></aside>`;
  C.r5.child.ary = R`<p>نركبو condensateurs en série، بحال إلا كنبعدو les armatures: كنزيدو طبقات ديال العازل وحدة فوق الأخرى. وكلما بعدو les armatures، كلما صغرات la capacité. على داكشي la capacité équivalente كت<em>نقص</em>.</p>
<p>Les électrons اللي كيخرجو من armature هوما بالضبط اللي كيوصلو للي من بعدها: كلشي كيحمل نفس الشحنة. وحيت $u=\frac qC$، الأصغر، اللي "كيعمر" بالزربة، كياخد أكبر طرف من التوتر.</p>`;

  C.r6.sci.ary = R`<p><strong>ودابا التركيب الآخر:</strong> $n$ condensateurs مركبين بين نفس جوج النقط (en parallèle).</p>
<div class="su-board"><div class="su-board-step" data-role="hyp"><p><strong>المشترك:</strong> التوتر، $U=U_1=\dots=U_n$</p></div>
<div class="su-board-step" data-role="hyp"><p><strong>اللي كيتجمع:</strong> التيارات، $i=i_1+\dots+i_n$، إذن الشحنات: $q_{eq}=\sum q_k$، مع $q_k=C_kU$</p></div>
<div class="su-board-step" data-role="step"><p>$C_{eq}\,U=\sum_k C_k\,U$، ونقسمو على $U$</p></div>
<div class="su-board-step" data-role="concl"><p>$$C_{eq}=\sum_k C_k$$</p></div></div>
<div class="su-key"><p>$C_{eq}$ أكبر من أكبر capacité: بحال إلا جمعنا المساحات ديال les armatures. وكل condensateur كيحمل شحنة متناسبة مع la capacité ديالو: $q_k=C_kU$.</p></div>
<aside class="su-focus" data-kind="exam"><p>باش ما تخلطش: <strong>Parallèle</strong>: نفس $U$، les capacités كيتجمعو. <strong>Série</strong>: نفس $q$، المقلوبات كيتجمعو. بالعكس ديال les résistances.</p></aside>`;
  C.r6.child.ary = R`<p>نركبو condensateurs en parallèle، بحال إلا حطينا بزاف د السطولة جنب بعضياتهم وعمرناهم لنفس العلو: بحال سطل واحد عريض بزاف. العروض (les capacités) كيتجمعو.</p>
<p>كاع السطولة عندهم نفس العلو د الما (نفس التوتر)، ولكن الأعرض فيهم هو اللي فيه أكثر ما (أكبر شحنة).</p>`;

  C.r7.sci.ary = R`<p><strong>دابا نزيدو résistance:</strong> شنو كيتبدل فالشحن؟</p>
<div class="su-def"><p><strong>Le dipôle RC</strong> هو التركيب en série ديال conducteur ohmique ديال résistance $R$ و condensateur ديال capacité $C$.</p></div>
<p><strong>L’échelon de tension.</strong> ثنائي قطب كيخضع لـ <strong>échelon montant</strong> إلا التوتر بين الطرفين ديالو دوز دقة وحدة من $0$ لقيمة ثابتة $E$ (فـ $t=0$ كنسدو على générateur ديال توتر مستمر). و l’échelon <strong>descendant</strong> كيدوز من $E$ لـ $0$.</p>
<p><strong>شنو كنشوفو فالشحن؟</strong> فـ l’oscilloscope، $u_c(t)$ فيها جوج régimes:</p>
<ul><li><strong>régime transitoire</strong>: $u_c$ كتطلع من $0$؛</li><li><strong>régime permanent</strong>: $u_c$ كتبقى تقريبا $E$؛ وعاد $i=0$.</li></ul>
<p><strong>الأدوات.</strong> Loi d’additivité: $E=u_c+u_R$. Loi d’Ohm (convention récepteur): $u_R=R\,i$. وحيت $u_R$ متناسبة مع $i$، نشوفو $u_R$ فـ l’oscilloscope بحال إلا شفنا التيار.</p>
<details class="su-think"><summary>شحال كيكون التيار غير من بعد ما نسدو، فـ $t=0$؟</summary><p>$u_c(0)=0$ (التوتر ديال le condensateur continu)، إذن $u_R=E$ و $i(0)=\frac ER$: التيار <em>كيقفز</em> من $0$ لـ $\frac ER$. وفالـ régime permanent: $u_c=E$، $u_R=0$، $i=0$.</p></details>
<aside class="su-focus" data-kind="obs"><p>$u_c$ ما كتقفزش، ولكن $i$ كيقفز. ما تخلطش بين جوج.</p></aside>`;
  C.r7.child.ary = R`<p>دابا كنعمرو السطل من تيو ضيق (la résistance). فالبداية السطل خاوي: والو ما كيقاوم الما، والصبيب فالأقصى. كلما طلع العلو، كلما "دفع" الما اللي جاي: الصبيب كينقص.</p>
<p>ملي العلو ديال السطل كيوصل للعلو ديال الخزان ($u_c=E$)، الما ما بقاش كيجري: هادا le régime permanent. والوقت اللي العلو مازال طالع فيه هو le régime transitoire. التيو الضيق ما كيبدلش العلو النهائي، غير كيخلي العمارة بطيئة.</p>`;
})();
