# v3.7 robotics audit — 24-lecture collection build

**Status: implemented, evidenced and regression-tested (2026-11-15).**

**User direction:** *“you'll find [TTC - Robotics](https://drive.google.com/drive/u/0/folders/1TLu71iYtJdOo51JhyUyWe2cidKaU2shq) all the md scripts for the robotics, I want you to build simulators and 3d models for each lecture within our site as we did with the rest.”*

## 1. Source material

All 24 lecture transcripts (`.md`, TGC_1312, Dr John Long, Vassar College) were read from the Drive source folder; the `.mp4`s exceed the transfer cap and were not needed — the transcripts are the source of truth. Every record in `js/data/robotics.js` carries `ROBOTICS_SOURCE` with the course name, lecturer, archive link and an explicit “interpretive teaching reconstruction, no manufacturer specification” disclaimer.

## 2. What was built

| Piece | File | Content |
| --- | --- | --- |
| Shared parts kit | `js/models/rob-parts.js` | `RC` 26-colour robotics palette, `part`/`tag`/`animate`/`simState`, extrusions, plates, bolt rings, servos, joint housings, links, gripper + `setGrip`, wheels, mecanum wheel, caster, propeller, thruster, camera, lidar, ultrasonic, antenna, PCB, battery, solar panel, `batteryMeter`, `chart`, `barMeter`, `coveragePad`, `trail`, `readout`, `marker`, `labFloor`, `safetyZone`, `polyline`, `axisMark`, `TAU`, `deg`, `ik2`, `fk2`, `rng` |
| Models 201–204 | `js/models/rob-a.js` | collaborative cell, module anatomy, five-axis arm, sensor head |
| Models 205–208 | `js/models/rob-b.js` | PD position loop, A\* grid planner, bristle bot, breadboard circuit |
| Models 209–212 | `js/models/rob-c.js` | energy budget, coverage robot, six-axis workcell, teach & replay |
| Models 213–216 | `js/models/rob-d.js` | hospital corridor, cruise control, hover control, depth control |
| Models 217–220 | `js/models/rob-e.js` | rover under delay, torpedo heading hold, quadruped trot, boids |
| Models 221–224 | `js/models/rob-f.js` | solar energy budget, expressive head, Moravec ledger, three lineages |
| Data | `js/data/robotics.js` | 24 records in the lecture-record shape: hero, lede, 5-beat story, how/thinking/failure/numbers/today, quiz, model + controls + hint + `sim`, `ROB_TOPICS` domain tags |
| Wiring | `js/models/index.js` | `ROBOTICS_SETS`/`ROBOTICS_EXPORTS` registry + `getModelFactory` branch |
| Views | `js/app.js` | `#/robotics` collection page, `#/lecture/201–224` route, teaser with live mini-model, index cards with domain + era·model-name foot, `isR`-aware pager/back links |
| Shell | `index.html` | Robotics nav link, 74-model description, footer counts |
| Explode plans | `js/data/explosions.js` | entries 201–224 (96 ordered steps; 306 total with the 50 existing) |
| Arabic | `js/core/i18n.js` | +524 keys → **2589**: titles, subtitles, domains, eras, model names, era·name card feet, 72 slider labels, 24 hints, 24 sim descriptions, 120 beat heads, collection-page copy, 24 plan titles + 94 step captions + the "Expose the remaining parts" fallback |

Every simulator integrates real equations per frame (PID loops, A\*, Ohm's law, buoyancy, boid rules, gait oscillators, energy integrators); read-outs are computed, not animated.

## 3. Verification evidence (headless Chromium, SwiftShader)

- **DOM/param sweep** (`rob-audit.mjs`, 201–224): every lecture `canvas=true 378x284`, sliders 2–5, part chips == picks, pills `Robotics NN | <domain>`, **ERR=0 on all 24**; index shows 24 cards + nav link.
- **Animation** (`rob-live.mjs`): canvas `toDataURL` delta at t≈0.9 s vs 2.5 s is non-zero for all 24 (12–2292 px) → every model animates, ERR=0.
- **Syntax** (`syntax.mjs`, ESM compile with line numbers): `rob-a…f.js`, `rob-parts.js`, `robotics.js`, `explosions.js`, `i18n.js` all pass.
- **Exploded view** (`rob-explode.mjs` on 201/205/211/216/222/224): disassembly sheet opens with the correct step counts (2–7 steps), camera refit `fit` 1.22–1.56, guide lines drawn, numbered balloons present, no page errors.
- **Arabic** (`rob-i18n*.mjs`, `rob-expl-ar3.mjs` with `ee-lang-v1=ar`): collection h1/cards/foots/meta, lecture title, story head/era, player HUD (`المشهد 01 / 05 · …`), slider labels (`المفصل 1 · القاعدة`, `سرعة الدورة`), teaser sentence and the disassembly sheet (head `التفكيك`, count `٧ خطوات`, step `الخطوة 6 / 7`, caption `اطوِ محاور الذراع للخارج`) all translate; dir flips to RTL.
- **Regressions after the changes**: `v36-geometry` → `GEOMETRY 50 STEPS 210 PICKABLES 419 BAD 0 ERRORS 0`; `v32-story` → ERRORS 0 (incl. Arabic story HUD); `v34-controls` → ERRORS 0; full robotics sweep re-run clean after the refactor.

## 4. Parts / pickables per lecture

| Lecture | Parts | Lecture | Parts |
| --- | --- | --- | --- |
| 201 | 10/10 | 213 | 4/4 |
| 202 | 6/6 | 214 | 3/3 |
| 203 | 7/7 | 215 | 3/3 |
| 204 | 6/6 | 216 | 5/5 |
| 205 | 6/6 | 217 | 6/6 |
| 206 | 6/6 | 218 | 4/4 |
| 207 | 5/5 | 219 | 3/3 |
| 208 | 6/6 | 220 | 4/4 |
| 209 | 4/4 | 221 | 5/5 |
| 210 | 3/3 | 222 | 7/7 |
| 211 | 11/11 | 223 | 6/6 |
| 212 | 6/6 | 224 | 5/5 |

## 5. Fixes made during the build (do not re-introduce)

- `rob-b.js` line 39 had a missing `)` (broke 205–208) — fixed; a `vm.Script`-based ESM syntax checker is required because `node --check` does not compile ESM.
- Nested parts were being re-parented by `root.add(part(...))` (an `Object3D` can have only one parent; this silently detached arm chains in 209/211 and shadowed the `label` variable in 224). All six files now use `tag(root, obj, …)`, which only mounts top-level parts. Post-fix sweep: 24/24 clean.
- Framing: 211 `zoom 0.9` + cell rotated −0.85 rad; 216 camera raised (init depth 1.0 m); 220 camera swung 45°; 223 plinths spread ±0.95; 224 timeline laid flat (scale 0.0022); 222 face detail enlarged (eyes/lids/brows/mouth).
- 216 cart init `d: 2 → 1.0` so the target-depth chart is legible at load.

## 6. Known limits (unchanged policy)

- Models are interpretive teaching reconstructions; slider values, masses, ranges and timings are illustrative, chosen to make the physics legible. No manufacturer specification is claimed.
- Explode plans 201–224 are provisional (`part ids + world centres`), same basis as the 50 earlier plans — teaching sequences, not measured service drawings.
- No PBR textures, physics engine, mesh-collision or FPS benchmark; long-form lecture prose remains English in Arabic mode, per the v3.2 policy.
