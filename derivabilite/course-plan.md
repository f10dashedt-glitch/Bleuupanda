# La dérivabilité — course analysis and plan

Source: AlloSchool, Mr Cheddadi, 2BAC SM, séances 3-1-1, 3-2-1, 3-3-1 (cours) and 3-4 (problème de synthèse).
The files cover sections I, II, IV, VI, VII and IX. Sections III, V and VIII are not in the files, so the module does not invent them.

## Content inventory (what the source states)

| Source | Content |
|---|---|
| 1-1 | Def 1 nombre dérivé (two forms: `x→x0` and `h→0`), notations `df/dx`, `ḟ`; locality. Def 2 tangent and affine approximation. Prop 1 characterisation with `φ → 0`. |
| 1-2 | Def 3 right/left derivative. Prop 2: differentiable ⇔ both sides exist and are equal. |
| 1-3 | Def 4 derivative function; table of usual derivatives with domains. |
| 1-4 | Prop 3: sum, scalar, product, power, `1/g`, `f/g`, `√f`. |
| 2-1 | Prop 4: differentiable ⇒ continuous; converse false (`|x|` at 0). |
| 2-2 | Prop 5 + corollary: chain rule. |
| 2-3 | Prop 6 + corollary: derivative of the inverse function. |
| 2-4 | Prop 7: `Arctan' = 1/(1+x²)`, `(Arctan u)' = u'/(1+u²)`. |
| 2-5 | Prop 8: derivative of `ⁿ√x`, `ⁿ√u`; Prop 9: `(x^r)'`, `(u^r)'` for rational `r`. |
| 4-1 | Th 1 Rolle. |
| 4-2 | Th 2 mean value theorem (TAF). |
| 4-3 | Th 3 mean value inequality (IAF) + corollary `|f(x)-f(y)| ≤ k|x-y|`. |
| 6-1 | Prop 10: sign of `f'` and monotonicity (on an interval only); finitely many zeros ⇒ strict. |
| 6-2 | Prop 11 axis `x=a`; Prop 12 centre `Ω(a,b)`; even/odd; reduced study domain. |
| 6-3 | Def 5 periodic function, the period; Prop 13 multiples of `T`, translations, study on one period. |
| 6-4 | Prop 14 convexity / concavity via `f''`; inflection point. |
| 6-5 | Table of infinite branches: vertical, horizontal, oblique asymptotes, parabolic branches. |
| 7-1..7-4 | Def 7 primitive; Prop 15 existence (continuous ⇒ has a primitive); Prop 16 all primitives `F+c`, unique one with `G(x0)=y0`; Prop 17 linearity; table of usual primitives. |
| 9 | Synthesis problem: `f(x) = -x+√(x²+1)` (x ≥ 0), `(4/π)Arctan(-x+√(x²+1))` (x < 0), then `u_{n+1}=f(u_n)` with the IAF. |

### Errors in the source, corrected in the module (shown on the overview page)
- Primitive table: `x ↦ x^r` and `u'u^r` are given for `r ∈ ℚ* − {1}`; the excluded value must be `r = −1` (division by `r+1`).
- IAF corollary: `k ∈ ℝ*` should read `k > 0` (a negative bound on `|f'|` is impossible).
- Def 3 (2): "On dit que est dérivable" is missing `f`.

## Concept map and progression

Prerequisites from earlier courses: limits and continuity (La continuité: limits, continuity, composition, bijection theorem, Arctan, n-th roots), derivative rules from 1BAC. Logarithm and exponential are not yet available: no exercise uses them.

| Part | Concept | Source | Requires |
|---|---|---|---|
| A · Nombre dérivé | d1 Nombre dérivé en un point | 1-1 | — |
|  | d2 Tangente et approximation affine | 1-1 | d1 |
|  | d3 Dérivabilité à droite et à gauche | 1-2 | d1 |
|  | d4 Dérivabilité et continuité | 2-1 | d3 |
| B · Calcul des dérivées | d5 Fonction dérivée et opérations | 1-3, 1-4 | d1 |
|  | d6 Dérivée d'une composée | 2-2 | d5 |
|  | d7 Dérivée de la réciproque | 2-3 | d6 |
|  | d8 Arctan, racines n-ièmes, puissances rationnelles | 2-4, 2-5 | d7 |
| C · Rolle et accroissements finis | d9 Théorème de Rolle | 4-1 | d4, d5 |
|  | d10 Accroissements finis (égalité et inégalité) | 4-2, 4-3 | d9 |
| D · Étude des fonctions | d11 Monotonie et signe de la dérivée | 6-1 | d10 |
|  | d12 Symétries et périodicité | 6-2, 6-3 | d5 |
|  | d13 Concavité, inflexion, branches infinies | 6-4, 6-5 | d11 |
| E · Primitives | d14 Primitives | 7 | d8 |

Unlocking follows the logic, not the page order: computing derivatives (d5) only needs the definition (d1); symmetry (d12) only needs derivatives; primitives (d14) need the full derivative table (d8), not function study.

Each concept has a scientific and an intuitive explanation and three stages, run by the shared engine:
1. **Compréhension** (3 questions, pass 2/3): definitions, conditions, recognition.
2. **Application numérique** (2–3 questions, pass all): calculations, choosing the method.
3. **Vérification de maîtrise** (2 questions, pass all): non-obvious applications, proofs, exam-style reasoning.

## Exercise categories
- Recognising a definition, a theorem's hypotheses, a condition of validity.
- Computing a derivative number from the rate of change; one-sided derivatives of piecewise functions.
- Tangent equations and affine approximations.
- Derivative computations (product, quotient, chain rule, inverse, Arctan, roots).
- Applying Rolle / TAF / IAF: existence of `c`, bounding, contraction of a sequence.
- Function study: monotonicity, symmetry, period, concavity, asymptotes.
- Primitives with a condition.
- Challenges: the synthesis problem (2 parts) and one original complete function study.

## Integrated challenges
- **Défi 1** — Synthesis problem, part 1: continuity and derivability at 0, sign of `f'`, limits, `f(I) ⊂ I`.
- **Défi 2** — Synthesis problem, part 2: IAF, contraction, limit √3/3, and the closed form `u_n = tan(π a_n / 2^{n+2})`.
- **Défi 3** — Original: complete study of `f(x) = x + 1/(x+1)` (variations, centre of symmetry, oblique asymptote, concavity, a primitive).

Every non-recall exercise has tutor help (hint, guided explanation, complete correction).
Flashcards and active-recall prompts: at least 3 of each per concept. Wrong options carry a misconception tag.
