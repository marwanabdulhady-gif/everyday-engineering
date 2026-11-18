# Docs — Everyday Engineering

Everything that is *about* the project rather than *part of* the site lives here. The site itself
(`index.html`, `css/`, `js/`, `assets/`, `vendor/`) stays at the repository root so it can be served
straight from the folder with no build step.

```
docs/
├── guidebooks/     source reading for the course (the book material the lectures were written from)
├── audits/         one AUDIT-vX.Y.md per upgrade pass, v3.5 → v4.3
├── manifests/      vX.Y-sync-manifest.md — the Drive ⇄ workspace ledger for each pass (IDs + MD5)
├── references/     VISUAL-REFERENCES.md — the visual source dossier behind the models
├── galleries/      self-contained before/after HTML galleries (v3.5, v3.6, v4.3)
├── qa/             audit43.json — machine-readable fleet audit for the 82-capture run
└── screenshots/    v4.3/ — 82 QA captures (74 default + 8 exploded, 1280×900)
```

## Audits

Each pass of work ends with an audit that records what changed, what was deliberately left alone,
the evidence, and the QA results. Read them in order to follow the project's history.

| Audit | Pass | Date |
| --- | --- | --- |
| [`AUDIT-v3.5.md`](audits/AUDIT-v3.5.md) | Exploded-view fidelity | 2026-11-16 |
| [`AUDIT-v3.6-geometry.md`](audits/AUDIT-v3.6-geometry.md) | Research-led model sophistication (CAD-detail layer) | 2026-11-16 |
| [`AUDIT-v3.7-robotics.md`](audits/AUDIT-v3.7-robotics.md) | Robotics Collection build (24 lectures) | 2026-11-16 |
| [`AUDIT-v3.8-robotics-detail.md`](audits/AUDIT-v3.8-robotics-detail.md) | Robotics detail layer + six simulators | 2026-11-16 |
| [`AUDIT-v3.9-robotics-sims.md`](audits/AUDIT-v3.9-robotics-sims.md) | Second simulation pass & 3D polish | 2026-11-16 |
| [`AUDIT-v4.0-explosions.md`](audits/AUDIT-v4.0-explosions.md) | Robotics disassembly plans rebuilt, live read-outs | 2026-11-16 |
| [`AUDIT-v4.1-heritage-rectangles.md`](audits/AUDIT-v4.1-heritage-rectangles.md) | Heritage rectangle artifacts removed | 2026-11-17 |
| [`AUDIT-v4.2-visual-fleet.md`](audits/AUDIT-v4.2-visual-fleet.md) | Full-fleet visual audit (74 models × 2 states) | 2026-11-17 |
| [`AUDIT-v4.3-rendering.md`](audits/AUDIT-v4.3-rendering.md) | Fleet rendering & quality upgrade | 2026-11-17 |

## Sync manifests

`vX.Y-sync-manifest.md` is the ledger written at the end of each pass: which files were uploaded,
which revisions were retired (trashed), which were retained, and the MD5 each upload was verified
against. Useful when you need to know *which* copy of a file a given Drive ID holds.

## Galleries

The three `*.html` files in `galleries/` are self-contained — every screenshot is inlined as a data
URI, so they open straight from disk with no server and no assets folder:

- `v35-before-after.html` — the teardown pass, before/after.
- `v36-before-after.html` — the CAD-detail pass, 43 comparisons plus isolated new parts.
- `v43-quality-gallery.html` — 15 before/after pairs against v4.2.
- `v52-rectangles-before-after.png` — the five retired shell recipes: lecture 23 (Earth behind
  eight plates) and lecture 32 (a slab over the truss deck), each before and after v5.2. These
  frames come from the offscreen software renderer, not the WebGL site, so the shading is
  flatter than the app's — the geometry is what is being compared.

## QA captures

`screenshots/v4.3/` holds the 82 captures behind `AUDIT-v4.3-rendering.md` (`lec-*.png`,
`her-*.png`, `rob-*.png`, `expl-*.png`), and `qa/audit43.json` is the same run as data: for each
model, part count, pickable count, page errors, and whether the mount and the explode scrub passed.

## Provenance note (how this repo was assembled)

This repository was seeded from the project's Google Drive folder on 2026-11-17. Two sources were
available and they did not agree in every file:

1. `project-v4.3-complete.zip` — the packaged v4.3 release: docs, galleries, `css/`, `assets/`,
   `vendor/`, and the 36 core model files.
2. The **live Drive tree** (`css/`, `js/`, `assets/`, `vendor/` folders) — the files as each pass
   uploaded them.

For the seven files below the live tree is newer and was used; the zip had frozen earlier copies
(its `js/models/index.js` predates the v3.8 robotics detail layer, so its robotics files could not
have been the v4.3 source):

| File | Repo copy | Zip copy was |
| --- | --- | --- |
| `js/models/cad-detail.js` | v5.2 (five shell recipes retired: ribs, laminae, hopper ribs, section boxes, gusset plates; heritage rules 101–114 corrected in v4.1/v4.2) | v3.6 rule set |
| `js/models/index.js` | wraps robotics factories with `enhanceRobot` | pre-v3.8 registry |
| `js/models/rob-detail.js` | v3.9 detail layer — **missing from the zip entirely** | absent |
| `js/models/rob-a.js` … `rob-f.js` | v4.0 (cycle counters, TCP speed, allocation-free frustum) | v3.8-era |
| `js/data/explosions.js` | v4.0 plans (131 steps for the robotics set) | v4.0-preview |
| `js/core/i18n.js` | v4.0 dictionary (+83 robotics step translations) | smaller |

`index.html` came from the zip: the copy served out of Drive had a Cloudflare Rocket Loader script
injected into it, which does not belong in the repository.

All modules were then checked: 55 relative ES-module imports, 0 missing, 0 syntax errors.

### Where the heavy binaries live

Git holds source, docs, the galleries and the current QA captures — not every historical archive.
These remain in the Drive folder of record, which is canonical:

| Artifact | Drive ID |
| --- | --- |
| `solvix-space-memory-merged.zip` (the Space Wing source) | `163lGsd929i3eX0HrENs3zKvl7Nawa_on` |
| `backups-original-sites.zip` (49 MB, the two untouched originals) | `1k8eBTYXKyLMzWLg132uud5Me6H_SJbx7` |
| `project-v4.3-complete.zip` | `1clI06LD17aSthrfvH1TFsqbSGY0ybyQ4` |
| `shots-v43.zip` (82 PNG + gallery + audit) | `1BzVHR-yyZGL1owxS9DLUPLOVNM6oKkRD` |
| `project-v4.2-complete.zip` | `1BncyvwgcReurzJl8mfYM2J8EmQiUyd0v` |
| `project-v4.1-complete.zip` | `14hx2SHpK9mO2yWxKrS-Pd5vQmCcOk_hp` |
| `project-v4.0-complete.zip` | `1bYnBNC3ye98lxIxygOU_wKMnOfO7xa4B` |
| `project-v3.9-complete.zip` | `15m1AoEHcX73C6eSHHV3WCjkQKXm0q2pq` |
| `project-v3.8-complete.zip` | `1P1PtibkVrfNy8oSAozkM6ATAD3_bEf7b` |
| `project-v3.7-complete.zip` | `1zBtZXVoptYQ5Q6P1XZ4q42SvOVf56-Ja` |
| `project-v3.6-complete.zip` | `1aMxtdn1YaaLUJdWKI5Y9262g61eu_jVa` |
| `shots-v35.zip` … `shots-v42.zip` | `12nujX8JDzqfXuMQ2w7bIZHpRRU4DfKPt`, `1G8YBsEtWrpKA5Xh5GxR0r-wNSavTM8DH`, `1RgDuOFhJKQEV4CMScAqVPm-o9iq--kGc`, `1Odi5rygIwpaeXsWpKkdO6OyheFNBHFY-`, `1y0TBrtsUh3DxSC2sJQ07qEoimVu3lh9o`, `10ZUYwYSNLV_wmHOuicbuFLrnNC4yrS3p`, `1pzR-5ojvqqhFTLUG-I4aI2WopD3ennYm`, `1zDAjYXXGJ0RbNmpLQDKG9rG8-mVSIqhm` |

CHANGELOG entries may reference `shots-v36/`, `shots-v43.zip` or `SYNC-PENDING.md` — those are the
original pass-time filenames; the same evidence is either under `screenshots/`, in `galleries/`, or
in the Drive archives listed above.

## The Space Wing (`space/`, added v5.0)

`space/` is not documentation — it is a second app, so it lives at the repository root next to the
site rather than in this folder:

- **Source:** Drive folder [SOLVIX-SpaceMemory-MERGED](https://drive.google.com/drive/u/6/folders/1rAak0ulYb2_QU5-LAecgENk_reI7t-1E),
  `solvix-space-memory-merged.zip` (`163lGsd929i3eX0HrENs3zKvl7Nawa_on`, 28 MB), extracted whole —
  147 files, 30 MB.
- **What it is:** the SOLVIX mission viewer and the Space Memory archive merged into one
  document — 13 glTF spacecraft, 10 planetary maps, 43 mission photos, 9 narration clips,
  15 comic pages, self-hosted fonts and Tailwind, no external dependencies.
- **Its own README:** [`../space/README.md`](../space/README.md) — run notes, routes, contents, and
  the provenance note the delivery shipped with.
- **Changes for subfolder hosting (three, all documented at the top of
  `space/index.html` and in the CHANGELOG's v5.0 entry):** root-absolute model/texture/Draco URLs
  made relative; the router's root-absolute `pushState` URLs mapped onto the hash routes it already
  parses, so the wing never leaves `/space/` in the address bar; one hard-coded
  `href="/worlds"` → `#worlds`.
- **Site chrome (v5.3):** one `<style>` + one `<script id="ee-wing-nav">` at the end of `<body>`
  add the Everyday Engineering crumb, the sub-860px disclosure menu (same contract as the site
  masthead), the main site's four collections inside that menu, `aria-current`, per-route titles,
  a skip link and head metadata. The delivered app's own code is untouched, the CSS is gated on
  `body[data-ee-nav]` so a script failure leaves the original strip in place, and deleting the
  block restores v5.2 exactly. Details: `space/README.md` § *Site chrome*.
- **Worlds (v5.4):** `space/js/planets-extra.js` (one ES module) adds Jupiter, Vesta and Ceres
  to the globe by patching the bundle's class after it loads — a sphere per world copied from
  the Moon's geometry, a map painted in the browser in the same equirectangular layout as the
  NASA photographs, a starting turn and a halo colour each. `js/explore.js` gains the three
  `WORLDS` blurbs (written since v5.0, never printed before), `visits` so Dawn stands on both
  Vesta and Ceres, and a `FLYBYS` list whose amber pins open an encounter card instead of a
  mission page. The nine mission pages, the asteroid belt and the hop between machines are
  unchanged. Details: `space/README.md` § *Worlds*.
- **Not imported:** `backups-original-sites.zip` (49 MB) stays in Drive as the untouched-originals
  archive; `README.md` and `index.html` at the folder root were superseded by the zip's copies.
