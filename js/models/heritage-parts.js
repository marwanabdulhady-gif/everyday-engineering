// 1001 Inventions — shared 3D parts for the Heritage Collection (v3)
// A small vocabulary of brass, copper, parchment, water and light, plus the
// "Then → Now" mechanism: every historic assembly can crossfade into a modern
// descendant built from the same engineering idea.
import {
  THREE, PALETTE, mat, glowMat, lineMat, mesh, box, cyl, sph, torus, cone, plane,
  group, label, arrow, flow, dashed, tube, at, rot, clamp, lerp
} from '../core/toolkit.js';

export const H = {
  brass: 0xc9a24d,
  brassDark: 0x8b6a2e,
  copper: 0xb87342,
  copperDark: 0x7d4a2b,
  patina: 0x4f8f86,
  lapis: 0x2b527d,
  turquoise: 0x2f9c95,
  parchment: 0xefe3c2,
  parchmentDeep: 0xd9c79c,
  silk: 0xdcb4a0,
  wood: 0x8b5e3c,
  woodDark: 0x5e3f28,
  stone: 0xd8d0bd,
  marble: 0xf0ece1,
  ink: 0x25322b,
  water: 0x4f9ab5,
  waterLight: 0x8fc9d8,
  flame: 0xff8a3c,
  gold: 0xe9c46a,
  ivory: 0xf6f2e4,
  steel: 0x9aa8a8,
  night: 0x1d2730
};

export function metal(color = H.brass, opts = {}) {
  return mat(color, { metalness: 0.72, roughness: 0.31, ...opts });
}
export function clay(color = H.copper, opts = {}) {
  return mat(color, { metalness: 0.08, roughness: 0.78, ...opts });
}
export function glass(color = H.water, opacity = 0.42) {
  return mat(color, { metalness: 0.05, roughness: 0.16, opacity, side: THREE.DoubleSide, depthWrite: false });
}

/* Own (non-cached) materials for the modern echo, so opacity can be animated
   without tinting any other model in the site. */
function ownMat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color, roughness: opts.roughness ?? 0.42, metalness: opts.metalness ?? 0.28,
    transparent: true, opacity: 1, depthWrite: true,
    emissive: opts.emissive ?? 0x000000, emissiveIntensity: opts.emissiveIntensity ?? 1,
    side: opts.side ?? THREE.FrontSide
  });
}

function ownBox(w, h, d, color, x, y, z, opts = {}) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), ownMat(color, opts));
  m.position.set(x, y, z);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}
function ownCyl(rt, rb, h, color, x, y, z, opts = {}) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, opts.segments ?? 24), ownMat(color, opts));
  m.position.set(x, y, z);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}
function ownSphere(r, color, x, y, z, opts = {}) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, opts.segments ?? 20, 16), ownMat(color, opts));
  m.position.set(x, y, z);
  m.castShadow = true;
  return m;
}

/** Tag a part so SceneMount turns it into a pickable, hoverable, tourable item. */
export function part(obj, id, title, text) {
  obj.userData.pick = { id, title, text };
  obj.name = id;
  return obj;
}

/** A toothed gear: hub, rim and teeth, all sharing one material. */
export function gear(radius, teeth = 12, thick = 0.12, color = H.brass, opts = {}) {
  const g = new THREE.Group();
  const m = metal(color, opts);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.86, radius * 0.86, thick, 28), m);
  disc.rotation.x = Math.PI / 2;
  disc.castShadow = true; disc.receiveShadow = true;
  g.add(disc);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.19, radius * 0.19, thick * 1.7, 16), m);
  hub.rotation.x = Math.PI / 2;
  g.add(hub);
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const t = new THREE.Mesh(new THREE.BoxGeometry(radius * 0.2, radius * 0.22, thick), m);
    t.position.set(Math.cos(a) * radius * 0.92, Math.sin(a) * radius * 0.92, 0);
    t.rotation.z = a - Math.PI / 2;
    t.castShadow = true;
    g.add(t);
  }
  return g;
}

/** A museum plinth: veined marble, a brocade inlay, gilded beading and a
    small brass nameplate. v3.1 adds the inlay so the whole collection reads
    as one exhibition rather than twelve unrelated props. */
export function plinth(title, subtitle = '', w = 4.2, d = 2.6) {
  const g = new THREE.Group();
  g.add(box(w, 0.17, d, H.stone, 0, -0.085, 0, { roughness: 0.94 }));
  g.add(box(w * 0.965, 0.05, d * 0.965, H.brassDark, 0, 0.025, 0, { metalness: 0.74, roughness: 0.34 }));
  g.add(box(w * 0.93, 0.055, d * 0.9, H.marble, 0, 0.075, 0, { roughness: 0.88 }));
  /* brocade field, inset so the marble reads as a frame */
  const inlay = new THREE.Mesh(
    new THREE.BoxGeometry(w * 0.88, 0.008, d * 0.84),
    textured(brocadeTexture(), { metalness: 0.22, roughness: 0.78 })
  );
  inlay.position.set(0, 0.106, 0);
  inlay.receiveShadow = true;
  g.add(inlay);
  /* gilded beading around the top edge */
  const bead = metal(H.brass, { metalness: 0.8, roughness: 0.26 });
  [[w * 0.92, 0.018, 0.02, 0, 0.105, -d * 0.45], [w * 0.92, 0.018, 0.02, 0, 0.105, d * 0.45],
   [0.02, 0.018, d * 0.9, -w * 0.46, 0.105, 0], [0.02, 0.018, d * 0.9, w * 0.46, 0.105, 0]]
    .forEach(([bw, bh, bd, x, y, z]) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), bead);
      b.position.set(x, y, z); g.add(b);
    });
  [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([sx, sz]) => {
    g.add(sph(0.045, H.gold, sx * w * 0.46, 0.11, sz * d * 0.45, { metalness: 0.84, roughness: 0.22 }));
  });
  /* engraved-looking brass nameplate behind the caption sprite */
  const plate = box(Math.min(3.5, w * 0.72), 0.42, 0.035, H.brassDark, 0, 0.53, -d * 0.42 - 0.02, { metalness: 0.7, roughness: 0.38 });
  g.add(plate);
  g.add(box(Math.min(3.5, w * 0.72) + 0.06, 0.025, 0.045, H.gold, 0, 0.73, -d * 0.42 - 0.02, { metalness: 0.82, roughness: 0.25 }));
  const tag = label(`${title}\n${subtitle}`, 0, 0.5, -d * 0.42, { size: 26, bold: false, bg: 'rgba(246,245,236,0.86)' });
  tag.position.set(0, 0.5, -d * 0.42);
  g.add(tag);
  return g;
}

/** Pointed arch ring with a real hole, extruded in Z. Bottom sits at y = 0. */
export function archRing(width, rise, thick, depth, color = H.stone) {
  const outer = new THREE.Shape();
  const w = width / 2;
  const h = rise;
  outer.moveTo(-w, 0);
  outer.lineTo(-w, h * 0.52);
  outer.quadraticCurveTo(-w, h * 0.88, 0, h);
  outer.quadraticCurveTo(w, h * 0.88, w, h * 0.52);
  outer.lineTo(w, 0);
  outer.lineTo(-w, 0);
  const iw = w - thick;
  const ih = h - thick * 1.1;
  const hole = new THREE.Path();
  hole.moveTo(-iw, 0);
  hole.lineTo(-iw, ih * 0.52);
  hole.quadraticCurveTo(-iw, ih * 0.88, 0, ih);
  hole.quadraticCurveTo(iw, ih * 0.88, iw, ih * 0.52);
  hole.lineTo(iw, 0);
  hole.lineTo(-iw, 0);
  outer.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(outer, { depth, bevelEnabled: false, curveSegments: 14 });
  geo.translate(0, 0, -depth / 2);
  return mesh(geo, mat(color, { roughness: 0.92 }));
}

/** A soft water / air / vapour stream. */
export function stream(points, color = H.water, opts = {}) {
  return flow(points, color, { count: opts.count ?? 16, size: opts.size ?? 0.07, speed: opts.speed ?? 0.2, glow: opts.glow ?? 1.2, ...opts });
}

/** A bundle of straight light rays, each a thin tube. */
export function rayBundle(pairs, color = PALETTE.warm, opacity = 0.75) {
  const g = new THREE.Group();
  pairs.forEach(([a, b]) => {
    const m = tube([a, b], 0.012, color, { segments: 2, radial: 5, emissive: color, emissiveIntensity: 0.4, opacity });
    g.add(m);
  });
  return g;
}

/** Register an animation on the model root. Safe to call more than once. */
export function animate(root, fn) {
  const prev = root.userData.update;
  root.userData.update = (dt, t) => { if (prev) prev(dt, t); fn(dt, t); };
  return root;
}

/* ------------------------------------------------------- modern descendants */
function collectOwn(g) {
  const mats = [];
  g.traverse((o) => {
    if (o.material && o.material.transparent && o.material.opacity !== undefined) mats.push(o.material);
  });
  g.userData.mats = mats;
  return g;
}

function echoLabel(text) {
  return label(text, 0, 0, 0, { size: 24, bold: true, bg: 'rgba(37,50,43,0.86)', color: '#f6f5ec', border: false, scale: 0.0062 });
}

/**
 * A small, deliberately schematic modern descendant of each invention.
 * All materials are unique instances so `thenNow` can fade the whole group.
 */
export function modernEcho(kind) {
  const g = new THREE.Group();
  const tag = echoLabel('');
  const setTag = (txt, y) => { g.remove(tag); const t = echoLabel(txt); t.position.set(0, y, 0); g.add(t); };

  if (kind === 'clock') {
    g.add(ownCyl(0.78, 0.78, 0.14, 0x2b3a33, 0, 1.35, 0, { roughness: 0.6 }));
    g.add(ownCyl(0.7, 0.7, 0.02, 0xf6f2e4, 0, 1.35, 0.08));
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      g.add(ownBox(0.05, 0.14, 0.02, 0x25322b, Math.sin(a) * 0.56, 1.35 + Math.cos(a) * 0.56, 0.1));
    }
    const hand1 = ownBox(0.035, 0.42, 0.02, 0xe96b42, 0, 1.5, 0.11);
    const hand2 = ownBox(0.035, 0.28, 0.02, 0x25322b, 0.1, 1.47, 0.12);
    hand2.rotation.z = -1.1;
    g.add(hand1, hand2);
    g.add(ownBox(0.16, 0.1, 0.06, H.copper, 0.3, 0.2, 0.1));
    setTag('NOW · quartz oscillator', 2.35);
  } else if (kind === 'camera') {
    g.add(ownBox(1.5, 0.9, 0.55, 0x2b3a33, 0, 1.2, 0, { roughness: 0.5 }));
    g.add(ownCyl(0.34, 0.34, 0.5, 0x4a5450, 0, 1.2, 0.5, { rotation: undefined }));
    g.children[g.children.length - 1].rotation.x = Math.PI / 2;
    g.add(ownCyl(0.27, 0.27, 0.03, H.lapis, 0, 1.2, 0.76));
    g.children[g.children.length - 1].rotation.x = Math.PI / 2;
    g.add(ownBox(0.4, 0.22, 0.04, 0x8fc9d8, -0.45, 1.2, -0.29, { emissive: 0x2f9c95, emissiveIntensity: 0.3 }));
    setTag('NOW · CMOS sensor', 2.1);
  } else if (kind === 'gps') {
    g.add(ownBox(0.7, 0.6, 0.7, H.gold, 0, 1.9, 0, { metalness: 0.8 }));
    [-1, 1].forEach((s) => g.add(ownBox(1.25, 0.04, 0.62, H.lapis, s * 1.0, 1.9, 0, { emissive: 0x2b527d, emissiveIntensity: 0.35 })));
    g.add(ownBox(0.06, 0.5, 0.06, 0x9aa8a8, 0, 1.35, 0));
    const phone = ownBox(0.34, 0.62, 0.05, 0x2b3a33, 0, 0.72, 0.5);
    g.add(phone);
    g.add(ownBox(0.28, 0.5, 0.01, H.turquoise, 0, 0.72, 0.53, { emissive: 0x2f9c95, emissiveIntensity: 0.4 }));
    for (let i = -1; i <= 1; i++) {
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(i * 0.18, 1.6, 0), new THREE.Vector3(i * 0.09, 1.0, 0.45)
      ]), new THREE.LineDashedMaterial({ color: 0xe96b42, dashSize: 0.12, gapSize: 0.08, transparent: true, opacity: 0.9 }));
      line.computeLineDistances();
      g.add(line);
    }
    setTag('NOW · GNSS constellation', 2.85);
  } else if (kind === 'turbine') {
    g.add(ownCyl(0.11, 0.2, 2.3, 0xe8e6dd, 0, 1.15, 0, { roughness: 0.6 }));
    g.add(ownBox(0.62, 0.28, 0.34, 0xf6f2e4, 0, 2.35, 0.14));
    const rotor = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const b = ownBox(0.14, 1.35, 0.05, 0xf6f2e4, 0, 0.72, 0);
      const holder = new THREE.Group();
      holder.add(b);
      holder.rotation.z = (i / 3) * Math.PI * 2;
      rotor.add(holder);
    }
    rotor.position.set(0, 2.35, 0.38);
    g.add(rotor);
    rotor.userData.update = (dt) => { rotor.rotation.z += dt * 1.6; };
    setTag('NOW · 3-blade turbine', 3.6);
  } else if (kind === 'pump') {
    g.add(ownCyl(0.3, 0.3, 0.8, 0x5c6d70, -0.75, 1.0, 0, { rotation: undefined }));
    g.children[g.children.length - 1].rotation.z = Math.PI / 2;
    const volute = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.15, 12, 32), ownMat(0x2f9c95));
    volute.position.set(0.35, 1.0, 0);
    g.add(volute);
    g.add(ownCyl(0.1, 0.1, 1.1, 0x9aa8a8, 0.35, 1.7, 0));
    g.add(ownCyl(0.1, 0.1, 1.1, 0x9aa8a8, 1.0, 1.0, 0, { rotation: undefined }));
    g.children[g.children.length - 1].rotation.z = Math.PI / 2;
    setTag('NOW · centrifugal impeller', 2.5);
  } else if (kind === 'irrigation') {
    g.add(ownBox(3.0, 0.12, 0.34, 0x6f8b6f, 0, 0.18, 0, { roughness: 0.9 }));
    for (let i = -2; i <= 2; i++) {
      g.add(ownCyl(0.035, 0.035, 1.1, 0x2f9c95, i * 0.62, 0.35, 0.42));
      g.add(ownSphere(0.07, 0x4f9ab5, i * 0.62, 0.12, 0.42));
    }
    g.add(ownBox(0.4, 0.45, 0.34, 0x5c6d70, -1.65, 0.48, 0));
    setTag('NOW · drip irrigation', 1.5);
  } else if (kind === 'refinery') {
    g.add(ownCyl(0.42, 0.48, 2.5, 0x9aa8a8, 0, 1.35, 0, { metalness: 0.7 }));
    for (let i = 0; i < 6; i++) g.add(ownCyl(0.44, 0.44, 0.035, H.copper, 0, 0.45 + i * 0.36, 0, { metalness: 0.5 }));
    [0.9, 1.5, 2.1].forEach((y, i) => {
      const p = ownCyl(0.07, 0.07, 1.0, 0x5c6d70, 0.7 + i * 0.15, y, 0, { rotation: undefined });
      p.rotation.z = Math.PI / 2;
      g.add(p);
    });
    setTag('NOW · fractionating column', 3.05);
  } else if (kind === 'gis') {
    const wire = new THREE.Mesh(new THREE.SphereGeometry(0.85, 20, 14), new THREE.MeshBasicMaterial({ color: H.turquoise, wireframe: true, transparent: true, opacity: 0.85 }));
    wire.position.set(0, 1.35, 0);
    g.add(wire);
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.012, 6, 64), new THREE.MeshBasicMaterial({ color: H.gold, transparent: true, opacity: 0.8 }));
    ring1.position.set(0, 1.35, 0); ring1.rotation.x = 1.1;
    g.add(ring1);
    g.add(ownBox(0.18, 0.12, 0.18, H.gold, 1.15, 1.75, 0.2));
    setTag('NOW · GIS layers', 2.6);
  } else if (kind === 'frame') {
    const steel = 0x5c6d70;
    [-1.25, 1.25].forEach((x) => {
      g.add(ownBox(0.13, 2.1, 0.13, steel, x, 1.05, 0, { metalness: 0.7 }));
      const r = ownBox(1.5, 0.11, 0.13, steel, x / 2, 2.1, 0, { metalness: 0.7 });
      r.rotation.z = x < 0 ? 0.42 : -0.42;
      g.add(r);
    });
    const glazing = ownBox(2.35, 1.85, 0.03, 0x8fc9d8, 0, 1.02, -0.06, { opacity: 0.35, roughness: 0.1 });
    g.add(glazing);
    setTag('NOW · steel portal frame', 2.85);
  } else if (kind === 'aircraft') {
    const body = ownCyl(0.18, 0.27, 2.5, 0xf6f2e4, 0, 1.25, 0, { rotation: undefined, roughness: 0.5 });
    body.rotation.z = Math.PI / 2;
    g.add(body);
    g.add(ownBox(0.62, 0.05, 2.5, 0xe8e6dd, 0, 1.25, 0.2, { rotation: undefined }));
    g.add(ownBox(0.05, 0.72, 0.34, 0xe8e6dd, -1.05, 1.55, 0));
    g.add(ownBox(0.45, 0.06, 0.9, 0xe8e6dd, -1.0, 1.25, 0));
    [-0.55, 0.55].forEach((z) => {
      const e = ownCyl(0.14, 0.14, 0.45, 0x5c6d70, 0.15, 1.02, z, { rotation: undefined });
      e.rotation.z = Math.PI / 2;
      g.add(e);
    });
    setTag('NOW · stabilised aircraft', 2.35);
  } else if (kind === 'robot') {
    g.add(ownCyl(0.42, 0.5, 0.18, 0x5c6d70, 0, 0.09, 0));
    g.add(ownBox(0.22, 1.35, 0.22, 0xe8e6dd, 0, 0.8, 0));
    const arm1 = ownBox(1.0, 0.16, 0.16, 0xe8e6dd, 0.5, 1.5, 0, { rotation: undefined });
    arm1.rotation.z = -0.35;
    g.add(arm1);
    const arm2 = ownBox(0.8, 0.13, 0.13, 0x9aa8a8, 1.25, 1.15, 0, { rotation: undefined });
    arm2.rotation.z = 0.6;
    g.add(arm2);
    g.add(ownCyl(0.035, 0.035, 0.5, H.copper, 1.62, 0.82, 0, { metalness: 0.7 }));
    setTag('NOW · surgical robot', 2.25);
  } else if (kind === 'fountain') {
    g.add(ownBox(2.8, 0.18, 0.9, 0xd8d0bd, 0, 0.09, 0, { roughness: 0.9 }));
    for (let i = -2; i <= 2; i++) {
      g.add(ownCyl(0.05, 0.05, 0.12, 0x5c6d70, i * 0.55, 0.24, 0));
      g.add(ownCyl(0.012, 0.012, 0.9, 0x8fc9d8, i * 0.55, 0.75, 0, { emissive: 0x2f9c95, emissiveIntensity: 0.35 }));
    }
    g.add(ownBox(0.5, 0.4, 0.3, 0x2b3a33, -1.7, 0.38, -0.5));
    g.add(ownBox(0.28, 0.1, 0.02, H.turquoise, -1.7, 0.45, -0.34, { emissive: 0x2f9c95, emissiveIntensity: 0.5 }));
    setTag('NOW · PLC show control', 1.85);
  } else {
    g.add(ownSphere(0.5, H.turquoise, 0, 1, 0));
    setTag('NOW · the same idea, engineered again', 2.0);
  }

  return collectOwn(g);
}

/** Fade a modern echo in or out. */
export function setEchoOpacity(g, v) {
  const k = clamp(v, 0, 1);
  g.visible = k > 0.015;
  (g.userData.mats || []).forEach((m) => {
    m.opacity = k > 0.985 ? 1 : k * 0.96;
    m.transparent = k < 0.985;
    m.depthWrite = k > 0.7;
    m.needsUpdate = true;
  });
}

/**
 * Wire the standard "Then → Now" slider. The modern group sits to the right of
 * the historic assembly; at full value it slides toward the centre so the two
 * can be compared directly.
 */
export function timeline(api, modern, { x = 3.2, labelText = null } = {}) {
  modern.position.x = x;
  modern.visible = false;
  api.param('thenNow', (v) => {
    const k = clamp(v, 0, 1);
    setEchoOpacity(modern, k);
    modern.position.x = lerp(x, x * 0.42, k);
  });
  if (labelText) {
    const l = label(labelText, x, 0.15, 0, { size: 22, bg: 'rgba(37,50,43,0.8)', color: '#f6f5ec', border: false });
    api.add(l);
  }
  return modern;
}

/** A small "c. 1200 CE / NOW" marker used on the ground of heritage models. */
export function eraPins(thenText, nowText, x = 3.2) {
  return group(
    label(thenText, -1.5, 0.2, 1.7, { size: 21, bold: true }),
    label(nowText, x - 1.0, 0.2, 1.7, { size: 21, bold: true, color: '#8b6a2e' })
  );
}

/* =====================================================================
   v3.1 · MUSEUM VOCABULARY
   Procedural surface detail reviewed against the Google Arts & Culture 3D
   reproduction of the Elephant Clock, the 1001 Inventions device plates and
   the Behance/C4D prop renders. Everything here is drawn on a <canvas> at
   runtime — no external textures, no network, no third-party assets.
   ===================================================================== */

const TEX_CACHE = new Map();
function canvasTexture(key, draw, w = 256, h = 256) {
  if (TEX_CACHE.has(key)) return TEX_CACHE.get(key);
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  TEX_CACHE.set(key, t);
  return t;
}

/** An eight-fold girih star with a woven lattice — brass-inlaid panels. */
export function girihTexture() {
  return canvasTexture('girih', (x, w, h) => {
    x.fillStyle = '#1c3540'; x.fillRect(0, 0, w, h);
    const s = w / 2;
    const star = (cx, cy, r, rot, stroke, lw) => {
      x.strokeStyle = stroke; x.lineWidth = lw;
      x.beginPath();
      for (let i = 0; i < 16; i++) {
        const a = rot + (i / 16) * Math.PI * 2;
        const rr = i % 2 ? r * 0.43 : r;
        const px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr;
        i ? x.lineTo(px, py) : x.moveTo(px, py);
      }
      x.closePath(); x.stroke();
    };
    // interlaced lattice
    x.strokeStyle = 'rgba(214,178,108,0.30)'; x.lineWidth = 1.2;
    for (let i = -h; i < w + h; i += 32) {
      x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.stroke();
      x.beginPath(); x.moveTo(i, h); x.lineTo(i + h, 0); x.stroke();
    }
    star(s, s, s * 0.82, 0, '#e0bd7c', 2.6);
    star(s, s, s * 0.82, Math.PI / 8, '#c9a24d', 1.8);
    star(s, s, s * 0.30, 0, '#f0d7a2', 1.4);
    [[0, 0], [w, 0], [0, h], [w, h]].forEach(([cx, cy]) => {
      star(cx, cy, s * 0.56, Math.PI / 8, 'rgba(224,189,124,0.85)', 1.8);
    });
    x.strokeStyle = 'rgba(240,215,162,0.55)'; x.lineWidth = 3;
    x.strokeRect(4, 4, w - 8, h - 8);
  });
}

/** Woven wine-red brocade with a gold lattice — the elephant's caparison. */
export function brocadeTexture() {
  return canvasTexture('brocade', (x, w, h) => {
    x.fillStyle = '#63263a'; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(226,186,110,0.55)'; x.lineWidth = 2;
    for (let i = -h; i < w + h; i += 28) {
      x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.stroke();
      x.beginPath(); x.moveTo(i, h); x.lineTo(i + h, 0); x.stroke();
    }
    x.fillStyle = 'rgba(240,206,140,0.9)';
    for (let yy = 14; yy < h; yy += 28) {
      for (let xx = 14; xx < w; xx += 28) {
        x.beginPath(); x.arc(xx, yy, 3.1, 0, Math.PI * 2); x.fill();
        x.fillRect(xx - 1, yy - 7, 2, 14);
        x.fillRect(xx - 7, yy - 1, 14, 2);
      }
    }
    x.strokeStyle = 'rgba(240,206,140,0.95)'; x.lineWidth = 5;
    x.strokeRect(5, 5, w - 10, h - 10);
  });
}

/** A silver-and-black 24-division dial with a sunburst and zodiac ring. */
export function dialTexture() {
  return canvasTexture('dial', (x, w) => {
    const c = w / 2;
    const g = x.createRadialGradient(c, c, 8, c, c, c);
    g.addColorStop(0, '#3c4650'); g.addColorStop(0.72, '#202a31');
    g.addColorStop(0.86, '#10171c'); g.addColorStop(1, '#0c1216');
    x.fillStyle = g; x.beginPath(); x.arc(c, c, c - 2, 0, Math.PI * 2); x.fill();
    // sunburst
    x.strokeStyle = 'rgba(232,198,124,0.42)'; x.lineWidth = 1.4;
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      x.beginPath();
      x.moveTo(c + Math.cos(a) * c * 0.30, c + Math.sin(a) * c * 0.30);
      x.lineTo(c + Math.cos(a) * c * 0.68, c + Math.sin(a) * c * 0.68);
      x.stroke();
    }
    // rings + divisions
    x.strokeStyle = '#d9b877'; x.lineWidth = 3;
    [0.70, 0.86, 0.95].forEach((r) => {
      x.beginPath(); x.arc(c, c, c * r, 0, Math.PI * 2); x.stroke();
    });
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
      const long = i % 2 === 0;
      x.strokeStyle = long ? '#f0d7a2' : 'rgba(217,184,119,0.6)';
      x.lineWidth = long ? 3 : 1.5;
      x.beginPath();
      x.moveTo(c + Math.cos(a) * c * (long ? 0.72 : 0.80), c + Math.sin(a) * c * (long ? 0.72 : 0.80));
      x.lineTo(c + Math.cos(a) * c * 0.86, c + Math.sin(a) * c * 0.86);
      x.stroke();
    }
    // zodiac dots
    x.fillStyle = '#c9a24d';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      x.beginPath(); x.arc(c + Math.cos(a) * c * 0.915, c + Math.sin(a) * c * 0.915, 3.4, 0, Math.PI * 2); x.fill();
    }
    x.fillStyle = '#e9c46a';
    x.beginPath(); x.arc(c, c, c * 0.075, 0, Math.PI * 2); x.fill();
  }, 512, 512);
}

/** A material with a procedural map. Own instance so fades never leak. */
export function textured(map, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color: opts.color ?? 0xffffff, map,
    metalness: opts.metalness ?? 0.45, roughness: opts.roughness ?? 0.48,
    emissive: opts.emissive ?? 0x000000, emissiveIntensity: opts.emissiveIntensity ?? 1,
    transparent: opts.opacity !== undefined && opts.opacity < 1,
    opacity: opts.opacity ?? 1, side: opts.side ?? THREE.FrontSide
  });
}

/** Brass-framed, girih-inlaid wall panel. Bottom sits at y = 0. */
export function inlaidPanel(w, h, depth = 0.09, theme = 'girih') {
  const g = new THREE.Group();
  const face = theme === 'brocade' ? brocadeTexture() : girihTexture();
  const m = textured(face, { metalness: 0.5, roughness: 0.46 });
  const p = new THREE.Mesh(new THREE.BoxGeometry(w, h, depth), m);
  p.position.y = h / 2; p.castShadow = true; p.receiveShadow = true;
  g.add(p);
  const trim = metal(H.brass, { roughness: 0.34 });
  const bar = (bw, bh, px, py) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, depth * 1.5), trim);
    b.position.set(px, py, 0); b.castShadow = true; g.add(b);
  };
  bar(w + 0.06, 0.045, 0, 0.02); bar(w + 0.06, 0.045, 0, h - 0.02);
  bar(0.045, h, -w / 2, h / 2); bar(0.045, h, w / 2, h / 2);
  [-1, 1].forEach((sx) => [-1, 1].forEach((sy) => {
    const stud = sph(0.035, H.gold, sx * (w / 2 - 0.02), h / 2 + sy * (h / 2 - 0.02), depth, { metalness: 0.8, roughness: 0.25 });
    g.add(stud);
  }));
  return g;
}

/** A small robed automaton: robe, head, turban, two articulated arms. */
export function robedFigure(robe = H.lapis, opts = {}) {
  const g = new THREE.Group();
  const skin = opts.skin ?? H.parchment;
  const robeMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.095, 0.17, 0.44, 14),
    textured(brocadeTexture(), { color: robe, metalness: 0.18, roughness: 0.82 })
  );
  robeMesh.position.y = 0.22; robeMesh.castShadow = true;
  g.add(robeMesh);
  g.add(cyl(0.105, 0.105, 0.05, H.gold, 0, 0.45, 0, { metalness: 0.75, roughness: 0.3 }));
  g.add(sph(0.095, skin, 0, 0.54, 0, { roughness: 0.9 }));
  const turban = torus(0.10, 0.035, H.ivory, 0, 0.59, 0, { segments: 16, roughness: 0.85 });
  turban.rotation.x = Math.PI / 2;
  g.add(turban);
  g.add(cone(0.075, 0.11, H.brass, 0, 0.665, 0, { metalness: 0.7 }));
  const arms = new THREE.Group();
  [-1, 1].forEach((s) => {
    const a = box(0.055, 0.28, 0.06, robe, s * 0.17, 0.36, 0, { roughness: 0.85 });
    a.rotation.z = s * 0.28;
    arms.add(a);
    arms.add(sph(0.045, skin, s * 0.21, 0.22, 0));
  });
  g.add(arms);
  g.userData.arms = arms;
  g.userData.scaleFigure = (k) => g.scale.setScalar(k);
  return g;
}

/** A lapis dome with a gilded rim and finial. Base sits at y = 0. */
export function dome(radius = 0.7, height = 0.62, color = H.lapis) {
  const g = new THREE.Group();
  const shell = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 32, 18, 0, Math.PI * 2, 0, Math.PI / 2),
    textured(girihTexture(), { color, metalness: 0.55, roughness: 0.4 })
  );
  shell.scale.y = height / radius;
  shell.castShadow = true;
  g.add(shell);
  const rim = torus(radius, 0.045, H.brass, 0, 0.01, 0, { segments: 40, metalness: 0.78, roughness: 0.28 });
  rim.rotation.x = Math.PI / 2;
  g.add(rim);
  // gilded ribs
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const rib = tube([
      [0, height + 0.02, 0],
      [Math.cos(a) * radius * 0.45, height * 0.86, Math.sin(a) * radius * 0.45],
      [Math.cos(a) * radius * 0.82, height * 0.5, Math.sin(a) * radius * 0.82],
      [Math.cos(a) * radius, 0.02, Math.sin(a) * radius]
    ], 0.018, H.gold, { segments: 18, radial: 6, metalness: 0.8, roughness: 0.26 });
    g.add(rib);
  }
  g.add(cyl(0.035, 0.035, 0.22, H.brass, 0, height + 0.11, 0, { metalness: 0.8 }));
  g.add(sph(0.075, H.gold, 0, height + 0.25, 0, { metalness: 0.85, roughness: 0.22 }));
  const crescent = torus(0.11, 0.022, H.gold, 0, height + 0.38, 0, { arc: Math.PI * 1.35, segments: 28, metalness: 0.85 });
  crescent.rotation.z = Math.PI * 0.32;
  g.add(crescent);
  return g;
}

/** Big silver-and-black dial; `group.userData.hand` is the rotating pointer. */
export function dialFace(radius = 0.62) {
  const g = new THREE.Group();
  const face = new THREE.Mesh(
    new THREE.CircleGeometry(radius, 64),
    textured(dialTexture(), { metalness: 0.55, roughness: 0.42 })
  );
  face.position.z = 0.02;
  g.add(face);
  const bezel = torus(radius, 0.055, H.brass, 0, 0, 0.015, { segments: 48, metalness: 0.8, roughness: 0.26 });
  g.add(bezel);
  const pivot = new THREE.Group();
  pivot.add(box(0.035, radius * 0.78, 0.02, H.copper, 0, radius * 0.34, 0.055, { metalness: 0.72 }));
  g.add(pivot);
  g.add(sph(0.075, H.gold, 0, 0, 0.075, { metalness: 0.85, roughness: 0.22 }));
  g.userData.hand = pivot;
  return g;
}

/** A ring of engraved studs — used on towers, drums and basins. */
export function ornamentBand(radius, y = 0, count = 16, color = H.brass) {
  const g = new THREE.Group();
  const ring = torus(radius, 0.028, color, 0, y, 0, { segments: 48, metalness: 0.78, roughness: 0.3 });
  ring.rotation.x = Math.PI / 2;
  g.add(ring);
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    g.add(sph(0.038, H.gold, Math.cos(a) * radius, y, Math.sin(a) * radius, { metalness: 0.82, roughness: 0.25 }));
  }
  return g;
}

/** A curved Chinese-dragon / serpent pivot with a head and horns. */
export function dragonPivot(side = 1, color = H.patina) {
  const g = new THREE.Group();
  const body = tube([
    [side * 0.55, 1.18, 0.0], [side * 0.82, 0.95, 0.24],
    [side * 0.96, 0.62, 0.42], [side * 0.88, 0.28, 0.5]
  ], 0.105, color, { segments: 30, radial: 10, metalness: 0.55, roughness: 0.42 });
  g.add(body);
  for (let i = 0; i < 7; i++) {
    const p = [side * (0.62 + i * 0.045), 1.12 - i * 0.12, 0.06 + i * 0.055];
    g.add(cone(0.05, 0.12, H.gold, p[0], p[1] + 0.1, p[2], { metalness: 0.75 }));
  }
  const head = sph(0.155, color, side * 0.55, 1.26, 0.02, { metalness: 0.55 });
  head.scale.set(1.25, 0.85, 0.9);
  g.add(head);
  g.add(sph(0.032, H.gold, side * 0.63, 1.3, 0.12, { emissive: 0xe9c46a, emissiveIntensity: 0.5 }));
  [-1, 1].forEach((s) => g.add(cone(0.04, 0.18, H.gold, side * 0.5, 1.42, s * 0.07, { metalness: 0.75 })));
  g.add(tube([[side * 0.68, 1.2, 0.03], [side * 0.82, 1.12, 0.08]], 0.045, color, { radial: 8 }));
  return g;
}

/** Museum dust: a few soft, slow, non-pickable motes catching the key light. */
export function atmosphere(count = 40, spread = 4.2, height = 4.6) {
  const tex = canvasTexture('mote', (x, w) => {
    const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    g.addColorStop(0, 'rgba(255,236,196,0.95)');
    g.addColorStop(0.35, 'rgba(255,224,170,0.35)');
    g.addColorStop(1, 'rgba(255,224,170,0)');
    x.fillStyle = g; x.fillRect(0, 0, w, w);
  }, 64, 64);
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * spread;
    pos[i * 3 + 1] = 0.5 + Math.random() * height;
    pos[i * 3 + 2] = (Math.random() - 0.5) * spread * 0.7;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const points = new THREE.Points(geo, new THREE.PointsMaterial({
    map: tex, size: 0.075, transparent: true, opacity: 0.5,
    depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true
  }));
  points.userData.isAtmosphere = true;
  points.userData.update = (dt) => {
    const a = geo.attributes.position;
    for (let i = 0; i < count; i++) {
      let y = a.getY(i) + dt * 0.055;
      if (y > 0.5 + height) y = 0.5;
      a.setY(i, y);
    }
    a.needsUpdate = true;
  };
  return points;
}
