/* Three worlds beyond the Moon and Mars: Jupiter, Vesta and Ceres.
 *
 * The globe in js/globe-viewer.js is a bundle built around two spheres, the
 * Moon and Mars, each with a photograph stretched over it. Rather than unpick
 * that bundle, this module adds the extra worlds afterwards: one sphere per
 * world, copied from the Moon's, carrying a map painted here in the browser in
 * the same equirectangular layout NASA's photographs use. Ceres then swaps its
 * painted map for Dawn's real photograph as soon as it has loaded.
 *
 * js/explore.js reads the same painted maps for the flat canvas fallback, so a
 * browser without WebGL still shows the right world. Both paths share one
 * definition per world, below.
 */
import { GlobeView } from './globe-viewer.js';

const TAU = Math.PI * 2;

/* ------------------------------------------------------------------ */
/* Small canvas helpers                                               */
/* ------------------------------------------------------------------ */

function makeCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

/* A repeatable scatter: the same seed always paints the same craters, so a
   world looks the same on every visit. */
function seeded(seed) {
  let s = seed >>> 0;
  return function () {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function mix(a, b, t) {
  return a + (b - a) * t;
}

function clamp(v, lo, hi) {
  return v < lo ? lo : (v > hi ? hi : v);
}

/* ------------------------------------------------------------------ */
/* Jupiter: bands, storms, and the Great Red Spot                     */
/* ------------------------------------------------------------------ */

/* Latitude, colour. Jupiter's belts and zones run the whole way round, so the
   map is built from bands and then stirred, the way the planet's winds do. */
const JUPITER_BANDS = [
  [90, [122, 116, 110]],
  [74, [158, 148, 134]],
  [62, [196, 181, 157]],
  [52, [230, 217, 191]],
  [44, [205, 172, 132]],
  [38, [238, 227, 202]],
  [30, [198, 158, 112]],
  [24, [237, 225, 199]],
  [17, [175, 121, 78]],
  [11, [241, 229, 203]],
  [4, [214, 166, 116]],
  [-3, [197, 137, 91]],
  [-12, [239, 227, 201]],
  [-20, [177, 111, 69]],
  [-30, [233, 219, 191]],
  [-38, [198, 158, 116]],
  [-48, [223, 209, 181]],
  [-58, [176, 158, 136]],
  [-70, [149, 141, 131]],
  [-90, [121, 115, 109]]
];

function jupiterBand(lat) {
  for (let i = 1; i < JUPITER_BANDS.length; i += 1) {
    const top = JUPITER_BANDS[i - 1];
    const bottom = JUPITER_BANDS[i];
    if (lat >= bottom[0]) {
      const t = (top[0] - lat) / (top[0] - bottom[0]);
      return [
        mix(top[1][0], bottom[1][0], t),
        mix(top[1][1], bottom[1][1], t),
        mix(top[1][2], bottom[1][2], t)
      ];
    }
  }
  return JUPITER_BANDS[JUPITER_BANDS.length - 1][1];
}

function jupiterMap(w, h) {
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const img = ctx.createImageData(w, h);
  const px = img.data;
  let i = 0;
  for (let y = 0; y < h; y += 1) {
    const lat = 90 - ((y + 0.5) * 180) / h;
    const band = jupiterBand(lat);
    /* The poles are dimmer and greyer than the tropics. */
    const polar = clamp((Math.abs(lat) - 62) / 28, 0, 1);
    for (let x = 0; x < w; x += 1) {
      const lon = ((x + 0.5) * 360) / w - 180;
      /* Two slow waves: long ribbons that wander across the belts instead of
         sitting on perfectly straight lines of latitude. */
      const flow =
        Math.sin(lon * 0.031 + Math.sin(lat * 0.15) * 2.1) * 0.55 +
        Math.sin(lon * 0.077 - lat * 0.09) * 0.3 +
        Math.sin(lon * 0.19 + lat * 0.42) * 0.15;
      const shade = (1 + flow * 0.085) * (1 - polar * 0.3);
      px[i] = clamp(band[0] * shade, 0, 255);
      px[i + 1] = clamp(band[1] * shade, 0, 255);
      px[i + 2] = clamp(band[2] * shade * (1 - polar * 0.12), 0, 255);
      px[i + 3] = 255;
      i += 4;
    }
  }
  ctx.putImageData(img, 0, 0);

  /* The Great Red Spot: 22 degrees south, in the South Tropical Belt, wider
     than Earth and still going after two centuries of watching. */
  const gx = ((70 + 180) / 360) * w;
  const gy = ((90 - -22) / 180) * h;
  const rx = w * 0.062;
  const ry = h * 0.038;
  ctx.save();
  ctx.translate(gx, gy);
  ctx.scale(1, ry / rx);
  const spot = ctx.createRadialGradient(0, 0, rx * 0.12, 0, 0, rx);
  spot.addColorStop(0, 'rgba(146,60,36,0.94)');
  spot.addColorStop(0.5, 'rgba(191,101,59,0.88)');
  spot.addColorStop(0.82, 'rgba(224,196,152,0.6)');
  spot.addColorStop(1, 'rgba(224,196,152,0)');
  ctx.fillStyle = spot;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, TAU);
  ctx.fill();
  ctx.restore();

  /* White ovals: the small storms that ride the southern belt. */
  const rand = seeded(1979);
  for (let k = 0; k < 9; k += 1) {
    const ox = rand() * w;
    const oy = ((90 - (rand() * 30 - 42)) / 180) * h;
    const orx = w * (0.006 + rand() * 0.012);
    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(1, 0.55);
    const oval = ctx.createRadialGradient(0, 0, 0, 0, 0, orx);
    oval.addColorStop(0, 'rgba(248,242,226,0.72)');
    oval.addColorStop(1, 'rgba(248,242,226,0)');
    ctx.fillStyle = oval;
    ctx.beginPath();
    ctx.arc(0, 0, orx, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  return canvas;
}

/* ------------------------------------------------------------------ */
/* Vesta and Ceres: airless rock, crater on crater                     */
/* ------------------------------------------------------------------ */

/* Both are drawn the same way: a mottled grey ground, then a scatter of
   craters with a dark floor and a bright rim, which is what sunlight does to
   an airless surface. The differences are size, tone and the scars each one
   is known for. */
function hash(x, y, seed) {
  let h = (x * 374761393 + y * 668265263 + seed * 1274126177) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/* Smooth noise that joins up where the map wraps, so the seam down the back of
   the globe is not a seam. Cheaper than trigonometry and it does not moiré. */
function noiseAt(lon, lat, cells, seed) {
  const x = (lon / 360) * cells;
  const y = ((lat + 90) / 180) * (cells / 2);
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const fx = x - xi;
  const fy = y - yi;
  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);
  const x0 = ((xi % cells) + cells) % cells;
  const x1 = (x0 + 1) % cells;
  const top = mix(hash(x0, yi, seed), hash(x1, yi, seed), u);
  const bottom = mix(hash(x0, yi + 1, seed), hash(x1, yi + 1, seed), u);
  return mix(top, bottom, v);
}

function rockyMap(w, h, options) {
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const tone = options.tone;
  const img = ctx.createImageData(w, h);
  const px = img.data;
  let i = 0;
  for (let y = 0; y < h; y += 1) {
    const lat = 90 - ((y + 0.5) * 180) / h;
    const polar = clamp((Math.abs(lat) - 52) / 38, 0, 1);
    for (let x = 0; x < w; x += 1) {
      const lon = ((x + 0.5) * 360) / w - 180;
      /* Three sizes of grain: the broad swells of old terrain, then the fine
         dust on top of it. */
      const grain =
        (noiseAt(lon + 180, lat, 9, 11) - 0.5) * 0.62 +
        (noiseAt(lon + 180, lat, 26, 23) - 0.5) * 0.26 +
        (noiseAt(lon + 180, lat, 70, 37) - 0.5) * 0.12;
      const shade = 1 + grain * 0.34 - polar * 0.2;
      px[i] = clamp(tone[0] * shade, 0, 255);
      px[i + 1] = clamp(tone[1] * shade, 0, 255);
      px[i + 2] = clamp(tone[2] * shade, 0, 255);
      px[i + 3] = 255;
      i += 4;
    }
  }
  ctx.putImageData(img, 0, 0);

  const rand = seeded(options.seed);
  for (let k = 0; k < options.craters; k += 1) {
    const lat = (rand() * 2 - 1) * 84;
    const lon = rand() * 360 - 180;
    const cx = ((lon + 180) / 360) * w;
    const cy = ((90 - lat) / 180) * h;
    /* Most craters are small: the cube keeps the giants rare. */
    const r = (0.003 + Math.pow(rand(), 3) * 0.042) * w;
    const squash = 0.6 + rand() * 0.32;
    /* Each crater catches the light a little differently, so the map does not
       read as a pattern of drawn rings. */
    const rim = (0.12 + rand() * 0.16).toFixed(3);
    const bowl = ctx.createRadialGradient(0, 0, r * 0.06, 0, 0, r);
    bowl.addColorStop(0, 'rgba(56,50,44,0.32)');
    bowl.addColorStop(0.62, 'rgba(94,86,76,0.13)');
    bowl.addColorStop(0.88, 'rgba(232,222,203,' + rim + ')');
    bowl.addColorStop(1, 'rgba(232,222,203,0)');
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, squash);
    ctx.fillStyle = bowl;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  if (options.basin) {
    /* One enormous impact basin, towards the south pole. */
    const b = options.basin;
    const cx = ((b.lon + 180) / 360) * w;
    const cy = ((90 - b.lat) / 180) * h;
    const r = b.size * w;
    const bowl = ctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
    bowl.addColorStop(0, 'rgba(50,45,40,0.5)');
    bowl.addColorStop(0.72, 'rgba(96,88,78,0.22)');
    bowl.addColorStop(0.93, 'rgba(233,224,206,0.34)');
    bowl.addColorStop(1, 'rgba(233,224,206,0)');
    ctx.fillStyle = bowl;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, TAU);
    ctx.fill();
  }

  if (options.troughs) {
    /* The deep grooves that run round the equator on Vesta, in broken runs
       rather than one ruled line. */
    ctx.strokeStyle = 'rgba(46,42,38,0.14)';
    for (let k = 0; k < 3; k += 1) {
      const y = ((90 - (k * 2.6 - 6)) / 180) * h;
      const from = rand() * w * 0.5;
      ctx.lineWidth = Math.max(1, w * (0.002 + rand() * 0.004));
      ctx.beginPath();
      ctx.moveTo(from, y);
      ctx.bezierCurveTo(from + w * 0.16, y - h * 0.03, from + w * 0.3, y + h * 0.03, from + w * 0.46, y);
      ctx.stroke();
    }
  }

  if (options.bright) {
    /* Salt that has come up through the crust and dried in the sunlight. */
    const spots = seeded(options.seed + 31);
    for (let k = 0; k < options.bright; k += 1) {
      const cx = spots() * w;
      const cy = ((90 - (spots() * 60 - 30)) / 180) * h;
      const r = w * (0.003 + spots() * 0.007);
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      glow.addColorStop(0, 'rgba(255,253,246,0.9)');
      glow.addColorStop(0.5, 'rgba(246,241,229,0.4)');
      glow.addColorStop(1, 'rgba(246,241,229,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, TAU);
      ctx.fill();
    }
  }

  return canvas;
}

function vestaMap(w, h) {
  return rockyMap(w, h, {
    tone: [138, 128, 112],
    seed: 1807,
    craters: 150,
    /* Rheasilvia: the basin at the south pole, nearly as wide as Vesta itself. */
    basin: { lat: -70, lon: -59, size: 0.115 },
    troughs: true
  });
}

function ceresMap(w, h) {
  return rockyMap(w, h, {
    tone: [126, 124, 118],
    seed: 1801,
    craters: 105,
    /* Occator crater and its bright salt, which is what Dawn came for. */
    bright: 8
  });
}

/* ------------------------------------------------------------------ */
/* One definition per world                                           */
/* ------------------------------------------------------------------ */

/* The globe shows longitude -(90 + yaw): the Moon's own turn of -90 degrees
   puts longitude 0 at the middle of the disc, which is where the Apollo sites
   are. These three are turned so each world opens on the thing it is known
   for. */
const WORLDS = {
  Jupiter: {
    /* The Great Red Spot, 22 degrees south and 70 east. */
    yaw: -2.79,
    halo: 0xffc98a,
    tint: 0xd8b98a,
    paint: jupiterMap
  },
  Vesta: {
    /* Rheasilvia, the basin at the south pole. */
    yaw: -0.541,
    halo: 0xf0d8b4,
    tint: 0x8a8070,
    paint: vestaMap
  },
  Ceres: {
    /* Occator and its salt. */
    yaw: 0.536,
    halo: 0xe9e3d6,
    tint: 0x7e7c76,
    paint: ceresMap,
    /* Dawn photographed the whole surface; the painted map holds the place
       until the photograph arrives. */
    photo: 'textures/ceres-color.jpg'
  }
};

/* Painted once per world and kept, because three surfaces ask for the same
   pixels: the globe's own texture, its fallback, and the swap-out below. */
const painted = {};
function paint(world, w, h) {
  const key = world + '@' + w + 'x' + h;
  if (!painted[key]) painted[key] = WORLDS[world].paint(w, h);
  return painted[key];
}

/* ------------------------------------------------------------------ */
/* The globe: one more sphere per world                               */
/* ------------------------------------------------------------------ */

/* What a world wears before its map is painted: one flat colour, so a sphere
   that should never be seen is never seen wearing the Moon's face. */
function flatMap(colour) {
  const canvas = makeCanvas(4, 4);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#' + colour.toString(16).padStart(6, '0');
    ctx.fillRect(0, 0, 4, 4);
  }
  return canvas;
}

/* Copying the Moon's sphere keeps every world on the same radius, so the pins
   land where the drawn ground is, and the globe never has to be told how big
   any of them are. */
function install(globe) {
  if (globe.__eeWorlds || !globe.spinner || !globe.moon || !globe.moon.material) return;
  const moon = globe.moon;
  const source = moon.material.map ||
    (globe.halo && globe.halo.material && globe.halo.material.map);
  if (!source || !source.clone) return;

  const made = {};
  Object.keys(WORLDS).forEach((world) => {
    const def = WORLDS[world];
    const texture = source.clone();
    /* A flat colour until the world is asked for: painting three maps inside
       the constructor would hold the first frame for a third of a second. */
    texture.image = flatMap(def.tint);
    texture.needsUpdate = true;

    const material = moon.material.clone();
    material.map = texture;
    /* The Moon's height map would shade the wrong world. */
    material.bumpMap = null;
    material.bumpScale = 0;
    material.needsUpdate = true;

    const mesh = new moon.constructor(moon.geometry, material);
    mesh.name = 'world-' + world;
    mesh.visible = false;
    /* Inside the spinner, so the globe's own turn, drag and projection carry
       every world with them. */
    globe.spinner.add(mesh);
    if (globe.maps && globe.maps.push) globe.maps.push(texture);
    made[world] = { mesh: mesh, texture: texture, painted: false };
  });
  globe.__eeWorlds = made;

  const ceres = made.Ceres;
  if (ceres && WORLDS.Ceres.photo) {
    const photo = new Image();
    photo.onload = function () {
      /* Dawn's own photograph beats anything painted here. */
      ceres.texture.image = photo;
      ceres.texture.needsUpdate = true;
      ceres.painted = true;
      if (globe.draw) globe.draw();
    };
    photo.src = WORLDS.Ceres.photo;
  }
}

/* A map is painted the first time its world is shown, and kept for the visit
   after that. */
function paintWorld(globe, world) {
  const entry = globe.__eeWorlds && globe.__eeWorlds[world];
  if (!entry || entry.painted) return;
  entry.painted = true;
  entry.texture.image = paint(world, 1024, 512);
  entry.texture.needsUpdate = true;
  if (globe.draw) globe.draw();
}

/* The world that is on screen is painted at once; the others while the page is
   quiet, so the first turn to Jupiter costs nothing. */
function warm(globe) {
  if (globe.__eeWarm) return;
  globe.__eeWarm = true;
  const later = typeof window.requestIdleCallback === 'function'
    ? window.requestIdleCallback
    : function (fn) { setTimeout(fn, 700); };
  later(function () {
    Object.keys(globe.__eeWorlds || {}).forEach(function (world) {
      paintWorld(globe, world);
    });
  });
}

/* The bundle decides which sphere is on show; this runs straight afterwards so
   the new worlds can take their turn in the same decision. */
const applyWorld = GlobeView.prototype.applyWorld;
GlobeView.prototype.applyWorld = function () {
  applyWorld.call(this);
  /* Nothing in here may take the globe down with it: if a world cannot be
     added, the Moon and Mars still turn exactly as they did before. */
  try {
    showThisWorld(this);
  } catch (error) {
    if (!this.__eeComplained) {
      this.__eeComplained = true;
      console.warn('The extra worlds could not be drawn:', error);
    }
  }
};

function showThisWorld(globe) {
  install(globe);
  const worlds = globe.__eeWorlds;
  if (!worlds) return;

  const current = globe.world;
  Object.keys(worlds).forEach((world) => {
    worlds[world].mesh.visible = world === current;
  });

  const def = WORLDS[current];
  if (!def) return;
  /* The Moon and Mars step aside, and the halo takes the colour of this
     world's sky instead of the Moon's blue or Mars' rust. */
  globe.moon.visible = false;
  globe.mars.visible = false;
  if (globe.atmosphere && globe.atmosphere.material) globe.atmosphere.material.opacity = 0;
  if (globe.halo) {
    globe.halo.visible = true;
    if (globe.halo.material && globe.halo.material.color) globe.halo.material.color.set(def.halo);
  }
  if (globe.rim) globe.rim.intensity = 0.55;
  paintWorld(globe, current);
  warm(globe);
}

/* What the page calls on the globe it already has, instead of building
   another one: add the spheres here, then show the world it is on. */
GlobeView.prototype.installWorlds = function () {
  install(this);
  this.applyWorld();
};

/* Each new world starts turned to its own face: Jupiter to the Great Red
   Spot, Ceres to the crater Dawn spent months over. */
const setWorld = GlobeView.prototype.setWorld;
GlobeView.prototype.setWorld = function (world) {
  setWorld.call(this, world);
  const def = WORLDS[world];
  if (!def || this.baseYaw === def.yaw) return;
  this.baseYaw = def.yaw;
  this.yaw = def.yaw;
  this.sway = 0;
  if (this.draw) this.draw();
};

/* ------------------------------------------------------------------ */
/* What the rest of the page reads                                    */
/* ------------------------------------------------------------------ */

window.SolvixPlanets = {
  worlds: Object.keys(WORLDS),
  /* The flat globe draws its own pixels, so it gets the painted map at its own
     size rather than a canvas it cannot read. */
  sample(world, w, h) {
    if (!WORLDS[world]) return null;
    const canvas = makeCanvas(w, h);
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(paint(world, 1024, 512), 0, 0, w, h);
    return { width: w, height: h, data: ctx.getImageData(0, 0, w, h).data };
  }
};

window.SolvixGlobe = GlobeView;
/* The globe is already on the page. This tells js/explore.js that the class
   has learned three more worlds, so it can hand them to that globe — not ask
   for a new one. */
window.dispatchEvent(new Event('solvix:planets-ready'));
