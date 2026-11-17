// TTC Robotics — models 213–216
//   213  Robots in the hospital (corridor traffic, yielding)
//   214  Robot cars: speed versus safety (cruise control on a hill)
//   215  Aerial robots and the autopilot (hover control)
//   216  Underwater robots: water and electronics (depth control)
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

/* ============================================================ 213 · CORRIDOR */
const Corridor = {
  id: 'rob-213-hospital-corridor',
  palette: 'studio',
  zoom: 1.0,
  build({ param }) {
    const root = new THREE.Group();
    const L = 3.6;
    const W = 1.8;

    const state = { people: 4, speed: 0.8, risk: 0.4 };

    /* corridor */
    const walls = new THREE.Group();
    const wallMat = rm(0xe9eae2, { roughness: 0.92 });
    walls.add(box(L, 1.0, 0.06, wallMat, 0, 0.5, -W / 2));
    walls.add(box(L, 1.0, 0.06, wallMat, 0, 0.5, W / 2));
    for (let i = -2; i <= 2; i++) {
      walls.add(box(0.24, 0.44, 0.02, rm(0xbfd0cf, { roughness: 0.4, metalness: 0.2 }), i * 0.68, 0.55, -W / 2 + 0.04));
      walls.add(box(0.24, 0.44, 0.02, rm(0xbfd0cf, { roughness: 0.4, metalness: 0.2 }), i * 0.68, 0.55, W / 2 - 0.04));
    }
    walls.add(box(L, 0.02, W, rm(0xc9cdc4, { roughness: 0.9 }), 0, 0.005, 0));
    tag(root, walls, 'corridor', 'Corridor', 'A narrow shared space with no side exits. Almost everything hard about hospital robotics is here: limited width, unpredictable people, and no option to go around.');

    /* handrails read as scale */
    [-1, 1].forEach((s) => {
      const rail = cyl(0.012, 0.012, L, dm(RC.steel), 0, 0.6, s * (W / 2 - 0.08), { segments: 8 });
      rail.rotation.z = Math.PI / 2;
      walls.add(rail);
    });

    /* courier robot */
    const robot = new THREE.Group();
    robot.add(box(0.34, 0.34, 0.3, rm(RC.cream, { roughness: 0.55 }), 0, 0.26, 0));
    robot.add(box(0.35, 0.03, 0.31, dm(RC.orange), 0, 0.44, 0));
    robot.add(box(0.3, 0.16, 0.02, rm(0x2b3f4a), 0, 0.3, 0.16));
    robot.add(cyl(0.05, 0.05, 0.02, glowMat(RC.lime, 1.2), 0.12, 0.44, 0.06, { segments: 14 }));
    const driveWheels = new THREE.Group();
    robot.add(driveWheels);
    [[-0.12, -0.1], [-0.12, 0.1], [0.12, -0.1], [0.12, 0.1]].forEach(([x, z]) => {
      const w = wheel(0.045, 0.024, { spokes: 5 });
      w.position.set(x, 0.045, z);
      w.rotation.x = Math.PI / 2;
      driveWheels.add(w);
    });
    tag(root, driveWheels, 'drive-wheels', 'Drive wheels', 'Differential pair plus casters. The wheels are where the robot meets the floor plan: speed limits here are why hospital deliveries are scheduled, not dispatched.');
    const ring = lidar(0.45);
    ring.position.set(0, 0.5, 0);
    robot.add(ring);
    tag(root, ring, 'lidar-ring', 'Lidar ring', 'The spinning head. Everything up here is negotiation hardware: detect, predict, yield. Everything below is just getting from A to B.');
    tag(root, robot, 'courier', 'Courier robot', 'Cart-sized, slow, and carrying something someone is waiting for. Its social problem is not detection but negotiation: who yields, and how legibly.');

    /* pedestrians */
    const people = [];
    const personMat = [rm(0x7fa6b5), rm(0xb08a6a), rm(0x8fae83), rm(0xc98f8f), rm(0x9a9ab0), rm(0xbfae7a), rm(0x87a0a8), rm(0xb0a0c0)];
    for (let i = 0; i < 8; i++) {
      const p = new THREE.Group();
      p.add(cyl(0.05, 0.06, 0.3, personMat[i], 0, 0.34, 0, { segments: 12 }));
      p.add(sph(0.05, rm(0xd8bfa6), 0, 0.56, 0, { segments: 14 }));
      p.add(cyl(0.035, 0.03, 0.19, rm(0x3d4a4f), 0, 0.1, 0, { segments: 10 }));
      p.visible = false;
      root.add(p);
      people.push({ obj: p, x: 0, z: 0, dir: 1, speed: 0.4 + i * 0.03, phase: i });
    }
    tag(root, people[0].obj, 'people', 'Pedestrians', 'Other agents with their own goals. They are not obstacles: they react, they queue, and they will walk through a gap the robot leaves for them.');

    /* safety margin rings */
    const rings = new THREE.Group();
    const ringGeo = torus(0.3, 0.006, RC.amber, 0, 0.01, 0, { segments: 30 });
    ringGeo.rotation.x = -Math.PI / 2;
    rings.add(ringGeo);
    robot.add(rings);
    tag(root, rings, 'margin', 'Safety margin', 'The distance the robot insists on keeping. Under-confident robots stop constantly; over-confident ones cause the incident reports.');

    const read = readout('gap 0.00 m · 0 yields', { scale: 0.46 });
    read.position.set(0, 0.95, 0);
    root.add(read);

    let rx = -L / 2 + 0.35;
    let yields = 0;
    let stopping = false;
    let gap = 9;
    let waitTimer = 0;

    param('people', (v) => { state.people = clamp(Math.round(v), 0, 8); });
    param('speed', (v) => { state.speed = clamp(v, 0.3, 1.5); });
    param('risk', (v) => { state.risk = clamp(v, 0, 1); });

    animate(root, (dt, t) => {
      const margin = lerp(0.5, 0.16, state.risk);
      rings.scale.setScalar(margin / 0.3);

      /* pedestrians */
      const active = Math.min(8, state.people);
      let nearest = 9;
      people.forEach((p, i) => {
        p.obj.visible = i < active;
        if (i >= active) return;
        /* each walks the corridor, turning round at the ends; timing offsets keep
           the traffic unsynchronised the way a real ward is */
        const period = (L - 0.5) / p.speed;
        const u = ((t * (0.5 + i * 0.07) + i * 0.37) % (period * 2)) / period;
        const fwd = u <= 1;
        const uu = fwd ? u : 2 - u;
        p.x = -L / 2 + 0.25 + uu * (L - 0.5);
        p.z = (i % 2 ? 1 : -1) * (0.18 + (i % 3) * 0.12);
        p.dir = fwd ? 1 : -1;
        p.obj.position.set(p.x, 0, p.z);
        p.obj.rotation.y = p.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
        p.obj.children[2].rotation.x = Math.sin(t * 8 + i) * 0.4;
        const d = Math.hypot(p.x - rx, p.z - 0.0);
        if (d < nearest) nearest = d;
      });
      gap = damp(gap, nearest, 8, dt);

      /* the robot yields when a person is inside the margin, and only then */
      stopping = active > 0 && gap < margin;
      const v = stopping ? 0 : state.speed * 0.42;
      if (stopping) {
        waitTimer += dt;
        if (waitTimer > 0.6) { yields += 1; waitTimer = 0; }
      } else {
        waitTimer = 0;
        rx += v * dt;
      }
      if (rx > L / 2 - 0.3) rx = -L / 2 + 0.3;

      robot.position.set(rx, 0, 0);
      robot.rotation.y = Math.PI / 2;
      read.userData.set('gap ' + gap.toFixed(2) + ' m · ' + yields + ' yields');

      const b = bag(root);
      b.gap = Number(gap.toFixed(3));
      b.yields = yields;
      b.stopped = stopping;
      b.people = active;
    });

    return root;
  }
};

/* ================================================================ 214 · CAR */
const CruiseCar = {
  id: 'rob-214-cruise-control',
  palette: 'studio',
  zoom: 1.0,
  build({ param }) {
    const root = new THREE.Group();
    const state = { kp: 1.6, ki: 0.4, kd: 0.3, hill: 3 };
    const sim = { v: 0.6, integ: 0, s: 0, measured: 0.6, u: 0 };

    /* road: a strip whose pitch follows the hill slider */
    const road = new THREE.Group();
    road.add(box(4.6, 0.04, 1.5, rm(0x4a5450, { roughness: 0.95 }), 0, 0, 0));
    for (let i = -22; i <= 22; i++) {
      road.add(box(0.1, 0.004, 0.03, rm(0xe6dfc9, { roughness: 0.9 }), i * 0.1, 0.023, 0));
    }
    [-0.7, 0.7].forEach((z) => {
      for (let i = -11; i <= 11; i++) road.add(box(0.22, 0.006, 0.05, rm(0xe6dfc9, { roughness: 0.9 }), i * 0.2, 0.022, z));
    });
    tag(root, road, 'road', 'Road with a grade', 'A slope is a standing disturbance: gravity adds or removes acceleration whether the controller knows about it or not. I is what pays for it.');

    /* car */
    const car = new THREE.Group();
    car.add(box(0.8, 0.16, 0.42, dm(0x3f5f6b, { roughness: 0.35 }), 0, 0.16, 0));
    car.add(box(0.44, 0.14, 0.38, dm(0x33505a, { roughness: 0.3 }), -0.06, 0.29, 0));
    car.add(box(0.4, 0.1, 0.34, mat(RC.glass, { transparent: true, opacity: 0.5, roughness: 0.15 }), -0.06, 0.3, 0));
    const wheelSet = new THREE.Group();
    car.add(wheelSet);
    [[-0.26, -0.19], [-0.26, 0.19], [0.26, -0.19], [0.26, 0.19]].forEach(([x, z]) => {
      const w = wheel(0.075, 0.045, { spokes: 6 });
      w.position.set(x, 0.075, z);
      w.rotation.x = Math.PI / 2;
      wheelSet.add(w);
    });
    tag(root, wheelSet, 'wheel-set', 'Wheel set', 'Four wheels on open differentials. Cruise control never touches them — which is exactly why the loop can be tuned on a bench model first.');
    const sensor = cameraModule(0.09);
    sensor.position.set(0.34, 0.28, 0);
    car.add(sensor);
    tag(root, sensor, 'camera-pod', 'Camera pod', 'The speed sensor, mounted where the dash camera sits on a road car. It measures the body, not the wheels: no encoder noise, only lag.');
    tag(root, car, 'car', 'Test vehicle', 'A wheeled body with a speed sensor. The interesting question is not how fast it can go but how it behaves when the road stops agreeing with it.');

    const radar = new THREE.Group();
    radar.add(cone(0.28, 0.5, mat(RC.sky, { transparent: true, opacity: 0.22, metalness: 0 }), 0.55, 0.2, 0, { segments: 20 }));
    radar.children[0].rotation.z = -Math.PI / 2;
    car.add(radar);
    tag(root, radar, 'sensor-cone', 'Forward sensor', 'Looks ahead for the vehicle in front. Cruise control is a speed loop; adaptive cruise is a speed loop wrapped around a distance loop.');

    /* speedometer arc + chart */
    const chartS = chart(0.9, 0.32, 80, [RC.orange, RC.skyDeep, RC.lime]);
    chartS.position.set(0, 0.55, -1.0);
    chartS.rotation.x = -0.4;
    root.add(chartS);
    const read = readout('v 0.60 · target 1.00', { scale: 0.5 });
    read.position.set(0, 0.95, 0);
    root.add(read);

    param('kp', (v) => { state.kp = clamp(v, 0, 5); });
    param('ki', (v) => { state.ki = clamp(v, 0, 2); });
    param('kd', (v) => { state.kd = clamp(v, 0, 2); });
    param('hill', (v) => { state.hill = clamp(v, -8, 8); });

    animate(root, (dt, t) => {
      const dtc = Math.min(dt, 1 / 30);
      const slope = state.hill * (Math.PI / 180);
      road.rotation.z = slope;

      const target = 1.0;                     /* units/s */
      const err = target - sim.measured;
      sim.integ = clamp(sim.integ + err * dtc, -2, 2);
      const u = clamp(state.kp * err + state.ki * sim.integ - state.kd * (sim.measured - sim.v) * 8, -2, 2);
      sim.u = u;

      /* plant: mass, drag and the gravity component of the grade */
      const accel = u * 1.4 - 0.55 * sim.v - Math.sin(slope) * 2.2;
      sim.v += accel * dtc;
      sim.s += sim.v * dtc;
      /* the speedometer is noisy and slightly lagged */
      sim.measured = damp(sim.measured, sim.v * (1 + Math.sin(t * 9) * 0.01), 6, dt);

      if (sim.s > 2.0) sim.s -= 4.0;
      /* ride the rotated road plane: x and y both follow the grade */
      car.position.set(sim.s * Math.cos(slope), 0.02 + sim.s * Math.sin(slope), 0);
      car.rotation.z = slope;

      chartS.userData.push([clamp((sim.measured - 1) * 2, -1, 1), clamp(-Math.sin(slope) * 2, -1, 1), clamp(sim.u / 2, -1, 1)]);
      read.userData.set('v ' + sim.v.toFixed(2) + ' · throttle ' + sim.u.toFixed(2));

      const b = bag(root);
      b.speed = Number(sim.v.toFixed(3));
      b.error = Number(err.toFixed(3));
      b.grade = state.hill;
      b.integral = Number(sim.integ.toFixed(3));
    });

    return root;
  }
};

/* =============================================================== 215 · HOVER */
const Hover = {
  id: 'rob-215-hover-control',
  palette: 'studio',
  zoom: 1.0,
  build({ param }) {
    const root = new THREE.Group();
    root.add(labFloor(3.2, 2.4, 0xdfe4dc));

    const state = { thrust: 0.62, wind: 0.25, gain: 1.1 };
    const sim = { y: 0.9, vy: 0, x: 0, vx: 0, roll: 0, pitch: 0 };

    /* target altitude ring */
    const target = new THREE.Group();
    target.add(marker(RC.lime, 0.22));
    target.children[0].rotation.x = -Math.PI / 2;
    target.position.set(0, 1.3, 0);
    tag(root, target, 'setpoint', 'Altitude setpoint', 'Hover is one number held constant. Every autopilot trick — position hold, return to home, waypoint following — is built on top of this single loop working.');

    /* quadrotor */
    const quad = new THREE.Group();
    quad.add(box(0.24, 0.05, 0.24, dm(RC.carbon), 0, 0, 0));
    quad.add(box(0.18, 0.07, 0.16, rm(RC.orange, { roughness: 0.5 }), 0, -0.06, 0));
    quad.add(box(0.1, 0.03, 0.12, rm(0x2b3f4a), 0, 0.04, 0));
    const rotors = [];
    const rotorSet = new THREE.Group();
    quad.add(rotorSet);
    [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([sx, sz], i) => {
      const arm = box(0.3, 0.022, 0.032, dm(RC.carbon), sx * 0.14, 0, 0);
      arm.rotation.y = sz * sx > 0 ? Math.PI / 4 : -Math.PI / 4;
      rotorSet.add(arm);
      const motor = cyl(0.028, 0.028, 0.05, dm(RC.steelDark), sx * 0.2, 0.02, sz * 0.2, { segments: 16 });
      rotorSet.add(motor);
      const prop = propeller(0.16, 2);
      prop.position.set(sx * 0.2, 0.05, sz * 0.2);
      rotorSet.add(prop);
      rotors.push({ prop, dir: i % 2 ? 1 : -1, sx, sz });
    });
    tag(root, rotorSet, 'rotor-set', 'Rotor set', 'Two clockwise, two counter-clockwise. The X-frame exists so the four thrusts can be unbalanced into roll, pitch and yaw — nothing on this aircraft points anywhere.');
    const legs = new THREE.Group();
    [[-0.08, -0.08], [0.08, -0.08], [-0.08, 0.08], [0.08, 0.08]].forEach(([x, z]) => {
      legs.add(cyl(0.006, 0.006, 0.12, dm(RC.carbon), x, -0.11, z, { segments: 6 }));
    });
    quad.add(legs);
    tag(root, legs, 'skids', 'Landing legs', 'Four carbon pins. They are the only part of the aircraft that touches anything, and they define the one altitude where the controller is allowed to be rough.');
    quad.position.set(0, sim.y, 0);
    tag(root, quad, 'airframe', 'Quadrotor', 'Four rotors in an X. It is unstable in every axis by construction — all the stability lives in the flight controller, not in the machine.');

    /* ground shadow + downwash */
    const shadowDisc = new THREE.Mesh(
      new THREE.CircleGeometry(0.28, 24),
      new THREE.MeshBasicMaterial({ color: 0x2b3a33, transparent: true, opacity: 0.18 })
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = 0.003;
    root.add(shadowDisc);

    /* wind arrows */
    const windArrows = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const a = arrow([-1.3, 0.4 + i * 0.35, -0.7 + i * 0.1], [-0.6, 0.4 + i * 0.35, -0.7 + i * 0.1], RC.skyDeep, { headLength: 0.07, radius: 0.008 });
      windArrows.add(a);
    }
    tag(root, windArrows, 'wind', 'Wind', 'A disturbance the controller cannot measure directly. The aircraft only knows it is being pushed because its position starts to drift.');

    const chartA = chart(0.9, 0.34, 80, [RC.lime, RC.skyDeep, RC.orange]);
    chartA.position.set(0, 0.06, -0.95);
    chartA.rotation.x = -0.4;
    root.add(chartA);
    const read = readout('alt 0.90 · thr 0.62', { scale: 0.5 });
    read.position.set(0, 1.85, 0);
    root.add(read);

    param('thrust', (v) => { state.thrust = clamp(v, 0, 1.2); });
    param('wind', (v) => { state.wind = clamp(v, 0, 1); });
    param('gain', (v) => { state.gain = clamp(v, 0, 3); });

    animate(root, (dt, t) => {
      const dtc = Math.min(dt, 1 / 30);
      const desired = 1.3;
      const err = desired - sim.y;
      /* thrust slider is the trim: it sets the equilibrium, the PD loop the rest */
      const collective = state.thrust * 1.0 + state.gain * (err * 2.4 - sim.vy * 1.5);
      const accel = clamp(collective, -0.4, 1.4) * 5.2 - 9.81 * 0.52;
      sim.vy += accel * dtc;
      sim.y += sim.vy * dtc;
      if (sim.y < 0.16) { sim.y = 0.16; sim.vy = Math.max(0, sim.vy) * -0.15; }
      if (sim.y > 2.1) { sim.y = 2.1; sim.vy = Math.min(0, sim.vy); }

      /* wind pushes horizontally; the controller reacts with a tilt, which is
         also how it translates */
      const gust = state.wind * (0.5 + 0.5 * Math.sin(t * 0.7) * Math.cos(t * 0.23));
      sim.vx = damp(sim.vx, gust * 0.5 - sim.x * state.gain * 1.4, 4, dt);
      sim.x = clamp(sim.x + sim.vx * dtc, -0.9, 0.9);
      const tiltX = clamp(-sim.vx * 0.5, -0.35, 0.35);

      quad.position.set(sim.x, sim.y, 0);
      quad.rotation.z = tiltX;
      quad.rotation.x = Math.sin(t * 1.3) * 0.03 + state.wind * 0.1;
      rotors.forEach((r, i) => {
        r.prop.rotation.y += dt * r.dir * (26 + collective * 40);
      });
      shadowDisc.position.x = sim.x;
      shadowDisc.position.z = 0;
      shadowDisc.scale.setScalar(clamp(1 - sim.y * 0.24, 0.4, 1));
      shadowDisc.material.opacity = clamp(0.26 - sim.y * 0.09, 0.04, 0.3);
      windArrows.visible = state.wind > 0.02;

      chartA.userData.push([clamp((sim.y - 1.3) * 2, -1, 1), clamp(sim.x * 1.4, -1, 1), clamp(collective / 1.4 * 2 - 1, -1, 1)]);
      read.userData.set('alt ' + sim.y.toFixed(2) + ' · thr ' + state.thrust.toFixed(2));

      const b = bag(root);
      b.altitude = Number(sim.y.toFixed(3));
      b.drift = Number(sim.x.toFixed(3));
      b.verticalSpeed = Number(sim.vy.toFixed(3));
      b.collective = Number(collective.toFixed(3));
    });

    return root;
  }
};

/* =============================================================== 216 · DEPTH */
const Depth = {
  id: 'rob-216-depth-control',
  palette: 'studio',
  zoom: 1.0,
  build({ param }) {
    const root = new THREE.Group();
    const state = { ballast: 0.1, thrust: 0.5, depth: 8 };
    const sim = { d: 1.0, vd: 0, pitch: 0, s: 0 };

    /* water column: surface plane, gradient, seabed */
    const water = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 2.2),
      new THREE.MeshPhysicalMaterial({
        color: 0x6f9fb5, transparent: true, opacity: 0.24, roughness: 0.15, metalness: 0.1, side: THREE.DoubleSide
      })
    );
    water.rotation.x = -Math.PI / 2;
    water.position.y = 2.2;
    tag(root, water, 'surface', 'Surface', 'Twenty metres of water above, twenty below. The water both supports the vehicle and hides every bit of information the vehicle would like to have.');
    root.add(water);

    const seabed = new THREE.Group();
    seabed.add(box(3.2, 0.06, 2.2, rm(0x6d7a63, { roughness: 1 }), 0, -0.03, 0));
    const rnd = rng(4417);
    for (let i = 0; i < 26; i++) {
      seabed.add(sph(0.03 + rnd() * 0.06, rm(0x7b8468, { roughness: 1 }), (rnd() - 0.5) * 3, 0.02, (rnd() - 0.5) * 2, { segments: 8 }));
    }
    tag(root, seabed, 'seabed', 'Seabed', 'The bottom is the one thing the vehicle must never find by accident, which is why depth is measured twice by two different instruments.');

    /* the vehicle: torpedo body, fins, thruster */
    const hull = new THREE.Group();
    const bodyGeo = new THREE.CapsuleGeometry(0.11, 0.62, 10, 20);
    hull.add(mesh(bodyGeo, dm(RC.amber, { roughness: 0.35 }), { rotation: [0, 0, Math.PI / 2] }));
    hull.add(cyl(0.11, 0.04, 0.16, dm(RC.amber, { roughness: 0.35 }), 0.44, 0, 0, { segments: 20 }).rotateZ(-Math.PI / 2));
    hull.add(cyl(0.04, 0.11, 0.12, dm(RC.steelDark), -0.42, 0, 0, { segments: 20 }).rotateZ(Math.PI / 2));
    const fins = new THREE.Group();
    [[0, 0], [Math.PI / 2, 0], [Math.PI, 0], [Math.PI * 1.5, 0]].forEach(([a]) => {
      const fin = box(0.16, 0.02, 0.13, dm(RC.steelDark), -0.34, 0, 0);
      fin.position.set(-0.34, Math.cos(a) * 0.13, Math.sin(a) * 0.13);
      fin.rotation.x = a;
      fins.add(fin);
    });
    hull.add(fins);
    tag(root, fins, 'stern-fins', 'Stern fins', 'Four planes at the tail. They convert propeller thrust into heading changes the way a fish does — rudders for a vehicle that mostly cannot see where it is going.');
    const th = thruster(0.07, 0.16);
    th.rotation.z = -Math.PI / 2;
    th.position.x = -0.5;
    hull.add(th);
    tag(root, th, 'thruster', 'Stern thruster', 'The fast actuator. Depth control is a two-actuator problem: the thruster is quick but expensive in watts, the ballast is slow but nearly free.');
    tag(root, hull, 'hull', 'Pressure hull', 'Everything inside is at one atmosphere while everything outside is at twenty. The hull is the only reason the electronics survive.');

    /* ballast tanks, which is the slow actuator */
    const tanks = new THREE.Group();
    const tankL = cyl(0.055, 0.055, 0.22, mat(RC.glass, { transparent: true, opacity: 0.55, roughness: 0.2 }), 0, 0.14, 0.0, { segments: 16 });
    tankL.rotation.z = Math.PI / 2;
    tanks.add(tankL);
    const fill = cyl(0.045, 0.045, 0.2, mat(0x5b8fa8, { transparent: true, opacity: 0.8, roughness: 0.3 }), 0, 0, 0, { segments: 14 });
    fill.rotation.z = Math.PI / 2;
    tanks.add(fill);
    hull.add(tanks);
    tag(root, tanks, 'ballast', 'Ballast tank', 'The slow, cheap actuator. Blow the tanks and the vehicle rises without using thrust; that is how a glider crosses an ocean on a battery the size of a laptop.');

    /* depth gauge on a mast */
    const gaugeGroup = new THREE.Group();
    gaugeGroup.add(cyl(0.008, 0.008, 2.4, dm(RC.steel), 0, 1.2, 0, { segments: 6 }));
    for (let i = 0; i <= 20; i += 2) {
      gaugeGroup.add(box(0.06, 0.004, 0.004, rm(RC.cream), 0.03, i * 0.11, 0));
    }
    gaugeGroup.position.set(-1.35, 0, -0.9);
    tag(root, gaugeGroup, 'gauge', 'Depth scale', 'Metres of water above the vehicle. Depth is the hardest measurement in the water because pressure, sound and light all refuse to be simple.');

    const read = readout('depth 2.0 m', { scale: 0.5 });
    read.position.set(0, 2.6, 0);
    root.add(read);
    const chartD = chart(0.8, 0.3, 70, [RC.skyDeep, RC.amber]);
    chartD.position.set(0.85, 2.5, -0.6);
    chartD.rotation.x = -0.4;
    root.add(chartD);

    /* bubbles */
    const bubbles = [];
    for (let i = 0; i < 12; i++) {
      const b = sph(0.012 + rnd() * 0.014, mat(0xe8f2f4, { transparent: true, opacity: 0.5, roughness: 0.1 }), 0, 0, 0, { segments: 8 });
      root.add(b);
      bubbles.push({ obj: b, y: rnd() * 2, x: (rnd() - 0.5) * 0.3, v: 0.2 + rnd() * 0.3 });
    }

    param('ballast', (v) => { state.ballast = clamp(v, -1, 1); });
    param('thrust', (v) => { state.thrust = clamp(v, 0, 1); });
    param('depth', (v) => { state.depth = clamp(v, 0, 20); });

    animate(root, (dt, t) => {
      const dtc = Math.min(dt, 1 / 30);
      /* buoyancy: positive ballast = heavier = sinks. Thrust is vertical here. */
      const targetD = state.depth * 0.11;      /* metres of model per metre of water */
      const err = targetD - sim.d;
      const buoy = -state.ballast * 1.1;
      const vThrust = (state.thrust - 0.5) * 2.0;
      const accel = buoy + vThrust * 0.55 - sim.vd * 2.2 + err * 0.6;
      sim.vd += accel * dtc;
      sim.d = clamp(sim.d + sim.vd * dtc, 0.05, 2.0);
      sim.pitch = damp(sim.pitch, clamp(-sim.vd * 0.35, -0.4, 0.4), 4, dt);
      sim.roll = damp(sim.roll || 0, (state.thrust - 0.5) * 0.18, 3, dt);
      sim.s += dt * 0.18 * (0.4 + state.thrust * 1.6);

      hull.position.set(0, 2.2 - sim.d, 0);
      hull.rotation.z = sim.pitch;
      hull.rotation.x = sim.roll;
      /* the tank fill shows the commanded ballast, not the actual one: a real
         vehicle must pump for seconds to get there */
      const fillK = clamp(0.5 + state.ballast * 0.5, 0.02, 1);
      fill.scale.y = fillK;
      fill.position.y = -0.1 + fillK * 0.1;

      bubbles.forEach((b, i) => {
        b.y += b.v * dt;
        if (b.y > 2.2) b.y = 0.1;
        b.obj.position.set(-0.55 + b.x + Math.sin(t * 3 + i) * 0.02, b.y, (i % 3 - 1) * 0.06);
        b.obj.visible = state.thrust > 0.15;
      });

      chartD.userData.push([clamp((sim.d - targetD) * 2, -1, 1), clamp(state.ballast, -1, 1), clamp(state.thrust * 2 - 1, -1, 1)]);
      read.userData.set('depth ' + (sim.d / 0.11).toFixed(1) + ' m · ' + (state.ballast >= 0 ? 'flood' : 'blow') + ' · thr ' + state.thrust.toFixed(2));

      const b = bag(root);
      b.depth = Number((sim.d / 0.11).toFixed(2));
      b.target = state.depth;
      b.verticalSpeed = Number(sim.vd.toFixed(3));
      b.ballast = state.ballast;
    });

    return root;
  }
};

export const ROB_MODELS_D = {
  213: Corridor,
  214: CruiseCar,
  215: Hover,
  216: Depth
};
