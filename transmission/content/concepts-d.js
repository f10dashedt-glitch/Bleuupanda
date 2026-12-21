/* Transmission de puissance · concepts t11–t13: motion transformation, joining two parts, the full-chain method.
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

  /* ───────── t11 · Transformation de mouvement ───────── */
  S.concepts.t11 = {
    sci: L(
R`<p>Beaucoup de récepteurs se déplacent en ligne droite (table de machine, piston, porte). Des mécanismes transforment la rotation en translation. On note $n$ le nombre de tours, $N$ la fréquence en tr/min et $C$ la course (le déplacement).</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>Mécanisme</th><th>Course</th><th>Vitesse</th></tr></thead>
<tbody><tr><td>vis-écrou ($p$ = pas réel, mm)</td><td>$C=n\cdot p$</td><td>$V=N\cdot p$</td></tr>
<tr><td>pignon-crémaillère</td><td>$C=n\,\pi\,m\,Z$</td><td>$V=N\,\pi\,m\,Z$</td></tr>
<tr><td>excentrique (came)</td><td>$C=2e$</td><td>—</td></tr>
<tr><td>bielle-manivelle</td><td>$C=2R_{\text{manivelle}}$</td><td>—</td></tr></tbody></table></div>
<p>Pour le pignon-crémaillère, un tour fait avancer la crémaillère du périmètre primitif $\pi d=\pi mZ$ ; on peut aussi écrire $V=R\,\omega$ avec $R=\frac{mZ}{2}$.</p>
<div class="su-key"><p><strong>Pompe à piston</strong> (bielle-manivelle) : à chaque tour, le piston balaie le volume $C\times\pi R_{\text{piston}}^2$, donc le débit vaut $Q=N\cdot C\cdot\pi R_{\text{piston}}^2$.</p></div>
<aside class="su-focus" data-kind="cond"><p>Avec $N$ en tr/min et des longueurs en mm, $V=N\cdot p$ est en mm/min. Pour passer en m/s, on divise par $60\,000$ ($1000$ pour les mm, $60$ pour les minutes).</p></aside>`,
R`<p>Many receivers move in a straight line (machine table, piston, door). Mechanisms turn rotation into translation. Write $n$ for the number of turns, $N$ for the frequency in rpm and $C$ for the stroke (the displacement).</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>Mechanism</th><th>Stroke</th><th>Speed</th></tr></thead>
<tbody><tr><td>screw and nut ($p$ = real pitch, mm)</td><td>$C=n\cdot p$</td><td>$V=N\cdot p$</td></tr>
<tr><td>rack and pinion</td><td>$C=n\,\pi\,m\,Z$</td><td>$V=N\,\pi\,m\,Z$</td></tr>
<tr><td>eccentric (cam)</td><td>$C=2e$</td><td>—</td></tr>
<tr><td>crank and connecting rod</td><td>$C=2R_{\text{crank}}$</td><td>—</td></tr></tbody></table></div>
<p>For the rack and pinion, one turn moves the rack by the pitch circumference $\pi d=\pi mZ$; you can also write $V=R\,\omega$ with $R=\frac{mZ}{2}$.</p>
<div class="su-key"><p><strong>Piston pump</strong> (crank and rod): each turn, the piston sweeps the volume $C\times\pi R_{\text{piston}}^2$, so the flow is $Q=N\cdot C\cdot\pi R_{\text{piston}}^2$.</p></div>
<aside class="su-focus" data-kind="cond"><p>With $N$ in rpm and lengths in mm, $V=N\cdot p$ is in mm/min. To get m/s, divide by $60\,000$ ($1000$ for the mm, $60$ for the minutes).</p></aside>`,
R`<p>كثير من المستقبلات تتحرك في خط مستقيم (طاولة آلة، مكبس، باب). آليات تحول الدوران إلى إزاحة. نرمز بـ $n$ لعدد الدورات وبـ $N$ للتردد بـ tr/min وبـ $C$ للشوط (الانتقال).</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>الآلية</th><th>الشوط</th><th>السرعة</th></tr></thead>
<tbody><tr><td>لولب وصامولة ($p$ الخطوة الحقيقية بـ mm)</td><td>$C=n\cdot p$</td><td>$V=N\cdot p$</td></tr>
<tr><td>ترس وجريدة مسننة</td><td>$C=n\,\pi\,m\,Z$</td><td>$V=N\,\pi\,m\,Z$</td></tr>
<tr><td>لامركزي (حدبة)</td><td>$C=2e$</td><td>—</td></tr>
<tr><td>ذراع ومرفق</td><td>$C=2R_{\text{المرفق}}$</td><td>—</td></tr></tbody></table></div>
<p>بالنسبة للترس والجريدة، دورة واحدة تقدم الجريدة بالمحيط الابتدائي $\pi d=\pi mZ$؛ ويمكن أيضا كتابة $V=R\,\omega$ مع $R=\frac{mZ}{2}$.</p>
<div class="su-key"><p><strong>مضخة بمكبس</strong> (ذراع ومرفق): في كل دورة يكنس المكبس الحجم $C\times\pi R_{\text{المكبس}}^2$، إذن الصبيب $Q=N\cdot C\cdot\pi R_{\text{المكبس}}^2$.</p></div>
<aside class="su-focus" data-kind="cond"><p>مع $N$ بـ tr/min والأطوال بـ mm تكون $V=N\cdot p$ بـ mm/min. للمرور إلى m/s نقسم على $60\,000$ ($1000$ للمليمتر و$60$ للدقائق).</p></aside>`),
    child: L(
R`<p>Un tire-bouchon, c’est une vis : chaque tour le fait descendre d’un pas dans le bouchon. Dix tours, dix pas : $C=n\times p$.</p>
<p>Le pignon-crémaillère, c’est une roue dentée qui roule sur une règle dentée, comme une roue de vélo qui roule sur le sol : un tour fait avancer d’un périmètre, $\pi\times d$.</p>
<p>La bielle-manivelle, c’est ton pied sur la pédale : le pied tourne en rond, mais ton genou monte et descend. La course totale vaut deux fois la longueur de la manivelle, du point le plus haut au plus bas.</p>`,
R`<p>A corkscrew is a screw: each turn drives it one pitch into the cork. Ten turns, ten pitches: $C=n\times p$.</p>
<p>A rack and pinion is a gear wheel rolling along a toothed ruler, like a bicycle wheel rolling on the ground: one turn moves it by one circumference, $\pi\times d$.</p>
<p>The crank and rod is your foot on the pedal: the foot goes round in a circle, but your knee goes up and down. The total stroke is twice the crank length, from the highest point to the lowest.</p>`,
R`<p>فتاحة القنينة لولب: كل دورة تنزلها خطوة في السدادة. عشر دورات، عشر خطوات: $C=n\times p$.</p>
<p>الترس والجريدة المسننة عجلة مسننة تتدحرج على مسطرة مسننة، مثل عجلة دراجة تتدحرج على الأرض: دورة واحدة تقدم بمحيط واحد، $\pi\times d$.</p>
<p>الذراع والمرفق هما قدمك على الدواسة: القدم تدور في دائرة، لكن ركبتك تصعد وتنزل. الشوط الكلي يساوي ضعف طول المرفق، من أعلى نقطة إلى أسفلها.</p>`),
    stages: {
      understand: [
        { id: 't11-u1', difficulty: 1, skill: L('Rôle du pignon-crémaillère', 'Role of the rack and pinion', 'دور الترس والجريدة'),
          stem: L('Un système pignon-crémaillère sert à :', 'A rack-and-pinion system is used to:', 'نظام الترس والجريدة المسننة يستعمل لـ:'),
          options: [
            ok(L('transformer une rotation en translation (ou l’inverse)', 'turn a rotation into a translation (or the reverse)', 'تحويل دوران إلى إزاحة (أو العكس)')),
            no(L('relier deux arbres concourants', 'connect two intersecting shafts', 'ربط عمودين متقاطعين'), L('C’est le rôle d’un engrenage conique.', 'That is a bevel gear’s job.', 'هذا دور المسننة المخروطية.'), 'gear-type'),
            no(L('obtenir une très grande réduction irréversible', 'get a very large irreversible reduction', 'الحصول على تخفيض كبير جدا غير عكوس'), L('C’est la roue et vis sans fin.', 'That is the worm and wheel.', 'هذا هو اللولب اللانهائي والعجلة.'), 'gear-type'),
            no(L('lier deux pièces sans mouvement', 'join two parts with no motion', 'ربط قطعتين دون حركة'), L('C’est une liaison encastrement, pas une transformation de mouvement.', 'That is a fixed joint, not a motion transformation.', 'هذا ربط تثبيت وليس تحويلا للحركة.'), 'transform')
          ], answer: 0,
          explanation: L('Le pignon tourne, la crémaillère avance : un tour la déplace de $\\pi mZ$.', 'The pinion turns, the rack moves along: one turn moves it by $\\pi mZ$.', 'الترس يدور والجريدة تتقدم: دورة واحدة تنقلها بـ $\\pi mZ$.') },
        { id: 't11-u2', difficulty: 1, skill: L('Course d’une vis', 'Stroke of a screw', 'شوط اللولب'),
          stem: L(R`Une vis de pas réel $p=2$ mm fait $n=15$ tours dans son écrou fixe. De combien avance-t-elle ?`, R`A screw with real pitch $p=2$ mm makes $n=15$ turns in its fixed nut. How far does it move?`, R`لولب خطوته الحقيقية $p=2$ mm يقوم بـ $n=15$ دورة في صامولته الثابتة. كم يتقدم؟`),
          options: [
            ok(same(R`$C=30$ mm`)),
            no(N(R`$C=7{,}5$ mm`), L('$\\frac{n}{p}$ : chaque tour <em>ajoute</em> un pas, on multiplie.', '$\\frac{n}{p}$: each turn <em>adds</em> one pitch, so multiply.', '$\\frac{n}{p}$: كل دورة <em>تضيف</em> خطوة، إذن نضرب.'), 'transform'),
            no(N(R`$C\approx94{,}2$ mm`), L('Le facteur $\\pi$ appartient au pignon-crémaillère, pas à la vis.', 'The factor $\\pi$ belongs to the rack and pinion, not the screw.', 'المعامل $\\pi$ خاص بالترس والجريدة وليس باللولب.'), 'transform'),
            no(same(R`$C=17$ mm`), L('On a additionné $n$ et $p$.', 'Added $n$ and $p$.', 'جمعنا $n$ و$p$.'), 'transform')
          ], answer: 0,
          explanation: L(R`$C=n\cdot p=15\times2=30$ mm.`, R`$C=n\cdot p=15\times2=30$ mm.`, R`$C=n\cdot p=15\times2=30$ mm.`) },
        { id: 't11-u3', difficulty: 1, skill: L('Course d’un excentrique', 'Stroke of an eccentric', 'شوط اللامركزي'),
          stem: L(R`Un excentrique a une excentricité $e=8$ mm. Quelle est la course du poussoir ?`, R`An eccentric has eccentricity $e=8$ mm. What is the follower’s stroke?`, R`لامركزي لامركزيته $e=8$ mm. ما شوط الدافع؟`),
          options: [
            ok(same(R`$C=16$ mm`)),
            no(same(R`$C=8$ mm`), L('Le poussoir passe de $-e$ à $+e$ : la course est $2e$.', 'The follower goes from $-e$ to $+e$: the stroke is $2e$.', 'الدافع ينتقل من $-e$ إلى $+e$: الشوط $2e$.'), 'transform'),
            no(same(R`$C=4$ mm`), L('On a divisé $e$ par $2$ au lieu de le doubler.', 'Halved $e$ instead of doubling it.', 'قسمنا $e$ على $2$ بدل مضاعفته.'), 'transform'),
            no(N(R`$C\approx50{,}3$ mm`), L('$2\\pi e$ est un périmètre, pas une course.', '$2\\pi e$ is a circumference, not a stroke.', '$2\\pi e$ محيط وليس شوطا.'), 'transform')
          ], answer: 0,
          explanation: L(R`$C=2e=16$ mm.`, R`$C=2e=16$ mm.`, R`$C=2e=16$ mm.`) }
      ],
      apply: [
        { id: 't11-a1', difficulty: 2, skill: L('Vitesse d’une crémaillère', 'Speed of a rack', 'سرعة الجريدة'),
          stem: L(R`Un pignon de module $m=2$ mm et $Z=20$ dents tourne à $N=60$ tr/min. Quelle est la vitesse de la crémaillère ?`, R`A pinion with module $m=2$ mm and $Z=20$ teeth turns at $N=60$ rpm. What is the speed of the rack?`, R`ترس معياره $m=2$ mm وعدد أسنانه $Z=20$ يدور بـ $N=60$ tr/min. ما سرعة الجريدة؟`),
          options: [
            ok(N(R`$V\approx0{,}126$ m/s`)),
            no(N(R`$V\approx0{,}063$ m/s`), L('On a pris le rayon $\\frac{mZ}{2}$ dans $N\\pi\\cdot$ : un tour avance de $\\pi d$, pas de $\\pi R$.', 'Used the radius $\\frac{mZ}{2}$ in $N\\pi\\cdot$: one turn advances by $\\pi d$, not $\\pi R$.', 'أخذنا الشعاع $\\frac{mZ}{2}$ في $N\\pi\\cdot$: الدورة تقدم بـ $\\pi d$ وليس $\\pi R$.'), 'diam-radius'),
            no(N(R`$V\approx7{,}54$ m/s`), L('$7540$ mm/min divisé par $1000$ donne des m/<em>min</em> ; il faut encore diviser par $60$.', '$7540$ mm/min divided by $1000$ gives m/<em>min</em>; still divide by $60$.', '$7540$ mm/min مقسومة على $1000$ تعطي m/<em>min</em>؛ يجب القسمة أيضا على $60$.'), 'mm-m'),
            no(N(R`$V=0{,}04$ m/s`), L('Le facteur $\\pi$ a été oublié : un tour vaut $\\pi mZ$.', 'The factor $\\pi$ was forgotten: one turn is $\\pi mZ$.', 'نسينا المعامل $\\pi$: الدورة تساوي $\\pi mZ$.'), 'transform')
          ], answer: 0,
          explanation: L(R`$V=N\pi mZ=60\times\pi\times40\approx7540$ mm/min, soit $\frac{7540}{60\,000}\approx0{,}126$ m/s.`, R`$V=N\pi mZ=60\times\pi\times40\approx7540$ mm/min, that is $\frac{7540}{60\,000}\approx0.126$ m/s.`, R`$V=N\pi mZ=60\times\pi\times40\approx7540$ mm/min أي $\frac{7540}{60\,000}\approx0{,}126$ m/s.`) },
        { id: 't11-a2', difficulty: 2, skill: L('Vitesse d’un écrou', 'Speed of a nut', 'سرعة الصامولة'),
          stem: L(R`Une vis de pas $p=4$ mm tourne à $N=900$ tr/min et déplace un écrou. Quelle est la vitesse de l’écrou ?`, R`A screw with pitch $p=4$ mm turns at $N=900$ rpm and moves a nut. What is the nut’s speed?`, R`لولب خطوته $p=4$ mm يدور بـ $N=900$ tr/min وينقل صامولة. ما سرعة الصامولة؟`),
          options: [
            ok(N(R`$V=0{,}06$ m/s`)),
            no(N(R`$V=3{,}6$ m/s`), L('$3600$ mm/min $=3{,}6$ m/<em>min</em>, pas m/s.', '$3600$ mm/min $=3.6$ m/<em>min</em>, not m/s.', '$3600$ mm/min $=3{,}6$ m/<em>min</em> وليس m/s.'), 'mm-m'),
            no(same(R`$V=60$ m/s`), L('$60$ est la vitesse en <em>mm</em>/s.', '$60$ is the speed in <em>mm</em>/s.', '$60$ هي السرعة بـ <em>mm</em>/s.'), 'mm-m'),
            no(N(R`$V\approx0{,}188$ m/s`), L('Le facteur $\\pi$ n’intervient pas pour une vis : $V=N\\cdot p$.', 'The factor $\\pi$ does not apply to a screw: $V=N\\cdot p$.', 'المعامل $\\pi$ لا يتدخل في اللولب: $V=N\\cdot p$.'), 'transform')
          ], answer: 0,
          explanation: L(R`$V=N\cdot p=900\times4=3600$ mm/min $=\frac{3600}{60\,000}=0{,}06$ m/s.`, R`$V=N\cdot p=900\times4=3600$ mm/min $=\frac{3600}{60\,000}=0.06$ m/s.`, R`$V=N\cdot p=900\times4=3600$ mm/min $=\frac{3600}{60\,000}=0{,}06$ m/s.`) }
      ],
      mastery: [
        { id: 't11-m1', difficulty: 3, skill: L('Débit d’une pompe', 'Pump flow', 'صبيب مضخة'),
          stem: L(R`Une pompe à piston est mue par une manivelle de rayon $25$ mm. Le piston a un rayon de $20$ mm et la manivelle tourne à $120$ tr/min. Quel est le débit ?`, R`A piston pump is driven by a crank of radius $25$ mm. The piston has radius $20$ mm and the crank turns at $120$ rpm. What is the flow?`, R`مضخة بمكبس يحركها مرفق شعاعه $25$ mm. شعاع المكبس $20$ mm والمرفق يدور بـ $120$ tr/min. ما الصبيب؟`),
          options: [
            ok(N(R`$Q\approx7{,}54$ L/min`)),
            no(N(R`$Q\approx3{,}77$ L/min`), L('La course est $2R_{\\text{manivelle}}=50$ mm, pas $25$ mm.', 'The stroke is $2R_{\\text{crank}}=50$ mm, not $25$ mm.', 'الشوط $2R=50$ mm وليس $25$ mm.'), 'transform'),
            no(N(R`$Q\approx30{,}2$ L/min`), L('On a utilisé $40$ mm (un diamètre) comme rayon du piston.', 'Used $40$ mm (a diameter) as the piston radius.', 'استعملنا $40$ mm (قطرا) كشعاع للمكبس.'), 'diam-radius'),
            no(same(R`$Q\approx7540$ L/min`), L('Erreur de conversion : $1$ m³ $=1000$ L, et $0{,}00754$ m³ $=7{,}54$ L.', 'Conversion error: $1$ m³ $=1000$ L, and $0.00754$ m³ $=7.54$ L.', 'خطأ في التحويل: $1$ m³ $=1000$ L و$0{,}00754$ m³ $=7{,}54$ L.'), 'mm-m')
          ], answer: 0,
          explanation: L(R`$C=2\times25=50$ mm $=0{,}05$ m ; $Q=N\,C\,\pi R^2=120\times0{,}05\times\pi\times0{,}02^2\approx0{,}00754$ m³/min $\approx7{,}54$ L/min.`, R`$C=2\times25=50$ mm $=0.05$ m; $Q=N\,C\,\pi R^2=120\times0.05\times\pi\times0.02^2\approx0.00754$ m³/min $\approx7.54$ L/min.`, R`$C=2\times25=50$ mm $=0{,}05$ m؛ $Q=N\,C\,\pi R^2=120\times0{,}05\times\pi\times0{,}02^2\approx0{,}00754$ m³/min $\approx7{,}54$ L/min.`) },
        { id: 't11-m2', difficulty: 3, skill: L('Nombre de tours', 'Number of turns', 'عدد الدورات'),
          stem: L(R`Une crémaillère doit avancer de $300$ mm. Le pignon a $m=2$ mm et $Z=25$. Combien de tours doit-il faire ?`, R`A rack must move $300$ mm. The pinion has $m=2$ mm and $Z=25$. How many turns must it make?`, R`جريدة يجب أن تتقدم بـ $300$ mm. للترس $m=2$ mm و$Z=25$. كم دورة يجب أن يقوم بها؟`),
          options: [
            ok(N(R`$n\approx1{,}91$ tour`)),
            no(N(R`$n\approx3{,}82$ tours`), L('On a pris un tour $=\\pi R$ avec $R=25$ mm ; un tour avance de $\\pi d=\\pi mZ$.', 'Took one turn $=\\pi R$ with $R=25$ mm; one turn advances by $\\pi d=\\pi mZ$.', 'أخذنا الدورة $=\\pi R$ مع $R=25$ mm؛ الدورة تقدم بـ $\\pi d=\\pi mZ$.'), 'diam-radius'),
            no(same(R`$n=6$ tours`), L('$\\frac{300}{50}$ : le facteur $\\pi$ a été oublié.', '$\\frac{300}{50}$: the factor $\\pi$ was forgotten.', '$\\frac{300}{50}$: نسينا المعامل $\\pi$.'), 'transform'),
            no(N(R`$n\approx0{,}52$ tour`), L('Quotient à l’envers : $\\frac{\\pi mZ}{C}$ au lieu de $\\frac{C}{\\pi mZ}$.', 'Upside-down quotient: $\\frac{\\pi mZ}{C}$ instead of $\\frac{C}{\\pi mZ}$.', 'خارج مقلوب: $\\frac{\\pi mZ}{C}$ بدل $\\frac{C}{\\pi mZ}$.'), 'formula-swap')
          ], answer: 0,
          explanation: L(R`Un tour : $\pi mZ=50\pi\approx157{,}1$ mm ; $n=\frac{300}{157{,}1}\approx1{,}91$ tour.`, R`One turn: $\pi mZ=50\pi\approx157.1$ mm; $n=\frac{300}{157.1}\approx1.91$ turns.`, R`دورة واحدة: $\pi mZ=50\pi\approx157{,}1$ mm؛ $n=\frac{300}{157{,}1}\approx1{,}91$ دورة.`) }
      ]
    }
  };

  /* ───────── t12 · Liaison entre deux solides ───────── */
  S.concepts.t12 = {
    sci: L(
R`<p>Pour lier deux pièces (par exemple fixer une roue dentée sur son arbre), on caractérise la liaison par <strong>cinq critères</strong>, chacun à deux possibilités :</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>Critère</th><th>Les deux cas</th></tr></thead>
<tbody><tr><td>complète / partielle</td><td>aucun mouvement possible / certains mouvements restent possibles</td></tr>
<tr><td>rigide / élastique</td><td>pas de déformation / un élément élastique (ressort, caoutchouc) s’interpose</td></tr>
<tr><td>démontable / indémontable</td><td>on sépare sans rien abîmer / il faut détériorer une pièce</td></tr>
<tr><td>par adhérence / par obstacle</td><td>le frottement (serrage) empêche le glissement / une forme bloque le mouvement</td></tr>
<tr><td>directe / indirecte</td><td>les deux pièces suffisent / un élément intermédiaire est nécessaire</td></tr></tbody></table></div>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th></th><th>Démontable</th><th>Indémontable</th></tr></thead>
<tbody><tr><td><strong>Adhérence</strong></td><td>vis, écrou, boulon, goujon, pincement, tampon tangent (indirecte) ; ajustement incertain (directe)</td><td>collage, agrafage, rivetage à chaud (indirecte) ; ajustement serré, frettage, sertissage (directe)</td></tr>
<tr><td><strong>Obstacle</strong></td><td>clavette, goupille (indirecte) ; cannelures, formes spéciales (directe)</td><td>soudage, rivetage à froid (indirecte)</td></tr></tbody></table></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">Exemple : deux plaques assemblées par un boulon.</div>
<div class="su-board-step" data-role="step">Plus aucun mouvement : complète. Pas d’élément élastique : rigide. On dévisse : démontable.</div>
<div class="su-board-step" data-role="step">C’est le serrage qui empêche le glissement : par adhérence. Le boulon est une pièce en plus : indirecte.</div>
<div class="su-board-step" data-role="concl">Liaison complète, rigide, démontable, par adhérence, indirecte.</div></div>
<aside class="su-focus" data-kind="exam"><p>Méthode attendue : donner les <strong>cinq</strong> critères, un par un, avec une courte justification.</p></aside>`,
R`<p>To join two parts (for example to fix a gear wheel on its shaft), the joint is described by <strong>five criteria</strong>, each with two options:</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>Criterion</th><th>The two cases</th></tr></thead>
<tbody><tr><td>complete / partial</td><td>no motion possible / some motions remain possible</td></tr>
<tr><td>rigid / elastic</td><td>no deformation / an elastic part (spring, rubber) sits between them</td></tr>
<tr><td>removable / permanent</td><td>separated without damage / a part must be damaged</td></tr>
<tr><td>by adhesion / by obstacle</td><td>friction (clamping) prevents slipping / a shape blocks the motion</td></tr>
<tr><td>direct / indirect</td><td>the two parts are enough / an intermediate part is needed</td></tr></tbody></table></div>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th></th><th>Removable</th><th>Permanent</th></tr></thead>
<tbody><tr><td><strong>Adhesion</strong></td><td>screw, nut, bolt, stud, clamping, tangent pad (indirect); transition fit (direct)</td><td>bonding, stapling, hot riveting (indirect); interference fit, shrink fit, crimping (direct)</td></tr>
<tr><td><strong>Obstacle</strong></td><td>key, pin (indirect); splines, special shapes (direct)</td><td>welding, cold riveting (indirect)</td></tr></tbody></table></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">Example: two plates joined by a bolt.</div>
<div class="su-board-step" data-role="step">No motion left: complete. No elastic part: rigid. You can unscrew it: removable.</div>
<div class="su-board-step" data-role="step">Clamping prevents slipping: by adhesion. The bolt is an extra part: indirect.</div>
<div class="su-board-step" data-role="concl">Complete, rigid, removable, by adhesion, indirect joint.</div></div>
<aside class="su-focus" data-kind="exam"><p>Expected method: give the <strong>five</strong> criteria, one by one, with a short reason.</p></aside>`,
R`<p>لربط قطعتين (مثلا تثبيت عجلة مسننة على عمودها) نصف الربط بـ<strong>خمسة معايير</strong>، لكل منها حالتان:</p>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>المعيار</th><th>الحالتان</th></tr></thead>
<tbody><tr><td>كامل / جزئي</td><td>لا حركة ممكنة / بعض الحركات تبقى ممكنة</td></tr>
<tr><td>صلب / مرن</td><td>لا تشوه / عنصر مرن (نابض، مطاط) يتوسط</td></tr>
<tr><td>قابل للفك / غير قابل للفك</td><td>نفصل دون إتلاف شيء / يجب إتلاف قطعة</td></tr>
<tr><td>بالالتصاق / بالعائق</td><td>الاحتكاك (الشد) يمنع الانزلاق / شكل يمنع الحركة</td></tr>
<tr><td>مباشر / غير مباشر</td><td>القطعتان تكفيان / يلزم عنصر وسيط</td></tr></tbody></table></div>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th></th><th>قابل للفك</th><th>غير قابل للفك</th></tr></thead>
<tbody><tr><td><strong>بالالتصاق</strong></td><td>برغي، صامولة، مسمار ملولب، لولب مزدوج، القرص، الوسادة المماسية (غير مباشر)؛ التوافق غير المحدد (مباشر)</td><td>اللصق، التدبيس، البرشمة على الساخن (غير مباشر)؛ التوافق المشدود، التطويق الحراري، الكبس (مباشر)</td></tr>
<tr><td><strong>بالعائق</strong></td><td>الخابور، المسمار الدبوسي (غير مباشر)؛ الأخاديد، أشكال خاصة (مباشر)</td><td>اللحام، البرشمة على البارد (غير مباشر)</td></tr></tbody></table></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">مثال: صفيحتان مجمعتان بمسمار ملولب وصامولة.</div>
<div class="su-board-step" data-role="step">لا حركة متبقية: كامل. لا عنصر مرن: صلب. يمكن الفك: قابل للفك.</div>
<div class="su-board-step" data-role="step">الشد هو الذي يمنع الانزلاق: بالالتصاق. المسمار قطعة إضافية: غير مباشر.</div>
<div class="su-board-step" data-role="concl">ربط كامل، صلب، قابل للفك، بالالتصاق، غير مباشر.</div></div>
<aside class="su-focus" data-kind="exam"><p>الطريقة المنتظرة: إعطاء المعايير <strong>الخمسة</strong> واحدا واحدا مع تعليل قصير.</p></aside>`),
    child: L(
R`<p>Pour reconnaître une liaison, pose-toi cinq questions, comme un détective.</p>
<p>Est-ce que ça bouge encore un peu ? (complète ou partielle) Y a-t-il un ressort ou du caoutchouc ? (rigide ou élastique) Peut-on démonter sans rien casser ? (démontable ou pas) Est-ce le serrage qui tient, ou une forme qui bloque, comme une clé dans une serrure ? (adhérence ou obstacle) Faut-il une pièce en plus, comme une vis, ou les deux pièces tiennent seules ? (indirecte ou directe)</p>
<p>Une étagère vissée au mur : ça ne bouge plus, c’est rigide, on peut dévisser, c’est le serrage qui tient, et il faut des vis.</p>`,
R`<p>To recognise a joint, ask yourself five questions, like a detective.</p>
<p>Does it still move a little? (complete or partial) Is there a spring or rubber? (rigid or elastic) Can you take it apart without breaking anything? (removable or not) Is it the clamping that holds, or a shape that blocks, like a key in a lock? (adhesion or obstacle) Is an extra part needed, like a screw, or do the two parts hold on their own? (indirect or direct)</p>
<p>A shelf screwed to the wall: it does not move, it is rigid, you can unscrew it, the clamping holds it, and screws are needed.</p>`,
R`<p>للتعرف على ربط، اطرح على نفسك خمسة أسئلة كالمحقق.</p>
<p>هل ما زال يتحرك قليلا؟ (كامل أو جزئي) هل هناك نابض أو مطاط؟ (صلب أو مرن) هل يمكن الفك دون كسر شيء؟ (قابل للفك أم لا) هل الشد هو الذي يمسك، أم شكل يمنع، مثل المفتاح في القفل؟ (التصاق أو عائق) هل تلزم قطعة إضافية مثل برغي، أم القطعتان تتماسكان وحدهما؟ (غير مباشر أو مباشر)</p>
<p>رف مثبت بالبراغي في الحائط: لا يتحرك، صلب، يمكن فكه، الشد هو الذي يمسكه، ويلزمه براغ.</p>`),
    stages: {
      understand: [
        { id: 't12-u1', difficulty: 1, skill: L('Les cinq critères', 'The five criteria', 'المعايير الخمسة'),
          stem: L('Lequel de ces couples n’est <strong>pas</strong> l’un des cinq critères d’une liaison ?', 'Which of these pairs is <strong>not</strong> one of the five criteria of a joint?', 'أي من هذه الأزواج <strong>ليس</strong> من المعايير الخمسة للربط؟'),
          options: [
            ok(L('lubrifiée / sèche', 'lubricated / dry', 'مشحمة / جافة')),
            no(L('démontable / indémontable', 'removable / permanent', 'قابل للفك / غير قابل للفك'), L('C’est bien un des cinq critères.', 'That is indeed one of the five criteria.', 'هذا فعلا أحد المعايير الخمسة.'), 'link-criteria'),
            no(L('par adhérence / par obstacle', 'by adhesion / by obstacle', 'بالالتصاق / بالعائق'), L('C’est bien un des cinq critères.', 'That is indeed one of the five criteria.', 'هذا فعلا أحد المعايير الخمسة.'), 'link-criteria'),
            no(L('directe / indirecte', 'direct / indirect', 'مباشر / غير مباشر'), L('C’est bien un des cinq critères.', 'That is indeed one of the five criteria.', 'هذا فعلا أحد المعايير الخمسة.'), 'link-criteria')
          ], answer: 0,
          explanation: L('Les cinq critères : complète/partielle, rigide/élastique, démontable/indémontable, adhérence/obstacle, directe/indirecte.', 'The five criteria: complete/partial, rigid/elastic, removable/permanent, adhesion/obstacle, direct/indirect.', 'المعايير الخمسة: كامل/جزئي، صلب/مرن، قابل للفك/غير قابل، التصاق/عائق، مباشر/غير مباشر.') },
        { id: 't12-u2', difficulty: 1, skill: L('Le soudage', 'Welding', 'اللحام'),
          stem: L('Deux pièces soudées forment une liaison :', 'Two welded parts form a joint that is:', 'قطعتان ملحومتان تكونان ربطا:'),
          options: [
            ok(L('indémontable', 'permanent', 'غير قابل للفك')),
            no(L('démontable', 'removable', 'قابلا للفك'), L('Pour séparer deux pièces soudées, il faut couper la soudure : on détériore.', 'To separate two welded parts, the weld must be cut: damage is done.', 'لفصل قطعتين ملحومتين يجب قطع اللحام: نتلف.'), 'link-criteria'),
            no(L('élastique', 'elastic', 'مرنا'), L('Une soudure n’introduit aucun élément élastique.', 'A weld adds no elastic part.', 'اللحام لا يضيف أي عنصر مرن.'), 'link-criteria'),
            no(L('partielle', 'partial', 'جزئيا'), L('Une soudure bloque tous les mouvements : la liaison est complète.', 'A weld blocks all motion: the joint is complete.', 'اللحام يمنع كل الحركات: الربط كامل.'), 'link-criteria')
          ], answer: 0,
          explanation: L('Soudage : liaison indémontable (et, d’après le tableau du poster, par obstacle, indirecte grâce au métal d’apport).', 'Welding: a permanent joint (and, according to the poster’s table, by obstacle, indirect through the filler metal).', 'اللحام: ربط غير قابل للفك (وحسب جدول الملصق بالعائق وغير مباشر بفضل معدن الإضافة).') },
        { id: 't12-u3', difficulty: 1, skill: L('La clavette', 'The key', 'الخابور'),
          stem: L('Une roue est fixée sur son arbre par une clavette. La liaison est :', 'A wheel is fixed on its shaft by a key. The joint is:', 'عجلة مثبتة على عمودها بخابور. الربط:'),
          options: [
            ok(L('par obstacle, démontable, indirecte', 'by obstacle, removable, indirect', 'بالعائق، قابل للفك، غير مباشر')),
            no(L('par adhérence, démontable, indirecte', 'by adhesion, removable, indirect', 'بالالتصاق، قابل للفك، غير مباشر'), L('La clavette bloque la rotation par sa forme, pas par serrage.', 'The key blocks rotation by its shape, not by clamping.', 'الخابور يمنع الدوران بشكله وليس بالشد.'), 'link-criteria'),
            no(L('par obstacle, indémontable, directe', 'by obstacle, permanent, direct', 'بالعائق، غير قابل للفك، مباشر'), L('On retire une clavette sans rien abîmer, et c’est une pièce en plus.', 'A key can be removed without damage, and it is an extra part.', 'ننزع الخابور دون إتلاف، وهو قطعة إضافية.'), 'link-criteria'),
            no(L('par obstacle, démontable, directe', 'by obstacle, removable, direct', 'بالعائق، قابل للفك، مباشر'), L('La clavette est un élément intermédiaire : liaison indirecte.', 'The key is an intermediate part: indirect joint.', 'الخابور عنصر وسيط: ربط غير مباشر.'), 'link-criteria')
          ], answer: 0,
          explanation: L('Clavette : obstacle (sa forme bloque), démontable (on la retire), indirecte (pièce intermédiaire).', 'Key: obstacle (its shape blocks), removable (it can be taken out), indirect (intermediate part).', 'الخابور: عائق (شكله يمنع)، قابل للفك (ننزعه)، غير مباشر (قطعة وسيطة).') }
      ],
      apply: [
        { id: 't12-a1', difficulty: 2, skill: L('Liaison boulonnée', 'Bolted joint', 'الربط بمسمار وصامولة'),
          stem: L('Deux plaques sont assemblées par un boulon serré. Quelle est la caractérisation complète ?', 'Two plates are joined by a tightened bolt. What is the full description?', 'صفيحتان مجمعتان بمسمار ملولب مشدود. ما الوصف الكامل؟'),
          options: [
            ok(L('complète, rigide, démontable, par adhérence, indirecte', 'complete, rigid, removable, by adhesion, indirect', 'كامل، صلب، قابل للفك، بالالتصاق، غير مباشر')),
            no(L('complète, rigide, démontable, par obstacle, indirecte', 'complete, rigid, removable, by obstacle, indirect', 'كامل، صلب، قابل للفك، بالعائق، غير مباشر'), L('C’est le serrage (frottement entre les plaques) qui empêche le glissement : adhérence.', 'Clamping (friction between the plates) prevents slipping: adhesion.', 'الشد (الاحتكاك بين الصفيحتين) هو الذي يمنع الانزلاق: التصاق.'), 'link-criteria'),
            no(L('complète, rigide, démontable, par adhérence, directe', 'complete, rigid, removable, by adhesion, direct', 'كامل، صلب، قابل للفك، بالالتصاق، مباشر'), L('Le boulon est une pièce en plus : indirecte.', 'The bolt is an extra part: indirect.', 'المسمار قطعة إضافية: غير مباشر.'), 'link-criteria'),
            no(L('partielle, rigide, démontable, par adhérence, indirecte', 'partial, rigid, removable, by adhesion, indirect', 'جزئي، صلب، قابل للفك، بالالتصاق، غير مباشر'), L('Une fois serrées, les plaques ne peuvent plus bouger : complète.', 'Once tightened, the plates can no longer move: complete.', 'بعد الشد لا تستطيع الصفيحتان الحركة: كامل.'), 'link-criteria')
          ], answer: 0,
          explanation: L('C’est l’exemple du poster : complète, rigide, démontable, par adhérence, indirecte.', 'This is the poster’s example: complete, rigid, removable, by adhesion, indirect.', 'هذا مثال الملصق: كامل، صلب، قابل للفك، بالالتصاق، غير مباشر.') },
        { id: 't12-a2', difficulty: 2, skill: L('Le frettage', 'Shrink fitting', 'التطويق الحراري'),
          stem: L('Une couronne est frettée sur un moyeu (montée chauffée, elle serre en refroidissant). La liaison est :', 'A ring is shrink-fitted on a hub (fitted hot, it grips as it cools). The joint is:', 'تاج مطوق حراريا على محور (يركب ساخنا ويشد عند البرودة). الربط:'),
          options: [
            ok(L('indémontable, par adhérence, directe', 'permanent, by adhesion, direct', 'غير قابل للفك، بالالتصاق، مباشر')),
            no(L('démontable, par adhérence, directe', 'removable, by adhesion, direct', 'قابل للفك، بالالتصاق، مباشر'), L('Le serrage est tel qu’on ne sépare pas les pièces sans les abîmer.', 'The grip is so tight the parts cannot be separated without damage.', 'الشد قوي لدرجة أنه لا يمكن فصل القطع دون إتلافها.'), 'link-criteria'),
            no(L('indémontable, par obstacle, directe', 'permanent, by obstacle, direct', 'غير قابل للفك، بالعائق، مباشر'), L('Aucune forme ne bloque : c’est le serrage qui tient.', 'No shape blocks: the grip holds it.', 'لا شكل يمنع: الشد هو الذي يمسك.'), 'link-criteria'),
            no(L('indémontable, par adhérence, indirecte', 'permanent, by adhesion, indirect', 'غير قابل للفك، بالالتصاق، غير مباشر'), L('Aucune pièce intermédiaire : les deux pièces se serrent directement.', 'No intermediate part: the two parts grip each other directly.', 'لا قطعة وسيطة: القطعتان تتشادان مباشرة.'), 'link-criteria')
          ], answer: 0,
          explanation: L('Frettage : indémontable, par adhérence, directe (même case que l’ajustement serré et le sertissage).', 'Shrink fit: permanent, by adhesion, direct (same box as the interference fit and crimping).', 'التطويق الحراري: غير قابل للفك، بالالتصاق، مباشر (نفس خانة التوافق المشدود والكبس).') }
      ],
      mastery: [
        { id: 't12-m1', difficulty: 3, skill: L('Les cannelures', 'Splines', 'الأخاديد'),
          stem: L('Un pignon coulisse sur un arbre cannelé et en est solidaire en rotation. Pour la rotation, la liaison est :', 'A pinion slides on a splined shaft and turns with it. For rotation, the joint is:', 'ترس ينزلق على عمود مخدد ويدور معه. بالنسبة للدوران، الربط:'),
          options: [
            ok(L('par obstacle, démontable, directe', 'by obstacle, removable, direct', 'بالعائق، قابل للفك، مباشر')),
            no(L('par obstacle, démontable, indirecte', 'by obstacle, removable, indirect', 'بالعائق، قابل للفك، غير مباشر'), L('Les cannelures sont taillées dans l’arbre et le moyeu : aucune pièce en plus.', 'The splines are cut into the shaft and hub: no extra part.', 'الأخاديد مقطوعة في العمود والمحور: لا قطعة إضافية.'), 'link-criteria'),
            no(L('par adhérence, démontable, directe', 'by adhesion, removable, direct', 'بالالتصاق، قابل للفك، مباشر'), L('Ce sont les formes des cannelures qui transmettent le couple.', 'The shapes of the splines carry the torque.', 'أشكال الأخاديد هي التي تنقل العزم.'), 'link-criteria'),
            no(L('par obstacle, indémontable, directe', 'by obstacle, permanent, direct', 'بالعائق، غير قابل للفك، مباشر'), L('Le pignon peut être retiré en le faisant coulisser.', 'The pinion can be removed by sliding it off.', 'يمكن نزع الترس بسحبه.'), 'link-criteria')
          ], answer: 0,
          explanation: L('Cannelures : obstacle, démontable, directe. La liaison est ici partielle, puisque le coulissement reste possible.', 'Splines: obstacle, removable, direct. Here the joint is partial, since sliding remains possible.', 'الأخاديد: عائق، قابل للفك، مباشر. والربط هنا جزئي لأن الانزلاق يبقى ممكنا.') },
        { id: 't12-m2', difficulty: 3, skill: L('Le rivetage', 'Riveting', 'البرشمة'),
          stem: L('Une tôle est assemblée par des rivets posés à froid. D’après le tableau du poster, la liaison est :', 'A sheet is joined with rivets set cold. According to the poster’s table, the joint is:', 'صفيحة مجمعة ببرشام مركب على البارد. حسب جدول الملصق، الربط:'),
          options: [
            ok(L('indémontable, par obstacle, indirecte', 'permanent, by obstacle, indirect', 'غير قابل للفك، بالعائق، غير مباشر')),
            no(L('indémontable, par adhérence, indirecte', 'permanent, by adhesion, indirect', 'غير قابل للفك، بالالتصاق، غير مباشر'), L('C’est le cas du rivetage à <em>chaud</em> : en refroidissant, le rivet serre les tôles.', 'That is <em>hot</em> riveting: as it cools, the rivet clamps the sheets.', 'هذه حالة البرشمة على <em>الساخن</em>: عند البرودة يشد البرشام الصفائح.'), 'link-criteria'),
            no(L('démontable, par obstacle, indirecte', 'removable, by obstacle, indirect', 'قابل للفك، بالعائق، غير مباشر'), L('Pour retirer un rivet, il faut le détruire.', 'To remove a rivet, you must destroy it.', 'لنزع البرشام يجب إتلافه.'), 'link-criteria'),
            no(L('indémontable, par obstacle, directe', 'permanent, by obstacle, direct', 'غير قابل للفك، بالعائق، مباشر'), L('Le rivet est une pièce intermédiaire.', 'The rivet is an intermediate part.', 'البرشام قطعة وسيطة.'), 'link-criteria')
          ], answer: 0,
          explanation: L('Rivetage à froid : le rivet, déformé, bloque par sa forme → obstacle, indémontable, indirecte. Le rivetage à chaud est classé « adhérence ».', 'Cold riveting: the deformed rivet blocks by its shape → obstacle, permanent, indirect. Hot riveting is classed as “adhesion”.', 'البرشمة على البارد: البرشام المشوه يمنع بشكله ← عائق، غير قابل للفك، غير مباشر. والبرشمة على الساخن تصنف «التصاقا».') }
      ]
    }
  };

  /* ───────── t13 · Méthode : chaîne complète ───────── */
  S.concepts.t13 = {
    sci: L(
R`<p>Toute étude de chaîne de transmission suit les mêmes cinq étapes, dans cet ordre :</p>
<div class="su-board"><div class="su-board-step" data-role="hyp">1. Entrée : $P_e$ et $N_e$, puis $\omega_e=\frac{\pi N_e}{30}$ (et $C_e=\frac{P_e}{\omega_e}$).</div>
<div class="su-board-step" data-role="step">2. Rapport : $r_g=\prod r_i$, puis $N_s=r_g\,N_e$ et $\omega_s=r_g\,\omega_e$.</div>
<div class="su-board-step" data-role="step">3. Rendement : $\eta_g=\prod\eta_i$, puis $P_s=\eta_g\,P_e$.</div>
<div class="su-board-step" data-role="step">4. Couple : $C_s=\frac{P_s}{\omega_s}=\frac{\eta_g\,C_e}{r_g}$.</div>
<div class="su-board-step" data-role="result">5. Sortie : $V=R\,\omega_s$, ou les formules de transformation de mouvement.</div></div>
<div class="su-key"><p><strong>Exemple du poster.</strong> Moteur $1{,}5$ kW à $1500$ tr/min, $r=\frac15$, $\eta=0{,}9$ :
$\omega_e\approx157{,}1$ rad/s ; $C_e\approx9{,}55$ N·m ; $N_s=300$ tr/min ; $\omega_s\approx31{,}4$ rad/s ; $P_s=1350$ W ; $C_s\approx43{,}0$ N·m.</p></div>
<aside class="su-focus" data-kind="mistake"><p>Trois conversions à faire <strong>toujours</strong> : tr/min → rad/s, mm → m, % → décimal.</p></aside>
<details class="su-think"><summary>Peut-on vérifier $C_s$ de deux façons ?</summary><p>Oui : $\frac{P_s}{\omega_s}=\frac{1350}{31{,}42}\approx43{,}0$ et $\frac{\eta C_e}{r}=0{,}9\times9{,}55\times5\approx43{,}0$ N·m. Si les deux ne coïncident pas, il y a une erreur.</p></details>`,
R`<p>Every study of a transmission chain follows the same five steps, in this order:</p>
<div class="su-board"><div class="su-board-step" data-role="hyp">1. Input: $P_e$ and $N_e$, then $\omega_e=\frac{\pi N_e}{30}$ (and $C_e=\frac{P_e}{\omega_e}$).</div>
<div class="su-board-step" data-role="step">2. Ratio: $r_g=\prod r_i$, then $N_s=r_g\,N_e$ and $\omega_s=r_g\,\omega_e$.</div>
<div class="su-board-step" data-role="step">3. Efficiency: $\eta_g=\prod\eta_i$, then $P_s=\eta_g\,P_e$.</div>
<div class="su-board-step" data-role="step">4. Torque: $C_s=\frac{P_s}{\omega_s}=\frac{\eta_g\,C_e}{r_g}$.</div>
<div class="su-board-step" data-role="result">5. Output: $V=R\,\omega_s$, or the motion-transformation formulas.</div></div>
<div class="su-key"><p><strong>The poster’s example.</strong> Motor $1.5$ kW at $1500$ rpm, $r=\frac15$, $\eta=0.9$:
$\omega_e\approx157.1$ rad/s; $C_e\approx9.55$ N·m; $N_s=300$ rpm; $\omega_s\approx31.4$ rad/s; $P_s=1350$ W; $C_s\approx43.0$ N·m.</p></div>
<aside class="su-focus" data-kind="mistake"><p>Three conversions to do <strong>every time</strong>: rpm → rad/s, mm → m, % → decimal.</p></aside>
<details class="su-think"><summary>Can $C_s$ be checked two ways?</summary><p>Yes: $\frac{P_s}{\omega_s}=\frac{1350}{31.42}\approx43.0$ and $\frac{\eta C_e}{r}=0.9\times9.55\times5\approx43.0$ N·m. If the two disagree, there is a mistake.</p></details>`,
R`<p>كل دراسة لسلسلة نقل تتبع نفس الخطوات الخمس بهذا الترتيب:</p>
<div class="su-board"><div class="su-board-step" data-role="hyp">1. الدخول: $P_e$ و$N_e$، ثم $\omega_e=\frac{\pi N_e}{30}$ (و$C_e=\frac{P_e}{\omega_e}$).</div>
<div class="su-board-step" data-role="step">2. النسبة: $r_g=\prod r_i$ ثم $N_s=r_g\,N_e$ و$\omega_s=r_g\,\omega_e$.</div>
<div class="su-board-step" data-role="step">3. المردود: $\eta_g=\prod\eta_i$ ثم $P_s=\eta_g\,P_e$.</div>
<div class="su-board-step" data-role="step">4. العزم: $C_s=\frac{P_s}{\omega_s}=\frac{\eta_g\,C_e}{r_g}$.</div>
<div class="su-board-step" data-role="result">5. الخروج: $V=R\,\omega_s$ أو صيغ تحويل الحركة.</div></div>
<div class="su-key"><p><strong>مثال الملصق.</strong> محرك $1{,}5$ kW بـ $1500$ tr/min و$r=\frac15$ و$\eta=0{,}9$:
$\omega_e\approx157{,}1$ rad/s؛ $C_e\approx9{,}55$ N·m؛ $N_s=300$ tr/min؛ $\omega_s\approx31{,}4$ rad/s؛ $P_s=1350$ W؛ $C_s\approx43{,}0$ N·m.</p></div>
<aside class="su-focus" data-kind="mistake"><p>ثلاثة تحويلات يجب القيام بها <strong>دائما</strong>: tr/min ← rad/s، وmm ← m، و% ← عدد عشري.</p></aside>
<details class="su-think"><summary>هل يمكن التحقق من $C_s$ بطريقتين؟</summary><p>نعم: $\frac{P_s}{\omega_s}=\frac{1350}{31{,}42}\approx43{,}0$ و$\frac{\eta C_e}{r}=0{,}9\times9{,}55\times5\approx43{,}0$ N·m. إذا لم تتطابقا فهناك خطأ.</p></details>`),
    child: L(
R`<p>C’est une recette en cinq étapes, toujours la même. D’abord, on regarde ce qui entre (combien de puissance, à quelle vitesse) et on met la vitesse dans la bonne unité. Ensuite, on suit la vitesse à travers les roues (le rapport). Puis on suit la puissance, qui perd un peu à chaque étage (le rendement). Avec la vitesse et la puissance de sortie, on trouve le couple. Et enfin, on regarde ce que fait le récepteur : il tourne, ou il avance.</p>
<p>Si tu sautes une étape ou si tu oublies une conversion, toute la suite est fausse. Comme une recette où on oublie la levure.</p>`,
R`<p>It is a five-step recipe, always the same. First, look at what comes in (how much power, at what speed) and put the speed in the right unit. Next, follow the speed through the wheels (the ratio). Then follow the power, which loses a little at each stage (the efficiency). With the output speed and power, you find the torque. And finally, look at what the receiver does: it turns, or it moves along.</p>
<p>If you skip a step or forget a conversion, everything after it is wrong. Like a recipe where you forget the yeast.</p>`,
R`<p>إنها وصفة من خمس خطوات، دائما نفسها. أولا ننظر إلى ما يدخل (كم من القدرة وبأي سرعة) ونضع السرعة بالوحدة الصحيحة. بعد ذلك نتتبع السرعة عبر العجلات (النسبة). ثم نتتبع القدرة التي تفقد قليلا في كل طابق (المردود). بسرعة وقدرة الخروج نجد العزم. وأخيرا ننظر إلى ما يفعله المستقبل: هل يدور أم يتقدم.</p>
<p>إذا قفزت خطوة أو نسيت تحويلا فكل ما بعدها خاطئ. مثل وصفة ننسى فيها الخميرة.</p>`),
    stages: {
      understand: [
        { id: 't13-u1', difficulty: 1, skill: L('Ordre de la méthode', 'Order of the method', 'ترتيب الطريقة'),
          stem: L('Dans quel ordre étudie-t-on une chaîne de transmission ?', 'In what order is a transmission chain studied?', 'بأي ترتيب ندرس سلسلة نقل؟'),
          options: [
            ok(L('entrée → rapport → rendement → couple → sortie', 'input → ratio → efficiency → torque → output', 'الدخول ← النسبة ← المردود ← العزم ← الخروج')),
            no(L('couple → entrée → rapport → rendement → sortie', 'torque → input → ratio → efficiency → output', 'العزم ← الدخول ← النسبة ← المردود ← الخروج'), L('Le couple de sortie a besoin de $P_s$ et de $\\omega_s$ : il vient après.', 'The output torque needs $P_s$ and $\\omega_s$: it comes after.', 'عزم الخروج يحتاج $P_s$ و$\\omega_s$: يأتي بعدهما.'), 'chain-order'),
            no(L('sortie → couple → rendement → rapport → entrée', 'output → torque → efficiency → ratio → input', 'الخروج ← العزم ← المردود ← النسبة ← الدخول'), L('On part des données du moteur et on avance vers le récepteur.', 'Start from the motor data and move towards the receiver.', 'ننطلق من معطيات المحرك ونتقدم نحو المستقبل.'), 'chain-order'),
            no(L('entrée → couple → sortie → rapport → rendement', 'input → torque → output → ratio → efficiency', 'الدخول ← العزم ← الخروج ← النسبة ← المردود'), L('Sans le rapport ni le rendement, on ne connaît pas encore le couple de sortie.', 'Without the ratio and efficiency, the output torque is not yet known.', 'بدون النسبة والمردود لا نعرف بعد عزم الخروج.'), 'chain-order')
          ], answer: 0,
          explanation: L('Entrée, rapport, rendement, couple, sortie : chaque étape utilise les résultats des précédentes.', 'Input, ratio, efficiency, torque, output: each step uses the results of the earlier ones.', 'الدخول، النسبة، المردود، العزم، الخروج: كل خطوة تستعمل نتائج سابقاتها.') },
        { id: 't13-u2', difficulty: 1, skill: L('Première conversion', 'First conversion', 'التحويل الأول'),
          stem: L(R`Un moteur tourne à $N_e=3000$ tr/min. Que vaut $\omega_e$ ?`, R`A motor turns at $N_e=3000$ rpm. What is $\omega_e$?`, R`محرك يدور بـ $N_e=3000$ tr/min. كم تساوي $\omega_e$؟`),
          options: [
            ok(N(R`$\omega_e=100\pi\approx314{,}2$ rad/s`)),
            no(same(R`$\omega_e=50$ rad/s`), L('$\\frac{3000}{60}=50$ tours par seconde : il manque $2\\pi$.', '$\\frac{3000}{60}=50$ turns per second: $2\\pi$ is missing.', '$\\frac{3000}{60}=50$ دورة في الثانية: ينقص $2\\pi$.'), 'rpm-rad'),
            no(same(R`$\omega_e=3000$ rad/s`), L('Aucune conversion n’a été faite.', 'No conversion was made.', 'لم نقم بأي تحويل.'), 'rpm-rad'),
            no(N(R`$\omega_e\approx28\,648$ rad/s`), L('$\\frac{30N}{\\pi}$ : formule inversée.', '$\\frac{30N}{\\pi}$: inverted formula.', '$\\frac{30N}{\\pi}$: صيغة مقلوبة.'), 'formula-swap')
          ], answer: 0,
          explanation: L(R`$\omega_e=\frac{\pi\times3000}{30}=100\pi\approx314{,}2$ rad/s.`, R`$\omega_e=\frac{\pi\times3000}{30}=100\pi\approx314.2$ rad/s.`, R`$\omega_e=\frac{\pi\times3000}{30}=100\pi\approx314{,}2$ rad/s.`) },
        { id: 't13-u3', difficulty: 1, skill: L('Les conversions', 'The conversions', 'التحويلات'),
          stem: L('Quelles conversions faut-il faire systématiquement ?', 'Which conversions must always be done?', 'ما التحويلات التي يجب القيام بها دائما؟'),
          options: [
            ok(L('tr/min → rad/s, mm → m, % → décimal', 'rpm → rad/s, mm → m, % → decimal', 'tr/min ← rad/s، mm ← m، % ← عشري')),
            no(L('rad/s → tr/min, m → mm, décimal → %', 'rad/s → rpm, m → mm, decimal → %', 'rad/s ← tr/min، m ← mm، عشري ← %'), L('Les formules ($P=C\\omega$, $V=R\\omega$, $P_s=\\eta P_e$) demandent les unités SI et $\\eta$ décimal.', 'The formulas ($P=C\\omega$, $V=R\\omega$, $P_s=\\eta P_e$) need SI units and a decimal $\\eta$.', 'الصيغ ($P=C\\omega$ و$V=R\\omega$ و$P_s=\\eta P_e$) تتطلب وحدات النظام الدولي و$\\eta$ عشريا.'), 'rpm-rad'),
            no(L('aucune, si on garde les mêmes unités partout', 'none, if the same units are kept throughout', 'لا شيء إذا احتفظنا بنفس الوحدات في كل مكان'), L('$P=C\\omega$ avec $N$ en tr/min donne un faux résultat, même « cohérent ».', '$P=C\\omega$ with $N$ in rpm gives a wrong result, even if “consistent”.', '$P=C\\omega$ مع $N$ بـ tr/min تعطي نتيجة خاطئة حتى لو كانت «منسجمة».'), 'rpm-rad'),
            no(L('seulement kW → W', 'only kW → W', 'فقط kW ← W'), L('Utile aussi, mais il manque les trois conversions essentielles.', 'Useful too, but the three essential conversions are missing.', 'مفيد أيضا، لكن تنقص التحويلات الثلاثة الأساسية.'), 'mm-m')
          ], answer: 0,
          explanation: L('Le poster le rappelle en bas de page : toujours tr/min → rad/s, mm → m, % → décimal.', 'The poster reminds you at the bottom: always rpm → rad/s, mm → m, % → decimal.', 'الملصق يذكر بذلك في أسفل الصفحة: دائما tr/min ← rad/s، mm ← m، % ← عشري.') }
      ],
      apply: [
        { id: 't13-a1', difficulty: 2, skill: L('L’exemple du poster', 'The poster’s example', 'مثال الملصق'),
          stem: L(R`Moteur : $P_e=1{,}5$ kW à $N_e=1500$ tr/min. Réducteur : $r=\frac15$, $\eta=0{,}9$. Quel est le couple de sortie ?`, R`Motor: $P_e=1.5$ kW at $N_e=1500$ rpm. Reducer: $r=\frac15$, $\eta=0.9$. What is the output torque?`, R`المحرك: $P_e=1{,}5$ kW بـ $N_e=1500$ tr/min. المخفض: $r=\frac15$ و$\eta=0{,}9$. ما عزم الخروج؟`),
          options: [
            ok(N(R`$C_s\approx43{,}0$ N·m`)),
            no(N(R`$C_s\approx47{,}7$ N·m`), L('$\\frac{1500}{31{,}4}$ : on a oublié le rendement ($P_s=1350$ W).', '$\\frac{1500}{31.4}$: the efficiency was forgotten ($P_s=1350$ W).', '$\\frac{1500}{31{,}4}$: نسينا المردود ($P_s=1350$ W).'), 'power-gain'),
            no(N(R`$C_s\approx1{,}72$ N·m`), L('$\\eta\\,r\\,C_e$ : on a multiplié par $r$ au lieu de diviser.', '$\\eta\\,r\\,C_e$: multiplied by $r$ instead of dividing.', '$\\eta\\,r\\,C_e$: ضربنا في $r$ بدل القسمة.'), 'reducer-torque'),
            no(N(R`$C_s=4{,}5$ N·m`), L('$\\frac{1350}{300}$ : on a divisé par $N_s$ en tr/min au lieu de $\\omega_s$ en rad/s.', '$\\frac{1350}{300}$: divided by $N_s$ in rpm instead of $\\omega_s$ in rad/s.', '$\\frac{1350}{300}$: قسمنا على $N_s$ بـ tr/min بدل $\\omega_s$ بـ rad/s.'), 'rpm-rad')
          ], answer: 0,
          explanation: L(R`$\omega_s=\frac{\pi\times300}{30}=10\pi\approx31{,}4$ rad/s ; $P_s=0{,}9\times1500=1350$ W ; $C_s=\frac{1350}{10\pi}\approx43{,}0$ N·m.`, R`$\omega_s=\frac{\pi\times300}{30}=10\pi\approx31.4$ rad/s; $P_s=0.9\times1500=1350$ W; $C_s=\frac{1350}{10\pi}\approx43.0$ N·m.`, R`$\omega_s=\frac{\pi\times300}{30}=10\pi\approx31{,}4$ rad/s؛ $P_s=0{,}9\times1500=1350$ W؛ $C_s=\frac{1350}{10\pi}\approx43{,}0$ N·m.`) },
        { id: 't13-a2', difficulty: 2, skill: L('Vitesse du récepteur', 'Speed of the receiver', 'سرعة المستقبل'),
          stem: L(R`Dans la même chaîne ($N_s=300$ tr/min), l’arbre de sortie porte un tambour de rayon $R=0{,}1$ m. À quelle vitesse s’enroule le câble ?`, R`In the same chain ($N_s=300$ rpm), the output shaft carries a drum of radius $R=0.1$ m. How fast is the cable wound?`, R`في نفس السلسلة ($N_s=300$ tr/min) يحمل عمود الخروج أسطوانة شعاعها $R=0{,}1$ m. بأي سرعة يلف الحبل؟`),
          options: [
            ok(N(R`$V\approx3{,}14$ m/s`)),
            no(same(R`$V=30$ m/s`), L('$R\\times N_s$ : il faut $\\omega_s$ en rad/s.', '$R\\times N_s$: $\\omega_s$ in rad/s is needed.', '$R\\times N_s$: يلزم $\\omega_s$ بـ rad/s.'), 'rpm-rad'),
            no(N(R`$V\approx6{,}28$ m/s`), L('On a utilisé le diamètre ($0{,}2$ m).', 'Used the diameter ($0.2$ m).', 'استعملنا القطر ($0{,}2$ m).'), 'diam-radius'),
            no(N(R`$V\approx15{,}7$ m/s`), L('On a utilisé $\\omega_e$ (entrée) au lieu de $\\omega_s$.', 'Used $\\omega_e$ (input) instead of $\\omega_s$.', 'استعملنا $\\omega_e$ (الدخول) بدل $\\omega_s$.'), 'chain-order')
          ], answer: 0,
          explanation: L(R`$V=R\,\omega_s=0{,}1\times10\pi=\pi\approx3{,}14$ m/s.`, R`$V=R\,\omega_s=0.1\times10\pi=\pi\approx3.14$ m/s.`, R`$V=R\,\omega_s=0{,}1\times10\pi=\pi\approx3{,}14$ m/s.`) }
      ],
      mastery: [
        { id: 't13-m1', difficulty: 3, skill: L('Chaîne à deux étages', 'Two-stage chain', 'سلسلة بطابقين'),
          stem: L(R`Moteur : $3$ kW à $1440$ tr/min. Étage 1 : $r_1=\frac14$, $\eta_1=0{,}95$. Étage 2 : $r_2=\frac13$, $\eta_2=0{,}9$. Quel est le couple de sortie ?`, R`Motor: $3$ kW at $1440$ rpm. Stage 1: $r_1=\frac14$, $\eta_1=0.95$. Stage 2: $r_2=\frac13$, $\eta_2=0.9$. What is the output torque?`, R`المحرك: $3$ kW بـ $1440$ tr/min. الطابق 1: $r_1=\frac14$ و$\eta_1=0{,}95$. الطابق 2: $r_2=\frac13$ و$\eta_2=0{,}9$. ما عزم الخروج؟`),
          options: [
            ok(N(R`$C_s\approx204{,}1$ N·m`)),
            no(N(R`$C_s\approx238{,}7$ N·m`), L('Les rendements ont été oubliés.', 'The efficiencies were forgotten.', 'نسينا المردودات.'), 'power-gain'),
            no(N(R`$C_s\approx29{,}2$ N·m`), L('$r_1+r_2=\\frac{7}{12}$ : les rapports se multiplient.', '$r_1+r_2=\\frac{7}{12}$: ratios multiply.', '$r_1+r_2=\\frac{7}{12}$: النسب تضرب.'), 'ratio-add'),
            no(N(R`$C_s\approx1{,}42$ N·m`), L('$\\eta_g\\,r_g\\,C_e$ : on a multiplié par $r_g$ au lieu de diviser.', '$\\eta_g\\,r_g\\,C_e$: multiplied by $r_g$ instead of dividing.', '$\\eta_g\\,r_g\\,C_e$: ضربنا في $r_g$ بدل القسمة.'), 'reducer-torque')
          ], answer: 0,
          explanation: L(R`$r_g=\frac{1}{12}$, $N_s=120$ tr/min, $\omega_s=4\pi$ rad/s ; $\eta_g=0{,}855$, $P_s=2565$ W ; $C_s=\frac{2565}{4\pi}\approx204{,}1$ N·m.`, R`$r_g=\frac{1}{12}$, $N_s=120$ rpm, $\omega_s=4\pi$ rad/s; $\eta_g=0.855$, $P_s=2565$ W; $C_s=\frac{2565}{4\pi}\approx204.1$ N·m.`, R`$r_g=\frac{1}{12}$ و$N_s=120$ tr/min و$\omega_s=4\pi$ rad/s؛ $\eta_g=0{,}855$ و$P_s=2565$ W؛ $C_s=\frac{2565}{4\pi}\approx204{,}1$ N·m.`) },
        { id: 't13-m2', difficulty: 3, skill: L('Sortie en translation', 'Output in translation', 'الخروج بالإزاحة'),
          stem: L(R`À la sortie de cette chaîne ($N_s=120$ tr/min), un pignon $m=3$ mm, $Z=20$ entraîne une crémaillère. Quelle est sa vitesse ?`, R`At the output of this chain ($N_s=120$ rpm), a pinion $m=3$ mm, $Z=20$ drives a rack. What is its speed?`, R`عند خروج هذه السلسلة ($N_s=120$ tr/min) يدير ترس $m=3$ mm و$Z=20$ جريدة مسننة. ما سرعتها؟`),
          options: [
            ok(N(R`$V\approx0{,}377$ m/s`)),
            no(N(R`$V\approx0{,}188$ m/s`), L('On a pris un tour $=\\pi R$ au lieu de $\\pi d=\\pi mZ$.', 'Took one turn $=\\pi R$ instead of $\\pi d=\\pi mZ$.', 'أخذنا الدورة $=\\pi R$ بدل $\\pi d=\\pi mZ$.'), 'diam-radius'),
            no(N(R`$V\approx22{,}6$ m/s`), L('$22\\,619$ mm/min $\\div1000$ donne des m/min, pas des m/s.', '$22\\,619$ mm/min $\\div1000$ gives m/min, not m/s.', '$22\\,619$ mm/min $\\div1000$ تعطي m/min وليس m/s.'), 'mm-m'),
            no(N(R`$V=0{,}12$ m/s`), L('Le facteur $\\pi$ a été oublié.', 'The factor $\\pi$ was forgotten.', 'نسينا المعامل $\\pi$.'), 'transform')
          ], answer: 0,
          explanation: L(R`$V=N_s\pi mZ=120\times\pi\times60\approx22\,619$ mm/min $\approx0{,}377$ m/s (ou $V=R\omega_s=0{,}03\times4\pi$).`, R`$V=N_s\pi mZ=120\times\pi\times60\approx22\,619$ mm/min $\approx0.377$ m/s (or $V=R\omega_s=0.03\times4\pi$).`, R`$V=N_s\pi mZ=120\times\pi\times60\approx22\,619$ mm/min $\approx0{,}377$ m/s (أو $V=R\omega_s=0{,}03\times4\pi$).`) }
      ]
    }
  };
})(window.SUITES);
