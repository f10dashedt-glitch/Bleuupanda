/* Transmission de puissance: Moroccan Darija (ary) explanations, concepts t1 to t7.
   A Moroccan teacher's voice, French technical terms kept; same content and results as the
   French page of each concept. Uses the teaching components labelled by suites/app.js. */
(function () {
  'use strict';
  const C = window.SUITES.concepts, R = String.raw;

  C.t1.sci.ary = R`<p>أي ماكينة كتعطي حركة مفيدة كتكون منظمة على شكل <strong>chaîne de puissance</strong>: تلاتة ديال البلوكات، ونفس الطاقة كدوز فيهم من اليسار لليمين.</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>Moteur</th><th>Transmission</th><th>Récepteur</th></tr></thead>
<tbody><tr><td>كيعطي $P_e=C_m\,\omega_m$</td><td>كتبدل السرعة والجهد: rapport $r$ و rendement $\eta$</td><td>كياخد $P_s=C_s\,\omega_s$ (دوران) ولا $P_s=F_s\,V_s$ (translation)</td></tr></tbody></table></div>
<p><strong>علاش الـ transmission؟</strong> الموتور الكهربائي كيدور بالزربة (غالبا $1500$ tr/min) ولكن الـ couple ديالو صغير. أما الـ récepteur (tambour ديال treuil، رويضة، convoyeur) غالبا خاصو يدور بشوية وبـ couple كبير. الـ transmission (engrenages، poulies-courroie، vis…) هي اللي كدير هاد التحويل.</p>
<div class="su-def"><p><strong>Les pertes.</strong> جزء من الـ puissance كيولي سخانة (frottements، تضاربات بين السنان). الـ puissance اللي ضاعت هي
$$P_p=P_e-P_s=(1-\eta)\,P_e .$$</p></div>
<aside class="su-focus" data-kind="obs"><p>الـ transmission ما كتصنعش puissance: كتنقلها وكتبدل شكلها (سرعة مقابل جهد) وكتضيع منها شوية فالطريق. إذن ديما $P_s\le P_e$.</p></aside>
<details class="su-think"><summary>علاش ما نركبوش الموتور نيشان على الـ tambour؟</summary><p>حيت الـ tambour غادي يدور بـ $1500$ tr/min وبالـ couple الصغير ديال الموتور: الحمولة غادي تطلع بزربة بزاف، ولا ما تطلعش كاع إلا كان الـ couple ما كافيش. الـ réducteur كيبدل السرعة بالـ couple.</p></details>`;
  C.t1.child.ary = R`<p>فكر فالبشكليط. رجليك هما <strong>الموتور</strong>، الشينة والبينيونات هما <strong>الـ transmission</strong>، والرويضة اللورانية هي <strong>الـ récepteur</strong>.</p>
<p>فالطلعة كتحط البلاطو الصغير: كتبيدالي بالزربة، الرويضة كتدور بشوية، ولكن كتدفع بالجهد. هادا بالضبط اللي كيدير الـ réducteur: سرعة قل، جهد كثر.</p>
<p>والشينة كتحك شوية وكتسخن: جزء من الجهد ديالك كيضيع. اللي كيوصل للرويضة ديما قل شوية من اللي عطاوه رجليك. هاد «القل» هو الـ pertes $P_p$.</p>`;

  C.t2.sci.ary = R`<p>جوج سرعات كيوصفو الحركة ديال شي قطعة:</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>المقدار</th><th>الرمز</th><th>الوحدة</th></tr></thead>
<tbody><tr><td>vitesse linéaire ديال نقطة</td><td>$V=\frac{d}{\Delta t}$</td><td>m/s</td></tr>
<tr><td>vitesse angulaire</td><td>$\omega$</td><td>rad/s</td></tr>
<tr><td>fréquence de rotation</td><td>$N$</td><td>tr/min</td></tr></tbody></table></div>
<div class="su-key"><p><strong>العلاقة بين $N$ و $\omega$.</strong> دورة وحدة فيها $2\pi$ rad والدقيقة فيها $60$ s:
$$\omega=\frac{2\pi N}{60}=\frac{\pi N}{30}\qquad\Longleftrightarrow\qquad N=\frac{30\,\omega}{\pi}.$$</p></div>
<div class="su-key"><p><strong>العلاقة بين الدوران والـ translation.</strong> نقطة بعيدة بـ $R$ على l’axe عندها سرعة
$$V=R\,\omega,\qquad R=\frac{D}{2}\ \text{بالمتر},\ \omega\ \text{بـ rad/s}.$$</p></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">مثال: موتور كيدور بـ $N=1500$ tr/min.</div>
<div class="su-board-step" data-role="step">$\omega=\frac{\pi\times1500}{30}=50\pi$</div>
<div class="su-board-step" data-role="result">$\omega\approx157{,}1$ rad/s</div></div>
<aside class="su-focus" data-kind="mistake"><p>الصيغ $V=R\omega$ و $P=C\omega$ خاصهم $\omega$ بـ <strong>rad/s</strong> و $R$ بـ <strong>المتر</strong>. إلا عطاوك tr/min ولا قطر بـ mm، حول هوما اللولين.</p></aside>`;
  C.t2.child.ary = R`<p>فالمانيج، كاع الدراري كيديرو نفس عدد الدورات فالدقيقة: هادا هو $N$. ولكن اللي جالس فالطرف كيدور فدائرة كبيرة، واللي فالوسط فدائرة صغيرونة: اللول كيمشي بالزربة كثر. هادي هي $V=R\omega$: كلما بعدتي على l’axe ($R$ كبير)، كلما زربتي.</p>
<p>$\omega$ هي «شحال من زاوية فالثانية». باش تلقاها من الدورات فالدقيقة: الدورة هي $2\pi$، والدقيقة هي $60$ ثانية. إذن $\omega=\frac{2\pi N}{60}$، اللي كنبسطوها لـ $\frac{\pi N}{30}$.</p>`;

  C.t3.sci.ary = R`<p>الـ puissance mécanique كتحسب على حساب نوع الحركة:</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>الحركة</th><th>Puissance</th><th>صيغ مشتقة</th></tr></thead>
<tbody><tr><td>translation</td><td>$P=F\cdot V$</td><td>$F=\frac{P}{V}$، $V=\frac{P}{F}$</td></tr>
<tr><td>rotation</td><td>$P=C\cdot\omega$</td><td>$C=\frac{P}{\omega}$، $\omega=\frac{P}{C}$</td></tr></tbody></table></div>
<p>الوحدات: $P$ بـ W، $F$ بـ N، $V$ بـ m/s، $C$ بـ N·m، $\omega$ بـ rad/s.</p>
<div class="su-def"><p><strong>Couple و force.</strong> قوة $F$ مماسية لرويضة شعاعها $R$ كتعطي couple
$$C=F\cdot R\qquad\Longrightarrow\qquad F=\frac{C}{R},\quad R=\frac{C}{F}.$$</p></div>
<div class="su-key"><p><strong>Roue dentée.</strong> الـ rayon primitif هو $R=\frac{d}{2}=\frac{mZ}{2}$، إذن $C=F\cdot\frac{mZ}{2}$.</p></div>
<aside class="su-focus" data-kind="cond"><p>الـ module $m$ والقطر $d$ كيكونو بـ <strong>mm</strong>: حولهم للمتر قبل ما تحسب couple بـ N·m.</p></aside>
<details class="su-think"><summary>كيفاش نتأكد بلي ما قلبتش الصيغة؟</summary><p>بالوحدات: N·m $\times$ rad/s كتعطي W، إذن $P=C\omega$؛ و W $\div$ rad/s كتعطي N·m، إذن $C=\frac{P}{\omega}$. الصيغة اللي كتعطي وحدة غالطة راها غالطة.</p></details>`;
  C.t3.child.ary = R`<p>باش تحل écrou مزيّر، كتاخد كلي طويلة: بنفس الجهد ديال يدك، الذراع الطويل كيدور بالجهد كثر. هادا هو الـ couple: $C=F\times R$، القوة مضروبة فطول الذراع.</p>
<p>الـ puissance هي «شحال من خدمة فالثانية». تدفع بالجهد وبشوية، ولا تدفع بشوية وبالزربة، يقدرو يعطيو نفس الـ puissance: $P=F\times V$ ملي كيتقدم، $P=C\times\omega$ ملي كيدور.</p>`;

  C.t4.sci.ary = R`<div class="su-def"><p><strong>التعريف.</strong> الـ rendement ديال شي عنصر هو النسبة بين الـ puissance اللي كيعطي واللي كياخد:
$$\eta=\frac{P_s}{P_e}< 1,\qquad P_s=\eta\,P_e,\qquad P_e=\frac{P_s}{\eta}.$$
عدد <strong>بلا وحدة</strong>، بين $0$ و $1$.</p></div>
<div class="su-key"><p><strong>بزاف ديال الطوابق en série.</strong> الخروج ديال طابق هو الدخول ديال اللي موراه؛ كل طابق كيحتفظ بجزء من الـ puissance، إذن الـ rendements <strong>كيتضربو</strong>:
$$\eta_g=\eta_1\times\eta_2\times\cdots\times\eta_n .$$</p></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">جوج طوابق: $\eta_1=0{,}9$ و $\eta_2=0{,}8$، $P_e=1000$ W.</div>
<div class="su-board-step" data-role="step">من بعد الطابق 1: $0{,}9\times1000=900$ W. من بعد الطابق 2: $0{,}8\times900=720$ W.</div>
<div class="su-board-step" data-role="result">$\eta_g=0{,}9\times0{,}8=0{,}72$ و $P_s=720$ W.</div></div>
<aside class="su-focus" data-kind="mistake"><p>الـ rendements عمرهم ما كيتجمعو. والنسبة المئوية كتكتب décimal: $90\,\%$ كتولي $0{,}9$.</p></aside>
<p>Pertes: $P_p=(1-\eta)\,P_e$. كلما زادو الطوابق، كلما نقص الـ rendement global.</p>`;
  C.t4.child.ary = R`<p>تخيل سطل ديال الما كيقطر شوية، وكتدوزو من يد ليد. اللول كيحتفظ بـ $90\,\%$ ديال الما، والتاني بـ $80\,\%$ من داكشي اللي وصلو. فاللخر ما كيبقاش $90+80$، كيبقى $80\,\%$ من $90\,\%$: يعني $72\,\%$ من الما اللي كان فاللول.</p>
<p>الـ rendement هو هاد النسبة اللي كتوصل للخر. ديما صغر من $1$، وكل يد جديدة كتنقص المجموع كثر: لهادا كنضربو.</p>`;

  C.t5.sci.ary = R`<div class="su-def"><p><strong>التعريف.</strong> الـ rapport de transmission كيقارن سرعة الخروج مع سرعة الدخول:
$$r=\frac{N_s}{N_e}=\frac{\omega_s}{\omega_e}.$$</p></div>
<div class="su-key"><p><strong>لزوج ديال الرويضات</strong> (ولا poulies)، النقط اللي متلاقيين عندهم نفس السرعة $V=R_e\omega_e=R_s\omega_s$. ومنها
$$r=\frac{Z_e}{Z_s}=\frac{D_e}{D_s}=\frac{R_e}{R_s}.$$
السرعات كتقرا «sortie على entrée»، والسنان والأقطار «entrée على sortie».</p></div>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>$r< 1$</th><th>$r=1$</th><th>$r>1$</th></tr></thead>
<tbody><tr><td><strong>réducteur</strong>: الخروج كيدور بشوية</td><td>السرعة كتبقى هي هي</td><td><strong>multiplicateur</strong>: الخروج كيدور بالزربة</td></tr></tbody></table></div>
<p>صيغ مفيدة: $N_s=r\,N_e$، $N_e=\frac{N_s}{r}$، $Z_e=r\,Z_s$، $Z_s=\frac{Z_e}{r}$.</p>
<aside class="su-focus" data-kind="obs"><p>رويضة صغيرة menante (سنان قلال) كتدور رويضة كبيرة كتعطي $r< 1$: هادا réducteur.</p></aside>`;
  C.t5.child.ary = R`<p>رويضة صغيرة فيها $20$ سنة متشابكة مع رويضة كبيرة فيها $60$ سنة. كل مرة الصغيرة كدير دورة، كتدفع $20$ سنة من الكبيرة. والكبيرة خاصها $60$ سنة باش دير دورة: إذن دارت غير تلت دورة.</p>
<p>يعني الكبيرة كتدور $3$ مرات بشوية: $r=\frac{20}{60}=\frac13$. نقصنا السرعة، هادا réducteur. ولو كانت الكبيرة هي اللي كتدور الصغيرة، كيكون العكس: الصغيرة كتدور $3$ مرات بالزربة.</p>`;

  C.t6.sci.ary = R`<div class="su-key"><p><strong>بزاف ديال الطوابق.</strong> الخروج ديال طابق كيدور اللي موراه، إذن الـ rapports <strong>كيتضربو</strong>:
$$r_g=r_1\times r_2\times\cdots\times r_n=\frac{\prod Z_{\text{menantes}}}{\prod Z_{\text{menées}}}.$$</p></div>
<div class="su-key"><p><strong>Sens de rotation.</strong> كل contact <strong>extérieur</strong> كيقلب الاتجاه؛ والـ contact <strong>intérieur</strong> (pignon وسط couronne) كيحافظ عليه. مع $n$ عدد الـ contacts extérieurs:
$$r_g=(-1)^n\,\frac{\prod Z_{\text{menantes}}}{\prod Z_{\text{menées}}}.$$
$r_g>0$: نفس اتجاه الدخول؛ $r_g< 0$: الاتجاه المعاكس.</p></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">جوج طوابق extérieurs: $Z_1=20$ كيدور $Z_2=40$؛ $Z_3=15$ (على نفس l’arbre ديال $Z_2$) كيدور $Z_4=45$.</div>
<div class="su-board-step" data-role="step">Menantes: $20\times15=300$. Menées: $40\times45=1800$.</div>
<div class="su-board-step" data-role="result">$r_g=(-1)^2\,\frac{300}{1800}=+\frac16$: نفس الاتجاه، ست مرات بشوية.</div></div>
<aside class="su-focus" data-kind="obs"><p><strong>Roue intermédiaire</strong> («parasite»): رويضة menée ومن بعد menante كتبان فوق وتحت فالكسر، إذن ما كتبدلش $r$؛ غير كتزيد contact، يعني كتقلب الاتجاه.</p></aside>
<aside class="su-focus" data-kind="cond"><p>الإشارة كتصلح غير للاتجاه. باش تحسب $N_s$ ولا $C_s$، خدم بالقيمة الموجبة ديال $r_g$.</p></aside>`;
  C.t6.child.ary = R`<p>حط جوج دريال على الطبلة، الطرف مع الطرف، ودور واحد: التاني كيدور فالاتجاه المعاكس. زيد درهم تالت: كيرجع لنفس اتجاه اللول. فكل contact من برا، الاتجاه كيتقلب: هادا هو $(-1)^n$.</p>
<p>بالنسبة للسرعة، كل طابق كينقص (ولا كيزيد) فدورو. إلا اللول قسم السرعة على $2$ والتاني على $3$، فالمجموع قسمنا على $2\times3=6$. الـ rapports كيتضربو، بحال تخفيضات ورا بعضياتهم.</p>`;

  C.t7.sci.ary = R`<p>الـ rapport $r$ كيأثر على السرعة، والـ rendement $\eta$ على الـ puissance. والـ couple de sortie كنستنتجوه من الجوج.</p>
<div class="su-board"><div class="su-board-step" data-role="hyp">عارفين: $P_s=\eta\,P_e$ و $\omega_s=r\,\omega_e$.</div>
<div class="su-board-step" data-role="step">$C_s=\frac{P_s}{\omega_s}=\frac{\eta\,P_e}{r\,\omega_e}$</div>
<div class="su-board-step" data-role="step">و $\frac{P_e}{\omega_e}=C_e$.</div>
<div class="su-board-step" data-role="result">$C_s=\frac{\eta\,C_e}{r}$</div></div>
<div class="su-key"><p><strong>النتيجة.</strong> فالـ réducteur ($r< 1$)، $\frac{1}{r}>1$: الـ couple de sortie <strong>كبر</strong> من الـ couple d’entrée. كنخسرو السرعة وكنربحو الـ couple. والـ multiplicateur كيدير العكس.</p></div>
<aside class="su-focus" data-kind="mistake"><p>«Réducteur» معناها réducteur <em>ديال السرعة</em>. كيضرب الـ couple (مع الـ rendement)؛ أما الـ puissance فديما كتنقص شوية.</p></aside>
<details class="su-think"><summary>مع $\eta=1$، شنو كيولي $C_s\,\omega_s$؟</summary><p>$C_s\omega_s=\frac{C_e}{r}\times r\omega_e=C_e\omega_e$: الـ puissance محفوظة. الـ réducteur غير بدل السرعة بالـ couple.</p></details>`;
  C.t7.child.ary = R`<p>ملي كتطلع عقبة بالبشكليط بالبلاطو الصغير، رجليك كيدورو بالزربة ولكن الرويضة كتقدم بشوية. فالمقابل، الرويضة كتدفع بالجهد بزاف: كتطلع بلا ما تعيا.</p>
<p>هادي بيعة وشرية: الـ puissance (قوة × سرعة) كتبقى تقريبا هي هي. إلا السرعة تقسمات على $5$، القوة كتضرب تقريبا فـ $5$. «تقريبا» حيت الشينة كتاخد شوية لراسها: هادا هو $\eta$.</p>`;
})();
