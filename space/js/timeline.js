/* =========================================================
   DEEP TIME — a 3D timeline of the universe
   ---------------------------------------------------------
   Fifteen stations from 10⁻⁴³ s to 13.8 Gyr, in a corridor
   that recedes in perspective. The camera flies along it,
   orbits it and tilts it; the panel does the explaining.

   The corridor is NOT one ruler, and the page says so: three
   labelled segments, each with its own scale, because a single
   log axis puts ten of these fifteen stations inside the last
   4 % of its length. Plate 02 is that honest ruler, drawn
   underneath the claim; plate 03 is the linear view.

   Conventions, the same as the Atlas and Falak:
     · cream type, hairlines, orange for "look here"
     · no Arabic inside a canvas — canvas cannot shape it
     · prefers-reduced-motion draws one frame and stops
     · an offscreen plate draws nothing at all
     · 3D is a perspective transform into a 2D canvas: no
       WebGL, no bundle, and a frame that can be rendered and
       looked at outside a browser
   ========================================================= */
(function () {
  'use strict';
  if (window.__WING_TIMELINE__) return;
  window.__WING_TIMELINE__ = true;

  var W = {};
  function palette() {
    var cs = getComputedStyle(document.documentElement);
    var pick = function (n, f) { return (cs.getPropertyValue(n) || '').trim() || f; };
    W.cream = pick('--cream', '#f6f5ec');
    W.creamDim = pick('--cream-dim', 'rgba(246,245,236,.64)');
    W.creamSoft = pick('--cream-soft', 'rgba(246,245,236,.84)');
    W.line = pick('--site-line', 'rgba(246,245,236,.16)');
    W.lineHi = pick('--site-line-hi', 'rgba(246,245,236,.34)');
    W.orange = pick('--orange', '#e96b42');
    W.mono = '"DM Mono", ui-monospace, SFMono-Regular, Menlo, monospace';
  }

  var REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     drawing helpers
     --------------------------------------------------------- */
  function fit(cv) {
    var r = cv.getBoundingClientRect();
    if (!r.width || !r.height) return null;
    var d = Math.min(devicePixelRatio || 1, 2);
    var w = Math.round(r.width * d), h = Math.round(r.height * d);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    var ctx = cv.getContext('2d');
    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.clearRect(0, 0, r.width, r.height);
    return { ctx: ctx, w: r.width, h: r.height };
  }

  function label(ctx, text, x, y, opts) {
    opts = opts || {};
    ctx.save();
    ctx.font = (opts.weight || 500) + ' ' + (opts.size || 9.5) + 'px ' + W.mono;
    ctx.fillStyle = opts.color || W.creamDim;
    ctx.textBaseline = opts.baseline || 'middle';
    if (opts.track) {
      var chars = String(text).split(''), widths = [], total = 0, i, cw;
      ctx.textAlign = 'left';
      for (i = 0; i < chars.length; i++) { cw = ctx.measureText(chars[i]).width; widths.push(cw); total += cw + opts.track; }
      var sx = opts.align === 'right' ? x - total + opts.track : opts.align === 'center' ? x - total / 2 : x;
      for (i = 0; i < chars.length; i++) { ctx.fillText(chars[i], sx, y); sx += widths[i] + opts.track; }
      ctx.restore();
      return total;
    }
    ctx.textAlign = opts.align || 'left';
    ctx.fillText(text, x, y);
    var w = ctx.measureText(text).width;
    ctx.restore();
    return w;
  }

  function hairline(ctx, x1, y1, x2, y2, color, width) {
    ctx.save();
    ctx.strokeStyle = color || W.line;
    ctx.lineWidth = width || 1;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  function dot(ctx, x, y, r, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    ctx.restore();
  }

  function glow(ctx, x, y, r, rgb, a) {
    var g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(' + rgb + ',' + a + ')');
    g.addColorStop(1, 'rgba(' + rgb + ',0)');
    ctx.save();
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    ctx.restore();
  }

  /* seeded random, so a frame is reproducible */
  function rand(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  /* ---------------------------------------------------------
     the data
     t  = seconds after the Big Bang (the honest axis, plate 02)
     u  = position in the corridor, per segment (the readable one)
     known = how the date is known: measured / calculated / simulated / illustrative
     --------------------------------------------------------- */
  var SEGMENTS = [
    { id: 'one', span: '10⁻⁴³ s → 3 min', note: '43 decades in one third of the corridor',
      from: 0.00, to: 0.295, name: 'I · the first second' },
    { id: 'light', span: '380,000 yr → 1 Gyr', note: '3 more decades, and no light at all for most of them',
      from: 0.305, to: 0.615, name: 'II · the first light' },
    { id: 'life', span: '1 Gyr → 13.8 Gyr', note: 'the last two decades: everything you can see',
      from: 0.625, to: 1.00, name: 'III · the last nine billion years' }
  ];

  var STATIONS = [
    { id: 'planck', name: 'The Planck epoch', ar: 'عصر بلانك', date: '10⁻⁴³ s', short: '10⁻⁴³ s', t: 1e-43, u: 0.020, seg: 0,
      known: 'calculated', tempK: 1e+32, temp: '~10³² K',
      text: 'Ten-to-the-minus-forty-three seconds is the smallest time physics can name. Below it gravity and quantum mechanics have no common language, and no theory yet says what happened.',
      fact: 'The whole universe was smaller than a proton, and the four forces may have been one.' },
    { id: 'inflation', name: 'Inflation', ar: 'التضخم', date: '10⁻³⁶ → 10⁻³² s', short: '10⁻³⁶ s', t: 1e-34, u: 0.090, seg: 0,
      known: 'calculated', tempK: 1e+28, temp: '~10²⁸ K',
      text: 'In a sliver of a second the universe multiplies its size by at least 10²⁶. That is why it is so flat, so uniform, and yet has structure: quantum jitter was stretched into the seeds galaxies would later grow from.',
      fact: 'The mechanism is unknown. The evidence is the pattern in the cosmic microwave background.' },
    { id: 'particles', name: 'The particle soup', ar: 'حساء الجسيمات', date: '10⁻¹² → 1 s', short: '10⁻¹² – 1 s', t: 1e-6, u: 0.170, seg: 0,
      known: 'measured', tempK: 1e15, temp: '10¹⁵ → 10¹⁰ K',
      text: 'Quarks, gluons, electrons and their antimatter, hotter than any star. As it cools the forces separate and quarks lock into protons and neutrons; matter and antimatter annihilate almost completely.',
      fact: 'About one particle in a billion survived. That surplus is every atom you are made of.' },
    { id: 'nucleo', name: 'The first nuclei', ar: 'التخليق النووي', date: '3 → 20 minutes', short: '3 – 20 min', t: 180, u: 0.250, seg: 0,
      known: 'measured', tempK: 1000000000.0, temp: '10⁹ K',
      text: 'For about a quarter of an hour the universe is a working fusion reactor: protons and neutrons fuse into deuterium, helium-4 and a trace of lithium. Then expansion cools it below ignition and it stops for ever.',
      fact: 'The recipe is 75 % hydrogen and 25 % helium by mass — and that is what the oldest gas measures.' },
    { id: 'recomb', name: 'Recombination', ar: 'إعادة الاتحاد', date: '380,000 years', short: '380,000 yr', t: 1.198e13, u: 0.345, seg: 1,
      known: 'measured', z: 1100, tempK: 3000, temp: '3,000 K → 2.7255 K',
      text: 'At about 3,000 K electrons settle onto nuclei and the fog clears: light travels freely for the first time. That light is still arriving, stretched by expansion into microwaves — the oldest photograph there is.',
      fact: 'Redshift z ≈ 1100. The ripples in that photograph are the ancestors of every galaxy.' },
    { id: 'dark', name: 'The dark ages', ar: 'العصور المظلمة', date: '380,000 yr → ~150 Myr', short: '150 Myr', t: 3.15e15, u: 0.405, seg: 1,
      known: 'simulated', tempK: 60, temp: '60 K → 40 K',
      text: 'No stars, no galaxies, no light at all: hydrogen and helium falling slowly inward under gravity. The least observed stretch of cosmic history, and the one that decides where the first stars will appear.',
      fact: 'Nothing in this era has been seen yet. Radio telescopes are trying to hear it.' },
    { id: 'stars', name: 'The first stars', ar: 'أول النجوم', date: '~200 million years', short: '200 Myr', t: 6.3e15, u: 0.465, seg: 1,
      known: 'simulated', tempK: 40, temp: '40 K',
      text: 'The first stars are nothing like the Sun: hundreds of solar masses, blue-white, burning out in a few million years and collapsing into black holes. Their ultraviolet light starts to strip the hydrogen around them.',
      fact: 'Population III — hydrogen and helium only, with no metals at all, so we have never seen one.' },
    { id: 'galaxies', name: 'The first galaxies', ar: 'أول المجرات', date: '~400–550 million years', short: '500 Myr', t: 1.58e16, u: 0.525, seg: 1,
      known: 'measured', z: 10.6, tempK: 25, temp: '25 K',
      text: 'Gravity gathers the stars into the first galaxies, and the cosmic web becomes visible in outline: filaments, walls, voids. JWST has now photographed galaxies this early — small, bright, and already chemically strange.',
      fact: 'GN-z11 is seen 400 million years after the Big Bang, at redshift 10.6.' },
    { id: 'reion', name: 'Reionization ends', ar: 'نهاية إعادة التأين', date: '~1 billion years', short: '1 Gyr', t: 3.15e16, u: 0.585, seg: 1,
      known: 'measured', z: 6, tempK: 20, temp: '20 K',
      text: 'Enough starlight has flooded the universe to ionise the hydrogen between the galaxies. The fog lifts for the second time — this time because there are sources of light inside it.',
      fact: 'The last global phase change the universe has had.' },
    { id: 'milkyway', name: 'The Milky Way assembles', ar: 'درب التبانة', date: '~9 billion years', short: '9 Gyr', t: 2.84e17, u: 0.665, seg: 2,
      known: 'calculated', tempK: 15, temp: '15 K',
      text: 'Our galaxy is not built in one go. It is assembled from smaller galaxies over billions of years and is still eating them: the oldest of its stars formed 13.6 billion years ago, its disc is much younger.',
      fact: 'Gaia has dated the mergers that built the disc we live in.' },
    { id: 'solar', name: 'The Sun and the Earth', ar: 'الشمس والأرض', date: '4.57 billion years ago', short: '4.57 Gyr ago', t: 2.90e17, u: 0.725, seg: 2,
      known: 'measured', z: 0.43, tempK: 10, temp: '10 K',
      text: 'A cloud of gas enriched by two generations of dead stars collapses. The Sun ignites, the disc condenses into planets, and the Earth accretes out of collisions in about a hundred million years.',
      fact: '4.567 billion years, dated from meteorites to within a million years.' },
    { id: 'life', name: 'First life', ar: 'أول الحياة', date: '~3.7 billion years ago', short: '3.7 Gyr ago', t: 3.19e17, u: 0.785, seg: 2,
      known: 'calculated', tempK: 6, temp: '6 K',
      text: 'Single cells appear in the oceans within a few hundred million years of the Earth having liquid water. What they are and how they start is the largest open question on this timeline.',
      fact: 'Stromatolites 3.5 billion years old are the clearest evidence; some chemical traces are older.' },
    { id: 'oxygen', name: 'Oxygen in the air', ar: 'الأكسجين', date: '~2.4 billion years ago', short: '2.4 Gyr ago', t: 3.60e17, u: 0.845, seg: 2,
      known: 'measured', tempK: 4, temp: '4 K',
      text: 'Cyanobacteria learn to split water with sunlight and dump oxygen into the atmosphere. To the life that was already there it is poison — the largest extinction there had yet been; to everything after, it is the power supply.',
      fact: 'The Great Oxidation Event: the air goes from a trace of oxygen to a few per cent of it.' },
    { id: 'animals', name: 'Animals', ar: 'الحيوانات', date: '~540 million years ago', short: '540 Myr ago', t: 4.18e17, u: 0.905, seg: 2,
      known: 'measured', tempK: 3, temp: '3 K',
      text: 'In a geological instant, animals with eyes, shells and guts appear in the seas. The Cambrian explosion is not the origin of animals; it is the moment they begin leaving fossils.',
      fact: 'Every animal phylum alive today has its origin in this window.' },
    { id: 'now', name: 'Now', ar: 'الآن', date: '13.8 billion years', short: '13.8 Gyr', t: 4.35e17, u: 0.968, seg: 2,
      known: 'measured', tempK: 2.7255, temp: '2.7255 K',
      text: 'The observable universe is 93 billion light-years across and expanding faster every year, since dark energy took over about five billion years ago. Our species is 300,000 years old; every written record fits in the last 5,000.',
      fact: 'Homo sapiens: 0.002 % of cosmic time. All of written history: 0.00004 %.' }
  ];

  var T_NOW = 4.35e17;                    /* seconds: 13.8 Gyr */
  var LOG_MIN = -43, LOG_MAX = Math.log(T_NOW) / Math.LN10;

  /* plate 02 — where a station truly falls on a log axis, 0..1 */
  function logPos(t) { return (Math.log(t) / Math.LN10 - LOG_MIN) / (LOG_MAX - LOG_MIN); }
  /* plate 03 — the cosmic calendar: day 0 = 1 Jan, day 365 = now */
  function calendarDay(t) { return (t / T_NOW) * 365; }
  /* how much of cosmic time has passed at a station */
  function fraction(t) { return t / T_NOW; }

  /* ---------------------------------------------------------
     colour = the temperature of the universe at that moment,
     on a log scale from 2.7 K to 10³² K. It is the one piece of
     physics the corridor can show without saying a word: white
     hot, then yellow, then red, then nothing, then cold blue.
     --------------------------------------------------------- */
  function sup(n) {
    var map = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
    return String(n).split('').map(function (c) { return map[c] || c; }).join('');
  }

  var K_MIN = Math.log(2.7255) / Math.LN10, K_MAX = 32;
  /* a straight log ramp puts 10³²–10⁹ K in 81% of the track and 3000 K in
     the first 10%, so every ring would read the same. Warp it: cold stays
     cold, the recombination glow gets a fifth of the ramp to itself, and the
     furnace at the start gets the rest. */
  function heatU(k) {
    var f = (Math.log(k) / Math.LN10 - K_MIN) / (K_MAX - K_MIN);
    f = Math.max(0.001, Math.min(1, f));
    return Math.pow(f, 0.55);
  }
  function heat(k) {
    var u = heatU(k);
    /* blue when the universe is 2.7 K, ember red at recombination,
       gold through the first stars, blue-white once particles form,
       plain white at the Planck epoch */
    var stops = [
      [0.00, [96, 143, 205]],
      [0.20, [131, 150, 179]],
      [0.26, [203, 92, 64]],
      [0.36, [245, 168, 92]],
      [0.52, [250, 232, 196]],
      [0.70, [224, 238, 255]],
      [1.00, [255, 255, 255]]
    ];
    var a = stops[0], b = stops[stops.length - 1], i;
    for (i = 0; i < stops.length - 1; i++) {
      if (u >= stops[i][0] && u <= stops[i + 1][0]) { a = stops[i]; b = stops[i + 1]; break; }
    }
    var f = (u - a[0]) / ((b[0] - a[0]) || 1);
    return [
      Math.round(a[1][0] + (b[1][0] - a[1][0]) * f),
      Math.round(a[1][1] + (b[1][1] - a[1][1]) * f),
      Math.round(a[1][2] + (b[1][2] - a[1][2]) * f)
    ];
  }
  function heatCSS(k, a) { var c = heat(k); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }

  /* the time at any point in the corridor, interpolated in log time
     between the stations either side of it — so the readout keeps
     moving while the camera flies, instead of snapping */
  function timeAt(u) {
    var i;
    if (u <= STATIONS[0].u) return STATIONS[0].t;
    for (i = 1; i < STATIONS.length; i++) {
      if (u <= STATIONS[i].u) {
        var a = STATIONS[i - 1], b = STATIONS[i];
        var f = (u - a.u) / (b.u - a.u);
        var la = Math.log(a.t) / Math.LN10, lb = Math.log(b.t) / Math.LN10;
        return Math.pow(10, la + (lb - la) * f);
      }
    }
    return T_NOW;
  }

  /* 3.2e14 s is not a number a reader can use */
  function ageText(t) {
    if (t < 1e-3) return '10' + sup(Math.round(Math.log(t) / Math.LN10)) + ' s';
    if (t < 1) return (t * 1000).toFixed(1) + ' ms';
    if (t < 120) return t.toFixed(t < 10 ? 1 : 0) + ' s';
    if (t < 7200) return (t / 60).toFixed(0) + ' min';
    if (t < 3.15e7) return (t / 86400).toFixed(0) + ' days';
    var yr = t / 3.1557e7;
    /* a year and a half is not "0.0 kyr", which is what this used to print */
    if (yr < 10) return yr.toFixed(1) + ' yr';
    if (yr < 1e6) return (yr / 1000).toFixed(yr < 1e4 ? 1 : 0) + ' kyr';
    if (yr < 1e9) return (yr / 1e6).toFixed(yr < 1e8 ? 0 : 0) + ' Myr';
    return (yr / 1e9).toFixed(yr < 1e10 ? 2 : 1) + ' Gyr';
  }

  var state = {
    u: 0.0, sel: 'planck', yaw: 0.26, pitch: 0.14, playing: false, t0: 0,
    /* the cinematic layer: how fast the camera is travelling, how far it is
       banking into the turn, and which rings were flown through just now */
    speed: 0, roll: 0, pulses: {}, yawBase: null, pitchBase: null, hover: null
  };

  /* ---------------------------------------------------------
     01 · the corridor (3D)
     ---------------------------------------------------------
     World: the corridor runs from z = 0 (Big Bang) to z = -LEN
     (now), with rings of radius R(u) around the axis. The camera
     sits on the axis at z = -u*LEN + BACK, looks down -z, and
     yaw/pitch rotate the world about it. Projection is the usual
     pinhole: x' = f * X / Z.
     --------------------------------------------------------- */
  var LEN = 18.2;

  /* a look-at camera, so the corridor is seen from beside it rather than
     straight down its throat — otherwise fifteen rings draw as a bullseye */
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dotv(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }
  function norm(a) {
    var l = Math.sqrt(dotv(a, a)) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  }

  /* the camera can be in flight: state.u is where the reader *is*, fly.u is
     where the camera has got to. Everything else keys off state.u, so the
     numbers on the page never move during a transition. */
  var fly = null;
  function camU() { return fly ? fly.u : state.u; }
  function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function flyTo(u, from) {
    if (typeof from !== 'number') from = camU();
    if (REDUCED || typeof requestAnimationFrame !== 'function') { fly = null; return; }
    var d = Math.abs(u - from);
    fly = null;
    if (d < 0.004) return;
    fly = { from: from, to: u, u: from, t0: performance.now(), dur: Math.min(1250, 260 + d * 2200) };
    requestAnimationFrame(flyStep);
  }
  function flyStep() {
    if (!fly) return;
    var t = (performance.now() - fly.t0) / fly.dur;
    if (!isFinite(t) || t >= 1) { fly = null; drawAll(); return; }
    fly.u = fly.from + (fly.to - fly.from) * easeInOut(Math.max(0, t));
    drawAll();
    requestAnimationFrame(flyStep);
  }

  function camera() {
    var cz = camU() * LEN;
    var th = state.yaw;
    var hgt = 0.55 + state.pitch * 3.4;
    var rho = 2.7;
    var pos = [Math.cos(th) * rho, hgt, cz - 4.1];
    var tgt = [0, 0.05, cz + 4.4];
    var f = norm(sub(tgt, pos));
    var r = norm(cross(f, [0, 1, 0]));
    var u = cross(r, f);
    /* banking: rotate the two screen axes about the view direction, so the
       corridor tips as the tour turns — the one cue that separates a camera
       flying down a corridor from a corridor rotating in front of a camera */
    var roll = state.roll || 0;
    if (roll) {
      var cc = Math.cos(roll), ss = Math.sin(roll);
      var r0 = r, u0 = u;
      r = [r0[0] * cc + u0[0] * ss, r0[1] * cc + u0[1] * ss, r0[2] * cc + u0[2] * ss];
      u = [u0[0] * cc - r0[0] * ss, u0[1] * cc - r0[1] * ss, u0[2] * cc - r0[2] * ss];
    }
    return { pos: pos, f: f, r: r, u: u };
  }

  function project(p, cam, w, h, focal) {
    var v = sub(p, cam.pos);
    var z = dotv(v, cam.f);
    if (z <= 0.3) return null;
    var s = focal / z;
    return { x: w * 0.5 + dotv(v, cam.r) * s, y: h * 0.54 - dotv(v, cam.u) * s, z: z, s: s };
  }

  var DUST = (function () {
    var r = rand(20261117), a = [], i;
    for (i = 0; i < 430; i++) {
      var ang = r() * 6.2832;
      var rad = 0.35 + Math.pow(r(), 0.62) * 2.55;
      a.push({ x: Math.cos(ang) * rad, y: Math.sin(ang) * rad * 0.85, z: r() * (LEN + 1.2), b: r(), s: r() });
    }
    return a;
  })();

  function ringRadius(u) { return 0.40 + 0.44 * Math.pow(u, 0.6); }

  function ringPoints(u, cam, w, h, focal, segs) {
    var R = ringRadius(u), z = u * LEN, pts = [], ok = true, i, a;
    for (i = 0; i <= segs; i++) {
      a = (i / segs) * 6.2832;
      var p = project([Math.cos(a) * R, Math.sin(a) * R, z], cam, w, h, focal);
      if (!p) { ok = false; break; }
      pts.push(p);
    }
    return ok ? pts : null;
  }

  function plateCorridor(cv) {
    var box = fit(cv); if (!box) return;
    var ctx = box.ctx, w = box.w, h = box.h;
    var speed = state.speed || 0;
    /* the lens opens as the camera accelerates: at speed the tunnel widens and
       the rings sweep past the edges instead of sliding politely by */
    var focal = Math.min(w * 0.62, h * 1.42) * (1 - 0.13 * speed);
    var cam = camera();

    /* ground */
    var bg = ctx.createRadialGradient(w * 0.5, h * 0.52, 0, w * 0.5, h * 0.52, Math.max(w, h) * 0.75);
    bg.addColorStop(0, 'rgba(12,18,32,.95)');
    bg.addColorStop(1, 'rgba(5,7,15,1)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    /* the dust field: depth-sorted, no shadow, no sprite */
    var i, p, list = [];
    for (i = 0; i < DUST.length; i++) {
      p = project([DUST[i].x, DUST[i].y, DUST[i].z], cam, w, h, focal);
      if (p && p.z < 16) list.push({ p: p, d: DUST[i] });
    }
    list.sort(function (a, b) { return b.p.z - a.p.z; });
    /* the focus of expansion: every particle that moves, moves away from the
       point the camera is heading for, so one projection of that point turns
       the dust field into streaks for the cost of one division each */
    var vp = speed > 0.06 ? project([0, 0, (camU() + 0.55) * LEN], cam, w, h, focal) : null;
    for (i = 0; i < list.length; i++) {
      p = list[i].p;
      var fade = Math.max(0, Math.min(1, 1.35 - p.z / 13));
      var size = Math.max(0.35, Math.min(2.1, 26 / p.z) * (0.4 + list[i].d.s));
      if (p.x < -20 || p.x > w + 20 || p.y < -20 || p.y > h + 20) continue;
      var tint = list[i].d.b > 0.86 ? '233,107,66' : '246,245,236';
      var alpha = (0.05 + fade * 0.42).toFixed(3);
      if (vp) {
        var sx = p.x - vp.x, sy = p.y - vp.y, sl = Math.sqrt(sx * sx + sy * sy) || 1;
        var len = Math.min(26, (22 / p.z) * (0.5 + list[i].d.s)) * speed * 2.4;
        hairline(ctx, p.x, p.y, p.x + (sx / sl) * len, p.y + (sy / sl) * len,
          'rgba(' + tint + ',' + alpha + ')', 1);
        /* the head of the streak stays a dot: at speed the field must still
           read as dust, not as a wireframe of the direction of travel */
        ctx.fillStyle = 'rgba(' + tint + ',' + alpha + ')';
        ctx.fillRect(p.x - size / 2, p.y - size / 2, size, size);
      } else {
        ctx.fillStyle = 'rgba(' + tint + ',' + alpha + ')';
        ctx.fillRect(p.x, p.y, size, size);
      }
    }

    /* the two rails, so the corridor reads as a place */
    var railY = [1, -1], r, station, prev = null;
    for (r = 0; r < 2; r++) {
      prev = null;
      for (i = 0; i <= 140; i++) {
        var u = i / 140 * 1.04 - 0.02;
        var R = ringRadius(Math.max(0, Math.min(1, u)));
        p = project([0, railY[r] * R, u * LEN], cam, w, h, focal);
        if (!p) { prev = null; continue; }
        if (prev) hairline(ctx, prev.x, prev.y, p.x, p.y, 'rgba(246,245,236,.10)', 1);
        prev = p;
      }
    }

    /* segment breaks: two close rings where the scale changes */
    [0.300, 0.620].forEach(function (u) {
      var pts = ringPoints(u, cam, w, h, focal, 48);
      if (!pts) return;
      ctx.save();
      ctx.setLineDash([3, 4]);
      ctx.strokeStyle = 'rgba(233,107,66,.34)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      pts.forEach(function (q, k) { k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); });
      ctx.stroke();
      ctx.restore();
    });

    /* the cosmic microwave background was a fog for the 380,000 years before
       recombination and again for the half-billion after the first stars: draw
       that stretch as haze, so the corridor has weather as well as places */
    for (var hz = 0; hz < 26; hz++) {
      var hu = 0.345 + (hz / 25) * 0.25;
      var hp = ringPoints(hu, cam, w, h, focal, 30);
      if (!hp) continue;
      ctx.save();
      ctx.strokeStyle = 'rgba(150,178,214,' + (0.05 + 0.05 * Math.sin(hz * 0.9)).toFixed(3) + ')';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      hp.forEach(function (q, k) { k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); });
      ctx.stroke();
      ctx.restore();
    }

    /* stations, far to near */
    var drawable = [];
    STATIONS.forEach(function (s, k) {
      var z = s.u * LEN;
      var centre = project([0, 0, z], cam, w, h, focal);
      var pts = centre && centre.z < 13.5 ? ringPoints(s.u, cam, w, h, focal, 54) : null;
      if (!centre) return;
      drawable.push({ s: s, k: k, centre: centre, pts: pts });
    });
    drawable.sort(function (a, b) { return b.centre.z - a.centre.z; });

    drawable.forEach(function (d) {
      var s = d.s, isSel = state.sel === s.id, isHover = state.hover === s.id;
      var near = Math.max(0, Math.min(1, 1.25 - d.centre.z / 9));
      /* hot rings also read brighter, not just warmer: the same ramp drives
         hue and weight, so the furnace is the brightest thing on the plate */
      var a = isSel ? 0.95 : Math.min(0.94, (0.24 + near * 0.5) * (0.85 + 0.5 * heatU(s.tempK)) * (isHover ? 1.7 : 1));
      a = a.toFixed(3);
      if (!d.pts) {
        dot(ctx, d.centre.x, d.centre.y, isSel ? 3.4 : 2, isSel ? W.orange : heatCSS(s.tempK, 0.8));
        if (isSel) glow(ctx, d.centre.x, d.centre.y, 30, '233,107,66', 0.3);
        return;
      }
      ctx.save();
      ctx.strokeStyle = isSel ? 'rgba(233,107,66,' + a + ')' : isHover ? 'rgba(246,245,236,' + a + ')' : heatCSS(s.tempK, a);
      ctx.globalAlpha = 1;
      ctx.lineWidth = isSel ? 1.7 : isHover ? 1.5 : 1;
      ctx.beginPath();
      d.pts.forEach(function (q, k) { k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); });
      ctx.stroke();
      ctx.restore();

      /* the marker on the upper rail */
      var top = d.pts[Math.round(d.pts.length * 0.25)] || d.centre;
      if (isSel) {
        glow(ctx, d.centre.x, d.centre.y, Math.min(70, 26 * d.centre.s * 0.5), '233,107,66', 0.30);
        dot(ctx, d.centre.x, d.centre.y, 3.4, W.orange);
      } else {
        dot(ctx, top.x, top.y, 1.9, heatCSS(s.tempK, 0.85));
      }
    });

    /* the axis itself: a spine through the ring centres, which is the
       strongest depth cue on the plate and the thing the eye follows */
    var spine = [];
    for (i = 0; i <= 120; i++) {
      var su = (i / 120) * 1.02 - 0.01;
      var sp = project([0, 0, su * LEN], cam, w, h, focal);
      if (sp) spine.push(sp);
    }
    if (spine.length > 1) {
      var grad = ctx.createLinearGradient(spine[0].x, spine[0].y, spine[spine.length - 1].x, spine[spine.length - 1].y);
      grad.addColorStop(0, 'rgba(233,107,66,.40)');
      grad.addColorStop(0.45, 'rgba(246,245,236,.16)');
      grad.addColorStop(1, 'rgba(246,245,236,.04)');
      ctx.save();
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      spine.forEach(function (q, k) { k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); });
      ctx.stroke();
      ctx.restore();
    }

    /* rings flown through in the last three quarters of a second flash white
       and bloom — the tour marks its own arrivals instead of printing them */
    var nowT = performance.now();
    Object.keys(state.pulses).forEach(function (id) {
      var t0 = state.pulses[id];
      var age = (nowT - t0) / 760;
      if (!(age >= 0 && age <= 1)) { delete state.pulses[id]; return; }
      var st = null;
      for (var q = 0; q < STATIONS.length; q++) if (STATIONS[q].id === id) st = STATIONS[q];
      if (!st) return;
      var pc = project([0, 0, st.u * LEN], cam, w, h, focal);
      if (!pc) return;
      var pts = ringPoints(st.u, cam, w, h, focal, 54);
      if (pts) {
        ctx.save();
        ctx.strokeStyle = 'rgba(246,245,236,' + ((1 - age) * 0.62).toFixed(3) + ')';
        ctx.lineWidth = 1 + (1 - age) * 1.8;
        ctx.beginPath();
        pts.forEach(function (q2, k) { k ? ctx.lineTo(q2.x, q2.y) : ctx.moveTo(q2.x, q2.y); });
        ctx.stroke();
        ctx.restore();
      }
      glow(ctx, pc.x, pc.y, Math.min(120, 40 * pc.s * (0.4 + age)), '246,245,236', (1 - age) * 0.16);
    });

    /* the vignette: the corners go before the middle, which is what makes a
       flat canvas read as a lens rather than as a poster */
    var vg = ctx.createRadialGradient(w * 0.5, h * 0.52, Math.min(w, h) * 0.30,
      w * 0.5, h * 0.52, Math.max(w, h) * 0.80);
    vg.addColorStop(0, 'rgba(3,5,11,0)');
    vg.addColorStop(0.70, 'rgba(3,5,11,.12)');
    vg.addColorStop(1, 'rgba(3,5,11,.46)');
    ctx.save();
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();

    /* labels live in a gutter at the right, in one manifest with a date
       column, each on a leader line — floating them over the rings reads as
       noise at this density */
    var narrowC = w < 640;
    var cands = narrowC ? [] : drawable.filter(function (d) { return d.centre.z < 27; });
    cands.sort(function (a, b) { return a.centre.y - b.centre.y; });
    var gx = w - 16, minY = 76, maxY = h - 84;
    var gap = cands.length > 11 ? 21 : 26;
    var ys = cands.map(function (d) { return Math.max(minY, Math.min(maxY, d.centre.y)); });
    for (i = 1; i < ys.length; i++) if (ys[i] - ys[i - 1] < gap) ys[i] = ys[i - 1] + gap;
    for (i = ys.length - 1; i >= 0; i--) {
      if (ys[i] > maxY) ys[i] = maxY;
      if (i < ys.length - 1 && ys[i + 1] - ys[i] < gap) ys[i] = ys[i + 1] - gap;
    }
    var DATE_COL = 104;
    cands.forEach(function (d, k) {
      var isSel = state.sel === d.s.id;
      var y = ys[k], fade = Math.max(0.32, Math.min(1, 1.6 - d.centre.z / 12));
      label(ctx, String(d.k + 1).padStart(2, '0') + '  ' + d.s.name.toUpperCase(), gx - DATE_COL, y,
        { color: isSel ? W.cream : 'rgba(246,245,236,' + (fade * 0.82).toFixed(2) + ')', size: 7.9, align: 'right', track: .6 });
      label(ctx, d.s.short || d.s.date, gx, y,
        { color: isSel ? W.orange : 'rgba(246,245,236,' + (fade * 0.52).toFixed(2) + ')', size: 7.4, align: 'right' });
      var lx = gx - DATE_COL - 12;
      hairline(ctx, lx, y, d.centre.x + 3, d.centre.y, isSel ? 'rgba(233,107,66,.45)' : 'rgba(246,245,236,.12)');
      dot(ctx, d.centre.x, d.centre.y, isSel ? 3.2 : 1.6, isSel ? W.orange : heatCSS(d.s.tempK, 0.8));
    });

    /* both ends of the axis, so the direction is never a guess */
    var farEnd = project([0, ringRadius(1) * 1.22, LEN], cam, w, h, focal);
    if (farEnd && farEnd.x > 20 && farEnd.x < w - 20 && farEnd.y > 60 && farEnd.y < h - 90) {
      label(ctx, 'NOW', farEnd.x, farEnd.y - 4, { color: 'rgba(246,245,236,.55)', size: 7.4, align: 'center', track: 1.4 });
      label(ctx, '13.8 Gyr', farEnd.x, farEnd.y + 7, { color: 'rgba(246,245,236,.32)', size: 6.8, align: 'center' });
    }

    /* HUD — top left, top right, bottom segment bar */
    label(ctx, 'DEEP TIME', 14, 16, { color: W.creamDim, size: 8, track: 2.4 });
    label(ctx, narrowC ? '15 stations · three segments' : '15 stations · log time, three segments', 14, 29,
      { color: 'rgba(246,245,236,.42)', size: 7.4, track: .7 });

    var cur = nearestStation(state.u);
    var live = timeAt(state.u);
    label(ctx, narrowC ? ageText(live) : ageText(live) + ' AFTER THE BIG BANG', w - 14, 18,
      { color: W.orange, size: narrowC ? 9 : 10.5, align: 'right', track: .4 });
    label(ctx, String(cur.n).padStart(2, '0') + ' / 15 · ' + cur.name.toUpperCase(), w - 14, 31,
      { color: 'rgba(246,245,236,.55)', size: 7.4, align: 'right', track: .9 });
    /* colour is the temperature, and that is worth saying once */
    var hot = heat(1e32), cold = heat(2.7255);
    var kx = 14, ky = h - 68;
    var kg = ctx.createLinearGradient(kx, 0, kx + 92, 0);
    kg.addColorStop(0, 'rgb(' + hot.join(',') + ')');
    kg.addColorStop(0.30, 'rgb(' + heat(1e9).join(',') + ')');
    kg.addColorStop(0.62, 'rgb(' + heat(3000).join(',') + ')');
    kg.addColorStop(1, 'rgb(' + cold.join(',') + ')');
    ctx.save();
    ctx.fillStyle = kg;
    ctx.fillRect(kx, ky, 92, 3);
    ctx.restore();
    hairline(ctx, kx, ky - 2, kx, ky + 5, 'rgba(246,245,236,.35)');
    hairline(ctx, kx + 92, ky - 2, kx + 92, ky + 5, 'rgba(246,245,236,.35)');
    label(ctx, '10³² K', kx, ky - 7, { color: 'rgba(246,245,236,.55)', size: 6.6 });
    label(ctx, '2.7 K', kx + 92, ky - 7, { color: 'rgba(246,245,236,.55)', size: 6.6, align: 'right' });
    label(ctx, 'COLOUR = TEMPERATURE THEN', kx, ky + 9, { color: 'rgba(246,245,236,.42)', size: 6.4, track: .6 });

    /* the corridor's own scale bar: three brackets along the bottom */
    var bx0 = 14, bx1 = w - 14, by = h - 42;
    SEGMENTS.forEach(function (sg) {
      var x0 = bx0 + (bx1 - bx0) * sg.from, x1 = bx0 + (bx1 - bx0) * sg.to;
      hairline(ctx, x0 + 2, by, x1 - 2, by, 'rgba(246,245,236,.22)');
      hairline(ctx, x0 + 2, by, x0 + 2, by + 3, 'rgba(246,245,236,.22)');
      hairline(ctx, x1 - 2, by, x1 - 2, by + 3, 'rgba(246,245,236,.22)');
      var live = state.u >= sg.from && state.u <= sg.to;
      if (!narrowC) {
        label(ctx, sg.name.toUpperCase(), (x0 + x1) / 2, by + 12,
          { color: live ? W.cream : 'rgba(246,245,236,.34)', size: 6.8, align: 'center', track: .8 });
        label(ctx, sg.span, (x0 + x1) / 2, by + 21,
          { color: live ? 'rgba(246,245,236,.55)' : 'rgba(246,245,236,.26)', size: 6.4, align: 'center' });
      } else if (live) {
        label(ctx, sg.name.toUpperCase() + ' · ' + sg.span, w / 2, by + 14,
          { color: W.cream, size: 6.6, align: 'center', track: .6 });
      }
    });
    /* where the camera actually is, on the bar itself — the scrubber is below
       the plate, and the plate should not need it to answer "how far along" */
    var headX = bx0 + (bx1 - bx0) * Math.max(0, Math.min(1, state.u));
    ctx.save();
    ctx.fillStyle = W.orange;
    ctx.beginPath();
    ctx.moveTo(headX, by - 7);
    ctx.lineTo(headX - 3.6, by - 1.5);
    ctx.lineTo(headX + 3.6, by - 1.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    /* while the tour runs, the plate says what it is passing — the panel does
       the same thing, but the panel is a scroll away in full screen */
    if (state.playing) {
      var passing = STATIONS[cur.n - 1];
      label(ctx, 'PASSING · ' + passing.name.toUpperCase(), narrowC ? bx1 : 14, 44, {
        color: 'rgba(233,107,66,.95)', size: 7.6, align: narrowC ? 'right' : 'left', track: 1.2
      });
    }

    label(ctx, narrowC ? 'drag to orbit' : 'drag to orbit · scroll to fly · click a ring', 14, h - 8,
      { color: 'rgba(246,245,236,.30)', size: 6.6, track: .5 });
  }

  function nearestStation(u) {
    var best = 0, d = 9;
    for (var i = 0; i < STATIONS.length; i++) {
      var dd = Math.abs(STATIONS[i].u - u);
      if (dd < d) { d = dd; best = i; }
    }
    var s = STATIONS[best];
    return { id: s.id, date: s.date, name: s.name, n: best + 1, index: best };
  }

  /* ---------------------------------------------------------
     02 · the true ruler — one log axis, 60.6 decades
     --------------------------------------------------------- */
  function plateRuler(cv) {
    var box = fit(cv); if (!box) return;
    var ctx = box.ctx, w = box.w, h = box.h;
    var x0 = 46, x1 = w - 18;

    label(ctx, 'ONE LOG AXIS — 60.6 DECADES, TO SCALE', 12, 15, { color: W.creamDim, size: 8, track: 1.6 });
    label(ctx, 'every tenfold of time is the same distance here. this is where the fifteen stations really fall.',
      12, 28, { color: 'rgba(246,245,236,.40)', size: 7.2 });

    /* ---------------------------------------------------------------
       the honest log axis, 10⁻⁴³ s to 13.8 Gyr
       --------------------------------------------------------------- */
    var yb = 84;
    hairline(ctx, x0, yb, x1, yb, 'rgba(246,245,236,.32)', 1.2);
    for (var dec = -40; dec <= 15; dec += 5) {
      var x = x0 + (x1 - x0) * ((dec - LOG_MIN) / (LOG_MAX - LOG_MIN));
      hairline(ctx, x, yb - 4, x, yb + 4, 'rgba(246,245,236,.20)');
      label(ctx, '10' + sup(dec) + ' s', x, yb + 14, { color: 'rgba(246,245,236,.32)', size: 6.4, align: 'center' });
    }

    STATIONS.forEach(function (st, i2) {
      var x2 = x0 + (x1 - x0) * logPos(st.t);
      var isSel = state.sel === st.id;
      var early = logPos(st.t) < 0.90;
      hairline(ctx, x2, yb - (early ? 22 : 10), x2, yb + 4, isSel ? W.orange : 'rgba(246,245,236,.45)', isSel ? 1.7 : 1);
      if (early) {
        var al = x2 < 62 ? 'left' : x2 > w - 62 ? 'right' : 'center';
        label(ctx, String(i2 + 1), x2, yb - 29, { color: isSel ? W.orange : 'rgba(246,245,236,.62)', size: 7, align: al });
        label(ctx, st.short || st.date, x2, yb - 40, {
          color: isSel ? W.orange : 'rgba(246,245,236,.40)', size: 6.3, align: al
        });
      }
    });

    /* the cluster: 4 % of the ruler, and it holds ten of the fifteen */
    var cx0 = x0 + (x1 - x0) * logPos(1.198e13);
    ctx.save();
    ctx.setLineDash([2, 3]);
    ctx.strokeStyle = 'rgba(233,107,66,.55)';
    ctx.strokeRect(cx0, yb - 10, x1 - cx0, 16);
    ctx.restore();
    label(ctx, '6 → 15 · 4 % of this ruler', x1, yb + 34, {
      color: 'rgba(233,107,66,.85)', size: 6.8, align: 'right', track: .7
    });

    /* ---------------------------------------------------------------
       and here is what is inside the bracket, as a list — a fan of
       leader lines at this density is a drawing of spaghetti
       --------------------------------------------------------------- */
    var t0 = 138, colW = (w - 24) / 3, rowH = 17;
    label(ctx, 'INSIDE THE BRACKET', 12, t0 - 12, {
      color: 'rgba(246,245,236,.55)', size: 7, track: 1.3
    });
    var inside = STATIONS.filter(function (st) { return logPos(st.t) >= 0.90; });
    var rows = Math.ceil(inside.length / 3);
    inside.forEach(function (st, i3) {
      var k = STATIONS.indexOf(st) + 1;
      var col = Math.floor(i3 / rows), row = i3 % rows;
      var bx = 12 + col * colW, by = t0 + row * rowH;
      var isSel = state.sel === st.id;
      label(ctx, String(k).padStart(2, '0') + '  ' + st.name.toUpperCase(), bx, by,
        { color: isSel ? W.orange : 'rgba(246,245,236,.66)', size: 6.9, track: .2 });
      label(ctx, st.short || st.date, bx + colW - 24, by,
        { color: isSel ? W.orange : 'rgba(246,245,236,.36)', size: 6.6, align: 'right' });
    });

    /* ---------------------------------------------------------------
       the same fifteen on a linear axis
       --------------------------------------------------------------- */
    var ly = h - 52;
    label(ctx, 'THE SAME FIFTEEN ON A LINEAR AXIS', 12, ly - 20,
      { color: 'rgba(246,245,236,.55)', size: 7, track: 1.2 });
    hairline(ctx, x0, ly, x1, ly, 'rgba(246,245,236,.22)');
    var pile = 0;
    STATIONS.forEach(function (st) {
      var x4 = x0 + (x1 - x0) * (st.t / T_NOW);
      if (x4 - x0 < 4) { pile++; return; }
      dot(ctx, x4, ly, 2.6, 'rgba(246,245,236,.72)');
    });
    ctx.save();
    ctx.fillStyle = 'rgba(233,107,66,.9)';
    ctx.fillRect(x0 - 2, ly - 5, 5, 10);
    ctx.restore();
    label(ctx, pile + ' of 15 stations vanish inside the first 4 px · the first second is 2×10⁻¹⁸ of this bar',
      x0 + 10, ly + 17, { color: W.orange, size: 6.8 });
    label(ctx, 'this is why plate 01 has three segments instead of one ruler',
      x1, ly + 17, { color: 'rgba(246,245,236,.34)', size: 6.6, align: 'right' });
    label(ctx, 'NOW', x1, ly - 9, { color: 'rgba(246,245,236,.5)', size: 6.4, align: 'right' });
  }

  /* ---------------------------------------------------------
     03 · the cosmic calendar — 13.8 Gyr as one year
     --------------------------------------------------------- */
  var MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  var MDAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  function calDate(day) {
    if (day >= 365) return '31 DEC, 24:00';
    var d = Math.max(0, day), m = 0;
    while (m < 11 && d >= MDAYS[m]) { d -= MDAYS[m]; m++; }
    return Math.floor(d + 1) + ' ' + MONTHS[m];
  }

  function plateCalendar(cv) {
    var box = fit(cv); if (!box) return;
    var ctx = box.ctx, w = box.w, h = box.h;
    var x0 = 46, x1 = w - 18;

    label(ctx, 'THE COSMIC CALENDAR — 13.8 BILLION YEARS AS ONE YEAR', 12, 15,
      { color: W.creamDim, size: 8, track: 1.6 });
    label(ctx, '1 January, midnight = the Big Bang · 31 December, midnight = now · one day is 37.8 million years',
      12, 28, { color: 'rgba(246,245,236,.40)', size: 7.2 });

    /* the year */
    var yb = 66;
    hairline(ctx, x0, yb, x1, yb, 'rgba(246,245,236,.34)', 1.2);
    var acc = 0, i;
    for (i = 0; i < 12; i++) {
      var ax = x0 + (x1 - x0) * (acc / 365), bx = x0 + (x1 - x0) * ((acc + MDAYS[i]) / 365);
      hairline(ctx, ax, yb - 4, ax, yb + 4, 'rgba(246,245,236,.24)');
      label(ctx, MONTHS[i], (ax + bx) / 2, yb + 15, { color: 'rgba(246,245,236,.45)', size: 6.6, align: 'center' });
      acc += MDAYS[i];
    }
    /* the mid-year stations, above the year */
    ['milkyway', 'solar', 'life', 'oxygen', 'animals'].forEach(function (id) {
      var st = STATIONS.filter(function (q) { return q.id === id; })[0];
      var k = STATIONS.indexOf(st) + 1;
      var x = x0 + (x1 - x0) * (calendarDay(st.t) / 365);
      var isSel = state.sel === st.id;
      dot(ctx, x, yb, isSel ? 4 : 2.6, isSel ? W.orange : 'rgba(246,245,236,.75)');
      label(ctx, String(k), Math.min(x, x1 - 6), yb - 13, {
        color: isSel ? W.orange : 'rgba(246,245,236,.55)', size: 6.4, align: x > x1 - 20 ? 'right' : 'center'
      });
    });
    /* January: the first nine all live in the first month */
    var janX = x0 + (x1 - x0) * (31 / 365);
    ctx.save();
    ctx.setLineDash([2, 3]);
    ctx.strokeStyle = 'rgba(233,107,66,.5)';
    ctx.strokeRect(x0, yb - 22, janX - x0, 30);
    ctx.restore();
    label(ctx, '01 → 09 are inside these 31 days', janX + 6, yb - 16,
      { color: 'rgba(233,107,66,.8)', size: 6.6 });

    /* ---------------------------------------------------------------
       January, magnified
       --------------------------------------------------------------- */
    var jy = 128, jx0 = 46, jx1 = Math.min(w - 380, 700);
    label(ctx, 'JANUARY, MAGNIFIED ×12', 12, jy - 36, { color: 'rgba(246,245,236,.55)', size: 7, track: 1.2 });
    hairline(ctx, jx0, jy, jx1, jy, 'rgba(246,245,236,.26)');
    for (i = 1; i <= 31; i += 5) {
      var dx = jx0 + (jx1 - jx0) * ((i - 1) / 30);
      hairline(ctx, dx, jy - 3, dx, jy + 3, 'rgba(246,245,236,.18)');
      label(ctx, String(i), dx, jy + 13, { color: 'rgba(246,245,236,.30)', size: 6.2, align: 'center' });
    }
    /* 06–09 spread across the month; their labels sit in a keyed row below,
       evenly spaced, each on its own leader line — at 30 days wide the four
       labels are within 60 px of each other and will never fit at the dots */
    var janIds = ['dark', 'stars', 'galaxies', 'reion'];
    janIds.forEach(function (id, n) {
      var st = STATIONS.filter(function (q) { return q.id === id; })[0];
      var k = STATIONS.indexOf(st) + 1;
      var d = calendarDay(st.t);
      var x = jx0 + (jx1 - jx0) * (d / 30);
      var isSel = state.sel === st.id;
      dot(ctx, x, jy, isSel ? 4 : 2.8, isSel ? W.orange : 'rgba(246,245,236,.8)');
      var lx2 = jx0 + 26 + n * ((jx1 - jx0 - 60) / 3);
      hairline(ctx, x, jy + 5, lx2, jy + 24, 'rgba(246,245,236,.16)');
      label(ctx, String(k) + ' · ' + st.name.toUpperCase(), lx2, jy + 34, {
        color: isSel ? W.orange : 'rgba(246,245,236,.62)', size: 6.4, align: 'center'
      });
      label(ctx, 'day ' + d.toFixed(1), lx2, jy + 44,
        { color: 'rgba(246,245,236,.30)', size: 6, align: 'center' });
    });
    /* the first second, on a calendar of 31 days */
    ctx.save();
    ctx.fillStyle = W.orange;
    ctx.fillRect(jx0 - 2, jy - 5, 4, 10);
    ctx.restore();
    label(ctx, '01 → 05 · the whole first second, still one pixel wide here', jx0 + 10, jy - 22,
      { color: 'rgba(233,107,66,.9)', size: 6.4 });

    /* ---------------------------------------------------------------
       the middle of the year, as a list — 11 to 14 are days apart
       --------------------------------------------------------------- */
    var lx0 = jx1 + 40, ly0 = jy - 26;
    label(ctx, 'THE REST OF THE YEAR', lx0, ly0, { color: 'rgba(246,245,236,.55)', size: 7, track: 1.2 });
    ['solar', 'life', 'oxygen', 'animals', 'now'].forEach(function (id, n) {
      var st = STATIONS.filter(function (q) { return q.id === id; })[0];
      var k = STATIONS.indexOf(st) + 1;
      var isSel = state.sel === st.id;
      var y = ly0 + 20 + n * 20;
      label(ctx, String(k) + '  ' + st.name.toUpperCase(), lx0, y,
        { color: isSel ? W.orange : 'rgba(246,245,236,.66)', size: 6.9 });
      label(ctx, calDate(calendarDay(st.t)), lx0 + (w - 18 - lx0), y,
        { color: isSel ? W.orange : 'rgba(246,245,236,.40)', size: 6.6, align: 'right' });
    });

    /* ---------------------------------------------------------------
       31 December, last thirty seconds
       --------------------------------------------------------------- */
    var sy = h - 40, sx0 = 46, sx1 = w - 18;
    label(ctx, 'THE LAST THIRTY SECONDS OF 31 DECEMBER', 12, sy - 34,
      { color: 'rgba(246,245,236,.55)', size: 7, track: 1.2 });
    label(ctx, 'one calendar second is 437 years, so this bar holds every city, every book and every war',
      sx1, sy - 12, { color: W.orange, size: 6.6, align: 'right' });
    hairline(ctx, sx0, sy, sx1, sy, 'rgba(246,245,236,.24)');
    [[-30, '30 s', 'the first farms'], [-11.9, '12 s', 'writing'],
     [-4.6, '4.6 s', 'Rome'], [-1.3, '1.3 s', 'printing'], [0, 'now', 'you are here']].forEach(function (e, n) {
      var x = sx1 - (sx1 - sx0) * (-e[0] / 30);
      var isLast = n === 4;
      hairline(ctx, x, sy - 4, x, sy + 4, isLast ? W.orange : 'rgba(246,245,236,.34)');
      var al3 = isLast ? 'right' : 'center';
      label(ctx, e[1], x, sy + 14, { color: isLast ? W.orange : 'rgba(246,245,236,.5)', size: 6.4, align: al3 });
      label(ctx, e[2], x, sy + 23, { color: 'rgba(246,245,236,.28)', size: 5.9, align: al3 });
    });
  }

  /* ---------------------------------------------------------
     04 · the light path — how far away is that light now?
     Everything on this plate comes out of one integral and
     Planck 2018's numbers, so the page can be checked, not
     just believed: H0 67.4, Ωm 0.315, ΩΛ 0.685.
     --------------------------------------------------------- */
  var C_KMS = 299792.458, H0 = 67.4, OM = 0.315, OL = 0.685, OR = 9.0e-5;
  var GYR = (1 / H0) * (3.0857e19 / 3.1557e7) / 1e9;   /* Hubble time in Gyr */
  var GLY = 3.26156;                                    /* Gly per Gpc */

  function eOfZ(z) { return Math.sqrt(OM * Math.pow(1 + z, 3) + OR * Math.pow(1 + z, 4) + OL); }
  function simpson(f, a, b, n) {
    var h = (b - a) / n, s = f(a) + f(b), i;
    for (i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
    return s * h / 3;
  }
  /* comoving distance today, in Gly */
  function comovingGly(z) {
    if (z <= 0) return 0;
    return (C_KMS / H0) * simpson(function (x) { return 1 / eOfZ(x); }, 0, z, 3000) / 1000 * GLY;
  }
  /* cosmic age at redshift z, in Gyr — integrated over the scale factor */
  function ageAtZ(z) {
    var A = 1 / (1 + z);
    var f = function (a) { return 1 / (a * Math.sqrt(OM * Math.pow(a, -3) + OL + OR * Math.pow(a, -4))); };
    return GYR * simpson(f, 1e-8, A, 12000);
  }
  function glyFmt(x) {
    if (x < 0.001) return (x * 1e6).toFixed(0) + ' kly';
    if (x < 1) return (x * 1000).toFixed(0) + ' Mly';
    return x.toFixed(x < 10 ? 2 : 1) + ' Gly';
  }

  /* the five rows: four are light from an emitter, one is not receding at all */
  var LIGHT_ROWS = [
    { id: 'cmb', name: 'the cosmic microwave background', z: 1100, note: 'the oldest light there is' },
    { id: 'gnz11', name: 'GN-z11, the first galaxies', z: 10.6, note: 'seen 400 million years after the Big Bang' },
    { id: 'reion', name: 'the end of reionization', z: 6, note: 'the fog lifts for the second time' },
    { id: 'sun', name: "the gas that became the Sun", z: 0.43, note: 'one galactic orbit ago' },
    { id: 'm31', name: 'Andromeda', local: 2.54, note: 'the galaxy that is coming towards us' }
  ];
  LIGHT_ROWS.forEach(function (r) {
    if (r.local) {
      r.now = r.local; r.then = r.local; r.travel = r.local / 1000; r.rec = 0;
    } else {
      r.now = comovingGly(r.z);
      r.then = r.now / (1 + r.z);
      r.travel = 13.787 - ageAtZ(r.z);
      r.rec = (H0 * (r.now * 1000 / GLY)) / C_KMS;   /* recession velocity, in units of c */
    }
  });

  function plateLight(cv) {
    var box = fit(cv); if (!box) return;
    var ctx = box.ctx, w = box.w, h = box.h;

    var narrowL = w < 760;
    label(ctx, 'HOW FAR IS THAT LIGHT NOW', 12, 15, { color: W.creamDim, size: narrowL ? 7.4 : 8, track: 1.6 });
    label(ctx, narrowL ? 'each bar runs from where the light set out to where its source is now.'
      : 'one integration, four emitters. each bar runs from where the light set out to where its source is today — the light did not travel its length.',
      12, 28, { color: 'rgba(246,245,236,.40)', size: narrowL ? 6.4 : 7.2 });

    var x0 = narrowL ? 12 : Math.min(180, w * 0.24);
    var xCol = w - (narrowL ? 96 : 176);  /* the numbers sit in their own column */
    var x1 = xCol - (narrowL ? 10 : 26);
    var maxGly = 48;
    var X = function (g) { return x0 + (x1 - x0) * (g / maxGly); };

    var rows = LIGHT_ROWS.length;
    var rowH = narrowL ? Math.min(64, (h - 96) / rows) : Math.min(62, (h - 128) / rows);
    var yTop = narrowL ? 46 : 52;
    var axisY = yTop + rowH * rows + 4;

    LIGHT_ROWS.forEach(function (r, i) {
      var y = yTop + rowH * i + rowH * (narrowL ? 0.30 : 0.44);
      var isLocal = !!r.local;
      label(ctx, '0' + (i + 1) + ' · ' + r.name, 12, y - (narrowL ? 12 : 9),
        { color: 'rgba(246,245,236,.82)', size: narrowL ? 6.9 : 7.8 });
      label(ctx, isLocal ? '2.54 Mly · the exception' :
        'z = ' + (r.z >= 100 ? '1,100' : r.z) + ' · light left ' +
        (r.travel < 1 ? Math.round(r.travel * 1000) + ' Myr' : r.travel.toFixed(2) + ' Gyr') + ' ago',
        12, y + (narrowL ? -2 : 3), { color: 'rgba(246,245,236,.36)', size: 6.6 });
      if (!narrowL) label(ctx, r.note, 12, y + 14, { color: 'rgba(246,245,236,.26)', size: 6.3 });

      /* the bar: from where the light set out to where the source is now */
      var a = X(r.then), b = X(r.now);
      var col = isLocal ? 'rgba(233,107,66,.9)' : 'rgba(246,245,236,.42)';
      var by2 = narrowL ? y + 12 : y - 4;
      hairline(ctx, a, by2, b, by2, col, 1.2);
      /* a leader from the bar's end to the number, so the eye is never asked
         to guess which row a distant label belongs to */
      ctx.save();
      ctx.setLineDash([1, 3]);
      if (!narrowL) hairline(ctx, b + 7, by2, xCol - 8, by2, 'rgba(246,245,236,.16)');
      ctx.restore();
      hairline(ctx, a, by2 - 5, a, by2 + 5, isLocal ? W.orange : 'rgba(246,245,236,.66)');
      ctx.save();
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(b, by2 - 3.6); ctx.lineTo(b + 5.4, by2); ctx.lineTo(b, by2 + 3.6);
      ctx.closePath(); ctx.fill();
      ctx.restore();
      dot(ctx, a, by2, 1.8, isLocal ? W.orange : 'rgba(246,245,236,.75)');

      label(ctx, glyFmt(r.now), w - 12, narrowL ? y - 6 : y - 9, {
        color: isLocal ? W.orange : W.cream, size: narrowL ? 8.4 : 9.4, align: 'right'
      });
      label(ctx, isLocal ? (narrowL ? 'coming at us' : 'approaching at 110 km/s — gravity, not expansion') :
        (narrowL ? 'receding at ' + (r.rec >= 1 ? r.rec.toFixed(1) + ' c' : r.rec.toFixed(2) + ' c')
          : 'receding now at ' + (r.rec >= 1 ? r.rec.toFixed(1) + ' × c' : r.rec.toFixed(2) + ' c')),
        w - 12, y + (narrowL ? 4 : 2), { color: 'rgba(246,245,236,.48)', size: narrowL ? 6.2 : 6.8, align: 'right' });
      if (!narrowL) label(ctx, 'set out from ' + glyFmt(r.then), w - 12, y + 13,
        { color: 'rgba(246,245,236,.32)', size: 6.5, align: 'right' });
    });

    /* the shared scale */
    hairline(ctx, x0, axisY, x1, axisY, 'rgba(246,245,236,.28)', 1);
    for (var g = 0; g <= 40; g += 10) {
      var xg = X(g);
      hairline(ctx, xg, axisY - 4, xg, axisY + 4, 'rgba(246,245,236,.24)');
      label(ctx, g === 0 ? '0' : g + ' Gly', xg, axisY + 14,
        { color: 'rgba(246,245,236,.34)', size: 6.4, align: g === 0 ? 'left' : 'center' });
    }
    label(ctx, narrowL ? 'PRESENT-DAY DISTANCE · GLY' : 'PRESENT-DAY (COMOVING) DISTANCE FROM US',
      x0, axisY + 28, { color: 'rgba(246,245,236,.28)', size: 6.2, track: .8 });
    if (!narrowL) label(ctx, 'the CMB set out 41 Mly away, has been travelling 13.79 Gyr, and is now 45.2 Gly away — expansion did the rest',
      w - 12, axisY + 28, { color: 'rgba(233,107,66,.78)', size: 6.4, align: 'right' });
    label(ctx, narrowL ? 'H₀ 67.4 · Ωm .315 · ΩΛ .685 · integrated here'
      : 'H₀ 67.4 km/s/Mpc · Ωm 0.315 · ΩΛ 0.685 · ΛCDM, integrated here, not copied',
      w - 12, h - 8, { color: 'rgba(246,245,236,.24)', size: 6, align: 'right' });
  }

  /* ---------------------------------------------------------
     05 · spacetime, three ways — the Davis & Lineweaver figure,
     computed here. The whole diagram follows from two integrals
     over the scale factor:
        t(a)   = (1/H0) ∫ dln a / E(a)                  [Gyr]
        η(a)   = (c/H0) ∫ dln a / (a E(a))              [Gly]
     and everything else is a rearrangement of them.
     --------------------------------------------------------- */
  var ETA_MAX = 0, AGE_NOW = 0, HORIZON_NOW = 0, C_H0_GLY = 14.5051, HUBBLE_GYR2 = 14.5077;
  var COSMO = (function () {
    function E(a) { return Math.sqrt(OM * Math.pow(a, -3) + OL + OR * Math.pow(a, -4)); }
    var rows = [], t = 0, eta = 0;
    var x0 = Math.log(1e-8), x1 = 0, N = 3000, prev = x0;
    rows.push({ x: x0, a: Math.exp(x0), t: 0, eta: 0 });
    for (var i = 1; i <= N; i++) {
      var x = x0 + (x1 - x0) * i / N;
      var xm = (x + prev) / 2, am = Math.exp(xm), dx = x - prev;
      t += HUBBLE_GYR2 * (dx / E(am));
      eta += C_H0_GLY * (dx / (am * E(am)));
      rows.push({ x: x, a: Math.exp(x), t: t, eta: eta });
      prev = x;
    }
    AGE_NOW = t; HORIZON_NOW = eta;
    /* η at t = ∞: the event horizon is the difference */
    var e2 = eta, p2 = 0, N2 = 4000, A2 = Math.log(1e5);
    for (var j = 1; j <= N2; j++) {
      var x2 = p2 + (A2 - p2) * j / N2, xm2 = (x2 + p2) / 2, am2 = Math.exp(xm2);
      e2 += C_H0_GLY * ((x2 - p2) / (am2 * E(am2)));
      p2 = x2;
    }
    ETA_MAX = e2;
    rows.forEach(function (r) {
      r.chi = HORIZON_NOW - r.eta;     /* comoving distance, seen now */
      r.horizon = r.eta;               /* particle horizon, comoving */
      r.event = ETA_MAX - r.eta;       /* comoving event horizon */
      r.hub = C_H0_GLY / E(r.a);       /* proper Hubble radius */
      r.hubCom = r.hub / r.a;
    });
    return { rows: rows, now: rows[rows.length - 1] };
  })();

  var SPACETIME = { mode: 'proper' };
  var SP_MODES = [
    { id: 'proper', name: 'Proper distance' },
    { id: 'comoving', name: 'Comoving' },
    { id: 'conformal', name: 'Conformal' }
  ];

  function chip(ctx, text, x, y, opts) {
    var o = opts || {};
    ctx.save();
    ctx.font = (o.size || 7) + 'px ' + (W.mono || 'monospace');
    var m = ctx.measureText(text).width;
    var pad = 3, hgt = (o.size || 7);
    var left = o.align === 'right' ? x - m - pad : x - pad;
    ctx.fillStyle = 'rgba(5,7,15,.86)';
    ctx.fillRect(left, y - hgt + 1, m + pad * 2, hgt + 4);
    ctx.restore();
    label(ctx, text, x, y, o);
  }

  /* ---------------------------------------------------------
     07 · the web — a simulation you can turn
     ---------------------------------------------------------
     Not a picture of the cosmic web: a two-dimensional
     Zel'dovich approximation of how it forms. Particles start
     on a grid and move in straight lines along the gradient of
     a Gaussian random field, scaled by the growth factor. Where
     the field compresses, matter piles into sheets and then
     filaments, and the voids between them empty out — the whole
     morphology of the web, from one displacement field and no
     gravity at all.

     It is exact only until the first caustic: where two streams
     cross, this model has nothing more to say and real gravity
     would. Pushing growth past 1 shows that fold rather than
     hiding it.
     --------------------------------------------------------- */
  /* the run is built lazily: ninety thousand particles times thirty-two modes
     is a fifth of a second of arithmetic, and the plate is far down the page */
  var WEB_SIM = null;
  var WEB_PENDING = false;

  function buildWeb() {
    var rnd = rand(424242);
    var NW = 380, NH = 146, N = NW * NH;
    var qx = new Float32Array(N), qy = new Float32Array(N);
    var dx = new Float32Array(N), dy = new Float32Array(N);
    var modes = [], m, a, k;
    for (m = 0; m < 32; m += 1) {
      a = rnd() * 6.2832;
      /* k in radians per cell: the wavelengths that make a web live between
         about a tenth and a third of the box, and a mode has to be smooth on
         the grid or the displacement is just noise */
      k = 6.2832 / (12 + Math.pow(rnd(), 1.15) * 90);
      modes.push({ kx: Math.cos(a) * k, ky: Math.sin(a) * k, ph: rnd() * 6.2832, amp: Math.pow(k, -0.8) });
    }
    var i = 0, y, x, s2 = 0;
    for (y = 0; y < NH; y += 1) {
      for (x = 0; x < NW; x += 1) {
        qx[i] = x + (rnd() - 0.5) * 0.92; qy[i] = y + (rnd() - 0.5) * 0.92;
        var ux = 0, uy = 0;
        for (m = 0; m < modes.length; m += 1) {
          var md = modes[m];
          var si = Math.sin(md.kx * x + md.ky * y + md.ph) * md.amp;
          ux -= si * md.kx;
          uy -= si * md.ky;
        }
        dx[i] = ux; dy[i] = uy;
        s2 += ux * ux + uy * uy;
        i += 1;
      }
    }
    var rms = Math.sqrt(s2 / N) || 1;
    var scale = 3.4 / rms;               /* rms displacement at growth 1 */
    for (i = 0; i < N; i += 1) { dx[i] *= scale; dy[i] *= scale; }
    return { NW: NW, NH: NH, N: N, qx: qx, qy: qy, dx: dx, dy: dy, modes: modes.length };
  }

  var WEB = { growth: 1, playing: false, t0: 0, drawn: 0 };
  var WEB_BOX_MPC = 240;

  /* the colour of a cell, from underdense to the brightest node */
  function webColour(u) {
    var stops = [
      [0.00, [6, 9, 20]],
      [0.26, [18, 26, 48]],
      [0.46, [40, 62, 104]],
      [0.62, [72, 112, 168]],
      [0.76, [143, 182, 232]],
      [0.88, [232, 220, 192]],
      [1.00, [255, 253, 246]]
    ];
    u = Math.max(0, Math.min(1, u));
    for (var i = 0; i < stops.length - 1; i += 1) {
      if (u <= stops[i + 1][0]) {
        var a = stops[i], b = stops[i + 1];
        var f = (u - a[0]) / ((b[0] - a[0]) || 1);
        return [
          Math.round(a[1][0] + (b[1][0] - a[1][0]) * f),
          Math.round(a[1][1] + (b[1][1] - a[1][1]) * f),
          Math.round(a[1][2] + (b[1][2] - a[1][2]) * f)
        ];
      }
    }
    return stops[stops.length - 1][1];
  }

  /* where the particles are, and how crowded — once per frame */
  function webField(growth) {
    var sim = WEB_SIM;
    if (!sim) return null;
    var N = sim.N, NW = sim.NW, NH = sim.NH;
    var GW = 95, GH = 60;                    /* the smoothing length of the readout */
    var grid = new Float32Array(GW * GH);
    var px = new Float32Array(N), py = new Float32Array(N);
    var i, x, y;
    for (i = 0; i < N; i += 1) {
      x = sim.qx[i] + growth * sim.dx[i];
      y = sim.qy[i] + growth * sim.dy[i];
      x -= NW * Math.floor(x / NW);
      y -= NH * Math.floor(y / NH);
      px[i] = x; py[i] = y;
      var fx = x / NW * GW - 0.5, fy = y / NH * GH - 0.5;
      var ix = Math.floor(fx), iy = Math.floor(fy);
      var tx = fx - ix, ty = fy - iy;
      var x0 = Math.min(GW - 1, Math.max(0, ix)), x1 = Math.min(GW - 1, Math.max(0, ix + 1));
      var y0 = Math.min(GH - 1, Math.max(0, iy)), y1 = Math.min(GH - 1, Math.max(0, iy + 1));
      grid[y0 * GW + x0] += (1 - tx) * (1 - ty);
      grid[y0 * GW + x1] += tx * (1 - ty);
      grid[y1 * GW + x0] += (1 - tx) * ty;
      grid[y1 * GW + x1] += tx * ty;
    }
    var mean = N / (GW * GH), maxC = 0, sum2 = 0, voids = 0, cells = GW * GH, c;
    for (c = 0; c < cells; c += 1) {
      if (grid[c] > maxC) maxC = grid[c];
      var d = grid[c] / mean - 1;
      sum2 += d * d;
      if (d < -0.5) voids += 1;
    }
    return {
      px: px, py: py, counts: grid, cw: GW, ch: GH,
      mean: mean, max: maxC, sigma: Math.sqrt(sum2 / cells), voidFrac: voids / cells
    };
  }

  function plateWeb(cv) {
    var box = fit(cv); if (!box) return;
    var ctx = box.ctx, w = box.w, h = box.h;
    var narrowW = w < 640;

    label(ctx, 'THE WEB, SIMULATED', 12, 15, { color: W.creamDim, size: 8, track: 1.6 });
    label(ctx, narrowW
      ? 'two dimensions, one displacement field, no gravity'
      : 'a two-dimensional Zel\u2019dovich approximation: one displacement field, no gravity, and the web falls out of it',
      12, 28, { color: 'rgba(246,245,236,.40)', size: narrowW ? 6.6 : 7.2 });

    var top = narrowW ? 40 : 42, bottom = h - 52;
    var padX = narrowW ? 12 : 190;
    var plotW = w - padX - 14;
    var plotH = bottom - top;
    var aspect = 380 / 146;
    /* keep the box square-ish in cells: the figure must not stretch the physics */
    if (plotW / plotH > aspect) plotW = plotH * aspect;
    else plotH = plotW / aspect;
    var x0 = 12, y0 = top + ((bottom - top) - plotH) / 2;

    if (!WEB_SIM) {
      label(ctx, 'COMPUTING THE RUN \u2014 55,480 PARTICLES, 32 MODES', x0 + 12, y0 + plotH / 2,
        { color: 'rgba(246,245,236,.45)', size: 7.4, track: 1.2 });
      return;
    }
    var field = webField(WEB.growth);
    WEB.drawn += 1;
    WEB.lastField = field;

    /* the box */
    ctx.save();
    ctx.fillStyle = 'rgba(4,7,16,1)';
    ctx.fillRect(x0, y0, plotW, plotH);
    ctx.restore();

    /* the particles themselves, additive: ninety thousand points at a tenth
       of an alpha make their own density map, and the filaments come out of
       the overlap rather than out of a colour stretch */
    var N = WEB_SIM.N, i, cx, cy;
    var cellPx = plotW / WEB_SIM.NW;
    var dot = Math.max(0.9, Math.min(2.4, cellPx * 0.62));
    var peak = Math.max(1.5, field.max / field.mean);
    var logPeak = Math.log(1 + peak);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (i = 0; i < N; i += 1) {
      cx = Math.min(field.cw - 1, Math.floor(field.px[i] / WEB_SIM.NW * field.cw));
      cy = Math.min(field.ch - 1, Math.floor(field.py[i] / WEB_SIM.NH * field.ch));
      var n = field.counts[cy * field.cw + cx] / field.mean;
      var u = Math.max(0, Math.min(1, (Math.log(1 + n) / logPeak - 0.22) / 0.82));
      var col = webColour(0.14 + u * 0.86);
      ctx.fillStyle = 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',' + (0.13 + u * 0.29).toFixed(3) + ')';
      ctx.fillRect(x0 + field.px[i] / WEB_SIM.NW * plotW - dot / 2, y0 + plotH - field.py[i] / WEB_SIM.NH * plotH - dot / 2, dot, dot);
    }
    ctx.restore();
    ctx.strokeStyle = 'rgba(246,245,236,.16)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x0 + 0.5, y0 + 0.5, plotW - 1, plotH - 1);

    /* the reading column */
    var rx = x0 + plotW + 18;
    if (!narrowW) {
      var rows = [
        ['GROWTH', WEB.growth.toFixed(2)],
        ['REDSHIFT', WEB.growth > 1 ? 'past z = 0' : WEB.growth > 0.021 ? 'z \u2248 ' + (1 / WEB.growth - 1).toFixed(1) : 'z \u2248 40'],
        ['\u03b4 RMS', field.sigma.toFixed(2)],
        ['PEAK OVERDENSITY', (field.max / field.mean).toFixed(1) + '\u00d7'],
        ['VOID FRACTION', (field.voidFrac * 100).toFixed(0) + ' %']
      ];
      label(ctx, 'THE RUN', rx, top + 6, { color: 'rgba(246,245,236,.55)', size: 7, track: 1.2 });
      rows.forEach(function (r, k) {
        var yy = top + 24 + k * 26;
        label(ctx, r[0], rx, yy, { color: 'rgba(246,245,236,.34)', size: 6.3, track: .6 });
        label(ctx, r[1], rx, yy + 10, { color: k === 0 ? W.orange : W.cream, size: k === 0 ? 11 : 9.5, track: .2 });
      });
      var noteY = top + 24 + rows.length * 26 + 8;
      var cols = Math.max(18, Math.floor((w - rx - 14) / 3.9));
      var words = '240 Mpc across: 55,480 particles on a 380 \u00d7 146 grid, one cell 0.63 Mpc. The displacement field is one seeded draw, so this is the same run every visit.'.split(' ');
      var lines = [], line = '';
      words.forEach(function (word) {
        if ((line + ' ' + word).trim().length > cols) { lines.push(line.trim()); line = word; }
        else line += ' ' + word;
      });
      if (line.trim()) lines.push(line.trim());
      lines.forEach(function (ln, k) {
        label(ctx, ln, rx, noteY + k * 10, { color: 'rgba(246,245,236,.30)', size: 6.2 });
      });
    }

    /* the label of the growth axis, under the box */
    if (narrowW) {
      label(ctx, 'g ' + WEB.growth.toFixed(2) + ' \u00b7 \u03b4 ' + field.sigma.toFixed(2) + ' \u00b7 peak ' + (field.max / field.mean).toFixed(1) + '\u00d7 \u00b7 void ' + (field.voidFrac * 100).toFixed(0) + '%',
        w - 12, 15, { color: 'rgba(246,245,236,.42)', size: 6.4, align: 'right' });
    }
    var by = y0 + plotH + 13;
    label(ctx, narrowW ? 'ZEL\u2019DOVICH \u00b7 EXACT TO THE FIRST CAUSTIC' : 'ZEL\u2019DOVICH APPROXIMATION \u00b7 EXACT ONLY UNTIL THE FIRST CAUSTIC', x0, by,
      { color: 'rgba(246,245,236,.30)', size: narrowW ? 6.0 : 6.2, track: .5 });
    if (!narrowW) {
      label(ctx, WEB.growth > 1 ? 'PAST THE FIRST FOLD: THE MODEL HAS NOTHING MORE TO SAY HERE' : 'the box is 240 Mpc across; the grid is 380 \u00d7 146',
        x0 + plotW, by, { color: WEB.growth > 1 ? W.orange : 'rgba(246,245,236,.30)', size: 6.2, align: 'right' });
    }

    /* the colour key: a thin bar of the ramp */
    var kx = x0, ky = h - 30, kw = narrowW ? w - 24 : 150;
    for (i = 0; i <= kw; i += 1) {
      var c = webColour(i / kw);
      ctx.fillStyle = 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')';
      ctx.fillRect(kx + i, ky, 1.2, 3);
    }
    label(ctx, 'VOID', kx, ky + 10, { color: 'rgba(246,245,236,.40)', size: 6.0, track: .5 });
    label(ctx, 'NODE', kx + kw, ky + 10, { color: 'rgba(246,245,236,.40)', size: 6.0, track: .5, align: 'right' });
  }

  /* ---------------------------------------------------------
     05 · the axis itself — four lanes of evidence, and a window
     ---------------------------------------------------------
     vis-timeline and timelines-chart do the same three things:
     events on parallel lanes, an axis whose tick granularity
     follows the zoom, and the whole extent drawn behind the
     window you are looking at. Those three ideas, on the one
     axis this page already trusts, in plain canvas — because a
     reader who cannot zoom cannot see that four of the fifteen
     stations share the first second.
     --------------------------------------------------------- */
  var LANES = [
    { id: 'measured', name: 'MEASURED', note: 'what a telescope saw' },
    { id: 'calculated', name: 'CALCULATED', note: 'a model, not a photograph' },
    { id: 'simulated', name: 'SIMULATED', note: 'a computer, not a sky' },
    { id: 'illustrative', name: 'ILLUSTRATIVE', note: 'nothing here is invented' }
  ];
  var AXIS_SPAN_MIN = 1.2;
  /* decades per tick, the way d3 picks a tick step: 1, 2, 5 … */
  var AXIS_STEPS = [1, 2, 3, 5, 8, 12, 20, 30, 45, 62];

  var axis = { lo: LOG_MIN, hi: LOG_MAX };

  function axisFull() { return LOG_MAX - LOG_MIN; }
  function axisSpan() { return axis.hi - axis.lo; }

  /* a window is always inside the data and never narrower than 1.2 decades */
  function axisFit(lo, hi) {
    var span = Math.max(AXIS_SPAN_MIN, Math.min(axisFull(), hi - lo));
    lo = Math.max(LOG_MIN, Math.min(LOG_MAX - span, lo));
    return { lo: lo, hi: lo + span };
  }
  function axisSet(lo, hi) {
    var win = axisFit(lo, hi);
    axis.lo = win.lo;
    axis.hi = win.hi;
    return { lo: axis.lo, hi: axis.hi };
  }
  /* zoom about a point on the axis, given in log10 seconds */
  function axisZoom(factor, at) {
    if (typeof at !== 'number' || !isFinite(at)) at = (axis.lo + axis.hi) / 2;
    var span = Math.max(AXIS_SPAN_MIN, Math.min(axisFull(), axisSpan() * factor));
    var f = span / axisSpan();
    return axisSet(at + (axis.lo - at) * f, at + (axis.hi - at) * f);
  }
  function axisPan(decades) { return axisSet(axis.lo + decades, axis.hi + decades); }
  function axisReset() { return axisSet(LOG_MIN, LOG_MAX); }
  function axisIsFull() { return axisSpan() >= axisFull() - 1e-9; }

  function axisStep(span, px, gap) {
    var fits = Math.max(1, Math.floor(px / gap));
    var want = Math.max(1, Math.ceil(span / fits));
    for (var i = 0; i < AXIS_STEPS.length; i++) if (AXIS_STEPS[i] >= want) return AXIS_STEPS[i];
    return Math.ceil(want);
  }
  function axisTickDecades(step) {
    var out = [], dec = Math.ceil((axis.lo - 1e-9) / step) * step;
    for (; dec <= axis.hi + 1e-9; dec += step) out.push(Math.round(dec));
    return out;
  }
  function logOf(t) { return Math.log(t) / Math.LN10; }
  function axisXOf(lg, x0, x1) { return x0 + (x1 - x0) * (lg - axis.lo) / (axis.hi - axis.lo); }
  function axisLogAt(x, x0, x1) { return axis.lo + (x - x0) / (x1 - x0) * axisSpan(); }
  function axisGutter(w) { return w < 620 ? 68 : 96; }
  var AXIS_LANE_TOP = 96;
  function axisLaneHeight(w, h) {
    return Math.min(w < 620 ? 44 : 54, (h - AXIS_LANE_TOP - 74) / LANES.length);
  }
  function axisLaneY(w, h, lane) { return AXIS_LANE_TOP + axisLaneHeight(w, h) * (lane + 0.55); }
  function laneOf(st) {
    for (var i = 0; i < LANES.length; i++) if (LANES[i].id === st.known) return i;
    return 0;
  }
  function axisCounts() {
    return LANES.map(function (l) {
      return STATIONS.filter(function (s) { return s.known === l.id; }).length;
    });
  }

  function plateAxis(cv) {
    var box = fit(cv); if (!box) return;
    var ctx = box.ctx, w = box.w, h = box.h;
    var narrowA = w < 620;
    var x0 = axisGutter(w), x1 = w - 16;

    label(ctx, 'THE AXIS ITSELF — ZOOM IT AND THE LANES OPEN', 12, 15,
      { color: W.creamDim, size: 8, track: 1.6 });
    label(ctx, narrowA
      ? 'four lanes by how the date is known · drag to pan, buttons to zoom'
      : 'four lanes, by how each date is known · scroll to zoom, drag to pan, double-click to reset',
      12, 28, { color: 'rgba(246,245,236,.40)', size: narrowA ? 6.6 : 7.2 });

    /* ---------------- the whole extent, behind the window ---------------- */
    var ox0 = 12, ox1 = w - 16, oy = 44, oh = 13;
    ctx.save();
    ctx.fillStyle = 'rgba(246,245,236,.05)';
    ctx.fillRect(ox0, oy, ox1 - ox0, oh);
    ctx.restore();
    /* the three segments of the corridor, shaded by the stations in them:
       their real extent on this axis, which is the whole point of the plate */
    SEGMENTS.forEach(function (sg, i) {
      var inSeg = STATIONS.filter(function (st) { return st.seg === i; });
      if (!inSeg.length) return;
      var a = axisXOf(logOf(inSeg[0].t), ox0, ox1) - 5;
      var b = axisXOf(logOf(inSeg[inSeg.length - 1].t), ox0, ox1) + 5;
      ctx.save();
      ctx.fillStyle = 'rgba(246,245,236,.055)';
      ctx.fillRect(a, oy, Math.max(2, b - a), oh);
      ctx.restore();
      if (!narrowA) {
        label(ctx, ['I', 'II', 'III'][i], Math.max(ox0 + 4, Math.min(ox1 - 4, (a + b) / 2)), oy - 8,
          { color: 'rgba(246,245,236,.22)', size: 6.0, align: 'center' });
      }
    });
    var oTick = function (lg, a, col, wd) {
      var x = axisXOf(lg, ox0, ox1);
      hairline(ctx, x, oy, x, oy + oh, col, wd);
    };
    STATIONS.forEach(function (st) {
      oTick(logOf(st.t), 1, st.id === state.sel ? W.orange : 'rgba(246,245,236,.42)',
        st.id === state.sel ? 1.6 : 1);
    });
    /* the window, as the orange band you can drag */
    var wx0 = axisXOf(axis.lo, ox0, ox1), wx1 = axisXOf(axis.hi, ox0, ox1);
    ctx.save();
    ctx.strokeStyle = axisIsFull() ? 'rgba(233,107,66,.35)' : W.orange;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(wx0 + 0.5, oy - 3.5, Math.max(2, wx1 - wx0) - 1, oh + 7);
    if (!axisIsFull()) {
      ctx.fillStyle = 'rgba(233,107,66,.10)';
      ctx.fillRect(wx0, oy, wx1 - wx0, oh);
    }
    ctx.restore();
    label(ctx, '10' + sup(LOG_MIN) + ' s', ox0, oy + oh + 9, { color: 'rgba(246,245,236,.34)', size: 6.2 });
    label(ctx, 'NOW', ox1, oy + oh + 9, { color: 'rgba(246,245,236,.34)', size: 6.2, align: 'right' });
    if (!narrowA) {
      label(ctx, 'THE WHOLE 60.6 DECADES · THE ORANGE BAND IS WHAT YOU ARE LOOKING AT',
        x1, oy - 8, { color: 'rgba(246,245,236,.30)', size: 6.2, track: .5, align: 'right' });
    }

    /* ---------------- four lanes ---------------- */
    var laneTop = AXIS_LANE_TOP;
    var laneH = axisLaneHeight(w, h);
    var counts = axisCounts();

    LANES.forEach(function (lane, i) {
      var base = axisLaneY(w, h, i);
      var empty = counts[i] === 0;
      hairline(ctx, x0, base, x1, base, empty ? 'rgba(246,245,236,.10)' : 'rgba(246,245,236,.17)');
      if (empty) {
        ctx.save();
        ctx.setLineDash([2, 5]);
        hairline(ctx, x0, base, x1, base, 'rgba(246,245,236,.10)');
        ctx.restore();
      }
      if (!narrowA) {
        label(ctx, lane.name, 12, base - 7, {
          color: empty ? 'rgba(246,245,236,.30)' : 'rgba(246,245,236,.62)', size: 6.9, track: .9
        });
        label(ctx, empty ? '× 0 · nothing invented' : '× ' + counts[i], 12, base + 6, {
          color: empty ? 'rgba(246,245,236,.22)' : 'rgba(246,245,236,.32)', size: 6.3
        });
        if (!empty) label(ctx, lane.note, 12, base + 17, { color: 'rgba(246,245,236,.26)', size: 6.0 });
      } else {
        /* no gutter this narrow: the lane keeps its name, in the margin,
           and gives up its count so the stations can have the width */
        label(ctx, lane.name, 6, base - 7, {
          color: empty ? 'rgba(246,245,236,.26)' : 'rgba(246,245,236,.50)',
          size: 5.6, track: .5
        });
      }
    });

    /* ---------------- the stations, inside the window ---------------- */
    var slots = LANES.map(function () { return [{ r: -1e9, y: 0 }, { r: -1e9, y: 0 }]; });
    var shown = 0, before = 0, after = 0, dropped = 0;

    STATIONS.forEach(function (st, n) {
      var lg = logOf(st.t);
      if (lg < axis.lo - 0.05) { before++; return; }
      if (lg > axis.hi + 0.05) { after++; return; }
      shown++;
      var li = laneOf(st);
      var base = axisLaneY(w, h, li);
      var x = axisXOf(lg, x0, x1);
      var isSel = st.id === state.sel;
      /* a stem, so a dot read against a gridline cannot be mistaken for it */
      hairline(ctx, x, base - 5, x, base + 5, isSel ? W.orange : 'rgba(246,245,236,.30)', isSel ? 1.4 : 1);
      dot(ctx, x, base, isSel ? 4.2 : 3, heatCSS(st.tempK, isSel ? 1 : 0.92));
      if (isSel) glow(ctx, x, base, 11, '233,107,66', 0.40);

      var text = st.name.toUpperCase();
      var fs = narrowA ? 6.2 : 6.7;
      var placed = false;
      ctx.save();
      ctx.font = '500 ' + fs + 'px ' + W.mono;
      var tw = ctx.measureText(text).width;
      ctx.restore();
      var pad = 7;
      /* two slots per lane: a name goes above its dot if it clears the last
         one there, otherwise below, otherwise it is only a dot */
      var order = n % 2 ? [1, 0] : [0, 1];
      for (var k = 0; k < 2; k++) {
        var slot = slots[li][order[k]];
        var y = order[k] ? base + 13 : base - 12;
        /* a name near an edge goes inward, so it never ends up pinned to
           the frame where two of them collide at the same height */
        var align = 'center', tx = x;
        var left = x - tw / 2, right = x + tw / 2;
        if (x > x1 - 10 - tw / 2) { align = 'right'; tx = x - 9; left = x - 9 - tw; right = x - 9; }
        else if (x < x0 + 10 + tw / 2) { align = 'left'; tx = x + 9; left = x + 9; right = x + 9 + tw; }
        if (left < slot.r + pad || right > x1 + 0.5) continue;
        label(ctx, text, tx, y, { color: isSel ? W.orange : 'rgba(246,245,236,.55)', size: fs, align: align });
        slot.r = right;
        placed = true;
        break;
      }
      if (!placed && !isSel) dropped++;
    });

    /* ---------------- the axis under the lanes ---------------- */
    var yb = h - 42;
    hairline(ctx, x0, yb, x1, yb, 'rgba(246,245,236,.30)', 1.1);
    var step = axisStep(axisSpan(), x1 - x0, narrowA ? 46 : 60);
    var ticks = axisTickDecades(step);
    ticks.forEach(function (dec) {
      var x = axisXOf(dec, x0, x1);
      hairline(ctx, x, laneTop, x, yb, 'rgba(246,245,236,.055)');
      hairline(ctx, x, yb, x, yb + 4, 'rgba(246,245,236,.28)');
      label(ctx, '10' + sup(dec) + ' s', x, yb + 13, {
        color: 'rgba(246,245,236,.42)', size: 6.4, align: 'center'
      });
      if (!narrowA && dec >= 6) {
        label(ctx, ageText(Math.pow(10, dec)), x, yb + 23, {
          color: 'rgba(246,245,236,.24)', size: 6.0, align: 'center'
        });
      }
    });

    /* ---------------- what is off the window, at the edges ---------------- */
    if (before) {
      label(ctx, '\u2039 ' + before + ' earlier', x0, yb - 9, {
        color: 'rgba(233,107,66,.75)', size: 6.2, track: .5
      });
    }
    if (after) {
      label(ctx, after + ' later \u203a', x1, yb - 9, {
        color: 'rgba(233,107,66,.75)', size: 6.2, track: .5, align: 'right'
      });
    }

    /* ---------------- the readout ---------------- */
    var span = axisSpan();
    var pxPerDec = (x1 - x0) / span;
    label(ctx, span.toFixed(1) + ' DECADES SHOWN · ' + shown + ' OF 15 STATIONS', 12, h - 16, {
      color: shown === 15 ? 'rgba(246,245,236,.52)' : W.orange, size: 6.9, track: .7
    });
    var edge = [];
    if (before) edge.push(before + ' to the left');
    if (after) edge.push(after + ' to the right');
    if (dropped) {
      edge.push(dropped + (dropped === 1 ? ' name' : ' names') + ' hidden at this zoom — zoom to spread them out');
    } else if (!edge.length) {
      edge.push('every station is named at this zoom');
    }
    label(ctx, edge.join(' · '), 12, h - 6, {
      color: dropped ? 'rgba(233,107,66,.80)' : 'rgba(246,245,236,.30)', size: 6.2
    });
    label(ctx, '1 DECADE = ' + pxPerDec.toFixed(0) + ' PX', x1, h - 16, {
      color: 'rgba(246,245,236,.34)', size: 6.4, align: 'right', track: .6
    });
    label(ctx, axisIsFull() ? 'FULL AXIS' : 'ZOOMED ' + (axisFull() / span).toFixed(1) + '×', x1, h - 6, {
      color: axisIsFull() ? 'rgba(246,245,236,.30)' : W.orange, size: 6.2, align: 'right', track: .6
    });
  }

  function plateSpacetime(cv) {
    var box = fit(cv); if (!box) return;
    var ctx = box.ctx, w = box.w, h = box.h;
    var mode = SPACETIME.mode;
    var conformal = mode === 'conformal';

    var narrow = w < 760;
    var x0 = narrow ? 44 : 62, yt = narrow ? 66 : 58, yb = h - 44;
    /* the conformal panel is square on purpose: 1 Gly across must be the same
       number of pixels as 1 Gly up, or "light travels at 45°" is a lie told by
       the aspect ratio */
    var plotW = narrow ? (conformal ? Math.min(w - 60, yb - yt) : w - 56)
      : (conformal ? Math.min(w - 300, yb - yt) : w - 262);
    var x1 = x0 + plotW;
    var XMAX = 48, YMAX = conformal ? 48 : 13.79;
    var X = function (g) { return x0 + plotW * (Math.min(XMAX, Math.max(0, g)) / XMAX); };
    var Y = function (v) { return yb - (yb - yt) * (Math.min(YMAX, Math.max(0, v)) / YMAX); };

    label(ctx, 'SPACETIME, THREE WAYS', 12, 15, { color: W.creamDim, size: narrow ? 7.4 : 8, track: 1.6 });
    var sub = narrow
      ? (mode === 'proper' ? 'proper distance across, time up: the cone is a teardrop'
        : mode === 'comoving' ? 'comoving distance across, time up: galaxies stand still'
          : 'one Gly each way, so light runs at 45°')
      : (conformal
        ? 'conformal time up, comoving distance across — and one Gly across is the same length as one Gly up, so light really does run at 45°.'
        : (mode === 'proper'
          ? 'proper distance across, cosmic time up: galaxies move, and the light cone is a teardrop — expansion once carried light away faster than it could approach.'
          : 'comoving distance across, cosmic time up: the galaxies stand still (those four vertical lines) and all the motion is in the light.'));
    label(ctx, sub, 12, narrow ? 28 : 28, { color: 'rgba(246,245,236,.40)', size: narrow ? 6.4 : 7.2 });

    /* frame */
    ctx.save();
    ctx.strokeStyle = 'rgba(246,245,236,.22)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x0, yt, plotW, yb - yt);
    ctx.restore();
    var g;
    for (g = 0; g <= 40; g += 10) {
      var gx = X(g);
      hairline(ctx, gx, yb, gx, yb - 4, 'rgba(246,245,236,.22)');
      label(ctx, String(g), gx, yb + 14, { color: 'rgba(246,245,236,.36)', size: 6.4, align: g === 0 ? 'left' : 'center' });
      if (conformal) label(ctx, String(g), x0 - 8, Y(g) + 2.2, { color: 'rgba(246,245,236,.36)', size: 6.4, align: 'right' });
    }
    if (!conformal) {
      for (g = 0; g <= 12; g += 4) {
        label(ctx, String(g), x0 - 8, Y(g) + 2.2, { color: 'rgba(246,245,236,.36)', size: 6.4, align: 'right' });
      }
    }
    label(ctx, 'COMOVING DISTANCE FROM US · GLY', x0, yb + 30, { color: 'rgba(246,245,236,.28)', size: 6.2, track: .8 });
    label(ctx, conformal ? 'CONFORMAL TIME · GLY' : 'COSMIC TIME · GYR', 12, yt - 12,
      { color: 'rgba(246,245,236,.28)', size: 6.2, track: .8 });

    function xOf(r, kind) {
      var v = kind === 'cone' ? r.chi : kind === 'horizon' ? r.horizon
        : kind === 'event' ? r.event : r.hubCom;
      return X(mode === 'proper' ? v * r.a : v);
    }
    function yOf(r) { return Y(conformal ? r.eta : r.t); }

    function curve(kind, color, width, dash) {
      var pts = [];
      COSMO.rows.forEach(function (r, i) {
        if (i % 3) return;
        pts.push([xOf(r, kind), yOf(r)]);
      });
      ctx.save();
      if (dash) ctx.setLineDash(dash);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      var started = false;
      pts.forEach(function (q) {
        var inside = q[0] >= x0 - 1 && q[0] <= x1 + 1;
        if (!inside) { started = false; return; }
        if (!started) { ctx.moveTo(q[0], q[1]); started = true; } else ctx.lineTo(q[0], q[1]);
      });
      ctx.stroke();
      ctx.restore();
    }

    /* comoving galaxies: fixed χ, so vertical in comoving and conformal,
       and a·χ (a fan) in proper distance */
    [8, 20, 34, 46].forEach(function (chi) {
      var pts = [];
      COSMO.rows.forEach(function (r, i) {
        if (i % 4) return;
        pts.push([X(mode === 'proper' ? chi * r.a : chi), yOf(r)]);
      });
      ctx.save();
      ctx.strokeStyle = 'rgba(246,245,236,.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      pts.forEach(function (q, i) { i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); });
      ctx.stroke();
      ctx.restore();
    });

    curve('hub', 'rgba(143,208,160,.60)', 1, [3, 3]);
    curve('event', 'rgba(185,169,221,.60)', 1, [1, 3]);
    curve('horizon', 'rgba(143,182,232,.85)', 1.4);
    curve('cone', 'rgba(246,245,236,.95)', 1.8);

    /* our worldline, and the "now" line where the cone closes */
    hairline(ctx, x0, yb, x0, yt, 'rgba(233,107,66,.95)', 1.8);
    if (!conformal) {
      ctx.save();
      ctx.setLineDash([4, 4]);
      hairline(ctx, x0, Y(AGE_NOW), x1, Y(AGE_NOW), 'rgba(233,107,66,.30)', 1);
      ctx.restore();
      label(ctx, 'now · 13.79 Gyr', x1 - 4, Y(AGE_NOW) - 6, { color: 'rgba(233,107,66,.75)', size: 6.4, align: 'right' });
    }
    label(ctx, 'us', x0 + 5, yt - 5, { color: W.orange, size: 6.6 });
    label(ctx, 'the Big Bang', x1 - 4, narrow ? yb - 18 : yb + 14,
      { color: 'rgba(246,245,236,.42)', size: 6.4, align: 'right' });

    /* plate 04's emitters, sitting on the light cone — only where they do not
       pile into the origin (that is what the offset below is for) */
    if (mode !== 'proper') {
      var ladders = 0;
      LIGHT_ROWS.forEach(function (r) {
        if (r.local) return;
        var a = 1 / (1 + r.z);
        var xv = X(comovingGly(r.z)), yv = Y(ageAtZ(r.z));
        dot(ctx, xv, yv, 2.2, 'rgba(246,245,236,.9)');
        var name = r.id === 'cmb' ? 'the CMB' : r.id === 'sun' ? "the Sun's gas"
          : r.id === 'gnz11' ? 'GN-z11' : 'z = 6';
        var lift = ladders * 11;
        var right = xv > x1 - 70;
        label(ctx, name, right ? xv - 7 : xv + 6, yv - 5 - lift,
          { color: 'rgba(246,245,236,.55)', size: 6.2, align: right ? 'right' : 'left' });
        ladders++;
      });
    }

    /* the reading column, to the right of the frame */
    var lx = x1 + 22, ly = yt + 4;
    if (!narrow) [['rgba(246,245,236,.95)', 'our past light cone'],
     ['rgba(143,182,232,.90)', 'particle horizon'],
     ['rgba(185,169,221,.90)', 'event horizon'],
     ['rgba(143,208,160,.90)', 'Hubble sphere'],
     ['rgba(233,107,66,.95)', 'us, now']
    ].forEach(function (it, i) {
      hairline(ctx, lx, ly + i * 14, lx + 15, ly + i * 14, it[0], 1.6);
      label(ctx, it[1], lx + 21, ly + i * 14 + 2.2, { color: 'rgba(246,245,236,.55)', size: 6.6 });
    });
    var fy = ly + 92;
    if (!narrow) [['HORIZON NOW', '46.1 Gly', 'rgba(143,182,232,.85)'],
     ['EVENT HORIZON', '16.7 Gly', 'rgba(185,169,221,.85)'],
     ['HUBBLE SPHERE', '14.5 Gly', 'rgba(143,208,160,.85)'],
     ['AGE', '13.79 Gyr', 'rgba(233,107,66,.9)']
    ].forEach(function (f, i) {
      label(ctx, f[0], lx, fy + i * 12, { color: 'rgba(246,245,236,.34)', size: 6, track: .6 });
      label(ctx, f[1], x1 + 136, fy + i * 12, { color: f[2], size: 6.6, align: 'right' });
    });

    /* one paragraph that belongs to the current coordinate system, wrapped to
       whatever column is left of the frame */
    function wrap(text, width) {
      var words = text.split(' '), lines = [], line = '';
      words.forEach(function (word) {
        if ((line + ' ' + word).trim().length > width) { lines.push(line.trim()); line = word; }
        else line += ' ' + word;
      });
      if (line.trim()) lines.push(line.trim());
      return lines;
    }
    var colW = narrow ? 0 : w - lx - 12;
    var note = mode === 'proper'
      ? 'The light cone never leaves the first six billion light-years of proper distance. Light that set out when the universe was small was carried outwards by expansion faster than it could make headway, so the cone swells and then falls back to us — the teardrop.'
      : mode === 'comoving'
        ? 'The galaxies are the four vertical lines: fixed comoving distance, no motion at all. Everything that moves on this panel is light. The cone starts 46 Gly away at the Big Bang and ends on us.'
        : 'Both horizons are straight lines here, and the light cone runs at exactly 45°, because one Gly across is drawn the same length as one Gly up. The triangle they enclose is everything that could ever have influenced us.';
    if (!narrow) {
      var chars = Math.max(30, Math.floor(colW / 4.05));
      var lines = wrap(note, chars);
      lines.forEach(function (line, i) {
        label(ctx, line, lx, (mode === 'conformal' ? yb - 74 : yb - 12) - (lines.length - 1 - i) * 10.4,
          { color: 'rgba(246,245,236,.34)', size: 6.2 });
      });
    }

    /* the widest point of the teardrop is the number worth pointing at */
    if (mode === 'proper') {
      var best = COSMO.rows[0];
      COSMO.rows.forEach(function (r) { if (r.chi * r.a > best.chi * best.a) best = r; });
      var bx = X(best.chi * best.a), byy = Y(best.t);
      hairline(ctx, bx, byy, bx + 14, byy - 22, 'rgba(246,245,236,.30)');
      chip(ctx, 'the widest the cone ever gets: ' + (best.chi * best.a).toFixed(2) + ' Gly', bx + 18, byy - 26,
        { color: 'rgba(246,245,236,.55)', size: 6.6 });
      dot(ctx, bx, byy, 1.8, 'rgba(246,245,236,.7)');
    }
    if (mode === 'conformal') {
      chip(ctx, '45°', X(24) + 10, Y(24) + 14, { color: 'rgba(246,245,236,.55)', size: 7.4 });
    }
  }

  /* ---------------------------------------------------------
     mounting
     --------------------------------------------------------- */
  var plates = {};

  function drawAll() {
    if (plates.corridor) plateCorridor(plates.corridor);
    if (plates.ruler) plateRuler(plates.ruler);
    if (plates.calendar) plateCalendar(plates.calendar);
    if (plates.light) plateLight(plates.light);
    if (plates.axis) plateAxis(plates.axis);
    if (plates.web) plateWeb(plates.web);
    if (plates.spacetime) plateSpacetime(plates.spacetime);
  }

  /* the page must survive a canvas that cannot draw: the same fifteen
     stations, as a table, built from the same array the corridor uses */
  function buildTable() {
    var host = document.querySelector('[data-time-table]');
    if (!host || host.querySelector('table')) return;
    var table = document.createElement('table');
    table.className = 'tl-table';
    var cap = document.createElement('caption');
    cap.textContent = 'Fifteen stations, the numbers the corridor draws. Temperature and the share of ' +
      'cosmic time are computed from the same data as the plates.';
    table.appendChild(cap);
    var head = document.createElement('thead');
    var hr = document.createElement('tr');
    ['#', 'Station', 'Date', 'Temperature then', 'How this date is known', 'Share of cosmic time']
      .forEach(function (h) { var th = document.createElement('th'); th.textContent = h; hr.appendChild(th); });
    head.appendChild(hr); table.appendChild(head);
    var body = document.createElement('tbody');
    STATIONS.forEach(function (st, i) {
      var tr = document.createElement('tr');
      var cells = [];
      var c0 = document.createElement('td'); c0.textContent = String(i + 1).padStart(2, '0'); cells.push(c0);
      var c1 = document.createElement('td'); c1.className = 'name';
      c1.appendChild(document.createTextNode(st.name + ' '));
      var ar = document.createElement('span'); ar.className = 'ar'; ar.dir = 'rtl'; ar.lang = 'ar';
      ar.textContent = st.ar; c1.appendChild(ar); cells.push(c1);
      var c2 = document.createElement('td'); c2.textContent = st.date; cells.push(c2);
      var c3 = document.createElement('td'); c3.textContent = st.temp; cells.push(c3);
      var c4 = document.createElement('td'); c4.className = 'known'; c4.textContent = st.known; cells.push(c4);
      var fr = fraction(st.t);
      var c5 = document.createElement('td');
      c5.textContent = fr >= 0.999 ? '99.99 %' : fr >= 0.01 ? (fr * 100).toFixed(1) + ' %'
        : fr >= 1e-6 ? (fr * 100).toFixed(4) + ' %' : '0.0000 %';
      cells.push(c5);
      cells.forEach(function (c) { tr.appendChild(c); });
      body.appendChild(tr);
    });
    table.appendChild(body);
    host.appendChild(table);
  }

  function paintPanel() {
    var s = STATIONS[nearestStation(state.u).index];
    if (state.sel) {
      var found = STATIONS.filter(function (x) { return x.id === state.sel; })[0];
      if (found) s = found;
    }
    var i = STATIONS.indexOf(s) + 1;
    var setTxt = function (sel, txt) { var el = document.querySelector(sel); if (el) el.textContent = txt; };
    setTxt('[data-time-n]', String(i).padStart(2, '0') + ' / 15');
    setTxt('[data-time-date]', s.date);
    setTxt('[data-time-name]', s.name);
    setTxt('[data-time-ar]', s.ar);
    setTxt('[data-time-text]', s.text);
    setTxt('[data-time-fact]', s.fact);
    setTxt('[data-time-temp]', s.temp);
    setTxt('[data-time-known]', s.known);
    var frac = fraction(s.t);
    setTxt('[data-time-frac]', frac >= 0.999 ? '99.99 %' :
      frac >= 0.01 ? (frac * 100).toFixed(1) + ' %' :
      frac >= 1e-6 ? (frac * 100).toFixed(4) + ' %' :
      '0.0000 %');
    document.querySelectorAll('[data-station]').forEach(function (b) {
      var on = b.getAttribute('data-station') === s.id;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var sl = document.querySelector('#timeline-scrub');
    if (sl) {
      sl.value = String(Math.round(state.u * 1000));
      sl.setAttribute('aria-valuetext', s.name + ', ' + s.date);
    }
  }

  /* a station is addressable — #timeline/stars is a shareable URL, which is
     the one internet-native thing every project in the research had */
  function hashStation() {
    var m = String(location.hash || '').replace(/^#+/, '').match(/^timeline\/([a-z]+)$/i);
    if (!m) return null;
    var want = m[1].toLowerCase();
    var found = STATIONS.filter(function (s) { return s.id === want; })[0];
    return found ? found.id : null;
  }
  function pushHash(id) {
    try {
      var h = (location.hash || '').replace(/^#+/, '');
      if (h.split('/')[0] !== 'timeline') return;
      var want = 'timeline/' + id;
      if (h === want) return;
      history.replaceState(null, '', '#' + want);
    } catch (e) { /* a sandboxed frame may refuse; the page still works */ }
  }

  function select(id, opts) {
    var idx = -1;
    STATIONS.forEach(function (s, i) { if (s.id === id) idx = i; });
    if (idx < 0) return;
    state.sel = id;
    if (!opts || opts.jump !== false) {
      var to = STATIONS[idx].u;
      var from = camU();
      state.u = to;
      flyTo(to, from);
    }
    pushHash(id);
    paintPanel();
    drawAll();
  }

  function scrub(u) {
    fly = null;
    state.u = Math.max(0, Math.min(1, u));
    state.sel = null;
    paintPanel();
    drawAll();
  }

  function play(on) {
    if (REDUCED) return;
    state.playing = !!on;
    fly = null;
    if (state.playing) state.sel = null;
    var btn = document.querySelector('#timeline-play');
    if (btn) {
      btn.textContent = state.playing ? 'Pause' : 'Play the thirteen billion years';
      btn.setAttribute('aria-pressed', state.playing ? 'true' : 'false');
    }
    if (state.playing) {
      /* the tour is a camera move, not a slideshow: it swings a little as it
         goes and hands the reader their own angles back when it stops */
      state.yawBase = state.yaw;
      state.pitchBase = state.pitch;
      state.t0 = performance.now() - state.u * 22000;
      lastU = state.u; lastT = performance.now();
      loop();
    } else {
      if (typeof state.yawBase === 'number') { state.yaw = state.yawBase; state.pitch = state.pitchBase; }
      state.yawBase = state.pitchBase = null;
      state.speed = 0;
      state.roll = 0;
      drawAll();
    }
  }

  var lastU = null, lastT = 0;
  function loop() {
    if (!state.playing) return;
    var now = performance.now();
    var u = ((now - state.t0) % 22000) / 22000;
    var dt = Math.max(8, now - lastT);
    lastT = now;

    /* speed drives the lens, the streaks and the vignette weight */
    var du = lastU === null ? 0 : u - lastU;
    if (du < -0.5) du += 1;               /* wrapped round to the Big Bang */
    if (du > 0.5) du -= 1;
    var target = Math.min(1, (Math.abs(du) / dt) * 12000);
    state.speed += (target - state.speed) * 0.22;

    /* the swing, and the bank into it */
    if (!REDUCED && typeof state.yawBase === 'number') {
      var beforeYaw = state.yaw;
      state.yaw = Math.max(-0.75, Math.min(0.75, state.yawBase + 0.26 * Math.sin(u * 11.5)));
      state.pitch = Math.max(-0.5, Math.min(0.6, state.pitchBase + 0.05 * Math.sin(u * 7.1)));
      var dyaw = state.yaw - beforeYaw;
      state.roll += ((Math.max(-0.13, Math.min(0.13, dyaw * 26))) - state.roll) * 0.3;
    }

    /* a ring the camera has just flown through pulses */
    if (du > 0 && du < 0.05) {
      STATIONS.forEach(function (st) {
        if (st.u > (lastU === null ? u : lastU) && st.u <= u) state.pulses[st.id] = now;
      });
    }
    lastU = u;

    if (state.sel) state.sel = null;
    state.u = u;
    paintPanel();
    drawAll();
    requestAnimationFrame(loop);
  }

  function hitTest(ev, cv) {
    var box = cv.getBoundingClientRect();
    var mx = ev.clientX - box.left, my = ev.clientY - box.top;
    var w = box.width, h = box.height;
    var focal = Math.min(w * 0.62, h * 1.42) * (1 - 0.13 * (state.speed || 0));
    var cam = camera();
    var best = null, bestD = 1e9;
    STATIONS.forEach(function (s) {
      var p = project([0, 0, s.u * LEN], cam, w, h, focal);
      if (!p) return;
      var R = ringRadius(s.u) * p.s;
      var d = Math.abs(Math.hypot(mx - p.x, my - p.y) - R);
      if (d < 26 && d < bestD) { bestD = d; best = s; }
    });
    return best;
  }

  function mount() {
    palette();
    var cv = document.querySelector('canvas[data-time="corridor"]');
    if (!cv) return;
    plates.corridor = cv;
    plates.ruler = document.querySelector('canvas[data-time="ruler"]');
    plates.calendar = document.querySelector('canvas[data-time="calendar"]');
    plates.light = document.querySelector('canvas[data-time="light"]');
    plates.axis = document.querySelector('canvas[data-time="axis"]');
    plates.web = document.querySelector('canvas[data-time="web"]');
    plates.spacetime = document.querySelector('canvas[data-time="spacetime"]');

    var pinch = null, drag = null;

    cv.addEventListener('pointerdown', function (ev) {
      cv.setPointerCapture && cv.setPointerCapture(ev.pointerId);
      drag = { x: ev.clientX, y: ev.clientY, yaw: state.yaw, pitch: state.pitch, moved: 0 };
    });
    cv.addEventListener('pointermove', function (ev) {
      if (!drag) return;
      var dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
      drag.moved = Math.max(drag.moved, Math.abs(dx) + Math.abs(dy));
      state.yaw = Math.max(-0.75, Math.min(0.75, drag.yaw + dx * 0.004));
      state.pitch = Math.max(-0.5, Math.min(0.6, drag.pitch - dy * 0.003));
      drawAll();
    });
    cv.addEventListener('pointermove', function (ev) {
      if (drag) return;
      var s = hitTest(ev, cv);
      var id = s ? s.id : null;
      if (id !== state.hover) {
        state.hover = id;
        cv.style.cursor = id ? 'pointer' : 'grab';
        drawAll();
      }
    });
    cv.addEventListener('pointerleave', function () {
      if (state.hover) { state.hover = null; cv.style.cursor = ''; drawAll(); }
    });
    cv.addEventListener('pointerup', function (ev) {
      if (drag && drag.moved < 6) {
        var s = hitTest(ev, cv);
        if (s) select(s.id);
      }
      drag = null;
    });
    cv.addEventListener('pointercancel', function () { drag = null; });
    cv.addEventListener('wheel', function (ev) {
      ev.preventDefault();
      state.sel = null;
      scrub(state.u + (ev.deltaY > 0 ? 0.022 : -0.022));
    }, { passive: false });

    /* plate 07 — the run: a growth slider, and a button that plays it */
    var growthEl = document.querySelector('#timeline-growth');
    var playBtn = document.querySelector('[data-web="play"]');

    function webSync() {
      if (growthEl) {
        growthEl.value = String(Math.round(WEB.growth * 100));
        growthEl.setAttribute('aria-valuetext', 'growth ' + WEB.growth.toFixed(2) + ', redshift about ' +
          (WEB.growth > 0.02 ? Math.round(1 / WEB.growth - 1) : 40));
      }
      if (plates.web) plateWeb(plates.web);
    }
    if (growthEl) {
      growthEl.addEventListener('input', function () {
        WEB.playing = false;
        if (playBtn) { playBtn.textContent = 'Run it'; playBtn.setAttribute('aria-pressed', 'false'); }
        WEB.growth = Math.max(0.02, Math.min(1.6, Number(growthEl.value) / 100));
        if (plates.web) plateWeb(plates.web);
      });
    }
    function runWeb() {
      if (!WEB.playing || REDUCED) return;
      var t = ((performance.now() - WEB.t0) % 11000) / 11000;
      WEB.growth = 0.04 + t * 1.5;
      webSync();
      requestAnimationFrame(runWeb);
    }
    document.querySelectorAll('[data-web]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.getAttribute('data-web') === 'play') {
          WEB.playing = !WEB.playing;
          b.textContent = WEB.playing ? 'Pause' : 'Run it';
          b.setAttribute('aria-pressed', WEB.playing ? 'true' : 'false');
          if (WEB.playing) {
            WEB.t0 = performance.now() - ((WEB.growth - 0.04) / 1.5) * 11000;
            runWeb();
          }
        } else {
          WEB.playing = false;
          if (playBtn) { playBtn.textContent = 'Run it'; playBtn.setAttribute('aria-pressed', 'false'); }
          WEB.growth = 0.06;
          webSync();
        }
      });
    });
    if (playBtn && !plates.web) playBtn.disabled = true;

    /* plate 06 — the axis itself: zoom about the cursor, drag to pan,
       drag the band to travel, click a dot to take the corridor there */
    if (plates.axis) {
      var acv = plates.axis;
      var adrag = null;

      var axisGeom = function () {
        var b = acv.getBoundingClientRect();
        return { w: b.width, h: b.height, x0: axisGutter(b.width), x1: b.width - 16 };
      };
      var axisPick = function (ev) {
        var g = axisGeom(), b = acv.getBoundingClientRect();
        var mx = ev.clientX - b.left, my = ev.clientY - b.top;
        var best = null, bd = 1e9;
        STATIONS.forEach(function (st) {
          var lg = logOf(st.t);
          if (lg < axis.lo - 0.05 || lg > axis.hi + 0.05) return;
          var x = axisXOf(lg, g.x0, g.x1);
          var y = axisLaneY(g.w, g.h, laneOf(st));
          var d = Math.sqrt((mx - x) * (mx - x) + (my - y) * (my - y));
          if (d < 20 && d < bd) { bd = d; best = st; }
        });
        return best;
      };

      acv.addEventListener('wheel', function (ev) {
        ev.preventDefault();
        var g = axisGeom(), b = acv.getBoundingClientRect();
        var x = Math.max(g.x0 + 0.5, Math.min(g.x1 - 0.5, ev.clientX - b.left));
        axisZoom(ev.deltaY > 0 ? 1.16 : 1 / 1.16, axisLogAt(x, g.x0, g.x1));
        drawAll();
      }, { passive: false });

      acv.addEventListener('pointerdown', function (ev) {
        acv.setPointerCapture && acv.setPointerCapture(ev.pointerId);
        var b = acv.getBoundingClientRect();
        var my = ev.clientY - b.top;
        adrag = {
          x: ev.clientX, y: my, moved: 0, band: my > 36 && my < 66,
          lo: axis.lo, hi: axis.hi, span: axisSpan()
        };
      });

      acv.addEventListener('pointermove', function (ev) {
        if (!adrag) return;
        var g = axisGeom(), b = acv.getBoundingClientRect();
        var dx = ev.clientX - adrag.x;
        adrag.moved = Math.max(adrag.moved, Math.abs(dx) + Math.abs(ev.clientY - b.top - adrag.y));
        if (adrag.band) {
          var centre = axisLogAt(Math.max(g.x0, Math.min(g.x1, ev.clientX - b.left)), g.x0, g.x1);
          axisSet(centre - adrag.span / 2, centre + adrag.span / 2);
        } else {
          var dlog = -(dx / (g.x1 - g.x0)) * adrag.span;
          axisSet(adrag.lo + dlog, adrag.lo + dlog + adrag.span);
        }
        drawAll();
      });

      acv.addEventListener('pointerup', function (ev) {
        if (adrag && adrag.moved < 6 && !adrag.band) {
          var st = axisPick(ev);
          if (st) select(st.id);
        }
        adrag = null;
      });
      acv.addEventListener('pointercancel', function () { adrag = null; });

      acv.addEventListener('dblclick', function (ev) {
        ev.preventDefault();
        axisReset();
        drawAll();
      });

      acv.addEventListener('keydown', function (ev) {
        var step = axisSpan() * 0.18, mid = (axis.lo + axis.hi) / 2, used = true;
        if (ev.key === '+' || ev.key === '=') axisZoom(1 / 1.4, mid);
        else if (ev.key === '-' || ev.key === '_') axisZoom(1.4, mid);
        else if (ev.key === '0') axisReset();
        else if (ev.key === 'ArrowLeft') axisPan(-step);
        else if (ev.key === 'ArrowRight') axisPan(step);
        else used = false;
        if (used) { ev.preventDefault(); drawAll(); }
      });

      document.querySelectorAll('[data-axis]').forEach(function (b) {
        b.addEventListener('click', function () {
          var what = b.getAttribute('data-axis');
          var mid = (axis.lo + axis.hi) / 2;
          if (what === 'in') axisZoom(1 / 1.6, mid);
          else if (what === 'out') axisZoom(1.6, mid);
          else axisReset();
          drawAll();
        });
      });
    }

    /* ---------------------------------------------------------
       the cinema: a full-screen tour, and the keyboard that
       drives every other way of moving down the corridor
       --------------------------------------------------------- */
    var hostEl = cv.parentElement || cv;
    var cineBtn = document.querySelector('[data-cinema]');

    function setCinemaLabel(on) {
      if (!cineBtn) return;
      cineBtn.textContent = on ? 'Leave cinema' : 'Cinema';
      cineBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    function toggleCinema() {
      try {
        if (document.fullscreenElement) {
          if (document.exitFullscreen) document.exitFullscreen();
          return;
        }
        if (hostEl.requestFullscreen) {
          var rq = hostEl.requestFullscreen();
          if (rq && rq.catch) rq.catch(function () { play(!state.playing); });
          return;
        }
      } catch (e) { /* a blocked full screen is not a broken page */ }
      play(!state.playing);
    }
    if (cineBtn) cineBtn.addEventListener('click', toggleCinema);
    document.addEventListener('fullscreenchange', function () {
      var on = !!document.fullscreenElement && document.fullscreenElement === hostEl;
      setCinemaLabel(on);
      if (on) play(true);
      setTimeout(drawAll, 80);
    });

    cv.addEventListener('keydown', function (ev) {
      var here = state.sel || nearestStation(state.u).id;
      var idx = 0;
      STATIONS.forEach(function (st, j) { if (st.id === here) idx = j; });
      if (ev.key === ' ' || ev.key === 'Spacebar') { ev.preventDefault(); play(!state.playing); }
      else if (ev.key === 'ArrowRight') { ev.preventDefault(); if (idx < 14) select(STATIONS[idx + 1].id); }
      else if (ev.key === 'ArrowLeft') { ev.preventDefault(); if (idx > 0) select(STATIONS[idx - 1].id); }
      else if (ev.key === 'Home') { ev.preventDefault(); select('planck'); }
      else if (ev.key === 'End') { ev.preventDefault(); select('now'); }
      else if (ev.key === 'f' || ev.key === 'F') { ev.preventDefault(); toggleCinema(); }
    });

    document.querySelectorAll('[data-station]').forEach(function (b) {
      b.addEventListener('click', function () { select(b.getAttribute('data-station')); });
    });

    var sl = document.querySelector('#timeline-scrub');
    if (sl) sl.addEventListener('input', function () { state.sel = null; scrub(Number(sl.value) / 1000); });

    var pb = document.querySelector('#timeline-play');
    if (pb) pb.addEventListener('click', function () { play(!state.playing); });

    window.addEventListener('keydown', function (ev) {
      var t = ev.target && ev.target.tagName;
      if (t === 'INPUT' || t === 'TEXTAREA') return;
      var i = STATIONS.findIndex ? STATIONS.findIndex(function (s) { return s.id === state.sel; }) : -1;
      if (i < 0) i = nearestStation(state.u).index;
      if (ev.key === 'ArrowRight') { select(STATIONS[Math.min(STATIONS.length - 1, i + 1)].id); ev.preventDefault(); }
      else if (ev.key === 'ArrowLeft') { select(STATIONS[Math.max(0, i - 1)].id); ev.preventDefault(); }
      else if (ev.key === 'Home') { select(STATIONS[0].id); ev.preventDefault(); }
      else if (ev.key === 'End') { select(STATIONS[STATIONS.length - 1].id); ev.preventDefault(); }
      else if (ev.key === ' ' && document.activeElement === cv) { play(!state.playing); ev.preventDefault(); }
    });

    if (hashStation()) select(hashStation());
    else if (window.__TIMELINE_STATE__) {
      var st = window.__TIMELINE_STATE__;
      if (typeof st.u === 'number') state.u = st.u;
      if (typeof st.yaw === 'number') state.yaw = st.yaw;
      if (typeof st.pitch === 'number') state.pitch = st.pitch;
      if (st.sel) state.sel = st.sel;
      if (typeof st.speed === 'number') state.speed = st.speed;
      if (typeof st.roll === 'number') state.roll = st.roll;
      if (st.pulses) state.pulses = st.pulses;
      if (typeof st.playing === 'boolean') state.playing = st.playing;
    }

    paintPanel();
    drawAll();

    document.querySelectorAll('[data-spacetime]').forEach(function (b) {
      b.addEventListener('click', function () {
        SPACETIME.mode = b.getAttribute('data-spacetime');
        document.querySelectorAll('[data-spacetime]').forEach(function (o) {
          var on = o === b;
          o.classList.toggle('is-on', on);
          o.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        drawAll();
      });
    });

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) drawAll(); });
      }, { rootMargin: '120px' });
      io.observe(plates.corridor);
    }
    if ('MutationObserver' in window) {
      new MutationObserver(function () { drawAll(); })
        .observe(document.querySelector('#timeline'), { attributes: true, attributeFilter: ['class'] });
    }
    var t = null;
    window.addEventListener('hashchange', function () {
      var id = hashStation();
      if (id && id !== state.sel) select(id);
    });
    window.addEventListener('resize', function () {
      clearTimeout(t); t = setTimeout(drawAll, 140);
    });
    buildTable();
    window.__WING_TIMELINE_REDRAW__ = drawAll;

    /* the web's run is built off the critical path, then the plate redraws */
    if (!WEB_SIM && !WEB_PENDING) {
      WEB_PENDING = true;
      var build = function () {
        WEB_SIM = buildWeb();
        WEB_PENDING = false;
        if (plates.web) plateWeb(plates.web);
      };
      if (window.requestIdleCallback) setTimeout(build, 180);
      else setTimeout(build, 120);
    }
  }

  window.WingTimeline = {
    stations: STATIONS, segments: SEGMENTS, state: state,
    select: select, scrub: scrub, play: play,
    logPos: logPos, calendarDay: calendarDay, fraction: fraction,
    light: LIGHT_ROWS, comovingGly: comovingGly, ageAtZ: ageAtZ, heat: heat, heatU: heatU,
    spacetime: SPACETIME, cosmo: COSMO, modes: SP_MODES,
    timeAt: timeAt, ageText: ageText, hashStation: hashStation,
    axis: {
      window: function () { return { lo: axis.lo, hi: axis.hi, span: axisSpan(), full: axisIsFull() }; },
      set: axisSet, zoom: axisZoom, pan: axisPan, reset: axisReset,
      step: function (px, gap) { return axisStep(axisSpan(), px, gap); },
      ticks: function (px, gap) { return axisTickDecades(axisStep(axisSpan(), px, gap)); },
      lanes: LANES, counts: axisCounts, gutter: axisGutter
    },
    web: {
      build: function () { if (!WEB_SIM) WEB_SIM = buildWeb(); if (plates.web) plateWeb(plates.web); return !!WEB_SIM; },
      growth: function () { return WEB.growth; },
      setGrowth: function (g) { WEB.growth = Math.max(0.02, Math.min(1.6, g)); if (plates.web) plateWeb(plates.web); return WEB.growth; },
      stats: function () {
        var f = webField(WEB.growth);
        return { particles: WEB_SIM.N, modes: WEB_SIM.modes, sigma: f.sigma, voidFrac: f.voidFrac, peak: f.max / f.mean, boxMpc: WEB_BOX_MPC };
      },
      field: function () { return webField(WEB.growth); },
      sim: function () { return WEB_SIM; }
    },
    fly: function () { return fly ? { from: fly.from, to: fly.to, u: fly.u } : null; },
    ease: easeInOut,
    nearest: function (u) { return nearestStation(u); },
    T_NOW: T_NOW, LOG_MIN: LOG_MIN, LOG_MAX: LOG_MAX
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
