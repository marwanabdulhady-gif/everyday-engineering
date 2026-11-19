# The comic shelf — what is there, and what comes next

The Space Wing's comic is not one book, it is a shelf: **3 worlds × 2 stories × 2 formats**
= 6 comics and 6 videos. The shelf has always been in the app (`space/js/sm-comic.js`,
`#comic`); what was missing until v6.0 was any way to *see* it — the three world cards
rendered as three bare words, the only finished comic sat three clicks behind them, and the
first paint threw an exception that left the page's own heading frozen on "Choose a World".

This file is the plan for the five empty slots. It is deliberately concrete: every slot
already exists in code as an object with two empty fields.

## Where the shelf stands (v6.0)

| World | Story | Comic | Video |
| --- | --- | --- | --- |
| The Moon | 1 | — *planned* | — *planned* |
| The Moon | 2 | — *planned* | — *planned* |
| Mars | 1 · Marv's Mars Mission | ✅ **Marv's Comic Book**, 15 pages | — *planned* |
| Mars | 2 | — *planned* | — *planned* |
| Deep Space | 1 | — *planned* | — *planned* |
| Deep Space | 2 | — *planned* | — *planned* |

Marv's book is the Drive folder's own `comic.html` comic: `images/comic-01.jpg` …
`comic-15.jpg`, 3.5 MB, byte-identical to the Drive originals and already in
`space/images/`. Nothing was missing from the site — it could not be *found*. That is now
fixed:

- a **front door** on `#comic` ("Read it now · Marv's Comic Book · 15 pages →") that opens
  the reader in one click;
- the world cards are **cards again** (they were styled as `.world-card`, the markup says
  `.sm-world-card`), each with an honest label: *1 comic · 15 pages* / *Two stories · in the
  works*;
- **deep links**: `#comic`, `#comic/mars`, `#comic/mars/0`, `#comic/mars/0/comic`. The Memory
  archive's "Marv's Comic" card and the home page's "Read the comic" button now point
  straight at the reader;
- the reader **fits the screen** (the book is 1.5× its width, so a flat 430 px made it taller
  than a laptop viewport and hid the arrows).

## How a slot gets filled (the only edit a new comic needs)

`space/js/sm-comic.js` → `STORIES[world][story]`:

```js
{ title: 'The Day It Rained on Mars', blurb: 'One sentence, shown on the story card.',
  comic: { title: 'The Day It Rained on Mars',
           images: seq('mars2', 15),          // space/images/mars2-01.jpg … mars2-15.jpg
           alts:  ['Cover', 'Page two', …] }, // 15 entries, one per page, for screen readers
  video: { title: 'The Day It Rained on Mars', src: '' } }   // '' = "Coming soon"
```

That is all. The shelf label, the world meta line, the "coming soon" state and the reader
itself are all derived from the data — no other file needs to know a new comic exists.

**Asset rules** (matching what ships today): portrait 1024×1536 JPEG, page 01 *is* the cover,
numbered with two digits, ~200–280 KB per page (≈3.5 MB per 15-page book), all in
`space/images/`, all listed in `alts`. Commit the pages with the code that points at them.

## The five comics, in the order to make them

1. **Moon · Story 1 — "One Small Step"** (12 pages, 1969 newsprint)
   Eagle's descent, the 1202 alarm, the last thirty seconds, the footstep, the flag, the
   plaque, the return. Hangs off the wing's two lunar modules and gives the Moon card its
   first book. Style: halftone newsprint + mission-patch green, deliberately *not* Marv's
   1928 pulp cover.
2. **Mars · Story 2 — "The First Flight"** (15 pages, Marv's continuity)
   Ingenuity's four-foot hop, told from Marv's point of view as the rover who carried the
   helicopter to the airfield. Reuses Marv's cast and palette, so the second Mars book looks
   like it belongs on the same shelf as the first.
3. **Deep Space · Story 1 — "The Note in a Bottle"** (18 pages, 1970s paperback sci-fi)
   Voyager: the Grand Tour, the Golden Record, the Pale Blue Dot photograph, and the fact
   that both machines are still talking. Longest book on the shelf, because the story is.
4. **Moon · Story 2 — "The Robot That Went First"** (12 pages, same newsprint as Moon 1)
   Surveyor and Luna 9 proving the ground was safe to stand on — the story the Explore page
   already tells in one line ("the robots that proved the ground was safe").
5. **Deep Space · Story 2 — "Somebody Else's Sky"** (15 pages)
   New Horizons at Pluto: the nine-year cruise, the four-day encounter, the images nobody
   had ever seen. Closes the shelf with the newest book.

## The six videos

The video slot is the same story in motion, not a separate production. Recommended route,
cheapest first:

- **Pages-as-film** (all six): cut the finished comic's pages into a 45–60 s 16:9 piece with
  slow push-ins on each panel, a title card and the page-flip sound already in
  `space/audio/`. One afternoon per book, no new art.
- **Audio-led** (Marv first): the same cut with a narrated voiceover, once the narration
  script exists — Marv's book is the one readers already know.

`videos/<slot>.mp4` + optional `poster: 'images/<page>.jpg'` on the story object; the
"Coming soon" card becomes a player with no other change.

## Definition of done, per slot

- Pages numbered, compressed, in `space/images/`, `alts` complete (15 entries for 15 pages).
- `STORIES` entry filled; `seq()` prefix unique across the whole wing (`comic`, `mars2`,
  `moon1`, `moon2`, `deep1`, `deep2`).
- Shelf label flips from *in the works* to *1 comic · N pages* with no code change.
- Reader checked at 1440×900 and 390×844: book and arrows both above the fold.
- Deep link opens the right page: `#comic/<world>/<story>/comic`.
- Screen-reader pass on the reader: every page announces its own alt text.
- `node page.test.cjs` in `.tmp/spacetest/` still green.

## Sequence

Moon 1 → Mars 2 → Deep 1 → Moon 2 → Deep 2, then the videos in shelf order. Two books per
work pass is the right rhythm: it keeps every pass reviewable and lets each new world card
change state (in the works → a real count) as a visible win.
