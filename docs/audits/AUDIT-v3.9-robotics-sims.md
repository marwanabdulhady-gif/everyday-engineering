# v3.9 robotics simulation & 3D-model audit

**Status: implemented, evidenced and regression-tested (2026-11-16).**

**User direction:** *"Keep improving the simulations and the 3d models"* — a second simulation pass over the lectures v3.8 did not reach (201/204/208/209/211/212/217) plus a further 3D detail-enrichment sweep across the collection.

## 1. Simulator upgrades (seven lectures, the full remaining set)

| Lecture | Upgrade |
| --- | --- |
| 201 CollabCell | Completed-cycle counter in the read-out (`cycle N`), third telemetry trace (cumulative cycles, normalised), `cycles` exported to the audit bag; ISO state (RUN/SLOW/STOP) remains in the read-out |
| 204 Sensors | **Fix:** camera-frustum geometry is now four reusable points written in place — the old code disposed and rebuilt a `BufferGeometry` every frame (allocation churn). New seen/missed-history chart traces the 5-sensor consensus over time |
| 208 Circuit | New oscilloscope chart: loop current (lime) against supply volts (amber) — the motor's inrush and the LED's Ohm-law slope are visible as shape, not just bar meters |
| 209 Budget | Third chart trace = live power draw `P = 2.2 + gross·0.42·v + payload·1.1` (W, normalised); read-out adds watts (`kg · min · W`) |
| 211 Workcell | The workpiece now physically rides the flange between pick and place (`attach` on grasp, `root.attach` on release); the outbox pallet's five slots fill one by one and the pallet "ships" on the fifth; `placed` exported to the audit bag |
| 212 TeachReplay | Ghost marker (glow dot) at the **commanded** point next to the dark dot at the **actual** TCP — the gap between them *is* the replay error; new error-history chart (`err × 12` normalised) |
| 217 Delay | Command packets fly along the link dish→rover: one glowing dot per queued command, arcing along the line and reaching the rover exactly when the queue applies it — the packet count *is* the queue depth |

No new pickables, tags or i18n keys: the packet pool, ghost, carry cube and toggles are untagged scene children, and all new read-out text follows the established English data-read-out convention.

## 2. 3D detail layer (`js/models/rob-detail.js`) — 17 new rules, 13 lectures

201 (wrist status LED, bench panel seam) · 207 (body vent slats) · 208 (LED sensor glint) · 209 (battery status LED) · 210 (bin vent slats) · 212 (teach-panel status LED) · 215 (airframe panel seam) · 218 (torpedo vent slats, gyro sensor glint) · 219 (body vent slats) · 220 (rules-unit panel seam) · 222 (head panel seam, eye sensor glints) · 223 (figure sensor glint) · 224 (timeline panel seam, cursor status LED).

No known-bad placements were reintroduced (no cable dress on animated pivots, no stripes on floor-scale parts). All rules placed after visual review of fresh captures.

## 3. Test evidence

- **Mesh/tri census**: 38,213 → **43,153** tris (+12.9%). Named movements from v3.8: 207 280→328, 210 339→387, 212 858→954, 215 885→893, 218 747→849, 219 834→882, 220 752→760, 223 698→753. v3.9 absolutes for the sim-pass lectures: 201 2,873 · 204 2,186 · 208 3,511 · 209 1,560 · 211 3,230 · 217 2,523.
- **Full sweep 201–224** (`rob-audit.mjs`, run twice this pass): 24/24 `canvas=true 378x284`, chips == picks, correct pills, **ERR=0 on all 24**.
- **Animation** (`rob-live.mjs` on the seven upgraded sims): deltas 112–848 px, `live=1`, `ERR=0` (201 152 · 204 156 · 208 248 · 209 668 · 211 552 · 212 112 · 217 848).
- **Visual review**: DSF-1 captures inspected for all 7 upgraded sims and all 8 detail-enriched lectures (207/210/218/219/220/222/223/224) — no artifacts, no pruning needed.
- **`?nocad=1`** (211): 93 meshes / 0 detail groups with the flag (+1 vs v3.8 is the 211 carry cube, a sim mesh, not detail).
- **Regressions**: `GEOMETRY 50 STEPS 210 PICKABLES 419 BAD 0 ERRORS 0`; v3.4 controls suite `ERRORS 0` (Arabic RTL, explode head/count/step labels all verified).

## 4. Limits

- 217's packets are a visual metaphor aligned with the queue clock, not a network simulation.
- 211's pallet shipping is a reset animation (slots clear), not a conveyor.
- Charts remain capped at 3 traces (toolkit `chart()` behaviour).
- Detail layer stays decorative-but-plausible procedural geometry; no fasteners mechanically resolved.
