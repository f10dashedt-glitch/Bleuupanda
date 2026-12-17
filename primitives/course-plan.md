# Les primitives — interactive course plan

Source: *PRIMITIVES — le poster maître* (bleuupanda, 2BAC Sciences Mathématiques), sections 01–08,
served at `need_image/Primitives_poster_bleupanda.pdf` and linked from the course as its PDF.

Engine: the shared `suites/` engine (app.js, i18n.js, tutor.js). Content only lives here.
Storage key: `bleuupanda.primitives.v1`. Course id: `primitives`.

## Parts and concepts

| Part | Id | Concept | Poster |
|---|---|---|---|
| A · La notion de primitive | p1 | Définition : $F'=f$ sur un intervalle | §01 |
| | p2 | Existence et primitive nulle en $a$ | §02 |
| | p3 | Toutes les primitives : $F+c$ | §03 |
| | p4 | Condition initiale | §03, §07 |
| | p5 | Linéarité (et absence de règle produit / quotient) | §03 |
| B · Primitives usuelles | p6 | Puissances, racines, $x^r$ | §04 |
| | p7 | $\frac1x$, $e^{ax}$, $a^x$ | §04 |
| | p8 | Trigonométrie et $\arctan$ | §04 |
| C · Formes composées | p9 | $u'u^r$ (dont $\frac{u'}{u^2}$, $\frac{u'}{2\sqrt u}$, $u'\sqrt[n]u$) | §05 |
| | p10 | $\frac{u'}{u}$ et $\ln\lvert u\rvert$ | §05 |
| | p11 | $u'e^u$, $u'a^u$, $u'\cos u$, $u'\sin u$, $\frac{u'}{1+u^2}$, $u'\times(v'\circ u)$ | §05 |
| D · Méthodes | p12 | Ajuster la constante, décomposer, linéariser | §06, §07 |
| | p13 | Vérifier et éviter les pièges | §06, §08 |

Each concept: scientific explanation, simple explanation, 7 questions
(understand ×3, apply ×2, mastery ×2), 3 flashcards, 3 recall prompts.
Every wrong option explains the mistake and carries a misconception tag.

## Challenges (poster footer method: intervalle → forme → primitive → vérifier)

1. $f(x)=\frac{x}{x^2+1}$ on $\mathbb R$, primitive with $F(0)=1$.
2. $f(x)=\frac{x+2}{x+1}$ on $]-1,+\infty[$ (decompose), then on $]-\infty,-1[$.
3. $\cos^2x$ (linearise), $\sin x\cos^2x$ ($u'u^n$), $\tan x$ ($-\frac{u'}{u}$).

## Tutor

All questions except the pure recall ones (each concept's u1) get the three levels
(Indice, Explication guidée, Correction complète), written in `content/tutor-*.js`.

## Checks

`node suites/tools/verify.js primitives` — structure, languages, LaTeX, tutor coverage and leaks,
and `tools/math.js`, which differentiates every claimed primitive numerically at many points
of its interval, recomputes every number, and checks that the key distractors are wrong.
