/* Circuit RLC · integrated challenges. Both are BleuPanda exercises (not official examinations, not in the booklet).
   Every value is recomputed in circuit-rlc/tools/math.js. */
(function (S) {
  const { R, L, q } = S.kit, c = (concept, x) => Object.assign(x, { concept });
  const s = L('Suivre un circuit du début à la fin', 'Follow a circuit from start to finish', 'تتبع دارة من البداية إلى النهاية'), z = L('Exploiter une courbe d’énergie', 'Use an energy curve', 'استغلال منحنى طاقة');
  S.challenges = [
    { id: 'ch1', requires: ['o1', 'o5', 'o8', 'o9'], title: L('Défi 1 · De la charge à l’entretien', 'Challenge 1 · From charging to sustaining', 'التحدي 1 · من الشحن إلى الصيانة'),
      intro: L(R`<p>Un condensateur $C=2{,}0\,\mu\text{F}$ est chargé sous $E=10\,\text{V}$, puis relié à une bobine $(L=0{,}20\,\text{H},\ r=15\,\Omega)$ en série avec $r'=25\,\Omega$. Travaille sur ta feuille, puis réponds.</p>`, R`<p>A capacitor $C=2.0\,\mu\text{F}$ is charged under $E=10\,\text{V}$, then connected to a coil $(L=0.20\,\text{H},\ r=15\,\Omega)$ in series with $r'=25\,\Omega$. Work on your sheet, then answer.</p>`, R`<p>شحن مكثف $C=2{,}0\,\mu\text{F}$ تحت $E=10\,\text{V}$ ثم ربط بوشيعة $(L=0{,}20\,\text{H},\ r=15\,\Omega)$ على التوالي مع $r'=25\,\Omega$. اشتغل على ورقتك ثم أجب.</p>`),
      questions: [
        c('o1', q('ch1-q1', 2, s, L('Énergie du circuit à $t=0$ ?', 'Energy of the circuit at $t=0$?', 'طاقة الدارة عند $t=0$؟'), '$0{,}10\\,\\text{mJ}$', [
          ['$0{,}20\\,\\text{mJ}$', L('Le facteur $\\frac12$ manque.', 'The factor $\\frac12$ is missing.', 'ينقص العامل $\\frac12$.'), 'calc'],
          ['$0{,}010\\,\\text{mJ}$', L('$E$ est au carré.', '$E$ is squared.', '$E$ مرفوع إلى المربع.'), 'calc'],
          ['$0{,}10\\,\\text{J}$', L('Vérifie la conversion de $C$.', 'Check the conversion of $C$.', 'تحقق من تحويل $C$.'), 'unite']],
          L('$\\frac12CE^2=\\frac12\\times2\\times10^{-6}\\times100=10^{-4}\\,\\text{J}=0{,}10\\,\\text{mJ}$.', '$\\frac12CE^2=\\frac12\\times2\\times10^{-6}\\times100=10^{-4}\\,\\text{J}=0{,}10\\,\\text{mJ}$.', '$\\frac12CE^2=\\frac12\\times2\\times10^{-6}\\times100=10^{-4}\\,\\text{J}=0{,}10\\,\\text{mJ}$.'),
          [L('$i(0)=0$ : un seul réservoir compte.', '$i(0)=0$: only one store counts.', '$i(0)=0$: خزان واحد فقط يحسب.')], [[L('Condensateur', 'Capacitor', 'المكثف'), L('$\\frac12CE^2$ en unités SI.', '$\\frac12CE^2$ in SI units.', '$\\frac12CE^2$ بوحدات النظام العالمي.')]])),
        c('o5', q('ch1-q2', 2, s, L('Pseudo-période (amortissement faible) ?', 'Pseudo-period (weak damping)?', 'شبه الدور (خمود ضعيف)؟'), '$\\approx4{,}0\\,\\text{ms}$', [
          ['$\\approx0{,}63\\,\\text{ms}$', L('Il manque $2\\pi$.', '$2\\pi$ is missing.', 'ينقص $2\\pi$.'), 'calc'],
          ['$\\approx2{,}0\\,\\text{ms}$', L('C’est la période de l’énergie.', 'That is the period of the energy.', 'هذا دور الطاقة.'), 'energie'],
          ['$\\approx4{,}0\\,\\text{s}$', L('$\\mu\\text{F}$ : multiplie par $10^{-6}$.', '$\\mu\\text{F}$: multiply by $10^{-6}$.', '$\\mu\\text{F}$: اضرب في $10^{-6}$.'), 'unite']],
          L('$T\\approx T_0=2\\pi\\sqrt{LC}=2\\pi\\sqrt{4\\times10^{-7}}$ : $\\approx4{,}0\\,\\text{ms}$.', '$T\\approx T_0=2\\pi\\sqrt{LC}=2\\pi\\sqrt{4\\times10^{-7}}$: $\\approx4{,}0\\,\\text{ms}$.', '$T\\approx T_0=2\\pi\\sqrt{LC}=2\\pi\\sqrt{4\\times10^{-7}}$: $\\approx4{,}0\\,\\text{ms}$.'),
          [L('$T\\approx T_0$.', '$T\\approx T_0$.', '$T\\approx T_0$.')], [[L('Produit', 'Product', 'الجداء'), L('$LC=0{,}20\\times2\\times10^{-6}$.', '$LC=0.20\\times2\\times10^{-6}$.', '$LC=0{,}20\\times2\\times10^{-6}$.')]])),
        c('o8', q('ch1-q3', 3, s, L('Plus tard, un maximum de $u_C$ vaut $8{,}0\\,\\text{V}$. Énergie perdue depuis $t=0$ ?', 'Later, a maximum of $u_C$ is $8.0\\,\\text{V}$. Energy lost since $t=0$?', 'لاحقا، قيمة قصوى لـ$u_C$ هي $8{,}0\\,\\text{V}$. الطاقة المبددة منذ $t=0$؟'), '$36\\,\\mu\\text{J}$', [
          ['$4{,}0\\,\\mu\\text{J}$', L('$(10-8)^2$ n’est pas $10^2-8^2$.', '$(10-8)^2$ is not $10^2-8^2$.', '$(10-8)^2$ ليست $10^2-8^2$.'), 'calc'],
          ['$64\\,\\mu\\text{J}$', L('C’est l’énergie qui reste.', 'That is the energy that remains.', 'هذه الطاقة المتبقية.'), 'energie'],
          ['$20\\,\\mu\\text{J}$', L('L’énergie n’est pas proportionnelle à $u_C$.', 'The energy is not proportional to $u_C$.', 'الطاقة ليست متناسبة مع $u_C$.'), 'energie']],
          L('$\\frac12C(10^2-8^2)=10^{-6}\\times36=36\\,\\mu\\text{J}$.', '$\\frac12C(10^2-8^2)=10^{-6}\\times36=36\\,\\mu\\text{J}$.', '$\\frac12C(10^2-8^2)=10^{-6}\\times36=36\\,\\mu\\text{J}$.'),
          [L('Au maximum de $u_C$, $i=0$.', 'At the maximum of $u_C$, $i=0$.', 'عند القيمة القصوى لـ$u_C$: $i=0$.')], [[L('Deux énergies', 'Two energies', 'طاقتان'), L('Calcule $\\frac12Cu_C^2$ deux fois, puis soustrais.', 'Compute $\\frac12Cu_C^2$ twice, then subtract.', 'احسب $\\frac12Cu_C^2$ مرتين ثم اطرح.')]])),
        c('o9', q('ch1-q4', 3, s, L('On ajoute $u_g=Ki$. Quelle valeur de $K$ garde l’amplitude constante ?', 'We add $u_g=Ki$. Which value of $K$ keeps the amplitude constant?', 'نضيف $u_g=Ki$. أي قيمة لـ$K$ تحافظ على وسع ثابت؟'), '$40\\,\\Omega$', [
          ['$25\\,\\Omega$', L('La bobine perd aussi de l’énergie.', 'The coil loses energy too.', 'الوشيعة تبدد الطاقة أيضا.'), 'entretien'],
          ['$15\\,\\Omega$', L('$r\'$ perd aussi de l’énergie.', '$r\'$ loses energy too.', '$r\'$ تبدد الطاقة أيضا.'), 'entretien'],
          ['$10\\,\\Omega$', L('On ajoute les résistances, on ne les soustrait pas.', 'Resistances are added, not subtracted.', 'تجمع المقاومات ولا تطرح.'), 'calc']],
          L('$K=r+r\'=15+25=40\\,\\Omega$.', '$K=r+r\'=15+25=40\\,\\Omega$.', '$K=r+r\'=15+25=40\\,\\Omega$.'),
          [L('Annule le terme en $\\frac{dq}{dt}$.', 'Make the $\\frac{dq}{dt}$ term vanish.', 'اجعل الحد في $\\frac{dq}{dt}$ منعدما.')], [[L('Total', 'Total', 'المجموع'), L('Utilise toute la résistance du circuit.', 'Use the whole resistance of the circuit.', 'استعمل كل مقاومة الدارة.')]]))] },
    { id: 'ch2', requires: ['o5', 'o6', 'o7'], title: L('Défi 2 · Tout trouver avec une courbe d’énergie', 'Challenge 2 · Find everything from an energy curve', 'التحدي 2 · إيجاد كل شيء من منحنى طاقة'),
      intro: L(R`<p>Circuit LC idéal, $C=50\,\mu\text{F}$. La courbe $E_e(t)$ a pour maximum $0{,}90\,\text{mJ}$, et deux maximums successifs sont séparés de $1{,}0\,\text{ms}$. Prends $\pi^2=10$.</p>`, R`<p>Ideal LC circuit, $C=50\,\mu\text{F}$. The curve $E_e(t)$ has maximum $0.90\,\text{mJ}$, and two successive maxima are $1.0\,\text{ms}$ apart. Use $\pi^2=10$.</p>`, R`<p>دارة LC مثالية، $C=50\,\mu\text{F}$. القيمة القصوى لـ$E_e(t)$ هي $0{,}90\,\text{mJ}$ والفارق بين قيمتين قصويين متتاليتين $1{,}0\,\text{ms}$. خذ $\pi^2=10$.</p>`),
      questions: [
        c('o7', q('ch2-q1', 2, z, L('Période propre $T_0$ ?', 'Natural period $T_0$?', 'الدور الخاص $T_0$؟'), '$2{,}0\\,\\text{ms}$', [
          ['$1{,}0\\,\\text{ms}$', L('C’est la période de $E_e$.', 'That is the period of $E_e$.', 'هذا دور $E_e$.'), 'energie'],
          ['$0{,}50\\,\\text{ms}$', L('Il faut multiplier par 2.', 'Multiply by 2.', 'يجب الضرب في 2.'), 'energie'],
          ['$4{,}0\\,\\text{ms}$', L('Un seul facteur 2.', 'One factor 2 only.', 'عامل 2 واحد فقط.'), 'calc']],
          L('$\\frac{T_0}2=1{,}0\\,\\text{ms}$, donc $T_0=2{,}0\\,\\text{ms}$.', '$\\frac{T_0}2=1.0\\,\\text{ms}$, so $T_0=2{,}0\\,\\text{ms}$.', '$\\frac{T_0}2=1{,}0\\,\\text{ms}$ إذن $T_0=2{,}0\\,\\text{ms}$.'),
          [L('L’énergie dépend de $u_C^2$.', 'The energy depends on $u_C^2$.', 'الطاقة تتعلق بـ$u_C^2$.')], [[L('Lien', 'Link', 'الربط'), L('Compare la période de $u_C^2$ à celle de $u_C$.', 'Compare the period of $u_C^2$ with that of $u_C$.', 'قارن دور $u_C^2$ بدور $u_C$.')]])),
        c('o7', q('ch2-q2', 3, z, L('Amplitude $U_m$ ?', 'Amplitude $U_m$?', 'الوسع $U_m$؟'), '$6{,}0\\,\\text{V}$', [
          ['$36\\,\\text{V}$', L('C’est $U_m^2$.', 'That is $U_m^2$.', 'هذه $U_m^2$.'), 'calc'],
          ['$4{,}2\\,\\text{V}$', L('Le facteur 2 manque : $U_m^2=\\frac{2E}C$.', 'The factor 2 is missing: $U_m^2=\\frac{2E}C$.', 'ينقص العامل 2: $U_m^2=\\frac{2E}C$.'), 'calc'],
          ['$190\\,\\text{V}$', L('Convertis les mJ en J.', 'Convert mJ to J.', 'حول mJ إلى J.'), 'unite']],
          L('$U_m=\\sqrt{\\frac{2E_T}C}=\\sqrt{\\frac{1{,}8\\times10^{-3}}{50\\times10^{-6}}}=\\sqrt{36}=6{,}0\\,\\text{V}$.', '$U_m=\\sqrt{\\frac{2E_T}C}=\\sqrt{\\frac{1.8\\times10^{-3}}{50\\times10^{-6}}}=\\sqrt{36}=6{,}0\\,\\text{V}$.', '$U_m=\\sqrt{\\frac{2E_T}C}=\\sqrt{\\frac{1{,}8\\times10^{-3}}{50\\times10^{-6}}}=\\sqrt{36}=6{,}0\\,\\text{V}$.'),
          [L('Le maximum de $E_e$ est $\\frac12CU_m^2$.', 'The maximum of $E_e$ is $\\frac12CU_m^2$.', 'القيمة القصوى لـ$E_e$ هي $\\frac12CU_m^2$.')], [[L('Isoler', 'Isolate', 'العزل'), L('$U_m^2=\\frac{2E_T}C$, puis la racine.', '$U_m^2=\\frac{2E_T}C$, then the root.', '$U_m^2=\\frac{2E_T}C$ ثم الجذر.')]])),
        c('o5', q('ch2-q3', 3, z, L('Inductance $L$ ?', 'Inductance $L$?', 'معامل التحريض $L$؟'), '$2{,}0\\,\\text{mH}$', [
          ['$0{,}50\\,\\text{mH}$', L('Tu as utilisé la période de l’énergie.', 'You used the period of the energy.', 'استعملت دور الطاقة.'), 'energie'],
          ['$8{,}0\\,\\text{mH}$', L('Il manque le 4 de $4\\pi^2$.', 'The 4 of $4\\pi^2$ is missing.', 'ينقص 4 في $4\\pi^2$.'), 'calc'],
          ['$2{,}0\\,\\text{H}$', L('$\\frac{4\\times10^{-6}}{2\\times10^{-3}}=2\\times10^{-3}$.', '$\\frac{4\\times10^{-6}}{2\\times10^{-3}}=2\\times10^{-3}$.', '$\\frac{4\\times10^{-6}}{2\\times10^{-3}}=2\\times10^{-3}$.'), 'unite']],
          L('$L=\\frac{T_0^2}{4\\pi^2C}=\\frac{4\\times10^{-6}}{40\\times50\\times10^{-6}}=2\\times10^{-3}\\,\\text{H}=2{,}0\\,\\text{mH}$.', '$L=\\frac{T_0^2}{4\\pi^2C}=\\frac{4\\times10^{-6}}{40\\times50\\times10^{-6}}=2\\times10^{-3}\\,\\text{H}=2{,}0\\,\\text{mH}$.', '$L=\\frac{T_0^2}{4\\pi^2C}=\\frac{4\\times10^{-6}}{40\\times50\\times10^{-6}}=2\\times10^{-3}\\,\\text{H}=2{,}0\\,\\text{mH}$.'),
          [L('Utilise $T_0$, pas la période lue.', 'Use $T_0$, not the period read.', 'استعمل $T_0$ وليس الدور المقروء.')], [[L('Carré', 'Square', 'المربع'), L('$T_0^2=4\\pi^2LC$.', '$T_0^2=4\\pi^2LC$.', '$T_0^2=4\\pi^2LC$.')]])),
        c('o6', q('ch2-q4', 3, z, L('Intensité maximale $I_m$ ?', 'Maximum current $I_m$?', 'الشدة القصوى $I_m$؟'), '$\\approx0{,}95\\,\\text{A}$', [
          ['$\\approx0{,}90\\,\\text{A}$', L('C’est $I_m^2$.', 'That is $I_m^2$.', 'هذه $I_m^2$.'), 'calc'],
          ['$\\approx0{,}67\\,\\text{A}$', L('Le facteur 2 manque dans $\\frac{2E_T}L$.', 'The factor 2 is missing in $\\frac{2E_T}L$.', 'ينقص العامل 2 في $\\frac{2E_T}L$.'), 'calc'],
          ['$\\approx0{,}15\\,\\text{A}$', L('$\\frac{q_m}{T_0}$ : il manque $2\\pi$.', '$\\frac{q_m}{T_0}$: $2\\pi$ is missing.', '$\\frac{q_m}{T_0}$: ينقص $2\\pi$.'), 'courant']],
          L('$I_m=\\sqrt{\\frac{2E_T}L}=\\sqrt{\\frac{1{,}8\\times10^{-3}}{2\\times10^{-3}}}=\\sqrt{0{,}90}$ : $\\approx0{,}95\\,\\text{A}$.', '$I_m=\\sqrt{\\frac{2E_T}L}=\\sqrt{\\frac{1.8\\times10^{-3}}{2\\times10^{-3}}}=\\sqrt{0.90}$: $\\approx0{,}95\\,\\text{A}$.', '$I_m=\\sqrt{\\frac{2E_T}L}=\\sqrt{\\frac{1{,}8\\times10^{-3}}{2\\times10^{-3}}}=\\sqrt{0{,}90}$: $\\approx0{,}95\\,\\text{A}$.'),
          [L('Quand $u_C=0$, toute l’énergie est dans la bobine.', 'When $u_C=0$, all the energy is in the coil.', 'عندما $u_C=0$ تكون كل الطاقة في الوشيعة.')], [[L('Énergie', 'Energy', 'الطاقة'), L('$E_T=\\frac12LI_m^2$.', '$E_T=\\frac12LI_m^2$.', '$E_T=\\frac12LI_m^2$.')]]))] }
  ];
})(window.SUITES);
