# Everyday Engineering

**Seventy-four interactive 3D models in one static site — plus a Space Wing of thirteen spacecraft.** Thirty-six lectures about the engineered world you already live in — houses, water, power, networks, machines, roads and systems — plus a **Heritage Collection** of fourteen inventions from *1001 Inventions: Muslim Heritage in Our World*, a **Robotics Collection** of twenty-four lectures from TTC's *Robotics* course (Dr John Long), and the **Space Wing** (`space/`): the mission viewer and the Space Memory archive merged into a second document that ships beside this one. Every record has a written story, an explorable 3D model, sliders, a cinematic story mode and a quiz.

**v6.10 makes the web, instead of drawing it.** Deep Time gains a seventh plate that is a **real
simulation**: 55,480 particles on a 380 × 146 grid in a 240 Mpc box, each given a displacement from a
seeded 32-mode field, moved in a straight line by one growth factor. **No gravity** — and yet voids
empty, sheets form, filaments meet at nodes, because that is what the Zel'dovich approximation does. The
plate reports growth, redshift, δ rms, peak overdensity and void fraction **computed from the same pass
that paints it** (σ 0.75 and 21 % void at today; 1.02 and 36 % past the fold), and it prints the honesty
where the physics ends: *past the first fold, the model has nothing more to say here.* A slider runs the
growth and two buttons run it for you. Plus whole-page polish: rings **brighten under the pointer**, the
tour **names what it is passing**, and the **3D models can now be turned with the arrow keys** — the last
interaction on the page a keyboard could not reach.
**v6.9 makes the corridor a shot.** The Deep Time corridor no longer slides down a tunnel — it
**banks** into its own turn, its **lens opens with speed**, the dust field turns into **streaks that
stream from the focus of expansion**, and every ring **flashes white as the camera flies through it**. A
new *Cinema* button (or `F`) takes the plate **full screen** and starts the tour; `Space` plays and
pauses, `←`/`→` step station to station, `Home`/`End` jump to the Planck epoch or to now, and the keys
are printed inside the full-screen frame. Stopping hands you your own orbit back exactly as you left it.
(I also tried drawing a plan of each machine from its own .glb bounding boxes — real data, wrong picture:
the assets carry large shell primitives, so it came out a birdcage. Deleted rather than shipped.)
**v6.8 makes the axis an instrument.** Deep Time gains a sixth plate: every station on the one honest
log axis, in four lanes by *how its date is known* (nine measured, four calculated, two simulated, and
one lane left empty for *illustrative* — nothing here is invented), and this one you can **zoom**: wheel
or drag the orange band, and the tick step re-graduates itself the way d3 picks one. It is the claim
plates 02 and 03 make in prose, made checkable — on the full axis the Planck epoch, inflation and the
first nuclei are four marks inside the width of a letter. The corridor's camera also stopped
teleporting: it **eases** down the corridor over a duration that scales with distance, while every
number on the page changes at once, so a transition can never show a reading that is not yet true. And
the machine viewer's WebGL fallback is now a **poster card** that keeps the machine's name, not a grey
sentence. Ideas taken from vis-timeline, timelines-chart, d3 and deck.gl; the rest of the thirty-two
repositories needed WebGL, which is what this page's plates deliberately avoid. **v6.7 adds the light cone.** Deep Time gains the figure cosmology actually uses: a spacetime diagram
that switches between **proper distance** (where the light cone is a teardrop — the widest it ever gets
is 5.85 billion light-years), **comoving distance** (galaxies stand still as four vertical lines) and
**conformal time** (the panel is square, so light really is at 45° and every horizon straightens into a
line). Everything is integrated from Planck 2018's parameters — 13.79 Gyr, a 46.1 Gly particle horizon,
a 16.7 Gly event horizon, a 14.5 Gly Hubble sphere — and the same fifteen stations are also printed as
a six-column table for screens that cannot draw a canvas. All five plates now have layouts checked at
380 px, which found three real defects. **v6.6 digs into the Deep Time page.** The corridor's colour is now a **measured quantity**: every one
of the fifteen stations carries a temperature in kelvin (10³² K → 2.7255 K) and every ring is tinted
from it — white at the furnace, ember red at recombination, cold blue for everything since — with the
key printed on the plate and a continuous age readout where the date used to snap. The evidence
vocabulary became four words with a legend (*measured · calculated · simulated · illustrative*), a
fourth plate arrived that **integrates** the ΛCDM distance relation instead of quoting it (the CMB set
out from 41 million light-years, has travelled 13.79 billion years, and is 45.2 billion light-years
away, receding at 3.1 c — with Andromeda alongside as the galaxy that is not receding at all), and
every station became an address: `#timeline/stars`. **v6.5 makes the universe a place you can fly through.** A tenth wing page, `#timeline`, puts fifteen stations — Planck time, inflation, the first nuclei, recombination, the dark ages, the first stars and galaxies, reionization, the Milky Way, the Sun, life, oxygen, animals, now — into a 3D corridor that recedes in perspective: drag to orbit, scroll to fly, click a ring. It is built as a look-at camera into a 2D canvas rather than WebGL, so every frame can be rendered and inspected outside a browser, and it ships no bundle. The page argues with itself about scale and shows all three answers: the corridor (three labelled segments), one honest 60.6-decade log ruler where ten of the fifteen stations fall inside its last 4 %, and Sagan's cosmic calendar computed rather than quoted — one second is 437 years, so everything anyone ever wrote fits in the last thirty seconds of 31 December. **v6.4 goes deeper, and adds the sky as a timekeeper.** The Sky Atlas grows to **fifteen** plates — a meteor radiant, the Sun's core and the photon's hundred-thousand-year climb out of it, every planet on one honest axis, Hubble's three galaxy shapes, the life of a star by mass, and the transit dip that is the only way we have ever seen a planet around another sun — and the wing gains a tenth page, **الفلك الشرعي** (`#falak`), which explains how the sky is used to fix the prayer times, the qibla and the month: eight plates, a live city panel, and no stored numbers at all — the times are computed in the browser from the solar geometry and the angles are printed on the page, because your local authority may use different ones. Makkah on 21 June 2024 comes out within a minute of Umm al-Qura's published times, and the six qibla bearings were re-implemented independently and agree to 0.01°. **v6.3 draws the Sky Atlas.** The Space Wing gains a ninth page: nine small plates — Orion's real star magnitudes, a magnitude ladder from the Sun to the Hubble limit, the dark-adaptation curve, a 7° field against a 1° field, seven distances from 8 light-minutes to 7,500 light-years, one quasar seen four times, the eight phases of the Moon, an H–R diagram and the edge of a black hole — each drawn in code, each with the paragraph that says why it matters, and all twenty-eight chapters of the source set in order with their timestamps. The same pass takes the wing's old product name out of the app: globals are `WingAudio`, `WingExplore`, `WingViewer`, `WingGlobe`, `WingPlanets`, `WingDual`, `WingNav`, `WingHeader`; events are `wing:*`; saved progress moves from the old keys to `wing.puzzles` and `wing.hangar`, read once from the old ones so nobody loses a puzzle. See `CHANGELOG.md`. **v5.4 adds three worlds to Explore by Worlds.** Explore by Worlds held three globes because the archive's nine machines only ever reached three places; it now holds six. **Jupiter** arrives with three machines that flew past and never landed — Pioneer 10, Voyager 1 and 2 — so their pins are amber and open an encounter card with the date and the distance instead of a mission page, and the world says plainly that nothing has landed there. **Vesta** and **Ceres** arrive with Dawn, which circled both: one machine, two worlds, the same mission page behind it. The two new rock surfaces and Jupiter's belts and Great Red Spot are painted in the browser in the same equirectangular layout as the NASA photographs, on spheres copied from the Moon's own geometry, so the globe's turn, drag and pins carry them unchanged; Ceres swaps in Dawn's photograph when it loads, and the flat fallback reads the same maps. Each world also prints the sentence it has always had written for it and never shown. See `CHANGELOG.md`. **v5.3 brings the Space Wing into the site's navigation.** The wing had its own header and no sign of the parent site beyond a floating chip: eight links that shrank to 13px and wrapped on a phone, no `aria-current`, one title for ten routes, no skip link. It now carries an Everyday Engineering › Space Wing crumb, collapses into the same disclosure menu as the masthead below 860px (Escape, focus return, label flip, reset on resize), puts the site's four collections at the foot of that menu, marks the current tab for screen readers, titles every route, and gains the skip link it never had — all injected in one block at the end of `<body>`, so the delivered app is still the delivered app. See `CHANGELOG.md`. **v5.2 removes the grey rectangles from the models.** The v3.6 CAD-detail layer sized its shells from each part's bounding box, so lecture 23's Earth sat behind eight plates, lecture 32's deck became a slab over its own truss, and every wall, hopper and housing gained ribs it never asked for — unselectable, unlabelled, and squarely between the camera and the part. Five shell-drawing recipes are retired (ribs, laminae, hopper ribs, section boxes, gusset plates); the bolts, gears, dials, bands, flanges and the five extra selectable parts all stay. Verified with a software renderer built for the occasion — every one of the 36 lectures rendered and reviewed, plus an audit of 462 parts. See `CHANGELOG.md`. **v5.1 gives the site a navigation that works everywhere.** The masthead used to hide every link but the CTA below 660px — a phone had no menu at all. It now collapses at 900px into a disclosure menu (bar-to-X button, Escape closes, focus returns), every nav item marks the current page with `aria-current`, *Lectures*/*About* scroll instead of re-rendering the index, anchors clear the sticky bar, and the footer links became one rule inside a landmark. The Space Wing also gained a persistent **← Everyday Engineering** chip — until now it was a dead end. See `CHANGELOG.md`.

**v5.0 opens the Space Wing.** A fourth nav entry, `Space ✳`, leaves this document for `space/` — the mission viewer and the Space Memory archive delivered as one app, untouched apart from the three path changes subfolder hosting needs (see below). Thirteen spacecraft in Draco-compressed glTF over ten planetary maps, nine narrated devices, eight talking machines on an artifact map, a launch-to-separation narrative, a fifteen-page flip-book comic and a five-question mission check, all on the same offline-first footing: no CDN, no build step, self-hosted fonts. The front page gained a fourth teaser panel, the masthead and footer a link, and the Arabic dictionary the strings for both. `space/README.md` documents the app itself.

**v3.2 adds an Arabic toggle in the top masthead.** It switches the whole interface to RTL, persists the choice in `localStorage`, and translates the UI chrome, all 50 model titles, slider labels, part vocabulary, story headings, quiz prompts, 3D canvas callouts, page titles and the search snippet. Arabic uses the operating system's Arabic font stack — no external font or CDN. Long-form lecture prose and part descriptions deliberately remain the original English source text; Arabic story narration speaks a short Arabic caption instead.

**v3.3 turns the exploded view into a proper assembly drawing.** Pressing `Explode` now opens every one of the 50 models with proportional radial travel, a golden-angle fan for concentric parts, and a short staggered wave. Dashed 3D leaders and anchor dots show where each piece came from; the camera widens just enough to keep the opened assembly in frame; small models (2–10 parts) get numbered balloons and a matching legend. A **Separation** slider scrubs the opening from 0–100%, `[` / `]` nudge it by 10%, and all of it is translated in the Arabic RTL mode.

**v3.4 replaces the universal opening with a bespoke teardown for each machine.** `js/data/explosions.js` holds 205 ordered removal steps built from every model's real part ids — explicit directions, travel distances and captions. The Disassembly sheet names the current step, lists its parts and opens a part description on click; `,` / `.` step through the sequence. Ghost wireframe outlines, a dashed centre axis, step-coloured leaders and a second-level micro-fan of internal meshes make each opening specific to that assembly. Arabic captions, RTL placement and all earlier controls are preserved.

**v3.5 tightens the teardown without redesigning the machines.** Every plan is now explicitly **provisional** (`part ids + world centres`) because no measured assembly drawings exist. `SceneMount` registers immutable home transforms, plays a two-phase withdraw-then-fan path, clears destination-box overlaps deterministically, and audits exact reassembly drift. The Disassembly sheet gains play / pause / reverse, a per-stage progress track, a translated uncertainty note and a compact responsive layout; left/right camera presets, keys `1–7`, viewport-based quality tiers, softer guide density on large assemblies and destination ghost boxes complete the pass. All 50 models, Arabic/RTL, story mode, controls and existing materials are preserved. See `docs/audits/AUDIT-v3.5.md` and `docs/galleries/v35-before-after.html`.

**v4.3 upgrades the rendering itself.** Every tube in all 74 models gets a rounder silhouette (radial segments 8 → 14, and 128 tubular steps on fat pipes), the heritage girih and brocade canvases double to 512 px with 8× anisotropic filtering, the studio environment probe doubles to 1024 px with five softboxes for more varied metal and glass highlights, shadows soften (radius 4), and the ground grid fades back. No model recipes, simulators or data changed; fleet QA re-run end to end: 74/74 default + 8 exploded captures, zero page errors. See `docs/audits/AUDIT-v4.3-rendering.md`. **v4.2 audits the whole fleet, screenshot by screenshot.** All 74 models captured in default and exploded states (148 screenshots) and reviewed: one defect class remained — detail recipes sized from oversized part bounding boxes, which hung giant flange rings beside the reciprocating pump (105) and the water clock (112), a pump-sized disc over the six-cylinder pump's header (113), and plates beside the windmill's falling grain (104). Four rules corrected, before/after captures for each, every other kept recipe verified against its part. Fleet green in both states; regressions 50/50, audits 24/24. **v4.1 finds and kills the rectangle artifacts.** The user's screenshot of the Elephant Clock exposed the one wrong turn in v3.6: the CAD-detail layer stamped machine vocabulary on *everything* it matched, by bounding-box arithmetic alone — so a castle grew steel rib slabs and two giant end flanges, the elephant wore industrial girdle rings, birds got fan blades, an arch got I-beam flanges, a windmill got shelf plates, and bolt fields floated on figures, globes and glass. The heritage rules (101–114) are rebuilt: industrial recipes gone, plausible instrument detail kept (dials, millstone gears, pump pistons, flanged pipes), fastener fallback disabled for the collection, and the plinth's redundant brass nameplate removed (its bare tips poked out beside every model as a floating plank). Robotics and the core 36 lectures keep their v3.6 detailing untouched. All 14 heritage models re-rendered and reviewed; regressions 50/50 green, audits 24/24 green. **v4.0 blows up the exploded views.** All 24 robotics disassembly plans are rebuilt — 83 to 131 steps, every tagged part claimed by an explicit stage with real disassembly order (attachments before holders, children before parents, structure last), 15 new tagged parts (wheel sets, rotor set, skids, brush, camera pod, stern fins, thruster, named legs, sensor mast) each with its own teaching paragraph, and 83 new Arabic translations for the step sheets. The remaining 14 simulators gain live read-outs (TCP speed, walking speed, coverage rate, body sway, gaze angle, re-plan counts, machines in service). 24/24 audits green; explode captures reviewed for the whole set. **v3.9 finishes the robotics simulators.** The seven remaining lectures gain real instrumentation — 201 cycle counter, 204 seen/missed history + allocation-free frustum, 208 current oscilloscope, 209 live watt trace, 211 a workpiece that rides the flange and an outbox pallet that fills and ships, 212 ghost-vs-actual TCP with an error-history chart, 217 command packets flying the delay line — and 13 lectures take 17 more measured detail rules (vents, seams, glints, LEDs). Census 43,153 tris (+13% over v3.8, +32% over the pre-detail build); 24/24 audits green. **v3.8 deepens the robotics set.** A robotics-specific detail layer (`js/models/rob-detail.js`, 16 measured recipes — joint bolt collars, cable dress packs, vent grilles, radiator fins, panel seams, waterline bands, stern fins, landing skids, sensor glints, beacons, antennas, tread plates, foot pads, solar ribs) enriches all 24 machines with +17% geometry, concentrated where models were thinnest; `?nocad=1` still renders the plain build. Six simulators gain real physics and instrumentation: 205 noisy sensing + wind + command trace, 214 throttle trace, 215 collective trace, 216 hull roll from differential thrust, 218 two-frequency swell, 220 live nearest-neighbour order metric — and the 210 tile-floor shader bug (black tiles) is fixed.

**v3.7 adds the Robotics Collection.** All 24 lectures of TTC's *Robotics* (TGC_1312, Dr John Long) are rebuilt in the house style: one interactive 3D model and one live simulator per lecture (`#/robotics`, lectures 201–224), from the collaborative cell, the five-axis arm and the six-axis workcell to the bristle bot, the A* grid planner, the flocking swarm and the rover that waits six minutes for a reply. A shared parts kit (`js/models/rob-parts.js`) gives the set one visual language; every simulator integrates real equations per frame and the index cards carry a domain tag from `ROB_TOPICS`. Exploded-view plans exist for all 24 new machines (96 ordered steps; 306 site-wide), and +524 Arabic keys bring the dictionary to 2589, including all 94 disassembly captions for the new plans. See `docs/audits/AUDIT-v3.7-robotics.md`.

**v3.6 makes the machines themselves less naive.** After searching comparable engineering 3D models and cutaways, every one of the **50** factories is wrapped once with `js/models/cad-detail.js`: 20 reusable procedural CAD-detail recipes add involute-like gear teeth, W-section truss members, riveted gusset plates, flanged pipes, vessel bands, piston rings, valve springs, layered wall build-ups, blade hubs, graduated dials and instanced bolt/fastener fields. Existing part ids, colours, proportions, sliders, story mode, Arabic/RTL and explosion behaviour are preserved; `?nocad=1` renders the original v3.5 geometry for before/after evidence. Ten reference-backed components are promoted to new tagged parts with explicit disassembly stages and Arabic dictionary entries. The 50 plans now contain **210 ordered steps** and the runtime reports **419 pickables**. See `docs/audits/AUDIT-v3.6-geometry.md` and `docs/galleries/v36-before-after.html`.

**Live in this workspace:** open `index.html` through the running preview server, or serve the folder yourself:

```bash
cd <project folder>
python3 -m http.server 8000
# then open http://localhost:8000/
```

It is a static ES-module site: no build step, no npm install, no server-side code. `vendor/three.bundle.js`, the fonts and all models are local, so it works offline.

## Routes

| Hash | View |
| --- | --- |
| `#/` | Course index, searchable 36 lectures, Lab teaser, Heritage teaser (two live mini-models) |
| `#/lecture/1` … `#/lecture/36` | Original lectures, model + story mode |
| `#/lecture/101` … `#/lecture/114` | Heritage models (same view, with a "From the book" citation strip) |
| `#/heritage` | Heritage Collection: live 3D hero, 14 cards, 103-row book/device backlog, reference plates, sources |
| `#/lecture/201` … `#/lecture/224` | Robotics models (same view, source link to the TTC course) |
| `#/robotics` | Robotics Collection: hero, 24 cards with domain tags, simulator explainer, sources |
| `#/lab` | Four featured models, all 36 loadable, two-up comparison bench with linked cameras |
| `space/` | **The Space Wing** — a separate document with its own router. Not a hash route: the masthead's `Space ✳` loads it from the server. |

## The Space Wing

`space/` is a second, self-contained document — not a view inside this router. It is the
mission viewer and the Space Memory archive, merged:

| Hash (inside `space/`) | Page |
| --- | --- |
| `#home` | Hero — ship, Earth, astronaut |
| `#memory` | Space Memory hub — story, archive, quiz, comic doors |
| `#journey` | Launch → hardware separation narrative |
| `#memory-worlds` | Artifact map — 8 talking machines, discovery counter |
| `#worlds` | 3D globes with live mission pins |
| `#game` | Jigsaw (easy) + spacecraft builder expedition (hard) |
| `#quiz` | 5-question mission check |
| `#comic` | Marv's comic — flip-book reader, 15 pages |
| `#atlas` | **Sky Atlas** — fifteen drawn plates, and the 28 chapters behind them (v6.3, v6.4) |
| `#falak` | **الفلك الشرعي** — eight plates, prayer times and qibla computed in the browser (v6.4) |
| `#timeline` | **Deep Time** — a 3D timeline of the universe, 15 stations, six plates (v6.8) |
| `#mission`, `#devices/<id>` | 3D mission dossier (9 vehicles) |

It stays a separate document for a reason: it carries its own engine, its own router, its own
dark palette and a 579 KB inline stylesheet. Folding that into `js/app.js` would mean rewriting
two navigators into one; shipping it beside the site costs one link and keeps both apps honest.

**How it is wired in:** the masthead gains `Space ✳` (a plain `href="space/"`, because it is a
full page load), the footer gains `The Space Wing →` and a thirteenth-spacecraft count, the index
view gains a fourth teaser panel with a poster from `space/assets/spaceship.webp`, and
`js/core/i18n.js` gains the Arabic strings for all of it.

**Three changes were needed for subfolder hosting** — everything else is the delivered app:

1. `space/js/detail-viewer.js` and `space/js/globe-viewer.js` fetched models, textures and the
   Draco decoder from root-absolute URLs (`/models/…`, `/textures/…`, `/draco/`), which 404 from
   `/space/`. They are now relative, resolving against `<base href="./">`.
2. The original router pushed root-absolute page URLs (`/`, `/worlds`, `/game`, `/devices/<id>`).
   Under `/space/` those escape the app, 404 on reload, and `/` would land on *this* index. A
   small shim at the top of `space/index.html` maps each push onto the hash routes the router
   already parses (`#home`, `#worlds`, `#game`, `#mission`, `#devices/<id>`), so the address bar
   stays inside the wing and every page survives a reload.
3. The one hard-coded `href="/worlds"` became `href="#worlds"`.

A fixed **← Everyday Engineering** chip floats bottom-left inside the wing, so the site is never a dead end: the wing's own nav only walks its own eight pages. It sits at `z-index: 902`, clear of the wing's AI buttons (900/901), and outside `#nav` so it cannot disturb the wing's ink marker.

`space/README.md` is the delivery's own README — run notes, contents, and two known pre-existing
gaps it documents: `assets/mascot/*` and `assets/audio/manifest.json` were never deployed on the
original site and fail gracefully (craft preview hides, voice falls back to speech synthesis).

## Project map

```
index.html                 site shell, nav, reading progress bar
css/
  fonts.css                local @font-face declarations
  style.css                original design system (ink / orange / cream)
  upgrades.css             additive v2/v3 visual + interaction layer
js/
  app.js                   router, index / lecture / heritage / Lab views
  core/
    toolkit.js             shared 3D helpers (geometry, labels, flows, palette)
    scene.js               WebGL mount: camera, lights, picking, outlines, exploded diagram
    hud.js                 model HUD: tooltip, callout, views, tour, x-ray, separation scrubber, labels, PNG
    i18n.js                v3.2 Arabic / RTL dictionary, switch and live retranslation
    story.js               story mode controller (beats, quiz, autoplay, recap)
    progress.js            localStorage progress ledger
  models/
    index.js               id → model factory registry (lazy imports, 1–36 + 101–114 + 201–224)
    cad-detail.js         v3.6 reusable CAD-detail recipes + per-model rules
    lec-01.js, set1..6.js  36 procedural 3D models
    heritage-parts.js      shared heritage vocabulary + v3.1 procedural PBR textures
    heritage-a/b/c/d.js    14 heritage 3D models
    rob-parts.js           v3.7 shared robotics parts kit (actuators, sensors, instruments)
    rob-detail.js          v3.9 robotics visual/detail recipes (16, bbox-measured, 99 rules across 24 lectures)
    rob-a…f.js             24 robotics 3D models + simulators
  data/
    lectures-1..4.js       original lecture prose, quizzes and slider definitions
    heritage.js            14 heritage records + 103-row book/device catalog + sources
    robotics.js            24 robotics records + ROB_TOPICS domain tags + sources
    explosions.js         74 curated per-model disassembly plans (306 ordered steps)
assets/fonts/              DM Sans + Space Grotesk (woff2)
vendor/three.bundle.js     Three.js + OrbitControls
space/                     the Space Wing: engine + archive, its own document
  index.html               the whole wing (579 KB, styles and router inline)
  js/                      the engine (explore, viewer, globe, detail-viewer, dual-craft)
                           + Space Memory runtime (sm-v2, sm-journey, sm-worlds-data, sm-comic)
  models/                  13 glTF spacecraft        textures/  10 planetary maps
  draco/                   3 mesh decoders           assets/missions/  43 mission photos
  audio/                   9 narration clips         images/    15 comic pages
  css/ fonts/ webfonts/    self-hosted Tailwind, Font Awesome and 26 font faces
CHANGELOG.md               dated log of every update pass
docs/                      guidebooks, audits, sync manifests, galleries, QA captures
  guidebooks/              source reading for the course (guidebook, -2, -3)
  audits/                  one AUDIT-vX.Y.md per upgrade pass (v3.5 → v4.3)
  manifests/               vX.Y-sync-manifest.md — Drive IDs + MD5 ledger per pass
  references/              VISUAL-REFERENCES.md — the visual source dossier
  galleries/               self-contained before/after galleries (v3.5, v3.6, v4.3)
  qa/audit43.json          machine-readable fleet audit for the 82-capture run
  screenshots/v4.3/        82 QA captures (74 default + 8 exploded, 1280×900)
```

## Interaction cheat sheet

| Where | What |
| --- | --- |
| Any model | drag to orbit · scroll to zoom · click a part · double-click a part to fly in |
| Model HUD | `Iso / Front / Side / Top` views · `▶ Tour parts` · `X-ray` · `Explode` · `Labels` · `Pause` · `PNG` · `⤢` |
| Exploded view | `E` opens/closes · **Separation** slider scrubs 0–100% · `[` / `]` nudge ±10% · `,` / `.` move between removal steps · click the sheet heading for the current step's parts, then a part for its description · dashed leaders, anchor dots, ghost outlines, a centre axis and numbered balloons · `L` hides balloons and labels too |
| Model keyboard | `1–5` views · `X` x-ray · `E` explode · `[` / `]` separation · `,` / `.` disassembly steps · `L` labels · `P` pause · `T` tour · `S` save PNG · `F` fullscreen · `R` reset |
| Heritage sliders | `motion` runs the mechanism · `cutaway` opens it up · `Then → Now` crossfades in a modern descendant |
| Story mode | `← →` beats · `1–9` jump · `Home`/`End` · `Space` next · `P` autoplay · `F` camera follow · `N` narration · `Esc` close |
| Story tools | Follow part · Narrate · `1× / 1.5× / 2×` speed · Play/Pause · Explore · Close |
| Masthead | links mark the current page; below 900px the bar collapses into a menu button (`Esc` closes it) · `EN / ع` switch toggles Arabic RTL; the choice survives a reload |
| Heritage catalog | search all 103 rows; 14 link to a model, the rest are a visible backlog |
| The Lab | four featured models, all 36 loadable, plus a two-up comparison bench with linked cameras |

Progress (opened records, finished stories, best quiz scores) is stored in `localStorage` under `ee-progress-v2`; the language choice uses `ee-lang-v1`. Nothing leaves the browser. Heritage ids 101–114 are tracked separately so the 36-lecture counter stays accurate.

For a quick interactivity audit in the browser console, `window.EE_AUDIT()` returns each mounted model's live slider handlers, semantic part count, pickable-object count, explode factor, exploded-diagram geometry (item count, reach, camera fit, leader lines, anchor dots, opacity, camera distance, plan title, step count/index, ghost outlines, micro-detail count and removal axis) and label state. `window.EE_PART_DETAIL()` returns the real part inventory used to author the 50 disassembly plans. Every declared slider now has a handler on all 50 models.

## Heritage sources

- *1001 Inventions: Muslim Heritage in Our World*, Second Edition, Chief Editor Prof. Salim T. S. Al-Hassani, FSTC, 2007 — the 366-page scanned PDF supplied by the reader. Printed page numbers, not PDF indices, are cited in the app.
- Full text of the same edition via Internet Archive OCR (used because the PDF is image-only).
- [1001 Inventions – Full Website Archive](https://drive.google.com/drive/folders/1j4IO_xGhXFj7UlUDWNIvXiCx2wWkRqBh) — 372 site items and the seven chapter exhibition panels (`a1-*-eng-01.pdf`), indexed in `js/data/heritage.js`.

Models are interpretive teaching reconstructions, not measured replicas. The remaining book sections are listed in the app's catalog as a working backlog for later batches. See `docs/references/VISUAL-REFERENCES.md` for the v3.1 visual source dossier.

## Drive sync convention

The Google Drive folder is the canonical copy. Each update pass:
1. edits files here, tests them, and appends a dated section to `CHANGELOG.md`;
2. uploads changed/new files into the matching Drive subfolder (`css/`, `js/`, `js/core/`, `js/models/`, `js/data/`);
3. retires the superseded revisions of replaced files so the folder holds exactly one copy of each.

See `CHANGELOG.md` for the full history and the roadmap for the next passes.

## Repository layout

The site is the root folder; everything about the project is under `docs/`.

| Path | What it is |
| --- | --- |
| `index.html`, `css/`, `js/`, `assets/`, `vendor/` | The site. Static ES modules, local Three.js and fonts, no build. |
| `space/` | The Space Wing — the mission viewer and the archive as its own document, served at `/space/`. |
| `README.md` | This file — what the site is and how to use it. |
| `CHANGELOG.md` | Dated log of every upgrade pass, newest first. |
| `docs/guidebooks/` | Source reading the lectures were written from. |
| `docs/audits/` | One audit per pass, v3.5 → v4.3: what changed, what was left alone, the evidence. |
| `docs/manifests/` | Per-pass Drive ⇄ workspace ledger (file IDs + MD5). |
| `docs/references/` | `VISUAL-REFERENCES.md` — the visual source dossier. |
| `docs/galleries/` | Self-contained before/after galleries (v3.5, v3.6, v4.3). |
| `docs/qa/` | `audit43.json` — the 82-capture fleet audit as machine-readable data. |
| `docs/screenshots/v4.3/` | The 82 QA captures (74 default + 8 exploded). |

`docs/README.md` indexes all of it, and records how this repository was assembled from the Drive
folder — including which files in the v4.3 release zip were stale and had to be taken from the live
Drive tree instead, and where the historical `.zip` archives live.
