# Audit — v6.8 · the axis, the camera, and the poster

**Request.** *"Use the needed from here to improve our 3d models and our 3d journeys and universe
timeline"* — followed by thirty-two GitHub repositories in four groups: 3D modelling and procedural
generation, space/planets/galaxies, 2D and 3D games with physics, and charts/histograms/timelines.

**Verdict.** Three of the four groups are mostly unusable in this wing, and I would rather say so than
bolt a bundle onto a page that renders itself to PNGs in CI. The fourth group — timelines and charts —
had exactly the two ideas the deep-time page was missing, and they are now built.

---

## 1 · Forty repositories, three usable ideas

| Repository (group) | Idea | Used? |
|---|---|---|
| **vis-timeline** (4) | parallel lanes; an axis whose tick granularity follows the zoom | **yes** — plate 06's four lanes and its re-graduating axis |
| **timelines-chart** (4) | the whole extent drawn behind the window, as a brushable band | **yes** — the strip over plate 06 |
| **d3** (4) | `tickIncrement`: pick the step from 1, 2, 5 × 10ⁿ so labels fit | **yes** — `axisStep()`, no d3 dependency |
| **deck.gl** (4) | transitions between view states rather than jumps | **yes, as a curve** — the corridor camera now eases |
| **model-viewer** (1) | a poster stands in for a scene that cannot be drawn | **yes** — `posterCard()` in the machine viewer |
| three.js, R3F, Drei, CSM, three-mesh-bvh, OpenJSCAD, procedural-gl, three-globe, three-atmosphere, three-clouds, three-gpu-pathtracer, CesiumJS, space-3d, WebGL fluid | all WebGL | **no** — this page's whole verification story is "a frame you can render to PNG and look at without a browser". A WebGL scene cannot be checked in CI, and a plate that cannot be checked is a plate that silently breaks |
| PixiJS, Phaser, Excalibur, Kaplay, Rapier, Ecctrl, Yuka, Godot, Bevy | game loops, WASM physics, engines | **no** — the wing has one puzzle game and it is DOM + SVG; adopting a runtime engine to draw a timeline would be a second stack to keep |
| Observable Plot, visx, ECharts, TimelineJS3 | charting libraries | **no** — each brings a dependency and a house style; the plates are hand-drawn in ~15 lines of canvas each and can be argued with line by line |

The one group I did not get to at all is the **models** page beyond the poster: `detail-viewer.js` is a
minified three.js build, and editing lighting or materials inside it without being able to see a frame
would be exactly the kind of change this repository's audits exist to prevent. That is a limitation of
the harness, not a judgement about the bundle.

## 2 · Plate 06 — what it is for

The page has said since v6.5 that one log axis puts ten of the fifteen stations inside the last 4 % of
its length, and drawn that claim on plate 02. But a reader could not *test* it: the axis was printed,
not manipulable. Plate 06 hands it over.

- **Four lanes by evidence.** measured 9 · calculated 4 · simulated 2 · illustrative **0**. The empty
  lane is kept on purpose, dashed and labelled "nothing here is invented" — a chart that has a lane
  for invention and leaves it empty says something a sentence cannot.
- **A window, not a scale.** `[lo, hi]` in log₁₀ seconds. Zoom about the cursor, pan, drag the band,
  reset. Clamped to the data, floor of 1.2 decades.
- **A tick step that is chosen.** `axisStep(span, px, gap)` implements d3's rule over decades. The
  consequence is visible in the three screenshots: every 5 decades at full width, every 2 in the
  "first three minutes" window, every decade in the last six.
- **Honest failure to label.** When two names cannot both fit, the name is dropped and the count is
  printed in orange. A timeline that overlaps its own labels is worse than one that admits the crowd.

## 3 · The camera

`select()` used to move `state.u` and with it the camera, in one frame. Two things were wrong with
that: a 3D corridor that teleports is not a corridor, and a plate that jumps gives no sense of which
way "deeper" is.

The fix separates **where the reader is** (`state.u`, immediate, and what the panel and every plate
read) from **where the camera has got to** (`fly.u`, eased). Nothing on the page prints `fly.u`, so a
transition can never show a number that is not true. Duration is `min(1250, 260 + 2200·Δ)` ms with a
cubic in-out curve; drag, wheel and Play cancel it. `REDUCED` short-circuits it, so `prefers-reduced-
motion` still gets one frame and no apology.

## 4 · The poster

`<model-viewer>` solves the "no WebGL" case with a poster image. The machine stage had no image and no
fallback worth the name — one grey sentence. It now builds a card with the machine's own heading, the
reason, and what is unaffected. It is deliberately *not* an illustration of the machine: a drawing of
a lander that is not the lander would be the one invented thing on a page that promises not to.

## 5 · Found while building

- The lane gutter was tuned twice: 40 px clipped "ILLUSTRATIVE"; right-aligned names then collided
  with the Planck dot, which sits exactly on the left edge when the window is full. Names now sit
  *above* each lane baseline in the margin, at 5.4 px, and the gutter is 68 px on narrow.
- Labels pinned to the right edge stacked on top of each other; names now go *inward* from the edge
  (right-aligned just left of their dot), which is also how plate 02's fan was replaced.
- The empty-window view (a zoom with nothing in it) read as a broken plate. Off-window stations are
  now counted at the edges — "‹ 2 earlier · 11 later ›" — so the void is a measurement, not a bug.

## 6 · Evidence

- `.tmp/shot/page.test.cjs` — **319 assertions** (269 before), including `fly()` and the window maths.
- `.tmp/shot/timelinecheck.mjs` — 30/30.
- Renders: `docs/screenshots/v6.8/{axis,axis-first,axis-late,narrow-axis}.png`; `corridor.png` is
  byte-identical to v6.7's, which is the proof that the fly changed the camera and nothing else.
