/* Transmission de puissance · concepts t8–t10: spur-gear dimensions, centre distance and numbers of teeth, gear types.
   Pre-authored; numeric answers rechecked by transmission/tools/math.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const N = (s) => L(s, s.replace(/\{,\}/g, '.'), s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  S.concepts = S.concepts || {};

  /* ───────── t8 · Engrenage cylindrique : dimensions ───────── */
  S.concepts.t8 = {
    sci: L(
R`<p>Une roue dentée est définie par deux nombres : son <strong>module</strong> $m$ (en mm, il fixe la taille des dents) et son <strong>nombre de dents</strong> $Z$. Tout le reste s’en déduit.</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>Grandeur</th><th>Formule</th></tr></thead>
<tbody><tr><td>diamètre primitif</td><td>$d=m\,Z$</td></tr>
<tr><td>pas (distance entre deux dents sur le cercle primitif)</td><td>$p=\pi\,m$</td></tr>
<tr><td>saillie (au-dessus du cercle primitif)</td><td>$h_a=m$</td></tr>
<tr><td>creux (au-dessous)</td><td>$h_f=1{,}25\,m$</td></tr>
<tr><td>hauteur de dent</td><td>$h=h_a+h_f=2{,}25\,m$</td></tr>
<tr><td>diamètre de tête</td><td>$d_a=d+2m$</td></tr>
<tr><td>diamètre de pied</td><td>$d_f=d-2{,}5\,m$</td></tr></tbody></table></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">Exemple : $m=2$ mm, $Z=20$.</div>
<div class="su-board-step" data-role="step">$d=2\times20=40$ mm ; $p=2\pi\approx6{,}28$ mm.</div>
<div class="su-board-step" data-role="result">$d_a=44$ mm ; $d_f=35$ mm ; $h=4{,}5$ mm.</div></div>
<aside class="su-focus" data-kind="cond"><p><strong>Condition d’engrènement.</strong> Deux roues ne peuvent engrener que si elles ont le <strong>même module</strong> : leurs dents ont alors la même taille et le même pas.</p></aside>
<details class="su-think"><summary>Pourquoi le creux est-il plus grand que la saillie ?</summary><p>Pour laisser un jeu : la tête d’une dent ($h_a=m$) ne doit pas toucher le fond du creux de l’autre roue ($h_f=1{,}25m$). Il reste $0{,}25m$ de jeu au fond.</p></details>`,
R`<p>A gear wheel is defined by two numbers: its <strong>module</strong> $m$ (in mm, it sets the size of the teeth) and its <strong>number of teeth</strong> $Z$. Everything else follows.</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>Quantity</th><th>Formula</th></tr></thead>
<tbody><tr><td>pitch diameter</td><td>$d=m\,Z$</td></tr>
<tr><td>pitch (distance between two teeth on the pitch circle)</td><td>$p=\pi\,m$</td></tr>
<tr><td>addendum (above the pitch circle)</td><td>$h_a=m$</td></tr>
<tr><td>dedendum (below)</td><td>$h_f=1.25\,m$</td></tr>
<tr><td>tooth height</td><td>$h=h_a+h_f=2.25\,m$</td></tr>
<tr><td>tip diameter</td><td>$d_a=d+2m$</td></tr>
<tr><td>root diameter</td><td>$d_f=d-2.5\,m$</td></tr></tbody></table></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">Example: $m=2$ mm, $Z=20$.</div>
<div class="su-board-step" data-role="step">$d=2\times20=40$ mm; $p=2\pi\approx6.28$ mm.</div>
<div class="su-board-step" data-role="result">$d_a=44$ mm; $d_f=35$ mm; $h=4.5$ mm.</div></div>
<aside class="su-focus" data-kind="cond"><p><strong>Meshing condition.</strong> Two wheels can mesh only if they have the <strong>same module</strong>: their teeth then have the same size and the same pitch.</p></aside>
<details class="su-think"><summary>Why is the dedendum larger than the addendum?</summary><p>To leave clearance: the tip of one tooth ($h_a=m$) must not touch the bottom of the other wheel’s space ($h_f=1.25m$). $0.25m$ of clearance remains at the bottom.</p></details>`,
R`<p>العجلة المسننة تعرف بعددين: <strong>معيارها</strong> $m$ (بـ mm، يحدد حجم الأسنان) و<strong>عدد أسنانها</strong> $Z$. وكل الباقي يستنتج منهما.</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>المقدار</th><th>الصيغة</th></tr></thead>
<tbody><tr><td>القطر الابتدائي</td><td>$d=m\,Z$</td></tr>
<tr><td>الخطوة (المسافة بين سنين على الدائرة الابتدائية)</td><td>$p=\pi\,m$</td></tr>
<tr><td>البروز (فوق الدائرة الابتدائية)</td><td>$h_a=m$</td></tr>
<tr><td>التجويف (تحتها)</td><td>$h_f=1{,}25\,m$</td></tr>
<tr><td>ارتفاع السن</td><td>$h=h_a+h_f=2{,}25\,m$</td></tr>
<tr><td>قطر الرأس</td><td>$d_a=d+2m$</td></tr>
<tr><td>قطر القدم</td><td>$d_f=d-2{,}5\,m$</td></tr></tbody></table></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">مثال: $m=2$ mm و$Z=20$.</div>
<div class="su-board-step" data-role="step">$d=2\times20=40$ mm؛ $p=2\pi\approx6{,}28$ mm.</div>
<div class="su-board-step" data-role="result">$d_a=44$ mm؛ $d_f=35$ mm؛ $h=4{,}5$ mm.</div></div>
<aside class="su-focus" data-kind="cond"><p><strong>شرط التعاشق.</strong> لا تتعاشق عجلتان إلا إذا كان لهما <strong>نفس المعيار</strong>: حينئذ يكون لأسنانهما نفس الحجم ونفس الخطوة.</p></aside>
<details class="su-think"><summary>لماذا التجويف أكبر من البروز؟</summary><p>لترك خلوص: رأس سن ($h_a=m$) يجب ألا يلمس قعر تجويف العجلة الأخرى ($h_f=1{,}25m$). يبقى $0{,}25m$ من الخلوص في القعر.</p></details>`),
    child: L(
R`<p>Le module, c’est la « pointure » des dents. Deux roues ne peuvent engrener que si leurs dents ont la même pointure, comme deux fermetures éclair qui doivent avoir les mêmes crans.</p>
<p>Une fois la pointure choisie, plus il y a de dents, plus la roue est grande : $d=m\times Z$. Une roue de $20$ dents de pointure $2$ a un diamètre de $40$ mm ; avec $60$ dents de la même pointure, elle fait $120$ mm.</p>`,
R`<p>The module is the “shoe size” of the teeth. Two wheels can mesh only if their teeth have the same size, like two zips that must have the same notches.</p>
<p>Once the size is chosen, the more teeth, the bigger the wheel: $d=m\times Z$. A wheel with $20$ teeth of size $2$ has a diameter of $40$ mm; with $60$ teeth of the same size, it is $120$ mm.</p>`,
R`<p>المعيار هو «مقاس» الأسنان. عجلتان لا تتعاشقان إلا إذا كان لأسنانهما نفس المقاس، مثل سحابين يجب أن تكون لهما نفس الأسنان.</p>
<p>بعد اختيار المقاس، كلما زاد عدد الأسنان كبرت العجلة: $d=m\times Z$. عجلة بـ $20$ سنا من المقاس $2$ قطرها $40$ mm؛ وبـ $60$ سنا من نفس المقاس يصبح $120$ mm.</p>`),
    stages: {
      understand: [
        { id: 't8-u1', difficulty: 1, skill: L('Diamètre primitif', 'Pitch diameter', 'القطر الابتدائي'),
          stem: L('Le diamètre primitif d’une roue dentée de module $m$ et de $Z$ dents est :', 'The pitch diameter of a gear wheel with module $m$ and $Z$ teeth is:', 'القطر الابتدائي لعجلة مسننة معيارها $m$ وعدد أسنانها $Z$ هو:'),
          options: [
            ok(same(R`$d=m\,Z$`)),
            no(same(R`$d=\frac{Z}{m}$`), L('Plus le module est grand, plus les dents sont grandes, donc plus la roue est grande : on multiplie.', 'The larger the module, the larger the teeth, so the larger the wheel: multiply.', 'كلما كبر المعيار كبرت الأسنان، إذن كبرت العجلة: نضرب.'), 'gear-formula'),
            no(same(R`$d=\pi\,m\,Z$`), L('$\\pi mZ$ est le périmètre primitif ($Z$ pas de $\\pi m$), pas le diamètre.', '$\\pi mZ$ is the pitch circumference ($Z$ pitches of $\\pi m$), not the diameter.', '$\\pi mZ$ هو المحيط الابتدائي ($Z$ خطوة من $\\pi m$) وليس القطر.'), 'gear-formula'),
            no(same(R`$d=\frac{mZ}{2}$`), L('$\\frac{mZ}{2}$ est le rayon primitif.', '$\\frac{mZ}{2}$ is the pitch radius.', '$\\frac{mZ}{2}$ هو الشعاع الابتدائي.'), 'diam-radius')
          ], answer: 0,
          explanation: L(R`$d=mZ$ ; le rayon primitif est $\frac{mZ}{2}$ et le périmètre $\pi mZ$.`, R`$d=mZ$; the pitch radius is $\frac{mZ}{2}$ and the circumference $\pi mZ$.`, R`$d=mZ$؛ الشعاع الابتدائي $\frac{mZ}{2}$ والمحيط $\pi mZ$.`) },
        { id: 't8-u2', difficulty: 1, skill: L('Calcul de $d$', 'Computing $d$', 'حساب $d$'),
          stem: L(R`Une roue a un module $m=2$ mm et $Z=30$ dents. Que vaut son diamètre primitif ?`, R`A wheel has module $m=2$ mm and $Z=30$ teeth. What is its pitch diameter?`, R`عجلة معيارها $m=2$ mm وعدد أسنانها $Z=30$. كم يساوي قطرها الابتدائي؟`),
          options: [
            ok(same(R`$d=60$ mm`)),
            no(same(R`$d=15$ mm`), L('$\\frac{Z}{m}$ : on a divisé au lieu de multiplier.', '$\\frac{Z}{m}$: divided instead of multiplying.', '$\\frac{Z}{m}$: قسمنا بدل الضرب.'), 'gear-formula'),
            no(same(R`$d=64$ mm`), L('$64$ mm est le diamètre de tête $d_a=d+2m$.', '$64$ mm is the tip diameter $d_a=d+2m$.', '$64$ mm هو قطر الرأس $d_a=d+2m$.'), 'gear-formula'),
            no(same(R`$d=30$ mm`), L('$30$ mm est le rayon primitif.', '$30$ mm is the pitch radius.', '$30$ mm هو الشعاع الابتدائي.'), 'diam-radius')
          ], answer: 0,
          explanation: L(R`$d=mZ=2\times30=60$ mm.`, R`$d=mZ=2\times30=60$ mm.`, R`$d=mZ=2\times30=60$ mm.`) },
        { id: 't8-u3', difficulty: 1, skill: L('Le pas', 'The pitch', 'الخطوة'),
          stem: L(R`Quel est le pas d’une roue de module $m=3$ mm ?`, R`What is the pitch of a wheel with module $m=3$ mm?`, R`ما خطوة عجلة معيارها $m=3$ mm؟`),
          options: [
            ok(N(R`$p=3\pi\approx9{,}42$ mm`)),
            no(same(R`$p=3$ mm`), L('Le pas n’est pas égal au module : $p=\\pi m$.', 'The pitch is not equal to the module: $p=\\pi m$.', 'الخطوة لا تساوي المعيار: $p=\\pi m$.'), 'gear-formula'),
            no(N(R`$p=6\pi\approx18{,}85$ mm`), L('On a utilisé $2\\pi m$ ; le pas est $\\pi m$.', 'Used $2\\pi m$; the pitch is $\\pi m$.', 'استعملنا $2\\pi m$؛ الخطوة هي $\\pi m$.'), 'gear-formula'),
            no(N(R`$p=\frac{\pi}{3}\approx1{,}05$ mm`), L('$\\frac{\\pi}{m}$ : division au lieu de multiplication.', '$\\frac{\\pi}{m}$: division instead of multiplication.', '$\\frac{\\pi}{m}$: قسمة بدل الضرب.'), 'gear-formula')
          ], answer: 0,
          explanation: L(R`$p=\pi m=3\pi\approx9{,}42$ mm : le périmètre $\pi d=\pi mZ$ partagé en $Z$ dents.`, R`$p=\pi m=3\pi\approx9.42$ mm: the circumference $\pi d=\pi mZ$ shared among $Z$ teeth.`, R`$p=\pi m=3\pi\approx9{,}42$ mm: المحيط $\pi d=\pi mZ$ مقسم على $Z$ سنا.`) }
      ],
      apply: [
        { id: 't8-a1', difficulty: 2, skill: L('Diamètre de tête', 'Tip diameter', 'قطر الرأس'),
          stem: L(R`Une roue a $m=2{,}5$ mm et $Z=40$. Quel est son diamètre de tête $d_a$ ?`, R`A wheel has $m=2.5$ mm and $Z=40$. What is its tip diameter $d_a$?`, R`عجلة لها $m=2{,}5$ mm و$Z=40$. ما قطر رأسها $d_a$؟`),
          options: [
            ok(same(R`$d_a=105$ mm`)),
            no(N(R`$d_a=102{,}5$ mm`), L('On a ajouté une seule saillie ; il y en a une de chaque côté : $d+2m$.', 'Only one addendum was added; there is one on each side: $d+2m$.', 'أضفنا بروزا واحدا؛ هناك بروز من كل جهة: $d+2m$.'), 'gear-formula'),
            no(same(R`$d_a=100$ mm`), L('$100$ mm est le diamètre primitif $d$.', '$100$ mm is the pitch diameter $d$.', '$100$ mm هو القطر الابتدائي $d$.'), 'gear-formula'),
            no(N(R`$d_a=93{,}75$ mm`), L('C’est le diamètre de pied $d_f=d-2{,}5m$.', 'That is the root diameter $d_f=d-2.5m$.', 'هذا قطر القدم $d_f=d-2{,}5m$.'), 'gear-formula')
          ], answer: 0,
          explanation: L(R`$d=2{,}5\times40=100$ mm ; $d_a=d+2m=100+5=105$ mm.`, R`$d=2.5\times40=100$ mm; $d_a=d+2m=100+5=105$ mm.`, R`$d=2{,}5\times40=100$ mm؛ $d_a=d+2m=100+5=105$ mm.`) },
        { id: 't8-a2', difficulty: 2, skill: L('Hauteur de dent', 'Tooth height', 'ارتفاع السن'),
          stem: L(R`Quelle est la hauteur d’une dent de module $m=4$ mm ?`, R`What is the height of a tooth with module $m=4$ mm?`, R`ما ارتفاع سن معيارها $m=4$ mm؟`),
          options: [
            ok(same(R`$h=9$ mm`)),
            no(same(R`$h=4$ mm`), L('C’est la saillie seule, $h_a=m$.', 'That is the addendum alone, $h_a=m$.', 'هذا البروز وحده $h_a=m$.'), 'gear-formula'),
            no(same(R`$h=5$ mm`), L('C’est le creux seul, $h_f=1{,}25m$.', 'That is the dedendum alone, $h_f=1.25m$.', 'هذا التجويف وحده $h_f=1{,}25m$.'), 'gear-formula'),
            no(same(R`$h=8$ mm`), L('On a pris $2m$ ; le creux vaut $1{,}25m$, pas $m$.', 'Took $2m$; the dedendum is $1.25m$, not $m$.', 'أخذنا $2m$؛ التجويف يساوي $1{,}25m$ وليس $m$.'), 'gear-formula')
          ], answer: 0,
          explanation: L(R`$h=h_a+h_f=m+1{,}25m=2{,}25\times4=9$ mm.`, R`$h=h_a+h_f=m+1.25m=2.25\times4=9$ mm.`, R`$h=h_a+h_f=m+1{,}25m=2{,}25\times4=9$ mm.`) }
      ],
      mastery: [
        { id: 't8-m1', difficulty: 3, skill: L('Retrouver le module', 'Recovering the module', 'إيجاد المعيار'),
          stem: L(R`On mesure le diamètre de tête d’une roue de $Z=20$ dents : $d_a=88$ mm. Quel est son module ?`, R`The tip diameter of a wheel with $Z=20$ teeth is measured: $d_a=88$ mm. What is its module?`, R`نقيس قطر رأس عجلة بـ $Z=20$ سنا: $d_a=88$ mm. ما معيارها؟`),
          options: [
            ok(same(R`$m=4$ mm`)),
            no(N(R`$m=4{,}4$ mm`), L('$\\frac{d_a}{Z}$ : on a traité $d_a$ comme le diamètre primitif.', '$\\frac{d_a}{Z}$: $d_a$ was treated as the pitch diameter.', '$\\frac{d_a}{Z}$: عاملنا $d_a$ كأنه القطر الابتدائي.'), 'gear-formula'),
            no(N(R`$m\approx4{,}19$ mm`), L('$\\frac{88}{21}$ : une seule saillie ajoutée. Or $d_a=m(Z+2)$.', '$\\frac{88}{21}$: only one addendum added. But $d_a=m(Z+2)$.', '$\\frac{88}{21}$: أضفنا بروزا واحدا. لكن $d_a=m(Z+2)$.'), 'gear-formula'),
            no(N(R`$m\approx3{,}67$ mm`), L('$\\frac{88}{24}$ : on a ajouté $4m$ au lieu de $2m$.', '$\\frac{88}{24}$: added $4m$ instead of $2m$.', '$\\frac{88}{24}$: أضفنا $4m$ بدل $2m$.'), 'gear-formula')
          ], answer: 0,
          explanation: L(R`$d_a=mZ+2m=m(Z+2)$, donc $m=\frac{88}{22}=4$ mm.`, R`$d_a=mZ+2m=m(Z+2)$, so $m=\frac{88}{22}=4$ mm.`, R`$d_a=mZ+2m=m(Z+2)$ إذن $m=\frac{88}{22}=4$ mm.`) },
        { id: 't8-m2', difficulty: 3, skill: L('Condition d’engrènement', 'Meshing condition', 'شرط التعاشق'),
          stem: L(R`Un pignon a $m=2$ mm et $Z=20$ (donc $d=40$ mm). Avec quelle roue peut-il engrener ?`, R`A pinion has $m=2$ mm and $Z=20$ (so $d=40$ mm). Which wheel can it mesh with?`, R`ترس له $m=2$ mm و$Z=20$ (إذن $d=40$ mm). مع أي عجلة يمكن أن يتعاشق؟`),
          options: [
            ok(L(R`une roue de $m=2$ mm et $Z=50$`, R`a wheel with $m=2$ mm and $Z=50$`, R`عجلة لها $m=2$ mm و$Z=50$`)),
            no(L(R`une roue de $m=2{,}5$ mm et $Z=16$ (même diamètre $40$ mm)`, R`a wheel with $m=2.5$ mm and $Z=16$ (same diameter $40$ mm)`, R`عجلة لها $m=2{,}5$ mm و$Z=16$ (نفس القطر $40$ mm)`), L('Le même diamètre ne suffit pas : les dents ont une autre taille.', 'The same diameter is not enough: the teeth are a different size.', 'نفس القطر لا يكفي: الأسنان بحجم آخر.'), 'module-mismatch'),
            no(L(R`une roue de $m=1$ mm et $Z=40$`, R`a wheel with $m=1$ mm and $Z=40$`, R`عجلة لها $m=1$ mm و$Z=40$`), L('Même nombre de « millimètres de diamètre » mais module différent : pas d’engrènement.', 'Same diameter in millimetres but a different module: no meshing.', 'نفس القطر بالمليمتر لكن المعيار مختلف: لا تعاشق.'), 'module-mismatch'),
            no(L(R`une roue de $m=3$ mm et $Z=20$ (même nombre de dents)`, R`a wheel with $m=3$ mm and $Z=20$ (same number of teeth)`, R`عجلة لها $m=3$ mm و$Z=20$ (نفس عدد الأسنان)`), L('Le nombre de dents peut différer ; c’est le module qui doit être le même.', 'The number of teeth may differ; the module must be the same.', 'عدد الأسنان يمكن أن يختلف؛ المعيار هو الذي يجب أن يكون نفسه.'), 'module-mismatch')
          ], answer: 0,
          explanation: L(R`Seule condition : le même module. La roue $m=2$, $Z=50$ convient ($d=100$ mm, $r=\frac{20}{50}$).`, R`Only condition: the same module. The wheel $m=2$, $Z=50$ works ($d=100$ mm, $r=\frac{20}{50}$).`, R`الشرط الوحيد: نفس المعيار. العجلة $m=2$ و$Z=50$ مناسبة ($d=100$ mm و$r=\frac{20}{50}$).`) }
      ]
    }
  };

  /* ───────── t9 · Entraxe et nombres de dents ───────── */
  S.concepts.t9 = {
    sci: L(
R`<p>L’<strong>entraxe</strong> $a$ est la distance entre les axes des deux roues. Les cercles primitifs sont tangents, donc $a$ s’obtient à partir des rayons primitifs.</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>Contact</th><th>Entraxe</th></tr></thead>
<tbody><tr><td>extérieur (deux roues côte à côte)</td><td>$a=\frac{d_1+d_2}{2}=\frac{m(Z_1+Z_2)}{2}$</td></tr>
<tr><td>intérieur (pignon dans une couronne)</td><td>$a=\frac{d_2-d_1}{2}=\frac{m(Z_2-Z_1)}{2}$</td></tr></tbody></table></div>
<div class="su-key"><p><strong>Trouver $Z_1$ et $Z_2$</strong> connaissant $a$, $m$ et $r=\frac{Z_1}{Z_2}$ ($Z_1$ pignon menant) : on remplace $Z_1=rZ_2$ dans l’entraxe.
$$\text{extérieur : }Z_2=\frac{2a}{m(1+r)}\qquad\text{intérieur : }Z_2=\frac{2a}{m(1-r)}\qquad\text{puis }Z_1=rZ_2 .$$</p></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">Exemple : $m=2$, $Z_1=20$, $Z_2=60$, contact extérieur.</div>
<div class="su-board-step" data-role="step">$d_1=40$ mm, $d_2=120$ mm.</div>
<div class="su-board-step" data-role="result">$a=\frac{40+120}{2}=80$ mm et $r=\frac{20}{60}=\frac13$.</div></div>
<aside class="su-focus" data-kind="mistake"><p>Un nombre de dents est toujours un <strong>entier</strong>. Si le calcul donne $44{,}4$, les données ($a$, $m$, $r$) ne sont pas compatibles : on ne peut pas arrondir sans changer l’entraxe.</p></aside>`,
R`<p>The <strong>centre distance</strong> $a$ is the distance between the axes of the two wheels. The pitch circles are tangent, so $a$ comes from the pitch radii.</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>Contact</th><th>Centre distance</th></tr></thead>
<tbody><tr><td>external (two wheels side by side)</td><td>$a=\frac{d_1+d_2}{2}=\frac{m(Z_1+Z_2)}{2}$</td></tr>
<tr><td>internal (pinion inside a ring gear)</td><td>$a=\frac{d_2-d_1}{2}=\frac{m(Z_2-Z_1)}{2}$</td></tr></tbody></table></div>
<div class="su-key"><p><strong>Finding $Z_1$ and $Z_2$</strong> from $a$, $m$ and $r=\frac{Z_1}{Z_2}$ ($Z_1$ driving pinion): substitute $Z_1=rZ_2$ into the centre distance.
$$\text{external: }Z_2=\frac{2a}{m(1+r)}\qquad\text{internal: }Z_2=\frac{2a}{m(1-r)}\qquad\text{then }Z_1=rZ_2 .$$</p></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">Example: $m=2$, $Z_1=20$, $Z_2=60$, external contact.</div>
<div class="su-board-step" data-role="step">$d_1=40$ mm, $d_2=120$ mm.</div>
<div class="su-board-step" data-role="result">$a=\frac{40+120}{2}=80$ mm and $r=\frac{20}{60}=\frac13$.</div></div>
<aside class="su-focus" data-kind="mistake"><p>A number of teeth is always a <strong>whole number</strong>. If the calculation gives $44.4$, the data ($a$, $m$, $r$) are not compatible: you cannot round without changing the centre distance.</p></aside>`,
R`<p><strong>المسافة بين المحورين</strong> $a$ هي المسافة بين محوري العجلتين. الدائرتان الابتدائيتان متماستان، إذن $a$ تستنتج من الشعاعين الابتدائيين.</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>التماس</th><th>المسافة بين المحورين</th></tr></thead>
<tbody><tr><td>خارجي (عجلتان جنبا إلى جنب)</td><td>$a=\frac{d_1+d_2}{2}=\frac{m(Z_1+Z_2)}{2}$</td></tr>
<tr><td>داخلي (ترس داخل تاج)</td><td>$a=\frac{d_2-d_1}{2}=\frac{m(Z_2-Z_1)}{2}$</td></tr></tbody></table></div>
<div class="su-key"><p><strong>إيجاد $Z_1$ و$Z_2$</strong> بمعرفة $a$ و$m$ و$r=\frac{Z_1}{Z_2}$ ($Z_1$ الترس القائد): نعوض $Z_1=rZ_2$ في المسافة.
$$\text{خارجي: }Z_2=\frac{2a}{m(1+r)}\qquad\text{داخلي: }Z_2=\frac{2a}{m(1-r)}\qquad\text{ثم }Z_1=rZ_2 .$$</p></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">مثال: $m=2$ و$Z_1=20$ و$Z_2=60$، تماس خارجي.</div>
<div class="su-board-step" data-role="step">$d_1=40$ mm و$d_2=120$ mm.</div>
<div class="su-board-step" data-role="result">$a=\frac{40+120}{2}=80$ mm و$r=\frac{20}{60}=\frac13$.</div></div>
<aside class="su-focus" data-kind="mistake"><p>عدد الأسنان دائما <strong>عدد صحيح</strong>. إذا أعطى الحساب $44{,}4$ فالمعطيات ($a$ و$m$ و$r$) غير متوافقة: لا يمكن التقريب دون تغيير المسافة بين المحورين.</p></aside>`),
    child: L(
R`<p>Pose deux assiettes rondes côte à côte, bord contre bord. La distance entre leurs centres, c’est le rayon de la première plus le rayon de la seconde : c’est l’entraxe extérieur.</p>
<p>Maintenant, pose une petite assiette <em>à l’intérieur</em> d’un grand plat, en touchant le bord. La distance entre les centres devient le grand rayon <em>moins</em> le petit. C’est pour ça que l’entraxe intérieur a un « moins ».</p>`,
R`<p>Put two round plates side by side, edge to edge. The distance between their centres is the first radius plus the second: that is the external centre distance.</p>
<p>Now put a small plate <em>inside</em> a big dish, touching the edge. The distance between the centres becomes the big radius <em>minus</em> the small one. That is why the internal centre distance has a “minus”.</p>`,
R`<p>ضع صحنين دائريين جنبا إلى جنب، حافة مقابل حافة. المسافة بين مركزيهما هي شعاع الأول زائد شعاع الثاني: هذه هي المسافة الخارجية.</p>
<p>الآن ضع صحنا صغيرا <em>داخل</em> طبق كبير ملامسا للحافة. المسافة بين المركزين تصبح الشعاع الكبير <em>ناقص</em> الصغير. لهذا في المسافة الداخلية «ناقص».</p>`),
    stages: {
      understand: [
        { id: 't9-u1', difficulty: 1, skill: L('Entraxe extérieur', 'External centre distance', 'المسافة الخارجية'),
          stem: L('Pour deux roues en contact extérieur, l’entraxe vaut :', 'For two wheels in external contact, the centre distance is:', 'بالنسبة لعجلتين في تماس خارجي، المسافة بين المحورين تساوي:'),
          options: [
            ok(same(R`$a=\frac{m(Z_1+Z_2)}{2}$`)),
            no(same(R`$a=m(Z_1+Z_2)$`), L('C’est la somme des diamètres ; l’entraxe est la somme des <em>rayons</em>.', 'That is the sum of the diameters; the centre distance is the sum of the <em>radii</em>.', 'هذا مجموع القطرين؛ المسافة هي مجموع <em>الشعاعين</em>.'), 'diam-radius'),
            no(same(R`$a=\frac{m(Z_2-Z_1)}{2}$`), L('C’est la formule du contact intérieur.', 'That is the internal-contact formula.', 'هذه صيغة التماس الداخلي.'), 'entraxe-type'),
            no(same(R`$a=\frac{Z_1+Z_2}{2}$`), L('Il manque le module : sans lui, on n’obtient pas des mm.', 'The module is missing: without it, you do not get mm.', 'ينقص المعيار: بدونه لا نحصل على mm.'), 'gear-formula')
          ], answer: 0,
          explanation: L(R`$a=\frac{d_1}{2}+\frac{d_2}{2}=\frac{m(Z_1+Z_2)}{2}$.`, R`$a=\frac{d_1}{2}+\frac{d_2}{2}=\frac{m(Z_1+Z_2)}{2}$.`, R`$a=\frac{d_1}{2}+\frac{d_2}{2}=\frac{m(Z_1+Z_2)}{2}$.`) },
        { id: 't9-u2', difficulty: 1, skill: L('Calculer un entraxe', 'Computing a centre distance', 'حساب المسافة'),
          stem: L(R`Deux roues de module $m=2$ mm ont $Z_1=20$ et $Z_2=50$ dents, contact extérieur. Que vaut l’entraxe ?`, R`Two wheels with module $m=2$ mm have $Z_1=20$ and $Z_2=50$ teeth, external contact. What is the centre distance?`, R`عجلتان معيارهما $m=2$ mm لهما $Z_1=20$ و$Z_2=50$ سنا، تماس خارجي. كم تساوي المسافة بين المحورين؟`),
          options: [
            ok(same(R`$a=70$ mm`)),
            no(same(R`$a=140$ mm`), L('On a oublié de diviser par $2$ : $140$ mm est $d_1+d_2$.', 'Forgot to divide by $2$: $140$ mm is $d_1+d_2$.', 'نسينا القسمة على $2$: $140$ mm هو $d_1+d_2$.'), 'diam-radius'),
            no(same(R`$a=30$ mm`), L('C’est l’entraxe d’un contact <em>intérieur</em>.', 'That is the centre distance for an <em>internal</em> contact.', 'هذه مسافة تماس <em>داخلي</em>.'), 'entraxe-type'),
            no(same(R`$a=35$ mm`), L('On a oublié le module.', 'The module was forgotten.', 'نسينا المعيار.'), 'gear-formula')
          ], answer: 0,
          explanation: L(R`$a=\frac{2(20+50)}{2}=70$ mm.`, R`$a=\frac{2(20+50)}{2}=70$ mm.`, R`$a=\frac{2(20+50)}{2}=70$ mm.`) },
        { id: 't9-u3', difficulty: 1, skill: L('Entraxe intérieur', 'Internal centre distance', 'المسافة الداخلية'),
          stem: L(R`Un pignon $Z_1=20$ tourne à l’intérieur d’une couronne $Z_2=60$, module $m=2$ mm. Que vaut l’entraxe ?`, R`A pinion $Z_1=20$ turns inside a ring gear $Z_2=60$, module $m=2$ mm. What is the centre distance?`, R`ترس $Z_1=20$ يدور داخل تاج $Z_2=60$، المعيار $m=2$ mm. كم تساوي المسافة بين المحورين؟`),
          options: [
            ok(same(R`$a=40$ mm`)),
            no(same(R`$a=80$ mm`), L('Formule du contact extérieur : à l’intérieur on fait la différence des rayons.', 'External-contact formula: inside, take the difference of the radii.', 'صيغة التماس الخارجي: في الداخل نأخذ فرق الشعاعين.'), 'entraxe-type'),
            no(same(R`$a=160$ mm`), L('$160$ mm est la somme des diamètres $d_1+d_2$ : ni demi-somme, ni différence.', '$160$ mm is the sum of the diameters $d_1+d_2$: neither a half-sum nor a difference.', '$160$ mm هو مجموع القطرين $d_1+d_2$: ليس نصف مجموع ولا فرقا.'), 'entraxe-type'),
            no(same(R`$a=20$ mm`), L('Le module a été oublié : $\\frac{60-20}{2}=20$ n’est pas en mm.', 'The module was forgotten: $\\frac{60-20}{2}=20$ is not in mm.', 'نسينا المعيار: $\\frac{60-20}{2}=20$ ليست بـ mm.'), 'gear-formula')
          ], answer: 0,
          explanation: L(R`$a=\frac{m(Z_2-Z_1)}{2}=\frac{2\times40}{2}=40$ mm.`, R`$a=\frac{m(Z_2-Z_1)}{2}=\frac{2\times40}{2}=40$ mm.`, R`$a=\frac{m(Z_2-Z_1)}{2}=\frac{2\times40}{2}=40$ mm.`) }
      ],
      apply: [
        { id: 't9-a1', difficulty: 2, skill: L('Retrouver les dents (extérieur)', 'Finding the teeth (external)', 'إيجاد الأسنان (خارجي)'),
          stem: L(R`On impose $a=90$ mm, $m=2$ mm et $r=\frac{Z_1}{Z_2}=\frac12$, contact extérieur. Combien de dents ont les roues ?`, R`We set $a=90$ mm, $m=2$ mm and $r=\frac{Z_1}{Z_2}=\frac12$, external contact. How many teeth do the wheels have?`, R`نفرض $a=90$ mm و$m=2$ mm و$r=\frac{Z_1}{Z_2}=\frac12$، تماس خارجي. كم سنا للعجلتين؟`),
          options: [
            ok(same(R`$Z_1=30$ et $Z_2=60$`)),
            no(same(R`$Z_1=60$ et $Z_2=120$`), L('Le module a été oublié dans $Z_2=\\frac{2a}{m(1+r)}$.', 'The module was forgotten in $Z_2=\\frac{2a}{m(1+r)}$.', 'نسينا المعيار في $Z_2=\\frac{2a}{m(1+r)}$.'), 'gear-formula'),
            no(same(R`$Z_1=15$ et $Z_2=30$`), L('On a pris $a$ au lieu de $2a$ : l’entraxe est une demi-somme.', 'Used $a$ instead of $2a$: the centre distance is a half-sum.', 'أخذنا $a$ بدل $2a$: المسافة نصف مجموع.'), 'diam-radius'),
            no(same(R`$Z_1=90$ et $Z_2=180$`), L('Formule du contact intérieur, $1-r$ au lieu de $1+r$.', 'Internal-contact formula, $1-r$ instead of $1+r$.', 'صيغة التماس الداخلي، $1-r$ بدل $1+r$.'), 'entraxe-type')
          ], answer: 0,
          explanation: L(R`$Z_2=\frac{2\times90}{2(1+\frac12)}=\frac{180}{3}=60$ ; $Z_1=\frac12\times60=30$. Contrôle : $a=\frac{2\times90}{2}=90$ mm.`, R`$Z_2=\frac{2\times90}{2(1+\frac12)}=\frac{180}{3}=60$; $Z_1=\frac12\times60=30$. Check: $a=\frac{2\times90}{2}=90$ mm.`, R`$Z_2=\frac{2\times90}{2(1+\frac12)}=\frac{180}{3}=60$؛ $Z_1=\frac12\times60=30$. تحقق: $a=\frac{2\times90}{2}=90$ mm.`) },
        { id: 't9-a2', difficulty: 2, skill: L('Retrouver les dents (intérieur)', 'Finding the teeth (internal)', 'إيجاد الأسنان (داخلي)'),
          stem: L(R`Un pignon tourne dans une couronne : $a=30$ mm, $m=2$ mm, $r=\frac{Z_1}{Z_2}=\frac13$. Que valent $Z_1$ et $Z_2$ ?`, R`A pinion turns inside a ring gear: $a=30$ mm, $m=2$ mm, $r=\frac{Z_1}{Z_2}=\frac13$. What are $Z_1$ and $Z_2$?`, R`ترس يدور داخل تاج: $a=30$ mm و$m=2$ mm و$r=\frac{Z_1}{Z_2}=\frac13$. كم يساوي $Z_1$ و$Z_2$؟`),
          options: [
            ok(same(R`$Z_1=15$ et $Z_2=45$`)),
            no(N(R`$Z_1=7{,}5$ et $Z_2=22{,}5$`), L('Formule extérieure ($1+r$) ; le résultat non entier aurait dû alerter.', 'External formula ($1+r$); the non-whole result should have been a warning.', 'الصيغة الخارجية ($1+r$)؛ النتيجة غير الصحيحة كان يجب أن تنبه.'), 'entraxe-type'),
            no(same(R`$Z_1=30$ et $Z_2=90$`), L('Le module a été oublié.', 'The module was forgotten.', 'نسينا المعيار.'), 'gear-formula'),
            no(same(R`$Z_1=45$ et $Z_2=15$`), L('Le pignon (dans la couronne) a moins de dents que la couronne.', 'The pinion (inside the ring) has fewer teeth than the ring.', 'الترس (داخل التاج) له أسنان أقل من التاج.'), 'ratio-inverse')
          ], answer: 0,
          explanation: L(R`$Z_2=\frac{2\times30}{2(1-\frac13)}=\frac{60}{4/3}=45$ ; $Z_1=15$. Contrôle : $\frac{2(45-15)}{2}=30$ mm.`, R`$Z_2=\frac{2\times30}{2(1-\frac13)}=\frac{60}{4/3}=45$; $Z_1=15$. Check: $\frac{2(45-15)}{2}=30$ mm.`, R`$Z_2=\frac{2\times30}{2(1-\frac13)}=\frac{60}{4/3}=45$؛ $Z_1=15$. تحقق: $\frac{2(45-15)}{2}=30$ mm.`) }
      ],
      mastery: [
        { id: 't9-m1', difficulty: 3, skill: L('Données compatibles ?', 'Compatible data?', 'معطيات متوافقة؟'),
          stem: L(R`Un cahier des charges impose $a=100$ mm, $m=3$ mm et $r=\frac12$ (contact extérieur). Que conclure ?`, R`A specification requires $a=100$ mm, $m=3$ mm and $r=\frac12$ (external contact). What do you conclude?`, R`دفتر تحملات يفرض $a=100$ mm و$m=3$ mm و$r=\frac12$ (تماس خارجي). ماذا تستنتج؟`),
          options: [
            ok(L(R`Impossible : $Z_2=\frac{200}{4{,}5}\approx44{,}4$ n’est pas entier`, R`Impossible: $Z_2=\frac{200}{4.5}\approx44.4$ is not a whole number`, R`مستحيل: $Z_2=\frac{200}{4{,}5}\approx44{,}4$ ليس عددا صحيحا`)),
            no(same(R`$Z_1=22$ et $Z_2=44$`), L('En arrondissant, l’entraxe devient $\\frac{3\\times66}{2}=99$ mm, pas $100$.', 'Rounding makes the centre distance $\\frac{3\\times66}{2}=99$ mm, not $100$.', 'بالتقريب تصبح المسافة $\\frac{3\\times66}{2}=99$ mm وليس $100$.'), 'gear-formula'),
            no(same(R`$Z_1=23$ et $Z_2=45$`), L('Ce couple ne respecte même plus $r=\\frac12$, et $a=102$ mm.', 'This pair no longer even keeps $r=\\frac12$, and $a=102$ mm.', 'هذا الزوج لا يحترم حتى $r=\\frac12$، و$a=102$ mm.'), 'gear-formula'),
            no(N(R`$Z_2\approx66{,}7$`), L('$\\frac{2a}{m}$ est $Z_1+Z_2$, pas $Z_2$ ; et ce n’est pas un entier non plus.', '$\\frac{2a}{m}$ is $Z_1+Z_2$, not $Z_2$; and it is not whole either.', '$\\frac{2a}{m}$ هو $Z_1+Z_2$ وليس $Z_2$؛ وليس عددا صحيحا أيضا.'), 'entraxe-type')
          ], answer: 0,
          explanation: L(R`$Z_2=\frac{2a}{m(1+r)}=\frac{200}{3\times1{,}5}\approx44{,}4$ : non entier, donc ces trois exigences sont incompatibles ; il faut changer $a$ ou $m$.`, R`$Z_2=\frac{2a}{m(1+r)}=\frac{200}{3\times1.5}\approx44.4$: not whole, so these three requirements are incompatible; $a$ or $m$ must change.`, R`$Z_2=\frac{2a}{m(1+r)}=\frac{200}{3\times1{,}5}\approx44{,}4$: ليس صحيحا، إذن المتطلبات الثلاثة غير متوافقة؛ يجب تغيير $a$ أو $m$.`) },
        { id: 't9-m2', difficulty: 3, skill: L('Dimensionner une paire', 'Sizing a pair', 'تحديد أبعاد زوج'),
          stem: L(R`Contact extérieur : $a=75$ mm, $m=2{,}5$ mm, $r=\frac13$. Que valent $Z_1$ et $Z_2$ ?`, R`External contact: $a=75$ mm, $m=2.5$ mm, $r=\frac13$. What are $Z_1$ and $Z_2$?`, R`تماس خارجي: $a=75$ mm و$m=2{,}5$ mm و$r=\frac13$. كم يساوي $Z_1$ و$Z_2$؟`),
          options: [
            ok(same(R`$Z_1=15$ et $Z_2=45$`)),
            no(N(R`$Z_1=7{,}5$ et $Z_2=22{,}5$`), L('On a utilisé $a$ au lieu de $2a$.', 'Used $a$ instead of $2a$.', 'استعملنا $a$ بدل $2a$.'), 'diam-radius'),
            no(same(R`$Z_1=45$ et $Z_2=15$`), L('$Z_1$ est le pignon menant : avec $r=\\frac13$, c’est la plus petite roue.', '$Z_1$ is the driving pinion: with $r=\\frac13$, it is the smaller wheel.', '$Z_1$ هو الترس القائد: مع $r=\\frac13$ هو العجلة الأصغر.'), 'ratio-inverse'),
            no(same(R`$Z_1=30$ et $Z_2=90$`), L('Formule intérieure ($1-r$).', 'Internal formula ($1-r$).', 'الصيغة الداخلية ($1-r$).'), 'entraxe-type')
          ], answer: 0,
          explanation: L(R`$Z_1+Z_2=\frac{2a}{m}=60$ et $Z_2=\frac{60}{1+\frac13}=45$, $Z_1=15$ ; $d_1=37{,}5$ mm, $d_2=112{,}5$ mm, $a=75$ mm.`, R`$Z_1+Z_2=\frac{2a}{m}=60$ and $Z_2=\frac{60}{1+\frac13}=45$, $Z_1=15$; $d_1=37.5$ mm, $d_2=112.5$ mm, $a=75$ mm.`, R`$Z_1+Z_2=\frac{2a}{m}=60$ و$Z_2=\frac{60}{1+\frac13}=45$ و$Z_1=15$؛ $d_1=37{,}5$ mm و$d_2=112{,}5$ mm و$a=75$ mm.`) }
      ]
    }
  };

  /* ───────── t10 · Types d'engrenages ───────── */
  S.concepts.t10 = {
    sci: L(
R`<p>Le choix d’un engrenage dépend d’abord de la <strong>position des axes</strong> d’entrée et de sortie.</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>Type</th><th>Axes</th><th>Points à retenir</th></tr></thead>
<tbody><tr><td>cylindrique à denture droite</td><td>parallèles</td><td>sens inversé ; le plus courant et économique ; pas d’effort axial</td></tr>
<tr><td>cylindrique hélicoïdal</td><td>parallèles</td><td>sens inversé ; contact progressif, donc moins de bruit ; crée un effort axial</td></tr>
<tr><td>à contact intérieur</td><td>parallèles</td><td>même sens ; pignon dans une couronne ; compact</td></tr>
<tr><td>conique</td><td>concourants (souvent à $90°$)</td><td>réglage : faire coïncider les sommets des cônes</td></tr>
<tr><td>pignon-crémaillère</td><td>—</td><td>transforme rotation ↔ translation</td></tr>
<tr><td>roue et vis sans fin</td><td>orthogonaux non concourants</td><td>très grande réduction, $r=\frac{Z_{\text{vis}}}{Z_{\text{roue}}}$ ($Z_{\text{vis}}$ = nombre de filets) ; souvent irréversible</td></tr></tbody></table></div>
<aside class="su-focus" data-kind="obs"><p><strong>Irréversible</strong> veut dire que la roue ne peut pas entraîner la vis : une charge suspendue ne fait pas redescendre le treuil quand le moteur s’arrête. C’est une sécurité.</p></aside>
<div class="su-def"><p><strong>Synchroniseur</strong> (boîte de vitesses) : avant d’accoupler deux arbres qui tournent, il égalise leurs vitesses par frottement, puis les crabots les lient (crabotage) sans choc.</p></div>`,
R`<p>The choice of a gear depends first on the <strong>position of the axes</strong> of input and output.</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>Type</th><th>Axes</th><th>Key points</th></tr></thead>
<tbody><tr><td>spur gear (straight teeth)</td><td>parallel</td><td>direction reversed; the most common and cheapest; no axial force</td></tr>
<tr><td>helical gear</td><td>parallel</td><td>direction reversed; gradual contact, so less noise; creates an axial force</td></tr>
<tr><td>internal gear</td><td>parallel</td><td>same direction; pinion inside a ring gear; compact</td></tr>
<tr><td>bevel gear</td><td>intersecting (often at $90°$)</td><td>adjustment: make the cone apexes coincide</td></tr>
<tr><td>rack and pinion</td><td>—</td><td>turns rotation ↔ translation</td></tr>
<tr><td>worm and wheel</td><td>orthogonal, non-intersecting</td><td>very large reduction, $r=\frac{Z_{\text{worm}}}{Z_{\text{wheel}}}$ ($Z_{\text{worm}}$ = number of starts); often irreversible</td></tr></tbody></table></div>
<aside class="su-focus" data-kind="obs"><p><strong>Irreversible</strong> means the wheel cannot drive the worm: a hanging load does not run the winch back down when the motor stops. It is a safety feature.</p></aside>
<div class="su-def"><p><strong>Synchroniser</strong> (gearbox): before coupling two turning shafts, it equalises their speeds by friction, then the dogs lock them (dog clutching) without a shock.</p></div>`,
R`<p>اختيار المسننة يتعلق أولا بـ<strong>وضعية محاور</strong> الدخول والخروج.</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>النوع</th><th>المحاور</th><th>ما يجب تذكره</th></tr></thead>
<tbody><tr><td>أسطوانية بأسنان مستقيمة</td><td>متوازية</td><td>الاتجاه معكوس؛ الأكثر استعمالا والأقل تكلفة؛ لا جهد محوري</td></tr>
<tr><td>أسطوانية حلزونية</td><td>متوازية</td><td>الاتجاه معكوس؛ تماس تدريجي إذن ضجيج أقل؛ تحدث جهدا محوريا</td></tr>
<tr><td>بتماس داخلي</td><td>متوازية</td><td>نفس الاتجاه؛ ترس داخل تاج؛ مدمجة</td></tr>
<tr><td>مخروطية</td><td>متقاطعة (غالبا بـ $90°$)</td><td>الضبط: جعل رأسي المخروطين منطبقين</td></tr>
<tr><td>ترس وجريدة مسننة</td><td>—</td><td>تحول الدوران ↔ الإزاحة</td></tr>
<tr><td>عجلة ولولب لا نهائي</td><td>متعامدة غير متقاطعة</td><td>تخفيض كبير جدا، $r=\frac{Z_{\text{اللولب}}}{Z_{\text{العجلة}}}$ ($Z_{\text{اللولب}}$ = عدد الخيوط)؛ غالبا غير عكوسة</td></tr></tbody></table></div>
<aside class="su-focus" data-kind="obs"><p><strong>غير عكوسة</strong> يعني أن العجلة لا تستطيع إدارة اللولب: الحمولة المعلقة لا تنزل الرافعة عندما يتوقف المحرك. إنها وسيلة أمان.</p></aside>
<div class="su-def"><p><strong>المزامن</strong> (علبة السرعات): قبل ربط عمودين يدوران، يساوي سرعتيهما بالاحتكاك، ثم تربطهما المخالب (الربط بالمخالب) دون صدمة.</p></div>`),
    child: L(
R`<p>Chaque engrenage répond à une question : « où sont les deux arbres ? ».</p>
<p>Côte à côte et parallèles ? Deux roues ordinaires (droites, ou hélicoïdales si on veut moins de bruit). Qui se croisent en se touchant, comme les deux bras d’une équerre ? Des roues coniques. Qui se croisent sans se toucher ? Une vis sans fin : un tour de vis fait avancer la roue d’une seule dent, d’où une énorme réduction.</p>
<p>Et pour passer d’une rotation à un mouvement en ligne droite, comme la direction d’une voiture : un pignon qui roule sur une crémaillère.</p>`,
R`<p>Each gear answers one question: “where are the two shafts?”.</p>
<p>Side by side and parallel? Two ordinary wheels (spur, or helical if you want less noise). Crossing and touching, like the two arms of a set square? Bevel gears. Crossing without touching? A worm: one turn of the screw moves the wheel by just one tooth, hence a huge reduction.</p>
<p>And to go from a rotation to a straight-line motion, like a car’s steering: a pinion rolling along a rack.</p>`,
R`<p>كل مسننة تجيب عن سؤال: «أين يوجد العمودان؟».</p>
<p>جنبا إلى جنب ومتوازيان؟ عجلتان عاديتان (مستقيمتان، أو حلزونيتان إذا أردنا ضجيجا أقل). يتقاطعان ويتلامسان مثل ضلعي الكوس؟ عجلات مخروطية. يتقاطعان دون أن يتلامسا؟ لولب لا نهائي: دورة واحدة من اللولب تقدم العجلة بسن واحدة فقط، ومن هنا التخفيض الكبير.</p>
<p>وللانتقال من دوران إلى حركة مستقيمة، مثل مقود السيارة: ترس يتدحرج على جريدة مسننة.</p>`),
    stages: {
      understand: [
        { id: 't10-u1', difficulty: 1, skill: L('Axes concourants', 'Intersecting axes', 'محاور متقاطعة'),
          stem: L('Pour transmettre une rotation entre deux arbres concourants à $90°$, on utilise :', 'To transmit rotation between two shafts intersecting at $90°$, one uses:', 'لنقل دوران بين عمودين متقاطعين بزاوية $90°$ نستعمل:'),
          options: [
            ok(L('un engrenage conique', 'a bevel gear', 'مسننة مخروطية')),
            no(L('un engrenage cylindrique hélicoïdal', 'a helical gear', 'مسننة أسطوانية حلزونية'), L('Les engrenages cylindriques relient des axes parallèles.', 'Cylindrical gears connect parallel axes.', 'المسننات الأسطوانية تربط محاور متوازية.'), 'gear-type'),
            no(L('un pignon-crémaillère', 'a rack and pinion', 'ترسا وجريدة مسننة'), L('Il transforme une rotation en translation ; il ne relie pas deux arbres tournants.', 'It turns rotation into translation; it does not connect two turning shafts.', 'يحول الدوران إلى إزاحة؛ لا يربط عمودين دوارين.'), 'gear-type'),
            no(L('un engrenage à contact intérieur', 'an internal gear', 'مسننة بتماس داخلي'), L('Le contact intérieur relie aussi des axes parallèles.', 'Internal contact also connects parallel axes.', 'التماس الداخلي يربط أيضا محاور متوازية.'), 'gear-type')
          ], answer: 0,
          explanation: L('Axes concourants → engrenage conique ; on règle en faisant coïncider les sommets des cônes.', 'Intersecting axes → bevel gear; it is adjusted by making the cone apexes coincide.', 'محاور متقاطعة ← مسننة مخروطية؛ تضبط بجعل رأسي المخروطين منطبقين.') },
        { id: 't10-u2', difficulty: 1, skill: L('Garder le sens', 'Keeping the direction', 'الحفاظ على الاتجاه'),
          stem: L('Axes parallèles, sortie dans le même sens que l’entrée, en un seul étage : quel engrenage ?', 'Parallel axes, output in the same direction as the input, in one stage: which gear?', 'محاور متوازية، الخروج في نفس اتجاه الدخول، بطابق واحد: أي مسننة؟'),
          options: [
            ok(L('un engrenage à contact intérieur', 'an internal gear', 'مسننة بتماس داخلي')),
            no(L('un engrenage cylindrique à denture droite', 'a spur gear', 'مسننة أسطوانية بأسنان مستقيمة'), L('Un contact extérieur inverse le sens.', 'An external contact reverses the direction.', 'التماس الخارجي يعكس الاتجاه.'), 'sign-contact'),
            no(L('un engrenage hélicoïdal', 'a helical gear', 'مسننة حلزونية'), L('Contact extérieur lui aussi : le sens est inversé.', 'Also an external contact: the direction is reversed.', 'تماس خارجي أيضا: الاتجاه معكوس.'), 'sign-contact'),
            no(L('une roue et vis sans fin', 'a worm and wheel', 'عجلة ولولب لا نهائي'), L('Ses axes sont orthogonaux, pas parallèles.', 'Its axes are orthogonal, not parallel.', 'محاورها متعامدة وليست متوازية.'), 'gear-type')
          ], answer: 0,
          explanation: L('Un pignon dans une couronne : axes parallèles, même sens de rotation, ensemble compact.', 'A pinion inside a ring gear: parallel axes, same direction of rotation, compact set.', 'ترس داخل تاج: محاور متوازية، نفس اتجاه الدوران، مجموعة مدمجة.') },
        { id: 't10-u3', difficulty: 1, skill: L('Denture hélicoïdale', 'Helical teeth', 'الأسنان الحلزونية'),
          stem: L('Par rapport à une denture droite, une denture hélicoïdale :', 'Compared with straight teeth, helical teeth:', 'مقارنة بالأسنان المستقيمة، الأسنان الحلزونية:'),
          options: [
            ok(L('est moins bruyante, mais crée un effort axial', 'are quieter, but create an axial force', 'أقل ضجيجا لكنها تحدث جهدا محوريا')),
            no(L('est plus bruyante et sans effort axial', 'are noisier and have no axial force', 'أكثر ضجيجا وبدون جهد محوري'), L('C’est l’inverse : le contact progressif réduit le bruit, et l’hélice pousse l’arbre selon son axe.', 'It is the other way round: gradual contact reduces noise, and the helix pushes the shaft along its axis.', 'العكس: التماس التدريجي يقلل الضجيج، والحلزون يدفع العمود على طول محوره.'), 'gear-type'),
            no(L('permet de relier des axes concourants', 'can connect intersecting axes', 'تسمح بربط محاور متقاطعة'), L('Les cylindriques hélicoïdaux relient des axes parallèles.', 'Helical cylindrical gears connect parallel axes.', 'المسننات الأسطوانية الحلزونية تربط محاور متوازية.'), 'gear-type'),
            no(L('conserve le sens de rotation', 'keep the direction of rotation', 'تحافظ على اتجاه الدوران'), L('En contact extérieur, le sens est inversé comme pour une denture droite.', 'In external contact, the direction is reversed as with straight teeth.', 'في التماس الخارجي الاتجاه معكوس كما في الأسنان المستقيمة.'), 'sign-contact')
          ], answer: 0,
          explanation: L('Contact progressif → moins de bruit et de chocs ; dents inclinées → effort axial à reprendre par les paliers.', 'Gradual contact → less noise and fewer shocks; inclined teeth → an axial force the bearings must take.', 'تماس تدريجي ← ضجيج وصدمات أقل؛ أسنان مائلة ← جهد محوري يجب أن تتحمله المساند.') }
      ],
      apply: [
        { id: 't10-a1', difficulty: 2, skill: L('Rapport d’une vis sans fin', 'Ratio of a worm gear', 'نسبة اللولب اللانهائي'),
          stem: L(R`Une vis sans fin à $2$ filets entraîne une roue de $50$ dents. La vis tourne à $1500$ tr/min. À quelle vitesse tourne la roue ?`, R`A $2$-start worm drives a $50$-tooth wheel. The worm turns at $1500$ rpm. How fast does the wheel turn?`, R`لولب لا نهائي بـ $2$ خيطين يدير عجلة بـ $50$ سنا. اللولب يدور بـ $1500$ tr/min. بأي سرعة تدور العجلة؟`),
          options: [
            ok(same(R`$N_s=60$ tr/min`)),
            no(same(R`$N_s=30$ tr/min`), L('On a compté $1$ filet : ici la vis en a $2$, donc $r=\\frac{2}{50}$.', 'Counted $1$ start: here the worm has $2$, so $r=\\frac{2}{50}$.', 'عددنا خيطا واحدا: هنا للولب خيطان، إذن $r=\\frac{2}{50}$.'), 'gear-type'),
            no(same(R`$N_s=37\,500$ tr/min`), L('Rapport inversé : une vis sans fin réduit fortement la vitesse.', 'Ratio inverted: a worm gear greatly reduces speed.', 'نسبة مقلوبة: اللولب اللانهائي يخفض السرعة كثيرا.'), 'ratio-inverse'),
            no(same(R`$N_s=1500$ tr/min`), L('La roue ne tourne pas à la vitesse de la vis.', 'The wheel does not turn at the worm’s speed.', 'العجلة لا تدور بسرعة اللولب.'), 'ratio-inverse')
          ], answer: 0,
          explanation: L(R`$r=\frac{Z_{\text{vis}}}{Z_{\text{roue}}}=\frac{2}{50}=\frac{1}{25}$ ; $N_s=\frac{1500}{25}=60$ tr/min.`, R`$r=\frac{Z_{\text{worm}}}{Z_{\text{wheel}}}=\frac{2}{50}=\frac{1}{25}$; $N_s=\frac{1500}{25}=60$ rpm.`, R`$r=\frac{Z_{\text{اللولب}}}{Z_{\text{العجلة}}}=\frac{2}{50}=\frac{1}{25}$؛ $N_s=\frac{1500}{25}=60$ tr/min.`) },
        { id: 't10-a2', difficulty: 2, skill: L('Irréversibilité', 'Irreversibility', 'عدم العكوسية'),
          stem: L('Pourquoi monte-t-on souvent une roue et vis sans fin irréversible sur un monte-charge ?', 'Why is an irreversible worm and wheel often fitted to a goods lift?', 'لماذا نركب غالبا عجلة ولولبا لا نهائيا غير عكوس في رافعة الحمولة؟'),
          options: [
            ok(L('Pour que la charge ne puisse pas faire tourner le mécanisme à l’envers quand le moteur s’arrête', 'So the load cannot turn the mechanism backwards when the motor stops', 'كي لا تستطيع الحمولة إدارة الآلية في الاتجاه المعاكس عندما يتوقف المحرك')),
            no(L('Pour augmenter le rendement', 'To increase the efficiency', 'لزيادة المردود'), L('Une vis sans fin irréversible a au contraire un rendement faible (beaucoup de frottement).', 'An irreversible worm gear actually has a low efficiency (lots of friction).', 'اللولب اللانهائي غير العكوس له بالعكس مردود ضعيف (احتكاك كثير).'), 'gear-type'),
            no(L('Pour faire tourner la charge plus vite', 'To make the load move faster', 'لجعل الحمولة تتحرك أسرع'), L('C’est un très grand réducteur : la sortie est lente.', 'It is a very large reducer: the output is slow.', 'إنه مخفض كبير جدا: الخروج بطيء.'), 'ratio-inverse'),
            no(L('Pour garder le même sens de rotation', 'To keep the same direction of rotation', 'للحفاظ على نفس اتجاه الدوران'), L('Les axes sont orthogonaux : parler de « même sens » n’a pas de sens ici, et ce n’est pas le but.', 'The axes are orthogonal: “same direction” means nothing here, and it is not the aim.', 'المحاور متعامدة: «نفس الاتجاه» لا معنى له هنا، وليس هو الهدف.'), 'gear-type')
          ], answer: 0,
          explanation: L('Irréversible : la roue ne peut pas entraîner la vis. La charge reste en place même sans frein moteur : c’est une sécurité.', 'Irreversible: the wheel cannot drive the worm. The load stays in place even without a motor brake: it is a safety feature.', 'غير عكوس: العجلة لا تستطيع إدارة اللولب. الحمولة تبقى في مكانها حتى بدون فرامل المحرك: إنها وسيلة أمان.') }
      ],
      mastery: [
        { id: 't10-m1', difficulty: 3, skill: L('Choisir un engrenage', 'Choosing a gear', 'اختيار مسننة'),
          stem: L(R`On veut une réduction $r=\frac{1}{40}$ en un seul étage, dans un faible encombrement, entre deux arbres orthogonaux qui ne se coupent pas. Quel engrenage choisir ?`, R`We want a reduction $r=\frac{1}{40}$ in a single stage, in a small space, between two orthogonal shafts that do not intersect. Which gear should be chosen?`, R`نريد تخفيضا $r=\frac{1}{40}$ في طابق واحد، في حيز صغير، بين عمودين متعامدين غير متقاطعين. أي مسننة نختار؟`),
          options: [
            ok(L('une roue et vis sans fin à un filet, roue de $40$ dents', 'a single-start worm with a $40$-tooth wheel', 'عجلة ولولب لا نهائي بخيط واحد، عجلة بـ $40$ سنا')),
            no(L('un engrenage conique de $10$ et $400$ dents', 'a bevel gear with $10$ and $400$ teeth', 'مسننة مخروطية بـ $10$ و$400$ سنا'), L('Axes concourants seulement, et une roue de $400$ dents est énorme.', 'Intersecting axes only, and a $400$-tooth wheel is huge.', 'محاور متقاطعة فقط، وعجلة بـ $400$ سنا ضخمة.'), 'gear-type'),
            no(L('deux roues cylindriques de $20$ et $800$ dents', 'two spur wheels with $20$ and $800$ teeth', 'عجلتان أسطوانيتان بـ $20$ و$800$ سنا'), L('Axes parallèles, et encombrement énorme.', 'Parallel axes, and a huge size.', 'محاور متوازية وحجم ضخم.'), 'gear-type'),
            no(L('un pignon-crémaillère', 'a rack and pinion', 'ترس وجريدة مسننة'), L('Il transforme la rotation en translation ; la sortie ne tourne pas.', 'It turns rotation into translation; the output does not rotate.', 'يحول الدوران إلى إزاحة؛ الخروج لا يدور.'), 'gear-type')
          ], answer: 0,
          explanation: L(R`Axes orthogonaux non concourants et grande réduction : vis sans fin, $r=\frac{1}{40}$ avec $1$ filet et $40$ dents.`, R`Orthogonal non-intersecting axes and a large reduction: worm gear, $r=\frac{1}{40}$ with $1$ start and $40$ teeth.`, R`محاور متعامدة غير متقاطعة وتخفيض كبير: لولب لا نهائي، $r=\frac{1}{40}$ بخيط واحد و$40$ سنا.`) },
        { id: 't10-m2', difficulty: 3, skill: L('Le synchroniseur', 'The synchroniser', 'المزامن'),
          stem: L('Dans une boîte de vitesses, quel est le rôle du synchroniseur ?', 'In a gearbox, what is the role of the synchroniser?', 'في علبة السرعات، ما دور المزامن؟'),
          options: [
            ok(L('Égaliser les vitesses de deux éléments en rotation avant de les lier par crabotage', 'To equalise the speeds of two turning parts before locking them with dogs', 'مساواة سرعتي عنصرين يدوران قبل ربطهما بالمخالب')),
            no(L('Changer le nombre de dents d’une roue', 'To change the number of teeth of a wheel', 'تغيير عدد أسنان عجلة'), L('Le nombre de dents d’une roue est fixé à la fabrication.', 'A wheel’s number of teeth is fixed when it is made.', 'عدد أسنان العجلة محدد عند الصنع.'), 'gear-type'),
            no(L('Inverser le sens de rotation', 'To reverse the direction of rotation', 'عكس اتجاه الدوران'), L('La marche arrière s’obtient avec une roue intermédiaire, pas avec le synchroniseur.', 'Reverse gear uses an idler wheel, not the synchroniser.', 'الرجوع إلى الخلف يتم بعجلة وسيطة وليس بالمزامن.'), 'sign-contact'),
            no(L('Rendre la transmission irréversible', 'To make the transmission irreversible', 'جعل النقل غير عكوس'), L('C’est une propriété de certaines vis sans fin, pas du synchroniseur.', 'That is a property of some worm gears, not of the synchroniser.', 'هذه خاصية بعض اللوالب اللانهائية وليس المزامن.'), 'gear-type')
          ], answer: 0,
          explanation: L('Le synchroniseur amène par frottement les deux éléments à la même vitesse, puis les crabots les accouplent sans choc.', 'The synchroniser brings the two parts to the same speed by friction, then the dogs couple them without a shock.', 'المزامن يوصل العنصرين إلى نفس السرعة بالاحتكاك، ثم تربطهما المخالب دون صدمة.') }
      ]
    }
  };
})(window.SUITES);
