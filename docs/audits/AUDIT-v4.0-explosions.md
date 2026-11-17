# v4.0 explosion & detailing audit

**Status: implemented, evidenced and regression-tested (2026-11-16).**

**User direction:** *"the explosion still needs a lot of work and a lot of detailing for each model, Keep improving the simulations and the 3d models, make sure all files are fully uploaded to drive."*

## 1. Explosion plans — all 24 robotics lectures rewritten

The v3.7 plans were the thinnest in the collection (210: 2 steps, 214/215: 2 steps, 209/219/223: 3 steps) and left many tagged parts to the unnamed catch-all stage. Every plan was rebuilt on disassembly logic — remove what is held on before what holds, children before parents, fastener-adjacent parts first, structure and environment last — and **every tagged part is now claimed by an explicit stage**, so no step is ever labelled "Expose the remaining parts".

| Lecture | v3.7 → v4.0 | New stages |
| --- | --- | --- |
| 201 CollabCell | 6 → 9 | workpiece/wrist/elbow/upper-arm separated; bench lowered before pedestal |
| 202 Anatomy | 5 → 6 | arm and hand modules unclipped separately along their mount directions |
| 203 Joints | 6 → 7 | joint-axes ring fanned; wrist/elbow/shoulder freed individually |
| 204 Sensors | 5 → 6 | chassis staged last (stays) |
| 205 Controller | 5 → 6 | guide rail staged last |
| 206 Grid | 5 → 6 | occupancy grid lifted between obstacles and robot/goal |
| 207 Bristlebot | 4 → 5 | coin cell before body; bristle legs fanned last |
| 208 Circuit | 5 → 6 | breadboard staged last |
| 209 Budget | 3 → 5 | wheel set rolled clear; track staged last |
| 210 Coverage | 2 → 5 | wall sensor and roller brush removed before the robot |
| 211 Workcell | 6 → 9 | fixture, then axes 6 → 5+4 → 3 → 2+1, pedestal last |
| 212 TeachReplay | 4 → 6 | shoulder freed; desk lowered; column staged last |
| 213 Corridor | 3 → 6 | lidar ring lifted; drive wheels dropped; corridor staged last |
| 214 Cruise | 2 → 5 | camera pod detached; wheel set rolled clear; road lowered |
| 215 Hover | 2 → 5 | rotor set unshipped; landing legs dropped; core moved |
| 216 Depth | 4 → 7 | thruster and fins unshipped before the hull; seabed/surface staged |
| 217 Delay | 4 → 6 | ghost faded, link drawn, mast removed; terrain staged |
| 218 Torpedo | 3 → 5 | propeller unshipped between gyro and body; tank staged |
| 219 Walker | 2 → 6 | each leg freed along its own diagonal; terrain staged |
| 220 Swarm | 3 → 4 | agents fanned as the final stage |
| 221 Solar | 4 → 7 | sensor mast, wheel set added; rover body moved |
| 222 Face | 6 → 7 | neck freed as the last mechanical stage |
| 223 Moravec | 3 → 6 | each ledger column lifted separately; machine moved |
| 224 Timeline | 4 → 5 | timeline staged last |

**Step census: 83 → 131 steps (+58%).** Largest single gains: 201 (+3), 211 (+3), 216 (+3), 209/210/213/214/215/219 (+2–3 each).

## 2. New tagged parts — the detailing that makes the stages real

15 tags across 8 lectures, each with a title and an teaching paragraph (English by the v3.7 part-vocabulary policy; exploded-view *step labels and titles* are fully translated — §4):

- 209: `wheel-set` (4 wheels collected into one removable assembly)
- 210: `brush` (roller brush), `wall-sensor` (optical puck)
- 213: `drive-wheels`, `lidar-ring`
- 214: `wheel-set`, `camera-pod`
- 215: `rotor-set` (arms + motors + props), `skids` (landing legs)
- 216: `stern-fins`, `thruster`
- 218: `propeller`
- 219: `leg-front-right`, `leg-rear-left`, `leg-rear-right` (front-left keeps the original `leg` id)
- 221: `wheel-set`, `sensor-mast`

Pickable counts rise accordingly (audit chips == picks on all 24). The splits are group-level: zero new triangles — the mesh census is unchanged at 43,153.

## 3. Simulation micro-upgrades — the remaining 14 lectures

Every robotics simulator now carries a v4.x upgrade. This pass: 202 sweep-axis name in the read-out + `sweep` in the audit bag · 203 live TCP speed (cm/s) + `tcpSpeed` · 206 A* re-plan counter + `plans` · 207 accumulated walking speed (cm/s) + `speed` · 210 rolling **coverage rate** (%/min — makes boustrophedon vs spiral vs random honestly comparable) + `rate` · 213 lidar-ring/driver-wheel detail pass · 214 camera pod + wheel detail pass · 215 rotor/skid detail pass · 216 fins/thruster detail pass · 219 body **sway** (°) in read-out + `sway` · 221 third chart trace (harvest W) + wheel/mast detail pass · 222 gaze angle (°) in read-out · 223 hardest capability named in the read-out · 224 machines-in-service count in the read-out.

## 4. i18n

+83 keys (2,589 → 2,672): 71 new/renamed step labels, 12 retitled sequences, all with Arabic. Verified live: the Arabic disassembly sheet renders 9 steps on 211 (`الخطوة 8 / 9 · حرّر المحورين الأول والثاني`) and 7 on 216 (`الخطوة 6 / 7 · يبقى القاع البحري`), RTL intact.

## 5. Test evidence

- `rob-audit` 24/24: `canvas=true 378x284`, chips == picks, correct pills, **ERR=0 on all 24**.
- `rob-explode` on all 24: explode=0.85, exploded framing engaged (fit 1.22–2.05), leader lines 8–22, **no page errors**; 24 captures reviewed — badge clouds, guides and step sheets render; framing matches the v3.7 baseline behaviour (side-by-side compared on 201).
- `rob-live` on the 14 sim-changed lectures: deltas 68–2,596 px, `live=1`, `ERR=0`.
- Arabic explode sheet (211/216): step labels + counts in Arabic, `dir=rtl`.
- Regressions: `GEOMETRY 50 STEPS 210 PICKABLES 419 BAD 0 ERRORS 0`; controls `ERRORS 0`; `?nocad=1` 93 meshes / 0 detail groups.

## 6. Limits

- Plans remain interpretive teaching sequences, not manufacturer service procedures (same `provisional` basis as v3.6/v3.7).
- 219's leg tags point at the lower-leg group; the shared leg body text is reused verbatim across the four legs.
- Part **titles** stay English by the v3.7 policy; step labels and plan titles are fully translated.
