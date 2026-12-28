# Les nombres complexes: course plan

2BAC Sciences Maths B. Source: the teacher's notebook, 14 photos (pages 1 to 13 and one loose sheet). The course is not finished.

## How it is organised

| Part | Concepts | Notebook |
| --- | --- | --- |
| I. L'ensemble ℂ | z1 forme algébrique, z2 Re / Im / égalité, z3 propriétés de Re et Im | 1 to 2 |
| II. Le conjugué | z4 définition, z5 opérations, z6 quotient | 2 to 4 |
| III. Le module | z7 définition et z·z̄, z8 opérations, z9 réel ou imaginaire pur | 4 to 6, 11 |
| IV. Géométrie | z10 affixe, z11 alignement et parallélisme, z12 distances et ensembles de points | 7 to 11 |
| V. Forme trigonométrique | z13 argument, z14 reconstruire cos et sin (BleuPanda, not in the notebook), z15 forme trigonométrique, z16 arguments et opérations | 12 to 13, one loose sheet |

| File | Holds |
| --- | --- |
| `content/core.js` | titles, order of the concepts, parts, mistakes, doubtful readings (`sourceNotes`), helpers (`S.kit`) |
| `content/part-N-….js` | the lessons: explanation, simple explanation, alternatives, exercises, cards, recall |
| `content/notebook.js` | the teacher's examples, applications and proofs |
| `content/challenges.js` | Challenge Mode |
| `content/explore.js`, `content/plane.js` | figures that move, figures of the plane |
| `content/darija.js` | Darija text |
| `tools/math.js` | every result computed again |

The interface is shared: `suites/app.js`, `learn/paper-session.js`, `learn/notebook.js`, `learn/sim.js`.

## Adding the next pages

1. New concept: add `z13` at the end of the outline in `core.js`, and its part. Copy the shape of a concept from `part-4-geometrie.js` into a new file `part-5-….js`. Load it in `index.html`, before `challenges.js`.
2. New application, example or proof: add one entry to `items` in `notebook.js` and its id to a group. The format is at the top of `learn/notebook.js`.
3. New exercise in an existing concept: add `q('z5-a3', …)` to its stage.
4. Add the results to `tools/math.js`, the Darija text to `darija.js`, and change `concepts: 12` in `lessons/registry.js`.
5. Raise the `?v=` of each changed file, run `node tools/build-catalog.js`, then `npm test`.

Never rename or reuse an id (`z4`, `z4-a1`, `app-reel`, `ch1`): the students' progress is saved under it. Only add.

Never complete a page that is cut or unreadable: write the doubt in `flag` (item) or `sourceNotes` (course).

## Readings confirmed on 2026-12-25

- Page 8: the parallelogram is OABC, with AB = OC as vectors.
- Page 10: |z − 1 + i| = 4.
- Page 11: |iz + 3| = |z/i − 4i + 1|, and (3 − 2i)(1 + i).

New doubts go to `PENDING_VALIDATION.md`.

## Not in the notebook yet

Exponential form, Moivre as a named theorem, Euler, equations of degree 2, transformations. They are not written, on purpose.
