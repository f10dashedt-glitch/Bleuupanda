/* Circuit RLC · Moroccan Darija (ary) explanations: same results as the French page, French scientific terms kept. */
(function (S) {
  const C = S.concepts, R = String.raw;
  const D = (id, sci, child) => { C[id].sci.ary = sci; C[id].child.ary = child; };

  D('o1', R`${S.fig('montage', 'K ف (1): le condensateur كيتشارجا. K ف (2): كيتفرغ ف la bobine.')}
<p><strong>جوج مراحل.</strong> K ف (1): le générateur كيشارجي le condensateur، $u_C=E$. ف $t=0$ كنحولو K ل (2): le générateur <strong>خرج من le circuit</strong>.</p>
<div class="su-def"><p><strong>Oscillations libres.</strong> le condensateur كيتفرغ ف la bobine. $u_C(t)$ كيبدل la signe ديالو شي مرات. <strong>Libres</strong>: ما كاين حتى source من بعد $t=0$. <strong>Amorties</strong>: إلا كانت la résistance ماشي $0$.</p></div>
<ul><li>الطاقة الوحيدة اللي عندنا: $E_0=\frac12CE^2$.</li><li>la résistance الكاملة: $R=r+r'$، ما تنساش la bobine.</li><li>ف $t=0^+$: $u_C=E$ و $i=0$، حيت la bobine ما كتخليش le courant ينقز.</li></ul>
<aside class="su-focus" data-kind="cond"><p>ف الدرس كامل: convention récepteur و $i=\frac{dq}{dt}$.</p></aside>`, R`<p>تخيل <strong>أرجوحة</strong>. كتجبدها وكتطلقها: هادا هو le condensateur مشارجي. لتحت عندها السرعة: هادي هي la bobine بالكوران ديالها. ومن بعد كتطلع للجهة لخرى.</p><p>حتى واحد ما كيدفعها: les oscillations libres. الهوا كينقصها: la résistance.</p>`);
  D('o2', R`<p>كنخليو $L$ و $C$ هما هما، وكنبدلو غير $R$.</p>${S.fig('regimes', 'تلاتة ديال les valeurs ديال $R$.')}
<div class="su-key"><ul><li><strong>Périodique</strong> ($R=0$): l'amplitude ثابتة، la période هي $T_0$.</li><li><strong>Pseudo-périodique</strong> ($R$ صغيرة): l'amplitude كتنقص. الوقت بين جوج maximums متتابعين هو <strong>la pseudo-période</strong> $T$، و $T\approx T_0$ إلا كان l'amortissement ضعيف.</li><li><strong>Apériodique</strong> ($R$ كبيرة): $u_C$ كترجع ل $0$ بلا ما تذبذب.</li></ul></div>
<aside class="su-focus" data-kind="mistake"><p>شوف l'unité ديال l'axe <strong>قبل</strong> ما تقرا. وقيس بزاف ديال les pseudo-périodes وقسم.</p></aside>`, R`<p>الأرجوحة: بلا frottement كتبقى ديما كيف كيف. ف الهوا كتنقص شوية بشوية ولكن بنفس الإيقاع. ف العسل كتهبط وكتوقف.</p>`);
  D('o3', R`<p>K ف (2)، convention récepteur، $R=r+r'$.</p><ol><li><strong>Additivité des tensions:</strong> $u_L+u_R+u_C=0$، ما كاينش générateur.</li><li>$L\frac{di}{dt}+Ri+u_C=0$.</li><li>$i=C\frac{du_C}{dt}$ إذن $\frac{di}{dt}=C\frac{d^2u_C}{dt^2}$.</li><li>كنعوضو وكنقسمو على $LC$.</li></ol>
<div class="su-key"><p>$$\frac{d^2u_C}{dt^2}+\frac RL\frac{du_C}{dt}+\frac1{LC}u_C=0$$</p><p>و $q$ كتحقق نفس l'équation.</p></div>
<p>$\frac RL\frac{du_C}{dt}$ هو le terme ديال l'amortissement: كيمشي إلا كان $R=0$.</p>`, R`<p>دور على la maille: كل dipôle كيقول la tension ديالو. بلا pile المجموع هو $0$.</p><p>من بعد كنترجمو كلشي للغة ديال $u_C$.</p>`);
  D('o4', R`${S.fig('lc', 'Circuit idéal: $R=0$.')}<p>كنديرو $R=0$ ف l'équation:</p>
<div class="su-key"><p>$$\frac{d^2u_C}{dt^2}+\frac1{LC}u_C=0$$</p><p><strong>La solution:</strong> $u_C(t)=U_m\cos\left(\frac{2\pi}{T_0}t+\varphi\right)$.</p></div>
<ul><li>$U_m$: l'amplitude بـ V.</li><li>$T_0$: la période propre بـ s.</li><li>$\varphi$: la phase à l'origine بـ <strong>rad</strong>.</li></ul>
<p>إلا كان $u_C(0)=E$ و $i(0)=0$: $\varphi=0$ و $U_m=E$.</p>
<aside class="su-focus" data-kind="mistake"><p>la phase زاوية، ماشي وقت: $\varphi$ عمرها ما كتكون بالثواني.</p></aside>`, R`<p>l'équation كتقول: كل ما بعدتي على $0$، كل ما كيجرك ل $0$ بالجهد. بحال un ressort، و le ressort كيرسم cosinus.</p><p>$U_m$: فين كتوصل. $\varphi$: منين كتبدا.</p>`);
  D('o5', R`<p>كنعوضو la solution ف l'équation: $\left(\frac{2\pi}{T_0}\right)^2=\frac1{LC}$.</p>
<div class="su-key"><p>$$T_0=2\pi\sqrt{LC}$$ $L$ بـ H، $C$ بـ F، $T_0$ بـ s.</p></div>
<p><strong>La dimension:</strong> $[L]=\frac{[U]\,T}{[I]}$ و $[C]=\frac{[I]\,T}{[U]}$، إذن $[LC]=T^2$: $\sqrt{LC}$ وقت.</p>
<ul><li>$T_0$ ما عندها علاقة ب $E$.</li><li>إلا ضربتي $C$ ف $4$، $T_0$ كتضرب غير ف $2$.</li></ul>
<aside class="su-focus" data-kind="exam"><p>باش تلقى $L$ أو $C$ دير le carré <strong>هو الأول</strong>: $L=\frac{T_0^2}{4\pi^2C}$.</p></aside>`, R`<p>condensateur كبير خاصو وقت كتر باش يتفرغ. bobine كبيرة كتعطل le courant. بجوج كيبطأو الإيقاع.</p><p>إلا جبدتي الأرجوحة بالجهد كتطلع كتر، ولكن نفس الإيقاع.</p>`);
  D('o6', R`<p>$q=Cu_C$ إذن $q(t)=q_m\cos\left(\frac{2\pi}{T_0}t+\varphi\right)$ مع $q_m=CU_m$.</p>
<div class="su-key"><p>$$i(t)=\frac{dq}{dt}=-\frac{2\pi}{T_0}q_m\sin\left(\frac{2\pi}{T_0}t+\varphi\right)$$</p><p>$I_m=\frac{2\pi}{T_0}q_m=U_m\sqrt{\frac CL}$</p></div>${S.fig('qi', '$q$ و $i$ مقسومين على le maximum ديالهم.')}
<ul><li>$q$ maximale: $i=0$.</li><li>$q=0$: $|i|=I_m$.</li></ul>
<aside class="su-focus" data-kind="obs"><p>من بعد $t=0$ نيشان، $q$ كتنقص: إذن $i\lt0$.</p></aside>`, R`<p>$q$ هي مستوى الما ف خزان، $i$ هو le débit. الفوق كيوقف واحد اللحظة: débit $0$. ف الوسط كيتبدل بالزربة: débit maximal.</p>`);
  D('o7', R`<p>$E_e=\frac12Cu_C^2=\frac{q^2}{2C}$ ف le condensateur، $E_m=\frac12Li^2$ ف la bobine، و $E_T=E_e+E_m$.</p>
<div class="su-key"><p>$$\frac{dE_T}{dt}=0\qquad E_T=\frac12CU_m^2=\frac12LI_m^2$$</p></div>${S.fig('energieLC', 'les énergies مقسومين على $E_T$.')}
<p>les énergies كيتبدلو بـ la période $\frac{T_0}2$، حيت فيهم un carré.</p>
<aside class="su-focus" data-kind="mistake"><p>ف courbe ديال l'énergie كتقرا $\frac{T_0}2$. ضرب ف $2$ قبل ما تستعمل $T_0=2\pi\sqrt{LC}$.</p></aside>`, R`<p>جوج كيسان ونفس كمية الما. كتخوي من واحد ف لاخر وكتعاود. كل كاس كيتبدل، المجموع عمرو ما كيتبدل.</p>`);
  D('o8', R`<p>مع $R$، la maille كتعطي $\frac qC+L\frac{di}{dt}=-Ri$. إذن:</p>
<div class="su-key"><p>$$\frac{dE_T}{dt}=-Ri^2\le0$$</p><p>الطاقة كتنقص: كتمشي chaleur ب <strong>effet Joule</strong>.</p></div>${S.fig('energieRLC', 'courbes محسوبين.')}
<p>ملي $i=0$ ما كيضيع والو: داكشي علاش كاينين les paliers.</p><p>بين جوج maximums ديال $q$: $E_J=\frac{q_1^2-q_2^2}{2C}$.</p>
<aside class="su-focus" data-kind="mistake"><p>$q_1^2-q_2^2$ ماشي هي $(q_1-q_2)^2$.</p></aside>`, R`<p>نفس جوج الكيسان، ولكن كل مرة كيطيحو شي قطرات. ملي كتخوي بالزربة كيضيع كتر.</p>`);
  D('o9', R`<p>باش تبقى l'amplitude ثابتة خاصنا نردو الطاقة اللي ضاعت. كنزيدو générateur $G$ فيه $u_g=Ki$.</p>${S.fig('entretien', '$G$ كيعطي $u_g=Ki$.')}
<p>$$L\frac{d^2q}{dt^2}+(R-K)\frac{dq}{dt}+\frac qC=0$$</p>
<div class="su-key"><p>إلا كان $K=R=r+r'$: l'amortissement كيمشي، و les oscillations كيوليو <strong>sinusoïdales</strong> بـ $T_0=2\pi\sqrt{LC}$.</p></div>
<aside class="su-focus" data-kind="cond"><p>$K$ خاصها تساوي la résistance <strong>الكاملة</strong> $r+r'$، ماشي غير $r'$.</p></aside>`, R`<p>واحد كيدفع الأرجوحة كل مرة شوية، قد ما ضيعات. إلا دفع قليل كتوقف. إلا دفع قد القد كتبقى كيف كيف.</p>`);
})(window.SUITES);
