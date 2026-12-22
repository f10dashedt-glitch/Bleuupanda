/* BleuPanda learning engine · the method library. No DOM and no subject knowledge here.
   A method says why it exists, what a subject module must provide (`needs`), how the student interacts,
   when it is complete and how much its result can be trusted:
     proof 'checked' = the answer is verified, 'self' = the student compares and reports, 'none' = exposure only. */
(function (root) {
  'use strict';
  const M = (id, name, min, proof, purpose, format, done) => ({ id, name, min, proof, purpose, format, done, needs: id });
  const METHODS = [
    M('problem', 'Problem first', 1, 'none', 'Meet the problem before the rule, so the rule answers a real question.', 'a situation and a first idea', 'a first idea is chosen'),
    M('discovery', 'Discovery', 2.5, 'checked', 'Find the rule in examples instead of receiving it.', 'examples, then two questions', 'the rule is stated correctly'),
    M('visual', 'See it', 1.5, 'none', 'Show the structure or the relationship in a picture that answers to touch.', 'interactive diagram', 'the diagram has been read'),
    M('recall', 'Active recall', 1.5, 'self', 'Pull the idea out of memory. That effort is what makes it stay.', 'think first, then compare', 'every key point is compared'),
    M('practice', 'Practice', 3, 'checked', 'Use the idea in short, varied exercises.', 'different kinds of exercises', 'all exercises are answered'),
    M('compare', 'Compare', 1.5, 'checked', 'Put two easily confused things side by side.', 'two contexts and one choice', 'the choice is made in a new context'),
    M('explain', 'Explain it', 2.5, 'checked', 'Explain in your own words, and find the gap in your own understanding.', 'say, write or type, then one targeted question', 'the targeted question is answered'),
    M('transfer', 'New situation', 1.5, 'checked', 'Use the idea where you have not seen it before.', 'unfamiliar exercise', 'the exercise is answered'),
    M('interleave', 'Mixed practice', 3, 'checked', 'Mix topics, so you must first decide which rule is needed.', 'exercises from several topics', 'all exercises are answered'),
    M('independent', 'On paper', 5, 'self', 'Build a complete answer alone, with paper and pen.', 'one longer task away from the screen', 'the work is compared with the criteria'),
    M('repair', 'Repair', 3, 'checked', 'Old mistakes return as new questions, just before you forget.', 'questions chosen from your mistakes', 'all questions are answered'),
    M('reading', 'Investigate a text', 6, 'checked', 'Find meaning and prove it with the text.', 'text, questions, evidence', 'answers and evidence are given'),
    M('construct', 'Build a text', 4, 'self', 'Grow one sentence into a paragraph.', 'guided steps', 'every step is written'),
    // Waiting for the science modules: selected only when a module really provides them.
    M('predict', 'Predict', 1, 'checked', 'Commit to a prediction before seeing the result.', 'choice or sketch', 'a prediction is made'),
    M('simulation', 'Experiment', 5, 'none', 'Change a quantity and observe a computed model.', 'validated simulation', 'the asked change was tried'),
    M('derivation', 'Derive it', 5, 'checked', 'Reach the formula step by step.', 'guided steps', 'each step is justified')
  ];
  root.BP_METHODS = METHODS.reduce((o, m) => { o[m.id] = m; return o; }, {});
})(typeof window !== 'undefined' ? window : globalThis);
