// Lecture 1 — Engineering and Technology in Your World
// A slowly turning "world" of the everyday, with the six system layers as
// bands you can select. Everything in this course lives inside one of them.
import { THREE, PALETTE, mat, box, cyl, sph, torus, group, label, flow, dashed } from '../core/toolkit.js';

export default {
  id: 'lec-01',
  name: 'The everyday world, as a system',
  palette: 'studio',
  build({ add, pick, param }) {
    const root = new THREE.Group();

    const globe = new THREE.Group();
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.6, 48, 36),
      mat(PALETTE.sage, { roughness: 0.9 })
    );
    sphere.castShadow = true;
    sphere.receiveShadow = true;
    sphere.userData.pick = { id: 'systems', title: 'Six systems', text: 'Structure, envelope, water, power, air and information: the six systems every lecture belongs to.' };
    globe.add(sphere);

    // latitude bands, one per system
    const bands = [
      { y: 1.05, color: PALETTE.brick, name: 'STRUCTURE' },
      { y: 0.62, color: PALETTE.skyDeep, name: 'ENVELOPE' },
      { y: 0.2, color: PALETTE.water, name: 'WATER' },
      { y: -0.22, color: PALETTE.warm, name: 'POWER' },
      { y: -0.64, color: PALETTE.cool, name: 'AIR' },
      { y: -1.06, color: PALETTE.orange, name: 'INFORMATION' }
    ];
    bands.forEach((b, i) => {
      const r = Math.sqrt(Math.max(0.02, 1.6 * 1.6 - b.y * b.y)) * 1.008;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.035, 10, 80), mat(b.color, { emissive: b.color, emissiveIntensity: 0.16 }));
      ring.rotation.x = Math.PI / 2;
      ring.position.y = b.y;
      ring.userData.pick = { id: 'band-' + i, title: b.name, text: 'One of the six systems of the everyday world. Select it in the library to read its story.' };
      globe.add(ring);
    });

    // a small house on the equator: the recurring specimen of the course
    const house = group(
      box(0.42, 0.28, 0.34, PALETTE.cream, 0, 0.18, 0),
      box(0.5, 0.06, 0.4, PALETTE.brick, 0, 0.03, 0)
    );
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.22, 4), mat(PALETTE.clay));
    roof.position.y = 0.42;
    roof.rotation.y = Math.PI / 4;
    house.add(roof);
    house.position.set(0, 1.62, 0);
    house.userData.pick = { id: 'house', title: 'The specimen', text: 'An ordinary house: the system this course returns to whenever an idea needs a body.' };
    globe.add(house);

    // orbit of tiny everyday objects
    const orbit = new THREE.Group();
    const icons = [PALETTE.orange, PALETTE.steelDark, PALETTE.warm, PALETTE.water, PALETTE.brick, PALETTE.moss];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const r = 2.55;
      const shape = i % 3 === 0 ? box(0.16, 0.16, 0.16, icons[i], Math.cos(a) * r, Math.sin(a * 1.3) * 0.3, Math.sin(a) * r)
        : i % 3 === 1 ? cyl(0.08, 0.08, 0.2, icons[i], Math.cos(a) * r, Math.sin(a * 1.3) * 0.3, Math.sin(a) * r)
        : sph(0.1, icons[i], Math.cos(a) * r, Math.sin(a * 1.3) * 0.3, Math.sin(a) * r);
      orbit.add(shape);
    }
    root.add(globe, orbit);

    let spin = 0.3;
    param('orbit', (v) => { spin = 0.06 + v * 1.2; });
    root.userData.update = (dt) => {
      globe.rotation.y += dt * spin * 0.25;
      orbit.rotation.y -= dt * spin * 0.18;
      house.rotation.y = -globe.rotation.y;
    };

    add(root);
    return root;
  }
};
