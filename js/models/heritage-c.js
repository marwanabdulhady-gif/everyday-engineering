// Heritage Collection, models 109–112: arch, ornithopter, surgical tray, fountain.
import {
  THREE, PALETTE, mat, glowMat, lineMat, mesh, box, cyl, sph, torus, cone, plane,
  group, label, arrow, flow, dashed, tube, at, rot, clamp, lerp
} from '../core/toolkit.js';
import {
  H, metal, clay, glass, part, gear, plinth, stream, rayBundle, animate,
  modernEcho, timeline, eraPins, archRing
} from './heritage-parts.js';

/* =========================================================== 109 POINTED ARCH */
const PointedArch = {
  id: 'heritage-109-pointed-arch',
  palette: 'gallery',
  zoom: 0.96,
  build({ add, param }) {
    const root = new THREE.Group();
    root.add(plinth('THE POINTED ARCH & RIBBED VAULT', '9th century Cairo → Gothic Europe · load made visible', 6.6, 3.2));

    const arch = new THREE.Group();
    arch.position.set(-0.9, 0.1, 0);
    root.add(arch);

    /* piers and springing */
    const springing = new THREE.Group();
    [-1.45, 1.45].forEach((x) => {
      springing.add(box(0.46, 2.0, 0.9, H.stone, x, 1.0, 0, { roughness: 0.95 }));
      springing.add(box(0.62, 0.16, 1.0, H.marble, x, 2.05, 0, { roughness: 0.9 }));
    });
    part(springing, 'springing', 'Springing & piers', 'The arch leaves the pier here. This is where horizontal thrust is largest — the force the pointed profile is designed to tame.');
    arch.add(springing);

    /* the arch ring itself */
    const ring = archRing(2.9, 2.45, 0.36, 0.72, H.stone);
    ring.position.y = 2.13;
    arch.add(ring);

    /* voussoirs: small wedges laid along the pointed profile */
    const voussoirs = new THREE.Group();
    const w = 1.45, h = 2.45;
    const qbez = (p0, p1, p2, t) => [
      (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
      (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]
    ];
    const left = [], right = [];
    for (let i = 0; i <= 9; i++) {
      const t = i / 9;
      left.push(qbez([-w, h * 0.52], [-w, h * 0.88], [0, h], t));
      right.push(qbez([0, h], [w, h * 0.88], [w, h * 0.52], t));
    }
    [...left.slice(1, -1), ...right.slice(1, -1)].forEach(([x, y], i) => {
      const v = box(0.2, 0.42, 0.78, i % 2 ? H.parchmentDeep : H.stone, x, y + 2.13, 0.02, { roughness: 0.95 });
      v.rotation.z = x < 0 ? -0.35 : 0.35;
      v.userData.base = [x, y + 2.13];
      voussoirs.add(v);
    });
    part(voussoirs, 'voussoirs', 'Voussoirs', 'Wedge-shaped stones, each passing compression to the next. The line of resultant force must stay inside them all.');
    arch.add(voussoirs);

    const apex = new THREE.Group();
    apex.add(box(0.3, 0.4, 0.8, H.gold, 0, 2.13 + h, 0.02, { metalness: 0.55, roughness: 0.5 }));
    apex.add(label('POINTED APEX', 0, 0.55, 0, { size: 21, bold: true }));
    part(apex, 'apex', 'The pointed apex', 'Two circular arcs meet at a point. Raising the apex without widening the span turns more of the load downward into the piers.');
    arch.add(apex);

    /* thrust lines, revealed by cutaway */
    const thrust = new THREE.Group();
    [[-1, 1], [1, 1]].forEach(([s]) => {
      thrust.add(tube([[0, 2.13 + h, 0.45], [s * 0.5, 3.6, 0.5], [s * 1.2, 2.7, 0.5], [s * 1.45, 2.13, 0.5]], 0.035, PALETTE.orange, { segments: 40, emissive: PALETTE.orange, emissiveIntensity: 0.5 }));
      thrust.add(arrow([s * 1.1, 2.75, 0.55], [s * 1.45, 2.2, 0.55], PALETTE.orange, { radius: 0.022 }));
    });
    thrust.visible = false;
    part(thrust, 'thrust', 'Thrust lines', 'For a given span and load, follow the resultant compression line. If it leaves the masonry, the arch hinges and cracks.');
    arch.add(thrust);

    /* a ribbed vault behind */
    const ribs = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const r = archRing(2.5, 2.2, 0.1, 0.16, H.parchmentDeep);
      r.position.set(0, 2.13, -1.2 - i * 0.22);
      r.rotation.y = (i - 1.5) * 0.32;
      ribs.add(r);
    }
    ribs.add(sph(0.25, H.gold, 0, 4.3, -1.55, { metalness: 0.6 }));
    part(ribs, 'ribs', 'Ribbed vault', 'Intersecting arches concentrate the roof load into lines; the spaces between them can be light infill — or glass.');
    arch.add(ribs);

    /* semicircular comparison on the left */
    const round = new THREE.Group();
    const semi = torus(1.45, 0.16, H.brick || 0xb06a4e, 0, 2.13, 0, { arc: Math.PI, segments: 40, rotation: [0, 0, 0] });
    round.add(semi);
    round.add(label('ROMANESQUE\nround arch', 0, 4.05, 0, { size: 21 }));
    round.position.set(-4.1, 0, -0.8);
    round.scale.setScalar(0.85);
    part(round, 'round', 'Semicircular comparison', 'A round arch fixes height to half the span and pushes hard outward. Walls must be massive, buttressed and mostly solid.');
    root.add(round);

    /* outward-thrust arrows for the comparison */
    const roundArrows = new THREE.Group();
    [[-1, 1], [1, 1]].forEach(([s]) => roundArrows.add(arrow([s * 1.3, 2.1, 0], [s * 2.1, 2.1, 0], PALETTE.hot, { radius: 0.03 })));
    roundArrows.position.set(-4.1, 0, -0.8);
    roundArrows.visible = false;
    root.add(roundArrows);

    let motion = 0.55;
    param('motion', (v) => {
      motion = v;
      arch.scale.y = 0.82 + v * 0.36;
      apex.children[0].material.emissiveIntensity = 0.2 + v * 0.5;
    });
    param('cutaway', (v) => {
      thrust.visible = v > 0.12;
      roundArrows.visible = v > 0.12;
      voussoirs.children.forEach((c, i) => {
        const [x, y] = c.userData.base;
        const s = Math.sign(x || 1);
        c.position.set(x + s * v * 0.18, y + v * 0.1 * ((i % 3) - 1), 0.02 + v * 0.35);
      });
      ribs.position.z = -v * 0.5;
    });
    const modern = modernEcho('frame');
    root.add(modern);
    timeline({ param, add }, modern, { x: 4.6 });
    root.add(eraPins('9th century', 'NOW', 4.6));

    animate(root, (dt, t) => {
      thrust.children.forEach((c) => { if (c.material) c.material.opacity = 0.7 + Math.sin(t * 2.4) * 0.2; });
    });

    return root;
  }
};

/* =========================================================== 110 ORNITHOPTER */
const Ornithopter = {
  id: 'heritage-110-ibn-firnas',
  palette: 'gallery',
  zoom: 0.94,
  build({ add, param }) {
    const root = new THREE.Group();
    root.add(plinth("ABBAS IBN FIRNAS'S FLYING MACHINE", 'Córdoba · 9th century · silk, eagle feathers, a hill — and a missing tail', 7.0, 3.2));

    /* launch hill */
    const hill = new THREE.Group();
    const mound = new THREE.Mesh(new THREE.ConeGeometry(2.3, 1.1, 8), mat(0x9c9a7e, { roughness: 1, flat: true }));
    mound.position.set(-2.0, 0.55, 0);
    hill.add(mound);
    hill.add(box(2.2, 0.12, 1.4, H.stone, -2.0, 1.12, 0, { roughness: 0.95 }));
    part(hill, 'hill', 'Jabal al-arus · the launch hill', 'A crowd gathered at the Mountain of the Bride outside Córdoba. Height above the ground buys time and airspeed before the first stroke.');
    root.add(hill);

    const flyer = new THREE.Group();
    flyer.position.set(-0.7, 2.35, 0);
    root.add(flyer);

    /* pilot & harness */
    const pilot = new THREE.Group();
    pilot.add(cyl(0.17, 0.24, 0.85, H.lapis, 0, 0, 0, { roughness: 0.9 }));
    pilot.add(sph(0.19, H.parchment, 0, 0.58, 0));
    pilot.add(cone(0.22, 0.28, H.silk, 0, 0.82, 0, { segments: 12 }));
    [-1, 1].forEach((s) => pilot.add(cyl(0.05, 0.05, 0.5, H.parchment, s * 0.2, 0.05, 0, { rotation: [0, 0, s * 1.1] })));
    part(pilot, 'pilot', 'The pilot, nearly seventy', 'Accounts say he explained with a piece of paper how he planned to guide the wings up and down, then ascend like the birds.');
    flyer.add(pilot);

    const harness = new THREE.Group();
    harness.add(box(0.6, 0.08, 0.4, H.woodDark, 0, 0.2, 0, { roughness: 0.95 }));
    [-1, 1].forEach((s) => harness.add(box(0.06, 0.7, 0.06, H.wood, s * 0.28, 0.35, 0, { rotation: [0, 0, s * 0.35] })));
    part(harness, 'harness', 'Frame & arm harness', 'The wings were fitted to his arms: an ornithopter, not a fixed wing. Flapping promises both lift and thrust — at a power-to-weight cost a body cannot pay.');
    flyer.add(harness);

    /* wings: silk panels with feather rows */
    const wings = new THREE.Group();
    const wingGroups = [];
    [-1, 1].forEach((s) => {
      const wg = new THREE.Group();
      const panel = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.05, 0.95), mat(H.silk, { roughness: 0.95, side: THREE.DoubleSide }));
      panel.position.set(s * 1.25, 0, 0);
      wg.add(panel);
      wg.add(box(2.3, 0.07, 0.07, H.woodDark, s * 1.25, 0.02, -0.45));
      for (let i = 0; i < 7; i++) {
        const f = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.03, 0.42), mat(i % 2 ? H.parchmentDeep : H.ivory, { roughness: 1 }));
        f.position.set(s * (0.4 + i * 0.3), -0.02, 0.5 + (i % 2) * 0.12);
        f.rotation.z = s * 0.12;
        wg.add(f);
      }
      wg.position.set(s * 0.28, 0.3, 0);
      wings.add(wg);
      wingGroups.push({ g: wg, s });
    });
    part(wings, 'wings', 'Silk & eagle-feather wings', 'Large wings made of silk covered with eagle feathers, tightened with fine stripes of silk — the machine described by medieval eyewitnesses.');
    flyer.add(wings);

    /* the tail he discovered he needed */
    const tail = new THREE.Group();
    tail.add(box(0.85, 0.05, 0.55, H.patina, 0, 0, -1.25, { roughness: 0.9 }));
    tail.add(box(0.06, 0.5, 0.06, H.patina, 0, 0.22, -1.1));
    tail.add(box(0.7, 0.06, 0.06, H.woodDark, 0, 0, -1.0));
    tail.add(label('THE MISSING TAIL', 0, 0.9, -1.4, { size: 22, bold: true }));
    tail.visible = false;
    part(tail, 'tail', 'The tail (added after the crash)', 'Birds alight on their tails. He realised this after the hard landing — and noted all modern aeroplanes land on their rear wheels first.');
    flyer.add(tail);

    /* airflow */
    const air = new THREE.Group();
    for (let i = -1; i <= 1; i++) {
      air.add(stream([[-4.2, 2.0 + i * 0.35, 0.8], [-2.2, 2.2 + i * 0.35, 0.8], [0.2, 2.35 + i * 0.35, 0.8], [2.4, 2.1 + i * 0.35, 0.8]], H.waterLight, { count: 9, size: 0.045, speed: 0.28, glow: 0.9 }));
    }
    part(air, 'air', 'Airflow over the wings', 'Lift and control are separate problems. Staying airborne for ten minutes did not solve arriving safely.');
    root.add(air);
    root.add(label('WINGS GIVE LIFT · A TAIL GIVES THE LANDING', -0.7, 3.7, 0, { size: 22, bold: true }));

    let motion = 0.55;
    param('motion', (v) => {
      motion = v;
      air.children.forEach((f) => f.userData.setSpeed?.(0.08 + v * 0.6));
    });
    param('cutaway', (v) => {
      tail.visible = v > 0.18;
      flyer.position.y = 2.35 + v * 0.35;
      wingGroups.forEach(({ g, s }) => { g.position.z = v * 0.45; });
    });
    const modern = modernEcho('aircraft');
    root.add(modern);
    timeline({ param, add }, modern, { x: 5.0 });
    root.add(eraPins('9th century', 'NOW', 5.0));

    animate(root, (dt, t) => {
      const w = 0.6 + motion * 3.4;
      const flap = Math.sin(t * w) * (0.15 + motion * 0.42);
      wingGroups.forEach(({ g, s }) => { g.rotation.z = s * flap; });
      flyer.position.y = 2.35 + Math.sin(t * w) * 0.08;
    });

    return root;
  }
};

/* =========================================================== 111 SURGICAL TRAY */
const SurgicalTray = {
  id: 'heritage-111-instruments',
  palette: 'gallery',
  zoom: 0.95,
  build({ add, param }) {
    const root = new THREE.Group();
    root.add(plinth('INSTRUMENTS OF PERFECTION', 'Al-Zahrawi · Córdoba · 10th century · 200+ drawn tools', 6.4, 3.2));

    /* an illustrated manuscript folio behind the tray */
    function folioTexture() {
      const c = document.createElement('canvas');
      c.width = 512; c.height = 640;
      const x = c.getContext('2d');
      x.fillStyle = '#efe3c2'; x.fillRect(0, 0, 512, 640);
      x.strokeStyle = 'rgba(37,50,43,0.35)'; x.lineWidth = 3;
      x.strokeRect(34, 34, 444, 572);
      x.fillStyle = '#25322b'; x.font = 'bold 26px "DM Sans", sans-serif';
      x.fillText('KITAB AL-TASRIF', 70, 88);
      x.strokeStyle = '#8b6a2e'; x.lineWidth = 4;
      for (let i = 0; i < 6; i++) {
        const y = 150 + i * 75;
        x.beginPath(); x.moveTo(80, y); x.lineTo(220 + (i % 3) * 90, y); x.stroke();
        x.beginPath(); x.moveTo(80, y - 12); x.lineTo(80, y + 12); x.stroke();
        x.beginPath(); x.arc(240 + (i % 3) * 90, y, 12, 0, Math.PI * 2); x.stroke();
      }
      x.fillStyle = '#7d4a2b'; x.font = '20px "DM Sans", sans-serif';
      x.fillText('cut · grip · seal · access', 70, 590);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    }
    const folio = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.5), new THREE.MeshBasicMaterial({ map: folioTexture(), side: THREE.DoubleSide }));
    folio.position.set(-2.7, 1.65, -0.6);
    folio.rotation.y = 0.18;
    const manuscript = group(folio);
    part(manuscript, 'manuscript', 'Illustrated catalogue', 'A drawing with a name and an indication is a specification: another city can make the same tool and teach the same procedure.');
    root.add(manuscript);

    const tray = new THREE.Group();
    tray.position.set(0.2, 0.55, 0);
    root.add(tray);
    tray.add(box(3.5, 0.12, 2.1, H.marble, 0, 0, 0, { roughness: 0.6, metalness: 0.2 }));
    [-1, 1].forEach((s) => tray.add(box(3.5, 0.14, 0.08, H.steel, 0, 0.1, s * 1.02, { metalness: 0.6 })));
    [-1, 1].forEach((s) => tray.add(box(0.08, 0.14, 2.1, H.steel, s * 1.74, 0.1, 0, { metalness: 0.6 })));
    part(tray, 'tray', 'Procedure tray', 'Tools are grouped by what they do, so the set can be checked before and after an operation. Cataloguing is a safety control.');

    const steelMat = metal(0xcfd6d3, { metalness: 0.85, roughness: 0.22 });
    const brassHandle = metal(H.copper, { metalness: 0.7, roughness: 0.35 });
    const instruments = new THREE.Group();
    tray.add(instruments);

    const mk = (id, title, text, z, build) => {
      const g = build();
      g.position.set(0, 0.17, z);
      g.userData.baseZ = z;
      part(g, id, title, text);
      instruments.add(g);
      return g;
    };

    mk('scalpel', 'Scalpel / lancet', 'A keen edge and a controlled grip: incision and drainage, the most basic surgical interface.', -0.75,
      () => group(
        box(1.35, 0.05, 0.09, brassHandle, -0.2, 0, 0),
        cone(0.09, 0.5, steelMat, 0.75, 0, 0, { rotation: undefined })
      ));
    instruments.children[0].children[1].rotation.z = -Math.PI / 2;

    mk('forceps', 'Forceps', 'Two spring arms with a serrated bite: grip without slipping, release without a latch.', -0.38,
      () => group(
        box(1.25, 0.04, 0.05, steelMat, 0, 0.06, 0, { rotation: [0, 0, 0.06] }),
        box(1.25, 0.04, 0.05, steelMat, 0, -0.06, 0, { rotation: [0, 0, -0.06] }),
        box(0.16, 0.2, 0.14, steelMat, -0.62, 0, 0)
      ));

    mk('cautery', 'Cautery iron', 'Heat seals bleeding. A wooden handle keeps the surgeon\'s hand away from the hot tip.', 0.0,
      () => group(
        cyl(0.07, 0.09, 1.1, H.wood, -0.25, 0, 0, { rotation: [0, 0, Math.PI / 2], roughness: 0.95 }),
        cyl(0.05, 0.05, 0.6, steelMat, 0.55, 0, 0, { rotation: [0, 0, Math.PI / 2], metalness: 0.8 }),
        sph(0.1, H.flame, 0.88, 0, 0, { emissive: 0xff8a3c, emissiveIntensity: 0.7 })
      ));

    mk('hook', 'Hook & bone saw', 'Retract without tearing; cut bone with a fine toothed edge. Shape follows tissue and motion.', 0.38,
      () => group(
        cyl(0.05, 0.05, 1.2, brassHandle, 0, 0, 0, { rotation: [0, 0, Math.PI / 2] }),
        tube([[0.6, 0, 0], [0.78, 0.12, 0], [0.74, 0.28, 0]], 0.035, steelMat, { segments: 14 }),
        box(0.8, 0.16, 0.04, steelMat, -0.1, 0, 0.16, { metalness: 0.8 })
      ));

    mk('catheter', 'Catheter / cannula', 'Smooth and hollow: reach, drain and irrigate without trauma. A tube is often the gentlest tool.', 0.75,
      () => group(
        tube([[-0.8, 0, 0], [-0.2, 0.04, 0], [0.45, 0, 0], [0.85, 0.1, 0]], 0.045, H.brass, { segments: 40, metalness: 0.7 }),
        sph(0.08, H.gold, -0.8, 0, 0, { metalness: 0.7 })
      ));

    root.add(label('CUT · GRIP · SEAL · ACCESS', 0.2, 1.45, -1.0, { size: 22, bold: true }));

    let motion = 0.55;
    param('motion', (v) => { motion = v; });
    param('cutaway', (v) => {
      instruments.children.forEach((g, i) => {
        g.position.y = 0.17 + v * (0.35 + i * 0.14);
        g.position.z = g.userData.baseZ + v * (i - 2) * 0.12;
      });
      manuscript.position.y = v * 0.4;
    });
    const modern = modernEcho('robot');
    root.add(modern);
    timeline({ param, add }, modern, { x: 4.5 });
    root.add(eraPins('10th century', 'NOW', 4.5));

    animate(root, (dt) => {
      tray.rotation.y += dt * (0.03 + motion * 0.32);
    });

    return root;
  }
};

/* =========================================================== 112 TRICK FOUNTAIN */
const TrickFountain = {
  id: 'heritage-112-trick-fountain',
  palette: 'gallery',
  zoom: 0.94,
  build({ add, param }) {
    const root = new THREE.Group();
    root.add(plinth('BANU MUSA · THE SELF-SWITCHING FOUNTAIN', 'Baghdad · c. 850 CE · Book of Ingenious Devices', 6.4, 3.2));

    const basin = new THREE.Group();
    basin.add(cyl(1.55, 1.65, 0.42, H.stone, -0.9, 0.22, 0, { segments: 32, roughness: 0.95 }));
    basin.add(cyl(1.42, 1.42, 0.03, H.water, -0.9, 0.43, 0, { segments: 32, opacity: 0.72 }));
    basin.add(torus(1.55, 0.07, H.brass, -0.9, 0.44, 0, { rotation: [Math.PI / 2, 0, 0], segments: 40, metalness: 0.7 }));
    part(basin, 'basin', 'Fountain basin', 'The visible part of the trick: two jets that alternate with no hand on a valve. The book calls such devices precursors of executive toys.');
    root.add(basin);

    const tank = new THREE.Group();
    tank.add(box(1.1, 0.65, 0.9, H.copper, -2.65, 3.0, 0, { metalness: 0.5, roughness: 0.5 }));
    tank.add(cyl(0.55, 0.55, 0.04, H.water, -2.65, 3.3, 0, { opacity: 0.7 }));
    tank.add(box(0.1, 0.9, 0.1, H.woodDark, -2.65, 2.3, 0));
    part(tank, 'tank', 'Header tank', 'A constant head supplies pressure to the pipes. The tank is the "plant" in this feedback loop.');
    root.add(tank);

    const float = new THREE.Group();
    const chamber = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.15, 20, 1, true), glass(0x8fc9d8, 0.32));
    chamber.position.set(0.85, 1.25, 0);
    float.add(chamber);
    const ball = sph(0.26, H.gold, 0.85, 0.95, 0, { metalness: 0.65 });
    float.add(ball);
    float.add(box(0.05, 1.4, 0.05, H.brassDark, 0.85, 1.3, 0, { metalness: 0.7 }));
    part(float, 'float', 'Float chamber · the memory', 'A slowly filling chamber is the system\'s state variable. Water level here decides which jet runs.');
    root.add(float);

    const valve = new THREE.Group();
    valve.add(box(0.5, 0.3, 0.4, H.brassDark, 0.85, 2.0, 0, { metalness: 0.65 }));
    const lever = box(0.9, 0.07, 0.09, H.copper, 0.85, 2.15, 0, { metalness: 0.6 });
    valve.add(lever);
    valve.add(sph(0.1, H.gold, 1.25, 2.15, 0, { metalness: 0.8 }));
    part(valve, 'valve', 'Self-switching valve', 'At the threshold the float diverts flow from jet A to jet B. Sense → decide → act → sense again is a feedback loop in brass.');
    root.add(valve);

    const pipes = new THREE.Group();
    pipes.add(tube([[-2.65, 2.7, 0], [-1.9, 2.7, 0], [0.85, 2.1, 0]], 0.075, H.copper, { segments: 40 }));
    pipes.add(tube([[0.85, 2.0, 0], [-0.1, 1.4, 0], [-1.35, 0.75, -0.45]], 0.065, H.copper, { segments: 40 }));
    pipes.add(tube([[0.85, 2.0, 0], [-0.1, 1.4, 0], [-0.45, 0.75, 0.45]], 0.065, H.copper, { segments: 40 }));
    pipes.add(tube([[0.85, 0.7, 0], [0.85, 0.5, 0], [-0.9, 0.45, 0]], 0.05, H.brassDark, { segments: 40 }));
    part(pipes, 'pipes', 'Hidden plumbing', 'The Book of Ingenious Devices hides the pipes so the behaviour looks magical. The mechanism is ordinary hydraulics, exactly obeyed.');
    root.add(pipes);

    const jetA = stream([[-1.35, 0.75, -0.45], [-1.2, 1.45, -0.45], [-1.05, 0.55, -0.3], [-0.9, 0.46, -0.2]], H.waterLight, { count: 16, size: 0.06, speed: 0.42, glow: 1.2 });
    const jetB = stream([[-0.45, 0.75, 0.45], [-0.6, 1.6, 0.45], [-0.78, 0.6, 0.3], [-0.9, 0.46, 0.2]], H.waterLight, { count: 16, size: 0.06, speed: 0.42, glow: 1.2 });
    const jets = group(jetA, jetB);
    part(jets, 'jets', 'Two alternating jets', 'One jet at a time. Switching changes the level that caused the switch, so the system oscillates — a relaxation oscillator in water.');
    root.add(jets);

    const water = stream([[-2.65, 3.28, 0], [-2.4, 2.9, 0], [-1.9, 2.7, 0], [0.85, 2.1, 0], [0.85, 1.7, 0], [0.85, 1.0, 0]], H.water, { count: 18, size: 0.05, speed: 0.22, glow: 0.9 });
    part(water, 'water', 'The water circuit', 'A header tank, a bleed into the float chamber, a valve, two jets and a drain: every part is both plumbing and logic.');
    root.add(water);
    root.add(label('SENSE → THRESHOLD → ACT', -0.9, 3.85, 0, { size: 22, bold: true }));

    let motion = 0.55;
    param('motion', (v) => {
      motion = v;
      [jetA, jetB, water].forEach((f) => f.userData.setSpeed?.(0.08 + v * 0.65));
    });
    param('cutaway', (v) => {
      chamber.material.opacity = 0.32 + v * 0.45;
      pipes.position.y = v * 0.35;
      valve.position.y = v * 0.25;
      float.position.y = v * 0.15;
    });
    const modern = modernEcho('fountain');
    root.add(modern);
    timeline({ param, add }, modern, { x: 4.6 });
    root.add(eraPins('c. 850 CE', 'NOW', 4.6));

    animate(root, (dt, t) => {
      const period = 3.6 - motion * 2.3;
      const phase = (t % period) / period;
      ball.position.y = 0.85 + phase * 0.62;
      lever.rotation.z = phase < 0.5 ? 0.22 : -0.22;
      jetA.visible = phase < 0.5;
      jetB.visible = phase >= 0.5;
    });

    return root;
  }
};

export const HERITAGE_MODELS = {
  109: PointedArch,
  110: Ornithopter,
  111: SurgicalTray,
  112: TrickFountain
};
