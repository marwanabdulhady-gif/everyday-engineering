# AUDIT v5.9 — the Space Wing speaks the site's language

**Request:** *"vesta and ceres look redicoloussssssssssss"* · *"still the space wing feels seperate
than the main website, it doesn't give a better ux feeling"*

v5.8 gave the wing one control vocabulary — but it was still the **wing's** vocabulary. The main site
is cream paper, ink, a single orange accent, Space Grotesk over DM Sans, hairlines and a plain text
nav. The wing was a near-black page with cyan everything, Michroma headlines, a pill trough for
navigation and a glow on every control. Consistency of *parts* is not continuity of *product*; the
reader felt the difference, and was right.

This pass does two things: it finds why two worlds were not wearing their own surfaces, and it puts
the site's voice on the wing's stage.

## 1 · The two worlds

Both defects were in `space/js/planets-extra.js`, and neither was visible in CSS.

| Symptom | Cause | Fix |
|---|---|---|
| Vesta and Ceres were grey, blurred and cratered like the Moon | Every texture cloned from the Moon shared **one** `Source`. This three.js build has no `Source.clone()`, so `texture.image = photo` wrote over every world; once the relief loaded, Vesta wore `vesta-normal.png` **as its colour map**. | `detach()` gives every world a source of its own before anything is painted into it. |
| The surface stayed flat and soft even once the right image was in | A texture that has already been drawn keeps the shape of the image it was first uploaded with: swapping the 4×4 stand-in for the 2048 photograph updated the base level but not the mip chain, so the sphere sampled a 1×1 average. | `repaint()` builds a **fresh** texture when the photograph (and the relief) arrives, so it is uploaded once, whole. |
| A grey saucer behind every world | The bundle's halo is a flat disc of colour on a plane 2.9× the sphere. | A soft ring texture, placed from the sphere's own radius, and **no glow at all on airless worlds** (Vesta, Ceres, the Moon). Jupiter keeps a thin warm rim. |
| The sphere ran into the fold; its label sat on the bottom edge | Stage sized `52vh`. | `46vh` — the world sits inside the page with room under it. |

Measured before → after on `#worlds`, Vesta selected, 1440×900:

| | Before | After |
|---|---|---|
| Surface actually on the sphere | the Moon's 512×256 map, then the Vesta normal map | `vesta.jpg`, 2048×1024, with its own relief |
| Sphere | 468px, bottom at y=848 (52px above the fold) | 414px stage, bottom at y≈794 |
| Halo | flat disc, hard edge, visible as a plate | none (airless) |
| Page title | clipped by a 126px masthead | masthead 66px, title at y=99 |

## 2 · The site's voice

| | The wing before | The site | The wing now |
|---|---|---|---|
| Display face | Michroma (+ Bangers on one title) | Space Grotesk 500, `-.035em` | Space Grotesk 500, `-.035em`; Bangers kept inside the comic only |
| Body face | Manrope | DM Sans 17/1.62 | DM Sans 17/1.62, `@font-face` from `assets/fonts/` |
| Accent | cyan `#25b6ff` on everything | one orange `#e96b42` | orange: eyebrow dash, current page, hero's second word, focus |
| Eyebrow | 11px mono `.14em` cyan + cyan dash | 12.5px `.16em` muted + 26px orange dash | the site's recipe, verbatim |
| Masthead | wing logo, breadcrumb, pill-trough nav, no way home on phones | `✳ Everyday Engineering`, plain links, orange rule under the current page, one bordered action | `✳ Everyday Engineering` (the way back) · `SPACE WING` · plain nav with the orange rule · `Main site →` |
| "Selected" | accent wash + ring, three variants | ink on paper | cream paper with dark ink in it, one rule |
| Primary button | cyan gradient, glow, lifts | `.btn` — cream/ink | cream paper, ink text, no lift |
| Surfaces | blue-black glass, 18px, neon glow | paper, hairlines, soft shadow | 14px, cream hairline, one soft shadow |
| Leftovers | cyan score, blue progress bar, emerald status words, neon game cards, cyan CTAs, blue assistant | — | all in the same paper |

### Way back

The breadcrumb link and the floating phone chip were two solutions to one problem. The brand is now
the parent site on both: `✳ Everyday Engineering` → `../`, with `SPACE WING` naming the section. The
chip, the crumb and the script that moved the chip into the bar are gone; the test suite asserts the
new contract.

## 3 · What was deliberately kept

- The 3D, the starfield, the comic's own art direction and the belt rocks (dimmed to 50% behind the
  globe). The wing is still allowed to be dark — it is the *chrome* that now belongs to the site.
- The wing's roomier control heights (48 / 40 / 32 rather than the main site's 50 / 32): the sizes
  were settled in v5.8 and read well on a page this tall.
- Part chips keep their data casing; Arabic covers chrome only (carried over from v5.7).

## 4 · Verification

- `node page.test.cjs` — **65 passed, 0 failed** (5 new checks on `planets-extra.js`: own sources,
  fresh texture on load, repainted relief, the measured halo ring, airless worlds).
- Shots at 1440×900: cover, memory, journey, artifacts, explore (Moon, Mars, belt, Jupiter, Vesta,
  Ceres), games, quiz, comic, assistant panel. Shots at 390×844: memory, worlds (tab strip wraps),
  quiz.
