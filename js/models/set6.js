// Models 32–36: bridges, tunnels, railways, waste, sustainability.
import {
  THREE, PALETTE, mat, glowMat, lineMat, box, cyl, sph, torus, cone, plane, tube,
  group, at, rot, scale, shadow, label, arrow, dashed, flow, light, clamp, lerp, easeInOut
} from '../core/toolkit.js';

/* shared: a strut between two points, drawn as a slim cylinder */
function strut(a, b, r, color, opts = {}) {
  const A = new THREE.Vector3(a[0], a[1], a[2]);
  const B = new THREE.Vector3(b[0], b[1], b[2]);
  const dir = new THREE.Vector3().subVectors(B, A);
  const len = Math.max(0.001, dir.length());
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 8), mat(color, { metalness: 0.3, roughness: 0.5, ...opts }));
  m.position.copy(A).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return m;
}

/* ------------------------------------------------ 32. bridges: the load path */
const L32 = {
  id: 'lec-32',
  palette: 'studio',
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = -0.3;

    const SPAN = 10;
    const DECK = 2.0;
    const TOP = 3.55;
    const W = 0.78;               // half width of the truss (two planes)
    const PANELS = 8;

    /* abutments */
    [-1, 1].forEach((s) => {
      const ab = box(1.5, 2.0, 2.6, 0xb9b3a2, s * (SPAN / 2 + 0.75), 1.0, 0);
      root.add(ab);
      ab.userData.pick = {
        id: s < 0 ? 'abutment-a' : 'abutment-b',
        title: 'Abutment',
        text: 'Every load on the bridge ends up pushing here, and from here into the ground. A bridge is only as good as what it stands on.'
      };
    });

    /* deck */
    const deck = box(SPAN, 0.2, 1.5, 0x6d7a70, 0, DECK, 0);
    root.add(deck);
    deck.userData.pick = { id: 'deck', title: 'Deck', text: 'The surface traffic uses. It carries the load to the truss, and the truss carries it to the abutments.' };

    /* two truss planes, eight panels each */
    const members = [];
    const xs = [];
    for (let i = 0; i <= PANELS; i++) xs.push(-SPAN / 2 + (i * SPAN) / PANELS);

    [-1, 1].forEach((side) => {
      const z = side * W;
      for (let i = 0; i < PANELS; i++) {
        const x0 = xs[i];
        const x1 = xs[i + 1];
        const bottom = strut([x0, DECK, z], [x1, DECK, z], 0.075, PALETTE.steel, {});
        const top = strut([x0, TOP, z], [x1, TOP, z], 0.075, PALETTE.steel, {});
        root.add(bottom, top);
        members.push({ mesh: bottom, kind: 'bottom', panel: i });
        members.push({ mesh: top, kind: 'top', panel: i });

        const diag = i % 2 === 0
          ? strut([x0, DECK, z], [x1, TOP, z], 0.055, PALETTE.steel)
          : strut([x0, TOP, z], [x1, DECK, z], 0.055, PALETTE.steel);
        const vert = strut([x1, DECK, z], [x1, TOP, z], 0.05, PALETTE.steel);
        root.add(diag, vert);
        members.push({ mesh: diag, kind: 'diag', panel: i });
        members.push({ mesh: vert, kind: 'vert', panel: i });
      }
      for (let i = 0; i <= PANELS; i++) {
        const v = strut([xs[i], DECK, z], [xs[i], TOP, z], 0.045, 0x9aa79c);
        root.add(v);
        members.push({ mesh: v, kind: 'post', panel: Math.min(PANELS - 1, i) });
      }
    });
    /* cross bracing on top */
    for (let i = 0; i < PANELS; i++) {
      const c1 = strut([xs[i], TOP, -W], [xs[i + 1], TOP, W], 0.03, 0x9aa79c);
      root.add(c1);
    }

    members.forEach((m) => { m.mesh.material = m.mesh.material.clone(); });

    /* every member reports its own job under the cursor */
    members.forEach((m) => {
      m.mesh.userData.pick = m.kind === 'diag'
        ? { id: 'diag-' + m.panel + '-' + (m.mesh.position.x > 0 ? 'a' : 'b'), title: 'Diagonal', text: 'Carries shear, and flips between tension and compression as the load crosses midspan. Changing its direction is a design decision, not a detail.' }
        : m.kind === 'top'
        ? { id: 'chord-top-' + m.panel + '-' + (m.mesh.position.z > 0 ? 'a' : 'b'), title: 'Top chord', text: 'Pushed together by bending. Compressive force peaks under the load and grows towards midspan.' }
        : m.kind === 'bottom'
        ? { id: 'chord-bot-' + m.panel + '-' + (m.mesh.position.z > 0 ? 'a' : 'b'), title: 'Bottom chord', text: 'Pulled apart by the same bending. Steel is happy in tension; timber needs its joints watched.' }
        : m.kind === 'vert'
        ? { id: 'vertical-' + m.panel + '-' + (m.mesh.position.z > 0 ? 'a' : 'b'), title: 'Vertical post', text: 'Holds the two chords apart so they can do their job. Its force is small; its job is geometric.' }
        : { id: 'post-' + m.panel + '-' + (m.mesh.position.z > 0 ? 'a' : 'b'), title: 'Panel post', text: 'Sets the panel spacing. More posts mean shorter members and a shallower, heavier truss.' };
    });

    const rail = box(SPAN + 1.6, 0.1, 0.16, 0xc9c3b2, 0, DECK + 0.32, 0.42);
    const rail2 = rail.clone(); rail2.position.z = -0.42;
    root.add(rail, rail2);

    /* the travelling load */
    const loadGroup = new THREE.Group();
    [-0.42, 0.42].forEach((z) => {
      const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.11, 10, 20), mat(0x2b302f, { roughness: 0.9 }));
      wheel.rotation.y = Math.PI / 2;
      wheel.position.set(0, DECK + 0.42, z);
      loadGroup.add(wheel);
    });
    const weightBox = box(1.3, 0.62, 1.1, PALETTE.orange, 0, DECK + 1.05, 0);
    loadGroup.add(weightBox);
    root.add(loadGroup);
    weightBox.userData.pick = { id: 'live-load', title: 'Live load', text: 'Traffic that moves. Its position is what decides which members are working hard right now.' };

    const legend = label('compression', -4.1, 1.85, 2.5, { size: 19 });
    root.add(legend);
    const legend2 = label('tension', -4.1, 1.25, 2.5, { size: 19 });
    root.add(legend2);
    const swatch1 = box(0.7, 0.18, 0.18, PALETTE.cool, -5.6, 1.9, 2.5);
    const swatch2 = box(0.7, 0.18, 0.18, PALETTE.hot, -5.6, 1.3, 2.5);
    root.add(swatch1, swatch2);

    const readout = label('bending at midspan', 0, TOP + 1.5, 0.2, { size: 19 });

    function setMember(m, force) {
      const mag = clamp(Math.abs(force), 0, 1);
      const color = force >= 0 ? PALETTE.cool : PALETTE.hot;
      m.mesh.material.color.set(color);
      m.mesh.material.color.lerpColors(new THREE.Color(0x9aa79c), new THREE.Color(color), Math.min(1, 0.15 + mag * 1.25));
      m.mesh.material.emissive.set(color);
      m.mesh.material.emissiveIntensity = mag * 0.5;
    }

    /* crude but honest truss statics: moment gives chord force, shear gives diagonals */
    const apply = (v) => {
      const a = lerp(-SPAN / 2 + 0.4, SPAN / 2 - 0.4, clamp(v, 0, 1));
      loadGroup.position.x = a;
      const RA = 1 - (a + SPAN / 2) / SPAN;
      const RB = 1 - RA;
      const depth = TOP - DECK;
      members.forEach((m) => {
        const xc = (xs[m.panel] + xs[m.panel + 1]) / 2;
        const M = xc <= a ? RA * (xc + SPAN / 2) : RB * (SPAN / 2 - xc);
        const chord = M / depth;
        const V = (xc <= a ? RA : -RB);
        if (m.kind === 'top') setMember(m, +chord * 1.75);
        else if (m.kind === 'bottom') setMember(m, -chord * 1.75);
        else if (m.kind === 'diag') setMember(m, xc < a ? -V * 3.1 : V * 3.1);
        else if (m.kind === 'vert') setMember(m, Math.abs(chord) * 0.35);
        else setMember(m, 0.08);
      });
      readout.position.x = a;
      readout.position.y = TOP + 1.5;
    };
    param('position', apply);
    apply(0.5);

    root.add(readout);
    add(root);
    return root;
  }
};

/* ------------------------------------------------ 33. tunnels: the face and the lining */
const L33 = {
  id: 'lec-33',
  palette: 'studio',
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = -0.28;

    const BW = 8.4;                // hillside block width
    const BH = 2.6;                // height
    const DEPTH = 4.6;             // depth away from the camera
    const OW = 2.9;                 // bore width
    const OH = 2.0;                 // bore height (to the springing of the arch)
    const FLOOR = -1.35;            // bore floor height

    /* the hillside, with a hole through it */
    const shape = new THREE.Shape();
    shape.moveTo(-BW / 2, FLOOR - 1.4);
    shape.lineTo(BW / 2, FLOOR - 1.4);
    shape.lineTo(BW / 2, BH);
    shape.lineTo(-BW / 2, BH);
    shape.closePath();
    const hole = new THREE.Path();
    const x0 = -OW / 2, x1 = OW / 2, y0 = FLOOR, y1 = FLOOR + OH;
    hole.moveTo(x0, y0);
    hole.lineTo(x0, y1);
    hole.absarc(0, y1, OW / 2, Math.PI, 0, true);
    hole.lineTo(x1, y0);
    hole.closePath();
    shape.holes.push(hole);
    const hillGeo = new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: false, curveSegments: 14 });
    const hill = new THREE.Mesh(hillGeo, mat(0x9c8362, { roughness: 0.98 }));
    hill.position.z = -DEPTH;
    root.add(hill);
    hill.userData.pick = { id: 'overburden', title: 'Overburden', text: 'Everything above the tunnel. Its weight squeezes the bore, and its geology decides how the tunnel gets built.' };

    /* a grassy top, so the block reads as ground rather than a crate */
    const grass = box(BW, 0.24, DEPTH, 0x8fa07a, 0, BH + 0.1, -DEPTH / 2);
    root.add(grass);
    grass.userData.pick = { id: 'surface', title: 'The surface', text: 'The whole point of a tunnel: keep the traffic, the weather and the hill from meeting each other.' };

    /* the permanent lining inside the bore */
    const lining = new THREE.Group();
    const segs = [];
    const NSEG = 14;
    for (let i = 0; i < NSEG; i++) {
      const g = new THREE.Group();
      const z = -0.4 - i * 0.45;
      [-1, 1].forEach((s) => {
        const side = box(0.12, OH, 0.42, 0xc9cec0, s * (OW / 2 - 0.06), FLOOR + OH / 2, z);
        g.add(side);
      });
      const invert = box(OW, 0.12, 0.42, 0xbfc4b6, 0, FLOOR + 0.06, z);
      g.add(invert);
      g.visible = false;
      root.add(g);
      segs.push(g);
    }
    segs[0].children[0].userData.pick = { id: 'lining', title: 'Segmental lining', text: 'Precast concrete rings, bolted together inside the shield. Once built, the lining is the tunnel — the ground never sees daylight again.' };

    /* the arch of the portal */
    const portalArch = new THREE.Mesh(new THREE.TorusGeometry(OW / 2, 0.1, 8, 24, Math.PI), mat(0xb9beae));
    portalArch.position.set(0, FLOOR + OH, 0.02);
    root.add(portalArch);
    portalArch.userData.pick = { id: 'portal', title: 'Portal', text: 'Where the tunnel meets the sky. In soft ground the portal is often the hardest part of the whole job.' };

    /* a work light inside the bore, because tunnels are dark */
    const boreLight = new THREE.PointLight(0xfff0d6, 2.2, 12, 2);
    boreLight.position.set(0, FLOOR + OH * 0.8, -1.2);
    root.add(boreLight);

    /* the machine, just breaking out of the face */
    const tbm = new THREE.Group();
    const shield = new THREE.Mesh(new THREE.CylinderGeometry(OW / 2 - 0.04, OW / 2 - 0.04, 2.6, 26, 1, true), mat(0x9aa3a6, { metalness: 0.55, roughness: 0.35, side: THREE.DoubleSide }));
    shield.rotation.x = Math.PI / 2;
    shield.position.y = FLOOR + OH / 2 + 0.2;
    tbm.add(shield);
    const head = new THREE.Group();
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(OW / 2, OW / 2, 0.18, 26), mat(0xc0a468, { metalness: 0.65, roughness: 0.4 }));
    disc.rotation.x = Math.PI / 2;
    head.add(disc);
    for (let i = 0; i < 5; i++) {
      const spoke = box(0.2, OW - 0.2, 0.14, 0x6f6a5c, 0, 0, 0.12);
      spoke.rotation.z = (i / 5) * Math.PI;
      head.add(spoke);
    }
    head.position.set(0, FLOOR + OH / 2 + 0.2, 1.34);
    head.scale.setScalar(1.0);
    tbm.add(head);
    tbm.position.z = 0.0;
    root.add(tbm);
    disc.userData.pick = { id: 'cutterhead', title: 'Cutterhead', text: 'Steel discs roll and crush the ground ahead. It is the only part of the machine that ever touches unexcavated ground.' };
    shield.userData.pick = { id: 'shield', title: 'Shield', text: 'A moving steel shell that holds the ground open while the permanent lining is built behind it.' };

    /* spoil removed from the face, on a belt inside the lining */
    const belt = box(0.4, 0.1, 3.0, 0x4a5450, 0, FLOOR + 0.16, -1.9);
    root.add(belt);

    const readout = label('advance: 0 m', 0, BH + 0.9, -1.2, { size: 21 });
    root.add(readout);

    const apply = (v) => {
      const adv = clamp(v, 0, 1);
      const front = lerp(-DEPTH + 1.4, 0.9, adv);
      tbm.position.z = front;
      const built = Math.round(adv * NSEG);
      segs.forEach((g, i) => { g.visible = i < built && (-0.4 - i * 0.45) < front - 1.35; });
      belt.position.z = front - 2.4;

      readout.position.x = front * 0.3;
      retext(readout, 'advance: ' + Math.round(adv * 320) + ' m');
    };
    param('advance', apply);
    apply(0.78);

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
      ctx.fillStyle = 'rgba(246,245,236,0.95)';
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

    root.userData.update = (dt) => {
      head.rotation.z += dt * 2.2;
    };

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 34. the railroad */
const L34 = {
  id: 'lec-34',
  palette: 'studio',
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = -0.36;

    const LEN = 16;
    const GAUGE = 1.435;

    /* ballast prism: a wide trapezoid made of two sloped sides plus a crown */
    const ballast = box(LEN, 0.34, 3.6, 0x8d8b80, 0, -0.17, 0);
    root.add(ballast);
    [1, -1].forEach((s) => {
      const slope = box(LEN, 0.5, 1.1, 0x9a978c, 0, -0.42, s * 2.0);
      slope.rotation.x = s * 0.62;
      root.add(slope);
    });
    ballast.userData.pick = { id: 'ballast', title: 'Ballast', text: 'Crushed stone that spreads the load, drains the water and can be re-packed with a tamper — maintenance no slab track can match.' };

    /* sleepers */
    for (let i = 0; i < 34; i++) {
      const x = -LEN / 2 + 0.35 + i * 0.46;
      const sl = box(0.24, 0.16, 2.5, 0x6b5a48, x, 0.08, 0);
      root.add(sl);
      if (i === 12) sl.userData.pick = { id: 'sleeper', title: 'Sleeper', text: 'Keeps the rails at gauge and spreads each wheel load into the ballast. Concrete or timber, always slightly flexible.' };
    }

    /* rails with a visible head and web */
    [1, -1].forEach((s) => {
      const web = box(LEN, 0.1, 0.05, 0x8d9490, 0, 0.19, s * GAUGE / 2);
      const head = box(LEN, 0.06, 0.1, 0xc6ccbf, 0, 0.27, s * GAUGE / 2);
      root.add(web, head);
      head.userData.pick = { id: 'rail', title: 'Rail', text: 'A continuous steel beam. The wheel rolls on a tiny contact area, so the rail must be both hard and slightly resilient.' };
    });

    /* the train: a bogie with four wheels and a body */
    const train = new THREE.Group();
    const body = box(4.6, 0.9, 1.9, PALETTE.orange, 0, 1.2, 0);
    train.add(body);
    const roof = box(4.2, 0.28, 1.7, 0xf1eee0, 0, 1.75, 0);
    train.add(roof);
    const bogie = box(2.0, 0.32, 1.4, 0x4a5450, 0, 0.6, 0);
    train.add(bogie);
    const wheels = [];
    [-0.72, 0.72].forEach((bx) => {
      [1, -1].forEach((s) => {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.16, 20), mat(0x5d6563, { metalness: 0.6 }));
        w.rotation.x = Math.PI / 2;
        w.position.set(bx, 0.36, s * GAUGE / 2);
        train.add(w);
        const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.06, 20), mat(0x8d9490, { metalness: 0.6 }));
        flange.rotation.x = Math.PI / 2;
        flange.position.set(bx, 0.36, s * (GAUGE / 2 - 0.1));
        train.add(flange);
        wheels.push(w);
      });
    });
    train.position.set(-3.0, 0, 0);
    root.add(train);
    body.userData.pick = { id: 'vehicle', title: 'The vehicle', text: 'The whole point of the railway: steel wheels on steel rails, so rolling resistance is a fraction of a lorry on tarmac.' };
    bogie.userData.pick = { id: 'bogie', title: 'Bogie', text: 'Four wheels that steer themselves through curves, because a tapered wheel pair naturally finds the right radius.' };

    /* load path arrows down through the track */
    root.add(flow([[0.0, 2.2, 0], [0.0, 1.0, 0], [0.0, 0.3, 0], [0.0, -0.1, 0.6]], PALETTE.orange, { count: 12, size: 0.05, speed: 0.22 }));

    [
      ['rail', 3.4, 0.75, 1.3],
      ['sleeper', 1.9, 0.5, 1.9],
      ['ballast', -0.4, 0.35, 2.4],
      ['subgrade', -2.6, 0.16, 2.5]
    ].forEach(([t, x, y, z]) => root.add(label(t, x, y, z, { size: 17 })));

    const apply = (v) => { root.userData.speed = v; };
    param('speed', apply);
    apply(0.4);

    root.userData.update = (dt) => {
      const v = root.userData.speed ?? 0.4;
      const move = dt * (0.4 + v * 3.2);
      train.position.x += move;
      if (train.position.x > 5.4) train.position.x = -5.4;
      wheels.forEach((w) => { w.rotation.y -= move / 0.36; });
    };

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 35. waste: the material path */
const L35 = {
  id: 'lec-35',
  palette: 'studio',
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = -0.3;

    /* the conveyor */
    const belt = box(8.4, 0.14, 1.5, 0x3f4644, -2.6, 0.9, 0);
    root.add(belt);
    belt.userData.pick = { id: 'mrf', title: 'The sorting line', text: 'Mixed waste arrives as a stream; the whole plant exists to turn that stream into separate, saleable materials.' };
    [-6.6, 1.4].forEach((x) => {
      const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.5, 16), mat(0x6f7a70, { metalness: 0.4 }));
      roller.rotation.x = Math.PI / 2;
      roller.position.set(x, 0.9, 0);
      root.add(roller);
    });
    [-6.6, 1.4].forEach((x) => {
      [-0.9, 0.9].forEach((z) => root.add(box(0.14, 1.0, 0.14, 0x8d9490, x, 0.5, z)));
    });

    /* material pieces, colour-coded */
    const kinds = [
      { c: 0xd8c9a8, n: 0 },
      { c: 0x6f9fb5, n: 1 },
      { c: 0xb9c3c6, n: 2 },
      { c: 0xe0a05a, n: 3 },
      { c: 0x8aa07c, n: 4 }
    ];
    const pieces = [];
    for (let i = 0; i < 26; i++) {
      const k = kinds[i % kinds.length];
      const p = box(0.22 + (i % 3) * 0.06, 0.16, 0.2, k.c, 0, 0, 0);
      p.userData.kind = k.n;
      p.userData.phase = i / 26;
      root.add(p);
      pieces.push(p);
    }

    /* the three destinations */
    const bins = [];
    [
      { x: 4.1, z: -2.3, c: PALETTE.cool, t: 'recycling', title: 'Recycling', text: 'Paper, glass, metals and plastics go back into manufacturing — but only if they are clean and separated.' },
      { x: 4.1, z: 0.1, c: PALETTE.moss, t: 'organics', title: 'Organics', text: 'Food and garden waste becomes compost or biogas. Wet, heavy, and the biggest single lever on landfill volume.' },
      { x: 4.1, z: 2.5, c: PALETTE.steelDark, t: 'landfill', title: 'Landfill', text: 'What is left is buried. It is the cheapest option per tonne today and the most expensive per century.' }
    ].forEach((b) => {
      const bin = new THREE.Group();
      const wall = box(1.3, 0.9, 1.1, b.c, 0, 0.45, 0, { opacity: 0.9 });
      bin.add(wall);
      bin.position.set(b.x, 0, b.z);
      root.add(bin);
      wall.userData.pick = { id: 'bin-' + b.t, title: b.title, text: b.text };
      bin.userData.def = b;
      bins.push(bin);
      root.add(label(b.t, b.x, 1.22, b.z, { size: 19 }));
    });

    /* the landfill mound beyond */
    const mound = new THREE.Mesh(new THREE.ConeGeometry(1.5, 1.1, 4), mat(0x6f6a5a, { roughness: 1 }));
    mound.position.set(7.0, 0.55, 2.5);
    mound.rotation.y = Math.PI / 4;
    root.add(mound);
    mound.userData.pick = { id: 'mound', title: 'The mound', text: 'Every tonne diverted shows up here as a tonne not buried. This is the model of the whole lecture.' };

    /* the loop back to manufacturing */
    const loop = tube([[2.6, 1.9, -2.6], [0.6, 2.5, -2.8], [-1.8, 2.4, -2.6], [-4.2, 1.7, -2.1]], 0.05, PALETTE.cool, { segments: 44, radial: 8 });
    root.add(loop);
    loop.userData.pick = { id: 'loop', title: 'Back into manufacturing', text: 'Recyclate only counts as diversion once something is made from it. The loop back to industry is the part that is easiest to break.' };
    root.add(flow([[2.2, 2.05, -2.6], [0.4, 2.55, -2.8], [-2.0, 2.42, -2.6], [-4.0, 1.78, -2.15]], PALETTE.cool, { count: 18, size: 0.055, speed: 0.26 }));
    root.add(label('back to manufacturing', -4.3, 1.4, -2.1, { size: 19 }));

    const readout = label('38% diverted', -0.4, 3.6, 0.6, { size: 23, bold: true });
    root.add(readout);

    const apply = (v) => {
      const divert = clamp(v, 0, 1);
      root.userData.divert = divert;
      pieces.forEach((p, i) => {
        const kind = p.userData.kind;
        p.userData.target = kind === 4 ? 'organics' : (i / pieces.length < divert ? 'recycling' : 'landfill');
      });
      const ms = lerp(1.35, 0.34, divert);
      mound.scale.setScalar(ms);
      mound.position.y = 0.55 * ms;
      retext(readout, Math.round(divert * 100) + '% diverted from landfill');
    };
    param('mix', apply);
    apply(0.45);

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
      ctx.fillStyle = 'rgba(246,245,236,0.95)';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(233,107,66,0.4)';
      ctx.lineWidth = 2;
      ctx.strokeRect(1, 1, w - 2, h - 2);
      ctx.fillStyle = '#25322b';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 15, h / 2);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      sprite.material.map.dispose();
      sprite.material.map = t;
      sprite.material.needsUpdate = true;
      sprite.scale.set(w * 0.0058, h * 0.0058, 1);
    }

    root.userData.update = (dt) => {
      pieces.forEach((p) => {
        p.userData.phase = (p.userData.phase + dt * 0.075) % 1;
        const ph = p.userData.phase;
        if (ph < 0.72) {
          p.position.set(-6.5 + ph * 11.6, 1.08, (p.userData.kind - 2) * 0.28);
          p.rotation.y = 0;
        } else {
          const q = (ph - 0.72) / 0.28;
          const binIdx = p.userData.target === 'recycling' ? -2.3 : (p.userData.target === 'organics' ? 0.1 : 2.5);
          p.position.set(3.0 + q * 1.1, 1.08 - q * 0.8, lerp((p.userData.kind - 2) * 0.28, binIdx, Math.min(1, q * 1.7)));
          p.rotation.y = q * 2.2;
        }
      });
    };

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 36. whole-life accounting */
const L36 = {
  id: 'lec-36',
  palette: 'studio',
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = 0.5;

    /* a chart panel: cumulative carbon against years */
    const panel = box(9.0, 4.6, 0.12, 0xf4f2e7, 0, 3.0, -2.2);
    root.add(panel);
    panel.userData.pick = { id: 'accounting', title: 'Whole-life carbon', text: 'Cumulative emissions against time. The height at year zero is the embodied carbon of building; the slope is what the building uses every year.' };

    const X0 = -3.5, X1 = 3.4, Y0 = 1.15;
    const MAXT = 100;             // tonnes at the top of the axis
    const YH = 3.1;
    root.add(box(X1 - X0 + 0.5, 0.035, 0.035, 0x9aa79c, (X0 + X1) / 2, Y0, -2.12));
    root.add(box(0.035, YH + 0.2, 0.035, 0x9aa79c, X0 - 0.2, Y0 + (YH + 0.2) / 2, -2.12));
    root.add(label('years →', X1 + 0.85, Y0 - 0.1, -2.05, { size: 22, bg: false }));
    root.add(label('tCO2e', X0 - 0.55, Y0 + YH + 0.45, -2.05, { size: 22, bg: false }));
    [0, 25, 50, 75, 100].forEach((t) => {
      root.add(box(0.16, 0.02, 0.02, 0xb8bfb2, X0 - 0.12, Y0 + (t / MAXT) * YH, -2.12));
    });

    const yrs = 60;
    const curveA = [];
    const curveB = [];
    for (let i = 0; i <= 24; i++) {
      const t = (i / 24) * yrs;
      curveA.push(new THREE.Vector3(X0 + (t / yrs) * (X1 - X0), Y0 + ((20 + 0.55 * t) / MAXT) * YH, -2.06));
      curveB.push(new THREE.Vector3(X0 + (t / yrs) * (X1 - X0), Y0 + ((48 + 0.24 * t) / MAXT) * YH, -2.04));
    }
    const lineA = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curveA), 60, 0.055, 8, false), mat(PALETTE.moss));
    const lineB = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curveB), 60, 0.055, 8, false), mat(PALETTE.orange));
    root.add(lineA, lineB);
    lineA.userData.pick = { id: 'retrofit', title: 'Deep retrofit', text: 'Low upfront carbon: keep the structure, replace the systems. You still pay for energy, year after year.' };
    lineB.userData.pick = { id: 'newbuild', title: 'Demolish and rebuild', text: 'High upfront carbon in concrete and steel. Running costs are lower, but that debt is paid on day one.' };

    root.add(label('retrofit', 1.9, 1.55, -2.05, { size: 20 }));
    root.add(label('rebuild', 2.3, 3.35, -2.05, { size: 20 }));

    /* a shaded band showing the gap between the two paths */
    const gapGeo = new THREE.BufferGeometry();
    const verts = [];
    for (let i = 0; i < 24; i++) {
      const a1 = curveA[i], a2 = curveA[i + 1], b1 = curveB[i], b2 = curveB[i + 1];
      verts.push(a1.x, a1.y, -2.1, b1.x, b1.y, -2.1, a2.x, a2.y, -2.1);
      verts.push(a2.x, a2.y, -2.1, b1.x, b1.y, -2.1, b2.x, b2.y, -2.1);
    }
    gapGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    const gap = new THREE.Mesh(gapGeo, new THREE.MeshBasicMaterial({ color: PALETTE.sage, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false }));
    root.add(gap);

    /* the marker: where we are in the building's life */
    const marker = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, YH + 0.1, 8), mat(0x5f6b62));
    root.add(marker);
    const dotA = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 12), mat(PALETTE.moss, { emissive: PALETTE.moss, emissiveIntensity: 0.5 }));
    const dotB = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 12), mat(PALETTE.orange, { emissive: PALETTE.orange, emissiveIntensity: 0.5 }));
    root.add(dotA, dotB);

    const readout = label('31 years: retrofit saves 27 t', 0.2, 5.95, -1.6, { size: 24, bold: true });
    root.add(readout);

    /* the two buildings, so the choice is concrete */
    const shell = box(1.5, 1.6, 1.2, 0xc9c2ae, -4.4, 0.8, 2.4);
    const newShell = box(1.5, 2.0, 1.2, 0x9fb6c0, 4.0, 1.0, 2.4);
    root.add(shell, newShell);
    shell.userData.pick = { id: 'existing', title: 'The building you have', text: 'Its structure already exists — that carbon is spent. Everything you improve is a saving against a fixed baseline.' };
    newShell.userData.pick = { id: 'newbuild-model', title: 'The building you could have', text: 'Efficient, but every kilogram of steel and concrete arrived with a carbon bill attached.' };
    root.add(label('keep + retrofit', -4.4, 1.95, 2.4, { size: 20 }));
    root.add(label('demolish + rebuild', 4.0, 2.35, 2.4, { size: 20 }));

    const apply = (v) => {
      const years = Math.round(lerp(1, 60, clamp(v, 0, 1)));
      const a = 20 + 0.55 * years;
      const b = 48 + 0.24 * years;
      const x = X0 + (years / yrs) * (X1 - X0);
      marker.position.set(x, Y0 + (YH + 0.1) / 2, -2.0);
      dotA.position.set(x, Y0 + (a / MAXT) * YH, -1.98);
      dotB.position.set(x, Y0 + (b / MAXT) * YH, -1.96);
      retext(readout, years + ' yr: retrofit saves ' + Math.round(b - a) + ' t');
      root.userData.years = years;
    };
    param('life', apply);
    apply(0.5);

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
      ctx.fillStyle = 'rgba(246,245,236,0.95)';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(233,107,66,0.4)';
      ctx.lineWidth = 2;
      ctx.strokeRect(1, 1, w - 2, h - 2);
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

    add(root);
    return root;
  }
};

export const MODELS = { 32: L32, 33: L33, 34: L34, 35: L35, 36: L36 };
