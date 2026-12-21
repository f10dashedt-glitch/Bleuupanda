/* Transmission de puissance · concepts t5–t7: the transmission ratio, multi-stage trains and direction, output torque.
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

  /* ───────── t5 · Le rapport de transmission ───────── */
  S.concepts.t5 = {
    sci: L(
R`<div class="su-def"><p><strong>Définition.</strong> Le rapport de transmission compare la vitesse de sortie à la vitesse d’entrée :
$$r=\frac{N_s}{N_e}=\frac{\omega_s}{\omega_e}.$$</p></div>
<div class="su-key"><p><strong>Pour une paire de roues</strong> (ou de poulies), les points en contact ont la même vitesse $V=R_e\omega_e=R_s\omega_s$. On en déduit
$$r=\frac{Z_e}{Z_s}=\frac{D_e}{D_s}=\frac{R_e}{R_s}.$$
Les vitesses se lisent « sortie sur entrée », les dents et diamètres « entrée sur sortie ».</p></div>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>$r< 1$</th><th>$r=1$</th><th>$r>1$</th></tr></thead>
<tbody><tr><td><strong>réducteur</strong> : la sortie tourne moins vite</td><td>vitesse conservée</td><td><strong>multiplicateur</strong> : la sortie tourne plus vite</td></tr></tbody></table></div>
<p>Formules utiles : $N_s=r\,N_e$, $N_e=\frac{N_s}{r}$, $Z_e=r\,Z_s$, $Z_s=\frac{Z_e}{r}$.</p>
<aside class="su-focus" data-kind="obs"><p>Une petite roue menante (peu de dents) qui entraîne une grande roue donne $r< 1$ : c’est un réducteur.</p></aside>`,
R`<div class="su-def"><p><strong>Definition.</strong> The transmission ratio compares the output speed with the input speed:
$$r=\frac{N_s}{N_e}=\frac{\omega_s}{\omega_e}.$$</p></div>
<div class="su-key"><p><strong>For one pair of wheels</strong> (or pulleys), the points in contact have the same speed $V=R_e\omega_e=R_s\omega_s$. It follows that
$$r=\frac{Z_e}{Z_s}=\frac{D_e}{D_s}=\frac{R_e}{R_s}.$$
Speeds read “output over input”, teeth and diameters “input over output”.</p></div>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>$r< 1$</th><th>$r=1$</th><th>$r>1$</th></tr></thead>
<tbody><tr><td><strong>reducer</strong>: the output turns more slowly</td><td>speed kept</td><td><strong>multiplier</strong>: the output turns faster</td></tr></tbody></table></div>
<p>Useful formulas: $N_s=r\,N_e$, $N_e=\frac{N_s}{r}$, $Z_e=r\,Z_s$, $Z_s=\frac{Z_e}{r}$.</p>
<aside class="su-focus" data-kind="obs"><p>A small driving wheel (few teeth) turning a large wheel gives $r< 1$: it is a reducer.</p></aside>`,
R`<div class="su-def"><p><strong>تعريف.</strong> نسبة النقل تقارن سرعة الخروج بسرعة الدخول:
$$r=\frac{N_s}{N_e}=\frac{\omega_s}{\omega_e}.$$</p></div>
<div class="su-key"><p><strong>بالنسبة لزوج من العجلات</strong> (أو البكرات)، النقط المتلامسة لها نفس السرعة $V=R_e\omega_e=R_s\omega_s$. نستنتج
$$r=\frac{Z_e}{Z_s}=\frac{D_e}{D_s}=\frac{R_e}{R_s}.$$
السرعات تقرأ «خروج على دخول»، والأسنان والأقطار «دخول على خروج».</p></div>
<div class="su-table-wrap"><table class="su-table"><thead><tr><th>$r< 1$</th><th>$r=1$</th><th>$r>1$</th></tr></thead>
<tbody><tr><td><strong>مخفض</strong>: الخروج يدور أبطأ</td><td>السرعة محفوظة</td><td><strong>مضاعف</strong>: الخروج يدور أسرع</td></tr></tbody></table></div>
<p>صيغ مفيدة: $N_s=r\,N_e$ و$N_e=\frac{N_s}{r}$ و$Z_e=r\,Z_s$ و$Z_s=\frac{Z_e}{r}$.</p>
<aside class="su-focus" data-kind="obs"><p>عجلة قائدة صغيرة (أسنان قليلة) تدير عجلة كبيرة تعطي $r< 1$: إنه مخفض.</p></aside>`),
    child: L(
R`<p>Une petite roue de $20$ dents engrène avec une grande roue de $60$ dents. Chaque fois que la petite fait un tour, elle pousse $20$ dents de la grande. La grande a besoin de $60$ dents pour faire un tour : elle n’a fait qu’un tiers de tour.</p>
<p>Donc la grande roue tourne $3$ fois moins vite : $r=\frac{20}{60}=\frac13$. On a ralenti, c’est un réducteur. Si c’était la grande roue qui menait la petite, ce serait l’inverse : la petite tournerait $3$ fois plus vite.</p>`,
R`<p>A small wheel with $20$ teeth meshes with a large wheel with $60$ teeth. Each time the small one makes a turn, it pushes $20$ teeth of the large one. The large one needs $60$ teeth to make one turn: it has only made a third of a turn.</p>
<p>So the large wheel turns $3$ times more slowly: $r=\frac{20}{60}=\frac13$. We slowed down: it is a reducer. If the large wheel drove the small one, it would be the opposite: the small one would turn $3$ times faster.</p>`,
R`<p>عجلة صغيرة بـ $20$ سنا تتعاشق مع عجلة كبيرة بـ $60$ سنا. كلما دارت الصغيرة دورة دفعت $20$ سنا من الكبيرة. الكبيرة تحتاج $60$ سنا لتدور دورة: إذن لم تدر إلا ثلث دورة.</p>
<p>إذن العجلة الكبيرة تدور أبطأ بثلاث مرات: $r=\frac{20}{60}=\frac13$. لقد أبطأنا: إنه مخفض. ولو كانت الكبيرة هي التي تقود الصغيرة لكان العكس: الصغيرة ستدور أسرع بثلاث مرات.</p>`),
    stages: {
      understand: [
        { id: 't5-u1', difficulty: 1, skill: L('Définition de $r$', 'Definition of $r$', 'تعريف $r$'),
          stem: L('Le rapport de transmission est défini par :', 'The transmission ratio is defined by:', 'نسبة النقل معرفة بـ:'),
          options: [
            ok(same(R`$r=\frac{N_s}{N_e}$`)),
            no(same(R`$r=\frac{N_e}{N_s}$`), L('C’est l’inverse ; dans ce cours $r$ est « sortie sur entrée ».', 'That is the inverse; in this course $r$ is “output over input”.', 'هذا هو المقلوب؛ في هذا الدرس $r$ هي «خروج على دخول».'), 'ratio-inverse'),
            no(same(R`$r=\frac{Z_s}{Z_e}$`), L('Pour les dents c’est « entrée sur sortie » : $r=\\frac{Z_e}{Z_s}$.', 'For teeth it is “input over output”: $r=\\frac{Z_e}{Z_s}$.', 'بالنسبة للأسنان «دخول على خروج»: $r=\\frac{Z_e}{Z_s}$.'), 'ratio-inverse'),
            no(same(R`$r=N_s-N_e$`), L('Un rapport est un quotient sans unité, pas une différence.', 'A ratio is a unitless quotient, not a difference.', 'النسبة خارج بدون وحدة وليست فرقا.'), 'formula-swap')
          ], answer: 0,
          explanation: L(R`$r=\frac{N_s}{N_e}=\frac{\omega_s}{\omega_e}$, et pour une paire $r=\frac{Z_e}{Z_s}$.`, R`$r=\frac{N_s}{N_e}=\frac{\omega_s}{\omega_e}$, and for one pair $r=\frac{Z_e}{Z_s}$.`, R`$r=\frac{N_s}{N_e}=\frac{\omega_s}{\omega_e}$، وبالنسبة لزوج $r=\frac{Z_e}{Z_s}$.`) },
        { id: 't5-u2', difficulty: 1, skill: L('Rapport d’une paire', 'Ratio of one pair', 'نسبة زوج'),
          stem: L(R`Un pignon menant de $Z_e=20$ dents entraîne une roue de $Z_s=60$ dents. Que vaut $r$ et de quel type est la transmission ?`, R`A driving pinion with $Z_e=20$ teeth drives a wheel with $Z_s=60$ teeth. What is $r$ and what type of transmission is it?`, R`ترس قائد بـ $Z_e=20$ سنا يدير عجلة بـ $Z_s=60$ سنا. كم تساوي $r$ وما نوع النقل؟`),
          options: [
            ok(L(R`$r=\frac13$, réducteur`, R`$r=\frac13$, reducer`, R`$r=\frac13$، مخفض`)),
            no(L(R`$r=3$, multiplicateur`, R`$r=3$, multiplier`, R`$r=3$، مضاعف`), L('On a fait $\\frac{Z_s}{Z_e}$ ; or $r=\\frac{Z_e}{Z_s}$.', 'Computed $\\frac{Z_s}{Z_e}$; but $r=\\frac{Z_e}{Z_s}$.', 'حسبنا $\\frac{Z_s}{Z_e}$؛ لكن $r=\\frac{Z_e}{Z_s}$.'), 'ratio-inverse'),
            no(L(R`$r=\frac13$, multiplicateur`, R`$r=\frac13$, multiplier`, R`$r=\frac13$، مضاعف`), L('$r< 1$ signifie que la sortie tourne moins vite : c’est un réducteur.', '$r< 1$ means the output turns more slowly: it is a reducer.', '$r< 1$ يعني أن الخروج يدور أبطأ: إنه مخفض.'), 'ratio-inverse'),
            no(L(R`$r=3$, réducteur`, R`$r=3$, reducer`, R`$r=3$، مخفض`), L('Le rapport est inversé, et $r>1$ désignerait un multiplicateur.', 'The ratio is inverted, and $r>1$ would mean a multiplier.', 'النسبة مقلوبة، و$r>1$ تعني مضاعفا.'), 'ratio-inverse')
          ], answer: 0,
          explanation: L(R`$r=\frac{Z_e}{Z_s}=\frac{20}{60}=\frac13< 1$ : réducteur.`, R`$r=\frac{Z_e}{Z_s}=\frac{20}{60}=\frac13< 1$: reducer.`, R`$r=\frac{Z_e}{Z_s}=\frac{20}{60}=\frac13< 1$: مخفض.`) },
        { id: 't5-u3', difficulty: 1, skill: L('Lire la valeur de $r$', 'Reading the value of $r$', 'قراءة قيمة $r$'),
          stem: L(R`Une transmission a un rapport $r=2$. Que peut-on dire ?`, R`A transmission has ratio $r=2$. What can be said?`, R`نقل نسبته $r=2$. ماذا يمكن أن نقول؟`),
          options: [
            ok(L('C’est un multiplicateur : la sortie tourne deux fois plus vite que l’entrée', 'It is a multiplier: the output turns twice as fast as the input', 'إنه مضاعف: الخروج يدور أسرع من الدخول بمرتين')),
            no(L('C’est un réducteur : la sortie tourne deux fois moins vite', 'It is a reducer: the output turns half as fast', 'إنه مخفض: الخروج يدور أبطأ بمرتين'), L('$N_s=rN_e=2N_e$ : la sortie va plus vite.', '$N_s=rN_e=2N_e$: the output goes faster.', '$N_s=rN_e=2N_e$: الخروج أسرع.'), 'ratio-inverse'),
            no(L('La puissance de sortie est doublée', 'The output power is doubled', 'قدرة الخروج تتضاعف'), L('Le rapport agit sur la vitesse, pas sur la puissance, qui ne peut pas augmenter.', 'The ratio acts on speed, not on power, which cannot increase.', 'النسبة تؤثر على السرعة وليس على القدرة التي لا يمكن أن تزيد.'), 'power-gain'),
            no(L('Le couple de sortie est doublé', 'The output torque is doubled', 'عزم الخروج يتضاعف'), L('Un multiplicateur <em>diminue</em> le couple : $C_s=\\frac{\\eta C_e}{r}$.', 'A multiplier <em>reduces</em> torque: $C_s=\\frac{\\eta C_e}{r}$.', 'المضاعف <em>يخفض</em> العزم: $C_s=\\frac{\\eta C_e}{r}$.'), 'reducer-torque')
          ], answer: 0,
          explanation: L(R`$r=2>1$ : $N_s=2N_e$, c’est un multiplicateur (et le couple baisse).`, R`$r=2>1$: $N_s=2N_e$, it is a multiplier (and the torque drops).`, R`$r=2>1$: $N_s=2N_e$، إنه مضاعف (والعزم ينخفض).`) }
      ],
      apply: [
        { id: 't5-a1', difficulty: 2, skill: L('Vitesse de sortie', 'Output speed', 'سرعة الخروج'),
          stem: L(R`Un réducteur de rapport $r=\frac15$ est entraîné à $N_e=1500$ tr/min. Quelle est la vitesse de sortie ?`, R`A reducer with ratio $r=\frac15$ is driven at $N_e=1500$ rpm. What is the output speed?`, R`مخفض نسبته $r=\frac15$ يدار بـ $N_e=1500$ tr/min. ما سرعة الخروج؟`),
          options: [
            ok(same(R`$N_s=300$ tr/min`)),
            no(same(R`$N_s=7500$ tr/min`), L('On a divisé par $r$ : un réducteur ne peut pas accélérer.', 'Divided by $r$: a reducer cannot speed up.', 'قسمنا على $r$: المخفض لا يمكن أن يسرع.'), 'ratio-inverse'),
            no(same(R`$N_s=1495$ tr/min`), L('On a retiré $5$ : le rapport se multiplie, il ne se soustrait pas.', 'Subtracted $5$: the ratio multiplies, it does not subtract.', 'طرحنا $5$: النسبة تضرب ولا تطرح.'), 'formula-swap'),
            no(N(R`$N_s=10\pi\approx31{,}4$ tr/min`), L('$10\\pi$ est $\\omega_s$ en rad/s, pas une fréquence en tr/min.', '$10\\pi$ is $\\omega_s$ in rad/s, not a frequency in rpm.', '$10\\pi$ هي $\\omega_s$ بـ rad/s وليست ترددا بـ tr/min.'), 'rpm-rad')
          ], answer: 0,
          explanation: L(R`$N_s=r\,N_e=\frac15\times1500=300$ tr/min.`, R`$N_s=r\,N_e=\frac15\times1500=300$ rpm.`, R`$N_s=r\,N_e=\frac15\times1500=300$ tr/min.`) },
        { id: 't5-a2', difficulty: 2, skill: L('Nombre de dents de sortie', 'Number of output teeth', 'عدد أسنان الخروج'),
          stem: L(R`On veut $r=0{,}3$ avec un pignon menant de $Z_e=18$ dents. Combien de dents faut-il à la roue menée ?`, R`We want $r=0.3$ with a driving pinion of $Z_e=18$ teeth. How many teeth does the driven wheel need?`, R`نريد $r=0{,}3$ مع ترس قائد بـ $Z_e=18$ سنا. كم سنا تحتاج العجلة المقودة؟`),
          options: [
            ok(same(R`$Z_s=60$`)),
            no(N(R`$Z_s=5{,}4$`), L('$rZ_e$ : on a inversé. Et un nombre de dents est entier.', '$rZ_e$: inverted. And a number of teeth is a whole number.', '$rZ_e$: قلبنا. وعدد الأسنان عدد صحيح.'), 'ratio-inverse'),
            no(same(R`$Z_s=54$`), L('$18\\times3$ : on a arrondi $\\frac{1}{0{,}3}$ à $3$ ; il vaut $3{,}33\\ldots$', '$18\\times3$: $\\frac{1}{0.3}$ was rounded to $3$; it is $3.33\\ldots$', '$18\\times3$: قربنا $\\frac{1}{0{,}3}$ إلى $3$؛ إنه $3{,}33\\ldots$'), 'formula-swap'),
            no(same(R`$Z_s=18$`), L('Avec le même nombre de dents, $r=1$.', 'With the same number of teeth, $r=1$.', 'بنفس عدد الأسنان تكون $r=1$.'), 'ratio-inverse')
          ], answer: 0,
          explanation: L(R`$r=\frac{Z_e}{Z_s}$ donc $Z_s=\frac{Z_e}{r}=\frac{18}{0{,}3}=60$ dents.`, R`$r=\frac{Z_e}{Z_s}$ so $Z_s=\frac{Z_e}{r}=\frac{18}{0.3}=60$ teeth.`, R`$r=\frac{Z_e}{Z_s}$ إذن $Z_s=\frac{Z_e}{r}=\frac{18}{0{,}3}=60$ سنا.`) }
      ],
      mastery: [
        { id: 't5-m1', difficulty: 3, skill: L('Poulies et courroie', 'Belt and pulleys', 'البكرات والسير'),
          stem: L(R`Une poulie motrice de diamètre $D_e=100$ mm entraîne, par courroie, une poulie de $D_s=250$ mm. Le moteur tourne à $1450$ tr/min. À quelle vitesse tourne la poulie réceptrice ?`, R`A driving pulley of diameter $D_e=100$ mm drives, by a belt, a pulley of $D_s=250$ mm. The motor turns at $1450$ rpm. How fast does the driven pulley turn?`, R`بكرة محركة قطرها $D_e=100$ mm تدير بواسطة سير بكرة قطرها $D_s=250$ mm. المحرك يدور بـ $1450$ tr/min. بأي سرعة تدور البكرة المستقبلة؟`),
          options: [
            ok(same(R`$N_s=580$ tr/min`)),
            no(same(R`$N_s=3625$ tr/min`), L('On a pris $r=\\frac{D_s}{D_e}=2{,}5$ : la grande poulie ne peut pas tourner plus vite.', 'Took $r=\\frac{D_s}{D_e}=2.5$: the large pulley cannot turn faster.', 'أخذنا $r=\\frac{D_s}{D_e}=2{,}5$: البكرة الكبيرة لا يمكن أن تدور أسرع.'), 'ratio-inverse'),
            no(same(R`$N_s=1450$ tr/min`), L('La courroie transmet la même vitesse <em>linéaire</em>, pas la même fréquence de rotation.', 'The belt carries the same <em>linear</em> speed, not the same rotational frequency.', 'السير ينقل نفس السرعة <em>الخطية</em> وليس نفس تردد الدوران.'), 'ratio-inverse'),
            no(same(R`$N_s=1300$ tr/min`), L('On a retiré $150$ mm de différence aux tr/min : les unités ne se mélangent pas.', 'Subtracted the $150$ mm difference from the rpm: units cannot be mixed.', 'طرحنا فرق $150$ mm من tr/min: الوحدات لا تخلط.'), 'formula-swap')
          ], answer: 0,
          explanation: L(R`$r=\frac{D_e}{D_s}=\frac{100}{250}=0{,}4$ ; $N_s=0{,}4\times1450=580$ tr/min.`, R`$r=\frac{D_e}{D_s}=\frac{100}{250}=0.4$; $N_s=0.4\times1450=580$ rpm.`, R`$r=\frac{D_e}{D_s}=\frac{100}{250}=0{,}4$؛ $N_s=0{,}4\times1450=580$ tr/min.`) },
        { id: 't5-m2', difficulty: 3, skill: L('Choisir le pignon', 'Choosing the pinion', 'اختيار الترس'),
          stem: L(R`On dispose d’une roue menée de $Z_s=60$ dents. On veut passer de $N_e=1200$ à $N_s=400$ tr/min. Combien de dents doit avoir le pignon menant ?`, R`A driven wheel has $Z_s=60$ teeth. We want to go from $N_e=1200$ to $N_s=400$ rpm. How many teeth must the driving pinion have?`, R`لدينا عجلة مقودة بـ $Z_s=60$ سنا. نريد الانتقال من $N_e=1200$ إلى $N_s=400$ tr/min. كم سنا يجب أن يكون للترس القائد؟`),
          options: [
            ok(same(R`$Z_e=20$`)),
            no(same(R`$Z_e=180$`), L('On a utilisé $r=3$ : la sortie est plus lente, donc $r=\\frac13$.', 'Used $r=3$: the output is slower, so $r=\\frac13$.', 'استعملنا $r=3$: الخروج أبطأ إذن $r=\\frac13$.'), 'ratio-inverse'),
            no(same(R`$Z_e=3$`), L('$3$ est $\\frac{N_e}{N_s}$, pas un nombre de dents.', '$3$ is $\\frac{N_e}{N_s}$, not a number of teeth.', '$3$ هو $\\frac{N_e}{N_s}$ وليس عدد أسنان.'), 'formula-swap'),
            no(same(R`$Z_e=60$`), L('Avec $Z_e=Z_s$ on aurait $r=1$ et aucune réduction.', 'With $Z_e=Z_s$, $r=1$ and no reduction.', 'مع $Z_e=Z_s$ تكون $r=1$ ولا تخفيض.'), 'ratio-inverse')
          ], answer: 0,
          explanation: L(R`$r=\frac{400}{1200}=\frac13$ ; $Z_e=r\,Z_s=\frac13\times60=20$ dents.`, R`$r=\frac{400}{1200}=\frac13$; $Z_e=r\,Z_s=\frac13\times60=20$ teeth.`, R`$r=\frac{400}{1200}=\frac13$؛ $Z_e=r\,Z_s=\frac13\times60=20$ سنا.`) }
      ]
    }
  };

  /* ───────── t6 · Trains à plusieurs étages et sens ───────── */
  S.concepts.t6 = {
    sci: L(
R`<div class="su-key"><p><strong>Plusieurs étages.</strong> La sortie d’un étage entraîne le suivant, donc les rapports se <strong>multiplient</strong> :
$$r_g=r_1\times r_2\times\cdots\times r_n=\frac{\prod Z_{\text{menantes}}}{\prod Z_{\text{menées}}}.$$</p></div>
<div class="su-key"><p><strong>Sens de rotation.</strong> Chaque contact <strong>extérieur</strong> inverse le sens ; un contact <strong>intérieur</strong> (pignon dans une couronne) le conserve. Avec $n$ le nombre de contacts extérieurs :
$$r_g=(-1)^n\,\frac{\prod Z_{\text{menantes}}}{\prod Z_{\text{menées}}}.$$
$r_g>0$ : même sens que l’entrée ; $r_g< 0$ : sens inverse.</p></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">Deux étages extérieurs : $Z_1=20$ mène $Z_2=40$ ; $Z_3=15$ (sur l’arbre de $Z_2$) mène $Z_4=45$.</div>
<div class="su-board-step" data-role="step">Menantes : $20\times15=300$. Menées : $40\times45=1800$.</div>
<div class="su-board-step" data-role="result">$r_g=(-1)^2\,\frac{300}{1800}=+\frac16$ : même sens, six fois moins vite.</div></div>
<aside class="su-focus" data-kind="obs"><p><strong>Roue intermédiaire</strong> (ou « parasite ») : une roue qui est à la fois menée puis menante apparaît en haut et en bas de la fraction, donc elle ne change pas $r$ ; elle ajoute seulement un contact, donc elle inverse le sens.</p></aside>
<aside class="su-focus" data-kind="cond"><p>Le signe ne sert qu’à trouver le sens. Pour calculer $N_s$ ou $C_s$, on utilise la valeur positive de $r_g$.</p></aside>`,
R`<div class="su-key"><p><strong>Several stages.</strong> The output of one stage drives the next, so the ratios <strong>multiply</strong>:
$$r_g=r_1\times r_2\times\cdots\times r_n=\frac{\prod Z_{\text{driving}}}{\prod Z_{\text{driven}}}.$$</p></div>
<div class="su-key"><p><strong>Direction of rotation.</strong> Each <strong>external</strong> contact reverses the direction; an <strong>internal</strong> contact (pinion inside a ring gear) keeps it. With $n$ the number of external contacts:
$$r_g=(-1)^n\,\frac{\prod Z_{\text{driving}}}{\prod Z_{\text{driven}}}.$$
$r_g>0$: same direction as the input; $r_g< 0$: opposite direction.</p></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">Two external stages: $Z_1=20$ drives $Z_2=40$; $Z_3=15$ (on the shaft of $Z_2$) drives $Z_4=45$.</div>
<div class="su-board-step" data-role="step">Driving: $20\times15=300$. Driven: $40\times45=1800$.</div>
<div class="su-board-step" data-role="result">$r_g=(-1)^2\,\frac{300}{1800}=+\frac16$: same direction, six times slower.</div></div>
<aside class="su-focus" data-kind="obs"><p><strong>Idler wheel</strong>: a wheel that is driven and then driving appears at the top and bottom of the fraction, so it does not change $r$; it only adds a contact, so it reverses the direction.</p></aside>
<aside class="su-focus" data-kind="cond"><p>The sign only gives the direction. To compute $N_s$ or $C_s$, use the positive value of $r_g$.</p></aside>`,
R`<div class="su-key"><p><strong>عدة طوابق.</strong> خروج طابق يدير الطابق الموالي، إذن النسب <strong>تضرب</strong>:
$$r_g=r_1\times r_2\times\cdots\times r_n=\frac{\prod Z_{\text{القائدة}}}{\prod Z_{\text{المقودة}}}.$$</p></div>
<div class="su-key"><p><strong>اتجاه الدوران.</strong> كل تماس <strong>خارجي</strong> يعكس الاتجاه؛ والتماس <strong>الداخلي</strong> (ترس داخل تاج) يحافظ عليه. مع $n$ عدد التماسات الخارجية:
$$r_g=(-1)^n\,\frac{\prod Z_{\text{القائدة}}}{\prod Z_{\text{المقودة}}}.$$
$r_g>0$: نفس اتجاه الدخول؛ $r_g< 0$: الاتجاه المعاكس.</p></div>
<div class="su-board"><div class="su-board-step" data-role="hyp">طابقان خارجيان: $Z_1=20$ تقود $Z_2=40$؛ و$Z_3=15$ (على عمود $Z_2$) تقود $Z_4=45$.</div>
<div class="su-board-step" data-role="step">القائدة: $20\times15=300$. المقودة: $40\times45=1800$.</div>
<div class="su-board-step" data-role="result">$r_g=(-1)^2\,\frac{300}{1800}=+\frac16$: نفس الاتجاه، أبطأ بست مرات.</div></div>
<aside class="su-focus" data-kind="obs"><p><strong>العجلة الوسيطة</strong>: عجلة مقودة ثم قائدة تظهر في البسط والمقام معا، إذن لا تغير $r$؛ إنها تضيف تماسا فقط، إذن تعكس الاتجاه.</p></aside>
<aside class="su-focus" data-kind="cond"><p>الإشارة تفيد فقط في الاتجاه. لحساب $N_s$ أو $C_s$ نستعمل القيمة الموجبة لـ $r_g$.</p></aside>`),
    child: L(
R`<p>Pose deux pièces de monnaie à plat, bord contre bord, et fais tourner l’une : l’autre tourne dans l’autre sens. Ajoute une troisième pièce : elle retrouve le sens de la première. À chaque contact par l’extérieur, le sens s’inverse : c’est le $(-1)^n$.</p>
<p>Pour la vitesse, chaque étage ralentit (ou accélère) à son tour. Si le premier divise la vitesse par $2$ et le second par $3$, au total on divise par $2\times3=6$. Les rapports se multiplient, comme des réductions successives.</p>`,
R`<p>Lay two coins flat, edge against edge, and turn one: the other turns the opposite way. Add a third coin: it turns the same way as the first again. At each outside contact the direction reverses: that is the $(-1)^n$.</p>
<p>For the speed, each stage slows down (or speeds up) in turn. If the first divides the speed by $2$ and the second by $3$, the total divides it by $2\times3=6$. Ratios multiply, like successive discounts.</p>`,
R`<p>ضع قطعتين نقديتين مسطحتين، حافة مقابل حافة، وأدر إحداهما: الأخرى تدور في الاتجاه المعاكس. أضف قطعة ثالثة: ترجع إلى اتجاه الأولى. عند كل تماس من الخارج ينعكس الاتجاه: هذا هو $(-1)^n$.</p>
<p>بالنسبة للسرعة، كل طابق يبطئ (أو يسرع) بدوره. إذا قسم الأول السرعة على $2$ والثاني على $3$، فالمجموع يقسمها على $2\times3=6$. النسب تضرب، كتخفيضات متتالية.</p>`),
    stages: {
      understand: [
        { id: 't6-u1', difficulty: 1, skill: L('Rapport global', 'Overall ratio', 'النسبة الإجمالية'),
          stem: L('Pour un train de $n$ étages en série, le rapport global vaut :', 'For a train of $n$ stages in series, the overall ratio is:', 'بالنسبة لمجموعة من $n$ طوابق على التوالي، النسبة الإجمالية تساوي:'),
          options: [
            ok(same(R`$r_g=r_1\times r_2\times\cdots\times r_n$`)),
            no(same(R`$r_g=r_1+r_2+\cdots+r_n$`), L('Chaque étage agit sur la vitesse déjà modifiée par le précédent : on multiplie.', 'Each stage acts on the speed already changed by the previous one: multiply.', 'كل طابق يؤثر على السرعة التي غيرها الطابق السابق: نضرب.'), 'ratio-add'),
            no(same(R`$r_g=\frac{r_1+r_2+\cdots+r_n}{n}$`), L('Ce n’est pas une moyenne.', 'It is not an average.', 'ليس متوسطا.'), 'ratio-add'),
            no(same(R`$r_g=r_n$`), L('Le dernier étage seul ignore la réduction des étages précédents.', 'The last stage alone ignores the reduction of the earlier stages.', 'الطابق الأخير وحده يتجاهل تخفيض الطوابق السابقة.'), 'ratio-add')
          ], answer: 0,
          explanation: L(R`$r_g=\prod r_i=\frac{\prod Z_{\text{menantes}}}{\prod Z_{\text{menées}}}$.`, R`$r_g=\prod r_i=\frac{\prod Z_{\text{driving}}}{\prod Z_{\text{driven}}}$.`, R`$r_g=\prod r_i=\frac{\prod Z_{\text{القائدة}}}{\prod Z_{\text{المقودة}}}$.`) },
        { id: 't6-u2', difficulty: 1, skill: L('Deux étages', 'Two stages', 'طابقان'),
          stem: L(R`Un réducteur a deux étages : $r_1=\frac12$ et $r_2=\frac13$. Que vaut $r_g$ (en valeur positive) ?`, R`A reducer has two stages: $r_1=\frac12$ and $r_2=\frac13$. What is $r_g$ (positive value)?`, R`مخفض له طابقان: $r_1=\frac12$ و$r_2=\frac13$. كم تساوي $r_g$ (قيمة موجبة)؟`),
          options: [
            ok(same(R`$r_g=\frac16$`)),
            no(same(R`$r_g=\frac56$`), L('$\\frac12+\\frac13$ : les rapports ne s’additionnent pas.', '$\\frac12+\\frac13$: ratios do not add.', '$\\frac12+\\frac13$: النسب لا تجمع.'), 'ratio-add'),
            no(same(R`$r_g=6$`), L('C’est l’inverse : deux réductions donnent une sortie plus lente, $r_g< 1$.', 'That is the inverse: two reductions give a slower output, $r_g< 1$.', 'هذا المقلوب: تخفيضان يعطيان خروجا أبطأ، $r_g< 1$.'), 'ratio-inverse'),
            no(same(R`$r_g=\frac{5}{12}$`), L('C’est la moyenne des deux rapports.', 'That is the mean of the two ratios.', 'هذا متوسط النسبتين.'), 'ratio-add')
          ], answer: 0,
          explanation: L(R`$r_g=\frac12\times\frac13=\frac16$.`, R`$r_g=\frac12\times\frac13=\frac16$.`, R`$r_g=\frac12\times\frac13=\frac16$.`) },
        { id: 't6-u3', difficulty: 1, skill: L('Sens de rotation', 'Direction of rotation', 'اتجاه الدوران'),
          stem: L('Un train comporte deux contacts extérieurs. La sortie tourne :', 'A train has two external contacts. The output turns:', 'مجموعة بها تماسان خارجيان. الخروج يدور:'),
          options: [
            ok(L('dans le même sens que l’entrée', 'in the same direction as the input', 'في نفس اتجاه الدخول')),
            no(L('dans le sens inverse de l’entrée', 'in the opposite direction to the input', 'في الاتجاه المعاكس للدخول'), L('Deux inversions successives se compensent : $(-1)^2=+1$.', 'Two successive reversals cancel: $(-1)^2=+1$.', 'انعكاسان متتاليان يلغي أحدهما الآخر: $(-1)^2=+1$.'), 'sign-contact'),
            no(L('dans un sens qui dépend du nombre de dents', 'in a direction that depends on the numbers of teeth', 'في اتجاه يتعلق بعدد الأسنان'), L('Le sens ne dépend que du nombre de contacts extérieurs, pas des dents.', 'The direction depends only on the number of external contacts, not on the teeth.', 'الاتجاه يتعلق فقط بعدد التماسات الخارجية وليس بالأسنان.'), 'sign-contact'),
            no(L('on ne peut pas savoir sans le rapport', 'it cannot be known without the ratio', 'لا يمكن معرفته دون النسبة'), L('Le signe $(-1)^n$ suffit à trouver le sens.', 'The sign $(-1)^n$ is enough to find the direction.', 'الإشارة $(-1)^n$ كافية لمعرفة الاتجاه.'), 'sign-contact')
          ], answer: 0,
          explanation: L(R`$n=2$ contacts extérieurs : $(-1)^2=+1$, même sens.`, R`$n=2$ external contacts: $(-1)^2=+1$, same direction.`, R`$n=2$ تماسان خارجيان: $(-1)^2=+1$، نفس الاتجاه.`) }
      ],
      apply: [
        { id: 't6-a1', difficulty: 2, skill: L('Train à deux étages', 'Two-stage train', 'مجموعة بطابقين'),
          stem: L(R`$Z_1=20$ (menant) engrène avec $Z_2=40$ ; $Z_3=15$, solidaire de $Z_2$, engrène avec $Z_4=45$. L’entrée tourne à $1200$ tr/min. Quelle est la vitesse de sortie ?`, R`$Z_1=20$ (driving) meshes with $Z_2=40$; $Z_3=15$, fixed to $Z_2$, meshes with $Z_4=45$. The input turns at $1200$ rpm. What is the output speed?`, R`$Z_1=20$ (قائدة) تتعاشق مع $Z_2=40$؛ و$Z_3=15$ المثبتة مع $Z_2$ تتعاشق مع $Z_4=45$. الدخول يدور بـ $1200$ tr/min. ما سرعة الخروج؟`),
          options: [
            ok(same(R`$N_s=200$ tr/min`)),
            no(same(R`$N_s=600$ tr/min`), L('Seul le premier étage ($\\frac12$) a été appliqué.', 'Only the first stage ($\\frac12$) was applied.', 'طبقنا الطابق الأول فقط ($\\frac12$).'), 'ratio-add'),
            no(same(R`$N_s=7200$ tr/min`), L('On a pris $\\frac{\\prod Z_{\\text{menées}}}{\\prod Z_{\\text{menantes}}}=6$ : rapport inversé.', 'Used $\\frac{\\prod Z_{\\text{driven}}}{\\prod Z_{\\text{driving}}}=6$: ratio inverted.', 'أخذنا $\\frac{\\prod Z_{\\text{المقودة}}}{\\prod Z_{\\text{القائدة}}}=6$: نسبة مقلوبة.'), 'ratio-inverse'),
            no(same(R`$N_s\approx494$ tr/min`), L('On a fait $\\frac{20+15}{40+45}$ : on multiplie les dents, on ne les additionne pas.', 'Computed $\\frac{20+15}{40+45}$: teeth are multiplied, not added.', 'حسبنا $\\frac{20+15}{40+45}$: الأسنان تضرب ولا تجمع.'), 'ratio-add')
          ], answer: 0,
          explanation: L(R`$r_g=\frac{20\times15}{40\times45}=\frac16$ ; $N_s=\frac{1200}{6}=200$ tr/min, même sens (deux contacts extérieurs).`, R`$r_g=\frac{20\times15}{40\times45}=\frac16$; $N_s=\frac{1200}{6}=200$ rpm, same direction (two external contacts).`, R`$r_g=\frac{20\times15}{40\times45}=\frac16$؛ $N_s=\frac{1200}{6}=200$ tr/min، نفس الاتجاه (تماسان خارجيان).`) },
        { id: 't6-a2', difficulty: 2, skill: L('Signe du rapport', 'Sign of the ratio', 'إشارة النسبة'),
          stem: L(R`Un train à trois étages ne comporte que des contacts extérieurs, de rapport $\frac{1}{24}$ en valeur absolue. Comment écrire $r_g$ ?`, R`A three-stage train has only external contacts, with ratio $\frac{1}{24}$ in absolute value. How is $r_g$ written?`, R`مجموعة بثلاثة طوابق لا تحتوي إلا على تماسات خارجية، نسبتها $\frac{1}{24}$ بالقيمة المطلقة. كيف نكتب $r_g$؟`),
          options: [
            ok(L(R`$r_g=-\frac{1}{24}$ : la sortie tourne en sens inverse`, R`$r_g=-\frac{1}{24}$: the output turns the opposite way`, R`$r_g=-\frac{1}{24}$: الخروج يدور في الاتجاه المعاكس`)),
            no(L(R`$r_g=+\frac{1}{24}$ : même sens`, R`$r_g=+\frac{1}{24}$: same direction`, R`$r_g=+\frac{1}{24}$: نفس الاتجاه`), L('Trois contacts extérieurs : $(-1)^3=-1$.', 'Three external contacts: $(-1)^3=-1$.', 'ثلاثة تماسات خارجية: $(-1)^3=-1$.'), 'sign-contact'),
            no(L(R`$r_g=-24$ : sens inverse`, R`$r_g=-24$: opposite direction`, R`$r_g=-24$: الاتجاه المعاكس`), L('Le signe est bon, mais le rapport est inversé.', 'The sign is right, but the ratio is inverted.', 'الإشارة صحيحة لكن النسبة مقلوبة.'), 'ratio-inverse'),
            no(L(R`$r_g=-\frac{3}{24}$ : sens inverse`, R`$r_g=-\frac{3}{24}$: opposite direction`, R`$r_g=-\frac{3}{24}$: الاتجاه المعاكس`), L('Le nombre d’étages ne multiplie pas le rapport ; il donne seulement l’exposant de $-1$.', 'The number of stages does not multiply the ratio; it only gives the exponent of $-1$.', 'عدد الطوابق لا يضرب النسبة؛ إنه يعطي فقط أس $-1$.'), 'sign-contact')
          ], answer: 0,
          explanation: L(R`$n=3$ : $r_g=(-1)^3\times\frac{1}{24}=-\frac{1}{24}$, la sortie tourne en sens inverse de l’entrée.`, R`$n=3$: $r_g=(-1)^3\times\frac{1}{24}=-\frac{1}{24}$, the output turns opposite to the input.`, R`$n=3$: $r_g=(-1)^3\times\frac{1}{24}=-\frac{1}{24}$، الخروج يدور عكس الدخول.`) }
      ],
      mastery: [
        { id: 't6-m1', difficulty: 3, skill: L('Roue intermédiaire', 'Idler wheel', 'العجلة الوسيطة'),
          stem: L(R`$Z_1=20$ (menant) engrène avec $Z_2=30$, qui engrène avec $Z_3=40$ (sortie). Les trois roues sont sur des axes différents, contacts extérieurs. Que vaut $r_g$ ?`, R`$Z_1=20$ (driving) meshes with $Z_2=30$, which meshes with $Z_3=40$ (output). The three wheels are on different axes, external contacts. What is $r_g$?`, R`$Z_1=20$ (قائدة) تتعاشق مع $Z_2=30$ التي تتعاشق مع $Z_3=40$ (الخروج). العجلات الثلاث على محاور مختلفة، تماسات خارجية. كم تساوي $r_g$؟`),
          options: [
            ok(L(R`$r_g=+\frac12$, même sens que l’entrée`, R`$r_g=+\frac12$, same direction as the input`, R`$r_g=+\frac12$، نفس اتجاه الدخول`)),
            no(L(R`$r_g=-\frac12$, sens inverse`, R`$r_g=-\frac12$, opposite direction`, R`$r_g=-\frac12$، الاتجاه المعاكس`), L('Il y a deux contacts extérieurs : $(-1)^2=+1$.', 'There are two external contacts: $(-1)^2=+1$.', 'هناك تماسان خارجيان: $(-1)^2=+1$.'), 'sign-contact'),
            no(L(R`$r_g=+\frac{1}{3}$, même sens`, R`$r_g=+\frac{1}{3}$, same direction`, R`$r_g=+\frac{1}{3}$، نفس الاتجاه`), L('On a mis $Z_2$ seulement au dénominateur : $\\frac{20}{30}\\times\\frac{20}{40}$. Or $Z_2$ est menée <em>et</em> menante : elle se simplifie.', 'Put $Z_2$ only in the denominator: $\\frac{20}{30}\\times\\frac{20}{40}$. But $Z_2$ is driven <em>and</em> driving: it cancels.', 'وضعنا $Z_2$ في المقام فقط: $\\frac{20}{30}\\times\\frac{20}{40}$. لكن $Z_2$ مقودة <em>وقائدة</em>: تختزل.'), 'ratio-add'),
            no(L(R`$r_g=2$, même sens`, R`$r_g=2$, same direction`, R`$r_g=2$، نفس الاتجاه`), L('Rapport inversé : la grande roue de sortie tourne moins vite.', 'Ratio inverted: the large output wheel turns more slowly.', 'نسبة مقلوبة: عجلة الخروج الكبيرة تدور أبطأ.'), 'ratio-inverse')
          ], answer: 0,
          explanation: L(R`$r_g=(-1)^2\frac{20\times30}{30\times40}=+\frac{20}{40}=+\frac12$ : la roue intermédiaire ne change pas la valeur, seulement le sens.`, R`$r_g=(-1)^2\frac{20\times30}{30\times40}=+\frac{20}{40}=+\frac12$: the idler does not change the value, only the direction.`, R`$r_g=(-1)^2\frac{20\times30}{30\times40}=+\frac{20}{40}=+\frac12$: العجلة الوسيطة لا تغير القيمة بل الاتجاه فقط.`) },
        { id: 't6-m2', difficulty: 3, skill: L('Contact intérieur', 'Internal contact', 'التماس الداخلي'),
          stem: L(R`Étage 1 : $Z_1=20$ (menant) mène $Z_2=60$, contact extérieur. Étage 2 : un pignon $Z_3=15$, solidaire de $Z_2$, mène une couronne intérieure $Z_4=45$. Que vaut $r_g$ ?`, R`Stage 1: $Z_1=20$ (driving) drives $Z_2=60$, external contact. Stage 2: a pinion $Z_3=15$, fixed to $Z_2$, drives an internal ring gear $Z_4=45$. What is $r_g$?`, R`الطابق 1: $Z_1=20$ (قائدة) تقود $Z_2=60$، تماس خارجي. الطابق 2: ترس $Z_3=15$ مثبت مع $Z_2$ يقود تاجا داخليا $Z_4=45$. كم تساوي $r_g$؟`),
          options: [
            ok(same(R`$r_g=-\frac19$`)),
            no(same(R`$r_g=+\frac19$`), L('Le contact intérieur ne compte pas dans $n$ : $n=1$, donc le signe est $-$.', 'The internal contact does not count in $n$: $n=1$, so the sign is $-$.', 'التماس الداخلي لا يعد في $n$: $n=1$ إذن الإشارة $-$.'), 'sign-contact'),
            no(same(R`$r_g=-9$`), L('Rapport inversé : on a mis les menées au numérateur.', 'Ratio inverted: the driven wheels were put on top.', 'نسبة مقلوبة: وضعنا المقودة في البسط.'), 'ratio-inverse'),
            no(same(R`$r_g=-\frac13$`), L('Seul le premier étage a été compté.', 'Only the first stage was counted.', 'عددنا الطابق الأول فقط.'), 'ratio-add')
          ], answer: 0,
          explanation: L(R`$n=1$ contact extérieur : $r_g=(-1)^1\frac{20\times15}{60\times45}=-\frac{300}{2700}=-\frac19$.`, R`$n=1$ external contact: $r_g=(-1)^1\frac{20\times15}{60\times45}=-\frac{300}{2700}=-\frac19$.`, R`$n=1$ تماس خارجي: $r_g=(-1)^1\frac{20\times15}{60\times45}=-\frac{300}{2700}=-\frac19$.`) }
      ]
    }
  };

  /* ───────── t7 · Le couple de sortie ───────── */
  S.concepts.t7 = {
    sci: L(
R`<p>Le rapport $r$ agit sur la vitesse, le rendement $\eta$ sur la puissance. Le couple de sortie se déduit des deux.</p>
<div class="su-board"><div class="su-board-step" data-role="hyp">On sait : $P_s=\eta\,P_e$ et $\omega_s=r\,\omega_e$.</div>
<div class="su-board-step" data-role="step">$C_s=\frac{P_s}{\omega_s}=\frac{\eta\,P_e}{r\,\omega_e}$</div>
<div class="su-board-step" data-role="step">Or $\frac{P_e}{\omega_e}=C_e$.</div>
<div class="su-board-step" data-role="result">$C_s=\frac{\eta\,C_e}{r}$</div></div>
<div class="su-key"><p><strong>Conséquence.</strong> Pour un réducteur ($r< 1$), $\frac{1}{r}>1$ : le couple de sortie est <strong>plus grand</strong> que le couple d’entrée. On perd de la vitesse, on gagne du couple. Un multiplicateur fait l’inverse.</p></div>
<aside class="su-focus" data-kind="mistake"><p>« Réducteur » veut dire réducteur <em>de vitesse</em>. Il multiplie le couple (au rendement près) ; la puissance, elle, diminue toujours un peu.</p></aside>
<details class="su-think"><summary>Avec $\eta=1$, que devient $C_s\,\omega_s$ ?</summary><p>$C_s\omega_s=\frac{C_e}{r}\times r\omega_e=C_e\omega_e$ : la puissance est conservée. Le réducteur n’a fait qu’échanger vitesse et couple.</p></details>`,
R`<p>The ratio $r$ acts on speed, the efficiency $\eta$ on power. The output torque follows from both.</p>
<div class="su-board"><div class="su-board-step" data-role="hyp">We know: $P_s=\eta\,P_e$ and $\omega_s=r\,\omega_e$.</div>
<div class="su-board-step" data-role="step">$C_s=\frac{P_s}{\omega_s}=\frac{\eta\,P_e}{r\,\omega_e}$</div>
<div class="su-board-step" data-role="step">But $\frac{P_e}{\omega_e}=C_e$.</div>
<div class="su-board-step" data-role="result">$C_s=\frac{\eta\,C_e}{r}$</div></div>
<div class="su-key"><p><strong>Consequence.</strong> For a reducer ($r< 1$), $\frac{1}{r}>1$: the output torque is <strong>larger</strong> than the input torque. Speed is lost, torque is gained. A multiplier does the opposite.</p></div>
<aside class="su-focus" data-kind="mistake"><p>“Reducer” means <em>speed</em> reducer. It multiplies torque (minus the efficiency); power always drops a little.</p></aside>
<details class="su-think"><summary>With $\eta=1$, what does $C_s\,\omega_s$ become?</summary><p>$C_s\omega_s=\frac{C_e}{r}\times r\omega_e=C_e\omega_e$: power is conserved. The reducer only traded speed for torque.</p></details>`,
R`<p>النسبة $r$ تؤثر على السرعة، والمردود $\eta$ على القدرة. عزم الخروج يستنتج منهما معا.</p>
<div class="su-board"><div class="su-board-step" data-role="hyp">نعلم: $P_s=\eta\,P_e$ و$\omega_s=r\,\omega_e$.</div>
<div class="su-board-step" data-role="step">$C_s=\frac{P_s}{\omega_s}=\frac{\eta\,P_e}{r\,\omega_e}$</div>
<div class="su-board-step" data-role="step">لكن $\frac{P_e}{\omega_e}=C_e$.</div>
<div class="su-board-step" data-role="result">$C_s=\frac{\eta\,C_e}{r}$</div></div>
<div class="su-key"><p><strong>نتيجة.</strong> بالنسبة للمخفض ($r< 1$) يكون $\frac{1}{r}>1$: عزم الخروج <strong>أكبر</strong> من عزم الدخول. نخسر السرعة ونربح العزم. والمضاعف يفعل العكس.</p></div>
<aside class="su-focus" data-kind="mistake"><p>«المخفض» يعني مخفض <em>السرعة</em>. إنه يضاعف العزم (مع اعتبار المردود)؛ أما القدرة فتنقص دائما قليلا.</p></aside>
<details class="su-think"><summary>مع $\eta=1$، ماذا يصبح $C_s\,\omega_s$؟</summary><p>$C_s\omega_s=\frac{C_e}{r}\times r\omega_e=C_e\omega_e$: القدرة محفوظة. المخفض بادل فقط السرعة بالعزم.</p></details>`),
    child: L(
R`<p>Quand tu montes une côte à vélo avec le petit plateau, tes pieds tournent vite mais la roue avance lentement. En échange, la roue pousse beaucoup plus fort : tu montes sans forcer.</p>
<p>C’est un marché : la puissance (force × vitesse) reste presque la même. Si la vitesse est divisée par $5$, la force est multipliée par presque $5$. « Presque », parce que la chaîne garde un petit peu pour elle : c’est le $\eta$.</p>`,
R`<p>When you ride up a hill in the small chainring, your feet turn fast but the wheel moves slowly. In exchange, the wheel pushes much harder: you climb without straining.</p>
<p>It is a deal: the power (force × speed) stays almost the same. If the speed is divided by $5$, the force is multiplied by almost $5$. “Almost”, because the chain keeps a little for itself: that is $\eta$.</p>`,
R`<p>عندما تصعد عقبة بالدراجة بالقرص الصغير، قدماك تدوران بسرعة لكن العجلة تتقدم ببطء. في المقابل، العجلة تدفع بقوة أكبر بكثير: تصعد دون أن تجهد نفسك.</p>
<p>إنها صفقة: القدرة (القوة × السرعة) تبقى تقريبا نفسها. إذا قسمت السرعة على $5$، تضرب القوة تقريبا في $5$. «تقريبا» لأن السلسلة تحتفظ بقليل لنفسها: هذا هو $\eta$.</p>`),
    stages: {
      understand: [
        { id: 't7-u1', difficulty: 1, skill: L('Formule du couple de sortie', 'Output torque formula', 'صيغة عزم الخروج'),
          stem: L('Le couple de sortie d’une transmission de rapport $r$ et de rendement $\\eta$ vaut :', 'The output torque of a transmission with ratio $r$ and efficiency $\\eta$ is:', 'عزم خروج نقل نسبته $r$ ومردوده $\\eta$ يساوي:'),
          options: [
            ok(same(R`$C_s=\frac{\eta\,C_e}{r}$`)),
            no(same(R`$C_s=\eta\,r\,C_e$`), L('Avec $r< 1$, cela donnerait un couple plus faible en sortie d’un réducteur, ce qui est faux.', 'With $r< 1$, this would give a smaller torque out of a reducer, which is false.', 'مع $r< 1$ سيعطي هذا عزما أصغر عند خروج المخفض، وهذا خطأ.'), 'reducer-torque'),
            no(same(R`$C_s=\frac{r\,C_e}{\eta}$`), L('Rapport et rendement sont tous deux à l’envers.', 'Ratio and efficiency are both upside down.', 'النسبة والمردود كلاهما مقلوب.'), 'eta-inverse'),
            no(same(R`$C_s=\frac{C_e}{\eta\,r}$`), L('Diviser par $\\eta$ ferait gagner de la puissance : le rendement multiplie.', 'Dividing by $\\eta$ would gain power: efficiency multiplies.', 'القسمة على $\\eta$ ستربح قدرة: المردود يضرب.'), 'eta-inverse')
          ], answer: 0,
          explanation: L(R`$C_s=\frac{P_s}{\omega_s}=\frac{\eta P_e}{r\omega_e}=\frac{\eta\,C_e}{r}$.`, R`$C_s=\frac{P_s}{\omega_s}=\frac{\eta P_e}{r\omega_e}=\frac{\eta\,C_e}{r}$.`, R`$C_s=\frac{P_s}{\omega_s}=\frac{\eta P_e}{r\omega_e}=\frac{\eta\,C_e}{r}$.`) },
        { id: 't7-u2', difficulty: 1, skill: L('Réducteur idéal', 'Ideal reducer', 'مخفض مثالي'),
          stem: L(R`Un réducteur idéal ($\eta=1$) de rapport $r=\frac14$ reçoit $C_e=10$ N·m. Quel couple fournit-il ?`, R`An ideal reducer ($\eta=1$) with ratio $r=\frac14$ receives $C_e=10$ N·m. What torque does it deliver?`, R`مخفض مثالي ($\eta=1$) نسبته $r=\frac14$ يستقبل $C_e=10$ N·m. ما العزم الذي يعطيه؟`),
          options: [
            ok(same(R`$C_s=40$ N·m`)),
            no(N(R`$C_s=2{,}5$ N·m`), L('On a multiplié par $r$ : un réducteur augmente le couple.', 'Multiplied by $r$: a reducer increases torque.', 'ضربنا في $r$: المخفض يزيد العزم.'), 'reducer-torque'),
            no(same(R`$C_s=10$ N·m`), L('Le couple change quand la vitesse change : seule la puissance est conservée ici.', 'Torque changes when speed changes: only power is conserved here.', 'العزم يتغير عندما تتغير السرعة: القدرة وحدها محفوظة هنا.'), 'reducer-torque'),
            no(same(R`$C_s=14$ N·m`), L('On a ajouté $4$ : on divise par $r$, on n’ajoute pas.', 'Added $4$: divide by $r$, do not add.', 'أضفنا $4$: نقسم على $r$ ولا نضيف.'), 'formula-swap')
          ], answer: 0,
          explanation: L(R`$C_s=\frac{\eta C_e}{r}=\frac{1\times10}{1/4}=40$ N·m : quatre fois moins vite, quatre fois plus de couple.`, R`$C_s=\frac{\eta C_e}{r}=\frac{1\times10}{1/4}=40$ N·m: four times slower, four times more torque.`, R`$C_s=\frac{\eta C_e}{r}=\frac{1\times10}{1/4}=40$ N·m: أبطأ بأربع مرات، وعزم أكبر بأربع مرات.`) },
        { id: 't7-u3', difficulty: 1, skill: L('Effet d’un réducteur', 'Effect of a reducer', 'أثر المخفض'),
          stem: L('Un réducteur de vitesse :', 'A speed reducer:', 'مخفض السرعة:'),
          options: [
            ok(L('diminue la vitesse et augmente le couple', 'reduces speed and increases torque', 'يخفض السرعة ويزيد العزم')),
            no(L('diminue la vitesse et le couple', 'reduces both speed and torque', 'يخفض السرعة والعزم'), L('Diminuer les deux ferait perdre presque toute la puissance ; le couple augmente.', 'Reducing both would lose almost all the power; torque increases.', 'تخفيض الاثنين سيضيع تقريبا كل القدرة؛ العزم يزيد.'), 'reducer-torque'),
            no(L('diminue la vitesse et augmente la puissance', 'reduces speed and increases power', 'يخفض السرعة ويزيد القدرة'), L('La puissance ne peut qu’être conservée ou diminuer.', 'Power can only be kept or reduced.', 'القدرة يمكن فقط أن تحفظ أو تنقص.'), 'power-gain'),
            no(L('augmente la vitesse et le couple', 'increases speed and torque', 'يزيد السرعة والعزم'), L('Ce serait un gain de puissance, impossible.', 'That would be a power gain, impossible.', 'سيكون ربحا في القدرة، وهذا مستحيل.'), 'power-gain')
          ], answer: 0,
          explanation: L(R`$\omega_s=r\omega_e$ diminue et $C_s=\frac{\eta C_e}{r}$ augmente, la puissance baissant un peu ($\eta< 1$).`, R`$\omega_s=r\omega_e$ falls and $C_s=\frac{\eta C_e}{r}$ rises, with power dropping slightly ($\eta< 1$).`, R`$\omega_s=r\omega_e$ تنقص و$C_s=\frac{\eta C_e}{r}$ يزيد، والقدرة تنقص قليلا ($\eta< 1$).`) }
      ],
      apply: [
        { id: 't7-a1', difficulty: 2, skill: L('Couple de sortie réel', 'Real output torque', 'عزم الخروج الحقيقي'),
          stem: L(R`Un réducteur de rapport $r=\frac15$ et de rendement $\eta=0{,}9$ reçoit $C_e=8$ N·m. Que vaut $C_s$ ?`, R`A reducer with ratio $r=\frac15$ and efficiency $\eta=0.9$ receives $C_e=8$ N·m. What is $C_s$?`, R`مخفض نسبته $r=\frac15$ ومردوده $\eta=0{,}9$ يستقبل $C_e=8$ N·m. كم يساوي $C_s$؟`),
          options: [
            ok(same(R`$C_s=36$ N·m`)),
            no(same(R`$C_s=40$ N·m`), L('C’est le couple idéal : il manque le rendement.', 'That is the ideal torque: the efficiency is missing.', 'هذا العزم المثالي: ينقص المردود.'), 'power-gain'),
            no(N(R`$C_s=1{,}44$ N·m`), L('On a multiplié par $r$ au lieu de diviser.', 'Multiplied by $r$ instead of dividing.', 'ضربنا في $r$ بدل القسمة.'), 'reducer-torque'),
            no(N(R`$C_s\approx44{,}4$ N·m`), L('On a divisé par $\\eta$ : les pertes ne peuvent pas augmenter le couple.', 'Divided by $\\eta$: losses cannot increase torque.', 'قسمنا على $\\eta$: الضياعات لا يمكن أن تزيد العزم.'), 'eta-inverse')
          ], answer: 0,
          explanation: L(R`$C_s=\frac{\eta C_e}{r}=0{,}9\times8\times5=36$ N·m.`, R`$C_s=\frac{\eta C_e}{r}=0.9\times8\times5=36$ N·m.`, R`$C_s=\frac{\eta C_e}{r}=0{,}9\times8\times5=36$ N·m.`) },
        { id: 't7-a2', difficulty: 2, skill: L('Par les puissances', 'Through the powers', 'عبر القدرات'),
          stem: L(R`Un réducteur de rendement $0{,}85$ reçoit $P_e=2$ kW ; son arbre de sortie tourne à $\omega_s=17$ rad/s. Quel est le couple de sortie ?`, R`A reducer with efficiency $0.85$ receives $P_e=2$ kW; its output shaft turns at $\omega_s=17$ rad/s. What is the output torque?`, R`مخفض مردوده $0{,}85$ يستقبل $P_e=2$ kW؛ عمود خروجه يدور بـ $\omega_s=17$ rad/s. ما عزم الخروج؟`),
          options: [
            ok(same(R`$C_s=100$ N·m`)),
            no(N(R`$C_s\approx117{,}6$ N·m`), L('$\\frac{2000}{17}$ : on a utilisé $P_e$ au lieu de $P_s=\\eta P_e$.', '$\\frac{2000}{17}$: used $P_e$ instead of $P_s=\\eta P_e$.', '$\\frac{2000}{17}$: استعملنا $P_e$ بدل $P_s=\\eta P_e$.'), 'chain-order'),
            no(same(R`$C_s=28\,900$ N·m`), L('On a multiplié $P_s$ par $\\omega_s$ ; le couple est $\\frac{P_s}{\\omega_s}$.', 'Multiplied $P_s$ by $\\omega_s$; torque is $\\frac{P_s}{\\omega_s}$.', 'ضربنا $P_s$ في $\\omega_s$؛ العزم هو $\\frac{P_s}{\\omega_s}$.'), 'formula-swap'),
            no(N(R`$C_s=0{,}1$ N·m`), L('On a laissé $P=1{,}7$ kW sans convertir en W.', 'Left $P=1.7$ kW without converting to W.', 'تركنا $P=1{,}7$ kW دون التحويل إلى W.'), 'formula-swap')
          ], answer: 0,
          explanation: L(R`$P_s=0{,}85\times2000=1700$ W ; $C_s=\frac{P_s}{\omega_s}=\frac{1700}{17}=100$ N·m.`, R`$P_s=0.85\times2000=1700$ W; $C_s=\frac{P_s}{\omega_s}=\frac{1700}{17}=100$ N·m.`, R`$P_s=0{,}85\times2000=1700$ W؛ $C_s=\frac{P_s}{\omega_s}=\frac{1700}{17}=100$ N·m.`) }
      ],
      mastery: [
        { id: 't7-m1', difficulty: 3, skill: L('Choisir le rapport', 'Choosing the ratio', 'اختيار النسبة'),
          stem: L(R`Un moteur fournit $C_e=5$ N·m. Le récepteur demande $C_s=60$ N·m. Avec un réducteur de rendement $0{,}8$, quel rapport faut-il ?`, R`A motor supplies $C_e=5$ N·m. The receiver needs $C_s=60$ N·m. With a reducer of efficiency $0.8$, what ratio is needed?`, R`محرك يعطي $C_e=5$ N·m. المستقبل يتطلب $C_s=60$ N·m. بمخفض مردوده $0{,}8$، ما النسبة اللازمة؟`),
          options: [
            ok(same(R`$r=\frac{1}{15}$`)),
            no(same(R`$r=\frac{1}{12}$`), L('$\\frac{5}{60}$ : c’est le rapport idéal ; avec les pertes il faut réduire davantage.', '$\\frac{5}{60}$: the ideal ratio; with losses you must reduce more.', '$\\frac{5}{60}$: النسبة المثالية؛ مع الضياعات يجب التخفيض أكثر.'), 'power-gain'),
            no(same(R`$r=15$`), L('Un multiplicateur diminuerait le couple.', 'A multiplier would reduce torque.', 'المضاعف سيخفض العزم.'), 'reducer-torque'),
            no(N(R`$r\approx0{,}104$`), L('$\\frac{C_e}{\\eta C_s}$ : on a divisé par $\\eta$ au lieu de multiplier.', '$\\frac{C_e}{\\eta C_s}$: divided by $\\eta$ instead of multiplying.', '$\\frac{C_e}{\\eta C_s}$: قسمنا على $\\eta$ بدل الضرب.'), 'eta-inverse')
          ], answer: 0,
          explanation: L(R`$C_s=\frac{\eta C_e}{r}\Rightarrow r=\frac{\eta C_e}{C_s}=\frac{0{,}8\times5}{60}=\frac{4}{60}=\frac{1}{15}$.`, R`$C_s=\frac{\eta C_e}{r}\Rightarrow r=\frac{\eta C_e}{C_s}=\frac{0.8\times5}{60}=\frac{4}{60}=\frac{1}{15}$.`, R`$C_s=\frac{\eta C_e}{r}\Rightarrow r=\frac{\eta C_e}{C_s}=\frac{0{,}8\times5}{60}=\frac{4}{60}=\frac{1}{15}$.`) },
        { id: 't7-m2', difficulty: 3, skill: L('Cas du multiplicateur', 'The multiplier case', 'حالة المضاعف'),
          stem: L(R`Un multiplicateur d’éolienne a $r=3$ et $\eta=0{,}9$. Le rotor lui transmet $C_e=30$ N·m. Quel couple reçoit la génératrice ?`, R`A wind-turbine multiplier has $r=3$ and $\eta=0.9$. The rotor gives it $C_e=30$ N·m. What torque does the generator receive?`, R`مضاعف عنفة ريحية له $r=3$ و$\eta=0{,}9$. الدوار ينقل إليه $C_e=30$ N·m. ما العزم الذي يستقبله المولد؟`),
          options: [
            ok(same(R`$C_s=9$ N·m`)),
            no(same(R`$C_s=81$ N·m`), L('On a multiplié par $r$ : un multiplicateur de vitesse <em>diminue</em> le couple.', 'Multiplied by $r$: a speed multiplier <em>reduces</em> torque.', 'ضربنا في $r$: مضاعف السرعة <em>يخفض</em> العزم.'), 'reducer-torque'),
            no(same(R`$C_s=10$ N·m`), L('Rendement oublié.', 'Efficiency forgotten.', 'نسينا المردود.'), 'power-gain'),
            no(N(R`$C_s\approx11{,}1$ N·m`), L('On a divisé par $\\eta$ au lieu de multiplier.', 'Divided by $\\eta$ instead of multiplying.', 'قسمنا على $\\eta$ بدل الضرب.'), 'eta-inverse')
          ], answer: 0,
          explanation: L(R`$C_s=\frac{\eta C_e}{r}=\frac{0{,}9\times30}{3}=9$ N·m : trois fois plus vite, environ trois fois moins de couple.`, R`$C_s=\frac{\eta C_e}{r}=\frac{0.9\times30}{3}=9$ N·m: three times faster, about three times less torque.`, R`$C_s=\frac{\eta C_e}{r}=\frac{0{,}9\times30}{3}=9$ N·m: أسرع بثلاث مرات، وعزم أقل بثلاث مرات تقريبا.`) }
      ]
    }
  };
})(window.SUITES);
