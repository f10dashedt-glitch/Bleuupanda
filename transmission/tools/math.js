/* Independent numerical check of every computed answer in the Transmission de puissance course.
   Called by suites/tools/verify.js transmission. Data are retyped here from the statements; nothing is read from
   the course text. `approx` checks a value exactly, or against the rounded figure the content shows (to its last digit),
   `distinct` checks that a distractor really differs from the right answer, `truthy` checks a claim. */
module.exports = function ({ num, err }) {
  const { PI, abs } = Math;
  // want as a number: exact value; want as a string: the rounded figure shown in the course, checked to its last digit.
  const approx = (id, got, want) => {
    num.push(id);
    const tol = typeof want === 'string' ? 0.5 * 10 ** -((want.split('.')[1] || '').length) + 1e-12 : 1e-9 * Math.max(1, abs(want));
    if (!(abs(got - Number(want)) <= tol)) err(`MATH ${id}: computed ${got}, content says ${want}`);
  };
  const distinct = (id, a, b) => { num.push(id); if (abs(a - b) <= 1e-6 * Math.max(1, abs(b))) err(`MATH ${id}: distractor equals the answer`); };
  const truthy = (id, cond) => { num.push(id); if (!cond) err(`MATH ${id}: claim is false`); };
  const w = (N) => PI * N / 30;          // rpm → rad/s
  const rpm = (om) => 30 * om / PI;      // rad/s → rpm

  // t1 · power chain
  approx('t1-u2', 2000 - 1600, 400);
  approx('t1-a1 losses', (1 - 0.75) * 1200, 300); approx('t1-a1 Ps', 0.75 * 1200, 900); approx('t1-a1 Pe/eta', 1200 / 0.75, 1600);
  approx('t1-a2', 10 * 100, 1000);
  approx('t1-m1', (5000 - 750) / 5000, 0.85);
  approx('t1-m2 Ps', 2000 * 0.5, 1000); approx('t1-m2 Pe', 1000 / 0.8, 1250); approx('t1-m2 distractor', 0.8 * 1000, 800);
  // t2 · speeds
  approx('t2-u2', w(1500), '157.1'); approx('t2-u2 50pi', w(1500), 50 * PI);
  approx('t2-a1', rpm(20 * PI), 600); approx('t2-a1 distractor', PI * 20 * PI / 30, '6.58');
  approx('t2-a2', 0.2 * w(300), '6.28'); approx('t2-a2 diameter', 0.4 * w(300), '12.57'); approx('t2-a2 mm', 200 * w(300), '6283');
  approx('t2-m1', rpm(0.5 / 0.1), '47.7'); approx('t2-m1 diameter', rpm(0.5 / 0.2), '23.9'); approx('t2-m1 mm', rpm(0.5 / 100), '0.048');
  approx('t2-m2 V', 120 / 15, 8); approx('t2-m2 omega', 8 / 0.32, 25); approx('t2-m2', rpm(25), '238.7');
  approx('t2-m2 VR', rpm(8 * 0.32), '24.4'); approx('t2-m2 diameter', rpm(8 / 0.64), '119.4');
  // t3 · power and torque
  approx('t3-u2', 20 * 50, 1000); approx('t3-u3', 300 * 2, 600);
  approx('t3-a1', 3000 / w(1500), '19.1'); approx('t3-a1 product', 3000 * w(1500), '471239'); approx('t3-a1 kW', 3 / w(1500), '0.019');
  approx('t3-a2', 12 / 0.06, 200); approx('t3-a2 diameter', 12 / 0.12, 100);
  approx('t3-m1', 500 * (2 * 30 / 2) / 1000, 15);
  approx('t3-m2', 4000 * 0.125, 500); approx('t3-m2 check', (0.3 / 0.125) * 500, 4000 * 0.3);
  // t4 · efficiency
  approx('t4-u2', 0.9 * 2000, 1800); approx('t4-u2 divided', 2000 / 0.9, '2222');
  approx('t4-u3', 0.9 * 0.8, 0.72);
  approx('t4-a1', 1350 / 0.9, 1500); approx('t4-a1 distractor', 0.9 * 1350, 1215);
  approx('t4-a2', 0.95 * 0.9 * 0.8, 0.684); approx('t4-a2 mean', (0.95 + 0.9 + 0.8) / 3, '0.883');
  approx('t4-m1', 0.85 * 0.9 * 4000, 3060); approx('t4-m1 motor', 0.85 * 4000, 3400); approx('t4-m1 divided', 4000 / 0.765, '5229');
  approx('t4-m2', 2000 / (0.8 * 0.9), '2778'); approx('t4-m2 one stage', 2 / 0.8, 2.5);
  // t5 · ratio
  approx('t5-u2', 20 / 60, 1 / 3);
  approx('t5-a1', 1500 / 5, 300); approx('t5-a1 omega', w(300), '31.4');
  approx('t5-a2', 18 / 0.3, 60);
  approx('t5-m1', (100 / 250) * 1450, 580); approx('t5-m1 inverse', 2.5 * 1450, 3625);
  approx('t5-m2', (400 / 1200) * 60, 20); approx('t5-m2 inverse', 3 * 60, 180);
  // t6 · multi-stage trains and sign
  approx('t6-u2', (1 / 2) * (1 / 3), 1 / 6);
  approx('t6-a1', 1200 * (20 * 15) / (40 * 45), 200); approx('t6-a1 stage 1', 1200 * 20 / 40, 600);
  approx('t6-a1 inverse', 1200 * (40 * 45) / (20 * 15), 7200); approx('t6-a1 added', 1200 * (20 + 15) / (40 + 45), '494');
  approx('t6-a2 sign', (-1) ** 3, -1);
  approx('t6-m1', (-1) ** 2 * (20 * 30) / (30 * 40), 0.5); approx('t6-m1 distractor', (20 / 30) * (20 / 40), 1 / 3);
  approx('t6-m2', (-1) ** 1 * (20 * 15) / (60 * 45), -1 / 9); approx('t6-m2 stage 1', -20 / 60, -1 / 3);
  // t7 · output torque
  approx('t7-u2', 1 * 10 / (1 / 4), 40);
  approx('t7-a1', 0.9 * 8 / (1 / 5), 36); approx('t7-a1 times r', 0.9 * 8 / 5, 1.44); approx('t7-a1 divided', 8 * 5 / 0.9, '44.4');
  approx('t7-a2', 0.85 * 2000 / 17, 100); approx('t7-a2 no eta', 2000 / 17, '117.6'); approx('t7-a2 product', 1700 * 17, 28900);
  approx('t7-m1', 0.8 * 5 / 60, 1 / 15); approx('t7-m1 ideal', 5 / 60, 1 / 12); approx('t7-m1 divided', 5 / (0.8 * 60), '0.104');
  approx('t7-m2', 0.9 * 30 / 3, 9); approx('t7-m2 divided', 30 / (3 * 0.9), '11.1');
  // t8 · gear dimensions
  approx('t8-u2', 2 * 30, 60); approx('t8-u2 tip', 2 * 30 + 4, 64);
  approx('t8-u3', PI * 3, '9.42'); approx('t8-u3 2pi', 2 * PI * 3, '18.85'); approx('t8-u3 pi/m', PI / 3, '1.05');
  approx('t8-a1 d', 2.5 * 40, 100); approx('t8-a1', 100 + 2 * 2.5, 105); approx('t8-a1 root', 100 - 2.5 * 2.5, 93.75);
  approx('t8-a2', 2.25 * 4, 9); approx('t8-a2 dedendum', 1.25 * 4, 5);
  approx('t8-m1', 88 / (20 + 2), 4); approx('t8-m1 d', 88 / 20, 4.4); approx('t8-m1 Z+1', 88 / 21, '4.19'); approx('t8-m1 Z+4', 88 / 24, '3.67');
  approx('t8-m2 same diameter B', 2.5 * 16, 40); approx('t8-m2 same diameter C', 1 * 40, 40);
  approx('t8 example d', 2 * 20, 40); approx('t8 example da', 40 + 2 * 2, 44); approx('t8 example df', 40 - 2.5 * 2, 35); approx('t8 example h', 2.25 * 2, 4.5);
  // t9 · centre distance
  approx('t9-u2', 2 * (20 + 50) / 2, 70); approx('t9-u3', 2 * (60 - 20) / 2, 40); approx('t9-u3 sum of d', 2 * 20 + 2 * 60, 160);
  { const Z2 = 2 * 90 / (2 * 1.5); approx('t9-a1 Z2', Z2, 60); approx('t9-a1 Z1', Z2 / 2, 30); approx('t9-a1 check', 2 * (30 + 60) / 2, 90);
    approx('t9-a1 no m', 2 * 90 / 1.5, 120); approx('t9-a1 a not 2a', 90 / (2 * 1.5), 30); approx('t9-a1 internal', 2 * 90 / (2 * 0.5), 180); }
  { const Z2 = 2 * 30 / (2 * (1 - 1 / 3)); approx('t9-a2 Z2', Z2, 45); approx('t9-a2 Z1', Z2 / 3, 15); approx('t9-a2 check', 2 * (45 - 15) / 2, 30);
    approx('t9-a2 external', 2 * 30 / (2 * (1 + 1 / 3)), 22.5); approx('t9-a2 no m', 2 * 30 / (2 / 3), 90); }
  { const Z2 = 200 / (3 * 1.5); approx('t9-m1', Z2, '44.4'); truthy('t9-m1 not whole', abs(Z2 - Math.round(Z2)) > 0.1);
    approx('t9-m1 rounded a', 3 * (22 + 44) / 2, 99); approx('t9-m1 rounded up a', 3 * (23 + 45) / 2, 102); approx('t9-m1 sum', 200 / 3, '66.7'); }
  { approx('t9-m2 sum', 2 * 75 / 2.5, 60); const Z2 = 60 / (1 + 1 / 3); approx('t9-m2 Z2', Z2, 45); approx('t9-m2 Z1', Z2 / 3, 15);
    approx('t9-m2 d1', 2.5 * 15, 37.5); approx('t9-m2 d2', 2.5 * 45, 112.5); approx('t9-m2 a', (37.5 + 112.5) / 2, 75);
    approx('t9-m2 a not 2a', 75 / (2.5 * (4 / 3)), 22.5); approx('t9-m2 internal', 2 * 75 / (2.5 * (2 / 3)), 90); }
  approx('t9 example', (40 + 120) / 2, 80);
  // t10 · gear types
  approx('t10-a1', 1500 * 2 / 50, 60); approx('t10-a1 one start', 1500 / 50, 30); approx('t10-a1 inverse', 1500 * 25, 37500);
  approx('t10-m1', 1 / 40, 10 / 400); approx('t10-m1 spur', 20 / 800, 1 / 40);
  // t11 · motion transformation
  approx('t11-u2', 15 * 2, 30); approx('t11-u2 pi', 15 * 2 * PI, '94.2');
  approx('t11-u3', 2 * 8, 16); approx('t11-u3 2pi e', 2 * PI * 8, '50.3');
  { const mmMin = 60 * PI * 2 * 20; approx('t11-a1 mm/min', mmMin, '7540'); approx('t11-a1', mmMin / 60000, '0.126');
    approx('t11-a1 radius', mmMin / 2 / 60000, '0.063'); approx('t11-a1 m/min', mmMin / 1000, '7.54'); approx('t11-a1 no pi', 60 * 40 / 60000, 0.04); }
  approx('t11-a2', 900 * 4 / 60000, 0.06); approx('t11-a2 m/min', 900 * 4 / 1000, 3.6); approx('t11-a2 mm/s', 900 * 4 / 60, 60); approx('t11-a2 pi', 900 * 4 * PI / 60000, '0.188');
  { const Q = 120 * 0.05 * PI * 0.02 ** 2; approx('t11-m1 m3/min', Q, '0.00754'); approx('t11-m1 L/min', Q * 1000, '7.54');
    approx('t11-m1 stroke=R', 120 * 0.025 * PI * 0.02 ** 2 * 1000, '3.77'); approx('t11-m1 piston D', 120 * 0.05 * PI * 0.04 ** 2 * 1000, '30.2'); }
  { const turn = PI * 2 * 25; approx('t11-m2 turn', turn, '157.1'); approx('t11-m2', 300 / turn, '1.91');
    approx('t11-m2 radius', 300 / (PI * 25), '3.82'); approx('t11-m2 no pi', 300 / 50, 6); approx('t11-m2 inverse', turn / 300, '0.52'); }
  // t13 · method
  approx('t13-u2', w(3000), '314.2'); approx('t13-u2 inverse', rpm(3000), '28648');
  { const we = w(1500), Ce = 1500 / we, ws = w(300), Ps = 0.9 * 1500, Cs = Ps / ws;
    approx('t13 poster we', we, '157.1'); approx('t13 poster Ce', Ce, '9.55'); approx('t13 poster ws', ws, '31.4'); approx('t13 poster Ps', Ps, 1350);
    approx('t13-a1', Cs, '43.0'); approx('t13-a1 two ways', 0.9 * Ce * 5, Cs); approx('t13-a1 no eta', 1500 / ws, '47.7');
    approx('t13-a1 times r', 0.9 * Ce / 5, '1.72'); approx('t13-a1 rpm', 1350 / 300, 4.5);
    approx('t13-a2', 0.1 * ws, '3.14'); approx('t13-a2 rpm', 0.1 * 300, 30); approx('t13-a2 diameter', 0.2 * ws, '6.28'); approx('t13-a2 input', 0.1 * we, '15.7'); }
  { const rg = (1 / 4) * (1 / 3), Ns = rg * 1440, ws = w(Ns), eg = 0.95 * 0.9, Ps = eg * 3000, Cs = Ps / ws, Ce = 3000 / w(1440);
    approx('t13-m1 Ns', Ns, 120); approx('t13-m1 ws', ws, 4 * PI); approx('t13-m1 eta', eg, 0.855); approx('t13-m1 Ps', Ps, 2565);
    approx('t13-m1', Cs, '204.1'); approx('t13-m1 two ways', eg * Ce / rg, Cs); approx('t13-m1 no eta', 3000 / ws, '238.7');
    approx('t13-m1 added', Ps / w((1 / 4 + 1 / 3) * 1440), '29.2'); approx('t13-m1 times r', eg * Ce * rg, '1.42');
    const mmMin = 120 * PI * 3 * 20; approx('t13-m2 mm/min', mmMin, '22619'); approx('t13-m2', mmMin / 60000, '0.377');
    approx('t13-m2 omega form', 0.03 * ws, mmMin / 60000); approx('t13-m2 radius', mmMin / 2 / 60000, '0.188');
    approx('t13-m2 m/min', mmMin / 1000, '22.6'); approx('t13-m2 no pi', 120 * 60 / 60000, 0.12); }

  // Challenge 1 · winch
  { const rg = (15 * 14) / (60 * 56), Ns = 1400 * rg, ws = w(Ns), eg = 0.95 * 0.95, Ps = eg * 1100, Cs = Ps / ws, Ce = 1100 / w(1400), F = Cs / 0.1;
    approx('ch1-q1', rg, 1 / 16); approx('ch1-q2 Ns', Ns, 87.5); approx('ch1-q2', ws, '9.16'); approx('ch1-q2 we', w(1400), '146.6'); approx('ch1-q2 2piN', 2 * PI * 87.5, '549.8');
    approx('ch1-q3', Ps, '993'); approx('ch1-q3 exact', Ps, 992.75); approx('ch1-q3 one stage', 0.95 * 1100, 1045); approx('ch1-q3 divided', 1100 / eg, '1219');
    approx('ch1-q4', Cs, '108.3'); approx('ch1-q4 two ways', eg * Ce / rg, Cs); approx('ch1-q4 Ce', Ce, '7.503');
    approx('ch1-q4 no eta', 1100 / ws, '120.0'); approx('ch1-q4 times r', eg * Ce * rg, '0.42'); approx('ch1-q4 rpm', Ps / Ns, '11.3');
    approx('ch1-q5', F, '1083'); approx('ch1-q5 V', 0.1 * ws, '0.916'); approx('ch1-q5 FV', F * 0.1 * ws, Ps);
    approx('ch1-q5 CR', Cs * 0.1, '10.8'); approx('ch1-q5 diameter', Cs / 0.2, '542'); approx('ch1-q5 no eta', 1100 / (0.1 * ws), '1200'); }
  // Challenge 2 · gear pair
  { const Z2 = 2 * 96 / (2 * (1 + 1 / 3)), Z1 = Z2 / 3;
    approx('ch2-q1 Z2', Z2, 72); approx('ch2-q1 Z1', Z1, 24); approx('ch2-q1 check', 2 * (Z1 + Z2) / 2, 96);
    approx('ch2-q1 a not 2a', 96 / (2 * (4 / 3)), 36); approx('ch2-q1 internal', 2 * 96 / (2 * (2 / 3)), 144);
    approx('ch2-q2', 2 * 24 + 4, 52); approx('ch2-q2 root', 48 - 5, 43);
    approx('ch2-q3', 1200 * Z1 / Z2, 400);
    approx('ch2-q4', 12 / (2 * 24 / 2 / 1000), 500); approx('ch2-q4 diameter', 12 / 0.048, 250); approx('ch2-q4 CR', 12 * 0.024, 0.288);
    approx('ch2-q5', 0.98 * 12 * 3, '35.3'); approx('ch2-q5 times r', 0.98 * 12 / 3, 3.92); approx('ch2-q5 divided', 12 * 3 / 0.98, '36.7'); }
  // Challenge 3 · pump
  { approx('ch3-q1', 1500 / 30, 50); approx('ch3-q1 two starts', 1500 * 2 / 30, 100); approx('ch3-q1 inverse', 1500 * 30, 45000);
    approx('ch3-q2', 2 * 30, 60); approx('ch3-q2 2piR', 2 * PI * 30, '188.5');
    const Q = 50 * 0.06 * PI * 0.02 ** 2; approx('ch3-q3', Q * 1000, '3.77'); approx('ch3-q3 piston D', 50 * 0.06 * PI * 0.04 ** 2 * 1000, '15.1');
    approx('ch3-q3 stroke=R', 50 * 0.03 * PI * 0.02 ** 2 * 1000, '1.88'); }

  // A few distractors must not coincide with the answer they imitate.
  distinct('t6-m1 sign', -0.5, 0.5); distinct('t13-a1 rpm', 1350 / 300, 1350 / w(300)); distinct('t2-m1 diameter', rpm(2.5), rpm(5));
};
