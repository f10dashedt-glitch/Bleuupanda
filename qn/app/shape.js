/* BleuPanda Qn · does this device draw the official fonts as they are made? Warsh uses letters added to Unicode in 2021: an older browser
   puts the number of the ayah beside its circle and the dot of the wasl inside the alif. The text is then right but its drawing is not,
   so the Mushaf is not shown. Each row is a word of the text (ayah, word) with its width, height and depth at 100 px; together
   they contain every sign of the riwaya. */
(function (root) {
  'use strict';
  const WORDS = {warsh:[[0,0,192,90,6],[0,1,82,49,20],[0,2,107,65,38],[0,3,344,90,27],[1,0,199,93,45],[2,2,255,85,46],[4,0,161,70,21],[6,4,349,102,27],[7,6,159,73,15],[11,3,143,79,27],[11,4,223,83,46],[12,8,187,109,27],[15,8,114,75,46],[18,12,80,101,3],[20,1,233,91,44],[22,0,263,92,46],[22,14,214,92,32],[26,2,221,86,27],[27,12,96,41,37],[34,17,129,76,24],[40,8,145,87,26],[45,2,240,86,27],[66,51,248,93,45],[138,3,57,82,13],[166,6,218,84,38],[306,1,294,77,46],[1226,0,171,103,21],[3189,7,186,81,34],[15,11,371,106,27],[105,9,318,106,27],[205,37,234,93,43]],hafs:[[0,0,105,51,46],[0,1,107,87,20],[0,2,197,87,44],[0,3,299,87,46],[1,0,179,95,2],[6,8,342,87,23],[8,3,144,97,26],[8,5,159,76,15],[11,0,215,115,37],[11,4,144,109,46],[12,3,141,79,27],[13,8,189,116,27],[16,8,113,105,46],[19,11,237,110,18],[23,8,181,89,27],[23,14,216,94,33],[25,15,185,93,27],[28,12,96,41,37],[32,0,152,86,30],[32,27,137,107,6],[35,17,144,78,28],[37,9,215,105,41],[41,8,145,80,26],[47,9,126,82,60],[67,51,218,87,38],[251,13,235,89,27],[264,20,73,105,1],[1159,10,424,105,26],[1378,23,184,89,50],[1513,5,186,81,49],[1606,5,159,110,0],[2570,6,140,79,33],[4771,6,462,90,34],[15,9,346,76,27],[105,9,386,89,27],[205,11,258,72,46]]};
  const FAR = 8;
  function right(q) {
    const c = document.createElement('canvas').getContext('2d'); c.direction = 'rtl'; c.font = `100px "QN-${q.r}"`;
    return WORDS[q.r].every(([a, w, width, up, down]) => { const m = c.measureText(q.ayat[a].w[w]); return Math.abs(m.width - width) <= FAR && Math.abs(m.actualBoundingBoxAscent - up) <= FAR && Math.abs(m.actualBoundingBoxDescent - down) <= FAR; });
  }
  const api = { WORDS, right };
  if (typeof module !== 'undefined') module.exports = api; else root.QN_SHAPE = api;
})(typeof window === 'undefined' ? {} : window);
