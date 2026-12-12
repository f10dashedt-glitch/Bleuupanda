/* Les suites · tutor help, challenges ch1 (u0 = 0, u(n+1) = 2/3 u(n) + 2) and ch2 (u0 = 2, u(n+1) = 4 − 3/u(n)). */
window.SUITES = window.SUITES || {};
(function (S) {
  const R = String.raw;
  const L = (fr, en, ar) => ({ fr, en, ar });
  S.tutor = S.tutor || {};
  const add = (id, hints, steps, mistakes, solution) => {
    S.tutor[id] = { hints, guidedSteps: steps.map(([goal, text, q, a]) => ({ goal, text, check: q ? { q, a } : undefined })), commonMistakes: mistakes, completeSolution: solution };
  };

  /* ───── ch1 · u0 = 0, u(n+1) = 2/3 u(n) + 2 ───── */
  add('ch1-q1',
    [L(R`L’hérédité part de l’hypothèse au rang $n$ et applique, membre à membre, les opérations qui transforment $u_n$ en $u_{n+1}$.`, R`The inductive step starts from the hypothesis at rank $n$ and applies, to every side, the operations that turn $u_n$ into $u_{n+1}$.`, R`الوراثة تنطلق من الفرضية في الرتبة $n$ وتطبق على كل الأطراف العمليات التي تحول $u_n$ إلى $u_{n+1}$.`),
     L(R`Ici : multiplier par $\frac23$ (positif, l’ordre est conservé), puis ajouter $2$. N’oublie aucune des deux opérations.`, R`Here: multiply by $\frac23$ (positive, order preserved), then add $2$. Don’t skip either operation.`, R`هنا: الضرب في $\frac23$ (موجب، الترتيب محفوظ) ثم إضافة $2$. لا تنس أيا من العمليتين.`)],
    [[L('multiplier', 'multiply', 'الضرب'),
      L(R`De $0\le u_n<6$ on tire, en multipliant par $\frac23>0$, un encadrement de $\frac23u_n$.`, R`From $0\le u_n<6$, multiplying by $\frac23>0$ gives bounds on $\frac23u_n$.`, R`من $0\le u_n<6$، بالضرب في $\frac23>0$ نحصل على تأطير لـ $\frac23u_n$.`),
      L(R`Quelles sont ces bornes ?`, R`What are those bounds?`, R`ما هذان الحدان؟`),
      L(R`$0$ et $4$ (la borne $4$ reste stricte).`, R`$0$ and $4$ (the bound $4$ stays strict).`, R`$0$ و$4$ (الحد $4$ يبقى قطعيا).`)],
     [L('ajouter et conclure', 'add and conclude', 'الإضافة والاستنتاج'),
      L(R`Ajoute $2$ aux trois membres et vérifie que le résultat est bien inclus dans $[0,6[$. Pourquoi « la suite est croissante » ne peut-il pas servir ici ?`, R`Add $2$ to all three sides and check the result lies in $[0,6[$. Why can’t “the sequence is increasing” be used here?`, R`أضف $2$ إلى الأطراف الثلاثة وتحقق أن النتيجة داخل $[0,6[$. لماذا لا يمكن استعمال «المتتالية تزايدية» هنا؟`)]],
    [L(R`Oublier le « $+2$ ».`, R`Forgetting the “$+2$”.`, R`نسيان «$+2$».`),
     L(R`Utiliser la croissance, qui n’est pas encore prouvée (elle se démontre justement avec $u_n<6$).`, R`Using monotonicity, not yet proved (it is proved precisely with $u_n<6$).`, R`استعمال التزايد الذي لم يثبت بعد (يُثبت بالضبط بـ $u_n<6$).`)],
    L(R`<p><strong>Initialisation.</strong> $u_0=0\in[0,6[$.</p><p><strong>Hérédité.</strong> Si $0\le u_n<6$, alors $0\le\frac{2}{3}u_n<4$, donc $2\le u_{n+1}<6$ ; en particulier $0\le u_{n+1}<6$.</p><p><strong>Conclusion.</strong> $0\le u_n<6$ pour tout $n$.</p>`,
      R`<p><strong>Base case.</strong> $u_0=0\in[0,6[$.</p><p><strong>Inductive step.</strong> If $0\le u_n<6$, then $0\le\frac{2}{3}u_n<4$, so $2\le u_{n+1}<6$; in particular $0\le u_{n+1}<6$.</p><p><strong>Conclusion.</strong> $0\le u_n<6$ for every $n$.</p>`,
      R`<p><strong>التحقق.</strong> $u_0=0\in[0,6[$.</p><p><strong>الوراثة.</strong> إذا كان $0\le u_n<6$ فإن $0\le\frac{2}{3}u_n<4$، إذن $2\le u_{n+1}<6$؛ وبالخصوص $0\le u_{n+1}<6$.</p><p><strong>الخلاصة.</strong> $0\le u_n<6$ لكل $n$.</p>`));

  add('ch1-q2',
    [L(R`Le sens de variation se lit sur le signe de $u_{n+1}-u_n$, pas sur la valeur du coefficient $\frac23$.`, R`Monotonicity is read from the sign of $u_{n+1}-u_n$, not from the value of the coefficient $\frac23$.`, R`منحى التغير يُقرأ من إشارة $u_{n+1}-u_n$ وليس من قيمة المعامل $\frac23$.`),
     L(R`Mets la différence sur un seul dénominateur, puis utilise le résultat de la question précédente.`, R`Put the difference over a single denominator, then use the previous question’s result.`, R`اكتب الفرق على مقام واحد ثم استعمل نتيجة السؤال السابق.`)],
    [[L('calculer la différence', 'compute the difference', 'حساب الفرق'),
      L(R`$u_{n+1}-u_n=\frac23u_n+2-u_n=2-\frac13u_n$.`, R`$u_{n+1}-u_n=\frac23u_n+2-u_n=2-\frac13u_n$.`, R`$u_{n+1}-u_n=\frac23u_n+2-u_n=2-\frac13u_n$.`),
      L(R`Écris $2-\frac13u_n$ sur le dénominateur $3$. Attention à l’ordre des termes au numérateur.`, R`Write $2-\frac13u_n$ over the denominator $3$. Mind the order of terms in the numerator.`, R`اكتب $2-\frac13u_n$ على المقام $3$. انتبه لترتيب الحدود في البسط.`),
      L(R`Le numérateur est « $6$ moins $u_n$ ».`, R`The numerator is “$6$ minus $u_n$”.`, R`البسط هو «$6$ ناقص $u_n$».`)],
     [L('signe', 'sign', 'الإشارة'),
      L(R`La question 1 donne une inégalité stricte sur $u_n$ : quel est donc le signe du numérateur ? Conclus, en disant si c’est strict.`, R`Question 1 gives a strict inequality on $u_n$: so what is the numerator’s sign? Conclude, saying whether it is strict.`, R`السؤال 1 يعطي متفاوتة قطعية على $u_n$: ما إشارة البسط إذن؟ استنتج مع تحديد القطعية.`)]],
    [L(R`Déduire le sens de variation de $a=\frac23<1$.`, R`Deducing monotonicity from $a=\frac23<1$.`, R`استنتاج منحى التغير من $a=\frac23<1$.`),
     L(R`Une erreur de signe : écrire $u_n-6$ au lieu de $6-u_n$.`, R`A sign error: writing $u_n-6$ instead of $6-u_n$.`, R`خطأ في الإشارة: كتابة $u_n-6$ بدل $6-u_n$.`)],
    L(R`<p>$u_{n+1}-u_n=2-\frac13u_n=\dfrac{6-u_n}{3}>0$, car $u_n<6$ (question 1).</p><p>La suite est strictement croissante.</p>`,
      R`<p>$u_{n+1}-u_n=2-\frac13u_n=\dfrac{6-u_n}{3}>0$, since $u_n<6$ (question 1).</p><p>The sequence is strictly increasing.</p>`,
      R`<p>$u_{n+1}-u_n=2-\frac13u_n=\dfrac{6-u_n}{3}>0$، لأن $u_n<6$ (السؤال 1).</p><p>المتتالية تزايدية قطعا.</p>`));

  add('ch1-q3',
    [L(R`Méthode du point fixe : résous $\ell=\frac23\ell+2$, puis pose $v_n=u_n-\ell$.`, R`Fixed-point method: solve $\ell=\frac23\ell+2$, then set $v_n=u_n-\ell$.`, R`طريقة النقطة الصامدة: حل $\ell=\frac23\ell+2$ ثم ضع $v_n=u_n-\ell$.`),
     L(R`Teste ta formule finale en $n=0$ : elle doit redonner $u_0=0$.`, R`Test your final formula at $n=0$: it must give back $u_0=0$.`, R`اختبر صيغتك النهائية عند $n=0$: يجب أن تعطي $u_0=0$.`)],
    [[L('point fixe', 'fixed point', 'النقطة الصامدة'),
      L(R`$\ell=\frac23\ell+2\iff\frac13\ell=2\iff\ell=6$.`, R`$\ell=\frac23\ell+2\iff\frac13\ell=2\iff\ell=6$.`, R`$\ell=\frac23\ell+2\iff\frac13\ell=2\iff\ell=6$.`),
      L(R`Que vaut $v_0=u_0-6$ ?`, R`What is $v_0=u_0-6$?`, R`ما قيمة $v_0=u_0-6$؟`),
      L(R`$v_0=-6$ (négatif).`, R`$v_0=-6$ (negative).`, R`$v_0=-6$ (سالب).`)],
     [L('revenir à $u_n$', 'back to $u_n$', 'الرجوع إلى $u_n$'),
      L(R`$(v_n)$ est géométrique de raison $\frac23$ : $v_n=v_0\left(\frac23\right)^n$. Il reste à écrire $u_n=v_n+6$ et à tester $n=0$ et $n=1$ ($u_1=2$).`, R`$(v_n)$ is geometric with ratio $\frac23$: $v_n=v_0\left(\frac23\right)^n$. Now write $u_n=v_n+6$ and test $n=0$ and $n=1$ ($u_1=2$).`, R`$(v_n)$ هندسية أساسها $\frac23$: $v_n=v_0\left(\frac23\right)^n$. يبقى كتابة $u_n=v_n+6$ واختبار $n=0$ و$n=1$ ($u_1=2$).`)]],
    [L(R`Se tromper sur le signe de $v_0$, ou oublier de rajouter $\ell$.`, R`Getting the sign of $v_0$ wrong, or forgetting to add $\ell$ back.`, R`الخطأ في إشارة $v_0$ أو نسيان إضافة $\ell$.`)],
    L(R`<p>$\ell=\dfrac{2}{1-\frac23}=6$ ; $v_n=u_n-6$ vérifie $v_{n+1}=\frac23v_n$ et $v_0=-6$, donc $v_n=-6\left(\frac23\right)^n$.</p><p>$$u_n=6-6\left(\frac{2}{3}\right)^n.$$</p><p>Contrôle : $u_0=0$, $u_1=6-4=2$.</p>`,
      R`<p>$\ell=\dfrac{2}{1-\frac23}=6$; $v_n=u_n-6$ satisfies $v_{n+1}=\frac23v_n$ and $v_0=-6$, so $v_n=-6\left(\frac23\right)^n$.</p><p>$$u_n=6-6\left(\frac{2}{3}\right)^n.$$</p><p>Check: $u_0=0$, $u_1=6-4=2$.</p>`,
      R`<p>$\ell=\dfrac{2}{1-\frac23}=6$؛ $v_n=u_n-6$ تحقق $v_{n+1}=\frac23v_n$ و$v_0=-6$، إذن $v_n=-6\left(\frac23\right)^n$.</p><p>$$u_n=6-6\left(\frac{2}{3}\right)^n.$$</p><p>تحقق: $u_0=0$، $u_1=6-4=2$.</p>`));

  add('ch1-q4',
    [L(R`Somme terme à terme : $S_n=\displaystyle\sum_{k=0}^{n}6-6\sum_{k=0}^{n}\left(\frac23\right)^k$. Il y a $n+1$ termes.`, R`Sum term by term: $S_n=\displaystyle\sum_{k=0}^{n}6-6\sum_{k=0}^{n}\left(\frac23\right)^k$. There are $n+1$ terms.`, R`اجمع حدا حدا: $S_n=\displaystyle\sum_{k=0}^{n}6-6\sum_{k=0}^{n}\left(\frac23\right)^k$. يوجد $n+1$ حدا.`),
     L(R`Teste ta formule avec $S_0=u_0=0$ et $S_1=u_0+u_1=2$.`, R`Test your formula with $S_0=u_0=0$ and $S_1=u_0+u_1=2$.`, R`اختبر صيغتك بـ $S_0=u_0=0$ و$S_1=u_0+u_1=2$.`)],
    [[L('somme géométrique', 'geometric sum', 'المجموع الهندسي'),
      L(R`$\displaystyle\sum_{k=0}^{n}\left(\frac23\right)^k=\frac{1-\left(\frac23\right)^{n+1}}{1-\frac23}$.`, R`$\displaystyle\sum_{k=0}^{n}\left(\frac23\right)^k=\frac{1-\left(\frac23\right)^{n+1}}{1-\frac23}$.`, R`$\displaystyle\sum_{k=0}^{n}\left(\frac23\right)^k=\frac{1-\left(\frac23\right)^{n+1}}{1-\frac23}$.`),
      L(R`Diviser par $1-\frac23$ revient à multiplier par combien ?`, R`Dividing by $1-\frac23$ amounts to multiplying by what?`, R`القسمة على $1-\frac23$ تعني الضرب في كم؟`),
      L(R`Par $3$.`, R`By $3$.`, R`في $3$.`)],
     [L('assembler', 'put it together', 'التجميع'),
      L(R`$S_n=6(n+1)-18\left(1-\left(\frac23\right)^{n+1}\right)$. Développe, regroupe les constantes, puis teste $n=0$.`, R`$S_n=6(n+1)-18\left(1-\left(\frac23\right)^{n+1}\right)$. Expand, collect constants, then test $n=0$.`, R`$S_n=6(n+1)-18\left(1-\left(\frac23\right)^{n+1}\right)$. انشر واجمع الثوابت ثم اختبر $n=0$.`)]],
    [L(R`Oublier le facteur $\frac{1}{1-q}=3$.`, R`Forgetting the factor $\frac{1}{1-q}=3$.`, R`نسيان العامل $\frac{1}{1-q}=3$.`),
     L(R`Mettre l’exposant $n$ au lieu de $n+1$.`, R`Using exponent $n$ instead of $n+1$.`, R`وضع الأس $n$ بدل $n+1$.`)],
    L(R`<p>$$S_n=\sum_{k=0}^{n}\left(6-6\left(\tfrac23\right)^k\right)=6(n+1)-6\cdot\frac{1-\left(\frac23\right)^{n+1}}{\frac13}=6(n+1)-18+18\left(\frac23\right)^{n+1}.$$</p><p>Donc $S_n=6n-12+18\left(\dfrac{2}{3}\right)^{n+1}$. Contrôle : $S_0=-12+12=0$ et $S_1=-6+8=2$.</p>`,
      R`<p>$$S_n=\sum_{k=0}^{n}\left(6-6\left(\tfrac23\right)^k\right)=6(n+1)-6\cdot\frac{1-\left(\frac23\right)^{n+1}}{\frac13}=6(n+1)-18+18\left(\frac23\right)^{n+1}.$$</p><p>So $S_n=6n-12+18\left(\dfrac{2}{3}\right)^{n+1}$. Check: $S_0=-12+12=0$ and $S_1=-6+8=2$.</p>`,
      R`<p>$$S_n=\sum_{k=0}^{n}\left(6-6\left(\tfrac23\right)^k\right)=6(n+1)-6\cdot\frac{1-\left(\frac23\right)^{n+1}}{\frac13}=6(n+1)-18+18\left(\frac23\right)^{n+1}.$$</p><p>إذن $S_n=6n-12+18\left(\dfrac{2}{3}\right)^{n+1}$. تحقق: $S_0=-12+12=0$ و$S_1=-6+8=2$.</p>`));

  add('ch1-q5',
    [L(R`Avec la forme explicite, traduis $u_n>5{,}9$ en une inégalité sur $\left(\frac23\right)^n$.`, R`With the explicit form, turn $u_n>5.9$ into an inequality on $\left(\frac23\right)^n$.`, R`باستعمال الصيغة الصريحة، ترجم $u_n>5{,}9$ إلى متفاوتة على $\left(\frac23\right)^n$.`),
     L(R`Comme $\left(\frac23\right)^n$ décroît, il suffit de trouver le premier rang où l’inégalité est vraie : calcule quelques puissances avec soin.`, R`Since $\left(\frac23\right)^n$ decreases, find the first rank where the inequality holds: compute a few powers carefully.`, R`بما أن $\left(\frac23\right)^n$ تناقصية، يكفي إيجاد أول رتبة تتحقق فيها المتفاوتة: احسب بعض القوى بعناية.`)],
    [[L('traduire', 'translate', 'الترجمة'),
      L(R`$6-6\left(\frac23\right)^n>5{,}9\iff6\left(\frac23\right)^n<0{,}1\iff\left(\frac23\right)^n<\frac{1}{60}$.`, R`$6-6\left(\frac23\right)^n>5.9\iff6\left(\frac23\right)^n<0.1\iff\left(\frac23\right)^n<\frac{1}{60}$.`, R`$6-6\left(\frac23\right)^n>5{,}9\iff6\left(\frac23\right)^n<0{,}1\iff\left(\frac23\right)^n<\frac{1}{60}$.`),
      L(R`Que vaut $\frac1{60}$ environ ?`, R`Roughly what is $\frac1{60}$?`, R`كم يساوي $\frac1{60}$ تقريبا؟`),
      L(R`$\approx0{,}0167$.`, R`$\approx0.0167$.`, R`$\approx0{,}0167$.`)],
     [L('tester les rangs', 'test the ranks', 'اختبار الرتب'),
      L(R`$\left(\frac23\right)^{10}=\frac{1024}{59049}\approx0{,}0173$ : est-ce assez petit ? Calcule la puissance suivante et conclus.`, R`$\left(\frac23\right)^{10}=\frac{1024}{59049}\approx0.0173$: is that small enough? Compute the next power and conclude.`, R`$\left(\frac23\right)^{10}=\frac{1024}{59049}\approx0{,}0173$: هل هذا صغير بما يكفي؟ احسب القوة الموالية واستنتج.`)]],
    [L(R`Arrondir trop tôt : $0{,}0173$ et $0{,}0167$ sont proches, il faut au moins trois chiffres significatifs.`, R`Rounding too early: $0.0173$ and $0.0167$ are close, at least three significant figures are needed.`, R`التقريب المبكر: $0{,}0173$ و$0{,}0167$ قريبان، نحتاج ثلاثة أرقام معنوية على الأقل.`)],
    L(R`<p>$u_n>5{,}9\iff\left(\frac23\right)^n<\frac{1}{60}\approx0{,}0167$.</p><p>$\left(\frac23\right)^{10}\approx0{,}0173$ ne convient pas ; $\left(\frac23\right)^{11}\approx0{,}0116$ convient, et la suite $\left(\frac23\right)^n$ décroît. Donc $n=11$ ($u_{10}\approx5{,}896$, $u_{11}\approx5{,}931$).</p>`,
      R`<p>$u_n>5.9\iff\left(\frac23\right)^n<\frac{1}{60}\approx0.0167$.</p><p>$\left(\frac23\right)^{10}\approx0.0173$ does not work; $\left(\frac23\right)^{11}\approx0.0116$ does, and $\left(\frac23\right)^n$ decreases. So $n=11$ ($u_{10}\approx5.896$, $u_{11}\approx5.931$).</p>`,
      R`<p>$u_n>5{,}9\iff\left(\frac23\right)^n<\frac{1}{60}\approx0{,}0167$.</p><p>$\left(\frac23\right)^{10}\approx0{,}0173$ لا يصلح؛ $\left(\frac23\right)^{11}\approx0{,}0116$ يصلح، و$\left(\frac23\right)^n$ تناقصية. إذن $n=11$ ($u_{10}\approx5{,}896$، $u_{11}\approx5{,}931$).</p>`));

  add('ch1-q6',
    [L(R`Exprime $w_{n+1}=u_{n+2}-u_{n+1}$ avec la relation de récurrence appliquée deux fois : le « $+2$ » disparaît.`, R`Express $w_{n+1}=u_{n+2}-u_{n+1}$ using the recurrence twice: the “$+2$” cancels.`, R`عبّر عن $w_{n+1}=u_{n+2}-u_{n+1}$ باستعمال علاقة الترجع مرتين: يختفي «$+2$».`),
     L(R`Calcule aussi $w_0$ et $w_1$ pour vérifier si c’est l’écart ou le rapport qui est constant.`, R`Also compute $w_0$ and $w_1$ to see whether the gap or the ratio is constant.`, R`احسب أيضا $w_0$ و$w_1$ لمعرفة هل الفرق أم النسبة هي الثابتة.`)],
    [[L('relation sur $w_n$', 'relation on $w_n$', 'علاقة على $w_n$'),
      L(R`$w_{n+1}=\left(\frac23u_{n+1}+2\right)-\left(\frac23u_n+2\right)=\frac23(u_{n+1}-u_n)$.`, R`$w_{n+1}=\left(\frac23u_{n+1}+2\right)-\left(\frac23u_n+2\right)=\frac23(u_{n+1}-u_n)$.`, R`$w_{n+1}=\left(\frac23u_{n+1}+2\right)-\left(\frac23u_n+2\right)=\frac23(u_{n+1}-u_n)$.`),
      L(R`Que valent $w_0$ et $w_1$ ?`, R`What are $w_0$ and $w_1$?`, R`ما قيمتا $w_0$ و$w_1$؟`),
      L(R`$w_0=u_1-u_0$ et $w_1=u_2-u_1=\frac{10}{3}-2=\frac43$.`, R`$w_0=u_1-u_0$ and $w_1=u_2-u_1=\frac{10}{3}-2=\frac43$.`, R`$w_0=u_1-u_0$ و$w_1=u_2-u_1=\frac{10}{3}-2=\frac43$.`)],
     [L('conclure', 'conclude', 'الاستنتاج'),
      L(R`Tu as $w_{n+1}=q\,w_n$ : donne la nature, la raison et le premier terme (calcule $u_1-u_0$).`, R`You have $w_{n+1}=q\,w_n$: give the type, the ratio and the first term (compute $u_1-u_0$).`, R`لديك $w_{n+1}=q\,w_n$: أعط النوع والأساس والحد الأول (احسب $u_1-u_0$).`)]],
    [L(R`Inverser la raison ($\frac32$ au lieu de $\frac23$).`, R`Inverting the ratio ($\frac32$ instead of $\frac23$).`, R`قلب الأساس ($\frac32$ بدل $\frac23$).`),
     L(R`Confondre $w_0$ avec $\ell=6$.`, R`Confusing $w_0$ with $\ell=6$.`, R`الخلط بين $w_0$ و$\ell=6$.`)],
    L(R`<p>$w_{n+1}=u_{n+2}-u_{n+1}=\frac23(u_{n+1}-u_n)=\frac{2}{3}w_n$ (le $+2$ se simplifie), et $w_0=u_1-u_0=2$.</p><p>$(w_n)$ est géométrique de raison $\frac23$, avec $w_0=2$ : $w_n=2\left(\frac23\right)^n>0$, ce qui confirme la croissance de $(u_n)$.</p>`,
      R`<p>$w_{n+1}=u_{n+2}-u_{n+1}=\frac23(u_{n+1}-u_n)=\frac{2}{3}w_n$ (the $+2$ cancels), and $w_0=u_1-u_0=2$.</p><p>$(w_n)$ is geometric with ratio $\frac23$, with $w_0=2$: $w_n=2\left(\frac23\right)^n>0$, which confirms that $(u_n)$ increases.</p>`,
      R`<p>$w_{n+1}=u_{n+2}-u_{n+1}=\frac23(u_{n+1}-u_n)=\frac{2}{3}w_n$ (يُختزل $+2$)، و$w_0=u_1-u_0=2$.</p><p>$(w_n)$ هندسية أساسها $\frac23$ مع $w_0=2$: $w_n=2\left(\frac23\right)^n>0$، وهذا يؤكد تزايد $(u_n)$.</p>`));

  /* ───── ch2 · u0 = 2, u(n+1) = 4 − 3/u(n), stable interval [2,3] ───── */
  add('ch2-q2',
    [L(R`Calcule $4-\frac{3}{u_n}-u_n$ et mets tout sur le dénominateur $u_n$.`, R`Compute $4-\frac{3}{u_n}-u_n$ and put everything over the denominator $u_n$.`, R`احسب $4-\frac{3}{u_n}-u_n$ واكتب كل شيء على المقام $u_n$.`),
     L(R`Factorise le trinôme obtenu (ses racines sont évidentes), puis étudie le signe de chaque facteur sur $[2,3]$.`, R`Factor the resulting quadratic (its roots are obvious), then study each factor’s sign on $[2,3]$.`, R`عمّل ثلاثي الحدود المحصل عليه (جذراه واضحان)، ثم ادرس إشارة كل عامل على $[2,3]$.`)],
    [[L('dénominateur commun', 'common denominator', 'المقام المشترك'),
      L(R`$u_{n+1}-u_n=\dfrac{4u_n-3-u_n^2}{u_n}=\dfrac{-(u_n^2-4u_n+3)}{u_n}$.`, R`$u_{n+1}-u_n=\dfrac{4u_n-3-u_n^2}{u_n}=\dfrac{-(u_n^2-4u_n+3)}{u_n}$.`, R`$u_{n+1}-u_n=\dfrac{4u_n-3-u_n^2}{u_n}=\dfrac{-(u_n^2-4u_n+3)}{u_n}$.`),
      L(R`Factorise $x^2-4x+3$.`, R`Factor $x^2-4x+3$.`, R`عمّل $x^2-4x+3$.`),
      L(R`$(x-1)(x-3)$ (racines $1$ et $3$).`, R`$(x-1)(x-3)$ (roots $1$ and $3$).`, R`$(x-1)(x-3)$ (الجذران $1$ و$3$).`)],
     [L('signe sur l’intervalle', 'sign on the interval', 'الإشارة على المجال'),
      L(R`Pour $u_n\in[2,3]$ : signe de $u_n-1$ ? de $u_n-3$ ? de $u_n$ ? N’oublie pas le signe moins devant, puis conclus sur le sens de variation.`, R`For $u_n\in[2,3]$: sign of $u_n-1$? of $u_n-3$? of $u_n$? Don’t forget the leading minus sign, then conclude on monotonicity.`, R`من أجل $u_n\in[2,3]$: ما إشارة $u_n-1$؟ و$u_n-3$؟ و$u_n$؟ لا تنس علامة الناقص في المقدمة، ثم استنتج منحى التغير.`)]],
    [L(R`Perdre le signe moins en réduisant au même dénominateur.`, R`Losing the minus sign when using a common denominator.`, R`ضياع علامة الناقص عند توحيد المقامات.`),
     L(R`Conclure à partir de la seule comparaison $u_1>u_0$.`, R`Concluding from the single comparison $u_1>u_0$.`, R`الاستنتاج من مقارنة واحدة $u_1>u_0$.`)],
    L(R`<p>$$u_{n+1}-u_n=4-\frac{3}{u_n}-u_n=\frac{-(u_n^2-4u_n+3)}{u_n}=-\frac{(u_n-1)(u_n-3)}{u_n}.$$</p><p>Sur $[2,3]$ : $u_n-1>0$, $u_n-3\le0$, $u_n>0$, donc $-\dfrac{(u_n-1)(u_n-3)}{u_n}\ge 0$ : la suite est croissante.</p>`,
      R`<p>$$u_{n+1}-u_n=4-\frac{3}{u_n}-u_n=\frac{-(u_n^2-4u_n+3)}{u_n}=-\frac{(u_n-1)(u_n-3)}{u_n}.$$</p><p>On $[2,3]$: $u_n-1>0$, $u_n-3\le0$, $u_n>0$, so $-\dfrac{(u_n-1)(u_n-3)}{u_n}\ge 0$: the sequence is increasing.</p>`,
      R`<p>$$u_{n+1}-u_n=4-\frac{3}{u_n}-u_n=\frac{-(u_n^2-4u_n+3)}{u_n}=-\frac{(u_n-1)(u_n-3)}{u_n}.$$</p><p>على $[2,3]$: $u_n-1>0$، $u_n-3\le0$، $u_n>0$، إذن $-\dfrac{(u_n-1)(u_n-3)}{u_n}\ge 0$: المتتالية تزايدية.</p>`));

  add('ch2-q3',
    [L(R`Croissante et $u_n\le3$ : la suite converge, et sa limite est dans l’intervalle stable.`, R`Increasing and $u_n\le3$: the sequence converges, and its limit lies in the stable interval.`, R`تزايدية و$u_n\le3$: المتتالية متقاربة ونهايتها في المجال المستقر.`),
     L(R`Passe à la limite dans $u_{n+1}=4-\frac{3}{u_n}$ (continuité en $\ell>0$) et trie les solutions avec l’intervalle.`, R`Take the limit in $u_{n+1}=4-\frac{3}{u_n}$ (continuity at $\ell>0$) and sort the solutions with the interval.`, R`مرّر إلى النهاية في $u_{n+1}=4-\frac{3}{u_n}$ (الاتصال في $\ell>0$) وفرز الحلول بالمجال.`)],
    [[L('existence', 'existence', 'الوجود'),
      L(R`Croissante et majorée : $(u_n)$ converge vers $\ell$, et $\ell\ge2$ (car $u_n\ge u_0=2$).`, R`Increasing and bounded above: $(u_n)$ converges to $\ell$, and $\ell\ge2$ (since $u_n\ge u_0=2$).`, R`تزايدية ومكبورة: $(u_n)$ تتقارب نحو $\ell$، و$\ell\ge2$ (لأن $u_n\ge u_0=2$).`),
      L(R`Pourquoi $\frac52$ (la valeur de $u_1$) n’est-il pas la limite ?`, R`Why isn’t $\frac52$ (the value of $u_1$) the limit?`, R`لماذا ليست $\frac52$ (قيمة $u_1$) هي النهاية؟`),
      L(R`$4-\frac{3}{5/2}=\frac{14}{5}\neq\frac52$ : ce n’est pas un point fixe, la suite continue de croître.`, R`$4-\frac{3}{5/2}=\frac{14}{5}\neq\frac52$: not a fixed point, the sequence keeps rising.`, R`$4-\frac{3}{5/2}=\frac{14}{5}\neq\frac52$: ليست نقطة صامدة، والمتتالية تواصل التزايد.`)],
     [L('point fixe', 'fixed point', 'النقطة الصامدة'),
      L(R`$\ell=4-\frac3\ell\iff\ell^2-4\ell+3=0\iff(\ell-1)(\ell-3)=0$. Laquelle des deux solutions est compatible avec $\ell\ge2$ ?`, R`$\ell=4-\frac3\ell\iff\ell^2-4\ell+3=0\iff(\ell-1)(\ell-3)=0$. Which solution is compatible with $\ell\ge2$?`, R`$\ell=4-\frac3\ell\iff\ell^2-4\ell+3=0\iff(\ell-1)(\ell-3)=0$. أي الحلين يتوافق مع $\ell\ge2$؟`)]],
    [L(R`Donner les deux points fixes comme limite : la limite est unique.`, R`Giving both fixed points as the limit: the limit is unique.`, R`إعطاء النقطتين الصامدتين نهايةً: النهاية وحيدة.`)],
    L(R`<p>Croissante et majorée, $(u_n)$ converge vers $\ell\in[2,3]$. $f:x\mapsto4-\frac3x$ est continue en $\ell>0$, donc $\ell=4-\frac3\ell$, soit $(\ell-1)(\ell-3)=0$.</p><p>$1\notin[2,3]$, donc la limite est $3$.</p>`,
      R`<p>Increasing and bounded above, $(u_n)$ converges to $\ell\in[2,3]$. $f:x\mapsto4-\frac3x$ is continuous at $\ell>0$, so $\ell=4-\frac3\ell$, i.e. $(\ell-1)(\ell-3)=0$.</p><p>$1\notin[2,3]$, so the limit is $3$.</p>`,
      R`<p>تزايدية ومكبورة، إذن $(u_n)$ تتقارب نحو $\ell\in[2,3]$. $f:x\mapsto4-\frac3x$ متصلة في $\ell>0$، إذن $\ell=4-\frac3\ell$، أي $(\ell-1)(\ell-3)=0$.</p><p>$1\notin[2,3]$، إذن النهاية هي $3$.</p>`));

  add('ch2-q4',
    [L(R`Calcule séparément $u_{n+1}-3$ et $u_{n+1}-1$ en fonction de $u_n$, puis fais leur quotient.`, R`Compute $u_{n+1}-3$ and $u_{n+1}-1$ separately in terms of $u_n$, then take their quotient.`, R`احسب $u_{n+1}-3$ و$u_{n+1}-1$ كلا على حدة بدلالة $u_n$ ثم خذ خارجهما.`),
     L(R`Contrôle numérique : calcule $v_0$ et $v_1$ (avec $u_1=\frac52$).`, R`Numerical check: compute $v_0$ and $v_1$ (with $u_1=\frac52$).`, R`تحقق عددي: احسب $v_0$ و$v_1$ (مع $u_1=\frac52$).`)],
    [[L('numérateur et dénominateur', 'numerator and denominator', 'البسط والمقام'),
      L(R`$u_{n+1}-3=1-\frac{3}{u_n}=\dfrac{u_n-3}{u_n}$.`, R`$u_{n+1}-3=1-\frac{3}{u_n}=\dfrac{u_n-3}{u_n}$.`, R`$u_{n+1}-3=1-\frac{3}{u_n}=\dfrac{u_n-3}{u_n}$.`),
      L(R`Que vaut $u_{n+1}-1$ ?`, R`What is $u_{n+1}-1$?`, R`ما قيمة $u_{n+1}-1$؟`),
      L(R`$3-\frac{3}{u_n}=\dfrac{3(u_n-1)}{u_n}$.`, R`$3-\frac{3}{u_n}=\dfrac{3(u_n-1)}{u_n}$.`, R`$3-\frac{3}{u_n}=\dfrac{3(u_n-1)}{u_n}$.`)],
     [L('quotient', 'quotient', 'الخارج'),
      L(R`Fais le quotient : les $u_n$ se simplifient et il reste un facteur constant devant $v_n$. Calcule aussi $v_0=\frac{u_0-3}{u_0-1}$ et vérifie avec $v_1$.`, R`Take the quotient: the $u_n$ cancel and a constant factor remains in front of $v_n$. Also compute $v_0=\frac{u_0-3}{u_0-1}$ and check with $v_1$.`, R`خذ الخارج: يُختزل $u_n$ ويبقى عامل ثابت أمام $v_n$. احسب أيضا $v_0=\frac{u_0-3}{u_0-1}$ وتحقق بـ $v_1$.`)]],
    [L(R`Inverser la raison ($3$ au lieu de son inverse).`, R`Inverting the ratio ($3$ instead of its reciprocal).`, R`قلب الأساس ($3$ بدل مقلوبه).`)],
    L(R`<p>$u_{n+1}-3=\dfrac{u_n-3}{u_n}$ et $u_{n+1}-1=\dfrac{3(u_n-1)}{u_n}$, donc $v_{n+1}=\dfrac{1}{3}\cdot\dfrac{u_n-3}{u_n-1}=\frac{1}{3}v_n$.</p><p>Et $v_0=\frac{2-3}{2-1}=-1$. $(v_n)$ est géométrique de raison $\frac13$, avec $v_0=-1$. Contrôle : $v_1=\frac{-1/2}{3/2}=-\frac13$.</p>`,
      R`<p>$u_{n+1}-3=\dfrac{u_n-3}{u_n}$ and $u_{n+1}-1=\dfrac{3(u_n-1)}{u_n}$, so $v_{n+1}=\dfrac{1}{3}\cdot\dfrac{u_n-3}{u_n-1}=\frac{1}{3}v_n$.</p><p>And $v_0=\frac{2-3}{2-1}=-1$. $(v_n)$ is geometric with ratio $\frac13$, with $v_0=-1$. Check: $v_1=\frac{-1/2}{3/2}=-\frac13$.</p>`,
      R`<p>$u_{n+1}-3=\dfrac{u_n-3}{u_n}$ و$u_{n+1}-1=\dfrac{3(u_n-1)}{u_n}$، إذن $v_{n+1}=\dfrac{1}{3}\cdot\dfrac{u_n-3}{u_n-1}=\frac{1}{3}v_n$.</p><p>و$v_0=\frac{2-3}{2-1}=-1$. $(v_n)$ هندسية أساسها $\frac13$ مع $v_0=-1$. تحقق: $v_1=\frac{-1/2}{3/2}=-\frac13$.</p>`));

  add('ch2-q5',
    [L(R`Calcule exactement $3-u_n$ avec la formule donnée : mets sur le dénominateur $1+t_n$.`, R`Compute $3-u_n$ exactly from the given formula: use the denominator $1+t_n$.`, R`احسب $3-u_n$ بالضبط من الصيغة المعطاة: استعمل المقام $1+t_n$.`),
     L(R`Puis encadre : $t_n>0$, donc $1+t_n\ge1$. Teste chaque proposition avec $n=0$ et $n=1$.`, R`Then bound it: $t_n>0$, so $1+t_n\ge1$. Test each option with $n=0$ and $n=1$.`, R`ثم أطّر: $t_n>0$ إذن $1+t_n\ge1$. اختبر كل اقتراح بـ $n=0$ و$n=1$.`)],
    [[L('calcul exact', 'exact computation', 'الحساب الدقيق'),
      L(R`$3-u_n=\dfrac{3(1+t_n)-(3+t_n)}{1+t_n}$.`, R`$3-u_n=\dfrac{3(1+t_n)-(3+t_n)}{1+t_n}$.`, R`$3-u_n=\dfrac{3(1+t_n)-(3+t_n)}{1+t_n}$.`),
      L(R`Simplifie le numérateur.`, R`Simplify the numerator.`, R`بسّط البسط.`),
      L(R`$2t_n$, d’où $3-u_n=\dfrac{2t_n}{1+t_n}$.`, R`$2t_n$, hence $3-u_n=\dfrac{2t_n}{1+t_n}$.`, R`$2t_n$، ومنه $3-u_n=\dfrac{2t_n}{1+t_n}$.`)],
     [L('encadrer', 'bound', 'التأطير'),
      L(R`Le numérateur est positif, et diviser par $1+t_n\ge1$ ne peut que diminuer : en déduire un encadrement de $3-u_n$ entre $0$ et un multiple de $t_n$. Contrôle : $3-u_1=\frac12$.`, R`The numerator is positive, and dividing by $1+t_n\ge1$ can only decrease it: deduce bounds on $3-u_n$ between $0$ and a multiple of $t_n$. Check: $3-u_1=\frac12$.`, R`البسط موجب، والقسمة على $1+t_n\ge1$ لا يمكن إلا أن تُصغّر: استنتج تأطيرا لـ $3-u_n$ بين $0$ ومضاعف لـ $t_n$. تحقق: $3-u_1=\frac12$.`)]],
    [L(R`Écrire une égalité au lieu d’une majoration ($n=0$ la contredit).`, R`Writing an equality instead of an upper bound ($n=0$ disproves it).`, R`كتابة مساواة بدل تكبير ($n=0$ ينفيها).`),
     L(R`Oublier le facteur $2$.`, R`Forgetting the factor $2$.`, R`نسيان العامل $2$.`)],
    L(R`<p>$3-u_n=\dfrac{3+3t_n-3-t_n}{1+t_n}=\dfrac{2t_n}{1+t_n}$. Comme $t_n>0$ et $1+t_n\ge1$ :</p><p>$$0\le 3-u_n\le 2\left(\frac{1}{3}\right)^n.$$</p><p>Comme $2\left(\frac13\right)^n\to0$, les gendarmes redonnent $u_n\to3$. Contrôle $n=1$ : $\frac12\le\frac23$.</p>`,
      R`<p>$3-u_n=\dfrac{3+3t_n-3-t_n}{1+t_n}=\dfrac{2t_n}{1+t_n}$. Since $t_n>0$ and $1+t_n\ge1$:</p><p>$$0\le 3-u_n\le 2\left(\frac{1}{3}\right)^n.$$</p><p>As $2\left(\frac13\right)^n\to0$, squeezing gives back $u_n\to3$. Check $n=1$: $\frac12\le\frac23$.</p>`,
      R`<p>$3-u_n=\dfrac{3+3t_n-3-t_n}{1+t_n}=\dfrac{2t_n}{1+t_n}$. بما أن $t_n>0$ و$1+t_n\ge1$:</p><p>$$0\le 3-u_n\le 2\left(\frac{1}{3}\right)^n.$$</p><p>وبما أن $2\left(\frac13\right)^n\to0$ فالدرك يعطي من جديد $u_n\to3$. تحقق عند $n=1$: $\frac12\le\frac23$.</p>`));

  add('ch2-q6',
    [L(R`Utilise la valeur exacte $3-u_n=\dfrac{2t_n}{1+t_n}$ et multiplie numérateur et dénominateur par $3^n$.`, R`Use the exact value $3-u_n=\dfrac{2t_n}{1+t_n}$ and multiply top and bottom by $3^n$.`, R`استعمل القيمة الدقيقة $3-u_n=\dfrac{2t_n}{1+t_n}$ واضرب البسط والمقام في $3^n$.`),
     L(R`L’inégalité devient une condition sur $3^n$ : compare les puissances de $3$ à environ $2000$.`, R`The inequality becomes a condition on $3^n$: compare powers of $3$ with about $2000$.`, R`المتفاوتة تصبح شرطا على $3^n$: قارن قوى $3$ بحوالي $2000$.`)],
    [[L('simplifier', 'simplify', 'التبسيط'),
      L(R`$3-u_n=\dfrac{2}{3^n+1}$.`, R`$3-u_n=\dfrac{2}{3^n+1}$.`, R`$3-u_n=\dfrac{2}{3^n+1}$.`),
      L(R`À quoi équivaut $\dfrac{2}{3^n+1}<10^{-3}$ ?`, R`What is $\dfrac{2}{3^n+1}<10^{-3}$ equivalent to?`, R`بماذا تكافئ $\dfrac{2}{3^n+1}<10^{-3}$؟`),
      L(R`$3^n+1>2000$, soit $3^n>1999$.`, R`$3^n+1>2000$, i.e. $3^n>1999$.`, R`$3^n+1>2000$، أي $3^n>1999$.`)],
     [L('tester les puissances', 'test the powers', 'اختبار القوى'),
      L(R`$3^6=729$ : suffisant ? Calcule la puissance suivante et conclus ($3^n$ croît).`, R`$3^6=729$: enough? Compute the next power and conclude ($3^n$ increases).`, R`$3^6=729$: كاف؟ احسب القوة الموالية واستنتج ($3^n$ تزايدية).`)]],
    [L(R`Utiliser la majoration $2t_n$ au lieu de la valeur exacte : on trouve un rang qui convient, mais pas forcément le plus petit.`, R`Using the upper bound $2t_n$ instead of the exact value: you find a rank that works, but not necessarily the smallest.`, R`استعمال التكبير $2t_n$ بدل القيمة الدقيقة: نجد رتبة مناسبة لكن ليست بالضرورة الأصغر.`),
     L(R`Comparer $n$ à $1000$ au lieu de $3^n$.`, R`Comparing $n$ with $1000$ instead of $3^n$.`, R`مقارنة $n$ بـ $1000$ بدل $3^n$.`)],
    L(R`<p>$3-u_n=\dfrac{2t_n}{1+t_n}=\dfrac{2}{3^n+1}<10^{-3}\iff3^n>1999$.</p><p>$3^6=729$ ne suffit pas ($3-u_6=\frac{2}{730}\approx2{,}7\times10^{-3}$) ; $3^7=2187$ suffit. Le plus petit rang est $n=7$.</p>`,
      R`<p>$3-u_n=\dfrac{2t_n}{1+t_n}=\dfrac{2}{3^n+1}<10^{-3}\iff3^n>1999$.</p><p>$3^6=729$ is not enough ($3-u_6=\frac{2}{730}\approx2.7\times10^{-3}$); $3^7=2187$ is. The smallest rank is $n=7$.</p>`,
      R`<p>$3-u_n=\dfrac{2t_n}{1+t_n}=\dfrac{2}{3^n+1}<10^{-3}\iff3^n>1999$.</p><p>$3^6=729$ لا يكفي ($3-u_6=\frac{2}{730}\approx2{,}7\times10^{-3}$)؛ $3^7=2187$ يكفي. أصغر رتبة هي $n=7$.</p>`));
})(window.SUITES);
