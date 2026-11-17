// TTC Robotics — models 205–208
//   205  Controllers: the loop that makes it autonomous
//   206  Deliberative navigation: Shakey and the map
//   207  Sensorless robots and reactive behaviour
//   208  Hacking hardware: circuits, tools and kits
import {
  THREE, PALETTE, mat, glowMat, lineMat, mesh, box, cyl, sph, torus, cone,
  plane, group, label, arrow, dashed, tube, at, rot, clamp, lerp, damp
} from '../core/toolkit.js';
import {
  RC, part, tag, animate, extrusion, plate, boltRing, servo, jointHousing, link,
  gripper, setGrip, wheel, caster, cameraModule, lidar, ultrasonic, antenna,
  pcb, battery, chart, barMeter, trail, readout, marker, labFloor, safetyZone,
  polyline, axisMark, coveragePad, propeller, TAU, deg, ik2, fk2, rng
} from './rob-parts.js';

const dm = (c, o = {}) => mat(c, { metalness: 0.55, roughness: 0.42, ...o });
const rm = (c, o = {}) => mat(c, { metalness: 0.1, roughness: 0.7, ...o });

function bag(root) {
  root.userData.sim = root.userData.sim || {};
  return root.userData.sim;
}

/* =========================================================== 205 · CONTROLLER */
const Controller = {
  id: 'rob-205-controller-loop',
  palette: 'studio',
  zoom: 0.78,
  build({ param }) {
    const root = new THREE.Group();
    root.add(labFloor(3.4, 2.0, 0xdde2da));

    const state = { kp: 2.5, kd: 0.6, target: 0.6, load: 0.2 };
    const sim = { x: 0.05, v: 0, u: 0, measured: 0.05 };

    /* rail */
    const rail = new THREE.Group();
    rail.add(box(2.6, 0.04, 0.1, dm(RC.alu), 0, 0, 0.06));
    rail.add(box(2.6, 0.02, 0.14, dm(RC.steelDark), 0, 0.03, 0));
    for (let i = -5; i <= 5; i++) {
      rail.add(box(0.012, 0.02, 0.13, dm(RC.steel), i * 0.24, 0.075, 0));
      rail.add(box(0.02, 0.01, 0.02, rm(RC.orange), i * 0.24, 0.083, 0.06));
    }
    tag(root, rail, 'guide-rail', 'Guide rail and scale', 'A straight track with a millimetre scale. The rail defines the only degree of freedom, so the controller has exactly one number to get right.');

    /* cart */
    const cart = new THREE.Group();
    cart.add(box(0.28, 0.14, 0.22, dm(RC.alu), 0, 0.16, 0));
    cart.add(box(0.3, 0.02, 0.24, dm(RC.carbon), 0, 0.24, 0));
    [[-0.1, -0.08], [-0.1, 0.08], [0.1, -0.08], [0.1, 0.08]].forEach(([x, z]) => {
      const w = wheel(0.035, 0.018, { spokes: 4 });
      w.position.set(x, 0.04, z);
      w.rotation.x = Math.PI / 2;
      cart.add(w);
    });
    cart.add(cyl(0.03, 0.03, 0.06, dm(RC.brass), 0.1, 0.2, 0, { segments: 16 }));
    tag(root, cart, 'cart', 'Actuated cart', 'A mass on a rail. Everything the loop does is in service of moving this one body to a commanded position without overshooting.');

    /* controller board on the cart */
    const board = new THREE.Group();
    board.add(pcb(0.16, 0.1));
    board.position.set(-0.02, 0.26, 0);
    board.rotation.x = -Math.PI / 2;
    cart.add(board);
    tag(root, board, 'controller', 'Microcontroller', 'Reads the encoder, subtracts the setpoint, computes the command and writes it to the motor, a few hundred times a second. The whole of autonomy starts with this loop.');

    /* optical eye + lamp */
    const eye = new THREE.Group();
    eye.add(cyl(0.03, 0.03, 0.02, dm(RC.carbonDeep), 0, 0.02, 0, { segments: 16 }));
    eye.add(sph(0.022, mat(RC.glass, { metalness: 0.6, roughness: 0.2, emissive: 0x2a4a55, emissiveIntensity: 0.8 }), 0, 0.035, 0, { segments: 16 }));
    eye.position.set(0.12, 0.28, 0);
    cart.add(eye);
    tag(root, eye, 'sensor', 'Position sensor', 'An optical sensor (or an encoder) turns position into a number. Without it the cart is a projectile; with it, the cart is a robot.');

    const lamp = new THREE.Group();
    lamp.add(cyl(0.05, 0.06, 0.05, dm(RC.steelDark), 0, 0.025, 0, { segments: 18 }));
    const BULB = { near: glowMat(RC.lime, 1.5), far: glowMat(RC.amber, 1.5) };
    const bulb = sph(0.04, BULB.far, 0, 0.075, 0, { segments: 16 });
    lamp.add(bulb);
    lamp.add(cyl(0.006, 0.006, 0.7, dm(RC.steelDark), 0, 0.4, 0, { segments: 6 }));
    tag(root, lamp, 'setpoint', 'Setpoint lamp', 'The target. The controller never sees the lamp; it only sees the error between where the cart is and where the lamp says it should be.');

    /* the tadpole paddle, so the command is visible as motion */
    const paddle = new THREE.Group();
    const blade = box(0.02, 0.16, 0.2, rm(RC.orange, { roughness: 0.7 }), 0, 0.08, 0);
    paddle.add(blade);
    paddle.position.set(-0.16, 0.16, 0);
    cart.add(paddle);
    tag(root, paddle, 'paddle', 'Tail paddle', 'A visible actuator. Its beat rate is proportional to the command, so an unstable loop thrashes instead of merely looking wrong on a chart.');

    const telemetry = chart(0.9, 0.34, 80, [RC.lime, RC.orange, RC.sky]);
    telemetry.position.set(0, 0.55, -0.5);
    telemetry.rotation.x = -0.5;
    root.add(telemetry);

    const read = readout('error 0.00 m', { scale: 0.5 });
    read.position.set(0, 0.95, 0);
    root.add(read);

    param('kp', (v) => { state.kp = clamp(v, 0, 8); });
    param('kd', (v) => { state.kd = clamp(v, 0, 3); });
    param('target', (v) => { state.target = clamp(v, 0, 1); });
    param('load', (v) => { state.load = clamp(v, 0, 1); });

    animate(root, (dt, t) => {
      /* PLANT: mass on a rail with viscous drag and a constant disturbance load. */
      const dtc = Math.min(dt, 1 / 30);
      /* wind: a slow sinusoidal disturbance the loop must reject */
      const wind = Math.sin(t * 0.9) * state.load * 0.5;
      /* the position sensor is quantised and slightly noisy */
      sim.measured = damp(sim.measured, sim.x * (1 + Math.sin(t * 11.3) * 0.02), 10, dt);
      const err = state.target - sim.measured;
      const u = clamp(state.kp * err - state.kd * sim.v, -4, 4);
      sim.u = u;
      const accel = u - 1.4 * sim.v - state.load * 0.7 + wind;
      sim.v += accel * dtc;
      sim.x += sim.v * dtc;
      if (sim.x < 0) { sim.x = 0; sim.v = Math.abs(sim.v) * 0.25; }
      if (sim.x > 1) { sim.x = 1; sim.v = -Math.abs(sim.v) * 0.25; }

      const xWorld = (sim.x - 0.5) * 2.2;
      cart.position.x = xWorld;
      cart.rotation.z = -sim.v * 0.05;
      lamp.position.x = (state.target - 0.5) * 2.2;

      paddle.rotation.x = Math.sin(t * (8 + Math.abs(sim.u) * 26)) * 0.5 * clamp(Math.abs(sim.u), 0.05, 1.4);

      telemetry.userData.push([state.target * 2 - 1, sim.x * 2 - 1, clamp(sim.u / 4, -1, 1)]);
      read.userData.set('error ' + (err >= 0 ? '+' : '') + err.toFixed(2) + ' · u ' + sim.u.toFixed(2));
      bulb.material = Math.abs(err) < 0.02 ? BULB.near : BULB.far;

      const b = bag(root);
      b.error = Number(err.toFixed(3));
      b.position = Number(sim.x.toFixed(3));
      b.command = Number(u.toFixed(3));
    });

    return root;
  }
};

/* ================================================================ 206 · GRID */
const GridPlanner = {
  id: 'rob-206-grid-planner',
  palette: 'studio',
  zoom: 1.0,
  build({ param }) {
    const root = new THREE.Group();
    const COLS = 14;
    const ROWS = 10;
    const CELL = 0.24;
    const W = COLS * CELL;
    const D = ROWS * CELL;

    const state = { density: 6, clearance: 0.55, replan: 0.5 };

    /* floor + grid lines */
    const floor = new THREE.Group();
    floor.add(mesh(new THREE.PlaneGeometry(W + 0.4, D + 0.4), mat(0xe3e7df, { roughness: 0.95 }), { position: [0, 0, 0] }));
    floor.children[0].rotation.x = -Math.PI / 2;
    const pts = [];
    for (let i = 0; i <= COLS; i++) {
      const x = -W / 2 + i * CELL;
      pts.push(new THREE.Vector3(x, 0.004, -D / 2), new THREE.Vector3(x, 0.004, D / 2));
    }
    for (let j = 0; j <= ROWS; j++) {
      const z = -D / 2 + j * CELL;
      pts.push(new THREE.Vector3(-W / 2, 0.004, z), new THREE.Vector3(W / 2, 0.004, z));
    }
    floor.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), lineMat(0xa8b1a6, 0.55)));
    tag(root, floor, 'occupancy-grid', 'Occupancy grid', 'The map. Each cell is free or blocked, and the planner searches this discrete world instead of the messy one.');

    /* obstacle blocks, instanced in a fixed pseudo-random field */
    const obstacles = new THREE.Group();
    const blockGeo = new THREE.BoxGeometry(CELL * 0.86, 0.16, CELL * 0.86);
    const blockMat = dm(RC.steelDark, { roughness: 0.7 });
    const blocks = new THREE.InstancedMesh(blockGeo, blockMat, 40);
    obstacles.add(blocks);
    tag(root, obstacles, 'obstacles', 'Obstacles', 'Static blocks the robot must route around. Density is a slider because a planner that only works in an empty grid is not a planner.');

    /* expanded-search cells */
    const searched = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(CELL * 0.92, CELL * 0.92),
      new THREE.MeshBasicMaterial({ color: 0x7fa6b5, transparent: true, opacity: 0.22 }),
      140
    );
    searched.rotation.x = -Math.PI / 2;
    searched.position.y = 0.006;
    tag(root, searched, 'search', 'Expanded search', 'Every cell A* opened. The shape of this cloud is why a heuristic search is faster than a blind one: it leans toward the goal.');

    /* route + robot */
    const route = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), lineMat(RC.orange, 0.95));
    tag(root, route, 'route', 'Planned route', 'The path from the current cell to the goal. It is redrawn whenever the map changes, which is the whole of deliberative navigation.');

    const robot = new THREE.Group();
    robot.add(box(0.15, 0.06, 0.12, dm(RC.alu), 0, 0.05, 0));
    robot.add(cyl(0.02, 0.02, 0.03, glowMat(RC.lime, 1.3), 0, 0.09, 0, { segments: 12 }));
    [[-0.05, -0.05], [-0.05, 0.05], [0.05, -0.05], [0.05, 0.05]].forEach(([x, z]) => {
      const w = wheel(0.026, 0.014, { spokes: 3 });
      w.position.set(x, 0.026, z);
      w.rotation.x = Math.PI / 2;
      robot.add(w);
    });
    robot.add(cameraModule(0.05).translateY(0.1).translateZ(0.06));
    tag(root, robot, 'robot', 'Shakey-class rover', 'A small differential-drive body under a camera. Its body is unremarkable; the planning loop is the contribution.');

    const goal = new THREE.Group();
    goal.add(torus(0.07, 0.012, RC.lime, 0, 0.01, 0, { segments: 22 }));
    goal.children[0].rotation.x = -Math.PI / 2;
    goal.add(marker(RC.lime, 0.09).translateY(0.02));
    tag(root, goal, 'goal', 'Goal cell', 'The planner is asked a question: get here. The answer is a list of cells, not a trajectory.');

    const read = readout('path 0 cells', { scale: 0.46 });
    read.position.set(0, 0.62, 0);
    root.add(read);

    /* ---------------------------------------------------------------- state */
    const blocked = new Set();
    const rnd = rng(20260401);
    let path = [];
    let pathIndex = 0;
    let plannedAt = -1;
    let plans = 0;
    let planTimer = 0;
    let goalCell = { i: COLS - 2, j: ROWS - 2 };
    let robotCell = { i: 1, j: 1 };
    const robotPos = new THREE.Vector3(-W / 2 + CELL * 1.5, 0, -D / 2 + CELL * 1.5);
    let heading = 0;
    let wander = 0;
    const wanderCell = { i: 7, j: 3 };

    const key = (i, j) => i + ',' + j;
    const cellCentre = (i, j) => new THREE.Vector3(-W / 2 + CELL * (i + 0.5), 0, -D / 2 + CELL * (j + 0.5));

    function rebuildObstacles() {
      blocked.clear();
      const count = Math.round(state.density * 3.4);
      let guard = 0;
      while (blocked.size < count && guard++ < 400) {
        const i = 1 + Math.floor(rnd() * (COLS - 2));
        const j = 1 + Math.floor(rnd() * (ROWS - 2));
        if (i === 1 && j === 1) continue;
        if (i === goalCell.i && j === goalCell.j) continue;
        blocked.add(key(i, j));
      }
      const m4 = new THREE.Matrix4();
      let n = 0;
      blocked.forEach((k) => {
        const [i, j] = k.split(',').map(Number);
        const c = cellCentre(i, j);
        m4.makeTranslation(c.x, 0.08, c.z);
        blocks.setMatrixAt(n++, m4);
      });
      for (let i = n; i < 40; i++) {
        m4.makeTranslation(0, -5, 0);
        blocks.setMatrixAt(i, m4);
      }
      blocks.instanceMatrix.needsUpdate = true;
    }

    /* A* over 4-neighbours with an inflation penalty from the clearance slider */
    function plan() {
      plans += 1;
      const start = key(robotCell.i, robotCell.j);
      const goalK = key(goalCell.i, goalCell.j);
      const open = [start];
      const came = new Map();
      const g = new Map([[start, 0]]);
      const f = new Map([[start, Math.abs(robotCell.i - goalCell.i) + Math.abs(robotCell.j - goalCell.j)]]);
      const expanded = [];
      let guard = 0;
      while (open.length && guard++ < 900) {
        open.sort((a, b) => (f.get(a) ?? 1e9) - (f.get(b) ?? 1e9));
        const cur = open.shift();
        expanded.push(cur);
        if (cur === goalK) break;
        const [ci, cj] = cur.split(',').map(Number);
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([di, dj]) => {
          const ni = ci + di;
          const nj = cj + dj;
          if (ni < 0 || nj < 0 || ni >= COLS || nj >= ROWS) return;
          const nk = key(ni, nj);
          if (blocked.has(nk)) return;
          /* clearance: penalise cells adjacent to a block */
          let pen = 1;
          if (state.clearance > 0.5) {
            let near = 0;
            [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].forEach(([ai, aj]) => {
              if (blocked.has(key(ni + ai, nj + aj))) near += 1;
            });
            pen += near * (state.clearance - 0.5) * 3.2;
          }
          const tg = (g.get(cur) ?? 1e9) + pen;
          if (tg < (g.get(nk) ?? 1e9)) {
            came.set(nk, cur);
            g.set(nk, tg);
            f.set(nk, tg + Math.abs(ni - goalCell.i) + Math.abs(nj - goalCell.j));
            if (!open.includes(nk)) open.push(nk);
          }
        });
      }
      const out = [];
      let cur = goalK;
      if (!came.has(goalK) && goalK !== start) return { cells: [], expanded };
      while (cur && cur !== start) {
        out.unshift(cur);
        cur = came.get(cur);
      }
      out.unshift(start);
      return { cells: out, expanded };
    }

    function drawSearch(expanded) {
      const m4 = new THREE.Matrix4();
      const limit = Math.min(expanded.length, 140);
      for (let i = 0; i < limit; i++) {
        const [ei, ej] = expanded[i].split(',').map(Number);
        const c = cellCentre(ei, ej);
        m4.makeTranslation(c.x, 0.006, c.z);
        searched.setMatrixAt(i, m4);
      }
      for (let i = limit; i < 140; i++) {
        m4.makeTranslation(0, -5, 0);
        searched.setMatrixAt(i, m4);
      }
      searched.instanceMatrix.needsUpdate = true;
    }

    function drawRoute(cells) {
      const pts = cells.length > 1
        ? cells.map((k) => { const [i, j] = k.split(',').map(Number); const c = cellCentre(i, j); return new THREE.Vector3(c.x, 0.05, c.z); })
        : [robotPos.clone().setY(0.05), cellCentre(goalCell.i, goalCell.j).setY(0.05)];
      route.geometry.dispose();
      route.geometry = new THREE.BufferGeometry().setFromPoints(pts);
    }

    rebuildObstacles();
    plan();

    param('obstacles', (v) => { state.density = clamp(v, 0, 10); rebuildObstacles(); path = []; planTimer = 99; });
    param('clearance', (v) => { state.clearance = clamp(v, 0.2, 1); planTimer = 99; });
    param('replan', (v) => { state.replan = clamp(v, 0, 1); });

    animate(root, (dt, t) => {
      /* the world changes: a roaming block wanders the grid */
      planTimer += dt;
      const interval = lerp(2.6, 0.35, state.replan);
      if (planTimer > interval) {
        planTimer = 0;
        wander += dt;
        const wi = clamp(Math.round(3 + Math.sin(t * 0.21) * 2.5), 2, COLS - 3);
        const wj = clamp(Math.round(4 + Math.cos(t * 0.17) * 2.5), 2, ROWS - 3);
        blocked.delete(key(wanderCell.i, wanderCell.j));
        wanderCell.i = wi;
        wanderCell.j = wj;
        if (!(wi === robotCell.i && wj === robotCell.j)) blocked.add(key(wi, wj));
        rebuildObstacles();
        const res = plan();
        path = res.cells;
        pathIndex = 0;
        drawSearch(res.expanded);
        drawRoute(path);
        plannedAt = t;
      }

      /* follow the route, cell to cell */
      if (path.length > 1) {
        if (pathIndex < path.length - 1) {
          const [i, j] = path[pathIndex + 1].split(',').map(Number);
          const target = cellCentre(i, j);
          const dir = target.clone().sub(robotPos);
          const dist = dir.length();
          if (dist < 0.012) {
            pathIndex += 1;
            robotCell = { i, j };
          } else {
            dir.normalize();
            const step = Math.min(dist, dt * 0.55);
            robotPos.addScaledVector(dir, step);
            heading = damp(heading, Math.atan2(dir.x, dir.z), 7, dt);
            robotPos.y = 0;
          }
        } else {
          /* arrived: pick a new goal and plan again */
          goalCell = {
            i: clamp(1 + Math.round((Math.sin(t * 0.37) * 0.5 + 0.5) * (COLS - 3)), 1, COLS - 2),
            j: clamp(1 + Math.round((Math.cos(t * 0.29) * 0.5 + 0.5) * (ROWS - 3)), 1, ROWS - 2)
          };
          planTimer = 99;
        }
      }

      robot.position.copy(robotPos);
      robot.rotation.y = heading;
      goal.position.copy(cellCentre(goalCell.i, goalCell.j));
      read.userData.set((path.length ? path.length - 1 : 0) + ' cells · ' + blocked.size + ' blocked · ' + plans + ' plans');

      const b = bag(root);
      b.path = path.length;
      b.blocked = blocked.size;
      b.cell = `${robotCell.i},${robotCell.j}`;
      b.plannedAt = Number(plannedAt.toFixed(2));
      b.plans = plans;
    });

    return root;
  }
};

/* ============================================================ 207 · BRISTLE */
const BristleBot = {
  id: 'rob-207-bristle-bot',
  palette: 'studio',
  zoom: 1.15,
  build({ param }) {
    const root = new THREE.Group();
    const W = 2.6;
    const D = 1.9;
    root.add(labFloor(W + 0.5, D + 0.5, 0xe2e6de));

    const state = { vibrate: 0.7, legs: 8, surface: 0.45 };

    /* walls: the only "sensor" the robot has */
    const walls = new THREE.Group();
    [[0, D / 2], [0, -D / 2]].forEach(([x, z]) => walls.add(box(W, 0.09, 0.03, rm(RC.cream, { roughness: 0.9 }), x, 0.045, z)));
    [[W / 2, 0], [-W / 2, 0]].forEach(([x, z]) => walls.add(box(0.03, 0.09, D, rm(RC.cream, { roughness: 0.9 }), x, 0.045, z)));
    tag(root, walls, 'walls', 'Walls', 'The environment is the sensor. The robot has no idea the walls exist until it hits one, and the collision is the only information it receives.');

    /* body */
    const body = new THREE.Group();
    body.add(box(0.12, 0.055, 0.16, rm(0x2b3f4a, { roughness: 0.6 }), 0, 0.07, 0));
    body.add(box(0.125, 0.008, 0.165, rm(RC.orange, { roughness: 0.7 }), 0, 0.1, 0));
    tag(root, body, 'body', 'Body shell', 'A stiff little shell that transmits vibration to the legs. It is the frame, the spring and the gearbox all at once.');

    /* motor with offset mass */
    const motor = new THREE.Group();
    motor.add(cyl(0.022, 0.022, 0.04, dm(RC.steelDark), 0, 0.075, 0, { segments: 14 }));
    const ecc = new THREE.Group();
    ecc.add(cyl(0.014, 0.014, 0.008, dm(RC.brass), 0.008, 0, 0, { segments: 12 }));
    ecc.position.y = 0.075;
    motor.add(ecc);
    body.add(part(motor, 'motor', 'Vibrating motor', 'One actuator, a pager motor with an offset mass. There is no feedback, no controller and no encoder — just a spin that shakes the whole body.'));

    /* legs */
    const legs = new THREE.Group();
    tag(root, legs, 'legs', 'Bristle legs', 'Curved, flexible legs. They grip on one half of the vibration cycle and slip on the other, rectifying a shake into a net push. The gait is made of material, not code.');
    const legGeo = new THREE.CylinderGeometry(0.0035, 0.0022, 0.075, 6);
    const legMat = rm(0xe4e8df, { roughness: 0.85 });
    const legInst = new THREE.InstancedMesh(legGeo, legMat, 16);
    legs.add(legInst);
    const rnd = rng(99);
    const legPositions = [];
    for (let i = 0; i < 16; i++) {
      legPositions.push({ x: (rnd() - 0.5) * 0.09, z: (rnd() - 0.5) * 0.12, tilt: (rnd() - 0.5) * 0.6 });
    }

    const batt = new THREE.Group();
    batt.add(box(0.04, 0.02, 0.03, rm(RC.blue), 0, 0.02, 0));
    batt.position.set(0.03, 0.02, -0.05);
    body.add(part(batt, 'battery', 'Coin cell', 'The entire energy budget. There is no charging dock and no self-diagnosis: when it stops, it stops.'));

    /* random walk state */
    const pos = new THREE.Vector3(0, 0, 0);
    let dir = 0.6;
    let bounce = 0;
    let walked = 0;
    let lastX = 0;
    let lastZ = 0;
    const history = trail(RC.orange, 320, 0.85);
    root.add(history);

    const read = readout('walk · no sensors', { scale: 0.44 });
    read.position.set(0, 0.5, 0);
    root.add(read);

    param('vibrate', (v) => { state.vibrate = clamp(v, 0, 1); });
    param('legs', (v) => { state.legs = clamp(Math.round(v), 3, 12); });
    param('surface', (v) => { state.surface = clamp(v, 0, 1); });

    animate(root, (dt, t) => {
      const n = state.legs;
      const m4 = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      const s = new THREE.Vector3(1, 1, 1);
      for (let i = 0; i < 16; i++) {
        if (i < n) {
          const lp = legPositions[i];
          const wobble = Math.sin(t * 22 + i) * state.vibrate * 0.12;
          q.setFromEuler(new THREE.Euler(lp.tilt + wobble, i * 0.7, 0));
          m4.compose(new THREE.Vector3(lp.x, 0.035, lp.z), q, s);
        } else {
          m4.compose(new THREE.Vector3(0, -3, 0), q, s);
        }
        legInst.setMatrixAt(i, m4);
      }
      legInst.instanceMatrix.needsUpdate = true;

      /* body shake */
      const shake = state.vibrate * 0.006;
      body.position.set(Math.sin(t * 48) * shake, Math.abs(Math.sin(t * 60)) * shake * 0.7, Math.cos(t * 52) * shake);
      body.rotation.z = Math.sin(t * 40) * shake * 1.6;
      ecc.rotation.y += dt * (6 + state.vibrate * 34);

      /* the "gait": heading noise with a bias, and reflection at the walls */
      const speed = state.vibrate * (0.22 + state.surface * 0.42) * (0.5 + n / 16);
      dir += (Math.sin(t * 3.1) + Math.sin(t * 1.7 + 1.3)) * dt * state.vibrate * 1.4;
      pos.x += Math.sin(dir) * speed * dt;
      pos.z += Math.cos(dir) * speed * dt;
      const lim = { x: W / 2 - 0.1, z: D / 2 - 0.1 };
      if (Math.abs(pos.x) > lim.x) { pos.x = Math.sign(pos.x) * lim.x; dir = -dir + Math.PI * 0.5; bounce++; }
      if (Math.abs(pos.z) > lim.z) { pos.z = Math.sign(pos.z) * lim.z; dir = -dir; bounce++; }
      walked += Math.hypot(pos.x - lastX, pos.z - lastZ);
      lastX = pos.x;
      lastZ = pos.z;
      body.position.x = pos.x + Math.sin(t * 48) * shake;
      body.position.z = pos.z + Math.cos(t * 52) * shake;
      body.position.y = 0;
      legs.position.set(pos.x, 0, pos.z);
      history.userData.push(pos.x, 0.012, pos.z);

      const walkSpeed = walked / Math.max(t, 1);
      read.userData.set('walk · ' + n + ' legs · ' + bounce + ' hits · ' + (walkSpeed * 100).toFixed(1) + ' cm/s');
      const b = bag(root);
      b.pos = [Number(pos.x.toFixed(3)), Number(pos.z.toFixed(3))];
      b.bounces = bounce;
      b.speed = Number((walked / Math.max(t, 1)).toFixed(3));
      b.heading = Number(dir.toFixed(3));
    });

    return root;
  }
};

/* ============================================================ 208 · CIRCUIT */
const Circuit = {
  id: 'rob-208-breadboard',
  palette: 'studio',
  zoom: 1.1,
  build({ param }) {
    const root = new THREE.Group();
    root.add(labFloor(2.6, 1.8, 0xd8ddd5));

    const state = { volts: 6, ohms: 12, load: 0.3 };

    /* breadboard */
    const board = new THREE.Group();
    board.add(box(1.3, 0.03, 0.7, rm(0xf2f1e8, { roughness: 0.9 }), 0, 0.06, 0));
    board.add(box(1.3, 0.008, 0.06, rm(0xd9d6c6), 0, 0.078, 0.3));
    board.add(box(1.3, 0.008, 0.06, rm(0xd9d6c6), 0, 0.078, -0.3));
    for (let i = 0; i < 30; i++) {
      for (let j = 0; j < 10; j++) {
        if (j === 4 || j === 5) continue;
        board.add(box(0.012, 0.006, 0.012, rm(0x3a3a38), -0.6 + i * 0.041, 0.076, -0.24 + j * 0.048));
      }
    }
    tag(root, board, 'breadboard', 'Breadboard', 'A grid of spring contacts. It lets a circuit be wrong cheaply and reversibly — the single most useful habit in hardware.');

    /* battery */
    const bat = new THREE.Group();
    bat.add(box(0.22, 0.09, 0.16, rm(RC.blue), 0, 0.05, 0));
    bat.add(box(0.2, 0.02, 0.14, rm(RC.white), 0, 0.1, 0));
    bat.add(cyl(0.008, 0.008, 0.02, dm(RC.brass), 0.1, 0.11, 0, { segments: 8 }));
    bat.position.set(-0.42, 0.02, 0.26);
    tag(root, bat, 'battery', 'Battery pack', 'The voltage source. Its internal resistance is why the rail sags when the motor stalls — the failure that looks like software.');

    /* resistor */
    const res = new THREE.Group();
    res.add(cyl(0.022, 0.022, 0.09, rm(0xcfae7a), 0, 0.1, 0, { segments: 14 }));
    res.children[0].rotation.z = Math.PI / 2;
    [[-0.02, 0x2a2a2a], [0, 0xd0453b], [0.02, 0xc9a273]].forEach(([x, c]) => {
      res.add(cyl(0.023, 0.023, 0.008, rm(c), x, 0.1, 0, { segments: 14 }).rotateZ(Math.PI / 2));
    });
    res.add(cyl(0.003, 0.003, 0.06, dm(RC.steel), 0.07, 0.1, 0, { segments: 6 }).rotateZ(Math.PI / 2));
    res.add(cyl(0.003, 0.003, 0.06, dm(RC.steel), -0.07, 0.1, 0, { segments: 6 }).rotateZ(Math.PI / 2));
    res.position.set(0.05, 0, 0.14);
    tag(root, res, 'resistor', 'Series resistor', 'Sets the current. Ohm\'s law is the whole design here: current equals voltage over resistance, and the LED only cares about current.');

    /* LED */
    const ledGroup = new THREE.Group();
    const ledMat = new THREE.MeshStandardMaterial({
      color: 0xd0453b, roughness: 0.3, metalness: 0.15,
      transparent: true, opacity: 0.92, emissive: 0xd0453b, emissiveIntensity: 0.25
    });
    const ledBody = sph(0.028, ledMat, 0, 0.09, 0, { segments: 18 });
    ledBody.scale.y = 1.4;
    ledGroup.add(ledBody);
    ledGroup.add(cyl(0.004, 0.004, 0.06, dm(RC.steel), -0.012, 0.05, 0, { segments: 6 }));
    ledGroup.add(cyl(0.004, 0.004, 0.05, dm(RC.steel), 0.012, 0.055, 0, { segments: 6 }));
    ledGroup.position.set(0.34, 0.02, 0.1);
    tag(root, ledGroup, 'led', 'Indicator LED', 'A diode that converts current into light. Its brightness is a direct read-out of the current in the loop, which makes it an instrument as well as an indicator.');

    /* motor */
    const mot = new THREE.Group();
    mot.add(cyl(0.055, 0.055, 0.12, dm(RC.steelDark), 0, 0.06, 0, { segments: 20 }).rotateZ(Math.PI / 2));
    const shaft = cyl(0.008, 0.008, 0.08, dm(RC.steel), 0.1, 0.06, 0, { segments: 10 }).rotateZ(Math.PI / 2);
    mot.add(shaft);
    const prop = propeller(0.12, 2);
    prop.rotation.z = Math.PI / 2;
    prop.position.set(0.16, 0.06, 0);
    mot.add(prop);
    mot.position.set(0.28, 0.02, -0.22);
    tag(root, mot, 'motor', 'DC motor', 'An inductive load that pulls a spike when it starts or stalls. Give it its own supply and join the grounds, or it will reset the logic.');

    /* wires */
    const wires = new THREE.Group();
    wires.add(tube([[-0.32, 0.1, 0.26], [-0.1, 0.12, 0.18], [0.05, 0.11, 0.14]], 0.006, RC.red, { radial: 6 }));
    wires.add(tube([[0.19, 0.11, 0.14], [0.28, 0.12, 0.12], [0.34, 0.1, 0.1]], 0.006, RC.red, { radial: 6 }));
    wires.add(tube([[0.34, 0.09, 0.08], [0.34, 0.09, -0.1], [0.28, 0.08, -0.2]], 0.006, RC.carbonDeep, { radial: 6 }));
    wires.add(tube([[0.0, 0.1, -0.02], [-0.2, 0.08, -0.1], [-0.42, 0.08, 0.2]], 0.006, RC.carbonDeep, { radial: 6 }));
    tag(root, wires, 'wires', 'Wiring', 'Every wire is a promise. Colour-code them, photograph the board and label the ends: a hack you cannot reverse is a bug you cannot fix.');

    const read = readout('I = 0 mA', { scale: 0.46 });
    read.position.set(0, 0.42, 0);
    root.add(read);

    const meters = new THREE.Group();
    const mv = barMeter(0.5, RC.amber);
    mv.position.set(-0.5, 0.03, -0.5);
    meters.add(mv);
    const mc = barMeter(0.5, RC.lime);
    mc.position.set(-0.5, 0.03, -0.62);
    meters.add(mc);
    root.add(meters);

    /* oscilloscope: current (lime) against supply volts (amber), so the
       motor's inrush spike and the LED's ohm-law slope are visible as shape */
    const scope = chart(0.85, 0.26, 70, [RC.lime, RC.amber]);
    scope.position.set(0.05, 0.03, -0.62);
    scope.rotation.x = -0.5;
    root.add(scope);

    param('volts', (v) => { state.volts = clamp(v, 0, 12); });
    param('ohms', (v) => { state.ohms = clamp(v, 1, 40); });
    param('load', (v) => { state.load = clamp(v, 0, 1); });

    animate(root, (dt, t) => {
      /* Ohm's law with an internal resistance that grows as the motor loads up */
      const internal = 0.4 + state.load * 3.2;
      const total = state.ohms + internal;
      const current = state.volts / total;              /* amperes */
      const ledCurrent = clamp(current / 0.03, 0, 1.6); /* 30 mA full brightness */
      const motorSpeed = clamp((state.volts - state.load * 3.2) / 12, -1, 1);

      ledBody.material.emissiveIntensity = 0.15 + ledCurrent * 2.6;
      ledBody.material.color.setHex(ledCurrent > 0.5 ? 0xff6a4a : 0xd0453b);
      prop.rotation.x += dt * motorSpeed * 26;
      shaft.rotation.x += dt * motorSpeed * 26;

      read.userData.set('I = ' + Math.round(current * 1000) + ' mA · ' + state.volts.toFixed(1) + ' V');
      mv.userData.set(state.volts / 12);
      mc.userData.set(clamp(current / 0.6, 0, 1));
      scope.userData.push([clamp(current / 0.6, -1, 1), clamp(state.volts / 12, -1, 1)]);

      const b = bag(root);
      b.current = Number((current * 1000).toFixed(1));
      b.brightness = Number(ledCurrent.toFixed(3));
      b.motor = Number(motorSpeed.toFixed(3));
    });

    return root;
  }
};

export const ROB_MODELS_B = {
  205: Controller,
  206: GridPlanner,
  207: BristleBot,
  208: Circuit
};
