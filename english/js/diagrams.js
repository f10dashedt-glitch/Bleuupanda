/* English · the picture of each idea. A diagram shows the structure and answers to taps:
   pattern (sentence blocks), branch (one idea, several ways to say it), particles (families of phrasal verbs). */
(function () {
  'use strict';
  const S = window.SUITES, VERBS = window.EN_VERBS, { h, esc } = window.EN_EX, SND = window.EN_SOUND;
  const B = (role, t) => ({ role, t });
  /* roles: do = doer, ob = object, be, pp = past participle, vb = verb, fx = fixed words */
  const blocks = (l) => `<span class="sen">${l.map((b) => `<b class="bk bk-${b.role}">${esc(b.t)}</b>`).join(' ')}</span>`;
  const seg = (label, names, on) => `<div class="seg" role="radiogroup" aria-label="${label}">${names.map((n, i) => `<button type="button" role="radio" aria-checked="${i === on}" data-i="${i}">${esc(n)}</button>`).join('')}</div>`;
  function tabs(el, on) { el.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (!b) return; el.querySelectorAll('[data-i]').forEach((x) => x.setAttribute('aria-checked', String(x === b))); SND.play('tap'); on(Number(b.dataset.i)); }); }

  const PASSIVE = [['Present', 'eat', 'is'], ['Past', 'ate', 'was'], ['Present perfect', 'have eaten', 'has been'], ['Continuous', 'are eating', 'is being']];
  function passive() {
    let i = 0; const el = h(`<div class="dia dia-passive"><div class="cross"><p class="act"></p><svg viewBox="0 0 300 44" preserveAspectRatio="none" aria-hidden="true"><path class="p-ob" d="M250 0C250 26 40 18 40 44"/><path class="p-do" d="M40 0C40 26 250 18 250 44"/></svg><p class="pas" aria-live="polite"></p></div>${seg('Tense', PASSIVE.map((t) => t[0]), 0)}<p class="cap">The object moves to the front. <em class="t-be">be</em> carries the tense, <em class="t-pp">eaten</em> never changes.</p></div>`);
    const draw = () => { const t = PASSIVE[i]; el.querySelector('.act').innerHTML = blocks([B('do', 'Animals'), B('vb', t[1]), B('ob', 'grass')]); el.querySelector('.pas').innerHTML = blocks([B('ob', 'Grass'), B('be', t[2]), B('pp', 'eaten'), B('do', 'by animals')]); const c = el.querySelector('.cross'); c.classList.remove('go'); void c.offsetWidth; c.classList.add('go'); };
    tabs(el, (n) => { i = n; draw(); }); draw(); return el;
  }
  const USED = [['Yes, then', [B('do', 'She'), B('be', 'used to'), B('vb', 'write'), B('ob', 'letters')], 'True many times in the past. Finished now.', 1], ['No, not then', [B('do', 'She'), B('be', 'didn’t use to'), B('vb', 'write'), B('ob', 'letters')], 'did already shows the past, so use loses its d.', 0], ['Question', [B('be', 'Did'), B('do', 'she'), B('be', 'use to'), B('vb', 'write'), B('ob', 'letters?')], 'did comes first, and again: no d.', 2]];
  function usedto() {
    const el = h(`<div class="dia dia-used"><div class="tl" aria-hidden="true"><span class="past">${'<i></i>'.repeat(9)}</span><span class="now"></span><span class="aft"></span><small>past</small><small>now</small></div><p class="act" aria-live="polite"></p>${seg('Form', USED.map((u) => u[0]), 0)}<p class="cap"></p></div>`);
    const draw = (i) => { const u = USED[i]; el.querySelector('.act').innerHTML = blocks(u[1]); el.querySelector('.cap').textContent = u[2]; el.querySelector('.tl').dataset.k = u[3]; };
    tabs(el, draw); draw(0); return el;
  }
  const YOUTH = [['Give advice', [B('do', 'We'), B('be', 'should'), B('vb', 'develop'), B('ob', 'their gifts')], 'should + base verb. No to, no -ing.'], ['Say it is a bad idea', [B('do', 'We'), B('be', 'shouldn’t'), B('vb', 'ignore'), B('ob', 'their gifts')], 'shouldn’t + base verb.'], ['Say it is necessary', [B('do', 'They'), B('be', 'must'), B('vb', 'get'), B('ob', 'involved in social matters')], 'must + base verb.'], ['Open a door for them', [B('do', 'We'), B('be', 'should'), B('vb', 'allow'), B('ob', 'them'), B('fx', 'to'), B('vb', 'express'), B('ob', 'themselves')], 'allow, encourage + someone + to + verb.']];
  function youth() {
    const el = h(`<div class="dia">${seg('What do you want to do?', YOUTH.map((u) => u[0]), 0)}<p class="act" aria-live="polite"></p><p class="cap"></p></div>`);
    const draw = (i) => { el.querySelector('.act').innerHTML = blocks(YOUTH[i][1]); el.querySelector('.cap').textContent = YOUTH[i][2]; };
    tabs(el, draw); draw(0); return el;
  }
  const branch = (root, arms, cls) => h(`<div class="dia branch ${cls || ''} n${arms.length}"><p class="root">${esc(root)}</p><div class="arms">${arms.map(([t, l, k]) => `<section class="arm arm-${k || ''}"><h3>${esc(t)}</h3><ul>${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>`).join('')}</div></div>`);
  const L = (id, n) => S.lists[id][n];
  const MAP = {
    passive, usedto, youth,
    gifts: () => branch('a gift', [['a present', ['a gift = a present', 'You give it, you open it.']], ['a natural ability', ['a gift for drawing', 'be gifted = talented = skilled', 'You are born with it, you develop it.'], 'b']]),
    women: () => branch('Women in society', [['In the past', L('women', 0)[1]], ['The struggle', L('women', 1)[1], 'b'], ['Now', L('women', 2)[1], 'c']]),
    complaints: () => branch('The customer complains', [['Making the complaint', L('complaints', 0)[1]], ['Accepting it', L('complaints', 1)[1], 'c'], ['Rejecting it', L('complaints', 2)[1], 'd']]),
    apologies: () => branch('Something went wrong', [['You apologise', L('apologies', 0)[1]], ['The other person answers', L('apologies', 1)[1], 'c']])
  };
  /* Phrasal verbs sorted by their small word: the class list seen as families */
  function particles(card, group, max) {
    const list = VERBS.filter((v) => !group || v.g === group), fam = {};
    list.forEach((v) => { const p = v.v.split(' ')[1]; (fam[p] = fam[p] || []).push(v); });
    const keys = Object.keys(fam).filter((k) => fam[k].length > 1).sort((a, b) => fam[b].length - fam[a].length), rest = list.filter((v) => fam[v.v.split(' ')[1]].length < 2);
    if (rest.length) { fam['one of a kind'] = rest; keys.push('one of a kind'); }
    const el = h(`<div class="dia parts-x"><div class="cloud" role="radiogroup" aria-label="Small word">${keys.map((k, i) => `<button type="button" role="radio" data-i="${i}" aria-checked="${!i}" style="--n:${Math.min(12, fam[k].length)}">${esc(k)}<sup>${fam[k].length}</sup></button>`).join('')}</div><ul class="verbs" aria-live="polite"></ul></div>`);
    const more = h('<button type="button" class="link more"></button>'); el.append(more); let at = 0;
    const draw = (i, all) => { const l = fam[keys[i]], cut = max && !all && l.length > max; at = i; el.querySelector('.verbs').innerHTML = (cut ? l.slice(0, max) : l).map(card).join(''); more.hidden = !cut; more.textContent = `Show all ${l.length} with “${keys[i]}”`; };
    more.addEventListener('click', () => draw(at, true));
    tabs(el, (i) => draw(i)); draw(0); return el;
  }
  /* Colour the parts of a passive or “used to” sentence. Returns '' when the sentence has no such structure. */
  function structure(text) {
    const t = String(text).trim(); let m = t.match(/^(.+?) ((?:has|have|had) been|(?:is|are|was|were|am) being|is|are|was|were) ([a-z]+(?:ed|en|wn|ne|de|ht|un|ld|ade|ound|ut))\b( by .+?)?([.?!]?|(?: .*))$/);
    if (m) return blocks([B('ob', m[1]), B('be', m[2]), B('pp', m[3])].concat(m[4] ? [B('do', m[4].trim() + (m[5] || ''))] : m[5] && m[5].trim().length > 1 ? [B('fx', m[5].trim())] : []));
    m = t.match(/^(Did) (.+?) (use to) ([a-z]+)( .*)?$/);
    if (m) return blocks([B('be', m[1]), B('do', m[2]), B('be', m[3]), B('vb', m[4])].concat(m[5] ? [B('ob', m[5].trim())] : []));
    m = t.match(/^(.+?) (used to|didn[’']t use to|use to) ([a-z]+)( .*)?$/);
    if (m) return blocks([B('do', m[1]), B('be', m[2]), B('vb', m[3])].concat(m[4] ? [B('ob', m[4].trim())] : []));
    return '';
  }
  window.EN_DIA = { get: (id) => (MAP[id] ? MAP[id]() : null), has: (id) => !!MAP[id], particles, structure, blocks, B };
})();
