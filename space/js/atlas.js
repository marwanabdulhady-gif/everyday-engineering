/* =========================================================
   SKY ATLAS — nine plates for the Space Wing
   ---------------------------------------------------------
   Each plate is a small, self-contained drawing of one idea from
   Astronomy For Dummies (Maran & Fienberg) — the book the Ketab
   Podcast read chapter by chapter in the Space Wing's source video.
   Nothing here loads an image: the sky is drawn, so the plates stay
   sharp at any width and weigh nothing.

   Conventions, so the plates read as one set:
     · cream type, hairline rules, orange for "look here"
     · one label style, mono, letter-spaced, uppercase
     · every canvas is role="img" with a sentence in aria-label
     · prefers-reduced-motion stops every animation, and a plate
       that is offscreen draws nothing at all
     · no Arabic inside a canvas: canvas text does not shape or join
       Arabic letters, so every Arabic name lives in the HTML chips
   ========================================================= */
(function () {
  'use strict';
  if (window.__WING_ATLAS__) return;
  window.__WING_ATLAS__ = true;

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
    W.disp = '"Space Grotesk", system-ui, sans-serif';
  }

  var REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     small drawing helpers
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
      /* canvas has no letter-spacing, so step the glyphs */
      var chars = String(text).split(''), widths = [], total = 0, i, cw;
      ctx.textAlign = 'left';
      for (i = 0; i < chars.length; i++) { cw = ctx.measureText(chars[i]).width; widths.push(cw); total += cw + opts.track; }
      var cx = opts.align === 'right' ? x - total + opts.track : opts.align === 'center' ? x - total / 2 : x;
      for (i = 0; i < chars.length; i++) { ctx.fillText(chars[i], cx, y); cx += widths[i] + opts.track; }
    } else {
      ctx.textAlign = opts.align || 'left';
      ctx.fillText(text, x, y);
    }
    ctx.restore();
  }

  function hairline(ctx, x1, y1, x2, y2, color) {
    ctx.save();
    ctx.strokeStyle = color || W.line;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  function dot(ctx, x, y, r, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /* a soft glow: a radial gradient with four stops, so the edge is gone
     instead of being a circle someone can point at */
  function glow(ctx, x, y, r, rgb, strength) {
    ctx.save();
    var g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(' + rgb + ',' + (strength || .5) + ')');
    g.addColorStop(.42, 'rgba(' + rgb + ',' + ((strength || .5) * .42) + ')');
    g.addColorStop(.72, 'rgba(' + rgb + ',' + ((strength || .5) * .14) + ')');
    g.addColorStop(1, 'rgba(' + rgb + ',0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function rand(seed) {
    var s = seed;
    return function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
  }

  function sparkle(ctx, w, h, n, seed, alpha) {
    var r = rand(seed);
    for (var i = 0; i < n; i++) {
      var x = r() * w, y = r() * h, s = r();
      ctx.globalAlpha = (alpha || .5) * (.35 + s * .65);
      dot(ctx, x, y, .5 + s * 1.1, W.cream);
    }
    ctx.globalAlpha = 1;
  }

  /* ---------------------------------------------------------
     01 · NAMING THE SKY — Orion, drawn from its own stars
     --------------------------------------------------------- */
  var ORION = [
    { n: 'Betelgeuse', x: .30, y: .31, m: .5 },
    { n: 'Meissa', x: .47, y: .17, m: 3.4 },
    { n: 'Bellatrix', x: .66, y: .28, m: 1.6 },
    { n: 'Alnitak', x: .43, y: .53, m: 1.7 },
    { n: 'Alnilam', x: .50, y: .505, m: 1.7 },
    { n: 'Mintaka', x: .57, y: .48, m: 2.2 },
    { n: 'Saiph', x: .36, y: .80, m: 2.1 },
    { n: 'Rigel', x: .70, y: .77, m: .1 }
  ];
  var ORION_LINES = [[0, 3], [2, 5], [3, 4], [4, 5], [3, 6], [5, 7], [0, 1], [1, 2]];

  function plateOrion(ctx, w, h, t, hot) {
    sparkle(ctx, w, h, 90, 7, .35);
    var px = function (s) { return s.x * w; }, py = function (s) { return s.y * h; };
    /* the sword, and the nebula at its lower end */
    ctx.save();
    ctx.strokeStyle = W.lineHi;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(.50 * w, .57 * h); ctx.lineTo(.52 * w, .70 * h); ctx.stroke();
    ctx.restore();
    glow(ctx, .515 * w, .645 * h, Math.min(w, h) * .17, '167,139,250', .38);

    ORION_LINES.forEach(function (pair) {
      var a = ORION[pair[0]], b = ORION[pair[1]];
      hairline(ctx, px(a), py(a), px(b), py(b), W.lineHi);
    });
    ORION.forEach(function (s, i) {
      var r = 6.2 - s.m * .95;
      var isHot = hot === i;
      ctx.save();
      ctx.globalAlpha = REDUCED ? 1 : .86 + .14 * Math.sin(t / 900 + i);
      if (isHot) glow(ctx, px(s), py(s), r * 4.5, '233,107,66', .55);
      dot(ctx, px(s), py(s), r, isHot ? W.orange : W.cream);
      ctx.restore();
      if (isHot) {
        var right = s.x < .58;
        label(ctx, s.n.toUpperCase(), px(s) + (right ? r + 9 : -r - 9), py(s) - 5, {
          color: W.cream, track: 1.1, align: right ? 'left' : 'right'
        });
        label(ctx, 'MAG ' + s.m.toFixed(1), px(s) + (right ? r + 9 : -r - 9), py(s) + 6, {
          color: W.creamDim, size: 8, align: right ? 'left' : 'right'
        });
      }
    });
    label(ctx, 'THE BELT', .62 * w, .44 * h, { color: W.creamDim, track: 1.4 });
    label(ctx, 'ORION', .035 * w, .93 * h, { color: W.creamDim, track: 2 });
    label(ctx, 'ORION NEBULA', .515 * w, .80 * h, { color: W.creamDim, size: 8, track: 1.2, align: 'center' });
  }

  /* ---------------------------------------------------------
     02 · HOW BRIGHT IS THAT? — the magnitude ladder, as rows
     --------------------------------------------------------- */
  var MAG = [
    { v: -26.7, n: 'The Sun', hot: true },
    { v: -12.7, n: 'Full Moon' },
    { v: -4.6, n: 'Venus' },
    { v: -1.5, n: 'Sirius' },
    { v: 0, n: 'Vega' },
    { v: 6, n: 'Naked-eye limit', hot: true },
    { v: 9.5, n: '7×50 binoculars' },
    { v: 14, n: '200 mm telescope' },
    { v: 31, n: 'Hubble limit' }
  ];

  function plateMagnitude(ctx, w, h) {
    var padL = 10, padR = 10;
    var rowH = (h - 38 - 18) / MAG.length;
    var nameW = Math.min(w * .40, 150);
    var numW = 44;
    var barX = padL + nameW + 10;
    var barMax = Math.max(40, w - barX - numW - padR);
    var BRIGHT = -26.7, FAINT = 31;

    label(ctx, 'MAGNITUDE', padL, 16, { color: W.cream, track: 1.8 });
    label(ctx, 'a smaller number is a brighter thing', padL, 29, { color: W.creamDim, size: 8.5 });

    MAG.forEach(function (m, i) {
      var y = 38 + rowH * (i + .5);
      var frac = (FAINT - m.v) / (FAINT - BRIGHT);
      var bar = Math.max(2, barMax * frac);
      hairline(ctx, barX, y, barX + barMax, y, 'rgba(246,245,236,.10)');
      ctx.save();
      ctx.fillStyle = m.hot ? W.orange : 'rgba(246,245,236,.55)';
      ctx.fillRect(barX, y - 2, bar, 4);
      ctx.restore();
      dot(ctx, barX + bar, y, 2.2, m.hot ? W.orange : W.cream);
      label(ctx, m.n, padL, y, { color: m.hot ? W.cream : W.creamSoft, size: 9.5 });
      label(ctx, (m.v > 0 ? '+' : '') + m.v.toFixed(1), w - padR, y, {
        color: m.hot ? W.orange : W.creamDim, size: 9, align: 'right'
      });
    });
    label(ctx, 'five steps = 100× in brightness', w - padR, h - 7, { color: W.creamDim, size: 8.5, align: 'right' });
  }

  /* ---------------------------------------------------------
     03 · TWENTY MINUTES IN THE DARK — dark adaptation
     --------------------------------------------------------- */
  function plateDark(ctx, w, h) {
    var padL = 38, padR = 18, top = 26, bot = 42;
    var x0 = padL, x1 = w - padR, y0 = top, y1 = h - bot;
    hairline(ctx, x0, y1, x1, y1, W.lineHi);
    hairline(ctx, x0, y0, x0, y1, W.lineHi);
    label(ctx, 'SENSITIVITY', x0 + 6, y0 - 10, { color: W.creamDim, size: 8.5, track: 1.3 });
    var px = function (m) { return x0 + (x1 - x0) * (m / 30); };
    var py = function (s) { return y1 - (y1 - y0) * s; };
    [10, 20, 30].forEach(function (m) {
      hairline(ctx, px(m), y0, px(m), y1, W.line);
      label(ctx, String(m), px(m), y1 + 10, { color: W.creamDim, size: 8.5, align: 'center' });
    });
    label(ctx, 'MINUTES IN THE DARK', x1, h - 8, { color: W.creamDim, size: 8.5, align: 'right', track: 1.3 });

    function sens(m) {
      if (m < 0) return 0;
      return Math.min(1, .30 * (1 - Math.exp(-m / 1.6)) + .70 * (1 - Math.exp(-Math.pow(m / 9, 2.4))));
    }
    ctx.save();
    ctx.strokeStyle = W.cream;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (var m = 0; m <= 30; m += .5) {
      var X = px(m), Y = py(sens(m));
      m === 0 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y);
    }
    ctx.stroke();
    ctx.restore();

    dot(ctx, px(10), py(sens(10)), 2.8, W.orange);
    label(ctx, '10 min · the rods take over', px(10) + 10, py(sens(10)) + 22, { color: W.orange, size: 8.5 });
    dot(ctx, px(20), py(sens(20)), 2.8, W.orange);
    label(ctx, '20 min · fully adapted', px(20) + 10, py(sens(20)) + 20, { color: W.orange, size: 8.5 });

    /* one white light: a vertical drop back to zero, drawn where it is read */
    var fx = px(26);
    ctx.save();
    ctx.setLineDash([2, 4]);
    ctx.strokeStyle = 'rgba(233,107,66,.75)';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(fx, py(sens(26))); ctx.lineTo(fx, y1); ctx.stroke();
    ctx.restore();
    dot(ctx, fx, py(sens(26)), 2.4, W.orange);
    label(ctx, 'one white light', fx - 6, y1 - 26, { color: W.creamDim, size: 8.5, align: 'right' });
    label(ctx, 'and it starts again', fx - 6, y1 - 15, { color: W.creamDim, size: 8.5, align: 'right' });
  }

  /* ---------------------------------------------------------
     04 · 7 × 50 — what the numbers on the box mean
     --------------------------------------------------------- */
  function plateGlass(ctx, w, h) {
    var cx = w * .34, cy = h * .52, R = Math.min(w * .27, h * .33);
    sparkle(ctx, w, h, 70, 3, .45);
    ctx.save();
    ctx.strokeStyle = W.orange;
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.strokeStyle = W.cream;
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(cx, cy, R * .15, 0, 6.283); ctx.stroke();
    ctx.restore();
    label(ctx, 'BINOCULARS · 7° FIELD OF VIEW', cx, cy - R - 12, { color: W.orange, size: 8.5, align: 'center', track: 1.2 });
    label(ctx, 'A TELESCOPE SEES 1°', cx, cy + R * .15 + 22, { color: W.creamDim, size: 8, align: 'center', track: 1 });

    var x = w * .64, y = h * .34;
    ctx.save();
    ctx.font = '500 ' + Math.min(44, w * .068) + 'px ' + W.disp;
    ctx.fillStyle = W.cream;
    ctx.fillText('7×50', x, y);
    ctx.restore();
    label(ctx, '7 · MAGNIFICATION', x, y + 22, { color: W.creamSoft, size: 8.5, track: 1 });
    label(ctx, '50 · FRONT LENS, MM', x, y + 38, { color: W.creamSoft, size: 8.5, track: 1 });
    label(ctx, 'wide field first —', x, y + 64, { color: W.creamDim, size: 9 });
    label(ctx, 'a telescope can wait', x, y + 78, { color: W.creamDim, size: 9 });
  }

  /* ---------------------------------------------------------
     05 · THE LIGHT YOU SEE IS OLD — six stops, each further
     --------------------------------------------------------- */
  var LY = [
    { n: ['THE SUN'], d: '8 light-minutes' },
    { n: ['PROXIMA', 'CENTAURI'], d: '4.2 light-years' },
    { n: ['SIRIUS'], d: '8.6 light-years' },
    { n: ['PLEIADES'], d: '444 light-years' },
    { n: ['ORION', 'NEBULA'], d: '1,344 light-years' },
    { n: ['ETA', 'CARINAE'], d: '7,500 light-years', hot: true }
  ];

  function plateLightYear(ctx, w, h, t) {
    var padL = 30, padR = 30, y = h * .58;
    var x0 = padL, x1 = w - padR;
    /* six stops need room for two lines of name each; on a phone the
       plate keeps the four that carry the story */
    var stops = w < 560 ? [LY[0], LY[1], LY[4], LY[5]] : LY;
    hairline(ctx, x0, y, x1, y, W.lineHi);
    var step = (x1 - x0) / (stops.length - 1);
    label(ctx, 'EVERY TELESCOPE IS A TIME MACHINE', padL, 16, { color: W.creamDim, size: 8.5, track: 1.4 });
    stops.forEach(function (s, i) {
      var X = x0 + step * i;
      var edgeL = i === 0, edgeR = i === stops.length - 1;
      hairline(ctx, X, y - 5, X, y + 5, s.hot ? W.orange : W.cream);
      dot(ctx, X, y, s.hot ? 3.2 : 2.2, s.hot ? W.orange : W.cream);
      /* names stack upward from a baseline that alternates, so two
         neighbours can never land on each other */
      var base = (i % 2 === 0) ? y - 18 : y - 32;
      s.n.forEach(function (line, li) {
        label(ctx, line, X, base - (s.n.length - 1 - li) * 10, {
          color: s.hot ? W.orange : W.cream, size: 8.5,
          align: edgeL ? 'left' : edgeR ? 'right' : 'center', track: .9
        });
      });
      label(ctx, s.d, X, y + 16, {
        color: W.creamDim, size: 8, align: edgeL ? 'left' : edgeR ? 'right' : 'center'
      });
    });
    /* a photon walking the whole ruler */
    var prog = REDUCED ? 1 : (t % 7000) / 7000;
    var X = x0 + (x1 - x0) * prog;
    ctx.save();
    var g = ctx.createLinearGradient(Math.max(x0, X - 70), y, X, y);
    g.addColorStop(0, 'rgba(246,245,236,0)');
    g.addColorStop(1, W.cream);
    ctx.strokeStyle = g;
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(Math.max(x0, X - 70), y); ctx.lineTo(X, y); ctx.stroke();
    ctx.restore();
    dot(ctx, X, y, 2.4, W.cream);
    label(ctx, 'NOT TO SCALE · EACH STOP IS FURTHER THAN THE LAST', w - padR, h - 8, {
      color: W.creamDim, size: 8, align: 'right', track: 1.1
    });
  }

  /* ---------------------------------------------------------
     06 · WHEN GRAVITY BENDS THE LIGHT — lensing
     --------------------------------------------------------- */
  function plateLens(ctx, w, h) {
    sparkle(ctx, w, h, 60, 11, .34);
    var cx = w * .58, cy = h * .50, R = Math.min(w * .072, h * .21);
    /* a cluster is a haze with galaxies in it, not a white ball: keep the
       veil very thin and let the smudges carry the shape */
    glow(ctx, cx, cy, R * 1.9, '167,139,250', .16);
    glow(ctx, cx, cy, R * .9, '246,245,236', .12);
    var r = rand(23);
    for (var i = 0; i < 15; i++) {
      var a = r() * 6.283, d = R * Math.sqrt(r()) * 1.1;
      var sx = cx + Math.cos(a) * d, sy = cy + Math.sin(a) * d * .72;
      var sz = .8 + r() * 1.5;
      dot(ctx, sx, sy, sz, 'rgba(246,245,236,.85)');
      if (sz > 1.7) glow(ctx, sx, sy, sz * 4, '167,139,250', .3);
    }
    label(ctx, 'GALAXY CLUSTER', cx, cy + R * 1.62, { color: W.creamDim, size: 8, align: 'center', track: 1.2 });

    /* light from one quasar, bent round the mass and arriving four times:
       the control point sits far outside the cluster so each ray clears it */
    var qx = 14, qy = cy;
    /* two rays bend wide, two hug the ring — the nearer a ray passes the more
       it bends, and none of them may be drawn through the cluster */
    [
      { k: -1, drop: .30, bow: 5.6 }, { k: -.36, drop: .16, bow: 2.2 },
      { k: .36, drop: .16, bow: 2.2 }, { k: 1, drop: .30, bow: 5.6 }
    ].forEach(function (ray, i) {
      var sgn = ray.k < 0 ? -1 : 1;
      var ex = w - 10, ey = cy + ray.k * h * ray.drop;
      ctx.save();
      ctx.strokeStyle = i % 2 ? 'rgba(246,245,236,.42)' : 'rgba(233,107,66,.68)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(qx, qy);
      ctx.quadraticCurveTo(cx, cy + sgn * R * ray.bow, ex, ey);
      ctx.stroke();
      ctx.restore();
      dot(ctx, ex, ey, 2.4, i % 2 ? W.cream : W.orange);
    });
    dot(ctx, qx, qy, 3.4, W.orange);
    label(ctx, 'ONE QUASAR', qx + 12, qy + 20, { color: W.orange, size: 8.5, track: 1.1 });
    label(ctx, 'FOUR IMAGES OF IT', 12, 16, { color: W.creamDim, size: 8, track: 1.2 });

    /* the ring: light that bent all the way round */
    ctx.save();
    ctx.strokeStyle = 'rgba(233,107,66,.42)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 5]);
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.45, 0, 6.283); ctx.stroke();
    ctx.restore();
    label(ctx, 'EINSTEIN RING', cx, cy - R * 1.45 - 9, { color: W.creamDim, size: 8, align: 'center', track: 1.2 });
    label(ctx, 'light travels straight — space does not', 12, h - 8, { color: W.creamDim, size: 8.5 });
  }

  /* ---------------------------------------------------------
     07 · EIGHT FACES OF THE MOON
     --------------------------------------------------------- */
  var MOON_NAMES = [['NEW'], ['WAXING', 'CRESCENT'], ['FIRST', 'QUARTER'], ['WAXING', 'GIBBOUS'],
    ['FULL'], ['WANING', 'GIBBOUS'], ['LAST', 'QUARTER'], ['WANING', 'CRESCENT']];

  /* The lit part of a moon is the half of the disc on the sun's side, cut
     back to an ellipse whose half-width is cos(phase). Walking the terminator
     as a sampled curve keeps the crescent smooth; the first version used arc
     sweeps and drew every face full. */
  function moonPhase(ctx, cx, cy, R, phase) {
    var k = Math.cos(phase * Math.PI * 2);      /* +1 new · 0 quarter · -1 full */
    var waxing = phase <= .5;
    var term = [], i, y;
    for (i = 0; i <= 48; i++) {
      y = -R + (2 * R) * (i / 48);
      var half = Math.sqrt(Math.max(0, 1 - (y * y) / (R * R)));
      term.push([cx + (waxing ? 1 : -1) * k * R * half, cy + y]);
    }
    ctx.save();
    /* the unlit disc, so a new moon still reads as a moon */
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283);
    ctx.fillStyle = 'rgba(246,245,236,.055)';
    ctx.fill();
    /* the lit part */
    ctx.beginPath();
    if (waxing) ctx.arc(cx, cy, R, -Math.PI / 2, Math.PI / 2, false);
    else ctx.arc(cx, cy, R, Math.PI / 2, Math.PI * 1.5, false);
    /* the limb was drawn top→bottom on a waxing moon, bottom→top on a waning
       one, so the terminator has to close the path the other way round */
    if (waxing) for (i = term.length - 1; i >= 0; i--) ctx.lineTo(term[i][0], term[i][1]);
    else for (i = 0; i < term.length; i++) ctx.lineTo(term[i][0], term[i][1]);
    ctx.closePath();
    ctx.fillStyle = 'rgba(246,245,236,.90)';
    ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283);
    ctx.strokeStyle = 'rgba(246,245,236,.20)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  function plateMoon(ctx, w, h) {
    var cols = w < 520 ? 4 : 8;
    var rows = 8 / cols;
    var top = 24, bottom = 26;
    var cw = w / cols, chh = (h - top - bottom) / rows;
    var R = Math.min(cw * .30, chh * .33);
    for (var i = 0; i < 8; i++) {
      var c = i % cols, rr = Math.floor(i / cols);
      var cx = cw * (c + .5), cy = top + chh * (rr + .40);
      moonPhase(ctx, cx, cy, R, i / 8);
      MOON_NAMES[i].forEach(function (line, li) {
        label(ctx, line, cx, cy + R + 13 + li * 9, {
          color: i === 4 ? W.cream : W.creamDim, size: 7.5, align: 'center', track: .9
        });
      });
    }
    label(ctx, 'SUNLIGHT FROM THE RIGHT', 12, 12, { color: W.creamDim, size: 8, track: 1.1 });
    label(ctx, 'ONE ORBIT · 29.5 DAYS', w - 12, h - 8, { color: W.creamDim, size: 8, align: 'right', track: 1.2 });
  }

  /* ---------------------------------------------------------
     08 · WHERE THE STARS LIVE — the H–R diagram
     --------------------------------------------------------- */
  var HR = [
    { t: 9940, l: 1, n: 'Sun', hot: true },
    { t: 25000, l: 25, n: 'Sirius A' },
    { t: 3500, l: 40000, n: 'Betelgeuse' },
    { t: 3000, l: .0017, n: 'Proxima' },
    { t: 11000, l: 40, n: 'Vega' },
    { t: 12000, l: 12000, n: 'Rigel' },
    { t: 30000, l: .0001, n: 'Sirius B' }
  ];

  function plateHR(ctx, w, h) {
    var padL = 40, padR = 18, top = 22, bot = 34;
    var x0 = padL, x1 = w - padR, y0 = top, y1 = h - bot;
    var px = function (T) { return x1 - (x1 - x0) * ((T - 2500) / (30000 - 2500)); };
    var py = function (L) { return y1 - (y1 - y0) * ((Math.log10(L) + 4.2) / (6 - -4.2)); };
    hairline(ctx, x0, y1, x1, y1, W.lineHi);
    hairline(ctx, x0, y0, x0, y1, W.lineHi);
    [[30000, '30,000', 'left'], [10000, '10,000', 'center'], [6000, '6,000', 'center'], [3000, '3,000', 'right']]
      .forEach(function (tk) {
        hairline(ctx, px(tk[0]), y1, px(tk[0]), y1 + 4, W.line);
        label(ctx, tk[1] + ' K', px(tk[0]) + (tk[2] === 'left' ? 2 : tk[2] === 'right' ? -2 : 0), y1 + 12, {
          color: W.creamDim, size: 8, align: tk[2]
        });
      });
    label(ctx, 'HOTTER', x0 + 4, y1 + 24, { color: W.creamDim, size: 8, track: 1.2 });
    label(ctx, 'COOLER', x1, y1 + 24, { color: W.creamDim, size: 8, track: 1.2, align: 'right' });
    ctx.save();
    ctx.translate(12, (y0 + y1) / 2);
    ctx.rotate(-Math.PI / 2);
    label(ctx, 'BRIGHTER', 0, 0, { color: W.creamDim, size: 8, track: 1.2, align: 'center' });
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = 'rgba(233,107,66,.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (var T = 3000; T <= 30000; T += 250) {
      var X = px(T), Y = py(Math.pow(T / 5800, 4.2));
      T === 3000 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y);
    }
    ctx.stroke();
    ctx.restore();
    label(ctx, 'MAIN SEQUENCE', px(9000), py(2600), { color: 'rgba(233,107,66,.95)', size: 8, track: 1.2 });
    label(ctx, 'GIANTS', px(4200), py(1200), { color: W.creamDim, size: 8, track: 1.2 });
    label(ctx, 'WHITE DWARFS', px(15000), y1 - 24, { color: W.creamDim, size: 8, track: 1.2 });

    HR.forEach(function (s) {
      var X = px(s.t), Y = py(s.l);
      dot(ctx, X, Y, s.hot ? 3.4 : 2.4, s.hot ? W.cream : W.creamSoft);
      var flip = X > w - 84;
      label(ctx, s.n, X + (flip ? -7 : 7), Y - 8, {
        color: s.hot ? W.cream : W.creamDim, size: 8, align: flip ? 'right' : 'left'
      });
    });
    label(ctx, 'the diagonal is where stars spend their lives', w - padR, 12, { color: W.creamDim, size: 8, align: 'right' });
  }

  /* ---------------------------------------------------------
     09 · THE EDGE OF A BLACK HOLE
     --------------------------------------------------------- */
  function plateHole(ctx, w, h, t) {
    sparkle(ctx, w, h, 60, 5, .28);
    var cx = w * .5, cy = h * .52, R = Math.min(w * .13, h * .26);
    for (var i = 6; i >= 1; i--) {
      var k = i / 6;
      ctx.save();
      ctx.strokeStyle = 'rgba(233,107,66,' + (.10 + .5 * (1 - k)) + ')';
      ctx.lineWidth = 1 + 3 * (1 - k);
      ctx.beginPath();
      ctx.ellipse(cx, cy, R * (1.5 + k * 2.1), R * (.34 + k * .30), -.10, 0, 6.283);
      ctx.stroke();
      ctx.restore();
    }
    glow(ctx, cx, cy, R * 1.25, '233,107,66', .30);
    ctx.save();
    ctx.fillStyle = '#05060a';
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.fill();
    ctx.restore();
    ctx.save();
    var pulse = REDUCED ? 1 : .8 + .2 * Math.sin(t / 700);
    ctx.strokeStyle = 'rgba(246,245,236,' + (.55 * pulse + .25) + ')';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.06, 0, 6.283); ctx.stroke();
    ctx.restore();
    label(ctx, 'EVENT HORIZON', cx, cy + R + 18, { color: W.creamSoft, size: 8, align: 'center', track: 1.2 });
    label(ctx, 'PHOTON RING', cx + R * 1.06 + 10, cy - R * .86, { color: W.orange, size: 8, track: 1.1 });
    hairline(ctx, cx + R * 1.06 + 8, cy - R * .86 + 8, cx + R * 1.02, cy - R * .5, W.orange);
    label(ctx, 'ACCRETION DISK', 12, cy - R * 1.05, { color: W.creamDim, size: 8, track: 1.2 });
    hairline(ctx, 12 + 84, cy - R * 1.05 - 3, cx - R * 2.5, cy - R * .30, W.line);
    label(ctx, 'nothing comes back out', w - 12, h - 8, { color: W.creamDim, size: 8.5, align: 'right' });
  }

  /* ---------------------------------------------------------
     10 · A SHOWER IS THE EARTH WALKING INTO A COMET
     --------------------------------------------------------- */
  function plateRadiant(ctx, w, h) {
    sparkle(ctx, w, h, 60, 31, .30);
    var rx = w * .30, ry = h * .62;
    var r = rand(77);
    /* the radiant is an illusion of perspective: the grains are parallel and
       we are looking down the stream. The fan opens upward so the two labels
       along the bottom never sit under a streak. */
    for (var i = 0; i < 13; i++) {
      var a = -Math.PI + .28 + (Math.PI - .56) * (i / 12) + (r() - .5) * .12;
      var off = 4 + r() * 26, len = 60 + r() * 120;
      var sx = rx + Math.cos(a) * off, sy = ry + Math.sin(a) * off;
      var ex = rx + Math.cos(a) * (off + len), ey = ry + Math.sin(a) * (off + len);
      ctx.save();
      var g = ctx.createLinearGradient(sx, sy, ex, ey);
      g.addColorStop(0, 'rgba(246,245,236,0)');
      g.addColorStop(.72, 'rgba(246,245,236,.5)');
      g.addColorStop(1, 'rgba(233,107,66,.95)');
      ctx.strokeStyle = g;
      ctx.lineWidth = 1 + r() * 1.2;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.restore();
    }
    /* the constellation the radiant sits in, drawn faint */
    var perseus = [[.10, .30], [.17, .44], [.13, .58], [.22, .70], [.34, .74], [.42, .60], [.36, .44]];
    ctx.save();
    ctx.strokeStyle = 'rgba(246,245,236,.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    perseus.forEach(function (p2, i2) {
      var X = p2[0] * w, Y = p2[1] * h;
      i2 ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
    });
    ctx.stroke();
    ctx.restore();
    perseus.forEach(function (p2) { dot(ctx, p2[0] * w, p2[1] * h, 1.4, 'rgba(246,245,236,.4)'); });

    glow(ctx, rx, ry, 40, '233,107,66', .26);
    dot(ctx, rx, ry, 2.4, W.cream);
    label(ctx, 'THE RADIANT', rx - 4, ry + 26, { color: W.orange, size: 8.5, track: 1.2 });
    label(ctx, 'IN PERSEUS, EVERY AUGUST', rx - 4, ry + 38, { color: W.creamDim, size: 7.5, track: 1 });

    /* the cause, off to the side: one comet, one ring of dust */
    var cx2 = w * .76, cy2 = h * .40;
    for (var d = 0; d < 26; d++) {
      var t = d / 25, ang = t * 6.283;
      dot(ctx, cx2 + Math.cos(ang) * 46, cy2 + Math.sin(ang) * 20, 1.1, 'rgba(167,139,250,.30)');
    }
    dot(ctx, cx2 + 62, cy2 + 6, 2.4, W.cream);
    glow(ctx, cx2 + 62, cy2 + 6, 18, '167,139,250', .40);
    label(ctx, 'COMET SWIFT–TUTTLE', cx2 + 62, cy2 + 24, { color: W.creamDim, size: 7.5, align: 'center', track: 1 });
    label(ctx, 'ONE ORBIT, ONE RING OF DUST', cx2, cy2 + 52, { color: W.creamDim, size: 7.5, align: 'center', track: 1 });

    label(ctx, '50–100 AN HOUR · NO TELESCOPE NEEDED', 12, h - 12, { color: W.creamDim, size: 8.5 });
    label(ctx, 'SWIFT–TUTTLE RETURNS 2126', w - 12, h - 12, { color: W.creamDim, size: 8, align: 'right', track: 1 });
  }

  /* ---------------------------------------------------------
     11 · THE SUN, WHICH WE ONLY EVER SEE THE SKIN OF
     --------------------------------------------------------- */
  function plateSun(ctx, w, h) {
    sparkle(ctx, w, h, 40, 53, .16);
    var cx = w * .27, cy = h * .52, R = Math.min(w * .095, h * .30);
    glow(ctx, cx, cy, R * 2.4, '233,107,66', .24);
    /* the corona, as a haze the photosphere sits inside */
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.75, 0, 6.283);
    ctx.fillStyle = 'rgba(233,107,66,.09)'; ctx.fill();
    ctx.restore();
    [
      { a: 1.00, c: 'rgba(246,245,236,.92)' },
      { a: .70, c: 'rgba(246,245,236,.26)' },
      { a: .46, c: 'rgba(233,107,66,.36)' },
      { a: .20, c: 'rgba(246,245,236,.96)' }
    ].forEach(function (rg) {
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, R * rg.a, 0, 6.283);
      ctx.fillStyle = rg.c; ctx.fill();
      ctx.restore();
    });
    /* one radial cut, so it reads as a section and not as a target */
    ctx.save();
    ctx.strokeStyle = 'rgba(5,7,15,.35)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + R * .92, cy - R * .38); ctx.stroke();
    ctx.restore();

    /* two sunspots, with their leader line, kept clear of the key */
    var sx = cx + R * 1.22, sy = cy - R * .42;
    dot(ctx, sx, sy, 3.4, 'rgba(5,7,15,.85)');
    dot(ctx, sx + 9, sy + 6, 2, 'rgba(5,7,15,.7)');
    hairline(ctx, sx + 6, sy + 14, cx + R * .9, cy + R * 1.1, W.lineHi);
    label(ctx, 'SUNSPOTS · 11-YEAR CYCLE', cx + R * .55, cy + R * 1.22, { color: W.creamDim, size: 8, track: 1 });

    var kx = w * .58, ky = 46;
    [
      ['CORE · 15 000 000 K', 'rgba(246,245,236,.96)'],
      ['RADIATIVE ZONE', 'rgba(246,245,236,.26)'],
      ['CONVECTIVE ZONE', 'rgba(233,107,66,.36)'],
      ['PHOTOSPHERE · 5 800 K', 'rgba(246,245,236,.92)']
    ].forEach(function (k, i) {
      dot(ctx, kx, ky + i * 19, 3.2, k[1]);
      label(ctx, k[0], kx + 12, ky + i * 19, { color: W.creamDim, size: 8, track: 1 });
    });
    label(ctx, 'CORONA · 1–2 000 000 K', kx, ky + 4 * 19 + 2, { color: W.orange, size: 8, track: 1.1 });
    label(ctx, 'the surface is the coolest part of it', w - 12, h - 11, { color: W.creamDim, size: 8.5, align: 'right' });
  }

  /* ---------------------------------------------------------
     12 · THE PLANETS, DRAWN TO ONE SCALE OR NOT AT ALL
     --------------------------------------------------------- */
  function platePlanets(ctx, w, h) {
    var P = [
      { n: 'MERCURY', r: 2440 }, { n: 'VENUS', r: 6052 }, { n: 'EARTH', r: 6371, home: true },
      { n: 'MARS', r: 3390 }, { n: 'JUPITER', r: 69911 }, { n: 'SATURN', r: 58232 },
      { n: 'URANUS', r: 25362 }, { n: 'NEPTUNE', r: 24622 }, { n: 'PLUTO', r: 1188 }
    ];
    /* one scale for all nine, and the scale is set by the biggest one that
       still fits the height: everything else follows, however small it gets */
    var pad = 16, gap = 22;
    var bigR = Math.min(h * .30, w * .095);
    var k = bigR / 69911;
    var baseY = h - 50;
    hairline(ctx, pad, baseY, w - pad, baseY, W.line);
    var earthPx = 6371 * k * 2;

    var x = pad;
    P.forEach(function (p, i) {
      var rr = Math.max(p.r * k, 2.1);
      var cxx = x + rr;
      ctx.save();
      ctx.beginPath(); ctx.arc(cxx, baseY - rr, rr, 0, 6.283);
      ctx.fillStyle = p.home ? 'rgba(233,107,66,.85)' : 'rgba(246,245,236,.16)';
      ctx.fill();
      ctx.strokeStyle = p.home ? W.orange : 'rgba(246,245,236,.55)';
      ctx.lineWidth = p.home ? 1.6 : 1;
      ctx.stroke();
      ctx.restore();
      var row = i % 2 === 0 ? 12 : 24;
      label(ctx, p.n, cxx, baseY + row, {
        color: p.home ? W.orange : W.creamDim, size: 7.5, align: 'center', track: .8
      });
      if (p.r > 20000) {
        label(ctx, (p.r / 6371).toFixed(1) + '× EARTH', cxx, baseY + row + 11, {
          color: W.creamDim, size: 6.5, align: 'center'
        });
      }
      x += rr * 2 + gap;
    });

    label(ctx, 'NINE BODIES, ONE SCALE · EARTH IS THE ORANGE ONE', pad, 16, { color: W.creamDim, size: 8, track: 1.2 });
    label(ctx, 'ON THIS CANVAS EARTH IS ' + Math.round(earthPx) + ' PX ACROSS, AND PLUTO IS ONE', pad, 30, {
      color: 'rgba(246,245,236,.45)', size: 7.5, track: .8
    });
    label(ctx, 'JUPITER IS 11 EARTHS ACROSS · PLUTO IS SMALLER THAN OUR MOON', w - pad, 16, {
      color: W.creamDim, size: 8, align: 'right', track: 1
    });
  }

  /* ---------------------------------------------------------
     13 · THREE SHAPES, A HUNDRED BILLION STARS EACH
     --------------------------------------------------------- */
  function plateGalaxies(ctx, w, h) {
    sparkle(ctx, w, h, 50, 91, .20);
    var cy = h * .44, r = rand(131);
    var labels = [
      ['SPIRAL', 'MILKY WAY IS ONE'],
      ['ELLIPTICAL', 'OLD, RED, QUIET'],
      ['IRREGULAR', 'TORN, YOUNG, BRIGHT']
    ];
    var R = Math.min(w / 3 * .30, h * .34);
    labels.forEach(function (l, gi) {
      var cx = w / 3 * (gi + .5);
      var i, d, th;
      if (gi === 0) {
        glow(ctx, cx, cy, R * 1.5, '167,139,250', .16);
        for (i = 0; i < 150; i++) {
          var arm = i % 2;
          d = .12 + .88 * Math.sqrt(r());
          th = (arm ? Math.PI : 0) + 3.5 * (1 - d) + (r() - .5) * .28;
          dot(ctx, cx + Math.cos(th) * d * R, cy + Math.sin(th) * d * R * .62,
            .5 + (1 - d) * 1.3, 'rgba(246,245,236,' + (.18 + (1 - d) * .62) + ')');
        }
        glow(ctx, cx, cy, R * .42, '246,245,236', .55);
        dot(ctx, cx, cy, 3.4, 'rgba(246,245,236,.95)');
      } else if (gi === 1) {
        glow(ctx, cx, cy, R * 1.5, '246,245,236', .14);
        for (i = 0; i < 130; i++) {
          d = Math.sqrt(r());
          th = r() * 6.283;
          dot(ctx, cx + Math.cos(th) * d * R * .92, cy + Math.sin(th) * d * R * .70,
            .5 + (1 - d) * 1.4, 'rgba(246,245,236,' + (.14 + (1 - d) * .55) + ')');
        }
        glow(ctx, cx, cy, R * .55, '246,245,236', .50);
        dot(ctx, cx, cy, 4, 'rgba(246,245,236,.9)');
      } else {
        glow(ctx, cx, cy, R * 1.5, '167,139,250', .13);
        /* a bar someone pulled: bright knot, then a scatter that tails off */
        for (i = 0; i < 120; i++) {
          var t = r();
          var bx = (t - .5) * R * 1.7;
          var by = (r() - .5) * R * .30 * (1 - Math.abs(t - .5));
          dot(ctx, cx + bx, cy + by, .5 + r() * 1.2, 'rgba(246,245,236,' + (.16 + r() * .5) + ')');
        }
        for (i = 0; i < 45; i++) {
          var ang = -.5 + r() * 1.2, dd = R * (.55 + r() * .7);
          dot(ctx, cx + Math.cos(ang) * dd, cy + Math.sin(ang) * dd * .8 - R * .18,
            .5 + r() * 1.1, 'rgba(246,245,236,' + (.14 + r() * .45) + ')');
        }
        glow(ctx, cx - R * .55, cy, R * .30, '233,107,66', .35);
      }
      label(ctx, l[0], cx, cy + h * .40, { color: gi === 0 ? W.cream : W.creamDim, size: 8.5, align: 'center', track: 1.2 });
      label(ctx, l[1], cx, cy + h * .40 + 12, { color: W.creamDim, size: 7.5, align: 'center', track: .9 });
    });
    label(ctx, 'HUBBLE SORTED THEM BY SHAPE — THEN FOUND THE SHAPE IS A STORY', 12, 14, { color: W.creamDim, size: 8, track: 1 });
  }

  /* ---------------------------------------------------------
     14 · WHAT A STAR DOES WITH ITS MASS
     --------------------------------------------------------- */
  function plateStarLife(ctx, w, h) {
    function node(x, y, r, fill, ring) {
      ctx.save();
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283);
      ctx.fillStyle = fill; ctx.fill();
      if (ring) { ctx.strokeStyle = ring; ctx.lineWidth = 1.2; ctx.stroke(); }
      ctx.restore();
    }
    function arrow(x1, y1, x2, y2) {
      ctx.save();
      ctx.strokeStyle = W.lineHi; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      var a = Math.atan2(y2 - y1, x2 - x1);
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - Math.cos(a - .42) * 5, y2 - Math.sin(a - .42) * 5);
      ctx.lineTo(x2 - Math.cos(a + .42) * 5, y2 - Math.sin(a + .42) * 5);
      ctx.closePath();
      ctx.fillStyle = W.lineHi; ctx.fill();
      ctx.restore();
    }
    var X = function (f) { return w * f; };

    /* — low mass, above the rule — */
    var a = h * .30;
    glow(ctx, X(.08), a, 22, '167,139,250', .34);
    node(X(.08), a, 3.2, 'rgba(246,245,236,.8)');
    label(ctx, 'NEBULA', X(.08), a - 18, { color: W.creamDim, size: 7.5, align: 'center', track: 1 });
    arrow(X(.10), a, X(.20), a);
    node(X(.22), a, 6.5, 'rgba(246,245,236,.9)');
    label(ctx, 'PROTOSTAR', X(.22), a - 18, { color: W.creamDim, size: 7.5, align: 'center', track: 1 });
    arrow(X(.24), a, X(.38), a);
    glow(ctx, X(.42), a, 19, '233,107,66', .34);
    node(X(.42), a, 7, W.orange);
    label(ctx, 'MAIN SEQUENCE', X(.42), a - 19, { color: W.orange, size: 7.5, align: 'center', track: 1 });
    label(ctx, 'the Sun is here, 4.6 Gyr in', X(.42), a + 18, { color: W.creamDim, size: 6.8, align: 'center' });
    arrow(X(.44), a, X(.60), a);
    node(X(.65), a, 11, 'rgba(233,107,66,.50)', 'rgba(233,107,66,.9)');
    label(ctx, 'RED GIANT', X(.65), a - 20, { color: W.creamDim, size: 7.5, align: 'center', track: 1 });
    arrow(X(.69), a, X(.84), a);
    node(X(.88), a, 3.4, 'rgba(246,245,236,.95)');
    label(ctx, 'WHITE DWARF', X(.88), a - 14, { color: W.creamDim, size: 7, align: 'center', track: .8 });
    label(ctx, 'a cooling ember, planet-sized', X(.88), a + 14, { color: 'rgba(246,245,236,.42)', size: 6.5, align: 'center' });

    /* — the rule, and the massive path under it — */
    hairline(ctx, 14, h * .52, w - 14, h * .52, W.line);
    label(ctx, 'UNDER 8 SUNS', w - 14, h * .52 - 9, { color: 'rgba(246,245,236,.42)', size: 7, align: 'right', track: .9 });
    label(ctx, 'MORE THAN 8 SUNS', w - 14, h * .52 + 10, { color: 'rgba(246,245,236,.42)', size: 7, align: 'right', track: .9 });

    var b = h * .74;
    glow(ctx, X(.08), b, 26, '167,139,250', .30);
    node(X(.08), b, 4, 'rgba(246,245,236,.8)');
    label(ctx, 'BIG NEBULA', X(.08), b - 18, { color: W.creamDim, size: 7.5, align: 'center', track: 1 });
    arrow(X(.10), b, X(.20), b);
    node(X(.23), b, 9, 'rgba(246,245,236,.92)');
    label(ctx, 'MASSIVE STAR', X(.23), b - 20, { color: W.creamDim, size: 7.5, align: 'center', track: 1 });
    label(ctx, 'burns in millions of years', X(.23), b + 18, { color: 'rgba(246,245,236,.42)', size: 6.5, align: 'center' });
    arrow(X(.26), b, X(.38), b);

    /* the supernova: rays out of a small core */
    var sx = X(.42), sy = b;
    for (var i = 0; i < 12; i++) {
      var ang = i / 12 * 6.283;
      hairline(ctx, sx + Math.cos(ang) * 6, sy + Math.sin(ang) * 6,
        sx + Math.cos(ang) * (16 + (i % 3) * 4), sy + Math.sin(ang) * (16 + (i % 3) * 4), 'rgba(233,107,66,.75)');
    }
    dot(ctx, sx, sy, 2.6, W.cream);
    label(ctx, 'SUPERNOVA', sx, sy + 30, { color: W.orange, size: 7.5, align: 'center', track: 1 });

    arrow(X(.46), sy - 4, X(.66), b - 20);
    node(X(.70), b - 22, 3.6, 'rgba(246,245,236,.95)');
    label(ctx, 'NEUTRON STAR', X(.74), b - 22, { color: W.creamDim, size: 7, track: .8 });
    arrow(X(.46), sy + 4, X(.70), b + 20);
    node(X(.73), b + 22, 6, '#05070f', 'rgba(246,245,236,.85)');
    label(ctx, 'BLACK HOLE', X(.77), b + 22, { color: W.creamDim, size: 7, track: .8 });

    label(ctx, 'MASS DECIDES THE ENDING', w - 14, 14, { color: W.creamDim, size: 8, align: 'right', track: 1.1 });
  }

  /* ---------------------------------------------------------
     15 · HOW A PLANET IS FOUND: IT BLINKS
     --------------------------------------------------------- */
  function plateTransit(ctx, w, h) {
    var padL = 46, padR = 24, top = 30, bot = 40;
    var x0 = padL, x1 = w - padR, y0 = top, y1 = h - bot;
    hairline(ctx, x0, y1, x1, y1, W.lineHi);
    hairline(ctx, x0, y0, x0, y1, W.lineHi);
    label(ctx, 'BRIGHTNESS', x0 - 6, y0 - 12, { color: W.creamDim, size: 8, align: 'left', track: 1.2 });
    label(ctx, 'HOURS', x1, y1 + 14, { color: W.creamDim, size: 8, align: 'right', track: 1.2 });

    function curve(dipFrac, xshift, alpha) {
      var midY = y0 + 26, dipY = midY + (y1 - midY - 10) * dipFrac;
      ctx.save();
      ctx.strokeStyle = 'rgba(246,245,236,' + alpha + ')';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (var i = 0; i <= 100; i++) {
        var t = i / 100, X = x0 + (x1 - x0) * t;
        var c = xshift, wdt = .13;
        var d = Math.exp(-Math.pow((t - c) / wdt, 2));
        var Y = midY + (dipY - midY) * d;
        i === 0 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y);
      }
      ctx.stroke();
      ctx.restore();
      return dipY;
    }
    /* a Jupiter takes one percent; an Earth a hundredth of one percent.
       The curve is drawn with the dip exaggerated to be visible at all. */
    var dJ = curve(.62, .42, .9);
    var dE = curve(.07, .42, .40);
    label(ctx, 'A JUPITER · 1% DIP', w - 12, dJ - 2, { color: W.cream, size: 8, align: 'right', track: 1 });
    label(ctx, 'AN EARTH · 0.01% — UNDER THE NOISE', w - 12, dE + 18, { color: W.creamDim, size: 8, align: 'right', track: .9 });
    hairline(ctx, x0 + (x1 - x0) * .42, y0 + 22, x0 + (x1 - x0) * .42, y1, 'rgba(233,107,66,.30)');
    label(ctx, 'TRANSIT', x0 + (x1 - x0) * .42 + 6, y1 - 9, { color: 'rgba(233,107,66,.9)', size: 7.5, track: 1 });

    /* the scene that makes the dip: a small disc crossing a big one */
    var sx = w * .80, sy = y0 + 6, sr = 13;
    ctx.save();
    ctx.beginPath(); ctx.arc(sx, sy, sr, 0, 6.283);
    ctx.fillStyle = 'rgba(246,245,236,.85)'; ctx.fill();
    ctx.restore();
    glow(ctx, sx, sy, sr * 2.2, '233,107,66', .22);
    dot(ctx, sx - 5, sy + 3, 2.6, 'rgba(5,7,15,.9)');
    label(ctx, 'THE DROP IS THE PLANET · DIP EXAGGERATED TO BE VISIBLE', w - 12, h - 9, { color: W.creamDim, size: 8, align: 'right', track: .8 });
  }

  /* ---------------------------------------------------------
     the plates, in reading order
     --------------------------------------------------------- */
  var PLATES = {
    orion: plateOrion,
    magnitude: plateMagnitude,
    dark: plateDark,
    glass: plateGlass,
    lightyear: plateLightYear,
    lens: plateLens,
    moon: plateMoon,
    hr: plateHR,
    hole: plateHole,
    radiant: plateRadiant,
    sun: plateSun,
    planets: platePlanets,
    galaxies: plateGalaxies,
    starlife: plateStarLife,
    transit: plateTransit
  };

  var canvases = [];
  var hot = -1;
  var running = false;

  function drawEntry(entry, t) {
    var f = fit(entry.cv);
    if (!f) return;
    entry.draw(f.ctx, f.w, f.h, t, entry.name === 'orion' ? hot : undefined);
  }

  function drawAll(t) {
    canvases.forEach(function (entry) { if (entry.visible) drawEntry(entry, t); });
  }

  function loop(t) {
    if (!running) return;
    drawAll(t || 0);
    requestAnimationFrame(loop);
  }

  function start() {
    drawAll(performance.now());
    if (REDUCED || running) return;
    running = true;
    requestAnimationFrame(loop);
  }

  function mount() {
    palette();
    var nodes = document.querySelectorAll('canvas[data-plate]');
    if (!nodes.length) return;
    canvases = Array.prototype.map.call(nodes, function (cv) {
      var name = cv.getAttribute('data-plate');
      return { cv: cv, name: name, draw: PLATES[name], visible: false };
    }).filter(function (e) { return !!e.draw; });

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          var entry = canvases.filter(function (x) { return x.cv === e.target; })[0];
          if (!entry) return;
          entry.visible = e.isIntersecting;
          if (e.isIntersecting) drawEntry(entry, performance.now());
        });
        if (canvases.some(function (x) { return x.visible; })) start();
      }, { rootMargin: '140px' });
      canvases.forEach(function (e) { io.observe(e.cv); });
    } else {
      canvases.forEach(function (e) { e.visible = true; });
      start();
    }

    addEventListener('resize', function () { drawAll(performance.now()); }, { passive: true });

    /* the one interactive bit: point at a star, see its name twice */
    Array.prototype.forEach.call(document.querySelectorAll('[data-star]'), function (b) {
      var idx = parseInt(b.getAttribute('data-star'), 10);
      var on = function () { hot = idx; drawAll(performance.now()); };
      var off = function () { if (hot === idx) { hot = -1; drawAll(performance.now()); } };
      b.addEventListener('mouseenter', on);
      b.addEventListener('focus', on);
      b.addEventListener('mouseleave', off);
      b.addEventListener('blur', off);
    });

    /* The wing's router moves the fragment with pushState, which fires no
       hashchange, and only reveals the page when its camera-fly ends — so the
       reliable signal that #atlas is on screen is the section's own class.
       Without this, arriving by nav click left nine blank canvases. */
    var section = document.getElementById('atlas');
    if (section && 'MutationObserver' in window) {
      new MutationObserver(function () {
        if (section.classList.contains('on')) setTimeout(function () { drawAll(performance.now()); }, 30);
      }).observe(section, { attributes: true, attributeFilter: ['class'] });
    }
    addEventListener('hashchange', function () { setTimeout(function () { drawAll(performance.now()); }, 60); });
    addEventListener('popstate', function () { setTimeout(function () { drawAll(performance.now()); }, 60); });
    window.__WING_ATLAS_REDRAW__ = function () { drawAll(performance.now()); };
    drawAll(performance.now());
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
