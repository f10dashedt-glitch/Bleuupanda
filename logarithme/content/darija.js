/* Logarithme et exponentielle · Moroccan Darija (ary) explanations: same results as the French page, French mathematical terms kept. */
(function (S) {
  const C = S.concepts, R = String.raw;
  const D = (id, sci, child) => { C[id].sci.ary = sci; C[id].child.ary = child; };

  D('n1', R`<p><strong>المشكل:</strong> $\frac1t$ continue على $]0,+\infty[$، إذن عندها primitives. ولكن الصيغة $\frac{t^{n+1}}{n+1}$ ما خداماش مع $n=-1$.</p>
<div class="su-def"><p><strong>Définition.</strong> $\ln$ هي la primitive الوحيدة ديال $\frac1t$ على $]0,+\infty[$ اللي كتنعدم ف $1$: $$(\ln x)'=\frac1x\quad(x\gt0)\qquad,\qquad\ln1=0.$$</p></div>
<p><strong>علاش «الوحيدة»؟</strong> جوج primitives كيفرقو غير ب constante. الشرط $\ln1=0$ كيحدد هاد la constante.</p>
<aside class="su-focus" data-kind="cond"><p>$\ln(u(x))$ كاينة غير إلا كان $u(x)\gt0$. ديما قلب على le domaine <strong>قبل</strong> ما تحسب.</p></aside>
<p><strong>مثال.</strong> $\ln(5-x)$ خاص $5-x\gt0$، يعني $]-\infty,5[$.</p>`, R`<p>ديال الأستاذ: <strong>la vache</strong> $F$ كتعطي <strong>le lait</strong> $f$ ملي كنديرو la dérivée. هنا le lait هو $\frac1x$، و la vache هي $\ln x$.</p><p>كاع البقرات $\ln x+c$ كيعطيو نفس الحليب. كنختارو اللي كتساوي $0$ ف $1$.</p>`);
  D('n2', R`<div class="su-key"><p><strong>Propriétés.</strong> لكل $x\gt0$ و $y\gt0$:</p><ol><li>$\ln(xy)=\ln x+\ln y$</li><li>$\ln\left(\frac xy\right)=\ln x-\ln y$</li><li>$\ln\left(\frac1x\right)=-\ln x$</li><li>$\ln(x^r)=r\ln x$ مع $r\in\mathbb Q$</li><li>$\ln\left(\prod x_k\right)=\sum\ln x_k$ إلا كانو كاع $x_k\gt0$</li></ol></div>
<p><strong>منين جات اللولة؟</strong> ثبت $y$ ودير $h(x)=\ln(xy)-\ln x$. $h'(x)=0$، يعني $h$ constante، وف $1$ كتساوي $\ln y$.</p>
<p>$\ln\sqrt x=\frac12\ln x$.</p>
<aside class="su-focus" data-kind="mistake"><p>$\ln(x+y)$ ما كتبسطش. رد البال!</p></aside>`, R`<p>$\ln$ بحال شي machine كتهبط درجة: دخل ليها ضرب، كيخرج جمع. دخل ليها قسمة، كيخرج طرح. دخل ليها puissance، كيخرج facteur.</p><p>دخل ليها جمع؟ ما كتعرف دير والو.</p>`);
  D('n3', R`<p>لكل $x\gt0$: $(\ln x)'=\frac1x\gt0$. إذن $\ln$ <strong>strictement croissante</strong> على $]0,+\infty[$.</p>
${S.fig('ln', 'La courbe ديال $\\ln$: كتقطع l’axe ف $1$ وكتدوز من $(e\\,;1)$.')}
<div class="su-key"><ul><li><strong>Signe:</strong> $\ln x\lt0$ على $]0,1[$، $\ln1=0$، $\ln x\gt0$ على $]1,+\infty[$.</li><li>$\ln e=1$ مع $e\approx2{,}718$.</li><li>$\ln(]0,+\infty[)=\mathbb R$.</li></ul></div>
<p>$x=0$ هي asymptote verticale. ف $+\infty$: branche parabolique de direction $(Ox)$.</p>
<aside class="su-focus" data-kind="mistake"><p>La courbe كتطلع بشوية بشوية، ولكن <strong>ما عندهاش</strong> asymptote horizontale.</p></aside>`, R`<p>تخيل جبل بلا قمة. فالأول الطلعة قاسحة، ومن بعد كتولي ساهلة. ولكن ديما كتطلع، وكتفوت أي علو بغيتي.</p>`);
  D('n4', R`<div class="su-key"><p><strong>Limites usuelles.</strong></p><ol><li>$\displaystyle\lim_{x\to0^+}\ln x=-\infty$ و $\displaystyle\lim_{x\to+\infty}\ln x=+\infty$</li><li>$\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x^n}=0$ و $\displaystyle\lim_{x\to0^+}x^n\ln x=0$ ($n\geq1$)</li><li>$\displaystyle\lim_{x\to1}\frac{\ln x}{x-1}=1$ و $\displaystyle\lim_{x\to0}\frac{\ln(1+x)}x=1$</li></ol></div>
<p><strong>علاش $\frac{\ln x}x\to0$؟</strong> حيت $0\leq\ln x\leq2\sqrt x$ ملي $x\geq1$. قسم على $x$: $0\leq\frac{\ln x}x\leq\frac2{\sqrt x}\to0$. Les gendarmes كيكملو.</p>
<p>$\frac{\ln x}{x-1}$ هو taux d’accroissement ف $1$، إذن كيمشي ل $\ln'(1)=1$.</p>
<aside class="su-focus" data-kind="exam"><p>Forme indéterminée؟ <strong>Factorise</strong> باللي قوي، ومن بعد بين limite usuelle.</p></aside>`, R`<p>سباق: $\ln x$ كتمشى و $x$ كيجري. بجوج غاديين ل l’infini ولكن $\ln x$ كتبقى اللور بزاف، داكشي علاش $\frac{\ln x}x\to0$.</p>`);
  D('n5', R`<p>$\ln$ continue و strictement croissante، إذن هي bijection من $]0,+\infty[$ ل $\mathbb R$. عندها réciproque.</p>
<div class="su-def"><p><strong>Définition.</strong> L’exponentielle هي la réciproque ديال $\ln$: $$y=e^x\iff\ln y=x\qquad(x\in\mathbb R,\ y\gt0).$$</p></div>
${S.fig('miroir', 'Les deux courbes symétriques par rapport à $y=x$.')}
<div class="su-key"><ul><li>$e^x\gt0$ ديما</li><li>$\ln(e^x)=x$ لكل $x$ réel</li><li>$e^{\ln x}=x$ غير إلا $x\gt0$</li><li>$e^0=1$ و $e^1=e$</li></ul></div>
<p><strong>La dérivée:</strong> من $\ln(e^x)=x$ كنلقاو $\frac{(e^x)'}{e^x}=1$، إذن $(e^x)'=e^x$.</p>`, R`<p>$\ln$ كتسد الباب، $\exp$ كتحلو. دير وحدة ومن بعد لخرى: رجعتي منين بديتي.</p><p>$\ln$ كتقبل غير الأعداد الموجبة، إذن $\exp$ كترجع غير الموجبة.</p>`);
  D('n6', R`<div class="su-key"><p><strong>Propriétés.</strong></p><ol><li>$e^{x+y}=e^x\times e^y$</li><li>$e^{-x}=\frac1{e^x}$</li><li>$e^{x-y}=\frac{e^x}{e^y}$</li><li>$(e^x)^r=e^{rx}$ مع $r\in\mathbb Q$</li><li>$e^{\sum x_k}=\prod e^{x_k}$</li></ol></div>
<p>جاو من $\ln$ مقلوبة: $\ln(e^xe^y)=x+y$، طبق $\exp$ وصافي.</p>
<p><strong>Technique:</strong> $e^x+e^{-x}=e^{-x}(e^{2x}+1)$.</p>
<aside class="su-focus" data-kind="mistake"><p>$e^x+e^y$ ما كتبسطش، و $(e^x)^2=e^{2x}$ ماشي $e^{x^2}$.</p></aside>`, R`<p>نفس القواعد ديال $10^n$: $10^2\times10^3=10^5$. ملي كنضربو، كنجمعو les exposants.</p>`);
  D('n7', R`<p>$\ln$ و $\exp$ strictement croissantes: كيحافظو على الترتيب.</p>
<div class="su-key"><ul><li>$\ln x=\ln y\iff x=y$ و $\ln x\lt\ln y\iff x\lt y$ ($x,y\gt0$)</li><li>$\ln x=k\iff x=e^k$</li><li>$e^x=y\iff x=\ln y$؛ إلا كان $k\leq0$ راه $e^x=k$ <strong>ما عندها حتى solution</strong></li></ul></div>
<ol><li>Domaine: كل $\ln(u)$ خاصها $u\gt0$.</li><li>$\ln$ وحدة فكل جهة.</li><li>حيد la fonction وحل.</li><li>خلي <strong>غير</strong> les solutions اللي ف le domaine.</li></ol>
<p>إلا كان $e^{2x}$ مع $e^x$: دير $X=e^x$ مع $X\gt0$.</p>
<aside class="su-focus" data-kind="exam"><p>ف inéquation مع $\ln$، ديما دير l’intersection مع le domaine.</p></aside>`, R`<p>باش تحرر $x$ خدم بالساروت المعاكس: محبوس ف $\ln$؟ طبق $\exp$. محبوس ف $\exp$؟ طبق $\ln$.</p>`);
  D('n8', R`${S.fig('exp', 'La courbe ديال $x\\mapsto e^x$.')}
<div class="su-key"><p><strong>Limites usuelles</strong> ($n\geq1$)</p><ol><li>$\displaystyle\lim_{x\to-\infty}e^x=0$ و $\displaystyle\lim_{x\to+\infty}e^x=+\infty$</li><li>$\displaystyle\lim_{x\to+\infty}\frac{e^x}{x^n}=+\infty$ و $\displaystyle\lim_{x\to-\infty}x^ne^x=0$</li><li>$\displaystyle\lim_{x\to0}\frac{e^x-1}x=1$</li></ol></div>
<p>$y=0$ asymptote horizontale <strong>ف $-\infty$</strong>. ف $+\infty$: branche parabolique de direction $(Oy)$.</p>
<aside class="su-focus" data-kind="mistake"><p>ديما شوف <strong>فين غادي</strong> $x$: $xe^x\to0$ ف $-\infty$ ولكن $+\infty$ ف $+\infty$.</p></aside>`, R`<p>$\ln x$ كتمشى، $x$ كيجري، $e^x$ <strong>طارت</strong>. حتى $x^{100}$ كيبقى اللور.</p>`);
  D('n9', R`<div class="su-key"><p><strong>Théorème.</strong> $u$ dérivable على $I$:</p><ol><li>$\left(e^u\right)'=u'\,e^u$</li><li>إلا كان $u\gt0$: $\left(\ln u\right)'=\frac{u'}u$</li><li>إلا $u$ ما كتنعدمش: $\left(\ln|u|\right)'=\frac{u'}u$</li></ol></div>
<p><strong>بالمقلوب:</strong> primitive ديال $u'e^u$ هي $e^u$، و primitive ديال $\frac{u'}u$ هي $\ln|u|$.</p>
<p><strong>مثال.</strong> $\left(e^{x^2}\right)'=2x\,e^{x^2}$.</p>
<aside class="su-focus" data-kind="mistake"><p>$u'$ هو اللي كيتنسا بزاف: $(e^{3x})'$ ماشي $e^{3x}$.</p></aside>`, R`<p>بحال كادو مغلف: دير la dérivée ديال الغلاف، وضرب ف la dérivée ديال داكشي اللي <strong>الداخل</strong>.</p>`);
  D('n10', R`<p>كاينين جوج طرق.</p>
<div class="su-key"><p><strong>1 · درس la différence.</strong> باش تبين $f(x)\geq h(x)$ دير $g=f-h$، والتابلو ديالها، وبين بلي le minimum ديالها $\geq0$.</p></div>
${S.fig('tangente', 'La droite $y=1+x$ كتمس la courbe فنقطة وحدة.')}
<p><strong>مثال.</strong> $e^x\geq1+x$: $g(x)=e^x-x-1$، $g'(x)=e^x-1$، le minimum هو $g(0)=0$.</p>
<div class="su-key"><p><strong>2 · TAF.</strong> $f$ continue على $[a,b]$ و dérivable على $]a,b[$: كاين $c\in\,]a,b[$ بحيث $f(b)-f(a)=f'(c)(b-a)$. من بعد دير encadrement ل $f'(c)$.</p></div>
<p><strong>مثال.</strong> $\ln$ على $[x,x+1]$: $\frac1{x+1}\leq\ln\left(1+\frac1x\right)\leq\frac1x$.</p>
<aside class="su-focus" data-kind="mistake"><p>شي جوج قيم ما كيبرهنو والو. و l’inverse كيقلب le sens.</p></aside>`, R`<p>باش تبين بلي واد ما كينزلش تحت البحر، قلب على <strong>أهبط بلاصة</strong> فيه. إلا كانت ف $0$، كلشي الباقي فوق.</p>`);
})(window.SUITES);
