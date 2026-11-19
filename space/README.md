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
| `#atlas` | **Sky Atlas** — nine drawn plates, 28 chapters (v6.3) | Archive |
| `#mission` / `#devices/<id>` | 3D mission dossier (9 vehicles) | Engine |

The merged nav lists all nine, in story order.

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

## Sky Atlas (v6.3)

The page that answers "what am I actually looking at?". Nine plates, each a small canvas drawn
in code — no images, no CDN — behind one paragraph of prose that says why the plate matters.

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

Rules the plates keep: no Arabic inside a canvas (canvas cannot shape it — the Arabic names for
the Orion stars live in the HTML chips and light the matching star in the plate), no
`letter-spacing` (it does not exist in canvas, so tracking is applied letter by letter), the
page palette is read from CSS on mount, and under `prefers-reduced-motion` the animation loop
never starts — every plate draws one still frame. `#atlas` redraws on `hashchange` and on
resize, and exposes `window.__WING_ATLAS_REDRAW__()` for tests.

Adding a plate: one `<figure class="atlas-plate">` with a `canvas[data-plate="name"]` and an
`aria-label`, one entry in the `PLATES` map in `js/atlas.js`, one function that draws into the
box it is handed (width, height and time). The grid is two-up above 820px and one-up below;
`.is-wide` spans both columns, for the two plates that need the width.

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
