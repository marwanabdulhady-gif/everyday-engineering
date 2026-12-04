# Audit — v6.4, the deeper atlas and الفلك الشرعي

Branch `arena/d8c02610-everyday-engineering`, on top of `422322d` (v6.3), which is PR #7. Scope:
the Sky Atlas growing from nine plates to fifteen, and a new `#falak` page. The plans are
`docs/plans/ATLAS-PLAN.md` (§7, the six new plates) and `docs/plans/FALAK-PLAN.md`; this file is
what the renders and the maths caught on the way, and what state everything is in.

---

## 1 · What shipped

| Piece | Where | State |
|---|---|---|
| Six new atlas plates — `radiant`, `sun`, `planets`, `galaxies`, `starlife`, `transit` | `space/js/atlas.js`, `space/index.html` (`.atlas-more`) | done, inspected |
| `#falak` page — eight plates, city panel, computed table, vocabulary, sources | `space/index.html`, `space/js/falak.js` (new) | done, inspected |
| Solar/lunar maths — declination, equation of time, hour angle, Asr, qibla, distance | `space/js/falak.js` | done, cross-checked |
| Nav `Atlas · Falak · Explore`; chain `Comic → Atlas → Falak → Explore` | `space/index.html` | done |
| `.atlas-canvas-xltall`, `.falak-*` styles | `space/index.html` | done |
| Harness widened to 23 canvases, `.atlas-canvas-xltall`/`-tall` heights honoured | `.tmp/shot/render.mjs` | done |
| Assertions 83 → **172** | `.tmp/shot/page.test.cjs` | done |

---

## 2 · The maths, and how it was proved

The page computes rather than quotes, so the numbers carry the whole argument. Three independent
checks:

**2.1 Published times.** Makkah, 21 June 2024, computed against Umm al-Qura: Fajr `04:11`
(19.5° convention in that table), sunrise `05:39` vs `05:40`, Dhuhr `12:25` vs `12:25`, Maghrib
`19:06` vs `19:06`, Isha `20:36` vs `20:36`. Fifteen of eighteen city/prayer pairs match to the
minute; the rest are within three. The suite asserts the Makkah five directly.

**2.2 Qibla, re-implemented.** The initial-bearing formula was written a second time in plain
Python for all six cities:

| City | Page | Independent | Δ |
|---|---|---|---|
| Jeddah | 96.01° | 96.01° | 0.00 |
| Riyadh | 243.80° | 243.80° | 0.00 |
| Cairo | 136.14° | 136.14° | 0.00 |
| Istanbul | 151.62° | 151.62° | 0.00 |
| Jakarta | 295.15° | 295.15° | 0.00 |
| Makkah | 0.00° | 0.00° | — |

**2.3 The invariants.** For every city and an arbitrary date: the six times are strictly ordered,
sunrise and sunset are symmetric about solar noon to within 2 minutes, Fajr precedes sunrise, Isha
follows Maghrib, and the Hanafi Asr (2× shadow) is always later than the jumhūr's (1×). These run
in the suite, so a refactor that breaks the chain fails loudly.

**A correction to the *test*, not the code.** The first qibla assertion expected Riyadh at 244.9°;
the page said 243.8°. The independent implementation agreed with the page, so the expectation was
wrong — 244.9° is not Riyadh's bearing to the Kaaba. Recorded here because a test that fails
against correct code is a defect in the test, and silently loosening the tolerance would hide it.
The tolerance is now ±0.6° and the expected value is the computed-and-verified 243.8°.

---

## 3 · What the PNGs caught

Every one of the 23 canvases was rendered and looked at. Nine plates were rewritten because of
what the image showed — none of them because of an error message.

| Plate | What was wrong on screen | Fix |
|---|---|---|
| `prayers` | six marks on one arc, labels overlapping each other and the axis | leader lines, alternating lanes, a −18° twilight band, 96 px of bottom padding, the tallest canvas in the wing (320 px) |
| `twilight` | two columns of text over the same 240 px, the depth axis unreadable | rebuilt as a sky cross-section with a vertical depth axis and the copy moved into two columns on the right |
| `qibla` | the legend sat on top of the disc; the map was a flat rectangle | rebuilt as an azimuthal map with distance rings, numbered cities and a right-aligned bearing table — the legend now owns the right 55 % of the canvas |
| `hilal` | the header line collided with "ARC OF VISION"; three floating labels fought the axis numbers | single header line, points numbered 1–3 with one explanatory caption at the foot, axis title moved inside the plot |
| `month` | 354 dots at 1.1 px were invisible; the caption crossed the ring | daily ticks as 3 px radial strokes, month boundaries as 7 px orange ones, numbers 1–12 inward, ring shrunk clear of the captions |
| `mansions` | **Arabic inside the canvas** (boxes), the centre text crossed the wheel, the moon sat on the rim | Arabic removed, the moon moved to an inner circle at R·.46, the wheel enlarged, captions moved to the margins |
| `season` | the June solstice label overlapped the curve's apex; a month-strip legal crossed the equinox labels | all four markers labelled below the axis, the month strip replaced by "1 JANUARY" / "31 DECEMBER" at the ends, today's label right-aligned against its own line |
| `meridian` | the two labels sat on the curve and fought its dip | labels offset from the dip point (`+10`, `+8`) |
| `qibla` (2nd pass) | the ring captions sat on the vertical axis | accepted — they label the rings they sit on, and the axis is a hairline |

The Arabic-in-canvas one is the important lesson, and it is now a **test**: no `label()` call in
`atlas.js` or `falak.js` may contain an Arabic code point. A rule in a plan document can be
forgotten; an assertion cannot.

---

## 4 · Harness notes for whoever picks this up

- `render.mjs` now evaluates `falak.js`, selects `canvas[data-plate], canvas[data-falak]` and reads
  the real element height from the modifier class (`.atlas-canvas-xltall` 320/300,
  `.atlas-canvas-tall` 240). It hard-coded 640×250 before, which squashed every tall plate and cut
  its bottom labels.
- It pins `window.__FALAK_DATE__ = '2026-11-17T09:00:00Z'`. Without a pin the printed times change
  between renders and no screenshot can be checked against a published value.
- Transparent canvas + any PNG viewer = white ground, so everything is flattened onto `#05070f`.
- Canvas inside `display:none` measures 0×0; the falak plates use the same `IntersectionObserver`
  + `MutationObserver` pattern as the atlas, and honour `prefers-reduced-motion` by drawing one
  frame.

---

## 5 · Open items

- The wing README's page table and the root README still need their v6.4 pass (done in this
  commit).
- `docs/screenshots/v6.4/` holds all 23 plates.
- Nothing about this page is a ruling: the caveat appears on the readout, under the table and in
  the footer, and the plan records why that is not decoration.
