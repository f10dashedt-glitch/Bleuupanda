/* Dipôle RC: "explain it differently". Two prepared alternatives per concept, each with an
   approach different from the scientific page and from the simple version (which already uses the
   bucket picture). Written in advance, not generated; numerical examples are invented and none
   solves a course exercise. */
(function () {
  'use strict';
  const C = window.SUITES.concepts, R = String.raw;
  const A = (kind, fr, en, ar, ary) => ({ kind, text: { fr, en, ar, ary } });

  C.r1.alt = [
    A('example',
      R`<p>Un condensateur porte $q=1\,\mu\text{C}$. Combien d’électrons sont passés de $A$ à $B$ ? Chaque électron porte $1{,}6\times10^{-19}\,\text{C}$ : $\frac{10^{-6}}{1{,}6\times10^{-19}}\approx6\times10^{12}$ électrons.</p><p>L’armature $A$ a perdu ces électrons ($q_A=+1\,\mu\text{C}$), $B$ les a gagnés ($q_B=-1\,\mu\text{C}$). Au total, rien n’a été créé : $q_A+q_B=0$.</p>`,
      R`<p>A capacitor carries $q=1\,\mu\text{C}$. How many electrons went from $A$ to $B$? Each electron carries $1.6\times10^{-19}\,\text{C}$: $\frac{10^{-6}}{1.6\times10^{-19}}\approx6\times10^{12}$ electrons.</p><p>Plate $A$ lost them ($q_A=+1\,\mu\text{C}$), $B$ gained them ($q_B=-1\,\mu\text{C}$). In total nothing was created: $q_A+q_B=0$.</p>`,
      R`<p>مكثف يحمل $q=1\,\mu\text{C}$. كم إلكترونا انتقل من $A$ إلى $B$؟ يحمل كل إلكترون $1{,}6\times10^{-19}\,\text{C}$: $\frac{10^{-6}}{1{,}6\times10^{-19}}\approx6\times10^{12}$ إلكترون.</p><p>فقد اللبوس $A$ هذه الإلكترونات ($q_A=+1\,\mu\text{C}$) واكتسبها $B$ ($q_B=-1\,\mu\text{C}$). في المجموع لم يُخلق شيء: $q_A+q_B=0$.</p>`,
      R`<p>Condensateur كيحمل $q=1\,\mu\text{C}$. شحال د électron دازو من $A$ لـ $B$؟ كل électron كيحمل $1{,}6\times10^{-19}\,\text{C}$: $\frac{10^{-6}}{1{,}6\times10^{-19}}\approx6\times10^{12}$ électron.</p><p>L’armature $A$ خسراتهم ($q_A=+1\,\mu\text{C}$)، و $B$ ربحاتهم ($q_B=-1\,\mu\text{C}$). فالمجموع، والو ما تصنع: $q_A+q_B=0$.</p>`),
    A('steps',
      R`<p>La charge racontée en quatre temps :</p><ol><li>on ferme : le générateur pousse des électrons de $A$ vers $B$ par les fils ;</li><li>le diélectrique les bloque : ils s’accumulent sur $B$, $A$ se vide d’autant ;</li><li>$u_{AB}$ grandit à mesure que les charges s’accumulent ;</li><li>quand $u_{AB}=E$, plus rien ne pousse : le courant s’arrête, le condensateur est chargé.</li></ol>`,
      R`<p>Charging told in four steps:</p><ol><li>we close: the generator pushes electrons from $A$ to $B$ through the wires;</li><li>the dielectric blocks them: they pile up on $B$, and $A$ loses as many;</li><li>$u_{AB}$ grows as charge builds up;</li><li>when $u_{AB}=E$, nothing pushes any more: the current stops, the capacitor is charged.</li></ol>`,
      R`<p>الشحن في أربع مراحل:</p><ol><li>نغلق: يدفع المولد الإلكترونات من $A$ نحو $B$ عبر الأسلاك؛</li><li>يوقفها العازل: تتراكم على $B$ ويفقد $A$ مثلها؛</li><li>يكبر $u_{AB}$ كلما تراكمت الشحن؛</li><li>عندما $u_{AB}=E$ لا شيء يدفع: يتوقف التيار ويكون المكثف مشحونا.</li></ol>`,
      R`<p>الشحن فربعة د المراحل:</p><ol><li>كنسدو: le générateur كيدفع les électrons من $A$ لـ $B$ فالخيوط؛</li><li>le diélectrique كيحبسهم: كيتجمعو فـ $B$، و $A$ كتخسر بحالهم؛</li><li>$u_{AB}$ كتكبر كلما تجمعات الشحنات؛</li><li>ملي $u_{AB}=E$، والو ما بقى كيدفع: التيار كيوقف، و le condensateur تشحن.</li></ol>`),
  ];

  C.r2.alt = [
    A('visual',
      R`<p>Trace $q(t)$ pendant une charge puis une décharge : une colline qui monte puis redescend. Le courant $i$ est la <strong>pente</strong> de cette courbe en chaque point.</p><p>Sur la montée, la pente est positive : $i>0$. Au sommet, la pente est nulle : $i=0$. Sur la descente, la pente est négative : $i\lt0$.</p>`,
      R`<p>Draw $q(t)$ during a charge then a discharge: a hill going up then down. The current $i$ is the <strong>slope</strong> of that curve at each point.</p><p>On the way up, the slope is positive: $i>0$. At the top, the slope is zero: $i=0$. On the way down, the slope is negative: $i\lt0$.</p>`,
      R`<p>ارسم $q(t)$ أثناء شحن ثم تفريغ: تلة تصعد ثم تنزل. التيار $i$ هو <strong>ميل</strong> هذا المنحنى في كل نقطة.</p><p>في الصعود الميل موجب: $i>0$. في القمة الميل منعدم: $i=0$. وفي النزول الميل سالب: $i\lt0$.</p>`,
      R`<p>رسم $q(t)$ فشحن ومن بعد تفريغ: بحال كدية كتطلع ومن بعد كتهبط. التيار $i$ هو <strong>الميل</strong> ديال هاد المنحنى فكل نقطة.</p><p>فالطلوع، الميل موجب: $i>0$. فالقمة، الميل صفر: $i=0$. وفالهبوط، الميل سالب: $i\lt0$.</p>`),
    A('example',
      R`<p>Pendant une décharge, $q$ passe de $10\,\mu\text{C}$ à $4\,\mu\text{C}$ en $2\,\text{ms}$. Intensité moyenne :</p><p>$$i=\frac{\Delta q}{\Delta t}=\frac{(4-10)\times10^{-6}}{2\times10^{-3}}=-3\,\text{mA}.$$</p><p>Le signe moins ne veut pas dire « erreur » : il dit que le courant circule dans le sens inverse de la charge.</p>`,
      R`<p>During a discharge, $q$ goes from $10\,\mu\text{C}$ to $4\,\mu\text{C}$ in $2\,\text{ms}$. Average current:</p><p>$$i=\frac{\Delta q}{\Delta t}=\frac{(4-10)\times10^{-6}}{2\times10^{-3}}=-3\,\text{mA}.$$</p><p>The minus sign does not mean “mistake”: it says the current flows opposite to the charging current.</p>`,
      R`<p>أثناء تفريغ تنتقل $q$ من $10\,\mu\text{C}$ إلى $4\,\mu\text{C}$ في $2\,\text{ms}$. الشدة المتوسطة:</p><p>$$i=\frac{\Delta q}{\Delta t}=\frac{(4-10)\times10^{-6}}{2\times10^{-3}}=-3\,\text{mA}.$$</p><p>إشارة ناقص لا تعني «خطأ»: إنها تعني أن التيار يمر في عكس منحى تيار الشحن.</p>`,
      R`<p>فالتفريغ، $q$ كتدوز من $10\,\mu\text{C}$ لـ $4\,\mu\text{C}$ فـ $2\,\text{ms}$. الشدة المتوسطة:</p><p>$$i=\frac{\Delta q}{\Delta t}=\frac{(4-10)\times10^{-6}}{2\times10^{-3}}=-3\,\text{mA}.$$</p><p>الناقص ماشي معناه "غلط": معناه بلي التيار دايز فالاتجاه المعاكس ديال الشحن.</p>`),
  ];

  C.r3.alt = [
    A('example',
      R`<p>Un condensateur de $470\,\mu\text{F}$ sous $12\,\text{V}$ porte $q=470\times10^{-6}\times12\approx5{,}6\times10^{-3}\,\text{C}=5{,}6\,\text{mC}$.</p><p>Sous $6\,\text{V}$, il porte la moitié, $2{,}8\,\text{mC}$ ; mais sa capacité reste $470\,\mu\text{F}$. Le piège habituel : oublier de convertir les $\mu\text{F}$ en farads.</p>`,
      R`<p>A $470\,\mu\text{F}$ capacitor at $12\,\text{V}$ carries $q=470\times10^{-6}\times12\approx5.6\times10^{-3}\,\text{C}=5.6\,\text{mC}$.</p><p>At $6\,\text{V}$ it carries half, $2.8\,\text{mC}$; but its capacitance stays $470\,\mu\text{F}$. The usual trap: forgetting to convert $\mu\text{F}$ to farads.</p>`,
      R`<p>مكثف سعته $470\,\mu\text{F}$ تحت $12\,\text{V}$ يحمل $q=470\times10^{-6}\times12\approx5{,}6\times10^{-3}\,\text{C}=5{,}6\,\text{mC}$.</p><p>وتحت $6\,\text{V}$ يحمل النصف، $2{,}8\,\text{mC}$، لكن سعته تبقى $470\,\mu\text{F}$. الفخ المعتاد: نسيان تحويل $\mu\text{F}$ إلى الفاراد.</p>`,
      R`<p>Condensateur ديال $470\,\mu\text{F}$ تحت $12\,\text{V}$ كيحمل $q=470\times10^{-6}\times12\approx5{,}6\times10^{-3}\,\text{C}=5{,}6\,\text{mC}$.</p><p>تحت $6\,\text{V}$ كيحمل النص، $2{,}8\,\text{mC}$؛ ولكن la capacité ديالو كتبقى $470\,\mu\text{F}$. الفخ المعروف: تنسا تحول les $\mu\text{F}$ للـ farad.</p>`),
    A('visual',
      R`<p>Sur un même graphe $q=f(u)$, trace les droites de deux condensateurs. Toutes passent par l’origine ; la plus <strong>raide</strong> est celle de plus grande capacité : pour une même tension, elle porte plus de charge.</p><p>Lire $C$, c’est lire la pente : choisis un point loin de l’origine sur la droite et calcule $\frac qu$.</p>`,
      R`<p>On the same graph $q=f(u)$, draw the lines of two capacitors. Both pass through the origin; the <strong>steeper</strong> one has the larger capacitance: at the same voltage, it carries more charge.</p><p>Reading $C$ means reading the slope: pick a point far from the origin on the line and compute $\frac qu$.</p>`,
      R`<p>على نفس المبيان $q=f(u)$ ارسم مستقيمي مكثفين. كلاهما يمر من الأصل، و<strong>الأشد ميلا</strong> هو الأكبر سعة: تحت نفس التوتر يحمل شحنة أكبر.</p><p>قراءة $C$ هي قراءة الميل: اختر نقطة بعيدة عن الأصل على المستقيم واحسب $\frac qu$.</p>`,
      R`<p>فنفس المبيان $q=f(u)$، رسم الخطوط ديال جوج condensateurs. بجوج كيدوزو من الأصل؛ و<strong>الواقف كثر</strong> هو اللي عندو capacité أكبر: تحت نفس التوتر، كيحمل شحنة كثر.</p><p>تقرا $C$ يعني تقرا الميل: ختار نقطة بعيدة على الأصل فالخط وحسب $\frac qu$.</p>`),
  ];

  C.r4.alt = [
    A('example',
      R`<p>On charge un condensateur de $100\,\mu\text{F}$ avec un courant constant $I=2\,\text{mA}$. Alors $\frac{du}{dt}=\frac IC=\frac{2\times10^{-3}}{10^{-4}}=20\,\text{V}\cdot\text{s}^{-1}$.</p><p>Parti de $0$, il atteint $10\,\text{V}$ au bout de $0{,}5\,\text{s}$ : la tension monte en ligne droite, ce qui permet de mesurer $C$ à partir de la pente.</p>`,
      R`<p>A $100\,\mu\text{F}$ capacitor is charged with a constant current $I=2\,\text{mA}$. Then $\frac{du}{dt}=\frac IC=\frac{2\times10^{-3}}{10^{-4}}=20\,\text{V}\cdot\text{s}^{-1}$.</p><p>Starting from $0$, it reaches $10\,\text{V}$ after $0.5\,\text{s}$: the voltage rises in a straight line, so the slope gives $C$.</p>`,
      R`<p>نشحن مكثفا سعته $100\,\mu\text{F}$ بتيار ثابت $I=2\,\text{mA}$. إذن $\frac{du}{dt}=\frac IC=\frac{2\times10^{-3}}{10^{-4}}=20\,\text{V}\cdot\text{s}^{-1}$.</p><p>انطلاقا من $0$ يبلغ $10\,\text{V}$ بعد $0{,}5\,\text{s}$: يرتفع التوتر خطيا، فيعطينا الميل قيمة $C$.</p>`,
      R`<p>كنشحنو condensateur ديال $100\,\mu\text{F}$ بتيار ثابت $I=2\,\text{mA}$. إذن $\frac{du}{dt}=\frac IC=\frac{2\times10^{-3}}{10^{-4}}=20\,\text{V}\cdot\text{s}^{-1}$.</p><p>بدا من $0$، كيوصل لـ $10\,\text{V}$ من بعد $0{,}5\,\text{s}$: التوتر كيطلع بخط مستقيم، والميل كيعطينا $C$.</p>`),
    A('visual',
      R`<p>Dessine $u(t)$ puis, juste en dessous, $i(t)=C\frac{du}{dt}$. Là où $u$ monte en ligne droite, $i$ est un palier positif ; là où $u$ est plat, $i=0$ ; là où $u$ descend, $i$ est négatif.</p><p>Le condensateur répond à la <strong>pente</strong> de la tension. Et une marche verticale sur $u$ demanderait un pic infini sur $i$ : c’est pourquoi $u$ ne saute jamais.</p>`,
      R`<p>Draw $u(t)$, then just below it $i(t)=C\frac{du}{dt}$. Where $u$ rises in a straight line, $i$ is a positive plateau; where $u$ is flat, $i=0$; where $u$ falls, $i$ is negative.</p><p>The capacitor responds to the <strong>slope</strong> of the voltage. And a vertical step in $u$ would need an infinite spike in $i$: that is why $u$ never jumps.</p>`,
      R`<p>ارسم $u(t)$ ثم أسفله مباشرة $i(t)=C\frac{du}{dt}$. حيث يرتفع $u$ خطيا يكون $i$ عتبة موجبة، وحيث يكون $u$ أفقيا يكون $i=0$، وحيث ينخفض $u$ يكون $i$ سالبا.</p><p>يستجيب المكثف لـ<strong>ميل</strong> التوتر. وقفزة عمودية في $u$ تتطلب ذروة لا نهائية في $i$: لذلك لا يقفز $u$ أبدا.</p>`,
      R`<p>رسم $u(t)$، ومن تحتو نيشان $i(t)=C\frac{du}{dt}$. فين $u$ كتطلع بخط مستقيم، $i$ هو palier موجب؛ فين $u$ ناعسة، $i=0$؛ فين $u$ كتهبط، $i$ سالب.</p><p>Le condensateur كيجاوب على <strong>الميل</strong> ديال التوتر. ودروج عمودي فـ $u$ كيطلب قمة لا نهائية فـ $i$: على داكشي $u$ عمرها ما كتقفز.</p>`),
  ];

  C.r5.alt = [
    A('example',
      R`<p>$C_1=2\,\mu\text{F}$ et $C_2=6\,\mu\text{F}$ en série sous $U=12\,\text{V}$. $C_{eq}=\frac{2\times6}{2+6}=1{,}5\,\mu\text{F}$, donc $q=1{,}5\times12=18\,\mu\text{C}$ sur chacun.</p><p>$U_1=\frac{18}{2}=9\,\text{V}$ et $U_2=\frac{18}{6}=3\,\text{V}$ : le petit condensateur prend la grosse tension, et $9+3=12$ ✓.</p>`,
      R`<p>$C_1=2\,\mu\text{F}$ and $C_2=6\,\mu\text{F}$ in series at $U=12\,\text{V}$. $C_{eq}=\frac{2\times6}{2+6}=1.5\,\mu\text{F}$, so $q=1.5\times12=18\,\mu\text{C}$ on each.</p><p>$U_1=\frac{18}{2}=9\,\text{V}$ and $U_2=\frac{18}{6}=3\,\text{V}$: the small capacitor takes the large voltage, and $9+3=12$ ✓.</p>`,
      R`<p>$C_1=2\,\mu\text{F}$ و $C_2=6\,\mu\text{F}$ على التوالي تحت $U=12\,\text{V}$. $C_{eq}=\frac{2\times6}{2+6}=1{,}5\,\mu\text{F}$، إذن $q=1{,}5\times12=18\,\mu\text{C}$ على كل منهما.</p><p>$U_1=\frac{18}{2}=9\,\text{V}$ و $U_2=\frac{18}{6}=3\,\text{V}$: المكثف الأصغر يأخذ التوتر الأكبر، و $9+3=12$ ✓.</p>`,
      R`<p>$C_1=2\,\mu\text{F}$ و $C_2=6\,\mu\text{F}$ en série تحت $U=12\,\text{V}$. $C_{eq}=\frac{2\times6}{2+6}=1{,}5\,\mu\text{F}$، إذن $q=1{,}5\times12=18\,\mu\text{C}$ على كل واحد.</p><p>$U_1=\frac{18}{2}=9\,\text{V}$ و $U_2=\frac{18}{6}=3\,\text{V}$: الصغير كياخد التوتر الكبير، و $9+3=12$ ✓.</p>`),
    A('steps',
      R`<p>Méthode pour tout montage en série :</p><ol><li>repérer ce qui est commun : la charge $q$ ;</li><li>calculer $C_{eq}$ par la somme des inverses ;</li><li>en déduire $q=C_{eq}\,U$ ;</li><li>revenir à chaque condensateur : $U_k=\frac{q}{C_k}$ ;</li><li>contrôler : $\sum U_k=U$.</li></ol>`,
      R`<p>Method for any series combination:</p><ol><li>spot what is shared: the charge $q$;</li><li>compute $C_{eq}$ with the sum of reciprocals;</li><li>deduce $q=C_{eq}\,U$;</li><li>go back to each capacitor: $U_k=\frac{q}{C_k}$;</li><li>check: $\sum U_k=U$.</li></ol>`,
      R`<p>طريقة لكل تركيب على التوالي:</p><ol><li>حدد المشترك: الشحنة $q$؛</li><li>احسب $C_{eq}$ بمجموع المقلوبات؛</li><li>استنتج $q=C_{eq}\,U$؛</li><li>عد إلى كل مكثف: $U_k=\frac{q}{C_k}$؛</li><li>تحقق: $\sum U_k=U$.</li></ol>`,
      R`<p>الطريقة لأي تركيب en série:</p><ol><li>شوف شنو مشترك: الشحنة $q$؛</li><li>حسب $C_{eq}$ بمجموع المقلوبات؛</li><li>استنتج $q=C_{eq}\,U$؛</li><li>رجع لكل condensateur: $U_k=\frac{q}{C_k}$؛</li><li>تأكد: $\sum U_k=U$.</li></ol>`),
  ];

  C.r6.alt = [
    A('example',
      R`<p>$C_1=2\,\mu\text{F}$ et $C_2=6\,\mu\text{F}$ en parallèle sous $12\,\text{V}$. $C_{eq}=8\,\mu\text{F}$.</p><p>Charges : $q_1=2\times12=24\,\mu\text{C}$ et $q_2=6\times12=72\,\mu\text{C}$, total $96\,\mu\text{C}=8\times12$ ✓. Le plus grand condensateur porte la plus grande charge.</p>`,
      R`<p>$C_1=2\,\mu\text{F}$ and $C_2=6\,\mu\text{F}$ in parallel at $12\,\text{V}$. $C_{eq}=8\,\mu\text{F}$.</p><p>Charges: $q_1=2\times12=24\,\mu\text{C}$ and $q_2=6\times12=72\,\mu\text{C}$, total $96\,\mu\text{C}=8\times12$ ✓. The larger capacitor carries the larger charge.</p>`,
      R`<p>$C_1=2\,\mu\text{F}$ و $C_2=6\,\mu\text{F}$ على التوازي تحت $12\,\text{V}$. $C_{eq}=8\,\mu\text{F}$.</p><p>الشحن: $q_1=2\times12=24\,\mu\text{C}$ و $q_2=6\times12=72\,\mu\text{C}$، المجموع $96\,\mu\text{C}=8\times12$ ✓. المكثف الأكبر يحمل الشحنة الأكبر.</p>`,
      R`<p>$C_1=2\,\mu\text{F}$ و $C_2=6\,\mu\text{F}$ en parallèle تحت $12\,\text{V}$. $C_{eq}=8\,\mu\text{F}$.</p><p>الشحنات: $q_1=2\times12=24\,\mu\text{C}$ و $q_2=6\times12=72\,\mu\text{C}$، المجموع $96\,\mu\text{C}=8\times12$ ✓. الأكبر كيحمل الشحنة الأكبر.</p>`),
    A('analogy',
      R`<p>Compare avec les résistances, mais à l’envers. Résistances en <strong>série</strong> : elles s’additionnent. Condensateurs en <strong>parallèle</strong> : ils s’additionnent. Et la somme des inverses sert aux résistances en parallèle et aux condensateurs en série.</p><p>Retiens la paire : ce que fait une association pour $R$, l’autre association le fait pour $C$.</p>`,
      R`<p>Compare with resistors, but the other way round. Resistors in <strong>series</strong> add up. Capacitors in <strong>parallel</strong> add up. And the sum of reciprocals is for resistors in parallel and capacitors in series.</p><p>Remember the pair: what one combination does for $R$, the other combination does for $C$.</p>`,
      R`<p>قارن مع المقاومات، لكن بالعكس. المقاومات على <strong>التوالي</strong> تُجمع، والمكثفات على <strong>التوازي</strong> تُجمع. ومجموع المقلوبات يخص المقاومات على التوازي والمكثفات على التوالي.</p><p>احفظ الزوج: ما يفعله تركيب بالنسبة لـ $R$ يفعله التركيب الآخر بالنسبة لـ $C$.</p>`,
      R`<p>قارن مع les résistances، ولكن بالعكس. Les résistances en <strong>série</strong> كيتجمعو. Les condensateurs en <strong>parallèle</strong> كيتجمعو. ومجموع المقلوبات ديال les résistances en parallèle و les condensateurs en série.</p><p>حفظ الجوج: اللي كيديرو تركيب لـ $R$، كيديرو التركيب الآخر لـ $C$.</p>`),
  ];

  C.r7.alt = [
    A('steps',
      R`<p>Trois instants à savoir par cœur pour la charge :</p><ul><li><strong>$t=0$</strong> : $u_c=0$, donc $u_R=E$ et $i=\frac ER$ (maximum) ;</li><li><strong>pendant</strong> : $u_c$ monte, $u_R=E-u_c$ baisse, $i$ baisse ;</li><li><strong>à la fin</strong> : $u_c=E$, $u_R=0$, $i=0$.</li></ul><p>Tout se déduit de deux faits : $u_c$ continue, $u_c+u_R=E$.</p>`,
      R`<p>Three instants to know by heart for charging:</p><ul><li><strong>$t=0$</strong>: $u_c=0$, so $u_R=E$ and $i=\frac ER$ (maximum);</li><li><strong>during</strong>: $u_c$ rises, $u_R=E-u_c$ falls, $i$ falls;</li><li><strong>at the end</strong>: $u_c=E$, $u_R=0$, $i=0$.</li></ul><p>Everything follows from two facts: $u_c$ is continuous, and $u_c+u_R=E$.</p>`,
      R`<p>ثلاث لحظات تحفظ في الشحن:</p><ul><li><strong>$t=0$</strong>: $u_c=0$ إذن $u_R=E$ و $i=\frac ER$ (قيمة قصوى)؛</li><li><strong>أثناءه</strong>: يرتفع $u_c$ وينخفض $u_R=E-u_c$ وينخفض $i$؛</li><li><strong>في النهاية</strong>: $u_c=E$ و $u_R=0$ و $i=0$.</li></ul><p>كل شيء يُستنتج من أمرين: $u_c$ متصل، و $u_c+u_R=E$.</p>`,
      R`<p>ثلاثة د اللحظات خاصك تحفظهم فالشحن:</p><ul><li><strong>$t=0$</strong>: $u_c=0$، إذن $u_R=E$ و $i=\frac ER$ (الأقصى)؛</li><li><strong>فالوسط</strong>: $u_c$ كتطلع، $u_R=E-u_c$ كتهبط، $i$ كيهبط؛</li><li><strong>فاللخر</strong>: $u_c=E$، $u_R=0$، $i=0$.</li></ul><p>كلشي كيخرج من جوج حوايج: $u_c$ continue، و $u_c+u_R=E$.</p>`),
    A('visual',
      R`<p>À l’oscilloscope, place $u_c$ et $u_R$ sur le même écran. $u_c$ part de $0$ et monte vers $E$ ; $u_R$ part de $E$ et descend vers $0$. Les deux courbes sont symétriques par rapport à la ligne $\frac E2$.</p><p>Comme $u_R=Ri$, la courbe qui descend montre aussi le courant : il est maximal au départ et s’éteint.</p>`,
      R`<p>On the oscilloscope, show $u_c$ and $u_R$ on the same screen. $u_c$ starts at $0$ and rises to $E$; $u_R$ starts at $E$ and falls to $0$. The two curves are symmetric about the line $\frac E2$.</p><p>Since $u_R=Ri$, the falling curve also shows the current: largest at the start, then dying out.</p>`,
      R`<p>على شاشة راسم التذبذب ضع $u_c$ و $u_R$ معا. ينطلق $u_c$ من $0$ ويرتفع نحو $E$، وينطلق $u_R$ من $E$ وينخفض نحو $0$. المنحنيان متماثلان بالنسبة للمستقيم $\frac E2$.</p><p>وبما أن $u_R=Ri$، فالمنحنى النازل يبين التيار أيضا: أقصى في البداية ثم يخبو.</p>`,
      R`<p>فـ l’oscilloscope، حط $u_c$ و $u_R$ فنفس الشاشة. $u_c$ كتبدا من $0$ وكتطلع لـ $E$؛ $u_R$ كتبدا من $E$ وكتهبط لـ $0$. جوج المنحنيات متماثلين بالنسبة للخط $\frac E2$.</p><p>وحيت $u_R=Ri$، المنحنى اللي هابط كيورينا حتى التيار: فالأقصى فالبداية، ومن بعد كيطفى.</p>`),
  ];

  C.r8.alt = [
    A('proof',
      R`<p>Contrôle l’équation aux deux extrémités, sans la résoudre :</p><ul><li>à $t=0$ : $u_c=0$, donc $\tau\frac{du_c}{dt}=E$ : la tension démarre avec la pente $\frac E\tau$ ;</li><li>en régime permanent : $\frac{du_c}{dt}=0$, donc $u_c=E$.</li></ul><p>Départ et arrivée sont déjà dans l’équation : deux contrôles à faire sur toute équation établie.</p>`,
      R`<p>Check the equation at both ends, without solving it:</p><ul><li>at $t=0$: $u_c=0$, so $\tau\frac{du_c}{dt}=E$: the voltage starts with slope $\frac E\tau$;</li><li>in steady state: $\frac{du_c}{dt}=0$, so $u_c=E$.</li></ul><p>Start and finish are already in the equation: two checks to make on every equation you derive.</p>`,
      R`<p>تحقق من المعادلة عند طرفيها دون حلها:</p><ul><li>عند $t=0$: $u_c=0$ إذن $\tau\frac{du_c}{dt}=E$: ينطلق التوتر بالميل $\frac E\tau$؛</li><li>في النظام الدائم: $\frac{du_c}{dt}=0$ إذن $u_c=E$.</li></ul><p>الانطلاق والوصول موجودان في المعادلة: تحققان تقوم بهما على كل معادلة تثبتها.</p>`,
      R`<p>تأكد من المعادلة فالطرفين ديالها، بلا ما تحلها:</p><ul><li>فـ $t=0$: $u_c=0$، إذن $\tau\frac{du_c}{dt}=E$: التوتر كيبدا بالميل $\frac E\tau$؛</li><li>فالـ régime permanent: $\frac{du_c}{dt}=0$، إذن $u_c=E$.</li></ul><p>البداية والوصول راهم فالمعادلة: جوج تحققات ديرهم على أي معادلة كتلقاها.</p>`),
    A('example',
      R`<p>Avec $R=2\,\text{k}\Omega$, $C=50\,\mu\text{F}$ et $E=12\,\text{V}$ : $\tau=2\times10^{3}\times50\times10^{-6}=0{,}1\,\text{s}$.</p><p>L’équation s’écrit $u_c+0{,}1\,\frac{du_c}{dt}=12$. En charge : $q+0{,}1\,\frac{dq}{dt}=6\times10^{-4}\,\text{C}$ (c’est $CE$).</p>`,
      R`<p>With $R=2\,\text{k}\Omega$, $C=50\,\mu\text{F}$ and $E=12\,\text{V}$: $\tau=2\times10^{3}\times50\times10^{-6}=0.1\,\text{s}$.</p><p>The equation reads $u_c+0.1\,\frac{du_c}{dt}=12$. In charge: $q+0.1\,\frac{dq}{dt}=6\times10^{-4}\,\text{C}$ (that is $CE$).</p>`,
      R`<p>مع $R=2\,\text{k}\Omega$ و $C=50\,\mu\text{F}$ و $E=12\,\text{V}$: $\tau=2\times10^{3}\times50\times10^{-6}=0{,}1\,\text{s}$.</p><p>تُكتب المعادلة $u_c+0{,}1\,\frac{du_c}{dt}=12$، وبدلالة الشحنة: $q+0{,}1\,\frac{dq}{dt}=6\times10^{-4}\,\text{C}$ (أي $CE$).</p>`,
      R`<p>مع $R=2\,\text{k}\Omega$، $C=50\,\mu\text{F}$ و $E=12\,\text{V}$: $\tau=2\times10^{3}\times50\times10^{-6}=0{,}1\,\text{s}$.</p><p>المعادلة كتولي $u_c+0{,}1\,\frac{du_c}{dt}=12$. وبدلالة الشحنة: $q+0{,}1\,\frac{dq}{dt}=6\times10^{-4}\,\text{C}$ (هي $CE$).</p>`),
  ];

  C.r9.alt = [
    A('visual',
      R`<p>Regarde l’<strong>écart</strong> entre la courbe et la ligne d’arrivée : $E-u_c=E\,e^{-t/\tau}$. C’est lui qui fond exponentiellement, en partant de $E$.</p><p>La solution se lit donc comme « ligne d’arrivée $B=E$, moins un écart qui disparaît ». $A=-E$ est l’écart de départ, $\lambda=\frac1\tau$ sa vitesse de disparition.</p>`,
      R`<p>Look at the <strong>gap</strong> between the curve and the finish line: $E-u_c=E\,e^{-t/\tau}$. That is what melts away exponentially, starting from $E$.</p><p>So the solution reads “finish line $B=E$, minus a vanishing gap”. $A=-E$ is the starting gap, $\lambda=\frac1\tau$ its rate of disappearance.</p>`,
      R`<p>انظر إلى <strong>الفرق</strong> بين المنحنى وخط الوصول: $E-u_c=E\,e^{-t/\tau}$. هذا الفرق هو الذي يتلاشى أسيا انطلاقا من $E$.</p><p>إذن يُقرأ الحل هكذا: «خط الوصول $B=E$ ناقص فرق يتلاشى». $A=-E$ هو الفرق البدئي، و $\lambda=\frac1\tau$ سرعة تلاشيه.</p>`,
      R`<p>شوف <strong>الفرق</strong> بين المنحنى وخط الوصول: $E-u_c=E\,e^{-t/\tau}$. هو اللي كيدوب بشكل أسي، بادي من $E$.</p><p>إذن الحل كيتقرا: "خط الوصول $B=E$، ناقص فرق كيختفي". $A=-E$ هو الفرق ديال البداية، و $\lambda=\frac1\tau$ السرعة باش كيختفي.</p>`),
    A('steps',
      R`<p>La méthode, toujours dans le même ordre :</p><ol><li>dériver $A\,e^{-\lambda t}+B$ ;</li><li>remplacer dans l’équation ;</li><li>regrouper en « $(\dots)\,e^{-\lambda t}$ + constante = $E$ » ;</li><li>annuler le coefficient de l’exponentielle → $\lambda$ ; égaler les constantes → $B$ ;</li><li>condition initiale $u_c(0)$ → $A$.</li></ol>`,
      R`<p>The method, always in the same order:</p><ol><li>differentiate $A\,e^{-\lambda t}+B$;</li><li>substitute into the equation;</li><li>group as “$(\dots)\,e^{-\lambda t}$ + constant = $E$”;</li><li>cancel the coefficient of the exponential → $\lambda$; equate constants → $B$;</li><li>initial condition $u_c(0)$ → $A$.</li></ol>`,
      R`<p>الطريقة، دائما بنفس الترتيب:</p><ol><li>اشتقاق $A\,e^{-\lambda t}+B$؛</li><li>التعويض في المعادلة؛</li><li>التجميع على شكل «$(\dots)\,e^{-\lambda t}$ + ثابتة = $E$»؛</li><li>إلغاء معامل الأسية ← $\lambda$، ومساواة الثوابت ← $B$؛</li><li>الشرط البدئي $u_c(0)$ ← $A$.</li></ol>`,
      R`<p>الطريقة، ديما بنفس الترتيب:</p><ol><li>نشتقو $A\,e^{-\lambda t}+B$؛</li><li>نعوضو فالمعادلة؛</li><li>نجمعو على شكل «$(\dots)\,e^{-\lambda t}$ + ثابتة = $E$»؛</li><li>المعامل ديال l’exponentielle صفر ← $\lambda$؛ الثوابت متساويين ← $B$؛</li><li>الشرط البدئي $u_c(0)$ ← $A$.</li></ol>`),
  ];

  C.r10.alt = [
    A('example',
      R`<p>Le tableau à connaître pour la charge, $u_c=E(1-e^{-t/\tau})$ :</p><div class="su-table-wrap"><table class="su-table"><thead><tr><th>$t$</th><th>$\tau$</th><th>$2\tau$</th><th>$3\tau$</th><th>$5\tau$</th></tr></thead><tbody><tr><td>$\frac{u_c}{E}$</td><td>$63\,\%$</td><td>$86\,\%$</td><td>$95\,\%$</td><td>$99{,}3\,\%$</td></tr></tbody></table></div><p>Avec $\tau=10\,\text{ms}$ et $E=5\,\text{V}$ : $u_c\approx4{,}3\,\text{V}$ à $20\,\text{ms}$.</p>`,
      R`<p>The table to know for charging, $u_c=E(1-e^{-t/\tau})$:</p><div class="su-table-wrap"><table class="su-table"><thead><tr><th>$t$</th><th>$\tau$</th><th>$2\tau$</th><th>$3\tau$</th><th>$5\tau$</th></tr></thead><tbody><tr><td>$\frac{u_c}{E}$</td><td>$63\,\%$</td><td>$86\,\%$</td><td>$95\,\%$</td><td>$99.3\,\%$</td></tr></tbody></table></div><p>With $\tau=10\,\text{ms}$ and $E=5\,\text{V}$: $u_c\approx4.3\,\text{V}$ at $20\,\text{ms}$.</p>`,
      R`<p>الجدول الذي يجب معرفته في الشحن، $u_c=E(1-e^{-t/\tau})$:</p><div class="su-table-wrap"><table class="su-table"><thead><tr><th>$t$</th><th>$\tau$</th><th>$2\tau$</th><th>$3\tau$</th><th>$5\tau$</th></tr></thead><tbody><tr><td>$\frac{u_c}{E}$</td><td>$63\,\%$</td><td>$86\,\%$</td><td>$95\,\%$</td><td>$99{,}3\,\%$</td></tr></tbody></table></div><p>مع $\tau=10\,\text{ms}$ و $E=5\,\text{V}$: $u_c\approx4{,}3\,\text{V}$ عند $20\,\text{ms}$.</p>`,
      R`<p>الجدول اللي خاصك تعرف فالشحن، $u_c=E(1-e^{-t/\tau})$:</p><div class="su-table-wrap"><table class="su-table"><thead><tr><th>$t$</th><th>$\tau$</th><th>$2\tau$</th><th>$3\tau$</th><th>$5\tau$</th></tr></thead><tbody><tr><td>$\frac{u_c}{E}$</td><td>$63\,\%$</td><td>$86\,\%$</td><td>$95\,\%$</td><td>$99{,}3\,\%$</td></tr></tbody></table></div><p>مع $\tau=10\,\text{ms}$ و $E=5\,\text{V}$: $u_c\approx4{,}3\,\text{V}$ فـ $20\,\text{ms}$.</p>`),
    A('proof',
      R`<p>Pourquoi la tangente à l’origine coupe $u_c=E$ en $t=\tau$ ? On dérive : $\frac{du_c}{dt}=\frac E\tau e^{-t/\tau}$, qui vaut $\frac E\tau$ en $0$. La tangente est donc $u=\frac E\tau\,t$.</p><p>Elle atteint $E$ quand $\frac E\tau\,t=E$, soit $t=\tau$. C’est le temps qu’il faudrait si la charge gardait sa vitesse de départ.</p>`,
      R`<p>Why does the tangent at the origin meet $u_c=E$ at $t=\tau$? Differentiate: $\frac{du_c}{dt}=\frac E\tau e^{-t/\tau}$, which equals $\frac E\tau$ at $0$. So the tangent is $u=\frac E\tau\,t$.</p><p>It reaches $E$ when $\frac E\tau\,t=E$, i.e. $t=\tau$. That is the time needed if charging kept its initial speed.</p>`,
      R`<p>لماذا يقطع المماس في الأصل المستقيم $u_c=E$ عند $t=\tau$؟ نشتق: $\frac{du_c}{dt}=\frac E\tau e^{-t/\tau}$، وتساوي $\frac E\tau$ عند $0$. إذن المماس هو $u=\frac E\tau\,t$.</p><p>يبلغ $E$ عندما $\frac E\tau\,t=E$، أي $t=\tau$. إنه الزمن اللازم لو احتفظ الشحن بسرعته البدئية.</p>`,
      R`<p>علاش المماس فالأصل كيقطع $u_c=E$ فـ $t=\tau$؟ نشتقو: $\frac{du_c}{dt}=\frac E\tau e^{-t/\tau}$، كتساوي $\frac E\tau$ فـ $0$. إذن المماس هو $u=\frac E\tau\,t$.</p><p>كيوصل لـ $E$ ملي $\frac E\tau\,t=E$، يعني $t=\tau$. هادا هو الوقت اللي كان غادي ياخد الشحن إلا بقى بالسرعة ديال البداية.</p>`),
  ];

  C.r11.alt = [
    A('proof',
      R`<p>Une autre route vers $i$, sans dériver : $u_R=E-u_c=E-E\left(1-e^{-t/\tau}\right)=E\,e^{-t/\tau}$.</p><p>Puis la loi d’Ohm : $i=\frac{u_R}{R}=\frac ER\,e^{-t/\tau}$. Même résultat que par $i=C\frac{du_c}{dt}$ : deux chemins qui se confirment.</p>`,
      R`<p>Another route to $i$, without differentiating: $u_R=E-u_c=E-E\left(1-e^{-t/\tau}\right)=E\,e^{-t/\tau}$.</p><p>Then Ohm’s law: $i=\frac{u_R}{R}=\frac ER\,e^{-t/\tau}$. Same result as with $i=C\frac{du_c}{dt}$: two routes that confirm each other.</p>`,
      R`<p>طريق آخر إلى $i$ دون اشتقاق: $u_R=E-u_c=E-E\left(1-e^{-t/\tau}\right)=E\,e^{-t/\tau}$.</p><p>ثم قانون أوم: $i=\frac{u_R}{R}=\frac ER\,e^{-t/\tau}$. نفس النتيجة كما بـ $i=C\frac{du_c}{dt}$: طريقان يؤكد أحدهما الآخر.</p>`,
      R`<p>طريق أخرى لـ $i$، بلا اشتقاق: $u_R=E-u_c=E-E\left(1-e^{-t/\tau}\right)=E\,e^{-t/\tau}$.</p><p>ومن بعد loi d’Ohm: $i=\frac{u_R}{R}=\frac ER\,e^{-t/\tau}$. نفس النتيجة ديال $i=C\frac{du_c}{dt}$: جوج طرق كيأكدو بعضياتهم.</p>`),
    A('example',
      R`<p>Avec $E=10\,\text{V}$ et $R=1\,\text{k}\Omega$ : $I_0=10\,\text{mA}$.</p><ul><li>à $t=\tau$ : $i\approx3{,}7\,\text{mA}$ ;</li><li>à $t=5\tau$ : $i\approx0{,}07\,\text{mA}$, pratiquement nul.</li></ul><p>$C$ ne change pas $I_0$ ; elle change seulement la vitesse à laquelle le courant s’éteint.</p>`,
      R`<p>With $E=10\,\text{V}$ and $R=1\,\text{k}\Omega$: $I_0=10\,\text{mA}$.</p><ul><li>at $t=\tau$: $i\approx3.7\,\text{mA}$;</li><li>at $t=5\tau$: $i\approx0.07\,\text{mA}$, practically zero.</li></ul><p>$C$ does not change $I_0$; it only changes how fast the current dies out.</p>`,
      R`<p>مع $E=10\,\text{V}$ و $R=1\,\text{k}\Omega$: $I_0=10\,\text{mA}$.</p><ul><li>عند $t=\tau$: $i\approx3{,}7\,\text{mA}$؛</li><li>عند $t=5\tau$: $i\approx0{,}07\,\text{mA}$، منعدم عمليا.</li></ul><p>لا تغير $C$ القيمة $I_0$؛ إنها تغير فقط سرعة خمود التيار.</p>`,
      R`<p>مع $E=10\,\text{V}$ و $R=1\,\text{k}\Omega$: $I_0=10\,\text{mA}$.</p><ul><li>فـ $t=\tau$: $i\approx3{,}7\,\text{mA}$؛</li><li>فـ $t=5\tau$: $i\approx0{,}07\,\text{mA}$، تقريبا صفر.</li></ul><p>$C$ ما كتبدلش $I_0$؛ غير كتبدل السرعة اللي كيطفى بيها التيار.</p>`),
  ];

  C.r12.alt = [
    A('steps',
      R`<p>Compare avec la charge, point par point :</p><ul><li><strong>identique :</strong> $\tau=RC$ et la forme $Ae^{-t/\tau}+B$ ;</li><li><strong>change :</strong> second membre $0$, donc $B=0$ ;</li><li><strong>change :</strong> départ $u_c(0)=E$, donc $A=E$ ;</li><li><strong>conséquence :</strong> $i$ change de signe.</li></ul>`,
      R`<p>Compare with charging, point by point:</p><ul><li><strong>same:</strong> $\tau=RC$ and the form $Ae^{-t/\tau}+B$;</li><li><strong>changes:</strong> right-hand side $0$, so $B=0$;</li><li><strong>changes:</strong> start $u_c(0)=E$, so $A=E$;</li><li><strong>consequence:</strong> $i$ changes sign.</li></ul>`,
      R`<p>قارن مع الشحن نقطة بنقطة:</p><ul><li><strong>نفسه:</strong> $\tau=RC$ والشكل $Ae^{-t/\tau}+B$؛</li><li><strong>يتغير:</strong> الطرف الثاني $0$، إذن $B=0$؛</li><li><strong>يتغير:</strong> الانطلاق $u_c(0)=E$، إذن $A=E$؛</li><li><strong>النتيجة:</strong> تتغير إشارة $i$.</li></ul>`,
      R`<p>قارن مع الشحن، نقطة بنقطة:</p><ul><li><strong>بحال بحال:</strong> $\tau=RC$ والشكل $Ae^{-t/\tau}+B$؛</li><li><strong>كيتبدل:</strong> le second membre $0$، إذن $B=0$؛</li><li><strong>كيتبدل:</strong> البداية $u_c(0)=E$، إذن $A=E$؛</li><li><strong>النتيجة:</strong> $i$ كيبدل الإشارة.</li></ul>`),
    A('example',
      R`<p>Un condensateur chargé à $E=12\,\text{V}$ se décharge avec $\tau=20\,\text{ms}$ :</p><ul><li>à $20\,\text{ms}$ : $u_c\approx4{,}4\,\text{V}$ (37 %) ;</li><li>à $40\,\text{ms}$ : $u_c\approx1{,}6\,\text{V}$ ;</li><li>à $100\,\text{ms}$ : $u_c\approx0{,}08\,\text{V}$, déchargé en pratique.</li></ul>`,
      R`<p>A capacitor charged to $E=12\,\text{V}$ discharges with $\tau=20\,\text{ms}$:</p><ul><li>at $20\,\text{ms}$: $u_c\approx4.4\,\text{V}$ (37 %);</li><li>at $40\,\text{ms}$: $u_c\approx1.6\,\text{V}$;</li><li>at $100\,\text{ms}$: $u_c\approx0.08\,\text{V}$, discharged in practice.</li></ul>`,
      R`<p>مكثف مشحون تحت $E=12\,\text{V}$ يُفرغ مع $\tau=20\,\text{ms}$:</p><ul><li>عند $20\,\text{ms}$: $u_c\approx4{,}4\,\text{V}$ (37 %)؛</li><li>عند $40\,\text{ms}$: $u_c\approx1{,}6\,\text{V}$؛</li><li>عند $100\,\text{ms}$: $u_c\approx0{,}08\,\text{V}$، مُفرغ عمليا.</li></ul>`,
      R`<p>Condensateur مشحون تحت $E=12\,\text{V}$ كيتفرغ مع $\tau=20\,\text{ms}$:</p><ul><li>فـ $20\,\text{ms}$: $u_c\approx4{,}4\,\text{V}$ (37 %)؛</li><li>فـ $40\,\text{ms}$: $u_c\approx1{,}6\,\text{V}$؛</li><li>فـ $100\,\text{ms}$: $u_c\approx0{,}08\,\text{V}$، تفرغ عمليا.</li></ul>`),
  ];

  C.r13.alt = [
    A('visual',
      R`<p>Superpose trois courbes : la tension en créneaux du GBF, $u_c$ et $i$. Sur chaque palier haut, $u_c$ monte en exponentielle ; sur chaque palier bas, elle redescend. $u_c$ est une suite de « bosses » arrondies, sans angle vertical.</p><p>$i$, lui, présente un pic vertical à chaque front du créneau : vers le haut quand la tension monte, vers le bas quand elle descend.</p>`,
      R`<p>Overlay three curves: the generator’s square wave, $u_c$ and $i$. On each high plateau, $u_c$ rises exponentially; on each low plateau, it falls back. $u_c$ is a chain of rounded “humps”, with no vertical edge.</p><p>$i$, on the other hand, has a vertical spike at each edge of the square wave: upward when the voltage rises, downward when it falls.</p>`,
      R`<p>ضع ثلاثة منحنيات بعضها فوق بعض: التوتر المربع للمولد، و $u_c$، و $i$. في كل عتبة عليا يرتفع $u_c$ أسيا، وفي كل عتبة دنيا ينخفض. $u_c$ سلسلة من «الحدبات» المستديرة دون حافة عمودية.</p><p>أما $i$ فيظهر قمة عمودية عند كل جبهة: نحو الأعلى عند ارتفاع التوتر ونحو الأسفل عند انخفاضه.</p>`,
      R`<p>حط ثلاثة د المنحنيات فوق بعضياتهم: التوتر en créneaux ديال le GBF، و $u_c$، و $i$. فكل palier الفوق، $u_c$ كتطلع بشكل أسي؛ فكل palier التحت، كتهبط. $u_c$ سلسلة ديال "حدبات" مدورين، بلا حتى حافة عمودية.</p><p>أما $i$، كيبان فيه قمة عمودية فكل front: للفوق ملي التوتر كيطلع، وللتحت ملي كيهبط.</p>`),
    A('example',
      R`<p>$R=1\,\text{k}\Omega$ et $C=1\,\mu\text{F}$ : $\tau=1\,\text{ms}$.</p><ul><li>GBF à $100\,\text{Hz}$ : $\frac T2=5\,\text{ms}=5\tau$, charges et décharges complètes ;</li><li>GBF à $1\,\text{kHz}$ : $\frac T2=0{,}5\,\text{ms}$, plus court que $\tau$ ; $u_c$ n’a jamais le temps d’atteindre $E$ ni $0$.</li></ul>`,
      R`<p>$R=1\,\text{k}\Omega$ and $C=1\,\mu\text{F}$: $\tau=1\,\text{ms}$.</p><ul><li>generator at $100\,\text{Hz}$: $\frac T2=5\,\text{ms}=5\tau$, complete charges and discharges;</li><li>generator at $1\,\text{kHz}$: $\frac T2=0.5\,\text{ms}$, shorter than $\tau$; $u_c$ never has time to reach $E$ or $0$.</li></ul>`,
      R`<p>$R=1\,\text{k}\Omega$ و $C=1\,\mu\text{F}$: $\tau=1\,\text{ms}$.</p><ul><li>مولد بتردد $100\,\text{Hz}$: $\frac T2=5\,\text{ms}=5\tau$، شحن وتفريغ كاملان؛</li><li>مولد بتردد $1\,\text{kHz}$: $\frac T2=0{,}5\,\text{ms}$، أقصر من $\tau$؛ لا يجد $u_c$ الوقت لبلوغ $E$ ولا $0$.</li></ul>`,
      R`<p>$R=1\,\text{k}\Omega$ و $C=1\,\mu\text{F}$: $\tau=1\,\text{ms}$.</p><ul><li>GBF فـ $100\,\text{Hz}$: $\frac T2=5\,\text{ms}=5\tau$، شحن وتفريغ كاملين؛</li><li>GBF فـ $1\,\text{kHz}$: $\frac T2=0{,}5\,\text{ms}$، أقصر من $\tau$؛ $u_c$ عمرها ما كتلحق لـ $E$ ولا لـ $0$.</li></ul>`),
  ];

  C.r14.alt = [
    A('example',
      R`<p>$C=100\,\mu\text{F}$ sous $10\,\text{V}$ : $E_e=\frac12\times10^{-4}\times100=5\,\text{mJ}$. Sous $20\,\text{V}$ : $20\,\text{mJ}$, quatre fois plus.</p><p>Décharge de $10\,\text{V}$ à $5\,\text{V}$ : $E_J=\frac12\times10^{-4}\times(100-25)=3{,}75\,\text{mJ}$. Il reste $1{,}25\,\text{mJ}$ : la moitié de la tension, mais seulement un quart de l’énergie.</p>`,
      R`<p>$C=100\,\mu\text{F}$ at $10\,\text{V}$: $E_e=\frac12\times10^{-4}\times100=5\,\text{mJ}$. At $20\,\text{V}$: $20\,\text{mJ}$, four times more.</p><p>Discharge from $10\,\text{V}$ to $5\,\text{V}$: $E_J=\frac12\times10^{-4}\times(100-25)=3.75\,\text{mJ}$. $1.25\,\text{mJ}$ remains: half the voltage, but only a quarter of the energy.</p>`,
      R`<p>$C=100\,\mu\text{F}$ تحت $10\,\text{V}$: $E_e=\frac12\times10^{-4}\times100=5\,\text{mJ}$. وتحت $20\,\text{V}$: $20\,\text{mJ}$، أي أربع مرات أكثر.</p><p>تفريغ من $10\,\text{V}$ إلى $5\,\text{V}$: $E_J=\frac12\times10^{-4}\times(100-25)=3{,}75\,\text{mJ}$. يبقى $1{,}25\,\text{mJ}$: نصف التوتر، لكن ربع الطاقة فقط.</p>`,
      R`<p>$C=100\,\mu\text{F}$ تحت $10\,\text{V}$: $E_e=\frac12\times10^{-4}\times100=5\,\text{mJ}$. تحت $20\,\text{V}$: $20\,\text{mJ}$، ربعة د المرات كثر.</p><p>تفريغ من $10\,\text{V}$ لـ $5\,\text{V}$: $E_J=\frac12\times10^{-4}\times(100-25)=3{,}75\,\text{mJ}$. كيبقى $1{,}25\,\text{mJ}$: النص ديال التوتر، ولكن غير الربع ديال الطاقة.</p>`),
    A('visual',
      R`<p>Trace $u$ en fonction de $q$ pendant la charge : une droite de pente $\frac1C$, de l’origine jusqu’au point $(Q,U)$. L’énergie reçue est l’<strong>aire</strong> sous cette droite.</p><p>C’est un triangle : $\frac12\,Q\,U=\frac12\,C\,U^2$. Le $\frac12$ vient de là : les premières charges sont arrivées sous une tension presque nulle.</p>`,
      R`<p>Plot $u$ against $q$ during charging: a straight line of slope $\frac1C$, from the origin to the point $(Q,U)$. The energy received is the <strong>area</strong> under that line.</p><p>It is a triangle: $\frac12\,Q\,U=\frac12\,C\,U^2$. That is where the $\frac12$ comes from: the first charges arrived under almost zero voltage.</p>`,
      R`<p>ارسم $u$ بدلالة $q$ أثناء الشحن: مستقيم ميله $\frac1C$ من الأصل إلى النقطة $(Q,U)$. الطاقة المكتسبة هي <strong>المساحة</strong> تحت هذا المستقيم.</p><p>إنها مثلث: $\frac12\,Q\,U=\frac12\,C\,U^2$. ومن هنا يأتي $\frac12$: الشحن الأولى وصلت تحت توتر شبه منعدم.</p>`,
      R`<p>رسم $u$ بدلالة $q$ فالشحن: خط مستقيم الميل ديالو $\frac1C$، من الأصل حتى النقطة $(Q,U)$. الطاقة اللي خدا هي <strong>المساحة</strong> اللي تحت هاد الخط.</p><p>هي مثلث: $\frac12\,Q\,U=\frac12\,C\,U^2$. ومن هنا جا $\frac12$: الشحنات الأولى وصلو تحت توتر تقريبا صفر.</p>`),
  ];
})();
