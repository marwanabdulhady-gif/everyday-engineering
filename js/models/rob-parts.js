// Everyday Engineering — TTC Robotics lab: shared part library (v4.0)
//
// Twenty-four robotics lectures need twenty-four *machines*, not twenty-four
// posters. This module holds the reusable vocabulary every one of them is
// built from: extrusion frames, servo cans and horns, harmonic-drive joints,
// wheels, lids, sensors, PCBs, batteries, propellers, thrusters, grippers —
// plus the small instrumentation the live simulators need (traces, charts,
// bar meters, dynamic read-outs).
//
// Two contracts matter:
//   1. `part()` tags a group with userData.pick so the HUD chips, story mode,
//      quiz and exploded view all work exactly as they do on the other 50.
//   2. `animate()` attaches userData.update, which SceneMount calls every
//      frame with (dt, t). That is how each lecture's simulator integrates
//      its own state — no global ticker, no shared clock, and pausing the
//      scene pauses the simulation.
import {
  THREE, PALETTE, mat, glowMat, lineMat, mesh, box, cyl, sph, torus, cone,
  plane, group, label, arrow, dashed, tube, at, rot, clamp, lerp, damp
} from '../core/toolkit.js';

/* Material chrome for a robot lab rather than a museum: cool anodised
   aluminium, dark carbon, one warm accent, and instrument green for anything
   that is measuring something. */
export const RC = {
  alu: 0xb9c1c4,
  aluMid: 0x9aa4a8,
  aluDark: 0x778287,
  carbon: 0x32383b,
  carbonDeep: 0x22282b,
  rubber: 0x23272a,
  orange: 0xe96b42,
  amber: 0xf0a83c,
  steel: 0x8fa0a3,
  steelDark: 0x5c6d70,
  brass: 0xc9a273,
  copper: 0xb8734a,
  pcb: 0x2f6b4f,
  pcbDark: 0x24523c,
  glass: 0xd8e6e4,
  white: 0xeceee9,
  cream: 0xf6f5ec,
  ink: 0x25322b,
  red: 0xd0453b,
  blue: 0x4a7fa5,
  sky: 0x7fa6b5,
  green: 0x6f9e57,
  lime: 0x9fc46b,
  glow: 0xffd27f,
  water: 0x6f9fb5,
  sand: 0xe6dfc9
};

const dm = (color, opts = {}) => mat(color, { metalness: 0.55, roughness: 0.42, ...opts });
const rm = (color, opts = {}) => mat(color, { metalness: 0.1, roughness: 0.72, ...opts });

/* --------------------------------------------------------------- contracts */

/** Tag an object as a selectable, named part. */
export function part(obj, id, title, text) {
  if (!obj) return obj;
  obj.userData.pick = { id, title, text };
  return obj;
}

/** Tag a part and mount it on `root` only when it is not already parented.
    Models build hierarchies (arm chains, robot bodies) and then tag the pieces;
    calling `root.add()` on a nested group would silently re-parent it out of the
    chain, so every factory uses this instead. */
export function tag(root, obj, id, title, text) {
  part(obj, id, title, text);
  if (obj && !obj.parent && root) root.add(obj);
  return obj;
}

/** Register a per-frame update on any object (SceneMount calls it each tick). */
export function animate(obj, fn) {
  if (obj) obj.userData.update = fn;
  return obj;
}

/** Metres per second of simulated time, scaled by an optional speed slider. */
export function simState(initial = {}) {
  return { t: 0, speed: 1, ...initial };
}

/* ------------------------------------------------------------------ frames */
/** 20×20 style T-slot extrusion along X. */
export function extrusion(len, size = 0.075, color = RC.alu) {
  const g = new THREE.Group();
  const body = mesh(new THREE.BoxGeometry(len, size, size), dm(color), {});
  body.castShadow = true;
  g.add(body);
  const slot = size * 0.24;
  [-1, 1].forEach((s) => {
    g.add(box(len * 0.98, slot, slot, rm(RC.carbonDeep), 0, 0, s * size * 0.5 - s * slot * 0.1));
  });
  return g;
}

/** Lightening-hole plate: a slab with a ring of real holes punched by hand. */
export function plate(w, d, t = 0.03, color = RC.alu, holes = 0) {
  const g = new THREE.Group();
  const body = mesh(new THREE.BoxGeometry(w, t, d), dm(color), {});
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);
  for (let i = 0; i < holes; i++) {
    const a = (i / holes) * Math.PI * 2;
    const hole = cyl(t * 0.36, t * 0.36, t * 1.6, RC.carbonDeep, Math.cos(a) * w * 0.3, 0, Math.sin(a) * d * 0.3, { segments: 12 });
    g.add(hole);
  }
  return g;
}

/** Hex bolt circle, real geometry so close-ups hold up. */
export function boltRing(r, n, color = RC.steelDark, geometry = 'hex') {
  const g = new THREE.Group();
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (geometry === 'hex') {
      g.add(cyl(0.016, 0.016, 0.016, color, x, 0, z, { segments: 6 }));
    } else {
      g.add(sph(0.014, color, x, 0, z, { segments: 8 }));
    }
  }
  return g;
}

/* ------------------------------------------------------------------ joints */
/** Servo can with mounting ears, output shaft and a horn. */
export function servo(w = 0.14, h = 0.2, d = 0.09, color = RC.carbonDeep) {
  const g = new THREE.Group();
  g.add(box(w, h, d, dm(color)));
  g.add(box(w * 1.5, h * 0.12, d * 0.9, dm(RC.aluDark), 0, -h * 0.5, 0));
  const shaft = cyl(0.022, 0.022, 0.05, dm(RC.steel), 0, h * 0.5 + 0.02, 0, { segments: 16 });
  g.add(shaft);
  const horn = box(w * 0.86, 0.012, 0.022, rm(RC.orange), 0, h * 0.5 + 0.05, 0);
  g.add(horn);
  g.add(cyl(0.008, 0.008, 0.012, dm(RC.steelDark), w * 0.34, h * 0.5 + 0.058, 0, { segments: 8 }));
  g.add(cyl(0.008, 0.008, 0.012, dm(RC.steelDark), -w * 0.34, h * 0.5 + 0.058, 0, { segments: 8 }));
  return g;
}

/** Revolute joint housing: bearing boss, bolt ring, two end caps. */
export function jointHousing(r = 0.1, w = 0.16) {
  const g = new THREE.Group();
  const body = cyl(r, r, w, dm(RC.alu), 0, 0, 0, { segments: 28 });
  body.rotation.z = Math.PI / 2;
  g.add(body);
  [-1, 1].forEach((s) => {
    const cap = cyl(r * 0.94, r * 0.94, 0.012, dm(RC.carbon), s * (w * 0.5 + 0.006), 0, 0, { segments: 24 });
    cap.rotation.z = Math.PI / 2;
    g.add(cap);
    const bolts = boltRing(r * 0.7, 6, RC.steelDark);
    bolts.rotation.z = Math.PI / 2;
    bolts.position.x = s * (w * 0.5 + 0.02);
    g.add(bolts);
  });
  return g;
}

/** Carbon link with machined end caps. */
export function link(len, r = 0.038, color = RC.carbon) {
  const g = new THREE.Group();
  const body = cyl(r, r, len, dm(color, { roughness: 0.5 }), 0, len * 0.5, 0, { segments: 20 });
  g.add(body);
  g.add(cyl(r * 1.16, r * 1.16, len * 0.06, dm(RC.alu), 0, len * 0.03, 0, { segments: 20 }));
  g.add(cyl(r * 1.16, r * 1.16, len * 0.06, dm(RC.alu), 0, len * 0.97, 0, { segments: 20 }));
  return g;
}

/** Parallel-jaw gripper with a rack-driven slide. */
export function gripper(open = 0.5, color = RC.alu) {
  const g = new THREE.Group();
  g.add(box(0.11, 0.06, 0.13, dm(color)));
  const fingers = new THREE.Group();
  [-1, 1].forEach((s) => {
    const f = box(0.018, 0.09, 0.06, dm(RC.steel), 0, 0, 0);
    f.position.x = s * (0.028 + open * 0.045);
    f.userData.side = s;
    fingers.add(f);
    g.add(box(0.02, 0.02, 0.05, rm(RC.orange), s * 0.03, -0.02, 0));
  });
  g.userData.fingers = fingers;
  g.add(fingers);
  return g;
}

/** Rotate the fingers of a gripper built above. */
export function setGrip(g, open) {
  const f = g.userData && g.userData.fingers;
  if (!f) return;
  f.children.forEach((m) => { m.position.x = m.userData.side * (0.028 + clamp(open, 0, 1) * 0.045); });
}

/* ---------------------------------------------------------------- mobility */
export function wheel(r = 0.14, w = 0.07, opts = {}) {
  const g = new THREE.Group();
  const tyre = torus(r * 0.86, r * 0.16, opts.color ?? RC.rubber, 0, 0, 0, { segments: 34, roughness: 0.92, metalness: 0.02 });
  tyre.rotation.y = Math.PI / 2;
  g.add(tyre);
  const rim = cyl(r * 0.82, r * 0.82, w * 0.7, dm(opts.rim ?? RC.alu), 0, 0, 0, { segments: 26 });
  rim.rotation.z = Math.PI / 2;
  g.add(rim);
  for (let i = 0; i < (opts.spokes ?? 6); i++) {
    const a = (i / (opts.spokes ?? 6)) * Math.PI * 2;
    const spoke = box(0.012, r * 1.5, 0.02, dm(RC.aluDark), 0, 0, 0);
    spoke.rotation.x = a;
    g.add(spoke);
  }
  const hub = cyl(0.028, 0.028, w, dm(RC.steelDark), 0, 0, 0, { segments: 14 });
  hub.rotation.z = Math.PI / 2;
  g.add(hub);
  return g;
}

/** Mecanum-style roller drum, for the omnidirectional lecture. */
export function mecanumWheel(r = 0.13, w = 0.08) {
  const g = wheel(r, w);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const roller = cyl(0.02, 0.02, w * 0.8, dm(RC.orange), Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82, 0, { segments: 10 });
    roller.rotation.z = a + Math.PI / 2;
    g.add(roller);
  }
  return g;
}

export function caster(r = 0.05) {
  const g = new THREE.Group();
  g.add(sph(r, rm(RC.steel), 0, r, 0, { segments: 16 }));
  g.add(cyl(0.014, 0.014, r * 1.6, dm(RC.steelDark), 0, r * 1.7, 0, { segments: 8 }));
  return g;
}

/** Propeller: hub plus twisted blades, spinning is the caller's job. */
export function propeller(r = 0.3, blades = 2) {
  const g = new THREE.Group();
  g.add(cyl(0.028, 0.028, 0.03, dm(RC.steelDark), 0, 0, 0, { segments: 14 }));
  for (let i = 0; i < blades; i++) {
    const a = (i / blades) * Math.PI * 2;
    const blade = box(r, 0.006, r * 0.19, rm(RC.carbon, { roughness: 0.5 }), 0, 0, 0);
    blade.position.x = Math.cos(a) * r * 0.5;
    blade.position.z = Math.sin(a) * r * 0.5;
    blade.rotation.y = -a;
    blade.rotation.x = 0.16;
    g.add(blade);
  }
  return g;
}

export function thruster(r = 0.09, len = 0.26) {
  const g = new THREE.Group();
  const body = cyl(r, r, len, dm(RC.aluDark), 0, 0, 0, { segments: 22 });
  body.rotation.x = Math.PI / 2;
  g.add(body);
  const duct = torus(r * 0.86, r * 0.16, rm(RC.orange), 0, 0, len * 0.5, { segments: 22 });
  g.add(duct);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    g.add(box(0.006, r * 1.5, 0.01, dm(RC.steel), Math.cos(a) * r * 0.4, Math.sin(a) * r * 0.4, len * 0.5));
  }
  return g;
}

/* ----------------------------------------------------------------- sensors */
/** Camera: lens barrel + hood + status LED. */
export function cameraModule(s = 0.1) {
  const g = new THREE.Group();
  g.add(box(s, s * 0.8, s * 0.7, dm(RC.carbon)));
  const barrel = cyl(s * 0.26, s * 0.3, s * 0.34, dm(RC.steelDark), 0, 0, s * 0.42, { segments: 18 });
  barrel.rotation.x = Math.PI / 2;
  g.add(barrel);
  const lens = cyl(s * 0.22, s * 0.22, 0.012, mat(RC.glass, { metalness: 0.9, roughness: 0.12, emissive: 0x224455, emissiveIntensity: 0.5 }), 0, 0, s * 0.6, { segments: 18 });
  lens.rotation.x = Math.PI / 2;
  g.add(lens);
  g.add(sph(0.008, glowMat(RC.lime, 1.4), s * 0.3, s * 0.24, s * 0.3, { segments: 8 }));
  return g;
}

/** Spinning lidar puck; userData.spin is rotated by the caller. */
export function lidar(s = 1) {
  const g = new THREE.Group();
  g.add(cyl(0.11 * s, 0.115 * s, 0.06 * s, dm(RC.carbonDeep), 0, 0.03 * s, 0, { segments: 26 }));
  const cap = cyl(0.105 * s, 0.105 * s, 0.028 * s, mat(RC.glass, { metalness: 0.4, roughness: 0.2, opacity: 0.75 }), 0, 0.075 * s, 0, { segments: 26 });
  g.add(cap);
  const window = cyl(0.09 * s, 0.09 * s, 0.014 * s, glowMat(RC.sky, 0.8), 0, 0.062 * s, 0, { segments: 22 });
  window.rotation.z = 0;
  g.add(window);
  g.userData.spinner = window;
  return g;
}

export function ultrasonic(s = 1) {
  const g = new THREE.Group();
  [-1, 1].forEach((side) => {
    const can = cyl(0.032 * s, 0.032 * s, 0.045 * s, dm(RC.alu), side * 0.045 * s, 0, 0, { segments: 18 });
    can.rotation.x = Math.PI / 2;
    g.add(can);
    g.add(cyl(0.026 * s, 0.026 * s, 0.004, mat(RC.carbonDeep, { roughness: 0.9 }), side * 0.045 * s, 0, 0.024 * s, { segments: 16 }));
  });
  g.add(box(0.12 * s, 0.06 * s, 0.012 * s, dm(RC.pcb), 0, 0, 0));
  return g;
}

export function antenna(len = 0.3) {
  const g = new THREE.Group();
  g.add(cyl(0.006, 0.004, len, dm(RC.steelDark), 0, len * 0.5, 0, { segments: 8 }));
  g.add(sph(0.014, glowMat(RC.orange, 1.2), 0, len, 0, { segments: 10 }));
  return g;
}

/* --------------------------------------------------------------- power/IO */
export function pcb(w = 0.36, d = 0.24) {
  const g = new THREE.Group();
  g.add(box(w, 0.008, d, rm(RC.pcb, { roughness: 0.66 })));
  const chips = [[0.3, 0.32, 0.34], [0.62, 0.18, 0.2], [0.5, 0.62, 0.14]];
  chips.forEach(([fx, fz, s]) => {
    const c = box(w * s * 0.5, 0.014, d * s * 0.5, rm(RC.carbonDeep), (fx - 0.5) * w, 0.011, (fz - 0.5) * d);
    g.add(c);
    for (let i = 0; i < 4; i++) {
      g.add(box(w * 0.02, 0.004, d * 0.03, dm(RC.steel), (fx - 0.5) * w - w * s * 0.24, 0.003, (fz - 0.5) * d + (i - 1.5) * d * 0.06));
    }
  });
  for (let i = 0; i < 10; i++) {
    g.add(box(0.012, 0.014, 0.012, dm(RC.brass), -w * 0.42, 0.011, (i / 9 - 0.5) * d * 0.82));
  }
  g.add(cyl(0.03, 0.03, 0.012, dm(RC.steel), w * 0.2, 0.008, -d * 0.34, { segments: 16 }));
  return g;
}

export function battery(w = 0.28, h = 0.12, d = 0.18) {
  const g = new THREE.Group();
  g.add(box(w, h, d, rm(RC.blue, { roughness: 0.6 })));
  g.add(box(w * 0.92, h * 0.16, d * 0.9, rm(RC.white), 0, h * 0.28, 0));
  [-1, 1].forEach((s) => g.add(box(0.02, 0.02, 0.02, dm(RC.brass), s * w * 0.3, h * 0.5 + 0.01, 0)));
  return g;
}

export function solarPanel(w = 0.9, d = 0.6) {
  const g = new THREE.Group();
  g.add(box(w, 0.02, d, dm(RC.aluDark)));
  const cols = 6;
  const rows = 4;
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const cell = box(w / cols * 0.9, 0.008, d / rows * 0.9,
        mat(0x1d3a56, { metalness: 0.6, roughness: 0.25, emissive: 0x12283c, emissiveIntensity: 0.35 }),
        (i / (cols - 1) - 0.5) * w * 0.92, 0.014, (j / (rows - 1) - 0.5) * d * 0.9);
      g.add(cell);
    }
  }
  return g;
}

export function batteryMeter(w = 0.3, h = 1) {
  const g = new THREE.Group();
  g.add(box(w, 0.02, 0.02, dm(RC.steelDark), 0, 0, 0));
  const fill = box(w * 0.9, 0.012, 0.03, glowMat(RC.lime, 0.9), 0, 0.02, 0);
  g.add(fill);
  g.userData.set = (v) => {
    const k = clamp(v, 0, 1);
    fill.scale.x = Math.max(0.001, k);
    fill.position.x = -w * 0.45 + (w * 0.9 * k) * 0.5;
    fill.material = k > 0.5 ? glowMat(RC.lime, 0.9) : (k > 0.2 ? glowMat(RC.amber, 0.9) : glowMat(RC.red, 0.9));
  };
  g.scale.y = h;
  return g;
}

/* ------------------------------------------------------------ instruments */
/** Live strip chart: N samples, newest on the right, two optional traces. */
export function chart(w = 0.9, h = 0.36, samples = 90, colors = [RC.lime, RC.orange]) {
  const g = new THREE.Group();
  g.add(box(w, 0.012, h, rm(RC.carbonDeep, { roughness: 0.6 })));
  g.add(box(w, 0.02, 0.008, dm(RC.steelDark), 0, 0.006, h * 0.5));
  for (let i = 1; i < 4; i++) {
    g.add(box(w, 0.004, 0.004, dm(RC.steelDark, { opacity: 0.5 }), 0, 0.008, -h * 0.5 + (h * i) / 4));
  }
  const traces = colors.map((c) => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(samples * 3), 3));
    const line = new THREE.Line(geo, lineMat(c, 1));
    line.position.set(0, 0.012, 0);
    g.add(line);
    return { geo, data: new Array(samples).fill(0) };
  });
  g.userData.push = (values) => {
    values.forEach((v, ti) => {
      const tr = traces[ti];
      if (!tr) return;
      tr.data.shift();
      tr.data.push(clamp(v, -1, 1));
      const pos = tr.geo.attributes.position;
      for (let i = 0; i < samples; i++) {
        pos.setXYZ(i, -w * 0.5 + (i / (samples - 1)) * w, tr.data[i] * h * 0.46, 0);
      }
      pos.needsUpdate = true;
      tr.geo.computeBoundingSphere();
    });
  };
  return g;
}

/** Horizontal bar meter (payload, load, coverage). */
export function barMeter(w = 0.5, color = RC.orange) {
  const g = new THREE.Group();
  g.add(box(w, 0.02, 0.05, rm(RC.carbonDeep)));
  const fill = box(w * 0.02, 0.016, 0.03, glowMat(color, 0.9), -w * 0.5, 0.004, 0);
  g.add(fill);
  g.userData.set = (v) => {
    const k = clamp(v, 0, 1);
    fill.scale.x = Math.max(0.02, k);
    fill.position.x = -w * 0.5 + (w * k) * 0.5;
  };
  return g;
}

/** A reusable ground patch that records "cleaned" area (floor coverage demos). */
export function coveragePad(w = 3, d = 2.4, step = 0.3) {
  const g = new THREE.Group();
  const cols = Math.ceil(w / step);
  const rows = Math.ceil(d / step);
  const geo = new THREE.PlaneGeometry(step * 0.92, step * 0.92);
  const material = new THREE.MeshBasicMaterial({ color: RC.lime, transparent: true, opacity: 0 });
  const inst = new THREE.InstancedMesh(geo, material, cols * rows);
  inst.rotation.x = -Math.PI / 2;
  inst.position.y = 0.012;
  const m4 = new THREE.Matrix4();
  let n = 0;
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      m4.makeTranslation(-w / 2 + step * (i + 0.5), 0, -d / 2 + step * (j + 0.5));
      inst.setMatrixAt(n++, m4);
    }
  }
  inst.instanceMatrix.needsUpdate = true;
  g.add(inst);
  const painted = new Set();
  g.userData.mark = (x, z) => {
    const i = Math.floor((x + w / 2) / step);
    const j = Math.floor((z + d / 2) / step);
    if (i < 0 || j < 0 || i >= cols || j >= rows) return;
    painted.add(i * rows + j);
  };
  g.userData.progress = () => painted.size / (cols * rows);
  g.userData.colors = () => {
    const colors = new Float32Array(cols * rows * 3);
    for (let i = 0; i < cols * rows; i++) {
      const on = painted.has(i);
      colors[i * 3] = on ? 0.62 : 0.18;
      colors[i * 3 + 1] = on ? 0.78 : 0.22;
      colors[i * 3 + 2] = on ? 0.42 : 0.2;
    }
    return colors;
  };
  return g;
}

/** Rolling trail line of a moving point. */
export function trail(color = RC.orange, capacity = 260, opacity = 0.9) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(capacity * 3), 3));
  const line = new THREE.Line(geo, lineMat(color, opacity));
  line.frustumCulled = false;
  const pts = [];
  line.userData.push = (x, y, z) => {
    pts.push(new THREE.Vector3(x, y, z));
    if (pts.length > capacity) pts.shift();
    const pos = geo.attributes.position;
    for (let i = 0; i < capacity; i++) {
      const p = pts[Math.min(i, pts.length - 1)] || new THREE.Vector3();
      pos.setXYZ(i, p.x, p.y, p.z);
    }
    pos.needsUpdate = true;
  };
  line.userData.clear = () => { pts.length = 0; };
  return line;
}

/** Dynamic canvas label: cheap enough for a couple of live read-outs. */
export function readout(text = '', opts = {}) {
  const w = opts.width || 256;
  const hgt = opts.height || 64;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = hgt;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false }));
  sprite.scale.set(opts.scale || 0.52, (opts.scale || 0.52) * (hgt / w), 1);
  const state = { text: null };
  const draw = (value) => {
    ctx.clearRect(0, 0, w, hgt);
    ctx.fillStyle = opts.bg || 'rgba(20,24,22,0.82)';
    ctx.fillRect(0, 0, w, hgt);
    ctx.fillStyle = opts.fg || '#e9f0e6';
    ctx.font = `600 ${Math.round(hgt * 0.44)}px "Space Grotesk", system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(value, w / 2, hgt / 2);
    texture.needsUpdate = true;
  };
  draw(text);
  state.text = text;
  sprite.userData.set = (value) => {
    const v = String(value);
    if (v === state.text) return;
    state.text = v;
    draw(v);
  };
  sprite.userData.isReadout = true;
  return sprite;
}

/** A camera-facing ring used to mark a point of interest or a target. */
export function marker(color = RC.orange, r = 0.12) {
  const g = new THREE.Group();
  const ring = torus(r, 0.012, color, 0, 0, 0, { segments: 30 });
  g.add(ring);
  g.add(cyl(0.006, 0.006, r * 1.4, color, 0, 0, 0, { segments: 6 }));
  g.userData.ring = ring;
  return g;
}

/* ------------------------------------------------------------------ ground */
/** Lab floor: fine grid plus a lab-bench frame, sized to the machine. */
export function labFloor(w = 4, d = 3, color = 0xdfe3dc) {
  const g = new THREE.Group();
  const floor = mesh(new THREE.PlaneGeometry(w, d), mat(color, { roughness: 0.94, metalness: 0.02 }), {});
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.002;
  floor.receiveShadow = true;
  g.add(floor);
  const step = 0.25;
  const lineMatG = lineMat(0x9aa39c, 0.34);
  const pts = [];
  for (let x = -w / 2; x <= w / 2 + 1e-6; x += step) pts.push(new THREE.Vector3(x, 0.001, -d / 2), new THREE.Vector3(x, 0.001, d / 2));
  for (let z = -d / 2; z <= d / 2 + 1e-6; z += step) pts.push(new THREE.Vector3(-w / 2, 0.001, z), new THREE.Vector3(w / 2, 0.001, z));
  const grid = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), lineMatG);
  g.add(grid);
  return g;
}

/** Painted safety zone: two-tone boundary + diagonal hazard stripes. */
export function safetyZone(w = 2.4, d = 1.8, color = RC.amber) {
  const g = new THREE.Group();
  const outline = new THREE.LineSegments(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-w / 2, 0.006, -d / 2), new THREE.Vector3(w / 2, 0.006, -d / 2),
      new THREE.Vector3(w / 2, 0.006, d / 2), new THREE.Vector3(-w / 2, 0.006, d / 2)
    ]),
    lineMat(color, 0.9)
  );
  g.add(outline);
  const stripes = new THREE.Group();
  for (let i = -8; i <= 8; i++) {
    const s = box(0.5, 0.004, 0.05, mat(color, { opacity: 0.5, transparent: true }), i * 0.32, 0.004, d / 2);
    s.rotation.y = 0.6;
    stripes.add(s);
    const s2 = s.clone();
    s2.position.z = -d / 2;
    stripes.add(s2);
  }
  g.add(stripes);
  return g;
}

/* -------------------------------------------------------------- kinematics */
/** Draw a polyline that is rewritten in place (arm silhouettes, paths). */
export function polyline(points, color = RC.orange, opacity = 0.8) {
  const geo = new THREE.BufferGeometry().setFromPoints(points.map((p) => new THREE.Vector3(...p)));
  const line = new THREE.Line(geo, lineMat(color, opacity));
  line.userData.setPoints = (pts) => {
    const pos = geo.attributes.position;
    const n = Math.min(pts.length, pos.count);
    for (let i = 0; i < n; i++) pos.setXYZ(i, pts[i][0], pts[i][1], pts[i][2]);
    pos.needsUpdate = true;
    geo.computeBoundingSphere();
  };
  return line;
}

/** Star/asterisk of a joint axis, so a rotation is legible in a still image. */
export function axisMark(len = 0.16, color = RC.orange) {
  const g = new THREE.Group();
  g.add(cyl(0.006, 0.006, len, color, 0, 0, 0, { segments: 6 }).rotateZ(Math.PI / 2));
  g.add(torus(len * 0.4, 0.006, color, 0, 0, 0, { segments: 20 }).rotateY(Math.PI / 2));
  return g;
}

/* --------------------------------------------------------------- utilities */
export const TAU = Math.PI * 2;
export const deg = (d) => (d * Math.PI) / 180;

/** Two-link inverse kinematics in the XY plane (elbow-up or elbow-down). */
export function ik2(x, y, l1, l2, elbowUp = false) {
  const r = clamp(Math.hypot(x, y), 1e-4, l1 + l2 - 1e-4);
  const a = Math.atan2(y, x);
  const cosA = clamp((r * r + l1 * l1 - l2 * l2) / (2 * r * l1), -1, 1);
  const cosB = clamp((l1 * l1 + l2 * l2 - r * r) / (2 * l1 * l2), -1, 1);
  const q1 = a - (elbowUp ? -1 : 1) * Math.acos(cosA);
  const q2 = (elbowUp ? -1 : 1) * (Math.PI - Math.acos(cosB));
  return { q1, q2 };
}

/** Forward kinematics of a planar two-link arm, returns the elbow + tip. */
export function fk2(q1, q2, l1, l2) {
  const ex = Math.cos(q1) * l1;
  const ey = Math.sin(q1) * l1;
  return { elbow: [ex, ey], tip: [ex + Math.cos(q1 + q2) * l2, ey + Math.sin(q1 + q2) * l2] };
}

/** Deterministic pseudo-random in [0,1) — simulators must not flicker. */
export function rng(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
