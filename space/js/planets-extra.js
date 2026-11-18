/* Three worlds beyond the Moon and Mars: Jupiter, Vesta and Ceres.
 *
 * The globe in js/globe-viewer.js is a bundle built around two spheres, the
 * Moon and Mars. Rather than unpick that bundle, this module adds the extra
 * worlds afterwards: one sphere per world, copied from the Moon's geometry so
 * every world is the same size on screen, wearing the surface a mission
 * actually photographed.
 *
 * The maps in textures/worlds/ are the real thing — Cassini/Hubble's Jupiter,
 * Dawn's Vesta and Ceres, LRO's Moon — and where the mission also mapped the
 * ground in three dimensions, its real relief is worn as a normal map so the
 * globe's own light catches the crater walls instead of sliding over a decal.
 * Where those files come from, and who to credit, is in README.md.
 *
 * js/explore.js reads the same files for the flat canvas fallback, so a browser
 * without WebGL shows the same world. Both paths share one table, below.
 */
import { GlobeView } from './globe-viewer.js';

/* ------------------------------------------------------------------ */
/* One definition per world                                           */
/* ------------------------------------------------------------------ */

/* The globe shows longitude -(90 + yaw): the Moon's own turn of -90 degrees
   puts longitude 0 at the middle of the disc, which is where the Apollo sites
   are. These three are turned so each world opens on the thing it is known
   for, and the map is the photograph of that same longitude. */
const WORLDS = {
  Jupiter: {
    /* The Great Red Spot, 22 degrees south of the equator. */
    yaw: -2.79,
    halo: 0xffc98a,
    tint: 0xd8b98a,
    map: 'textures/worlds/jupiter.jpg',
    /* A gas giant has no ground to cast a shadow: no relief map here. */
    credit: 'Hubble OPAL and Cassini imagery'
  },
  Vesta: {
    /* Rheasilvia, the basin at the south pole. */
    yaw: -0.541,
    halo: 0xf0d8b4,
    tint: 0x8a8070,
    map: 'textures/worlds/vesta.jpg',
    relief: 'textures/worlds/vesta-normal.png',
    reliefScale: 0.8,
    credit: 'Dawn framing camera'
  },
  Ceres: {
    /* Occator and its salt. */
    yaw: 0.536,
    halo: 0xe9e3d6,
    tint: 0x7e7c76,
    map: 'textures/worlds/ceres.jpg',
    relief: 'textures/worlds/ceres-normal.png',
    reliefScale: 0.8,
    credit: 'Dawn framing camera'
  }
};

const MAPS = {};
Object.keys(WORLDS).forEach(function (world) { MAPS[world] = WORLDS[world].map; });

/* ------------------------------------------------------------------ */
/* Small canvas helpers                                               */
/* ------------------------------------------------------------------ */

function makeCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

/* What a world wears for the moment before its photograph arrives: one flat
   colour, so a sphere that should never be seen is never seen wearing the
   Moon's face. */
function flatMap(colour) {
  const canvas = makeCanvas(4, 4);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#' + colour.toString(16).padStart(6, '0');
    ctx.fillRect(0, 0, 4, 4);
  }
  return canvas;
}

/* ------------------------------------------------------------------ */
/* The globe: one more sphere per world                               */
/* ------------------------------------------------------------------ */

/* Copying the Moon's sphere keeps every world on the same radius, so the pins
   land where the photographed ground is, and the globe never has to be told
   how big any of them are. */
function install(globe) {
  if (globe.__eeWorlds || !globe.spinner || !globe.moon || !globe.moon.material) return;
  const moon = globe.moon;
  const source = moon.material.map ||
    (globe.halo && globe.halo.material && globe.halo.material.map);
  if (!source || !source.clone) return;

  const made = {};
  Object.keys(WORLDS).forEach(function (world) {
    const def = WORLDS[world];
    const texture = source.clone();
    /* A flat colour until the photograph is asked for: decoding five 2k maps
       inside the constructor would hold the first frame for a third of a
       second. */
    texture.image = flatMap(def.tint);
    texture.needsUpdate = true;

    const material = moon.material.clone();
    material.map = texture;
    /* The Moon's own height map would shade the wrong world. */
    material.bumpMap = null;
    material.bumpScale = 0;
    material.normalMap = null;
    material.needsUpdate = true;

    const mesh = new moon.constructor(moon.geometry, material);
    mesh.name = 'world-' + world;
    mesh.visible = false;
    /* Inside the spinner, so the globe's own turn, drag and projection carry
       every world with them. */
    globe.spinner.add(mesh);
    if (globe.maps && globe.maps.push) globe.maps.push(texture);
    made[world] = { mesh: mesh, texture: texture, material: material, loaded: false };
  });
  globe.__eeWorlds = made;
}

/* Fetch one world's photograph and, where it has one, its relief. Either can
   fail without taking the world down: the flat colour simply stays. */
function wear(globe, world) {
  const entry = globe.__eeWorlds && globe.__eeWorlds[world];
  const def = WORLDS[world];
  if (!entry || !def || entry.loading || entry.loaded) return;
  entry.loading = true;

  const photo = new Image();
  photo.onload = function () {
    entry.texture.image = photo;
    entry.texture.needsUpdate = true;
    entry.loaded = true;
    if (globe.draw) globe.draw();
  };
  photo.onerror = function () {
    /* Try again next time the world is asked for. */
    entry.loading = false;
  };
  photo.src = def.map;

  if (!def.relief) return;
  const relief = new Image();
  relief.onload = function () {
    /* Wearing the mission's real shape: the normal map is kept out of sRGB so
       the vectors stay vectors. */
    const normal = entry.texture.clone();
    normal.image = relief;
    normal.colorSpace = '';
    normal.needsUpdate = true;
    entry.material.normalMap = normal;
    if (entry.material.normalScale && entry.material.normalScale.set) {
      entry.material.normalScale.set(def.reliefScale, def.reliefScale);
    }
    entry.material.needsUpdate = true;
    if (globe.maps && globe.maps.push) globe.maps.push(normal);
    if (globe.draw) globe.draw();
  };
  relief.src = def.relief;
}

/* The world on screen is dressed at once; the others while the page is quiet,
   so the first turn to Jupiter costs nothing. */
function warm(globe) {
  if (globe.__eeWarm) return;
  globe.__eeWarm = true;
  const later = typeof window.requestIdleCallback === 'function'
    ? window.requestIdleCallback
    : function (fn) { setTimeout(fn, 700); };
  later(function () {
    Object.keys(globe.__eeWorlds || {}).forEach(function (world) {
      wear(globe, world);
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
  Object.keys(worlds).forEach(function (world) {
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
  wear(globe, current);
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
  /* The file each world is wrapped in — the flat canvas in js/explore.js reads
     the same table, so there is only ever one place a map is named. */
  maps: MAPS,
  credit(world) {
    return WORLDS[world] ? WORLDS[world].credit : null;
  }
};

window.SolvixGlobe = GlobeView;
/* The globe is already on the page. This tells js/explore.js that the class
   has learned three more worlds, so it can hand them to that globe — not ask
   for a new one. */
window.dispatchEvent(new Event('solvix:planets-ready'));
