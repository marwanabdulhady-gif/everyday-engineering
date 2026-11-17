// Everyday Engineering — shared 3D toolkit
// Small, dependency-light helpers that every model uses, so that each model
// file can stay focused on the engineering rather than on boilerplate.
import { THREE, OrbitControls } from '../../vendor/three.bundle.js';
import { tr, currentLang } from './i18n.js';

export const PALETTE = {
  ink: 0x25322b,
  cream: 0xf6f5ec,
  paper: 0xfaf8ef,
  orange: 0xe96b42,
  clay: 0xd9865f,
  moss: 0x6f8b6f,
  sage: 0xcfdcc6,
  sageDeep: 0x9fb69c,
  steel: 0x8fa0a3,
  steelDark: 0x5c6d70,
  sky: 0xb9cfd8,
  skyDeep: 0x7fa6b5,
  sand: 0xe6dfc9,
  dark: 0x2b3a33,
  water: 0x6f9fb5,
  warm: 0xf0c07a,
  hot: 0xe2603c,
  cool: 0x7bb8c9,
  glass: 0xd8e6e4,
  brick: 0xb06a4e,
  wood: 0xc9a978,
  asphalt: 0x4a5450,
  grass: 0x8fae83
};

const matCache = new Map();
export function mat(color, opts = {}) {
  const key = color + '|' + JSON.stringify(opts);
  if (matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.72,
    metalness: opts.metalness ?? 0.06,
    transparent: opts.opacity !== undefined && opts.opacity < 1,
    opacity: opts.opacity ?? 1,
    side: opts.side ?? THREE.FrontSide,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 1,
    flatShading: !!opts.flat,
    depthWrite: opts.depthWrite ?? true
  });
  matCache.set(key, m);
  return m;
}

export function glowMat(color, intensity = 1.1, opacity = 1) {
  return new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: intensity,
    roughness: 0.4,
    metalness: 0,
    transparent: opacity < 1,
    opacity
  });
}

export function lineMat(color, opacity = 1) {
  return new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity });
}

/* ---------------------------------------------------------------- geometry */

export function mesh(geo, material, { position, rotation, scale, name } = {}) {
  const m = new THREE.Mesh(geo, material);
  if (position) m.position.set(...position);
  if (rotation) m.rotation.set(...rotation);
  if (scale) m.scale.set(...scale);
  if (name) m.name = name;
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

export function box(w, h, d, color, x = 0, y = 0, z = 0, opts = {}) {
  const m = mesh(new THREE.BoxGeometry(w, h, d), typeof color === 'object' ? color : mat(color, opts), { position: [x, y, z] });
  if (opts.rotation) m.rotation.set(...opts.rotation);
  return m;
}

export function cyl(rTop, rBottom, h, color, x = 0, y = 0, z = 0, opts = {}) {
  const m = mesh(
    new THREE.CylinderGeometry(rTop, rBottom, h, opts.segments ?? 24, 1, !!opts.open),
    typeof color === 'object' ? color : mat(color, opts),
    { position: [x, y, z] }
  );
  if (opts.rotation) m.rotation.set(...opts.rotation);
  return m;
}

export function sph(r, color, x = 0, y = 0, z = 0, opts = {}) {
  return mesh(new THREE.SphereGeometry(r, opts.segments ?? 24, opts.segments ?? 18), typeof color === 'object' ? color : mat(color, opts), { position: [x, y, z] });
}

export function torus(r, tube, color, x = 0, y = 0, z = 0, opts = {}) {
  const m = mesh(new THREE.TorusGeometry(r, tube, 12, opts.segments ?? 48, opts.arc ?? Math.PI * 2), typeof color === 'object' ? color : mat(color, opts), { position: [x, y, z] });
  if (opts.rotation) m.rotation.set(...opts.rotation);
  return m;
}

export function cone(r, h, color, x = 0, y = 0, z = 0, opts = {}) {
  const m = mesh(new THREE.ConeGeometry(r, h, opts.segments ?? 20, 1, !!opts.open), typeof color === 'object' ? color : mat(color, opts), { position: [x, y, z] });
  return m;
}

export function plane(w, h, color, x = 0, y = 0, z = 0, opts = {}) {
  const m = mesh(new THREE.PlaneGeometry(w, h, opts.segX ?? 1, opts.segY ?? 1), mat(color, { opacity: opts.opacity, side: THREE.DoubleSide, ...opts }), {
    position: [x, y, z],
    rotation: [opts.rx ?? -Math.PI / 2, opts.ry ?? 0, opts.rz ?? 0]
  });
  m.castShadow = false;
  return m;
}

export function extrude(points, depth, color, x = 0, y = 0, z = 0, opts = {}) {
  const shape = new THREE.Shape();
  points.forEach(([px, py], i) => (i ? shape.lineTo(px, py) : shape.moveTo(px, py)));
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 12 });
  geo.center();
  return mesh(geo, typeof color === 'object' ? color : mat(color, opts), { position: [x, y, z] });
}

export function tube(points, radius, color, opts = {}) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => (p.isVector3 ? p : new THREE.Vector3(...p))));
  /* v4.3: rounder silhouettes — default radial 8→14; fat pipes (radius ≥ 0.12)
     also get more tubular segments so bends stay smooth up close. */
  const radial = opts.radial ?? 14;
  const tubular = opts.segments ?? (radius >= 0.12 ? 128 : 90);
  const geo = new THREE.TubeGeometry(curve, tubular, radius, radial, false);
  const m = mesh(geo, typeof color === 'object' ? color : mat(color, { ...opts, roughness: opts.roughness ?? 0.5 }));
  if (opts.opacity !== undefined) { m.material.transparent = true; m.material.opacity = opts.opacity; }
  m.userData.curve = curve;
  return m;
}

/* ---------------------------------------------------------------- helpers  */

export function group(...children) {
  const g = new THREE.Group();
  children.flat().filter(Boolean).forEach((c) => g.add(c));
  return g;
}

export function at(obj, x, y, z) {
  obj.position.set(x, y, z);
  return obj;
}

export function rot(obj, rx, ry, rz) {
  obj.rotation.set(rx, ry, rz);
  return obj;
}

export function scale(obj, x, y = x, z = x) {
  obj.scale.set(x, y, z);
  return obj;
}

export function shadow(objs, cast = true, receive = true) {
  (Array.isArray(objs) ? objs : [objs]).forEach((o) =>
    o.traverse?.((c) => {
      if (c.isMesh) { c.castShadow = cast; c.receiveShadow = receive; }
    })
  );
  return objs;
}

/** A labelled callout: a small orange pin plus crisp canvas text. */
export function label(text, x, y, z, opts = {}) {
  /* v3.2 · 3D callouts are canvas textures, not DOM text: translate them at
     build time and shape Arabic with a system Arabic font stack. */
  const rawLines = String(text).split('\n');
  const arabic = currentLang() === 'ar';
  const lines = arabic ? rawLines.map((l) => tr(l)) : rawLines;
  const fontSize = opts.size ?? 30;
  const pad = 14;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const font = `${opts.bold ? 700 : 500} ${fontSize}px ${arabic
    ? "'Noto Kufi Arabic', 'Noto Naskh Arabic', 'Segoe UI', Tahoma, Arial, sans-serif"
    : '"DM Sans", system-ui, sans-serif'}`;
  ctx.font = font;
  ctx.direction = arabic ? 'rtl' : 'ltr';
  ctx.textAlign = 'left';
  const w = Math.max(...lines.map((l) => ctx.measureText(l).width)) + pad * 2;
  const h = lines.length * (fontSize * 1.28) + pad * 1.4;
  canvas.width = Math.ceil(w * (opts.dpr ?? 2));
  canvas.height = Math.ceil(h * (opts.dpr ?? 2));
  const c2 = canvas.getContext('2d');
  c2.scale(opts.dpr ?? 2, opts.dpr ?? 2);
  c2.font = font;
  c2.direction = arabic ? 'rtl' : 'ltr';
  c2.textAlign = 'left';
  c2.textBaseline = 'top';
  if (opts.bg !== false) {
    c2.fillStyle = opts.bg ?? 'rgba(246,245,236,0.92)';
    roundRect(c2, 0, 0, w, h, 8);
    c2.fill();
    if (opts.border !== false) { c2.strokeStyle = 'rgba(37,50,43,0.16)'; c2.lineWidth = 1.5; roundRect(c2, 0.75, 0.75, w - 1.5, h - 1.5, 8); c2.stroke(); }
  }
  c2.fillStyle = opts.color ?? '#25322b';
  lines.forEach((l, i) => c2.fillText(l, pad, pad * 0.7 + i * fontSize * 1.28));
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: opts.depthTest ?? true }));
  const k = (opts.scale ?? 0.0075);
  sprite.scale.set(w * k, h * k, 1);
  sprite.position.set(x, y, z);
  sprite.renderOrder = 10;
  sprite.userData.isLabel = true;
  if (opts.pin) {
    const g = new THREE.Group();
    const dot = sph(0.045, PALETTE.orange, 0, 0, 0);
    dot.castShadow = false;
    g.add(dot, sprite);
    sprite.position.set(0, 0.32, 0);
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0.28, 0)]),
      lineMat(PALETTE.orange, 0.7)
    );
    g.add(line);
    g.position.set(x, y, z);
    g.userData.isLabel = true;
    return g;
  }
  return sprite;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** A thin arrow between two points — used constantly for forces and flows. */
export function arrow(from, to, color = PALETTE.orange, opts = {}) {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const dir = b.clone().sub(a);
  const len = dir.length();
  const headLen = Math.min(opts.headLength ?? 0.22, len * 0.5);
  const shaftLen = len - headLen;
  const g = new THREE.Group();
  const shaftR = opts.radius ?? 0.022;
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(shaftR, shaftR, shaftLen, 10), mat(color, { emissive: opts.glow ? color : 0x000000, emissiveIntensity: 0.35 }));
  shaft.position.y = shaftLen / 2;
  const head = new THREE.Mesh(new THREE.ConeGeometry(headLen * 0.42, headLen, 12), mat(color, { emissive: opts.glow ? color : 0x000000, emissiveIntensity: 0.35 }));
  head.position.y = shaftLen + headLen / 2;
  g.add(shaft, head);
  g.position.copy(a);
  g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  return g;
}

/** Dashed curve, useful for paths and centre lines. */
export function dashed(points, color = PALETTE.orange, opts = {}) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => (p.isVector3 ? p : new THREE.Vector3(...p))));
  const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(opts.segments ?? 120));
  const line = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: opts.dash ?? 0.18, gapSize: opts.gap ?? 0.14, transparent: true, opacity: opts.opacity ?? 0.9 }));
  line.computeLineDistances();
  return line;
}

/**
 * A flow of small glowing particles along a path. Used for water, electricity,
 * packets, cars, refrigerant — every network in the course.
 */
export function flow(points, color = PALETTE.orange, opts = {}) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => (p.isVector3 ? p : new THREE.Vector3(...p))));
  const count = opts.count ?? 18;
  const size = opts.size ?? 0.075;
  const geo = opts.streak ? new THREE.CapsuleGeometry(size * 0.5, size * 2.6, 4, 8) : new THREE.SphereGeometry(size, 10, 8);
  const material = glowMat(color, opts.glow ?? 1.5);
  const inst = new THREE.InstancedMesh(geo, material, count);
  inst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  inst.frustumCulled = false;
  const dummy = new THREE.Object3D();
  const offsets = Array.from({ length: count }, (_, i) => i / count);
  let speed = opts.speed ?? 0.18;
  let paused = false;
  function apply(t) {
    for (let i = 0; i < count; i++) {
      const u = ((offsets[i] + t * speed) % 1 + 1) % 1;
      const pos = curve.getPointAt(u);
      dummy.position.copy(pos);
      if (opts.streak) {
        const tan = curve.getTangentAt(Math.min(0.999, u + 0.001));
        dummy.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
      }
      const s = opts.pulse ? 0.7 + 0.5 * Math.sin((u + t) * Math.PI * 4) : 1;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    }
    inst.instanceMatrix.needsUpdate = true;
  }
  apply(0);
  inst.userData.update = (dt, t) => { if (!paused) apply(t); };
  inst.userData.setSpeed = (s) => { speed = s; };
  inst.userData.pause = (p) => { paused = p; };
  inst.userData.curve = curve;
  return inst;
}

/** Soft glowing point light, tuned to the site's palette. */
export function light(color, intensity, pos, distance = 12) {
  const l = new THREE.PointLight(color, intensity, distance, 2);
  l.position.set(...pos);
  return l;
}

export function easeInOut(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
export function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
export function lerp(a, b, t) { return a + (b - a) * t; }
export function damp(current, target, lambda, dt) { return lerp(current, target, 1 - Math.exp(-lambda * dt)); }

export { THREE, OrbitControls };
