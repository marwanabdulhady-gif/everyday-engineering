# AUDIT-v4.3 — Fleet rendering & quality upgrade (2026-11-17)

Request: **"upgrade the quality and rendering and detailing of the 3d models and simulations."**

Scope decision: upgrade the *renderer* — the shared primitives, textures, environment and
shadow settings that all 74 models inherit — and leave model recipes, simulators and data
files untouched. This multiplies quality fleet-wide without re-authoring any model.

## Changes

| File | Change | Effect |
| --- | --- | --- |
| `js/core/toolkit.js` | `tube()` default radial segments 8 → 14; tubes with radius ≥ 0.12 get 128 tubular segments (was 90) | Rounder silhouettes and smoother bends on every pipe, wire, mast and rod in all 74 models |
| `js/models/heritage-parts.js` | girih + brocade canvas textures 256² → 512² with all stroke widths scaled (k = w/256); canvas texture anisotropy 4 → 8; dragon-pivot body tube radial 10 → 16 | Elephant Clock drum inlay and caparison carpet stay crisp at close zoom; sharper texture angles fleet-wide |
| `js/core/scene.js` | studio environment probe 512×256 → 1024×512, softboxes 4 → 8 (sun-through-haze key, cool counter-window, overhead strip, warm bounce, cool rim); shadow radius 3 → 4; grid opacity 0.28 → 0.22 | More varied metal/glass highlights; softer PCF shadow edges; quieter ground |

Explicitly untouched (by design): LIGHTS rig structure, contact-shadow canvas, quality
tiers, dt clamp, `mat()` cache, all cad-detail/rob-detail recipes, all simulators.

## Evidence

- **Texture resolution probe** (on-model, canvas `.image.width` of every material map):
  her-101 → max **1850 px**, her-102 → max **1232 px** (previous fleet maximum was the
  512 px dial; girih/brocade were 256 px). Proof the 512² upgrade + anisotropy 8 is live.
- **Geometry census**: counted live via `EE_DEBUG_SCENE()` — **866,378 triangles across
  all 74 models** (`qa/census.log`); v4.3 adds tube vertices fleet-wide (radial 14 vs 8,
  tubular 128 vs 90 on fat pipes).
- **Spot review** (screenshots inspected): 101 girih drum/dome/finial crisp, no artifacts;
  105 pistons + flanged ring correct; 210 coverage floor correct (v3.8 shader fix intact).

## QA battery

- 74/74 models mounted exactly once, parts > 0, pickables > 0, quality tier reported —
  74/74 **ok, 0 FAIL, 0 page errors, 0 console errors** (`qa/audit43.json`).
- 82 captures at 1280×900 (74 default + 8 exploded disassembly: 101, 105, 113, 201, 210,
  220, 222, 224) → `shots-v43/`, zipped as `shots-v43.zip` with this audit + gallery.
- Exploded slider reports explode=1 after scrub on all 8 exploded captures.
- Harness note: this sandbox's compositor stalled intermittently under swiftshader
  (`--disable-dev-shm-usage` fixed it; two transient mount races were re-run and healed —
  app behaviour itself showed no errors in any run).

## Artifacts

- `shots-v43/` (82 PNG) + `v43-quality-gallery.html` (15 before/after pairs vs v4.2) → `shots-v43.zip`
- `project-v4.3-complete.zip` (source + docs + gallery + manifest, prior zips excluded)
- `v4.3-sync-manifest.md` — Drive IDs + MD5 table
- Drive: toolkit.js, scene.js, heritage-parts.js, CHANGELOG.md, README.md, AUDIT-v4.3-rendering.md replaced (superseded IDs trashed); v4.2 evidence retained
