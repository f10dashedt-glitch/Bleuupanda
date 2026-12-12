/* La continuité · concepts 10–13: intermediate values and bisection, inverse function, Arctan,
   n-th roots and rational powers. Pre-authored. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  S.concepts = S.concepts || {};

  /* ───────── k10 · TVI et dichotomie ───────── */
  S.concepts.k10 = {
    sci: L(
R`<p><strong>Théorème des valeurs intermédiaires (Prop. 10).</strong> Si $f$ est continue sur $[a,b]$, alors pour tout réel $k$ compris entre $f(a)$ et $f(b)$, il existe <strong>au moins un</strong> $c\in[a,b]$ tel que $f(c)=k$.</p>
<p><strong>Corollaire.</strong> Si $f$ est continue sur $[a,b]$ et $f(a)\cdot f(b)<0$, l’équation $f(x)=0$ a au moins une solution dans $]a,b[$. Si de plus $f$ est <strong>strictement monotone</strong> sur $[a,b]$, cette solution est <strong>unique</strong>.</p>
<p><strong>Conséquence.</strong> Une fonction continue qui ne s’annule pas sur un intervalle $I$ garde un signe constant sur $I$.</p>
<p><strong>Ce que le théorème ne dit pas :</strong> la réciproque est fausse ($x^2$ s’annule sur $[-1;1]$ alors que $f(-1)f(1)>0$) ; sans continuité tout peut échouer ($\frac1x$ sur $[-1;1]$ change de signe sans s’annuler) ; l’existence ne donne pas l’unicité.</p>
<p><strong>Dichotomie.</strong> Si $f(a)f(b)<0$, on calcule $m=\frac{a+b}{2}$ : si $f(a)f(m)<0$, la solution est dans $]a,m[$ ; si $f(m)=0$, c’est $m$ ; sinon elle est dans $]m,b[$. Après $n$ étapes, on a un encadrement d’amplitude $\frac{b-a}{2^n}$.</p>`,
R`<p><strong>Intermediate value theorem (Prop. 10).</strong> If $f$ is continuous on $[a,b]$, then for every real $k$ between $f(a)$ and $f(b)$ there is <strong>at least one</strong> $c\in[a,b]$ with $f(c)=k$.</p>
<p><strong>Corollary.</strong> If $f$ is continuous on $[a,b]$ and $f(a)\cdot f(b)<0$, the equation $f(x)=0$ has at least one solution in $]a,b[$. If moreover $f$ is <strong>strictly monotone</strong> on $[a,b]$, that solution is <strong>unique</strong>.</p>
<p><strong>Consequence.</strong> A continuous function that never vanishes on an interval $I$ keeps a constant sign on $I$.</p>
<p><strong>What the theorem doesn’t say:</strong> the converse is false ($x^2$ vanishes on $[-1;1]$ although $f(-1)f(1)>0$); without continuity everything can fail ($\frac1x$ on $[-1;1]$ changes sign without vanishing); existence doesn’t give uniqueness.</p>
<p><strong>Bisection.</strong> If $f(a)f(b)<0$, compute $m=\frac{a+b}{2}$: if $f(a)f(m)<0$, the solution is in $]a,m[$; if $f(m)=0$, it is $m$; otherwise it is in $]m,b[$. After $n$ steps, the bracket has width $\frac{b-a}{2^n}$.</p>`,
R`<p><strong>مبرهنة القيم الوسيطية (الخاصية 10).</strong> إذا كانت $f$ متصلة على $[a,b]$ فإنه لكل عدد حقيقي $k$ محصور بين $f(a)$ و$f(b)$ يوجد <strong>على الأقل</strong> $c\in[a,b]$ بحيث $f(c)=k$.</p>
<p><strong>نتيجة.</strong> إذا كانت $f$ متصلة على $[a,b]$ و$f(a)\cdot f(b)<0$ فإن المعادلة $f(x)=0$ تقبل على الأقل حلا في $]a,b[$. وإذا كانت $f$ علاوة على ذلك <strong>رتيبة قطعا</strong> على $[a,b]$ فإن هذا الحل <strong>وحيد</strong>.</p>
<p><strong>استنتاج.</strong> دالة متصلة لا تنعدم على مجال $I$ تحافظ على إشارة ثابتة على $I$.</p>
<p><strong>ما لا تقوله المبرهنة:</strong> العكس خاطئ ($x^2$ تنعدم على $[-1;1]$ رغم أن $f(-1)f(1)>0$)؛ ودون اتصال قد يفشل كل شيء ($\frac1x$ على $[-1;1]$ تغير إشارتها دون أن تنعدم)؛ والوجود لا يعطي الوحدانية.</p>
<p><strong>طريقة التفرع الثنائي.</strong> إذا كان $f(a)f(b)<0$ نحسب $m=\frac{a+b}{2}$: إذا كان $f(a)f(m)<0$ فالحل في $]a,m[$؛ وإذا كان $f(m)=0$ فالحل هو $m$؛ وإلا فهو في $]m,b[$. بعد $n$ مرحلة نحصل على تأطير سعته $\frac{b-a}{2^n}$.</p>`),
    child: L(
R`<p>Tu pars du rez-de-chaussée (en dessous de zéro, au sous-sol) et tu arrives au premier étage (au-dessus de zéro) <strong>par un escalier</strong>, sans sauter. Tu passes forcément par le palier du rez-de-chaussée : c’est le théorème des valeurs intermédiaires.</p>
<p>Si tu prenais un ascenseur magique qui te téléporte (une fonction non continue), tu pourrais éviter ce palier. Et si l’escalier monte toujours sans jamais redescendre (fonction strictement monotone), tu ne passes par le palier qu’une seule fois.</p>
<p>La dichotomie, c’est le jeu « plus grand / plus petit » : à chaque question, on coupe la zone de recherche en deux.</p>`,
R`<p>You start in the basement (below zero) and reach the first floor (above zero) <strong>by the stairs</strong>, without jumping. You necessarily pass the ground-floor landing: that’s the intermediate value theorem.</p>
<p>If you took a magic lift that teleports you (a non-continuous function), you could skip that landing. And if the stairs only ever go up (a strictly monotone function), you pass the landing exactly once.</p>
<p>Bisection is the “higher / lower” guessing game: each question cuts the search zone in half.</p>`,
R`<p>تنطلق من الطابق تحت الأرضي (تحت الصفر) وتصل إلى الطابق الأول (فوق الصفر) <strong>عبر الدرج</strong> دون أن تقفز. ستمر حتما ببسطة الطابق الأرضي: هذه هي مبرهنة القيم الوسيطية.</p>
<p>لو ركبت مصعدا سحريا ينقلك فورا (دالة غير متصلة) لأمكنك تجنب هذه البسطة. وإذا كان الدرج يصعد دائما دون أن ينزل (دالة رتيبة قطعا) فإنك لا تمر بالبسطة إلا مرة واحدة.</p>
<p>التفرع الثنائي هو لعبة «أكبر / أصغر»: كل سؤال يقسم منطقة البحث إلى نصفين.</p>`),
    stages: {
      understand: [
        { id: 'k10-u1', difficulty: 1, skill: L('Énoncer le corollaire', 'Stating the corollary', 'صياغة النتيجة'),
          stem: L('Quelle affirmation est exacte ?', 'Which statement is correct?', 'أي عبارة صحيحة؟'),
          options: [
            ok(L(R`$f$ continue sur $[a,b]$ et $f(a)f(b)<0$ $\Rightarrow$ $f$ s’annule au moins une fois dans $]a,b[$`, R`$f$ continuous on $[a,b]$ and $f(a)f(b)<0$ $\Rightarrow$ $f$ vanishes at least once in $]a,b[$`, R`$f$ متصلة على $[a,b]$ و$f(a)f(b)<0$ $\Leftarrow$ $f$ تنعدم مرة على الأقل في $]a,b[$`)),
            no(L(R`$f$ continue sur $[a,b]$ et $f(a)f(b)<0$ $\Rightarrow$ $f$ s’annule exactement une fois`, R`$f$ continuous on $[a,b]$ and $f(a)f(b)<0$ $\Rightarrow$ $f$ vanishes exactly once`, R`$f$ متصلة على $[a,b]$ و$f(a)f(b)<0$ $\Leftarrow$ $f$ تنعدم مرة واحدة بالضبط`), L(R`L’unicité demande en plus la stricte monotonie : $\sin$ sur $\left[-\frac{\pi}{2};\frac{5\pi}{2}\right]$ change de signe et s’annule trois fois.`, R`Uniqueness also needs strict monotonicity: $\sin$ on $\left[-\frac{\pi}{2};\frac{5\pi}{2}\right]$ changes sign and vanishes three times.`, R`الوحدانية تتطلب أيضا الرتابة القطعية: $\sin$ على $\left[-\frac{\pi}{2};\frac{5\pi}{2}\right]$ تغير إشارتها وتنعدم ثلاث مرات.`), 'ivt-converse'),
            no(L(R`$f(a)f(b)>0$ $\Rightarrow$ $f$ ne s’annule pas sur $[a,b]$`, R`$f(a)f(b)>0$ $\Rightarrow$ $f$ doesn’t vanish on $[a,b]$`, R`$f(a)f(b)>0$ $\Leftarrow$ $f$ لا تنعدم على $[a,b]$`), L(R`Réciproque fausse : $x^2-\frac14$ sur $[-1;1]$ a $f(-1)f(1)>0$ et deux zéros.`, R`False converse: $x^2-\frac14$ on $[-1;1]$ has $f(-1)f(1)>0$ and two zeros.`, R`العكس خاطئ: $x^2-\frac14$ على $[-1;1]$ لدينا $f(-1)f(1)>0$ ولها صفران.`), 'ivt-converse'),
            no(L(R`$f(a)f(b)<0$ $\Rightarrow$ $f$ s’annule dans $]a,b[$, même sans continuité`, R`$f(a)f(b)<0$ $\Rightarrow$ $f$ vanishes in $]a,b[$, even without continuity`, R`$f(a)f(b)<0$ $\Leftarrow$ $f$ تنعدم في $]a,b[$ حتى دون اتصال`), L(R`$\frac1x$ (ou $E(x)-\frac12$) change de signe sans jamais s’annuler.`, R`$\frac1x$ (or $E(x)-\frac12$) changes sign without ever vanishing.`, R`$\frac1x$ (أو $E(x)-\frac12$) تغير إشارتها دون أن تنعدم أبدا.`), 'ivt-hypothesis')
          ], answer: 0,
          explanation: L(R`Continuité + changement de signe $\Rightarrow$ <em>au moins</em> une racine. Pour « exactement une », il faut ajouter la stricte monotonie.`, R`Continuity + sign change $\Rightarrow$ <em>at least</em> one root. For “exactly one”, add strict monotonicity.`, R`الاتصال + تغير الإشارة $\Leftarrow$ جذر <em>على الأقل</em>. ولكي يكون «وحيدا» نضيف الرتابة القطعية.`) },
        { id: 'k10-u2', difficulty: 2, skill: L('Hypothèse de continuité', 'The continuity hypothesis', 'فرضية الاتصال'),
          stem: L(R`$f(x)=\frac1x$ vérifie $f(-1)=-1<0$ et $f(1)=1>0$, mais ne s’annule jamais. Pourquoi le théorème ne s’applique-t-il pas ?`, R`$f(x)=\frac1x$ has $f(-1)=-1<0$ and $f(1)=1>0$, yet never vanishes. Why doesn’t the theorem apply?`, R`$f(x)=\frac1x$ تحقق $f(-1)=-1<0$ و$f(1)=1>0$، لكنها لا تنعدم أبدا. لماذا لا تطبق المبرهنة؟`),
          options: [
            ok(L(R`$f$ n’est pas continue sur $[-1;1]$ (elle n’est pas définie en $0$)`, R`$f$ is not continuous on $[-1;1]$ (it isn’t defined at $0$)`, R`$f$ غير متصلة على $[-1;1]$ (غير معرفة في $0$)`)),
            no(L(R`$f$ n’est pas monotone sur $[-1;1]$`, R`$f$ isn’t monotone on $[-1;1]$`, R`$f$ ليست رتيبة على $[-1;1]$`), L(R`La monotonie sert à l’unicité, pas à l’existence.`, R`Monotonicity is for uniqueness, not existence.`, R`الرتابة تخدم الوحدانية وليس الوجود.`), 'ivt-converse'),
            no(L(R`$f(-1)f(1)>0$`, R`$f(-1)f(1)>0$`, R`$f(-1)f(1)>0$`), L(R`$f(-1)f(1)=-1<0$.`, R`$f(-1)f(1)=-1<0$.`, R`$f(-1)f(1)=-1<0$.`), 'algebra'),
            no(L(R`Il s’applique : la racine est $c=0$`, R`It does apply: the root is $c=0$`, R`تطبق: الجذر هو $c=0$`), L(R`$f(0)$ n’existe pas.`, R`$f(0)$ doesn’t exist.`, R`$f(0)$ غير موجودة.`), 'ivt-hypothesis')
          ], answer: 0,
          explanation: L(R`Le TVI exige la continuité sur <strong>tout</strong> le segment $[a,b]$.`, R`The IVT requires continuity on the <strong>whole</strong> segment $[a,b]$.`, R`مبرهنة القيم الوسيطية تتطلب الاتصال على القطعة $[a,b]$ <strong>كلها</strong>.`) },
        { id: 'k10-u3', difficulty: 2, skill: L('Signe constant', 'Constant sign', 'الإشارة الثابتة'),
          stem: L(R`$f$ est continue sur un intervalle $I$ et ne s’annule pas sur $I$. Alors :`, R`$f$ is continuous on an interval $I$ and never vanishes on $I$. Then:`, R`$f$ متصلة على مجال $I$ ولا تنعدم عليه. إذن:`),
          options: [
            ok(L(R`$f$ garde un signe constant sur $I$`, R`$f$ keeps a constant sign on $I$`, R`$f$ تحافظ على إشارة ثابتة على $I$`)),
            no(L(R`$f$ est monotone sur $I$`, R`$f$ is monotone on $I$`, R`$f$ رتيبة على $I$`), L(R`$x^2+1$ ne s’annule pas sur $\mathbb{R}$ et n’est pas monotone.`, R`$x^2+1$ never vanishes on $\mathbb{R}$ and isn’t monotone.`, R`$x^2+1$ لا تنعدم على $\mathbb{R}$ وليست رتيبة.`), 'proof-logic'),
            no(L(R`$f$ est strictement positive sur $I$`, R`$f$ is strictly positive on $I$`, R`$f$ موجبة قطعا على $I$`), L(R`Elle peut être strictement négative partout, comme $-1-x^2$.`, R`It can be strictly negative everywhere, like $-1-x^2$.`, R`قد تكون سالبة قطعا في كل مكان مثل $-1-x^2$.`), 'proof-logic'),
            no(L(R`$f$ admet une racine au bord de $I$`, R`$f$ has a root at an end of $I$`, R`لـ $f$ جذر في طرف $I$`), L(R`Rien de tel : $f$ ne s’annule pas sur $I$.`, R`Nothing of the sort: $f$ doesn’t vanish on $I$.`, R`لا شيء من ذلك: $f$ لا تنعدم على $I$.`), 'ivt-converse')
          ], answer: 0,
          explanation: L(R`Par l’absurde : si $f(a)<0< f(b)$ avec $a,b\in I$, le TVI donnerait un zéro entre $a$ et $b$, donc dans $I$.`, R`By contradiction: if $f(a)<0< f(b)$ with $a,b\in I$, the IVT would give a zero between $a$ and $b$, hence in $I$.`, R`بالخلف: لو كان $f(a)<0< f(b)$ مع $a,b\in I$ لأعطت المبرهنة صفرا بين $a$ و$b$، أي في $I$.`) }
      ],
      apply: [
        { id: 'k10-a1', difficulty: 2, skill: L('Existence et unicité', 'Existence and uniqueness', 'الوجود والوحدانية'),
          stem: L(R`Combien de solutions l’équation $x^4+x^2+4x-1=0$ a-t-elle dans $[0;1]$ ?`, R`How many solutions does $x^4+x^2+4x-1=0$ have in $[0;1]$?`, R`كم عدد حلول المعادلة $x^4+x^2+4x-1=0$ في $[0;1]$؟`),
          options: [
            ok(L('Exactement une', 'Exactly one', 'حل واحد بالضبط')),
            no(L('Au moins une, sans pouvoir en dire plus', 'At least one, nothing more can be said', 'حل على الأقل، ولا يمكن قول المزيد'), L(R`Sur $[0;1]$, $x^4$, $x^2$ et $4x$ sont strictement croissantes : la somme aussi, d’où l’unicité.`, R`On $[0;1]$, $x^4$, $x^2$ and $4x$ are strictly increasing: so is the sum, hence uniqueness.`, R`على $[0;1]$ الدوال $x^4$ و$x^2$ و$4x$ تزايدية قطعا: وكذلك مجموعها، ومنه الوحدانية.`), 'ivt-converse'),
            no(L('Aucune', 'None', 'لا حل'), L(R`$f(0)=-1<0$ et $f(1)=5>0$ : il y a un changement de signe.`, R`$f(0)=-1<0$ and $f(1)=5>0$: there is a sign change.`, R`$f(0)=-1<0$ و$f(1)=5>0$: يوجد تغير في الإشارة.`), 'algebra'),
            no(L('Exactement deux', 'Exactly two', 'حلان بالضبط'), L(R`Une fonction strictement croissante ne prend pas deux fois la valeur $0$.`, R`A strictly increasing function can’t take the value $0$ twice.`, R`الدالة التزايدية قطعا لا تأخذ القيمة $0$ مرتين.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$f$ continue, strictement croissante sur $[0;1]$, $f(0)=-1$, $f(1)=5$ : exactement une solution, dans $]0;1[$.`, R`$f$ continuous, strictly increasing on $[0;1]$, $f(0)=-1$, $f(1)=5$: exactly one solution, in $]0;1[$.`, R`$f$ متصلة وتزايدية قطعا على $[0;1]$، $f(0)=-1$ و$f(1)=5$: حل واحد بالضبط في $]0;1[$.`) },
        { id: 'k10-a2', difficulty: 2, skill: L('Une étape de dichotomie', 'One bisection step', 'مرحلة من التفرع الثنائي'),
          stem: L(R`$f(x)=x^3-6x^2+6$ a une unique racine $\alpha$ dans $[-2;0]$ ($f(-2)=-26$, $f(0)=6$). Après une étape de dichotomie, $\alpha$ appartient à :`, R`$f(x)=x^3-6x^2+6$ has a unique root $\alpha$ in $[-2;0]$ ($f(-2)=-26$, $f(0)=6$). After one bisection step, $\alpha$ lies in:`, R`$f(x)=x^3-6x^2+6$ لها جذر وحيد $\alpha$ في $[-2;0]$ ($f(-2)=-26$، $f(0)=6$). بعد مرحلة واحدة من التفرع الثنائي ينتمي $\alpha$ إلى:`),
          options: [
            ok(same('$]-1;0[$')),
            no(same('$]-2;-1[$'), L(R`$f(-1)=-1$ a le même signe que $f(-2)$ : pas de changement de signe sur $[-2;-1]$.`, R`$f(-1)=-1$ has the same sign as $f(-2)$: no sign change on $[-2;-1]$.`, R`$f(-1)=-1$ لها نفس إشارة $f(-2)$: لا تغير في الإشارة على $[-2;-1]$.`), 'bisection-step'),
            no(same('$]-0{,}5;0[$'), L(R`C’est deux étapes, et $f(-0{,}5)=4{,}375>0$ placerait $\alpha$ dans $]-1;-0{,}5[$.`, R`That’s two steps, and $f(-0.5)=4.375>0$ would put $\alpha$ in $]-1;-0.5[$.`, R`هذه مرحلتان، و$f(-0{,}5)=4{,}375>0$ تضع $\alpha$ في $]-1;-0{,}5[$.`), 'bisection-step'),
            no(same('$]-2;0[$'), L(R`C’est le point de départ : une étape doit diviser l’amplitude par deux.`, R`That’s the starting point: one step must halve the width.`, R`هذه نقطة الانطلاق: كل مرحلة يجب أن تقسم السعة على اثنين.`), 'bisection-step')
          ], answer: 0,
          explanation: L(R`$m=-1$, $f(-1)=-1-6+6=-1<0$. Le changement de signe est entre $-1$ et $0$ : $\alpha\in\,]-1;0[$.`, R`$m=-1$, $f(-1)=-1-6+6=-1<0$. The sign change is between $-1$ and $0$: $\alpha\in\,]-1;0[$.`, R`$m=-1$ و$f(-1)=-1-6+6=-1<0$. تغير الإشارة بين $-1$ و$0$: $\alpha\in\,]-1;0[$.`) },
        { id: 'k10-a3', difficulty: 2, skill: L('Nombre d’étapes', 'Number of steps', 'عدد المراحل'),
          stem: L(R`On part de $[-2;0]$. Combien d’étapes de dichotomie faut-il au minimum pour un encadrement d’amplitude $\le10^{-2}$ ?`, R`Starting from $[-2;0]$, what is the minimum number of bisection steps for a bracket of width $\le10^{-2}$?`, R`انطلاقا من $[-2;0]$، ما أصغر عدد من مراحل التفرع الثنائي للحصول على تأطير سعته $\le10^{-2}$؟`),
          options: [
            ok(same('$8$')),
            no(same('$7$'), L(R`$\frac{2}{2^7}=\frac{2}{128}\approx0{,}0156>0{,}01$.`, R`$\frac{2}{2^7}=\frac{2}{128}\approx0.0156>0.01$.`, R`$\frac{2}{2^7}=\frac{2}{128}\approx0{,}0156>0{,}01$.`), 'algebra'),
            no(same('$200$'), L(R`L’amplitude est divisée par $2$ à chaque étape, pas diminuée de $0{,}01$.`, R`The width is halved each step, not reduced by $0.01$.`, R`السعة تقسم على $2$ في كل مرحلة، ولا تنقص بـ $0{,}01$.`), 'bisection-step'),
            no(same('$100$'), L(R`Même erreur : la décroissance est géométrique.`, R`Same error: the decrease is geometric.`, R`نفس الخطأ: التناقص هندسي.`), 'bisection-step')
          ], answer: 0,
          explanation: L(R`Il faut $\frac{2}{2^n}\le\frac{1}{100}$, soit $2^n\ge200$. Or $2^7=128$ et $2^8=256$ : $n=8$.`, R`We need $\frac{2}{2^n}\le\frac{1}{100}$, i.e. $2^n\ge200$. Since $2^7=128$ and $2^8=256$: $n=8$.`, R`يلزم $\frac{2}{2^n}\le\frac{1}{100}$ أي $2^n\ge200$. وبما أن $2^7=128$ و$2^8=256$: $n=8$.`) }
      ],
      mastery: [
        { id: 'k10-m1', difficulty: 3, skill: L('Équation trigonométrique', 'Trigonometric equation', 'معادلة مثلثية'),
          stem: L(R`$h(x)=\tan x+x^2-2$. Que peut-on dire de l’équation $h(x)=0$ sur $\left]\frac{\pi}{4};\frac{\pi}{3}\right[$ ?`, R`$h(x)=\tan x+x^2-2$. What can be said about $h(x)=0$ on $\left]\frac{\pi}{4};\frac{\pi}{3}\right[$?`, R`$h(x)=\tan x+x^2-2$. ماذا يمكن القول عن المعادلة $h(x)=0$ على $\left]\frac{\pi}{4};\frac{\pi}{3}\right[$؟`),
          options: [
            ok(L('Elle a exactement une solution.', 'It has exactly one solution.', 'تقبل حلا واحدا بالضبط.')),
            no(L(R`On ne peut rien dire : $\tan$ n’est pas continue sur $\mathbb{R}$.`, R`Nothing can be said: $\tan$ isn’t continuous on $\mathbb{R}$.`, R`لا يمكن قول شيء: $\tan$ غير متصلة على $\mathbb{R}$.`), L(R`Il suffit de la continuité sur $\left[\frac{\pi}{4};\frac{\pi}{3}\right]\subset\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$, où $\tan$ est continue.`, R`Continuity on $\left[\frac{\pi}{4};\frac{\pi}{3}\right]\subset\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ is enough, and $\tan$ is continuous there.`, R`يكفي الاتصال على $\left[\frac{\pi}{4};\frac{\pi}{3}\right]\subset\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ حيث $\tan$ متصلة.`), 'ivt-hypothesis'),
            no(L(R`Aucune solution, car $h\!\left(\frac{\pi}{4}\right)>0$.`, R`No solution, since $h\!\left(\frac{\pi}{4}\right)>0$.`, R`لا حل لأن $h\!\left(\frac{\pi}{4}\right)>0$.`), L(R`$h\!\left(\frac{\pi}{4}\right)=\frac{\pi^2}{16}-1\approx-0{,}38<0$.`, R`$h\!\left(\frac{\pi}{4}\right)=\frac{\pi^2}{16}-1\approx-0.38<0$.`, R`$h\!\left(\frac{\pi}{4}\right)=\frac{\pi^2}{16}-1\approx-0{,}38<0$.`), 'algebra'),
            no(L('Au moins une solution, l’unicité restant inconnue.', 'At least one solution, uniqueness unknown.', 'حل على الأقل، والوحدانية مجهولة.'), L(R`$\tan$ et $x^2$ sont strictement croissantes sur l’intervalle (positif) : $h$ aussi.`, R`$\tan$ and $x^2$ are strictly increasing on the (positive) interval: so is $h$.`, R`$\tan$ و$x^2$ تزايديتان قطعا على المجال (الموجب): وكذلك $h$.`), 'ivt-converse')
          ], answer: 0,
          explanation: L(R`$h$ est continue et strictement croissante sur $\left[\frac{\pi}{4};\frac{\pi}{3}\right]$, $h\!\left(\frac{\pi}{4}\right)=\frac{\pi^2}{16}-1<0$ et $h\!\left(\frac{\pi}{3}\right)=\sqrt3+\frac{\pi^2}{9}-2\approx0{,}83>0$ : une seule solution, dans l’intervalle ouvert.`, R`$h$ is continuous and strictly increasing on $\left[\frac{\pi}{4};\frac{\pi}{3}\right]$, $h\!\left(\frac{\pi}{4}\right)=\frac{\pi^2}{16}-1<0$ and $h\!\left(\frac{\pi}{3}\right)=\sqrt3+\frac{\pi^2}{9}-2\approx0.83>0$: exactly one solution, in the open interval.`, R`$h$ متصلة وتزايدية قطعا على $\left[\frac{\pi}{4};\frac{\pi}{3}\right]$، و$h\!\left(\frac{\pi}{4}\right)=\frac{\pi^2}{16}-1<0$ و$h\!\left(\frac{\pi}{3}\right)=\sqrt3+\frac{\pi^2}{9}-2\approx0{,}83>0$: حل وحيد في المجال المفتوح.`) },
        { id: 'k10-m2', difficulty: 3, skill: L('Point fixe', 'Fixed point', 'النقطة الصامدة'),
          stem: L(R`$f$ est continue sur $[0;1]$ avec $f([0;1])\subset[0;1]$. Pour montrer qu’il existe $c$ tel que $f(c)=c$, on applique le TVI à :`, R`$f$ is continuous on $[0;1]$ with $f([0;1])\subset[0;1]$. To show there is $c$ with $f(c)=c$, apply the IVT to:`, R`$f$ متصلة على $[0;1]$ مع $f([0;1])\subset[0;1]$. لنبين وجود $c$ بحيث $f(c)=c$ نطبق المبرهنة على:`),
          options: [
            ok(L(R`$g(x)=f(x)-x$, qui vérifie $g(0)\ge0\ge g(1)$`, R`$g(x)=f(x)-x$, which satisfies $g(0)\ge0\ge g(1)$`, R`$g(x)=f(x)-x$ التي تحقق $g(0)\ge0\ge g(1)$`)),
            no(L(R`$f$ elle-même, car $f(0)f(1)<0$`, R`$f$ itself, since $f(0)f(1)<0$`, R`$f$ نفسها لأن $f(0)f(1)<0$`), L(R`Rien n’indique que $f$ change de signe ; et un zéro de $f$ n’est pas un point fixe.`, R`Nothing says $f$ changes sign; and a zero of $f$ isn’t a fixed point.`, R`لا شيء يدل على أن $f$ تغير إشارتها؛ وصفر $f$ ليس نقطة صامدة.`), 'ivt-hypothesis'),
            no(L(R`$g(x)=f(x)-x$, mais seulement si $g(0)g(1)<0$ strictement`, R`$g(x)=f(x)-x$, but only if $g(0)g(1)<0$ strictly`, R`$g(x)=f(x)-x$ لكن فقط إذا كان $g(0)g(1)<0$ قطعا`), L(R`Si $g(0)=0$ ou $g(1)=0$, le point fixe est $0$ ou $1$ ; sinon l’inégalité est stricte. Aucun cas n’échappe.`, R`If $g(0)=0$ or $g(1)=0$, the fixed point is $0$ or $1$; otherwise the inequality is strict. No case escapes.`, R`إذا كان $g(0)=0$ أو $g(1)=0$ فالنقطة الصامدة هي $0$ أو $1$؛ وإلا فالمتفاوتة قطعية. لا حالة تفلت.`), 'proof-logic'),
            no(L(R`$f$, à condition qu’elle soit monotone`, R`$f$, provided it is monotone`, R`$f$ بشرط أن تكون رتيبة`), L(R`La monotonie n’est pas nécessaire pour l’existence.`, R`Monotonicity isn’t needed for existence.`, R`الرتابة ليست ضرورية للوجود.`), 'ivt-converse')
          ], answer: 0,
          explanation: L(R`$g$ est continue, $g(0)=f(0)\ge0$ et $g(1)=f(1)-1\le0$ ; $0$ est entre $g(1)$ et $g(0)$, donc le TVI donne $c\in[0;1]$ avec $g(c)=0$, soit $f(c)=c$.`, R`$g$ is continuous, $g(0)=f(0)\ge0$ and $g(1)=f(1)-1\le0$; $0$ lies between $g(1)$ and $g(0)$, so the IVT gives $c\in[0;1]$ with $g(c)=0$, i.e. $f(c)=c$.`, R`$g$ متصلة و$g(0)=f(0)\ge0$ و$g(1)=f(1)-1\le0$؛ $0$ محصور بين $g(1)$ و$g(0)$، إذن تعطي المبرهنة $c\in[0;1]$ بحيث $g(c)=0$ أي $f(c)=c$.`) }
      ]
    }
  };

  /* ───────── k11 · Fonction réciproque ───────── */
  S.concepts.k11 = {
    sci: L(
R`<p><strong>Prop. 11.</strong> Si $f$ est <strong>continue et strictement monotone</strong> sur un intervalle $I$, alors $f$ est une bijection de $I$ sur l’intervalle $J=f(I)$. Sa réciproque $f^{-1}:J\to I$ est définie par</p>
<p>$$f^{-1}(y)=x\iff\big(y=f(x)\ \text{et}\ x\in I\big).$$</p>
<p>On a $f^{-1}(f(x))=x$ pour $x\in I$ et $f(f^{-1}(y))=y$ pour $y\in J$.</p>
<p><strong>Prop. 12.</strong> $f^{-1}$ est continue sur $J$ et strictement monotone, <strong>de même sens</strong> que $f$. Dans un repère orthonormé, $\mathcal{C}_{f^{-1}}$ est le symétrique de $\mathcal{C}_f$ par rapport à la droite $y=x$.</p>
<p><strong>Trouver $f^{-1}$ :</strong> résoudre $y=f(x)$ d’inconnue $x\in I$, et garder la solution qui est dans $I$. Exemple : $f(x)=x^2-2x+5$ sur $[1;+\infty[$ ; $J=[4;+\infty[$ ; $y=(x-1)^2+4$ donne $x=1+\sqrt{y-4}$ (car $x\ge1$), d’où $f^{-1}(x)=1+\sqrt{x-4}$.</p>
<p><strong>Attention :</strong> $f^{-1}$ n’est pas $\frac1f$.</p>`,
R`<p><strong>Prop. 11.</strong> If $f$ is <strong>continuous and strictly monotone</strong> on an interval $I$, then $f$ is a bijection from $I$ onto the interval $J=f(I)$. Its inverse $f^{-1}:J\to I$ is defined by</p>
<p>$$f^{-1}(y)=x\iff\big(y=f(x)\ \text{and}\ x\in I\big).$$</p>
<p>We have $f^{-1}(f(x))=x$ for $x\in I$ and $f(f^{-1}(y))=y$ for $y\in J$.</p>
<p><strong>Prop. 12.</strong> $f^{-1}$ is continuous on $J$ and strictly monotone, <strong>in the same direction</strong> as $f$. In an orthonormal frame, $\mathcal{C}_{f^{-1}}$ is the reflection of $\mathcal{C}_f$ in the line $y=x$.</p>
<p><strong>Finding $f^{-1}$:</strong> solve $y=f(x)$ for $x\in I$, and keep the solution that lies in $I$. Example: $f(x)=x^2-2x+5$ on $[1;+\infty[$; $J=[4;+\infty[$; $y=(x-1)^2+4$ gives $x=1+\sqrt{y-4}$ (since $x\ge1$), so $f^{-1}(x)=1+\sqrt{x-4}$.</p>
<p><strong>Careful:</strong> $f^{-1}$ is not $\frac1f$.</p>`,
R`<p><strong>الخاصية 11.</strong> إذا كانت $f$ <strong>متصلة ورتيبة قطعا</strong> على مجال $I$ فإن $f$ تقابل من $I$ نحو المجال $J=f(I)$. ودالتها العكسية $f^{-1}:J\to I$ معرفة بـ</p>
<p>$$f^{-1}(y)=x\iff\big(y=f(x)\ \wedge\ x\in I\big).$$</p>
<p>لدينا $f^{-1}(f(x))=x$ لكل $x\in I$ و$f(f^{-1}(y))=y$ لكل $y\in J$.</p>
<p><strong>الخاصية 12.</strong> $f^{-1}$ متصلة على $J$ ورتيبة قطعا، <strong>ولها نفس منحى تغير</strong> $f$. في معلم متعامد ممنظم، $\mathcal{C}_{f^{-1}}$ مماثل $\mathcal{C}_f$ بالنسبة للمستقيم $y=x$.</p>
<p><strong>إيجاد $f^{-1}$:</strong> نحل المعادلة $y=f(x)$ ذات المجهول $x\in I$، ونحتفظ بالحل الذي ينتمي إلى $I$. مثال: $f(x)=x^2-2x+5$ على $[1;+\infty[$؛ $J=[4;+\infty[$؛ $y=(x-1)^2+4$ تعطي $x=1+\sqrt{y-4}$ (لأن $x\ge1$)، ومنه $f^{-1}(x)=1+\sqrt{x-4}$.</p>
<p><strong>انتبه:</strong> $f^{-1}$ ليست $\frac1f$.</p>`),
    child: L(
R`<p>Pense au vestiaire d’un théâtre : chaque manteau reçoit un ticket, et chaque ticket correspond à un seul manteau. La fonction $f$ va du manteau au ticket ; la réciproque $f^{-1}$ fait le chemin inverse, du ticket au manteau.</p>
<p>Pour que ça marche, deux manteaux ne doivent jamais avoir le même ticket : c’est la stricte monotonie qui le garantit. Et sur un dessin, revenir en arrière revient à regarder la courbe dans un miroir posé sur la diagonale $y=x$.</p>`,
R`<p>Think of a theatre cloakroom: each coat gets a ticket, and each ticket matches a single coat. The function $f$ goes from coat to ticket; the inverse $f^{-1}$ goes back, from ticket to coat.</p>
<p>For this to work, two coats must never share a ticket: strict monotonicity guarantees it. And on a drawing, going back amounts to looking at the curve in a mirror placed along the diagonal $y=x$.</p>`,
R`<p>فكر في مستودع المعاطف في مسرح: كل معطف يأخذ تذكرة، وكل تذكرة تقابل معطفا واحدا. الدالة $f$ تذهب من المعطف إلى التذكرة، والدالة العكسية $f^{-1}$ تقوم بالطريق المعاكس، من التذكرة إلى المعطف.</p>
<p>لكي ينجح ذلك، لا يجوز أبدا أن يأخذ معطفان نفس التذكرة: الرتابة القطعية تضمن ذلك. وعلى الرسم، الرجوع إلى الوراء يعني النظر إلى المنحنى في مرآة موضوعة على القطر $y=x$.</p>`),
    stages: {
      understand: [
        { id: 'k11-u1', difficulty: 1, skill: L('Hypothèses du théorème', 'Hypotheses of the theorem', 'فرضيات المبرهنة'),
          stem: L(R`Pour conclure que $f$ est une bijection de l’intervalle $I$ sur l’<strong>intervalle</strong> $f(I)$, avec $f^{-1}$ continue, le cours suppose :`, R`To conclude that $f$ is a bijection from the interval $I$ onto the <strong>interval</strong> $f(I)$, with $f^{-1}$ continuous, the course assumes:`, R`لنستنتج أن $f$ تقابل من المجال $I$ نحو <strong>المجال</strong> $f(I)$ وأن $f^{-1}$ متصلة، يفترض الدرس:`),
          options: [
            ok(L(R`$f$ continue et strictement monotone sur $I$`, R`$f$ continuous and strictly monotone on $I$`, R`$f$ متصلة ورتيبة قطعا على $I$`)),
            no(L(R`$f$ continue sur $I$`, R`$f$ continuous on $I$`, R`$f$ متصلة على $I$`), L(R`$x^2$ est continue sur $[-1;1]$ mais $f(-1)=f(1)$ : pas injective.`, R`$x^2$ is continuous on $[-1;1]$ but $f(-1)=f(1)$: not injective.`, R`$x^2$ متصلة على $[-1;1]$ لكن $f(-1)=f(1)$: ليست تباينية.`), 'bijection-monotone'),
            no(L(R`$f$ strictement monotone sur $I$`, R`$f$ strictly monotone on $I$`, R`$f$ رتيبة قطعا على $I$`), L(R`Sans continuité, $f(I)$ peut avoir un trou : $x$ sur $[0;1]$ et $x+1$ sur $]1;2]$ donne $[0;1]\cup]2;3]$.`, R`Without continuity $f(I)$ can have a gap: $x$ on $[0;1]$ and $x+1$ on $]1;2]$ gives $[0;1]\cup]2;3]$.`, R`دون اتصال قد تكون في $f(I)$ ثغرة: $x$ على $[0;1]$ و$x+1$ على $]1;2]$ تعطي $[0;1]\cup]2;3]$.`), 'bijection-monotone'),
            no(L(R`$f$ continue et $f(I)$ intervalle`, R`$f$ continuous and $f(I)$ an interval`, R`$f$ متصلة و$f(I)$ مجال`), L(R`C’est toujours vrai pour $f$ continue, et ça ne donne pas l’injectivité ($x^2$ sur $[-1;1]$).`, R`That always holds for continuous $f$, and it doesn’t give injectivity ($x^2$ on $[-1;1]$).`, R`هذا صحيح دائما لكل $f$ متصلة، ولا يعطي التباين ($x^2$ على $[-1;1]$).`), 'bijection-monotone')
          ], answer: 0,
          explanation: L(R`Continuité : $f(I)$ est un intervalle. Stricte monotonie : chaque valeur a un seul antécédent. Ensemble : bijection de $I$ sur $f(I)$.`, R`Continuity: $f(I)$ is an interval. Strict monotonicity: each value has a single preimage. Together: a bijection from $I$ onto $f(I)$.`, R`الاتصال: $f(I)$ مجال. الرتابة القطعية: لكل قيمة سابق واحد. معا: تقابل من $I$ نحو $f(I)$.`) },
        { id: 'k11-u2', difficulty: 1, skill: L(R`$f^{-1}$ ou $\frac1f$ ?`, R`$f^{-1}$ or $\frac1f$?`, R`$f^{-1}$ أم $\frac1f$؟`),
          stem: L(R`$f(x)=2x+1$ sur $\mathbb{R}$. Que vaut $f^{-1}(x)$ ?`, R`$f(x)=2x+1$ on $\mathbb{R}$. What is $f^{-1}(x)$?`, R`$f(x)=2x+1$ على $\mathbb{R}$. ما هي $f^{-1}(x)$؟`),
          options: [
            ok(same(R`$\dfrac{x-1}{2}$`)),
            no(same(R`$\dfrac{1}{2x+1}$`), L(R`C’est $\frac1f$, l’inverse pour la multiplication, pas la réciproque.`, R`That’s $\frac1f$, the multiplicative inverse, not the inverse function.`, R`هذه $\frac1f$، مقلوب الدالة، وليست الدالة العكسية.`), 'inverse-not-reciprocal'),
            no(same('$2x-1$'), L(R`Vérification : $f(2x-1)=4x-1\neq x$.`, R`Check: $f(2x-1)=4x-1\neq x$.`, R`تحقق: $f(2x-1)=4x-1\neq x$.`), 'algebra'),
            no(same(R`$\dfrac{x+1}{2}$`), L(R`$y=2x+1\iff x=\frac{y-1}{2}$ : signe inversé.`, R`$y=2x+1\iff x=\frac{y-1}{2}$: wrong sign.`, R`$y=2x+1\iff x=\frac{y-1}{2}$: الإشارة مقلوبة.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$y=2x+1\iff x=\frac{y-1}{2}$. Vérification : $f\!\left(\frac{x-1}{2}\right)=x$.`, R`$y=2x+1\iff x=\frac{y-1}{2}$. Check: $f\!\left(\frac{x-1}{2}\right)=x$.`, R`$y=2x+1\iff x=\frac{y-1}{2}$. تحقق: $f\!\left(\frac{x-1}{2}\right)=x$.`) },
        { id: 'k11-u3', difficulty: 2, skill: L('Sens de variation de la réciproque', 'Monotonicity of the inverse', 'منحى تغير الدالة العكسية'),
          stem: L(R`$f$ est continue et strictement décroissante sur $I$. Alors $f^{-1}$ est :`, R`$f$ is continuous and strictly decreasing on $I$. Then $f^{-1}$ is:`, R`$f$ متصلة وتناقصية قطعا على $I$. إذن $f^{-1}$:`),
          options: [
            ok(L(R`continue et strictement décroissante sur $f(I)$`, R`continuous and strictly decreasing on $f(I)$`, R`متصلة وتناقصية قطعا على $f(I)$`)),
            no(L(R`continue et strictement croissante sur $f(I)$`, R`continuous and strictly increasing on $f(I)$`, R`متصلة وتزايدية قطعا على $f(I)$`), L(R`$f^{-1}$ a le même sens que $f$ : avec $f(x)=-x$, $f^{-1}(x)=-x$ décroît aussi.`, R`$f^{-1}$ goes the same way as $f$: with $f(x)=-x$, $f^{-1}(x)=-x$ also decreases.`, R`$f^{-1}$ لها نفس منحى $f$: مع $f(x)=-x$ لدينا $f^{-1}(x)=-x$ تناقصية أيضا.`), 'inverse-monotonicity'),
            no(L(R`continue et strictement décroissante sur $I$`, R`continuous and strictly decreasing on $I$`, R`متصلة وتناقصية قطعا على $I$`), L(R`$f^{-1}$ est définie sur $J=f(I)$, pas sur $I$.`, R`$f^{-1}$ is defined on $J=f(I)$, not on $I$.`, R`$f^{-1}$ معرفة على $J=f(I)$ وليس على $I$.`), 'composite-domain'),
            no(L(R`symétrique de $f$ par rapport à $y=-x$`, R`the reflection of $f$ in $y=-x$`, R`مماثلة $f$ بالنسبة لـ $y=-x$`), L(R`La symétrie se fait par rapport à $y=x$.`, R`The reflection is in $y=x$.`, R`التماثل بالنسبة لـ $y=x$.`), 'inverse-symmetry')
          ], answer: 0,
          explanation: L(R`Prop. 12 : $f^{-1}$ est continue sur $J=f(I)$, strictement monotone de même sens que $f$.`, R`Prop. 12: $f^{-1}$ is continuous on $J=f(I)$, strictly monotone in the same direction as $f$.`, R`الخاصية 12: $f^{-1}$ متصلة على $J=f(I)$ ورتيبة قطعا بنفس منحى $f$.`) }
      ],
      apply: [
        { id: 'k11-a1', difficulty: 2, skill: L('Expliciter la réciproque', 'Finding the inverse explicitly', 'تحديد الدالة العكسية صراحة'),
          stem: L(R`$f(x)=x^2-2x+5$ réalise une bijection de $[1;+\infty[$ sur $[4;+\infty[$. Pour $x\ge4$, $f^{-1}(x)=$`, R`$f(x)=x^2-2x+5$ is a bijection from $[1;+\infty[$ onto $[4;+\infty[$. For $x\ge4$, $f^{-1}(x)=$`, R`$f(x)=x^2-2x+5$ تقابل من $[1;+\infty[$ نحو $[4;+\infty[$. من أجل $x\ge4$، $f^{-1}(x)=$`),
          options: [
            ok(same(R`$1+\sqrt{x-4}$`)),
            no(same(R`$1-\sqrt{x-4}$`), L(R`Cette racine est $\le1$ : elle n’est pas dans $[1;+\infty[$ (sauf pour $x=4$).`, R`This root is $\le1$: it isn’t in $[1;+\infty[$ (except for $x=4$).`, R`هذا الجذر $\le1$: لا ينتمي إلى $[1;+\infty[$ (إلا من أجل $x=4$).`), 'inverse-branch'),
            no(same(R`$1+\sqrt{x+4}$`), L(R`$y=(x-1)^2+4$ donne $(x-1)^2=y-4$.`, R`$y=(x-1)^2+4$ gives $(x-1)^2=y-4$.`, R`$y=(x-1)^2+4$ تعطي $(x-1)^2=y-4$.`), 'algebra'),
            no(same(R`$\dfrac{1}{x^2-2x+5}$`), L(R`C’est $\frac1f$.`, R`That’s $\frac1f$.`, R`هذه $\frac1f$.`), 'inverse-not-reciprocal')
          ], answer: 0,
          explanation: L(R`$y=(x-1)^2+4\iff(x-1)^2=y-4\iff x-1=\sqrt{y-4}$ car $x-1\ge0$.`, R`$y=(x-1)^2+4\iff(x-1)^2=y-4\iff x-1=\sqrt{y-4}$ since $x-1\ge0$.`, R`$y=(x-1)^2+4\iff(x-1)^2=y-4\iff x-1=\sqrt{y-4}$ لأن $x-1\ge0$.`) },
        { id: 'k11-a2', difficulty: 2, skill: L('Choisir la bonne branche', 'Choosing the right branch', 'اختيار الفرع الصحيح'),
          stem: L(R`$f(x)=4x-x^2$ réalise une bijection de $]-\infty;2[$ sur $]-\infty;4[$. Que vaut $f^{-1}$ ?`, R`$f(x)=4x-x^2$ is a bijection from $]-\infty;2[$ onto $]-\infty;4[$. What is $f^{-1}$?`, R`$f(x)=4x-x^2$ تقابل من $]-\infty;2[$ نحو $]-\infty;4[$. ما هي $f^{-1}$؟`),
          options: [
            ok(L(R`$f^{-1}(x)=2-\sqrt{4-x}$ pour $x<4$`, R`$f^{-1}(x)=2-\sqrt{4-x}$ for $x<4$`, R`$f^{-1}(x)=2-\sqrt{4-x}$ من أجل $x<4$`)),
            no(L(R`$f^{-1}(x)=2+\sqrt{4-x}$ pour $x<4$`, R`$f^{-1}(x)=2+\sqrt{4-x}$ for $x<4$`, R`$f^{-1}(x)=2+\sqrt{4-x}$ من أجل $x<4$`), L(R`Ces valeurs sont $>2$ : hors de $]-\infty;2[$.`, R`These values are $>2$: outside $]-\infty;2[$.`, R`هذه القيم $>2$: خارج $]-\infty;2[$.`), 'inverse-branch'),
            no(L(R`$f^{-1}(x)=2-\sqrt{x-4}$ pour $x>4$`, R`$f^{-1}(x)=2-\sqrt{x-4}$ for $x>4$`, R`$f^{-1}(x)=2-\sqrt{x-4}$ من أجل $x>4$`), L(R`$y=4-(x-2)^2$ donne $(x-2)^2=4-y$, et $f^{-1}$ est définie sur $]-\infty;4[$.`, R`$y=4-(x-2)^2$ gives $(x-2)^2=4-y$, and $f^{-1}$ is defined on $]-\infty;4[$.`, R`$y=4-(x-2)^2$ تعطي $(x-2)^2=4-y$، و$f^{-1}$ معرفة على $]-\infty;4[$.`), 'algebra'),
            no(L(R`$f^{-1}(x)=2-\sqrt{4-x}$ pour $x<2$`, R`$f^{-1}(x)=2-\sqrt{4-x}$ for $x<2$`, R`$f^{-1}(x)=2-\sqrt{4-x}$ من أجل $x<2$`), L(R`$f^{-1}$ part de $J=f(I)=]-\infty;4[$, pas de $I$.`, R`$f^{-1}$ starts from $J=f(I)=]-\infty;4[$, not from $I$.`, R`$f^{-1}$ تنطلق من $J=f(I)=]-\infty;4[$ وليس من $I$.`), 'composite-domain')
          ], answer: 0,
          explanation: L(R`$y=4-(x-2)^2\iff(x-2)^2=4-y\iff x-2=-\sqrt{4-y}$, car $x-2<0$ sur $I$.`, R`$y=4-(x-2)^2\iff(x-2)^2=4-y\iff x-2=-\sqrt{4-y}$, since $x-2<0$ on $I$.`, R`$y=4-(x-2)^2\iff(x-2)^2=4-y\iff x-2=-\sqrt{4-y}$ لأن $x-2<0$ على $I$.`) }
      ],
      mastery: [
        { id: 'k11-m1', difficulty: 3, skill: L('Intervalle image', 'Image interval', 'المجال الصورة'),
          stem: L(R`$f(x)=\dfrac{x}{x^2+2}$ sur $I=[0;\sqrt2]$ (où $f'(x)=\frac{2-x^2}{(x^2+2)^2}$). $f$ est une bijection de $I$ sur :`, R`$f(x)=\dfrac{x}{x^2+2}$ on $I=[0;\sqrt2]$ (where $f'(x)=\frac{2-x^2}{(x^2+2)^2}$). $f$ is a bijection from $I$ onto:`, R`$f(x)=\dfrac{x}{x^2+2}$ على $I=[0;\sqrt2]$ (حيث $f'(x)=\frac{2-x^2}{(x^2+2)^2}$). $f$ تقابل من $I$ نحو:`),
          options: [
            ok(same(R`$\left[0;\frac{\sqrt2}{4}\right]$`)),
            no(same(R`$\left[0;\frac{\sqrt2}{2}\right]$`), L(R`$f(\sqrt2)=\frac{\sqrt2}{2+2}=\frac{\sqrt2}{4}$.`, R`$f(\sqrt2)=\frac{\sqrt2}{2+2}=\frac{\sqrt2}{4}$.`, R`$f(\sqrt2)=\frac{\sqrt2}{2+2}=\frac{\sqrt2}{4}$.`), 'algebra'),
            no(same(R`$\left]0;\frac{\sqrt2}{4}\right[$`), L(R`Image d’un segment : les bornes $f(0)$ et $f(\sqrt2)$ sont atteintes.`, R`Image of a segment: the endpoints $f(0)$ and $f(\sqrt2)$ are attained.`, R`صورة قطعة: الطرفان $f(0)$ و$f(\sqrt2)$ يبلغان.`), 'image-nature'),
            no(same(R`$[0;+\infty[$`), L(R`$f$ est bornée sur le segment $I$.`, R`$f$ is bounded on the segment $I$.`, R`$f$ محدودة على القطعة $I$.`), 'image-nature')
          ], answer: 0,
          explanation: L(R`$f'>0$ sur $[0;\sqrt2[$ : $f$ est continue et strictement croissante sur $I$, donc bijection de $I$ sur $[f(0);f(\sqrt2)]=\left[0;\frac{\sqrt2}{4}\right]$.`, R`$f'>0$ on $[0;\sqrt2[$: $f$ is continuous and strictly increasing on $I$, hence a bijection from $I$ onto $[f(0);f(\sqrt2)]=\left[0;\frac{\sqrt2}{4}\right]$.`, R`$f'>0$ على $[0;\sqrt2[$: $f$ متصلة وتزايدية قطعا على $I$، إذن تقابل من $I$ نحو $[f(0);f(\sqrt2)]=\left[0;\frac{\sqrt2}{4}\right]$.`) },
        { id: 'k11-m2', difficulty: 3, skill: L('Réciproque par une équation du 2nd degré', 'Inverse via a quadratic', 'العكسية بمعادلة من الدرجة الثانية'),
          stem: L(R`Même $f$. Pour $y\in\left]0;\frac{\sqrt2}{4}\right]$, $f^{-1}(y)=$`, R`Same $f$. For $y\in\left]0;\frac{\sqrt2}{4}\right]$, $f^{-1}(y)=$`, R`نفس $f$. من أجل $y\in\left]0;\frac{\sqrt2}{4}\right]$، $f^{-1}(y)=$`),
          options: [
            ok(same(R`$\dfrac{1-\sqrt{1-8y^2}}{2y}$`)),
            no(same(R`$\dfrac{1+\sqrt{1-8y^2}}{2y}$`), L(R`Pour $y$ petit, cette racine est très grande (environ $\frac1y$) : elle sort de $[0;\sqrt2]$.`, R`For small $y$ this root is huge (about $\frac1y$): it leaves $[0;\sqrt2]$.`, R`من أجل $y$ صغير يكون هذا الجذر كبيرا جدا (حوالي $\frac1y$): يخرج من $[0;\sqrt2]$.`), 'inverse-branch'),
            no(same(R`$\dfrac{y^2+2}{y}$`), L(R`C’est $\frac{1}{f(y)}$.`, R`That’s $\frac{1}{f(y)}$.`, R`هذا $\frac{1}{f(y)}$.`), 'inverse-not-reciprocal'),
            no(same(R`$\dfrac{1-\sqrt{1+8y^2}}{2y}$`), L(R`Discriminant de $yx^2-x+2y=0$ : $1-8y^2$. Et cette expression serait négative.`, R`The discriminant of $yx^2-x+2y=0$ is $1-8y^2$. And this expression would be negative.`, R`مميز $yx^2-x+2y=0$ هو $1-8y^2$. وهذه العبارة ستكون سالبة.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$y=\frac{x}{x^2+2}\iff yx^2-x+2y=0$, $\Delta=1-8y^2\ge0$. Les racines sont $\frac{1\pm\sqrt{\Delta}}{2y}$ ; la petite est dans $[0;\sqrt2]$ (en $y=\frac{\sqrt2}{4}$ elle vaut $\sqrt2$).`, R`$y=\frac{x}{x^2+2}\iff yx^2-x+2y=0$, $\Delta=1-8y^2\ge0$. The roots are $\frac{1\pm\sqrt{\Delta}}{2y}$; the smaller one lies in $[0;\sqrt2]$ (at $y=\frac{\sqrt2}{4}$ it equals $\sqrt2$).`, R`$y=\frac{x}{x^2+2}\iff yx^2-x+2y=0$ و$\Delta=1-8y^2\ge0$. الجذران $\frac{1\pm\sqrt{\Delta}}{2y}$؛ والأصغر ينتمي إلى $[0;\sqrt2]$ (في $y=\frac{\sqrt2}{4}$ يساوي $\sqrt2$).`) }
      ]
    }
  };

  /* ───────── k12 · Arctan ───────── */
  S.concepts.k12 = {
    sci: L(
R`<p><strong>Définition 6.</strong> $\tan$ est continue et strictement croissante sur $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$, d’image $\mathbb{R}$. Sa réciproque est $\arctan:\mathbb{R}\to\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ :</p>
<p>$$\arctan x=y\iff\left(\tan y=x\ \text{et}\ y\in\left]-\tfrac{\pi}{2};\tfrac{\pi}{2}\right[\right).$$</p>
<p><strong>Prop. 13.</strong> $\tan(\arctan x)=x$ pour tout $x\in\mathbb{R}$, mais $\arctan(\tan x)=x$ <strong>seulement</strong> pour $x\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$. $\arctan$ est continue, strictement croissante et impaire ; $\lim\limits_{+\infty}\arctan=\frac{\pi}{2}$, $\lim\limits_{-\infty}\arctan=-\frac{\pi}{2}$, $\lim\limits_{x\to0}\frac{\arctan x}{x}=1$.</p>
<p><strong>Valeurs :</strong> $\arctan0=0$, $\arctan\frac{\sqrt3}{3}=\frac{\pi}{6}$, $\arctan1=\frac{\pi}{4}$, $\arctan\sqrt3=\frac{\pi}{3}$.</p>
<p><strong>Conséquence démontrée.</strong> Pour $x>0$ : $\arctan x+\arctan\frac1x=\frac{\pi}{2}$. En effet, $a=\arctan x\in\left]0;\frac{\pi}{2}\right[$, donc $\frac{\pi}{2}-a\in\left]0;\frac{\pi}{2}\right[$ et $\tan\left(\frac{\pi}{2}-a\right)=\frac{1}{\tan a}=\frac1x$.</p>`,
R`<p><strong>Definition 6.</strong> $\tan$ is continuous and strictly increasing on $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$, with image $\mathbb{R}$. Its inverse is $\arctan:\mathbb{R}\to\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$:</p>
<p>$$\arctan x=y\iff\left(\tan y=x\ \text{and}\ y\in\left]-\tfrac{\pi}{2};\tfrac{\pi}{2}\right[\right).$$</p>
<p><strong>Prop. 13.</strong> $\tan(\arctan x)=x$ for every $x\in\mathbb{R}$, but $\arctan(\tan x)=x$ <strong>only</strong> for $x\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$. $\arctan$ is continuous, strictly increasing and odd; $\lim\limits_{+\infty}\arctan=\frac{\pi}{2}$, $\lim\limits_{-\infty}\arctan=-\frac{\pi}{2}$, $\lim\limits_{x\to0}\frac{\arctan x}{x}=1$.</p>
<p><strong>Values:</strong> $\arctan0=0$, $\arctan\frac{\sqrt3}{3}=\frac{\pi}{6}$, $\arctan1=\frac{\pi}{4}$, $\arctan\sqrt3=\frac{\pi}{3}$.</p>
<p><strong>A proved consequence.</strong> For $x>0$: $\arctan x+\arctan\frac1x=\frac{\pi}{2}$. Indeed, $a=\arctan x\in\left]0;\frac{\pi}{2}\right[$, so $\frac{\pi}{2}-a\in\left]0;\frac{\pi}{2}\right[$ and $\tan\left(\frac{\pi}{2}-a\right)=\frac{1}{\tan a}=\frac1x$.</p>`,
R`<p><strong>التعريف 6.</strong> $\tan$ متصلة وتزايدية قطعا على $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ وصورتها $\mathbb{R}$. دالتها العكسية هي $\arctan:\mathbb{R}\to\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$:</p>
<p>$$\arctan x=y\iff\left(\tan y=x\ \wedge\ y\in\left]-\tfrac{\pi}{2};\tfrac{\pi}{2}\right[\right).$$</p>
<p><strong>الخاصية 13.</strong> $\tan(\arctan x)=x$ لكل $x\in\mathbb{R}$، لكن $\arctan(\tan x)=x$ <strong>فقط</strong> من أجل $x\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$. $\arctan$ متصلة وتزايدية قطعا وفردية؛ $\lim\limits_{+\infty}\arctan=\frac{\pi}{2}$ و$\lim\limits_{-\infty}\arctan=-\frac{\pi}{2}$ و$\lim\limits_{x\to0}\frac{\arctan x}{x}=1$.</p>
<p><strong>قيم:</strong> $\arctan0=0$ و$\arctan\frac{\sqrt3}{3}=\frac{\pi}{6}$ و$\arctan1=\frac{\pi}{4}$ و$\arctan\sqrt3=\frac{\pi}{3}$.</p>
<p><strong>نتيجة مبرهنة.</strong> من أجل $x>0$: $\arctan x+\arctan\frac1x=\frac{\pi}{2}$. فعلا، $a=\arctan x\in\left]0;\frac{\pi}{2}\right[$، إذن $\frac{\pi}{2}-a\in\left]0;\frac{\pi}{2}\right[$ و$\tan\left(\frac{\pi}{2}-a\right)=\frac{1}{\tan a}=\frac1x$.</p>`),
    child: L(
R`<p>La tangente transforme un angle en une pente. $\arctan$ fait le contraire : tu lui donnes une pente, elle te rend l’angle. Mais pour qu’il n’y ait qu’une seule réponse, on ne garde que les angles entre $-90°$ et $+90°$ (exclus) : c’est comme si la machine n’avait que cette petite fenêtre de réponses.</p>
<p>Pente très grande ? L’angle se rapproche de $90°$ sans jamais l’atteindre. Pente nulle ? Angle nul.</p>`,
R`<p>The tangent turns an angle into a slope. $\arctan$ does the reverse: give it a slope and it hands back the angle. But so that there is only one answer, we keep only angles between $-90°$ and $+90°$ (excluded): as if the machine had only this small window of answers.</p>
<p>Huge slope? The angle gets close to $90°$ without ever reaching it. Zero slope? Zero angle.</p>`,
R`<p>الظل يحول زاوية إلى ميل. و$\arctan$ تفعل العكس: تعطيها ميلا فتعيد لك الزاوية. لكن لكي يكون هناك جواب واحد، لا نحتفظ إلا بالزوايا بين $-90°$ و$+90°$ (مستثناة): كأن الآلة ليس لها إلا هذه النافذة الصغيرة من الأجوبة.</p>
<p>ميل كبير جدا؟ الزاوية تقترب من $90°$ دون أن تبلغها. ميل منعدم؟ زاوية منعدمة.</p>`),
    stages: {
      understand: [
        { id: 'k12-u1', difficulty: 2, skill: L(R`$\arctan(\tan x)$ hors de l’intervalle`, R`$\arctan(\tan x)$ outside the interval`, R`$\arctan(\tan x)$ خارج المجال`),
          stem: same(R`$\arctan\left(\tan\dfrac{3\pi}{4}\right)=\ ?$`),
          options: [
            ok(same(R`$-\frac{\pi}{4}$`)),
            no(same(R`$\frac{3\pi}{4}$`), L(R`$\frac{3\pi}{4}\notin\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ : $\arctan$ ne peut pas rendre cette valeur.`, R`$\frac{3\pi}{4}\notin\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$: $\arctan$ can’t return that value.`, R`$\frac{3\pi}{4}\notin\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$: لا يمكن لـ $\arctan$ أن تعطي هذه القيمة.`), 'arctan-range'),
            no(same(R`$\frac{\pi}{4}$`), L(R`$\tan\frac{3\pi}{4}=-1$, et $\arctan(-1)=-\frac{\pi}{4}$.`, R`$\tan\frac{3\pi}{4}=-1$, and $\arctan(-1)=-\frac{\pi}{4}$.`, R`$\tan\frac{3\pi}{4}=-1$ و$\arctan(-1)=-\frac{\pi}{4}$.`), 'algebra'),
            no(same(R`$-\frac{3\pi}{4}$`), L(R`Hors de $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ aussi.`, R`Also outside $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$.`, R`خارج $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ أيضا.`), 'arctan-range')
          ], answer: 0,
          explanation: L(R`$\tan\frac{3\pi}{4}=\tan\left(-\frac{\pi}{4}\right)=-1$ (période $\pi$), et $-\frac{\pi}{4}\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ : réponse $-\frac{\pi}{4}$.`, R`$\tan\frac{3\pi}{4}=\tan\left(-\frac{\pi}{4}\right)=-1$ (period $\pi$), and $-\frac{\pi}{4}\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$: answer $-\frac{\pi}{4}$.`, R`$\tan\frac{3\pi}{4}=\tan\left(-\frac{\pi}{4}\right)=-1$ (الدور $\pi$)، و$-\frac{\pi}{4}\in\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$: الجواب $-\frac{\pi}{4}$.`) },
        { id: 'k12-u2', difficulty: 1, skill: L('Valeurs remarquables', 'Key values', 'قيم مرجعية'),
          stem: same(R`$\arctan\left(-\sqrt3\right)=\ ?$`),
          options: [
            ok(same(R`$-\frac{\pi}{3}$`)),
            no(same(R`$\frac{2\pi}{3}$`), L(R`$\tan\frac{2\pi}{3}=-\sqrt3$ mais $\frac{2\pi}{3}$ est hors de l’intervalle des valeurs d’$\arctan$.`, R`$\tan\frac{2\pi}{3}=-\sqrt3$, but $\frac{2\pi}{3}$ is outside the range of $\arctan$.`, R`$\tan\frac{2\pi}{3}=-\sqrt3$ لكن $\frac{2\pi}{3}$ خارج مجال قيم $\arctan$.`), 'arctan-range'),
            no(same(R`$-\frac{\pi}{6}$`), L(R`$\tan\frac{\pi}{6}=\frac{\sqrt3}{3}$, pas $\sqrt3$.`, R`$\tan\frac{\pi}{6}=\frac{\sqrt3}{3}$, not $\sqrt3$.`, R`$\tan\frac{\pi}{6}=\frac{\sqrt3}{3}$ وليس $\sqrt3$.`), 'algebra'),
            no(same(R`$\frac{\pi}{3}$`), L(R`$\arctan$ est impaire : $\arctan(-\sqrt3)=-\arctan\sqrt3$.`, R`$\arctan$ is odd: $\arctan(-\sqrt3)=-\arctan\sqrt3$.`, R`$\arctan$ فردية: $\arctan(-\sqrt3)=-\arctan\sqrt3$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$\arctan\sqrt3=\frac{\pi}{3}$ et $\arctan$ est impaire.`, R`$\arctan\sqrt3=\frac{\pi}{3}$ and $\arctan$ is odd.`, R`$\arctan\sqrt3=\frac{\pi}{3}$ و$\arctan$ فردية.`) },
        { id: 'k12-u3', difficulty: 2, skill: L('Composées tan / Arctan', 'tan / Arctan compositions', 'المركب tan / Arctan'),
          stem: L(R`Laquelle est vraie <strong>pour tout</strong> $x\in\mathbb{R}$ ?`, R`Which one holds <strong>for every</strong> $x\in\mathbb{R}$?`, R`أي عبارة صحيحة <strong>لكل</strong> $x\in\mathbb{R}$؟`),
          options: [
            ok(same(R`$\tan(\arctan x)=x$`)),
            no(same(R`$\arctan(\tan x)=x$`), L(R`Seulement sur $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ ; et $\tan x$ n’existe même pas en $\frac{\pi}{2}$.`, R`Only on $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$; and $\tan x$ doesn’t even exist at $\frac{\pi}{2}$.`, R`فقط على $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$؛ و$\tan x$ غير موجود حتى في $\frac{\pi}{2}$.`), 'arctan-range'),
            no(same(R`$\arctan x=\dfrac{1}{\tan x}$`), L(R`$\arctan$ est la réciproque de $\tan$, pas son inverse $\frac{1}{\tan}$.`, R`$\arctan$ is the inverse function of $\tan$, not $\frac{1}{\tan}$.`, R`$\arctan$ هي الدالة العكسية لـ $\tan$ وليست $\frac{1}{\tan}$.`), 'inverse-not-reciprocal'),
            no(same(R`$\arctan(-x)=\arctan x$`), L(R`$\arctan$ est impaire, pas paire.`, R`$\arctan$ is odd, not even.`, R`$\arctan$ فردية وليست زوجية.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$\arctan x$ est l’angle de $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ dont la tangente est $x$ : donc $\tan(\arctan x)=x$ toujours. L’autre sens ne vaut que pour les angles de cet intervalle.`, R`$\arctan x$ is the angle in $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ whose tangent is $x$: so $\tan(\arctan x)=x$ always. The other way round only holds for angles in that interval.`, R`$\arctan x$ هي الزاوية من $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ التي ظلها $x$: إذن $\tan(\arctan x)=x$ دائما. والاتجاه الآخر لا يصح إلا للزوايا من هذا المجال.`) }
      ],
      apply: [
        { id: 'k12-a1', difficulty: 2, skill: L('Limite en 0', 'Limit at 0', 'النهاية في 0'),
          stem: same(R`$\lim\limits_{x\to0}\dfrac{\arctan(3x)}{x}=\ ?$`),
          options: [
            ok(same('$3$')),
            no(same('$1$'), L(R`$\frac{\arctan u}{u}\to1$ avec $u=3x$ : il reste le facteur $3$.`, R`$\frac{\arctan u}{u}\to1$ with $u=3x$: the factor $3$ remains.`, R`$\frac{\arctan u}{u}\to1$ مع $u=3x$: يبقى العامل $3$.`), 'trig-limit'),
            no(same(R`$\frac13$`), L('Facteur inversé.', 'Factor inverted.', 'العامل مقلوب.'), 'trig-limit'),
            no(same('$0$'), L(R`Forme $\frac00$, pas $0$.`, R`A $\frac00$ form, not $0$.`, R`شكل $\frac00$ وليس $0$.`), 'limit-ops')
          ], answer: 0,
          explanation: L(R`$\frac{\arctan 3x}{x}=3\cdot\frac{\arctan 3x}{3x}\to3$.`, R`$\frac{\arctan 3x}{x}=3\cdot\frac{\arctan 3x}{3x}\to3$.`, R`$\frac{\arctan 3x}{x}=3\cdot\frac{\arctan 3x}{3x}\to3$.`) },
        { id: 'k12-a2', difficulty: 2, skill: L('Composée en l’infini', 'Composition at infinity', 'المركب في اللانهاية'),
          stem: same(R`$\lim\limits_{x\to+\infty}\arctan\left(\dfrac{x+1}{1-x}\right)=\ ?$`),
          options: [
            ok(same(R`$-\frac{\pi}{4}$`)),
            no(same(R`$\frac{\pi}{4}$`), L(R`$\frac{x+1}{1-x}\to-1$ (rapport des termes dominants $\frac{x}{-x}$).`, R`$\frac{x+1}{1-x}\to-1$ (ratio of leading terms $\frac{x}{-x}$).`, R`$\frac{x+1}{1-x}\to-1$ (خارج الحدين المهيمنين $\frac{x}{-x}$).`), 'algebra'),
            no(same(R`$\frac{\pi}{2}$`), L(R`Le quotient ne tend pas vers $+\infty$, mais vers $-1$.`, R`The quotient doesn’t tend to $+\infty$ but to $-1$.`, R`الخارج لا يؤول إلى $+\infty$ بل إلى $-1$.`), 'arctan-range'),
            no(same(R`$-\frac{\pi}{2}$`), L(R`Ce serait le cas si le quotient tendait vers $-\infty$.`, R`That would be the case if the quotient tended to $-\infty$.`, R`سيكون كذلك لو آل الخارج إلى $-\infty$.`), 'arctan-range')
          ], answer: 0,
          explanation: L(R`$\frac{x+1}{1-x}\to-1$ et $\arctan$ est continue en $-1$ : limite $\arctan(-1)=-\frac{\pi}{4}$.`, R`$\frac{x+1}{1-x}\to-1$ and $\arctan$ is continuous at $-1$: limit $\arctan(-1)=-\frac{\pi}{4}$.`, R`$\frac{x+1}{1-x}\to-1$ و$\arctan$ متصلة في $-1$: النهاية $\arctan(-1)=-\frac{\pi}{4}$.`) }
      ],
      mastery: [
        { id: 'k12-m1', difficulty: 3, skill: L('Équations avec Arctan', 'Equations with Arctan', 'معادلات بـ Arctan'),
          stem: L(R`Laquelle de ces équations n’a <strong>aucune</strong> solution réelle ?`, R`Which of these equations has <strong>no</strong> real solution?`, R`أي هذه المعادلات <strong>ليس لها</strong> حل حقيقي؟`),
          options: [
            ok(same(R`$\arctan x=\frac{2\pi}{3}$`)),
            no(same(R`$\arctan x=-1{,}5$`), L(R`$-\frac{\pi}{2}\approx-1{,}571<-1{,}5$ : la valeur est dans l’intervalle, solution $x=\tan(-1{,}5)$.`, R`$-\frac{\pi}{2}\approx-1.571<-1.5$: the value is in range, solution $x=\tan(-1.5)$.`, R`$-\frac{\pi}{2}\approx-1{,}571<-1{,}5$: القيمة داخل المجال، والحل $x=\tan(-1{,}5)$.`), 'arctan-range'),
            no(same(R`$\tan x=\frac{2\pi}{3}$`), L(R`$\tan$ prend toutes les valeurs réelles : $x=\arctan\frac{2\pi}{3}+k\pi$.`, R`$\tan$ takes every real value: $x=\arctan\frac{2\pi}{3}+k\pi$.`, R`$\tan$ تأخذ كل القيم الحقيقية: $x=\arctan\frac{2\pi}{3}+k\pi$.`), 'arctan-range'),
            no(same(R`$\arctan x=\frac{\pi}{4}$`), L(R`Solution $x=1$.`, R`Solution $x=1$.`, R`الحل $x=1$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$\arctan$ prend ses valeurs dans $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$, et $\frac{2\pi}{3}>\frac{\pi}{2}$.`, R`$\arctan$ takes its values in $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$, and $\frac{2\pi}{3}>\frac{\pi}{2}$.`, R`قيم $\arctan$ توجد في $\left]-\frac{\pi}{2};\frac{\pi}{2}\right[$ و$\frac{2\pi}{3}>\frac{\pi}{2}$.`) },
        { id: 'k12-m2', difficulty: 3, skill: L('Forme $0\\times\\infty$ avec Arctan', '$0\\times\\infty$ form with Arctan', 'الشكل $0\\times\\infty$ مع Arctan'),
          stem: same(R`$\lim\limits_{x\to+\infty}x\left(\dfrac{\pi}{2}-\arctan x\right)=\ ?$`),
          options: [
            ok(same('$1$')),
            no(same('$0$'), L(R`« $\infty\times0$ » est une forme indéterminée, pas $0$.`, R`“$\infty\times0$” is indeterminate, not $0$.`, R`«$\infty\times0$» شكل غير محدد وليس $0$.`), 'limit-ops'),
            no(same(R`$+\infty$`), L(R`Même erreur : il faut transformer l’expression.`, R`Same error: the expression must be transformed.`, R`نفس الخطأ: يجب تحويل العبارة.`), 'limit-ops'),
            no(same(R`$\frac{\pi}{2}$`), L(R`$\frac{\pi}{2}-\arctan x$ tend vers $0$, pas vers $\frac{\pi}{2}$.`, R`$\frac{\pi}{2}-\arctan x$ tends to $0$, not $\frac{\pi}{2}$.`, R`$\frac{\pi}{2}-\arctan x$ يؤول إلى $0$ وليس إلى $\frac{\pi}{2}$.`), 'arctan-range')
          ], answer: 0,
          explanation: L(R`Pour $x>0$, $\frac{\pi}{2}-\arctan x=\arctan\frac1x$. Avec $u=\frac1x\to0^+$ : $x\arctan\frac1x=\frac{\arctan u}{u}\to1$.`, R`For $x>0$, $\frac{\pi}{2}-\arctan x=\arctan\frac1x$. With $u=\frac1x\to0^+$: $x\arctan\frac1x=\frac{\arctan u}{u}\to1$.`, R`من أجل $x>0$، $\frac{\pi}{2}-\arctan x=\arctan\frac1x$. مع $u=\frac1x\to0^+$: $x\arctan\frac1x=\frac{\arctan u}{u}\to1$.`) }
      ]
    }
  };

  /* ───────── k13 · Racine n-ième ───────── */
  S.concepts.k13 = {
    sci: L(
R`<p><strong>Définition 7.</strong> Pour $n\in\mathbb{N}^*$, $x\mapsto x^n$ est continue et strictement croissante sur $\mathbb{R}^+$, d’image $\mathbb{R}^+$. Sa réciproque est la <strong>racine $n$-ième</strong> : pour $x,y\ge0$, $\sqrt[n]{x}=y\iff y^n=x$.</p>
<p><strong>Prop. 14.</strong> $\sqrt[n]{\ }$ est continue et strictement croissante sur $\mathbb{R}^+$ ; $\sqrt[n]{a}=\sqrt[n]{b}\iff a=b$ ; $\sqrt[n]{a}<\sqrt[n]{b}\iff a< b$ ; $\lim\limits_{+\infty}\sqrt[n]{x}=+\infty$.</p>
<p><strong>Équation $x^n=a$ :</strong> si $a>0$ : $\pm\sqrt[n]{a}$ ($n$ pair) ou $\sqrt[n]{a}$ ($n$ impair) ; si $a<0$ : aucune solution ($n$ pair) ou $-\sqrt[n]{-a}$ ($n$ impair) ; si $a=0$ : $0$.</p>
<p><strong>Prop. 15</strong> (pour $a,b\ge0$, et $b>0$ au dénominateur) : $\sqrt[n]{a}\sqrt[n]{b}=\sqrt[n]{ab}$, $\frac{\sqrt[n]{a}}{\sqrt[n]{b}}=\sqrt[n]{\frac ab}$, $\sqrt[np]{a^p}=\sqrt[n]{a}$, $\sqrt[p]{\sqrt[n]{a}}=\sqrt[np]{a}$, $\left(\sqrt[n]{a}\right)^p=\sqrt[n]{a^p}$.</p>
<p><strong>Prop. 16.</strong> Si $u\ge0$ est continue sur $I$, $\sqrt[n]{u}$ l’est ; si $u\to l\ge0$, $\sqrt[n]{u}\to\sqrt[n]{l}$ ; si $u\to+\infty$, $\sqrt[n]{u}\to+\infty$.</p>
<p><strong>Définition 8 et Prop. 17.</strong> Pour $a>0$ et $r=\frac pq$ ($p\in\mathbb{Z}$, $q\in\mathbb{N}^*$) : $a^r=\sqrt[q]{a^p}$ ; en particulier $\sqrt[n]{a}=a^{\frac1n}$. Les règles $a^ra^{r'}=a^{r+r'}$, $(a^r)^{r'}=a^{rr'}$, $(ab)^r=a^rb^r$, $a^{-r}=\frac{1}{a^r}$ restent vraies.</p>
<p><strong>Outil :</strong> $\sqrt[3]{A}-\sqrt[3]{B}=\dfrac{A-B}{\sqrt[3]{A^2}+\sqrt[3]{AB}+\sqrt[3]{B^2}}$ (de $a^3-b^3=(a-b)(a^2+ab+b^2)$).</p>`,
R`<p><strong>Definition 7.</strong> For $n\in\mathbb{N}^*$, $x\mapsto x^n$ is continuous and strictly increasing on $\mathbb{R}^+$, with image $\mathbb{R}^+$. Its inverse is the <strong>n-th root</strong>: for $x,y\ge0$, $\sqrt[n]{x}=y\iff y^n=x$.</p>
<p><strong>Prop. 14.</strong> $\sqrt[n]{\ }$ is continuous and strictly increasing on $\mathbb{R}^+$; $\sqrt[n]{a}=\sqrt[n]{b}\iff a=b$; $\sqrt[n]{a}<\sqrt[n]{b}\iff a< b$; $\lim\limits_{+\infty}\sqrt[n]{x}=+\infty$.</p>
<p><strong>The equation $x^n=a$:</strong> if $a>0$: $\pm\sqrt[n]{a}$ ($n$ even) or $\sqrt[n]{a}$ ($n$ odd); if $a<0$: no solution ($n$ even) or $-\sqrt[n]{-a}$ ($n$ odd); if $a=0$: $0$.</p>
<p><strong>Prop. 15</strong> (for $a,b\ge0$, and $b>0$ in a denominator): $\sqrt[n]{a}\sqrt[n]{b}=\sqrt[n]{ab}$, $\frac{\sqrt[n]{a}}{\sqrt[n]{b}}=\sqrt[n]{\frac ab}$, $\sqrt[np]{a^p}=\sqrt[n]{a}$, $\sqrt[p]{\sqrt[n]{a}}=\sqrt[np]{a}$, $\left(\sqrt[n]{a}\right)^p=\sqrt[n]{a^p}$.</p>
<p><strong>Prop. 16.</strong> If $u\ge0$ is continuous on $I$, so is $\sqrt[n]{u}$; if $u\to l\ge0$, $\sqrt[n]{u}\to\sqrt[n]{l}$; if $u\to+\infty$, $\sqrt[n]{u}\to+\infty$.</p>
<p><strong>Definition 8 and Prop. 17.</strong> For $a>0$ and $r=\frac pq$ ($p\in\mathbb{Z}$, $q\in\mathbb{N}^*$): $a^r=\sqrt[q]{a^p}$; in particular $\sqrt[n]{a}=a^{\frac1n}$. The rules $a^ra^{r'}=a^{r+r'}$, $(a^r)^{r'}=a^{rr'}$, $(ab)^r=a^rb^r$, $a^{-r}=\frac{1}{a^r}$ still hold.</p>
<p><strong>Tool:</strong> $\sqrt[3]{A}-\sqrt[3]{B}=\dfrac{A-B}{\sqrt[3]{A^2}+\sqrt[3]{AB}+\sqrt[3]{B^2}}$ (from $a^3-b^3=(a-b)(a^2+ab+b^2)$).</p>`,
R`<p><strong>التعريف 7.</strong> من أجل $n\in\mathbb{N}^*$، الدالة $x\mapsto x^n$ متصلة وتزايدية قطعا على $\mathbb{R}^+$ وصورتها $\mathbb{R}^+$. دالتها العكسية هي <strong>الجذر من الرتبة $n$</strong>: من أجل $x,y\ge0$، $\sqrt[n]{x}=y\iff y^n=x$.</p>
<p><strong>الخاصية 14.</strong> $\sqrt[n]{\ }$ متصلة وتزايدية قطعا على $\mathbb{R}^+$؛ $\sqrt[n]{a}=\sqrt[n]{b}\iff a=b$؛ $\sqrt[n]{a}<\sqrt[n]{b}\iff a< b$؛ $\lim\limits_{+\infty}\sqrt[n]{x}=+\infty$.</p>
<p><strong>المعادلة $x^n=a$:</strong> إذا كان $a>0$: $\pm\sqrt[n]{a}$ ($n$ زوجي) أو $\sqrt[n]{a}$ ($n$ فردي)؛ إذا كان $a<0$: لا حل ($n$ زوجي) أو $-\sqrt[n]{-a}$ ($n$ فردي)؛ إذا كان $a=0$: $0$.</p>
<p><strong>الخاصية 15</strong> (من أجل $a,b\ge0$، و$b>0$ في المقام): $\sqrt[n]{a}\sqrt[n]{b}=\sqrt[n]{ab}$، $\frac{\sqrt[n]{a}}{\sqrt[n]{b}}=\sqrt[n]{\frac ab}$، $\sqrt[np]{a^p}=\sqrt[n]{a}$، $\sqrt[p]{\sqrt[n]{a}}=\sqrt[np]{a}$، $\left(\sqrt[n]{a}\right)^p=\sqrt[n]{a^p}$.</p>
<p><strong>الخاصية 16.</strong> إذا كانت $u\ge0$ متصلة على $I$ فإن $\sqrt[n]{u}$ متصلة؛ إذا كان $u\to l\ge0$ فإن $\sqrt[n]{u}\to\sqrt[n]{l}$؛ وإذا كان $u\to+\infty$ فإن $\sqrt[n]{u}\to+\infty$.</p>
<p><strong>التعريف 8 والخاصية 17.</strong> من أجل $a>0$ و$r=\frac pq$ ($p\in\mathbb{Z}$، $q\in\mathbb{N}^*$): $a^r=\sqrt[q]{a^p}$؛ وخصوصا $\sqrt[n]{a}=a^{\frac1n}$. القواعد $a^ra^{r'}=a^{r+r'}$ و$(a^r)^{r'}=a^{rr'}$ و$(ab)^r=a^rb^r$ و$a^{-r}=\frac{1}{a^r}$ تبقى صحيحة.</p>
<p><strong>أداة:</strong> $\sqrt[3]{A}-\sqrt[3]{B}=\dfrac{A-B}{\sqrt[3]{A^2}+\sqrt[3]{AB}+\sqrt[3]{B^2}}$ (من $a^3-b^3=(a-b)(a^2+ab+b^2)$).</p>`),
    child: L(
R`<p>Si on te dit « j’ai multiplié un nombre positif trois fois par lui-même et j’ai obtenu $8$ », tu peux retrouver le nombre de départ : c’est $2$. La racine cubique, c’est ce retour en arrière. Comme $x^3$ ne fait que monter sur les positifs, il n’y a jamais deux réponses possibles.</p>
<p>Avec une puissance paire, attention : $2^4$ et $(-2)^4$ donnent tous deux $16$. C’est pour ça que la racine quatrième ne regarde que les nombres positifs, et que l’équation $x^4=16$ a deux solutions.</p>`,
R`<p>If someone tells you “I multiplied a positive number by itself three times and got $8$”, you can recover the starting number: it’s $2$. The cube root is that step back. Since $x^3$ only goes up on positive numbers, there are never two possible answers.</p>
<p>With an even power, careful: $2^4$ and $(-2)^4$ both give $16$. That’s why the fourth root only looks at positive numbers, and why the equation $x^4=16$ has two solutions.</p>`,
R`<p>إذا قيل لك «ضربت عددا موجبا في نفسه ثلاث مرات فحصلت على $8$»، يمكنك أن تجد العدد الأصلي: إنه $2$. الجذر المكعب هو هذا الرجوع إلى الوراء. وبما أن $x^3$ لا تفعل إلا الصعود على الأعداد الموجبة، فلا يوجد أبدا جوابان ممكنان.</p>
<p>مع قوة زوجية، انتبه: $2^4$ و$(-2)^4$ كلاهما يعطي $16$. لهذا لا ينظر الجذر الرابع إلا إلى الأعداد الموجبة، ولهذا للمعادلة $x^4=16$ حلان.</p>`),
    stages: {
      understand: [
        { id: 'k13-u1', difficulty: 1, skill: L('Puissance paire', 'Even power', 'قوة زوجية'),
          stem: L(R`Ensemble des solutions réelles de $x^4=16$ :`, R`Real solution set of $x^4=16$:`, R`مجموعة الحلول الحقيقية للمعادلة $x^4=16$:`),
          options: [
            ok(same(R`$\{-2\,;\,2\}$`)),
            no(same(R`$\{2\}$`), L(R`$n=4$ est pair : $(-2)^4=16$ aussi.`, R`$n=4$ is even: $(-2)^4=16$ too.`, R`$n=4$ زوجي: $(-2)^4=16$ أيضا.`), 'root-negative'),
            no(same(R`$\{4\}$`), L(R`$4^4=256$ ; $\sqrt[4]{16}=2$.`, R`$4^4=256$; $\sqrt[4]{16}=2$.`, R`$4^4=256$؛ $\sqrt[4]{16}=2$.`), 'power-rules'),
            no(same(R`$\{-4\,;\,4\}$`), L(R`Ce sont les solutions de $x^2=16$.`, R`Those are the solutions of $x^2=16$.`, R`هذه حلول $x^2=16$.`), 'power-rules')
          ], answer: 0,
          explanation: L(R`$a=16>0$ et $n$ pair : $x=\pm\sqrt[4]{16}=\pm2$.`, R`$a=16>0$ and $n$ even: $x=\pm\sqrt[4]{16}=\pm2$.`, R`$a=16>0$ و$n$ زوجي: $x=\pm\sqrt[4]{16}=\pm2$.`) },
        { id: 'k13-u2', difficulty: 2, skill: L('Puissance impaire, second membre négatif', 'Odd power, negative right-hand side', 'قوة فردية وطرف ثان سالب'),
          stem: L(R`Ensemble des solutions réelles de $x^3=-8$ :`, R`Real solution set of $x^3=-8$:`, R`مجموعة الحلول الحقيقية للمعادلة $x^3=-8$:`),
          options: [
            ok(same(R`$\{-2\}$`)),
            no(same(R`$\varnothing$`), L(R`Pour $n$ impair, $a<0$ donne une solution : $-\sqrt[3]{8}$.`, R`For odd $n$, $a<0$ gives one solution: $-\sqrt[3]{8}$.`, R`من أجل $n$ فردي، $a<0$ يعطي حلا: $-\sqrt[3]{8}$.`), 'root-negative'),
            no(same(R`$\{2\}$`), L(R`$2^3=8\neq-8$.`, R`$2^3=8\neq-8$.`, R`$2^3=8\neq-8$.`), 'root-negative'),
            no(same(R`$\{-2\,;\,2\}$`), L(R`Un cube garde le signe : seul $-2$ convient.`, R`A cube keeps the sign: only $-2$ works.`, R`المكعب يحافظ على الإشارة: وحده $-2$ يصلح.`), 'root-negative')
          ], answer: 0,
          explanation: L(R`$n=3$ impair, $a=-8<0$ : $x=-\sqrt[3]{8}=-2$. (Le symbole $\sqrt[3]{-8}$ n’est pas défini dans ce cours : $\sqrt[n]{\ }$ ne s’applique qu’aux réels positifs.)`, R`$n=3$ odd, $a=-8<0$: $x=-\sqrt[3]{8}=-2$. (The symbol $\sqrt[3]{-8}$ isn’t defined in this course: $\sqrt[n]{\ }$ only applies to non-negative reals.)`, R`$n=3$ فردي و$a=-8<0$: $x=-\sqrt[3]{8}=-2$. (الرمز $\sqrt[3]{-8}$ غير معرف في هذا الدرس: $\sqrt[n]{\ }$ لا يطبق إلا على الأعداد الموجبة.)`) },
        { id: 'k13-u3', difficulty: 2, skill: L('Simplifier une racine', 'Simplifying a root', 'تبسيط جذر'),
          stem: same(R`$\sqrt[4]{9}=\ ?$`),
          options: [
            ok(same(R`$\sqrt3$`)),
            no(same('$3$'), L(R`$3^4=81$, pas $9$.`, R`$3^4=81$, not $9$.`, R`$3^4=81$ وليس $9$.`), 'power-rules'),
            no(same(R`$\sqrt[3]{9}$`), L(R`On a changé l’indice sans raison.`, R`The index was changed for no reason.`, R`غيرنا الرتبة دون سبب.`), 'power-rules'),
            no(same(R`$\frac94$`), L(R`Une racine n’est pas une division.`, R`A root is not a division.`, R`الجذر ليس قسمة.`), 'power-rules')
          ], answer: 0,
          explanation: L(R`$\sqrt[4]{9}=\sqrt[2\cdot2]{3^2}=\sqrt{3}$ (règle $\sqrt[np]{a^p}=\sqrt[n]{a}$).`, R`$\sqrt[4]{9}=\sqrt[2\cdot2]{3^2}=\sqrt{3}$ (rule $\sqrt[np]{a^p}=\sqrt[n]{a}$).`, R`$\sqrt[4]{9}=\sqrt[2\cdot2]{3^2}=\sqrt{3}$ (القاعدة $\sqrt[np]{a^p}=\sqrt[n]{a}$).`) }
      ],
      apply: [
        { id: 'k13-a1', difficulty: 1, skill: L('Puissance rationnelle', 'Rational power', 'قوة جذرية'),
          stem: same(R`$8^{\frac23}=\ ?$`),
          options: [
            ok(same('$4$')),
            no(same('$2$'), L(R`C’est $8^{\frac13}$ ; il faut encore élever au carré.`, R`That’s $8^{\frac13}$; it still has to be squared.`, R`هذا $8^{\frac13}$؛ يجب بعد ذلك التربيع.`), 'power-rules'),
            no(same(R`$\frac{16}{3}$`), L(R`On ne multiplie pas la base par l’exposant.`, R`You don’t multiply the base by the exponent.`, R`لا نضرب الأساس في الأس.`), 'power-rules'),
            no(same(R`$\frac14$`), L(R`L’exposant est positif.`, R`The exponent is positive.`, R`الأس موجب.`), 'power-rules')
          ], answer: 0,
          explanation: L(R`$8^{\frac23}=\left(\sqrt[3]{8}\right)^2=2^2=4$.`, R`$8^{\frac23}=\left(\sqrt[3]{8}\right)^2=2^2=4$.`, R`$8^{\frac23}=\left(\sqrt[3]{8}\right)^2=2^2=4$.`) },
        { id: 'k13-a2', difficulty: 2, skill: L('Conjugué pour une racine cubique', 'Conjugate for a cube root', 'المرافق لجذر مكعب'),
          stem: same(R`$\lim\limits_{x\to1}\dfrac{\sqrt[3]{x}-1}{x-1}=\ ?$`),
          options: [
            ok(same(R`$\frac13$`)),
            no(same('$3$'), L('Résultat inversé.', 'Result inverted.', 'النتيجة مقلوبة.'), 'algebra'),
            no(same(R`$\frac12$`), L(R`C’est la limite avec $\sqrt{x}$ (dénominateur $\sqrt x+1$). Ici le dénominateur a trois termes.`, R`That’s the limit with $\sqrt{x}$ (denominator $\sqrt x+1$). Here the denominator has three terms.`, R`هذه النهاية مع $\sqrt{x}$ (المقام $\sqrt x+1$). هنا للمقام ثلاثة حدود.`), 'power-rules'),
            no(same('$0$'), L(R`Forme $\frac00$ : il faut lever l’indétermination.`, R`A $\frac00$ form: resolve the indeterminacy.`, R`شكل $\frac00$: يجب رفع عدم التحديد.`), 'limit-ops')
          ], answer: 0,
          explanation: L(R`Avec $t=\sqrt[3]{x}$ : $x-1=t^3-1=(t-1)(t^2+t+1)$, donc le quotient vaut $\frac{1}{t^2+t+1}\to\frac13$.`, R`With $t=\sqrt[3]{x}$: $x-1=t^3-1=(t-1)(t^2+t+1)$, so the quotient is $\frac{1}{t^2+t+1}\to\frac13$.`, R`مع $t=\sqrt[3]{x}$: $x-1=t^3-1=(t-1)(t^2+t+1)$، إذن الخارج $\frac{1}{t^2+t+1}\to\frac13$.`) }
      ],
      mastery: [
        { id: 'k13-m1', difficulty: 3, skill: L(R`Forme $\infty-\infty$`, R`Form $\infty-\infty$`, R`الشكل $\infty-\infty$`),
          stem: same(R`$\lim\limits_{x\to+\infty}\left(\sqrt[3]{x^3+x^2}-x\right)=\ ?$`),
          options: [
            ok(same(R`$\frac13$`)),
            no(same('$0$'), L(R`« $\infty-\infty$ » n’est pas $0$ : c’est une forme indéterminée.`, R`“$\infty-\infty$” isn’t $0$: it is indeterminate.`, R`«$\infty-\infty$» ليس $0$: إنه شكل غير محدد.`), 'limit-ops'),
            no(same('$1$'), L(R`Le dénominateur $A^2+Ax+x^2$ est équivalent à $3x^2$, pas $x^2$.`, R`The denominator $A^2+Ax+x^2$ behaves like $3x^2$, not $x^2$.`, R`المقام $A^2+Ax+x^2$ يكافئ $3x^2$ وليس $x^2$.`), 'algebra'),
            no(same(R`$+\infty$`), L(R`$x^2$ est négligeable devant $x^3$ sous la racine : la différence reste bornée.`, R`$x^2$ is negligible next to $x^3$ under the root: the difference stays bounded.`, R`$x^2$ مهمل أمام $x^3$ تحت الجذر: الفرق يبقى محدودا.`), 'limit-ops')
          ], answer: 0,
          explanation: L(R`Avec $A=\sqrt[3]{x^3+x^2}$ : $A-x=\frac{A^3-x^3}{A^2+Ax+x^2}=\frac{x^2}{A^2+Ax+x^2}$. Or $\frac Ax=\sqrt[3]{1+\frac1x}\to1$, d’où la limite $\frac{1}{1+1+1}=\frac13$.`, R`With $A=\sqrt[3]{x^3+x^2}$: $A-x=\frac{A^3-x^3}{A^2+Ax+x^2}=\frac{x^2}{A^2+Ax+x^2}$. Since $\frac Ax=\sqrt[3]{1+\frac1x}\to1$, the limit is $\frac{1}{1+1+1}=\frac13$.`, R`مع $A=\sqrt[3]{x^3+x^2}$: $A-x=\frac{A^3-x^3}{A^2+Ax+x^2}=\frac{x^2}{A^2+Ax+x^2}$. وبما أن $\frac Ax=\sqrt[3]{1+\frac1x}\to1$ فالنهاية $\frac{1}{1+1+1}=\frac13$.`) },
        { id: 'k13-m2', difficulty: 3, skill: L('Changement de variable $t=\\sqrt[12]{\\ }$', 'Substitution $t=\\sqrt[12]{\\ }$', 'تغيير المتغير $t=\\sqrt[12]{\\ }$'),
          stem: same(R`$\lim\limits_{x\to-\infty}\dfrac{\sqrt[4]{2-x}-\sqrt[6]{2-x}}{\sqrt[3]{2-x}-\sqrt{2-x}}=\ ?$`),
          options: [
            ok(same('$0$')),
            no(same('$-1$'), L(R`Les termes dominants sont $t^3$ en haut et $-t^6$ en bas : ils ne se compensent pas.`, R`The dominant terms are $t^3$ on top and $-t^6$ below: they don’t cancel out.`, R`الحدان المهيمنان هما $t^3$ في البسط و$-t^6$ في المقام: لا يتعادلان.`), 'power-rules'),
            no(same('$1$'), L(R`Même erreur, avec en plus un signe.`, R`Same error, plus a sign slip.`, R`نفس الخطأ مع خطأ في الإشارة.`), 'power-rules'),
            no(same(R`$-\infty$`), L(R`Le dénominateur croît plus vite que le numérateur.`, R`The denominator grows faster than the numerator.`, R`المقام يتزايد أسرع من البسط.`), 'limit-ops')
          ], answer: 0,
          explanation: L(R`Avec $t=\sqrt[12]{2-x}\to+\infty$ : le quotient vaut $\frac{t^3-t^2}{t^4-t^6}=\frac{t^2(t-1)}{-t^4(t-1)(t+1)}=-\frac{1}{t^2(t+1)}\to0$.`, R`With $t=\sqrt[12]{2-x}\to+\infty$: the quotient is $\frac{t^3-t^2}{t^4-t^6}=\frac{t^2(t-1)}{-t^4(t-1)(t+1)}=-\frac{1}{t^2(t+1)}\to0$.`, R`مع $t=\sqrt[12]{2-x}\to+\infty$: الخارج $\frac{t^3-t^2}{t^4-t^6}=\frac{t^2(t-1)}{-t^4(t-1)(t+1)}=-\frac{1}{t^2(t+1)}\to0$.`) }
      ]
    }
  };
})(window.SUITES);
