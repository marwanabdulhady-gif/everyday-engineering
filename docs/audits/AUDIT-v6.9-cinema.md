# Audit — v6.9 · the cinema

**Request.** *"Use the repos to push all of our 3d models and our ux experience to a whole unique super
mind blowing level."*

**Verdict.** The corridor is now a shot rather than a diagram: it banks, it streaks, it pulses, it
vignettes, and it can take the whole screen and play itself. The models got nothing new beyond v6.8's
poster — not for want of trying, and section 4 says exactly what was tried and why it was thrown away.

---

## 1 · What the list gave the camera

None of the repositories can be shipped here (WebGL, bundles, game loops), but three of them describe a
camera this plate did not have:

| Source | Property | Where it lands |
|---|---|---|
| **three.js `OrbitControls`** | damping, and a roll term in the view basis | the bank: screen axes rotate about the direction of travel by up to 7.5° |
| **deck.gl controllers** | speed is a rendering input, not just a position | focal length scales `1 − 0.13·speed`; streaks switch on above 0.06 |
| **`ecctrl` / Rapier demos** | momentum that survives the input | the tour keeps swinging after the frame it was told to |

The physics of the effect is one sentence: in a perspective projection, every point that moves away from
the camera moves *radially away from the focus of expansion*. Project one point ahead on the axis and
430 static dots become motion lines, for one division each. That is why the streaks were cheap enough to
keep.

## 2 · The six changes, and what each one is for

1. **Bank.** A corridor that slides is a diagram seen at an angle. A corridor that banks is a place you
   are moving through. `state.roll` is clamped to ±0.13 rad and only exists while the tour is turning.
2. **Lens opening with speed.** Widening the field at speed is the dolly-zoom trick: the near rings
   accelerate off the edges while the far end stays put, which reads as *fast* rather than as *zoomed*.
3. **Dust streaks.** Constant-width dots read as a static starfield at any speed. Streaks anchored at
   the focus of expansion read as travel, and the dot kept at the head keeps the field dense.
4. **Arrival pulses.** Clicking a ring already selected it; flying through one did not acknowledge
   anything. A 760 ms white flash and bloom makes the tour self-narrating.
5. **Vignette.** Shallow (46 % at the corner), applied *before* the manifest so the type stays crisp.
   Without it the plate reads as a wide flat rectangle; with too much of it, as a dim one. The value was
   tuned twice — 80 % was tested and rejected as gloom.
6. **Cinema.** Full screen is the difference between a figure on a page and a thing you watch. The keys
   (`space`, `← →`, `Home/End`, `F`) are printed inside the full-screen frame, not in a help dialog, so
   they are discoverable at the moment they are needed.

## 3 · The swing, and why the rest state is untouched

During the tour, yaw and pitch wander on slow sines (`0.26·sin(11.5u)`, `0.05·sin(7.1u)`) and the bank
follows the derivative. On stop, `state.yaw`/`state.pitch` are restored to the exact values the reader
had before pressing Play. Nothing about a still frame changes: `corridor.png` at rest differs from v6.8
only by the vignette and the playhead.

## 4 · The models: what was tried, and what was thrown away

The honest problem: `detail-viewer.js` is a minified three.js build, and this harness has no WebGL. Any
change to lighting, materials or camera framing inside it is unverifiable by the only method this
repository trusts — rendering a frame and looking at it.

So I tried to improve what *can* be verified: a **plan of each machine, read out of its own .glb**. glTF
needs no decoder for this: every mesh primitive records the min/max of its vertices, so walking the node
tree, composing TRS matrices and transforming the eight corners of each accessor gives world-space
bounding boxes. I wrote the reader (header, JSON chunk, node walk, 4×4 column-major maths), the convex
hull fill, the depth sort, the ground line. It ran: **157 boxes for the Lunar Module, 119 for
Perseverance, 12 for Viking**, and the numbers are real (Perseverance 2.70 × 2.21 × 3.11 model units).

It looked like a birdcage. These assets carry large shell primitives — five boxes of 5.81 × 1.89 × 5.81
dominate the Lunar Module — so the drawing was a lattice of giant rectangles with the machine lost inside
it. I tested fills, hulls, depth shading and dense wireframes; none of them fixed the fact that *the data
is bounding boxes, not surfaces*. Rather than ship a fallback that looks broken, I deleted the module.

**What that means:** the models' upgrade this pass is the v6.8 poster card and nothing else. If you want
the stage itself pushed — lighting, exposure, a turntable that keeps its angle per machine, a camera that
frames each model the same way — that is a change I can write precisely but cannot *see*, and this
repository has spent six versions refusing to ship what it cannot see. Say the word and I will write it
with that caveat, or open it as a follow-up after you look at one build.

## 5 · Found on the way

`ageText` printed **"0.0 kyr"** for anything from one year to a century — a wart that only became
visible because the tour now stops at arbitrary points, not at stations. Fixed: years up to ten, then
kyr.

## 6 · Evidence

- `.tmp/shot/page.test.cjs` — **335 assertions** (319 before).
- `.tmp/shot/timelinecheck.mjs` — 30/30.
- `.tmp/shot/cinecheck.mjs` — renders the three cinematic states through `__TIMELINE_STATE__`, so the
  bank, the streaks and a pulse are all reproducible frames rather than a claim.
- `docs/screenshots/v6.9/`: `corridor`, `cine-slow`, `cine-fast`, `cine-pass`, `narrow-corridor`.
