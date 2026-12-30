/* Writes data/revision.json, the content of the timed revision. Run: node nationaux/tools/revision.js
   To cover another exercise: add it to EX, give its questions a line in Q, and a line in S to each concept it brings. */
'use strict';
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '../data/'), r = String.raw, json = (f) => JSON.parse(fs.readFileSync(D + f + '.json', 'utf8'));
const EX = ['2011N-E4-1'];

/* Concept: d = mistake whose diagnostic question is used at the start ('' = the small task of the concept), rel = relation, hyp = conditions of the theorem, model = sentence for the paper */
const S = {
  lnalg: { d: 'lnpuis', rel: r`$\ln(ab)=\ln a+\ln b$, $\;\ln(a^n)=n\ln a$, $\;\ln(e^t)=t$`, hyp: r`$a\gt0$ et $b\gt0$.`, model: r`« Les deux membres sont strictement positifs et $\ln$ est strictement croissante, donc l’équation est équivalente à… »` },
  lncomp: { d: 'signeln', rel: r`$\ln x\lt0$ sur $\left]0,1\right[$, $\;\ln1=0$, $\;\ln x\gt0$ sur $\left]1,+\infty\right[$`, model: r`« $\ln$ est strictement croissante et $\ln e=1$, donc $\ln x\gt1\iff x\gt e$. »` },
  demi: { d: 'vertic', rel: r`$g_d'(a)=\lim\limits_{x\to a^+}\dfrac{g(x)-g(a)}{x-a}$`, hyp: r`Cette limite doit être un réel.`, model: r`« Le taux d’accroissement tend vers un réel, donc $g$ est dérivable à droite en $a$ et $g_d'(a)=\dots$ »` },
  limln: { d: 'lnzerop', rel: r`$\lim\limits_{x\to0^+}\ln x=-\infty$, $\;\lim\limits_{x\to+\infty}\dfrac{\ln x}x=0$, $\;\lim\limits_{x\to0^+}x\ln x=0$, $\;\lim\limits_{X\to0}\dfrac{\ln(1+X)}X=1$`, model: r`« On reconnaît la limite usuelle $\dfrac{\ln X}X\to0$ quand $X\to+\infty$, avec $X=\dots$ »` },
  limop: { d: 'indet', rel: r`Formes indéterminées : $\dfrac\infty\infty$, $\;\dfrac00$, $\;0\times\infty$, $\;\infty-\infty$`, model: r`« Forme indéterminée : on transforme l’expression pour faire apparaître une limite usuelle. »` },
  branche: { d: 'parabole', rel: r`$g(x)\to\pm\infty$ et $\dfrac{g(x)}x\to0$ : direction $(Ox)$. $\;\dfrac{g(x)}x\to\pm\infty$ : direction $(Oy)$`, hyp: r`Vérifier d’abord que $g(x)\to\pm\infty$.`, model: r`« $f(x)\to+\infty$ et $\dfrac{f(x)}x\to0$, donc $(C)$ admet en $+\infty$ une branche parabolique de direction $(Ox)$. »` },
  asym: { d: 'axes', rel: r`$\lim\limits_{x\to a}g(x)=\pm\infty$ : droite $x=a$. $\;\lim\limits_{x\to\pm\infty}g(x)=b$ : droite $y=b$`, model: r`« $\lim\limits_{x\to a^+}f(x)=+\infty$, donc la droite d’équation $x=a$ est asymptote verticale à $(C)$. »` },
  oper: { d: 'quotient', rel: r`$\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$, $\;\left(\dfrac1u\right)'=-\dfrac{u'}{u^2}$`, hyp: r`$u$ et $v$ dérivables sur $I$, et $v$ ne s’annule pas sur $I$.`, model: r`« $f$ est dérivable sur $I$ comme quotient de fonctions dérivables dont le dénominateur ne s’annule pas. »` },
  mono: { d: 'union', rel: r`$g'\gt0$ sur un intervalle : $g$ y est strictement croissante. $\;g'\lt0$ : strictement décroissante`, hyp: r`Sur un intervalle, jamais sur une réunion d’intervalles.`, model: r`« Sur l’intervalle $I$, $f'(x)$ a le signe de $\dots$, donc $f$ est strictement $\dots$ sur $I$. »` },
  inflexion: { d: 'inflsigne', rel: r`Point d’inflexion en $x_0$ : $g''$ s’annule en $x_0$ en changeant de signe`, hyp: r`$x_0$ est dans le domaine de $g$.`, model: r`« $f''$ s’annule en $x_0$ en changeant de signe, donc le point $\left(x_0,f(x_0)\right)$ est un point d’inflexion. »` },
  image: { d: '', rel: r`$g$ continue et strictement décroissante sur $\left]a,b\right]$ : $g\left(\left]a,b\right]\right)=\left[g(b),\lim\limits_{x\to a^+}g(x)\right[$`, hyp: r`$g$ continue et monotone sur l’intervalle.`, model: r`« $f$ est continue et strictement décroissante sur $\left]1,e\right]$, donc $f\left(\left]1,e\right]\right)=\left[e,+\infty\right[$. »` },
  hyp: { d: 'cont', rel: r`Dérivable $\Rightarrow$ continue. La réciproque est fausse.`, hyp: r`TAF et Rolle : continue sur $[a,b]$, dérivable sur $\left]a,b\right[$. Pour Rolle, en plus : $g(a)=g(b)$.`, model: r`« $f$ est dérivable sur $I$, donc continue sur $I$. »` },
  tvi: { d: 'encadre', rel: r`$g$ continue sur $[a,b]$ et $k$ compris entre $g(a)$ et $g(b)$ : $g(x)=k$ a au moins une solution dans $[a,b]$`, hyp: r`Existence : continuité sur un intervalle et valeur atteinte. Unicité : stricte monotonie en plus.`, model: r`« $f$ est continue et strictement décroissante sur $I$ et $k\in f(I)$, donc l’équation $f(x)=k$ admet une solution unique dans $I$. »` }
};
/* A weak concept in `pre` is repaired before the one that needs it */
const PRE = { mono: ['oper'], inflexion: ['oper'], branche: ['limop', 'limln'], asym: ['limop'], image: ['mono'], tvi: ['hyp', 'image'], limln: ['lncomp'] };
/* Question: c = concept tested, trap, just = justification that must be on the paper. The key idea comes from the correction of the question.
   given / needs = results of earlier questions the student may use when we jump straight to this one, and the questions they come from. */
const Q = {
  '2011N-E4-1-1': { c: r`Passer d’une équation à une fonction avec $\ln$`, trap: r`Diviser par $\ln x$ sans dire pourquoi il n’est pas nul.`, just: r`$x\gt0$ et $x\neq1$, donc $\ln x\neq0$. Les deux membres sont strictement positifs avant d’appliquer $\ln$.` },
  '2011N-E4-1-2': { c: r`Dérivabilité à droite en un point donné à part`, trap: r`Dériver la formule de $f$, puis remplacer $x$ par $0$. Cette formule n’est pas valable en $0$.`, just: r`Le taux d’accroissement tend vers un réel : c’est ce qui prouve la dérivabilité à droite.` },
  '2011N-E4-1-3': { c: r`Limites, asymptote et branche infinie`, trap: r`Lire $\dfrac{f(x)}x\to0$ comme une asymptote $y=0$, ou oublier le signe de $\ln x$ autour de $1$.`, just: r`Le signe de $\ln x$ de chaque côté de $1$. En $+\infty$, dire que $f(x)\to+\infty$ avant de nommer la branche.` },
  '2011N-E4-1-4': { c: r`Dérivée d’un quotient et variations`, trap: r`Donner les variations sur la réunion $\left[0,1\right[\cup\left]1,e\right]$. On conclut sur chaque intervalle.`, just: r`$(\ln x)^2\gt0$, donc $f'(x)$ a le signe de $\ln x-1$.` },
  '2011N-E4-1-5': { needs: ['2011N-E4-1-4'], given: r`$f'(x)=\dfrac{\ln x-1}{(\ln x)^2}$ sur $\left]0,1\right[$ et sur $\left]1,+\infty\right[$.`, c: r`Point d’inflexion`, trap: r`Annoncer un point d’inflexion en $1$ : $f''$ y change de signe, mais $1\notin D$.`, just: r`$f''$ s’annule en $e^2$ <strong>en changeant de signe</strong>, et $e^2\in D$.` },
  '2011N-E4-1-6': { needs: ['2011N-E4-1-3', '2011N-E4-1-4', '2011N-E4-1-5'], given: r`$f_d'(0)=0$. $\;f(x)\to-\infty$ en $1^-$, $f(x)\to+\infty$ en $1^+$ et en $+\infty$, et $\dfrac{f(x)}x\to0$ en $+\infty$. $f$ décroît sur $\left[0,1\right[$ et sur $\left]1,e\right]$, croît sur $\left[e,+\infty\right[$. Point d’inflexion $\left(e^2,\dfrac{e^2}2\right)$.`, c: r`Construire une courbe à partir de l’étude`, trap: r`Relier les deux morceaux à travers $x=1$, ou dessiner une asymptote horizontale en $+\infty$.`, just: r`Rien à démontrer, mais tout doit se voir : asymptote, demi-tangente en $O$, minimum $(e,e)$, inflexion, branche.` },
  '2011N-E4-1-7': { needs: ['2011N-E4-1-3', '2011N-E4-1-4'], given: r`$(E)\iff f(x)=n$ pour $x\gt0$ et $x\neq1$. $f$ décroît sur $\left[0,1\right[$ et sur $\left]1,e\right]$, croît sur $\left[e,+\infty\right[$. $f(e)=e$, et $f(x)\to+\infty$ en $1^+$ et en $+\infty$.`, c: r`Nombre de solutions de $f(x)=n$`, trap: r`Oublier la continuité, ou ne pas dire que $n$ appartient à l’image de l’intervalle.`, just: r`Sur chaque intervalle : continue, strictement monotone, et $n$ dans l’image. Puis $n\geq3\gt e$ donne $a_n\neq e$ et $b_n\neq e$.` }
};
/* Ideas seen in several of our questions: the list of questions is the only claim made */
const IDEAS = [
  { t: r`Une valeur donnée à part, comme $f(0)=0$ : revenir au taux d’accroissement.`, in: ['2011N-E4-1-2', '2009N-P-I-1b', '2010R-P-I-2'] },
  { t: r`Une forme indéterminée : faire apparaître une limite usuelle.`, in: ['2011N-E4-1-3', '2009R-P-II-1', '2010N-E4-I-1'] },
  { t: r`Le signe de la dérivée se lit sur un seul facteur, une fois la dérivée réduite ou factorisée.`, in: ['2011N-E4-1-4', '2009N-P-I-2b', '2010N-E4-I-2', '2008R-E4-I-3c'] },
  { t: r`Une solution unique : continuité, stricte monotonie, valeur atteinte.`, in: ['2011N-E4-1-7', '2008N-E4-I-1c', '2008R-E4-I-4b', '2009R-P-I-2a', '2010N-E4-II-3', '2010R-P-I-5'] },
  { t: r`Construire une courbe : placer les points et les tangentes connus, puis suivre les variations.`, in: ['2011N-E4-1-6', '2009N-P-I-3b', '2010N-E4-I-3', '2010R-P-I-4b'] }
];

const shared = json('commun'), bank = {}; let all = 0;
global.window = global; (0, eval)(fs.readFileSync(path.join(__dirname, '../engine.js'), 'utf8')); (0, eval)(fs.readFileSync(path.join(__dirname, '../revision.js'), 'utf8'));
json('index').forEach((e) => { const x = global.BP_NATIONAL.join(json(e.id), shared); x.questions.forEach((q) => { all += 1; const k = new Set([q.help.skill]); q.stages.forEach((st) => global.BP_REVISION.keysOf(x, st).forEach((s) => k.add(s))); k.forEach((s) => { if (S[s]) bank[s] = (bank[s] || 0) + 1; }); }); });
const out = JSON.stringify({ v: 1, exercises: EX, all, bank, pre: PRE, skills: S, shared: Object.fromEntries(Object.keys(shared.errors).filter((e) => S[shared.errors[e].skill]).map((e) => [e, 1])), questions: Q, ideas: IDEAS }, null, 1) + '\n';
if (process.argv.includes('--check')) { if (fs.readFileSync(D + 'revision.json', 'utf8').replace(/\r/g, '') !== out) { console.error('revision.json is not up to date: node nationaux/tools/revision.js'); process.exit(1); } } else { fs.writeFileSync(D + 'revision.json', out); console.log(`revision.json: ${all} questions counted`, bank); }
