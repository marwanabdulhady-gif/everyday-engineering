// TTC Robotics — models 221–224
//   221  Energy: harvesting, eating and staying alive
//   222  Social robots: reading and sending signals
//   223  Humanoids and AI: Moravec's paradox
//   224  Many futures, many pasts (three lineages on one timeline)
import {
  THREE, PALETTE, mat, glowMat, lineMat, mesh, box, cyl, sph, torus, cone,
  plane, group, label, arrow, dashed, tube, at, rot, clamp, lerp, damp
} from '../core/toolkit.js';
import {
  RC, part, tag, animate, extrusion, plate, boltRing, servo, jointHousing, link,
  gripper, setGrip, wheel, caster, cameraModule, lidar, ultrasonic, antenna,
  pcb, battery, solarPanel, chart, barMeter, trail, readout, marker, labFloor,
  safetyZone, polyline, axisMark, coveragePad, propeller, TAU, deg, ik2, fk2, rng
} from './rob-parts.js';

const dm = (c, o = {}) => mat(c, { metalness: 0.55, roughness: 0.42, ...o });
const rm = (c, o = {}) => mat(c, { metalness: 0.1, roughness: 0.7, ...o });
const bag = (root) => (root.userData.sim = root.userData.sim || {});

/* ================================================================ 221 · SOLAR */
const Solar = {
  id: 'rob-221-solar-budget',
  palette: 'studio',
  zoom: 1.0,
  build({ param }) {
    const root = new THREE.Group();
    root.add(labFloor(3.4, 2.2, 0xdfe3dc));

    const state = { light: 0.7, panel: 0.5, load: 0.5 };
    const sim = { charge: 0.62, x: -1.2, dir: 1, moving: true, harvest: 0, draw: 0 };

    /* sun */
    const sun = new THREE.Group();
    const disc = cyl(0.16, 0.16, 0.02, glowMat(0xffd27f, 1.6), 0, 0, 0, { segments: 26 });
    disc.rotation.x = Math.PI / 2;
    sun.add(disc);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * TAU;
      sun.add(box(0.09, 0.012, 0.012, glowMat(0xffd27f, 1.3), Math.cos(a) * 0.22, Math.sin(a) * 0.22, 0));
      sun.children[sun.children.length - 1].rotation.z = a;
    }
    sun.position.set(1.1, 1.35, -0.5);
    tag(root, sun, 'sun', 'Insolation', 'The only income. It varies with the weather, the season and the time of day, and none of that is under the robot\'s control.');

    /* rover with a deployable panel */
    const rover = new THREE.Group();
    rover.add(box(0.42, 0.08, 0.28, dm(RC.alu), 0, 0.13, 0));
    rover.add(box(0.44, 0.03, 0.3, dm(RC.carbon), 0, 0.175, 0));
    const wheelSet = new THREE.Group();
    rover.add(wheelSet);
    [[-0.15, -0.12], [-0.15, 0.12], [0.15, -0.12], [0.15, 0.12]].forEach(([x, z]) => {
      const w = wheel(0.06, 0.035, { spokes: 5, tread: true });
      w.position.set(x, 0.06, z);
      w.rotation.x = Math.PI / 2;
      wheelSet.add(w);
    });
    tag(root, wheelSet, 'wheel-set', 'Wheel set', 'Four treaded wheels geared low. Motion is the most optional load on an energy harvester — the wheels go dark long before the sensors do.');
    const mast = new THREE.Group();
    mast.add(cyl(0.012, 0.012, 0.18, dm(RC.steel), 0, 0.09, 0, { segments: 8 }));
    mast.add(box(0.07, 0.05, 0.06, rm(0x2b3f4a), 0, 0.2, 0));
    mast.position.set(0.13, 0.19, 0);
    rover.add(mast);
    tag(root, mast, 'sensor-mast', 'Sensor mast', 'A camera on a stalk. Its share of the power budget is tiny, which is why it is the last thing switched off and the first thing a dying rover stops.');
    tag(root, rover, 'rover', 'Rover', 'A body whose only ambition is to keep its own battery charged. Everything it does — driving, sensing, idling — is a withdrawal from that account.');

    const panelGroup = new THREE.Group();
    const panel = solarPanel(0.46, 0.3);
    panelGroup.add(panel);
    panelGroup.position.set(-0.02, 0.21, 0);
    rover.add(panelGroup);
    tag(root, panelGroup, 'panel', 'Solar array', 'Area times efficiency times light is the whole model. Deploying more panel earns more but catches more wind — the trade that ends most solar vehicles.');

    const pack = battery(0.18, 0.09, 0.14);
    pack.position.set(-0.15, 0.05, 0.0);
    rover.add(pack);
    tag(root, pack, 'battery', 'Battery', 'A buffer, not a source. It exists to bridge the gap between when the sun shines and when the work happens.');

    /* battery gauge column */
    const gauge = new THREE.Group();
    gauge.add(box(0.09, 0.6, 0.09, rm(0x2b3f4a, { roughness: 0.6 }), 0, 0.3, 0));
    const fill = box(0.07, 0.56, 0.07, glowMat(RC.lime, 1.0), 0, 0.02, 0);
    fill.geometry.translate(0, 0.28, 0);
    gauge.add(fill);
    gauge.position.set(-1.45, 0, 0.6);
    tag(root, gauge, 'charge', 'State of charge', 'The single number that governs behaviour. A robot with a full battery explores; a robot below thirty percent starts looking for the sun.');

    const chartP = chart(0.9, 0.3, 80, [RC.lime, RC.orange, RC.skyDeep]);
    chartP.position.set(0, 0.04, -0.95);
    chartP.rotation.x = -0.35;
    root.add(chartP);
    const read = readout('charge 62% · 0.0 W', { scale: 0.5 });
    read.position.set(0, 0.95, 0);
    root.add(read);

    param('light', (v) => { state.light = clamp(v, 0, 1); });
    param('panel', (v) => { state.panel = clamp(v, 0, 1); });
    param('load', (v) => { state.load = clamp(v, 0, 1); });

    animate(root, (dt, t) => {
      /* energy in: light × area × efficiency; energy out: idle + drive */
      const area = lerp(0.35, 1.0, state.panel);
      const harvest = state.light * area * 62;                  /* W */
      const draw = 6 + state.load * 48 + (sim.moving ? 12 : 0); /* W */
      sim.harvest = harvest;
      sim.draw = draw;
      const net = harvest - draw;
      sim.charge = clamp(sim.charge + (net / 3600) * dt * 90, 0, 1);

      /* behaviour: move only while the account is healthy */
      const healthy = sim.charge > 0.28;
      sim.moving = healthy && state.load > 0.05;
      if (sim.moving) {
        sim.x += sim.dir * dt * (0.16 + state.load * 0.4);
        if (sim.x > 1.3) { sim.x = 1.3; sim.dir = -1; }
        if (sim.x < -1.3) { sim.x = -1.3; sim.dir = 1; }
      }
      rover.position.set(sim.x, 0, 0);
      rover.rotation.y = sim.dir > 0 ? 0 : Math.PI;
      panelGroup.rotation.z = lerp(0.05, 0.5, state.panel) * (sim.dir > 0 ? 1 : 1);
      panelGroup.scale.setScalar(lerp(0.6, 1.15, state.panel));

      fill.scale.y = Math.max(0.01, sim.charge);
      fill.material = sim.charge > 0.55 ? glowMat(RC.lime, 1.0) : (sim.charge > 0.28 ? glowMat(RC.amber, 1.0) : glowMat(RC.red, 1.2));
      sun.scale.setScalar(lerp(0.55, 1.15, state.light));
      sun.visible = state.light > 0.02;

      chartP.userData.push([clamp(net / 60, -1, 1), clamp(sim.charge * 2 - 1, -1, 1), clamp(sim.harvest / 60, -1, 1)]);
      read.userData.set('charge ' + Math.round(sim.charge * 100) + '% · ' + net.toFixed(0) + ' W');

      const b = bag(root);
      b.charge = Number(sim.charge.toFixed(3));
      b.harvest = Number(harvest.toFixed(1));
      b.draw = Number(draw.toFixed(1));
      b.net = Number(net.toFixed(1));
      b.moving = sim.moving;
    });

    return root;
  }
};

/* ================================================================ 222 · FACE */
const Face = {
  id: 'rob-222-expressive-head',
  palette: 'studio',
  zoom: 1.1,
  build({ param }) {
    const root = new THREE.Group();
    root.add(labFloor(2.6, 1.8, 0xdde2da));

    const state = { emotion: 1, attention: 0.6, blink: 0.4 };

    /* neck + head */
    const neck = new THREE.Group();
    neck.add(cyl(0.05, 0.06, 0.18, dm(RC.steelDark), 0, 0.09, 0, { segments: 16 }));
    neck.add(cyl(0.07, 0.08, 0.02, dm(RC.orange), 0, 0.02, 0, { segments: 20 }));
    tag(root, neck, 'neck', 'Neck', 'Two axes of neck, deliberately slow. A head that snaps is read as a threat, so the speed limit is a social parameter, not a mechanical one.');

    const head = new THREE.Group();
    head.position.y = 0.2;
    head.add(sph(0.2, rm(0xf2f0e6, { roughness: 0.35 }), 0, 0.12, 0, { segments: 28 }));
    head.add(cyl(0.2, 0.16, 0.07, rm(0xe4e2d6, { roughness: 0.4 }), 0, 0.005, 0, { segments: 28 }));
    /* faceplate */
    head.add(mesh(new THREE.SphereGeometry(0.201, 26, 20, -0.9, 1.8, 0.9, 1.1), rm(0x2b3f4a, { roughness: 0.25, metalness: 0.3 }), { position: [0, 0.12, 0] }));
    neck.add(head);
    tag(root, head, 'head', 'Head', 'A screen on a stalk would do the job. The physical head exists because people look for a place to direct their attention, and an empty room has none.');

    /* eyes: iris + lids */
    const eyes = [];
    [-1, 1].forEach((sx) => {
      const eye = new THREE.Group();
      const white = sph(0.052, rm(0xf6f5ec, { roughness: 0.25 }), 0, 0, 0, { segments: 18 });
      eye.add(white);
      const iris = cyl(0.027, 0.027, 0.006, glowMat(RC.skyDeep, 1.2), 0, 0, 0.046, { segments: 16 });
      iris.rotation.x = Math.PI / 2;
      eye.add(iris);
      const lid = sph(0.054, rm(0x2b3f4a, { roughness: 0.3 }), 0, 0, 0, { segments: 18 });
      lid.scale.set(1, 1, 1);
      eye.add(lid);
      eye.position.set(sx * 0.078, 0.15, 0.176);
      head.add(eye);
      eyes.push({ eye, iris, lid, sx });
    });
    tag(root, eyes[0].eye, 'eyes', 'Eyes', 'Gaze is the highest-bandwidth social channel a machine has. Where the eyes point tells a person what the robot has understood, before it has said anything.');

    /* brows */
    const brows = [];
    [-1, 1].forEach((sx) => {
      const b = box(0.07, 0.012, 0.013, rm(0x25322b, { roughness: 0.6 }), sx * 0.078, 0.232, 0.182);
      head.add(b);
      brows.push(b);
    });
    tag(root, brows[0], 'brows', 'Brows', 'Two millimetres of travel and the whole meaning of the face changes. This is why social robotics is mostly animation, not mechanics.');

    /* mouth: a row of segments forming an arc */
    const mouth = new THREE.Group();
    const segs = [];
    for (let i = 0; i < 7; i++) {
      const s = box(0.022, 0.012, 0.012, glowMat(RC.orange, 0.6), (i - 3) * 0.024, 0, 0);
      mouth.add(s);
      segs.push(s);
    }
    mouth.position.set(0, 0.052, 0.197);
    head.add(mouth);
    tag(root, mouth, 'mouth', 'Mouth', 'Not a speaker — a shape. Comprehension of speech is hard; signalling that you are listening is comparatively easy and matters more.');

    /* attention: a person-shaped target off to the side */
    const person = new THREE.Group();
    person.add(cyl(0.05, 0.06, 0.3, rm(0x8fae83), 0, 0.34, 0, { segments: 12 }));
    person.add(sph(0.05, rm(0xd8bfa6), 0, 0.56, 0, { segments: 14 }));
    person.position.set(1.0, 0, 0.25);
    tag(root, person, 'person', 'Person', 'The other half of the loop. A social robot is only as good as the human\'s ability to predict it, which is why expressiveness beats cleverness in the first hour.');

    /* gaze ray */
    const gaze = polyline([[0, 0.32, 0.16], [1, 0.32, 0.2]], RC.skyDeep, 0.5);
    tag(root, gaze, 'gaze', 'Gaze line', 'Where the head is pointed, drawn out so the intent is unambiguous. Machines that only hint are read as evasive.');

    const read = readout('neutral · attention 0.6', { scale: 0.46 });
    read.position.set(0, 0.75, 0);
    root.add(read);

    const EMO = ['neutral', 'attentive', 'pleased', 'concerned'];
    let blinkT = 0;
    let nextBlink = 2;
    let yaw = 0;
    let pitch = 0;
    let mouthPhase = 0;

    param('emotion', (v) => { state.emotion = clamp(Math.round(v), 0, 3); });
    param('attention', (v) => { state.attention = clamp(v, 0, 1); });
    param('blink', (v) => { state.blink = clamp(v, 0, 1); });

    animate(root, (dt, t) => {
      /* gaze: turn toward the person in proportion to attention */
      const targetYaw = Math.atan2(1.0, 0.25) * state.attention;
      const targetPitch = -0.06 * state.attention;
      yaw = damp(yaw, targetYaw, 3.2, dt);
      pitch = damp(pitch, targetPitch, 3.2, dt);
      neck.rotation.y = yaw;
      head.rotation.x = pitch;
      head.rotation.z = Math.sin(t * 0.6) * 0.02 * (1 - state.attention);

      /* expression: brows, lids and mouth as a small set of poses */
      const e = state.emotion;
      const browY = [0.225, 0.232, 0.228, 0.24][e];
      const browTilt = [0, 0.06, -0.1, 0.18][e];
      const lidOpen = [0.62, 0.72, 0.55, 0.5][e];
      brows.forEach((b, i) => {
        b.position.y = damp(b.position.y, browY, 6, dt);
        b.rotation.z = damp(b.rotation.z, browTilt * (i ? 1 : -1), 6, dt);
      });

      /* blinking: random, with a rate set by the slider */
      blinkT += dt;
      nextBlink -= dt * (0.4 + state.blink * 1.6);
      if (nextBlink <= 0) { nextBlink = 1.4 + Math.random() * 2.4; blinkT = 0; }
      const blink = blinkT < 0.16 ? Math.sin((blinkT / 0.16) * Math.PI) : 0;

      eyes.forEach(({ eye, lid, iris, sx }) => {
        const openness = clamp(lidOpen - blink, 0.02, 1);
        lid.scale.set(1, 1, 1);
        lid.position.set(0, 0, 0.0);
        lid.scale.y = clamp(1 - openness, 0.05, 1);
        lid.position.y = 0.045 - openness * 0.09;
        /* the iris tracks the person, and goes slightly cross when unsure */
        iris.position.x = lerp(0, -0.02 * Math.sign(sx), state.attention);
      });

      /* mouth shape per emotion */
      mouthPhase += dt;
      const curve = [0.006, 0.004, 0.012, 0.016][e];
      const spread = [1, 1.04, 1.22, 0.62][e];
      segs.forEach((s, i) => {
        const u = (i - 3) / 3;
        s.position.x = u * 0.024 * 3 * 0.34 * spread * 3;
        s.position.y = (e === 2 ? -curve * (1 - u * u) : curve * (1 - u * u)) + Math.sin(mouthPhase * 2 + i) * 0.0012 * state.attention;
        s.scale.y = e === 3 ? 1.6 : 1;
      });

      gaze.userData.setPoints([[0, 0.32, 0.16], [Math.sin(yaw) * 1.2, 0.32 + pitch * 1.2, Math.cos(yaw) * 1.2]]);
      read.userData.set(EMO[e] + ' · attention ' + state.attention.toFixed(1) + ' · gaze ' + Math.round(yaw * 57.3) + '°');

      const b = bag(root);
      b.emotion = EMO[e];
      b.yaw = Number(yaw.toFixed(3));
      b.blink = Number(blink.toFixed(3));
      b.openness = Number(clamp([0.62, 0.72, 0.55, 0.5][e] - blink, 0, 1).toFixed(3));
    });

    return root;
  }
};

/* =============================================================== 223 · MORAVEC */
const Moravec = {
  id: 'rob-223-difficulty-ledger',
  palette: 'studio',
  zoom: 1.0,
  build({ param }) {
    const root = new THREE.Group();
    root.add(labFloor(3.2, 2.2, 0xe0e4dc));

    const state = { abstract: 0.5, sensor: 0.4, contact: 0.6 };

    /* a simple figure that the three ledgers attach to */
    const figure = new THREE.Group();
    figure.add(box(0.22, 0.3, 0.14, dm(RC.alu), 0, 0.72, 0));
    figure.add(sph(0.1, rm(RC.cream, { roughness: 0.4 }), 0, 0.99, 0, { segments: 22 }));
    figure.add(mesh(new THREE.SphereGeometry(0.101, 20, 14, -0.8, 1.6, 0.8, 0.7), rm(0x2b3f4a, { roughness: 0.25 }), { position: [0, 0.99, 0] }));
    [[-1, 0], [1, 0]].forEach(([sx]) => {
      const arm = new THREE.Group();
      arm.position.set(sx * 0.14, 0.84, 0);
      const upper = box(0.05, 0.16, 0.05, dm(RC.alu), 0, -0.08, 0);
      arm.add(upper);
      const hand = box(0.055, 0.06, 0.045, rm(RC.orange, { roughness: 0.5 }), 0, -0.19, 0);
      arm.add(hand);
      figure.add(arm);
    });
    [[-0.06], [0.06]].forEach(([x]) => {
      const leg = box(0.07, 0.3, 0.07, dm(RC.carbon), x, 0.42, 0);
      figure.add(leg);
      figure.add(box(0.08, 0.03, 0.12, rm(RC.steelDark), x, 0.27, 0.02));
    });
    figure.position.y = 0;
    tag(root, figure, 'figure', 'The machine', 'A body with a head, two arms and two legs. Nothing about this shape is the difficulty; the difficulty is what each part has to do.');

    /* three ledger columns */
    const COLS = [
      { key: 'abstract', label: 'reasoning', x: -0.95, color: RC.skyDeep, note: 'Chess, arithmetic, planning. Hard for people, easy for machines.' },
      { key: 'sensor', label: 'perception', x: 0, color: RC.amber, note: 'Seeing a cup and knowing it is a cup. Easy for people, still hard for machines.' },
      { key: 'contact', label: 'dexterity', x: 0.95, color: RC.orange, note: 'Picking it up without crushing it. Easiest for people, hardest for machines.' }
    ];
    const bars = {};
    COLS.forEach((c) => {
      const g = new THREE.Group();
      g.add(box(0.24, 0.9, 0.06, rm(0x2b3f4a, { roughness: 0.7 }), 0, 0.45, 0));
      g.add(box(0.24, 0.006, 0.062, dm(RC.steelDark), 0, 0.9, 0));
      const fill = box(0.19, 0.86, 0.03, glowMat(c.color, 1.0), 0, 0.02, 0.02);
      fill.geometry.translate(0, 0.43, 0);
      g.add(fill);
      for (let i = 1; i < 5; i++) {
        g.add(box(0.25, 0.004, 0.005, rm(0xe6dfc9, { roughness: 0.9 }), 0, (0.9 / 5) * i, 0.032));
      }
      const label3 = label(c.label, 0, 0.98, 0, { size: 22, scale: 0.0055 });
      g.add(label3);
      g.position.set(c.x, 0, 0.72);
      tag(root, g, 'ledger-' + c.key, c.label[0].toUpperCase() + c.label.slice(1), c.note);
      bars[c.key] = { fill, g };
    });

    /* a cup and a chess piece: the two archetypes of the paradox */
    const cup = new THREE.Group();
    cup.add(cyl(0.045, 0.035, 0.09, rm(RC.white, { roughness: 0.5 }), 0, 0.045, 0, { segments: 18 }));
    cup.add(torus(0.025, 0.006, rm(RC.white), 0.045, 0.06, 0, { segments: 14 }).rotateY(Math.PI / 2));
    cup.position.set(-1.15, 0.02, 0.05);
    tag(root, cup, 'cup', 'The cup', 'A stable object with one affordance. Grasping it reliably is a fifty-year research programme, and it is the reason robot videos are thirty seconds long.');

    const knight = new THREE.Group();
    knight.add(box(0.06, 0.02, 0.06, rm(0x25322b), 0, 0.01, 0));
    knight.add(cyl(0.02, 0.026, 0.05, rm(0x25322b), 0, 0.045, 0, { segments: 12 }));
    knight.add(box(0.03, 0.05, 0.03, rm(0x25322b), 0.005, 0.09, 0));
    knight.position.set(1.15, 0.02, 0.05);
    tag(root, knight, 'chess', 'The chess piece', 'A fixed set of legal moves and perfect information. The machine beat the humans here decades ago, and it was never the interesting part.');

    const read = readout('R 0.50 · P 0.40 · D 0.60', { scale: 0.5 });
    read.position.set(0, 1.45, 0.3);
    root.add(read);

    param('abstract', (v) => { state.abstract = clamp(v, 0, 1); });
    param('sensor', (v) => { state.sensor = clamp(v, 0, 1); });
    param('contact', (v) => { state.contact = clamp(v, 0, 1); });

    animate(root, (dt, t) => {
      bars.abstract.fill.scale.y = Math.max(0.02, state.abstract);
      bars.sensor.fill.scale.y = Math.max(0.02, state.sensor);
      bars.contact.fill.scale.y = Math.max(0.02, state.contact);

      /* the figure gestures toward whichever capability is hardest right now */
      const hardest = state.abstract >= state.sensor && state.abstract >= state.contact
        ? 'abstract' : (state.sensor >= state.contact ? 'sensor' : 'contact');
      const lean = hardest === 'abstract' ? -0.25 : (hardest === 'sensor' ? 0 : 0.25);
      figure.rotation.y = damp(figure.rotation.y, lean, 2.4, dt);
      const arms = figure.children.filter((c) => c.type === 'Group');
      arms.forEach((arm, i) => {
        arm.rotation.z = damp(arm.rotation.z, (i ? 1 : -1) * (hardest === 'contact' ? 0.5 : 0.12), 3, dt);
      });

      /* highlight the hardest ledger */
      Object.entries(bars).forEach(([k, v]) => {
        v.g.scale.x = k === hardest ? 1.06 : 1;
      });

      read.userData.set('R ' + state.abstract.toFixed(2) + ' · P ' + state.sensor.toFixed(2) + ' · D ' + state.contact.toFixed(2) + ' · hardest ' + (hardest === 'abstract' ? 'reasoning' : (hardest === 'sensor' ? 'perception' : 'dexterity')));

      const b = bag(root);
      b.abstract = state.abstract;
      b.perception = state.sensor;
      b.dexterity = state.contact;
      b.hardest = hardest;
    });

    return root;
  }
};

/* ============================================================== 224 · LINEAGE */
const Lineage = {
  id: 'rob-224-lineages',
  palette: 'studio',
  zoom: 1.0,
  build({ param }) {
    const root = new THREE.Group();
    root.add(labFloor(3.8, 2.4, 0xdfe3dc));

    const state = { year: 2026, focus: 0.5 };

    /* the timeline rail, with decade ticks */
    const rail = new THREE.Group();
    rail.add(box(3.4, 0.02, 0.03, dm(RC.steelDark), 0, 0.03, 0.9));
    for (let i = 0; i <= 17; i++) {
      const y = 1866 + i * 10;
      const x = -1.6 + (i / 17) * 3.2;
      rail.add(box(0.008, 0.03, 0.05, dm(RC.steel), x, 0.045, 0.9));
      if (i % 3 === 0) {
        const l = label(String(y), x, 0.1, 0.98, { size: 18, scale: 0.0042 });
        rail.add(l);
      }
    }
    tag(root, rail, 'timeline', 'Timeline', 'One axis for all three lineages. Nothing in robotics happened in a single line: the arm, the vehicle and the humanoid were separate projects that keep borrowing from each other.');

    const yearToX = (y) => -1.6 + ((clamp(y, 1866, 2040) - 1866) / (2040 - 1866)) * 3.2;

    /* cursor */
    const cursor = new THREE.Group();
    cursor.add(box(0.012, 0.5, 0.012, glowMat(RC.orange, 1.2), 0, 0.25, 0.9));
    cursor.add(cyl(0.03, 0.03, 0.006, glowMat(RC.orange, 1.2), 0, 0.5, 0.9, { segments: 16 }));
    tag(root, cursor, 'cursor', 'The present', 'The year being examined. Move it and the three machines change state: this is a chart of attention, not of progress.');

    /* three machines on plinths, each with a birth year and a fade envelope */
    const MAKES = [
      {
        title: 'Manipulator', year: 1956, x: -1.0, z: 0.1,
        build: (g) => {
          g.add(cyl(0.16, 0.18, 0.06, dm(RC.steelDark), 0, 0.03, 0, { segments: 22 }));
          const a1 = new THREE.Group();
          a1.position.y = 0.06;
          a1.add(cyl(0.09, 0.1, 0.1, dm(RC.orange), 0, 0.05, 0, { segments: 20 }));
          g.add(a1);
          const a2 = new THREE.Group();
          a2.position.y = 0.1;
          a1.add(a2);
          a2.add(box(0.05, 0.34, 0.06, dm(RC.orange), 0, 0.17, 0));
          const a3 = new THREE.Group();
          a3.position.y = 0.34;
          a2.add(a3);
          a3.add(box(0.04, 0.24, 0.05, dm(RC.alu), 0, 0.12, 0));
          const grip = gripper(0.5, RC.alu);
          grip.scale.setScalar(0.5);
          grip.position.y = 0.24;
          a3.add(grip);
          return { joints: [a1, a2, a3] };
        }
      },
      {
        title: 'Mobile robot', year: 1966, x: 0, z: 0.1,
        build: (g) => {
          g.add(box(0.26, 0.1, 0.2, dm(RC.alu), 0, 0.09, 0));
          [[-0.08, -0.08], [-0.08, 0.08], [0.08, -0.08], [0.08, 0.08]].forEach(([x, z]) => {
            const w = wheel(0.045, 0.026, { spokes: 4 });
            w.position.set(x, 0.045, z);
            w.rotation.x = Math.PI / 2;
            g.add(w);
          });
          const mast = new THREE.Group();
          mast.add(cyl(0.01, 0.01, 0.22, dm(RC.steel), 0, 0.11, 0, { segments: 8 }));
          mast.add(box(0.07, 0.05, 0.05, rm(0xe6dfc9), 0, 0.23, 0));
          mast.position.y = 0.14;
          g.add(mast);
          return { joints: [mast] };
        }
      },
      {
        title: 'Humanoid', year: 1973, x: 1.0, z: 0.1,
        build: (g) => {
          g.add(box(0.16, 0.2, 0.1, dm(RC.alu), 0, 0.3, 0));
          g.add(sph(0.075, rm(RC.cream), 0, 0.45, 0, { segments: 18 }));
          const arms = [-1, 1].map((sx) => {
            const arm = new THREE.Group();
            arm.position.set(sx * 0.1, 0.36, 0);
            arm.add(box(0.035, 0.18, 0.035, dm(RC.orange), 0, -0.09, 0));
            g.add(arm);
            return arm;
          });
          [-0.04, 0.04].forEach((x) => g.add(box(0.05, 0.2, 0.05, dm(RC.carbon), x, 0.1, 0)));
          return { joints: arms };
        }
      }
    ];

    const makes = [];
    MAKES.forEach((m) => {
      const plinth = new THREE.Group();
      plinth.add(box(0.42, 0.04, 0.42, rm(RC.wood, { roughness: 0.85 }), 0, 0.02, 0));
      plinth.add(cyl(0.2, 0.2, 0.02, dm(RC.steelDark), 0, 0.05, 0, { segments: 24 }));
      const machine = new THREE.Group();
      machine.position.y = 0.06;
      const built = m.build(machine);
      plinth.add(machine);
      plinth.position.set(m.x, 0, m.z);
      tag(root, plinth, 'make-' + m.title.split(' ')[0].toLowerCase(), m.title, m.title + ': one of the three lineages that keeps re-appearing. Each one solves a different problem and imports the others\' tools.');
      root.add(plinth);
      const tagSprite = label(m.title + ' · ' + m.year, m.x, 0.66, m.z + 0.18, { size: 20, scale: 0.005 });
      root.add(tagSprite);
      makes.push({ ...m, group: plinth, machine, joints: built.joints, tag: tagSprite });
    });

    /* density of attention: one bar per lineage, driven by focus */
    const meter = barMeter(0.6, RC.skyDeep);
    meter.position.set(0, 0.05, 1.05);
    root.add(meter);

    const read = readout('2026 · three lineages', { scale: 0.5 });
    read.position.set(0, 0.85, -0.4);
    root.add(read);

    param('year', (v) => { state.year = clamp(Math.round(v), 1866, 2040); });
    param('focus', (v) => { state.focus = clamp(v, 0, 1); });

    animate(root, (dt, t) => {
      const y = state.year;
      cursor.position.x = yearToX(y);

      makes.forEach((m, i) => {
        const age = y - m.year;
        const alive = age >= 0;
        /* after its introduction each lineage fades up and then oscillates
           between research interest and commercial interest */
        const interest = alive
          ? clamp(0.35 + 0.65 * Math.tanh(age / 22) * (0.6 + 0.4 * Math.sin(age * 0.09 + i * 2)), 0, 1)
          : 0;
        const emphasis = clamp(interest * (0.75 + state.focus * 0.5), 0.08, 1);
        m.group.visible = true;
        m.group.scale.setScalar(lerp(0.72, 1.06, emphasis));
        m.machine.rotation.y = Math.sin(t * 0.35 + i) * 0.3 * emphasis;
        m.joints.forEach((j, k) => {
          j.rotation.z = Math.sin(t * (0.5 + i * 0.2) + k) * 0.25 * emphasis * (alive ? 1 : 0);
        });
        m.tag.material.opacity = alive ? clamp(0.35 + interest, 0.2, 1) : 0.22;
      });

      /* which lineage is the centre of attention in this year */
      const focused = makes.reduce((best, m, i) => {
        const score = clamp((y - m.year) / 40, 0, 1) * (i === 1 ? 0.9 + state.focus * 0.4 : 0.7);
        return score > best.score ? { i, score } : best;
      }, { i: 0, score: -1 });

      meter.userData.set(clamp((y - 1866) / (2040 - 1866), 0, 1));
      read.userData.set(y + ' · ' + (y < 1954 ? 'pre-robotics' : makes.map((m) => (y >= m.year ? m.title.split(' ')[0] : '—')).join(' / ')) + ' · ' + makes.filter((m) => y >= m.year).length + ' in service');

      const b = bag(root);
      b.year = y;
      b.alive = makes.map((m) => y >= m.year);
      b.focus = focused.i;
      b.emphasis = Number(makes[focused.i].machine.scale.x.toFixed(2));
    });

    return root;
  }
};

export const ROB_MODELS_F = {
  221: Solar,
  222: Face,
  223: Moravec,
  224: Lineage
};
