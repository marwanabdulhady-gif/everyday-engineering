# v3.6 geometry audit — research-led model sophistication pass

**Status: implemented, evidenced and regression-tested (2026-11-15).** The research and prioritisation sections below are preserved; section 7 records what was actually built.

**User direction:** *"the lectures 3d models are naive and basic not as sophisticated and complex as they are supposed to be, search first for similar 3d models and improve the models."* Clarified scope: **all 50 models**, **more CAD/realistic detail while keeping the existing colours and identity**, and **new tagged parts are allowed where a reference justifies them**.

## 1. Research performed first

Comparable interactive and engineering 3D references were searched before editing geometry:

| Reference | What it contributes | Source |
| --- | --- | --- |
| Three.js energy lesson / pop-up-book cutaway | Procedural, no external GLB/OBJ, qualitative cutaway + staged choreography | [1](https://xiaohu.ai/en/article/techartist-3d-energy-teaching-guide/) |
| Interactive cutaway jet engine / watch prompts | Assembled, cutaway, x-ray, exploded modes; individually distinguishable mechanical components | [2](https://www.tripo3d.ai/3d-prompts/categories/interactive-3d) |
| Sketchfab four-stroke engines | 78k–318k triangle engines; pistons, valves, crankshaft, rigged motion | [1](https://sketchfab.com/3d-models/4-stroke-engine-437ad888afff4c48abc58246713d8ff0), [4](https://sketchfab.com/3d-models/rigged-4-cylinder-engine-free-e14ebe68273d49a3becda6802270b4b0) |
| Truss bridge erection sequence | W/MC/L sections, gusset plates on both sides, bolts, top-chord lattice, girders, deck beams | [1](https://www.bgstructuralengineering.com/HmwrkDwg/TBridge/Tbridge.htm) |
| Parametric involute gear systems | Real tooth profiles, centre distance, backlash, shafts, bearing bores, housing | [1](https://siliconwit.com/education/code-based-mechanical-design/involute-gear-systems/) |
| Interactive house explorer | Layer toggles, cutaway, exploded floors, room selection, dimensioned assumptions | [1](https://github.com/HensalDeon/3D-HOME), [2](https://github.com/tunu7/house3d) |
| House construction simulator | Footings, framing, panels, ducts, fixtures, insulation, clash detection | [3](https://engineersuniverse.com/webapps/house-construction-sim) |
| Wastewater / treatment plant models | Clarifiers, aeration tanks, diffusers, pipes, concrete walls | [1](https://www.turbosquid.com/Search/3D-Models/wastewater), [3](https://studio.tripo3d.ai/3d-model-gallery/wastewater) |
| Al-Jazari elephant clock reconstruction | Ball channels, 30-tooth hour wheel, selector, float, pulley, scribe, dragons, phoenix | [1](https://aljazaribook.com/en/2025/06/06/the-elephant-clock-is-back-the-wheel-of-hours/), [2](https://muslimheritage.com/the-machines-of-al-jazari-and-taqi-al-din/) |
| Planispheric astrolabe | Mater, rete, rule, alidade, throne, graduated limb, climate plates | [1](https://sketchfab.com/3d-models/planispheric-astrolabe-f6dac1748e964711ad4331767317d7b9) |
| Sistan / Persian windmill | Vertical-axis rotor, six/eight sails, shroud wall, deflector, millstones | [1](https://youblob.com/us/blueprints/building-persian-windmill-first-wind-powered-machine), [5](https://academic.hep.com.cn/fme/article/2017/2095-0233-2095-0233-12-3-389.shtml) |

Visual pulls saved under `/home/user/image-search/`: engine cutaways, truss CAD/gusset plates, elephant-clock reconstructions, astrolabe rete/mater. They are used as **shape references only**; no external mesh, texture, font, or runtime asset is imported.

## 2. Actual project inventory inspected

- 50 live factories: `js/models/lec-01.js`, `set1.js`…`set6.js`, `heritage-a.js`…`heritage-d.js`, `heritage-parts.js`; registry `js/models/index.js`.
- Shared toolkit `js/core/toolkit.js` exposes `box / cyl / sph / torus / cone / plane / extrude / tube / mesh / mat / flow / label / arrow / dashed`.
- Static primitive census: e.g. `set6.js` has 29 `box`, 2 `torus`, 2 `tube`, 1 `extrude`; `set5.js` has 13 `box`, 2 `torus`, 1 `tube`; heritage files are also dominated by box/cyl/sph.
- Deduplicated part-title inventories are in `/tmp/ee-test/parts50.json`; the authoritative runtime pickable inventory is `/tmp/ee-test/baseline36.json` (409 original pickables). `js/data/explosions.js` now has 50 provisional plans / 210 steps; `EE_AUDIT()` / `EE_PART_DETAIL()` expose runtime state.
- v3.5 already fixed exploded-view transforms, staged playback, camera fit, quality tiers, Arabic/RTL, responsive HUD and regressions. This pass targets **geometry**, not another viewer rewrite.

## 3. What looks naive / unrealistic

| Priority | Finding | Evidence |
| --- | --- | --- |
| **P0** | Gears are cylinders with rectangular box teeth, not involute profiles; no hub bore, keyway, bearing cap or shaft shoulders. | `set5.js` `gearMesh()` |
| **P0** | Four-stroke engine is a transparent bore + one piston + one box rod + two cone valves; no rings, wrist pin, head bolts, cooling fins, cam, journals or counterweights. | `set5.js` L26 |
| **P0** | Truss bridge members are plain 8-segment cylinders; no W/L-sections, gusset plates, bolt rows, lattice or built-up top chord. | `set6.js` `strut()` / L32 |
| **P1** | Walls/envelopes are single slabs; no studs, plates, fasteners, layered edges, service penetrations or section-cut logic. | `set1.js` L2–L5 |
| **P1** | Pipes/tanks/vessels are smooth primitives; no flanges, bolt circles, stiffener bands, manways, gauges or saddle supports. | sets 2/3/5/6, heritage |
| **P1** | Wheels/turbines/sails are simple torus/cylinder; no hub, spokes, blade roots, rim bolts, tread or bearing detail. | sets 5/6, heritage 104/106/113 |
| **P1** | Heritage instruments lack the graduated limbs, 30-tooth wheels, rete pointers, ball channels, condenser coils and calibrated arcs documented in the references. | heritage-a…d |
| **P2** | Repeated detail would cause draw-call blow-up if added naively; must be instanced/shared and bounded. | toolkit `mat()` is cached/shared |
| **P2** | New tagged parts would change the part tray and explosion catch-all; Arabic strings and audits must be updated. | `i18n.js`, `explosions.js`, `EE_PART_DETAIL()` |

## 4. Recommended improvements, in priority order

1. **P0 reusable CAD primitives:** involute gear, W/L/MC structural sections, gusset plate with bolt holes, hex bolt/rivet instancing, flanged pipe, piston rings, valve spring, crankshaft journals/counterweights, bearing caps.
2. **P0 per-model application:** engine 26, gear train 27, bridge 32, house/wall 2–5, drivetrain 28, six-cylinder pump 113, elephant clock 101, astrolabe 103, Sistan windmill 104.
3. **P1 domain detail:** layered wall build-ups, vessel bands, blade hubs, graduated dials, meridian bands, bound pages, chassis/axle detail, vent slots, network ports, hopper ribs.
4. **P1 all 50 coverage:** every model gets at least one research-driven detail recipe; no model is skipped.
5. **P2 justified new parts:** a small number of new selectable parts where the reference clearly names a component (e.g. piston rings, gusset plates, ball channel). Existing ids stay the backbone; catch-all explosion step absorbs new ids; Arabic DICT is extended.
6. **P2 QA:** all-JS syntax, 50-model regression, part-count audit, before/after screenshots, Arabic/RTL check, Drive sync.

## 5. Constraints carried forward

- No rebuild from scratch; no external GLB/OBJ/HDRI/font/CDN; no new dependency.
- Preserve original identity, proportions, mechanical structure, design language, colours, hierarchy, sliders, story mode, Arabic/RTL and all 50 part ids unless a new part is explicitly justified.
- No generic placeholders, random explosion directions, one identical explosion pattern, transform drift, or performance sacrifice for effects.
- Reversible exact transforms: v3.5 home registry and delta-based explosion remain authoritative.
- Provisional metadata stays; research images inform shape only, not invented specifications.
- Do not claim screenshots, animation tests, browser validation or Drive sync unless actually performed.

## 6. Deferred

Full PBR texture authoring, measured CAD dimensions, physics simulation, mesh-level collision, new lecture content, and replacing the procedural style with downloaded assets. These would violate identity/performance constraints or exceed the available evidence.

## 7. Implementation, evidence and validation

### Files changed
| File | Change |
| --- | --- |
| `js/models/cad-detail.js` | New. 20 reusable procedural CAD-detail recipes, 50 per-model rule sets, 10 justified tagged-part definitions, diagnostic `EE_CAD_REPORTS` / `EE_CAD_ROOTS`, safe non-renderable detail containers for legacy param loops. |
| `js/models/index.js` | Wraps each factory's `build` once with `enhanceModel()`; `?nocad=1` diagnostic bypass. |
| `js/data/explosions.js` | v3.6 header; 5 new explicit stages for the 10 new ids; 205 → 210 steps; no wildcards. |
| `js/core/i18n.js` | 25 new `DICT` entries: 10 titles, 10 descriptions, 5 stage captions in Arabic. |
| `README.md`, `CHANGELOG.md` | v3.6 sections, project map and verification summary. |
| `AUDIT-v3.6-geometry.md` | This implementation/validation section. |
| `v36-before-after.html`, `shots-v36/`, `shots-v36.zip` | Self-contained before/after gallery, 43 PNGs, archive. |

### Coverage
- **50 / 50** models enhanced; every one of the **409** original runtime pickables receives at least one research-driven recipe, with a fallback fastener grid for safety.
- **10** new tagged parts on models 26, 27, 32, 101 and 103 raise runtime pickables to **419** and disassembly stages to **210**.
- Existing part ids, titles, texts, colours, proportions, sliders, story mode, Arabic/RTL, home transforms, staged playback and camera presets are preserved.

### Verification logs
| Log | Result |
| --- | --- |
| `final-v36-geometry.log` | 50 models · 210 steps · 419 pickables · BAD 0 · ERRORS 0 |
| `final-v36-explode.log` | 50/50 · 106 AABB pairs before → 16 remaining · 501 nudges · BAD 0 · ERRORS 0 |
| `final-v36-controls.log` | Staged playback, reverse, cycles, views, Arabic RTL, mobile · BAD 0 · ERRORS 0 |
| `final-v36-v34-regression.log` | Models 1/32/101/113 · BAD 0 · ERRORS 0 |
| `final-v36-v32-core.log`, `final-v36-v32-story.log` | Core routing, Arabic, heritage, story, shortcuts · ERRORS 0 |
| `final-v36-v34-controls.log` | Full control surface · ERRORS 0 |
| `final-v36-v32-models.log` | Four batches covering all 50 models · BAD 0 · ERRORS 0 |
| `final-v36-v34-models.log` | 50/50 plan regression · BAD 0 · ERRORS 0 |
| `final-v36-capture.log` | 43 shots · 0 console/page errors |
| `final-v36-arabic.log` | 7 Arabic chips; `حلقات المكبس` and `ذراع التوصيل` present |

### Visual evidence
`v36-before-after.html` pairs original v3.5 (`?nocad=1`) and enhanced v3.6 assembled/exploded states for models 1, 7, 26, 27, 32, 101, 103, 104, 108 and 113, plus isolated `piston-rings`, isolated `gusset-plates` and the Arabic part tray. Reviewed outputs show involute-like gear teeth and lightening holes (27), W-section chords with gusset plates and bolt heads (32), layered/graduated internal clock detail (101), rete pointers and limb graduations (103), and piston-ring/valve-spring/cooling-rib detail (26).

### Still not claimed
No measured CAD dimensions, PBR texture authoring, physics simulation, mesh-level collision, FPS benchmark, downloaded mesh assets, or zero final-state AABB overlap. Provisional explosion metadata remains. Long-form prose remains English by design; language switch resets runtime explode/geometry state. Canonical Drive sync for v3.6 is **complete**; active and trashed IDs are recorded in `SYNC-PENDING.md`.
