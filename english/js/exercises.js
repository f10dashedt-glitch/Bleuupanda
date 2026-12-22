/* English · one renderer per kind of exercise. Each returns { el, ready(), check(), auto?, reveal?() }:
   check() gives { ok, given, mis, other, slip }. `on.ready` tells the player that an answer can be checked,
   `on.auto` ends the exercise by itself (matching, sorting). */
(function () {
  'use strict';
  const EN = window.EN, SND = window.EN_SOUND, ART = window.EN_ART;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const md = (s) => esc(s).replace(/\*([^*]+)\*/g, '<mark>$1</mark>').replace(/_{3,}/g, '<span class="gap"></span><span class="sr">blank</span>');
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const plain = (s) => String(s).replace(/\*/g, '');
  const stem = (e) => `<h2 class="q" tabindex="-1">${md(e.q)}</h2>${e.quote ? `<p class="quote">${md(e.quote)}</p>` : ''}`;
  const helpLang = () => (EN.state.set.help === 'ar' ? 'ar' : 'fr');

  function mc(e, on) {
    const opts = EN.shuffle([{ t: e.a, ok: true }].concat(e.o.map(([t, mis, v]) => ({ t, mis, v }))));
    const el = h(`<div>${e.chat ? `<div class="chat">${e.chat.map((m, i) => `<p class="bub ${(e.chat.length - i) % 2 ? 'them' : 'me'}">${md(m)}</p>`).join('')}</div>` : ''}${stem(e)}<div class="opts" role="radiogroup" aria-label="Answers">${opts.map((o, i) => `<button type="button" class="opt" role="radio" aria-checked="false" data-i="${i}"><span class="key" aria-hidden="true">${'ABCDEF'[i]}</span><span>${md(o.t)}</span></button>`).join('')}</div></div>`);
    let pick = -1, off = false;
    const btns = [...el.querySelectorAll('.opt')];
    const choose = (i) => { if (off || !btns[i]) return; pick = i; btns.forEach((b, k) => b.setAttribute('aria-checked', String(k === i))); SND.play('tap'); on.ready(true); };
    btns.forEach((b, i) => b.addEventListener('click', () => choose(i)));
    return { el, key: (n) => choose(n - 1), check() { off = true; const o = opts[pick]; btns.forEach((b, i) => { b.disabled = true; if (opts[i].ok) b.classList.add('is-ok'); else if (i === pick) b.classList.add('is-no'); }); return { ok: !!o.ok, given: o.t, mis: o.mis, other: o.v }; } };
  }

  function tiles(e, on, listen) {
    const words = e.a.split(' '), all = EN.shuffle(words.concat(e.x || []).map((w, k) => ({ w, k })));
    const src = e.from ? `<p class="from" dir="auto" lang="${helpLang()}">${esc(e.from[helpLang()])}</p>` : '';
    const el = h(`<div>${stem(e)}${src}${listen ? `<div class="ears"><button type="button" class="ear">${ART.icon('sound')}<span>Play</span></button><button type="button" class="ear slow">${ART.icon('sound')}<span>Slowly</span></button></div>` : ''}<div class="line" aria-label="Your sentence" aria-live="polite"></div><div class="bank" aria-label="Words"></div></div>`);
    const line = el.querySelector('.line'), bank = el.querySelector('.bank'); let mine = [], off = false;
    const btns = all.map((t) => {
      const slot = h('<span class="slot-w"></span>'), b = h(`<button type="button" class="tile">${esc(t.w)}</button>`);
      slot.append(b); bank.append(slot);
      b.addEventListener('click', () => { if (off) return; SND.play('tap'); const at = mine.indexOf(t); if (at < 0) { slot.style.width = b.offsetWidth + 'px'; mine.push(t); line.append(b); } else { mine.splice(at, 1); slot.append(b); slot.style.width = ''; } on.ready(mine.length > 0); });
      return b;
    });
    if (listen) { const [a, b] = el.querySelectorAll('.ear'); a.addEventListener('click', () => SND.say(e.a)); b.addEventListener('click', () => SND.say(e.a, true)); setTimeout(() => el.isConnected && SND.say(e.a), 350); }
    return { el, check() {
      off = true; btns.forEach((b) => { b.disabled = true; });
      const given = mine.map((t) => t.w).join(' '), ok = [e.a].concat(e.alt || []).includes(given);
      line.classList.add(ok ? 'is-ok' : 'is-no');
      const same = given.split(' ').sort().join(' ') === words.slice().sort().join(' ');
      return { ok, given, mis: same ? 'order' : e.tag };
    } };
  }

  function order(e, on) {
    const all = EN.shuffle(e.a.map((w, k) => ({ w, k })));
    const el = h(`<div>${stem(e)}<ol class="turns" aria-label="Your order" aria-live="polite"></ol><div class="stack" aria-label="Lines"></div></div>`);
    const out = el.querySelector('.turns'), bank = el.querySelector('.stack'); let mine = [], off = false;
    const btns = all.map((t) => { const b = h(`<button type="button" class="turn">${esc(t.w)}</button>`); bank.append(b);
      b.addEventListener('click', () => { if (off) return; SND.play('tap'); const at = mine.indexOf(t); if (at < 0) { mine.push(t); const li = h('<li></li>'); li.append(b); out.append(li); } else { mine.splice(at, 1); const li = b.parentNode; bank.append(b); li.remove(); } on.ready(mine.length === all.length); }); return b; });
    return { el, check() { off = true; btns.forEach((b) => { b.disabled = true; }); const ok = mine.every((t, i) => t.w === e.a[i]); mine.forEach((t, i) => btns[all.indexOf(t)].classList.add(t.w === e.a[i] ? 'is-ok' : 'is-no')); return { ok, given: mine.map((t) => t.w).join(' / '), mis: 'dialogue' }; } };
  }

  function fill(e, on) {
    const el = h(`<div>${stem(e)}${e.hint ? `<p class="hint">Meaning: ${esc(e.hint)}</p>` : ''}<label class="sr" for="typed">Your answer</label><input id="typed" class="typed" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Type your answer"><p class="slip" role="status"></p></div>`);
    const inp = el.querySelector('input'); let slips = 0;
    inp.addEventListener('input', () => on.ready(!!inp.value.trim()));
    return { el, focus: () => inp.focus({ preventScroll: true }), check() {
      const r = EN.judge(e, inp.value);
      if (r.slip) { if (slips++) return finish({ ok: false, given: inp.value, mis: e.tag }); el.querySelector('.slip').textContent = 'So close! One letter is wrong. Look at the spelling and try again.'; inp.focus(); return { again: true }; }
      return finish(r);
      function finish(x) { inp.disabled = true; inp.classList.add(x.ok ? 'is-ok' : 'is-no'); el.querySelector('.slip').textContent = ''; return x; }
    } };
  }

  function error(e, on) {
    const ws = e.w.split(' ');
    const el = h(`<div>${stem(e)}<p class="words">${ws.map((w, i) => `<button type="button" class="word" aria-pressed="false" data-i="${i}">${esc(w)}</button>`).join(' ')}</p><div class="fixes" hidden><p>Replace <mark></mark> with …</p><div class="opts row" role="radiogroup" aria-label="Corrections"></div></div></div>`);
    const btns = [...el.querySelectorAll('.word')], box = el.querySelector('.fixes'), row = box.querySelector('.opts');
    const opts = EN.shuffle([{ t: e.a, ok: true }].concat(e.o.map(([t, mis]) => ({ t, mis })))); let at = -1, pick = null, off = false;
    row.append(...opts.map((o) => { const b = h(`<button type="button" class="opt" role="radio" aria-checked="false"><span>${esc(o.t)}</span></button>`); b.addEventListener('click', () => { if (off) return; pick = o; [...row.children].forEach((x) => x.setAttribute('aria-checked', String(x === b))); SND.play('tap'); on.ready(true); }); return b; }));
    btns.forEach((b, i) => b.addEventListener('click', () => {
      if (off) return; at = i; SND.play('tap'); btns.forEach((x, k) => x.setAttribute('aria-pressed', String(k === i)));
      // A wrong word can be checked at once: choosing its “correction” would only confuse.
      const hit = ws[i] === e.bad; box.hidden = !hit; box.querySelector('mark').textContent = ws[i]; pick = null; [...row.children].forEach((x) => x.setAttribute('aria-checked', 'false')); on.ready(!hit);
    }));
    return { el, check() { off = true; btns.concat([...row.children]).forEach((b) => { b.disabled = true; }); const right = ws.indexOf(e.bad); btns[right].classList.add('is-ok'); if (at !== right) btns[at].classList.add('is-no'); [...row.children].forEach((b, i) => { if (opts[i].ok) b.classList.add('is-ok'); else if (opts[i] === pick) b.classList.add('is-no'); }); box.hidden = false; box.querySelector('mark').textContent = e.bad;
      return at !== right ? { ok: false, given: `I tapped “${ws[at]}”`, mis: e.tag } : { ok: !!pick.ok, given: `${e.bad} → ${pick.t}`, mis: pick.mis }; } };
  }

  function match(e, on) {
    const L = EN.shuffle(e.p.map((p, i) => ({ t: p[0], i }))), R = EN.shuffle(e.p.map((p, i) => ({ t: p[1], i })));
    const col = (a, s) => `<div class="col">${a.map((x) => `<button type="button" class="pair" data-s="${s}" data-i="${x.i}" aria-pressed="false">${esc(x.t)}</button>`).join('')}</div>`;
    const el = h(`<div>${stem(e)}<div class="match">${col(L, 'l')}${col(R, 'r')}</div></div>`); let sel = null, left = e.p.length, wrong = null;
    el.addEventListener('click', (ev) => {
      const b = ev.target.closest('.pair'); if (!b || b.disabled) return;
      if (!sel || sel === b || sel.dataset.s === b.dataset.s) { if (sel) sel.setAttribute('aria-pressed', 'false'); sel = sel === b ? null : b; if (sel) sel.setAttribute('aria-pressed', 'true'); SND.play('tap'); return; }
      const a = sel; sel = null; a.setAttribute('aria-pressed', 'false');
      if (a.dataset.i === b.dataset.i) { [a, b].forEach((x) => { x.disabled = true; x.classList.add('is-ok'); }); SND.play('xp'); if (!--left) setTimeout(on.auto, 380); return; }
      const l = a.dataset.s === 'l' ? a : b, r = l === a ? b : a; if (!wrong) wrong = [Number(l.dataset.i), Number(r.dataset.i)];
      SND.play('bad'); [a, b].forEach((x) => { x.classList.remove('shake'); void x.offsetWidth; x.classList.add('shake'); });
    });
    return { el, auto: true, check() { return wrong ? { ok: false, given: `${e.p[wrong[0]][0]} = ${e.p[wrong[1]][1]}`, fix: `${e.p[wrong[0]][0]} = ${e.p[wrong[0]][1]}`, mis: e.tag, vid: e.vids && e.vids[wrong[0]] } : { ok: true, given: 'All pairs' }; } };
  }

  function sort(e, on) {
    const list = EN.shuffle(e.p.map(([t, b]) => ({ t, b }))); let i = 0; const wrong = [];
    const el = h(`<div>${stem(e)}<div class="deck"><p class="count"></p><p class="phrase" aria-live="polite"></p></div><div class="buckets n${e.b.length}">${e.b.map((b, k) => `<div><button type="button" class="bucket" data-b="${k}"><span class="key" aria-hidden="true">${'ABCDEF'[k]}</span>${esc(b)}</button><ul></ul></div>`).join('')}</div></div>`);
    const ph = el.querySelector('.phrase'), ct = el.querySelector('.count'), bs = [...el.querySelectorAll('.bucket')]; let busy = false;
    const show = () => { ph.textContent = list[i].t; ct.textContent = `${i + 1} / ${list.length}`; ph.classList.remove('in'); void ph.offsetWidth; ph.classList.add('in'); };
    const put = (k) => { if (busy || !bs[k] || i >= list.length) return; const x = list[i], ok = x.b === k; busy = true; if (!ok) wrong.push([x, k]); SND.play(ok ? 'xp' : 'bad'); bs[x.b].classList.add('pulse');
      const li = h(`<li class="${ok ? 'is-ok' : 'is-no'}">${esc(x.t)}</li>`); bs[x.b].parentNode.querySelector('ul').append(li);
      setTimeout(() => { bs[x.b].classList.remove('pulse'); busy = false; if (++i < list.length) show(); else { el.querySelector('.deck').hidden = true; bs.forEach((b) => { b.disabled = true; }); on.auto(); } }, ok ? 320 : 750); };
    bs.forEach((b, k) => b.addEventListener('click', () => put(k))); show();
    return { el, auto: true, key: (n) => put(n - 1), check() { if (!wrong.length) return { ok: true, given: 'All sorted' }; const [x, k] = wrong[0]; return { ok: false, given: `${x.t} → ${e.b[k]}`, fix: wrong.map(([w]) => `${w.t} → ${e.b[w.b]}`).join('\n'), mis: e.tag }; } };
  }

  const kinds = { mc, build: (e, on) => tiles(e, on), listen: (e, on) => tiles(e, on, true), order, fill, error, match, sort };
  /* The right answer in one readable sentence, for the feedback panel and the mistake collection. */
  function answer(e) {
    if (e.t === 'fill') return e.q.includes('___') && !e.verb && e.a[0].split(' ').length < 6 ? plain(e.q.split('→').pop().replace(/\(.*\)\s*$/, '').replace(/^.*?one (word|verb)[^:]*: /, '').trim()).replace('___', e.a[0]) : e.verb ? plain(EN.fillGap(EN.verbById[e.verb])) : e.a[0];
    if (e.t === 'error') return e.w.split(' ').map((w) => (w === e.bad ? (e.a === '(remove it)' ? '' : e.a) : w)).filter(Boolean).join(' ');
    if (e.t === 'match') return e.p.map((p) => `${p[0]} = ${p[1]}`).join('\n');
    if (e.t === 'sort') return e.b.map((b, i) => `${b}: ${e.p.filter((p) => p[1] === i).map((p) => p[0]).join(' / ')}`).join('\n');
    if (e.t === 'order') return e.a.join('\n');
    return plain(e.a);
  }
  window.EN_EX = { make: (e, on) => kinds[e.t](e, on), kinds, answer, esc, md, h, plain, helpLang };
})();
