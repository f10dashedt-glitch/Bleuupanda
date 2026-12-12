/* La dérivabilité · concepts d9–d11: Rolle, mean value theorem and inequality, monotonicity.
   Pre-authored; numeric answers rechecked by derivabilite/tools/math.js. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  S.concepts = S.concepts || {};

  /* ───────── d9 · Rolle ───────── */
  S.concepts.d9 = {
    sci: L(
R`<p><strong>Théorème de Rolle.</strong> Soit $f$ une fonction</p>
<ul><li>continue sur $[a,b]$,</li><li>dérivable sur $]a,b[$,</li><li>telle que $f(a)=f(b)$.</li></ul>
<p>Alors il existe <strong>au moins un</strong> réel $c\in\,]a,b[$ tel que $f'(c)=0$.</p>
<p><strong>Interprétation.</strong> La courbe admet au moins une tangente horizontale entre les deux points de même hauteur.</p>
<p><strong>Les trois hypothèses sont indispensables.</strong> $|x|$ sur $[-1,1]$ : $f(-1)=f(1)$ et $f$ continue, mais pas dérivable en $0$, et $f'$ ne s’annule jamais. La conclusion donne l’existence de $c$, ni son unicité, ni sa valeur.</p>
<p><strong>Usage typique (racines).</strong> Si $f$ est dérivable et s’annule en deux points $a< b$, alors $f'$ s’annule entre eux. Par contraposée : si $f'$ ne s’annule pas sur un intervalle, $f$ y a <strong>au plus une</strong> racine. Plus généralement, $n$ racines distinctes de $f$ donnent au moins $n-1$ racines de $f'$.</p>`,
R`<p><strong>Rolle’s theorem.</strong> Let $f$ be a function that is</p>
<ul><li>continuous on $[a,b]$,</li><li>differentiable on $]a,b[$,</li><li>such that $f(a)=f(b)$.</li></ul>
<p>Then there is <strong>at least one</strong> real $c\in\,]a,b[$ with $f'(c)=0$.</p>
<p><strong>Meaning.</strong> The curve has at least one horizontal tangent between the two points at the same height.</p>
<p><strong>All three hypotheses are needed.</strong> $|x|$ on $[-1,1]$: $f(-1)=f(1)$ and $f$ is continuous, but not differentiable at $0$, and $f'$ never vanishes. The conclusion gives the existence of $c$, not its uniqueness nor its value.</p>
<p><strong>Typical use (roots).</strong> If $f$ is differentiable and vanishes at two points $a< b$, then $f'$ vanishes between them. By contraposition: if $f'$ never vanishes on an interval, $f$ has <strong>at most one</strong> root there. More generally, $n$ distinct roots of $f$ give at least $n-1$ roots of $f'$.</p>`,
R`<p><strong>مبرهنة رول.</strong> لتكن $f$ دالة</p>
<ul><li>متصلة على $[a,b]$،</li><li>قابلة للاشتقاق على $]a,b[$،</li><li>بحيث $f(a)=f(b)$.</li></ul>
<p>إذن يوجد <strong>على الأقل</strong> عدد حقيقي $c\in\,]a,b[$ بحيث $f'(c)=0$.</p>
<p><strong>تأويل.</strong> يقبل المنحنى على الأقل مماسا أفقيا بين النقطتين اللتين لهما نفس الارتفاع.</p>
<p><strong>الفرضيات الثلاث ضرورية.</strong> $|x|$ على $[-1,1]$: $f(-1)=f(1)$ و$f$ متصلة، لكنها غير قابلة للاشتقاق في $0$، و$f'$ لا تنعدم أبدا. الخلاصة تعطي وجود $c$، لا وحدانيته ولا قيمته.</p>
<p><strong>استعمال نموذجي (الجذور).</strong> إذا كانت $f$ قابلة للاشتقاق وتنعدم في نقطتين $a< b$ فإن $f'$ تنعدم بينهما. وبالاستلزام المضاد: إذا كانت $f'$ لا تنعدم على مجال، فإن $f$ لها <strong>على الأكثر</strong> جذر واحد فيه. وعموما، $n$ جذور مختلفة لـ $f$ تعطي على الأقل $n-1$ جذرا لـ $f'$.</p>`),
    child: L(
R`<p>Tu lances une balle vers le haut et tu la rattrapes à la même hauteur. À un moment, elle a forcément été « à l’arrêt » tout en haut : sa vitesse verticale était nulle. C’est Rolle.</p>
<p>Mais il faut un mouvement sans saut (continuité) et sans choc brutal (dérivabilité) : une balle qui rebondit contre un plafond repart vers le bas sans jamais s’arrêter.</p>
<p>Le théorème te promet qu’un tel instant existe, sans te dire quand.</p>`,
R`<p>You throw a ball up and catch it at the same height. At some moment it was necessarily “at rest” at the top: its vertical speed was zero. That is Rolle.</p>
<p>But the motion must have no jumps (continuity) and no sudden hits (differentiability): a ball bouncing off a ceiling heads back down without ever stopping.</p>
<p>The theorem promises that such a moment exists, without telling you when.</p>`,
R`<p>ترمي كرة إلى الأعلى وتلتقطها على نفس الارتفاع. في لحظة ما كانت حتما «متوقفة» في القمة: سرعتها العمودية منعدمة. هذه هي مبرهنة رول.</p>
<p>لكن يجب أن تكون الحركة بلا قفزات (الاتصال) وبلا صدمات مفاجئة (قابلية الاشتقاق): كرة ترتد عن سقف تعود إلى الأسفل دون أن تتوقف أبدا.</p>
<p>المبرهنة تعدك بأن هذه اللحظة موجودة، دون أن تخبرك متى.</p>`),
    stages: {
      understand: [
        { id: 'd9-u1', difficulty: 1, skill: L('Énoncé de Rolle', 'Statement of Rolle', 'نص مبرهنة رول'),
          stem: L(R`$f$ est continue sur $[a,b]$, dérivable sur $]a,b[$ et $f(a)=f(b)$. Que garantit le théorème de Rolle ?`, R`$f$ is continuous on $[a,b]$, differentiable on $]a,b[$ and $f(a)=f(b)$. What does Rolle’s theorem guarantee?`, R`$f$ متصلة على $[a,b]$ وقابلة للاشتقاق على $]a,b[$ و$f(a)=f(b)$. ماذا تضمن مبرهنة رول؟`),
          options: [
            ok(L(R`Il existe $c\in\,]a,b[$ tel que $f'(c)=0$`, R`There is $c\in\,]a,b[$ with $f'(c)=0$`, R`يوجد $c\in\,]a,b[$ بحيث $f'(c)=0$`)),
            no(L(R`Il existe un unique $c\in\,]a,b[$ tel que $f'(c)=0$`, R`There is a unique $c\in\,]a,b[$ with $f'(c)=0$`, R`يوجد $c$ وحيد في $]a,b[$ بحيث $f'(c)=0$`), L(R`Rolle ne donne pas l’unicité : $\sin$ sur $[0,4\pi]$ a quatre points à tangente horizontale ($\frac{\pi}{2}$, $\frac{3\pi}{2}$, $\frac{5\pi}{2}$, $\frac{7\pi}{2}$).`, R`Rolle does not give uniqueness: $\sin$ on $[0,4\pi]$ has four horizontal tangents ($\frac{\pi}{2}$, $\frac{3\pi}{2}$, $\frac{5\pi}{2}$, $\frac{7\pi}{2}$).`, R`مبرهنة رول لا تعطي الوحدانية: $\sin$ على $[0,4\pi]$ لها عدة مماسات أفقية.`), 'theorem-conclusion'),
            no(L(R`Il existe $c\in\,]a,b[$ tel que $f(c)=0$`, R`There is $c\in\,]a,b[$ with $f(c)=0$`, R`يوجد $c\in\,]a,b[$ بحيث $f(c)=0$`), L(R`C’est la dérivée qui s’annule, pas $f$ (cela, c’est le théorème des valeurs intermédiaires, avec d’autres hypothèses).`, R`It is the derivative that vanishes, not $f$ (that would be the intermediate value theorem, with other hypotheses).`, R`المشتقة هي التي تنعدم وليس $f$ (هذا مبرهنة القيم الوسيطية، بفرضيات أخرى).`), 'theorem-conclusion'),
            no(L(R`$f$ est constante sur $[a,b]$`, R`$f$ is constant on $[a,b]$`, R`$f$ ثابتة على $[a,b]$`), L(R`$x^2$ sur $[-1,1]$ vérifie les hypothèses sans être constante.`, R`$x^2$ on $[-1,1]$ satisfies the hypotheses without being constant.`, R`$x^2$ على $[-1,1]$ تحقق الفرضيات دون أن تكون ثابتة.`), 'theorem-conclusion')
          ], answer: 0,
          explanation: L(R`Rolle : il existe <em>au moins</em> un $c\in\,]a,b[$ tel que $f'(c)=0$.`, R`Rolle: there is <em>at least</em> one $c\in\,]a,b[$ with $f'(c)=0$.`, R`رول: يوجد <em>على الأقل</em> $c\in\,]a,b[$ بحيث $f'(c)=0$.`) },
        { id: 'd9-u2', difficulty: 1, skill: L('Vérifier les hypothèses', 'Checking the hypotheses', 'التحقق من الفرضيات'),
          stem: L(R`Laquelle de ces fonctions vérifie les hypothèses du théorème de Rolle sur $[-1,1]$ ?`, R`Which of these functions satisfies the hypotheses of Rolle’s theorem on $[-1,1]$?`, R`أي من هذه الدوال تحقق فرضيات مبرهنة رول على $[-1,1]$؟`),
          options: [
            ok(same(R`$x\mapsto x^2$`)),
            no(same(R`$x\mapsto|x|$`), L(R`$|x|$ n’est pas dérivable en $0\in\,]-1,1[$.`, R`$|x|$ is not differentiable at $0\in\,]-1,1[$.`, R`$|x|$ غير قابلة للاشتقاق في $0\in\,]-1,1[$.`), 'theorem-hypotheses'),
            no(same(R`$x\mapsto x^3$`), L(R`$(-1)^3=-1\neq1^3$ : $f(a)\neq f(b)$.`, R`$(-1)^3=-1\neq1^3$: $f(a)\neq f(b)$.`, R`$(-1)^3=-1\neq1^3$: $f(a)\neq f(b)$.`), 'theorem-hypotheses'),
            no(same(R`$x\mapsto\dfrac{1}{x^2}$`), L(R`Elle n’est pas définie en $0$, donc pas continue sur $[-1,1]$.`, R`It is undefined at $0$, so not continuous on $[-1,1]$.`, R`غير معرفة في $0$، إذن غير متصلة على $[-1,1]$.`), 'theorem-hypotheses')
          ], answer: 0,
          explanation: L(R`$x^2$ est continue et dérivable sur $\mathbb{R}$, et $(-1)^2=1^2$. Rolle donne $c=0$ ($f'(0)=0$).`, R`$x^2$ is continuous and differentiable on $\mathbb{R}$, and $(-1)^2=1^2$. Rolle gives $c=0$ ($f'(0)=0$).`, R`$x^2$ متصلة وقابلة للاشتقاق على $\mathbb{R}$، و$(-1)^2=1^2$. مبرهنة رول تعطي $c=0$ ($f'(0)=0$).`) },
        { id: 'd9-u3', difficulty: 2, skill: L('Trouver le point $c$', 'Finding the point $c$', 'إيجاد النقطة $c$'),
          stem: L(R`Soit $f(x)=x^2-4x+3$ sur $[1,3]$. Quel réel $c$ fourni par Rolle vérifie $f'(c)=0$ ?`, R`Let $f(x)=x^2-4x+3$ on $[1,3]$. Which real $c$ given by Rolle satisfies $f'(c)=0$?`, R`لتكن $f(x)=x^2-4x+3$ على $[1,3]$. ما العدد $c$ الذي تعطيه مبرهنة رول ويحقق $f'(c)=0$؟`),
          options: [
            ok(same('$c=2$')),
            no(same('$c=1$'), L(R`$1$ est une borne, pas un point de $]1,3[$, et $f'(1)=-2\neq0$.`, R`$1$ is an endpoint, not in $]1,3[$, and $f'(1)=-2\neq0$.`, R`$1$ طرف وليس في $]1,3[$، و$f'(1)=-2\neq0$.`), 'theorem-conclusion'),
            no(same(R`$c=\frac32$`), L(R`$f'\!\left(\frac32\right)=3-4=-1\neq0$.`, R`$f'\!\left(\frac32\right)=3-4=-1\neq0$.`, R`$f'\!\left(\frac32\right)=3-4=-1\neq0$.`), 'algebra'),
            no(same('$c=4$'), L(R`$4\notin\,]1,3[$ et $f'(4)=4\neq0$.`, R`$4\notin\,]1,3[$ and $f'(4)=4\neq0$.`, R`$4\notin\,]1,3[$ و$f'(4)=4\neq0$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$f(1)=f(3)=0$, et $f'(x)=2x-4=0\iff x=2\in\,]1,3[$.`, R`$f(1)=f(3)=0$, and $f'(x)=2x-4=0\iff x=2\in\,]1,3[$.`, R`$f(1)=f(3)=0$، و$f'(x)=2x-4=0\iff x=2\in\,]1,3[$.`) }
      ],
      apply: [
        { id: 'd9-a1', difficulty: 2, skill: L('Point de Rolle d’un cube', 'Rolle point of a cubic', 'نقطة رول لدالة من الدرجة 3'),
          stem: L(R`Soit $f(x)=x^3-x$ sur $[0,1]$. Quel est le réel $c\in\,]0,1[$ tel que $f'(c)=0$ ?`, R`Let $f(x)=x^3-x$ on $[0,1]$. Which real $c\in\,]0,1[$ satisfies $f'(c)=0$?`, R`لتكن $f(x)=x^3-x$ على $[0,1]$. ما العدد $c\in\,]0,1[$ الذي يحقق $f'(c)=0$؟`),
          options: [
            ok(same(R`$c=\frac{\sqrt3}{3}$`)),
            no(same(R`$c=-\frac{\sqrt3}{3}$`), L(R`C’est bien un zéro de $f'$, mais il n’est pas dans $]0,1[$.`, R`It is a zero of $f'$, but it is not in $]0,1[$.`, R`إنه صفر لـ $f'$ لكنه ليس في $]0,1[$.`), 'theorem-conclusion'),
            no(same(R`$c=\frac13$`), L(R`$3c^2=1$ donne $c^2=\frac13$, donc $c=\frac{1}{\sqrt3}$, pas $\frac13$.`, R`$3c^2=1$ gives $c^2=\frac13$, so $c=\frac{1}{\sqrt3}$, not $\frac13$.`, R`$3c^2=1$ يعطي $c^2=\frac13$، إذن $c=\frac{1}{\sqrt3}$ وليس $\frac13$.`), 'algebra'),
            no(same(R`$c=\frac12$`), L(R`$f'\!\left(\frac12\right)=\frac34-1=-\frac14\neq0$.`, R`$f'\!\left(\frac12\right)=\frac34-1=-\frac14\neq0$.`, R`$f'\!\left(\frac12\right)=\frac34-1=-\frac14\neq0$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$f(0)=f(1)=0$ ; $f'(x)=3x^2-1=0\iff x=\pm\frac{1}{\sqrt3}$. Seul $\frac{1}{\sqrt3}=\frac{\sqrt3}{3}\approx0{,}577$ est dans $]0,1[$.`, R`$f(0)=f(1)=0$; $f'(x)=3x^2-1=0\iff x=\pm\frac{1}{\sqrt3}$. Only $\frac{1}{\sqrt3}=\frac{\sqrt3}{3}\approx0.577$ is in $]0,1[$.`, R`$f(0)=f(1)=0$؛ $f'(x)=3x^2-1=0\iff x=\pm\frac{1}{\sqrt3}$. وحده $\frac{1}{\sqrt3}=\frac{\sqrt3}{3}\approx0{,}577$ ينتمي إلى $]0,1[$.`) },
        { id: 'd9-a2', difficulty: 2, skill: L('Racines de $f$ et de $f\'$', 'Roots of $f$ and $f\'$', 'جذور $f$ و$f\'$'),
          stem: L(R`Un polynôme $P$ de degré $4$ a $4$ racines réelles distinctes. Combien de racines réelles distinctes $P'$ a-t-il au moins ?`, R`A degree-$4$ polynomial $P$ has $4$ distinct real roots. At least how many distinct real roots does $P'$ have?`, R`حدودية $P$ من الدرجة $4$ لها $4$ جذور حقيقية مختلفة. كم جذرا حقيقيا مختلفا لـ $P'$ على الأقل؟`),
          options: [
            ok(same('$3$')),
            no(same('$4$'), L(R`$P'$ est de degré $3$ : il ne peut pas avoir $4$ racines.`, R`$P'$ has degree $3$: it cannot have $4$ roots.`, R`$P'$ من الدرجة $3$: لا يمكن أن يكون له $4$ جذور.`), 'algebra'),
            no(same('$1$'), L(R`Rolle s’applique entre chaque paire de racines consécutives : $3$ intervalles disjoints, donc $3$ racines.`, R`Rolle applies between each pair of consecutive roots: $3$ disjoint intervals, hence $3$ roots.`, R`تطبق مبرهنة رول بين كل جذرين متتاليين: $3$ مجالات منفصلة، إذن $3$ جذور.`), 'theorem-conclusion'),
            no(same('$2$'), L(R`$4$ racines $x_1< x_2< x_3< x_4$ délimitent $3$ intervalles, chacun contenant un zéro de $P'$.`, R`$4$ roots $x_1< x_2< x_3< x_4$ bound $3$ intervals, each holding a zero of $P'$.`, R`$4$ جذور $x_1< x_2< x_3< x_4$ تحدد $3$ مجالات، كل منها يحتوي صفرا لـ $P'$.`), 'theorem-conclusion')
          ], answer: 0,
          explanation: L(R`Rolle sur $[x_1,x_2]$, $[x_2,x_3]$, $[x_3,x_4]$ donne trois réels distincts (dans des intervalles ouverts disjoints) où $P'$ s’annule ; $\deg P'=3$, donc exactement $3$.`, R`Rolle on $[x_1,x_2]$, $[x_2,x_3]$, $[x_3,x_4]$ gives three distinct reals (in disjoint open intervals) where $P'$ vanishes; $\deg P'=3$, so exactly $3$.`, R`مبرهنة رول على $[x_1,x_2]$ و$[x_2,x_3]$ و$[x_3,x_4]$ تعطي ثلاثة أعداد مختلفة (في مجالات مفتوحة منفصلة) تنعدم فيها $P'$؛ و$\deg P'=3$، إذن بالضبط $3$.`) }
      ],
      mastery: [
        { id: 'd9-m1', difficulty: 3, skill: L('Hypothèse manquante', 'A missing hypothesis', 'فرضية ناقصة'),
          stem: L(R`$f(x)=|x|$ sur $[-1,1]$ vérifie $f(-1)=f(1)$, mais $f'$ ne s’annule jamais. Pourquoi Rolle n’est-il pas contredit ?`, R`$f(x)=|x|$ on $[-1,1]$ satisfies $f(-1)=f(1)$, but $f'$ never vanishes. Why is Rolle not contradicted?`, R`$f(x)=|x|$ على $[-1,1]$ تحقق $f(-1)=f(1)$ لكن $f'$ لا تنعدم أبدا. لماذا لا يتناقض ذلك مع مبرهنة رول؟`),
          options: [
            ok(L(R`$f$ n’est pas dérivable en $0$ : une hypothèse manque`, R`$f$ is not differentiable at $0$: a hypothesis fails`, R`$f$ غير قابلة للاشتقاق في $0$: تنقص فرضية`)),
            no(L(R`$f$ n’est pas continue sur $[-1,1]$`, R`$f$ is not continuous on $[-1,1]$`, R`$f$ غير متصلة على $[-1,1]$`), L(R`$|x|$ est continue sur $\mathbb{R}$.`, R`$|x|$ is continuous on $\mathbb{R}$.`, R`$|x|$ متصلة على $\mathbb{R}$.`), 'continuity-derivability'),
            no(L(R`En fait $f'(0)=0$`, R`Actually $f'(0)=0$`, R`في الحقيقة $f'(0)=0$`), L(R`$f'(0)$ n’existe pas : $f'_d(0)=1$ et $f'_g(0)=-1$.`, R`$f'(0)$ does not exist: $f'_d(0)=1$ and $f'_g(0)=-1$.`, R`$f'(0)$ غير موجود: $f'_d(0)=1$ و$f'_g(0)=-1$.`), 'one-side-enough'),
            no(L(R`Rolle exige $f(a)=f(b)=0$`, R`Rolle requires $f(a)=f(b)=0$`, R`مبرهنة رول تتطلب $f(a)=f(b)=0$`), L(R`Seule l’égalité $f(a)=f(b)$ est demandée, pas qu’elle vaille $0$.`, R`Only $f(a)=f(b)$ is required, not that it equals $0$.`, R`المطلوب فقط $f(a)=f(b)$ وليس أن يساوي $0$.`), 'theorem-hypotheses')
          ], answer: 0,
          explanation: L(R`L’hypothèse « dérivable sur $]-1,1[$ » échoue en $0$. Sans elle, la conclusion peut être fausse : c’est ce qui se passe ici.`, R`The hypothesis “differentiable on $]-1,1[$” fails at $0$. Without it, the conclusion can be false, as here.`, R`فرضية «قابلة للاشتقاق على $]-1,1[$» تختل في $0$. ودونها قد تكون الخلاصة خاطئة، كما هنا.`) },
        { id: 'd9-m2', difficulty: 3, skill: L('Au plus une racine', 'At most one root', 'جذر واحد على الأكثر'),
          stem: L(R`Pourquoi l’équation $x^3+3x-1=0$ a-t-elle <strong>au plus</strong> une solution réelle ?`, R`Why does the equation $x^3+3x-1=0$ have <strong>at most</strong> one real solution?`, R`لماذا للمعادلة $x^3+3x-1=0$ حل حقيقي واحد <strong>على الأكثر</strong>؟`),
          options: [
            ok(L(R`Deux solutions $a< b$ donneraient, par Rolle, un $c$ avec $3c^2+3=0$, impossible`, R`Two solutions $a< b$ would give, by Rolle, some $c$ with $3c^2+3=0$, impossible`, R`حلان $a< b$ سيعطيان، بمبرهنة رول، $c$ بحيث $3c^2+3=0$، وهذا مستحيل`)),
            no(L(R`Parce que $f(0)=-1< 0$ et $f(1)=3>0$`, R`Because $f(0)=-1< 0$ and $f(1)=3>0$`, R`لأن $f(0)=-1< 0$ و$f(1)=3>0$`), L(R`Ce changement de signe prouve l’<em>existence</em> d’une solution (TVI), pas qu’il n’y en a qu’une.`, R`This sign change proves <em>existence</em> of a solution (IVT), not that there is only one.`, R`تغير الإشارة هذا يثبت <em>وجود</em> حل (مبرهنة القيم الوسيطية)، لا أنه وحيد.`), 'proof-logic'),
            no(L(R`Parce qu’une équation de degré $3$ a toujours une seule solution`, R`Because a degree-$3$ equation always has a single solution`, R`لأن معادلة من الدرجة $3$ لها دائما حل واحد`), L(R`Faux : $x^3-x=0$ a trois solutions.`, R`False: $x^3-x=0$ has three solutions.`, R`خطأ: $x^3-x=0$ لها ثلاثة حلول.`), 'proof-logic'),
            no(L(R`Parce que $f$ est continue sur $\mathbb{R}$`, R`Because $f$ is continuous on $\mathbb{R}$`, R`لأن $f$ متصلة على $\mathbb{R}$`), L(R`La continuité seule ne limite pas le nombre de racines.`, R`Continuity alone does not limit the number of roots.`, R`الاتصال وحده لا يحدد عدد الجذور.`), 'proof-logic')
          ], answer: 0,
          explanation: L(R`Si $f(a)=f(b)=0$ avec $a< b$, Rolle donne $c\in\,]a,b[$ avec $f'(c)=3c^2+3=0$ ; or $3c^2+3\ge3>0$. Contradiction : au plus une racine.`, R`If $f(a)=f(b)=0$ with $a< b$, Rolle gives $c\in\,]a,b[$ with $f'(c)=3c^2+3=0$; but $3c^2+3\ge3>0$. Contradiction: at most one root.`, R`إذا كان $f(a)=f(b)=0$ مع $a< b$ فإن مبرهنة رول تعطي $c\in\,]a,b[$ مع $f'(c)=3c^2+3=0$؛ لكن $3c^2+3\ge3>0$. تناقض: جذر واحد على الأكثر.`) }
      ]
    }
  };

  /* ───────── d10 · Accroissements finis ───────── */
  S.concepts.d10 = {
    sci: L(
R`<p><strong>Théorème des accroissements finis (TAF).</strong> Si $f$ est continue sur $[a,b]$ et dérivable sur $]a,b[$, il existe $c\in\,]a,b[$ tel que</p>
<p>$$f(b)-f(a)=(b-a)\,f'(c).$$</p>
<p><strong>Interprétation.</strong> Il existe un point où la tangente est parallèle à la corde joignant $\big(a,f(a)\big)$ et $\big(b,f(b)\big)$. Rolle est le cas $f(a)=f(b)$.</p>
<p><strong>Inégalité des accroissements finis (IAF).</strong> Si de plus $m\le f'(x)\le M$ pour tout $x\in\,]a,b[$, alors</p>
<p>$$m(b-a)\le f(b)-f(a)\le M(b-a).$$</p>
<p><strong>Corollaire.</strong> Si $|f'(x)|\le k$ sur $]a,b[$ (avec $k>0$), alors pour tous $x,y\in[a,b]$ : $|f(x)-f(y)|\le k|x-y|$.</p>
<p><strong>Usages.</strong> Encadrer une quantité ($\sqrt{101}$, $\arctan x$...), prouver une inégalité, et contrôler une suite $u_{n+1}=f(u_n)$ : si $f(I)\subset I$, $|f'|\le k< 1$ sur $I$ et $f(\ell)=\ell$, alors $|u_{n+1}-\ell|\le k|u_n-\ell|$, d’où $|u_n-\ell|\le k^n|u_0-\ell|\to0$.</p>`,
R`<p><strong>Mean value theorem (MVT).</strong> If $f$ is continuous on $[a,b]$ and differentiable on $]a,b[$, there is $c\in\,]a,b[$ such that</p>
<p>$$f(b)-f(a)=(b-a)\,f'(c).$$</p>
<p><strong>Meaning.</strong> At some point the tangent is parallel to the chord joining $\big(a,f(a)\big)$ and $\big(b,f(b)\big)$. Rolle is the case $f(a)=f(b)$.</p>
<p><strong>Mean value inequality (MVI).</strong> If moreover $m\le f'(x)\le M$ for all $x\in\,]a,b[$, then</p>
<p>$$m(b-a)\le f(b)-f(a)\le M(b-a).$$</p>
<p><strong>Corollary.</strong> If $|f'(x)|\le k$ on $]a,b[$ (with $k>0$), then for all $x,y\in[a,b]$: $|f(x)-f(y)|\le k|x-y|$.</p>
<p><strong>Uses.</strong> Bounding a quantity ($\sqrt{101}$, $\arctan x$...), proving an inequality, and controlling a sequence $u_{n+1}=f(u_n)$: if $f(I)\subset I$, $|f'|\le k< 1$ on $I$ and $f(\ell)=\ell$, then $|u_{n+1}-\ell|\le k|u_n-\ell|$, hence $|u_n-\ell|\le k^n|u_0-\ell|\to0$.</p>`,
R`<p><strong>مبرهنة التزايدات المنتهية.</strong> إذا كانت $f$ متصلة على $[a,b]$ وقابلة للاشتقاق على $]a,b[$، فإنه يوجد $c\in\,]a,b[$ بحيث</p>
<p>$$f(b)-f(a)=(b-a)\,f'(c).$$</p>
<p><strong>تأويل.</strong> توجد نقطة يكون فيها المماس موازيا للوتر الرابط بين $\big(a,f(a)\big)$ و$\big(b,f(b)\big)$. مبرهنة رول هي الحالة $f(a)=f(b)$.</p>
<p><strong>متفاوتة التزايدات المنتهية.</strong> إذا كان بالإضافة إلى ذلك $m\le f'(x)\le M$ لكل $x\in\,]a,b[$، فإن</p>
<p>$$m(b-a)\le f(b)-f(a)\le M(b-a).$$</p>
<p><strong>نتيجة.</strong> إذا كان $|f'(x)|\le k$ على $]a,b[$ (مع $k>0$)، فإن لكل $x,y\in[a,b]$: $|f(x)-f(y)|\le k|x-y|$.</p>
<p><strong>استعمالات.</strong> تأطير كمية ($\sqrt{101}$، $\arctan x$...)، البرهان على متفاوتة، ومراقبة متتالية $u_{n+1}=f(u_n)$: إذا كان $f(I)\subset I$ و$|f'|\le k< 1$ على $I$ و$f(\ell)=\ell$، فإن $|u_{n+1}-\ell|\le k|u_n-\ell|$، ومنه $|u_n-\ell|\le k^n|u_0-\ell|\to0$.</p>`),
    child: L(
R`<p>Tu fais $120$ km en $2$ heures : ta vitesse moyenne est $60$ km/h. Le TAF dit qu’à au moins un instant, ton compteur a affiché exactement $60$. Impossible de rouler toujours en dessous, ou toujours au-dessus.</p>
<p>L’inégalité est la version prudente : si ton compteur est toujours resté entre $50$ et $90$, alors en $2$ heures tu as fait entre $100$ et $180$ km.</p>
<p>Et si la vitesse est limitée par $k$, tu ne peux pas t’éloigner de plus de $k$ fois le temps écoulé : c’est le corollaire.</p>`,
R`<p>You drive $120$ km in $2$ hours: your average speed is $60$ km/h. The MVT says that at some moment your speedometer showed exactly $60$. You cannot have been always below, or always above.</p>
<p>The inequality is the cautious version: if your speedometer always stayed between $50$ and $90$, then in $2$ hours you covered between $100$ and $180$ km.</p>
<p>And if speed is capped at $k$, you cannot get further than $k$ times the elapsed time: that is the corollary.</p>`,
R`<p>تقطع $120$ كم في ساعتين: سرعتك المتوسطة $60$ كم/س. مبرهنة التزايدات المنتهية تقول إن عدادك أظهر بالضبط $60$ في لحظة ما على الأقل. لا يمكنك أن تبقى دائما تحتها أو دائما فوقها.</p>
<p>المتفاوتة هي الصيغة الحذرة: إذا بقي عدادك دائما بين $50$ و$90$، فقد قطعت في ساعتين ما بين $100$ و$180$ كم.</p>
<p>وإذا كانت السرعة محدودة بـ $k$، فلا يمكنك أن تبتعد بأكثر من $k$ مرة المدة المنقضية: هذه هي النتيجة.</p>`),
    stages: {
      understand: [
        { id: 'd10-u1', difficulty: 1, skill: L('Énoncé du TAF', 'Statement of the MVT', 'نص مبرهنة التزايدات المنتهية'),
          stem: L(R`$f$ est continue sur $[a,b]$ et dérivable sur $]a,b[$. Que garantit le théorème des accroissements finis ?`, R`$f$ is continuous on $[a,b]$ and differentiable on $]a,b[$. What does the mean value theorem guarantee?`, R`$f$ متصلة على $[a,b]$ وقابلة للاشتقاق على $]a,b[$. ماذا تضمن مبرهنة التزايدات المنتهية؟`),
          options: [
            ok(L(R`Il existe $c\in\,]a,b[$ tel que $f(b)-f(a)=(b-a)f'(c)$`, R`There is $c\in\,]a,b[$ with $f(b)-f(a)=(b-a)f'(c)$`, R`يوجد $c\in\,]a,b[$ بحيث $f(b)-f(a)=(b-a)f'(c)$`)),
            no(L(R`Il existe $c\in\,]a,b[$ tel que $f'(c)=0$`, R`There is $c\in\,]a,b[$ with $f'(c)=0$`, R`يوجد $c\in\,]a,b[$ بحيث $f'(c)=0$`), L(R`C’est Rolle, qui exige en plus $f(a)=f(b)$.`, R`That is Rolle, which also needs $f(a)=f(b)$.`, R`هذه مبرهنة رول، وتتطلب أيضا $f(a)=f(b)$.`), 'theorem-hypotheses'),
            no(L(R`Il existe $c\in\,]a,b[$ tel que $f(b)-f(a)=f'(c)$`, R`There is $c\in\,]a,b[$ with $f(b)-f(a)=f'(c)$`, R`يوجد $c\in\,]a,b[$ بحيث $f(b)-f(a)=f'(c)$`), L(R`Il manque le facteur $b-a$ : $f'(c)$ est une pente, $f(b)-f(a)$ une variation.`, R`The factor $b-a$ is missing: $f'(c)$ is a slope, $f(b)-f(a)$ a change.`, R`ينقص العامل $b-a$: $f'(c)$ ميل و$f(b)-f(a)$ تغير.`), 'theorem-conclusion'),
            no(L(R`Pour tout $c\in\,]a,b[$, $f(b)-f(a)=(b-a)f'(c)$`, R`For every $c\in\,]a,b[$, $f(b)-f(a)=(b-a)f'(c)$`, R`لكل $c\in\,]a,b[$: $f(b)-f(a)=(b-a)f'(c)$`), L(R`Le théorème affirme l’existence d’un $c$, pas l’égalité en tout point (ce serait vrai seulement pour une fonction affine).`, R`The theorem asserts existence of some $c$, not equality at every point (true only for affine functions).`, R`المبرهنة تؤكد وجود $c$ وليس المتساوية في كل نقطة (وهذا صحيح فقط للدوال التآلفية).`), 'theorem-conclusion')
          ], answer: 0,
          explanation: L(R`TAF : $\exists c\in\,]a,b[,\ f(b)-f(a)=(b-a)f'(c)$.`, R`MVT: $\exists c\in\,]a,b[,\ f(b)-f(a)=(b-a)f'(c)$.`, R`مبرهنة التزايدات المنتهية: $\exists c\in\,]a,b[,\ f(b)-f(a)=(b-a)f'(c)$.`) },
        { id: 'd10-u2', difficulty: 1, skill: L('Trouver le $c$ du TAF', 'Finding the MVT point', 'إيجاد $c$ في المبرهنة'),
          stem: L(R`Soit $f(x)=x^2$ sur $[1,3]$. Quel réel $c$ vérifie $f(3)-f(1)=(3-1)f'(c)$ ?`, R`Let $f(x)=x^2$ on $[1,3]$. Which real $c$ satisfies $f(3)-f(1)=(3-1)f'(c)$?`, R`لتكن $f(x)=x^2$ على $[1,3]$. ما العدد $c$ الذي يحقق $f(3)-f(1)=(3-1)f'(c)$؟`),
          options: [
            ok(same('$c=2$')),
            no(same('$c=4$'), L(R`$4$ est la pente de la corde, donc la valeur de $f'(c)$, pas $c$ lui-même.`, R`$4$ is the slope of the chord, i.e. the value of $f'(c)$, not $c$ itself.`, R`$4$ هو ميل الوتر، أي قيمة $f'(c)$ وليس $c$ نفسه.`), 'rate-vs-value'),
            no(same('$c=8$'), L(R`$8=f(3)-f(1)$ : il faut encore diviser par $b-a=2$ puis résoudre $2c=4$.`, R`$8=f(3)-f(1)$: still divide by $b-a=2$, then solve $2c=4$.`, R`$8=f(3)-f(1)$: يجب بعد ذلك القسمة على $b-a=2$ ثم حل $2c=4$.`), 'algebra'),
            no(same(R`$c=\sqrt5$`), L(R`$\sqrt5$ vérifie $c^2=\frac{f(1)+f(3)}{2}$, ce qui n’a rien à voir avec la pente.`, R`$\sqrt5$ satisfies $c^2=\frac{f(1)+f(3)}{2}$, which has nothing to do with the slope.`, R`$\sqrt5$ يحقق $c^2=\frac{f(1)+f(3)}{2}$، ولا علاقة لهذا بالميل.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$\frac{f(3)-f(1)}{3-1}=\frac{9-1}{2}=4$ et $f'(c)=2c=4$ donne $c=2\in\,]1,3[$.`, R`$\frac{f(3)-f(1)}{3-1}=\frac{9-1}{2}=4$ and $f'(c)=2c=4$ gives $c=2\in\,]1,3[$.`, R`$\frac{f(3)-f(1)}{3-1}=\frac{9-1}{2}=4$ و$f'(c)=2c=4$ يعطي $c=2\in\,]1,3[$.`) },
        { id: 'd10-u3', difficulty: 2, skill: L('Inégalité des accroissements finis', 'The mean value inequality', 'متفاوتة التزايدات المنتهية'),
          stem: L(R`$f$ est dérivable sur $\mathbb{R}$, $f(0)=1$ et $1\le f'(x)\le2$ pour tout $x$. Quel encadrement de $f(3)$ obtient-on ?`, R`$f$ is differentiable on $\mathbb{R}$, $f(0)=1$ and $1\le f'(x)\le2$ for all $x$. Which bounds on $f(3)$ do we get?`, R`$f$ قابلة للاشتقاق على $\mathbb{R}$، و$f(0)=1$ و$1\le f'(x)\le2$ لكل $x$. ما التأطير الذي نحصل عليه لـ $f(3)$؟`),
          options: [
            ok(same(R`$4\le f(3)\le7$`)),
            no(same(R`$3\le f(3)\le6$`), L(R`C’est l’encadrement de $f(3)-f(0)$ : il faut ajouter $f(0)=1$.`, R`That bounds $f(3)-f(0)$: add $f(0)=1$.`, R`هذا تأطير $f(3)-f(0)$: يجب إضافة $f(0)=1$.`), 'algebra'),
            no(same(R`$2\le f(3)\le3$`), L(R`On a oublié de multiplier par $b-a=3$.`, R`The factor $b-a=3$ was forgotten.`, R`نسينا الضرب في $b-a=3$.`), 'theorem-conclusion'),
            no(L('Aucun encadrement : $c$ est inconnu', 'No bounds: $c$ is unknown', 'لا تأطير: $c$ مجهول'), L(R`On ne connaît pas $c$, mais on sait que $1\le f'(c)\le2$ : c’est tout ce qu’il faut.`, R`$c$ is unknown, but we know $1\le f'(c)\le2$: that is all we need.`, R`$c$ مجهول، لكننا نعلم أن $1\le f'(c)\le2$: وهذا كل ما نحتاج.`), 'proof-logic')
          ], answer: 0,
          explanation: L(R`IAF sur $[0,3]$ : $1\times3\le f(3)-f(0)\le2\times3$, soit $3\le f(3)-1\le6$, donc $4\le f(3)\le7$.`, R`MVI on $[0,3]$: $1\times3\le f(3)-f(0)\le2\times3$, i.e. $3\le f(3)-1\le6$, so $4\le f(3)\le7$.`, R`المتفاوتة على $[0,3]$: $1\times3\le f(3)-f(0)\le2\times3$، أي $3\le f(3)-1\le6$، إذن $4\le f(3)\le7$.`) }
      ],
      apply: [
        { id: 'd10-a1', difficulty: 2, skill: L('Constante de Lipschitz', 'Lipschitz constant', 'ثابتة ليبشيتز'),
          stem: L(R`Avec le corollaire de l’IAF, quelle est la meilleure constante $k$ telle que $|\sqrt x-\sqrt y|\le k|x-y|$ pour tous $x,y\in[1,4]$ ?`, R`Using the MVI corollary, what is the best constant $k$ with $|\sqrt x-\sqrt y|\le k|x-y|$ for all $x,y\in[1,4]$?`, R`باستعمال نتيجة المتفاوتة، ما أفضل ثابتة $k$ بحيث $|\sqrt x-\sqrt y|\le k|x-y|$ لكل $x,y\in[1,4]$؟`),
          options: [
            ok(same(R`$k=\frac12$`)),
            no(same(R`$k=\frac14$`), L(R`$\frac14=f'(4)$ est la plus <em>petite</em> valeur de $f'$ ; il faut majorer $|f'|$, donc prendre sa plus grande valeur $f'(1)$.`, R`$\frac14=f'(4)$ is the <em>smallest</em> value of $f'$; we need an upper bound on $|f'|$, i.e. its largest value $f'(1)$.`, R`$\frac14=f'(4)$ هي <em>أصغر</em> قيمة لـ $f'$؛ نحتاج إلى مكبر لـ $|f'|$، أي أكبر قيمة لها $f'(1)$.`), 'inequality-direction'),
            no(same('$k=2$'), L(R`$2=\sqrt4$ est une valeur de $f$, pas de $f'$.`, R`$2=\sqrt4$ is a value of $f$, not of $f'$.`, R`$2=\sqrt4$ قيمة لـ $f$ وليس لـ $f'$.`), 'rate-vs-value'),
            no(same('$k=1$'), L(R`L’inégalité est vraie avec $1$, mais ce n’est pas la meilleure constante : $|f'|\le\frac12$ sur $[1,4]$.`, R`The inequality holds with $1$, but it is not the best constant: $|f'|\le\frac12$ on $[1,4]$.`, R`المتفاوتة صحيحة مع $1$ لكنها ليست أفضل ثابتة: $|f'|\le\frac12$ على $[1,4]$.`), 'inequality-direction')
          ], answer: 0,
          explanation: L(R`$f'(x)=\frac{1}{2\sqrt x}$ est décroissante sur $[1,4]$, de valeur maximale $f'(1)=\frac12$. Donc $|f'|\le\frac12$ et $|\sqrt x-\sqrt y|\le\frac12|x-y|$.`, R`$f'(x)=\frac{1}{2\sqrt x}$ decreases on $[1,4]$, with maximum $f'(1)=\frac12$. So $|f'|\le\frac12$ and $|\sqrt x-\sqrt y|\le\frac12|x-y|$.`, R`$f'(x)=\frac{1}{2\sqrt x}$ تناقصية على $[1,4]$ وقيمتها القصوى $f'(1)=\frac12$. إذن $|f'|\le\frac12$ و$|\sqrt x-\sqrt y|\le\frac12|x-y|$.`) },
        { id: 'd10-a2', difficulty: 2, skill: L('Encadrer une racine', 'Bounding a square root', 'تأطير جذر'),
          stem: L(R`En appliquant le TAF à $\sqrt{x}$ sur $[100,101]$, quel encadrement obtient-on ?`, R`Applying the MVT to $\sqrt{x}$ on $[100,101]$, which bounds do we get?`, R`بتطبيق مبرهنة التزايدات المنتهية على $\sqrt{x}$ في $[100,101]$، ما التأطير الذي نحصل عليه؟`),
          options: [
            ok(same(R`$\dfrac{1}{2\sqrt{101}}<\sqrt{101}-10<\dfrac{1}{20}$`)),
            no(same(R`$\dfrac{1}{20}<\sqrt{101}-10<\dfrac{1}{2\sqrt{101}}$`), L(R`$\frac{1}{2\sqrt c}$ <em>décroît</em> avec $c$ : la plus grande valeur est en $c=100$, soit $\frac{1}{20}$.`, R`$\frac{1}{2\sqrt c}$ <em>decreases</em> with $c$: the largest value is at $c=100$, namely $\frac{1}{20}$.`, R`$\frac{1}{2\sqrt c}$ <em>تتناقص</em> مع $c$: أكبر قيمة عند $c=100$ وهي $\frac{1}{20}$.`), 'inequality-direction'),
            no(same(R`$\sqrt{101}-10=\dfrac{1}{20}$`), L(R`Le TAF donne $\frac{1}{2\sqrt c}$ pour un $c$ <em>strictement</em> entre $100$ et $101$, donc pas $\frac{1}{20}$ exactement.`, R`The MVT gives $\frac{1}{2\sqrt c}$ for some $c$ <em>strictly</em> between $100$ and $101$, so not exactly $\frac{1}{20}$.`, R`المبرهنة تعطي $\frac{1}{2\sqrt c}$ من أجل $c$ محصور <em>قطعا</em> بين $100$ و$101$، إذن ليس $\frac{1}{20}$ بالضبط.`), 'theorem-conclusion'),
            no(same(R`$\dfrac{1}{10}<\sqrt{101}-10<\dfrac15$`), L(R`On a pris $\frac{1}{\sqrt c}$ sans le facteur $\frac12$... et même ainsi les bornes sont fausses : $\sqrt{101}-10\approx0{,}0499$.`, R`$\frac{1}{\sqrt c}$ was used without the factor $\frac12$... and even so the bounds are wrong: $\sqrt{101}-10\approx0.0499$.`, R`استعملنا $\frac{1}{\sqrt c}$ دون العامل $\frac12$... وحتى هكذا فالحدود خاطئة: $\sqrt{101}-10\approx0{,}0499$.`), 'derivative-table')
          ], answer: 0,
          explanation: L(R`$\sqrt{101}-\sqrt{100}=\frac{1}{2\sqrt c}$ avec $100< c< 101$. Comme $10<\sqrt c<\sqrt{101}$ : $\frac{1}{2\sqrt{101}}<\sqrt{101}-10<\frac{1}{20}$.`, R`$\sqrt{101}-\sqrt{100}=\frac{1}{2\sqrt c}$ with $100< c< 101$. Since $10<\sqrt c<\sqrt{101}$: $\frac{1}{2\sqrt{101}}<\sqrt{101}-10<\frac{1}{20}$.`, R`$\sqrt{101}-\sqrt{100}=\frac{1}{2\sqrt c}$ مع $100< c< 101$. وبما أن $10<\sqrt c<\sqrt{101}$: $\frac{1}{2\sqrt{101}}<\sqrt{101}-10<\frac{1}{20}$.`) }
      ],
      mastery: [
        { id: 'd10-m1', difficulty: 3, skill: L('Inégalité sur $\\arctan$', 'An inequality on $\\arctan$', 'متفاوتة حول $\\arctan$'),
          stem: L(R`Pour $x>0$, le TAF appliqué à $\arctan$ sur $[0,x]$ donne :`, R`For $x>0$, the MVT applied to $\arctan$ on $[0,x]$ gives:`, R`من أجل $x>0$، تطبيق مبرهنة التزايدات المنتهية على $\arctan$ في $[0,x]$ يعطي:`),
          options: [
            ok(same(R`$\dfrac{x}{1+x^2}<\arctan x< x$`)),
            no(same(R`$x<\arctan x<\dfrac{x}{1+x^2}$`), L(R`$\frac{1}{1+c^2}$ est compris entre $\frac{1}{1+x^2}$ et $1$ : les bornes sont inversées.`, R`$\frac{1}{1+c^2}$ lies between $\frac{1}{1+x^2}$ and $1$: the bounds are reversed.`, R`$\frac{1}{1+c^2}$ محصور بين $\frac{1}{1+x^2}$ و$1$: الحدان معكوسان.`), 'inequality-direction'),
            no(same(R`$\arctan x=\dfrac{x}{1+x^2}$`), L(R`Le TAF fait intervenir $c$ inconnu dans $]0,x[$, pas $x$ lui-même.`, R`The MVT involves an unknown $c$ in $]0,x[$, not $x$ itself.`, R`المبرهنة تتضمن $c$ مجهولا في $]0,x[$ وليس $x$ نفسه.`), 'theorem-conclusion'),
            no(same(R`$0<\arctan x<\dfrac{\pi}{4}$`), L(R`Faux dès que $x>1$ : $\arctan2>\frac{\pi}{4}$. Et ce n’est pas ce que donne le TAF.`, R`False as soon as $x>1$: $\arctan2>\frac{\pi}{4}$. And it is not what the MVT gives.`, R`خاطئ بمجرد $x>1$: $\arctan2>\frac{\pi}{4}$. وليس هذا ما تعطيه المبرهنة.`), 'proof-logic')
          ], answer: 0,
          explanation: L(R`$\arctan x-\arctan0=\frac{x}{1+c^2}$ avec $0< c< x$, donc $1<1+c^2<1+x^2$ et $\frac{x}{1+x^2}<\arctan x< x$.`, R`$\arctan x-\arctan0=\frac{x}{1+c^2}$ with $0< c< x$, so $1<1+c^2<1+x^2$ and $\frac{x}{1+x^2}<\arctan x< x$.`, R`$\arctan x-\arctan0=\frac{x}{1+c^2}$ مع $0< c< x$، إذن $1<1+c^2<1+x^2$ و$\frac{x}{1+x^2}<\arctan x< x$.`) },
        { id: 'd10-m2', difficulty: 3, skill: L('Suite contractante', 'A contracting sequence', 'متتالية مقلصة'),
          stem: L(R`$f(I)\subset I$, $|f'|\le\frac12$ sur l’intervalle $I$, $f(\ell)=\ell$ avec $\ell\in I$, $u_0\in I$ et $u_{n+1}=f(u_n)$. Si $|u_0-\ell|\le1$, quelle majoration de $|u_n-\ell|$ obtient-on ?`, R`$f(I)\subset I$, $|f'|\le\frac12$ on the interval $I$, $f(\ell)=\ell$ with $\ell\in I$, $u_0\in I$ and $u_{n+1}=f(u_n)$. If $|u_0-\ell|\le1$, which bound on $|u_n-\ell|$ do we get?`, R`$f(I)\subset I$ و$|f'|\le\frac12$ على المجال $I$ و$f(\ell)=\ell$ مع $\ell\in I$، و$u_0\in I$ و$u_{n+1}=f(u_n)$. إذا كان $|u_0-\ell|\le1$، ما المكبر الذي نحصل عليه لـ $|u_n-\ell|$؟`),
          options: [
            ok(same(R`$|u_n-\ell|\le\left(\frac12\right)^n$`)),
            no(same(R`$|u_n-\ell|\le\dfrac{n}{2}$`), L(R`Les facteurs $\frac12$ se <em>multiplient</em> à chaque étape, ils ne s’additionnent pas.`, R`The factors $\frac12$ <em>multiply</em> at each step; they do not add up.`, R`العوامل $\frac12$ <em>تتضاعف ضربا</em> في كل مرحلة، ولا تجمع.`), 'algebra'),
            no(same(R`$|u_n-\ell|\le\dfrac{1}{2n}$`), L(R`La récurrence $|u_{n+1}-\ell|\le\frac12|u_n-\ell|$ donne une suite géométrique, pas $\frac{1}{2n}$.`, R`The recursion $|u_{n+1}-\ell|\le\frac12|u_n-\ell|$ gives a geometric sequence, not $\frac{1}{2n}$.`, R`العلاقة $|u_{n+1}-\ell|\le\frac12|u_n-\ell|$ تعطي متتالية هندسية وليس $\frac{1}{2n}$.`), 'algebra'),
            no(same(R`$|u_n-\ell|\le\frac12$ seulement`), L(R`Une seule application donne $\frac12$ ; en itérant $n$ fois, on obtient beaucoup mieux.`, R`One application gives $\frac12$; iterating $n$ times gives much more.`, R`تطبيق واحد يعطي $\frac12$؛ وبالتكرار $n$ مرة نحصل على أفضل بكثير.`), 'proof-logic')
          ], answer: 0,
          explanation: L(R`$u_n,\ell\in I$ et l’IAF donnent $|f(u_n)-f(\ell)|\le\frac12|u_n-\ell|$, soit $|u_{n+1}-\ell|\le\frac12|u_n-\ell|$. Par récurrence : $|u_n-\ell|\le\left(\frac12\right)^n|u_0-\ell|\le\left(\frac12\right)^n$, donc $u_n\to\ell$.`, R`$u_n,\ell\in I$ and the MVI give $|f(u_n)-f(\ell)|\le\frac12|u_n-\ell|$, i.e. $|u_{n+1}-\ell|\le\frac12|u_n-\ell|$. By induction: $|u_n-\ell|\le\left(\frac12\right)^n|u_0-\ell|\le\left(\frac12\right)^n$, so $u_n\to\ell$.`, R`$u_n,\ell\in I$ والمتفاوتة تعطيان $|f(u_n)-f(\ell)|\le\frac12|u_n-\ell|$، أي $|u_{n+1}-\ell|\le\frac12|u_n-\ell|$. بالترجع: $|u_n-\ell|\le\left(\frac12\right)^n|u_0-\ell|\le\left(\frac12\right)^n$، إذن $u_n\to\ell$.`) }
      ]
    }
  };

  /* ───────── d11 · Monotonie et signe de la dérivée ───────── */
  S.concepts.d11 = {
    sci: L(
R`<p><strong>Proposition 10.</strong> Soit $f$ dérivable sur un <strong>intervalle</strong> $I$.</p>
<ul><li>$f$ est constante sur $I$ $\iff$ $f'(x)=0$ pour tout $x\in I$ ;</li>
<li>$f$ est croissante sur $I$ $\iff$ $f'(x)\ge0$ pour tout $x\in I$ ;</li>
<li>$f$ est décroissante sur $I$ $\iff$ $f'(x)\le0$ pour tout $x\in I$.</li></ul>
<p><strong>Stricte monotonie.</strong> Si $f'\ge0$ sur $I$ et ne s’annule qu’en un nombre fini de points, $f$ est strictement croissante sur $I$ (de même pour décroissante). Exemple : $x^3$, dont la dérivée s’annule seulement en $0$.</p>
<p><strong>Pourquoi un intervalle ?</strong> La preuve utilise le TAF entre deux points quelconques de $I$. Sur $\mathbb{R}^*$, $f(x)=-\frac1x$ a $f'(x)=\frac{1}{x^2}>0$, mais $f(-1)=1>f(1)=-1$ : elle n’est croissante que sur chacun des intervalles $]-\infty;0[$ et $]0;+\infty[$.</p>
<p><strong>Extremums.</strong> Si $f$ a un extremum local en un point intérieur $x_0$ où elle est dérivable, alors $f'(x_0)=0$. La réciproque est fausse ($x^3$ en $0$) ; un extremum est assuré si $f'$ s’annule <strong>en changeant de signe</strong>.</p>
<p><strong>Méthode (inégalités).</strong> Pour montrer $g(x)\ge h(x)$ sur $[a,+\infty[$, étudier $\varphi=g-h$ : si $\varphi'\ge0$ et $\varphi(a)\ge0$, c’est gagné.</p>`,
R`<p><strong>Proposition 10.</strong> Let $f$ be differentiable on an <strong>interval</strong> $I$.</p>
<ul><li>$f$ is constant on $I$ $\iff$ $f'(x)=0$ for all $x\in I$;</li>
<li>$f$ is increasing on $I$ $\iff$ $f'(x)\ge0$ for all $x\in I$;</li>
<li>$f$ is decreasing on $I$ $\iff$ $f'(x)\le0$ for all $x\in I$.</li></ul>
<p><strong>Strict monotonicity.</strong> If $f'\ge0$ on $I$ and vanishes only at finitely many points, $f$ is strictly increasing on $I$ (likewise decreasing). Example: $x^3$, whose derivative vanishes only at $0$.</p>
<p><strong>Why an interval?</strong> The proof uses the MVT between any two points of $I$. On $\mathbb{R}^*$, $f(x)=-\frac1x$ has $f'(x)=\frac{1}{x^2}>0$, yet $f(-1)=1>f(1)=-1$: it is increasing only on each of $]-\infty;0[$ and $]0;+\infty[$.</p>
<p><strong>Extrema.</strong> If $f$ has a local extremum at an interior point $x_0$ where it is differentiable, then $f'(x_0)=0$. The converse is false ($x^3$ at $0$); an extremum is guaranteed if $f'$ vanishes <strong>and changes sign</strong>.</p>
<p><strong>Method (inequalities).</strong> To show $g(x)\ge h(x)$ on $[a,+\infty[$, study $\varphi=g-h$: if $\varphi'\ge0$ and $\varphi(a)\ge0$, you are done.</p>`,
R`<p><strong>الخاصية 10.</strong> لتكن $f$ قابلة للاشتقاق على <strong>مجال</strong> $I$.</p>
<ul><li>$f$ ثابتة على $I$ $\iff$ $f'(x)=0$ لكل $x\in I$؛</li>
<li>$f$ تزايدية على $I$ $\iff$ $f'(x)\ge0$ لكل $x\in I$؛</li>
<li>$f$ تناقصية على $I$ $\iff$ $f'(x)\le0$ لكل $x\in I$.</li></ul>
<p><strong>الرتابة القطعية.</strong> إذا كان $f'\ge0$ على $I$ ولا تنعدم إلا في عدد منته من النقط، فإن $f$ تزايدية قطعا على $I$ (وبالمثل للتناقص). مثال: $x^3$ التي تنعدم مشتقتها فقط في $0$.</p>
<p><strong>لماذا مجال؟</strong> البرهان يستعمل مبرهنة التزايدات المنتهية بين نقطتين كيفيتين من $I$. على $\mathbb{R}^*$ لدينا $f(x)=-\frac1x$ و$f'(x)=\frac{1}{x^2}>0$، لكن $f(-1)=1>f(1)=-1$: إنها تزايدية فقط على كل من $]-\infty;0[$ و$]0;+\infty[$.</p>
<p><strong>القيم القصوى.</strong> إذا كانت لـ $f$ قيمة قصوى محلية في نقطة داخلية $x_0$ تكون فيها قابلة للاشتقاق، فإن $f'(x_0)=0$. والعكس خاطئ ($x^3$ في $0$)؛ وتكون القيمة القصوى مضمونة إذا انعدمت $f'$ <strong>مع تغيير إشارتها</strong>.</p>
<p><strong>طريقة (المتفاوتات).</strong> للبرهان على $g(x)\ge h(x)$ على $[a,+\infty[$، ندرس $\varphi=g-h$: إذا كان $\varphi'\ge0$ و$\varphi(a)\ge0$ فقد انتهى الأمر.</p>`),
    child: L(
R`<p>La dérivée, c’est l’inclinaison du chemin sous tes pieds. Si elle est positive partout sur ton trajet, tu montes tout le temps.</p>
<p>Mais il faut que le trajet soit d’un seul tenant (un intervalle) : si tu sautes par-dessus un ravin, tu peux te retrouver plus bas en n’ayant fait que monter de chaque côté.</p>
<p>Et un palier (dérivée nulle) n’est pas forcément un sommet : sur $x^3$ tu fais une pause à plat en $0$, puis tu continues à monter.</p>`,
R`<p>The derivative is the tilt of the path under your feet. If it is positive everywhere along your route, you are always going up.</p>
<p>But the route must be in one piece (an interval): if you jump over a ravine, you can end up lower even though you only climbed on each side.</p>
<p>And a flat spot (zero derivative) is not necessarily a summit: on $x^3$ you pause on the flat at $0$, then keep climbing.</p>`,
R`<p>المشتقة هي ميل الطريق تحت قدميك. إذا كانت موجبة في كل مسارك فأنت تصعد دائما.</p>
<p>لكن يجب أن يكون المسار قطعة واحدة (مجالا): إذا قفزت فوق واد، يمكن أن تجد نفسك أسفل رغم أنك لم تفعل سوى الصعود من كل جهة.</p>
<p>والمستوى المنبسط (مشتقة منعدمة) ليس بالضرورة قمة: على $x^3$ تتوقف على منبسط في $0$ ثم تواصل الصعود.</p>`),
    stages: {
      understand: [
        { id: 'd11-u1', difficulty: 1, skill: L('Signe de $f\'$ et variations', 'Sign of $f\'$ and variations', 'إشارة $f\'$ والتغيرات'),
          stem: L(R`$f$ est dérivable sur un intervalle $I$ et $f'(x)\ge0$ pour tout $x\in I$. Que peut-on conclure ?`, R`$f$ is differentiable on an interval $I$ and $f'(x)\ge0$ for all $x\in I$. What can we conclude?`, R`$f$ قابلة للاشتقاق على مجال $I$ و$f'(x)\ge0$ لكل $x\in I$. ماذا نستنتج؟`),
          options: [
            ok(L(R`$f$ est croissante sur $I$`, R`$f$ is increasing on $I$`, R`$f$ تزايدية على $I$`)),
            no(L(R`$f$ est strictement croissante sur $I$`, R`$f$ is strictly increasing on $I$`, R`$f$ تزايدية قطعا على $I$`), L(R`Une fonction constante a $f'=0\ge0$ sans être strictement croissante.`, R`A constant function has $f'=0\ge0$ without being strictly increasing.`, R`الدالة الثابتة لها $f'=0\ge0$ دون أن تكون تزايدية قطعا.`), 'sign-monotonicity'),
            no(L(R`$f(x)\ge0$ pour tout $x\in I$`, R`$f(x)\ge0$ for all $x\in I$`, R`$f(x)\ge0$ لكل $x\in I$`), L(R`Le signe de $f'$ renseigne sur les variations, pas sur le signe de $f$ : $x-5$ a $f'=1$ mais est négative sur $]-\infty;5[$.`, R`The sign of $f'$ tells us about variations, not the sign of $f$: $x-5$ has $f'=1$ but is negative on $]-\infty;5[$.`, R`إشارة $f'$ تخبر عن التغيرات وليس عن إشارة $f$: $x-5$ لها $f'=1$ لكنها سالبة على $]-\infty;5[$.`), 'sign-monotonicity'),
            no(L(R`$f$ admet un minimum en chaque point`, R`$f$ has a minimum at every point`, R`لـ $f$ قيمة دنيا في كل نقطة`), L(R`Seule une fonction constante a cette propriété.`, R`Only a constant function has that property.`, R`وحدها الدالة الثابتة لها هذه الخاصية.`), 'sign-monotonicity')
          ], answer: 0,
          explanation: L(R`Proposition 10 : sur un intervalle, $f'\ge0\iff f$ croissante.`, R`Proposition 10: on an interval, $f'\ge0\iff f$ increasing.`, R`الخاصية 10: على مجال، $f'\ge0\iff f$ تزايدية.`) },
        { id: 'd11-u2', difficulty: 1, skill: L('Le rôle de l’intervalle', 'Why the interval matters', 'دور المجال'),
          stem: L(R`$f(x)=-\frac1x$ vérifie $f'(x)=\frac{1}{x^2}>0$ sur $\mathbb{R}^*$. $f$ est-elle croissante sur $\mathbb{R}^*$ ?`, R`$f(x)=-\frac1x$ satisfies $f'(x)=\frac{1}{x^2}>0$ on $\mathbb{R}^*$. Is $f$ increasing on $\mathbb{R}^*$?`, R`$f(x)=-\frac1x$ تحقق $f'(x)=\frac{1}{x^2}>0$ على $\mathbb{R}^*$. هل $f$ تزايدية على $\mathbb{R}^*$؟`),
          options: [
            ok(L(R`Non : $-1< 1$ mais $f(-1)=1>f(1)=-1$`, R`No: $-1< 1$ but $f(-1)=1>f(1)=-1$`, R`لا: $-1< 1$ لكن $f(-1)=1>f(1)=-1$`)),
            no(L(R`Oui, puisque $f'>0$`, R`Yes, since $f'>0$`, R`نعم، لأن $f'>0$`), L(R`La proposition 10 ne vaut que sur un intervalle ; $\mathbb{R}^*$ n’en est pas un.`, R`Proposition 10 only holds on an interval; $\mathbb{R}^*$ is not one.`, R`الخاصية 10 صالحة فقط على مجال؛ و$\mathbb{R}^*$ ليس مجالا.`), 'sign-monotonicity'),
            no(L(R`Non, elle est décroissante sur $\mathbb{R}^*$`, R`No, it is decreasing on $\mathbb{R}^*$`, R`لا، إنها تناقصية على $\mathbb{R}^*$`), L(R`Elle est croissante sur $]-\infty;0[$ et sur $]0;+\infty[$ : elle n’est décroissante sur aucun intervalle.`, R`It increases on $]-\infty;0[$ and on $]0;+\infty[$: it decreases on no interval.`, R`إنها تزايدية على $]-\infty;0[$ وعلى $]0;+\infty[$: وليست تناقصية على أي مجال.`), 'sign-monotonicity'),
            no(L(R`Oui, car $f(2)>f(1)$`, R`Yes, because $f(2)>f(1)$`, R`نعم، لأن $f(2)>f(1)$`), L(R`Un exemple favorable ne prouve rien ; un seul contre-exemple suffit à réfuter.`, R`One favourable example proves nothing; a single counterexample is enough to refute.`, R`مثال واحد موافق لا يثبت شيئا؛ ومثال مضاد واحد يكفي للنفي.`), 'proof-logic')
          ], answer: 0,
          explanation: L(R`$f$ est croissante sur chacun des intervalles $]-\infty;0[$ et $]0;+\infty[$, mais pas sur leur réunion : $f(-1)=1>-1=f(1)$.`, R`$f$ is increasing on each of $]-\infty;0[$ and $]0;+\infty[$, but not on their union: $f(-1)=1>-1=f(1)$.`, R`$f$ تزايدية على كل من $]-\infty;0[$ و$]0;+\infty[$، لكن ليس على اتحادهما: $f(-1)=1>-1=f(1)$.`) },
        { id: 'd11-u3', difficulty: 2, skill: L('Tableau de variations', 'Variation table', 'جدول التغيرات'),
          stem: L(R`Quelles sont les variations de $f(x)=x^3-3x$ sur $\mathbb{R}$ ?`, R`What are the variations of $f(x)=x^3-3x$ on $\mathbb{R}$?`, R`ما هي تغيرات $f(x)=x^3-3x$ على $\mathbb{R}$؟`),
          options: [
            ok(L(R`Croissante sur $]-\infty;-1]$, décroissante sur $[-1;1]$, croissante sur $[1;+\infty[$`, R`Increasing on $]-\infty;-1]$, decreasing on $[-1;1]$, increasing on $[1;+\infty[$`, R`تزايدية على $]-\infty;-1]$، تناقصية على $[-1;1]$، تزايدية على $[1;+\infty[$`)),
            no(L(R`Décroissante sur $]-\infty;-1]$, croissante sur $[-1;1]$, décroissante sur $[1;+\infty[$`, R`Decreasing on $]-\infty;-1]$, increasing on $[-1;1]$, decreasing on $[1;+\infty[$`, R`تناقصية على $]-\infty;-1]$، تزايدية على $[-1;1]$، تناقصية على $[1;+\infty[$`), L(R`$f'(x)=3(x^2-1)$ est positive à l’extérieur des racines : le tableau est inversé.`, R`$f'(x)=3(x^2-1)$ is positive outside the roots: the table is reversed.`, R`$f'(x)=3(x^2-1)$ موجبة خارج الجذرين: الجدول معكوس.`), 'sign-monotonicity'),
            no(L(R`Croissante sur $\mathbb{R}$`, R`Increasing on $\mathbb{R}$`, R`تزايدية على $\mathbb{R}$`), L(R`$f'(0)=-3< 0$ : $f$ décroît près de $0$.`, R`$f'(0)=-3< 0$: $f$ decreases near $0$.`, R`$f'(0)=-3< 0$: $f$ تتناقص قرب $0$.`), 'sign-monotonicity'),
            no(L(R`Décroissante sur $]-\infty;-\sqrt3]$, croissante sur $[-\sqrt3;\sqrt3]$...`, R`Decreasing on $]-\infty;-\sqrt3]$, increasing on $[-\sqrt3;\sqrt3]$...`, R`تناقصية على $]-\infty;-\sqrt3]$، تزايدية على $[-\sqrt3;\sqrt3]$...`), L(R`$\pm\sqrt3$ sont les zéros de $f$ ; les variations se lisent sur le signe de $f'$, nul en $\pm1$.`, R`$\pm\sqrt3$ are the zeros of $f$; variations come from the sign of $f'$, which vanishes at $\pm1$.`, R`$\pm\sqrt3$ أصفار $f$؛ التغيرات تقرأ من إشارة $f'$ التي تنعدم في $\pm1$.`), 'sign-monotonicity')
          ], answer: 0,
          explanation: L(R`$f'(x)=3x^2-3=3(x-1)(x+1)$ : positive sur $]-\infty;-1[$ et $]1;+\infty[$, négative sur $]-1;1[$. Maximum local $f(-1)=2$, minimum local $f(1)=-2$.`, R`$f'(x)=3x^2-3=3(x-1)(x+1)$: positive on $]-\infty;-1[$ and $]1;+\infty[$, negative on $]-1;1[$. Local max $f(-1)=2$, local min $f(1)=-2$.`, R`$f'(x)=3x^2-3=3(x-1)(x+1)$: موجبة على $]-\infty;-1[$ و$]1;+\infty[$، سالبة على $]-1;1[$. قيمة قصوى محلية $f(-1)=2$، ودنيا محلية $f(1)=-2$.`) }
      ],
      apply: [
        { id: 'd11-a1', difficulty: 2, skill: L('Stricte croissance', 'Strictly increasing', 'تزايد قطعي'),
          stem: L(R`$f(x)=x^3$ a pour dérivée $3x^2$, qui s’annule en $0$. Que peut-on dire de $f$ sur $\mathbb{R}$ ?`, R`$f(x)=x^3$ has derivative $3x^2$, which vanishes at $0$. What can be said about $f$ on $\mathbb{R}$?`, R`$f(x)=x^3$ مشتقتها $3x^2$ التي تنعدم في $0$. ماذا نقول عن $f$ على $\mathbb{R}$؟`),
          options: [
            ok(L(R`Elle est strictement croissante : $f'\ge0$ ne s’annule qu’en un point`, R`It is strictly increasing: $f'\ge0$ vanishes at only one point`, R`تزايدية قطعا: $f'\ge0$ لا تنعدم إلا في نقطة واحدة`)),
            no(L(R`Elle est seulement croissante, pas strictement, car $f'(0)=0$`, R`It is only increasing, not strictly, because $f'(0)=0$`, R`تزايدية فقط وليس قطعا، لأن $f'(0)=0$`), L(R`Un nombre fini de zéros de $f'$ n’empêche pas la stricte croissance.`, R`Finitely many zeros of $f'$ do not prevent strict increase.`, R`عدد منته من أصفار $f'$ لا يمنع التزايد القطعي.`), 'sign-monotonicity'),
            no(L(R`Elle admet un extremum en $0$`, R`It has an extremum at $0$`, R`لها قيمة قصوى في $0$`), L(R`$f'$ ne change pas de signe en $0$ : pas d’extremum.`, R`$f'$ does not change sign at $0$: no extremum.`, R`$f'$ لا تغير إشارتها في $0$: لا قيمة قصوى.`), 'sign-monotonicity'),
            no(L(R`Elle est décroissante sur $]-\infty;0]$`, R`It is decreasing on $]-\infty;0]$`, R`تناقصية على $]-\infty;0]$`), L(R`$3x^2\ge0$ aussi pour $x< 0$.`, R`$3x^2\ge0$ for $x< 0$ too.`, R`$3x^2\ge0$ أيضا من أجل $x< 0$.`), 'sign-monotonicity')
          ], answer: 0,
          explanation: L(R`$f'(x)=3x^2\ge0$ sur l’intervalle $\mathbb{R}$, nulle seulement en $0$ : $f$ est strictement croissante sur $\mathbb{R}$.`, R`$f'(x)=3x^2\ge0$ on the interval $\mathbb{R}$, zero only at $0$: $f$ is strictly increasing on $\mathbb{R}$.`, R`$f'(x)=3x^2\ge0$ على المجال $\mathbb{R}$، ومنعدمة فقط في $0$: $f$ تزايدية قطعا على $\mathbb{R}$.`) },
        { id: 'd11-a2', difficulty: 2, skill: L('Prouver une inégalité', 'Proving an inequality', 'البرهان على متفاوتة'),
          stem: L(R`Pour prouver $\sin x\le x$ sur $[0;+\infty[$, on étudie $\varphi(x)=x-\sin x$. Quel argument conclut ?`, R`To prove $\sin x\le x$ on $[0;+\infty[$, we study $\varphi(x)=x-\sin x$. Which argument concludes?`, R`للبرهان على $\sin x\le x$ على $[0;+\infty[$، ندرس $\varphi(x)=x-\sin x$. أي حجة تختم البرهان؟`),
          options: [
            ok(L(R`$\varphi'(x)=1-\cos x\ge0$, donc $\varphi$ croît, et $\varphi(0)=0$, d’où $\varphi\ge0$`, R`$\varphi'(x)=1-\cos x\ge0$, so $\varphi$ increases, and $\varphi(0)=0$, hence $\varphi\ge0$`, R`$\varphi'(x)=1-\cos x\ge0$ إذن $\varphi$ تزايدية، و$\varphi(0)=0$، ومنه $\varphi\ge0$`)),
            no(L(R`$\varphi'(x)=1-\cos x\ge0$, donc $\varphi\ge0$`, R`$\varphi'(x)=1-\cos x\ge0$, so $\varphi\ge0$`, R`$\varphi'(x)=1-\cos x\ge0$ إذن $\varphi\ge0$`), L(R`$\varphi'\ge0$ donne la croissance, pas le signe : il faut aussi la valeur $\varphi(0)=0$.`, R`$\varphi'\ge0$ gives monotonicity, not the sign: the value $\varphi(0)=0$ is also needed.`, R`$\varphi'\ge0$ تعطي التزايد وليس الإشارة: يلزم أيضا $\varphi(0)=0$.`), 'sign-monotonicity'),
            no(L(R`$\varphi(0)=0$ et $\varphi(\pi)=\pi>0$`, R`$\varphi(0)=0$ and $\varphi(\pi)=\pi>0$`, R`$\varphi(0)=0$ و$\varphi(\pi)=\pi>0$`), L(R`Deux valeurs ne disent rien sur les points intermédiaires.`, R`Two values say nothing about the points in between.`, R`قيمتان لا تقولان شيئا عن النقط الوسيطة.`), 'proof-logic'),
            no(L(R`$|\sin x|\le1$ pour tout $x$`, R`$|\sin x|\le1$ for all $x$`, R`$|\sin x|\le1$ لكل $x$`), L(R`Cela ne suffit que pour $x\ge1$ ; sur $[0;1[$ il faut un autre argument.`, R`That only works for $x\ge1$; on $[0;1[$ another argument is needed.`, R`هذا يكفي فقط من أجل $x\ge1$؛ وعلى $[0;1[$ تلزم حجة أخرى.`), 'proof-logic')
          ], answer: 0,
          explanation: L(R`$\varphi'(x)=1-\cos x\ge0$ sur l’intervalle $[0;+\infty[$ : $\varphi$ croissante, donc $\varphi(x)\ge\varphi(0)=0$, c’est-à-dire $\sin x\le x$.`, R`$\varphi'(x)=1-\cos x\ge0$ on the interval $[0;+\infty[$: $\varphi$ increases, so $\varphi(x)\ge\varphi(0)=0$, i.e. $\sin x\le x$.`, R`$\varphi'(x)=1-\cos x\ge0$ على المجال $[0;+\infty[$: $\varphi$ تزايدية، إذن $\varphi(x)\ge\varphi(0)=0$، أي $\sin x\le x$.`) },
        { id: 'd11-a3', difficulty: 2, skill: L('Dérivée nulle sur deux intervalles', 'Zero derivative on two intervals', 'مشتقة منعدمة على مجالين'),
          stem: L(R`$g(x)=\arctan x+\arctan\frac1x$ a une dérivée nulle sur $\mathbb{R}^*$. Que vaut $g(x)$ pour $x< 0$ ?`, R`$g(x)=\arctan x+\arctan\frac1x$ has zero derivative on $\mathbb{R}^*$. What is $g(x)$ for $x< 0$?`, R`$g(x)=\arctan x+\arctan\frac1x$ مشتقتها منعدمة على $\mathbb{R}^*$. ما قيمة $g(x)$ من أجل $x< 0$؟`),
          options: [
            ok(same(R`$-\frac{\pi}{2}$`)),
            no(same(R`$\frac{\pi}{2}$`), L(R`$\frac{\pi}{2}=g(1)$ vaut sur $]0;+\infty[$ ; $\mathbb{R}^*$ n’est pas un intervalle, la constante peut changer.`, R`$\frac{\pi}{2}=g(1)$ holds on $]0;+\infty[$; $\mathbb{R}^*$ is not an interval, so the constant may change.`, R`$\frac{\pi}{2}=g(1)$ صالحة على $]0;+\infty[$؛ و$\mathbb{R}^*$ ليس مجالا، فقد تتغير الثابتة.`), 'sign-monotonicity'),
            no(same('$0$'), L(R`$g(-1)=2\arctan(-1)=-\frac{\pi}{2}\neq0$.`, R`$g(-1)=2\arctan(-1)=-\frac{\pi}{2}\neq0$.`, R`$g(-1)=2\arctan(-1)=-\frac{\pi}{2}\neq0$.`), 'algebra'),
            no(L(R`Elle dépend de $x$`, R`It depends on $x$`, R`تتعلق بـ $x$`), L(R`$g'=0$ sur l’intervalle $]-\infty;0[$ : $g$ y est constante.`, R`$g'=0$ on the interval $]-\infty;0[$: $g$ is constant there.`, R`$g'=0$ على المجال $]-\infty;0[$: $g$ ثابتة هناك.`), 'sign-monotonicity')
          ], answer: 0,
          explanation: L(R`$g$ est constante sur chaque intervalle $]-\infty;0[$ et $]0;+\infty[$. Sur le premier : $g(-1)=2\arctan(-1)=-\frac{\pi}{2}$ ; sur le second : $g(1)=\frac{\pi}{2}$.`, R`$g$ is constant on each interval $]-\infty;0[$ and $]0;+\infty[$. On the first: $g(-1)=2\arctan(-1)=-\frac{\pi}{2}$; on the second: $g(1)=\frac{\pi}{2}$.`, R`$g$ ثابتة على كل من المجالين $]-\infty;0[$ و$]0;+\infty[$. على الأول: $g(-1)=2\arctan(-1)=-\frac{\pi}{2}$؛ وعلى الثاني: $g(1)=\frac{\pi}{2}$.`) }
      ],
      mastery: [
        { id: 'd11-m1', difficulty: 3, skill: L('Dérivée nulle et extremum', 'Zero derivative and extremum', 'مشتقة منعدمة وقيمة قصوى'),
          stem: L(R`$f$ est dérivable sur $\mathbb{R}$ et $f'(x_0)=0$. Peut-on conclure que $f$ admet un extremum local en $x_0$ ?`, R`$f$ is differentiable on $\mathbb{R}$ and $f'(x_0)=0$. Can we conclude that $f$ has a local extremum at $x_0$?`, R`$f$ قابلة للاشتقاق على $\mathbb{R}$ و$f'(x_0)=0$. هل نستنتج أن لـ $f$ قيمة قصوى محلية في $x_0$؟`),
          options: [
            ok(L(R`Non : il faut que $f'$ change de signe en $x_0$ (contre-exemple $x^3$ en $0$)`, R`No: $f'$ must change sign at $x_0$ (counterexample $x^3$ at $0$)`, R`لا: يجب أن تغير $f'$ إشارتها في $x_0$ (مثال مضاد: $x^3$ في $0$)`)),
            no(L(R`Oui, toujours`, R`Yes, always`, R`نعم، دائما`), L(R`$x^3$ a $f'(0)=0$ et est strictement croissante : pas d’extremum.`, R`$x^3$ has $f'(0)=0$ and is strictly increasing: no extremum.`, R`$x^3$ لها $f'(0)=0$ وهي تزايدية قطعا: لا قيمة قصوى.`), 'sign-monotonicity'),
            no(L(R`Oui, un maximum`, R`Yes, a maximum`, R`نعم، قيمة قصوى عليا`), L(R`Même quand il y a un extremum, ce peut être un minimum ($x^2$ en $0$).`, R`Even when there is an extremum, it may be a minimum ($x^2$ at $0$).`, R`حتى عند وجود قيمة قصوى، قد تكون دنيا ($x^2$ في $0$).`), 'sign-monotonicity'),
            no(L(R`Non, car un extremum exige $f'(x_0)\neq0$`, R`No, because an extremum requires $f'(x_0)\neq0$`, R`لا، لأن القيمة القصوى تتطلب $f'(x_0)\neq0$`), L(R`C’est l’inverse : en un extremum intérieur où $f$ est dérivable, $f'(x_0)=0$.`, R`The reverse: at an interior extremum where $f$ is differentiable, $f'(x_0)=0$.`, R`العكس: في قيمة قصوى داخلية حيث $f$ قابلة للاشتقاق يكون $f'(x_0)=0$.`), 'theorem-conclusion')
          ], answer: 0,
          explanation: L(R`$f'(x_0)=0$ est nécessaire, pas suffisant. Si $f'$ s’annule en changeant de signe, il y a extremum ; $x^3$ en $0$ montre qu’un simple zéro ne suffit pas.`, R`$f'(x_0)=0$ is necessary, not sufficient. If $f'$ vanishes and changes sign, there is an extremum; $x^3$ at $0$ shows a bare zero is not enough.`, R`$f'(x_0)=0$ شرط لازم وغير كاف. إذا انعدمت $f'$ مع تغيير إشارتها فهناك قيمة قصوى؛ و$x^3$ في $0$ تبين أن مجرد الانعدام لا يكفي.`) },
        { id: 'd11-m2', difficulty: 3, skill: L('Compter les solutions', 'Counting solutions', 'عد الحلول'),
          stem: L(R`À l’aide des variations de $f(x)=x^3-3x+1$, combien de solutions réelles l’équation $f(x)=0$ admet-elle ?`, R`Using the variations of $f(x)=x^3-3x+1$, how many real solutions does $f(x)=0$ have?`, R`باستعمال تغيرات $f(x)=x^3-3x+1$، كم حلا حقيقيا للمعادلة $f(x)=0$؟`),
          options: [
            ok(same('$3$')),
            no(same('$1$'), L(R`$f(-1)=3>0$ et $f(1)=-1< 0$ : la courbe traverse l’axe sur chacun des trois intervalles de monotonie.`, R`$f(-1)=3>0$ and $f(1)=-1< 0$: the curve crosses the axis on each of the three monotonic pieces.`, R`$f(-1)=3>0$ و$f(1)=-1< 0$: المنحنى يقطع المحور على كل من مجالات الرتابة الثلاثة.`), 'sign-monotonicity'),
            no(same('$2$'), L(R`Sur $]1;+\infty[$, $f$ passe de $-1$ à $+\infty$ : une troisième racine.`, R`On $]1;+\infty[$, $f$ goes from $-1$ to $+\infty$: a third root.`, R`على $]1;+\infty[$ تنتقل $f$ من $-1$ إلى $+\infty$: جذر ثالث.`), 'sign-monotonicity'),
            no(same('$0$'), L(R`$f(0)=1>0$ et $f(1)=-1< 0$ : il y a au moins une racine.`, R`$f(0)=1>0$ and $f(1)=-1< 0$: there is at least one root.`, R`$f(0)=1>0$ و$f(1)=-1< 0$: يوجد جذر على الأقل.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$f'(x)=3(x^2-1)$. $f$ croît de $-\infty$ à $f(-1)=3$, décroît jusqu’à $f(1)=-1$, puis croît vers $+\infty$. Sur chacun des trois intervalles, $f$ est strictement monotone, continue et change de signe : une racine par intervalle, donc $3$.`, R`$f'(x)=3(x^2-1)$. $f$ rises from $-\infty$ to $f(-1)=3$, falls to $f(1)=-1$, then rises to $+\infty$. On each of the three intervals $f$ is strictly monotone, continuous and changes sign: one root per interval, so $3$.`, R`$f'(x)=3(x^2-1)$. $f$ تتزايد من $-\infty$ إلى $f(-1)=3$، ثم تتناقص إلى $f(1)=-1$، ثم تتزايد نحو $+\infty$. على كل من المجالات الثلاثة $f$ رتيبة قطعا ومتصلة وتغير إشارتها: جذر في كل مجال، إذن $3$.`) }
      ]
    }
  };
})(window.SUITES);
