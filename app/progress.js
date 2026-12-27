/* BleuPanda · local progress repository. The only place outside the lessons that knows how progress is stored.
   Lessons keep writing their own localStorage key (unchanged since the first release); this file reads them, cuts them into
   small records, and merges two versions of the same student without losing work. No DOM, no network: app/verify-sync.js runs it.

   Merge rules (deterministic, same result in any order, safe to repeat):
     passed, viewed, solved      kept if either side has it
     best scores, levels         the higher one
     attempts, errors (counters) both sides' new tries are added when the last common version is known, else the higher one
     review schedule, mistakes   the most recent answer decides
     activity, days, exam log    union, in time order
     XP                          never added blindly: recomputed from the unique exercises and stages behind it */
(function (root) {
  'use strict';
  const isObj = (x) => x !== null && typeof x === 'object' && !Array.isArray(x), copy = (x) => (x === undefined ? undefined : JSON.parse(JSON.stringify(x)));
  // Same key order everywhere, so that equal data gives equal text.
  const stable = (x) => (Array.isArray(x) ? `[${x.map(stable).join(',')}]` : isObj(x) ? `{${Object.keys(x).filter((k) => x[k] !== undefined).sort().map((k) => JSON.stringify(k) + ':' + stable(x[k])).join(',')}}` : JSON.stringify(x === undefined ? null : x));
  const COUNT = ['attempts', 'firstCorrect', 'wrong', 'first', 'n', 'fixed', 'lapses'];
  const LOCAL = ['lang', 'set', 'v', 'course', 'plan'];             // choices of this device, not evidence of learning
  const POINTS = { u: 10, a: 15, m: 20, challenge: 30, stage: 20, mastered: 50 };
  const stamp = (o) => ['last', 'at'].map((k) => (typeof o[k] === 'number' ? o[k] : 0)).reduce((a, b) => Math.max(a, b), 0);
  const day = (s) => { const m = /^(\d+)-(\d+)-(\d+)$/.exec(s || ''); return m ? m[1] * 10000 + m[2] * 100 + Number(m[3]) : 0; };

  function merge(a, b, base, key) {
    if (a === undefined || a === null) return copy(b); if (b === undefined || b === null) return copy(a);
    if (stable(a) === stable(b)) return copy(a);
    if (typeof a !== typeof b || Array.isArray(a) !== Array.isArray(b)) return stable(a) > stable(b) ? copy(a) : copy(b);
    if (typeof a === 'boolean') return a || b;
    if (typeof a === 'number') return COUNT.includes(key) && typeof base === 'number' ? Math.max(a, b, a + b - base) : Math.max(a, b);
    if (typeof a === 'string') { if (day(a) && day(b)) return day(a) >= day(b) ? a : b; return a.length === b.length ? (a > b ? a : b) : a.length > b.length ? a : b; }
    if (Array.isArray(a)) {
      const seen = new Map(); a.concat(b).forEach((x) => seen.set(isObj(x) && x.at ? `${x.at}|${x.id || x.type || ''}` : stable(x), x)); const l = [...seen.values()];
      if (l.every((x) => isObj(x) && typeof x.at === 'number')) return l.sort((x, y) => y.at - x.at || (stable(x) > stable(y) ? 1 : -1)).slice(0, 400);
      return l.sort((x, y) => (stable(x) > stable(y) ? 1 : -1));
    }
    if (key === 'day' || key === 'newCards') { const f = key === 'day' ? 'd' : 'day'; if (a[f] !== b[f]) return copy(day(a[f]) > day(b[f]) ? a : b); }
    if (key === 'streak') { const x = day(a.last) === day(b.last) ? (a.n >= b.n ? a : b) : day(a.last) > day(b.last) ? a : b; return Object.assign(copy(x), { best: Math.max(a.best || 0, b.best || 0) }); }
    const ta = stamp(a), tb = stamp(b);
    if (ta || tb) {
      // A session under way: the later one wins; for the same session, the one that went further.
      const far = (o) => (typeof o.i === 'number' ? o.i : 0) + (o.done ? 1e6 : 0), win = ta !== tb ? (ta > tb ? a : b) : far(a) !== far(b) ? (far(a) > far(b) ? a : b) : stable(a) > stable(b) ? a : b, out = copy(win);
      if (typeof a.lapses === 'number' && typeof b.lapses === 'number') out.lapses = Math.max(a.lapses, b.lapses);
      if (typeof a.n === 'number' && typeof b.n === 'number') out.n = Math.max(a.n, b.n);
      return out;
    }
    const out = {}, B = isObj(base) ? base : {};
    new Set(Object.keys(a).concat(Object.keys(b))).forEach((k) => { out[k] = merge(a[k], b[k], B[k], k); });
    return out;
  }

  /* XP that can be proved: exercises right the first time and stages passed (sciences), exercises solved (English). */
  const xpKey = (s) => (typeof s.points === 'number' ? 'points' : typeof s.xp === 'number' ? 'xp' : null);
  function evidence(s) {
    let n = 0;
    if (xpKey(s) === 'points') {
      Object.keys(s.questions || {}).forEach((id) => { if (s.questions[id] && s.questions[id].firstEver === true) { const m = /-([uam])\d+$/.exec(id); n += m ? POINTS[m[1]] : POINTS.challenge; } });
      Object.values(s.concepts || {}).forEach((c) => Object.keys((c && c.stages) || {}).forEach((k) => { if (c.stages[k] && c.stages[k].passed) n += POINTS.stage + (k === 'mastery' ? POINTS.mastered : 0); }));
    } else Object.values(s.concepts || {}).forEach((c) => Object.values((c && c.right) || {}).forEach((l) => { n += [0, 10, 12, 15][l] || 10; }));
    return n;
  }
  function mergeState(a, b, base) {
    if (!isObj(a)) return copy(b); if (!isObj(b)) return copy(a);
    const out = merge(a, b, base), k = xpKey(a);
    LOCAL.forEach((x) => { if (a[x] !== undefined) out[x] = copy(a[x]); });
    if (Array.isArray(out.activity)) out.activity = out.activity.slice(0, Math.max(30, a.activity ? a.activity.length : 0));
    if (k && xpKey(b) === k) out[k] = Math.max(a[k] - evidence(a), b[k] - evidence(b), 0) + evidence(out);
    return out;
  }

  /* Records: one small piece per concept, exercise, card… so that only what changed has to travel. */
  const MAPS = ['concepts', 'questions', 'cards', 'recall', 'challenges', 'verbs', 'mistakes', 'ach', 'drafts'];
  function toRecords(course, s) {
    const out = {}; if (!isObj(s)) return out;
    Object.keys(s).forEach((k) => {
      if (LOCAL.includes(k) || s[k] === undefined) return;
      if (MAPS.includes(k) && isObj(s[k])) Object.keys(s[k]).forEach((i) => { out[`${course}/${k}/${i}`] = s[k][i]; });
      else if (k === xpKey(s)) out[`${course}/${k}`] = Math.max(0, s[k] - evidence(s));   // the part without evidence; the rest is recomputed
      else out[`${course}/${k}`] = s[k];
    });
    return out;
  }
  function applyRecords(course, s, recs) {
    const out = copy(s) || {}, k = xpKey(out), rest = recs[`${course}/${k}`];
    const extra = rest !== undefined ? rest : k ? Math.max(0, out[k] - evidence(out)) : 0;
    Object.keys(recs).forEach((id) => { const [c, a] = id.split('/'), b = id.split('/').slice(2).join('/'); if (c !== course || a === k || LOCAL.includes(a)) return; if (b) { out[a] = out[a] || {}; out[a][b] = copy(recs[id]); } else out[a] = copy(recs[id]); });
    if (k) out[k] = extra + evidence(out);
    return out;
  }

  /* ───────── Repository over localStorage ───────── */
  const COURSE = /^bleuupanda\.([a-z0-9-]+)\.v1$/, GRAND = 'bleuupanda.grand', PREFS = 'bleuupanda.prefs';
  function repo(storage) {
    const get = (k) => { try { return JSON.parse(storage.getItem(k) || 'null'); } catch (e) { return null; } };
    return {
      keys() { const out = {}; try { for (let i = 0; i < storage.length; i++) { const k = storage.key(i), m = COURSE.exec(k); if (m) out[m[1]] = k; else if (k === GRAND) out.grand = k; else if (k === PREFS) out.prefs = k; } } catch (e) { /* storage blocked */ } return out; },
      key: (course) => (course === 'grand' ? GRAND : course === 'prefs' ? PREFS : `bleuupanda.${course}.v1`),
      put(course, text) { storage.setItem(this.key(course), text); }, drop(course) { storage.removeItem(this.key(course)); },
      raw(course) { try { return storage.getItem(this.key(course)); } catch (e) { return null; } },
      read(course) { const s = get(this.key(course)); return isObj(s) ? s : null; },
      write(course, s) { storage.setItem(this.key(course), JSON.stringify(s)); if (course === 'prefs' && s.language) this.speak(s.language.value); },
      /* The language chosen by the student, in the application and in every science lesson. It follows the account; theme and sound do not. */
      speak(l) { if (!['fr', 'en', 'ar', 'ary'].includes(l)) return; storage.setItem('bleuupanda.lang', l); Object.keys(this.keys()).forEach((c) => { if (['english', 'grand', 'prefs'].includes(c)) return; const s = this.read(c); if (s && s.lang !== l) { s.lang = l; this.write(c, s); } }); },
      pref(k, v) { try { if (v === undefined) return storage.getItem('bleuupanda.' + k); if (k === 'lang') this.write('prefs', { v: 1, language: { value: v, at: Date.now() } }); else storage.setItem('bleuupanda.' + k, v); } catch (e) { /* storage blocked */ } return v; },
      /* One file with everything. The lessons' own "import" button reads the same format. */
      backup(now) {
        const courses = {}, extra = {}; Object.keys(this.keys()).forEach((c) => { const s = this.read(c); if (!s || c === 'prefs') return; if (c === 'grand') extra.grand = s; else courses[c] = { storageKey: this.key(c), schema: s.v, data: s }; });
        return { format: 'bleuupanda-progress', schema: 1, exportedAt: new Date(now).toISOString(), courses, extra, preferences: { theme: this.pref('theme') || null } };
      },
      /* Adds a backup to this device. Nothing is replaced: both histories are merged. Checks everything before writing anything. */
      restore(b) {
        if (!isObj(b) || b.format !== 'bleuupanda-progress') throw new Error('format');
        if (!Number.isInteger(b.schema) || b.schema > 1) throw new Error('newer');
        const all = {}; Object.keys(b.courses || {}).forEach((c) => { const d = b.courses[c] && b.courses[c].data; if (!/^[a-z0-9-]+$/.test(c) || !isObj(d) || !Number.isInteger(d.v)) throw new Error('course'); const cur = this.read(c); if (cur && cur.v !== d.v) throw new Error('newer'); all[c] = mergeState(cur, d); });
        if (b.extra && isObj(b.extra.grand)) all.grand = mergeState(this.read('grand'), b.extra.grand);
        if (!Object.keys(all).length) throw new Error('empty');
        const old = {}; Object.keys(all).forEach((c) => { old[c] = this.raw(c); });
        try { Object.keys(all).forEach((c) => this.write(c, all[c])); } catch (e) { Object.keys(old).forEach((c) => { try { if (old[c] === null) storage.removeItem(this.key(c)); else storage.setItem(this.key(c), old[c]); } catch (e2) { /* full */ } }); throw new Error('write'); }
        return Object.keys(all);
      }
    };
  }
  let store = null; try { store = root.localStorage; } catch (e) { store = null; }
  root.BP_PROGRESS = Object.assign(store ? repo(store) : {}, { repo, merge, mergeState, evidence, toRecords, applyRecords, stable, copy });
})(typeof window !== 'undefined' ? window : globalThis);
