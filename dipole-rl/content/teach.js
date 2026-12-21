/* Dipôle RL: teaching layer.
   1. "Explain it differently": two prepared alternative explanations per concept, each with a
      different approach (analogy, mental picture, step by step, proof, example) than both the
      scientific page and the simple version. Written in advance, not generated: the page says so.
      Numerical examples are invented for the explanation; none solves a course exercise.
   2. The "common mistake" paragraphs already written in the fr / en / ar pages are shown as the
      teacher's "common mistake" note (same words, new presentation), and l4 gets a think-first
      prediction before its observations. The original strings are left as they are on disk. */
(function () {
  'use strict';
  const C = window.SUITES.concepts, R = String.raw;
  const A = (kind, fr, en, ar, ary) => ({ kind, text: { fr, en, ar, ary } });

  C.l1.alt = [
    A('visual',
      R`<p>Imagine deux graphes l’un sous l’autre, pour une bobine pure : en haut $i(t)$, en bas $u(t)$. Là où la courbe de $i$ est plate, $u$ est nulle. Là où $i$ monte vite, $u$ est grande et positive. Là où $i$ descend, $u$ est négative.</p><p>La bobine « lit » la <strong>pente</strong> de la courbe du haut, jamais sa hauteur : un courant énorme mais constant ne donne aucune tension.</p>`,
      R`<p>Picture two graphs one above the other, for a pure coil: $i(t)$ on top, $u(t)$ below. Where the curve of $i$ is flat, $u$ is zero. Where $i$ rises quickly, $u$ is large and positive. Where $i$ falls, $u$ is negative.</p><p>The coil “reads” the <strong>slope</strong> of the top curve, never its height: a huge but constant current gives no voltage.</p>`,
      R`<p>تخيل مبيانين أحدهما تحت الآخر، لوشيعة مثالية: في الأعلى $i(t)$ وفي الأسفل $u(t)$. حيث يكون منحنى $i$ أفقيا يكون $u$ منعدما. وحيث يتزايد $i$ بسرعة يكون $u$ كبيرا وموجبا. وحيث يتناقص $i$ يكون $u$ سالبا.</p><p>الوشيعة «تقرأ» <strong>ميل</strong> المنحنى العلوي، لا ارتفاعه: تيار كبير جدا لكنه ثابت لا يعطي أي توتر.</p>`,
      R`<p>تخيل جوج مبيانات واحد تحت الآخر، لبوبين pure: الفوق $i(t)$ والتحت $u(t)$. فين المنحنى ديال $i$ ناعس (أفقي)، $u$ صفر. فين $i$ كيطلع بالزربة، $u$ كبيرة وموجبة. فين $i$ كيهبط، $u$ سالبة.</p><p>La bobine كتقرا <strong>الميل</strong> ديال المنحنى اللي الفوق، عمرها ما كتقرا العلو ديالو: تيار كبير بزاف ولكن ثابت ما كيعطي حتى توتر.</p>`),
    A('example',
      R`<p>Bobine pure de $L=0{,}5\,\text{H}$, trois situations :</p><ul><li>$i$ augmente de $2\,\text{A}$ par seconde : $u=0{,}5\times2=1\,\text{V}$ ;</li><li>$i$ reste bloqué à $3\,\text{A}$ : $u=0$, malgré les $3\,\text{A}$ ;</li><li>$i$ diminue de $4\,\text{A}$ par seconde : $u=0{,}5\times(-4)=-2\,\text{V}$.</li></ul><p>C’est toujours $\frac{di}{dt}$ qui compte, et son signe donne le signe de la tension.</p>`,
      R`<p>Pure coil with $L=0.5\,\text{H}$, three situations:</p><ul><li>$i$ increases by $2\,\text{A}$ per second: $u=0.5\times2=1\,\text{V}$;</li><li>$i$ stays at $3\,\text{A}$: $u=0$, despite the $3\,\text{A}$;</li><li>$i$ decreases by $4\,\text{A}$ per second: $u=0.5\times(-4)=-2\,\text{V}$.</li></ul><p>It is always $\frac{di}{dt}$ that matters, and its sign gives the sign of the voltage.</p>`,
      R`<p>وشيعة مثالية $L=0{,}5\,\text{H}$، ثلاث حالات:</p><ul><li>يتزايد $i$ بـ $2\,\text{A}$ كل ثانية: $u=0{,}5\times2=1\,\text{V}$؛</li><li>يبقى $i$ ثابتا عند $3\,\text{A}$: $u=0$ رغم الـ $3\,\text{A}$؛</li><li>يتناقص $i$ بـ $4\,\text{A}$ كل ثانية: $u=0{,}5\times(-4)=-2\,\text{V}$.</li></ul><p>المهم دائما هو $\frac{di}{dt}$، وإشارته تعطي إشارة التوتر.</p>`,
      R`<p>Bobine pure ديال $L=0{,}5\,\text{H}$، ثلاثة د الحالات:</p><ul><li>$i$ كيزيد بـ $2\,\text{A}$ فكل ثانية: $u=0{,}5\times2=1\,\text{V}$؛</li><li>$i$ واقف فـ $3\,\text{A}$: $u=0$، واخا كاين $3\,\text{A}$؛</li><li>$i$ كينقص بـ $4\,\text{A}$ فكل ثانية: $u=0{,}5\times(-4)=-2\,\text{V}$.</li></ul><p>ديما $\frac{di}{dt}$ هي اللي كتحكم، والإشارة ديالها كتعطي الإشارة ديال التوتر.</p>`),
  ];

  C.l2.alt = [
    A('steps',
      R`<p>Pour écrire $u_L$ sans te tromper, quatre questions dans l’ordre :</p><ol><li>Suis-je en convention récepteur (flèches de $u_L$ et de $i$ opposées) ?</li><li>La part du fil : $r\,i$.</li><li>La part de la variation : $+\,L\frac{di}{dt}$.</li><li>Simplifier selon la situation : si $i$ est constant, il reste $r\,i$ ; si $r\simeq0$, il reste $L\frac{di}{dt}$.</li></ol>`,
      R`<p>To write $u_L$ without mistakes, four questions in order:</p><ol><li>Am I in receiver convention (arrows of $u_L$ and $i$ opposite)?</li><li>The wire’s part: $r\,i$.</li><li>The change part: $+\,L\frac{di}{dt}$.</li><li>Simplify for the situation: if $i$ is constant, $r\,i$ remains; if $r\simeq0$, $L\frac{di}{dt}$ remains.</li></ol>`,
      R`<p>لكتابة $u_L$ دون خطأ، أربعة أسئلة بالترتيب:</p><ol><li>هل أنا في اصطلاح مستقبل (سهما $u_L$ و $i$ متعاكسان)؟</li><li>نصيب السلك: $r\,i$.</li><li>نصيب التغير: $+\,L\frac{di}{dt}$.</li><li>التبسيط حسب الوضعية: إذا كان $i$ ثابتا يبقى $r\,i$؛ وإذا كان $r\simeq0$ يبقى $L\frac{di}{dt}$.</li></ol>`,
      R`<p>باش تكتب $u_L$ بلا غلط، ربعة د الأسئلة بالترتيب:</p><ol><li>واش أنا en convention récepteur (السهم ديال $u_L$ عكس السهم ديال $i$)؟</li><li>نصيب السلك: $r\,i$.</li><li>نصيب التبدال: $+\,L\frac{di}{dt}$.</li><li>نبسطو على حساب الحالة: إلا كان $i$ ثابت كيبقى $r\,i$؛ وإلا كانت $r\simeq0$ كيبقى $L\frac{di}{dt}$.</li></ol>`),
    A('example',
      R`<p>Bobine $L=0{,}2\,\text{H}$, $r=5\,\Omega$. À un instant où $i=0{,}4\,\text{A}$ et $\frac{di}{dt}=10\,\text{A}\cdot\text{s}^{-1}$ :</p><p>$$u_L=5\times0{,}4+0{,}2\times10=2+2=4\,\text{V}.$$</p><p>Plus tard, en régime permanent avec $i=0{,}6\,\text{A}$ : $u_L=5\times0{,}6=3\,\text{V}$. Pas $0$ : le fil est toujours là.</p>`,
      R`<p>Coil $L=0.2\,\text{H}$, $r=5\,\Omega$. At an instant when $i=0.4\,\text{A}$ and $\frac{di}{dt}=10\,\text{A}\cdot\text{s}^{-1}$:</p><p>$$u_L=5\times0.4+0.2\times10=2+2=4\,\text{V}.$$</p><p>Later, in steady state with $i=0.6\,\text{A}$: $u_L=5\times0.6=3\,\text{V}$. Not $0$: the wire is still there.</p>`,
      R`<p>وشيعة $L=0{,}2\,\text{H}$ و $r=5\,\Omega$. في لحظة يكون فيها $i=0{,}4\,\text{A}$ و $\frac{di}{dt}=10\,\text{A}\cdot\text{s}^{-1}$:</p><p>$$u_L=5\times0{,}4+0{,}2\times10=2+2=4\,\text{V}.$$</p><p>لاحقا، في النظام الدائم مع $i=0{,}6\,\text{A}$: $u_L=5\times0{,}6=3\,\text{V}$. وليس $0$: السلك ما زال موجودا.</p>`,
      R`<p>Bobine $L=0{,}2\,\text{H}$ و $r=5\,\Omega$. فواحد اللحظة فيها $i=0{,}4\,\text{A}$ و $\frac{di}{dt}=10\,\text{A}\cdot\text{s}^{-1}$:</p><p>$$u_L=5\times0{,}4+0{,}2\times10=2+2=4\,\text{V}.$$</p><p>من بعد، فالـ régime permanent مع $i=0{,}6\,\text{A}$: $u_L=5\times0{,}6=3\,\text{V}$. ماشي $0$: السلك مازال كاين.</p>`),
  ];

  C.l3.alt = [
    A('visual',
      R`<p>Dessine $u_2$ : une ligne en dents de scie. Sous chaque segment, trace un trait horizontal : en haut quand $u_2$ descend, en bas quand $u_2$ monte (à cause du signe moins dans $u_1=-\frac LR\frac{du_2}{dt}$).</p><p>Ce dessin en marches, c’est le créneau de $u_1$ : la bobine transforme chaque segment de pente constante en un palier.</p>`,
      R`<p>Draw $u_2$: a sawtooth line. Under each segment, draw a horizontal line: high when $u_2$ falls, low when $u_2$ rises (because of the minus sign in $u_1=-\frac LR\frac{du_2}{dt}$).</p><p>That stepped drawing is the square wave of $u_1$: the coil turns each constant-slope segment into a plateau.</p>`,
      R`<p>ارسم $u_2$: خط على شكل أسنان منشار. تحت كل قطعة ارسم خطا أفقيا: في الأعلى عندما يتناقص $u_2$، وفي الأسفل عندما يتزايد (بسبب إشارة ناقص في $u_1=-\frac LR\frac{du_2}{dt}$).</p><p>هذا الرسم المدرج هو الإشارة المربعة لـ $u_1$: الوشيعة تحول كل قطعة ثابتة الميل إلى عتبة.</p>`,
      R`<p>رسم $u_2$: خط بحال السنان ديال المنشار. تحت كل قطعة، رسم خط أفقي: الفوق ملي $u_2$ كيهبط، والتحت ملي $u_2$ كيطلع (بسبب الناقص فـ $u_1=-\frac LR\frac{du_2}{dt}$).</p><p>هاد الرسم بالدروج هو le créneau ديال $u_1$: la bobine كتحول كل قطعة ميلها ثابت لـ palier.</p>`),
    A('proof',
      R`<p>Vérifions la formule par les unités. $\frac{u_1\,R}{du_2/dt}$ est en $\frac{\text{V}\cdot\Omega}{\text{V}\cdot\text{s}^{-1}}=\Omega\cdot\text{s}$. Or $\tau=\frac LR$ est un temps, donc $1\,\text{H}=1\,\Omega\cdot\text{s}$ : la formule donne bien des henrys.</p><p>Et le signe moins ? $u_1$ et $\frac{du_2}{dt}$ sont toujours de signes contraires, donc $L$ sort positive, comme il se doit.</p>`,
      R`<p>Let us check the formula with units. $\frac{u_1\,R}{du_2/dt}$ is in $\frac{\text{V}\cdot\Omega}{\text{V}\cdot\text{s}^{-1}}=\Omega\cdot\text{s}$. Since $\tau=\frac LR$ is a time, $1\,\text{H}=1\,\Omega\cdot\text{s}$: the formula does give henries.</p><p>And the minus sign? $u_1$ and $\frac{du_2}{dt}$ always have opposite signs, so $L$ comes out positive, as it must.</p>`,
      R`<p>لنتحقق من الصيغة بالوحدات. $\frac{u_1\,R}{du_2/dt}$ وحدتها $\frac{\text{V}\cdot\Omega}{\text{V}\cdot\text{s}^{-1}}=\Omega\cdot\text{s}$. وبما أن $\tau=\frac LR$ زمن، فإن $1\,\text{H}=1\,\Omega\cdot\text{s}$: الصيغة تعطي فعلا الهنري.</p><p>وإشارة ناقص؟ $u_1$ و $\frac{du_2}{dt}$ دائما متعاكسان في الإشارة، فيخرج $L$ موجبا كما يجب.</p>`,
      R`<p>نتأكدو من الصيغة بالوحدات. $\frac{u_1\,R}{du_2/dt}$ بالـ $\frac{\text{V}\cdot\Omega}{\text{V}\cdot\text{s}^{-1}}=\Omega\cdot\text{s}$. وحيت $\tau=\frac LR$ زمن، $1\,\text{H}=1\,\Omega\cdot\text{s}$: الصيغة كتعطي فعلا henry.</p><p>والناقص؟ $u_1$ و $\frac{du_2}{dt}$ ديما عندهم إشارات متعاكسة، إذن $L$ كتخرج موجبة، كيف خاص.</p>`),
  ];

  C.l4.alt = [
    A('steps',
      R`<p>Raisonne en trois moments après la fermeture :</p><ol><li><strong>Juste après :</strong> $i$ doit monter, $\frac{di}{dt}$ est maximal, la bobine s’y oppose le plus ; $L_2$ reste faible.</li><li><strong>Pendant la montée :</strong> $\frac{di}{dt}$ diminue, l’opposition aussi ; $L_2$ s’éclaire peu à peu.</li><li><strong>À la fin :</strong> $\frac{di}{dt}=0$, plus d’opposition ; la bobine ne vaut plus que $r=R$, les deux lampes sont identiques.</li></ol>`,
      R`<p>Reason in three moments after closing:</p><ol><li><strong>Just after:</strong> $i$ must rise, $\frac{di}{dt}$ is largest, the coil opposes it most; $L_2$ stays dim.</li><li><strong>During the rise:</strong> $\frac{di}{dt}$ decreases, and so does the opposition; $L_2$ gradually lights up.</li><li><strong>At the end:</strong> $\frac{di}{dt}=0$, no more opposition; the coil is just $r=R$, both lamps are identical.</li></ol>`,
      R`<p>استدل على ثلاث لحظات بعد الإغلاق:</p><ol><li><strong>مباشرة بعده:</strong> يجب أن يرتفع $i$، و $\frac{di}{dt}$ أقصى، فتعارضه الوشيعة أكثر؛ يبقى $L_2$ ضعيف الإضاءة.</li><li><strong>أثناء الارتفاع:</strong> يتناقص $\frac{di}{dt}$ وتتناقص المعارضة؛ يضيء $L_2$ تدريجيا.</li><li><strong>في النهاية:</strong> $\frac{di}{dt}=0$، لا معارضة؛ الوشيعة مجرد $r=R$، والمصباحان متماثلان.</li></ol>`,
      R`<p>فكر فثلاثة د اللحظات من بعد الإغلاق:</p><ol><li><strong>غير من بعد:</strong> $i$ خاصو يطلع، $\frac{di}{dt}$ فالأقصى ديالها، و la bobine كتقاوم أكثر؛ $L_2$ كتبقى ضعيفة.</li><li><strong>فوقت الطلوع:</strong> $\frac{di}{dt}$ كتنقص، والمقاومة حتى هي؛ $L_2$ كتشعل شوية بشوية.</li><li><strong>فاللخر:</strong> $\frac{di}{dt}=0$، ما بقات مقاومة؛ la bobine ولات غير $r=R$، وجوج اللولات بحال بحال.</li></ol>`),
    A('example',
      R`<p>Quand on ouvre l’interrupteur qui alimente un électroaimant puissant, on voit parfois une petite étincelle entre les contacts. Le courant qui passait est forcé de s’annuler en un temps minuscule : $\left|\frac{di}{dt}\right|$ énorme, donc $|u_L|$ énorme, assez pour que l’air entre les contacts devienne conducteur un instant.</p>`,
      R`<p>When you open the switch feeding a powerful electromagnet, you sometimes see a small spark between the contacts. The current is forced to drop to zero in a tiny time: $\left|\frac{di}{dt}\right|$ is huge, so $|u_L|$ is huge, enough to make the air between the contacts conduct for an instant.</p>`,
      R`<p>عند فتح قاطع التيار الذي يغذي مغناطيسا كهربائيا قويا، تظهر أحيانا شرارة صغيرة بين التماسات. يُجبر التيار على الانعدام في زمن قصير جدا: $\left|\frac{di}{dt}\right|$ كبير جدا، إذن $|u_L|$ كبير جدا، بما يكفي لجعل الهواء بين التماسات موصلا لحظة.</p>`,
      R`<p>ملي كنحلو l’interrupteur اللي كيغذي électroaimant قوي، كنشوفو مرات étincelle صغيرة بين les contacts. التيار كيتجبر يولي صفر فوقت قصير بزاف: $\left|\frac{di}{dt}\right|$ كبيرة بزاف، إذن $|u_L|$ كبيرة بزاف، كافية باش الهوا بين les contacts يوصل التيار واحد اللحظة.</p>`),
  ];

  C.l5.alt = [
    A('proof',
      R`<p>Contrôle l’équation à ses deux extrémités, sans la résoudre :</p><ul><li>à $t=0$ : $i=0$, donc $L\frac{di}{dt}=E$, soit $\frac{di}{dt}=\frac EL$ : le courant démarre avec cette pente ;</li><li>en régime permanent : $\frac{di}{dt}=0$, donc $R_T\,i=E$ et $i=\frac{E}{R_T}$.</li></ul><p>L’équation contient déjà le départ et l’arrivée. Fais ces deux contrôles sur toute équation que tu établis.</p>`,
      R`<p>Check the equation at both ends, without solving it:</p><ul><li>at $t=0$: $i=0$, so $L\frac{di}{dt}=E$, i.e. $\frac{di}{dt}=\frac EL$: the current starts with this slope;</li><li>in steady state: $\frac{di}{dt}=0$, so $R_T\,i=E$ and $i=\frac{E}{R_T}$.</li></ul><p>The equation already contains the start and the finish. Make these two checks on every equation you derive.</p>`,
      R`<p>تحقق من المعادلة عند طرفيها دون حلها:</p><ul><li>عند $t=0$: $i=0$ إذن $L\frac{di}{dt}=E$، أي $\frac{di}{dt}=\frac EL$: ينطلق التيار بهذا الميل؛</li><li>في النظام الدائم: $\frac{di}{dt}=0$ إذن $R_T\,i=E$ و $i=\frac{E}{R_T}$.</li></ul><p>المعادلة تتضمن الانطلاق والوصول. قم بهذين التحققين على كل معادلة تثبتها.</p>`,
      R`<p>تأكد من المعادلة فالطرفين ديالها، بلا ما تحلها:</p><ul><li>فـ $t=0$: $i=0$، إذن $L\frac{di}{dt}=E$، يعني $\frac{di}{dt}=\frac EL$: التيار كيبدا بهاد الميل؛</li><li>فالـ régime permanent: $\frac{di}{dt}=0$، إذن $R_T\,i=E$ و $i=\frac{E}{R_T}$.</li></ul><p>المعادلة فيها من قبل البداية والوصول. دير هاد جوج التحققات على أي معادلة كتلقاها.</p>`),
    A('example',
      R`<p>Avec $E=6\,\text{V}$, $R=50\,\Omega$, $r=10\,\Omega$ et $L=0{,}3\,\text{H}$ : $R_T=60\,\Omega$ et l’équation est</p><p>$$0{,}3\,\frac{di}{dt}+60\,i=6\quad\Longleftrightarrow\quad 0{,}005\,\frac{di}{dt}+i=0{,}1.$$</p><p>On y lit directement $\tau=5\,\text{ms}$ et le courant final $0{,}1\,\text{A}$.</p>`,
      R`<p>With $E=6\,\text{V}$, $R=50\,\Omega$, $r=10\,\Omega$ and $L=0.3\,\text{H}$: $R_T=60\,\Omega$ and the equation is</p><p>$$0.3\,\frac{di}{dt}+60\,i=6\quad\Longleftrightarrow\quad 0.005\,\frac{di}{dt}+i=0.1.$$</p><p>You read $\tau=5\,\text{ms}$ and the final current $0.1\,\text{A}$ straight from it.</p>`,
      R`<p>مع $E=6\,\text{V}$ و $R=50\,\Omega$ و $r=10\,\Omega$ و $L=0{,}3\,\text{H}$: $R_T=60\,\Omega$ والمعادلة هي</p><p>$$0{,}3\,\frac{di}{dt}+60\,i=6\quad\Longleftrightarrow\quad 0{,}005\,\frac{di}{dt}+i=0{,}1.$$</p><p>نقرأ منها مباشرة $\tau=5\,\text{ms}$ والتيار النهائي $0{,}1\,\text{A}$.</p>`,
      R`<p>مع $E=6\,\text{V}$، $R=50\,\Omega$، $r=10\,\Omega$ و $L=0{,}3\,\text{H}$: $R_T=60\,\Omega$ والمعادلة هي</p><p>$$0{,}3\,\frac{di}{dt}+60\,i=6\quad\Longleftrightarrow\quad 0{,}005\,\frac{di}{dt}+i=0{,}1.$$</p><p>كنقراو منها نيشان $\tau=5\,\text{ms}$ والتيار النهائي $0{,}1\,\text{A}$.</p>`),
  ];

  C.l6.alt = [
    A('steps',
      R`<p>La méthode tient en quatre gestes, toujours les mêmes :</p><ol><li>dériver la forme proposée ;</li><li>remplacer dans l’équation ;</li><li>écrire « $(\dots)\,e^{-mt}$ + constante = constante », annuler le coefficient de l’exponentielle (→ $m$) puis égaler les constantes (→ $B$) ;</li><li>utiliser $i(0)$ (→ $A$).</li></ol><p>L’ordre compte : l’équation d’abord ($m$ et $B$), la condition initiale ensuite ($A$).</p>`,
      R`<p>The method is four moves, always the same:</p><ol><li>differentiate the proposed form;</li><li>substitute into the equation;</li><li>write “$(\dots)\,e^{-mt}$ + constant = constant”, cancel the coefficient of the exponential (→ $m$), then equate constants (→ $B$);</li><li>use $i(0)$ (→ $A$).</li></ol><p>Order matters: the equation first ($m$ and $B$), the initial condition last ($A$).</p>`,
      R`<p>الطريقة أربع حركات، هي نفسها دائما:</p><ol><li>اشتقاق الشكل المقترح؛</li><li>التعويض في المعادلة؛</li><li>كتابة «$(\dots)\,e^{-mt}$ + ثابتة = ثابتة»، ثم إلغاء معامل الأسية (← $m$) ومساواة الثوابت (← $B$)؛</li><li>استعمال $i(0)$ (← $A$).</li></ol><p>الترتيب مهم: المعادلة أولا ($m$ و $B$)، ثم الشرط البدئي ($A$).</p>`,
      R`<p>الطريقة هي ربعة د الحركات، ديما هي هي:</p><ol><li>نشتقو الشكل المقترح؛</li><li>نعوضو فالمعادلة؛</li><li>نكتبو «$(\dots)\,e^{-mt}$ + ثابتة = ثابتة»، نديرو المعامل ديال l’exponentielle صفر (← $m$)، ومن بعد نساويو الثوابت (← $B$)؛</li><li>نستعملو $i(0)$ (← $A$).</li></ol><p>الترتيب مهم: المعادلة هي اللولة ($m$ و $B$)، والشرط البدئي من بعد ($A$).</p>`),
    A('visual',
      R`<p>Trace la droite horizontale $i=\frac{E}{R_T}$ : c’est $B$, la ligne d’arrivée. La courbe part de $0$, donc à une distance $\frac{E}{R_T}$ sous cette ligne.</p><p>Le terme $A\,e^{-mt}$ est exactement cet écart entre la courbe et la ligne d’arrivée : il vaut $-\frac{E}{R_T}$ au départ et fond exponentiellement. $m$ dit à quelle vitesse il fond.</p>`,
      R`<p>Draw the horizontal line $i=\frac{E}{R_T}$: that is $B$, the finish line. The curve starts at $0$, so a distance $\frac{E}{R_T}$ below that line.</p><p>The term $A\,e^{-mt}$ is exactly this gap between the curve and the finish line: it equals $-\frac{E}{R_T}$ at the start and melts away exponentially. $m$ tells how fast it melts.</p>`,
      R`<p>ارسم المستقيم الأفقي $i=\frac{E}{R_T}$: إنه $B$، خط الوصول. ينطلق المنحنى من $0$، أي على مسافة $\frac{E}{R_T}$ تحت هذا الخط.</p><p>الحد $A\,e^{-mt}$ هو بالضبط هذا الفرق بين المنحنى وخط الوصول: يساوي $-\frac{E}{R_T}$ في البداية ويتلاشى أسيا. و $m$ يحدد سرعة تلاشيه.</p>`,
      R`<p>رسم الخط الأفقي $i=\frac{E}{R_T}$: هادا هو $B$، خط الوصول. المنحنى كيبدا من $0$، يعني تحت هاد الخط بمسافة $\frac{E}{R_T}$.</p><p>الطرف $A\,e^{-mt}$ هو بالضبط هاد الفرق بين المنحنى وخط الوصول: كيساوي $-\frac{E}{R_T}$ فالبداية وكيدوب بشكل أسي. و $m$ كتقول بأي سرعة كيدوب.</p>`),
  ];

  C.l7.alt = [
    A('example',
      R`<p>Bobine $L=0{,}1\,\text{H}$ avec $R_T=100\,\Omega$ : $\tau=1\,\text{ms}$, le courant est établi en $5\,\text{ms}$ environ.</p><ul><li>Avec une bobine de $L=1\,\text{H}$ : $\tau=10\,\text{ms}$, dix fois plus lent.</li><li>Avec $L=0{,}1\,\text{H}$ mais $R_T=200\,\Omega$ : $\tau=0{,}5\,\text{ms}$, deux fois plus rapide, vers un courant final deux fois plus petit.</li></ul>`,
      R`<p>Coil $L=0.1\,\text{H}$ with $R_T=100\,\Omega$: $\tau=1\,\text{ms}$, the current is established in about $5\,\text{ms}$.</p><ul><li>With a coil of $L=1\,\text{H}$: $\tau=10\,\text{ms}$, ten times slower.</li><li>With $L=0.1\,\text{H}$ but $R_T=200\,\Omega$: $\tau=0.5\,\text{ms}$, twice as fast, towards a final current half as large.</li></ul>`,
      R`<p>وشيعة $L=0{,}1\,\text{H}$ مع $R_T=100\,\Omega$: $\tau=1\,\text{ms}$، ويُقام التيار في حوالي $5\,\text{ms}$.</p><ul><li>مع وشيعة $L=1\,\text{H}$: $\tau=10\,\text{ms}$، أبطأ بعشر مرات.</li><li>مع $L=0{,}1\,\text{H}$ لكن $R_T=200\,\Omega$: $\tau=0{,}5\,\text{ms}$، أسرع بمرتين، نحو تيار نهائي أصغر بمرتين.</li></ul>`,
      R`<p>Bobine $L=0{,}1\,\text{H}$ مع $R_T=100\,\Omega$: $\tau=1\,\text{ms}$، والتيار كيتأسس فتقريبا $5\,\text{ms}$.</p><ul><li>مع bobine ديال $L=1\,\text{H}$: $\tau=10\,\text{ms}$، أبطأ بعشرة د المرات.</li><li>مع $L=0{,}1\,\text{H}$ ولكن $R_T=200\,\Omega$: $\tau=0{,}5\,\text{ms}$، أسرع بجوج د المرات، نحو تيار نهائي صغر بجوج د المرات.</li></ul>`),
    A('analogy',
      R`<p>Un seau rempli par un robinet, avec un trou au fond. Au début l’eau monte vite ; puis de plus en plus lentement, car plus le niveau est haut, plus le trou laisse fuir. Le niveau final est atteint quand la fuite compense exactement le robinet.</p><p>$\tau$ joue le rôle du temps caractéristique de ce remplissage : au bout de $\tau$, on est à 63 % du niveau final ; au bout de $5\tau$, on y est presque.</p>`,
      R`<p>A bucket filled by a tap, with a hole in the bottom. At first the water rises fast; then more and more slowly, since the higher the level, the more leaks out. The final level is reached when the leak exactly balances the tap.</p><p>$\tau$ plays the role of the characteristic time of this filling: after $\tau$, the level is at 63 % of its final value; after $5\tau$, it is almost there.</p>`,
      R`<p>دلو يُملأ من صنبور وفي قعره ثقب. في البداية يرتفع الماء بسرعة، ثم ببطء متزايد، لأنه كلما ارتفع المستوى زاد ما يتسرب من الثقب. يُبلغ المستوى النهائي عندما يعوض التسرب الصنبور تماما.</p><p>يلعب $\tau$ دور الزمن المميز لهذا الملء: بعد $\tau$ نكون عند 63 % من المستوى النهائي، وبعد $5\tau$ نكون قد بلغناه تقريبا.</p>`,
      R`<p>سطل كيعمر من روبيني، وفيه ثقبة فالقاع. فالبداية الما كيطلع بالزربة؛ ومن بعد بشوية وبشوية، حيت كلما طلع المستوى، كلما خرج الما كثر من الثقبة. المستوى النهائي كيتوصل ملي اللي كيخرج كيعوض بالضبط اللي كيدخل.</p><p>$\tau$ كيلعب دور الزمن المميز ديال هاد العمارة: من بعد $\tau$ كنكونو فـ 63 % من المستوى النهائي؛ ومن بعد $5\tau$ كنكونو تقريبا وصلنا.</p>`),
  ];

  C.l8.alt = [
    A('steps',
      R`<p>Recette pour passer de l’équation en $i$ à l’équation en n’importe quelle grandeur $y$ :</p><ol><li>trouver une relation qui donne $i$ en fonction de $y$ ;</li><li>la dériver pour obtenir $\frac{di}{dt}$ ;</li><li>remplacer $i$ et $\frac{di}{dt}$ ;</li><li>multiplier pour chasser les fractions, puis ranger en $a\frac{dy}{dt}+b\,y=c$.</li></ol><p>Contrôle : $\frac ab$ doit retomber sur $\frac{L}{R_T}$.</p>`,
      R`<p>Recipe to go from the equation in $i$ to the equation in any quantity $y$:</p><ol><li>find a relation giving $i$ in terms of $y$;</li><li>differentiate it to get $\frac{di}{dt}$;</li><li>substitute $i$ and $\frac{di}{dt}$;</li><li>multiply to clear fractions, then arrange as $a\frac{dy}{dt}+b\,y=c$.</li></ol><p>Check: $\frac ab$ must come back to $\frac{L}{R_T}$.</p>`,
      R`<p>وصفة للانتقال من المعادلة بدلالة $i$ إلى المعادلة بدلالة أي مقدار $y$:</p><ol><li>إيجاد علاقة تعطي $i$ بدلالة $y$؛</li><li>اشتقاقها للحصول على $\frac{di}{dt}$؛</li><li>تعويض $i$ و $\frac{di}{dt}$؛</li><li>الضرب لإزالة الكسور، ثم الترتيب على شكل $a\frac{dy}{dt}+b\,y=c$.</li></ol><p>تحقق: يجب أن يعود $\frac ab$ إلى $\frac{L}{R_T}$.</p>`,
      R`<p>الوصفة باش تدوز من المعادلة ديال $i$ للمعادلة ديال أي مقدار $y$:</p><ol><li>لقا علاقة كتعطي $i$ بدلالة $y$؛</li><li>اشتقها باش تلقى $\frac{di}{dt}$؛</li><li>عوض $i$ و $\frac{di}{dt}$؛</li><li>ضرب باش تحيد الكسور، ومن بعد رتب على شكل $a\frac{dy}{dt}+b\,y=c$.</li></ol><p>التحقق: $\frac ab$ خاصها ترجع $\frac{L}{R_T}$.</p>`),
    A('proof',
      R`<p>Vérifie $L\frac{du_L}{dt}+R_T\,u_L=rE$ sans refaire le calcul :</p><ul><li>en régime permanent, $\frac{du_L}{dt}=0$ donne $u_L=\frac{rE}{R_T}=r\,I_P$ : c’est bien la tension d’un fil de résistance $r$ traversé par $I_P$ ✓ ;</li><li>si $r=0$, le second membre s’annule : une bobine pure a une tension nulle en régime permanent ✓.</li></ul><p>Deux cas connus, deux accords : l’équation est crédible.</p>`,
      R`<p>Check $L\frac{du_L}{dt}+R_T\,u_L=rE$ without redoing the calculation:</p><ul><li>in steady state, $\frac{du_L}{dt}=0$ gives $u_L=\frac{rE}{R_T}=r\,I_P$: indeed the voltage of a wire of resistance $r$ carrying $I_P$ ✓;</li><li>if $r=0$, the right-hand side vanishes: a pure coil has zero voltage in steady state ✓.</li></ul><p>Two known cases, two matches: the equation is credible.</p>`,
      R`<p>تحقق من $L\frac{du_L}{dt}+R_T\,u_L=rE$ دون إعادة الحساب:</p><ul><li>في النظام الدائم، $\frac{du_L}{dt}=0$ يعطي $u_L=\frac{rE}{R_T}=r\,I_P$: وهو فعلا توتر سلك مقاومته $r$ يمر فيه $I_P$ ✓؛</li><li>إذا كان $r=0$ ينعدم الطرف الثاني: الوشيعة المثالية توترها منعدم في النظام الدائم ✓.</li></ul><p>حالتان معروفتان وتوافقان: المعادلة مقنعة.</p>`,
      R`<p>تأكد من $L\frac{du_L}{dt}+R_T\,u_L=rE$ بلا ما تعاود الحساب:</p><ul><li>فالـ régime permanent، $\frac{du_L}{dt}=0$ كتعطي $u_L=\frac{rE}{R_T}=r\,I_P$: وهادا فعلا التوتر ديال سلك ديال $r$ كيدوز فيه $I_P$ ✓؛</li><li>إلا كانت $r=0$، le second membre كيولي صفر: bobine pure التوتر ديالها صفر فالـ régime permanent ✓.</li></ul><p>جوج حالات معروفين، وجوج توافقات: المعادلة معقولة.</p>`),
  ];

  C.l9.alt = [
    A('visual',
      R`<p>Superpose trois courbes sur le même graphe : la droite horizontale $E$ en haut, $u_R$ qui monte de $0$ vers $\frac{RE}{R_T}$, $u_L$ qui descend de $E$ vers $\frac{rE}{R_T}$.</p><p>À n’importe quel instant, la hauteur de $u_R$ plus la hauteur de $u_L$ donne exactement la hauteur de $E$. Si tu connais une courbe, tu dessines l’autre par différence.</p>`,
      R`<p>Draw three curves on the same graph: the horizontal line $E$ at the top, $u_R$ rising from $0$ towards $\frac{RE}{R_T}$, $u_L$ falling from $E$ towards $\frac{rE}{R_T}$.</p><p>At any instant, the height of $u_R$ plus the height of $u_L$ gives exactly the height of $E$. Know one curve, and you draw the other by difference.</p>`,
      R`<p>ارسم ثلاثة منحنيات على نفس المبيان: المستقيم الأفقي $E$ في الأعلى، و $u_R$ الذي يرتفع من $0$ نحو $\frac{RE}{R_T}$، و $u_L$ الذي ينخفض من $E$ نحو $\frac{rE}{R_T}$.</p><p>في أي لحظة، ارتفاع $u_R$ زائد ارتفاع $u_L$ يساوي بالضبط ارتفاع $E$. إذا عرفت منحنى رسمت الآخر بالفرق.</p>`,
      R`<p>رسم ثلاثة د المنحنيات فنفس المبيان: الخط الأفقي $E$ الفوق، و $u_R$ اللي كتطلع من $0$ لـ $\frac{RE}{R_T}$، و $u_L$ اللي كتهبط من $E$ لـ $\frac{rE}{R_T}$.</p><p>فأي لحظة، العلو ديال $u_R$ زايد العلو ديال $u_L$ كيعطي بالضبط العلو ديال $E$. إلا عرفتي منحنى، كترسم الآخر بالفرق.</p>`),
    A('example',
      R`<p>Avec $E=6\,\text{V}$, $R=90\,\Omega$, $r=10\,\Omega$ :</p><ul><li>à $t=0$ : $u_R=0$ et $u_L=6\,\text{V}$ ;</li><li>en régime permanent : $I_P=60\,\text{mA}$, $u_R=5{,}4\,\text{V}$ et $u_L=0{,}6\,\text{V}$.</li></ul><p>Contrôles : $5{,}4+0{,}6=6$ ✓ et $\frac{0{,}6}{5{,}4}=\frac19=\frac{10}{90}=\frac rR$ ✓.</p>`,
      R`<p>With $E=6\,\text{V}$, $R=90\,\Omega$, $r=10\,\Omega$:</p><ul><li>at $t=0$: $u_R=0$ and $u_L=6\,\text{V}$;</li><li>in steady state: $I_P=60\,\text{mA}$, $u_R=5.4\,\text{V}$ and $u_L=0.6\,\text{V}$.</li></ul><p>Checks: $5.4+0.6=6$ ✓ and $\frac{0.6}{5.4}=\frac19=\frac{10}{90}=\frac rR$ ✓.</p>`,
      R`<p>مع $E=6\,\text{V}$ و $R=90\,\Omega$ و $r=10\,\Omega$:</p><ul><li>عند $t=0$: $u_R=0$ و $u_L=6\,\text{V}$؛</li><li>في النظام الدائم: $I_P=60\,\text{mA}$ و $u_R=5{,}4\,\text{V}$ و $u_L=0{,}6\,\text{V}$.</li></ul><p>تحقق: $5{,}4+0{,}6=6$ ✓ و $\frac{0{,}6}{5{,}4}=\frac19=\frac{10}{90}=\frac rR$ ✓.</p>`,
      R`<p>مع $E=6\,\text{V}$، $R=90\,\Omega$، $r=10\,\Omega$:</p><ul><li>فـ $t=0$: $u_R=0$ و $u_L=6\,\text{V}$؛</li><li>فالـ régime permanent: $I_P=60\,\text{mA}$، $u_R=5{,}4\,\text{V}$ و $u_L=0{,}6\,\text{V}$.</li></ul><p>التحقق: $5{,}4+0{,}6=6$ ✓ و $\frac{0{,}6}{5{,}4}=\frac19=\frac{10}{90}=\frac rR$ ✓.</p>`),
  ];

  C.l10.alt = [
    A('example',
      R`<p>L’équation $0{,}02\,\frac{du_R}{dt}+4\,u_R=20$ : $a=0{,}02$, $b=4$, $c=20$. Donc $\tau=\frac{0{,}02}{4}=5\,\text{ms}$ et $u_{R,\infty}=\frac{20}{4}=5\,\text{V}$.</p><p>Si elle était écrite $0{,}02\,\frac{du_R}{dt}=20-4\,u_R$, il faudrait d’abord ramener $4\,u_R$ à gauche : sinon on lirait $b=-4$, et un $\tau$ négatif.</p>`,
      R`<p>The equation $0.02\,\frac{du_R}{dt}+4\,u_R=20$: $a=0.02$, $b=4$, $c=20$. So $\tau=\frac{0.02}{4}=5\,\text{ms}$ and $u_{R,\infty}=\frac{20}{4}=5\,\text{V}$.</p><p>If it were written $0.02\,\frac{du_R}{dt}=20-4\,u_R$, you would first bring $4\,u_R$ to the left: otherwise you would read $b=-4$, and a negative $\tau$.</p>`,
      R`<p>المعادلة $0{,}02\,\frac{du_R}{dt}+4\,u_R=20$: $a=0{,}02$ و $b=4$ و $c=20$. إذن $\tau=\frac{0{,}02}{4}=5\,\text{ms}$ و $u_{R,\infty}=\frac{20}{4}=5\,\text{V}$.</p><p>لو كُتبت $0{,}02\,\frac{du_R}{dt}=20-4\,u_R$ لوجب أولا نقل $4\,u_R$ إلى اليسار: وإلا قرأنا $b=-4$ وحصلنا على $\tau$ سالب.</p>`,
      R`<p>المعادلة $0{,}02\,\frac{du_R}{dt}+4\,u_R=20$: $a=0{,}02$، $b=4$، $c=20$. إذن $\tau=\frac{0{,}02}{4}=5\,\text{ms}$ و $u_{R,\infty}=\frac{20}{4}=5\,\text{V}$.</p><p>وإلا كانت مكتوبة $0{,}02\,\frac{du_R}{dt}=20-4\,u_R$، خاصك تجيب $4\,u_R$ لليسار قبل: وإلا غادي تقرا $b=-4$ وتلقى $\tau$ سالب.</p>`),
    A('analogy',
      R`<p>Dans $a\frac{dy}{dt}+b\,y=c$, chaque coefficient a un rôle. $a$, devant la dérivée, est le <strong>frein</strong> : il s’oppose aux changements de $y$. $b$, devant $y$, est le <strong>rappel</strong> : il ramène $y$ vers sa valeur d’équilibre.</p><p>Un frein fort rend le système lent ; un rappel fort le rend rapide. D’où $\tau=\frac ab$ : le frein divisé par le rappel.</p>`,
      R`<p>In $a\frac{dy}{dt}+b\,y=c$, each coefficient has a role. $a$, in front of the derivative, is the <strong>brake</strong>: it opposes changes in $y$. $b$, in front of $y$, is the <strong>restoring pull</strong>: it brings $y$ back to its equilibrium value.</p><p>A strong brake makes the system slow; a strong pull makes it fast. Hence $\tau=\frac ab$: brake divided by pull.</p>`,
      R`<p>في $a\frac{dy}{dt}+b\,y=c$ لكل معامل دور. $a$، أمام المشتقة، هو <strong>الكابح</strong>: يعارض تغيرات $y$. و $b$، أمام $y$، هو <strong>الإرجاع</strong>: يعيد $y$ نحو قيمة توازنه.</p><p>كابح قوي يجعل المجموعة بطيئة، وإرجاع قوي يجعلها سريعة. ومن هنا $\tau=\frac ab$: الكابح مقسوما على الإرجاع.</p>`,
      R`<p>فـ $a\frac{dy}{dt}+b\,y=c$، كل معامل عندو دور. $a$، قدام المشتقة، هو <strong>الفران</strong>: كيقاوم التبدال ديال $y$. و $b$، قدام $y$، هو <strong>اللي كيرجع</strong>: كيرجع $y$ للقيمة ديال التوازن.</p><p>فران قوي كيخلي الدارة بطيئة؛ رجوع قوي كيخليها سريعة. على داكشي $\tau=\frac ab$: الفران تقسيم الرجوع.</p>`),
  ];

  C.l11.alt = [
    A('steps',
      R`<p>Compare avec l’établissement, point par point :</p><ul><li><strong>ce qui ne change pas :</strong> la boucle contient la bobine et $R$, donc $\tau=\frac{L}{R_T}$ ;</li><li><strong>ce qui change :</strong> plus de générateur, donc second membre $0$ et valeur finale $0$ ;</li><li><strong>ce qui change aussi :</strong> la condition initiale, $I_0$ au lieu de $0$.</li></ul><p>Mêmes outils, deux données changées : $i=I_0\,e^{-t/\tau}$.</p>`,
      R`<p>Compare with the build-up, point by point:</p><ul><li><strong>what stays:</strong> the loop contains the coil and $R$, so $\tau=\frac{L}{R_T}$;</li><li><strong>what changes:</strong> no generator, so right-hand side $0$ and final value $0$;</li><li><strong>what also changes:</strong> the initial condition, $I_0$ instead of $0$.</li></ul><p>Same tools, two data changed: $i=I_0\,e^{-t/\tau}$.</p>`,
      R`<p>قارن مع إقامة التيار نقطة بنقطة:</p><ul><li><strong>ما لا يتغير:</strong> الحلقة تضم الوشيعة و $R$، إذن $\tau=\frac{L}{R_T}$؛</li><li><strong>ما يتغير:</strong> لا مولد، إذن الطرف الثاني $0$ والقيمة النهائية $0$؛</li><li><strong>ما يتغير أيضا:</strong> الشرط البدئي، $I_0$ بدل $0$.</li></ul><p>نفس الأدوات ومعطيان تغيرا: $i=I_0\,e^{-t/\tau}$.</p>`,
      R`<p>قارن مع التأسيس، نقطة بنقطة:</p><ul><li><strong>اللي ما كيتبدلش:</strong> الحلقة فيها la bobine و $R$، إذن $\tau=\frac{L}{R_T}$؛</li><li><strong>اللي كيتبدل:</strong> ما بقاش générateur، إذن le second membre $0$ والقيمة النهائية $0$؛</li><li><strong>وحتى هادي كتبدل:</strong> الشرط البدئي، $I_0$ فبلاصة $0$.</li></ul><p>نفس الأدوات، وجوج معطيات تبدلو: $i=I_0\,e^{-t/\tau}$.</p>`),
    A('example',
      R`<p>Avec $E=6\,\text{V}$, $R_T=100\,\Omega$ et $L=0{,}1\,\text{H}$ : $I_0=60\,\text{mA}$ et $\tau=1\,\text{ms}$.</p><ul><li>après $1\,\text{ms}$ : $i=60\,e^{-1}\approx22\,\text{mA}$ ;</li><li>après $5\,\text{ms}$ : $i=60\,e^{-5}\approx0{,}4\,\text{mA}$, pratiquement nul.</li></ul>`,
      R`<p>With $E=6\,\text{V}$, $R_T=100\,\Omega$ and $L=0.1\,\text{H}$: $I_0=60\,\text{mA}$ and $\tau=1\,\text{ms}$.</p><ul><li>after $1\,\text{ms}$: $i=60\,e^{-1}\approx22\,\text{mA}$;</li><li>after $5\,\text{ms}$: $i=60\,e^{-5}\approx0.4\,\text{mA}$, practically zero.</li></ul>`,
      R`<p>مع $E=6\,\text{V}$ و $R_T=100\,\Omega$ و $L=0{,}1\,\text{H}$: $I_0=60\,\text{mA}$ و $\tau=1\,\text{ms}$.</p><ul><li>بعد $1\,\text{ms}$: $i=60\,e^{-1}\approx22\,\text{mA}$؛</li><li>بعد $5\,\text{ms}$: $i=60\,e^{-5}\approx0{,}4\,\text{mA}$، منعدم عمليا.</li></ul>`,
      R`<p>مع $E=6\,\text{V}$، $R_T=100\,\Omega$ و $L=0{,}1\,\text{H}$: $I_0=60\,\text{mA}$ و $\tau=1\,\text{ms}$.</p><ul><li>من بعد $1\,\text{ms}$: $i=60\,e^{-1}\approx22\,\text{mA}$؛</li><li>من بعد $5\,\text{ms}$: $i=60\,e^{-5}\approx0{,}4\,\text{mA}$، تقريبا صفر.</li></ul>`),
  ];

  C.l12.alt = [
    A('visual',
      R`<p>Sur le même axe, trace $u_R$ au-dessus de l’axe des temps (de $RI_0$ vers $0$) et $u_L$ en miroir en dessous (de $-RI_0$ vers $0$) : leur somme est nulle à chaque instant.</p><p>Avant $t=0$, $u_L$ était un petit palier positif $rI_0$. À $t=0$, sa courbe « tombe » d’un coup sous l’axe. Celle de $u_R$, image de $i$, ne fait aucun saut.</p>`,
      R`<p>On the same axis, draw $u_R$ above the time axis (from $RI_0$ to $0$) and $u_L$ mirrored below it (from $-RI_0$ to $0$): their sum is zero at every instant.</p><p>Before $t=0$, $u_L$ was a small positive plateau $rI_0$. At $t=0$, its curve “drops” below the axis at once. The curve of $u_R$, image of $i$, makes no jump.</p>`,
      R`<p>على نفس المحور ارسم $u_R$ فوق محور الزمن (من $RI_0$ نحو $0$) و $u_L$ كصورة مرآة تحته (من $-RI_0$ نحو $0$): مجموعهما منعدم في كل لحظة.</p><p>قبل $t=0$ كان $u_L$ عتبة موجبة صغيرة $rI_0$. عند $t=0$ «يسقط» منحناه فجأة تحت المحور. أما منحنى $u_R$، صورة $i$، فلا يقفز.</p>`,
      R`<p>فنفس المحور، رسم $u_R$ فوق محور الزمن (من $RI_0$ لـ $0$) و $u_L$ بحال مراية تحتو (من $-RI_0$ لـ $0$): المجموع ديالهم صفر فكل لحظة.</p><p>قبل $t=0$، $u_L$ كانت palier صغير موجب $rI_0$. فـ $t=0$، المنحنى ديالها "كيطيح" دقة وحدة تحت المحور. أما المنحنى ديال $u_R$، صورة $i$، ما كيقفزش.</p>`),
    A('example',
      R`<p>Avec $E=6\,\text{V}$, $R=90\,\Omega$, $r=10\,\Omega$ : $I_0=60\,\text{mA}$.</p><ul><li>juste avant l’ouverture : $u_L=rI_0=0{,}6\,\text{V}$ ;</li><li>juste après : $u_L=-RI_0=-5{,}4\,\text{V}$.</li></ul><p>La tension de la bobine a varié de $6\,\text{V}$ en un instant, alors que $i$ est resté à $60\,\text{mA}$.</p>`,
      R`<p>With $E=6\,\text{V}$, $R=90\,\Omega$, $r=10\,\Omega$: $I_0=60\,\text{mA}$.</p><ul><li>just before opening: $u_L=rI_0=0.6\,\text{V}$;</li><li>just after: $u_L=-RI_0=-5.4\,\text{V}$.</li></ul><p>The coil voltage changed by $6\,\text{V}$ in an instant, while $i$ stayed at $60\,\text{mA}$.</p>`,
      R`<p>مع $E=6\,\text{V}$ و $R=90\,\Omega$ و $r=10\,\Omega$: $I_0=60\,\text{mA}$.</p><ul><li>قبيل الفتح: $u_L=rI_0=0{,}6\,\text{V}$؛</li><li>بُعيده: $u_L=-RI_0=-5{,}4\,\text{V}$.</li></ul><p>تغير توتر الوشيعة بـ $6\,\text{V}$ في لحظة، بينما بقي $i$ عند $60\,\text{mA}$.</p>`,
      R`<p>مع $E=6\,\text{V}$، $R=90\,\Omega$، $r=10\,\Omega$: $I_0=60\,\text{mA}$.</p><ul><li>غير قبل ما نحلو: $u_L=rI_0=0{,}6\,\text{V}$؛</li><li>غير من بعد: $u_L=-RI_0=-5{,}4\,\text{V}$.</li></ul><p>التوتر ديال la bobine تبدل بـ $6\,\text{V}$ فلحظة، والتيار $i$ بقى فـ $60\,\text{mA}$.</p>`),
  ];

  C.l13.alt = [
    A('example',
      R`<p>Bobine $L=0{,}4\,\text{H}$ traversée par $I=0{,}5\,\text{A}$ : $E_m=\frac12\times0{,}4\times0{,}5^2=0{,}05\,\text{J}$.</p><ul><li>Avec $I=1\,\text{A}$ : $E_m=0{,}2\,\text{J}$, quatre fois plus.</li><li>Pour stocker $0{,}2\,\text{J}$ avec seulement $0{,}5\,\text{A}$, il faudrait $L=1{,}6\,\text{H}$.</li></ul>`,
      R`<p>Coil $L=0.4\,\text{H}$ carrying $I=0.5\,\text{A}$: $E_m=\frac12\times0.4\times0.5^2=0.05\,\text{J}$.</p><ul><li>With $I=1\,\text{A}$: $E_m=0.2\,\text{J}$, four times more.</li><li>To store $0.2\,\text{J}$ with only $0.5\,\text{A}$, you would need $L=1.6\,\text{H}$.</li></ul>`,
      R`<p>وشيعة $L=0{,}4\,\text{H}$ يمر فيها $I=0{,}5\,\text{A}$: $E_m=\frac12\times0{,}4\times0{,}5^2=0{,}05\,\text{J}$.</p><ul><li>مع $I=1\,\text{A}$: $E_m=0{,}2\,\text{J}$، أكبر بأربع مرات.</li><li>لتخزين $0{,}2\,\text{J}$ بـ $0{,}5\,\text{A}$ فقط، يلزم $L=1{,}6\,\text{H}$.</li></ul>`,
      R`<p>Bobine $L=0{,}4\,\text{H}$ كيدوز فيها $I=0{,}5\,\text{A}$: $E_m=\frac12\times0{,}4\times0{,}5^2=0{,}05\,\text{J}$.</p><ul><li>مع $I=1\,\text{A}$: $E_m=0{,}2\,\text{J}$، ربعة د المرات كثر.</li><li>باش نخزنو $0{,}2\,\text{J}$ بغير $0{,}5\,\text{A}$، خاصنا $L=1{,}6\,\text{H}$.</li></ul>`),
    A('analogy',
      R`<p>Compare avec le condensateur : $E_e=\frac12Cu^2$ et $E_m=\frac12Li^2$ ont exactement la même forme.</p><p>Le condensateur stocke son énergie dans sa <strong>tension</strong>, qui ne peut donc pas sauter. La bobine stocke la sienne dans son <strong>courant</strong>, qui ne peut donc pas sauter. Même idée, grandeurs échangées : $C\leftrightarrow L$ et $u\leftrightarrow i$.</p>`,
      R`<p>Compare with the capacitor: $E_e=\frac12Cu^2$ and $E_m=\frac12Li^2$ have exactly the same form.</p><p>The capacitor stores its energy in its <strong>voltage</strong>, which therefore cannot jump. The coil stores its energy in its <strong>current</strong>, which therefore cannot jump. Same idea, quantities swapped: $C\leftrightarrow L$ and $u\leftrightarrow i$.</p>`,
      R`<p>قارن مع المكثف: $E_e=\frac12Cu^2$ و $E_m=\frac12Li^2$ لهما الشكل نفسه تماما.</p><p>المكثف يخزن طاقته في <strong>توتره</strong>، فلا يمكن للتوتر أن يقفز. والوشيعة تخزن طاقتها في <strong>تيارها</strong>، فلا يمكن للتيار أن يقفز. الفكرة نفسها مع تبادل المقادير: $C\leftrightarrow L$ و $u\leftrightarrow i$.</p>`,
      R`<p>قارن مع le condensateur: $E_e=\frac12Cu^2$ و $E_m=\frac12Li^2$ عندهم بالضبط نفس الشكل.</p><p>Le condensateur كيخزن الطاقة ديالو فـ<strong>التوتر</strong> ديالو، إذن التوتر ما يمكنش يقفز. و la bobine كتخزن الطاقة ديالها فـ<strong>التيار</strong> ديالها، إذن التيار ما يمكنش يقفز. نفس الفكرة، غير المقادير تبادلو: $C\leftrightarrow L$ و $u\leftrightarrow i$.</p>`),
  ];

  C.l14.alt = [
    A('example',
      R`<p>Un cas inventé pour s’entraîner : $E=12\,\text{V}$, $R=40\,\Omega$ ; sur la courbe on lit $u_{R,\infty}=10\,\text{V}$ et $\tau=2\,\text{ms}$.</p><ul><li>$I_P=\frac{10}{40}=0{,}25\,\text{A}$ ;</li><li>$R_T=\frac{12}{0{,}25}=48\,\Omega$, donc $r=8\,\Omega$ ;</li><li>$L=\tau\,R_T=2\times10^{-3}\times48\approx0{,}096\,\text{H}$.</li></ul>`,
      R`<p>An invented case for practice: $E=12\,\text{V}$, $R=40\,\Omega$; on the curve you read $u_{R,\infty}=10\,\text{V}$ and $\tau=2\,\text{ms}$.</p><ul><li>$I_P=\frac{10}{40}=0.25\,\text{A}$;</li><li>$R_T=\frac{12}{0.25}=48\,\Omega$, so $r=8\,\Omega$;</li><li>$L=\tau\,R_T=2\times10^{-3}\times48\approx0.096\,\text{H}$.</li></ul>`,
      R`<p>حالة مُتخيَّلة للتدرب: $E=12\,\text{V}$ و $R=40\,\Omega$؛ ونقرأ على المنحنى $u_{R,\infty}=10\,\text{V}$ و $\tau=2\,\text{ms}$.</p><ul><li>$I_P=\frac{10}{40}=0{,}25\,\text{A}$؛</li><li>$R_T=\frac{12}{0{,}25}=48\,\Omega$، إذن $r=8\,\Omega$؛</li><li>$L=\tau\,R_T=2\times10^{-3}\times48\approx0{,}096\,\text{H}$.</li></ul>`,
      R`<p>حالة مخترعة باش تتدرب: $E=12\,\text{V}$، $R=40\,\Omega$؛ وفالمنحنى كنقراو $u_{R,\infty}=10\,\text{V}$ و $\tau=2\,\text{ms}$.</p><ul><li>$I_P=\frac{10}{40}=0{,}25\,\text{A}$؛</li><li>$R_T=\frac{12}{0{,}25}=48\,\Omega$، إذن $r=8\,\Omega$؛</li><li>$L=\tau\,R_T=2\times10^{-3}\times48\approx0{,}096\,\text{H}$.</li></ul>`),
    A('visual',
      R`<p>Sur la courbe de $u_R$, repère trois choses, et tout l’exercice se lit avec elles :</p><ul><li>la <strong>ligne d’arrivée</strong> en haut : elle donne $I_P$, puis les résistances ;</li><li>le <strong>point à 63 %</strong> de cette ligne : il donne $\tau$ ;</li><li>la <strong>tangente de départ</strong> : elle coupe la ligne d’arrivée en $\tau$, un second accès pour vérifier.</li></ul>`,
      R`<p>On the curve of $u_R$, spot three things, and the whole exercise reads from them:</p><ul><li>the <strong>finish line</strong> at the top: it gives $I_P$, then the resistances;</li><li>the <strong>63 % point</strong> of that line: it gives $\tau$;</li><li>the <strong>starting tangent</strong>: it meets the finish line at $\tau$, a second route to check.</li></ul>`,
      R`<p>على منحنى $u_R$ حدد ثلاثة أشياء، وبها يُقرأ التمرين كله:</p><ul><li><strong>خط الوصول</strong> في الأعلى: يعطي $I_P$ ثم المقاومات؛</li><li><strong>النقطة عند 63 %</strong> من هذا الخط: تعطي $\tau$؛</li><li><strong>مماس الانطلاق</strong>: يقطع خط الوصول عند $\tau$، طريق ثانية للتحقق.</li></ul>`,
      R`<p>فالمنحنى ديال $u_R$، حدد ثلاثة د الحوايج، وبيهم كيتقرا التمرين كامل:</p><ul><li><strong>خط الوصول</strong> الفوق: كيعطيك $I_P$، ومن بعد les résistances؛</li><li><strong>النقطة فـ 63 %</strong> ديال هاد الخط: كتعطيك $\tau$؛</li><li><strong>المماس ديال البداية</strong>: كيقطع خط الوصول فـ $\tau$، طريق ثانية باش تتأكد.</li></ul>`),
  ];

  // The existing "common mistake(s)" paragraphs become the teacher's mistake note (same words).
  const MISTAKE = /<p><strong>(Erreurs? fréquentes?|Common mistakes?|أخطاء شائعة|خطأ شائع)\s*[.:]?\s*<\/strong>\s*([\s\S]*?)<\/p>/;
  Object.keys(C).forEach((id) => ['fr', 'en', 'ar'].forEach((l) => {
    const s = C[id].sci && C[id].sci[l];
    if (typeof s === 'string' && MISTAKE.test(s)) C[id].sci[l] = s.replace(MISTAKE, '<aside class="su-focus" data-kind="mistake"><p>$2</p></aside>');
  }));

  // l4: predict before reading the observations.
  const predict = {
    fr: R`<details class="su-think"><summary>Avant de lire la suite : laquelle des deux lampes s’allume la première quand on ferme l’interrupteur ?</summary><p>$L_1$ s’allume tout de suite ; $L_2$, en série avec la bobine, s’allume <em>après</em>. Lis les observations pour voir pourquoi.</p></details>`,
    en: R`<details class="su-think"><summary>Before reading on: which of the two lamps lights first when the switch is closed?</summary><p>$L_1$ lights at once; $L_2$, in series with the coil, lights <em>after</em>. Read the observations to see why.</p></details>`,
    ar: R`<details class="su-think"><summary>قبل متابعة القراءة: أي المصباحين يضيء أولا عند إغلاق قاطع التيار؟</summary><p>يضيء $L_1$ فورا، أما $L_2$ المركب على التوالي مع الوشيعة فيضيء <em>بعده</em>. اقرأ الملاحظات لترى لماذا.</p></details>`,
  };
  ['fr', 'en', 'ar'].forEach((l) => {
    const s = C.l4.sci[l], cut = s.indexOf('</p>') + 4;
    if (cut > 3 && !s.includes('su-think')) C.l4.sci[l] = s.slice(0, cut) + '\n' + predict[l] + s.slice(cut);
  });
})();
