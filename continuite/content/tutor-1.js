/* La continuité · "Je ne comprends pas" tutor help, part 1: k1 (limit at a point, ε–α) and k2 (usual limits).
   Data only: read by ../suites/tutor.js through S.tutor[questionId]. */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  S.tutor = S.tutor || {};
  /* Pure recall questions (a definition or a property quoted from the course, no computation or reasoning to
     guide): the course text already is their explanation, so they get no tutor. */
  S.tutorExcluded = ['k1-u1', 'k2-u3', 'k3-u1', 'k4-u2', 'k5-u3', 'k6-u1', 'k6-u3', 'k7-u1', 'k8-u1', 'k8-u2',
    'k9-u1', 'k9-u3', 'k10-u1', 'k10-u3', 'k11-u1', 'k11-u3', 'k12-u3'];
  const add = (id, hints, steps, mistakes, solution) => {
    S.tutor[id] = { hints, guidedSteps: steps.map(([goal, text, q, a]) => ({ goal, text, check: q ? { q, a } : undefined })), commonMistakes: mistakes, completeSolution: solution };
  };

  /* ───── k1 · limit at a point (ε–α) ───── */
  add('k1-u2',
    [L(R`On veut $\left|f(x)-\frac32\right|<0{,}1$. La majoration ramène cela à une condition sur $|x-1|$ : laquelle ?`, R`We want $\left|f(x)-\frac32\right|<0.1$. The bound turns this into a condition on $|x-1|$: which one?`, R`نريد $\left|f(x)-\frac32\right|<0{,}1$. التكبير يحول ذلك إلى شرط على $|x-1|$: ما هو؟`),
     L(R`N’oublie pas que la majoration n’est prouvée que sur $]0;2[$ : $x$ ne doit pas en sortir.`, R`Remember the bound is only proved on $]0;2[$: $x$ must not leave it.`, R`لا تنس أن التكبير مثبت فقط على $]0;2[$: يجب ألا يخرج $x$ منه.`)],
    [[L('résoudre la condition', 'solve the condition', 'حل الشرط'),
      L(R`Il suffit que $\frac12|x-1|<0{,}1$.`, R`It is enough that $\frac12|x-1|<0.1$.`, R`يكفي أن يكون $\frac12|x-1|<0{,}1$.`),
      L(R`À quoi équivaut $\frac12|x-1|<0{,}1$ ?`, R`What is $\frac12|x-1|<0.1$ equivalent to?`, R`بماذا تكافئ $\frac12|x-1|<0{,}1$؟`),
      L(R`$|x-1|<2\times0{,}1$.`, R`$|x-1|<2\times0.1$.`, R`$|x-1|<2\times0{,}1$.`)],
     [L('rester dans le domaine', 'stay in the domain', 'البقاء في المجال'),
      L(R`$|x-1|<1$ garantit $x\in\,]0;2[$. Il faut donc $\alpha\le1$ et $\alpha\le$ la valeur trouvée : prends le minimum. Rappel : $\alpha$ est un nombre fixe, il ne dépend pas de $x$.`, R`$|x-1|<1$ ensures $x\in\,]0;2[$. So $\alpha\le1$ and $\alpha\le$ the value found: take the minimum. Reminder: $\alpha$ is a fixed number, it does not depend on $x$.`, R`$|x-1|<1$ يضمن $x\in\,]0;2[$. إذن يلزم $\alpha\le1$ و$\alpha\le$ القيمة المحصل عليها: خذ الأصغر. تذكير: $\alpha$ عدد ثابت لا يتعلق بـ $x$.`)]],
    [L(R`Choisir $\alpha$ qui dépend de $x$.`, R`Choosing an $\alpha$ that depends on $x$.`, R`اختيار $\alpha$ يتعلق بـ $x$.`),
     L(R`Prendre $\alpha$ trop grand : $x$ peut sortir de $]0;2[$, où la majoration n’est pas établie.`, R`Taking $\alpha$ too large: $x$ may leave $]0;2[$, where the bound isn’t established.`, R`أخذ $\alpha$ كبيرا جدا: قد يخرج $x$ من $]0;2[$ حيث التكبير غير مثبت.`)],
    L(R`<p>Si $0<|x-1|<\alpha$ avec $\alpha\le1$, alors $x\in\,]0;2[$ et $\left|f(x)-\frac32\right|\le\frac12|x-1|<\frac{\alpha}{2}$.</p><p>Il suffit donc que $\frac{\alpha}{2}\le0{,}1$ : $\alpha=\min(1;0{,}2)$, c’est-à-dire $\alpha=0{,}2$. (Tout $\alpha$ plus petit convient aussi.)</p>`,
      R`<p>If $0<|x-1|<\alpha$ with $\alpha\le1$, then $x\in\,]0;2[$ and $\left|f(x)-\frac32\right|\le\frac12|x-1|<\frac{\alpha}{2}$.</p><p>So it suffices that $\frac{\alpha}{2}\le0.1$: $\alpha=\min(1;0.2)$, i.e. $\alpha=0.2$. (Any smaller $\alpha$ works too.)</p>`,
      R`<p>إذا كان $0<|x-1|<\alpha$ مع $\alpha\le1$ فإن $x\in\,]0;2[$ و$\left|f(x)-\frac32\right|\le\frac12|x-1|<\frac{\alpha}{2}$.</p><p>يكفي إذن أن يكون $\frac{\alpha}{2}\le0{,}1$: $\alpha=\min(1;0{,}2)$، أي $\alpha=0{,}2$. (كل $\alpha$ أصغر يصلح أيضا.)</p>`));

  add('k1-u3',
    [L(R`La définition de la limite en $2$ ne regarde que les $x$ tels que $0<|x-2|<\alpha$ : la valeur $g(2)$ n’intervient pas.`, R`The definition of the limit at $2$ only looks at $x$ with $0<|x-2|<\alpha$: the value $g(2)$ plays no role.`, R`تعريف النهاية في $2$ لا ينظر إلا إلى $x$ التي تحقق $0<|x-2|<\alpha$: القيمة $g(2)$ لا تتدخل.`),
     L(R`Près de $2$ (sans $2$), quelle expression vaut $g(x)$ ?`, R`Near $2$ (excluding $2$), what expression gives $g(x)$?`, R`قرب $2$ (بدون $2$)، ما العبارة التي تساوي $g(x)$؟`)],
    [[L('ignorer le point lui-même', 'ignore the point itself', 'إهمال النقطة نفسها'),
      L(R`Pour $x\neq2$, $g(x)=x+1$. Quand $x\to2$, vers quoi tend $x+1$ ?`, R`For $x\neq2$, $g(x)=x+1$. As $x\to2$, what does $x+1$ tend to?`, R`من أجل $x\neq2$، $g(x)=x+1$. عندما $x\to2$، إلى ماذا يؤول $x+1$؟`),
      L(R`Une fonction peut-elle avoir deux limites en un même point ?`, R`Can a function have two limits at the same point?`, R`هل يمكن لدالة أن تكون لها نهايتان في نفس النقطة؟`),
      L(R`Non : la limite, quand elle existe, est unique.`, R`No: the limit, when it exists, is unique.`, R`لا: النهاية إذا وُجدت فهي وحيدة.`)],
     [L('vérifier avec la définition', 'check with the definition', 'التحقق بالتعريف'),
      L(R`Pour $x\neq2$, $|g(x)-(2+1)|=|x-2|$. Quel $\alpha$ choisir pour un $\varepsilon$ donné ? Conclus sur la limite, et compare-la à $g(2)$.`, R`For $x\neq2$, $|g(x)-(2+1)|=|x-2|$. Which $\alpha$ works for a given $\varepsilon$? Conclude on the limit, and compare it with $g(2)$.`, R`من أجل $x\neq2$، $|g(x)-(2+1)|=|x-2|$. أي $\alpha$ نختار لـ $\varepsilon$ معطى؟ استنتج النهاية وقارنها بـ $g(2)$.`)]],
    [L(R`Répondre $g(2)=7$ : la valeur au point n’est pas la limite.`, R`Answering $g(2)=7$: the value at the point is not the limit.`, R`الإجابة بـ $g(2)=7$: القيمة في النقطة ليست النهاية.`)],
    L(R`<p>Pour $x\neq2$, $|g(x)-3|=|x-2|$ : avec $\alpha=\varepsilon$, $0<|x-2|<\alpha$ entraîne $|g(x)-3|<\varepsilon$. Donc $\lim\limits_{x\to2}g(x)=3$.</p><p>Cette limite diffère de $g(2)=7$ : $g$ n’est pas continue en $2$.</p>`,
      R`<p>For $x\neq2$, $|g(x)-3|=|x-2|$: with $\alpha=\varepsilon$, $0<|x-2|<\alpha$ gives $|g(x)-3|<\varepsilon$. So $\lim\limits_{x\to2}g(x)=3$.</p><p>This limit differs from $g(2)=7$: $g$ is not continuous at $2$.</p>`,
      R`<p>من أجل $x\neq2$، $|g(x)-3|=|x-2|$: مع $\alpha=\varepsilon$، $0<|x-2|<\alpha$ يستلزم $|g(x)-3|<\varepsilon$. إذن $\lim\limits_{x\to2}g(x)=3$.</p><p>هذه النهاية تختلف عن $g(2)=7$: $g$ ليست متصلة في $2$.</p>`));

  add('k1-a1',
    [L(R`Commence par simplifier $|(3x-1)-5|$ pour faire apparaître $|x-2|$.`, R`Start by simplifying $|(3x-1)-5|$ to make $|x-2|$ appear.`, R`ابدأ بتبسيط $|(3x-1)-5|$ لإظهار $|x-2|$.`),
     L(R`Ensuite, choisis $\alpha$ (qui ne dépend que de $\varepsilon$) pour que le résultat soit $<\varepsilon$.`, R`Then pick $\alpha$ (depending only on $\varepsilon$) so that the result is $<\varepsilon$.`, R`ثم اختر $\alpha$ (يتعلق بـ $\varepsilon$ فقط) بحيث تكون النتيجة $<\varepsilon$.`)],
    [[L('simplifier', 'simplify', 'التبسيط'),
      L(R`$|(3x-1)-5|=|3x-6|=3|x-2|$.`, R`$|(3x-1)-5|=|3x-6|=3|x-2|$.`, R`$|(3x-1)-5|=|3x-6|=3|x-2|$.`),
      L(R`Si $|x-2|<\alpha$, que peut-on dire de $3|x-2|$ ?`, R`If $|x-2|<\alpha$, what can be said about $3|x-2|$?`, R`إذا كان $|x-2|<\alpha$، ماذا نقول عن $3|x-2|$؟`),
      L(R`$3|x-2|<3\alpha$.`, R`$3|x-2|<3\alpha$.`, R`$3|x-2|<3\alpha$.`)],
     [L(R`choisir $\alpha$`, R`choose $\alpha$`, R`اختيار $\alpha$`),
      L(R`Il faut $3\alpha\le\varepsilon$. Quel $\alpha$ obtiens-tu ? Il ne doit pas contenir $x$.`, R`We need $3\alpha\le\varepsilon$. Which $\alpha$ do you get? It must not contain $x$.`, R`يلزم $3\alpha\le\varepsilon$. أي $\alpha$ تحصل عليه؟ يجب ألا يحتوي على $x$.`)]],
    [L(R`Prendre $\alpha=\varepsilon$ : on n’obtient que $3|x-2|<3\varepsilon$.`, R`Taking $\alpha=\varepsilon$: you only get $3|x-2|<3\varepsilon$.`, R`أخذ $\alpha=\varepsilon$: نحصل فقط على $3|x-2|<3\varepsilon$.`)],
    L(R`<p>$|(3x-1)-5|=3|x-2|$. Soit $\varepsilon>0$ ; posons $\alpha=\frac{\varepsilon}{3}$.</p><p>Si $0<|x-2|<\frac{\varepsilon}{3}$, alors $|(3x-1)-5|=3|x-2|<\varepsilon$. Donc $\lim\limits_{x\to2}(3x-1)=5$.</p>`,
      R`<p>$|(3x-1)-5|=3|x-2|$. Let $\varepsilon>0$; set $\alpha=\frac{\varepsilon}{3}$.</p><p>If $0<|x-2|<\frac{\varepsilon}{3}$, then $|(3x-1)-5|=3|x-2|<\varepsilon$. So $\lim\limits_{x\to2}(3x-1)=5$.</p>`,
      R`<p>$|(3x-1)-5|=3|x-2|$. ليكن $\varepsilon>0$؛ نضع $\alpha=\frac{\varepsilon}{3}$.</p><p>إذا كان $0<|x-2|<\frac{\varepsilon}{3}$ فإن $|(3x-1)-5|=3|x-2|<\varepsilon$. إذن $\lim\limits_{x\to2}(3x-1)=5$.</p>`));

  add('k1-a2',
    [L(R`Le facteur $|x+3|$ dépend de $x$ : il faut d’abord le majorer par une constante, en restreignant $x$ près de $3$.`, R`The factor $|x+3|$ depends on $x$: first bound it by a constant, by keeping $x$ close to $3$.`, R`العامل $|x+3|$ يتعلق بـ $x$: يجب أولا تكبيره بثابت بحصر $x$ قرب $3$.`),
     L(R`Impose d’abord $|x-3|<1$ : dans quel intervalle est alors $x$, et donc $x+3$ ?`, R`First impose $|x-3|<1$: what interval is $x$ in, and hence $x+3$?`, R`افرض أولا $|x-3|<1$: في أي مجال يوجد $x$ إذن، ومنه $x+3$؟`)],
    [[L('majorer $|x+3|$', 'bound $|x+3|$', 'تكبير $|x+3|$'),
      L(R`Si $|x-3|<1$, alors $2< x<4$, donc $5< x+3<7$ et $|x+3|<7$.`, R`If $|x-3|<1$, then $2< x<4$, so $5< x+3<7$ and $|x+3|<7$.`, R`إذا كان $|x-3|<1$ فإن $2< x<4$، إذن $5< x+3<7$ و$|x+3|<7$.`),
      L(R`Pourquoi $\frac{\varepsilon}{6}$ ne suffit-il pas ?`, R`Why isn’t $\frac{\varepsilon}{6}$ enough?`, R`لماذا لا يكفي $\frac{\varepsilon}{6}$؟`),
      L(R`$|x+3|$ dépasse $6$ dès que $x>3$ : la borne $6$ n’est pas valable autour de $3$.`, R`$|x+3|$ exceeds $6$ as soon as $x>3$: the bound $6$ isn’t valid around $3$.`, R`$|x+3|$ يتجاوز $6$ بمجرد أن $x>3$: الحد $6$ غير صالح حول $3$.`)],
     [L('deux conditions à la fois', 'two conditions at once', 'شرطان معا'),
      L(R`Avec $|x+3|<7$, on veut $7|x-3|\le\varepsilon$. $\alpha$ doit satisfaire les deux contraintes (restriction et précision) : combine-les.`, R`With $|x+3|<7$, we want $7|x-3|\le\varepsilon$. $\alpha$ must satisfy both constraints (restriction and precision): combine them.`, R`مع $|x+3|<7$ نريد $7|x-3|\le\varepsilon$. يجب أن يحقق $\alpha$ القيدين (الحصر والدقة): اجمعهما.`)]],
    [L(R`Majorer $|x+3|$ par sa valeur en $3$.`, R`Bounding $|x+3|$ by its value at $3$.`, R`تكبير $|x+3|$ بقيمته في $3$.`),
     L(R`Multiplier par la borne au lieu de diviser.`, R`Multiplying by the bound instead of dividing.`, R`الضرب في الحد بدل القسمة.`)],
    L(R`<p>Soit $\varepsilon>0$ et $\alpha=\min\left(1,\frac{\varepsilon}{7}\right)$. Si $0<|x-3|<\alpha$ :</p><p>$|x-3|<1$ donne $2< x<4$ et $|x+3|<7$ ; et $|x-3|<\frac{\varepsilon}{7}$. Donc $|x^2-9|=|x-3|\,|x+3|<\frac{\varepsilon}{7}\cdot7=\varepsilon$.</p>`,
      R`<p>Let $\varepsilon>0$ and $\alpha=\min\left(1,\frac{\varepsilon}{7}\right)$. If $0<|x-3|<\alpha$:</p><p>$|x-3|<1$ gives $2< x<4$ and $|x+3|<7$; and $|x-3|<\frac{\varepsilon}{7}$. So $|x^2-9|=|x-3|\,|x+3|<\frac{\varepsilon}{7}\cdot7=\varepsilon$.</p>`,
      R`<p>ليكن $\varepsilon>0$ و$\alpha=\min\left(1,\frac{\varepsilon}{7}\right)$. إذا كان $0<|x-3|<\alpha$:</p><p>$|x-3|<1$ يعطي $2< x<4$ و$|x+3|<7$؛ و$|x-3|<\frac{\varepsilon}{7}$. إذن $|x^2-9|=|x-3|\,|x+3|<\frac{\varepsilon}{7}\cdot7=\varepsilon$.</p>`));

  add('k1-m1',
    [L(R`Pour nier une phrase quantifiée, on échange chaque $\forall$ en $\exists$ (et inversement), dans le même ordre, puis on nie la fin.`, R`To negate a quantified statement, swap every $\forall$ with $\exists$ (and vice versa), keeping the order, then negate the end.`, R`لنفي عبارة مكممة نبدل كل $\forall$ بـ $\exists$ (والعكس) مع الحفاظ على الترتيب، ثم ننفي النهاية.`),
     L(R`La fin est une implication $A\Rightarrow B$. Quelle est la négation d’une implication ?`, R`The end is an implication $A\Rightarrow B$. What is the negation of an implication?`, R`النهاية استلزام $A\Rightarrow B$. ما نفي الاستلزام؟`)],
    [[L('les quantificateurs', 'the quantifiers', 'المكممات'),
      L(R`La définition commence par $(\forall\varepsilon>0)(\exists\alpha>0)(\forall x\in D_f)$. Écris les trois quantificateurs échangés.`, R`The definition starts with $(\forall\varepsilon>0)(\exists\alpha>0)(\forall x\in D_f)$. Write the three swapped quantifiers.`, R`التعريف يبدأ بـ $(\forall\varepsilon>0)(\exists\alpha>0)(\forall x\in D_f)$. اكتب المكممات الثلاثة بعد التبديل.`),
      L(R`Que devient « pour tout $x$ » ?`, R`What does “for every $x$” become?`, R`ماذا تصبح «لكل $x$»؟`),
      L(R`« Il existe $x$ » : un seul mauvais $x$ par zone suffit.`, R`“There exists $x$”: one bad $x$ per zone is enough.`, R`«يوجد $x$»: يكفي $x$ سيء واحد في كل منطقة.`)],
     [L('nier l’implication', 'negate the implication', 'نفي الاستلزام'),
      L(R`$\text{non}(A\Rightarrow B)$ équivaut à « $A$ et non $B$ ». Applique-le à $0<|x-x_0|<\alpha\Rightarrow|f(x)-l|<\varepsilon$.`, R`$\text{not}(A\Rightarrow B)$ is “$A$ and not $B$”. Apply it to $0<|x-x_0|<\alpha\Rightarrow|f(x)-l|<\varepsilon$.`, R`نفي $(A\Rightarrow B)$ هو «$A$ و ليس $B$». طبّق ذلك على $0<|x-x_0|<\alpha\Rightarrow|f(x)-l|<\varepsilon$.`)]],
    [L(R`Ne nier que la fin sans échanger les quantificateurs.`, R`Negating only the end without swapping the quantifiers.`, R`نفي النهاية فقط دون تبديل المكممات.`),
     L(R`Garder une implication : la négation de « $A\Rightarrow B$ » n’est pas « $A\Rightarrow\text{non }B$ ».`, R`Keeping an implication: the negation of “$A\Rightarrow B$” is not “$A\Rightarrow\text{not }B$”.`, R`الإبقاء على استلزام: نفي «$A\Rightarrow B$» ليس «$A\Rightarrow$ ليس $B$».`)],
    L(R`<p>On échange les trois quantificateurs et on remplace « $A\Rightarrow B$ » par « $A$ et non $B$ » :</p><p>$(\exists\varepsilon>0)(\forall\alpha>0)(\exists x\in D_f)\ 0<|x-x_0|<\alpha\ \text{et}\ |f(x)-l|\ge\varepsilon$</p><p>Il existe une tolérance pour laquelle, aussi petite que soit la zone autour de $x_0$, on y trouve un $x$ dont l’image est loin de $l$.</p>`,
      R`<p>Swap the three quantifiers and replace “$A\Rightarrow B$” by “$A$ and not $B$”:</p><p>$(\exists\varepsilon>0)(\forall\alpha>0)(\exists x\in D_f)\ 0<|x-x_0|<\alpha\ \text{and}\ |f(x)-l|\ge\varepsilon$</p><p>There is a tolerance for which, however small the zone around $x_0$, it contains an $x$ whose image is far from $l$.</p>`,
      R`<p>نبدل المكممات الثلاثة ونعوض «$A\Rightarrow B$» بـ «$A$ و ليس $B$»:</p><p>$(\exists\varepsilon>0)(\forall\alpha>0)(\exists x\in D_f)\ 0<|x-x_0|<\alpha\ \wedge\ |f(x)-l|\ge\varepsilon$</p><p>توجد دقة بحيث، مهما صغرت المنطقة حول $x_0$، نجد فيها $x$ صورته بعيدة عن $l$.</p>`));

  add('k1-m2',
    [L(R`On veut que les deux « bandes » $]l-\varepsilon,l+\varepsilon[$ et $]l'-\varepsilon,l'+\varepsilon[$ soient disjointes.`, R`We want the two “bands” $]l-\varepsilon,l+\varepsilon[$ and $]l'-\varepsilon,l'+\varepsilon[$ to be disjoint.`, R`نريد أن يكون «الشريطان» $]l-\varepsilon,l+\varepsilon[$ و$]l'-\varepsilon,l'+\varepsilon[$ منفصلين.`),
     L(R`La distance entre $l$ et $l'$ est $l'-l$. Quelle largeur maximale peut avoir chaque demi-bande pour qu’elles ne se chevauchent pas ?`, R`The distance between $l$ and $l'$ is $l'-l$. What is the largest half-width so that they don’t overlap?`, R`المسافة بين $l$ و$l'$ هي $l'-l$. ما أكبر نصف عرض ممكن حتى لا يتداخلا؟`)],
    [[L('disjonction', 'disjointness', 'الانفصال'),
      L(R`Les bandes sont disjointes si $l+\varepsilon\le l'-\varepsilon$, c’est-à-dire $2\varepsilon\le l'-l$.`, R`The bands are disjoint if $l+\varepsilon\le l'-\varepsilon$, i.e. $2\varepsilon\le l'-l$.`, R`الشريطان منفصلان إذا كان $l+\varepsilon\le l'-\varepsilon$، أي $2\varepsilon\le l'-l$.`),
      L(R`Avec $\varepsilon=l'-l$, les bandes se chevauchent-elles ?`, R`With $\varepsilon=l'-l$, do the bands overlap?`, R`مع $\varepsilon=l'-l$، هل يتداخل الشريطان؟`),
      L(R`Oui : chacune contient l’autre limite.`, R`Yes: each one contains the other limit.`, R`نعم: كل منهما يحتوي على النهاية الأخرى.`)],
     [L('la contradiction', 'the contradiction', 'التناقض'),
      L(R`Avec le plus grand $\varepsilon$ autorisé, pour $x$ assez proche de $x_0$, $f(x)$ serait à la fois sous et au-dessus du milieu $\frac{l+l'}{2}$. Écris ce choix de $\varepsilon$.`, R`With the largest allowed $\varepsilon$, for $x$ close enough to $x_0$, $f(x)$ would be both below and above the midpoint $\frac{l+l'}{2}$. Write this choice of $\varepsilon$.`, R`مع أكبر $\varepsilon$ مسموح، من أجل $x$ قريب بما يكفي من $x_0$، تكون $f(x)$ في آن واحد تحت المنتصف $\frac{l+l'}{2}$ وفوقه. اكتب هذا الاختيار لـ $\varepsilon$.`)]],
    [L(R`Prendre $\varepsilon$ trop grand : les bandes se chevauchent et il n’y a pas de contradiction.`, R`Taking $\varepsilon$ too large: the bands overlap and there is no contradiction.`, R`أخذ $\varepsilon$ كبيرا جدا: يتداخل الشريطان ولا يحدث تناقض.`),
     L(R`Prendre $\varepsilon=0$, interdit par la définition.`, R`Taking $\varepsilon=0$, forbidden by the definition.`, R`أخذ $\varepsilon=0$، وهو ممنوع في التعريف.`)],
    L(R`<p>Prenons $\varepsilon=\frac{l'-l}{2}>0$. Il existe $\alpha>0$ tel que, pour $0<|x-x_0|<\alpha$ : $|f(x)-l|<\varepsilon$ et $|f(x)-l'|<\varepsilon$.</p><p>La première donne $f(x)< l+\varepsilon=\frac{l+l'}{2}$, la seconde $f(x)>l'-\varepsilon=\frac{l+l'}{2}$ : contradiction. Donc $l=l'$.</p>`,
      R`<p>Take $\varepsilon=\frac{l'-l}{2}>0$. There is $\alpha>0$ such that, for $0<|x-x_0|<\alpha$: $|f(x)-l|<\varepsilon$ and $|f(x)-l'|<\varepsilon$.</p><p>The first gives $f(x)< l+\varepsilon=\frac{l+l'}{2}$, the second $f(x)>l'-\varepsilon=\frac{l+l'}{2}$: contradiction. So $l=l'$.</p>`,
      R`<p>نأخذ $\varepsilon=\frac{l'-l}{2}>0$. يوجد $\alpha>0$ بحيث من أجل $0<|x-x_0|<\alpha$: $|f(x)-l|<\varepsilon$ و$|f(x)-l'|<\varepsilon$.</p><p>الأولى تعطي $f(x)< l+\varepsilon=\frac{l+l'}{2}$ والثانية $f(x)>l'-\varepsilon=\frac{l+l'}{2}$: تناقض. إذن $l=l'$.</p>`));

  /* ───── k2 · usual limits ───── */
  add('k2-u1',
    [L(R`La limite de référence est $\lim\limits_{u\to0}\frac{\sin u}{u}=1$. Ici le sinus contient $5x$ : fais apparaître $5x$ au dénominateur.`, R`The reference limit is $\lim\limits_{u\to0}\frac{\sin u}{u}=1$. Here the sine contains $5x$: make $5x$ appear in the denominator.`, R`النهاية المرجعية هي $\lim\limits_{u\to0}\frac{\sin u}{u}=1$. هنا الجيب يحتوي على $5x$: أظهر $5x$ في المقام.`),
     L(R`Multiplier et diviser par le même nombre ne change pas l’expression.`, R`Multiplying and dividing by the same number doesn’t change the expression.`, R`الضرب والقسمة على نفس العدد لا يغيران العبارة.`)],
    [[L('faire apparaître la référence', 'make the reference appear', 'إظهار المرجع'),
      L(R`$\dfrac{\sin(5x)}{x}=5\cdot\dfrac{\sin(5x)}{5x}$.`, R`$\dfrac{\sin(5x)}{x}=5\cdot\dfrac{\sin(5x)}{5x}$.`, R`$\dfrac{\sin(5x)}{x}=5\cdot\dfrac{\sin(5x)}{5x}$.`),
      L(R`Quand $x\to0$, vers quoi tend $u=5x$, et donc $\frac{\sin u}{u}$ ?`, R`As $x\to0$, what does $u=5x$ tend to, and hence $\frac{\sin u}{u}$?`, R`عندما $x\to0$، إلى ماذا يؤول $u=5x$، ومنه $\frac{\sin u}{u}$؟`),
      L(R`$u\to0$, donc $\frac{\sin u}{u}\to1$.`, R`$u\to0$, so $\frac{\sin u}{u}\to1$.`, R`$u\to0$، إذن $\frac{\sin u}{u}\to1$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'),
      L(R`Multiplie la limite obtenue par le facteur placé devant.`, R`Multiply the limit by the factor in front.`, R`اضرب النهاية المحصل عليها في العامل الموجود في المقدمة.`)]],
    [L(R`Confondre $\frac{\sin(5x)}{x}$ avec $\frac{\sin(5x)}{5x}$.`, R`Confusing $\frac{\sin(5x)}{x}$ with $\frac{\sin(5x)}{5x}$.`, R`الخلط بين $\frac{\sin(5x)}{x}$ و$\frac{\sin(5x)}{5x}$.`),
     L(R`Conclure $0$ devant la forme $\frac00$.`, R`Concluding $0$ from the form $\frac00$.`, R`استنتاج $0$ أمام الشكل $\frac00$.`)],
    L(R`<p>$\dfrac{\sin(5x)}{x}=5\cdot\dfrac{\sin(5x)}{5x}$ et $5x\to0$, donc $\dfrac{\sin(5x)}{5x}\to1$.</p><p>La limite vaut $5\times1=5$.</p>`,
      R`<p>$\dfrac{\sin(5x)}{x}=5\cdot\dfrac{\sin(5x)}{5x}$ and $5x\to0$, so $\dfrac{\sin(5x)}{5x}\to1$.</p><p>The limit is $5\times1=5$.</p>`,
      R`<p>$\dfrac{\sin(5x)}{x}=5\cdot\dfrac{\sin(5x)}{5x}$ و$5x\to0$، إذن $\dfrac{\sin(5x)}{5x}\to1$.</p><p>النهاية تساوي $5\times1=5$.</p>`));

  add('k2-u2',
    [L(R`La limite de référence connue porte sur $\frac{1-\cos x}{x^2}$, avec $x^2$ au dénominateur. Ici il n’y a que $x$.`, R`The known reference limit is about $\frac{1-\cos x}{x^2}$, with $x^2$ below. Here there is only $x$.`, R`النهاية المرجعية المعروفة تخص $\frac{1-\cos x}{x^2}$ بـ $x^2$ في المقام. هنا لا يوجد إلا $x$.`),
     L(R`Écris $\frac{1-\cos x}{x}$ comme un produit faisant apparaître $\frac{1-\cos x}{x^2}$.`, R`Write $\frac{1-\cos x}{x}$ as a product showing $\frac{1-\cos x}{x^2}$.`, R`اكتب $\frac{1-\cos x}{x}$ على شكل جداء يُظهر $\frac{1-\cos x}{x^2}$.`)],
    [[L('réécrire', 'rewrite', 'إعادة الكتابة'),
      L(R`$\dfrac{1-\cos x}{x}=x\cdot\dfrac{1-\cos x}{x^2}$.`, R`$\dfrac{1-\cos x}{x}=x\cdot\dfrac{1-\cos x}{x^2}$.`, R`$\dfrac{1-\cos x}{x}=x\cdot\dfrac{1-\cos x}{x^2}$.`),
      L(R`Que vaut $\lim\limits_{x\to0}\dfrac{1-\cos x}{x^2}$ ?`, R`What is $\lim\limits_{x\to0}\dfrac{1-\cos x}{x^2}$?`, R`ما قيمة $\lim\limits_{x\to0}\dfrac{1-\cos x}{x^2}$؟`),
      L(R`$\frac12$.`, R`$\frac12$.`, R`$\frac12$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'),
      L(R`Il reste la limite d’un produit : un facteur tend vers une limite finie, l’autre facteur $x$ tend vers… ?`, R`What remains is the limit of a product: one factor has a finite limit, the other factor $x$ tends to…?`, R`تبقى نهاية جداء: عامل يؤول إلى نهاية منتهية، والعامل الآخر $x$ يؤول إلى…؟`)]],
    [L(R`Répondre $\frac12$ : c’est la limite avec $x^2$ au dénominateur.`, R`Answering $\frac12$: that’s the limit with $x^2$ below.`, R`الإجابة بـ $\frac12$: هذه النهاية مع $x^2$ في المقام.`)],
    L(R`<p>$\dfrac{1-\cos x}{x}=x\cdot\dfrac{1-\cos x}{x^2}\xrightarrow[x\to0]{}0\times\frac12=0$.</p>`,
      R`<p>$\dfrac{1-\cos x}{x}=x\cdot\dfrac{1-\cos x}{x^2}\xrightarrow[x\to0]{}0\times\frac12=0$.</p>`,
      R`<p>$\dfrac{1-\cos x}{x}=x\cdot\dfrac{1-\cos x}{x^2}\xrightarrow[x\to0]{}0\times\frac12=0$.</p>`));

  add('k2-a1',
    [L(R`Fais apparaître deux limites de référence : $\frac{\tan(3x)}{3x}$ et $\frac{\sin(2x)}{2x}$ (ou son inverse).`, R`Make two reference limits appear: $\frac{\tan(3x)}{3x}$ and $\frac{\sin(2x)}{2x}$ (or its reciprocal).`, R`أظهر نهايتين مرجعيتين: $\frac{\tan(3x)}{3x}$ و$\frac{\sin(2x)}{2x}$ (أو مقلوبها).`),
     L(R`Les facteurs numériques qui restent forment un quotient : attention à ne pas l’inverser.`, R`The remaining numerical factors form a quotient: be careful not to invert it.`, R`العوامل العددية المتبقية تكوّن خارجا: احذر قلبه.`)],
    [[L('découper', 'split', 'التفكيك'),
      L(R`$\dfrac{\tan 3x}{\sin 2x}=\dfrac{\tan 3x}{3x}\cdot\dfrac{2x}{\sin 2x}\cdot\dfrac{3x}{2x}$.`, R`$\dfrac{\tan 3x}{\sin 2x}=\dfrac{\tan 3x}{3x}\cdot\dfrac{2x}{\sin 2x}\cdot\dfrac{3x}{2x}$.`, R`$\dfrac{\tan 3x}{\sin 2x}=\dfrac{\tan 3x}{3x}\cdot\dfrac{2x}{\sin 2x}\cdot\dfrac{3x}{2x}$.`),
      L(R`Vers quoi tendent $\frac{\tan 3x}{3x}$ et $\frac{2x}{\sin 2x}$ ?`, R`What do $\frac{\tan 3x}{3x}$ and $\frac{2x}{\sin 2x}$ tend to?`, R`إلى ماذا تؤول $\frac{\tan 3x}{3x}$ و$\frac{2x}{\sin 2x}$؟`),
      L(R`Toutes deux vers $1$.`, R`Both to $1$.`, R`كلتاهما إلى $1$.`)],
     [L('le facteur restant', 'the remaining factor', 'العامل المتبقي'),
      L(R`Simplifie $\frac{3x}{2x}$ (pour $x\neq0$) et multiplie les trois limites.`, R`Simplify $\frac{3x}{2x}$ (for $x\neq0$) and multiply the three limits.`, R`بسّط $\frac{3x}{2x}$ (من أجل $x\neq0$) واضرب النهايات الثلاث.`)]],
    [L(R`Inverser le quotient des coefficients.`, R`Inverting the quotient of the coefficients.`, R`قلب خارج المعاملين.`),
     L(R`Multiplier les coefficients au lieu de les diviser.`, R`Multiplying the coefficients instead of dividing them.`, R`ضرب المعاملين بدل قسمتهما.`)],
    L(R`<p>$$\frac{\tan 3x}{\sin 2x}=\frac{\tan 3x}{3x}\cdot\frac{2x}{\sin 2x}\cdot\frac32\xrightarrow[x\to0]{}1\cdot1\cdot\frac32=\frac32.$$</p>`,
      R`<p>$$\frac{\tan 3x}{\sin 2x}=\frac{\tan 3x}{3x}\cdot\frac{2x}{\sin 2x}\cdot\frac32\xrightarrow[x\to0]{}1\cdot1\cdot\frac32=\frac32.$$</p>`,
      R`<p>$$\frac{\tan 3x}{\sin 2x}=\frac{\tan 3x}{3x}\cdot\frac{2x}{\sin 2x}\cdot\frac32\xrightarrow[x\to0]{}1\cdot1\cdot\frac32=\frac32.$$</p>`));

  add('k2-a2',
    [L(R`La référence est $\lim\limits_{u\to0}\frac{1-\cos u}{u^2}=\frac12$. Avec $u=4x$, il faut $(4x)^2$ au dénominateur.`, R`The reference is $\lim\limits_{u\to0}\frac{1-\cos u}{u^2}=\frac12$. With $u=4x$, you need $(4x)^2$ below.`, R`المرجع هو $\lim\limits_{u\to0}\frac{1-\cos u}{u^2}=\frac12$. مع $u=4x$ يلزم $(4x)^2$ في المقام.`),
     L(R`Que vaut $(4x)^2$ en fonction de $x^2$ ?`, R`What is $(4x)^2$ in terms of $x^2$?`, R`كم يساوي $(4x)^2$ بدلالة $x^2$؟`)],
    [[L('ajuster le dénominateur', 'adjust the denominator', 'تعديل المقام'),
      L(R`$(4x)^2=16x^2$, donc $\dfrac{1-\cos 4x}{x^2}=16\cdot\dfrac{1-\cos 4x}{(4x)^2}$.`, R`$(4x)^2=16x^2$, so $\dfrac{1-\cos 4x}{x^2}=16\cdot\dfrac{1-\cos 4x}{(4x)^2}$.`, R`$(4x)^2=16x^2$، إذن $\dfrac{1-\cos 4x}{x^2}=16\cdot\dfrac{1-\cos 4x}{(4x)^2}$.`),
      L(R`Vers quoi tend $\dfrac{1-\cos 4x}{(4x)^2}$ ?`, R`What does $\dfrac{1-\cos 4x}{(4x)^2}$ tend to?`, R`إلى ماذا يؤول $\dfrac{1-\cos 4x}{(4x)^2}$؟`),
      L(R`$\frac12$, car $4x\to0$.`, R`$\frac12$, since $4x\to0$.`, R`$\frac12$، لأن $4x\to0$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'),
      L(R`Multiplie : $16\times\frac12$.`, R`Multiply: $16\times\frac12$.`, R`اضرب: $16\times\frac12$.`)]],
    [L(R`Écrire $4x^2$ au lieu de $(4x)^2=16x^2$.`, R`Writing $4x^2$ instead of $(4x)^2=16x^2$.`, R`كتابة $4x^2$ بدل $(4x)^2=16x^2$.`),
     L(R`Oublier le $\frac12$ de la limite de référence.`, R`Forgetting the $\frac12$ of the reference limit.`, R`نسيان $\frac12$ في النهاية المرجعية.`)],
    L(R`<p>$$\frac{1-\cos 4x}{x^2}=16\cdot\frac{1-\cos 4x}{(4x)^2}\xrightarrow[x\to0]{}16\cdot\frac12=8.$$</p>`,
      R`<p>$$\frac{1-\cos 4x}{x^2}=16\cdot\frac{1-\cos 4x}{(4x)^2}\xrightarrow[x\to0]{}16\cdot\frac12=8.$$</p>`,
      R`<p>$$\frac{1-\cos 4x}{x^2}=16\cdot\frac{1-\cos 4x}{(4x)^2}\xrightarrow[x\to0]{}16\cdot\frac12=8.$$</p>`));

  add('k2-a3',
    [L(R`En $x=1$, numérateur et dénominateur s’annulent : forme $\frac00$. Les deux polynômes sont donc divisibles par $x-1$.`, R`At $x=1$, numerator and denominator both vanish: form $\frac00$. So both polynomials are divisible by $x-1$.`, R`عند $x=1$ ينعدم البسط والمقام: الشكل $\frac00$. إذن الحدوديتان قابلتان للقسمة على $x-1$.`),
     L(R`Factorise chacun par $x-1$, simplifie, puis remplace $x$ par $1$.`, R`Factor each one by $x-1$, simplify, then substitute $x=1$.`, R`عمّل كلا منهما بـ $x-1$، بسّط، ثم عوّض $x$ بـ $1$.`)],
    [[L('factoriser', 'factor', 'التعميل'),
      L(R`$x^2-1=(x-1)(x+1)$.`, R`$x^2-1=(x-1)(x+1)$.`, R`$x^2-1=(x-1)(x+1)$.`),
      L(R`Factorise $x^2+x-2$.`, R`Factor $x^2+x-2$.`, R`عمّل $x^2+x-2$.`),
      L(R`$(x-1)(x+2)$.`, R`$(x-1)(x+2)$.`, R`$(x-1)(x+2)$.`)],
     [L('simplifier', 'simplify', 'التبسيط'),
      L(R`Pour $x\neq1$, la fraction vaut $\frac{x+2}{x+1}$ (attention à l’ordre). Cette fonction est continue en $1$ : calcule sa valeur.`, R`For $x\neq1$, the fraction equals $\frac{x+2}{x+1}$ (mind the order). This function is continuous at $1$: compute its value.`, R`من أجل $x\neq1$ الكسر يساوي $\frac{x+2}{x+1}$ (انتبه للترتيب). هذه الدالة متصلة في $1$: احسب قيمتها.`)]],
    [L(R`Conclure $0$ ou « pas de limite » devant $\frac00$.`, R`Concluding $0$ or “no limit” from $\frac00$.`, R`استنتاج $0$ أو «لا نهاية» أمام $\frac00$.`),
     L(R`Inverser la fraction simplifiée.`, R`Inverting the simplified fraction.`, R`قلب الكسر المبسط.`)],
    L(R`<p>Pour $x\neq1$ : $\dfrac{x^2+x-2}{x^2-1}=\dfrac{(x-1)(x+2)}{(x-1)(x+1)}=\dfrac{x+2}{x+1}$.</p><p>Cette fonction est continue en $1$, donc la limite vaut $\dfrac{1+2}{1+1}=\frac32$.</p>`,
      R`<p>For $x\neq1$: $\dfrac{x^2+x-2}{x^2-1}=\dfrac{(x-1)(x+2)}{(x-1)(x+1)}=\dfrac{x+2}{x+1}$.</p><p>This function is continuous at $1$, so the limit is $\dfrac{1+2}{1+1}=\frac32$.</p>`,
      R`<p>من أجل $x\neq1$: $\dfrac{x^2+x-2}{x^2-1}=\dfrac{(x-1)(x+2)}{(x-1)(x+1)}=\dfrac{x+2}{x+1}$.</p><p>هذه الدالة متصلة في $1$، إذن النهاية تساوي $\dfrac{1+2}{1+1}=\frac32$.</p>`));

  add('k2-m1',
    [L(R`Une somme au numérateur : divise numérateur et dénominateur par $x$ pour faire apparaître des quotients de référence.`, R`A sum in the numerator: divide top and bottom by $x$ to make reference quotients appear.`, R`مجموع في البسط: اقسم البسط والمقام على $x$ لإظهار خوارج مرجعية.`),
     L(R`Le terme $x$ seul compte autant que $\tan(2x)$ près de $0$ : ne l’oublie pas.`, R`The lone term $x$ matters as much as $\tan(2x)$ near $0$: don’t drop it.`, R`الحد $x$ وحده له نفس وزن $\tan(2x)$ قرب $0$: لا تهمله.`)],
    [[L('diviser par $x$', 'divide by $x$', 'القسمة على $x$'),
      L(R`$\dfrac{x+\tan 2x}{\sin 3x}=\dfrac{1+\frac{\tan 2x}{x}}{\frac{\sin 3x}{x}}$.`, R`$\dfrac{x+\tan 2x}{\sin 3x}=\dfrac{1+\frac{\tan 2x}{x}}{\frac{\sin 3x}{x}}$.`, R`$\dfrac{x+\tan 2x}{\sin 3x}=\dfrac{1+\frac{\tan 2x}{x}}{\frac{\sin 3x}{x}}$.`),
      L(R`Vers quoi tendent $\frac{\tan 2x}{x}$ et $\frac{\sin 3x}{x}$ ?`, R`What do $\frac{\tan 2x}{x}$ and $\frac{\sin 3x}{x}$ tend to?`, R`إلى ماذا تؤول $\frac{\tan 2x}{x}$ و$\frac{\sin 3x}{x}$؟`),
      L(R`$\frac{\tan 2x}{x}=2\cdot\frac{\tan 2x}{2x}\to2$ et $\frac{\sin 3x}{x}\to3$.`, R`$\frac{\tan 2x}{x}=2\cdot\frac{\tan 2x}{2x}\to2$ and $\frac{\sin 3x}{x}\to3$.`, R`$\frac{\tan 2x}{x}=2\cdot\frac{\tan 2x}{2x}\to2$ و$\frac{\sin 3x}{x}\to3$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'),
      L(R`Calcule la limite du numérateur $1+\frac{\tan 2x}{x}$, puis le quotient des deux limites.`, R`Find the limit of the numerator $1+\frac{\tan 2x}{x}$, then the quotient of both limits.`, R`احسب نهاية البسط $1+\frac{\tan 2x}{x}$ ثم خارج النهايتين.`)]],
    [L(R`Oublier le terme $x$ du numérateur (on trouverait $\frac23$).`, R`Dropping the $x$ in the numerator (you would get $\frac23$).`, R`إهمال الحد $x$ في البسط (نجد $\frac23$).`)],
    L(R`<p>$$\frac{x+\tan 2x}{\sin 3x}=\frac{1+\frac{\tan 2x}{x}}{\frac{\sin 3x}{x}}\xrightarrow[x\to0]{}\frac{1+2}{3}=1.$$</p>`,
      R`<p>$$\frac{x+\tan 2x}{\sin 3x}=\frac{1+\frac{\tan 2x}{x}}{\frac{\sin 3x}{x}}\xrightarrow[x\to0]{}\frac{1+2}{3}=1.$$</p>`,
      R`<p>$$\frac{x+\tan 2x}{\sin 3x}=\frac{1+\frac{\tan 2x}{x}}{\frac{\sin 3x}{x}}\xrightarrow[x\to0]{}\frac{1+2}{3}=1.$$</p>`));

  add('k2-m2',
    [L(R`Numérateur et dénominateur sont tous deux « de l’ordre de $x^2$ » près de $0$ : divise-les par $x^2$.`, R`Numerator and denominator are both “of order $x^2$” near $0$: divide them by $x^2$.`, R`البسط والمقام كلاهما «من رتبة $x^2$» قرب $0$: اقسمهما على $x^2$.`),
     L(R`Attention au signe : $\cos x-1=-(1-\cos x)$.`, R`Mind the sign: $\cos x-1=-(1-\cos x)$.`, R`انتبه للإشارة: $\cos x-1=-(1-\cos x)$.`)],
    [[L('diviser par $x^2$', 'divide by $x^2$', 'القسمة على $x^2$'),
      L(R`$\dfrac{x\sin x}{\cos x-1}=-\dfrac{\frac{\sin x}{x}}{\frac{1-\cos x}{x^2}}$.`, R`$\dfrac{x\sin x}{\cos x-1}=-\dfrac{\frac{\sin x}{x}}{\frac{1-\cos x}{x^2}}$.`, R`$\dfrac{x\sin x}{\cos x-1}=-\dfrac{\frac{\sin x}{x}}{\frac{1-\cos x}{x^2}}$.`),
      L(R`Vers quoi tendent $\frac{\sin x}{x}$ et $\frac{1-\cos x}{x^2}$ ?`, R`What do $\frac{\sin x}{x}$ and $\frac{1-\cos x}{x^2}$ tend to?`, R`إلى ماذا تؤول $\frac{\sin x}{x}$ و$\frac{1-\cos x}{x^2}$؟`),
      L(R`Respectivement $1$ et $\frac12$.`, R`Respectively $1$ and $\frac12$.`, R`على التوالي $1$ و$\frac12$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'),
      L(R`Diviser par $\frac12$ revient à multiplier par $2$. N’oublie pas le signe moins.`, R`Dividing by $\frac12$ means multiplying by $2$. Don’t forget the minus sign.`, R`القسمة على $\frac12$ تعني الضرب في $2$. لا تنس علامة الناقص.`)]],
    [L(R`Perdre le signe moins de $\cos x-1$.`, R`Losing the minus sign of $\cos x-1$.`, R`ضياع علامة الناقص في $\cos x-1$.`),
     L(R`Multiplier par $\frac12$ au lieu de diviser.`, R`Multiplying by $\frac12$ instead of dividing.`, R`الضرب في $\frac12$ بدل القسمة.`)],
    L(R`<p>$$\frac{x\sin x}{\cos x-1}=-\frac{\frac{\sin x}{x}}{\frac{1-\cos x}{x^2}}\xrightarrow[x\to0]{}-\frac{1}{1/2}=-2.$$</p>`,
      R`<p>$$\frac{x\sin x}{\cos x-1}=-\frac{\frac{\sin x}{x}}{\frac{1-\cos x}{x^2}}\xrightarrow[x\to0]{}-\frac{1}{1/2}=-2.$$</p>`,
      R`<p>$$\frac{x\sin x}{\cos x-1}=-\frac{\frac{\sin x}{x}}{\frac{1-\cos x}{x^2}}\xrightarrow[x\to0]{}-\frac{1}{1/2}=-2.$$</p>`));
})(window.SUITES);
