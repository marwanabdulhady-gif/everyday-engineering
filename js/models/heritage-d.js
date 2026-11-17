/* Heritage Collection · models 113–114 (v3.1)
   113 — Taqi al-Din six-cylinder monobloc pump, after the 1001 Inventions
         devices page and the 3D rendering in the Google Arts & Culture
         "1001 Inventions" collection.
   114 — Al-Jazari's scribe clock, after the Google Arts & Culture story
         "Al-Jazari's Elephant Clock: an amazing feat of early engineering":
         tapered beaker, float, pulley, counterweight and a rotating scribe.

   Both use the v3.1 museum vocabulary: procedural girih / brocade textures,
   gilded ornament bands, gallery lighting and a shared plinth language.
*/
import { THREE, box, cyl, cone, sph, torus, tube, group, plane, label } from '../core/toolkit.js';
import {
  H, metal, clay, glass, part, gear, plinth, stream, animate,
  modernEcho, timeline, eraPins, archRing,
  girihTexture, brocadeTexture, textured, inlaidPanel, robedFigure,
  dome, dialFace, ornamentBand, dragonPivot, atmosphere
} from './heritage-parts.js';

/* =========================================== 113 SIX-CYLINDER MONOBLOC PUMP */
const SixCylinderPump = {
  id: 'heritage-113-six-cylinder-pump',
  palette: 'gallery',
  zoom: 0.94,
  build({ add, param }) {
    const root = new THREE.Group();
    root.add(plinth("TAQI AL-DIN'S SIX-CYLINDER PUMP", 'c. 1551 · camshaft · monobloc cylinders · clack valves', 6.6, 3.1));
    root.add(atmosphere(30, 5.6, 4.4));

    /* ------------------------------------------------------ the water wheel */
    const wheel = new THREE.Group();
    const spinner = new THREE.Group();
    [-0.21, 0.21].forEach((dx) => {
      const rim = torus(1.12, 0.075, H.woodDark, dx, 0, 0, { rotation: [0, Math.PI / 2, 0], segments: 48, roughness: 0.86 });
      spinner.add(rim);
    });
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const y = Math.cos(a) * 1.12, z = Math.sin(a) * 1.12;
      const paddle = box(0.42, 0.44, 0.09, H.wood, 0, y, z, { rotation: [a, 0, 0], roughness: 0.9 });
      spinner.add(paddle);
      spinner.add(box(0.06, 2.24, 0.07, H.woodDark, 0, 0, 0, { rotation: [a + Math.PI / 2, 0, 0], roughness: 0.88 }));
    }
    spinner.add(cyl(0.15, 0.15, 0.62, H.brass, 0, 0, 0, { rotation: [0, 0, Math.PI / 2], metalness: 0.78 }));
    wheel.add(spinner);
    wheel.position.set(-2.55, 1.28, 0);
    part(wheel, 'wheel', 'River wheel · the power source',
      'A water wheel turns the camshaft. Taqi al-Din needed no animal or human power: the river supplied a steady rotation, and the lobes turned it into six timed strokes.');
    root.add(wheel);
    /* the mill race beneath it */
    root.add(plane(2.4, 0.9, H.water, -2.55, 0.12, 0, { rx: -Math.PI / 2, opacity: 0.55 }));
    root.add(stream([[-3.6, 0.55, 0], [-2.55, 0.3, 0], [-1.6, 0.18, 0]], H.waterLight, { count: 7, size: 0.035, speed: 0.5 }));

    /* -------------------------------------------------------- the camshaft */
    const cam = new THREE.Group();
    const shaft = cyl(0.11, 0.11, 5.1, H.brassDark, 0, 0, 0,
      { rotation: [0, 0, Math.PI / 2], metalness: 0.76, roughness: 0.3 });
    cam.add(shaft);
    const lobes = [];
    const X = [-2.0, -1.2, -0.4, 0.4, 1.2, 2.0];
    X.forEach((x, i) => {
      const lobe = new THREE.Group();
      /* eccentric disc = the cam */
      const disc = cyl(0.26, 0.26, 0.18, H.copper, 0, 0, 0,
        { rotation: [0, 0, Math.PI / 2], metalness: 0.68, roughness: 0.34, segments: 24 });
      lobe.add(disc);
      const nose = box(0.18, 0.16, 0.2, H.gold, 0, 0.20, 0, { metalness: 0.8, roughness: 0.26 });
      lobe.add(nose);
      lobe.rotation.x = (i / 6) * Math.PI * 2;
      lobe.position.x = x;
      cam.add(lobe);
      lobes.push(lobe);
      cam.add(torus(0.13, 0.02, H.gold, x - 0.13, 0, 0, { rotation: [0, Math.PI / 2, 0], metalness: 0.82 }));
    });
    cam.position.set(0, 1.05, -0.15);
    part(cam, 'camshaft', 'Camshaft · six staggered lobes',
      'Six lobes are set at different angles around one shaft. Their spacing is the firing order: a mechanical programme cut in metal, centuries before engine camshafts timed valves.');
    root.add(cam);

    /* --------------------------------------------------- the monobloc deck */
    const block = new THREE.Group();
    const caseMat = textured(null, { color: H.woodDark, roughness: 0.85, metalness: 0.06 });
    const sleeveMat = textured(null, { color: H.copper, roughness: 0.32, metalness: 0.72, side: THREE.DoubleSide });
    const casing = new THREE.Mesh(new THREE.BoxGeometry(4.9, 0.62, 1.15), caseMat);
    casing.position.set(0, 1.66, 0.25);
    casing.castShadow = true; casing.receiveShadow = true;
    block.add(casing);
    block.add(box(5.0, 0.09, 1.25, H.brass, 0, 1.99, 0.25, { metalness: 0.78, roughness: 0.3 }));
    /* girih-inlaid side panels */
    [-0.36, 0.86].forEach((z) => {
      const p = inlaidPanel(4.7, 0.44, 0.05);
      p.position.set(0, 1.38, z);
      block.add(p);
    });
    const cylinders = [];
    const pistons = [];
    const rods = [];
    X.forEach((x, i) => {
      const sleeve = new THREE.Mesh(
        new THREE.CylinderGeometry(0.20, 0.20, 0.90, 24, 1, true),
        sleeveMat
      );
      sleeve.position.set(x, 2.30, 0.25);
      block.add(sleeve);
      block.add(torus(0.21, 0.028, H.brass, x, 2.75, 0.25, { rotation: [Math.PI / 2, 0, 0], metalness: 0.8 }));
      block.add(torus(0.21, 0.028, H.brass, x, 1.85, 0.25, { rotation: [Math.PI / 2, 0, 0], metalness: 0.8 }));
      cylinders.push(sleeve);
      const piston = cyl(0.175, 0.175, 0.10, H.gold, x, 2.1, 0.25, { metalness: 0.85, roughness: 0.22 });
      block.add(piston);
      pistons.push(piston);
      const rod = cyl(0.035, 0.035, 1.05, H.brass, x, 1.55, 0.25, { metalness: 0.8 });
      root.add(rod);
      rods.push(rod);
      /* follower foot resting on the cam */
      root.add(sph(0.09, H.steel, x, 1.02, 0.25, { metalness: 0.7 }));
      /* suction pipe with a hinged clack flap */
      const pipe = tube([[x, 1.72, 0.25], [x, 1.2, 0.25], [x, 0.35, 0.72]], 0.065, H.copper, { segments: 22, radial: 10, metalness: 0.66 });
      root.add(pipe);
      const flap = box(0.16, 0.025, 0.16, H.brass, x, 1.72, 0.25, { metalness: 0.8 });
      root.add(flap);
    });
    part(block, 'cylinders', 'Monobloc · six copper cylinders',
      'Six cylinders are bored into one block. Staggered strokes overlap so at least one is always delivering; the shared casing also holds the valve seats and keeps them aligned.');
    root.add(block);

    const pistonsGroup = new THREE.Group();
    part(pistonsGroup, 'pistons', 'Six pistons & followers',
      'Each cam lifts a follower and piston; a weight or spring returns it. On the up-stroke the chamber fills, on the down-stroke the water is pushed up and cannot flow back.');
    root.add(pistonsGroup);

    /* --------------------------------------------------- valves and header */
    const valves = new THREE.Group();
    X.forEach((x, i) => {
      const seat = cyl(0.13, 0.13, 0.10, H.brassDark, x, 2.84, 0.25, { metalness: 0.72 });
      valves.add(seat);
      const lid = box(0.22, 0.035, 0.20, H.brass, x, 2.90, 0.25, { rotation: [0, 0, 0.2], metalness: 0.8 });
      valves.add(lid);
      valves.add(tube([[x, 2.88, 0.25], [x, 3.16, 0.25], [x, 3.24, 0.25]], 0.055, H.copper, { segments: 14, radial: 8 }));
    });
    part(valves, 'valves', 'Clack valves · one-way flow',
      'A hinged flap on each suction and delivery pipe is a non-return valve. These twelve simple flaps are what turn six oscillating plungers into a pump — no controller, no timing, no electricity.');
    root.add(valves);

    const header = new THREE.Group();
    header.add(cyl(0.15, 0.15, 4.75, H.copper, 0, 3.26, 0.25, { rotation: [0, 0, Math.PI / 2], metalness: 0.7, roughness: 0.34 }));
    X.forEach((x) => header.add(torus(0.16, 0.025, H.gold, x, 3.26, 0.25, { rotation: [0, Math.PI / 2, 0], metalness: 0.82 })));
    header.add(tube([[2.35, 3.26, 0.25], [2.72, 3.26, 0.25], [2.72, 4.05, 0.25]], 0.145, H.copper, { segments: 22, radial: 12, metalness: 0.7 }));
    header.add(cone(0.24, 0.18, H.brass, 2.72, 4.18, 0.25, { metalness: 0.78 }));
    const jet = stream([[2.72, 4.30, 0.25], [2.72, 4.75, 0.25], [2.72, 4.2, 0.25]], H.waterLight, { count: 8, size: 0.045, speed: 0.6 });
    jet.visible = false;
    part(header, 'header', 'Delivery header · smoothed output',
      'Six pulsed outlets merge into one rising main. Their summed flow is nearly steady — the same reason an inline-six engine runs smoothly.');
    root.add(header);
    root.add(jet);

    /* ------------------------------------------------------ the controls */
    let speed = 0.55;
    param('motion', (v) => { speed = v; });
    param('cutaway', (v) => {
      caseMat.transparent = sleeveMat.transparent = v > 0.02;
      caseMat.opacity = 1 - v * 0.78;
      sleeveMat.opacity = 1 - v * 0.72;
      caseMat.needsUpdate = sleeveMat.needsUpdate = true;
      jet.visible = v > 0.1;
      valves.position.y = v * 0.18;
    });
    const modern = modernEcho('pump');
    modern.position.set(-2.2, 0.1, -1.6);
    root.add(modern);
    timeline({ param, add }, modern, { x: 4.9 });
    root.add(eraPins('c. 1551 CE', 'NOW', 4.9));
    root.add(label('SIX STROKES · ONE SHAFT', -3.2, 4.35, 0, { size: 21, bold: true }));

    animate(root, (dt, t) => {
      const a = t * (0.5 + speed * 2.4);
      spinner.rotation.x = a * 0.55;
      cam.rotation.x = a;
      X.forEach((x, i) => {
        const phase = (i / 6) * Math.PI * 2;
        const lift = Math.max(0, Math.sin(a + phase)) * 0.44;
        pistons[i].position.y = 2.1 + lift;
        rods[i].position.y = 1.55 + lift;
        valves.children[i * 3 + 1].rotation.z = 0.2 + lift * 0.9;
      });
    });

    return root;
  }
};

/* ====================================================== 114 SCRIBE CLOCK */
const ScribeClock = {
  id: 'heritage-114-scribe-clock',
  palette: 'gallery',
  zoom: 0.97,
  build({ add, param }) {
    const root = new THREE.Group();
    root.add(plinth("AL-JAZARI'S SCRIBE CLOCK", '1206 CE · tapered beaker · float · pulley · graduated arc', 5.4, 3.0));
    root.add(atmosphere(28, 4.6, 4.8));

    /* --------------------------------------------------- the supply header */
    const reservoir = new THREE.Group();
    const bowl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.48, 0.55, 28),
      metal(H.copper, { roughness: 0.32, side: THREE.DoubleSide })
    );
    bowl.position.set(-1.55, 3.35, 0);
    reservoir.add(bowl);
    reservoir.add(torus(0.62, 0.04, H.brass, -1.55, 3.62, 0, { rotation: [Math.PI / 2, 0, 0], metalness: 0.8 }));
    reservoir.add(cyl(0.48, 0.48, 0.03, H.water, -1.55, 3.55, 0, { opacity: 0.65 }));
    reservoir.add(tube([[-1.55, 3.1, 0], [-1.55, 2.86, 0], [-1.12, 2.80, 0]], 0.05, H.copper, { segments: 20, radial: 8 }));
    part(reservoir, 'reservoir', 'Header reservoir · metered trickle',
      'A small upper vessel supplies a steady, metered trickle into the clock below. A constant input interval is the metronome; everything else is calibration.');
    root.add(reservoir);

    /* -------------------------------------------------- the tapered beaker */
    const vessel = new THREE.Group();
    const profile = [[-1.05, 0.30], [-0.52, 0.66], [0, 0.70], [0.52, 0.66], [1.05, 0.30]];
    /* A lathe gives the true changing cross-section: wide at the top, narrow
       at the bottom, so the falling head is compensated by the vessel shape. */
    const lathePts = [
      new THREE.Vector2(0.30, 0.15), new THREE.Vector2(0.42, 0.42),
      new THREE.Vector2(0.56, 0.86), new THREE.Vector2(0.68, 1.38),
      new THREE.Vector2(0.74, 1.92), new THREE.Vector2(0.70, 2.00)
    ];
    const shellMat = textured(null, {
      color: H.waterLight, metalness: 0.05, roughness: 0.16,
      opacity: 0.30, side: THREE.DoubleSide
    });
    const shell = new THREE.Mesh(new THREE.LatheGeometry(lathePts, 36), shellMat);
    shell.position.set(-1.05, 0.12, 0);
    vessel.add(shell);
    const waterMat = textured(null, { color: H.water, roughness: 0.18, metalness: 0.05, opacity: 0.62 });
    const water = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.34, 1.55, 32), waterMat);
    water.position.set(-1.05, 0.92, 0);
    vessel.add(water);
    vessel.add(torus(0.70, 0.045, H.brass, -1.05, 2.12, 0, { rotation: [Math.PI / 2, 0, 0], metalness: 0.8 }));
    vessel.add(ornamentBand(0.70, 2.12, 12));
    vessel.add(cyl(0.80, 0.80, 0.09, H.brassDark, -1.05, 0.10, 0, { metalness: 0.72 }));
    part(vessel, 'beaker', 'Tapered beaker · geometric calibration',
      'A full vessel drains faster than an empty one. Al-Jazari shapes the beaker so its changing cross-section cancels the falling head — a nonlinear problem solved with geometry, not a correction table.');
    root.add(vessel);

    const drip = stream([[-1.12, 2.80, 0], [-1.05, 2.35, 0], [-1.05, 1.90, 0]], H.waterLight, { count: 8, size: 0.04, speed: 0.32 });
    root.add(drip);

    /* ----------------------------------------------- float, cord, pulley */
    const floatGrp = new THREE.Group();
    const floatDisc = new THREE.Mesh(
      new THREE.SphereGeometry(0.34, 24, 16),
      textured(null, { color: H.wood, roughness: 0.88, metalness: 0.06 })
    );
    floatDisc.scale.y = 0.42;
    floatDisc.position.set(-1.05, 0.9, 0);
    floatGrp.add(floatDisc);
    floatGrp.add(sph(0.06, H.brass, -1.05, 1.05, 0, { metalness: 0.8 }));
    part(floatGrp, 'float', 'Float · the sensor',
      'The float rises with the water level. It is the machine\'s sensor: a continuous physical quantity converted into a cord\'s travel.');
    root.add(floatGrp);

    const pulley = new THREE.Group();
    const drum = cyl(0.36, 0.36, 0.14, H.brass, 0, 0, 0, { rotation: [Math.PI / 2, 0, 0], metalness: 0.8, segments: 32 });
    pulley.add(drum);
    pulley.add(torus(0.37, 0.035, H.gold, 0, 0, 0.08, { metalness: 0.84 }));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      pulley.add(box(0.05, 0.66, 0.04, H.brassDark, 0, 0, 0.09, { rotation: [0, 0, a], metalness: 0.72 }));
    }
    pulley.position.set(-0.15, 2.68, 0);
    part(pulley, 'pulley', 'Pulley · translation into rotation',
      'A cord from the float passes over a pulley and turns the scribe; a counterweight keeps it taut. No gear train is needed to make a rising level into a turning figure.');
    root.add(pulley);
    root.add(tube([[-1.05, 1.22, 0], [-1.05, 2.35, 0], [-0.52, 2.68, 0], [-0.15, 3.04, 0], [0.55, 3.04, 0], [0.88, 2.68, 0]], 0.018, H.woodDark, { segments: 44, radial: 6 }));
    root.add(cyl(0.13, 0.13, 0.3, H.steel, 0.88, 2.48, 0, { metalness: 0.7 }));

    /* -------------------------------------------- the scribe and the arc */
    const scribe = robedFigure(H.lapis);
    scribe.position.set(0.95, 1.86, 0.05);
    scribe.scale.setScalar(1.1);
    const pen = new THREE.Group();
    pen.add(box(0.035, 0.42, 0.035, H.ink, 0.24, 0.30, 0.06, { rotation: [0, 0, 0.28] }));
    pen.add(cone(0.035, 0.12, H.gold, 0.30, 0.12, 0.06, { rotation: [0, 0, Math.PI], metalness: 0.8 }));
    scribe.add(pen);
    part(scribe, 'scribe', 'The scribe · a rotating display',
      'The figure turns slowly as the cord is pulled. His pen crosses a graduated arc, writing the hour as a line — both a display and a record of what the machine did.');
    root.add(scribe);

    const arc = new THREE.Group();
    const arcPanel = archRing(1.05, 1.2, 0.12, 0.08, H.brass);
    arcPanel.position.set(0.95, 1.25, -0.05);
    arc.add(arcPanel);
    const face = plane(1.8, 0.9, H.ivory, 0.95, 1.15, -0.12, { rx: 0, opacity: 0.92 });
    arc.add(face);
    /* graduation marks, drawn as small gold slats */
    for (let i = 0; i <= 15; i++) {
      const a = Math.PI * (0.12 + (i / 15) * 0.76);
      const x = 0.95 + Math.cos(a) * 0.86;
      const y = 1.15 + Math.sin(a) * 0.62;
      const tick = box(0.018, i % 5 === 0 ? 0.14 : 0.08, 0.02, H.ink, x, y, -0.10, { rotation: [0, 0, -a] });
      arc.add(tick);
    }
    arc.add(label('HOURS', 0.95, 1.98, -0.14, { size: 22, bold: true }));
    part(arc, 'arc', 'Graduated arc · a written record',
      'A dial points; a pen leaves a trace. Chart recorders, strip charts and plotters are descendants of this idea: write a measurement as a line you can read afterwards.');
    root.add(arc);

    /* decorative pavilion behind the figure */
    const back = inlaidPanel(2.9, 2.4, 0.08);
    back.position.set(0.95, 0.6, -0.9);
    root.add(back);
    root.add(ornamentBand(0.7, 2.12, 12));

    /* ------------------------------------------------------ the controls */
    let rate = 0.55;
    param('motion', (v) => { rate = v; });
    param('cutaway', (v) => {
      shellMat.opacity = 0.30 + (1 - v) * 0.28;
      waterMat.opacity = 0.62 + v * 0.2;
      water.scale.y = 0.5 + v * 0.5;
      water.position.y = 0.55 + v * 0.37;
      drip.visible = v > 0.05;
      back.position.z = -0.9 - v * 0.35;
    });
    const modern = modernEcho('clock');
    modern.position.y = 0.12;
    root.add(modern);
    timeline({ param, add }, modern, { x: 4.0 });
    root.add(eraPins('1206 CE', 'NOW', 4.0));

    animate(root, (dt, t) => {
      const u = (t * (0.025 + rate * 0.10)) % 1;
      const rise = u * 1.25;
      floatDisc.position.y = 0.42 + rise;
      floatGrp.children[1].position.y = 0.57 + rise;
      water.scale.y = 0.5 + u * 0.5;
      water.position.y = 0.55 + u * 0.37;
      pulley.rotation.z = -u * Math.PI * 2;
      scribe.rotation.y = -u * 1.4;
      pen.rotation.z = Math.sin(u * Math.PI * 2) * 0.12;
    });

    return root;
  }
};

export const HERITAGE_MODELS = { 113: SixCylinderPump, 114: ScribeClock };
