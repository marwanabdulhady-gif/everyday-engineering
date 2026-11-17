// Models for lectures 20–25: communications, simple machines, design.
import { THREE, PALETTE, mat, box, cyl, sph, torus, group, label, arrow, flow, dashed, tube, plane, clamp, lerp } from '../core/toolkit.js';

/* ------------------------------------------------ 20. the telephone loop */
const L20 = {
  id: 'lec-20',
  palette: 'studio',
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = -0.45;

    // telephone handset and base
    const phone = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.28, 0.7), mat(0x30322f, { roughness: 0.6 }));
    base.position.y = 0.14;
    const cradle = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.1, 0.22), mat(0x222421));
    cradle.position.y = 0.32;
    const handset = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.9, 4, 10), mat(0x30322f, { roughness: 0.5 }));
    handset.rotation.z = Math.PI / 2;
    handset.position.y = 0.42;
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.04, 20), mat(0xd9d2c2));
    dial.rotation.x = Math.PI / 2;
    dial.position.set(0, 0.2, 0.36);
    phone.add(base, cradle, handset, dial);
    phone.position.set(-4.4, 0, 1.4);
    root.add(phone);
    phone.userData.pick = { id: 'phone', title: 'The instrument', text: 'A carbon microphone, a coil earpiece and a dial. The intelligence lives in the network.' };

    // twisted pair leaving the house
    const loopPts = [];
    for (let i = 0; i <= 40; i++) {
      const u = i / 40;
      loopPts.push([-4.0 + u * 8.4, 0.28 + Math.sin(u * Math.PI) * 0.35, 1.4 - u * 1.2]);
    }
    root.add(tube(loopPts, 0.035, 0xb08b5e, { segments: 90, radial: 6 }));
    // second conductor helically twisted
    const twistPts = loopPts.map((p, i) => {
      const u = i / 40;
      return [p[0], p[1] + Math.sin(u * Math.PI * 24) * 0.045, p[2] + Math.cos(u * Math.PI * 24) * 0.045];
    });
    root.add(tube(twistPts, 0.028, 0xa87f52, { segments: 120, radial: 6 }));

    // exchange building
    const exchange = group(
      box(1.8, 1.4, 1.6, PALETTE.cream, 4.9, 0.7, 0.2),
      box(2.0, 0.1, 1.8, PALETTE.brick, 4.9, 1.45, 0.2)
    );
    root.add(exchange);
    exchange.userData.pick = { id: 'exchange', title: 'The exchange', text: 'Supplies 48 volts, switches the call, and keeps working when the street loses power.' };

    // switch: a matrix of crosspoints that light up
    const grid = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 3; j++) {
        const p = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), mat(0x9aa8a0));
        p.position.set(4.4 + i * 0.28, 0.75 + j * 0.22, 1.1);
        grid.add(p);
      }
    }
    root.add(grid);
    grid.userData.pick = { id: 'switch', title: 'The switch', text: 'Establishes a path — first by hand, then by stepper, then digitally. The network, not the handset, is the invention.' };

    // a second subscriber
    const phone2 = phone.clone();
    phone2.position.set(4.4, 0, -1.6);
    phone2.rotation.y = Math.PI + 0.4;
    root.add(phone2);

    // the 48 V battery that keeps it alive
    const battery = group(
      box(0.5, 0.5, 0.4, PALETTE.steelDark, 5.4, 0.25, 1.5),
      box(0.36, 0.06, 0.28, PALETTE.orange, 5.4, 0.52, 1.5)
    );
    root.add(battery);
    battery.userData.pick = { id: 'power', title: 'Loop power', text: 'About 48 volts from the exchange. Reliability was built into the architecture, not the appliance.' };

    // ringing particles along the loop
    const signal = flow(loopPts, PALETTE.orange, { count: 24, size: 0.05, speed: 0.18, glow: 1.5 });
    root.add(signal);

    // voice waveform above the loop
    const wave = new THREE.Group();
    for (let i = 0; i < 40; i++) {
      const u = i / 40;
      const h = 0.12 + Math.abs(Math.sin(u * Math.PI * 6)) * 0.35;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.02 + h * 0.2, 0.05), mat(PALETTE.orange, { emissive: PALETTE.orange, emissiveIntensity: 0.5 }));
      bar.position.set(-3.6 + u * 7.4, 1.25, 0.9);
      wave.add(bar);
    }
    root.add(wave);
    wave.userData.pick = { id: 'voice', title: 'The voice band', text: 'Only 300–3400 Hz needs to travel. Filtering was the first compression.' };

    root.add(label('48 V · 300–3400 Hz', -0.4, 1.85, 0.9, { size: 18 }));

    const apply = (v) => {
      signal.userData.setSpeed(0.05 + v * 0.4);
      wave.children.forEach((b, i) => { b.scale.y = 0.4 + v * (1 + Math.sin(i * 0.7) * 0.6); });
      battery.children[1].material.emissive = new THREE.Color(PALETTE.orange);
      battery.children[1].material.emissiveIntensity = 0.1 + v * 0.6;
    };
    param('signal', apply);
    apply(0.6);

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 21. packets and routes */
const L21 = {
  id: 'lec-21',
  palette: 'studio',
  build({ add, pick, param }) {
    const root = new THREE.Group();

    const nodes = [
      [0, 0.4, 0], [-3.4, 0.4, -1.6], [-3.4, 0.4, 1.6], [3.4, 0.4, -1.6], [3.4, 0.4, 1.6],
      [-1.4, 1.9, 0], [1.4, 1.9, 0], [-5.6, 0.4, 0], [5.6, 0.4, 0]
    ];
    const links = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [3, 4], [1, 5], [2, 5], [3, 6], [4, 6], [5, 6], [1, 7], [3, 8], [7, 5], [8, 6]];
    const linkMeshes = links.map(([a, b]) => {
      const p1 = new THREE.Vector3(...nodes[a]);
      const p2 = new THREE.Vector3(...nodes[b]);
      const mid = p1.clone().add(p2).multiplyScalar(0.5);
      if ([0, 5, 6].includes(a) || [0, 5, 6].includes(b)) mid.y += 0.25;
      const m = tube([p1.toArray(), mid.toArray(), p2.toArray()], 0.03, 0x8fa0a3, { segments: 26, radial: 6 });
      m.userData.pick = { id: 'link', title: 'A link', text: 'Any single link can fail; the packets simply take another route. That is the whole idea.' };
      root.add(m);
      return m;
    });

    const nodeMeshes = nodes.map((n, i) => {
      const isCore = [0, 5, 6].includes(i);
      const isEdge = i >= 7;
      const m = new THREE.Mesh(
        isCore ? new THREE.IcosahedronGeometry(0.32, 0) : isEdge ? new THREE.BoxGeometry(0.4, 0.5, 0.4) : new THREE.SphereGeometry(0.24, 14, 10),
        mat(isCore ? PALETTE.orange : isEdge ? PALETTE.dark : PALETTE.sageDeep, { roughness: 0.5, metalness: isCore ? 0.2 : 0 })
      );
      m.position.set(...n);
      m.userData.pick = isCore
        ? { id: 'router', title: 'Backbone router', text: 'Decides where each packet goes next. No central switch, so no central failure.' }
        : isEdge
        ? { id: 'edge', title: 'Access network', text: 'Fibre, coax or radio: how the customer reaches the first aggregating node.' }
        : { id: 'node', title: 'Network node', text: 'Traffic is shared, not reserved. Cheap capacity, no guarantee of quality.' };
      root.add(m);
      return m;
    });

    // packet flows: several paths from the left edge to the right edge
    const routes = [
      [[-5.6, 0.4, 0], [-3.4, 0.4, -1.6], [-1.4, 1.9, 0], [1.4, 1.9, 0], [3.4, 0.4, 1.6], [5.6, 0.4, 0]],
      [[-5.6, 0.4, 0], [-3.4, 0.4, 1.6], [0, 0.4, 0], [3.4, 0.4, 1.6], [5.6, 0.4, 0]],
      [[-5.6, 0.4, 0], [-3.4, 0.4, 1.6], [-1.4, 1.9, 0], [1.4, 1.9, 0], [3.4, 0.4, -1.6], [5.6, 0.4, 0]]
    ];
    const packetFlows = routes.map((r, i) => {
      const f = flow(r, i === 0 ? PALETTE.orange : i === 1 ? PALETTE.warm : PALETTE.clay, { count: 12 + i * 3, size: 0.055, speed: 0.2 + i * 0.03, glow: 1.4 });
      root.add(f);
      return f;
    });

    // the severed link: one link disappears when the slider is high
    const broken = linkMeshes[8];

    const apply = (v) => {
      broken.visible = v < 0.7;
      linkMeshes.forEach((m, i) => { if (i !== 8) m.material.emissive = new THREE.Color(v > 0.7 ? 0xe96b42 : 0x000000), m.material.emissiveIntensity = v > 0.7 ? 0.15 : 0; });
      packetFlows.forEach((f, i) => f.userData.setSpeed(0.08 + v * 0.6 + i * 0.05));
    };
    param('traffic', apply);
    apply(0.45);

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 22. cells and handover */
const L22 = {
  id: 'lec-22',
  palette: 'studio',
  zoom: 0.8,
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = -0.2;

    const ground = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.2, 8.0), mat(0xdfe6d8, { roughness: 1 }));
    ground.position.y = -0.1;
    root.add(ground);

    /* seven hexagonal cells, frequency reuse colouring */
    const hexR = 1.7;
    const centres = [[0, 0], [3.0, 0], [-3.0, 0], [1.5, 2.55], [-1.5, 2.55], [1.5, -2.55], [-1.5, -2.55]];
    const colours = [PALETTE.orange, PALETTE.sageDeep, PALETTE.water, PALETTE.sageDeep, PALETTE.water, PALETTE.orange, PALETTE.water];
    const hexGeo = new THREE.CylinderGeometry(hexR, hexR, 0.08, 6);
    hexGeo.rotateY(Math.PI / 6);
    centres.forEach(([x, z], i) => {
      const cell = new THREE.Mesh(hexGeo, mat(colours[i], { opacity: 0.35, roughness: 0.9 }));
      cell.position.set(x, 0.07, z);
      cell.userData.pick = { id: 'cell-' + i, title: 'Cell ' + (i + 1), text: 'Coverage is divided into cells so the same channel can be reused a few kilometres away. Cells sharing a colour share a channel; the pattern keeps neighbours on different frequencies to avoid interference.' };
      root.add(cell);
      // cell site
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.9, 6), mat(PALETTE.steelDark));
      mast.position.set(x, 0.45, z);
      const dish = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.04), mat(PALETTE.cream));
      dish.position.set(x, 0.85, z);
      root.add(mast, dish);
    });

    // the phone user, moving across cells
    const phone = group(
      box(0.22, 0.44, 0.08, PALETTE.dark, 0, 0.22, 0),
      new THREE.Mesh(new THREE.CircleGeometry(0.09, 14), new THREE.MeshBasicMaterial({ color: 0x9fd0e0 })),
      new THREE.Mesh(new THREE.RingGeometry(0.3, 0.36, 24), new THREE.MeshBasicMaterial({ color: PALETTE.hot, transparent: true, opacity: 0.8, side: THREE.DoubleSide }))
    );
    phone.children[1].rotation.x = -Math.PI / 2;
    phone.children[1].position.set(0, 0.452, 0);
    phone.children[2].rotation.x = -Math.PI / 2;
    phone.children[2].position.set(0, 0.03, 0);
    phone.position.set(-3.4, 0.05, 0.4);
    root.add(phone);

    // signal arcs from the serving site
    const serveArcs = centres.map(([x, z], i) => {
      const g = new THREE.Group();
      for (let k = 1; k <= 3; k++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.5 * k, 0.016, 8, 34), mat(PALETTE.orange, { emissive: PALETTE.orange, emissiveIntensity: 0.5, opacity: 0.85 }));
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = 0.12;
        g.add(ring);
      }
      g.position.set(x, 0, z);
      g.visible = i === 0;
      root.add(g);
      return g;
    });

    // handover marker between cells
    const handover = sph(0.1, PALETTE.hot, 1.6, 0.3, 0, { emissive: PALETTE.hot, emissiveIntensity: 1 });
    root.add(handover);
    handover.userData.pick = { id: 'handover', title: 'Handover', text: 'A call crossing a cell boundary must switch without breaking. Continuity, not coverage, is the hard part.' };

    root.add(flow([[-3.2, 0.14, 0], [-1.2, 0.14, 0.2], [1.0, 0.14, 0.2], [3.0, 0.14, 0]], PALETTE.orange, { count: 16, size: 0.045, speed: 0.16, glow: 1.3 }));

    const apply = (v) => {
      serveArcs.forEach((g, i) => { g.visible = false; });
      const idx = v < 0.34 ? 2 : v < 0.68 ? 0 : 1;
      serveArcs[idx].visible = true;
      phone.position.x = lerp(-3.4, 3.4, v);
      handover.visible = Math.abs(v - 0.5) < 0.12;
      serveArcs[idx].children.forEach((c, k) => { c.scale.setScalar(0.7 + 0.1 * k + Math.sin(performance.now() / 300 + k) * 0.05); });
    };
    param('traffic', apply);
    apply(0.4);

    root.add(label('one channel, reused a few cells away', -4.3, 2.0, -3.1, { size: 19 }));
    root.add(label('handover: the call follows you', 2.9, 2.0, -3.1, { size: 19 }));

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 23. orbit, beam, ground station */
const L23 = {
  id: 'lec-23',
  palette: 'blue',
  build({ add, pick, param }) {
    const root = new THREE.Group();

    /* the Earth, drawn as a calm diagram */
    const R = 2.4;
    const earth = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 36), mat(0x5c8dab, { roughness: 0.82 }));
    earth.position.y = -R;
    earth.userData.pick = { id: 'earth', title: 'The ground segment', text: 'Antennas, modems and network links turn a radio signal into a connection.' };
    root.add(earth);
    const grid = new THREE.Mesh(new THREE.SphereGeometry(R * 1.002, 24, 16), new THREE.MeshBasicMaterial({ color: 0xd8e6ea, wireframe: true, transparent: true, opacity: 0.14 }));
    grid.position.y = -R;
    root.add(grid);
    // land: soft flattened patches sitting on the surface
    const landMat = mat(0x6f8b6f, { roughness: 1 });
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 * 1.618;
      const lat = -0.55 + Math.sin(i * 2.1) * 0.7;
      const patch = new THREE.Mesh(new THREE.SphereGeometry(0.42 + Math.abs(Math.sin(i)) * 0.3, 14, 10), landMat);
      const rr = Math.cos(lat) * R * 0.99;
      patch.position.set(Math.cos(a) * rr, -R + Math.sin(lat) * R * 0.99, Math.sin(a) * rr);
      patch.lookAt(new THREE.Vector3(0, -R, 0));
      patch.scale.set(1, 1, 0.1);
      root.add(patch);
    }

    /* two orbit regimes, drawn as tilted rings */
    const ringGeo = (r) => new THREE.TorusGeometry(r, 0.014, 6, 120);
    const leoRing = new THREE.Mesh(ringGeo(R + 0.7), mat(0x7fa6b5, { opacity: 0.55 }));
    leoRing.rotation.x = Math.PI / 2 - 0.1;
    leoRing.position.y = -R;
    const geoRing = new THREE.Mesh(ringGeo(R + 2.6), mat(0x9fb6bf, { opacity: 0.35 }));
    geoRing.position.y = -R;
    root.add(leoRing, geoRing);
    leoRing.userData.pick = { id: 'leo', title: 'Low orbit', text: 'A few hundred kilometres up: low latency, small footprint, thousands of satellites needed for coverage.' };
    geoRing.userData.pick = { id: 'geo', title: 'Geostationary', text: '35,786 km up and one orbit per day: it hangs over one spot, but adds about 240 ms of delay one way.' };

    /* the spacecraft */
    const sat = new THREE.Group();
    const bus = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.5), mat(0xe6e2d4, { metalness: 0.25 }));
    const panA = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.02, 0.34), mat(0x2c4d6e, { metalness: 0.55, roughness: 0.25 }));
    panA.position.x = 0.66;
    const panB = panA.clone(); panB.position.x = -0.66;
    const dishS = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.2, 16, 1, true), mat(0xf4f2e8, { side: THREE.DoubleSide }));
    dishS.position.set(0, -0.26, 0);
    dishS.rotation.x = Math.PI;
    sat.add(bus, panA, panB, dishS);
    sat.userData.pick = { id: 'satellite', title: 'The spacecraft', text: 'Panels, batteries, a transponder and station-keeping: every subsystem competes for the same few kilowatts.' };
    root.add(sat);

    /* ground station on the near surface */
    const stationPos = new THREE.Vector3(1.5, -R + 0.55, 1.5);
    const station = new THREE.Group();
    const dishG = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.22, 18, 1, true), mat(0xf4f2e8, { side: THREE.DoubleSide }));
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 0.28, 8), mat(PALETTE.steelDark));
    post.position.y = -0.16;
    station.add(dishG, post);
    station.position.copy(stationPos);
    root.add(station);
    station.userData.pick = { id: 'station', title: 'Ground station', text: 'The link budget is arithmetic: transmit power, antenna gain, distance and noise decide the data rate.' };

    /* the link */
    const link = tube([[0, 0, 0], [0, 1, 0]], 0.02, 0xffd9a0, { segments: 6, radial: 5, opacity: 0.9 });
    root.add(link);

    const apply = (v) => {
      // v = 0 low orbit, v = 1 geostationary
      const r = lerp(R + 0.7, R + 2.6, v);
      const a = 2.35;
      const pos = new THREE.Vector3(Math.cos(a) * r, -R + Math.sin(a) * r * 0.98, Math.sin(a) * r * 0.16);
      sat.position.copy(pos);
      sat.lookAt(stationPos);
      dishS.lookAt(stationPos);
      leoRing.visible = v < 0.66;
      geoRing.visible = v >= 0.34;
      // link line
      const mid = pos.clone().add(stationPos).multiplyScalar(0.5);
      link.geometry.dispose();
      const curve = new THREE.CatmullRomCurve3([pos.clone(), mid, stationPos.clone()]);
      link.geometry = new THREE.TubeGeometry(curve, 30, 0.018, 6, false);
      link.material.opacity = 0.35 + (1 - v) * 0.3;
    };
    param('period', apply);
    apply(0.35);

    root.userData.update = (dt) => {
      grid.rotation.y += dt * 0.06;
    };

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 24. the lever, live */
const L24 = {
  id: 'lec-24',
  palette: 'studio',
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = -0.25;

    const ground = new THREE.Mesh(new THREE.BoxGeometry(11, 0.2, 5), mat(0xdfe6d8, { roughness: 1 }));
    ground.position.y = -0.1;
    root.add(ground);

    // the beam (lever)
    const beam = new THREE.Mesh(new THREE.BoxGeometry(9, 0.16, 0.4), mat(PALETTE.wood, { roughness: 0.85 }));
    beam.position.y = 0.86;
    beam.rotation.z = 0.045;
    root.add(beam);
    beam.userData.pick = { id: 'beam', title: 'The lever', text: 'A rigid bar on a pivot. Move the pivot and you change how much force you need — but never how much work.' };

    // fulcrum, movable
    const fulcrum = new THREE.Mesh(new THREE.CylinderGeometry(0.0, 0.42, 0.78, 4), mat(PALETTE.steelDark, { metalness: 0.2 }));
    fulcrum.rotation.y = Math.PI / 4;
    fulcrum.position.set(0, 0.39, 0);
    root.add(fulcrum);
    fulcrum.userData.pick = { id: 'fulcrum', title: 'The fulcrum', text: 'The pivot. Mechanical advantage equals effort arm divided by load arm.' };

    // load on the short side
    const loadBlock = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.9, 0.8), mat(PALETTE.brick, { roughness: 0.9 }));
    root.add(loadBlock);
    loadBlock.userData.pick = { id: 'load', title: 'The load', text: 'What you are trying to lift: a crate, a rock, a piano. The lever does not care.' };

    // effort person: a simple figure pushing down
    const person = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.5, 4, 10), mat(PALETTE.orange, { roughness: 0.7 }));
    body.position.y = 0.55;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 10), mat(0xe8c9a0));
    head.position.y = 1.0;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.5, 0.08), mat(PALETTE.orange));
    arm.position.set(0, 0.72, 0);
    arm.rotation.z = -0.5;
    person.add(body, head, arm);
    root.add(person);
    person.userData.pick = { id: 'effort', title: 'The effort', text: 'The force you supply. As the fulcrum moves, the effort you need falls — and the distance you must push rises.' };

    // force arrows
    const effortArrow = arrow([0, 1.5, 0], [0, 1.05, 0], PALETTE.orange, { radius: 0.032, glow: true });
    const loadArrow = arrow([0, 1.5, 0], [0, 1.05, 0], PALETTE.hot, { radius: 0.032, glow: true });
    root.add(effortArrow, loadArrow);

    const info = label('MA = 2.0', 0, 2.1, 0, { size: 22, bold: true });

    const apply = (v) => {
      // v is the fulcrum position 0..1 along the beam (0 = far left, 1 = far right)
      const x = lerp(-3.6, 3.6, v);
      fulcrum.position.x = x;
      // beam pivots at the fulcrum
      beam.position.x = 0;
      const angle = -x * 0.012;
      beam.rotation.z = angle;
      // load sits at a fixed point left of the fulcrum
      const loadX = Math.min(-2.0, x - 1.4);
      loadBlock.position.set(loadX, 0.86 + loadX * Math.sin(-angle) + 0.45, 0);
      // effort applied at the right end
      const effortX = Math.min(4.2, x + 4.2);
      person.position.set(effortX, 0, 0.5);
      const armEffort = Math.abs(effortX - x);
      const armLoad = Math.abs(x - loadX);
      const ma = Math.max(0.2, armEffort / Math.max(0.2, armLoad));
      // arrows scale with force
      effortArrow.position.set(effortX, 1.05 + effortX * Math.sin(-angle) + 0.85, 0.45);
      effortArrow.scale.setScalar(Math.min(1.6, 0.4 + 1.2 / ma));
      loadArrow.position.set(loadX, 0.86 + loadX * Math.sin(-angle) + 1.05, 0);
      loadArrow.scale.setScalar(Math.min(1.8, 0.5 + ma * 0.55));
      if (info.material && info.material.map) {
        info.visible = true;
      }
      root.userData.ma = ma;
      root.userData.label.text = 'MA = ' + ma.toFixed(1) + '   (load arm ' + armLoad.toFixed(1) + ' m, effort arm ' + armEffort.toFixed(1) + ' m)';
      updateLabel(root.userData.label, root.userData.label.text);
    };
    param('fulcrum', apply);

    // dynamic text sprite
    const tex = { canvas: document.createElement('canvas') };
    const lab = label('MA = 2.0', -1.0, 2.5, 0, { size: 22, bold: true });
    root.add(lab);
    root.userData.label = { sprite: lab };
    function updateLabel(holder, text) {
      const s = holder.sprite;
      const c = document.createElement('canvas');
      const ctx = c.getContext('2d');
      const fs = 34;
      ctx.font = `700 ${fs}px "DM Sans", system-ui, sans-serif`;
      const w = ctx.measureText(text).width + 28;
      const h = fs * 1.5;
      c.width = w * 2; c.height = h * 2;
      const c2 = c.getContext('2d');
      c2.scale(2, 2);
      c2.font = `700 ${fs}px "DM Sans", system-ui, sans-serif`;
      c2.fillStyle = 'rgba(246,245,236,0.94)';
      c2.fillRect(0, 0, w, h);
      c2.strokeStyle = 'rgba(37,50,43,0.18)';
      c2.strokeRect(0.5, 0.5, w - 1, h - 1);
      c2.fillStyle = '#25322b';
      c2.textBaseline = 'middle';
      c2.fillText(text, 14, h / 2);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      s.material.map.dispose();
      s.material.map = t;
      s.material.needsUpdate = true;
      s.scale.set(w * 0.0068, h * 0.0068, 1);
    }
    apply(0.4);
    root.userData.label.text = 'MA = 2.0';

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 25. hand, tool, task */
const L25 = {
  id: 'lec-25',
  palette: 'studio',
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = -0.35;

    // a handle on a plinth
    const plinth = box(2.6, 0.2, 2.0, 0xd8dfd2, 0, 0.1, 0);
    root.add(plinth);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 1.5, 20), mat(0x3c4a41, { roughness: 0.5 }));
    handle.position.y = 0.95;
    root.add(handle);
    handle.userData.pick = { id: 'handle', title: 'The handle', text: 'The interface between a person and a mechanism. Most design failures happen exactly here.' };

    // grip sizing: a ring of fingers that either fit or do not
    const fingers = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.24, 4, 8), mat(0xe8c4a0, { roughness: 0.8 }));
      f.position.set(0, 0.55 + i * 0.22, 0);
      f.userData.baseZ = 0.3;
      fingers.add(f);
    }
    root.add(fingers);

    // torque arc showing wrist effort
    const torqueArc = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.02, 6, 30, Math.PI * 1.2), mat(PALETTE.orange, { emissive: PALETTE.orange, emissiveIntensity: 0.5 }));
    torqueArc.position.y = 0.95;
    torqueArc.rotation.x = Math.PI / 2;
    root.add(torqueArc);
    torqueArc.userData.pick = { id: 'torque', title: 'Wrist torque', text: 'A handle too thin needs grip force; too thick needs hand span. Comfort is a measurable window, not a taste.' };

    // a second object: a jar lid that changes size
    const jar = new THREE.Group();
    const jarBody = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.7, 22), mat(0xcfe0e6, { opacity: 0.6, roughness: 0.15 }));
    jarBody.position.y = 0.35;
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.53, 0.53, 0.16, 22), mat(PALETTE.orange, { roughness: 0.6 }));
    lid.position.y = 0.78;
    jar.add(jarBody, lid);
    jar.position.set(2.1, 0, 0.3);
    root.add(jar);
    lid.userData.pick = { id: 'lid', title: 'Ribs for grip', text: 'Textured, generously sized lids are not decoration: they reduce the force a weak hand must produce.' };

    // measurement ticks: a reminder that this is engineering, not taste
    for (let i = 0; i < 7; i++) {
      const tick = box(0.02, 0.16, 0.02, 0x9aa8a0, -1.3 + i * 0.14, 0.22, 1.0);
      root.add(tick);
    }

    const apply = (v) => {
      const r = 0.14 + v * 0.26;
      handle.geometry.dispose();
      handle.geometry = new THREE.CylinderGeometry(r, r * 1.15, 1.5, 20);
      lid.geometry.dispose();
      lid.geometry = new THREE.CylinderGeometry(0.34 + v * 0.3, 0.34 + v * 0.3, 0.16, 22);
      fingers.children.forEach((f, i) => {
        f.position.z = 0.12 + (0.14 + v * 0.26) + (i === 0 ? 0.02 : 0);
        f.position.x = -0.18 + i * 0.02;
      });
      // effort rises sharply at both extremes
      const effort = 0.35 + Math.pow(Math.abs(v - 0.55) * 2.2, 2);
      torqueArc.scale.setScalar(0.7 + effort * 0.5);
      torqueArc.material.emissiveIntensity = 0.2 + effort * 0.9;
    };
    param('grip', apply);
    apply(0.5);

    root.add(label('comfortable grip window', -1.4, 1.9, 1.0, { size: 18 }));

    add(root);
    return root;
  }
};

export const MODELS = { 20: L20, 21: L21, 22: L22, 23: L23, 24: L24, 25: L25 };
