/* Independent recomputation of the results of the Nombres complexes course with a small complex arithmetic.
   Called by suites/tools/verify.js complexes. Values are retyped here, nothing is read from the course text. */
module.exports = function ({ num, err }) {
  const C = (a, b = 0) => ({ a, b }), i = C(0, 1), add = (z, w) => C(z.a + w.a, z.b + w.b), neg = (z) => C(-z.a, -z.b), sub = (z, w) => add(z, neg(w));
  const mul = (z, w) => C(z.a * w.a - z.b * w.b, z.a * w.b + z.b * w.a), bar = (z) => C(z.a, -z.b), n2 = (z) => z.a * z.a + z.b * z.b, mod = (z) => Math.sqrt(n2(z)), k = (r, z) => C(r * z.a, r * z.b);
  const div = (z, w) => k(1 / n2(w), mul(z, bar(w))), pow = (z, n) => { let r = C(1); for (let j = 0; j < n; j++) r = mul(r, z); return r; };
  const is = (id, z, a, b = 0) => { num.push(id); const w = typeof z === 'number' ? C(z) : z; if (Math.hypot(w.a - a, w.b - b) > 1e-6) err(`MATH ${id}: computed ${w.a}+${w.b}i, content says ${a}+${b}i`); };
  const yes = (id, t) => { num.push(id); if (!t) err(`MATH ${id}: claim is false`); }, no0 = (x) => Math.abs(x) < 1e-9;
  const all = (id, f) => { let ok = true; for (let x = -3; x <= 3; x += 0.7) for (let y = -3; y <= 3; y += 0.9) ok = ok && f(C(x, y)); yes(id, ok); };
  const unit = (id, f) => { let ok = true; for (let t = 0.3; t < 6.2; t += 0.37) ok = ok && f(C(Math.cos(t), Math.sin(t)), C(Math.cos(2 * t + 1), Math.sin(2 * t + 1))); yes(id, ok); };
  // z1
  is('z1 example', mul(C(2, 1), C(3, 4)), 2, 11); is('z1-u2', pow(i, 3), 0, -1); is('z1-a1', mul(C(2, 3), C(1, -1)), 5, 1); is('z1-a2', pow(C(2, -1), 2), 3, -4); is('z1-m1', pow(C(1, 1), 4), -4);
  { let s = C(0); for (let n = 0; n <= 2023; n++) s = add(s, pow(i, n % 4)); is('z1-m2', s, 0); }
  // z2
  is('z2-a1', add(C(4 - 1), k(-3 + 2, i)), 3, -1); yes('z2-a2', [3, -3].every((m) => m * m - 9 === 0) && 2 * 2 - 9 !== 0); yes('z2-m1', (-2) ** 2 - 4 === 0 && -2 - 2 !== 0); is('z2-m2', add(k(2, C(2, 1)), C(1, -1)), 5, 1);
  // z3
  is('z3 example', mul(C(3, 2), C(4, 5)), 2, 23); is('z3-a1', mul(i, C(2, -5)), 5, 2); is('z3-a2', sub(k(2, C(1, 2)), k(3, C(3, -1))), -7, 7); is('z3-m1', mul(i, i), -1);
  { let s = C(0); for (let n = 1; n <= 10; n++) s = add(s, C(n, n * n)); is('z3-m2', s, 55, 385); } all('z3 Re(iz), Im(iz)', (z) => { const w = mul(i, z); return no0(w.a + z.b) && no0(w.b - z.a); });
  // z4
  is('z4-a1', sub(C(4, -3), C(4, 3)), 0, -6); is('z4-a2', add(C(3, -1), k(2, C(3, 1))), 9, 1); is('z4-m1', add(k(2, C(2, -1)), mul(i, C(2, 1))), 3); is('z4-m1 distractor', add(k(2, C(2, 1)), mul(i, C(2, -1))), 5, 4);
  all('z4-m2', (z) => no0(mul(add(z, bar(z)), sub(z, bar(z))).a));
  // z5
  is('z5-a1', bar(mul(C(1, 2), C(3, -1))), 5, -5); all('z5-a2', (z) => { const w = bar(div(add(C(2), mul(i, z)), sub(z, C(3.01)))), v = div(sub(C(2), mul(i, bar(z))), sub(bar(z), C(3.01))); return mod(sub(w, v)) < 1e-6; });
  all('z5-m1', (z) => no0(add(mul(z, z), mul(bar(z), bar(z))).b)); { const P = (z) => add(add(add(pow(z, 3), k(-4, pow(z, 2))), k(6, z)), C(-4)); is('z5-m2 P(1+i)', P(C(1, 1)), 0); is('z5-m2 P(1-i)', P(C(1, -1)), 0); yes('z5-m2 others', mod(P(C(-1, -1))) > 1 && mod(P(C(-1, 1))) > 1); }
  // z6
  is('z6 example', div(C(4, 1), C(2, -3)), 5 / 13, 14 / 13); is('z6-u2', mul(C(2, 1), C(2, -1)), 5); is('z6-u3', div(C(1), i), 0, -1); is('z6-a1', div(C(3, 1), C(1, -2)), 1 / 5, 7 / 5); is('z6-a2', div(C(5), C(2, 1)), 2, -1);
  is('z6-m1', pow(div(C(1, 1), C(1, -1)), 2023), 0, -1); is('z6-m2', div(C(-2, 2), C(1, -1)), -2);
  // z7
  is('z7 example', mod(C(6, -8)), 10); is('z7-a1', mod(C(2, -3)), Math.sqrt(13)); is('z7-a2', mod(C(2, 5)), Math.sqrt(29)); is('z7-m1 x=0', mod(C(0, -2)), 2); is('z7-m1 x=2', mod(C(2, 0)), 2); is('z7-m2', add(C(3, 4), C(mod(C(3, 4)))), 8, 4);
  all('z7 z·z̄', (z) => { const w = mul(z, bar(z)); return no0(w.b) && no0(w.a - mod(z) ** 2) && Math.abs(z.a) <= mod(z) + 1e-12; });
  // z8
  is('z8 example', mod(div(pow(C(3, 4), 2), C(1, -1))), 25 / Math.SQRT2); is('z8-a1', mod(mul(C(1, 1), C(2, -1))), Math.sqrt(10)); is('z8-a2', mod(div(C(1, 2), C(3, -1))), Math.SQRT2 / 2); is('z8-m1', mod(div(pow(C(1, 1), 10), pow(C(1, -Math.sqrt(3)), 4))), 2); is('z8 alt', mod(pow(C(2, 1), 6)), 125); is('z8-m2', mod(C(3, 5)), Math.sqrt(34));
  // z9
  unit('z9 example', (z) => no0(mul(i, sub(z, div(C(1), z))).b)); unit('z9-a1', (z) => { const w = add(z, div(C(1), z)); return no0(w.b) && no0(w.a - 2 * z.a); }); unit('z9-m1', (z, w) => Math.abs(div(add(z, w), add(C(1), mul(z, w))).b) < 1e-7); unit('z9-m2', (z) => no0(div(add(C(1), z), sub(C(1), z)).a));
  is('z9-a2', sub(bar(C(Math.SQRT2, Math.SQRT2)), div(C(4), C(Math.SQRT2, Math.SQRT2))), 0);
  // z10
  is('z10-a1', sub(C(4, -1), C(1, 2)), 3, -3); is('z10-a2', k(0.5, add(C(1, 2), C(5, -4))), 3, -1); is('z10-m1', sub(add(C(1), C(4, 4)), C(3, 1)), 2, 3); is('z10-m2', add(sub(C(3), C(1, 4)), k(2, sub(C(0, 6), C(1, 4)))), 0);
  // z11
  is('z11-a1', div(sub(C(4, 7), C(1, 1)), sub(C(2, 3), C(1, 1))), 3); is('z11-a2', div(sub(C(3, 5), C(0, 2)), sub(C(1, 3), C(0, 2))), 3); is('z11-m1', div(C(2, 2), sub(C(2, 4), C(-1, 1))), 2 / 3); is('z11-m1 C', div(sub(C(-1, 1), C(1)), C(2, 2)), -1 / 4, 3 / 4); is('z11-m2', div(sub(C(4, 5), i), add(C(4, 5), C(1))).b, 0); is('z11 alt', div(C(1, 1), sub(C(5, 4), C(1))), 1 / 4);
  // z12
  const near = (id, f, g) => all(id, (z) => no0(f(z) - g(z))); near('z12 |iz+1|', (z) => mod(add(mul(i, z), C(1))), (z) => mod(sub(z, i))); near('z12-a1', (z) => mod(add(z, C(1, -2))), (z) => mod(sub(z, C(-1, 2)))); near('z12-m1', (z) => mod(add(mul(i, z), C(2))), (z) => mod(sub(z, C(0, 2)))); near('z12-m2', (z) => mod(add(bar(z), C(-1, 1))), (z) => mod(sub(z, C(1, 1))));
  yes('z12-a2', [0, 1, 2, -3].every((x) => { const z = C(x, 2 * x - 3); return no0(mod(sub(z, C(4))) - mod(sub(z, C(0, 2)))); }));
  // challenges
  const A = C(-2, 2), B = C(-5, 1), Cc = C(-5, -1), D = C(-3); [A, B, Cc].forEach((z, n) => is(`ch1 radius ${n}`, mod(sub(z, D)), Math.sqrt(5))); is('ch1-q3', div(sub(B, D), sub(A, D)), 0, 1); is('ch1 AB', mod(sub(B, A)), Math.sqrt(10)); is('ch1-q5', k(0.5, add(A, B)), -3.5, 1.5); is('ch1-q6', k(0.5, add(A, C(-4, -2))), -3); is('ch1 OB', mod(B), Math.sqrt(26));
  const F = (z) => div(sub(z, C(2)), add(z, C(0, 2))); all('ch2-q2', (z) => { const d = z.a ** 2 + (z.b + 2) ** 2, w = F(z); return Math.abs(w.b * d - (-2 * z.a + 2 * z.b + 4)) < 1e-7 && Math.abs(w.a * d - (z.a ** 2 + z.b ** 2 - 2 * z.a + 2 * z.b)) < 1e-7; });
  yes('ch2-q3', [1, 2, 5].every((x) => no0(F(C(x, x - 2)).b))); yes('ch2-q4', [0, 1, -2].every((x) => no0(mod(F(C(x, -x))) - 1))); yes('ch2-q5', [0.4, 1, 2, 3].every((t) => no0(F(C(1 + Math.SQRT2 * Math.cos(t), -1 + Math.SQRT2 * Math.sin(t))).a)));
  // notebook
  is('nb carres', sub(pow(C(1, 1), 2), pow(C(1, -1), 2)), 0, 4); is('nb carres v', add(pow(C(2, 1), 2), pow(C(1, -2), 2)), 0); is('nb quotient', div(C(1, -1), C(0, 2)), -0.5, -0.5); is('nb quotient v', div(C(2, 3), i), 3, -2); is('nb points v', div(sub(Cc, D), sub(A, D)), -0.8, 0.6);
  const r3 = Math.sqrt(3), r2 = Math.SQRT2; is('nb modules-op 1', mod(mul(C(3, -2), C(1, -1))), Math.sqrt(26)); is('nb modules-op 1, other sign', mod(mul(C(3, -2), C(1, 1))), Math.sqrt(26)); is('nb modules-op 2', mod(div(C(r3, 1), C(r2, -r2))), 1); is('nb modules-op 3', mod(pow(C(0.5, -r3 / 2), 2023)), 1); is('nb modules-op v', mod(pow(C(1, 1), 8)), 16);
  const W = (z) => div(add(mul(i, z), i), sub(z, C(1))); unit('nb reel', (z) => no0(W(z).b)); is('nb reel Z=i', W(i), 1); is('nb reel v', div(sub(i, C(1)), add(i, C(1))), 0, 1); unit('nb reel v pure', (z) => no0(div(sub(z, C(1)), add(z, C(1))).a));
  is('nb parallelogramme', sub(C(1, 5), C(3, 2)), -2, 3); is('nb parallelogramme ratio', div(C(1, 5), C(3, 2)), 1, 1); is('nb align v', div(C(1, -1), sub(C(6, -4), C(2))), 0.25); is('nb parallele', div(k(6, C(2, -3)), sub(C(4, -3), C(-2, 6))), 2); is('nb parallele v', div(sub(C(3, 2), C(1, 1)), sub(C(7, 4), C(1, 1))), 1 / 3);
  near('nb mediatrice left', (z) => mod(add(mul(i, z), C(3))), (z) => mod(sub(z, C(0, 3)))); near('nb mediatrice right', (z) => mod(add(div(z, i), C(1, -4))), (z) => mod(sub(z, C(-4, -1))));
  yes('nb mediatrice line', [0, 2, -5].every((x) => { const z = C(x, -x - 1); return no0(mod(sub(z, C(0, 3))) - mod(sub(z, C(-4, -1)))); })); yes('nb mediatrice v', [0, 3, -1].every((x) => { const z = C(x, -x); return no0(mod(sub(z, C(2))) - mod(sub(z, C(0, -2)))); }));
  // V: argument, circle, trigonometric form (z13 to z16), notebook-2 and challenge 3
  { const P = Math.PI, E = (r, t) => C(r * Math.cos(t), r * Math.sin(t)), same = (id, z, r, t) => { const w = E(r, t); is(id, z, w.a, w.b); }, r3 = Math.sqrt(3), r2 = Math.SQRT2, main = (t) => { while (t > P + 1e-9) t -= 2 * P; while (t <= -P + 1e-9) t += 2 * P; return t; };
    is('z13-u2', E(1, P / 3), Math.cos(-5 * P / 3), Math.sin(-5 * P / 3)); same('z13-a2', C(-2, -2), Math.sqrt(8), -3 * P / 4); is('z13-m1', main(29 * P / 6), 5 * P / 6); is('z13 alt', main(17 * P / 4), P / 4);
    [0, P / 6, P / 4, P / 3, P / 2].forEach((t, j) => { is(`z14 cos ${j}`, Math.cos(t), Math.sqrt(4 - j) / 2); is(`z14 sin ${j}`, Math.sin(t), Math.sqrt(j) / 2); });
    yes('z14 shortcut only for 2 and 3', Array.from({ length: 200 }, (_, j) => j + 1).filter((n) => Math.abs(Math.cos(P / (2 * n)) - Math.sqrt(n) / 2) < 1e-9).join() === '2,3'); yes('z14 cos pi/8', Math.abs(Math.cos(P / 8) - 0.92) < 0.005);
    is('z14-a1', Math.cos(4 * P / 3), -0.5); is('z14-a2', Math.sin(-P / 4), -r2 / 2); is('z14-m1', Math.cos(17 * P / 6), -r3 / 2); is('z14-m2', E(1, 2 * P / 3), -0.5, r3 / 2); is('z14 recall', Math.sin(7 * P / 6), -0.5); is('z14 alt', Math.sin(4 * P / 3), -r3 / 2);
    same('z15-u2', C(r2, r2), 2, P / 4); same('z15-u3', C(-3), 3, P); same('z15-a1', C(-1, r3), 2, 2 * P / 3); same('z15-a2', C(-r3, -1), 2, -5 * P / 6); same('z15-m1', k(-3, E(1, P / 5)), 3, 6 * P / 5); same('z15-m2', C(Math.sin(P / 5), Math.cos(P / 5)), 1, 3 * P / 10); same('z15 alt', C(1, -r3), 2, -P / 3); same('z15 recall', C(1, -1), r2, -P / 4);
    same('z16-u3', neg(E(1, P / 6)), 1, 7 * P / 6); same('z16-a1', mul(E(2, P / 3), E(3, -P / 4)), 6, P / 12); is('z16-a2', pow(C(r3, 1), 6), -64); same('z16-m1', k(-2, E(1, P / 5)), 2, 6 * P / 5); is('z16 alt', pow(C(1, 1), 8), 16); is('z16 recall', pow(C(1, -1), 4), -4);
    is('nb perp', div(sub(C(1, 2), C(2)), sub(C(3, 2), C(1, 1))), 0, 1); same('nb 3-3i', C(3, -3), 3 * r2, -P / 4); same('nb bp-forme', C(-1, -r3), 2, -2 * P / 3); is('nb bp-forme cube', pow(C(-1, -r3), 3), 8); same('nb bp-forme v', C(-r3, 1), 2, 5 * P / 6); is('nb bp-forme v6', pow(C(-r3, 1), 6), -64);
    is('nb circle', [Math.cos(5 * P / 6) + r3 / 2, Math.sin(4 * P / 3) + r3 / 2, Math.sin(-P / 6) + 0.5, Math.cos(15 * P / 4) - r2 / 2, Math.sin(3 * P / 4) - r2 / 2, Math.cos(-2 * P / 3) + 0.5, Math.sin(19 * P / 6) + 0.5].reduce((a, x) => a + Math.abs(x), 0), 0);
    { const z = div(mul(mul(pow(C(1, -1), 2), pow(C(-1, r3), 3)), C(0, 1)), k(-2, pow(C(r3, 1), 4))); same('nb polaire', z, 0.5, P / 3); is('nb polaire check', z, 0.25, r3 / 4); }
    same('nb polaire v', div(pow(C(1, 1), 4), C(0, -2)), 2, -P / 2); is('nb -i', div(C(2, 1), C(-1, 2)), 0, -1); is('nb i', div(C(3, 1), C(1, -3)), 0, 1); is('nb pi12 wrong', Math.cos(P / 3) / Math.cos(P / 4), r2 / 2); is('nb sin pi12', Math.sin(P / 12), (Math.sqrt(6) - r2) / 4); is('nb tan pi12', Math.tan(P / 12), 2 - r3);
    const Z = div(C(1, r3), C(1, 1)); same('ch3-q2', Z, r2, P / 12); is('ch3-q3', Z, (r3 + 1) / 2, (r3 - 1) / 2); is('ch3-q4', Math.cos(P / 12), (Math.sqrt(6) + r2) / 4); }
};
