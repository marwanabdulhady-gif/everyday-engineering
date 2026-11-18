# AUDIT v5.7 — one system for every control

**Request:** *"Continue on improving ui ux consistency of every single part in the site."*

The site had a design system (`css/style.css`) and an upgrade layer (`css/upgrades.css`) stacked on top of it. Both were good; neither was *the* answer to "what shape is a button", because each pass that added a control also added its own recipe. This pass measured the result, then collapsed it.

## What the measurement said

Computed styles sampled across `#/`, `#/lectures`, `#/lecture/1`, `#/heritage`, `#/lab`, `#about`
(1440×900, script: `.tmp/shot/audit-ui.mjs`, reports unique `height | radius | font-size | tracking` tuples per selector).

| Selector | Before | After |
|---|---|---|
| `.hud-btn` | **4 variants** — 26px/10px and 26px/11px, glass and ink | 2 (rest and pressed), 26px/11px |
| `.chip` | 14px, 7×15 padding, ink when pressed | 32px tall, 13px, ink when pressed |
| `.chips button` | 12px, 5×11 padding, **orange** when pressed | 32px tall, 13px, **ink** when pressed |
| `.model-card .canvas .tool` | 11.5px, its own background | 26px/11px, same glass as the HUD |
| `.story-play` | orange fill when pressed, `min-width: 78px` | ink fill when pressed, content width |
| `select` | 8px radius rectangle, 7×9 padding | 32px pill, chevron, `appearance: none` |
| `.search input` | 13px, 8×14 padding | 32px pill, 13.5px |
| `.live-tag`, `.lec-hero .meta .pill` | 10.5px and 13px | both 26px / 11px |
| micro-labels | 10.5–12.5px, five trackings (.10, .12, .14, .15, .16em) | 11px, `.14em` |
| focus ring | per-component (`outline`, `box-shadow`, `outline: none` on fields) | one `2px solid var(--orange)`, 3px off |

## What changed

**`css/consistency.css`** (new, loaded last, 260 lines) carries one token block and the five
house rules: one selected state (ink fill), one hover (orange outline, no movement), one pill in
two sizes (32px, 26px), one micro-label, one focus ring.

Beyond the controls:

- **The model toolbar is one bar.** Twelve loose pills in two ragged rows floated over the
  hardware on every model page. They are a single glass trough now, hugging its content and
  centred in the stage, with the status badge moved to the top of the frame where a status
  belongs. Same geometry in the lecture sidebar, the heritage teaser, the Lab and the compare
  slots.
- **The language switch is a two-cell control.** The knob was 24px in a 74px pill with both
  labels centred over the seam, so "EN" sat half on and half off the dark knob. Each cell is now
  half the pill, and in Arabic the knob travels the other way — it was crossing to the wrong cell
  in RTL.
- **The phone menu is opaque.** At 97% cream the hero headline still read through the panel.
- **The teaser stops shouting.** The heritage hero's part callouts collided with each other, with
  the model and with the card edge at 500px wide; the teaser shows the machine and the model page
  shows the parts. Its `Labels` toggle goes with them.
- **Story mode loses its state glyphs.** "Narrate ● / ○" and "Follow part ● / Whole model ○" put
  the on/off state in the label *and* in `aria-pressed`; the glyphs are gone from the markup, the
  dictionary and the runtime, so the ink fill is the only state signal — on every page.
- **The masthead stops being a window.** 78% opaque cream let a photograph scrolling underneath
  read as a grey slab with a visible corner wherever the backdrop blur was unavailable. 94%.
- **Two strings that fell through Arabic.** The home stats line and the "stories finished" note
  were built with numbers in them, so they missed the exact-match dictionary; they have dynamic
  patterns now. `Robotics Collection →` had no entry at all.

## Checks

- Screenshot pass at 1440×900 and 390×844 over `#/`, `#/lectures`, `#/lecture/1`, `#/heritage`,
  `#/lab`, `#about`, story mode and Arabic mode: no console errors, no 4xx, no overflow.
- `.tmp/shot/audit-ui.mjs` re-run after the change: the table above, column two.
- Space Wing suites unaffected: `page.test.cjs` 15/15, `worlds-assets.test.cjs` 10/10,
  `planets-runtime.test.cjs` 14/14.

## Still open

1. Part chips in the sidebar keep the casing the model data gives them (`Six systems` next to
   `STRUCTURE`). Normalising case would rewrite 36 models' part names; left as content.
2. `.btn` keeps two sizes on purpose — 50px for a page's primary action, 32px inside a panel
   (the compare bar). Both are now documented in the layer rather than inherited by accident.
3. Arabic covers the chrome, not the long-form lecture prose; that was true before this pass.
