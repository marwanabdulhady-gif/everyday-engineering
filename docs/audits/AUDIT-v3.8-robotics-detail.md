# v3.8 robotics detail & simulation audit

**Status: implemented, evidenced and regression-tested (2026-11-16).**

**User direction:** *"Improve the visuals and the 3d models and the simulation"* — scope: the robotics collection (201–224), same treatment the 50 original models received in v3.6, plus deeper simulator physics where the model was thin.

## 1. Research performed first

Comparable engineering references were searched before editing geometry: KUKA KR500 dress packs and cable-management kits, Liebherr battery-pack workcell imagery, robotic dress-pack kits; Boston-Dynamics-class quadruped leg/joint close-ups; AUV/torpedo stern layouts (propeller, rudder, dive planes); quadcopter frame/motor/propeller close-ups. These informed shape vocabulary only — dress packs along limb axes, hex-bolt collars at joint roots, vent grilles and radiator fins on controllers, waterline bands and stern fins on hulls, landing skids on airframes, amber beacons and whip antennas on service robots. No external mesh, texture, font or runtime asset was imported.

## 2. What was built

### `js/models/rob-detail.js` (new, ~420 lines) + wrapper in `index.js`
16 reusable, bbox-measured recipes: `boltCollar`, `ventSlats`, `panelSeam`, `statusLED`, `hazardStripe`, `treadPlate`, `cableDress`, `footPads`, `waterlineStripe`, `tailFins`, `skids`, `sensorGlint`, `beaconDome`, `antennaWhip`, `panelRibs`, `radiatorFins`. Every recipe converts the part's world bounding box into part-local space, so placement never depends on hardcoded offsets. Detail is added as untagged, marked children of tagged parts: part ids, pickable counts and disassembly plans are unchanged. `?nocad=1` disables the layer (verified: 211 renders 165 meshes with detail, 92 without).

Per-model rules cover all 24 lectures. Recipes that measured poorly in review — cable dress on animated pivot groups (drew stray tubes across 211's sky), bbox stripes on whole-floor parts (209 track, 224 timeline, 201 bench, 205 rail) — were pruned from the rules after visual verification.

### Simulator upgrades (six lectures)
| Lecture | Upgrade |
| --- | --- |
| 205 | Quantised, noisy position sensor (`damp`ed, ±2%); sinusoidal wind disturbance added to the plant; third telemetry trace (command `u`); read-out now shows error **and** command |
| 214 | Third chart trace = throttle command; read-out shows live throttle; `sim.u` exported to the audit bag |
| 215 | Third chart trace = collective (rotor demand, normalised) |
| 216 | Hull roll follows differential thrust (`sim.roll`, damped); third chart trace = thrust; read-out adds thrust |
| 218 | Disturbance is a two-frequency swell (no longer a pure sinusoid, so the gyro loop is never settled); third chart trace = disturbance; read-out adds rudder moment |
| 220 | Live mean nearest-neighbour distance computed O(n²) per frame — a second order metric besides polarisation; third chart trace; read-out adds `nn`; exported in the audit bag |

### Pre-existing bug fixed
- **210 tile floor rendered black** (present since v3.7): the `InstancedMesh` material declared `vertexColors: true` but the plane geometry has no colour attribute, so the shader read zeros. Removed the flag (instance colour is applied automatically in three r160); grime→clean gradient now renders as designed.

## 3. Verification evidence

- **Mesh/tri census** (before → after): total 32,669 → 38,213 tris (+17%); weakest lectures improved most — 207: 125→280, 210: 223→339, 212: 549→858, 218: 645→747, 220: 604→752, 219: 740→834, 215: 775→885, 223: 666→698. `instanced` recipes unchanged where present.
- **Full sweep 201–224**: every lecture `canvas=true 378x284`, chips == picks, correct pills, **ERR=0 on all 24**.
- **Animation** (`rob-live.mjs` on the six upgraded sims): deltas 4–1820 px, `live=1`, `ERR=0` (215/216 small deltas are their slow controllers — traces visibly advance on screen).
- **Visual review**: all 24 canvas captures re-taken and inspected; detail lands correctly (collars on 211's axes and 202's base, vents/fins/LEDs on 205/208, seams on 216/218/223/224 hulls and plinths, beacon + antenna on 213/217/221, skids on 215, tread + glints on 204/214, foot pads on 207/219, panel ribs on 221).
- **`?nocad=1`** bypasses the layer for before/after evidence.
- **Regressions**: `GEOMETRY 50 STEPS 210 PICKABLES 419 BAD 0 ERRORS 0`; v3.4 controls suite `ERRORS 0`.

## 4. Limits

- Detail is decorative-but-plausible procedural geometry; no fasteners are mechanically resolved and the dress-pack routing is a static curve, not a simulation.
- The new telemetry traces reuse the existing chart helper (3 traces max).
- No PBR textures, environment maps or shadows beyond the existing light rig.
