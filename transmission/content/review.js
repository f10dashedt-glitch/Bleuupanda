/* Transmission de puissance · integrated challenges, flashcards and active-recall prompts. Pre-authored.
   The three challenges are practice exercises written for this module (not official exam papers):
   a winch with a two-stage reducer, sizing a gear pair, and a pump driven by a worm gear and a crank.
   Every value is rechecked by transmission/tools/math.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const N = (s) => L(s, s.replace(/\{,\}/g, '.'), s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });

  S.challenges = [
    /* ───────── Défi 1 · Treuil ───────── */
    { id: 'ch1', requires: ['t2', 't4', 't6', 't7', 't13'],
      title: L('Défi 1 · Le treuil de chantier', 'Challenge 1 · The site winch', 'التحدي 1 · رافعة الورش'),
      intro: L(
R`<p>Un moteur de $P_e=1{,}1$ kW tournant à $N_e=1400$ tr/min entraîne un réducteur à deux étages à contacts extérieurs : $Z_1=15$ (menant) / $Z_2=60$, puis $Z_3=14$ (menant, solidaire de $Z_2$) / $Z_4=56$. Chaque étage a un rendement de $0{,}95$. L’arbre de sortie porte un tambour de rayon $R=0{,}1$ m. (Exercice d’entraînement inventé pour ce module.)</p>`,
R`<p>A motor of $P_e=1.1$ kW turning at $N_e=1400$ rpm drives a two-stage reducer with external contacts: $Z_1=15$ (driving) / $Z_2=60$, then $Z_3=14$ (driving, fixed to $Z_2$) / $Z_4=56$. Each stage has efficiency $0.95$. The output shaft carries a drum of radius $R=0.1$ m. (Practice exercise written for this module.)</p>`,
R`<p>محرك قدرته $P_e=1{,}1$ kW يدور بـ $N_e=1400$ tr/min يدير مخفضا بطابقين بتماسات خارجية: $Z_1=15$ (قائدة) / $Z_2=60$ ثم $Z_3=14$ (قائدة مثبتة مع $Z_2$) / $Z_4=56$. مردود كل طابق $0{,}95$. عمود الخروج يحمل أسطوانة شعاعها $R=0{,}1$ m. (تمرين تدريبي كتب لهذه الوحدة.)</p>`),
      questions: [
        { id: 'ch1-q1', concept: 't6', difficulty: 2, skill: L('Rapport global', 'Overall ratio', 'النسبة الإجمالية'),
          stem: L(R`Que vaut le rapport global $r_g$ (en valeur positive) ?`, R`What is the overall ratio $r_g$ (positive value)?`, R`كم تساوي النسبة الإجمالية $r_g$ (قيمة موجبة)؟`),
          options: [
            ok(same(R`$r_g=\frac{1}{16}$`)),
            no(same(R`$r_g=\frac12$`), L('$\\frac14+\\frac14$ : les rapports se multiplient.', '$\\frac14+\\frac14$: ratios multiply.', '$\\frac14+\\frac14$: النسب تضرب.'), 'ratio-add'),
            no(same(R`$r_g=16$`), L('Rapport inversé : le réducteur ralentit.', 'Ratio inverted: the reducer slows down.', 'نسبة مقلوبة: المخفض يبطئ.'), 'ratio-inverse'),
            no(same(R`$r_g=\frac14$`), L('Un seul étage a été compté.', 'Only one stage was counted.', 'عددنا طابقا واحدا.'), 'ratio-add')
          ], answer: 0,
          explanation: L(R`$r_g=\frac{15\times14}{60\times56}=\frac{210}{3360}=\frac{1}{16}$ ; deux contacts extérieurs, donc même sens.`, R`$r_g=\frac{15\times14}{60\times56}=\frac{210}{3360}=\frac{1}{16}$; two external contacts, so same direction.`, R`$r_g=\frac{15\times14}{60\times56}=\frac{210}{3360}=\frac{1}{16}$؛ تماسان خارجيان إذن نفس الاتجاه.`) },
        { id: 'ch1-q2', concept: 't2', difficulty: 2, skill: L('Vitesse angulaire de sortie', 'Output angular speed', 'السرعة الزاوية للخروج'),
          stem: L(R`Quelle est la vitesse angulaire $\omega_s$ du tambour ?`, R`What is the drum’s angular speed $\omega_s$?`, R`ما السرعة الزاوية $\omega_s$ للأسطوانة؟`),
          options: [
            ok(N(R`$\omega_s\approx9{,}16$ rad/s`)),
            no(N(R`$\omega_s=87{,}5$ rad/s`), L('$87{,}5$ est $N_s$ en tr/min.', '$87.5$ is $N_s$ in rpm.', '$87{,}5$ هي $N_s$ بـ tr/min.'), 'rpm-rad'),
            no(N(R`$\omega_s\approx146{,}6$ rad/s`), L('C’est $\\omega_e$, la vitesse du moteur.', 'That is $\\omega_e$, the motor’s speed.', 'هذه $\\omega_e$ سرعة المحرك.'), 'chain-order'),
            no(N(R`$\omega_s\approx549{,}8$ rad/s`), L('$2\\pi\\times87{,}5$ : il manque la division par $60$.', '$2\\pi\\times87.5$: the division by $60$ is missing.', '$2\\pi\\times87{,}5$: تنقص القسمة على $60$.'), 'rpm-rad')
          ], answer: 0,
          explanation: L(R`$N_s=\frac{1400}{16}=87{,}5$ tr/min ; $\omega_s=\frac{\pi\times87{,}5}{30}\approx9{,}16$ rad/s.`, R`$N_s=\frac{1400}{16}=87.5$ rpm; $\omega_s=\frac{\pi\times87.5}{30}\approx9.16$ rad/s.`, R`$N_s=\frac{1400}{16}=87{,}5$ tr/min؛ $\omega_s=\frac{\pi\times87{,}5}{30}\approx9{,}16$ rad/s.`) },
        { id: 'ch1-q3', concept: 't4', difficulty: 2, skill: L('Puissance de sortie', 'Output power', 'قدرة الخروج'),
          stem: L(R`Quelle puissance arrive au tambour ?`, R`What power reaches the drum?`, R`ما القدرة التي تصل إلى الأسطوانة؟`),
          options: [
            ok(N(R`$P_s\approx993$ W`)),
            no(same(R`$P_s=1045$ W`), L('Un seul étage de rendement a été compté.', 'Only one stage’s efficiency was counted.', 'عددنا مردود طابق واحد.'), 'eta-add'),
            no(same(R`$P_s=990$ W`), L('On a retiré $5\\,\\%+5\\,\\%$ : les rendements se multiplient ($0{,}95^2=0{,}9025$).', 'Removed $5\\,\\%+5\\,\\%$: efficiencies multiply ($0.95^2=0.9025$).', 'طرحنا $5\\,\\%+5\\,\\%$: المردودات تضرب ($0{,}95^2=0{,}9025$).'), 'eta-add'),
            no(N(R`$P_s\approx1219$ W`), L('On a divisé par $\\eta_g$ : la sortie dépasserait l’entrée.', 'Divided by $\\eta_g$: the output would exceed the input.', 'قسمنا على $\\eta_g$: سيتجاوز الخروج الدخول.'), 'eta-inverse')
          ], answer: 0,
          explanation: L(R`$\eta_g=0{,}95^2=0{,}9025$ ; $P_s=0{,}9025\times1100\approx993$ W.`, R`$\eta_g=0.95^2=0.9025$; $P_s=0.9025\times1100\approx993$ W.`, R`$\eta_g=0{,}95^2=0{,}9025$؛ $P_s=0{,}9025\times1100\approx993$ W.`) },
        { id: 'ch1-q4', concept: 't7', difficulty: 3, skill: L('Couple sur le tambour', 'Torque on the drum', 'العزم على الأسطوانة'),
          stem: L(R`Quel couple reçoit le tambour ?`, R`What torque does the drum receive?`, R`ما العزم الذي تستقبله الأسطوانة؟`),
          options: [
            ok(N(R`$C_s\approx108{,}3$ N·m`)),
            no(N(R`$C_s\approx120{,}0$ N·m`), L('$\\frac{1100}{9{,}16}$ : le rendement a été oublié.', '$\\frac{1100}{9.16}$: the efficiency was forgotten.', '$\\frac{1100}{9{,}16}$: نسينا المردود.'), 'power-gain'),
            no(N(R`$C_s\approx0{,}42$ N·m`), L('On a multiplié $C_e$ par $r_g$ : un réducteur augmente le couple.', 'Multiplied $C_e$ by $r_g$: a reducer increases torque.', 'ضربنا $C_e$ في $r_g$: المخفض يزيد العزم.'), 'reducer-torque'),
            no(N(R`$C_s\approx11{,}3$ N·m`), L('On a divisé par $N_s$ en tr/min au lieu de $\\omega_s$.', 'Divided by $N_s$ in rpm instead of $\\omega_s$.', 'قسمنا على $N_s$ بـ tr/min بدل $\\omega_s$.'), 'rpm-rad')
          ], answer: 0,
          explanation: L(R`$C_s=\frac{P_s}{\omega_s}=\frac{992{,}75}{9{,}163}\approx108{,}3$ N·m (contrôle : $\frac{\eta_gC_e}{r_g}=0{,}9025\times7{,}503\times16\approx108{,}3$).`, R`$C_s=\frac{P_s}{\omega_s}=\frac{992.75}{9.163}\approx108.3$ N·m (check: $\frac{\eta_gC_e}{r_g}=0.9025\times7.503\times16\approx108.3$).`, R`$C_s=\frac{P_s}{\omega_s}=\frac{992{,}75}{9{,}163}\approx108{,}3$ N·m (تحقق: $\frac{\eta_gC_e}{r_g}=0{,}9025\times7{,}503\times16\approx108{,}3$).`) },
        { id: 'ch1-q5', concept: 't13', difficulty: 3, skill: L('Charge soulevée', 'Load lifted', 'الحمولة المرفوعة'),
          stem: L(R`Quelle force de levage le câble exerce-t-il ?`, R`What lifting force does the cable exert?`, R`ما قوة الرفع التي يطبقها الحبل؟`),
          options: [
            ok(N(R`$F\approx1083$ N`)),
            no(N(R`$F\approx10{,}8$ N`), L('$C_s\\times R$ : la force vaut $\\frac{C_s}{R}$.', '$C_s\\times R$: the force is $\\frac{C_s}{R}$.', '$C_s\\times R$: القوة تساوي $\\frac{C_s}{R}$.'), 'formula-swap'),
            no(N(R`$F\approx542$ N`), L('On a divisé par le diamètre $0{,}2$ m.', 'Divided by the diameter $0.2$ m.', 'قسمنا على القطر $0{,}2$ m.'), 'diam-radius'),
            no(N(R`$F\approx1200$ N`), L('Calculé avec $P_e$ : les pertes ont été oubliées.', 'Computed with $P_e$: the losses were forgotten.', 'حسبناها بـ $P_e$: نسينا الضياعات.'), 'power-gain')
          ], answer: 0,
          explanation: L(R`$F=\frac{C_s}{R}=\frac{108{,}3}{0{,}1}\approx1083$ N ; contrôle : $V=R\omega_s\approx0{,}916$ m/s et $FV\approx993$ W $=P_s$.`, R`$F=\frac{C_s}{R}=\frac{108.3}{0.1}\approx1083$ N; check: $V=R\omega_s\approx0.916$ m/s and $FV\approx993$ W $=P_s$.`, R`$F=\frac{C_s}{R}=\frac{108{,}3}{0{,}1}\approx1083$ N؛ تحقق: $V=R\omega_s\approx0{,}916$ m/s و$FV\approx993$ W $=P_s$.`) }
      ] },

    /* ───────── Défi 2 · Une paire d'engrenages ───────── */
    { id: 'ch2', requires: ['t3', 't5', 't7', 't8', 't9'],
      title: L('Défi 2 · Dimensionner une paire d’engrenages', 'Challenge 2 · Sizing a gear pair', 'التحدي 2 · تحديد أبعاد زوج مسننات'),
      intro: L(
R`<p>On doit relier deux arbres parallèles distants de $a=96$ mm par deux roues cylindriques à denture droite de module $m=2$ mm (contact extérieur), avec un rapport $r=\frac{Z_1}{Z_2}=\frac13$. Le pignon $Z_1$ est menant ; il tourne à $1200$ tr/min et transmet un couple $C_1=12$ N·m. Rendement de la paire : $0{,}98$. (Exercice d’entraînement inventé pour ce module.)</p>`,
R`<p>Two parallel shafts $a=96$ mm apart must be connected by two spur wheels with module $m=2$ mm (external contact), with ratio $r=\frac{Z_1}{Z_2}=\frac13$. Pinion $Z_1$ is driving; it turns at $1200$ rpm and carries a torque $C_1=12$ N·m. Efficiency of the pair: $0.98$. (Practice exercise written for this module.)</p>`,
R`<p>يجب ربط عمودين متوازيين المسافة بينهما $a=96$ mm بعجلتين أسطوانيتين بأسنان مستقيمة معيارهما $m=2$ mm (تماس خارجي) بنسبة $r=\frac{Z_1}{Z_2}=\frac13$. الترس $Z_1$ قائد؛ يدور بـ $1200$ tr/min وينقل عزما $C_1=12$ N·m. مردود الزوج: $0{,}98$. (تمرين تدريبي كتب لهذه الوحدة.)</p>`),
      questions: [
        { id: 'ch2-q1', concept: 't9', difficulty: 2, skill: L('Nombres de dents', 'Numbers of teeth', 'عدد الأسنان'),
          stem: L(R`Que valent $Z_1$ et $Z_2$ ?`, R`What are $Z_1$ and $Z_2$?`, R`كم يساوي $Z_1$ و$Z_2$؟`),
          options: [
            ok(same(R`$Z_1=24$ et $Z_2=72$`)),
            no(same(R`$Z_1=12$ et $Z_2=36$`), L('On a utilisé $a$ au lieu de $2a$ dans $Z_2=\\frac{2a}{m(1+r)}$.', 'Used $a$ instead of $2a$ in $Z_2=\\frac{2a}{m(1+r)}$.', 'استعملنا $a$ بدل $2a$ في $Z_2=\\frac{2a}{m(1+r)}$.'), 'diam-radius'),
            no(same(R`$Z_1=48$ et $Z_2=144$`), L('Formule du contact intérieur ($1-r$).', 'Internal-contact formula ($1-r$).', 'صيغة التماس الداخلي ($1-r$).'), 'entraxe-type'),
            no(same(R`$Z_1=72$ et $Z_2=24$`), L('Le pignon menant ($r=\\frac13$) est la plus petite roue.', 'The driving pinion ($r=\\frac13$) is the smaller wheel.', 'الترس القائد ($r=\\frac13$) هو العجلة الأصغر.'), 'ratio-inverse')
          ], answer: 0,
          explanation: L(R`$Z_2=\frac{2\times96}{2(1+\frac13)}=\frac{96}{4/3}=72$ ; $Z_1=24$. Contrôle : $a=\frac{2(24+72)}{2}=96$ mm.`, R`$Z_2=\frac{2\times96}{2(1+\frac13)}=\frac{96}{4/3}=72$; $Z_1=24$. Check: $a=\frac{2(24+72)}{2}=96$ mm.`, R`$Z_2=\frac{2\times96}{2(1+\frac13)}=\frac{96}{4/3}=72$؛ $Z_1=24$. تحقق: $a=\frac{2(24+72)}{2}=96$ mm.`) },
        { id: 'ch2-q2', concept: 't8', difficulty: 2, skill: L('Diamètre de tête du pignon', 'Tip diameter of the pinion', 'قطر رأس الترس'),
          stem: L(R`Quel est le diamètre de tête $d_{a1}$ du pignon ?`, R`What is the pinion’s tip diameter $d_{a1}$?`, R`ما قطر رأس الترس $d_{a1}$؟`),
          options: [
            ok(same(R`$d_{a1}=52$ mm`)),
            no(same(R`$d_{a1}=50$ mm`), L('Une seule saillie : il en faut une de chaque côté, $d+2m$.', 'Only one addendum: one on each side is needed, $d+2m$.', 'بروز واحد: يلزم بروز من كل جهة، $d+2m$.'), 'gear-formula'),
            no(same(R`$d_{a1}=48$ mm`), L('C’est le diamètre primitif $d_1=mZ_1$.', 'That is the pitch diameter $d_1=mZ_1$.', 'هذا القطر الابتدائي $d_1=mZ_1$.'), 'gear-formula'),
            no(same(R`$d_{a1}=43$ mm`), L('C’est le diamètre de pied $d-2{,}5m$.', 'That is the root diameter $d-2.5m$.', 'هذا قطر القدم $d-2{,}5m$.'), 'gear-formula')
          ], answer: 0,
          explanation: L(R`$d_1=2\times24=48$ mm ; $d_{a1}=48+2\times2=52$ mm.`, R`$d_1=2\times24=48$ mm; $d_{a1}=48+2\times2=52$ mm.`, R`$d_1=2\times24=48$ mm؛ $d_{a1}=48+2\times2=52$ mm.`) },
        { id: 'ch2-q3', concept: 't5', difficulty: 1, skill: L('Vitesse de la roue', 'Speed of the wheel', 'سرعة العجلة'),
          stem: L(R`À quelle vitesse tourne la roue $Z_2$ ?`, R`How fast does wheel $Z_2$ turn?`, R`بأي سرعة تدور العجلة $Z_2$؟`),
          options: [
            ok(same(R`$N_2=400$ tr/min`)),
            no(same(R`$N_2=3600$ tr/min`), L('Rapport inversé.', 'Ratio inverted.', 'نسبة مقلوبة.'), 'ratio-inverse'),
            no(same(R`$N_2=1200$ tr/min`), L('Les deux roues n’ont pas la même fréquence de rotation.', 'The two wheels do not have the same rotational frequency.', 'العجلتان ليس لهما نفس تردد الدوران.'), 'ratio-inverse'),
            no(same(R`$N_2=800$ tr/min`), L('On a retiré un tiers au lieu de multiplier par un tiers.', 'Removed a third instead of multiplying by a third.', 'طرحنا الثلث بدل الضرب في الثلث.'), 'formula-swap')
          ], answer: 0,
          explanation: L(R`$N_2=rN_1=\frac{24}{72}\times1200=400$ tr/min.`, R`$N_2=rN_1=\frac{24}{72}\times1200=400$ rpm.`, R`$N_2=rN_1=\frac{24}{72}\times1200=400$ tr/min.`) },
        { id: 'ch2-q4', concept: 't3', difficulty: 2, skill: L('Effort sur la denture', 'Force on the teeth', 'الجهد على الأسنان'),
          stem: L(R`Quel effort tangentiel s’exerce sur la denture au diamètre primitif du pignon ?`, R`What tangential force acts on the teeth at the pinion’s pitch diameter?`, R`ما الجهد المماسي المطبق على الأسنان عند القطر الابتدائي للترس؟`),
          options: [
            ok(same(R`$F=500$ N`)),
            no(same(R`$F=250$ N`), L('On a divisé par le diamètre $0{,}048$ m au lieu du rayon.', 'Divided by the diameter $0.048$ m instead of the radius.', 'قسمنا على القطر $0{,}048$ m بدل الشعاع.'), 'diam-radius'),
            no(N(R`$F=0{,}5$ N`), L('Rayon laissé en mm ($24$).', 'Radius left in mm ($24$).', 'تركنا الشعاع بـ mm ($24$).'), 'mm-m'),
            no(N(R`$F\approx0{,}288$ N`), L('$C\\times R$ : la force vaut $\\frac{C}{R}$.', '$C\\times R$: the force is $\\frac{C}{R}$.', '$C\\times R$: القوة تساوي $\\frac{C}{R}$.'), 'formula-swap')
          ], answer: 0,
          explanation: L(R`$R_1=\frac{mZ_1}{2}=24$ mm $=0{,}024$ m ; $F=\frac{C_1}{R_1}=\frac{12}{0{,}024}=500$ N.`, R`$R_1=\frac{mZ_1}{2}=24$ mm $=0.024$ m; $F=\frac{C_1}{R_1}=\frac{12}{0.024}=500$ N.`, R`$R_1=\frac{mZ_1}{2}=24$ mm $=0{,}024$ m؛ $F=\frac{C_1}{R_1}=\frac{12}{0{,}024}=500$ N.`) },
        { id: 'ch2-q5', concept: 't7', difficulty: 2, skill: L('Couple sur la roue', 'Torque on the wheel', 'العزم على العجلة'),
          stem: L(R`Quel couple reçoit l’arbre de la roue $Z_2$ ?`, R`What torque does the shaft of wheel $Z_2$ receive?`, R`ما العزم الذي يستقبله عمود العجلة $Z_2$؟`),
          options: [
            ok(N(R`$C_2\approx35{,}3$ N·m`)),
            no(same(R`$C_2=36$ N·m`), L('Couple idéal : le rendement $0{,}98$ manque.', 'Ideal torque: the efficiency $0.98$ is missing.', 'العزم المثالي: ينقص المردود $0{,}98$.'), 'power-gain'),
            no(N(R`$C_2\approx3{,}92$ N·m`), L('On a multiplié par $r$ : une roue plus grande reçoit plus de couple.', 'Multiplied by $r$: a bigger wheel receives more torque.', 'ضربنا في $r$: العجلة الأكبر تستقبل عزما أكبر.'), 'reducer-torque'),
            no(N(R`$C_2\approx36{,}7$ N·m`), L('On a divisé par $\\eta$.', 'Divided by $\\eta$.', 'قسمنا على $\\eta$.'), 'eta-inverse')
          ], answer: 0,
          explanation: L(R`$C_2=\frac{\eta C_1}{r}=0{,}98\times12\times3\approx35{,}3$ N·m.`, R`$C_2=\frac{\eta C_1}{r}=0.98\times12\times3\approx35.3$ N·m.`, R`$C_2=\frac{\eta C_1}{r}=0{,}98\times12\times3\approx35{,}3$ N·m.`) }
      ] },

    /* ───────── Défi 3 · Pompe ───────── */
    { id: 'ch3', requires: ['t10', 't11', 't12'],
      title: L('Défi 3 · La pompe doseuse', 'Challenge 3 · The metering pump', 'التحدي 3 · مضخة التجريع'),
      intro: L(
R`<p>Un moteur tournant à $1500$ tr/min entraîne une vis sans fin à un filet, qui mène une roue de $30$ dents. Sur l’arbre de la roue, une manivelle de rayon $30$ mm, fixée par une goupille, actionne par une bielle le piston d’une pompe de diamètre $40$ mm (simple effet). (Exercice d’entraînement inventé pour ce module.)</p>`,
R`<p>A motor turning at $1500$ rpm drives a single-start worm, which drives a $30$-tooth wheel. On the wheel’s shaft, a crank of radius $30$ mm, fixed by a pin, moves the piston of a pump of diameter $40$ mm (single-acting) through a connecting rod. (Practice exercise written for this module.)</p>`,
R`<p>محرك يدور بـ $1500$ tr/min يدير لولبا لا نهائيا بخيط واحد يقود عجلة بـ $30$ سنا. على عمود العجلة مرفق شعاعه $30$ mm مثبت بمسمار دبوسي يحرك بواسطة ذراع مكبس مضخة قطرها $40$ mm (أحادية الفعل). (تمرين تدريبي كتب لهذه الوحدة.)</p>`),
      questions: [
        { id: 'ch3-q1', concept: 't10', difficulty: 1, skill: L('Vitesse de la manivelle', 'Speed of the crank', 'سرعة المرفق'),
          stem: L(R`À quelle vitesse tourne la manivelle ?`, R`How fast does the crank turn?`, R`بأي سرعة يدور المرفق؟`),
          options: [
            ok(same(R`$N=50$ tr/min`)),
            no(same(R`$N=45\,000$ tr/min`), L('Rapport inversé : la vis sans fin réduit fortement.', 'Ratio inverted: the worm reduces strongly.', 'نسبة مقلوبة: اللولب اللانهائي يخفض كثيرا.'), 'ratio-inverse'),
            no(same(R`$N=100$ tr/min`), L('On a compté deux filets ; la vis n’en a qu’un.', 'Counted two starts; the worm has only one.', 'عددنا خيطين؛ للولب خيط واحد فقط.'), 'gear-type'),
            no(same(R`$N=1470$ tr/min`), L('On a soustrait $30$ : le rapport se multiplie.', 'Subtracted $30$: the ratio multiplies.', 'طرحنا $30$: النسبة تضرب.'), 'formula-swap')
          ], answer: 0,
          explanation: L(R`$r=\frac{1}{30}$ ; $N=\frac{1500}{30}=50$ tr/min.`, R`$r=\frac{1}{30}$; $N=\frac{1500}{30}=50$ rpm.`, R`$r=\frac{1}{30}$؛ $N=\frac{1500}{30}=50$ tr/min.`) },
        { id: 'ch3-q2', concept: 't11', difficulty: 1, skill: L('Course du piston', 'Piston stroke', 'شوط المكبس'),
          stem: L(R`Quelle est la course du piston ?`, R`What is the piston’s stroke?`, R`ما شوط المكبس؟`),
          options: [
            ok(same(R`$C=60$ mm`)),
            no(same(R`$C=30$ mm`), L('La course vaut deux fois le rayon de manivelle.', 'The stroke is twice the crank radius.', 'الشوط يساوي ضعف شعاع المرفق.'), 'transform'),
            no(same(R`$C=15$ mm`), L('On a divisé le rayon par $2$ au lieu de le doubler.', 'Halved the radius instead of doubling it.', 'قسمنا الشعاع على $2$ بدل مضاعفته.'), 'transform'),
            no(N(R`$C\approx188{,}5$ mm`), L('$2\\pi R$ est le chemin parcouru par le maneton, pas la course du piston.', '$2\\pi R$ is the path of the crank pin, not the piston’s stroke.', '$2\\pi R$ مسار محور المرفق وليس شوط المكبس.'), 'transform')
          ], answer: 0,
          explanation: L(R`Bielle-manivelle : $C=2R_{\text{manivelle}}=60$ mm.`, R`Crank and rod: $C=2R_{\text{crank}}=60$ mm.`, R`ذراع ومرفق: $C=2R=60$ mm.`) },
        { id: 'ch3-q3', concept: 't11', difficulty: 3, skill: L('Débit', 'Flow', 'الصبيب'),
          stem: L(R`Quel est le débit de la pompe ?`, R`What is the pump’s flow?`, R`ما صبيب المضخة؟`),
          options: [
            ok(N(R`$Q\approx3{,}77$ L/min`)),
            no(N(R`$Q\approx15{,}1$ L/min`), L('On a pris le diamètre $40$ mm comme rayon du piston.', 'Took the diameter $40$ mm as the piston radius.', 'أخذنا القطر $40$ mm كشعاع للمكبس.'), 'diam-radius'),
            no(N(R`$Q\approx1{,}88$ L/min`), L('Course prise égale au rayon de manivelle ($30$ mm).', 'Stroke taken equal to the crank radius ($30$ mm).', 'أخذنا الشوط مساويا لشعاع المرفق ($30$ mm).'), 'transform'),
            no(same(R`$Q\approx3770$ L/min`), L('Conversion : $0{,}00377$ m³ $=3{,}77$ L.', 'Conversion: $0.00377$ m³ $=3.77$ L.', 'التحويل: $0{,}00377$ m³ $=3{,}77$ L.'), 'mm-m')
          ], answer: 0,
          explanation: L(R`$Q=N\,C\,\pi R^2=50\times0{,}06\times\pi\times0{,}02^2\approx0{,}00377$ m³/min $\approx3{,}77$ L/min.`, R`$Q=N\,C\,\pi R^2=50\times0.06\times\pi\times0.02^2\approx0.00377$ m³/min $\approx3.77$ L/min.`, R`$Q=N\,C\,\pi R^2=50\times0{,}06\times\pi\times0{,}02^2\approx0{,}00377$ m³/min $\approx3{,}77$ L/min.`) },
        { id: 'ch3-q4', concept: 't12', difficulty: 2, skill: L('Liaison par goupille', 'Pinned joint', 'الربط بمسمار دبوسي'),
          stem: L('La manivelle est fixée sur son arbre par une goupille. Cette liaison est :', 'The crank is fixed on its shaft by a pin. This joint is:', 'المرفق مثبت على عموده بمسمار دبوسي. هذا الربط:'),
          options: [
            ok(L('par obstacle, démontable, indirecte', 'by obstacle, removable, indirect', 'بالعائق، قابل للفك، غير مباشر')),
            no(L('par adhérence, démontable, indirecte', 'by adhesion, removable, indirect', 'بالالتصاق، قابل للفك، غير مباشر'), L('La goupille traverse les deux pièces : c’est sa forme qui bloque.', 'The pin goes through both parts: its shape blocks the motion.', 'المسمار الدبوسي يخترق القطعتين: شكله هو الذي يمنع.'), 'link-criteria'),
            no(L('par obstacle, indémontable, indirecte', 'by obstacle, permanent, indirect', 'بالعائق، غير قابل للفك، غير مباشر'), L('Une goupille se chasse avec un chasse-goupille, sans abîmer les pièces.', 'A pin is driven out with a punch, without damaging the parts.', 'المسمار الدبوسي ينزع بأداة دون إتلاف القطع.'), 'link-criteria'),
            no(L('par obstacle, démontable, directe', 'by obstacle, removable, direct', 'بالعائق، قابل للفك، مباشر'), L('La goupille est un élément intermédiaire.', 'The pin is an intermediate part.', 'المسمار الدبوسي عنصر وسيط.'), 'link-criteria')
          ], answer: 0,
          explanation: L('Goupille : même case que la clavette dans le tableau du poster (obstacle, démontable, indirecte).', 'Pin: same box as the key in the poster’s table (obstacle, removable, indirect).', 'المسمار الدبوسي: نفس خانة الخابور في جدول الملصق (عائق، قابل للفك، غير مباشر).') }
      ] }
  ];

  /* ───────── Flashcards (spaced repetition) ───────── */
  const card = (id, concept, kind, front, back) => ({ id, concept, kind, front, back });
  const C = (id, concept, kind, f, b) => card(id, concept, kind, L(f[0], f[1], f[2]), L(b[0], b[1], b[2]));
  S.flashcards = [
    C('f-t1-1', 't1', 'definition', ['Les trois blocs d’une chaîne de puissance', 'The three blocks of a power chain', 'كتل سلسلة القدرة الثلاث'],
      [R`Moteur ($P_e=C_m\omega_m$) → transmission ($r$, $\eta$) → récepteur ($P_s=C_s\omega_s$ ou $F_sV_s$).`, R`Motor ($P_e=C_m\omega_m$) → transmission ($r$, $\eta$) → receiver ($P_s=C_s\omega_s$ or $F_sV_s$).`, R`المحرك ($P_e=C_m\omega_m$) ← النقل ($r$ و$\eta$) ← المستقبل ($P_s=C_s\omega_s$ أو $F_sV_s$).`]),
    C('f-t1-2', 't1', 'property', ['Puissance perdue', 'Power lost', 'القدرة الضائعة'],
      [R`$P_p=P_e-P_s=(1-\eta)P_e$, transformée en chaleur.`, R`$P_p=P_e-P_s=(1-\eta)P_e$, turned into heat.`, R`$P_p=P_e-P_s=(1-\eta)P_e$ تتحول إلى حرارة.`]),
    C('f-t1-3', 't1', 'mistake', ['« La transmission augmente la puissance »', '“The transmission increases power”', '«النقل يزيد القدرة»'],
      [R`Faux : elle échange vitesse et effort, et perd un peu. Toujours $P_s\le P_e$.`, R`False: it trades speed for force and loses a little. Always $P_s\le P_e$.`, R`خطأ: يبادل السرعة بالجهد ويضيع قليلا. دائما $P_s\le P_e$.`]),
    C('f-t2-1', 't2', 'property', [R`$N$ (tr/min) ↔ $\omega$ (rad/s)`, R`$N$ (rpm) ↔ $\omega$ (rad/s)`, R`$N$ (tr/min) ↔ $\omega$ (rad/s)`],
      [R`$\omega=\frac{\pi N}{30}$ et $N=\frac{30\omega}{\pi}$.`, R`$\omega=\frac{\pi N}{30}$ and $N=\frac{30\omega}{\pi}$.`, R`$\omega=\frac{\pi N}{30}$ و$N=\frac{30\omega}{\pi}$.`]),
    C('f-t2-2', 't2', 'property', ['Vitesse d’un point d’une roue', 'Speed of a point on a wheel', 'سرعة نقطة من عجلة'],
      [R`$V=R\omega$, avec $R=\frac{D}{2}$ en m et $\omega$ en rad/s.`, R`$V=R\omega$, with $R=\frac{D}{2}$ in m and $\omega$ in rad/s.`, R`$V=R\omega$ مع $R=\frac{D}{2}$ بالمتر و$\omega$ بـ rad/s.`]),
    C('f-t2-3', 't2', 'pattern', [R`$1500$ tr/min en rad/s`, R`$1500$ rpm in rad/s`, R`$1500$ tr/min بـ rad/s`],
      [R`$50\pi\approx157{,}1$ rad/s.`, R`$50\pi\approx157.1$ rad/s.`, R`$50\pi\approx157{,}1$ rad/s.`]),
    C('f-t3-1', 't3', 'property', ['Puissance mécanique', 'Mechanical power', 'القدرة الميكانيكية'],
      [R`Translation $P=FV$ ; rotation $P=C\omega$.`, R`Translation $P=FV$; rotation $P=C\omega$.`, R`إزاحة $P=FV$؛ دوران $P=C\omega$.`]),
    C('f-t3-2', 't3', 'property', ['Couple et force', 'Torque and force', 'العزم والقوة'],
      [R`$C=F\cdot R$, donc $F=\frac{C}{R}$ ; pour une roue dentée $R=\frac{mZ}{2}$.`, R`$C=F\cdot R$, so $F=\frac{C}{R}$; for a gear wheel $R=\frac{mZ}{2}$.`, R`$C=F\cdot R$ إذن $F=\frac{C}{R}$؛ وبالنسبة لعجلة مسننة $R=\frac{mZ}{2}$.`]),
    C('f-t3-3', 't3', 'condition', ['Unités de $P=C\\omega$', 'Units of $P=C\\omega$', 'وحدات $P=C\\omega$'],
      [R`$P$ en W, $C$ en N·m, $\omega$ en rad/s ; $m$ et $d$ en mm à convertir en m.`, R`$P$ in W, $C$ in N·m, $\omega$ in rad/s; $m$ and $d$ in mm to convert to m.`, R`$P$ بـ W و$C$ بـ N·m و$\omega$ بـ rad/s؛ و$m$ و$d$ بـ mm يجب تحويلهما إلى m.`]),
    C('f-t4-1', 't4', 'definition', ['Rendement', 'Efficiency', 'المردود'],
      [R`$\eta=\frac{P_s}{P_e}< 1$, sans unité ; $P_s=\eta P_e$, $P_e=\frac{P_s}{\eta}$.`, R`$\eta=\frac{P_s}{P_e}< 1$, unitless; $P_s=\eta P_e$, $P_e=\frac{P_s}{\eta}$.`, R`$\eta=\frac{P_s}{P_e}< 1$ بدون وحدة؛ $P_s=\eta P_e$ و$P_e=\frac{P_s}{\eta}$.`]),
    C('f-t4-2', 't4', 'property', ['Étages en série', 'Stages in series', 'طوابق على التوالي'],
      [R`$\eta_g=\eta_1\times\eta_2\times\cdots\times\eta_n$.`, R`$\eta_g=\eta_1\times\eta_2\times\cdots\times\eta_n$.`, R`$\eta_g=\eta_1\times\eta_2\times\cdots\times\eta_n$.`]),
    C('f-t4-3', 't4', 'mistake', [R`« $\eta_g=0{,}9+0{,}8$ »`, R`“$\eta_g=0.9+0.8$”`, R`«$\eta_g=0{,}9+0{,}8$»`],
      [R`Faux : les rendements se multiplient, $\eta_g=0{,}72$. Et $90\,\%$ s’écrit $0{,}9$.`, R`False: efficiencies multiply, $\eta_g=0.72$. And $90\,\%$ is written $0.9$.`, R`خطأ: المردودات تضرب، $\eta_g=0{,}72$. و$90\,\%$ تكتب $0{,}9$.`]),
    C('f-t5-1', 't5', 'definition', ['Rapport de transmission', 'Transmission ratio', 'نسبة النقل'],
      [R`$r=\frac{N_s}{N_e}=\frac{\omega_s}{\omega_e}=\frac{Z_e}{Z_s}=\frac{D_e}{D_s}$.`, R`$r=\frac{N_s}{N_e}=\frac{\omega_s}{\omega_e}=\frac{Z_e}{Z_s}=\frac{D_e}{D_s}$.`, R`$r=\frac{N_s}{N_e}=\frac{\omega_s}{\omega_e}=\frac{Z_e}{Z_s}=\frac{D_e}{D_s}$.`]),
    C('f-t5-2', 't5', 'property', [R`$r< 1$, $r=1$, $r>1$`, R`$r< 1$, $r=1$, $r>1$`, R`$r< 1$ و$r=1$ و$r>1$`],
      ['Réducteur ; vitesse conservée ; multiplicateur.', 'Reducer; speed kept; multiplier.', 'مخفض؛ سرعة محفوظة؛ مضاعف.']),
    C('f-t5-3', 't5', 'pattern', ['Trouver $Z_s$ connaissant $Z_e$ et $r$', 'Finding $Z_s$ from $Z_e$ and $r$', 'إيجاد $Z_s$ بمعرفة $Z_e$ و$r$'],
      [R`$Z_s=\frac{Z_e}{r}$ (et $Z_e=rZ_s$, $N_s=rN_e$).`, R`$Z_s=\frac{Z_e}{r}$ (and $Z_e=rZ_s$, $N_s=rN_e$).`, R`$Z_s=\frac{Z_e}{r}$ (و$Z_e=rZ_s$ و$N_s=rN_e$).`]),
    C('f-t6-1', 't6', 'property', ['Rapport global', 'Overall ratio', 'النسبة الإجمالية'],
      [R`$r_g=r_1\cdots r_n=\frac{\prod Z_{\text{menantes}}}{\prod Z_{\text{menées}}}$.`, R`$r_g=r_1\cdots r_n=\frac{\prod Z_{\text{driving}}}{\prod Z_{\text{driven}}}$.`, R`$r_g=r_1\cdots r_n=\frac{\prod Z_{\text{القائدة}}}{\prod Z_{\text{المقودة}}}$.`]),
    C('f-t6-2', 't6', 'property', ['Sens de rotation', 'Direction of rotation', 'اتجاه الدوران'],
      [R`$(-1)^n$, $n$ = nombre de contacts extérieurs ; contact intérieur : sens conservé.`, R`$(-1)^n$, $n$ = number of external contacts; internal contact: direction kept.`, R`$(-1)^n$ حيث $n$ عدد التماسات الخارجية؛ التماس الداخلي: الاتجاه محفوظ.`]),
    C('f-t6-3', 't6', 'pattern', ['Roue intermédiaire', 'Idler wheel', 'العجلة الوسيطة'],
      ['Elle ne change pas la valeur de $r$, mais elle inverse le sens.', 'It does not change the value of $r$, but it reverses the direction.', 'لا تغير قيمة $r$ لكنها تعكس الاتجاه.']),
    C('f-t7-1', 't7', 'theorem', ['Couple de sortie', 'Output torque', 'عزم الخروج'],
      [R`$C_s=\frac{\eta\,C_e}{r}$, déduit de $P_s=\eta P_e$ et $\omega_s=r\omega_e$.`, R`$C_s=\frac{\eta\,C_e}{r}$, from $P_s=\eta P_e$ and $\omega_s=r\omega_e$.`, R`$C_s=\frac{\eta\,C_e}{r}$ مستنتج من $P_s=\eta P_e$ و$\omega_s=r\omega_e$.`]),
    C('f-t7-2', 't7', 'mistake', ['« Un réducteur réduit le couple »', '“A reducer reduces torque”', '«المخفض يخفض العزم»'],
      [R`Faux : il réduit la vitesse et augmente le couple ($r< 1$).`, R`False: it reduces speed and increases torque ($r< 1$).`, R`خطأ: يخفض السرعة ويزيد العزم ($r< 1$).`]),
    C('f-t7-3', 't7', 'pattern', ['Deux calculs de $C_s$', 'Two ways to compute $C_s$', 'طريقتان لحساب $C_s$'],
      [R`$C_s=\frac{P_s}{\omega_s}$ ou $C_s=\frac{\eta C_e}{r}$ : ils doivent coïncider.`, R`$C_s=\frac{P_s}{\omega_s}$ or $C_s=\frac{\eta C_e}{r}$: they must agree.`, R`$C_s=\frac{P_s}{\omega_s}$ أو $C_s=\frac{\eta C_e}{r}$: يجب أن تتطابقا.`]),
    C('f-t8-1', 't8', 'definition', ['Diamètre primitif et pas', 'Pitch diameter and pitch', 'القطر الابتدائي والخطوة'],
      [R`$d=mZ$ ; $p=\pi m$.`, R`$d=mZ$; $p=\pi m$.`, R`$d=mZ$؛ $p=\pi m$.`]),
    C('f-t8-2', 't8', 'property', ['Saillie, creux, tête, pied', 'Addendum, dedendum, tip, root', 'البروز، التجويف، الرأس، القدم'],
      [R`$h_a=m$, $h_f=1{,}25m$, $h=2{,}25m$, $d_a=d+2m$, $d_f=d-2{,}5m$.`, R`$h_a=m$, $h_f=1.25m$, $h=2.25m$, $d_a=d+2m$, $d_f=d-2.5m$.`, R`$h_a=m$ و$h_f=1{,}25m$ و$h=2{,}25m$ و$d_a=d+2m$ و$d_f=d-2{,}5m$.`]),
    C('f-t8-3', 't8', 'condition', ['Condition d’engrènement', 'Meshing condition', 'شرط التعاشق'],
      ['Les deux roues doivent avoir le même module $m$.', 'The two wheels must have the same module $m$.', 'يجب أن يكون للعجلتين نفس المعيار $m$.']),
    C('f-t9-1', 't9', 'property', ['Entraxe', 'Centre distance', 'المسافة بين المحورين'],
      [R`Extérieur $a=\frac{m(Z_1+Z_2)}{2}$ ; intérieur $a=\frac{m(Z_2-Z_1)}{2}$.`, R`External $a=\frac{m(Z_1+Z_2)}{2}$; internal $a=\frac{m(Z_2-Z_1)}{2}$.`, R`خارجي $a=\frac{m(Z_1+Z_2)}{2}$؛ داخلي $a=\frac{m(Z_2-Z_1)}{2}$.`]),
    C('f-t9-2', 't9', 'pattern', [R`$Z_2$ à partir de $a$, $m$, $r$`, R`$Z_2$ from $a$, $m$, $r$`, R`$Z_2$ انطلاقا من $a$ و$m$ و$r$`],
      [R`Extérieur $Z_2=\frac{2a}{m(1+r)}$ ; intérieur $Z_2=\frac{2a}{m(1-r)}$ ; puis $Z_1=rZ_2$.`, R`External $Z_2=\frac{2a}{m(1+r)}$; internal $Z_2=\frac{2a}{m(1-r)}$; then $Z_1=rZ_2$.`, R`خارجي $Z_2=\frac{2a}{m(1+r)}$؛ داخلي $Z_2=\frac{2a}{m(1-r)}$؛ ثم $Z_1=rZ_2$.`]),
    C('f-t9-3', 't9', 'condition', ['Nombre de dents non entier', 'Non-whole number of teeth', 'عدد أسنان غير صحيح'],
      ['Les données sont incompatibles : on ne peut pas arrondir sans changer l’entraxe.', 'The data are incompatible: you cannot round without changing the centre distance.', 'المعطيات غير متوافقة: لا يمكن التقريب دون تغيير المسافة.']),
    C('f-t10-1', 't10', 'property', ['Axes et engrenages', 'Axes and gears', 'المحاور والمسننات'],
      ['Parallèles : droit, hélicoïdal, intérieur. Concourants : conique. Orthogonaux non concourants : vis sans fin.', 'Parallel: spur, helical, internal. Intersecting: bevel. Orthogonal non-intersecting: worm.', 'متوازية: مستقيمة، حلزونية، داخلية. متقاطعة: مخروطية. متعامدة غير متقاطعة: لولب لا نهائي.']),
    C('f-t10-2', 't10', 'property', ['Roue et vis sans fin', 'Worm and wheel', 'العجلة واللولب اللانهائي'],
      [R`$r=\frac{Z_{\text{vis}}}{Z_{\text{roue}}}$ ($Z_{\text{vis}}$ = filets) ; très grande réduction ; souvent irréversible.`, R`$r=\frac{Z_{\text{worm}}}{Z_{\text{wheel}}}$ ($Z_{\text{worm}}$ = starts); very large reduction; often irreversible.`, R`$r=\frac{Z_{\text{اللولب}}}{Z_{\text{العجلة}}}$ (عدد الخيوط)؛ تخفيض كبير جدا؛ غالبا غير عكوسة.`]),
    C('f-t10-3', 't10', 'definition', ['Synchroniseur', 'Synchroniser', 'المزامن'],
      ['Égalise les vitesses de deux éléments en rotation avant de les lier par crabotage.', 'Equalises the speeds of two turning parts before locking them with dogs.', 'يساوي سرعتي عنصرين يدوران قبل ربطهما بالمخالب.']),
    C('f-t11-1', 't11', 'property', ['Vis-écrou', 'Screw and nut', 'لولب وصامولة'],
      [R`$C=n\cdot p$ et $V=N\cdot p$ ($p$ = pas réel en mm).`, R`$C=n\cdot p$ and $V=N\cdot p$ ($p$ = real pitch in mm).`, R`$C=n\cdot p$ و$V=N\cdot p$ ($p$ الخطوة الحقيقية بـ mm).`]),
    C('f-t11-2', 't11', 'property', ['Pignon-crémaillère', 'Rack and pinion', 'ترس وجريدة'],
      [R`$C=n\pi mZ$ et $V=N\pi mZ$ (un tour = $\pi d$).`, R`$C=n\pi mZ$ and $V=N\pi mZ$ (one turn = $\pi d$).`, R`$C=n\pi mZ$ و$V=N\pi mZ$ (دورة = $\pi d$).`]),
    C('f-t11-3', 't11', 'property', ['Excentrique, bielle-manivelle, pompe', 'Eccentric, crank, pump', 'لامركزي، مرفق، مضخة'],
      [R`$C=2e$ ; $C=2R_{\text{manivelle}}$ ; $Q=N\cdot C\cdot\pi R_{\text{piston}}^2$.`, R`$C=2e$; $C=2R_{\text{crank}}$; $Q=N\cdot C\cdot\pi R_{\text{piston}}^2$.`, R`$C=2e$؛ $C=2R_{\text{المرفق}}$؛ $Q=N\cdot C\cdot\pi R_{\text{المكبس}}^2$.`]),
    C('f-t12-1', 't12', 'definition', ['Les cinq critères d’une liaison', 'The five criteria of a joint', 'المعايير الخمسة للربط'],
      ['Complète/partielle, rigide/élastique, démontable/indémontable, adhérence/obstacle, directe/indirecte.', 'Complete/partial, rigid/elastic, removable/permanent, adhesion/obstacle, direct/indirect.', 'كامل/جزئي، صلب/مرن، قابل للفك/غير قابل، التصاق/عائق، مباشر/غير مباشر.']),
    C('f-t12-2', 't12', 'pattern', ['Plaques boulonnées', 'Bolted plates', 'صفائح بمسمار وصامولة'],
      ['Complète, rigide, démontable, par adhérence, indirecte.', 'Complete, rigid, removable, by adhesion, indirect.', 'كامل، صلب، قابل للفك، بالالتصاق، غير مباشر.']),
    C('f-t12-3', 't12', 'property', ['Clavette, cannelures, soudure', 'Key, splines, weld', 'خابور، أخاديد، لحام'],
      ['Clavette : obstacle, démontable, indirecte. Cannelures : obstacle, démontable, directe. Soudure : obstacle, indémontable, indirecte.', 'Key: obstacle, removable, indirect. Splines: obstacle, removable, direct. Weld: obstacle, permanent, indirect.', 'خابور: عائق، قابل للفك، غير مباشر. أخاديد: عائق، قابل للفك، مباشر. لحام: عائق، غير قابل للفك، غير مباشر.']),
    C('f-t13-1', 't13', 'pattern', ['Les cinq étapes', 'The five steps', 'الخطوات الخمس'],
      ['Entrée → rapport → rendement → couple → sortie.', 'Input → ratio → efficiency → torque → output.', 'الدخول ← النسبة ← المردود ← العزم ← الخروج.']),
    C('f-t13-2', 't13', 'condition', ['Trois conversions', 'Three conversions', 'ثلاثة تحويلات'],
      ['tr/min → rad/s, mm → m, % → décimal.', 'rpm → rad/s, mm → m, % → decimal.', 'tr/min ← rad/s، mm ← m، % ← عشري.']),
    C('f-t13-3', 't13', 'pattern', [R`Exemple : $1{,}5$ kW, $1500$ tr/min, $r=\frac15$, $\eta=0{,}9$`, R`Example: $1.5$ kW, $1500$ rpm, $r=\frac15$, $\eta=0.9$`, R`مثال: $1{,}5$ kW و$1500$ tr/min و$r=\frac15$ و$\eta=0{,}9$`],
      [R`$N_s=300$ tr/min, $P_s=1350$ W, $C_s\approx43{,}0$ N·m.`, R`$N_s=300$ rpm, $P_s=1350$ W, $C_s\approx43.0$ N·m.`, R`$N_s=300$ tr/min و$P_s=1350$ W و$C_s\approx43{,}0$ N·m.`])
  ];

  /* ───────── Active recall (answer from memory, then compare) ───────── */
  const rec = (id, concept, kind, q, a) => ({ id, concept, kind, q, a });
  const Q = (id, concept, kind, q, a) => rec(id, concept, kind, L(q[0], q[1], q[2]), L(a[0], a[1], a[2]));
  S.recall = [
    Q('r-t1-1', 't1', 'definition', ['Décris les trois blocs d’une chaîne de puissance.', 'Describe the three blocks of a power chain.', 'صف كتل سلسلة القدرة الثلاث.'],
      ['Moteur (fournit $P_e$), transmission (adapte vitesse et effort, perd un peu), récepteur (reçoit $P_s$).', 'Motor (supplies $P_e$), transmission (adapts speed and force, loses a little), receiver (gets $P_s$).', 'المحرك (يعطي $P_e$)، النقل (يكيف السرعة والجهد ويضيع قليلا)، المستقبل (يستقبل $P_s$).']),
    Q('r-t1-2', 't1', 'relation', ['Exprime les pertes à l’aide de $\\eta$.', 'Express the losses using $\\eta$.', 'عبر عن الضياعات بدلالة $\\eta$.'],
      [R`$P_p=P_e-P_s=(1-\eta)P_e$.`, R`$P_p=P_e-P_s=(1-\eta)P_e$.`, R`$P_p=P_e-P_s=(1-\eta)P_e$.`]),
    Q('r-t1-3', 't1', 'reasoning', ['Pourquoi place-t-on un réducteur entre un moteur et un tambour de treuil ?', 'Why put a reducer between a motor and a winch drum?', 'لماذا نضع مخفضا بين محرك وأسطوانة رافعة؟'],
      ['Le moteur tourne vite avec peu de couple ; le tambour doit tourner lentement avec un grand couple.', 'The motor turns fast with little torque; the drum must turn slowly with a large torque.', 'المحرك يدور بسرعة بعزم قليل؛ والأسطوانة يجب أن تدور ببطء بعزم كبير.']),
    Q('r-t2-1', 't2', 'relation', ['Donne $\\omega$ en fonction de $N$, puis $N$ en fonction de $\\omega$.', 'Give $\\omega$ in terms of $N$, then $N$ in terms of $\\omega$.', 'أعط $\\omega$ بدلالة $N$، ثم $N$ بدلالة $\\omega$.'],
      [R`$\omega=\frac{\pi N}{30}$ ; $N=\frac{30\omega}{\pi}$.`, R`$\omega=\frac{\pi N}{30}$; $N=\frac{30\omega}{\pi}$.`, R`$\omega=\frac{\pi N}{30}$؛ $N=\frac{30\omega}{\pi}$.`]),
    Q('r-t2-2', 't2', 'relation', ['Relie la vitesse d’un point d’une roue à $\\omega$.', 'Link the speed of a point on a wheel to $\\omega$.', 'اربط سرعة نقطة من عجلة بـ $\\omega$.'],
      [R`$V=R\omega$, $R$ en m, $\omega$ en rad/s.`, R`$V=R\omega$, $R$ in m, $\omega$ in rad/s.`, R`$V=R\omega$ مع $R$ بالمتر و$\omega$ بـ rad/s.`]),
    Q('r-t2-3', 't2', 'reasoning', ['Pourquoi divise-t-on par $60$ dans $\\omega=\\frac{2\\pi N}{60}$ ?', 'Why divide by $60$ in $\\omega=\\frac{2\\pi N}{60}$?', 'لماذا نقسم على $60$ في $\\omega=\\frac{2\\pi N}{60}$؟'],
      ['$N$ compte des tours par minute ; une minute vaut $60$ secondes et $\\omega$ est par seconde.', '$N$ counts turns per minute; a minute is $60$ seconds and $\\omega$ is per second.', '$N$ يعد الدورات في الدقيقة؛ والدقيقة $60$ ثانية و$\\omega$ في الثانية.']),
    Q('r-t3-1', 't3', 'relation', ['Écris la puissance en translation et en rotation.', 'Write power in translation and in rotation.', 'اكتب القدرة في الإزاحة وفي الدوران.'],
      [R`$P=FV$ et $P=C\omega$.`, R`$P=FV$ and $P=C\omega$.`, R`$P=FV$ و$P=C\omega$.`]),
    Q('r-t3-2', 't3', 'relation', ['Relie couple, force et rayon ; cas d’une roue dentée.', 'Link torque, force and radius; case of a gear wheel.', 'اربط العزم والقوة والشعاع؛ حالة عجلة مسننة.'],
      [R`$C=FR$ ; pour une roue $R=\frac{mZ}{2}$, converti en m.`, R`$C=FR$; for a wheel $R=\frac{mZ}{2}$, converted to m.`, R`$C=FR$؛ بالنسبة لعجلة $R=\frac{mZ}{2}$ محولا إلى المتر.`]),
    Q('r-t3-3', 't3', 'reasoning', ['Comment vérifier qu’on n’a pas inversé $C=\\frac{P}{\\omega}$ ?', 'How do you check you have not inverted $C=\\frac{P}{\\omega}$?', 'كيف نتحقق من أننا لم نقلب $C=\\frac{P}{\\omega}$؟'],
      ['Par les unités : W ÷ rad/s donne des N·m.', 'With units: W ÷ rad/s gives N·m.', 'بالوحدات: W ÷ rad/s تعطي N·m.']),
    Q('r-t4-1', 't4', 'definition', ['Définis le rendement et donne ses bornes.', 'Define efficiency and give its bounds.', 'عرف المردود وأعط حدوده.'],
      [R`$\eta=\frac{P_s}{P_e}$, sans unité, $0< \eta< 1$.`, R`$\eta=\frac{P_s}{P_e}$, unitless, $0< \eta< 1$.`, R`$\eta=\frac{P_s}{P_e}$ بدون وحدة، $0< \eta< 1$.`]),
    Q('r-t4-2', 't4', 'relation', ['Rendement global de $n$ étages ?', 'Overall efficiency of $n$ stages?', 'المردود الإجمالي لـ $n$ طوابق؟'],
      [R`$\eta_g=\eta_1\times\cdots\times\eta_n$.`, R`$\eta_g=\eta_1\times\cdots\times\eta_n$.`, R`$\eta_g=\eta_1\times\cdots\times\eta_n$.`]),
    Q('r-t4-3', 't4', 'reasoning', ['Pour obtenir $P_s$ donné, faut-il multiplier ou diviser par $\\eta$ pour trouver $P_e$ ?', 'To get a given $P_s$, do you multiply or divide by $\\eta$ to find $P_e$?', 'للحصول على $P_s$ معطاة، هل نضرب أم نقسم على $\\eta$ لإيجاد $P_e$؟'],
      [R`Diviser : $P_e=\frac{P_s}{\eta}>P_s$, il faut fournir plus.`, R`Divide: $P_e=\frac{P_s}{\eta}>P_s$, more must be supplied.`, R`نقسم: $P_e=\frac{P_s}{\eta}>P_s$، يجب إعطاء أكثر.`]),
    Q('r-t5-1', 't5', 'definition', ['Définis $r$ avec les vitesses puis avec les dents.', 'Define $r$ with speeds then with teeth.', 'عرف $r$ بالسرعات ثم بالأسنان.'],
      [R`$r=\frac{N_s}{N_e}=\frac{Z_e}{Z_s}$.`, R`$r=\frac{N_s}{N_e}=\frac{Z_e}{Z_s}$.`, R`$r=\frac{N_s}{N_e}=\frac{Z_e}{Z_s}$.`]),
    Q('r-t5-2', 't5', 'reasoning', ['Pourquoi $\\frac{N_s}{N_e}=\\frac{Z_e}{Z_s}$ ?', 'Why is $\\frac{N_s}{N_e}=\\frac{Z_e}{Z_s}$?', 'لماذا $\\frac{N_s}{N_e}=\\frac{Z_e}{Z_s}$؟'],
      [R`Au contact, même vitesse : $R_e\omega_e=R_s\omega_s$, et $R=\frac{mZ}{2}$ avec le même $m$.`, R`At the contact, same speed: $R_e\omega_e=R_s\omega_s$, and $R=\frac{mZ}{2}$ with the same $m$.`, R`عند التماس نفس السرعة: $R_e\omega_e=R_s\omega_s$، و$R=\frac{mZ}{2}$ بنفس $m$.`]),
    Q('r-t5-3', 't5', 'property', ['Que signifie $r< 1$ ? $r>1$ ?', 'What does $r< 1$ mean? $r>1$?', 'ماذا يعني $r< 1$؟ و$r>1$؟'],
      ['Réducteur (sortie plus lente) ; multiplicateur (sortie plus rapide).', 'Reducer (slower output); multiplier (faster output).', 'مخفض (خروج أبطأ)؛ مضاعف (خروج أسرع).']),
    Q('r-t6-1', 't6', 'relation', ['Rapport global avec signe ?', 'Overall ratio with sign?', 'النسبة الإجمالية مع الإشارة؟'],
      [R`$r_g=(-1)^n\frac{\prod Z_{\text{menantes}}}{\prod Z_{\text{menées}}}$, $n$ = contacts extérieurs.`, R`$r_g=(-1)^n\frac{\prod Z_{\text{driving}}}{\prod Z_{\text{driven}}}$, $n$ = external contacts.`, R`$r_g=(-1)^n\frac{\prod Z_{\text{القائدة}}}{\prod Z_{\text{المقودة}}}$ حيث $n$ التماسات الخارجية.`]),
    Q('r-t6-2', 't6', 'reasoning', ['Pourquoi une roue intermédiaire ne change-t-elle pas $r$ ?', 'Why does an idler wheel not change $r$?', 'لماذا لا تغير العجلة الوسيطة $r$؟'],
      ['Elle est menée puis menante : son $Z$ apparaît en haut et en bas et se simplifie.', 'It is driven then driving: its $Z$ appears on top and bottom and cancels.', 'إنها مقودة ثم قائدة: $Z$ تظهر في البسط والمقام وتختزل.']),
    Q('r-t6-3', 't6', 'property', ['Effet d’un contact intérieur sur le sens ?', 'Effect of an internal contact on direction?', 'أثر التماس الداخلي على الاتجاه؟'],
      ['Il conserve le sens ; il ne compte pas dans $n$.', 'It keeps the direction; it does not count in $n$.', 'يحافظ على الاتجاه؛ ولا يعد في $n$.']),
    Q('r-t7-1', 't7', 'theorem', ['Démontre $C_s=\\frac{\\eta C_e}{r}$.', 'Prove $C_s=\\frac{\\eta C_e}{r}$.', 'برهن $C_s=\\frac{\\eta C_e}{r}$.'],
      [R`$C_s=\frac{P_s}{\omega_s}=\frac{\eta P_e}{r\omega_e}=\frac{\eta C_e}{r}$.`, R`$C_s=\frac{P_s}{\omega_s}=\frac{\eta P_e}{r\omega_e}=\frac{\eta C_e}{r}$.`, R`$C_s=\frac{P_s}{\omega_s}=\frac{\eta P_e}{r\omega_e}=\frac{\eta C_e}{r}$.`]),
    Q('r-t7-2', 't7', 'reasoning', ['Que fait un réducteur au couple, et pourquoi ?', 'What does a reducer do to torque, and why?', 'ماذا يفعل المخفض بالعزم ولماذا؟'],
      [R`Il l’augmente : la puissance est presque conservée alors que $\omega$ diminue.`, R`It increases it: power is almost conserved while $\omega$ drops.`, R`يزيده: القدرة شبه محفوظة بينما $\omega$ تنقص.`]),
    Q('r-t7-3', 't7', 'relation', ['Rapport nécessaire pour obtenir $C_s$ à partir de $C_e$ ?', 'Ratio needed to get $C_s$ from $C_e$?', 'النسبة اللازمة للحصول على $C_s$ انطلاقا من $C_e$؟'],
      [R`$r=\frac{\eta C_e}{C_s}$.`, R`$r=\frac{\eta C_e}{C_s}$.`, R`$r=\frac{\eta C_e}{C_s}$.`]),
    Q('r-t8-1', 't8', 'relation', ['Donne $d$, $p$, $d_a$ et $d_f$ en fonction de $m$ et $Z$.', 'Give $d$, $p$, $d_a$ and $d_f$ in terms of $m$ and $Z$.', 'أعط $d$ و$p$ و$d_a$ و$d_f$ بدلالة $m$ و$Z$.'],
      [R`$d=mZ$, $p=\pi m$, $d_a=m(Z+2)$, $d_f=m(Z-2{,}5)$.`, R`$d=mZ$, $p=\pi m$, $d_a=m(Z+2)$, $d_f=m(Z-2.5)$.`, R`$d=mZ$ و$p=\pi m$ و$d_a=m(Z+2)$ و$d_f=m(Z-2{,}5)$.`]),
    Q('r-t8-2', 't8', 'condition', ['À quelle condition deux roues engrènent-elles ?', 'Under what condition do two wheels mesh?', 'بأي شرط تتعاشق عجلتان؟'],
      ['Même module.', 'Same module.', 'نفس المعيار.']),
    Q('r-t8-3', 't8', 'reasoning', ['Pourquoi $h_f>h_a$ ?', 'Why is $h_f>h_a$?', 'لماذا $h_f>h_a$؟'],
      [R`Pour laisser un jeu de $0{,}25m$ au fond de la dent.`, R`To leave a $0.25m$ clearance at the bottom of the tooth.`, R`لترك خلوص قدره $0{,}25m$ في قعر السن.`]),
    Q('r-t9-1', 't9', 'relation', ['Entraxe extérieur et intérieur ?', 'External and internal centre distance?', 'المسافة الخارجية والداخلية؟'],
      [R`$a=\frac{m(Z_1+Z_2)}{2}$ ; $a=\frac{m(Z_2-Z_1)}{2}$.`, R`$a=\frac{m(Z_1+Z_2)}{2}$; $a=\frac{m(Z_2-Z_1)}{2}$.`, R`$a=\frac{m(Z_1+Z_2)}{2}$؛ $a=\frac{m(Z_2-Z_1)}{2}$.`]),
    Q('r-t9-2', 't9', 'reasoning', ['Établis $Z_2=\\frac{2a}{m(1+r)}$.', 'Derive $Z_2=\\frac{2a}{m(1+r)}$.', 'استنتج $Z_2=\\frac{2a}{m(1+r)}$.'],
      [R`$2a=m(Z_1+Z_2)=m(rZ_2+Z_2)=mZ_2(1+r)$.`, R`$2a=m(Z_1+Z_2)=m(rZ_2+Z_2)=mZ_2(1+r)$.`, R`$2a=m(Z_1+Z_2)=m(rZ_2+Z_2)=mZ_2(1+r)$.`]),
    Q('r-t9-3', 't9', 'condition', ['Que faire si le calcul donne $Z_2=44{,}4$ ?', 'What if the calculation gives $Z_2=44.4$?', 'ماذا نفعل إذا أعطى الحساب $Z_2=44{,}4$؟'],
      ['Conclure que les données sont incompatibles ; modifier $a$ ou $m$.', 'Conclude the data are incompatible; change $a$ or $m$.', 'نستنتج أن المعطيات غير متوافقة؛ نغير $a$ أو $m$.']),
    Q('r-t10-1', 't10', 'property', ['Quel engrenage pour des axes concourants ? orthogonaux non concourants ?', 'Which gear for intersecting axes? orthogonal non-intersecting?', 'أي مسننة لمحاور متقاطعة؟ ولمتعامدة غير متقاطعة؟'],
      ['Conique ; roue et vis sans fin.', 'Bevel; worm and wheel.', 'مخروطية؛ عجلة ولولب لا نهائي.']),
    Q('r-t10-2', 't10', 'reasoning', ['Avantage et inconvénient de la denture hélicoïdale ?', 'Advantage and drawback of helical teeth?', 'ميزة وعيب الأسنان الحلزونية؟'],
      ['Moins de bruit (contact progressif) ; effort axial.', 'Less noise (gradual contact); axial force.', 'ضجيج أقل (تماس تدريجي)؛ جهد محوري.']),
    Q('r-t10-3', 't10', 'reasoning', ['Pourquoi une vis sans fin irréversible est-elle une sécurité ?', 'Why is an irreversible worm a safety feature?', 'لماذا اللولب اللانهائي غير العكوس وسيلة أمان؟'],
      ['La charge ne peut pas entraîner la vis : elle reste en place à l’arrêt du moteur.', 'The load cannot drive the worm: it stays in place when the motor stops.', 'الحمولة لا تستطيع إدارة اللولب: تبقى في مكانها عند توقف المحرك.']),
    Q('r-t11-1', 't11', 'relation', ['Course et vitesse d’un système vis-écrou ?', 'Stroke and speed of a screw and nut?', 'شوط وسرعة نظام لولب وصامولة؟'],
      [R`$C=n\cdot p$, $V=N\cdot p$.`, R`$C=n\cdot p$, $V=N\cdot p$.`, R`$C=n\cdot p$ و$V=N\cdot p$.`]),
    Q('r-t11-2', 't11', 'relation', ['Course d’un pignon-crémaillère après $n$ tours ?', 'Stroke of a rack and pinion after $n$ turns?', 'شوط ترس وجريدة بعد $n$ دورة؟'],
      [R`$C=n\pi mZ$.`, R`$C=n\pi mZ$.`, R`$C=n\pi mZ$.`]),
    Q('r-t11-3', 't11', 'condition', ['Comment passer de mm/min à m/s ?', 'How do you go from mm/min to m/s?', 'كيف ننتقل من mm/min إلى m/s؟'],
      [R`Diviser par $60\,000$.`, R`Divide by $60\,000$.`, R`نقسم على $60\,000$.`]),
    Q('r-t12-1', 't12', 'definition', ['Cite les cinq critères d’une liaison.', 'List the five criteria of a joint.', 'اذكر المعايير الخمسة للربط.'],
      ['Complète/partielle, rigide/élastique, démontable/indémontable, adhérence/obstacle, directe/indirecte.', 'Complete/partial, rigid/elastic, removable/permanent, adhesion/obstacle, direct/indirect.', 'كامل/جزئي، صلب/مرن، قابل للفك/غير قابل، التصاق/عائق، مباشر/غير مباشر.']),
    Q('r-t12-2', 't12', 'reasoning', ['Différence entre adhérence et obstacle ?', 'Difference between adhesion and obstacle?', 'الفرق بين الالتصاق والعائق؟'],
      ['Adhérence : le serrage (frottement) tient. Obstacle : une forme bloque le mouvement.', 'Adhesion: clamping (friction) holds. Obstacle: a shape blocks the motion.', 'الالتصاق: الشد (الاحتكاك) يمسك. العائق: شكل يمنع الحركة.']),
    Q('r-t12-3', 't12', 'property', ['Caractérise une liaison par clavette.', 'Describe a keyed joint.', 'صف الربط بالخابور.'],
      ['Par obstacle, démontable, indirecte.', 'By obstacle, removable, indirect.', 'بالعائق، قابل للفك، غير مباشر.']),
    Q('r-t13-1', 't13', 'definition', ['Énonce les cinq étapes de la méthode.', 'State the five steps of the method.', 'اذكر الخطوات الخمس للطريقة.'],
      [R`Entrée ($\omega_e$), rapport ($N_s$), rendement ($P_s$), couple ($C_s$), sortie ($V$).`, R`Input ($\omega_e$), ratio ($N_s$), efficiency ($P_s$), torque ($C_s$), output ($V$).`, R`الدخول ($\omega_e$)، النسبة ($N_s$)، المردود ($P_s$)، العزم ($C_s$)، الخروج ($V$).`]),
    Q('r-t13-2', 't13', 'condition', ['Quelles conversions faut-il toujours faire ?', 'Which conversions must always be done?', 'ما التحويلات التي يجب القيام بها دائما؟'],
      ['tr/min → rad/s, mm → m, % → décimal.', 'rpm → rad/s, mm → m, % → decimal.', 'tr/min ← rad/s، mm ← m، % ← عشري.']),
    Q('r-t13-3', 't13', 'reasoning', ['Comment contrôler un couple de sortie calculé ?', 'How do you check a computed output torque?', 'كيف نراقب عزم خروج محسوبا؟'],
      [R`Le calculer de deux façons : $\frac{P_s}{\omega_s}$ et $\frac{\eta C_e}{r}$.`, R`Compute it two ways: $\frac{P_s}{\omega_s}$ and $\frac{\eta C_e}{r}$.`, R`نحسبه بطريقتين: $\frac{P_s}{\omega_s}$ و$\frac{\eta C_e}{r}$.`])
  ];
})(window.SUITES);
