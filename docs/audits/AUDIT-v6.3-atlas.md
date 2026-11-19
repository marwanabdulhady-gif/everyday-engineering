# Audit — v6.3, the Sky Atlas and the end of the old product name

Branch `arena/d8c02610-everyday-engineering`, on top of `8da8109` (v6.2). Scope: the new
`#atlas` page in the Space Wing, its nine canvas plates, and the removal of the wing's original
product name from the app. The plan is `docs/plans/ATLAS-PLAN.md`; this file is what went wrong
on the way and what was checked at the end.

---

## 1 · What shipped

| Piece | Where | State |
|---|---|---|
| `#atlas` page, nine plates, 28 chapters | `space/index.html`, `space/js/atlas.js` (new) | done |
| Nav entry, `PAGES`, `SM_OWNED`, `pg`, `SM_DATA`, script tag | `space/index.html` | done |
| `.atlas-*` styles, 2-up → 1-up at 820 px, reduced motion | `space/index.html` | done |
| Product name removed from globals, events, storage, copy | `space/js/*.js`, `space/index.html` | done |
| Name removed from docs | `space/README.md`, `README.md` | done |
| Save migration | `space/index.html`, above `const PZ` | done, **fixed here** — see §2.1 |

Verification: 9 plates rendered and inspected (`.tmp/shot/render.mjs`), 83 DOM assertions
(`.tmp/shot/page.test.cjs`), pixel scan of the Moon's eight faces.

---

## 2 · Bugs found, and what caused them

### 2.1 The save migration was a no-op

The first version read `PZ_KEY` and wrote `PZ_KEY` — the *new* key on both sides — so it copied
nothing and the old keys were never consulted. Fixed to read the two literal legacy keys,
write the new ones only when the new one is missing, and delete the old key after copying:

```js
[['solvix_pz', PZ_KEY], ['solvix_hb', HB_KEY]].forEach(([was, now]) => {
    const kept = localStorage.getItem(was);
    if (kept && !localStorage.getItem(now)) localStorage.setItem(now, kept);
    if (kept) localStorage.removeItem(was);
});
```

Those two strings are the only place the old name still exists in the wing, and they are read
once and never written. The test asserts the count — `SOLVIX` may appear on exactly one line of
`space/index.html` — so the exception cannot quietly grow.

### 2.2 The render harness lied about every low-alpha mark

`render.mjs` encoded the canvas directly, and the canvas is **transparent**: the dark wash behind
it is CSS. Saved that way, a 5.5 % cream disc reads as *white* in any viewer, so plates looked
"all the phases are full" and "the glow is a hard pale disc" when the pixels were correct. Fixed
by flattening onto `#05070f` before encoding. **Two whole rounds of visual judgement were spent
on a compositing artefact** — this was the single biggest time-sink of the pass.

### 2.3 The Moon drew eight full discs

Two separate faults. First, an arc-sweep construction with inverted flags. Second — and this one
survived a rewrite — the winding direction: the lit path walked the limb *top→bottom* on a
waxing moon but *bottom→top* on a waning one, while the terminator was always appended in the
same order, so waning crescents filled their whole half. Now the terminator is sampled as a
polyline and closed in the opposite direction to the limb.

Verified by sampling one scanline through each of the eight discs, with the lit span as `[first
lit px, last lit px]` relative to the centre:

| phase | new | waxing crescent | first quarter | waxing gibbous | full | waning gibbous | last quarter | waning crescent |
|---|---|---|---|---|---|---|---|---|
| lit span | none | +17…+23 | 0…+23 | −17…+23 | −24…+23 | −24…+16 | −24…−1 | −24…−18 |

Seven pixels of light, twenty-four, forty-one, forty-eight, then the mirror. The earlier attempt
returned `24` where `7` was expected, twice.

### 2.4 A glow of stacked circles, then a milky ball

`createRadialGradient` with a single stop pair produced banded discs at these radii, so the glow
became 18 stacked translucent circles — which, once flattened, looked like a hard-edged pale
ball. Resolved as a four-stop radial gradient (0, .42, .72, 1 — alpha falling 1 → .42 → .14 → 0),
and the lensing cluster's veil dropped from `.30` to `.16` with the galaxies drawn *inside* it,
so it reads as a cluster rather than a sphere.

### 2.5 Six label collisions, all of them at an edge

| Plate | Symptom | Fix |
|---|---|---|
| Magnitude | nine single-line rows collapsed into a smear | row table: 22 px rows, bar + right-aligned value |
| H–R | "Betelg", "Prox" clipped at the right edge | labels flip side within 30 % of the frame; end ticks align left/right instead of centre |
| H–R | "WHITE DWARFS" sat on the x-axis and the tick labels | moved inside the plot, 24 px above the axis |
| Light-year | distances printed under the axis collided with it | names above (two staggered heights), distances below, four stops instead of six below 560 px |
| Dark adaptation | "10 min" and "20 min" callouts overlapped the curve | 10 min below-right of its mark, 20 min right of the plateau, red-torch note removed from the canvas (it is in the prose) |
| Lens | "GALAXY CLUSTER" and "FOUR IMAGES OF IT" ran off the bottom and right edges | cluster caption under the haze, image count moved to the top-left |
| Black hole | "ACCRETION DISK" was drawn at `cx − 3.6R` — off the canvas | left margin + leader line |
| Glass | the `7×50` block ran past the right edge, and two new captions stacked | captions folded into the two existing labels ("BINOCULARS · 7° FIELD OF VIEW", "A TELESCOPE SEES 1°") |

### 2.6 Lensing rays were drawn *through* the cluster

A quadratic control point scaled by `k` puts the mid-ray exactly where `k` says, not where the
ray belongs. The bow is now a **sign**, not a proportion: the two outer rays bow at `5.6R`, the
two inner ones at `2.2R`, so every ray clears the haze and the near ones graze the ring.

### 2.7 Arriving by nav click left nine blank canvases

The wing's router moves the fragment with `pushState` — which fires no `hashchange` — and only
calls `paintRoute()` when its camera-fly animation has finished. The plate code listened for
`hashchange` and a 60 ms timeout, so the page was revealed by a path that never triggered a
redraw: **click *Atlas* in the nav and the section arrived empty.** Rarely visible in testing,
always visible to a visitor.

Fixed with a `MutationObserver` on `#atlas` watching the class the router toggles — the only
signal that is actually true regardless of how the page was reached — plus `popstate`, the
existing `hashchange` and `resize`. The suite now asserts the observer and the resize listener
are both present, so the fix cannot be refactored away silently.

---

## 3 · The rename, in full

| Was | Is |
|---|---|
| `window.SolvixAudio / Nav / Explore / Viewer / Header / Globe / Planets / Dual` | `window.WingAudio / WingNav / WingExplore / WingViewer / WingHeader / WingGlobe / WingPlanets / WingDual` |
| `solvixTwin` | `wingTwin` |
| `solvix:viewer-ready`, `solvix:globe-ready`, `solvix:planets-ready` | `wing:viewer-ready`, `wing:globe-ready`, `wing:planets-ready` |
| `localStorage['solvix_pz']`, `['solvix_hb']` | `wing.puzzles`, `wing.hangar` (old keys read once, then deleted) |
| audio key `solvix.audio` | `wing.audio` |
| `/solvix` route alias | gone |
| `<h1>SOLVIX</h1>`, tagline ending "SOLVIX" | `<h1>Space Wing</h1>`, tagline ending "Everyday Engineering" |
| "Solvix Scout" | "Scout" |
| `space/README.md` title "SOLVIX + Space Memory — Merged" | "Space Wing — a mission viewer and a memory archive, one document" |
| root `README.md`, six passages naming the product | the same passages, naming the engine and the archive |

Historical files were left alone on purpose: `CHANGELOG.md`'s v5.x entries and
`docs/audits/AUDIT-v6.1-navigation.md` describe what the app was called at the time, and
rewriting them would make the log lie. `docs/README.md` keeps `solvix-space-memory-merged.zip`
because that is the real filename of the delivered archive.

One more consequence, caught by the test suite: the wing's `<title>`, Open Graph tags, skip
link and Arabic dictionary copy all still said the old name; the Arabic strings in
`js/core/i18n.js` (the `space-link` label and the heritage strip) were rewritten to match.

---

## 4 · Accessibility and motion

- Every canvas is `role="img"` with a sentence-long `aria-label` describing what it shows
  (asserted: length > 40 characters, all nine).
- The four Orion chips are real `<button>`s in a `<ul>`, focusable, and hovering **or
  focusing** one lights its star in the plate.
- The Arabic names are `lang="ar"`-bearing spans? — no: `dir`/`lang` are not set per span, so
  the browser uses the document language. **Known limit**, left as-is because the wing's whole
  dictionary does the same and a per-span `lang` would be inconsistent within one page.
- Under `prefers-reduced-motion: reduce` the plates draw one frame, the pulse and the walking
  photon freeze at their rest position, and the CSS transitions on the cards are removed.
- The page's colours are all existing tokens (ink `#25322b`, cream `#f6f5ec`, orange `#e96b42`,
  muted `#666f68`); nothing new to contrast-test. The plate ink is cream on `#05070f`
  (≈ 15:1) with the muted caption at `rgba(246,245,236,.62)` (≈ 7:1).

---

## 5 · What is not proven

- **Type quality.** No browser could be run here (headless Chromium needs `libnss3`, absent).
  The PNGs are drawn with a fallback font, so they prove *layout* and nothing about how DM Mono
  and Space Grotesk actually set on the page. That is a browser pass for a human eye, listed as
  the remaining item in the PR description.
- **Safari and Firefox canvas behaviour.** `ctx.ellipse`, `setLineDash` and gradient stops are
  all long-supported, but only Chrome-family behaviour has been reasoned about, not observed.
- **The 10-hour video.** The chapter list, the timestamps and the facts were extracted chapter
  by chapter, not by transcribing 10h 41m end to end; the page cites the chapter rather than a
  sentence, which is what a viewer can actually follow.
