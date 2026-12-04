# The Sky Atlas — the plan behind `#atlas`

> **"Open a PR and build visuals in the space wing part based on this video — extract the
> caption fully first, plan the visuals and search for more videos and visuals."**

This file is the plan, in the order the request asked for it: the source taken apart, the
facts that survived, the plate-by-plate design, the supplementary material found by searching,
what was rejected and why, and how each claim was checked.

- Source video: **`https://youtu.be/Pg4UUHoe-WU`** — *علم الفلك للمبتدئين: رحلة مذهلة في أعماق
  الكون*, Ketab Podcast, published 2026-07-22, **10:41:21**, chaptered.
- Source book, named in the video: **_Astronomy For Dummies_**, 5th edition (2023),
  Stephen P. Maran & Richard Tresch Fienberg.
- Everything the page says can be traced to one of the 28 chapters listed in §1.

---

## 1 · The source, extracted first

The video is a chapter-by-chapter reading, so the useful unit is the chapter, not the sentence.
All 28 were pulled with their timestamps and their Arabic titles, and the list now lives on the
page itself (`#atlas` → *The twenty-eight chapters behind the plates*), because a reader who
wants to check a claim should be able to jump to the minute it is made. It is also the honest
way to cite a ten-hour video: not "somewhere in there".

| # | Starts | Chapter (English gist) | Plate it feeds |
|---|---|---|---|
| 01 | 00:00:00 | Naming the stars and the constellations | 01 Orion |
| 02 | 00:25:40 | Names, and the messiness of motion | 01 Orion |
| 03 | 00:46:10 | The astronomy community, observatories, domes | — |
| 04 | 01:10:34 | From sky domes to telescope hotels | — |
| 05 | 01:28:52 | Instruments; decoding binoculars | 04 Glass |
| 06 | 01:47:30 | Choosing a telescope, planning first steps | 04 Glass |
| 07 | 02:09:55 | Meteors and comets | — |
| 08 | 02:34:10 | Tails, and the UFO question | — |
| 09 | 02:56:02 | The Earth–Moon pair, the age of the planet | 07 The Moon |
| 10 | 03:18:29 | The Moon, and the giant-impact theory | 07 The Moon |
| 11 | 03:40:19 | Comparative planetology | — |
| 12 | 03:57:04 | The rocky planets | — |
| 13 | 04:19:31 | The asteroid belt and near-Earth objects | — |
| 14 | 04:46:51 | The gas giants, Jupiter and Saturn | — |
| 15 | 05:10:31 | Uranus, Neptune, Pluto, the ninth planet | — |
| 16 | 05:30:18 | The Sun, and observing it safely | — |
| 17 | 05:54:05 | Solar projection, solar observatories | — |
| 18 | 06:19:11 | Visiting the stars; the H–R diagram | 08 H–R |
| 19 | 06:42:26 | Brown dwarfs | 08 H–R |
| 20 | 07:07:42 | Galaxies, the Milky Way and beyond | 06 Lensing |
| 21 | 07:29:26 | Supernova remnants, galaxy clusters | 06 Lensing |
| 22 | 07:53:59 | Falling into a black hole | 09 Black hole |
| 23 | 08:17:24 | Which came first, the black hole or the galaxy? | 09 Black hole |
| 24 | 08:40:26 | Planets of other suns: exoplanets | — |
| 25 | 09:04:20 | Astrobiology | — |
| 26 | 09:22:34 | Dark matter and antimatter | — |
| 27 | 09:46:26 | The Big Bang and the fate of the universe | — |
| 28 | 10:12:01 | Strange facts; the death of the Big Bang idea | — |

Nine of the 28 chapters carry a plate. The other nineteen are named on the page but not drawn:
a plate is only worth making where the chapter contains a **number, a comparison or a
geometry** that a beginner can hold in one look. "Astrobiology" has none of those; "a light-year
is 9.5 trillion km" does.

### The facts the plates are built from

| Plate | Numbers taken from the source, verbatim in spirit |
|---|---|
| 01 Orion | Betelgeuse 0.5, Rigel 0.1, Bellatrix 1.6, Alnitak/Alnilam 1.7, Saiph 2.1, Mintaka 2.2, Meissa 3.4; the belt is three, the sword hangs below it, the nebula is in the sword |
| 02 Magnitude | Sun −26.7, full Moon −12.7, Venus −4.6, Sirius −1.5, Vega 0.0; **5 magnitudes = ×100**; naked-eye limit **6**; 7×50 → +9.5; 200 mm → +14; Hubble limit 31 |
| 03 Dark adaptation | ~**10 min** for the rods to take over, ~**20 min** fully adapted; **one white light** resets it; the red torch costs nothing |
| 04 Glass | **7×50** = 7× magnification, 50 mm front lens; binoculars have a **7°** field, a typical telescope **1°**; bigger objective = heavier = shakes |
| 05 Distance | 1 light-year = **9.5 trillion km**; light 300 000 km/s; Sun 8 light-**minutes**; Proxima 4.2 ly; Sirius 8.6; Pleiades 444; Orion Nebula 1 344; **Eta Carinae 7 500** — and it may already have exploded |
| 06 Lensing | One quasar behind a cluster → **several images**, often four; the ring is called **Einstein ring**; light travels straight, the space it crosses does not |
| 07 The Moon | **8 named phases**, **29.5 days** new to new; we see the same face because the orbit and the rotation are locked |
| 08 H–R | Temperature against luminosity; **main sequence** holds ~90 % of stars; the Sun sits in the middle, unremarkably |
| 09 Black hole | The black disc is the **shadow**; the thin bright line is light that orbited before escaping; inside the **event horizon** nothing comes back |

---

## 2 · Where the page sits in the wing

`#atlas` is the ninth wing page, and it had to feel like the eighth, not like a new site — the
standing complaint about the wing was that it felt separate from the main document. So the page
reuses the wing's own chrome and adds no new visual language:

- `sm-scope`, `sm-eyebrow`, `sm-page-title`, `sm-lede`, `sm-btn`, `sm-actions-end` — the same
  cream cards, the same eyebrow-with-rule, the same button pair at the foot.
- Chain position: **Comic → Atlas → Explore**. It sits after the comic because both are
  "reading" pages, and before Explore because a plate is the thing you then go and look for.
- The nav entry sits under **The Wing** beside Comic.
- `PAGES['atlas'] = 'Sky Atlas'`, in `SM_OWNED`, in the `pg` map, in `SM_DATA`, and the route
  redraws on `hashchange` like every other wing page.

The page's own structure: an eyebrow + `h1` *The Sky, One Plate at a Time*, a lede that says
what nine plates are for, a source line naming the book and the podcast, then **nine
`<figure>`s in a 2-up grid** (1-up ≤ 820 px), then the 28-chapter list in two columns, then the
button pair.

---

## 3 · The nine plates

Each is a `<canvas>` inside a cream card, `role="img"` with a long `aria-label`, a heading, one
paragraph of prose, and a caption that says what to look at. Two are `.is-wide` (1100 px) because
a timeline and a ray diagram need width; the rest are half-width (640 px).

| # | Plate | The one thing it must say | How it is drawn | Motion |
|---|---|---|---|---|
| 01 | **Orion** | half these names are Arabic | 8 stars at true relative magnitude, hairlines between them, belt across the middle, sword hanging from the belt with the nebula as a soft violet bloom | the flagged star brightens on hover/focus of its Arabic chip; the nebula breathes |
| 02 | **Magnitude** | the scale runs backwards | 9 rows, each a bar whose length is the *light* it delivers (Sun full width → Hubble a dot), the naked-eye limit in orange, the answer printed right | none — a table that moves would be a worse table |
| 03 | **Dark adaptation** | your eyes are chemistry | the 0–30 min sensitivity curve, ticks at 10 and 20, a dashed orange drop at 26 labelled *one white light* | none |
| 04 | **Glass** | buy binoculars first | a 7° circle, a 1° circle inside it at true scale, the `7×50` decode block beside them | none |
| 05 | **Distance** | everything you see is the past | six stops on one ruler, names above (two staggered heights), distances below, **not to scale** said out loud | a photon walks the ruler and restarts |
| 06 | **Lensing** | one object, four roads | a violet cluster haze, four quadratic rays that bend around it, a dashed Einstein ring | the rays' end points twinkle |
| 07 | **The Moon** | it does not change shape | eight discs on one row, the terminator computed from `cos(phase)`, sunlight declared to come from the right | none |
| 08 | **H–R** | the sky sorts itself | log temperature on x, log luminosity on y, the main-sequence diagonal, seven named stars, region words | none |
| 09 | **Black hole** | the black disc is a shadow | six perspective ellipses for the disk, a filled shadow, a photon ring | the ring pulses |

### Rules every plate obeys

1. **No Arabic inside a canvas.** Canvas cannot shape Arabic — it draws isolated, unjoined
   letters. Arabic lives in the HTML chips, where the browser's own text engine handles it.
2. **No `letter-spacing`.** It does not exist in the 2D context, so a `label()` helper tracks
   letter by letter — which is why every label call passes `track:`.
3. **The palette comes from CSS, not from the script.** On mount the code reads
   `--site-ink`, `--site-cream`, the orange and the muted grey off the page and works in those;
   a theme change moves the plates with the rest of the wing.
4. **Nothing is drawn off the canvas.** Every label is edge-aware: left-edge stops align left,
   right-edge stops align right, and the H–R ticks flip their alignment at the ends.
5. **Reduced motion means one frame.** Under `prefers-reduced-motion` the RAF loop never
   starts; `start()` draws once and returns.
6. **Zero dependencies.** No images, no fonts beyond the page's own, no libraries. The canvas
   is the deliverable.
7. **A plate is aria-described in words.** The `aria-label` on each canvas is a sentence, not
   a title, so the page still reads as an argument with images turned off.

---

## 4 · Searching further — the supplementary material

The video gives the *content*; it gives almost nothing about *form*. What a magnitude ladder or
an H–R diagram is supposed to look like was looked up separately:

| Source | What it was used for |
|---|---|
| **`learnthesky.com/catalog`** — *What is a Constellation*, *Star Magnitude Explained*, *Averted Vision*, *How to Read a Star Chart* | the conventions of a star chart (hairlines, no grid, magnitude as dot size) and the phrasing of the magnitude ladder |
| **`spacetv.net/stargazing-basics`** — *Eyes On The Sky*, 3 parts | the order a beginner is actually taught in: eyes → binoculars → telescope; the 7° vs 1° comparison |
| **`eso.org/public/videos/esocast95a`** — *How Big is a Star?* | how to draw a star's size against a same-scale reference without a scale bar nobody reads |
| **YouTube `I6E0jNYEe9Q`** — *H–R Diagram Explained* (17:26) | axis orientation (hot on the left), the shape of the main sequence, where the giants and white dwarfs sit |
| The wing's own v5.5 planetary maps (`textures/worlds/`) | the plate palette — the violet haze and the orange are the ones the globe pages already use |

Nothing from these was copied. They settled questions of convention: which way the axis runs,
how much of a star chart is lines versus dots, and where a beginner's first forty pages of
attention actually go.

---

## 5 · Rejected

| Idea | Why not |
|---|---|
| Draw the constellations as a real sky map with a coordinate grid | a grid is a second thing to read; the plate exists to make *one* comparison |
| Put the Arabic star names inside the canvas | canvas cannot join Arabic letters; the names would render broken |
| A 3D orrery for the Moon's phases | seven phases out of eight would be hidden behind the sphere; a flat row shows all eight at once |
| Photographs for each plate | the point is that these are *drawn*; a photograph of the Orion Nebula is a different claim |
| Animate every plate | nine moving canvases is a fairground; three carry motion that means something |
| Use the video's audio | a 10-hour podcast clip on a page is a different feature, and the wing already has narration |

---

## 6 · How it was checked

1. **Rendered outside a browser.** Headless Chromium cannot run in this sandbox (missing
   `libnss3`), so the plates are rendered through `jsdom` + `@napi-rs/canvas` against the real
   `space/js/atlas.js`: `.tmp/shot/render.mjs` writes every `canvas[data-plate]` to a PNG,
   flattened onto `#05070f` (the canvas itself is transparent — the page paints the wash).
   All nine were looked at, twice; §3 of `docs/audits/AUDIT-v6.3-atlas.md` lists what the first
   pass got wrong.
2. **Pixel checks where "looks fine" is not enough.** The Moon's eight faces are verified by
   sampling a scanline through each disc: `none / 7 px right / 24 right / 41 right / full /
   41 left / 24 left / 7 px left` — mirror-symmetric, which is the test the first two attempts
   failed.
3. **83 DOM assertions** (`.tmp/shot/page.test.cjs`): the section exists, nine plates in order,
   `aria-label` and `role` on every canvas, `.is-wide` on exactly the two wide plates, four
   star chips with in-range indices, the routing entries, the chapter chain, the CMY of the
   rename (no `solvix` outside the one migration line, no `window.Solvix*`, no `solvix:`
   events), the migration's read/write/drop behaviour, and the CSS breakpoints.
4. **Type and contrast by reading the CSS**, because a canvas PNG cannot prove either: every
   colour pair on the page resolves to a token already audited in v6.1/v6.2, and the page adds
   no new colour.
5. **The screenshots** are in `docs/screenshots/v6.3/`.

---

## 7 · v6.4 — six more plates, and why these six

> **"Dig deeper in astronomy for dummies and other simplified astronomy books and researches to
> keep building the site."**

The atlas covered nine of the twenty-eight chapters with a plate. The second pass read the
chapter list again and picked the six gaps that a reader would notice, and that a beginner's book
spends real pages on:

| # | Plate | `data-plate` | Source chapter | Why it earns a plate |
|---|---|---|---|---|
| 10 | **Comets and meteors** | `radiant` | 07 Meteors and comets · 08 Tails | a shower is the Earth walking through a comet's debris — the radiant only makes sense as perspective |
| 11 | **The Sun** | `sun` | 17 The Sun's energy · 18 fate of the Sun | the core's 600 Mt/s and the 100 000-year walk of a photon out of it |
| 12 | **The planets** | `planets` | 11 Comparative planetology · 12 Rocky planets | the one thing every diagram lies about: scale. One axis, or it is a lie |
| 13 | **Galaxies** | `galaxies` | 21 Galaxies · 22 Cosmology | Hubble's three shapes, and the fact that the shape may not be the truth |
| 14 | **The life of a star** | `starlife` | 19 Star birth · 20 Star death | mass decides the ending: dwarf, neutron star, black hole, on one track |
| 15 | **Exoplanets** | `transit` | 23 Exoplanets | you never see the planet; you watch the star blink — a method plate, not an object plate |

Same rules as the first nine: drawn in code with the wing's own palette, a `figcaption` saying why
it matters, `role="img"` + a written description, English-and-numbers only inside the canvas, and
`#atlas` copy updated from "nine" to "fifteen" everywhere it was asserted.

The three that needed width are `lightyear`, `lens` and `planets`; `planets` is the new one — a
size comparison on one axis is unreadable in a 2-up column. The suite asserts the wide list is
exactly those three.

Extended verification (v6.4): **23 canvases** rendered and inspected (§3 of
`docs/audits/AUDIT-v6.4-falak.md` lists what the renders caught in the falak set; the six new
atlas plates were redrawn between one and four times each — the radiant fan covering its own
corner captions, the planets' scale dots crowding the legend, the star-life track's labels
colliding at the red-giant branch, and the transit dip being invisible at 1 % depth were all found
this way), and the suite grew from 83 to 172 assertions.
