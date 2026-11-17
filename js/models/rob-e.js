// TTC Robotics — models 217–220
//   217  Space robots and the long delay (command latency)
//   218  Military robots: the torpedo lineage (heading hold with a gyro)
//   219  Legged robots: the inverted pendulum (trot gait)
//   220  Swarm robotics (flocking)
import {
  THREE, PALETTE, mat, glowMat, lineMat, mesh, box, cyl, sph, torus, cone,
  plane, group, label, arrow, dashed, tube, at, rot, clamp, lerp, damp
} from '../core/toolkit.js';
import {
  RC, part, tag, animate, extrusion, plate, boltRing, servo, jointHousing, link,
  gripper, setGrip, wheel, caster, cameraModule, lidar, ultrasonic, antenna,
  pcb, battery, chart, barMeter, trail, readout, marker, labFloor, safetyZone,
  polyline, axisMark, coveragePad, propeller, thruster, TAU, deg, ik2, fk2, rng
} from './rob-parts.js';

const dm = (c, o = {}) => mat(c, { metalness: 0.55, roughness: 0.42, ...o });
const rm = (c, o = {}) => mat(c, { metalness: 0.1, roughness: 0.7, ...o });
const bag = (root) => (root.userData.sim = root.userData.sim || {});

/* ================================================================ 217 · DELAY */
const Delay = {
  id: 'rob-217-command-delay',
  palette: 'studio',
  zoom: 1.0,
  build({ param }) {
    const root = new THREE.Group();
    const state = { delay: 6, command: 0.5, speed: 0.5 };
    const sim = { x: -1.2, z: 0, heading: 0.4, applied: 0.5 };

    /* martian surface: dusty plane, scattered rocks, a crater rim */
    const ter = new THREE.Group();
    const ground = mesh(new THREE.PlaneGeometry(3.6, 2.6, 1, 1), mat(0xb4785a, { roughness: 1 }), {});
    ground.rotation.x = -Math.PI / 2;
    ter.add(ground);
    const rnd = rng(777);
    for (let i = 0; i < 30; i++) {
      const r = 0.02 + rnd() * 0.07;
      const rock = sph(r, rm(0x8f5c44, { roughness: 1 }), (rnd() - 0.5) * 3.3, r * 0.5, (rnd() - 0.5) * 2.3, { segments: 7 });
      rock.scale.y = 0.6 + rnd() * 0.5;
      ter.add(rock);
    }
    const crater = torus(0.5, 0.06, rm(0xa06a50, { roughness: 1 }), 0.9, 0.02, -0.6, { segments: 30 });
    crater.rotation.x = -Math.PI / 2;
    ter.add(crater);
    tag(root, ter, 'terrain', 'Terrain', 'The surface, three light-minutes away. Nothing here can be asked, so the rover has to be given instructions in advance and trusted with the rest.');

    /* rover */
    const rover = new THREE.Group();
    rover.add(box(0.34, 0.1, 0.26, dm(RC.alu), 0, 0.16, 0));
    rover.add(box(0.3, 0.05, 0.22, rm(RC.cream, { roughness: 0.6 }), 0, 0.235, 0));
    const mast = new THREE.Group();
    mast.add(cyl(0.012, 0.012, 0.22, dm(RC.steel), 0, 0.11, 0, { segments: 8 }));
    mast.add(box(0.09, 0.06, 0.05, rm(0xe6dfc9), 0, 0.24, 0));
    mast.add(cyl(0.02, 0.02, 0.03, glowMat(RC.skyDeep, 1.1), 0.03, 0.24, 0.03, { segments: 12 }).rotateX(Math.PI / 2));
    mast.position.set(0.1, 0.26, 0);
    rover.add(mast);
    const wheels = [];
    [[-0.12, -0.16], [-0.12, 0.16], [0.12, -0.16], [0.12, 0.16]].forEach(([x, z]) => {
      const w = wheel(0.075, 0.05, { spokes: 5, tread: true });
      w.position.set(x, 0.075, z);
      w.rotation.x = Math.PI / 2;
      rover.add(w);
      wheels.push(w);
    });
    tag(root, rover, 'rover', 'Rover', 'A rover is a machine that must be mostly autonomous whether or not anyone admits it, because its remote operator is always late.');
    tag(root, mast, 'mast', 'Camera mast', 'The science instrument and the driver\'s eyes. Its images arrive minutes after they were taken, which is why they are used for planning, not steering.');

    /* command ghost: where the command thinks the rover is */
    const ghost = new THREE.Group();
    const ghostMesh = box(0.36, 0.12, 0.28, mat(RC.skyDeep, { transparent: true, opacity: 0.3, metalness: 0, roughness: 0.6 }), 0, 0.16, 0);
    ghost.add(ghostMesh);
    tag(root, ghost, 'ghost', 'Predicted position', 'The operator\'s picture of the rover, delayed by the round trip. The gap between this ghost and the real machine is the cost of the link.');

    const linkLine = polyline([[0, 0, 0], [0, 0, 0]], RC.orange, 0.9);
    tag(root, linkLine, 'link', 'Command link', 'Every command travels the same round trip. Latency is not a bug in the link; the link is the physics.');

    /* antenna on the ground, the far end of the loop */
    const dish = new THREE.Group();
    dish.add(cyl(0.03, 0.05, 0.1, dm(RC.steelDark), 0, 0.05, 0, { segments: 14 }));
    const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 10, 0, TAU, 0, Math.PI / 2.4), mat(0xe6dfc9, { side: THREE.DoubleSide, roughness: 0.6 }));
    bowl.rotation.x = Math.PI * 0.85;
    bowl.position.y = 0.16;
    dish.add(bowl);
    dish.position.set(-1.5, 0, -0.9);
    tag(root, dish, 'station', 'Ground station', 'The other end of the loop. It bills by the minute, which is the real reason rovers are given goals rather than joysticks.');

    const read = readout('latency 6 s', { scale: 0.48 });
    read.position.set(0, 0.85, 0);
    root.add(read);
    const chartL = chart(0.8, 0.28, 60, [RC.orange, RC.skyDeep]);
    chartL.position.set(0, 0.05, -1.25);
    chartL.rotation.x = -0.35;
    root.add(chartL);

    /* command packets fly along the link: one dot per in-flight message,
       arriving state.delay seconds after it was sent */
    const packetMeshes = [];
    for (let k = 0; k < 10; k++) {
      const pkt = sph(0.02, glowMat(RC.orange, 1.4), 0, 0.34, 0, { segments: 8 });
      pkt.visible = false;
      root.add(pkt);
      packetMeshes.push(pkt);
    }

    /* the command buffer: what was sent, and when it will act */
    const queue = [];
    let sendTimer = 0;
    let arc = 0;

    param('delay', (v) => { state.delay = clamp(v, 0, 20); });
    param('command', (v) => { state.command = clamp(v, 0, 1); });
    param('speed', (v) => { state.speed = clamp(v, 0.1, 1); });

    animate(root, (dt, t) => {
      /* enqueue the current command every 0.5 s of simulated time */
      sendTimer += dt;
      if (sendTimer > 0.5) {
        sendTimer = 0;
        queue.push({ at: t, value: state.command });
      }
      /* apply whatever has survived the round trip */
      while (queue.length && t - queue[0].at >= state.delay) {
        sim.applied = queue.shift().value;
      }
      if (queue.length > 120) queue.shift();

      const steer = (sim.applied - 0.5) * 2.4;
      sim.heading += steer * dt * 1.5;
      const v = state.speed * 0.5;
      sim.x += Math.cos(sim.heading) * v * dt;
      sim.z += Math.sin(sim.heading) * v * dt;
      if (Math.abs(sim.x) > 1.5) { sim.x = Math.sign(sim.x) * 1.5; sim.heading = Math.PI - sim.heading; }
      if (Math.abs(sim.z) > 1.1) { sim.z = Math.sign(sim.z) * 1.1; sim.heading = -sim.heading; }

      rover.position.set(sim.x, 0, sim.z);
      rover.rotation.y = -sim.heading + Math.PI / 2;
      wheels.forEach((w) => { w.rotation.x += dt * v * 12; });

      /* the ghost extrapolates from the last received telemetry */
      const lag = state.delay * 0.16;
      ghost.position.set(sim.x + Math.cos(sim.heading + lag) * 0.0, 0, sim.z);
      ghost.position.x -= Math.sin(sim.heading) * Math.min(lag, 1.0);
      ghost.position.z += Math.cos(sim.heading) * Math.min(lag, 1.0);
      ghost.rotation.y = rover.rotation.y;
      ghost.visible = state.delay > 0.4;

      linkLine.userData.setPoints([[dish.position.x, 0.22, dish.position.z], [sim.x, 0.3, sim.z]]);

      /* one flying packet per queued command; it reaches the rover exactly
         when the queue would apply it */
      packetMeshes.forEach((m, k) => {
        const pkt = queue[k];
        if (!pkt) { m.visible = false; return; }
        const prog = clamp((t - pkt.at) / Math.max(state.delay, 0.05), 0, 1);
        m.visible = prog < 1;
        m.position.set(
          dish.position.x + (sim.x - dish.position.x) * prog,
          0.34 + Math.sin(prog * Math.PI) * 0.07,
          dish.position.z + (sim.z - dish.position.z) * prog
        );
      });

      chartL.userData.push([clamp(state.command * 2 - 1, -1, 1), clamp(sim.applied * 2 - 1, -1, 1)]);
      read.userData.set('latency ' + state.delay.toFixed(0) + ' s · queued ' + queue.length);

      const b = bag(root);
      b.latency = state.delay;
      b.queued = queue.length;
      b.applied = Number(sim.applied.toFixed(3));
      b.pos = [Number(sim.x.toFixed(2)), Number(sim.z.toFixed(2))];
    });

    return root;
  }
};

/* =============================================================== 218 · TORPEDO */
const Torpedo = {
  id: 'rob-218-torpedo-gyro',
  palette: 'studio',
  zoom: 1.0,
  build({ param }) {
    const root = new THREE.Group();
    const state = { gain: 1.2, disturb: 0.35, speed: 7 };
    const sim = { heading: 0, want: 0, z: 0, x: 0, s: 0 };

    /* water volume + tunnel walls (a towing tank) */
    const tank = new THREE.Group();
    tank.add(box(3.8, 0.03, 2.0, rm(0x6f8fa0, { roughness: 0.9 }), 0, -0.01, 0));
    [-1, 1].forEach((s) => {
      tank.add(box(3.8, 0.7, 0.02, mat(0x7fa6b5, { transparent: true, opacity: 0.16, metalness: 0.1, roughness: 0.2 }), 0, 0.35, s * 1.0));
    });
    tank.add(box(3.8, 0.02, 2.0, mat(0x8fb8c8, { transparent: true, opacity: 0.2, roughness: 0.15 }), 0, 0.7, 0));
    for (let i = -3; i <= 3; i++) tank.add(box(0.02, 0.002, 2.0, rm(0xdfe8e8, { roughness: 0.8 }), i * 0.55, 0.002, 0));
    tag(root, tank, 'tank', 'Towing tank', 'A controlled strip of water. Every control law in this lecture was proved at sea, but it was debugged somewhere exactly like this.');

    /* the torpedo, with one side cut away to the gyro */
    const body = new THREE.Group();
    const shell = cyl(0.11, 0.11, 0.66, dm(0x5c6d70, { roughness: 0.35 }), 0, 0, 0, { segments: 24 });
    shell.rotation.z = Math.PI / 2;
    body.add(shell);
    const nose = cone(0.11, 0.22, dm(0x5c6d70, { roughness: 0.35 }), 0.44, 0, 0, { segments: 24 });
    nose.rotation.z = -Math.PI / 2;
    body.add(nose);
    const prop = propeller(0.09, 3);
    prop.rotation.z = Math.PI / 2;
    prop.position.x = -0.4;
    body.add(prop);
    tag(root, prop, 'propeller', 'Propeller', 'Three blades behind the gyro. The propeller sets the speed that the gyro loop must hold a heading through — disturbance and actuator in one shaft.');

    /* the gyro, exposed */
    const gyro = new THREE.Group();
    gyro.add(cyl(0.055, 0.055, 0.05, dm(RC.brass), 0, 0, 0, { segments: 18 }).rotateZ(Math.PI / 2));
    const wheelG = new THREE.Group();
    wheelG.add(torus(0.045, 0.008, dm(RC.orange), 0, 0, 0, { segments: 22 }).rotateY(Math.PI / 2));
    for (let i = 0; i < 4; i++) {
      const spoke = box(0.006, 0.084, 0.006, dm(RC.steel), 0, 0, 0);
      spoke.rotation.x = (i / 4) * Math.PI;
      wheelG.add(spoke);
    }
    gyro.add(wheelG);
    gyro.add(torus(0.062, 0.004, dm(RC.steelDark), 0, 0, 0, { segments: 24 }).rotateY(Math.PI / 2));
    gyro.position.set(0, 0.0, 0);
    body.add(gyro);
    tag(root, gyro, 'gyro', 'Gyroscope', 'A spinning wheel that refuses to change orientation. Everything else in the torpedo may be pushed around; this is the thing the steering loop trusts.');

    /* tail fins, which are the actual control surfaces */
    const fins = [];
    [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(([fy, fz], i) => {
      const fin = new THREE.Group();
      fin.add(box(0.14, 0.012, 0.1, dm(RC.steelDark), -0.26, 0, 0));
      fin.position.set(0, fy * 0.11, fz * 0.11);
      fin.rotation.x = i < 2 ? 0 : Math.PI / 2;
      body.add(fin);
      fins.push(fin);
    });
    body.position.set(0, 0.32, 0);
    tag(root, body, 'torpedo', 'Torpedo body', 'A cylinder, a motor and a control surface. Almost all of its complexity is in keeping a straight line, which is the problem that made guided vehicles possible.');

    /* heading reference arc */
    const ref = new THREE.Group();
    for (let i = -4; i <= 4; i++) {
      ref.add(box(0.012, 0.004, 0.06, rm(0xdfe8e8, { roughness: 0.8 }), i * 0.3, 0.36, -1.0));
    }
    tag(root, ref, 'bearing', 'Bearing scale', 'The angle being held. A gyro gives heading without any external reference, which is why it works underwater where nothing else does.');

    const trailLine = trail(RC.orange, 220, 0.85);
    root.add(trailLine);

    const read = readout('hdg 0.0° · err 0.0°', { scale: 0.48 });
    read.position.set(0, 0.95, -0.6);
    root.add(read);
    const chartH = chart(0.8, 0.3, 70, [RC.lime, RC.orange, RC.skyDeep]);
    chartH.position.set(0.9, 0.55, -0.9);
    chartH.rotation.x = -0.4;
    root.add(chartH);

    param('gain', (v) => { state.gain = clamp(v, 0, 3); });
    param('disturb', (v) => { state.disturb = clamp(v, 0, 1); });
    param('speed', (v) => { state.speed = clamp(v, 1, 12); });

    animate(root, (dt, t) => {
      const dtc = Math.min(dt, 1 / 30);
      /* the disturbance is a slow roll plus a periodic swell */
      const d = state.disturb * (0.5 + 0.5 * Math.sin(t * 0.6) * Math.cos(t * 0.17));
      const err = sim.want - sim.heading;
      const cmd = clamp(err * state.gain * 1.6 - sim.heading * 0.6, -0.6, 0.6);
      /* yaw dynamics: the fin response scales with speed through water */
      const authority = clamp(state.speed / 8, 0.15, 1.6);
      sim.heading += (cmd * authority * 2 + d * 0.9) * dtc;
      sim.want = Math.sin(t * 0.11) * 0.9;

      const v = state.speed * 0.16;
      sim.x += Math.cos(sim.heading) * 0 + v * dt;
      sim.z = Math.sin(sim.heading) * 0.55 * -1;
      if (sim.x > 1.7) { sim.x -= 3.4; sim.s = 0; }
      sim.s += v * dt;

      body.position.set(sim.x, 0.32 + Math.sin(t * 0.7) * 0.01, sim.z);
      body.rotation.y = -sim.heading;
      body.rotation.z = Math.sin(t * 1.1) * 0.02;
      prop.rotation.x += dt * (4 + state.speed * 1.6);
      wheelG.rotation.x += dt * 42;

      /* the tail fins deflect with the command */
      fins.forEach((f, i) => {
        if (i < 2) f.rotation.z = cmd * 0.5;
        else f.rotation.x = Math.PI / 2 + cmd * -0.5;
      });

      trailLine.userData.push(sim.x, 0.32, sim.z);
      chartH.userData.push([clamp(-sim.heading, -1, 1), clamp(cmd, -1, 1), clamp(d * 2 - 1, -1, 1)]);
      read.userData.set('hdg ' + (sim.heading * 57.3).toFixed(1) + '° · err ' + (err * 57.3).toFixed(1) + '° · rudder ' + cmd.toFixed(2));

      const b = bag(root);
      b.heading = Number(sim.heading.toFixed(3));
      b.command = Number(cmd.toFixed(3));
      b.disturbance = Number(d.toFixed(3));
      b.authority = Number(authority.toFixed(2));
    });

    return root;
  }
};

/* ================================================================ 219 · TROT */
const Trot = {
  id: 'rob-219-quadruped-trot',
  palette: 'studio',
  zoom: 1.0,
  build({ param }) {
    const root = new THREE.Group();
    root.add(labFloor(3.4, 2.2, 0xdfe3dc));

    const state = { gait: 1.6, stride: 0.55, duty: 0.62 };

    /* body */
    const body = new THREE.Group();
    body.add(box(0.5, 0.13, 0.24, dm(RC.alu), 0, 0.42, 0));
    body.add(box(0.46, 0.09, 0.2, dm(RC.orange, { roughness: 0.5 }), 0, 0.47, 0));
    body.add(box(0.12, 0.05, 0.14, rm(0x2b3f4a), 0.26, 0.44, 0));
    body.add(cyl(0.014, 0.014, 0.1, dm(RC.steel), -0.2, 0.56, 0.06, { segments: 8 }));
    body.add(sph(0.02, glowMat(RC.lime, 1.3), -0.2, 0.62, 0.06, { segments: 10 }));
    tag(root, body, 'body', 'Body', 'A rigid mass on four legs. Legged locomotion is the art of letting that mass fall forward and catching it, over and over, four times a cycle.');

    /* legs: hip (yaw) → shoulder (pitch) → knee (pitch) → foot */
    const CORNERS = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
    const legs = [];
    CORNERS.forEach(([sx, sz], i) => {
      const hip = new THREE.Group();
      hip.position.set(sx * 0.2, 0.42, sz * 0.11);
      body.add(hip);
      hip.add(cyl(0.032, 0.032, 0.07, dm(RC.steelDark), 0, 0, 0, { segments: 14 }).rotateX(Math.PI / 2));

      const upper = new THREE.Group();
      hip.add(upper);
      upper.add(box(0.035, 0.17, 0.045, dm(RC.carbon), 0, -0.085, 0));
      upper.add(cyl(0.02, 0.02, 0.05, dm(RC.brass), 0, -0.02, 0, { segments: 12 }).rotateZ(Math.PI / 2));

      const knee = new THREE.Group();
      knee.position.y = -0.17;
      upper.add(knee);
      knee.add(cyl(0.024, 0.024, 0.05, dm(RC.steelDark), 0, 0, 0, { segments: 12 }).rotateX(Math.PI / 2));
      const lower = new THREE.Group();
      knee.add(lower);
      lower.add(box(0.028, 0.2, 0.034, dm(RC.alu), 0, -0.1, 0));
      const foot = sph(0.028, rm(0x2b3f4a, { roughness: 0.85 }), 0, -0.21, 0, { segments: 10 });
      lower.add(foot);

      legs.push({ hip, upper, knee, lower, foot, sx, sz, phase: (i === 0 || i === 3) ? 0 : 0.5, name: ['front-left', 'front-right', 'rear-left', 'rear-right'][i] });
    });
    const LEG_TXT = 'Three joints and a foot, arranged so the foot can be placed almost anywhere under the hip. Disposable complexity, in exchange for terrain.';
    tag(root, legs[0].lower, 'leg', 'Front-left leg', LEG_TXT);
    tag(root, legs[1].lower, 'leg-front-right', 'Front-right leg', LEG_TXT);
    tag(root, legs[2].lower, 'leg-rear-left', 'Rear-left leg', LEG_TXT);
    tag(root, legs[3].lower, 'leg-rear-right', 'Rear-right leg', LEG_TXT);

    /* the idealised inverted pendulum: COM path */
    const comTrail = trail(RC.skyDeep, 200, 0.85);
    root.add(comTrail);
    const chartC = chart(0.8, 0.28, 70, [RC.lime, RC.skyDeep]);
    chartC.position.set(0, 0.04, -0.95);
    chartC.rotation.x = -0.35;
    root.add(chartC);

    const read = readout('trot · duty 0.62', { scale: 0.46 });
    read.position.set(0, 0.9, 0);
    root.add(read);

    /* stepping stones, so progress is legible */
    const track = new THREE.Group();
    for (let i = -4; i <= 4; i++) {
      track.add(box(0.22, 0.03, 0.9, rm(0xcfd6cc, { roughness: 0.95 }), i * 0.36, 0.015, 0));
    }
    tag(root, track, 'terrain', 'Stepping strip', 'A flat strip is the easy case. It is used here so that the gait, not the ground, is what changes when you move a slider.');

    let t0 = 0;
    let travel = 0;

    param('gait', (v) => { state.gait = clamp(v, 0.5, 3); });
    param('stride', (v) => { state.stride = clamp(v, 0.2, 1); });
    param('duty', (v) => { state.duty = clamp(v, 0.4, 0.9); });

    animate(root, (dt, t) => {
      t0 += dt * state.gait;
      const period = TAU;
      const phaseOf = (leg) => (t0 / period + leg.phase) % 1;

      let stanceCount = 0;
      legs.forEach((leg) => {
        const p = phaseOf(leg);
        const inStance = p < state.duty;
        if (inStance) stanceCount += 1;

        /* swing: lift and reach forward; stance: drive backwards */
        const f = p < state.duty ? (p / state.duty) : ((p - state.duty) / (1 - state.duty));
        const sweep = state.stride * 0.34;
        const x = inStance ? lerp(sweep, -sweep, f) : lerp(-sweep, sweep, f);
        const lift = inStance ? 0 : Math.sin(f * Math.PI) * 0.1 * state.stride;

        leg.upper.rotation.z = lerp(-0.5, -0.05, state.stride) + (inStance ? -0.05 : 0.15) * Math.sin(f * Math.PI);
        leg.knee.rotation.z = lerp(1.0, 0.5, state.stride) - lift * 2.2;
        leg.hip.rotation.x = -x * 1.4;
        leg.hip.rotation.y = x * (leg.sz > 0 ? 0.3 : -0.3);
        leg.lower.rotation.z = lift * 1.6;
        leg.foot.position.y = -0.21 - lift * 0.2;

        if (inStance) {
          leg.foot.userData.stance = true;
        } else {
          leg.foot.userData.stance = false;
        }
      });

      /* body bob follows the duty factor: the more time spent in stance, the
         smaller the vertical excursion */
      const bob = Math.sin(t0 * 2) * 0.012 * (1.3 - state.duty);
      body.position.y = bob;
      body.rotation.z = Math.sin(t0) * 0.02;
      body.position.x = Math.sin(t0 * 0.5) * 0.02;

      travel += dt * state.gait * state.stride * 0.24;
      const wobbleX = Math.sin(travel * 6) * 0.01;
      comTrail.userData.push(wobbleX, 0.4 + bob, 0);

      chartC.userData.push([clamp(bob * 30, -1, 1), clamp((stanceCount / 4) * 2 - 1, -1, 1)]);
      const sway = Math.abs(body.rotation.z) * 57.3;
      read.userData.set('trot · ' + stanceCount + ' in stance · v ' + (state.gait * state.stride * 0.24).toFixed(2) + ' · sway ' + sway.toFixed(1) + '°');

      const b = bag(root);
      b.stance = stanceCount;
      b.sway = Number(sway.toFixed(3));
      b.speed = Number((state.gait * state.stride * 0.24).toFixed(3));
      b.bob = Number(bob.toFixed(4));
      b.duty = state.duty;
    });

    return root;
  }
};

/* =============================================================== 220 · SWARM */
const Swarm = {
  id: 'rob-220-flocking',
  palette: 'studio',
  zoom: 1.0,
  build({ param }) {
    const root = new THREE.Group();
    root.add(labFloor(3.6, 2.8, 0xe1e5dd));

    const state = { count: 18, separation: 0.8, cohesion: 0.6 };
    const MAX = 40;
    const W = 1.65;
    const D = 1.25;

    /* the agents, drawn as small wedges so headings are readable */
    const geo = new THREE.ConeGeometry(0.045, 0.13, 5);
    const inst = new THREE.InstancedMesh(geo, dm(RC.orange, { roughness: 0.45 }), MAX);
    inst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    root.add(inst);
    tag(root, inst, 'agents', 'Agents', 'Each one knows only its neighbours: no leader, no map, no plan. The group behaviour is a side effect of three local rules, which is the entire thesis.');

    /* the three rules, drawn as vectors on one nominated agent */
    const leader = new THREE.Group();
    leader.add(sph(0.05, mat(RC.orange, { transparent: true, opacity: 0.35, metalness: 0 }), 0, 0, 0, { segments: 12 }));
    tag(root, leader, 'rules', 'Local rules', 'Separation, alignment and cohesion. Change the weights and the flock changes species: too much separation and it shatters, too little and it collapses to a point.');

    const neighbours = [];
    for (let i = 0; i < 5; i++) {
      const ring = torus(0.09, 0.004, RC.skyDeep, 0, 0, 0, { segments: 18 });
      ring.rotation.x = -Math.PI / 2;
      neighbours.push(ring);
      root.add(ring);
    }
    const SEP = new THREE.Group();
    tag(root, SEP, 'neighbourhood', 'Neighbourhood', 'The set of agents close enough to matter. Its radius is a design choice: too small and the flock is blind, too large and every agent is influenced by the whole world.');

    const rnd = rng(31415);
    const agents = [];
    for (let i = 0; i < MAX; i++) {
      agents.push({
        x: (rnd() - 0.5) * 2.4,
        z: (rnd() - 0.5) * 1.8,
        vx: (rnd() - 0.5) * 0.2,
        vz: (rnd() - 0.5) * 0.2
      });
    }

    const read = readout('18 agents · polarisation 0.00', { scale: 0.5 });
    read.position.set(0, 0.6, 0);
    root.add(read);
    const chartP = chart(0.8, 0.28, 70, [RC.lime, RC.skyDeep, RC.orange]);
    chartP.position.set(0, 0.05, -1.5);
    chartP.rotation.x = -0.35;
    root.add(chartP);

    /* a moving hazard the flock must avoid without being told to */
    const hazard = new THREE.Group();
    hazard.add(cyl(0.1, 0.12, 0.14, dm(0xe2603c, { roughness: 0.4 }), 0, 0.07, 0, { segments: 18 }));
    hazard.add(cyl(0.14, 0.14, 0.01, mat(0xe2603c, { transparent: true, opacity: 0.3, metalness: 0 }), 0, 0.005, 0, { segments: 24 }));
    tag(root, hazard, 'hazard', 'Intruder', 'Something in the environment that is not part of the flock. Local avoidance is enough: no agent needs to know what it is, only that it is close.');

    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const scl = new THREE.Vector3(1, 1, 1);
    const tmp = new THREE.Vector3();

    param('count', (v) => { state.count = clamp(Math.round(v), 6, MAX); });
    param('separation', (v) => { state.separation = clamp(v, 0, 2); });
    param('cohesion', (v) => { state.cohesion = clamp(v, 0, 2); });

    animate(root, (dt, t) => {
      const dtc = Math.min(dt, 1 / 30);
      const n = state.count;
      const radius = 0.34;
      const hx = Math.cos(t * 0.4) * 1.1;
      const hz = Math.sin(t * 0.55) * 0.8;

      for (let i = 0; i < MAX; i++) {
        const a = agents[i];
        if (i >= n) continue;
        let sepX = 0, sepZ = 0, aliX = 0, aliZ = 0, cohX = 0, cohZ = 0, near = 0, avoidX = 0, avoidZ = 0;

        for (let j = 0; j < n; j++) {
          if (i === j) continue;
          const b = agents[j];
          const dx = a.x - b.x;
          const dz = a.z - b.z;
          const dist = Math.hypot(dx, dz);
          if (dist < radius && dist > 1e-4) {
            sepX += (dx / dist) * (1 - dist / radius);
            sepZ += (dz / dist) * (1 - dist / radius);
            aliX += b.vx;
            aliZ += b.vz;
            cohX += b.x;
            cohZ += b.z;
            near += 1;
          }
        }
        if (near) {
          aliX /= near; aliZ /= near;
          cohX = cohX / near - a.x;
          cohZ = cohZ / near - a.z;
        }

        /* hazard avoidance is a fourth local rule, and it needs no memory */
        const hdx = a.x - hx;
        const hdz = a.z - hz;
        const hd = Math.hypot(hdx, hdz);
        if (hd < 0.55 && hd > 1e-4) {
          avoidX = (hdx / hd) * (1 - hd / 0.55) * 2.2;
          avoidZ = (hdz / hd) * (1 - hd / 0.55) * 2.2;
        }

        const ax = sepX * state.separation * 3.2 + aliX * 0.7 + cohX * state.cohesion * 2.0 + avoidX;
        const az = sepZ * state.separation * 3.2 + aliZ * 0.7 + cohZ * state.cohesion * 2.0 + avoidZ;
        a.vx = clamp(a.vx + ax * dtc * 3, -0.7, 0.7);
        a.vz = clamp(a.vz + az * dtc * 3, -0.7, 0.7);
        const sp = Math.hypot(a.vx, a.vz);
        const want = 0.34;
        if (sp > 1e-4) {
          a.vx = (a.vx / sp) * damp(sp, want, 2.4, dtc);
          a.vz = (a.vz / sp) * damp(sp, want, 2.4, dtc);
        }
        a.x += a.vx * dtc;
        a.z += a.vz * dtc;
        if (Math.abs(a.x) > W) { a.x = Math.sign(a.x) * W; a.vx *= -0.7; }
        if (Math.abs(a.z) > D) { a.z = Math.sign(a.z) * D; a.vz *= -0.7; }

        e.set(0, Math.atan2(a.vx, a.vz), 0);
        q.setFromEuler(e);
        tmp.set(a.x, 0.06, a.z);
        m4.compose(tmp, q, scl);
        inst.setMatrixAt(i, m4);
      }
      for (let i = n; i < MAX; i++) {
        m4.compose(tmp.set(0, -9, 0), q, scl);
        inst.setMatrixAt(i, m4);
      }
      inst.instanceMatrix.needsUpdate = true;

      hazard.position.set(hx, 0, hz);

      /* polarisation: how aligned is the flock? */
      let sumX = 0, sumZ = 0;
      for (let i = 0; i < n; i++) {
        const sp = Math.hypot(agents[i].vx, agents[i].vz) || 1;
        sumX += agents[i].vx / sp;
        sumZ += agents[i].vz / sp;
      }
      const polar = Math.hypot(sumX, sumZ) / Math.max(1, n);

      /* mark the first agent's neighbourhood, so the local rule is visible */
      const a0 = agents[0];
      leader.position.set(a0.x, 0.06, a0.z);
      let k = 0;
      for (let j = 1; j < n && k < neighbours.length; j++) {
        const d = Math.hypot(agents[j].x - a0.x, agents[j].z - a0.z);
        if (d < 0.34) {
          neighbours[k].position.set(agents[j].x, 0.005, agents[j].z);
          neighbours[k].visible = true;
          k += 1;
        }
      }
      for (; k < neighbours.length; k++) neighbours[k].visible = false;

      /* mean nearest-neighbour distance: order on a second axis */
      let nnSum = 0, nnCount = 0;
      for (let i = 0; i < n; i++) {
        let best = Infinity;
        for (let j = 0; j < n; j++) {
          if (i === j) continue;
          const dd = Math.hypot(agents[i].x - agents[j].x, agents[i].z - agents[j].z);
          if (dd < best) best = dd;
        }
        if (best < Infinity) { nnSum += best; nnCount += 1; }
      }
      const nn = nnCount ? nnSum / nnCount : 0;
      chartP.userData.push([polar * 2 - 1, clamp(state.separation - state.cohesion, -1, 1), clamp(nn * 4 - 1, -1, 1)]);
      read.userData.set(n + ' agents · polarisation ' + polar.toFixed(2) + ' · nn ' + nn.toFixed(2));

      const b = bag(root);
      b.count = n;
      b.polarisation = Number(polar.toFixed(3));
      b.hazard = [Number(hx.toFixed(2)), Number(hz.toFixed(2))];
      b.alignment = Number(polar.toFixed(3));
      b.nearest = Number(nn.toFixed(3));
    });

    return root;
  }
};

export const ROB_MODELS_E = {
  217: Delay,
  218: Torpedo,
  219: Trot,
  220: Swarm
};
