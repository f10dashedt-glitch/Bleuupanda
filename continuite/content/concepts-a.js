/* La continuité · concepts 1–4: ε–α limits, standard limits, continuity at a point, one-sided continuity.
   Pre-authored; numeric answers rechecked by suites/tools/verify.js continuite. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  const same = (s) => L(s, s, s);
  const ok = (t) => ({ t });
  const no = (t, why, mis) => ({ t, why, mis });
  S.concepts = S.concepts || {};

  /* ───────── k1 · ε–α ───────── */
  S.concepts.k1 = {
    sci: L(
R`<p>Soit $f$ définie sur un intervalle ouvert contenant $x_0$, sauf peut-être en $x_0$. On dit que $f$ tend vers le réel $l$ quand $x$ tend vers $x_0$ si :</p>
<p>$$(\forall\varepsilon>0)(\exists\alpha>0)(\forall x\in D_f)\quad 0<|x-x_0|<\alpha\ \Longrightarrow\ |f(x)-l|<\varepsilon .$$</p>
<p>On note $\lim\limits_{x\to x_0}f(x)=l$. L’ordre compte : $\varepsilon$ est choisi d’abord (n’importe lequel), puis $\alpha$ peut dépendre de $\varepsilon$, <strong>jamais de $x$</strong>.</p>
<p><strong>Méthode pour prouver une limite.</strong> Majorer $|f(x)-l|$ par $k|x-x_0|$ sur un intervalle $]x_0-r,x_0+r[$, puis prendre $\alpha=\min\left(r,\frac{\varepsilon}{k}\right)$. Exemple du cours : pour $f(x)=\frac{2x+1}{x+1}$, $f(x)-\frac32=\frac{x-1}{2(x+1)}$ ; sur $]0;2[$, $x+1>1$ donc $\left|f(x)-\frac32\right|\le\frac12|x-1|$. Avec $\alpha=\min(1,2\varepsilon)$ on obtient $\lim\limits_{x\to1}f(x)=\frac32$.</p>
<p><strong>Unicité.</strong> Si $f$ admet une limite en $x_0$, elle est unique : si $l< l'$, le choix $\varepsilon=\frac{l'-l}{2}$ rend impossible $|f(x)-l|<\varepsilon$ et $|f(x)-l'|<\varepsilon$ en même temps.</p>
<p><strong>À retenir :</strong> la condition $0<|x-x_0|$ exclut $x_0$ ; la limite ne dépend pas de $f(x_0)$, qui peut même ne pas exister.</p>`,
R`<p>Let $f$ be defined on an open interval containing $x_0$, except possibly at $x_0$. We say $f$ tends to the real number $l$ as $x$ tends to $x_0$ if:</p>
<p>$$(\forall\varepsilon>0)(\exists\alpha>0)(\forall x\in D_f)\quad 0<|x-x_0|<\alpha\ \Longrightarrow\ |f(x)-l|<\varepsilon .$$</p>
<p>We write $\lim\limits_{x\to x_0}f(x)=l$. The order matters: $\varepsilon$ is chosen first (any one at all), then $\alpha$ may depend on $\varepsilon$, <strong>never on $x$</strong>.</p>
<p><strong>How to prove a limit.</strong> Bound $|f(x)-l|$ by $k|x-x_0|$ on an interval $]x_0-r,x_0+r[$, then take $\alpha=\min\left(r,\frac{\varepsilon}{k}\right)$. Example from the course: for $f(x)=\frac{2x+1}{x+1}$, $f(x)-\frac32=\frac{x-1}{2(x+1)}$; on $]0;2[$, $x+1>1$ so $\left|f(x)-\frac32\right|\le\frac12|x-1|$. With $\alpha=\min(1,2\varepsilon)$ we get $\lim\limits_{x\to1}f(x)=\frac32$.</p>
<p><strong>Uniqueness.</strong> If $f$ has a limit at $x_0$, it is unique: if $l< l'$, choosing $\varepsilon=\frac{l'-l}{2}$ makes $|f(x)-l|<\varepsilon$ and $|f(x)-l'|<\varepsilon$ impossible at the same time.</p>
<p><strong>Keep in mind:</strong> the condition $0<|x-x_0|$ excludes $x_0$; the limit does not depend on $f(x_0)$, which may not even exist.</p>`,
R`<p>لتكن $f$ معرفة على مجال مفتوح يحتوي على $x_0$، باستثناء $x_0$ ربما. نقول إن $f$ تؤول إلى العدد الحقيقي $l$ عندما يؤول $x$ إلى $x_0$ إذا كان:</p>
<p>$$(\forall\varepsilon>0)(\exists\alpha>0)(\forall x\in D_f)\quad 0<|x-x_0|<\alpha\ \Longrightarrow\ |f(x)-l|<\varepsilon .$$</p>
<p>نكتب $\lim\limits_{x\to x_0}f(x)=l$. الترتيب مهم: نختار $\varepsilon$ أولا (أيا كان)، ثم يمكن أن يتعلق $\alpha$ بـ $\varepsilon$، <strong>لكن أبدا بـ $x$</strong>.</p>
<p><strong>طريقة البرهان على نهاية.</strong> نكبر $|f(x)-l|$ بـ $k|x-x_0|$ على مجال $]x_0-r,x_0+r[$، ثم نأخذ $\alpha=\min\left(r,\frac{\varepsilon}{k}\right)$. مثال الدرس: بالنسبة لـ $f(x)=\frac{2x+1}{x+1}$ لدينا $f(x)-\frac32=\frac{x-1}{2(x+1)}$؛ وعلى $]0;2[$ لدينا $x+1>1$ إذن $\left|f(x)-\frac32\right|\le\frac12|x-1|$. بأخذ $\alpha=\min(1,2\varepsilon)$ نحصل على $\lim\limits_{x\to1}f(x)=\frac32$.</p>
<p><strong>الوحدانية.</strong> إذا قبلت $f$ نهاية في $x_0$ فهي وحيدة: إذا كان $l< l'$ فإن اختيار $\varepsilon=\frac{l'-l}{2}$ يجعل $|f(x)-l|<\varepsilon$ و$|f(x)-l'|<\varepsilon$ مستحيلين في آن واحد.</p>
<p><strong>تذكر:</strong> الشرط $0<|x-x_0|$ يستثني $x_0$؛ النهاية لا تتعلق بـ $f(x_0)$، التي قد لا تكون موجودة أصلا.</p>`),
    child: L(
R`<p>Imagine un jeu : ton ami fixe une <strong>tolérance</strong> $\varepsilon$, aussi petite qu’il veut (« je veux $f(x)$ à moins de $0{,}001$ de $l$ »). Toi, tu dois répondre par une <strong>zone</strong> autour de $x_0$, de rayon $\alpha$, où cette promesse est tenue pour tous les $x$ (sauf $x_0$ lui-même).</p>
<p>Si tu gagnes à chaque fois, quelle que soit la tolérance, alors $l$ est la limite. Ta zone peut rétrécir quand la tolérance rétrécit, mais tu dois l’annoncer <strong>avant</strong> de connaître le $x$ testé : c’est pour cela que $\alpha$ ne dépend pas de $x$.</p>
<p>Et ce qui se passe exactement en $x_0$ ne compte pas : on regarde où la fonction <em>va</em>, pas où elle <em>est</em>.</p>`,
R`<p>Picture a game: your friend sets a <strong>tolerance</strong> $\varepsilon$, as small as they like (“I want $f(x)$ within $0.001$ of $l$”). You must answer with a <strong>zone</strong> around $x_0$, of radius $\alpha$, where that promise holds for every $x$ (except $x_0$ itself).</p>
<p>If you win every time, whatever the tolerance, then $l$ is the limit. Your zone may shrink as the tolerance shrinks, but you must announce it <strong>before</strong> you know which $x$ will be tested: that is why $\alpha$ does not depend on $x$.</p>
<p>And what happens exactly at $x_0$ doesn’t count: we look at where the function is <em>heading</em>, not where it <em>is</em>.</p>`,
R`<p>تخيل لعبة: صديقك يحدد <strong>هامش خطأ</strong> $\varepsilon$ صغيرا كما يشاء («أريد $f(x)$ على بعد أقل من $0{,}001$ من $l$»). وعليك أن تجيبه بـ<strong>منطقة</strong> حول $x_0$ شعاعها $\alpha$ يتحقق فيها هذا الوعد لكل $x$ (ما عدا $x_0$ نفسه).</p>
<p>إذا ربحت في كل مرة، مهما كان الهامش، فإن $l$ هي النهاية. يمكن لمنطقتك أن تضيق كلما ضاق الهامش، لكن عليك أن تعلن عنها <strong>قبل</strong> أن تعرف قيمة $x$ التي ستختبر: لهذا لا يتعلق $\alpha$ بـ $x$.</p>
<p>وما يقع بالضبط في $x_0$ لا يحسب: ننظر إلى أين <em>تتجه</em> الدالة، لا إلى أين <em>توجد</em>.</p>`),
    stages: {
      understand: [
        { id: 'k1-u1', difficulty: 1, skill: L('Lire la définition', 'Reading the definition', 'قراءة التعريف'),
          stem: L(R`Laquelle de ces phrases traduit $\lim\limits_{x\to x_0}f(x)=l$ ?`, R`Which sentence means $\lim\limits_{x\to x_0}f(x)=l$?`, R`أي جملة تعني $\lim\limits_{x\to x_0}f(x)=l$؟`),
          options: [
            ok(same(R`$(\forall\varepsilon>0)(\exists\alpha>0)(\forall x\in D_f)\ 0<|x-x_0|<\alpha\Rightarrow|f(x)-l|<\varepsilon$`)),
            no(same(R`$(\exists\alpha>0)(\forall\varepsilon>0)(\forall x\in D_f)\ 0<|x-x_0|<\alpha\Rightarrow|f(x)-l|<\varepsilon$`),
              L(R`Un seul $\alpha$ pour tous les $\varepsilon$ : alors $|f(x)-l|$ est plus petit que tout $\varepsilon>0$, donc $f(x)=l$ partout près de $x_0$. C’est bien plus fort qu’une limite.`, R`One $\alpha$ for every $\varepsilon$: then $|f(x)-l|$ is smaller than every $\varepsilon>0$, so $f(x)=l$ everywhere near $x_0$. That is much stronger than a limit.`, R`$\alpha$ واحد لكل $\varepsilon$: إذن $|f(x)-l|$ أصغر من كل $\varepsilon>0$، أي $f(x)=l$ قرب $x_0$. هذا أقوى بكثير من نهاية.`), 'quantifier-order'),
            no(same(R`$(\forall\varepsilon>0)(\exists\alpha>0)(\forall x\in D_f)\ |f(x)-l|<\varepsilon\Rightarrow 0<|x-x_0|<\alpha$`),
              L('L’implication est renversée : la proximité de $x$ à $x_0$ doit entraîner la proximité de $f(x)$ à $l$, pas l’inverse.', 'The implication is reversed: $x$ being close to $x_0$ must force $f(x)$ to be close to $l$, not the other way round.', 'الاستلزام معكوس: قرب $x$ من $x_0$ هو الذي يجب أن يفرض قرب $f(x)$ من $l$، وليس العكس.'), 'proof-logic'),
            no(same(R`$(\forall\varepsilon>0)(\exists x\in D_f)\ |f(x)-l|<\varepsilon$`),
              L(R`Trouver un $x$ qui marche ne suffit pas, et rien ne dit qu’il est proche de $x_0$ : il faut que <em>tous</em> les $x$ assez proches de $x_0$ conviennent.`, R`Finding one $x$ that works is not enough, and nothing says it is near $x_0$: <em>every</em> $x$ close enough to $x_0$ must work.`, R`إيجاد $x$ واحد لا يكفي، ولا شيء يضمن أنه قريب من $x_0$: يجب أن يصلح <em>كل</em> $x$ قريب بما يكفي من $x_0$.`), 'quantifier-order')
          ], answer: 0,
          explanation: L(R`« Pour toute tolérance $\varepsilon$, il existe une zone $\alpha$ » : $\forall\varepsilon$ puis $\exists\alpha$, puis tous les $x$ de la zone privée de $x_0$.`, R`“For every tolerance $\varepsilon$ there is a zone $\alpha$”: $\forall\varepsilon$, then $\exists\alpha$, then every $x$ in the zone except $x_0$.`, R`«لكل هامش $\varepsilon$ توجد منطقة $\alpha$»: $\forall\varepsilon$ ثم $\exists\alpha$ ثم كل $x$ من المنطقة باستثناء $x_0$.`) },
        { id: 'k1-u2', difficulty: 2, skill: L('Choisir $\\alpha$ à partir d’une majoration', 'Choosing $\\alpha$ from a bound', 'اختيار $\\alpha$ انطلاقا من تكبير'),
          stem: L(R`On sait que $\left|\frac{2x+1}{x+1}-\frac32\right|\le\frac12|x-1|$ pour tout $x\in\,]0;2[$. Pour $\varepsilon=0{,}1$, quelle valeur de $\alpha$ cette majoration garantit-elle ?`, R`We know $\left|\frac{2x+1}{x+1}-\frac32\right|\le\frac12|x-1|$ for all $x\in\,]0;2[$. For $\varepsilon=0.1$, which value of $\alpha$ does this bound guarantee?`, R`نعلم أن $\left|\frac{2x+1}{x+1}-\frac32\right|\le\frac12|x-1|$ لكل $x\in\,]0;2[$. من أجل $\varepsilon=0{,}1$، ما قيمة $\alpha$ التي يضمنها هذا التكبير؟`),
          options: [
            ok(L(R`$\alpha=0{,}2$`, R`$\alpha=0.2$`, R`$\alpha=0{,}2$`)),
            no(L(R`$\alpha=0{,}4$`, R`$\alpha=0.4$`, R`$\alpha=0{,}4$`), L(R`Avec $|x-1|<0{,}4$ la majoration donne seulement $|f(x)-\frac32|<0{,}2$, pas $0{,}1$.`, R`With $|x-1|<0.4$ the bound only gives $|f(x)-\frac32|<0.2$, not $0.1$.`, R`مع $|x-1|<0{,}4$ لا يعطي التكبير إلا $|f(x)-\frac32|<0{,}2$، وليس $0{,}1$.`), 'algebra'),
            no(same(R`$\alpha=2$`), L(R`Pour $|x-1|<2$, $x$ peut sortir de $]0;2[$, où la majoration n’est pas prouvée (et $x=-1$ n’est même pas dans $D_f$).`, R`For $|x-1|<2$, $x$ can leave $]0;2[$, where the bound is not proved (and $x=-1$ is not even in $D_f$).`, R`من أجل $|x-1|<2$ يمكن أن يخرج $x$ من $]0;2[$ حيث التكبير غير مبرهن (و$x=-1$ ليس حتى في $D_f$).`), 'bound-validity'),
            no(same(R`$\alpha=|x-1|$`), L(R`$\alpha$ doit être un nombre fixé avant de choisir $x$ ; il ne peut pas dépendre de $x$.`, R`$\alpha$ must be a number fixed before $x$ is chosen; it cannot depend on $x$.`, R`يجب أن يكون $\alpha$ عددا مثبتا قبل اختيار $x$، ولا يمكن أن يتعلق بـ $x$.`), 'alpha-depends')
          ], answer: 0,
          explanation: L(R`Il faut $\frac12|x-1|<0{,}1$, soit $|x-1|<0{,}2$, et rester dans $]0;2[$ : $\alpha=\min(1;0{,}2)=0{,}2$. Tout $\alpha$ plus petit marche aussi ; un $\alpha$ plus grand n’est pas garanti.`, R`We need $\frac12|x-1|<0.1$, i.e. $|x-1|<0.2$, and to stay in $]0;2[$: $\alpha=\min(1,0.2)=0.2$. Any smaller $\alpha$ also works; a larger one is not guaranteed.`, R`يلزم $\frac12|x-1|<0{,}1$ أي $|x-1|<0{,}2$، مع البقاء في $]0;2[$: $\alpha=\min(1;0{,}2)=0{,}2$. كل $\alpha$ أصغر يصلح أيضا؛ أما الأكبر فغير مضمون.`) },
        { id: 'k1-u3', difficulty: 1, skill: L('Limite et valeur', 'Limit and value', 'النهاية والقيمة'),
          stem: L(R`$g(x)=x+1$ pour $x\neq2$ et $g(2)=7$. Que vaut $\lim\limits_{x\to2}g(x)$ ?`, R`$g(x)=x+1$ for $x\neq2$ and $g(2)=7$. What is $\lim\limits_{x\to2}g(x)$?`, R`$g(x)=x+1$ من أجل $x\neq2$ و$g(2)=7$. ما هي $\lim\limits_{x\to2}g(x)$؟`),
          options: [
            ok(same('$3$')),
            no(same('$7$'), L(R`La définition ne regarde que $0<|x-2|<\alpha$ : la valeur $g(2)$ n’intervient pas.`, R`The definition only looks at $0<|x-2|<\alpha$: the value $g(2)$ plays no part.`, R`التعريف لا ينظر إلا إلى $0<|x-2|<\alpha$: القيمة $g(2)$ لا تتدخل.`), 'limit-vs-value'),
            no(L('$3$ et $7$', '$3$ and $7$', '$3$ و$7$'), L('Une limite, quand elle existe, est unique.', 'A limit, when it exists, is unique.', 'النهاية، إذا وجدت، وحيدة.'), 'uniqueness'),
            no(L('Elle n’existe pas', 'It does not exist', 'غير موجودة'), L(R`Pour $x\neq2$, $|g(x)-3|=|x-2|$ : avec $\alpha=\varepsilon$ la définition est vérifiée.`, R`For $x\neq2$, $|g(x)-3|=|x-2|$: with $\alpha=\varepsilon$ the definition holds.`, R`من أجل $x\neq2$ لدينا $|g(x)-3|=|x-2|$: بأخذ $\alpha=\varepsilon$ يتحقق التعريف.`), 'uniqueness')
          ], answer: 0,
          explanation: L(R`Près de $2$ (sans $2$), $g(x)=x+1\to3$. La limite vaut $3$ ; elle diffère de $g(2)=7$ : on verra que $g$ n’est donc pas continue en $2$.`, R`Near $2$ (without $2$), $g(x)=x+1\to3$. The limit is $3$; it differs from $g(2)=7$: we will see that $g$ is therefore not continuous at $2$.`, R`قرب $2$ (دون $2$) لدينا $g(x)=x+1\to3$. النهاية هي $3$، وتختلف عن $g(2)=7$: سنرى أن $g$ إذن غير متصلة في $2$.`) }
      ],
      apply: [
        { id: 'k1-a1', difficulty: 2, skill: L('Prouver une limite affine', 'Proving an affine limit', 'البرهان على نهاية دالة تآلفية'),
          stem: L(R`Pour prouver $\lim\limits_{x\to2}(3x-1)=5$, quel $\alpha$ convient pour tout $\varepsilon>0$ ?`, R`To prove $\lim\limits_{x\to2}(3x-1)=5$, which $\alpha$ works for every $\varepsilon>0$?`, R`للبرهان على $\lim\limits_{x\to2}(3x-1)=5$، أي $\alpha$ يصلح لكل $\varepsilon>0$؟`),
          options: [
            ok(same(R`$\alpha=\frac{\varepsilon}{3}$`)),
            no(same(R`$\alpha=3\varepsilon$`), L(R`Alors $|3x-1-5|=3|x-2|<9\varepsilon$ : trop grand.`, R`Then $|3x-1-5|=3|x-2|<9\varepsilon$: too large.`, R`إذن $|3x-1-5|=3|x-2|<9\varepsilon$: كبير جدا.`), 'algebra'),
            no(same(R`$\alpha=\varepsilon$`), L(R`On obtient seulement $3|x-2|<3\varepsilon$.`, R`That only gives $3|x-2|<3\varepsilon$.`, R`لا نحصل إلا على $3|x-2|<3\varepsilon$.`), 'algebra'),
            no(same(R`$\alpha=\frac{\varepsilon}{|x+1|}$`), L(R`$\alpha$ ne peut pas contenir $x$.`, R`$\alpha$ cannot contain $x$.`, R`لا يمكن أن يحتوي $\alpha$ على $x$.`), 'alpha-depends')
          ], answer: 0,
          explanation: L(R`$|(3x-1)-5|=3|x-2|$. Si $0<|x-2|<\frac{\varepsilon}{3}$, alors $3|x-2|<\varepsilon$.`, R`$|(3x-1)-5|=3|x-2|$. If $0<|x-2|<\frac{\varepsilon}{3}$, then $3|x-2|<\varepsilon$.`, R`$|(3x-1)-5|=3|x-2|$. إذا كان $0<|x-2|<\frac{\varepsilon}{3}$ فإن $3|x-2|<\varepsilon$.`) },
        { id: 'k1-a2', difficulty: 3, skill: L('Majorer un facteur gênant', 'Bounding an awkward factor', 'تكبير عامل مزعج'),
          stem: L(R`Pour prouver $\lim\limits_{x\to3}x^2=9$, on écrit $|x^2-9|=|x-3|\,|x+3|$. Quel $\alpha$ est justifié pour tout $\varepsilon>0$ ?`, R`To prove $\lim\limits_{x\to3}x^2=9$, write $|x^2-9|=|x-3|\,|x+3|$. Which $\alpha$ is justified for every $\varepsilon>0$?`, R`للبرهان على $\lim\limits_{x\to3}x^2=9$ نكتب $|x^2-9|=|x-3|\,|x+3|$. أي $\alpha$ مبرر لكل $\varepsilon>0$؟`),
          options: [
            ok(same(R`$\alpha=\min\left(1,\frac{\varepsilon}{7}\right)$`)),
            no(same(R`$\alpha=\frac{\varepsilon}{6}$`), L(R`$|x+3|$ vaut $6$ en $x=3$ mais dépasse $6$ juste à droite. Contre-exemple : $\varepsilon=6$, $\alpha=1$, $x=3{,}9$ donne $|x^2-9|=6{,}21>6$.`, R`$|x+3|$ equals $6$ at $x=3$ but exceeds $6$ just to the right. Counterexample: $\varepsilon=6$, $\alpha=1$, $x=3.9$ gives $|x^2-9|=6.21>6$.`, R`$|x+3|$ يساوي $6$ في $x=3$ لكنه يتجاوز $6$ على اليمين مباشرة. مثال مضاد: $\varepsilon=6$، $\alpha=1$، $x=3{,}9$ يعطي $|x^2-9|=6{,}21>6$.`), 'bound-validity'),
            no(same(R`$\alpha=\frac{\varepsilon}{|x+3|}$`), L(R`$\alpha$ dépend de $x$ : interdit.`, R`$\alpha$ depends on $x$: not allowed.`, R`$\alpha$ يتعلق بـ $x$: غير مسموح.`), 'alpha-depends'),
            no(same(R`$\alpha=\min(1,7\varepsilon)$`), L(R`Il faut diviser par la borne $7$ de $|x+3|$, pas multiplier : on obtiendrait $|x^2-9|<49\varepsilon$.`, R`You divide by the bound $7$ of $|x+3|$, not multiply: you would get $|x^2-9|<49\varepsilon$.`, R`يجب القسمة على الحد $7$ لـ $|x+3|$ لا الضرب: سنحصل على $|x^2-9|<49\varepsilon$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`Si $|x-3|<1$, alors $2< x<4$ et $|x+3|<7$. Donc si $0<|x-3|<\min(1,\frac{\varepsilon}{7})$ : $|x^2-9|<7\cdot\frac{\varepsilon}{7}=\varepsilon$.`, R`If $|x-3|<1$, then $2< x<4$ and $|x+3|<7$. So if $0<|x-3|<\min(1,\frac{\varepsilon}{7})$: $|x^2-9|<7\cdot\frac{\varepsilon}{7}=\varepsilon$.`, R`إذا كان $|x-3|<1$ فإن $2< x<4$ و$|x+3|<7$. إذن إذا كان $0<|x-3|<\min(1,\frac{\varepsilon}{7})$ فإن $|x^2-9|<7\cdot\frac{\varepsilon}{7}=\varepsilon$.`) }
      ],
      mastery: [
        { id: 'k1-m1', difficulty: 3, skill: L('Nier la définition', 'Negating the definition', 'نفي التعريف'),
          stem: L(R`Laquelle traduit « $f$ ne tend pas vers $l$ en $x_0$ » ?`, R`Which one means “$f$ does not tend to $l$ at $x_0$”?`, R`أي عبارة تعني «$f$ لا تؤول إلى $l$ في $x_0$»؟`),
          options: [
            ok(L(R`$(\exists\varepsilon>0)(\forall\alpha>0)(\exists x\in D_f)\ 0<|x-x_0|<\alpha\ \text{et}\ |f(x)-l|\ge\varepsilon$`, R`$(\exists\varepsilon>0)(\forall\alpha>0)(\exists x\in D_f)\ 0<|x-x_0|<\alpha\ \text{and}\ |f(x)-l|\ge\varepsilon$`, R`$(\exists\varepsilon>0)(\forall\alpha>0)(\exists x\in D_f)\ 0<|x-x_0|<\alpha\ \wedge\ |f(x)-l|\ge\varepsilon$`)),
            no(same(R`$(\forall\varepsilon>0)(\exists\alpha>0)(\forall x\in D_f)\ 0<|x-x_0|<\alpha\Rightarrow|f(x)-l|\ge\varepsilon$`), L('On a seulement nié la fin : chaque quantificateur doit être échangé ($\\forall\\leftrightarrow\\exists$).', 'Only the end was negated: every quantifier must be swapped ($\\forall\\leftrightarrow\\exists$).', 'نفينا النهاية فقط: يجب تبديل كل مكمم ($\\forall\\leftrightarrow\\exists$).'), 'quantifier-order'),
            no(same(R`$(\exists\varepsilon>0)(\forall\alpha>0)(\forall x\in D_f)\ 0<|x-x_0|<\alpha\Rightarrow|f(x)-l|\ge\varepsilon$`), L(R`« Pour tout $x$ » doit devenir « il existe $x$ » : un seul $x$ mauvais dans chaque zone suffit.`, R`“For every $x$” must become “there is an $x$”: one bad $x$ in each zone is enough.`, R`«لكل $x$» يجب أن تصبح «يوجد $x$»: يكفي $x$ واحد سيئ في كل منطقة.`), 'quantifier-order'),
            no(same(R`$(\exists\varepsilon>0)(\forall\alpha>0)(\exists x\in D_f)\ 0<|x-x_0|<\alpha\Rightarrow|f(x)-l|\ge\varepsilon$`), L(R`La négation de « $A\Rightarrow B$ » est « $A$ et non $B$ », pas « $A\Rightarrow$ non $B$ ».`, R`The negation of “$A\Rightarrow B$” is “$A$ and not $B$”, not “$A\Rightarrow$ not $B$”.`, R`نفي «$A\Rightarrow B$» هو «$A$ و ليس $B$»، وليس «$A\Rightarrow$ ليس $B$».`), 'proof-logic')
          ], answer: 0,
          explanation: L(R`On échange tous les quantificateurs et on nie l’implication : il existe une tolérance pour laquelle, aussi petite que soit la zone, on y trouve un $x$ dont l’image est loin de $l$.`, R`Swap every quantifier and negate the implication: there is a tolerance for which, however small the zone, it contains an $x$ whose image is far from $l$.`, R`نبدل كل المكممات وننفي الاستلزام: يوجد هامش بحيث، مهما صغرت المنطقة، نجد فيها $x$ صورته بعيدة عن $l$.`) },
        { id: 'k1-m2', difficulty: 3, skill: L('Démontrer l’unicité', 'Proving uniqueness', 'البرهان على الوحدانية'),
          stem: L(R`Pour prouver l’unicité de la limite, on suppose que $f$ tend vers $l$ et vers $l'$ avec $l< l'$. Quel choix de $\varepsilon$ mène à une contradiction ?`, R`To prove the limit is unique, assume $f$ tends to $l$ and to $l'$ with $l< l'$. Which choice of $\varepsilon$ leads to a contradiction?`, R`للبرهان على وحدانية النهاية، نفترض أن $f$ تؤول إلى $l$ وإلى $l'$ مع $l< l'$. أي اختيار لـ $\varepsilon$ يؤدي إلى تناقض؟`),
          options: [
            ok(same(R`$\varepsilon=\frac{l'-l}{2}$`)),
            no(same(R`$\varepsilon=l'-l$`), L(R`Les intervalles $]l-\varepsilon,l+\varepsilon[$ et $]l'-\varepsilon,l'+\varepsilon[$ se chevauchent alors : $f(x)$ peut être dans les deux, pas de contradiction.`, R`The intervals $]l-\varepsilon,l+\varepsilon[$ and $]l'-\varepsilon,l'+\varepsilon[$ then overlap: $f(x)$ can lie in both, no contradiction.`, R`المجالان $]l-\varepsilon,l+\varepsilon[$ و$]l'-\varepsilon,l'+\varepsilon[$ يتقاطعان حينئذ: يمكن أن يوجد $f(x)$ في كليهما، فلا تناقض.`), 'proof-logic'),
            no(same(R`$\varepsilon=2(l'-l)$`), L('Encore plus de chevauchement : aucune contradiction.', 'Even more overlap: no contradiction.', 'تقاطع أكبر: لا تناقض.'), 'proof-logic'),
            no(same(R`$\varepsilon=0$`), L(R`La définition n’utilise que des $\varepsilon>0$.`, R`The definition only uses $\varepsilon>0$.`, R`التعريف لا يستعمل إلا $\varepsilon>0$.`), 'quantifier-order')
          ], answer: 0,
          explanation: L(R`Avec $\varepsilon=\frac{l'-l}{2}$, pour $x$ assez proche de $x_0$ on aurait $f(x)<\frac{l+l'}{2}$ et $f(x)>\frac{l+l'}{2}$ à la fois : impossible.`, R`With $\varepsilon=\frac{l'-l}{2}$, for $x$ close enough to $x_0$ we would have both $f(x)<\frac{l+l'}{2}$ and $f(x)>\frac{l+l'}{2}$: impossible.`, R`مع $\varepsilon=\frac{l'-l}{2}$، من أجل $x$ قريب بما يكفي من $x_0$ سيكون $f(x)<\frac{l+l'}{2}$ و$f(x)>\frac{l+l'}{2}$ في آن واحد: مستحيل.`) }
      ]
    }
  };

  /* ───────── k2 · Limites usuelles ───────── */
  S.concepts.k2 = {
    sci: L(
R`<p><strong>Fonctions usuelles.</strong> Pour tout polynôme $P$ : $\lim\limits_{x\to x_0}P(x)=P(x_0)$. Pour une fraction rationnelle, $\lim\limits_{x\to x_0}\frac{P(x)}{Q(x)}=\frac{P(x_0)}{Q(x_0)}$ si $Q(x_0)\neq0$. De même $\sin x\to\sin x_0$, $\cos x\to\cos x_0$, $\tan x\to\tan x_0$ si $x_0\neq\frac{\pi}{2}+k\pi$, et $\sqrt{x}\to\sqrt{x_0}$ si $x_0\ge0$.</p>
<p><strong>Trois limites de référence en $0$ :</strong></p>
<p>$$\lim_{x\to0}\frac{\sin x}{x}=1,\qquad \lim_{x\to0}\frac{\tan x}{x}=1,\qquad \lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12 .$$</p>
<p>Conséquences : pour $a\neq0$, $\frac{\sin(ax)}{x}=a\cdot\frac{\sin(ax)}{ax}\to a$ ; $\frac{1-\cos(ax)}{x^2}\to\frac{a^2}{2}$ ; $\frac{1-\cos x}{x}=x\cdot\frac{1-\cos x}{x^2}\to0$.</p>
<p><strong>Opérations.</strong> Si $f\to l$ et $g\to l'$ en $x_0$ : $f+g\to l+l'$, $fg\to ll'$, et si $l'\neq0$ : $\frac1g\to\frac{1}{l'}$ et $\frac{f}{g}\to\frac{l}{l'}$ (le PDF écrit $\frac{1}{l'}$ : coquille).</p>
<p><strong>Forme $\frac00$ :</strong> aucune règle ne donne la réponse. On factorise ($x-x_0$ se simplifie), on multiplie par la quantité conjuguée, ou on fait apparaître une limite de référence.</p>`,
R`<p><strong>Standard functions.</strong> For every polynomial $P$: $\lim\limits_{x\to x_0}P(x)=P(x_0)$. For a rational function, $\lim\limits_{x\to x_0}\frac{P(x)}{Q(x)}=\frac{P(x_0)}{Q(x_0)}$ if $Q(x_0)\neq0$. Likewise $\sin x\to\sin x_0$, $\cos x\to\cos x_0$, $\tan x\to\tan x_0$ if $x_0\neq\frac{\pi}{2}+k\pi$, and $\sqrt{x}\to\sqrt{x_0}$ if $x_0\ge0$.</p>
<p><strong>Three reference limits at $0$:</strong></p>
<p>$$\lim_{x\to0}\frac{\sin x}{x}=1,\qquad \lim_{x\to0}\frac{\tan x}{x}=1,\qquad \lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12 .$$</p>
<p>Consequences: for $a\neq0$, $\frac{\sin(ax)}{x}=a\cdot\frac{\sin(ax)}{ax}\to a$; $\frac{1-\cos(ax)}{x^2}\to\frac{a^2}{2}$; $\frac{1-\cos x}{x}=x\cdot\frac{1-\cos x}{x^2}\to0$.</p>
<p><strong>Limit laws.</strong> If $f\to l$ and $g\to l'$ at $x_0$: $f+g\to l+l'$, $fg\to ll'$, and if $l'\neq0$: $\frac1g\to\frac{1}{l'}$ and $\frac{f}{g}\to\frac{l}{l'}$ (the PDF writes $\frac{1}{l'}$: a typo).</p>
<p><strong>The form $\frac00$:</strong> no rule gives the answer. Factor (so $x-x_0$ cancels), multiply by the conjugate, or bring out a reference limit.</p>`,
R`<p><strong>الدوال الاعتيادية.</strong> لكل حدودية $P$: $\lim\limits_{x\to x_0}P(x)=P(x_0)$. ولكل دالة جذرية $\lim\limits_{x\to x_0}\frac{P(x)}{Q(x)}=\frac{P(x_0)}{Q(x_0)}$ إذا كان $Q(x_0)\neq0$. وكذلك $\sin x\to\sin x_0$ و$\cos x\to\cos x_0$، و$\tan x\to\tan x_0$ إذا كان $x_0\neq\frac{\pi}{2}+k\pi$، و$\sqrt{x}\to\sqrt{x_0}$ إذا كان $x_0\ge0$.</p>
<p><strong>ثلاث نهايات مرجعية في $0$:</strong></p>
<p>$$\lim_{x\to0}\frac{\sin x}{x}=1,\qquad \lim_{x\to0}\frac{\tan x}{x}=1,\qquad \lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12 .$$</p>
<p>نتائج: من أجل $a\neq0$، $\frac{\sin(ax)}{x}=a\cdot\frac{\sin(ax)}{ax}\to a$؛ و$\frac{1-\cos(ax)}{x^2}\to\frac{a^2}{2}$؛ و$\frac{1-\cos x}{x}=x\cdot\frac{1-\cos x}{x^2}\to0$.</p>
<p><strong>العمليات.</strong> إذا كان $f\to l$ و$g\to l'$ في $x_0$ فإن $f+g\to l+l'$ و$fg\to ll'$، وإذا كان $l'\neq0$: $\frac1g\to\frac{1}{l'}$ و$\frac{f}{g}\to\frac{l}{l'}$ (الملف يكتب $\frac{1}{l'}$: خطأ مطبعي).</p>
<p><strong>الشكل $\frac00$:</strong> لا توجد قاعدة تعطي الجواب. نعمل على التعميل (فيختزل $x-x_0$)، أو نضرب في المرافق، أو نظهر نهاية مرجعية.</p>`),
    child: L(
R`<p>Zoome sur la courbe de $\sin$ près de $0$ : plus tu zoomes, plus elle ressemble à la droite $y=x$. C’est ce que dit $\frac{\sin x}{x}\to1$ : près de $0$, $\sin x$ et $x$ sont presque jumeaux.</p>
<p>Pour $\cos$, la courbe ressemble à une petite colline arrondie : $1-\cos x$ ressemble à $\frac{x^2}{2}$. D’où le $\frac12$.</p>
<p>Une forme $\frac00$, c’est comme une course entre deux coureurs qui arrivent tous les deux à zéro : il faut savoir lequel va plus vite, et c’est le calcul qui le dit, pas une règle automatique.</p>`,
R`<p>Zoom in on the graph of $\sin$ near $0$: the more you zoom, the more it looks like the line $y=x$. That is what $\frac{\sin x}{x}\to1$ says: near $0$, $\sin x$ and $x$ are almost twins.</p>
<p>For $\cos$, the curve looks like a small rounded hill: $1-\cos x$ looks like $\frac{x^2}{2}$. Hence the $\frac12$.</p>
<p>A $\frac00$ form is like a race between two runners who both reach zero: you need to know which one is faster, and only the computation tells you, not an automatic rule.</p>`,
R`<p>كبّر منحنى $\sin$ قرب $0$: كلما كبّرت أكثر صار يشبه المستقيم $y=x$. هذا ما تقوله $\frac{\sin x}{x}\to1$: قرب $0$، $\sin x$ و$x$ شبه توأمين.</p>
<p>أما $\cos$ فمنحناها يشبه تلة صغيرة مستديرة: $1-\cos x$ يشبه $\frac{x^2}{2}$. ومن هنا يأتي $\frac12$.</p>
<p>الشكل $\frac00$ يشبه سباقا بين عداءين يصلان معا إلى الصفر: يجب أن نعرف أيهما أسرع، والحساب وحده يخبرنا بذلك، لا قاعدة آلية.</p>`),
    stages: {
      understand: [
        { id: 'k2-u1', difficulty: 1, skill: L(R`Adapter $\frac{\sin x}{x}$`, R`Adapting $\frac{\sin x}{x}$`, R`تكييف $\frac{\sin x}{x}$`),
          stem: same(R`$\lim\limits_{x\to0}\dfrac{\sin(5x)}{x}=\ ?$`),
          options: [
            ok(same('$5$')),
            no(same('$1$'), L(R`$\frac{\sin(5x)}{x}$ n’est pas $\frac{\sin(5x)}{5x}$ : il manque le facteur $5$.`, R`$\frac{\sin(5x)}{x}$ is not $\frac{\sin(5x)}{5x}$: the factor $5$ is missing.`, R`$\frac{\sin(5x)}{x}$ ليس $\frac{\sin(5x)}{5x}$: ينقص العامل $5$.`), 'trig-limit'),
            no(same(R`$\frac15$`), L(R`Facteur inversé : $\frac{\sin(5x)}{x}=5\cdot\frac{\sin(5x)}{5x}$.`, R`Factor inverted: $\frac{\sin(5x)}{x}=5\cdot\frac{\sin(5x)}{5x}$.`, R`عامل مقلوب: $\frac{\sin(5x)}{x}=5\cdot\frac{\sin(5x)}{5x}$.`), 'trig-limit'),
            no(same('$0$'), L(R`Le numérateur tend vers $0$ mais le dénominateur aussi : forme $\frac00$, pas $0$.`, R`The numerator tends to $0$, but so does the denominator: a $\frac00$ form, not $0$.`, R`البسط يؤول إلى $0$ والمقام كذلك: شكل $\frac00$، وليس $0$.`), 'limit-ops')
          ], answer: 0,
          explanation: L(R`$\frac{\sin(5x)}{x}=5\cdot\frac{\sin(5x)}{5x}$ et $5x\to0$, donc la limite vaut $5\times1=5$.`, R`$\frac{\sin(5x)}{x}=5\cdot\frac{\sin(5x)}{5x}$ and $5x\to0$, so the limit is $5\times1=5$.`, R`$\frac{\sin(5x)}{x}=5\cdot\frac{\sin(5x)}{5x}$ و$5x\to0$، إذن النهاية $5\times1=5$.`) },
        { id: 'k2-u2', difficulty: 2, skill: L(R`Puissance de $x$ au dénominateur`, R`Power of $x$ in the denominator`, R`قوة $x$ في المقام`),
          stem: same(R`$\lim\limits_{x\to0}\dfrac{1-\cos x}{x}=\ ?$`),
          options: [
            ok(same('$0$')),
            no(same(R`$\frac12$`), L(R`$\frac12$ est la limite de $\frac{1-\cos x}{x^2}$, avec $x^2$ au dénominateur.`, R`$\frac12$ is the limit of $\frac{1-\cos x}{x^2}$, with $x^2$ in the denominator.`, R`$\frac12$ هي نهاية $\frac{1-\cos x}{x^2}$ حيث $x^2$ في المقام.`), 'trig-limit'),
            no(same('$1$'), L(R`Confusion avec $\frac{\sin x}{x}$.`, R`Confused with $\frac{\sin x}{x}$.`, R`خلط مع $\frac{\sin x}{x}$.`), 'trig-limit'),
            no(L('Elle n’existe pas', 'It does not exist', 'غير موجودة'), L(R`Une forme $\frac00$ n’est pas une absence de limite : il faut lever l’indétermination.`, R`A $\frac00$ form is not a missing limit: the indeterminacy must be resolved.`, R`الشكل $\frac00$ لا يعني غياب النهاية: يجب رفع عدم التحديد.`), 'limit-ops')
          ], answer: 0,
          explanation: L(R`$\frac{1-\cos x}{x}=x\cdot\frac{1-\cos x}{x^2}\to0\times\frac12=0$.`, R`$\frac{1-\cos x}{x}=x\cdot\frac{1-\cos x}{x^2}\to0\times\frac12=0$.`, R`$\frac{1-\cos x}{x}=x\cdot\frac{1-\cos x}{x^2}\to0\times\frac12=0$.`) },
        { id: 'k2-u3', difficulty: 2, skill: L('Règles d’opérations', 'Limit laws', 'قواعد العمليات'),
          stem: L('Quelle affirmation est vraie ?', 'Which statement is true?', 'أي عبارة صحيحة؟'),
          options: [
            ok(L(R`Si $f\to l$ et $g\to l'$ avec $l'\neq0$, alors $\frac{f}{g}\to\frac{l}{l'}$.`, R`If $f\to l$ and $g\to l'$ with $l'\neq0$, then $\frac{f}{g}\to\frac{l}{l'}$.`, R`إذا كان $f\to l$ و$g\to l'$ مع $l'\neq0$ فإن $\frac{f}{g}\to\frac{l}{l'}$.`)),
            no(L(R`Si $f\to l$ et $g\to l'$ avec $l'\neq0$, alors $\frac{f}{g}\to\frac{1}{l'}$.`, R`If $f\to l$ and $g\to l'$ with $l'\neq0$, then $\frac{f}{g}\to\frac{1}{l'}$.`, R`إذا كان $f\to l$ و$g\to l'$ مع $l'\neq0$ فإن $\frac{f}{g}\to\frac{1}{l'}$.`), L(R`C’est la coquille du PDF ; $\frac{1}{l'}$ est la limite de $\frac1g$ seulement. Exemple : $f=2$, $g=1$ donne $\frac fg=2\neq1$.`, R`That is the PDF’s typo; $\frac{1}{l'}$ is the limit of $\frac1g$ only. Example: $f=2$, $g=1$ gives $\frac fg=2\neq1$.`, R`هذا خطأ الملف؛ $\frac{1}{l'}$ هي نهاية $\frac1g$ فقط. مثال: $f=2$ و$g=1$ يعطيان $\frac fg=2\neq1$.`), 'limit-ops'),
            no(L(R`La règle $\frac fg\to\frac{l}{l'}$ marche aussi si $l'=0$.`, R`The rule $\frac fg\to\frac{l}{l'}$ also works if $l'=0$.`, R`القاعدة $\frac fg\to\frac{l}{l'}$ تصلح أيضا إذا كان $l'=0$.`), L(R`Diviser par $0$ n’a pas de sens ; avec $l'=0$ on peut avoir une limite infinie, finie ou aucune.`, R`Dividing by $0$ makes no sense; with $l'=0$ the limit can be infinite, finite or missing.`, R`القسمة على $0$ لا معنى لها؛ مع $l'=0$ قد تكون النهاية لانهائية أو منتهية أو غير موجودة.`), 'limit-ops'),
            no(L(R`Si $f+g$ a une limite en $x_0$, alors $f$ et $g$ en ont une.`, R`If $f+g$ has a limit at $x_0$, then so do $f$ and $g$.`, R`إذا كانت لـ $f+g$ نهاية في $x_0$ فإن لـ $f$ و$g$ نهاية.`), L(R`Contre-exemple : $f(x)=\frac1x$, $g(x)=-\frac1x$ en $0$ : $f+g=0$ a une limite, pas $f$ ni $g$.`, R`Counterexample: $f(x)=\frac1x$, $g(x)=-\frac1x$ at $0$: $f+g=0$ has a limit, $f$ and $g$ don’t.`, R`مثال مضاد: $f(x)=\frac1x$ و$g(x)=-\frac1x$ في $0$: لـ $f+g=0$ نهاية، وليس لـ $f$ ولا لـ $g$.`), 'proof-logic')
          ], answer: 0,
          explanation: L(R`Les règles vont dans un seul sens : limites de $f$ et $g$ connues $\Rightarrow$ limite de l’opération, avec $l'\neq0$ pour un quotient.`, R`The laws only go one way: known limits of $f$ and $g$ $\Rightarrow$ limit of the combination, with $l'\neq0$ for a quotient.`, R`القواعد في اتجاه واحد: نهايتا $f$ و$g$ معروفتان $\Leftarrow$ نهاية العملية، مع $l'\neq0$ للخارج.`) }
      ],
      apply: [
        { id: 'k2-a1', difficulty: 2, skill: L('Quotient de limites trigonométriques', 'Quotient of trigonometric limits', 'خارج نهايات مثلثية'),
          stem: same(R`$\lim\limits_{x\to0}\dfrac{\tan(3x)}{\sin(2x)}=\ ?$`),
          options: [
            ok(same(R`$\frac32$`)),
            no(same(R`$\frac23$`), L('Quotient inversé.', 'Quotient upside down.', 'الخارج مقلوب.'), 'algebra'),
            no(same('$1$'), L(R`On ne peut pas remplacer $\tan(3x)$ et $\sin(2x)$ par $1$ : ce sont $\frac{\tan 3x}{3x}$ et $\frac{\sin 2x}{2x}$ qui tendent vers $1$.`, R`You can’t replace $\tan(3x)$ and $\sin(2x)$ by $1$: it is $\frac{\tan 3x}{3x}$ and $\frac{\sin 2x}{2x}$ that tend to $1$.`, R`لا يمكن تعويض $\tan(3x)$ و$\sin(2x)$ بـ $1$: $\frac{\tan 3x}{3x}$ و$\frac{\sin 2x}{2x}$ هما اللذان يؤولان إلى $1$.`), 'trig-limit'),
            no(same('$6$'), L('Produit au lieu de quotient.', 'Product instead of quotient.', 'جداء بدل الخارج.'), 'algebra')
          ], answer: 0,
          explanation: L(R`$\frac{\tan 3x}{\sin 2x}=\frac{\tan 3x}{3x}\cdot\frac{2x}{\sin 2x}\cdot\frac{3}{2}\to1\cdot1\cdot\frac32=\frac32$.`, R`$\frac{\tan 3x}{\sin 2x}=\frac{\tan 3x}{3x}\cdot\frac{2x}{\sin 2x}\cdot\frac{3}{2}\to1\cdot1\cdot\frac32=\frac32$.`, R`$\frac{\tan 3x}{\sin 2x}=\frac{\tan 3x}{3x}\cdot\frac{2x}{\sin 2x}\cdot\frac{3}{2}\to1\cdot1\cdot\frac32=\frac32$.`) },
        { id: 'k2-a2', difficulty: 2, skill: L(R`Adapter $\frac{1-\cos x}{x^2}$`, R`Adapting $\frac{1-\cos x}{x^2}$`, R`تكييف $\frac{1-\cos x}{x^2}$`),
          stem: same(R`$\lim\limits_{x\to0}\dfrac{1-\cos(4x)}{x^2}=\ ?$`),
          options: [
            ok(same('$8$')),
            no(same('$2$'), L(R`Le facteur est $(4x)^2=16x^2$, pas $4x^2$ : $\frac12\times16=8$.`, R`The factor is $(4x)^2=16x^2$, not $4x^2$: $\frac12\times16=8$.`, R`العامل هو $(4x)^2=16x^2$ وليس $4x^2$: $\frac12\times16=8$.`), 'trig-limit'),
            no(same('$16$'), L(R`Le $\frac12$ de la limite de référence a été oublié.`, R`The $\frac12$ of the reference limit was dropped.`, R`نسي $\frac12$ في النهاية المرجعية.`), 'trig-limit'),
            no(same(R`$\frac12$`), L(R`Ce serait vrai pour $\frac{1-\cos x}{x^2}$, pas avec $4x$ dans le cosinus.`, R`True for $\frac{1-\cos x}{x^2}$, not with $4x$ inside the cosine.`, R`صحيح بالنسبة لـ $\frac{1-\cos x}{x^2}$، لا مع $4x$ داخل جيب التمام.`), 'trig-limit')
          ], answer: 0,
          explanation: L(R`$\frac{1-\cos 4x}{x^2}=16\cdot\frac{1-\cos 4x}{(4x)^2}\to16\cdot\frac12=8$.`, R`$\frac{1-\cos 4x}{x^2}=16\cdot\frac{1-\cos 4x}{(4x)^2}\to16\cdot\frac12=8$.`, R`$\frac{1-\cos 4x}{x^2}=16\cdot\frac{1-\cos 4x}{(4x)^2}\to16\cdot\frac12=8$.`) },
        { id: 'k2-a3', difficulty: 2, skill: L('Lever un $\\frac00$ par factorisation', 'Resolving $\\frac00$ by factoring', 'رفع $\\frac00$ بالتعميل'),
          stem: same(R`$\lim\limits_{x\to1}\dfrac{x^2+x-2}{x^2-1}=\ ?$`),
          options: [
            ok(same(R`$\frac32$`)),
            no(same('$0$'), L(R`Numérateur et dénominateur tendent vers $0$ : la forme $\frac00$ ne vaut pas $0$.`, R`Numerator and denominator both tend to $0$: the form $\frac00$ is not worth $0$.`, R`البسط والمقام يؤولان إلى $0$: الشكل $\frac00$ لا يساوي $0$.`), 'limit-ops'),
            no(same(R`$\frac23$`), L(R`Après simplification on a $\frac{x+2}{x+1}$, pas $\frac{x+1}{x+2}$.`, R`After cancelling we get $\frac{x+2}{x+1}$, not $\frac{x+1}{x+2}$.`, R`بعد الاختزال نحصل على $\frac{x+2}{x+1}$ وليس $\frac{x+1}{x+2}$.`), 'algebra'),
            no(L('Elle n’existe pas', 'It does not exist', 'غير موجودة'), L(R`$x-1$ se simplifie : la limite existe.`, R`$x-1$ cancels: the limit exists.`, R`$x-1$ يختزل: النهاية موجودة.`), 'limit-ops')
          ], answer: 0,
          explanation: L(R`$\frac{(x-1)(x+2)}{(x-1)(x+1)}=\frac{x+2}{x+1}$ pour $x\neq1$, qui tend vers $\frac32$.`, R`$\frac{(x-1)(x+2)}{(x-1)(x+1)}=\frac{x+2}{x+1}$ for $x\neq1$, which tends to $\frac32$.`, R`$\frac{(x-1)(x+2)}{(x-1)(x+1)}=\frac{x+2}{x+1}$ من أجل $x\neq1$، ويؤول إلى $\frac32$.`) }
      ],
      mastery: [
        { id: 'k2-m1', difficulty: 3, skill: L('Diviser par $x$', 'Dividing by $x$', 'القسمة على $x$'),
          stem: same(R`$\lim\limits_{x\to0}\dfrac{x+\tan(2x)}{\sin(3x)}=\ ?$`),
          options: [
            ok(same('$1$')),
            no(same(R`$\frac23$`), L(R`Le terme $x$ du numérateur a été oublié : il compte autant que $\tan 2x$ près de $0$.`, R`The $x$ term in the numerator was dropped: near $0$ it matters as much as $\tan 2x$.`, R`أهمل الحد $x$ في البسط: قرب $0$ له نفس أهمية $\tan 2x$.`), 'algebra'),
            no(same('$2$'), L(R`$\frac{\tan 2x}{x}\to2$ et $\frac{\sin 3x}{x}\to3$, pas $1$.`, R`$\frac{\tan 2x}{x}\to2$ and $\frac{\sin 3x}{x}\to3$, not $1$.`, R`$\frac{\tan 2x}{x}\to2$ و$\frac{\sin 3x}{x}\to3$، وليس $1$.`), 'trig-limit'),
            no(L('Elle n’existe pas', 'It does not exist', 'غير موجودة'), L(R`Forme $\frac00$ qui se lève en divisant par $x$.`, R`A $\frac00$ form resolved by dividing by $x$.`, R`شكل $\frac00$ يرفع بالقسمة على $x$.`), 'limit-ops')
          ], answer: 0,
          explanation: L(R`$\frac{x+\tan 2x}{\sin 3x}=\frac{1+\frac{\tan 2x}{x}}{\frac{\sin 3x}{x}}\to\frac{1+2}{3}=1$.`, R`$\frac{x+\tan 2x}{\sin 3x}=\frac{1+\frac{\tan 2x}{x}}{\frac{\sin 3x}{x}}\to\frac{1+2}{3}=1$.`, R`$\frac{x+\tan 2x}{\sin 3x}=\frac{1+\frac{\tan 2x}{x}}{\frac{\sin 3x}{x}}\to\frac{1+2}{3}=1$.`) },
        { id: 'k2-m2', difficulty: 3, skill: L('Combiner deux limites de référence', 'Combining two reference limits', 'الجمع بين نهايتين مرجعيتين'),
          stem: same(R`$\lim\limits_{x\to0}\dfrac{x\sin x}{\cos x-1}=\ ?$`),
          options: [
            ok(same('$-2$')),
            no(same('$2$'), L(R`Attention au signe : $\cos x-1=-(1-\cos x)$.`, R`Watch the sign: $\cos x-1=-(1-\cos x)$.`, R`انتبه للإشارة: $\cos x-1=-(1-\cos x)$.`), 'algebra'),
            no(same(R`$-\frac12$`), L(R`On divise par $\frac12$, on ne multiplie pas : $\frac{1}{1/2}=2$.`, R`You divide by $\frac12$, not multiply: $\frac{1}{1/2}=2$.`, R`نقسم على $\frac12$ ولا نضرب: $\frac{1}{1/2}=2$.`), 'algebra'),
            no(same('$0$'), L(R`Numérateur et dénominateur sont tous deux d’ordre $x^2$ : le quotient ne tend pas vers $0$.`, R`Numerator and denominator are both of order $x^2$: the quotient does not tend to $0$.`, R`البسط والمقام كلاهما من رتبة $x^2$: الخارج لا يؤول إلى $0$.`), 'limit-ops')
          ], answer: 0,
          explanation: L(R`On divise haut et bas par $x^2$ : $\frac{x\sin x}{\cos x-1}=-\frac{\frac{\sin x}{x}}{\frac{1-\cos x}{x^2}}\to-\frac{1}{1/2}=-2$.`, R`Divide top and bottom by $x^2$: $\frac{x\sin x}{\cos x-1}=-\frac{\frac{\sin x}{x}}{\frac{1-\cos x}{x^2}}\to-\frac{1}{1/2}=-2$.`, R`نقسم البسط والمقام على $x^2$: $\frac{x\sin x}{\cos x-1}=-\frac{\frac{\sin x}{x}}{\frac{1-\cos x}{x^2}}\to-\frac{1}{1/2}=-2$.`) }
      ]
    }
  };

  /* ───────── k3 · Continuité en un point ───────── */
  S.concepts.k3 = {
    sci: L(
R`<p><strong>Définition.</strong> Soit $f$ définie sur un intervalle ouvert contenant $x_0$. $f$ est <strong>continue en $x_0$</strong> si $\lim\limits_{x\to x_0}f(x)=f(x_0)$, c’est-à-dire :</p>
<p>$$(\forall\varepsilon>0)(\exists\alpha>0)(\forall x\in D_f)\quad |x-x_0|<\alpha\Rightarrow|f(x)-f(x_0)|<\varepsilon .$$</p>
<p>Trois conditions à vérifier, dans l’ordre : $f(x_0)$ existe ; $\lim\limits_{x\to x_0}f(x)$ existe et est finie ; les deux sont égales. Si la limite n’existe pas, est infinie ou diffère de $f(x_0)$, $f$ est <strong>discontinue</strong> en $x_0$.</p>
<p><strong>Fonctions continues usuelles :</strong> polynômes, fractions rationnelles, $\sin$, $\cos$, $\tan$ et $\sqrt{\ }$ sont continues en tout point de leur domaine (d’après les limites usuelles).</p>
<p><strong>Exemples du cours.</strong> $f(x)=\frac{-2x^2-x+1}{x+1}$, $f(-1)=1$ : comme $-2x^2-x+1=-(2x-1)(x+1)$, $\lim\limits_{x\to-1}f(x)=3\neq1$, donc $f$ est discontinue en $-1$. $g(x)=\frac{x+\tan 2x}{\sin 3x}$, $g(0)=1$ : la limite vaut $\frac{1+2}{3}=1=g(0)$, donc $g$ est continue en $0$.</p>
<p><strong>Intuition ≠ preuve :</strong> « tracer sans lever le crayon » aide à visualiser, mais seule l’égalité limite = valeur prouve la continuité.</p>`,
R`<p><strong>Definition.</strong> Let $f$ be defined on an open interval containing $x_0$. $f$ is <strong>continuous at $x_0$</strong> if $\lim\limits_{x\to x_0}f(x)=f(x_0)$, that is:</p>
<p>$$(\forall\varepsilon>0)(\exists\alpha>0)(\forall x\in D_f)\quad |x-x_0|<\alpha\Rightarrow|f(x)-f(x_0)|<\varepsilon .$$</p>
<p>Three conditions to check, in order: $f(x_0)$ exists; $\lim\limits_{x\to x_0}f(x)$ exists and is finite; the two are equal. If the limit doesn’t exist, is infinite or differs from $f(x_0)$, $f$ is <strong>discontinuous</strong> at $x_0$.</p>
<p><strong>Standard continuous functions:</strong> polynomials, rational functions, $\sin$, $\cos$, $\tan$ and $\sqrt{\ }$ are continuous at every point of their domain (from the standard limits).</p>
<p><strong>Examples from the course.</strong> $f(x)=\frac{-2x^2-x+1}{x+1}$, $f(-1)=1$: since $-2x^2-x+1=-(2x-1)(x+1)$, $\lim\limits_{x\to-1}f(x)=3\neq1$, so $f$ is discontinuous at $-1$. $g(x)=\frac{x+\tan 2x}{\sin 3x}$, $g(0)=1$: the limit is $\frac{1+2}{3}=1=g(0)$, so $g$ is continuous at $0$.</p>
<p><strong>Intuition ≠ proof:</strong> “drawing without lifting the pencil” helps to picture it, but only the equality limit = value proves continuity.</p>`,
R`<p><strong>تعريف.</strong> لتكن $f$ معرفة على مجال مفتوح يحتوي على $x_0$. نقول إن $f$ <strong>متصلة في $x_0$</strong> إذا كان $\lim\limits_{x\to x_0}f(x)=f(x_0)$، أي:</p>
<p>$$(\forall\varepsilon>0)(\exists\alpha>0)(\forall x\in D_f)\quad |x-x_0|<\alpha\Rightarrow|f(x)-f(x_0)|<\varepsilon .$$</p>
<p>ثلاثة شروط نتحقق منها بالترتيب: $f(x_0)$ موجودة؛ $\lim\limits_{x\to x_0}f(x)$ موجودة ومنتهية؛ وهما متساويتان. إذا كانت النهاية غير موجودة أو لانهائية أو مختلفة عن $f(x_0)$ فإن $f$ <strong>غير متصلة</strong> في $x_0$.</p>
<p><strong>دوال متصلة اعتيادية:</strong> الحدوديات والدوال الجذرية و$\sin$ و$\cos$ و$\tan$ و$\sqrt{\ }$ متصلة في كل نقطة من مجموعة تعريفها (حسب النهايات الاعتيادية).</p>
<p><strong>أمثلة الدرس.</strong> $f(x)=\frac{-2x^2-x+1}{x+1}$ و$f(-1)=1$: بما أن $-2x^2-x+1=-(2x-1)(x+1)$ فإن $\lim\limits_{x\to-1}f(x)=3\neq1$، إذن $f$ غير متصلة في $-1$. $g(x)=\frac{x+\tan 2x}{\sin 3x}$ و$g(0)=1$: النهاية هي $\frac{1+2}{3}=1=g(0)$، إذن $g$ متصلة في $0$.</p>
<p><strong>الحدس ليس برهانا:</strong> «الرسم دون رفع القلم» يساعد على التصور، لكن وحدها المساواة نهاية = قيمة تبرهن على الاتصال.</p>`),
    child: L(
R`<p>Tu marches vers une porte en regardant ta carte : la carte te dit où tu vas arriver (c’est la limite). La continuité, c’est quand la porte est <strong>vraiment</strong> là où la carte l’annonçait (c’est la valeur $f(x_0)$).</p>
<p>Trois façons de rater : il n’y a pas de porte du tout ($f(x_0)$ n’existe pas), la carte ne mène nulle part de précis (pas de limite), ou la porte a été déplacée ailleurs (limite $\neq f(x_0)$).</p>`,
R`<p>You walk towards a door while reading your map: the map tells you where you will arrive (that is the limit). Continuity is when the door is <strong>really</strong> where the map said (that is the value $f(x_0)$).</p>
<p>Three ways to fail: there is no door at all ($f(x_0)$ doesn’t exist), the map leads nowhere precise (no limit), or the door has been moved elsewhere (limit $\neq f(x_0)$).</p>`,
R`<p>تمشي نحو باب وأنت تقرأ خريطتك: الخريطة تخبرك أين ستصل (هذه هي النهاية). الاتصال هو أن يكون الباب <strong>فعلا</strong> حيث أشارت الخريطة (هذه هي القيمة $f(x_0)$).</p>
<p>ثلاث حالات للفشل: لا يوجد باب أصلا ($f(x_0)$ غير موجودة)، أو الخريطة لا تقود إلى مكان محدد (لا نهاية)، أو الباب نقل إلى مكان آخر (النهاية $\neq f(x_0)$).</p>`),
    stages: {
      understand: [
        { id: 'k3-u1', difficulty: 1, skill: L('Énoncer la définition', 'Stating the definition', 'صياغة التعريف'),
          stem: L(R`$f$ est définie sur un intervalle ouvert contenant $x_0$. Laquelle de ces conditions équivaut à « $f$ continue en $x_0$ » ?`, R`$f$ is defined on an open interval containing $x_0$. Which condition is equivalent to “$f$ continuous at $x_0$”?`, R`$f$ معرفة على مجال مفتوح يحتوي على $x_0$. أي شرط يكافئ «$f$ متصلة في $x_0$»؟`),
          options: [
            ok(same(R`$\lim\limits_{x\to x_0}f(x)=f(x_0)$`)),
            no(L(R`$f(x_0)$ existe`, R`$f(x_0)$ exists`, R`$f(x_0)$ موجودة`), L(R`Nécessaire mais pas suffisant : $g(x)=x+1$ ($x\neq2$), $g(2)=7$ est définie en $2$ sans y être continue.`, R`Necessary but not sufficient: $g(x)=x+1$ ($x\neq2$), $g(2)=7$ is defined at $2$ but not continuous there.`, R`لازم لكنه غير كاف: $g(x)=x+1$ ($x\neq2$) و$g(2)=7$ معرفة في $2$ دون أن تكون متصلة فيه.`), 'defined-not-continuous'),
            no(L(R`$\lim\limits_{x\to x_0}f(x)$ existe`, R`$\lim\limits_{x\to x_0}f(x)$ exists`, R`$\lim\limits_{x\to x_0}f(x)$ موجودة`), L(R`La limite peut exister et différer de $f(x_0)$ (même exemple : limite $3$, valeur $7$).`, R`The limit can exist and differ from $f(x_0)$ (same example: limit $3$, value $7$).`, R`قد توجد النهاية وتختلف عن $f(x_0)$ (نفس المثال: النهاية $3$ والقيمة $7$).`), 'limit-vs-value'),
            no(L(R`$f$ est dérivable en $x_0$`, R`$f$ is differentiable at $x_0$`, R`$f$ قابلة للاشتقاق في $x_0$`), L(R`Dérivable entraîne continue, mais pas l’inverse : $|x|$ est continue en $0$ sans y être dérivable.`, R`Differentiable implies continuous, not the reverse: $|x|$ is continuous at $0$ without being differentiable there.`, R`قابلية الاشتقاق تستلزم الاتصال والعكس غير صحيح: $|x|$ متصلة في $0$ دون أن تكون قابلة للاشتقاق فيه.`), 'sufficient-necessary')
          ], answer: 0,
          explanation: L(R`La définition contient tout : $f(x_0)$ doit exister, la limite aussi, et elles sont égales.`, R`The definition contains everything: $f(x_0)$ must exist, so must the limit, and they are equal.`, R`التعريف يتضمن كل شيء: يجب أن توجد $f(x_0)$ والنهاية، وأن تتساويا.`) },
        { id: 'k3-u2', difficulty: 2, skill: L('Reconnaître une discontinuité', 'Spotting a discontinuity', 'التعرف على عدم الاتصال'),
          stem: L(R`Laquelle de ces fonctions est <strong>discontinue</strong> en $0$ ?`, R`Which of these functions is <strong>discontinuous</strong> at $0$?`, R`أي هذه الدوال <strong>غير متصلة</strong> في $0$؟`),
          options: [
            ok(L(R`$f(x)=\frac{\sin x}{x}$ si $x\neq0$, $f(0)=0$`, R`$f(x)=\frac{\sin x}{x}$ if $x\neq0$, $f(0)=0$`, R`$f(x)=\frac{\sin x}{x}$ إذا كان $x\neq0$، $f(0)=0$`)),
            no(same(R`$x\mapsto|x|$`), L(R`Un « coin » n’est pas un saut : $|x|\to0=|0|$. $|x|$ est continue en $0$ (elle n’y est pas dérivable).`, R`A “corner” is not a jump: $|x|\to0=|0|$. $|x|$ is continuous at $0$ (it just isn’t differentiable there).`, R`«الزاوية» ليست قفزة: $|x|\to0=|0|$. $|x|$ متصلة في $0$ (لكنها غير قابلة للاشتقاق فيه).`), 'sufficient-necessary'),
            no(L(R`$h(x)=\frac{1-\cos x}{x}$ si $x\neq0$, $h(0)=0$`, R`$h(x)=\frac{1-\cos x}{x}$ if $x\neq0$, $h(0)=0$`, R`$h(x)=\frac{1-\cos x}{x}$ إذا كان $x\neq0$، $h(0)=0$`), L(R`$\frac{1-\cos x}{x}\to0=h(0)$ : $h$ est continue en $0$.`, R`$\frac{1-\cos x}{x}\to0=h(0)$: $h$ is continuous at $0$.`, R`$\frac{1-\cos x}{x}\to0=h(0)$: $h$ متصلة في $0$.`), 'trig-limit'),
            no(same(R`$x\mapsto\sqrt{x}$`), L(R`$D=[0;+\infty[$ et $\sqrt{x}\to0=\sqrt0$ quand $x\to0$ dans $D$ : continue en $0$ (à droite, seul côté qui existe).`, R`$D=[0;+\infty[$ and $\sqrt{x}\to0=\sqrt0$ as $x\to0$ within $D$: continuous at $0$ (on the right, the only side there is).`, R`$D=[0;+\infty[$ و$\sqrt{x}\to0=\sqrt0$ عندما $x\to0$ داخل $D$: متصلة في $0$ (على اليمين، الجهة الوحيدة الموجودة).`), 'endpoint')
          ], answer: 0,
          explanation: L(R`$\frac{\sin x}{x}\to1$ mais $f(0)=0$ : limite $\neq$ valeur. Pour la rendre continue il faudrait poser $f(0)=1$.`, R`$\frac{\sin x}{x}\to1$ but $f(0)=0$: limit $\neq$ value. To make it continuous we would need $f(0)=1$.`, R`$\frac{\sin x}{x}\to1$ لكن $f(0)=0$: النهاية $\neq$ القيمة. لجعلها متصلة يجب وضع $f(0)=1$.`) },
        { id: 'k3-u3', difficulty: 2, skill: L('Exemple du cours', 'Course example', 'مثال الدرس'),
          stem: L(R`$f(x)=\dfrac{-2x^2-x+1}{x+1}$ si $x\neq-1$ et $f(-1)=1$. $f$ est-elle continue en $-1$ ?`, R`$f(x)=\dfrac{-2x^2-x+1}{x+1}$ if $x\neq-1$ and $f(-1)=1$. Is $f$ continuous at $-1$?`, R`$f(x)=\dfrac{-2x^2-x+1}{x+1}$ إذا كان $x\neq-1$ و$f(-1)=1$. هل $f$ متصلة في $-1$؟`),
          options: [
            ok(L(R`Non : $\lim\limits_{x\to-1}f(x)=3\neq1$`, R`No: $\lim\limits_{x\to-1}f(x)=3\neq1$`, R`لا: $\lim\limits_{x\to-1}f(x)=3\neq1$`)),
            no(L(R`Oui : $f(-1)$ est définie`, R`Yes: $f(-1)$ is defined`, R`نعم: $f(-1)$ معرفة`), L('Être définie ne suffit pas ; il faut comparer avec la limite.', 'Being defined is not enough; compare with the limit.', 'كون الدالة معرفة لا يكفي؛ يجب المقارنة مع النهاية.'), 'defined-not-continuous'),
            no(L(R`Non : la limite n’existe pas (forme $\frac00$)`, R`No: the limit doesn’t exist (form $\frac00$)`, R`لا: النهاية غير موجودة (شكل $\frac00$)`), L(R`La forme $\frac00$ se lève : $x+1$ se simplifie et la limite vaut $3$.`, R`The $\frac00$ form resolves: $x+1$ cancels and the limit is $3$.`, R`الشكل $\frac00$ يرفع: $x+1$ يختزل والنهاية $3$.`), 'limit-ops'),
            no(L(R`Oui : la limite vaut $1$`, R`Yes: the limit is $1$`, R`نعم: النهاية تساوي $1$`), L(R`$-(2x-1)\to-(2(-1)-1)=3$, pas $1$.`, R`$-(2x-1)\to-(2(-1)-1)=3$, not $1$.`, R`$-(2x-1)\to-(2(-1)-1)=3$، وليس $1$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$-2x^2-x+1=-(2x-1)(x+1)$, donc $f(x)=-(2x-1)$ pour $x\neq-1$, qui tend vers $3$. Comme $3\neq f(-1)=1$, $f$ est discontinue en $-1$.`, R`$-2x^2-x+1=-(2x-1)(x+1)$, so $f(x)=-(2x-1)$ for $x\neq-1$, which tends to $3$. Since $3\neq f(-1)=1$, $f$ is discontinuous at $-1$.`, R`$-2x^2-x+1=-(2x-1)(x+1)$، إذن $f(x)=-(2x-1)$ من أجل $x\neq-1$، ويؤول إلى $3$. وبما أن $3\neq f(-1)=1$ فإن $f$ غير متصلة في $-1$.`) }
      ],
      apply: [
        { id: 'k3-a1', difficulty: 2, skill: L('Trouver la valeur qui rend continue', 'Finding the value that makes it continuous', 'إيجاد القيمة التي تجعلها متصلة'),
          stem: L(R`$f(x)=\dfrac{\sqrt{x+4}-2}{x}$ si $x\neq0$ et $f(0)=m$. Pour quelle valeur de $m$ la fonction $f$ est-elle continue en $0$ ?`, R`$f(x)=\dfrac{\sqrt{x+4}-2}{x}$ if $x\neq0$ and $f(0)=m$. For which value of $m$ is $f$ continuous at $0$?`, R`$f(x)=\dfrac{\sqrt{x+4}-2}{x}$ إذا كان $x\neq0$ و$f(0)=m$. ما قيمة $m$ التي تجعل $f$ متصلة في $0$؟`),
          options: [
            ok(same(R`$m=\frac14$`)),
            no(same(R`$m=\frac12$`), L(R`Après la quantité conjuguée : $\frac{1}{\sqrt{x+4}+2}\to\frac{1}{2+2}$, pas $\frac12$.`, R`After the conjugate: $\frac{1}{\sqrt{x+4}+2}\to\frac{1}{2+2}$, not $\frac12$.`, R`بعد المرافق: $\frac{1}{\sqrt{x+4}+2}\to\frac{1}{2+2}$، وليس $\frac12$.`), 'algebra'),
            no(same('$m=0$'), L(R`Forme $\frac00$ : ce n’est pas $0$.`, R`A $\frac00$ form: not $0$.`, R`شكل $\frac00$: ليس $0$.`), 'limit-ops'),
            no(same('$m=4$'), L('Résultat inversé.', 'Result inverted.', 'النتيجة مقلوبة.'), 'algebra')
          ], answer: 0,
          explanation: L(R`$\frac{\sqrt{x+4}-2}{x}=\frac{(x+4)-4}{x(\sqrt{x+4}+2)}=\frac{1}{\sqrt{x+4}+2}\to\frac14$. Il faut $m=\frac14$.`, R`$\frac{\sqrt{x+4}-2}{x}=\frac{(x+4)-4}{x(\sqrt{x+4}+2)}=\frac{1}{\sqrt{x+4}+2}\to\frac14$. We need $m=\frac14$.`, R`$\frac{\sqrt{x+4}-2}{x}=\frac{(x+4)-4}{x(\sqrt{x+4}+2)}=\frac{1}{\sqrt{x+4}+2}\to\frac14$. يلزم $m=\frac14$.`) },
        { id: 'k3-a2', difficulty: 2, skill: L('Continuité avec limites trigonométriques', 'Continuity with trigonometric limits', 'الاتصال مع نهايات مثلثية'),
          stem: L(R`$g(x)=\dfrac{\sin^2(3x)}{x^2}$ si $x\neq0$ et $g(0)=a$. Pour quelle valeur de $a$ la fonction $g$ est-elle continue en $0$ ?`, R`$g(x)=\dfrac{\sin^2(3x)}{x^2}$ if $x\neq0$ and $g(0)=a$. For which value of $a$ is $g$ continuous at $0$?`, R`$g(x)=\dfrac{\sin^2(3x)}{x^2}$ إذا كان $x\neq0$ و$g(0)=a$. ما قيمة $a$ التي تجعل $g$ متصلة في $0$؟`),
          options: [
            ok(same('$a=9$')),
            no(same('$a=3$'), L(R`$\frac{\sin 3x}{x}\to3$, et le carré donne $9$.`, R`$\frac{\sin 3x}{x}\to3$, and squaring gives $9$.`, R`$\frac{\sin 3x}{x}\to3$، والمربع يعطي $9$.`), 'algebra'),
            no(same('$a=1$'), L(R`Le facteur $3$ dans le sinus a été oublié.`, R`The factor $3$ inside the sine was forgotten.`, R`نسي العامل $3$ داخل الجيب.`), 'trig-limit'),
            no(same('$a=0$'), L(R`$\sin 0=0$ ne donne pas la limite : c’est une forme $\frac00$.`, R`$\sin 0=0$ does not give the limit: it’s a $\frac00$ form.`, R`$\sin 0=0$ لا يعطي النهاية: إنه شكل $\frac00$.`), 'limit-ops')
          ], answer: 0,
          explanation: L(R`$\frac{\sin^2 3x}{x^2}=\left(\frac{\sin 3x}{x}\right)^2\to3^2=9$, donc $a=9$.`, R`$\frac{\sin^2 3x}{x^2}=\left(\frac{\sin 3x}{x}\right)^2\to3^2=9$, so $a=9$.`, R`$\frac{\sin^2 3x}{x^2}=\left(\frac{\sin 3x}{x}\right)^2\to3^2=9$، إذن $a=9$.`) }
      ],
      mastery: [
        { id: 'k3-m1', difficulty: 3, skill: L('Somme continue + discontinue', 'Continuous + discontinuous sum', 'مجموع متصلة وغير متصلة'),
          stem: L(R`$f$ est continue en $x_0$ et $g$ est discontinue en $x_0$. Que peut-on dire de $f+g$ en $x_0$ ?`, R`$f$ is continuous at $x_0$ and $g$ is discontinuous at $x_0$. What can be said about $f+g$ at $x_0$?`, R`$f$ متصلة في $x_0$ و$g$ غير متصلة في $x_0$. ماذا يمكن القول عن $f+g$ في $x_0$؟`),
          options: [
            ok(L(R`Elle est discontinue : sinon $g=(f+g)-f$ serait continue.`, R`It is discontinuous: otherwise $g=(f+g)-f$ would be continuous.`, R`غير متصلة: وإلا لكانت $g=(f+g)-f$ متصلة.`)),
            no(L('On ne peut pas conclure : une discontinuité peut se compenser.', 'No conclusion: a discontinuity can be cancelled out.', 'لا يمكن الاستنتاج: يمكن تعويض عدم الاتصال.'), L(R`Pour compenser, il faudrait $f$ discontinue elle aussi ; ici $f$ est continue et l’argument par l’absurde conclut.`, R`To cancel it, $f$ would have to be discontinuous too; here $f$ is continuous and the contradiction argument settles it.`, R`للتعويض يجب أن تكون $f$ غير متصلة أيضا؛ هنا $f$ متصلة والبرهان بالخلف يحسم.`), 'proof-logic'),
            no(L('Elle est continue, car $f$ l’est.', 'It is continuous, because $f$ is.', 'متصلة لأن $f$ متصلة.'), L(R`Exemple : $f=0$, $g=E$ en $0$ : $f+g=E$ est discontinue.`, R`Example: $f=0$, $g=E$ at $0$: $f+g=E$ is discontinuous.`, R`مثال: $f=0$ و$g=E$ في $0$: $f+g=E$ غير متصلة.`), 'proof-logic'),
            no(L(R`Elle est discontinue seulement si $f(x_0)\neq0$.`, R`It is discontinuous only if $f(x_0)\neq0$.`, R`غير متصلة فقط إذا كان $f(x_0)\neq0$.`), L(R`La valeur $f(x_0)$ ne joue aucun rôle pour une somme (elle compte pour un produit).`, R`The value $f(x_0)$ plays no role for a sum (it does for a product).`, R`القيمة $f(x_0)$ لا دور لها في المجموع (لها دور في الجداء).`), 'proof-logic')
          ], answer: 0,
          explanation: L(R`Raisonnement par l’absurde : si $f+g$ était continue, $g=(f+g)-f$ serait une différence de fonctions continues, donc continue. Contradiction.`, R`Proof by contradiction: if $f+g$ were continuous, $g=(f+g)-f$ would be a difference of continuous functions, hence continuous. Contradiction.`, R`برهان بالخلف: لو كانت $f+g$ متصلة لكانت $g=(f+g)-f$ فرقا لدالتين متصلتين، إذن متصلة. تناقض.`) },
        { id: 'k3-m2', difficulty: 3, skill: L('Produit continue × discontinue', 'Continuous × discontinuous product', 'جداء متصلة وغير متصلة'),
          stem: L(R`$f$ est continue en $x_0$ et $g$ est discontinue en $x_0$. Que peut-on dire de $f\cdot g$ en $x_0$ ?`, R`$f$ is continuous at $x_0$ and $g$ is discontinuous at $x_0$. What can be said about $f\cdot g$ at $x_0$?`, R`$f$ متصلة في $x_0$ و$g$ غير متصلة في $x_0$. ماذا يمكن القول عن $f\cdot g$ في $x_0$؟`),
          options: [
            ok(L(R`Rien en général : $f=0$ donne $fg=0$ continue, $f=1$ donne $fg=g$ discontinue.`, R`Nothing in general: $f=0$ gives $fg=0$, continuous; $f=1$ gives $fg=g$, discontinuous.`, R`لا شيء عموما: $f=0$ تعطي $fg=0$ متصلة، و$f=1$ تعطي $fg=g$ غير متصلة.`)),
            no(L('Elle est toujours discontinue.', 'It is always discontinuous.', 'غير متصلة دائما.'), L(R`Contre-exemple : $f=0$.`, R`Counterexample: $f=0$.`, R`مثال مضاد: $f=0$.`), 'proof-logic'),
            no(L('Elle est toujours continue.', 'It is always continuous.', 'متصلة دائما.'), L(R`Contre-exemple : $f=1$, alors $fg=g$.`, R`Counterexample: $f=1$, then $fg=g$.`, R`مثال مضاد: $f=1$، إذن $fg=g$.`), 'proof-logic'),
            no(L(R`Elle est discontinue si $f(x_0)=0$.`, R`It is discontinuous if $f(x_0)=0$.`, R`غير متصلة إذا كان $f(x_0)=0$.`), L(R`C’est l’inverse : si $f(x_0)\neq0$, $f$ ne s’annule pas près de $x_0$ et $g=\frac{fg}{f}$ forcerait la continuité de $g$ ; donc $fg$ est discontinue quand $f(x_0)\neq0$.`, R`It’s the other way round: if $f(x_0)\neq0$, $f$ doesn’t vanish near $x_0$ and $g=\frac{fg}{f}$ would force $g$ to be continuous; so $fg$ is discontinuous when $f(x_0)\neq0$.`, R`العكس هو الصحيح: إذا كان $f(x_0)\neq0$ فإن $f$ لا تنعدم قرب $x_0$ و$g=\frac{fg}{f}$ ستفرض اتصال $g$؛ إذن $fg$ غير متصلة عندما $f(x_0)\neq0$.`), 'proof-logic')
          ], answer: 0,
          explanation: L(R`Contrairement à la somme, le produit dépend de $f$ : deux contre-exemples montrent qu’on ne peut pas conclure en général.`, R`Unlike the sum, the product depends on $f$: two counterexamples show no general conclusion is possible.`, R`على عكس المجموع، الجداء يتعلق بـ $f$: مثالان مضادان يبينان أنه لا يمكن الاستنتاج عموما.`) }
      ]
    }
  };

  /* ───────── k4 · Continuité à droite / à gauche ───────── */
  S.concepts.k4 = {
    sci: L(
R`<p><strong>Définition.</strong> $f$ est <strong>continue à droite</strong> en $x_0$ si $f$ est définie sur $[x_0,x_0+r[$ et $\lim\limits_{x\to x_0^+}f(x)=f(x_0)$. Elle est <strong>continue à gauche</strong> si elle est définie sur $]x_0-r,x_0]$ et $\lim\limits_{x\to x_0^-}f(x)=f(x_0)$.</p>
<p><strong>Propriété.</strong> $f$ est continue en $x_0$ $\iff$ $f$ est continue à droite <strong>et</strong> à gauche en $x_0$ :</p>
<p>$$\lim_{x\to x_0^-}f(x)=\lim_{x\to x_0^+}f(x)=f(x_0).$$</p>
<p><strong>Usage :</strong> fonctions définies par morceaux. On calcule chaque limite avec la formule du côté concerné, et $f(x_0)$ avec la formule qui contient $x_0$.</p>
<p><strong>Exemples du cours.</strong> $g(x)=x^2+2x$ si $x\le1$, $g(x)=a\frac{\sin(x-1)}{x-1}$ si $x>1$ : à gauche on a $3=g(1)$, à droite $a$ ; donc $g$ est continue en $1$ $\iff a=3$. La partie entière $E$ est continue à droite en tout entier $n$, mais pas à gauche : $\lim\limits_{x\to n^-}E(x)=n-1\neq n$.</p>`,
R`<p><strong>Definition.</strong> $f$ is <strong>right-continuous</strong> at $x_0$ if $f$ is defined on $[x_0,x_0+r[$ and $\lim\limits_{x\to x_0^+}f(x)=f(x_0)$. It is <strong>left-continuous</strong> if it is defined on $]x_0-r,x_0]$ and $\lim\limits_{x\to x_0^-}f(x)=f(x_0)$.</p>
<p><strong>Property.</strong> $f$ is continuous at $x_0$ $\iff$ $f$ is right-continuous <strong>and</strong> left-continuous at $x_0$:</p>
<p>$$\lim_{x\to x_0^-}f(x)=\lim_{x\to x_0^+}f(x)=f(x_0).$$</p>
<p><strong>Use:</strong> piecewise functions. Compute each limit with the formula on that side, and $f(x_0)$ with the formula that contains $x_0$.</p>
<p><strong>Examples from the course.</strong> $g(x)=x^2+2x$ if $x\le1$, $g(x)=a\frac{\sin(x-1)}{x-1}$ if $x>1$: on the left we get $3=g(1)$, on the right $a$; so $g$ is continuous at $1$ $\iff a=3$. The floor function $E$ is right-continuous at every integer $n$ but not left-continuous: $\lim\limits_{x\to n^-}E(x)=n-1\neq n$.</p>`,
R`<p><strong>تعريف.</strong> نقول إن $f$ <strong>متصلة على اليمين</strong> في $x_0$ إذا كانت معرفة على $[x_0,x_0+r[$ و$\lim\limits_{x\to x_0^+}f(x)=f(x_0)$. ونقول إنها <strong>متصلة على اليسار</strong> إذا كانت معرفة على $]x_0-r,x_0]$ و$\lim\limits_{x\to x_0^-}f(x)=f(x_0)$.</p>
<p><strong>خاصية.</strong> $f$ متصلة في $x_0$ $\iff$ $f$ متصلة على اليمين <strong>و</strong>على اليسار في $x_0$:</p>
<p>$$\lim_{x\to x_0^-}f(x)=\lim_{x\to x_0^+}f(x)=f(x_0).$$</p>
<p><strong>الاستعمال:</strong> الدوال المعرفة بأجزاء. نحسب كل نهاية بصيغة الجهة المعنية، ونحسب $f(x_0)$ بالصيغة التي تحتوي على $x_0$.</p>
<p><strong>أمثلة الدرس.</strong> $g(x)=x^2+2x$ إذا كان $x\le1$، و$g(x)=a\frac{\sin(x-1)}{x-1}$ إذا كان $x>1$: على اليسار نجد $3=g(1)$ وعلى اليمين $a$؛ إذن $g$ متصلة في $1$ $\iff a=3$. دالة الجزء الصحيح $E$ متصلة على اليمين في كل عدد صحيح $n$ لكنها غير متصلة على اليسار: $\lim\limits_{x\to n^-}E(x)=n-1\neq n$.</p>`),
    child: L(
R`<p>Imagine un pont construit depuis les deux rives d’une rivière. Pour qu’on puisse traverser, les deux moitiés doivent arriver <strong>au même endroit</strong>, et ce point doit être exactement là où se trouve le pilier central $f(x_0)$.</p>
<p>Si la moitié de droite touche le pilier mais pas celle de gauche, on peut arriver par la droite seulement : c’est la continuité à droite. L’escalier de la partie entière est comme ça : chaque marche commence pile sur son entier, mais on tombe en arrivant par la gauche.</p>`,
R`<p>Picture a bridge built from both banks of a river. To cross, the two halves must meet <strong>at the same spot</strong>, and that spot must be exactly where the central pillar $f(x_0)$ stands.</p>
<p>If the right half reaches the pillar but the left one doesn’t, you can only arrive from the right: that is right-continuity. The floor-function staircase is like that: each step starts exactly on its integer, but you fall when arriving from the left.</p>`,
R`<p>تخيل جسرا يبنى من ضفتي نهر. لكي نعبر، يجب أن يلتقي النصفان <strong>في نفس النقطة</strong>، وأن تكون هذه النقطة بالضبط حيث توجد الدعامة الوسطى $f(x_0)$.</p>
<p>إذا وصل النصف الأيمن إلى الدعامة دون النصف الأيسر، فلا يمكن الوصول إلا من اليمين: هذا هو الاتصال على اليمين. درج الجزء الصحيح هكذا: كل درجة تبدأ تماما عند عددها الصحيح، لكنك تسقط إذا جئت من اليسار.</p>`),
    stages: {
      understand: [
        { id: 'k4-u1', difficulty: 1, skill: L('Partie entière en un entier', 'Floor function at an integer', 'الجزء الصحيح في عدد صحيح'),
          stem: L(R`En $x_0=1$, la fonction partie entière $E$ est :`, R`At $x_0=1$, the floor function $E$ is:`, R`في $x_0=1$، دالة الجزء الصحيح $E$:`),
          options: [
            ok(L('continue à droite, pas à gauche', 'right-continuous, not left-continuous', 'متصلة على اليمين وليس على اليسار')),
            no(L('continue', 'continuous', 'متصلة'), L(R`À gauche de $1$, $E(x)=0$ : la limite à gauche vaut $0\neq E(1)=1$.`, R`Just left of $1$, $E(x)=0$: the left limit is $0\neq E(1)=1$.`, R`على يسار $1$ لدينا $E(x)=0$: النهاية على اليسار $0\neq E(1)=1$.`), 'floor-function'),
            no(L('continue à gauche, pas à droite', 'left-continuous, not right-continuous', 'متصلة على اليسار وليس على اليمين'), L(R`Sur $[1;2[$, $E(x)=1=E(1)$ : c’est à droite que tout va bien.`, R`On $[1;2[$, $E(x)=1=E(1)$: it is on the right that all is fine.`, R`على $[1;2[$ لدينا $E(x)=1=E(1)$: الأمور جيدة على اليمين.`), 'floor-function'),
            no(L('ni à droite ni à gauche', 'neither right- nor left-continuous', 'غير متصلة لا يمينا ولا يسارا'), L(R`Sur $[1;2[$, $E$ est constante égale à $E(1)$ : continue à droite.`, R`On $[1;2[$, $E$ is constant and equal to $E(1)$: right-continuous.`, R`على $[1;2[$، $E$ ثابتة وتساوي $E(1)$: متصلة على اليمين.`), 'floor-function')
          ], answer: 0,
          explanation: L(R`$\lim\limits_{x\to1^+}E(x)=1=E(1)$ et $\lim\limits_{x\to1^-}E(x)=0\neq1$.`, R`$\lim\limits_{x\to1^+}E(x)=1=E(1)$ and $\lim\limits_{x\to1^-}E(x)=0\neq1$.`, R`$\lim\limits_{x\to1^+}E(x)=1=E(1)$ و$\lim\limits_{x\to1^-}E(x)=0\neq1$.`) },
        { id: 'k4-u2', difficulty: 2, skill: L('Limites latérales et valeur', 'One-sided limits and value', 'النهايتان الجانبيتان والقيمة'),
          stem: L(R`$\lim\limits_{x\to x_0^-}f(x)=\lim\limits_{x\to x_0^+}f(x)=5$ et $f(x_0)=3$. Alors :`, R`$\lim\limits_{x\to x_0^-}f(x)=\lim\limits_{x\to x_0^+}f(x)=5$ and $f(x_0)=3$. Then:`, R`$\lim\limits_{x\to x_0^-}f(x)=\lim\limits_{x\to x_0^+}f(x)=5$ و$f(x_0)=3$. إذن:`),
          options: [
            ok(L(R`$f$ a pour limite $5$ en $x_0$ mais n’est continue ni à droite ni à gauche.`, R`$f$ has limit $5$ at $x_0$ but is neither right- nor left-continuous.`, R`لـ $f$ نهاية $5$ في $x_0$ لكنها غير متصلة لا يمينا ولا يسارا.`)),
            no(L('$f$ est continue en $x_0$, les deux limites étant égales.', '$f$ is continuous at $x_0$, since both limits are equal.', '$f$ متصلة في $x_0$ لأن النهايتين متساويتان.'), L(R`Il faut aussi qu’elles égalent $f(x_0)$.`, R`They must also equal $f(x_0)$.`, R`يجب أيضا أن تساويا $f(x_0)$.`), 'limit-vs-value'),
            no(L(R`$f$ n’a pas de limite en $x_0$.`, R`$f$ has no limit at $x_0$.`, R`ليس لـ $f$ نهاية في $x_0$.`), L(R`La limite (avec $x\neq x_0$) existe et vaut $5$ ; c’est la continuité qui manque.`, R`The limit (with $x\neq x_0$) exists and equals $5$; continuity is what fails.`, R`النهاية (مع $x\neq x_0$) موجودة وتساوي $5$؛ الاتصال هو الذي ينقص.`), 'limit-vs-value'),
            no(L('$f$ est continue à droite seulement.', '$f$ is right-continuous only.', '$f$ متصلة على اليمين فقط.'), L(R`À droite aussi la limite vaut $5\neq3$.`, R`On the right too the limit is $5\neq3$.`, R`على اليمين أيضا النهاية $5\neq3$.`), 'one-side-enough')
          ], answer: 0,
          explanation: L(R`Limite $5$, valeur $3$ : aucun des deux côtés ne « rejoint » $f(x_0)$.`, R`Limit $5$, value $3$: neither side “reaches” $f(x_0)$.`, R`النهاية $5$ والقيمة $3$: لا جهة «تلتقي» بـ $f(x_0)$.`) },
        { id: 'k4-u3', difficulty: 2, skill: L('Fonction par morceaux', 'Piecewise function', 'دالة معرفة بأجزاء'),
          stem: L(R`$f(x)=\frac{x}{x+1}$ si $x\le0$ et $f(x)=\frac{x^2-x}{x+3}$ si $x>0$. $f$ est-elle continue en $0$ ?`, R`$f(x)=\frac{x}{x+1}$ if $x\le0$ and $f(x)=\frac{x^2-x}{x+3}$ if $x>0$. Is $f$ continuous at $0$?`, R`$f(x)=\frac{x}{x+1}$ إذا كان $x\le0$ و$f(x)=\frac{x^2-x}{x+3}$ إذا كان $x>0$. هل $f$ متصلة في $0$؟`),
          options: [
            ok(L(R`Oui : les deux limites latérales valent $0=f(0)$.`, R`Yes: both one-sided limits equal $0=f(0)$.`, R`نعم: النهايتان الجانبيتان تساويان $0=f(0)$.`)),
            no(L('Non : les formules sont différentes de chaque côté.', 'No: the formulas differ on each side.', 'لا: الصيغتان مختلفتان في الجهتين.'), L('Des formules différentes peuvent se raccorder ; seules les limites comptent.', 'Different formulas can join up; only the limits matter.', 'يمكن لصيغتين مختلفتين أن تلتحما؛ النهايات وحدها تهم.'), 'one-side-enough'),
            no(L(R`Seulement à gauche, car $f(0)$ est donné par la première formule.`, R`Only on the left, because $f(0)$ comes from the first formula.`, R`على اليسار فقط لأن $f(0)$ تعطى بالصيغة الأولى.`), L(R`À droite, $\frac{x^2-x}{x+3}\to\frac{0}{3}=0=f(0)$ aussi.`, R`On the right, $\frac{x^2-x}{x+3}\to\frac{0}{3}=0=f(0)$ too.`, R`على اليمين أيضا $\frac{x^2-x}{x+3}\to\frac{0}{3}=0=f(0)$.`), 'one-side-enough'),
            no(L(R`Non : la limite à droite vaut $-\frac13$.`, R`No: the right limit is $-\frac13$.`, R`لا: النهاية على اليمين $-\frac13$.`), L(R`On remplace $x$ par $0$ dans $x^2-x$, ce qui donne $0$.`, R`Substituting $x=0$ in $x^2-x$ gives $0$.`, R`بتعويض $x=0$ في $x^2-x$ نجد $0$.`), 'algebra')
          ], answer: 0,
          explanation: L(R`$f(0)=0$ ; à gauche $\frac{x}{x+1}\to0$ ; à droite $\frac{x^2-x}{x+3}\to0$. Continue à gauche et à droite, donc continue en $0$.`, R`$f(0)=0$; on the left $\frac{x}{x+1}\to0$; on the right $\frac{x^2-x}{x+3}\to0$. Left- and right-continuous, hence continuous at $0$.`, R`$f(0)=0$؛ على اليسار $\frac{x}{x+1}\to0$؛ وعلى اليمين $\frac{x^2-x}{x+3}\to0$. متصلة يسارا ويمينا، إذن متصلة في $0$.`) }
      ],
      apply: [
        { id: 'k4-a1', difficulty: 2, skill: L('Paramètre de raccord', 'Matching parameter', 'وسيط الالتحام'),
          stem: L(R`$g(x)=x^2+2x$ si $x\le1$ et $g(x)=a\,\dfrac{\sin(x-1)}{x-1}$ si $x>1$. Pour quelle valeur de $a$ la fonction $g$ est-elle continue en $1$ ?`, R`$g(x)=x^2+2x$ if $x\le1$ and $g(x)=a\,\dfrac{\sin(x-1)}{x-1}$ if $x>1$. For which value of $a$ is $g$ continuous at $1$?`, R`$g(x)=x^2+2x$ إذا كان $x\le1$ و$g(x)=a\,\dfrac{\sin(x-1)}{x-1}$ إذا كان $x>1$. ما قيمة $a$ التي تجعل $g$ متصلة في $1$؟`),
          options: [
            ok(same('$a=3$')),
            no(same('$a=1$'), L(R`$\frac{\sin(x-1)}{x-1}\to1$, donc la limite à droite est $a$ ; elle doit égaler $g(1)=3$, pas $1$.`, R`$\frac{\sin(x-1)}{x-1}\to1$, so the right limit is $a$; it must equal $g(1)=3$, not $1$.`, R`$\frac{\sin(x-1)}{x-1}\to1$، إذن النهاية على اليمين هي $a$؛ ويجب أن تساوي $g(1)=3$، وليس $1$.`), 'trig-limit'),
            no(same('$a=2$'), L(R`$g(1)=1^2+2\times1=3$.`, R`$g(1)=1^2+2\times1=3$.`, R`$g(1)=1^2+2\times1=3$.`), 'algebra'),
            no(L('Tout réel $a$', 'Any real $a$', 'كل عدد حقيقي $a$'), L(R`$g(1)$ existe pour tout $a$, mais la limite à droite doit valoir $3$.`, R`$g(1)$ exists for every $a$, but the right limit must be $3$.`, R`$g(1)$ موجودة لكل $a$، لكن النهاية على اليمين يجب أن تساوي $3$.`), 'one-side-enough')
          ], answer: 0,
          explanation: L(R`À gauche : $g(1)=3$ et $g$ y est polynomiale, donc continue à gauche. À droite : $\lim\limits_{x\to1^+}g(x)=a\cdot1=a$. Continuité $\iff a=3$.`, R`Left: $g(1)=3$ and $g$ is polynomial there, so left-continuous. Right: $\lim\limits_{x\to1^+}g(x)=a\cdot1=a$. Continuity $\iff a=3$.`, R`على اليسار: $g(1)=3$ و$g$ حدودية هناك، إذن متصلة يسارا. على اليمين: $\lim\limits_{x\to1^+}g(x)=a\cdot1=a$. الاتصال $\iff a=3$.`) },
        { id: 'k4-a2', difficulty: 2, skill: L('Paramètre de raccord', 'Matching parameter', 'وسيط الالتحام'),
          stem: L(R`$k(x)=x^2+bx$ si $x<2$ et $k(x)=3x-1$ si $x\ge2$. Pour quelle valeur de $b$ la fonction $k$ est-elle continue en $2$ ?`, R`$k(x)=x^2+bx$ if $x<2$ and $k(x)=3x-1$ if $x\ge2$. For which value of $b$ is $k$ continuous at $2$?`, R`$k(x)=x^2+bx$ إذا كان $x<2$ و$k(x)=3x-1$ إذا كان $x\ge2$. ما قيمة $b$ التي تجعل $k$ متصلة في $2$؟`),
          options: [
            ok(same(R`$b=\frac12$`)),
            no(same('$b=1$'), L(R`$4+2b=5$ donne $2b=1$, donc $b=\frac12$.`, R`$4+2b=5$ gives $2b=1$, so $b=\frac12$.`, R`$4+2b=5$ تعطي $2b=1$، إذن $b=\frac12$.`), 'algebra'),
            no(same(R`$b=-\frac12$`), L(R`Erreur de signe : $2b=5-4=1$.`, R`Sign slip: $2b=5-4=1$.`, R`خطأ في الإشارة: $2b=5-4=1$.`), 'algebra'),
            no(L('Tout réel $b$, car $k(2)=5$ est défini', 'Any real $b$, since $k(2)=5$ is defined', 'كل عدد حقيقي $b$ لأن $k(2)=5$ معرفة'), L('Être défini ne suffit pas : la limite à gauche doit aussi valoir $5$.', 'Being defined is not enough: the left limit must also be $5$.', 'كونها معرفة لا يكفي: يجب أن تساوي النهاية على اليسار $5$ أيضا.'), 'one-side-enough')
          ], answer: 0,
          explanation: L(R`$k(2)=5$ et $k$ est continue à droite. À gauche : $\lim\limits_{x\to2^-}k(x)=4+2b$. Il faut $4+2b=5$, soit $b=\frac12$.`, R`$k(2)=5$ and $k$ is right-continuous. Left: $\lim\limits_{x\to2^-}k(x)=4+2b$. We need $4+2b=5$, i.e. $b=\frac12$.`, R`$k(2)=5$ و$k$ متصلة على اليمين. على اليسار: $\lim\limits_{x\to2^-}k(x)=4+2b$. يلزم $4+2b=5$ أي $b=\frac12$.`) }
      ],
      mastery: [
        { id: 'k4-m1', difficulty: 3, skill: L('Valeur absolue et côtés', 'Absolute value and sides', 'القيمة المطلقة والجهتان'),
          stem: L(R`$h(x)=\dfrac{|\sqrt2-2\cos x|}{4x-\pi}$ si $x\neq\frac{\pi}{4}$ et $h\!\left(\frac{\pi}{4}\right)=\frac{\sqrt2}{4}$. En $\frac{\pi}{4}$, $h$ est :`, R`$h(x)=\dfrac{|\sqrt2-2\cos x|}{4x-\pi}$ if $x\neq\frac{\pi}{4}$ and $h\!\left(\frac{\pi}{4}\right)=\frac{\sqrt2}{4}$. At $\frac{\pi}{4}$, $h$ is:`, R`$h(x)=\dfrac{|\sqrt2-2\cos x|}{4x-\pi}$ إذا كان $x\neq\frac{\pi}{4}$ و$h\!\left(\frac{\pi}{4}\right)=\frac{\sqrt2}{4}$. في $\frac{\pi}{4}$ الدالة $h$:`),
          options: [
            ok(L('continue à droite, pas à gauche', 'right-continuous, not left-continuous', 'متصلة على اليمين وليس على اليسار')),
            no(L('continue', 'continuous', 'متصلة'), L(R`La valeur absolue rend le numérateur positif, mais $4x-\pi$ change de signe : à gauche le quotient tend vers $-\frac{\sqrt2}{4}$.`, R`The absolute value keeps the numerator positive, but $4x-\pi$ changes sign: on the left the quotient tends to $-\frac{\sqrt2}{4}$.`, R`القيمة المطلقة تجعل البسط موجبا، لكن $4x-\pi$ يغير إشارته: على اليسار يؤول الخارج إلى $-\frac{\sqrt2}{4}$.`), 'abs-value'),
            no(L('continue à gauche, pas à droite', 'left-continuous, not right-continuous', 'متصلة على اليسار وليس على اليمين'), L(R`Pour $x>\frac{\pi}{4}$, $4x-\pi>0$ : c’est à droite que le quotient tend vers $+\frac{\sqrt2}{4}$.`, R`For $x>\frac{\pi}{4}$, $4x-\pi>0$: it is on the right that the quotient tends to $+\frac{\sqrt2}{4}$.`, R`من أجل $x>\frac{\pi}{4}$ لدينا $4x-\pi>0$: على اليمين يؤول الخارج إلى $+\frac{\sqrt2}{4}$.`), 'abs-value'),
            no(L('ni à droite ni à gauche', 'neither right- nor left-continuous', 'غير متصلة لا يمينا ولا يسارا'), L(R`La limite à droite vaut exactement $\frac{\sqrt2}{4}=h(\frac{\pi}{4})$.`, R`The right limit is exactly $\frac{\sqrt2}{4}=h(\frac{\pi}{4})$.`, R`النهاية على اليمين تساوي بالضبط $\frac{\sqrt2}{4}=h(\frac{\pi}{4})$.`), 'abs-value')
          ], answer: 0,
          explanation: L(R`Taux d’accroissement : $\frac{\sqrt2-2\cos x}{x-\frac{\pi}{4}}\to2\sin\frac{\pi}{4}=\sqrt2$, et $4x-\pi=4\left(x-\frac{\pi}{4}\right)$. À droite : $h(x)=\frac14\cdot\frac{\sqrt2-2\cos x}{x-\pi/4}\to\frac{\sqrt2}{4}$ (numérateur $>0$). À gauche, la valeur absolue change le signe : $h(x)\to-\frac{\sqrt2}{4}$.`, R`Rate of change: $\frac{\sqrt2-2\cos x}{x-\frac{\pi}{4}}\to2\sin\frac{\pi}{4}=\sqrt2$, and $4x-\pi=4\left(x-\frac{\pi}{4}\right)$. Right: $h(x)=\frac14\cdot\frac{\sqrt2-2\cos x}{x-\pi/4}\to\frac{\sqrt2}{4}$ (numerator $>0$). Left: the absolute value flips the sign: $h(x)\to-\frac{\sqrt2}{4}$.`, R`معدل التغير: $\frac{\sqrt2-2\cos x}{x-\frac{\pi}{4}}\to2\sin\frac{\pi}{4}=\sqrt2$، و$4x-\pi=4\left(x-\frac{\pi}{4}\right)$. على اليمين: $h(x)=\frac14\cdot\frac{\sqrt2-2\cos x}{x-\pi/4}\to\frac{\sqrt2}{4}$ (البسط $>0$). على اليسار تغير القيمة المطلقة الإشارة: $h(x)\to-\frac{\sqrt2}{4}$.`) },
        { id: 'k4-m2', difficulty: 3, skill: L('Partie entière composée', 'Combined floor functions', 'تركيب الجزء الصحيح'),
          stem: L(R`$\varphi(x)=E(x)+E(-x)$. En $x_0=0$ :`, R`$\varphi(x)=E(x)+E(-x)$. At $x_0=0$:`, R`$\varphi(x)=E(x)+E(-x)$. في $x_0=0$:`),
          options: [
            ok(L(R`les deux limites latérales valent $-1$ et $\varphi(0)=0$ : discontinue des deux côtés`, R`both one-sided limits are $-1$ and $\varphi(0)=0$: discontinuous on both sides`, R`النهايتان الجانبيتان تساويان $-1$ و$\varphi(0)=0$: غير متصلة من الجهتين`)),
            no(L(R`$\varphi\equiv0$, donc continue`, R`$\varphi\equiv0$, so continuous`, R`$\varphi\equiv0$، إذن متصلة`), L(R`$E(-x)\neq-E(x)$ hors des entiers : $E(-0{,}5)=-1$ alors que $-E(0{,}5)=0$.`, R`$E(-x)\neq-E(x)$ off the integers: $E(-0.5)=-1$ while $-E(0.5)=0$.`, R`$E(-x)\neq-E(x)$ خارج الأعداد الصحيحة: $E(-0{,}5)=-1$ بينما $-E(0{,}5)=0$.`), 'floor-function'),
            no(L(R`continue à droite seulement, comme $E$`, R`right-continuous only, like $E$`, R`متصلة على اليمين فقط مثل $E$`), L(R`$E(-x)$ est continue à gauche en $0$, pas à droite : la somme perd les deux côtés.`, R`$E(-x)$ is left-continuous at $0$, not right: the sum loses both sides.`, R`$E(-x)$ متصلة على اليسار في $0$ وليس على اليمين: المجموع يفقد الجهتين.`), 'floor-function'),
            no(L('$\\varphi$ n’a pas de limite en $0$', '$\\varphi$ has no limit at $0$', 'ليس لـ $\\varphi$ نهاية في $0$'), L(R`Pour $x$ proche de $0$ non nul, $\varphi(x)=-1$ : la limite existe.`, R`For non-zero $x$ near $0$, $\varphi(x)=-1$: the limit exists.`, R`من أجل $x$ غير منعدم قريب من $0$، $\varphi(x)=-1$: النهاية موجودة.`), 'floor-function')
          ], answer: 0,
          explanation: L(R`Si $0< x<1$ : $E(x)=0$, $E(-x)=-1$. Si $-1< x<0$ : $E(x)=-1$, $E(-x)=0$. Donc $\varphi(x)=-1$ près de $0$, mais $\varphi(0)=0$.`, R`If $0< x<1$: $E(x)=0$, $E(-x)=-1$. If $-1< x<0$: $E(x)=-1$, $E(-x)=0$. So $\varphi(x)=-1$ near $0$, but $\varphi(0)=0$.`, R`إذا كان $0< x<1$: $E(x)=0$ و$E(-x)=-1$. إذا كان $-1< x<0$: $E(x)=-1$ و$E(-x)=0$. إذن $\varphi(x)=-1$ قرب $0$، لكن $\varphi(0)=0$.`) }
      ]
    }
  };
})(window.SUITES);
