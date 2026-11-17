// Everyday Engineering — v3.8 robotics visual/detail layer.
//
// The v3.6 CAD-detail layer enriched the 50 original models with generic
// engineering recipes. The robotics collection was built later with its own
// part library (rob-parts.js), so it was not passed through that wrapper.
// v3.8 closes the gap with a robotics-specific vocabulary: cable dress packs,
// joint bolt collars, vent grilles, panel seams, hazard stripes, tread plates,
// waterline stripes, stern fins, landing skids, sensor glints, beacons,
// antennas, foot pads, solar ribs and radiator fins.
//
// Same contract as cad-detail.js: the wrapper in index.js calls
// enhanceRobot() AFTER a robotics factory has built its root but BEFORE
// SceneMount collects pickables / registers home transforms. Detail is added
// as untagged, marked children of existing tagged parts — part ids, pickable
// counts and disassembly plans are unchanged (?nocad=1 also disables this
// layer for before/after evidence).
//
// Every recipe measures the part's world bounding box and converts it into
// the part's local space, so placement never depends on hardcoded offsets.

import { THREE, mat, box, cyl, sph, torus, tube } from '../core/toolkit.js';
import { RC } from './rob-parts.js';

/* --------------------------------------------------------------- helpers */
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
function dm(color, opts = {}) {
  return mat(color, { metalness: 0.4, roughness: 0.5, ...opts });
}
function escapeRegExp(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function matchPart(id, pattern) {
  if (pattern === '*' || pattern === '@root') return true;
  if (String(pattern).includes('*')) {
    const re = new RegExp('^' + String(pattern).split('*').map(escapeRegExp).join('.*') + '$');
    return re.test(String(id));
  }
  return String(id) === String(pattern);
}

/** The part's world bounding box expressed in the part's own local space. */
function boundsOf(o) {
  o.updateWorldMatrix(true, false);
  const world = new THREE.Box3().setFromObject(o);
  if (world.isEmpty()) return null;
  const local = new THREE.Box3();
  const v = new THREE.Vector3();
  [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1]]
    .forEach(([x, y, z]) => {
      v.set(
        x ? world.max.x : world.min.x,
        y ? world.max.y : world.min.y,
        z ? world.max.z : world.min.z
      );
      o.worldToLocal(v);
      local.expandByPoint(v);
    });
  if (local.max.x - local.min.x < 1e-5) { local.max.x += 0.005; local.min.x -= 0.005; }
  if (local.max.y - local.min.y < 1e-5) { local.max.y += 0.005; local.min.y -= 0.005; }
  if (local.max.z - local.min.z < 1e-5) { local.max.z += 0.005; local.min.z -= 0.005; }
  return local;
}

/* ---------------------------------------------------------------- recipes */

/** Ring of hex bolts around the part's base (pedestals, joint housings). */
function boltCollar(o, opts = {}) {
  const b = boundsOf(o);
  const n = opts.n || 8;
  const size = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
  if (size < 0.05 || size > 3.2) return null;
  const r = size * 0.42;
  const br = Math.min(0.022, size * 0.05);
  const g = detailGroup();
  const m = dm(RC.steelDark, { metalness: 0.55, roughness: 0.4 });
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const bolt = cyl(br, br * 0.8, br * 1.4, m, Math.cos(a) * r, b.min.y + br * 0.7, Math.sin(a) * r, { segments: 6 });
    bolt.rotation.y = a;
    g.add(bolt);
  }
  const ring = torus(r * 0.92, br * 0.32, dm(RC.steel), 0, b.min.y + br * 0.5, 0, { segments: 24 });
  ring.rotation.x = Math.PI / 2;
  g.add(ring);
  return g;
}

/** Vent grille on the largest vertical face (controllers, battery packs). */
function ventSlats(o, opts = {}) {
  const b = boundsOf(o);
  const w = b.max.x - b.min.x, d = b.max.z - b.min.z, h = b.max.y - b.min.y;
  if (h < 0.04 || d < 0.02) return null;
  const n = opts.n || 5;
  const gw = Math.min(w * 0.62, d * 1.6);
  const gh = h * 0.4;
  const g = detailGroup();
  const m = dm(0x1e2622, { roughness: 0.7 });
  const zFace = b.max.z + 0.004;
  for (let i = 0; i < n; i++) {
    g.add(box(gw, gh / (n * 2.4), 0.006, m, (b.min.x + b.max.x) / 2, b.max.y - gh * 0.7 + (i / (n - 1 || 1)) * gh, zFace));
  }
  const frame = box(gw * 1.12, gh * 1.35, 0.005, dm(RC.aluDark), (b.min.x + b.max.x) / 2, b.max.y - gh * 0.7, zFace - 0.004);
  g.add(frame);
  return g;
}

/** Thin panel seams across the housing (hulls, shells, modules). */
function panelSeam(o, opts = {}) {
  const b = boundsOf(o);
  const w = b.max.x - b.min.x, h = b.max.y - b.min.y, d = b.max.z - b.min.z;
  if (h < 0.05) return null;
  const g = detailGroup();
  const m = dm(0x39463f, { roughness: 0.6 });
  const lines = opts.lines || 2;
  for (let i = 1; i <= lines; i++) {
    const y = b.min.y + (h * i) / (lines + 1);
    g.add(box(w * (opts.span || 0.96), 0.0045, d + 0.006, m, (b.min.x + b.max.x) / 2, y, (b.min.z + b.max.z) / 2));
  }
  return g;
}

/** Small emissive status lamp on a corner (sensors, boards, packs). */
function statusLED(o, opts = {}) {
  const b = boundsOf(o);
  const size = Math.max(b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z);
  if (size < 0.03 || size > 1.6) return null;
  const g = detailGroup();
  const r = Math.min(0.014, size * 0.08);
  const dome = sph(r, mat(opts.color || RC.lime, { emissive: opts.color || RC.lime, emissiveIntensity: 0.9, roughness: 0.3 }),
    b.max.x - r * 2.4, b.max.y + r * 0.5, b.max.z - r * 2.4, { segments: 10 });
  g.add(dome);
  g.add(cyl(r * 1.2, r * 1.4, r * 0.8, dm(0x1e2622), b.max.x - r * 2.4, b.max.y + r * 0.2, b.max.z - r * 2.4, { segments: 10 }));
  return g;
}

/** Alternating hazard stripes along a front edge (floors, rails, guards). */
function hazardStripe(o, opts = {}) {
  const b = boundsOf(o);
  const w = b.max.x - b.min.x;
  if (w < 0.3) return null;
  const step = opts.step || 0.12;
  const g = detailGroup();
  const z = opts.z != null ? opts.z : b.max.z + 0.006;
  const y = opts.y != null ? opts.y : b.min.y + 0.004;
  const sw = Math.min(0.06, w * 0.06);
  const count = Math.floor(w / step);
  for (let i = 0; i <= count; i++) {
    const x = b.min.x + step * i + step / 2;
    g.add(box(step * 0.55, 0.003, 0.02, i % 2 ? dm(0x1d221f) : dm(RC.amber, { roughness: 0.6 }), x, y + 0.002, z));
  }
  return g;
}

/** Raised tread strips on a horizontal top face (carts, chassis, fixtures). */
function treadPlate(o, opts = {}) {
  const b = boundsOf(o);
  const w = b.max.x - b.min.x, d = b.max.z - b.min.z, h = b.max.y - b.min.y;
  if (w < 0.12 || d < 0.06 || h < 0.02) return null;
  const g = detailGroup();
  const m = dm(RC.steel, { metalness: 0.5, roughness: 0.45 });
  const n = Math.max(2, Math.round(w / 0.045));
  const y = b.max.y + 0.0035;
  for (let i = 0; i <= n; i++) {
    const x = b.min.x + (w * i) / n;
    g.add(box(0.008, 0.006, d * 0.9, m, x, y, (b.min.z + b.max.z) / 2));
  }
  return g;
}

/** Dress-pack cable following a limb's local length (arms, tool tethers). */
function cableDress(o, opts = {}) {
  const b = boundsOf(o);
  const h = b.max.y - b.min.y, w = b.max.x - b.min.x, d = b.max.z - b.min.z;
  if (h < 0.12 || h < Math.max(w, d)) return null;
  const sag = opts.sag != null ? opts.sag : Math.min(0.06, h * 0.18);
  const xEdge = b.min.x + (b.max.x - b.min.x) * 0.18;
  const zEdge = b.max.z + 0.012;
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(xEdge, b.max.y - h * 0.08, zEdge),
    new THREE.Vector3(xEdge - sag * 0.4, b.min.y + h * 0.62, zEdge + sag * 0.5),
    new THREE.Vector3(xEdge - sag * 0.7, b.min.y + h * 0.14, zEdge - sag * 0.2)
  ]);
  const geo = new THREE.TubeGeometry(curve, 16, Math.min(0.012, h * 0.05), 7, false);
  const g = detailGroup();
  const line = new THREE.Mesh(geo, dm(0x2a2f2c, { roughness: 0.75 }));
  line.castShadow = true;
  g.add(line);
  /* p-clips anchoring the cable */
  [0.12, 0.5, 0.88].forEach((f) => {
    const p = curve.getPoint(f);
    g.add(torus(0.016, 0.004, dm(0x333a36), 0, 0, 0, { segments: 10 }));
    const t = g.children[g.children.length - 1];
    t.position.copy(p).add(new THREE.Vector3(0.014, 0, -0.004));
    t.rotation.z = Math.PI / 2.4;
  });
  return g;
}

/** Rubber foot pads at the bottom corners (legs, walkers). */
function footPads(o, opts = {}) {
  const b = boundsOf(o);
  const w = b.max.x - b.min.x, d = b.max.z - b.min.z, h = b.max.y - b.min.y;
  if (h < 0.06 || h < Math.max(w, d)) return null;
  const g = detailGroup();
  const m = dm(0x181d1a, { roughness: 0.9 });
  const r = Math.min(0.02, w * 0.4);
  [[b.min.x + r, b.min.z + r], [b.max.x - r, b.min.z + r], [b.min.x + r, b.max.z - r], [b.max.x - r, b.max.z - r]]
    .forEach(([x, z]) => g.add(cyl(r, r * 1.25, 0.012, m, x, b.min.y + 0.006, z, { segments: 10 })));
  return g;
}

/** Painted waterline band around a hull at a fractional height. */
function waterlineStripe(o, opts = {}) {
  const b = boundsOf(o);
  const w = b.max.x - b.min.x, h = b.max.y - b.min.y, d = b.max.z - b.min.z;
  if (w < 0.25) return null;
  const y = b.min.y + h * (opts.frac != null ? opts.frac : 0.42);
  const g = detailGroup();
  g.add(box(w * 1.02, Math.max(0.012, h * 0.05), d * 1.02, dm(opts.color || RC.orange, { roughness: 0.5 }),
    (b.min.x + b.max.x) / 2, y, (b.min.z + b.max.z) / 2));
  return g;
}

/** Stern fins: rudder above, dive planes either side, at the tail end. */
function tailFins(o, opts = {}) {
  const b = boundsOf(o);
  const w = b.max.x - b.min.x, h = b.max.y - b.min.y, d = b.max.z - b.min.z;
  if (w < 0.2 || h < 0.08) return null;
  const g = detailGroup();
  const m = dm(RC.aluDark, { metalness: 0.45, roughness: 0.45 });
  const xTail = opts.bowMinusX ? b.max.x : b.min.x;
  const finLen = Math.min(0.09, w * 0.16);
  const dir = opts.bowMinusX ? 1 : -1;
  const yMid = (b.min.y + b.max.y) / 2;
  const zMid = (b.min.z + b.max.z) / 2;
  g.add(box(finLen, 0.012, 0.004, m, xTail + (dir * finLen) / 2, yMid + h * 0.5, zMid));
  g.add(box(finLen, 0.004, 0.012, m, xTail + (dir * finLen) / 2, yMid + h * 0.18, zMid - d * 0.5));
  g.add(box(finLen, 0.004, 0.012, m, xTail + (dir * finLen) / 2, yMid + h * 0.18, zMid + d * 0.5));
  return g;
}

/** Landing skids under an airframe. */
function skids(o, opts = {}) {
  const b = boundsOf(o);
  const w = b.max.x - b.min.x, d = b.max.z - b.min.z, h = b.max.y - b.min.y;
  if (w < 0.15 || d < 0.15) return null;
  const g = detailGroup();
  const m = dm(RC.carbon, { roughness: 0.5 });
  const y = b.min.y - 0.02;
  [-1, 1].forEach((s) => {
    g.add(box(w * 0.7, 0.008, 0.01, m, (b.min.x + b.max.x) / 2, y, (b.min.z + b.max.z) / 2 + s * d * 0.42));
    [-1, 1].forEach((s2) => {
      g.add(box(0.01, 0.028, 0.008, m,
        (b.min.x + b.max.x) / 2 + s2 * w * 0.3, y + 0.018, (b.min.z + b.max.z) / 2 + s * d * 0.42));
    });
  });
  return g;
}

/** Lens glint on the +z face (cameras, lidars, sensors). */
function sensorGlint(o, opts = {}) {
  const b = boundsOf(o);
  const size = Math.max(b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z);
  if (size < 0.04 || size > 1.4) return null;
  const g = detailGroup();
  const r = Math.min(0.02, size * 0.16);
  g.add(cyl(r, r, 0.008, mat(0x101b1c, { metalness: 0.1, roughness: 0.15 }),
    (b.min.x + b.max.x) / 2, (b.min.y + b.max.y) / 2, b.max.z + 0.004, { segments: 14 }));
  g.add(cyl(r * 0.45, r * 0.45, 0.01, mat(0x9fd8d2, { emissive: 0x2c5a58, emissiveIntensity: 0.5, roughness: 0.1 }),
    (b.min.x + b.max.x) / 2, (b.min.y + b.max.y) / 2, b.max.z + 0.008, { segments: 12 }));
  return g;
}

/** Amber beacon dome on the top centre (couriers, coverage robots). */
function beaconDome(o, opts = {}) {
  const b = boundsOf(o);
  const w = b.max.x - b.min.x, h = b.max.y - b.min.y, d = b.max.z - b.min.z;
  if (w < 0.1 || h < 0.05) return null;
  const g = detailGroup();
  const r = Math.min(0.028, w * 0.14);
  g.add(cyl(r * 0.7, r * 0.9, r * 0.8, dm(0x1e2622), (b.min.x + b.max.x) / 2, b.max.y + r * 0.4, (b.min.z + b.max.z) / 2, { segments: 12 }));
  g.add(sph(r * 0.7, mat(RC.amber, { emissive: RC.amber, emissiveIntensity: 0.85, roughness: 0.3 }),
    (b.min.x + b.max.x) / 2, b.max.y + r * 1.05, (b.min.z + b.max.z) / 2, { segments: 14 }));
  return g;
}

/** Thin whip antenna at the top rear corner. */
function antennaWhip(o, opts = {}) {
  const b = boundsOf(o);
  const w = b.max.x - b.min.x, h = b.max.y - b.min.y;
  if (w < 0.08 || h < 0.05) return null;
  const g = detailGroup();
  const len = Math.min(0.3, h * 1.6);
  const x = b.min.x + w * 0.12;
  const z = b.min.z + (b.max.z - b.min.z) * 0.12;
  g.add(cyl(0.004, 0.006, len, dm(RC.steelDark), x, b.max.y + len / 2, z, { segments: 6 }));
  g.add(sph(0.008, dm(RC.orange), x, b.max.y + len + 0.004, z, { segments: 8 }));
  return g;
}

/** Raised ribs across a solar panel face. */
function panelRibs(o, opts = {}) {
  const b = boundsOf(o);
  const w = b.max.x - b.min.x, d = b.max.z - b.min.z, h = b.max.y - b.min.y;
  if (w < 0.2 || d < 0.1) return null;
  const g = detailGroup();
  const m = dm(RC.alu, { metalness: 0.5, roughness: 0.4 });
  const n = opts.n || 4;
  for (let i = 0; i <= n; i++) {
    const x = b.min.x + (w * i) / n;
    g.add(box(0.006, h * 1.15, d * 1.02, m, x, (b.min.y + b.max.y) / 2, (b.min.z + b.max.z) / 2));
  }
  return g;
}

/** Fin stack on a hot component (motors, drivers). */
function radiatorFins(o, opts = {}) {
  const b = boundsOf(o);
  const w = b.max.x - b.min.x, h = b.max.y - b.min.y, d = b.max.z - b.min.z;
  if (w < 0.05 || h < 0.03) return null;
  const g = detailGroup();
  const m = dm(RC.aluDark, { metalness: 0.55, roughness: 0.4 });
  const n = opts.n || 5;
  for (let i = 0; i < n; i++) {
    const z = b.min.z + (d * (i + 0.5)) / n;
    g.add(box(w * 0.8, h * 1.25, 0.0035, m, (b.min.x + b.max.x) / 2, (b.min.y + b.max.y) / 2, z));
  }
  return g;
}

/* ------------------------------------------------------------ model rules */
const MODEL_RULES = {
  201: { rules: [['pedestal', 'boltCollar'], ['workpiece', 'statusLED'], ['wrist', 'statusLED'], ['bench', 'panelSeam', { lines: 1 }]] },
  202: { rules: [['base-module', 'boltCollar'], ['torso-module', 'panelSeam'], ['arm-module', 'cableDress'], ['sensor-module', 'sensorGlint'], ['cell-module', 'ventSlats'], ['hand-module', 'statusLED']] },
  203: { rules: [['joint-base', 'boltCollar', { n: 10 }], ['joint-shoulder', 'boltCollar', { n: 6 }], ['joint-elbow', 'boltCollar', { n: 6 }], ['axes', 'statusLED']] },
  204: { rules: [['chassis', 'panelSeam', { lines: 1 }], ['chassis', 'treadPlate'], ['lidar', 'sensorGlint'], ['lidar', 'statusLED'], ['camera', 'sensorGlint'], ['ultrasonic', 'sensorGlint'], ['imu', 'statusLED', { color: RC.skyDeep || 0x2c5a58 }]] },
  205: { rules: [['cart', 'treadPlate'], ['controller', 'ventSlats'], ['controller', 'radiatorFins'], ['sensor', 'sensorGlint']] },
  206: { rules: [['robot', 'beaconDome'], ['robot', 'panelSeam', { lines: 1 }], ['goal', 'statusLED', { color: RC.lime }]] },
  207: { rules: [['body', 'panelSeam', { lines: 1 }], ['body', 'ventSlats'], ['battery', 'statusLED', { color: RC.amber }], ['legs', 'footPads']] },
  208: { rules: [['battery', 'panelSeam', { lines: 1 }], ['battery', 'ventSlats'], ['motor', 'radiatorFins'], ['resistor', 'statusLED'], ['led', 'sensorGlint']] },
  209: { rules: [['chassis', 'treadPlate'], ['chassis', 'panelSeam', { lines: 1 }], ['battery', 'ventSlats'], ['battery', 'statusLED', { color: RC.amber }]] },
  210: { rules: [['robot', 'beaconDome'], ['robot', 'panelSeam', { lines: 1 }], ['bin', 'panelSeam', { lines: 1 }], ['bin', 'ventSlats']] },
  211: { rules: [['pedestal', 'boltCollar', { n: 10 }], ['axis-1', 'boltCollar', { n: 6 }], ['axis-2', 'boltCollar', { n: 6 }], ['axis-3', 'boltCollar', { n: 6 }], ['axis-4', 'boltCollar', { n: 6 }], ['fixture', 'treadPlate']] },
  212: { rules: [['column', 'panelSeam'], ['shoulder', 'boltCollar', { n: 6 }], ['desk', 'hazardStripe'], ['taught', 'statusLED']] },
  213: { rules: [['courier', 'beaconDome'], ['courier', 'antennaWhip'], ['courier', 'panelSeam', { lines: 1 }]] },
  214: { rules: [['car', 'panelSeam', { lines: 1 }], ['car', 'treadPlate'], ['sensor-cone', 'sensorGlint']] },
  215: { rules: [['airframe', 'skids'], ['airframe', 'statusLED', { color: RC.red }], ['airframe', 'panelSeam', { lines: 1 }]] },
  216: { rules: [['hull', 'panelSeam'], ['hull', 'waterlineStripe'], ['hull', 'tailFins', { bowMinusX: true }], ['ballast', 'ventSlats']] },
  217: { rules: [['rover', 'antennaWhip'], ['rover', 'panelSeam', { lines: 1 }], ['mast', 'sensorGlint'], ['station', 'ventSlats'], ['station', 'panelSeam', { lines: 1 }]] },
  218: { rules: [['torpedo', 'panelSeam'], ['torpedo', 'tailFins', { bowMinusX: true }], ['torpedo', 'ventSlats'], ['gyro', 'statusLED'], ['gyro', 'sensorGlint']] },
  219: { rules: [['body', 'panelSeam', { lines: 1 }], ['body', 'ventSlats'], ['leg', 'footPads']] },
  220: { rules: [['rules', 'ventSlats'], ['rules', 'panelSeam', { lines: 1 }], ['hazard', 'beaconDome']] },
  221: { rules: [['rover', 'antennaWhip'], ['rover', 'panelSeam', { lines: 1 }], ['panel', 'panelRibs'], ['battery', 'ventSlats'], ['charge', 'statusLED']] },
  222: { rules: [['neck', 'boltCollar', { n: 6 }], ['head', 'panelSeam', { lines: 1 }], ['eyes', 'sensorGlint']] },
  223: { rules: [['figure', 'panelSeam', { lines: 1 }], ['figure', 'sensorGlint'], ['ledger-*', 'panelSeam', { lines: 1 }]] },
  224: { rules: [['make-*', 'panelSeam', { lines: 1 }], ['timeline', 'panelSeam', { lines: 1 }], ['cursor', 'statusLED']] }
};

/* ------------------------------------------------------------------ entry */
export function enhanceRobot(n, root, api) {
  if (!root || root.userData.robEnhanced) return root;
  root.updateWorldMatrix(true, true);
  const cfg = MODEL_RULES[n];
  if (!cfg) return root;
  const tagged = [];
  root.traverse((o) => {
    if (o.userData && o.userData.pick && !o.userData.cadDetail) tagged.push(o);
  });
  const applied = [];
  (cfg.rules || []).forEach(([match, recipe, opts]) => {
    tagged.forEach((o) => {
      if (!matchPart(o.userData.pick.id, match)) return;
      const fn = RECIPES[recipe];
      if (!fn) return;
      const detail = fn(o, opts || {});
      if (!detail) return;
      o.add(mark(detail));
      applied.push(o.userData.pick.id + ':' + recipe);
    });
  });
  root.userData.robEnhanced = true;
  root.userData.robDetailApplied = applied;
  return root;
}

const RECIPES = {
  boltCollar, ventSlats, panelSeam, statusLED, hazardStripe, treadPlate,
  cableDress, footPads, waterlineStripe, tailFins, skids, sensorGlint,
  beaconDome, antennaWhip, panelRibs, radiatorFins
};
