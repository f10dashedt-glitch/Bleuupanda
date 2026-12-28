# Le dipôle RC: course plan

Source: AlloSchool, *Physique et Chimie, 2ème Année Bac, Séance 10 (Dipôle RC)*, Mr El Goufifa Jihad. 13 scanned pages: `seance-10-dipole-rc-2.pdf`.

## 1. Source inventory

| Section | Content | Module concept |
|---|---|---|
| I 1-1 | Definition: two armatures, dielectric | r1 |
| I 1-2 | Charging experiment, brief current, $u_{AB}=E$, $q=q_A=-q_B$, charge kept after disconnection | r1 |
| I 1-3 | Discharging experiment, current in the opposite direction | r2 |
| I 1-4 | $i=\frac{dq}{dt}$, valid for charging and discharging | r2 |
| I 1-5 | Constant-current charging, $q=Cu$, the farad, what $C$ depends on | r3 |
| I 1-6 | $i=C\frac{du}{dt}$ | r4 |
| II 2-1 | Series: $\frac1{C_{eq}}=\sum\frac1{C_i}$ | r5 |
| II 2-2 | Parallel: $C_{eq}=\sum C_i$ | r6 |
| III 3-1 | The RC dipole (R and C in series) | r7 |
| III 3-2 | Rising voltage step; transient and steady state; differential equation; $u_c=E(1-e^{-t/\tau})$; $\tau$ from $0.63E$ and from the tangent; $i=\frac ER e^{-t/\tau}$ | r7–r11 |
| III 3-3 | Falling step (discharge); $u_c+\tau\frac{du_c}{dt}=0$; $u_c=Ee^{-t/\tau}$; $0.37E$; $i=-\frac ER e^{-t/\tau}$ | r12 |
| III 3-4 | Periodic charge and discharge: $u_c$ and $i$ curves | r13 |
| IV | $E_e=\frac12Cu_c^2=\frac{q^2}{2C}$ | r14 |
| V Ex 1 | Charging, $E=5\,V$, $R=10\,k\Omega$, $u_C=A(1-e^{-\alpha t})$, $\tau$ read from the graph, $C$ | ch1, r9, r10 |
| V Ex 2 | Charging through $R_1=20\,\Omega$, discharging through $R_2$, continuity of $u_c$ and of $i$ | ch2, r13 |
| V Ex 3 | Two capacitors charged at once, $R=2.2\,k\Omega$, $\tau_1,\tau_2$, "bigger $C$ charges faster?" | r10, r11 |
| V Ex 4 | Constant-current charging $I=100\,A$, $C=1800\,F$; discharge through $R=2\,\Omega$; Joule energy and mean power | ch3, r4, r14 |

The source teaches no more than this. The module adds only the steps the source leaves implicit, and every one stays within the 2ᵉ Bac syllabus:
- the derivative of $e^{-t/\tau}$;
- the meaning of $5\tau$;
- the dimension of $RC$;
- solving $e^{-x}=k$ with $\ln$, which Exercise 4 needs.

## 2. Concept map and parts

- **A · Le condensateur:**
  - r1 Le condensateur et sa charge
  - r2 Décharge et intensité $i=\frac{dq}{dt}$
  - r3 Capacité $q=Cu$
  - r4 Relation $i=C\frac{du}{dt}$
- **B · Associations:**
  - r5 Série
  - r6 Parallèle
- **C · Charge à travers une résistance:**
  - r7 Dipôle RC et échelon
  - r8 Équation différentielle
  - r9 Solution
  - r10 Constante de temps
  - r11 Courant de charge
- **D · Décharge et régime périodique:**
  - r12 Décharge
  - r13 Charge et décharge périodiques, continuité
- **E · Énergie:**
  - r14 Énergie emmagasinée et effet Joule

Suggested order (never enforced; every concept is open):
- r1 → r2 → r3 → r4, which feeds r8, r11 and r12;
- r3 feeds r5 and r6;
- r8 → r9 → r10 → r11 → r12 → r13;
- r3 also feeds r14.

## 3. Points in the source that the module corrects or makes explicit (shown in-app)

1. **1-5, factors of $C$:** the list includes "son épaisseur" and "matière de l'armature".
   - For the plane capacitor of the course, $C$ depends on the facing area, on the distance between the armatures (the thickness of the dielectric) and on the nature of the dielectric.
   - The metal of the armatures plays no part.
2. **3-3:** "lorsque $t\to\infty$ alors $u_c\to\infty$" should read $u_c\to0$.
3. **3-3, current graph:** the starting point is labelled $I_0$; it is $-I_0$.
4. **1-2, interpretation:** the electrons go from armature A to armature B *through the external circuit and the generator*, never through the dielectric.
5. **Exercise 3, graph readings:**
   - The module uses $\tau_1\approx0.4\,s$ and $\tau_2\approx1.3\,s$, read at $0.63E=3.15\,V$.
   - Both readings fit the exponential model at several points of the figure.
6. **Exercise 2:** the charging curve is hand-drawn.
   - The module gives $\tau_1=1.0\,ms$ as a measured value.
   - The discharge part matches $\tau_2=2\,ms$ at three points of the figure.

## 4. Numeric answers

All are recomputed by `tools/math.js`. Key values:
- Ex1: $\tau=10\,ms$, $C=1\,\mu F$.
- Ex2: $C=50\,\mu F$, $R_2=40\,\Omega$.
- Ex4:
  - $t_1=36\,s$, $E_e=3600\,J$
  - $\tau=3600\,s$, $t_2=t_1+\tau\ln\frac43\approx1071.7\,s$
  - $E_R=1575\,J$, $\mathscr P\approx1.52\,W$

## 5. PDF review (2026-12-27)

| Group | Content | Decision |
| --- | --- | --- |
| Missing and essential | lines i = f(u_C), -di/dt = f(i), ln i; initially charged capacitor and general solution; two resistors; crossing curves; energy fraction | concepts r9, r11, r14 (`content/complements.js`) and six exercises (`content/notebook.js`) |
| Useful | E_e = f(t²), 50 % balance, half energy is not half voltage | same files |
| Redundant | definitions, symbols, basic equation and solution, 63 % and 37 %, dimension of RC, exercise 6 of the set, duplicate PDFs | not added |
| To verify | corrections written by BleuPanda, one generator symbol | `PENDING_VALIDATION.md`, P12 and P15 |
