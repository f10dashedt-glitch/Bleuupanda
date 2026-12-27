/* Circuit RLC · I. Oscillations libres amorties : o1 décharge dans une bobine, o2 régimes, o3 équation différentielle (booklet pages 58, 59). */
(function (S) {
  const { R, L, q, review, alt } = S.kit;

  /* ───────── o1 · décharge ───────── */
  const s1 = L('Décrire le circuit et son état initial', 'Describe the circuit and its initial state', 'وصف الدارة وحالتها البدئية');
  S.concepts.o1 = {
    sci: L(
R`${S.fig('montage', 'K en (1) : le condensateur se charge. K en (2) : il se décharge dans la bobine.')}
<p><strong>Deux temps.</strong> K en position (1) : le générateur charge le condensateur, $u_C=E$ et $q_0=CE$. À $t=0$, K passe en (2) : le générateur est <strong>hors du circuit</strong>.</p>
<div class="su-def"><p><strong>Oscillations libres.</strong> Le condensateur chargé se décharge dans la bobine. $u_C(t)$ change de signe plusieurs fois : le circuit est le siège d’oscillations électriques <strong>libres</strong> (aucune source après $t=0$) et <strong>amorties</strong> si la résistance n’est pas nulle.</p></div>
<ul><li>La seule réserve d’énergie est $E_0=\frac12CE^2$, stockée au départ dans le condensateur.</li><li>La résistance totale est $R=r+r'$ : bobine <strong>et</strong> conducteur ohmique.</li><li>À $t=0^+$ : $u_C=E$ et $i=0$, car la bobine empêche une variation brusque du courant.</li></ul>
<p><strong>Pourquoi ça ne s’arrête pas à $u_C=0$ ?</strong> À cet instant l’énergie est dans la bobine. Elle maintient le courant, qui recharge le condensateur en sens inverse.</p>
<aside class="su-focus" data-kind="cond"><p>Pour toute la leçon : convention récepteur et $i=\frac{dq}{dt}$. Un $i$ négatif signifie que l’armature positive se décharge.</p></aside>`,
R`${S.fig('montage', 'K on (1): the capacitor charges. K on (2): it discharges through the coil.')}
<p><strong>Two stages.</strong> K on position (1): the generator charges the capacitor, $u_C=E$ and $q_0=CE$. At $t=0$, K moves to (2): the generator is <strong>out of the circuit</strong>.</p>
<div class="su-def"><p><strong>Free oscillations.</strong> The charged capacitor discharges through the coil. $u_C(t)$ changes sign several times: the circuit has <strong>free</strong> electrical oscillations (no source after $t=0$), and they are <strong>damped</strong> if the resistance is not zero.</p></div>
<ul><li>The only store of energy is $E_0=\frac12CE^2$, held by the capacitor at the start.</li><li>The total resistance is $R=r+r'$: coil <strong>and</strong> resistor.</li><li>At $t=0^+$: $u_C=E$ and $i=0$, because the coil prevents a sudden change of the current.</li></ul>
<p><strong>Why does it not stop at $u_C=0$?</strong> At that moment the energy is in the coil. It keeps the current going, which charges the capacitor the other way round.</p>
<aside class="su-focus" data-kind="cond"><p>For the whole lesson: receiver convention and $i=\frac{dq}{dt}$. A negative $i$ means that the positive plate is discharging.</p></aside>`,
R`${S.fig('montage', 'K في (1): يشحن المكثف. K في (2): يفرغ في الوشيعة.')}
<p><strong>مرحلتان.</strong> K في الموضع (1): المولد يشحن المكثف، $u_C=E$ و$q_0=CE$. عند $t=0$ ينتقل K إلى (2): المولد <strong>خارج الدارة</strong>.</p>
<div class="su-def"><p><strong>تذبذبات حرة.</strong> يفرغ المكثف المشحون في الوشيعة. تتغير إشارة $u_C(t)$ عدة مرات: الدارة مقر تذبذبات كهربائية <strong>حرة</strong> (لا منبع بعد $t=0$) و<strong>مخمدة</strong> إذا كانت المقاومة غير منعدمة.</p></div>
<ul><li>المخزون الوحيد للطاقة هو $E_0=\frac12CE^2$ المخزونة بدئيا في المكثف.</li><li>المقاومة الكلية هي $R=r+r'$: الوشيعة <strong>و</strong>الموصل الأومي.</li><li>عند $t=0^+$: $u_C=E$ و$i=0$ لأن الوشيعة تمنع التغير المفاجئ للتيار.</li></ul>
<p><strong>لماذا لا يتوقف عند $u_C=0$؟</strong> في تلك اللحظة تكون الطاقة في الوشيعة. فتحافظ على التيار الذي يشحن المكثف في المنحى المعاكس.</p>
<aside class="su-focus" data-kind="cond"><p>في الدرس كله: اصطلاح مستقبل و$i=\frac{dq}{dt}$. $i$ سالب يعني أن اللبوس الموجب يفرغ.</p></aside>`),
    child: L(
R`<p>Pense à une <strong>balançoire</strong>. Tu la tires puis tu la lâches : c’est le condensateur chargé. En bas, elle a de la vitesse : c’est la bobine et son courant. Elle remonte de l’autre côté.</p><p>Personne ne la pousse : les oscillations sont libres. L’air la freine : la résistance.</p>`,
R`<p>Think of a <strong>swing</strong>. You pull it and let go: that is the charged capacitor. At the bottom it has speed: that is the coil and its current. It rises on the other side.</p><p>Nobody pushes it: the oscillations are free. The air slows it down: the resistance.</p>`,
R`<p>فكر في <strong>أرجوحة</strong>. تسحبها ثم تتركها: هذا هو المكثف المشحون. في الأسفل لها سرعة: هذه هي الوشيعة وتيارها. ثم تصعد في الجهة الأخرى.</p><p>لا أحد يدفعها: التذبذبات حرة. الهواء يبطئها: المقاومة.</p>`),
    alt: [alt('steps', R`<ol><li>$u_C$ maximal, $i=0$ : toute l’énergie est dans le condensateur.</li><li>$u_C=0$, $|i|$ maximal : elle est dans la bobine.</li><li>$u_C$ minimal, $i=0$ : retour au condensateur, armatures inversées.</li><li>Le cycle recommence dans l’autre sens.</li></ol>`, R`<ol><li>$u_C$ maximum, $i=0$: all the energy is in the capacitor.</li><li>$u_C=0$, $|i|$ maximum: it is in the coil.</li><li>$u_C$ minimum, $i=0$: back in the capacitor, plates reversed.</li><li>The cycle starts again the other way.</li></ol>`, R`<ol><li>$u_C$ قصوى و$i=0$: كل الطاقة في المكثف.</li><li>$u_C=0$ و$|i|$ قصوى: الطاقة في الوشيعة.</li><li>$u_C$ دنيا و$i=0$: عودة إلى المكثف مع انعكاس اللبوسين.</li><li>تبدأ الدورة من جديد في المنحى الآخر.</li></ol>`)],
    stages: {
      understand: [
        q('o1-u1', 1, s1, L('Après le passage de K en (2), d’où vient l’énergie du circuit ?', 'After K moves to (2), where does the energy of the circuit come from?', 'بعد انتقال K إلى (2)، من أين تأتي طاقة الدارة؟'), L('Du condensateur chargé', 'From the charged capacitor', 'من المكثف المشحون'), [
          [L('Du générateur', 'From the generator', 'من المولد'), L('Il n’est plus dans le circuit fermé.', 'It is no longer in the closed circuit.', 'لم يعد ضمن الدارة المغلقة.'), 'libre'],
          [L('De la bobine, dès $t=0$', 'From the coil, right at $t=0$', 'من الوشيعة منذ $t=0$'), L('À $t=0$, $i=0$ : la bobine n’a aucune énergie.', 'At $t=0$, $i=0$: the coil has no energy.', 'عند $t=0$: $i=0$ والوشيعة بلا طاقة.'), 'energie'],
          [L('Du conducteur ohmique', 'From the resistor', 'من الموصل الأومي'), L('Il consomme l’énergie, il n’en stocke pas.', 'It uses energy, it does not store any.', 'هو يستهلك الطاقة ولا يخزنها.'), 'joule']],
          L('Le condensateur a été chargé sous $E$ : il contient $\\frac12CE^2$.', 'The capacitor was charged under $E$: it holds $\\frac12CE^2$.', 'شحن المكثف تحت التوتر $E$: يخزن $\\frac12CE^2$.')),
        q('o1-u2', 1, s1, L('Pourquoi dit-on que ces oscillations sont « libres » ?', 'Why are these oscillations called “free”?', 'لماذا نقول إن هذه التذبذبات «حرة»؟'), L('Aucune source ne fournit d’énergie après $t=0$', 'No source gives energy after $t=0$', 'لا منبع يعطي طاقة بعد $t=0$'), [
          [L('Leur amplitude est constante', 'Their amplitude is constant', 'وسعها ثابت'), L('Avec une résistance, l’amplitude diminue.', 'With a resistance, the amplitude decreases.', 'مع وجود مقاومة يتناقص الوسع.'), 'regime'],
          [L('Il n’y a pas de résistance', 'There is no resistance', 'لا توجد مقاومة'), L('C’est le cas idéal ; les oscillations amorties sont libres aussi.', 'That is the ideal case; damped oscillations are free too.', 'هذه الحالة المثالية؛ والتذبذبات المخمدة حرة أيضا.'), 'libre'],
          [L('On peut choisir leur période', 'Their period can be chosen', 'يمكن اختيار دورها'), L('La période est imposée par $L$ et $C$.', 'The period is set by $L$ and $C$.', 'الدور يفرضه $L$ و$C$.'), 'periode']],
          L('« Libre » : le circuit évolue seul, avec son énergie de départ.', '“Free”: the circuit evolves alone, with its starting energy.', '«حر»: الدارة تتطور وحدها بطاقتها البدئية.')),
        q('o1-u3', 1, s1, L('La bobine a une résistance $r=8\\,\\Omega$ et on règle $r\'=32\\,\\Omega$. La résistance totale est…', 'The coil has resistance $r=8\\,\\Omega$ and $r\'$ is set to $32\\,\\Omega$. The total resistance is…', 'للوشيعة مقاومة $r=8\\,\\Omega$ ونضبط $r\'=32\\,\\Omega$. المقاومة الكلية هي…'), '$40\\,\\Omega$', [
          ['$32\\,\\Omega$', L('Tu as oublié la résistance de la bobine.', 'You forgot the resistance of the coil.', 'نسيت مقاومة الوشيعة.'), 'maille'],
          ['$24\\,\\Omega$', L('En série, les résistances s’ajoutent.', 'In series, resistances add up.', 'على التوالي تجمع المقاومات.'), 'calc'],
          ['$6{,}4\\,\\Omega$', L('C’est la formule de deux résistances en parallèle.', 'That is the formula for two resistances in parallel.', 'هذه صيغة مقاومتين على التوازي.'), 'maille']],
          L('En série : $R=r+r\'=8+32=40\\,\\Omega$.', 'In series: $R=r+r\'=8+32=40\\,\\Omega$.', 'على التوالي: $R=r+r\'=8+32=40\\,\\Omega$.'))],
      apply: [
        q('o1-a1', 2, s1, L('$C=10\\,\\mu\\text{F}$ et $E=6{,}0\\,\\text{V}$. Quelle est la charge initiale $q_0$ ?', '$C=10\\,\\mu\\text{F}$ and $E=6.0\\,\\text{V}$. What is the initial charge $q_0$?', '$C=10\\,\\mu\\text{F}$ و$E=6{,}0\\,\\text{V}$. ما الشحنة البدئية $q_0$؟'), '$60\\,\\mu\\text{C}$', [
          ['$1{,}7\\,\\mu\\text{C}$', L('Tu as divisé : $q=CE$, pas $\\frac CE$.', 'You divided: $q=CE$, not $\\frac CE$.', 'قسمت: $q=CE$ وليس $\\frac CE$.'), 'calc'],
          ['$60\\,\\text{mC}$', L('$\\mu\\text{F}\\times\\text{V}=\\mu\\text{C}$, pas mC.', '$\\mu\\text{F}\\times\\text{V}=\\mu\\text{C}$, not mC.', '$\\mu\\text{F}\\times\\text{V}=\\mu\\text{C}$ وليس mC.'), 'unite'],
          ['$360\\,\\mu\\text{C}$', L('Pas de carré ici : c’est l’énergie qui contient $E^2$.', 'No square here: it is the energy that has $E^2$.', 'لا مربع هنا: الطاقة هي التي تتضمن $E^2$.'), 'energie']],
          L('$q_0=CE=10\\times10^{-6}\\times6{,}0=6{,}0\\times10^{-5}\\,\\text{C}=60\\,\\mu\\text{C}$.', '$q_0=CE=10\\times10^{-6}\\times6.0=6.0\\times10^{-5}\\,\\text{C}=60\\,\\mu\\text{C}$.', '$q_0=CE=10\\times10^{-6}\\times6{,}0=6{,}0\\times10^{-5}\\,\\text{C}=60\\,\\mu\\text{C}$.'),
          [L('Quelle relation lie $q$, $C$ et $u_C$ ?', 'Which relation links $q$, $C$ and $u_C$?', 'ما العلاقة بين $q$ و$C$ و$u_C$؟'), L('À la fin de la charge, $u_C=E$.', 'At the end of the charge, $u_C=E$.', 'عند نهاية الشحن $u_C=E$.')],
          [[L('Relation', 'Relation', 'العلاقة'), L('$q=C\\,u_C$.', '$q=C\\,u_C$.', '$q=C\\,u_C$.')], [L('Unité', 'Unit', 'الوحدة'), L('Garde $C$ en $\\mu\\text{F}$ : $q$ vient en $\\mu\\text{C}$.', 'Keep $C$ in $\\mu\\text{F}$: $q$ comes in $\\mu\\text{C}$.', 'احتفظ بـ$C$ بـ$\\mu\\text{F}$: تحصل على $q$ بـ$\\mu\\text{C}$.')]]),
        q('o1-a2', 2, s1, L('Même condensateur ($10\\,\\mu\\text{F}$, $6{,}0\\,\\text{V}$). Quelle énergie possède le circuit à $t=0$ ?', 'Same capacitor ($10\\,\\mu\\text{F}$, $6.0\\,\\text{V}$). What energy does the circuit have at $t=0$?', 'نفس المكثف ($10\\,\\mu\\text{F}$، $6{,}0\\,\\text{V}$). ما طاقة الدارة عند $t=0$؟'), '$0{,}18\\,\\text{mJ}$', [
          ['$0{,}36\\,\\text{mJ}$', L('Le facteur $\\frac12$ manque.', 'The factor $\\frac12$ is missing.', 'ينقص العامل $\\frac12$.'), 'calc'],
          ['$0{,}03\\,\\text{mJ}$', L('$E$ est au carré.', '$E$ is squared.', '$E$ مرفوع إلى المربع.'), 'calc'],
          ['$0{,}18\\,\\text{J}$', L('$10^{-6}$ oublié en partie : vérifie la puissance de 10.', 'Part of $10^{-6}$ was lost: check the power of ten.', 'ضاع جزء من $10^{-6}$: تحقق من قوة 10.'), 'unite']],
          L('$E_0=\\frac12CE^2=\\frac12\\times10^{-5}\\times36=1{,}8\\times10^{-4}\\,\\text{J}=0{,}18\\,\\text{mJ}$.', '$E_0=\\frac12CE^2=\\frac12\\times10^{-5}\\times36=1.8\\times10^{-4}\\,\\text{J}$, that is $0{,}18\\,\\text{mJ}$.', '$E_0=\\frac12CE^2=\\frac12\\times10^{-5}\\times36=1{,}8\\times10^{-4}\\,\\text{J}=0{,}18\\,\\text{mJ}$.'),
          [L('Énergie d’un condensateur : $\\frac12Cu_C^2$.', 'Energy of a capacitor: $\\frac12Cu_C^2$.', 'طاقة مكثف: $\\frac12Cu_C^2$.'), L('À $t=0$, $i=0$ : la bobine ne compte pas.', 'At $t=0$, $i=0$: the coil does not count.', 'عند $t=0$: $i=0$ فلا تحسب الوشيعة.')],
          [[L('Conversion', 'Conversion', 'التحويل'), L('$10\\,\\mu\\text{F}=10^{-5}\\,\\text{F}$.', '$10\\,\\mu\\text{F}=10^{-5}\\,\\text{F}$.', '$10\\,\\mu\\text{F}=10^{-5}\\,\\text{F}$.')], [L('Calcul', 'Calculation', 'الحساب'), L('N’oublie ni le carré ni le $\\frac12$.', 'Do not forget the square or the $\\frac12$.', 'لا تنس المربع ولا $\\frac12$.')]])],
      mastery: [
        q('o1-m1', 3, s1, L('Quelle est l’intensité juste après le passage en (2) ?', 'What is the current just after K moves to (2)?', 'ما شدة التيار مباشرة بعد الانتقال إلى (2)؟'), '$i(0^+)=0$', [
          ['$i(0^+)=\\frac Er$', L('Ce serait vrai sans bobine : elle s’oppose à la variation brusque.', 'That would be true without a coil: it opposes a sudden change.', 'هذا صحيح بدون وشيعة: هي تعاكس التغير المفاجئ.'), 'courant'],
          ['$i(0^+)=\\frac E{r+r\'}$', L('C’est le courant d’un circuit RC. Ici la bobine garde $i$ continu.', 'That is the current of an RC circuit. Here the coil keeps $i$ continuous.', 'هذا تيار دارة RC. هنا الوشيعة تحافظ على اتصال $i$.'), 'courant'],
          [L('Elle est infinie', 'It is infinite', 'لا نهائية'), L('Une bobine interdit tout saut de courant.', 'A coil forbids any jump of the current.', 'الوشيعة تمنع كل قفزة للتيار.'), 'courant']],
          L('Le courant dans une bobine est continu : nul avant dans cette branche, il est nul juste après, $i(0^+)=0$.', 'The current in a coil is continuous: zero before in this branch, it is zero just after, $i(0^+)=0$.', 'التيار في الوشيعة متصل: منعدم قبل ذلك في هذا الفرع فهو منعدم مباشرة بعده، $i(0^+)=0$.'),
          [L('Quelle grandeur ne peut pas sauter dans une bobine ?', 'Which quantity cannot jump in a coil?', 'ما المقدار الذي لا يقفز في الوشيعة؟')], [[L('Avant', 'Before', 'قبل'), L('Quel était le courant dans la bobine avant $t=0$ ?', 'What was the current in the coil before $t=0$?', 'كم كان التيار في الوشيعة قبل $t=0$؟')], [L('Après', 'After', 'بعد'), L('Utilise la continuité de $i$.', 'Use the continuity of $i$.', 'استعمل اتصال $i$.')]]),
        q('o1-m2', 3, s1, L('La résistance est négligeable. À l’instant où $q=0$ pour la première fois, où est l’énergie ?', 'The resistance is negligible. When $q=0$ for the first time, where is the energy?', 'المقاومة مهملة. في اللحظة التي ينعدم فيها $q$ لأول مرة، أين توجد الطاقة؟'), L('Toute dans la bobine, et $|i|$ est maximal', 'All in the coil, and $|i|$ is maximum', 'كلها في الوشيعة و$|i|$ قصوى'), [
          [L('Toute dans le condensateur', 'All in the capacitor', 'كلها في المكثف'), L('$E_e=\\frac{q^2}{2C}=0$ à cet instant.', '$E_e=\\frac{q^2}{2C}=0$ at that moment.', '$E_e=\\frac{q^2}{2C}=0$ في تلك اللحظة.'), 'energie'],
          [L('Elle est perdue', 'It is lost', 'ضاعت'), L('Sans résistance, rien n’est perdu.', 'Without resistance, nothing is lost.', 'بدون مقاومة لا يضيع شيء.'), 'joule'],
          [L('Moitié dans chacun', 'Half in each', 'النصف في كل منهما'), L('Si $q=0$, le condensateur n’en a plus.', 'If $q=0$, the capacitor has none left.', 'إذا كان $q=0$ فالمكثف فارغ.'), 'energie']],
          L('$E_e=0$ et l’énergie totale est conservée : tout est dans la bobine, $\\frac12Li^2$ est maximale.', '$E_e=0$ and the total energy is conserved: everything is in the coil, $\\frac12Li^2$ is maximum.', '$E_e=0$ والطاقة الكلية محفوظة: كل شيء في الوشيعة و$\\frac12Li^2$ قصوى.'),
          [L('Calcule l’énergie du condensateur quand $q=0$.', 'Compute the energy of the capacitor when $q=0$.', 'احسب طاقة المكثف عندما $q=0$.')], [[L('Condensateur', 'Capacitor', 'المكثف'), L('$\\frac{q^2}{2C}$ avec $q=0$.', '$\\frac{q^2}{2C}$ with $q=0$.', '$\\frac{q^2}{2C}$ مع $q=0$.')], [L('Total', 'Total', 'المجموع'), L('Le total n’a pas changé depuis $t=0$.', 'The total has not changed since $t=0$.', 'المجموع لم يتغير منذ $t=0$.')]])]
    }
  };
  review('o1', [
    ['definition', L('Oscillations électriques libres', 'Free electrical oscillations', 'التذبذبات الكهربائية الحرة'), L('Le circuit évolue seul : aucune source après $t=0$.', 'The circuit evolves alone: no source after $t=0$.', 'الدارة تتطور وحدها: لا منبع بعد $t=0$.')],
    ['property', L('État à $t=0^+$', 'State at $t=0^+$', 'الحالة عند $t=0^+$'), '$u_C=E,\\quad i=0$'],
    ['mistake', L('La résistance du circuit est $r\'$ ?', 'Is the resistance of the circuit $r\'$?', 'هل مقاومة الدارة هي $r\'$؟'), L('Non : $R=r+r\'$, avec la bobine.', 'No: $R=r+r\'$, with the coil.', 'لا: $R=r+r\'$ مع الوشيعة.')]], [
    ['reasoning', L('Pourquoi le courant continue-t-il quand $u_C=0$ ?', 'Why does the current continue when $u_C=0$?', 'لماذا يستمر التيار عندما $u_C=0$؟'), L('L’énergie est alors dans la bobine, qui empêche $i$ de s’annuler brusquement.', 'The energy is then in the coil, which prevents $i$ from vanishing suddenly.', 'الطاقة تكون في الوشيعة التي تمنع $i$ من الانعدام المفاجئ.')],
    ['definition', L('Quelle est l’énergie du circuit à $t=0$ ?', 'What is the energy of the circuit at $t=0$?', 'ما طاقة الدارة عند $t=0$؟'), L('$\\frac12CE^2$, toute dans le condensateur.', '$\\frac12CE^2$, all in the capacitor.', '$\\frac12CE^2$ كلها في المكثف.')],
    ['relation', L('Relations entre $q$, $u_C$ et $i$ (convention récepteur)', 'Relations between $q$, $u_C$ and $i$ (receiver convention)', 'العلاقات بين $q$ و$u_C$ و$i$ (اصطلاح مستقبل)'), '$q=C\\,u_C,\\quad i=\\frac{dq}{dt}=C\\frac{du_C}{dt}$']]);

  /* ───────── o2 · régimes ───────── */
  const s2 = L('Reconnaître un régime et lire une pseudo-période', 'Recognise a regime and read a pseudo-period', 'التعرف على النظام وقراءة شبه الدور');
  S.concepts.o2 = {
    sci: L(
R`<p>On garde $L$ et $C$, et on change seulement $R=r+r'$.</p>
${S.fig('regimes', 'Trois valeurs de $R$, mêmes $L$ et $C$ : courbes calculées.')}
<div class="su-key"><ul><li><strong>Périodique</strong> ($R=0$, cas idéal) : amplitude constante, période propre $T_0$.</li><li><strong>Pseudo-périodique</strong> ($R$ faible) : l’amplitude diminue. La durée entre deux maximums successifs est la <strong>pseudo-période</strong> $T$ ; pour un faible amortissement, $T\approx T_0$.</li><li><strong>Apériodique</strong> ($R$ grande) : $u_C$ revient à $0$ sans osciller.</li></ul></div>
<p><strong>Lire $T$.</strong> Mesure plusieurs pseudo-périodes d’un coup, puis divise : l’erreur de lecture est partagée.</p>
<aside class="su-focus" data-kind="mistake"><p>Regarde l’unité de l’axe <strong>avant</strong> de lire. Des graduations de $0{,}01$ à $0{,}06$ pour un circuit de ce type sont des secondes, pas des millisecondes.</p></aside>`,
R`<p>Keep $L$ and $C$, and change only $R=r+r'$.</p>
${S.fig('regimes', 'Three values of $R$, same $L$ and $C$: computed curves.')}
<div class="su-key"><ul><li><strong>Periodic</strong> ($R=0$, ideal case): constant amplitude, natural period $T_0$.</li><li><strong>Pseudo-periodic</strong> (small $R$): the amplitude decreases. The time between two successive maxima is the <strong>pseudo-period</strong> $T$; for weak damping, $T\approx T_0$.</li><li><strong>Aperiodic</strong> (large $R$): $u_C$ goes back to $0$ without oscillating.</li></ul></div>
<p><strong>Reading $T$.</strong> Measure several pseudo-periods at once, then divide: the reading error is shared.</p>
<aside class="su-focus" data-kind="mistake"><p>Check the unit of the axis <strong>before</strong> reading. Marks from $0.01$ to $0.06$ for a circuit like this are seconds, not milliseconds.</p></aside>`,
R`<p>نحتفظ بـ$L$ و$C$ ونغير فقط $R=r+r'$.</p>
${S.fig('regimes', 'ثلاث قيم لـ$R$ مع نفس $L$ و$C$: منحنيات محسوبة.')}
<div class="su-key"><ul><li><strong>دوري</strong> ($R=0$، حالة مثالية): وسع ثابت ودور خاص $T_0$.</li><li><strong>شبه دوري</strong> ($R$ صغيرة): الوسع يتناقص. المدة بين قيمتين قصويين متتاليتين هي <strong>شبه الدور</strong> $T$؛ وإذا كان الخمود ضعيفا فإن $T\approx T_0$.</li><li><strong>لا دوري</strong> ($R$ كبيرة): يعود $u_C$ إلى $0$ دون تذبذب.</li></ul></div>
<p><strong>قراءة $T$.</strong> قس عدة أشباه أدوار دفعة واحدة ثم اقسم: يتوزع خطأ القراءة.</p>
<aside class="su-focus" data-kind="mistake"><p>انظر إلى وحدة المحور <strong>قبل</strong> القراءة. تدريجات من $0{,}01$ إلى $0{,}06$ لدارة كهذه هي ثوان وليست ميلي ثوان.</p></aside>`),
    child: L(
R`<p>La balançoire encore. Sans frottement, elle oscille toujours pareil. Dans l’air, elle oscille de moins en moins haut, mais au même rythme. Dans le miel, elle descend et s’arrête, sans repasser de l’autre côté.</p>`,
R`<p>The swing again. Without friction, it always swings the same. In air, it swings lower and lower, but at the same rhythm. In honey, it comes down and stops, without crossing to the other side.</p>`,
R`<p>الأرجوحة مرة أخرى. بدون احتكاك تتأرجح دائما بنفس الشكل. في الهواء يقل ارتفاعها لكن بنفس الإيقاع. وفي العسل تنزل وتتوقف دون أن تعبر إلى الجهة الأخرى.</p>`),
    alt: [alt('example', R`<p>Sur un écran, 4 pseudo-périodes occupent $8{,}0\,\text{ms}$. Donc $T=\frac{8{,}0}4=2{,}0\,\text{ms}$. Les maximums valent $6$ ; $5$ ; $4{,}2\,\text{V}$ : l’amplitude baisse, le régime est pseudo-périodique.</p>`, R`<p>On a screen, 4 pseudo-periods take $8.0\,\text{ms}$. So $T=\frac{8.0}4=2.0\,\text{ms}$. The maxima are $6$, $5$, $4.2\,\text{V}$: the amplitude drops, the regime is pseudo-periodic.</p>`, R`<p>على شاشة، 4 أشباه أدوار تستغرق $8{,}0\,\text{ms}$. إذن $T=\frac{8{,}0}4=2{,}0\,\text{ms}$. القيم القصوى $6$ ثم $5$ ثم $4{,}2\,\text{V}$: الوسع يتناقص والنظام شبه دوري.</p>`)],
    stages: {
      understand: [
        q('o2-u1', 1, s2, L('L’amplitude de $u_C$ reste constante. Le régime est…', 'The amplitude of $u_C$ stays constant. The regime is…', 'وسع $u_C$ يبقى ثابتا. النظام…'), L('périodique', 'periodic', 'دوري'), [
          [L('pseudo-périodique', 'pseudo-periodic', 'شبه دوري'), L('Dans ce régime l’amplitude diminue.', 'In that regime the amplitude decreases.', 'في هذا النظام يتناقص الوسع.'), 'regime'],
          [L('apériodique', 'aperiodic', 'لا دوري'), L('Il n’y a alors aucune oscillation.', 'Then there is no oscillation.', 'لا يوجد عندئذ أي تذبذب.'), 'regime'],
          [L('permanent', 'steady', 'دائم'), L('$u_C$ varie tout le temps ici.', '$u_C$ changes all the time here.', '$u_C$ يتغير باستمرار هنا.'), 'regime']],
          L('Amplitude constante : aucune énergie perdue, régime périodique.', 'Constant amplitude: no energy lost, periodic regime.', 'وسع ثابت: لا ضياع للطاقة، نظام دوري.')),
        q('o2-u2', 1, s2, L('On augmente beaucoup $r\'$. Que fait $u_C(t)$ ?', '$r\'$ is made very large. What does $u_C(t)$ do?', 'نزيد $r\'$ كثيرا. ماذا يفعل $u_C(t)$؟'), L('Elle revient à 0 sans osciller', 'It goes back to 0 without oscillating', 'يعود إلى 0 دون تذبذب'), [
          [L('Elle oscille plus vite', 'It oscillates faster', 'يتذبذب أسرع'), L('Une résistance freine, elle n’accélère pas.', 'A resistance slows down, it does not speed up.', 'المقاومة تخمد ولا تسرع.'), 'regime'],
          [L('Elle garde son amplitude', 'It keeps its amplitude', 'يحتفظ بوسعه'), L('Plus $R$ est grande, plus la perte est rapide.', 'The larger $R$, the faster the loss.', 'كلما كبرت $R$ كان الضياع أسرع.'), 'joule'],
          [L('Elle reste égale à $E$', 'It stays equal to $E$', 'يبقى مساويا لـ$E$'), L('Le condensateur se décharge toujours dans le circuit fermé.', 'The capacitor still discharges in the closed circuit.', 'المكثف يفرغ دائما في الدارة المغلقة.'), 'regime']],
          L('L’amortissement est trop fort : régime apériodique.', 'The damping is too strong: aperiodic regime.', 'الخمود قوي جدا: نظام لا دوري.')),
        q('o2-u3', 1, s2, L('En régime pseudo-périodique, d’une oscillation à la suivante…', 'In the pseudo-periodic regime, from one oscillation to the next…', 'في النظام شبه الدوري، من تذبذب إلى آخر…'), L('l’amplitude diminue, $T$ reste la même', 'the amplitude decreases, $T$ stays the same', 'يتناقص الوسع ويبقى $T$ نفسه'), [
          [L('l’amplitude et $T$ diminuent', 'both amplitude and $T$ decrease', 'يتناقص الوسع و$T$ معا'), L('Mesure l’écart entre maximums : il ne change pas.', 'Measure the gap between maxima: it does not change.', 'قس الفارق بين القيم القصوى: لا يتغير.'), 'regime'],
          [L('l’amplitude reste la même, $T$ diminue', 'the amplitude stays, $T$ decreases', 'يبقى الوسع ويتناقص $T$'), L('C’est l’inverse.', 'It is the opposite.', 'العكس هو الصحيح.'), 'regime'],
          [L('rien ne change', 'nothing changes', 'لا يتغير شيء'), L('Ce serait le régime périodique.', 'That would be the periodic regime.', 'هذا هو النظام الدوري.'), 'regime']],
          L('La résistance prend de l’énergie, donc de l’amplitude ; le rythme dépend de $L$ et $C$.', 'The resistance takes energy, so amplitude; the rhythm depends on $L$ and $C$.', 'المقاومة تأخذ من الطاقة أي من الوسع؛ والإيقاع يتعلق بـ$L$ و$C$.'))],
      apply: [
        q('o2-a1', 2, s2, L('Sur un enregistrement, $5$ pseudo-périodes durent $30\\,\\text{ms}$. Calcule $T$.', 'On a recording, $5$ pseudo-periods last $30\\,\\text{ms}$. Find $T$.', 'في تسجيل، $5$ أشباه أدوار تدوم $30\\,\\text{ms}$. احسب $T$.'), '$6{,}0\\,\\text{ms}$', [
          ['$150\\,\\text{ms}$', L('Il faut diviser, pas multiplier.', 'Divide, do not multiply.', 'يجب القسمة وليس الضرب.'), 'calc'],
          ['$30\\,\\text{ms}$', L('C’est la durée des cinq.', 'That is the time of all five.', 'هذه مدة الخمسة كلها.'), 'regime'],
          ['$0{,}17\\,\\text{ms}$', L('Tu as divisé $5$ par $30$.', 'You divided $5$ by $30$.', 'قسمت $5$ على $30$.'), 'calc']],
          L('$T=\\frac{30}5$, soit $6{,}0\\,\\text{ms}$.', '$T=\\frac{30}5$, that is $6{,}0\\,\\text{ms}$.', '$T=\\frac{30}5$ أي $6{,}0\\,\\text{ms}$.'),
          [L('Une pseudo-période est la durée entre deux maximums successifs.', 'A pseudo-period is the time between two successive maxima.', 'شبه الدور هو المدة بين قيمتين قصويين متتاليتين.'), L('Partage la durée totale.', 'Share the total time.', 'قسم المدة الكلية.')],
          [[L('Relation', 'Relation', 'العلاقة'), L('Durée totale $=5T$.', 'Total time $=5T$.', 'المدة الكلية $=5T$.')], [L('Isoler', 'Isolate', 'العزل'), L('Divise la durée par le nombre d’oscillations.', 'Divide the time by the number of oscillations.', 'اقسم المدة على عدد التذبذبات.')]]),
        q('o2-a2', 2, s2, L('$T_0=2{,}0\\,\\text{ms}$ et l’amortissement est faible. Combien durent environ $8$ pseudo-périodes ?', '$T_0=2.0\\,\\text{ms}$ and the damping is weak. About how long do $8$ pseudo-periods last?', '$T_0=2{,}0\\,\\text{ms}$ والخمود ضعيف. كم تدوم تقريبا $8$ أشباه أدوار؟'), '$16\\,\\text{ms}$', [
          ['$4{,}0\\,\\text{ms}$', L('Tu as divisé $8$ par $2$.', 'You divided $8$ by $2$.', 'قسمت $8$ على $2$.'), 'calc'],
          ['$8{,}0\\,\\text{ms}$', L('Chaque oscillation dure $2{,}0\\,\\text{ms}$, pas $1$.', 'Each oscillation lasts $2.0\\,\\text{ms}$, not $1$.', 'كل تذبذب يدوم $2{,}0\\,\\text{ms}$ وليس $1$.'), 'calc'],
          [L('On ne peut pas savoir', 'We cannot know', 'لا يمكن المعرفة'), L('Faible amortissement : $T\\approx T_0$.', 'Weak damping: $T\\approx T_0$.', 'خمود ضعيف: $T\\approx T_0$.'), 'periode']],
          L('$T\\approx T_0$, donc $8\\times2{,}0$, soit $16\\,\\text{ms}$.', '$T\\approx T_0$, so $8\\times2.0$, that is $16\\,\\text{ms}$.', '$T\\approx T_0$ إذن $8\\times2{,}0$ أي $16\\,\\text{ms}$.'),
          [L('Que vaut $T$ quand l’amortissement est faible ?', 'What is $T$ when the damping is weak?', 'كم يساوي $T$ عندما يكون الخمود ضعيفا؟'), L('Multiplie ensuite.', 'Then multiply.', 'ثم اضرب.')],
          [[L('Approximation', 'Approximation', 'التقريب'), L('$T\\approx T_0$.', '$T\\approx T_0$.', '$T\\approx T_0$.')], [L('Durée', 'Time', 'المدة'), L('Nombre d’oscillations fois $T$.', 'Number of oscillations times $T$.', 'عدد التذبذبات في $T$.')]])],
      mastery: [
        q('o2-m1', 3, s2, L('Deux circuits ont les mêmes $L$ et $C$, avec $R_1=10\\,\\Omega$ et $R_2=50\\,\\Omega$ (tous deux pseudo-périodiques). Que vois-tu ?', 'Two circuits have the same $L$ and $C$, with $R_1=10\\,\\Omega$ and $R_2=50\\,\\Omega$ (both pseudo-periodic). What do you see?', 'لدارتين نفس $L$ و$C$ مع $R_1=10\\,\\Omega$ و$R_2=50\\,\\Omega$ (كلتاهما شبه دورية). ماذا تلاحظ؟'), L('Presque la même pseudo-période ; la deuxième s’amortit plus vite', 'Almost the same pseudo-period; the second is damped faster', 'تقريبا نفس شبه الدور؛ والثانية تخمد أسرع'), [
          [L('La même amplitude ; la deuxième oscille 5 fois plus vite', 'The same amplitude; the second oscillates 5 times faster', 'نفس الوسع؛ والثانية تتذبذب أسرع 5 مرات'), L('$R$ agit sur l’amplitude, pas sur le rythme.', '$R$ acts on the amplitude, not on the rhythm.', '$R$ تؤثر في الوسع وليس في الإيقاع.'), 'periode'],
          [L('Exactement la même courbe', 'Exactly the same curve', 'نفس المنحنى تماما'), L('Une résistance plus grande dissipe plus vite l’énergie.', 'A larger resistance loses energy faster.', 'مقاومة أكبر تبدد الطاقة أسرع.'), 'joule'],
          [L('La première s’amortit plus vite', 'The first is damped faster', 'الأولى تخمد أسرع'), L('C’est la plus petite résistance : elle freine moins.', 'It has the smaller resistance: it slows less.', 'لها أصغر مقاومة: تخمد أقل.'), 'joule']],
          L('$T\\approx T_0$ ne dépend que de $L$ et $C$. La perte $Ri^2$ augmente avec $R$.', '$T\\approx T_0$ depends only on $L$ and $C$. The loss $Ri^2$ grows with $R$.', '$T\\approx T_0$ يتعلق فقط بـ$L$ و$C$. والضياع $Ri^2$ يزداد مع $R$.'),
          [L('Sépare deux questions : le rythme et l’amplitude.', 'Separate two questions: rhythm and amplitude.', 'افصل بين سؤالين: الإيقاع والوسع.')], [[L('Rythme', 'Rhythm', 'الإيقاع'), L('De quoi dépend $T_0$ ?', 'What does $T_0$ depend on?', 'بماذا يتعلق $T_0$؟')], [L('Amplitude', 'Amplitude', 'الوسع'), L('Compare les pertes par effet Joule.', 'Compare the Joule losses.', 'قارن الضياع بمفعول جول.')]]),
        q('o2-m2', 3, s2, L('Entre $t=0$ et $t=0{,}024\\,\\text{s}$ on compte $4$ pseudo-périodes. Quelle est la fréquence ?', 'Between $t=0$ and $t=0.024\\,\\text{s}$ there are $4$ pseudo-periods. What is the frequency?', 'بين $t=0$ و$t=0{,}024\\,\\text{s}$ نعد $4$ أشباه أدوار. ما التردد؟'), '$\\approx167\\,\\text{Hz}$', [
          ['$\\approx42\\,\\text{Hz}$', L('C’est $\\frac1{0{,}024}$ : tu as oublié les $4$ oscillations.', 'That is $\\frac1{0.024}$: you forgot the $4$ oscillations.', 'هذا $\\frac1{0{,}024}$: نسيت التذبذبات $4$.'), 'calc'],
          ['$6\\,\\text{Hz}$', L('$6$ est la pseudo-période en ms.', '$6$ is the pseudo-period in ms.', '$6$ هو شبه الدور بـms.'), 'unite'],
          ['$\\approx0{,}17\\,\\text{Hz}$', L('$T$ doit être en secondes dans $\\frac1T$.', '$T$ must be in seconds in $\\frac1T$.', 'يجب أن يكون $T$ بالثواني في $\\frac1T$.'), 'unite']],
          L('$T=\\frac{0{,}024}4=6{,}0\\times10^{-3}\\,\\text{s}$ et $N=\\frac1T$ : $\\approx167\\,\\text{Hz}$.', '$T=\\frac{0.024}4=6.0\\times10^{-3}\\,\\text{s}$ and $N=\\frac1T$: $\\approx167\\,\\text{Hz}$.', '$T=\\frac{0{,}024}4=6{,}0\\times10^{-3}\\,\\text{s}$ و$N=\\frac1T$: $\\approx167\\,\\text{Hz}$.'),
          [L('Trouve d’abord $T$ en secondes.', 'First find $T$ in seconds.', 'أوجد أولا $T$ بالثواني.')], [[L('Pseudo-période', 'Pseudo-period', 'شبه الدور'), L('Durée totale divisée par $4$.', 'Total time divided by $4$.', 'المدة الكلية على $4$.')], [L('Fréquence', 'Frequency', 'التردد'), L('$N=\\frac1T$.', '$N=\\frac1T$.', '$N=\\frac1T$.')]])]
    }
  };
  review('o2', [
    ['definition', L('Pseudo-période $T$', 'Pseudo-period $T$', 'شبه الدور $T$'), L('Durée entre deux maximums successifs de même signe.', 'Time between two successive maxima of the same sign.', 'المدة بين قيمتين قصويين متتاليتين لهما نفس الإشارة.')],
    ['property', L('Faible amortissement', 'Weak damping', 'خمود ضعيف'), '$T\\approx T_0$'],
    ['pattern', L('Comment reconnaître le régime apériodique ?', 'How do you recognise the aperiodic regime?', 'كيف نتعرف على النظام اللادوري؟'), L('$u_C$ revient à $0$ sans changer de signe : aucune oscillation.', '$u_C$ goes back to $0$ without changing sign: no oscillation.', '$u_C$ يعود إلى $0$ دون تغيير الإشارة: لا تذبذب.')]], [
    ['definition', L('Nomme les trois régimes et dis quand ils apparaissent.', 'Name the three regimes and say when they appear.', 'سم الأنظمة الثلاثة ومتى تظهر.'), L('Périodique ($R=0$), pseudo-périodique ($R$ faible), apériodique ($R$ grande).', 'Periodic ($R=0$), pseudo-periodic (small $R$), aperiodic (large $R$).', 'دوري ($R=0$)، شبه دوري ($R$ صغيرة)، لا دوري ($R$ كبيرة).')],
    ['reasoning', L('Pourquoi mesurer plusieurs pseudo-périodes ?', 'Why measure several pseudo-periods?', 'لماذا نقيس عدة أشباه أدوار؟'), L('L’erreur de lecture est divisée par leur nombre.', 'The reading error is divided by their number.', 'ينقسم خطأ القراءة على عددها.')],
    ['reasoning', L('Que change une résistance plus grande ?', 'What does a larger resistance change?', 'ماذا تغير مقاومة أكبر؟'), L('L’amplitude baisse plus vite ; $T$ change très peu tant que l’amortissement est faible.', 'The amplitude drops faster; $T$ changes very little while the damping is weak.', 'يتناقص الوسع أسرع؛ و$T$ يتغير قليلا جدا ما دام الخمود ضعيفا.')]]);

  /* ───────── o3 · équation différentielle ───────── */
  const s3 = L('Établir et lire l’équation différentielle', 'Set up and read the differential equation', 'إثبات المعادلة التفاضلية وقراءتها');
  S.concepts.o3 = {
    sci: L(
R`<p>K est en (2). On choisit la convention récepteur pour tous les dipôles et $R=r+r'$.</p>
<ol><li><strong>Additivité des tensions :</strong> $u_L+u_R+u_C=0$, sans générateur dans la maille.</li><li><strong>Bobine et résistances :</strong> $L\frac{di}{dt}+Ri+u_C=0$, en regroupant $ri$ et $r'i$.</li><li><strong>Condensateur :</strong> $i=\frac{dq}{dt}=C\frac{du_C}{dt}$, donc $\frac{di}{dt}=C\frac{d^2u_C}{dt^2}$.</li><li><strong>On remplace, puis on divise par $LC$.</strong></li></ol>
<div class="su-key"><p><strong>Équation vérifiée par $u_C$ :</strong> $$\frac{d^2u_C}{dt^2}+\frac RL\frac{du_C}{dt}+\frac1{LC}u_C=0.$$</p><p>Avec $q=Cu_C$, la charge vérifie la même équation : $\frac{d^2q}{dt^2}+\frac RL\frac{dq}{dt}+\frac1{LC}q=0$.</p></div>
<p><strong>Lire les termes.</strong> $\frac RL\frac{du_C}{dt}$ est le terme d’<strong>amortissement</strong> : il disparaît si $R=0$. $\frac1{LC}$ fixe le rythme.</p>
<aside class="su-focus" data-kind="mistake"><p>La bobine réelle donne $L\frac{di}{dt}+ri$. Oublier $r$, c’est oublier une partie de l’amortissement.</p></aside>`,
R`<p>K is on (2). We use the receiver convention for every component and $R=r+r'$.</p>
<ol><li><strong>Addition of voltages:</strong> $u_L+u_R+u_C=0$, no generator in the loop.</li><li><strong>Coil and resistances:</strong> $L\frac{di}{dt}+Ri+u_C=0$, grouping $ri$ and $r'i$.</li><li><strong>Capacitor:</strong> $i=\frac{dq}{dt}=C\frac{du_C}{dt}$, so $\frac{di}{dt}=C\frac{d^2u_C}{dt^2}$.</li><li><strong>Substitute, then divide by $LC$.</strong></li></ol>
<div class="su-key"><p><strong>Equation satisfied by $u_C$:</strong> $$\frac{d^2u_C}{dt^2}+\frac RL\frac{du_C}{dt}+\frac1{LC}u_C=0.$$</p><p>With $q=Cu_C$, the charge satisfies the same equation: $\frac{d^2q}{dt^2}+\frac RL\frac{dq}{dt}+\frac1{LC}q=0$.</p></div>
<p><strong>Reading the terms.</strong> $\frac RL\frac{du_C}{dt}$ is the <strong>damping</strong> term: it disappears if $R=0$. $\frac1{LC}$ sets the rhythm.</p>
<aside class="su-focus" data-kind="mistake"><p>The real coil gives $L\frac{di}{dt}+ri$. Forgetting $r$ means forgetting part of the damping.</p></aside>`,
R`<p>K في (2). نعتمد اصطلاح مستقبل لكل ثنائيات القطب و$R=r+r'$.</p>
<ol><li><strong>إضافية التوترات:</strong> $u_L+u_R+u_C=0$ دون مولد في الحلقة.</li><li><strong>الوشيعة والمقاومات:</strong> $L\frac{di}{dt}+Ri+u_C=0$ بجمع $ri$ و$r'i$.</li><li><strong>المكثف:</strong> $i=\frac{dq}{dt}=C\frac{du_C}{dt}$ إذن $\frac{di}{dt}=C\frac{d^2u_C}{dt^2}$.</li><li><strong>نعوض ثم نقسم على $LC$.</strong></li></ol>
<div class="su-key"><p><strong>المعادلة التي يحققها $u_C$:</strong> $$\frac{d^2u_C}{dt^2}+\frac RL\frac{du_C}{dt}+\frac1{LC}u_C=0.$$</p><p>مع $q=Cu_C$ تحقق الشحنة نفس المعادلة: $\frac{d^2q}{dt^2}+\frac RL\frac{dq}{dt}+\frac1{LC}q=0$.</p></div>
<p><strong>قراءة الحدود.</strong> $\frac RL\frac{du_C}{dt}$ هو حد <strong>الخمود</strong>: يختفي إذا كان $R=0$. و$\frac1{LC}$ يحدد الإيقاع.</p>
<aside class="su-focus" data-kind="mistake"><p>الوشيعة الحقيقية تعطي $L\frac{di}{dt}+ri$. نسيان $r$ هو نسيان جزء من الخمود.</p></aside>`),
    child: L(
R`<p>Fais le tour de la boucle : chaque dipôle annonce sa tension. Sans pile, le total fait zéro.</p><p>Ensuite, on traduit tout dans une seule langue, celle de $u_C$. Le courant devient « vitesse de $u_C$ », et la bobine « accélération de $u_C$ ».</p>`,
R`<p>Walk around the loop: every component announces its voltage. With no battery, the total is zero.</p><p>Then translate everything into one language, that of $u_C$. The current becomes “speed of $u_C$”, and the coil “acceleration of $u_C$”.</p>`,
R`<p>قم بجولة في الحلقة: كل ثنائي قطب يعلن توتره. بدون عمود يكون المجموع صفرا.</p><p>ثم نترجم كل شيء إلى لغة واحدة هي لغة $u_C$. يصبح التيار «سرعة $u_C$» وتصبح الوشيعة «تسارع $u_C$».</p>`),
    alt: [alt('steps', R`<p>Rédaction type :</p><ol><li>« D’après la loi d’additivité des tensions… »</li><li>« Or, en convention récepteur, $u_L=L\frac{di}{dt}+ri$, $u_{r'}=r'i$ et $i=C\frac{du_C}{dt}$. »</li><li>« Donc $LC\frac{d^2u_C}{dt^2}+RC\frac{du_C}{dt}+u_C=0$. »</li><li>« On divise par $LC$. »</li></ol>`, R`<p>Model write-up:</p><ol><li>“By the law of addition of voltages…”</li><li>“In the receiver convention, $u_L=L\frac{di}{dt}+ri$, $u_{r'}=r'i$ and $i=C\frac{du_C}{dt}$.”</li><li>“So $LC\frac{d^2u_C}{dt^2}+RC\frac{du_C}{dt}+u_C=0$.”</li><li>“Divide by $LC$.”</li></ol>`, R`<p>تحرير نموذجي:</p><ol><li>«حسب قانون إضافية التوترات…»</li><li>«ولدينا في اصطلاح مستقبل $u_L=L\frac{di}{dt}+ri$ و$u_{r'}=r'i$ و$i=C\frac{du_C}{dt}$.»</li><li>«إذن $LC\frac{d^2u_C}{dt^2}+RC\frac{du_C}{dt}+u_C=0$.»</li><li>«نقسم على $LC$.»</li></ol>`)],
    stages: {
      understand: [
        q('o3-u1', 1, s3, L('K est en (2), convention récepteur. La loi d’additivité donne…', 'K is on (2), receiver convention. The law of addition of voltages gives…', 'K في (2) باصطلاح مستقبل. قانون إضافية التوترات يعطي…'), '$u_C+u_R+u_L=0$', [
          ['$u_C+u_R+u_L=E$', L('Le générateur n’est plus dans la maille.', 'The generator is no longer in the loop.', 'المولد لم يعد في الحلقة.'), 'libre'],
          ['$u_C=u_R+u_L$', L('Avec la même convention partout, les trois tensions s’ajoutent.', 'With the same convention everywhere, the three voltages add up.', 'بنفس الاصطلاح تجمع التوترات الثلاثة.'), 'maille'],
          ['$u_C+u_R=u_L$', L('Erreur de signe sur $u_L$.', 'Sign mistake on $u_L$.', 'خطأ في إشارة $u_L$.'), 'signe']],
          L('Une seule maille, aucun générateur : la somme des tensions est nulle.', 'One loop, no generator: the sum of the voltages is zero.', 'حلقة واحدة دون مولد: مجموع التوترات منعدم.')),
        q('o3-u2', 1, s3, L('Dans la branche du condensateur, $i$ s’écrit…', 'In the capacitor branch, $i$ is…', 'في فرع المكثف تكتب $i$…'), '$C\\frac{du_C}{dt}$', [
          ['$\\frac1C\\frac{du_C}{dt}$', L('$q=Cu_C$ : le $C$ multiplie.', '$q=Cu_C$: the $C$ multiplies.', '$q=Cu_C$: $C$ مضروبة.'), 'courant'],
          ['$\\frac{u_C}R$', L('Loi d’Ohm : elle ne s’applique pas au condensateur.', 'Ohm’s law: it does not apply to the capacitor.', 'قانون أوم لا ينطبق على المكثف.'), 'courant'],
          ['$L\\frac{du_C}{dt}$', L('$L$ concerne la bobine.', '$L$ is for the coil.', '$L$ تخص الوشيعة.'), 'courant']],
          L('$i=\\frac{dq}{dt}$ et $q=Cu_C$, donc $i=C\\frac{du_C}{dt}$.', '$i=\\frac{dq}{dt}$ and $q=Cu_C$, so $i=C\\frac{du_C}{dt}$.', '$i=\\frac{dq}{dt}$ و$q=Cu_C$ إذن $i=C\\frac{du_C}{dt}$.')),
        q('o3-u3', 1, s3, L('Quel terme de l’équation est responsable de l’amortissement ?', 'Which term of the equation causes the damping?', 'أي حد في المعادلة مسؤول عن الخمود؟'), '$\\frac RL\\frac{du_C}{dt}$', [
          ['$\\frac1{LC}u_C$', L('Ce terme fixe le rythme ; il reste même si $R=0$.', 'This term sets the rhythm; it stays even if $R=0$.', 'هذا الحد يحدد الإيقاع ويبقى حتى إذا كان $R=0$.'), 'eqd'],
          ['$\\frac{d^2u_C}{dt^2}$', L('Il vient de la bobine, qui ne dissipe rien.', 'It comes from the coil, which loses nothing.', 'يأتي من الوشيعة التي لا تبدد شيئا.'), 'eqd'],
          [L('Aucun', 'None', 'لا أحد'), L('L’équation contient bien $R$.', 'The equation does contain $R$.', 'المعادلة تتضمن فعلا $R$.'), 'joule']],
          L('C’est le seul terme qui contient $R$.', 'It is the only term that contains $R$.', 'إنه الحد الوحيد الذي يتضمن $R$.'))],
      apply: [
        q('o3-a1', 2, s3, L('Exprime $L\\frac{di}{dt}$ avec $u_C$.', 'Write $L\\frac{di}{dt}$ with $u_C$.', 'عبر عن $L\\frac{di}{dt}$ بدلالة $u_C$.'), '$LC\\frac{d^2u_C}{dt^2}$', [
          ['$LC\\frac{du_C}{dt}$', L('$i$ contient déjà une dérivée : il en faut une deuxième.', '$i$ already has one derivative: a second one is needed.', '$i$ تتضمن أصلا مشتقة: يجب مشتقة ثانية.'), 'eqd'],
          ['$\\frac LC\\frac{d^2u_C}{dt^2}$', L('$i=C\\frac{du_C}{dt}$ : le $C$ multiplie.', '$i=C\\frac{du_C}{dt}$: the $C$ multiplies.', '$i=C\\frac{du_C}{dt}$: $C$ مضروبة.'), 'courant'],
          ['$L\\frac{d^2u_C}{dt^2}$', L('Le facteur $C$ a disparu.', 'The factor $C$ is gone.', 'اختفى العامل $C$.'), 'calc']],
          L('$\\frac{di}{dt}=C\\frac{d^2u_C}{dt^2}$, donc $L\\frac{di}{dt}=LC\\frac{d^2u_C}{dt^2}$.', '$\\frac{di}{dt}=C\\frac{d^2u_C}{dt^2}$, so $L\\frac{di}{dt}=LC\\frac{d^2u_C}{dt^2}$.', '$\\frac{di}{dt}=C\\frac{d^2u_C}{dt^2}$ إذن $L\\frac{di}{dt}=LC\\frac{d^2u_C}{dt^2}$.'),
          [L('Pars de $i=C\\frac{du_C}{dt}$.', 'Start from $i=C\\frac{du_C}{dt}$.', 'انطلق من $i=C\\frac{du_C}{dt}$.'), L('Dérive une fois de plus.', 'Differentiate once more.', 'اشتق مرة أخرى.')],
          [[L('Dériver', 'Differentiate', 'الاشتقاق'), L('$C$ est constant : il reste devant.', '$C$ is constant: it stays in front.', '$C$ ثابتة: تبقى في الأمام.')], [L('Multiplier', 'Multiply', 'الضرب'), L('Multiplie $\\frac{di}{dt}$ par $L$.', 'Multiply $\\frac{di}{dt}$ by $L$.', 'اضرب $\\frac{di}{dt}$ في $L$.')]]),
        q('o3-a2', 2, s3, L('Quelle équation vérifie la charge $q(t)$ ?', 'Which equation does the charge $q(t)$ satisfy?', 'ما المعادلة التي تحققها الشحنة $q(t)$؟'), '$\\frac{d^2q}{dt^2}+\\frac RL\\frac{dq}{dt}+\\frac q{LC}=0$', [
          ['$\\frac{d^2q}{dt^2}+\\frac RL\\frac{dq}{dt}+\\frac qC=0$', L('Tu as divisé deux termes par $L$, mais pas le dernier.', 'You divided two terms by $L$, but not the last one.', 'قسمت حدين على $L$ ونسيت الأخير.'), 'calc'],
          ['$\\frac{d^2q}{dt^2}+\\frac LR\\frac{dq}{dt}+\\frac q{LC}=0$', L('Le coefficient est $\\frac RL$ : plus $R$ est grande, plus on amortit.', 'The coefficient is $\\frac RL$: the larger $R$, the stronger the damping.', 'المعامل هو $\\frac RL$: كلما كبرت $R$ زاد الخمود.'), 'eqd'],
          ['$\\frac{d^2q}{dt^2}+\\frac RL\\frac{dq}{dt}-\\frac q{LC}=0$', L('Tous les termes sont ajoutés dans la maille.', 'All the terms are added in the loop.', 'كل الحدود تجمع في الحلقة.'), 'signe']],
          L('$L\\frac{d^2q}{dt^2}+R\\frac{dq}{dt}+\\frac qC=0$ ; on divise par $L$ : $\\frac{d^2q}{dt^2}+\\frac RL\\frac{dq}{dt}+\\frac q{LC}=0$.', '$L\\frac{d^2q}{dt^2}+R\\frac{dq}{dt}+\\frac qC=0$; divide by $L$: $\\frac{d^2q}{dt^2}+\\frac RL\\frac{dq}{dt}+\\frac q{LC}=0$.', '$L\\frac{d^2q}{dt^2}+R\\frac{dq}{dt}+\\frac qC=0$؛ نقسم على $L$: $\\frac{d^2q}{dt^2}+\\frac RL\\frac{dq}{dt}+\\frac q{LC}=0$.'),
          [L('Écris chaque tension avec $q$.', 'Write each voltage with $q$.', 'اكتب كل توتر بدلالة $q$.'), L('$u_C=\\frac qC$ et $i=\\frac{dq}{dt}$.', '$u_C=\\frac qC$ and $i=\\frac{dq}{dt}$.', '$u_C=\\frac qC$ و$i=\\frac{dq}{dt}$.')],
          [[L('Maille', 'Loop', 'الحلقة'), L('$L\\frac{di}{dt}+Ri+u_C=0$.', '$L\\frac{di}{dt}+Ri+u_C=0$.', '$L\\frac{di}{dt}+Ri+u_C=0$.')], [L('Diviser', 'Divide', 'القسمة'), L('Divise <strong>les trois</strong> termes par $L$.', 'Divide <strong>all three</strong> terms by $L$.', 'اقسم الحدود <strong>الثلاثة</strong> على $L$.')]])],
      mastery: [
        q('o3-m1', 3, s3, L('$\\frac{d^2u_C}{dt^2}+100\\frac{du_C}{dt}+10^6u_C=0$ (SI) avec $L=0{,}50\\,\\text{H}$. Quelle est la résistance totale ?', '$\\frac{d^2u_C}{dt^2}+100\\frac{du_C}{dt}+10^6u_C=0$ (SI) with $L=0.50\\,\\text{H}$. What is the total resistance?', '$\\frac{d^2u_C}{dt^2}+100\\frac{du_C}{dt}+10^6u_C=0$ (SI) مع $L=0{,}50\\,\\text{H}$. ما المقاومة الكلية؟'), '$50\\,\\Omega$', [
          ['$200\\,\\Omega$', L('Tu as divisé $100$ par $L$ : $R=100\\times L$.', 'You divided $100$ by $L$: $R=100\\times L$.', 'قسمت $100$ على $L$: الصواب $R=100\\times L$.'), 'calc'],
          ['$100\\,\\Omega$', L('$100$ est $\\frac RL$, pas $R$.', '$100$ is $\\frac RL$, not $R$.', '$100$ هو $\\frac RL$ وليس $R$.'), 'eqd'],
          ['$5\\times10^{5}\\,\\Omega$', L('Tu as pris le dernier coefficient.', 'You took the last coefficient.', 'أخذت المعامل الأخير.'), 'eqd']],
          L('$\\frac RL=100\\,\\text{s}^{-1}$, donc $R=100\\times0{,}50=50\\,\\Omega$.', '$\\frac RL=100\\,\\text{s}^{-1}$, so $R=100\\times0.50=50\\,\\Omega$.', '$\\frac RL=100\\,\\text{s}^{-1}$ إذن $R=100\\times0{,}50=50\\,\\Omega$.'),
          [L('Compare terme à terme avec l’équation du cours.', 'Compare term by term with the equation of the lesson.', 'قارن حدا بحد مع معادلة الدرس.')], [[L('Identifier', 'Identify', 'المطابقة'), L('Le coefficient de $\\frac{du_C}{dt}$ est $\\frac RL$.', 'The coefficient of $\\frac{du_C}{dt}$ is $\\frac RL$.', 'معامل $\\frac{du_C}{dt}$ هو $\\frac RL$.')], [L('Isoler', 'Isolate', 'العزل'), L('Multiplie par $L$.', 'Multiply by $L$.', 'اضرب في $L$.')]]),
        q('o3-m2', 3, s3, L('Même équation, $L=0{,}50\\,\\text{H}$. Quelle est la capacité $C$ ?', 'Same equation, $L=0.50\\,\\text{H}$. What is the capacitance $C$?', 'نفس المعادلة و$L=0{,}50\\,\\text{H}$. ما السعة $C$؟'), '$2{,}0\\,\\mu\\text{F}$', [
          ['$0{,}50\\,\\mu\\text{F}$', L('Tu as multiplié par $L$ : $C=\\frac1{10^6L}$.', 'You multiplied by $L$: $C=\\frac1{10^6L}$.', 'ضربت في $L$: الصواب $C=\\frac1{10^6L}$.'), 'calc'],
          ['$1{,}0\\,\\mu\\text{F}$', L('Tu as oublié $L$.', 'You forgot $L$.', 'نسيت $L$.'), 'eqd'],
          ['$2{,}0\\,\\text{mF}$', L('$\\frac1{5\\times10^5}=2\\times10^{-6}$.', '$\\frac1{5\\times10^5}=2\\times10^{-6}$.', '$\\frac1{5\\times10^5}=2\\times10^{-6}$.'), 'unite']],
          L('$\\frac1{LC}=10^6$, donc $C=\\frac1{0{,}50\\times10^6}=2{,}0\\times10^{-6}\\,\\text{F}=2{,}0\\,\\mu\\text{F}$.', '$\\frac1{LC}=10^6$, so $C=\\frac1{0.50\\times10^6}$, that is $2{,}0\\,\\mu\\text{F}$.', '$\\frac1{LC}=10^6$ إذن $C=\\frac1{0{,}50\\times10^6}=2{,}0\\times10^{-6}\\,\\text{F}=2{,}0\\,\\mu\\text{F}$.'),
          [L('Quel coefficient contient $C$ ?', 'Which coefficient contains $C$?', 'أي معامل يتضمن $C$؟')], [[L('Identifier', 'Identify', 'المطابقة'), L('$\\frac1{LC}$ est devant $u_C$.', '$\\frac1{LC}$ is in front of $u_C$.', '$\\frac1{LC}$ أمام $u_C$.')], [L('Isoler', 'Isolate', 'العزل'), L('$C=\\frac1{L\\times10^6}$, puis convertis.', '$C=\\frac1{L\\times10^6}$, then convert.', '$C=\\frac1{L\\times10^6}$ ثم حول.')]])]
    }
  };
  review('o3', [
    ['property', L('Équation vérifiée par $u_C$ (RLC libre)', 'Equation for $u_C$ (free RLC)', 'معادلة $u_C$ (RLC حرة)'), '$\\frac{d^2u_C}{dt^2}+\\frac RL\\frac{du_C}{dt}+\\frac1{LC}u_C=0$'],
    ['definition', L('Le terme d’amortissement', 'The damping term', 'حد الخمود'), L('$\\frac RL\\frac{du_C}{dt}$, nul si $R=0$.', '$\\frac RL\\frac{du_C}{dt}$, zero if $R=0$.', '$\\frac RL\\frac{du_C}{dt}$ وينعدم إذا كان $R=0$.')],
    ['mistake', L('Tension d’une bobine réelle', 'Voltage of a real coil', 'توتر وشيعة حقيقية'), L('$L\\frac{di}{dt}+ri$, pas seulement $L\\frac{di}{dt}$.', '$L\\frac{di}{dt}+ri$, not only $L\\frac{di}{dt}$.', '$L\\frac{di}{dt}+ri$ وليس فقط $L\\frac{di}{dt}$.')]], [
    ['reasoning', L('Donne les quatre étapes pour établir l’équation en $u_C$.', 'Give the four steps to set up the equation for $u_C$.', 'أعط المراحل الأربع لإثبات معادلة $u_C$.'), L('Additivité des tensions ; loi de chaque dipôle ; $i=C\\frac{du_C}{dt}$ ; remplacer et diviser par $LC$.', 'Addition of voltages; law of each component; $i=C\\frac{du_C}{dt}$; substitute and divide by $LC$.', 'إضافية التوترات؛ قانون كل ثنائي قطب؛ $i=C\\frac{du_C}{dt}$؛ التعويض والقسمة على $LC$.')],
    ['relation', L('Écris l’équation vérifiée par $q$.', 'Write the equation for $q$.', 'اكتب معادلة $q$.'), '$\\frac{d^2q}{dt^2}+\\frac RL\\frac{dq}{dt}+\\frac1{LC}q=0$'],
    ['reasoning', L('Pourquoi le second membre est-il nul ?', 'Why is the right-hand side zero?', 'لماذا الطرف الثاني منعدم؟'), L('Il n’y a pas de générateur dans la maille.', 'There is no generator in the loop.', 'لا يوجد مولد في الحلقة.')]]);
})(window.SUITES);
