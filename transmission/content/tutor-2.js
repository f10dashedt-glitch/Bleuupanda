/* Transmission de puissance · "Je ne comprends pas" tutor help, part 2: t5–t9 (ratio, trains, output torque, gears).
   Uses the helpers defined in tutor-1.js. Hints and steps never quote the correct option. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const add = S.tutorAdd, G = S.tutorG;
  const M = {
    ratio: L(R`Méthode : $r=\frac{N_s}{N_e}$ (vitesses « sortie sur entrée ») $=\frac{Z_e}{Z_s}$ (dents « entrée sur sortie »). Puis $N_s=rN_e$. Contrôle : un réducteur ($r< 1$) donne une sortie plus lente.`, R`Method: $r=\frac{N_s}{N_e}$ (speeds “output over input”) $=\frac{Z_e}{Z_s}$ (teeth “input over output”). Then $N_s=rN_e$. Check: a reducer ($r< 1$) gives a slower output.`, R`الطريقة: $r=\frac{N_s}{N_e}$ (السرعات «خروج على دخول») $=\frac{Z_e}{Z_s}$ (الأسنان «دخول على خروج»). ثم $N_s=rN_e$. تحقق: المخفض ($r< 1$) يعطي خروجا أبطأ.`),
    train: L(R`Méthode : lister les roues menantes et menées, faire $\frac{\prod Z_{\text{menantes}}}{\prod Z_{\text{menées}}}$, puis compter les contacts extérieurs $n$ pour le signe $(-1)^n$. Une roue intermédiaire se simplifie.`, R`Method: list the driving and driven wheels, compute $\frac{\prod Z_{\text{driving}}}{\prod Z_{\text{driven}}}$, then count the external contacts $n$ for the sign $(-1)^n$. An idler wheel cancels out.`, R`الطريقة: نعد العجلات القائدة والمقودة، نحسب $\frac{\prod Z_{\text{القائدة}}}{\prod Z_{\text{المقودة}}}$، ثم نعد التماسات الخارجية $n$ للإشارة $(-1)^n$. العجلة الوسيطة تختزل.`),
    torque: L(R`Méthode : $C_s=\frac{\eta C_e}{r}$, ou $C_s=\frac{P_s}{\omega_s}$ avec $P_s=\eta P_e$. Contrôle : un réducteur augmente le couple, un multiplicateur le diminue, et $\eta$ fait toujours un peu baisser.`, R`Method: $C_s=\frac{\eta C_e}{r}$, or $C_s=\frac{P_s}{\omega_s}$ with $P_s=\eta P_e$. Check: a reducer increases torque, a multiplier reduces it, and $\eta$ always lowers it a little.`, R`الطريقة: $C_s=\frac{\eta C_e}{r}$ أو $C_s=\frac{P_s}{\omega_s}$ مع $P_s=\eta P_e$. تحقق: المخفض يزيد العزم والمضاعف ينقصه، و$\eta$ ينقصه دائما قليلا.`),
    gear: L(R`Méthode : tout part de $m$ et $Z$ : $d=mZ$, $p=\pi m$, $h_a=m$, $h_f=1{,}25m$, $d_a=d+2m$, $d_f=d-2{,}5m$. Deux roues n’engrènent qu’avec le même module.`, R`Method: everything starts from $m$ and $Z$: $d=mZ$, $p=\pi m$, $h_a=m$, $h_f=1.25m$, $d_a=d+2m$, $d_f=d-2.5m$. Two wheels mesh only with the same module.`, R`الطريقة: كل شيء ينطلق من $m$ و$Z$: $d=mZ$ و$p=\pi m$ و$h_a=m$ و$h_f=1{,}25m$ و$d_a=d+2m$ و$d_f=d-2{,}5m$. لا تتعاشق عجلتان إلا بنفس المعيار.`),
    entraxe: L(R`Méthode : extérieur $a=\frac{m(Z_1+Z_2)}{2}$, intérieur $a=\frac{m(Z_2-Z_1)}{2}$. Pour trouver les dents, remplacer $Z_1=rZ_2$ puis vérifier que les deux nombres sont entiers et redonnent $a$.`, R`Method: external $a=\frac{m(Z_1+Z_2)}{2}$, internal $a=\frac{m(Z_2-Z_1)}{2}$. To find the teeth, substitute $Z_1=rZ_2$, then check both numbers are whole and give back $a$.`, R`الطريقة: خارجي $a=\frac{m(Z_1+Z_2)}{2}$، داخلي $a=\frac{m(Z_2-Z_1)}{2}$. لإيجاد الأسنان نعوض $Z_1=rZ_2$ ثم نتحقق من أن العددين صحيحان ويعطيان $a$.`)
  };

  /* ───── t5 ───── */
  add('t5-u2',
    [L('Pour les dents : entrée sur sortie.', 'For teeth: input over output.', 'بالنسبة للأسنان: دخول على خروج.'),
     L('Compare ensuite $r$ à $1$.', 'Then compare $r$ with $1$.', 'ثم قارن $r$ بـ $1$.')],
    [[G.calc, L('$r=\\frac{Z_e}{Z_s}=\\frac{20}{60}$.', '$r=\\frac{Z_e}{Z_s}=\\frac{20}{60}$.', '$r=\\frac{Z_e}{Z_s}=\\frac{20}{60}$.'),
      L('Ce nombre est-il plus petit ou plus grand que $1$ ?', 'Is this number smaller or larger than $1$?', 'هل هذا العدد أصغر أم أكبر من $1$؟'), L('Plus petit.', 'Smaller.', 'أصغر.')],
     [G.concl, L('$r< 1$ : la sortie tourne moins vite que l’entrée. Nomme ce type de transmission.', '$r< 1$: the output turns more slowly than the input. Name this type of transmission.', '$r< 1$: الخروج يدور أبطأ من الدخول. سم هذا النوع من النقل.')]],
    M.ratio);
  add('t5-u3',
    [L('$N_s=rN_e$ avec $r=2$.', '$N_s=rN_e$ with $r=2$.', '$N_s=rN_e$ مع $r=2$.'),
     L('Le rapport agit-il sur la puissance ?', 'Does the ratio act on power?', 'هل تؤثر النسبة على القدرة؟')],
    [[G.calc, L('$N_s=2N_e$ : la sortie va deux fois plus vite.', '$N_s=2N_e$: the output goes twice as fast.', '$N_s=2N_e$: الخروج أسرع بمرتين.'),
      L('Et le couple, d’après $C_s=\\frac{\\eta C_e}{r}$ ?', 'And the torque, from $C_s=\\frac{\\eta C_e}{r}$?', 'والعزم حسب $C_s=\\frac{\\eta C_e}{r}$؟'), L('Il est divisé par $2$ (environ).', 'It is divided by $2$ (roughly).', 'يقسم على $2$ (تقريبا).')],
     [G.concl, L('Choisis la proposition qui parle de vitesse, pas de puissance ni de couple augmentés.', 'Choose the option about speed, not about increased power or torque.', 'اختر الاقتراح الذي يتحدث عن السرعة وليس عن زيادة القدرة أو العزم.')]],
    M.ratio);
  add('t5-a1',
    [L('$N_s=r\\,N_e$.', '$N_s=r\\,N_e$.', '$N_s=r\\,N_e$.'),
     L('Un réducteur ralentit.', 'A reducer slows down.', 'المخفض يبطئ.')],
    [[G.calc, L('Multiplie $1500$ par $\\frac15$, c’est-à-dire divise par $5$.', 'Multiply $1500$ by $\\frac15$, that is divide by $5$.', 'اضرب $1500$ في $\\frac15$ أي اقسم على $5$.'),
      L('Le résultat est-il en tr/min ou en rad/s ?', 'Is the result in rpm or in rad/s?', 'هل النتيجة بـ tr/min أم بـ rad/s؟'), L('En tr/min, comme $N_e$.', 'In rpm, like $N_e$.', 'بـ tr/min مثل $N_e$.')]],
    M.ratio);
  add('t5-a2',
    [L('$r=\\frac{Z_e}{Z_s}$ : isole $Z_s$.', '$r=\\frac{Z_e}{Z_s}$: isolate $Z_s$.', '$r=\\frac{Z_e}{Z_s}$: اعزل $Z_s$.'),
     L('La roue menée d’un réducteur a plus de dents que le pignon.', 'The driven wheel of a reducer has more teeth than the pinion.', 'العجلة المقودة في المخفض لها أسنان أكثر من الترس.')],
    [[G.form, L('$Z_s=\\frac{Z_e}{r}$.', '$Z_s=\\frac{Z_e}{r}$.', '$Z_s=\\frac{Z_e}{r}$.'),
      L('Que vaut $\\frac{1}{0{,}3}$ exactement ?', 'What is $\\frac{1}{0.3}$ exactly?', 'كم يساوي $\\frac{1}{0{,}3}$ بالضبط؟'), L('$\\frac{10}{3}$, pas $3$.', '$\\frac{10}{3}$, not $3$.', '$\\frac{10}{3}$ وليس $3$.')],
     [G.calc, L('Calcule $\\frac{18}{0{,}3}$ et vérifie que c’est un entier.', 'Compute $\\frac{18}{0.3}$ and check it is a whole number.', 'احسب $\\frac{18}{0{,}3}$ وتحقق من أنه عدد صحيح.')]],
    M.ratio);
  add('t5-m1',
    [L('Pour des poulies, $r=\\frac{D_e}{D_s}$.', 'For pulleys, $r=\\frac{D_e}{D_s}$.', 'بالنسبة للبكرات $r=\\frac{D_e}{D_s}$.'),
     L('La courroie a la même vitesse linéaire sur les deux poulies.', 'The belt has the same linear speed on both pulleys.', 'للسير نفس السرعة الخطية على البكرتين.')],
    [[G.calc, L('$r=\\frac{100}{250}=0{,}4$.', '$r=\\frac{100}{250}=0.4$.', '$r=\\frac{100}{250}=0{,}4$.'),
      L('La grande poulie tourne-t-elle plus vite ou moins vite ?', 'Does the large pulley turn faster or slower?', 'هل البكرة الكبيرة تدور أسرع أم أبطأ؟'), L('Moins vite.', 'Slower.', 'أبطأ.')],
     [G.calc, L('$N_s=0{,}4\\times1450$.', '$N_s=0.4\\times1450$.', '$N_s=0{,}4\\times1450$.')]],
    M.ratio);
  add('t5-m2',
    [L('Calcule d’abord $r$ avec les vitesses.', 'First compute $r$ from the speeds.', 'احسب أولا $r$ بالسرعات.'),
     L('Puis $Z_e=r\\,Z_s$.', 'Then $Z_e=r\\,Z_s$.', 'ثم $Z_e=r\\,Z_s$.')],
    [[G.calc, L('$r=\\frac{N_s}{N_e}=\\frac{400}{1200}$.', '$r=\\frac{N_s}{N_e}=\\frac{400}{1200}$.', '$r=\\frac{N_s}{N_e}=\\frac{400}{1200}$.'),
      L('Simplifie cette fraction.', 'Simplify this fraction.', 'بسط هذا الكسر.'), L('$\\frac13$.', '$\\frac13$.', '$\\frac13$.')],
     [G.calc, L('Multiplie $60$ par cette valeur.', 'Multiply $60$ by this value.', 'اضرب $60$ في هذه القيمة.')]],
    M.ratio);

  /* ───── t6 ───── */
  add('t6-u2',
    [L('Deux étages en série : les rapports se multiplient.', 'Two stages in series: ratios multiply.', 'طابقان على التوالي: النسب تضرب.'),
     L('Deux réductions donnent une réduction encore plus forte.', 'Two reductions give an even stronger reduction.', 'تخفيضان يعطيان تخفيضا أقوى.')],
    [[G.calc, L('Multiplie $\\frac12$ par $\\frac13$ : numérateurs entre eux, dénominateurs entre eux.', 'Multiply $\\frac12$ by $\\frac13$: numerators together, denominators together.', 'اضرب $\\frac12$ في $\\frac13$: البسطان معا والمقامان معا.'),
      L('Le résultat est-il plus petit que $\\frac13$ ?', 'Is the result smaller than $\\frac13$?', 'هل النتيجة أصغر من $\\frac13$؟'), L('Oui.', 'Yes.', 'نعم.')]],
    M.train);
  add('t6-u3',
    [L('Chaque contact extérieur inverse le sens.', 'Each external contact reverses the direction.', 'كل تماس خارجي يعكس الاتجاه.'),
     L('Que donnent deux inversions successives ?', 'What do two successive reversals give?', 'ماذا يعطي انعكاسان متتاليان؟')],
    [[G.calc, L('$(-1)^2=+1$.', '$(-1)^2=+1$.', '$(-1)^2=+1$.'),
      L('Un signe $+$ signifie quoi pour le sens ?', 'What does a $+$ sign mean for the direction?', 'ماذا تعني الإشارة $+$ بالنسبة للاتجاه؟'), L('Le sens de sortie est celui de l’entrée.', 'The output direction matches the input.', 'اتجاه الخروج هو اتجاه الدخول.')]],
    M.train);
  add('t6-a1',
    [L('Menantes : $Z_1$ et $Z_3$. Menées : $Z_2$ et $Z_4$.', 'Driving: $Z_1$ and $Z_3$. Driven: $Z_2$ and $Z_4$.', 'القائدة: $Z_1$ و$Z_3$. المقودة: $Z_2$ و$Z_4$.'),
     L('$r_g=\\frac{Z_1Z_3}{Z_2Z_4}$, puis $N_s=r_gN_e$.', '$r_g=\\frac{Z_1Z_3}{Z_2Z_4}$, then $N_s=r_gN_e$.', '$r_g=\\frac{Z_1Z_3}{Z_2Z_4}$ ثم $N_s=r_gN_e$.')],
    [[G.calc, L('$\\frac{20\\times15}{40\\times45}=\\frac{300}{1800}$.', '$\\frac{20\\times15}{40\\times45}=\\frac{300}{1800}$.', '$\\frac{20\\times15}{40\\times45}=\\frac{300}{1800}$.'),
      L('Simplifie.', 'Simplify.', 'بسط.'), L('$\\frac16$.', '$\\frac16$.', '$\\frac16$.')],
     [G.calc, L('Divise $1200$ par $6$.', 'Divide $1200$ by $6$.', 'اقسم $1200$ على $6$.')]],
    M.train);
  add('t6-a2',
    [L('Compte les contacts extérieurs : ici $3$.', 'Count the external contacts: here $3$.', 'عد التماسات الخارجية: هنا $3$.'),
     L('Le signe ne change pas la valeur $\\frac{1}{24}$.', 'The sign does not change the value $\\frac{1}{24}$.', 'الإشارة لا تغير القيمة $\\frac{1}{24}$.')],
    [[G.calc, L('$(-1)^3=-1$.', '$(-1)^3=-1$.', '$(-1)^3=-1$.'),
      L('Que signifie un $r_g$ négatif ?', 'What does a negative $r_g$ mean?', 'ماذا تعني $r_g$ سالبة؟'), L('La sortie tourne dans l’autre sens.', 'The output turns the other way.', 'الخروج يدور في الاتجاه الآخر.')]],
    M.train);
  add('t6-m1',
    [L('$Z_2$ est menée par $Z_1$ puis menante pour $Z_3$.', '$Z_2$ is driven by $Z_1$ then drives $Z_3$.', '$Z_2$ مقودة من $Z_1$ ثم قائدة لـ $Z_3$.'),
     L('Écris la fraction complète avant de simplifier.', 'Write the full fraction before simplifying.', 'اكتب الكسر كاملا قبل التبسيط.')],
    [[G.form, L('$r_g=(-1)^n\\frac{Z_1\\times Z_2}{Z_2\\times Z_3}$.', '$r_g=(-1)^n\\frac{Z_1\\times Z_2}{Z_2\\times Z_3}$.', '$r_g=(-1)^n\\frac{Z_1\\times Z_2}{Z_2\\times Z_3}$.'),
      L('Combien y a-t-il de contacts extérieurs ?', 'How many external contacts are there?', 'كم عدد التماسات الخارجية؟'), L('Deux : $Z_1/Z_2$ et $Z_2/Z_3$.', 'Two: $Z_1/Z_2$ and $Z_2/Z_3$.', 'اثنان: $Z_1/Z_2$ و$Z_2/Z_3$.')],
     [G.calc, L('Simplifie par $Z_2$, puis applique le signe.', 'Cancel $Z_2$, then apply the sign.', 'اختزل $Z_2$ ثم طبق الإشارة.')]],
    M.train);
  add('t6-m2',
    [L('Seul l’étage 1 est un contact extérieur.', 'Only stage 1 is an external contact.', 'الطابق 1 وحده تماس خارجي.'),
     L('Menantes : $Z_1$ et $Z_3$ ; menées : $Z_2$ et $Z_4$.', 'Driving: $Z_1$ and $Z_3$; driven: $Z_2$ and $Z_4$.', 'القائدة: $Z_1$ و$Z_3$؛ المقودة: $Z_2$ و$Z_4$.')],
    [[G.calc, L('$\\frac{20\\times15}{60\\times45}=\\frac{300}{2700}$.', '$\\frac{20\\times15}{60\\times45}=\\frac{300}{2700}$.', '$\\frac{20\\times15}{60\\times45}=\\frac{300}{2700}$.'),
      L('Quelle est la valeur de $n$ ?', 'What is the value of $n$?', 'ما قيمة $n$؟'), L('$n=1$.', '$n=1$.', '$n=1$.')],
     [G.concl, L('Simplifie la fraction et applique $(-1)^1$.', 'Simplify the fraction and apply $(-1)^1$.', 'بسط الكسر وطبق $(-1)^1$.')]],
    M.train);

  /* ───── t7 ───── */
  add('t7-u2',
    [L('$C_s=\\frac{\\eta C_e}{r}$ avec $\\eta=1$.', '$C_s=\\frac{\\eta C_e}{r}$ with $\\eta=1$.', '$C_s=\\frac{\\eta C_e}{r}$ مع $\\eta=1$.'),
     L('Diviser par $\\frac14$, c’est multiplier par $4$.', 'Dividing by $\\frac14$ is multiplying by $4$.', 'القسمة على $\\frac14$ هي الضرب في $4$.')],
    [[G.calc, L('$C_s=10\\times4$.', '$C_s=10\\times4$.', '$C_s=10\\times4$.'),
      L('Le couple de sortie est-il plus grand que $C_e$ ?', 'Is the output torque larger than $C_e$?', 'هل عزم الخروج أكبر من $C_e$؟'), L('Oui, c’est un réducteur.', 'Yes, it is a reducer.', 'نعم، إنه مخفض.')]],
    M.torque);
  add('t7-u3',
    [L('Un réducteur a $r< 1$.', 'A reducer has $r< 1$.', 'المخفض له $r< 1$.'),
     L('Regarde $\\omega_s=r\\omega_e$ puis $C_s=\\frac{\\eta C_e}{r}$.', 'Look at $\\omega_s=r\\omega_e$ then $C_s=\\frac{\\eta C_e}{r}$.', 'انظر إلى $\\omega_s=r\\omega_e$ ثم $C_s=\\frac{\\eta C_e}{r}$.')],
    [[G.form, L('Avec $r< 1$ : $\\omega_s< \\omega_e$.', 'With $r< 1$: $\\omega_s< \\omega_e$.', 'مع $r< 1$: $\\omega_s< \\omega_e$.'),
      L('Et $\\frac{1}{r}$ ?', 'And $\\frac{1}{r}$?', 'و$\\frac{1}{r}$؟'), L('Plus grand que $1$.', 'Greater than $1$.', 'أكبر من $1$.')],
     [G.concl, L('La puissance ne peut pas augmenter : élimine les propositions qui l’affirment.', 'Power cannot increase: rule out the options that claim it does.', 'القدرة لا يمكن أن تزيد: استبعد الاقتراحات التي تقول ذلك.')]],
    M.torque);
  add('t7-a1',
    [L('$C_s=\\frac{\\eta C_e}{r}$.', '$C_s=\\frac{\\eta C_e}{r}$.', '$C_s=\\frac{\\eta C_e}{r}$.'),
     L('Diviser par $\\frac15$ revient à multiplier par $5$.', 'Dividing by $\\frac15$ means multiplying by $5$.', 'القسمة على $\\frac15$ تعني الضرب في $5$.')],
    [[G.calc, L('Couple idéal : $8\\times5=40$ N·m.', 'Ideal torque: $8\\times5=40$ N·m.', 'العزم المثالي: $8\\times5=40$ N·m.'),
      L('Le rendement augmente-t-il ou diminue-t-il ce couple ?', 'Does the efficiency raise or lower this torque?', 'هل المردود يزيد هذا العزم أم ينقصه؟'), L('Il le diminue.', 'It lowers it.', 'ينقصه.')],
     [G.calc, L('Multiplie le couple idéal par $0{,}9$.', 'Multiply the ideal torque by $0.9$.', 'اضرب العزم المثالي في $0{,}9$.')]],
    M.torque);
  add('t7-a2',
    [L('Ici on connaît $\\omega_s$ : passe par les puissances.', 'Here $\\omega_s$ is known: go through the powers.', 'هنا نعرف $\\omega_s$: نمر عبر القدرات.'),
     L('$C_s=\\frac{P_s}{\\omega_s}$ avec $P_s=\\eta P_e$.', '$C_s=\\frac{P_s}{\\omega_s}$ with $P_s=\\eta P_e$.', '$C_s=\\frac{P_s}{\\omega_s}$ مع $P_s=\\eta P_e$.')],
    [[G.calc, L('$P_s=0{,}85\\times2000$.', '$P_s=0.85\\times2000$.', '$P_s=0{,}85\\times2000$.'),
      L('Que vaut $P_s$ ?', 'What is $P_s$?', 'كم تساوي $P_s$؟'), L('$1700$ W.', '$1700$ W.', '$1700$ W.')],
     [G.calc, L('Divise $P_s$ par $17$.', 'Divide $P_s$ by $17$.', 'اقسم $P_s$ على $17$.')]],
    M.torque);
  add('t7-m1',
    [L('Isole $r$ dans $C_s=\\frac{\\eta C_e}{r}$.', 'Isolate $r$ in $C_s=\\frac{\\eta C_e}{r}$.', 'اعزل $r$ في $C_s=\\frac{\\eta C_e}{r}$.'),
     L('Il faut réduire davantage pour compenser les pertes.', 'You must reduce more to make up for the losses.', 'يجب التخفيض أكثر لتعويض الضياعات.')],
    [[G.form, L('$r=\\frac{\\eta C_e}{C_s}$.', '$r=\\frac{\\eta C_e}{C_s}$.', '$r=\\frac{\\eta C_e}{C_s}$.'),
      L('Que vaut $\\eta C_e$ ?', 'What is $\\eta C_e$?', 'كم يساوي $\\eta C_e$؟'), L('$0{,}8\\times5=4$ N·m.', '$0.8\\times5=4$ N·m.', '$0{,}8\\times5=4$ N·m.')],
     [G.calc, L('Divise $4$ par $60$ et simplifie.', 'Divide $4$ by $60$ and simplify.', 'اقسم $4$ على $60$ وبسط.')]],
    M.torque);
  add('t7-m2',
    [L('La formule est la même pour un multiplicateur, avec $r>1$.', 'The formula is the same for a multiplier, with $r>1$.', 'الصيغة نفسها للمضاعف مع $r>1$.'),
     L('Plus de vitesse, donc moins de couple.', 'More speed, so less torque.', 'سرعة أكبر إذن عزم أقل.')],
    [[G.calc, L('$\\eta C_e=0{,}9\\times30=27$ N·m.', '$\\eta C_e=0.9\\times30=27$ N·m.', '$\\eta C_e=0{,}9\\times30=27$ N·m.'),
      L('Par quoi faut-il diviser ?', 'What must you divide by?', 'على ماذا يجب القسمة؟'), L('Par $r=3$.', 'By $r=3$.', 'على $r=3$.')]],
    M.torque);

  /* ───── t8 ───── */
  add('t8-u2',
    [L('$d=m\\times Z$.', '$d=m\\times Z$.', '$d=m\\times Z$.'),
     L('Le résultat est en mm, comme le module.', 'The result is in mm, like the module.', 'النتيجة بـ mm مثل المعيار.')],
    [[G.calc, L('Multiplie $2$ par $30$.', 'Multiply $2$ by $30$.', 'اضرب $2$ في $30$.'),
      L('Est-ce le diamètre de tête ?', 'Is it the tip diameter?', 'هل هو قطر الرأس؟'), L('Non, le diamètre primitif ; la tête ajoute $2m$.', 'No, the pitch diameter; the tip adds $2m$.', 'لا، القطر الابتدائي؛ الرأس يضيف $2m$.')]],
    M.gear);
  add('t8-u3',
    [L('Le pas est $p=\\pi m$.', 'The pitch is $p=\\pi m$.', 'الخطوة $p=\\pi m$.'),
     L('C’est le périmètre $\\pi mZ$ partagé entre $Z$ dents.', 'It is the circumference $\\pi mZ$ shared among $Z$ teeth.', 'إنه المحيط $\\pi mZ$ مقسوما على $Z$ سنا.')],
    [[G.calc, L('Multiplie $\\pi$ par $3$.', 'Multiply $\\pi$ by $3$.', 'اضرب $\\pi$ في $3$.'),
      L('Arrondi au centième ?', 'Rounded to hundredths?', 'مقربا إلى جزء من مائة؟'), L('$\\pi\\times3\\approx9{,}42$.', '$\\pi\\times3\\approx9.42$.', '$\\pi\\times3\\approx9{,}42$.')]],
    M.gear);
  add('t8-a1',
    [L('Calcule d’abord le diamètre primitif.', 'First compute the pitch diameter.', 'احسب أولا القطر الابتدائي.'),
     L('Il y a une saillie de chaque côté.', 'There is an addendum on each side.', 'هناك بروز من كل جهة.')],
    [[G.calc, L('$d=2{,}5\\times40=100$ mm.', '$d=2.5\\times40=100$ mm.', '$d=2{,}5\\times40=100$ mm.'),
      L('Combien vaut $2m$ ?', 'What is $2m$?', 'كم يساوي $2m$؟'), L('$5$ mm.', '$5$ mm.', '$5$ mm.')],
     [G.calc, L('Ajoute $2m$ à $d$.', 'Add $2m$ to $d$.', 'أضف $2m$ إلى $d$.')]],
    M.gear);
  add('t8-a2',
    [L('Hauteur = saillie + creux.', 'Height = addendum + dedendum.', 'الارتفاع = البروز + التجويف.'),
     L('$h_a=m$ et $h_f=1{,}25m$.', '$h_a=m$ and $h_f=1.25m$.', '$h_a=m$ و$h_f=1{,}25m$.')],
    [[G.form, L('$h=m+1{,}25m=2{,}25m$.', '$h=m+1.25m=2.25m$.', '$h=m+1{,}25m=2{,}25m$.'),
      L('Que valent $h_a$ et $h_f$ pour $m=4$ ?', 'What are $h_a$ and $h_f$ for $m=4$?', 'كم يساوي $h_a$ و$h_f$ من أجل $m=4$؟'), L('$4$ mm et $5$ mm.', '$4$ mm and $5$ mm.', '$4$ mm و$5$ mm.')],
     [G.calc, L('Additionne-les.', 'Add them.', 'اجمعهما.')]],
    M.gear);
  add('t8-m1',
    [L('Exprime $d_a$ en fonction de $m$ seulement.', 'Express $d_a$ in terms of $m$ only.', 'عبر عن $d_a$ بدلالة $m$ فقط.'),
     L('$d_a=mZ+2m$ : mets $m$ en facteur.', '$d_a=mZ+2m$: factor out $m$.', '$d_a=mZ+2m$: أخرج $m$ عاملا مشتركا.')],
    [[G.form, L('$d_a=m(Z+2)=22m$.', '$d_a=m(Z+2)=22m$.', '$d_a=m(Z+2)=22m$.'),
      L('Quelle équation obtient-on ?', 'Which equation do you get?', 'أي معادلة نحصل عليها؟'), L('$22m=88$.', '$22m=88$.', '$22m=88$.')],
     [G.check, L('Vérifie : avec ton module, $mZ+2m$ doit redonner $88$ mm.', 'Check: with your module, $mZ+2m$ must give back $88$ mm.', 'تحقق: بمعيارك يجب أن تعطي $mZ+2m$ القيمة $88$ mm.')]],
    M.gear);
  add('t8-m2',
    [L('Une seule condition pour engrener.', 'There is only one condition for meshing.', 'هناك شرط واحد للتعاشق.'),
     L('Le diamètre et le nombre de dents peuvent être différents.', 'The diameter and number of teeth can differ.', 'القطر وعدد الأسنان يمكن أن يختلفا.')],
    [[G.idf, L('Relève le module de chaque roue proposée.', 'Note the module of each proposed wheel.', 'سجل معيار كل عجلة مقترحة.'),
      L('Quel module doit avoir la roue ?', 'What module must the wheel have?', 'أي معيار يجب أن يكون للعجلة؟'), L('Le même que le pignon : $2$ mm.', 'The same as the pinion: $2$ mm.', 'نفس معيار الترس: $2$ mm.')],
     [G.concl, L('Méfie-toi des roues qui ont « le même diamètre » : ce n’est pas le critère.', 'Beware of wheels with “the same diameter”: that is not the criterion.', 'احذر من العجلات التي لها «نفس القطر»: ليس هذا هو المعيار.')]],
    M.gear);

  /* ───── t9 ───── */
  add('t9-u2',
    [L('Contact extérieur : somme des rayons primitifs.', 'External contact: sum of the pitch radii.', 'تماس خارجي: مجموع الشعاعين الابتدائيين.'),
     L('$a=\\frac{m(Z_1+Z_2)}{2}$.', '$a=\\frac{m(Z_1+Z_2)}{2}$.', '$a=\\frac{m(Z_1+Z_2)}{2}$.')],
    [[G.calc, L('$d_1=40$ mm et $d_2=100$ mm.', '$d_1=40$ mm and $d_2=100$ mm.', '$d_1=40$ mm و$d_2=100$ mm.'),
      L('Que vaut $\\frac{d_1+d_2}{2}$ ?', 'What is $\\frac{d_1+d_2}{2}$?', 'كم يساوي $\\frac{d_1+d_2}{2}$؟'), L('La moitié de $140$.', 'Half of $140$.', 'نصف $140$.')]],
    M.entraxe);
  add('t9-u3',
    [L('Contact intérieur : différence des rayons primitifs.', 'Internal contact: difference of the pitch radii.', 'تماس داخلي: فرق الشعاعين الابتدائيين.'),
     L('$a=\\frac{m(Z_2-Z_1)}{2}$.', '$a=\\frac{m(Z_2-Z_1)}{2}$.', '$a=\\frac{m(Z_2-Z_1)}{2}$.')],
    [[G.calc, L('Rayons : $\\frac{2\\times60}{2}=60$ mm et $\\frac{2\\times20}{2}=20$ mm.', 'Radii: $\\frac{2\\times60}{2}=60$ mm and $\\frac{2\\times20}{2}=20$ mm.', 'الشعاعان: $\\frac{2\\times60}{2}=60$ mm و$\\frac{2\\times20}{2}=20$ mm.'),
      L('Faut-il les additionner ou les soustraire ?', 'Should they be added or subtracted?', 'هل نجمعهما أم نطرحهما؟'), L('Les soustraire.', 'Subtract them.', 'نطرحهما.')]],
    M.entraxe);
  add('t9-a1',
    [L('Remplace $Z_1=rZ_2$ dans $2a=m(Z_1+Z_2)$.', 'Substitute $Z_1=rZ_2$ into $2a=m(Z_1+Z_2)$.', 'عوض $Z_1=rZ_2$ في $2a=m(Z_1+Z_2)$.'),
     L('Tu obtiens $Z_2=\\frac{2a}{m(1+r)}$.', 'You get $Z_2=\\frac{2a}{m(1+r)}$.', 'تحصل على $Z_2=\\frac{2a}{m(1+r)}$.')],
    [[G.calc, L('$2a=180$ et $m(1+r)=2\\times1{,}5=3$.', '$2a=180$ and $m(1+r)=2\\times1.5=3$.', '$2a=180$ و$m(1+r)=2\\times1{,}5=3$.'),
      L('Que vaut $Z_2$ ?', 'What is $Z_2$?', 'كم يساوي $Z_2$؟'), L('$\\frac{180}{3}$.', '$\\frac{180}{3}$.', '$\\frac{180}{3}$.')],
     [G.check, L('Calcule $Z_1=rZ_2$, puis vérifie que $\\frac{m(Z_1+Z_2)}{2}=90$ mm.', 'Compute $Z_1=rZ_2$, then check that $\\frac{m(Z_1+Z_2)}{2}=90$ mm.', 'احسب $Z_1=rZ_2$ ثم تحقق من أن $\\frac{m(Z_1+Z_2)}{2}=90$ mm.')]],
    M.entraxe);
  add('t9-a2',
    [L('Contact intérieur : $Z_2=\\frac{2a}{m(1-r)}$.', 'Internal contact: $Z_2=\\frac{2a}{m(1-r)}$.', 'تماس داخلي: $Z_2=\\frac{2a}{m(1-r)}$.'),
     L('La couronne a plus de dents que le pignon.', 'The ring gear has more teeth than the pinion.', 'التاج له أسنان أكثر من الترس.')],
    [[G.calc, L('$2a=60$ et $m(1-r)=2\\times\\frac23=\\frac43$.', '$2a=60$ and $m(1-r)=2\\times\\frac23=\\frac43$.', '$2a=60$ و$m(1-r)=2\\times\\frac23=\\frac43$.'),
      L('Diviser par $\\frac43$, c’est multiplier par ?', 'Dividing by $\\frac43$ means multiplying by?', 'القسمة على $\\frac43$ هي الضرب في؟'), L('$\\frac34$.', '$\\frac34$.', '$\\frac34$.')],
     [G.check, L('Trouve $Z_1=\\frac{Z_2}{3}$ et vérifie $\\frac{m(Z_2-Z_1)}{2}=30$ mm.', 'Find $Z_1=\\frac{Z_2}{3}$ and check $\\frac{m(Z_2-Z_1)}{2}=30$ mm.', 'أوجد $Z_1=\\frac{Z_2}{3}$ وتحقق من $\\frac{m(Z_2-Z_1)}{2}=30$ mm.')]],
    M.entraxe);
  add('t9-m1',
    [L('Calcule $Z_2$ avec la formule du contact extérieur.', 'Compute $Z_2$ with the external-contact formula.', 'احسب $Z_2$ بصيغة التماس الخارجي.'),
     L('Un nombre de dents doit être entier.', 'A number of teeth must be whole.', 'عدد الأسنان يجب أن يكون صحيحا.')],
    [[G.calc, L('$Z_2=\\frac{200}{3\\times1{,}5}=\\frac{200}{4{,}5}$.', '$Z_2=\\frac{200}{3\\times1.5}=\\frac{200}{4.5}$.', '$Z_2=\\frac{200}{3\\times1{,}5}=\\frac{200}{4{,}5}$.'),
      L('Ce quotient tombe-t-il juste ?', 'Does this quotient come out whole?', 'هل هذا الخارج عدد صحيح؟'), L('Non.', 'No.', 'لا.')],
     [G.check, L('Si on arrondit, recalcule l’entraxe : retrouve-t-on $100$ mm ?', 'If you round, recompute the centre distance: do you get $100$ mm back?', 'إذا قربت أعد حساب المسافة: هل تجد $100$ mm؟')]],
    M.entraxe);
  add('t9-m2',
    [L('$\\frac{2a}{m}$ donne directement $Z_1+Z_2$.', '$\\frac{2a}{m}$ directly gives $Z_1+Z_2$.', '$\\frac{2a}{m}$ يعطي مباشرة $Z_1+Z_2$.'),
     L('Puis partage avec $Z_1=\\frac{Z_2}{3}$.', 'Then split with $Z_1=\\frac{Z_2}{3}$.', 'ثم قسم مع $Z_1=\\frac{Z_2}{3}$.')],
    [[G.calc, L('$\\frac{150}{2{,}5}=60$, donc $Z_1+Z_2=60$.', '$\\frac{150}{2.5}=60$, so $Z_1+Z_2=60$.', '$\\frac{150}{2{,}5}=60$ إذن $Z_1+Z_2=60$.'),
      L('Si $Z_2$ vaut trois parts et $Z_1$ une part, combien vaut une part ?', 'If $Z_2$ is three shares and $Z_1$ one share, what is one share?', 'إذا كان $Z_2$ ثلاثة أجزاء و$Z_1$ جزءا واحدا، كم يساوي الجزء؟'), L('$\\frac{60}{4}=15$.', '$\\frac{60}{4}=15$.', '$\\frac{60}{4}=15$.')],
     [G.check, L('Vérifie que $Z_1$ est le plus petit (pignon menant) et que $a$ redonne $75$ mm.', 'Check that $Z_1$ is the smaller (driving pinion) and that $a$ gives back $75$ mm.', 'تحقق من أن $Z_1$ هو الأصغر (الترس القائد) وأن $a$ تعطي $75$ mm.')]],
    M.entraxe);
})(window.SUITES);
