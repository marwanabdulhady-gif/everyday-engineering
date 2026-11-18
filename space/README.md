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
| `#worlds` | 3D globes with live mission pins | SOLVIX |
| `#game` | Jigsaw (easy) + spacecraft builder expedition (hard) | SOLVIX |
| `#quiz` | 5-question mission check + AI help | Space Memory |
| `#comic` | Marv's comic — flip-book reader, 15 pages | Space Memory |
| `#mission` / `#devices/<id>` | 3D mission dossier (9 vehicles) | SOLVIX |

The merged nav lists all eight, in story order.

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
