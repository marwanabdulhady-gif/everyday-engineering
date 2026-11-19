# AUDIT v6.1 — the wing knows where it is

**Request:** *"Continue on improving ui ux consistency and navigation of every single part in the
site especially the space part."*

v5.7–v5.9 made the two halves look alike, v6.0 made the comic findable. This pass is about **where
you are and what you can press next** — the other half of consistency, and the half that shows up
only when the window is the wrong width or the page is the wrong depth.

Everything below was measured in a real browser (1440, 1280, 1024, 940, 900, 861, 390 × ~860) before
being changed.

## 1 · The strip was clipped on every laptop under ~1130px

The wing's masthead carried eight names. They need **564px** of their own; the strip only collapsed
into a menu at `max-width: 860px`. Between 861 and 1130 it simply ran out of room:

| viewport | strip width it got | width it needed | result |
|---|---|---|---|
| 1280 | 705 | 564 | fine |
| 1130 | 555 | 564 | 9px short |
| 1024 | 445 | 564 | **six of eight names cut** |
| 940 | 365 | 564 | **clipped** |
| 900 | 325 | 564 | **clipped** |
| ≤860 | — | — | became a menu |

A 1024×768 laptop is not an edge case. The strip now collapses at **1139px**, which is the first
width at which it demonstrably fits.

## 2 · The phone menu was a poem, not a menu

Same document, 390px, menu open:

| | Before | After |
|---|---|---|
| surface | `rgba(12,15,13,.97)` + blur, page reading through it | `#0b0e0c`, opaque, page dimmed behind it |
| rows | centred, 41px tall | left-aligned, 52px minimum |
| dividers | none | one hairline per row, like the site's sheet |
| shape | floating 14px card, 10px inset | sheet off the bar, `0 0 18px 18px`, full width |
| the site's five collections | a two-column grid, names ellipsised | one column, same rows as everything else |
| grouping | none | `Space Memory` · `The Wing` · `Everyday Engineering` |
| current page | a tinted row | a tinted row with the accent rule on its edge, plus `aria-current` |
| pressing a row | nothing — the sheet stayed open over the page it had just opened | closes the sheet, and so does a press on the dimmed page |

The main site's own phone menu has been a cream sheet with left-aligned rows, hairlines and an
EN/AR group since v5.x. The wing's is now the same menu in the wing's ink.

Before → after: `docs/screenshots/v6.1/menu-before-phone.png`, `menu-after-phone.png`,
`menu-after-900.png`.

## 3 · The strip disagreed with the chapter chain

The wing's pages are numbered: **01 Journey · 02 Artifacts · 03 Quiz · 04 Comic**, with Memory as the
index. The nav read `Home · Memory · Journey · Artifacts · Explore · Games · Quiz · Comic` — the two
tools sat in the middle of the chapter run. Reordered to
`Home · Memory · Journey · Artifacts · Quiz · Comic · Explore · Games`.

The chain at the foot of each page then had three wrong ends:

| page | before | after |
|---|---|---|
| Journey (01) | `← Back to Memory` / **Explore the worlds →** | `← Memory` / **Artifacts →** |
| Artifacts (02) | `← Journey` / *Take the quiz →* | `← Journey` / **Quiz →** |
| Quiz (03) | **← Worlds** / `Comic →` | **← Artifacts** / `Comic →` |
| Comic (04) | `← Quiz` / *Back to Memory →* | `← Quiz` / **Memory →** |
| Explore | *(nothing — dead end but for the strip)* | `← Memory` / **Games →** |

## 4 · "Home" was lit while you stood in the Comic

Three routers paint the strip (`showMerged`, `paintRoute`, `lightTab`). `lightTab` fell back to
`'home'` for any fragment it did not recognise — and Space Memory's fragments are not routes the
SOLVIX router knows. So the marker depended on which router painted last: at 390 it landed on Comic,
at 1024 on Home, for the same URL.

`lightTab` now reads the fragment's first segment and matches it against the strip, which also makes
a deep link (`#comic/mars/0/comic`) mark its own page. All three painters set `aria-current="page"`.

Verified at 1280, 1024 and 390 for all nine fragments: one marked item, and it is the page on screen.

## 5 · The Memory index listed a chapter that does not exist

Its four cards read `01 Story · The Journey`, `02 Archive · Explore Worlds`, `03 Check · Mission
Quiz`, `04 Read · Marv's Comic`. Chapter 02 is **Artifacts** — which had no card at all, and the card
sitting on 02 pointed at Explore. The index now reads:

`01 · Story — The Journey` · `02 · Archive — The Artifacts` · `Explore — Fly the Worlds` ·
`03 · Check — Mission Quiz` · `04 · Read — Marv's Comic`

The tool card is deliberately unnumbered, so the chapter numbers on the cards and the chapter numbers
on the pages finally agree.

## 6 · The main site had the same gap, in reverse

Fourteen heritage and twenty-four robotics lectures have ended with
`← All 14 heritage models` since v5.x. The **thirty-six core lectures** — the ones the whole site is
built on — had only a previous/next pager. They now carry `← All 36 lectures` → `#/lectures`.

## 7 · "Main site →" always went to the front door

A reader who left `#/heritage` for the wing and pressed *Main site →* landed on the hero and had to
find Heritage again. The `Referer` header cannot help — fragments are stripped from it — so the main
site now writes its current hash into `sessionStorage` as it hands over, and the wing reads it back
into both "Main site" links (header, and the menu's Everyday Engineering group).

Measured round trip: `#/heritage` → wing → *Main site →* → `#/heritage`, with the Heritage item
marked current.

## Files

| file | change |
|---|---|
| `space/index.html` | strip order + group headings; menu breakpoint 1139px; phone sheet rebuild (surface, rows, dividers, groups, scrim, current-row rule); `lightTab` reads the fragment; `aria-current` in all three painters; chapter chain and Explore footer; Memory index card; `ee:from` handshake |
| `js/app.js` | `← All 36 lectures` on core lecture pages; notes the page it hands to the wing |
| `docs/plans/COMICS-PLAN.md` | unchanged — the comic plan stands |

## Verification

- `node page.test.cjs` → **29 passed, 0 failed** (structural: order, breakpoints, panel rules,
  capture-phase close, chain hrefs, marker logic, aria-current, both handshake halves, main-site
  collection link, plus the standing no-duplicate-ids and no-dangling-anchor checks for both
  documents).
- Route sweep, 15 routes across both apps at 1280: every route marks its own nav item, every title
  is its own, zero page errors.
- Phone menu open at 390 and at 1024: rows 52px, no overflow, page dimmed, current row marked.
- Strip at 1280: 705px wide, no overflow, eight names in reading order.
- Screenshots: `docs/screenshots/v6.1/`.

## Deliberately not changed

- The main site's masthead still collapses at 900px. Its nav fits at every width down to 901 (787px
  of items, 940 viewport measured without overflow); the wing's did not. Different item counts,
  different thresholds — each measured, neither clipped.
- No new colours: the panel reuses `--cream`, `--cream-dim`, `--site-line`, `--orange`.
- Games keeps no end-of-page row: it is a game shell with its own menus, and a page footer inside a
  live run would sit against the run's own controls.
