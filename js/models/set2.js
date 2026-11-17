// Models for lectures 8–13: water treatment, wastewater, fuel and power.
import { THREE, PALETTE, mat, box, cyl, sph, torus, group, label, arrow, flow, dashed, tube, plane, clamp, lerp } from '../core/toolkit.js';

const tank = (r, h, x, y, z, color, opacity = 1) => {
  const g = new THREE.Group();
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 26, 1, true), mat(color, { opacity: opacity, side: THREE.DoubleSide, roughness: 0.6 }));
  g.add(shell);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.03, 8, 30), mat(PALETTE.steelDark));
  rim.rotation.x = Math.PI / 2; rim.position.y = h / 2; g.add(rim);
  g.position.set(x, y, z);
  return g;
};

/* ------------------------------------------------ 8. water treatment plant */
const L8 = {
  id: 'lec-08',
  palette: 'blue',
  build({ add, pick, param }) {
    const root = new THREE.Group();

    // basins in a row, connected by channels
    const STAGE_TEXT = [
      'Coagulation: a chemical neutralises the charges that keep fine particles apart, so they can clump.',
      'Flocculation: gentle stirring lets the particles collide and grow into heavy flocs.',
      'Sedimentation: still water lets the flocs settle; clear water flows over the weir.',
      'Filtration: sand traps the remaining particles and the organisms attached to them.',
      'Disinfection: a chlorine residual protects the water all the way to the tap.'
    ];

    const basins = [
      { x: -4.6, r: 0.9, h: 0.8, name: 'Coagulation', color: PALETTE.sky },
      { x: -2.3, r: 0.9, h: 0.8, name: 'Flocculation', color: PALETTE.skyDeep },
      { x: 0.0, r: 1.0, h: 0.8, name: 'Sedimentation', color: PALETTE.water },
      { x: 2.4, r: 0.8, h: 0.7, name: 'Filtration', color: PALETTE.sand },
      { x: 4.6, r: 0.7, h: 0.9, name: 'Clear well', color: PALETTE.sageDeep }
    ];
    const waterMats = [];
    basins.forEach((b, i) => {
      const t = tank(b.r, b.h + 0.2, b.x, (b.h + 0.2) / 2, 0, 0xd7d3c4);
      root.add(t);
      const w = new THREE.Mesh(new THREE.CylinderGeometry(b.r - 0.06, b.r - 0.06, b.h, 24), mat(b.color, { opacity: 0.85, roughness: 0.2 }));
      w.position.set(b.x, b.h / 2 + 0.05, 0);
      root.add(w);
      waterMats.push(w);
      t.userData.pick = { id: 'stage-' + i, title: b.name, text: STAGE_TEXT[i] };
    });



    // connecting channels
    for (let i = 0; i < basins.length - 1; i++) {
      const a = basins[i], b = basins[i + 1];
      const ch = new THREE.Mesh(new THREE.BoxGeometry(b.x - a.x - a.r - b.r + 0.3, 0.12, 0.3), mat(PALETTE.sky, { opacity: 0.7 }));
      ch.position.set((a.x + b.x) / 2, a.h - 0.05, 0);
      root.add(ch);
    }

    // flow through the plant
    const path = basins.map((b) => [b.x, b.h + 0.1, 0]);
    const flowLine = flow(path, PALETTE.skyDeep, { count: 26, size: 0.07, speed: 0.16, glow: 1.2 });
    root.add(flowLine);

    // inlet pipe: turbid water
    const inlet = tube([[-6.6, 0.6, 0], [-5.6, 0.6, 0], [-4.6, 0.55, 0]], 0.13, PALETTE.clay);
    root.add(inlet);

    // turbidity particles introduced at the inlet
    const turbMat = mat(0x8a6a4a, { roughness: 1 });
    const turb = [];
    for (let i = 0; i < 90; i++) {
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 5), turbMat);
      p.userData = { t: Math.random(), basin: 0, speed: 0.05 + Math.random() * 0.04 };
      p.position.set(-4.6, 0.3, 0);
      turb.push(p); root.add(p);
    }

    const applyTurbidity = (v) => {
      turb.forEach((p, i) => { p.visible = (i / turb.length) < v; });
      turbMat.opacity = 0.35 + v * 0.6;
    };
    param('turbidity', applyTurbidity);
    applyTurbidity(0.5);

    // operator building
    const hut = box(1.1, 0.9, 1.0, PALETTE.cream, 0.0, 0.45, 2.0);
    root.add(hut);
    hut.userData.pick = { id: 'operator', title: 'The plant operator', text: 'The last line of defence. Walkerton failed here, not in the chemistry.' };

    root.userData.update = (dt, t) => {
      turb.forEach((p) => {
        p.userData.t += dt * p.userData.speed;
        const u = p.userData.t % 1;
        // travel along the basins, becoming less visible as treatment progresses
        const x = -4.6 + u * 9.2;
        p.position.x = x;
        p.position.y = 0.15 + Math.sin(u * 12 + p.userData.speed * 40) * 0.08 + 0.25;
        p.position.z = Math.sin(u * 9 + p.userData.speed * 60) * 0.3;
        p.visible = u < 0.55 && p.userData.enabled !== false && (u < 0.12 || p.userData.idx / turb.length < turnOn);
      });
    };
    let turnOn = 0.5;
    param('turbidity', (v) => { turnOn = v; });

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 9. wastewater: sewer to river */
const L9 = {
  id: 'lec-09',
  palette: 'studio',
  build({ add, pick, param }) {
    const root = new THREE.Group();

    // house
    const house = group(
      box(1.6, 1.1, 1.2, PALETTE.cream, -4.6, 0.55, 0),
      box(1.8, 0.1, 1.4, PALETTE.brick, -4.6, 1.12, 0)
    );
    root.add(house);

    // sewer line descending under the street
    const pts = [[-4.4, 0.15, 0], [-3.0, 0.05, 0], [-1.6, -0.12, 0], [0.0, -0.3, 0], [1.2, -0.5, 0]];
    const sewer = tube(pts, 0.15, PALETTE.steelDark, { segments: 60, radial: 10 });
    root.add(sewer);
    sewer.userData.pick = { id: 'sewer', title: 'Gravity sewer', text: 'A graded pipe. Layout decisions made early decide the pumping bill for a century.' };

    // grit and primary settling tanks
    const primary = tank(0.85, 0.9, 2.2, 0.45, 0, 0xd7d3c4);
    root.add(primary);
    const primaryWater = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.7, 22), mat(0x9aa08c, { opacity: 0.9, roughness: 0.3 }));
    primaryWater.position.set(2.2, 0.36, 0);
    root.add(primaryWater);
    primary.userData.pick = { id: 'primary', title: 'Primary settling', text: 'Solids sink, grease floats. A third of the load removed by gravity alone.' };

    // aeration tank with bubbling air
    const aeration = new THREE.Group();
    [[0, 0.8, 2.5, 0.08], [0, -0.8, 2.5, 0.08], [1.25, 0, 0.08, 1.6], [-1.25, 0, 0.08, 1.6]].forEach(([x, z, w, d]) => {
      const wallm = new THREE.Mesh(new THREE.BoxGeometry(w, 0.7, d), mat(0xd7d3c4));
      wallm.position.set(x, 0.35, z);
      aeration.add(wallm);
    });
    const floorA = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.08, 1.6), mat(0xd7d3c4));
    floorA.position.y = 0.04; aeration.add(floorA);
    aeration.position.set(4.4, 0, 0);
    root.add(aeration);
    const aerWater = new THREE.Mesh(new THREE.BoxGeometry(2.36, 0.5, 1.46), mat(0x6f8a63, { opacity: 0.9 }));
    aerWater.position.set(4.4, 0.32, 0);
    root.add(aerWater);
    aeration.userData.pick = { id: 'aeration', title: 'Aeration tank', text: 'Air grows the microbes that eat the organic load. This is the heart of the plant.' };
    const bubbles = [];
    for (let i = 0; i < 40; i++) {
      const b = sph(0.035, 0xe8f2e0, 4.4 + (Math.random() - 0.5) * 2.2, Math.random() * 0.4, (Math.random() - 0.5) * 1.3);
      b.userData.speed = 0.3 + Math.random() * 0.5;
      bubbles.push(b); root.add(b);
    }

    // clarifier
    const clar = tank(0.8, 0.7, 6.7, 0.35, 0, 0xd7d3c4);
    root.add(clar);
    const clarWater = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.5, 22), mat(PALETTE.sky, { opacity: 0.9 }));
    clarWater.position.set(6.7, 0.3, 0);
    root.add(clarWater);

    // river
    const river = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.16, 2.6), mat(PALETTE.water, { opacity: 0.75 }));
    river.position.set(9.0, 0.08, 0.4);
    root.add(river);
    river.userData.pick = { id: 'river', title: 'Receiving water', text: 'The river is somebody else\'s supply. Design to its capacity, not just to the permit.' };

    // outfall
    root.add(flow([[7.5, 0.3, 0], [8.2, 0.2, 0.2], [9.0, 0.12, 0.4]], PALETTE.sky, { count: 12, size: 0.06, speed: 0.3, glow: 1.1 }));

    // combined sewer overflow: only appears at high flow
    const overflow = flow([[0.2, -0.2, 0], [0.4, 0.1, 1.6], [0.6, 0.12, 2.8]], 0xb08b5e, { count: 10, size: 0.06, speed: 0.4, glow: 0.6 });
    root.add(overflow);

    // biogas holder
    const gas = sph(0.45, PALETTE.warm, 4.4, 1.15, -1.2, { opacity: 0.85 });
    root.add(gas);
    gas.userData.pick = { id: 'biogas', title: 'Digester gas', text: 'The sludge is digested into biogas, which heats the plant and often generates its electricity.' };

    const applyFlow = (v) => {
      bubbles.forEach((b, i) => { b.visible = i / bubbles.length < 0.3 + v * 0.7; });
      overflow.visible = v > 0.78;
      aerWater.material.opacity = 0.6 + v * 0.35;
    };
    param('flow', applyFlow);
    applyFlow(0.45);

    /* read the plant as a train running diagonally through the frame */
    root.rotation.y = -0.12;
    root.add(label('sewer', -2.6, 1.55, 0.9, { size: 18 }));
    root.add(label('settling', 2.2, 1.6, 0.9, { size: 18 }));
    root.add(label('aeration', 4.4, 1.85, 0.9, { size: 18 }));
    root.add(label('clarifier', 6.7, 1.6, 0.9, { size: 18 }));
    root.add(label('river', 9.1, 1.85, 1.0, { size: 18 }));

    root.userData.update = (dt) => {
      bubbles.forEach((b) => {
        b.position.y += dt * b.userData.speed * 0.4;
        if (b.position.y > 0.6) { b.position.y = 0.05; b.position.x = 4.4 + (Math.random() - 0.5) * 2.2; }
      });
    };

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 10. fossil fuels: seam to socket */
const L10 = {
  id: 'lec-10',
  palette: 'dusk',
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = -0.1;

    /* --- a cut block of ground with three seams in it --- */
    const earth = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.0, 2.6), mat(0x7b6a52, { roughness: 1 }));
    earth.position.set(-4.2, -1.0, 0);
    root.add(earth);
    earth.userData.pick = { id: 'overburden', title: 'Overburden', text: 'Rock, sand and soil above the resource. How much of it you must move sets the cost per tonne.' };

    const seams = [
      { y: -0.45, h: 0.34, c: 0x33323a, t: 'Coal seam', d: 'A swamp forest compressed for 300 million years, now 0.3 m of rock you can burn. Two-thirds of it stays behind as ash, CO2 and heat.' },
      { y: -1.2, h: 0.3, c: 0x4a3a2e, t: 'Oil-bearing rock', d: 'Liquid hydrocarbons rarely sit in a pool; they coat the grains of rock and must be pushed out.' },
      { y: -1.7, h: 0.26, c: 0xa9a08d, t: 'Gas reservoir', d: 'Gas is the same chemistry as a lighter fraction. It sits in the pore spaces, held down by the cap rock.' }
    ];
    seams.forEach((s) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(4.42, s.h, 2.62), mat(s.c, { roughness: 0.9 }));
      m.position.set(-4.2, s.y, 0);
      root.add(m);
      m.userData.pick = { id: 'seam-' + s.t, title: s.t, text: s.d };
    });

    /* --- three wells come up out of the block --- */
    const coalShaft = box(0.34, 2.4, 0.34, 0x5c6d70, -5.0, 0.4, -0.6);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.1, 0.8), mat(PALETTE.steelDark, { metalness: 0.3 }));
    head.position.set(-5.0, 1.62, -0.6);
    root.add(head);
    [-0.3, 0.3].forEach((dx) => root.add(box(0.08, 0.9, 0.08, 0x5c6d70, -5.0 + dx, 2.05, -0.6)));
    root.add(box(0.7, 0.08, 0.08, 0x5c6d70, -5.0, 2.5, -0.6));
    coalShaft.userData.pick = { id: 'mine', title: 'Mine', text: 'Coal is dug: the seam is followed with shafts and roadways, and the roof is held up behind you.' };
    const oilWell = box(0.16, 2.2, 0.16, 0x8d9490, -4.2, 0.3, 0.55);
    oilWell.userData.pick = { id: 'oilwell', title: 'Oil well', text: 'Drilled, cased and perforated. The same bore can produce for decades, and the pressure falls every year.' };
    const gasWell = box(0.16, 1.9, 0.16, 0x8d9490, -3.4, 0.15, 0.9);
    gasWell.userData.pick = { id: 'gaswell', title: 'Gas well', text: 'The lightest fraction rises on its own — which is why gas is the cheapest of the three to lift.' };
    root.add(coalShaft, oilWell, gasWell);

    /* --- rail line to the power station --- */
    const rail = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.07, 0.14), mat(PALETTE.steelDark));
    rail.position.set(-1.4, 0.06, 0.4);
    rail.rotation.y = -0.05;
    root.add(rail);
    const wagon = group(box(0.6, 0.36, 0.42, 0x33383a, 0, 0.28, 0), box(0.5, 0.18, 0.32, 0x111417, 0, 0.42, 0));
    wagon.position.set(-2.0, 0, 0.4);
    root.add(wagon);
    wagon.userData.pick = { id: 'rail', title: 'Fuel transport', text: 'A fuel is only as useful as the network that moves it. Rail built the coal economy.' };

    /* a pipeline, for the oil and gas */
    const pipe = tube([[-4.2, 0.5, 0.55], [-2.6, 0.34, 0.62], [-1.0, 0.3, 0.5], [0.6, 0.3, 0.2]], 0.07, PALETTE.steelDark, { segments: 30, radial: 8 });
    root.add(pipe);
    pipe.userData.pick = { id: 'pipeline', title: 'Pipeline', text: 'And a network for the fluids: hundreds of kilometres of steel, kept above the point where the gas hydrates.' };
    /* v3.2 audit fix: this lecture declares a `flow` slider but the model
       never registered a handler for it. Capture the instanced flows so the
       control can actually drive the fuel chain. */
    const fuelFlow = flow([[-4.2, 0.52, 0.55], [-2.0, 0.36, 0.6], [0.4, 0.32, 0.25]], PALETTE.orange, { count: 14, size: 0.05, speed: 0.28 });
    root.add(fuelFlow);

    /* --- power station: boiler house, turbine hall, stack --- */
    const boiler = box(1.3, 1.5, 1.3, PALETTE.cream, 2.6, 0.75, -0.5);
    const hall = box(1.5, 0.85, 1.1, PALETTE.sageDeep, 2.6, 0.42, 0.9);
    const stack = cyl(0.2, 0.26, 2.5, 0xc9c4b4, 3.5, 1.25, -0.9);
    root.add(boiler, hall, stack);
    boiler.userData.pick = { id: 'boiler', title: 'Boiler', text: 'Pulverised coal burns like a gas and boils water at 300 bar — 600 times atmospheric pressure.' };
    stack.userData.pick = { id: 'stack', title: 'Emission control', text: 'Precipitators, scrubbers and catalysts clean the flue gas. They remove the solids and the sulphur, not the carbon.' };
    hall.userData.pick = { id: 'turbine', title: 'Turbine hall', text: 'Steam expands through blades and the generator on the same shaft makes electricity.' };

    /* smoke */
    const smoke = [];
    for (let i = 0; i < 22; i++) {
      const s = sph(0.15 + Math.random() * 0.1, 0xc4c0b8, 3.5 + (Math.random() - 0.5) * 0.2, 2.6 + Math.random() * 0.5, -0.9, { opacity: 0.4 });
      s.userData.speed = 0.2 + Math.random() * 0.3;
      smoke.push(s); root.add(s);
    }

    /* transmission line to a house */
    const pylon1 = cyl(0.03, 0.05, 1.4, PALETTE.steelDark, 4.7, 0.7, 0.2);
    const pylon2 = cyl(0.03, 0.05, 1.2, PALETTE.steelDark, 5.9, 0.6, -0.4);
    root.add(pylon1, pylon2);
    root.add(dashed([[3.5, 1.4, 0.4], [4.7, 1.4, 0.2], [5.9, 1.2, -0.4], [6.7, 1.0, -0.8]], PALETTE.orange, { dash: 0.12, gap: 0.1 }));
    const house = group(box(0.95, 0.7, 0.85, PALETTE.cream, 7.1, 0.35, -1.0), box(1.05, 0.08, 0.95, PALETTE.brick, 7.1, 0.72, -1.0));
    root.add(house);
    house.userData.pick = { id: 'house', title: 'The socket', text: 'The whole chain exists to light one room. That is the everyday end of a fossil fuel.' };
    const gridFlow = flow([[3.6, 1.45, 0.4], [4.7, 1.4, 0.2], [5.9, 1.2, -0.4], [6.9, 0.9, -0.95]], PALETTE.orange, { count: 12, size: 0.05, speed: 0.3, glow: 1.4 });
    root.add(gridFlow);

    /* labels along the chain */
    [['extraction', -4.2, 2.4], ['transport', -1.6, 1.0], ['conversion', 2.6, 1.9], ['to the socket', 6.3, 1.3]]
      .forEach(([t, x, y]) => root.add(label(t, x, y, 0.2, { size: 18 })));

    let flowRate = 0.5;
    const applyFlow = (v) => {
      flowRate = v;
      /* Instanced flows expose setSpeed(); the rest of the chain follows the
         same driver so one slider reads as one system, not four animations. */
      fuelFlow.userData.setSpeed?.(0.05 + v * 0.55);
      gridFlow.userData.setSpeed?.(0.05 + v * 0.6);
      [fuelFlow, gridFlow].forEach((f) => {
        f.material.transparent = true;
        f.material.opacity = 0.35 + v * 0.65;
        f.material.needsUpdate = true;
      });
      smoke.forEach((s, i) => { s.userData.speed = (0.12 + (i % 5) * 0.06) * (0.35 + v * 1.5); });
    };
    param('flow', applyFlow);
    applyFlow(0.5);

    root.userData.update = (dt) => {
      smoke.forEach((s) => {
        s.position.y += dt * s.userData.speed * 0.5;
        s.position.x += dt * s.userData.speed * 0.4;
        s.scale.setScalar(1 + (s.position.y - 2.6) * 0.2);
        if (s.position.y > 4.2) { s.position.set(3.5, 2.6, -0.9); s.scale.setScalar(1); }
      });
      wagon.position.x = -2.0 + Math.sin(performance.now() / 2600) * (0.25 + flowRate * 1.7);
    };

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 11. coal plant: boiler to generator */
const L11 = {
  id: 'lec-11',
  palette: 'studio',
  build({ add, pick, param }) {
    const root = new THREE.Group();

    // boiler
    const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 2.2, 24), mat(PALETTE.cream, { roughness: 0.8 }));
    boiler.position.set(-4.2, 1.35, 0);
    root.add(boiler);
    boiler.userData.pick = { id: 'boiler', title: 'Boiler', text: 'Coal is pulverised and burned; tubes of water become high-pressure steam.' };

    // flame inside
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.8, 14), mat(PALETTE.hot, { emissive: PALETTE.hot, emissiveIntensity: 1.4 }));
    flame.position.set(-4.2, 0.6, 0);
    root.add(flame);
    const fire = new THREE.PointLight(0xff8a4a, 8, 6, 2);
    fire.position.set(-4.2, 0.8, 0);
    root.add(fire);

    // steam pipe
    const steamPts = [[-3.5, 2.2, 0], [-2.4, 2.3, 0], [-1.4, 1.8, 0], [-0.6, 1.4, 0]];
    root.add(tube(steamPts, 0.11, PALETTE.hot, { segments: 40 }));
    root.add(flow(steamPts, PALETTE.hot, { count: 10, size: 0.055, speed: 0.5, glow: 1.6 }));

    // turbine + generator
    const turbine = new THREE.Group();
    const tBody = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.7, 1.6, 20), mat(PALETTE.steel, { metalness: 0.5, roughness: 0.35 }));
    tBody.rotation.z = Math.PI / 2;
    turbine.add(tBody);
    for (let i = 0; i < 5; i++) {
      const blade = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.05, 20), mat(PALETTE.steelDark, { metalness: 0.6 }));
      blade.rotation.z = Math.PI / 2;
      blade.position.x = -0.6 + i * 0.3;
      turbine.add(blade);
    }
    turbine.position.set(0.6, 1.2, 0);
    root.add(turbine);
    turbine.userData.pick = { id: 'turbine', title: 'Turbine', text: 'Steam expands through stages of blades, spinning at 3,000 rpm with millimetre clearances.' };

    const generator = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 1.1, 20), mat(PALETTE.moss, { metalness: 0.3 }));
    generator.rotation.z = Math.PI / 2;
    generator.position.set(2.2, 1.2, 0);
    root.add(generator);
    generator.userData.pick = { id: 'generator', title: 'Generator', text: 'A spinning magnet induces current in stationary windings — Faraday\'s principle, industrial scale.' };

    // condenser and cooling tower
    const cond = box(1.2, 0.9, 1.2, PALETTE.sky, 2.2, 0.5, 1.8, { opacity: 0.85 });
    root.add(cond);
    cond.userData.pick = { id: 'condenser', title: 'Condenser', text: 'Half the plant\'s heat is rejected here. Cooling is not an afterthought; it is half the design.' };
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 1.05, 1.9, 20, 1, true), mat(PALETTE.cream, { side: THREE.DoubleSide, opacity: 0.9 }));
    tower.position.set(4.4, 0.95, 1.8);
    root.add(tower);
    const plume = [];
    for (let i = 0; i < 18; i++) {
      const p = sph(0.16, 0xf2f4ee, 4.4 + (Math.random() - 0.5) * 0.6, 2.0 + Math.random() * 0.8, 1.8, { opacity: 0.4 });
      p.userData.speed = 0.2 + Math.random() * 0.3;
      plume.push(p); root.add(p);
    }

    // electricity out
    root.add(flow([[2.9, 1.2, 0], [3.8, 1.4, -1.2], [4.8, 1.5, -2.0]], PALETTE.orange, { count: 12, size: 0.05, speed: 0.35, glow: 1.5 }));
    const pylon = cyl(0.04, 0.06, 1.8, PALETTE.steelDark, 4.8, 0.9, -2.0);
    root.add(pylon);
    pylon.userData.pick = { id: 'out', title: 'To the grid', text: 'About two-thirds of the coal\'s energy leaves as waste heat; the rest goes to the grid.' };

    // coal pile
    const pile = new THREE.Mesh(new THREE.ConeGeometry(0.7, 0.7, 12), mat(0x2f2f33, { roughness: 1 }));
    pile.position.set(-4.6, 0.35, 1.9);
    root.add(pile);
    pile.userData.pick = { id: 'coal', title: 'Fuel', text: 'About 24 MJ in every kilogram, and roughly 2 tonnes burned for every tonne of coal delivered as heat.' };

    const applyLoad = (v) => {
      flame.scale.setScalar(0.6 + v * 0.9);
      fire.intensity = 3 + v * 10;
      turbine.rotation.x = (turbine.userData.spin = 2 + v * 12);
      plume.forEach((p, i) => { p.visible = i / plume.length < 0.25 + v * 0.75; });
    };
    param('load', applyLoad);
    applyLoad(0.6);

    root.userData.update = (dt, t) => {
      turbine.rotation.x += dt * (turbine.userData.spin || 4) * 0.1;
      flame.scale.y = 0.9 + Math.sin(t * 14) * 0.12;
      plume.forEach((p) => {
        p.position.y += dt * p.userData.speed * 0.8;
        if (p.position.y > 3.4) { p.position.y = 2.0; p.scale.setScalar(1); }
        p.scale.setScalar(1 + (p.position.y - 2) * 0.4);
      });
    };

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 12. reactor and combined cycle */
const L12 = {
  id: 'lec-12',
  palette: 'night',
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = -0.28;

    // reactor containment
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.9, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xdedad0, { roughness: 0.85 }));
    dome.position.set(-4.4, 1.4, 0);
    root.add(dome);
    const cylBody = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 1.4, 24), mat(0xdedad0, { roughness: 0.85 }));
    cylBody.position.set(-4.4, 0.7, 0);
    root.add(cylBody);
    dome.userData.pick = { id: 'containment', title: 'Containment', text: 'Multiple barriers: fuel cladding, pressure vessel, containment. Defence in depth is the architecture.' };
    cylBody.userData.pick = dome.userData.pick;

    // glowing core
    const core = sph(0.32, PALETTE.cool, -4.4, 0.75, 0, { emissive: PALETTE.cool, emissiveIntensity: 1.2 });
    root.add(core);
    const coreLight = new THREE.PointLight(0x7bb8c9, 6, 6, 2);
    coreLight.position.set(-4.4, 0.9, 0);
    root.add(coreLight);

    // steam to turbine
    root.add(tube([[-3.6, 1.5, 0], [-2.6, 1.7, 0], [-1.8, 1.4, 0]], 0.1, PALETTE.cool, { segments: 30 }));
    root.add(flow([[-3.7, 1.5, 0], [-2.6, 1.7, 0], [-1.8, 1.4, 0]], PALETTE.cool, { count: 8, size: 0.05, speed: 0.4, glow: 1.4 }));
    const steamTurbine = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, 1.1, 18), mat(PALETTE.steel, { metalness: 0.5 }));
    steamTurbine.rotation.z = Math.PI / 2;
    steamTurbine.position.set(-1.2, 1.3, 0);
    root.add(steamTurbine);
    steamTurbine.userData.pick = { id: 'steam', title: 'Steam turbine', text: 'The same Rankine cycle as a coal plant, with a smaller and cleaner heat source.' };

    // gas plant: compressor, combustor, gas turbine, HRSG
    const gasTurbine = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.44, 1.0, 18), mat(0xd8d2c2, { metalness: 0.4 }));
    gasTurbine.rotation.z = Math.PI / 2;
    gasTurbine.position.set(0.6, 1.9, 1.4);
    root.add(gasTurbine);
    const combustor = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.5, 16), mat(PALETTE.hot, { emissive: PALETTE.hot, emissiveIntensity: 1.1 }));
    combustor.rotation.z = Math.PI / 2;
    combustor.position.set(-0.1, 1.9, 1.4);
    root.add(combustor);
    const hrsg = new THREE.Mesh(new THREE.BoxGeometry(0.8, 2.0, 0.8), mat(PALETTE.steelDark, { metalness: 0.3 }));
    hrsg.position.set(2.0, 1.0, 1.4);
    root.add(hrsg);
    gasTurbine.userData.pick = { id: 'gt', title: 'Gas turbine', text: 'Burning gas spins a turbine directly — no boiler needed, and it starts in minutes.' };
    hrsg.userData.pick = { id: 'hrsg', title: 'Heat recovery boiler', text: 'The exhaust, still 600 °C, raises steam for a second turbine. That is what "combined cycle" means.' };

    // second steam turbine fed by HRSG
    const st2 = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.38, 0.9, 16), mat(PALETTE.steel, { metalness: 0.5 }));
    st2.rotation.z = Math.PI / 2;
    st2.position.set(3.3, 1.0, 1.4);
    root.add(st2);
    st2.userData.pick = { id: 'st2', title: 'Steam turbine', text: 'Two turbines in series capture far more of the fuel\'s energy: up to 60% efficiency.' };

    // electricity
    root.add(flow([[-0.6, 1.3, 0], [1.2, 1.2, -0.6], [3.4, 1.1, -0.2]], PALETTE.orange, { count: 16, size: 0.05, speed: 0.3, glow: 1.5 }));

    /* labels: two different heat sources, one destination */
    [
      ['nuclear: heat without combustion', -4.4, 3.55, 0],
      ['combined cycle: gas + recovered steam', 1.6, 3.5, 1.4],
      ['electricity', 3.6, 2.3, -0.2]
    ].forEach(([t, x, y, z]) => root.add(label(t, x, y, z, { size: 17 })));

    const apply = (v) => {
      core.material.emissiveIntensity = 0.5 + v * 1.4;
      coreLight.intensity = 2 + v * 9;
      combustor.material.emissiveIntensity = 0.4 + v * 1.5;
    };
    param('output', apply);
    apply(0.65);

    root.userData.update = (dt) => {
      steamTurbine.rotation.x += dt * 2;
      gasTurbine.rotation.x += dt * 6;
      st2.rotation.x += dt * 3;
    };

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 13. wind, sun, and the grid */
const L13 = {
  id: 'lec-13',
  palette: 'blue',
  build({ add, pick, param }) {
    const root = new THREE.Group();

    // ground
    const ground = new THREE.Mesh(new THREE.BoxGeometry(14, 0.2, 8), mat(PALETTE.grass, { roughness: 1 }));
    ground.position.y = -0.1;
    root.add(ground);

    // wind turbines
    const turbines = [];
    [-5.4, -3.4, -1.4].forEach((x, i) => {
      const g = new THREE.Group();
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.13, 3.4, 12), mat(0xf2f0e6));
      tower.position.y = 1.7;
      const nacelle = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.22, 0.22), mat(0xe8e5d8));
      nacelle.position.set(0, 3.45, 0.05);
      const hub = new THREE.Group();
      hub.position.set(0, 3.45, 0.2);
      for (let b = 0; b < 3; b++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.1, 0.02), mat(0xf7f5ec));
        blade.position.y = 0.55;
        blade.rotation.z = (b / 3) * Math.PI * 2;
        const arm = new THREE.Group();
        arm.rotation.z = (b / 3) * Math.PI * 2;
        const bl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.1, 0.03), mat(0xf7f5ec));
        bl.position.y = 0.55;
        arm.add(bl);
        hub.add(arm);
      }
      g.add(tower, nacelle, hub);
      g.position.set(x, 0, 0.4 + i * 0.35);
      g.userData.hub = hub;
      turbines.push(g);
      root.add(g);
      g.children[0].userData.pick = { id: 'wind', title: 'Wind turbine', text: 'Output rises with the cube of wind speed: doubling the wind gives eight times the power.' };
    });

    // solar array
    const panels = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 2; j++) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.05, 1.0), mat(0x2f4a63, { metalness: 0.4, roughness: 0.25 }));
        p.position.set(-1.2 + i * 1.6, 0.5 + j * 0.0, 2.6 + j * 1.1);
        p.rotation.x = -0.35;
        panels.add(p);
      }
    }
    root.add(panels);
    panels.children[0].userData.pick = { id: 'pv', title: 'Photovoltaics', text: 'Light excites electrons in silicon: electricity with no moving parts. Site and tilt dominate output.' };

    // sub-station and grid
    const substation = box(1.0, 0.9, 1.0, PALETTE.cream, 5.2, 0.45, 0.4);
    root.add(substation);
    substation.userData.pick = { id: 'grid', title: 'Grid connection', text: 'The variable output must be balanced: storage, interconnection, demand response and forecasting.' };
    [-3.2, 0.6, 3.6].forEach((x) => {
      const pylon = cyl(0.04, 0.07, 1.9, PALETTE.steelDark, x, 0.95, -2.6);
      root.add(pylon);
    });

    // sun
    const sun = sph(0.5, PALETTE.warm, -6.0, 5.0, 2.0, { emissive: PALETTE.warm, emissiveIntensity: 1.6 });
    root.add(sun);
    const sunLight = new THREE.PointLight(0xffd9a0, 10, 20, 2);
    sunLight.position.copy(sun.position);
    root.add(sunLight);

    // power flow from renewables to the grid
    const wf = flow([[-5.2, 0.3, 0.4], [-2.4, 0.3, -0.6], [1.6, 0.3, -1.2], [4.8, 0.4, 0.2]], PALETTE.orange, { count: 20, size: 0.055, speed: 0.22, glow: 1.6 });
    root.add(wf);
    const sf = flow([[0.4, 0.5, 3.1], [2.4, 0.4, 2.4], [4.8, 0.4, 0.5]], PALETTE.warm, { count: 10, size: 0.05, speed: 0.24, glow: 1.5 });
    root.add(sf);

    // battery store
    const battery = group(box(0.7, 0.5, 0.5, PALETTE.sageDeep, 3.6, 0.25, 0.4), box(0.62, 0.06, 0.42, PALETTE.orange, 3.6, 0.52, 0.4));
    root.add(battery);
    battery.userData.pick = { id: 'storage', title: 'Storage', text: 'Shifts energy from the sunny hour to the busy hour. The cheapest storage is a flexible neighbour.' };

    const apply = (v) => {
      turbines.forEach((t, i) => { t.userData.spin = 0.5 + v * 6 + i * 0.3; });
      wf.userData.setSpeed(0.05 + v * 0.5);
      sf.userData.setSpeed(0.05 + v * 0.5);
      sunLight.intensity = 3 + v * 14;
      sun.material.emissiveIntensity = 0.6 + v * 1.6;
      panels.children.forEach((p) => { p.material.emissive = new THREE.Color(v > 0.5 ? 0x1d3346 : 0x000000); p.material.emissiveIntensity = v; });
    };
    param('renew', apply);
    apply(0.5);

    root.userData.update = (dt) => {
      turbines.forEach((t) => { t.userData.hub.rotation.z += dt * (t.userData.spin || 1) * 0.7; });
    };

    add(root);
    return root;
  }
};

export const MODELS = { 8: L8, 9: L9, 10: L10, 11: L11, 12: L12, 13: L13 };
