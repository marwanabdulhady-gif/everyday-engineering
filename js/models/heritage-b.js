// Heritage Collection, models 105–108: pump, noria, alembic, silver globe.
import {
  THREE, PALETTE, mat, glowMat, lineMat, mesh, box, cyl, sph, torus, cone, plane,
  group, label, arrow, flow, dashed, tube, at, rot, clamp, lerp
} from '../core/toolkit.js';
import {
  H, metal, clay, glass, part, gear, plinth, stream, rayBundle, animate,
  modernEcho, timeline, eraPins, archRing
} from './heritage-parts.js';

/* =========================================================== 105 RECIPROCATING PUMP */
const ReciprocatingPump = {
  id: 'heritage-105-reciprocating-pump',
  palette: 'gallery',
  zoom: 0.9,
  build({ add, param }) {
    const root = new THREE.Group();
    root.add(plinth("AL-JAZARI'S RECIPROCATING PUMP", '13th century · crank, twin pistons, clack valves · 12 m lift', 6.4, 3.2));

    /* river */
    root.add(plane(6.0, 2.2, H.water, -1.2, 0.06, 0, { opacity: 0.55, roughness: 0.25, metalness: 0.1 }));
    const riverFlow = stream([[-4.0, 0.12, 0.6], [-2.0, 0.12, 0.6], [0.0, 0.12, 0.6], [1.6, 0.12, 0.6]], H.waterLight, { count: 16, size: 0.05, speed: 0.22 });
    root.add(riverFlow);

    /* paddle wheel */
    const paddle = new THREE.Group();
    paddle.add(cyl(0.62, 0.62, 0.16, H.woodDark, 0, 0, 0, { rotation: [Math.PI / 2, 0, 0], segments: 20 }));
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const p = box(0.14, 0.56, 0.42, H.wood, Math.cos(a) * 0.78, Math.sin(a) * 0.78, 0, { rotation: [0, 0, a], roughness: 0.95 });
      paddle.add(p);
    }
    paddle.position.set(-2.3, 0.92, 0.15);
    part(paddle, 'paddle', 'Paddle wheel', 'Built beside a flowing river with half its paddle in the current: the river is the prime mover, free and continuous.');
    root.add(paddle);

    /* gear train */
    const gears = new THREE.Group();
    const g1 = gear(0.52, 14, 0.12, H.brass);
    g1.position.set(-1.5, 1.05, 0.15);
    const g2 = gear(0.36, 10, 0.12, H.copper);
    g2.position.set(-0.82, 1.52, 0.15);
    gears.add(g1, g2);
    part(gears, 'gears', 'Gear train', 'Internal gearing carries the wheel\'s rotation to the crank, setting the piston stroke rate.');
    root.add(gears);

    /* crank + connecting rods + two pistons */
    const crank = new THREE.Group();
    const crankDisc = cyl(0.34, 0.34, 0.1, H.brassDark, 0, 0, 0, { rotation: [Math.PI / 2, 0, 0], segments: 24, metalness: 0.7 });
    crank.add(crankDisc);
    const pin = sph(0.075, H.gold, 0.22, 0, 0.09, { metalness: 0.8 });
    crank.add(pin);
    crank.position.set(-0.2, 1.52, 0.15);
    part(crank, 'crank', 'Crank & connecting rods', 'The first known crank in a crank-connecting-rod system: rotary motion becomes the linear motion a piston needs. Car engines still use it.');
    root.add(crank);

    const vesselMat = new THREE.MeshStandardMaterial({ color: H.copper, metalness: 0.55, roughness: 0.35, transparent: true, opacity: 1, side: THREE.DoubleSide });
    const pistons = new THREE.Group();
    const pistonParts = [];
    [0.98, -0.98].forEach((z, i) => {
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 1.35, 20, 1, true), vesselMat);
      sleeve.rotation.z = Math.PI / 2;
      sleeve.position.set(1.1, 1.45, z);
      pistons.add(sleeve);
      const head = cyl(0.23, 0.23, 0.12, H.brass, 0, 0, 0, { rotation: [0, 0, Math.PI / 2], segments: 20, metalness: 0.75 });
      head.position.set(0.6, 1.45, z);
      pistons.add(head);
      pistonParts.push({ head, base: 0.6, phase: i * Math.PI });
      const rod = tube([[0.2, 1.52, 0.15], [0.4, 1.48, z * 0.6], [0.6, 1.45, z]], 0.035, H.steel, { segments: 20, metalness: 0.6 });
      pistons.add(rod);
    });
    part(pistons, 'pistons', 'Twin copper pistons', 'One piston sucks while the other delivers — an early double-acting principle. Seals had to be good enough that suction drew water, not air.');
    root.add(pistons);

    /* valves and pipes */
    const valves = new THREE.Group();
    const valveFlaps = [];
    [0.98, -0.98].forEach((z) => {
      const seat = box(0.22, 0.22, 0.22, H.brassDark, 1.86, 1.45, z, { metalness: 0.6 });
      valves.add(seat);
      const flap = box(0.03, 0.2, 0.2, H.gold, 1.98, 1.45, z, { metalness: 0.7 });
      valves.add(flap);
      valveFlaps.push(flap);
      valves.add(box(0.2, 0.2, 0.2, H.brassDark, 0.35, 0.55, z, { metalness: 0.6 }));
    });
    part(valves, 'valves', 'One-way clack valves', 'The inlet valve opens on the pull stroke while the outlet stays shut; on the push stroke the reverse happens. Water is rectified into one direction.');
    root.add(valves);

    const pipes = new THREE.Group();
    [0.98, -0.98].forEach((z) => {
      pipes.add(tube([[0.35, 0.14, z], [0.35, 0.55, z], [0.35, 1.2, z], [0.42, 1.45, z]], 0.075, H.copper, { segments: 30 }));
      pipes.add(tube([[1.86, 1.45, z], [2.2, 1.6, z * 0.6], [2.2, 2.5, z * 0.3], [2.2, 2.9, 0]], 0.075, H.copper, { segments: 40 }));
    });
    pipes.add(cyl(0.34, 0.34, 0.12, H.brassDark, 2.2, 2.95, 0, { metalness: 0.6 }));
    part(pipes, 'pipes', 'Suction & delivery pipes', 'The inlet pipe is submerged; the delivery pipe lifts water about twelve metres into the supply system for irrigation and sanitation.');
    root.add(pipes);

    const water = stream([
      [0.35, 0.14, 0.98], [0.35, 0.6, 0.98], [0.5, 1.4, 0.98], [1.7, 1.45, 0.98],
      [2.2, 1.7, 0.6], [2.2, 2.5, 0.3], [2.2, 2.95, 0]
    ], H.waterLight, { count: 20, size: 0.055, speed: 0.24, glow: 1.15 });
    part(water, 'water', 'Water being lifted', 'Follow a parcel of water: sucked in through a clack valve, pushed out on the next stroke, then up the delivery pipe.');
    root.add(water);
    root.add(label('12 m LIFT →', 2.2, 3.25, 0, { size: 22, bold: true }));

    let motion = 0.55;
    param('motion', (v) => {
      motion = v;
      water.userData.setSpeed?.(0.05 + v * 0.55);
      riverFlow.userData.setSpeed?.(0.06 + v * 0.5);
    });
    param('cutaway', (v) => {
      vesselMat.opacity = 1 - v * 0.8;
      vesselMat.transparent = v > 0.01;
      vesselMat.needsUpdate = true;
      valves.position.y = v * 0.45;
      pipes.position.y = v * 0.2;
      crank.position.z = 0.15 + v * 0.6;
    });
    const modern = modernEcho('pump');
    root.add(modern);
    timeline({ param, add }, modern, { x: 4.6 });
    root.add(eraPins('13th century', 'NOW', 4.6));

    animate(root, (dt, t) => {
      const w = 0.3 + motion * 3.1;
      paddle.rotation.z -= dt * w * 0.45;
      g1.rotation.z += dt * w;
      g2.rotation.z -= dt * w * 1.45;
      crank.rotation.z += dt * w * 1.9;
      pistonParts.forEach((p, i) => {
        p.head.position.x = p.base + Math.sin(t * w * 1.9 + p.phase) * 0.38;
      });
      valveFlaps.forEach((f, i) => { f.rotation.z = Math.sin(t * w * 1.9 + i * Math.PI) * 0.5; });
    });

    return root;
  }
};

/* =========================================================== 106 NORIA */
const Noria = {
  id: 'heritage-106-noria',
  palette: 'gallery',
  zoom: 0.88,
  build({ add, param }) {
    const root = new THREE.Group();
    root.add(plinth('THE NORIA', 'A river lifts itself into an aqueduct · medieval al-Andalus', 6.8, 3.2));

    const channel = new THREE.Group();
    channel.add(plane(6.4, 2.0, H.water, -0.6, 0.05, 0, { opacity: 0.6, roughness: 0.2 }));
    channel.add(box(6.4, 0.3, 0.2, H.stone, -0.6, 0.12, 1.0, { roughness: 0.95 }));
    channel.add(box(6.4, 0.3, 0.2, H.stone, -0.6, 0.12, -1.0, { roughness: 0.95 }));
    part(channel, 'channel', 'River channel', 'A slow current is the only power input. Paddles in the flow turn the whole wheel without fuel or an attendant.');
    root.add(channel);

    const wheel = new THREE.Group();
    wheel.position.set(-1.3, 2.05, 0);
    const R = 1.55;
    wheel.add(torus(R, 0.09, H.wood, 0, 0, 0, { segments: 48, roughness: 0.95 }));
    wheel.add(torus(R * 0.96, 0.06, H.woodDark, 0, 0, 0.1, { segments: 48 }));
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      wheel.add(box(R * 1.9, 0.07, 0.09, H.woodDark, 0, 0, 0, { rotation: [0, 0, a], roughness: 0.95 }));
    }
    const axle = cyl(0.16, 0.16, 1.8, H.woodDark, 0, 0, 0, { rotation: [Math.PI / 2, 0, 0], segments: 16 });
    wheel.add(axle);
    part(axle, 'axle', 'Axle & bearings', 'A single horizontal axle carries the whole wheel. Bearing friction and timber weight are what the river must overcome.');
    const paddle = new THREE.Group();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      paddle.add(box(0.16, 0.42, 0.66, H.wood, Math.cos(a) * (R + 0.18), Math.sin(a) * (R + 0.18), 0, { rotation: [0, 0, a], roughness: 0.95 }));
    }
    wheel.add(paddle);
    part(paddle, 'paddle', 'Current paddles', 'Broad paddles on the rim catch the current. Torque scales with paddle area and flow speed — and so does the maximum lift.');

    const buckets = new THREE.Group();
    const potMat = clay(H.copper, { roughness: 0.8 });
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const pot = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.78), potMat);
      pot.rotation.x = Math.PI;
      pot.position.set(Math.cos(a) * R, Math.sin(a) * R, 0.28);
      pot.castShadow = true;
      buckets.add(pot);
      const rim = torus(0.18, 0.025, H.brassDark, pot.position.x, pot.position.y, 0.28, { rotation: [Math.PI / 2, 0, 0], segments: 18 });
      buckets.add(rim);
    }
    wheel.add(buckets);
    part(buckets, 'buckets', 'Pots / buckets on the rim', 'Each fixed-volume pot is both a pump and a flow meter: revolutions × pot volume = discharge rate.');
    root.add(wheel);

    /* aqueduct and field */
    const aqueduct = new THREE.Group();
    aqueduct.add(box(3.2, 0.12, 0.55, H.stone, 1.75, 3.5, 0, { roughness: 0.95 }));
    [-1, 1].forEach((s) => aqueduct.add(box(0.14, 0.36, 0.55, H.marble, 1.75, 3.28, s * 0.22)));
    aqueduct.add(cyl(0.16, 0.16, 2.4, H.stone, 0.35, 2.3, 0, { roughness: 0.95 }));
    part(aqueduct, 'aqueduct', 'Aqueduct / flume', 'Each pot tips at the crown into a fixed flume. A carefully surveyed gradient then carries water to fields above the river bank.');
    root.add(aqueduct);

    const field = new THREE.Group();
    field.add(plane(2.2, 1.7, H.grass, 4.2, 0.12, 0, { color: 0x8fae83, roughness: 1 }));
    for (let i = -2; i <= 2; i++) field.add(box(1.9, 0.06, 0.1, H.patina, 4.2, 0.16, i * 0.3, { roughness: 1 }));
    part(field, 'field', 'Irrigated field', 'In the Valencia region around 8,000 norias fed rice plantations; the book calls the agricultural system the most scientific of its age.');
    root.add(field);

    const lifted = stream([
      [-1.3, 0.5, 0.3], [-2.8, 1.4, 0.3], [-2.8, 3.4, 0.3], [-1.3, 3.6, 0.3],
      [0.2, 3.55, 0], [2.0, 3.5, 0], [3.4, 3.3, 0], [4.2, 0.3, 0]
    ], H.waterLight, { count: 22, size: 0.055, speed: 0.16, glow: 1.1 });
    part(lifted, 'water', 'Lifted water', 'Current → wheel → bucket → flume → field. Four conversions, no fuel. Each one is also a possible loss.');
    root.add(lifted);
    root.add(label('LIFT HEIGHT Δh', -3.5, 2.2, 0, { size: 22, bold: true }));

    let motion = 0.55;
    param('motion', (v) => {
      motion = v;
      lifted.userData.setSpeed?.(0.04 + v * 0.32);
    });
    param('cutaway', (v) => {
      buckets.scale.setScalar(1 + v * 0.28);
      paddle.scale.setScalar(1 + v * 0.2);
      aqueduct.position.y = v * 0.55;
    });
    const modern = modernEcho('irrigation');
    root.add(modern);
    timeline({ param, add }, modern, { x: 5.0 });
    root.add(eraPins('MEDIEVAL', 'NOW', 5.0));

    animate(root, (dt) => {
      wheel.rotation.z -= dt * (0.12 + motion * 0.85);
    });

    return root;
  }
};

/* =========================================================== 107 ALEMBIC STILL */
const Alembic = {
  id: 'heritage-107-alembic',
  palette: 'gallery',
  zoom: 0.95,
  build({ add, param }) {
    const root = new THREE.Group();
    root.add(plinth('THE ALEMBIC STILL', 'Jabir ibn Hayyan · 8th century · al-anbiq, "head of the still"', 6.2, 3.2));

    const glassMat = new THREE.MeshStandardMaterial({ color: 0xd8e6e4, metalness: 0.05, roughness: 0.16, transparent: true, opacity: 0.46, side: THREE.DoubleSide, depthWrite: false });
    const liquidMat = new THREE.MeshStandardMaterial({ color: 0xc97b4a, roughness: 0.3, transparent: true, opacity: 0.85 });

    /* furnace & flame */
    const flame = new THREE.Group();
    flame.add(box(1.35, 0.42, 1.2, H.brick || 0xb06a4e, -1.55, 0.24, 0, { roughness: 0.95 }));
    for (let i = 0; i < 5; i++) {
      const f = cone(0.12, 0.45 + (i % 3) * 0.16, H.flame, -1.9 + i * 0.18, 0.7, -0.25 + (i % 2) * 0.3, { emissive: 0xff8a3c, emissiveIntensity: 0.8 });
      flame.add(f);
    }
    flame.add(sph(0.3, 0xff8a3c, -1.55, 0.66, 0, { emissive: 0xff8a3c, emissiveIntensity: 1.4, opacity: 0.35 }));
    part(flame, 'flame', 'Furnace flame', 'Heat is the lever: enough to vaporise the volatile fraction, not so much that everything boils over at once.');
    root.add(flame);

    /* cucurbit (boiling flask) */
    const cucurbit = new THREE.Group();
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.62, 24, 18), glassMat);
    bulb.position.set(-1.55, 1.25, 0);
    bulb.scale.set(1, 0.92, 1);
    cucurbit.add(bulb);
    const liquid = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.55), liquidMat);
    liquid.rotation.x = Math.PI;
    liquid.position.set(-1.55, 1.05, 0);
    cucurbit.add(liquid);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.6, 20, 1, true), glassMat);
    neck.position.set(-1.55, 1.95, 0);
    cucurbit.add(neck);
    for (let i = 0; i < 6; i++) cucurbit.add(sph(0.075, H.silk, -1.75 + (i % 3) * 0.2, 1.05, -0.18 + Math.floor(i / 3) * 0.3));
    part(cucurbit, 'cucurbit', 'Cucurbit · boiling vessel', 'Rose petals and water, or wine and salt, or crude oil: the mixture whose components have different boiling points.');
    root.add(cucurbit);

    /* alembic head */
    const alembic = new THREE.Group();
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), glassMat);
    cap.position.set(-1.55, 2.2, 0);
    alembic.add(cap);
    alembic.add(torus(0.21, 0.03, H.copper, -1.55, 2.2, 0, { rotation: [Math.PI / 2, 0, 0], metalness: 0.6 }));
    const spout = tube([[-1.55, 2.35, 0], [-1.2, 2.45, 0], [-0.7, 2.35, 0], [-0.45, 2.1, 0]], 0.09, H.copper, { segments: 40 });
    alembic.add(spout);
    part(alembic, 'alembic', 'Alembic head (al-anbiq)', 'The head gathers vapour and channels it into the tube. Its Arabic name became the English word for the whole apparatus.');
    root.add(alembic);

    /* condenser: a cooled coil in a water jacket */
    const condenser = new THREE.Group();
    const jacket = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.35, 20, 1, true), glass(0x8fc9d8, 0.28));
    jacket.position.set(0.15, 1.55, 0);
    condenser.add(jacket);
    const coilPts = [];
    for (let i = 0; i <= 40; i++) {
      const u = i / 40;
      coilPts.push(new THREE.Vector3(0.15 + Math.cos(u * Math.PI * 7) * 0.28, 2.15 - u * 1.2, Math.sin(u * Math.PI * 7) * 0.28));
    }
    condenser.add(tube(coilPts, 0.055, H.copper, { segments: 90, metalness: 0.6 }));
    condenser.add(cyl(0.52, 0.52, 0.08, H.brassDark, 0.15, 2.2, 0, { metalness: 0.6 }));
    condenser.add(cyl(0.52, 0.52, 0.08, H.brassDark, 0.15, 0.88, 0, { metalness: 0.6 }));
    part(condenser, 'condenser', 'Cooling coil / condenser', 'The condenser removes exactly the heat the furnace added. Boiling and cooling are one continuous machine, not two separate steps.');
    root.add(condenser);

    /* receiver */
    const receiver = new THREE.Group();
    const flask = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 16), glassMat);
    flask.position.set(1.45, 0.68, 0);
    receiver.add(flask);
    const distillate = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), glass(H.turquoise, 0.85));
    distillate.rotation.x = Math.PI;
    distillate.position.set(1.45, 0.55, 0);
    receiver.add(distillate);
    receiver.add(cyl(0.12, 0.12, 0.42, H.brassDark, 1.45, 1.2, 0, { metalness: 0.6 }));
    part(receiver, 'receiver', 'Receiver flask', 'A separate vessel collects the distillate — rosewater, essential oil, alcohol, or a petroleum fraction.');
    root.add(receiver);

    const vapour = stream([
      [-1.55, 1.5, 0], [-1.55, 2.2, 0], [-1.2, 2.42, 0], [-0.6, 2.3, 0],
      [0.15, 2.1, 0], [0.15, 1.5, 0], [0.15, 0.95, 0], [0.7, 0.85, 0],
      [1.2, 1.1, 0], [1.45, 0.85, 0]
    ], 0xf0c07a, { count: 24, size: 0.05, speed: 0.16, glow: 1.35 });
    part(vapour, 'vapour', 'Vapour path', 'Only the more volatile component makes the journey. Follow the particles: this is a separation process, not a transformation.');
    root.add(vapour);

    const product = stream([[1.45, 0.95, 0], [1.45, 0.7, 0]], H.turquoise, { count: 6, size: 0.045, speed: 0.4, glow: 1.1 });
    part(product, 'product', 'Distillate', 'The book\'s first celebrated products were rosewater and essential oils; the same principle now yields petrol, kerosene and plastics.');
    root.add(product);
    root.add(label('BOIL → COOL → COLLECT', -0.4, 2.95, 0, { size: 23, bold: true }));

    let motion = 0.55;
    param('motion', (v) => {
      motion = v;
      vapour.userData.setSpeed?.(0.04 + v * 0.42);
      liquidMat.color.setHex(v > 0.66 ? 0xd05a3a : 0xc97b4a);
      flame.children.forEach((c) => { if (c.material && c.material.emissiveIntensity !== undefined) c.scale.setScalar(0.75 + v * 0.6); });
    });
    param('cutaway', (v) => {
      glassMat.opacity = 0.46 - v * 0.32;
      alembic.position.y = v * 0.8;
      condenser.position.y = v * 0.35;
      jacket.material.opacity = 0.28 + v * 0.3;
    });
    const modern = modernEcho('refinery');
    root.add(modern);
    timeline({ param, add }, modern, { x: 4.5 });
    root.add(eraPins('8th century', 'NOW', 4.5));

    animate(root, (dt, t) => {
      const k = 0.4 + motion * 0.6;
      liquid.scale.y = 1 + Math.sin(t * 3 * k) * 0.035;
      flame.children.forEach((c, i) => { if (c.isMesh && c.geometry.type === 'ConeGeometry') c.scale.y = 0.8 + Math.sin(t * 6 + i) * 0.2; });
    });

    return root;
  }
};

/* =========================================================== 108 AL-IDRISI GLOBE */
const IdrisiGlobe = {
  id: 'heritage-108-idrisi-globe',
  palette: 'gallery',
  zoom: 0.94,
  build({ add, param }) {
    const root = new THREE.Group();
    root.add(plinth("AL-IDRISI'S SILVER GLOBE", 'Palermo · 1154 CE · the Book of Roger · south at the top', 6.4, 3.2));

    /* a hand-drawn-looking silver globe texture */
    function globeTexture() {
      const c = document.createElement('canvas');
      c.width = 1024; c.height = 512;
      const x = c.getContext('2d');
      x.fillStyle = '#c9cdd0'; x.fillRect(0, 0, 1024, 512);
      x.fillStyle = '#8fa9b5';
      [[40, 120, 160, 110], [250, 80, 230, 130], [520, 150, 300, 150], [810, 110, 170, 120], [120, 300, 180, 110], [430, 320, 180, 90], [700, 300, 240, 120]].forEach(([px, py, w, h]) => {
        x.beginPath(); x.ellipse(px, py, w / 2, h / 2, 0.2, 0, Math.PI * 2); x.fill();
      });
      x.strokeStyle = 'rgba(37,50,43,0.35)'; x.lineWidth = 2;
      for (let i = 1; i < 7; i++) {
        const y = (i / 7) * 512;
        x.beginPath(); x.moveTo(0, y); x.lineTo(1024, y); x.stroke();
      }
      for (let i = 1; i < 12; i++) {
        const px = (i / 12) * 1024;
        x.beginPath(); x.moveTo(px, 0); x.lineTo(px, 512); x.stroke();
      }
      x.strokeStyle = 'rgba(37,50,43,0.6)'; x.lineWidth = 3;
      x.beginPath(); x.moveTo(0, 256); x.lineTo(1024, 256); x.stroke();
      x.fillStyle = '#25322b'; x.font = 'bold 28px "DM Sans", sans-serif';
      x.fillText('AFRICA', 150, 360); x.fillText('ASIA', 570, 210); x.fillText('EUROPE', 350, 140);
      x.font = '22px "DM Sans", sans-serif'; x.fillText('SOUTH ↑', 40, 40);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    }
    const tex = globeTexture();

    const stand = new THREE.Group();
    stand.add(cyl(0.85, 0.95, 0.16, H.woodDark, -1.0, 0.12, 0, { segments: 24, roughness: 0.95 }));
    stand.add(cyl(0.09, 0.09, 0.8, H.brass, -1.0, 0.6, 0, { metalness: 0.75 }));
    const meridian = torus(1.28, 0.045, H.brassDark, -1.0, 1.75, 0, { segments: 56, metalness: 0.7 });
    stand.add(meridian);
    part(stand, 'stand', 'Stand & meridian ring', 'A ring and a base let the sphere be turned and read at a chosen latitude — the globe as an instrument, not an ornament.');
    root.add(stand);

    const globe = new THREE.Group();
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(1.18, 48, 32), new THREE.MeshStandardMaterial({ map: tex, metalness: 0.55, roughness: 0.35 }));
    globe.add(sphere);
    globe.position.set(-1.0, 1.75, 0);
    part(globe, 'globe', 'Silver globe', 'Al-Idrisi made a silver globe to stress that the Earth is round, alongside his atlas of seventy maps for King Roger II.');
    root.add(globe);

    const continents = new THREE.Group();
    continents.add(torus(1.2, 0.016, H.copper, -1.0, 1.75, 0, { rotation: [Math.PI / 2, 0, 0], segments: 56, metalness: 0.6 }));
    part(continents, 'continents', 'Engraved lands', 'Europe, Asia and Africa north of the equator, two centuries before Marco Polo — drawn from travellers and earlier authors.');
    root.add(continents);

    const climates = new THREE.Group();
    for (let i = 1; i < 7; i++) {
      const lat = (i / 7 - 0.5) * Math.PI;
      const r = 1.2 * Math.cos(lat);
      const y = 1.75 + 1.2 * Math.sin(lat);
      const ring = torus(r, 0.012, H.gold, -1.0, y, 0, { rotation: [Math.PI / 2, 0, 0], segments: 48, metalness: 0.7 });
      climates.add(ring);
    }
    part(climates, 'climates', 'Seven climate bands', 'Al-Idrisi described hemispheres, climates, seas and gulfs, and calculated the Earth\'s circumference at 22,900 miles.');
    root.add(climates);

    const compass = new THREE.Group();
    compass.add(arrow([0, 0, 0], [0, 0.8, 0], H.copper, { radius: 0.03 }));
    compass.position.set(-1.0, 3.15, 0);
    compass.add(label('SOUTH AT TOP', 0, 1.0, 0, { size: 22, bold: true }));
    part(compass, 'compass', 'Orientation convention', 'The Arabic looks upside down because people in those days looked up South. A convention, declared, is what makes a map usable.');
    root.add(compass);

    /* the seventy sheets unroll on cutaway */
    const map = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const sheet = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.05), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.94, side: THREE.DoubleSide }));
      sheet.rotation.x = -Math.PI / 2;
      sheet.position.set(0.9 + i * 0.08, 0.16 + i * 0.02, -0.9 + i * 0.95);
      sheet.scale.x = 0.06;
      sheet.userData.i = i;
      map.add(sheet);
    }
    part(map, 'map', 'The Book of Roger · 70 sheets', 'A sectional atlas: the round world divided into rectangular, queryable sheets with a travel guide and distances.');
    root.add(map);

    root.add(label('22,900 MILES AROUND', -1.0, 3.75, 0, { size: 22, bold: true }));

    let motion = 0.55;
    param('motion', (v) => { motion = v; });
    param('cutaway', (v) => {
      map.children.forEach((s, i) => {
        s.scale.x = 0.06 + v * 0.94;
        s.position.x = 0.9 + v * (0.55 + i * 0.12);
      });
      globe.position.y = 1.75 + v * 0.35;
      climates.position.y = v * 0.35;
      continents.position.y = v * 0.35;
    });
    const modern = modernEcho('gis');
    root.add(modern);
    timeline({ param, add }, modern, { x: 4.4 });
    root.add(eraPins('1154 CE', 'NOW', 4.4));

    animate(root, (dt) => {
      globe.rotation.y += dt * (0.04 + motion * 0.5);
      continents.rotation.y = globe.rotation.y;
      climates.rotation.y = globe.rotation.y * 0.5;
    });

    return root;
  }
};

export const HERITAGE_MODELS = {
  105: ReciprocatingPump,
  106: Noria,
  107: Alembic,
  108: IdrisiGlobe
};
