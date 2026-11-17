// Heritage Collection, models 101–104: clock, camera, astrolabe, windmill.
// Each factory follows the site's model contract: build({ add, pick, param })
// returns a root Group; parts are tagged with userData.pick, and the three
// standard sliders (motion / cutaway / thenNow) are registered with param().
import {
  THREE, PALETTE, mat, glowMat, lineMat, mesh, box, cyl, sph, torus, cone, plane,
  group, label, arrow, flow, dashed, tube, at, rot, clamp, lerp
} from '../core/toolkit.js';
import {
  H, metal, clay, glass, part, gear, plinth, stream, rayBundle, animate,
  modernEcho, timeline, eraPins, archRing,
  girihTexture, brocadeTexture, textured, inlaidPanel, robedFigure,
  dome, dialFace, ornamentBand, dragonPivot, atmosphere
} from './heritage-parts.js';

/* =========================================================== 101 ELEPHANT CLOCK
   v3.1 rebuild. Fidelity targets reviewed 2026-11-15:
   · Google Arts & Culture / 1001 Inventions 3D reproduction — octagonal
     pavilion, arched figurine niches, silver-and-black 24-division dial,
     domed roof, dragon pivots, brocade elephant caparison, phoenix finial.
   · Their seven-step story: sinking bowl → scribe → ball from castle →
     phoenix → dial → sultan/falcon → dragon → vase/cymbal.
   · Behance C4D prop renders: warm brass key light, dark museum backdrop.
   Part ids and the three sliders are unchanged, so story beats, quizzes,
   chips and the Then→Now slider keep working.
*/
const ElephantClock = {
  id: 'heritage-101-elephant-clock',
  palette: 'gallery',
  zoom: 0.92,
  build({ add, param }) {
    const root = new THREE.Group();
    root.add(plinth("AL-JAZARI'S ELEPHANT CLOCK", 'Diyarbakir · 1206 CE · Indian elephant, Egyptian phoenix, Chinese dragons', 5.8, 3.2));
    root.add(atmosphere(34, 5.0, 5.4));

    /* ---------------------------------------------------------- the elephant */
    const shellMat = new THREE.MeshStandardMaterial({
      color: 0x4b4640, roughness: 0.78, metalness: 0.14,
      transparent: true, opacity: 1
    });
    const elephant = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(1.02, 32, 24), shellMat);
    body.scale.set(1.32, 0.92, 0.82);
    body.position.set(0, 1.34, 0);
    body.castShadow = true;
    elephant.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.55, 28, 20), shellMat);
    head.scale.set(0.94, 0.98, 0.88);
    head.position.set(1.10, 1.32, 0);
    head.castShadow = true;
    elephant.add(head);
    /* trunk, built as a tapered tube with a curl */
    elephant.add(tube([
      [1.44, 1.28, 0], [1.68, 1.02, 0.06], [1.76, 0.68, 0.14],
      [1.68, 0.44, 0.24], [1.86, 0.38, 0.28]
    ], 0.145, 0x4b4640, { radial: 12, segments: 36, roughness: 0.8, metalness: 0.12 }));
    /* ears with a brocade lining */
    [-0.60, 0.60].forEach((z) => {
      const ear = sph(0.44, 0x4b4640, 0.88, 1.44, z, { roughness: 0.82 });
      ear.scale.set(0.24, 0.92, 0.72);
      elephant.add(ear);
      const lining = new THREE.Mesh(
        new THREE.CircleGeometry(0.36, 20),
        textured(brocadeTexture(), { metalness: 0.2, roughness: 0.8, side: THREE.DoubleSide })
      );
      lining.position.set(0.92, 1.44, z + (z > 0 ? 0.02 : -0.02));
      lining.rotation.y = z > 0 ? 0 : Math.PI;
      lining.scale.set(0.72, 1.4, 1);
      elephant.add(lining);
    });
    /* eyes */
    [-0.30, 0.30].forEach((z) => {
      elephant.add(sph(0.075, 0x171512, 1.38, 1.44, z, { roughness: 0.25 }));
      elephant.add(sph(0.025, H.ivory, 1.42, 1.47, z + 0.02));
    });
    /* gilded tusks */
    [-0.26, 0.26].forEach((z) => {
      const tusk = cone(0.075, 0.52, H.ivory, 1.42, 1.06, z, { roughness: 0.36 });
      tusk.rotation.z = Math.PI * 0.62;
      elephant.add(tusk);
    });
    /* legs, anklets, tail */
    [[-0.64, -0.52], [-0.64, 0.52], [0.64, -0.52], [0.64, 0.52]].forEach(([x, z]) => {
      elephant.add(cyl(0.19, 0.24, 1.0, 0x4b4640, x, 0.5, z, { roughness: 0.82 }));
      const band = torus(0.235, 0.026, H.brass, x, 0.22, z, { segments: 20, metalness: 0.8, roughness: 0.28 });
      band.rotation.x = Math.PI / 2;
      elephant.add(band);
      elephant.add(sph(0.055, H.gold, x, 0.13, z, { metalness: 0.82 }));
    });
    elephant.add(tube([[-1.28, 1.55, 0], [-1.52, 1.2, 0.05], [-1.46, 0.9, 0.1]], 0.055, 0x4b4640, { radial: 8 }));
    part(elephant, 'elephant', 'Indian elephant · hidden water tank',
      'The elephant body hides a tank holding a pierced copper bowl. Al-Jazari chose an Indian elephant, an Egyptian phoenix, Greek hydraulics, Chinese dragons and figures in Arabian dress — a deliberate portrait of a connected world.');
    root.add(elephant);

    /* brocade caparison: the embroidered cloth seen in the museum replica */
    const caparison = new THREE.Group();
    const cloth = textured(brocadeTexture(), { metalness: 0.24, roughness: 0.76, side: THREE.DoubleSide });
    const top = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.09, 1.72), cloth);
    top.position.set(-0.05, 2.24, 0);
    top.castShadow = true;
    caparison.add(top);
    [-0.86, 0.86].forEach((z) => {
      const drape = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.62, 0.04), cloth);
      drape.position.set(-0.05, 1.93, z);
      drape.castShadow = true;
      caparison.add(drape);
      for (let i = 0; i < 13; i++) {
        const f = cone(0.045, 0.16, H.gold, -1.13 + i * 0.18, 1.57, z, { metalness: 0.78, roughness: 0.3 });
        f.rotation.x = Math.PI;
        caparison.add(f);
      }
    });
    caparison.add(box(2.42, 0.035, 1.8, H.brass, -0.05, 2.30, 0, { metalness: 0.8, roughness: 0.28 }));
    root.add(caparison);

    /* ------------------------------------------------- the timing mechanism */
    const tank = new THREE.Group();
    const tankWall = new THREE.Mesh(
      new THREE.CylinderGeometry(0.86, 0.86, 0.92, 28, 1, true),
      glass(H.waterLight, 0.32)
    );
    tankWall.position.set(0, 1.34, 0);
    tank.add(tankWall);
    tank.add(cyl(0.84, 0.84, 0.03, H.water, 0, 1.06, 0, { opacity: 0.62, segments: 28 }));
    tank.visible = false;
    part(tank, 'tank', 'Water tank inside the elephant',
      'A float and a perforated bowl sit in a hidden tank. Everything else in the clock is driven by the slow, repeatable rate at which that bowl fills and sinks.');
    root.add(tank);

    const bowl = new THREE.Group();
    const bowlShell = new THREE.Mesh(
      new THREE.SphereGeometry(0.38, 26, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      metal(H.copper, { side: THREE.DoubleSide, roughness: 0.3 })
    );
    bowlShell.rotation.x = Math.PI;
    bowl.add(bowlShell);
    bowl.add(cyl(0.38, 0.38, 0.02, H.water, 0, 0.02, 0, { opacity: 0.7 }));
    bowl.add(sph(0.045, H.gold, 0, -0.38, 0, { metalness: 0.85 }));
    bowl.position.set(0, 1.55, 0);
    bowl.visible = false;
    part(bowl, 'bowl', 'Perforated bowl · the timer',
      'An Indian ghati: a pierced copper bowl floats in water, fills slowly and sinks. That single slow half-hour interval drives every faster motion in the clock.');
    root.add(bowl);

    const drip = stream([[0, 2.55, 0], [0, 2.12, 0], [0, 1.74, 0]], H.waterLight, { count: 9, size: 0.045, speed: 0.28 });
    drip.visible = false;
    part(drip, 'water', 'Water entering the bowl',
      'The metronome is a leak: water entering a pierced bowl at a fixed rate. Temperature, sediment and viscosity are the clock\'s enemies.');
    root.add(drip);

    /* ---------------------------------------------------------- the pavilion
       An octagonal two-tier castle with pointed-arch niches, inlaid girih
       panels, a silver-and-black dial and a lapis dome. */
    const castle = new THREE.Group();
    castle.add(box(2.5, 0.14, 1.85, H.brassDark, 0, 2.40, 0, { metalness: 0.72, roughness: 0.32 }));
    castle.add(box(2.42, 0.05, 1.78, H.brass, 0, 2.48, 0, { metalness: 0.8, roughness: 0.26 }));
    const drum = new THREE.Mesh(
      new THREE.CylinderGeometry(0.94, 0.94, 1.24, 8, 1, true),
      textured(girihTexture(), { color: H.lapis, metalness: 0.5, roughness: 0.46, side: THREE.DoubleSide })
    );
    drum.position.set(0, 3.14, 0);
    castle.add(drum);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const cx = Math.cos(a) * 0.96, cz = Math.sin(a) * 0.96;
      castle.add(cyl(0.062, 0.075, 1.28, H.brass, cx, 3.14, cz, { metalness: 0.82, roughness: 0.26 }));
      castle.add(sph(0.075, H.gold, cx, 3.82, cz, { metalness: 0.85, roughness: 0.22 }));
    }
    castle.add(ornamentBand(0.98, 2.54, 16));
    castle.add(ornamentBand(0.98, 3.76, 16));
    /* pointed-arch niche frames on the four diagonal faces */
    [Math.PI / 4, 3 * Math.PI / 4, 5 * Math.PI / 4, 7 * Math.PI / 4].forEach((a) => {
      const arc = archRing(0.62, 0.72, 0.09, 0.06, H.brass);
      arc.position.set(Math.cos(a) * 0.71, 2.62, Math.sin(a) * 0.71);
      arc.rotation.y = -a + Math.PI / 2;
      castle.add(arc);
    });
    /* 30 stored balls: a mechanical programme held as physical objects */
    const balls = new THREE.Group();
    for (let i = 0; i < 30; i++) {
      const col = i % 6, row = Math.floor(i / 6);
      balls.add(sph(0.068, H.gold, -0.5 + col * 0.2, 2.66 + row * 0.12, -0.2 + (row % 2) * 0.16,
        { metalness: 0.86, roughness: 0.2, emissive: 0x3a2c10, emissiveIntensity: 0.18 }));
    }
    castle.add(balls);
    /* upper tier + cornice */
    castle.add(box(1.9, 0.11, 1.5, H.brass, 0, 3.86, 0, { metalness: 0.8, roughness: 0.26 }));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const cx = Math.cos(a) * 0.66, cz = Math.sin(a) * 0.66;
      castle.add(cyl(0.05, 0.06, 0.62, H.brass, cx, 4.22, cz, { metalness: 0.82, roughness: 0.26 }));
      const arc = archRing(0.34, 0.46, 0.055, 0.05, H.brass);
      arc.position.set(cx, 3.94, cz);
      arc.rotation.y = -a + Math.PI / 2;
      castle.add(arc);
    }
    part(castle, 'castle', 'Castle · 30 stored balls',
      'Thirty balls wait inside the castle. The sinking bowl releases one every half hour — a mechanical programme held as physical objects, eight centuries before punched cards.');
    root.add(castle);

    /* the dome: separate part so cutaway can lift it off */
    const roof = dome(0.78, 0.6, H.lapis);
    roof.position.set(0, 4.52, 0);
    root.add(roof);
    root.add(ornamentBand(0.8, 4.53, 12));

    /* ------------------------------------------------------------- the dial */
    const dial = dialFace(0.56);
    dial.position.set(0, 3.16, 1.02);
    part(dial, 'dial', 'Silver-and-black dial · hours since sunrise',
      'A falling ball strikes a fan that rotates this silver-and-black dial to show the hours since sunrise. The scribe and his pen mark the minutes past the hour.');
    root.add(dial);

    /* ------------------------------------------- robed automaton figures */
    const scribe = robedFigure(H.lapis);
    scribe.position.set(-0.66, 2.55, 1.02);
    scribe.scale.setScalar(0.86);
    scribe.add(box(0.03, 0.34, 0.03, H.ink, 0.17, 0.34, 0.09, { rotation: [0, 0, -0.4] }));
    part(scribe, 'scribe', 'The scribe (minute hand)',
      'Acting as the minute hand, the scribe turns during the half hour; his pen marks the passing time, then resets. A display driven by a sequence, not a gear train.');
    root.add(scribe);

    const sultan = robedFigure(H.patina);
    sultan.position.set(0.60, 2.55, 1.02);
    sultan.scale.setScalar(0.86);
    part(sultan, 'sultan', 'The sultan & his falcon',
      'At the half hour the sultan moves his arms to reveal a falcon; the ball then rolls out of the falcon\'s beak and into the mouth of the dragon below.');
    root.add(sultan);

    const mahout = robedFigure(H.copperDark);
    mahout.position.set(1.30, 2.40, 0.72);
    mahout.scale.setScalar(0.8);
    const mallet = box(0.045, 0.36, 0.045, H.woodDark, 0.24, 0.28, 0, { rotation: [0, 0, -0.35] });
    mahout.add(mallet);
    part(mahout, 'mahout', 'Mahout · cymbal striker',
      'When the ball finally drops into the vase behind him, the elephant driver\'s mallet strikes a cymbal to sound the half hour and the whole cycle starts again.');
    root.add(mahout);
    const cymbal = cyl(0.20, 0.20, 0.025, H.gold, 1.62, 2.52, 0.72, { metalness: 0.86, roughness: 0.22 });
    cymbal.rotation.z = Math.PI / 2;
    root.add(cymbal);

    /* ------------------------------------------------------ falcon & dragons */
    const falcon = new THREE.Group();
    falcon.add(sph(0.19, H.brass, 0, 0, 0, { metalness: 0.78, roughness: 0.26 }));
    const beak = cone(0.085, 0.26, H.copper, 0, -0.02, 0.24, { metalness: 0.6 });
    beak.rotation.x = Math.PI / 2;
    falcon.add(beak);
    [-1, 1].forEach((s) => {
      const w = box(0.42, 0.045, 0.2, H.gold, s * 0.30, 0.06, -0.04, { rotation: [0, 0, s * 0.3], metalness: 0.75 });
      falcon.add(w);
    });
    falcon.position.set(0.66, 3.68, 1.02);
    part(falcon, 'falcon', 'Falcon · ball release',
      'The ball released in the castle travels into the back of the falcon\'s head and out of its beak — the first step of the chain.');
    root.add(falcon);

    const dragons = new THREE.Group();
    [-1, 1].forEach((s) => {
      const d = dragonPivot(s);
      d.position.set(0, 2.62, 0);
      dragons.add(d);
    });
    part(dragons, 'dragons', 'Chinese dragons · the pivot',
      'The dragon catches the ball and descends on its pivot; its weight draws the water bowl back up and resets the timer for the next half hour.');
    root.add(dragons);

    /* -------------------------------------------------- phoenix & ball race */
    const phoenix = new THREE.Group();
    phoenix.add(sph(0.19, H.flame, 0, 0, 0, { emissive: 0xff8a3c, emissiveIntensity: 0.5 }));
    [-1, 1].forEach((s) => {
      phoenix.add(box(0.5, 0.045, 0.2, H.gold, s * 0.34, 0.08, 0, { rotation: [0, 0, s * 0.36], metalness: 0.75 }));
      phoenix.add(cone(0.04, 0.22, H.flame, s * 0.14, 0.30, 0, { rotation: [0, 0, s * 0.4] }));
    });
    phoenix.add(cone(0.08, 0.3, H.flame, 0, 0.3, 0));
    phoenix.position.set(0, 5.48, 0);
    part(phoenix, 'phoenix', 'Egyptian phoenix',
      'At every half hour the phoenix sounds and turns as the ball leaves the castle — one of the cultural symbols al-Jazari assembled on a single clock.');
    root.add(phoenix);

    const vase = new THREE.Group();
    vase.add(cyl(0.16, 0.11, 0.34, H.copper, 0, 0.17, 0, { metalness: 0.7, roughness: 0.32 }));
    vase.add(torus(0.16, 0.025, H.gold, 0, 0.34, 0, { rotation: [Math.PI / 2, 0, 0], metalness: 0.82 }));
    vase.position.set(1.30, 2.42, 1.02);
    part(vase, 'vase', 'Vase · the reset trigger',
      'The ball finally drops into a vase that triggers the mahout\'s mallet and tilts the vessel, starting the whole thirty-ball programme again.');
    root.add(vase);

    const ballPath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.10, 3.42, 1.06), new THREE.Vector3(0.66, 3.68, 1.02),
      new THREE.Vector3(1.02, 3.30, 0.94), new THREE.Vector3(1.12, 2.92, 0.62),
      new THREE.Vector3(1.30, 2.76, 1.02), new THREE.Vector3(0.10, 3.42, 1.06)
    ]);
    root.add(tube(ballPath.getPoints(64), 0.016, H.gold, { opacity: 0.3, segments: 90 }));
    const ballMat = textured(null, {
      color: H.gold, metalness: 0.88, roughness: 0.18,
      emissive: 0xe9c46a, emissiveIntensity: 0.34
    });
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.085, 24, 18), ballMat);
    ball.castShadow = true;
    root.add(ball);

    /* ropes from the sinking bowl up to the scribe, visible on cutaway */
    const ropes = group(
      tube([[0, 1.62, 0], [-0.4, 2.2, 0], [-0.6, 2.6, 0.6]], 0.012, H.woodDark, { segments: 24 }),
      tube([[0, 1.62, 0], [0.4, 2.2, 0], [0.62, 2.6, 0.6]], 0.012, H.woodDark, { segments: 24 })
    );
    ropes.visible = false;
    root.add(ropes);

    /* ------------------------------------------------------- the controls */
    let motion = 0.55;
    param('motion', (v) => {
      motion = v;
      drip.userData.setSpeed?.(0.10 + v * 0.5);
    });
    param('cutaway', (v) => {
      shellMat.opacity = 1 - v * 0.80;
      shellMat.transparent = v > 0.01;
      shellMat.needsUpdate = true;
      tank.visible = v > 0.10;
      bowl.visible = v > 0.10;
      drip.visible = v > 0.10;
      ropes.visible = v > 0.16;
      roof.position.y = 4.52 + v * 1.15;
      balls.position.y = v * 0.42;
      caparison.position.y = v * 0.10;
      drum.scale.setScalar(1 + v * 0.06);
    });
    const modern = modernEcho('clock');
    modern.position.y = 0.1;
    root.add(modern);
    timeline({ param, add }, modern, { x: 4.3 });
    root.add(eraPins('c. 1206 CE', 'NOW', 4.3));
    root.add(label('HALF-HOUR SEQUENCE', -3.2, 4.3, 0, { size: 21, bold: true }));

    animate(root, (dt, t) => {
      const u = (t * (0.06 + motion * 0.28)) % 1;
      ball.position.copy(ballPath.getPointAt(u));
      dial.userData.hand.rotation.z = -u * Math.PI * 2;
      scribe.rotation.y = Math.sin(u * Math.PI * 2) * 0.5;
      sultan.userData.arms.rotation.y = Math.sin(u * Math.PI * 2) * 0.4;
      phoenix.rotation.y = u * Math.PI * 2;
      phoenix.position.y = 5.48 + Math.sin(u * Math.PI * 4) * 0.07;
      dragons.position.y = -Math.max(0, Math.sin(u * Math.PI * 2)) * 0.26;
      mallet.rotation.z = -0.35 + Math.max(0, Math.sin((u - 0.7) * Math.PI * 2)) * 0.8;
      bowl.position.y = 1.55 - ((t * 0.05) % 1) * 0.22;
      ballMat.emissiveIntensity = 0.28 + Math.sin(t * 5) * 0.12;
    });

    return root;
  }
};

/* =========================================================== 102 CAMERA OBSCURA */
const CameraObscura = {
  id: 'heritage-102-camera-obscura',
  palette: 'night',
  zoom: 0.98,
  ground: false,
  build({ add, param }) {
    const root = new THREE.Group();
    root.add(plinth('BOOK OF OPTICS · IBN AL-HAITHAM', 'c. 1020 CE · a dark room and one small aperture', 6.4, 3.2));

    /* --- a translucent chamber whose walls fade on cutaway --- */
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x5e5344, roughness: 0.9, transparent: true, opacity: 1, side: THREE.DoubleSide });
    const chamber = new THREE.Group();
    const W = 2.2, Hh = 1.9, D = 2.6, x0 = -0.9;
    const mk = (w, h, d, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
      m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m;
    };
    chamber.add(mk(W, 0.06, D, x0, 0.03, 0));                 // floor
    chamber.add(mk(W, 0.06, D, x0, Hh, 0));                  // roof
    chamber.add(mk(0.06, Hh, D, x0 - W / 2, Hh / 2, 0));      // left wall
    chamber.add(mk(W, 0.08, 0.06, x0, Hh / 2, D / 2));       // back wall (behind screen)
    chamber.add(mk(W, Hh, 0.06, x0, Hh / 2, -D / 2));        // front, replaced by shutters below
    chamber.children[chamber.children.length - 1].visible = false;
    part(chamber, 'chamber', 'The dark chamber', 'A sealed room with one opening. Darkness is the instrument: it removes every light path except the one you want to study.');
    root.add(chamber);

    /* --- four shutters leave a square aperture whose size is the slider --- */
    const shutters = new THREE.Group();
    const shMat = mat(H.woodDark, { roughness: 0.95 });
    const sh = [0, 1, 2, 3].map(() => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.08), shMat);
      shutters.add(m); return m;
    });
    shutters.position.set(x0, Hh / 2, -D / 2);
    root.add(shutters);
    const aperture = new THREE.Group();
    aperture.add(torus(0.13, 0.018, H.gold, 0, 0, 0, { rotation: [0, 0, 0], metalness: 0.7 }));
    aperture.position.set(x0, Hh / 2, -D / 2 - 0.05);
    part(aperture, 'aperture', 'The pinhole / aperture', 'Make it smaller and the image sharpens but dims; make it bigger and it brightens but blurs. The first documented aperture trade-off.');
    root.add(aperture);
    const setAperture = (a) => {
      const half = a / 2;
      const topH = Hh / 2 - half, sideW = W / 2 - half;
      sh[0].scale.set(W, topH, 1); sh[0].position.set(0, half + topH / 2, 0);
      sh[1].scale.set(W, topH, 1); sh[1].position.set(0, -half - topH / 2, 0);
      sh[2].scale.set(sideW, a, 1); sh[2].position.set(-half - sideW / 2, 0, 0);
      sh[3].scale.set(sideW, a, 1); sh[3].position.set(half + sideW / 2, 0, 0);
      aperture.scale.setScalar(0.35 + a * 0.9);
    };
    setAperture(0.26);

    /* --- the illuminated object outside --- */
    const object = new THREE.Group();
    object.add(box(1.0, 0.8, 0.6, H.parchment, 0, 0.42, 0, { roughness: 0.9, emissive: 0xf0c07a, emissiveIntensity: 0.25 }));
    object.add(cone(0.72, 0.7, H.patina, 0, 1.16, 0));
    object.add(sph(0.16, H.gold, 0.75, 1.5, 0.4, { emissive: 0xffcf9a, emissiveIntensity: 1.4 }));
    object.position.set(-3.4, 0.05, 0);
    root.add(object);
    root.add(sph(0.1, 0xffe7bd, -3.4, 1.9, 0.8, { emissive: 0xffcf9a, emissiveIntensity: 2 }));
    part(object, 'object', 'The illuminated object', 'Light issues in every direction from any illuminated body — the claim at the centre of the Book of Optics.');

    /* --- rays crossing at the aperture --- */
    const rays = rayBundle([
      [[-3.4, 1.5, 0.2], [x0, Hh / 2, -D / 2]],
      [[x0, Hh / 2, -D / 2], [x0, 0.55, D / 2 - 0.06]],
      [[-3.4, 0.5, -0.2], [x0, Hh / 2, -D / 2]],
      [[x0, Hh / 2, -D / 2], [x0, 1.4, D / 2 - 0.06]],
      [[-2.9, 1.16, 0], [x0, Hh / 2, -D / 2]],
      [[x0, Hh / 2, -D / 2], [x0, 0.95, D / 2 - 0.06]]
    ], 0xffd08a, 0.5);
    part(rays, 'rays', 'Straight-line light rays', 'The rays cross at the hole: light from the top of the object lands at the bottom of the screen. Inversion is geometry, not a property of the object.');
    root.add(rays);

    /* --- inverted painted image on the screen --- */
    function screenTexture() {
      const c = document.createElement('canvas');
      c.width = 512; c.height = 512;
      const x = c.getContext('2d');
      x.fillStyle = 'rgba(20,26,24,0.0)'; x.fillRect(0, 0, 512, 512);
      x.fillStyle = '#f4d9a4'; x.fillRect(186, 150, 140, 150);
      x.fillStyle = '#4f8f86';
      x.beginPath(); x.moveTo(120, 300); x.lineTo(256, 420); x.lineTo(392, 300); x.closePath(); x.fill();
      x.fillStyle = '#ffcf9a'; x.beginPath(); x.arc(360, 100, 34, 0, Math.PI * 2); x.fill();
      return new THREE.CanvasTexture(c);
    }
    const tex = screenTexture();
    tex.colorSpace = THREE.SRGBColorSpace;
    const imageMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false });
    const ghostMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, color: 0xffd8a0 });
    const screen = new THREE.Group();
    const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 1.55), imageMat);
    screenPlane.rotation.y = Math.PI;
    screenPlane.position.set(x0, Hh / 2, D / 2 - 0.08);
    const ghostPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 1.55), ghostMat);
    ghostPlane.rotation.y = Math.PI;
    ghostPlane.position.set(x0 + 0.07, Hh / 2 + 0.05, D / 2 - 0.1);
    screen.add(screenPlane, ghostPlane);
    part(screen, 'screen', 'The projection screen', 'An inverted, reversed image of the world outside. Replace parchment with film or a CMOS array and the chamber becomes a camera.');
    root.add(screen);

    const eye = new THREE.Group();
    eye.add(sph(0.2, H.parchment, 0, 0, 0));
    eye.add(sph(0.09, H.ink, 0, 0, 0.17));
    eye.position.set(-2.0, 2.25, 1.3);
    part(eye, 'eye', 'The observer / the eye', 'Ibn al-Haitham overturned the emission theory: the eye receives light rather than sending out rays.');
    root.add(eye);
    root.add(label('VISIBLE OBJECT', -3.4, 2.1, 0, { size: 22, bold: true }));
    root.add(label('INVERTED IMAGE', x0, 2.2, D / 2 - 0.1, { size: 22, bold: true }));

    let motion = 0.55;
    param('motion', (v) => {
      motion = v;
      const a = 0.07 + v * 0.72;
      setAperture(a);
      imageMat.opacity = 0.28 + v * 0.68;
      ghostMat.opacity = Math.max(0, (v - 0.25) * 0.55);
      ghostPlane.scale.setScalar(1 + v * 0.13);
    });
    param('cutaway', (v) => {
      wallMat.opacity = 1 - v * 0.82;
      wallMat.transparent = v > 0.01;
      wallMat.needsUpdate = true;
      chamber.children[1].position.y = Hh + v * 1.15;
      rays.children.forEach((r) => { r.material.transparent = true; r.material.opacity = 0.35 + v * 0.55; });
    });
    const modern = modernEcho('camera');
    root.add(modern);
    timeline({ param, add }, modern, { x: 4.2 });
    root.add(eraPins('c. 1020 CE', 'NOW', 4.2));

    animate(root, (dt, t) => {
      const pulse = 0.9 + Math.sin(t * 2.2) * 0.1;
      imageMat.opacity = (0.28 + motion * 0.68) * pulse;
      rays.children.forEach((r, i) => { r.material.opacity = (0.42 + motion * 0.25) * (0.8 + 0.2 * Math.sin(t * 1.6 + i)); });
    });

    return root;
  }
};

/* =========================================================== 103 ASTROLABE */
const Astrolabe = {
  id: 'heritage-103-astrolabe',
  palette: 'gallery',
  zoom: 0.92,
  build({ add, param }) {
    const root = new THREE.Group();
    root.add(plinth('PLANISPHERIC ASTROLABE', 'Baghdad · 9th–10th century · brass analogue computer', 4.8, 3.0));

    const instr = new THREE.Group();
    instr.position.set(-0.75, 2.15, 0);
    root.add(instr);

    /* mater: body, limb, throne */
    const mater = new THREE.Group();
    const disc = cyl(1.5, 1.5, 0.09, H.brass, 0, 0, 0, { rotation: [Math.PI / 2, 0, 0], segments: 64, metalness: 0.75, roughness: 0.3 });
    mater.add(disc);
    mater.add(torus(1.5, 0.075, H.brassDark, 0, 0, 0.02, { segments: 64, metalness: 0.7 }));
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const tick = box(0.018, i % 3 === 0 ? 0.2 : 0.1, 0.02, H.ink, Math.sin(a) * 1.38, Math.cos(a) * 1.38, 0.07);
      tick.rotation.z = -a;
      mater.add(tick);
    }
    part(mater, 'mater', 'Mater & graduated limb', 'The body carries a 360-degree scale and holds the interchangeable plates. It is the frame of the whole analogue computer.');
    instr.add(mater);

    const throne = new THREE.Group();
    throne.add(box(0.34, 0.22, 0.12, H.brassDark, 0, 1.58, 0, { metalness: 0.7 }));
    throne.add(torus(0.2, 0.045, H.brass, 0, 1.85, 0, { segments: 28, metalness: 0.8 }));
    throne.add(torus(0.12, 0.03, H.copper, 0, 2.02, 0, { segments: 20, metalness: 0.6 }));
    part(throne, 'throne', 'Throne & suspension ring', 'The astrolabe hangs from the throne so the vertical is trustworthy — essential when sighting the Sun or a star.');
    instr.add(throne);

    /* latitude plates that lift apart on cutaway */
    const plates = new THREE.Group();
    const plateData = [
      { c: H.parchmentDeep, z: 0.14, label: '24°' },
      { c: H.patina, z: 0.2, label: '32°' },
      { c: H.lapis, z: 0.26, label: '36°' }
    ];
    plateData.forEach((p, i) => {
      const g = new THREE.Group();
      g.add(cyl(1.34, 1.34, 0.025, p.c, 0, 0, 0, { rotation: [Math.PI / 2, 0, 0], segments: 48, metalness: 0.35 }));
      for (let k = 1; k <= 3; k++) g.add(torus(k * 0.31, 0.012, H.ink, 0, 0, 0.02, { segments: 48 }));
      g.add(box(0.03, 2.4, 0.02, H.ink, 0, 0, 0.03));
      g.userData.baseZ = p.z;
      g.position.z = p.z;
      g.add(label(p.label + ' N', 1.1, -1.1, 0.06, { size: 20, bg: false, color: '#25322b' }));
      plates.add(g);
    });
    part(plates, 'plates', 'Latitude plates (tympans)', 'Each plate is engraved for one latitude with horizon, altitude and azimuth circles. Change plates when you travel.');
    instr.add(plates);

    /* openwork rete: ecliptic ring + star pointers */
    const rete = new THREE.Group();
    rete.add(torus(1.22, 0.045, H.brassDark, 0, 0, 0, { segments: 56, metalness: 0.75 }));
    const ecl = torus(0.86, 0.05, H.gold, 0, 0, 0, { segments: 48, metalness: 0.7 });
    ecl.rotation.z = 0.4;
    ecl.position.set(0.3, -0.18, 0.01);
    rete.add(ecl);
    [[0.9, 0.5], [-0.7, 0.85], [-1.0, -0.35], [0.35, -0.95], [0.75, -0.6], [-0.35, 0.35]].forEach(([x, y], i) => {
      rete.add(tube([[0, 0, 0], [x * 0.6, y * 0.6, 0.01], [x, y, 0.01]], 0.028, H.brass, { segments: 12, radial: 6, metalness: 0.7 }));
      rete.add(sph(0.055, H.ivory, x, y, 0.03, { emissive: 0xfff0c0, emissiveIntensity: 0.5 }));
    });
    rete.position.z = 0.36;
    part(rete, 'rete', 'Rete · the rotating sky', 'An openwork map of the ecliptic and bright stars. Rotate it over the plate and you rotate the sky for a chosen moment.');
    instr.add(rete);

    /* rule on the front, alidade on the back */
    const rule = new THREE.Group();
    rule.add(box(2.85, 0.045, 0.035, H.copper, 0, 0, 0, { metalness: 0.6 }));
    rule.position.z = 0.45;
    part(rule, 'rule', 'Rule & pointer', 'A rotating arm reads the limb, the calendar and the trigonometric scales engraved on the back of the instrument.');
    instr.add(rule);

    const alidade = new THREE.Group();
    alidade.add(box(2.6, 0.07, 0.04, H.brassDark, 0, 0, 0, { metalness: 0.7 }));
    [1, -1].forEach((s) => alidade.add(box(0.1, 0.22, 0.04, H.brass, s * 1.1, 0, 0, { metalness: 0.7 })));
    alidade.position.z = -0.16;
    part(alidade, 'alidade', 'Alidade · sighting arm', 'On the back, a sighting arm measures the altitude of the Sun or a star; tables convert that reading into time and direction.');
    instr.add(alidade);

    root.add(label('ROTATE THE SKY →', -0.75, 4.15, 0, { size: 22, bold: true }));

    let motion = 0.55;
    param('motion', (v) => {
      motion = v;
      rete.rotation.z = v * Math.PI * 2;
      rule.rotation.z = v * Math.PI * 1.4;
      alidade.rotation.z = -v * Math.PI * 1.1;
    });
    param('cutaway', (v) => {
      plates.children.forEach((p, i) => { p.position.z = p.userData.baseZ + v * (0.28 + i * 0.3); });
      rete.position.z = 0.36 + v * 1.25;
      rule.position.z = 0.45 + v * 1.75;
      instr.position.y = 2.15 + v * 0.18;
    });
    const modern = modernEcho('gps');
    root.add(modern);
    timeline({ param, add }, modern, { x: 4.0 });
    root.add(eraPins('c. 900 CE', 'NOW', 4.0));

    animate(root, (dt) => {
      const k = 0.06 + motion * 0.65;
      rete.rotation.z += dt * k;
      rule.rotation.z += dt * k * 0.45;
    });

    return root;
  }
};

/* =========================================================== 104 SISTAN WINDMILL */
const SistanWindmill = {
  id: 'heritage-104-windmill',
  palette: 'gallery',
  zoom: 0.9,
  build({ add, param }) {
    const root = new THREE.Group();
    root.add(plinth('WINDMILL OF SISTAN', '7th century Persia · 4 vents, 8 sails, 2 millstones', 6.0, 3.4));

    const towerMat = new THREE.MeshStandardMaterial({ color: H.stone, roughness: 0.95, transparent: true, opacity: 1, side: THREE.DoubleSide });
    const tower = new THREE.Group();
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.32, 3.1, 10, 1, true), towerMat);
    shell.position.y = 1.55;
    tower.add(shell);
    tower.add(cyl(1.18, 1.18, 0.1, H.parchmentDeep, 0, 2.05, 0, { segments: 10, roughness: 0.95 }));
    const roof = cone(1.3, 0.6, H.woodDark, 0, 3.4, 0, { segments: 10 });
    tower.add(roof);
    tower.position.x = -1.1;
    part(tower, 'tower', 'Two-storey mill tower', 'Sails in the lower chamber, millstones above. The building is part of the machine: its vents shape the wind.');
    root.add(tower);

    /* four tapered vent openings + dark inner walls */
    const vents = new THREE.Group();
    const windLines = [];
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const v = box(0.5, 1.35, 0.12, H.night, Math.cos(a) * 1.24, 1.0, Math.sin(a) * 1.24, { roughness: 1 });
      v.rotation.y = -a;
      vents.add(v);
      const pts = [
        [Math.cos(a) * 3.0, 1.0, Math.sin(a) * 3.0],
        [Math.cos(a) * 1.5, 1.0, Math.sin(a) * 1.5],
        [Math.cos(a) * 0.45, 1.0, Math.sin(a) * 0.45],
        [0, 1.0, 0]
      ];
      windLines.push(stream([pts[0], pts[1], pts[2]], H.waterLight, { count: 8, size: 0.05, speed: 0.3, glow: 1.1 }));
    }
    vents.position.x = -1.1;
    part(vents, 'vents', 'Four tapered wind vents', 'Pierced through the lower chamber walls with the narrow end toward the interior, they direct wind onto the sails and increase its speed.');
    root.add(vents);
    const wind = group(...windLines);
    wind.position.x = -1.1;
    part(wind, 'wind', 'The 120-day wind', 'A steady wind from a constant direction for about one hundred and twenty days — the resource the whole design is built around.');
    root.add(wind);

    /* vertical rotor: shaft, sails, millstones */
    const rotor = new THREE.Group();
    rotor.position.set(-1.1, 0, 0);
    const shaft = cyl(0.14, 0.14, 2.5, H.wood, 0, 1.35, 0, { segments: 12, roughness: 0.95 });
    rotor.add(shaft);
    const sails = new THREE.Group();
    rotor.add(sails);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const sail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.35, 0.72), mat(H.parchment, { roughness: 0.95, side: THREE.DoubleSide }));
      sail.position.set(Math.cos(a) * 0.7, 1.0, Math.sin(a) * 0.7);
      sail.rotation.y = -a;
      sail.castShadow = true;
      sails.add(sail);
      sails.add(box(0.04, 1.38, 0.04, H.woodDark, Math.cos(a) * 0.7, 1.0, Math.sin(a) * 0.7));
    }
    part(sails, 'sails', 'Fabric-covered sails', 'Six or twelve sails of bundles of brush or palm leaves covered with fabric, fixed around a vertical shaft.');
    part(shaft, 'shaft', 'Vertical wooden shaft', 'About half a metre wide and up to four metres high, it carries torque straight up from the sails to the upper millstone.');
    root.add(rotor);

    const stones = new THREE.Group();
    stones.add(cyl(0.72, 0.72, 0.16, H.stone, 0, 2.18, 0, { segments: 24, roughness: 1 }));
    const upper = cyl(0.72, 0.72, 0.16, H.parchmentDeep, 0, 2.4, 0, { segments: 24, roughness: 1 });
    stones.add(upper);
    stones.add(cyl(0.1, 0.1, 0.42, H.woodDark, 0, 2.62, 0));
    stones.position.x = -1.1;
    part(stones, 'millstones', 'Millstones', 'The upper stone turns against the fixed lower one; grain feeds between them and flour leaves at the rim, continuously.');
    root.add(stones);

    const hopper = cone(0.32, 0.5, H.wood, -1.1, 3.0, 0, { open: true, segments: 14 });
    root.add(hopper);
    const grain = stream([[-1.1, 3.0, 0], [-1.1, 2.6, 0], [-1.1, 2.42, 0.1], [-0.55, 2.2, 0.35]], H.gold, { count: 10, size: 0.045, speed: 0.28, glow: 0.9 });
    part(grain, 'grain', 'Grain → flour', 'Wind → rotor → shaft → stone → flour: a continuous process that created new trades and, the book says, the predecessors of mechanical engineers.');
    root.add(grain);

    root.add(label('WIND →', -3.6, 1.5, 0.6, { size: 24, bold: true }));

    let motion = 0.55;
    param('motion', (v) => {
      motion = v;
      windLines.forEach((f) => f.userData.setSpeed?.(0.08 + v * 0.75));
      grain.userData.setSpeed?.(0.08 + v * 0.5);
    });
    param('cutaway', (v) => {
      towerMat.opacity = 1 - v * 0.87;
      towerMat.transparent = v > 0.01;
      towerMat.needsUpdate = true;
      roof.position.y = 3.4 + v * 1.3;
      tower.children[1].position.y = 2.05 + v * 0.7;
      vents.children.forEach((c, i) => { c.position.y = 1.0 + v * (i % 2 ? 0.5 : -0.2); });
    });
    const modern = modernEcho('turbine');
    root.add(modern);
    timeline({ param, add }, modern, { x: 4.3 });
    root.add(eraPins('7th century', 'NOW', 4.3));

    animate(root, (dt, t) => {
      rotor.rotation.y += dt * (0.2 + motion * 2.6);
      upper.rotation.y = rotor.rotation.y;
      stones.children[0].rotation.y = 0;
    });

    return root;
  }
};

export const HERITAGE_MODELS = {
  101: ElephantClock,
  102: CameraObscura,
  103: Astrolabe,
  104: SistanWindmill
};
