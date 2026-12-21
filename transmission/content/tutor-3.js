/* Transmission de puissance · "Je ne comprends pas" tutor help, part 3: t10–t13 and the three challenges.
   Uses the helpers defined in tutor-1.js. Hints and steps never quote the correct option. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const add = S.tutorAdd, G = S.tutorG, M1 = S.tutorM;
  const M = {
    types: L(R`Méthode : partir de la position des axes. Parallèles → cylindrique (droit, hélicoïdal, ou intérieur pour garder le sens) ; concourants → conique ; orthogonaux non concourants → roue et vis sans fin ; rotation ↔ translation → pignon-crémaillère.`, R`Method: start from the axis layout. Parallel → cylindrical (spur, helical, or internal to keep the direction); intersecting → bevel; orthogonal non-intersecting → worm and wheel; rotation ↔ translation → rack and pinion.`, R`الطريقة: ننطلق من وضعية المحاور. متوازية ← أسطوانية (مستقيمة، حلزونية، أو داخلية للحفاظ على الاتجاه)؛ متقاطعة ← مخروطية؛ متعامدة غير متقاطعة ← عجلة ولولب لا نهائي؛ دوران ↔ إزاحة ← ترس وجريدة.`),
    transform: L(R`Méthode : identifier le mécanisme, choisir sa formule ($n\cdot p$, $n\pi mZ$, $2e$, $2R$), puis convertir : avec $N$ en tr/min et des mm, une vitesse sort en mm/min, à diviser par $60\,000$ pour avoir des m/s.`, R`Method: identify the mechanism, pick its formula ($n\cdot p$, $n\pi mZ$, $2e$, $2R$), then convert: with $N$ in rpm and mm, a speed comes out in mm/min, to divide by $60\,000$ for m/s.`, R`الطريقة: نحدد الآلية ونختار صيغتها ($n\cdot p$ و$n\pi mZ$ و$2e$ و$2R$) ثم نحول: مع $N$ بـ tr/min وmm تخرج السرعة بـ mm/min ونقسم على $60\,000$ للحصول على m/s.`),
    link: L(R`Méthode : répondre aux cinq questions dans l’ordre. Bouge-t-il encore ? Élément élastique ? Démontage sans dégât ? Serrage ou forme qui bloque ? Pièce intermédiaire ? Puis comparer au tableau démontable/indémontable × adhérence/obstacle.`, R`Method: answer the five questions in order. Does it still move? Elastic part? Removal without damage? Clamping or a blocking shape? Intermediate part? Then compare with the removable/permanent × adhesion/obstacle table.`, R`الطريقة: نجيب عن الأسئلة الخمسة بالترتيب. هل ما زال يتحرك؟ عنصر مرن؟ فك دون إتلاف؟ شد أم شكل يمنع؟ قطعة وسيطة؟ ثم نقارن بجدول قابل للفك/غير قابل × التصاق/عائق.`),
    method: L(R`Méthode en cinq étapes : entrée ($\omega_e=\frac{\pi N_e}{30}$) → rapport ($N_s=r_gN_e$) → rendement ($P_s=\eta_gP_e$) → couple ($C_s=\frac{P_s}{\omega_s}$) → sortie ($V=R\omega_s$). Toujours convertir tr/min → rad/s, mm → m, % → décimal.`, R`Five-step method: input ($\omega_e=\frac{\pi N_e}{30}$) → ratio ($N_s=r_gN_e$) → efficiency ($P_s=\eta_gP_e$) → torque ($C_s=\frac{P_s}{\omega_s}$) → output ($V=R\omega_s$). Always convert rpm → rad/s, mm → m, % → decimal.`, R`الطريقة في خمس خطوات: الدخول ($\omega_e=\frac{\pi N_e}{30}$) ← النسبة ($N_s=r_gN_e$) ← المردود ($P_s=\eta_gP_e$) ← العزم ($C_s=\frac{P_s}{\omega_s}$) ← الخروج ($V=R\omega_s$). نحول دائما tr/min ← rad/s وmm ← m و% ← عشري.`)
  };
  const MT = S.tutorM2 = {
    train: L(R`Méthode : $r_g=\frac{\prod Z_{\text{menantes}}}{\prod Z_{\text{menées}}}$, signe $(-1)^n$ avec $n$ contacts extérieurs.`, R`Method: $r_g=\frac{\prod Z_{\text{driving}}}{\prod Z_{\text{driven}}}$, sign $(-1)^n$ with $n$ external contacts.`, R`الطريقة: $r_g=\frac{\prod Z_{\text{القائدة}}}{\prod Z_{\text{المقودة}}}$ والإشارة $(-1)^n$ مع $n$ تماسات خارجية.`),
    gear: L(R`Méthode : $d=mZ$, $d_a=d+2m$, $d_f=d-2{,}5m$ ; entraxe extérieur $a=\frac{m(Z_1+Z_2)}{2}$.`, R`Method: $d=mZ$, $d_a=d+2m$, $d_f=d-2.5m$; external centre distance $a=\frac{m(Z_1+Z_2)}{2}$.`, R`الطريقة: $d=mZ$ و$d_a=d+2m$ و$d_f=d-2{,}5m$؛ المسافة الخارجية $a=\frac{m(Z_1+Z_2)}{2}$.`)
  };

  /* ───── t10 ───── */
  add('t10-u2',
    [L('Un contact extérieur inverse toujours le sens.', 'An external contact always reverses the direction.', 'التماس الخارجي يعكس الاتجاه دائما.'),
     L('Quelle disposition met un pignon à l’intérieur d’une autre roue ?', 'Which layout puts a pinion inside another wheel?', 'أي وضعية تضع ترسا داخل عجلة أخرى؟')],
    [[G.idf, L('Axes parallèles : trois engrenages possibles (droit, hélicoïdal, intérieur).', 'Parallel axes: three possible gears (spur, helical, internal).', 'محاور متوازية: ثلاث مسننات ممكنة (مستقيمة، حلزونية، داخلية).'),
      L('Lesquels sont à contact extérieur ?', 'Which have an external contact?', 'أيها بتماس خارجي؟'), L('Le droit et l’hélicoïdal.', 'Spur and helical.', 'المستقيمة والحلزونية.')],
     [G.concl, L('Garde celui qui ne l’est pas.', 'Keep the one that does not.', 'احتفظ بالتي ليست كذلك.')]],
    M.types);
  add('t10-u3',
    [L('Imagine les dents inclinées : elles entrent en contact petit à petit.', 'Picture inclined teeth: they come into contact little by little.', 'تخيل أسنانا مائلة: تدخل في التماس شيئا فشيئا.'),
     L('Une dent inclinée pousse aussi un peu selon l’axe.', 'An inclined tooth also pushes a little along the axis.', 'السن المائلة تدفع أيضا قليلا على طول المحور.')],
    [[G.idf, L('Contact progressif → moins de chocs.', 'Gradual contact → fewer shocks.', 'تماس تدريجي ← صدمات أقل.'),
      L('Moins de chocs, donc ?', 'Fewer shocks, so?', 'صدمات أقل، إذن؟'), L('Moins de bruit.', 'Less noise.', 'ضجيج أقل.')],
     [G.concl, L('Cherche la proposition qui cite à la fois un avantage et un inconvénient.', 'Look for the option that gives both an advantage and a drawback.', 'ابحث عن الاقتراح الذي يذكر ميزة وعيبا معا.')]],
    M.types);
  add('t10-a1',
    [L('Pour une vis sans fin, $Z_{\\text{vis}}$ est le nombre de filets.', 'For a worm, $Z_{\\text{worm}}$ is the number of starts.', 'بالنسبة للولب اللانهائي $Z_{\\text{اللولب}}$ هو عدد الخيوط.'),
     L('$r=\\frac{Z_{\\text{vis}}}{Z_{\\text{roue}}}$, puis $N_s=rN_e$.', '$r=\\frac{Z_{\\text{worm}}}{Z_{\\text{wheel}}}$, then $N_s=rN_e$.', '$r=\\frac{Z_{\\text{اللولب}}}{Z_{\\text{العجلة}}}$ ثم $N_s=rN_e$.')],
    [[G.calc, L('$r=\\frac{2}{50}=\\frac{1}{25}$.', '$r=\\frac{2}{50}=\\frac{1}{25}$.', '$r=\\frac{2}{50}=\\frac{1}{25}$.'),
      L('Par combien faut-il diviser $1500$ ?', 'By how much must $1500$ be divided?', 'على كم يجب قسمة $1500$؟'), L('Par $25$.', 'By $25$.', 'على $25$.')]],
    M.types);
  add('t10-a2',
    [L('« Irréversible » : la roue ne peut pas faire tourner la vis.', '“Irreversible”: the wheel cannot turn the worm.', '«غير عكوس»: العجلة لا تستطيع إدارة اللولب.'),
     L('Que voudrait faire une charge suspendue quand le moteur s’arrête ?', 'What would a hanging load try to do when the motor stops?', 'ماذا ستحاول حمولة معلقة أن تفعل عندما يتوقف المحرك؟')],
    [[G.idf, L('La charge voudrait redescendre et entraîner tout le mécanisme à l’envers.', 'The load would try to come down and drive the whole mechanism backwards.', 'الحمولة ستحاول النزول وإدارة الآلية كلها بالعكس.'),
      L('Une vis irréversible le permet-elle ?', 'Does an irreversible worm allow it?', 'هل يسمح اللولب غير العكوس بذلك؟'), L('Non.', 'No.', 'لا.')],
     [G.concl, L('Choisis la proposition qui parle de sécurité à l’arrêt.', 'Choose the option about safety when stopped.', 'اختر الاقتراح الذي يتحدث عن الأمان عند التوقف.')]],
    M.types);
  add('t10-m1',
    [L('Deux indices : la disposition des axes, et la taille de la réduction en un seul étage.', 'Two clues: the axis layout, and the size of the reduction in one stage.', 'دليلان: وضعية المحاور وحجم التخفيض في طابق واحد.'),
     L('Orthogonaux sans se couper : un seul type convient.', 'Orthogonal without intersecting: only one type fits.', 'متعامدة دون تقاطع: نوع واحد فقط يناسب.')],
    [[G.idf, L('Élimine les engrenages à axes parallèles ou concourants.', 'Rule out gears with parallel or intersecting axes.', 'استبعد المسننات ذات المحاور المتوازية أو المتقاطعة.'),
      L('Lequel donne une grande réduction avec peu de place ?', 'Which gives a large reduction in little space?', 'أيها يعطي تخفيضا كبيرا في حيز صغير؟'), L('Celui où un tour d’entrée n’avance la roue que d’une dent par filet.', 'The one where one input turn moves the wheel by just one tooth per start.', 'الذي تقدم فيه دورة الدخول العجلة بسن واحدة لكل خيط.')]],
    M.types);
  add('t10-m2',
    [L('Pense au changement de vitesse en roulant.', 'Think about changing gear while driving.', 'فكر في تغيير السرعة أثناء السير.'),
     L('Deux pièces qui tournent à des vitesses différentes ne peuvent pas être liées sans choc.', 'Two parts turning at different speeds cannot be locked without a shock.', 'قطعتان تدوران بسرعتين مختلفتين لا يمكن ربطهما دون صدمة.')],
    [[G.idf, L('Le synchroniseur agit <em>avant</em> le crabotage.', 'The synchroniser acts <em>before</em> the dog clutch.', 'المزامن يعمل <em>قبل</em> الربط بالمخالب.'),
      L('Que doit-il rendre égal ?', 'What must it make equal?', 'ماذا يجب أن يساوي؟'), L('Les vitesses des deux éléments.', 'The speeds of the two parts.', 'سرعتي العنصرين.')]],
    M.types);

  /* ───── t11 ───── */
  add('t11-u2',
    [L('Chaque tour fait avancer la vis d’un pas.', 'Each turn moves the screw by one pitch.', 'كل دورة تقدم اللولب بخطوة.'),
     L('Pas de $\\pi$ pour une vis.', 'No $\\pi$ for a screw.', 'لا $\\pi$ في اللولب.')],
    [[G.form, L('$C=n\\cdot p$.', '$C=n\\cdot p$.', '$C=n\\cdot p$.'),
      L('Que vaut $n$ ? et $p$ ?', 'What are $n$ and $p$?', 'كم يساوي $n$ و$p$؟'), L('$15$ tours et $2$ mm.', '$15$ turns and $2$ mm.', '$15$ دورة و$2$ mm.')]],
    M.transform);
  add('t11-u3',
    [L('Le poussoir descend de $e$ sous l’axe et monte de $e$ au-dessus.', 'The follower goes $e$ below the axis and $e$ above.', 'الدافع ينزل بـ $e$ تحت المحور ويصعد بـ $e$ فوقه.'),
     L('La course va du plus bas au plus haut.', 'The stroke goes from the lowest to the highest point.', 'الشوط يمتد من أسفل نقطة إلى أعلاها.')],
    [[G.form, L('$C=2e$.', '$C=2e$.', '$C=2e$.'),
      L('Que vaut $e$ ?', 'What is $e$?', 'كم يساوي $e$؟'), L('$8$ mm.', '$8$ mm.', '$8$ mm.')]],
    M.transform);
  add('t11-a1',
    [L('$V=N\\pi mZ$ donne des mm/min.', '$V=N\\pi mZ$ gives mm/min.', '$V=N\\pi mZ$ تعطي mm/min.'),
     L('Pour des m/s : diviser par $60\\,000$.', 'For m/s: divide by $60\\,000$.', 'للحصول على m/s: نقسم على $60\\,000$.')],
    [[G.calc, L('$mZ=40$ mm, donc un tour avance de $40\\pi\\approx125{,}7$ mm.', '$mZ=40$ mm, so one turn advances $40\\pi\\approx125.7$ mm.', '$mZ=40$ mm إذن الدورة تقدم $40\\pi\\approx125{,}7$ mm.'),
      L('Et en une minute ($60$ tours) ?', 'And in one minute ($60$ turns)?', 'وفي دقيقة ($60$ دورة)؟'), L('Environ $7540$ mm.', 'About $7540$ mm.', 'حوالي $7540$ mm.')],
     [G.conv, L('Divise par $60\\,000$.', 'Divide by $60\\,000$.', 'اقسم على $60\\,000$.')]],
    M.transform);
  add('t11-a2',
    [L('$V=N\\cdot p$.', '$V=N\\cdot p$.', '$V=N\\cdot p$.'),
     L('Attention aux unités : tr/min et mm.', 'Watch the units: rpm and mm.', 'انتبه للوحدات: tr/min وmm.')],
    [[G.calc, L('$900\\times4=3600$ mm/min.', '$900\\times4=3600$ mm/min.', '$900\\times4=3600$ mm/min.'),
      L('Combien de mm par seconde ?', 'How many mm per second?', 'كم mm في الثانية؟'), L('$\\frac{3600}{60}=60$ mm/s.', '$\\frac{3600}{60}=60$ mm/s.', '$\\frac{3600}{60}=60$ mm/s.')],
     [G.conv, L('Convertis ces mm/s en m/s.', 'Convert those mm/s into m/s.', 'حول هذه mm/s إلى m/s.')]],
    M.transform);
  add('t11-m1',
    [L('Course : deux fois le rayon de manivelle.', 'Stroke: twice the crank radius.', 'الشوط: ضعف شعاع المرفق.'),
     L('$Q=N\\cdot C\\cdot\\pi R_{\\text{piston}}^2$, longueurs en mètres.', '$Q=N\\cdot C\\cdot\\pi R_{\\text{piston}}^2$, lengths in metres.', '$Q=N\\cdot C\\cdot\\pi R^2$ بالأطوال بالمتر.')],
    [[G.conv, L('$C=0{,}05$ m et $R_{\\text{piston}}=0{,}02$ m.', '$C=0.05$ m and $R_{\\text{piston}}=0.02$ m.', '$C=0{,}05$ m و$R=0{,}02$ m.'),
      L('Quel volume par tour ?', 'What volume per turn?', 'أي حجم في كل دورة؟'), L('$0{,}05\\times\\pi\\times0{,}0004\\approx6{,}28\\times10^{-5}$ m³.', '$0.05\\times\\pi\\times0.0004\\approx6.28\\times10^{-5}$ m³.', '$0{,}05\\times\\pi\\times0{,}0004\\approx6{,}28\\times10^{-5}$ m³.')],
     [G.calc, L('Multiplie par $120$ tours par minute, puis convertis en litres ($1$ m³ $=1000$ L).', 'Multiply by $120$ turns per minute, then convert to litres ($1$ m³ $=1000$ L).', 'اضرب في $120$ دورة في الدقيقة ثم حول إلى اللتر ($1$ m³ $=1000$ L).')]],
    M.transform);
  add('t11-m2',
    [L('Combien avance la crémaillère en un tour de pignon ?', 'How far does the rack move in one pinion turn?', 'كم تتقدم الجريدة في دورة واحدة للترس؟'),
     L('Un tour = périmètre primitif $\\pi mZ$.', 'One turn = pitch circumference $\\pi mZ$.', 'الدورة = المحيط الابتدائي $\\pi mZ$.')],
    [[G.calc, L('$\\pi\\times2\\times25=50\\pi\\approx157{,}1$ mm par tour.', '$\\pi\\times2\\times25=50\\pi\\approx157.1$ mm per turn.', '$\\pi\\times2\\times25=50\\pi\\approx157{,}1$ mm لكل دورة.'),
      L('Combien de fois $157{,}1$ mm dans $300$ mm ?', 'How many times does $157.1$ mm go into $300$ mm?', 'كم مرة توجد $157{,}1$ mm في $300$ mm؟'), L('Un peu moins de $2$.', 'A little under $2$.', 'أقل بقليل من $2$.')]],
    M.transform);

  /* ───── t12 ───── */
  add('t12-u2',
    [L('Peut-on séparer deux pièces soudées sans rien abîmer ?', 'Can two welded parts be separated without damage?', 'هل يمكن فصل قطعتين ملحومتين دون إتلاف؟'),
     L('Les autres propositions concernent d’autres critères : vérifie-les aussi.', 'The other options concern other criteria: check them too.', 'الاقتراحات الأخرى تخص معايير أخرى: تحقق منها أيضا.')],
    [[G.idf, L('Pour séparer, il faut couper ou meuler la soudure.', 'To separate, the weld must be cut or ground.', 'للفصل يجب قطع اللحام أو جلخه.'),
      L('Une soudure laisse-t-elle un mouvement possible ?', 'Does a weld leave any motion possible?', 'هل يترك اللحام أي حركة ممكنة؟'), L('Non : la liaison est complète et rigide.', 'No: the joint is complete and rigid.', 'لا: الربط كامل وصلب.')]],
    M.link);
  add('t12-u3',
    [L('La clavette est une petite pièce logée à la fois dans l’arbre et dans le moyeu.', 'The key is a small part seated in both the shaft and the hub.', 'الخابور قطعة صغيرة مثبتة في العمود والمحور معا.'),
     L('Elle empêche la rotation par sa forme.', 'It prevents rotation by its shape.', 'يمنع الدوران بشكله.')],
    [[G.idf, L('Forme qui bloque → obstacle. Pièce en plus → indirecte.', 'Blocking shape → obstacle. Extra part → indirect.', 'شكل يمنع ← عائق. قطعة إضافية ← غير مباشر.'),
      L('Peut-on retirer la clavette sans abîmer les pièces ?', 'Can the key be removed without damaging the parts?', 'هل يمكن نزع الخابور دون إتلاف القطع؟'), L('Oui.', 'Yes.', 'نعم.')]],
    M.link);
  add('t12-a1',
    [L('Une fois serrées, les plaques bougent-elles encore ?', 'Once tightened, do the plates still move?', 'بعد الشد، هل ما زالت الصفيحتان تتحركان؟'),
     L('Qu’est-ce qui empêche les plaques de glisser : la tige du boulon ou le serrage ?', 'What stops the plates sliding: the bolt shank or the clamping?', 'ما الذي يمنع الصفيحتين من الانزلاق: ساق المسمار أم الشد؟')],
    [[G.idf, L('Le boulon serre les plaques l’une contre l’autre : c’est le frottement qui tient.', 'The bolt clamps the plates together: friction holds them.', 'المسمار يشد الصفيحتين إحداهما على الأخرى: الاحتكاك هو الذي يمسك.'),
      L('Le boulon est-il une pièce intermédiaire ?', 'Is the bolt an intermediate part?', 'هل المسمار قطعة وسيطة؟'), L('Oui.', 'Yes.', 'نعم.')],
     [G.concl, L('Passe les cinq critères un par un et compare aux propositions.', 'Go through the five criteria one by one and compare with the options.', 'مر على المعايير الخمسة واحدا واحدا وقارن بالاقتراحات.')]],
    M.link);
  add('t12-a2',
    [L('Le frettage tient par le serrage dû au refroidissement.', 'Shrink fitting holds through the grip caused by cooling.', 'التطويق الحراري يمسك بالشد الناتج عن البرودة.'),
     L('Y a-t-il une troisième pièce ?', 'Is there a third part?', 'هل هناك قطعة ثالثة؟')],
    [[G.idf, L('Serrage → adhérence. Aucune pièce intermédiaire → directe.', 'Clamping → adhesion. No intermediate part → direct.', 'شد ← التصاق. لا قطعة وسيطة ← مباشر.'),
      L('Peut-on démonter sans abîmer ?', 'Can it be taken apart without damage?', 'هل يمكن الفك دون إتلاف؟'), L('Non, le serrage est trop fort.', 'No, the grip is too strong.', 'لا، الشد قوي جدا.')]],
    M.link);
  add('t12-m1',
    [L('Les cannelures sont taillées dans l’arbre et dans le moyeu.', 'The splines are cut into the shaft and the hub.', 'الأخاديد مقطوعة في العمود والمحور.'),
     L('Elles transmettent le couple par leur forme.', 'They carry the torque by their shape.', 'تنقل العزم بشكلها.')],
    [[G.idf, L('Forme → obstacle. Pas de pièce en plus → directe.', 'Shape → obstacle. No extra part → direct.', 'شكل ← عائق. لا قطعة إضافية ← مباشر.'),
      L('Peut-on retirer le pignon ?', 'Can the pinion be removed?', 'هل يمكن نزع الترس؟'), L('Oui, en le faisant coulisser.', 'Yes, by sliding it off.', 'نعم، بسحبه.')]],
    M.link);
  add('t12-m2',
    [L('Le poster distingue rivetage à chaud et rivetage à froid.', 'The poster distinguishes hot and cold riveting.', 'الملصق يميز بين البرشمة على الساخن وعلى البارد.'),
     L('À froid, le rivet est écrasé : c’est sa tête déformée qui bloque.', 'Cold, the rivet is crushed: its deformed head blocks.', 'على البارد يسحق البرشام: رأسه المشوه هو الذي يمنع.')],
    [[G.idf, L('Tête qui bloque → obstacle ; rivet → pièce intermédiaire.', 'Blocking head → obstacle; rivet → intermediate part.', 'رأس يمنع ← عائق؛ البرشام ← قطعة وسيطة.'),
      L('Peut-on retirer un rivet sans le détruire ?', 'Can a rivet be removed without destroying it?', 'هل يمكن نزع البرشام دون إتلافه؟'), L('Non.', 'No.', 'لا.')]],
    M.link);

  /* ───── t13 ───── */
  add('t13-u2',
    [L('$\\omega=\\frac{\\pi N}{30}$.', '$\\omega=\\frac{\\pi N}{30}$.', '$\\omega=\\frac{\\pi N}{30}$.'),
     L('$\\frac{3000}{30}$ se calcule de tête.', '$\\frac{3000}{30}$ can be done mentally.', '$\\frac{3000}{30}$ يحسب ذهنيا.')],
    [[G.calc, L('$\\frac{3000}{30}=100$.', '$\\frac{3000}{30}=100$.', '$\\frac{3000}{30}=100$.'),
      L('Que reste-t-il à faire ?', 'What remains to be done?', 'ماذا يبقى؟'), L('Multiplier par $\\pi$.', 'Multiply by $\\pi$.', 'الضرب في $\\pi$.')]],
    M.method);
  add('t13-u3',
    [L('Quelles unités demandent $P=C\\omega$ et $V=R\\omega$ ?', 'Which units do $P=C\\omega$ and $V=R\\omega$ require?', 'أي وحدات تتطلبها $P=C\\omega$ و$V=R\\omega$؟'),
     L('Et sous quelle forme écrit-on $\\eta$ dans $P_s=\\eta P_e$ ?', 'And in what form is $\\eta$ written in $P_s=\\eta P_e$?', 'وبأي شكل نكتب $\\eta$ في $P_s=\\eta P_e$؟')],
    [[G.idf, L('Les formules sont écrites en unités SI : rad/s, m, et un rendement entre $0$ et $1$.', 'The formulas are written in SI units: rad/s, m, and an efficiency between $0$ and $1$.', 'الصيغ مكتوبة بوحدات النظام الدولي: rad/s وm ومردود بين $0$ و$1$.'),
      L('Les données arrivent souvent sous quelle forme ?', 'In what form do the data often come?', 'بأي شكل تأتي المعطيات غالبا؟'), L('tr/min, mm et pourcentages.', 'rpm, mm and percentages.', 'tr/min وmm ونسب مئوية.')],
     [G.concl, L('La bonne proposition va des unités de l’énoncé vers les unités SI.', 'The right option goes from the statement’s units to SI units.', 'الاقتراح الصحيح ينتقل من وحدات النص إلى وحدات النظام الدولي.')]],
    M.method);
  add('t13-a1',
    [L('Suis les étapes : vitesses d’abord, puissances ensuite.', 'Follow the steps: speeds first, then powers.', 'اتبع الخطوات: السرعات أولا ثم القدرات.'),
     L('$C_s=\\frac{P_s}{\\omega_s}$, avec $\\omega_s$ en rad/s.', '$C_s=\\frac{P_s}{\\omega_s}$, with $\\omega_s$ in rad/s.', '$C_s=\\frac{P_s}{\\omega_s}$ مع $\\omega_s$ بـ rad/s.')],
    [[G.calc, L('$N_s=\\frac{1500}{5}=300$ tr/min, donc $\\omega_s=10\\pi$ rad/s.', '$N_s=\\frac{1500}{5}=300$ rpm, so $\\omega_s=10\\pi$ rad/s.', '$N_s=\\frac{1500}{5}=300$ tr/min إذن $\\omega_s=10\\pi$ rad/s.'),
      L('Que vaut $P_s$ ?', 'What is $P_s$?', 'كم تساوي $P_s$؟'), L('$0{,}9\\times1500=1350$ W.', '$0.9\\times1500=1350$ W.', '$0{,}9\\times1500=1350$ W.')],
     [G.calc, L('Divise $1350$ par $10\\pi\\approx31{,}42$.', 'Divide $1350$ by $10\\pi\\approx31.42$.', 'اقسم $1350$ على $10\\pi\\approx31{,}42$.')]],
    M.method);
  add('t13-a2',
    [L('Le câble s’enroule à la vitesse de la périphérie du tambour.', 'The cable winds at the speed of the drum’s rim.', 'الحبل يلف بسرعة محيط الأسطوانة.'),
     L('$V=R\\omega_s$, avec la vitesse de <em>sortie</em>.', '$V=R\\omega_s$, with the <em>output</em> speed.', '$V=R\\omega_s$ بسرعة <em>الخروج</em>.')],
    [[G.conv, L('$\\omega_s=\\frac{\\pi\\times300}{30}=10\\pi$ rad/s.', '$\\omega_s=\\frac{\\pi\\times300}{30}=10\\pi$ rad/s.', '$\\omega_s=\\frac{\\pi\\times300}{30}=10\\pi$ rad/s.'),
      L('$R$ est-il déjà en mètres ?', 'Is $R$ already in metres?', 'هل $R$ أصلا بالمتر؟'), L('Oui, $0{,}1$ m.', 'Yes, $0.1$ m.', 'نعم، $0{,}1$ m.')],
     [G.calc, L('Multiplie $0{,}1$ par $10\\pi$.', 'Multiply $0.1$ by $10\\pi$.', 'اضرب $0{,}1$ في $10\\pi$.')]],
    M.method);
  add('t13-m1',
    [L('Rapport global et rendement global se calculent tous deux par produits.', 'Overall ratio and overall efficiency are both products.', 'النسبة الإجمالية والمردود الإجمالي يحسبان كلاهما بالجداء.'),
     L('Puis $C_s=\\frac{P_s}{\\omega_s}$.', 'Then $C_s=\\frac{P_s}{\\omega_s}$.', 'ثم $C_s=\\frac{P_s}{\\omega_s}$.')],
    [[G.calc, L('$r_g=\\frac{1}{12}$, $N_s=\\frac{1440}{12}=120$ tr/min, $\\omega_s=4\\pi$ rad/s.', '$r_g=\\frac{1}{12}$, $N_s=\\frac{1440}{12}=120$ rpm, $\\omega_s=4\\pi$ rad/s.', '$r_g=\\frac{1}{12}$ و$N_s=\\frac{1440}{12}=120$ tr/min و$\\omega_s=4\\pi$ rad/s.'),
      L('Que vaut $P_s$ ?', 'What is $P_s$?', 'كم تساوي $P_s$؟'), L('$0{,}855\\times3000=2565$ W.', '$0.855\\times3000=2565$ W.', '$0{,}855\\times3000=2565$ W.')],
     [G.calc, L('Divise $2565$ par $4\\pi\\approx12{,}57$.', 'Divide $2565$ by $4\\pi\\approx12.57$.', 'اقسم $2565$ على $4\\pi\\approx12{,}57$.')]],
    M.method);
  add('t13-m2',
    [L('Pignon-crémaillère : $V=N\\pi mZ$ en mm/min.', 'Rack and pinion: $V=N\\pi mZ$ in mm/min.', 'ترس وجريدة: $V=N\\pi mZ$ بـ mm/min.'),
     L('Ou bien $V=R\\omega_s$ avec $R=\\frac{mZ}{2}$ en mètres.', 'Or $V=R\\omega_s$ with $R=\\frac{mZ}{2}$ in metres.', 'أو $V=R\\omega_s$ مع $R=\\frac{mZ}{2}$ بالمتر.')],
    [[G.calc, L('$mZ=60$ mm ; $120\\times\\pi\\times60\\approx22\\,619$ mm/min.', '$mZ=60$ mm; $120\\times\\pi\\times60\\approx22\\,619$ mm/min.', '$mZ=60$ mm؛ $120\\times\\pi\\times60\\approx22\\,619$ mm/min.'),
      L('Par quoi diviser pour obtenir des m/s ?', 'What do you divide by to get m/s?', 'على ماذا نقسم للحصول على m/s؟'), L('Par $60\\,000$.', 'By $60\\,000$.', 'على $60\\,000$.')],
     [G.check, L('Contrôle avec $R=0{,}03$ m et $\\omega_s=4\\pi$ rad/s.', 'Check with $R=0.03$ m and $\\omega_s=4\\pi$ rad/s.', 'تحقق بـ $R=0{,}03$ m و$\\omega_s=4\\pi$ rad/s.')]],
    M.method);

  /* ───── Challenge 1 · winch ───── */
  add('ch1-q1',
    [L('Menantes : $Z_1$ et $Z_3$ ; menées : $Z_2$ et $Z_4$.', 'Driving: $Z_1$ and $Z_3$; driven: $Z_2$ and $Z_4$.', 'القائدة: $Z_1$ و$Z_3$؛ المقودة: $Z_2$ و$Z_4$.'),
     L('Chaque étage vaut $\\frac14$.', 'Each stage is $\\frac14$.', 'كل طابق يساوي $\\frac14$.')],
    [[G.calc, L('$\\frac{15}{60}=\\frac14$ et $\\frac{14}{56}=\\frac14$.', '$\\frac{15}{60}=\\frac14$ and $\\frac{14}{56}=\\frac14$.', '$\\frac{15}{60}=\\frac14$ و$\\frac{14}{56}=\\frac14$.'),
      L('Les rapports s’additionnent-ils ou se multiplient-ils ?', 'Do ratios add or multiply?', 'هل النسب تجمع أم تضرب؟'), L('Ils se multiplient.', 'They multiply.', 'تضرب.')]],
    MT.train);
  add('ch1-q2',
    [L('Trouve d’abord $N_s=r_gN_e$, puis convertis.', 'First find $N_s=r_gN_e$, then convert.', 'أوجد أولا $N_s=r_gN_e$ ثم حول.'),
     L('$\\omega=\\frac{\\pi N}{30}$.', '$\\omega=\\frac{\\pi N}{30}$.', '$\\omega=\\frac{\\pi N}{30}$.')],
    [[G.calc, L('$N_s=\\frac{1400}{16}$.', '$N_s=\\frac{1400}{16}$.', '$N_s=\\frac{1400}{16}$.'),
      L('Que vaut $N_s$ ?', 'What is $N_s$?', 'كم تساوي $N_s$؟'), L('$87{,}5$ tr/min.', '$87.5$ rpm.', '$87{,}5$ tr/min.')],
     [G.conv, L('Multiplie par $\\pi$ et divise par $30$.', 'Multiply by $\\pi$ and divide by $30$.', 'اضرب في $\\pi$ واقسم على $30$.')]],
    M1.speed);
  add('ch1-q3',
    [L('Deux étages de $0{,}95$ en série.', 'Two stages of $0.95$ in series.', 'طابقان بـ $0{,}95$ على التوالي.'),
     L('$P_s=\\eta_gP_e$ avec $P_e=1100$ W.', '$P_s=\\eta_gP_e$ with $P_e=1100$ W.', '$P_s=\\eta_gP_e$ مع $P_e=1100$ W.')],
    [[G.calc, L('$\\eta_g=0{,}95\\times0{,}95$.', '$\\eta_g=0.95\\times0.95$.', '$\\eta_g=0{,}95\\times0{,}95$.'),
      L('Que vaut $\\eta_g$ ?', 'What is $\\eta_g$?', 'كم يساوي $\\eta_g$؟'), L('$0{,}9025$.', '$0.9025$.', '$0{,}9025$.')],
     [G.calc, L('Multiplie $1100$ par $\\eta_g$ et arrondis au watt.', 'Multiply $1100$ by $\\eta_g$ and round to the watt.', 'اضرب $1100$ في $\\eta_g$ وقرب إلى الواط.')]],
    M1.eta);
  add('ch1-q4',
    [L('Tu as $P_s$ et $\\omega_s$ : $C_s=\\frac{P_s}{\\omega_s}$.', 'You have $P_s$ and $\\omega_s$: $C_s=\\frac{P_s}{\\omega_s}$.', 'لديك $P_s$ و$\\omega_s$: $C_s=\\frac{P_s}{\\omega_s}$.'),
     L('Contrôle avec $\\frac{\\eta_gC_e}{r_g}$.', 'Check with $\\frac{\\eta_gC_e}{r_g}$.', 'تحقق بـ $\\frac{\\eta_gC_e}{r_g}$.')],
    [[G.calc, L('$\\frac{992{,}75}{9{,}163}$.', '$\\frac{992.75}{9.163}$.', '$\\frac{992{,}75}{9{,}163}$.'),
      L('Que vaut $C_e$ pour le contrôle ?', 'What is $C_e$ for the check?', 'كم يساوي $C_e$ للمراقبة؟'), L('$\\frac{1100}{146{,}6}\\approx7{,}50$ N·m.', '$\\frac{1100}{146.6}\\approx7.50$ N·m.', '$\\frac{1100}{146{,}6}\\approx7{,}50$ N·m.')],
     [G.check, L('Les deux calculs doivent donner la même valeur.', 'Both calculations must give the same value.', 'يجب أن يعطي الحسابان نفس القيمة.')]],
    M.method);
  add('ch1-q5',
    [L('Le câble tire tangentiellement sur le tambour : $C_s=F\\cdot R$.', 'The cable pulls tangentially on the drum: $C_s=F\\cdot R$.', 'الحبل يجر مماسيا على الأسطوانة: $C_s=F\\cdot R$.'),
     L('Isole $F$.', 'Isolate $F$.', 'اعزل $F$.')],
    [[G.form, L('$F=\\frac{C_s}{R}$ avec $R=0{,}1$ m.', '$F=\\frac{C_s}{R}$ with $R=0.1$ m.', '$F=\\frac{C_s}{R}$ مع $R=0{,}1$ m.'),
      L('Diviser par $0{,}1$, c’est multiplier par ?', 'Dividing by $0.1$ means multiplying by?', 'القسمة على $0{,}1$ هي الضرب في؟'), L('$10$.', '$10$.', '$10$.')],
     [G.check, L('Contrôle : $F\\times V$ avec $V=R\\omega_s$ doit redonner $P_s$.', 'Check: $F\\times V$ with $V=R\\omega_s$ must give back $P_s$.', 'تحقق: $F\\times V$ مع $V=R\\omega_s$ يجب أن تعطي $P_s$.')]],
    M.method);

  /* ───── Challenge 2 · gear pair ───── */
  add('ch2-q1',
    [L('Contact extérieur : $Z_2=\\frac{2a}{m(1+r)}$.', 'External contact: $Z_2=\\frac{2a}{m(1+r)}$.', 'تماس خارجي: $Z_2=\\frac{2a}{m(1+r)}$.'),
     L('Ou : $Z_1+Z_2=\\frac{2a}{m}$, puis partage $1$ pour $3$.', 'Or: $Z_1+Z_2=\\frac{2a}{m}$, then split $1$ to $3$.', 'أو: $Z_1+Z_2=\\frac{2a}{m}$ ثم قسم بنسبة $1$ إلى $3$.')],
    [[G.calc, L('$\\frac{2a}{m}=\\frac{192}{2}=96$.', '$\\frac{2a}{m}=\\frac{192}{2}=96$.', '$\\frac{2a}{m}=\\frac{192}{2}=96$.'),
      L('Combien vaut une part sur quatre ?', 'What is one share out of four?', 'كم يساوي جزء من أربعة؟'), L('$\\frac{96}{4}$.', '$\\frac{96}{4}$.', '$\\frac{96}{4}$.')],
     [G.check, L('Vérifie que $\\frac{m(Z_1+Z_2)}{2}=96$ mm et que $\\frac{Z_1}{Z_2}=\\frac13$.', 'Check that $\\frac{m(Z_1+Z_2)}{2}=96$ mm and $\\frac{Z_1}{Z_2}=\\frac13$.', 'تحقق من أن $\\frac{m(Z_1+Z_2)}{2}=96$ mm و$\\frac{Z_1}{Z_2}=\\frac13$.')]],
    MT.gear);
  add('ch2-q2',
    [L('Diamètre primitif du pignon : $d_1=mZ_1$.', 'Pinion pitch diameter: $d_1=mZ_1$.', 'القطر الابتدائي للترس: $d_1=mZ_1$.'),
     L('Tête : $d_a=d+2m$.', 'Tip: $d_a=d+2m$.', 'الرأس: $d_a=d+2m$.')],
    [[G.calc, L('$d_1=2\\times24=48$ mm.', '$d_1=2\\times24=48$ mm.', '$d_1=2\\times24=48$ mm.'),
      L('Combien vaut $2m$ ?', 'What is $2m$?', 'كم يساوي $2m$؟'), L('$4$ mm.', '$4$ mm.', '$4$ mm.')]],
    MT.gear);
  add('ch2-q3',
    [L('$N_2=rN_1$ avec $r=\\frac{Z_1}{Z_2}$.', '$N_2=rN_1$ with $r=\\frac{Z_1}{Z_2}$.', '$N_2=rN_1$ مع $r=\\frac{Z_1}{Z_2}$.'),
     L('La grande roue tourne moins vite.', 'The large wheel turns more slowly.', 'العجلة الكبيرة تدور أبطأ.')],
    [[G.calc, L('$r=\\frac{24}{72}=\\frac13$.', '$r=\\frac{24}{72}=\\frac13$.', '$r=\\frac{24}{72}=\\frac13$.'),
      L('Que fais-tu de $1200$ ?', 'What do you do with $1200$?', 'ماذا تفعل بـ $1200$؟'), L('Je le multiplie par $\\frac13$.', 'Multiply it by $\\frac13$.', 'أضربه في $\\frac13$.')]],
    S.tutorM.speed);
  add('ch2-q4',
    [L('$F=\\frac{C_1}{R_1}$ avec $R_1=\\frac{mZ_1}{2}$.', '$F=\\frac{C_1}{R_1}$ with $R_1=\\frac{mZ_1}{2}$.', '$F=\\frac{C_1}{R_1}$ مع $R_1=\\frac{mZ_1}{2}$.'),
     L('Convertis $R_1$ en mètres.', 'Convert $R_1$ to metres.', 'حول $R_1$ إلى المتر.')],
    [[G.conv, L('$R_1=24$ mm $=0{,}024$ m.', '$R_1=24$ mm $=0.024$ m.', '$R_1=24$ mm $=0{,}024$ m.'),
      L('Faut-il multiplier ou diviser $12$ par $0{,}024$ ?', 'Should $12$ be multiplied or divided by $0.024$?', 'هل نضرب $12$ في $0{,}024$ أم نقسم؟'), L('Diviser.', 'Divide.', 'نقسم.')]],
    S.tutorM.power);
  add('ch2-q5',
    [L('$C_2=\\frac{\\eta C_1}{r}$ avec $r=\\frac13$.', '$C_2=\\frac{\\eta C_1}{r}$ with $r=\\frac13$.', '$C_2=\\frac{\\eta C_1}{r}$ مع $r=\\frac13$.'),
     L('La roue menée, plus grande, reçoit plus de couple.', 'The larger driven wheel receives more torque.', 'العجلة المقودة الأكبر تستقبل عزما أكبر.')],
    [[G.calc, L('Couple idéal : $12\\times3=36$ N·m.', 'Ideal torque: $12\\times3=36$ N·m.', 'العزم المثالي: $12\\times3=36$ N·m.'),
      L('Que fait le rendement $0{,}98$ ?', 'What does the efficiency $0.98$ do?', 'ماذا يفعل المردود $0{,}98$؟'), L('Il le diminue un peu.', 'It lowers it slightly.', 'ينقصه قليلا.')]],
    M.method);

  /* ───── Challenge 3 · pump ───── */
  add('ch3-q1',
    [L('Vis à un filet, roue de $30$ dents.', 'Single-start worm, $30$-tooth wheel.', 'لولب بخيط واحد وعجلة بـ $30$ سنا.'),
     L('$r=\\frac{Z_{\\text{vis}}}{Z_{\\text{roue}}}$.', '$r=\\frac{Z_{\\text{worm}}}{Z_{\\text{wheel}}}$.', '$r=\\frac{Z_{\\text{اللولب}}}{Z_{\\text{العجلة}}}$.')],
    [[G.calc, L('$r=\\frac{1}{30}$.', '$r=\\frac{1}{30}$.', '$r=\\frac{1}{30}$.'),
      L('Que fais-tu de $1500$ ?', 'What do you do with $1500$?', 'ماذا تفعل بـ $1500$؟'), L('Je le divise par $30$.', 'Divide it by $30$.', 'أقسمه على $30$.')]],
    M.types);
  add('ch3-q2',
    [L('Bielle-manivelle : la course dépend seulement du rayon de manivelle.', 'Crank and rod: the stroke depends only on the crank radius.', 'ذراع ومرفق: الشوط يتعلق فقط بشعاع المرفق.'),
     L('Du point mort haut au point mort bas.', 'From top dead centre to bottom dead centre.', 'من النقطة الميتة العليا إلى السفلى.')],
    [[G.form, L('$C=2R_{\\text{manivelle}}$.', '$C=2R_{\\text{crank}}$.', '$C=2R$.'),
      L('Que vaut $R_{\\text{manivelle}}$ ?', 'What is $R_{\\text{crank}}$?', 'كم يساوي شعاع المرفق؟'), L('$30$ mm.', '$30$ mm.', '$30$ mm.')]],
    M.transform);
  add('ch3-q3',
    [L('$Q=N\\cdot C\\cdot\\pi R_{\\text{piston}}^2$ avec des mètres.', '$Q=N\\cdot C\\cdot\\pi R_{\\text{piston}}^2$ with metres.', '$Q=N\\cdot C\\cdot\\pi R^2$ بالمتر.'),
     L('Le piston a un <em>diamètre</em> de $40$ mm.', 'The piston has a <em>diameter</em> of $40$ mm.', 'للمكبس <em>قطر</em> $40$ mm.')],
    [[G.conv, L('$N=50$ tr/min, $C=0{,}06$ m, $R_{\\text{piston}}=0{,}02$ m.', '$N=50$ rpm, $C=0.06$ m, $R_{\\text{piston}}=0.02$ m.', '$N=50$ tr/min و$C=0{,}06$ m و$R=0{,}02$ m.'),
      L('Que vaut $\\pi R^2$ ?', 'What is $\\pi R^2$?', 'كم يساوي $\\pi R^2$؟'), L('$\\pi\\times0{,}0004\\approx0{,}001257$ m².', '$\\pi\\times0.0004\\approx0.001257$ m².', '$\\pi\\times0{,}0004\\approx0{,}001257$ m².')],
     [G.calc, L('Multiplie les trois facteurs, puis convertis les m³ en litres.', 'Multiply the three factors, then convert m³ to litres.', 'اضرب العوامل الثلاثة ثم حول m³ إلى اللتر.')]],
    M.transform);
  add('ch3-q4',
    [L('Une goupille traverse l’arbre et la manivelle.', 'A pin goes through the shaft and the crank.', 'المسمار الدبوسي يخترق العمود والمرفق.'),
     L('Dans le tableau du poster, elle est dans la même case que la clavette.', 'In the poster’s table, it is in the same box as the key.', 'في جدول الملصق هو في نفس خانة الخابور.')],
    [[G.idf, L('Sa forme bloque la rotation ; c’est une pièce en plus.', 'Its shape blocks rotation; it is an extra part.', 'شكله يمنع الدوران؛ إنه قطعة إضافية.'),
      L('Peut-on la chasser sans abîmer les pièces ?', 'Can it be driven out without damaging the parts?', 'هل يمكن إخراجه دون إتلاف القطع؟'), L('Oui.', 'Yes.', 'نعم.')]],
    M.link);
})(window.SUITES);
