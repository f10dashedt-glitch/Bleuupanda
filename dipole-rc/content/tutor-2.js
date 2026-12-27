/* Le dipôle RC · "Je ne comprends pas" tutor help, part 2: r5–r8 (combinations, RC dipole, differential equation).
   Uses S.tutorAdd and S.tutorM from tutor-1.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const add = S.tutorAdd;
  const M = {
    series: L(R`Méthode (série) : repérer la grandeur commune, la charge $q$ (même courant, même durée) ; écrire que les tensions s’ajoutent ; diviser par $q$. On obtient $\frac1{C_{eq}}=\sum\frac1{C_k}$.`, R`Method (series): spot the shared quantity, the charge $q$ (same current, same time); write that the voltages add up; divide by $q$. This gives $\frac1{C_{eq}}=\sum\frac1{C_k}$.`, R`طريقة (التوالي): نحدد المقدار المشترك، الشحنة $q$ (نفس التيار ونفس المدة)؛ نكتب أن التوترات تتجمع؛ ثم نقسم على $q$. نحصل على $\frac1{C_{eq}}=\sum\frac1{C_k}$.`),
    par: L(R`Méthode (parallèle) : la grandeur commune est la tension $U$ (mêmes deux bornes) ; les charges s’ajoutent ; diviser par $U$. On obtient $C_{eq}=\sum C_k$.`, R`Method (parallel): the shared quantity is the voltage $U$ (same two terminals); the charges add up; divide by $U$. This gives $C_{eq}=\sum C_k$.`, R`طريقة (التوازي): المقدار المشترك هو التوتر $U$ (نفس المربطين)؛ الشحنات تتجمع؛ ثم نقسم على $U$. نحصل على $C_{eq}=\sum C_k$.`),
    loop: L(R`Lois utilisées : additivité des tensions dans la maille ($E=u_c+u_R$) et loi d’Ohm en convention récepteur ($u_R=Ri$). Hypothèses : générateur idéal (tension $E$ constante), conducteur ohmique, condensateur idéal.`, R`Laws used: voltage addition around the loop ($E=u_c+u_R$) and Ohm’s law in receiver convention ($u_R=Ri$). Assumptions: ideal generator (constant $E$), ohmic resistor, ideal capacitor.`, R`القوانين المستعملة: إضافية التوترات في الحلقة ($E=u_c+u_R$) وقانون أوم باصطلاح مستقبل ($u_R=Ri$). الفرضيات: مولد مثالي ($E$ ثابت)، موصل أومي، مكثف مثالي.`),
    eq: L(R`Méthode : écrire la maille, remplacer $u_R$ par $Ri$, puis $i$ par $C\frac{du_c}{dt}$ (ou $\frac{dq}{dt}$) pour n’avoir plus qu’une seule inconnue et sa dérivée. Le coefficient de la dérivée est toujours $\tau=RC$, une durée.`, R`Method: write the loop, replace $u_R$ by $Ri$, then $i$ by $C\frac{du_c}{dt}$ (or $\frac{dq}{dt}$) so only one unknown and its derivative remain. The derivative’s coefficient is always $\tau=RC$, a duration.`, R`طريقة: نكتب الحلقة، ونعوض $u_R$ بـ $Ri$، ثم $i$ بـ $C\frac{du_c}{dt}$ (أو $\frac{dq}{dt}$) حتى لا يبقى إلا مجهول واحد ومشتقته. معامل المشتقة دائما $\tau=RC$، وهو مدة زمنية.`)
  };

  /* ───── r5 ───── */
  add('r5-u2',
    [L(R`En série, le courant n’a qu’un seul chemin.`, R`In series, the current has only one path.`, R`على التوالي، للتيار مسار واحد فقط.`),
     L(R`Si le même courant circule pendant la même durée, que reçoit chaque condensateur ?`, R`If the same current flows for the same time, what does each capacitor receive?`, R`إذا مر نفس التيار خلال نفس المدة، فماذا يتلقى كل مكثف؟`)],
    [[L('le courant commun', 'the shared current', 'التيار المشترك'), L(R`$i_1=i_2=\dots=i$ : avec $i=\frac{dq}{dt}$ et des condensateurs partis déchargés, les $q_k$ évoluent identiquement.`, R`$i_1=i_2=\dots=i$: with $i=\frac{dq}{dt}$ and capacitors starting uncharged, all the $q_k$ evolve identically.`, R`$i_1=i_2=\dots=i$: مع $i=\frac{dq}{dt}$ ومكثفات انطلقت غير مشحونة، تتطور كل الشحنات $q_k$ بشكل متطابق.`),
      L(R`Les tensions sont-elles égales pour autant ?`, R`Are the voltages equal as a result?`, R`هل التوترات متساوية إذن؟`), L(R`Non : $U_k=\frac q{C_k}$ dépend de $C_k$.`, R`No: $U_k=\frac q{C_k}$ depends on $C_k$.`, R`لا: $U_k=\frac q{C_k}$ يتعلق بـ $C_k$.`)],
     [L('vu de l’intérieur', 'seen from inside', 'من الداخل'), L(R`Entre deux condensateurs, le fil relie une armature $-q$ à une armature $+q$ : ce tronçon isolé reste neutre.`, R`Between two capacitors, the wire joins a $-q$ plate to a $+q$ plate: this isolated section stays neutral.`, R`بين مكثفين يربط السلك لبوسا $-q$ بلبوس $+q$: هذا الجزء المعزول يبقى متعادلا.`)]],
    M.series);
  add('r5-u3',
    [L(R`Écris $\frac1{C_{eq}}=\frac1{C_1}+\frac1{C_2}+\dots$ : comment compare-t-on $\frac1{C_{eq}}$ à chaque $\frac1{C_k}$ ?`, R`Write $\frac1{C_{eq}}=\frac1{C_1}+\frac1{C_2}+\dots$: how does $\frac1{C_{eq}}$ compare with each $\frac1{C_k}$?`, R`اكتب $\frac1{C_{eq}}=\frac1{C_1}+\frac1{C_2}+\dots$: كيف نقارن $\frac1{C_{eq}}$ بكل $\frac1{C_k}$؟`),
     L(R`Teste avec un exemple : $3\,\mu\text{F}$ et $6\,\mu\text{F}$.`, R`Test with an example: $3\,\mu\text{F}$ and $6\,\mu\text{F}$.`, R`جرب بمثال: $3\,\mu\text{F}$ و$6\,\mu\text{F}$.`)],
    [[L('comparer les inverses', 'compare the reciprocals', 'مقارنة المقلوبات'), L(R`Une somme de termes positifs est plus grande que chacun d’eux : $\frac1{C_{eq}}>\frac1{C_k}$.`, R`A sum of positive terms is larger than each of them: $\frac1{C_{eq}}>\frac1{C_k}$.`, R`مجموع حدود موجبة أكبر من كل واحد منها: $\frac1{C_{eq}}>\frac1{C_k}$.`),
      L(R`Que devient l’inégalité quand on passe aux inverses ?`, R`What happens to the inequality when taking reciprocals?`, R`ماذا يحدث للمتفاوتة عند أخذ المقلوبات؟`), L(R`Elle change de sens.`, R`It reverses.`, R`يتغير منحاها.`)],
     [L('vérifier sur l’exemple', 'check on the example', 'التحقق بالمثال'), L(R`$\frac13+\frac16=\frac12$ : $C_{eq}$ est inférieure à $3\,\mu\text{F}$. Sens physique : la série « épaissit » l’isolant.`, R`$\frac13+\frac16=\frac12$: $C_{eq}$ is below $3\,\mu\text{F}$. Physical meaning: series “thickens” the insulator.`, R`$\frac13+\frac16=\frac12$: $C_{eq}$ أصغر من $3\,\mu\text{F}$. المعنى الفيزيائي: التوالي «يزيد سمك» العازل.`)]],
    M.series);
  add('r5-a1',
    [L(R`En série, on additionne les inverses des capacités.`, R`In series, add the reciprocals of the capacitances.`, R`على التوالي نجمع مقلوبات السعات.`),
     L(R`N’oublie pas de reprendre l’inverse à la fin.`, R`Remember to take the reciprocal again at the end.`, R`لا تنس أخذ المقلوب في النهاية.`)],
    [[L('somme des inverses', 'sum of reciprocals', 'مجموع المقلوبات'), L(R`Travaille en $\mu\text{F}^{-1}$ : $\frac16+\frac13$.`, R`Work in $\mu\text{F}^{-1}$: $\frac16+\frac13$.`, R`اشتغل بـ $\mu\text{F}^{-1}$: $\frac16+\frac13$.`),
      L(R`Que vaut cette somme ?`, R`What is this sum?`, R`ما قيمة هذا المجموع؟`), L(R`$\frac12\,\mu\text{F}^{-1}$.`, R`$\frac12\,\mu\text{F}^{-1}$.`, R`$\frac12\,\mu\text{F}^{-1}$.`)],
     [L('inverser et contrôler', 'invert and check', 'القلب والتحقق'), L(R`L’inverse donne $C_{eq}$ ; contrôle : il doit être plus petit que $3\,\mu\text{F}$. Formule directe : $\frac{C_1C_2}{C_1+C_2}$.`, R`The reciprocal gives $C_{eq}$; check: it must be below $3\,\mu\text{F}$. Direct formula: $\frac{C_1C_2}{C_1+C_2}$.`, R`المقلوب يعطي $C_{eq}$؛ تحقق: يجب أن يكون أصغر من $3\,\mu\text{F}$. العلاقة المباشرة: $\frac{C_1C_2}{C_1+C_2}$.`)]],
    M.series);
  add('r5-a2',
    [L(R`$n$ condensateurs identiques en série : $\frac1{C_{eq}}=\frac nC$.`, R`$n$ identical capacitors in series: $\frac1{C_{eq}}=\frac nC$.`, R`$n$ مكثفات متماثلة على التوالي: $\frac1{C_{eq}}=\frac nC$.`),
     L(R`Ici $n=3$ et $C=12\,\mu\text{F}$.`, R`Here $n=3$ and $C=12\,\mu\text{F}$.`, R`هنا $n=3$ و$C=12\,\mu\text{F}$.`)],
    [[L('somme des inverses', 'sum of reciprocals', 'مجموع المقلوبات'), L(R`$\frac1{12}+\frac1{12}+\frac1{12}=\frac3{12}$.`, R`$\frac1{12}+\frac1{12}+\frac1{12}=\frac3{12}$.`, R`$\frac1{12}+\frac1{12}+\frac1{12}=\frac3{12}$.`),
      L(R`Ce résultat est-il $C_{eq}$ ou son inverse ?`, R`Is this result $C_{eq}$ or its reciprocal?`, R`هل هذه النتيجة $C_{eq}$ أم مقلوبها؟`), L(R`Son inverse.`, R`Its reciprocal.`, R`مقلوبها.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`$C_{eq}=\frac Cn$ : la capacité est divisée par le nombre de condensateurs.`, R`$C_{eq}=\frac Cn$: the capacitance is divided by the number of capacitors.`, R`$C_{eq}=\frac Cn$: تقسم السعة على عدد المكثفات.`)]],
    M.series);
  add('r5-m1',
    [L(R`Commence par la grandeur commune en série : la charge.`, R`Start with the quantity shared in series: the charge.`, R`ابدأ بالمقدار المشترك على التوالي: الشحنة.`),
     L(R`Pour la trouver, utilise le condensateur équivalent sous la tension totale.`, R`To find it, use the equivalent capacitor at the total voltage.`, R`لإيجادها استعمل المكثف المكافئ تحت التوتر الكلي.`)],
    [[L('charge commune', 'shared charge', 'الشحنة المشتركة'), L(R`$C_{eq}=\frac{6\times3}{9}$, puis $q=C_{eq}\,U$.`, R`$C_{eq}=\frac{6\times3}{9}$, then $q=C_{eq}\,U$.`, R`$C_{eq}=\frac{6\times3}{9}$ ثم $q=C_{eq}\,U$.`),
      L(R`Que vaut $q$ ?`, R`What is $q$?`, R`ما قيمة $q$؟`), L(R`$24\,\mu\text{C}$.`, R`$24\,\mu\text{C}$.`, R`$24\,\mu\text{C}$.`)],
     [L('tension de $C_1$', 'voltage of $C_1$', 'توتر $C_1$'), L(R`Applique $U_1=\frac q{C_1}$, puis vérifie que $U_1+U_2=12\,\text{V}$. Le plus grand condensateur doit recevoir la plus <em>petite</em> part.`, R`Apply $U_1=\frac q{C_1}$, then check that $U_1+U_2=12\,\text{V}$. The larger capacitor must get the <em>smaller</em> share.`, R`طبق $U_1=\frac q{C_1}$ ثم تحقق من أن $U_1+U_2=12\,\text{V}$. يجب أن يأخذ المكثف الأكبر النصيب <em>الأصغر</em>.`)]],
    M.series);
  add('r5-m2',
    [L(R`Pour <em>diminuer</em> une capacité, quel montage faut-il ?`, R`To <em>lower</em> a capacitance, which connection do you need?`, R`<em>لتخفيض</em> سعة، أي تركيب يلزم؟`),
     L(R`$n$ condensateurs identiques en série donnent $\frac Cn$. Quel $n$ donne $1\,\mu\text{F}$ ?`, R`$n$ identical capacitors in series give $\frac Cn$. Which $n$ gives $1\,\mu\text{F}$?`, R`$n$ مكثفات متماثلة على التوالي تعطي $\frac Cn$. أي $n$ يعطي $1\,\mu\text{F}$؟`)],
    [[L('choisir le montage', 'choose the connection', 'اختيار التركيب'), L(R`Le parallèle additionne (augmente) ; la série réduit sous la plus petite valeur.`, R`Parallel adds up (increases); series reduces below the smallest value.`, R`التوازي يجمع (يزيد)؛ والتوالي ينقص إلى ما دون أصغر قيمة.`)],
     [L('trouver $n$', 'find $n$', 'إيجاد $n$'), L(R`Résous $\frac2n=1$.`, R`Solve $\frac2n=1$.`, R`حل $\frac2n=1$.`),
      L(R`Que vaut $n$ ?`, R`What is $n$?`, R`ما قيمة $n$؟`), L(R`$2$.`, R`$2$.`, R`$2$.`)]],
    M.series);

  /* ───── r6 ───── */
  add('r6-u2',
    [L(R`En parallèle, tous les condensateurs sont branchés entre les deux mêmes points.`, R`In parallel, all capacitors are connected between the same two points.`, R`على التوازي، كل المكثفات مركبة بين نفس النقطتين.`),
     L(R`La tension entre deux points dépend-elle du chemin suivi ?`, R`Does the voltage between two points depend on the path taken?`, R`هل يتعلق التوتر بين نقطتين بالمسار المتبع؟`)],
    [[L('les mêmes bornes', 'the same terminals', 'نفس المربطين'), L(R`$U_{AB}$ est unique : chaque branche entre $A$ et $B$ a cette même tension.`, R`$U_{AB}$ is unique: each branch between $A$ and $B$ has that same voltage.`, R`$U_{AB}$ وحيد: لكل فرع بين $A$ و$B$ نفس هذا التوتر.`),
      L(R`Alors les charges sont-elles égales ?`, R`Are the charges equal then?`, R`هل الشحنات متساوية إذن؟`), L(R`Seulement si les capacités le sont : $q_k=C_kU$.`, R`Only if the capacitances are: $q_k=C_kU$.`, R`فقط إذا تساوت السعات: $q_k=C_kU$.`)],
     [L('les courants', 'the currents', 'التيارات'), L(R`Le courant total se partage entre les branches (loi des nœuds) : les courants s’ajoutent.`, R`The total current splits between the branches (junction law): the currents add up.`, R`يتوزع التيار الكلي على الفروع (قانون العقد): التيارات تتجمع.`)]],
    M.par);
  add('r6-u3',
    [L(R`Pour un condensateur plan, $C=\varepsilon\frac Se$.`, R`For a parallel-plate capacitor, $C=\varepsilon\frac Se$.`, R`بالنسبة لمكثف مستو $C=\varepsilon\frac Se$.`),
     L(R`Les armatures reliées entre elles forment-elles une seule armature plus grande ou plus épaisse ?`, R`Do the plates joined together form one larger plate or a thicker one?`, R`هل تكون اللبوسات المرتبطة فيما بينها لبوسا واحدا أكبر أم أسمك؟`)],
    [[L('modèle géométrique', 'geometric model', 'نموذج هندسي'), L(R`Côte à côte, sous la même tension, les armatures « $+$ » se comportent comme une seule plaque d’aire totale $S_1+S_2$.`, R`Side by side, at the same voltage, the “$+$” plates behave like one plate of total area $S_1+S_2$.`, R`جنبا إلى جنب وتحت نفس التوتر، تتصرف اللبوسات «$+$» كلوح واحد مساحته الكلية $S_1+S_2$.`),
      L(R`$S$ est-elle au numérateur ou au dénominateur ?`, R`Is $S$ in the numerator or the denominator?`, R`هل $S$ في البسط أم في المقام؟`), L(R`Au numérateur.`, R`In the numerator.`, R`في البسط.`)],
     [L('écarter les fausses pistes', 'rule out false leads', 'استبعاد المسارات الخاطئة'), L(R`L’épaisseur ne change pas, et $C$ ne dépend jamais de la tension.`, R`The thickness does not change, and $C$ never depends on the voltage.`, R`السمك لا يتغير، و$C$ لا تتعلق أبدا بالتوتر.`)]],
    M.par);
  add('r6-a1',
    [L(R`En parallèle, on additionne les capacités… dans la même unité.`, R`In parallel, add the capacitances… in the same unit.`, R`على التوازي نجمع السعات… بنفس الوحدة.`),
     L(R`$1\,\text{nF}=10^{-3}\,\mu\text{F}$.`, R`$1\,\text{nF}=10^{-3}\,\mu\text{F}$.`, R`$1\,\text{nF}=10^{-3}\,\mu\text{F}$.`)],
    [[L('convertir', 'convert', 'التحويل'), L(R`Exprime $100\,\text{nF}$ en microfarads.`, R`Express $100\,\text{nF}$ in microfarads.`, R`عبر عن $100\,\text{nF}$ بالميكروفاراد.`),
      L(R`Combien cela fait-il ?`, R`How much is that?`, R`كم يساوي ذلك؟`), N2(R`$0{,}1\,\mu\text{F}$.`)],
     [L('additionner', 'add', 'الجمع'), L(R`Ajoute les trois valeurs ; le résultat doit dépasser la plus grande, $4{,}7\,\mu\text{F}$.`, R`Add the three values; the result must exceed the largest, $4.7\,\mu\text{F}$.`, R`اجمع القيم الثلاث؛ يجب أن تتجاوز النتيجة أكبرها $4{,}7\,\mu\text{F}$.`)]],
    M.par);
  add('r6-a2',
    [L(R`Calcule d’abord $C_{eq}$, puis $Q=C_{eq}\,U$.`, R`First compute $C_{eq}$, then $Q=C_{eq}\,U$.`, R`احسب أولا $C_{eq}$ ثم $Q=C_{eq}\,U$.`),
     L(R`Tu peux aussi ajouter $q_1=C_1U$ et $q_2=C_2U$ : même résultat.`, R`You can also add $q_1=C_1U$ and $q_2=C_2U$: same result.`, R`يمكنك أيضا جمع $q_1=C_1U$ و$q_2=C_2U$: نفس النتيجة.`)],
    [[L('capacité équivalente', 'equivalent capacitance', 'السعة المكافئة'), L(R`En parallèle, $C_{eq}=C_1+C_2$.`, R`In parallel, $C_{eq}=C_1+C_2$.`, R`على التوازي $C_{eq}=C_1+C_2$.`),
      L(R`Que vaut $C_{eq}$ ?`, R`What is $C_{eq}$?`, R`ما قيمة $C_{eq}$؟`), L(R`$50\,\mu\text{F}$.`, R`$50\,\mu\text{F}$.`, R`$50\,\mu\text{F}$.`)],
     [L('charge totale', 'total charge', 'الشحنة الكلية'), L(R`Multiplie par $6\,\text{V}$ et garde les microcoulombs.`, R`Multiply by $6\,\text{V}$ and keep microcoulombs.`, R`اضرب في $6\,\text{V}$ واحتفظ بالميكروكولوم.`)]],
    M.par);
  add('r6-m1',
    [L(R`Quelle grandeur se conserve quand on relie les deux condensateurs ?`, R`Which quantity is conserved when the two capacitors are connected?`, R`أي مقدار ينحفظ عند ربط المكثفين؟`),
     L(R`À la fin, les deux condensateurs sont en parallèle : ils ont la même tension.`, R`At the end the two capacitors are in parallel: they share the same voltage.`, R`في النهاية يكون المكثفان على التوازي: لهما نفس التوتر.`)],
    [[L('charge initiale', 'initial charge', 'الشحنة البدئية'), L(R`Seul $C_1$ est chargé au départ : $q=C_1\times10$.`, R`Only $C_1$ is charged at first: $q=C_1\times10$.`, R`$C_1$ وحده مشحون في البداية: $q=C_1\times10$.`),
      L(R`Que vaut cette charge ?`, R`What is this charge?`, R`ما قيمة هذه الشحنة؟`), L(R`$20\,\mu\text{C}$.`, R`$20\,\mu\text{C}$.`, R`$20\,\mu\text{C}$.`)],
     [L('état final', 'final state', 'الحالة النهائية'), L(R`Cette charge se répartit sur $C_1+C_2$ sous une tension commune : divise $q$ par la capacité totale. La tension baisse : une partie de l’énergie a été dissipée dans les fils.`, R`This charge spreads over $C_1+C_2$ at a common voltage: divide $q$ by the total capacitance. The voltage drops: some energy has been dissipated in the wires.`, R`تتوزع هذه الشحنة على $C_1+C_2$ تحت توتر مشترك: اقسم $q$ على السعة الكلية. ينخفض التوتر: لقد تبدد جزء من الطاقة في الأسلاك.`)]],
    L(R`Principe : sans générateur, aucune charge n’est créée ; la charge totale des armatures reliées entre elles se conserve.`, R`Principle: with no generator, no charge is created; the total charge on the connected plates is conserved.`, R`مبدأ: دون مولد لا تخلق أي شحنة؛ والشحنة الكلية للبوسات المرتبطة فيما بينها تنحفظ.`));
  add('r6-m2',
    [L(R`Calcule chaque montage proposé : série → somme des inverses, parallèle → somme.`, R`Work out each proposed circuit: series → sum of reciprocals, parallel → sum.`, R`احسب كل تركيب مقترح: التوالي ← مجموع المقلوبات، التوازي ← المجموع.`),
     L(R`$15$ est entre $10$ et $20$ : il faut ajouter à $10\,\mu\text{F}$ une capacité plus petite que $10\,\mu\text{F}$.`, R`$15$ lies between $10$ and $20$: you must add to $10\,\mu\text{F}$ a capacitance smaller than $10\,\mu\text{F}$.`, R`$15$ محصور بين $10$ و$20$: يجب أن نضيف إلى $10\,\mu\text{F}$ سعة أصغر من $10\,\mu\text{F}$.`)],
    [[L('fabriquer $5\\,\\mu$F', 'make $5\\,\\mu$F', 'صنع $5\\,\\mu$F'), L(R`Avec deux condensateurs identiques, quel montage donne la moitié de $10\,\mu\text{F}$ ?`, R`With two identical capacitors, which connection gives half of $10\,\mu\text{F}$?`, R`بمكثفين متماثلين، أي تركيب يعطي نصف $10\,\mu\text{F}$؟`),
      L(R`Réponse ?`, R`Answer?`, R`الجواب؟`), L(R`Le montage en série.`, R`The series connection.`, R`التركيب على التوالي.`)],
     [L('compléter', 'complete', 'الإتمام'), L(R`Ajoute $10\,\mu\text{F}$ à ce bloc de la manière qui <em>additionne</em> les capacités.`, R`Add $10\,\mu\text{F}$ to this block in the way that <em>adds</em> capacitances.`, R`أضف $10\,\mu\text{F}$ إلى هذه المجموعة بالطريقة التي <em>تجمع</em> السعات.`)]],
    L(R`Méthode pour un montage mixte : réduire d’abord chaque bloc simple (série ou parallèle), puis combiner les blocs.`, R`Method for a mixed circuit: first reduce each simple block (series or parallel), then combine the blocks.`, R`طريقة التركيب المختلط: نختزل أولا كل مجموعة بسيطة (توال أو تواز) ثم نجمع المجموعات.`));

  /* ───── r7 ───── */
  add('r7-u3',
    [L(R`En régime permanent, $u_c$ ne varie plus. Que vaut alors $i=C\frac{du_c}{dt}$ ?`, R`In steady state $u_c$ no longer changes. What is $i=C\frac{du_c}{dt}$ then?`, R`في النظام الدائم لا يتغير $u_c$. ما قيمة $i=C\frac{du_c}{dt}$ آنذاك؟`),
     L(R`Utilise ensuite la maille $E=u_c+u_R$.`, R`Then use the loop $E=u_c+u_R$.`, R`ثم استعمل الحلقة $E=u_c+u_R$.`)],
    [[L('le courant', 'the current', 'التيار'), L(R`Tension constante $\Rightarrow$ dérivée nulle $\Rightarrow$ courant nul.`, R`Constant voltage $\Rightarrow$ zero derivative $\Rightarrow$ zero current.`, R`توتر ثابت $\Leftarrow$ مشتقة منعدمة $\Leftarrow$ تيار منعدم.`),
      L(R`Que vaut alors $u_R$ ?`, R`What is $u_R$ then?`, R`ما قيمة $u_R$ آنذاك؟`), L(R`Zéro, car $u_R=Ri$.`, R`Zero, since $u_R=Ri$.`, R`صفر لأن $u_R=Ri$.`)],
     [L('la tension du condensateur', 'the capacitor voltage', 'توتر المكثف'), L(R`Avec $u_R$ nulle, toute la tension du générateur se retrouve aux bornes du condensateur.`, R`With $u_R$ zero, the whole generator voltage is across the capacitor.`, R`مع انعدام $u_R$ يوجد كل توتر المولد بين مربطي المكثف.`)]],
    M.loop);
  add('r7-a1',
    [L(R`Juste après la fermeture, que vaut $u_c$ ? Rappel : la tension d’un condensateur ne peut pas sauter.`, R`Just after closing, what is $u_c$? Reminder: a capacitor’s voltage cannot jump.`, R`مباشرة بعد الغلق، ما قيمة $u_c$؟ تذكير: توتر المكثف لا يمكن أن يقفز.`),
     L(R`Avec $u_c$ connue, la maille donne $u_R$, puis la loi d’Ohm donne $i$.`, R`Knowing $u_c$, the loop gives $u_R$, then Ohm’s law gives $i$.`, R`بمعرفة $u_c$ تعطي الحلقة $u_R$، ثم يعطي قانون أوم $i$.`)],
    [[L('continuité', 'continuity', 'الاتصال'), L(R`Déchargé avant, le condensateur a encore $u_c=0$ juste après.`, R`Uncharged before, the capacitor still has $u_c=0$ just after.`, R`المكثف غير مشحون قبل، إذن ما زال $u_c=0$ مباشرة بعد.`),
      L(R`Que vaut alors $u_R$ ?`, R`What is $u_R$ then?`, R`ما قيمة $u_R$ آنذاك؟`), L(R`$u_R=E$.`, R`$u_R=E$.`, R`$u_R=E$.`)],
     [L('loi d’Ohm', 'Ohm’s law', 'قانون أوم'), L(R`$i=\frac{u_R}{R}$ avec $R=1000\,\Omega$ ; exprime en milliampères.`, R`$i=\frac{u_R}{R}$ with $R=1000\,\Omega$; express in milliamperes.`, R`$i=\frac{u_R}{R}$ مع $R=1000\,\Omega$؛ عبر بالميلي أمبير.`)]],
    M.loop);
  add('r7-a2',
    [L(R`La maille $E=u_c+u_R$ est vraie à chaque instant.`, R`The loop $E=u_c+u_R$ holds at every instant.`, R`الحلقة $E=u_c+u_R$ صحيحة في كل لحظة.`),
     L(R`La loi d’Ohm s’applique à la résistance, donc à $u_R$, pas à $u_c$.`, R`Ohm’s law applies to the resistor, so to $u_R$, not to $u_c$.`, R`قانون أوم يطبق على المقاومة، أي على $u_R$ وليس على $u_c$.`)],
    [[L('tension de la résistance', 'resistor voltage', 'توتر المقاومة'), L(R`$u_R=E-u_c$.`, R`$u_R=E-u_c$.`, R`$u_R=E-u_c$.`),
      L(R`Que vaut $u_R$ ici ?`, R`What is $u_R$ here?`, R`ما قيمة $u_R$ هنا؟`), L(R`$4\,\text{V}$.`, R`$4\,\text{V}$.`, R`$4\,\text{V}$.`)],
     [L('intensité', 'current', 'الشدة'), L(R`Divise par $R=1000\,\Omega$. Comparé au courant initial, il a déjà diminué : le condensateur « résiste » de plus en plus.`, R`Divide by $R=1000\,\Omega$. Compared with the initial current it has already dropped: the capacitor “pushes back” more and more.`, R`اقسم على $R=1000\,\Omega$. مقارنة بالتيار البدئي نقص بالفعل: المكثف «يقاوم» أكثر فأكثر.`)]],
    M.loop);
  add('r7-m1',
    [L(R`Un oscilloscope mesure des tensions, pas des intensités.`, R`An oscilloscope measures voltages, not currents.`, R`راسم التذبذب يقيس التوترات وليس الشدات.`),
     L(R`Quelle tension du circuit est proportionnelle à $i$ ?`, R`Which voltage in the circuit is proportional to $i$?`, R`أي توتر في الدارة يتناسب مع $i$؟`)],
    [[L('loi d’Ohm', 'Ohm’s law', 'قانون أوم'), L(R`Pour un conducteur ohmique, $u_R=Ri$ avec $R$ constante.`, R`For an ohmic resistor, $u_R=Ri$ with $R$ constant.`, R`بالنسبة لموصل أومي $u_R=Ri$ مع $R$ ثابتة.`),
      L(R`Comment passe-t-on de la courbe $u_R$ à la courbe $i$ ?`, R`How do you go from the $u_R$ curve to the $i$ curve?`, R`كيف ننتقل من منحنى $u_R$ إلى منحنى $i$؟`), L(R`On divise par $R$ : même forme.`, R`Divide by $R$: same shape.`, R`نقسم على $R$: نفس الشكل.`)],
     [L('le condensateur', 'the capacitor', 'المكثف'), L(R`Pour le condensateur, $i$ est lié à la <em>dérivée</em> de $u_c$, pas à $u_c$ : sa tension n’a pas la forme du courant.`, R`For the capacitor, $i$ is linked to the <em>derivative</em> of $u_c$, not to $u_c$: its voltage does not have the shape of the current.`, R`بالنسبة للمكثف ترتبط $i$ <em>بمشتقة</em> $u_c$ وليس بـ $u_c$: توتره ليس له شكل التيار.`)]]);
  add('r7-m2',
    [L(R`Cherche une loi qui ne suppose rien sur le régime (transitoire ou permanent).`, R`Look for a law that assumes nothing about the regime (transient or steady).`, R`ابحث عن قانون لا يفترض شيئا عن النظام (انتقالي أو دائم).`),
     L(R`La maille du circuit RC contient deux tensions : celle du condensateur et celle de la résistance.`, R`The RC loop contains two voltages: the capacitor’s and the resistor’s.`, R`حلقة الدارة RC تحتوي توترين: توتر المكثف وتوتر المقاومة.`)],
    [[L('écrire la maille', 'write the loop', 'كتابة الحلقة'), L(R`$E=u_c+u_R$, valable à tout instant tant que le générateur est branché.`, R`$E=u_c+u_R$, valid at every instant while the generator is connected.`, R`$E=u_c+u_R$ صالحة في كل لحظة ما دام المولد موصولا.`),
      L(R`Par quoi remplacer $u_R$ ?`, R`What do you replace $u_R$ with?`, R`بماذا نعوض $u_R$؟`), L(R`Par $R$ fois l’intensité.`, R`By $R$ times the current.`, R`بـ $R$ مضروبة في الشدة.`)],
     [L('écarter les cas particuliers', 'rule out special cases', 'استبعاد الحالات الخاصة'), L(R`Une relation sans terme $Ri$ ne vaut qu’en régime permanent ; un signe « $-$ » contredirait la convention récepteur.`, R`A relation without the $Ri$ term only holds in steady state; a “$-$” sign would contradict the receiver convention.`, R`علاقة دون الحد $Ri$ لا تصح إلا في النظام الدائم؛ وإشارة «$-$» تناقض اصطلاح المستقبل.`)]],
    M.loop);

  /* ───── r8 ───── */
  add('r8-u2',
    [L(R`Décompose : $[R]=\frac{\text{V}}{\text{A}}$ (loi d’Ohm) et $[C]=\frac{\text{C}}{\text{V}}$ ($C=\frac qu$).`, R`Break it down: $[R]=\frac{\text{V}}{\text{A}}$ (Ohm’s law) and $[C]=\frac{\text{C}}{\text{V}}$ ($C=\frac qu$).`, R`فكك: $[R]=\frac{\text{V}}{\text{A}}$ (قانون أوم) و$[C]=\frac{\text{C}}{\text{V}}$ ($C=\frac qu$).`),
     L(R`Un coulomb, c’est un ampère pendant une seconde.`, R`A coulomb is one ampere for one second.`, R`الكولوم هو أمبير خلال ثانية.`)],
    [[L('simplifier', 'simplify', 'التبسيط'), L(R`Dans le produit, les volts se simplifient.`, R`In the product, the volts cancel.`, R`في الجداء يختزل الفولط.`),
      L(R`Que reste-t-il ?`, R`What is left?`, R`ماذا يبقى؟`), L(R`$\frac{\text{C}}{\text{A}}$.`, R`$\frac{\text{C}}{\text{A}}$.`, R`$\frac{\text{C}}{\text{A}}$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'), L(R`Remplace $\text{C}$ par $\text{A}\cdot\text{s}$. Sens : $\tau$ mesure une durée caractéristique, ce qui permet d’écrire $\frac t\tau$ dans une exponentielle.`, R`Replace $\text{C}$ with $\text{A}\cdot\text{s}$. Meaning: $\tau$ is a characteristic duration, which lets us write $\frac t\tau$ inside an exponential.`, R`عوض $\text{C}$ بـ $\text{A}\cdot\text{s}$. المعنى: $\tau$ مدة مميزة، وهذا ما يسمح بكتابة $\frac t\tau$ داخل دالة أسية.`)]],
    M.eq);
  add('r8-u3',
    [L(R`On veut une équation qui contient $E$, $R$ et $u_c$.`, R`We want an equation containing $E$, $R$ and $u_c$.`, R`نريد معادلة تحتوي $E$ و$R$ و$u_c$.`),
     L(R`Le circuit est une seule boucle : quelle loi relie toutes les tensions d’une boucle ?`, R`The circuit is a single loop: which law links all the voltages of a loop?`, R`الدارة حلقة واحدة: أي قانون يربط كل توترات حلقة؟`)],
    [[L('choisir la loi', 'choose the law', 'اختيار القانون'), L(R`La relation $q=Cu_c$ ne contient ni $E$ ni $R$ ; il n’y a pas de nœud. La somme des tensions, elle, fait intervenir le générateur, la résistance et le condensateur.`, R`The relation $q=Cu_c$ contains neither $E$ nor $R$; there is no junction. The sum of voltages brings in the generator, the resistor and the capacitor.`, R`العلاقة $q=Cu_c$ لا تحتوي $E$ ولا $R$؛ ولا توجد عقدة. أما مجموع التوترات فيدخل المولد والمقاومة والمكثف.`),
      L(R`Quelle égalité écris-tu ?`, R`Which equality do you write?`, R`أي تساو تكتب؟`), L(R`$E=u_c+u_R$.`, R`$E=u_c+u_R$.`, R`$E=u_c+u_R$.`)],
     [L('la suite', 'what comes next', 'ما يلي'), L(R`Ensuite seulement, on utilise la loi d’Ohm, $i=\frac{dq}{dt}$ et $q=Cu_c$ pour tout exprimer en fonction de $u_c$.`, R`Only then do we use Ohm’s law, $i=\frac{dq}{dt}$ and $q=Cu_c$ to express everything in terms of $u_c$.`, R`بعد ذلك فقط نستعمل قانون أوم و$i=\frac{dq}{dt}$ و$q=Cu_c$ للتعبير عن كل شيء بدلالة $u_c$.`)]],
    M.eq);
  add('r8-a1',
    [L(R`$\tau=RC$, en unités SI.`, R`$\tau=RC$, in SI units.`, R`$\tau=RC$ بالوحدات العالمية.`),
     L(R`$10\,\text{k}\Omega=10^4\,\Omega$ et $1\,\mu\text{F}=10^{-6}\,\text{F}$.`, R`$10\,\text{k}\Omega=10^4\,\Omega$ and $1\,\mu\text{F}=10^{-6}\,\text{F}$.`, R`$10\,\text{k}\Omega=10^4\,\Omega$ و$1\,\mu\text{F}=10^{-6}\,\text{F}$.`)],
    [[L('multiplier les puissances de 10', 'multiply the powers of 10', 'ضرب قوى العدد 10'), L(R`$10^4\times10^{-6}$.`, R`$10^4\times10^{-6}$.`, R`$10^4\times10^{-6}$.`),
      L(R`Quel est le résultat en secondes ?`, R`What is the result in seconds?`, R`ما النتيجة بالثانية؟`), L(R`$10^{-2}\,\text{s}$.`, R`$10^{-2}\,\text{s}$.`, R`$10^{-2}\,\text{s}$.`)],
     [L('choisir le préfixe', 'choose the prefix', 'اختيار البادئة'), L(R`Exprime ce résultat en millisecondes. Ordre de grandeur : la charge prendra environ cinq fois cette durée.`, R`Express it in milliseconds. Order of magnitude: the charge will take about five times this duration.`, R`عبر عن هذه النتيجة بالميليثانية. رتبة القدر: سيستغرق الشحن حوالي خمس مرات هذه المدة.`)]],
    M.eq);
  add('r8-a2',
    [L(R`Pars de $E=u_c+Ri$ et exprime tout avec $q$ : $u_c=\frac qC$ et $i=\frac{dq}{dt}$.`, R`Start from $E=u_c+Ri$ and express everything with $q$: $u_c=\frac qC$ and $i=\frac{dq}{dt}$.`, R`انطلق من $E=u_c+Ri$ وعبر عن كل شيء بـ $q$: $u_c=\frac qC$ و$i=\frac{dq}{dt}$.`),
     L(R`Pour que $q$ n’ait plus de coefficient, multiplie toute l’équation par une même grandeur.`, R`To leave $q$ without a coefficient, multiply the whole equation by one quantity.`, R`لكي لا يبقى لـ $q$ معامل، اضرب المعادلة كلها في نفس المقدار.`)],
    [[L('substituer', 'substitute', 'التعويض'), L(R`$E=\frac qC+R\frac{dq}{dt}$.`, R`$E=\frac qC+R\frac{dq}{dt}$.`, R`$E=\frac qC+R\frac{dq}{dt}$.`),
      L(R`Par quoi multiplier ?`, R`Multiply by what?`, R`نضرب في ماذا؟`), L(R`Par $C$.`, R`By $C$.`, R`في $C$.`)],
     [L('contrôler', 'check', 'المراقبة'), L(R`Les trois termes doivent être des charges (en coulombs), et le coefficient de la dérivée doit rester $RC$. En régime permanent, $\frac{dq}{dt}=0$ donne la charge finale.`, R`All three terms must be charges (in coulombs), and the derivative’s coefficient must stay $RC$. In steady state, $\frac{dq}{dt}=0$ gives the final charge.`, R`يجب أن تكون الحدود الثلاثة شحنات (بالكولوم) وأن يبقى معامل المشتقة $RC$. وفي النظام الدائم يعطي $\frac{dq}{dt}=0$ الشحنة النهائية.`)]],
    M.eq);
  add('r8-m1',
    [L(R`Exprime $u_c$ en fonction de $u_R$ grâce à la maille, puis dérive : que devient la constante $E$ ?`, R`Express $u_c$ in terms of $u_R$ with the loop, then differentiate: what happens to the constant $E$?`, R`عبر عن $u_c$ بدلالة $u_R$ بواسطة الحلقة، ثم اشتق: ماذا يحدث للثابتة $E$؟`),
     L(R`Écris $i$ de deux façons : avec la loi d’Ohm et avec le condensateur.`, R`Write $i$ two ways: with Ohm’s law and with the capacitor.`, R`اكتب $i$ بطريقتين: بقانون أوم وبالمكثف.`)],
    [[L('dériver la maille', 'differentiate the loop', 'اشتقاق الحلقة'), L(R`$u_c=E-u_R$ et $E$ constante.`, R`$u_c=E-u_R$ and $E$ constant.`, R`$u_c=E-u_R$ و$E$ ثابتة.`),
      L(R`Que vaut $\frac{du_c}{dt}$ ?`, R`What is $\frac{du_c}{dt}$?`, R`ما قيمة $\frac{du_c}{dt}$؟`), L(R`$-\frac{du_R}{dt}$.`, R`$-\frac{du_R}{dt}$.`, R`$-\frac{du_R}{dt}$.`)],
     [L('égaler les deux expressions de $i$', 'equate both expressions of $i$', 'مساواة تعبيري $i$'), L(R`$\frac{u_R}{R}=C\frac{du_c}{dt}$ ; remplace $\frac{du_c}{dt}$ et multiplie par $R$. Le second membre nul traduit que $u_R$ s’éteint.`, R`$\frac{u_R}{R}=C\frac{du_c}{dt}$; replace $\frac{du_c}{dt}$ and multiply by $R$. The zero right-hand side reflects that $u_R$ dies out.`, R`$\frac{u_R}{R}=C\frac{du_c}{dt}$؛ عوض $\frac{du_c}{dt}$ واضرب في $R$. الطرف الثاني المنعدم يعبر عن انطفاء $u_R$.`)]],
    M.eq);
  add('r8-m2',
    [L(R`Chaque unité vient d’une définition : $R=\frac uI$ et $C=\frac qu$.`, R`Each unit comes from a definition: $R=\frac uI$ and $C=\frac qu$.`, R`كل وحدة تأتي من تعريف: $R=\frac uI$ و$C=\frac qu$.`),
     L(R`Lis chaque définition comme « grandeur du haut <em>par</em> grandeur du bas ».`, R`Read each definition as “top quantity <em>per</em> bottom quantity”.`, R`اقرأ كل تعريف على أنه «مقدار البسط <em>لكل</em> مقدار المقام».`)],
    [[L('unité de $R$', 'unit of $R$', 'وحدة $R$'), L(R`Volt par ampère.`, R`Volt per ampere.`, R`فولط لكل أمبير.`),
      L(R`Et l’unité de $C$ ?`, R`And the unit of $C$?`, R`ووحدة $C$؟`), L(R`Coulomb par volt.`, R`Coulomb per volt.`, R`كولوم لكل فولط.`)],
     [L('le produit', 'the product', 'الجداء'), L(R`Multiplie les deux fractions d’unités, simplifie les volts, puis utilise $1\,\text{C}=1\,\text{A}\cdot\text{s}$.`, R`Multiply the two unit fractions, cancel the volts, then use $1\,\text{C}=1\,\text{A}\cdot\text{s}$.`, R`اضرب كسري الوحدتين، واختزل الفولط، ثم استعمل $1\,\text{C}=1\,\text{A}\cdot\text{s}$.`)]],
    M.eq);

  function N2(s) { return L(s, s.replace(/\{,\}/g, '.'), s); }
})(window.SUITES);
