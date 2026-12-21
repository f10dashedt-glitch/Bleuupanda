/* Transmission de puissance: Moroccan Darija (ary) explanations, concepts t8 to t13.
   A Moroccan teacher's voice, French technical terms kept; same content and results as the
   French page of each concept. Uses the teaching components labelled by suites/app.js. */
(function () {
  'use strict';
  const C = window.SUITES.concepts, R = String.raw;

  C.t8.sci.ary = R`<p>الـ roue dentée كتعرف بجوج أعداد: الـ <strong>module</strong> $m$ (بـ mm، هو اللي كيحدد قياس السنان) و<strong>عدد السنان</strong> $Z$. كلشي آخر كيتستنتج منهم.</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>المقدار</th><th>الصيغة</th></tr></thead>
<tbody><tr><td>diamètre primitif</td><td>$d=m\,Z$</td></tr>
<tr><td>pas (المسافة بين جوج سنان على الدائرة الابتدائية)</td><td>$p=\pi\,m$</td></tr>
<tr><td>saillie (فوق الدائرة الابتدائية)</td><td>$h_a=m$</td></tr>
<tr><td>creux (تحتها)</td><td>$h_f=1{,}25\,m$</td></tr>
<tr><td>hauteur de dent</td><td>$h=h_a+h_f=2{,}25\,m$</td></tr>
<tr><td>diamètre de tête</td><td>$d_a=d+2m$</td></tr>
<tr><td>diamètre de pied</td><td>$d_f=d-2{,}5\,m$</td></tr></tbody></table></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">مثال: $m=2$ mm، $Z=20$.</div>
<div class="su-board-step" data-role="step">$d=2\times20=40$ mm؛ $p=2\pi\approx6{,}28$ mm.</div>
<div class="su-board-step" data-role="result">$d_a=44$ mm؛ $d_f=35$ mm؛ $h=4{,}5$ mm.</div></div>
<aside class="su-focus" data-kind="cond"><p><strong>Condition d’engrènement.</strong> جوج رويضات ما يتشابكوش حتى يكون عندهم <strong>نفس الـ module</strong>: ساعتها السنان ديالهم عندهم نفس القياس ونفس الـ pas.</p></aside>
<details class="su-think"><summary>علاش الـ creux كبر من الـ saillie؟</summary><p>باش يبقى jeu: راس السنة ($h_a=m$) ما خاصوش يقيس قاع الـ creux ديال الرويضة الأخرى ($h_f=1{,}25m$). كيبقى $0{,}25m$ ديال jeu فالقاع.</p></details>`;
  C.t8.child.ary = R`<p>الـ module هو «النمرة» ديال السنان. جوج رويضات ما يتشابكوش حتى تكون السنان ديالهم بنفس النمرة، بحال جوج fermetures éclair خاصهم نفس الدرجات.</p>
<p>ملي كتختار النمرة، كلما كثرو السنان كلما كبرات الرويضة: $d=m\times Z$. رويضة فيها $20$ سنة بنمرة $2$ عندها قطر $40$ mm؛ وبـ $60$ سنة من نفس النمرة كتولي $120$ mm.</p>`;

  C.t9.sci.ary = R`<p>الـ <strong>entraxe</strong> $a$ هو المسافة بين l’axe ديال الرويضة الأولى والتانية. الدوائر الابتدائية كيتماسو، إذن $a$ كنلقاوه من الـ rayons primitifs.</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>Contact</th><th>Entraxe</th></tr></thead>
<tbody><tr><td>extérieur (جوج رويضات حدا بعضياتهم)</td><td>$a=\frac{d_1+d_2}{2}=\frac{m(Z_1+Z_2)}{2}$</td></tr>
<tr><td>intérieur (pignon وسط couronne)</td><td>$a=\frac{d_2-d_1}{2}=\frac{m(Z_2-Z_1)}{2}$</td></tr></tbody></table></div>
<div class="su-key"><p><strong>نلقاو $Z_1$ و $Z_2$</strong> إلا عرفنا $a$ و $m$ و $r=\frac{Z_1}{Z_2}$ ($Z_1$ هو الـ pignon menant): كنعوضو $Z_1=rZ_2$ فالـ entraxe.
$$\text{extérieur: }Z_2=\frac{2a}{m(1+r)}\qquad\text{intérieur: }Z_2=\frac{2a}{m(1-r)}\qquad\text{ومن بعد }Z_1=rZ_2 .$$</p></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">مثال: $m=2$، $Z_1=20$، $Z_2=60$، contact extérieur.</div>
<div class="su-board-step" data-role="step">$d_1=40$ mm، $d_2=120$ mm.</div>
<div class="su-board-step" data-role="result">$a=\frac{40+120}{2}=80$ mm و $r=\frac{20}{60}=\frac13$.</div></div>
<aside class="su-focus" data-kind="mistake"><p>عدد السنان ديما <strong>عدد صحيح</strong>. إلا الحساب عطاك $44{,}4$، المعطيات ($a$، $m$، $r$) ما متوافقينش: ما تقدرش تقرب بلا ما تبدل الـ entraxe.</p></aside>`;
  C.t9.child.ary = R`<p>حط جوج طباسل دايرين حدا بعضياتهم، الطرف مع الطرف. المسافة بين الوسط ديالهم هي الشعاع ديال اللول زايد الشعاع ديال التاني: هادا هو الـ entraxe extérieur.</p>
<p>دابا حط طبسيل صغير <em>وسط</em> طبسيل كبير، لاصق مع الطرف. المسافة بين الوسطين كتولي الشعاع الكبير <em>ناقص</em> الصغير. لهادا الـ entraxe intérieur فيه «ناقص».</p>`;

  C.t10.sci.ary = R`<p>الاختيار ديال الـ engrenage كيتعلق قبل كلشي بـ <strong>البلاصة ديال les axes</strong> ديال الدخول والخروج.</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>النوع</th><th>Axes</th><th>شنو خاصك تعقل</th></tr></thead>
<tbody><tr><td>cylindrique à denture droite</td><td>parallèles</td><td>الاتجاه كيتقلب؛ الأكثر استعمالا والأرخص؛ ما فيهش effort axial</td></tr>
<tr><td>cylindrique hélicoïdal</td><td>parallèles</td><td>الاتجاه كيتقلب؛ contact progressif، إذن صداع قل؛ كيعطي effort axial</td></tr>
<tr><td>à contact intérieur</td><td>parallèles</td><td>نفس الاتجاه؛ pignon وسط couronne؛ compact</td></tr>
<tr><td>conique</td><td>concourants (غالبا $90°$)</td><td>réglage: خاص الرؤوس ديال les cônes يتلاقاو</td></tr>
<tr><td>pignon-crémaillère</td><td>—</td><td>كيحول rotation ↔ translation</td></tr>
<tr><td>roue et vis sans fin</td><td>orthogonaux non concourants</td><td>réduction كبيرة بزاف، $r=\frac{Z_{\text{vis}}}{Z_{\text{roue}}}$ ($Z_{\text{vis}}$ = عدد الـ filets)؛ غالبا irréversible</td></tr></tbody></table></div>
<aside class="su-focus" data-kind="obs"><p><strong>Irréversible</strong> معناها الرويضة ما تقدرش تدور الـ vis: الحمولة المعلقة ما كترجعش تهبط الـ treuil ملي كيوقف الموتور. هادي سلامة.</p></aside>
<div class="su-def"><p><strong>Synchroniseur</strong> (boîte de vitesses): قبل ما يربط جوج arbres كيدورو، كيسوي السرعات ديالهم بالاحتكاك، ومن بعد الـ crabots كيربطوهم (crabotage) بلا ضربة.</p></div>`;
  C.t10.child.ary = R`<p>كل engrenage كيجاوب على سؤال واحد: «فين كاينين جوج arbres؟».</p>
<p>حدا بعضياتهم ومتوازيين؟ جوج رويضات عاديين (droites، ولا hélicoïdales إلا بغيتي صداع قل). كيتقاطعو وكيتقاسو، بحال جوج يدين ديال équerre؟ رويضات coniques. كيتقاطعو بلا ما يتقاسو؟ vis sans fin: دورة وحدة ديال الـ vis كتقدم الرويضة بسنة وحدة، ومن هنا réduction كبيرة بزاف.</p>
<p>وباش تدوز من دوران لحركة فخط مستقيم، بحال الـ direction ديال الطوموبيل: pignon كيتدحرج على crémaillère.</p>`;

  C.t11.sci.ary = R`<p>بزاف ديال الـ récepteurs كيتحركو فخط مستقيم (table ديال ماكينة، piston، باب). كاينين mécanismes كيحولو الدوران لـ translation. $n$ هو عدد الدورات، $N$ الـ fréquence بـ tr/min، و $C$ هي الـ course (المسافة).</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>Mécanisme</th><th>Course</th><th>Vitesse</th></tr></thead>
<tbody><tr><td>vis-écrou ($p$ = pas réel، mm)</td><td>$C=n\cdot p$</td><td>$V=N\cdot p$</td></tr>
<tr><td>pignon-crémaillère</td><td>$C=n\,\pi\,m\,Z$</td><td>$V=N\,\pi\,m\,Z$</td></tr>
<tr><td>excentrique (came)</td><td>$C=2e$</td><td>—</td></tr>
<tr><td>bielle-manivelle</td><td>$C=2R_{\text{manivelle}}$</td><td>—</td></tr></tbody></table></div>
<p>فالـ pignon-crémaillère، دورة وحدة كتقدم الـ crémaillère بالـ périmètre primitif $\pi d=\pi mZ$؛ ونقدرو نكتبو حتى $V=R\,\omega$ مع $R=\frac{mZ}{2}$.</p>
<div class="su-key"><p><strong>Pompe à piston</strong> (bielle-manivelle): فكل دورة، الـ piston كيمسح الحجم $C\times\pi R_{\text{piston}}^2$، إذن الـ débit هو $Q=N\cdot C\cdot\pi R_{\text{piston}}^2$.</p></div>
<aside class="su-focus" data-kind="cond"><p>مع $N$ بـ tr/min والأطوال بـ mm، $V=N\cdot p$ كتخرج بـ mm/min. باش تدوز لـ m/s، قسم على $60\,000$ ($1000$ ديال mm و $60$ ديال الدقايق).</p></aside>`;
  C.t11.child.ary = R`<p>الـ tire-bouchon هو vis: كل دورة كيهبط بـ pas وحد فالبوشون. عشر دورات، عشر pas: $C=n\times p$.</p>
<p>الـ pignon-crémaillère هو رويضة بالسنان كتتدحرج على مسطرة بالسنان، بحال رويضة البشكليط فالأرض: دورة وحدة كتقدم بـ périmètre، $\pi\times d$.</p>
<p>الـ bielle-manivelle هي رجلك على البيدالة: الرجل كتدور، ولكن الركبة كتطلع وتهبط. الـ course كاملة هي جوج مرات الطول ديال الـ manivelle، من أعلى نقطة لأسفل نقطة.</p>`;

  C.t12.sci.ary = R`<p>باش نربطو جوج قطع (مثلا نثبتو roue dentée على l’arbre ديالها)، كنوصفو الـ liaison بـ <strong>خمسة ديال المعايير</strong>، وكل واحد فيه جوج حالات:</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>المعيار</th><th>الجوج حالات</th></tr></thead>
<tbody><tr><td>complète / partielle</td><td>حتى حركة ما ممكنة / شي حركات باقيين ممكنين</td></tr>
<tr><td>rigide / élastique</td><td>ما كاين تشوه / كاين عنصر élastique (ressort، كاوتشو) فالوسط</td></tr>
<tr><td>démontable / indémontable</td><td>كنفرقو بلا ما نخسرو والو / خاص نخسرو شي قطعة</td></tr>
<tr><td>par adhérence / par obstacle</td><td>الاحتكاك (serrage) كيمنع الزلق / شكل كيبلوكي الحركة</td></tr>
<tr><td>directe / indirecte</td><td>جوج قطع كافيين / خاص عنصر وسيط</td></tr></tbody></table></div>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th></th><th>Démontable</th><th>Indémontable</th></tr></thead>
<tbody><tr><td><strong>Adhérence</strong></td><td>vis، écrou، boulon، goujon، pincement، tampon tangent (indirecte)؛ ajustement incertain (directe)</td><td>collage، agrafage، rivetage à chaud (indirecte)؛ ajustement serré، frettage، sertissage (directe)</td></tr>
<tr><td><strong>Obstacle</strong></td><td>clavette، goupille (indirecte)؛ cannelures، formes spéciales (directe)</td><td>soudage، rivetage à froid (indirecte)</td></tr></tbody></table></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">مثال: جوج plaques مجموعين بـ boulon.</div>
<div class="su-board-step" data-role="step">حتى حركة ما بقات: complète. ما كاين حتى عنصر élastique: rigide. كنحلو البولون: démontable.</div>
<div class="su-board-step" data-role="step">الـ serrage هو اللي كيمنع الزلق: par adhérence. الـ boulon قطعة زايدة: indirecte.</div>
<div class="su-board-step" data-role="concl">Liaison complète، rigide، démontable، par adhérence، indirecte.</div></div>
<aside class="su-focus" data-kind="exam"><p>الطريقة اللي كيتسناو منك: عطي <strong>الخمسة</strong> ديال المعايير، واحد بواحد، مع تبرير قصير.</p></aside>`;
  C.t12.child.ary = R`<p>باش تعرف الـ liaison، سول راسك خمسة ديال الأسئلة، بحال شي détective.</p>
<p>واش باقي كيتحرك شوية؟ (complète ولا partielle) واش كاين ressort ولا كاوتشو؟ (rigide ولا élastique) واش نقدر نفكو بلا ما نهرس والو؟ (démontable ولا لا) واش الزيار هو اللي شاد، ولا شي شكل كيبلوكي بحال الساروت فالقفل؟ (adhérence ولا obstacle) واش خاص قطعة زايدة بحال vis، ولا جوج قطع شادين بوحدهم؟ (indirecte ولا directe)</p>
<p>رفّ مفيسي فالحيط: ما بقاش كيتحرك، rigide، نقدر نحل الـ vis، الزيار هو اللي شاد، وخاص الـ vis.</p>`;

  C.t13.sci.ary = R`<p>أي دراسة ديال chaîne de transmission كتبع نفس الخمسة ديال المراحل، بهاد الترتيب:</p>
<div class="su-board"><div class="su-board-step" data-role="hyp">1. الدخول: $P_e$ و $N_e$، ومن بعد $\omega_e=\frac{\pi N_e}{30}$ (و $C_e=\frac{P_e}{\omega_e}$).</div>
<div class="su-board-step" data-role="step">2. Rapport: $r_g=\prod r_i$، ومن بعد $N_s=r_g\,N_e$ و $\omega_s=r_g\,\omega_e$.</div>
<div class="su-board-step" data-role="step">3. Rendement: $\eta_g=\prod\eta_i$، ومن بعد $P_s=\eta_g\,P_e$.</div>
<div class="su-board-step" data-role="step">4. Couple: $C_s=\frac{P_s}{\omega_s}=\frac{\eta_g\,C_e}{r_g}$.</div>
<div class="su-board-step" data-role="result">5. الخروج: $V=R\,\omega_s$، ولا الصيغ ديال transformation de mouvement.</div></div>
<div class="su-key"><p><strong>المثال ديال البوسطير.</strong> موتور $1{,}5$ kW بـ $1500$ tr/min، $r=\frac15$، $\eta=0{,}9$:
$\omega_e\approx157{,}1$ rad/s؛ $C_e\approx9{,}55$ N·m؛ $N_s=300$ tr/min؛ $\omega_s\approx31{,}4$ rad/s؛ $P_s=1350$ W؛ $C_s\approx43{,}0$ N·m.</p></div>
<aside class="su-focus" data-kind="mistake"><p>تلاتة ديال التحويلات خاصك ديرهم <strong>ديما</strong>: tr/min → rad/s، mm → m، % → décimal.</p></aside>
<details class="su-think"><summary>واش نقدرو نتأكدو من $C_s$ بجوج طرق؟</summary><p>إيه: $\frac{P_s}{\omega_s}=\frac{1350}{31{,}42}\approx43{,}0$ و $\frac{\eta C_e}{r}=0{,}9\times9{,}55\times5\approx43{,}0$ N·m. إلا ما تلاقاوش، راه كاين غلط.</p></details>`;
  C.t13.child.ary = R`<p>هادي وصفة فخمسة ديال المراحل، ديما هي هي. اللول كنشوفو شنو داخل (شحال من puissance، وبأي سرعة) وكنحطو السرعة بالوحدة الصحيحة. من بعد كنتبعو السرعة عبر الرويضات (الـ rapport). من بعد كنتبعو الـ puissance، اللي كتضيع منها شوية فكل طابق (الـ rendement). بالسرعة والـ puissance ديال الخروج كنلقاو الـ couple. وفاللخر كنشوفو شنو كيدير الـ récepteur: كيدور، ولا كيتقدم.</p>`;
})();
