/* English · flat illustrations drawn in SVG. Colours come from CSS: --a (stage accent), --as (soft accent),
   --al (line), --surface. One drawing per stage, plus Bleu, the learning companion. */
(function () {
  'use strict';
  const wrap = (body, cls) => `<svg class="art ${cls || ''}" viewBox="0 0 120 96" aria-hidden="true" focusable="false"><ellipse class="s" cx="60" cy="52" rx="54" ry="38"/>${body}</svg>`;
  const person = (x, y, c, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><circle class="${c}" cx="0" cy="0" r="8"/><path class="${c}" d="M-13 26c0-10 5-15 13-15s13 5 13 15z"/></g>`;
  const A = {
    gift: `<g class="float"><path class="a" d="M36 48h48v32H36z"/><path class="d" d="M32 38h56v12H32z"/><path class="w" d="M55 38h10v42H55z"/><path class="l" d="M60 38c-14 0-20-6-16-12s14 0 16 12c2-12 12-18 16-12s-2 12-16 12z"/></g><path class="l tw" d="M96 20v10M91 25h10M22 26v8M18 30h8"/>`,
    megaphone: `<g class="float"><path class="a" d="M34 42l38-20v48L34 54z"/><path class="d" d="M24 41h12v14H24a7 7 0 0 1 0-14z"/><path class="d" d="M38 56l6 22h9l-5-19z"/></g><path class="l tw" d="M82 34l10-7M85 46h13M82 58l10 7"/>`,
    cup: `<path class="a" d="M38 42h38v22a14 14 0 0 1-14 14H52a14 14 0 0 1-14-14z"/><path class="l" d="M76 48h6a8 8 0 0 1 0 16h-6"/><path class="wl" d="M56 42l-5 10 8 5-5 11"/><path class="l tw" d="M46 34c-4-5 4-7 0-13M58 34c-4-5 4-7 0-13"/><path class="d" d="M30 80h54v5H30z"/><g class="float"><rect class="d" x="80" y="14" width="26" height="20" rx="7"/><path class="d" d="M86 32v8l8-8z"/><path class="wl" d="M93 19v6M93 29v1"/></g>`,
    backpack: `<path class="l" d="M50 28v-6a10 10 0 0 1 20 0v6"/><rect class="a" x="36" y="26" width="48" height="56" rx="16"/><rect class="d" x="43" y="52" width="34" height="24" rx="7"/><path class="wl" d="M43 60h34M60 58v6"/><path class="wl" d="M50 40h20"/><g class="float"><rect class="d" x="90" y="24" width="18" height="24" rx="3" transform="rotate(12 99 36)"/><path class="wl" d="M96 32l8 2M95 38l8 2"/></g>`,
    people: person(38, 40, 'd', 1.15) + person(82, 40, 'd', 1.15) + person(60, 48, 'a', 1.3) + `<path class="l tw" d="M60 16c-3-5-10-2-7 3 2 3 7 7 7 7s5-4 7-7c3-5-4-8-7-3z"/>`,
    puzzle: `<path class="a" d="M26 32h24c-2-9 12-9 10 0h2v14c9-2 9 12 0 10v18H26z"/><g class="slot"><path class="d" d="M70 32h26v42H70V56c9 2 9-12 0-10z"/></g><path class="l tw" d="M60 14v8M46 18l4 6M74 18l-4 6"/>`,
    scales: `<path class="l" d="M60 20v56M44 80h32"/><g class="sway"><path class="l" d="M30 30h60"/><path class="a" d="M16 52h28a14 11 0 0 1-28 0z"/><path class="d" d="M76 52h28a14 11 0 0 1-28 0z"/><path class="l" d="M30 30L18 52M30 30l12 22M90 30L78 52M90 30l12 22"/></g><circle class="a" cx="60" cy="20" r="5"/>`,
    clock: `<circle class="a" cx="60" cy="50" r="30"/><circle class="w" cx="60" cy="50" r="23"/><path class="l spin" d="M60 50V34"/><path class="l" d="M60 50l-10 6"/><circle class="d" cx="60" cy="50" r="3"/><path class="l" d="M22 44a39 39 0 0 1 14-25M36 19l-9 1M36 19l0 9"/>`,
    flower: `<path class="l" d="M60 50v32M60 72c-10 0-14-6-14-10 8 0 13 4 14 10zM60 66c9 0 12-5 13-9-8 0-12 3-13 9z"/><g class="float">${[0, 72, 144, 216, 288].map((r) => `<ellipse class="a" cx="60" cy="22" rx="8" ry="12" transform="rotate(${r} 60 36)"/>`).join('')}<circle class="w" cx="60" cy="36" r="7"/></g><path class="d" d="M84 26h24v16H96l-7 7v-7h-5z"/>`,
    swap: `<rect class="a" x="18" y="34" width="34" height="28" rx="8"/><rect class="d" x="68" y="34" width="34" height="28" rx="8"/><path class="wl" d="M27 48h16M77 48h16"/><path class="l dash" d="M36 26c10-14 38-14 48 0M84 26l1-9M84 26l-9-2M84 70c-10 14-38 14-48 0M36 70l-1 9M36 70l9 2"/>`,
    trophy: `<path class="l" d="M42 28H28c0 14 6 20 16 21M78 28h14c0 14-6 20-16 21"/><path class="a" d="M40 20h40v20c0 14-8 22-20 22s-20-8-20-22z"/><path class="d" d="M55 60h10v12H55zM44 72h32v9H44z"/><path class="w" d="M60 28l3.5 7 7.5 1-5.500 5 1.500 8-7-4-7 4 1.500-8-5.500-5 7.500-1z"/><path class="l tw" d="M18 60l6-4M102 60l-6-4M60 8v5"/>`,
    book: `<path class="a" d="M60 32c-10-8-24-8-36-5v44c12-3 26-3 36 5z"/><path class="d" d="M60 32c10-8 24-8 36-5v44c-12-3-26-3-36 5z"/><path class="wl" d="M32 40c7-1 14 0 20 3M32 51c7-1 14 0 20 3M88 40c-7-1-14 0-20 3M88 51c-7-1-14 0-20 3"/>`,
    lens: `<circle class="a" cx="54" cy="44" r="24"/><circle class="w" cx="54" cy="44" r="17"/><path class="d" d="M70 58l7-6 21 22-8 7z"/><path class="l tw" d="M46 44l6 6 11-12"/>`
  };
  /* Bleu: a blue panda. mood = calm | happy | think | kind */
  function bleu(mood) {
    const eye = { calm: '<circle class="k" cx="36" cy="46" r="3.200"/><circle class="k" cx="60" cy="46" r="3.200"/>', happy: '<path class="kl" d="M31 47q5-6 10 0M55 47q5-6 10 0"/>', think: '<circle class="k" cx="38" cy="43" r="3.200"/><circle class="k" cx="62" cy="43" r="3.200"/>', kind: '<circle class="k" cx="36" cy="47" r="3.200"/><circle class="k" cx="60" cy="47" r="3.200"/><path class="kl" d="M30 39l8-2M66 39l-8-2"/>' }[mood] || '';
    const mouth = { calm: 'M43 60q5 4 10 0', happy: 'M41 58q7 10 14 0z', think: 'M45 61h7', kind: 'M43 61q5 3 10 0' }[mood] || 'M43 60q5 4 10 0';
    return `<svg class="bleu bleu-${mood}" viewBox="0 0 96 96" aria-hidden="true" focusable="false"><g class="bob"><circle class="b2" cx="20" cy="22" r="12"/><circle class="b2" cx="76" cy="22" r="12"/><path class="b1" d="M48 12c24 0 38 14 38 34S70 80 48 80 10 66 10 46s14-34 38-34z"/><ellipse class="b2" cx="34" cy="46" rx="11" ry="13" transform="rotate(14 34 46)"/><ellipse class="b2" cx="62" cy="46" rx="11" ry="13" transform="rotate(-14 62 46)"/><circle class="b1" cx="36" cy="46" r="6"/><circle class="b1" cx="60" cy="46" r="6"/>${eye}<ellipse class="k" cx="48" cy="55" rx="4" ry="2.600"/><path class="${mood === 'happy' ? 'k' : 'kl'}" d="${mouth}"/></g></svg>`;
  }
  const I = {   // small interface icons, one stroke style
    x: 'M6 6l12 12M18 6L6 18', back: 'M15 5l-7 7 7 7', sound: 'M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11', mute: 'M4 10v4h4l5 4V6L8 10zM17 10l4 4M21 10l-4 4',
    check: 'M5 12.500l4.500 4.500L19 7.500', heart: 'M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.300 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z', flame: 'M12 3c1 4 5 5.500 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.500 1 2 1.500 2C10 8 11 5 12 3z', bolt: 'M13 3L5 14h6l-1 7 8-11h-6z', star: 'M12 4l2.500 5.200 5.700.8-4.100 4 1 5.700L12 17l-5.100 2.700 1-5.700-4.100-4 5.700-.8z', lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3', print: 'M7 9V4h10v5M7 17H4v-7h16v7h-3M7 14h10v6H7z'
  };
  const icon = (n) => `<svg class="ic ic-${n}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${I[n]}"/></svg>`;
  window.EN_ART = { get: (n) => wrap(A[n] || A.book, 'art-' + n), bleu, icon };
})();
