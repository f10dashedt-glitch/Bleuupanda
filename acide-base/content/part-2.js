/* Acide-base · II. k5 dosage : montage et courbe · k6 équivalence · k7 réaction de dosage totale. Curves: S.titr (figures.js). */
(function (S) {
  const { R, L, q, review, alt } = S.kit;

  /* ───────── k5 · montage et courbe ───────── */
  const s1 = L('Réaliser un dosage et lire sa courbe', 'Run a titration and read its curve', 'إنجاز معايرة وقراءة منحناها');
  S.concepts.k5 = {
    sci: L(
R`<p><strong>Doser</strong> une solution, c’est trouver sa concentration inconnue en la faisant réagir avec une solution de concentration connue.</p>
<p>La <strong>réaction du dosage</strong> doit être <strong>totale</strong> (le réactif limitant disparaît), <strong>rapide</strong> (chaque goutte réagit aussitôt) et <strong>sélective</strong> (le titrant ne réagit qu’avec l’espèce dosée).</p>
<p>Trois façons de repérer la fin : la <strong>couleur</strong> (colorimétrique), la <strong>conductivité</strong> (conductimétrique) ou le <strong>pH</strong> (pH-métrique).</p>
${S.fig('montage', '1 burette · 2 bécher · 3 pH-mètre · 4 agitateur magnétique · 5 support')}
<ol><li><strong>Burette graduée</strong> : solution <strong>titrante</strong>, concentration <strong>connue</strong>.</li><li><strong>Bécher</strong> : solution <strong>titrée</strong>, volume précis, concentration <strong>inconnue</strong>.</li><li>Sonde du <strong>pH-mètre</strong>.</li><li><strong>Agitateur magnétique</strong> et barreau aimanté.</li><li>Support.</li></ol>
<p>On verse petit à petit, on note le pH, on trace la courbe.</p>
<p><strong>Acide $\ce{AH}$ dosé par une base forte.</strong> $\ce{AH}+\ce{HO-}\to\ce{A-}+\ce{H2O}$. Le pH <strong>augmente</strong>.</p>
${S.fig('courbeA', 'Acide faible dosé par une base forte : VBE = 12 mL, pHE = 8,3.')}
<p><strong>Base $\ce{A-}$ dosée par un acide fort.</strong> $\ce{A-}+\ce{H3O+}\to\ce{AH}+\ce{H2O}$. Le pH <strong>diminue</strong>.</p>
${S.fig('courbeB', 'Base faible dosée par un acide fort : VAE = 16 mL, pHE = 5,7.')}
<div class="su-key"><p><strong>Trouver l’équivalence $E$</strong></p><ul><li><strong>Tangentes</strong> : deux tangentes parallèles de part et d’autre du saut ; la droite parallèle à égale distance coupe la courbe en $E$.</li><li><strong>Dérivée</strong> : à $V_{BE}$, $\frac{d\text{pH}}{dV_B}$ est <strong>maximale</strong>. Pour une base dosée, $\frac{d\text{pH}}{dV_A}$ est <strong>minimale</strong> (négative) à $V_{AE}$.</li></ul></div>
<p>Sans pH-mètre, on utilise un <strong>indicateur coloré</strong> dont la zone de virage contient $\text{pH}_E$.</p>
<aside class="su-focus" data-kind="mistake"><p>À l’équivalence, le pH ne vaut pas toujours 7. Acide faible et base forte : $\text{pH}_E\gt7$ à 25 °C, car il reste la base $\ce{A-}$.</p></aside>`,
R`<p>To <strong>titrate</strong> a solution is to find its unknown concentration by letting it react with a solution of known concentration.</p>
<p>The <strong>titration reaction</strong> must be <strong>complete</strong> (the limiting reactant disappears), <strong>fast</strong> (each drop reacts at once) and <strong>selective</strong> (the titrant reacts only with the titrated species).</p>
<p>Three ways to spot the end: the <strong>colour</strong>, the <strong>conductivity</strong> or the <strong>pH</strong>.</p>
${S.fig('montage', '1 burette · 2 beaker · 3 pH meter · 4 magnetic stirrer · 5 stand')}
<ol><li><strong>Graduated burette</strong>: <strong>titrant</strong> solution, <strong>known</strong> concentration.</li><li><strong>Beaker</strong>: <strong>titrated</strong> solution, precise volume, <strong>unknown</strong> concentration.</li><li>Probe of the <strong>pH meter</strong>.</li><li><strong>Magnetic stirrer</strong> and stir bar.</li><li>Stand.</li></ol>
<p>Pour little by little, note the pH, plot the curve.</p>
<p><strong>Acid $\ce{AH}$ titrated by a strong base.</strong> $\ce{AH}+\ce{HO-}\to\ce{A-}+\ce{H2O}$. The pH <strong>increases</strong>.</p>
${S.fig('courbeA', 'Weak acid titrated by a strong base: VBE = 12 mL, pHE = 8.3.')}
<p><strong>Base $\ce{A-}$ titrated by a strong acid.</strong> $\ce{A-}+\ce{H3O+}\to\ce{AH}+\ce{H2O}$. The pH <strong>decreases</strong>.</p>
${S.fig('courbeB', 'Weak base titrated by a strong acid: VAE = 16 mL, pHE = 5.7.')}
<div class="su-key"><p><strong>Finding the equivalence point $E$</strong></p><ul><li><strong>Tangents</strong>: two parallel tangents on each side of the jump; the parallel line halfway between them cuts the curve at $E$.</li><li><strong>Derivative</strong>: at $V_{BE}$, $\frac{d\text{pH}}{dV_B}$ is <strong>maximum</strong>. For a titrated base, $\frac{d\text{pH}}{dV_A}$ is <strong>minimum</strong> (negative) at $V_{AE}$.</li></ul></div>
<p>Without a pH meter, use a <strong>coloured indicator</strong> whose colour-change zone contains $\text{pH}_E$.</p>
<aside class="su-focus" data-kind="mistake"><p>At equivalence the pH is not always 7. Weak acid and strong base: $\text{pH}_E\gt7$ at 25 °C, because the base $\ce{A-}$ is left.</p></aside>`,
R`<p><strong>معايرة</strong> محلول هي تحديد تركيزه المجهول بجعله يتفاعل مع محلول تركيزه معروف.</p>
<p>يجب أن يكون <strong>تفاعل المعايرة</strong> <strong>كليا</strong> (يختفي المتفاعل المحد) و<strong>سريعا</strong> (تتفاعل كل قطرة فورا) و<strong>انتقائيا</strong> (لا يتفاعل المعاير إلا مع النوع المعاير).</p>
<p>ثلاث طرق لرصد النهاية: <strong>اللون</strong> (ملوانية) أو <strong>الموصلية</strong> (بقياس الموصلية) أو <strong>pH</strong> (pH-مترية).</p>
${S.fig('montage', '1 سحاحة · 2 كأس · 3 مقياس <bdi>pH</bdi> · 4 محراك مغنطيسي · 5 حامل')}
<ol><li><strong>السحاحة المدرجة</strong>: المحلول <strong>المعاير</strong> (titrante) بتركيز <strong>معروف</strong>.</li><li><strong>الكأس</strong>: المحلول <strong>المعايَر</strong> (titrée) بحجم دقيق وتركيز <strong>مجهول</strong>.</li><li>مسبار <strong>مقياس pH</strong>.</li><li><strong>محراك مغنطيسي</strong> وقضيب ممغنط.</li><li>حامل.</li></ol>
<p>نصب شيئا فشيئا، نسجل pH، ثم نرسم المنحنى.</p>
<p><strong>حمض $\ce{AH}$ يعاير بقاعدة قوية.</strong> $\ce{AH}+\ce{HO-}\to\ce{A-}+\ce{H2O}$. pH <strong>يتزايد</strong>.</p>
${S.fig('courbeA', 'حمض ضعيف يعاير بقاعدة قوية: VBE = 12 mL، pHE = 8,3.')}
<p><strong>قاعدة $\ce{A-}$ تعاير بحمض قوي.</strong> $\ce{A-}+\ce{H3O+}\to\ce{AH}+\ce{H2O}$. pH <strong>يتناقص</strong>.</p>
${S.fig('courbeB', 'قاعدة ضعيفة تعاير بحمض قوي: VAE = 16 mL، pHE = 5,7.')}
<div class="su-key"><p><strong>تحديد نقطة التكافؤ $E$</strong></p><ul><li><strong>المماسات</strong>: مماسان متوازيان على جانبي القفزة؛ المستقيم الموازي في منتصف المسافة يقطع المنحنى في $E$.</li><li><strong>المشتقة</strong>: عند $V_{BE}$ تكون $\frac{d\text{pH}}{dV_B}$ <strong>قصوى</strong>. وعند معايرة قاعدة تكون $\frac{d\text{pH}}{dV_A}$ <strong>دنيا</strong> (سالبة) عند $V_{AE}$.</li></ul></div>
<p>بدون مقياس pH نستعمل <strong>كاشفا ملونا</strong> تضم منطقة انعطافه $\text{pH}_E$.</p>
<aside class="su-focus" data-kind="mistake"><p>عند التكافؤ لا يساوي pH دائما 7. حمض ضعيف وقاعدة قوية: $\text{pH}_E\gt7$ عند 25 °C لأن القاعدة $\ce{A-}$ تبقى.</p></aside>`,
R`<p>le dosage: كنقلبو على concentration ما عارفينهاش ب وحدة <strong>معروفة</strong>.</p><ul><li>la burette: la solution <strong>المعروفة</strong> (titrante).</li><li>le bécher: لي <strong>ما معروفاش</strong> (titrée).</li></ul>${S.fig('courbeA', 'acide مع base forte: le pH كيطلع.')}<div class="su-key"><p>l'équivalence: فين كيدير le pH <strong>القفزة</strong>. la dérivée فيها هي الأكبر.</p></div><aside class="su-focus" data-kind="mistake"><p>$\text{pH}_E$ ماشي ديما 7.</p></aside>`),
    child: L(
R`<p>Tu veux savoir combien de places a un bus, sans entrer dedans. Tu fais monter des passagers <strong>un par un</strong> et tu les comptes. Tant qu’il y a de la place, rien ne se passe. Quand le bus est plein, le passager suivant reste dehors : cela se voit tout de suite. C’est le saut de pH.</p>`,
R`<p>You want to know how many seats a bus has without going in. You let passengers in <strong>one by one</strong> and count. While there is room, nothing special happens. When the bus is full, the next passenger stays outside: you see it at once. That is the pH jump.</p>`,
R`<p>تريد معرفة عدد مقاعد حافلة دون الدخول إليها. تدخل الركاب <strong>واحدا واحدا</strong> وتعدهم. ما دام هناك مكان لا يحدث شيء. عندما تمتلئ يبقى الراكب التالي خارجا: يظهر ذلك فورا. هذه هي قفزة pH.</p>`,
R`<p>بحال <strong>الطوبيس</strong>: كتحسب الناس لي طالعين واحد بواحد. ملي كيعمر، لي جا من بعد كيبقى برا وكيبان دغيا: هادي هي القفزة.</p>`),
    alt: [alt('visual', R`${S.fig('derivee', 'La courbe et sa dérivée : le pic de dpH/dV est à l’abscisse VBE = 12 mL.')}<p>Le pic est coupé en haut du cadre : en réalité il monte bien plus haut.</p>`, R`${S.fig('derivee', 'The curve and its derivative: the peak of dpH/dV is at VBE = 12 mL.')}<p>The peak is cut at the top of the frame: in reality it goes much higher.</p>`, R`${S.fig('derivee', 'المنحنى ومشتقته: قمة dpH/dV عند VBE = 12 mL.')}<p>القمة مقطوعة في أعلى الإطار: في الواقع ترتفع أكثر بكثير.</p>`)],
    stages: {
      understand: [
        q('k5-u1', 1, s1, L('Dans la burette, on met…', 'In the burette, you put…', 'في السحاحة نضع…'), L('la solution titrante, de concentration connue', 'the titrant, of known concentration', 'المحلول المعاير ذا التركيز المعروف'), [
          [L('la solution de concentration inconnue', 'the solution of unknown concentration', 'المحلول ذا التركيز المجهول'), L('Celle-là est dans le bécher.', 'That one is in the beaker.', 'هذا يوجد في الكأس.'), 'montage'],
          [L('l’indicateur coloré seul', 'the coloured indicator alone', 'الكاشف الملون وحده'), L('On en met quelques gouttes dans le bécher.', 'A few drops go in the beaker.', 'نضع منه قطرات في الكأس.'), 'montage'],
          [L('de l’eau distillée', 'distilled water', 'الماء المقطر'), L('Elle ne réagirait pas.', 'It would not react.', 'لن يتفاعل.'), 'montage']],
          L('La burette mesure le volume versé d’une solution connue.', 'The burette measures the poured volume of a known solution.', 'السحاحة تقيس الحجم المضاف من محلول معروف.')),
        q('k5-u2', 1, s1, L('On dose une base $\\ce{A-}$ par un acide fort. La courbe pH $=f(V_A)$…', 'A base $\\ce{A-}$ is titrated by a strong acid. The curve pH $=f(V_A)$…', 'نعاير قاعدة $\\ce{A-}$ بحمض قوي. المنحنى pH $=f(V_A)$…'), L('descend, avec un saut vers le bas', 'goes down, with a downward jump', 'ينزل مع قفزة نحو الأسفل'), [
          [L('monte, avec un saut vers le haut', 'goes up, with an upward jump', 'يصعد مع قفزة نحو الأعلى'), L('C’est le dosage d’un acide par une base.', 'That is an acid titrated by a base.', 'هذه معايرة حمض بقاعدة.'), 'montage'],
          [L('est une droite', 'is a straight line', 'مستقيم'), L('Le pH est un logarithme : il fait un saut.', 'pH is a logarithm: it jumps.', 'pH لوغاريتم: يقفز.'), 'equiv'],
          [L('est horizontale', 'is horizontal', 'أفقي'), L('Ajouter un acide change le pH.', 'Adding an acid changes the pH.', 'إضافة حمض تغير pH.'), 'montage']],
          L('On ajoute de l’acide : le pH diminue.', 'Acid is added: the pH decreases.', 'نضيف حمضا: pH يتناقص.'))],
      apply: [
        q('k5-a1', 2, s1, L('Pendant un dosage, $\\frac{d\\text{pH}}{dV_B}$ vaut $0{,}16$ à $8{,}0\\,\\text{mL}$ ; $0{,}47$ à $11{,}0$ ; $23$ à $12{,}0$ ; $0{,}42$ à $13{,}0$ ; $0{,}10$ à $16{,}0\\,\\text{mL}$. $V_{BE}=$ ?', 'During a titration, $\\frac{d\\text{pH}}{dV_B}$ is $0{,}16$ at $8{,}0\\,\\text{mL}$; $0{,}47$ at $11{,}0$; $23$ at $12{,}0$; $0{,}42$ at $13{,}0$; $0{,}10$ at $16{,}0\\,\\text{mL}$. $V_{BE}=$ ?', 'أثناء معايرة تساوي $\\frac{d\\text{pH}}{dV_B}$: $0{,}16$ عند $8{,}0\\,\\text{mL}$؛ $0{,}47$ عند $11{,}0$؛ $23$ عند $12{,}0$؛ $0{,}42$ عند $13{,}0$؛ $0{,}10$ عند $16{,}0\\,\\text{mL}$. $V_{BE}=$ ؟'), '$12{,}0\\,\\text{mL}$', [
          ['$16{,}0\\,\\text{mL}$', L('Là, la dérivée est la plus petite.', 'There the derivative is smallest.', 'هناك المشتقة أصغر ما يمكن.'), 'equiv'],
          ['$23\\,\\text{mL}$', L('$23$ est la valeur de la dérivée, pas un volume.', '$23$ is the value of the derivative, not a volume.', '$23$ قيمة المشتقة وليست حجما.'), 'equiv'],
          ['$8{,}0\\,\\text{mL}$', L('La courbe y est presque plate.', 'The curve is almost flat there.', 'المنحنى شبه أفقي هناك.'), 'equiv']],
          L('La dérivée est maximale pour $V_B=12{,}0\\,\\text{mL}$.', 'The derivative is maximum at $V_B=12{,}0\\,\\text{mL}$.', 'المشتقة قصوى عند $V_B=12{,}0\\,\\text{mL}$.'),
          [L('À l’équivalence, la pente de la courbe est la plus forte.', 'At equivalence the curve is steepest.', 'عند التكافؤ يكون ميل المنحنى أكبر.')], [[L('Repérer', 'Spot', 'التحديد'), L('Cherche la plus grande valeur de la dérivée.', 'Look for the largest value of the derivative.', 'ابحث عن أكبر قيمة للمشتقة.')], [L('Lire', 'Read', 'القراءة'), L('Réponds par le volume, pas par la pente.', 'Answer with the volume, not the slope.', 'أجب بالحجم لا بالميل.')]]),
        q('k5-a2', 2, s1, L('$\\text{pH}_E=8{,}3$. Quel indicateur convient ?', '$\\text{pH}_E=8{,}3$. Which indicator is suitable?', '$\\text{pH}_E=8{,}3$. ما الكاشف المناسب؟'), L('phénolphtaléine (8,2 à 10,0)', 'phenolphthalein (8.2 to 10.0)', 'الفينول فتالين (8,2 إلى 10,0)'), [
          [L('hélianthine (3,1 à 4,4)', 'methyl orange (3.1 to 4.4)', 'الهليانتين (3,1 إلى 4,4)'), L('Il virerait bien avant l’équivalence.', 'It would change long before equivalence.', 'سينعطف قبل التكافؤ بكثير.'), 'equiv'],
          [L('bleu de bromothymol (6,0 à 7,6)', 'bromothymol blue (6.0 to 7.6)', 'أزرق البروموتيمول (6,0 إلى 7,6)'), L('Sa zone ne contient pas 8,3.', 'Its zone does not contain 8.3.', 'منطقته لا تضم 8,3.'), 'equiv'],
          [L('n’importe lequel', 'any of them', 'أي واحد'), L('La zone de virage doit contenir $\\text{pH}_E$.', 'The colour-change zone must contain $\\text{pH}_E$.', 'يجب أن تضم منطقة الانعطاف $\\text{pH}_E$.'), 'equiv']],
          L('$8{,}2\\lt8{,}3\\lt10{,}0$ : le changement de couleur a lieu dans le saut.', '$8{,}2\\lt8{,}3\\lt10{,}0$: the colour changes inside the jump.', '$8{,}2\\lt8{,}3\\lt10{,}0$: يتغير اللون داخل القفزة.'),
          [L('Compare $\\text{pH}_E$ aux bornes de chaque zone.', 'Compare $\\text{pH}_E$ with the limits of each zone.', 'قارن $\\text{pH}_E$ بحدود كل منطقة.')], [[L('Règle', 'Rule', 'القاعدة'), L('$\\text{pH}_E$ doit être dans la zone de virage.', '$\\text{pH}_E$ must be in the colour-change zone.', '$\\text{pH}_E$ يجب أن ينتمي إلى منطقة الانعطاف.')]])],
      mastery: [
        q('k5-m1', 3, s1, L('Avant un dosage, on ajoute $30\\,\\text{mL}$ d’eau distillée dans le bécher pour couvrir la sonde. Le volume à l’équivalence $V_{BE}$…', 'Before a titration, $30\\,\\text{mL}$ of distilled water is added to the beaker to cover the probe. The equivalence volume $V_{BE}$…', 'قبل المعايرة نضيف $30\\,\\text{mL}$ من الماء المقطر إلى الكأس لتغطية المسبار. حجم التكافؤ $V_{BE}$…'), L('ne change pas', 'does not change', 'لا يتغير'), [
          [L('augmente', 'increases', 'يزيد'), L('La quantité d’acide est la même : l’eau n’en apporte pas.', 'The amount of acid is the same: water adds none.', 'كمية الحمض نفسها: الماء لا يضيف شيئا.'), 'dil'],
          [L('diminue', 'decreases', 'ينقص'), L('La concentration baisse, pas la quantité.', 'The concentration drops, not the amount.', 'التركيز ينقص لا الكمية.'), 'dil'],
          [L('devient nul', 'becomes zero', 'ينعدم'), L('Il y a toujours de l’acide à doser.', 'There is still acid to titrate.', 'ما زال هناك حمض نعايره.'), 'equiv']],
          L('L’équivalence dépend de la quantité $C_AV_A$ prélevée. L’eau ajoutée change le pH, pas cette quantité.', 'Equivalence depends on the amount $C_AV_A$ taken. Added water changes the pH, not this amount.', 'التكافؤ يتعلق بالكمية $C_AV_A$ المأخوذة. الماء المضاف يغير pH لا هذه الكمية.'),
          [L('Raisonne en quantité de matière.', 'Think in amount of substance.', 'فكر بكمية المادة.')], [[L('Quantité', 'Amount', 'الكمية'), L('Combien de moles d’acide l’eau apporte-t-elle ?', 'How many moles of acid does water bring?', 'كم مولا من الحمض يضيف الماء؟')]]),
        q('k5-m2', 3, s1, L('On dose l’ammoniac $\\ce{NH3}$ par $\\ce{H3O+}$. Pourquoi $\\text{pH}_E\\lt7$ à 25 °C ?', 'Ammonia $\\ce{NH3}$ is titrated by $\\ce{H3O+}$. Why is $\\text{pH}_E\\lt7$ at 25 °C?', 'نعاير الأمونياك $\\ce{NH3}$ بـ$\\ce{H3O+}$. لماذا $\\text{pH}_E\\lt7$ عند 25 °C؟'), L('à $E$ la solution contient l’acide $\\ce{NH4+}$', 'at $E$ the solution contains the acid $\\ce{NH4+}$', 'عند $E$ يحتوي المحلول على الحمض $\\ce{NH4+}$'), [
          [L('à $E$ il y a un excès de $\\ce{H3O+}$', 'at $E$ there is an excess of $\\ce{H3O+}$', 'عند $E$ يوجد فائض من $\\ce{H3O+}$'), L('L’excès commence après $E$.', 'The excess starts after $E$.', 'الفائض يبدأ بعد $E$.'), 'equiv'],
          [L('à $E$ il reste beaucoup de $\\ce{NH3}$', 'at $E$ a lot of $\\ce{NH3}$ is left', 'عند $E$ يبقى الكثير من $\\ce{NH3}$'), L('Il est consommé, et il rendrait la solution basique.', 'It is used up, and it would make the solution basic.', 'لقد استهلك، وكان سيجعل المحلول قاعديا.'), 'equiv'],
          [L('le pH-mètre est mal réglé', 'the pH meter is badly set', 'مقياس pH غير مضبوط'), L('C’est un effet chimique réel.', 'It is a real chemical effect.', 'هذا أثر كيميائي حقيقي.'), 'montage']],
          L('$\\ce{NH3}+\\ce{H3O+}\\to\\ce{NH4+}+\\ce{H2O}$ : le produit $\\ce{NH4+}$ est un acide.', '$\\ce{NH3}+\\ce{H3O+}\\to\\ce{NH4+}+\\ce{H2O}$: the product $\\ce{NH4+}$ is an acid.', '$\\ce{NH3}+\\ce{H3O+}\\to\\ce{NH4+}+\\ce{H2O}$: الناتج $\\ce{NH4+}$ حمض.'),
          [L('Écris l’équation du dosage et regarde le produit.', 'Write the titration equation and look at the product.', 'اكتب معادلة المعايرة وانظر إلى الناتج.')], [[L('Produit', 'Product', 'الناتج'), L('Est-il un acide ou une base ?', 'Is it an acid or a base?', 'هل هو حمض أم قاعدة؟')]])]
    }
  };
  review('k5', [
    ['definition', L('Doser une solution', 'Titrating a solution', 'معايرة محلول'), L('Trouver sa concentration grâce à une réaction avec une solution connue.', 'Find its concentration through a reaction with a known solution.', 'تحديد تركيزه بتفاعل مع محلول معروف.')],
    ['pattern', L('Trouver $V_{BE}$ avec la dérivée', 'Find $V_{BE}$ with the derivative', 'تحديد $V_{BE}$ بالمشتقة'), L('Acide dosé : maximum de $\\frac{d\\text{pH}}{dV_B}$. Base dosée : minimum de $\\frac{d\\text{pH}}{dV_A}$.', 'Titrated acid: maximum of $\\frac{d\\text{pH}}{dV_B}$. Titrated base: minimum of $\\frac{d\\text{pH}}{dV_A}$.', 'حمض معايَر: قيمة قصوى لـ$\\frac{d\\text{pH}}{dV_B}$. قاعدة معايَرة: قيمة دنيا لـ$\\frac{d\\text{pH}}{dV_A}$.')],
    ['condition', L('Choisir un indicateur coloré', 'Choosing a coloured indicator', 'اختيار كاشف ملون'), L('Sa zone de virage contient $\\text{pH}_E$.', 'Its colour-change zone contains $\\text{pH}_E$.', 'منطقة انعطافه تضم $\\text{pH}_E$.')]], [
    ['reasoning', L('Où sont la solution titrante et la solution titrée ?', 'Where are the titrant and the titrated solution?', 'أين يوجد المحلولان المعاير والمعايَر؟'), L('Titrante dans la burette, titrée dans le bécher.', 'Titrant in the burette, titrated in the beaker.', 'المعاير في السحاحة والمعايَر في الكأس.')],
    ['relation', L('Équation du dosage d’un acide $\\ce{AH}$ par une base forte', 'Equation of an acid $\\ce{AH}$ titrated by a strong base', 'معادلة معايرة حمض $\\ce{AH}$ بقاعدة قوية'), '$\\ce{AH}+\\ce{HO-}\\to\\ce{A-}+\\ce{H2O}$'],
    ['reasoning', L('Pourquoi $\\text{pH}_E\\gt7$ pour un acide faible dosé par une base forte ?', 'Why is $\\text{pH}_E\\gt7$ for a weak acid titrated by a strong base?', 'لماذا $\\text{pH}_E\\gt7$ لحمض ضعيف يعاير بقاعدة قوية؟'), L('À $E$ il reste la base $\\ce{A-}$.', 'At $E$ the base $\\ce{A-}$ is left.', 'عند $E$ تبقى القاعدة $\\ce{A-}$.')]]);

  /* ───────── k6 · équivalence ───────── */
  const s2 = L('Calculer une concentration à l’équivalence', 'Compute a concentration at equivalence', 'حساب تركيز عند التكافؤ');
  S.concepts.k6 = {
    sci: L(
R`<div class="su-def"><p>À l’<strong>équivalence</strong>, les réactifs ont été mélangés dans les proportions de l’équation : ils sont <strong>tous les deux</strong> entièrement consommés.</p></div>
<p><strong>Dosage d’un acide</strong>, tableau d’avancement à l’équivalence :</p>
<div class="su-table-wrap"><table class="su-table" style="min-width:0"><thead><tr><th></th><th>$\ce{AH}$</th><th>$\ce{HO-}$</th><th>$\ce{A-}$</th></tr></thead><tbody><tr><td>$0$</td><td>$C_AV_A$</td><td>$C_BV_{BE}$</td><td>$0$</td></tr><tr><td>$x_E$</td><td>$C_AV_A-x_E$</td><td>$C_BV_{BE}-x_E$</td><td>$x_E$</td></tr></tbody></table></div>
<p>Les deux réactifs sont nuls : $C_AV_A=x_E$ et $C_BV_{BE}=x_E$.</p>
<div class="su-key"><p>$$C_AV_A=C_BV_{BE}\quad\Rightarrow\quad C_A=\frac{C_BV_{BE}}{V_A}$$ Pour une base dosée par un acide : $$C_BV_B=C_AV_{AE}\quad\Rightarrow\quad C_B=\frac{C_AV_{AE}}{V_B}$$</p></div>
<p><strong>Remonter à la solution de départ.</strong></p><ul><li>Solution diluée $F$ fois avant le dosage : $C_0=F\cdot C_A$.</li><li>Masse de soluté dans un volume $V_S$ de la solution dosée : $m=C_A\,M\,V_S$.</li></ul>
<aside class="su-focus" data-kind="mistake"><p>$V_A$ est le volume <strong>prélevé</strong> dans le bécher. $V_S$ est le volume <strong>total</strong> de la solution préparée. Ne les échange pas.</p></aside>`,
R`<div class="su-def"><p>At <strong>equivalence</strong>, the reactants have been mixed in the proportions of the equation: <strong>both</strong> are entirely used up.</p></div>
<p><strong>Titration of an acid</strong>, advancement table at equivalence:</p>
<div class="su-table-wrap"><table class="su-table" style="min-width:0"><thead><tr><th></th><th>$\ce{AH}$</th><th>$\ce{HO-}$</th><th>$\ce{A-}$</th></tr></thead><tbody><tr><td>$0$</td><td>$C_AV_A$</td><td>$C_BV_{BE}$</td><td>$0$</td></tr><tr><td>$x_E$</td><td>$C_AV_A-x_E$</td><td>$C_BV_{BE}-x_E$</td><td>$x_E$</td></tr></tbody></table></div>
<p>Both reactants are zero: $C_AV_A=x_E$ and $C_BV_{BE}=x_E$.</p>
<div class="su-key"><p>$$C_AV_A=C_BV_{BE}\quad\Rightarrow\quad C_A=\frac{C_BV_{BE}}{V_A}$$ For a base titrated by an acid: $$C_BV_B=C_AV_{AE}\quad\Rightarrow\quad C_B=\frac{C_AV_{AE}}{V_B}$$</p></div>
<p><strong>Going back to the starting solution.</strong></p><ul><li>Solution diluted $F$ times before the titration: $C_0=F\cdot C_A$.</li><li>Mass of solute in a volume $V_S$ of the titrated solution: $m=C_A\,M\,V_S$.</li></ul>
<aside class="su-focus" data-kind="mistake"><p>$V_A$ is the volume <strong>taken</strong> in the beaker. $V_S$ is the <strong>total</strong> volume of the prepared solution. Do not swap them.</p></aside>`,
R`<div class="su-def"><p>عند <strong>التكافؤ</strong> يكون المتفاعلان قد مزجا بنسب المعادلة: <strong>كلاهما</strong> يستهلك كليا.</p></div>
<p><strong>معايرة حمض</strong>، جدول التقدم عند التكافؤ:</p>
<div class="su-table-wrap"><table class="su-table" style="min-width:0"><thead><tr><th></th><th>$\ce{AH}$</th><th>$\ce{HO-}$</th><th>$\ce{A-}$</th></tr></thead><tbody><tr><td>$0$</td><td>$C_AV_A$</td><td>$C_BV_{BE}$</td><td>$0$</td></tr><tr><td>$x_E$</td><td>$C_AV_A-x_E$</td><td>$C_BV_{BE}-x_E$</td><td>$x_E$</td></tr></tbody></table></div>
<p>المتفاعلان منعدمان: $C_AV_A=x_E$ و$C_BV_{BE}=x_E$.</p>
<div class="su-key"><p>$$C_AV_A=C_BV_{BE}\quad\Rightarrow\quad C_A=\frac{C_BV_{BE}}{V_A}$$ وبالنسبة لقاعدة تعاير بحمض: $$C_BV_B=C_AV_{AE}\quad\Rightarrow\quad C_B=\frac{C_AV_{AE}}{V_B}$$</p></div>
<p><strong>الرجوع إلى المحلول الأصلي.</strong></p><ul><li>محلول خفف $F$ مرة قبل المعايرة: $C_0=F\cdot C_A$.</li><li>كتلة المذاب في حجم $V_S$ من المحلول المعايَر: $m=C_A\,M\,V_S$.</li></ul>
<aside class="su-focus" data-kind="mistake"><p>$V_A$ هو الحجم <strong>المأخوذ</strong> في الكأس. $V_S$ هو الحجم <strong>الكلي</strong> للمحلول المحضر. لا تبدل بينهما.</p></aside>`,
R`<p>ف l'équivalence: les deux réactifs <strong>كيساليو بجوج</strong>.</p><div class="su-key"><p>$$C_AV_A=C_BV_{BE}$$</p><p>إلا كانت مخففة: $C_0=F\cdot C_A$. والكتلة: $m=C_A\,M\,V_S$.</p></div><aside class="su-focus" data-kind="mistake"><p>$V_A$: لي ف le bécher. $V_S$: الحجم كامل.</p></aside>`),
    child: L(
R`<p>Dans un jeu, chaque joueur rouge forme une paire avec un joueur bleu. Tu ne sais pas combien il y a de rouges, mais tu comptes les bleus qui entrent. Quand plus personne n’est seul, les deux nombres sont égaux : c’est l’équivalence.</p>`,
R`<p>In a game, each red player pairs up with a blue player. You do not know how many reds there are, but you count the blues who come in. When nobody is alone any more, both numbers are equal: that is equivalence.</p>`,
R`<p>في لعبة يشكل كل لاعب أحمر زوجا مع لاعب أزرق. لا تعرف عدد الحمر لكنك تعد الزرق الداخلين. عندما لا يبقى أحد وحيدا يتساوى العددان: هذا هو التكافؤ.</p>`,
R`<p>كل واحد حمر كيشد واحد زرق. كتحسب غير الزرق لي داخلين. ملي ما بقا حتى واحد بوحدو، العدد بحال بحال: هادي l'équivalence.</p>`),
    alt: [alt('proof', R`<p><strong>Cas général.</strong> Si l’équation est $\alpha\,\ce{A}+\beta\,\ce{B}\to\dots$, les deux quantités s’annulent ensemble à l’équivalence : $C_AV_A-\alpha x_E=0$ et $C_BV_{BE}-\beta x_E=0$.</p><p>$$x_E=\frac{C_AV_A}{\alpha}=\frac{C_BV_{BE}}{\beta}$$</p><p>Exemple : $\ce{H2SO4}$ dosé par $\ce{HO-}$ (une mole pour deux), $\alpha=1$ et $\beta=2$ : $C_A=\frac{C_BV_{BE}}{2V_A}$. Dans ce cours, l’équation est un pour un : $\alpha=\beta=1$.</p>`, R`<p><strong>General case.</strong> If the equation is $\alpha\,\ce{A}+\beta\,\ce{B}\to\dots$, both amounts reach zero together at equivalence: $C_AV_A-\alpha x_E=0$ and $C_BV_{BE}-\beta x_E=0$.</p><p>$$x_E=\frac{C_AV_A}{\alpha}=\frac{C_BV_{BE}}{\beta}$$</p><p>Example: $\ce{H2SO4}$ titrated by $\ce{HO-}$ (one mole for two), $\alpha=1$ and $\beta=2$: $C_A=\frac{C_BV_{BE}}{2V_A}$. In this course the equation is one for one: $\alpha=\beta=1$.</p>`, R`<p><strong>الحالة العامة.</strong> إذا كانت المعادلة $\alpha\,\ce{A}+\beta\,\ce{B}\to\dots$ تنعدم الكميتان معا عند التكافؤ: $C_AV_A-\alpha x_E=0$ و$C_BV_{BE}-\beta x_E=0$.</p><p>$$x_E=\frac{C_AV_A}{\alpha}=\frac{C_BV_{BE}}{\beta}$$</p><p>مثال: معايرة $\ce{H2SO4}$ بـ$\ce{HO-}$ (مول واحد لمولين)، $\alpha=1$ و$\beta=2$: $C_A=\frac{C_BV_{BE}}{2V_A}$. في هذا الدرس المعادلة واحد لواحد: $\alpha=\beta=1$.</p>`), alt('steps', R`<ol><li>Écris l’équation du dosage.</li><li>Lis le volume à l’équivalence.</li><li>Écris l’égalité des quantités, isole l’inconnue.</li><li>Solution diluée ? Multiplie par $F$.</li><li>Masse demandée ? $m=C\,M\,V$, avec la concentration et le volume de la <strong>même</strong> solution.</li></ol>`, R`<ol><li>Write the titration equation.</li><li>Read the equivalence volume.</li><li>Write the equality of amounts, isolate the unknown.</li><li>Diluted solution? Multiply by $F$.</li><li>Mass wanted? $m=C\,M\,V$, with the concentration and volume of the <strong>same</strong> solution.</li></ol>`, R`<ol><li>اكتب معادلة المعايرة.</li><li>اقرأ حجم التكافؤ.</li><li>اكتب تساوي الكميتين واعزل المجهول.</li><li>محلول مخفف؟ اضرب في $F$.</li><li>الكتلة مطلوبة؟ $m=C\,M\,V$ بتركيز وحجم <strong>نفس</strong> المحلول.</li></ol>`)],
    stages: {
      understand: [
        q('k6-u1', 1, s2, L('À l’équivalence du dosage de $\\ce{AH}$ par $\\ce{HO-}$…', 'At equivalence in the titration of $\\ce{AH}$ by $\\ce{HO-}$…', 'عند تكافؤ معايرة $\\ce{AH}$ بـ$\\ce{HO-}$…'), L('$\\ce{AH}$ et $\\ce{HO-}$ sont tous les deux consommés', '$\\ce{AH}$ and $\\ce{HO-}$ are both used up', '$\\ce{AH}$ و$\\ce{HO-}$ مستهلكان معا'), [
          [L('les volumes $V_A$ et $V_B$ sont égaux', 'the volumes $V_A$ and $V_B$ are equal', 'الحجمان $V_A$ و$V_B$ متساويان'), L('Ce sont les quantités qui sont égales.', 'It is the amounts that are equal.', 'الكميتان هما المتساويتان.'), 'equiv'],
          [L('le pH vaut toujours 7', 'the pH is always 7', 'pH يساوي دائما 7'), L('Pas pour un acide faible.', 'Not for a weak acid.', 'ليس بالنسبة لحمض ضعيف.'), 'equiv'],
          [L('$[\\ce{AH}]=[\\ce{A-}]$', '$[\\ce{AH}]=[\\ce{A-}]$', '$[\\ce{AH}]=[\\ce{A-}]$'), L('Cela arrive à la moitié du chemin.', 'That happens halfway.', 'يحدث هذا في منتصف الطريق.'), 'equiv']],
          L('Mélange dans les proportions de l’équation : aucun réactif en excès.', 'Mixture in the proportions of the equation: no reactant in excess.', 'خليط بنسب المعادلة: لا متفاعل بوفرة.')),
        q('k6-u2', 1, s2, L('On dose une base ($C_B$ inconnue, volume $V_B$) par un acide ($C_A$, $V_{AE}$). Alors $C_B=$ ?', 'A base ($C_B$ unknown, volume $V_B$) is titrated by an acid ($C_A$, $V_{AE}$). Then $C_B=$ ?', 'نعاير قاعدة ($C_B$ مجهول، الحجم $V_B$) بحمض ($C_A$، $V_{AE}$). إذن $C_B=$ ؟'), '$\\frac{C_AV_{AE}}{V_B}$', [
          ['$\\frac{C_AV_B}{V_{AE}}$', L('Chaque concentration va avec son propre volume.', 'Each concentration goes with its own volume.', 'كل تركيز يضرب في حجمه.'), 'equiv'],
          ['$C_AV_{AE}V_B$', L('Il faut diviser par $V_B$.', 'Divide by $V_B$.', 'يجب القسمة على $V_B$.'), 'calc'],
          ['$\\frac{V_{AE}}{C_AV_B}$', L('Pars de $C_BV_B=C_AV_{AE}$.', 'Start from $C_BV_B=C_AV_{AE}$.', 'انطلق من $C_BV_B=C_AV_{AE}$.'), 'calc']],
          '$C_BV_B=C_AV_{AE}$')],
      apply: [
        q('k6-a1', 2, s2, L('$V_A=20{,}0\\,\\text{mL}$ d’acide, $C_B=2{,}0\\times10^{-2}\\,\\text{mol/L}$, $V_{BE}=12{,}0\\,\\text{mL}$. $C_A=$ ?', '$V_A=20{,}0\\,\\text{mL}$ of acid, $C_B=2{,}0\\times10^{-2}\\,\\text{mol/L}$, $V_{BE}=12{,}0\\,\\text{mL}$. $C_A=$ ?', '$V_A=20{,}0\\,\\text{mL}$ من الحمض، $C_B=2{,}0\\times10^{-2}\\,\\text{mol/L}$، $V_{BE}=12{,}0\\,\\text{mL}$. $C_A=$ ؟'), '$1{,}2\\times10^{-2}\\,\\text{mol/L}$', [
          ['$3{,}3\\times10^{-2}\\,\\text{mol/L}$', L('Volumes échangés.', 'Volumes swapped.', 'بدلت بين الحجمين.'), 'equiv'],
          ['$2{,}4\\times10^{-4}\\,\\text{mol/L}$', L('C’est une quantité en mol : divise par $V_A$.', 'That is an amount in mol: divide by $V_A$.', 'هذه كمية بـmol: اقسم على $V_A$.'), 'calc'],
          ['$2{,}0\\times10^{-2}\\,\\text{mol/L}$', L('Les volumes sont différents, donc les concentrations aussi.', 'The volumes differ, so do the concentrations.', 'الحجمان مختلفان إذن التركيزان أيضا.'), 'equiv']],
          '$C_A=\\frac{2{,}0\\times10^{-2}\\times12{,}0}{20{,}0}=1{,}2\\times10^{-2}\\,\\text{mol/L}$',
          [L('Écris l’égalité des quantités.', 'Write the equality of amounts.', 'اكتب تساوي الكميتين.')], [[L('Égalité', 'Equality', 'التساوي'), '$C_AV_A=C_BV_{BE}$'], [L('Unités', 'Units', 'الوحدات'), L('Le rapport des volumes peut rester en mL.', 'The ratio of volumes can stay in mL.', 'نسبة الحجمين يمكن أن تبقى بـmL.')]]),
        q('k6-a2', 2, s2, L('Une solution commerciale est diluée 50 fois. Le dosage de la solution diluée donne $C_B=1{,}2\\times10^{-2}\\,\\text{mol/L}$. Concentration commerciale $C_0$ ?', 'A commercial solution is diluted 50 times. Titrating the diluted solution gives $C_B=1{,}2\\times10^{-2}\\,\\text{mol/L}$. Commercial concentration $C_0$?', 'خفف محلول تجاري 50 مرة. معايرة المحلول المخفف تعطي $C_B=1{,}2\\times10^{-2}\\,\\text{mol/L}$. التركيز التجاري $C_0$؟'), '$0{,}60\\,\\text{mol/L}$', [
          ['$2{,}4\\times10^{-4}\\,\\text{mol/L}$', L('La solution commerciale est plus concentrée.', 'The commercial solution is more concentrated.', 'المحلول التجاري أكثر تركيزا.'), 'dil'],
          ['$1{,}2\\times10^{-2}\\,\\text{mol/L}$', L('C’est la solution diluée.', 'That is the diluted solution.', 'هذا المحلول المخفف.'), 'dil'],
          ['$6{,}0\\,\\text{mol/L}$', L('$50\\times0{,}012$ : recompte les zéros.', '$50\\times0{,}012$: count the zeros again.', '$50\\times0{,}012$: أعد عد الأصفار.'), 'calc']],
          '$C_0=F\\cdot C_B=50\\times1{,}2\\times10^{-2}=0{,}60\\,\\text{mol/L}$',
          [L('Diluer $F$ fois divise la concentration par $F$.', 'Diluting $F$ times divides the concentration by $F$.', 'التخفيف $F$ مرة يقسم التركيز على $F$.')], [[L('Sens', 'Direction', 'المنحى'), L('La solution de départ est-elle plus ou moins concentrée ?', 'Is the starting solution more or less concentrated?', 'هل المحلول الأصلي أكثر أم أقل تركيزا؟')]])],
      mastery: [
        q('k6-m1', 3, s2, L('On dissout un comprimé dans $V_S=200\\,\\text{mL}$. On dose $V_A=20{,}0\\,\\text{mL}$ : $C_A=1{,}5\\times10^{-2}\\,\\text{mol/L}$. $M=180\\,\\text{g/mol}$. Masse d’acide dans le comprimé ?', 'A tablet is dissolved in $V_S=200\\,\\text{mL}$. $V_A=20{,}0\\,\\text{mL}$ is titrated: $C_A=1{,}5\\times10^{-2}\\,\\text{mol/L}$. $M=180\\,\\text{g/mol}$. Mass of acid in the tablet?', 'نذيب قرصا في $V_S=200\\,\\text{mL}$. نعاير $V_A=20{,}0\\,\\text{mL}$: $C_A=1{,}5\\times10^{-2}\\,\\text{mol/L}$. $M=180\\,\\text{g/mol}$. كتلة الحمض في القرص؟'), '$0{,}54\\,\\text{g}$', [
          ['$0{,}054\\,\\text{g}$', L('Tu as pris $V_A$ : c’est seulement le prélèvement.', 'You used $V_A$: that is only the sample.', 'استعملت $V_A$: هذه العينة فقط.'), 'dil'],
          ['$2{,}7\\,\\text{g}$', L('C’est la masse dans 1 litre.', 'That is the mass in 1 litre.', 'هذه الكتلة في 1 لتر.'), 'dil'],
          ['$540\\,\\text{g}$', L('Volume à convertir en litres.', 'Convert the volume to litres.', 'حول الحجم إلى اللتر.'), 'unite']],
          '$m=C_A\\,M\\,V_S=1{,}5\\times10^{-2}\\times180\\times0{,}200=0{,}54\\,\\text{g}$',
          [L('Tout le comprimé est dans $V_S$, pas dans $V_A$.', 'The whole tablet is in $V_S$, not in $V_A$.', 'القرص كله في $V_S$ لا في $V_A$.')], [[L('Quantité', 'Amount', 'الكمية'), '$n=C_AV_S$'], [L('Masse', 'Mass', 'الكتلة'), '$m=nM$']]),
        q('k6-m2', 3, s2, L('Le même acide est dosé avec une soude deux fois <strong>moins</strong> concentrée. $V_{BE}$ valait $12{,}0\\,\\text{mL}$. Il vaut maintenant…', 'The same acid is titrated with sodium hydroxide half as concentrated. $V_{BE}$ was $12{,}0\\,\\text{mL}$. It is now…', 'نعاير نفس الحمض بصودا تركيزها <strong>نصف</strong> السابق. كان $V_{BE}=12{,}0\\,\\text{mL}$. يصبح…'), '$24{,}0\\,\\text{mL}$', [
          ['$6{,}0\\,\\text{mL}$', L('Moins concentrée : il en faut plus.', 'Less concentrated: more is needed.', 'أقل تركيزا: نحتاج أكثر.'), 'equiv'],
          ['$12{,}0\\,\\text{mL}$', L('La quantité est la même, pas le volume.', 'The amount is the same, not the volume.', 'الكمية نفسها لا الحجم.'), 'equiv'],
          ['$48{,}0\\,\\text{mL}$', L('Le facteur est 2, pas 4.', 'The factor is 2, not 4.', 'العامل 2 وليس 4.'), 'calc']],
          '$V_{BE}\'=\\frac{C_AV_A}{C_B/2}=2V_{BE}=24{,}0\\,\\text{mL}$',
          [L('$C_AV_A$ ne change pas.', '$C_AV_A$ does not change.', '$C_AV_A$ لا تتغير.')], [[L('Produit constant', 'Constant product', 'جداء ثابت'), L('$C_BV_{BE}$ garde la même valeur.', '$C_BV_{BE}$ keeps the same value.', '$C_BV_{BE}$ يحتفظ بنفس القيمة.')]])]
    }
  };
  review('k6', [
    ['definition', L('Équivalence', 'Equivalence', 'التكافؤ'), L('Réactifs mélangés dans les proportions de l’équation, tous deux consommés.', 'Reactants mixed in the proportions of the equation, both used up.', 'متفاعلان ممزوجان بنسب المعادلة ومستهلكان معا.')],
    ['property', L('Relation d’équivalence (1 pour 1)', 'Equivalence relation (1 to 1)', 'علاقة التكافؤ (1 مقابل 1)'), '$C_AV_A=C_BV_{BE}$'],
    ['mistake', L('Masse dans le flacon : $V_A$ ou $V_S$ ?', 'Mass in the flask: $V_A$ or $V_S$?', 'الكتلة في القارورة: $V_A$ أم $V_S$؟'), L('$V_S$, le volume total : $m=C_A\\,M\\,V_S$.', '$V_S$, the total volume: $m=C_A\\,M\\,V_S$.', '$V_S$ الحجم الكلي: $m=C_A\\,M\\,V_S$.')]], [
    ['reasoning', L('Démontre $C_AV_A=C_BV_{BE}$.', 'Prove $C_AV_A=C_BV_{BE}$.', 'برهن $C_AV_A=C_BV_{BE}$.'), L('À $E$ : $C_AV_A-x_E=0$ et $C_BV_{BE}-x_E=0$.', 'At $E$: $C_AV_A-x_E=0$ and $C_BV_{BE}-x_E=0$.', 'عند $E$: $C_AV_A-x_E=0$ و$C_BV_{BE}-x_E=0$.')],
    ['relation', L('Solution diluée $F$ fois : concentration de départ', 'Solution diluted $F$ times: starting concentration', 'محلول مخفف $F$ مرة: التركيز الأصلي'), '$C_0=F\\cdot C$'],
    ['relation', L('Base dosée : exprime $C_B$', 'Titrated base: express $C_B$', 'قاعدة معايَرة: عبر عن $C_B$'), '$C_B=\\frac{C_AV_{AE}}{V_B}$']]);

  /* ───────── k7 · réaction totale ───────── */
  const s3 = L('Montrer qu’une réaction de dosage est totale', 'Show that a titration reaction is complete', 'إثبات أن تفاعل المعايرة كلي');
  S.concepts.k7 = {
    sci: L(
R`<p>La relation d’équivalence suppose que chaque goutte versée réagit <strong>entièrement</strong>. Voici deux preuves.</p>
<p><strong>Preuve 1 · la constante $K$.</strong></p><ul><li>Acide par $\ce{HO-}$ : $$K=\frac{[\ce{A-}]}{[\ce{AH}][\ce{HO-}]}=\frac{K_A}{K_e}=10^{\,pK_e-pK_A}$$</li><li>Base par $\ce{H3O+}$ : $$K=\frac{[\ce{AH}]}{[\ce{A-}][\ce{H3O+}]}=\frac1{K_A}=10^{\,pK_A}$$</li></ul>
<p>Pour les couples usuels, $K\gt10^4$ : la réaction est totale.</p>
<p><strong>Preuve 2 · le taux $\tau$, avant l’équivalence</strong> ($V_B\lt V_{BE}$). Le réactif limitant est celui qu’on <strong>verse</strong>.</p>
<ol><li>$x_{max}=C_BV_B$.</li><li>Il reste $n_f(\ce{HO-})=[\ce{HO-}](V_A+V_B)$ avec $[\ce{HO-}]=10^{\,\text{pH}-pK_e}$.</li><li>$x_f=C_BV_B-10^{\,\text{pH}-pK_e}(V_A+V_B)$.</li></ol>
<div class="su-key"><p>Acide dosé par une base : $$\tau=1-\frac{10^{\,\text{pH}-pK_e}\,(V_A+V_B)}{C_BV_B}$$ Base dosée par un acide : $$\tau=1-\frac{10^{-\text{pH}}\,(V_A+V_B)}{C_AV_A}$$</p></div>
<p>Le terme soustrait est minuscule : $\tau\approx1$.</p>
<p><strong>Un cadeau de la courbe.</strong> À $V_B=\frac{V_{BE}}2$, la moitié de $\ce{AH}$ est devenue $\ce{A-}$ : $[\ce{AH}]=[\ce{A-}]$, donc $\text{pH}=pK_A$.</p>
<aside class="su-focus" data-kind="cond"><p>Le volume du mélange est $V_A+V_B$, pas seulement $V_A$.</p></aside>`,
R`<p>The equivalence relation assumes that every drop reacts <strong>entirely</strong>. Here are two proofs.</p>
<p><strong>Proof 1 · the constant $K$.</strong></p><ul><li>Acid with $\ce{HO-}$: $$K=\frac{[\ce{A-}]}{[\ce{AH}][\ce{HO-}]}=\frac{K_A}{K_e}=10^{\,pK_e-pK_A}$$</li><li>Base with $\ce{H3O+}$: $$K=\frac{[\ce{AH}]}{[\ce{A-}][\ce{H3O+}]}=\frac1{K_A}=10^{\,pK_A}$$</li></ul>
<p>For the usual pairs, $K\gt10^4$: the reaction is complete.</p>
<p><strong>Proof 2 · the ratio $\tau$, before equivalence</strong> ($V_B\lt V_{BE}$). The limiting reactant is the one being <strong>poured</strong>.</p>
<ol><li>$x_{max}=C_BV_B$.</li><li>What is left: $n_f(\ce{HO-})=[\ce{HO-}](V_A+V_B)$ with $[\ce{HO-}]=10^{\,\text{pH}-pK_e}$.</li><li>$x_f=C_BV_B-10^{\,\text{pH}-pK_e}(V_A+V_B)$.</li></ol>
<div class="su-key"><p>Acid titrated by a base: $$\tau=1-\frac{10^{\,\text{pH}-pK_e}\,(V_A+V_B)}{C_BV_B}$$ Base titrated by an acid: $$\tau=1-\frac{10^{-\text{pH}}\,(V_A+V_B)}{C_AV_A}$$</p></div>
<p>The subtracted term is tiny: $\tau\approx1$.</p>
<p><strong>A gift from the curve.</strong> At $V_B=\frac{V_{BE}}2$, half of $\ce{AH}$ has become $\ce{A-}$: $[\ce{AH}]=[\ce{A-}]$, so $\text{pH}=pK_A$.</p>
<aside class="su-focus" data-kind="cond"><p>The volume of the mixture is $V_A+V_B$, not just $V_A$.</p></aside>`,
R`<p>علاقة التكافؤ تفترض أن كل قطرة مضافة تتفاعل <strong>كليا</strong>. إليك برهانين.</p>
<p><strong>البرهان 1 · الثابتة $K$.</strong></p><ul><li>حمض مع $\ce{HO-}$: $$K=\frac{[\ce{A-}]}{[\ce{AH}][\ce{HO-}]}=\frac{K_A}{K_e}=10^{\,pK_e-pK_A}$$</li><li>قاعدة مع $\ce{H3O+}$: $$K=\frac{[\ce{AH}]}{[\ce{A-}][\ce{H3O+}]}=\frac1{K_A}=10^{\,pK_A}$$</li></ul>
<p>بالنسبة للمزدوجات المألوفة $K\gt10^4$: التفاعل كلي.</p>
<p><strong>البرهان 2 · النسبة $\tau$ قبل التكافؤ</strong> ($V_B\lt V_{BE}$). المتفاعل المحد هو الذي <strong>نصبه</strong>.</p>
<ol><li>$x_{max}=C_BV_B$.</li><li>يبقى $n_f(\ce{HO-})=[\ce{HO-}](V_A+V_B)$ مع $[\ce{HO-}]=10^{\,\text{pH}-pK_e}$.</li><li>$x_f=C_BV_B-10^{\,\text{pH}-pK_e}(V_A+V_B)$.</li></ol>
<div class="su-key"><p>حمض يعاير بقاعدة: $$\tau=1-\frac{10^{\,\text{pH}-pK_e}\,(V_A+V_B)}{C_BV_B}$$ قاعدة تعاير بحمض: $$\tau=1-\frac{10^{-\text{pH}}\,(V_A+V_B)}{C_AV_A}$$</p></div>
<p>الحد المطروح صغير جدا: $\tau\approx1$.</p>
<p><strong>هدية من المنحنى.</strong> عند $V_B=\frac{V_{BE}}2$ يتحول نصف $\ce{AH}$ إلى $\ce{A-}$: $[\ce{AH}]=[\ce{A-}]$ إذن $\text{pH}=pK_A$.</p>
<aside class="su-focus" data-kind="cond"><p>حجم الخليط هو $V_A+V_B$ وليس $V_A$ فقط.</p></aside>`,
R`<p>le dosage خاصو <strong>réaction totale</strong>. جوج براهن:</p><ul><li>$K=\frac{K_A}{K_e}$ (acide مع $\ce{HO-}$) ولا $\frac1{K_A}$ (base مع $\ce{H3O+}$): كبيرة بزاف.</li><li>قبل l'équivalence، لي كنصبو هو <strong>limitant</strong>، وكنلقاو $\tau\approx1$.</li></ul><div class="su-key"><p>ف $V_B=\frac{V_{BE}}2$: $\text{pH}=pK_A$.</p></div><aside class="su-focus" data-kind="cond"><p>الحجم هو $V_A+V_B$.</p></aside>`),
    child: L(
R`<p>Pour compter des billes avec une balance, il faut que la balance ne perde rien. Une réaction de dosage est une <strong>balance honnête</strong> : tout ce qu’on verse est utilisé. Si une partie restait inutilisée, le compte serait faux.</p>`,
R`<p>To count marbles with a scale, the scale must lose nothing. A titration reaction is an <strong>honest scale</strong>: everything you pour is used. If some stayed unused, the count would be wrong.</p>`,
R`<p>لعد الكرات بميزان يجب ألا يضيع الميزان شيئا. تفاعل المعايرة <strong>ميزان أمين</strong>: كل ما نصبه يستعمل. لو بقي جزء دون استعمال لكان الحساب خاطئا.</p>`,
R`<p>le dosage بحال <strong>ميزان مضبوط</strong>: كلشي لي كتصبو كيتفاعل. إلا بقا شي حاجة، الحساب كيخرج غالط.</p>`),
    alt: [alt('example', R`<p>$V_A=20{,}0\,\text{mL}$, $C_B=2{,}0\times10^{-2}\,\text{mol/L}$, $V_B=6{,}0\,\text{mL}$, pH = 4,8.</p><ol><li>Versé : $x_{max}=1{,}2\times10^{-4}\,\text{mol}$.</li><li>$[\ce{HO-}]=10^{4{,}8-14}=6{,}3\times10^{-10}\,\text{mol/L}$.</li><li>Reste : $6{,}3\times10^{-10}\times0{,}026=1{,}6\times10^{-11}\,\text{mol}$.</li><li>Sur dix millions d’ions versés, il en reste environ un.</li></ol>`, R`<p>$V_A=20{,}0\,\text{mL}$, $C_B=2{,}0\times10^{-2}\,\text{mol/L}$, $V_B=6{,}0\,\text{mL}$, pH = 4.8.</p><ol><li>Poured: $x_{max}=1{,}2\times10^{-4}\,\text{mol}$.</li><li>$[\ce{HO-}]=10^{4{,}8-14}=6{,}3\times10^{-10}\,\text{mol/L}$.</li><li>Left: $6{,}3\times10^{-10}\times0{,}026=1{,}6\times10^{-11}\,\text{mol}$.</li><li>Out of ten million ions poured, about one is left.</li></ol>`, R`<p>$V_A=20{,}0\,\text{mL}$، $C_B=2{,}0\times10^{-2}\,\text{mol/L}$، $V_B=6{,}0\,\text{mL}$، pH = 4,8.</p><ol><li>المضاف: $x_{max}=1{,}2\times10^{-4}\,\text{mol}$.</li><li>$[\ce{HO-}]=10^{4{,}8-14}=6{,}3\times10^{-10}\,\text{mol/L}$.</li><li>الباقي: $6{,}3\times10^{-10}\times0{,}026=1{,}6\times10^{-11}\,\text{mol}$.</li><li>من كل عشرة ملايين أيون مضاف يبقى واحد تقريبا.</li></ol>`)],
    stages: {
      understand: [
        q('k7-u1', 1, s3, L('On verse une base dans un acide, <strong>avant</strong> l’équivalence. Le réactif limitant est…', 'A base is poured into an acid, <strong>before</strong> equivalence. The limiting reactant is…', 'نصب قاعدة في حمض <strong>قبل</strong> التكافؤ. المتفاعل المحد هو…'), L('la base versée', 'the poured base', 'القاعدة المضافة'), [
          [L('l’acide du bécher', 'the acid in the beaker', 'حمض الكأس'), L('Il est encore en excès avant $E$.', 'It is still in excess before $E$.', 'ما زال بوفرة قبل $E$.'), 'limit'],
          [L('les deux', 'both', 'الاثنان'), L('Seulement à l’équivalence.', 'Only at equivalence.', 'فقط عند التكافؤ.'), 'limit'],
          [L('l’eau', 'water', 'الماء'), L('L’eau est le solvant.', 'Water is the solvent.', 'الماء هو المذيب.'), 'limit']],
          L('Chaque goutte versée trouve de l’acide et disparaît.', 'Every drop poured finds acid and disappears.', 'كل قطرة مضافة تجد حمضا فتختفي.')),
        q('k7-u2', 1, s3, L('Un acide de $pK_A=4{,}8$ est dosé par $\\ce{HO-}$ à 25 °C. $K=$ ?', 'An acid with $pK_A=4{,}8$ is titrated by $\\ce{HO-}$ at 25 °C. $K=$ ?', 'حمض $pK_A=4{,}8$ يعاير بـ$\\ce{HO-}$ عند 25 °C. $K=$ ؟'), '$10^{9{,}2}$', [
          ['$10^{-9{,}2}$', L('C’est la réaction inverse.', 'That is the reverse reaction.', 'هذا التفاعل المعاكس.'), 'cas'],
          ['$10^{4{,}8}$', L('C’est la base dosée par $\\ce{H3O+}$.', 'That is the base titrated by $\\ce{H3O+}$.', 'هذه القاعدة تعاير بـ$\\ce{H3O+}$.'), 'cas'],
          ['$10^{-4{,}8}$', L('C’est $K_A$ : acide avec l’eau.', 'That is $K_A$: acid with water.', 'هذه $K_A$: الحمض مع الماء.'), 'cas']],
          '$K=\\frac{K_A}{K_e}=10^{14-4{,}8}=10^{9{,}2}\\gt10^4$')],
      apply: [
        q('k7-a1', 2, s3, L('$V_A=20{,}0\\,\\text{mL}$ ; on a versé $V_B=6{,}0\\,\\text{mL}$, pH = 4,8. Quantité de $\\ce{HO-}$ restante ?', '$V_A=20{,}0\\,\\text{mL}$; $V_B=6{,}0\\,\\text{mL}$ has been poured, pH = 4.8. Amount of $\\ce{HO-}$ left?', '$V_A=20{,}0\\,\\text{mL}$؛ أضفنا $V_B=6{,}0\\,\\text{mL}$، pH = 4,8. كمية $\\ce{HO-}$ الباقية؟'), '$1{,}6\\times10^{-11}\\,\\text{mol}$', [
          ['$3{,}8\\times10^{-12}\\,\\text{mol}$', L('Le mélange occupe $V_A+V_B$, pas $V_B$.', 'The mixture fills $V_A+V_B$, not $V_B$.', 'الخليط يشغل $V_A+V_B$ لا $V_B$.'), 'unite'],
          ['$4{,}1\\times10^{-7}\\,\\text{mol}$', L('Tu as compté $\\ce{H3O+}$.', 'You counted $\\ce{H3O+}$.', 'حسبت $\\ce{H3O+}$.'), 'ke'],
          ['$1{,}6\\times10^{-8}\\,\\text{mol}$', L('Volume à convertir en litres.', 'Convert the volume to litres.', 'حول الحجم إلى اللتر.'), 'unite']],
          '$n=10^{4{,}8-14}\\times26{,}0\\times10^{-3}=6{,}3\\times10^{-10}\\times0{,}026=1{,}6\\times10^{-11}\\,\\text{mol}$',
          ['$[\\ce{HO-}]=10^{\\,\\text{pH}-14}$'], [[L('Concentration', 'Concentration', 'التركيز'), '$10^{-9{,}2}=6{,}3\\times10^{-10}\\,\\text{mol/L}$'], [L('Volume', 'Volume', 'الحجم'), '$V_A+V_B=26{,}0\\,\\text{mL}$']]),
        q('k7-a2', 2, s3, L('Un acide est dosé par une base forte : $V_{BE}=12{,}0\\,\\text{mL}$. On lit pH = 3,4 à $0$ ; 4,8 à $6{,}0$ ; 8,3 à $12{,}0\\,\\text{mL}$. Le $pK_A$ vaut…', 'An acid is titrated by a strong base: $V_{BE}=12{,}0\\,\\text{mL}$. The readings are pH = 3.4 at $0$; 4.8 at $6{,}0$; 8.3 at $12{,}0\\,\\text{mL}$. The $pK_A$ is…', 'حمض يعاير بقاعدة قوية: $V_{BE}=12{,}0\\,\\text{mL}$. نقرأ pH = 3,4 عند $0$؛ 4,8 عند $6{,}0$؛ 8,3 عند $12{,}0\\,\\text{mL}$. قيمة $pK_A$…'), '$4{,}8$', [
          ['$8{,}3$', L('C’est $\\text{pH}_E$.', 'That is $\\text{pH}_E$.', 'هذه $\\text{pH}_E$.'), 'equiv'],
          ['$3{,}4$', L('C’est le pH de l’acide seul.', 'That is the pH of the acid alone.', 'هذا pH الحمض وحده.'), 'hh'],
          ['$4{,}15$', L('On ne prend pas la moitié de $\\text{pH}_E$, mais la moitié de $V_{BE}$.', 'Do not halve $\\text{pH}_E$; halve $V_{BE}$.', 'لا نأخذ نصف $\\text{pH}_E$ بل نصف $V_{BE}$.'), 'equiv']],
          L('À $V_B=\\frac{V_{BE}}2=6{,}0\\,\\text{mL}$, $[\\ce{AH}]=[\\ce{A-}]$ donc $\\text{pH}=pK_A=4{,}8$.', 'At $V_B=\\frac{V_{BE}}2=6{,}0\\,\\text{mL}$, $[\\ce{AH}]=[\\ce{A-}]$ so $\\text{pH}=pK_A=4{,}8$.', 'عند $V_B=\\frac{V_{BE}}2=6{,}0\\,\\text{mL}$ يكون $[\\ce{AH}]=[\\ce{A-}]$ إذن $\\text{pH}=pK_A=4{,}8$.'),
          [L('Où a-t-on autant de $\\ce{AH}$ que de $\\ce{A-}$ ?', 'Where is there as much $\\ce{AH}$ as $\\ce{A-}$?', 'أين يتساوى $\\ce{AH}$ و$\\ce{A-}$؟')], [[L('Volume', 'Volume', 'الحجم'), L('La moitié du volume à l’équivalence.', 'Half the equivalence volume.', 'نصف حجم التكافؤ.')], [L('Lecture', 'Reading', 'القراءة'), L('Lis le pH à ce volume.', 'Read the pH at this volume.', 'اقرأ pH عند هذا الحجم.')]])],
      mastery: [
        q('k7-m1', 3, s3, L('Base dosée par $\\ce{H3O+}$ : $V_B=20{,}0\\,\\text{mL}$, $C_A=1{,}5\\times10^{-2}\\,\\text{mol/L}$. À $V_A=8{,}0\\,\\text{mL}$ (avant $E$), pH = 9,2. $1-\\tau=$ ?', 'Base titrated by $\\ce{H3O+}$: $V_B=20{,}0\\,\\text{mL}$, $C_A=1{,}5\\times10^{-2}\\,\\text{mol/L}$. At $V_A=8{,}0\\,\\text{mL}$ (before $E$), pH = 9.2. $1-\\tau=$ ?', 'قاعدة تعاير بـ$\\ce{H3O+}$: $V_B=20{,}0\\,\\text{mL}$، $C_A=1{,}5\\times10^{-2}\\,\\text{mol/L}$. عند $V_A=8{,}0\\,\\text{mL}$ (قبل $E$) pH = 9,2. $1-\\tau=$ ؟'), '$1{,}5\\times10^{-7}$', [
          ['$0{,}5$', L('C’est la part de base restante ; le limitant est $\\ce{H3O+}$.', 'That is the share of base left; the limiting reactant is $\\ce{H3O+}$.', 'هذه نسبة القاعدة الباقية؛ المحد هو $\\ce{H3O+}$.'), 'limit'],
          ['$5{,}3\\times10^{-6}$', L('Il faut multiplier $[\\ce{H3O+}]$ par le volume total.', 'Multiply $[\\ce{H3O+}]$ by the total volume.', 'يجب ضرب $[\\ce{H3O+}]$ في الحجم الكلي.'), 'unite'],
          ['$3{,}7\\times10^{-3}$', L('Tu as compté $\\ce{HO-}$ au lieu de $\\ce{H3O+}$.', 'You counted $\\ce{HO-}$ instead of $\\ce{H3O+}$.', 'حسبت $\\ce{HO-}$ بدل $\\ce{H3O+}$.'), 'ke']],
          '$1-\\tau=\\frac{10^{-9{,}2}\\times28{,}0\\times10^{-3}}{1{,}5\\times10^{-2}\\times8{,}0\\times10^{-3}}=\\frac{1{,}77\\times10^{-11}}{1{,}2\\times10^{-4}}=1{,}5\\times10^{-7}$',
          [L('$1-\\tau$ : ce qui reste du réactif versé, divisé par ce qu’on a versé.', '$1-\\tau$: what is left of the poured reactant over what was poured.', '$1-\\tau$: ما بقي من المتفاعل المضاف على ما أضفناه.')], [[L('Versé', 'Poured', 'المضاف'), '$C_AV_A=1{,}2\\times10^{-4}\\,\\text{mol}$'], [L('Restant', 'Left', 'الباقي'), '$10^{-\\text{pH}}(V_A+V_B)$']]),
        q('k7-m2', 3, s3, L('Peut-on doser un acide ($pK_A=4{,}8$) par une base dont le couple a $pK_A=6{,}4$ ?', 'Can an acid ($pK_A=4{,}8$) be titrated by a base whose pair has $pK_A=6{,}4$?', 'هل يمكن معايرة حمض ($pK_A=4{,}8$) بقاعدة مزدوجتها $pK_A=6{,}4$؟'), L('non : $K\\approx40$, la réaction n’est pas totale', 'no: $K\\approx40$, the reaction is not complete', 'لا: $K\\approx40$ والتفاعل ليس كليا'), [
          [L('oui, car $K\\gt1$', 'yes, because $K\\gt1$', 'نعم لأن $K\\gt1$'), L('$K\\gt1$ ne suffit pas : il faut $K\\gt10^4$.', '$K\\gt1$ is not enough: $K\\gt10^4$ is needed.', '$K\\gt1$ لا يكفي: يجب $K\\gt10^4$.'), 'cas'],
          [L('oui, acide et base réagissent toujours totalement', 'yes, an acid and a base always react completely', 'نعم، الحمض والقاعدة يتفاعلان دائما كليا'), L('Cela dépend de $K$.', 'It depends on $K$.', 'هذا يتعلق بـ$K$.'), 'cas'],
          [L('non : $K\\approx0{,}025$', 'no: $K\\approx0{,}025$', 'لا: $K\\approx0{,}025$'), L('Rapport inversé : l’acide qui réagit a $pK_A=4{,}8$.', 'Inverted ratio: the reacting acid has $pK_A=4{,}8$.', 'الخارج مقلوب: الحمض المتفاعل له $pK_A=4{,}8$.'), 'cas']],
          L('$K=10^{6{,}4-4{,}8}=10^{1{,}6}\\approx40\\lt10^4$. On choisit donc une base forte pour doser un acide.', '$K=10^{6{,}4-4{,}8}=10^{1{,}6}\\approx40\\lt10^4$. So a strong base is chosen to titrate an acid.', '$K=10^{6{,}4-4{,}8}=10^{1{,}6}\\approx40\\lt10^4$. لذلك نختار قاعدة قوية لمعايرة حمض.'),
          [L('Calcule $K$ avec les deux $pK_A$, puis compare à $10^4$.', 'Compute $K$ from both $pK_A$, then compare with $10^4$.', 'احسب $K$ بقيمتي $pK_A$ ثم قارن بـ$10^4$.')], [[L('Exposant', 'Exponent', 'الأس'), '$6{,}4-4{,}8=1{,}6$'], [L('Critère', 'Criterion', 'المعيار'), '$K\\gt10^4$']])]
    }
  };
  review('k7', [
    ['property', L('$K$ du dosage d’un acide par $\\ce{HO-}$', '$K$ of an acid titrated by $\\ce{HO-}$', '$K$ لمعايرة حمض بـ$\\ce{HO-}$'), '$K=\\frac{K_A}{K_e}$'],
    ['property', L('$K$ du dosage d’une base par $\\ce{H3O+}$', '$K$ of a base titrated by $\\ce{H3O+}$', '$K$ لمعايرة قاعدة بـ$\\ce{H3O+}$'), '$K=\\frac1{K_A}$'],
    ['pattern', L('Lire $pK_A$ sur une courbe de dosage', 'Read $pK_A$ on a titration curve', 'قراءة $pK_A$ على منحنى المعايرة'), L('Le pH à $V_B=\\frac{V_{BE}}2$.', 'The pH at $V_B=\\frac{V_{BE}}2$.', 'قيمة pH عند $V_B=\\frac{V_{BE}}2$.')]], [
    ['reasoning', L('Avant $E$, pourquoi $x_{max}=C_BV_B$ ?', 'Before $E$, why is $x_{max}=C_BV_B$?', 'قبل $E$ لماذا $x_{max}=C_BV_B$؟'), L('Le réactif versé est limitant.', 'The poured reactant is limiting.', 'المتفاعل المضاف هو المحد.')],
    ['relation', L('$\\tau$ du dosage d’un acide par une base', '$\\tau$ for an acid titrated by a base', '$\\tau$ لمعايرة حمض بقاعدة'), '$\\tau=1-\\frac{10^{\\,\\text{pH}-pK_e}(V_A+V_B)}{C_BV_B}$'],
    ['relation', L('$\\tau$ du dosage d’une base par un acide', '$\\tau$ for a base titrated by an acid', '$\\tau$ لمعايرة قاعدة بحمض'), '$\\tau=1-\\frac{10^{-\\text{pH}}(V_A+V_B)}{C_AV_A}$']]);
})(window.SUITES);
