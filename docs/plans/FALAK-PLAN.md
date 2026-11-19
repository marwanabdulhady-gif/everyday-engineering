# الفلك الشرعي — the plan behind `#falak`

> **"Dig deeper in astronomy for dummies and other simplified astronomy books and researches to
> keep building the site and also we need go build a part for explaining الفلك الشرعي."**

Two things were asked for in one sentence: more general astronomy, and a page that *explains*
الفلك الشرعي. Both are in v6.4. The general astronomy half is `#atlas` growing from nine plates to
fifteen (see `docs/plans/ATLAS-PLAN.md`); this file is the other half, and the reason it needed its
own plan is that the subject is not astronomy with Arabic words on it. It is a discipline whose
questions are different: *when* is the noon, *which way* is the qibla, *when* may a month begin,
*when* is the fast over. The astronomy is the instrument; the questions come from the fiqh.

---

## 1 · The sources, extracted before anything was drawn

Four things were watched and read before a line of the page was written.

| Source | What it is | What it contributed |
|---|---|---|
| **`PLzH2JY5I8SIzh5_e4UKt6ypqH5VsGBZKL`** — *دورة في الفلك الشرعي*, د. جلال الدين خانجي, معهد الإمام الأعظم أبي حنيفة, 2019 | 8 lectures, 1:03:46 → 59:45 | the whole skeleton: the meridian, the four kinds of prayer-time answer, the two twilights, the qibla as a bearing, the crescent criteria, the month, the 28 houses |
| **`PLnNjjZvOTY93ufx3w_tcktiC0VgR3NYUm`** — *محاضرات في علم الفلك*, أ.د. محمد باسل الطائي | 34 lectures | the coordinate-sphere language (altitude, azimuth, declination, hour angle) and lecture 27, *علم التقاويم والتواريخ* — why a calendar is a stack of conventions |
| **`LZdsqB4A0Tw`, `XnsRPSwGy0Q`, `AXPO29tcUXU`, `-xEO1Paa3_Y`** — شيخ العمود, م. عصام جودة (م01–م04) | 4 lectures, summer 2019 | the beginner's frame of reference, and the seasonal phenomena section |
| searches beyond the links (below) | — | the numbers: prayer angles per authority, crescent visibility criteria, Qibla bearings |

**What the playlists do not give.** خانجي's playlist has no descriptions and no chapters — only
titles. So nothing here claims "the lecturer said X at minute Y". The page cites the four courses
by name and link and takes from them the *structure* of the subject, which the titles state
plainly: الزوال، أوقات الصلاة، الشفق، القبلة، الاستهلال، الشهر القمري، منازل القمر، ميل الشمس.
That is also the shape of the page: eight sections, eight plates, in that order.

**Searched beyond the given links** (required by the standing instructions):

- prayer-time conventions — Umm al-Qura 18.5°/90 min (120 in Ramadan), MWL 18/17, Egyptian
  19.5/17.5, Karachi 18/18, ISNA 15/15, Tehran 17.7/14, Jaʿfarī 16/14, Dubai 18.2/18.2; Asr at
  1× shadow (jumhūr) or 2× (Hanafi); civil/nautical/astronomical twilight at 6/12/18°;
- crescent visibility — Danjon's limit (≈6.4° optical, 7.5° naked eye, nothing below 7.6° even
  telescopic), Yallop's q (easy > 0.216, hard 0.216 → −0.014, impossible < −0.293), and the
  Odeh/ICOP 2004 minima: altitude ≥ 5.0° naked / 3.0° optical, elongation ≥ 10.5° / 8.0°, arc
  width ≥ 1.0′ / 0.5′, lag ≥ 20 / 12 min;
- the rules of thumb — age ≥ 12 h, elongation ≥ 7.5°, lag ≥ 40 min, altitude ≥ 5°, illumination
  ≥ 0.7 %.

---

## 2 · The decision that shapes the whole page

**The numbers are computed in the browser, from first principles, and shown with their working.**

The alternative was a table of published times. It would have been accurate, and it would have
taught nothing: a table is an answer, and the page is supposed to be the *instrument*. So
`space/js/falak.js` implements the actual chain — Julian day → solar declination and equation of
time → hour angle → altitude → the angle the sun must reach — and every plate draws what the
formulas produce. Pick a different city and every number moves because the maths moved, not
because a different row was loaded.

That choice has a price, and the page pays it explicitly:

1. **It is an instrument, not a calendar.** Every panel carries the same caveat, in the same
   place: these are computed numbers, the ruling is your local authority's, and a computed time is
   not a fatwa. The page says this in the readout, under the table, and again in the footer.
2. **The conventions are shown, not hidden.** فجر/عشاء angles are per-city because the authorities
   differ. The plate prints the degrees it used. A reader who disagrees knows exactly what to
   change — the numbers are a function of a parameter they can see.
3. **Verification is part of the design.** Makkah, 21 June 2024, computed: `05:39 12:25 19:06`,
   against Umm al-Qura's published `05:40 12:25 19:06`. Fifteen of eighteen published times match
   within a minute; the rest within three. The suite asserts the Makkah comparison directly, so a
   future edit that breaks the maths fails the build.

---

## 3 · The eight plates

Each one answers a question a reader actually has, in the order the questions come.

| # | Plate | `data-falak` | The question | What is drawn |
|---|---|---|---|---|
| 01 | خط الزوال · *the meridian* | `meridian` | why is noon the same instant for everyone in the city? | the sun's arc, the meridian, the noon altitude, and the shadow at 11:00 / 12:00 / 13:00 |
| 02 | أوقات الصلاة · *the five times* | `prayers` | what *is* an angle below the horizon? | a full-day horizon timeline: the six marks against the −18° twilight band, with leader lines and alternating lanes, the Asr shadow triangle |
| 03 | الشفق · *the two twilights* | `twilight` | why do the schools disagree about Isha? | a vertical cross-section of the sky with the depth axis, −6/−12/−18° ticks, and the red-then-white afterglow the schools read differently |
| 04 | القبلة · *the direction* | `qibla` | why is the qibla a bearing rather than a compass point? | an azimuthal map centred on the Kaaba, distance rings at 4 000 / 8 000 km, six cities placed by true bearing, a table of bearings and distances |
| 05 | الاستهلال · *the crescent* | `hilal` | when can the moon actually be seen? | elongation × altitude with the Danjon limit, the ICOP minima and the naked-eye/binocular zones, plus the three classical failure cases |
| 06 | الشهر · *the month* | `month` | why 29 or 30, and never 31? | 354 daily ticks as a ring, twelve month boundaries in orange, and the 11-day annual drift that takes Ramadan round the year in 33 |
| 07 | منازل القمر · *the houses* | `mansions` | where do the 28 mansions come from? | the 28-fold division of the ecliptic (12°51′ each), numbered every seventh, with the moon walking one house a night |
| 08 | ميل الشمس · *the turning year* | `season` | why do the times move through the year? | declination over 365 days, the four solstice/equinox marks, today's value, and the note that the prayer times ride the same curve |

Two of the eight are wide (`meridian`, `prayers`, `season`); `prayers` needs the tallest canvas in
the wing — 320 px on desktop, 300 px on mobile — because six labelled marks on an arc do not fit in
240 px. That height is a new modifier (`.atlas-canvas-xltall`), not a new component.

---

## 4 · Why it is built inside the wing, not beside it

The standing complaint about this part of the site is that it feels like a different website, so a
new wing page is where that regression would appear first. It therefore reuses, without exception:

- the page chrome — `sm-scope`, `sm-eyebrow`, `sm-page-title`, `sm-standfirst`, `sm-btn`;
- the plate grammar the atlas established — numbered eyebrow, `figcaption`, the same canvas
  ground `#05070f`, the same `W.cream` / `W.orange` / `W.creamDim` / `W.line` palette;
- the routing model — `PAGES.falak`, `SM_OWNED`, `SM_DATA`, one `#falak` section, no bespoke
  router;
- the navigation grammar — the wing strip is now **Atlas · Falak · Explore**, and the pages chain
  **Comic → Atlas → Falak → Explore** with the same two buttons at the foot of each.

The Arabic lives in the HTML, in RTL, where it is shaped by the browser. **No canvas carries a
single Arabic glyph** — `@napi-rs/canvas` cannot shape Arabic and would draw boxes, and a browser
canvas needs a font the page does not ship. So the plates are English-and-numbers, the surrounding
copy carries the Arabic terms, and the test suite asserts that no `label()` call in either
`atlas.js` or `falak.js` contains an Arabic code point.

---

## 5 · What was rejected

| Idea | Why not |
|---|---|
| A prayer-time **calendar** (a month of rows) | it invites people to *use* the numbers, which is exactly the authority problem the page warns about; and it goes stale the moment it is written |
| Live geolocation for the qibla | correct in principle, but it asks for a permission before the page has explained why, and it breaks the fixed-verifiable-render rule the harness needs |
| Per-minute playback of the day | an animation of the same information the plate already contains; cost without comprehension |
| Storing the times as data in the HTML | then the numbers are copied, not computed, and the whole argument of the page collapses |
| Arabic labels inside the canvases | impossible to shape in canvas without bundling a font; the terms belong in the copy |
| A separate "Islamic astronomy" visual language (green, gold, geometric) | the wing has one language; a page that dresses differently is the exact complaint v6.1–v6.3 fixed |
| Presenting the differences between schools as errors | the page shows which afterglow each school reads and notes where the angles come from; it does not adjudicate |

---

## 6 · How it was checked

1. **Maths, independently.** `qibla` was re-implemented in plain Python for all six cities and
   matched to 0.01°. `.tmp/shot/falakcheck2.mjs` prints declination, equation of time, solar noon
   and all six times for Makkah on a fixed date; those were checked against published almanac
   values (all within a minute). The suite now asserts the Makkah sunrise/noon/maghrib/Isha
   against Umm al-Qura's own published times, the six qibla bearings against published values,
   the Jeddah–Kaaba distance, the ordering Fajr < sunrise < noon < Asr < Maghrib < Isha in every
   city, the sunrise/sunset symmetry about noon, and Asr-Hanafi > Asr-Shafiʿi.
2. **Rendered, then looked at.** Headless Chromium cannot run here (no `libnss3`); the plates are
   rendered through `jsdom` + `@napi-rs/canvas` against the real module, flattened onto `#05070f`,
   with `window.__FALAK_DATE__` pinned so the printed times do not drift between renders. Every one
   of the 23 canvases was inspected as a PNG, and six were rebuilt because of what the PNG showed
   (see `docs/audits/AUDIT-v6.4-falak.md` §3).
3. **172 assertions** (`.tmp/shot/page.test.cjs`), including the 38 new maths ones and the
   no-Arabic-in-canvas rule.
4. The screenshots are in `docs/screenshots/v6.4/`.
