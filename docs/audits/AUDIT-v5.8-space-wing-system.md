# AUDIT v5.8 — the Space Wing joins the control system

**Request:** *"Continue on improving ui ux consistency of every single part in the site especially the space part, open pr."*

v5.7 gave the main site one vocabulary (`css/consistency.css`). The Space Wing is a separate document
with its own stylesheet, so it never heard about it: every control there had been drawn by whichever
pass added it. This audit measures the wing the same way the main site was measured, then collapses
the result onto the same rules.

## What the measurement said

Computed styles sampled across `#home`, `#memory`, `#journey`, `#memory-worlds`, `#worlds`,
`#mission`, `#devices/<id>`, `#game`, `#quiz`, `#comic` (1440×900, script `.tmp/shot/audit-wing.mjs`,
reporting unique `height | radius | font-size | tracking | family` tuples per selector).

| Selector | Before | After |
|---|---|---|
| `.sm-btn` | 55px / 999px / 15px, lifts 2px on hover | 48px / 999px / 13.5px, glow only |
| `.world-tabs button` | 44px / 999px / 15px; selected = 30% blue + ring | 40px / 999px / 13px; selected = accent fill, dark ink |
| Space Memory `.sm-world-tabs` | 16px-radius box, Tailwind buttons, selected rewritten from JS | 999px track, 40px pill, one selected state |
| `nav a` | 44px inside a 14px-radius strip, 14–16px type | 40px inside a 999px track, 13px type |
| `.ee-back` | 44px / 999px / 12px, floats over page content | 40px chip in the bar (phones), or the breadcrumb link (desktop) |
| `.mis-tools a` (back links) | 44px / 12px / **.12px** tracking | 40px / 13px / .13px — same as every other control |
| `.snd-btn`, `.ee-menu-btn` | 44px circle | 40px circle |
| `.g-tag` (map label) | 39px / **10px radius** / Manrope 16.56px | 44px / **12px radius** / rows on the system |
| micro-labels | **9.5, 10, 10.5, 11px** — trackings `.02em` → `.22em` | 11px, `.14em`, mono, one rule |
| `#worlds h2` / `#quiz h2` | 44px at **+.44px** and 44px at **−.44px** | 40px, no tracking, both Michroma |
| `#mission-title` | 34px | 40px (page title) |
| `#comicTitle` | Bangers, letter-spacing 2px | Michroma page title (Bangers stays in the frames) |
| `.sm-scope h2` | 4 height variants (47 / 93 / 140px, one Bangers) | one size, one family |
| `#comicPrev/Next/Snd` | 44px Tailwind circles | 40px, the icon-button size |
| `.gm-card b` | 34px — as loud as the page title | 24px (`--fs-heading`) |
| `#quizOptions button` | Tailwind `rounded-xl`, utility-coloured states | `.quiz-opt` rows, `.is-ok` / `.is-bad` / `.is-dim` |

## The system, in the wing's colours

`<style id="ee-wing-consistency">` (loaded last) now carries the tokens and the house rules:

```css
--w-cta-h: 48px;      /* page actions */
--w-ctl-h: 40px;      /* controls: nav, tabs, tools, chips */
--w-ctl-h-sm: 32px;   /* in-panel buttons, meta pills */
--w-label: 11px;  --w-label-track: .14em;
--w-title: clamp(26px, 3.2vw, 40px);
--w-row-radius: 12px; --w-card-radius: 18px;
--w-ring: 2px solid #25b6ff;
```

- **one pill** — 48 / 40 / 32, radius 999, one border;
- **one row** — 12px radius, for answers, map tags and sensor labels;
- **one card** — 18px radius, for everything raised (`.sm-glass` was 20px, `.sm-surface` 24px);
- **one selected state** — accent fill, dark ink, on every tab strip and chip;
- **one hover** — outline and glow, no movement;
- **one micro-label** — 11px mono, `.14em`;
- **one page title** — Michroma, one size, no tracking;
- **one ring** — 2px accent, 3px off the edge.

## Defects found while measuring

1. **The back chip sat on the pages.** Fixed bottom-left at 44px, over the Journey chapter headings and
   beside Artifacts' own `← Journey` pill. Desktop: the breadcrumb is the link. Phones: the script
   moves the chip into the bar as one 40px round button.
2. **Page actions were half-cut at the fold** and their left-hand item sat in the chip's corner. The
   row is centred (`.sm-actions-end`), `#ee-main` ends in 96px of clearance.
3. **Space Memory's world switch was inert.** The buttons carried `data-sm-world="'moon')"` — a
   splice artefact with no handler. Restored, and `switchWorld()` toggles `is-on`/`aria-pressed`
   instead of assigning `className`.
4. **Three links pointed at `#explore`**, a route that does not exist (the section is `#worlds`).
5. **The quiz ran outside the system** — see the table; its states are semantic classes now.
6. **Journey chapter headings** were 48px in the UI face, louder than any page title: 32px Michroma.
7. **The Games menu** was top-heavy and left-aligned: centred, vertically composed, card titles 24px.
8. **Phone tab strips wrapped** their labels onto two lines: they scroll sideways now.

## Checks

- Screenshots: 1440×900 and 390×844 over every route plus the answered quiz, the Mars world switch and
  the phone menu. No console errors, no 4xx beyond the wing's own missing mascot PNGs and audio
  manifest (unchanged since v5.6), no fixed control on top of another, no overflow.
- Structure suite `.tmp/spacetest/page.test.cjs`: **54/54** — routes, ids, anchors, tokens, one
  selected state, one way back, the world switch, the action rows, the quiz classes, the comic title.
- The main site is untouched: the diff is `space/index.html` and `space/js/sm-v2.js`.

## Still open

1. The puzzle and hangar *play surfaces* keep their own utilities; their shells, buttons and segments
   are on the system now.
2. The worlds globe's map tags can sit flush with the edge of a 390px phone when a point is near the
   limb of the sphere.
