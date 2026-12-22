/* English · sounds made in the browser (Web Audio), no audio file to download. Created after the first tap,
   as browsers require. Speech uses the voices already installed on the device. */
(function () {
  'use strict';
  let ctx = null, voice = null;
  const set = () => window.EN.state.set;
  function tone(f, at, len, type, vol) {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at;
    o.type = type || 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime((vol || 0.5) * set().vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len + 0.02);
  }
  const S = {
    tap: () => tone(420, 0, 0.05, 'sine', 0.14),
    good: () => { tone(587, 0, 0.14, 'triangle'); tone(880, 0.09, 0.24, 'triangle'); },
    bad: () => { tone(262, 0, 0.16, 'sine', 0.42); tone(220, 0.11, 0.24, 'sine', 0.38); },
    xp: () => { tone(988, 0, 0.07, 'triangle', 0.26); tone(1319, 0.06, 0.12, 'triangle', 0.26); },
    stage: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.3, 'triangle', 0.42)),
    award: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * 0.08, 0.42, 'sine', 0.42))
  };
  function play(n) {
    if (!set().sound || !set().vol) return;
    try { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ctx = ctx || new A(); if (ctx.state === 'suspended') ctx.resume(); S[n](); } catch (e) { /* no audio on this device */ }
  }
  function pickVoice() {
    if (!('speechSynthesis' in window)) return;
    const en = speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang));
    voice = en.find((v) => v.localService && /GB|US/i.test(v.lang)) || en.find((v) => v.localService) || en[0] || null;
  }
  if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.addEventListener('voiceschanged', pickVoice); }
  function say(text, slow) {
    if (!voice) return false;
    const u = new SpeechSynthesisUtterance(String(text).replace(/\*/g, '')); u.voice = voice; u.lang = voice.lang; u.rate = slow ? 0.65 : 0.92; u.volume = Math.max(0.3, Math.min(1, set().vol * 1.6));
    speechSynthesis.cancel(); speechSynthesis.speak(u); return true;
  }
  window.EN_SOUND = { play, say, get canSpeak() { return !!voice; }, hush: () => { if ('speechSynthesis' in window) speechSynthesis.cancel(); } };
})();
