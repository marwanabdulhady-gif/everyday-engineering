// Everyday Engineering — v3.6 reusable CAD-detail layer.
//
// Research-led, dependency-light geometry enrichment for all 50 procedural
// models. No external mesh/texture/HDRI is loaded. Every recipe is a small
// parametric engineering primitive (involute gear, W-section, gusset plate,
// bolt circle, flanged pipe, valve spring, piston rings, graduated dial...).
// The wrapper in index.js calls enhanceModel() AFTER a factory has built its
// root but BEFORE SceneMount collects pickables / registers home transforms.
//
// Existing userData.pick ids are the backbone. Detail is added as untagged
// children unless MODEL_RULES[n].add explicitly promotes a reference-backed
// component to a new selectable part. Those new parts are absorbed by
// SceneMount's catch-all explosion step and translated in i18n.js.

import {
  THREE, PALETTE, mat, box, cyl, sph, torus, tube, mesh, extrude
} from '../core/toolkit.js';

/* --------------------------------------------------------------- palette */
const D = {
  steel: 0x8fa0a3,
  steelDark: 0x5c6d70,
  steelLight: 0xb9c4c2,
  ink: 0x25322b,
  cream: 0xf6f5ec,
  orange: 0xe96b42,
  brass: 0xc9a273,
  copper: 0xb8734a,
  glass: 0xd8e6e4,
  water: 0x6f9fb5,
  dark: 0x2b3a33,
  paper: 0xe6dfc9
};

function dm(color, opts = {}) {
  return mat(color, { metalness: 0.42, roughness: 0.48, ...opts });
}
/* Some legacy model param handlers iterate children and assume every child
   has a material and a saved [x,y,z] base. Detail groups are non-renderable
   containers, but give them harmless stand-ins so those loops stay safe. */
const SAFE_DETAIL_MATERIAL = new THREE.MeshStandardMaterial({ color: 0x000000 });
function mark(o) {
  o.userData.cadDetail = true;
  o.traverse?.((c) => {
    c.userData.cadDetail = true;
    if (!c.material) c.material = SAFE_DETAIL_MATERIAL;
    if (!c.userData.base) c.userData.base = [0, 0, 0];
  });
  return o;
}
function detailGroup() {
  const g = new THREE.Group();
  g.userData.cadDetail = true;
  return g;
}
function addChild(parent, child) {
  parent.add(mark(child));
  return child;
}

/* --------------------------------------------------------- geometry utils */
function escapeRegExp(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function matchPart(id, pattern) {
  if (pattern === '*' || pattern === '@root') return true;
  if (String(pattern).includes('*')) {
    const re = new RegExp('^' + String(pattern).split('*').map(escapeRegExp).join('.*') + '$');
    return re.test(String(id));
  }
  return String(id) === String(pattern);
}

function v3(a) { return new THREE.Vector3(a[0], a[1], a[2]); }

/** Local-space bounds of a target, with an explicit size override for new parts. */
function localBounds(o, opts = {}) {
  if (opts.size) {
    const s = v3(opts.size);
    return {
      min: s.clone().multiplyScalar(-0.5),
      max: s.clone().multiplyScalar(0.5),
      size: s,
      center: new THREE.Vector3(0, 0, 0)
    };
  }
  if (o.userData.cadSize) {
    const s = o.userData.cadSize.clone();
    return { min: s.clone().multiplyScalar(-0.5), max: s.clone().multiplyScalar(0.5), size: s, center: new THREE.Vector3() };
  }
  const wb = new THREE.Box3().setFromObject(o);
  if (wb.isEmpty()) {
    const s = new THREE.Vector3(1, 1, 1);
    return { min: s.clone().multiplyScalar(-0.5), max: s.clone().multiplyScalar(0.5), size: s, center: new THREE.Vector3() };
  }
  o.updateWorldMatrix(true, false);
  const inv = new THREE.Matrix4().copy(o.matrixWorld).invert();
  const lb = wb.clone().applyMatrix4(inv);
  return { min: lb.min.clone(), max: lb.max.clone(), size: lb.getSize(new THREE.Vector3()), center: lb.getCenter(new THREE.Vector3()) };
}

function axisSizes(size) { return { x: size.x, y: size.y, z: size.z }; }
function longestAxis(size) {
  const a = axisSizes(size);
  if (a.x >= a.y && a.x >= a.z) return 'x';
  return a.y >= a.z ? 'y' : 'z';
}
function normalAxis(size, opts = {}) {
  if (opts.axis) return opts.axis;
  const a = axisSizes(size);
  const min = Math.min(a.x, a.y, a.z);
  if (min === a.x) return 'x';
  return min === a.y ? 'y' : 'z';
}
function planeDims(size, axis) {
  if (axis === 'x') return [size.y, size.z];
  if (axis === 'y') return [size.x, size.z];
  return [size.x, size.y];
}
function withAxis(pos, axis, along, u, v) {
  if (axis === 'x') return [along, u, v];
  if (axis === 'y') return [u, along, v];
  return [u, v, along];
}
function rotateGeoToAxis(geo, axis) {
  // CylinderGeometry's axis is +Y. Map it to the requested normal.
  if (axis === 'z') geo.rotateX(Math.PI / 2);       // Y -> Z
  else if (axis === 'x') geo.rotateZ(Math.PI / 2);  // Y -> X
  return geo;
}
function torusRotation(axis) {
  // TorusGeometry lies in XY with normal +Z.
  if (axis === 'y') return [Math.PI / 2, 0, 0];
  if (axis === 'x') return [0, Math.PI / 2, 0];
  return [0, 0, 0];
}
function cylRotation(axis) {
  if (axis === 'z') return [Math.PI / 2, 0, 0];
  if (axis === 'x') return [0, 0, Math.PI / 2];
  return [0, 0, 0];
}

function instanced(geo, material, placements) {
  const im = new THREE.InstancedMesh(geo, material, Math.max(1, placements.length));
  const dummy = new THREE.Object3D();
  placements.forEach((p, i) => {
    dummy.position.set(...(p.position || [0, 0, 0]));
    dummy.rotation.set(...(p.rotation || [0, 0, 0]));
    dummy.scale.set(...(p.scale || [1, 1, 1]));
    dummy.updateMatrix();
    im.setMatrixAt(i, dummy.matrix);
  });
  im.count = placements.length;
  im.instanceMatrix.needsUpdate = true;
  im.castShadow = true;
  im.receiveShadow = true;
  im.frustumCulled = false;
  return im;
}

/* ------------------------------------------------------------- primitives */

/** Hex-head bolt ring on a face. Uses two InstancedMeshes, not N draw calls. */
function boltRing(parent, opts = {}) {
  const lb = localBounds(parent, opts);
  const axis = normalAxis(lb.size, opts);
  const [pu, pv] = planeDims(lb.size, axis);
  const radius = opts.radius ?? Math.min(pu, pv) * 0.36;
  const count = opts.count ?? 8;
  const br = opts.bolt ?? Math.max(0.018, Math.min(pu, pv) * 0.035);
  const headH = br * 0.72;
  const headGeo = rotateGeoToAxis(new THREE.CylinderGeometry(br, br, headH, 6), axis);
  const shankGeo = rotateGeoToAxis(new THREE.CylinderGeometry(br * 0.55, br * 0.55, headH * 2.1, 8), axis);
  const headMat = dm(opts.color ?? D.steelDark, { metalness: 0.68, roughness: 0.32 });
  const shankMat = dm(D.ink, { metalness: 0.5, roughness: 0.5 });
  const base = opts.offset ?? (lb.max[axis] + headH * 0.45);
  const heads = [], shanks = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + (opts.phase || 0);
    const u = Math.cos(a) * radius;
    const v = Math.sin(a) * radius;
    const p = withAxis(lb.center.toArray(), axis, base, lb.center[axis === 'x' ? 'y' : 'x'] + u,
      axis === 'z' ? lb.center.y + v : axis === 'y' ? lb.center.z + v : lb.center.z + v);
    // withAxis above is awkward for mixed centres; build explicitly instead.
    let pos;
    if (axis === 'x') pos = [base, lb.center.y + u, lb.center.z + v];
    else if (axis === 'y') pos = [lb.center.x + u, base, lb.center.z + v];
    else pos = [lb.center.x + u, lb.center.y + v, base];
    heads.push({ position: pos });
    shanks.push({ position: pos });
  }
  const g = detailGroup();
  g.add(instanced(headGeo, headMat, heads), instanced(shankGeo, shankMat, shanks));
  return addChild(parent, g);
}

/** Grid of fasteners on a plate/panel face. */
function fastenerField(parent, opts = {}) {
  const lb = localBounds(parent, opts);
  const axis = normalAxis(lb.size, opts);
  const [pu, pv] = planeDims(lb.size, axis);
  const cols = opts.cols ?? 4, rows = opts.rows ?? 2;
  const br = opts.bolt ?? Math.max(0.016, Math.min(pu, pv) * 0.028);
  const geo = rotateGeoToAxis(new THREE.CylinderGeometry(br, br, br * 0.6, 6), axis);
  const material = dm(opts.color ?? D.steelDark, { metalness: 0.65, roughness: 0.35 });
  const placements = [];
  const base = opts.offset ?? (lb.max[axis] + br * 0.3);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const u = (c / Math.max(1, cols - 1) - 0.5) * pu * 0.78;
    const v = (r / Math.max(1, rows - 1) - 0.5) * pv * 0.7;
    let pos;
    if (axis === 'x') pos = [base, lb.center.y + u, lb.center.z + v];
    else if (axis === 'y') pos = [lb.center.x + u, base, lb.center.z + v];
    else pos = [lb.center.x + u, lb.center.y + v, base];
    placements.push({ position: pos });
  }
  return addChild(parent, instanced(geo, material, placements));
}

/** Stiffening ribs + end flanges on a box-like housing. */
function ribbedHousing(parent, opts = {}) {
  const lb = localBounds(parent, opts);
  const axis = longestAxis(lb.size);
  const count = opts.count ?? 6;
  const ribT = opts.rib ?? Math.max(0.012, Math.min(lb.size.x, lb.size.y, lb.size.z) * 0.045);
  const material = dm(opts.color ?? D.steelDark, { metalness: 0.35, roughness: 0.55 });
  const len = lb.size[axis];
  const placements = [];
  for (let i = 1; i <= count; i++) {
    const along = lb.min[axis] + (len * i) / (count + 1);
    let size, pos;
    if (axis === 'x') { size = [ribT, lb.size.y * 0.92, lb.size.z * 1.04]; pos = [along, lb.center.y, lb.center.z]; }
    else if (axis === 'y') { size = [lb.size.x * 1.04, ribT, lb.size.z * 0.92]; pos = [lb.center.x, along, lb.center.z]; }
    else { size = [lb.size.x * 0.92, lb.size.y * 1.04, ribT]; pos = [lb.center.x, lb.center.y, along]; }
    placements.push({ position: pos, scale: size });
  }
  const ribGeo = new THREE.BoxGeometry(1, 1, 1);
  addChild(parent, instanced(ribGeo, material, placements));
  // Two end flanges.
  [-1, 1].forEach((s) => {
    const t = ribT * 2.2;
    let size, pos;
    if (axis === 'x') { size = [t, lb.size.y * 1.08, lb.size.z * 1.08]; pos = [lb.center.x + s * len * 0.5, lb.center.y, lb.center.z]; }
    else if (axis === 'y') { size = [lb.size.x * 1.08, t, lb.size.z * 1.08]; pos = [lb.center.x, lb.center.y + s * len * 0.5, lb.center.z]; }
    else { size = [lb.size.x * 1.08, lb.size.y * 1.08, t]; pos = [lb.center.x, lb.center.y, lb.center.z + s * len * 0.5]; }
    addChild(parent, box(size[0], size[1], size[2], opts.color ?? D.steelDark, pos[0], pos[1], pos[2], { metalness: 0.4, roughness: 0.5 }));
  });
  if (opts.bolts !== false) boltRing(parent, { axis, count: opts.boltCount ?? 6, radius: Math.min(...planeDims(lb.size, axis)) * 0.32, bolt: ribT * 0.8, offset: lb.max[axis] + ribT });
  return parent;
}

/** Flanged pipe / penstock / duct: end flanges + bolt circles + sleeve. */
function flangedPipe(parent, opts = {}) {
  const lb = localBounds(parent, opts);
  const axis = longestAxis(lb.size);
  const [pu, pv] = planeDims(lb.size, axis);
  const r = opts.radius ?? Math.min(pu, pv) * 0.46;
  const fr = r * 1.22;
  const ft = Math.max(0.025, r * 0.16);
  const len = lb.size[axis];
  const flangeMat = dm(opts.color ?? D.steel, { metalness: 0.55, roughness: 0.38 });
  const rot = torusRotation(axis);
  [-1, 1].forEach((s) => {
    const along = lb.center[axis] + s * (len * 0.5 - ft * 0.5);
    let pos;
    if (axis === 'x') pos = [along, lb.center.y, lb.center.z];
    else if (axis === 'y') pos = [lb.center.x, along, lb.center.z];
    else pos = [lb.center.x, lb.center.y, along];
    const flange = torus(fr, ft, opts.color ?? D.steel, pos[0], pos[1], pos[2], { rotation: rot, segments: 18 });
    flange.material = flangeMat;
    addChild(parent, flange);
    boltRing(parent, { axis, count: opts.bolts ?? 8, radius: fr * 0.78, bolt: ft * 0.42, offset: along + (axis === 'x' ? ft : 0) + ft * 0.6, color: D.steelDark });
  });
  // A short raised sleeve at midspan.
  const sleeve = cyl(r * 1.04, r * 1.04, ft * 1.6, opts.color ?? D.steel, 0, 0, 0, { rotation: cylRotation(axis), segments: 16 });
  sleeve.position.set(lb.center.x, lb.center.y, lb.center.z);
  sleeve.material = flangeMat;
  return addChild(parent, sleeve);
}

/** Cylindrical vessel with stiffener bands, manway and saddle. */
function vesselBands(parent, opts = {}) {
  const lb = localBounds(parent, opts);
  const axis = longestAxis(lb.size);
  const [pu, pv] = planeDims(lb.size, axis);
  const r = opts.radius ?? Math.min(pu, pv) * 0.46;
  const count = opts.count ?? 3;
  const bandMat = dm(opts.color ?? D.steelDark, { metalness: 0.5, roughness: 0.42 });
  const rot = torusRotation(axis);
  const len = lb.size[axis];
  for (let i = 1; i <= count; i++) {
    const along = lb.min[axis] + (len * i) / (count + 1);
    let pos;
    if (axis === 'x') pos = [along, lb.center.y, lb.center.z];
    else if (axis === 'y') pos = [lb.center.x, along, lb.center.z];
    else pos = [lb.center.x, lb.center.y, along];
    const t = torus(r * 1.02, Math.max(0.018, r * 0.055), opts.color ?? D.steelDark, pos[0], pos[1], pos[2], { rotation: rot, segments: 20 });
    t.material = bandMat;
    addChild(parent, t);
  }
  // Manway / inspection hatch on the side.
  const hatch = cyl(r * 0.28, r * 0.28, Math.max(0.03, r * 0.12), D.brass, 0, 0, 0, { rotation: cylRotation(axis), segments: 14 });
  hatch.position.set(lb.center.x + (axis === 'x' ? 0 : r * 0.96), lb.center.y + (axis === 'y' ? 0 : r * 0.96), lb.center.z);
  hatch.material = dm(D.brass, { metalness: 0.6, roughness: 0.35 });
  addChild(parent, hatch);
  boltRing(hatch, { axis, count: 6, radius: r * 0.22, bolt: r * 0.035, offset: hatch.position[axis] + r * 0.07, color: D.ink });
  return parent;
}

/** Hub + radial blades / sails / paddles. */
function bladeHub(parent, opts = {}) {
  const lb = localBounds(parent, opts);
  const axis = opts.axis ?? normalAxis(lb.size, opts);
  const [pu, pv] = planeDims(lb.size, axis);
  const radius = opts.radius ?? Math.min(pu, pv) * 0.44;
  const blades = opts.blades ?? 6;
  const bladeLen = radius * 0.82;
  const bladeW = Math.max(0.035, radius * 0.16);
  const bladeT = Math.max(0.02, radius * 0.06);
  const bladeMat = dm(opts.color ?? D.steel, { metalness: 0.35, roughness: 0.5, side: THREE.DoubleSide });
  const hubMat = dm(D.steelDark, { metalness: 0.6, roughness: 0.35 });
  const g = detailGroup();
  const hub = cyl(radius * 0.18, radius * 0.18, bladeT * 2.4, D.steelDark, 0, 0, 0, { rotation: cylRotation(axis), segments: 18 });
  hub.material = hubMat;
  g.add(hub);
  const bladeGeo = new THREE.BoxGeometry(bladeLen, bladeW, bladeT);
  const placements = [];
  for (let i = 0; i < blades; i++) {
    const a = (i / blades) * Math.PI * 2 + (opts.phase || 0);
    let pos, rot;
    if (axis === 'z') { pos = [Math.cos(a) * bladeLen * 0.5, Math.sin(a) * bladeLen * 0.5, 0]; rot = [0, 0, a]; }
    else if (axis === 'y') { pos = [Math.cos(a) * bladeLen * 0.5, 0, Math.sin(a) * bladeLen * 0.5]; rot = [0, -a, 0]; }
    else { pos = [0, Math.cos(a) * bladeLen * 0.5, Math.sin(a) * bladeLen * 0.5]; rot = [a, 0, 0]; }
    placements.push({ position: pos, rotation: rot });
  }
  g.add(instanced(bladeGeo, bladeMat, placements));
  boltRing(g, { axis, count: blades, radius: radius * 0.26, bolt: Math.max(0.014, radius * 0.028), offset: bladeT * 1.3, color: D.ink });
  g.position.set(lb.center.x, lb.center.y, lb.center.z);
  return addChild(parent, g);
}

/** Layered wall / panel: edge laminae, studs and fastener rows. */
function layeredPanel(parent, opts = {}) {
  const lb = localBounds(parent, opts);
  const axis = normalAxis(lb.size, opts);
  const layers = opts.layers ?? 4;
  const t = Math.max(0.008, lb.size[axis] * 0.014);
  const laminae = [D.paper, D.cream, PALETTE.warm, D.steelLight];
  const g = detailGroup();
  for (let i = 0; i < layers; i++) {
    const off = lb.min[axis] + (lb.size[axis] * (i + 0.5)) / layers;
    let size, pos;
    if (axis === 'x') { size = [t, lb.size.y * 0.98, lb.size.z * 0.98]; pos = [off, lb.center.y, lb.center.z]; }
    else if (axis === 'y') { size = [lb.size.x * 0.98, t, lb.size.z * 0.98]; pos = [lb.center.x, off, lb.center.z]; }
    else { size = [lb.size.x * 0.98, lb.size.y * 0.98, t]; pos = [lb.center.x, lb.center.y, off]; }
    g.add(box(size[0], size[1], size[2], laminae[i % laminae.length], pos[0], pos[1], pos[2], { roughness: 0.9, metalness: 0.02 }));
  }
  if (opts.studs !== false) {
    const studs = opts.studs ?? 5;
    const sMat = dm(D.steelDark, { metalness: 0.15, roughness: 0.7 });
    const placements = [];
    const [pu, pv] = planeDims(lb.size, axis);
    for (let i = 0; i < studs; i++) {
      const u = (i / Math.max(1, studs - 1) - 0.5) * pu * 0.88;
      let size, pos;
      if (axis === 'x') { size = [lb.size.x * 0.9, t * 2.4, pv * 0.06]; pos = [lb.center.x, u, lb.center.z]; }
      else if (axis === 'y') { size = [pu * 0.06, lb.size.y * 0.9, t * 2.4]; pos = [u, lb.center.y, lb.center.z]; }
      else { size = [pu * 0.06, t * 2.4, lb.size.z * 0.9]; pos = [u, lb.center.y, lb.center.z]; }
      placements.push({ position: pos, scale: size });
    }
    g.add(instanced(new THREE.BoxGeometry(1, 1, 1), sMat, placements));
  }
  fastenerField(g, { axis, cols: opts.cols ?? 5, rows: opts.rows ?? 2, bolt: t * 1.4, offset: lb.max[axis] + t });
  return addChild(parent, g);
}

/** Replace a cylindrical strut with a W/I-section, or add flanges to a box. */
function wSectionGeometry(length, opts = {}) {
  const h = opts.height ?? 0.42;
  const b = opts.flange ?? 0.34;
  const tf = opts.flangeT ?? 0.07;
  const tw = opts.webT ?? 0.055;
  const pts = [
    [-b / 2, -h / 2], [b / 2, -h / 2], [b / 2, -h / 2 + tf], [tw / 2, -h / 2 + tf],
    [tw / 2, h / 2 - tf], [b / 2, h / 2 - tf], [b / 2, h / 2], [-b / 2, h / 2],
    [-b / 2, h / 2 - tf], [-tw / 2, h / 2 - tf], [-tw / 2, -h / 2 + tf], [-b / 2, -h / 2 + tf]
  ];
  const shape = new THREE.Shape();
  pts.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: length, bevelEnabled: false, steps: 1, curveSegments: 1 });
  geo.translate(0, 0, -length / 2);
  geo.rotateX(-Math.PI / 2); // extrude Z -> beam Y
  geo.computeVertexNormals();
  return geo;
}

function structuralSection(parent, opts = {}) {
  const lb = localBounds(parent, opts);
  if (parent.isMesh && parent.geometry && parent.geometry.type === 'CylinderGeometry') {
    const len = parent.geometry.parameters?.height ?? lb.size.y;
    parent.geometry.dispose();
    parent.geometry = wSectionGeometry(len, opts);
    parent.userData.cadLength = len;
    // End connection plates + bolt heads.
    const plateT = Math.max(0.02, len * 0.018);
    const plateMat = dm(opts.color ?? D.steelDark, { metalness: 0.55, roughness: 0.4 });
    [-1, 1].forEach((s) => {
      const p = box(opts.flange ?? 0.34, plateT, opts.height ?? 0.42, opts.color ?? D.steelDark, 0, s * len * 0.5, 0, {});
      p.material = plateMat;
      addChild(parent, p);
    });
    return parent;
  }
  if (!parent.isMesh) return ribbedHousing(parent, { count: opts.count ?? 3, ...opts });

  // Non-cylinder fallback: add flange/web boxes around the original mesh.
  const g = detailGroup();
  const axis = longestAxis(lb.size);
  const len = lb.size[axis];
  const h = opts.height ?? Math.min(lb.size.x, lb.size.y, lb.size.z) * 0.9;
  const b = opts.flange ?? h * 0.8;
  const t = Math.max(0.02, h * 0.12);
  if (axis === 'y') {
    g.add(box(b, len, t, opts.color ?? D.steel, 0, 0, 0, {}));
    g.add(box(t, len, h, opts.color ?? D.steelDark, 0, 0, 0, {}));
  } else if (axis === 'x') {
    g.add(box(len, t, b, opts.color ?? D.steel, 0, 0, 0, {}));
    g.add(box(len, h, t, opts.color ?? D.steelDark, 0, 0, 0, {}));
  } else {
    g.add(box(b, t, len, opts.color ?? D.steel, 0, 0, 0, {}));
    g.add(box(t, h, len, opts.color ?? D.steelDark, 0, 0, 0, {}));
  }
  g.position.set(lb.center.x, lb.center.y, lb.center.z);
  return addChild(parent, g);
}

/** Root-level truss joint plates + bolt circles, derived from member endpoints. */
function bridgeJoints(parent, opts = {}, ctx = {}) {
  const targets = (ctx.tagged || []).filter((o) => /^(chord|diag|vertical|post)-/.test(String(o.userData.pick?.id || '')));
  if (!targets.length) return parent;
  parent.updateWorldMatrix(true, true);
  const joints = new Map();
  targets.forEach((o) => {
    const len = o.userData.cadLength || o.geometry?.parameters?.height || 1;
    [-1, 1].forEach((s) => {
      const w = o.localToWorld(new THREE.Vector3(0, s * len * 0.5, 0));
      const key = [w.x, w.y, w.z].map((n) => Math.round(n * 8) / 8).join(',');
      if (!joints.has(key)) joints.set(key, { world: w.clone(), count: 0 });
      joints.get(key).count++;
    });
  });
  const g = detailGroup();
  const plateMat = dm(opts.color ?? D.steelDark, { metalness: 0.5, roughness: 0.42 });
  const shape = new THREE.Shape();
  const R = opts.radius ?? 0.28;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const x = Math.cos(a) * R, y = Math.sin(a) * R;
    i ? shape.lineTo(x, y) : shape.moveTo(x, y);
  }
  shape.closePath();
  const plateGeo = new THREE.ExtrudeGeometry(shape, { depth: opts.thickness ?? 0.045, bevelEnabled: false, steps: 1, curveSegments: 1 });
  plateGeo.translate(0, 0, -(opts.thickness ?? 0.045) / 2);
  joints.forEach((j) => {
    if (j.count < 2) return;
    const local = parent.worldToLocal(j.world.clone());
    const plate = mesh(plateGeo.clone(), plateMat, { position: [local.x, local.y, local.z] });
    plate.castShadow = true; plate.receiveShadow = true;
    g.add(plate);
    boltRing(plate, { axis: 'z', count: opts.bolts ?? 6, radius: R * 0.66, bolt: R * 0.09, offset: (opts.thickness ?? 0.045) * 0.6, color: D.ink });
  });
  return addChild(parent, g);
}

/** Involute-ish spur gear with bore, lightening holes, spokes and hub bolts. */
function gearGeometry(radius, teeth, thickness) {
  const rRoot = radius * 0.82, rPitch = radius, rTip = radius * 1.10;
  const step = (Math.PI * 2) / teeth;
  const shape = new THREE.Shape();
  const P = (r, a) => [Math.cos(a) * r, Math.sin(a) * r];
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts = [
      P(rRoot, a), P(rPitch, a + step * 0.16), P(rTip, a + step * 0.32),
      P(rTip, a + step * 0.68), P(rPitch, a + step * 0.84), P(rRoot, a + step)
    ];
    pts.forEach(([x, y], k) => ((i === 0 && k === 0) ? shape.moveTo(x, y) : shape.lineTo(x, y)));
  }
  shape.closePath();
  const bore = new THREE.Path(); bore.absarc(0, 0, radius * 0.16, 0, Math.PI * 2, true); shape.holes.push(bore);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const hole = new THREE.Path();
    hole.absarc(Math.cos(a) * radius * 0.52, Math.sin(a) * radius * 0.52, radius * 0.13, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }
  const geo = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false, steps: 1, curveSegments: 6 });
  geo.translate(0, 0, -thickness / 2);
  geo.computeVertexNormals();
  return geo;
}

function gearDetail(parent, opts = {}) {
  const body = parent.children?.find?.((c) => c.isMesh && c.geometry?.type === 'CylinderGeometry');
  if (!body) {
    // Fallback: add a small gear as a child rather than assuming a gearMesh().
    const g = detailGroup();
    const r = opts.radius ?? 0.55, t = opts.thickness ?? 0.16, teeth = opts.teeth ?? 18;
    const gm = mesh(gearGeometry(r, teeth, t), dm(opts.color ?? D.brass, { metalness: 0.65, roughness: 0.32 }), {});
    g.add(gm);
    boltRing(g, { axis: 'z', count: 6, radius: r * 0.26, bolt: r * 0.035, offset: t * 0.6, color: D.ink });
    return addChild(parent, g);
  }
  const boxTeeth = parent.children.filter((c) => c.isMesh && c.geometry?.type === 'BoxGeometry');
  const teeth = opts.teeth ?? Math.max(10, boxTeeth.length || 18);
  const radius = body.geometry.parameters?.radiusTop ?? opts.radius ?? 1;
  const thickness = body.geometry.parameters?.height ?? opts.thickness ?? 0.3;
  body.geometry.dispose();
  body.geometry = gearGeometry(radius, teeth, thickness);
  body.rotation.x = 0; // ExtrudeGeometry already lies in XY, thickness on Z.
  body.material = dm(opts.color ?? body.material.color?.getHex?.() ?? D.brass, { metalness: 0.58, roughness: 0.36 });
  boxTeeth.forEach((t) => { parent.remove(t); t.geometry.dispose(); });
  // Dark bore sleeve + keyway.
  const bore = cyl(radius * 0.15, radius * 0.15, thickness * 1.25, D.ink, 0, 0, 0, { rotation: [Math.PI / 2, 0, 0], segments: 16 });
  bore.material = dm(D.ink, { metalness: 0.3, roughness: 0.6 });
  addChild(parent, bore);
  addChild(parent, box(radius * 0.08, radius * 0.34, thickness * 1.3, D.steelDark, radius * 0.14, 0, 0, {}));
  // Five radial webs.
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const len = radius * 0.62;
    addChild(parent, box(len, radius * 0.085, thickness * 0.65, D.steelDark, Math.cos(a) * len * 0.5, Math.sin(a) * len * 0.5, 0, { rotation: [0, 0, a] }));
  }
  boltRing(parent, { axis: 'z', count: 6, radius: radius * 0.24, bolt: radius * 0.028, offset: thickness * 0.62, color: D.ink });
  return parent;
}

/** Piston rings, wrist pin and skirt slots. */
function pistonRings(parent, opts = {}) {
  const lb = localBounds(parent, opts);
  const axis = opts.axis ?? 'y';
  const r = opts.radius ?? Math.min(lb.size.x, lb.size.z) * 0.48;
  const ringMat = dm(opts.color ?? D.steelDark, { metalness: 0.7, roughness: 0.28 });
  const g = detailGroup();
  for (let i = 0; i < 3; i++) {
    const off = (i - 1) * Math.max(0.035, r * 0.16);
    let pos, rot = torusRotation(axis);
    if (axis === 'y') pos = [0, off, 0]; else if (axis === 'x') pos = [off, 0, 0]; else pos = [0, 0, off];
    const ring = torus(r, Math.max(0.012, r * 0.045), opts.color ?? D.steelDark, pos[0], pos[1], pos[2], { rotation: rot, segments: 20 });
    ring.material = ringMat;
    g.add(ring);
  }
  const pin = cyl(r * 0.14, r * 0.14, r * 2.1, D.steelDark, 0, 0, 0, { rotation: cylRotation(axis === 'y' ? 'z' : 'y'), segments: 12 });
  g.add(pin);
  g.position.set(lb.center.x, lb.center.y, lb.center.z);
  return addChild(parent, g);
}

/** Crankshaft journals, throws and counterweights. */
function crankDetail(parent, opts = {}) {
  const lb = localBounds(parent, opts);
  const r = opts.radius ?? Math.min(lb.size.x, lb.size.y, lb.size.z) * 0.42;
  const g = detailGroup();
  const matJ = dm(D.steelDark, { metalness: 0.65, roughness: 0.32 });
  [-1, 1].forEach((s) => {
    const j = cyl(r * 0.34, r * 0.34, r * 0.9, D.steelDark, s * r * 0.9, 0, 0, { rotation: [0, 0, Math.PI / 2], segments: 14 });
    j.material = matJ; g.add(j);
    const w = box(r * 0.22, r * 1.25, r * 0.7, D.steelDark, s * r * 0.45, 0, 0, { rotation: [0, 0, s * 0.22] });
    w.material = matJ; g.add(w);
  });
  boltRing(g, { axis: 'z', count: 8, radius: r * 0.62, bolt: r * 0.045, offset: r * 0.42, color: D.ink });
  g.position.set(lb.center.x, lb.center.y, lb.center.z);
  return addChild(parent, g);
}

/** Helical valve spring + retainer + seat. */
function valveSpring(parent, opts = {}) {
  const lb = localBounds(parent, opts);
  const r = opts.radius ?? Math.min(lb.size.x, lb.size.z) * 0.32;
  const h = opts.height ?? lb.size.y * 0.9;
  const coils = opts.coils ?? 6;
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const a = t * Math.PI * 2 * coils;
    pts.push([Math.cos(a) * r, -h * 0.5 + t * h, Math.sin(a) * r]);
  }
  const g = detailGroup();
  const spring = tube(pts, Math.max(0.012, r * 0.08), D.steelDark, { segments: 64, radial: 6 });
  spring.material = dm(D.steelDark, { metalness: 0.7, roughness: 0.3 });
  g.add(spring);
  const seat = torus(r * 1.15, r * 0.12, D.steelDark, 0, -h * 0.5, 0, { rotation: [Math.PI / 2, 0, 0], segments: 14 });
  seat.material = dm(D.steelDark, { metalness: 0.6, roughness: 0.35 });
  g.add(seat);
  const cap = cyl(r * 0.55, r * 0.55, r * 0.22, D.brass, 0, h * 0.5, 0, { segments: 14 });
  g.add(cap);
  g.position.set(lb.center.x, lb.center.y, lb.center.z + (opts.zOffset ?? 0));
  return addChild(parent, g);
}

/** Graduated dial: instanced tick marks + pointer + centre boss. */
function graduatedDial(parent, opts = {}) {
  const lb = localBounds(parent, opts);
  const axis = opts.axis ?? normalAxis(lb.size, opts);
  const [pu, pv] = planeDims(lb.size, axis);
  const R = opts.radius ?? Math.min(pu, pv) * 0.4;
  const ticks = opts.ticks ?? 24;
  const tickMat = dm(opts.color ?? D.ink, { metalness: 0.2, roughness: 0.6 });
  const placements = [];
  for (let i = 0; i < ticks; i++) {
    const a = (i / ticks) * Math.PI * 2;
    const major = i % (opts.majorEvery ?? 6) === 0;
    const len = R * (major ? 0.18 : 0.10);
    let pos, rot, scale;
    if (axis === 'z') { pos = [lb.center.x + Math.cos(a) * R, lb.center.y + Math.sin(a) * R, lb.max.z + 0.01]; rot = [0, 0, a]; scale = [len, R * 0.025, R * 0.02]; }
    else if (axis === 'y') { pos = [lb.center.x + Math.cos(a) * R, lb.max.y + 0.01, lb.center.z + Math.sin(a) * R]; rot = [0, -a, 0]; scale = [len, R * 0.02, R * 0.025]; }
    else { pos = [lb.max.x + 0.01, lb.center.y + Math.cos(a) * R, lb.center.z + Math.sin(a) * R]; rot = [a, 0, 0]; scale = [R * 0.02, len, R * 0.025]; }
    placements.push({ position: pos, rotation: rot, scale });
  }
  addChild(parent, instanced(new THREE.BoxGeometry(1, 1, 1), tickMat, placements));
  boltRing(parent, { axis, count: opts.centreBolts ?? 4, radius: R * 0.16, bolt: R * 0.035, offset: lb.max[axis] + 0.02, color: D.brass });
  return parent;
}

/** Globe / sphere meridian + climate bands. */
function meridianBands(parent, opts = {}) {
  const lb = localBounds(parent, opts);
  const r = opts.radius ?? Math.min(lb.size.x, lb.size.y, lb.size.z) * 0.46;
  const g = detailGroup();
  const bandMat = dm(opts.color ?? D.brass, { metalness: 0.65, roughness: 0.3 });
  const bands = opts.bands ?? 5;
  for (let i = 1; i <= bands; i++) {
    const y = (i / (bands + 1) - 0.5) * r * 1.7;
    const rr = Math.sqrt(Math.max(0.001, r * r - y * y));
    const t = torus(rr, Math.max(0.012, r * 0.025), opts.color ?? D.brass, 0, y, 0, { rotation: [Math.PI / 2, 0, 0], segments: 28 });
    t.material = bandMat; g.add(t);
  }
  const meridian = torus(r * 1.02, Math.max(0.014, r * 0.03), opts.color ?? D.brass, 0, 0, 0, { rotation: [0, 0, 0], arc: Math.PI, segments: 28 });
  meridian.material = bandMat; g.add(meridian);
  g.position.set(lb.center.x, lb.center.y, lb.center.z);
  return addChild(parent, g);
}

/** Bound book / manuscript: page stack, spine, cover boards. */
function boundPages(parent, opts = {}) {
  const lb = localBounds(parent, opts);
  const pages = opts.pages ?? 9;
  const t = Math.max(0.008, lb.size.y * 0.012);
  const g = detailGroup();
  const pageMat = dm(D.cream, { roughness: 0.92, metalness: 0 });
  const placements = [];
  for (let i = 0; i < pages; i++) {
    placements.push({ position: [0, lb.min.y + (i + 0.5) * (lb.size.y / pages), 0], scale: [lb.size.x * 0.94, t, lb.size.z * 0.94] });
  }
  g.add(instanced(new THREE.BoxGeometry(1, 1, 1), pageMat, placements));
  g.add(box(lb.size.x * 0.14, lb.size.y * 1.02, lb.size.z, D.brass, -lb.size.x * 0.46, lb.center.y, 0, { metalness: 0.4, roughness: 0.5 }));
  g.add(box(lb.size.x, t * 2, lb.size.z, D.dark, 0, lb.max.y + t, 0, {}));
  g.add(box(lb.size.x, t * 2, lb.size.z, D.dark, 0, lb.min.y - t, 0, {}));
  g.position.set(lb.center.x, lb.center.y, lb.center.z);
  return addChild(parent, g);
}

/** Simple chassis / axle / hub detail. */
function chassisDetail(parent, opts = {}) {
  const lb = localBounds(parent, opts);
  const g = detailGroup();
  const r = opts.radius ?? Math.min(lb.size.y, lb.size.z) * 0.28;
  [-1, 1].forEach((s) => {
    const axle = cyl(r * 0.16, r * 0.16, lb.size.z * 1.05, D.steelDark, s * lb.size.x * 0.3, -r * 0.2, 0, { rotation: [Math.PI / 2, 0, 0], segments: 12 });
    g.add(axle);
    [-1, 1].forEach((z) => {
      boltRing(g, { axis: 'z', count: 6, radius: r * 0.5, bolt: r * 0.06, offset: z * lb.size.z * 0.52 + r * 0.06, color: D.ink });
    });
  });
  g.position.set(lb.center.x, lb.center.y, lb.center.z);
  return addChild(parent, g);
}

/** Vent / slot rows on equipment housings. */
function ventSlots(parent, opts = {}) {
  const lb = localBounds(parent, opts);
  const axis = normalAxis(lb.size, opts);
  const [pu, pv] = planeDims(lb.size, axis);
  const slots = opts.slots ?? 6;
  const slotMat = dm(opts.color ?? D.ink, { metalness: 0.2, roughness: 0.7 });
  const placements = [];
  const base = opts.offset ?? (lb.max[axis] + 0.008);
  for (let i = 0; i < slots; i++) {
    const u = (i / Math.max(1, slots - 1) - 0.5) * pu * 0.72;
    let pos, scale;
    if (axis === 'x') { pos = [base, lb.center.y + u, lb.center.z]; scale = [0.012, pu * 0.055, pv * 0.5]; }
    else if (axis === 'y') { pos = [lb.center.x + u, base, lb.center.z]; scale = [pu * 0.055, 0.012, pv * 0.5]; }
    else { pos = [lb.center.x + u, lb.center.y, base]; scale = [pu * 0.055, pv * 0.5, 0.012]; }
    placements.push({ position: pos, scale });
  }
  return addChild(parent, instanced(new THREE.BoxGeometry(1, 1, 1), slotMat, placements));
}

/** Network / grid node: ports and a small bus bar. */
function nodeDetail(parent, opts = {}) {
  const lb = localBounds(parent, opts);
  const g = detailGroup();
  const ports = opts.ports ?? 5;
  const pr = Math.max(0.02, Math.min(lb.size.x, lb.size.z) * 0.06);
  const portMat = dm(D.steelDark, { metalness: 0.6, roughness: 0.35 });
  for (let i = 0; i < ports; i++) {
    const x = (i / Math.max(1, ports - 1) - 0.5) * lb.size.x * 0.72;
    const p = cyl(pr, pr, pr * 1.2, D.steelDark, x, -lb.size.y * 0.42, lb.size.z * 0.52, { rotation: [Math.PI / 2, 0, 0], segments: 10 });
    p.material = portMat; g.add(p);
  }
  g.add(box(lb.size.x * 0.8, pr * 0.7, pr * 0.7, D.orange, 0, -lb.size.y * 0.42, lb.size.z * 0.52, {}));
  g.position.set(lb.center.x, lb.center.y, lb.center.z);
  return addChild(parent, g);
}

/** Hopper / bin ribs + discharge gate. */
function hopperDetail(parent, opts = {}) {
  ribbedHousing(parent, { count: opts.ribs ?? 4, ...opts });
  const lb = localBounds(parent, opts);
  addChild(parent, box(lb.size.x * 0.45, lb.size.y * 0.16, lb.size.z * 1.06, D.steelDark, 0, lb.min.y + lb.size.y * 0.1, 0, { metalness: 0.45, roughness: 0.5 }));
  return parent;
}

const RECIPES = {
  boltRing, fastenerField, ribbedHousing, flangedPipe, vesselBands, bladeHub,
  layeredPanel, structuralSection, bridgeJoints, gearDetail, pistonRings,
  crankDetail, valveSpring, graduatedDial, meridianBands, boundPages,
  chassisDetail, ventSlots, nodeDetail, hopperDetail
};

/* v5.2 · retired shell recipes.
   These five wrap a part's whole bounding box in opaque plates: ribs + end
   flanges (ribbedHousing), laminae (layeredPanel), ribs + gate (hopperDetail),
   or two crossing boxes / I-beam flanges (structuralSection). On a stylised
   diorama that reads as a stack of grey rectangles dropped over the model —
   they cannot be selected, carry no label, and hide the part they were meant
   to enrich (the Earth in lecture 23, the bridge deck in 32). The recipes stay
   in the file and the rules stay in MODEL_RULES, so this is one line to undo. */
const RETIRED_RECIPES = new Set(['ribbedHousing', 'layeredPanel', 'hopperDetail', 'structuralSection', 'bridgeJoints']);

function applyRecipe(parent, name, opts, ctx) {
  if (RETIRED_RECIPES.has(name)) return parent;
  const fn = RECIPES[name] || boltRing;
  try { return fn(parent, opts || {}, ctx); }
  catch (e) {
    // A bad detail must never take a whole model down.
    console.warn('[cad-detail] recipe failed', name, e.message);
    return parent;
  }
}

/* --------------------------------------------------- per-model rules (50) */
/* Each rule: [part-id / wildcard / '@root', recipe, opts]. Rules are applied
   to the actual tagged parts harvested in parts50.json; '@root' runs last so
   bridgeJoints can see W-section member endpoints. */
const MODEL_RULES = {
  1:  { rules: [['house','ribbedHousing',{count:5}], ['systems','graduatedDial',{ticks:24}], ['band-*','ventSlots',{slots:5}]] },
  2:  { rules: [['foundation','boltRing',{count:8}], ['structure','structuralSection',{}], ['envelope','layeredPanel',{layers:5}], ['water','flangedPipe',{}], ['power','ventSlots',{}], ['air','flangedPipe',{}]] },
  3:  { rules: [['masonry','layeredPanel',{layers:4}], ['frame','structuralSection',{}], ['skeleton','structuralSection',{height:0.5}]] },
  4:  { rules: [['drywall','layeredPanel',{layers:3}], ['insul','layeredPanel',{layers:4}], ['stud','structuralSection',{}], ['plate','structuralSection',{}], ['header','structuralSection',{}], ['sheath','layeredPanel',{}], ['wrap','layeredPanel',{}], ['clad','layeredPanel',{}], ['floor','structuralSection',{}]] },
  5:  { rules: [['clad','layeredPanel',{layers:3}], ['sheath','layeredPanel',{}], ['insul','layeredPanel',{layers:5}], ['vapor','layeredPanel',{}], ['board','layeredPanel',{}]] },
  6:  { rules: [['paving','fastenerField',{cols:6,rows:3}], ['lawn','ventSlots',{slots:8}], ['inlet','boltRing',{count:8}], ['swale','layeredPanel',{}], ['rain','vesselBands',{count:2}]] },
  7:  { rules: [['gorge','layeredPanel',{}], ['dam','ribbedHousing',{count:7}], ['reservoir','vesselBands',{}], ['penstock','flangedPipe',{}], ['turbine','bladeHub',{blades:8}], ['spillway','flangedPipe',{}], ['aqueduct','flangedPipe',{}]] },
  8:  { rules: [['stage-0','vesselBands',{}], ['stage-1','vesselBands',{}], ['stage-2','vesselBands',{}], ['stage-3','vesselBands',{}], ['stage-4','vesselBands',{}], ['operator','ventSlots',{}]] },
  9:  { rules: [['sewer','flangedPipe',{}], ['primary','vesselBands',{}], ['aeration','vesselBands',{count:4}], ['river','layeredPanel',{}], ['biogas','flangedPipe',{}]] },
  10: { rules: [['overburden','layeredPanel',{}], ['seam-*','layeredPanel',{layers:3}], ['mine','ribbedHousing',{}], ['oilwell','ribbedHousing',{}], ['gaswell','ribbedHousing',{}], ['rail','structuralSection',{}], ['pipeline','flangedPipe',{}], ['boiler','vesselBands',{}], ['turbine','bladeHub',{}], ['stack','vesselBands',{count:2}], ['house','ribbedHousing',{}]] },
  11: { rules: [['boiler','vesselBands',{}], ['turbine','bladeHub',{}], ['generator','ribbedHousing',{}], ['condenser','vesselBands',{}], ['out','ventSlots',{}], ['coal','hopperDetail',{}]] },
  12: { rules: [['containment','vesselBands',{}], ['steam','ribbedHousing',{}], ['gt','bladeHub',{}], ['hrsg','vesselBands',{}], ['st2','ribbedHousing',{}]] },
  13: { rules: [['wind','bladeHub',{blades:3}], ['pv','layeredPanel',{}], ['grid','nodeDetail',{}], ['storage','vesselBands',{}]] },
  14: { rules: [['generator','ribbedHousing',{}], ['stepup','ribbedHousing',{}], ['tower','structuralSection',{}], ['stepdown','ribbedHousing',{}], ['houses','ribbedHousing',{}]] },
  15: { rules: [['substation','ribbedHousing',{}], ['pole','structuralSection',{}], ['pole-tx','vesselBands',{}], ['service','flangedPipe',{}], ['fuse','boltRing',{}]] },
  16: { rules: [['loop','flangedPipe',{}], ['evaporator','vesselBands',{}], ['compressor','ribbedHousing',{}], ['condenser','vesselBands',{}], ['valve','valveSpring',{}], ['fridge','layeredPanel',{}]] },
  17: { rules: [['return','flangedPipe',{}], ['filter','ventSlots',{}], ['coil','vesselBands',{}], ['heat','vesselBands',{}], ['fan','bladeHub',{}], ['supply','flangedPipe',{}], ['room','layeredPanel',{}], ['erv','ribbedHousing',{}]] },
  18: { rules: [['envelope','layeredPanel',{}], ['heated-space','layeredPanel',{}], ['insulation','layeredPanel',{layers:5}], ['air-leaks','ventSlots',{}]] },
  19: { rules: [['shell','layeredPanel',{}], ['eave','structuralSection',{}], ['glazing','layeredPanel',{}], ['mass','ribbedHousing',{}]] },
  20: { rules: [['phone','ventSlots',{}], ['exchange','nodeDetail',{}], ['switch','nodeDetail',{}], ['power','ribbedHousing',{}], ['voice','graduatedDial',{}]] },
  21: { rules: [['link','flangedPipe',{}], ['router','nodeDetail',{}], ['node','nodeDetail',{}], ['edge','ventSlots',{}]] },
  22: { rules: [['cell-*','nodeDetail',{ports:4}], ['handover','graduatedDial',{ticks:12}]] },
  23: { rules: [['earth','ribbedHousing',{}], ['leo','meridianBands',{}], ['geo','meridianBands',{}], ['satellite','bladeHub',{blades:4}], ['station','ribbedHousing',{}]] },
  24: { rules: [['beam','structuralSection',{}], ['fulcrum','boltRing',{}], ['load','ribbedHousing',{}], ['effort','graduatedDial',{}]] },
  25: { rules: [['handle','boltRing',{count:6}], ['torque','graduatedDial',{ticks:16}], ['lid','layeredPanel',{}]] },
  26: { rules: [['block','ribbedHousing',{count:7}], ['bore','vesselBands',{count:2}], ['crank','crankDetail',{}], ['intake','valveSpring',{}], ['exhaust','valveSpring',{}]],
        add: [
          { id:'piston-rings', title:'Piston rings', text:'Three compression rings seal the piston against the bore while letting it slide.', ar:'حلقات المكبس', textAr:'ثلاث حلقات ضغط تمنع تسرب الغاز حول المكبس مع السماح بحركته.', anchor:'bore', recipe:'pistonRings', opts:{size:[1.0,0.5,1.0], radius:0.48} },
          { id:'conrod', title:'Connecting rod', text:'A collared rod carries the piston load to the crankshaft pin.', ar:'ذراع التوصيل', textAr:'ذراع بأطواق تنقل حمل المكبس إلى محور الكرنك.', anchor:'crank', recipe:'flangedPipe', opts:{size:[0.18,1.2,0.18], radius:0.075} }
        ] },
  27: { rules: [['driven','gearDetail',{teeth:30}], ['driver','gearDetail',{teeth:12}], ['torque','graduatedDial',{ticks:20}], ['speed','graduatedDial',{ticks:20}]],
        add: [
          { id:'shaft', title:'Gear shafts', text:'Shouldered shafts carry both gears and locate them in their bearings.', ar:'أعمدة التروس', textAr:'أعمدة بأكتاف تحمل التروس وتثبتها في محاملها.', anchor:'driven', recipe:'flangedPipe', opts:{size:[2.8,0.22,0.22], radius:0.1} },
          { id:'bearing-caps', title:'Bearing caps', text:'Bolted caps close the housing around each shaft journal.', ar:'أغطية المحامل', textAr:'أغطية مثبتة بمسامير تغلق الهيكل حول محامل الأعمدة.', anchor:'driven', recipe:'boltRing', opts:{size:[1.2,0.8,0.6], count:8, radius:0.34} }
        ] },
  28: { rules: [['engine','ribbedHousing',{}], ['gearbox','gearDetail',{teeth:16,radius:0.45}], ['ujoint','boltRing',{count:6}], ['diff','gearDetail',{teeth:20,radius:0.5}], ['wheel','chassisDetail',{}]] },
  29: { rules: [['car','chassisDetail',{}], ['stop','graduatedDial',{ticks:18}], ['skid','layeredPanel',{}]] },
  30: { rules: [['layer-*','layeredPanel',{layers:3}], ['spread','structuralSection',{}], ['axle-load','ribbedHousing',{}], ['drainage','flangedPipe',{}]] },
  31: { rules: [['car','chassisDetail',{}], ['chart','graduatedDial',{ticks:20}], ['curve','flangedPipe',{}], ['operating-point','boltRing',{count:4}]] },
  32: { rules: [['chord-*','structuralSection',{height:0.34,flange:0.28}], ['diag-*','structuralSection',{height:0.22,flange:0.18}], ['vertical-*','structuralSection',{height:0.2,flange:0.16}], ['post-*','structuralSection',{height:0.18,flange:0.14}], ['deck','layeredPanel',{layers:4}], ['abutment-*','boltRing',{count:8}], ['live-load','chassisDetail',{}]],
        add: [
          { id:'gusset-plates', title:'Gusset plates', text:'Paired plates bolt the chord, diagonal and vertical members together at every panel point.', ar:'ألواح الوصل', textAr:'ألواح مزدوجة مثبتة بمسامير تربط الأوتار والأعضاء المائلة والرأسية عند كل عقدة.', recipe:'bridgeJoints', opts:{size:[10,3.6,1.8], radius:0.3, bolts:6} },
          { id:'bridge-bolts', title:'Connection bolts', text:'Rivet and bolt heads mark the shear connections across the truss.', ar:'مسامير الوصلات', textAr:'رؤوس المسامير والبرشامات تحدد وصلات القص في الجمالون.', recipe:'fastenerField', opts:{size:[10,0.2,1.8], axis:'z', cols:18, rows:2} }
        ] },
  33: { rules: [['overburden','layeredPanel',{}], ['surface','layeredPanel',{}], ['lining','boltRing',{count:12}], ['portal','ribbedHousing',{}], ['shield','ribbedHousing',{}], ['cutterhead','bladeHub',{blades:10}]] },
  34: { rules: [['ballast','fastenerField',{cols:10,rows:3}], ['sleeper','structuralSection',{}], ['rail','structuralSection',{height:0.2,flange:0.16}], ['vehicle','chassisDetail',{}], ['bogie','chassisDetail',{}]] },
  35: { rules: [['mrf','hopperDetail',{}], ['bin-*','hopperDetail',{}], ['mound','layeredPanel',{}], ['loop','nodeDetail',{}]] },
  36: { rules: [['accounting','graduatedDial',{ticks:24}], ['retrofit','layeredPanel',{}], ['newbuild','ribbedHousing',{}], ['existing','ribbedHousing',{}], ['newbuild-model','ribbedHousing',{}]] },
  /* v4.1 — heritage rules corrected. The v3.6 industrial recipes
     (ribbedHousing slabs, vesselBands girdle rings, bladeHub fins,
     layeredPanel plate stacks, structuralSection I-beams) were drawn from
     machine vocabulary and misread on figurative and architectural
     geometry: a castle grew steel rib walls, the elephant a girdle ring,
     birds fan blades, an arch I-beam flanges. The fastener fallback is
     disabled for the collection (floating bolt fields on figures and
     cloth read as debris). Recipes survive only where they read as
     plausible instrument/machine detail on that part, and the two v3.6
     detail additions referenced by the explosion plans are kept. */
  101: { fallback: false, rules: [['dial','graduatedDial',{ticks:30}]],
         add: [
           { id:'ball-channel', title:'Ball channel', text:'A sloped channel stores the metal balls that release one at a time into the clock.', ar:'قناة الكرات', textAr:'قناة مائلة تخزن الكرات المعدنية وتطلقها واحدة تلو الأخرى في الساعة.', anchor:'castle', recipe:'flangedPipe', opts:{size:[1.4,0.16,0.16], radius:0.07} },
           { id:'trip-lever', title:'Trip lever', text:'A hinged lever advances the thirty-tooth hour wheel each half hour.', ar:'ذراع التحرير', textAr:'ذراع مفصلية تدفع عجلة الساعات ذات الثلاثين سنًا كل نصف ساعة.', anchor:'dial', recipe:'structuralSection', opts:{size:[0.7,0.08,0.08], height:0.12, flange:0.1} }
         ] },
  102: { fallback: false, rules: [['aperture','graduatedDial',{ticks:16}]] },
  103: { fallback: false, rules: [['mater','graduatedDial',{ticks:36}], ['throne','boltRing',{count:6}], ['plates','layeredPanel',{layers:5}]],
         add: [
           { id:'rete-pointer', title:'Rete pointers', text:'Curved star pointers on the rotating rete mark named celestial positions.', ar:'مؤشرات الشبكة', textAr:'مؤشرات منحنية على الشبكة الدوارة تحدد مواقع النجوم المسماة.', anchor:'rete', recipe:'bladeHub', opts:{size:[1.6,1.6,0.12], radius:0.6, blades:7} },
           { id:'graduations', title:'Limb graduations', text:'Degree and hour marks engraved around the mater limb.', ar:'تدريجات الحافة', textAr:'علامات الدرجات والساعات محفورة حول حافة الأم.', anchor:'mater', recipe:'graduatedDial', opts:{size:[2.2,2.2,0.1], ticks:36, radius:0.95} }
         ] },
  104: { fallback: false, rules: [['shaft','flangedPipe',{}], ['millstones','gearDetail',{teeth:24,radius:0.5}]] },
  105: { fallback: false, rules: [['paddle','bladeHub',{blades:8}], ['gears','gearDetail',{teeth:18,radius:0.45}], ['crank','crankDetail',{}]] },
  106: { fallback: false, rules: [['channel','flangedPipe',{}], ['axle','flangedPipe',{}], ['paddle','bladeHub',{blades:8}], ['aqueduct','flangedPipe',{}]] },
  107: { fallback: false, rules: [['condenser','flangedPipe',{}]] },
  108: { fallback: false, rules: [['compass','graduatedDial',{ticks:32}]] },
  109: { fallback: false, rules: [] },
  110: { fallback: false, rules: [['harness','boltRing',{count:6}]] },
  111: { fallback: false, rules: [['manuscript','boundPages',{}]] },
  112: { fallback: false, rules: [['valve','valveSpring',{}]] },
  113: { fallback: false, rules: [['wheel','bladeHub',{blades:10}], ['camshaft','crankDetail',{}], ['cylinders','vesselBands',{count:3}], ['pistons','pistonRings',{}], ['valves','valveSpring',{}]] },
  114: { fallback: false, rules: [['pulley','gearDetail',{teeth:16,radius:0.4}], ['scribe','graduatedDial',{ticks:24}], ['arc','graduatedDial',{ticks:36}]] }
};

/* --------------------------------------------------------------- enhancer */
export function enhanceModel(n, root, api) {
  if (!root || root.userData.cadEnhanced) return root;
  root.updateWorldMatrix(true, true);
  const cfg = MODEL_RULES[n] || { rules: [['*','ribbedHousing',{count:4}]] };
  const tagged = [];
  root.traverse((o) => {
    if (o.userData && o.userData.pick && !o.userData.cadDetail) tagged.push(o);
  });
  const byId = new Map();
  tagged.forEach((o) => {
    const id = String(o.userData.pick.id || o.name || 'part');
    if (!byId.has(id)) byId.set(id, o);
  });
  const ctx = { root, n, api, tagged, byId };
  const applied = [];
  const matched = new Set();

  (cfg.rules || []).filter((r) => r[0] !== '@root').forEach(([match, recipe, opts]) => {
    tagged.forEach((o) => {
      if (!matchPart(o.userData.pick.id, match)) return;
      applyRecipe(o, recipe, opts || {}, ctx);
      matched.add(o);
      applied.push(`${o.userData.pick.id}:${recipe}`);
    });
  });
  (cfg.rules || []).filter((r) => r[0] === '@root').forEach(([, recipe, opts]) => {
    applyRecipe(root, recipe, opts || {}, ctx);
    applied.push(`@root:${recipe}`);
  });

  /* A lightweight fastener grid ensures no tagged part is left completely
     untouched, even if a future model renames an id. */
  if (cfg.fallback !== false) {
    tagged.forEach((o) => {
      if (matched.has(o)) return;
      applyRecipe(o, 'fastenerField', { cols: 3, rows: 2 }, ctx);
      applied.push(`${o.userData.pick.id}:fallbackFasteners`);
    });
  }

  /* An added part whose recipe is retired would be an invisible clickable
     nothing, so it is skipped with its geometry (the explosion step that names
     it simply has nothing to move for that id). */
  (cfg.add || []).filter((def) => !RETIRED_RECIPES.has(def.recipe)).forEach((def) => {
    const g = detailGroup();
    g.userData.pick = { id: def.id, title: def.title, text: def.text };
    if (def.opts && def.opts.size) g.userData.cadSize = v3(def.opts.size);
    if (def.anchor && byId.has(def.anchor)) {
      const a = byId.get(def.anchor);
      const w = a.getWorldPosition(new THREE.Vector3());
      root.worldToLocal(w);
      g.position.copy(w);
      if (def.opts && def.opts.offset) g.position.add(v3(def.opts.offset));
    } else if (def.opts && def.opts.position) {
      g.position.set(...def.opts.position);
    }
    applyRecipe(g, def.recipe, def.opts || {}, ctx);
    root.add(g);
    applied.push(`+${def.id}:${def.recipe}`);
  });

  /* Model 27 recreates its driving gear when the ratio slider changes.
     Re-apply the involute recipe to the replacement on the next frame. */
  if (n === 27 && typeof root.userData.update === 'function') {
    const origUpdate = root.userData.update;
    root.userData.update = (dt, t) => {
      origUpdate(dt, t);
      const d = root.userData.driver;
      if (d && !d.userData.cadEnhanced) {
        try { gearDetail(d, { teeth: 12 }); } catch (e) { /* keep animation alive */ }
        d.userData.cadEnhanced = true;
      }
    };
  }

  if (!applied.length && tagged.length && cfg.fallback !== false) {
    applyRecipe(tagged[0], 'boltRing', { count: 12 }, ctx);
    applied.push(`${tagged[0].userData.pick.id}:fallback`);
  }
  root.userData.cadEnhanced = true;
  root.userData.cadDetailReport = {
    model: n,
    taggedBefore: tagged.length,
    taggedAfter: tagged.length + (cfg.add || []).length,
    partsAdded: (cfg.add || []).map((d) => d.id),
    rulesApplied: applied.length,
    recipes: [...new Set(applied.map((a) => a.split(':').pop()))]
  };
  if (typeof window !== 'undefined') {
    window.EE_CAD_REPORTS = window.EE_CAD_REPORTS || {};
    window.EE_CAD_REPORTS[n] = root.userData.cadDetailReport;
    window.EE_CAD_ROOTS = window.EE_CAD_ROOTS || {};
    window.EE_CAD_ROOTS[n] = root;
  }
  return root;
}

export const CAD_DETAIL_VERSION = 'v3.6';
