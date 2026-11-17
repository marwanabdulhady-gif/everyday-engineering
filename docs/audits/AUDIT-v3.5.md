# v3.5 audit & inventory — exploded-view fidelity pass

**Scope inspected before editing:** the live static site in `/home/user/project` — hash router (`js/app.js`), 50 model factories (`js/models/*`, `1–36`, `101–114`), `SceneMount` (`js/core/scene.js`), `ModelHUD` (`js/core/hud.js`), the additive `css/upgrades.css`, the 2028-entry `js/core/i18n.js`, the v3.4 `js/data/explosions.js` (50 specs / 205 ordered steps / 202 Arabic captions), `README.md`, `CHANGELOG.md`, and the v3.4 before screenshots for models 1, 32, 101, 113 at 0/25/50/75/100%. No rebuild from scratch; all 50 original model factories, proportions, part counts, materials and hierarchy remain untouched.

## 1. What works

- All 50 models mount, orbit, pick, isolate, spin, reset, expose sliders, run story mode and survive route changes. Arabic/RTL translation, persistence, fullscreen, PNG export and keyboard shortcuts still work.
- v3.4's bespoke per-model teardown is a large improvement over the rejected v3.3 radial explosion: real part ids, ordered steps, captions, ghosts, leaders, numbered balloons and a step sheet.
- The scene already uses ACES tone mapping, sRGB output, a procedural studio environment probe, PCF soft shadows and a capped pixel ratio. No external CDN/font/runtime dependency.
- Disposal cleans root geometries, guide/ghost/axis buffers, contact texture, renderer and canvas.
- `EE_AUDIT()` / `EE_PART_DETAIL()` expose read-only runtime state; `/tmp/ee-test/parts50.json` inventories every tagged part.

## 2. What looked unrealistic / component, animation and technical issues

| Priority | Finding | Evidence |
| --- | --- | --- |
| **P0** | At 100% several tall/wide assemblies clipped above/right; the old downward camera bias cleared the bottom tool row but pushed parts out of the top. | `_shot-before-113-100.png`, `_shot-before-101-75.png`, `_shot-before-32-100.png` |
| **P0** | No measured service/assembly drawings exist. Treating inferred removal order as fact would invent mechanical relationships. | v3.4 generator / part-id inventory only |
| **P0** | Reassembly correctness was implicit: no immutable home-transform registry or explicit drift audit. | `scene.js` v3.4 |
| **P1** | Destination parts could overlap at full separation; no deterministic clearance pass. | before screenshots, dense bridge/elephant-clock states |
| **P1** | Explosion was a single scrub/tween: no play, pause, reverse or per-stage progress. | `hud.js` v3.4 |
| **P1** | Two new camera presets were not exposed consistently: scene had 5, HUD `VIEW_ORDER` had 5, app hint said `1–5`. | `scene.js`, `hud.js`, `app.js`, `i18n.js` |
| **P1** | Guide density was uniform for 6-part and 86-part models, producing orange clutter on the truss bridge. | `_shot-before-32-100.png` |
| **P2** | Quality was keyed to the canvas box; a short desktop sidebar could be downgraded. `resize()` did not re-tier. | `scene.js` v3.4 |
| **P2** | Target/destination ghost boxes were not disposed; destination ghosts were absent. | `dispose()` v3.4 |
| **P2** | Mobile sheet competed with the model and bottom tool row. | 390×780 capture |
| **P2** | Isolate/selected/reassembled browser evidence was missing; the old isolated-shot harness timed out on a balloon hidden behind the sheet. | `capture35.mjs` |

## 3. Recommended priorities (taken from the master prompt)

1. **P0 exploded-view transforms:** preserve exact home transforms, staged two-phase paths, deterministic collision clearance, provisional metadata, drift-free reassembly.
2. **P1 framing / controls / UI:** fix top clipping, add stage playback and reverse, expose left/right views, reduce guide density, compact/responsive sheet.
3. **P1 rendering / performance:** viewport-based quality tier, shadow/pixel-ratio cap on phones, re-tier on resize.
4. **P2 QA / evidence:** all-model regression, 0/25/50/75/100% + selected/isolated/reassembled captures, Arabic/RTL check, before/after visual review.
5. **Deferred (not done):** new geometry, new materials, invented specifications, extra dependencies, full PBR re-authoring. These would risk identity and were not justified by the audit.

## 4. Significant changes implemented

| # | Original problem | Improvement | Files | Expected visual difference | Test performed | Remaining limitation |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Inferred teardown presented as measured fact | Every spec now carries `provisional: true` and `basis: "part ids + world centres"`; generator emits an explicit uncertainty comment; HUD shows a translated provisional note | `build-explosions.py`, `js/data/explosions.js`, `js/core/hud.js`, `js/core/i18n.js` | A small Arabic/English note in the expanded sheet; no claim of measured assembly data | 50 specs / 205 steps / 202 captions regenerated; `node --check`; Arabic note verified | Plans remain provisional; no CAD/service drawings exist |
| 2 | Possible transform drift | Immutable home registry, `applied` delta tracking, `explodeAppliedResidual()` / `homeResidual()`, audit fields | `js/core/scene.js`, `js/app.js` | None directly; exact 0% return | 50-model suite: residual `0` at 0% after repeated 0→100→0 cycles; `v35-controls.mjs` | AABB-only audit, not a mesh-level tolerance |
| 3 | Parts could overlap at full separation | Deterministic least-penetration AABB clearance, bounded symmetric nudges, destination ghost boxes (≤24 parts), collision counters in audit | `js/core/scene.js` | Fewer interpenetrating destination boxes; orange dashed previews only mid-scrub | 57 deep pairs before → **52 resolved**, 258 nudges, 5 remaining across 3 models | 5 residual pairs remain on models 2, 5, 108 because teaching beams/plates interlock; reported, not hidden |
| 4 | Linear pop-out | Two-phase path: withdraw along insertion axis to waypoint, then fan to collision-cleared destination; per-stage `stageProgress()` | `js/core/scene.js` | Parts visibly withdraw before fanning; stage track fills in order | `v35-models.mjs` 50/50; playback/reverse suite | Waypoint is geometric, not a measured service path |
| 5 | No play/pause/reverse | Time-based playback, pause, reverse-to-assembled, exact endpoints, generation tokens, stage track, provisional note | `js/core/hud.js`, `css/upgrades.css`, `js/core/i18n.js` | `↶ ▶ ‹ ›` row, 5-segment progress bar, smaller buttons | `v35-controls.mjs`: play advances, pause stable, reverse returns to residual 0, `BAD 0 ERRORS 0` | Reverse is a single control, not a separate pause state |
| 6 | Top/right clipping | Raised camera aim, fit multiplier 1.10→1.22 and cap 1.86→2.05; guide density reduced for >60 parts | `js/core/scene.js` | More headroom; less orange clutter on 86-part bridge | After screenshots for 113/101/32/2/5/108 visually reviewed | Very wide house/roof and bridge still touch frame edges at 100% |
| 7 | Five views advertised while scene gained left/right | Deduplicated `side`/`right`, added oblique `left`/`right`, HUD 7-view order, cycle button, keys 1–7, hint `1–7 views`, Arabic strings | `js/core/scene.js`, `js/core/hud.js`, `js/app.js`, `js/core/i18n.js` | Cycle control reaches all 7; hint matches | `v35-controls.mjs` pressed 6/7; RTL/lang check | Only first 4 presets get dedicated buttons on narrow desktop panels |
| 8 | Quality tied to canvas height | Viewport-based `optimized` / `balanced` / `high`; phone caps pixel ratio 1.25 and disables real-time shadows; `resize()` re-tiers | `js/core/scene.js` | Same desktop fidelity; lighter phone rendering | Desktop `balanced`, mobile `optimized`, `panelBottom ≤ canvasBottom` | No measured FPS benchmark; tier is heuristic |
| 9 | Ghost leak / no destination preview | Target ghosts added, disposed with guides/anchors/ghosts/axis | `js/core/scene.js` | Mid-scrub orange dashed destination boxes | `node --check`; 50-model suite `targetGhosts` for ≤24 parts | Intentionally omitted above 24 parts to avoid clutter |
| 10 | Mobile sheet overlap | Compact 154px sheet, 22px controls, bottom/full-width phone strip, smaller badges, RTL-safe | `css/upgrades.css` | Less model occlusion; readable phone strip | 390×780 after capture visually reviewed | Bottom tool row still wraps on very short screens |

## 5. Verification actually performed

- `node --check` on every `js/**/*.js` → `ALL_JS_OK`; 7 local HTTP curls → `200`.
- `v35-models.mjs`: **50/50 models**, `BAD 0 ERRORS 0`; 0/100% scrub, exact reassembly, provisional metadata, stage track, guides, ghosts, quality. `PAIRS_BEFORE 57 · NUDGES 258 · REMAINING 5`.
- `v35-controls.mjs`: play / pause / reverse / repeated cycles / 50% / camera 6–7 / Arabic RTL / mobile tier. `BAD 0 ERRORS 0`.
- `v34-models.mjs` all 50 → `BAD 0 ERRORS 0`; `v34-controls.mjs` → `ERRORS 0`; `v34-regression.mjs 1,32,101,113` → `BAD 0 ERRORS 0`; `v32-core.mjs`, `v32-story.mjs`, `v32-models.mjs` in four batches → **50 OK**, `BAD 0 ERRORS 0`.
- Playwright captures: 20 v3.4 before PNGs; 39 v3.5 after PNGs in `shots-v35/` (7 models × 0/25/50/75/100%, plus selected/isolated/reassembled and mobile). Self-contained gallery: `v35-before-after.html`.
- Visual review: before 113/101/32 and after 113/101/32/2/5/108/selected/isolated/reassembled/mobile. Clipping and clutter reduced; residual edge clipping and AABB overlaps remain.

## 6. Explicitly not claimed

- No new geometry, PBR re-authoring, measured assembly drawings, animation FPS benchmark, or complete zero-overlap guarantee.
- No screenshot, animation test or browser validation is claimed beyond the captures and suites listed above.
- Long-form prose/quiz/part descriptions remain English by design; language switch still resets a slider's runtime value (pre-existing, out of scope).
- Remote Drive copies were not downloaded/read after v3.4; verification used re-listed IDs plus local content checks.
