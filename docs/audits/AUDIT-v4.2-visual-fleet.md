# AUDIT v4.2 — full-fleet visual audit (74 models × 2 states)

**Date:** 2026-11-17 · **Scope:** every model (lectures 1–36, heritage 101–114, robotics 201–224), default **and** exploded states
**Deliverable:** `js/models/cad-detail.js` (4 rules corrected) · Evidence: `shots-v42.zip` (148 captures + sheets + gallery)

## 1. Method

1. Captured all 74 models in the default iso state (`audit-v42/{lec,rob,her}-NNN.png`) and all 74 again with the disassembly engaged at 85% (`audit-v42/expl-NNN.png`) — 148 screenshots, zero page errors.
2. Reviewed every capture via contact sheets and default-vs-exploded comparison sheets (same-turn human review).
3. For every suspect, dumped the world-space mesh inventory tagged by owning part (type, segments, colour, world centre + size) to separate model-owned geometry from detail-layer geometry.

## 2. Findings (all one class — recipes sized from oversized part bounding boxes)

| Model | Defect | Root cause | Fix |
|---|---|---|---|
| HER-105 pump | 2 giant grey rings (Ø 2.68) + a fake Ø 2.02 cylinder floating right of the machine; Ø 1.61 rings around both pistons; Ø 1.42 ring at the valves | `pipes`/`pistons`/`valves` parts span the whole machine, so `flangedPipe`/`pistonRings`/`valveSpring` sized hardware around thin pipes instead of the pipe body | drop all three rules — the crank/gears/paddle carry the mechanical story |
| HER-112 water clock | Ø 1.29 ring pair + fake Ø 0.97 cylinder hovering over the fountain | `pipes`+`jets` same oversized-bbox failure | drop both; keep the valve spring |
| HER-113 six-cylinder pump | Ø 4.75 grey disc floating above the header | `header` is a long pipe spanning the machine; its flanges became a disc bigger than the whole pump | drop `header` rule; cylinders keep hoop bands, camshaft keeps crank, wheel keeps hub |
| HER-104 windmill | grey square plates floating beside the falling grain | `hopperDetail` grafted onto the `grain` animation group (a falling-grain stream, not a hopper) | drop `grain` rule; shaft/millstones keep flanges + gear teeth |

Explicitly reviewed and **kept** as correct: 104 shaft flanges (Ø 0.38 on the shaft), 106 aqueduct flanges (Ø 1.26 on the conduit), 107 condenser flanges (Ø 1.32 on the coil column), 113 cylinder hoops (Ø 1.33), all robotics detailing, lectures 1–36 (strata panels on geology models are semantically right).

## 3. Verification

- Re-captured 104/105/112/113 default + exploded; before/after sheets reviewed — all floating hardware gone, machines read correctly in both states.
- `r-v36-geometry.mjs`: **50 models — BAD 0, ERRORS 0** (210 steps, 419 pickables).
- `r-v34-controls.mjs`: **ERRORS 0**. `rob-audit.mjs`: **24/24 ERR=0**.
- Syntax: cad-detail.js OK.

## 4. Fleet census after fix

All 74 default views clean · all 74 exploded views clean · no page errors on any capture · explode fits 1.22–2.05, leader lines 6–48, all HUDs healthy.
