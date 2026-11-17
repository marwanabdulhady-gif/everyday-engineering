// Models for lectures 26–31: engines, drivetrains, vehicles and roads.
import { THREE, PALETTE, mat, box, cyl, sph, torus, group, label, arrow, flow, dashed, tube, plane, clamp, lerp } from '../core/toolkit.js';

/* ------------------------------------------------ 26. four strokes */
const L26 = {
  id: 'lec-26',
  palette: 'studio',
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = -0.38;

    /* cylinder block, cut away on the near side so the piston is visible */
    const blockMat = mat(0x8b969c, { metalness: 0.45, roughness: 0.5 });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.7, 0.24), blockMat);
    backWall.position.set(0, 1.35, -0.88);
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.7, 2.0), blockMat);
    leftWall.position.set(-0.88, 1.35, 0);
    const baseSlab = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.3, 2.0), blockMat);
    baseSlab.position.set(0, 0.15, 0);
    const topSlab = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.24, 2.0), blockMat);
    topSlab.position.set(0, 2.58, 0);
    root.add(backWall, leftWall, baseSlab, topSlab);
    backWall.userData.pick = { id: 'block', title: 'Cylinder block', text: 'The pressure vessel. Cooling, lubrication and timing all exist to keep this working.' };

    /* the bore, drawn as an open cylinder so we see inside */
    const bore = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 2.1, 26, 1, true), mat(0x9fb6c0, { side: THREE.DoubleSide, opacity: 0.16, roughness: 0.2, depthWrite: false }));
    bore.position.set(0, 1.4, 0);
    root.add(bore);
    bore.userData.pick = { id: 'bore', title: 'The cylinder', text: 'Air and fuel enter, are compressed, burn, and leave — a few thousand times a minute.' };

    /* piston, rod and crank */
    const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.47, 0.47, 0.4, 26), mat(0xd6d9d2, { metalness: 0.7, roughness: 0.3 }));
    root.add(piston);
    const rod = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.2, 0.14), mat(0xb9b2a0, { metalness: 0.6 }));
    root.add(rod);
    const crank = new THREE.Group();
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.13, 24), mat(0x6b7568, { metalness: 0.5 }));
    disc.rotation.x = Math.PI / 2;
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.32, 12), mat(0xd8d2c0, { metalness: 0.6 }));
    pin.rotation.x = Math.PI / 2;
    pin.position.set(0.22, 0, 0);
    crank.add(disc, pin);
    crank.position.set(0, 0.12, 1.05);
    root.add(crank);
    disc.userData.pick = { id: 'crank', title: 'Crankshaft', text: 'Turns the piston\'s up-and-down motion into rotation — the same conversion every engine on Earth performs.' };

    /* valves in the head */
    const valveIn = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.17, 0.55, 12), mat(0xe0ded2, { metalness: 0.6 }));
    valveIn.position.set(-0.26, 2.7, 0);
    const valveEx = valveIn.clone(); valveEx.position.x = 0.26;
    root.add(valveIn, valveEx);
    valveIn.userData.pick = { id: 'intake', title: 'Intake valve', text: 'Opens to admit air and fuel. The camshaft decides exactly when.' };
    valveEx.userData.pick = { id: 'exhaust', title: 'Exhaust valve', text: 'Opens to release burned gas — hot work, and why valves are made of special steels.' };

    /* spark, charge */
    const spark = sph(0.075, PALETTE.warm, 0, 2.45, 0, { emissive: PALETTE.warm, emissiveIntensity: 1.4 });
    root.add(spark);
    const charge = new THREE.Mesh(new THREE.SphereGeometry(0.33, 16, 12), mat(PALETTE.hot, { opacity: 0.5, emissive: PALETTE.hot, emissiveIntensity: 1.2 }));
    root.add(charge);

    /* phase card */
    const phaseLabel = label('INTAKE', 1.1, 3.25, 0.3, { size: 30, bold: true });
    root.add(phaseLabel);
    const phases = ['INTAKE', 'COMPRESSION', 'POWER', 'EXHAUST'];

    const apply = (v) => { root.userData.speed = v; };
    param('rpm', apply);
    apply(0.4);

    let angle = 0;
    root.userData.update = (dt) => {
      angle += dt * (root.userData.speed || 0.4) * 7;
      const theta = angle % (Math.PI * 4);
      const stroke = Math.floor(theta / Math.PI) % 4;
      const throwR = 0.22, rodLen = 1.0;
      const pinX = Math.cos(theta) * throwR;
      const pinY = Math.sin(theta) * throwR;
      const pistonY = pinY + Math.sqrt(Math.max(0.01, rodLen * rodLen - pinX * pinX));
      piston.position.set(0, pistonY + 0.35, 0);
      rod.position.set(0, (piston.position.y - 0.2 + 0.15 + pinY) / 2, 0);
      rod.rotation.z = -Math.asin(clamp(pinX / rodLen, -1, 1));
      crank.rotation.z = -theta;
      valveIn.position.y = 2.7 - (stroke === 0 ? 0.22 : 0);
      valveEx.position.y = 2.7 - (stroke === 3 ? 0.22 : 0);
      charge.visible = stroke === 2 || stroke === 1;
      charge.position.set(0, piston.position.y + 0.3, 0);
      const u = (theta % Math.PI) / Math.PI;
      charge.scale.setScalar(stroke === 2 ? 0.5 + u * 1.0 : 0.4 + u * 0.3);
      charge.material.emissiveIntensity = stroke === 2 ? 0.8 + u * 1.6 : 0.15;
      spark.visible = stroke === 2 && u < 0.16;
      spark.position.set(0, piston.position.y + 0.55, 0);
      if (phaseLabel.userData.text !== phases[stroke]) {
        phaseLabel.userData.text = phases[stroke];
        retext(phaseLabel, phases[stroke]);
      }
    };

    function retext(sprite, text) {
      const c = document.createElement('canvas');
      const fs = 40;
      const ctx0 = c.getContext('2d');
      ctx0.font = `700 ${fs}px "DM Sans", system-ui, sans-serif`;
      const w = ctx0.measureText(text).width + 34;
      const h = fs * 1.6;
      c.width = w * 2; c.height = h * 2;
      const ctx = c.getContext('2d');
      ctx.scale(2, 2);
      ctx.font = `700 ${fs}px "DM Sans", system-ui, sans-serif`;
      ctx.fillStyle = 'rgba(246,245,236,0.95)';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(233,107,66,0.55)';
      ctx.lineWidth = 2;
      ctx.strokeRect(1, 1, w - 2, h - 2);
      ctx.fillStyle = '#25322b';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 17, h / 2);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      sprite.material.map.dispose();
      sprite.material.map = t;
      sprite.material.needsUpdate = true;
      sprite.scale.set(w * 0.0055, h * 0.0055, 1);
    }

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 27. gears and ratios */
const L27 = {
  id: 'lec-27',
  palette: 'studio',
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = -0.12;

    const base = box(7.0, 0.16, 2.6, 0xd8dfd2, 0, -0.08, 0);
    root.add(base);

    const R_DRIVEN = 1.35;          // the wheel side, fixed
    const teethTarget = 30;

    function gearMesh(radius, teeth, colour) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 0.3, Math.max(20, teeth)), mat(colour, { metalness: 0.35, roughness: 0.45 }));
      body.rotation.x = Math.PI / 2;
      g.add(body);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.2, radius * 0.2, 0.42, 14), mat(PALETTE.steelDark, { metalness: 0.6 }));
      hub.rotation.x = Math.PI / 2;
      g.add(hub);
      const toothH = radius * 0.16;
      const toothW = Math.max(0.05, (2 * Math.PI * radius) / teeth * 0.45);
      for (let i = 0; i < teeth; i++) {
        const a = (i / teeth) * Math.PI * 2;
        const tooth = new THREE.Mesh(new THREE.BoxGeometry(toothW, toothH, 0.3), mat(colour, { metalness: 0.35 }));
        const rr = radius + toothH * 0.45;
        tooth.position.set(Math.cos(a) * rr, Math.sin(a) * rr, 0);
        tooth.rotation.z = a - Math.PI / 2;
        g.add(tooth);
      }
      return g;
    }

    let driver = null;
    const driven = gearMesh(R_DRIVEN, teethTarget, PALETTE.steel);
    driven.position.set(1.5, 1.55, 0);
    driven.userData.pick = { id: 'driven', title: 'Driven gear', text: 'The wheel side: slower, and stronger in exactly the same proportion.' };
    root.add(driven);

    const crankArm = new THREE.Group();
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.42, 0.1), mat(PALETTE.steelDark));
    arm.position.y = 0.22;
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.24, 10), mat(PALETTE.orange));
    knob.position.y = 0.44;
    crankArm.add(arm, knob);
    root.add(crankArm);

    const reader = label('3.5 : 1', -3.6, 3.4, 0.8, { size: 24, bold: true });
    root.add(reader);
    const note = label('torque ×3.5, speed ÷3.5', -3.6, 3.0, 0.8, { size: 17 });
    root.add(note);

    const torqueBar = box(0.26, 1, 0.26, PALETTE.hot, 3.5, 0, 1.2);
    const speedBar = box(0.26, 1, 0.26, PALETTE.cool, 4.1, 0, 1.2);
    root.add(torqueBar, speedBar);
    torqueBar.userData.pick = { id: 'torque', title: 'Torque', text: 'Rotational push. A 3.5:1 reduction multiplies the torque at the wheel 3.5 times.' };
    speedBar.userData.pick = { id: 'speed', title: 'Speed', text: 'And cuts it to a third. Power — torque times speed — is unchanged, minus losses.' };

    const updateRatio = (ratio) => {
      if (driver) {
        root.remove(driver);
        driver.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
      }
      const r1 = R_DRIVEN / ratio;
      const teeth1 = Math.max(6, Math.round(teethTarget / ratio));
      driver = gearMesh(r1, teeth1, PALETTE.clay);
      driver.position.set(1.5 - (R_DRIVEN + r1 + 0.03), 1.55, 0);
      driver.userData.pick = { id: 'driver', title: 'Driving gear', text: 'The engine side: fast, and comparatively weak in torque.' };
      root.add(driver);
      crankArm.position.set(1.5 - (R_DRIVEN + r1 + 0.03), 1.55, -1.0);
      root.userData.ratio = ratio;
      root.userData.driver = driver;
      root.userData.teeth = { driver: teeth1, driven: teethTarget };
    };

    const apply = (v) => {
      updateRatio(v);
      torqueBar.scale.y = 0.2 + v * 0.18;
      torqueBar.position.y = torqueBar.scale.y / 2;
      speedBar.scale.y = Math.max(0.12, 1.6 / (0.15 + v * 0.35));
      speedBar.position.y = speedBar.scale.y / 2;
      retext(reader, v.toFixed(1) + ' : 1');
      retext(note, 'torque ×' + v.toFixed(1) + ', speed ÷' + v.toFixed(1));
    };
    param('ratio', apply);

    function retext(sprite, text) {
      const c = document.createElement('canvas');
      const fs = 38;
      const ctx0 = c.getContext('2d');
      ctx0.font = `700 ${fs}px "DM Sans", system-ui, sans-serif`;
      const w = ctx0.measureText(text).width + 28;
      const h = fs * 1.55;
      c.width = w * 2; c.height = h * 2;
      const ctx = c.getContext('2d');
      ctx.scale(2, 2);
      ctx.font = `700 ${fs}px "DM Sans", system-ui, sans-serif`;
      ctx.fillStyle = 'rgba(246,245,236,0.95)';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#25322b';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 14, h / 2);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      sprite.material.map.dispose();
      sprite.material.map = t;
      sprite.material.needsUpdate = true;
      sprite.scale.set(w * 0.0058, h * 0.0058, 1);
    }
    apply(3.5);

    let rot = 0;
    root.userData.update = (dt) => {
      const ratio = root.userData.ratio || 3.5;
      rot += dt * 1.5;
      if (root.userData.driver) root.userData.driver.rotation.z = rot;
      crankArm.rotation.z = rot;
      driven.rotation.z = -rot / ratio - Math.PI / teethTarget;
    };

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 28. engine to wheel */
const L28 = {
  id: 'lec-28',
  palette: 'studio',
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = -0.34;

    const ground = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.2, 4.8), mat(0x4d5854, { roughness: 1 }));
    ground.position.y = -0.1;
    root.add(ground);

    /* engine at the front */
    const engine = new THREE.Group();
    const blk = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.15, 1.15), mat(0x5b6a5f, { metalness: 0.3, roughness: 0.5 }));
    blk.position.y = 0.78;
    engine.add(blk);
    const camCover = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.3, 0.9), mat(0x77857a, { metalness: 0.4 }));
    camCover.position.set(0, 1.4, 0);
    engine.add(camCover);
    engine.position.set(-4.3, 0, 0);
    root.add(engine);
    blk.userData.pick = { id: 'engine', title: 'Engine', text: 'Makes rotation at a narrow, fast band of speeds — nothing like the speeds the wheels need.' };

    /* gearbox, with visible gear pairs */
    const gearbox = new THREE.Group();
    const gbBody = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.95, 0.95), mat(0x8fa0a3, { metalness: 0.45, opacity: 0.9 }));
    gbBody.position.y = 0.62;
    gearbox.add(gbBody);
    const gears = [];
    [-0.18, 0.18].forEach((z, i) => {
      const g = new THREE.Mesh(new THREE.CylinderGeometry(0.3 - i * 0.1, 0.3 - i * 0.1, 0.12, 18), mat(i ? PALETTE.clay : PALETTE.orange, { metalness: 0.4 }));
      g.rotation.x = Math.PI / 2;
      g.position.set(0, 0.62, z + 0.5);
      gearbox.add(g);
      gears.push(g);
    });
    gearbox.position.set(-2.85, 0, 0);
    root.add(gearbox);
    gbBody.userData.pick = { id: 'gearbox', title: 'Gearbox', text: 'Trades engine speed for wheel torque, and lets the engine sit at its efficient speed while road speed changes.' };

    /* prop shaft with universal joints */
    const shaft = new THREE.Group();
    const tubeS = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 2.6, 14), mat(0xb0aa98, { metalness: 0.6 }));
    tubeS.rotation.z = Math.PI / 2;
    tubeS.position.y = 0.42;
    shaft.add(tubeS);
    shaft.position.set(-1.25, 0, 0);
    root.add(shaft);
    [-1.35, 1.35].forEach((x) => {
      const joint = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 10), mat(PALETTE.steelDark, { metalness: 0.6 }));
      joint.position.set(x, 0.42, 0);
      shaft.add(joint);
      joint.userData.pick = { id: 'ujoint', title: 'Universal joint', text: 'Lets the shaft run at an angle, so the axle can move on its suspension while still being driven.' };
    });

    /* differential, half shafts and wheels */
    const diff = new THREE.Mesh(new THREE.SphereGeometry(0.44, 20, 14), mat(0x6b7568, { metalness: 0.45 }));
    diff.position.set(2.2, 0.42, 0);
    root.add(diff);
    diff.userData.pick = { id: 'diff', title: 'Differential', text: 'Splits torque to both wheels and lets them turn at different speeds in a corner — without it, one tyre must skid.' };

    const wheels = [];
    [-1.4, 1.4].forEach((z) => {
      const half = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.3, 10), mat(0xb0aa98, { metalness: 0.6 }));
      half.rotation.x = Math.PI / 2;
      half.position.set(2.2, 0.42, z * 0.5);
      root.add(half);
      const wheel = new THREE.Group();
      const tyre = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.19, 14, 26), mat(0x2f3433, { roughness: 0.9 }));
      tyre.rotation.y = Math.PI / 2;
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.24, 18), mat(0xd8d2c0, { metalness: 0.6 }));
      rim.rotation.z = Math.PI / 2;
      wheel.add(tyre, rim);
      wheel.position.set(2.2, 0.67, z);
      root.add(wheel);
      tyre.userData.pick = { id: 'wheel', title: 'Road wheel', text: 'The contact patch. Everything upstream exists to deliver torque to four patches of rubber the size of your hand.' };
      wheels.push(wheel);
    });

    [
      ['engine', -4.35],
      ['gearbox', -2.6],
      ['prop shaft', -0.4],
      ['differential', 2.0],
      ['to the wheels', 4.35]
    ].forEach(([t, x]) => {
      root.add(label(t, x, 0.5, 2.65, { size: 20 }));
    });

    /* power path, arrowed */
    root.add(flow([[-4.3, 1.0, 0], [-2.85, 0.62, 0], [-1.2, 0.42, 0], [2.2, 0.42, 0], [2.2, 0.67, 1.4]], PALETTE.orange, { count: 22, size: 0.055, speed: 0.3, glow: 1.4 }));

    /* throttle drives wheel speed — and, so a still frame can show it, the
       gauge beside the road and the wind-up in the driveline */
    const gauge = label('2,400 rpm', -1.0, 2.35, 1.4, { size: 22, bold: true });
    root.add(gauge);
    const heat = new THREE.Mesh(new THREE.SphereGeometry(0.55, 18, 12), new THREE.MeshBasicMaterial({ color: 0xe96b42, transparent: true, opacity: 0.0 }));
    heat.position.set(-3.4, 0.7, 0);
    root.add(heat);

    function retext(sprite, text) {
      const c = document.createElement('canvas');
      const fs = 40;
      const ctx0 = c.getContext('2d');
      ctx0.font = `700 ${fs}px "DM Sans", system-ui, sans-serif`;
      const w = ctx0.measureText(text).width + 30;
      const h = fs * 1.6;
      c.width = w * 2; c.height = h * 2;
      const ctx = c.getContext('2d');
      ctx.scale(2, 2);
      ctx.font = `700 ${fs}px "DM Sans", system-ui, sans-serif`;
      ctx.fillStyle = 'rgba(246,245,236,0.95)';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(37,50,43,0.16)';
      ctx.strokeRect(0.5, 0.5, w - 1, h - 1);
      ctx.fillStyle = '#25322b';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 15, h / 2);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      sprite.material.map.dispose();
      sprite.material.map = t;
      sprite.material.needsUpdate = true;
      sprite.scale.set(w * 0.0056, h * 0.0056, 1);
    }

    const apply = (v) => {
      root.userData.throttle = v;
      retext(gauge, Math.round(650 + v * 5350).toLocaleString('en-US') + ' rpm');
      heat.material.opacity = 0.04 + v * 0.22;
      heat.scale.setScalar(0.7 + v * 0.6);
    };
    param('throttle', apply);
    apply(0.5);

    root.userData.update = (dt) => {
      const s = (root.userData.throttle || 0.5) * 9;
      wheels.forEach((w) => { w.rotation.x -= dt * s; });
      tubeS.rotation.x -= dt * s * 0.8;
      gears.forEach((g, i) => { g.rotation.y += dt * s * (i ? 0.5 : 0.36); });
    };

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 29. grip, geometry, stopping */
const L29 = {
  id: 'lec-29',
  palette: 'studio',
  zoom: 0.82,
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = -0.38;

    const road = new THREE.Mesh(new THREE.BoxGeometry(14, 0.12, 4.4), mat(PALETTE.asphalt, { roughness: 0.95 }));
    road.position.y = -0.06;
    root.add(road);
    // centre line
    for (let i = 0; i < 7; i++) {
      const dash = box(0.9, 0.02, 0.1, 0xf2f0e6, -5.7 + i * 1.9, 0.01, 0);
      root.add(dash);
    }

    // the car: simple body + four wheels
    const car = new THREE.Group();
    const bodyC = box(2.0, 0.6, 1.15, PALETTE.orange, 0, 0.5, 0);
    const cabin = box(1.15, 0.5, 1.0, 0xf4f2e6, -0.15, 0.98, 0);
    car.add(bodyC, cabin);
    [[-0.55, 0.5], [0.55, 0.5], [-0.55, -0.5], [0.55, -0.5]].forEach(([x, z]) => {
      const tyre = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.12, 10, 18), mat(0x2a2e2d, { roughness: 0.9 }));
      tyre.rotation.y = Math.PI / 2;
      tyre.position.set(x, 0.26, z);
      car.add(tyre);
    });
    car.position.set(-6.4, 0, 0.0);
    root.userData.car = car;
    root.add(car);
    bodyC.userData.pick = { id: 'car', title: 'The vehicle', text: 'Its only contact with the world is four patches of rubber, each about the size of a hand.' };

    // stopping-distance marks: the car stops earlier or later
    const stopBar = box(0.14, 0.5, 3.0, PALETTE.hot, 0, 0.25, 0, { emissive: PALETTE.hot, emissiveIntensity: 0.4 });
    root.add(stopBar);
    stopBar.userData.pick = { id: 'stop', title: 'Stopping distance', text: 'It grows with the square of speed: double the speed, four times the distance.' };

    // skid marks drawn as a long thin plane
    const skid = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ color: 0x1c1f1e, transparent: true, opacity: 0.4 }));
    skid.rotation.x = -Math.PI / 2;
    skid.position.y = 0.015;
    skid.userData.pick = { id: 'skid', title: 'The friction budget', text: 'Brakes convert motion into heat through the tyres. Wet asphalt halves the friction available, and the distance doubles.' };
    root.add(skid);

    const distanceLabel = label('d = 24 m', 0, 1.75, 2.4, { size: 24, bold: true });
    distanceLabel.scale.multiplyScalar(0.92);
    root.add(distanceLabel);

    const apply = (v) => {
      const kmh = v;
      const d = (Math.pow(kmh / 3.6, 2) / (2 * 0.7 * 9.81));
      const startX = -6.0;
      const x = Math.min(6.4, startX + d * 0.42);
      root.userData.car.position.x = startX;
      stopBar.position.x = x;
      skid.scale.x = Math.max(0.2, x - startX);
      skid.position.x = (startX + x) / 2;
      skid.position.z = 0.36;
      skid.scale.y = 0.16;
      distanceLabel.position.x = (startX + x) / 2;
      retext(distanceLabel, kmh.toFixed(0) + ' km/h → ' + d.toFixed(1) + ' m');
    };
    param('speed', apply);

    function retext(sprite, text) {
      const c = document.createElement('canvas');
      const fs = 34;
      const ctx0 = c.getContext('2d');
      ctx0.font = `700 ${fs}px "DM Sans", system-ui, sans-serif`;
      const w = ctx0.measureText(text).width + 28;
      const h = fs * 1.6;
      c.width = w * 2; c.height = h * 2;
      const ctx = c.getContext('2d');
      ctx.scale(2, 2);
      ctx.font = `700 ${fs}px "DM Sans", system-ui, sans-serif`;
      ctx.fillStyle = 'rgba(246,245,236,0.95)';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(37,50,43,0.16)';
      ctx.strokeRect(0.5, 0.5, w - 1, h - 1);
      ctx.fillStyle = '#25322b';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 14, h / 2);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      sprite.material.map.dispose();
      sprite.material.map = t;
      sprite.material.needsUpdate = true;
      sprite.scale.set(w * 0.0058, h * 0.0058, 1);
    }
    apply(50);

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 30. pavement layers */
const L30 = {
  id: 'lec-30',
  palette: 'studio',
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = -0.22;

    /* a road cross-section, cut so the layers show on the front face */
    const layers = [
      { h: 0.24, w: 8.4, c: 0x3f4644, n: 'surface', title: 'Surface course', text: 'Asphalt or concrete: takes the wear, keeps the water out, provides grip.' },
      { h: 0.42, w: 8.4, c: 0xc2bba8, n: 'base course', title: 'Base course', text: 'The main structural layer: crushed stone that carries the wheel load into the soil.' },
      { h: 0.52, w: 8.4, c: 0xa8a08b, n: 'sub-base', title: 'Sub-base', text: 'Coarse aggregate spreads load and drains water away from the layers above.' },
      { h: 0.80, w: 8.4, c: 0x8a7154, n: 'subgrade', title: 'Subgrade', text: 'Compacted soil. If it is wet and weak, nothing above it can save the road.' }
    ];
    const DEPTH = 1.5;

    layers.forEach((L) => {
      L.mesh = new THREE.Mesh(new THREE.BoxGeometry(L.w, L.h, DEPTH), mat(L.c, { roughness: 0.96 }));
      L.mesh.userData.pick = { id: 'layer-' + L.n, title: L.title, text: L.text };
      root.add(L.mesh);
      L.label = label(L.n, -L.w / 2 - 1.05, 0, 0.86, { size: 21 });
      root.add(L.label);
    });

    /* the load-spread envelope drawn on the cut face */
    const spreadMat = new THREE.MeshBasicMaterial({ color: PALETTE.orange, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false });
    const spread = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape()), spreadMat);
    root.add(spread);
    spread.userData.pick = { id: 'spread', title: 'Load spreading', text: 'A tyre concentrates weight on a patch the size of your hand. Each layer below spreads it wider, so the soil never feels more than it can bear.' };

    /* truck axle on the surface */
    const axle = new THREE.Group();
    [-0.42, 0.42].forEach((z) => {
      const tyre = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.22, 20), mat(0x24282a, { roughness: 0.92 }));
      tyre.rotation.x = Math.PI / 2;
      tyre.position.set(0, 0.3, z);
      axle.add(tyre);
    });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.8, 10), mat(PALETTE.steelDark, { metalness: 0.6 }));
    beam.rotation.x = Math.PI / 2;
    beam.position.set(0, 0.3, 0);
    axle.add(beam);
    axle.position.set(1.5, 0, 0);
    axle.children[0].userData.pick = { id: 'axle-load', title: 'Wheel load', text: 'A fully loaded truck wears a pavement thousands of times faster than a car: damage scales with roughly the fourth power of axle load.' };
    root.add(axle);

    /* water arriving at the ditch */
    const ditch = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.22, DEPTH + 0.4), mat(PALETTE.water, { opacity: 0.85 }));
    ditch.position.set(4.75, 0, 0);
    root.add(ditch);
    ditch.userData.pick = { id: 'drainage', title: 'Drainage', text: 'Crown, shoulders and ditches do more for pavement life than extra thickness does. Water is what kills roads.' };

    const explode = (v) => {
      let bottom = 0;
      for (let i = layers.length - 1; i >= 0; i--) {
        const L = layers[i];
        const y = bottom + L.h / 2;
        L.mesh.position.y = y;
        L.label.position.y = y;
        L.endY = y;
        bottom = y + L.h / 2 + 0.04 + v * 0.62;
      }
      const top = layers[0].endY + layers[0].h / 2;
      const bot = layers[3].endY - layers[3].h / 2;
      const cx = 1.5;
      const sh = new THREE.Shape();
      sh.moveTo(cx - 0.42, top);
      sh.lineTo(cx + 0.42, top);
      sh.lineTo(cx + 1.30, bot);
      sh.lineTo(cx - 1.30, bot);
      sh.closePath();
      spread.geometry.dispose();
      spread.geometry = new THREE.ShapeGeometry(sh);
      spread.position.z = DEPTH / 2 + 0.01;
      axle.position.y = top;
      ditch.position.y = layers[3].endY;
    };
    param('explode', explode);
    explode(0.45);

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 31. traffic flow collapse */
const L31 = {
  id: 'lec-31',
  palette: 'studio',
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = -0.62;

    const road = new THREE.Mesh(new THREE.BoxGeometry(20, 0.1, 5.2), mat(PALETTE.asphalt, { roughness: 0.95 }));
    road.position.y = -0.05;
    root.add(road);
    for (let i = 0; i < 20; i++) {
      root.add(box(0.9, 0.02, 0.12, 0xf0eee2, -9 + i * 1.0, 0.01, 0));
    }

    /* rush hour: cars are added as density rises, and they slow as they bunch */
    const cars = [];
    const colours = [PALETTE.orange, PALETTE.cream, PALETTE.steel, PALETTE.clay, PALETTE.sageDeep, PALETTE.warm];
    for (let i = 0; i < 46; i++) {
      const c = new THREE.Group();
      const b = box(0.62, 0.24, 0.3, colours[i % colours.length], 0, 0.15, 0);
      const roof = box(0.3, 0.15, 0.26, 0x2f3433, -0.03, 0.33, 0);
      c.add(b, roof);
      c.userData.lane = i % 2 === 0 ? -1.15 : 1.15;
      if (i === 0) c.userData.pick = { id: 'car', title: 'A car in the flow', text: 'Individual drivers each choose a gap. Where those choices interact you get shockwaves that travel backwards through the queue.' };
      c.userData.cruise = 0.9 + (i % 5) * 0.06;
      c.visible = false;
      cars.push(c);
      root.add(c);
    }

    /* the fundamental diagram: flow against density, with a live operating point */
    const panel = box(7.2, 3.4, 0.1, 0xf3f1e6, 0.4, 3.9, -2.2);
    root.add(panel);
    panel.userData.pick = { id: 'chart', title: 'Flow vs density', text: 'Throughput peaks at a critical density and then collapses. Congestion is a phase change, not a simple shortage of road.' };

    const cx0 = -2.5, cy0 = 2.85, cw = 5.0, ch = 2.0;
    const curvePts = [];
    for (let i = 0; i <= 40; i++) {
      const d = i / 40;
      curvePts.push(new THREE.Vector3(cx0 + d * cw, cy0 + 4 * d * (1 - d) * ch * 0.62, -2.13));
    }
    const curve = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curvePts), 60, 0.045, 8, false),
      mat(PALETTE.orange, { roughness: 0.5 })
    );
    root.add(curve);
    curve.userData.pick = { id: 'curve', title: 'The fundamental diagram', text: 'Flow rises with density, peaks, then collapses. The right-hand side is the jam: more cars, fewer cars per hour.' };

    root.add(box(cw + 0.3, 0.03, 0.03, 0x8d958c, cx0 + cw / 2, cy0 - 0.06, -2.13));
    root.add(box(0.03, ch * 0.72, 0.03, 0x8d958c, cx0 - 0.12, cy0 + ch * 0.34, -2.13));
    root.add(label('density →', cx0 + cw / 2, cy0 - 0.42, -2.13, { size: 22, bg: false }));
    root.add(label('flow', cx0 - 0.75, cy0 + ch * 0.62, -2.13, { size: 22, bg: false }));

    const marker = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), mat(PALETTE.hot, { emissive: PALETTE.hot, emissiveIntensity: 0.8 }));
    marker.position.z = -2.05;
    marker.userData.pick = { id: 'operating-point', title: 'The operating point', text: 'Where this road is right now. Push it past the peak and throughput falls while everyone waits longer.' };
    root.add(marker);

    const readout = label('1,300 veh / hour', cx0 + cw / 2, 5.62, -2.13, { size: 22, bold: true });
    root.add(readout);

    function retext(sprite, text) {
      const c = document.createElement('canvas');
      const fs = 36;
      const ctx0 = c.getContext('2d');
      ctx0.font = `700 ${fs}px "DM Sans", system-ui, sans-serif`;
      const w = ctx0.measureText(text).width + 30;
      const h = fs * 1.6;
      c.width = w * 2; c.height = h * 2;
      const ctx = c.getContext('2d');
      ctx.scale(2, 2);
      ctx.font = `700 ${fs}px "DM Sans", system-ui, sans-serif`;
      ctx.fillStyle = 'rgba(243,241,230,0.96)';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#25322b';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 15, h / 2);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      sprite.material.map.dispose();
      sprite.material.map = t;
      sprite.material.needsUpdate = true;
      sprite.scale.set(w * 0.0062, h * 0.0062, 1);
    }

    const apply = (v) => {
      const n = Math.min(cars.length, Math.max(4, Math.round(6 + v * 40)));
      const span = 19.4;
      const gap = span / n;
      cars.forEach((c, i) => {
        c.visible = i < n;
        c.position.z = c.userData.lane;
        c.userData.phase = ((i * gap + 0.1) % span) / span;
        c.position.x = -span / 2 + c.userData.phase * span;
      });
      root.userData.density = v;
      root.userData.count = n;
      root.userData.gap = gap;
      root.userData.speed = lerp(3.4, 0.16, Math.pow(v, 2.1)) * Math.min(1, gap / 1.15);
      const flow = Math.round(120 + 1180 * (4 * v * (1 - v)) / 1.0 * (v < 0.85 ? 1 : Math.max(0.05, 1 - (v - 0.85) * 4)));
      root.userData.flow = flow;
      retext(readout, flow.toLocaleString() + ' veh / hour');
      marker.position.x = cx0 + v * cw;
      marker.position.y = cy0 + 4 * v * (1 - v) * ch * 0.62;
    };
    param('density', apply);
    apply(0.35);

    root.userData.update = (dt) => {
      const v = root.userData.density || 0.35;
      const speed = root.userData.speed;
      cars.forEach((c) => {
        if (!c.visible) { c.position.x = -9.7 + c.userData.phase * 19.4; return; }
        const step = Math.min(dt, 0.05) * speed * c.userData.cruise;
        c.userData.phase = (c.userData.phase + step / 19.4) % 1;
        c.position.x = -9.7 + c.userData.phase * 19.4;
      });
      root.userData.flow = Math.round(120 + 1180 * (4 * v * (1 - v)));
    };

    add(root);
    return root;
  }
};

export const MODELS = { 26: L26, 27: L27, 28: L28, 29: L29, 30: L30, 31: L31 };
