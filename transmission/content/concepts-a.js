/* Transmission de puissance · concepts t1–t4: the power chain, speeds, power and torque, efficiency.
   Pre-authored; numeric answers rechecked by transmission/tools/math.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  // Numbers: French and Arabic write a decimal comma ({,} in LaTeX), English a decimal point.
  const N = (s) => L(s, s.replace(/\{,\}/g, '.'), s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  S.concepts = S.concepts || {};

  /* ───────── t1 · La chaîne de puissance ───────── */
  S.concepts.t1 = {
    sci: L(
R`<p>Une machine qui produit un mouvement utile est organisée en <strong>chaîne de puissance</strong> : trois blocs traversés par la même énergie, de gauche à droite.</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>Moteur</th><th>Transmission</th><th>Récepteur</th></tr></thead>
<tbody><tr><td>fournit $P_e=C_m\,\omega_m$</td><td>adapte la vitesse et l’effort : rapport $r$, rendement $\eta$</td><td>reçoit $P_s=C_s\,\omega_s$ (rotation) ou $P_s=F_s\,V_s$ (translation)</td></tr></tbody></table></div>
<p><strong>Rôle de la transmission.</strong> Un moteur électrique tourne vite (souvent $1500$ tr/min) avec un couple modeste. Le récepteur (tambour de treuil, roue, convoyeur) a besoin le plus souvent de tourner lentement avec un grand couple. La transmission (engrenages, poulies-courroie, vis…) fait cette adaptation.</p>
<div class="su-def"><p><strong>Pertes.</strong> Une partie de la puissance se transforme en chaleur (frottements, chocs entre dents). La puissance perdue est
$$P_p=P_e-P_s=(1-\eta)\,P_e .$$</p></div>
<aside class="su-focus" data-kind="obs"><p>La transmission ne crée pas de puissance : elle la <strong>transporte</strong> en la transformant (vitesse contre effort) et en perd un peu au passage. Donc toujours $P_s\le P_e$.</p></aside>
<details class="su-think"><summary>Pourquoi ne pas brancher le moteur directement sur le tambour ?</summary><p>Parce que le tambour devrait alors tourner à $1500$ tr/min avec le petit couple du moteur : la charge monterait trop vite, ou pas du tout si le couple est insuffisant. Le réducteur échange de la vitesse contre du couple.</p></details>`,
R`<p>A machine that produces a useful motion is organised as a <strong>power chain</strong>: three blocks crossed by the same energy, from left to right.</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>Motor</th><th>Transmission</th><th>Receiver</th></tr></thead>
<tbody><tr><td>supplies $P_e=C_m\,\omega_m$</td><td>adapts speed and force: ratio $r$, efficiency $\eta$</td><td>receives $P_s=C_s\,\omega_s$ (rotation) or $P_s=F_s\,V_s$ (translation)</td></tr></tbody></table></div>
<p><strong>Role of the transmission.</strong> An electric motor turns fast (often $1500$ rpm) with a modest torque. The receiver (winch drum, wheel, conveyor) usually needs to turn slowly with a large torque. The transmission (gears, belt and pulleys, screw…) makes this adaptation.</p>
<div class="su-def"><p><strong>Losses.</strong> Part of the power turns into heat (friction, tooth impacts). The power lost is
$$P_p=P_e-P_s=(1-\eta)\,P_e .$$</p></div>
<aside class="su-focus" data-kind="obs"><p>The transmission does not create power: it <strong>carries</strong> it while transforming it (speed for force) and loses a little on the way. So always $P_s\le P_e$.</p></aside>
<details class="su-think"><summary>Why not connect the motor straight to the drum?</summary><p>Because the drum would then turn at $1500$ rpm with the motor’s small torque: the load would rise far too fast, or not at all if the torque is too small. The reducer trades speed for torque.</p></details>`,
R`<p>الآلة التي تنتج حركة نافعة تنتظم على شكل <strong>سلسلة قدرة</strong>: ثلاث كتل تعبرها نفس الطاقة من اليسار إلى اليمين.</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>المحرك</th><th>النقل</th><th>المستقبل</th></tr></thead>
<tbody><tr><td>يعطي $P_e=C_m\,\omega_m$</td><td>يكيف السرعة والجهد: النسبة $r$ والمردود $\eta$</td><td>يستقبل $P_s=C_s\,\omega_s$ (دوران) أو $P_s=F_s\,V_s$ (إزاحة)</td></tr></tbody></table></div>
<p><strong>دور النقل.</strong> المحرك الكهربائي يدور بسرعة (غالبا $1500$ tr/min) بعزم مزدوجة متواضع. أما المستقبل (أسطوانة الرافعة، العجلة، الناقل) فيحتاج غالبا إلى الدوران ببطء بعزم كبير. النقل (مسننات، بكرات وسير، لولب…) يقوم بهذا التكييف.</p>
<div class="su-def"><p><strong>الضياعات.</strong> جزء من القدرة يتحول إلى حرارة (احتكاكات، اصطدام الأسنان). القدرة الضائعة هي
$$P_p=P_e-P_s=(1-\eta)\,P_e .$$</p></div>
<aside class="su-focus" data-kind="obs"><p>النقل لا يخلق القدرة: إنه <strong>ينقلها</strong> مع تحويلها (سرعة مقابل جهد) ويضيع قليلا منها في الطريق. إذن دائما $P_s\le P_e$.</p></aside>
<details class="su-think"><summary>لماذا لا نربط المحرك مباشرة بالأسطوانة؟</summary><p>لأن الأسطوانة ستدور حينئذ بـ $1500$ tr/min بعزم المحرك الصغير: سترتفع الحمولة بسرعة كبيرة جدا، أو لن ترتفع إطلاقا إذا كان العزم غير كاف. المخفض يبادل السرعة بالعزم.</p></details>`),
    child: L(
R`<p>Pense à un vélo. Tes jambes sont le <strong>moteur</strong>, la chaîne et les pignons sont la <strong>transmission</strong>, la roue arrière est le <strong>récepteur</strong>.</p>
<p>En côte, tu mets le petit plateau : tu pédales vite, la roue tourne lentement, mais elle pousse fort. C’est exactement ce que fait un réducteur : moins de vitesse, plus de force.</p>
<p>Et la chaîne frotte un peu, elle chauffe : une partie de ton effort se perd. Ce qui arrive à la roue est toujours un peu moins que ce que tes jambes donnent. Ce petit « moins », ce sont les pertes $P_p$.</p>`,
R`<p>Think of a bicycle. Your legs are the <strong>motor</strong>, the chain and sprockets are the <strong>transmission</strong>, the back wheel is the <strong>receiver</strong>.</p>
<p>Uphill, you pick the small chainring: you pedal fast, the wheel turns slowly, but it pushes hard. That is exactly what a reducer does: less speed, more force.</p>
<p>And the chain rubs a little and warms up: part of your effort is lost. What reaches the wheel is always a bit less than what your legs give. That small “less” is the losses $P_p$.</p>`,
R`<p>فكر في الدراجة. رجلاك هما <strong>المحرك</strong>، والسلسلة والأقراص المسننة هي <strong>النقل</strong>، والعجلة الخلفية هي <strong>المستقبل</strong>.</p>
<p>في العقبة تختار القرص الصغير: تدوس بسرعة والعجلة تدور ببطء لكنها تدفع بقوة. هذا بالضبط ما يفعله المخفض: سرعة أقل وقوة أكبر.</p>
<p>والسلسلة تحتك قليلا وتسخن: جزء من جهدك يضيع. ما يصل إلى العجلة دائما أقل قليلا مما تعطيه رجلاك. هذا «الأقل» الصغير هو الضياعات $P_p$.</p>`),
    stages: {
      understand: [
        { id: 't1-u1', difficulty: 1, skill: L('Rôle de la transmission', 'Role of the transmission', 'دور النقل'),
          stem: L('Dans une chaîne de puissance, le rôle principal de la transmission est :', 'In a power chain, the main role of the transmission is:', 'في سلسلة القدرة، الدور الرئيسي للنقل هو:'),
          options: [
            ok(L('adapter la vitesse et l’effort du moteur aux besoins du récepteur', 'to adapt the motor’s speed and force to what the receiver needs', 'تكييف سرعة وجهد المحرك مع حاجات المستقبل')),
            no(L('augmenter la puissance fournie par le moteur', 'to increase the power supplied by the motor', 'زيادة القدرة التي يعطيها المحرك'), L('Aucune transmission ne crée de puissance : $P_s\\le P_e$.', 'No transmission creates power: $P_s\\le P_e$.', 'لا يوجد نقل يخلق القدرة: $P_s\\le P_e$.'), 'power-gain'),
            no(L('transformer l’énergie électrique en énergie mécanique', 'to turn electrical energy into mechanical energy', 'تحويل الطاقة الكهربائية إلى طاقة ميكانيكية'), L('C’est le rôle du moteur, pas de la transmission, qui reçoit déjà une énergie mécanique.', 'That is the motor’s job, not the transmission’s, which already receives mechanical energy.', 'هذا دور المحرك وليس النقل، الذي يستقبل أصلا طاقة ميكانيكية.'), 'chain-order'),
            no(L('supprimer les pertes du moteur', 'to remove the motor’s losses', 'إزالة ضياعات المحرك'), L('La transmission ajoute ses propres pertes ; elle ne supprime pas celles du moteur.', 'The transmission adds its own losses; it does not remove the motor’s.', 'النقل يضيف ضياعاته الخاصة ولا يزيل ضياعات المحرك.'), 'power-gain')
          ], answer: 0,
          explanation: L('La transmission transporte la puissance du moteur au récepteur en échangeant vitesse contre effort (ou l’inverse), avec un peu de pertes.', 'The transmission carries the motor’s power to the receiver, trading speed for force (or the reverse), with a few losses.', 'النقل يحمل قدرة المحرك إلى المستقبل مبادلا السرعة بالجهد (أو العكس) مع بعض الضياعات.') },
        { id: 't1-u2', difficulty: 1, skill: L('Puissance perdue', 'Power lost', 'القدرة الضائعة'),
          stem: L(R`Une transmission reçoit $P_e=2000\,\text{W}$ et fournit $P_s=1600\,\text{W}$. Quelle est la puissance perdue ?`, R`A transmission receives $P_e=2000\,\text{W}$ and delivers $P_s=1600\,\text{W}$. What is the power lost?`, R`نقل يستقبل $P_e=2000\,\text{W}$ ويعطي $P_s=1600\,\text{W}$. ما القدرة الضائعة؟`),
          options: [
            ok(same(R`$P_p=400\,\text{W}$`)),
            no(same(R`$P_p=3600\,\text{W}$`), L('On a additionné les deux puissances ; les pertes sont la différence $P_e-P_s$.', 'The two powers were added; losses are the difference $P_e-P_s$.', 'جمعنا القدرتين؛ الضياعات هي الفرق $P_e-P_s$.'), 'formula-swap'),
            no(N(R`$P_p=0{,}8\,\text{W}$`), L('$0{,}8$ est le rendement $\\frac{P_s}{P_e}$, sans unité, pas une puissance perdue.', '$0.8$ is the efficiency $\\frac{P_s}{P_e}$, unitless, not a power lost.', '$0{,}8$ هو المردود $\\frac{P_s}{P_e}$ بدون وحدة، وليس قدرة ضائعة.'), 'formula-swap'),
            no(same(R`$P_p=-400\,\text{W}$`), L('On a fait $P_s-P_e$ : la puissance perdue est positive, $P_e-P_s$.', 'This is $P_s-P_e$: the power lost is positive, $P_e-P_s$.', 'هذا $P_s-P_e$: القدرة الضائعة موجبة، $P_e-P_s$.'), 'power-gain')
          ], answer: 0,
          explanation: L(R`$P_p=P_e-P_s=2000-1600=400\,\text{W}$, transformés en chaleur.`, R`$P_p=P_e-P_s=2000-1600=400\,\text{W}$, turned into heat.`, R`$P_p=P_e-P_s=2000-1600=400\,\text{W}$ تتحول إلى حرارة.`) },
        { id: 't1-u3', difficulty: 1, skill: L('Bilan de puissance', 'Power balance', 'حصيلة القدرة'),
          stem: L('Pour toute transmission réelle, quelle relation est toujours vraie ?', 'For any real transmission, which relation always holds?', 'بالنسبة لأي نقل حقيقي، أي علاقة صحيحة دائما؟'),
          options: [
            ok(same(R`$P_s< P_e$`)),
            no(same(R`$P_s> P_e$`), L('Ce serait une machine qui crée de l’énergie : impossible.', 'That would be a machine creating energy: impossible.', 'ستكون آلة تخلق الطاقة: مستحيل.'), 'power-gain'),
            no(same(R`$P_s=P_e$`), L('Ce n’est vrai que pour une transmission parfaite ($\\eta=1$), qui n’existe pas : il y a toujours des frottements.', 'Only true for a perfect transmission ($\\eta=1$), which does not exist: there is always friction.', 'صحيح فقط لنقل مثالي ($\\eta=1$) غير موجود: هناك دائما احتكاكات.'), 'power-gain'),
            no(same(R`$P_s=P_e+P_p$`), L('Les pertes se retranchent : $P_s=P_e-P_p$.', 'Losses are subtracted: $P_s=P_e-P_p$.', 'الضياعات تطرح: $P_s=P_e-P_p$.'), 'formula-swap')
          ], answer: 0,
          explanation: L(R`Une transmission réelle a des frottements : $P_p>0$, donc $P_s=P_e-P_p< P_e$.`, R`A real transmission has friction: $P_p>0$, so $P_s=P_e-P_p< P_e$.`, R`النقل الحقيقي فيه احتكاكات: $P_p>0$ إذن $P_s=P_e-P_p< P_e$.`) }
      ],
      apply: [
        { id: 't1-a1', difficulty: 2, skill: L('Pertes et rendement', 'Losses and efficiency', 'الضياعات والمردود'),
          stem: L(R`Un réducteur reçoit $P_e=1{,}2\,\text{kW}$ avec un rendement $\eta=0{,}75$. Quelles sont ses pertes ?`, R`A reducer receives $P_e=1.2\,\text{kW}$ with efficiency $\eta=0.75$. What are its losses?`, R`مخفض يستقبل $P_e=1{,}2\,\text{kW}$ بمردود $\eta=0{,}75$. ما ضياعاته؟`),
          options: [
            ok(same(R`$P_p=300\,\text{W}$`)),
            no(same(R`$P_p=900\,\text{W}$`), L('$900\\,\\text{W}$ est $\\eta P_e$, c’est-à-dire la puissance utile $P_s$, pas les pertes.', '$900\\,\\text{W}$ is $\\eta P_e$, the useful power $P_s$, not the losses.', '$900\\,\\text{W}$ هي $\\eta P_e$، أي القدرة النافعة $P_s$ وليس الضياعات.'), 'eta-inverse'),
            no(same(R`$P_p=1600\,\text{W}$`), L('$\\frac{P_e}{\\eta}=1600$ : on a divisé par $\\eta$ au lieu d’appliquer $(1-\\eta)P_e$.', '$\\frac{P_e}{\\eta}=1600$: dividing by $\\eta$ instead of applying $(1-\\eta)P_e$.', '$\\frac{P_e}{\\eta}=1600$: قسمنا على $\\eta$ بدل تطبيق $(1-\\eta)P_e$.'), 'eta-inverse'),
            no(N(R`$P_p=0{,}3\,\text{W}$`), L('On a oublié que $1{,}2\\,\\text{kW}=1200\\,\\text{W}$.', 'Forgot that $1.2\\,\\text{kW}=1200\\,\\text{W}$.', 'نسينا أن $1{,}2\\,\\text{kW}=1200\\,\\text{W}$.'), 'formula-swap')
          ], answer: 0,
          explanation: L(R`$P_p=(1-\eta)P_e=0{,}25\times1200=300\,\text{W}$ ; et $P_s=900\,\text{W}$.`, R`$P_p=(1-\eta)P_e=0.25\times1200=300\,\text{W}$; and $P_s=900\,\text{W}$.`, R`$P_p=(1-\eta)P_e=0{,}25\times1200=300\,\text{W}$؛ و$P_s=900\,\text{W}$.`) },
        { id: 't1-a2', difficulty: 2, skill: L('Puissance du moteur', 'Motor power', 'قدرة المحرك'),
          stem: L(R`Un moteur fournit un couple $C_m=10\,\text{N·m}$ à $\omega_m=100\,\text{rad/s}$. Quelle puissance $P_e$ entre dans la transmission ?`, R`A motor supplies a torque $C_m=10\,\text{N·m}$ at $\omega_m=100\,\text{rad/s}$. What power $P_e$ enters the transmission?`, R`محرك يعطي عزما $C_m=10\,\text{N·m}$ عند $\omega_m=100\,\text{rad/s}$. ما القدرة $P_e$ التي تدخل النقل؟`),
          options: [
            ok(same(R`$P_e=1000\,\text{W}$`)),
            no(same(R`$P_e=10\,\text{W}$`), L('On a divisé $\\omega$ par $C$ : la puissance est le produit $C\\omega$.', 'Dividing $\\omega$ by $C$: power is the product $C\\omega$.', 'قسمنا $\\omega$ على $C$: القدرة هي الجداء $C\\omega$.'), 'formula-swap'),
            no(same(R`$P_e=110\,\text{W}$`), L('On a additionné couple et vitesse, qui n’ont pas la même unité.', 'Adding torque and speed, which have different units.', 'جمعنا العزم والسرعة وهما بوحدتين مختلفتين.'), 'formula-swap'),
            no(N(R`$P_e=0{,}1\,\text{W}$`), L('$\\frac{C}{\\omega}$ n’est pas une puissance ; $P=C\\omega$.', '$\\frac{C}{\\omega}$ is not a power; $P=C\\omega$.', '$\\frac{C}{\\omega}$ ليست قدرة؛ $P=C\\omega$.'), 'formula-swap')
          ], answer: 0,
          explanation: L(R`$P_e=C_m\,\omega_m=10\times100=1000\,\text{W}$.`, R`$P_e=C_m\,\omega_m=10\times100=1000\,\text{W}$.`, R`$P_e=C_m\,\omega_m=10\times100=1000\,\text{W}$.`) }
      ],
      mastery: [
        { id: 't1-m1', difficulty: 3, skill: L('Retrouver le rendement', 'Recovering the efficiency', 'إيجاد المردود'),
          stem: L(R`On mesure $P_e=5\,\text{kW}$ et des pertes $P_p=750\,\text{W}$. Quel est le rendement ?`, R`We measure $P_e=5\,\text{kW}$ and losses $P_p=750\,\text{W}$. What is the efficiency?`, R`نقيس $P_e=5\,\text{kW}$ وضياعات $P_p=750\,\text{W}$. ما المردود؟`),
          options: [
            ok(N(R`$\eta=0{,}85$`)),
            no(N(R`$\eta=0{,}15$`), L('$\\frac{P_p}{P_e}=0{,}15$ est la part perdue, c’est $1-\\eta$.', '$\\frac{P_p}{P_e}=0.15$ is the share lost, which is $1-\\eta$.', '$\\frac{P_p}{P_e}=0{,}15$ هي الحصة الضائعة، أي $1-\\eta$.'), 'eta-inverse'),
            no(N(R`$\eta=1{,}15$`), L('Un rendement ne dépasse jamais $1$ : on a ajouté les pertes au lieu de les retirer.', 'Efficiency never exceeds $1$: the losses were added instead of subtracted.', 'المردود لا يتجاوز أبدا $1$: أضفنا الضياعات بدل طرحها.'), 'power-gain'),
            no(same(R`$\eta=85$`), L('On écrit un rendement sans unité, entre $0$ et $1$ : $85\\,\\%$ s’écrit $0{,}85$.', 'Efficiency is unitless, between $0$ and $1$: $85\\,\\%$ is written $0.85$.', 'المردود بدون وحدة بين $0$ و$1$: $85\\,\\%$ تكتب $0{,}85$.'), 'percent')
          ], answer: 0,
          explanation: L(R`$P_s=P_e-P_p=5000-750=4250\,\text{W}$, donc $\eta=\frac{4250}{5000}=0{,}85$.`, R`$P_s=P_e-P_p=5000-750=4250\,\text{W}$, so $\eta=\frac{4250}{5000}=0.85$.`, R`$P_s=P_e-P_p=5000-750=4250\,\text{W}$ إذن $\eta=\frac{4250}{5000}=0{,}85$.`) },
        { id: 't1-m2', difficulty: 3, skill: L('Remonter la chaîne', 'Working back up the chain', 'الصعود في السلسلة'),
          stem: L(R`Un monte-charge soulève une charge avec une force $F_s=2000\,\text{N}$ à $V_s=0{,}5\,\text{m/s}$. La transmission a un rendement $\eta=0{,}8$. Quelle puissance le moteur doit-il fournir ?`, R`A goods lift raises a load with a force $F_s=2000\,\text{N}$ at $V_s=0.5\,\text{m/s}$. The transmission has efficiency $\eta=0.8$. What power must the motor supply?`, R`رافعة حمولة ترفع حمولة بقوة $F_s=2000\,\text{N}$ بسرعة $V_s=0{,}5\,\text{m/s}$. مردود النقل $\eta=0{,}8$. ما القدرة التي يجب أن يعطيها المحرك؟`),
          options: [
            ok(same(R`$P_e=1250\,\text{W}$`)),
            no(same(R`$P_e=800\,\text{W}$`), L('$\\eta P_s=800$ : on a appliqué le rendement dans le mauvais sens. Le moteur doit fournir <em>plus</em> que $P_s$.', '$\\eta P_s=800$: efficiency applied the wrong way. The motor must supply <em>more</em> than $P_s$.', '$\\eta P_s=800$: طبقنا المردود في الاتجاه الخاطئ. يجب أن يعطي المحرك <em>أكثر</em> من $P_s$.'), 'eta-inverse'),
            no(same(R`$P_e=1000\,\text{W}$`), L('C’est $P_s=F_sV_s$, la puissance utile ; il manque les pertes.', 'That is $P_s=F_sV_s$, the useful power; the losses are missing.', 'هذه $P_s=F_sV_s$ القدرة النافعة؛ تنقص الضياعات.'), 'power-gain'),
            no(same(R`$P_e=4000\,\text{W}$`), L('On a divisé $F_s$ par $V_s$ : $\\frac{2000}{0{,}5}$ n’est pas une puissance.', 'Dividing $F_s$ by $V_s$: $\\frac{2000}{0.5}$ is not a power.', 'قسمنا $F_s$ على $V_s$: $\\frac{2000}{0{,}5}$ ليست قدرة.'), 'formula-swap')
          ], answer: 0,
          explanation: L(R`$P_s=F_sV_s=2000\times0{,}5=1000\,\text{W}$, puis $P_e=\frac{P_s}{\eta}=\frac{1000}{0{,}8}=1250\,\text{W}$.`, R`$P_s=F_sV_s=2000\times0.5=1000\,\text{W}$, then $P_e=\frac{P_s}{\eta}=\frac{1000}{0.8}=1250\,\text{W}$.`, R`$P_s=F_sV_s=2000\times0{,}5=1000\,\text{W}$ ثم $P_e=\frac{P_s}{\eta}=\frac{1000}{0{,}8}=1250\,\text{W}$.`) }
      ]
    }
  };

  /* ───────── t2 · Vitesses ───────── */
  S.concepts.t2 = {
    sci: L(
R`<p>Deux vitesses décrivent le mouvement d’une pièce :</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>Grandeur</th><th>Symbole</th><th>Unité</th></tr></thead>
<tbody><tr><td>vitesse linéaire d’un point</td><td>$V=\frac{d}{\Delta t}$</td><td>m/s</td></tr>
<tr><td>vitesse angulaire</td><td>$\omega$</td><td>rad/s</td></tr>
<tr><td>fréquence de rotation</td><td>$N$</td><td>tr/min</td></tr></tbody></table></div>
<div class="su-key"><p><strong>Lien entre $N$ et $\omega$.</strong> Un tour vaut $2\pi$ rad et une minute $60$ s :
$$\omega=\frac{2\pi N}{60}=\frac{\pi N}{30}\qquad\Longleftrightarrow\qquad N=\frac{30\,\omega}{\pi}.$$</p></div>
<div class="su-key"><p><strong>Lien entre rotation et translation.</strong> Un point situé à la distance $R$ de l’axe a une vitesse
$$V=R\,\omega,\qquad R=\frac{D}{2}\ \text{en mètres},\ \omega\ \text{en rad/s}.$$</p></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">Exemple : un moteur tourne à $N=1500$ tr/min.</div>
<div class="su-board-step" data-role="step">$\omega=\frac{\pi\times1500}{30}=50\pi$</div>
<div class="su-board-step" data-role="result">$\omega\approx157{,}1$ rad/s</div></div>
<aside class="su-focus" data-kind="mistake"><p>Les formules $V=R\omega$ et $P=C\omega$ exigent $\omega$ en <strong>rad/s</strong> et $R$ en <strong>mètres</strong>. Une fréquence en tr/min ou un diamètre en mm doivent être convertis d’abord.</p></aside>`,
R`<p>Two speeds describe the motion of a part:</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>Quantity</th><th>Symbol</th><th>Unit</th></tr></thead>
<tbody><tr><td>linear speed of a point</td><td>$V=\frac{d}{\Delta t}$</td><td>m/s</td></tr>
<tr><td>angular speed</td><td>$\omega$</td><td>rad/s</td></tr>
<tr><td>rotational frequency</td><td>$N$</td><td>rpm (tr/min)</td></tr></tbody></table></div>
<div class="su-key"><p><strong>Link between $N$ and $\omega$.</strong> One turn is $2\pi$ rad and one minute is $60$ s:
$$\omega=\frac{2\pi N}{60}=\frac{\pi N}{30}\qquad\Longleftrightarrow\qquad N=\frac{30\,\omega}{\pi}.$$</p></div>
<div class="su-key"><p><strong>Link between rotation and translation.</strong> A point at distance $R$ from the axis has speed
$$V=R\,\omega,\qquad R=\frac{D}{2}\ \text{in metres},\ \omega\ \text{in rad/s}.$$</p></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">Example: a motor turns at $N=1500$ rpm.</div>
<div class="su-board-step" data-role="step">$\omega=\frac{\pi\times1500}{30}=50\pi$</div>
<div class="su-board-step" data-role="result">$\omega\approx157.1$ rad/s</div></div>
<aside class="su-focus" data-kind="mistake"><p>The formulas $V=R\omega$ and $P=C\omega$ require $\omega$ in <strong>rad/s</strong> and $R$ in <strong>metres</strong>. A frequency in rpm or a diameter in mm must be converted first.</p></aside>`,
R`<p>سرعتان تصفان حركة قطعة:</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>المقدار</th><th>الرمز</th><th>الوحدة</th></tr></thead>
<tbody><tr><td>السرعة الخطية لنقطة</td><td>$V=\frac{d}{\Delta t}$</td><td>m/s</td></tr>
<tr><td>السرعة الزاوية</td><td>$\omega$</td><td>rad/s</td></tr>
<tr><td>تردد الدوران</td><td>$N$</td><td>tr/min</td></tr></tbody></table></div>
<div class="su-key"><p><strong>العلاقة بين $N$ و$\omega$.</strong> الدورة الواحدة تساوي $2\pi$ rad والدقيقة $60$ s:
$$\omega=\frac{2\pi N}{60}=\frac{\pi N}{30}\qquad\Longleftrightarrow\qquad N=\frac{30\,\omega}{\pi}.$$</p></div>
<div class="su-key"><p><strong>العلاقة بين الدوران والإزاحة.</strong> نقطة توجد على مسافة $R$ من المحور سرعتها
$$V=R\,\omega,\qquad R=\frac{D}{2}\ \text{بالمتر},\ \omega\ \text{بـ rad/s}.$$</p></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">مثال: محرك يدور بـ $N=1500$ tr/min.</div>
<div class="su-board-step" data-role="step">$\omega=\frac{\pi\times1500}{30}=50\pi$</div>
<div class="su-board-step" data-role="result">$\omega\approx157{,}1$ rad/s</div></div>
<aside class="su-focus" data-kind="mistake"><p>الصيغتان $V=R\omega$ و$P=C\omega$ تتطلبان $\omega$ بـ <strong>rad/s</strong> و$R$ <strong>بالمتر</strong>. التردد بـ tr/min أو القطر بـ mm يجب تحويلهما أولا.</p></aside>`),
    child: L(
R`<p>Sur un manège, tous les enfants font le même nombre de tours par minute : c’est $N$. Mais l’enfant assis au bord parcourt un grand cercle, celui du centre un tout petit : le premier va plus vite. C’est $V=R\omega$ : plus on est loin de l’axe ($R$ grand), plus on va vite.</p>
<p>Le $\omega$, c’est « combien d’angle par seconde ». Pour le trouver à partir des tours par minute : un tour, c’est $2\pi$, une minute, c’est $60$ secondes. Donc $\omega=\frac{2\pi N}{60}$, qu’on simplifie en $\frac{\pi N}{30}$.</p>`,
R`<p>On a merry-go-round, all the children make the same number of turns per minute: that is $N$. But the child sitting on the edge covers a big circle, the one near the centre a tiny one: the first goes faster. That is $V=R\omega$: the further from the axis ($R$ large), the faster you go.</p>
<p>$\omega$ is “how much angle per second”. To get it from turns per minute: one turn is $2\pi$, one minute is $60$ seconds. So $\omega=\frac{2\pi N}{60}$, which simplifies to $\frac{\pi N}{30}$.</p>`,
R`<p>في دوامة الملاهي، كل الأطفال يقومون بنفس عدد الدورات في الدقيقة: هذا هو $N$. لكن الطفل الجالس على الحافة يقطع دائرة كبيرة، والذي قرب المركز دائرة صغيرة جدا: الأول أسرع. هذا هو $V=R\omega$: كلما ابتعدنا عن المحور ($R$ كبير) كانت السرعة أكبر.</p>
<p>$\omega$ هي «كم من الزاوية في الثانية». لإيجادها من الدورات في الدقيقة: الدورة $2\pi$ والدقيقة $60$ ثانية. إذن $\omega=\frac{2\pi N}{60}$ التي نبسطها إلى $\frac{\pi N}{30}$.</p>`),
    stages: {
      understand: [
        { id: 't2-u1', difficulty: 1, skill: L('Conversion tr/min → rad/s', 'Converting rpm → rad/s', 'التحويل tr/min ← rad/s'),
          stem: L(R`Quelle relation donne $\omega$ (rad/s) à partir de $N$ (tr/min) ?`, R`Which relation gives $\omega$ (rad/s) from $N$ (rpm)?`, R`أي علاقة تعطي $\omega$ (rad/s) انطلاقا من $N$ (tr/min)؟`),
          options: [
            ok(same(R`$\omega=\frac{\pi N}{30}$`)),
            no(same(R`$\omega=\frac{30N}{\pi}$`), L('C’est la relation inverse, qui donne $N$ à partir de $\\omega$.', 'That is the inverse relation, giving $N$ from $\\omega$.', 'هذه العلاقة العكسية التي تعطي $N$ انطلاقا من $\\omega$.'), 'formula-swap'),
            no(same(R`$\omega=2\pi N$`), L('Il manque la division par $60$ : $N$ est en tours par <em>minute</em>.', 'The division by $60$ is missing: $N$ is in turns per <em>minute</em>.', 'تنقص القسمة على $60$: $N$ بالدورات في <em>الدقيقة</em>.'), 'rpm-rad'),
            no(same(R`$\omega=\frac{N}{60}$`), L('Cela donne des tours par seconde ; il manque le facteur $2\\pi$ rad par tour.', 'That gives turns per second; the factor $2\\pi$ rad per turn is missing.', 'هذا يعطي دورات في الثانية؛ ينقص المعامل $2\\pi$ rad لكل دورة.'), 'rpm-rad')
          ], answer: 0,
          explanation: L(R`$\omega=\frac{2\pi N}{60}=\frac{\pi N}{30}$ : $2\pi$ rad par tour, $60$ s par minute.`, R`$\omega=\frac{2\pi N}{60}=\frac{\pi N}{30}$: $2\pi$ rad per turn, $60$ s per minute.`, R`$\omega=\frac{2\pi N}{60}=\frac{\pi N}{30}$: $2\pi$ rad لكل دورة و$60$ s لكل دقيقة.`) },
        { id: 't2-u2', difficulty: 1, skill: L('Calculer $\\omega$', 'Computing $\\omega$', 'حساب $\\omega$'),
          stem: L(R`Un moteur tourne à $N=1500$ tr/min. Que vaut $\omega$ ?`, R`A motor turns at $N=1500$ rpm. What is $\omega$?`, R`محرك يدور بـ $N=1500$ tr/min. كم تساوي $\omega$؟`),
          options: [
            ok(N(R`$\omega=50\pi\approx157{,}1$ rad/s`)),
            no(same(R`$\omega=1500$ rad/s`), L('Une fréquence en tr/min n’est pas une vitesse angulaire en rad/s : il faut convertir.', 'A frequency in rpm is not an angular speed in rad/s: convert it.', 'التردد بـ tr/min ليس سرعة زاوية بـ rad/s: يجب التحويل.'), 'rpm-rad'),
            no(same(R`$\omega=25$ rad/s`), L('$\\frac{1500}{60}=25$ tours par seconde : il manque le facteur $2\\pi$.', '$\\frac{1500}{60}=25$ turns per second: the factor $2\\pi$ is missing.', '$\\frac{1500}{60}=25$ دورة في الثانية: ينقص المعامل $2\\pi$.'), 'rpm-rad'),
            no(same(R`$\omega=3000\pi$ rad/s`), L('On a multiplié par $2\\pi$ sans diviser par $60$.', 'Multiplied by $2\\pi$ without dividing by $60$.', 'ضربنا في $2\\pi$ دون القسمة على $60$.'), 'rpm-rad')
          ], answer: 0,
          explanation: L(R`$\omega=\frac{\pi\times1500}{30}=50\pi\approx157{,}1$ rad/s.`, R`$\omega=\frac{\pi\times1500}{30}=50\pi\approx157.1$ rad/s.`, R`$\omega=\frac{\pi\times1500}{30}=50\pi\approx157{,}1$ rad/s.`) },
        { id: 't2-u3', difficulty: 1, skill: L('Unités de $V=R\\omega$', 'Units of $V=R\\omega$', 'وحدات $V=R\\omega$'),
          stem: L(R`Pour obtenir $V$ en m/s avec $V=R\omega$, il faut :`, R`To get $V$ in m/s with $V=R\omega$, you need:`, R`للحصول على $V$ بـ m/s بواسطة $V=R\omega$ يجب:`),
          options: [
            ok(L('$R$ en mètres et $\\omega$ en rad/s', '$R$ in metres and $\\omega$ in rad/s', '$R$ بالمتر و$\\omega$ بـ rad/s')),
            no(L('$R$ en millimètres et $\\omega$ en rad/s', '$R$ in millimetres and $\\omega$ in rad/s', '$R$ بالمليمتر و$\\omega$ بـ rad/s'), L('Avec $R$ en mm, on obtient des mm/s, mille fois trop.', 'With $R$ in mm, you get mm/s, a thousand times too much.', 'مع $R$ بـ mm نحصل على mm/s، أكبر بألف مرة.'), 'mm-m'),
            no(L('$R$ en mètres et $N$ en tr/min', '$R$ in metres and $N$ in rpm', '$R$ بالمتر و$N$ بـ tr/min'), L('La formule utilise $\\omega$ en rad/s, pas $N$ en tr/min.', 'The formula uses $\\omega$ in rad/s, not $N$ in rpm.', 'الصيغة تستعمل $\\omega$ بـ rad/s وليس $N$ بـ tr/min.'), 'rpm-rad'),
            no(L('$D$ (le diamètre) en mètres et $\\omega$ en rad/s', '$D$ (the diameter) in metres and $\\omega$ in rad/s', '$D$ (القطر) بالمتر و$\\omega$ بـ rad/s'), L('C’est le rayon $R=\\frac{D}{2}$ qui intervient, pas le diamètre.', 'It is the radius $R=\\frac{D}{2}$, not the diameter.', 'الذي يتدخل هو الشعاع $R=\\frac{D}{2}$ وليس القطر.'), 'diam-radius')
          ], answer: 0,
          explanation: L(R`$V=R\omega$ est homogène en unités SI : m $\times$ rad/s $=$ m/s.`, R`$V=R\omega$ is consistent in SI units: m $\times$ rad/s $=$ m/s.`, R`$V=R\omega$ متجانسة بوحدات النظام الدولي: m $\times$ rad/s $=$ m/s.`) }
      ],
      apply: [
        { id: 't2-a1', difficulty: 2, skill: L('Retrouver $N$', 'Recovering $N$', 'إيجاد $N$'),
          stem: L(R`Un arbre tourne à $\omega=20\pi$ rad/s. Quelle est sa fréquence $N$ ?`, R`A shaft turns at $\omega=20\pi$ rad/s. What is its frequency $N$?`, R`عمود يدور بـ $\omega=20\pi$ rad/s. ما تردده $N$؟`),
          options: [
            ok(same(R`$N=600$ tr/min`)),
            no(same(R`$N=10$ tr/min`), L('$\\frac{20\\pi}{2\\pi}=10$ tours par <em>seconde</em> ; il faut multiplier par $60$.', '$\\frac{20\\pi}{2\\pi}=10$ turns per <em>second</em>; multiply by $60$.', '$\\frac{20\\pi}{2\\pi}=10$ دورات في <em>الثانية</em>؛ يجب الضرب في $60$.'), 'rpm-rad'),
            no(N(R`$N\approx6{,}58$ tr/min`), L('On a utilisé $\\frac{\\pi\\omega}{30}$ : c’est la formule dans le mauvais sens.', 'Used $\\frac{\\pi\\omega}{30}$: the formula the wrong way round.', 'استعملنا $\\frac{\\pi\\omega}{30}$: الصيغة في الاتجاه الخاطئ.'), 'formula-swap'),
            no(N(R`$N\approx62{,}8$ tr/min`), L('$62{,}8$ est la valeur de $\\omega$ en rad/s, pas une fréquence en tr/min.', '$62.8$ is the value of $\\omega$ in rad/s, not a frequency in rpm.', '$62{,}8$ هي قيمة $\\omega$ بـ rad/s وليست ترددا بـ tr/min.'), 'rpm-rad')
          ], answer: 0,
          explanation: L(R`$N=\frac{30\,\omega}{\pi}=\frac{30\times20\pi}{\pi}=600$ tr/min.`, R`$N=\frac{30\,\omega}{\pi}=\frac{30\times20\pi}{\pi}=600$ rpm.`, R`$N=\frac{30\,\omega}{\pi}=\frac{30\times20\pi}{\pi}=600$ tr/min.`) },
        { id: 't2-a2', difficulty: 2, skill: L('Vitesse d’un point de roue', 'Speed of a point on a wheel', 'سرعة نقطة من عجلة'),
          stem: L(R`Une roue de diamètre $D=400$ mm tourne à $N=300$ tr/min. Quelle est la vitesse d’un point de sa périphérie ?`, R`A wheel of diameter $D=400$ mm turns at $N=300$ rpm. What is the speed of a point on its rim?`, R`عجلة قطرها $D=400$ mm تدور بـ $N=300$ tr/min. ما سرعة نقطة من محيطها؟`),
          options: [
            ok(N(R`$V\approx6{,}28$ m/s`)),
            no(N(R`$V\approx12{,}57$ m/s`), L('On a pris le diamètre au lieu du rayon $R=0{,}2$ m.', 'The diameter was used instead of the radius $R=0.2$ m.', 'أخذنا القطر بدل الشعاع $R=0{,}2$ m.'), 'diam-radius'),
            no(same(R`$V=60$ m/s`), L('On a fait $0{,}2\\times300$ : $N$ doit d’abord être converti en rad/s.', 'Computed $0.2\\times300$: $N$ must first be converted to rad/s.', 'حسبنا $0{,}2\\times300$: يجب أولا تحويل $N$ إلى rad/s.'), 'rpm-rad'),
            no(same(R`$V\approx6283$ m/s`), L('On a laissé $R=200$ mm : il faut des mètres.', '$R=200$ mm was left as is: metres are needed.', 'تركنا $R=200$ mm: يلزم المتر.'), 'mm-m')
          ], answer: 0,
          explanation: L(R`$\omega=\frac{\pi\times300}{30}=10\pi$ rad/s ; $R=0{,}2$ m ; $V=R\omega=2\pi\approx6{,}28$ m/s.`, R`$\omega=\frac{\pi\times300}{30}=10\pi$ rad/s; $R=0.2$ m; $V=R\omega=2\pi\approx6.28$ m/s.`, R`$\omega=\frac{\pi\times300}{30}=10\pi$ rad/s؛ $R=0{,}2$ m؛ $V=R\omega=2\pi\approx6{,}28$ m/s.`) }
      ],
      mastery: [
        { id: 't2-m1', difficulty: 3, skill: L('Tambour de convoyeur', 'Conveyor drum', 'أسطوانة الناقل'),
          stem: L(R`Un tapis doit avancer à $V=0{,}5$ m/s. Son tambour a un diamètre $D=200$ mm. À quelle fréquence doit-il tourner ?`, R`A belt must move at $V=0.5$ m/s. Its drum has diameter $D=200$ mm. At what frequency must it turn?`, R`حزام ناقل يجب أن يتقدم بـ $V=0{,}5$ m/s. قطر أسطوانته $D=200$ mm. بأي تردد يجب أن تدور؟`),
          options: [
            ok(N(R`$N\approx47{,}7$ tr/min`)),
            no(N(R`$N\approx23{,}9$ tr/min`), L('On a utilisé le diamètre $0{,}2$ m comme rayon : $\\omega$ est alors deux fois trop petit.', 'The diameter $0.2$ m was used as the radius: $\\omega$ is then half what it should be.', 'استعملنا القطر $0{,}2$ m كشعاع: تصبح $\\omega$ أصغر بمرتين.'), 'diam-radius'),
            no(same(R`$N=5$ tr/min`), L('$5$ est $\\omega$ en rad/s : il reste à convertir en tr/min.', '$5$ is $\\omega$ in rad/s: it still has to be converted to rpm.', '$5$ هي $\\omega$ بـ rad/s: يبقى التحويل إلى tr/min.'), 'rpm-rad'),
            no(N(R`$N\approx0{,}048$ tr/min`), L('On a laissé $R=100$ mm dans $\\omega=\\frac{V}{R}$ : il faut $R$ en mètres.', '$R=100$ mm was left in $\\omega=\\frac{V}{R}$: $R$ must be in metres.', 'تركنا $R=100$ mm في $\\omega=\\frac{V}{R}$: يجب $R$ بالمتر.'), 'mm-m')
          ], answer: 0,
          explanation: L(R`$R=0{,}1$ m, $\omega=\frac{V}{R}=5$ rad/s, $N=\frac{30\times5}{\pi}\approx47{,}7$ tr/min.`, R`$R=0.1$ m, $\omega=\frac{V}{R}=5$ rad/s, $N=\frac{30\times5}{\pi}\approx47.7$ rpm.`, R`$R=0{,}1$ m و$\omega=\frac{V}{R}=5$ rad/s و$N=\frac{30\times5}{\pi}\approx47{,}7$ tr/min.`) },
        { id: 't2-m2', difficulty: 3, skill: L('Du trajet à la roue', 'From the journey to the wheel', 'من المسافة إلى العجلة'),
          stem: L(R`Un robot parcourt $120$ m en $15$ s sans glisser. Ses roues ont un rayon $R=0{,}32$ m. Quelle est la fréquence de rotation des roues ?`, R`A robot covers $120$ m in $15$ s without slipping. Its wheels have radius $R=0.32$ m. What is the wheels’ rotational frequency?`, R`روبوت يقطع $120$ m في $15$ s دون انزلاق. شعاع عجلاته $R=0{,}32$ m. ما تردد دوران العجلات؟`),
          options: [
            ok(N(R`$N\approx238{,}7$ tr/min`)),
            no(same(R`$N=25$ tr/min`), L('$25$ est $\\omega$ en rad/s, pas une fréquence en tr/min.', '$25$ is $\\omega$ in rad/s, not a frequency in rpm.', '$25$ هي $\\omega$ بـ rad/s وليست ترددا بـ tr/min.'), 'rpm-rad'),
            no(N(R`$N\approx24{,}4$ tr/min`), L('On a multiplié $V$ par $R$ au lieu de diviser : $\\omega=\\frac{V}{R}$.', 'Multiplied $V$ by $R$ instead of dividing: $\\omega=\\frac{V}{R}$.', 'ضربنا $V$ في $R$ بدل القسمة: $\\omega=\\frac{V}{R}$.'), 'formula-swap'),
            no(N(R`$N\approx119{,}4$ tr/min`), L('On a pris $0{,}64$ m (le diamètre) dans $\\omega=\\frac{V}{R}$.', 'Used $0.64$ m (the diameter) in $\\omega=\\frac{V}{R}$.', 'أخذنا $0{,}64$ m (القطر) في $\\omega=\\frac{V}{R}$.'), 'diam-radius')
          ], answer: 0,
          explanation: L(R`$V=\frac{120}{15}=8$ m/s ; $\omega=\frac{V}{R}=\frac{8}{0{,}32}=25$ rad/s ; $N=\frac{30\times25}{\pi}\approx238{,}7$ tr/min.`, R`$V=\frac{120}{15}=8$ m/s; $\omega=\frac{V}{R}=\frac{8}{0.32}=25$ rad/s; $N=\frac{30\times25}{\pi}\approx238.7$ rpm.`, R`$V=\frac{120}{15}=8$ m/s؛ $\omega=\frac{V}{R}=\frac{8}{0{,}32}=25$ rad/s؛ $N=\frac{30\times25}{\pi}\approx238{,}7$ tr/min.`) }
      ]
    }
  };

  /* ───────── t3 · Puissance et couple ───────── */
  S.concepts.t3 = {
    sci: L(
R`<p>La puissance mécanique se calcule différemment selon le mouvement :</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>Mouvement</th><th>Puissance</th><th>Formules dérivées</th></tr></thead>
<tbody><tr><td>translation</td><td>$P=F\cdot V$</td><td>$F=\frac{P}{V}$, $V=\frac{P}{F}$</td></tr>
<tr><td>rotation</td><td>$P=C\cdot\omega$</td><td>$C=\frac{P}{\omega}$, $\omega=\frac{P}{C}$</td></tr></tbody></table></div>
<p>Unités : $P$ en W, $F$ en N, $V$ en m/s, $C$ en N·m, $\omega$ en rad/s.</p>
<div class="su-def"><p><strong>Couple et force.</strong> Une force $F$ tangente à une roue de rayon $R$ crée un couple
$$C=F\cdot R\qquad\Longrightarrow\qquad F=\frac{C}{R},\quad R=\frac{C}{F}.$$</p></div>
<div class="su-key"><p><strong>Roue dentée.</strong> Le rayon primitif vaut $R=\frac{d}{2}=\frac{mZ}{2}$, donc $C=F\cdot\frac{mZ}{2}$.</p></div>
<aside class="su-focus" data-kind="cond"><p>Le module $m$ et le diamètre $d$ sont donnés en <strong>mm</strong> : convertir en mètres avant de calculer un couple en N·m.</p></aside>
<details class="su-think"><summary>Comment vérifier qu’on n’a pas inversé une formule ?</summary><p>Par les unités : N·m $\times$ rad/s donne des W, donc $P=C\omega$ ; W $\div$ rad/s donne des N·m, donc $C=\frac{P}{\omega}$. Une formule qui donne une mauvaise unité est fausse.</p></details>`,
R`<p>Mechanical power is computed differently depending on the motion:</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>Motion</th><th>Power</th><th>Derived formulas</th></tr></thead>
<tbody><tr><td>translation</td><td>$P=F\cdot V$</td><td>$F=\frac{P}{V}$, $V=\frac{P}{F}$</td></tr>
<tr><td>rotation</td><td>$P=C\cdot\omega$</td><td>$C=\frac{P}{\omega}$, $\omega=\frac{P}{C}$</td></tr></tbody></table></div>
<p>Units: $P$ in W, $F$ in N, $V$ in m/s, $C$ in N·m, $\omega$ in rad/s.</p>
<div class="su-def"><p><strong>Torque and force.</strong> A force $F$ tangent to a wheel of radius $R$ creates a torque
$$C=F\cdot R\qquad\Longrightarrow\qquad F=\frac{C}{R},\quad R=\frac{C}{F}.$$</p></div>
<div class="su-key"><p><strong>Gear wheel.</strong> The pitch radius is $R=\frac{d}{2}=\frac{mZ}{2}$, so $C=F\cdot\frac{mZ}{2}$.</p></div>
<aside class="su-focus" data-kind="cond"><p>The module $m$ and the diameter $d$ are given in <strong>mm</strong>: convert to metres before computing a torque in N·m.</p></aside>
<details class="su-think"><summary>How do you check you have not inverted a formula?</summary><p>With units: N·m $\times$ rad/s gives W, so $P=C\omega$; W $\div$ rad/s gives N·m, so $C=\frac{P}{\omega}$. A formula that gives the wrong unit is wrong.</p></details>`,
R`<p>تحسب القدرة الميكانيكية بطريقة مختلفة حسب الحركة:</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>الحركة</th><th>القدرة</th><th>صيغ مشتقة</th></tr></thead>
<tbody><tr><td>إزاحة</td><td>$P=F\cdot V$</td><td>$F=\frac{P}{V}$ و$V=\frac{P}{F}$</td></tr>
<tr><td>دوران</td><td>$P=C\cdot\omega$</td><td>$C=\frac{P}{\omega}$ و$\omega=\frac{P}{C}$</td></tr></tbody></table></div>
<p>الوحدات: $P$ بـ W و$F$ بـ N و$V$ بـ m/s و$C$ بـ N·m و$\omega$ بـ rad/s.</p>
<div class="su-def"><p><strong>العزم والقوة.</strong> قوة $F$ مماسة لعجلة شعاعها $R$ تحدث عزما
$$C=F\cdot R\qquad\Longrightarrow\qquad F=\frac{C}{R},\quad R=\frac{C}{F}.$$</p></div>
<div class="su-key"><p><strong>العجلة المسننة.</strong> الشعاع الابتدائي $R=\frac{d}{2}=\frac{mZ}{2}$ إذن $C=F\cdot\frac{mZ}{2}$.</p></div>
<aside class="su-focus" data-kind="cond"><p>المعيار $m$ والقطر $d$ يعطيان بـ <strong>mm</strong>: نحول إلى المتر قبل حساب عزم بـ N·m.</p></aside>
<details class="su-think"><summary>كيف نتحقق من أننا لم نقلب صيغة؟</summary><p>بالوحدات: N·m $\times$ rad/s تعطي W إذن $P=C\omega$؛ وW $\div$ rad/s تعطي N·m إذن $C=\frac{P}{\omega}$. الصيغة التي تعطي وحدة خاطئة صيغة خاطئة.</p></details>`),
    child: L(
R`<p>Pour dévisser un écrou bloqué, tu prends une longue clé : avec la même force de ta main, le bras plus long tourne plus fort. C’est le couple : $C=F\times R$, la force multipliée par la longueur du bras.</p>
<p>La puissance, c’est « combien de travail par seconde ». Pousser fort mais lentement, ou pousser doucement mais vite, peut donner la même puissance : $P=F\times V$ quand ça avance, $P=C\times\omega$ quand ça tourne.</p>`,
R`<p>To undo a stuck nut, you take a long spanner: with the same force from your hand, the longer arm turns harder. That is torque: $C=F\times R$, the force times the length of the arm.</p>
<p>Power is “how much work per second”. Pushing hard but slowly, or gently but fast, can give the same power: $P=F\times V$ when it moves along, $P=C\times\omega$ when it turns.</p>`,
R`<p>لفك صامولة عالقة تأخذ مفتاحا طويلا: بنفس قوة يدك، الذراع الأطول يدير بقوة أكبر. هذا هو العزم: $C=F\times R$، القوة مضروبة في طول الذراع.</p>
<p>القدرة هي «كم من الشغل في الثانية». الدفع بقوة لكن ببطء، أو بلطف لكن بسرعة، قد يعطي نفس القدرة: $P=F\times V$ عندما يتقدم الشيء، و$P=C\times\omega$ عندما يدور.</p>`),
    stages: {
      understand: [
        { id: 't3-u1', difficulty: 1, skill: L('Puissance en rotation', 'Power in rotation', 'القدرة في الدوران'),
          stem: L('La puissance transmise par un arbre en rotation s’écrit :', 'The power carried by a rotating shaft is written:', 'القدرة المنقولة بعمود في دوران تكتب:'),
          options: [
            ok(same(R`$P=C\cdot\omega$`)),
            no(same(R`$P=\frac{C}{\omega}$`), L('Les unités ne donnent pas des watts : il s’agit d’un produit.', 'The units do not give watts: it is a product.', 'الوحدات لا تعطي الواط: الأمر يتعلق بجداء.'), 'formula-swap'),
            no(same(R`$P=F\cdot\omega$`), L('Une force multipliée par une vitesse <em>angulaire</em> n’est pas une puissance ; en rotation on utilise le couple.', 'A force times an <em>angular</em> speed is not a power; in rotation, torque is used.', 'قوة مضروبة في سرعة <em>زاوية</em> ليست قدرة؛ في الدوران نستعمل العزم.'), 'formula-swap'),
            no(same(R`$P=C\cdot N$`), L('$N$ est en tr/min : la formule demande $\\omega$ en rad/s.', '$N$ is in rpm: the formula needs $\\omega$ in rad/s.', '$N$ بـ tr/min: الصيغة تتطلب $\\omega$ بـ rad/s.'), 'rpm-rad')
          ], answer: 0,
          explanation: L(R`En rotation $P=C\omega$ (W = N·m $\times$ rad/s) ; en translation $P=FV$.`, R`In rotation $P=C\omega$ (W = N·m $\times$ rad/s); in translation $P=FV$.`, R`في الدوران $P=C\omega$ (W = N·m $\times$ rad/s)؛ وفي الإزاحة $P=FV$.`) },
        { id: 't3-u2', difficulty: 1, skill: L('Puissance d’un arbre', 'Power of a shaft', 'قدرة عمود'),
          stem: L(R`Un arbre transmet $C=20$ N·m à $\omega=50$ rad/s. Quelle puissance transmet-il ?`, R`A shaft carries $C=20$ N·m at $\omega=50$ rad/s. What power does it carry?`, R`عمود ينقل $C=20$ N·m عند $\omega=50$ rad/s. ما القدرة التي ينقلها؟`),
          options: [
            ok(same(R`$P=1000$ W`)),
            no(N(R`$P=0{,}4$ W`), L('$\\frac{C}{\\omega}$ n’est pas une puissance.', '$\\frac{C}{\\omega}$ is not a power.', '$\\frac{C}{\\omega}$ ليست قدرة.'), 'formula-swap'),
            no(N(R`$P=2{,}5$ W`), L('$\\frac{\\omega}{C}$ n’est pas une puissance.', '$\\frac{\\omega}{C}$ is not a power.', '$\\frac{\\omega}{C}$ ليست قدرة.'), 'formula-swap'),
            no(same(R`$P=70$ W`), L('On ne peut pas additionner des N·m et des rad/s.', 'N·m and rad/s cannot be added.', 'لا يمكن جمع N·m وrad/s.'), 'formula-swap')
          ], answer: 0,
          explanation: L(R`$P=C\omega=20\times50=1000$ W.`, R`$P=C\omega=20\times50=1000$ W.`, R`$P=C\omega=20\times50=1000$ W.`) },
        { id: 't3-u3', difficulty: 1, skill: L('Couple et force', 'Torque and force', 'العزم والقوة'),
          stem: L(R`Une poulie de rayon $R$ subit une force tangentielle $F$. Quelle relation est juste ?`, R`A pulley of radius $R$ undergoes a tangential force $F$. Which relation is right?`, R`بكرة شعاعها $R$ تخضع لقوة مماسية $F$. أي علاقة صحيحة؟`),
          options: [
            ok(same(R`$F=\frac{C}{R}$`)),
            no(same(R`$F=C\cdot R$`), L('Si $C=FR$, alors $F$ s’obtient en <em>divisant</em> $C$ par $R$.', 'If $C=FR$, then $F$ is found by <em>dividing</em> $C$ by $R$.', 'إذا كان $C=FR$ فإن $F$ نحصل عليها <em>بقسمة</em> $C$ على $R$.'), 'formula-swap'),
            no(same(R`$F=\frac{R}{C}$`), L('Les unités donneraient des m/(N·m), pas des newtons.', 'The units would be m/(N·m), not newtons.', 'الوحدات ستكون m/(N·m) وليس نيوتن.'), 'formula-swap'),
            no(same(R`$F=\frac{2C}{R}$`), L('Le facteur $2$ apparaît seulement si on utilise un diamètre : $F=\\frac{2C}{D}$.', 'The factor $2$ only appears with a diameter: $F=\\frac{2C}{D}$.', 'المعامل $2$ يظهر فقط عند استعمال القطر: $F=\\frac{2C}{D}$.'), 'diam-radius')
          ], answer: 0,
          explanation: L(R`$C=F\cdot R$, donc $F=\frac{C}{R}$ (N·m $\div$ m $=$ N).`, R`$C=F\cdot R$, so $F=\frac{C}{R}$ (N·m $\div$ m $=$ N).`, R`$C=F\cdot R$ إذن $F=\frac{C}{R}$ (N·m $\div$ m $=$ N).`) }
      ],
      apply: [
        { id: 't3-a1', difficulty: 2, skill: L('Couple d’un moteur', 'Torque of a motor', 'عزم محرك'),
          stem: L(R`Un moteur de $P=3$ kW tourne à $N=1500$ tr/min. Quel couple fournit-il ?`, R`A $P=3$ kW motor turns at $N=1500$ rpm. What torque does it supply?`, R`محرك قدرته $P=3$ kW يدور بـ $N=1500$ tr/min. ما العزم الذي يعطيه؟`),
          options: [
            ok(N(R`$C\approx19{,}1$ N·m`)),
            no(same(R`$C=2$ N·m`), L('On a divisé par $N$ en tr/min : il faut $\\omega$ en rad/s.', 'Divided by $N$ in rpm: $\\omega$ in rad/s is needed.', 'قسمنا على $N$ بـ tr/min: يلزم $\\omega$ بـ rad/s.'), 'rpm-rad'),
            no(same(R`$C\approx471\,239$ N·m`), L('On a multiplié $P$ par $\\omega$ ; le couple est $\\frac{P}{\\omega}$.', 'Multiplied $P$ by $\\omega$; torque is $\\frac{P}{\\omega}$.', 'ضربنا $P$ في $\\omega$؛ العزم هو $\\frac{P}{\\omega}$.'), 'formula-swap'),
            no(N(R`$C\approx0{,}019$ N·m`), L('On a laissé $P=3$ au lieu de $3000$ W.', 'Left $P=3$ instead of $3000$ W.', 'تركنا $P=3$ بدل $3000$ W.'), 'formula-swap')
          ], answer: 0,
          explanation: L(R`$\omega=\frac{\pi\times1500}{30}=50\pi$ rad/s ; $C=\frac{P}{\omega}=\frac{3000}{50\pi}\approx19{,}1$ N·m.`, R`$\omega=\frac{\pi\times1500}{30}=50\pi$ rad/s; $C=\frac{P}{\omega}=\frac{3000}{50\pi}\approx19.1$ N·m.`, R`$\omega=\frac{\pi\times1500}{30}=50\pi$ rad/s؛ $C=\frac{P}{\omega}=\frac{3000}{50\pi}\approx19{,}1$ N·m.`) },
        { id: 't3-a2', difficulty: 2, skill: L('Force sur une poulie', 'Force on a pulley', 'القوة على بكرة'),
          stem: L(R`Une poulie de rayon $R=60$ mm transmet un couple $C=12$ N·m. Quelle force tangentielle s’exerce sur la courroie ?`, R`A pulley of radius $R=60$ mm carries a torque $C=12$ N·m. What tangential force acts on the belt?`, R`بكرة شعاعها $R=60$ mm تنقل عزما $C=12$ N·m. ما القوة المماسية المطبقة على السير؟`),
          options: [
            ok(same(R`$F=200$ N`)),
            no(N(R`$F=0{,}2$ N`), L('On a gardé $R=60$ mm : il faut $R=0{,}06$ m.', 'Kept $R=60$ mm: $R=0.06$ m is needed.', 'احتفظنا بـ $R=60$ mm: يلزم $R=0{,}06$ m.'), 'mm-m'),
            no(N(R`$F=0{,}72$ N`), L('$C\\times R$ n’est pas une force : $F=\\frac{C}{R}$.', '$C\\times R$ is not a force: $F=\\frac{C}{R}$.', '$C\\times R$ ليست قوة: $F=\\frac{C}{R}$.'), 'formula-swap'),
            no(same(R`$F=100$ N`), L('On a utilisé $0{,}12$ m (le diamètre) au lieu du rayon.', 'Used $0.12$ m (the diameter) instead of the radius.', 'استعملنا $0{,}12$ m (القطر) بدل الشعاع.'), 'diam-radius')
          ], answer: 0,
          explanation: L(R`$F=\frac{C}{R}=\frac{12}{0{,}06}=200$ N.`, R`$F=\frac{C}{R}=\frac{12}{0.06}=200$ N.`, R`$F=\frac{C}{R}=\frac{12}{0{,}06}=200$ N.`) }
      ],
      mastery: [
        { id: 't3-m1', difficulty: 3, skill: L('Couple sur une roue dentée', 'Torque on a gear wheel', 'العزم على عجلة مسننة'),
          stem: L(R`Un pignon de module $m=2$ mm et $Z=30$ dents subit une force tangentielle $F=500$ N au diamètre primitif. Quel couple transmet-il ?`, R`A pinion with module $m=2$ mm and $Z=30$ teeth undergoes a tangential force $F=500$ N at the pitch diameter. What torque does it carry?`, R`ترس معياره $m=2$ mm وعدد أسنانه $Z=30$ يخضع لقوة مماسية $F=500$ N عند القطر الابتدائي. ما العزم الذي ينقله؟`),
          options: [
            ok(same(R`$C=15$ N·m`)),
            no(same(R`$C=30$ N·m`), L('On a pris le diamètre $d=mZ=60$ mm comme bras de levier ; le bras est le rayon $\\frac{mZ}{2}$.', 'The diameter $d=mZ=60$ mm was used as the lever arm; the arm is the radius $\\frac{mZ}{2}$.', 'أخذنا القطر $d=mZ=60$ mm كذراع؛ الذراع هو الشعاع $\\frac{mZ}{2}$.'), 'diam-radius'),
            no(same(R`$C=15\,000$ N·m`), L('On a laissé $R=30$ mm : il faut $0{,}03$ m.', '$R=30$ mm was left: $0.03$ m is needed.', 'تركنا $R=30$ mm: يلزم $0{,}03$ m.'), 'mm-m'),
            no(same(R`$C=7500$ N·m`), L('On a pris $R=\\frac{Z}{2}=15$ sans le module, et sans conversion en mètres.', 'Took $R=\\frac{Z}{2}=15$ without the module, and without converting to metres.', 'أخذنا $R=\\frac{Z}{2}=15$ دون المعيار ودون التحويل إلى المتر.'), 'gear-formula')
          ], answer: 0,
          explanation: L(R`$R=\frac{mZ}{2}=\frac{2\times30}{2}=30$ mm $=0{,}03$ m ; $C=F\cdot R=500\times0{,}03=15$ N·m.`, R`$R=\frac{mZ}{2}=\frac{2\times30}{2}=30$ mm $=0.03$ m; $C=F\cdot R=500\times0.03=15$ N·m.`, R`$R=\frac{mZ}{2}=\frac{2\times30}{2}=30$ mm $=0{,}03$ m؛ $C=F\cdot R=500\times0{,}03=15$ N·m.`) },
        { id: 't3-m2', difficulty: 3, skill: L('Tambour de treuil', 'Winch drum', 'أسطوانة الرافعة'),
          stem: L(R`Un treuil soulève $F=4000$ N à $V=0{,}3$ m/s grâce à un tambour de diamètre $D=250$ mm. Quel couple le tambour reçoit-il ?`, R`A winch lifts $F=4000$ N at $V=0.3$ m/s with a drum of diameter $D=250$ mm. What torque does the drum receive?`, R`رافعة ترفع $F=4000$ N بسرعة $V=0{,}3$ m/s بواسطة أسطوانة قطرها $D=250$ mm. ما العزم الذي تستقبله الأسطوانة؟`),
          options: [
            ok(same(R`$C=500$ N·m`)),
            no(same(R`$C=1000$ N·m`), L('On a multiplié par le diamètre $0{,}25$ m au lieu du rayon $0{,}125$ m.', 'Multiplied by the diameter $0.25$ m instead of the radius $0.125$ m.', 'ضربنا في القطر $0{,}25$ m بدل الشعاع $0{,}125$ m.'), 'diam-radius'),
            no(same(R`$C=1200$ N·m`), L('$1200$ est la puissance $FV$ en watts, pas un couple.', '$1200$ is the power $FV$ in watts, not a torque.', '$1200$ هي القدرة $FV$ بالواط وليست عزما.'), 'formula-swap'),
            no(same(R`$C=500\,000$ N·m`), L('On a laissé $R=125$ mm : il faut des mètres.', '$R=125$ mm was left: metres are needed.', 'تركنا $R=125$ mm: يلزم المتر.'), 'mm-m')
          ], answer: 0,
          explanation: L(R`$C=F\cdot R=4000\times0{,}125=500$ N·m. Contrôle : $\omega=\frac{V}{R}=2{,}4$ rad/s et $C\omega=1200$ W $=FV$.`, R`$C=F\cdot R=4000\times0.125=500$ N·m. Check: $\omega=\frac{V}{R}=2.4$ rad/s and $C\omega=1200$ W $=FV$.`, R`$C=F\cdot R=4000\times0{,}125=500$ N·m. تحقق: $\omega=\frac{V}{R}=2{,}4$ rad/s و$C\omega=1200$ W $=FV$.`) }
      ]
    }
  };

  /* ───────── t4 · Le rendement ───────── */
  S.concepts.t4 = {
    sci: L(
R`<div class="su-def"><p><strong>Définition.</strong> Le rendement d’un élément est le rapport de la puissance qu’il fournit à celle qu’il reçoit :
$$\eta=\frac{P_s}{P_e}< 1,\qquad P_s=\eta\,P_e,\qquad P_e=\frac{P_s}{\eta}.$$
C’est un nombre <strong>sans unité</strong>, entre $0$ et $1$.</p></div>
<div class="su-key"><p><strong>Plusieurs étages en série.</strong> La sortie d’un étage est l’entrée du suivant ; chaque étage garde une fraction de la puissance, donc les rendements se <strong>multiplient</strong> :
$$\eta_g=\eta_1\times\eta_2\times\cdots\times\eta_n .$$</p></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">Deux étages : $\eta_1=0{,}9$ et $\eta_2=0{,}8$, $P_e=1000$ W.</div>
<div class="su-board-step" data-role="step">Après l’étage 1 : $0{,}9\times1000=900$ W. Après l’étage 2 : $0{,}8\times900=720$ W.</div>
<div class="su-board-step" data-role="result">$\eta_g=0{,}9\times0{,}8=0{,}72$ et $P_s=720$ W.</div></div>
<aside class="su-focus" data-kind="mistake"><p>Les rendements ne s’additionnent jamais. Et un pourcentage s’écrit en décimal : $90\,\%$ devient $0{,}9$.</p></aside>
<p>Pertes : $P_p=(1-\eta)\,P_e$. Plus il y a d’étages, plus le rendement global baisse.</p>`,
R`<div class="su-def"><p><strong>Definition.</strong> The efficiency of a component is the ratio of the power it delivers to the power it receives:
$$\eta=\frac{P_s}{P_e}< 1,\qquad P_s=\eta\,P_e,\qquad P_e=\frac{P_s}{\eta}.$$
It is a <strong>unitless</strong> number between $0$ and $1$.</p></div>
<div class="su-key"><p><strong>Several stages in series.</strong> The output of one stage is the input of the next; each stage keeps a fraction of the power, so efficiencies <strong>multiply</strong>:
$$\eta_g=\eta_1\times\eta_2\times\cdots\times\eta_n .$$</p></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">Two stages: $\eta_1=0.9$ and $\eta_2=0.8$, $P_e=1000$ W.</div>
<div class="su-board-step" data-role="step">After stage 1: $0.9\times1000=900$ W. After stage 2: $0.8\times900=720$ W.</div>
<div class="su-board-step" data-role="result">$\eta_g=0.9\times0.8=0.72$ and $P_s=720$ W.</div></div>
<aside class="su-focus" data-kind="mistake"><p>Efficiencies never add. And a percentage is written as a decimal: $90\,\%$ becomes $0.9$.</p></aside>
<p>Losses: $P_p=(1-\eta)\,P_e$. The more stages, the lower the overall efficiency.</p>`,
R`<div class="su-def"><p><strong>تعريف.</strong> مردود عنصر هو نسبة القدرة التي يعطيها إلى القدرة التي يستقبلها:
$$\eta=\frac{P_s}{P_e}< 1,\qquad P_s=\eta\,P_e,\qquad P_e=\frac{P_s}{\eta}.$$
إنه عدد <strong>بدون وحدة</strong> بين $0$ و$1$.</p></div>
<div class="su-key"><p><strong>عدة طوابق على التوالي.</strong> خروج طابق هو دخول الطابق الموالي؛ كل طابق يحتفظ بجزء من القدرة، إذن المردودات <strong>تضرب</strong>:
$$\eta_g=\eta_1\times\eta_2\times\cdots\times\eta_n .$$</p></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">طابقان: $\eta_1=0{,}9$ و$\eta_2=0{,}8$ و$P_e=1000$ W.</div>
<div class="su-board-step" data-role="step">بعد الطابق 1: $0{,}9\times1000=900$ W. بعد الطابق 2: $0{,}8\times900=720$ W.</div>
<div class="su-board-step" data-role="result">$\eta_g=0{,}9\times0{,}8=0{,}72$ و$P_s=720$ W.</div></div>
<aside class="su-focus" data-kind="mistake"><p>المردودات لا تجمع أبدا. والنسبة المئوية تكتب عددا عشريا: $90\,\%$ تصبح $0{,}9$.</p></aside>
<p>الضياعات: $P_p=(1-\eta)\,P_e$. كلما كثرت الطوابق انخفض المردود الإجمالي.</p>`),
    child: L(
R`<p>Imagine un seau d’eau qui fuit un peu, et tu le passes de main en main. Le premier garde $90\,\%$ de l’eau, le second $80\,\%$ de ce qu’il a reçu. À la fin, il ne reste pas $90+80$, mais $80\,\%$ de $90\,\%$ : $72\,\%$ de l’eau du début.</p>
<p>Le rendement, c’est ce pourcentage qui arrive au bout. Il est toujours plus petit que $1$, et chaque nouvelle main fait encore baisser le total : c’est pour ça qu’on multiplie.</p>`,
R`<p>Imagine a bucket of water that leaks a little, passed from hand to hand. The first person keeps $90\,\%$ of the water, the second $80\,\%$ of what they received. At the end, what remains is not $90+80$, but $80\,\%$ of $90\,\%$: $72\,\%$ of the starting water.</p>
<p>Efficiency is that percentage that reaches the end. It is always less than $1$, and every extra hand lowers the total again: that is why we multiply.</p>`,
R`<p>تخيل دلو ماء يتسرب قليلا ويمر من يد إلى يد. الأول يحتفظ بـ $90\,\%$ من الماء، والثاني بـ $80\,\%$ مما استقبله. في النهاية لا يبقى $90+80$ بل $80\,\%$ من $90\,\%$: أي $72\,\%$ من ماء البداية.</p>
<p>المردود هو هذه النسبة التي تصل إلى النهاية. إنه دائما أصغر من $1$، وكل يد جديدة تنقص المجموع أكثر: لهذا نضرب.</p>`),
    stages: {
      understand: [
        { id: 't4-u1', difficulty: 1, skill: L('Définition du rendement', 'Definition of efficiency', 'تعريف المردود'),
          stem: L('Le rendement d’une transmission est :', 'The efficiency of a transmission is:', 'مردود النقل هو:'),
          options: [
            ok(same(R`$\eta=\frac{P_s}{P_e}$`)),
            no(same(R`$\eta=\frac{P_e}{P_s}$`), L('Ce rapport est supérieur à $1$ : c’est l’inverse du rendement.', 'This ratio is greater than $1$: it is the inverse of the efficiency.', 'هذه النسبة أكبر من $1$: إنها مقلوب المردود.'), 'eta-inverse'),
            no(same(R`$\eta=P_e-P_s$`), L('$P_e-P_s$ est la puissance perdue $P_p$, en watts.', '$P_e-P_s$ is the power lost $P_p$, in watts.', '$P_e-P_s$ هي القدرة الضائعة $P_p$ بالواط.'), 'formula-swap'),
            no(same(R`$\eta=\frac{P_p}{P_e}$`), L('C’est la fraction perdue, égale à $1-\\eta$.', 'That is the fraction lost, equal to $1-\\eta$.', 'هذا هو الجزء الضائع ويساوي $1-\\eta$.'), 'eta-inverse')
          ], answer: 0,
          explanation: L(R`$\eta=\frac{P_s}{P_e}$, sans unité et inférieur à $1$.`, R`$\eta=\frac{P_s}{P_e}$, unitless and less than $1$.`, R`$\eta=\frac{P_s}{P_e}$ بدون وحدة وأصغر من $1$.`) },
        { id: 't4-u2', difficulty: 1, skill: L('Appliquer un rendement en %', 'Applying an efficiency in %', 'تطبيق مردود بالنسبة المئوية'),
          stem: L(R`Un réducteur de rendement $90\,\%$ reçoit $P_e=2$ kW. Quelle puissance fournit-il ?`, R`A reducer with efficiency $90\,\%$ receives $P_e=2$ kW. What power does it deliver?`, R`مخفض مردوده $90\,\%$ يستقبل $P_e=2$ kW. ما القدرة التي يعطيها؟`),
          options: [
            ok(same(R`$P_s=1800$ W`)),
            no(same(R`$P_s=180\,000$ W`), L('On a multiplié par $90$ au lieu de $0{,}9$.', 'Multiplied by $90$ instead of $0.9$.', 'ضربنا في $90$ بدل $0{,}9$.'), 'percent'),
            no(N(R`$P_s\approx2222$ W`), L('On a divisé par $0{,}9$ : la sortie est plus faible que l’entrée, pas plus forte.', 'Divided by $0.9$: the output is smaller than the input, not larger.', 'قسمنا على $0{,}9$: الخروج أصغر من الدخول وليس أكبر.'), 'eta-inverse'),
            no(same(R`$P_s=200$ W`), L('$200$ W, ce sont les pertes $(1-\\eta)P_e$.', '$200$ W are the losses $(1-\\eta)P_e$.', '$200$ W هي الضياعات $(1-\\eta)P_e$.'), 'formula-swap')
          ], answer: 0,
          explanation: L(R`$P_s=\eta P_e=0{,}9\times2000=1800$ W.`, R`$P_s=\eta P_e=0.9\times2000=1800$ W.`, R`$P_s=\eta P_e=0{,}9\times2000=1800$ W.`) },
        { id: 't4-u3', difficulty: 1, skill: L('Rendement global', 'Overall efficiency', 'المردود الإجمالي'),
          stem: L(R`Deux étages en série ont $\eta_1=0{,}9$ et $\eta_2=0{,}8$. Quel est le rendement global ?`, R`Two stages in series have $\eta_1=0.9$ and $\eta_2=0.8$. What is the overall efficiency?`, R`طابقان على التوالي لهما $\eta_1=0{,}9$ و$\eta_2=0{,}8$. ما المردود الإجمالي؟`),
          options: [
            ok(N(R`$\eta_g=0{,}72$`)),
            no(N(R`$\eta_g=1{,}7$`), L('Les rendements ne s’additionnent pas ; un rendement supérieur à $1$ est impossible.', 'Efficiencies do not add; an efficiency above $1$ is impossible.', 'المردودات لا تجمع؛ مردود أكبر من $1$ مستحيل.'), 'eta-add'),
            no(N(R`$\eta_g=0{,}85$`), L('Ce n’est pas une moyenne : chaque étage perd une part de ce qui reste.', 'It is not an average: each stage loses part of what remains.', 'ليس متوسطا: كل طابق يضيع جزءا مما تبقى.'), 'eta-add'),
            no(N(R`$\eta_g=0{,}8$`), L('Garder seulement le plus petit oublie les pertes de l’autre étage.', 'Keeping only the smaller one forgets the other stage’s losses.', 'الاحتفاظ بالأصغر فقط ينسى ضياعات الطابق الآخر.'), 'eta-add')
          ], answer: 0,
          explanation: L(R`$\eta_g=\eta_1\eta_2=0{,}9\times0{,}8=0{,}72$.`, R`$\eta_g=\eta_1\eta_2=0.9\times0.8=0.72$.`, R`$\eta_g=\eta_1\eta_2=0{,}9\times0{,}8=0{,}72$.`) }
      ],
      apply: [
        { id: 't4-a1', difficulty: 2, skill: L('Puissance d’entrée', 'Input power', 'قدرة الدخول'),
          stem: L(R`On veut $P_s=1350$ W en sortie d’un réducteur de rendement $\eta=0{,}9$. Quelle puissance doit-il recevoir ?`, R`We want $P_s=1350$ W at the output of a reducer with efficiency $\eta=0.9$. What power must it receive?`, R`نريد $P_s=1350$ W عند خروج مخفض مردوده $\eta=0{,}9$. ما القدرة التي يجب أن يستقبلها؟`),
          options: [
            ok(same(R`$P_e=1500$ W`)),
            no(same(R`$P_e=1215$ W`), L('$0{,}9\\times1350$ : on a appliqué $\\eta$ comme si on allait vers la sortie.', '$0.9\\times1350$: $\\eta$ applied as if going towards the output.', '$0{,}9\\times1350$: طبقنا $\\eta$ كأننا نتجه نحو الخروج.'), 'eta-inverse'),
            no(same(R`$P_e=1350$ W`), L('Il faut fournir plus que la sortie pour compenser les pertes.', 'More than the output must be supplied to cover the losses.', 'يجب إعطاء أكثر من الخروج لتعويض الضياعات.'), 'power-gain'),
            no(same(R`$P_e=1485$ W`), L('On a ajouté $10\\,\\%$ de $1350$ ; or $P_e=\\frac{P_s}{\\eta}$, ce qui n’est pas la même chose.', 'Added $10\\,\\%$ of $1350$; but $P_e=\\frac{P_s}{\\eta}$, which is not the same.', 'أضفنا $10\\,\\%$ من $1350$؛ لكن $P_e=\\frac{P_s}{\\eta}$ وهذا ليس نفس الشيء.'), 'eta-inverse')
          ], answer: 0,
          explanation: L(R`$P_e=\frac{P_s}{\eta}=\frac{1350}{0{,}9}=1500$ W.`, R`$P_e=\frac{P_s}{\eta}=\frac{1350}{0.9}=1500$ W.`, R`$P_e=\frac{P_s}{\eta}=\frac{1350}{0{,}9}=1500$ W.`) },
        { id: 't4-a2', difficulty: 2, skill: L('Trois étages', 'Three stages', 'ثلاثة طوابق'),
          stem: L(R`Une transmission comporte trois étages de rendements $0{,}95$ ; $0{,}9$ et $0{,}8$. Quel est son rendement global ?`, R`A transmission has three stages with efficiencies $0.95$, $0.9$ and $0.8$. What is its overall efficiency?`, R`نقل يتكون من ثلاثة طوابق مردوداتها $0{,}95$ و$0{,}9$ و$0{,}8$. ما مردوده الإجمالي؟`),
          options: [
            ok(N(R`$\eta_g=0{,}684$`)),
            no(N(R`$\eta_g=2{,}65$`), L('Somme des rendements : impossible, un rendement reste inférieur à $1$.', 'Sum of efficiencies: impossible, an efficiency stays below $1$.', 'مجموع المردودات: مستحيل، المردود يبقى أصغر من $1$.'), 'eta-add'),
            no(N(R`$\eta_g\approx0{,}883$`), L('C’est la moyenne des trois, pas le produit.', 'That is the mean of the three, not the product.', 'هذا متوسط الثلاثة وليس جداءها.'), 'eta-add'),
            no(N(R`$\eta_g=0{,}72$`), L('On a oublié le premier étage ($0{,}95$).', 'The first stage ($0.95$) was forgotten.', 'نسينا الطابق الأول ($0{,}95$).'), 'eta-add')
          ], answer: 0,
          explanation: L(R`$\eta_g=0{,}95\times0{,}9\times0{,}8=0{,}684$.`, R`$\eta_g=0.95\times0.9\times0.8=0.684$.`, R`$\eta_g=0{,}95\times0{,}9\times0{,}8=0{,}684$.`) }
      ],
      mastery: [
        { id: 't4-m1', difficulty: 3, skill: L('Moteur puis réducteur', 'Motor then reducer', 'المحرك ثم المخفض'),
          stem: L(R`Un moteur de rendement $0{,}85$ absorbe $4$ kW électriques et entraîne un réducteur de rendement $0{,}9$. Quelle puissance mécanique sort du réducteur ?`, R`A motor with efficiency $0.85$ draws $4$ kW of electrical power and drives a reducer with efficiency $0.9$. What mechanical power leaves the reducer?`, R`محرك مردوده $0{,}85$ يمتص $4$ kW كهربائية ويدير مخفضا مردوده $0{,}9$. ما القدرة الميكانيكية التي تخرج من المخفض؟`),
          options: [
            ok(same(R`$P_s=3060$ W`)),
            no(same(R`$P_s=3400$ W`), L('C’est la sortie du moteur seulement ; il reste le réducteur.', 'That is the motor’s output only; the reducer is still to come.', 'هذا خروج المحرك فقط؛ يبقى المخفض.'), 'eta-add'),
            no(same(R`$P_s=3000$ W`), L('On a retiré $15\\,\\%+10\\,\\%=25\\,\\%$ : les pertes ne s’additionnent pas ainsi.', 'Removed $15\\,\\%+10\\,\\%=25\\,\\%$: losses do not add up like that.', 'طرحنا $15\\,\\%+10\\,\\%=25\\,\\%$: الضياعات لا تجمع هكذا.'), 'eta-add'),
            no(N(R`$P_s\approx5229$ W`), L('On a divisé par les rendements : la sortie dépasserait l’entrée.', 'Divided by the efficiencies: the output would exceed the input.', 'قسمنا على المردودات: سيتجاوز الخروج الدخول.'), 'eta-inverse')
          ], answer: 0,
          explanation: L(R`$\eta_g=0{,}85\times0{,}9=0{,}765$ ; $P_s=0{,}765\times4000=3060$ W.`, R`$\eta_g=0.85\times0.9=0.765$; $P_s=0.765\times4000=3060$ W.`, R`$\eta_g=0{,}85\times0{,}9=0{,}765$؛ $P_s=0{,}765\times4000=3060$ W.`) },
        { id: 't4-m2', difficulty: 3, skill: L('Dimensionner le moteur', 'Sizing the motor', 'اختيار المحرك'),
          stem: L(R`Un récepteur a besoin de $P_s=2$ kW. La transmission a deux étages : $\eta_1=0{,}8$ et $\eta_2=0{,}9$. Quelle puissance minimale le moteur doit-il fournir ?`, R`A receiver needs $P_s=2$ kW. The transmission has two stages: $\eta_1=0.8$ and $\eta_2=0.9$. What minimum power must the motor supply?`, R`مستقبل يحتاج إلى $P_s=2$ kW. النقل له طابقان: $\eta_1=0{,}8$ و$\eta_2=0{,}9$. ما القدرة الدنيا التي يجب أن يعطيها المحرك؟`),
          options: [
            ok(N(R`$P_e\approx2{,}78$ kW`)),
            no(N(R`$P_e=1{,}44$ kW`), L('$0{,}72\\times2$ : on est allé dans le mauvais sens ; le moteur doit donner plus.', '$0.72\\times2$: wrong direction; the motor must give more.', '$0{,}72\\times2$: الاتجاه خاطئ؛ يجب أن يعطي المحرك أكثر.'), 'eta-inverse'),
            no(N(R`$P_e=2{,}6$ kW`), L('On a ajouté $20\\,\\%+10\\,\\%$ de pertes : les rendements se multiplient, puis on divise.', 'Added $20\\,\\%+10\\,\\%$ losses: efficiencies multiply, then you divide.', 'أضفنا $20\\,\\%+10\\,\\%$ من الضياعات: المردودات تضرب ثم نقسم.'), 'eta-add'),
            no(N(R`$P_e=2{,}5$ kW`), L('$\\frac{2}{0{,}8}$ seulement : l’étage $\\eta_2$ a été oublié.', 'Only $\\frac{2}{0.8}$: stage $\\eta_2$ was forgotten.', '$\\frac{2}{0{,}8}$ فقط: نسينا الطابق $\\eta_2$.'), 'eta-add')
          ], answer: 0,
          explanation: L(R`$\eta_g=0{,}72$ ; $P_e=\frac{P_s}{\eta_g}=\frac{2000}{0{,}72}\approx2778$ W $\approx2{,}78$ kW.`, R`$\eta_g=0.72$; $P_e=\frac{P_s}{\eta_g}=\frac{2000}{0.72}\approx2778$ W $\approx2.78$ kW.`, R`$\eta_g=0{,}72$؛ $P_e=\frac{P_s}{\eta_g}=\frac{2000}{0{,}72}\approx2778$ W $\approx2{,}78$ kW.`) }
      ]
    }
  };
})(window.SUITES);
