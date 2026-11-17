# AUDIT v4.1 — The rectangle artifacts (heritage collection)

**Date:** 2026-11-16 · **Trigger:** user report with screenshot (`uploads/image-1.png`, Elephant Clock / heritage-101)
**Deliverables:** `js/models/cad-detail.js`, `js/models/heritage-parts.js` · Evidence: `shots-rob/v41-heritage-gallery.html`

## 1. Identification (what the user asked: "what is that?")

| Artifact in screenshot | Actual geometry | Source |
|---|---|---|
| Tall salmon/red slabs flanking the castle dome | `ribbedHousing` on part `castle`: 6 rib boxes + 2 end flanges **0.20 × 2.38 × 2.24** at x = ±1.25, painted `D.steelDark` (salmon under the studio lights) | v3.6 `cad-detail.js` MODEL_RULES[101] |
| Red lattice band at the base | the castle's own girih-textured drum (`CylinderGeometry(0.94,0.94,1.24,8)`), previously half-buried behind the rib walls | model itself (correct) |
| Grey coil stacks on figures | `ribbedHousing` on `scribe` / `sultan` / `mahout` | v3.6 rules |
| Giant grey ring around the elephant | `vesselBands` girdle tori on `elephant` (r ≈ 1.81) | v3.6 rules |
| Long brown plank beside **every** heritage model (also in other captures, incl. lectures 102–114) | plinth's brass nameplate backing plate `3.5 × 0.42 × 0.035` at z = −d·0.42: the caption pill (≈6.9 units wide) hides all but its bare tips | `heritage-parts.js` `plinth()` |

Root cause (class): the v3.6 detail layer matched parts **by id and bounding box only**, with no notion of figurative vs machine geometry. Recipes chosen for industrial parts (ribs, girdles, flanges, blades, plate stacks, bolt fields) were applied to castles, figures, birds, arches, globes, glass and cloth. Confirmed by isolation: `?nocad=1` (original geometry) renders clean; a cad-vs-nocad mesh inventory diff (270 → 285 meshes) and a pixel-perfect page diff pinpointed both the layer's additions and the plinth plate (present in both modes, scene-graph elimination → `plinth()`).

## 2. Fix

### `js/models/cad-detail.js` — heritage rules rebuilt (101–114)
- Removed on figurative/architectural parts: `ribbedHousing` (castle, alembic, figures, portal, pilot, cucurbit/receiver flasks), `vesselBands` (elephant, flasks, basins, beaker, reservoir), `bladeHub` on birds (falcon/phoenix/wings), `layeredPanel` (screen, tower shells, tail, hill, field), `structuralSection` (arch ribs, scalpel/forceps instruments), `ventSlots` (rays/air), `meridianBands`/`boundPages`/`hopperDetail` where they misread.
- Kept where machine/instrument vocabulary is correct: graduated dials (101 dial 30t, 102 aperture, 103 mater/alidade, 108 compass, 114 scribe/arc), millstone gear teeth (104), pump kinematics (105 paddle/gears/crank/pistons/valves/pipes), flanged pipes on real pipework (104 shaft, 105/106/107/112 pipes, 113 header), blade hubs on actual waterwheels (105/106 paddle, 113 wheel 10-blade), pot bands on 113's cylinders (count:3), crank on camshaft (113), valve spring (112 valve), bound pages on the actual manuscript (111).
- `fallback: false` on all 14 entries — the `fastenerField` "no part left untouched" fallback was floating bolt fields on figures, the globe (108 stand), the arch (109 apex), the instrument tray (111), glass vessels (112/114 float). Also hardened: the last-resort `ribbedHousing` fallback now respects the flag.
- Plan-referenced `add` detail parts kept intact: 101 `ball-channel` + `trip-lever`, 103 `rete-pointer` + `graduations` (both claimed by explosion steps 420/444, AR labels present in i18n).

### `js/models/heritage-parts.js` — plinth nameplate removed
The caption sprite alone carries the title; the narrower brass backing plate (plus its gold trim rail) behind it was removed with an explanatory comment. Heritage-only helper — lectures/robotics unaffected (grep-verified).

## 3. Per-model review (14/14 re-rendered, final state)

| # | Model | Verdict |
|---|---|---|
| 101 | Elephant Clock | clean — castle, figures, dial, elephants all read; matches nocad reference |
| 102 | Camera Obscura | clean — chamber now coherent, dial tick ring only |
| 103 | Planispheric Astrolabe | clean — rete/graduations adds render correctly |
| 104 | Windmill of Sistan | clean — tower clear; only model-owned grain dots remain |
| 105 | Reciprocating Pump | clean — rings/gears kept where they read as pump hardware |
| 106 | Noria | clean |
| 107 | Alembic Still | clean — still column reads correctly |
| 108 | Silver Globe | clean — nuts removed from globe surface |
| 109 | Pointed Arch & Vault | clean — I-beams gone; air nuts removed (rules emptied) |
| 110 | Flying Machine | clean |
| 111 | Surgery Kit | clean — tray nuts removed |
| 112 | Water Clock (Elephant) | clean — float-ring nuts removed |
| 113 | Al-Din cylinders | clean — hooped cylinders + flanged header kept (machine part) |
| 114 | Water Stills | clean — beaker nuts removed |

## 4. Regression battery (final)

- `r-v36-geometry.mjs`: **50 models — BAD 0, ERRORS 0** (210 steps, 419 pickables). Harness criterion updated for v4.1 policy: heritage 101–114 intentionally recipes only instrument/machine parts; the v3.6 "every tagged part gets a recipe" check applies to lectures 1–36 only. Structural checks (taggedBefore/After, adds, ids, steps, counts) unchanged and green.
- `r-v34-controls.mjs`: **ERRORS 0**; Arabic sheet RTL intact.
- `rob-audit.mjs`: **24/24 ERR=0** — robotics untouched (no robotics/lecture entry sets `fallback: false`; the gate change only guards the heritage entries that opt out).
- CAD spot-checks on the flagged lectures 10/18/33/35/36: correct (strata panels = geology layers; vent slots on the burner housing = machine part).
- Syntax: both changed files OK.

## 5. Drive sync (v4.1)

MD5-verified uploads, superseded trashed, manifest `v4.1-sync-manifest.md` (root): see manifest for the ID table. Changed sources: `cad-detail.js` (models), `heritage-parts.js` (models). Changed docs: README, CHANGELOG, AUDIT-v4.1, gallery, shots-v41.zip, project-v4.1-complete.zip.
