// TTC Robotics — models 209–212
//   209  Scaling up: teams, money and a clear goal (mass + power budget)
//   210  Service robots at home: Dustbot and the trash (coverage)
//   211  Industrial manipulators: the factory workcell (six axes)
//   212  The trainable home robot (teach and replay)
import {
  THREE, PALETTE, mat, glowMat, lineMat, mesh, box, cyl, sph, torus, cone,
  plane, group, label, arrow, dashed, tube, at, rot, clamp, lerp, damp
} from '../core/toolkit.js';
import {
  RC, part, tag, animate, extrusion, plate, boltRing, servo, jointHousing, link,
  gripper, setGrip, wheel, caster, cameraModule, lidar, ultrasonic, antenna,
  pcb, battery, chart, barMeter, trail, readout, marker, labFloor, safetyZone,
  polyline, axisMark, coveragePad, propeller, TAU, deg, ik2, fk2, rng
} from './rob-parts.js';

const dm = (c, o = {}) => mat(c, { metalness: 0.55, roughness: 0.42, ...o });
const rm = (c, o = {}) => mat(c, { metalness: 0.1, roughness: 0.7, ...o });
const smooth = (t) => t * t * (3 - 2 * t);
const bag = (root) => (root.userData.sim = root.userData.sim || {});

/* ============================================================== 209 · BUDGET */
const Budget = {
  id: 'rob-209-mass-budget',
  palette: 'studio',
  zoom: 1.05,
  build({ param }) {
    const root = new THREE.Group();
    root.add(labFloor(3.2, 2.0, 0xdfe3dc));

    const state = { mass: 6, battery: 24, payload: 1.5 };
    const sim = { charge: 1, distance: 0, x: -1 };

    /* the track the trolley runs on */
    const track = new THREE.Group();
    track.add(box(2.6, 0.03, 0.5, dm(RC.steelDark), 0, 0.02, 0));
    for (let i = 0; i < 13; i++) track.add(box(0.02, 0.006, 0.5, rm(RC.cream, { roughness: 0.85 }), -1.2 + i * 0.2, 0.038, 0));
    tag(root, track, 'track', 'Test track', 'A fixed course. Distance is the budget\'s denominator: every metre costs the same energy whether the robot is heavy or light, so the mass decides how many metres there are.');

    /* chassis */
    const chassis = new THREE.Group();
    chassis.add(box(0.42, 0.07, 0.3, dm(RC.alu), 0, 0.09, 0));
    chassis.add(box(0.44, 0.02, 0.32, dm(RC.carbon), 0, 0.13, 0));
    const wheelSet = new THREE.Group();
    chassis.add(wheelSet);
    [[-0.15, -0.11], [-0.15, 0.11], [0.15, -0.11], [0.15, 0.11]].forEach(([x, z]) => {
      const w = wheel(0.05, 0.026, { spokes: 5 });
      w.position.set(x, 0.05, z);
      w.rotation.x = Math.PI / 2;
      wheelSet.add(w);
    });
    tag(root, wheelSet, 'wheel-set', 'Wheel set', 'Four driven wheels, one assembly. In the mass budget they count as chassis, but in service they are the first thing worn out and replaced.');
    tag(root, chassis, 'chassis', 'Chassis', 'Every gram in the chassis is paid for twice: once in the battery, and again in the motor that has to carry it. That doubling is why small robots dominate service work.');

    /* payload stack, sized from the slider */
    const payload = new THREE.Group();
    const crateMat = rm(0xc9a978, { roughness: 0.8 });
    const crates = [];
    for (let i = 0; i < 5; i++) {
      const c = box(0.16, 0.05, 0.14, crateMat, 0, 0.17 + i * 0.052, 0);
      c.userData.base = 0.17 + i * 0.052;
      crates.push(c);
      payload.add(c);
    }
    chassis.add(payload);
    tag(root, payload, 'payload', 'Payload', 'The cargo. It adds mass without adding capability, so the energy budget has to treat it as pure cost — which is exactly the trade a delivery robot makes all day.');

    /* battery pack + meter */
    const pack = new THREE.Group();
    pack.add(battery(0.24, 0.1, 0.16));
    pack.position.set(0, 0.05, 0.16);
    chassis.add(pack);
    tag(root, pack, 'battery', 'Battery pack', 'Stored energy, in watt-hours. Divide it by the power the robot draws and you have a runtime — the number every field trial eventually reports.');

    const meter = new THREE.Group();
    meter.add(barMeter(0.7, RC.lime));
    meter.position.set(0, 0.06, -0.55);
    root.add(meter);
    const chartE = chart(0.8, 0.3, 70, [RC.lime, RC.orange, RC.skyDeep]);
    chartE.position.set(-0.1, 0.42, -0.55);
    chartE.rotation.x = -0.45;
    root.add(chartE);
    const read = readout('runtime 0 min', { scale: 0.5 });
    read.position.set(0, 0.9, 0);
    root.add(read);

    param('mass', (v) => { state.mass = clamp(v, 1, 20); });
    param('battery', (v) => { state.battery = clamp(v, 5, 60); sim.charge = 1; });
    param('payload', (v) => { state.payload = clamp(v, 0, 5); });

    animate(root, (dt, t) => {
      const shown = clamp(Math.round(state.payload / 1.1), 0, 5);
      crates.forEach((c, i) => {
        c.visible = i < shown;
        c.position.y = c.userData.base;
        c.material = crateMat;
      });

      const gross = state.mass + state.payload;
      /* power = rolling loss + climb + electronics idle (watts) */
      const speed = 0.55;
      const power = 2.2 + gross * 0.42 * speed + state.payload * 1.1;
      const wh = state.battery * sim.charge;
      const minutes = wh > 0.001 ? (wh / power) * 60 : 0;

      sim.x += dt * speed * 0.55;
      if (sim.x > 1.2) sim.x = -1.2;
      chassis.position.x = sim.x;
      sim.distance += dt * speed;

      /* drain the pack against the clock, accelerated so the trend is visible */
      sim.charge = clamp(sim.charge - (power / (state.battery * 3600)) * dt * 260, 0, 1);
      if (sim.charge <= 0.001) sim.charge = 1;

      meter.children[0].userData.set(sim.charge);
      chartE.userData.push([sim.charge * 2 - 1, clamp((minutes - 40) / 120, -1, 1), clamp(power / 16 - 1, -1, 1)]);
      read.userData.set(gross.toFixed(1) + ' kg · ' + minutes.toFixed(0) + ' min · ' + power.toFixed(0) + ' W');

      const b = bag(root);
      b.gross = gross;
      b.power = Number(power.toFixed(2));
      b.minutes = Number(minutes.toFixed(1));
      b.charge = Number(sim.charge.toFixed(3));
    });

    return root;
  }
};

/* ============================================================ 210 · COVERAGE */
const Coverage = {
  id: 'rob-210-coverage',
  palette: 'studio',
  zoom: 1.0,
  build({ param }) {
    const root = new THREE.Group();
    const W = 3.0;
    const D = 2.1;
    const STEP = 0.3;
    const cols = Math.round(W / STEP);
    const rows = Math.round(D / STEP);
    root.add(labFloor(W + 0.4, D + 0.4, 0xe4e7e0));

    const state = { pattern: 1, speed: 0.7, dirt: 0.5 };

    /* dirty floor: one instanced tile per cell, coloured from grime to clean */
    const tileGeo = new THREE.PlaneGeometry(STEP * 0.94, STEP * 0.94);
    /* instanceColor is applied automatically for InstancedMesh in r160;
       declaring vertexColors on a geometry without a colour attribute
       renders black. */
    const tileMat = new THREE.MeshBasicMaterial();
    const tiles = new THREE.InstancedMesh(tileGeo, tileMat, cols * rows);
    tiles.rotation.x = -Math.PI / 2;
    const m4 = new THREE.Matrix4();
    const soil = new Float32Array(cols * rows);
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        m4.makeTranslation(-W / 2 + STEP * (i + 0.5), 0.008, -D / 2 + STEP * (j + 0.5));
        tiles.setMatrixAt(i * rows + j, m4);
      }
    }
    tiles.instanceMatrix.needsUpdate = true;
    tiles.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cols * rows * 3), 3);
    tag(root, tiles, 'floor', 'Soiled floor', 'The world to be cleaned, cell by cell. Coverage is measured, never guessed: the fraction of area the robot has actually been over.');
    root.add(tiles);

    /* robot: puck body, brush ring, bin */
    const robot = new THREE.Group();
    robot.add(cyl(0.17, 0.18, 0.07, rm(0x2b3f4a, { roughness: 0.5 }), 0, 0.05, 0, { segments: 28 }));
    robot.add(cyl(0.175, 0.175, 0.012, rm(RC.cream), 0, 0.088, 0, { segments: 28 }));
    const brush = new THREE.Group();
    for (let i = 0; i < 6; i++) {
      const b = box(0.075, 0.006, 0.012, rm(0x8a8f7d), 0, 0, 0);
      b.position.set(Math.cos((i / 6) * TAU) * 0.055, 0.012, Math.sin((i / 6) * TAU) * 0.055);
      b.rotation.y = (i / 6) * TAU;
      brush.add(b);
    }
    robot.add(brush);
    tag(root, brush, 'brush', 'Roller brush', 'Six paddles that sweep debris under the robot. The brush, not the vacuum, does most of the work — which is why it is the first thing untangled.');
    const sensorDisc = cyl(0.03, 0.03, 0.02, glowMat(RC.skyDeep, 1.1), 0, 0.1, 0, { segments: 16 });
    robot.add(sensorDisc);
    tag(root, sensorDisc, 'wall-sensor', 'Wall sensor', 'A short-range optical puck that keeps the disc from kissing the skirting board. Coverage is about everywhere, not everywhere except the edges.');
    tag(root, robot, 'robot', 'Coverage robot', 'A flat disc that can turn in place. Its shape is a decision about the problem: to clean a floor you mostly need to reach everywhere, not to go anywhere fast.');

    /* bin, which fills as the floor empties */
    const bin = new THREE.Group();
    bin.add(box(0.1, 0.09, 0.12, mat(RC.glass, { transparent: true, opacity: 0.45, roughness: 0.2 }), 0, 0.045, 0));
    bin.position.set(0, 0.09, -0.09);
    robot.add(bin);
    tag(root, bin, 'bin', 'Dust bin', 'Where the dirt goes. A full bin is a real failure mode, and the reason cleaning robots stop mid-room and beep.');

    const meter = barMeter(0.6, RC.lime);
    meter.position.set(-0.1, 0.05, -D / 2 - 0.35);
    root.add(meter);
    const read = readout('coverage 0%', { scale: 0.5 });
    read.position.set(0, 0.7, 0);
    root.add(read);

    const pos = new THREE.Vector2(-W / 2 + 0.2, -D / 2 + 0.2);
    let heading = 0;
    let lane = 0;
    let laneDir = 1;
    let t = 0;
    const rnd = rng(7331);
    let spiralR = 0.05;
    let spiralA = 0;
    let rateProg = 0;
    let rateT = 0;
    let rate = 0;

    function reset() {
      for (let i = 0; i < soil.length; i++) soil[i] = state.dirt * (0.55 + rnd() * 0.45);
      pos.set(-W / 2 + 0.2, -D / 2 + 0.2);
      heading = 0;
      lane = 0;
      laneDir = 1;
      spiralR = 0.06;
      spiralA = 0;
    }
    reset();

    function paint() {
      const i = Math.floor((pos.x + W / 2) / STEP);
      const j = Math.floor((pos.y + D / 2) / STEP);
      for (let di = -1; di <= 1; di++) {
        for (let dj = -1; dj <= 1; dj++) {
          const ii = i + di;
          const jj = j + dj;
          if (ii < 0 || jj < 0 || ii >= cols || jj >= rows) continue;
          if (Math.abs(di) + Math.abs(dj) > 1) continue;
          const k = ii * rows + jj;
          soil[k] = Math.max(0, soil[k] - 0.16);
        }
      }
    }

    function flush() {
      const colors = tiles.instanceColor.array;
      for (let k = 0; k < soil.length; k++) {
        const s = soil[k];
        /* grime is grey-brown, clean is sage green */
        colors[k * 3] = lerp(0.42, 0.66, s) + (1 - s) * 0.14;
        colors[k * 3 + 1] = lerp(0.72, 0.5, s) - (1 - s) * 0.12;
        colors[k * 3 + 2] = lerp(0.44, 0.36, s);
      }
      tiles.instanceColor.needsUpdate = true;
    }

    param('pattern', (v) => { state.pattern = clamp(Math.round(v), 0, 2); lane = 0; spiralR = 0.06; });
    param('speed', (v) => { state.speed = clamp(v, 0.2, 1.2); });
    param('dirt', (v) => { state.dirt = clamp(v, 0, 1); reset(); });

    animate(root, (dt, tt) => {
      t += dt;
      const v = state.speed * 0.55;
      const lim = { x: W / 2 - 0.16, z: D / 2 - 0.16 };

      if (state.pattern === 0) {
        /* random bounce, the "dumb" baseline */
        heading += (rnd() - 0.5) * dt * 5;
        pos.x += Math.cos(heading) * v * dt;
        pos.y += Math.sin(heading) * v * dt;
        if (Math.abs(pos.x) > lim.x) { pos.x = Math.sign(pos.x) * lim.x; heading = Math.PI - heading; }
        if (Math.abs(pos.y) > lim.z) { pos.y = Math.sign(pos.y) * lim.z; heading = -heading; }
      } else if (state.pattern === 1) {
        /* boustrophedon: long lanes, step over, reverse */
        pos.x += laneDir * v * dt;
        if (Math.abs(pos.x) > lim.x) {
          pos.x = Math.sign(pos.x) * lim.x;
          lane += 1;
          pos.y = -D / 2 + 0.2 + lane * 0.28;
          laneDir *= -1;
          if (pos.y > lim.z) { pos.y = lim.z; lane = 0; }
        }
        heading = laneDir > 0 ? 0 : Math.PI;
      } else {
        /* spiral out from the corner */
        spiralA += (v / Math.max(spiralR, 0.1)) * dt * 0.6;
        spiralR += v * dt * 0.055;
        pos.set(-W / 2 + 0.3 + Math.cos(spiralA) * spiralR, -D / 2 + 0.3 + Math.sin(spiralA) * spiralR);
        pos.x = clamp(pos.x, -lim.x, lim.x);
        pos.y = clamp(pos.y, -lim.z, lim.z);
        heading = spiralA + Math.PI / 2;
      }

      robot.position.set(pos.x, 0, pos.y);
      robot.rotation.y = -heading;
      brush.rotation.y += dt * 14;
      paint();
      flush();

      let clean = 0;
      for (let k = 0; k < soil.length; k++) if (soil[k] < 0.05) clean += 1;
      const progress = clean / soil.length;
      meter.userData.set(progress);
      /* rolling coverage rate over the last second — the honest comparison
         between patterns (boustrophedon beats spiral beats random) */
      if (t - rateT >= 1) {
        rate = Math.max(0, (progress - rateProg) / Math.max(t - rateT, 1e-3)) * 60;
        rateProg = progress;
        rateT = t;
      }
      read.userData.set('coverage ' + Math.round(progress * 100) + '% · ' + rate.toFixed(1) + '%/min');

      const b = bag(root);
      b.coverage = Number(progress.toFixed(3));
      b.rate = Number(rate.toFixed(2));
      b.pattern = state.pattern;
      b.pos = [Number(pos.x.toFixed(2)), Number(pos.y.toFixed(2))];
    });

    return root;
  }
};

/* ============================================================== 211 · CELL */
const Workcell = {
  id: 'rob-211-workcell',
  palette: 'studio',
  zoom: 0.9,
  build({ param }) {
    const root = new THREE.Group();
    root.add(labFloor(3.4, 2.6, 0xd9ded7));

    const state = { cycle: 1, payload: 6, reach: 0.8 };

    /* pedestal */
    const pedestal = new THREE.Group();
    pedestal.add(cyl(0.34, 0.38, 0.16, rm(0x3a4448, { roughness: 0.75 }), 0, 0.08, 0, { segments: 30 }));
    pedestal.add(cyl(0.3, 0.3, 0.03, dm(RC.steelDark), 0, 0.17, 0, { segments: 30 }));
    pedestal.add(boltRing(0.3, 10, RC.steel, 'hex').translateY(0.185));
    tag(root, pedestal, 'pedestal', 'Fixed base', 'Bolted to the floor. Everything above it moves, so the base has to be the part that does not.');

    /* A1 — waist (yaw) */
    const a1 = new THREE.Group();
    a1.position.y = 0.2;
    a1.add(cyl(0.22, 0.26, 0.2, rm(RC.orange, { roughness: 0.55 }), 0, 0.1, 0, { segments: 28 }));
    a1.add(cyl(0.23, 0.23, 0.02, dm(RC.steelDark), 0, 0.205, 0, { segments: 28 }));
    tag(root, a1, 'axis-1', 'Axis 1 · waist', 'Yaw. It chooses which way the arm faces, and it carries every other axis with it — so it is the slowest, strongest joint.');
    pedestal.add(a1);
    a1.position.set(0, 0.2, 0);

    /* A2 — shoulder */
    const a2 = new THREE.Group();
    a2.position.y = 0.2;
    a1.add(a2);
    const shoulderHousing = jointHousing(0.13, 0.2);
    shoulderHousing.rotation.z = Math.PI / 2;
    a2.add(shoulderHousing);
    const upper = new THREE.Group();
    a2.add(upper);
    tag(root, a2, 'axis-2', 'Axis 2 · shoulder', 'Pitch. Roughly a metre of arm hangs off this joint, so it sees the largest torque in the machine and sets the payload rating.');

    /* upper arm */
    const uaLen = 0.72;
    upper.add(box(0.1, uaLen, 0.13, dm(RC.orange), 0, uaLen / 2, 0));
    upper.add(box(0.11, uaLen * 0.94, 0.145, dm(RC.alu), 0, uaLen / 2, 0));
    upper.add(extrusion(uaLen * 0.9, 0.032, RC.carbon).translateY(uaLen / 2).translateZ(-0.075));

    /* A3 — elbow */
    const a3 = new THREE.Group();
    a3.position.y = uaLen;
    upper.add(a3);
    const elbowHousing = jointHousing(0.11, 0.17);
    elbowHousing.rotation.z = Math.PI / 2;
    a3.add(elbowHousing);
    tag(root, a3, 'axis-3', 'Axis 3 · elbow', 'Pitch. Together with the shoulder it sets the reach envelope; the straight-arm posture is the one that maximises distance and minimises strength.');

    const foreLen = 0.5;
    const fore = new THREE.Group();
    a3.add(fore);
    fore.add(box(0.085, foreLen, 0.1, dm(RC.alu), 0, foreLen / 2, 0));
    fore.add(box(0.09, foreLen * 0.9, 0.105, dm(RC.orange), 0, foreLen / 2, 0));

    /* A4 — wrist roll */
    const a4 = new THREE.Group();
    a4.position.y = foreLen;
    fore.add(a4);
    a4.add(cyl(0.055, 0.06, 0.11, dm(RC.steelDark), 0, 0.05, 0, { segments: 20 }));
    tag(root, a4, 'axis-4', 'Axis 4 · wrist roll', 'Roll about the forearm, which decides how the tool is oriented relative to the arm.');

    /* A5 — wrist pitch */
    const a5 = new THREE.Group();
    a5.position.y = 0.12;
    a4.add(a5);
    a5.add(cyl(0.05, 0.05, 0.12, dm(RC.orange), 0, 0.05, 0, { segments: 18 }).rotateZ(Math.PI / 2));
    tag(root, a5, 'axis-5', 'Axis 5 · wrist pitch', 'Bends the tool toward the work. A five-axis arm can point a tool almost anywhere; the sixth axis only spins it.');

    /* A6 — flange + gripper */
    const a6 = new THREE.Group();
    a6.position.y = 0.1;
    a5.add(a6);
    a6.add(cyl(0.045, 0.05, 0.05, dm(RC.steel), 0, 0.02, 0, { segments: 18 }));
    const tool = new THREE.Group();
    const grip = gripper(0.5, RC.alu);
    grip.scale.setScalar(0.75);
    tool.add(grip);
    tool.position.y = 0.06;
    a6.add(tool);
    tag(root, a6, 'axis-6', 'Axis 6 · flange', 'Where the tool goes. Six axes exist because a rigid body in space has six degrees of freedom, and nothing you bolt on can add a seventh.');

    /* table, source stack, target pallet */
    const table = new THREE.Group();
    table.add(box(0.9, 0.05, 0.6, rm(RC.wood, { roughness: 0.85 }), 0, 0.42, 0));
    [[-0.4, -0.25], [0.4, -0.25], [-0.4, 0.25], [0.4, 0.25]].forEach(([x, z]) => {
      table.add(box(0.05, 0.42, 0.05, dm(RC.steelDark), x, 0.21, z));
    });
    table.position.set(0, 0, 0.78);
    tag(root, table, 'fixture', 'Fixture table', 'A known, repeatable location. Industrial robots are accurate because the world around them is bolted down, not because the robot is clever.');

    const stack = new THREE.Group();
    const cubeMat = rm(0xcfc6a8, { roughness: 0.8 });
    for (let i = 0; i < 6; i++) {
      const c = box(0.11, 0.11, 0.11, cubeMat, 0, 0.055 + i * 0.113, 0);
      c.userData.hidden = i >= 4;
      stack.add(c);
    }
    stack.position.set(0, 0.445, 0.78);
    tag(root, stack, 'workpiece', 'Workpieces', 'The payload. Every kilogram here is subtracted from the acceleration the machine is allowed, which is why the cycle time and the payload rating are the same conversation.');

    const pallet = new THREE.Group();
    pallet.add(box(0.42, 0.04, 0.42, rm(RC.wood), 0, 0.02, 0));
    pallet.position.set(0, 0, -0.78);
    tag(root, pallet, 'pallet', 'Outfeed pallet', 'Where the parts go. The machine does not care what it makes; it cares that the same motion repeats five hundred thousand times.');
    const placed = [];
    for (let i = 0; i < 4; i++) {
      const c = box(0.11, 0.11, 0.11, cubeMat, (i % 2 ? 0.06 : -0.06), 0.055 + Math.floor(i / 2) * 0.113, 0);
      c.visible = false;
      placed.push(c);
      pallet.add(c);
    }

    /* safety fence */
    const fence = new THREE.Group();
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 1.4 - Math.PI * 0.2;
      fence.add(cyl(0.006, 0.006, 0.5, dm(RC.steel), Math.cos(a) * 1.35, 0.25, Math.sin(a) * 1.35, { segments: 6 }));
    }
    const rail = torus(1.35, 0.012, RC.amber, 0, 0, 0, { segments: 48, arc: Math.PI * 1.4 });
    rail.rotation.x = -Math.PI / 2;
    rail.rotation.z = -0.2;
    rail.position.y = 0.5;
    fence.add(rail);
    const rail2 = torus(1.35, 0.01, RC.amber, 0, 0, 0, { segments: 48, arc: Math.PI * 1.4 });
    rail2.rotation.x = -Math.PI / 2;
    rail2.rotation.z = -0.2;
    rail2.position.y = 0.2;
    fence.add(rail2);
    tag(root, fence, 'guard', 'Light guard', 'A fence with a switch. The workcell is a machine you are inside, so the safety system is part of the specification, not an accessory.');

    const read = readout('6 kg · cycle 0', { scale: 0.46 });
    read.position.set(0, 1.35, 0);
    root.add(read);

    /* joint keyframes: home → above source → grip → lift → above pallet → release */
    /* [waist, shoulder, elbow, wrist roll, wrist pitch, flange]
       Positive shoulder pitches the arm toward +Z (the source table); the waist
       then swings it through 180° to the outfeed pallet. */
    const POSES = [
      [0, 0.95, -0.38, 0, 0.7, 0],
      [0, 0.95, -0.30, 0, 0.8, 0],
      [0, 1.15, -0.10, 0, 0.9, 0],
      [0, 0.72, -0.80, 0.2, 0.5, 0.4],
      [Math.PI, 0.80, -0.70, 0.3, 0.45, 0.2],
      [Math.PI, 1.15, -0.12, 0, 0.9, 0],
      [Math.PI, 0.62, -0.85, 0, 0.6, 0]
    ];
    let phase = 1.0;
    let cycles = 0;
    let gripOpen = 0.5;
    let wasCarrying = false;
    let placedN = 0;
    const carryCube = box(0.105, 0.105, 0.105, cubeMat, 0, 0, 0);
    carryCube.visible = false;
    root.add(carryCube);

    param('cycle', (v) => { state.cycle = clamp(v, 0.3, 2); });
    param('payload', (v) => { state.payload = clamp(v, 0, 20); });
    param('reach', (v) => { state.reach = clamp(v, 0.5, 1); });

    animate(root, (dt, t) => {
      const span = POSES.length - 1;
      const speedFactor = state.cycle * lerp(1, 0.55, state.payload / 20);
      phase += dt * speedFactor * 0.55;
      if (phase >= span) { phase -= span; cycles += 1; }
      const i = Math.floor(phase);
      const f = smooth(phase - i);
      const A = POSES[i];
      const B = POSES[Math.min(i + 1, span)];
      const q = A.map((a, k) => lerp(a, B[k], f));

      a1.rotation.y = q[0];
      upper.rotation.x = q[1] * state.reach;
      fore.rotation.x = q[2] * state.reach;
      a4.rotation.y = q[3] * 2;
      a5.rotation.x = q[4] - 0.7;
      a6.rotation.y = q[5] * 2;

      /* grasp near the pick pose, release near the place pose */
      const grasping = (i === 2 || i === 3) ? true : false;
      gripOpen = damp(gripOpen, grasping ? 0.15 : 0.75, 8, dt);
      setGrip(grip, gripOpen);

      /* the workpiece physically rides the flange between pick and place;
         the pallet ships out when its fifth slot would be filled */
      const carrying = phase >= 2 && phase < 4;
      if (carrying !== wasCarrying) {
        wasCarrying = carrying;
        if (carrying) {
          a6.attach(carryCube);
          carryCube.position.set(0, -0.085, 0);
          carryCube.rotation.set(0, 0, 0);
          carryCube.visible = true;
        } else {
          carryCube.visible = false;
          root.attach(carryCube);
          placedN = (placedN + 1) % 5;
        }
      }

      const shown = clamp(Math.round(state.payload / 3.4), 0, 4);
      stack.children.forEach((c, k) => { c.visible = k < Math.max(0, shown - placedN); });
      placed.forEach((c, k) => { c.visible = k < placedN; });

      read.userData.set(state.payload.toFixed(0) + ' kg · cycle ' + cycles);

      const b = bag(root);
      b.cycles = cycles;
      b.placed = placedN;
      b.joints = q.map((v) => Number(v.toFixed(3)));
      b.grip = Number(gripOpen.toFixed(2));
    });

    /* the default camera looks almost down +Z; turn the cell so the
       pick → place axis reads across the frame instead of into it */
    root.rotation.y = -0.85;
    return root;
  }
};

/* ============================================================= 212 · TEACH */
const TeachReplay = {
  id: 'rob-212-teach-replay',
  palette: 'studio',
  zoom: 1.05,
  build({ param }) {
    const root = new THREE.Group();
    root.add(labFloor(3.0, 2.0, 0xdee2db));

    const state = { teach: 0.5, playback: 1, clearance: 0.6 };

    const COL = new THREE.Vector3(-0.55, 0.42, 0);
    const L1 = 0.52;
    const L2 = 0.42;

    /* column + shoulder */
    const column = new THREE.Group();
    column.add(cyl(0.07, 0.08, COL.y, dm(RC.steelDark), 0, COL.y / 2, 0, { segments: 20 }));
    column.add(cyl(0.1, 0.11, 0.03, dm(RC.orange), 0, 0.015, 0, { segments: 22 }));
    column.position.set(COL.x, 0, COL.z);
    tag(root, column, 'column', 'Fixed column', 'The robot\'s only absolute reference. Everything the arm does is described relative to this point, which is why clamping the base is the first step in teaching.');

    const shoulder = new THREE.Group();
    shoulder.position.set(COL.x, COL.y, COL.z);
    root.add(shoulder);
    const shoulderJoint = jointHousing(0.06, 0.1);
    shoulderJoint.rotation.z = Math.PI / 2;
    shoulder.add(shoulderJoint);
    tag(root, shoulder, 'shoulder', 'Shoulder joint', 'A single revolute joint with a motor and an encoder. Teach-and-replay does not need to know the arm\'s geometry — it just records these numbers.');

    /* link 1 */
    const l1 = new THREE.Group();
    shoulder.add(l1);
    l1.add(box(L1, 0.045, 0.05, dm(RC.orange), L1 / 2, 0, 0));
    l1.add(box(L1 * 0.9, 0.05, 0.055, dm(RC.alu), L1 / 2, 0, 0));
    const elbow = new THREE.Group();
    elbow.position.x = L1;
    l1.add(elbow);
    elbow.add(cyl(0.035, 0.035, 0.07, dm(RC.steelDark), 0, 0, 0, { segments: 16 }).rotateX(Math.PI / 2));

    /* link 2 */
    const l2 = new THREE.Group();
    elbow.add(l2);
    l2.add(box(L2, 0.036, 0.04, dm(RC.alu), L2 / 2, 0, 0));
    l2.add(box(L2 * 0.85, 0.042, 0.045, dm(RC.orange), L2 / 2, 0, 0));
    tag(root, l2, 'arm', 'Two-link arm', 'Two links, two joints, two numbers per pose. That is enough to reach every point in a plane and small enough to reason about by hand.');

    const tool = new THREE.Group();
    const grip = gripper(0.5, RC.alu);
    grip.scale.setScalar(0.6);
    tool.add(grip);
    tool.position.x = L2;
    l2.add(tool);
    tag(root, tool, 'tool', 'Teaching tool', 'In teach mode a human moves this by hand and the controller records the joint angles. No model of the world is needed — the record is the program.');

    /* the table the arm works over */
    const desk = new THREE.Group();
    desk.add(box(1.5, 0.04, 0.5, rm(RC.wood, { roughness: 0.85 }), 0, 0.2, 0));
    [[-0.68, -0.2], [0.68, -0.2], [-0.68, 0.2], [0.68, 0.2]].forEach(([x, z]) => desk.add(box(0.045, 0.2, 0.045, dm(RC.steelDark), x, 0.1, z)));
    tag(root, desk, 'desk', 'Work surface', 'A flat surface at a known height. The clearance slider is the vertical gap the taught path must keep above it — the difference between a demo and a product.');

    /* taught path + replayed path */
    const CAP = 60;
    const padPts = (pts) => {
      const out = pts.map((p) => (p.isVector3 ? [p.x, p.y, p.z] : p));
      while (out.length < CAP) out.push(out[out.length - 1] || [0, 0, 0]);
      return out.slice(0, CAP);
    };
    const taughtLine = polyline(padPts([]), RC.skyDeep, 0.85);
    tag(root, taughtLine, 'taught', 'Taught path', 'What the human actually did, drag and wobble included. It is stored raw, which is why naive replay reproduces the mistakes as faithfully as the intent.');

    const replayLine = polyline([[0, 0, 0], [0, 0, 0.001]], RC.orange, 0.9);
    root.add(replayLine);

    /* the commanded point (glow ghost) vs the actual TCP (dark dot): the gap
       between them IS the replay error, and the chart is its history */
    const ghost = sph(0.024, glowMat(RC.orange, 1.5), 0, 0, 0, { segments: 12 });
    root.add(ghost);
    const errChart = chart(0.78, 0.22, 70, [RC.orange]);
    errChart.position.set(-0.15, 0.17, -0.64);
    errChart.rotation.x = -0.5;
    root.add(errChart);

    const read = readout('points 0 · err 0.00', { scale: 0.44 });
    read.position.set(0.1, 0.85, 0);
    root.add(read);

    /* sample the demonstration once */
    const DEMO = [];
    for (let i = 0; i <= 40; i++) {
      const u = i / 40;
      const x = lerp(-0.25, 0.62, u);
      const y = 0.62 + Math.sin(u * Math.PI) * 0.14 + Math.sin(u * 11) * 0.02;
      DEMO.push({ x, y });
    }

    let playIndex = 0;
    let timer = 0;
    let recorded = [];
    let joint1 = 0;
    let joint2 = 0;

    param('teach', (v) => { state.teach = clamp(v, 0, 1); });
    param('playback', (v) => { state.playback = clamp(v, 0.2, 2); });
    param('clearance', (v) => { state.clearance = clamp(v, 0.2, 1); });

    function solve(x, y) {
      /* world x,y relative to shoulder */
      const dx = x - COL.x;
      const dy = y - COL.y;
      const r = Math.hypot(dx, dy);
      const maxR = (L1 + L2) * 0.995;
      if (r > maxR) {
        const k = maxR / r;
        return { q1: Math.atan2(dy * k, dx * k), q2: 0 };
      }
      const res = ik2(dx, dy, L1, L2, false);
      return { q1: res.q1, q2: res.q2 };
    }

    animate(root, (dt, t) => {
      /* the taught path is the demonstration, truncated toward a clean arc by the
         clearance slider: high clearance means the path is lifted, not that the
         arm is safer. */
      const lift = state.clearance * 0.12;
      const count = Math.max(2, Math.round(lerp(41, 9, state.teach)));
      const taught = DEMO.filter((_, i) => i % Math.max(1, Math.round(40 / (count - 1))) === 0).slice(0, count);
      const taughtPts = taught.map((p) => new THREE.Vector3(p.x, p.y + lift, 0));
      taughtLine.userData.setPoints(padPts(taughtPts));

      /* replay: interpolate along the recorded points at playback speed */
      timer += dt * state.playback * 0.6;
      const total = taught.length - 1;
      const phase = (timer % 1) * total;
      const i = Math.min(total - 1, Math.floor(phase));
      const f = phase - i;
      const A = taught[i] || taught[0];
      const B = taught[Math.min(i + 1, total)] || A;
      const target = {
        x: lerp(A.x, B.x, f),
        y: lerp(A.y, B.y, f) + lift
      };

      /* clearance is a real constraint: never go below the table plus margin */
      const floor = 0.24 + lift;
      if (target.y < floor) target.y = floor;

      const sol = solve(target.x, target.y);
      joint1 = damp(joint1, sol.q1, 14, dt);
      joint2 = damp(joint2, sol.q2, 14, dt);
      l1.rotation.z = joint1;
      l2.rotation.z = joint2;

      /* the TCP, forward-kinematically, for the error read-out */
      const tcp = fk2(joint1, joint2, L1, L2);
      const worldX = COL.x + tcp.tip[0];
      const worldY = COL.y + tcp.tip[1];
      const err = Math.hypot(worldX - target.x, worldY - target.y);

      replayLine.userData.setPoints([[worldX, worldY, 0], [worldX, worldY, 0.001]]);
      ghost.position.set(target.x, target.y, 0);
      errChart.userData.push([clamp(err * 12, -1, 1)]);

      read.userData.set(taught.length + ' pts · err ' + (err * 100).toFixed(1) + ' cm');

      const b = bag(root);
      b.points = taught.length;
      b.error = Number(err.toFixed(4));
      b.joints = [Number(joint1.toFixed(3)), Number(joint2.toFixed(3))];
      b.tcp = [Number(worldX.toFixed(3)), Number(worldY.toFixed(3))];
    });

    return root;
  }
};

export const ROB_MODELS_C = {
  209: Budget,
  210: Coverage,
  211: Workcell,
  212: TeachReplay
};
