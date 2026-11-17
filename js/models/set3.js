// Models for lectures 14–19: the grid, comfort, and the sun.
import { THREE, PALETTE, mat, box, cyl, sph, torus, group, label, arrow, flow, dashed, tube, plane, clamp, lerp } from '../core/toolkit.js';

/* ------------------------------------------------ 14. transmission: step up, step down */
const L14 = {
  id: 'lec-14',
  palette: 'dusk',
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = -0.35;

    const ground = new THREE.Mesh(new THREE.BoxGeometry(16, 0.2, 6), mat(PALETTE.grass, { roughness: 1 }));
    ground.position.y = -0.1;
    root.add(ground);

    // generator hall
    const plant = group(
      box(1.6, 1.0, 1.4, PALETTE.cream, -6.6, 0.5, 0),
      cyl(0.35, 0.45, 1.8, 0xc9c4b4, -5.6, 1.0, -0.8)
    );
    root.add(plant);
    plant.userData.pick = { id: 'generator', title: 'Generator', text: 'Produces electricity at a few kilovolts — too low to send any distance.' };

    // step-up transformer bank
    const stepUp = new THREE.Group();
    [-0.4, 0.4].forEach((z) => {
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 1.2, 14), mat(PALETTE.steel, { metalness: 0.35 }));
      t.position.set(-4.4, 0.7, z);
      stepUp.add(t);
      for (let i = 0; i < 4; i++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.1, 0.62), mat(PALETTE.steelDark));
        fin.position.set(-4.4, 0.3 + i * 0.24, z);
        stepUp.add(fin);
      }
    });
    root.add(stepUp);
    stepUp.userData.pick = { id: 'stepup', title: 'Step-up transformer', text: 'Raises voltage so current falls. Losses scale with current squared — this is why the grid runs at hundreds of kilovolts.' };

    // transmission towers
    const towers = [];
    [-2.2, 0.6, 3.4, 6.2].forEach((x, i) => {
      const t = new THREE.Group();
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.09, 2.6, 8), mat(PALETTE.steelDark, { metalness: 0.4 }));
      mast.position.y = 1.3;
      const armA = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 1.6), mat(PALETTE.steelDark));
      armA.position.y = 2.1;
      const armB = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 1.2), mat(PALETTE.steelDark));
      armB.position.y = 2.45;
      t.add(mast, armA, armB);
      t.position.set(x, 0, 0);
      towers.push(t); root.add(t);
      mast.userData.pick = { id: 'tower', title: 'Transmission tower', text: 'The air is the insulator. That is why long-distance power travels in the open, on towers, at high voltage.' };
    });

    // conductors sagging between towers
    const sag = (a, b, y, dz) => {
      const pts = [];
      for (let i = 0; i <= 10; i++) {
        const u = i / 10;
        pts.push([a + (b - a) * u, y - Math.sin(u * Math.PI) * 0.18, dz]);
      }
      return pts;
    };
    [-0.7, 0, 0.7].forEach((dz) => {
      for (let i = 0; i < towers.length - 1; i++) {
        const a = towers[i].position.x, b = towers[i + 1].position.x;
        root.add(tube(sag(a, b, 2.1, dz), 0.022, PALETTE.steelDark, { segments: 24, radial: 5 }));
      }
    });
    // power flow along the corridor
    root.add(flow([[-4.2, 0.9, 0], [-2.2, 2.1, 0], [0.6, 2.1, 0], [3.4, 2.1, 0], [6.2, 2.1, 0], [7.6, 1.0, 0]], PALETTE.orange, { count: 26, size: 0.055, speed: 0.22, glow: 1.6 }));

    // step-down transformer and neighbourhood
    const stepDown = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.9, 14), mat(PALETTE.steel, { metalness: 0.35 }));
    stepDown.position.set(7.6, 0.75, 0);
    root.add(stepDown);
    stepDown.userData.pick = { id: 'stepdown', title: 'Step-down transformer', text: 'Brings the voltage down to something a socket can survive — and provides the neutral.' };

    const houses = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const h = group(
        box(0.6, 0.5, 0.5, PALETTE.cream, 8.9 + i * 0.85, 0.25, -0.5 + i * 0.7),
        box(0.7, 0.07, 0.6, PALETTE.brick, 8.9 + i * 0.85, 0.53, -0.5 + i * 0.7)
      );
      houses.add(h);
    }
    root.add(houses);
    houses.userData.pick = { id: 'houses', title: 'The last kilometre', text: 'Distribution is the part you touch: the pole, the transformer, the panel, the socket.' };

    // voltage labels as physical sprites
    root.add(label('400 V', -6.6, 1.5, 0.8, { size: 19 }));
    root.add(label('400 kV', 0.6, 3.0, 0.8, { size: 19 }));
    root.add(label('230 V', 9.2, 1.1, 0.6, { size: 19 }));

    const apply = (v) => {
      stepUp.children.forEach((c) => { c.material.emissive = new THREE.Color(0xe96b42); c.material.emissiveIntensity = 0.15 + v * 0.35; });
    };
    param('load', apply);
    apply(0.55);

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 15. feeder to socket */
const L15 = {
  id: 'lec-15',
  palette: 'studio',
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = -0.4;

    const ground = new THREE.Mesh(new THREE.BoxGeometry(12, 0.2, 7), mat(PALETTE.grass, { roughness: 1 }));
    ground.position.y = -0.1;
    root.add(ground);

    // substation with two transformers
    const sub = new THREE.Group();
    const pad = box(1.6, 0.15, 1.6, 0xbdb8a8, -4.6, 0.07, 0);
    sub.add(pad);
    [-0.35, 0.35].forEach((z) => {
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.8, 12), mat(PALETTE.steel, { metalness: 0.3 }));
      t.position.set(-4.6, 0.55, z);
      sub.add(t);
    });
    root.add(sub);
    sub.userData.pick = { id: 'substation', title: 'Substation', text: 'Where transmission becomes distribution: voltage falls and the feeder tree begins.' };

    // feeder poles in a line, then branches to houses
    const poles = [[-2.6, 0], [-0.6, 0], [1.4, 0], [3.4, 0]];
    poles.forEach(([x, z]) => {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 2.2, 8), mat(0xb8a88c));
      p.position.set(x, 1.1, z);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.9), mat(0xb8a88c));
      arm.position.set(x, 2.0, z);
      root.add(p, arm);
      p.userData.pick = { id: 'pole', title: 'Distribution pole', text: 'The last kilometre is exposed to trees, vehicles and weather — and causes most customer outages.' };
    });
    // three phase conductors
    [-0.35, 0, 0.35].forEach((dz) => {
      for (let i = 0; i < poles.length - 1; i++) {
        const a = poles[i][0], b = poles[i + 1][0];
        const pts = [];
        for (let k = 0; k <= 8; k++) {
          const u = k / 8;
          pts.push([a + (b - a) * u, 2.0 - Math.sin(u * Math.PI) * 0.12, dz]);
        }
        root.add(tube(pts, 0.018, PALETTE.steelDark, { segments: 20, radial: 5 }));
      }
    });
    root.add(flow([[-4.0, 0.8, 0], [-2.6, 2.0, 0], [1.4, 2.0, 0], [3.4, 2.0, 0]], PALETTE.orange, { count: 20, size: 0.05, speed: 0.25, glow: 1.5 }));

    // pole transformer + service drops
    const pt = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.55, 12), mat(PALETTE.steel, { metalness: 0.3 }));
    pt.position.set(1.4, 1.6, 0.42);
    root.add(pt);
    pt.userData.pick = { id: 'pole-tx', title: 'Pole transformer', text: 'Steps 11 kV down to 230 V and gives the house its neutral: the point where the grid becomes safe to touch.' };

    const houses = [];
    [[0.6, 1.9], [2.6, 2.1], [4.4, 1.6]].forEach(([x, z], i) => {
      const h = group(
        box(1.0, 0.68, 0.8, PALETTE.cream, x, 0.34, z),
        box(1.1, 0.08, 0.9, PALETTE.brick, x, 0.71, z)
      );
      root.add(h);
      houses.push(h);
      const drop = tube([[1.4, 1.6, 0.6], [x, 1.3, z + 0.3], [x, 0.8, z + 0.3]], 0.014, PALETTE.steelDark, { segments: 16, radial: 4 });
      root.add(drop);
    });
    houses[1].userData.pick = { id: 'service', title: 'Service drop and panel', text: 'Two wires plus earth, then a panel that splits supply into circuits with breakers.' };

    // one broken branch to illustrate protection
    const fuse = sph(0.09, PALETTE.hot, 2.55, 1.55, 1.75);
    root.add(fuse);
    fuse.userData.pick = { id: 'fuse', title: 'Fuse and recloser', text: 'Coordinated so a fault blows the nearest device: one house dark, not the whole street.' };

    const apply = (v) => {
      fuse.material.emissive = new THREE.Color(PALETTE.hot);
      fuse.material.emissiveIntensity = v > 0.7 ? 1.6 : 0.05;
      pt.material.emissive = new THREE.Color(0xe96b42);
      pt.material.emissiveIntensity = 0.05 + v * 0.25;
    };
    param('load', apply);
    apply(0.5);

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 16. vapour-compression loop */
const L16 = {
  id: 'lec-16',
  palette: 'studio',
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = -0.3;

    // loop path: evaporator (left) -> compressor (top) -> condenser (right) -> valve (bottom)
    const path = [
      [-2.6, 0.55, 0], [-2.6, 0.55, 0], [-1.0, 0.55, 0],
      [0.2, 1.0, 0], [0.9, 1.9, 0],
      [2.2, 1.9, 0], [2.6, 1.4, 0],
      [2.6, 0.1, 0], [2.2, -0.5, 0],
      [0.6, -0.5, 0], [-0.6, -0.2, 0],
      [-1.2, 0.25, 0], [-2.6, 0.55, 0]
    ];
    const loop = tube(path, 0.09, PALETTE.copper || 0xb8794f, { segments: 140, radial: 8 });
    root.add(loop);
    loop.userData.pick = { id: 'loop', title: 'The loop', text: 'A sealed circuit: the refrigerant changes state twice per lap and carries heat from the cold side to the warm side.' };

    // evaporator coil (cold)
    const evap = new THREE.Group();
    for (let i = 0; i < 5; i++) {
      const turn = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.05, 8, 26), mat(0x8fb8c9, { metalness: 0.4 }));
      turn.position.set(-3.2, 0.25 + i * 0.16, 0);
      turn.rotation.x = Math.PI / 2;
      evap.add(turn);
    }
    root.add(evap);
    evap.userData.pick = { id: 'evaporator', title: 'Evaporator', text: 'Low-pressure liquid boils and absorbs heat from the fridge or the room. Cold is a by-product of evaporation.' };

    // compressor
    const compressor = new THREE.Group();
    const cBody = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.9, 16), mat(0x4a5a52, { metalness: 0.4 }));
    cBody.rotation.z = 0.0;
    const cTop = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.36, 0.3, 14), mat(PALETTE.steelDark, { metalness: 0.5 }));
    cTop.position.y = 0.56;
    compressor.add(cBody, cTop);
    compressor.position.set(0.55, 2.35, 0);
    root.add(compressor);
    compressor.userData.pick = { id: 'compressor', title: 'Compressor', text: 'Raises the pressure and temperature so the refrigerant can give up its heat to the outside air. This is the only part that does work.' };

    // condenser coil (hot)
    const cond = new THREE.Group();
    for (let i = 0; i < 5; i++) {
      const turn = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.05, 8, 26), mat(PALETTE.hot, { metalness: 0.4, emissive: PALETTE.hot, emissiveIntensity: 0.25 }));
      turn.position.set(3.3, 0.25 + i * 0.16, 0);
      turn.rotation.x = Math.PI / 2;
      cond.add(turn);
    }
    root.add(cond);
    cond.userData.pick = { id: 'condenser', title: 'Condenser', text: 'The refrigerant condenses and releases the heat it absorbed — plus the compressor\'s work — to the outside.' };

    // expansion valve
    const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.3, 10), mat(PALETTE.orange));
    valve.position.set(-1.2, -0.55, 0);
    root.add(valve);
    valve.userData.pick = { id: 'valve', title: 'Expansion valve', text: 'A deliberate restriction: pressure drops, temperature falls, and the cycle can absorb heat again.' };

    // the fridge box being cooled
    const fridge = group(
      box(1.2, 1.5, 1.0, PALETTE.cream, -5.1, 0.75, 0),
      box(1.15, 0.1, 0.95, PALETTE.steel, -5.1, 1.55, 0)
    );
    root.add(fridge);
    fridge.userData.pick = { id: 'fridge', title: 'The load', text: 'A fridge is just a box with a heat pump attached. The same machine, reversed, heats a house.' };

    // heat arrows out of the condenser
    [0, 1, 2].forEach((i) => {
      root.add(arrow([3.9, 0.35 + i * 0.3, 0], [4.8, 0.35 + i * 0.3, 0], PALETTE.hot, { radius: 0.02, glow: true }));
    });
    // heat in at the evaporator
    root.add(arrow([-4.4, 0.5, 0], [-3.7, 0.5, 0], PALETTE.cool, { radius: 0.02, glow: true }));

    // refrigerant particles along the loop, coloured by state
    const rf = flow(path, PALETTE.cool, { count: 30, size: 0.06, speed: 0.14, glow: 1.4 });
    root.add(rf);

    root.add(label('refrigerant', -0.2, -1.1, 0.6, { size: 18 }));
    root.add(label('COP = heat moved ÷ work in', 0.4, 3.35, 0, { size: 19 }));

    /* lift = the temperature difference the pump has to work against. The coil
       glows harder, the refrigerant moves faster, and the COP readout falls. */
    const copLabel = label('COP 5.1', 2.55, 1.45, 0.2, { size: 22, bold: true });
    root.add(copLabel);
    const glowMat = new THREE.MeshBasicMaterial({ color: 0x5aa7c4, transparent: true, opacity: 0.0 });
    const glowRing = new THREE.Mesh(new THREE.SphereGeometry(1.0, 20, 14), glowMat);
    glowRing.position.set(0.55, 2.35, 0);
    glowRing.scale.set(0.95, 1.25, 0.95);
    root.add(glowRing);

    const apply = (v) => {
      rf.userData.setSpeed(0.06 + v * 0.5);
      cond.children.forEach((c) => { if (c.material) c.material.emissiveIntensity = 0.1 + v * 0.9; });
      compressor.scale.setScalar(1 + v * 0.28);
      glowMat.opacity = 0.05 + v * 0.22;
      const cop = 5.2 - v * 2.9;
      retext(copLabel, 'COP ' + cop.toFixed(1));
    };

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
    param('lift', apply);
    apply(0.45);

    root.userData.update = (dt) => {
      compressor.children[0].rotation.y += dt * 1.2;
    };

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 17. air handling */
const L17 = {
  id: 'lec-17',
  palette: 'studio',
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = -0.35;

    // duct run with a series of components
    const duct = (x, w, h, color, opacity = 1) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, h * 1.2), mat(color, { opacity, roughness: 0.6 }));
      m.position.set(x, h / 2 + 0.3, 0);
      return m;
    };
    const parts = [
      { x: -5.0, w: 1.0, h: 1.0, c: 0xcfd8cd, n: 'return', title: 'Return air', text: 'Stale, warm air comes back from the rooms — carrying heat and moisture the system must deal with.' },
      { x: -3.7, w: 1.3, h: 1.1, c: 0xb9c6bb, n: 'filter', title: 'Filtration', text: 'Removes particles and some pathogens. MERV and HEPA ratings set what gets through.' },
      { x: -2.2, w: 1.4, h: 1.1, c: 0xa8bdd0, n: 'coil', title: 'Cooling coil', text: 'Below the dew point, water condenses out — cooling and dehumidifying are the same operation.' },
      { x: -0.6, w: 1.0, h: 1.0, c: 0xd8c8a8, n: 'heat', title: 'Heating coil', text: 'Reheats the air to a comfortable temperature after it has been dehumidified.' },
      { x: 1.0, w: 1.2, h: 1.1, c: 0xcfd8cd, n: 'fan', title: 'Supply fan', text: 'Delivers air against duct resistance. A good system runs continuously at part load instead of cycling.' },
      { x: 2.8, w: 1.6, h: 1.0, c: 0xbfd0bf, n: 'supply', title: 'Supply duct', text: 'Distribution decides comfort: leakage and balance matter more than the equipment label.' }
    ];
    parts.forEach((p) => {
      const m = duct(p.x, p.w, p.h, p.c);
      root.add(m);
      m.userData.pick = { id: p.n, title: p.title, text: p.text };
    });

    // fan inside the fan section
    const fan = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.55, 0.18), mat(PALETTE.steelDark));
      blade.position.y = 0.28;
      const arm = new THREE.Group();
      arm.rotation.z = (i / 4) * Math.PI * 2;
      arm.add(blade);
      fan.add(arm);
    }
    fan.position.set(1.0, 0.85, 0.62);
    root.add(fan);

    // conditioned room at the end
    const room = new THREE.Group();
    const floorR = box(2.6, 0.1, 2.4, PALETTE.wood, 5.0, 0.3, 0);
    const wallB = box(2.6, 1.4, 0.08, PALETTE.cream, 5.0, 1.0, -1.2);
    const wallL = box(0.08, 1.4, 2.4, PALETTE.cream, 3.7, 1.0, 0);
    room.add(floorR, wallB, wallL);
    root.add(room);
    room.userData.pick = { id: 'room', title: 'The occupied room', text: 'Comfort is temperature, humidity, air movement and cleanliness together — not one number on a thermostat.' };

    // airflow particles
    root.add(flow([[-5.2, 0.85, 0], [-2.0, 0.85, 0], [1.2, 0.85, 0], [4.0, 0.85, 0.2], [4.6, 0.7, 0.6]], PALETTE.cool, { count: 26, size: 0.055, speed: 0.22, glow: 1.2 }));
    // condensate drip
    const drip = flow([[-2.2, 0.45, 0], [-2.2, 0.2, 0.2], [-2.0, 0.05, 0.4]], PALETTE.water, { count: 6, size: 0.04, speed: 0.35, glow: 1.0 });

    // fresh air intake with heat recovery
    const erv = box(0.8, 0.9, 0.8, PALETTE.sageDeep, -4.6, 1.6, 1.4);
    root.add(erv);
    erv.userData.pick = { id: 'erv', title: 'Heat recovery ventilator', text: 'Brings fresh air in without throwing away the heat of the outgoing air: health and efficiency at once.' };
    root.add(tube([[-4.9, 2.05, 0.9], [-4.6, 1.6, 1.4], [-4.4, 1.0, 1.2]], 0.06, PALETTE.moss, { segments: 20 }));

    const apply = (v) => {
      const temp = -4 + v * 14;
      root.add(drip);
      drip.visible = v < 0.55;
      fan.scale.setScalar(0.8 + v * 0.4);
    };
    param('setpoint', apply);
    apply(0.5);

    root.userData.update = (dt, t) => {
      fan.rotation.z += dt * 8;
    };

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 18. where the heat escapes */
const L18 = {
  id: 'lec-18',
  palette: 'night',
  build({ add, pick, param }) {
    const root = new THREE.Group();

    // house cutaway
    const houseBody = box(4.4, 2.2, 3.4, 0x9aa8a0, 0, 1.1, 0, { opacity: 0.35 });
    root.add(houseBody);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(3.2, 1.2, 4), mat(0x7d8b84, { opacity: 0.3 }));
    roof.position.y = 2.8; roof.rotation.y = Math.PI / 4;
    root.add(roof);
    const floor = box(4.6, 0.14, 3.6, 0x6f7d76, 0, 0.07, 0, { opacity: 0.6 });
    root.add(floor);

    // the warm interior glow
    const core = new THREE.Mesh(new THREE.SphereGeometry(1.1, 20, 14), mat(PALETTE.warm, { opacity: 0.22, emissive: PALETTE.warm, emissiveIntensity: 0.7 }));
    core.position.y = 1.1;
    root.add(core);
    const coreLight = new THREE.PointLight(0xffc07a, 12, 10, 2);
    coreLight.position.y = 1.2;
    root.add(coreLight);

    // leaks: attic penetrations, rim joist, ducts
    const leaks = [
      { p: [0.9, 2.35, 0.8], d: [0, 1, 0], size: 0.16 },
      { p: [-1.4, 2.4, -0.6], d: [0, 1, 0], size: 0.13 },
      { p: [2.1, 0.25, 0.4], d: [1, 0, 0], size: 0.18 },
      { p: [-2.1, 0.3, -0.5], d: [-1, 0, 0], size: 0.15 },
      { p: [0.3, 0.25, 1.7], d: [0, 0, 1], size: 0.14 },
      { p: [1.5, 0.9, -1.7], d: [0, 0, -1], size: 0.12 }
    ];
    const leakFlows = leaks.map((l) => {
      const from = l.p;
      const to = [l.p[0] + l.d[0] * 1.4, l.p[1] + l.d[1] * 1.4, l.p[2] + l.d[2] * 1.4];
      const f = flow([from, [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 + 0.15, (from[2] + to[2]) / 2], to], PALETTE.hot, { count: 8, size: 0.05 + l.size * 0.2, speed: 0.4, glow: 1.4 });
      root.add(f);
      const marker = sph(0.07, PALETTE.hot, l.p[0], l.p[1], l.p[2], { emissive: PALETTE.hot, emissiveIntensity: 1 });
      root.add(marker);
      marker.userData.detail = { title: 'An air leak', text: 'Air carries far more heat than conduction. A blower door finds these; nobody can see them.' };
      return { f, marker, base: l.size };
    });

    // insulation as a translucent shell
    const insul = new THREE.Mesh(new THREE.BoxGeometry(4.5, 2.3, 3.5), mat(PALETTE.warm, { opacity: 0.12 }));
    insul.position.y = 1.15;
    root.add(insul);

    /* four parts you can actually point at */
    houseBody.userData.pick = { id: 'envelope', title: 'The envelope', text: 'Walls, roof and floor: the surface that separates warm air from cold air. Every square metre of it is a chance to lose heat.' };
    insul.userData.pick = { id: 'insulation', title: 'Insulation', text: 'Slows conduction by trapping air in tiny cells. It cannot stop a draught, which is why air sealing is done first.' };
    core.userData.pick = { id: 'heated-space', title: 'The heated space', text: 'The only part of the house you are paying to keep warm. Drawing its boundary honestly is the first step of any heat-loss calculation.' };
    const leakGroup = new THREE.Group();
    leakFlows.forEach(({ marker }) => { root.remove(marker); leakGroup.add(marker); });
    root.add(leakGroup);
    leakGroup.userData.pick = { id: 'air-leaks', title: 'The air leaks', text: 'Each red pin is a hole the size of a fist or less: attic penetrations, rim joists, ducts. Together they can outrun all the insulation in the house.' };

    const apply = (v) => {
      leakFlows.forEach(({ f, marker }) => {
        f.visible = v > 0.15;
        f.userData.setSpeed(0.1 + v * 0.9);
        marker.material.emissiveIntensity = 0.3 + v * 1.4;
      });
      coreLight.intensity = 4 + v * 16;
      insul.material.opacity = 0.05 + (1 - v) * 0.22;
    };
    param('leak', apply);
    apply(0.5);

    // labels for the loss pathways

    add(root);
    return root;
  }
};

/* ------------------------------------------------ 19. sun path over the house */
const L19 = {
  id: 'lec-19',
  palette: 'blue',
  build({ add, pick, param }) {
    const root = new THREE.Group();
    root.rotation.y = 1.12;

    const ground = new THREE.Mesh(new THREE.BoxGeometry(8, 0.2, 6), mat(PALETTE.grass, { roughness: 1 }));
    ground.position.y = -0.1;
    root.add(ground);

    /* the house: long axis east–west, big glazing facing south (+z) */
    const house = new THREE.Group();
    const main = new THREE.Mesh(new THREE.BoxGeometry(4.0, 1.5, 2.6), mat(PALETTE.cream, { roughness: 0.92 }));
    main.position.y = 0.75;
    house.add(main);
    const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.14, 3.1), mat(PALETTE.brick, { roughness: 0.85 }));
    roofSlab.position.set(0, 1.62, 0.1);
    roofSlab.rotation.x = 0.12; // slopes down toward the south, like a real eave
    house.add(roofSlab);
    const eave = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.09, 0.8), mat(PALETTE.sand, { roughness: 0.9 }));
    eave.position.set(0, 1.52, 1.42);
    eave.rotation.x = 0.16;
    house.add(eave);
    /* the south wall is cut into piers and transoms so the glazing reads as glass */
    const glassMat = mat(0x9cc3d2, { opacity: 0.62, roughness: 0.05, metalness: 0.25 });
    const glazing = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.15, 0.05), glassMat);
    glazing.position.set(0, 0.68, 1.30);
    house.add(glazing);
    [-1.6, -0.53, 0.53, 1.6].forEach((x) => {
      const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.2, 0.12), mat(PALETTE.ink, { roughness: 0.6 }));
      mullion.position.set(x, 0.68, 1.33);
      house.add(mullion);
    });
    const head = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.09, 0.14), mat(PALETTE.ink, { roughness: 0.6 }));
    head.position.set(0, 1.27, 1.33);
    house.add(head);
    const sill = head.clone(); sill.position.y = 0.09;
    house.add(sill);
    /* interior floor and a warm back wall so the section reads as a room */
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(4.0, 1.5, 0.08), mat(0xe6ddc9, { roughness: 0.95 }));
    backWall.position.set(0, 0.75, -1.28);
    house.add(backWall);
    const massFloor = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.12, 2.2), mat(0xa89a86, { roughness: 0.96 }));
    massFloor.position.set(0, 0.08, 0.1);
    house.add(massFloor);
    root.add(house);

    main.userData.pick = { id: 'shell', title: 'The building as collector', text: 'Orientation, glazing and mass do the work a furnace would otherwise do.' };
    glazing.userData.pick = { id: 'glazing', title: 'South glazing', text: 'The aperture. Too little and there is no gain; too much and you overheat and lose heat at night.' };
    massFloor.userData.pick = { id: 'mass', title: 'Thermal mass', text: 'Stores the day\'s gain and releases it after sunset.' };
    eave.userData.pick = { id: 'eave', title: 'The overhang', text: 'Seasonal shading by geometry: it admits the low winter sun and blocks the high summer sun — for free.' };

    /* the sun, its path, and the light it casts */
    const sun = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 14), mat(0xffd9a0, { emissive: 0xffcf94, emissiveIntensity: 1.6 }));
    root.add(sun);
    const sunLight = new THREE.DirectionalLight(0xffd8a8, 2.2);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    const sc = sunLight.shadow.camera;
    sc.left = -5; sc.right = 5; sc.top = 5; sc.bottom = -5; sc.near = 0.5; sc.far = 30;
    sunLight.shadow.bias = -0.0007;
    root.add(sunLight);
    root.add(sunLight.target);


    /* a sun patch on the floor: long in winter, short in summer */
    const patch = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.0), new THREE.MeshBasicMaterial({ color: 0xffe6bb, transparent: true, opacity: 0.5, depthWrite: false }));
    patch.rotation.x = -Math.PI / 2;
    patch.position.set(0, 0.16, 0);
    root.add(patch);


    const seasonLabel = label('winter sun: low, deep into the room', 0.4, 2.6, -1.2, { size: 20 });
    root.add(seasonLabel);

    const apply = (v) => {
      const elev = lerp(0.38, 1.15, v);            // radians above the horizon
      const r = 5.0;
      const sunPos = new THREE.Vector3(-r * 0.92, Math.sin(elev) * r * 0.92, r * 0.34);
      sun.position.copy(sunPos);
      sunLight.position.copy(sunPos);
      sunLight.target.position.set(0, 0.8, 0.4);
      sunLight.target.updateMatrixWorld();
      // sunlight reaches deepest when the sun is low
      const reach = 1 - v;
      patch.scale.set(1, 0.35 + reach * 1.1, 1);
      patch.position.z = 0.2 + reach * 0.5;
      patch.material.opacity = 0.16 + reach * 0.34;
      glazing.material.emissive = new THREE.Color(0xffd9a0);
      glassMat.emissive = new THREE.Color(0xffd9a0);
      glassMat.emissiveIntensity = 0.08 + (1 - v) * 0.3;
      seasonLabel.visible = true;
      retext(seasonLabel, v < 0.5 ? 'winter sun: low, deep into the room' : 'summer sun: high, stopped by the eave');
    };
    function retext(sprite, text) {
      const c = document.createElement('canvas');
      const fs = 34;
      const ctx0 = c.getContext('2d');
      ctx0.font = `500 ${fs}px "DM Sans", system-ui, sans-serif`;
      const w = ctx0.measureText(text).width + 28;
      const h = fs * 1.6;
      c.width = w * 2; c.height = h * 2;
      const ctx = c.getContext('2d');
      ctx.scale(2, 2);
      ctx.font = `500 ${fs}px "DM Sans", system-ui, sans-serif`;
      ctx.fillStyle = 'rgba(246,245,236,0.94)';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#25322b';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 14, h / 2);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      sprite.material.map.dispose();
      sprite.material.map = t;
      sprite.material.needsUpdate = true;
      sprite.scale.set(w * 0.0062, h * 0.0062, 1);
    }

    param('season', apply);
    apply(0.2);

    add(root);
    return root;
  }
};

export const MODELS = { 14: L14, 15: L15, 16: L16, 17: L17, 18: L18, 19: L19 };
