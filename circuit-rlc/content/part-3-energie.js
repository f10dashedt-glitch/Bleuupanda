/* Circuit RLC · III. L'énergie : o7 circuit LC, o8 circuit RLC (effet Joule), o9 entretien (booklet pages 61, 62). */
(function (S) {
  const { R, L, q, review, alt } = S.kit;

  /* ───────── o7 · énergie LC ───────── */
  const s7 = L('Suivre l’énergie dans le circuit LC', 'Follow the energy in the LC circuit', 'تتبع الطاقة في الدارة LC');
  S.concepts.o7 = {
    sci: L(
R`<p>À chaque instant : énergie électrique $E_e=\frac12Cu_C^2=\frac{q^2}{2C}$ dans le condensateur, énergie magnétique $E_m=\frac12Li^2$ dans la bobine. Le total est $E_T=E_e+E_m$.</p>
<p><strong>Le total est constant.</strong> $$\frac{dE_T}{dt}=\frac qC\frac{dq}{dt}+Li\frac{di}{dt}=i\left(\frac qC+L\frac{d^2q}{dt^2}\right)=0$$ La parenthèse est nulle : c’est l’équation différentielle du circuit LC.</p>
<div class="su-key"><p>$$E_T=\frac12CU_m^2=\frac{q_m^2}{2C}=\frac12LI_m^2$$</p></div>
${S.fig('energieLC', 'Énergies divisées par $E_T$ ; ici $T_0=2\\,\\text{ms}$.')}
<p><strong>Période des énergies.</strong> $\cos^2x=\frac{1+\cos2x}2$ : $E_e$ et $E_m$ varient avec la période $\frac{T_0}2$. Un maximum positif et un maximum négatif de $u_C$ donnent la même énergie.</p>
<aside class="su-focus" data-kind="mistake"><p>Sur une courbe d’énergie, tu lis $\frac{T_0}2$. Multiplie par $2$ avant d’utiliser $T_0=2\pi\sqrt{LC}$.</p></aside>`,
R`<p>At every moment: electrical energy $E_e=\frac12Cu_C^2=\frac{q^2}{2C}$ in the capacitor, magnetic energy $E_m=\frac12Li^2$ in the coil. The total is $E_T=E_e+E_m$.</p>
<p><strong>The total is constant.</strong> $$\frac{dE_T}{dt}=\frac qC\frac{dq}{dt}+Li\frac{di}{dt}=i\left(\frac qC+L\frac{d^2q}{dt^2}\right)=0$$ The bracket is zero: it is the differential equation of the LC circuit.</p>
<div class="su-key"><p>$$E_T=\frac12CU_m^2=\frac{q_m^2}{2C}=\frac12LI_m^2$$</p></div>
${S.fig('energieLC', 'Energies divided by $E_T$; here $T_0=2\\,\\text{ms}$.')}
<p><strong>Period of the energies.</strong> $\cos^2x=\frac{1+\cos2x}2$: $E_e$ and $E_m$ vary with period $\frac{T_0}2$. A positive maximum and a negative maximum of $u_C$ give the same energy.</p>
<aside class="su-focus" data-kind="mistake"><p>On an energy curve you read $\frac{T_0}2$. Multiply by $2$ before using $T_0=2\pi\sqrt{LC}$.</p></aside>`,
R`<p>في كل لحظة: طاقة كهربائية $E_e=\frac12Cu_C^2=\frac{q^2}{2C}$ في المكثف، وطاقة مغنطيسية $E_m=\frac12Li^2$ في الوشيعة. والمجموع $E_T=E_e+E_m$.</p>
<p><strong>المجموع ثابت.</strong> $$\frac{dE_T}{dt}=\frac qC\frac{dq}{dt}+Li\frac{di}{dt}=i\left(\frac qC+L\frac{d^2q}{dt^2}\right)=0$$ القوس منعدم: إنه المعادلة التفاضلية للدارة LC.</p>
<div class="su-key"><p>$$E_T=\frac12CU_m^2=\frac{q_m^2}{2C}=\frac12LI_m^2$$</p></div>
${S.fig('energieLC', 'الطاقات مقسومة على $E_T$؛ هنا $T_0=2\\,\\text{ms}$.')}
<p><strong>دور الطاقات.</strong> $\cos^2x=\frac{1+\cos2x}2$: تتغير $E_e$ و$E_m$ بدور $\frac{T_0}2$. قيمة قصوى موجبة وقيمة قصوى سالبة لـ$u_C$ تعطيان نفس الطاقة.</p>
<aside class="su-focus" data-kind="mistake"><p>على منحنى طاقة تقرأ $\frac{T_0}2$. اضرب في $2$ قبل استعمال $T_0=2\pi\sqrt{LC}$.</p></aside>`),
    child: L(
R`<p>Deux verres et une seule quantité d’eau. On verse de l’un dans l’autre, puis on recommence. Le niveau de chaque verre change, la quantité totale jamais.</p>`,
R`<p>Two glasses and one amount of water. You pour from one to the other, again and again. The level in each glass changes, the total never does.</p>`,
R`<p>كأسان وكمية واحدة من الماء. نصب من أحدهما في الآخر ثم نعيد. مستوى كل كأس يتغير أما الكمية الكلية فلا تتغير أبدا.</p>`),
    alt: [alt('visual', R`<p>Lis la figure en un quart de période : à $t=0$, $E_e=E_T$ et $E_m=0$. À $\frac{T_0}8$, les courbes se croisent : $E_e=E_m=\frac{E_T}2$. À $\frac{T_0}4$, $E_e=0$ et $E_m=E_T$.</p>`, R`<p>Read the figure over a quarter period: at $t=0$, $E_e=E_T$ and $E_m=0$. At $\frac{T_0}8$, the curves cross: $E_e=E_m=\frac{E_T}2$. At $\frac{T_0}4$, $E_e=0$ and $E_m=E_T$.</p>`, R`<p>اقرأ الشكل خلال ربع دور: عند $t=0$: $E_e=E_T$ و$E_m=0$. عند $\frac{T_0}8$ يتقاطع المنحنيان: $E_e=E_m=\frac{E_T}2$. عند $\frac{T_0}4$: $E_e=0$ و$E_m=E_T$.</p>`)],
    stages: {
      understand: [
        q('o7-u1', 1, s7, L('Dans un circuit LC idéal, l’énergie totale…', 'In an ideal LC circuit, the total energy…', 'في دارة LC مثالية، الطاقة الكلية…'), L('reste constante', 'stays constant', 'تبقى ثابتة'), [
          [L('oscille avec la période $T_0$', 'oscillates with period $T_0$', 'تتذبذب بالدور $T_0$'), L('Chaque part oscille, pas leur somme.', 'Each part oscillates, not their sum.', 'كل جزء يتذبذب وليس المجموع.'), 'energie'],
          [L('diminue', 'decreases', 'تتناقص'), L('Il n’y a pas de résistance.', 'There is no resistance.', 'لا توجد مقاومة.'), 'joule'],
          [L('augmente', 'increases', 'تتزايد'), L('Aucune source n’est branchée.', 'No source is connected.', 'لا يوجد منبع.'), 'libre']],
          L('Sans résistance, aucune perte : $E_e+E_m$ ne change pas.', 'Without resistance, no loss: $E_e+E_m$ does not change.', 'بدون مقاومة لا ضياع: $E_e+E_m$ لا يتغير.')),
        q('o7-u2', 1, s7, L('$T_0=2\\,\\text{ms}$. Quelle est la période de $E_m(t)$ ?', '$T_0=2\\,\\text{ms}$. What is the period of $E_m(t)$?', '$T_0=2\\,\\text{ms}$. ما دور $E_m(t)$؟'), '$1\\,\\text{ms}$', [
          ['$2\\,\\text{ms}$', L('$i^2$ se répète deux fois par période de $i$.', '$i^2$ repeats twice per period of $i$.', '$i^2$ يتكرر مرتين في كل دور لـ$i$.'), 'energie'],
          ['$4\\,\\text{ms}$', L('L’énergie oscille plus vite, pas plus lentement.', 'The energy oscillates faster, not slower.', 'الطاقة تتذبذب أسرع وليس أبطأ.'), 'energie'],
          ['$0{,}5\\,\\text{ms}$', L('C’est la durée d’un transfert complet.', 'That is the time of one full transfer.', 'هذه مدة انتقال كامل واحد.'), 'energie']],
          L('La période de l’énergie est $\\frac{T_0}2=1\\,\\text{ms}$.', 'The period of the energy is $\\frac{T_0}2=1\\,\\text{ms}$.', 'دور الطاقة هو $\\frac{T_0}2=1\\,\\text{ms}$.')),
        q('o7-u3', 1, s7, L('Quand $u_C=\\pm U_m$, l’énergie magnétique est…', 'When $u_C=\\pm U_m$, the magnetic energy is…', 'عندما $u_C=\\pm U_m$ تكون الطاقة المغنطيسية…'), L('nulle', 'zero', 'منعدمة'), [
          [L('maximale', 'maximum', 'قصوى'), L('Toute l’énergie est alors dans le condensateur.', 'All the energy is then in the capacitor.', 'كل الطاقة تكون في المكثف.'), 'energie'],
          [L('égale à $\\frac{E_T}2$', 'equal to $\\frac{E_T}2$', 'تساوي $\\frac{E_T}2$'), L('Cela arrive à $\\frac{T_0}8$.', 'That happens at $\\frac{T_0}8$.', 'يحدث ذلك عند $\\frac{T_0}8$.'), 'energie'],
          [L('négative', 'negative', 'سالبة'), L('$\\frac12Li^2$ n’est jamais négative.', '$\\frac12Li^2$ is never negative.', '$\\frac12Li^2$ ليست سالبة أبدا.'), 'signe']],
          L('À un extremum de $u_C$, $i=0$ donc $E_m=0$.', 'At an extremum of $u_C$, $i=0$ so $E_m=0$.', 'عند قيمة حدية لـ$u_C$: $i=0$ إذن $E_m=0$.'))],
      apply: [
        q('o7-a1', 2, s7, L('$C=20\\,\\mu\\text{F}$, $U_m=10\\,\\text{V}$. Calcule l’énergie totale.', '$C=20\\,\\mu\\text{F}$, $U_m=10\\,\\text{V}$. Find the total energy.', '$C=20\\,\\mu\\text{F}$ و$U_m=10\\,\\text{V}$. احسب الطاقة الكلية.'), '$1{,}0\\,\\text{mJ}$', [
          ['$2{,}0\\,\\text{mJ}$', L('Le facteur $\\frac12$ manque.', 'The factor $\\frac12$ is missing.', 'ينقص العامل $\\frac12$.'), 'calc'],
          ['$0{,}10\\,\\text{mJ}$', L('$U_m$ est au carré.', '$U_m$ is squared.', '$U_m$ مرفوع إلى المربع.'), 'calc'],
          ['$1{,}0\\,\\text{J}$', L('$20\\,\\mu\\text{F}=2\\times10^{-5}\\,\\text{F}$.', '$20\\,\\mu\\text{F}=2\\times10^{-5}\\,\\text{F}$.', '$20\\,\\mu\\text{F}=2\\times10^{-5}\\,\\text{F}$.'), 'unite']],
          L('$E_T=\\frac12CU_m^2=\\frac12\\times2\\times10^{-5}\\times100=10^{-3}\\,\\text{J}=1{,}0\\,\\text{mJ}$.', '$E_T=\\frac12CU_m^2=\\frac12\\times2\\times10^{-5}\\times100=10^{-3}\\,\\text{J}=1{,}0\\,\\text{mJ}$.', '$E_T=\\frac12CU_m^2=\\frac12\\times2\\times10^{-5}\\times100=10^{-3}\\,\\text{J}=1{,}0\\,\\text{mJ}$.'),
          [L('Choisis l’instant où $i=0$.', 'Choose the moment when $i=0$.', 'اختر اللحظة التي $i=0$.'), L('Toute l’énergie est alors électrique.', 'All the energy is then electrical.', 'كل الطاقة تكون كهربائية.')],
          [[L('Expression', 'Expression', 'التعبير'), L('$\\frac12CU_m^2$.', '$\\frac12CU_m^2$.', '$\\frac12CU_m^2$.')], [L('Calcul', 'Calculation', 'الحساب'), L('Convertis $C$ en farads.', 'Convert $C$ to farads.', 'حول $C$ إلى الفاراد.')]]),
        q('o7-a2', 2, s7, L('$E_T=1{,}0\\,\\text{mJ}$ et $L=0{,}20\\,\\text{H}$. Calcule $I_m$.', '$E_T=1.0\\,\\text{mJ}$ and $L=0.20\\,\\text{H}$. Find $I_m$.', '$E_T=1{,}0\\,\\text{mJ}$ و$L=0{,}20\\,\\text{H}$. احسب $I_m$.'), '$0{,}10\\,\\text{A}$', [
          ['$0{,}010\\,\\text{A}$', L('C’est $I_m^2$ : il reste la racine.', 'That is $I_m^2$: the root remains.', 'هذه $I_m^2$: يبقى الجذر.'), 'calc'],
          ['$0{,}071\\,\\text{A}$', L('Le facteur $2$ manque : $I_m^2=\\frac{2E_T}L$.', 'The factor $2$ is missing: $I_m^2=\\frac{2E_T}L$.', 'ينقص العامل $2$: $I_m^2=\\frac{2E_T}L$.'), 'calc'],
          ['$3{,}2\\,\\text{A}$', L('$E_T$ doit être en joules.', '$E_T$ must be in joules.', 'يجب أن تكون $E_T$ بالجول.'), 'unite']],
          L('$I_m=\\sqrt{\\frac{2E_T}L}=\\sqrt{\\frac{2\\times10^{-3}}{0{,}20}}=0{,}10\\,\\text{A}$.', '$I_m=\\sqrt{\\frac{2E_T}L}=\\sqrt{\\frac{2\\times10^{-3}}{0.20}}=0{,}10\\,\\text{A}$.', '$I_m=\\sqrt{\\frac{2E_T}L}=\\sqrt{\\frac{2\\times10^{-3}}{0{,}20}}=0{,}10\\,\\text{A}$.'),
          [L('Choisis l’instant où $u_C=0$.', 'Choose the moment when $u_C=0$.', 'اختر اللحظة التي $u_C=0$.'), L('$E_T=\\frac12LI_m^2$.', '$E_T=\\frac12LI_m^2$.', '$E_T=\\frac12LI_m^2$.')],
          [[L('Isoler', 'Isolate', 'العزل'), L('$I_m^2=\\frac{2E_T}L$.', '$I_m^2=\\frac{2E_T}L$.', '$I_m^2=\\frac{2E_T}L$.')], [L('Racine', 'Root', 'الجذر'), L('Calcule en joules, puis prends la racine.', 'Compute in joules, then take the root.', 'احسب بالجول ثم خذ الجذر.')]])],
      mastery: [
        q('o7-m1', 3, s7, L('À un instant, $u_C=\\frac{U_m}2$. Quelle fraction de l’énergie est dans la bobine ?', 'At some moment, $u_C=\\frac{U_m}2$. What fraction of the energy is in the coil?', 'في لحظة ما $u_C=\\frac{U_m}2$. ما نسبة الطاقة الموجودة في الوشيعة؟'), '$\\frac34$', [
          ['$\\frac12$', L('L’énergie dépend de $u_C^2$, pas de $u_C$.', 'The energy depends on $u_C^2$, not on $u_C$.', 'الطاقة تتعلق بـ$u_C^2$ وليس بـ$u_C$.'), 'energie'],
          ['$\\frac14$', L('C’est la part du condensateur.', 'That is the share of the capacitor.', 'هذه حصة المكثف.'), 'energie'],
          ['$1$', L('Il faudrait $u_C=0$.', 'That needs $u_C=0$.', 'يتطلب ذلك $u_C=0$.'), 'energie']],
          L('$\\frac{E_e}{E_T}=\\left(\\frac12\\right)^2=\\frac14$, donc $\\frac{E_m}{E_T}=1-\\frac14=\\frac34$.', '$\\frac{E_e}{E_T}=\\left(\\frac12\\right)^2=\\frac14$, so $\\frac{E_m}{E_T}=1-\\frac14=\\frac34$.', '$\\frac{E_e}{E_T}=\\left(\\frac12\\right)^2=\\frac14$ إذن $\\frac{E_m}{E_T}=1-\\frac14=\\frac34$.'),
          [L('Commence par la part du condensateur.', 'Start with the share of the capacitor.', 'ابدأ بحصة المكثف.')], [[L('Condensateur', 'Capacitor', 'المكثف'), L('$\\frac{E_e}{E_T}=\\left(\\frac{u_C}{U_m}\\right)^2$.', '$\\frac{E_e}{E_T}=\\left(\\frac{u_C}{U_m}\\right)^2$.', '$\\frac{E_e}{E_T}=\\left(\\frac{u_C}{U_m}\\right)^2$.')], [L('Bobine', 'Coil', 'الوشيعة'), L('Le reste est dans la bobine.', 'The rest is in the coil.', 'الباقي في الوشيعة.')]]),
        q('o7-m2', 3, s7, L('Sur la courbe $E_e(t)$, deux maximums successifs sont séparés de $3{,}0\\,\\text{ms}$. Que vaut $T_0$ ?', 'On the curve $E_e(t)$, two successive maxima are $3.0\\,\\text{ms}$ apart. What is $T_0$?', 'على المنحنى $E_e(t)$ الفارق بين قيمتين قصويين متتاليتين $3{,}0\\,\\text{ms}$. كم يساوي $T_0$؟'), '$6{,}0\\,\\text{ms}$', [
          ['$3{,}0\\,\\text{ms}$', L('C’est la période de l’énergie.', 'That is the period of the energy.', 'هذا دور الطاقة.'), 'energie'],
          ['$1{,}5\\,\\text{ms}$', L('Il faut multiplier par 2, pas diviser.', 'Multiply by 2, do not divide.', 'يجب الضرب في 2 وليس القسمة.'), 'energie'],
          ['$12\\,\\text{ms}$', L('Un seul facteur 2 suffit.', 'One factor 2 is enough.', 'عامل 2 واحد يكفي.'), 'calc']],
          L('$\\frac{T_0}2=3{,}0\\,\\text{ms}$, donc $T_0=6{,}0\\,\\text{ms}$.', '$\\frac{T_0}2=3.0\\,\\text{ms}$, so $T_0=6{,}0\\,\\text{ms}$.', '$\\frac{T_0}2=3{,}0\\,\\text{ms}$ إذن $T_0=6{,}0\\,\\text{ms}$.'),
          [L('Quelle période lit-on sur une courbe d’énergie ?', 'Which period is read on an energy curve?', 'أي دور نقرأ على منحنى طاقة؟')], [[L('Lecture', 'Reading', 'القراءة'), L('L’écart lu est la période de $E_e$.', 'The gap read is the period of $E_e$.', 'الفارق المقروء هو دور $E_e$.')], [L('Lien', 'Link', 'الربط'), L('$E_e$ se répète deux fois par $T_0$.', '$E_e$ repeats twice per $T_0$.', '$E_e$ تتكرر مرتين في كل $T_0$.')]])]
    }
  };
  review('o7', [
    ['theorem', L('Conservation de l’énergie (LC idéal)', 'Conservation of energy (ideal LC)', 'انحفاظ الطاقة (LC مثالية)'), '$E_T=\\frac12CU_m^2=\\frac12LI_m^2$'],
    ['property', L('Période de $E_e$ et $E_m$', 'Period of $E_e$ and $E_m$', 'دور $E_e$ و$E_m$'), '$\\frac{T_0}2$'],
    ['pattern', L('Où est l’énergie quand $i=0$ ?', 'Where is the energy when $i=0$?', 'أين الطاقة عندما $i=0$؟'), L('Toute dans le condensateur.', 'All in the capacitor.', 'كلها في المكثف.')]], [
    ['reasoning', L('Démontre que $E_T$ est constante.', 'Prove that $E_T$ is constant.', 'برهن أن $E_T$ ثابتة.'), L('$\\frac{dE_T}{dt}=i\\left(\\frac qC+L\\frac{d^2q}{dt^2}\\right)=0$ d’après l’équation différentielle.', '$\\frac{dE_T}{dt}=i\\left(\\frac qC+L\\frac{d^2q}{dt^2}\\right)=0$ from the differential equation.', '$\\frac{dE_T}{dt}=i\\left(\\frac qC+L\\frac{d^2q}{dt^2}\\right)=0$ حسب المعادلة التفاضلية.')],
    ['relation', L('Donne $E_e$ et $E_m$.', 'Give $E_e$ and $E_m$.', 'أعط $E_e$ و$E_m$.'), '$E_e=\\frac{q^2}{2C},\\quad E_m=\\frac12Li^2$'],
    ['reasoning', L('Pourquoi la période est-elle $\\frac{T_0}2$ ?', 'Why is the period $\\frac{T_0}2$?', 'لماذا الدور هو $\\frac{T_0}2$؟'), L('L’énergie dépend d’un carré : $+U_m$ et $-U_m$ donnent la même valeur.', 'The energy depends on a square: $+U_m$ and $-U_m$ give the same value.', 'الطاقة تتعلق بمربع: $+U_m$ و$-U_m$ يعطيان نفس القيمة.')]]);

  /* ───────── o8 · énergie RLC ───────── */
  const s8 = L('Expliquer et calculer l’énergie perdue', 'Explain and calculate the energy lost', 'تفسير الطاقة المبددة وحسابها');
  S.concepts.o8 = {
    sci: L(
R`<p>Avec $R=r+r'$, on dérive encore $E_T=\frac{q^2}{2C}+\frac12Li^2$ : $\frac{dE_T}{dt}=i\left(\frac qC+L\frac{di}{dt}\right)$.</p>
<p>La maille donne $\frac qC+L\frac{di}{dt}=-Ri$. Donc :</p>
<div class="su-key"><p>$$\frac{dE_T}{dt}=-Ri^2\le0$$</p><p>L’énergie totale <strong>diminue</strong> : elle part en chaleur par effet Joule, avec la puissance $Ri^2$.</p></div>
${S.fig('energieRLC', 'Courbes calculées : $L=0{,}1\\,\\text{H}$, $C=10\\,\\mu\\text{F}$, $R=10\\,\\Omega$, $6\\,\\text{V}$ au départ.')}
<p><strong>Pourquoi des paliers ?</strong> Quand $i=0$, la perte est nulle un instant : $E_T$ est presque plate. Quand $|i|$ est grande, $E_T$ descend vite.</p>
<p><strong>Énergie perdue entre deux maximums de $q$.</strong> À ces instants $i=0$, donc $E_T=\frac{q^2}{2C}$ et $$E_J=\frac{q_1^2-q_2^2}{2C}.$$</p>
<aside class="su-focus" data-kind="mistake"><p>$q_1^2-q_2^2$ n’est pas $(q_1-q_2)^2$. Calcule chaque énergie, puis soustrais.</p></aside>`,
R`<p>With $R=r+r'$, differentiate $E_T=\frac{q^2}{2C}+\frac12Li^2$ again: $\frac{dE_T}{dt}=i\left(\frac qC+L\frac{di}{dt}\right)$.</p>
<p>The loop gives $\frac qC+L\frac{di}{dt}=-Ri$. So:</p>
<div class="su-key"><p>$$\frac{dE_T}{dt}=-Ri^2\le0$$</p><p>The total energy <strong>decreases</strong>: it leaves as heat by the Joule effect, with power $Ri^2$.</p></div>
${S.fig('energieRLC', 'Computed curves: $L=0.1\\,\\text{H}$, $C=10\\,\\mu\\text{F}$, $R=10\\,\\Omega$, $6\\,\\text{V}$ at the start.')}
<p><strong>Why the steps?</strong> When $i=0$, the loss is zero for an instant: $E_T$ is almost flat. When $|i|$ is large, $E_T$ drops fast.</p>
<p><strong>Energy lost between two maxima of $q$.</strong> At those moments $i=0$, so $E_T=\frac{q^2}{2C}$ and $$E_J=\frac{q_1^2-q_2^2}{2C}.$$</p>
<aside class="su-focus" data-kind="mistake"><p>$q_1^2-q_2^2$ is not $(q_1-q_2)^2$. Compute each energy, then subtract.</p></aside>`,
R`<p>مع $R=r+r'$ نشتق من جديد $E_T=\frac{q^2}{2C}+\frac12Li^2$: $\frac{dE_T}{dt}=i\left(\frac qC+L\frac{di}{dt}\right)$.</p>
<p>الحلقة تعطي $\frac qC+L\frac{di}{dt}=-Ri$. إذن:</p>
<div class="su-key"><p>$$\frac{dE_T}{dt}=-Ri^2\le0$$</p><p>الطاقة الكلية <strong>تتناقص</strong>: تتبدد حرارة بمفعول جول بقدرة $Ri^2$.</p></div>
${S.fig('energieRLC', 'منحنيات محسوبة: $L=0{,}1\\,\\text{H}$ و$C=10\\,\\mu\\text{F}$ و$R=10\\,\\Omega$ و$6\\,\\text{V}$ في البداية.')}
<p><strong>لماذا تظهر درجات؟</strong> عندما $i=0$ ينعدم الضياع لحظة: $E_T$ شبه أفقية. وعندما تكون $|i|$ كبيرة تنزل $E_T$ بسرعة.</p>
<p><strong>الطاقة المبددة بين قيمتين قصويين لـ$q$.</strong> في هذه اللحظات $i=0$ إذن $E_T=\frac{q^2}{2C}$ و $$E_J=\frac{q_1^2-q_2^2}{2C}.$$</p>
<aside class="su-focus" data-kind="mistake"><p>$q_1^2-q_2^2$ ليست $(q_1-q_2)^2$. احسب كل طاقة ثم اطرح.</p></aside>`),
    child: L(
R`<p>Les deux verres encore, mais on renverse quelques gouttes à chaque passage. Quand on verse vite, on perd plus. Quand on s’arrête un instant, on ne perd rien.</p>`,
R`<p>The two glasses again, but a few drops spill at each pour. Pouring fast loses more. Pausing for an instant loses nothing.</p>`,
R`<p>الكأسان مرة أخرى، لكن بعض القطرات تضيع عند كل صب. الصب السريع يضيع أكثر. وعند التوقف لحظة لا يضيع شيء.</p>`),
    alt: [alt('example', R`<p>$C=2{,}0\,\mu\text{F}$ ; $q_1=40\,\mu\text{C}$ puis $q_2=20\,\mu\text{C}$, deux maximums.</p><p>$E_1=\frac{(4\times10^{-5})^2}{4\times10^{-6}}=0{,}40\,\text{mJ}$ ; $E_2=0{,}10\,\text{mJ}$. Perte : $0{,}30\,\text{mJ}$. La charge est divisée par 2, l’énergie par 4.</p>`, R`<p>$C=2.0\,\mu\text{F}$; $q_1=40\,\mu\text{C}$ then $q_2=20\,\mu\text{C}$, two maxima.</p><p>$E_1=\frac{(4\times10^{-5})^2}{4\times10^{-6}}=0.40\,\text{mJ}$; $E_2=0.10\,\text{mJ}$. Loss: $0.30\,\text{mJ}$. The charge is divided by 2, the energy by 4.</p>`, R`<p>$C=2{,}0\,\mu\text{F}$؛ $q_1=40\,\mu\text{C}$ ثم $q_2=20\,\mu\text{C}$ قيمتان قصويان.</p><p>$E_1=\frac{(4\times10^{-5})^2}{4\times10^{-6}}=0{,}40\,\text{mJ}$ و$E_2=0{,}10\,\text{mJ}$. الضياع: $0{,}30\,\text{mJ}$. الشحنة قسمت على 2 والطاقة على 4.</p>`)],
    stages: {
      understand: [
        q('o8-u1', 1, s8, L('Dans un circuit RLC libre, $\\frac{dE_T}{dt}$ vaut…', 'In a free RLC circuit, $\\frac{dE_T}{dt}$ equals…', 'في دارة RLC حرة، $\\frac{dE_T}{dt}$ تساوي…'), '$-Ri^2$', [
          ['$Ri^2$', L('Un signe plus ferait augmenter l’énergie.', 'A plus sign would make the energy grow.', 'إشارة زائد تجعل الطاقة تتزايد.'), 'signe'],
          ['$0$', L('C’est vrai seulement si $R=0$.', 'True only if $R=0$.', 'صحيح فقط إذا كان $R=0$.'), 'joule'],
          ['$-Ri$', L('$Ri$ est une tension, pas une puissance.', '$Ri$ is a voltage, not a power.', '$Ri$ توتر وليس قدرة.'), 'joule']],
          L('L’énergie perdue par seconde est la puissance Joule : $\\frac{dE_T}{dt}=-Ri^2$.', 'The energy lost per second is the Joule power: $\\frac{dE_T}{dt}=-Ri^2$.', 'الطاقة المبددة في الثانية هي قدرة جول: $\\frac{dE_T}{dt}=-Ri^2$.')),
        q('o8-u2', 1, s8, L('Où va l’énergie du circuit RLC ?', 'Where does the energy of the RLC circuit go?', 'أين تذهب طاقة الدارة RLC؟'), L('en chaleur, dans les résistances', 'into heat, in the resistances', 'إلى حرارة في المقاومات'), [
          [L('dans la bobine, pour toujours', 'into the coil, for good', 'إلى الوشيعة نهائيا'), L('La bobine rend l’énergie qu’elle stocke.', 'The coil gives back the energy it stores.', 'الوشيعة تعيد الطاقة التي تخزنها.'), 'energie'],
          [L('dans le générateur', 'into the generator', 'إلى المولد'), L('Il n’est plus relié.', 'It is no longer connected.', 'لم يعد موصولا.'), 'libre'],
          [L('nulle part, elle est constante', 'nowhere, it is constant', 'لا تذهب، هي ثابتة'), L('L’amplitude diminue : l’énergie aussi.', 'The amplitude decreases: so does the energy.', 'الوسع يتناقص وكذلك الطاقة.'), 'joule']],
          L('C’est l’effet Joule dans $R=r+r\'$.', 'It is the Joule effect in $R=r+r\'$.', 'إنه مفعول جول في $R=r+r\'$.')),
        q('o8-u3', 1, s8, L('À quel instant la perte par effet Joule est-elle nulle ?', 'At which moment is the Joule loss zero?', 'في أي لحظة ينعدم الضياع بمفعول جول؟'), L('quand $q$ est à un extremum', 'when $q$ is at an extremum', 'عندما تكون $q$ عند قيمة حدية'), [
          [L('quand $q=0$', 'when $q=0$', 'عندما $q=0$'), L('Là, $|i|$ est au plus haut : la perte est forte.', 'There $|i|$ is at its highest: the loss is large.', 'هناك $|i|$ في أعلى قيمة: الضياع كبير.'), 'courant'],
          [L('jamais', 'never', 'أبدا'), L('$Ri^2=0$ dès que $i=0$.', '$Ri^2=0$ as soon as $i=0$.', '$Ri^2=0$ متى كان $i=0$.'), 'joule'],
          [L('tout le temps', 'all the time', 'دائما'), L('Alors l’amplitude ne diminuerait pas.', 'Then the amplitude would not decrease.', 'عندئذ لن يتناقص الوسع.'), 'joule']],
          L('À un extremum de $q$, $i=\\frac{dq}{dt}=0$, donc $Ri^2=0$.', 'At an extremum of $q$, $i=\\frac{dq}{dt}=0$, so $Ri^2=0$.', 'عند قيمة حدية لـ$q$: $i=\\frac{dq}{dt}=0$ إذن $Ri^2=0$.'))],
      apply: [
        q('o8-a1', 2, s8, L('$C=10\\,\\mu\\text{F}$. Deux maximums de $u_C$ valent $6{,}0\\,\\text{V}$ puis $4{,}0\\,\\text{V}$. Énergie perdue ?', '$C=10\\,\\mu\\text{F}$. Two maxima of $u_C$ are $6.0\\,\\text{V}$ then $4.0\\,\\text{V}$. Energy lost?', '$C=10\\,\\mu\\text{F}$. قيمتان قصويان لـ$u_C$: $6{,}0\\,\\text{V}$ ثم $4{,}0\\,\\text{V}$. الطاقة المبددة؟'), '$0{,}10\\,\\text{mJ}$', [
          ['$0{,}020\\,\\text{mJ}$', L('Tu as calculé $(6-4)^2$ au lieu de $6^2-4^2$.', 'You computed $(6-4)^2$ instead of $6^2-4^2$.', 'حسبت $(6-4)^2$ بدل $6^2-4^2$.'), 'calc'],
          ['$0{,}20\\,\\text{mJ}$', L('Le facteur $\\frac12$ manque.', 'The factor $\\frac12$ is missing.', 'ينقص العامل $\\frac12$.'), 'calc'],
          ['$0{,}18\\,\\text{mJ}$', L('C’est l’énergie au premier maximum.', 'That is the energy at the first maximum.', 'هذه الطاقة عند القيمة القصوى الأولى.'), 'energie']],
          L('$\\frac12C(U_1^2-U_2^2)=\\frac12\\times10^{-5}\\times(36-16)=10^{-4}\\,\\text{J}=0{,}10\\,\\text{mJ}$.', '$\\frac12C(U_1^2-U_2^2)=\\frac12\\times10^{-5}\\times(36-16)=10^{-4}\\,\\text{J}=0{,}10\\,\\text{mJ}$.', '$\\frac12C(U_1^2-U_2^2)=\\frac12\\times10^{-5}\\times(36-16)=10^{-4}\\,\\text{J}=0{,}10\\,\\text{mJ}$.'),
          [L('Aux maximums, $i=0$.', 'At the maxima, $i=0$.', 'عند القيم القصوى $i=0$.'), L('Calcule deux énergies, puis leur différence.', 'Compute two energies, then their difference.', 'احسب طاقتين ثم فرقهما.')],
          [[L('Avant', 'Before', 'قبل'), L('$\\frac12C\\times6^2$.', '$\\frac12C\\times6^2$.', '$\\frac12C\\times6^2$.')], [L('Après', 'After', 'بعد'), L('$\\frac12C\\times4^2$, puis soustrais.', '$\\frac12C\\times4^2$, then subtract.', '$\\frac12C\\times4^2$ ثم اطرح.')]]),
        q('o8-a2', 2, s8, L('$R=40\\,\\Omega$ et $i=50\\,\\text{mA}$ à un instant. Quelle puissance est perdue ?', '$R=40\\,\\Omega$ and $i=50\\,\\text{mA}$ at some moment. What power is lost?', '$R=40\\,\\Omega$ و$i=50\\,\\text{mA}$ في لحظة. ما القدرة المبددة؟'), '$0{,}10\\,\\text{W}$', [
          ['$2{,}0\\,\\text{W}$', L('$Ri=2{,}0$ est une tension en volts.', '$Ri=2.0$ is a voltage in volts.', '$Ri=2{,}0$ توتر بالفولط.'), 'joule'],
          ['$100\\,\\text{W}$', L('Le milli est aussi au carré : $10^{-6}$.', 'The milli is squared too: $10^{-6}$.', 'الميلي مربعة أيضا: $10^{-6}$.'), 'unite'],
          ['$0{,}050\\,\\text{W}$', L('Pas de facteur $\\frac12$ dans la puissance Joule.', 'No factor $\\frac12$ in the Joule power.', 'لا عامل $\\frac12$ في قدرة جول.'), 'calc']],
          L('$Ri^2=40\\times(0{,}050)^2=0{,}10\\,\\text{W}$.', '$Ri^2=40\\times(0.050)^2$, that is $0{,}10\\,\\text{W}$.', '$Ri^2=40\\times(0{,}050)^2=0{,}10\\,\\text{W}$.'),
          [L('Puissance Joule : $Ri^2$.', 'Joule power: $Ri^2$.', 'قدرة جول: $Ri^2$.'), L('Convertis $i$ en ampères.', 'Convert $i$ to amperes.', 'حول $i$ إلى الأمبير.')],
          [[L('Conversion', 'Conversion', 'التحويل'), L('$50\\,\\text{mA}=0{,}050\\,\\text{A}$.', '$50\\,\\text{mA}=0.050\\,\\text{A}$.', '$50\\,\\text{mA}=0{,}050\\,\\text{A}$.')], [L('Carré', 'Square', 'المربع'), L('Élève au carré, puis multiplie par $R$.', 'Square it, then multiply by $R$.', 'ارفع إلى المربع ثم اضرب في $R$.')]])],
      mastery: [
        q('o8-m1', 3, s8, L('D’un maximum au suivant, $q$ est multipliée par $0{,}80$. Quel pourcentage d’énergie est perdu ?', 'From one maximum to the next, $q$ is multiplied by $0.80$. What percentage of energy is lost?', 'من قيمة قصوى إلى التالية تضرب $q$ في $0{,}80$. ما النسبة المئوية للطاقة المبددة؟'), '$36\\,\\%$', [
          ['$20\\,\\%$', L('C’est la baisse de la charge ; l’énergie dépend de $q^2$.', 'That is the drop of the charge; the energy depends on $q^2$.', 'هذا نقصان الشحنة؛ الطاقة تتعلق بـ$q^2$.'), 'energie'],
          ['$64\\,\\%$', L('C’est ce qui reste.', 'That is what remains.', 'هذا ما يتبقى.'), 'calc'],
          ['$40\\,\\%$', L('Le carré n’est pas le double.', 'The square is not the double.', 'المربع ليس الضعف.'), 'calc']],
          L('$0{,}80^2=0{,}64$ : il reste $64\\,\\%$, donc $36\\,\\%$ est perdu.', '$0.80^2=0.64$: $64\\,\\%$ remains, so $36\\,\\%$ is lost.', '$0{,}80^2=0{,}64$: يبقى $64\\,\\%$ إذن يضيع $36\\,\\%$.'),
          [L('Écris l’énergie avec $q$ aux maximums.', 'Write the energy with $q$ at the maxima.', 'اكتب الطاقة بدلالة $q$ عند القيم القصوى.')], [[L('Rapport', 'Ratio', 'النسبة'), L('$\\frac{E_2}{E_1}=\\left(\\frac{q_2}{q_1}\\right)^2$.', '$\\frac{E_2}{E_1}=\\left(\\frac{q_2}{q_1}\\right)^2$.', '$\\frac{E_2}{E_1}=\\left(\\frac{q_2}{q_1}\\right)^2$.')], [L('Perte', 'Loss', 'الضياع'), L('Soustrais ce rapport à $1$.', 'Subtract this ratio from $1$.', 'اطرح هذه النسبة من $1$.')]]),
        q('o8-m2', 3, s8, L('À $t_1$ : $q=30\\,\\mu\\text{C}$ et $i=0{,}10\\,\\text{A}$, avec $C=1{,}0\\,\\mu\\text{F}$ et $L=0{,}10\\,\\text{H}$. Que vaut $E_T$ ?', 'At $t_1$: $q=30\\,\\mu\\text{C}$ and $i=0.10\\,\\text{A}$, with $C=1.0\\,\\mu\\text{F}$ and $L=0.10\\,\\text{H}$. What is $E_T$?', 'عند $t_1$: $q=30\\,\\mu\\text{C}$ و$i=0{,}10\\,\\text{A}$ مع $C=1{,}0\\,\\mu\\text{F}$ و$L=0{,}10\\,\\text{H}$. كم تساوي $E_T$؟'), '$0{,}95\\,\\text{mJ}$', [
          ['$0{,}45\\,\\text{mJ}$', L('Tu as oublié la bobine : $i$ n’est pas nulle.', 'You forgot the coil: $i$ is not zero.', 'نسيت الوشيعة: $i$ غير منعدمة.'), 'energie'],
          ['$0{,}50\\,\\text{mJ}$', L('Tu as oublié le condensateur.', 'You forgot the capacitor.', 'نسيت المكثف.'), 'energie'],
          ['$1{,}9\\,\\text{mJ}$', L('Le facteur $\\frac12$ manque dans les deux termes.', 'The factor $\\frac12$ is missing in both terms.', 'ينقص العامل $\\frac12$ في الحدين.'), 'calc']],
          L('$\\frac{q^2}{2C}=0{,}45\\,\\text{mJ}$ et $\\frac12Li^2=0{,}50\\,\\text{mJ}$ ; total $0{,}95\\,\\text{mJ}$.', '$\\frac{q^2}{2C}=0.45\\,\\text{mJ}$ and $\\frac12Li^2=0.50\\,\\text{mJ}$; total $0{,}95\\,\\text{mJ}$.', '$\\frac{q^2}{2C}=0{,}45\\,\\text{mJ}$ و$\\frac12Li^2=0{,}50\\,\\text{mJ}$؛ المجموع $0{,}95\\,\\text{mJ}$.'),
          [L('Les deux réservoirs contiennent de l’énergie.', 'Both stores hold energy.', 'الخزانان يحتويان طاقة.')], [[L('Condensateur', 'Capacitor', 'المكثف'), L('$\\frac{(3\\times10^{-5})^2}{2\\times10^{-6}}$.', '$\\frac{(3\\times10^{-5})^2}{2\\times10^{-6}}$.', '$\\frac{(3\\times10^{-5})^2}{2\\times10^{-6}}$.')], [L('Bobine', 'Coil', 'الوشيعة'), L('$\\frac12\\times0{,}10\\times0{,}10^2$, puis additionne.', '$\\frac12\\times0.10\\times0.10^2$, then add.', '$\\frac12\\times0{,}10\\times0{,}10^2$ ثم اجمع.')]])]
    }
  };
  review('o8', [
    ['theorem', L('Variation de l’énergie totale (RLC)', 'Change of the total energy (RLC)', 'تغير الطاقة الكلية (RLC)'), '$\\frac{dE_T}{dt}=-Ri^2$'],
    ['property', L('Énergie perdue entre deux maximums de $q$', 'Energy lost between two maxima of $q$', 'الطاقة المبددة بين قيمتين قصويين لـ$q$'), '$E_J=\\frac{q_1^2-q_2^2}{2C}$'],
    ['mistake', L('$q_1^2-q_2^2=(q_1-q_2)^2$ ?', '$q_1^2-q_2^2=(q_1-q_2)^2$?', '$q_1^2-q_2^2=(q_1-q_2)^2$؟'), L('Faux. On soustrait les deux énergies.', 'False. Subtract the two energies.', 'خطأ. نطرح الطاقتين.')]], [
    ['reasoning', L('Pourquoi $E_T(t)$ descend-elle par paliers ?', 'Why does $E_T(t)$ go down in steps?', 'لماذا تنزل $E_T(t)$ على شكل درجات؟'), L('La perte $Ri^2$ est nulle quand $i=0$ et forte quand $|i|$ est grande.', 'The loss $Ri^2$ is zero when $i=0$ and large when $|i|$ is large.', 'الضياع $Ri^2$ منعدم عندما $i=0$ وكبير عندما تكون $|i|$ كبيرة.')],
    ['reasoning', L('Pourquoi choisir des maximums de $q$ pour calculer l’énergie perdue ?', 'Why choose maxima of $q$ to calculate the energy lost?', 'لماذا نختار القيم القصوى لـ$q$ لحساب الطاقة المبددة؟'), L('$i=0$ : il n’y a que l’énergie du condensateur.', '$i=0$: only the energy of the capacitor remains.', '$i=0$: لا توجد إلا طاقة المكثف.')],
    ['definition', L('Quel phénomène amortit les oscillations ?', 'What phenomenon damps the oscillations?', 'ما الظاهرة التي تخمد التذبذبات؟'), L('L’effet Joule dans la résistance totale $R$.', 'The Joule effect in the total resistance $R$.', 'مفعول جول في المقاومة الكلية $R$.')]]);

  /* ───────── o9 · entretien ───────── */
  const s9 = L('Expliquer et régler l’entretien', 'Explain and set the sustaining generator', 'تفسير الصيانة وضبطها');
  S.concepts.o9 = {
    sci: L(
R`<p>Pour garder une amplitude constante, il faut rendre à chaque instant l’énergie perdue par effet Joule. On ajoute un générateur $G$ de tension <strong>proportionnelle au courant</strong> : $u_g=Ki$.</p>
${S.fig('entretien', '$G$ donne $u_g=Ki$ : il fournit la puissance $Ki^2$.')}
<p><strong>Équation.</strong> La maille donne $u_L+u_R+u_C=u_g$, avec $R=r+r'$ : $$L\frac{d^2q}{dt^2}+(R-K)\frac{dq}{dt}+\frac qC=0.$$</p>
<div class="su-key"><p><strong>Si $K=R$</strong>, le terme d’amortissement disparaît : $\frac{d^2q}{dt^2}+\frac q{LC}=0$. Les oscillations sont <strong>sinusoïdales</strong>, de période $T_0=2\pi\sqrt{LC}$.</p></div>
<ul><li>Puissance fournie $Ki^2$, puissance perdue $Ri^2$ : elles se compensent.</li><li>Si $K\lt R$ : l’amortissement est plus faible, mais il reste.</li></ul>
<aside class="su-focus" data-kind="cond"><p>$K$ est en ohms. Il doit égaler la résistance <strong>totale</strong> $r+r'$, pas seulement $r'$.</p></aside>`,
R`<p>To keep the amplitude constant, the energy lost by the Joule effect must be given back at every moment. We add a generator $G$ whose voltage is <strong>proportional to the current</strong>: $u_g=Ki$.</p>
${S.fig('entretien', '$G$ gives $u_g=Ki$: it supplies the power $Ki^2$.')}
<p><strong>Equation.</strong> The loop gives $u_L+u_R+u_C=u_g$, with $R=r+r'$: $$L\frac{d^2q}{dt^2}+(R-K)\frac{dq}{dt}+\frac qC=0.$$</p>
<div class="su-key"><p><strong>If $K=R$</strong>, the damping term disappears: $\frac{d^2q}{dt^2}+\frac q{LC}=0$. The oscillations are <strong>sinusoidal</strong>, with period $T_0=2\pi\sqrt{LC}$.</p></div>
<ul><li>Power supplied $Ki^2$, power lost $Ri^2$: they balance.</li><li>If $K\lt R$: the damping is weaker, but it remains.</li></ul>
<aside class="su-focus" data-kind="cond"><p>$K$ is in ohms. It must equal the <strong>total</strong> resistance $r+r'$, not only $r'$.</p></aside>`,
R`<p>للحفاظ على وسع ثابت يجب تعويض الطاقة المبددة بمفعول جول في كل لحظة. نضيف مولدا $G$ توتره <strong>متناسب مع التيار</strong>: $u_g=Ki$.</p>
${S.fig('entretien', '$G$ يعطي $u_g=Ki$: يمنح القدرة $Ki^2$.')}
<p><strong>المعادلة.</strong> الحلقة تعطي $u_L+u_R+u_C=u_g$ مع $R=r+r'$: $$L\frac{d^2q}{dt^2}+(R-K)\frac{dq}{dt}+\frac qC=0.$$</p>
<div class="su-key"><p><strong>إذا كان $K=R$</strong> يختفي حد الخمود: $\frac{d^2q}{dt^2}+\frac q{LC}=0$. التذبذبات <strong>جيبية</strong> دورها $T_0=2\pi\sqrt{LC}$.</p></div>
<ul><li>القدرة الممنوحة $Ki^2$ والقدرة المبددة $Ri^2$: تتعادلان.</li><li>إذا كان $K\lt R$: الخمود أضعف لكنه باق.</li></ul>
<aside class="su-focus" data-kind="cond"><p>$K$ بالأوم. ويجب أن تساوي المقاومة <strong>الكلية</strong> $r+r'$ وليس فقط $r'$.</p></aside>`),
    child: L(
R`<p>Quelqu’un pousse la balançoire à chaque passage, juste assez pour compenser le frottement. Trop peu : elle s’arrête doucement. Juste ce qu’il faut : elle continue pareil.</p>`,
R`<p>Someone pushes the swing at each pass, just enough to make up for friction. Too little: it slowly stops. Just right: it goes on the same.</p>`,
R`<p>شخص يدفع الأرجوحة في كل مرور بما يكفي لتعويض الاحتكاك. قليل جدا: تتوقف ببطء. بالقدر المناسب: تستمر كما هي.</p>`),
    alt: [alt('steps', R`<ol><li>Maille : $L\frac{di}{dt}+Ri+\frac qC=Ki$.</li><li>Regroupe : $L\frac{di}{dt}+(R-K)i+\frac qC=0$.</li><li>Remplace $i=\frac{dq}{dt}$.</li><li>Demande que le terme en $\frac{dq}{dt}$ s’annule : $K=R$.</li></ol>`, R`<ol><li>Loop: $L\frac{di}{dt}+Ri+\frac qC=Ki$.</li><li>Group: $L\frac{di}{dt}+(R-K)i+\frac qC=0$.</li><li>Replace $i=\frac{dq}{dt}$.</li><li>Ask for the $\frac{dq}{dt}$ term to vanish: $K=R$.</li></ol>`, R`<ol><li>الحلقة: $L\frac{di}{dt}+Ri+\frac qC=Ki$.</li><li>نجمع: $L\frac{di}{dt}+(R-K)i+\frac qC=0$.</li><li>نعوض $i=\frac{dq}{dt}$.</li><li>نطلب انعدام الحد في $\frac{dq}{dt}$: $K=R$.</li></ol>`)],
    stages: {
      understand: [
        q('o9-u1', 1, s9, L('Quel est le rôle du générateur $G$ ?', 'What is the role of the generator $G$?', 'ما دور المولد $G$؟'), L('Compenser l’énergie perdue par effet Joule', 'Make up for the energy lost by the Joule effect', 'تعويض الطاقة المبددة بمفعول جول'), [
          [L('Charger le condensateur au départ', 'Charge the capacitor at the start', 'شحن المكثف في البداية'), L('C’est le rôle du générateur $E$.', 'That is the role of the generator $E$.', 'هذا دور المولد $E$.'), 'entretien'],
          [L('Diminuer la période', 'Reduce the period', 'تقليص الدور'), L('La période reste fixée par $L$ et $C$.', 'The period is still set by $L$ and $C$.', 'يبقى الدور محددا بـ$L$ و$C$.'), 'periode'],
          [L('Supprimer la résistance de la bobine', 'Remove the resistance of the coil', 'حذف مقاومة الوشيعة'), L('$r$ existe toujours ; sa perte est compensée.', '$r$ still exists; its loss is made up for.', '$r$ موجودة دائما؛ ويتم تعويض ضياعها.'), 'entretien']],
          L('$G$ fournit $Ki^2$ pendant que la résistance perd $Ri^2$.', '$G$ supplies $Ki^2$ while the resistance loses $Ri^2$.', '$G$ يمنح $Ki^2$ بينما تبدد المقاومة $Ri^2$.')),
        q('o9-u2', 1, s9, L('La tension du générateur d’entretien est…', 'The voltage of the sustaining generator is…', 'توتر مولد الصيانة هو…'), L('proportionnelle à $i$', 'proportional to $i$', 'متناسب مع $i$'), [
          [L('constante', 'constant', 'ثابت'), L('Une tension constante ne compense pas $Ri$ à chaque instant.', 'A constant voltage does not make up for $Ri$ at every moment.', 'توتر ثابت لا يعوض $Ri$ في كل لحظة.'), 'entretien'],
          [L('proportionnelle à $q$', 'proportional to $q$', 'متناسب مع $q$'), L('Cela changerait le terme en $\\frac qC$, donc la période.', 'That would change the $\\frac qC$ term, so the period.', 'ذلك يغير الحد $\\frac qC$ أي الدور.'), 'entretien'],
          [L('nulle', 'zero', 'منعدم'), L('Alors rien n’est compensé.', 'Then nothing is made up for.', 'عندئذ لا يعوض شيء.'), 'entretien']],
          L('$u_g=Ki$, avec $K$ en ohms.', '$u_g=Ki$, with $K$ in ohms.', '$u_g=Ki$ مع $K$ بالأوم.')),
        q('o9-u3', 1, s9, L('Pour des oscillations sinusoïdales, il faut…', 'For sinusoidal oscillations, we need…', 'للحصول على تذبذبات جيبية يجب…'), '$K=r+r\'$', [
          ['$K=r\'$', L('La bobine perd aussi de l’énergie dans $r$.', 'The coil also loses energy in $r$.', 'الوشيعة تبدد الطاقة أيضا في $r$.'), 'entretien'],
          ['$K=0$', L('C’est le circuit sans entretien.', 'That is the circuit without sustaining.', 'هذه الدارة بدون صيانة.'), 'entretien'],
          ['$K=\\sqrt{LC}$', L('$\\sqrt{LC}$ est un temps, pas une résistance.', '$\\sqrt{LC}$ is a time, not a resistance.', '$\\sqrt{LC}$ زمن وليس مقاومة.'), 'unite']],
          L('Le terme $(R-K)\\frac{dq}{dt}$ s’annule si $K=R$, c’est-à-dire $K=r+r\'$.', 'The term $(R-K)\\frac{dq}{dt}$ vanishes if $K=R$, that is $K=r+r\'$.', 'ينعدم الحد $(R-K)\\frac{dq}{dt}$ إذا كان $K=R$ أي $K=r+r\'$.'))],
      apply: [
        q('o9-a1', 2, s9, L('$r=12\\,\\Omega$ et $r\'=28\\,\\Omega$. À quelle valeur règle-t-on $K$ ?', '$r=12\\,\\Omega$ and $r\'=28\\,\\Omega$. What value of $K$ is needed?', '$r=12\\,\\Omega$ و$r\'=28\\,\\Omega$. على أي قيمة نضبط $K$؟'), '$40\\,\\Omega$', [
          ['$28\\,\\Omega$', L('Tu as oublié la bobine.', 'You forgot the coil.', 'نسيت الوشيعة.'), 'entretien'],
          ['$16\\,\\Omega$', L('On ajoute les résistances en série.', 'Resistances in series are added.', 'نجمع المقاومات على التوالي.'), 'calc'],
          ['$8{,}4\\,\\Omega$', L('C’est la formule en parallèle.', 'That is the parallel formula.', 'هذه صيغة التوازي.'), 'calc']],
          L('$K=r+r\'=12+28=40\\,\\Omega$.', '$K=r+r\'=12+28=40\\,\\Omega$.', '$K=r+r\'=12+28=40\\,\\Omega$.'),
          [L('Quel terme de l’équation doit s’annuler ?', 'Which term of the equation must vanish?', 'أي حد في المعادلة يجب أن ينعدم؟'), L('Utilise la résistance totale.', 'Use the total resistance.', 'استعمل المقاومة الكلية.')],
          [[L('Condition', 'Condition', 'الشرط'), L('$R-K=0$.', '$R-K=0$.', '$R-K=0$.')], [L('Total', 'Total', 'المجموع'), L('Ajoute $r$ et $r\'$.', 'Add $r$ and $r\'$.', 'اجمع $r$ و$r\'$.')]]),
        q('o9-a2', 2, s9, L('Oscillations entretenues, $K=40\\,\\Omega$, $i=0{,}10\\,\\text{A}$. Quelle puissance $G$ fournit-il ?', 'Sustained oscillations, $K=40\\,\\Omega$, $i=0.10\\,\\text{A}$. What power does $G$ supply?', 'تذبذبات مصانة و$K=40\\,\\Omega$ و$i=0{,}10\\,\\text{A}$. ما القدرة التي يمنحها $G$؟'), '$0{,}40\\,\\text{W}$', [
          ['$4{,}0\\,\\text{W}$', L('$Ki=4{,}0$ est la tension $u_g$, en volts.', '$Ki=4.0$ is the voltage $u_g$, in volts.', '$Ki=4{,}0$ هو التوتر $u_g$ بالفولط.'), 'entretien'],
          ['$0{,}20\\,\\text{W}$', L('Pas de facteur $\\frac12$ : c’est la puissance à cet instant.', 'No factor $\\frac12$: it is the power at that moment.', 'لا عامل $\\frac12$: إنها القدرة في تلك اللحظة.'), 'calc'],
          ['$0\\,\\text{W}$', L('$G$ fournit de l’énergie dès que $i$ n’est pas nulle.', '$G$ supplies energy whenever $i$ is not zero.', '$G$ يمنح الطاقة متى كانت $i$ غير منعدمة.'), 'entretien']],
          L('$P=u_g\\,i=Ki^2=40\\times0{,}10^2=0{,}40\\,\\text{W}$.', '$P=u_g\\,i=Ki^2=40\\times0.10^2$, that is $0{,}40\\,\\text{W}$.', '$P=u_g\\,i=Ki^2=40\\times0{,}10^2=0{,}40\\,\\text{W}$.'),
          [L('Puissance d’un générateur : tension fois intensité.', 'Power of a generator: voltage times current.', 'قدرة مولد: التوتر في الشدة.'), L('Remplace $u_g$ par $Ki$.', 'Replace $u_g$ with $Ki$.', 'عوض $u_g$ بـ$Ki$.')],
          [[L('Tension', 'Voltage', 'التوتر'), L('$u_g=Ki$.', '$u_g=Ki$.', '$u_g=Ki$.')], [L('Puissance', 'Power', 'القدرة'), L('Multiplie par $i$ encore une fois.', 'Multiply by $i$ once more.', 'اضرب في $i$ مرة أخرى.')]])],
      mastery: [
        q('o9-m1', 3, s9, L('$R=40\\,\\Omega$ et on règle $K=25\\,\\Omega$. Qu’observe-t-on ?', '$R=40\\,\\Omega$ and $K$ is set to $25\\,\\Omega$. What do we see?', '$R=40\\,\\Omega$ ونضبط $K=25\\,\\Omega$. ماذا نلاحظ؟'), L('Un amortissement, comme avec $15\\,\\Omega$ au total', 'Damping, as with $15\\,\\Omega$ in total', 'خمود كما لو كانت المقاومة الكلية $15\\,\\Omega$'), [
          [L('Des oscillations sinusoïdales', 'Sinusoidal oscillations', 'تذبذبات جيبية'), L('Il faudrait $K=R$.', 'That needs $K=R$.', 'يتطلب ذلك $K=R$.'), 'entretien'],
          [L('Une amplitude qui augmente', 'A growing amplitude', 'وسع يتزايد'), L('$G$ fournit moins que ce qui est perdu.', '$G$ supplies less than what is lost.', '$G$ يمنح أقل مما يضيع.'), 'entretien'],
          [L('Un amortissement, comme avec $65\\,\\Omega$ au total', 'Damping, as with $65\\,\\Omega$ in total', 'خمود كما لو كانت المقاومة الكلية $65\\,\\Omega$'), L('$K$ se retranche de $R$.', '$K$ is subtracted from $R$.', '$K$ تطرح من $R$.'), 'signe']],
          L('Le coefficient de $\\frac{dq}{dt}$ est $R-K=15\\,\\Omega$ : il reste un amortissement, plus faible.', 'The coefficient of $\\frac{dq}{dt}$ is $R-K=15\\,\\Omega$: weaker damping remains.', 'معامل $\\frac{dq}{dt}$ هو $R-K=15\\,\\Omega$: يبقى خمود أضعف.'),
          [L('Calcule $R-K$ et regarde son signe.', 'Compute $R-K$ and look at its sign.', 'احسب $R-K$ وانظر إلى إشارتها.')], [[L('Coefficient', 'Coefficient', 'المعامل'), L('Le terme est $(R-K)\\frac{dq}{dt}$.', 'The term is $(R-K)\\frac{dq}{dt}$.', 'الحد هو $(R-K)\\frac{dq}{dt}$.')], [L('Interpréter', 'Interpret', 'التأويل'), L('Positif : perte ; nul : sinusoïde.', 'Positive: loss; zero: sine wave.', 'موجب: ضياع؛ منعدم: منحنى جيبي.')]]),
        q('o9-m2', 3, s9, L('Oscillations entretenues : $K=50\\,\\Omega$, $L=0{,}10\\,\\text{H}$, $T_0=2{,}0\\,\\text{ms}$ et $\\pi^2=10$. La bobine a $r=10\\,\\Omega$. Trouve $r\'$ et $C$.', 'Sustained oscillations: $K=50\\,\\Omega$, $L=0.10\\,\\text{H}$, $T_0=2.0\\,\\text{ms}$ and $\\pi^2=10$. The coil has $r=10\\,\\Omega$. Find $r\'$ and $C$.', 'تذبذبات مصانة: $K=50\\,\\Omega$ و$L=0{,}10\\,\\text{H}$ و$T_0=2{,}0\\,\\text{ms}$ و$\\pi^2=10$. مقاومة الوشيعة $r=10\\,\\Omega$. أوجد $r\'$ و$C$.'), '$40\\,\\Omega$ ; $1{,}0\\,\\mu\\text{F}$', [
          ['$50\\,\\Omega$ ; $1{,}0\\,\\mu\\text{F}$', L('$K$ est la résistance totale : retire $r$.', '$K$ is the total resistance: subtract $r$.', '$K$ هي المقاومة الكلية: اطرح $r$.'), 'entretien'],
          ['$40\\,\\Omega$ ; $4{,}0\\,\\mu\\text{F}$', L('Il manque le $4$ dans $4\\pi^2$.', 'The $4$ in $4\\pi^2$ is missing.', 'ينقص $4$ في $4\\pi^2$.'), 'calc'],
          ['$60\\,\\Omega$ ; $1{,}0\\,\\mu\\text{F}$', L('$r\'=K-r$, pas $K+r$.', '$r\'=K-r$, not $K+r$.', '$r\'=K-r$ وليس $K+r$.'), 'signe']],
          L('$r\'=K-r=40\\,\\Omega$ et $C=\\frac{T_0^2}{4\\pi^2L}=\\frac{4\\times10^{-6}}{40\\times0{,}10}=10^{-6}\\,\\text{F}$ : $40\\,\\Omega$ ; $1{,}0\\,\\mu\\text{F}$.', '$r\'=K-r=40\\,\\Omega$ and $C=\\frac{T_0^2}{4\\pi^2L}=\\frac{4\\times10^{-6}}{40\\times0.10}=10^{-6}\\,\\text{F}$: $40\\,\\Omega$ ; $1{,}0\\,\\mu\\text{F}$.', '$r\'=K-r=40\\,\\Omega$ و$C=\\frac{T_0^2}{4\\pi^2L}=\\frac{4\\times10^{-6}}{40\\times0{,}10}=10^{-6}\\,\\text{F}$: $40\\,\\Omega$ ; $1{,}0\\,\\mu\\text{F}$.'),
          [L('Deux questions séparées : l’entretien donne $r\'$, la période donne $C$.', 'Two separate questions: the sustaining gives $r\'$, the period gives $C$.', 'سؤالان منفصلان: الصيانة تعطي $r\'$ والدور يعطي $C$.')], [[L('Résistance', 'Resistance', 'المقاومة'), L('$K=r+r\'$.', '$K=r+r\'$.', '$K=r+r\'$.')], [L('Capacité', 'Capacitance', 'السعة'), L('$C=\\frac{T_0^2}{4\\pi^2L}$, en SI.', '$C=\\frac{T_0^2}{4\\pi^2L}$, in SI.', '$C=\\frac{T_0^2}{4\\pi^2L}$ بالنظام العالمي.')]])]
    }
  };
  review('o9', [
    ['definition', L('Entretenir les oscillations', 'Sustaining the oscillations', 'صيانة التذبذبات'), L('Rendre à chaque instant l’énergie perdue par effet Joule.', 'Give back at every moment the energy lost by the Joule effect.', 'تعويض الطاقة المبددة بمفعول جول في كل لحظة.')],
    ['condition', L('Condition pour une sinusoïde avec $u_g=Ki$', 'Condition for a sine wave with $u_g=Ki$', 'شرط الحصول على منحنى جيبي مع $u_g=Ki$'), '$K=r+r\'$'],
    ['mistake', L('L’entretien change-t-il la période ?', 'Does sustaining change the period?', 'هل تغير الصيانة الدور؟'), L('Non : elle vaut $T_0=2\\pi\\sqrt{LC}$.', 'No: it is $T_0=2\\pi\\sqrt{LC}$.', 'لا: يساوي $T_0=2\\pi\\sqrt{LC}$.')]], [
    ['relation', L('Écris l’équation en $q$ avec le générateur $G$.', 'Write the equation in $q$ with the generator $G$.', 'اكتب معادلة $q$ مع المولد $G$.'), '$L\\frac{d^2q}{dt^2}+(R-K)\\frac{dq}{dt}+\\frac qC=0$'],
    ['reasoning', L('Pourquoi $u_g$ doit-elle être proportionnelle à $i$ ?', 'Why must $u_g$ be proportional to $i$?', 'لماذا يجب أن يكون $u_g$ متناسبا مع $i$؟'), L('Pour compenser $Ri$ à chaque instant, quel que soit $i$.', 'To cancel $Ri$ at every moment, whatever $i$ is.', 'لتعويض $Ri$ في كل لحظة مهما كانت $i$.')],
    ['reasoning', L('Que se passe-t-il si $K\\lt R$ ?', 'What happens if $K\\lt R$?', 'ماذا يحدث إذا كان $K\\lt R$؟'), L('Un amortissement plus faible reste : le régime est pseudo-périodique si $R-K$ est faible.', 'Weaker damping remains: the regime is pseudo-periodic if $R-K$ is small.', 'يبقى خمود أضعف: النظام شبه دوري إذا كانت $R-K$ صغيرة.')]]);
})(window.SUITES);
