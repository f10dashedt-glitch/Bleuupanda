/* Le dipôle RC · concepts r5–r8: series and parallel combinations, the RC dipole and the voltage step,
   the charging differential equation. Pre-authored; numeric answers rechecked by dipole-rc/tools/math.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const N = (s) => L(s, s.replace(/\{,\}/g, '.'), s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  S.concepts = S.concepts || {};

  /* ───────── r5 · Association en série ───────── */
  S.concepts.r5 = {
    sci: L(
R`<p><strong>Montage.</strong> $n$ condensateurs $C_1,\dots,C_n$ sont branchés l’un après l’autre. On cherche le condensateur unique $C_{eq}$ qui, sous la même tension $U$, porterait la même charge.</p>
<p><strong>Ce qui est commun.</strong> Le même courant traverse tous les condensateurs : $i=i_1=i_2=\dots=i_n$. Partis déchargés, ils portent donc tous la <strong>même charge</strong> $q$.</p>
<p><strong>Ce qui s’ajoute.</strong> Les tensions : $U=U_1+U_2+\dots+U_n$, avec $U_k=\frac{q}{C_k}$. D’où</p>
<p>$$\frac{q}{C_{eq}}=\sum_k\frac{q}{C_k}\quad\Longrightarrow\quad\frac{1}{C_{eq}}=\sum_k\frac{1}{C_k} .$$</p>
<p><strong>À retenir.</strong> $C_{eq}$ est plus petite que la plus petite des capacités. Pour deux condensateurs : $C_{eq}=\frac{C_1C_2}{C_1+C_2}$ ; pour $n$ condensateurs identiques : $C_{eq}=\frac Cn$. La tension se partage en raison inverse des capacités : le plus petit condensateur reçoit la plus grande tension.</p>`,
R`<p><strong>Circuit.</strong> $n$ capacitors $C_1,\dots,C_n$ are connected one after the other. We look for the single capacitor $C_{eq}$ that, at the same voltage $U$, would carry the same charge.</p>
<p><strong>What is shared.</strong> The same current flows through every capacitor: $i=i_1=i_2=\dots=i_n$. Starting uncharged, they all carry the <strong>same charge</strong> $q$.</p>
<p><strong>What adds up.</strong> The voltages: $U=U_1+U_2+\dots+U_n$, with $U_k=\frac{q}{C_k}$. Hence</p>
<p>$$\frac{q}{C_{eq}}=\sum_k\frac{q}{C_k}\quad\Longrightarrow\quad\frac{1}{C_{eq}}=\sum_k\frac{1}{C_k} .$$</p>
<p><strong>Remember.</strong> $C_{eq}$ is smaller than the smallest capacitance. For two capacitors: $C_{eq}=\frac{C_1C_2}{C_1+C_2}$; for $n$ identical ones: $C_{eq}=\frac Cn$. The voltage splits in inverse proportion to the capacitances: the smallest capacitor gets the largest voltage.</p>`,
R`<p><strong>التركيب.</strong> نركب $n$ مكثفات $C_1,\dots,C_n$ الواحد تلو الآخر. نبحث عن المكثف الوحيد $C_{eq}$ الذي يحمل نفس الشحنة تحت نفس التوتر $U$.</p>
<p><strong>ما هو مشترك.</strong> نفس التيار يعبر جميع المكثفات: $i=i_1=i_2=\dots=i_n$. وبما أنها كانت غير مشحونة فإنها تحمل جميعها <strong>نفس الشحنة</strong> $q$.</p>
<p><strong>ما يتجمع.</strong> التوترات: $U=U_1+U_2+\dots+U_n$ مع $U_k=\frac{q}{C_k}$. ومنه</p>
<p>$$\frac{q}{C_{eq}}=\sum_k\frac{q}{C_k}\quad\Longrightarrow\quad\frac{1}{C_{eq}}=\sum_k\frac{1}{C_k} .$$</p>
<p><strong>للحفظ.</strong> $C_{eq}$ أصغر من أصغر السعات. بالنسبة لمكثفين: $C_{eq}=\frac{C_1C_2}{C_1+C_2}$؛ ولـ $n$ مكثفات متماثلة: $C_{eq}=\frac Cn$. يتوزع التوتر عكسيا مع السعات: أصغر مكثف يأخذ أكبر توتر.</p>`),
    child: L(
R`<p>Mettre des condensateurs en série, c’est comme éloigner les armatures : on empile des couches d’isolant. Or plus les armatures sont loin, plus la capacité est petite. Voilà pourquoi la capacité équivalente <em>diminue</em>.</p>
<p>Les électrons qui quittent une armature sont exactement ceux qui arrivent sur la suivante : tout le monde porte la même charge. Comme $u=\frac qC$, le plus petit condensateur, qui « déborde » le plus vite, prend la plus grosse part de la tension.</p>`,
R`<p>Putting capacitors in series is like moving the plates further apart: you stack layers of insulator. And the further apart the plates, the smaller the capacitance. That is why the equivalent capacitance <em>goes down</em>.</p>
<p>The electrons leaving one plate are exactly those arriving on the next: everyone carries the same charge. Since $u=\frac qC$, the smallest capacitor, which “fills up” fastest, takes the biggest share of the voltage.</p>`,
R`<p>تركيب المكثفات على التوالي يشبه إبعاد اللبوسين: نكدس طبقات من العازل. وكلما ابتعد اللبوسان صغرت السعة. لهذا <em>تنقص</em> السعة المكافئة.</p>
<p>الإلكترونات التي تغادر لبوسا هي نفسها التي تصل إلى اللبوس الموالي: الجميع يحمل نفس الشحنة. وبما أن $u=\frac qC$ فإن أصغر مكثف، الذي «يمتلئ» أسرع، يأخذ أكبر نصيب من التوتر.</p>`),
    stages: {
      understand: [
        { id: 'r5-u1', difficulty: 1, skill: L('Capacité équivalente en série', 'Equivalent capacitance in series', 'السعة المكافئة على التوالي'),
          stem: L(R`Pour des condensateurs $C_1,\dots,C_n$ montés en série, la capacité équivalente vérifie :`, R`For capacitors $C_1,\dots,C_n$ in series, the equivalent capacitance satisfies:`, R`بالنسبة لمكثفات $C_1,\dots,C_n$ مركبة على التوالي، تحقق السعة المكافئة:`),
          options: [
            ok(same(R`$\dfrac{1}{C_{eq}}=\sum\dfrac{1}{C_i}$`)),
            no(same(R`$C_{eq}=\sum C_i$`), L(R`C’est la formule du montage en <em>parallèle</em>. En série, ce sont les tensions $\frac{q}{C_i}$ qui s’ajoutent.`, R`That is the <em>parallel</em> formula. In series, it is the voltages $\frac{q}{C_i}$ that add up.`, R`هذه علاقة التركيب على <em>التوازي</em>. على التوالي تتجمع التوترات $\frac{q}{C_i}$.`), 'series-parallel'),
            no(same(R`$C_{eq}=\prod C_i$`), L('Un produit de capacités n’est pas une capacité (il s’exprimerait en $\\text{F}^n$).', 'A product of capacitances is not a capacitance (it would be in $\\text{F}^n$).', 'جداء سعات ليس سعة (وحدته $\\text{F}^n$).'), 'algebra'),
            no(same(R`$\dfrac{1}{C_{eq}}=\sum C_i$`), L(R`Les deux membres n’ont pas la même unité : on ajoute des inverses $\frac1{C_i}$.`, R`The two sides do not have the same unit: you add the reciprocals $\frac1{C_i}$.`, R`الطرفان ليس لهما نفس الوحدة: نجمع المقلوبات $\frac1{C_i}$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`En série, même charge $q$ et tensions qui s’ajoutent : $\frac{q}{C_{eq}}=\sum\frac{q}{C_i}$, d’où $\frac{1}{C_{eq}}=\sum\frac{1}{C_i}$.`, R`In series: same charge $q$, voltages add: $\frac{q}{C_{eq}}=\sum\frac{q}{C_i}$, hence $\frac{1}{C_{eq}}=\sum\frac{1}{C_i}$.`, R`على التوالي: نفس الشحنة $q$ والتوترات تتجمع: $\frac{q}{C_{eq}}=\sum\frac{q}{C_i}$، ومنه $\frac{1}{C_{eq}}=\sum\frac{1}{C_i}$.`) },
        { id: 'r5-u2', difficulty: 1, skill: L('Grandeur commune en série', 'What is shared in series', 'المقدار المشترك على التوالي'),
          stem: L('Des condensateurs initialement déchargés sont chargés en série. Quelle grandeur est la même pour tous ?', 'Initially uncharged capacitors are charged in series. Which quantity is the same for all of them?', 'نشحن على التوالي مكثفات غير مشحونة بدئيا. أي مقدار هو نفسه بالنسبة لجميعها؟'),
          options: [
            ok(L('La charge $q$', 'The charge $q$', 'الشحنة $q$')),
            no(L('La tension à leurs bornes', 'The voltage across them', 'التوتر بين مربطيها'), L('La tension commune caractérise le montage en parallèle. En série, les tensions s’ajoutent et diffèrent si les capacités diffèrent.', 'A common voltage is the parallel case. In series, the voltages add up and differ when the capacitances differ.', 'التوتر المشترك يميز التركيب على التوازي. على التوالي تتجمع التوترات وتختلف إذا اختلفت السعات.'), 'series-parallel'),
            no(L('La capacité', 'The capacitance', 'السعة'), L('Chaque condensateur garde sa propre capacité ; le montage ne la modifie pas.', 'Each capacitor keeps its own capacitance; the circuit does not change it.', 'يحتفظ كل مكثف بسعته الخاصة؛ ولا يغيرها التركيب.'), 'capacity-def'),
            no(L('L’énergie stockée', 'The stored energy', 'الطاقة المخزونة'), L(R`Avec la même charge, $E_e=\frac{q^2}{2C}$ dépend de $C$ : les énergies diffèrent.`, R`With the same charge, $E_e=\frac{q^2}{2C}$ depends on $C$: the energies differ.`, R`بنفس الشحنة، $E_e=\frac{q^2}{2C}$ تتعلق بـ $C$: الطاقات تختلف.`), 'energy-formula')
          ], answer: 0,
          explanation: L(R`Le même courant traverse tous les condensateurs, pendant la même durée : ils reçoivent tous la même charge $q$.`, R`The same current flows through every capacitor for the same time: they all receive the same charge $q$.`, R`نفس التيار يعبر جميع المكثفات خلال نفس المدة: تتلقى جميعها نفس الشحنة $q$.`) },
        { id: 'r5-u3', difficulty: 2, skill: L('Ordre de grandeur de $C_{eq}$', 'Size of $C_{eq}$', 'رتبة قدر $C_{eq}$'),
          stem: L(R`Comment se situe la capacité équivalente de condensateurs en série ?`, R`Where does the equivalent capacitance of capacitors in series lie?`, R`أين تقع السعة المكافئة لمكثفات مركبة على التوالي؟`),
          options: [
            ok(L('Elle est plus petite que la plus petite des capacités', 'It is smaller than the smallest capacitance', 'أصغر من أصغر السعات')),
            no(L('Elle est plus grande que la plus grande', 'It is larger than the largest one', 'أكبر من أكبر السعات'), L('C’est le cas du parallèle. En série, on ajoute des inverses, donc $\\frac1{C_{eq}}$ est grand et $C_{eq}$ petit.', 'That is the parallel case. In series you add reciprocals, so $\\frac1{C_{eq}}$ is large and $C_{eq}$ small.', 'هذه حالة التوازي. على التوالي نجمع المقلوبات، إذن $\\frac1{C_{eq}}$ كبير و$C_{eq}$ صغير.'), 'series-parallel'),
            no(L('Elle est égale à la moyenne des capacités', 'It equals the average of the capacitances', 'تساوي معدل السعات'), L(R`Exemple : $3\,\mu\text{F}$ et $6\,\mu\text{F}$ en série donnent $2\,\mu\text{F}$, pas $4{,}5\,\mu\text{F}$.`, R`Example: $3\,\mu\text{F}$ and $6\,\mu\text{F}$ in series give $2\,\mu\text{F}$, not $4.5\,\mu\text{F}$.`, R`مثال: $3\,\mu\text{F}$ و$6\,\mu\text{F}$ على التوالي تعطيان $2\,\mu\text{F}$ وليس $4{,}5\,\mu\text{F}$.`), 'algebra'),
            no(L('Elle est comprise entre la plus petite et la plus grande', 'It lies between the smallest and the largest', 'محصورة بين أصغرها وأكبرها'), L(R`Comme $\frac{1}{C_{eq}}>\frac{1}{C_k}$ pour chaque $k$, on a $C_{eq}< C_k$ pour tous : elle est sous la plus petite.`, R`Since $\frac{1}{C_{eq}}>\frac{1}{C_k}$ for every $k$, $C_{eq}< C_k$ for all of them: it is below the smallest.`, R`بما أن $\frac{1}{C_{eq}}>\frac{1}{C_k}$ لكل $k$ فإن $C_{eq}< C_k$ للجميع: إنها تحت أصغرها.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$\frac{1}{C_{eq}}=\sum\frac{1}{C_k}>\frac{1}{C_k}$ pour chaque $k$, donc $C_{eq}$ est inférieure à chacune des capacités.`, R`$\frac{1}{C_{eq}}=\sum\frac{1}{C_k}>\frac{1}{C_k}$ for every $k$, so $C_{eq}$ is below each capacitance.`, R`$\frac{1}{C_{eq}}=\sum\frac{1}{C_k}>\frac{1}{C_k}$ لكل $k$، إذن $C_{eq}$ أصغر من كل سعة.`) }
      ],
      apply: [
        { id: 'r5-a1', difficulty: 2, skill: L('Deux condensateurs en série', 'Two capacitors in series', 'مكثفان على التوالي'),
          stem: L(R`$C_1=6\,\mu\text{F}$ et $C_2=3\,\mu\text{F}$ sont montés en série. Que vaut $C_{eq}$ ?`, R`$C_1=6\,\mu\text{F}$ and $C_2=3\,\mu\text{F}$ are in series. What is $C_{eq}$?`, R`$C_1=6\,\mu\text{F}$ و$C_2=3\,\mu\text{F}$ مركبان على التوالي. ما قيمة $C_{eq}$؟`),
          options: [
            ok(same(R`$C_{eq}=2\,\mu\text{F}$`)),
            no(same(R`$C_{eq}=9\,\mu\text{F}$`), L('La somme correspond au montage en parallèle.', 'The sum is the parallel case.', 'المجموع يوافق التركيب على التوازي.'), 'series-parallel'),
            no(N(R`$C_{eq}=4{,}5\,\mu\text{F}$`), L('Ce n’est pas une moyenne : on additionne les inverses.', 'It is not an average: you add the reciprocals.', 'ليس معدلا: نجمع المقلوبات.'), 'algebra'),
            no(N(R`$C_{eq}=0{,}5\,\mu\text{F}$`), L(R`$\frac16+\frac13=\frac12$ est $\frac{1}{C_{eq}}$ : il reste à prendre l’inverse.`, R`$\frac16+\frac13=\frac12$ is $\frac{1}{C_{eq}}$: you still have to take the reciprocal.`, R`$\frac16+\frac13=\frac12$ هو $\frac{1}{C_{eq}}$: بقي أخذ المقلوب.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$\frac{1}{C_{eq}}=\frac16+\frac13=\frac12\,\mu\text{F}^{-1}$, donc $C_{eq}=2\,\mu\text{F}$ (ou $\frac{C_1C_2}{C_1+C_2}=\frac{18}{9}$).`, R`$\frac{1}{C_{eq}}=\frac16+\frac13=\frac12\,\mu\text{F}^{-1}$, so $C_{eq}=2\,\mu\text{F}$ (or $\frac{C_1C_2}{C_1+C_2}=\frac{18}{9}$).`, R`$\frac{1}{C_{eq}}=\frac16+\frac13=\frac12\,\mu\text{F}^{-1}$، إذن $C_{eq}=2\,\mu\text{F}$ (أو $\frac{C_1C_2}{C_1+C_2}=\frac{18}{9}$).`) },
        { id: 'r5-a2', difficulty: 2, skill: L('Condensateurs identiques en série', 'Identical capacitors in series', 'مكثفات متماثلة على التوالي'),
          stem: L(R`Trois condensateurs identiques de $12\,\mu\text{F}$ sont montés en série. Que vaut $C_{eq}$ ?`, R`Three identical $12\,\mu\text{F}$ capacitors are in series. What is $C_{eq}$?`, R`ثلاثة مكثفات متماثلة سعة كل منها $12\,\mu\text{F}$ مركبة على التوالي. ما قيمة $C_{eq}$؟`),
          options: [
            ok(same(R`$C_{eq}=4\,\mu\text{F}$`)),
            no(same(R`$C_{eq}=36\,\mu\text{F}$`), L(R`$3\times12$ serait le montage en parallèle.`, R`$3\times12$ would be the parallel case.`, R`$3\times12$ يوافق التركيب على التوازي.`), 'series-parallel'),
            no(same(R`$C_{eq}=12\,\mu\text{F}$`), L('Les capacités ne restent pas inchangées : en série, la capacité équivalente diminue.', 'The capacitance does not stay the same: in series the equivalent capacitance decreases.', 'السعة لا تبقى كما هي: على التوالي تنقص السعة المكافئة.'), 'series-parallel'),
            no(N(R`$C_{eq}=0{,}25\,\mu\text{F}$`), L(R`$\frac{3}{12}=\frac14$ est l’inverse de $C_{eq}$ : $C_{eq}=4\,\mu\text{F}$.`, R`$\frac{3}{12}=\frac14$ is the reciprocal of $C_{eq}$: $C_{eq}=4\,\mu\text{F}$.`, R`$\frac{3}{12}=\frac14$ هو مقلوب $C_{eq}$: $C_{eq}=4\,\mu\text{F}$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$\frac{1}{C_{eq}}=\frac{3}{12}=\frac14\,\mu\text{F}^{-1}$, donc $C_{eq}=\frac{12}{3}=4\,\mu\text{F}$.`, R`$\frac{1}{C_{eq}}=\frac{3}{12}=\frac14\,\mu\text{F}^{-1}$, so $C_{eq}=\frac{12}{3}=4\,\mu\text{F}$.`, R`$\frac{1}{C_{eq}}=\frac{3}{12}=\frac14\,\mu\text{F}^{-1}$، إذن $C_{eq}=\frac{12}{3}=4\,\mu\text{F}$.`) }
      ],
      mastery: [
        { id: 'r5-m1', difficulty: 3, skill: L('Partage de la tension', 'How the voltage splits', 'توزيع التوتر'),
          stem: L(R`$C_1=6\,\mu\text{F}$ et $C_2=3\,\mu\text{F}$, en série et initialement déchargés, sont chargés sous $U=12\,\text{V}$. Quelle est la tension $U_1$ aux bornes de $C_1$ ?`, R`$C_1=6\,\mu\text{F}$ and $C_2=3\,\mu\text{F}$, in series and initially uncharged, are charged at $U=12\,\text{V}$. What is the voltage $U_1$ across $C_1$?`, R`$C_1=6\,\mu\text{F}$ و$C_2=3\,\mu\text{F}$، على التوالي وغير مشحونين بدئيا، يشحنان تحت $U=12\,\text{V}$. ما التوتر $U_1$ بين مربطي $C_1$؟`),
          options: [
            ok(same(R`$U_1=4\,\text{V}$`)),
            no(same(R`$U_1=8\,\text{V}$`), L(R`$8\,\text{V}$ est la tension de $C_2$ : le plus petit condensateur prend la plus grande tension ($U=\frac qC$).`, R`$8\,\text{V}$ is $C_2$’s voltage: the smaller capacitor takes the larger voltage ($U=\frac qC$).`, R`$8\,\text{V}$ هو توتر $C_2$: أصغر مكثف يأخذ أكبر توتر ($U=\frac qC$).`), 'capacity-def'),
            no(same(R`$U_1=6\,\text{V}$`), L('La tension ne se partage à parts égales que si les capacités sont égales.', 'The voltage only splits equally if the capacitances are equal.', 'لا يتوزع التوتر بالتساوي إلا إذا تساوت السعات.'), 'series-parallel'),
            no(same(R`$U_1=12\,\text{V}$`), L('Une tension commune est propre au parallèle ; en série, $U=U_1+U_2$.', 'A shared voltage is the parallel case; in series, $U=U_1+U_2$.', 'التوتر المشترك خاص بالتوازي؛ على التوالي $U=U_1+U_2$.'), 'series-parallel')
          ], answer: 0,
          explanation: L(R`$C_{eq}=2\,\mu\text{F}$, donc $q=C_{eq}U=24\,\mu\text{C}$, la même pour les deux. $U_1=\frac{q}{C_1}=\frac{24}{6}=4\,\text{V}$ (et $U_2=8\,\text{V}$, total $12\,\text{V}$).`, R`$C_{eq}=2\,\mu\text{F}$, so $q=C_{eq}U=24\,\mu\text{C}$, the same for both. $U_1=\frac{q}{C_1}=\frac{24}{6}=4\,\text{V}$ (and $U_2=8\,\text{V}$, total $12\,\text{V}$).`, R`$C_{eq}=2\,\mu\text{F}$، إذن $q=C_{eq}U=24\,\mu\text{C}$، نفسها للمكثفين. $U_1=\frac{q}{C_1}=\frac{24}{6}=4\,\text{V}$ (و$U_2=8\,\text{V}$، المجموع $12\,\text{V}$).`) },
        { id: 'r5-m2', difficulty: 3, skill: L('Réaliser une capacité', 'Building a capacitance', 'إنجاز سعة'),
          stem: L(R`On ne dispose que de condensateurs de $2\,\mu\text{F}$. Comment obtenir $1\,\mu\text{F}$ ?`, R`Only $2\,\mu\text{F}$ capacitors are available. How do you get $1\,\mu\text{F}$?`, R`لا نتوفر إلا على مكثفات سعتها $2\,\mu\text{F}$. كيف نحصل على $1\,\mu\text{F}$؟`),
          options: [
            ok(L('Deux condensateurs en série', 'Two capacitors in series', 'مكثفان على التوالي')),
            no(L('Deux condensateurs en parallèle', 'Two capacitors in parallel', 'مكثفان على التوازي'), L(R`En parallèle, $2+2=4\,\mu\text{F}$ : la capacité augmente.`, R`In parallel, $2+2=4\,\mu\text{F}$: the capacitance goes up.`, R`على التوازي $2+2=4\,\mu\text{F}$: تزداد السعة.`), 'series-parallel'),
            no(L('Trois condensateurs en série', 'Three capacitors in series', 'ثلاثة مكثفات على التوالي'), L(R`Trois en série donnent $\frac23\,\mu\text{F}$, pas $1\,\mu\text{F}$.`, R`Three in series give $\frac23\,\mu\text{F}$, not $1\,\mu\text{F}$.`, R`ثلاثة على التوالي تعطي $\frac23\,\mu\text{F}$ وليس $1\,\mu\text{F}$.`), 'algebra'),
            no(L('C’est impossible : on ne peut pas descendre sous $2\\,\\mu$F', 'It is impossible: you cannot go below $2\\,\\mu$F', 'مستحيل: لا يمكن النزول تحت $2\\,\\mu$F'), L('Le montage en série donne justement une capacité plus petite que chacune.', 'A series connection gives precisely a capacitance smaller than each one.', 'التركيب على التوالي يعطي بالضبط سعة أصغر من كل واحدة.'), 'series-parallel')
          ], answer: 0,
          explanation: L(R`Deux condensateurs identiques en série : $C_{eq}=\frac C2=\frac22=1\,\mu\text{F}$.`, R`Two identical capacitors in series: $C_{eq}=\frac C2=\frac22=1\,\mu\text{F}$.`, R`مكثفان متماثلان على التوالي: $C_{eq}=\frac C2=\frac22=1\,\mu\text{F}$.`) }
      ]
    }
  };

  /* ───────── r6 · Association en parallèle ───────── */
  S.concepts.r6 = {
    sci: L(
R`<p><strong>Montage.</strong> $n$ condensateurs sont branchés entre les deux mêmes points.</p>
<p><strong>Ce qui est commun.</strong> La tension : $U=U_1=U_2=\dots=U_n$.</p>
<p><strong>Ce qui s’ajoute.</strong> Les courants, $i=i_1+i_2+\dots+i_n$, donc les charges : $q_{eq}=\sum q_k$. Avec $q_k=C_kU$ :</p>
<p>$$C_{eq}\,U=\sum_k C_k\,U\quad\Longrightarrow\quad C_{eq}=\sum_k C_k .$$</p>
<p><strong>À retenir.</strong> $C_{eq}$ est plus grande que la plus grande des capacités ; tout se passe comme si l’on additionnait les surfaces des armatures. Chaque condensateur porte une charge proportionnelle à sa capacité : $q_k=C_kU$.</p>
<p><strong>Comparaison.</strong> Parallèle : même $U$, capacités qui s’ajoutent. Série : même $q$, inverses qui s’ajoutent.</p>`,
R`<p><strong>Circuit.</strong> $n$ capacitors are connected between the same two points.</p>
<p><strong>What is shared.</strong> The voltage: $U=U_1=U_2=\dots=U_n$.</p>
<p><strong>What adds up.</strong> The currents, $i=i_1+i_2+\dots+i_n$, hence the charges: $q_{eq}=\sum q_k$. With $q_k=C_kU$:</p>
<p>$$C_{eq}\,U=\sum_k C_k\,U\quad\Longrightarrow\quad C_{eq}=\sum_k C_k .$$</p>
<p><strong>Remember.</strong> $C_{eq}$ is larger than the largest capacitance; it is as if the plate areas were added together. Each capacitor carries a charge proportional to its capacitance: $q_k=C_kU$.</p>
<p><strong>Comparison.</strong> Parallel: same $U$, capacitances add. Series: same $q$, reciprocals add.</p>`,
R`<p><strong>التركيب.</strong> نركب $n$ مكثفات بين نفس النقطتين.</p>
<p><strong>ما هو مشترك.</strong> التوتر: $U=U_1=U_2=\dots=U_n$.</p>
<p><strong>ما يتجمع.</strong> التيارات $i=i_1+i_2+\dots+i_n$، إذن الشحنات: $q_{eq}=\sum q_k$. ومع $q_k=C_kU$:</p>
<p>$$C_{eq}\,U=\sum_k C_k\,U\quad\Longrightarrow\quad C_{eq}=\sum_k C_k .$$</p>
<p><strong>للحفظ.</strong> $C_{eq}$ أكبر من أكبر السعات؛ كأننا نجمع مساحات اللبوسات. كل مكثف يحمل شحنة تتناسب مع سعته: $q_k=C_kU$.</p>
<p><strong>مقارنة.</strong> التوازي: نفس $U$ والسعات تتجمع. التوالي: نفس $q$ والمقلوبات تتجمع.</p>`),
    child: L(
R`<p>Brancher des condensateurs en parallèle, c’est poser plusieurs seaux côte à côte et les remplir jusqu’au même niveau : c’est comme avoir un seul seau, beaucoup plus large. Les largeurs (les capacités) s’additionnent.</p>
<p>Tous les seaux ont le même niveau d’eau (la même tension), mais le plus large contient le plus d’eau (la plus grande charge).</p>`,
R`<p>Connecting capacitors in parallel is like putting several buckets side by side and filling them to the same level: it is like one much wider bucket. The widths (the capacitances) add up.</p>
<p>All the buckets have the same water level (the same voltage), but the widest holds the most water (the largest charge).</p>`,
R`<p>تركيب المكثفات على التوازي يشبه وضع عدة دلاء جنبا إلى جنب وملأها إلى نفس المستوى: كأنه دلو واحد أعرض بكثير. العروض (السعات) تتجمع.</p>
<p>لكل الدلاء نفس مستوى الماء (نفس التوتر)، لكن أعرضها يحتوي أكبر كمية من الماء (أكبر شحنة).</p>`),
    stages: {
      understand: [
        { id: 'r6-u1', difficulty: 1, skill: L('Capacité équivalente en parallèle', 'Equivalent capacitance in parallel', 'السعة المكافئة على التوازي'),
          stem: L(R`Pour des condensateurs $C_1,\dots,C_n$ montés en parallèle :`, R`For capacitors $C_1,\dots,C_n$ in parallel:`, R`بالنسبة لمكثفات $C_1,\dots,C_n$ مركبة على التوازي:`),
          options: [
            ok(same(R`$C_{eq}=\sum C_i$`)),
            no(same(R`$\dfrac{1}{C_{eq}}=\sum\dfrac{1}{C_i}$`), L('C’est la formule du montage en série.', 'That is the series formula.', 'هذه علاقة التركيب على التوالي.'), 'series-parallel'),
            no(same(R`$C_{eq}=\max_i C_i$`), L('Chaque condensateur ajoute sa propre charge : la capacité équivalente dépasse la plus grande.', 'Each capacitor adds its own charge: the equivalent capacitance exceeds the largest one.', 'كل مكثف يضيف شحنته: السعة المكافئة تتجاوز أكبرها.'), 'algebra'),
            no(same(R`$C_{eq}=\dfrac{1}{n}\sum C_i$`), L('Ce n’est pas une moyenne : les charges s’additionnent sous la même tension.', 'It is not an average: the charges add up at the same voltage.', 'ليس معدلا: الشحنات تتجمع تحت نفس التوتر.'), 'algebra')
          ], answer: 0,
          explanation: L(R`Même tension $U$ et charges qui s’ajoutent : $C_{eq}U=\sum C_iU$, d’où $C_{eq}=\sum C_i$.`, R`Same voltage $U$, charges add up: $C_{eq}U=\sum C_iU$, hence $C_{eq}=\sum C_i$.`, R`نفس التوتر $U$ والشحنات تتجمع: $C_{eq}U=\sum C_iU$، ومنه $C_{eq}=\sum C_i$.`) },
        { id: 'r6-u2', difficulty: 1, skill: L('Grandeur commune en parallèle', 'What is shared in parallel', 'المقدار المشترك على التوازي'),
          stem: L('En parallèle, quelle grandeur est la même pour tous les condensateurs ?', 'In parallel, which quantity is the same for every capacitor?', 'على التوازي، أي مقدار هو نفسه لجميع المكثفات؟'),
          options: [
            ok(L('La tension à leurs bornes', 'The voltage across them', 'التوتر بين مربطيها')),
            no(L('La charge', 'The charge', 'الشحنة'), L(R`Chaque condensateur porte $q_k=C_kU$ : les charges diffèrent si les capacités diffèrent.`, R`Each capacitor carries $q_k=C_kU$: the charges differ when the capacitances differ.`, R`كل مكثف يحمل $q_k=C_kU$: تختلف الشحنات إذا اختلفت السعات.`), 'series-parallel'),
            no(L('L’intensité du courant', 'The current', 'شدة التيار'), L('En parallèle, les courants se partagent entre les branches : ils s’ajoutent, ils ne sont pas égaux.', 'In parallel, the currents split between the branches: they add up, they are not equal.', 'على التوازي تتوزع التيارات على الفروع: تتجمع ولا تتساوى.'), 'series-parallel'),
            no(L('La capacité', 'The capacitance', 'السعة'), L('Chaque condensateur garde sa capacité propre.', 'Each capacitor keeps its own capacitance.', 'يحتفظ كل مكثف بسعته الخاصة.'), 'capacity-def')
          ], answer: 0,
          explanation: L('Les condensateurs sont branchés entre les deux mêmes points : ils ont tous la même tension $U$.', 'The capacitors are connected between the same two points: they all have the same voltage $U$.', 'المكثفات مركبة بين نفس النقطتين: لها جميعا نفس التوتر $U$.') },
        { id: 'r6-u3', difficulty: 2, skill: L('Interpréter $C_{eq}=\\sum C_i$', 'Interpreting $C_{eq}=\\sum C_i$', 'تأويل $C_{eq}=\\sum C_i$'),
          stem: L('Pourquoi la capacité augmente-t-elle quand on met des condensateurs en parallèle ?', 'Why does the capacitance increase when capacitors are put in parallel?', 'لماذا تزداد السعة عند تركيب المكثفات على التوازي؟'),
          options: [
            ok(L('Tout se passe comme si les surfaces des armatures s’ajoutaient', 'It is as if the plate areas were added together', 'كأن مساحات اللبوسات تتجمع')),
            no(L('Tout se passe comme si les distances entre armatures s’ajoutaient', 'It is as if the distances between plates were added together', 'كأن المسافات بين اللبوسات تتجمع'), L('Ajouter des épaisseurs d’isolant, c’est le montage en série, qui fait diminuer la capacité.', 'Adding thicknesses of insulator is the series case, which lowers the capacitance.', 'إضافة سمك العازل هي حالة التوالي التي تنقص السعة.'), 'series-parallel'),
            no(L('Parce que la tension augmente', 'Because the voltage increases', 'لأن التوتر يزداد'), L('La tension est la même pour tous ; et de toute façon la capacité ne dépend pas de la tension.', 'The voltage is the same for all; and anyway capacitance does not depend on voltage.', 'التوتر نفسه للجميع؛ ثم إن السعة لا تتعلق بالتوتر أصلا.'), 'capacity-def'),
            no(L('Parce que les charges des armatures se compensent', 'Because the plate charges cancel out', 'لأن شحنات اللبوسات تتعادل'), L('Les charges positives sont toutes du même côté : elles s’ajoutent au lieu de se compenser.', 'The positive charges are all on the same side: they add up instead of cancelling.', 'الشحنات الموجبة كلها في نفس الجهة: تتجمع بدل أن تتعادل.'), 'armature-charge')
          ], answer: 0,
          explanation: L('Les armatures reliées au même point forment une seule grande armature : à tension égale, elles portent plus de charge, comme une surface plus grande.', 'The plates joined at the same point act as one big plate: at equal voltage they carry more charge, like a larger area.', 'اللبوسات المرتبطة بنفس النقطة تكون لبوسا واحدا كبيرا: تحت نفس التوتر تحمل شحنة أكبر، كمساحة أكبر.') }
      ],
      apply: [
        { id: 'r6-a1', difficulty: 2, skill: L('Somme avec préfixes', 'Adding with prefixes', 'الجمع مع البادئات'),
          stem: N(R`On monte en parallèle $2{,}2\,\mu\text{F}$, $4{,}7\,\mu\text{F}$ et $100\,\text{nF}$. Que vaut $C_{eq}$ ?`),
          options: [
            ok(same(R`$C_{eq}=7\,\mu\text{F}$`)),
            no(N(R`$C_{eq}=106{,}9\,\mu\text{F}$`), L(R`$100\,\text{nF}=0{,}1\,\mu\text{F}$, pas $100\,\mu\text{F}$.`, R`$100\,\text{nF}=0.1\,\mu\text{F}$, not $100\,\mu\text{F}$.`, R`$100\,\text{nF}=0{,}1\,\mu\text{F}$ وليس $100\,\mu\text{F}$.`), 'units'),
            no(N(R`$C_{eq}=6{,}9\,\mu\text{F}$`), L(R`Le troisième condensateur a été oublié : $0{,}1\,\mu\text{F}$ compte aussi.`, R`The third capacitor was left out: $0.1\,\mu\text{F}$ counts too.`, R`نسينا المكثف الثالث: $0{,}1\,\mu\text{F}$ تحسب أيضا.`), 'units'),
            no(N(R`$C_{eq}=0{,}094\,\mu\text{F}$`), L('C’est la formule de la série (somme des inverses).', 'That is the series formula (sum of reciprocals).', 'هذه علاقة التوالي (مجموع المقلوبات).'), 'series-parallel')
          ], answer: 0,
          explanation: L(R`$100\,\text{nF}=0{,}1\,\mu\text{F}$, donc $C_{eq}=2{,}2+4{,}7+0{,}1=7\,\mu\text{F}$.`, R`$100\,\text{nF}=0.1\,\mu\text{F}$, so $C_{eq}=2.2+4.7+0.1=7\,\mu\text{F}$.`, R`$100\,\text{nF}=0{,}1\,\mu\text{F}$، إذن $C_{eq}=2{,}2+4{,}7+0{,}1=7\,\mu\text{F}$.`) },
        { id: 'r6-a2', difficulty: 2, skill: L('Charge totale en parallèle', 'Total charge in parallel', 'الشحنة الكلية على التوازي'),
          stem: L(R`$C_1=10\,\mu\text{F}$ et $C_2=40\,\mu\text{F}$ sont montés en parallèle sous $U=6\,\text{V}$. Quelle charge totale portent-ils ?`, R`$C_1=10\,\mu\text{F}$ and $C_2=40\,\mu\text{F}$ are in parallel at $U=6\,\text{V}$. What total charge do they carry?`, R`$C_1=10\,\mu\text{F}$ و$C_2=40\,\mu\text{F}$ مركبان على التوازي تحت $U=6\,\text{V}$. ما الشحنة الكلية التي يحملانها؟`),
          options: [
            ok(same(R`$Q=300\,\mu\text{C}$`)),
            no(same(R`$Q=48\,\mu\text{C}$`), L(R`$48\,\mu\text{C}$ vient de $C_{eq}=8\,\mu\text{F}$, la capacité de la <em>série</em>.`, R`$48\,\mu\text{C}$ comes from $C_{eq}=8\,\mu\text{F}$, the <em>series</em> capacitance.`, R`$48\,\mu\text{C}$ تأتي من $C_{eq}=8\,\mu\text{F}$، سعة <em>التوالي</em>.`), 'series-parallel'),
            no(same(R`$Q=50\,\mu\text{C}$`), L(R`$50\,\mu\text{F}$ est la capacité équivalente ; la charge est $C_{eq}\,U$.`, R`$50\,\mu\text{F}$ is the equivalent capacitance; the charge is $C_{eq}\,U$.`, R`$50\,\mu\text{F}$ هي السعة المكافئة؛ الشحنة هي $C_{eq}\,U$.`), 'capacity-def'),
            no(same(R`$Q=3\,\text{mC}$`), L(R`$300\,\mu\text{C}=0{,}3\,\text{mC}$ : un facteur $10$ s’est glissé.`, R`$300\,\mu\text{C}=0.3\,\text{mC}$: a factor of $10$ slipped in.`, R`$300\,\mu\text{C}=0{,}3\,\text{mC}$: تسرب عامل $10$.`), 'units')
          ], answer: 0,
          explanation: L(R`$C_{eq}=10+40=50\,\mu\text{F}$ et $Q=C_{eq}U=50\times10^{-6}\times6=3\times10^{-4}\,\text{C}=300\,\mu\text{C}$ (dont $240\,\mu\text{C}$ sur $C_2$).`, R`$C_{eq}=10+40=50\,\mu\text{F}$ and $Q=C_{eq}U=50\times10^{-6}\times6=3\times10^{-4}\,\text{C}=300\,\mu\text{C}$ ($240\,\mu\text{C}$ of it on $C_2$).`, R`$C_{eq}=10+40=50\,\mu\text{F}$ و$Q=C_{eq}U=50\times10^{-6}\times6=3\times10^{-4}\,\text{C}=300\,\mu\text{C}$ (منها $240\,\mu\text{C}$ على $C_2$).`) }
      ],
      mastery: [
        { id: 'r6-m1', difficulty: 3, skill: L('Partage d’une charge', 'Sharing a charge', 'تقاسم شحنة'),
          stem: L(R`$C_1=2\,\mu\text{F}$, chargé sous $10\,\text{V}$ puis isolé, est relié en parallèle à $C_2=3\,\mu\text{F}$ déchargé. La charge totale se conserve. Quelle est la tension commune finale ?`, R`$C_1=2\,\mu\text{F}$, charged at $10\,\text{V}$ then isolated, is connected in parallel to an uncharged $C_2=3\,\mu\text{F}$. The total charge is conserved. What is the final common voltage?`, R`المكثف $C_1=2\,\mu\text{F}$ المشحون تحت $10\,\text{V}$ ثم المعزول، يربط على التوازي بالمكثف $C_2=3\,\mu\text{F}$ غير المشحون. الشحنة الكلية تنحفظ. ما التوتر المشترك النهائي؟`),
          options: [
            ok(same(R`$U=4\,\text{V}$`)),
            no(same(R`$U=10\,\text{V}$`), L(R`La charge $20\,\mu\text{C}$ se répartit maintenant sur $5\,\mu\text{F}$ : la tension baisse.`, R`The $20\,\mu\text{C}$ charge now spreads over $5\,\mu\text{F}$: the voltage drops.`, R`الشحنة $20\,\mu\text{C}$ تتوزع الآن على $5\,\mu\text{F}$: ينخفض التوتر.`), 'physical-meaning'),
            no(same(R`$U=5\,\text{V}$`), L('La tension ne se partage pas par moitié : c’est la charge qui se conserve, sur une capacité totale de $5\\,\\mu$F.', 'The voltage is not halved: it is the charge that is conserved, over a total capacitance of $5\\,\\mu$F.', 'التوتر لا يقسم على اثنين: الشحنة هي التي تنحفظ على سعة كلية $5\\,\\mu$F.'), 'algebra'),
            no(N(R`$U=6{,}7\,\text{V}$`), L(R`$\frac{20}{3}$ suppose que toute la charge passe sur $C_2$ ; elle se partage entre $C_1$ et $C_2$.`, R`$\frac{20}{3}$ assumes all the charge moves to $C_2$; it is shared between $C_1$ and $C_2$.`, R`$\frac{20}{3}$ يفترض أن كل الشحنة تنتقل إلى $C_2$؛ لكنها تتقاسم بين $C_1$ و$C_2$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$q=C_1\times10=20\,\mu\text{C}$ se conserve ; à la fin, même tension et $C_{eq}=5\,\mu\text{F}$ : $U=\frac{20}{5}=4\,\text{V}$.`, R`$q=C_1\times10=20\,\mu\text{C}$ is conserved; at the end, same voltage and $C_{eq}=5\,\mu\text{F}$: $U=\frac{20}{5}=4\,\text{V}$.`, R`$q=C_1\times10=20\,\mu\text{C}$ تنحفظ؛ في النهاية نفس التوتر و$C_{eq}=5\,\mu\text{F}$: $U=\frac{20}{5}=4\,\text{V}$.`) },
        { id: 'r6-m2', difficulty: 3, skill: L('Montage mixte', 'A mixed circuit', 'تركيب مختلط'),
          stem: L(R`Avec des condensateurs de $10\,\mu\text{F}$ seulement, lequel de ces montages donne $15\,\mu\text{F}$ ?`, R`Using only $10\,\mu\text{F}$ capacitors, which of these circuits gives $15\,\mu\text{F}$?`, R`باستعمال مكثفات سعتها $10\,\mu\text{F}$ فقط، أي تركيب من هذه يعطي $15\,\mu\text{F}$؟`),
          options: [
            ok(L('Un condensateur en parallèle avec deux autres montés en série', 'One capacitor in parallel with two others in series', 'مكثف واحد على التوازي مع مكثفين آخرين على التوالي')),
            no(L('Trois condensateurs en parallèle', 'Three capacitors in parallel', 'ثلاثة مكثفات على التوازي'), L(R`Trois en parallèle donnent $30\,\mu\text{F}$.`, R`Three in parallel give $30\,\mu\text{F}$.`, R`ثلاثة على التوازي تعطي $30\,\mu\text{F}$.`), 'series-parallel'),
            no(L('Un condensateur en série avec deux autres montés en parallèle', 'One capacitor in series with two others in parallel', 'مكثف واحد على التوالي مع مكثفين آخرين على التوازي'), L(R`$10$ en série avec $20$ donne $\frac{10\times20}{30}\approx6{,}7\,\mu\text{F}$.`, R`$10$ in series with $20$ gives $\frac{10\times20}{30}\approx6.7\,\mu\text{F}$.`, R`$10$ على التوالي مع $20$ تعطي $\frac{10\times20}{30}\approx6{,}7\,\mu\text{F}$.`), 'series-parallel'),
            no(L('Deux condensateurs en parallèle', 'Two capacitors in parallel', 'مكثفان على التوازي'), L(R`Deux en parallèle donnent $20\,\mu\text{F}$.`, R`Two in parallel give $20\,\mu\text{F}$.`, R`مكثفان على التوازي يعطيان $20\,\mu\text{F}$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`Deux en série : $5\,\mu\text{F}$ ; en parallèle avec un troisième : $5+10=15\,\mu\text{F}$.`, R`Two in series: $5\,\mu\text{F}$; in parallel with a third: $5+10=15\,\mu\text{F}$.`, R`اثنان على التوالي: $5\,\mu\text{F}$؛ وعلى التوازي مع ثالث: $5+10=15\,\mu\text{F}$.`) }
      ]
    }
  };

  /* ───────── r7 · Dipôle RC et échelon ───────── */
  S.concepts.r7 = {
    sci: L(
R`<p><strong>Définition.</strong> Un <strong>dipôle RC</strong> est l’association en série d’un conducteur ohmique de résistance $R$ et d’un condensateur de capacité $C$.</p>
<p><strong>Échelon de tension.</strong> Un dipôle est soumis à un <strong>échelon montant</strong> si la tension à ses bornes passe instantanément de $0$ à une valeur constante $E$ (à $t=0$, on ferme l’interrupteur sur un générateur de tension continue). L’échelon <strong>descendant</strong> passe de $E$ à $0$.</p>
<p><strong>Ce qu’on observe (charge).</strong> À l’oscilloscope, $u_c(t)$ présente deux régimes :</p>
<ul><li><strong>régime transitoire</strong> : $u_c$ croît depuis $0$ ;</li><li><strong>régime permanent</strong> : $u_c$ reste pratiquement égale à $E$ ; alors $i=0$.</li></ul>
<p><strong>Outils.</strong> Loi d’additivité des tensions : $E=u_c+u_R$. Loi d’Ohm (convention récepteur) : $u_R=R\,i$. Comme $u_R$ est proportionnelle à $i$, observer $u_R$ à l’oscilloscope revient à observer le courant.</p>
<p><strong>Aux deux extrémités.</strong> À $t=0$, $u_c(0)=0$ (la tension du condensateur est continue), donc $u_R=E$ et $i(0)=\frac ER$ : le courant <em>saute</em> de $0$ à $\frac ER$. En régime permanent, $u_c=E$, $u_R=0$, $i=0$.</p>`,
R`<p><strong>Definition.</strong> An <strong>RC dipole</strong> is a resistor $R$ and a capacitor $C$ connected in series.</p>
<p><strong>Voltage step.</strong> A dipole receives a <strong>rising step</strong> when the voltage across it jumps instantly from $0$ to a constant value $E$ (at $t=0$ the switch connects a DC voltage source). A <strong>falling step</strong> goes from $E$ to $0$.</p>
<p><strong>What we see (charging).</strong> On the oscilloscope, $u_c(t)$ shows two regimes:</p>
<ul><li><strong>transient</strong>: $u_c$ rises from $0$;</li><li><strong>steady state</strong>: $u_c$ stays practically equal to $E$; then $i=0$.</li></ul>
<p><strong>Tools.</strong> Voltage addition law: $E=u_c+u_R$. Ohm’s law (receiver convention): $u_R=R\,i$. Since $u_R$ is proportional to $i$, watching $u_R$ on the oscilloscope means watching the current.</p>
<p><strong>At both ends.</strong> At $t=0$, $u_c(0)=0$ (the capacitor voltage is continuous), so $u_R=E$ and $i(0)=\frac ER$: the current <em>jumps</em> from $0$ to $\frac ER$. In steady state, $u_c=E$, $u_R=0$, $i=0$.</p>`,
R`<p><strong>تعريف.</strong> <strong>ثنائي القطب RC</strong> هو تجميع على التوالي لموصل أومي مقاومته $R$ ومكثف سعته $C$.</p>
<p><strong>رتبة التوتر.</strong> يخضع ثنائي قطب <strong>لرتبة صاعدة</strong> إذا انتقل التوتر بين مربطيه لحظيا من $0$ إلى قيمة ثابتة $E$ (عند $t=0$ نغلق قاطع التيار على مولد للتوتر المستمر). وتنتقل <strong>الرتبة النازلة</strong> من $E$ إلى $0$.</p>
<p><strong>ما نلاحظه (الشحن).</strong> على راسم التذبذب يظهر $u_c(t)$ نظامين:</p>
<ul><li><strong>النظام الانتقالي</strong>: يتزايد $u_c$ انطلاقا من $0$؛</li><li><strong>النظام الدائم</strong>: يبقى $u_c$ عمليا مساويا لـ $E$؛ وعندئذ $i=0$.</li></ul>
<p><strong>أدوات.</strong> قانون إضافية التوترات: $E=u_c+u_R$. قانون أوم (اصطلاح مستقبل): $u_R=R\,i$. وبما أن $u_R$ يتناسب مع $i$ فإن معاينة $u_R$ على راسم التذبذب تعني معاينة التيار.</p>
<p><strong>عند الطرفين.</strong> عند $t=0$ لدينا $u_c(0)=0$ (توتر المكثف متصل)، إذن $u_R=E$ و$i(0)=\frac ER$: يقفز التيار من $0$ إلى $\frac ER$. وفي النظام الدائم $u_c=E$ و$u_R=0$ و$i=0$.</p>`),
    child: L(
R`<p>On remplit maintenant le seau à travers un tuyau étroit (la résistance). Au tout début, le seau est vide : rien ne s’oppose à l’eau, le débit est maximal. Plus le niveau monte, plus il « repousse » l’eau qui arrive : le débit diminue.</p>
<p>Quand le niveau du seau atteint celui du réservoir ($u_c=E$), l’eau ne coule plus : c’est le régime permanent. Le moment où le niveau monte encore, c’est le régime transitoire. Le tuyau étroit ne change pas le niveau final, il rend seulement le remplissage plus lent.</p>`,
R`<p>Now the bucket fills through a narrow pipe (the resistor). At the very start the bucket is empty: nothing resists the water, the flow is at its maximum. As the level rises it “pushes back” on the incoming water: the flow decreases.</p>
<p>When the bucket’s level reaches the tank’s ($u_c=E$), the water stops: that is the steady state. The time while the level is still rising is the transient. The narrow pipe does not change the final level, it just makes the filling slower.</p>`,
R`<p>نملأ الآن الدلو عبر أنبوب ضيق (المقاومة). في البداية يكون الدلو فارغا: لا شيء يقاوم الماء والصبيب قصوي. وكلما ارتفع المستوى «دفع» الماء القادم: يتناقص الصبيب.</p>
<p>عندما يبلغ مستوى الدلو مستوى الخزان ($u_c=E$) يتوقف الماء: هذا هو النظام الدائم. والمدة التي يرتفع فيها المستوى هي النظام الانتقالي. الأنبوب الضيق لا يغير المستوى النهائي، بل يجعل الملء أبطأ فقط.</p>`),
    stages: {
      understand: [
        { id: 'r7-u1', difficulty: 1, skill: L('Définition du dipôle RC', 'Definition of the RC dipole', 'تعريف ثنائي القطب RC'),
          stem: L('Un dipôle RC est :', 'An RC dipole is:', 'ثنائي القطب RC هو:'),
          options: [
            ok(L(R`un conducteur ohmique $R$ et un condensateur $C$ en série`, R`a resistor $R$ and a capacitor $C$ in series`, R`موصل أومي $R$ ومكثف $C$ على التوالي`)),
            no(L(R`un conducteur ohmique $R$ et un condensateur $C$ en parallèle`, R`a resistor $R$ and a capacitor $C$ in parallel`, R`موصل أومي $R$ ومكثف $C$ على التوازي`), L('Dans le dipôle RC, le même courant traverse $R$ et $C$ : ils sont en série.', 'In the RC dipole the same current flows through $R$ and $C$: they are in series.', 'في ثنائي القطب RC يعبر نفس التيار $R$ و$C$: إنهما على التوالي.'), 'additivity'),
            no(L(R`un condensateur $C$ et un générateur de tension $E$`, R`a capacitor $C$ and a voltage source $E$`, R`مكثف $C$ ومولد للتوتر $E$`), L('Le générateur alimente le dipôle RC ; il n’en fait pas partie.', 'The generator feeds the RC dipole; it is not part of it.', 'المولد يغذي ثنائي القطب RC ولا يدخل في تكوينه.'), 'physical-meaning'),
            no(L('un condensateur dont le diélectrique est une résistance', 'a capacitor whose dielectric is a resistor', 'مكثف عازله مقاومة'), L('Le diélectrique est isolant ; la résistance est un composant à part.', 'The dielectric is an insulator; the resistor is a separate component.', 'العازل لا يوصل؛ والمقاومة مركبة مستقلة.'), 'armature-charge')
          ], answer: 0,
          explanation: L(R`Dipôle RC : conducteur ohmique $R$ et condensateur $C$ montés en série.`, R`RC dipole: a resistor $R$ and a capacitor $C$ in series.`, R`ثنائي القطب RC: موصل أومي $R$ ومكثف $C$ مركبان على التوالي.`) },
        { id: 'r7-u2', difficulty: 1, skill: L('Échelon montant', 'Rising step', 'الرتبة الصاعدة'),
          stem: L('Un dipôle est soumis à un échelon montant de tension quand la tension à ses bornes :', 'A dipole receives a rising voltage step when the voltage across it:', 'يخضع ثنائي قطب لرتبة توتر صاعدة عندما يكون التوتر بين مربطيه:'),
          options: [
            ok(L(R`passe instantanément de $0$ à une valeur constante $E$`, R`jumps instantly from $0$ to a constant value $E$`, R`ينتقل لحظيا من $0$ إلى قيمة ثابتة $E$`)),
            no(L(R`augmente linéairement de $0$ à $E$`, R`increases linearly from $0$ to $E$`, R`يتزايد خطيا من $0$ إلى $E$`), L('Un échelon est un saut instantané, pas une rampe.', 'A step is an instant jump, not a ramp.', 'الرتبة قفزة لحظية وليست تزايدا خطيا.'), 'regime'),
            no(L(R`augmente exponentiellement vers $E$`, R`rises exponentially towards $E$`, R`يتزايد أسيا نحو $E$`), L(R`C’est la <em>réponse</em> du condensateur, $u_c(t)$, qui est exponentielle ; l’excitation, elle, est un saut.`, R`It is the capacitor’s <em>response</em>, $u_c(t)$, that is exponential; the input itself is a jump.`, R`<em>استجابة</em> المكثف $u_c(t)$ هي الأسية؛ أما الإثارة فهي قفزة.`), 'regime'),
            no(L(R`alterne entre $E$ et $-E$`, R`alternates between $E$ and $-E$`, R`يتناوب بين $E$ و$-E$`), L('Une alternance de valeurs est un signal périodique (créneau), pas un échelon unique.', 'Alternating values is a periodic (square) signal, not a single step.', 'تناوب القيم إشارة دورية (مربعة) وليست رتبة واحدة.'), 'regime')
          ], answer: 0,
          explanation: L(R`Échelon montant : $u=0$ pour $t< 0$ et $u=E$ (constante) pour $t\ge0$.`, R`Rising step: $u=0$ for $t< 0$ and $u=E$ (constant) for $t\ge0$.`, R`رتبة صاعدة: $u=0$ من أجل $t< 0$ و$u=E$ (ثابتة) من أجل $t\ge0$.`) },
        { id: 'r7-u3', difficulty: 2, skill: L('Régime permanent', 'Steady state', 'النظام الدائم'),
          stem: L('À la fin de la charge (régime permanent) :', 'At the end of charging (steady state):', 'في نهاية الشحن (النظام الدائم):'),
          options: [
            ok(same(R`$u_c=E$ ; $i=0$`)),
            no(same(R`$u_c=0$ ; $i=\dfrac ER$`), L('Ce sont les valeurs du tout début ($t=0$), pas de la fin.', 'Those are the values at the very start ($t=0$), not at the end.', 'هذه قيم البداية ($t=0$) وليست قيم النهاية.'), 'regime'),
            no(same(R`$u_c=E$ ; $i=\dfrac ER$`), L(R`Si $u_c=E$, alors $u_R=E-u_c=0$, donc $i=\frac{u_R}{R}=0$.`, R`If $u_c=E$, then $u_R=E-u_c=0$, so $i=\frac{u_R}{R}=0$.`, R`إذا كان $u_c=E$ فإن $u_R=E-u_c=0$، إذن $i=\frac{u_R}{R}=0$.`), 'regime'),
            no(same(R`$u_c=\dfrac E2$ ; $i=\dfrac{E}{2R}$`), L(R`La tension ne s’arrête pas à mi-chemin : elle tend vers $E$.`, R`The voltage does not stop halfway: it tends to $E$.`, R`لا يتوقف التوتر في منتصف الطريق: إنه يؤول إلى $E$.`), 'regime')
          ], answer: 0,
          explanation: L(R`En régime permanent $u_c$ ne varie plus, donc $i=C\frac{du_c}{dt}=0$, $u_R=0$ et $u_c=E-u_R=E$.`, R`In steady state $u_c$ no longer changes, so $i=C\frac{du_c}{dt}=0$, $u_R=0$ and $u_c=E-u_R=E$.`, R`في النظام الدائم لا يتغير $u_c$، إذن $i=C\frac{du_c}{dt}=0$ و$u_R=0$ و$u_c=E-u_R=E$.`) }
      ],
      apply: [
        { id: 'r7-a1', difficulty: 2, skill: L('Courant à la fermeture', 'Current when the switch closes', 'التيار عند الغلق'),
          stem: L(R`Un condensateur déchargé est en série avec $R=1\,\text{k}\Omega$ ; à $t=0$ on applique $E=6\,\text{V}$. Que vaut $i$ juste après la fermeture ?`, R`An uncharged capacitor is in series with $R=1\,\text{k}\Omega$; at $t=0$, $E=6\,\text{V}$ is applied. What is $i$ just after the switch closes?`, R`مكثف غير مشحون مركب على التوالي مع $R=1\,\text{k}\Omega$؛ عند $t=0$ نطبق $E=6\,\text{V}$. ما قيمة $i$ مباشرة بعد الغلق؟`),
          options: [
            ok(same(R`$i=6\,\text{mA}$`)),
            no(same(R`$i=0$`), L(R`C’est $u_c$ qui est continue ($u_c(0)=0$), pas $i$ : le courant saute à $\frac ER$.`, R`It is $u_c$ that is continuous ($u_c(0)=0$), not $i$: the current jumps to $\frac ER$.`, R`$u_c$ هو المتصل ($u_c(0)=0$) وليس $i$: يقفز التيار إلى $\frac ER$.`), 'continuity'),
            no(same(R`$i=6\,\text{A}$`), L(R`$1\,\text{k}\Omega=1000\,\Omega$ : $\frac{6}{1000}=6\times10^{-3}\,\text{A}$.`, R`$1\,\text{k}\Omega=1000\,\Omega$: $\frac{6}{1000}=6\times10^{-3}\,\text{A}$.`, R`$1\,\text{k}\Omega=1000\,\Omega$: $\frac{6}{1000}=6\times10^{-3}\,\text{A}$.`), 'units'),
            no(same(R`$i=3\,\text{mA}$`), L(R`À $t=0$, toute la tension $E$ est aux bornes de $R$ (car $u_c=0$) : $i=\frac ER$, sans partage par deux.`, R`At $t=0$ the whole of $E$ is across $R$ (since $u_c=0$): $i=\frac ER$, nothing is halved.`, R`عند $t=0$ يكون كل التوتر $E$ بين مربطي $R$ (لأن $u_c=0$): $i=\frac ER$ دون قسمة على اثنين.`), 'additivity')
          ], answer: 0,
          explanation: L(R`$u_c(0)=0$, donc $u_R(0)=E$ et $i(0)=\frac ER=\frac{6}{1000}=6\times10^{-3}\,\text{A}=6\,\text{mA}$.`, R`$u_c(0)=0$, so $u_R(0)=E$ and $i(0)=\frac ER=\frac{6}{1000}=6\times10^{-3}\,\text{A}=6\,\text{mA}$.`, R`$u_c(0)=0$، إذن $u_R(0)=E$ و$i(0)=\frac ER=\frac{6}{1000}=6\times10^{-3}\,\text{A}=6\,\text{mA}$.`) },
        { id: 'r7-a2', difficulty: 2, skill: L('Additivité pendant le régime transitoire', 'Voltage addition during the transient', 'الإضافية أثناء النظام الانتقالي'),
          stem: L(R`Pendant une charge sous $E=6\,\text{V}$ avec $R=1\,\text{k}\Omega$, on mesure à un instant $u_c=2\,\text{V}$. Que vaut $i$ à cet instant ?`, R`While charging at $E=6\,\text{V}$ with $R=1\,\text{k}\Omega$, at some instant $u_c=2\,\text{V}$. What is $i$ at that instant?`, R`أثناء شحن تحت $E=6\,\text{V}$ مع $R=1\,\text{k}\Omega$ نقيس في لحظة $u_c=2\,\text{V}$. ما قيمة $i$ في هذه اللحظة؟`),
          options: [
            ok(same(R`$i=4\,\text{mA}$`)),
            no(same(R`$i=2\,\text{mA}$`), L(R`On a utilisé $u_c$ dans la loi d’Ohm ; c’est $u_R=E-u_c$ qui est aux bornes de $R$.`, R`$u_c$ was used in Ohm’s law; the voltage across $R$ is $u_R=E-u_c$.`, R`استعملنا $u_c$ في قانون أوم؛ التوتر بين مربطي $R$ هو $u_R=E-u_c$.`), 'additivity'),
            no(same(R`$i=6\,\text{mA}$`), L(R`$\frac ER$ n’est l’intensité qu’à $t=0$ ; ensuite une partie de $E$ est aux bornes du condensateur.`, R`$\frac ER$ is the current only at $t=0$; afterwards part of $E$ is across the capacitor.`, R`$\frac ER$ هي الشدة عند $t=0$ فقط؛ بعد ذلك يكون جزء من $E$ بين مربطي المكثف.`), 'additivity'),
            no(same(R`$i=8\,\text{mA}$`), L(R`Les tensions s’ajoutent pour donner $E$ : $u_R=E-u_c$, pas $E+u_c$.`, R`The voltages add up to $E$: $u_R=E-u_c$, not $E+u_c$.`, R`التوترات تتجمع لتعطي $E$: $u_R=E-u_c$ وليس $E+u_c$.`), 'additivity')
          ], answer: 0,
          explanation: L(R`$u_R=E-u_c=6-2=4\,\text{V}$, donc $i=\frac{u_R}{R}=\frac{4}{1000}=4\,\text{mA}$.`, R`$u_R=E-u_c=6-2=4\,\text{V}$, so $i=\frac{u_R}{R}=\frac{4}{1000}=4\,\text{mA}$.`, R`$u_R=E-u_c=6-2=4\,\text{V}$، إذن $i=\frac{u_R}{R}=\frac{4}{1000}=4\,\text{mA}$.`) }
      ],
      mastery: [
        { id: 'r7-m1', difficulty: 3, skill: L('Observer le courant', 'Watching the current', 'معاينة التيار'),
          stem: L(R`Pour visualiser $i(t)$ à l’oscilloscope, on observe la tension $u_R$. Pourquoi est-ce légitime ?`, R`To display $i(t)$ on the oscilloscope we look at $u_R$. Why is that legitimate?`, R`لمعاينة $i(t)$ على راسم التذبذب نعاين التوتر $u_R$. لماذا يصح ذلك؟`),
          options: [
            ok(L(R`Parce que $u_R=R\,i$ est proportionnelle à $i$`, R`Because $u_R=R\,i$ is proportional to $i$`, R`لأن $u_R=R\,i$ يتناسب مع $i$`)),
            no(L(R`Parce que $u_R=u_c$ à chaque instant`, R`Because $u_R=u_c$ at every instant`, R`لأن $u_R=u_c$ في كل لحظة`), L(R`$u_R$ et $u_c$ se complètent pour faire $E$ ; elles ne sont égales qu’à un instant particulier.`, R`$u_R$ and $u_c$ add up to $E$; they are only equal at one particular instant.`, R`$u_R$ و$u_c$ يتكاملان ليعطيا $E$؛ ولا يتساويان إلا في لحظة معينة.`), 'additivity'),
            no(L(R`Parce que $u_R$ est constante`, R`Because $u_R$ is constant`, R`لأن $u_R$ ثابت`), L(R`$u_R$ varie pendant le régime transitoire, comme $i$ : c’est justement ce qu’on veut voir.`, R`$u_R$ changes during the transient, like $i$: that is exactly what we want to see.`, R`$u_R$ يتغير أثناء النظام الانتقالي مثل $i$: هذا بالضبط ما نريد رؤيته.`), 'regime'),
            no(L('Parce que la résistance stocke la charge', 'Because the resistor stores the charge', 'لأن المقاومة تخزن الشحنة'), L('Une résistance ne stocke pas de charge : elle dissipe de l’énergie. Seul le condensateur stocke.', 'A resistor stores no charge: it dissipates energy. Only the capacitor stores.', 'المقاومة لا تخزن الشحنة بل تبدد الطاقة. وحده المكثف يخزن.'), 'physical-meaning')
          ], answer: 0,
          explanation: L(R`D’après la loi d’Ohm, $u_R=R\,i$ avec $R$ constante : la courbe de $u_R$ a la même forme que celle de $i$, à l’échelle $R$ près.`, R`By Ohm’s law, $u_R=R\,i$ with $R$ constant: the $u_R$ curve has the same shape as $i$, up to the scale factor $R$.`, R`حسب قانون أوم $u_R=R\,i$ مع $R$ ثابتة: منحنى $u_R$ له نفس شكل منحنى $i$ بمعامل $R$.`) },
        { id: 'r7-m2', difficulty: 3, skill: L('La loi vraie à tout instant', 'The law true at every instant', 'القانون الصحيح في كل لحظة'),
          stem: L('Pendant toute la charge (régimes transitoire et permanent), quelle relation est vraie à chaque instant ?', 'Throughout the charge (transient and steady state), which relation holds at every instant?', 'طوال الشحن (النظامان الانتقالي والدائم)، أي علاقة صحيحة في كل لحظة؟'),
          options: [
            ok(same(R`$E=u_c+R\,i$`)),
            no(same(R`$E=u_c$`), L(R`Ce n’est vrai qu’en régime permanent, quand $i=0$.`, R`That is only true in steady state, when $i=0$.`, R`لا يصح هذا إلا في النظام الدائم عندما $i=0$.`), 'regime'),
            no(same(R`$u_c=R\,i$`), L(R`La loi d’Ohm s’applique à la résistance, pas au condensateur : $u_R=R\,i$.`, R`Ohm’s law applies to the resistor, not to the capacitor: $u_R=R\,i$.`, R`قانون أوم يطبق على المقاومة وليس على المكثف: $u_R=R\,i$.`), 'additivity'),
            no(same(R`$E=u_c-R\,i$`), L(R`Avec $i>0$ pendant la charge, les deux tensions s’ajoutent : $E=u_c+u_R$.`, R`With $i>0$ during charging, both voltages add: $E=u_c+u_R$.`, R`مع $i>0$ أثناء الشحن يتجمع التوتران: $E=u_c+u_R$.`), 'additivity')
          ], answer: 0,
          explanation: L(R`Additivité des tensions dans la maille : $E=u_c+u_R$, et loi d’Ohm $u_R=R\,i$ : $E=u_c+R\,i$, à tout instant.`, R`Voltage addition around the loop: $E=u_c+u_R$, and Ohm’s law $u_R=R\,i$: $E=u_c+R\,i$, at every instant.`, R`إضافية التوترات في الحلقة: $E=u_c+u_R$، وقانون أوم $u_R=R\,i$: $E=u_c+R\,i$ في كل لحظة.`) }
      ]
    }
  };

  /* ───────── r8 · Équation différentielle ───────── */
  S.concepts.r8 = {
    sci: L(
R`<p><strong>Mise en équation.</strong> Pendant la charge, la loi d’additivité des tensions donne</p>
<p>$$E=u_c+u_R=u_c+R\,i=u_c+R\,\frac{dq}{dt}=u_c+RC\,\frac{du_c}{dt},$$</p>
<p>en utilisant successivement la loi d’Ohm, $i=\frac{dq}{dt}$ et $q=C\,u_c$. On obtient l’<strong>équation différentielle</strong> de la charge :</p>
<p>$$u_c+\tau\,\frac{du_c}{dt}=E\qquad\text{avec}\qquad \tau=RC .$$</p>
<p><strong>La constante de temps.</strong> $\tau=RC$ est homogène à un temps : $[R]=\text{V}\cdot\text{A}^{-1}$ et $[C]=\text{C}\cdot\text{V}^{-1}=\text{A}\cdot\text{s}\cdot\text{V}^{-1}$, donc $[RC]=\text{s}$. Exemple : $R=10\,\text{k}\Omega$, $C=1\,\mu\text{F}$ donnent $\tau=10\,\text{ms}$.</p>
<p><strong>Variantes.</strong> En multipliant par $C$, on obtient l’équation en charge : $q+\tau\frac{dq}{dt}=CE$. Pour la décharge ($E$ remplacé par $0$) : $u_c+\tau\frac{du_c}{dt}=0$.</p>`,
R`<p><strong>Setting up the equation.</strong> During charging, the voltage addition law gives</p>
<p>$$E=u_c+u_R=u_c+R\,i=u_c+R\,\frac{dq}{dt}=u_c+RC\,\frac{du_c}{dt},$$</p>
<p>using in turn Ohm’s law, $i=\frac{dq}{dt}$ and $q=C\,u_c$. This is the charging <strong>differential equation</strong>:</p>
<p>$$u_c+\tau\,\frac{du_c}{dt}=E\qquad\text{with}\qquad \tau=RC .$$</p>
<p><strong>The time constant.</strong> $\tau=RC$ has the dimension of a time: $[R]=\text{V}\cdot\text{A}^{-1}$ and $[C]=\text{C}\cdot\text{V}^{-1}=\text{A}\cdot\text{s}\cdot\text{V}^{-1}$, so $[RC]=\text{s}$. Example: $R=10\,\text{k}\Omega$, $C=1\,\mu\text{F}$ give $\tau=10\,\text{ms}$.</p>
<p><strong>Variants.</strong> Multiplying by $C$ gives the equation for the charge: $q+\tau\frac{dq}{dt}=CE$. For the discharge ($E$ replaced by $0$): $u_c+\tau\frac{du_c}{dt}=0$.</p>`,
R`<p><strong>وضع المعادلة.</strong> أثناء الشحن يعطي قانون إضافية التوترات</p>
<p>$$E=u_c+u_R=u_c+R\,i=u_c+R\,\frac{dq}{dt}=u_c+RC\,\frac{du_c}{dt},$$</p>
<p>باستعمال قانون أوم ثم $i=\frac{dq}{dt}$ ثم $q=C\,u_c$. نحصل على <strong>المعادلة التفاضلية</strong> للشحن:</p>
<p>$$u_c+\tau\,\frac{du_c}{dt}=E\qquad\text{مع}\qquad \tau=RC .$$</p>
<p><strong>ثابتة الزمن.</strong> $\tau=RC$ متجانسة مع زمن: $[R]=\text{V}\cdot\text{A}^{-1}$ و$[C]=\text{C}\cdot\text{V}^{-1}=\text{A}\cdot\text{s}\cdot\text{V}^{-1}$، إذن $[RC]=\text{s}$. مثال: $R=10\,\text{k}\Omega$ و$C=1\,\mu\text{F}$ تعطيان $\tau=10\,\text{ms}$.</p>
<p><strong>صيغ أخرى.</strong> بالضرب في $C$ نحصل على المعادلة بدلالة الشحنة: $q+\tau\frac{dq}{dt}=CE$. وبالنسبة للتفريغ (نعوض $E$ بـ $0$): $u_c+\tau\frac{du_c}{dt}=0$.</p>`),
    child: L(
R`<p>L’équation dit une chose simple : à chaque instant, la tension du générateur se partage entre le condensateur ($u_c$) et la résistance ($R\,i$). Et le courant, c’est la vitesse à laquelle le condensateur se remplit.</p>
<p>Donc plus $u_c$ est proche de $E$, moins il reste de tension pour la résistance, plus le courant est faible, plus le remplissage ralentit. Une équation qui relie une grandeur à sa propre vitesse de variation, c’est une équation différentielle.</p>
<p>$\tau=RC$ mesure la lenteur : un tuyau plus étroit (grand $R$) ou un seau plus large (grand $C$), et le remplissage prend plus de temps.</p>`,
R`<p>The equation says something simple: at every instant, the generator’s voltage is shared between the capacitor ($u_c$) and the resistor ($R\,i$). And the current is how fast the capacitor fills up.</p>
<p>So the closer $u_c$ gets to $E$, the less voltage is left for the resistor, the smaller the current, the slower the filling. An equation linking a quantity to its own rate of change is a differential equation.</p>
<p>$\tau=RC$ measures the slowness: a narrower pipe (large $R$) or a wider bucket (large $C$), and the filling takes longer.</p>`,
R`<p>المعادلة تقول شيئا بسيطا: في كل لحظة يتقاسم المكثف ($u_c$) والمقاومة ($R\,i$) توتر المولد. والتيار هو سرعة امتلاء المكثف.</p>
<p>إذن كلما اقترب $u_c$ من $E$ بقي توتر أقل للمقاومة، فيضعف التيار، ويتباطأ الملء. والمعادلة التي تربط مقدارا بسرعة تغيره هي معادلة تفاضلية.</p>
<p>$\tau=RC$ تقيس البطء: أنبوب أضيق ($R$ كبيرة) أو دلو أعرض ($C$ كبيرة)، ويستغرق الملء وقتا أطول.</p>`),
    stages: {
      understand: [
        { id: 'r8-u1', difficulty: 1, skill: L('L’équation de la charge', 'The charging equation', 'معادلة الشحن'),
          stem: L(R`Quelle est l’équation différentielle vérifiée par $u_c$ pendant la charge sous $E$ ?`, R`Which differential equation does $u_c$ satisfy while charging at $E$?`, R`ما المعادلة التفاضلية التي يحققها $u_c$ أثناء الشحن تحت $E$؟`),
          options: [
            ok(same(R`$u_c+RC\,\dfrac{du_c}{dt}=E$`)),
            no(same(R`$u_c+\dfrac RC\,\dfrac{du_c}{dt}=E$`), L(R`Le coefficient vient de $R\,i=R\,C\frac{du_c}{dt}$ : c’est le produit $RC$.`, R`The coefficient comes from $R\,i=R\,C\frac{du_c}{dt}$: it is the product $RC$.`, R`المعامل يأتي من $R\,i=R\,C\frac{du_c}{dt}$: إنه الجداء $RC$.`), 'tau-formula'),
            no(same(R`$RC\,u_c+\dfrac{du_c}{dt}=E$`), L(R`$RC$ multiplie la dérivée, pas $u_c$ : il vient de $u_R=RC\frac{du_c}{dt}$.`, R`$RC$ multiplies the derivative, not $u_c$: it comes from $u_R=RC\frac{du_c}{dt}$.`, R`$RC$ يضرب المشتقة وليس $u_c$: إنه يأتي من $u_R=RC\frac{du_c}{dt}$.`), 'diff-equation'),
            no(same(R`$u_c+RC\,\dfrac{du_c}{dt}=0$`), L(R`Le second membre nul correspond à la décharge ; pendant la charge, le générateur impose $E$.`, R`A zero right-hand side is the discharge; while charging, the generator imposes $E$.`, R`الطرف الثاني المنعدم يوافق التفريغ؛ أثناء الشحن يفرض المولد $E$.`), 'diff-equation')
          ], answer: 0,
          explanation: L(R`$E=u_c+R\,i$ et $i=C\frac{du_c}{dt}$ donnent $u_c+RC\frac{du_c}{dt}=E$.`, R`$E=u_c+R\,i$ and $i=C\frac{du_c}{dt}$ give $u_c+RC\frac{du_c}{dt}=E$.`, R`$E=u_c+R\,i$ و$i=C\frac{du_c}{dt}$ تعطيان $u_c+RC\frac{du_c}{dt}=E$.`) },
        { id: 'r8-u2', difficulty: 1, skill: L('Unité de $\\tau$', 'Unit of $\\tau$', 'وحدة $\\tau$'),
          stem: L(R`Dans le système international, en quelle unité s’exprime $\tau=RC$ ?`, R`In SI units, what is the unit of $\tau=RC$?`, R`في النظام العالمي، ما وحدة $\tau=RC$؟`),
          options: [
            ok(L('En secondes', 'In seconds', 'بالثانية')),
            no(L('En ohms', 'In ohms', 'بالأوم'), L(R`$R$ est en ohms, mais $C$ en farads ; leur produit $\Omega\cdot\text{F}$ se simplifie en secondes.`, R`$R$ is in ohms but $C$ in farads; their product $\Omega\cdot\text{F}$ simplifies to seconds.`, R`$R$ بالأوم لكن $C$ بالفاراد؛ وجداؤهما $\Omega\cdot\text{F}$ يختزل إلى الثانية.`), 'tau-formula'),
            no(L('En farads', 'In farads', 'بالفاراد'), L(R`Multiplier par $R$ change l’unité : $\Omega\cdot\text{F}=\text{s}$.`, R`Multiplying by $R$ changes the unit: $\Omega\cdot\text{F}=\text{s}$.`, R`الضرب في $R$ يغير الوحدة: $\Omega\cdot\text{F}=\text{s}$.`), 'tau-formula'),
            no(L('Sans unité', 'It has no unit', 'بدون وحدة'), L(R`C’est le rapport $\frac t\tau$ qui est sans unité ; $\tau$ elle-même est une durée.`, R`It is the ratio $\frac t\tau$ that has no unit; $\tau$ itself is a duration.`, R`النسبة $\frac t\tau$ هي التي بدون وحدة؛ أما $\tau$ فمدة زمنية.`), 'tau-formula')
          ], answer: 0,
          explanation: L(R`$[RC]=\frac{\text{V}}{\text{A}}\cdot\frac{\text{A}\cdot\text{s}}{\text{V}}=\text{s}$ : $\tau$ est une durée.`, R`$[RC]=\frac{\text{V}}{\text{A}}\cdot\frac{\text{A}\cdot\text{s}}{\text{V}}=\text{s}$: $\tau$ is a duration.`, R`$[RC]=\frac{\text{V}}{\text{A}}\cdot\frac{\text{A}\cdot\text{s}}{\text{V}}=\text{s}$: $\tau$ مدة زمنية.`) },
        { id: 'r8-u3', difficulty: 2, skill: L('Le point de départ', 'The starting point', 'نقطة الانطلاق'),
          stem: L('Pour établir l’équation différentielle de la charge, on part de :', 'To set up the charging differential equation, we start from:', 'لإثبات المعادلة التفاضلية للشحن ننطلق من:'),
          options: [
            ok(L('la loi d’additivité des tensions dans la maille', 'the voltage addition law around the loop', 'قانون إضافية التوترات في الحلقة')),
            no(L(R`la seule relation $q=C\,u_c$`, R`the relation $q=C\,u_c$ alone`, R`العلاقة $q=C\,u_c$ وحدها`), L(R`$q=Cu_c$ sert en cours de route, mais elle ne fait pas apparaître $E$ ni $R$ : il faut écrire la maille.`, R`$q=Cu_c$ is used along the way, but it brings in neither $E$ nor $R$: you must write the loop.`, R`$q=Cu_c$ تستعمل في الطريق، لكنها لا تُدخل $E$ ولا $R$: يجب كتابة الحلقة.`), 'additivity'),
            no(L('la loi des nœuds', 'the junction law', 'قانون العقد'), L('Le circuit est une seule maille sans nœud : c’est l’additivité des tensions qui s’applique.', 'The circuit is a single loop with no junction: the voltage addition law applies.', 'الدارة حلقة واحدة دون عقد: يطبق قانون إضافية التوترات.'), 'additivity'),
            no(L('la conservation de l’énergie', 'conservation of energy', 'انحفاظ الطاقة'), L('Le cours établit l’équation par les tensions ; l’énergie intervient plus tard (partie IV).', 'The course builds the equation from voltages; energy comes later (part IV).', 'يثبت الدرس المعادلة بالتوترات؛ والطاقة تأتي لاحقا (الجزء IV).'), 'diff-equation')
          ], answer: 0,
          explanation: L(R`On écrit $E=u_c+u_R$, puis on exprime $u_R$ à l’aide de $u_c$ : $u_R=Ri=RC\frac{du_c}{dt}$.`, R`Write $E=u_c+u_R$, then express $u_R$ in terms of $u_c$: $u_R=Ri=RC\frac{du_c}{dt}$.`, R`نكتب $E=u_c+u_R$ ثم نعبر عن $u_R$ بدلالة $u_c$: $u_R=Ri=RC\frac{du_c}{dt}$.`) }
      ],
      apply: [
        { id: 'r8-a1', difficulty: 2, skill: L('Calculer $\\tau$', 'Computing $\\tau$', 'حساب $\\tau$'),
          stem: L(R`$R=10\,\text{k}\Omega$ et $C=1\,\mu\text{F}$. Que vaut $\tau$ ?`, R`$R=10\,\text{k}\Omega$ and $C=1\,\mu\text{F}$. What is $\tau$?`, R`$R=10\,\text{k}\Omega$ و$C=1\,\mu\text{F}$. ما قيمة $\tau$؟`),
          options: [
            ok(same(R`$\tau=10\,\text{ms}$`)),
            no(same(R`$\tau=10\,\text{s}$`), L(R`$1\,\mu\text{F}=10^{-6}\,\text{F}$ : $10^4\times10^{-6}=10^{-2}\,\text{s}$.`, R`$1\,\mu\text{F}=10^{-6}\,\text{F}$: $10^4\times10^{-6}=10^{-2}\,\text{s}$.`, R`$1\,\mu\text{F}=10^{-6}\,\text{F}$: $10^4\times10^{-6}=10^{-2}\,\text{s}$.`), 'units'),
            no(same(R`$\tau=10^{-10}\,\text{s}$`), L(R`C’est $\frac CR$ : la constante de temps est le produit $RC$.`, R`That is $\frac CR$: the time constant is the product $RC$.`, R`هذا $\frac CR$: ثابتة الزمن هي الجداء $RC$.`), 'tau-formula'),
            no(same(R`$\tau=10\,\mu\text{s}$`), L(R`Le kilo-ohm a été oublié : $10\,\text{k}\Omega=10^4\,\Omega$.`, R`The kilo-ohm was dropped: $10\,\text{k}\Omega=10^4\,\Omega$.`, R`نسينا الكيلو أوم: $10\,\text{k}\Omega=10^4\,\Omega$.`), 'units')
          ], answer: 0,
          explanation: L(R`$\tau=RC=10^4\times10^{-6}=10^{-2}\,\text{s}=10\,\text{ms}$.`, R`$\tau=RC=10^4\times10^{-6}=10^{-2}\,\text{s}=10\,\text{ms}$.`, R`$\tau=RC=10^4\times10^{-6}=10^{-2}\,\text{s}=10\,\text{ms}$.`) },
        { id: 'r8-a2', difficulty: 2, skill: L('Équation en charge $q$', 'Equation for the charge $q$', 'المعادلة بدلالة الشحنة $q$'),
          stem: L(R`Quelle équation différentielle vérifie la charge $q(t)$ pendant la charge sous $E$ ?`, R`Which differential equation does the charge $q(t)$ satisfy while charging at $E$?`, R`ما المعادلة التفاضلية التي تحققها الشحنة $q(t)$ أثناء الشحن تحت $E$؟`),
          options: [
            ok(same(R`$q+RC\,\dfrac{dq}{dt}=CE$`)),
            no(same(R`$q+RC\,\dfrac{dq}{dt}=E$`), L(R`En remplaçant $u_c$ par $\frac qC$ puis en multipliant par $C$, le second membre devient $CE$.`, R`Replacing $u_c$ with $\frac qC$ and multiplying by $C$ turns the right-hand side into $CE$.`, R`بتعويض $u_c$ بـ $\frac qC$ ثم الضرب في $C$ يصبح الطرف الثاني $CE$.`), 'diff-equation'),
            no(same(R`$q+RC\,\dfrac{dq}{dt}=\dfrac EC$`), L(R`Il faut multiplier par $C$, pas diviser : $\frac qC+R\frac{dq}{dt}=E$ devient $q+RC\frac{dq}{dt}=CE$.`, R`You multiply by $C$, not divide: $\frac qC+R\frac{dq}{dt}=E$ becomes $q+RC\frac{dq}{dt}=CE$.`, R`يجب الضرب في $C$ وليس القسمة: $\frac qC+R\frac{dq}{dt}=E$ تصبح $q+RC\frac{dq}{dt}=CE$.`), 'diff-equation'),
            no(same(R`$q+\dfrac RC\,\dfrac{dq}{dt}=CE$`), L(R`Le coefficient de la dérivée reste $\tau=RC$, quelle que soit la grandeur étudiée.`, R`The coefficient of the derivative stays $\tau=RC$, whatever quantity is studied.`, R`معامل المشتقة يبقى $\tau=RC$ كيفما كان المقدار المدروس.`), 'tau-formula')
          ], answer: 0,
          explanation: L(R`$E=\frac qC+R\frac{dq}{dt}$ ; en multipliant par $C$ : $q+RC\frac{dq}{dt}=CE$.`, R`$E=\frac qC+R\frac{dq}{dt}$; multiplying by $C$: $q+RC\frac{dq}{dt}=CE$.`, R`$E=\frac qC+R\frac{dq}{dt}$؛ وبالضرب في $C$: $q+RC\frac{dq}{dt}=CE$.`) }
      ],
      mastery: [
        { id: 'r8-m1', difficulty: 3, skill: L('Équation en $u_R$', 'Equation for $u_R$', 'المعادلة بدلالة $u_R$'),
          stem: L(R`Pendant la charge sous $E$ constante, quelle équation différentielle vérifie $u_R$ ?`, R`While charging at constant $E$, which differential equation does $u_R$ satisfy?`, R`أثناء الشحن تحت $E$ ثابت، ما المعادلة التفاضلية التي يحققها $u_R$؟`),
          options: [
            ok(same(R`$u_R+RC\,\dfrac{du_R}{dt}=0$`)),
            no(same(R`$u_R+RC\,\dfrac{du_R}{dt}=E$`), L(R`En dérivant $E=u_c+u_R$, la constante $E$ disparaît : $\frac{du_c}{dt}=-\frac{du_R}{dt}$.`, R`Differentiating $E=u_c+u_R$ makes the constant $E$ vanish: $\frac{du_c}{dt}=-\frac{du_R}{dt}$.`, R`باشتقاق $E=u_c+u_R$ تختفي الثابتة $E$: $\frac{du_c}{dt}=-\frac{du_R}{dt}$.`), 'diff-equation'),
            no(same(R`$u_R-RC\,\dfrac{du_R}{dt}=0$`), L(R`$i=\frac{u_R}{R}=C\frac{du_c}{dt}=-C\frac{du_R}{dt}$ : le signe donne $u_R+RC\frac{du_R}{dt}=0$.`, R`$i=\frac{u_R}{R}=C\frac{du_c}{dt}=-C\frac{du_R}{dt}$: the sign gives $u_R+RC\frac{du_R}{dt}=0$.`, R`$i=\frac{u_R}{R}=C\frac{du_c}{dt}=-C\frac{du_R}{dt}$: الإشارة تعطي $u_R+RC\frac{du_R}{dt}=0$.`), 'diff-equation'),
            no(same(R`$u_R+\dfrac RC\,\dfrac{du_R}{dt}=0$`), L(R`Le coefficient est toujours la constante de temps $\tau=RC$.`, R`The coefficient is always the time constant $\tau=RC$.`, R`المعامل دائما هو ثابتة الزمن $\tau=RC$.`), 'tau-formula')
          ], answer: 0,
          explanation: L(R`$u_c=E-u_R$ donne $\frac{du_c}{dt}=-\frac{du_R}{dt}$ ; or $\frac{u_R}{R}=i=C\frac{du_c}{dt}=-C\frac{du_R}{dt}$, d’où $u_R+RC\frac{du_R}{dt}=0$.`, R`$u_c=E-u_R$ gives $\frac{du_c}{dt}=-\frac{du_R}{dt}$; and $\frac{u_R}{R}=i=C\frac{du_c}{dt}=-C\frac{du_R}{dt}$, hence $u_R+RC\frac{du_R}{dt}=0$.`, R`$u_c=E-u_R$ تعطي $\frac{du_c}{dt}=-\frac{du_R}{dt}$؛ و$\frac{u_R}{R}=i=C\frac{du_c}{dt}=-C\frac{du_R}{dt}$، ومنه $u_R+RC\frac{du_R}{dt}=0$.`) },
        { id: 'r8-m2', difficulty: 3, skill: L('Analyse dimensionnelle', 'Dimensional analysis', 'التحليل البعدي'),
          stem: L(R`Quelle décomposition d’unités montre que $RC$ est une durée ?`, R`Which breakdown of units shows that $RC$ is a duration?`, R`أي تفكيك للوحدات يبين أن $RC$ مدة زمنية؟`),
          options: [
            ok(same(R`$\Omega\cdot\text{F}=\dfrac{\text{V}}{\text{A}}\cdot\dfrac{\text{C}}{\text{V}}=\dfrac{\text{C}}{\text{A}}=\text{s}$`)),
            no(same(R`$\Omega\cdot\text{F}=\text{V}\cdot\text{A}\cdot\dfrac{\text{C}}{\text{V}}=\text{C}\cdot\text{A}$`), L(R`Un ohm est un volt <em>par</em> ampère ($R=\frac uI$), pas un volt fois un ampère.`, R`An ohm is a volt <em>per</em> ampere ($R=\frac uI$), not a volt times an ampere.`, R`الأوم فولط <em>لكل</em> أمبير ($R=\frac uI$) وليس فولطا مضروبا في أمبير.`), 'tau-formula'),
            no(same(R`$\Omega\cdot\text{F}=\dfrac{\text{V}}{\text{A}}\cdot\dfrac{\text{V}}{\text{C}}=\dfrac{\text{V}^2}{\text{A}\cdot\text{C}}$`), L(R`Un farad est un coulomb <em>par</em> volt ($C=\frac qu$) : le quotient est inversé.`, R`A farad is a coulomb <em>per</em> volt ($C=\frac qu$): the ratio is upside down.`, R`الفاراد كولوم <em>لكل</em> فولط ($C=\frac qu$): الخارج مقلوب.`), 'units'),
            no(same(R`$\Omega\cdot\text{F}=\dfrac{\text{A}}{\text{V}}\cdot\dfrac{\text{C}}{\text{V}}=\dfrac{\text{C}\cdot\text{A}}{\text{V}^2}$`), L(R`L’ohm est $\frac{\text{V}}{\text{A}}$, pas $\frac{\text{A}}{\text{V}}$.`, R`The ohm is $\frac{\text{V}}{\text{A}}$, not $\frac{\text{A}}{\text{V}}$.`, R`الأوم هو $\frac{\text{V}}{\text{A}}$ وليس $\frac{\text{A}}{\text{V}}$.`), 'units')
          ], answer: 0,
          explanation: L(R`$R=\frac uI$ s’exprime en $\frac{\text{V}}{\text{A}}$, $C=\frac qu$ en $\frac{\text{C}}{\text{V}}$ ; le produit vaut $\frac{\text{C}}{\text{A}}$, et $1\,\text{C}=1\,\text{A}\cdot\text{s}$ : $RC$ est en secondes.`, R`$R=\frac uI$ is in $\frac{\text{V}}{\text{A}}$, $C=\frac qu$ in $\frac{\text{C}}{\text{V}}$; the product is $\frac{\text{C}}{\text{A}}$, and $1\,\text{C}=1\,\text{A}\cdot\text{s}$: $RC$ is in seconds.`, R`$R=\frac uI$ بـ $\frac{\text{V}}{\text{A}}$ و$C=\frac qu$ بـ $\frac{\text{C}}{\text{V}}$؛ الجداء يساوي $\frac{\text{C}}{\text{A}}$ و$1\,\text{C}=1\,\text{A}\cdot\text{s}$: $RC$ بالثانية.`) }
      ]
    }
  };
})(window.SUITES);
