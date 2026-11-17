// TTC Robotics — models 201–204
//   201  Robots at work: the collaborative cell
//   202  Analysis and synthesis: the anatomy of a robot
//   203  Joints and degrees of freedom
//   204  Sensors: how a robot asks questions
//
// Every factory follows the site contract: build({ add, pick, param }) returns
// a root Group, tags parts with userData.pick, registers one handler per slider
// and — new for this collection — attaches userData.update so the simulator
// integrates its own state inside SceneMount's frame loop.
import {
  THREE, PALETTE, mat, glowMat, lineMat, mesh, box, cyl, sph, torus, cone,
  plane, group, label, arrow, dashed, tube, at, rot, clamp, lerp, damp
} from '../core/toolkit.js';
import {
  RC, part, tag, animate, extrusion, plate, boltRing, servo, jointHousing, link,
  gripper, setGrip, wheel, caster, cameraModule, lidar, ultrasonic, antenna,
  pcb, battery, chart, barMeter, trail, readout, marker, labFloor, safetyZone,
  polyline, axisMark, TAU, deg, ik2, fk2, rng
} from './rob-parts.js';

const dm = (c, o = {}) => mat(c, { metalness: 0.55, roughness: 0.42, ...o });
const rm = (c, o = {}) => mat(c, { metalness: 0.1, roughness: 0.7, ...o });

/* Build a vertical link: a carbon tube plus two machined clevises. */
function limb(len, r = 0.05) {
  const g = new THREE.Group();
  const body = cyl(r, r * 1.06, len, dm(RC.carbon, { roughness: 0.5 }), 0, len * 0.5, 0, { segments: 22 });
  g.add(body);
  [-1, 1].forEach((s) => {
    const clevis = box(r * 2.5, len * 0.14, r * 2.2, dm(RC.alu), 0, len * 0.5 + s * len * 0.44, 0);
    g.add(clevis);
    g.add(cyl(r * 0.34, r * 0.34, r * 2.6, dm(RC.steel), 0, len * 0.5 + s * len * 0.44, 0, { segments: 14 }).rotateZ(Math.PI / 2));
  });
  /* cable channel down the outside of the link */
  g.add(cyl(r * 0.16, r * 0.16, len * 0.8, rm(RC.orange, { roughness: 0.8 }), r * 1.24, len * 0.5, 0, { segments: 8 }));
  return g;
}

/* =============================================================== 201 · CELL */
const CollabCell = {
  id: 'rob-201-collaborative-cell',
  palette: 'studio',
  zoom: 1.05,
  build({ pick, param }) {
    const root = new THREE.Group();
    root.add(labFloor(3.6, 2.8));

    const bench = new THREE.Group();
    bench.add(box(2.2, 0.09, 0.9, rm(0xcfc8b4, { roughness: 0.85 }), 0, 0.62, 0));
    [[-0.98, -0.36], [-0.98, 0.36], [0.98, -0.36], [0.98, 0.36]].forEach(([x, z]) => {
      bench.add(cyl(0.035, 0.035, 0.62, dm(RC.steelDark), x, 0.31, z, { segments: 12 }));
    });
    bench.add(box(2.24, 0.03, 0.94, rm(RC.sand, { roughness: 0.9 }), 0, 0.665, 0));
    tag(root, bench, 'bench', 'Assembly bench', 'A fixed work surface with a marked pick zone. Everything the robot and the person share happens on this plane, which is why the safety envelope is defined in 3D around it rather than around the robot base.');

    /* ------------------------------------------------------------- pedestal */
    const base = new THREE.Group();
    base.add(cyl(0.34, 0.38, 0.1, dm(RC.aluDark), 0, 0.05, 0, { segments: 34 }));
    base.add(cyl(0.2, 0.24, 0.34, dm(RC.alu), 0, 0.27, 0, { segments: 30 }));
    const collar = boltRing(0.28, 10, RC.steelDark);
    collar.position.y = 0.1;
    base.add(collar);
    base.add(box(0.12, 0.16, 0.1, glowMat(RC.lime, 0.5), 0, 0.2, 0.26));
    tag(root, base, 'pedestal', 'Pedestal and base', 'A bolted, cast base carries the whole arm and the reaction moments of every move. The green lamp is a live status light: run, reduced speed, or protective stop.');

    /* ------------------------------------------------------------ shoulder  */
    const yaw = new THREE.Group();
    yaw.position.y = 0.45;
    const yawHousing = jointHousing(0.115, 0.19);
    yawHousing.position.y = 0.02;
    yaw.add(yawHousing);
    tag(root, yaw, 'shoulder-yaw', 'Shoulder yaw', 'The first degree of freedom swings the whole arm around the vertical axis. Its harmonic drive has to accelerate the entire mass of the arm, so it is the joint most affected by a speed limit.');

    const pitch = new THREE.Group();
    pitch.position.y = 0.16;
    pitch.add(jointHousing(0.1, 0.17).rotateZ(Math.PI / 2));
    pitch.add(limb(0.62, 0.052).rotateZ(0));
    yaw.add(pitch);

    const upper = new THREE.Group();
    upper.position.y = 0.6;
    pitch.add(upper);
    tag(root, pitch, 'upper-arm', 'Upper arm', 'A carbon tube between two machined clevises. Low mass here pays twice: the shoulder has less to accelerate and a collision carries less energy, which is exactly what collaborative ratings buy.');
    tag(root, upper, 'elbow', 'Elbow joint', 'A second pitch axis, so the arm can fold. Two links in series give the classic planar two-link geometry: a reachable ring of positions with an elbow-up and an elbow-down solution for most points.');

    const fore = new THREE.Group();
    upper.add(fore);
    fore.add(limb(0.5, 0.045));
    const wrist = new THREE.Group();
    wrist.position.y = 0.5;
    fore.add(wrist);
    wrist.add(jointHousing(0.075, 0.13).rotateZ(Math.PI / 2));

    const hand = gripper(0.6);
    hand.position.y = 0.1;
    wrist.add(hand);
    tag(root, wrist, 'wrist', 'Wrist and gripper', 'The wrist adds a roll axis and a short pitch axis; the parallel jaw gripper adds the last degree of freedom. Fingers are the only part meant to touch the workpiece, and the only part with a force limit low enough to be safe near a hand.');

    /* -------------------------------------------------------- the workpiece */
    const work = new THREE.Group();
    const puck = cyl(0.075, 0.075, 0.075, dm(RC.brass, { metalness: 0.7, roughness: 0.32 }), 0, 0.037, 0, { segments: 22 });
    work.add(puck);
    work.add(torus(0.078, 0.006, dm(RC.orange), 0, 0.04, 0, { segments: 24 }).rotateX(Math.PI / 2));
    work.position.set(0.55, 0.68, 0.16);
    tag(root, work, 'workpiece', 'Workpiece', 'A brass bushing. It is the only object the arm is allowed to grip, and its position is what the pick-and-place cycle is actually solving for.');

    /* ------------------------------------------------------------- the human */
    const human = new THREE.Group();
    const torso = cyl(0.13, 0.16, 0.52, rm(0x4d5f6b, { roughness: 0.85 }), 0, 0.86, 0, { segments: 18 });
    human.add(torso);
    human.add(sph(0.115, rm(0xc9a88b, { roughness: 0.8 }), 0, 1.22, 0, { segments: 20 }));
    human.add(cyl(0.055, 0.06, 0.5, rm(0x39485a, { roughness: 0.9 }), -0.08, 0.3, 0, { segments: 12 }));
    human.add(cyl(0.055, 0.06, 0.5, rm(0x39485a, { roughness: 0.9 }), 0.08, 0.3, 0, { segments: 12 }));
    const arm1 = cyl(0.036, 0.04, 0.42, rm(0x4d5f6b, { roughness: 0.85 }), -0.19, 0.86, 0.02, { segments: 12 });
    arm1.rotation.z = 0.18;
    human.add(arm1);
    const arm2 = cyl(0.036, 0.04, 0.42, rm(0x4d5f6b, { roughness: 0.85 }), 0.19, 0.86, 0.02, { segments: 12 });
    arm2.rotation.z = -0.18;
    human.add(arm2);
    human.position.set(0.15, 0, -1.15);
    tag(root, human, 'operator', 'Human operator', 'The person the cell is designed around. In a collaborative application the robot must slow or stop before contact, which means the separation distance is a controlled variable, not a fixed fence.');

    /* ------------------------------------------------------ safety envelope */
    const zone = safetyZone(1.9, 1.5, RC.amber);
    zone.position.set(0.2, 0, 0.06);
    tag(root, zone, 'safety-zone', 'Safety envelope', 'Painted boundary plus a monitored stop radius. Outside it the arm may run at full speed; inside the warning band it must slow; inside the stop radius it holds position and releases torque.');

    /* -------------------------------------------------------- status light */
    const status = new THREE.Group();
    status.add(cyl(0.035, 0.045, 0.09, dm(RC.carbonDeep), 0, 0.045, 0, { segments: 12 }));
    const LAMPS = { run: glowMat(RC.lime, 1.6), slow: glowMat(RC.amber, 1.6), stop: glowMat(RC.red, 1.6) };
    const lamp = sph(0.045, LAMPS.run, 0, 0.11, 0, { segments: 16 });
    status.add(lamp);
    status.position.set(-0.86, 0.67, -0.34);
    tag(root, status, 'status-light', 'Status light', 'The only communication channel a bystander reads without training: green means the cell is in automatic mode, amber means reduced speed, red means protective stop.');

    /* --------------------------------------------------------- the sim state */
    const state = {
      speed: 1,          /* 0.05 … 1 multiplier on cycle rate */
      humanDist: 1.15,   /* metres from the cell centre */
      envelope: 0.9      /* stop radius, metres */
    };
    const read = readout('RUN · 100%', { scale: 0.5 });
    read.position.set(0.0, 1.55, 0.0);
    root.add(read);

    const telemetry = chart(0.62, 0.22, 70, [RC.lime, RC.orange, RC.skyDeep]);
    telemetry.position.set(-0.86, 0.78, -0.34);
    telemetry.rotation.y = -0.4;
    root.add(telemetry);

    let phase = 0;
    let wasHeld = false;
    let cycleSpeed = 1;
    let mode = 'RUN';
    let cycles = 0;

    param('speed', (v) => { state.speed = clamp(v, 0.05, 1); });
    param('human', (v) => { state.humanDist = clamp(v, 0.35, 2.2); });
    param('envelope', (v) => { state.envelope = clamp(v, 0.4, 1.6); });

    animate(root, (dt) => {
      /* --- collision-avoidance logic: distance decides the speed ceiling --- */
      const warn = state.envelope * 1.9;
      const d = state.humanDist;
      let ceiling = 1;
      if (d < state.envelope) ceiling = 0;
      else if (d < warn) ceiling = clamp((d - state.envelope) / (warn - state.envelope), 0, 1);
      mode = ceiling === 0 ? 'STOP' : (ceiling < 0.98 ? 'SLOW' : 'RUN');
      cycleSpeed = damp(cycleSpeed, ceiling * state.speed, 6, dt);

      phase += dt * 1.15 * Math.max(cycleSpeed, 0);

      /* --- a pick-and-place cycle expressed in joint space --- */
      const s = (Math.sin(phase) + 1) * 0.5;
      const reach = 0.35 + s * 0.55;
      yaw.rotation.y = lerp(-0.85, 0.62, Math.sin(phase * 0.5 + 0.6) * 0.5 + 0.5);
      pitch.rotation.x = lerp(-0.35, -1.15, s);
      upper.rotation.x = lerp(0.9, 0.35, s);
      wrist.rotation.x = lerp(-0.5, -0.15, s);
      setGrip(hand, 0.25 + s * 0.55);

      /* workpiece rides with the gripper while "held" (second half of cycle) */
      const held = s > 0.55;
      if (held !== wasHeld) {
        wasHeld = held;
        if (held) {
          hand.attach(work);
          work.position.set(0, 0.02, 0.02);
          work.rotation.set(0, 0, 0);
        } else {
          root.attach(work);
          work.position.set(0.55, 0.68, 0.16);
          work.rotation.set(0, 0, 0);
          cycles += 1;   /* one completed place = one cycle */
        }
      }

      /* --- operator walks in and out along the separation slider --- */
      human.position.z = -d;
      human.position.x = 0.15 + Math.sin(phase * 0.3) * 0.12;

      /* --- envelope follows the stop radius --- */
      zone.scale.set(state.envelope / 0.9, 1, state.envelope / 0.9);
      lamp.material = mode === 'STOP' ? LAMPS.stop : (mode === 'SLOW' ? LAMPS.slow : LAMPS.run);
      read.userData.set(mode + ' · ' + Math.round(cycleSpeed * 100) + '% · cycle ' + cycles +
        (mode === 'STOP' ? ' · ISO 10218 reduced-speed trigger' : ''));
      telemetry.userData.push([cycleSpeed * 1.6 - 0.4, (d - state.envelope) * 0.9, clamp(cycles / 14 - 1, -1, 1)]);
      if (dataset(root)) {
        dataset(root).mode = mode;
        dataset(root).cycle = cycleSpeed;
        dataset(root).separation = d;
        dataset(root).cycles = cycles;
      }
    });

    return root;
  }
};

/* Small helper: a per-model scratch bag the audit harness can read. */
function dataset(root) {
  root.userData.sim = root.userData.sim || {};
  return root.userData.sim;
}

/* ============================================================= 202 · ANATOMY */
const Anatomy = {
  id: 'rob-202-anatomy',
  palette: 'studio',
  zoom: 1.0,
  build({ pick, param }) {
    const root = new THREE.Group();
    root.add(labFloor(3.2, 2.6));

    const state = { spread: 0.0, sweep: 0.35 };

    /* Six modules, each on a rail so the "synthesis" slider can pull the robot
       apart and put it back together in the same live view. */
    const modules = [];

    const mk = (id, title, text, dir, build) => {
      const g = new THREE.Group();
      const inner = new THREE.Group();
      inner.add(build());
      g.add(inner);
      g.userData.home = new THREE.Vector3(0, 0, 0);
      g.userData.dir = new THREE.Vector3(...dir).normalize();
      tag(root, g, id, title, text);
      modules.push(g);
      return { g, inner };
    };

    const baseMod = mk('base-module', 'Base and controller module',
      'Cast base, motor drives, and the safety controller in one enclosure. Analysis asks what is inside it; synthesis asks what it must provide to the joints above.',
      [0, -1, 0], () => {
        const g = new THREE.Group();
        g.add(cyl(0.32, 0.36, 0.16, dm(RC.aluDark), 0, 0.08, 0, { segments: 30 }));
        g.add(box(0.34, 0.2, 0.26, dm(RC.alu), 0, 0.16, 0));
        g.add(pcb(0.3, 0.2).rotateX(Math.PI / 2).translateY(0.26));
        const bolts = boltRing(0.27, 12, RC.steelDark);
        bolts.position.y = 0.16;
        g.add(bolts);
        const fan = cyl(0.05, 0.05, 0.02, dm(RC.carbonDeep), 0.13, 0.27, 0, { segments: 16 });
        g.add(fan);
        for (let i = 0; i < 5; i++) {
          g.add(box(0.045, 0.004, 0.012, dm(RC.steel), 0.13, 0.28, 0).rotateY((i / 5) * TAU));
        }
        return g;
      }
    );

    const torsoMod = mk('torso-module', 'Torso module',
      'Houses the shoulder actuators and the cable trunk. Every cable that crosses this module must survive the full range of motion — the usual reason a prototype fails on day three.',
      [0, 1, 0], () => {
        const g = new THREE.Group();
        g.add(cyl(0.22, 0.24, 0.34, dm(RC.carbon), 0, 0.17, 0, { segments: 26 }));
        g.add(cyl(0.235, 0.235, 0.03, dm(RC.orange), 0, 0.3, 0, { segments: 26 }));
        [-1, 1].forEach((s) => {
          const servoCan = servo(0.13, 0.18, 0.09);
          servoCan.position.set(0, 0.12, s * 0.2);
          servoCan.rotation.x = Math.PI / 2;
          g.add(servoCan);
        });
        g.add(tube([[0, 0.02, 0], [0.05, 0.16, 0.2], [0.02, 0.3, 0.26]], 0.014, RC.orange, { radial: 6, segments: 20 }));
        return g;
      }
    );

    const armMod = mk('arm-module', 'Arm module',
      'Two links, two joints, one tendon path. The analysis view hides the cosmetic shell and leaves the load path; the synthesis view puts the shell back.',
      [1, 0.35, 0], () => {
        const g = new THREE.Group();
        g.add(limb(0.52, 0.05));
        const j = jointHousing(0.09, 0.15);
        j.position.y = 0.52;
        g.add(j);
        return g;
      }
    );

    const handMod = mk('hand-module', 'End-effector module',
      'The part that touches the world. Swappable: a two-finger gripper here, a camera or a welding torch on the same quick-change plate.',
      [1, 0.7, 0.2], () => {
        const g = new THREE.Group();
        const gr = gripper(0.5);
        gr.position.y = 0.06;
        g.add(gr);
        g.userData.gripper = gr;
        g.add(cyl(0.035, 0.035, 0.06, dm(RC.alu), 0, 0.0, 0, { segments: 16 }));
        return g;
      }
    );

    const sensorMod = mk('sensor-module', 'Sensor module',
      'A wrist camera plus a force/torque puck. The force sensor is what lets a collaborative arm stop when it feels something that should not be there.',
      [-0.9, 0.6, -0.4], () => {
        const g = new THREE.Group();
        g.add(cyl(0.05, 0.05, 0.03, dm(RC.steelDark), 0, 0, 0, { segments: 20 }));
        const cam = cameraModule(0.09);
        cam.position.set(0.06, 0.03, 0.02);
        g.add(cam);
        for (let i = 0; i < 4; i++) {
          const a = (i / 4) * TAU;
          g.add(cyl(0.006, 0.006, 0.014, glowMat(RC.lime, 0.9), Math.cos(a) * 0.03, -0.02, Math.sin(a) * 0.03, { segments: 6 }));
        }
        return g;
      }
    );

    const cellMod = mk('cell-module', 'Cell infrastructure',
      'Guard posts, the teach pendant and the cable tray. The robot is the visible part of a system that also includes power, network, safety logic and a human with a pendant.',
      [-1, 0.15, 0.5], () => {
        const g = new THREE.Group();
        for (let i = 0; i < 3; i++) {
          const post = cyl(0.022, 0.022, 0.9, dm(RC.aluDark), i * 0.28 - 0.28, 0.45, 0, { segments: 10 });
          g.add(post);
        }
        const pendant = box(0.14, 0.2, 0.04, rm(RC.carbonDeep), 0.42, 0.9, 0);
        g.add(pendant);
        g.add(box(0.1, 0.08, 0.006, glowMat(RC.sky, 0.7), 0.42, 0.95, 0.024));
        g.add(cyl(0.008, 0.008, 0.3, rm(RC.orange, { roughness: 0.9 }), 0.42, 1.15, 0, { segments: 6 }));
        return g;
      }
    );

    /* ------------------------------------------------------- assembly stack */
    const stack = new THREE.Group();
    root.add(stack);
    const torso = torsoMod.g;
    torso.position.y = 0.3;
    const arm = armMod.g;
    arm.position.y = 0.3;
    const hand = handMod.g;
    hand.position.y = 0.82;
    const sensor = sensorMod.g;
    sensor.position.set(0, 0.86, 0.08);
    const cell = cellMod.g;
    cell.position.set(0, 0, -0.1);

    baseMod.g.position.y = 0;
    /* modules already live under root; the slider moves them along their dirs */
    const baseAt = new THREE.Vector3(0, 0, 0);
    baseMod.g.position.copy(baseAt);

    /* a ghost silhouette of the assembled robot, so "apart" still reads */
    const ghost = new THREE.Group();
    const ghostMat = new THREE.MeshStandardMaterial({
      color: RC.sky, transparent: true, opacity: 0.16, side: THREE.DoubleSide,
      metalness: 0.2, roughness: 0.7, depthWrite: false
    });
    ghost.add(mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.34, 20), ghostMat, { position: [0, 0.47, 0] }));
    ghost.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.52, 16), ghostMat, { position: [0, 0.9, 0] }));
    root.add(ghost);

    const read = readout('SYNTHESIS · assembled', { scale: 0.54 });
    read.position.set(0, 1.5, 0);
    root.add(read);

    const loadMeter = barMeter(0.6, RC.orange);
    loadMeter.position.set(0.7, 0.06, 0.6);
    root.add(loadMeter);

    param('spread', (v) => { state.spread = clamp(v, 0, 1); });
    param('sweep', (v) => { state.sweep = clamp(v, 0, 1); });

    animate(root, (dt, t) => {
      /* Exploded anatomy: each module slides along its own direction. */
      const k = state.spread;
      modules.forEach((m) => {
        const d = m.userData.dir;
        m.position.set(baseAt.x + d.x * k * 0.62, baseAt.y + d.y * k * 0.62 + (m === baseMod.g ? 0 : 0.3), baseAt.z + d.z * k * 0.62);
      });
      baseMod.g.position.set(0, -k * 0.1, 0);
      ghost.visible = k > 0.35;
      ghostMat.opacity = 0.16 * clamp((k - 0.35) / 0.4, 0, 1);

      /* Joint sweep: one axis at a time, like the lecture's demonstration. */
      const idx = Math.floor((Math.sin(t * 0.25) * 0.5 + 0.5) * 3);
      const amp = state.sweep * 0.9;
      armMod.g.rotation.y = Math.sin(t * 1.1) * amp * (idx === 0 ? 1 : 0.15);
      armMod.g.children[0].rotation.x = Math.sin(t * 1.3) * amp * (idx === 1 ? 1 : 0.1);
      if (handMod.g.userData.gripper) setGrip(handMod.g.userData.gripper, 0.3 + Math.sin(t * 1.7) * 0.3 * (idx === 2 ? 1 : 0.2));

      read.userData.set((k < 0.08 ? 'SYNTHESIS · assembled' : k > 0.75 ? 'ANALYSIS · apart' : 'BOTH · parting') +
        ' · sweep ' + ['yaw', 'pitch', 'grip'][idx]);
      loadMeter.userData.set(0.3 + 0.4 * Math.abs(Math.sin(t * 0.6)));

      const bag = dataset(root);
      bag.spread = k;
      bag.joint = idx;
      bag.sweep = state.sweep;
    });

    return root;
  }
};

/* ============================================================== 203 · JOINTS */
const Joints = {
  id: 'rob-203-joints-dof',
  palette: 'studio',
  zoom: 1.0,
  build({ pick, param }) {
    const root = new THREE.Group();
    root.add(labFloor(3.4, 2.8));

    const state = { base: 0, shoulder: 0.5, elbow: 0.9, wrist: 0.3, sweep: 0.6 };

    /* ------------------------------------------------------------ the arm — */
    const pedestal = new THREE.Group();
    pedestal.add(cyl(0.3, 0.34, 0.12, dm(RC.aluDark), 0, 0.06, 0, { segments: 30 }));
    pedestal.add(cyl(0.17, 0.2, 0.3, dm(RC.alu), 0, 0.27, 0, { segments: 26 }));
    pedestal.add(boltRing(0.26, 10, RC.steelDark).translateY(0.12));
    tag(root, pedestal, 'joint-base', 'Joint 1 — base rotation',
      'A revolute joint about the vertical axis. Every joint removes one rigid-body freedom and adds one actuator, one encoder and one more way to be wrong.');

    const yaw = new THREE.Group();
    yaw.position.y = 0.42;
    yaw.add(jointHousing(0.11, 0.18));
    pedestal.add(yaw);

    const shoulder = new THREE.Group();
    shoulder.position.y = 0.1;
    shoulder.add(jointHousing(0.095, 0.16).rotateZ(Math.PI / 2));
    shoulder.add(limb(0.5, 0.05));
    yaw.add(shoulder);
    tag(root, shoulder, 'joint-shoulder', 'Joint 2 — shoulder pitch',
      'A hinge. Its axis is horizontal and perpendicular to the first; two perpendicular axes are what turn one-dimensional rotation into a reachable plane.');

    const elbow = new THREE.Group();
    elbow.position.y = 0.5;
    elbow.add(jointHousing(0.085, 0.15).rotateZ(Math.PI / 2));
    elbow.add(limb(0.44, 0.044));
    shoulder.add(elbow);
    tag(root, elbow, 'joint-elbow', 'Joint 3 — elbow pitch',
      'The second hinge. Two parallel hinges in series give the arm its folding behaviour and the two-link geometry that inverse kinematics solves in closed form.');

    const wristPitch = new THREE.Group();
    wristPitch.position.y = 0.44;
    wristPitch.add(jointHousing(0.062, 0.12).rotateZ(Math.PI / 2));
    wristPitch.add(cyl(0.03, 0.03, 0.12, dm(RC.carbon), 0, 0.09, 0, { segments: 16 }));
    elbow.add(wristPitch);

    const wristRoll = new THREE.Group();
    wristRoll.position.y = 0.16;
    wristRoll.add(jointHousing(0.05, 0.1));
    wristRoll.add(cyl(0.026, 0.026, 0.12, dm(RC.steel), 0, 0.09, 0, { segments: 14 }));
    wristPitch.add(wristRoll);
    tag(root, wristPitch, 'joint-wrist', 'Joints 4–5 — wrist',
      'A wrist usually carries two or three axes close together. Concentrating them keeps the tool light, but the wrist becomes the weakest, fastest-wearing joint in the chain.');

    /* ------------------------------------------------------- axis indicators */
    const axes = new THREE.Group();
    const axX = axisMark(0.26, RC.orange);
    axX.position.set(0.42, 0.42, 0);
    axes.add(axX);
    const axY = axisMark(0.26, RC.lime);
    axY.position.set(0, 0.42, 0.42);
    axes.add(axY);
    const axZ = axisMark(0.26, RC.sky);
    axZ.position.set(0, 0.72, 0);
    axes.add(axZ);
    tag(root, axes, 'axes', 'Axis triad', 'X, Y and Z drawn at the base frame. The count of independent ways the tool can move is the degree-of-freedom count, and every industrial arm is a stack of one-axis joints chosen to cover the six that matter.');

    /* -------------------------------------------------------- reach envelope */
    const reach = new THREE.Group();
    const ringGeo = new THREE.RingGeometry(0.9, 0.94, 64);
    const ring = new THREE.Mesh(ringGeo, mat(RC.sky, { transparent: true, opacity: 0.25, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.02;
    reach.add(ring);
    const ring2 = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.65, 48), mat(RC.sky, { transparent: true, opacity: 0.18, side: THREE.DoubleSide }));
    ring2.rotation.x = -Math.PI / 2;
    ring2.position.y = 0.02;
    reach.add(ring2);
    tag(root, reach, 'reach', 'Reachable workspace', 'The set of tool positions the arm can hold. It is a solid of revolution bounded by link lengths, joint limits and self-collision — not a sphere.');

    /* TCP trace + pointer */
    const tcpTrace = trail(RC.orange, 320, 0.85);
    root.add(tcpTrace);
    const tcpDot = sph(0.026, glowMat(RC.orange, 1.4), 0, 0, 0, { segments: 12 });
    tag(root, tcpDot, 'tcp', 'Tool centre point', 'The single point all the maths is written about: the reference point at the end of the chain whose path the programmer actually cares about.');

    const read = readout('5 DOF · base 0°', { scale: 0.5 });
    read.position.set(0, 1.45, 0);
    root.add(read);

    param('base', (v) => { state.base = deg(v); });
    param('shoulder', (v) => { state.shoulder = deg(v); });
    param('elbow', (v) => { state.elbow = deg(v); });
    param('wrist', (v) => { state.wrist = deg(v); });
    param('sweep', (v) => { state.sweep = clamp(v, 0, 1); });

    let tcpPrev = new THREE.Vector3();
    let seeded = false;
    animate(root, (dt, t) => {
      /* The sliders set joint angles directly; the sweep adds a slow rehearsal
         of each axis in turn, exactly as the lecture demonstrates. */
      const sweepIndex = Math.floor((t * 0.18) % 4);
      const sweepAmt = Math.sin(t * 0.9) * 0.55 * state.sweep;
      const add = (i) => (sweepIndex === i ? sweepAmt : 0);

      yaw.rotation.y = state.base + add(0);
      shoulder.rotation.x = -Math.abs(state.shoulder) + add(1);
      elbow.rotation.x = state.elbow + add(2);
      wristPitch.rotation.x = -state.wrist * 0.8 + add(3);
      wristRoll.rotation.y = Math.sin(t * 0.7) * 0.6 * state.sweep;

      root.updateMatrixWorld(true);
      const p = new THREE.Vector3();
      tcpDot.getWorldPosition(p);
      tcpDot.position.copy(root.worldToLocal(p.clone()));
      if (seeded) tcpTrace.userData.push(p.x, p.y, p.z);
      else { tcpPrev.copy(p); seeded = true; }
      tcpPrev.copy(p);

      const j = [state.base, state.shoulder, state.elbow, state.wrist].map((v) => Math.round((v * 180) / Math.PI));
      const tcpSpeed = seeded ? p.distanceTo(tcpPrev) / Math.max(dt, 1e-3) : 0;
      read.userData.set('5 DOF · q ' + j.join('/') + '° · tip ' + (tcpSpeed * 100).toFixed(0) + ' cm/s');
      const bag = dataset(root);
      bag.dof = 5;
      bag.tcp = [Number(p.x.toFixed(3)), Number(p.y.toFixed(3)), Number(p.z.toFixed(3))];
      bag.tcpSpeed = Number(tcpSpeed.toFixed(3));
      bag.sweepIndex = sweepIndex;
    });

    return root;
  }
};

/* ============================================================= 204 · SENSORS */
const Sensors = {
  id: 'rob-204-sensors',
  palette: 'studio',
  zoom: 1.05,
  build({ pick, param }) {
    const root = new THREE.Group();
    root.add(labFloor(3.4, 2.8, 0xd9ded6));

    const state = { fov: 52, range: 2.4, noise: 0.06 };

    /* --------------------------------------------------------------- chassis */
    const body = new THREE.Group();
    body.add(box(0.62, 0.16, 0.46, dm(RC.alu), 0, 0.16, 0));
    body.add(box(0.56, 0.05, 0.4, dm(RC.carbon), 0, 0.25, 0));
    body.add(cyl(0.09, 0.09, 0.04, dm(RC.aluDark), 0, 0.28, 0, { segments: 22 }).rotateX(Math.PI / 2));
    [[-0.22, -0.19], [-0.22, 0.19], [0.22, -0.19], [0.22, 0.19]].forEach(([x, z]) => {
      const w = wheel(0.075, 0.04, { spokes: 5 });
      w.position.set(x, 0.075, z);
      w.rotation.x = Math.PI / 2;
      body.add(w);
      body.add(box(0.05, 0.06, 0.02, dm(RC.steelDark), x, 0.08, z * 1.35));
    });
    body.add(box(0.2, 0.03, 0.3, rm(RC.sand, { roughness: 0.9 }), 0, 0.27, -0.02));
    tag(root, body, 'chassis', 'Sensor chassis', 'A small differential-drive platform. It exists to carry sensors and keep them still relative to each other, because a sensor that moves without being measured is a sensor you cannot trust.');

    /* ---------------------------------------------------------------- camera */
    const cam = new THREE.Group();
    const camBody = cameraModule(0.13);
    camBody.position.set(0, 0.34, 0.18);
    cam.add(camBody);
    cam.add(box(0.04, 0.1, 0.04, dm(RC.steelDark), 0, 0.28, 0.18));
    tag(root, cam, 'camera', 'Wrist camera', 'Answers one question: where is the object? A camera returns a projection of the world, so distance is inferred — by knowing the size of things, by moving, or by a second view.');

    /* ----------------------------------------------------------------- lidar */
    const lid = lidar(1);
    lid.position.set(0, 0.32, -0.1);
    tag(root, lid, 'lidar', 'Spinning lidar', 'Answers: what is around me, and how far? A time-of-flight lidar measures the round trip of a pulse; the spinner turns one rangefinder into a 360° field.');

    /* ------------------------------------------------------------- ultrasonic */
    const ultra = ultrasonic(1);
    ultra.position.set(0, 0.22, 0.26);
    tag(root, ultra, 'ultrasonic', 'Ultrasonic ranger', 'Answers: is something close in front of me? Cheap, works in the dark, and is fooled by soft or angled surfaces. Every sensor has a failure mode you must design around.');

    /* ------------------------------------------------------------------- IMU */
    const imu = new THREE.Group();
    imu.add(box(0.05, 0.012, 0.05, rm(RC.pcb), 0, 0.29, 0));
    imu.add(box(0.026, 0.01, 0.026, rm(RC.carbonDeep), 0, 0.3, 0));
    tag(root, imu, 'imu', 'Inertial measurement unit', 'Answers: how am I accelerating and turning? An IMU is fast and drifts; a camera is slow and does not. Fusing them is most of what mobile-robot state estimation is.');

    /* ------------------------------------------------------------- the targets */
    const rnd = rng(7);
    const targets = new THREE.Group();
    const targetInfo = [];
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * TAU + 0.4;
      const r = 0.85 + rnd() * 1.2;
      const post = new THREE.Group();
      post.add(box(0.16, 0.01, 0.16, rm(i % 2 ? 0xe4d6a8 : 0xe4b8a8, { roughness: 0.9 }), 0, 0.006, 0));
      post.add(box(0.15, 0.002, 0.03, rm(RC.orange), 0, 0.008, 0));
      post.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      post.rotation.y = rnd() * TAU;
      targets.add(post);
      targetInfo.push({ pos: post.position.clone(), obj: post, seen: false });
    }
    tag(root, targets, 'targets', 'Objects to be seen', 'Five markers at different ranges. Detecting them is not the hard part; deciding which detections are the same object over time is.');

    /* ---------------------------------------------------------- lidar sweep */
    const sweepGroup = new THREE.Group();
    const rays = new THREE.Group();
    sweepGroup.add(rays);
    root.add(sweepGroup);
    const RAY_N = 48;
    const rayGeo = new THREE.BufferGeometry();
    rayGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(RAY_N * 2 * 3), 3));
    const rayLine = new THREE.LineSegments(rayGeo, lineMat(RC.sky, 0.5));
    rays.add(rayLine);

    const read = readout('52° FOV · 2.4 m', { scale: 0.46 });
    read.position.set(0, 0.62, 0);
    root.add(read);

    const detMeter = barMeter(0.42, RC.lime);
    detMeter.position.set(-0.6, 0.06, 0.35);
    root.add(detMeter);

    /* seen/missed history: each column is one frame's 5-sensor consensus */
    const hitsChart = chart(0.72, 0.2, 70, [RC.lime]);
    hitsChart.position.set(0.1, 0.05, -0.8);
    hitsChart.rotation.x = -0.5;
    root.add(hitsChart);

    /* camera frustum, drawn so the field of view is visible */
    const frustum = new THREE.Group();
    const fLen = 1.1;
    /* four reusable points, written in place when the FOV changes —
       no per-frame geometry allocation or dispose */
    const fGeo = new THREE.BufferGeometry();
    fGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(4 * 3), 3));
    const fLine = new THREE.LineSegments(fGeo, lineMat(RC.lime, 0.7));
    fLine.position.set(0, 0.34, 0.2);
    frustum.add(fLine);
    root.add(frustum);

    param('fov', (v) => { state.fov = clamp(v, 12, 120); });
    param('range', (v) => { state.range = clamp(v, 0.5, 4); });
    param('noise', (v) => { state.noise = clamp(v, 0, 0.5); });

    animate(root, (dt, t) => {
      /* lidar spinner */
      if (lid.userData.spinner) lid.userData.spinner.rotation.y += dt * 6;

      /* ---------------------------------------------------- lidar ray casting */
      const pos = rayGeo.attributes.position;
      const originY = 0.36;
      let hits = 0;
      for (let i = 0; i < RAY_N; i++) {
        const a = (i / RAY_N) * TAU + t * 0.5;
        let len = state.range;
        /* cheap analytic intersection with the target plates */
        targetInfo.forEach((tg) => {
          const dx = tg.pos.x;
          const dz = tg.pos.z;
          const dist = Math.hypot(dx, dz);
          const ang = Math.atan2(dz, dx);
          let dA = Math.abs(((ang - a + Math.PI * 3) % TAU) - Math.PI);
          if (dA < 0.09 && dist < len) len = dist;
        });
        pos.setXYZ(i * 2, 0, originY, 0);
        pos.setXYZ(i * 2 + 1, Math.cos(a) * len, originY, Math.sin(a) * len);
      }
      pos.needsUpdate = true;
      rayGeo.computeBoundingSphere();

      /* --------------------------------- target detection with FOV + noise */
      const halfF = deg(state.fov / 2);
      targetInfo.forEach((tg) => {
        const ang = Math.atan2(tg.pos.z, tg.pos.x);
        const dist = Math.hypot(tg.pos.x, tg.pos.z);
        const dA = Math.abs(((ang - Math.PI / 2 + Math.PI * 3) % TAU) - Math.PI);
        const jitter = (Math.sin(t * 7 + tg.pos.x * 12) * 0.5 + 0.5) * state.noise;
        tg.seen = dA < halfF + jitter && dist < state.range;
        hits += tg.seen ? 1 : 0;
        const targetScale = tg.seen ? 1.35 : 1;
        tg.obj.scale.setScalar(damp(tg.obj.scale.x, targetScale, 6, dt));
        const col = tg.seen ? RC.lime : 0xe4d6a8;
        if (tg.obj.children[0]) tg.obj.children[0].material = rm(col, { roughness: 0.9 });
      });

      /* frustum follows the FOV slider, written into the same four points */
      const fp = fGeo.attributes.position;
      [-1, 1].forEach((s, k) => {
        fp.setXYZ(k * 2, 0, 0, 0);
        fp.setXYZ(k * 2 + 1, Math.sin(halfF * s) * fLen, 0, Math.cos(halfF * s) * fLen);
      });
      fp.needsUpdate = true;
      fGeo.computeBoundingSphere();

      read.userData.set(Math.round(state.fov) + '° FOV · ' + state.range.toFixed(1) + ' m · ' + hits + '/5 seen');
      detMeter.userData.set(hits / 5);
      hitsChart.userData.push([clamp(hits / 2.5 - 1, -1, 1)]);
      const bag = dataset(root);
      bag.seen = hits;
      bag.fov = state.fov;
      bag.noise = state.noise;
    });

    return root;
  }
};

export const ROB_MODELS_A = {
  201: CollabCell,
  202: Anatomy,
  203: Joints,
  204: Sensors
};
