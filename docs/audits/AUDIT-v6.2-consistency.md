# AUDIT v6.2 — two halves that finally read as one site

**Request:** *"Continue on improving ui ux consistency and navigation of every single part in the
site especially the space part."*

v6.1 fixed where you are and what you can press next. This pass went through the same wing page by
page and asked a narrower question: **if you landed here from the main site, would anything tell you
this page was made somewhere else?** Six things did.

Everything below was measured in a real browser at 1280 × 1000 (and re-checked at 390 for the menu).

## 1 · Six of the eight wing pages had no `h1`

Measured with a heading-outline sweep over twelve routes:

| route | h1 before | h1 after |
|---|---|---|
| `#home`, `#memory` | 1 | 1 |
| `#journey` | **0** | 1 (`The Journey`, screen-reader only) |
| `#memory-worlds` | **0** | 1 (`Choose a Destination World`) |
| `#quiz` | **0** | 1 (`Test Your NASA Knowledge`) |
| `#comic` | **0** | 1 (`The Comic Shelf`) |
| `#worlds`, `#game` | **0** | 1 each |
| `#mission`, `#soon` | h2 only / empty | 1 each |

The page titles were `h2`s carrying Tailwind classes (`font-nasa text-3xl sm:text-5xl text-white`)
rather than the wing's own `.sm-page-title` rule, so they were both the wrong level *and* the wrong
typeface. They now use the one title rule the rest of the wing already had.

Two `<section aria-labelledby="…">` elements pointed at ids that did not exist (`journey-title`,
`mw-title`), so their accessible name was empty. Every wing section now names a heading inside
itself, and the quiz question is a `role="heading" aria-level="2"` paragraph so it does not drag the
page-title styling in with it.

## 2 · The quiz told the eye nothing and the ear less

The quiz marked a right and a wrong answer with colour and a tick only. Options now carry
`aria-pressed`, the bar is a `progressbar` with a live `aria-valuenow`, the options are a labelled
`group`, and the feedback line is `role="status" aria-live="polite"`.

The page's badge also said **05 — MISSION CHECK ASSESSMENT** while the eyebrow above it said
**Chapter 03**; the "05" was left over from a six-page wing that has not existed since v5.9.

## 3 · A class selector was beating every button rule

The v5.9 theming pass maps the old Tailwind fills onto the site's tokens:

```css
#ee-main [class*="bg-nasa-blue"] { background: var(--site-surface); color: var(--cream-dim); }
```

`#ee-main` + an attribute selector is **(1,1,0)** — stronger than `#nextQuestionBtn` at (1,0,0). So
every `bg-nasa-blue` button in the wing rendered as a 4% chip with 64% text: the quiz's **Next
Question**, the AI help button and the restart button were all near-invisible on the dark page. The
mapping now excludes `button` and `a`, and the text mapping excludes `button`, so a cream-filled
button keeps its ink label. Measured before/after on `#nextQuestionBtn`:

| | background | colour |
|---|---|---|
| before | `rgba(246,245,236,.043)` | `rgba(246,245,236,.64)` |
| after | `rgb(246,245,236)` | `rgb(37,50,43)` |

A contrast sweep over all eight wing pages (every button, link and paragraph against its real
backdrop) is now clean apart from the decorative gradient fill in the home hero.

## 4 · One keyboard ring, everywhere

The wing had four focus treatments: a global `#70B5FF`, `--w-ring: #25b6ff`, an orange
`--w-ring: #e96b42`, and a cyan menu button. The menu button now uses `--w-ring`, the blue global is
gone, and fields, selects, textareas and `summary` answer the keyboard exactly as buttons do — which
is what the main site has done since v5.9.

## 5 · Pages ended in different places

| page | had an end row | now |
|---|---|---|
| Journey | `← Memory / Artifacts →` | unchanged |
| Artifacts | `← Journey / Quiz →` | unchanged |
| Quiz | `← Artifacts / Comic →` | unchanged |
| Comic | `← Quiz / Memory →` | unchanged |
| Explore | `← Memory / Games →` | unchanged |
| Games | **nothing** | `← Explore / Memory →` |

The games menu was the last page you could only leave by the strip.

Page order was also wrong in two places: the comic's front door card sat **above** the page title it
belongs to, and Explore and Games had no eyebrow while every other page did. Both fixed, and the
Explore standfirst no longer repeats its own title ("Explore by Worlds — Explore by worlds and the
real places…").

## 6 · The journey diagram never opened

`#sm-breakupScene` is `display:none` until its page is routed in, so the load-time
`getBoundingClientRect()` was all zeros, the check failed, and the eight separated pieces stayed at
`opacity:0` until the visitor happened to scroll — which on a phone they never do. It is an
`IntersectionObserver` on the scene itself now, so the pieces are there when the page arrives.

Two other defects were hiding behind it:

* the scene was renamed to `#sm-breakupScene` but the CSS that gives the core its 64px circle still
  said `#breakupScene`, so the "CORE" label was a bare word at the centre;
* `js/sm-v2.js` carried a second copy of the scroll handler that added a class no stylesheet
  defines (`sm-breakup-active`), and set the craft transform twice per scroll event. Removed.

## 7 · The last cyan chrome

The mission stage's overlay was the only place in the wing still using the pre-v5.9 look: a cyan
world label, a cyan standfirst, a cyan-glow `Read about it` pill and a blue `← Explore by Worlds`
chip. It is cream and paper now, like every other page.

The games standfirst had the same problem (`.pz .sub` kept the old cyan), and `text-gray-300` had no
theming rule at all while `text-gray-400` did — so standfirst paragraphs came out cool grey next to
the cream headings.

## 8 · The main site's own grey was under AA

The same contrast sweep over the six main-site routes found the site's secondary grey failing
everywhere it was used at body size: `--muted: #778079` is **3.73:1** on cream, where AA wants 4.5.
That grey is the masthead nav, every card's second line and every standfirst in the collection
pages. It is **#666f68** now — the same grey two steps darker, **4.7:1**, visually almost the same
shift.

Two smaller things were fixed with it: the masthead's inactive language cell (`3.73:1` at 11.5px)
and the nav links, both of which now use the darker grey rather than the body tone. The only text
the sweep still flags is decorative — the `✳` mark, the cream-on-ink language knob the sweep cannot
see behind — plus the small accent numbers on the lecture cards (3.1:1), which sit beside a full
title rather than carrying meaning on their own.

## Verified

* `node .tmp/spacetest/page.test.cjs` — **47 passed, 0 failed** (18 new v6.2 assertions).
* `node final.mjs` — 14 routes, correct title, nav highlight and page per route, `ERRS []`.
* `node navmark.mjs` — 9 routes × 3 widths: `.on`, `aria-current` and `.page.on` agree.
* `node chain.mjs` — end rows and the strip as tabled above; strip 705px at 1280, no overflow.
* `node a11y.mjs` — exactly one `h1` on each of the 12 swept routes.
* `node v62contrast.mjs` / `v62contrast-site.mjs` — no text below WCAG AA against its real backdrop
  on any wing or main-site page, apart from the decorative marks noted in §8.
* `node links.cjs` — 219 ids in the wing, 0 dangling hash links, 0 missing files.

Screenshots: `docs/screenshots/v6.2/`.
