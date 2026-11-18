# SOLVIX + Space Memory — Merged

> **In this repository** this is the Space Wing of *Everyday Engineering*: served at
> `/space/` and linked from the site's masthead. Three changes were made for that home,
> nothing else:
>
> 1. `js/detail-viewer.js` and `js/globe-viewer.js` loaded models, textures and the Draco
>    decoder from root-absolute URLs (`/models/`, `/textures/`, `/draco/`), which 404 from a
>    subfolder. They are now relative (`models/`, `textures/`, `draco/`), resolving against
>    `<base href="./">`.
> 2. SOLVIX's router pushed root-absolute page URLs (`/`, `/worlds`, `/game`,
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

One seamless single-page app built around SOLVIX's three.js engine, with every part of
Space Memory rebuilt inside it. Nothing was deleted from either original.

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
| `#home` (or `/`) | SOLVIX hero — ship, Earth, astronaut | SOLVIX |
| `#memory` | **Space Memory** hub — story, archive, quiz, comic doors | Space Memory |
| `#journey` | Launch → hardware separation narrative | Space Memory |
| `#memory-worlds` | Artifact map — 8 talking machines, discovery counter | Space Memory |
| `#worlds` | Explore by Worlds: six globes with live mission pins | SOLVIX |
| `#game` | Jigsaw (easy) + spacecraft builder expedition (hard) | SOLVIX |
| `#quiz` | 5-question mission check + AI help | Space Memory |
| `#comic` | Marv's comic — flip-book reader, 15 pages | Space Memory |
| `#mission` / `#devices/<id>` | 3D mission dossier (9 vehicles) | SOLVIX |

The merged nav lists all eight, in story order.

## Worlds (v5.4)

*Explore by Worlds* used to hold three globes — the Moon, Mars and the asteroid belt — because
the archive's nine machines only ever reached three places. v5.4 adds **Jupiter, Vesta and
Ceres**, so the atlas now runs from a gas giant nothing has landed on to the two rocks Dawn
circled for four years.

| World | On the globe | Where its map comes from |
|---|---|---|
| The Moon | Eagle, Intrepid, Surveyor | `assets/moon-globe.jpg` (+ the elevation bump) |
| Mars | Viking, Sojourner, Spirit & Opportunity, Phoenix & InSight | `assets/mars-globe.jpg` |
| Asteroid belt | NEAR Shoemaker, Dawn | `textures/ceres-color.jpg` |
| **Jupiter** | Pioneer 10, Voyager 1 & 2 — encounters, not landings | painted in the browser |
| **Vesta** | Dawn over Rheasilvia | painted in the browser |
| **Ceres** | Dawn over Occator | `textures/ceres-color.jpg`, painted map until the photograph loads |

Three pieces make that work:

- **`js/planets-extra.js`** — the globe in `js/globe-viewer.js` is a bundle built around two
  spheres. Rather than unpick it, this module patches the class after it loads: one more sphere
  per world, copied from the Moon's geometry so every world is the same size on screen, carrying
  a map it paints into a canvas in the same equirectangular layout NASA's photographs use.
  Because the new spheres are children of the same spinner, the globe's turn, its drag and the
  pin projection carry them with no further changes. Ceres swaps its painted map for Dawn's
  photograph as soon as the image arrives. The module announces itself with
  `solvix:planets-ready`, and `js/explore.js` hands the worlds to **the globe already on the
  page** (`installWorlds()`) — it never builds a second one, because two WebGL contexts in a row
  is how a phone loses the first.
- **`js/explore.js`** — a world is a `WORLDS` entry (label and blurb) that the tab strip, the
  heading and the new one-line blurb under it all read. A machine can carry `visits`, so Dawn
  stands on Vesta and on Ceres, with the same mission page behind it and a different piece of
  ground under it. Machines that only passed by live in a separate `FLYBYS` list: their pins are
  amber, they open an encounter card instead of a mission page, and Jupiter's blurb says plainly
  that nothing has landed there.
- **`space/index.html`** — three more tabs with 12×12 pixel icons, the blurb line, the encounter
  card, per-world wave colours and a sound scene for each new world.

Adding a seventh world takes three things: a `WORLDS` entry, a `.world-tabs` button carrying
`data-w`, and either a `PLANETS` entry in `js/planets-extra.js` (a `paint(w, h)` function that
returns a 2:1 canvas) or a line in `MAP_FILES` in `js/explore.js` if there is a photograph. No
other code in the page checks the name of a world.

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
  `MutationObserver`, because three separate routers (SOLVIX's, Space Memory's, and bare
  `pushState` calls) all signal "the page changed" by toggling that class and nothing else.
- **Titles.** `Space Memory — Space Wing · Everyday Engineering`, `Quiz — …`,
  `Spacecraft — Space Wing · Everyday Engineering` for `#devices/<id>`, and
  `Space Wing · Everyday Engineering` for the hero.
- **Skip link** to `#ee-main` (the `<main>` now carries `tabindex="-1"`), so a keyboard user can
  bypass the header — the main site has had one since v5.1.

## What changed vs. the originals

Kept **everything**; changed only what a single document required:

- **Routing** — both apps had their own navigators. SOLVIX's hash/path router is now the
  only one; the five Space Memory pages are `<section class="page">` blocks it can show.
  Space Memory's page transitions became SOLVIX's camera-fly transition.
- **Chrome** — one header. Space Memory's per-page header, mobile menu and progress bar
  were dropped (SOLVIX's header replaces them); its discovery counter lives on the
  Memory and Artifacts pages, and its AI assistant is now a floating button on every page.
- **Namespace** — only three class names actually collided (`stage`, `tag`, `soon`); those
  Space Memory copies are prefixed `sm-`. Its `space-canvas` became `sm-canvas`.
- **Assets** — Google Fonts (26 faces) and Font Awesome are self-hosted, and Tailwind is
  precompiled, so the site has **no external dependencies** and works offline.
  Tailwind's preflight is wrapped in `@layer base{}` so it cannot restyle SOLVIX's markup.
- **Paths** — `<base href="/">` → `./`; `/models/`, `/draco/`, `/textures/` in the two
  bundled viewer files are now relative. Keep `models/ draco/ textures/` beside `index.html`.

Nothing from either site's content, copy, audio, models or images was removed.

## Contents

```
index.html          the whole app (SOLVIX + Space Memory, one document)
js/                SOLVIX engine (explore, viewer, globe, globe-viewer, detail-viewer,
                   dual-craft) + Space Memory runtime (sm-v2, sm-journey, sm-worlds-data, sm-comic)
models/            13 glTF spacecraft          textures/  10 planetary maps
draco/             3 mesh decoders             assets/missions/  43 mission photos
audio/             9 narration clips           images/    15 comic pages
css/               fonts.css, tailwind.css, fa.css
fonts/ webfonts/   26 + 8 self-hosted font files
```

## Backups

The untouched originals are preserved in:

- `../backups/Space-Memory-original/`
- `../backups/solvix-original/`
- `../backups-original-sites.zip` (both, archived)

## Known pre-existing behavior (not introduced by the merge)

- Loading `/devices/<id>` **directly** shows a blank page — this happens on the original
  SOLVIX deployment too, because `<base href>` plus a subpath stops the module scripts.
  Navigating there from the app (globe pin or nav) works correctly. `#mission` also works.
- `assets/mascot/mascot-*.png` (used by the hard game's craft preview) and
  `assets/audio/manifest.json` (mission voice-over) were never deployed on the original
  site; both fail gracefully — the craft preview hides, and voice falls back to the
  browser's speech synthesis.
