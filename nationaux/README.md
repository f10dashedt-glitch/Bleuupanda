# Pro in Analyse

National exam questions (Sciences Maths) worked on paper, with a diagnosis of each mistake. Everything runs on the device.

| File | Role |
| --- | --- |
| `data/index.json` | Exercises shown to students |
| `data/<id>.json` | One exercise: statement, stages, mistakes, help, correction, sources, AI rules |
| `data/commun.json` | Concepts (`skills`) and mistakes (`errors`) shared by several exercises. An exercise file holds only its own |
| `engine.js` | Judging, stages, diagnosis, screens. No exercise text |
| `revision.js` | Timed revision (90 minutes by default): `machine()` chooses and orders the work, `create()` draws it |
| `data/revision.json` | Its content: exercises covered, relations, conditions, model sentences, priorities of each question. Written by `tools/revision.js` |
| `verify-revision.js` | Content of the revision, then simulated students with a simulated clock (`--table` prints the times) |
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

## Timed revision

`diag → plan → work → mix → recall → Flash Final`. It covers the 15 exercises (84 questions, 32 concepts). The student chooses the lessons already done: a question is used only if every step belongs to one of them.

- Order of the weak concepts: mistakes recorded (40 %), number of our 84 questions that use the concept (40 %), links with other concepts (20 %); a weak prerequisite goes first. The screen never claims that a question is likely in the exam.
- Time: 12 minutes a point (4 h for 20 points), corrected by the student's own speed during the session. A choice is made only when an activity ends; when time is over, the student may finish or go to the final sheet.
- The running session is in `bleuupanda.revision90`, on the device only. Its result is in `rev` of `bleuupanda.nationaux.v1`; the records of the questions are not changed.
- The mixed part prefers today's mistakes, concepts not met yet and questions not seen in the last two revisions.
- `given`: earlier results a question may use when the student jumps to it. `needs`: the questions they come from.
- After adding an exercise to `data/index.json`: add its questions to `Q` and its new concepts to `S` in `tools/revision.js`, then run it.

## Artificial intelligence

`learn/ai-provider.js` holds the BleuPanda character, the context and the rules. No provider is registered, so no button is shown and nothing is sent. `message(context, true)` adds the short style of the timed revision; `machine().record(session)` gives the student's real step.
See `ETUDE-IA.md`.
