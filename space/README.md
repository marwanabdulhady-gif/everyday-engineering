# Space Wing — a mission viewer and a memory archive, one document

> **In this repository** this is the Space Wing of *Everyday Engineering*: served at
> `/space/` and linked from the site's masthead. Seven changes were made for that home,
> nothing else:
>
> 1. `js/detail-viewer.js` and `js/globe-viewer.js` loaded models, textures and the Draco
>    decoder from root-absolute URLs (`/models/`, `/textures/`, `/draco/`), which 404 from a
>    subfolder. They are now relative (`models/`, `textures/`, `draco/`), resolving against
>    `<base href="./">`.
> 2. The original router pushed root-absolute page URLs (`/`, `/worlds`, `/game`,
>    `/devices/<id>`). A small shim at the top of `<head>` maps those pushes onto the hash
>    routes the router already understands (`#home`, `#worlds`, `#game`, `#mission`,
>    `#devices/<id>`), so the URL stays inside `/space/` and survives a reload.
> 3. The one hard-coded `href="/worlds"` became `href="#worlds"`.
> 4. A fixed **← Everyday Engineering** chip (bottom-left) links back to the main site, because
>    this app's own nav only walks its own pages.
> 5. The header carries an **Everyday Engineering › Space Wing** crumb beside the mark, so the
>    wing says which site it belongs to instead of relying on the chip alone.
> 6. Below **860px** — the nav's own `max-width` — the eight-link strip collapses into a
>    **disclosure menu** with the same contract as the main site's masthead (see below).
> 7. The wing's head declares the site: per-route `document.title`, description, `theme-color`
>    and Open Graph tags, plus a skip link and `aria-current` on the active tab.
>
> Everything else is the delivered app, unmodified. The run/deploy notes below still apply —
> only the folder name differs (`space/` here, `merged/` in the delivery).

One seamless single-page app built around the wing's own three.js engine, with every part of
the Space Memory archive rebuilt inside it. Nothing was deleted from either original.

## Run it

It must be served over HTTP (ES modules + fetch), from the project root:

```bash
cd merged
python3 -m http.server 8000
# open http://localhost:8000
```

Deploying: any static host works (Vercel, Netlify, GitHub Pages). Upload the **contents**
of `merged/`, not the folder itself. `<base href="./">` means it also works from a subpath.

## Routes

| Hash | Page | Origin |
|---|---|---|
| `#home` (or `/`) | Hero — ship, Earth, astronaut | Engine |
| `#memory` | **Space Memory** hub — story, archive, quiz, comic doors | Archive |
| `#journey` | Launch → hardware separation narrative | Archive |
| `#memory-worlds` | Artifact map — 8 talking machines, discovery counter | Archive |
| `#worlds` | Explore by Worlds: six globes with live mission pins | Engine |
| `#game` | Jigsaw (easy) + spacecraft builder expedition (hard) | Engine |
| `#quiz` | 5-question mission check + AI help | Archive |
| `#comic` | Marv's comic — flip-book reader, 15 pages | Archive |
| `#atlas` | **Sky Atlas** — fifteen drawn plates, 28 chapters (v6.3, v6.4) | Archive |
| `#falak` | **الفلك الشرعي** — eight plates, computed prayer times and qibla (v6.4) | Archive |
| `#timeline` | **Deep Time** — a 3D timeline of the universe, 15 stations, six plates (v6.8) | Archive |
| `#mission` / `#devices/<id>` | 3D mission dossier (9 vehicles) | Engine |

The merged nav lists every page, in story order — the wing strip now reads `Atlas · Falak · Deep Time · Explore`.

## Worlds (v5.5)

*Explore by Worlds* used to hold three globes — the Moon, Mars and the asteroid belt — because
the archive's nine machines only ever reached three places. v5.4 added **Jupiter, Vesta and
Ceres**, so the atlas now runs from a gas giant nothing has landed on to the two rocks Dawn
circled for four years.

v5.4 drew Jupiter, Vesta and Ceres in the browser: bands and storm ovals generated from a table
of latitudes, craters scattered by a seeded random number. They looked like it. **v5.5 throws
all of that away** and wraps every world in the picture a mission actually took, with the relief
the mission actually measured worn as a normal map so the globe's own light catches the crater
walls. No planet surface is drawn any more: a world is a file. (The asteroid belt's no-WebGL
fallback still draws its two rocks as silhouettes — objects in a scene, not a world's surface.)

| World | On the globe | Map | Relief |
|---|---|---|---|
| The Moon | Eagle, Intrepid, Surveyor | `textures/moon-lro-color.jpg` — LRO albedo | `textures/moon-lro-elevation.jpg` (LOLA), the bundle's own |
| Mars | Viking, Sojourner, Spirit & Opportunity, Phoenix & InSight | `textures/mars-globe.jpg` — Viking/MOLA albedo | — |
| Asteroid belt | NEAR Shoemaker, Dawn | `textures/worlds/ceres.jpg` | `worlds/ceres-normal.png` |
| **Jupiter** | Pioneer 10, Voyager 1 & 2 — encounters, not landings | `textures/worlds/jupiter.jpg` — Cassini + Hubble OPAL | none: a gas giant has no ground to shade |
| **Vesta** | Dawn over Rheasilvia | `textures/worlds/vesta.jpg` — Dawn framing camera | `worlds/vesta-normal.png` |
| **Ceres** | Dawn over Occator | `textures/worlds/ceres.jpg` — Dawn albedo × DTM relief | `worlds/ceres-normal.png` |

The Moon and Mars are the two maps `js/globe-viewer.js` loads **by name**, so v5.5 replaces those
two files in place rather than adding a fifth patch to the bundle: the file the globe already asks
for is the file that got fixed. Everything else lives in `textures/worlds/`.

Three pieces make that work:

- **`js/planets-extra.js`** — the globe in `js/globe-viewer.js` is a bundle built around two
  spheres. Rather than unpick it, this module patches the class after it loads: one more sphere
  per world, copied from the Moon's geometry so every world is the same size on screen, wearing
  the JPEG in `textures/worlds/` and, where there is one, a normal map of the real terrain. A
  world shows a flat tint only for the frame before its photograph decodes. Because the new
  spheres are children of the same spinner, the globe's turn, its drag and the pin projection
  carry them with no further changes. The module announces itself with `wing:planets-ready`,
  and `js/explore.js` hands the worlds to **the globe already on the page** (`installWorlds()`)
  — it never builds a second one, because two WebGL contexts in a row is how a phone loses the
  first.
- **`js/explore.js`** — a world is a `WORLDS` entry (label and blurb) that the tab strip, the
  heading and the one-line blurb under it all read, plus one line in `MAP_FILES` naming its
  photograph; the flat canvas fallback loads that same JPEG, so both paths draw the same world.
  A machine can carry `visits`, so Dawn stands on Vesta and on Ceres, with the same mission page
  behind it and a different piece of ground under it. Machines that only passed by live in a
  separate `FLYBYS` list: their pins are amber, they open an encounter card instead of a mission
  page, and Jupiter's blurb says plainly that nothing has landed there.
- **`space/index.html`** — three more tabs with 12×12 pixel icons, the blurb line, the encounter
  card, per-world wave colours and a sound scene for each new world.

Adding a seventh world takes three things: a `WORLDS` entry, a `.world-tabs` button carrying
`data-w`, and a 2:1 map in `textures/worlds/` named in `MAP_FILES` in `js/explore.js` and in the
world table in `js/planets-extra.js`. No other code in the page checks the name of a world.

### Where the maps come from

Every map is a real mosaic, resampled to 2048×1024 (equirectangular, 2:1, north up, longitude
running 180°W → 180°E) and tone-matched to the brightness of the globe's key light. Nothing is
drawn by code. Two of the files are composites — Vesta blends two Dawn mosaics of the same
ground, Ceres multiplies Dawn's albedo by shaded relief from Dawn's own DTM — and every pixel in
both still comes from the mission. Credit is due, and this is where it is given:

| File | Body | Source and credit |
|---|---|---|
| `textures/moon-lro-color.jpg` | The Moon | NASA / GSFC / Arizona State University, **LRO** camera albedo via the **Celestia Content** project (`github.com/CelestiaProject/CelestiaContent`) |
| `textures/mars-globe.jpg` | Mars | NASA / JPL / USGS **MGS MOLA** and **Viking** mosaics, via Celestia Content |
| `worlds/jupiter.jpg` | Jupiter | **Cassini** (NASA/JPL/SSI) and **Hubble OPAL** imagery, composed by Askaniy Anpilogov, via Celestia Content — **CC BY-3.0** |
| `worlds/vesta.jpg`, `worlds/vesta-normal.png` | Vesta | NASA / JPL-Caltech / UCLA / MPS / DLR / IDA, **Dawn** framing camera, USGS Astrogeology; relief from the Dawn shape model (NASA 3D Resources) |
| `worlds/ceres.jpg`, `worlds/ceres-normal.png` | Ceres | NASA / JPL-Caltech / UCLA / MPS / DLR / IDA, **Dawn** framing camera and DTM, USGS Astrogeology (`Ceres_Dawn_FC_DLR_global_20ppd`) |

Celestia Content is distributed under **GPL-2.0-or-later**; the planetary imagery inside it is
public-domain NASA/USGS data and the Jupiter map is **CC BY-3.0**, credited above. The USGS
Dawn mosaics ask to be cited: Roatsch, T., Kersten, E., Matz, K.-D., Preusker, F., Scholten,
F., Elgner, S., Schroeder, S.E., Jaumann, R., Raymond, C.A., Russell, C.T., *Dawn FC2 Derived
Vesta Global Mosaics V1.0*, NASA PDS, 2015. Occator's bright salt in `ceres.jpg` sits at 19.8°N,
120.7°W, exactly where Dawn photographed it.

## Sky Atlas (v6.3, extended v6.4)

The page that answers "what am I actually looking at?". **Fifteen** plates, each a small canvas
drawn in code — no images, no CDN — behind one paragraph of prose that says why the plate matters.

| Plate | What it draws | The chapter it comes from |
|---|---|---|
| 01 Orion | eight stars at their real relative magnitudes, the belt, the sword, the nebula | naming stars and constellations |
| 02 Magnitude | nine objects from the Sun (−26.7) to the Hubble limit (31), bars in proportion | apparent vs. absolute magnitude |
| 03 Dark adaptation | the 0–30 minute curve, the 10 and 20 minute marks, the white-light reset | observing with the naked eye |
| 04 Glass | a 7° field against a 1° field, and the `7×50` decode | binoculars before telescopes |
| 05 Distance | six stops from 8 light-minutes to 7,500 light-years, with a travelling photon | the light-year, and Eta Carinae |
| 06 Lensing | one quasar, four bent roads, a dashed Einstein ring | gravity and the several images |
| 07 The Moon | the eight phases, terminator computed from the phase angle | the Earth–Moon pair |
| 08 H–R diagram | temperature against luminosity, the main sequence, seven named stars | the H–R chapter |
| 09 Black hole | the shadow, the photon ring, the accretion disk in perspective | black holes |
| 10 Comets and meteors | the radiant as perspective, a shower as the Earth crossing a debris stream | meteors and comets |
| 11 The Sun | the core's fusion rate, the photon's 100,000-year walk out, the surface we actually see | the Sun's energy and fate |
| 12 The planets | every planet and the Sun on one axis, because a diagram that is not to scale is a lie | comparative planetology |
| 13 Galaxies | Hubble's three shapes and the hundred billion stars in each | galaxies and cosmology |
| 14 The life of a star | mass against ending, on one track: dwarf, neutron star, black hole | star birth and death |
| 15 Exoplanets | the transit dip: you never see the planet, you watch the star blink | exoplanets |

Rules the plates keep: no Arabic inside a canvas (canvas cannot shape it — the Arabic names for
the Orion stars live in the HTML chips and light the matching star in the plate), no
`letter-spacing` (it does not exist in canvas, so tracking is applied letter by letter), the
page palette is read from CSS on mount, and under `prefers-reduced-motion` the animation loop
never starts — every plate draws one still frame. `#atlas` redraws on `hashchange` and on
resize, and exposes `window.__WING_ATLAS_REDRAW__()` for tests.

Adding a plate: one `<figure class="atlas-plate">` with a `canvas[data-plate="name"]` and an
`aria-label`, one entry in the `PLATES` map in `js/atlas.js`, one function that draws into the
box it is handed (width, height and time). The grid is two-up above 820px and one-up below;
`.is-wide` spans both columns, for the three plates that need the width (`lightyear`, `lens`,
`planets`).

## الفلك الشرعي — the falak page (v6.4)

`#falak` sits between the atlas and Explore because it is the same sky, asked a different
question: not *what is that* but *when is it*. It is built from four Arabic courses — خانجي's
eight lectures in *الفلك الشرعي*, الطائي's thirty-four in general astronomy (lecture 27 is the
science of calendars), and شيخ العمود's four on the sky — and it explains rather than lists.

**Nothing on the page is a stored number.** `js/falak.js` implements the chain — Julian day →
declination and equation of time → hour angle → altitude → the angle the sun has to reach — and
every plate draws what the formulas produce. Change the city and the maths moves; there is no
row of times to load. The conventions are printed, not hidden, because the authorities differ:
Umm al-Qura 18.5° / 90 min (120 in Ramadan), MWL 18/17, Egyptian 19.5/17.5, Karachi 18/18,
ISNA 15/15, and Asr at 1× or 2× shadow. The page computes both Asr columns.

That power comes with a duty, and the page states it three times — in the readout, under the
table and in the footer: **these are computed numbers, not a calendar and not a ruling.** Follow
your local authority.

| Plate | `data-falak` | What it draws |
|---|---|---|
| 01 خط الزوال | `meridian` | the noon altitude, the meridian, the shadow at 11:00 / 12:00 / 13:00 |
| 02 أوقات الصلاة | `prayers` | the whole day on one horizon line: six marks, the −18° band, the Asr shadow triangle |
| 03 الشفق | `twilight` | a cross-section of the sky and the −6 / −12 / −18° depths the schools read differently |
| 04 القبلة | `qibla` | an azimuthal map on the Kaaba, 4 000 and 8 000 km rings, six cities by true bearing |
| 05 الاستهلال | `hilal` | elongation against altitude: Danjon, the ICOP minima, naked eye vs binoculars |
| 06 الشهر | `month` | 354 daily ticks in a ring, twelve boundaries, the 11-day annual drift |
| 07 منازل القمر | `mansions` | the ecliptic cut into 28 houses of 12°51′, the moon one a night |
| 08 ميل الشمس | `season` | the sun's declination over the year, and the prayer times riding it |

The table above the plates is live: six city buttons (`aria-pressed`), a seven-row table with
both Asr columns, and a readout of qibla bearing, distance to the Kaaba, declination and the
current sun altitude. `window.WingFalak` exposes `cities`, `times`, `qibla`, `distance`, `sun`,
`clock` and `setCity()` for the test suite.

Verified against published values rather than asserted: Makkah 21 June 2024 gives `05:39 12:25
19:06` against Umm al-Qura's `05:40 12:25 19:06`, and the qibla bearings were re-implemented
independently in Python and agree to 0.01°. The suite asserts the Makkah five, all six bearings,
the Jeddah–Kaaba distance, the ordering of the six times in every city, and the sunrise/sunset
symmetry about noon.

The plate height rule matters here: `prayers` uses `.atlas-canvas-xltall` (320 px desktop, 300
mobile) because six labelled marks on an arc do not fit in 240 px. `render.mjs` reads the real
height from the modifier class — it used to hard-code 640×250 and squashed every tall plate.

## Deep Time — the 3D timeline (v6.5, deepened through v6.10)

`#timeline` is the wing's only 3D page. Fifteen stations from the Planck time to now, in a corridor
that recedes in perspective; drag to orbit, scroll to fly, click a ring, or use the scrubber and the
fifteen buttons. The panel below carries the date, the Arabic name, a paragraph, the temperature
then, one fact, and — the rule borrowed from `Nayruuu/my-universe`, tightened in v6.6 — **how the
date is known**, in one of four words with a legend under the panel: *measured · calculated ·
simulated · illustrative*.

**Colour is data.** Every station carries a numeric `tempK` (10³² K at the Planck epoch → 2.7255 K
today) and every ring is tinted from it through a warped log ramp — white at the furnace, ember red at
recombination's 3,000 K, cold blue for everything since. The key is printed on the plate, and the
upper-right corner counts the age at the playhead continuously (`timeAt`, interpolated in log time)
instead of snapping between stations.

**Plate 07 is a simulation, not a picture of one.** A two-dimensional Zel'dovich approximation,
computed at mount: `380 × 146 = 55,480` particles in a 240 Mpc box, displaced by the gradient of a seed
`424242` sum of 32 plane waves (wavelengths 12–102 cells), moved along straight lines by one growth
factor. The particle positions *are* the physics — the plate scatters them additively, so a bright node
is a place where particles actually piled up. Growth, redshift, δ rms, peak overdensity and void
fraction are measured from a 95 × 60 bilinear-splat density grid built in the same pass; the field is
scaled to 3.4 cells of rms displacement so the first caustic lands at growth ≈ 1, and past it the plate
says in orange that the model has nothing more to say. Slider `#timeline-growth` (0.02–1.6, default
today), `[data-web=play]` sweeps it over 11 s, `[data-web=reset]` returns to the start; reduced motion
disables the sweep. `WingTimeline.web` exposes `build · growth · setGrowth · stats · field · sim` so the
harness can assert mass conservation (the painted field sums to 55,480), determinism, containment and
monotonicity.

**It is not one ruler, and the page says so.** A linear timeline makes the first 99.99 % invisible;
a single log axis puts ten of the fifteen stations inside its last 4 %. So there are seven plates:
the corridor (three labelled segments, each with its own scale), the **true ruler** (60.6 decades to
scale, with the bracket over the crowded 4 % and a linear bar underneath where five stations vanish
inside 4 px), the **cosmic calendar** (13.8 Gyr as one year, one second = 437 years, everything
anyone ever wrote in the last thirty seconds of 31 December), and — added in v6.6 — **the light path**:
one integration over ΛCDM gives, for four emitters, where the light set out, how long it has been
travelling and where the source is now (the CMB: out from 41 Mly, 13.79 Gyr of travel, 45.2 Gly away,
receding at 3.1 c), plus Andromeda as the control that is not receding at all. Then **spacetime, three
ways** (the same light cone in proper distance, comoving distance and conformal time — the teardrop, the
standing galaxies, and the 45° line), **the axis itself** (all fifteen stations in four evidence lanes,
zoomable), and **the web, simulated** (plate 07, below).

The 3D is a **look-at camera into a 2D canvas**, not WebGL: the same frame can be rendered and
inspected outside a browser through `.tmp/shot/render.mjs`, which is how every plate was checked.
No new dependency, and it degrades to a still image rather than a black rectangle.

```
space/js/timeline.js
  STATIONS      15 × { id, name, ar, date, short, t (seconds), u (corridor), seg,
                       known, z, tempK, temp, text, fact }
  logPos(t)     the honest axis: (log10 t + 43) / 60.64      → plate 02
  calendarDay(t)  t / 13.8 Gyr × 365                          → plate 03
  fraction(t)   share of cosmic time elapsed                  → the panel
  heat(k)       log K → RGB on a warped ramp                  → the rings
  timeAt(u)     log-time interpolation between stations       → the live readout
  comovingGly(z), ageAtZ(z)  the ΛCDM integrals               → plate 04
  COSMO        3,001-row table of t(a), η(a), χ(a), horizons   → plate 05
  axis         {lo, hi} window in log₁₀ s, plus the tick step  → plate 06
  fly          where the camera has got to, while state.u jumps → plate 01
  SPACETIME    { mode: 'proper' | 'comoving' | 'conformal' }
  hashStation() #timeline/<station> is a shareable address
  window.WingTimeline { stations, segments, state, select, scrub, play, logPos,
                        calendarDay, fraction, nearest, T_NOW, LOG_MIN, LOG_MAX,
                        light, comovingGly, ageAtZ, heat, heatU, timeAt, ageText }
```

`#timeline/stars` opens the page at the first stars; selecting a station writes the address back with
`history.replaceState`, so a reader can share a moment without stacking up history entries.

`render.mjs` pins `window.__TIMELINE_STATE__` (camera `u`, `yaw`, `pitch`, selection) so a frame is
reproducible; `.tmp/shot/timelinecheck.mjs` mounts the real page in `jsdom` and clicks it.

## Site chrome (v5.3)

Everything in this section is injected at the end of `<body>`, in one `<style>` and one
`<script id="ee-wing-nav">`; delete that block and the app is the v5.0 build again.

- **Mobile menu.** Below 860px the strip becomes a button + panel: 42px bar-to-X icon,
  `aria-expanded` / `aria-controls`, a label that flips between *Open the sections menu* and
  *Close the sections menu*, Escape closing it with focus returned to the button, any link press
  closing it, and an automatic reset when the viewport crosses back above 860px. The panel is
  anchored to the header, which is pinned open while the menu is up (the wing normally slides
  its header away on scroll).
- **Graceful degradation.** The CSS is gated on `body[data-ee-nav]`, which the script sets, and
  the button ships with `hidden`. If the script never runs, the original strip is still there.
- **The main site, inside the menu.** A second group at the foot of the panel links to the main
  site and its four collections (`../`, `../#/lectures`, `../#/heritage`, `../#/robotics`,
  `../#/lab`). It is hidden above 860px, where the strip and the ← chip already do that job.
- **Current page.** The active tab is marked visually by a sliding highlight and, now, for
  assistive tech too: `aria-current="page"` is mirrored from the routers' own `.on` class by a
  `MutationObserver`, because three separate routers (the engine's, Space Memory's, and bare
  `pushState` calls) all signal "the page changed" by toggling that class and nothing else.
- **Titles.** `Space Memory — Space Wing · Everyday Engineering`, `Quiz — …`,
  `Spacecraft — Space Wing · Everyday Engineering` for `#devices/<id>`, and
  `Space Wing · Everyday Engineering` for the hero.
- **Skip link** to `#ee-main` (the `<main>` now carries `tabindex="-1"`), so a keyboard user can
  bypass the header — the main site has had one since v5.1.

## What changed vs. the originals

Kept **everything**; changed only what a single document required:

- **Routing** — both apps had their own navigators. The engine's hash/path router is now the
  only one; the five Space Memory pages are `<section class="page">` blocks it can show.
  Space Memory's page transitions became the engine's camera-fly transition.
- **Chrome** — one header. Space Memory's per-page header, mobile menu and progress bar
  were dropped (the engine's header replaces them); its discovery counter lives on the
  Memory and Artifacts pages, and its AI assistant is now a floating button on every page.
- **Namespace** — only three class names actually collided (`stage`, `tag`, `soon`); those
  Space Memory copies are prefixed `sm-`. Its `space-canvas` became `sm-canvas`.
- **Assets** — Google Fonts (26 faces) and Font Awesome are self-hosted, and Tailwind is
  precompiled, so the site has **no external dependencies** and works offline.
  Tailwind's preflight is wrapped in `@layer base{}` so it cannot restyle the engine's markup.
- **Paths** — `<base href="/">` → `./`; `/models/`, `/draco/`, `/textures/` in the two
  bundled viewer files are now relative. Keep `models/ draco/ textures/` beside `index.html`.

Nothing from either site's content, copy, audio, models or images was removed.

## Contents

```
index.html          the whole app (engine + archive, one document)
js/                the engine (explore, viewer, globe, globe-viewer, detail-viewer,
                   dual-craft) + Space Memory runtime (sm-v2, sm-journey, sm-worlds-data, sm-comic)
models/            13 glTF spacecraft          textures/  planetary maps and DEMs
                                               textures/worlds/  the six globe maps + relief
draco/             3 mesh decoders             assets/missions/  43 mission photos
audio/             9 narration clips           images/    15 comic pages
css/               fonts.css, tailwind.css, fa.css
fonts/ webfonts/   26 + 8 self-hosted font files
```

## Known pre-existing behavior (not introduced by the merge)

- Loading `/devices/<id>` **directly** shows a blank page — this happens on the original
  deployment too, because `<base href>` plus a subpath stops the module scripts.
  Navigating there from the app (globe pin or nav) works correctly. `#mission` also works.
- `assets/mascot/mascot-*.png` (used by the hard game's craft preview) and
  `assets/audio/manifest.json` (mission voice-over) were never deployed on the original
  site; both fail gracefully — the craft preview hides, and voice falls back to the
  browser's speech synthesis.
