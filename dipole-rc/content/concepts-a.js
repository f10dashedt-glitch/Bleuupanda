/* Le dipôle RC · concepts r1–r4: the capacitor and its charge, discharge and current, capacitance, i = C du/dt.
   Pre-authored; numeric answers rechecked by dipole-rc/tools/math.js. */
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

  /* ───────── r1 · Le condensateur et sa charge ───────── */
  S.concepts.r1 = {
    sci: L(
R`<p><strong>Définition.</strong> Un condensateur est formé de deux conducteurs métalliques, les <strong>armatures</strong>, placés face à face et séparés par un isolant, le <strong>diélectrique</strong> (air, papier, céramique…). Symbole : deux traits parallèles.</p>
<p><strong>Expérience de charge.</strong> On relie le condensateur à un générateur de tension continue $E$. Dès la fermeture de l’interrupteur, un courant passe pendant une durée très courte, puis s’annule ; le voltmètre indique alors $u_{AB}=E$. Le condensateur est <strong>chargé</strong> ; le courant qui a circulé est le <strong>courant de charge</strong>.</p>
<p><strong>Interprétation.</strong> Le générateur met en mouvement les électrons : ils quittent l’armature $A$ (reliée à la borne $+$) et arrivent sur l’armature $B$ <em>en passant par le circuit extérieur</em>. Le diélectrique étant isolant, aucun électron ne le traverse : ils s’accumulent sur $B$. L’armature $A$ perd exactement le nombre d’électrons que $B$ gagne :</p>
<p>$$q_A=-q_B .$$</p>
<p>On appelle <strong>charge du condensateur</strong> la quantité $q=q_A=-q_B$ (en coulombs, C), portée par l’armature reliée au $+$. La charge totale $q_A+q_B$ reste nulle.</p>
<p><strong>Mémoire.</strong> Une fois chargé et débranché, le condensateur garde sa charge $q$ et la tension $u_{AB}=E$ entre ses bornes (condensateur idéal, sans fuite).</p>`,
R`<p><strong>Definition.</strong> A capacitor is made of two metal conductors, the <strong>armatures</strong> (plates), facing each other and separated by an insulator, the <strong>dielectric</strong> (air, paper, ceramic…). Symbol: two parallel lines.</p>
<p><strong>Charging experiment.</strong> The capacitor is connected to a DC voltage source $E$. As soon as the switch closes, a current flows for a very short time, then stops; the voltmeter then reads $u_{AB}=E$. The capacitor is <strong>charged</strong>; the current that flowed is the <strong>charging current</strong>.</p>
<p><strong>Interpretation.</strong> The generator sets the electrons moving: they leave plate $A$ (connected to the $+$ terminal) and arrive on plate $B$ <em>through the external circuit</em>. The dielectric is an insulator, so no electron crosses it: they pile up on $B$. Plate $A$ loses exactly as many electrons as $B$ gains:</p>
<p>$$q_A=-q_B .$$</p>
<p>The <strong>charge of the capacitor</strong> is $q=q_A=-q_B$ (in coulombs, C), carried by the plate connected to $+$. The total charge $q_A+q_B$ stays zero.</p>
<p><strong>Memory.</strong> Once charged and disconnected, the capacitor keeps its charge $q$ and the voltage $u_{AB}=E$ across it (ideal capacitor, no leakage).</p>`,
R`<p><strong>تعريف.</strong> المكثف مكون من موصلين فلزيين، هما <strong>اللبوسان</strong>، متقابلين ويفصل بينهما عازل يسمى <strong>العازل الكهربائي</strong> (هواء، ورق، خزف…). رمزه: خطان متوازيان.</p>
<p><strong>تجربة الشحن.</strong> نربط المكثف بمولد للتوتر المستمر $E$. عند غلق قاطع التيار يمر تيار خلال مدة قصيرة جدا ثم ينعدم؛ ويشير الفولطمتر عندئذ إلى $u_{AB}=E$. نقول إن المكثف <strong>مشحون</strong>، والتيار الذي مر هو <strong>تيار الشحن</strong>.</p>
<p><strong>تفسير.</strong> يحرك المولد الإلكترونات: تغادر اللبوس $A$ (المرتبط بالقطب $+$) وتصل إلى اللبوس $B$ <em>مرورا بالدارة الخارجية</em>. وبما أن العازل لا يوصل، فلا يعبره أي إلكترون: تتراكم الإلكترونات على $B$. يفقد اللبوس $A$ نفس عدد الإلكترونات التي يكتسبها $B$:</p>
<p>$$q_A=-q_B .$$</p>
<p>نسمي <strong>شحنة المكثف</strong> المقدار $q=q_A=-q_B$ (بالكولوم C)، وهي شحنة اللبوس المرتبط بالقطب $+$. أما الشحنة الكلية $q_A+q_B$ فتبقى منعدمة.</p>
<p><strong>الاحتفاظ بالشحنة.</strong> بعد شحنه وفصله، يحتفظ المكثف بشحنته $q$ وبالتوتر $u_{AB}=E$ بين مربطيه (مكثف مثالي بدون تسرب).</p>`),
    child: L(
R`<p>Imagine deux plateaux face à face, séparés par une vitre. Le générateur est une pompe : il prend des électrons sur le plateau $A$ et les pousse, par les fils, jusqu’au plateau $B$. La vitre les empêche de revenir directement.</p>
<p>Plus il y a d’électrons empilés sur $B$, plus ils repoussent les suivants. Quand la « pression » du condensateur égale celle de la pompe ($u_{AB}=E$), plus rien ne bouge : le courant s’arrête.</p>
<p>Le condensateur n’a rien créé : $A$ a perdu ce que $B$ a gagné. C’est pour cela que $q_A=-q_B$. Et si on débranche, les électrons restent coincés : le condensateur garde sa charge, comme un réservoir fermé.</p>`,
R`<p>Picture two trays facing each other, separated by a pane of glass. The generator is a pump: it takes electrons from tray $A$ and pushes them, along the wires, to tray $B$. The glass stops them from going straight back.</p>
<p>The more electrons are stacked on $B$, the more they push back the next ones. When the capacitor’s “pressure” equals the pump’s ($u_{AB}=E$), nothing moves any more: the current stops.</p>
<p>The capacitor created nothing: $A$ lost what $B$ gained. That is why $q_A=-q_B$. And if you disconnect it, the electrons stay stuck: the capacitor keeps its charge, like a closed tank.</p>`,
R`<p>تخيل صفيحتين متقابلتين يفصل بينهما زجاج. المولد مضخة: يأخذ إلكترونات من الصفيحة $A$ ويدفعها عبر الأسلاك إلى الصفيحة $B$. والزجاج يمنعها من الرجوع مباشرة.</p>
<p>كلما تراكمت إلكترونات أكثر على $B$ دفعت الإلكترونات القادمة بقوة أكبر. وعندما يتساوى «ضغط» المكثف مع ضغط المضخة ($u_{AB}=E$) يتوقف كل شيء: ينعدم التيار.</p>
<p>المكثف لم يخلق شيئا: ما فقده $A$ اكتسبه $B$. لهذا $q_A=-q_B$. وإذا فصلناه تبقى الإلكترونات محبوسة: يحتفظ المكثف بشحنته كخزان مغلق.</p>`),
    stages: {
      understand: [
        { id: 'r1-u1', difficulty: 1, skill: L('Définition du condensateur', 'Definition of a capacitor', 'تعريف المكثف'),
          stem: L('Un condensateur est constitué de :', 'A capacitor is made of:', 'يتكون المكثف من:'),
          options: [
            ok(L('deux armatures conductrices séparées par un isolant', 'two conducting plates separated by an insulator', 'لبوسين موصلين يفصل بينهما عازل')),
            no(L('deux armatures conductrices en contact', 'two conducting plates in contact', 'لبوسين موصلين متلامسين'), L('Des armatures en contact formeraient un simple fil : aucune charge ne pourrait s’accumuler.', 'Plates in contact would just be a wire: no charge could build up.', 'لبوسان متلامسان يكونان مجرد سلك: لا يمكن أن تتراكم أي شحنة.'), 'armature-charge'),
            no(L('deux isolants séparés par un conducteur', 'two insulators separated by a conductor', 'عازلين يفصل بينهما موصل'), L('C’est l’inverse : les armatures sont conductrices et c’est l’isolant (le diélectrique) qui les sépare.', 'It is the other way round: the plates conduct and the insulator (the dielectric) separates them.', 'العكس هو الصحيح: اللبوسان موصلان والعازل هو الذي يفصل بينهما.'), 'armature-charge'),
            no(L('une armature et un conducteur ohmique', 'one plate and a resistor', 'لبوس واحد وموصل أومي'), L('Un conducteur ohmique est un autre dipôle ; un condensateur a toujours deux armatures face à face.', 'A resistor is a different component; a capacitor always has two facing plates.', 'الموصل الأومي ثنائي قطب آخر؛ للمكثف دائما لبوسان متقابلان.'), 'armature-charge')
          ], answer: 0,
          explanation: L('Un condensateur : deux armatures métalliques face à face, séparées par un diélectrique isolant.', 'A capacitor: two facing metal plates separated by an insulating dielectric.', 'المكثف: لبوسان فلزيان متقابلان يفصل بينهما عازل.') },
        { id: 'r1-u2', difficulty: 1, skill: L('Charges des deux armatures', 'Charges on the two plates', 'شحنتا اللبوسين'),
          stem: L(R`À la fin de la charge, l’armature $A$ porte $q_A=+5\,\mu\text{C}$. Que porte l’armature $B$ ?`, R`At the end of charging, plate $A$ carries $q_A=+5\,\mu\text{C}$. What does plate $B$ carry?`, R`في نهاية الشحن يحمل اللبوس $A$ الشحنة $q_A=+5\,\mu\text{C}$. ما شحنة اللبوس $B$؟`),
          options: [
            ok(same(R`$q_B=-5\,\mu\text{C}$`)),
            no(same(R`$q_B=+5\,\mu\text{C}$`), L(R`Les deux armatures ne portent pas la même charge : $B$ a gagné les électrons que $A$ a perdus, donc sa charge est opposée.`, R`The two plates do not carry the same charge: $B$ gained the electrons $A$ lost, so its charge is opposite.`, R`اللبوسان لا يحملان نفس الشحنة: اكتسب $B$ الإلكترونات التي فقدها $A$، فشحنته مقابلة.`), 'armature-charge'),
            no(same(R`$q_B=0$`), L(R`$B$ n’est pas resté neutre : c’est sur lui que les électrons se sont accumulés.`, R`$B$ did not stay neutral: the electrons piled up on it.`, R`لم يبق $B$ محايدا: عليه تراكمت الإلكترونات.`), 'armature-charge'),
            no(same(R`$q_B=-10\,\mu\text{C}$`), L(R`Il n’y a pas de doublement : chaque électron perdu par $A$ est gagné par $B$, d’où $|q_B|=|q_A|$.`, R`Nothing doubles: every electron lost by $A$ is gained by $B$, so $|q_B|=|q_A|$.`, R`لا يوجد تضعيف: كل إلكترون يفقده $A$ يكتسبه $B$، إذن $|q_B|=|q_A|$.`), 'armature-charge')
          ], answer: 0,
          explanation: L(R`$A$ perd autant d’électrons que $B$ en gagne, donc $q_B=-q_A=-5\,\mu\text{C}$.`, R`$A$ loses as many electrons as $B$ gains, so $q_B=-q_A=-5\,\mu\text{C}$.`, R`يفقد $A$ من الإلكترونات قدر ما يكتسبه $B$، إذن $q_B=-q_A=-5\,\mu\text{C}$.`) },
        { id: 'r1-u3', difficulty: 2, skill: L('Le trajet des électrons', 'The path of the electrons', 'مسار الإلكترونات'),
          stem: L(R`Pendant la charge ($A$ relié à la borne $+$), que font les électrons ?`, R`During charging ($A$ connected to the $+$ terminal), what do the electrons do?`, R`أثناء الشحن ($A$ مرتبط بالقطب $+$)، ماذا تفعل الإلكترونات؟`),
          options: [
            ok(L(R`Ils vont de $A$ vers $B$ en passant par le circuit extérieur`, R`They go from $A$ to $B$ through the external circuit`, R`تنتقل من $A$ إلى $B$ مرورا بالدارة الخارجية`)),
            no(L(R`Ils traversent le diélectrique de $A$ vers $B$`, R`They cross the dielectric from $A$ to $B$`, R`تعبر العازل من $A$ إلى $B$`), L('Le diélectrique est isolant : aucun électron ne le traverse. C’est justement pour cela qu’ils s’accumulent sur $B$.', 'The dielectric is an insulator: no electron crosses it. That is exactly why they pile up on $B$.', 'العازل لا يوصل: لا يعبره أي إلكترون. ولهذا بالضبط تتراكم على $B$.'), 'armature-charge'),
            no(L(R`Ils vont de $B$ vers $A$ par le circuit extérieur`, R`They go from $B$ to $A$ through the external circuit`, R`تنتقل من $B$ إلى $A$ عبر الدارة الخارجية`), L(R`Les électrons sont attirés par la borne $+$ : ils quittent $A$ (relié au $+$), qui devient positif. Leur sens est opposé au sens conventionnel du courant.`, R`Electrons are attracted by the $+$ terminal: they leave $A$ (connected to $+$), which becomes positive. They move against the conventional current.`, R`تنجذب الإلكترونات نحو القطب $+$: تغادر $A$ (المرتبط بـ $+$) فيصبح موجبا. ومنحى حركتها معاكس للمنحى الاصطلاحي للتيار.`), 'current-sign'),
            no(L('Ils sont créés dans le condensateur', 'They are created inside the capacitor', 'تتولد داخل المكثف'), L('Aucune charge n’est créée : les électrons sont seulement déplacés d’une armature à l’autre, d’où $q_A=-q_B$.', 'No charge is created: electrons are only moved from one plate to the other, hence $q_A=-q_B$.', 'لا تتولد أي شحنة: الإلكترونات تنتقل فقط من لبوس إلى آخر، ومنه $q_A=-q_B$.'), 'armature-charge')
          ], answer: 0,
          explanation: L(R`Attirés par la borne $+$, les électrons quittent $A$ et rejoignent $B$ par les fils et le générateur ; le diélectrique isolant les bloque sur $B$.`, R`Attracted by the $+$ terminal, electrons leave $A$ and reach $B$ through the wires and the generator; the insulating dielectric stops them on $B$.`, R`تنجذب الإلكترونات نحو القطب $+$ فتغادر $A$ وتصل إلى $B$ عبر الأسلاك والمولد؛ والعازل يوقفها على $B$.`) }
      ],
      apply: [
        { id: 'r1-a1', difficulty: 2, skill: L('Le condensateur garde sa charge', 'The capacitor keeps its charge', 'المكثف يحتفظ بشحنته'),
          stem: L(R`Un condensateur idéal est chargé sous $E=6\,\text{V}$, puis débranché. Une heure plus tard, on branche un voltmètre à ses bornes. Qu’indique-t-il ?`, R`An ideal capacitor is charged at $E=6\,\text{V}$, then disconnected. An hour later a voltmeter is connected across it. What does it read?`, R`نشحن مكثفا مثاليا تحت $E=6\,\text{V}$ ثم نفصله. بعد ساعة نركب فولطمترا بين مربطيه. ماذا يشير؟`),
          options: [
            ok(same(R`$6\,\text{V}$`)),
            no(same(R`$0\,\text{V}$`), L('Débrancher n’offre aucun chemin aux électrons pour revenir : la charge reste, donc la tension aussi.', 'Disconnecting gives the electrons no path back: the charge stays, so does the voltage.', 'الفصل لا يترك للإلكترونات أي طريق للرجوع: تبقى الشحنة فيبقى التوتر.'), 'physical-meaning'),
            no(same(R`$3\,\text{V}$`), L('Rien ne divise la tension par deux : sans circuit, la charge et la tension ne changent pas.', 'Nothing halves the voltage: with no circuit, the charge and the voltage do not change.', 'لا شيء يقسم التوتر على اثنين: بدون دارة لا تتغير الشحنة ولا التوتر.'), 'physical-meaning'),
            no(same(R`$-6\,\text{V}$`), L(R`Le signe de $u_{AB}$ ne s’inverse pas : $A$ porte toujours la charge positive.`, R`The sign of $u_{AB}$ does not flip: $A$ still carries the positive charge.`, R`إشارة $u_{AB}$ لا تنعكس: ما زال $A$ يحمل الشحنة الموجبة.`), 'current-sign')
          ], answer: 0,
          explanation: L(R`Sans circuit fermé, les électrons accumulés sur $B$ ne peuvent pas revenir : $q$ est conservée et $u_{AB}=E=6\,\text{V}$.`, R`With no closed circuit, the electrons on $B$ cannot return: $q$ is kept and $u_{AB}=E=6\,\text{V}$.`, R`بدون دارة مغلقة لا تستطيع الإلكترونات المتراكمة على $B$ الرجوع: تنحفظ $q$ و$u_{AB}=E=6\,\text{V}$.`) },
        { id: 'r1-a2', difficulty: 2, skill: L('Charge du condensateur et charge totale', 'Capacitor charge and total charge', 'شحنة المكثف والشحنة الكلية'),
          stem: L(R`Un condensateur chargé a $q_A=2\,\mu\text{C}$. Que valent sa charge $q$ et la somme $q_A+q_B$ ?`, R`A charged capacitor has $q_A=2\,\mu\text{C}$. What are its charge $q$ and the sum $q_A+q_B$?`, R`مكثف مشحون له $q_A=2\,\mu\text{C}$. ما قيمة شحنته $q$ والمجموع $q_A+q_B$؟`),
          options: [
            ok(same(R`$q=2\,\mu\text{C}$ ; $q_A+q_B=0$`)),
            no(same(R`$q=4\,\mu\text{C}$ ; $q_A+q_B=0$`), L(R`La charge du condensateur est celle d’<em>une</em> armature, $q=q_A$, pas la somme des valeurs absolues.`, R`The capacitor’s charge is that of <em>one</em> plate, $q=q_A$, not the sum of the absolute values.`, R`شحنة المكثف هي شحنة لبوس <em>واحد</em> $q=q_A$، وليست مجموع القيم المطلقة.`), 'armature-charge'),
            no(same(R`$q=2\,\mu\text{C}$ ; $q_A+q_B=4\,\mu\text{C}$`), L(R`$q_B=-q_A$, donc la somme est nulle : le condensateur dans son ensemble reste neutre.`, R`$q_B=-q_A$, so the sum is zero: the capacitor as a whole stays neutral.`, R`$q_B=-q_A$ إذن المجموع منعدم: المكثف في مجمله يبقى محايدا.`), 'armature-charge'),
            no(same(R`$q=0$ ; $q_A+q_B=0$`), L(R`La somme est bien nulle, mais la charge du condensateur est définie par $q=q_A$, ici non nulle.`, R`The sum is indeed zero, but the capacitor’s charge is defined as $q=q_A$, which is not zero here.`, R`المجموع منعدم فعلا، لكن شحنة المكثف معرفة بـ $q=q_A$، وهي هنا غير منعدمة.`), 'armature-charge')
          ], answer: 0,
          explanation: L(R`Par définition $q=q_A=2\,\mu\text{C}$, et $q_B=-q_A$ donne $q_A+q_B=0$.`, R`By definition $q=q_A=2\,\mu\text{C}$, and $q_B=-q_A$ gives $q_A+q_B=0$.`, R`حسب التعريف $q=q_A=2\,\mu\text{C}$، و$q_B=-q_A$ يعطي $q_A+q_B=0$.`) }
      ],
      mastery: [
        { id: 'r1-m1', difficulty: 3, skill: L('Pourquoi le courant s’arrête', 'Why the current stops', 'لماذا يتوقف التيار'),
          stem: L('Pendant la charge, l’ampèremètre ne dévie qu’un très court instant. Pourquoi le courant s’annule-t-il ?', 'During charging, the ammeter only moves for a very short time. Why does the current stop?', 'أثناء الشحن لا ينحرف الأمبيرمتر إلا لحظة قصيرة جدا. لماذا ينعدم التيار؟'),
          options: [
            ok(L(R`Parce que la tension du condensateur atteint $E$ : plus rien ne pousse les électrons`, R`Because the capacitor’s voltage reaches $E$: nothing pushes the electrons any more`, R`لأن توتر المكثف يبلغ $E$: لم يعد شيء يدفع الإلكترونات`)),
            no(L('Parce que le diélectrique finit par laisser passer les électrons', 'Because the dielectric eventually lets the electrons through', 'لأن العازل يسمح في النهاية بمرور الإلكترونات'), L('Si le diélectrique conduisait, le courant continuerait au lieu de s’arrêter.', 'If the dielectric conducted, the current would keep flowing instead of stopping.', 'لو كان العازل موصلا لاستمر التيار بدل أن يتوقف.'), 'armature-charge'),
            no(L('Parce que le générateur n’a plus d’électrons', 'Because the generator has run out of electrons', 'لأن المولد نفدت إلكتروناته'), L('Un générateur ne stocke pas d’électrons : il les fait circuler. Il continue d’imposer $E$ après la charge.', 'A generator does not store electrons: it moves them around. It still imposes $E$ after the charge.', 'المولد لا يخزن الإلكترونات بل يحركها. ويستمر في فرض $E$ بعد الشحن.'), 'physical-meaning'),
            no(L('Il ne s’annule pas : il devient seulement trop faible pour l’ampèremètre', 'It does not stop: it just becomes too small for the ammeter', 'لا ينعدم: يصبح فقط ضعيفا جدا بالنسبة للأمبيرمتر'), L(R`Une fois $u_{AB}=E$, la charge n’évolue plus, donc $i=\frac{dq}{dt}=0$ : le courant est réellement nul.`, R`Once $u_{AB}=E$ the charge no longer changes, so $i=\frac{dq}{dt}=0$: the current really is zero.`, R`عندما $u_{AB}=E$ لا تتغير الشحنة، إذن $i=\frac{dq}{dt}=0$: التيار منعدم فعلا.`), 'regime')
          ], answer: 0,
          explanation: L(R`À mesure que $B$ se charge, $u_{AB}$ augmente. Quand $u_{AB}=E$, la tension du condensateur compense celle du générateur : les électrons ne sont plus mis en mouvement et le courant s’annule.`, R`As $B$ charges up, $u_{AB}$ grows. When $u_{AB}=E$, the capacitor’s voltage balances the generator’s: the electrons are no longer driven and the current stops.`, R`كلما شحن $B$ ازداد $u_{AB}$. وعندما $u_{AB}=E$ يعادل توتر المكثف توتر المولد: لا تعود الإلكترونات تتحرك فينعدم التيار.`) },
        { id: 'r1-m2', difficulty: 3, skill: L('Nombre d’électrons transférés', 'Number of electrons transferred', 'عدد الإلكترونات المنتقلة'),
          stem: L(R`Un condensateur porte la charge $q=12\,\mu\text{C}$. Combien d’électrons ont été transférés de $A$ vers $B$ ? (On donne $e=1{,}6\times10^{-19}\,\text{C}$.)`, R`A capacitor carries the charge $q=12\,\mu\text{C}$. How many electrons were transferred from $A$ to $B$? (Given $e=1.6\times10^{-19}\,\text{C}$.)`, R`يحمل مكثف الشحنة $q=12\,\mu\text{C}$. كم عدد الإلكترونات التي انتقلت من $A$ إلى $B$؟ (نعطي $e=1{,}6\times10^{-19}\,\text{C}$.)`),
          options: [
            ok(N(R`$7{,}5\times10^{13}$`)),
            no(N(R`$1{,}5\times10^{14}$`), L(R`On a compté deux fois : les électrons qui quittent $A$ sont les mêmes que ceux qui arrivent sur $B$. $N=\frac{q}{e}$, sans facteur $2$.`, R`This counts twice: the electrons leaving $A$ are the same ones that arrive on $B$. $N=\frac{q}{e}$, with no factor $2$.`, R`هنا حسبنا مرتين: الإلكترونات التي تغادر $A$ هي نفسها التي تصل إلى $B$. $N=\frac{q}{e}$ بدون العامل $2$.`), 'armature-charge'),
            no(N(R`$7{,}5\times10^{19}$`), L(R`Le microcoulomb n’a pas été converti : $12\,\mu\text{C}=12\times10^{-6}\,\text{C}$.`, R`The microcoulomb was not converted: $12\,\mu\text{C}=12\times10^{-6}\,\text{C}$.`, R`لم يحول الميكروكولوم: $12\,\mu\text{C}=12\times10^{-6}\,\text{C}$.`), 'units'),
            no(N(R`$1{,}9\times10^{-24}$`), L(R`On a multiplié $q$ par $e$ au lieu de diviser : un nombre d’électrons ne peut pas être plus petit que $1$.`, R`$q$ was multiplied by $e$ instead of divided: a number of electrons cannot be less than $1$.`, R`ضربنا $q$ في $e$ بدل القسمة: لا يمكن أن يكون عدد الإلكترونات أصغر من $1$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`Chaque électron porte $e$ en valeur absolue : $N=\frac{q}{e}=\frac{12\times10^{-6}}{1{,}6\times10^{-19}}=7{,}5\times10^{13}$.`, R`Each electron carries $e$ in absolute value: $N=\frac{q}{e}=\frac{12\times10^{-6}}{1.6\times10^{-19}}=7.5\times10^{13}$.`, R`كل إلكترون يحمل $e$ بالقيمة المطلقة: $N=\frac{q}{e}=\frac{12\times10^{-6}}{1{,}6\times10^{-19}}=7{,}5\times10^{13}$.`) }
      ]
    }
  };

  /* ───────── r2 · Décharge et intensité ───────── */
  S.concepts.r2 = {
    sci: L(
R`<p><strong>Expérience de décharge.</strong> Un condensateur chargé sous $E$ est relié à un circuit sans générateur (interrupteur en position 2). Le voltmètre indique une annulation rapide de $u_{AB}$ : le condensateur se <strong>décharge</strong>.</p>
<p><strong>Interprétation.</strong> Le circuit relie les deux armatures. Les électrons accumulés sur $B$ reviennent vers $A$ par le circuit : un <strong>courant de décharge</strong> apparaît, de sens <strong>inverse</strong> du courant de charge.</p>
<p><strong>Relation charge–intensité.</strong> L’intensité est le débit de charges : la charge qui traverse une section du circuit par unité de temps. Si $i$ est orienté vers l’armature qui porte $q$,</p>
<p>$$i(t)=\frac{dq}{dt} .$$</p>
<p>La charge $q(t)$ est une fonction du temps dont $i(t)$ est la dérivée. Cette relation vaut pendant la charge comme pendant la décharge :</p>
<ul><li>charge : $q$ augmente, donc $\frac{dq}{dt}>0$ et $i>0$ ;</li><li>décharge : $q$ diminue, donc $\frac{dq}{dt}<0$ et $i<0$ (le courant circule dans l’autre sens).</li></ul>
<p>Unités : $q$ en coulombs (C), $t$ en secondes (s), $i$ en ampères (A) : $1\,\text{A}=1\,\text{C}\cdot\text{s}^{-1}$.</p>`,
R`<p><strong>Discharging experiment.</strong> A capacitor charged at $E$ is connected to a circuit with no generator (switch in position 2). The voltmeter shows $u_{AB}$ quickly dropping to zero: the capacitor <strong>discharges</strong>.</p>
<p><strong>Interpretation.</strong> The circuit links the two plates. The electrons piled up on $B$ return to $A$ through the circuit: a <strong>discharging current</strong> appears, in the <strong>opposite</strong> direction to the charging current.</p>
<p><strong>Charge–current relation.</strong> Current is the flow rate of charge: the charge crossing a section of the circuit per unit time. If $i$ is oriented towards the plate carrying $q$,</p>
<p>$$i(t)=\frac{dq}{dt} .$$</p>
<p>The charge $q(t)$ is a function of time whose derivative is $i(t)$. This holds while charging and while discharging:</p>
<ul><li>charging: $q$ increases, so $\frac{dq}{dt}>0$ and $i>0$;</li><li>discharging: $q$ decreases, so $\frac{dq}{dt}<0$ and $i<0$ (the current flows the other way).</li></ul>
<p>Units: $q$ in coulombs (C), $t$ in seconds (s), $i$ in amperes (A): $1\,\text{A}=1\,\text{C}\cdot\text{s}^{-1}$.</p>`,
R`<p><strong>تجربة التفريغ.</strong> نربط مكثفا مشحونا تحت $E$ بدارة لا تحتوي على مولد (قاطع التيار في الموضع 2). يشير الفولطمتر إلى انعدام سريع لـ $u_{AB}$: المكثف <strong>يتفرغ</strong>.</p>
<p><strong>تفسير.</strong> الدارة تربط اللبوسين. ترجع الإلكترونات المتراكمة على $B$ نحو $A$ عبر الدارة: يظهر <strong>تيار التفريغ</strong> في منحى <strong>معاكس</strong> لمنحى تيار الشحن.</p>
<p><strong>العلاقة بين الشحنة والشدة.</strong> شدة التيار هي صبيب الشحنات: الشحنة التي تعبر مقطعا من الدارة في وحدة الزمن. إذا وجهنا $i$ نحو اللبوس الذي يحمل $q$:</p>
<p>$$i(t)=\frac{dq}{dt} .$$</p>
<p>الشحنة $q(t)$ دالة زمنية مشتقتها $i(t)$. وتصلح هذه العلاقة أثناء الشحن وأثناء التفريغ:</p>
<ul><li>الشحن: $q$ تتزايد، إذن $\frac{dq}{dt}>0$ و$i>0$؛</li><li>التفريغ: $q$ تتناقص، إذن $\frac{dq}{dt}<0$ و$i<0$ (يمر التيار في المنحى الآخر).</li></ul>
<p>الوحدات: $q$ بالكولوم (C)، $t$ بالثانية (s)، $i$ بالأمبير (A): $1\,\text{A}=1\,\text{C}\cdot\text{s}^{-1}$.</p>`),
    child: L(
R`<p>Reprends le réservoir d’électrons de tout à l’heure. Si tu relies ses deux plateaux par un fil, sans pompe, les électrons entassés sur $B$ se précipitent vers $A$ : c’est la décharge. Ils voyagent dans l’autre sens que pendant le remplissage, donc le courant change de sens.</p>
<p>L’intensité, c’est le <em>débit</em> : combien de charge passe par seconde, comme des litres par seconde dans un tuyau. Si le réservoir se remplit, le débit compte positif ; s’il se vide, il compte négatif. C’est exactement ce que dit $i=\frac{dq}{dt}$ : le signe de $i$ te dit si $q$ monte ou descend.</p>`,
R`<p>Go back to the electron tank. If you join its two trays with a wire, and no pump, the electrons crowded on $B$ rush back to $A$: that is the discharge. They travel the opposite way to the filling, so the current changes direction.</p>
<p>Current is a <em>flow rate</em>: how much charge passes per second, like litres per second in a pipe. If the tank fills up, the flow counts as positive; if it empties, it counts as negative. That is exactly what $i=\frac{dq}{dt}$ says: the sign of $i$ tells you whether $q$ is going up or down.</p>`,
R`<p>ارجع إلى خزان الإلكترونات. إذا ربطت صفيحتيه بسلك دون مضخة، تندفع الإلكترونات المتكدسة على $B$ نحو $A$: هذا هو التفريغ. وهي تسير في الاتجاه المعاكس لاتجاه الملء، فيتغير منحى التيار.</p>
<p>شدة التيار هي <em>الصبيب</em>: كمية الشحنة التي تمر في الثانية، كاللترات في الثانية داخل أنبوب. إذا امتلأ الخزان يحسب الصبيب موجبا، وإذا فرغ يحسب سالبا. هذا بالضبط ما تقوله $i=\frac{dq}{dt}$: إشارة $i$ تخبرك هل $q$ تزداد أم تنقص.</p>`),
    stages: {
      understand: [
        { id: 'r2-u1', difficulty: 1, skill: L('Relation charge–intensité', 'Charge–current relation', 'العلاقة بين الشحنة والشدة'),
          stem: L(R`Quelle relation lie l’intensité $i(t)$ et la charge $q(t)$ du condensateur ?`, R`Which relation links the current $i(t)$ and the capacitor’s charge $q(t)$?`, R`ما العلاقة بين شدة التيار $i(t)$ وشحنة المكثف $q(t)$؟`),
          options: [
            ok(same(R`$i(t)=\dfrac{dq}{dt}$`)),
            no(same(R`$i(t)=\dfrac{q}{t}$`), L(R`$\frac qt$ est un débit moyen depuis $t=0$ ; l’intensité à l’instant $t$ est la dérivée de $q$.`, R`$\frac qt$ is an average flow since $t=0$; the current at time $t$ is the derivative of $q$.`, R`$\frac qt$ صبيب متوسط منذ $t=0$؛ أما الشدة في اللحظة $t$ فهي مشتقة $q$.`), 'derivative-relation'),
            no(same(R`$i(t)=q\cdot t$`), L('Ce produit n’a pas la dimension d’une intensité (il s’exprime en C·s, pas en C/s).', 'This product does not have the dimension of a current (it is in C·s, not C/s).', 'هذا الجداء ليس له بعد شدة تيار (وحدته C·s وليس C/s).'), 'derivative-relation'),
            no(same(R`$i(t)=\dfrac{dt}{dq}$`), L(R`C’est l’inverse : l’intensité est la charge par unité de temps, $\frac{dq}{dt}$.`, R`That is upside down: current is charge per unit time, $\frac{dq}{dt}$.`, R`هذا مقلوب: الشدة هي الشحنة في وحدة الزمن $\frac{dq}{dt}$.`), 'derivative-relation')
          ], answer: 0,
          explanation: L(R`L’intensité est le débit de charges : $i(t)=\frac{dq}{dt}$, la dérivée de $q$ par rapport au temps.`, R`Current is the flow rate of charge: $i(t)=\frac{dq}{dt}$, the derivative of $q$ with respect to time.`, R`الشدة هي صبيب الشحنات: $i(t)=\frac{dq}{dt}$، مشتقة $q$ بالنسبة للزمن.`) },
        { id: 'r2-u2', difficulty: 1, skill: L('Sens du courant de décharge', 'Direction of the discharging current', 'منحى تيار التفريغ'),
          stem: L('Par rapport au courant de charge, le courant de décharge circule :', 'Compared with the charging current, the discharging current flows:', 'مقارنة بتيار الشحن، يمر تيار التفريغ:'),
          options: [
            ok(L('dans le sens inverse', 'in the opposite direction', 'في المنحى المعاكس')),
            no(L('dans le même sens', 'in the same direction', 'في نفس المنحى'), L(R`Pendant la décharge, les électrons reviennent de $B$ vers $A$ : leur mouvement est inversé, donc le courant aussi.`, R`During the discharge the electrons go back from $B$ to $A$: their motion is reversed, so is the current.`, R`أثناء التفريغ ترجع الإلكترونات من $B$ إلى $A$: حركتها معكوسة، فالتيار كذلك.`), 'current-sign'),
            no(L('il n’y a pas de courant, faute de générateur', 'there is no current, since there is no generator', 'لا يوجد تيار لغياب المولد'), L('Le condensateur chargé joue le rôle de source : il met lui-même les électrons en mouvement pendant la décharge.', 'The charged capacitor acts as the source: it drives the electrons itself during the discharge.', 'المكثف المشحون يلعب دور المنبع: هو نفسه يحرك الإلكترونات أثناء التفريغ.'), 'physical-meaning'),
            no(L('dans un sens qui dépend de la résistance du circuit', 'in a direction that depends on the circuit’s resistance', 'في منحى يتعلق بمقاومة الدارة'), L('La résistance règle la rapidité de la décharge, pas son sens : le sens vient de la polarité des armatures.', 'The resistance sets how fast the discharge goes, not its direction: the direction comes from the polarity of the plates.', 'المقاومة تحدد سرعة التفريغ وليس منحاه: المنحى يحدده قطبا اللبوسين.'), 'current-sign')
          ], answer: 0,
          explanation: L(R`Les électrons accumulés sur $B$ reviennent vers $A$ : le courant de décharge circule en sens inverse du courant de charge.`, R`The electrons stored on $B$ go back to $A$: the discharging current flows opposite to the charging current.`, R`ترجع الإلكترونات المتراكمة على $B$ نحو $A$: يمر تيار التفريغ في منحى معاكس لتيار الشحن.`) },
        { id: 'r2-u3', difficulty: 2, skill: L('Signe de $i$ pendant la décharge', 'Sign of $i$ during discharge', 'إشارة $i$ أثناء التفريغ'),
          stem: L(R`On oriente $i$ vers l’armature qui porte $q$, de sorte que $i=\frac{dq}{dt}$. Pendant la décharge :`, R`$i$ is oriented towards the plate carrying $q$, so that $i=\frac{dq}{dt}$. During the discharge:`, R`نوجه $i$ نحو اللبوس الذي يحمل $q$ بحيث $i=\frac{dq}{dt}$. أثناء التفريغ:`),
          options: [
            ok(same(R`$i<0$`)),
            no(same(R`$i>0$`), L(R`Pendant la décharge $q$ diminue, donc sa dérivée $\frac{dq}{dt}$ est négative.`, R`During the discharge $q$ decreases, so its derivative $\frac{dq}{dt}$ is negative.`, R`أثناء التفريغ تتناقص $q$، إذن مشتقتها $\frac{dq}{dt}$ سالبة.`), 'current-sign'),
            no(same(R`$i=0$`), L(R`$i$ ne s’annule qu’à la fin ; tant que $q$ diminue, $\frac{dq}{dt}\neq0$.`, R`$i$ only vanishes at the end; while $q$ is decreasing, $\frac{dq}{dt}\neq0$.`, R`لا تنعدم $i$ إلا في النهاية؛ ما دامت $q$ تتناقص فإن $\frac{dq}{dt}\neq0$.`), 'regime'),
            no(L(R`Le signe de $i$ dépend de la valeur de $R$`, R`The sign of $i$ depends on the value of $R$`, R`إشارة $i$ تتعلق بقيمة $R$`), L(R`Le signe vient seulement du sens de variation de $q$ ; $R$ ne change que la vitesse de la décharge.`, R`The sign only comes from whether $q$ increases or decreases; $R$ only changes the speed of the discharge.`, R`الإشارة تأتي فقط من منحى تغير $q$؛ والمقاومة $R$ تغير سرعة التفريغ فقط.`), 'current-sign')
          ], answer: 0,
          explanation: L(R`Avec cette orientation, $i=\frac{dq}{dt}$. Pendant la décharge, $q$ décroît, donc $\frac{dq}{dt}<0$ : $i<0$, le courant circule en sens inverse de l’orientation choisie.`, R`With this orientation, $i=\frac{dq}{dt}$. During the discharge $q$ decreases, so $\frac{dq}{dt}<0$: $i<0$, the current flows against the chosen orientation.`, R`بهذا التوجيه $i=\frac{dq}{dt}$. أثناء التفريغ تتناقص $q$ إذن $\frac{dq}{dt}<0$: أي $i<0$، والتيار يمر عكس التوجيه المختار.`) }
      ],
      apply: [
        { id: 'r2-a1', difficulty: 2, skill: L('Dériver $q(t)$', 'Differentiating $q(t)$', 'اشتقاق $q(t)$'),
          stem: L(R`Pendant une charge, $q(t)=4\times10^{-6}\,t$ ($q$ en C, $t$ en s). Quelle est l’intensité ?`, R`During a charge, $q(t)=4\times10^{-6}\,t$ ($q$ in C, $t$ in s). What is the current?`, R`أثناء شحن، $q(t)=4\times10^{-6}\,t$ ($q$ بـ C و$t$ بـ s). ما شدة التيار؟`),
          options: [
            ok(same(R`$i=4\,\mu\text{A}$`)),
            no(same(R`$i=4\times10^{-6}\,t\ \text{A}$`), L(R`C’est $q(t)$ recopiée : l’intensité est sa dérivée, et la dérivée de $at$ est la constante $a$.`, R`That is $q(t)$ copied out: the current is its derivative, and the derivative of $at$ is the constant $a$.`, R`هذه هي $q(t)$ نفسها: الشدة هي مشتقتها، ومشتقة $at$ هي الثابتة $a$.`), 'derivative-relation'),
            no(same(R`$i=4\,\text{A}$`), L(R`Le facteur $10^{-6}$ a disparu : $4\times10^{-6}\,\text{A}=4\,\mu\text{A}$.`, R`The factor $10^{-6}$ vanished: $4\times10^{-6}\,\text{A}=4\,\mu\text{A}$.`, R`اختفى العامل $10^{-6}$: $4\times10^{-6}\,\text{A}=4\,\mu\text{A}$.`), 'units'),
            no(same(R`$i=0$`), L(R`$q$ varie (elle augmente avec $t$) : sa dérivée n’est pas nulle.`, R`$q$ changes (it grows with $t$): its derivative is not zero.`, R`$q$ تتغير (تتزايد مع $t$): مشتقتها غير منعدمة.`), 'derivative-relation')
          ], answer: 0,
          explanation: L(R`$i=\frac{dq}{dt}=4\times10^{-6}\,\text{A}=4\,\mu\text{A}$ : un courant constant charge le condensateur à vitesse constante.`, R`$i=\frac{dq}{dt}=4\times10^{-6}\,\text{A}=4\,\mu\text{A}$: a constant current charges the capacitor at a steady rate.`, R`$i=\frac{dq}{dt}=4\times10^{-6}\,\text{A}=4\,\mu\text{A}$: تيار ثابت يشحن المكثف بوتيرة ثابتة.`) },
        { id: 'r2-a2', difficulty: 2, skill: L('Intensité d’une décharge linéaire', 'Current of a linear discharge', 'شدة تفريغ خطي'),
          stem: L(R`La charge d’un condensateur diminue régulièrement de $30\,\mu\text{C}$ à $0$ en $10\,\text{ms}$. Quelle est l’intensité $i=\frac{dq}{dt}$ ?`, R`A capacitor’s charge falls steadily from $30\,\mu\text{C}$ to $0$ in $10\,\text{ms}$. What is the current $i=\frac{dq}{dt}$?`, R`تتناقص شحنة مكثف بانتظام من $30\,\mu\text{C}$ إلى $0$ خلال $10\,\text{ms}$. ما شدة التيار $i=\frac{dq}{dt}$؟`),
          options: [
            ok(same(R`$i=-3\,\text{mA}$`)),
            no(same(R`$i=+3\,\text{mA}$`), L(R`$q$ diminue : $\Delta q=0-30\,\mu\text{C}<0$, donc $i<0$.`, R`$q$ decreases: $\Delta q=0-30\,\mu\text{C}<0$, so $i<0$.`, R`$q$ تتناقص: $\Delta q=0-30\,\mu\text{C}<0$ إذن $i<0$.`), 'current-sign'),
            no(same(R`$i=-3\,\mu\text{A}$`), L(R`Les millisecondes n’ont pas été converties : $\frac{30\times10^{-6}}{10\times10^{-3}}=3\times10^{-3}\,\text{A}$.`, R`The milliseconds were not converted: $\frac{30\times10^{-6}}{10\times10^{-3}}=3\times10^{-3}\,\text{A}$.`, R`لم تحول الميليثواني: $\frac{30\times10^{-6}}{10\times10^{-3}}=3\times10^{-3}\,\text{A}$.`), 'units'),
            no(same(R`$i=-300\,\text{mA}$`), L(R`Erreur de puissance de dix : $30\times10^{-6}\div(10\times10^{-3})=3\times10^{-3}$.`, R`Power-of-ten slip: $30\times10^{-6}\div(10\times10^{-3})=3\times10^{-3}$.`, R`خطأ في قوى العشرة: $30\times10^{-6}\div(10\times10^{-3})=3\times10^{-3}$.`), 'units')
          ], answer: 0,
          explanation: L(R`La variation est régulière, donc $i=\frac{\Delta q}{\Delta t}=\frac{0-30\times10^{-6}}{10\times10^{-3}}=-3\times10^{-3}\,\text{A}=-3\,\text{mA}$.`, R`The change is steady, so $i=\frac{\Delta q}{\Delta t}=\frac{0-30\times10^{-6}}{10\times10^{-3}}=-3\times10^{-3}\,\text{A}=-3\,\text{mA}$.`, R`التغير منتظم، إذن $i=\frac{\Delta q}{\Delta t}=\frac{0-30\times10^{-6}}{10\times10^{-3}}=-3\times10^{-3}\,\text{A}=-3\,\text{mA}$.`) }
      ],
      mastery: [
        { id: 'r2-m1', difficulty: 3, skill: L('Dériver une exponentielle', 'Differentiating an exponential', 'اشتقاق دالة أسية'),
          stem: L(R`Pendant une décharge, $q(t)=Q_0\,e^{-t/\tau}$. Quelle est l’expression de $i(t)=\frac{dq}{dt}$ ?`, R`During a discharge, $q(t)=Q_0\,e^{-t/\tau}$. What is $i(t)=\frac{dq}{dt}$?`, R`أثناء تفريغ، $q(t)=Q_0\,e^{-t/\tau}$. ما تعبير $i(t)=\frac{dq}{dt}$؟`),
          options: [
            ok(same(R`$i(t)=-\dfrac{Q_0}{\tau}\,e^{-t/\tau}$`)),
            no(same(R`$i(t)=\dfrac{Q_0}{\tau}\,e^{-t/\tau}$`), L(R`La dérivée de $e^{-t/\tau}$ est $-\frac1\tau e^{-t/\tau}$ : le signe moins vient de l’exposant. Il traduit la décharge ($q$ diminue).`, R`The derivative of $e^{-t/\tau}$ is $-\frac1\tau e^{-t/\tau}$: the minus sign comes from the exponent. It reflects the discharge ($q$ decreasing).`, R`مشتقة $e^{-t/\tau}$ هي $-\frac1\tau e^{-t/\tau}$: إشارة الناقص تأتي من الأس، وتعبر عن التفريغ ($q$ تتناقص).`), 'current-sign'),
            no(same(R`$i(t)=-Q_0\,\tau\,e^{-t/\tau}$`), L(R`La dérivée de $e^{at}$ est $a\,e^{at}$ avec $a=-\frac1\tau$ : on divise par $\tau$, on ne multiplie pas.`, R`The derivative of $e^{at}$ is $a\,e^{at}$ with $a=-\frac1\tau$: you divide by $\tau$, not multiply.`, R`مشتقة $e^{at}$ هي $a\,e^{at}$ مع $a=-\frac1\tau$: نقسم على $\tau$ ولا نضرب.`), 'exp-log'),
            no(same(R`$i(t)=\dfrac{Q_0\,e^{-t/\tau}}{t}$`), L(R`C’est $\frac qt$, pas $\frac{dq}{dt}$ : l’intensité est une dérivée, pas un quotient par $t$.`, R`That is $\frac qt$, not $\frac{dq}{dt}$: the current is a derivative, not a ratio by $t$.`, R`هذا $\frac qt$ وليس $\frac{dq}{dt}$: الشدة مشتقة وليست خارجا على $t$.`), 'derivative-relation')
          ], answer: 0,
          explanation: L(R`$\frac{d}{dt}\left(e^{-t/\tau}\right)=-\frac1\tau e^{-t/\tau}$, donc $i(t)=-\frac{Q_0}{\tau}e^{-t/\tau}$ : négative, elle confirme que le condensateur se décharge.`, R`$\frac{d}{dt}\left(e^{-t/\tau}\right)=-\frac1\tau e^{-t/\tau}$, so $i(t)=-\frac{Q_0}{\tau}e^{-t/\tau}$: negative, which confirms the capacitor is discharging.`, R`$\frac{d}{dt}\left(e^{-t/\tau}\right)=-\frac1\tau e^{-t/\tau}$، إذن $i(t)=-\frac{Q_0}{\tau}e^{-t/\tau}$: سالبة، مما يؤكد أن المكثف يتفرغ.`) },
        { id: 'r2-m2', difficulty: 3, skill: L('Lire $i$ sur la courbe $q(t)$', 'Reading $i$ from the $q(t)$ curve', 'قراءة $i$ على منحنى $q(t)$'),
          stem: L(R`Sur la courbe $q(t)$ d’une décharge, la tangente à l’instant $t_1$ passe par les points $(0\,;\,10\,\mu\text{C})$ et $(5\,\text{ms}\,;\,0)$. Que vaut $i(t_1)$ ?`, R`On the $q(t)$ curve of a discharge, the tangent at time $t_1$ passes through the points $(0\,;\,10\,\mu\text{C})$ and $(5\,\text{ms}\,;\,0)$. What is $i(t_1)$?`, R`على منحنى $q(t)$ لتفريغ، يمر المماس في اللحظة $t_1$ من النقطتين $(0\,;\,10\,\mu\text{C})$ و$(5\,\text{ms}\,;\,0)$. ما قيمة $i(t_1)$؟`),
          options: [
            ok(same(R`$i(t_1)=-2\,\text{mA}$`)),
            no(same(R`$i(t_1)=2\,\text{mA}$`), L(R`La tangente descend (de $10\,\mu\text{C}$ à $0$) : sa pente, donc $i$, est négative.`, R`The tangent goes down (from $10\,\mu\text{C}$ to $0$): its slope, hence $i$, is negative.`, R`المماس نازل (من $10\,\mu\text{C}$ إلى $0$): ميله، أي $i$، سالب.`), 'current-sign'),
            no(N(R`$i(t_1)=-0{,}5\,\text{mA}$`), L(R`Le quotient est inversé : la pente est $\frac{\Delta q}{\Delta t}$, pas $\frac{\Delta t}{\Delta q}$.`, R`The ratio is upside down: the slope is $\frac{\Delta q}{\Delta t}$, not $\frac{\Delta t}{\Delta q}$.`, R`الخارج مقلوب: الميل هو $\frac{\Delta q}{\Delta t}$ وليس $\frac{\Delta t}{\Delta q}$.`), 'derivative-relation'),
            no(same(R`$i(t_1)=-2\,\mu\text{A}$`), L(R`$\frac{10\times10^{-6}}{5\times10^{-3}}=2\times10^{-3}$ : ce sont des milliampères.`, R`$\frac{10\times10^{-6}}{5\times10^{-3}}=2\times10^{-3}$: these are milliamperes.`, R`$\frac{10\times10^{-6}}{5\times10^{-3}}=2\times10^{-3}$: إنها ميلي أمبير.`), 'units')
          ], answer: 0,
          explanation: L(R`$i(t_1)$ est la pente de la tangente : $\frac{0-10\times10^{-6}}{5\times10^{-3}-0}=-2\times10^{-3}\,\text{A}=-2\,\text{mA}$.`, R`$i(t_1)$ is the slope of the tangent: $\frac{0-10\times10^{-6}}{5\times10^{-3}-0}=-2\times10^{-3}\,\text{A}=-2\,\text{mA}$.`, R`$i(t_1)$ هو ميل المماس: $\frac{0-10\times10^{-6}}{5\times10^{-3}-0}=-2\times10^{-3}\,\text{A}=-2\,\text{mA}$.`) }
      ]
    }
  };

  /* ───────── r3 · La capacité ───────── */
  S.concepts.r3 = {
    sci: L(
R`<p><strong>Expérience.</strong> On charge un condensateur avec un <strong>générateur de courant</strong>, qui débite une intensité constante $I$ quelle que soit la tension. On enregistre $q_A$ en fonction de $u_{AB}$ : on obtient une droite passant par l’origine.</p>
<p><strong>Loi.</strong> La charge d’un condensateur est proportionnelle à la tension entre ses armatures :</p>
<p>$$q(t)=C\,u(t) .$$</p>
<p>Le coefficient $C>0$ est la <strong>capacité</strong> du condensateur. Elle s’exprime en <strong>farads</strong> (F) : $1\,\text{F}=1\,\text{C}\cdot\text{V}^{-1}$. Le farad est une unité énorme ; on utilise souvent $\text{mF}$, $\mu\text{F}$, $\text{nF}$, $\text{pF}$ ($10^{-3}$, $10^{-6}$, $10^{-9}$, $10^{-12}$).</p>
<p><strong>Lecture graphique.</strong> $C$ est le coefficient directeur de la droite $q=f(u)$. Sur la courbe du cours, $q=5\,\mu\text{C}$ pour $u=2{,}5\,\text{V}$ : $C=2\,\mu\text{F}$.</p>
<p><strong>De quoi dépend $C$ ?</strong> De la construction du condensateur seulement : la surface en regard des armatures (plus grande, $C$ augmente), la distance entre elles, c’est-à-dire l’épaisseur du diélectrique (plus grande, $C$ diminue), et la nature du diélectrique. $C$ ne dépend ni de $u$ ni de $q$.</p>`,
R`<p><strong>Experiment.</strong> A capacitor is charged with a <strong>current source</strong>, which delivers a constant current $I$ whatever the voltage. Recording $q_A$ against $u_{AB}$ gives a straight line through the origin.</p>
<p><strong>Law.</strong> The charge of a capacitor is proportional to the voltage across it:</p>
<p>$$q(t)=C\,u(t) .$$</p>
<p>The coefficient $C>0$ is the <strong>capacitance</strong>. It is measured in <strong>farads</strong> (F): $1\,\text{F}=1\,\text{C}\cdot\text{V}^{-1}$. The farad is a huge unit; we often use $\text{mF}$, $\mu\text{F}$, $\text{nF}$, $\text{pF}$ ($10^{-3}$, $10^{-6}$, $10^{-9}$, $10^{-12}$).</p>
<p><strong>Reading a graph.</strong> $C$ is the slope of the line $q=f(u)$. On the course’s curve, $q=5\,\mu\text{C}$ for $u=2.5\,\text{V}$: $C=2\,\mu\text{F}$.</p>
<p><strong>What does $C$ depend on?</strong> Only on how the capacitor is built: the facing area of the plates (larger, $C$ increases), the distance between them, i.e. the thickness of the dielectric (larger, $C$ decreases), and the nature of the dielectric. $C$ depends neither on $u$ nor on $q$.</p>`,
R`<p><strong>تجربة.</strong> نشحن مكثفا بواسطة <strong>مولد للتيار</strong> يعطي شدة ثابتة $I$ كيفما كان التوتر. نسجل $q_A$ بدلالة $u_{AB}$ فنحصل على مستقيم يمر من الأصل.</p>
<p><strong>قانون.</strong> شحنة المكثف تتناسب اطرادا مع التوتر بين لبوسيه:</p>
<p>$$q(t)=C\,u(t) .$$</p>
<p>المعامل $C>0$ هو <strong>سعة</strong> المكثف، ووحدتها <strong>الفاراد</strong> (F): $1\,\text{F}=1\,\text{C}\cdot\text{V}^{-1}$. الفاراد وحدة كبيرة جدا؛ لذلك نستعمل غالبا $\text{mF}$ و$\mu\text{F}$ و$\text{nF}$ و$\text{pF}$ ($10^{-3}$، $10^{-6}$، $10^{-9}$، $10^{-12}$).</p>
<p><strong>قراءة مبيانية.</strong> $C$ هو المعامل الموجه للمستقيم $q=f(u)$. على منحنى الدرس $q=5\,\mu\text{C}$ من أجل $u=2{,}5\,\text{V}$: $C=2\,\mu\text{F}$.</p>
<p><strong>بماذا تتعلق $C$؟</strong> بكيفية صنع المكثف فقط: المساحة المتقابلة للبوسين (كلما كبرت ازدادت $C$)، والمسافة بينهما أي سمك العازل (كلما كبرت نقصت $C$)، وطبيعة العازل. لا تتعلق $C$ لا بـ $u$ ولا بـ $q$.</p>`),
    child: L(
R`<p>Pense à un seau à fond large. Le niveau de l’eau, c’est la tension $u$ ; la quantité d’eau, c’est la charge $q$. Plus le seau est large, plus il faut d’eau pour monter d’un centimètre : la largeur du seau, c’est la capacité $C$.</p>
<p>Verse deux fois plus d’eau, le niveau monte deux fois plus haut : c’est $q=C\,u$. Mais la largeur du seau, elle, ne change pas quand tu le remplis : $C$ dépend du seau (ses plaques, leur écart, l’isolant entre elles), jamais de ce que tu mets dedans.</p>`,
R`<p>Think of a wide bucket. The water level is the voltage $u$; the amount of water is the charge $q$. The wider the bucket, the more water you need to raise the level by one centimetre: the width of the bucket is the capacitance $C$.</p>
<p>Pour twice as much water and the level rises twice as high: that is $q=C\,u$. But the width of the bucket does not change as you fill it: $C$ depends on the bucket (its plates, their gap, the insulator between them), never on what you put in.</p>`,
R`<p>فكر في دلو عريض القاعدة. مستوى الماء هو التوتر $u$، وكمية الماء هي الشحنة $q$. كلما كان الدلو أعرض احتجت ماء أكثر لرفع المستوى سنتيمترا واحدا: عرض الدلو هو السعة $C$.</p>
<p>صب ضعف كمية الماء يرتفع المستوى إلى الضعف: هذا هو $q=C\,u$. لكن عرض الدلو لا يتغير وأنت تملؤه: $C$ تتعلق بالدلو (صفيحتاه، المسافة بينهما، العازل بينهما)، ولا تتعلق أبدا بما تضعه فيه.</p>`),
    stages: {
      understand: [
        { id: 'r3-u1', difficulty: 1, skill: L('La loi $q=Cu$', 'The law $q=Cu$', 'القانون $q=Cu$'),
          stem: L('Quelle relation lie la charge $q$, la capacité $C$ et la tension $u$ d’un condensateur ?', 'Which relation links the charge $q$, the capacitance $C$ and the voltage $u$ of a capacitor?', 'ما العلاقة بين الشحنة $q$ والسعة $C$ والتوتر $u$ لمكثف؟'),
          options: [
            ok(same(R`$q=C\,u$`)),
            no(same(R`$q=\dfrac{u}{C}$`), L(R`Avec $q=\frac uC$, un condensateur de plus grande capacité stockerait moins de charge : c’est l’inverse.`, R`With $q=\frac uC$ a larger capacitance would store less charge: it is the opposite.`, R`مع $q=\frac uC$ يخزن مكثف ذو سعة أكبر شحنة أقل: والعكس هو الصحيح.`), 'capacity-def'),
            no(same(R`$q=\dfrac{C}{u}$`), L(R`La charge augmente avec la tension ; avec $\frac Cu$, elle diminuerait quand $u$ augmente.`, R`Charge increases with voltage; with $\frac Cu$ it would decrease as $u$ grows.`, R`الشحنة تتزايد مع التوتر؛ مع $\frac Cu$ ستتناقص عندما يزداد $u$.`), 'capacity-def'),
            no(same(R`$q=C\,u^2$`), L(R`La courbe $q=f(u)$ est une droite passant par l’origine : $q$ est proportionnelle à $u$, pas à $u^2$.`, R`The curve $q=f(u)$ is a straight line through the origin: $q$ is proportional to $u$, not $u^2$.`, R`المنحنى $q=f(u)$ مستقيم يمر من الأصل: $q$ تتناسب مع $u$ وليس مع $u^2$.`), 'capacity-def')
          ], answer: 0,
          explanation: L(R`La charge est proportionnelle à la tension : $q=C\,u$, avec $C$ en farads.`, R`The charge is proportional to the voltage: $q=C\,u$, with $C$ in farads.`, R`الشحنة تتناسب اطرادا مع التوتر: $q=C\,u$ مع $C$ بالفاراد.`) },
        { id: 'r3-u2', difficulty: 1, skill: L('Lire $C$ sur la droite $q=f(u)$', 'Reading $C$ from the line $q=f(u)$', 'قراءة $C$ على المستقيم $q=f(u)$'),
          stem: N(R`La droite $q=f(u)$ passe par l’origine et par le point $u=2{,}5\,\text{V}$, $q=5\,\mu\text{C}$. Que vaut $C$ ?`),
          options: [
            ok(same(R`$C=2\,\mu\text{F}$`)),
            no(N(R`$C=0{,}5\,\mu\text{F}$`), L(R`On a calculé $\frac uq$ : la capacité est $\frac qu$, la pente de la droite $q=f(u)$.`, R`This is $\frac uq$: the capacitance is $\frac qu$, the slope of the line $q=f(u)$.`, R`هذا هو $\frac uq$: السعة هي $\frac qu$، ميل المستقيم $q=f(u)$.`), 'capacity-def'),
            no(N(R`$C=12{,}5\,\mu\text{F}$`), L(R`On a multiplié $q$ par $u$ ; la capacité est leur quotient $\frac qu$.`, R`$q$ was multiplied by $u$; the capacitance is their ratio $\frac qu$.`, R`ضربنا $q$ في $u$؛ السعة هي خارجهما $\frac qu$.`), 'capacity-def'),
            no(same(R`$C=2\,\text{F}$`), L(R`La charge est en microcoulombs : $\frac{5\times10^{-6}}{2{,}5}=2\times10^{-6}\,\text{F}$.`, R`The charge is in microcoulombs: $\frac{5\times10^{-6}}{2.5}=2\times10^{-6}\,\text{F}$.`, R`الشحنة بالميكروكولوم: $\frac{5\times10^{-6}}{2{,}5}=2\times10^{-6}\,\text{F}$.`), 'units')
          ], answer: 0,
          explanation: L(R`$C$ est la pente : $C=\frac qu=\frac{5\times10^{-6}}{2{,}5}=2\times10^{-6}\,\text{F}=2\,\mu\text{F}$.`, R`$C$ is the slope: $C=\frac qu=\frac{5\times10^{-6}}{2.5}=2\times10^{-6}\,\text{F}=2\,\mu\text{F}$.`, R`$C$ هي الميل: $C=\frac qu=\frac{5\times10^{-6}}{2{,}5}=2\times10^{-6}\,\text{F}=2\,\mu\text{F}$.`) },
        { id: 'r3-u3', difficulty: 2, skill: L('$C$ ne dépend pas de $u$', '$C$ does not depend on $u$', '$C$ لا تتعلق بـ $u$'),
          stem: L('On double la tension aux bornes d’un même condensateur. Que devient sa capacité ?', 'The voltage across the same capacitor is doubled. What happens to its capacitance?', 'نضاعف التوتر بين مربطي نفس المكثف. ماذا يحدث لسعته؟'),
          options: [
            ok(L('Elle ne change pas (c’est la charge qui double)', 'It does not change (the charge doubles)', 'لا تتغير (الشحنة هي التي تتضاعف)')),
            no(L('Elle double', 'It doubles', 'تتضاعف'), L(R`La capacité est une caractéristique du composant. Si $u$ double, $q$ double, et $\frac qu$ reste le même.`, R`Capacitance is a property of the component. If $u$ doubles, $q$ doubles, and $\frac qu$ stays the same.`, R`السعة مميزة للمركبة. إذا تضاعف $u$ تضاعفت $q$ وبقي $\frac qu$ نفسه.`), 'capacity-def'),
            no(L('Elle est divisée par deux', 'It is halved', 'تقسم على اثنين'), L(R`Ce serait vrai si $q$ restait fixe, mais $q$ suit $u$ : $C=\frac qu$ ne bouge pas.`, R`That would be true if $q$ stayed fixed, but $q$ follows $u$: $C=\frac qu$ does not move.`, R`يصح هذا لو بقيت $q$ ثابتة، لكن $q$ تتبع $u$: $C=\frac qu$ لا تتغير.`), 'capacity-def'),
            no(L('Elle est multipliée par quatre', 'It is multiplied by four', 'تضرب في أربعة'), L('Le facteur quatre concerne l’énergie $\\frac12Cu^2$, pas la capacité.', 'The factor four concerns the energy $\\frac12Cu^2$, not the capacitance.', 'العامل أربعة يخص الطاقة $\\frac12Cu^2$ وليس السعة.'), 'energy-formula')
          ], answer: 0,
          explanation: L(R`$C$ ne dépend que de la construction (surface, distance, diélectrique). En doublant $u$, on double $q=Cu$ ; $C$ reste identique.`, R`$C$ only depends on how the capacitor is built (area, distance, dielectric). Doubling $u$ doubles $q=Cu$; $C$ stays the same.`, R`$C$ لا تتعلق إلا بالصنع (المساحة، المسافة، العازل). مضاعفة $u$ تضاعف $q=Cu$ وتبقى $C$ نفسها.`) }
      ],
      apply: [
        { id: 'r3-a1', difficulty: 2, skill: L('Calculer une charge', 'Computing a charge', 'حساب شحنة'),
          stem: L(R`Un condensateur de capacité $C=470\,\mu\text{F}$ est soumis à $u=12\,\text{V}$. Quelle est sa charge ?`, R`A capacitor with $C=470\,\mu\text{F}$ has $u=12\,\text{V}$ across it. What is its charge?`, R`مكثف سعته $C=470\,\mu\text{F}$ يخضع لتوتر $u=12\,\text{V}$. ما شحنته؟`),
          options: [
            ok(N(R`$q=5{,}64\,\text{mC}$`)),
            no(N(R`$q=5{,}64\,\text{C}$`), L(R`$470\,\mu\text{F}=470\times10^{-6}\,\text{F}$ : le préfixe micro a été oublié.`, R`$470\,\mu\text{F}=470\times10^{-6}\,\text{F}$: the micro prefix was dropped.`, R`$470\,\mu\text{F}=470\times10^{-6}\,\text{F}$: نسينا البادئة ميكرو.`), 'units'),
            no(N(R`$q=39{,}2\,\mu\text{C}$`), L(R`On a divisé $C$ par $u$ : la charge est le produit $C\,u$.`, R`$C$ was divided by $u$: the charge is the product $C\,u$.`, R`قسمنا $C$ على $u$: الشحنة هي الجداء $C\,u$.`), 'capacity-def'),
            no(N(R`$q=0{,}564\,\text{mC}$`), L(R`Erreur de puissance de dix : $470\times10^{-6}\times12=5640\times10^{-6}\,\text{C}=5{,}64\times10^{-3}\,\text{C}$.`, R`Power-of-ten slip: $470\times10^{-6}\times12=5640\times10^{-6}\,\text{C}=5.64\times10^{-3}\,\text{C}$.`, R`خطأ في قوى العشرة: $470\times10^{-6}\times12=5640\times10^{-6}\,\text{C}=5{,}64\times10^{-3}\,\text{C}$.`), 'units')
          ], answer: 0,
          explanation: L(R`$q=C\,u=470\times10^{-6}\times12=5{,}64\times10^{-3}\,\text{C}=5{,}64\,\text{mC}$.`, R`$q=C\,u=470\times10^{-6}\times12=5.64\times10^{-3}\,\text{C}=5.64\,\text{mC}$.`, R`$q=C\,u=470\times10^{-6}\times12=5{,}64\times10^{-3}\,\text{C}=5{,}64\,\text{mC}$.`) },
        { id: 'r3-a2', difficulty: 2, skill: L('Facteurs dont dépend $C$', 'What $C$ depends on', 'العوامل التي تتعلق بها $C$'),
          stem: L('Pour un condensateur plan, quelle modification augmente la capacité ?', 'For a plane capacitor, which change increases the capacitance?', 'بالنسبة لمكثف مستو، أي تغيير يزيد السعة؟'),
          options: [
            ok(L('Augmenter la surface en regard des armatures', 'Increasing the facing area of the plates', 'تكبير المساحة المتقابلة للبوسين')),
            no(L('Éloigner les armatures l’une de l’autre', 'Moving the plates further apart', 'إبعاد اللبوسين أحدهما عن الآخر'), L('Plus les armatures sont éloignées (diélectrique plus épais), plus la capacité est faible.', 'The further apart the plates (thicker dielectric), the smaller the capacitance.', 'كلما ابتعد اللبوسان (عازل أسمك) صغرت السعة.'), 'capacity-def'),
            no(L('Remplacer les armatures en aluminium par des armatures en cuivre', 'Replacing aluminium plates with copper ones', 'تعويض لبوسين من الألومنيوم بلبوسين من النحاس'), L('Le métal des armatures ne joue pas : seuls la surface, la distance et le diélectrique comptent.', 'The plate metal plays no part: only the area, the distance and the dielectric matter.', 'فلز اللبوسين لا دور له: وحدها المساحة والمسافة والعازل تهم.'), 'capacity-def'),
            no(L('Augmenter la tension appliquée', 'Increasing the applied voltage', 'رفع التوتر المطبق'), L(R`La tension change $q$, pas $C$ : la capacité est une propriété du composant.`, R`The voltage changes $q$, not $C$: capacitance is a property of the component.`, R`التوتر يغير $q$ وليس $C$: السعة خاصية للمركبة.`), 'capacity-def')
          ], answer: 0,
          explanation: L(R`Pour un condensateur plan, $C$ augmente avec la surface en regard, diminue avec la distance entre armatures, et dépend de la nature du diélectrique.`, R`For a plane capacitor, $C$ grows with the facing area, falls with the distance between plates, and depends on the nature of the dielectric.`, R`بالنسبة لمكثف مستو، تزداد $C$ مع المساحة المتقابلة، وتنقص مع المسافة بين اللبوسين، وتتعلق بطبيعة العازل.`) }
      ],
      mastery: [
        { id: 'r3-m1', difficulty: 3, skill: L('Proportionnalité', 'Proportionality', 'التناسب'),
          stem: L(R`Un condensateur porte $3\,\mu\text{C}$ sous $6\,\text{V}$. Quelle charge porte-t-il sous $9\,\text{V}$ ?`, R`A capacitor carries $3\,\mu\text{C}$ at $6\,\text{V}$. What charge does it carry at $9\,\text{V}$?`, R`يحمل مكثف $3\,\mu\text{C}$ تحت $6\,\text{V}$. ما شحنته تحت $9\,\text{V}$؟`),
          options: [
            ok(N(R`$4{,}5\,\mu\text{C}$`)),
            no(same(R`$2\,\mu\text{C}$`), L(R`La charge augmente avec la tension : passer de $6$ à $9\,\text{V}$ la multiplie par $1{,}5$, pas par $\frac23$.`, R`Charge grows with voltage: going from $6$ to $9\,\text{V}$ multiplies it by $1.5$, not by $\frac23$.`, R`الشحنة تتزايد مع التوتر: الانتقال من $6$ إلى $9\,\text{V}$ يضربها في $1{,}5$ وليس في $\frac23$.`), 'capacity-def'),
            no(same(R`$3\,\mu\text{C}$`), L(R`C’est $C$ qui reste fixe, pas $q$ : $q=Cu$ suit la tension.`, R`It is $C$ that stays fixed, not $q$: $q=Cu$ follows the voltage.`, R`$C$ هي الثابتة وليس $q$: $q=Cu$ تتبع التوتر.`), 'capacity-def'),
            no(same(R`$27\,\mu\text{C}$`), L(R`On a multiplié $3\,\mu\text{C}$ par $9$ : il faut d’abord trouver $C=\frac36\,\mu\text{F}$.`, R`$3\,\mu\text{C}$ was multiplied by $9$: first find $C=\frac36\,\mu\text{F}$.`, R`ضربنا $3\,\mu\text{C}$ في $9$: يجب أولا إيجاد $C=\frac36\,\mu\text{F}$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$C=\frac{3\times10^{-6}}{6}=0{,}5\,\mu\text{F}$, donc sous $9\,\text{V}$ : $q=0{,}5\times10^{-6}\times9=4{,}5\,\mu\text{C}$.`, R`$C=\frac{3\times10^{-6}}{6}=0.5\,\mu\text{F}$, so at $9\,\text{V}$: $q=0.5\times10^{-6}\times9=4.5\,\mu\text{C}$.`, R`$C=\frac{3\times10^{-6}}{6}=0{,}5\,\mu\text{F}$، إذن تحت $9\,\text{V}$: $q=0{,}5\times10^{-6}\times9=4{,}5\,\mu\text{C}$.`) },
        { id: 'r3-m2', difficulty: 3, skill: L('Capacité par charge à courant constant', 'Capacitance from constant-current charging', 'السعة بالشحن بتيار ثابت'),
          stem: N(R`Un générateur de courant débite $I=0{,}5\,\text{mA}$ dans un condensateur initialement déchargé. Au bout de $20\,\text{ms}$, $u=5\,\text{V}$. Que vaut $C$ ?`),
          options: [
            ok(same(R`$C=2\,\mu\text{F}$`)),
            no(same(R`$C=2\,\text{mF}$`), L(R`Les millisecondes n’ont pas été converties : $t=20\times10^{-3}\,\text{s}$.`, R`The milliseconds were not converted: $t=20\times10^{-3}\,\text{s}$.`, R`لم تحول الميليثواني: $t=20\times10^{-3}\,\text{s}$.`), 'units'),
            no(same(R`$C=5\,\text{mF}$`), L(R`On a pris $q=\frac It$ : à courant constant, la charge accumulée est $q=I\,t$.`, R`This uses $q=\frac It$: with a constant current, the stored charge is $q=I\,t$.`, R`استعملنا $q=\frac It$: بتيار ثابت تكون الشحنة المخزنة $q=I\,t$.`), 'derivative-relation'),
            no(same(R`$C=50\,\mu\text{F}$`), L(R`On a calculé $q\,u$ au lieu de $\frac qu$.`, R`This computes $q\,u$ instead of $\frac qu$.`, R`حسبنا $q\,u$ بدل $\frac qu$.`), 'capacity-def')
          ], answer: 0,
          explanation: L(R`À courant constant, $q=I\,t=0{,}5\times10^{-3}\times20\times10^{-3}=10^{-5}\,\text{C}$, puis $C=\frac qu=\frac{10^{-5}}{5}=2\times10^{-6}\,\text{F}=2\,\mu\text{F}$.`, R`With a constant current, $q=I\,t=0.5\times10^{-3}\times20\times10^{-3}=10^{-5}\,\text{C}$, then $C=\frac qu=\frac{10^{-5}}{5}=2\times10^{-6}\,\text{F}=2\,\mu\text{F}$.`, R`بتيار ثابت $q=I\,t=0{,}5\times10^{-3}\times20\times10^{-3}=10^{-5}\,\text{C}$، ثم $C=\frac qu=\frac{10^{-5}}{5}=2\times10^{-6}\,\text{F}=2\,\mu\text{F}$.`) }
      ]
    }
  };

  /* ───────── r4 · i = C du/dt ───────── */
  S.concepts.r4 = {
    sci: L(
R`<p><strong>Relation.</strong> En combinant $q=C\,u$ et $i=\frac{dq}{dt}$, avec $C$ constante :</p>
<p>$$\left.\begin{aligned}q&=C\,u\\ i&=\frac{dq}{dt}\end{aligned}\right\}\ \Longrightarrow\ i(t)=C\,\frac{du}{dt} .$$</p>
<p>Ici $u$ est la tension aux bornes du condensateur, et $i$ est orienté vers l’armature qui porte $q$ (convention récepteur).</p>
<p><strong>Conséquences.</strong></p>
<ul><li>L’intensité dépend de la <em>vitesse de variation</em> de $u$, pas de sa valeur : un condensateur sous tension constante n’est traversé par aucun courant ($i=0$).</li>
<li>À courant constant $I$, $\frac{du}{dt}=\frac IC$ est constante : $u$ varie linéairement, $u(t)=\frac IC\,t+u(0)$.</li>
<li>La tension aux bornes d’un condensateur ne peut pas sauter brusquement : un saut de $u$ exigerait $\frac{du}{dt}$ infinie, donc un courant infini. <strong>$u_c$ est une fonction continue du temps.</strong></li></ul>`,
R`<p><strong>Relation.</strong> Combining $q=C\,u$ and $i=\frac{dq}{dt}$, with $C$ constant:</p>
<p>$$\left.\begin{aligned}q&=C\,u\\ i&=\frac{dq}{dt}\end{aligned}\right\}\ \Longrightarrow\ i(t)=C\,\frac{du}{dt} .$$</p>
<p>Here $u$ is the voltage across the capacitor and $i$ is oriented towards the plate carrying $q$ (receiver convention).</p>
<p><strong>Consequences.</strong></p>
<ul><li>The current depends on <em>how fast</em> $u$ changes, not on its value: a capacitor at constant voltage carries no current ($i=0$).</li>
<li>With a constant current $I$, $\frac{du}{dt}=\frac IC$ is constant: $u$ changes linearly, $u(t)=\frac IC\,t+u(0)$.</li>
<li>The voltage across a capacitor cannot jump: a jump in $u$ would need an infinite $\frac{du}{dt}$, hence an infinite current. <strong>$u_c$ is a continuous function of time.</strong></li></ul>`,
R`<p><strong>العلاقة.</strong> بالجمع بين $q=C\,u$ و$i=\frac{dq}{dt}$ مع $C$ ثابتة:</p>
<p>$$\left.\begin{aligned}q&=C\,u\\ i&=\frac{dq}{dt}\end{aligned}\right\}\ \Longrightarrow\ i(t)=C\,\frac{du}{dt} .$$</p>
<p>هنا $u$ هو التوتر بين مربطي المكثف، و$i$ موجه نحو اللبوس الذي يحمل $q$ (اصطلاح مستقبل).</p>
<p><strong>نتائج.</strong></p>
<ul><li>الشدة تتعلق <em>بسرعة تغير</em> $u$ وليس بقيمته: مكثف تحت توتر ثابت لا يمر فيه أي تيار ($i=0$).</li>
<li>بتيار ثابت $I$ تكون $\frac{du}{dt}=\frac IC$ ثابتة: يتغير $u$ خطيا، $u(t)=\frac IC\,t+u(0)$.</li>
<li>لا يمكن للتوتر بين مربطي مكثف أن يقفز فجأة: قفزة في $u$ تتطلب $\frac{du}{dt}$ لانهائية، أي تيارا لانهائيا. <strong>$u_c$ دالة متصلة بالنسبة للزمن.</strong></li></ul>`),
    child: L(
R`<p>Reviens au seau. Le débit du robinet, c’est le courant ; la vitesse à laquelle le niveau monte, c’est $\frac{du}{dt}$. Un gros débit fait monter le niveau vite, un petit débit lentement. Si le niveau ne bouge pas, c’est que le robinet est fermé : $i=0$.</p>
<p>Et le niveau d’un seau ne peut pas passer d’un coup de 2 cm à 10 cm : il faudrait verser une quantité d’eau en un temps nul, un débit infini. C’est pour ça que la tension d’un condensateur ne fait jamais de saut.</p>`,
R`<p>Back to the bucket. The tap’s flow is the current; how fast the level rises is $\frac{du}{dt}$. A big flow raises the level fast, a small one slowly. If the level does not move, the tap is closed: $i=0$.</p>
<p>And a bucket’s level cannot go from 2 cm to 10 cm in an instant: you would have to pour water in zero time, an infinite flow. That is why a capacitor’s voltage never jumps.</p>`,
R`<p>ارجع إلى الدلو. صبيب الصنبور هو التيار، وسرعة ارتفاع المستوى هي $\frac{du}{dt}$. صبيب كبير يرفع المستوى بسرعة، وصبيب صغير ببطء. وإذا لم يتحرك المستوى فالصنبور مغلق: $i=0$.</p>
<p>ولا يمكن لمستوى دلو أن ينتقل دفعة واحدة من 2 cm إلى 10 cm: يلزم صب الماء في مدة منعدمة، أي صبيب لانهائي. لهذا لا يقفز توتر المكثف أبدا.</p>`),
    stages: {
      understand: [
        { id: 'r4-u1', difficulty: 1, skill: L('La relation $i=C\\frac{du}{dt}$', 'The relation $i=C\\frac{du}{dt}$', 'العلاقة $i=C\\frac{du}{dt}$'),
          stem: L('En convention récepteur, quelle relation lie $i$ et la tension $u$ aux bornes du condensateur ?', 'In the receiver convention, which relation links $i$ and the voltage $u$ across the capacitor?', 'في اصطلاح مستقبل، ما العلاقة بين $i$ والتوتر $u$ بين مربطي المكثف؟'),
          options: [
            ok(same(R`$i=C\,\dfrac{du}{dt}$`)),
            no(same(R`$i=C\,u$`), L(R`$C\,u$ est la charge $q$, pas l’intensité : il faut dériver.`, R`$C\,u$ is the charge $q$, not the current: you need the derivative.`, R`$C\,u$ هي الشحنة $q$ وليست الشدة: يجب الاشتقاق.`), 'derivative-relation'),
            no(same(R`$i=\dfrac{1}{C}\,\dfrac{du}{dt}$`), L(R`À même $\frac{du}{dt}$, un condensateur plus gros demande plus de charge, donc plus de courant : $C$ multiplie.`, R`For the same $\frac{du}{dt}$, a bigger capacitor needs more charge, so more current: $C$ multiplies.`, R`من أجل نفس $\frac{du}{dt}$ يحتاج مكثف أكبر شحنة أكثر أي تيارا أكبر: $C$ تضرب.`), 'derivative-relation'),
            no(same(R`$i=\dfrac{u}{C}$`), L(R`Cette expression n’a pas la dimension d’une intensité ; elle confond la loi d’Ohm et le condensateur.`, R`This expression does not have the dimension of a current; it mixes up Ohm’s law and the capacitor.`, R`هذا التعبير ليس له بعد شدة؛ إنه يخلط بين قانون أوم والمكثف.`), 'derivative-relation')
          ], answer: 0,
          explanation: L(R`$i=\frac{dq}{dt}=\frac{d(Cu)}{dt}=C\frac{du}{dt}$, car $C$ est constante.`, R`$i=\frac{dq}{dt}=\frac{d(Cu)}{dt}=C\frac{du}{dt}$, since $C$ is constant.`, R`$i=\frac{dq}{dt}=\frac{d(Cu)}{dt}=C\frac{du}{dt}$ لأن $C$ ثابتة.`) },
        { id: 'r4-u2', difficulty: 1, skill: L('Charge à courant constant', 'Constant-current charging', 'الشحن بتيار ثابت'),
          stem: L(R`Un condensateur initialement déchargé est chargé par un courant constant $I$. Comment évolue $u(t)$ ?`, R`An initially uncharged capacitor is charged by a constant current $I$. How does $u(t)$ change?`, R`نشحن مكثفا غير مشحون بدئيا بتيار ثابت $I$. كيف يتطور $u(t)$؟`),
          options: [
            ok(L(R`Linéairement : $u=\frac IC\,t$`, R`Linearly: $u=\frac IC\,t$`, R`خطيا: $u=\frac IC\,t$`)),
            no(L('Elle reste constante', 'It stays constant', 'يبقى ثابتا'), L(R`Une tension constante donnerait $i=C\frac{du}{dt}=0$, pas un courant $I$.`, R`A constant voltage would give $i=C\frac{du}{dt}=0$, not a current $I$.`, R`توتر ثابت يعطي $i=C\frac{du}{dt}=0$ وليس تيارا $I$.`), 'derivative-relation'),
            no(L(R`Exponentiellement : $u=E\left(1-e^{-t/\tau}\right)$`, R`Exponentially: $u=E\left(1-e^{-t/\tau}\right)$`, R`أسيا: $u=E\left(1-e^{-t/\tau}\right)$`), L('La courbe exponentielle correspond à une charge sous tension constante à travers une résistance, où le courant diminue. Ici le courant est constant.', 'The exponential curve is for charging at constant voltage through a resistor, where the current falls. Here the current is constant.', 'المنحنى الأسي يوافق الشحن تحت توتر ثابت عبر مقاومة حيث يتناقص التيار. هنا التيار ثابت.'), 'regime'),
            no(L(R`Elle décroît : $u=-\frac IC\,t$`, R`It decreases: $u=-\frac IC\,t$`, R`يتناقص: $u=-\frac IC\,t$`), L(R`$I>0$ charge le condensateur : $\frac{du}{dt}=\frac IC>0$, la tension monte.`, R`$I>0$ charges the capacitor: $\frac{du}{dt}=\frac IC>0$, the voltage rises.`, R`$I>0$ يشحن المكثف: $\frac{du}{dt}=\frac IC>0$، فيرتفع التوتر.`), 'current-sign')
          ], answer: 0,
          explanation: L(R`$\frac{du}{dt}=\frac IC$ est constante et $u(0)=0$, donc $u(t)=\frac IC\,t$ : une droite.`, R`$\frac{du}{dt}=\frac IC$ is constant and $u(0)=0$, so $u(t)=\frac IC\,t$: a straight line.`, R`$\frac{du}{dt}=\frac IC$ ثابتة و$u(0)=0$، إذن $u(t)=\frac IC\,t$: مستقيم.`) },
        { id: 'r4-u3', difficulty: 2, skill: L('Tension constante, courant nul', 'Constant voltage, zero current', 'توتر ثابت، تيار منعدم'),
          stem: L(R`La tension aux bornes d’un condensateur reste égale à $12\,\text{V}$ pendant une minute. Que vaut $i$ pendant ce temps ?`, R`The voltage across a capacitor stays at $12\,\text{V}$ for one minute. What is $i$ during that time?`, R`يبقى التوتر بين مربطي مكثف مساويا لـ $12\,\text{V}$ خلال دقيقة. ما قيمة $i$ خلال هذه المدة؟`),
          options: [
            ok(same(R`$i=0$`)),
            no(L(R`$i=\frac{C\times12}{60}$`, R`$i=\frac{C\times12}{60}$`, R`$i=\frac{C\times12}{60}$`), L(R`C’est un débit moyen $\frac qt$. L’intensité dépend de la variation de $u$, et ici $u$ ne varie pas.`, R`That is an average rate $\frac qt$. The current depends on how $u$ changes, and here $u$ does not change.`, R`هذا صبيب متوسط $\frac qt$. الشدة تتعلق بتغير $u$، وهنا $u$ لا يتغير.`), 'derivative-relation'),
            no(L(R`$i=12\,C$`, R`$i=12\,C$`, R`$i=12\,C$`), L(R`$12\,C$ est la charge $q=Cu$, en coulombs ; l’intensité est $C\frac{du}{dt}$.`, R`$12\,C$ is the charge $q=Cu$, in coulombs; the current is $C\frac{du}{dt}$.`, R`$12\,C$ هي الشحنة $q=Cu$ بالكولوم؛ الشدة هي $C\frac{du}{dt}$.`), 'derivative-relation'),
            no(L('$i$ est maximale', '$i$ is at its maximum', '$i$ قصوية'), L(R`Le courant est maximal quand $u$ varie le plus vite (au début de la charge), pas quand $u$ est stable.`, R`The current is largest when $u$ changes fastest (at the start of charging), not when $u$ is steady.`, R`يكون التيار قصويا عندما يتغير $u$ بأقصى سرعة (في بداية الشحن)، وليس عندما يستقر $u$.`), 'regime')
          ], answer: 0,
          explanation: L(R`$u$ constante, donc $\frac{du}{dt}=0$ et $i=C\frac{du}{dt}=0$ : en régime permanent, aucun courant ne traverse le condensateur.`, R`$u$ is constant, so $\frac{du}{dt}=0$ and $i=C\frac{du}{dt}=0$: in steady state no current flows through the capacitor.`, R`$u$ ثابت إذن $\frac{du}{dt}=0$ و$i=C\frac{du}{dt}=0$: في النظام الدائم لا يمر أي تيار عبر المكثف.`) }
      ],
      apply: [
        { id: 'r4-a1', difficulty: 2, skill: L('Calculer $i$ à partir de $u(t)$', 'Computing $i$ from $u(t)$', 'حساب $i$ انطلاقا من $u(t)$'),
          stem: L(R`Aux bornes d’un condensateur de $C=10\,\mu\text{F}$, $u(t)=200\,t$ ($u$ en V, $t$ en s). Que vaut $i$ ?`, R`Across a $C=10\,\mu\text{F}$ capacitor, $u(t)=200\,t$ ($u$ in V, $t$ in s). What is $i$?`, R`بين مربطي مكثف سعته $C=10\,\mu\text{F}$، $u(t)=200\,t$ ($u$ بـ V و$t$ بـ s). ما قيمة $i$؟`),
          options: [
            ok(same(R`$i=2\,\text{mA}$`)),
            no(same(R`$i=2\times10^{-3}\,t\ \text{A}$`), L(R`C’est $C\,u$, la charge. La dérivée de $200\,t$ est la constante $200\,\text{V/s}$.`, R`That is $C\,u$, the charge. The derivative of $200\,t$ is the constant $200\,\text{V/s}$.`, R`هذا $C\,u$ أي الشحنة. مشتقة $200\,t$ هي الثابتة $200\,\text{V/s}$.`), 'derivative-relation'),
            no(same(R`$i=2\,\text{A}$`), L(R`$10\,\mu\text{F}=10^{-5}\,\text{F}$ : le préfixe micro a été oublié.`, R`$10\,\mu\text{F}=10^{-5}\,\text{F}$: the micro prefix was dropped.`, R`$10\,\mu\text{F}=10^{-5}\,\text{F}$: نسينا البادئة ميكرو.`), 'units'),
            no(same(R`$i=20\,\text{A}$`), L(R`On a calculé $\frac{du/dt}{C}$ en oubliant le préfixe : $i$ est le produit $C\frac{du}{dt}$.`, R`This is $\frac{du/dt}{C}$ with the prefix dropped: $i$ is the product $C\frac{du}{dt}$.`, R`حسبنا $\frac{du/dt}{C}$ مع نسيان البادئة: $i$ هي الجداء $C\frac{du}{dt}$.`), 'derivative-relation')
          ], answer: 0,
          explanation: L(R`$\frac{du}{dt}=200\,\text{V/s}$, donc $i=C\frac{du}{dt}=10\times10^{-6}\times200=2\times10^{-3}\,\text{A}=2\,\text{mA}$.`, R`$\frac{du}{dt}=200\,\text{V/s}$, so $i=C\frac{du}{dt}=10\times10^{-6}\times200=2\times10^{-3}\,\text{A}=2\,\text{mA}$.`, R`$\frac{du}{dt}=200\,\text{V/s}$، إذن $i=C\frac{du}{dt}=10\times10^{-6}\times200=2\times10^{-3}\,\text{A}=2\,\text{mA}$.`) },
        { id: 'r4-a2', difficulty: 2, skill: L('Durée d’une charge à courant constant', 'Duration of a constant-current charge', 'مدة شحن بتيار ثابت'),
          stem: L(R`Un courant constant $I=20\,\text{mA}$ charge un condensateur de $C=100\,\mu\text{F}$ initialement déchargé. Au bout de combien de temps $u=10\,\text{V}$ ?`, R`A constant current $I=20\,\text{mA}$ charges an initially uncharged $C=100\,\mu\text{F}$ capacitor. After how long is $u=10\,\text{V}$?`, R`تيار ثابت $I=20\,\text{mA}$ يشحن مكثفا سعته $C=100\,\mu\text{F}$ غير مشحون بدئيا. بعد كم من الزمن يصبح $u=10\,\text{V}$؟`),
          options: [
            ok(same(R`$t=50\,\text{ms}$`)),
            no(same(R`$t=2000\,\text{s}$`), L(R`On a calculé $\frac{I\,u}{C}$ ; de $u=\frac IC\,t$ on tire $t=\frac{C\,u}{I}$.`, R`This is $\frac{I\,u}{C}$; from $u=\frac IC\,t$ we get $t=\frac{C\,u}{I}$.`, R`حسبنا $\frac{I\,u}{C}$؛ من $u=\frac IC\,t$ نستنتج $t=\frac{C\,u}{I}$.`), 'derivative-relation'),
            no(same(R`$t=50\,\mu\text{s}$`), L(R`Erreur de conversion : $\frac{100\times10^{-6}\times10}{20\times10^{-3}}=5\times10^{-2}\,\text{s}$.`, R`Conversion slip: $\frac{100\times10^{-6}\times10}{20\times10^{-3}}=5\times10^{-2}\,\text{s}$.`, R`خطأ في التحويل: $\frac{100\times10^{-6}\times10}{20\times10^{-3}}=5\times10^{-2}\,\text{s}$.`), 'units'),
            no(same(R`$t=5\,\text{ms}$`), L(R`Erreur de puissance de dix : $10^{-3}\div(20\times10^{-3})=0{,}05\,\text{s}$.`, R`Power-of-ten slip: $10^{-3}\div(20\times10^{-3})=0.05\,\text{s}$.`, R`خطأ في قوى العشرة: $10^{-3}\div(20\times10^{-3})=0{,}05\,\text{s}$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$u=\frac IC\,t$ donne $t=\frac{C\,u}{I}=\frac{100\times10^{-6}\times10}{20\times10^{-3}}=0{,}05\,\text{s}=50\,\text{ms}$.`, R`$u=\frac IC\,t$ gives $t=\frac{C\,u}{I}=\frac{100\times10^{-6}\times10}{20\times10^{-3}}=0.05\,\text{s}=50\,\text{ms}$.`, R`$u=\frac IC\,t$ تعطي $t=\frac{C\,u}{I}=\frac{100\times10^{-6}\times10}{20\times10^{-3}}=0{,}05\,\text{s}=50\,\text{ms}$.`) }
      ],
      mastery: [
        { id: 'r4-m1', difficulty: 3, skill: L('Courant d’une tension en rampe', 'Current for a ramp voltage', 'تيار توتر خطي'),
          stem: L(R`Aux bornes d’un condensateur de $C=2\,\mu\text{F}$, $u$ croît linéairement de $0$ à $5\,\text{V}$ entre $0$ et $10\,\text{ms}$, puis reste à $5\,\text{V}$. Que vaut $i$ sur chaque phase ?`, R`Across a $C=2\,\mu\text{F}$ capacitor, $u$ rises linearly from $0$ to $5\,\text{V}$ between $0$ and $10\,\text{ms}$, then stays at $5\,\text{V}$. What is $i$ in each phase?`, R`بين مربطي مكثف سعته $C=2\,\mu\text{F}$ يتزايد $u$ خطيا من $0$ إلى $5\,\text{V}$ بين $0$ و$10\,\text{ms}$ ثم يبقى $5\,\text{V}$. ما قيمة $i$ في كل مرحلة؟`),
          options: [
            ok(L(R`$1\,\text{mA}$ puis $0$`, R`$1\,\text{mA}$ then $0$`, R`$1\,\text{mA}$ ثم $0$`)),
            no(L(R`$1\,\text{mA}$ puis $1\,\text{mA}$`, R`$1\,\text{mA}$ then $1\,\text{mA}$`, R`$1\,\text{mA}$ ثم $1\,\text{mA}$`), L(R`Quand $u$ est constante, $\frac{du}{dt}=0$ : le courant s’annule, même si le condensateur reste chargé.`, R`When $u$ is constant, $\frac{du}{dt}=0$: the current drops to zero even though the capacitor stays charged.`, R`عندما يكون $u$ ثابتا فإن $\frac{du}{dt}=0$: ينعدم التيار رغم بقاء المكثف مشحونا.`), 'derivative-relation'),
            no(L(R`$0{,}5\,\text{mA}$ puis $0$`, R`$0.5\,\text{mA}$ then $0$`, R`$0{,}5\,\text{mA}$ ثم $0$`), L(R`$\frac{du}{dt}=\frac{5}{10\times10^{-3}}=500\,\text{V/s}$, et $2\times10^{-6}\times500=10^{-3}\,\text{A}$.`, R`$\frac{du}{dt}=\frac{5}{10\times10^{-3}}=500\,\text{V/s}$, and $2\times10^{-6}\times500=10^{-3}\,\text{A}$.`, R`$\frac{du}{dt}=\frac{5}{10\times10^{-3}}=500\,\text{V/s}$، و$2\times10^{-6}\times500=10^{-3}\,\text{A}$.`), 'algebra'),
            no(L(R`Croissante jusqu’à $1\,\text{mA}$, puis constante`, R`Rising up to $1\,\text{mA}$, then constant`, R`متزايدة حتى $1\,\text{mA}$ ثم ثابتة`), L(R`$i$ suit la <em>pente</em> de $u$, pas sa valeur : la pente est constante pendant la rampe, puis nulle.`, R`$i$ follows the <em>slope</em> of $u$, not its value: the slope is constant during the ramp, then zero.`, R`$i$ تتبع <em>ميل</em> $u$ وليس قيمته: الميل ثابت أثناء التزايد ثم منعدم.`), 'derivative-relation')
          ], answer: 0,
          explanation: L(R`Pendant la rampe, $\frac{du}{dt}=500\,\text{V/s}$ et $i=2\times10^{-6}\times500=1\,\text{mA}$ ; ensuite $u$ est constante, donc $i=0$.`, R`During the ramp, $\frac{du}{dt}=500\,\text{V/s}$ and $i=2\times10^{-6}\times500=1\,\text{mA}$; afterwards $u$ is constant, so $i=0$.`, R`أثناء التزايد $\frac{du}{dt}=500\,\text{V/s}$ و$i=2\times10^{-6}\times500=1\,\text{mA}$؛ بعد ذلك $u$ ثابت إذن $i=0$.`) },
        { id: 'r4-m2', difficulty: 3, skill: L('Continuité de $u_c$', 'Continuity of $u_c$', 'اتصال $u_c$'),
          stem: L(R`Pourquoi la tension aux bornes d’un condensateur ne peut-elle pas passer instantanément de $0$ à $5\,\text{V}$ ?`, R`Why can the voltage across a capacitor not jump instantly from $0$ to $5\,\text{V}$?`, R`لماذا لا يمكن للتوتر بين مربطي مكثف أن ينتقل لحظيا من $0$ إلى $5\,\text{V}$؟`),
          options: [
            ok(L(R`Parce que $i=C\frac{du}{dt}$ serait infini`, R`Because $i=C\frac{du}{dt}$ would be infinite`, R`لأن $i=C\frac{du}{dt}$ سيكون لانهائيا`)),
            no(L('Parce que la capacité change pendant la charge', 'Because the capacitance changes during charging', 'لأن السعة تتغير أثناء الشحن'), L(R`$C$ est constante ; c’est elle qui permet d’écrire $i=C\frac{du}{dt}$.`, R`$C$ is constant; that is exactly what lets us write $i=C\frac{du}{dt}$.`, R`$C$ ثابتة؛ وهذا بالضبط ما يسمح بكتابة $i=C\frac{du}{dt}$.`), 'capacity-def'),
            no(L('Parce que le générateur impose une tension constante', 'Because the generator imposes a constant voltage', 'لأن المولد يفرض توترا ثابتا'), L('Le générateur peut changer de tension d’un coup (échelon) ; c’est le condensateur qui refuse le saut.', 'The generator can change its voltage at once (a step); it is the capacitor that refuses the jump.', 'يمكن للمولد أن يغير توتره دفعة واحدة (رتبة)؛ المكثف هو الذي يرفض القفزة.'), 'continuity'),
            no(L('Elle le peut : c’est l’intensité qui ne peut pas sauter', 'It can: it is the current that cannot jump', 'يمكنه ذلك: الشدة هي التي لا يمكن أن تقفز'), L(R`C’est l’inverse : dans un circuit RC, $i$ peut sauter (par exemple de $0$ à $\frac ER$ à la fermeture), mais pas $u_c$.`, R`It is the opposite: in an RC circuit $i$ can jump (e.g. from $0$ to $\frac ER$ when the switch closes), but $u_c$ cannot.`, R`العكس هو الصحيح: في دارة RC يمكن لـ $i$ أن تقفز (من $0$ إلى $\frac ER$ عند الغلق مثلا)، أما $u_c$ فلا.`), 'continuity')
          ], answer: 0,
          explanation: L(R`Un saut de $u$ en un temps nul donnerait $\frac{du}{dt}$ infinie, donc $i=C\frac{du}{dt}$ infinie, ce qui est impossible : $u_c$ varie toujours de façon continue.`, R`A jump in $u$ in zero time would give an infinite $\frac{du}{dt}$, hence an infinite $i=C\frac{du}{dt}$, which is impossible: $u_c$ always changes continuously.`, R`قفزة في $u$ خلال مدة منعدمة تعطي $\frac{du}{dt}$ لانهائية، إذن $i=C\frac{du}{dt}$ لانهائية، وهذا مستحيل: يتغير $u_c$ دائما بكيفية متصلة.`) }
      ]
    }
  };
})(window.SUITES);
