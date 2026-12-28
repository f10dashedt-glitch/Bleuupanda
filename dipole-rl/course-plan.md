# Le dipôle RL: course plan

Sources:
- AlloSchool, *Physique et Chimie, 2ème Année Bac, Séance 11 (Dipôle RL)*, Mr El Goufifa Jihad. 13 scanned pages: `seance-11-dipole-rl-2.pdf`.
- Two photos of the student's notebook (class worksheet by Kamal Laourdani, GS La Tulipe), with handwritten derivations.

## 1. Source inventory

| Section | Content | Module concept |
|---|---|---|
| II 2-1, 2-2 | Coil: winding of insulated wire; symbol $(L,r)$; pure coil when $r\simeq0$ | l1 |
| II 2-3 | $u_{AB}$ proportional to $\frac{di}{dt}$; inductance $L$ in henry | l1, l2 |
| II 2-4 | $u_L=ri+L\frac{di}{dt}$; in DC, $u_L=ri$ | l2 |
| III | Triangular signal, $R=20\,k\Omega$, $u_1=L\frac{di}{dt}$, $u_2=-Ri$, $L=0.25\,H$ | l3 |
| IV | Two lamps, $r=R$: the coil delays the rise and the fall of the current; same brightness in steady state | l4 |
| V 5-1, 5-2 | Rising step; $E=R_Ti+L\frac{di}{dt}$; $\tau\frac{di}{dt}+i=\frac E{R_T}$; $i=Ae^{-\alpha t}+B$; $i=\frac E{R_T}(1-e^{-t/\tau})$ | l5, l6 |
| V 5-3 | Unit of $\tau$; $\tau$ from $0.63\,I_P$ and from the tangent at the origin | l7 |
| V 5-4 | $u_L(t)$, final value $\frac{rE}{R+r}$; ideal coil: $u_L=Ee^{-t/\tau}$, $0.37E$ | l8, l9 |
| VI | Falling step with a freewheeling diode; $\tau\frac{di}{dt}+i=0$; $i=\frac E{R_T}e^{-t/\tau}$; $0.37\,I_0$ | l11, l12 |
| VII | Motor driven by the coil when K opens; $E_m=\frac12Li^2$ | l13 |
| Ex 1 | Triangular signal, $R=1.5\,k\Omega$, $u_b=-\frac LR\frac{du_R}{dt}$, $L=0.1\,H$ | l3 |
| Ex 2 | $E=6\,V$, $u_R\to5.4\,V$, $I_P=60\,mA$: $R$, $r$, $L$; influence of $R$ on the transient | ch1, l14 |
| Ex 3 | $E=4\,V$, $L=11\,mH$, $R'=10\,\Omega$, curve $i(t)$: $r$ from the steady state | l14 |
| Ex 4 | $E=6\,V$, $r=10\,\Omega$, $R=200\,\Omega$: curves $u_{AB}$, $u_{BC}$; $I_P$, $\tau$, $L$ | ch2 |
| Notebook ④ | Falling step: $Ri+u_L=0$, $u_L=ri+L\frac{di}{dt}$, $R_Ti+L\frac{di}{dt}=0$; *Remarque*: with $i=\frac{u_R}R$ the same equation in $u_R$ | l8, l11 |
| Notebook | $i(t)=Ae^{-mt}+B$: $B$ and $m$ from the equation, $A$ from the initial condition; $u_R=\frac{RE}{R_T}(1-e^{-t/\tau})$; $u_L\to\frac{rE}{R_T}$ | l6, l9 |

The module follows the teacher's method: write the loop law, express each voltage, collect into
$a\frac{dy}{dt}+by=c$, find $B$ and $m$ from the equation and $A$ from the initial condition.
It adds only steps the course leaves implicit, all within the 2ᵉ Bac SM syllabus:
- the general rule $\tau=\frac ab$ and $y_\infty=\frac cb$;
- the derivation of the equation in $u_L$ for a real coil;
- the proof of $E_m=\frac12Li^2$ (the PDF heading "Démonstration" is empty);
- the continuity of $i$ through a coil;
- solving $e^{-x}=k$ with $\ln$.

## 2. Concept map and parts

- **A · La bobine:** l1 inductance, l2 $u_L=ri+L\frac{di}{dt}$, l3 measuring $L$, l4 the coil opposes changes of current.
- **B · Établissement du courant:** l5 discover the equation in $i$, l6 solve it, l7 $\tau=\frac L{R_T}$, l8 equations in $u_R$ and $u_L$, l9 curves of $u_R$ and $u_L$, l10 find $\tau$ from any equation.
- **C · Rupture du courant:** l11 diode, equation and $i=I_0e^{-t/\tau}$; l12 voltages during the break, identification of $B$ and $\tau$.
- **D · Énergie et exploitation:** l13 $E_m=\frac12Li^2$; l14 measuring $L$, $r$, $R$ from curves.

The two special activities of the brief are concepts of their own, so they reuse the shared engine:
- **Découvrir l'équation différentielle** is l5 (and l8 for $u_L$): each question is one step of the construction, and the tutor never states $a$, $b$ or $\tau$ before the student does.
- **Trouver τ à partir de l'équation** is l10: equations in several shapes and variables.

Nothing is locked. Suggested order: l1 → l2 → l3, l4; l2 → l5 → l6 → l7 → l8 → l9; l7 → l10; l6 → l11 → l12; l2 → l13; l7, l9 → l14.

## 3. Points in the source that the module corrects or makes explicit (shown in-app)

1. **5-2:** "On pose $\tau=\frac LR$" must read $\tau=\frac L{R_T}$ with $R_T=R+r$; the equation that follows already has $\frac E{R_T}$.
2. **5-2 and 5-4:** the resistor is called $r'$ in the equations and $R$ on the figure. The module writes $R$ for the resistor, $r$ for the coil, $R_T=R+r$.
3. **5-4:** "si on néglige $r$ devant $r'$, on obtient $R=r$" should read $R_T\approx R$; then $u_L=Ee^{-t/\tau}$.
4. **6-2, graph:** the start value is labelled $I_0=\frac ER$; with a real coil $I_0=\frac E{R_T}$, equal to $\frac ER$ only when $r$ is negligible.
5. **VII:** the heading "Démonstration" has no content; the module proves $E_m=\frac12Li^2$ from $p=u_Li$.
6. **Ex 2, Q8:** "constante du temps $\zeta$" is $\tau$. The printed curve is hand-drawn (its tangent and its $63\,\%$ point disagree). The module gives $\tau=1.0\,ms$ as the measured value, which matches the 5 ms transient.
7. **Notebook photo 2:** the caption under the $u_L$ graph reads "tension $u_R$"; the curve is $u_L$, which tends to $\frac{rE}{R_T}$ as written by hand.
8. **Notebook photo 1:** the middle line of the *Remarque* is hard to read. The module uses the start and end of the line, which agree: substituting $i=\frac{u_R}R$ gives $u_R+\frac L{R_T}\frac{du_R}{dt}=0$.

## 4. Numeric answers

All are recomputed by `tools/math.js`. Key values:
- Ex 1: $\frac{du_R}{dt}=3\times10^4\,V/s$, $u_b=-2\,V$, $L=0.1\,H$.
- Ex 2 (ch1): $R=90\,\Omega$, $R_T=100\,\Omega$, $r=10\,\Omega$, $\tau=1\,ms$, $L=0.1\,H$.
- Ex 3: $I_P\approx0.30\,A$, $R_T\approx13.3\,\Omega$, $r\approx3.3\,\Omega$, $\tau\approx0.83\,ms$.
- Ex 4 (ch2): $I_P\approx28.6\,mA$, $u_{AB}\to0.29\,V$, $u_{BC}\to5.71\,V$, $\tau\approx2\,ms$, $L\approx0.42\,H$.
- ch3 (synthesis exercise written for the module, not an official exam): $E=12\,V$, $L=0.5\,H$, $r=5\,\Omega$, $R=45\,\Omega$; $I_0=0.24\,A$, $\tau=10\,ms$, $E_m=14.4\,mJ$.

## 5. PDF review (2026-12-27)

| Group | Content | Decision |
| --- | --- | --- |
| Missing and essential | lines di/dt = f(i) and ln(di/dt); crossing curves u_R and u_b; break through a diode and another resistor | six exercises (`content/notebook.js`), concepts l7, l12 (`content/complements.js`) |
| Useful | inflection of E_m(t), which asymptote the tangent meets, RC and RL compared, INV button of the oscilloscope | concepts l7, l10, l13 and one exercise |
| Redundant | definitions, basic equation and solution, dimension of L/R, duplicate PDFs | not added |
| To verify | "τ = RC" misprint, coil associations, corrections written by BleuPanda | `PENDING_VALIDATION.md`, P12 to P14 |
