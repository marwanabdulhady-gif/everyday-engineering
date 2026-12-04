# Everyday Engineering — update log

Drive folder: [Everyday Engineering — Project](https://drive.google.com/drive/u/6/folders/1AL0d4B9JCvUc3KSWPRQg5WZQhe0LKWI6)

This file is the single source of truth for what changed and when. Every update pass appends a section at the top and re-uploads this file to the project folder.

---

## v6.10 — 2026-11-17 — "the web, simulated"

> **"Dig deeper and improve the 3d models and simulation more, improve the whole ui ux experience."**

The page had diagrams of the cosmic web. It now runs one.

### 1 · Plate 07 — a real simulation, not a picture of one

- **The physics.** A two-dimensional **Zel'dovich approximation**: 55,480 particles laid on a
  380 × 146 grid in a 240 Mpc box, each given a displacement from the gradient of a seeded sum of
  32 plane waves, moved in a straight line by a single growth factor. No gravity, no forces, no
  relaxation — one displacement field, one scale, and the web falls out of it because that is what
  the approximation does.
- **It is computed, not drawn.** `buildWeb()` runs the draw at mount: 32 modes with
  `k = 2π / (12 + pow(rnd(), 1.15) · 90)` rad per cell (wavelengths 12–102 cells, so the field is
  smooth on the grid rather than noise), amplitude `k^-0.8`, then one global scale set so the rms
  displacement is **3.4 cells** at growth 1. The particle positions are the physics; the plate is a
  scatter of *those*, additively blended, so brightness is where particles actually pile up.
- **The numbers it reports are the numbers it computed.** Growth factor, redshift `1/g − 1`,
  δ rms, peak overdensity, void fraction — all read off a 95 × 60 bilinear-splat density grid in the
  same pass. Measured: **g 0.35 → σ 0.24, peak 2.2×, 1 % void; g 1.0 → σ 0.75, peak 11.9×, 21 %
  void; g 1.4 → σ 1.02, peak 12.0×, 36 % void.**
- **It admits where it stops.** Zel'dovich is exact only until the first caustic — the first place two
  streams cross. Past growth 1 the plate says so in orange: *"past the first fold: the model has
  nothing more to say here."* That is the honest edge of the approximation, labelled rather than
  hidden.
- **The run is the same run every visit:** seed `rand(424242)`, one draw, no time dependence.
- **It is yours to run.** A growth slider (0.02–1.6) and two buttons: *Run it* sweeps the growth over
  eleven seconds, *Start of the run* returns to a nearly uniform field. Reduced motion disables the
  sweep. The plate defaults to **today** — a reader should meet the web, then discover that it was
  never drawn.

### 2 · Everything that made the first attempt wrong

- **Modes in the wrong units.** `k` started as cycles-across-the-box, up to ~14 rad per cell: per-pixel
  noise, and positions wrapped many times per box. Radians-per-cell with a floor of twelve cells is the
  difference between a web and static.
- **Averaging instead of summing.** The density downsample averaged its four children, quietly
  quartering the mass — which produced a beautiful 98 % void fraction out of nothing. Statistics that
  ignore mass conservation lie.
- **A regular lattice shows its own grid.** Sampling at perfect integer positions made a moiré weave
  that read as fabric. The seed positions are now jittered by up to ±0.46 of a cell.
- **Two sweeps that proved nothing.** `simtune.mjs`, a standalone sweep of five parameter sets, printed
  identical statistics for all five because it did not exercise the real code path. Deleted from the
  reasoning, kept in the harness as a caution. `gradcheck.mjs` (units) was what actually settled the
  scale.

### 3 · UI, whole page

- **The corridor highlights what is under the pointer** — hovered rings brighten and go cream, the
  cursor becomes a pointer, so "click a ring" is discoverable before it is clicked.
- **The tour names what it is passing.** While the shot runs, the plate prints *PASSING ·
  RECOMBINATION* in the top left; the panel is a scroll away in cinema mode.
- **The machine can be turned from the keyboard.** The model canvas takes focus, declares
  `aria-keyshortcuts`, and arrow keys orbit the camera around the same target OrbitControls uses
  (spherical offset, clamped at the poles). The one interaction on the page that a keyboard could not
  reach now has a key for it, and a focus ring that says so.
- **Plate order.** The accessible table sat between plates 06 and 07; the plates are now contiguous and
  the table follows them.

### 4 · Fixed: two pages of the wing could not be reached

**Falak and Deep Time did nothing when clicked.** The wing has two routers: its own, and the Space
Memory one, which owns eight fragments (`SM_OWNED`). The wing's router defers on those eight — but the
memory router's `SM_ROUTES` table was **written by hand** and stopped being updated: `atlas` was added
in v6.3, `falak` and `timeline` never were. So clicking *Falak* or *Deep Time* hit the deferral branch,
was handed to a table that had never heard of them, and painted nothing: the reader stayed on Home, and
nothing threw, so the fault banner stayed quiet. Opening `#timeline` directly was equally dead.

The table is now **read off the document** — every `.page.sm-page` is a route by construction, which is
what the word "page" already meant — so a page added in future cannot be half-added.

It was found by loading the real page and clicking, which `page.test.cjs` had never done; it only read
the markup. There is now a harness that does click: `.tmp/shot/routecheck.mjs` runs every script from
the preview server, clicks all eight menu entries, opens `#falak` and `#timeline` cold, and reads the
pixels of the canvases each page draws. It reports **30/30**, and reverting only the route table puts it
back to **25/30** with exactly the four routing failures — so the check is known to catch the bug.

### 5 · Still not shipped

The models themselves. `detail-viewer.js` is a minified three.js bundle and this harness has no WebGL,
so improving their materials or lighting would be unverifiable by the only method this repository
trusts. The .glb bounding-box reader stays deleted. What changed for the models this pass is the
control layer above the canvas, where the change can be tested.

### Verification

**392 assertions** (up from 335), `timelinecheck` 30/30, `routecheck` 30/30. New plate-07 assertions cover the seeded
determinism (the same field twice), the particle count, mass conservation (every one of the 55,480
particles lands in a cell), that all particles stay inside the box, that contrast, peak and void
fraction all rise with growth, and the clamps on the slider. Renders in `docs/screenshots/v6.10/`:
`web.png` at today, `web-g055.png`, `web-g1.png`, `web-g145.png` past the fold, `narrow-web.png` at
380 px, and `cine-pass.png` with the passing caption.

---

## v6.9 — 2026-11-19 — "the cinema"

> **"Use the repos to push all of our 3d models and our ux experience to a whole unique super
> mind blowing level."**

The corridor stopped being a diagram you look at and became a shot you are inside.

### 1 · The tour is a camera move

- **Bank.** The camera's screen axes now rotate about the view direction by up to 7.5°, driven by how
  fast the tour is turning. It is the one cue that separates *a camera flying down a corridor* from *a
  corridor rotating in front of a camera*, and every 3D engine in the list (three.js OrbitControls,
  deck.gl's controllers) gets it from the same place: a roll term in the view basis.
- **The lens opens with speed.** Focal length is scaled by `1 − 0.13·speed`, so at speed the tunnel
  widens and the rings sweep past the edge instead of sliding politely by.
- **The dust becomes streaks.** Every moving particle moves away from one point — the focus of
  expansion — so a single projection of that point turns 430 dots into motion lines for the cost of one
  division each. The head of each streak stays a dot, so the field still reads as dust.
- **Rings flash as you fly through them.** Crossing a station sets a 760 ms pulse: the ring redraws
  white with a bloom. The tour marks its own arrivals instead of printing them.
- **A vignette.** Corners fall off before the middle, which is what makes a flat canvas read as a lens
  rather than a poster. Kept shallow (46 % at the extreme corner) so the manifest stays legible.
- **The tour swings.** While playing, yaw and pitch wander on slow sines and the roll banks into the
  turn; stopping hands the reader their own angles back exactly as they left them.

### 2 · Cinema, and the keyboard

A **Cinema** button (and `F`) takes the plate full screen: the canvas becomes 100 vh, the cursor is
hidden, and a single line at the foot says *space pause · ← → stations · f leave*. Entering starts the
tour; leaving restores the page. `Space` plays and pauses, `←`/`→` step station by station, `Home`/`End`
jump to the Planck epoch or to now.

### 3 · Two things tried and dropped

- **A plan drawn from each model's own .glb.** I wrote a glTF reader with no decoder and no WebGL —
  every primitive carries the min/max of its vertices, so walking the node tree and transforming eight
  corners per mesh gives the machine's real bounding boxes. It worked (157 boxes for the Lunar Module,
  119 for Perseverance) and it looked like a birdcage: these assets carry large shell primitives, so the
  drawing was dominated by five boxes that are not the machine. **Deleted rather than shipped.**
- **Editing the three.js bundle blind.** The machine viewer is a minified three.js build; this harness
  has no WebGL, so any change to its lighting or materials would be unverifiable by the only method this
  repository trusts. The models' one improvement this pass stays at the app layer: the v6.8 poster card.

### 4 · Fixed on the way

`ageText` printed **"0.0 kyr"** for anything between one year and a century. It now prints years up to
ten, then kyr.

### Verification

**335 assertions** (up from 319), `timelinecheck` 30/30. Renders in `docs/screenshots/v6.9/`:
`corridor.png` at rest, `cine-slow.png` (speed 0.25), `cine-fast.png` (0.92, with streaks and bank),
`cine-pass.png` (a ring pulsing as the camera crosses it), `narrow-corridor.png` at 380 px. The
cinematic fields are pinnable through `__TIMELINE_STATE__` (`speed`, `roll`, `pulses`), so every one of
those frames is reproducible.

---

## v6.8 — 2026-11-19 — "the axis is an instrument, the camera flies"

> **"Use the needed from here to improve our 3d models and our 3d journeys and universe timeline."**

A list of thirty-two repositories arrived: three.js, React Three Fiber, Drei, three-mesh-bvh,
OpenJSCAD, model-viewer, three-globe, CesiumJS, Rapier, Godot, Bevy, d3, Observable Plot, deck.gl,
ECharts, vis-timeline, timelines-chart… Most of them need WebGL, a bundler or a game loop running at
60 Hz, and this wing has none of those on purpose: every plate is a 2D canvas that can be rendered to
a PNG and looked at without a browser. So this pass took the *ideas* from the four that fit, and
said plainly which ones it could not use.

| Repo | Idea taken |
|---|---|
| **vis-timeline** | parallel lanes, and a time axis whose tick granularity follows the zoom |
| **timelines-chart** (vasturiano) | the whole extent drawn behind the window you are in |
| **d3** (via its `tickIncrement`) | the tick step that is chosen, not counted: 1, 2, 5 × 10ⁿ decades |
| **deck.gl** | the camera *transitions* between views instead of snapping |
| **model-viewer** (Google) | a poster stands in for a scene that cannot be drawn |
| **three.js / three-mesh-bvh / three-atmosphere / CesiumJS / Rapier / Godot / Bevy / R3F / Drei / deck.gl-GPU / WebGPU** | not used — they need WebGL, which is exactly what the plates avoid |

### 1 · Plate 06 · the axis itself

Every station on the one honest log axis, in **four lanes according to how its date is known** —
nine measured, four calculated, two simulated, and a lane left deliberately empty for *illustrative*,
because nothing here is invented. Then the part the page has only ever asserted in prose: it is
**zoomable**. Wheel or `+`/`−` changes the window, drag pans, dragging the orange band travels, a click
takes the corridor to that station, double-click restores the whole 60.6 decades, `[←][→][+][−][0]`
work from the keyboard.

The tick step is chosen the way d3 chooses one — the smallest step from `1, 2, 3, 5, 8, 12, 20, 30,
45, 62` decades whose labels fit the width — so the axis re-graduates from every decade to every sixty
as the window opens, and never prints two labels on top of each other. Names that will not fit are
dropped and *counted*: "3 names hidden at this zoom — zoom to spread them out". Stations outside the
window are counted at the edges: "‹ 2 earlier · 11 later ›".

Why it matters: on the full axis, the Planck epoch, inflation, the particle soup and the first nuclei
are four marks inside the width of a letter. That is the claim plates 02 and 03 make in prose. Here
you can watch them separate.

### 2 · The camera flies

`select()` used to teleport the camera down the corridor. It now **eases**: cubic in-out over 260 ms
plus 2.2 s per corridor length, with the duration scaled by distance, cancelled by a drag, a wheel or
Play. `state.u` — the number the panel and every plate read — still changes at once, so the page never
shows a transitional lie; only the camera lags, which is what a camera does. `WingTimeline.fly()`
reports the flight and `WingTimeline.ease()` is the curve, both asserted for monotonicity, symmetry and
endpoints.

### 3 · The models get a poster

The machine viewer is a minified three.js bundle; this pass did not touch it blind. What it did do is
the `model-viewer` idea at the app layer: when WebGL is missing, the stage used to print one sentence
and go dark. It now draws a **poster card** — the machine's own name (from `#mission-title`), the
reason, and what still works — in the wing's type, instead of an apology.

### Verification

- **319 assertions** (up from 269): the window never leaves the data, never closes below 1.2 decades,
  clamps instead of escaping when panned, ticks are evenly spaced and always inside the window, the
  lanes count 9 / 4 / 2 / 0 and add to 15, the easing is monotone, symmetric and lands on both
  endpoints, a jump moves the reader instantly *and* launches the camera.
- Rendered and looked at: `axis.png` (whole axis), `axis-first.png` (13 decades round the first three
  minutes), `axis-late.png` (the last 6 decades), `narrow-axis.png` (380 px, where the lanes keep their
  names in the margin and give up their counts).
- No change to `corridor.png`: the fly is a camera, not a rewrite.

---

## v6.7 — 2026-11-19 — "Deep Time, third pass: the light cone"

> **"Dig deeper and continue on searching, making and improving a 3d timeline of the universe."**

Search again, then build. This pass adds the figure cosmologists actually use — the **spacetime
diagram in three coordinate systems** — plus a text version of the whole page for screens that
cannot draw it, plus real mobile layouts for all five plates.

### The search

| Found | Taken |
|---|---|
| **Cosmic Light Cone** (emergentmind, plain-canvas demo) | the three panels — proper / comoving / conformal — and the observation that switching coordinates slides the same curves between pictures. Taken as a **mode switch on one plate**: three buttons, one diagram |
| **Davis & Lineweaver 2004**, *Expanding Confusion* (CSIRO/ANU) | the canonical figure and its numbers: our past light cone is a teardrop in proper distance; 46 Glyr to the particle horizon; an event horizon that cuts light off for ever. Taken as the geometry, and the teardrop annotated at its widest point (5.85 Gly, at z = 1.59) |
| `maveric-007/cosmos-explorer` | "the shell radius is **comoving distance, not a linear time fraction**". Taken as a test: the horizon must come out at 46.13 Gly, not at 13.79/13.79 |
| `dforero0896/cosmic_web_explorer` | WebGPU 2LPT cosmic web with a T-web knot/filament/void classifier and CSV export — an honest simulated layer. Not taken (no WebGL here), but it is the reason the *simulated* word exists in the legend |
| `lucascranach/cranach-timeline` | a 3D timeline in WebGPU with a focused-year beam. Taken: nothing yet; noted as the closest *timeline grammar* to this corridor built on a modern stack |

### 1 · Plate 05 · spacetime, three ways

One plate, three coordinate systems, one switch. Everything on it comes from two integrals over the
scale factor, computed at load:

```
t(a) = (1/H₀) ∫ dln a / E(a)        → 13.7909 Gyr at a = 1
η(a) = (c/H₀) ∫ dln a / (a E(a))    → 46.135 Gly at a = 1
```

and the rest is rearrangement: comoving distance to an object = η_now − η(a); particle horizon = η(a);
event horizon = η(∞) − η(a) with η(∞) = 62.8 Gly; Hubble sphere = c/H(a).

| |  |  |
|---|---|---|
| **proper distance** | light cone is a **teardrop**, widest 5.85 Gly at z = 1.59 | galaxies move outward as a·χ |
| **comoving** | cone starts 46 Gly away and ends on us | galaxies are four vertical lines |
| **conformal** | **45°, exactly** — the panel is square so one Gly across is one Gly up | every horizon straightens into a line |

The conformal panel is square *on purpose*: with a different pixel scale on the two axes, "light travels
at 45°" would be a claim the aspect ratio had already broken.

### 2 · The same fifteen stations as a table

A `<details>` under plate 05 holds a six-column table — number, station (with its Arabic name in HTML,
`dir="rtl"`), date, temperature then, how the date is known, share of cosmic time — built from the same
`STATIONS` array the corridor draws from. If the canvas cannot draw, the page still has the content.

### 3 · Five plates that fit a phone

The v6.6 plates assumed a 1100 px canvas and quietly spilled their right-hand columns on a phone. All
five now have narrow layouts, checked by rendering at **380 px**: the corridor drops its fifteen-row
manifest (the panel and the buttons carry the names), plate 04 stacks its bars under their labels,
plate 05 drops the reading column and keeps the diagram. Screenshots: `docs/screenshots/v6.7/narrow-*.png`.

### Verification

- **269 assertions** (up from 247): the age, the 46.1 Gly horizon, the 16.7 Gly event horizon, the
  14.5 Gly Hubble sphere, monotone η and falling χ across a 3,000-row table, the teardrop's 5.85 Gly
  maximum, the table's fifteen rows × six columns × fifteen RTL Arabic cells, and the three buttons.
- Re-rendered and looked at: `spacetime.png`, `spacetime-comoving.png`, `spacetime-conformal.png`, plus
  three narrow plates.
- `docs/audits/AUDIT-v6.7-timeline.md`; plan section 8.

---

## v6.6 — 2026-11-19 — "Deep Time, second pass: dig deeper"

> **"Dig deeper and continue on searching, making and improving a 3d timeline of the universe."**

The same page, made to carry more physics and fewer adjectives. Four things changed: the corridor's
**colour became a measured quantity**, the panel's vocabulary of evidence became **four words with a
legend**, a **fourth plate** arrived that computes where that light is *now*, and **every station
became a URL**.

### What the second search turned up

| Found | Taken |
|---|---|
| `astrotomato/cosmic-truths` part 4 — a single-file three.js cosmic timeline | camera radius keyframed per epoch; **nothing is ever deleted** from the scene. Taken: a dolly keyframe per station. Not taken: WebGL |
| `pandakingpunc/cosmic-web-atlas` — look back in time | draws the sphere the light set out from *and* the distance to it today; labels invented filler as estimated. Taken: plate 04 |
| `yufengwolf/size-of-space` (79 objects, 24 decades) | shareable `#compare=a,b` links. Taken: `#timeline/stars` |
| `Nayruuu/my-universe` v2 | measured / calculated / simulated / illustrative, as a legend rather than a badge |
| `nasa/openmct`, `nasa/edsc-timeline`, `spacelibres/solarsystem` | time bars with play/pause and speed presets — already present in v6.5, re-checked |

### 1 · Colour is temperature, not decoration

Every station now carries a **number** (`tempK`), not a string: 10³² K at the Planck epoch, 10²⁸ K
through inflation, 10¹⁵ K in the particle soup, 10⁹ K at nucleosynthesis, 3,000 K at recombination,
60 → 40 K in the dark ages, 25 K at the first galaxies, and **2.7255 K** today. The rings are tinted
from that number through a log ramp: white at the furnace, ember red at recombination, cold blue
after the first stars. A straight log ramp was tried first and rejected — it put 10³² → 10⁹ K in 81 %
of the colour track and made every ring read the same — so the ramp is warped (`f^0.55`) and the
key in the lower-left corner prints both ends. The top-right corner now shows a **continuous** age
readout (interpolated in log time between stations) instead of snapping at each station.

### 2 · Four words for how a date is known

`measured · calculated · simulated · illustrative` — with a legend under the panel that says what each
one is allowed to mean. The dark ages and the first stars are **simulated**; the Planck epoch, inflation,
the Sun's redshift and the Milky Way's assembly are **calculated**; nothing on the timeline is
illustrative (the corridor itself is, and says so).

### 3 · Plate 04 — how far away is that light *now*?

The new plate integrates the ΛCDM distance relation instead of quoting a table: H₀ 67.4, Ωm 0.315,
ΩΛ 0.685, Simpson over `dz/E(z)` and over `da/(aE)`. It prints, for four emitters, **where the light
set out**, **how long it has been travelling**, and **where the source is today**, plus the present-day
recession speed in units of *c*:

| Emitter | z | set out from | light travel | distance now | receding at |
|---|---|---|---|---|---|
| the cosmic microwave background | 1,100 | 41 Mly | 13.79 Gyr | 45.2 Gly | 3.1 c |
| GN-z11, the first galaxies | 10.6 | 2.74 Gly | 13.35 Gyr | 31.8 Gly | 2.2 c |
| the end of reionization | 6 | 3.92 Gly | 12.86 Gyr | 27.5 Gly | 1.9 c |
| the gas that became the Sun | 0.43 | 3.90 Gly | 4.67 Gyr | 5.58 Gly | 0.39 c |
| **Andromeda** | — | 2.54 Mly | 2.54 Myr | 2.54 Mly | **not receding** — 110 km/s towards us |

The coma-versus-full-stop headline of the plate is the CMB row: **light that left 41 million
light-years away is now 45.2 billion light-years away**, because expansion did the rest. Andromeda is
on the plate deliberately — it is the counter-example that stops "everything is flying apart" from
being the lesson.

### 4 · A station is an address

`#timeline/stars` opens the page at the first stars, and clicking a ring (or the arrow keys) writes
the address back with `history.replaceState`, so the URL can be shared without stacking up history.

### Verification

- **247 assertions** in `.tmp/shot/page.test.cjs` (up from 212), including: every station has a `tempK`,
  temperatures fall monotonically with time, the ramp is monotone and lands on cold blue at 2.7 K /
  ember red at 3,000 K / white at 10³² K, `ageText` formats 10⁻⁴³ s and 13.8 Gyr, `timeAt` inverts the
  station positions, the CMB's 45.2 Gly / 13.79 Gyr / 41 Mly / 3.1 c all come out of the integral,
  Andromeda does not recede, and the legend explains all four words in a sentence each.
- `timelinecheck.mjs` 30/30 still passes; all six plates re-rendered and looked at
  (`docs/screenshots/v6.6/`).

---

## v6.5 — 2026-11-17 — "Deep Time: a 3D timeline of the universe"

> **"Make a 3d timeline of the universe, search for similar github repos, projects, sites and
> videos first and then implement it."**

A tenth wing page, `#timeline`. Fifteen stations from the Planck time to now, in a 3D corridor you
can orbit and fly through — and, underneath it, the two plates that admit what the corridor costs.

### The search, first — as asked

Six repositories, two web projects, three videos, and one book's idea:

| Found | Taken |
|---|---|
| `anshvermadev/Cosmic-Particle-Timeline` (ORIGIN, 26,000 particles, 39 scenes) | the playhead, keyboard grammar, reduced motion — not the audio or the particle budget |
| `russellambriz/early-universe` (the first second, Planck → quark) | the epoch table with temperatures, and its honesty that the Planck era is speculative |
| `Nayruuu/my-universe` | the habit of labelling data **measured / calculated / illustrative** — every station says how its date is known |
| `UTKARSH-ai-design/UNIVERSE-Xplorer` | disclose compression rather than hide it |
| `pratyushshivam/lookback`, `bolinocroustibat/universe-timeline` | log-space zoom, tier labels |
| **Deep Timeline** (Gary Oberbrunner, 2025; originally a 40-foot paper tape) | the log axis, and the decision to also show what it hides |
| **ChronoZoom** (Walter Alvarez, Berkeley, 2012) | semantic zoom: time per metre may change, provided it is labelled |
| **melodysheep**, *Timelapse of the Entire Universe* / *of the Future*; **Carl Sagan's cosmic calendar** | the pace, and the calendar as the linear counter-plate |

Full write-up and the rejected ideas: `docs/plans/TIMELINE-PLAN.md`.

### The problem every version of this idea has

A **linear** timeline makes the first 99.99 % of cosmic history invisible. A **log** timeline —
put the fifteen stations where they truly fall and ten of them land inside the last 4 % of the
axis. The page refuses to pick a side and shows all three answers:

1. **the corridor** (3D, interactive) — 15 stations in three labelled segments, each with its own
   scale, so the story can be read at human pace;
2. **the true ruler** — one honest log axis, 60.6 decades, the same 15 stations where they really
   fall, with a dashed bracket over the 4 % that holds ten of them and a linear bar underneath
   where five of the fifteen vanish inside 4 px;
3. **the cosmic calendar** — 13.8 Gyr as one year, computed rather than quoted: the Sun on
   1 September, animals on 17 December, and one calendar second = 437 years, so *all* of farming,
   writing, Rome and the printing press fit in the last thirty seconds of 31 December.

### The 3D

A real perspective camera — look-at basis, near-plane rejection, painter's-order drawing — into a
2D canvas. **Not WebGL**, deliberately: the wing's globes and dossiers already use three.js, but a
WebGL canvas cannot be rendered in this sandbox (no headless Chromium, no GL), and the standing rule
is that a visual is checked by looking at it. This page's frames come out of the same
`jsdom` + `@napi-rs/canvas` harness as the falak plates, so every one of them was inspected as a
PNG. It also keeps a 1.3 MB bundle off a page whose maths is 30 kB, and it degrades to a still
image instead of a black rectangle.

Interaction: drag to orbit and tilt, scroll to fly, a labelled range input, 15 station buttons,
← → / Home / End, Space to play, and `prefers-reduced-motion` disables the loop and the autoplay.
Everything the canvas does is reachable from the DOM, and no canvas carries Arabic.

### Content

Fifteen stations, each with a date, a temperature, a paragraph, one fact, and **how the date is
known**: Planck epoch, inflation, the particle soup, the first nuclei, recombination, the dark ages,
the first stars, the first galaxies, reionization, the Milky Way, the Sun and the Earth, first life,
oxygen, animals, now. The last panel is the punchline: *Homo sapiens* is 0.002 % of cosmic time and
all of written history is 0.00004 %.

### Verified

- **212 assertions** pass (`.tmp/shot/page.test.cjs`), up from 172, including the log positions
  (Planck at 0, now at 1, 60.6 decades), the calendar mapping (now = day 365, the Sun = day 243,
  5,000 years of writing = the last 11 calendar seconds), station ordering in both time and
  corridor position, and the no-Arabic-in-a-canvas rule extended to the new module.
- A separate 30-check harness (`.tmp/shot/timelinecheck.mjs`) mounts the real page and clicks it:
  the panel follows the selection, the buttons press, the scrubber moves the camera, the panel
  names how each date is known.
- The four plates are in `docs/screenshots/v6.5/`, including a mid-corridor frame.

The audit — including the layout failures the renders caught in all three plates — is
`docs/audits/AUDIT-v6.5-timeline.md`.

---

## v6.4 — 2026-11-17 — "Deeper into the sky, and the sky as a timekeeper"

> **"Dig deeper in astronomy for dummies and other simplified astronomy books and researches to
> keep building the site and also we need go build a part for explaining الفلك الشرعي."**

Two halves, one page each: the Sky Atlas grew from nine plates to fifteen, and the wing gained a
tenth page — `#falak`, الفلك الشرعي — that explains how the sky is used to tell the time, the
direction and the month. Sources first, in both halves: four Arabic courses and their playlists,
the chapters of *Astronomy For Dummies* that had no plate, and the published conventions for
prayer angles and crescent visibility.

### The atlas, 9 → 15

| Plate | What it draws |
|---|---|
| 10 Comets and meteors | the radiant as perspective; a shower is the Earth walking through a comet's debris |
| 11 The Sun | the core fusing 600 Mt of hydrogen a second, and the photon's 100,000-year walk out |
| 12 The planets | every planet and the Sun on one axis — a diagram that is not to scale is a lie |
| 13 Galaxies | Hubble's three shapes, and the hundred billion stars inside each |
| 14 The life of a star | mass decides the ending: dwarf, neutron star, black hole, on one track |
| 15 Exoplanets | you never see the planet; you watch the star blink |

Same rules as the first nine: drawn in code, wing palette, `role="img"` and a written
description, no Arabic inside the canvas. The wide list went from two plates to three (`planets`
needed the width). All six were redrawn between one and four times each after looking at the PNGs.

### الفلك الشرعي (`#falak`)

A new page between the atlas and Explore: **eight plates, a live city panel, and no stored
numbers.** `space/js/falak.js` implements the chain itself — Julian day → solar declination and
equation of time → hour angle → altitude — so the times, the qibla bearing, the distance to the
Kaaba and the current sun height are all computed in the browser. The plate list:

1. **خط الزوال** — the noon altitude, the meridian, the shadow at 11:00 / 12:00 / 13:00.
2. **أوقات الصلاة** — the whole day on one horizon line: six marks, the −18° twilight band, the
   Asr shadow triangle.
3. **الشفق** — a cross-section of the sky, and why the schools read the afterglow differently.
4. **القبلة** — an azimuthal map on the Kaaba, distance rings, six cities placed by true bearing.
5. **الاستهلال** — elongation against altitude: Danjon's limit, the ICOP minima, naked eye vs
   binoculars, and the three classical ways a sighting fails.
6. **الشهر** — 354 daily ticks in a ring, twelve month boundaries, and the 11-day annual drift.
7. **منازل القمر** — the ecliptic cut into 28 houses of 12°51′, with the moon walking one a night.
8. **ميل الشمس** — the sun's declination over the year, and the prayer times riding the same curve.

Plus the vocabulary of the subject in one place, the four sources with links, and the caveat that
is not decoration: **the numbers are an instrument, not a calendar, and not a ruling** — the
conventions are printed on the page (Umm al-Qura 18.5° / 90 min, MWL 18/17, Egyptian 19.5/17.5,
Karachi 18/18, ISNA 15/15, Asr at 1× or 2× shadow) precisely because your local authority may use
a different one.

### The numbers were verified, not asserted

- Makkah, 21 June 2024: computed `05:39 12:25 19:06` against Umm al-Qura's `05:40 12:25 19:06`.
  Fifteen of eighteen city/prayer pairs match to the minute; the rest within three.
- The qibla formula was re-implemented independently in Python: all six bearings agree to 0.01°.
- The suite asserts the Makkah five, all six bearings, the Jeddah–Kaaba distance, the strict
  ordering of the six times in every city, sunrise/sunset symmetry about solar noon, and that the
  Hanafi Asr always follows the jumhūr's.
- One expectation was wrong, not the code: the first test wanted Riyadh at 244.9°; the page and
  the independent implementation both said 243.8°, so the test was corrected to the verified value.

### Checked by looking, 23 times

Headless Chromium still cannot run here, so the harness renders every canvas through `jsdom` +
`@napi-rs/canvas` against the real modules and flattens it onto `#05070f`. It now honours the tall
canvas modifiers and pins the render date, so the printed times are stable. Nine plates were
rewritten because of what the PNG showed — `prayers` got leader lines and alternate lanes,
`twilight` became a sky cross-section, `qibla` became an azimuthal map, `hilal`'s header stopped
colliding with its own axis, `month`'s 354 one-pixel dots became visible ticks, `mansions` lost the
Arabic that was drawing as boxes, and `season`'s solstice labels moved off the curve. The
Arabic-in-canvas rule is now **an assertion**, not a convention: no `label()` call in `atlas.js` or
`falak.js` may contain an Arabic code point.

**172 assertions** pass (`.tmp/shot/page.test.cjs`), up from 83.

### Navigation

The wing strip reads **Atlas · Falak · Explore**; the pages chain **Comic → Atlas → Falak →
Explore** with the same two buttons at the foot of each. The page uses the wing's own chrome
throughout and adds no colour: the standing complaint that the wing feels like a separate site is
exactly what a new page would break.

The plan is `docs/plans/FALAK-PLAN.md` (and §7 of `docs/plans/ATLAS-PLAN.md` for the six new
plates); the audit, including what the renders caught, is `docs/audits/AUDIT-v6.4-falak.md`; the
23 renders are in `docs/screenshots/v6.4/`.

---

## v6.3 — 2026-11-17 — "The Sky Atlas, and the end of the old name"

> **"Open a PR and build visuals in the space wing part based on this video — extract the
> caption fully first, plan the visuals and search for more videos and visuals, remove the name
> volix from the space wing."**

Both halves are in this pass: a ninth wing page built out of one 10-hour chaptered video, and the
removal of the wing's original product name from everything a visitor or a developer can see.

### The Sky Atlas (`#atlas`)

Nine canvas plates, drawn in code, each with a paragraph saying why it matters:

1. **Orion** — eight stars at their real relative magnitudes, the belt, the sword, the nebula;
   four Arabic names in clickable chips that light their star in the plate.
2. **Magnitude** — nine objects from the Sun (−26.7) to the Hubble limit (31), bar lengths in
   proportion to light, the naked-eye limit at 6 in orange.
3. **Dark adaptation** — the 0–30 minute curve, marks at 10 and 20 minutes, a dashed drop where
   one white light undoes it.
4. **Glass** — a 7° field against a 1° field at the same scale, and `7×50` decoded: 7×
   magnification, 50 mm front lens.
5. **Distance** — six stops from 8 light-minutes to Eta Carinae at 7,500 light-years, a photon
   walking the ruler, and the words *not to scale*.
6. **Lensing** — one quasar, four rays bent around a cluster, a dashed Einstein ring.
7. **The Moon** — the eight phases, terminator computed from the phase angle.
8. **H–R** — log temperature against log luminosity, the main sequence, seven named stars.
9. **Black hole** — the shadow, the photon ring, the accretion disk in perspective.

And, under them, **all twenty-eight chapters** of the source with their timestamps — the full
extraction, in order, so a reader can go to the minute a claim is made. The source is
*Astronomy For Dummies* (5th ed., 2023) as read in the Ketab Podcast series
(`youtu.be/Pg4UUHoe-WU`, 10:41:21).

The page is the wing's ninth, chained **Comic → Atlas → Explore**, and it uses the wing's own
chrome (`sm-scope`, `sm-eyebrow`, `sm-page-title`, `sm-btn`) rather than a new visual language —
the standing complaint about the wing was that it felt like a separate site, and a new page is
exactly where that reappears if you let it.

### The plates are checked, not assumed

Headless Chromium cannot run in this sandbox (no `libnss3`), so the plates are rendered through
`jsdom` + `@napi-rs/canvas` against the real `space/js/atlas.js`. The first render pass found
**eight real layout bugs** — the Moon drew all eight faces full, the H–R labels clipped at the
right edge, the light-year distances collided with the axis, the lensing rays were drawn through
the cluster, the black hole's "accretion disk" label was drawn off the canvas — all fixed and
re-rendered. The Moon is additionally verified by pixel scan: the eight lit spans come out
`none / 7 / 24 / 41 / full / 41 / 24 / 7`, mirror-symmetric. 83 DOM assertions cover the page,
the routing, the plates and the rename.

The full write-up is `docs/audits/AUDIT-v6.3-atlas.md`; the plan, the sources searched and the
rejected ideas are `docs/plans/ATLAS-PLAN.md`; the renders are `docs/screenshots/v6.3/`.

### The old product name is gone from the wing

| Was | Is |
|---|---|
| `window.SolvixAudio / Nav / Explore / Viewer / Header / Globe / Planets / Dual` | `window.Wing*` |
| `solvixTwin`, `solvix:viewer-ready`, `solvix:globe-ready`, `solvix:planets-ready` | `wingTwin`, `wing:*` |
| storage `solvix_pz`, `solvix_hb`; audio key `solvix.audio` | `wing.puzzles`, `wing.hangar`, `wing.audio` |
| `/solvix` route alias, `<h1>SOLVIX</h1>`, "Solvix Scout" | gone, `<h1>Space Wing</h1>`, "Scout" |

Saved progress migrates: the two old keys are read once, copied to `wing.puzzles` and
`wing.hangar` if those are empty, then deleted. (The first version of that migration read and
wrote the *new* key on both sides — a no-op; caught by the new test, fixed.) Those two strings
are the only trace of the old name left in the wing, and the suite asserts it stays that way.

`space/README.md` was rewritten around the new name and now documents the atlas page; the root
`README.md`'s six passages naming the product were rewritten; Arabic strings in
`js/core/i18n.js` that still said it were replaced. `CHANGELOG.md` and the v6.1 audit keep the
name where they describe what the app was called at the time — rewriting history is not a rename.

---
## v6.2 — 2026-11-17 — "One site, page by page"

> **"Continue on improving ui ux consistency and navigation of every single part in the site
> especially the space part."**

v6.1 fixed where you are. This pass read the wing page by page and asked the narrower question: if
you landed here from the main site, would anything tell you this page was made somewhere else?

### Six of the eight wing pages had no `h1`

Journey, Artifacts, Quiz, Comic, Explore and Games announced themselves with an `h2` carrying old
Tailwind classes, so they were the wrong heading level *and* the wrong typeface. They now use the
one `.sm-page-title` rule the rest of the wing already had; Journey's visible headings are all
chapter headings, so its page name is there for a screen reader only. Mission and the "coming soon"
page are `h1`s too, and every `<section aria-labelledby>` now names a heading that exists inside it.

### A class selector was beating every button rule

The v5.9 mapping of the old Tailwind fills (`#ee-main [class*="bg-nasa-blue"]`) is specificity (1,1,0)
and outranked the ids that style the wing's buttons, so *Next Question*, the AI help button and the
restart button rendered as 4% chips with 64% text. The mapping now leaves buttons and links alone.
A contrast sweep over all eight pages is clean.

### The quiz told the eye nothing and the ear less

Answers carry `aria-pressed`, the bar is a `progressbar` with a live value, the options are a
labelled group and the feedback line is `aria-live`. The badge that said **05 — Mission Check
Assessment** under an eyebrow that said **Chapter 03** now says 03.

### The journey diagram never opened

The breakup scene is `display:none` until its page is routed in, so the load-time rect was zero and
the eight pieces stayed hidden until the visitor scrolled. It watches the element itself now. Behind
that: the core had lost its 64px circle when the scene was renamed (`#breakupScene` →
`#sm-breakupScene`), and `sm-v2.js` carried a second, dead copy of the same scroll handler —
removed.

### Pages ended in different places

The games menu was the last page you could only leave by the strip; it now ends `← Explore /
Memory →` like its neighbours. The comic's front door no longer sits above its own page title,
Explore and Games have the eyebrow every other page has, and the Explore standfirst no longer
repeats its title. The last cyan chrome in the wing — the mission overlay and the games standfirst —
is cream and paper, and `text-gray-300` is themed alongside `text-gray-400`.

### The main site's secondary grey was under AA

`--muted: #778079` is 3.73:1 on cream — the masthead nav, every card's second line, every standfirst
in the collection pages. It is `#666f68` now (4.7:1), with the inactive language cell and the nav
links taking the same tone.

Details and measurements: `docs/audits/AUDIT-v6.2-consistency.md`. Screenshots:
`docs/screenshots/v6.2/`.

---

## v6.1 — 2026-11-17 — "The wing knows where it is"

> **"Continue on improving ui ux consistency and navigation of every single part in the site
> especially the space part."**

v5.7–v5.9 made the two halves *look* alike; v6.0 made the comic findable. This pass is about **where
you are and what you can press next** — measured first, at 1440 / 1280 / 1139 / 1024 / 940 / 900 /
390, then changed.

### The strip was clipped on every laptop under ~1130px

The wing's masthead holds eight names that need **564px** of their own, and it only became a menu at
`max-width: 860px`. At 1024 the strip got 445px: **six of eight names were cut off.** It now
collapses at **1139px**, the first width at which it demonstrably fits.

### The phone menu was a poem, not a menu

The main site's menu has been a sheet with left-aligned rows, hairline dividers and grouped headings
since v5.x. The wing's was a translucent floating card with **centred** 41px rows, no dividers, and
the site's five collections in a two-column grid. It is now the same sheet in the wing's ink:
opaque `#0b0e0c`, square to the bar, rows 52px left-aligned with hairlines, three group headings
(*Space Memory · The Wing · Everyday Engineering*), the current row marked with the accent rule, and
a scrim that dims the page behind it. A row press closes it (in the capture phase — Space Memory's
router stops the click before it reaches the nav, which is why the sheet used to stay open over the
page it had just opened), and so does a press on the dimmed page. The assistant button steps out of
the way while it is open.

### The strip disagreed with the chapter chain

Pages are numbered 01 Journey · 02 Artifacts · 03 Quiz · 04 Comic with Memory as the index; the nav
put Explore and Games in the middle of that run. Order is now
`Home · Memory · Journey · Artifacts · Quiz · Comic · Explore · Games`, and three ends of the chain
were wrong and are fixed:

| page | before | after |
|---|---|---|
| Journey | *Explore the worlds →* | **Artifacts →** |
| Quiz | **← Worlds** | **← Artifacts** |
| Comic | *Back to Memory →* | **Memory →** |
| Explore | nothing | **← Memory · Games →** |

### "Home" was lit while you stood in the Comic

`lightTab()` fell back to `'home'` for fragments the SOLVIX router does not know — and none of Space
Memory's are. The marker therefore depended on which of three routers painted last: at 390 it landed
on Comic, at 1024 on Home, for the same URL. It now matches the fragment's first segment (so deep
links mark their own page), and all three painters set `aria-current="page"`.

### The Memory index listed a chapter that does not exist

Its cards read `02 · Archive — Explore Worlds`, while chapter 02 is **Artifacts** — which had no card
at all. The index now lists `02 · Archive — The Artifacts`, and Explore sits beside the chapters as an
unnumbered tool card, so the numbers on the cards and on the pages agree.

### The main site had the same gap, in reverse

Fourteen heritage and twenty-four robotics lectures have ended with `← All 14 heritage models` since
v5.x; the **thirty-six core lectures** had only prev/next. They now carry `← All 36 lectures`.

### "Main site →" always went to the front door

Leave `#/heritage` for the wing, press *Main site →*, and you were back on the hero. The `Referer`
header drops fragments, so the main site writes its hash into `sessionStorage` on the way out and the
wing reads it back into both "Main site" links. Measured: `#/heritage` → wing → *Main site →* →
`#/heritage`, Heritage marked current.

### Verified

- `node page.test.cjs` → **29 passed, 0 failed**.
- 15 routes across both apps: every route marks its own nav item, every title is its own, no page
  errors.
- Phone menu at 390 and 1024: 52px rows, no overflow, page dimmed, current row marked.
- Strip at 1280: 705px, no overflow, eight names in reading order.
- Audit: `docs/audits/AUDIT-v6.1-navigation.md` · screenshots: `docs/screenshots/v6.1/`.

---

## v6.0 — 2026-11-17 — "Why can't I find the comic"

> **"why can't i find the comic"** — pointing at the Drive folder that holds it.

Fair question, and the answer was not "it is missing". Every one of the fifteen pages was
already in `space/images/`, byte-identical to the Drive originals, wired into
`space/js/sm-comic.js`. It was *unfindable*, for four reasons that compounded:

1. **The shelf had no cards.** The markup says `.sm-world-card`; every card rule in the wing
   was written for `.world-card`. So the three worlds rendered as three bare words floating
   in space — no border, no surface, no shadow on their planets — and nothing about the page
   said "you can open this".
2. **The only finished comic was three clicks deep**: world → story → format → reader, with
   two of the three worlds empty. Clicking Moon or Deep Space landed on "Coming soon".
3. **The page's first paint threw.** `show()` built the back-label with
   `STORIES[world][story].title` before a world was chosen, so `STORIES[null][0]` threw, the
   rest of the initialisation never ran, and the heading stayed frozen on the static
   "Choose a World" while the Reader, the shelf copy and the counts never arrived.
4. **The reader was taller than a laptop.** The book is 1.5× its own width; a flat 430 px
   made it 645 px tall, so the arrows, the page counter and the sound toggle sat below the
   fold and the cover looked cut off.

### What changed

- **A front door.** `#comic` now opens with *Read it now · Marv's Comic Book · 15 pages ·
  Mars → Open the comic*, one click from the shelf to page one, cover art included.
- **Cards again.** `.sm-world-card` gets the surface, hairline, radius, planet shadow, hover
  lift and focus ring the design system already gave `.world-card`, plus an accent hairline
  in each world's own colour.
- **Honest labels.** Each world says what is actually on it — *1 comic · 15 pages* for Mars,
  *Two stories · in the works* for the Moon and Deep Space — computed from `STORIES`, so a
  new comic updates its own label the moment it ships.
- **Deep links.** `#comic`, `#comic/mars`, `#comic/mars/0`, `#comic/mars/0/comic`. The merged
  router now resolves a hash by its first segment, and `sm-comic.js` reads the rest. The
  Memory archive's *04 · Read — Marv's Comic* card and the home page's *Read the comic*
  button point straight at the reader instead of the shelf.
- **A reader that fits.** `--pw` is bounded by the viewport (`100svh`), the blurb is dropped
  while a page is open, and the last blue glass pill on the page — the reader's back link —
  now wears the site's neutral glass.
- **A plan for the rest.** `docs/plans/COMICS-PLAN.md`: the five empty comics (Moon ×2, Mars 2,
  Deep Space ×2) in build order, with working titles, page counts, house style per world, the
  six videos, the asset rules and a per-slot definition of done.

The comic is a Mars story, so Mars is the world that gets a count; the Moon and Deep Space
now say plainly that they are being drawn rather than silently showing nothing.

### And then it still would not open (v6.0.1)

> **"when i open the comic [Read it now · Marv's Comic Book · Open the comic →], doesn't open"**

Two more faults, both between the reader and the wing's *older* router:

- **The old router claimed the fragment.** The SOLVIX handler at the bottom of `index.html`
  catches every `a[href^="#"]`, calls `parseCurrentRoute()`, and anything it does not
  recognise becomes **home**. `#comic/mars/0/comic` is not `#comic`, so it flipped the page
  to Home (or, on a cold load, never left it). It now knows which fragments belong to Space
  Memory (`SM_OWNED`, matched by *first segment*) and leaves them to the merged router.
- **The reader module had no cache-buster.** `js/sm-comic.js` was the one script in the wing
  loaded without a version query, so a browser that had visited before kept running the old
  reader — which has no deep-link support at all — against the new markup. The front door
  would set the address and do nothing. It is now `sm-comic.js?v=6.0`.
- The reader also handles `a[href^="#comic"]` clicks itself, in the capture phase, so the
  front door opens whether or not a router gets there first.

If you were already on the page when this landed, one hard reload (`Ctrl/Cmd + Shift + R`)
makes certain — after that the version query keeps it fresh.

### And the pages did not turn (v6.0.2)

> **"it doesn't show the pages nor animation of the comic"**

The reader script was building a flipbook out of `.sm-cbook`, `.sm-csheet` and `.sm-cf`, and
**none of those three classes had a single rule in the stylesheet**. The old, unused
flipbook in this file is `.cbook` / `.csheet` / `.cf` — the namespaced copy the Space Memory
merge introduced was never styled. So the sheets were ordinary blocks stacked down the page:
the cover filled the frame, everything else sat underneath it, and the page turn had nothing
to animate because there was no `preserve-3d`, no `rotateY`, no `perspective`.

Ported the flipbook from the Drive build under the wing's names: stacked sheets with
`transform-origin: left center`, `transform-style: preserve-3d`, a 0.9 s cubic-bezier
`rotateY(-180deg)` turn, hidden back faces, the paper texture and gutter shadows, the
`THE END!` blank, and single-page mode (`opacity` fade + `pointer-events: none`) for phones.

Now: two-page spread on desktop (340 px faces, 8 sheets), one page at a time under 900 px,
every one of the fifteen images loads (checked `naturalWidth` on all of them), and the label
counts *Pages 2–3 of 15* as the sheet turns.

### Verified

- `node page.test.cjs` → **82 passed, 0 failed** (17 new assertions for the shelf).
- 1440×900: shelf card 312×333 with a 190 px planet, front door 1000×126, reader book
  680×510 with the arrows at y 831–871 inside a 900 px viewport.
- 390×844: front door stacks to two rows, reader book 328×491, arrows at y 786–826.
- Cold load of `#comic/mars/0/comic` → reader open on the cover, "Page 1 of 15".
- Memory archive → *Marv's Comic* → reader, no intermediate shelf, no page errors.

---

## v5.9 — 2026-11-17 — "The Space Wing speaks the site's language"

Two notes from the reader, in the same breath:

> **"vesta and ceres look redicoloussssssssssss"**

> **"still the space wing feels seperate than the main website, it doesn't give a better ux feeling"**

v5.8 gave the wing one control vocabulary. It was still the *wing's* vocabulary: a near-black page,
cyan everything, Michroma headlines, a pill trough for the nav, neon rings on every control. The
main site is cream paper, ink, one orange accent, Space Grotesk over DM Sans, thin hairlines and a
plain text nav with an orange rule under the page you are on. This pass makes the wing speak that
language, and fixes the two worlds that were not wearing their own surfaces at all.

### Why Vesta and Ceres looked wrong (the actual defect)

Two bugs, both in `space/js/planets-extra.js`, both invisible in the CSS:

1. **They were never wearing their own maps.** Every texture cloned from the Moon shared one
   `Source`, and this three.js build has no `Source.clone()`. Each `image = photo` therefore wrote
   over *every* world: Vesta ended up wearing the Moon's surface, and once its normal map arrived it
   wore `vesta-normal.png` as its colour. The atlas in `textures/worlds/` was correct all along.
   Fixed by giving each texture a source of its own (`detach()`).
2. **The surface arrived without its mipmaps.** A texture that has already been drawn keeps the
   shape of the image it was first uploaded with, so swapping the 4×4 stand-in for the photograph
   left a flat, blurred sphere. `repaint()` builds a fresh texture when the photograph loads.

Then the frame around them:

- **The halo was a plate.** The bundle draws a flat disc of colour behind the sphere; around Vesta
  it read as a grey saucer. It is now a soft ring measured against the sphere's own radius, and it
  is gone entirely on airless worlds — Vesta, Ceres and the Moon. Jupiter keeps a thin warm rim.
- **The stage was sliced by the fold.** `46vh` instead of `52vh`, so a world sits inside the page
  with room under it, and the page title clears the masthead.
- The drifting belt rocks are dimmed to 50%: weather, not a second scene.

### The site's voice, in the wing

- **Type.** `@font-face` for DM Sans straight from `assets/fonts/` (the wing had *no* font loading of
  its own), Space Grotesk for every headline, DM Sans at 17/1.62 for every paragraph. Michroma is
  retired from the chrome; Bangers stays inside the comic, where it belongs.
- **The masthead is the main site's masthead.** `✳ Everyday Engineering` as the brand — and the way
  back to the parent site — with `SPACE WING` beside it, a plain text nav whose current page is
  underlined in orange, and one bordered `Main site →` pill where the main site keeps `Start with 01`.
  The floating back chip and the breadcrumb are both gone: the brand is the way back.
- **One accent: orange.** The eyebrow is the site's eyebrow — 12.5px, `.16em`, with the 26px orange
  dash. The hero's second word is orange, exactly as the main hero's is. Labels, chips, HUDs and
  status lines lose their cyan.
- **Paper and ink for "selected".** Nav tab, world tab, world switch, puzzle segment, chip: cream
  fill, dark ink in it. Primary buttons are cream paper; secondary buttons are a hairline.
- **Surfaces.** 14px cards, cream hairlines, one soft shadow, no glow.
- **The leftovers.** Quiz score, progress bar, Tailwind chips, the game cards' neon haze, the
  telemetry line, the cover's cyan CTAs, the assistant panel and its send button — all in the same
  paper now.
- **Phones.** The six-world strip wraps into rows instead of running off both edges; the assistant
  button steps up out of the buttons.

### Verification

- `node page.test.cjs` — **65 passed, 0 failed** (six new checks: own texture sources, fresh
  texture on load, repainted relief, the halo ring, airless worlds, the site's type and accent).
- 1440×900 and 390×844 shots of home, memory, journey, artifacts, explore (all six worlds), games,
  quiz, comic, the cover and the assistant panel.
- `docs/audits/AUDIT-v5.9-space-wing-voice.md` carries the before/after table.

---

## v5.8 — 2026-11-17 — "The Space Wing joins the control system"

The request: **"Continue on improving ui ux consistency of every single part in the site especially the
space part, open pr."**

v5.7 gave the main site one control vocabulary. The Space Wing, which lives in its own document with
its own stylesheet, kept the vocabulary it had grown — and it had grown a different word for every
idea. This pass measured the wing the same way, then made it read from the same dictionary.
`docs/audits/AUDIT-v5.8-space-wing-system.md` has the full table.

### What the measurement said

Computed styles, ten routes, 1440×900:

- Buttons came in **55px, 48px, 44px and 39px**, all with the same job.
- Three tab strips: the nav's 14px-radius box, a 999px world strip, and Space Memory's own 16px box —
  and three different ways of drawing "selected" (a translucent wash with a ring, a 30% blue wash,
  and a Tailwind `bg-nasa-blue` class rewritten from JavaScript).
- Micro-labels ran **9.5, 10, 10.5 and 11px** with trackings from `.02em` to `.22em`.
- Page titles came in two sizes with **opposite** letter-spacing (+.44px on Explore, −.44px on the
  Quiz) and one in Bangers, a comic face, on a page whose controls were all Michroma.

### The wing's half of the system (`<style id="ee-wing-consistency">`)

Not a new idea — the main site's rules in the wing's colours:

- **One pill** in three sizes: 48px page action, 40px control, 32px chip; 999px radius, one border.
- **One row** at 12px radius for answers, map tags and sensor labels; **one card** at 18px.
- **One selected state**: the accent fill with the ink flipped out of it — nav tab, world tab, world
  switch, puzzle segments and chips all draw it the same way.
- **One hover**: outline and glow, never movement (`.sm-btn`, chips and the back link stopped lifting).
- **One micro-label**: 11px mono, `.14em` — eyebrows, rail captions, map tags, telemetry, the
  breadcrumb and the menu's collection labels.
- **One page title**: Michroma, `clamp(26px, 3.2vw, 40px)`, no tracking, on every page.
- **One focus ring**: 2px accent, 3px off the edge, on everything focusable.

### The wing's own defects, found while measuring

1. **The floating back chip was sitting on the pages.** On Journey it covered a chapter heading; on
   Artifacts a page's own back pill sat beside it in the same corner. Above the menu breakpoint the
   breadcrumb beside the mark is the link to the parent site now and the chip stands down; below it
   the crumb is hidden with the nav, so the script moves the chip into the bar as one 40px round
   button. One way back at a time, and nothing floats over content.
2. **Page actions were half-cut at the fold.** The end-of-page row is centred now (`.sm-actions-end`,
   replacing an inline `justify-content: space-between`) and `#ee-main` ends in 96px of clearance, so
   neither fixed corner can land on the last row.
3. **Space Memory's world switch did nothing.** Its three buttons had been mangled into
   `data-sm-world="'moon')"` by an earlier splice — no handler at all — so "Mars" and "Deep Space"
   were inert. They call `switchWorld()` again, and `switchWorld` toggles a class instead of
   rewriting `className` with Tailwind utilities.
4. **Three CTAs pointed at a route that does not exist.** "Explore by worlds", "Explore the worlds →"
   and the hub's Archive card all linked `#explore`; the section is `#worlds`.
5. **The quiz was the last page outside the system.** Answer rows were Tailwind defaults and their
   right/wrong states were utility colours swapped from JavaScript. They are `.quiz-opt` rows with
   `.is-ok` / `.is-bad` / `.is-dim`, the same semantic green and red as the rest of the wing, and the
   feedback line, "Next question" and "Try again" are pills.
6. **Journey's chapter headings outshouted the page.** Set in the UI face at 48px — louder than any
   page title on the wing — they are 32px Michroma now, one step below the page title, with the
   chapter number in the same chip the rest of the site uses.
7. **The Games menu was top-heavy and left-aligned** against cards that were themselves centred.
   Centred, vertically composed, and its card titles come down from 34px to 24px so the page has one
   loudest thing instead of two.
8. **The comic keeps Bangers where the comedy is** — the frames and the "coming soon" panels — and
   stops using it for the page title.

### On phones

- The three tab strips scroll sideways instead of wrapping their labels onto two lines.
- The hero's three actions stack as one full-width column instead of a ragged 2 + 1.
- The open menu's current page carries the same solid fill it carries in the strip; with the sliding
  ink hidden, its dark text had been sitting on a dark wash.

### Checks

Screenshot pass at 1440×900 and 390×844 over `#home`, `#memory`, `#journey`, `#memory-worlds`
(both Moon and Mars), `#worlds`, `#mission`, `#devices/eagle`, `#game`, `#quiz` (idle and answered),
`#comic` and the phone menu: no console errors, no layout overflow, no fixed control on top of
another. Structure suite: **54/54** (`page.test.cjs`). The only requests that fail are the wing's
own missing mascot PNGs and audio manifest — unchanged since v5.6.

### Still open

1. The puzzle and hangar boards keep some of their own Tailwind utilities inside the board itself;
   their shells, buttons and segments are on the system now, the play surfaces are next.
2. The worlds globe's map tags can sit flush with the screen edge on a 390px phone when a point is
   near the limb of the sphere.
3. Part chips keep their data casing on the main site (`Six systems` beside `STRUCTURE`).

---

## v5.7 — 2026-11-17 — "One system for every control"

The request: **"Continue on improving ui ux consistency of every single part in the site."**

The site had a design system and an upgrade layer stacked on top of it, and every pass that added a
control also added its own recipe. This pass measured the result across six routes and collapsed it.

### What the measurement said

Computed styles, six routes, 1440×900 (`docs/audits/AUDIT-v5.7-ui-system.md` has the table):

- `.hud-btn` came in **four** variants — 26px/10px and 26px/11px, glass and ink.
- A selected filter chip was ink; a selected layer chip was **orange**; a selected model chip was
  ink again. The same "on" meant two different colours.
- Micro-labels ran 10.5–12.5px with five different trackings (.10, .12, .14, .15, .16em).
- Native `select`s were 8px rectangles sitting between 999px pills.
- Focus was handled four ways, including `outline: none` on fields.

### The one system (`css/consistency.css`, loaded last)

One token block and five rules: **one selected state** (ink fill, cream text), **one hover** (orange
outline, nothing moves), **one pill** in two sizes (32px, 26px), **one micro-label** (11px, .14em),
**one focus ring** (2px orange, 3px off the edge).

### Beyond the controls

- **The model toolbar is one bar.** Twelve loose pills in two ragged rows floated over the hardware
  on every model page, covering the machine. They are one glass trough now, hugging their content
  and centred, with the status badge moved to the top of the frame. Same geometry in the lecture
  sidebar, the heritage teaser, the Lab and both compare slots.
- **The language switch is a two-cell control.** The 24px knob in a 74px pill left "EN" half on and
  half off the dark knob; and in Arabic the knob crossed to the wrong cell. Both fixed.
- **The phone menu is opaque.** 97% cream still let the hero headline read through it.
- **The heritage teaser stops shouting.** Its part callouts collided with each other, with the model
  and with the card edge; the teaser shows the machine, the model page shows the parts.
- **Story mode loses its state glyphs.** "Narrate ●/○" and "Follow part ●/Whole model ○" said the
  state twice; the ink fill says it once, on every page.
- **The masthead stops being a window.** 78% opaque cream turned a scrolling photograph into a grey
  slab with a visible corner wherever the backdrop blur was unavailable. 94%.
- **Two strings that fell through Arabic** — the home stats line and the "stories finished" note were
  built with numbers in them and missed the exact-match dictionary; they have dynamic patterns now,
  and `Robotics Collection →` has an entry at all.

### Checks
Screenshot pass at 1440×900 and 390×844 over `#/`, `#/lectures`, `#/lecture/1`, `#/heritage`, `#/lab`,
`#about`, story mode and Arabic mode: no console errors, no 4xx, no overflow. Space Wing suites
unchanged: 15/15, 10/10, 14/14.

### Still open
1. Part chips keep their data casing (`Six systems` beside `STRUCTURE`); normalising it would rewrite
   36 models' part names.
2. `.btn` keeps two sizes on purpose — 50px for a page's primary action, 32px inside a panel.
3. Arabic covers the chrome, not the long-form lecture prose.

---

## v5.6 — 2026-11-17 — "The Space Wing is one site, and the hardware is on screen"

The request: **"the ui ux consistency really bad, the space part of the site is really messy and not
organized, the other space 3d models aren't present."** Both halves were true, and one bug was
doing most of the damage.

### The mess was one stray closing tag

The astronaut on the Space Memory hub was written as `  </section></div>` — an extra `</section>`
that closed `#memory` a few hundred lines early. Everything after it in that block, the four
01 Story / 02 Archive / 03 Check / 04 Read cards and their two wrappers, was then re-parented
into `#ee-main` as a **sibling of every page section**. Since `#ee-main` carries a scroll
translate, those cards rendered pinned to the top of the viewport on *every* route — over the
masthead, over the globe, over the 3D stage. That is what "messy and not organized" was:
not a taste problem, a broken document tree. It is `</div></div>` now, and a depth scan of the
section structure is part of the checks.

### The other spacecraft were always there — behind the mess

All nine dossier models exist and render: the lunar module (Eagle and Intrepid), Surveyor, Viking,
Sojourner, Spirit and Opportunity, Phoenix and InSight, NEAR Shoemaker and Dawn. Two things hid
them:

- the cards overlaying the stage on every dossier, and
- a fixed camera distance of 6.3 units that framed a wide machine like Dawn as a thin line in an
  empty stage.

The viewer now measures each model's box against the field of view it is actually seen through
and places the camera at the distance that fits it, so every dossier is composed the same way and
nothing is cut off. Ground scenes also lost some of their blown-out exposure, which had turned the
lunar module's white ascent stage into a flat blob.

### Consistency, page by page

- **One page frame.** Every section takes its first breath from `--wing-top` and its last from
  `--wing-bottom`; the two Space Memory section titles that were 52px are back on the 44px
  display size the rest of the wing uses.
- **One card.** `--card-radius`, `--card-border` and `--card-surface` are shared, and the Games
  cards now sit on the same surface as everything else instead of their own two-pixel neon frame.
- **One eyebrow.** The world name, the section kickers and the card labels share tracking and size.
- **Room at the bottom.** `#ee-main` ends in 64px of clearance so the fixed back-chip never sits
  on the last row of a page.

### Three layout bugs found while measuring

1. **Phones had no menu.** The sound button was `position: absolute; right: 10px` under 600px,
   directly on top of the 44px sections menu, and swallowed the tap. It now stands beside it.
2. **The globe was sliced by the fold.** `.globe-stage` was a fixed 540px under 132px of copy, so
   the bottom of the sphere fell off the screen. It is sized from the height left over.
3. **The machine stage pushed its own caption off screen.** `.mis-stage` was a full `100svh` *below*
   the masthead, so the title, subtitle and Read-about-it button sat 64px past the bottom edge.
   It is `calc(100svh - 64px)` now.

Also: a dossier (`#devices/<id>`) now keeps **Explore** lit in the masthead instead of showing no
active tab, and two machines that share a landing site (Surveyor and Intrepid) get label offsets
that clear each other instead of merely overlapping less.

### Checks
- `page.test.cjs` 15/15 (five new: shared page frame, one title size, the phone masthead, the
  dossier tab, and both stages fitting the fold), `worlds-assets.test.cjs` 10/10,
  `planets-runtime.test.cjs` 14/14.
- Screenshot pass at 1440×900 and 390×844 over all nine routes: no horizontal overflow, no
  element left outside its section, every dossier photographed on its own world.

### Still open
1. `assets/mascot/mascot-*.png` and `assets/audio/manifest.json` do not exist; the page falls back
   to the browser's speech voice and no cut-out astronaut is drawn. Both are optional assets.
2. Two stale `rel=preload` hints in the globe bundle (`moon-dem.png`, `moon-lroc-color.jpg`).
3. The explorer's pin labels still collide on a narrow phone when three machines share a face.

---

## v5.5 — 2026-11-17 — "The worlds look like the worlds"

The request: **"the worlds look disgusting, not even close to real things, search for 3d models
online and use them."**

It was fair. v5.4 did not photograph Jupiter, Vesta and Ceres, it **drew** them: the belts were
sine curves wrapped round a table of latitudes, the craters were a seeded random scatter of
radial gradients, and Rheasilvia was a circle of darkening at the south pole. No amount of tuning
that gets near a real photograph, because none of it is one.

### The drawing code is gone

`js/planets-extra.js` no longer contains a single painter — no band table, no seeded scatter, no
`paint(w, h)`. A world is now a file plus the turn it opens on (the asteroid belt's no-WebGL
fallback still draws its two rocks as silhouettes — objects in a scene, not a world's surface):

| World | Map | Relief |
|---|---|---|
| The Moon | `textures/moon-lro-color.jpg` (replaced in place) | the bundle's own LOLA bump |
| Mars | `textures/mars-globe.jpg` (replaced in place) | — |
| Jupiter | `textures/worlds/jupiter.jpg` | — |
| Vesta | `textures/worlds/vesta.jpg` | `worlds/vesta-normal.png` |
| Ceres | `textures/worlds/ceres.jpg` | `worlds/ceres-normal.png` |

- **Real Jupiter.** Cassini and Hubble OPAL imagery (the Great Red Spot, the festoons along the
  equator, the white ovals south of it) instead of a colour table.
- **Real Vesta.** Dawn's framing camera: the Rheasilvia basin and the troughs that ring the
  equator are where they are because the spacecraft flew over them.
- **Real Ceres.** Dawn's albedo, stretched out of the noise, times shaded relief from Dawn's own
  DTM. Occator's bright salt lands at 19.8°N, 120.7°W — because that is where it is.
- **Real relief.** Where a mission mapped the ground in 3D, the DTM's normals are worn as a
  **normal map**, so the globe's own light catches the crater walls instead of sliding over a
  decal. This is what turns a photograph of the Moon into a world with mountains on it.
- **The Moon and Mars too.** Both kept their photographs but not their files. The Moon's globe
  map was washed out and banded where it had been resampled; Mars' read purple and flat. Both are
  rebuilt from the same mission mosaics, tone-matched to the globe's key light, and **replaced in
  place** — the two files `js/globe-viewer.js` loads by name (`textures/moon-lro-color.jpg`,
  `textures/mars-globe.jpg`) — so the 3D globe picks them up without a line of new code and
  without a fifth patch to a build artefact.
- **One table, one truth.** `js/explore.js` names the same files in `MAP_FILES`, so the flat
  canvas fallback (no WebGL) draws the same world the 3D globe does. The `SolvixPlanets.sample()`
  painter bridge is removed with the painters.

### Credits

`space/README.md` now carries a **Where the maps come from** table: NASA/GSFC/ASU (LRO), NASA/JPL/
USGS (MOLA, Viking), Cassini (NASA/JPL/SSI) and Hubble OPAL via Askaniy Anpilogov (**CC BY-3.0**),
and Dawn (NASA/JPL-Caltech/UCLA/MPS/DLR/IDA, USGS Astrogeology) with the PDS citation the USGS
asks for. The limb maps come from the Celestia Content project (GPL-2.0-or-later over public-domain
NASA data). Nothing in `textures/worlds/` is invented.

### Checked

- Every map is 2:1, 2048×1024, and measurably a photograph rather than a flat fill.
- `js/planets-extra.js` and `js/explore.js` parse; every `<script>` block in `index.html` still
  parses as one unit; no `paint(`/`sample(` painter path is left.
- The six tabs, the pins, the encounter card and the dossiers are untouched by this change.

---

## v5.4 — 2026-11-18 — "More worlds"

The request: **"Explore by Worlds … we need to add more planets and astronomical worlds."**

The atlas held three globes — the Moon, Mars and the asteroid belt — because the archive's nine
machines only ever reached three places. That is right about the machines and thin for a page
called *Explore by Worlds*: a visitor looking for planets found one, and the map stopped at the
edge of the inner solar system.

### Three more worlds, and the first ones with nothing on the ground

- **Jupiter.** Pioneer 10 crossed in December 1973, Voyager 1 and 2 in 1979 — three machines that
  flew past the cloud tops and kept going. Nothing has landed there and nothing can, so their
  pins are **amber** and they open an **encounter card** (what happened, on what date, how close)
  instead of a mission page. The world's own blurb says so on the page, and the card repeats it.
- **Vesta and Ceres.** Dawn is the one machine with two addresses: a year at Vesta, three and a
  half at Ceres. Its pin now stands on both, at Rheasilvia and at Occator, opening the same
  mission page from either. Vesta is a *blurb* worth of world made of shattered rock; Ceres is the
  largest body in the belt, with salt in the crater floor.
- **The line under the name.** Each world now says what it is in one sentence — the `WORLDS`
  blurbs existed since v5.0 but nothing had ever printed them, because the element they were
  written for was never in the markup. Six worlds and a sentence each is the difference between a
  tab strip and an atlas.

### How the globe learned three new worlds without being rewritten

`js/globe-viewer.js` is a 3,800-line bundle wrapped around two spheres, the Moon and Mars, each
with a NASA photograph stretched over it. Teaching that bundle about every planet would mean
editing a build artefact; instead **`js/planets-extra.js`** patches the class once it has loaded.

- One more sphere per world, **copied from the Moon's geometry**, so every world is the same size
  on screen and the pins land on drawn ground at the same coordinates.
- The map is **painted in the browser** into a canvas in the same equirectangular layout the
  photographs use: Jupiter's belts and the Great Red Spot, Vesta's craters, troughs and southern
  basin, Ceres' grey ground and salt. Each world is turned to open on the thing it is known for —
  the spot, Rheasilvia, Occator.
- The new spheres join the **same spinner** as the Moon, so the globe's turn, the drag and the pin
  projection carry them for free; only visibility, halo colour and starting turn needed wiring.
- Ceres begins on its painted map and **swaps in Dawn's photograph** when the image arrives.
- The flat canvas fallback (`js/explore.js`, for browsers without WebGL) reads the same painted
  maps at its own size, so both globes agree.

Belt behaviour, the hop between machines and the nine mission pages are untouched.

### One globe, not two

The first cut of this had `js/planets-extra.js` announce the new worlds with the same event
`js/globe.js` uses — `solvix:globe-ready` — and `js/explore.js` answers that event by building a
globe. So every page load built **two**: one when the bundle arrived, another when the worlds
did, the first disposed underneath its own render loop. Two WebGL contexts in a row is how a
phone loses the first, and how a page ends up with a globe that never draws.

- The worlds now announce themselves separately, as `solvix:planets-ready`.
- `js/explore.js` exposes the globe it holds (`SolvixExplore.globe()`) and, on that event, hands
  the new worlds to **the globe already on the page** (`installWorlds()`) instead of asking for
  another one. Only if there is no 3D globe yet — the flat fallback — is one built, and by then
  the class already knows the new worlds.
- Everything the module adds to a globe is wrapped: if a world cannot be added, the globe and the
  rest of the page behave exactly as they did in v5.3.

### If it breaks, it says so

The wing had no way to report a fault: a thrown error left a dead page and a silent console. It
now carries one quiet line, bottom-left, dismissible, at most twice a page load — the error's own
message and nothing else. `space/index.html` § `#ee-fault`.

### Getting in was too fragile

Clicking **Explore by Worlds** could leave you on the wing's home page. Two ways in
ended there:

- a fragment in the site's other style — **`#/worlds`**, the form the main site's router
  uses — was read as an unknown page, and in this app an unknown page is the home page;
- where the frame refuses `history.pushState` (a sandboxed preview, a browser with history
  locked down) the fragment never moved, so the router kept reading the old, empty one and
  painted home again.

The router now accepts a leading slash and a stray capital in a fragment, and moves by
fragment first: if `pushState` is refused — or silently does nothing — `location.hash` is
set directly, and machine pages get the same fallback.

### Verification

- `.tmp/spacetest/worlds.test.cjs` — **41 assertions** against the real page and the real
  `explore.js` in jsdom: six tabs in order, six pixel icons, the blurb, three pins on the Moon,
  four on Mars, two encounters on Jupiter, Dawn on Vesta and on Ceres opening mission page 8, the
  encounter card opening on a date and closing on Escape, a card left open closing when the world
  changes or the page is left.
- `.tmp/spacetest/planets.test.cjs` — **27 assertions** with the real bundle imported and the real
  module patched in: three spheres added once and only once, hidden until chosen, materials
  carrying painted maps and no lunar height map, Jupiter alone with the Moon and Mars stood down,
  halo colour and starting turn per world, the asteroid belt still owning its rocks, the Moon
  restored.
- `.tmp/spacetest/globe-upgrade.test.cjs` — **13 assertions** on the globe's life: one globe per
  page load, the new worlds joining it in place, a repeated announcement changing nothing, and a
  world that throws leaving navigation, pins and the page intact.
- `.tmp/spacetest/route.test.cjs` — **17 assertions** on the ways into Explore by Worlds,
  seven of which fail against the previous build (both failure modes above, and the machine
  page that opened with an empty address).
- `.tmp/spacetest/nav.test.cjs` — **23 passed / 0 failed** (v5.3 chrome still intact);
  `css.test.cjs` — **0 parse errors**.
- The maps were looked at before shipping: `.tmp/render/globe-preview.py` projects them onto a lit
  sphere at the size a visitor sees, which is how the moiré in the first rock surface and the
  Great Red Spot facing the wrong way were caught.
- HTTP sweep on the local server: `/`, `/space/`, `/space/index.html`,
  `/space/js/planets-extra.js`, `js/explore.js`, `textures/ceres-color.jpg` — all **200**.

---

## v5.3 — 2026-11-18 — "The Space Wing joins the site"

The request: **"improve the space wing ui ux consistency and organizing and navigation with the
main site."**

The wing arrived as a complete app with its own identity, and nothing in it said where it lived.
Its header was a SOLVIX mark, eight links and a sound button; the only sign of the parent site
was a chip floating in the corner; on a phone those eight links shrank to 13px and wrapped; the
active tab was indicated by a glowing highlight and nothing else; ten routes shared one
`document.title`; and there was no skip link. Meanwhile the main site had just rebuilt its
masthead around a disclosure menu, `aria-current`, per-page titles and a skip link.

### The wing now answers "where am I" and "where can I go"

- **A crumb beside the mark** — *Everyday Engineering › Space Wing* — so the header itself
  declares the parent site rather than leaving it to the floating chip.
- **The main site's menu, in the wing.** Below **860px** — the point where the nav's own
  `max-width` runs out — the strip becomes a button and a panel with the same contract as the
  masthead: `aria-expanded` / `aria-controls`, a label that flips *Open / Close the sections
  menu*, bar-to-X icon, Escape closing with focus returned, any link press closing it, reset when
  the viewport crosses back, and the header pinned open while the panel is up (the wing normally
  slides its header away on scroll).
- **The site's collections travel with the menu.** A group at the foot of the panel links to the
  main site, Lectures, Heritage, Robotics and the Lab. Above 860px it is hidden, because there
  the strip and the ← chip already do that job.
- **`aria-current="page"`** on the active tab. Three routers (SOLVIX's, Space Memory's and bare
  `pushState` calls) all signal a route change by toggling the same class on the same links and
  nothing else, so a `MutationObserver` on those classes is the one hook that covers all three.
- **Per-route titles**: `Space Memory — Space Wing · Everyday Engineering`, `Quiz — …`,
  `Spacecraft — Space Wing · Everyday Engineering` for `#devices/<id>`, `Space Wing ·
  Everyday Engineering` for the hero.
- **Skip link** to `#ee-main` (`<main tabindex="-1">`), matching the main site.
- **Head parity**: description, `theme-color`, Open Graph tags, and a title that names the site.

### How it is built (and how to remove it)

One `<style>` and one `<script id="ee-wing-nav">` at the end of `<body>`; nothing in the delivered
app was rewritten. The CSS is gated on `body[data-ee-nav]`, which the script sets, and the button
ships `hidden`, so **if the script never runs the original strip is still there** — the failure
mode is the old app, not a wing without navigation. Deleting the block restores v5.2 exactly.

### Verification

- **23 jsdom assertions** on the shipped header markup with the injected script: initial state,
  the label flip, open/close, Escape closing and returning focus, a link press closing, the
  breakpoint reset, the five site links and their hrefs, `aria-current` following a router class
  change (exactly one current tab), and all four title cases including `#devices/<id>`.
- **`css-tree`: 0 parse errors** across all three stylesheets in the document, plus 13 assertions
  that every rule this pass depends on exists (menu hidden at base, nav hidden and shown in the
  860px block, button reveal, header row, site group, ink hidden in panel mode, skip link, chip).
- The document's tag structure parses **identically** to before the change (same 8 pre-existing
  quirks, nothing new, nothing unclosed).
- **Not rendered in a browser** — no headless Chromium here. The layout is reasoned from the
  cascade: the button takes `margin-left: auto`, the panel is absolutely positioned against the
  fixed header, and the panel scrolls itself at `72vh`. Worth one look at ~400px wide.

## v5.2 — 2026-11-18 — "The grey rectangles are gone"

The report, with a screenshot of lecture 23: **"remove these weird rectangle things that cover
all the 3d models, they look ugly and weird and don't have any function."**

### What they were

Not the model — the **v3.6 CAD-detail layer**. Each of its recipes drew a shell sized from the
part's own bounding box, in a dark steel that reads as grey card:

- `ribbedHousing` — six full-size ribs plus two end flanges plus a bolt ring. On lecture 23's
  Earth (a 4.8-unit sphere) that is a stack of 4.8-unit plates standing in front of the planet;
  the debris on top of it in the report is the bolt ring.
- `layeredPanel` — four laminae at 98% of the part's footprint: a solid slab where a wall, a deck
  or a panel should be. It is what turned the truss bridge's deck into a grey sheet covering the
  truss in lecture 32.
- `hopperDetail` — ribs again, plus a gate bar.
- `structuralSection` — on a group, two crossing boxes the size of the whole part.
- `bridgeJoints` — gusset plates whose bolt rings came out as columns of blobs.

None of it was selectable, none of it carried a label, and all of it sat between the camera and
the part it was meant to enrich. That is why it read as "no function": in the app it had none.

### What changed

`js/models/cad-detail.js` now retires those five recipes at the dispatcher, so every
`MODEL_RULES` entry stays in the file and the change is one line to undo. Everything that reads
as *detail* rather than *packaging* is kept: bolt rings, fastener grids, flanged pipes, vessel
bands and manway hatches, gear teeth, piston rings, valve springs, crank throws, graduated dials,
meridian bands, vent slots, chassis/axle detail, blade hubs and bound pages — plus all five parts
the layer promotes to selectable objects (piston rings, connecting rod, gear shaft, bearing caps,
bridge bolts).

Three follow-ons:

- The **connecting rod** (lecture 26) was built by `structuralSection`; it is now a flanged rod,
  so the part stays visible, selectable and true to its description.
- Lecture 32's explosion step read *"Remove gusset plates and bolts"*. With no gusset plates to
  remove it now reads **"Remove the connection bolts"** (Arabic updated in step).
- The last-resort fallback for a model whose rules match nothing asked for a rib housing; it asks
  for a bolt ring instead.

### Verification — and how it was seen

There is no headless browser in this environment and the browser CDNs are unreachable, so a
**software renderer** was written for the occasion: `three` is already vendored, `jsdom` stands in
for the DOM, and a z-buffered triangle rasteriser projects each factory's world-space geometry to
a PNG. That makes the model factories reviewable without a browser at all.

- Lecture 23, before → the Earth buried behind eight grey plates. After → Earth, two orbit rings,
  satellite, land patches, ground station.
- Lecture 32, before → grey deck slab over the truss plus black gusset debris. After → truss,
  deck, abutments with bolts.
- All 36 lectures rendered and reviewed as a contact sheet: no shells left, no model lost.
- Before/after for both models is committed as `docs/galleries/v52-rectangles-before-after.png`
  so the change can be judged without opening the site.
- A parts audit over **60 models / 462 tagged parts** confirms no part is left without geometry.
  The nine parts that report partial geometry are identical in the `?nocad=1` baseline, i.e. they
  were already like that in v3.5.
- `?nocad=1` still renders the plain build, and now also serves as the "no detail at all"
  comparison.

## v5.1 — 2026-11-18 — "Navigation and UI consistency"

The request: **"improve the navigation and the ui ux consistency."**

### The masthead, rebuilt

- **There was no mobile navigation at all.** Below 660px one rule hid every link except the CTA
  (`.masthead nav a:not(.cta) { display: none }`), so a phone offered *Start with 01* and nothing
  else — no Heritage, no Robotics, no Space Wing, no Lab, no About. The rule is gone; the bar now
  collapses at **900px** into a disclosure menu: a 42px button with a bar-to-X icon, a panel under
  the sticky bar (`100dvh` cap, own scroll, `overscroll-behavior: contain`), and a real open/closed
  contract — `aria-expanded`, `aria-controls`, `aria-label` that flips between *Menu* and *Close
  menu*, Escape to close with focus returned to the button, any link press closes it, crossing back
  above 900px resets it, and the label is bilingual.
- **The current page is now marked.** Every nav item carries `data-nav`, the router sets
  `aria-current="page"` plus `.is-current` (the same orange rule the hover state uses), and the
  mapping follows the collection: lectures 101–114 mark *Heritage*, 201–224 mark *Robotics*,
  1–36 mark *Lectures*, and the index marks *Lectures* too.
- **Section anchors stop re-rendering the page.** *Lectures* and *About* are in-page anchors, so
  every press used to re-run `renderIndex()` — remounting both live mini-models — just to scroll.
  When the index is already on screen the press now moves the URL with `pushState` (no
  `hashchange`) and scrolls smoothly; from any other view the normal hash navigation still renders
  the index first. Repeat presses do not stack history entries.
- **Anchors clear the sticky bar.** `#lectures` and `#about` get `scroll-margin-top` (84px, 76px on
  the compact bar) so a heading no longer lands under the masthead.

### Consistency fixes around it

- **RTL.** The nav used `margin-left: auto`; it now uses `margin-inline-start`, so the bar mirrors
  correctly in Arabic instead of pinning the links to the right in both directions.
- **Footer.** Four links carried the same inline `color`/`border-bottom` four times over. They are
  one `.foot-links` rule with a hover and focus state, inside a `nav[aria-label="Collections"]`
  landmark — no pixels changed, one source of truth added.
- **Skip link** now actually moves focus: `<main id="view">` gained `tabindex="-1"`.
- **Page titles have one source of truth.** `renderRoute()` wrote an English title and `syncChrome()` immediately overwrote it with the same string in the current language — two mappings to keep in step, and the first one was always dead. Only `syncChrome()` sets it now.
- **Buttons.** The Space Wing call to action read *Enter the Space Wing →* while every other
  collection reads *Open …*. It is now *Open the Space Wing →* (English and Arabic).
- **Labels.** The masthead item is *Space Wing ✳* rather than *Space ✳*, matching the footer, the
  teaser and the docs.
- **Arabic** — five new dictionary entries (*Space Wing ✳*, *Main navigation*, *Menu*,
  *Close menu*, *Collections*), one removed (*Space ✳*), one retitled (*Open the Space Wing →*).

### The Space Wing gets a way out

Its own nav walks eight pages of the wing and nothing else, so arriving there was a dead end.
A fixed **← Everyday Engineering** chip now sits bottom-left at `z-index: 902` — clear of the AI
buttons parked bottom-right at 900/901, and deliberately outside `#nav`, because the wing's ink
marker measures `#nav a.on` and would have been thrown off by an extra child.

### Verification

- **Functional tests in a real DOM.** `jsdom` loads the shipped `index.html`, the nav block is
  lifted verbatim from `js/app.js`, and 36 assertions cover: open/close, the label flip, Escape
  restoring focus, a link press closing the panel, `aria-current` for all eleven hash cases with
  exactly one active item, the section-anchor path (`defaultPrevented`, URL moved, element
  scrolled, **no** `hashchange`), and deep views keeping normal hash navigation. 36/36 pass.
- **CSS parsed, not eyeballed.** `css-tree` reports 0 parse errors across both stylesheets and
  confirms the eight rules that carry this pass (hidden toggle, panel open state, X icon, current
  page, `dvh` cap, scroll margin…).
- `index.html` tags balance, all 55 relative module imports resolve, every new dictionary key is
  present in the shipped sources, and the served pages still answer 200.
- **Still not rendered in a browser** — no headless Chromium here and the browser CDNs are out of
  reach. The layout was reasoned from the cascade, not seen. Please eyeball the 900px breakpoint,
  the open panel, and the wing chip in the live preview before merging.

---

## v5.0 — 2026-11-18 — "The Space Wing"

The request: **"add this space part to our site"**, pointing at the SOLVIX + Space Memory merged
build in Drive (folder `1rAak0ulYb2_QU5-LAecgENk_reI7t-1E`).

### What landed

- **`space/`** — the delivered merged app (147 files, 30 MB) vendored whole: `index.html` (579 KB,
  styles and router inline), the SOLVIX engine (`explore`, `viewer`, `globe`, `globe-viewer`,
  `detail-viewer`, `dual-craft`), the Space Memory runtime (`sm-v2`, `sm-journey`,
  `sm-worlds-data`, `sm-comic`), 13 glTF spacecraft, 10 planetary maps, 43 mission photos,
  9 narration clips, 15 comic pages, 3 Draco decoders, and self-hosted Tailwind, Font Awesome and
  26 font faces. No CDN and no build step, like the rest of the site.
- **Masthead** — a fourth wing: `Space ✳` → `space/` (plain `href`, because it is a full document
  load, not a hash route). `index.html`.
- **Footer** — `The Space Wing →`, the thirteenth-spacecraft count, and an intro line that now
  mentions all four collections. `index.html`.
- **Front page** — a fourth teaser panel after Robotics: poster (`space/assets/spaceship.webp`),
  live tag, copy and the `Enter the Space Wing →` call to action. `js/app.js`.
- **Styling** — `.space-teaser` block appended to `css/upgrades.css`: a dark space-palette art
  panel inside the cream page (radial nebula, vignette, cyan live tag), responsive at 900 px.
- **Arabic** — 17 new dictionary entries in `js/core/i18n.js` for the masthead, footer, teaser and
  counts, plus the two neighbouring strings that had been missed in earlier passes (`Robotics ✳`,
  `Open the Lab →`) and an updated footer sentence key. Every new key was checked against the
  rendered sources: all 17 match a text node verbatim.

### Subfolder hosting — three changes to the delivered app, nothing else

The merged build assumed it owned the site root. Hosting it at `/space/` needed:

1. **Asset URLs.** `js/detail-viewer.js` (19 strings) and `js/globe-viewer.js` (5) loaded models,
   textures and the Draco decoder from root-absolute URLs (`/models/…`, `/textures/…`,
   `/draco/`) — every one 404s from a subfolder. Now relative, resolved against `<base href="./">`.
2. **Router URLs.** SOLVIX's router pushed `/`, `/worlds`, `/game`, `/devices/<id>`. From
   `/space/` those escape the wing, 404 on reload, and `/` would land on this site's index. A
   shim at the top of `space/index.html` maps each push onto the hash routes
   `parseCurrentRoute()` already understands (`#home`, `#worlds`, `#game`, `#mission`,
   `#devices/<id>`), skipping a push when the hash is already current. Every wing page now
   survives a reload, and the wing never leaves its folder in the address bar.
3. **One hard-coded link.** `href="/worlds"` → `href="#worlds"`.

### Verification

- All 10 modules in `space/js/` parse as ES modules; the inline shim and router blocks parse;
  `js/app.js` and `js/core/i18n.js` still parse; the site's 55 relative imports all resolve.
- Every static asset reference in `space/` was resolved on disk: 13/13 models, 10/10 textures,
  3/3 Draco files, 43/43 mission photos, 15/15 comic pages, 9/9 audio clips, all fonts and CSS.
  The only unresolved references are the three the delivery already documented as never deployed
  (`assets/mascot/*`, `assets/audio/manifest.json`, an `images/x.jpg` placeholder) — both fail
  gracefully in the original.
- Served the repository and requested 16 representative URLs from both documents: all **200**,
  correct content types (`.glb` → `model/gltf-binary`, `.wasm` → `application/wasm`, woff2, mp3,
  webp, jpg) — including `/space/`, `/space/models/apollo-lunar-module.glb`,
  `/space/draco/draco_decoder.wasm`, `/space/textures/moon-dem.png` and the teaser poster.
- Not verified in a browser: this sandbox has no headless Chromium and the browser CDNs are out of
  reach, so the wing's WebGL scenes were checked statically (module parse, asset resolution, HTTP)
  rather than rendered. The shipped build's own QA claims hold for its previous home.

### Not imported

`backups-original-sites.zip` (49 MB, the two untouched originals) stays in Drive. `space/README.md`
keeps the delivery's own notes, including the two pre-existing behaviours: `/devices/<id>` typed
directly is blank (hash form and in-app navigation are fine), and the mascot/voice assets above.

---

## v4.3 — 2026-11-17 — "Rendering quality upgrade"

The user's request: **"upgrade the quality and rendering and detailing of the 3d models and simulations."**

### Fleet rendering upgrades (no model recipes, simulators or data files touched)

- `js/core/toolkit.js` — tube silhouettes: default radial segments **8 → 14** on every tube primitive in the 74-model fleet, and tubes with radius ≥ 0.12 get **128 tubular segments** instead of 90, so bends stay smooth up close.
- `js/models/heritage-parts.js` — girih and brocade canvas textures rendered at **512×512** (was 256²) with every stroke width scaled (k = w/256), so the Elephant Clock drum inlay and the caparison carpet stay crisp at close zoom; canvas texture anisotropy **4 → 8**; dragon-pivot body tube radial 10 → 16.
- `js/core/scene.js` — studio environment probe doubled to **1024×512** with **five light sources** (sun-through-haze key, cool counter-window, overhead strip, warm bounce, cool rim) so brass, copper and glass pick up more varied highlights; shadow radius **3 → 4** (softer PCF edges); ground grid opacity **0.28 → 0.22**.
- Verified live on-model: texture probe reports max canvas width **1850 px** (101) and **1232 px** (102) — the previous fleet maximum was the 512 px dial.

### QA

74/74 models mounted once with parts > 0 and pickables > 0 — **74/74 ok, 0 FAIL, 0 page errors** — plus 8 exploded disassembly captures (101, 105, 113, 201, 210, 220, 222, 224): **82 screenshots** in `shots-v43.zip` with a 15-pair before/after gallery against v4.2. Spot-reviewed 101, 105 and 210 at the new settings: artifact-free. See `docs/audits/AUDIT-v4.3-rendering.md`.

---

## v4.2 — 2026-11-17 — "Full-fleet visual audit"

The user's request: **"keep auditing and improving and fixing the parts and the details in each model, take screenshots to compare."**

### The audit
All 74 models (lectures 1–36, heritage 101–114, robotics 201–224) captured in the default state **and** with the disassembly engaged — 148 screenshots, zero page errors — then reviewed sheet by sheet, with world-space mesh inventories dumped per part for every suspect.

### Findings & fixes (one defect class: recipes sized from oversized part bounding boxes)
- **105** reciprocating pump: giant Ø 2.68 flange-ring pair + fake Ø 2.02 cylinder floating beside the machine, Ø 1.61 rings around both pistons, Ø 1.42 valve ring — `pipes`/`pistons`/`valves` span the whole machine, so `flangedPipe`/`pistonRings`/`valveSpring` wrapped hardware around thin pipes. Rules dropped; crank, gears and paddle keep their detail.
- **112** water clock: Ø 1.29 ring pair + fake cylinder hovering over the fountain (`pipes`+`jets`, same failure) — dropped.
- **113** six-cylinder pump: Ø 4.75 grey disc floating above the header (`header` flanges bigger than the pump) — dropped; cylinder hoops, camshaft crank and wheel hub kept.
- **104** windmill: grey plates floating beside the falling grain (`hopperDetail` grafted onto the grain *animation stream*) — dropped; shaft flanges + millstone teeth kept.
- Reviewed and kept as correct: 104 shaft flanges, 106 aqueduct flanges, 107 condenser flanges, 113 cylinder hoops, all robotics detailing, strata panels on the geology lectures.

### Test evidence
Before/after sheets for the 4 fixed models, default + exploded · re-audit captures of the whole fleet · `r-v36` 50 models BAD 0 ERRORS 0 · `r-v34` ERRORS 0 · rob-audit 24/24 ERR=0.

---

## v4.1 — 2026-11-16 — "The rectangle artifacts, found and fixed"

The user's report: **"I've found very weird rectangle things in the 3d models, making them look really ugly — what is that?"** (screenshot: the Elephant Clock wearing tall salmon slabs, a red lattice band, and a floating plank beside every model).

### What those rectangles actually were
Not the models — a misplaced v3.6 "CAD detail" layer. `cad-detail.js` wraps every model and stamped machine vocabulary onto whatever parts it matched, by bounding-box arithmetic alone. On the heritage collection that meant: `ribbedHousing` grew steel rib slabs + two giant end flanges over the Elephant Clock's castle (and coil stacks over the scribe/sultan/mahout figures); `vesselBands` wrapped industrial girdle rings around the elephant's body; `bladeHub` put fan blades on birds; `structuralSection` put I-beam flanges on a 9th-century arch; `layeredPanel` buried the windmill tower under shelf plates. A second artifact class came from the same layer's fallback: bolt-head fields on figurative geometry (floating nuts on the globe, the arch, the tray of instruments), plus nut fields stamped onto glass vessels and animated figures.

### Fixes (two files)
- `js/models/cad-detail.js` — heritage rules (101–114) rebuilt: industrial recipes removed everywhere; plausible instrument detail kept (dials, millstone gears, pump pistons, flanged pipes, blade hubs on real waterwheels); `fallback: false` for the whole collection; the last-resort `ribbedHousing` fallback now honors the flag. 101/103 keep their plan-referenced detail additions (`ball-channel`, `trip-lever`, `rete-pointer`, `graduations`).
- `js/models/heritage-parts.js` — the plinth's brass nameplate backing plate removed: it was narrower than the caption pill in front of it, so its bare tips poked out beside every heritage model as a floating brown plank (the one artifact present in every screenshot, including the user's).

### Test evidence
All 14 heritage models re-rendered and reviewed before/after (plus `?nocad=1` reference isolation) — captures in `shots-rob/v41-heritage-gallery.html` · regressions `r-v36` 50 models: BAD 0 ERRORS 0 (419 pickables, 210 steps; harness criterion updated: the v3.6 "every part gets a recipe" rule intentionally no longer applies to heritage 101–114) · controls `r-v34` ERRORS 0 · rob-audit 24/24 ERR=0 (robotics untouched — no robotics entry sets `fallback: false`).

---


## v4.0 — 2026-11-16 — "Explosion deepening & full detailing"

The user's request: **"the explosion still needs a lot of work and a lot of detailing for each model, Keep improving the simulations and the 3d models, make sure all files are fully uploaded to drive."**

### Exploded views — all 24 robotics plans rebuilt (83 → 131 steps)
- Every tagged part now claimed by an explicit stage — no catch-all step anywhere in the robotics set.
- Disassembly logic: held-on parts before holders, children before parents, environment and structure last.
- New tagged parts make the stages real: wheel sets (209/214/221), roller brush + wall sensor (210), drive wheels + lidar ring (213), camera pod (214), rotor set + skids (215), stern fins + thruster (216), propeller (218), three named legs (219), sensor mast (221). 15 tags across 8 lectures, zero new triangles (splits are group-level).
- Full step-count table and per-lecture rationale in `docs/audits/AUDIT-v4.0-explosions.md`.

### Simulators — the remaining 14 lectures upgraded (set complete)
202 sweep-axis name · 203 live TCP speed · 206 re-plan counter · 207 walking speed · 210 coverage rate (%/min, the honest pattern comparison) · 219 body sway · 221 harvest-watts trace · 222 gaze angle · 223 hardest capability named · 224 machines in service.

### i18n — 2,589 → 2,672 keys
71 new step labels + 12 retitled sequences, all Arabic-translated; verified live on the Arabic disassembly sheet (211, 216).

### Test evidence
rob-audit 24/24 ERR=0 · rob-explode on all 24 (framing engaged, guides 8–22 lines, no page errors; captures reviewed against the v3.7 baseline) · rob-live deltas 68–2,596 px on 14 lectures · Arabic sheet RTL with new labels · regressions `BAD 0 ERRORS 0` / controls `ERRORS 0`.

---

## v3.9 — 2026-11-16 — "Second simulation pass & 3D polish"

The user's request: **"Keep improving the simulations and the 3d models"** — scope: the seven lectures v3.8's simulator pass did not reach (201/204/208/209/211/212/217), plus a further 3D-model enrichment sweep.

### Simulation (all 24 robotics lectures now upgraded)
- 201: completed-cycle counter + third telemetry trace; ISO state stays in the read-out.
- 204: frustum geometry fixed to write four points in place (was dispose+rebuild per frame); new seen/missed-history chart.
- 208: new oscilloscope chart — loop current vs supply volts (inrush and Ohm-law slope as shape).
- 209: third trace = live power draw in watts; read-out adds `W`.
- 211: workpiece physically rides the flange between pick and place; outbox pallet fills slot-by-slot and ships at five.
- 212: ghost dot at the commanded point vs dark dot at the actual TCP (the gap is the error) + error-history chart.
- 217: command packets fly the dish→rover link, one per queued command, arriving exactly when the queue applies them.

### 3D detail layer — 17 new rules across 13 lectures
201 wrist LED + bench seam · 207 body vents · 208 LED glint · 209 battery LED · 210 bin vents · 212 teach-panel LED · 215 airframe seam · 218 torpedo vents + gyro glint · 219 body vents · 220 rules seam · 222 head seam + eye glints · 223 figure glint · 224 timeline seam + cursor LED.

### Test evidence
- Census 38,213 → 43,153 tris (+12.9%); rob-audit 24/24 ERR=0 (twice); rob-live deltas 112–848 px on the seven upgraded sims; DSF-1 captures reviewed for all changed lectures; `?nocad=1` bypass verified (211: 93 meshes / 0 detail groups).
- Regressions: `GEOMETRY 50 STEPS 210 PICKABLES 419 BAD 0 ERRORS 0`; controls suite `ERRORS 0`.

Details in `docs/audits/AUDIT-v3.9-robotics-sims.md`.

---

## v3.8 — 2026-11-16 — "Robotics detail & simulation pass"

The user's request: **"Improve the visuals and the 3d models and the simulation"** — scope: the 24 robotics lectures, applying the v3.6 research-led treatment to the new collection plus deeper simulator physics.

### Research first
KUKA KR500 dress packs, Liebherr battery-pack workcell imagery and robotic dress-pack kits; quadruped leg/joint close-ups; AUV/torpedo stern layouts; quadcopter frame/motor close-ups. Shape vocabulary only; no external assets.

### Visual layer — `js/models/rob-detail.js` (new) + `js/models/index.js`
- 16 bbox-measured recipes (`boltCollar`, `ventSlats`, `panelSeam`, `statusLED`, `hazardStripe`, `treadPlate`, `cableDress`, `footPads`, `waterlineStripe`, `tailFins`, `skids`, `sensorGlint`, `beaconDome`, `antennaWhip`, `panelRibs`, `radiatorFins`) wrapped around every robotics factory, v3.6-style, before pickable collection.
- Per-model rules for all 24 lectures; detail is untagged children, so part ids, pickable counts and disassembly plans are untouched; `?nocad=1` bypasses (211: 165 meshes with, 92 without).
- Rules pruned after visual review (cable dress on animated pivots, bbox stripes on floor-scale parts).

### Simulation
- 205: noisy/quantised position sensor, sinusoidal wind in the plant, third chart trace (command `u`), richer read-out.
- 214: throttle trace + read-out; 215: collective trace; 216: hull roll from differential thrust + thrust trace.
- 218: two-frequency disturbance swell (the gyro loop is never settled) + disturbance trace; 220: live mean nearest-neighbour distance (order metric) + trace.

### Fixed
- 210 tile floor rendered black since v3.7: `vertexColors: true` on a geometry without a colour attribute; removed the flag (instance colour applies automatically in r160).

### Test evidence
- Mesh/tri census 32,669 → 38,213 (+17%), weakest models most improved (207 125→280, 210 223→339, 212 549→858, 218 645→747, 220 604→752, 219 740→834).
- Full sweep 201–224 `ERR=0`; `rob-live` on the six upgraded sims all animate, `ERR=0`; all 24 captures re-taken and reviewed.
- Regressions: `GEOMETRY 50 STEPS 210 PICKABLES 419 BAD 0 ERRORS 0`; v3.4 controls suite `ERRORS 0`. See `docs/audits/AUDIT-v3.8-robotics-detail.md`.

---

## v3.7 — 2026-11-15 — "Robotics Collection: 24 lectures"

The user's request: **"you'll find [TTC - Robotics](https://drive.google.com/drive/u/0/folders/1TLu71iYtJdOo51JhyUyWe2cidKaU2shq) all the md scripts for the robotics, I want you to build simulators and 3d models for each lecture within our site as we did with the rest."** All 24 `.md` transcripts in the source folder were read (the `.mp4`s exceed the transfer cap; transcripts are the source of truth) and rebuilt in the house style, one interactive 3D model + one live simulator per lecture.

### New collection — lectures 201–224
- `js/data/robotics.js`: 24 records in the exact lecture-record shape (hero, lede, 5-beat story, how/thinking/failure/numbers/today, quiz, model with controls/hint/sim) plus `ROB_TOPICS` domain tags (Industrial cell, Foundations, Sensing, Control, Navigation, Embodiment, Hardware, Teams & budgets, Service robots, Field robotics, Aerial, Underwater, Space, Military, Legged, Swarms, Energy, Social, Humanoids & AI, Futures) and `ROBOTICS_SOURCE` with course, lecturer, archive link and a no-spec disclaimer.
- `js/models/rob-parts.js`: shared kit — 26-colour `RC` palette, `part`/`tag`/`animate`/`simState`, extrusions/servos/joints/links/gripper, wheels/casters/propellers/thrusters, camera/lidar/ultrasonic/antenna/PCB/battery/solar, `chart`/`barMeter`/`batteryMeter`/`coveragePad`/`trail`/`readout`, `ik2`/`fk2`.
- `js/models/rob-a…f.js`: six files, four lectures each — collaborative cell, module anatomy, five-axis arm, sensor head · PD loop, A\* planner, bristle bot, breadboard circuit · energy budget, coverage robot, six-axis workcell, teach & replay · corridor courier, cruise control, hover, depth control · delayed rover, torpedo heading, quadruped trot, boids · solar budget, expressive head, Moravec ledger, three lineages.
- `js/models/index.js`: `ROBOTICS_SETS`/`ROBOTICS_EXPORTS` + registry branch. `js/app.js`: `#/robotics` page, `#/lecture/201–224`, teaser mini-model, domain-tagged cards, robotics-aware pager. `index.html`: nav link, 74-model description, footer counts.
- Every simulator integrates real equations per frame (PID loops, A\* over an occupancy grid, Ohm's law, buoyancy, boid rules, gait oscillators, SoC integrator); charts and read-outs are computed.

### Exploded views and Arabic
- `js/data/explosions.js`: entries 201–224 — 96 ordered steps built from live part ids and world centres (74 plans / 306 steps site-wide), same provisional basis as the existing 50.
- `js/core/i18n.js`: **+524 keys → 2589** — titles, subtitles, domains, eras, model names, card feet, 72 slider labels, 24 hints, 24 sim descriptions, 120 beat heads, collection copy, plus all 24 plan titles and 94 unique step captions (and the shared "Expose the remaining parts" fallback, previously untranslated); disassembly sheet verified live in RTL.

### Build-time fixes
- `rob-b.js` missing `)` broke 205–208 (caught by a new `vm.Script` ESM syntax checker, since `node --check` does not compile ESM).
- Nested parts must not be re-parented: all six files now mount parts with `tag(root, obj, …)` instead of `root.add(part(...))` (an `Object3D` has one parent; the old pattern silently detached arm chains in 209/211 and shadowed a variable in 224).
- Framing pass: 211 zoom 0.9 + cell rotated into frame; 216 camera raised; 220 camera swung; 223 plinths spread; 224 timeline laid flat; 222 face detail enlarged.

### Test evidence
- Sweep 201–224: every lecture `canvas=true 378x284`, chips == picks, correct pills, **ERR=0**; animation delta non-zero for all 24.
- Explode runtime check on 201/205/211/216/222/224: correct step counts, camera refit, guide lines, balloons, no errors.
- Arabic runtime check on `#/robotics`, `#/lecture/201/203/216` and the story player: RTL lands, keys resolve.
- Regressions re-run after all changes: `GEOMETRY 50 STEPS 210 PICKABLES 419 BAD 0 ERRORS 0`, story suite ERRORS 0, controls suite ERRORS 0.

---

## v3.6 — 2026-11-15 — "CAD-Detail Geometry Pass"

The user's correction was **"the lectures 3d models are naive and basic not as sophisticated and complex as they are supposed to be, search first for similar 3d models and improve the models"**. Scope was clarified to **all 50 models**, **more CAD/realistic detail while keeping existing colours and identity**, and **new tagged parts allowed where a reference clearly justifies them**. Search was performed first; comparable cutaway engines, riveted steel trusses, parametric involute gear trains, layered house explorers, treatment-plant models, Al-Jazari reconstructions, planispheric astrolabes and Sistan windmills informed shape vocabulary only. No external mesh, texture, font, HDRI or runtime asset was imported.

### Research and audit
- `docs/audits/AUDIT-v3.6-geometry.md` records the reference table, live inventory, primitive census, P0/P1/P2 findings, priorities, constraints and deferred work, now followed by an implementation/validation section.
- Visual pulls remain in `/home/user/image-search/`; `/tmp/ee-test/baseline36.json` is the authoritative runtime pickable inventory (409 original pickables), while `/tmp/ee-test/parts50.json` is the deduplicated part-title inventory used by earlier plans.

### New geometry layer — `js/models/cad-detail.js`, `js/models/index.js`
- 20 reusable recipes: `boltRing`, `fastenerField`, `ribbedHousing`, `flangedPipe`, `vesselBands`, `bladeHub`, `layeredPanel`, `structuralSection`, `bridgeJoints`, `gearDetail`, `pistonRings`, `crankDetail`, `valveSpring`, `graduatedDial`, `meridianBands`, `boundPages`, `chassisDetail`, `ventSlots`, `nodeDetail`, `hopperDetail`.
- Per-model rules cover **all 50** factories (`1–36`, `101–114`), with a lightweight fallback fastener grid so no tagged part is untouched. Repeated bolts/ribs/slots use `InstancedMesh`; cached `mat()` materials are never mutated globally.
- `getModelFactory()` wraps each factory's `build` once, after the original build and before `SceneMount` collects pickables. Existing ids remain the backbone; detail is added as untagged children. A diagnostic `?nocad=1` disables the layer for before/after captures.
- Model 27's dynamically recreated driving gear is re-enhanced on the next animation frame when the ratio slider changes.

### Justified new tagged parts — `js/data/explosions.js`, `js/core/i18n.js`
- 10 new parts: `piston-rings`, `conrod` (26); `shaft`, `bearing-caps` (27); `gusset-plates`, `bridge-bolts` (32); `ball-channel`, `trip-lever` (101); `rete-pointer`, `graduations` (103).
- Each has a stable id, English/Arabic title and description in `DICT`, and an explicit disassembly stage. Plans grow from **205 → 210 steps**; no wildcard ids remain. Runtime pickables grow from **409 → 419**.

### Evidence and verification
- `shots-v36/` (43 PNGs), `shots-v36.zip`, and self-contained `docs/galleries/v36-before-after.html` show before/after assembled and exploded states for 10 representative models, isolated new parts, and the Arabic part tray.
- `ALL_JS_OK`; `final-v36-geometry.log`: **50 models · 210 steps · 419 pickables · BAD 0 · ERRORS 0**.
- `final-v36-explode.log` (`v35-models.mjs`): **50/50 · 106 AABB pairs before → 16 remaining · 501 nudges · BAD 0 · ERRORS 0**.
- `final-v36-controls.log`, `final-v36-v34-regression.log`, `final-v36-v32-core.log`, `final-v36-v32-story.log`, `final-v36-v34-controls.log`, four `v32-models` batches and `final-v36-v34-models.log`: **BAD 0 · ERRORS 0** throughout.
- Capture log: **43 shots · 0 errors**; Arabic tray contains both new model-26 titles.

### Drive sync
- Canonical Drive folder updated: v3.6 source and evidence uploads, obsolete v3.5 duplicates trashed, folder counts re-listed, and remote text spot-checked.
- **Complete audit:** `list_files` was called for every folder with `size` + `md5Checksum` and compared against local MD5 hashes. **50 / 50 canonical files present, 0 missing, 0 extra, 0 checksum mismatches.**
- `project-v3.6-complete.zip` (27,694,488 B) additionally preserves the whole local tree in one archive: **143 files** = 50 canonical + 11 legacy root scratch PNGs + 39 `shots-v35/` + 43 `shots-v36/`.
- `docs/manifests/v3.6-complete-manifest.md` records every canonical path, byte size, MD5 and Drive ID; `SYNC-PENDING.md` records the active/trashed ledger, including the IDs replaced during the audit.

### Remaining limitations
- Explosion plans remain provisional teaching sequences, not measured service drawings.
- No measured engineering dimensions, PBR texture authoring, physics simulation, mesh-level collision or downloaded mesh assets.
- AABB solver still reports 16 residual overlaps at 100% across the 50 models; no FPS benchmark was run.
- Very wide assemblies can still approach frame edges; long-form prose remains English by design; language switch resets runtime explode/geometry state.

## v3.5 — 2026-11-16 — "Assembly Fidelity & Staged Playback"

The user's note on v3.4 was **"way better but can be improved more, take what's suitable"**. This pass starts from the actual files and model inventories, then improves the exploded view in priority order. It does **not** rebuild the site, replace any of the 50 model factories, change materials/proportions/part counts, add dependencies, or invent measured mechanical data.

### Audit first
- `docs/audits/AUDIT-v3.5.md` is the concise inventory: what works, what looked unrealistic, component/animation/technical issues, P0/P1/P2 priorities, and a per-change table of original problem → improvement → files → expected visual difference → test → remaining limitation.
- 20 v3.4 before screenshots (models 1/32/101/113 at 0/25/50/75/100%) were captured and three were visually reviewed. They showed top/right clipping, crowded sheets, dense guides and balloon/control overlap.

### Exploded-view system — `js/data/explosions.js`, `js/core/scene.js`
- **Provisional by declaration:** generator `/tmp/ee-test/build-explosions.py` now emits `provisional: true`, `basis: "part ids + world centres"` and explicit uncertainty comments. 50 specs / 205 steps / 202 Arabic captions unchanged.
- **Exact home transforms:** `registerHomeTransforms()` captures assembled matrices; `applied` deltas and `explodeAppliedResidual()` / `homeResidual()` expose drift. 0% is now provably residual `0` across all 50 models and repeated 0→100→0 cycles.
- **Two-phase paths:** each part withdraws along its insertion axis to a waypoint, then fans to a collision-cleared destination; `stageProgress()` reports each step's local progress.
- **Deterministic clearance:** least-penetration AABB separation, bounded symmetric nudges, destination ghost boxes for ≤24 parts, and audit counters. 57 deep pairs before → 52 resolved; 5 residual pairs on models 2/5/108 are reported, not hidden.
- **Framing:** raised camera aim, fit `1.10→1.22`, cap `1.86→2.05`; guide density drops to 0.28 above 60 parts. Top clipping is reduced; very wide roofs/bridges still touch frame edges.
- **Quality:** viewport-based `optimized / balanced / high`, phone pixel-ratio cap 1.25 + no real-time shadows, re-tier on `resize()`. Desktop short sidebars are no longer downgraded.
- **Disposal:** target ghosts join guides/anchors/ghosts/axis cleanup.

### HUD, controls, i18n, CSS — `js/core/hud.js`, `js/app.js`, `js/core/i18n.js`, `css/upgrades.css`
- Play `▶` / pause `❚❚` / reverse `↶`, exact endpoints, generation tokens, scrub/tween cancellation.
- Per-stage progress track, provisional note, `↶ ▶ ‹ ›` compact row, 154px sheet, 22px buttons.
- Seven camera presets: oblique `left` / `right` added, `VIEW_ORDER` extended, cycle control, keys `1–7`, hint `1–7 views`, Arabic strings for playback/note/views/stages.
- Responsive phone strip, smaller badges, RTL-safe provisional note. `EE_AUDIT()` now also exposes `quality`, `stageProgress` and `homeResidual`.

### Verification
- `ALL_JS_OK`; 7 local curls `200`.
- `v35-models.mjs`: **50/50** `BAD 0 ERRORS 0`; `PAIRS_BEFORE 57 · NUDGES 258 · REMAINING 5`.
- `v35-controls.mjs`: playback / pause / reverse / cycles / 50% / views 6–7 / Arabic RTL / mobile tier → `BAD 0 ERRORS 0`.
- `v34-models.mjs` 50/50, `v34-controls.mjs`, `v34-regression.mjs`, `v32-core.mjs`, `v32-story.mjs`, `v32-models.mjs` 50/50 → `BAD 0 ERRORS 0` throughout.
- 39 after screenshots in `shots-v35/`; embedded before/after gallery `docs/galleries/v35-before-after.html`. Visual review confirms reduced clipping/clutter and working selected/isolated/reassembled/mobile states.

### Remaining limitations
- Plans are provisional; no measured service drawings exist.
- 5 AABB deep pairs remain on 3 interlocking models; AABB is an approximation, not mesh-level collision.
- Very wide assemblies still approach frame edges at 100%.
- No FPS benchmark, no new geometry/PBR re-authoring; long-form prose remains English by design.

## v3.4 — 2026-11-15 — "Bespoke Disassembly Pass"

The reader's correction was blunt: **"the explosion still needs a lot of work and a lot of detailing for each model"**. The v3.3 universal radial opening treated all 50 assemblies alike. This pass replaces it with a curated, ordered teardown for **every model (`1–36`, `101–114`)**, authored from the models' real part inventories rather than guessed from geometry.

### Per-model data — `js/data/explosions.js` (new)
- Harvested all 50 live part inventories with `EE_PART_DETAIL()`; each plan names **real part ids**, including wildcards for repeated members (`band-*`, `diag-*`, `cell-*`). The generator refuses to emit a step for an id that does not exist.
- **205 ordered removal steps** across 50 machines (3–6 steps per model). Each step has its own caption, removal vector, travel scale, fan flag and place in the sequence: e.g. the elephant clock lifts the phoenix and falcon, detaches castle and dial, withdraws the figures, slides out the vase, opens the elephant/tank, then reveals the timing bowl and water; the truss bridge lifts the deck, withdraws both chord runs, fans the diagonals, splits the verticals/posts and exposes the abutments.
- Every caption is translated into Arabic in `js/core/i18n.js`; a dedicated subject glossary covers engineering and heritage terms that the original dictionary did not contain. No step caption is left in Latin script.
- Each model also declares a dominant removal axis and whether its nested child meshes should receive a second-level micro-fan.

### Scene — `js/core/scene.js`
- `EXPLOSIONS` is resolved by model number. Steps overlap through smoothstep easing so scrubbing the slider plays a readable teardown that is nearly complete by 85%; a catch-all step guarantees no component stays behind.
- **All tagged objects now disassemble.** The old picker kept only outermost tagged groups, which silently skipped nested instruments and duplicate truss members. `collectPickables()` now registers every tagged object; a ray resolves to the nearest tagged ancestor, so a tray and the five tools on it are independently selectable, and all 86 members of the bridge move.
- Step direction dominates; lateral position is preserved; a golden-angle fan separates parts travelling on the same line. Offsets remain per-frame deltas applied after each model's own animation.
- New drafting overlays: **faint wireframe ghost boxes** frozen at every original position, a dashed centre axis, step-coloured dashed leaders back to frozen home centres, anchor dots, and a second-level micro-fan of each innermost part's child meshes on selected models.
- Camera distance and target follow the separation value incrementally (preserving the visitor's orbit), framed from the predicted opened bounding box with a small bottom-HUD bias. `setExplode()` applies the choreography synchronously, so 0% never leaves stale leaders and 85% never waits for a throttled render tick.

### HUD — `js/core/hud.js` + `css/upgrades.css`
- The panel is now a compact, collapsible **Disassembly** sheet: step count, `Step N / M` caption, previous/next buttons, current step's clickable part list and a part-description card. It stays collapsed by default so it does not swallow the model; the heading expands it.
- Numbered balloons highlight only the parts in the current removal step; clicking one opens that part's engineering description. `,` and `.` jump between steps; `E`, `[`, `]`, `L` and the 0–100% scrubber still work through one `paintExplode()` funnel.
- Arabic/RTL: panel anchors right, step captions and counts are translated, numeric patterns handle any step count, and dynamic caption changes are retranslated by the existing MutationObserver.

### Validation
- `node --check` passes on every JS file, including the generated spec file.
- `v34-models.mjs` swept **all 50 models** with 4 concurrent pages: bespoke spec present, ≥3 steps, every pickable object disassembled, ghosts/leaders/anchors alive, camera fit ≥1.04, step caption and part rows in sync → **BAD 0, ERRORS 0**.
- `v34-regression.mjs` swept all 50 again across four batches with the stricter legacy HUD assertions → **BAD 0, ERRORS 0** in every batch.
- `v34-controls.mjs` verified initial hidden state, open, 0/35/55/75/95/100% scrubs, previous/next steps, expanded part list, part-detail card, `E`/`[`/`]`/`,`/`.`/`L` shortcuts, restore, Arabic `lang=ar dir=rtl` with translated caption/count, and the Lab view → **ERRORS 0**.
- Full v3.2 regression suite re-run: `v32-core.mjs`, `v32-story.mjs`, `dbg-i18n.mjs` (`ERRORS 0` / Arabic story captions intact) and `v32-models.mjs` in four batches (`BAD 0` each).
- English and Arabic screenshots reviewed for models 1, 32, 101 and 113 after framing and compact-panel tuning.

### Drive
- 8 changed/new files uploaded to their exact folders (`README.md`, `CHANGELOG.md` at root; `css/upgrades.css`; `js/app.js`; `js/core/scene.js`, `hud.js`, `i18n.js`; new `js/data/explosions.js`); the superseded v3.3 copies trashed; folder counts re-verified.

## v3.3 — 2026-11-15 — "Exploded View Pass"

A focused pass on the request **"improve the explosion view of all the 3d models"**. The v3.2 explosion was a single on/off radial translation that pushed tall assemblies out of frame and left dense clusters unreadable. It is now a controllable technical drawing, and it is still universal: no model file was edited, so all **50 models (`1–36`, `101–114`)** inherit it.

### Geometry — `js/core/scene.js`
- **Proportional radial travel.** Outer parts travel further than inner ones instead of every part moving the same fixed distance; a gentle dilation and a golden-angle tangent fan separate concentric layers, nested cylinders and stacked towers that used to move as one block. Vertical travel is damped so tall clocks do not shoot out of frame.
- **Staggered opening.** A short per-part delay, strongest mid-animation and zero at either end, makes the assembly unfold in a wave. Offsets remain per-frame *deltas* applied after each model's own animation, so moving pistons, cams and wheels still explode correctly.
- **Assembly-diagram overlay.** One dynamic dashed-line buffer plus one point buffer per scene draws a leader from every part back to its original position and a soft anchor dot where it came from. Opacity fades in with the separation and thins out automatically on dense models (76–86 pickables) so a truss does not become a thicket of dashes. Both are fully disposed with the scene.
- **Fitted framing.** `buildExplode()` pre-computes the bounding box at the default 85% opening and derives a camera fit (clamped 1.04–1.32×). `frameExplode()` widens only the distance, preserving the visitor's current orbit, and returns to the distance they had before the explosion. Nothing crops.
- New read-only `explodeInfo()` reports item count, reach, fit, leader count, anchor count, opacity and camera distance; `EE_AUDIT()` exposes it per mount.

### Controls — `js/core/hud.js` + `css/upgrades.css`
- A **Separation** panel with a real `0–100%` range slider scrubs the opening continuously (0% restores the assembly). Its readout, the button's ARIA state, the guides, the legend and the camera all funnel through one `paintExplode()` state function, so they cannot disagree.
- `[` and `]` nudge the separation by 10%; `E` still toggles with a 560 ms eased tween; a timer safety net guarantees the final value even in a throttled tab. `L` hides the numbered legend as well as the 3D labels.
- Small models (2–10 parts) get **numbered balloons** on the parts and a matching scrollable legend inside the panel, in the style of a printed assembly sheet. Models with 11+ parts keep the guides and scrubber without a wall of labels.
- RTL rules move the panel to the right in Arabic; "Separation", the slider's tooltip/aria-label, the legend's part names and the toast are all translated in `js/core/i18n.js`.

### Validation
- `node --check` passes on every JS file.
- New Playwright harness `v33-models.mjs` swept **all 50 models**: `explode 0.85`, panel at `85%`, leader lines and anchors alive, camera fit ≥ 1.04, legend/balloon counts equal the part count → **BAD 0, ERRORS 0** across three batches.
- `v33-controls.mjs` verified initial state, button open, slider at 35% / 100% / 0%, `[` / `]` / `E` / `L` shortcuts, legend hide/show, restore, Arabic RTL panel placement and translation, and the Lab view → **0 console / page errors**.
- Full v3.2 regression suite re-run: `v32-core.mjs`, both `v32-models.mjs` batches (`BAD 0`), `v32-story.mjs` (`ERRORS 0`, `E`/`L` shortcuts unchanged), and `dbg-i18n.mjs` (Arabic story captions translated at every sampled instant).
- English and Arabic exploded-view screenshots reviewed for models 1, 10, 32, 101 and 113.

### Drive
- 7 changed files uploaded to their exact folders (`README.md`, `CHANGELOG.md` at root; `css/upgrades.css`; `js/app.js`; `js/core/scene.js`, `hud.js`, `i18n.js`); the superseded v3.2 copies trashed; root / `css` / `js` / `js/core` counts re-verified.

---

## v3.2 — 2026-11-15, 23:59 AST — "Interactivity & Arabic Pass"

An audit-driven pass over all 50 models, plus the Arabic / RTL switch requested at the top of the masthead. Drive is updated with every changed file; the 36 original lectures and 14 heritage models are preserved.

### Interactivity audit
- Static scan plus a browser sweep of **all 50 models** (`1–36`, `101–114`). Every model mounted a canvas, part chips, sliders and the full HUD with **0 console / page errors**.
- `window.EE_AUDIT()` now reports each mount's live slider handlers, pickable parts, explode factor and label state. The audit found one genuinely dead control — lecture 10's `flow` slider — and **15 models without a per-frame animation** (they still respond to sliders; they simply are static assemblies). Regex warnings about heritage `thenNow` handlers and `<3 parts` were parser artefacts, not product bugs.
- Fixed `js/models/set2.js`: lecture 10 now registers `flow`, so the slider changes fuel flow speed, flame/smoke opacity and the wagon instead of doing nothing.
- Every declared slider on all 50 models now has a live handler.

### Universal 3D interaction upgrades
- `js/core/scene.js`: a **cool teal hover outline** now distinguishes hover from the warm orange selected outline; both update every frame and are disposed cleanly.
- Added a **universal exploded view** (`explode 0→1`) computed from each pickable part's radial direction, applied as a per-frame delta *after* each model's own animation — so pistons, cams and wheels still explode correctly while moving. Works on all 50 models without editing a model file.
- Added per-scene label visibility, framing from visible geometry only (from v3.1), and new `paramIds()` / `explodeValue()` / `labelsValue()` audit hooks.
- `js/core/hud.js`: new **Explode** and **Labels** buttons, `E` / `L` keyboard shortcuts, a 520 ms eased tween for the assembly opening, ARIA pressed states, toast feedback and destroy cleanup. HUD label state now adopts the scene's real state (story mode starts with labels hidden).

### Arabic toggle on top
- `index.html` has a real masthead switch (`#lang-toggle`, `role="switch"`) with EN / ع states; `css/upgrades.css` styles it and adds `[dir=rtl]` layout rules for the masthead, hero, cards, HUD, catalog, plates, story pane and progress bar.
- New `js/core/i18n.js`: a curated ~1,800-entry Arabic dictionary covering UI chrome, all 50 titles, subtitles, slider labels, part vocabulary, story headings, quiz prompts, reference-plate captions and 3D callout labels. Regex patterns translate dynamic counts, dates, beat counters, plate numbers and view names.
- The layer walks text nodes and `title` / `placeholder` / `aria-label` attributes, retranslates only mutated subtrees, and **preserves values the app changes later** (slider readouts, beat counters, Play/Pause labels). It persists `ee-lang-v1` in `localStorage`, sets `<html lang="ar" dir="rtl">`, and uses the system Arabic font stack — no external font or CDN.
- `js/core/toolkit.js` translates 3D canvas callouts at build time and shapes Arabic correctly; switching language rebuilds the current view so those baked textures redraw in Arabic.
- `js/core/story.js` uses an `ar-SA` voice for a short Arabic caption in Arabic mode; the long-form English lecture prose, quizzes' full explanatory text and part descriptions remain the original source text by design.
- `js/app.js` boots the language layer before the first render, keeps the tab title and meta description in step, and exposes the audit hook. The switch survives a reload.

### Validation
- `node --check` passes on every JS file.
- Playwright: home / heritage / Lab / lecture views, Arabic toggle + reload persistence, English revert, exploded-view canvas pixel change, labels toggle, story mode on 101 / 113 / 114, Arabic story beats, `E` / `L` shortcuts, and all 50 models — **0 console errors, 0 page errors**.
- Screenshots reviewed for English and Arabic home, Arabic heritage with translated 3D labels, exploded view and Arabic story mode.

### Drive
- 11 files uploaded to their exact folders (10 replacements + new `js/core/i18n.js`); 10 superseded v3.1 copies trashed; root / `css` / `js` / `js/core` / `js/models` / `js/data` counts re-verified.

---

## v3.1 — 2026-11-15, 22:48 AST — "The Museum Pass"

A visual-fidelity pass built from the reference sites supplied with the request: the Google Arts & Culture 3D reproduction of al-Jazari's Elephant Clock and its seven-step story, the 1001 Inventions device plates, the 1001 Inventions collection on Google Arts & Culture, the Behance C4D animation props, the "10 Leonardo Inventions in 3D" viewer, plus the Sketchfab / CGTrader / Meshy / Free3D model libraries. Full source notes in `docs/references/VISUAL-REFERENCES.md`. **No third-party mesh, model file, HDRI or texture is embedded**: every surface is procedural Three.js geometry or a canvas painted at runtime.

### Rendering
- `js/core/scene.js` now attaches a **procedural equirectangular studio probe** to `scene.environment`. The renderer prefilters it for PBR, so brass, copper, gold and glass pick up real highlights instead of reading as flat colour. Material `envMapIntensity` is tamed to 0.72 so reflections enrich without washing out the palette.
- New **`gallery` light rig**: warm key with soft shadows, cool rim, low amber fill and a warm point light. It is now the heritage default; only the Camera Obscura keeps its dark-room `night` rig.

### Ornament vocabulary (`js/models/heritage-parts.js`)
- Cached canvas-generated **girih star lattice**, **wine-red brocade** and **silver-and-black 24-division dial** textures (`girihTexture()`, `brocadeTexture()`, `dialTexture()`, `textured()`).
- New reusable parts: `inlaidPanel()`, `robedFigure()`, `dome()`, `dialFace()`, `ornamentBand()`, `dragonPivot()`, `atmosphere()`. The shared `plinth()` now has a veined marble frame, brocade inlay, gilded beading and a brass nameplate across all 14 models.

### Model 101 rebuilt
The Elephant Clock now follows the museum reproduction rather than a generic elephant: octagonal inlaid pavilion, pointed-arch figurine niches, a lapis dome with gilded ribs and crescent finial, a silver-and-black dial with a rotating hand, brocade caparison and ear linings, robed scribe / sultan / mahout, falcon, two curved Chinese dragon pivots, phoenix, vase and cymbal, a visible ball race and cutaway-only hidden tank, sinking bowl, ropes and drip. All original part ids and the three sliders are preserved, so story beats, quizzes and chips still work.

### Two more inventions (14 heritage models, 50 total)
| # | Model | Source |
| --- | --- | --- |
| 113 | Taqi al-Din's six-cylinder monobloc pump — water wheel, staggered camshaft, six copper sleeves, pistons, clack valves, delivery header | 1001inventions.com/devices · Google Arts & Culture 1001 Inventions collection |
| 114 | Al-Jazari's scribe clock — tapered lathe beaker, rising float, cord, pulley, counterweight, robed scribe and graduated arc | Google Arts & Culture — "Al-Jazari's Elephant Clock: an amazing feat of early engineering" |

Both have 6 pickable parts each, the standard motion / cutaway / Then → Now sliders, five sourced story beats with quizzes, and modern descendants. `js/models/heritage-d.js` is lazy-loaded by the registry; `js/data/heritage.js` gains two records and two catalog rows (103 rows total).

### Heritage page
- A **Reference plates** section with six inline-SVG drafting plates crediting each supplied source and the detail it contributed, plus links to the four model libraries. Inline SVG means it renders in the sandboxed preview with no network.
- All counts are now derived from data rather than hard-coded: 14 models, 50 total, 103 catalog rows, 7 chapter panels. Meta description, footer, home hero, teaser and lecture back-links updated.

### Files changed / added
`js/core/scene.js`, `js/app.js`, `index.html`, `css/upgrades.css`, `js/data/heritage.js`, `js/models/index.js`, `js/models/heritage-parts.js`, `js/models/heritage-a.js`, `js/models/heritage-b.js`, `js/models/heritage-c.js`, **`js/models/heritage-d.js` (new)**, `README.md`, `docs/references/VISUAL-REFERENCES.md`, `CHANGELOG.md`.

## v3.0 — 2026-11-15, 21:55 AST — "The 1001 Inventions Heritage Collection"

A second collection, built from the supplied **1001 Inventions: Muslim Heritage in Our World** PDF and the **1001 Inventions – Full Website Archive** Drive folder. The 36 original lectures are untouched; the site now has **48 interactive 3D models**. Verified in headless Chromium: all 12 new models, every slider, heritage story mode, catalog search and the original v2.1 smoke test — **0 console/page errors**.

### Sources and how they were read
- The linked PDF was downloaded (52 MB, 366 pages). It is a **scanned, image-only** book (`libtiff / tiff2pdf`, no text layer), so `fetch_page` and PDF text extraction returned nothing.
- The full text of the same second edition was retrieved from the Internet Archive OCR (`1001-Inventions-Muslim-Heritage-In-Our-World_djvu.txt`) and used to verify the inventions, mechanisms, names, dates and printed page numbers.
- The new Drive folder was inspected: `00 - INDEX` sheet + `STATUS` doc (372 site items, 152 PDFs, 7 chapter exhibition panels `a1-*-eng-01.pdf`). Index, status and the seven chapter PDF IDs are recorded in `js/data/heritage.js` and linked from the new Sources section.
- The whole printed contents (101 sections across Home, School, Market, Hospital, Town, World, Universe + Reference) is now in the app as a **searchable backlog**; sections with a model link to it, the rest are marked "queued".

### Twelve new 3D models
| # | Model | Book chapter · printed page |
| --- | --- | --- |
| 101 | Al-Jazari's Elephant Clock — sinking bowl, 30 balls, half-hour sequence | Clocks, p. 14 |
| 102 | Camera Obscura / Book of Optics — aperture, crossing rays, inverted image | Vision and Cameras, p. 26 |
| 103 | Planispheric Astrolabe — mater, plates, rete, alidade, rule | Astrolabe, p. 294 |
| 104 | Vertical-axis Windmill of Sistan — vents, sails, shaft, millstones | Windmills, p. 124 |
| 105 | Al-Jazari's Reciprocating Pump — crank, twin pistons, clack valves | Raising Water, p. 114 |
| 106 | The Noria — paddles, pots, aqueduct, irrigated field | Water Management, p. 112 |
| 107 | The Alembic Still — cucurbit, head, condenser, receiver, vapour | Commercial Chemistry, p. 130 |
| 108 | Al-Idrisi's Silver Globe — climates, continents, 70 map sheets | Maps, p. 252 |
| 109 | Pointed Arch & Ribbed Vault — voussoirs, thrust lines, round-arch comparison | Arches, p. 200 |
| 110 | Abbas ibn Firnas's Flying Machine — feathered wings, the missing tail | Flight, p. 308 |
| 111 | Instruments of Perfection — al-Zahrawi's surgical tray | Instruments of Perfection, p. 160 |
| 112 | Banu Musa Trick Fountain — float, self-switching valve, alternating jets | Trick Devices, p. 24 |

Each model reuses `SceneMount` / `ModelHUD` / `StoryController` and adds: 6–10 pickable parts with engineering descriptions, animated flows of water / air / vapour / light / grain, a plinth and pinned callouts, and **three standard sliders**:
- **motion** — drives the mechanism (clock cycle, aperture, sky rotation, wind, pump speed, heat, wing beat…);
- **cutaway** — makes shells translucent, lifts plates apart and exposes the timer, valves, rays or pipes;
- **Then → Now** — crossfades in a modern descendant built in `modernEcho()`: quartz clock, CMOS camera, GNSS satellite, wind turbine, centrifugal pump, drip irrigation, fractionating column, GIS globe, steel frame, airliner, surgical robot, PLC fountain.

`js/models/heritage-parts.js` is a new shared vocabulary (brass/copper/parchment palette, `gear()`, `archRing()`, `plinth()`, `stream()`, `rayBundle()`, `modernEcho()`, `timeline()`, `eraPins()`), so further batches are cheap to add. `js/models/index.js` lazy-loads `heritage-a/b/c.js` for ids 101–112.

### Story modes
- `js/core/story.js` now accepts **per-collection overrides** (`beatParts`, `quizBeats`, `next`) instead of only its two hand-written lecture maps: heritage beats point at the right part, quiz beats come from the record, and recaps say "next invention". The final model's recap links back to the collection.
- Each heritage record has 5 sourced beats, 3 part-puzzle questions in the article, and a "From the book" citation strip (chapter, printed page, cross-references, source edition, Then → Now legacy).
- `js/core/progress.js` — a 36-lecture counter no longer counts heritage ids 101–112.

### Visuals and site shell
- New `#/heritage` view: live 3D Elephant Clock hero, 12 model cards, "three ways to turn a model" strip, the full 101-section searchable catalog, and a Sources section with the book PDF, website archive and all seven chapter panels.
- Front page: a Heritage teaser with its own live mini-model, nav link `Heritage ✳`, updated counts (48 models) and footer links.
- `css/upgrades.css` — additive heritage layer: gold-accented cards, citation strip, catalog rows/chapters, responsive grid, `[hidden]` fix for catalog filtering.
- `index.html` — updated description, nav and footer.

### Files changed in Drive
| File | Action |
| --- | --- |
| `index.html` | replaced |
| `js/app.js` | replaced |
| `js/core/story.js` | replaced |
| `js/core/progress.js` | replaced |
| `js/models/index.js` | replaced |
| `js/models/heritage-parts.js` | new |
| `js/models/heritage-a.js`, `heritage-b.js`, `heritage-c.js` | new |
| `js/data/heritage.js` | new |
| `css/upgrades.css` | replaced |
| `CHANGELOG.md`, `README.md` | replaced |

### Roadmap
Next batches from the catalog: Armillary Sphere, Dams, Paper, Glass Industry, the Dome, Public Baths, Blood Circulation, Vaccination, Navigation, Cryptography, Observatories and the lunar sections. Also still open from v2.1: soundscape, cut-plane slider, engineering challenges, thumbnails and shareable camera deep links.

---

## v2.1 — 2026-11-15, 18:45 AST — "Interactivity, cinema, polish"

A full pass over the three things the project is judged on: how the models feel to use, how the stories unfold, and how the whole thing looks. Verified in headless Chromium: 36 lecture cards, 3D models on every view, story mode end-to-end, comparison bench, **0 console/page errors**.

### 3D model interactivity
- **New shared `Model HUD`** (`js/core/hud.js`) attached to every model canvas:
  - hover tooltip with the part's name and engineering description, following the pointer;
  - a callout tag + orange locator dot that tracks the selected part in screen space;
  - **camera presets** — Iso / Front / Side / Top (plus Back on the keyboard), animated;
  - **part tour** — walks through every distinct part, selecting and flying to each one;
  - **X-ray** — makes the assembly translucent with double-sided materials so internals read;
  - pause/resume motion, **PNG export**, and fullscreen (with resize handling).
  - keyboard while the pointer is on a model: `1–5` views, `X` x-ray, `P` pause, `T` tour, `S` save PNG, `F` fullscreen, `R` reset.
- **Scene engine** (`js/core/scene.js`):
  - live orange bounding-box outline around the selection (pulses, tracks moving parts);
  - `setView()`, `flyTo()`, `snapshot()`, `partCentre()`, `onPointer` events;
  - one **material ledger** per mesh — tint, isolate and x-ray now share a single clone instead of fighting over shared cached materials (fixes fading stuck after selection);
  - richer light rigs (rim light, 2048px soft shadows, per-palette exposure) and a soft **contact-shadow gradient** on the ground;
  - hotspots reappear after a drag instead of staying hidden forever; proper geometry/texture disposal on teardown; frame-cached bounding boxes.

### Story modes
- **`js/core/story.js`** — the story is now a real controller rather than inline page code:
  - **cinematic camera** that drifts toward the part each beat is about (toggleable: "Follow part ●" / "Whole model ○"); quiz beats deliberately keep the whole model in frame so the answer is not given away;
  - **timed autoplay** with a visible progress bar, text-length-based beat duration, and `1× / 1.5× / 2×` speed;
  - **optional narration** via the browser's speech synthesis (disabled gracefully where unsupported);
  - **chapter rail** with numbered beats + hover titles, alongside the era bar;
  - text beat transitions, a toast for state changes, and richer keyboard control (`← →`, `1–9`, `Home`/`End`, `Space`, `P`, `F`, `N`, `Esc`);
  - quizzes now remember answers when you step backwards, count only unique questions, and cannot be scored twice;
  - **end-of-story recap** with beats, score, best score, replay / explore / next lecture / close;
  - **progress persistence** (`js/core/progress.js`) — visited lectures, finished stories and best scores are saved locally; the index shows a "continue" CTA, an opened count, and ✓ badges; lecture headers show the best score.
- **"Play from here"** on every beat in the written story jumps straight into story mode at that beat.

### Visuals
- `css/upgrades.css` — additive design layer (the original `style.css` is untouched):
  - fixed reading-progress bar, skip link, stronger focus-visible states, reduced-motion support;
  - layered radial-glow paper background, drafting-grid hero, slowly orbiting hero rings;
  - drafting-paper + vignette stage behind every WebGL canvas, glass toolbar pills, tooltip/tag/toast styling;
  - fullscreen canvas rules, story progress rail, recap card, comparison-bench styling;
  - scroll-reveal animations now actually wired up via IntersectionObserver.
- `index.html` — cleaned up, added font preloads, theme colour, skip link, progress bar, and the v2 stylesheet.

### Site shell / Lab
- **Searchable, filterable lecture index** with an empty state.
- **Comparison bench** in the Lab: load any two of the 36 models side by side and **link their cameras** to orbit from the same angle.
- Model mount lifecycle: every mount (including Lab and compare slots) is registered and disposed on route change; stale async loads are cancelled with an epoch/token guard; the story's second WebGL context is disposed on close.

### Files changed in Drive
| File | Action |
| --- | --- |
| `index.html` | replaced |
| `js/app.js` | replaced |
| `js/core/scene.js` | replaced |
| `css/upgrades.css` | new |
| `js/core/hud.js` | new |
| `js/core/story.js` | new |
| `js/core/progress.js` | new |
| `README.md` | new |
| `CHANGELOG.md` | new (this file) |

Unchanged: `css/style.css`, `css/fonts.css`, `js/core/toolkit.js`, `js/models/*`, `js/data/*`, `vendor/three.bundle.js`, `assets/fonts/*`, `guidebook*.md`.

### Test evidence
Headless Chromium (WebGL via SwiftShader) against a local static server:
- index → search "bridge" → 1 result; domain filter → 1 result; 36 cards total.
- lecture 01 → 9 HUD controls, 8 part chips, view/x-ray/isolate/tour/PNG all functional; pick-card stepper works.
- story → 5 beats, beat-3 quiz with 3 options, answer reveal, follow toggle, autoplay progress, `End` key, recap with score, close/reopen.
- Lab → 1 main canvas + 2 compare canvases, link cameras on, tab switching, back to index.
- lecture 30 (complex model) → clean mount. `localStorage` progress persisted. **0 errors.**

### Next up (planned for following passes)
1. Per-lecture story soundscape / optional ambient audio with a mute control.
2. Animated cross-section ("cut plane") slider for the wall, dam and engine models.
3. Guided "engineering challenge" scenes: set a parameter, predict the outcome, then reveal.
4. Thumbnail previews on the index cards rendered from each model.
5. Shareable deep links that carry a selected part and camera angle.

---

## State found on arrival (pre-v2.1)
The folder already contained the full 36-lecture course: `index.html`, a design system, four lecture-data modules, six 3D model sets, a Three.js bundle, local fonts, three guidebooks, a site shell with index/lecture/Lab views, a scene harness with orbit/zoom/picking/isolate, and a first story mode with beat bars, play/pause autoplay and a part-identification quiz. This pass builds on that foundation rather than replacing the content.
