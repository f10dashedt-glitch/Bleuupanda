/* BleuPanda · Secret: a bouquet made of small letters, drawn in real 3D (WebGL, no library, no file to download).
   Open it with BP_SECRET.open(). It builds its own window, so any page can use it: the portfolio and the application.
   Order of the scene: one rose close up, the camera moves back while the bouquet is built, six buds open, the last words are typed. */
(function () {
  'use strict';
  const HERE = document.currentScript.src;
  { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = HERE.replace(/secret\.js/, 'secret.css'); document.head.append(l); }

  const TEXT = { opening: "Real flowers die. These don't.", closing: 'Yours, forever.', tag: 'for you', thanks: 'You’re the best. Thank you for always being by my side.' };
  const THEMES = {
    blue: { shadow: [5, 20, 92], core: [26, 92, 255], mid: [98, 156, 255], outer: [216, 231, 255], aura: [30, 84, 255] },
    pink: { shadow: [92, 6, 44], core: [255, 30, 112], mid: [255, 118, 172], outer: [255, 209, 227], aura: [255, 38, 126] }
  };
  const STAGE = { w: 860, h: 1320, heroY: 455 };        // the figure is drawn in these units, then scaled to the screen
  const END = 15.5;                                     // seconds; after that the bouquet stays, breathing
  const WORDS = 'bleuupandarosebloomsoftpetal';

  // Place (x, y, z), size, tilt towards the viewer, tilt to the side, second when the bud appears.
  const ROSES = [
    { p: [0, 0, 95], s: 152, tilt: 0.62, roll: 0, at: -9 },
    { p: [-150, 98, -10], s: 128, tilt: 0.42, roll: 0.26, at: 2.9 },
    { p: [152, 96, -10], s: 128, tilt: 0.42, roll: -0.26, at: 3.9 },
    { p: [-222, -72, 30], s: 118, tilt: 0.52, roll: 0.3, at: 4.9 },
    { p: [224, -82, 30], s: 118, tilt: 0.52, roll: -0.3, at: 5.8 },
    { p: [6, 158, -70], s: 118, tilt: 0.36, roll: 0, at: 6.9 },
    { p: [0, -172, 125], s: 138, tilt: 0.86, roll: 0, at: 7.9 }
  ];
  const TIE = -432, FOOT = -655;

  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, t) => a + (b - a) * t;
  const ease = (x) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };
  const letter = (i) => WORDS.charCodeAt(((i % WORDS.length) + WORDS.length) % WORDS.length) - 97;

  /* A petal is a curve that leaves the heart of the rose and bends: angle a at the base, a + b at the tip.
     Closed bud and open flower are the same petal with other angles; the graphics card moves from one to the other. */
  // petals, start radius, length, angle at the base, bend, height: five tight rings for the heart, then four open levels
  const LAYERS = [[3, 0.00, 0.34, 0.75, -0.9, 0.13], [4, 0.02, 0.38, 0.75, -0.9, 0.10], [5, 0.07, 0.40, 0.78, -0.9, 0.06], [5, 0.12, 0.42, 0.8, -0.85, 0.02], [6, 0.17, 0.44, 0.82, -0.8, -0.03],
[5, 0.20, 0.50, 0.92, -0.5, -0.02], [6, 0.20, 0.55, 1.12, -0.05, -0.09], [6, 0.20, 0.72, 1.3, 0.12, -0.17], [7, 0.20, 0.92, 1.4, 0.42, -0.26]];
  function rosePoints(step) {
    const out = [], reachOf = ([, r0, len, a, b], v) => r0 + len * (Math.cos(a) - Math.cos(a + b * v)) / b;
    LAYERS.forEach(([petals, r0, len, a, b, lift], k) => {
      const q = k / 8, half = Math.PI / petals * (k < 5 ? 1.3 : 1.0), reach = r0 + len * Math.sin(Math.min(1.57, a + b / 2));
      const cols = Math.max(5, Math.ceil(2 * half * reach / step)), rows = Math.max(6, Math.ceil(len / (step * 0.9)));
      // the part of a petal that lies under the level above is in its shadow
      let cut = k < 5 ? 0.74 : 0; if (k > 4) { const edge = k === 5 ? 0.36 : reachOf(LAYERS[k - 1], 0.93); while (cut < 0.9 && reachOf(LAYERS[k], cut) < edge) cut += 0.02; }
      for (let n = 0; n < petals; n++) {
        const turn = n * 2 * Math.PI / petals + k * 2.4, long = len * (0.93 + 0.14 * rnd()), wave = rnd() * 6.28, open = a + 0.1 * (rnd() - 0.5);
        for (let i = 0; i <= cols; i++) for (let j = 0; j <= rows; j++) {
          const u = i / cols * 2 - 1;
          out.push(turn + u * half, j / rows, u, long * (1 - (k < 5 ? 0.12 : 0.24) * Math.pow(Math.abs(u), 3)), r0, open, b, q, wave, letter(i + j * 5), lift, cut);
        }
      }
    });
    return new Float32Array(out);
  }

  /* Everything else: a list of letters with a place, a starting place, a birth second and two colours. */
  function bouquetPoints() {
    const out = [], TAU = Math.PI * 2;
    // kind: 0 letter alone, 1 letter on a dark tile (hides what is behind), 2 same, born with a flash
    const add = (p, from, size, born, kind, ink, tile, i) => out.push(p[0], p[1], p[2], from[0], from[1], from[2], letter(i), size, born, kind, ink[0], ink[1], ink[2], tile[0], tile[1], tile[2]);
    const shade = (c, k) => c.map((x) => x / 255 * k);
    const PAPER = [226, 214, 208], DARK = [54, 44, 50], CREAM = [255, 246, 236], STEM = [66, 160, 116], LEAF = [62, 150, 96];

    // Paper: a pleated cone, low in front, high and round behind.
    for (let i = 0; i < 230; i++) {
      const t = i / 230 * TAU, back = -Math.cos(t), side = Math.abs(Math.sin(t));
      const top = back > 0 ? mix(-105, 205, Math.pow(back, 0.55)) : mix(-105, -250, Math.pow(-back, 0.8));
      const pleat = 0.62 + 0.38 * Math.cos(t * 23), rows = Math.round((top - TIE) / 9.5);
      for (let j = 0; j <= rows; j++) {
        const y = TIE + (top - TIE) * j / rows + (rnd() - 0.5) * 3, h = (y - TIE) / 320, far = clamp((y + 140) / 330, 0, 1);
        if (far > 0 && rnd() < 0.35) continue;
        const r = y < -125 ? 58 + 226 * Math.pow(clamp(h, 0, 1), 1.25) : 284 * Math.sqrt(Math.max(0.02, 1 - Math.pow((y + 125) / 345, 2)));
        const rr = r + 5 * Math.cos(t * 23), p = [Math.sin(t) * rr, y, Math.cos(t) * rr * 0.62];
        const a = rnd() * TAU, d = 90 + 190 * rnd();
        add(p, [p[0] + Math.cos(a) * d, p[1] - 120 - 120 * rnd(), p[2] + Math.sin(a) * d], 8.2, 0.95 + 1.0 * h * 0.55 + rnd() * 0.25, 0, shade(PAPER, (0.34 + 0.5 * side) * pleat * (far ? 0.95 : 1)), shade(DARK, 1), i + j);
      }
    }
    // Under the ribbon: the stems held in the same paper.
    for (let i = 0; i < 88; i++) for (let j = 0; j < 40; j++) {
      const t = i / 88 * TAU, h = j / 39, r = mix(48, 76, Math.pow(h, 0.8)) + 3 * Math.cos(t * 17), y = mix(TIE, FOOT + 10 * Math.cos(t * 9), h);
      if (Math.cos(t) < -0.2) continue;
      add([Math.sin(t) * r, y, Math.cos(t) * r * 0.7], [Math.sin(t) * r, y - 140, 0], 7.2, 1.15 + 0.35 * h, 1, shade([188, 168, 160], 0.42 + 0.34 * Math.cos(t * 17)), shade([40, 32, 36], 0.75), i * 3 + j);
    }
    // Stems grow from the ribbon to the flowers.
    ROSES.concat([{ p: [-95, -10, 0] }, { p: [95, -10, 0] }]).forEach((f, n) => {
      const end = [f.p[0] * 0.9, f.p[1] - 18, f.p[2] - 20], long = Math.hypot(end[0], end[1] - TIE), rows = Math.round(long / 7);
      for (let j = 0; j <= rows; j++) for (let i = 0; i < 7; i++) {
        const h = j / rows, t = i / 7 * TAU, bend = Math.pow(h, 1.2), c = [mix(f.p[0] * 0.12, end[0], bend), mix(TIE, end[1], h), mix(0, end[2], bend)];
        const p = [c[0] + Math.sin(t) * 6, c[1], c[2] + Math.cos(t) * 6];
        add(p, p, 7.6, 1.0 + 0.95 * h, 1, shade(STEM, 0.36 + 0.3 * Math.cos(t)), shade([10, 50, 36], 0.62), n * 4 + j + i);
      }
    });
    // Round leaves, in pairs around the bouquet and in its lower sides.
    const disc = (x, y, z, r, born, n) => {
      const ry = (rnd() - 0.5) * 0.9, rx = (rnd() - 0.5) * 0.9, m = Math.ceil(r / 5.2);
      for (let i = -m; i <= m; i++) for (let j = -m; j <= m; j++) {
        const dx = i * 5.2, dy = j * 5.2, d = Math.hypot(dx, dy) / r; if (d > 1) continue;
        const p = [x + dx * Math.cos(ry), y + dy * Math.cos(rx), z + dx * Math.sin(ry) + dy * Math.sin(rx)], vein = Math.abs(dx) < 3 ? 1.35 : 1;
        add(p, [x, y, z], 6.4, born, 1, shade(LEAF, (d > 0.8 ? 0.3 : 0.5 + 0.12 * d) * vein), shade([10, 56, 36], 0.7), n + i + j * 3);
      }
    };
    for (let i = 0; i < 14; i++) {
      const t = mix(-2.2, 2.2, (i + 0.5 * rnd()) / 13.4), far = 1 + 0.09 * (rnd() - 0.4), x = Math.sin(t) * 296 * far, y = -30 + Math.cos(t) * 262 * far, a = rnd() * 0.9 - 0.45;
      [-1, 1].forEach((o, k) => disc(x + Math.cos(t + a) * o * 22, y - Math.sin(t + a) * o * 22, -45 + 25 * rnd(), 16 + 5 * rnd(), 1.75 + 0.55 * Math.abs(Math.cos(t / 2)) + 0.1 * k, i * 7 + k));
    }
    for (let i = 0; i < 56; i++) {
      const s = i % 2 ? 1 : -1, h = (i + rnd()) / 56, y = mix(-335, -85, h), cone = 58 + 226 * Math.pow(clamp((y - TIE) / 320, 0, 1), 1.25), x = s * (cone + mix(-75, 44, rnd()));
      disc(x, y, -20 + 90 * rnd(), 17 + 5 * rnd(), 1.5 + 0.7 * h, i * 5);
    }
    // Ribbon: knot, two loops, two tails.
    const strip = (len, wide, born, dur, at) => {
      const n = Math.round(len / 5.4), m = Math.round(wide / 5.4);
      for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) {
        const s = i / n, w = j / m * 2 - 1, p = at(s, w), edge = 0.56 + 0.4 * Math.abs(w) - 0.18 * Math.sin(s * 9);
        add(p, p, 6.4, born + dur * s, 2, shade(CREAM, edge), shade([106, 98, 98], 0.62 * edge), i * 2 + j);
      }
    };
    strip(150, 26, 1.7, 0.2, (s, w) => { const t = mix(-1.5, 1.5, s); return [Math.sin(t) * 64, TIE + w * 12, Math.cos(t) * 50 + 14]; });
    [-1, 1].forEach((d) => {
      strip(380, 34, 1.95, 0.55, (s, w) => { const o = Math.sin(Math.PI * s), y = 44 * Math.sin(2 * Math.PI * s) * Math.pow(o, 0.4); return [d * (8 + 156 * Math.pow(o, 0.85)) + d * w * 5, TIE + 10 + y + w * 16 * (0.5 + 0.5 * o) - 6 * o, 66 + 22 * Math.cos(Math.PI * s) + w * 14 * o]; });
      strip(270, 32, 2.0, 0.65, (s, w) => [d * (10 + 100 * Math.pow(s, 0.62)) + w * mix(9, 16, s), TIE - 4 - 258 * s + d * w * 3, 68 + 8 * Math.sin(s * 5)]);
    });
    strip(24, 26, 1.95, 0.1, (s, w) => [(s - 0.5) * 26, TIE + w * 13, 92]);
    return new Float32Array(out);
  }

  /* Petals in the air: a few are made of letters, the others are out of focus. Moved here, a few hundred points only. */
  function airPoints(list, t, theme, buf) {
    let o = 0;
    const put = (x, y, z, g, size, kind, ink, tile) => { buf.set([x, y, z, x, y, z, g, size, -9, kind, ink[0], ink[1], ink[2], tile[0], tile[1], tile[2]], o); o += 16; };
    const of = (c, k) => c.map((x) => x / 255 * k);
    list.forEach((f) => {
      const life = (t * f.speed + f.phase) % 1, a = f.a + t * f.spin, fade = Math.min(1, life * 6, (1 - life) * 6);
      const x = Math.cos(a) * f.r * (0.75 + 0.4 * life), y = mix(-430, 420, life) + 24 * Math.sin(t + f.phase * 9), z = Math.sin(a) * f.r * 0.7;
      if (f.soft) return put(x, y, z, 0, f.size, 3, of(theme.mid, 0.55 * fade), [0, 0, 0]);
      const c1 = Math.cos(t * f.tx + f.phase * 6), s1 = Math.sin(t * f.tx + f.phase * 6), c2 = Math.cos(t * f.ty), s2 = Math.sin(t * f.ty);
      for (let i = -3; i <= 3; i++) for (let j = -4; j <= 4; j++) {
        const w = Math.sqrt(1 - Math.pow(j / 5, 2)) * (1 + j * 0.05); if (Math.abs(i / 3.4) > w) continue;
        const px = i * 4.6 * fade, py = j * 4.4 * fade, pz = 0.05 * px * px + 0.02 * py * py, qy = py * c1 - pz * s1, qz = py * s1 + pz * c1, k = 0.55 + 0.45 * Math.abs(c1 * c2);
        put(x + px * c2 + qz * s2, y + qy, z - px * s2 + qz * c2, letter(i * 3 + j), 6.6 * fade, 1, of(theme.outer, k), of(theme.core, 0.62 * k));
      }
    });
    return o / 16;
  }

  const HEAD = `precision highp float; uniform float uT, uRot, uZoom, uY; uniform vec2 uView; uniform float uPx, uMax;
    varying vec3 vInk, vTile; varying float vG, vKind;
    void place(vec3 p, float size) {
      float c = cos(uRot), s = sin(uRot); p.xz = vec2(c * p.x + s * p.z, c * p.z - s * p.x);
      float D = 1500., k = uZoom * D / (D - p.z);
      gl_Position = vec4((p.x * k) * 2. / uView.x, (uY + p.y * k) * 2. / uView.y, -p.z / 700., 1.);
      gl_PointSize = min(uMax, size * k * uPx);
    }`;
  const ROSE_VS = HEAD + `
    attribute vec4 aA; attribute vec4 aB; attribute vec4 aC;
    uniform vec3 uPos, uShadow, uCore, uMid, uOuter; uniform vec4 uRose; uniform mat3 uTilt; uniform float uGlyph, uGlow;
    void main() {
      float v = aA.y, u = aA.z, len = aA.w, q = aB.w, late = clamp(uRose.y * 1.35 - .35 * (1. - q), 0., 1.), o = late * late * (3. - 2. * late);
      float a = mix(1.35, aB.y, o), b = mix(-2.6, aB.z, o); len *= mix(1.12, 1., o);
      float r0 = mix(aB.x * .35, aB.x, o); if (abs(b) < .02) b = .02;
      float phi = a + b * v, r = r0 + len * (cos(a) - cos(phi)) / b, h = len * (sin(phi) - sin(a)) / b;
      float ruffle = v * v * (.35 + q) * o; h += ruffle * .045 * sin(aA.x * 7. + aC.x) ; r += ruffle * .035 * sin(aA.x * 11. + aC.x * 2.);
      r *= 1. - .16 * o * (1. - q) * pow(abs(u), 4.);
      vec2 d = vec2(cos(aA.x), sin(aA.x));
      vec3 p = vec3(d.x * r, h + aC.z * o, d.y * r), n = vec3(d.x * cos(phi), -sin(phi), d.y * cos(phi));
      n = uTilt * n; if (n.z < 0.) n = -n;
      place(uPos + uTilt * p * uRose.x, uGlyph * uRose.x * mix(.9, 1., o));
      float lit = .42 + .58 * max(0., dot(n, normalize(vec3(-.35, .72, .6)))), heart = 1. - smoothstep(.52, .60, q), deep = smoothstep(aC.w - .10, aC.w + .24, v); heart = mix(1., heart, o); deep = mix(.45 + .5 * v, deep, o); lit = mix(lit, .92, .7 * heart * o);
      float rim = smoothstep(.86, 1., v);
      vec3 ink = mix(mix(uCore, uMid, .15 + .6 * (1. - heart)), uOuter, max(rim * mix(.75, .22, heart), (1. - heart) * mix(.42, .7, q) * deep));
      vec3 body = mix(uShadow * .34, mix(uCore, uMid, .55 * (1. - heart)), deep * mix(.46, .85, heart));
      float red = mix(.78, 1., o);
      vInk = ink * lit * mix(.13, 1.08, deep) * red + uGlow * .10 * uMid; vTile = body * lit * mix(.70, .92, heart) * mix(.30, 1., deep) + uGlow * .05 * uCore;
      vG = aC.y; vKind = 1.;
    }`;
  const POINT_VS = HEAD + `
    attribute vec3 aPos, aFrom, aInk, aTile; attribute vec4 aData; uniform float uGlow;
    void main() {
      float age = uT - aData.z, e = clamp(age / .55, 0., 1.); e = 1. - pow(1. - e, 3.);
      place(mix(aFrom, aPos, e), aData.y * (aData.w == 3. ? 1. : mix(.6, 1., e)));
      if (age <= 0.) gl_Position = vec4(3., 3., 3., 1.);
      float flash = aData.w == 2. ? 1. - smoothstep(.04, .2, age) : 0., k = aData.w == 0. ? .35 + .65 * e : 1.;
      vInk = mix(aInk * k * (1. + .45 * uGlow), vec3(1.), flash); vTile = mix(aTile * (1. + .5 * uGlow), vec3(.95), flash); vG = aData.x; vKind = aData.w;
    }`;
  const FS = `precision mediump float; uniform sampler2D uAtlas; varying vec3 vInk, vTile; varying float vG, vKind;
    void main() {
      if (vKind > 2.5) { float d = length(gl_PointCoord - .5) * 2., a = smoothstep(1., .2, d); if (a < .02) discard; gl_FragColor = vec4(vInk * a, a * .6); return; }
      vec2 cell = vec2(mod(vG, 8.), floor(vG / 8. + .01)), at = (cell + mix(vec2(.06), vec2(.94), gl_PointCoord)) / vec2(8., 4.);
      float g = texture2D(uAtlas, at).a;
      if (vKind < .5) { if (g < .35) discard; gl_FragColor = vec4(vInk * g, 1.); return; }
      gl_FragColor = vec4(mix(vTile, vInk, g), 1.);
    }`;
  const QUAD_VS = 'attribute vec2 aP; varying vec2 vP; void main() { vP = aP * .5 + .5; gl_Position = vec4(aP, 0., 1.); }';
  const BLUR_FS = 'precision mediump float; uniform sampler2D uTex; uniform vec2 uDir; varying vec2 vP; void main() { vec3 c = texture2D(uTex, vP).rgb * .227; for (int i = 1; i < 5; i++) { float f = float(i), w = i == 1 ? .194 : i == 2 ? .121 : i == 3 ? .054 : .016; c += (texture2D(uTex, vP + uDir * f).rgb + texture2D(uTex, vP - uDir * f).rgb) * w; } gl_FragColor = vec4(c, 1.); }';
  const LAST_FS = `precision highp float; uniform sampler2D uTex, uNear, uFar; uniform vec3 uAura; uniform vec2 uCenter, uShape; uniform float uGlow; varying vec2 vP;
    void main() {
      float d = length((vP - uCenter) * uShape); vec3 back = uAura * (.17 + .10 * uGlow) * exp(-d * d * 2.6);
      vec3 c = texture2D(uTex, vP).rgb + texture2D(uNear, vP).rgb * (.32 + .28 * uGlow) + texture2D(uFar, vP).rgb * (.28 + .46 * uGlow) + back;
      float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) / 255.;
      gl_FragColor = vec4(c + grain, 1.);
    }`;

  function painter(canvas, light) {
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' }); if (!gl) return null;
    const program = (vs, fs) => {
      const p = gl.createProgram(); [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([k, s]) => { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); });
      gl.linkProgram(p); const at = {}, un = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_ATTRIBUTES); i++) { const n = gl.getActiveAttrib(p, i).name; at[n] = gl.getAttribLocation(p, n); } for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; un[n] = gl.getUniformLocation(p, n); } return { p, at, un };
    };
    const rose = program(ROSE_VS, FS), point = program(POINT_VS, FS), blur = program(QUAD_VS, BLUR_FS), last = program(QUAD_VS, LAST_FS);
    const buffer = (data, use) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, use || gl.STATIC_DRAW); return b; };
    const dense = light ? 0.042 : 0.033, thin = light ? 0.075 : 0.058;
    const big = rosePoints(dense), small = rosePoints(thin), rest = bouquetPoints();
    const B = { big: buffer(big), small: buffer(small), rest: buffer(rest), quad: buffer(new Float32Array([-1, -1, 3, -1, -1, 3])) };
    const air = []; for (let i = 0; i < 46; i++) air.push({ soft: i > 15, a: rnd() * 6.28, r: 230 + 260 * rnd(), phase: rnd(), speed: 0.03 + 0.04 * rnd(), spin: (0.05 + 0.1 * rnd()) * (rnd() < 0.5 ? -1 : 1), tx: 0.6 + rnd(), ty: 0.5 + rnd(), size: i > 30 ? 3.5 : 12 + 9 * rnd() });
    const airData = new Float32Array(16 * 1200); B.air = buffer(airData, gl.DYNAMIC_DRAW);

    const art = document.createElement('canvas'); art.width = 512; art.height = 256; const c = art.getContext('2d'); c.fillStyle = '#fff'; c.font = '700 58px ui-monospace, "DejaVu Sans Mono", Consolas, monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (let i = 0; i < 26; i++) c.fillText(String.fromCharCode(97 + i), (i % 8) * 64 + 32, Math.floor(i / 8) * 64 + 30);
    const atlas = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, atlas); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, art); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);

    const target = () => ({ tex: gl.createTexture(), fb: gl.createFramebuffer() }), T = { scene: target(), n1: target(), n2: target(), f1: target(), f2: target() }, depth = gl.createRenderbuffer(); let W = 0, H = 0;
    const shape = (t, w, h, deep) => { t.w = w; t.h = h; gl.bindTexture(gl.TEXTURE_2D, t.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v)); gl.bindFramebuffer(gl.FRAMEBUFFER, t.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.tex, 0); if (deep) { gl.bindRenderbuffer(gl.RENDERBUFFER, depth); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depth); } };
    const resize = () => { W = canvas.width; H = canvas.height; shape(T.scene, W, H, true); const q = (d) => [Math.max(8, Math.round(W / d)), Math.max(8, Math.round(H / d))]; shape(T.n1, ...q(4)); shape(T.n2, ...q(4)); shape(T.f1, ...q(12)); shape(T.f2, ...q(12)); };
    let on = [];
    const wire = (P, buf, size, map) => { on.forEach((i) => gl.disableVertexAttribArray(i)); on = []; gl.bindBuffer(gl.ARRAY_BUFFER, buf); map.forEach(([n, k, o]) => { const i = P.at[n]; if (i === undefined) return; gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, k, gl.FLOAT, false, size * 4, o * 4); on.push(i); }); };
    const ROSE_MAP = [['aA', 4, 0], ['aB', 4, 4], ['aC', 4, 8]], POINT_MAP = [['aPos', 3, 0], ['aFrom', 3, 3], ['aData', 4, 6], ['aInk', 3, 10], ['aTile', 3, 13]];
    const tilts = ROSES.map((f) => { const a = Math.cos(f.tilt), b = Math.sin(f.tilt), c1 = Math.cos(f.roll), s = Math.sin(f.roll); return new Float32Array([c1, s, 0, -s * a, c1 * a, b, s * b, -c1 * b, a]); });
    const maxPoint = gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE)[1];

    return {
      gl, resize,
      draw(t, cam, theme) {
        const common = (P) => { gl.useProgram(P.p); gl.uniform1f(P.un.uT, t); gl.uniform1f(P.un.uRot, cam.rot); gl.uniform1f(P.un.uZoom, cam.zoom); gl.uniform1f(P.un.uY, cam.y); gl.uniform2f(P.un.uView, cam.vw, cam.vh); gl.uniform1f(P.un.uPx, H / cam.vh); gl.uniform1f(P.un.uMax, maxPoint); gl.uniform1f(P.un.uGlow, cam.glow); gl.uniform1i(P.un.uAtlas, 0); };
        const rgb = (l, a) => gl.uniform3f(l, a[0] / 255, a[1] / 255, a[2] / 255);
        gl.bindFramebuffer(gl.FRAMEBUFFER, T.scene.fb); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, atlas);
        common(rose); [['uShadow', 'shadow'], ['uCore', 'core'], ['uMid', 'mid'], ['uOuter', 'outer']].forEach(([u, k]) => rgb(rose.un[u], theme[k]));
        ROSES.forEach((f, i) => {
          const age = t - f.at; if (age <= 0) return;
          if (i < 2) wire(rose, i ? B.small : B.big, 12, ROSE_MAP);
          const grow = Math.min(1, 0.05 + 0.95 * Math.pow(ease(age / 2.2), 0.6)), open = i ? clamp((age - 0.8) / 1.7, 0, 1) : 1;
          gl.uniform3f(rose.un.uPos, f.p[0], f.p[1], f.p[2]); gl.uniform4f(rose.un.uRose, f.s * grow, open, 0, 0); gl.uniformMatrix3fv(rose.un.uTilt, false, tilts[i]); gl.uniform1f(rose.un.uGlyph, (i ? thin : dense) * 1.22);
          gl.drawArrays(gl.POINTS, 0, (i ? small : big).length / 12);
        });
        common(point); wire(point, B.rest, 16, POINT_MAP); gl.drawArrays(gl.POINTS, 0, rest.length / 16);
        const n = airPoints(air, t, theme, airData); wire(point, B.air, 16, POINT_MAP); gl.bufferSubData(gl.ARRAY_BUFFER, 0, airData); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.drawArrays(gl.POINTS, 0, n);
        gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); wire(blur, B.quad, 2, [['aP', 2, 0]]);
        const pass = (from, to, dx, dy) => { gl.useProgram(blur.p); gl.bindFramebuffer(gl.FRAMEBUFFER, to.fb); gl.viewport(0, 0, to.w, to.h); gl.bindTexture(gl.TEXTURE_2D, from.tex); gl.uniform1i(blur.un.uTex, 0); gl.uniform2f(blur.un.uDir, dx / to.w, dy / to.h); gl.drawArrays(gl.TRIANGLES, 0, 3); };
        pass(T.scene, T.n1, 1, 0); pass(T.n1, T.n2, 0, 1); pass(T.n2, T.f1, 1.3, 0); pass(T.f1, T.f2, 0, 1.3); pass(T.f2, T.f1, 2.2, 0); pass(T.f1, T.f2, 0, 2.2);
        wire(last, B.quad, 2, [['aP', 2, 0]]); gl.useProgram(last.p); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H);
        [T.scene, T.n2, T.f2].forEach((x, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x.tex); }); gl.uniform1i(last.un.uTex, 0); gl.uniform1i(last.un.uNear, 1); gl.uniform1i(last.un.uFar, 2);
        rgb(last.un.uAura, theme.aura); gl.uniform1f(last.un.uGlow, cam.glow); gl.uniform2f(last.un.uCenter, 0.5, 0.5 + (cam.y - 60 * cam.zoom) / cam.vh); gl.uniform2f(last.un.uShape, cam.vw / 480, cam.vh / 480); gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
      free() { const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); }
    };
  }

  /* Camera and light at second t, for a stage of w by h pixels. */
  function cameraAt(t, w, h) {
    const k = Math.min(w / STAGE.w, h / STAGE.h), vw = w / k, vh = h / k, back = ease((t - 0.95) / 1.95);
    const close = Math.min(3, vw / 335, vh / 400), pulse = 0.5 - 0.5 * Math.cos((t - 10.8) * 1.75);
    return { vw, vh, k, zoom: mix(close, 1, Math.pow(back, 0.75)), y: mix(-20, STAGE.h / 2 - STAGE.heroY, back), rot: 0.13 * Math.sin(t * 0.55 + 0.4), glow: t < 1.6 ? 0.42 * (1 - ease((t - 0.8) / 0.8)) : ease((t - 10.6) / 1) * (0.35 + 0.65 * pulse) };
  }

  /* Words and gift tag, on a second canvas so that they stay sharp. */
  function write(c, t, cam, theme, scale) {
    const { vw, vh } = cam; c.setTransform(scale, 0, 0, scale, 0, 0); c.clearRect(0, 0, vw, vh);
    const FONT = 'ui-monospace, "DejaVu Sans Mono", Consolas, monospace', rgb = (a, o) => `rgba(${a.join()},${o})`; c.textBaseline = 'middle';
    const at = (x, y) => [vw / 2 + x * cam.zoom, vh / 2 - cam.y - y * cam.zoom];
    const show = ease((t - 1.8) / 0.5);
    if (show) {
      const [x0, y0] = at(6, TIE), [x1, y1] = at(96 + 60 * cam.rot, TIE - 112), a = 0.44 + 0.05 * Math.sin(t * 1.3), W = 146, H = 64;
      c.save(); c.globalAlpha = show; c.strokeStyle = '#efe6e2'; c.lineWidth = 2; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 + 34 * cam.zoom, y1 - 30, x1, y1); c.stroke();
      c.translate(x1, y1); c.rotate(a); c.scale(cam.zoom, cam.zoom); const box = (x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
      box(-14, -H / 2, W, H, 9); c.fillStyle = '#0d1120'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#f3ece8'; c.stroke(); box(-8, -H / 2 + 6, W - 12, H - 12, 6); c.lineWidth = 1; c.stroke();
      c.beginPath(); c.arc(0, 0, 4.5, 0, 7); c.fillStyle = '#05070f'; c.fill(); c.lineWidth = 2; c.stroke(); c.fillStyle = '#f3ece8'; c.font = `19px ${FONT}`; c.textAlign = 'center'; c.fillText(TEXT.tag, 66, 1); c.restore();
    }
    const word = (s, y, size, alpha) => { if (alpha <= 0) return; c.font = `${size}px ${FONT}`; const step = c.measureText('m').width * 1.16, x = vw / 2 - (s.length - 1) * step / 2; c.textAlign = 'center'; c.fillStyle = rgb(theme.outer, alpha); [...s].forEach((l, i) => c.fillText(l, x + i * step, y)); return { x, step }; };
    const top = vh / 2 - STAGE.h / 2, low = vh / 2 + STAGE.h / 2; word(TEXT.opening, top + 62, 25, ease((t - 1.9) / 0.6) * (1 - ease((t - 3.5) / 0.6)));
    if (t > 10.9) {
      const n = clamp(Math.floor((t - 11.2) / 0.13), 0, TEXT.closing.length), size = 28; c.font = `${size}px ${FONT}`; const step = c.measureText('m').width * 1.16, x = vw / 2 - TEXT.closing.length * step / 2, y = low - 82;
      c.textAlign = 'center'; c.fillStyle = rgb(theme.outer, 0.92); [...TEXT.closing.slice(0, n)].forEach((l, i) => c.fillText(l, x + i * step, y));
      if (n < TEXT.closing.length) { if (t % 0.7 < 0.45 || n) c.fillRect(x + (n - 0.4) * step, y - 15, 3, 30); }
      else { const born = ease((t - 13.3) / 0.35), s = born * (1 + 0.1 * Math.sin(t * 4)); c.save(); c.translate(x + (n + 0.1) * step, y); c.scale(s * 0.95, s * 0.95); c.beginPath(); c.moveTo(0, 9); c.bezierCurveTo(-14, -1, -9, -12, 0, -5); c.bezierCurveTo(9, -12, 14, -1, 0, 9); c.fillStyle = rgb(theme.core, 1); c.fill(); c.restore(); word(TEXT.thanks, low - 38, 15, 0.62 * ease((t - 14.2) / 0.9)); }
    }
  }

  /* The music of the video, 15 seconds. It is played once with the scene, fades at the end, and starts again with "Play again".
     Read as a file and not as an <audio>, so that it also works from the saved pages, without internet. */
  let tune = null;
  function player(muted, now) {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    const ac = new AC(), out = ac.createGain(); out.gain.value = muted ? 0 : 1; out.connect(ac.destination); let src = null, gone = false;
    const start = (t) => {
      if (src) { src.onended = null; src.stop(); src.disconnect(); src = null; } if (!tune || gone || t >= tune.duration - 0.1) return;
      const fade = ac.createGain(), end = ac.currentTime + tune.duration - t, from = Math.max(ac.currentTime, end - 1.3); src = ac.createBufferSource(); src.buffer = tune; src.connect(fade); fade.connect(out);
      fade.gain.setValueAtTime(1, from); fade.gain.linearRampToValueAtTime(0, end); src.start(0, Math.max(0, t));
    };
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    if (tune) start(now()); else fetch(HERE.replace(/secret\.js/, 'music.m4a')).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then((b) => new Promise((yes, no) => ac.decodeAudioData(b, yes, no))).then((b) => { tune = b; start(now()); }).catch(() => { /* the scene plays without sound */ });
    return { start, mute(m) { out.gain.setTargetAtTime(m ? 0 : 1, ac.currentTime, 0.04); }, hide(h) { (h ? ac.suspend() : ac.resume()).catch(() => {}); }, free() { gone = true; ac.close().catch(() => {}); }, get state() { return ac.state; }, get playing() { return !!src && ac.state === 'running'; } };
  }

  /* The panel under the bouquet shows the real code of this page. */
  function codeLines() {
    const src = [`const TEXT = ${JSON.stringify(TEXT, null, 2)};`, `const ROSES = ${JSON.stringify(ROSES).replace(/\},/g, '},\n  ')};`, rosePoints, cameraAt, bouquetPoints].join('\n\n').replace(/^ {2}/gm, '').split('\n');
    const safe = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;'), paint = (l) => { const k = l.search(/(^|\s)\/\/ /), code = k < 0 ? l : l.slice(0, k); return safe(code).replace(/("[^"]*"|'[^']*')|\b(const|let|for|if|return|function|of|new)\b|\b(\d+(?:\.\d+)?)\b/g, (m, s, w) => `<i class="${s ? 's' : w ? 'w' : 'n'}">${m}</i>`) + (k < 0 ? '' : `<i class="c">${safe(l.slice(k))}</i>`); };
    return src.map((l, i) => `<span>${String(i + 1).padStart(3)}  </span>${paint(l)}`).join('\n');
  }

  let live = null;
  function open(opener) {
    if (live) return; const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let tint = 'blue'; try { if (localStorage.getItem('bleuupanda.secret.tint') === 'pink') tint = 'pink'; } catch (e) { /* private mode */ }
    const d = document.createElement('dialog'); d.className = 'bps'; d.setAttribute('aria-label', 'A bouquet for you'); d.dir = 'ltr';
    d.innerHTML = `<div class="bps-stage"><canvas class="bps-gl" aria-hidden="true"></canvas><canvas class="bps-ink" aria-hidden="true"></canvas><p class="bps-read"></p></div>
      <div class="bps-code"><p class="bps-name">@bleuupanda</p><div aria-hidden="true"><pre>${codeLines()}</pre></div></div>
      <div class="bps-bar"><button type="button" data-t="blue" aria-label="Blue roses"></button><button type="button" data-t="pink" aria-label="Pink roses"></button><button type="button" data-m aria-label="Music"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="on" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/><path class="off" d="M16 9.5l5 5M21 9.5l-5 5"/></svg></button><button type="button" data-r aria-label="Play again"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/></svg></button><button type="button" data-x aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>`;
    document.body.append(d); d.showModal(); document.documentElement.classList.add('bps-lock');
    const $ = (s) => d.querySelector(s), stage = $('.bps-stage'), glc = $('.bps-gl'), ink = $('.bps-ink'), c = ink.getContext('2d'), pre = $('pre');
    $('.bps-read').textContent = `${TEXT.opening} ${TEXT.closing} ${TEXT.thanks}`; $('[data-x]').focus();
    const light = Math.min(innerWidth, innerHeight) < 600 || (navigator.hardwareConcurrency || 8) <= 4;
    let P = null, t = calm ? END : 0, before = 0, raf = 0, quality = Math.min(devicePixelRatio || 1, light ? 2 : 2), w = 0, h = 0, slow = 0, frames = 0;
    try { seed = 7; P = painter(glc, light); } catch (e) { console.error(e); }
    const fail = () => { cancelAnimationFrame(raf); raf = 0; P = null; d.classList.add('is-still'); };
    const paint = () => { const cam = cameraAt(t, w, h); if (P) P.draw(t, cam, THEMES[tint]); write(c, t, cam, THEMES[tint], ink.width / cam.vw); pre.style.transform = `translateY(${-Math.min(t * 13, Math.max(0, pre.scrollHeight - 200))}px)`; };
    const size = () => { w = stage.clientWidth; h = stage.clientHeight; if (!w || !h) return; if (P) { glc.width = Math.round(w * quality); glc.height = Math.round(h * quality); P.resize(); } const r = Math.min(devicePixelRatio || 1, 3); ink.width = Math.round(w * r); ink.height = Math.round(h * r); if (calm || !raf) paint(); };
    const loop = (now) => {
      raf = requestAnimationFrame(loop); const dt = before ? (now - before) / 1000 : 0; before = now; t += Math.min(dt, 0.1);
      // Slow device: fewer pixels, same scene.
      if (dt > 0 && dt < 0.5) { frames += 1; slow += dt; if (frames === 40) { if (slow / 40 > 0.03 && quality > 0.8) { quality = Math.max(0.8, quality * 0.78); size(); } frames = 0; slow = 0; } }
      paint();
    };
    let muted = false; try { muted = localStorage.getItem('bleuupanda.secret.mute') === '1'; } catch (e) { /* private mode */ }
    const sound = player(muted, () => (calm ? 0 : t)), bell = () => $('[data-m]').setAttribute('aria-pressed', String(!muted)), hide = () => { if (sound) sound.hide(document.hidden); };
    bell(); document.addEventListener('visibilitychange', hide);
    const tone = (x) => { tint = x; d.dataset.tint = x; d.querySelectorAll('[data-t]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.t === x))); };
    const watch = new ResizeObserver(size); watch.observe(stage); tone(tint);
    glc.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (live) fail(); });
    d.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.t) { tone(b.dataset.t); try { localStorage.setItem('bleuupanda.secret.tint', tint); } catch (x) { /* private mode */ } if (!raf) paint(); } else if ('m' in b.dataset) { muted = !muted; bell(); if (sound) sound.mute(muted); try { localStorage.setItem('bleuupanda.secret.mute', muted ? '1' : '0'); } catch (x) { /* private mode */ } } else if ('r' in b.dataset) { if (!calm) t = 0; if (sound) sound.start(0); } else d.close(); });
    d.addEventListener('close', () => { cancelAnimationFrame(raf); watch.disconnect(); document.removeEventListener('visibilitychange', hide); if (sound) sound.free(); const p = P; live = null; if (p) p.free(); d.remove(); document.documentElement.classList.remove('bps-lock'); if (opener && opener.isConnected) opener.focus(); });
    live = { d, seek(x) { cancelAnimationFrame(raf); raf = 0; t = x; paint(); }, get t() { return t; }, get quality() { return quality; }, get sound() { return sound; } };
    size(); if (!P) fail(); else if (!calm) raf = requestAnimationFrame(loop);
  }
  window.BP_SECRET = { open, get live() { return live; } };
})();
