# BleuPanda learning engine

Knowledge begins with curiosity, develops through understanding, and becomes mastery through practice.

Deterministic rules, no AI and no server. Every choice carries a reason that the student can read.

| File | Role |
| --- | --- |
| `methods.js` | Method library: purpose, format, completion, how far the result can be trusted |
| `engine.js` | Student model, method selector (`SEQ`), session planner, review schedule (1, 3, 7, 16, 35 days) |
| `english/js/module.js` | The English subject module (pilot) |
| `english/js/activities.js` | English interface of the methods, including Paper-First |
| `english/content/methods.js` | English material: problems, recall points, explanations, paper tasks, comparisons, evidence |

## The student model

Classes: Not understood yet, Developing, Needs reinforcement, Mastered. Checked answers decide. Failed recall, elapsed time and
"sure but wrong" can lower a class. Self-reported paper work never raises it: it always leads to a checked question.

## Adding a subject

1. Write a module with `concepts()`, `kind(id)`, `title(id)`, `signals(id)`, `has(method, id, ctx)` and `build(step, ctx)`.
2. Create the engine with its own storage key: `BP_ENGINE.create(module, 'bleuupanda.physics.learn.v1', localStorage)`.
3. Methods that `has()` refuses are never planned, so a subject can start with two or three.

Science kinds already in `SEQ`: `formula` (problem, discovery, derivation, recall, paper) and `phenomenon`
(predict, simulation, explain, derivation, paper). **The first science module is `suites/lab.js`, used by Dipôle RL (material: `dipole-rl/content/lab-*.js`, check: `node dipole-rl/tools/verify-lab.js`). It keeps its data inside the course state, so it needs no storage key of its own. No Chemistry module exists yet.** The test uses a small stub.

## Contract for a simulation

Dipôle RL has computed graphs (`dipole-rl/content/model.js`). A simulation may be added only if it:

- computes a stated model (equation, units, valid range), checked against known values in a test;
- asks for a prediction first, then lets the student change one quantity, then asks what changed and why;
- draws with canvas or SVG, pauses when hidden, works by keyboard, and respects reduced motion;
- has a still alternative (graph or table) and never presents a decorative animation as a result.

## Paper & pen exam

`paper-exam.js` + `paper-exam.css` show a whole exam paper and a clock; the student writes on real paper. Order: cover, write
(no help, no feedback), report (final results, checked before any solution is shown), mark (the student ticks the marking scheme), end.
Papers live in `english/content/papers.js` and `dipole-rl/content/papers.js`; check them with `node learn/verify-papers.js`.
State is kept in the course state (`paper` in English, `exam` in Dipole RL). The mark schedules reviews; it never raises a level.
Papers are original: never call them official.
