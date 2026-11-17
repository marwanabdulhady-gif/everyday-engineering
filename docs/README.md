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
- `v43-quality-gallery.html` — 15 before/after pairs against v4.2, the most recent visual evidence.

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
| `js/models/cad-detail.js` | v4.2 (heritage rules 101–114 corrected in v4.1/v4.2) | v3.6 rule set |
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
