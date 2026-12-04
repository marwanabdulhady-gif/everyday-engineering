# Audit — v6.5, Deep Time (the 3D timeline)

Branch `arena/d8c02610-everyday-engineering`, on top of `44f44e4` (v6.4), which is PR #7. Scope:
a new `#timeline` page — a 3D corridor of cosmic history, plus the two plates that admit what the
corridor costs. The plan and the survey of prior art are `docs/plans/TIMELINE-PLAN.md`; this file is
what the renders and the maths caught on the way, and what state everything is in.

---

## 1 · What shipped

| Piece | Where | State |
|---|---|---|
| `#timeline` page, three plates, 15 stations | `space/index.html`, `space/js/timeline.js` (new) | done, inspected |
| Perspective camera (look-at, near-plane reject, painter's order) | `space/js/timeline.js` | done |
| Orbit · tilt · fly · scrubber · 15 buttons · keyboard · play | same | done |
| Panel: date, Arabic name, text, temperature, **how the date is known**, share of cosmic time | `space/index.html` | done |
| Nav `Atlas · Falak · Deep Time · Explore`; chain `Falak → Deep Time → Explore` | `space/index.html` | done |
| `.tl-*` styles, `.timeline-canvas` heights (420 / 470) | `space/index.html` | done |
| Harness: `canvas[data-time]`, `.timeline-canvas` height, `__TIMELINE_STATE__` pinning | `.tmp/shot/render.mjs` | done |
| Assertions 172 → **212**, plus a 30-check interaction harness | `.tmp/shot/page.test.cjs`, `.tmp/shot/timelinecheck.mjs` | done |

---

## 2 · The two bugs that mattered

**2.1 The corridor was empty.** The first render drew the HUD and nothing else. The world had been
built along **−z** (stations at −u·LEN, camera at +BACK) while the projection rejected anything
with `z <= 0.12` — so every point was behind the near plane and silently dropped. Fixed by putting
the corridor along **+z** and the camera at `u·LEN − 4.1`. Worth recording because the failure was
*silent*: no exception, just an empty plate, which is exactly the class of bug a screenshot catches
and a test does not.

**2.2 The label that was never drawn.** After the first good frame, station 15 was missing from the
manifest. The leader-line layout filtered candidates with `z < 21`, and at `u = 0` the last station
is 21.7 units from the camera — filtered out, no warning. The cap was doing a job (keeping the
labels sparse), but it silently ate the *end of the timeline*, which is the one station a reader is
most likely to look for. Raised to 27, and the gap tightened to 21 px when there are more than
eleven, so all fifteen fit.

---

## 3 · What the PNGs caught

Every plate was rendered and looked at, several times. The failures were all composition, and all
of them were invisible in code.

### The corridor

| Attempt | What the image showed | Fix |
|---|---|---|
| 1 | empty plate (bug 2.1) | corridor along +z |
| 2 | fifteen concentric rings — a **bullseye**, no depth at all | camera moved off the axis and given a look-at target, so the rings read as a receding chain of hoops |
| 3 | station labels floating over the rings, colliding with each other | labels moved into a right-hand **manifest** with a date column and leader lines to each ring centre |
| 4 | date string on one row touching the next row's name | manifest rebuilt as one line per station: number + name left, compact date right, in a fixed column |
| 5 | rings all intersecting into a rosette at the far end | ring radius cut (0.40 → 0.84 across the corridor) and the corridor lengthened to 18.2 units, so consecutive hoops stop touching |
| 6 | station 15 missing (bug 2.2) | candidate cap raised |

### The true ruler

| Attempt | What the image showed | Fix |
|---|---|---|
| 1 | fan of eleven leader lines through a 20 px gap; labels unreadable | inset removed |
| 2 | inset labels stacked on top of each other at the right edge | replaced the fan with a **list**: "inside the bracket", three columns, row-major |
| 3 | column-major list (05, 08, 11, 14 down the first column) | row-major indexing |
| 4 | first station's date ran off the left edge | alignment flips to left below 62 px and right above `w − 62` |
| 5 | "the first two pixels" — but five stations were inside four | counted, and printed: *5 of 15 vanish inside the first 4 px · the first second is 2×10⁻¹⁸ of this bar* |

### The calendar

| Attempt | What the image showed | Fix |
|---|---|---|
| 1 | eight station labels printed on top of each other at the left edge — they are all in the first three weeks of January | January got its own **magnified strip** (days 1–31) with leader lines down to evenly spaced labels |
| 2 | on that strip, stations 1–5 are still one pixel | they are now a single orange mark with the caption "the whole first second, still one pixel wide here" |
| 3 | "32 DEC" for now | `calDate()` clamp: day 365 is `31 DEC, 24:00` |
| 4 | "written history is the last 21 seconds" | recalculated: one calendar second is 437 years, so 5,000 years of writing is **11.4 seconds**. The bar was rebuilt at 0–30 s with ticks at 30 s (first farms), 12 s (writing), 4.6 s (Rome), 1.3 s (printing) |
| 5 | the `now` label ran off the right edge | last tick right-aligned |

The 21-second error is the one worth naming: it came from a remembered phrase, not from the
arithmetic. The plate now derives every tick from the same `calendarDay()` the tests assert, and
the HTML copy was corrected to match.

---

## 4 · Why no WebGL

The wing already ships three.js for the globes and the mission dossier, so the reflex was to use it.
Two things stopped it:

1. **It cannot be verified here.** No headless Chromium (missing `libnss3`), no GL in `jsdom`, so a
   WebGL plate would ship unseen — against the rule that every visual is checked by looking at it.
2. **It is not needed.** The scene is 15 rings, 430 dust points and two rails drawn in painter's
   order. A look-at basis and a pinhole divide is the whole renderer (~40 lines), and the same
   numbers draw in the browser and in the harness, so the PNG *is* the page.

The cost is honest to state: no per-pixel lighting, no shaders, no anti-aliased particle sprites.
At this density none of that is visible.

---

## 5 · Numbers, and how they are guarded

- `LOG_MIN = −43`, `LOG_MAX = log₁₀(4.35×10¹⁷) = 17.638` → **60.64 decades**. Asserted to 0.05.
- Planck at `logPos = 0`, now at `1`. Asserted.
- Calendar: `day = t / T_NOW × 365`. Now = 365, the Sun (9.2 Gyr) = 243.3, animals = 350.7.
  Asserted within 0.6 day (one day is 37.8 Myr, so that tolerance is a real one).
- One calendar second = 437 years; 5,000 years of writing = 11.4 s. Asserted within 1.2 s.
- Station ordering: strictly increasing in both `t` and `u`. Asserted.

---

## 6 · Open items

- The five-station cluster at the start of segment I is still one mark on the calendar plate and one
  pixel on the log ruler. That is the point, not a defect — but a future pass could add a
  *third* magnification (seconds 10⁻⁴³ → 10⁰) for readers who want it.
- `docs/screenshots/v6.5/` holds the three plates and one mid-corridor frame.
- The page adds no colour: every value comes from the wing's existing tokens.
