/* =========================================================
   FALAK — الفلك الشرعي, the sky as a timekeeper
   ---------------------------------------------------------
   The Atlas draws the sky as something to look at. This page
   draws it as something to live by: five daily times, one
   direction, a month that opens with a crescent, a year that
   turns on the sun's declination.

   Every number on the page is COMPUTED here from the standard
   low-precision solar equations (Meeus, Astronomical Algorithms,
   ch. 22 and 25 — the same maths every prayer-time library uses),
   not quoted from a table. The page says so, and the tests check
   the outputs against published times for known dates.

   Conventions, the same as the Atlas:
     · cream type, hairlines, orange for "look here"
     · no Arabic inside a canvas — canvas cannot shape it
     · prefers-reduced-motion draws one frame and stops
     · an offscreen plate draws nothing at all
   ========================================================= */
(function () {
  'use strict';
  if (window.__WING_FALAK__) return;
  window.__WING_FALAK__ = true;

  var D2R = Math.PI / 180, R2D = 180 / Math.PI;
  var mod = function (a, n) { return ((a % n) + n) % n; };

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
     drawing helpers (deliberately the same set as the Atlas)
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
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.restore();
  }

  function dot(ctx, x, y, r, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function glow(ctx, x, y, r, rgb, strength) {
    ctx.save();
    var g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(' + rgb + ',' + (strength || .5) + ')');
    g.addColorStop(.42, 'rgba(' + rgb + ',' + ((strength || .5) * .42) + ')');
    g.addColorStop(.72, 'rgba(' + rgb + ',' + ((strength || .5) * .14) + ')');
    g.addColorStop(1, 'rgba(' + rgb + ',0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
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
     the astronomy
     --------------------------------------------------------- */

  /* the seven conventions a reader is actually likely to meet */
  var CITIES = [
    { id: 'makkah', name: 'MAKKAH', ar: 'مكة المكرمة', lat: 21.4225, lon: 39.8262, tz: 3, fajr: 18.5, isha: '90' },
    { id: 'jeddah', name: 'JEDDAH', ar: 'جدة', lat: 21.4858, lon: 39.1925, tz: 3, fajr: 18.5, isha: '90' },
    { id: 'riyadh', name: 'RIYADH', ar: 'الرياض', lat: 24.7136, lon: 46.6753, tz: 3, fajr: 18.5, isha: '90' },
    { id: 'cairo', name: 'CAIRO', ar: 'القاهرة', lat: 30.0444, lon: 31.2357, tz: 2, fajr: 19.5, isha: 17.5 },
    { id: 'istanbul', name: 'ISTANBUL', ar: 'إسطنبول', lat: 41.0082, lon: 28.9784, tz: 3, fajr: 18, isha: 17 },
    { id: 'jakarta', name: 'JAKARTA', ar: 'جاكرتا', lat: -6.2088, lon: 106.8456, tz: 7, fajr: 20, isha: 18 }
  ];

  var KAABA = { lat: 21.4225, lon: 39.8262 };

  function julian(date) { return date.getTime() / 86400000 + 2440587.5; }

  /* the sun's declination and the equation of time, low precision */
  function sunState(date) {
    var n = julian(date) - 2451545.0;
    var L = mod(280.460 + 0.9856474 * n, 360);
    var g = mod(357.528 + 0.9856003 * n, 360) * D2R;
    var lam = (L + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * D2R;
    var eps = (23.439 - 0.0000004 * n) * D2R;
    var dec = Math.asin(Math.sin(eps) * Math.sin(lam)) * R2D;
    var ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam)) * R2D;
    /* the equation of time: minutes by which true noon leads or trails mean noon */
    var d = mod(L - 0.0057183 - ra + 180, 360) - 180;
    return { dec: dec, eot: 4 * d, lam: mod(lam * R2D, 360) };
  }

  /* hour angle (degrees) at which the sun reaches a given altitude */
  function hourAngle(alt, lat, dec) {
    var cosH = (Math.sin(alt * D2R) - Math.sin(lat * D2R) * Math.sin(dec * D2R)) /
      (Math.cos(lat * D2R) * Math.cos(dec * D2R));
    if (cosH > 1 || cosH < -1) return null;   /* it never gets there today */
    return Math.acos(cosH) * R2D;
  }

  function solarNoon(city, date) {
    var s = sunState(date);
    return 12 + city.tz - city.lon / 15 - s.eot / 60;
  }

  /* the shadow ratio the school asks for: 1 = the jumhur, 2 = the Hanafis */
  function asrAltitude(lat, dec, ratio) {
    var d = Math.abs(lat - dec);
    return Math.atan(1 / (ratio + Math.tan(d * D2R))) * R2D;
  }

  function prayerTimes(city, date) {
    var s = sunState(date);
    var noon = solarNoon(city, date);
    var out = { dec: s.dec, eot: s.eot, noon: noon };
    var hSun = hourAngle(-0.833, city.lat, s.dec);
    out.sunrise = hSun == null ? null : noon - hSun / 15;
    out.maghrib = hSun == null ? null : noon + hSun / 15;
    out.dhuhr = noon + 2 / 60;
    var hF = hourAngle(-city.fajr, city.lat, s.dec);
    out.fajr = hF == null ? null : noon - hF / 15;
    if (city.isha === '90') {
      out.isha = out.maghrib == null ? null : out.maghrib + 90 / 60;
    } else {
      var hI = hourAngle(-city.isha, city.lat, s.dec);
      out.isha = hI == null ? null : noon + hI / 15;
    }
    var hA1 = hourAngle(asrAltitude(city.lat, s.dec, 1), city.lat, s.dec);
    var hA2 = hourAngle(asrAltitude(city.lat, s.dec, 2), city.lat, s.dec);
    out.asr = hA1 == null ? null : noon + hA1 / 15;
    out.asrHanafi = hA2 == null ? null : noon + hA2 / 15;
    /* altitude of the sun at each of them, for the plates */
    out.altAsr = asrAltitude(city.lat, s.dec, 1);
    return out;
  }

  /* the sun's altitude at a given clock hour, for drawing the day's arc */
  function sunAltitude(city, date, hours) {
    var s = sunState(date);
    var H = (hours - solarNoon(city, date)) * 15;
    var sinAlt = Math.sin(city.lat * D2R) * Math.sin(s.dec * D2R) +
      Math.cos(city.lat * D2R) * Math.cos(s.dec * D2R) * Math.cos(H * D2R);
    return Math.asin(Math.max(-1, Math.min(1, sinAlt))) * R2D;
  }

  function bearingFrom(lat1, lon1, lat2, lon2) {
    var p1 = lat1 * D2R, p2 = lat2 * D2R, dl = (lon2 - lon1) * D2R;
    var y = Math.sin(dl) * Math.cos(p2);
    var x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
    return mod(Math.atan2(y, x) * R2D, 360);
  }

  function qiblaBearing(lat, lon) { return bearingFrom(lat, lon, KAABA.lat, KAABA.lon); }

  function distanceToKaaba(lat, lon) {
    var p1 = lat * D2R, p2 = KAABA.lat * D2R;
    var dp = p2 - p1, dl = (KAABA.lon - lon) * D2R;
    var a = Math.pow(Math.sin(dp / 2), 2) + Math.cos(p1) * Math.cos(p2) * Math.pow(Math.sin(dl / 2), 2);
    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  /* where a city sits on a map centred on Makkah: azimuth from Makkah, distance out */
  /* where a city sits on a map centred on Makkah: out along its true
     bearing from the Kaaba, at its true distance */
  function mapOf(lat, lon) {
    return { az: bearingFrom(KAABA.lat, KAABA.lon, lat, lon), km: distanceToKaaba(lat, lon) };
  }

  function clock(hours) {
    if (hours == null || isNaN(hours)) return '—';
    var h = mod(hours, 24);
    var m = Math.round((h - Math.floor(h)) * 60);
    var hh = Math.floor(h);
    if (m === 60) { m = 0; hh = (hh + 1) % 24; }
    return (hh < 10 ? '0' : '') + hh + ':' + (m < 10 ? '0' : '') + m;
  }

  /* ---------------------------------------------------------
     state
     --------------------------------------------------------- */
  var city = CITIES[0];
  var today = new Date();
  if (window.__FALAK_DATE__) today = new Date(window.__FALAK_DATE__);

  /* ---------------------------------------------------------
     01 · THE MERIDIAN — خط الزوال
     --------------------------------------------------------- */
  function plateMeridian(ctx, w, h) {
    var padL = 44, padR = 20, top = 26, bot = 40;
    var x0 = padL, x1 = w - padR, y0 = top, y1 = h - bot;
    var t = prayerTimes(city, today);
    var maxAlt = 90 - Math.abs(city.lat - t.dec);
    var minAlt = -90 + Math.abs(city.lat + t.dec);
    var scaleY = function (alt) { return y1 - (alt - Math.min(-20, minAlt)) / (Math.max(maxAlt, 30) - Math.min(-20, minAlt)) * (y1 - y0); };

    var noonX = x0 + (x1 - x0) * .5;
    /* the horizon and the meridian */
    hairline(ctx, x0, scaleY(0), x1, scaleY(0), W.lineHi);
    label(ctx, 'HORIZON', x0 - 6, scaleY(0), { color: W.creamDim, size: 7.5, align: 'right', track: .9 });
    ctx.save();
    ctx.setLineDash([3, 5]);
    ctx.strokeStyle = 'rgba(233,107,66,.55)';
    ctx.beginPath(); ctx.moveTo(noonX, y0 - 6); ctx.lineTo(noonX, y1); ctx.stroke();
    ctx.restore();
    label(ctx, 'MERIDIAN · KHAT AL-ZAWAL', noonX + 8, y1 - 8, { color: 'rgba(233,107,66,.95)', size: 8, track: 1 });

    /* the sun's path, from sunrise to sunset */
    ctx.save();
    ctx.strokeStyle = W.cream;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    var started = false;
    for (var hh = 0; hh <= 24; hh += .1) {
      var alt = sunAltitude(city, today, hh);
      if (alt < -6) { started = false; continue; }
      var X = x0 + (x1 - x0) * (hh / 24), Y = scaleY(alt);
      if (!started) { ctx.moveTo(X, Y); started = true; } else ctx.lineTo(X, Y);
    }
    ctx.stroke();
    ctx.restore();

    /* the highest point, marked */
    dot(ctx, noonX, scaleY(maxAlt), 3.4, W.orange);
    glow(ctx, noonX, scaleY(maxAlt), 34, '233,107,66', .30);
    label(ctx, 'ZUHR BEGINS', noonX + 10, scaleY(maxAlt) + 14, { color: W.orange, size: 8, track: 1.1 });
    label(ctx, 'SUN AT ' + maxAlt.toFixed(1) + '°', noonX + 10, scaleY(maxAlt) + 26, { color: W.creamDim, size: 7.5, track: .9 });

    /* the shortest shadow, which the Asr sum subtracts */
    var shY = Math.min(y1 - 12, scaleY(0) + 18);
    label(ctx, 'SHORTEST SHADOW OF THE DAY — DHILL AL-ZAWAL', x1, shY, { color: W.creamDim, size: 7.5, align: 'right', track: .9 });

    label(ctx, 'BEFORE', x0 + (x1 - x0) * .25, y1 + 12, { color: W.creamDim, size: 7.5, align: 'center', track: 1 });
    label(ctx, 'AFTER', x0 + (x1 - x0) * .75, y1 + 12, { color: W.creamDim, size: 7.5, align: 'center', track: 1 });
    label(ctx, city.name + ' · ' + city.lat.toFixed(2) + '°N · SUN ' + (t.dec >= 0 ? '+' : '') + t.dec.toFixed(1) + '°', 12, 12, {
      color: W.creamDim, size: 8, track: 1
    });
    label(ctx, 'NOON ' + clock(t.noon) + ' · CLOCK NOON IS NOT SOLAR NOON', x1, 12, { color: W.creamDim, size: 7.5, align: 'right', track: .8 });
  }

  /* ---------------------------------------------------------
     02 · FIVE ANGLES — أوقات الصلاة
     --------------------------------------------------------- */
  function platePrayers(ctx, w, h) {
    var padL = 40, padR = 18, top = 30, bot = 96;
    var x0 = padL, x1 = w - padR, y0 = top, y1 = h - bot;
    var t = prayerTimes(city, today);
    var lo = -20, hi = 95;
    var sy = function (alt) { return y1 - (alt - lo) / (hi - lo) * (y1 - y0); };
    var sx = function (hr) { return x0 + (x1 - x0) * (hr / 24); };

    /* the twilight band, where two of the five are measured */
    ctx.save();
    ctx.fillStyle = 'rgba(167,139,250,.10)';
    ctx.fillRect(x0, sy(0), x1 - x0, sy(-18) - sy(0));
    ctx.restore();
    hairline(ctx, x0, sy(0), x1, sy(0), W.lineHi);
    label(ctx, 'THE TWILIGHT BAND · 18° DEEP', x1 - 6, sy(-9), { color: 'rgba(167,139,250,.8)', size: 7, align: 'right', track: .9 });

    ctx.save();
    ctx.strokeStyle = W.cream;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    var started = false;
    for (var hr = 0; hr <= 24; hr += .05) {
      var alt = sunAltitude(city, today, hr);
      if (alt < -22) { started = false; continue; }
      var X = sx(hr), Y = sy(alt);
      if (!started) { ctx.moveTo(X, Y); started = true; } else ctx.lineTo(X, Y);
    }
    ctx.stroke();
    ctx.restore();

    /* every mark gets a leader down to the lane, and the lanes alternate so
       Fajr and sunrise — minutes apart — never share a line */
    var marks = [
      ['FAJR', t.fajr, -city.fajr + '°'],
      ['SUNRISE', t.sunrise, 'horizon'],
      ['ZUHR', t.dhuhr, 'transit'],
      ['ASR', t.asr, 'shadow 1×'],
      ['MAGHRIB', t.maghrib, 'horizon'],
      ['ISHA', t.isha, (city.isha === '90' ? '+90 min' : '−' + city.isha + '°')]
    ];
    var lane = y1 + 12;
    hairline(ctx, x0, lane, x1, lane, W.line);
    marks.forEach(function (m, i) {
      if (m[1] == null) return;
      var X = sx(m[1]);
      var alt = sunAltitude(city, today, m[1]);
      dot(ctx, X, sy(alt), 2.6, W.orange);
      hairline(ctx, X, sy(alt), X, lane, 'rgba(233,107,66,.35)');
      var row = i % 2 === 0 ? 0 : 1;
      var tx = Math.min(Math.max(X, x0 + 24), x1 - 24);
      var ri = row * 23;
      label(ctx, m[0], tx, lane + 12 + ri, { color: W.cream, size: 7.5, align: 'center', track: .9 });
      label(ctx, clock(m[1]), tx, lane + 22 + ri, { color: W.orange, size: 7.5, align: 'center' });
      label(ctx, m[2], tx, lane + 31 + ri, { color: W.creamDim, size: 6.5, align: 'center' });
    });

    label(ctx, 'THE FIVE ARE FOUR KINDS OF ANSWER: AN ANGLE, THE HORIZON, THE TRANSIT, A SHADOW', x0, 12, {
      color: W.creamDim, size: 7.5, track: .8
    });
    label(ctx, 'MIDNIGHT', x0, y1 - 6, { color: 'rgba(246,245,236,.30)', size: 6.5, track: .8 });
    label(ctx, 'MIDNIGHT', x1, y1 - 6, { color: 'rgba(246,245,236,.30)', size: 6.5, align: 'right', track: .8 });
  }

  /* ---------------------------------------------------------
     03 · THE TWO TWILIGHTS — الشفق والفجر الصادق
     --------------------------------------------------------- */
  function plateTwilight(ctx, w, h) {
    /* a cross-section of the sky at sunset: the sun going down the depth
       axis, and the three depths the calendars argue about */
    var cx = w * .21, hy = h * .30, R = Math.min(w * .16, h * .26);
    var depth = Math.min(h * .46, 118);          /* -18° is this many pixels down */

    /* the visible sky, above the horizon */
    ctx.save();
    ctx.strokeStyle = 'rgba(246,245,236,.20)';
    ctx.beginPath(); ctx.arc(cx, hy, R, Math.PI, 0); ctx.stroke();
    ctx.restore();
    hairline(ctx, cx - R, hy, cx + R, hy, W.lineHi);
    label(ctx, 'HORIZON', cx - R, hy - 8, { color: W.creamDim, size: 7, track: .9 });

    /* the depth axis, with the band the two angles live in */
    ctx.save();
    var g = ctx.createLinearGradient(0, hy, 0, hy + depth);
    g.addColorStop(0, 'rgba(233,107,66,.20)');
    g.addColorStop(.55, 'rgba(167,139,250,.13)');
    g.addColorStop(1, 'rgba(167,139,250,.04)');
    ctx.fillStyle = g;
    ctx.fillRect(cx - R, hy, R * 2, depth);
    ctx.restore();
    hairline(ctx, cx, hy, cx, hy + depth + 8, 'rgba(246,245,236,.25)');

    [[-6, 'CIVIL', 'first star'], [-12, 'NAUTICAL', 'horizon lost'],
     [-18, 'ASTRONOMICAL', 'true dark']].forEach(function (p2, i) {
      var y = hy + depth * (Math.abs(p2[0]) / 18);
      dot(ctx, cx, y, i === 2 ? 3.2 : 2.4, i === 2 ? W.cream : 'rgba(246,245,236,.55)');
      hairline(ctx, cx, y, cx + R + 6, y, 'rgba(246,245,236,.16)');
      label(ctx, p2[1] + ' ' + p2[0] + '°', cx + R + 12, y - 5, { color: W.creamDim, size: 7, track: .9 });
      label(ctx, p2[2], cx + R + 12, y + 5, { color: 'rgba(246,245,236,.38)', size: 6.2 });
    });

    /* the sun just under the horizon, on its way down */
    var sy2 = hy + depth * .15;
    dot(ctx, cx, sy2, 3.4, W.orange);
    glow(ctx, cx, sy2, 22, '233,107,66', .30);
    ctx.save();
    ctx.strokeStyle = 'rgba(233,107,66,.75)';
    ctx.beginPath();
    ctx.moveTo(cx + 12, sy2 + 4); ctx.lineTo(cx + 12, sy2 + 16);
    ctx.moveTo(cx + 9, sy2 + 12); ctx.lineTo(cx + 12, sy2 + 16); ctx.lineTo(cx + 15, sy2 + 12);
    ctx.stroke();
    ctx.restore();
    label(ctx, 'THE SUN', cx - 8, sy2, { color: W.orange, size: 7, align: 'right', track: .9 });

    var bx = w * .56, by = 26;
    label(ctx, 'WHAT THE SCHOOLS NAME', bx, by, { color: W.cream, size: 8, track: 1.1 });
    label(ctx, 'RED AFTERGLOW', bx, by + 22, { color: W.creamSoft, size: 7.5, track: 1 });
    label(ctx, 'Shafiʿi · Maliki · Hanbali', bx, by + 33, { color: 'rgba(246,245,236,.42)', size: 6.8 });
    label(ctx, 'WHITE AFTERGLOW', bx, by + 52, { color: W.creamSoft, size: 7.5, track: 1 });
    label(ctx, 'Hanafi', bx, by + 63, { color: 'rgba(246,245,236,.42)', size: 6.8 });
    label(ctx, 'SO ISHA COMES EARLIER', bx, by + 88, { color: W.orange, size: 7.5, track: 1 });
    label(ctx, 'on the same sun, the same evening', bx, by + 99, { color: W.creamDim, size: 6.8 });

    label(ctx, 'THE TWO DAWNS', bx, by + 124, { color: W.cream, size: 8, track: 1.1 });
    label(ctx, 'TRUE DAWN spreads along the horizon', bx, by + 140, { color: W.creamDim, size: 7 });
    label(ctx, 'FALSE DAWN stands up as a column', bx, by + 152, { color: W.creamDim, size: 7 });
    label(ctx, 'and fades — sunlight on interplanetary dust', bx, by + 164, { color: 'rgba(246,245,236,.42)', size: 6.5 });

    label(ctx, 'THE ANGLES ARE A CONVENTION: 18°, 17°, 15° — OR 90 MINUTES', 12, h - 9, {
      color: 'rgba(246,245,236,.40)', size: 7, track: .7
    });
  }

  /* ---------------------------------------------------------
     04 · THE DIRECTION — القبلة
     --------------------------------------------------------- */
  function plateQibla(ctx, w, h) {
    var cx = w * .30, cy = h * .54;
    var maxKm = 1;
    CITIES.forEach(function (c) { maxKm = Math.max(maxKm, distanceToKaaba(c.lat, c.lon)); });
    var R = Math.min(w * .26, h * .40);
    var scale = function (km) { return R * km / (maxKm * 1.1); };

    /* distance rings, named on the vertical axis so they never collide */
    [4000, 8000].forEach(function (km) {
      var rr = scale(km);
      if (rr > R) return;
      ctx.save();
      ctx.setLineDash([2, 5]);
      ctx.strokeStyle = 'rgba(246,245,236,.14)';
      ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 6.283); ctx.stroke();
      ctx.restore();
      label(ctx, (km / 1000) + ' 000 km', cx + 4, cy - rr, { color: 'rgba(246,245,236,.30)', size: 6.2 });
    });
    /* north up, east right: an azimuthal map centred on the Kaaba */
    hairline(ctx, cx, cy - R * 1.06, cx, cy + R * 1.06, 'rgba(246,245,236,.10)');
    hairline(ctx, cx - R * 1.06, cy, cx + R * 1.06, cy, 'rgba(246,245,236,.10)');
    label(ctx, 'N', cx, cy - R * 1.06 - 9, { color: W.creamDim, size: 7, align: 'center' });

    dot(ctx, cx, cy, 4, W.orange);
    glow(ctx, cx, cy, 24, '233,107,66', .45);

    var lx = w * .60, ly = 34;
    label(ctx, 'FROM MAKKAH', lx, ly, { color: W.cream, size: 7.5, track: 1.1 });
    label(ctx, 'BEARING', w - 12, ly, { color: W.creamDim, size: 6.5, align: 'right', track: .9 });

    CITIES.forEach(function (c, i) {
      var m = mapOf(c.lat, c.lon);
      var ang = (m.az - 90) * D2R;
      var rr = scale(m.km);
      var x = cx + Math.cos(ang) * rr, y = cy + Math.sin(ang) * rr;
      var on = c.id === city.id;
      hairline(ctx, cx, cy, x, y, on ? 'rgba(233,107,66,.55)' : 'rgba(246,245,236,.14)');
      dot(ctx, x, y, on ? 3 : 1.9, on ? W.cream : 'rgba(246,245,236,.5)');
      label(ctx, String(i + 1), x + 6, y - 5, {
        color: on ? W.cream : 'rgba(246,245,236,.45)', size: 6.2
      });
      var row = ly + 16 + i * 14;
      label(ctx, (i + 1) + '  ' + c.name, lx, row, { color: on ? W.cream : W.creamDim, size: 7, track: .4 });
      label(ctx, Math.round(m.km / 10) * 10 + ' km', lx + 118, row, { color: 'rgba(246,245,236,.40)', size: 6.5 });
      label(ctx, qiblaBearing(c.lat, c.lon).toFixed(1) + '°', w - 12, row, {
        color: on ? W.orange : W.creamDim, size: 7, align: 'right'
      });
    });

    label(ctx, 'A GREAT CIRCLE, NOT A LINE ON A FLAT MAP', 12, h - 10, {
      color: 'rgba(246,245,236,.45)', size: 7.5, track: .8
    });
  }

  /* ---------------------------------------------------------
     05 · WHEN THE CRESCENT CAN BE SEEN — الاستهلال
     --------------------------------------------------------- */
  function plateHilal(ctx, w, h) {
    var padL = 46, padR = 20, top = 34, bot = 46;
    var x0 = padL, x1 = w - padR, y0 = top, y1 = h - bot;
    var sx = function (deg) { return x0 + (x1 - x0) * (deg / 20); };
    var sy = function (deg) { return y1 - (y1 - y0) * (deg / 20); };

    /* the three zones, drawn as bands across the chart */
    ctx.save();
    ctx.fillStyle = 'rgba(246,245,236,.05)';
    ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    ctx.restore();
    /* naked-eye zone: arcv >= 5 and elongation >= 10.5 (Odeh, naked eye) */
    ctx.save();
    ctx.fillStyle = 'rgba(233,107,66,.16)';
    ctx.beginPath();
    ctx.moveTo(sx(10.5), sy(20));
    ctx.lineTo(sx(20), sy(20));
    ctx.lineTo(sx(20), sy(5));
    ctx.quadraticCurveTo(sx(13), sy(5), sx(10.5), sy(20));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    /* telescope zone: the strip below it */
    ctx.save();
    ctx.fillStyle = 'rgba(167,139,250,.13)';
    ctx.beginPath();
    ctx.moveTo(sx(8), sy(20));
    ctx.lineTo(sx(10.5), sy(20));
    ctx.quadraticCurveTo(sx(13), sy(5), sx(20), sy(5));
    ctx.lineTo(sx(20), sy(3));
    ctx.lineTo(sx(8), sy(3));
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    /* the Danjon limit, the one hard wall */
    ctx.save();
    ctx.setLineDash([4, 5]);
    ctx.strokeStyle = 'rgba(233,107,66,.85)';
    ctx.beginPath(); ctx.moveTo(sx(7), y0); ctx.lineTo(sx(7), y1); ctx.stroke();
    ctx.restore();
    label(ctx, 'DANJON 7°', sx(7) + 5, y0 + 8, { color: 'rgba(233,107,66,.95)', size: 7.5, track: 1 });
    label(ctx, 'NEVER SEEN BELOW HERE', sx(7) + 5, y0 + 20, { color: 'rgba(233,107,66,.7)', size: 6.5, track: .8 });

    /* axes */
    hairline(ctx, x0, y1, x1, y1, W.lineHi);
    hairline(ctx, x0, y0, x0, y1, W.lineHi);
    [5, 10, 15, 20].forEach(function (d) {
      hairline(ctx, sx(d), y1, sx(d), y1 + 4, W.line);
      label(ctx, d + '°', sx(d), y1 + 12, { color: W.creamDim, size: 7, align: 'center' });
      hairline(ctx, x0 - 4, sy(d), x0, sy(d), W.line);
      label(ctx, d + '°', x0 - 7, sy(d), { color: W.creamDim, size: 7, align: 'right' });
    });
    label(ctx, 'ELONGATION →  the gap from the sun', x1, y1 - 10, { color: W.creamDim, size: 7.2, align: 'right', track: .8 });

    label(ctx, 'NAKED EYE', sx(15.5), sy(11), { color: W.cream, size: 8, align: 'center', track: 1.1 });
    label(ctx, 'BINOCULARS AND TELESCOPES', sx(15), sy(6.5), { color: 'rgba(246,245,236,.75)', size: 7.5, align: 'center', track: .9 });
    label(ctx, 'IMPOSSIBLE TONIGHT', sx(4), sy(16), { color: W.creamDim, size: 7.5, align: 'center', track: .9 });

    /* the three classical failure cases, numbered, explained in one line */
    [[2.2, 1.2], [6, 3.2], [9, 3.4]].forEach(function (p2, i) {
      dot(ctx, sx(p2[0]), sy(p2[1]), 2.6, 'rgba(246,245,236,.8)');
      label(ctx, String(i + 1), sx(p2[0]), sy(p2[1]) - 8, { color: 'rgba(246,245,236,.6)', size: 6.2, align: 'center' });
    });
    label(ctx, '1 conjunction after sunset · 2 the moon sets first · 3 under 7°, nobody sees it', x0, h - 9, {
      color: 'rgba(246,245,236,.50)', size: 6.8
    });
    label(ctx, 'ARC OF VISION ↑   ·   FOUR NUMBERS DECIDE: ALTITUDE, ELONGATION, LAG, ILLUMINATION', 12, 12, {
      color: W.creamDim, size: 7.2, track: .7
    });
  }

  /* ---------------------------------------------------------
     06 · THE MONTH — الشهر
     --------------------------------------------------------- */
  function plateMonth(ctx, w, h) {
    var cx = w * .5, cy = h * .55, R = Math.min(w * .26, h * .33);
    var days = [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29];
    var acc = 0, bounds = [];
    days.forEach(function (d) { acc += d; bounds.push(acc); });

    /* 354 days as radial ticks; every longer month ends on an orange one */
    for (var i = 0; i < 354; i++) {
      var a = (i / 354) * 6.283 - Math.PI / 2;
      var isEnd = bounds.indexOf(i + 1) !== -1;
      ctx.save();
      ctx.strokeStyle = isEnd ? 'rgba(233,107,66,.95)' : 'rgba(246,245,236,.22)';
      ctx.lineWidth = isEnd ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (R - (isEnd ? 7 : 3)), cy + Math.sin(a) * (R - (isEnd ? 7 : 3)));
      ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
      ctx.stroke();
      ctx.restore();
    }
    /* the twelve boundaries, numbered inward */
    var m0 = 0;
    days.forEach(function (d, m) {
      var a = (m0 / 354) * 6.283 - Math.PI / 2;
      label(ctx, String(m + 1), cx + Math.cos(a) * (R - 18), cy + Math.sin(a) * (R - 18), {
        color: 'rgba(246,245,236,.5)', size: 6.8, align: 'center'
      });
      m0 += d;
    });

    label(ctx, '354 DAYS', cx, cy - 6, { color: W.cream, size: 15, align: 'center', track: 2 });
    label(ctx, '12 MONTHS · 29 OR 30', cx, cy + 12, { color: W.creamDim, size: 7, align: 'center', track: 1 });

    label(ctx, 'THE MOON TAKES 29.53 DAYS TO RETURN TO THE SAME PHASE —', 12, 12, {
      color: W.creamDim, size: 7.5, track: .7
    });
    label(ctx, 'SO NO TWO MONTHS RUN TO 30, AND TWELVE OF THEM FALL 11 DAYS SHORT', 12, 23, {
      color: W.creamDim, size: 7.5, track: .7
    });
    label(ctx, 'RAMADAN ARRIVES 11 DAYS EARLIER EVERY YEAR — ALL THE WAY ROUND IN 33', w - 12, h - 10, {
      color: 'rgba(246,245,236,.45)', size: 7, align: 'right', track: .7
    });
  }

  /* ---------------------------------------------------------
     07 · THE TWENTY-EIGHT HOUSES — منازل القمر
     --------------------------------------------------------- */
  function plateMansions(ctx, w, h) {
    var cx = w * .5, cy = h * .54, R = Math.min(w * .24, h * .36);
    var phase = REDUCED ? .18 : (performance.now() % 12000) / 12000;

    ctx.save();
    ctx.strokeStyle = 'rgba(246,245,236,.16)';
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, R * .46, 0, 6.283); ctx.stroke();
    ctx.restore();

    /* 28 houses, each 12°51′ of the ecliptic */
    for (var i = 0; i < 28; i++) {
      var a = (i / 28) * 6.283 - Math.PI / 2;
      var inner = i % 7 === 0 ? R * .74 : R * .88;
      hairline(ctx, cx + Math.cos(a) * inner, cy + Math.sin(a) * inner,
        cx + Math.cos(a) * R, cy + Math.sin(a) * R, i % 7 === 0 ? W.cream : W.line);
      if (i % 7 === 0) {
        label(ctx, String(i + 1), cx + Math.cos(a) * (R - 13), cy + Math.sin(a) * (R - 13), {
          color: 'rgba(246,245,236,.55)', size: 7, align: 'center'
        });
      }
    }

    /* the moon, one house a night, on its own circle inside the wheel */
    var ma = ((phase * 28) / 28) * 6.283 - Math.PI / 2;
    var mx = cx + Math.cos(ma) * R * .46, my = cy + Math.sin(ma) * R * .46;
    glow(ctx, mx, my, 26, '246,245,236', .20);
    ctx.save();
    ctx.beginPath(); ctx.arc(mx, my, 9, 0, 6.283);
    ctx.fillStyle = 'rgba(246,245,236,.09)'; ctx.fill();
    ctx.beginPath(); ctx.arc(mx, my, 9, -Math.PI / 2, Math.PI / 2); ctx.closePath();
    ctx.fillStyle = 'rgba(246,245,236,.92)'; ctx.fill();
    ctx.restore();
    /* and the line it is walking */
    hairline(ctx, cx, cy, mx, my, 'rgba(246,245,236,.14)');
    dot(ctx, cx, cy, 2, 'rgba(246,245,236,.5)');

    label(ctx, 'THE ANWA — THE RAIN-STARS OF THE OLD CALENDAR', 12, 14, {
      color: W.creamDim, size: 7.5, track: .8
    });
    label(ctx, 'THE MOON SLEEPS IN ONE OF THE 28 HOUSES A NIGHT, 12°51′ EACH', 12, 26, {
      color: 'rgba(246,245,236,.45)', size: 7, track: .6
    });
    label(ctx, 'EVERY HOUSE HAS A NAME', w - 12, h - 10, {
      color: 'rgba(246,245,236,.40)', size: 7, align: 'right', track: .8
    });
  }

  /* ---------------------------------------------------------
     08 · THE TURNING YEAR — ميل الشمس
     --------------------------------------------------------- */
  function plateSeason(ctx, w, h) {
    var padL = 34, padR = 24, top = 34, bot = 44;
    var x0 = padL, x1 = w - padR, y0 = top, y1 = h - bot;
    var sy = function (dec) { return y0 + (y1 - y0) * (23.44 - dec) / (2 * 23.44); };
    var sx = function (doy) { return x0 + (x1 - x0) * (doy / 365); };
    hairline(ctx, x0, sy(0), x1, sy(0), W.lineHi);
    [23.44, 0, -23.44].forEach(function (d) {
      hairline(ctx, x0, sy(d), x1, sy(d), d === 0 ? W.lineHi : W.line);
      label(ctx, (d > 0 ? '+' : '') + d.toFixed(0) + '°', x0 - 6, sy(d), {
        color: W.creamDim, size: 7, align: 'right'
      });
    });
    /* the curve, sampled every four days of this year */
    var year = today.getUTCFullYear();
    ctx.save();
    ctx.strokeStyle = W.cream;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    for (var d = 0; d <= 365; d += 2) {
      var dt = new Date(Date.UTC(year, 0, 1 + d, 12));
      var dec = sunState(dt).dec;
      var X = sx(d), Y = sy(dec);
      d === 0 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y);
    }
    ctx.stroke();
    ctx.restore();

    var marks = [
      [79, 'EQUINOX', '20 MARCH'],
      [171, 'SOLSTICE', '21 JUNE'],
      [265, 'EQUINOX', '22 SEPTEMBER'],
      [355, 'SOLSTICE', '21 DECEMBER']
    ];
    marks.forEach(function (m, i) {
      var dt = new Date(Date.UTC(year, 0, 1 + m[0], 12));
      var dec = sunState(dt).dec;
      dot(ctx, sx(m[0]), sy(dec), 2.8, W.orange);
      label(ctx, m[1], sx(m[0]), y1 + 14, { color: W.orange, size: 7.5, align: 'center', track: 1 });
      label(ctx, m[2], sx(m[0]), y1 + 24, { color: W.creamDim, size: 6.5, align: 'center' });
    });

    /* today */
    var doy = Math.floor((today - Date.UTC(year, 0, 1)) / 86400000);
    var decToday = sunState(today).dec;
    hairline(ctx, sx(doy), y0, sx(doy), y1, 'rgba(233,107,66,.35)');
    dot(ctx, sx(doy), sy(decToday), 3.4, W.cream);
    label(ctx, 'TODAY ' + (decToday >= 0 ? '+' : '') + decToday.toFixed(1) + '°', sx(doy), sy(decToday) - 14, {
      color: W.cream, size: 7, align: 'right'
    });
    label(ctx, 'THE SUN\'S DECLINATION, DAY BY DAY — AND THE PRAYER TIMES GO WITH IT', 12, 12, {
      color: W.creamDim, size: 7.5, track: .8
    });
    label(ctx, '1 JANUARY', x0, h - 10, { color: 'rgba(246,245,236,.32)', size: 6.5, track: .8 });
    label(ctx, '31 DECEMBER', x1, h - 10, { color: 'rgba(246,245,236,.32)', size: 6.5, align: 'right', track: .8 });
  }

  var PLATES = {
    meridian: plateMeridian,
    prayers: platePrayers,
    twilight: plateTwilight,
    qibla: plateQibla,
    hilal: plateHilal,
    month: plateMonth,
    mansions: plateMansions,
    season: plateSeason
  };

  /* ---------------------------------------------------------
     mount
     --------------------------------------------------------- */
  var canvases = [];
  var running = false;

  function drawEntry(entry, t) {
    var f = fit(entry.cv);
    if (!f) return;
    entry.draw(f.ctx, f.w, f.h, t);
  }
  function drawAll(t) { canvases.forEach(function (e) { if (e.visible) drawEntry(e, t); }); }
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

  /* the table under the plates is filled from the same numbers the
     plates draw: one source, so the page cannot disagree with itself */
  var ROWS = [
    ['FAJR', 'fajr'], ['SUNRISE', 'sunrise'], ['ZUHR', 'dhuhr'],
    ['ASR', 'asr'], ['MAGHRIB', 'maghrib'], ['ISHA', 'isha']
  ];

  function paintTable() {
    var t = prayerTimes(city, today);
    var body = document.getElementById('falak-times');
    if (body) {
      body.innerHTML = ROWS.map(function (r) {
        return '<tr><th scope="row">' + r[0] + '</th><td>' + clock(t[r[1]]) + '</td></tr>';
      }).join('') +
        '<tr><th scope="row">ASR · HANAFI</th><td>' + clock(t.asrHanafi) + '</td></tr>';
    }
    var name = document.getElementById('falak-city');
    if (name) name.textContent = city.name;
    var bear = document.getElementById('falak-bearing');
    if (bear) bear.textContent = qiblaBearing(city.lat, city.lon).toFixed(1) + '°';
    var dist = document.getElementById('falak-distance');
    if (dist) dist.textContent = Math.round(distanceToKaaba(city.lat, city.lon)).toLocaleString('en-US') + ' km';
    var dec = document.getElementById('falak-dec');
    if (dec) {
      var d = sunState(today).dec;
      dec.textContent = (d >= 0 ? '+' : '') + d.toFixed(2) + '°';
    }
    Array.prototype.forEach.call(document.querySelectorAll('[data-city]'), function (b) {
      var on = b.getAttribute('data-city') === city.id;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.classList.toggle('is-on', on);
    });
  }

  function mount() {
    palette();
    var nodes = document.querySelectorAll('canvas[data-falak]');
    if (!nodes.length) return;
    canvases = Array.prototype.map.call(nodes, function (cv) {
      var name = cv.getAttribute('data-falak');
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

    Array.prototype.forEach.call(document.querySelectorAll('[data-city]'), function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-city');
        var next = CITIES.filter(function (c) { return c.id === id; })[0];
        if (!next) return;
        city = next;
        paintTable();
        drawAll(performance.now());
      });
    });

    /* the router reveals a page by class and fires no hashchange, so the
       section's own class is the only reliable "you are here" signal */
    var section = document.getElementById('falak');
    if (section && 'MutationObserver' in window) {
      new MutationObserver(function () {
        if (section.classList.contains('on')) setTimeout(function () { drawAll(performance.now()); }, 30);
      }).observe(section, { attributes: true, attributeFilter: ['class'] });
    }
    addEventListener('resize', function () { drawAll(performance.now()); }, { passive: true });
    addEventListener('hashchange', function () { setTimeout(function () { paintTable(); drawAll(performance.now()); }, 60); });
    addEventListener('popstate', function () { setTimeout(function () { drawAll(performance.now()); }, 60); });
    window.__WING_FALAK_REDRAW__ = function () { paintTable(); drawAll(performance.now()); };

    paintTable();
    drawAll(performance.now());
  }

  /* a small public surface, so the numbers can be tested rather than trusted */
  window.WingFalak = {
    cities: CITIES,
    times: prayerTimes,
    qibla: qiblaBearing,
    distance: distanceToKaaba,
    sun: sunState,
    clock: clock,
    setCity: function (id) {
      var c = CITIES.filter(function (x) { return x.id === id; })[0];
      if (c) { city = c; paintTable(); drawAll(performance.now()); }
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
