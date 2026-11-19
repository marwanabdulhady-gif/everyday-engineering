# Deep Time — the 3D timeline, and how it was researched

> **"Make a 3d timeline of the universe, search for similar github repos, projects, sites and
> videos first and then implement it."**

This file is the search first and the design second, in that order, because the request asked for
it that way. §1 is what exists in the world, §2 is what was taken from each and what was thrown
away, §3 is the one problem every version of this idea has to solve, §4 is the page, §5 is what was
rejected, §6 is how it is checked.

---

## 1 · What already exists

### GitHub

| Repo | What it is | Stack |
|---|---|---|
| **`anshvermadev/Cosmic-Particle-Timeline`** | *ORIGIN* — 13.8 Gyr in 26,000 particles, 39 scenes across 5 chapters, press 1–5 to jump, cursor shockwaves, synthesised audio | three.js + GLSL, single HTML file |
| **`russellambriz/early-universe`** | the first second only: Planck → GUT → inflation → electroweak → quark, with a temperature ramp and a live e-fold counter | three.js 0.160, ES modules, no build |
| **`Nayruuu/my-universe`** | a 3D map with a timeline attached, 6,333 exoplanets, eclipse engine; **explicitly separates measured / calculated / simulated / illustrative** data | Angular + three.js |
| **`UTKARSH-ai-design/UNIVERSE-Xplorer`** | scale tour Sun → cosmic web, tap objects for facts, **respects reduced motion**, says distances are compressed | three.js, single file |
| **`pratyushshivam/lookback`** | true scale, Earth → 46 Gly in one pull-back, log-space zoom, precision frames in float64 | TypeScript + three.js |
| **`bolinocroustibat/universe-timeline`** | a *2D* zoomable timeline with zoom tiers and a navigator strip | Svelte 5 + TS |

### Sites and projects

- **ChronoZoom** (Walter Alvarez, UC Berkeley, 2012) — the canonical "zoom through all of history",
  from 13.8 Gyr to a single document. Its lesson is not visual, it is structural: *semantic zoom*,
  where the amount of time per screen changes by orders of magnitude as you zoom.
- **Deep Timeline** (Gary Oberbrunner, 2025) — the closest ancestor of this page: a **log-scaled**
  timeline of the universe, "each segment ten times as long as the same length to the right",
  originally a 40-foot paper tape in a classroom in the 1970s.
- **AMNH Ology, *How Did the Universe Begin?*** — the museum framing: an ordering game, then a
  timeline, then the sentence "the earliest humans didn't appear until 1.8 million years ago —
  a blink of an eye".
- **Big Think, *The Universe: A History*** — a scroll-driven set of chapters with the standard
  staging: primordial fluctuations → atoms 380,000 yr → first stars 50–200 Myr → first galaxies
  250–550 Myr → maturing galaxies → present.

### Video

- **melodysheep, *Timelapse of the Entire Universe*** (2018, 10 min) — 13.8 Gyr at ~22 Myr a second,
  and the single most influential artefact of this genre.
- **melodysheep, *Timelapse of the Future*** (2019) — the same idea run forward, with a counter that
  doubles every five seconds. In the Long Now interview Boswell names his source: **Carl Sagan's
  cosmic calendar**, "humans occupy the last hour of the last day".
- **Carl Sagan, *Cosmos* (1980)** — the cosmic calendar itself: 13.8 Gyr squeezed into one year.
- The user's earlier source for this wing, **شيخ العمود م01 — نشأة وتطور الكون** (م. عصام جودة),
  covers the same ground in Arabic and is cited on the page for that reason.

### Numbers, checked

Planck 2018 gives 13.787 ± 0.020 Gyr; recombination at **380,000 yr**, ~3000 K, z ≈ 1100, CMB now
2.7255 K; dark ages to ~150–200 Myr; first stars ~200 Myr; first galaxies ~400–550 Myr (GN-z11,
z ≈ 10.6, ~400 Myr); reionization complete ~1 Gyr; Solar System 4.6 Gyr ago (9.2 Gyr after the Big
Bang); accelerating expansion from ~5 Gyr ago.

---

## 2 · What was taken, and what was not

**Taken**

- From *Deep Timeline*: the log axis as the honest answer to "how do you fit 13.8 Gyr and the first
  microsecond on one screen". This page's corridor is that idea in depth.
- From *ChronoZoom*: semantic zoom — the camera is the navigation, and the amount of time per metre
  of corridor changes between segments, with the change **labelled** rather than hidden.
- From *early-universe*: the epoch table with temperatures and the honesty that Planck-era physics
  is speculative. The first two stations say so in the copy.
- From *my-universe*: **the data must be labelled by how it is known** — measured, inferred,
  illustrative. Every station on the new page carries one of those three words.
- From *UNIVERSE-Xplorer* and *ORIGIN*: keyboard navigation, reduced-motion respect, and the
  particle field as the scene's texture rather than a decoration.
- From Sagan: the cosmic calendar as a second, linear plate — because log time hides exactly what
  the calendar shows.
- From melodysheep: the *playhead*. A timeline you can play is a different object from a timeline
  you read.

**Not taken**

| Idea | Why not |
|---|---|
| WebGL / three.js for this page | the wing already ships three for the globes and the mission dossier, but a WebGL canvas **cannot be verified in this sandbox** (no headless Chromium, no GL) — and the standing rule here is that a visual is checked by looking at it. A 2D canvas with its own perspective transform renders in the existing harness, pixel for pixel. It also keeps a 1.3 MB bundle off a page that needs 30 kB of maths, and it degrades to a still image instead of a black rectangle. |
| Audio (ORIGIN synthesises its own) | a sound that starts itself is a defect, not a feature |
| 26,000 particles | the page must hold 60 fps on a mid-range phone; 420 dust points and 15 rings is the budget |
| 39 scenes with their own shaders | that is a film. This is a page in a site, and it has to carry the wing's chrome |
| Ending in the far future (melodysheep's move) | the request is a timeline of the universe's history; the future is a different, more speculative page. One sentence at the end points at it. |
| Scroll-jacking the whole page | the corridor is one element you interact with; the rest of the page scrolls normally |

---

## 3 · The problem, and the design that answers it

Every timeline of the universe fails in the same two directions:

- **Linear** (Sagan's calendar, most museums): the first 99.99 % of the page is the Big Bang and
  the first galaxies, and the reader takes nothing away about the early universe.
- **Logarithmic** (Deep Timeline): the first second is 43 of the 60.6 decades between the Planck
  time and now. Put the stations where they truly fall and **ten of fifteen land in the last 4 % of
  the corridor** — the story of galaxies, Earth and life becomes a hairline.

The log axis is the truth; the linear one is readable. This page refuses to pick, and shows both:

| Plate | What it shows | The job it does |
|---|---|---|
| **01 · the corridor** (3D, interactive) | 15 stations in a perspective corridor, in **three labelled segments**, each with its own scale | the story, in order, at a pace a person can read |
| **02 · the true ruler** (2D) | one honest log axis, 60.6 decades, the same 15 stations **where they really fall** | the confession: this is how much the corridor compresses, and where |
| **03 · the calendar** (2D) | 13.8 Gyr as one year, 1 January to 31 December | the linear view, and the punchline: everything human is in the last minute |

Three plates, one subject, and each one is wrong in a way the next one fixes. The corridor is not a
ruler and the page says so in the plate's own caption, with the numbers.

---

## 4 · The page

**Route** `#timeline`, title **الزمن السحيق · Deep Time**, between the falak page and Explore.
Nav: `Atlas · Falak · Deep Time · Explore`.

### The corridor (plate 01, 3D)

15 stations along a corridor receding in perspective, in three segments:

| Segment | Covers | Stations |
|---|---|---|
| I · the first second | 10⁻⁴³ s → 3 min | Planck, inflation, the particle soup, nucleosynthesis |
| II · the first light | 380,000 yr → 1 Gyr | recombination, the dark ages, the first stars, the first galaxies, reionization |
| III · the last nine billion years | 1 Gyr → now | the Milky Way, the Solar System, first life, oxygen, animals, now |

Each station is a ring and a marker; a dust field of 420 points gives the corridor depth; a spine
runs through it and brightens as the playhead passes. The camera **orbits** (drag), **tilts**
(drag), and **dollies along time** (wheel, scrubber, arrows, or play). Selecting a ring opens the
panel: the date, one paragraph, how the date is known (measured / inferred / illustrative), and
what fraction of cosmic time had passed.

The scale is not one ruler, and the plate prints that: each segment carries the interval it covers
and the number of decades it packs.

### The true ruler (plate 02)

60.6 decades of log time from 10⁻⁴³ s to 4.35 × 10¹⁷ s, the stations at their real positions, the
three segments bracketed underneath, and a second grey bar showing where those same stations land
on a **linear** axis — which is the entire argument for the corridor in one image.

### The calendar (plate 03)

13.8 Gyr mapped to 365 days, 1 January 00:00 to 31 December 24:00. The cosmic stations fall in the
first week of January; the Sun is born in September; animals arrive in mid-December; and
*Homo sapiens* appears at 23:52 on 31 December, with all of written history in the last 21 seconds
— Sagan's line, computed rather than quoted.

### Interaction and access

- Pointer drag orbits and tilts; wheel dollies; a labelled `<input type="range">` scrubs time and
  is the accessible path to every station; ← → step, Home/End jump, Enter/Space plays.
- Every canvas keeps `role="img"` and a written `aria-label`; the station list is real buttons with
  `aria-pressed`, so nothing is reachable only by dragging.
- `prefers-reduced-motion`: no autoplay, no idle drift, one frame per interaction.
- Canvas draws English and numerals only — no Arabic in a canvas, ever (the `@napi-rs/canvas`
  fallback cannot shape it and would draw boxes).
- No framework, no CDN, no WebGL.

---

## 5 · What was rejected

| Idea | Why |
|---|---|
| A spiral galaxy-shaped timeline | beautiful for ten seconds, unreadable for ordering; and it implies a structure the data does not have |
| A timeline that runs to the heat death | a different page with a different error bar |
| One segment, log only | §3: ten of fifteen stations in the last 4 % |
| One segment, linear only | the first second becomes invisible, and the early universe is half the fascination |
| Auto-playing on load | the reader arrives mid-film; also a reduced-motion violation |
| Real 3D with WebGL | §2: unverifiable here, heavy, and fragile on old mobile GPUs |
| 50 stations | the panel would be a list; 15 is what fits the corridor without labels colliding |

---

## 6 · How it is checked

1. **Every plate rendered and looked at**, through the same `jsdom` + `@napi-rs/canvas` harness as
   the atlas and falak plates: `canvas[data-time]`, with the playhead pinned via
   `window.__TIMELINE_STATE__` so a frame is reproducible.
2. **The maths asserted**: station order, the log positions (Planck at 0, now at 1), the segment
   boundaries, the calendar mapping (now = day 365), and the fraction-of-cosmic-time readout.
3. **The interaction asserted in the DOM**: 15 station buttons, one `aria-pressed`, the scrubber
   range and its label, the panel updating on selection, and the three plates present.
4. **Screenshots** in `docs/screenshots/v6.5/`.

---

## 7 · v6.6 — the second search (2026-11-19)

The brief for this pass was *dig deeper*. Four new references were found and each one changed something
concrete rather than adding a section:

**`astrotomato/cosmic-truths`, part 4.** A single-file three.js timeline. Two rules worth copying: the
camera radius is keyframed per epoch (350 → 288 → 25 → 6) so the camera *changes scale with the epoch*
rather than pulling back from a fixed distance; and **no group is ever removed from the scene**. The
second rule is the direct answer to the corridor's worst failure mode from v6.5 — a station that fell
behind a `z < 21` filter and simply vanished with no error. The corridor now keeps every ring in front
of the eye and every manifest row.

**`pandakingpunc/cosmic-web-atlas`.** One slider, two distances: *how far the light has come* and *how
far the thing is now*. This became plate 04 — but computed here, from Planck 2018's parameters, rather
than read from a table, because a plate whose only content is numbers is a plate that can be checked.

**`yufengwolf/size-of-space` / `Nayruuu/my-universe` v2.** Both make the state of the view addressable and
both grade their own data (four words, in `my-universe`'s case). Addressability became `#timeline/<station>`;
the grading became an enum with a legend, replacing the free-text `known` field from v6.5.

### What this pass changed in the plan's own terms

| §  | Decision | v6.6 |
|---|---|---|
| 2 | no WebGL, no framework | unchanged — the new plate is 2D canvas like the other three |
| 3 | three plates, three answers | a fourth answer: the *distance* axis, which is the one every deep-field caption silently omits |
| 4 | colour is the wing's cream + orange | colour is now data: a warped log-K ramp, with a key printed on the plate |
| 6 | checked by rendering and asserting | 247 assertions; the light-path numbers are asserted against the literature values |

### Deferred

- the **light-horizon sphere** in the corridor: physically real, visually inert after the first stars
  (the horizon is 99.9 % of its present size by the time oxygen appears). Recorded in
  `docs/audits/AUDIT-v6.6-timeline.md` §7 rather than drawn as decoration.

---

## 8 · v6.7 — the light cone (third search)

### What the search added

The gap in v6.6 was the one figure every cosmology course uses and this page did not have: the
**spacetime diagram**. Four references converged on it:

- the **Cosmic Light Cone** demo (plain canvas) for the three coordinate systems and the horizon set;
- **Davis & Lineweaver 2004** for the canonical composition and the teardrop;
- `maveric-007/cosmos-explorer` for the sentence that makes it checkable — *the radius is comoving
  distance, not a linear time fraction*;
- `dforero0896/cosmic_web_explorer` as the example of an honest *simulated* layer (which this page
  still does not have, and now says so in the legend).

### The decision that shaped the plate

One canvas with a **mode switch**, not three cramped panels side by side. Three panels at 340 px each
would have made the conformal 45° line unreadable *and* untrue in pixels; a switch keeps one diagram at
full width, and the reader's own button-press is the explanation of what a coordinate system is.

The conformal panel is **square by construction**. That is not styling: with different pixel scales on
the two axes, "light travels at 45°" is a sentence the layout has already contradicted.

### Grammar note

The page now teaches the same fifteen stations four ways — a corridor you fly, a ruler that admits its
own compression, a calendar you can count, a distance bar, and a causal diagram — plus a table. The
rule from §1 of this plan still holds: no single ruler, and every compression labelled.

### Still deferred

- coordinate morphing (animation);
- the event horizon in the corridor;
- a cosmic-web layer (needs WebGL or shipped simulation data).

---

## 9 · v6.8 — the axis as an instrument

### What the thirty-two repositories gave

Searching the list for anything that survives this page's constraints (2D canvas, renderable to PNG,
no bundler, no WebGL) leaves three tools and one idea:

- **vis-timeline** and **timelines-chart** — parallel lanes, a zoomable window, and the whole extent
  drawn behind the window as something you can drag;
- **d3** — `tickIncrement`, the rule for choosing a tick step (1, 2, 5 × 10ⁿ) instead of counting
  them, so the axis re-graduates as it zooms;
- **deck.gl** — the view *changes* rather than jumps; a camera with a transition is a different
  instrument from a camera with a setter;
- **model-viewer** — when the scene cannot be drawn, draw a poster.

Everything else in the list (three.js, R3F, Drei, three-globe, three-atmosphere, three-gpu-pathtracer,
CesiumJS, WebGPU anything, PixiJS, Phaser, Rapier, Godot, Bevy) needs WebGL or a game loop, and this
wing's verification story is a PNG in CI. That is a real limit, and the audit says so instead of
vendoring a renderer to hide it.

### Decisions

1. **A new plate, not a rework of plate 02.** Plate 02 is the claim ("one log axis, and it is a bad
   single ruler"); plate 06 is the instrument that lets the reader confirm it. Two plates, two jobs.
2. **The empty lane stays.** `illustrative × 0`, dashed, with "nothing here is invented" under it.
   Removing it would tidy the plate and lose its sharpest sentence.
3. **Dropped names are counted out loud.** Orange, bottom-left: "3 names hidden at this zoom". A
   crowded timeline that silently overlaps is the failure mode this page keeps finding in itself.
4. **The numbers never animate.** `state.u` is immediate; only `fly.u` eases. Anything a reader can
   read must already be true.
5. **No charting library.** The whole plate is ~300 lines of canvas; a dependency would have to be
   defended against the wing's palette, its RTL rule and its render harness.

### Still deferred

- coordinate morphing on plate 05 (animation, unverifiable in a still);
- the machine viewer's lighting and materials (needs a GPU in the harness);
- a cosmic-web layer (needs WebGL or shipped simulation data).

---

## 10 · v6.9 — the tour becomes a shot

### The rule this pass follows

A still frame must not change. The cinematic layer only exists while the tour is running: roll,
speed, streaks, pulses and the swing all key off `state.playing` and `state.speed`, and stopping
restores the reader's own yaw and pitch. `corridor.png` at rest is the same composition it was.

### The effects, and why each earns its cost

| Effect | Cost | Why |
|---|---|---|
| bank (±7.5°) | one rotation of two basis vectors | separates a moving camera from a rotating object |
| lens opens with speed | one multiply on focal | reads as *fast*, not as *zoomed* |
| dust streaks from the focus of expansion | one projection + one division per particle | 430 static dots become travel, and stay cheap |
| arrival pulses | one ring redraw for 760 ms | the tour narrates its own arrivals |
| vignette | one radial gradient | a lens, not a poster — kept at 46 %, tuned down from 80 % |
| swing + restore | two sines and a saved pair | a hand-held camera, with the reader's angles given back |

### Cinema

Full screen is a UX decision, not a gimmick: the plate is the page, and at 1100 px it is a figure. In
full screen the keys are printed inside the frame — `space pause · ← → stations · f leave` — because a
shortcut nobody can see is not a shortcut.

### The models, again

Tried and rejected: a plan of each machine from its own .glb bounding boxes. Real data (157 boxes for
the Lunar Module), wrong picture (five shell primitives dominate the model, so the drawing is a
birdcage). Deleted. The stage itself remains off-limits until there is a GPU in the harness — the audit
records the exact trade and offers the alternative.

## 11 · v6.10 — the web, simulated

### The decision this pass had to make

Two requests stood in the way of "dig deeper": the page described the cosmic web in words, and if you
zoomed the corridor far enough out the dust in the background resolved into a web that was **purely
decorative** — 430 dots scattered on a sphere, no physics, drawn to look like structure. Plate 07 was
planned in §10 as a diagram of the web. The honest version is not a diagram. It is the approximation
itself, run in the browser, with its own limits printed on it.

### What is computed

| Quantity | Value | Why that value |
|---|---|---|
| particles | 380 × 146 = **55,480** | fills a 1100 px plate at ~2.6 px per cell, and runs in ~40 ms |
| box | **240 Mpc** | one cell = 0.63 Mpc, near the scale where the approximation is used for initial conditions |
| modes | **32** | enough directions that the web is not a grid, cheap enough to sum per particle |
| wavenumber | `k = 2π/(12 + pow(rnd,1.15)·90)` rad/cell | wavelengths 12–102 cells: smooth on the grid, no pixel noise |
| amplitude | `k^-0.8` | close to a scale-invariant draw; steeper and the field is mush, flatter and it is one blob |
| displacement | rms **3.4 cells** at growth 1 | measured (see below): 1.3 |∇| per cell per rms unit means ≈0.8 rms units puts the first fold at growth ≈1 |
| seed | `424242` | the run is the run every visit |

### How the scale was chosen

Not by taste. `gradcheck.mjs` differentiates the displacement field numerically and reports the mean and
maximum of |∂ψ/∂x|: at rms 14.199 the mean is 1.3067 per cell and the max 4.81. A caustic is where the
Jacobian vanishes, i.e. at |∇| = 1 — so the fold arrives at about 0.8 rms units of displacement. At
scale 3.4 that is growth ≈ 1.0, which is what the plate calls *today*. Growth 1.4 is therefore past the
first fold, and the plate says so.

### The three bugs, because they are the pass

1. **Units.** `k` as cycles-across-the-box gave up to ~14 rad per cell. The field was white noise and the
   particles wrapped many times through the box. A wavelength has to be a decent number of *cells*.
2. **Mass.** The 2×2 density downsample averaged its four children instead of summing them, which
   quartered the mass and reported a 98 % void fraction at every growth — a spectacular number that was
   entirely an artefact. Every statistic now nets against the sum, and an assertion checks that the
   painted field still holds all 55,480 particles.
3. **The lattice.** Sampling at integer positions produced a moiré weave. Jittered by ±0.46 cell.

And one method failure worth recording: `simtune.mjs` swept five parameter sets and printed identical
statistics for all five, because it re-implemented the field rather than calling it. A tuning harness
that does not call the code under test is a random number generator with a table. `webstat.mjs` (jsdom +
`@napi-rs/canvas`, real code path) and `gradcheck.mjs` (units) are what decided.

### The interface

A slider, two buttons, one instruction. Default is growth 1 — *today* — because the reader should meet the
web first; the slider is how they find out it was never drawn. `Run it` sweeps 0.04 → 1.54 in eleven
seconds, `Start of the run` returns to 0.06, and reduced motion suppresses the sweep. The plate prints
growth, redshift, δ rms, peak overdensity and void fraction, and past the fold prints the caveat in orange.

### The other two thirds of the request

**UI.** Hover on a corridor ring brightens it and turns the cursor into a pointer; while the tour runs
the plate names what it is passing; the plates became contiguous and the table moved below them.

**Models.** The control layer, not the mesh. The model canvas now takes focus, declares
`aria-keyshortcuts`, and the arrow keys orbit the camera around the OrbitControls target by converting
the camera offset to spherical coordinates, clamping the poles and putting it back. The bundle itself is
still untouchable in this harness, and §10's reasoning has not changed.
