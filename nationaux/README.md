# Pro in Analyse

National exam questions (Sciences Maths) worked on paper, with a diagnosis of each mistake. Everything runs on the device.

| File | Role |
| --- | --- |
| `data/index.json` | Exercises shown to students |
| `data/<id>.json` | One exercise: statement, stages, mistakes, help, correction, sources, AI rules |
| `data/commun.json` | Concepts (`skills`) and mistakes (`errors`) shared by several exercises. An exercise file holds only its own |
| `engine.js` | Judging, stages, diagnosis, screens. No exercise text |
| `page.js` | Routes, saving (`bleuupanda.nationaux.v1`), language |
| `tools/inventaire.json` | The 84 source questions, copied from the source folder by `tools/inventaire.js`. Not packaged in the application |
| `tools/ecrire.js` | Helpers to write an exercise file: copies statement, points, page and official text from the inventory |
| `verify.js` | Source comparison, single right answer, mathematics, whole sessions, AI context (`node nationaux/verify.js`) |

## Reused, not copied

Help panel `suites/tutor.js`, number reader `learn/notebook.js`, storage and synchronization `app/progress.js`, weak points `app/insight.js`
(a mistake diagnosed here raises the weak point of the real lesson), styles `suites/suites.css`.

## Adding an exercise

1. Write `data/<id>.json`. Statement, points, page and official status must match `tools/inventaire.json`: the check compares them.
2. Stage types: `choix`, `valeur`, `ordre`, `hypotheses`, `ligne`. Choose the ones that fit the skill, never all of them. Every wrong answer names a mistake, taken from `data/commun.json` first, or from the `errors` of the exercise.
3. `errors[k]`: kind, probable cause, a diagnostic question. Each wrong answer of the diagnosis names the concept really missing (`skills`).
4. `skills[k]`: reminder, small task, and the concept of the lesson it belongs to.
5. `official.kind`: `elements`, `bareme` (points only) or `absent`. Never present our correction as official.
6. Add its mathematics to `verify.js`, one line in `data/index.json`, then `node tools/build-catalog.js` and `npm test`.

`solo` needs a run without a mistake and without help. Three failures on one step show its answer and mark the question « à reprendre ».

## Artificial intelligence

`learn/ai-provider.js` holds the BleuPanda character, the context and the rules. No provider is registered, so no button is shown and nothing is sent.
See `ETUDE-IA.md`.
