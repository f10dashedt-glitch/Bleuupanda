/* English · pixel-art scenes (english/tools/pixel_art.py) and the official BleuPanda mascot in its poses. */
(function () {
  'use strict';
  const FILE = { trophy: 'observatory', lens: 'microscope', write: 'pencil' };
  const get = (n) => `<img class="scene-px" src="img/${FILE[n] || n || 'book'}.png" width="72" height="54" alt="" decoding="async">`;
  const MOOD = { happy: 'happy', think: 'think', kind: 'kind', calm: 'kind' };
  const bleu = (m) => `<img class="bleu bleu-${m}" src="img/head-${MOOD[m] || 'happy'}.webp" width="64" height="54" alt="" decoding="async">`;
  const pose = (p) => `<img class="pose pose-${p}" src="img/bleu-${p}.webp" alt="" decoding="async">`;
  /* Pictures of the learning methods, shared by every subject (learn/img). [width, height] keeps the page still while they load. */
  const SIZE = { paper_first_kit: [1296, 960], paper_first_calculations: [1280, 960], paper_first_feedback: [1200, 900], paper_first_solving: [1200, 900], paper_first_lap_desk: [1200, 896], paper_first_places: [1376, 768] };
  const learn = (n, cls) => { const [w, h] = SIZE[n] || [1024, 1024]; return `<img class="lp ${cls || ''}" src="../learn/img/${n}.webp" width="${w}" height="${h}" alt="" decoding="async">`; };
  const METHOD = { problem: 'learning_problem_based', discovery: 'learning_discovery', visual: 'learning_simulation', recall: 'learning_active_recall', explain: 'learning_feynman', interleave: 'learning_interleaved_practice', repair: 'learning_spaced_repetition', reading: 'bleupanda_reading', construct: 'bleupanda_writing' };
  const method = (m, words) => (METHOD[m] ? learn(m === 'visual' && words ? 'learning_visual' : METHOD[m], 'lp-m') : '');
  const I = {
    x: 'M6 6l12 12M18 6L6 18', back: 'M15 5l-7 7 7 7', sound: 'M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11', mute: 'M4 10v4h4l5 4V6L8 10zM17 10l4 4M21 10l-4 4',
    check: 'M5 12.500l4.500 4.500L19 7.500', star: 'M12 3v18M3 12h18M8 8l8 8M16 8l-8 8', lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3', print: 'M7 9V4h10v5M7 17H4v-7h16v7h-3M7 14h10v6H7z', bolt: 'M5 12h14'
  };
  const icon = (n) => `<svg class="ic ic-${n}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${I[n]}"/></svg>`;
  /* The four-point sparkle of the mascot artwork */
  const spark = '<svg class="spark" viewBox="0 0 9 9" aria-hidden="true" shape-rendering="crispEdges"><path d="M4 0h1v2h1v1h1v1h2v1H7v1H6v1H5v2H4V7H3V6H2V5H0V4h2V3h1V2h1z"/></svg>';
  window.EN_ART = { get, bleu, pose, icon, spark, learn, method };
})();
