---
name: anatomy
description: Turn any machine, mechanism or engineering concept — or a whole textbook chapter — into an interactive isometric cutaway explainer. A true 3D model drawn as a self-assembling technical illustration (hairlines, hatched saw-cuts, silhouettes), driven by exact kinematics and a calibrated physics model, with WebGL particles for gas, flame, water, steam and arcs, live engineering readouts, charts, and action-mapped lessons — shipped as one offline HTML file that also exports SVG. Use when the user types /anatomy, says "explain how X works, interactive", asks for a cutaway, exploded view, engineering simulation or explainer, or wants to turn a course or textbook chapter into live simulations.
---

# /anatomy — engineering explainers you can take apart

```
/anatomy explain how a big airliner turbofan makes thrust, interactive
/anatomy explain why a disconnector must never break current, interactive
/anatomy chapter: Shigley ch.13 spur gears        ← textbook mode (section 9)
```

You are building a **No. NN** plate in a series: a card with a living cutaway drawing on the left, a serif title, one huge number and a control or two on the right, and a lesson strip underneath. The drawing **assembles itself part by part** ("37 of 64 parts · 1,204 of 3,310 lines"), then the machine **runs**, and the learner **does** things to it: throttles it, pauses it, scrubs it, explodes it, changes a design parameter. Every number on screen comes from a real equation.

The reference implementation is **`examples/four-stroke.html`** (No. 01, a single-cylinder four-stroke engine: 56 parts, 5 lessons, calibrated Otto cycle). **Always start from a copy of it.** Its numbered `/* === N. === */` sections are referred to below as §N. The engine (§0, §1, §4–§7, §10–§12) is reusable as-is. Per machine you rewrite §2 (physics), §3 (parts), §8 (lessons) and §9 (readouts), plus the header text.

---

## 0. The contract (non-negotiable)

1. **True geometry, not a picture.** Parts are real closed 3D polyhedra in millimetres, positioned by real kinematics. The drawing is a projection, so orbit, explode, X-ray, hover-picking and SVG export all come free. Never hand-draw an isometric SVG; it can't move correctly.
2. **Every number is earned.** Dimensions come from a datasheet or a textbook, or are clearly labelled as representative ("a 500 cc single"). Every readout is computed from the state each frame. Calibrate the physics model in Node *before* wiring the UI (§6 of this skill), and state in the page footer what kind of model it is ("calibrated cycle model, not a datasheet").
3. **Exact kinematics.** Slider-cranks use the exact formula, not a sine. Gear ratios match tooth counts. A 2:1 cam drive turns at exactly half speed. Lift profiles match the cam that is drawn.
4. **Action over exposition.** Each lesson centres on one thing the learner must *do* that changes a number they can see. If a lesson can be completed by reading, rewrite it.
5. **One file, works offline.** HTML + inline CSS/JS. The only external request is Google Fonts, with system fallbacks. No three.js needed: the renderer is ~250 lines of Canvas 2D, and the FX layer is raw WebGL with a Canvas 2D fallback.
6. **Accessible and calm.** Respect `prefers-reduced-motion` (skip the build-up, start paused). Support light and dark themes through CSS tokens. Keyboard: Space plays/pauses, arrow keys change lesson. At phone width there's no horizontal scroll and leader labels default to off. Live regions on the readout and the lesson.
7. **Honest simplification.** Say what's simplified in the part description or the footer: "single-zone model", "valves shown unsectioned per drafting convention", "cover shown as a phantom".

---

## 1. The look

| Element | Spec |
|---|---|
| Page | `--bg` warm off-white `#f5f5f2`; centred card `--card` white, 4 px radius, very soft two-layer shadow, max-width 1240 px |
| Card head | Left: grey chip `/anatomy <prompt as typed>`, with the command in bold ink. Right: three layer indicators, `● Vector ● WebGL ○ 3D` (filled = active). WebGL toggles the FX; 3D lights up once the user orbits and resets the view when clicked |
| Stage | Left column, `min(68vh, 640px)` tall. Two stacked canvases: `#cv` (vector drawing) and `#fx` (WebGL particles, `pointer-events:none`). Tool chips bottom-left (`X-RAY · LABELS · EXPLODE ▬ · REBUILD · SVG ↓`) in 10 px uppercase mono. Hint bottom-right in 11 px grey |
| Side column (300 px) | `No. 01` (11 px grey) → title in **EB Garamond 38 px**: a noun on line 1, *italic grey qualifier* on line 2 ("Turbofan / *ground run*", "Power / *station*") → kicker `Label · **state**` → **the big number** in EB Garamond 72 px, tabular lining figures, with an italic grey unit (`kN`, `m`, `rpm`, `bar`) → a 3 px meter bar (segmented by part group during the build) → an 11 px sub-line of secondary values (`N1 94.8 % · TGT 858 °C`, `1.12 kA · slow motion ×1/2`) → sliders with tiny end labels (`Idle … Take-off`) → small charts |
| Lesson strip | Under the card: a boxed mono number `01`, then **bold sentence** + grey instruction ("**Another line, another machine.** Open a disconnector on load."), a paragraph with inline `code` equations, checkbox tasks, and progress dashes with Back/Next |
| Drawing | Hairlines 0.8 px in `--line`. Faces nearly white, Lambert-shaded from upper-left (`face-lo → face-hi`). Saw-cut faces hatched at 45°. Phantoms (covers, oil, coolant) translucent and tinted. The highlight colour is a single accent (`--accent` burnt orange) for hovered or lesson-focused parts. No other colour on metal |
| FX colours | Intake/cold `--gas-in` blue · flame `--gas-flame` → `--gas-hot` orange · exhaust/spent `--gas-ex` warm grey · spark/arc `--spark` pale blue-violet · water `--coolant` · oil `--oil` |

Typography: `EB Garamond` (titles and the big number), `Inter` (UI), `JetBrains Mono` (labels, chips, chart captions). The CSS token block in the example (`:root`, dark media query and `[data-theme=dark]`) is the canonical palette. Copy it verbatim.

---

## 2. Workflow

Work through the phases in order. Each phase ends with something concrete. Don't start geometry before phase 2 exists.

### Phase 1 — Engineering brief (write it as a comment block at the top of §2)

```
MACHINE      CFM56-class high-bypass turbofan, ground run (representative)
PRINCIPLE    Thrust = ṁ_core(v_jet,core − v0) + ṁ_bypass(v_jet,fan − v0); BPR ≈ 5.5
KEY DIMS     Fan Ø 1.73 m · 36 blades · 1 fan + 4 LPC + 9 HPC stages · 1 HPT + 4 LPT · length 2.6 m
OPERATING    N1 0–104 %; take-off thrust 120 kN; TGT idle 450 °C → T/O 900 °C
STATE VARS   throttle → N1 → ṁ, π_fan, π_overall → T4 → thrust, TSFC
EQUATIONS    (list every equation the readouts use, with symbols and units)
CALIBRATION  targets the model must hit (T/O thrust ±5 %, idle thrust ≈ 5 %, TGT curve shape)
SIMPLIFIED   single-spool map approximation, no bleed, ISA sea-level static
SOURCES      textbook + chapter, or datasheet, or "representative"
```

Pick **one** concrete instance with real numbers ("86 × 86 mm, 500 cc"), not "an engine".

### Phase 2 — Learning design (action mapping)

Write 4–6 rows. Every lesson must have all five columns:

| Objective (what they can do after) | Misconception it breaks | The interaction | Task predicate (code) | Readout while doing it |
|---|---|---|---|---|
| Predict piston position from crank angle | "At 90° the piston is halfway" | Pause, scrub to 90° | `!S.playing && c>=88 && c<=92` | piston travel 49.6 mm (not 43) |
| Explain why the cam turns at half speed | "Every turn is a power stroke" | Watch 720°, find valve overlap | `S.watched>=720`; both lifts > 0 | cycle angle, both lifts, "OVERLAP" |

Rules:
- Lesson 1 is always **"Meet the machine"**: hover three parts and explode the assembly. Leader labels show only here.
- The **aha numbers** must be computed, then written into the lesson text. Run the model and check that the prose matches it (e.g. "49.6 mm, 6.6 mm past mid-stroke").
- The last lesson always connects a **design parameter** to **performance** (CR → efficiency, BPR → TSFC, gear ratio → torque, wire gauge → loss).
- Task predicates latch: once true, they stay ticked (`S.got[lesson][i]`).

### Phase 3 — Part manifest (bill of materials)

Write the manifest as data before writing any geometry. Target **40–120 parts**: under 40 looks like a toy, and past ~150 the painter's sort slows down and labels collide.

```
id        name               group    layer  primitive                         dims (mm)                 motion                explode     desc (≤ 2 sentences, contains one number)
piston    Piston             piston   2      lathe(profile w/ ring grooves)    Ø86, pin→crown 30          z = zPin(θ)           [0,0,120]   "At 6,000 rpm it stops and reverses 200×/s…"
liner     Cylinder liner     block    1 cut  lathe tube 43–48, a0=0 a1=π       z 112→deck                 scales with deck(CR)  [0,0,70]    "Ø 86 mm bore, honed…"
```

Every `desc` should teach something: a number, a reason, or a consequence. "The piston." is a failure.

Assembly order = the `group` order, **structure first** (bench → frame/case → primary motion → secondary → covers → plumbing → small parts). That order becomes the build-up animation and the segmented meter.

### Phase 4 — Geometry (§1, §3)

**Coordinates.** Millimetres, right-handed, **Z up**. Put the principal rotating axis on X through the origin (crank, rotor, fan shaft). The **cutaway plane is y = 0** and the camera sits on the −y side, so every cut shell keeps only its y ≥ 0 half. Real dimensions only: if the machine is 2.6 m long, model it at 2600 mm. `fit()` scales the drawing to the stage.

**Primitives (all produce closed meshes with outward faces):**

| Builder | Use for | Notes |
|---|---|---|
| `lathe(profile, seg, o)` | anything turned: shafts, discs, pistons, valves, pipes, bolts (seg 6 → hexagonal head), nozzles, bearings | Profile `[[r,z,hard],...]`, walked **counter-clockwise in (r,z) with the solid on the left**. Solids start and end at r = 0. Tubes use `o.closed:true` with a loop. `o.a0/o.a1` give a partial revolution, auto-closed with hatched faces. `o.maxL` subdivides long segments (important for depth sorting). `hard=1` marks a crease ring |
| `extrude(shape, h, o)` | prismatic parts: crank webs, rods, cam lobes, brackets, blades (approx.), plates | Shape `[[x,y,hard],...]` in local XY, extruded along +Z from `o.z0`. Orientation auto-fixed. `o.secSide(k)` hatches side k |
| `box(x0,x1,y0,y1,z0,z1,'-y')` | walls, plates, frames, housings | `'-y'` hatches the y0 face (the saw cut) |
| `hull(points)` + `circ()` | the classic "two bosses joined" outline (con-rods, levers, crank webs, links) | Feed the result to `extrude` |
| `halfRing(Rb, ri, ro)` + `lathe(..., ALONG_Y)` | cut pipe elbows (half torus) | Mark flat segments `secSeg: i => i===n \|\| i===2n+1` |
| `lines(S)` on a part | springs (helix), belts, chains, cables, wires, field lines, rulers, dimension lines | Returns `[[p0,p1,width,colourToken?],...]` in local coords, rebuilt every frame |
| `bake(mesh, M, t)` | place or orient a mesh once | Use `ALONG_X`, `ALONG_Y`, `FACE_Y` remaps (all det +1, so winding survives) |

**The cutaway recipe.**
- **Housings** (block, casing, nacelle, stator frame) are `layer: 1, shell: true`, built as half-revolutions (`a0: 0, a1: π` for Z-axis lathes; `a0: −π/2, a1: π/2` after `ALONG_X`), or as boxes from y = 0 to y_max with `'-y'`.
- **Moving internals stay whole** (layer 2), following the drafting convention that shafts, pistons, valves, bolts and balls are not sectioned. They draw over the cut shells, which is exactly what a cutaway illustration shows.
- **Cavities in a cut face** (ports, passages, oil galleries, cooling holes) are thin `FACE_Y` extrusions at y = −0.2…−0.6 on **layer 1.5**, tinted `cavity`.
- **Phantoms** (`ghost: .1–.3`, optional `tint`) are for covers that would hide the mechanism (layer 3, drawn last) and for fluids (oil, coolant, water) that sit inside shells (layer 1, so internals still draw over them).
- **Side-mounted parts** that end up behind the housing when the camera crosses over (sprockets, belts, flywheels, pipes on ±X) get a layer *function*: `layer: D => D[0] > 0 ? 1 : 2`.

**Detail budget.** Pick three or four signature details and draw them properly (ring grooves, valve springs as helices, teeth marks moving on a belt, a timing mark on each sprocket, a pin bore visible on the skirt). Use `seg` 6–12 for bolts, 16–24 for small shafts, 28–48 for big discs. Hard edges only where a real crease exists, so cylinders get silhouettes rather than facet stripes.

**Parametric parts.** If a design parameter changes geometry (CR moves the head, gear ratio changes a wheel), drive it through `pose` (translate, or scale about a base plane: `M = diag(1,1,s)`, `t = z0(1−s)`) rather than rebuilding meshes.

### Phase 5 — Motion (§3 `update`, §10)

One state object `S` holds everything. Each frame does: advance time → `K = kin(S)` → every `part.update(S, K)` sets `this.pose = {M, t}` → render. **Poses only. Never mutate vertices.**

**Kinematics library — use the exact forms:**

| Mechanism | Pose recipe |
|---|---|
| Slider-crank | `zPin = r cosθ + √(l² − r² sin²θ)`, `φ = asin(r sinθ / l)`; crank `rotX(−θ)`; rod at crank pin `rotX(φ)`; piston `t = [0,0,zPin]` |
| Gear pair / train | `θ₂ = −θ₁·N₁/N₂` (external), `+` for internal; draw teeth so the counts match the ratio |
| Planetary | `ω_carrier = (N_s ω_s + N_r ω_r)/(N_s + N_r)`; planet spin `ω_p = (ω_r − ω_c) N_r/N_p` relative to the carrier |
| Cam & follower | lift(θ) sampled from **the same profile you extrude**; in this example both come from `liftAt()`, with lobe half-width = duration/4 in cam degrees |
| Four-bar | solve with Freudenstein, or circle intersection each frame; check the Grashof condition and say which class it is |
| Belt / chain | rebuild the path between the current pulley centres every frame (`beltPath`); tooth marks move at `θ·r_pitch` |
| Spring | helix from the fixed seat to the moving retainer, so it visibly shortens by the lift |
| Rotating field / AC | `θ_e = p·θ_m`; phase currents `I sin(ωt − 2πk/3)` drive FX intensity |
| Fluid level / piston pump | volume from kinematics → level or flow → particle speed |
| Switch / breaker contact | contact gap vs time; arc length = gap while I > I_chop (§7) |

**Time scale.** Real machines are too fast to see. Display a visual speed (≈0.3–1.8 rev/s), and **always print the slow-motion factor** (`slow motion ×1/63`) computed as real / displayed. Slow down further in lessons that need to be watched (×0.45 in lesson 3 of the example).

### Phase 6 — Physics model (§2)

1. Write `model(params) → table` **once per parameter change** and cache it by key, never per frame. Readouts index into the table.
2. **Calibrate in Node first.** Copy the function into a scratch `cal.js`, sweep the inputs, and tune 1–3 constants until the targets from Phase 1 are hit. The example's first pass gave 28 bar peak and 6.3 bar IMEP; recalibration (rise 3.1 → 4.6, burn start 350° → 343°) gave 60 bar at 15° ATDC and 12.4 bar, matching a real 10:1 NA engine. Write the calibration targets in the code comment.
3. Sanity-check the edges: idle ≈ 0 brake torque, zero throttle → negative, monotonic where physics says monotonic, peak power above peak torque, efficiency < Carnot.
4. Use textbook-standard correlations and name them in comments (Wiebe heat release; Heywood friction `fmep = 0.97 + 0.15N + 0.05N²` bar; polytropic n = 1.3; Darcy–Weisbach; Colebrook; Steinmetz; Shockley…).
5. Expose a QA handle: `window.__anatomy = { S, parts, model, kin }`.

### Phase 7 — FX layer (§6)

Particles are world-space points projected through **the same `proj()`** as the drawing, then drawn as soft round point sprites in one `gl.drawArrays(POINTS)`. Premultiplied alpha (`ONE, ONE_MINUS_SRC_ALPHA`) on light backgrounds, additive (`ONE, ONE`) in dark mode so flames glow. Cap at ~900 points. Fade the FX out while exploded (`S.exS > .04`). The Canvas 2D fallback must draw the same points.

**Make the particles carry the physics, not decoration:**

| Phenomenon | Particle design |
|---|---|
| Gas in a variable volume | Store each particle as *fractions* `(ρ, angle, w)` of the chamber and rebuild world position from the current crown and deck, so compression **visibly packs them**. Alpha rises with pressure |
| Charge exchange | Index-ordered fill: during intake, particles with `f < θ/180·0.93` turn fresh blue, and `f > 0.93` stay grey as residual gas. Exhaust removes them in the same order |
| Flame front | Burned if `distance(spark, p) < R_flame(x_b)`, with x_b from the Wiebe function; colour flame → hot → spent as T falls |
| Pipe flow | Particles carry an arclength `s` along a polyline path (`pathOf/along`), advance at a speed ∝ valve lift × rpm, and stand still (dim) when the valve is shut |
| Jet / exhaust plume | Spawn at the nozzle, velocity ∝ v_jet, spread angle 7–12°, colour by temperature; bypass stream cold blue, core hot orange |
| Water / steam | Blue points with gravity and a free surface; steam = grey points rising with growing size |
| Electric arc | Polyline jittered each frame between the two contacts, drawn as 3–5 point streams with bright cores; length = contact gap; violet in light mode, white-violet additive in dark |
| Current / field | Dots moving along conductor paths at speed ∝ I; field lines as `lines()` whose alpha ∝ \|B\| |
| Heat | Shift the part's `tint` toward `gas-hot` with temperature (exhaust header at full load) |

### Phase 8 — UI composition (§9, HTML)

- **The big number changes meaning per lesson.** It is the one quantity that lesson is about (rpm → piston travel → cycle angle → pressure → torque). The kicker names it, and its state word updates live (`full load`, `compression`, `knock risk`).
- During the build, the big number counts parts (`37 of 64 parts`), the meter is segmented by group, and the sub-line counts lines (`1,204 of 3,310 lines`). The kicker reads `Drawing · Complete` for ~1 s before going live.
- **Controls:** at most three persistent sliders (one operating input, one load or speed input, one design parameter that appears only in the lessons that use it), plus play/pause and a scrub slider for the cycle. Sliders get end labels.
- **Charts:** one state-space chart with a moving dot (p–V, T–s, h–s, torque–speed, B–H, I–V), plus one timeline strip (valve timing, phase currents, shift schedule). Draw in tokens and redraw every frame (they're cheap).
- **Leader labels** (lesson 1 only): two columns at the stage edges, sorted by y, minimum gap 17 px, elbowless horizontal leader to an accent dot on the part.
- **Tooltip** on hover: mono uppercase name in accent, then a one-to-two-sentence `desc`.

### Phase 9 — Lessons (§8)

4–6 lessons. Each has `{ t: 'Bold sentence.', a: 'Grey instruction.', b: html, cam: {az, el}, focus: [ids], cr?: bool, tasks: [[label, predicate], ...] }`.

Voice: plain, concrete, slightly conversational, physical verbs ("the piston lingers near the bottom and rushes over the top"). One equation per lesson, inline as `<code>`. A real number in every paragraph. Under ~90 words. End on the consequence, not the definition.

Camera: each lesson tweens to its own `cam` preset over 0.9 s, and `focus` tints the relevant parts in accent.

### Phase 10 — QA (always run it; never ship unscreenshotted)

Use the pre-installed Playwright Chromium with `--use-gl=swiftshader --enable-webgl --ignore-gpu-blocklist`. A ready script is in `qa/screenshot-matrix.js` (`node qa/screenshot-matrix.js /abs/plate.html /abs/outdir`), and `qa/calibrate-example.js` shows the Phase 6 calibration sweep.

1. **Screenshot matrix:** mid-build · built default · each lesson's key state · exploded 100 % · orbit (−40°, 50°) with X-ray · dark mode · 390 × 844 mobile full-page.
2. **Numeric asserts** via `window.__anatomy`: print the model at 4–6 operating points and check them against the Phase 1 targets.
3. **Lesson flow:** drive every task with real mouse and slider input (`locator.fill()` on ranges, `mouse.move` for hover) and assert that every task ticks. Check that the aha numbers in the prose match the readout.
4. **Console:** zero `pageerror`s. (SwiftShader "GPU stall due to ReadPixels" warnings are harmless.)
5. **Mobile:** `document.documentElement.scrollWidth === 390`.
6. **Visual checklist:** no internal part painted over by a phantom (if so, the phantom's layer is wrong) · no side part showing through a housing · hatch only on true cut faces · exploded view stays on-stage (camera pulls back by `1 + .55·exS`) · labels don't run off the bottom · numbers use tabular figures and never jitter width.

### Phase 11 — Delivery

- **Artifact:** publish the HTML (title = 2–4 words, e.g. "Four-Stroke Anatomy"; icon `engine`/`gear`/`bolt`).
- **Everyday Engineering site:** drop the file into `docs/galleries/anatomy/NN-slug.html` and link it from the gallery index. It needs no build step and doesn't depend on `vendor/three.bundle.js`.
- **React:** wrap the body in a component that mounts the HTML into a ref'd `<div>` and runs the IIFE inside `useEffect` with cleanup (`cancelAnimationFrame`, `ResizeObserver.disconnect`). Or embed the file with `<iframe srcDoc>`, which is simplest and keeps the page isolated.
- **Series:** increment `No. NN`. Keep the palette and layout identical across plates. Only the machine changes.

---

## 3. Renderer reference (§4–§5) — how and why it works

**Camera.** Orthographic projection with azimuth `a` and elevation `e`:
```
D  = ( cos e·sin a, −cos e·cos a,  sin e )   toward viewer (depth axis)
Xs = ( cos a,        sin a,        0     )   screen right
Ys = (−sin e·sin a,  sin e·cos a,  cos e )   screen up         (Xs × Ys = D)
screen = (cx + k·(w−Wc)·Xs,  cy − k·(w−Wc)·Ys),   depth = (w−Wc)·D
```
True isometric is a = 45°, e = 35.26°. The house default is **a = 34°, e = 26°**, slightly lower and more frontal so cut faces read. Orbit is clamped to a ∈ [−80°, 80°], e ∈ [6°, 80°], because a cutaway is meant to be seen from the cut side. `fit()` takes the model's bounding-box centre `Wc` and scales k₀ to 94 % width or 90 % height at the default camera.

**Why Canvas instead of live SVG.** Each frame re-sorts ~2,000 polygons. Reordering SVG DOM nodes at 60 fps is too slow, while Canvas 2D handles it in a few ms. The draw list is kept (`lastItems`) and serialised on demand into a real SVG with a hatch `<pattern>` (`SVG ↓`). You get the vector deliverable without the cost.

**Per frame, per part:** transform vertices `w = M·v + t + explode + drop` → project → transform the precomputed local normals by `M` → `front = n·D > 0` (backface cull; every mesh is closed, so this is exact) → for each front face, emit `{key, pts, edges, lam, sec}`.

**Silhouettes without facet stripes.** `finalize()` builds an edge→adjacent-face map once. An edge is drawn if it is **hard** (a real crease), **open** (no neighbour), or a **silhouette** (its neighbour faces away). Cylinders get clean outlines and crisp end rings with no longitudinal lines.

**Painter's algorithm with layers.** `key = layer·1e6 + mean vertex depth`, sorted ascending. Layers solve what pure centroid sorting can't for cutaways:
`0` bench · `0.5` mounts · `1` cut shells and in-shell fluids · `1.5` cavities on cut faces · `2` internals (unsectioned moving parts) · `3` phantoms. Within a layer, keep faces small (`maxL` subdivision on long lathe segments) so centroid order is right.

**Fill seams.** Fill each polygon, then stroke it once in its own fill colour at 0.7 px to hide anti-aliasing cracks. Then the hatch pattern for section faces, then the edges.

**Shading.** `colour = mix(face-dark, mix(face-lo, face-hi, .28 + .72·max(0, n·L)), tone)`, with L = norm(−0.35, −0.6, 0.72). Tints (oil, coolant, cavity) are mixed on top, and the accent mixes at 25 % for highlights. Use tone 1 for most metal, ~.45–.6 for rubber, rings and gaskets, ~.8 for sprockets.

**Picking.** Point-in-polygon over `lastItems` from front to back, skipping phantoms. The first hit is the part.

**Common bugs and fixes:**
| Symptom | Cause | Fix |
|---|---|---|
| Part inside a housing shows through its wall | it's on layer 2 but physically behind a cut shell | put it on layer 1 so it sorts with the shell, or give it a layer function by camera side |
| Phantom fluid paints over the piston | phantom on layer 3 | fluids inside shells go on layer 1; only covers go on layer 3 |
| Stripes along cylinders | longitudinal edges marked hard | only ring creases are hard; let silhouettes do the rest |
| Section face appears on a non-cut face | wrong `secSide` index after `extrude` reversed the shape | build boxes CCW (x0,y0)→(x1,y0)→…, and the y0 face is side 0 |
| Large faces sort wrong | centroid of a huge face | subdivide (`maxL`), split boxes, or move to a layer |
| Mesh renders inside-out | profile walked clockwise, or a det = −1 remap | walk profiles CCW with the solid on the left; use only the provided remaps |
| Explode flies off screen | fixed camera | `kk = k0·zoom/(1 + .55·exS)` |

---

## 4. Textbook mode — turning a course into a series

When the input is a chapter, a syllabus or a whole book:

1. **Concept inventory.** List every mechanism, device, cycle and phenomenon in the chapter, with the equations attached to each.
2. **Pick the machines.** One plate per *physical artefact that embodies a concept* (the concept "slider-crank kinematics" becomes the four-stroke engine). Merge concepts that share a machine; keep at most one plate per 10–15 textbook pages.
3. **Map the end-of-chapter problems to lesson tasks.** A worked example becomes a lesson where the learner reproduces the number with the sliders.
4. **Write a series manifest** (`anatomy-series.md`): `No. | machine | chapter § | key equation | signature interaction | FX | status`.
5. Build the plates in order of reuse: shared parts (bolts, bearings, shafts, gears) get copied between plates.

**Starter catalogue (mechanical / electrical / civil):**

| Course | Machine (plate) | Key equation | Signature interaction | FX |
|---|---|---|---|---|
| Thermodynamics | Four-stroke SI engine *(No. 01)* | η = 1 − CR^(1−γ) | change CR, watch the p–V loop | charge, flame, exhaust |
| Thermodynamics | Diesel engine | cut-off ratio, η_Diesel | inject later, watch peak p drop | spray, auto-ignition |
| Thermodynamics | Turbofan, ground run | F = ṁ_c Δv_c + ṁ_b Δv_b | throttle to T/O, change BPR | bypass/core jets |
| Thermodynamics | Rankine steam plant | η = (h₁−h₂−w_p)/(h₁−h₄) | raise boiler pressure, see the T–s diagram | water/steam |
| Thermodynamics | Vapour-compression fridge | COP = Q_L / W | change condenser T | refrigerant phases |
| Fluid mechanics | Centrifugal pump | H = (u₂c_u2)/g; affinity laws | throttle the discharge, walk the pump curve | water, cavitation bubbles |
| Fluid mechanics | Venturi meter / pitot | Bernoulli, Q = C_d A₂√(2Δp/ρ(1−β⁴)) | change flow, read the manometer | streamlines |
| Fluid mechanics | Hydraulic press / excavator arm | F₂ = F₁ A₂/A₁ | pump the lever | oil flow |
| Machine design | Spur/helical gearbox | ratio = N₂/N₁, Lewis bending stress | shift gears, see torque vs speed | contact-stress tint |
| Machine design | Planetary (Ravigneaux) gearset | Willis equation | lock members, read the ratio | — |
| Machine design | Ball bearing | L₁₀ = (C/P)³ | raise the load, life collapses | ball paths |
| Machine design | Disc brake / clutch | T = μ F r_eff n | squeeze, heat the disc | heat tint |
| Dynamics | Four-bar linkage | Grashof, Freudenstein | change link lengths, crank–rocker ↔ double-rocker | trace path |
| Dynamics | Centrifugal governor | ω² = g/h | load the engine, watch the balls rise | — |
| Dynamics | Flywheel / torsional vibration | E = ½Iω², f = (1/2π)√(k/J) | add inertia, smooth the speed ripple | — |
| Heat transfer | Shell-and-tube exchanger | ε–NTU | change flow rate, outlet T | hot/cold streams |
| Electrical machines | DC motor | T = kΦI, E = kΦω | load it, current rises, speed sags | current dots, field lines |
| Electrical machines | 3-phase induction motor | slip s = (n_s − n)/n_s | load it, slip and torque | rotating field |
| Power systems | Generator → transformer → disconnector | V₁/V₂ = N₁/N₂; arc on load break | open the disconnector on load | arc |
| Power systems | Circuit breaker (SF₆/vacuum) | current zero interruption | trip at peak vs at zero | arc quench |
| Manufacturing | Lathe | cutting speed v = πDN, MRR | feed and depth, chip and power | chips |
| Civil / structures | Truss bridge | method of joints | drive a load across, member forces | tension/compression tint |
| HVAC / buildings | Air handling unit | psychrometrics | change the mixing ratio | airflow |

---

## 5. Build checklist (copy into your todo list)

- [ ] Phase 1 brief written with sources and calibration targets
- [ ] Phase 2 action map: 4–6 lessons × 5 columns
- [ ] Phase 3 manifest: 40–120 parts, every `desc` carries a number or a reason
- [ ] Copied `examples/four-stroke.html`; replaced §2, §3, §8, §9 and the header, prompt chip, title, `No.` and footer
- [ ] Geometry: closed meshes, CCW profiles, cut shells y ≥ 0, phantoms on the right layer
- [ ] Kinematics exact; ratios match tooth counts; slow-motion factor printed
- [ ] Model calibrated in Node; targets hit; edge cases sane; aha numbers match the prose
- [ ] FX encodes the physics (compression packing, flow only when open, flame from the burn fraction)
- [ ] Build-up animation counts parts and lines; segmented meter; `Drawing · Complete`
- [ ] Lessons: camera presets, focus parts, latched tasks, keyboard nav
- [ ] Playwright: screenshot matrix reviewed, numeric asserts, every task ticked, zero page errors, mobile width 390
- [ ] Reduced motion, dark mode, SVG export, X-ray, explode, orbit, hover all work
- [ ] Published, linked, committed

## 6. Anti-patterns

- A beautiful drawing that doesn't move with real kinematics, or moves with `sin(t)` "close enough".
- Numbers typed into the UI instead of computed, or a readout that disagrees with the lesson text.
- Colour everywhere. The metal stays monochrome, the accent marks only what matters now, and colour lives in the FX.
- Particles as confetti. If removing the particles loses no information, redesign them.
- Five sliders on screen at once. One operating input, one load input, and one design parameter when it's relevant.
- Lessons that are paragraphs with a Next button.
- Pulling three.js in for something this renderer already does. Reach for WebGL only for FX, or for a separate true-3D mode if the user asks.
- Shipping without looking at the screenshots.
