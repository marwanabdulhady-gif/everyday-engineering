// Models for lectures 2–7: the built world.
import { THREE, PALETTE, mat, box, cyl, sph, torus, group, label, arrow, flow, dashed, tube, plane, easeInOut, clamp, lerp } from '../core/toolkit.js';

/* ------------------------------------------------ 2. the house, exploded */
const L2 = {
  id: 'lec-02',
  palette: 'studio',
  build({ add, pick, param }) {
    const root = new THREE.Group();
    const layers = [];

    // foundation
    const foundation = group(
      box(4.6, 0.35, 3.6, PALETTE.steelDark, 0, -0.18, 0),
      box(5.0, 0.1, 4.0, PALETTE.sand, 0, -0.4, 0)
    );
    foundation.userData.pick = { id: 'foundation', title: 'Foundation', text: 'Transfers the whole weight of the house into soil that must not move.' };
    foundation.position.y = 0;
    layers.push({ obj: foundation, ex: 0, name: 'foundation' });

    // structure: studs
    const structure = new THREE.Group();
    const studMat = mat(PALETTE.wood, { roughness: 0.85 });
    const place = (x, z, w = 0.14, d = 0.14, h = 1.9) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), studMat);
      m.position.set(x, 0.95, z);
      m.castShadow = true;
      structure.add(m);
    };
    for (let i = -2; i <= 2; i++) { place(i * 1.0, -1.6); place(i * 1.0, 1.6); }
    for (let i = -1; i <= 1; i++) { place(-2.1, i * 1.05); place(2.1, i * 1.05); }
    // headers
    [[0, -1.6], [0, 1.6]].forEach(([x, z]) => {
      const h = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.16, 0.16), studMat);
      h.position.set(x, 1.9, z); structure.add(h);
    });
    // floor deck
    const deck = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.12, 3.3), mat(PALETTE.wood, { roughness: 0.9 }));
    deck.position.y = 0.06; structure.add(deck);
    // roof truss
    const truss = new THREE.Group();
    const chord = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.12, 0.12), studMat);
    chord.position.y = 2.06; truss.add(chord);
    [-1, 1].forEach((s) => {
      const raf = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.1, 0.1), studMat);
      raf.position.set(s * 1.13, 2.52, 0); raf.rotation.z = -s * 0.48; truss.add(raf);
    });
    structure.add(truss);
    structure.userData.pick = { id: 'structure', title: 'Structure', text: 'A lattice of small members sharing the load — the balloon frame idea.' };
    layers.push({ obj: structure, ex: 0.18, name: 'structure' });

    // envelope
    const envelope = new THREE.Group();
    const wallMat = mat(PALETTE.cream, { opacity: 0.92, roughness: 0.9 });
    const wallN = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.9, 0.09), wallMat);
    wallN.position.set(0, 0.95, 1.68); envelope.add(wallN);
    const wallS = wallN.clone(); wallS.position.z = -1.68; envelope.add(wallS);
    const wallE = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.9, 3.36), wallMat);
    wallE.position.set(2.2, 0.95, 0); envelope.add(wallE);
    const wallW = wallE.clone(); wallW.position.x = -2.2; envelope.add(wallW);
    // roof planes
    [-1, 1].forEach((s) => {
      const p = new THREE.Mesh(new THREE.BoxGeometry(2.62, 0.09, 3.7), mat(PALETTE.brick, { roughness: 0.8 }));
      p.position.set(s * 1.05, 2.72, 0); p.rotation.z = -s * 0.48; envelope.add(p);
    });
    envelope.userData.pick = { id: 'envelope', title: 'Envelope', text: 'Four continuous control layers: water, air, vapour, heat.' };
    layers.push({ obj: envelope, ex: 0.42, name: 'envelope' });

    // services: water, power, air
    const water = group(
      cyl(0.045, 0.045, 2.6, PALETTE.water, 0.6, 0.35, 1.0, { rotation: [0, 0, Math.PI / 2] }),
      cyl(0.045, 0.045, 1.2, PALETTE.water, -0.6, 0.9, 1.0),
      sph(0.11, PALETTE.water, -0.6, 1.5, 1.0)
    );
    water.userData.pick = { id: 'water', title: 'Water', text: 'Supply in, waste out — the piping that made the modern bathroom possible.' };
    layers.push({ obj: water, ex: 1.5, name: 'water' });

    const power = group(
      box(0.16, 0.5, 0.3, PALETTE.steelDark, -1.8, 0.75, 1.55),
      cyl(0.02, 0.02, 3.6, PALETTE.warm, -0.2, 1.75, 0.2, { rotation: [0, 0, Math.PI / 2] })
    );
    power.userData.pick = { id: 'power', title: 'Power', text: 'A small grid of its own: service, panel, circuits, loads.' };
    layers.push({ obj: power, ex: 2.0, name: 'power' });

    const air = group(
      box(0.7, 0.35, 0.5, PALETTE.steel, 0, 2.0, 0),
      cyl(0.12, 0.12, 1.4, PALETTE.sky, 0.35, 1.2, 0.0),
      flow([[0, 2.05, 0.3], [0.4, 1.7, 0.9], [0.5, 0.9, 1.3], [0.1, 0.4, 1.2]], PALETTE.cool, { count: 10, size: 0.05, speed: 0.16 })
    );
    air.userData.pick = { id: 'air', title: 'Air', text: 'Heating, cooling and ventilation: comfort as a controlled flow.' };
    layers.push({ obj: air, ex: 2.5, name: 'air' });

    layers.forEach((l) => root.add(l.obj));

    layers.forEach((l) => { l.obj.userData.baseY = l.obj.position.y; });
    const apply = (v) => {
      layers.forEach((l) => {
        l.obj.position.y = l.obj.userData.baseY + l.ex * v * 0.85;
      });
    };
    param('explode', apply);
    apply(0.15);

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 3. three structural systems */
const L3 = {
  id: 'lec-03',
  palette: 'studio',
  zoom: 0.86,
  build({ add, pick, param }) {
    const root = new THREE.Group();
    const systems = new THREE.Group();
    root.add(systems);

    const woodMat = mat(PALETTE.wood, { roughness: 0.9 });
    const stoneMat = mat(PALETTE.sand, { roughness: 1 });

    /* --- masonry bearing wall --- */
    const masonry = new THREE.Group();
    const wall = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.7, 0.42), stoneMat);
    wall.position.set(0, 0.85, 0);
    masonry.add(wall);
    const opening = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.5), mat(PALETTE.dark));
    opening.position.set(0, 0.85, 0.02);
    masonry.add(opening);
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.18, 0.44), mat(PALETTE.sand, { roughness: 1 }));
    lintel.position.set(0, 1.32, 0); masonry.add(lintel);
    masonry.position.x = -4.2;

    /* --- light frame --- */
    const frame = new THREE.Group();
    for (let i = 0; i < 7; i++) {
      const s = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.75, 0.12), woodMat);
      s.position.set(-1.5 + i * 0.5, 0.875, 0);
      frame.add(s);
      if (i < 6) {
        const x = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 0.1), woodMat);
        x.position.set(-1.25 + i * 0.5, 0.9, 0); frame.add(x);
      }
    }
    const sill = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.12, 0.14), woodMat);
    sill.position.y = 0.06; frame.add(sill);
    const top = sill.clone(); top.position.y = 1.75; frame.add(top);
    frame.position.x = 0;

    /* --- skeleton frame --- */
    const skeleton = new THREE.Group();
    const steel = mat(PALETTE.steelDark, { metalness: 0.35, roughness: 0.5 });
    [-1.4, 0, 1.4].forEach((x) => {
      const c = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.2, 0.16), steel);
      c.position.set(x, 1.1, 0); skeleton.add(c);
    });
    [0, 1.1, 2.2].forEach((y) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.12, 0.14), steel);
      b.position.set(0, y, 0); skeleton.add(b);
    });
    const glass = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.0, 0.04), mat(PALETTE.glass, { opacity: 0.4, roughness: 0.2 }));
    glass.position.set(0, 1.15, 0.02); skeleton.add(glass);
    skeleton.position.x = 4.2;

    masonry.userData.pick = { id: 'bearing-wall', title: 'Bearing wall', text: 'The wall is the structure. Every opening needs a lintel to carry the load around it, and the building cannot be taller than the masonry can bear.' };
    frame.userData.pick = { id: 'light-frame', title: 'Light frame', text: 'Many small members, each doing a little. Cheap nails replace skilled joinery, so the frame can be built fast by ordinary hands.' };
    skeleton.userData.pick = { id: 'skeleton-frame', title: 'Skeleton frame', text: 'Columns and beams take the load so the walls are free to be glass. This is what makes a tall building possible.' };
    systems.add(masonry, frame, skeleton);

    // labels
    const l1 = label('BEARING WALL\nload spreads through mass', -4.2, 2.5, 0, { size: 22, bold: false });
    const l2 = label('LIGHT FRAME\nmany small redundant paths', 0, 2.5, 0, { size: 22 });
    const l3 = label('SKELETON\nframe carries, wall closes', 4.2, 2.9, 0, { size: 22 });
    root.add(l1, l2, l3);

    // load arrows
    const arrows = [];
    const buildArrows = () => {
      arrows.forEach((a) => root.remove(a));
      arrows.length = 0;
      [-4.2, 0, 4.2].forEach((x) => {
        for (let k = 0; k < 3; k++) {
          const a = arrow([x - 0.9 + k * 0.9, 2.9, 0], [x - 0.9 + k * 0.9, 1.95, 0], PALETTE.orange, { radius: 0.016, glow: true });
          a.userData.anim = k;
          arrows.push(a); root.add(a);
        }
      });
    };
    buildArrows();

    let load = 0.35;
    param('load', (v) => {
      load = v;
      arrows.forEach((a) => { a.scale.setScalar(0.6 + load * 0.9); });
    });

    masonry.userData.pick = { id: 'masonry', title: 'Bearing wall', text: 'Mass resists compression. Openings interrupt the path, so walls stay heavy and solid.' };
    frame.userData.pick = { id: 'frame', title: 'Light frame', text: 'Many small members share the load. Cheap, fast, and repairable.' };
    skeleton.userData.pick = { id: 'skeleton', title: 'Skeleton frame', text: 'Steel carries everything, so the wall is free to be only a skin.' };

    root.userData.update = (dt, t) => {
      arrows.forEach((a, i) => {
        if (a.userData.anim !== undefined) a.position.y = Math.sin(t * 3 + a.userData.anim) * 0.02;
      });
    };

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 4. platform frame, exploded */
const L4 = {
  id: 'lec-04',
  palette: 'studio',
  zoom: 0.95,
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = -0.22;

    const wood = mat(PALETTE.wood, { roughness: 0.92 });
    const plate = mat(0xc9a273, { roughness: 0.9 });

    const WALL_W = 3.6;     // width of the wall (runs on z)
    const WALL_H = 2.4;
    const STUD = 0.14;

    /* everything is built in a group whose local x is the wall thickness */
    const g = new THREE.Group();
    root.add(g);

    /* --- frame: studs on 400 mm centres --- */
    const frame = new THREE.Group();
    const N = 8;
    for (let i = 0; i < N; i++) {
      const z = -WALL_W / 2 + 0.1 + (i * (WALL_W - 0.2)) / (N - 1);
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.09, WALL_H, STUD), wood);
      st.position.set(0, WALL_H / 2, z);
      frame.add(st);
      if (i === 2) st.userData.pick = { id: 'stud', title: 'Stud', text: 'A nominal 2x4 is really 38 x 89 mm. Cheap, light, and strong enough in compression to hold up a two-storey house.' };
    }
    [0.06, WALL_H - 0.06].forEach((y, k) => {
      const p2 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.12, WALL_W), plate);
      p2.position.set(0, y, 0);
      frame.add(p2);
      if (k === 1) p2.userData.pick = { id: 'plate', title: 'Top plate', text: 'Ties the studs together and carries the floor or roof above. Every load path starts here.' };
    });
    const header = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.16, 1.4), plate);
    header.position.set(0, 1.8, 0.5);
    frame.add(header);
    header.userData.pick = { id: 'header', title: 'Header', text: 'A short, deep beam over an opening. It spans the gap so the studs above do not have to.' };

    /* --- insulation between the studs --- */
    const insul = new THREE.Group();
    const insulMat = mat(PALETTE.warm, { roughness: 1, opacity: 0.95 });
    for (let i = 0; i < N - 1; i++) {
      const z0 = -WALL_W / 2 + 0.1 + (i * (WALL_W - 0.2)) / (N - 1);
      const z1 = -WALL_W / 2 + 0.1 + ((i + 1) * (WALL_W - 0.2)) / (N - 1);
      const isOpening = z1 > -0.2 && z0 < 1.2;
      const h = isOpening ? 0.7 : WALL_H - 0.26;
      const y = isOpening ? 1.35 : WALL_H / 2;
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.1, h, Math.max(0.04, z1 - z0 - STUD)), insulMat);
      b.position.set(0, y, (z0 + z1) / 2);
      insul.add(b);
    }
    insul.children[3].userData.pick = { id: 'insul', title: 'Cavity insulation', text: 'Slows heat through the wall. It only works at its rated value if the cavity is also airtight.' };

    const sheath = new THREE.Mesh(new THREE.BoxGeometry(0.06, WALL_H, WALL_W), mat(PALETTE.sand, { roughness: 0.95 }));
    sheath.position.set(0.075, WALL_H / 2, 0);
    sheath.userData.pick = { id: 'sheath', title: 'Structural sheathing', text: 'Screwed to the studs, it stops the wall racking sideways in wind — and it is the second line against rain.' };

    const wrap = new THREE.Mesh(new THREE.BoxGeometry(0.02, WALL_H, WALL_W), mat(PALETTE.sky, { opacity: 0.55, roughness: 0.4 }));
    wrap.position.set(0.12, WALL_H / 2, 0);
    wrap.userData.pick = { id: 'wrap', title: 'Water-resistive barrier', text: 'Sheds what gets past the cladding, and must still be able to dry inward. Overlapped, taped, drained.' };

    const clad = new THREE.Mesh(new THREE.BoxGeometry(0.08, WALL_H, WALL_W), mat(PALETTE.brick, { roughness: 0.94 }));
    clad.position.set(0.17, WALL_H / 2, 0);
    clad.userData.pick = { id: 'clad', title: 'Cladding', text: 'The weather skin. It takes the rain, the sun and the dents — and it is meant to be replaced.' };

    const board = new THREE.Mesh(new THREE.BoxGeometry(0.05, WALL_H, WALL_W), mat(PALETTE.cream, { roughness: 0.96 }));
    board.position.set(-0.07, WALL_H / 2, 0);
    board.userData.pick = { id: 'drywall', title: 'Interior finish', text: 'Holds back fire for a while, hides the services, and is never structural.' };

    /* a platform to stand it on */
    const floor = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.14, WALL_W + 0.5), plate);
    floor.position.set(-0.1, -0.07, 0);
    root.add(floor);
    floor.userData.pick = { id: 'floor', title: 'The platform', text: 'Platform framing builds a floor, stands walls on it, then lays another floor. Each storey is a platform, which is why it needs no scaffolding.' };
    const joist = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.14, 0.12), wood);
    joist.position.set(-0.2, -0.21, -0.9);
    root.add(joist);

    const parts = [
      { o: board, x: -0.07, tag: 'drywall' },
      { o: insul, x: 0, tag: 'insulation' },
      { o: frame, x: 0, tag: 'studs' },
      { o: sheath, x: 0.075, tag: 'sheathing' },
      { o: wrap, x: 0.12, tag: 'WRB' },
      { o: clad, x: 0.17, tag: 'cladding' }
    ];
    parts.forEach((p, i) => {
      g.add(p.o);
      p.tagObj = label(p.tag, -2.75, 0.35 + i * 0.4, 1.1, { size: 18 });
      root.add(p.tagObj);
    });

    const apply = (v) => {
      parts.forEach((p, i) => {
        const k = (2.5 - i) * v * 0.52;
        p.o.position.x = p.x + k;
      });
    };
    param('explode', (x) => apply(x));
    apply(0.4);

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 5. envelope: moisture in the wall */
const L5 = {
  id: 'lec-05',
  palette: 'blue',
  zoom: 0.95,
  build({ add, pick, param }) {
    const root = new THREE.Group();
    // The wall is a tall section standing on the ground, seen from an angle that
    // shows both faces at once.
    const wallGroup = new THREE.Group();
    wallGroup.rotation.y = 0.85;
    root.add(wallGroup);

    const H = 3.0, D = 2.8;
    const clad = new THREE.Mesh(new THREE.BoxGeometry(0.2, H, D), mat(PALETTE.brick, { roughness: 0.95 }));
    clad.position.set(0.86, H / 2, 0);
    const cavity = new THREE.Mesh(new THREE.BoxGeometry(0.22, H, D), mat(PALETTE.sky, { opacity: 0.18, roughness: 0.2 }));
    cavity.position.set(0.63, H / 2, 0);
    const sheath = new THREE.Mesh(new THREE.BoxGeometry(0.06, H, D), mat(PALETTE.moss, { roughness: 0.9 }));
    sheath.position.set(0.49, H / 2, 0);
    const insul = new THREE.Mesh(new THREE.BoxGeometry(0.32, H, D), mat(PALETTE.warm, { opacity: 0.92, roughness: 1 }));
    insul.position.set(0.28, H / 2, 0);
    const vapor = new THREE.Mesh(new THREE.BoxGeometry(0.035, H, D), mat(PALETTE.steel, { metalness: 0.2 }));
    vapor.position.set(0.1, H / 2, 0);
    const board = new THREE.Mesh(new THREE.BoxGeometry(0.1, H, D), mat(PALETTE.cream, { roughness: 0.95 }));
    board.position.set(0.02, H / 2, 0);
    [clad, cavity, sheath, insul, vapor, board].forEach((m) => { m.castShadow = true; m.receiveShadow = true; wallGroup.add(m); });

    clad.userData.pick = { id: 'clad', title: 'Cladding', text: 'Takes the weather and sheds most of it, with a drained cavity behind.' };
    sheath.userData.pick = { id: 'sheath', title: 'Sheathing + WRB', text: 'Second line of defence. Water that gets past the brick must be able to drain and dry.' };
    insul.userData.pick = { id: 'insul', title: 'Insulation', text: 'Slows heat — and shifts where the dew point falls inside the wall.' };
    vapor.userData.pick = { id: 'vapor', title: 'Vapour control', text: 'Must stay on the warm side in winter, or it traps moisture in the cavity.' };
    board.userData.pick = { id: 'board', title: 'Interior finish', text: 'The last barrier, and the first thing damaged by a wall that stays wet.' };

    // rain outside the wall
    const dropGeo = new THREE.CapsuleGeometry(0.016, 0.16, 3, 5);
    const dropMat = mat(PALETTE.skyDeep, { emissive: PALETTE.sky, emissiveIntensity: 0.3, opacity: 0.85 });
    const drops = [];
    for (let i = 0; i < 70; i++) {
      const d = new THREE.Mesh(dropGeo, dropMat);
      d.userData = { y0: Math.random() * H, speed: 1.6 + Math.random(), z: D * 0.5 + 0.2 + Math.random() * 1.1, x: -0.5 + Math.random() * 2.0 };
      d.position.set(d.userData.x, d.userData.y0, d.userData.z);
      drops.push(d); wallGroup.add(d);
    }
    // water that has entered the cavity
    const wetMat = mat(PALETTE.water, { opacity: 0.55, emissive: PALETTE.water, emissiveIntensity: 0.35 });
    const wet = [];
    for (let i = 0; i < 46; i++) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), wetMat);
      b.position.set(0.6 + Math.random() * 0.1, Math.random() * H, (Math.random() - 0.5) * (D - 0.2));
      wet.push(b); wallGroup.add(b);
    }

    add(label('LIVE  ·  rain outside, moisture inside', 0.1, 0.06, 1.9, { size: 18, bg: 'rgba(246,245,236,0.9)' }));

    const applyHum = (v) => {
      const f = clamp((v - 30) / 70, 0, 1);
      wet.forEach((w, i) => { w.visible = (i / wet.length) < f; });
      cavity.material.opacity = 0.14 + f * 0.4;
    };
    param('humidity', applyHum);
    applyHum(55);

    // labels on the outer face

    root.userData.update = (dt) => {
      drops.forEach((d) => {
        d.position.y -= dt * d.userData.speed;
        if (d.position.y < 0.05) d.position.y = H;
      });
    };

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 6. site and storm runoff */
const L6 = {
  id: 'lec-06',
  palette: 'blue',
  build({ add, pick, param }) {
    const root = new THREE.Group();

    // terrain: a gently sloping plane made of a heightfield-ish set of boxes
    const ground = new THREE.Mesh(new THREE.BoxGeometry(9, 0.4, 7), mat(PALETTE.grass, { roughness: 1 }));
    ground.position.y = -0.2;
    root.add(ground);

    const asphalt = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.12, 2.6), mat(PALETTE.asphalt, { roughness: 0.95 }));
    asphalt.position.set(-1.4, 0.06, 0.6);
    root.add(asphalt);
    asphalt.userData.pick = { id: 'paving', title: 'Impervious surface', text: 'Runoff coefficient near 0.9: almost all rain becomes flow within minutes.' };

    const lawn = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.1, 2.4), mat(PALETTE.grass, { roughness: 1 }));
    lawn.position.set(3.0, 0.05, -1.4);
    root.add(lawn);
    lawn.userData.pick = { id: 'lawn', title: 'Pervious surface', text: 'Runoff coefficient near 0.2: most rain soaks in and is released slowly.' };

    // the house on the lot
    const house = group(
      box(2.0, 1.0, 1.4, PALETTE.cream, -1.6, 0.62, -1.6),
      box(2.2, 0.1, 1.6, PALETTE.brick, -1.6, 1.16, -1.6)
    );
    root.add(house);

    // storm drain
    const grate = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.1, 12), mat(PALETTE.steelDark));
    grate.position.set(-1.0, 0.03, 2.6);
    root.add(grate);
    grate.userData.pick = { id: 'inlet', title: 'Storm inlet', text: 'The pipe is only a backstop: the grades decide where the water goes first.' };

    // swale
    const swale = new THREE.Mesh(new THREE.BoxGeometry(5, 0.18, 0.9), mat(PALETTE.water, { opacity: 0.5 }));
    swale.position.set(1.6, 0.0, 2.2);
    swale.rotation.y = -0.12;
    root.add(swale);

    // rain
    const rainMat = mat(PALETTE.skyDeep, { emissive: PALETTE.sky, emissiveIntensity: 0.3, opacity: 0.85 });
    const rainGroup = new THREE.Group();
    root.add(rainGroup);
    const rain = [];
    for (let i = 0; i < 130; i++) {
      const r = new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.16, 3, 5), rainMat);
      r.position.set((Math.random() - 0.5) * 9, Math.random() * 5, (Math.random() - 0.5) * 7);
      r.userData.speed = 3 + Math.random() * 4;
      rain.push(r); rainGroup.add(r);
    }

    // runoff streaks on the asphalt
    rainGroup.userData.pick = { id: 'rain', title: 'The storm', text: 'A design storm is chosen by how often it is expected. A ten-year storm is not rare; it is simply the one everyone agrees to design for.' };
    swale.userData.pick = { id: 'swale', title: 'The swale', text: 'A shallow grass channel that holds water while it soaks away. Cheaper than a pipe, and it filters what it carries.' };

    const runoff = flow([[-3.4, 0.14, 1.6], [-1.6, 0.14, 1.9], [-0.8, 0.12, 2.4], [-0.9, 0.08, 2.72]], PALETTE.water, { count: 16, size: 0.06, speed: 0.32, glow: 1.1 });
    root.add(runoff);
    const infiltrate = flow([[3.9, 0.12, -0.9], [3.2, 0.1, -1.2], [2.6, 0.08, -1.4]], PALETTE.moss, { count: 8, size: 0.05, speed: 0.09, glow: 0.8 });
    root.add(infiltrate);

    const applyRain = (v) => {
      rain.forEach((r, i) => { r.visible = i / rain.length < v; r.userData.speed = 2 + v * 7; });
      runoff.userData.setSpeed(0.1 + v * 0.5);
      infiltrate.userData.setSpeed(0.02 + v * 0.12);
    };
    param('rain', applyRain);
    applyRain(0.4);

    root.userData.update = (dt) => {
      rain.forEach((r) => {
        r.position.y -= dt * r.userData.speed;
        if (r.position.y < 0) r.position.y = 5;
      });
    };

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 7. dam, reservoir, aqueduct */
const L7 = {
  id: 'lec-07',
  palette: 'blue',
  build({ add, pick, param }) {
    const root = new THREE.Group();

    /* --- the gorge: a clean cutaway so the water is visible --- */
    const rock = mat(0xc2a982, { roughness: 1 });
    const gorgeL = new THREE.Mesh(new THREE.BoxGeometry(1.5, 3.2, 3.4), rock);
    gorgeL.position.set(-2.45, 1.0, 0);
    const gorgeR = gorgeL.clone(); gorgeR.position.x = 2.45;
    const bed = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.3, 3.4), mat(0xa8906c, { roughness: 1 }));
    bed.position.set(0, -0.55, 0);
    root.add(gorgeL, gorgeR, bed);
    gorgeL.userData.pick = { id: 'gorge', title: 'The gorge', text: 'Geology is part of the structure: a dam is only as strong as the rock it trusts.' };

    /* --- the dam: gravity profile, wider at the base --- */
    const shape = new THREE.Shape();
    shape.moveTo(-0.5, 0); shape.lineTo(0.5, 0);
    shape.lineTo(0.2, 2.9); shape.lineTo(-0.2, 2.9);
    shape.lineTo(-0.5, 0);
    const damGeo = new THREE.ExtrudeGeometry(shape, { depth: 3.2, bevelEnabled: false });
    damGeo.center();
    const dam = new THREE.Mesh(damGeo, mat(0xd3cfc0, { roughness: 0.9 }));
    dam.rotation.y = Math.PI / 2;
    dam.position.set(0, 0.95, 0);
    dam.castShadow = dam.receiveShadow = true;
    root.add(dam);
    dam.userData.pick = { id: 'dam', title: 'Gravity dam', text: 'Its own weight resists the push of the water. Wide at the base, where pressure is greatest.' };

    /* --- reservoir upstream --- */
    const reservoir = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1, 3.0), mat(PALETTE.water, { opacity: 0.8, roughness: 0.12 }));
    reservoir.position.set(-1.2, 0, 0);
    root.add(reservoir);
    reservoir.userData.pick = { id: 'reservoir', title: 'Reservoir', text: 'Storage turns a variable river into a dependable supply — and floods a valley to do it.' };

    /* --- downstream river --- */
    const river = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.2, 1.9), mat(PALETTE.water, { opacity: 0.7 }));
    river.position.set(1.2, -0.4, 0);
    root.add(river);

    /* --- penstock through the dam to a turbine --- */
    const penPts = [[-1.4, 1.7, 1.1], [-0.5, 1.3, 1.5], [0.25, 0.3, 1.7], [0.9, -0.15, 1.75]];
    const pen = tube(penPts, 0.12, PALETTE.steelDark, { segments: 40, radial: 10 });
    root.add(pen);
    root.add(flow(penPts, PALETTE.sky, { count: 9, size: 0.055, speed: 0.42, glow: 1.3 }));
    pen.userData.pick = { id: 'penstock', title: 'Penstock', text: 'A pressure pipe: water from high in the reservoir reaches the turbine with energy to spare.' };
    const turbine = new THREE.Group();
    const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.42, 18), mat(PALETTE.steelDark, { metalness: 0.4 }));
    housing.rotation.z = Math.PI / 2;
    const runner = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 8), mat(PALETTE.warm, { metalness: 0.5 }));
    runner.rotation.z = Math.PI / 2;
    runner.position.x = 0.24;
    turbine.add(housing, runner);
    turbine.position.set(1.2, -0.05, 1.75);
    root.add(turbine);
    turbine.userData.pick = { id: 'turbine', title: 'Turbine', text: 'Falling water spins the runner, and the generator bolted to it makes the electricity. ' };

    /* --- spillway notched into the crest --- */
    const spillFlow = flow([[-0.9, 2.38, -1.15], [0.05, 2.34, -1.15], [0.55, 1.3, -1.3], [1.1, -0.35, -1.5]], PALETTE.sky, { count: 14, size: 0.07, speed: 0.45, glow: 1.3 });
    root.add(spillFlow);
    spillFlow.userData.pick = { id: 'spillway', title: 'Spillway', text: 'A designed path for the worst flood, so that the dam is never the overflow.' };

    /* --- aqueduct leaving the reservoir --- */
    const aqMat = mat(0xd8d2bf, { roughness: 0.95 });
    const aq = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.24, 3.4), aqMat);
    aq.position.set(-2.45, 2.75, 1.2);
    root.add(aq);
    const aqWater = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 3.3), mat(PALETTE.sky, { opacity: 0.9 }));
    aqWater.position.set(-2.45, 2.88, 1.2);
    root.add(aqWater);
    root.add(flow([[-2.45, 2.89, 0.2], [-2.45, 2.89, 1.6], [-2.45, 2.87, 2.8]], PALETTE.sky, { count: 9, size: 0.05, speed: 0.22, glow: 1.2 }));
    aq.userData.pick = { id: 'aqueduct', title: 'Aqueduct', text: 'A long, gently falling channel. Rome held 1 in 3000 over 50 km — the gradient is the design.' };

    /* --- catchment rainfall --- */
    const rain = [];
    const rMat = mat(PALETTE.skyDeep, { opacity: 0.7, emissive: PALETTE.sky, emissiveIntensity: 0.35 });
    for (let i = 0; i < 34; i++) {
      const d = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.26, 3, 5), rMat);
      d.position.set(-2.9 + Math.random() * 2.4, Math.random() * 4, (Math.random() - 0.5) * 3);
      d.userData.speed = 3 + Math.random() * 3;
      rain.push(d); root.add(d);
    }

    const applyLevel = (v) => {
      const h = 0.4 + v * 2.9;
      reservoir.geometry.dispose();
      reservoir.geometry = new THREE.BoxGeometry(1.5, h, 3.0);
      reservoir.position.y = -0.4 + h / 2;
      spillFlow.visible = v > 0.9;
    };
    param('level', applyLevel);
    applyLevel(0.55);

    root.userData.update = (dt) => {
      rain.forEach((d) => {
        d.position.y -= dt * d.userData.speed;
        if (d.position.y < -0.4) d.position.y = 4;
      });
      runner.rotation.x += dt * 3;
      turbine.rotation.y = 0;
    };

    add(root);
    return root;
  }
};

export const MODELS = { 2: L2, 3: L3, 4: L4, 5: L5, 6: L6, 7: L7 };
