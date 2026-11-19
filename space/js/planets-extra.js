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
    /* Airless: no glow around the limb, only the ground. */
    halo: false,
    tint: 0x8a8070,
    map: 'textures/worlds/vesta.jpg',
    relief: 'textures/worlds/vesta-normal.png',
    reliefScale: 0.8,
    credit: 'Dawn framing camera'
  },
  Ceres: {
    /* Occator and its salt. */
    yaw: 0.536,
    halo: false,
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

/* A cloned texture in three.js still points at the same source, so writing an
   image into one copy writes it into every copy — the halo, the Moon and every
   world would end up wearing whichever photograph loaded last. Each world needs
   a source of its own before anything is painted into it. */
function detach(texture) {
  const source = texture && texture.source;
  if (!source || !source.constructor) return texture;
  /* Newer three.js can clone a source; this bundle's cannot, so ask its own
     class for a fresh one and hand it the same data. */
  if (typeof source.clone === 'function') {
    texture.source = source.clone();
  } else {
    texture.source = new source.constructor(source.data);
  }
  return texture;
}

/* A texture that has already been drawn keeps the shape of the image it was
   first uploaded with. Swapping a 4x4 stand-in for the photograph left Vesta
   and Ceres as flat, blurred spheres — the surface was there, the mipmaps
   were not. A fresh texture object is uploaded once, whole. */
function repaint(old, image) {
  const Texture = old.constructor;
  const texture = new Texture(image);
  texture.colorSpace = old.colorSpace;
  texture.anisotropy = old.anisotropy;
  texture.flipY = old.flipY;
  texture.wrapS = old.wrapS;
  texture.wrapT = old.wrapT;
  texture.needsUpdate = true;
  return texture;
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

/* The bundle's halo is a broad, flat disc of colour behind the sphere, and
   behind a world it reads as a plate — the one thing that made Vesta and Ceres
   look pasted on. One soft ring of light, shared by every world, turns it into
   air: bright just outside the limb, gone well before the edge of the plane.
   The plane is 2.9x the sphere's diameter, so the limb sits 0.345 of the way
   out from the middle of the texture. */
let haloRing = null;
let haloRingLimb = 0;
function haloGlow(limb) {
  const edge = Math.min(0.97, Math.max(0.3, limb));
  if (haloRing && Math.abs(haloRingLimb - edge) < 0.01) return haloRing;
  const size = 512;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const half = size / 2;
  const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
  /* Nothing inside the sphere, then a slow falloff outwards: a glow, never a
     plate. The stops are placed from the sphere's own radius, so the ring sits
     on the limb whatever the bundle sizes its halo plane to. */
  /* A tight rim on the limb, gone within a few per cent of it: the canvas is
     only about 1.1 radii wide, and a glow still lit at that edge is sliced
     into a plate. */
  gradient.addColorStop(0, 'rgba(255,255,255,0)');
  gradient.addColorStop(Math.max(0.02, edge - 0.008), 'rgba(255,255,255,0)');
  gradient.addColorStop(edge, 'rgba(255,255,255,.30)');
  gradient.addColorStop(Math.min(0.99, edge + 0.018), 'rgba(255,255,255,.09)');
  gradient.addColorStop(Math.min(0.995, edge + 0.045), 'rgba(255,255,255,0)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  haloRing = canvas;
  haloRingLimb = edge;
  return canvas;
}

/* Once per globe, whichever world it is on: the Moon and Mars wear the same
   ring, so the whole globe reads as one instrument. */
function softenHalo(globe) {
  if (globe.__eeHalo || !globe.halo || !globe.halo.material) return;
  /* Where the sphere's limb falls on the halo plane, measured rather than
     guessed: the plane is the bundle's, the sphere is the Moon's. */
  const scale = globe.halo.scale && globe.halo.scale.x ? globe.halo.scale.x : 2.9;
  let radius = 1;
  const geometry = globe.moon && globe.moon.geometry;
  if (geometry) {
    if (!geometry.boundingSphere && geometry.computeBoundingSphere) geometry.computeBoundingSphere();
    if (geometry.boundingSphere) radius = geometry.boundingSphere.radius;
  }
  const glow = haloGlow(radius / (scale / 2));
  const source = globe.haloMap || (globe.halo.material && globe.halo.material.map);
  if (!glow || !source || !source.clone) return;
  /* A clone keeps the bundle's own texture class: the renderer needs a texture,
     not a bare canvas. */
  const ring = repaint(source, glow);
  const material = globe.halo.material;
  material.map = ring;
  material.opacity = 0.6;
  material.needsUpdate = true;
  if (globe.maps && globe.maps.push) globe.maps.push(ring);
  globe.__eeHalo = true;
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
    const texture = detach(source.clone());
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
    entry.texture = repaint(entry.texture, photo);
    entry.material.map = entry.texture;
    entry.material.needsUpdate = true;
    if (globe.maps && globe.maps.push) globe.maps.push(entry.texture);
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
    const normal = repaint(entry.texture, relief);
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
  softenHalo(globe);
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
    /* Air or nothing: the rim is only drawn for a world that has some. Vesta
       and Ceres are airless, and so is the Moon — which the bundle gave a
       glow only because it gave every world the same one. */
    const air = !!(def && def.halo) || current === 'Mars';
    globe.halo.visible = air;
    if (def && def.halo && globe.halo.material && globe.halo.material.color) {
      globe.halo.material.color.set(def.halo);
    }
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
