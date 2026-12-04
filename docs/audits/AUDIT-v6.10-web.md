# Audit — v6.10 · the web, simulated

**Request.** *"Dig deeper and improve the 3d models and simulation more, improve the whole ui ux
experience."*

**Verdict.** The page now runs a simulation rather than illustrating one: 55,480 particles, a seeded
Zel'dovich displacement field, five statistics computed from the same pass that paints the pixels, and a
caveat printed where the physics runs out. The UI items are small and real (hover, the passing caption,
keyboard orbit, plate order). The models got the control layer and not the mesh, and section 5 says why
that is still the right trade.

---

## 1 · Why the Zel'dovich approximation, and not N-body

The request was *simulation*. A real gravity solver in the browser is possible — `pandakingpunc`,
`dforero0896/cosmic_web_explorer` and every GPU particle demo in the supplied list does a version of it —
but it needs a force solver, a timestep, softening, and either a GPU or a worker; and it needs to be
**verified**, which in this harness means being able to say what number should come out.

The Zel'dovich approximation gives a web for one reason worth stating plainly: in one dimension, a
particle that moves in a straight line along a fixed displacement field *is* the exact solution before the
first caustic. There is no free parameter to tune until it looks right, the answer is a closed form, and
the place where it stops being true is a specific, computable event — the Jacobian of the displacement
going to zero. That makes it the rare visualisation whose every claim can be checked:

| Claim on the plate | How it is checked |
|---|---|
| 55,480 particles | `SIM.N === 55_480`, `NW·NH` asserted separately |
| the same web every visit | the field is rebuilt in the same test and cell 40 must match to 1e-9 |
| all particles inside the box | every `px`, `py` is asserted `0 ≤ x < NW` |
| nothing is lost in the paint | the painted field sums to 55,480 ± 0.5 |
| contrast rises with growth | σ(0.35) < σ(0.6) < σ(1.0) < σ(1.4), asserted as a chain |
| voids empty out | void fraction 1 % → 4 % → 21 % → 36 % |
| nodes get denser | peak 2.2× → 4.6× → 11.9× → 12.0× |

The last row is the interesting one. Peak overdensity **stops rising** between growth 1.0 and 1.4
(11.9× → 12.0×) while the void fraction keeps climbing (21 % → 36 %). That is not a bug in the render; it
is the approximation folding — particles pile onto the caustic, the brightest cell saturates, and the
material continues to drain into the filaments. The plate's orange caveat exists because of that number.

## 2 · The scale, derived rather than chosen

`gradcheck.mjs` differentiates the generated displacement field on the grid and reports

```
rms |psi| 14.199   mean |grad| 1.3067 /cell   max |grad| 4.81
```

A caustic is the zero of the Jacobian, `1 − g·∂ψ/∂x = 0`, so with a mean gradient of 1.31 per unit of rms
displacement, the first crossing at growth 1 needs a displacement of about `1/1.31 = 0.76` rms units. The
field is scaled to **3.4 cells** of rms displacement, which puts the fold at growth ≈ 1.0 — the plate's
*today* — and the slider's far end (1.6) honestly past it. The number is in the code as `scale = 3.4 /
rms`; the audit records where 3.4 came from so it can be re-derived.

## 3 · The three bugs

**Units.** The first version put `k` in cycles across the box; the shortest mode reached ~14 rad per cell,
so the field was uncorrelated pixel to pixel and every particle wrapped several times through the box.
The picture was mush and, worse, the statistics were still plausible. Fixed by `k = 2π/(12 + pow(rnd,1.15)
· 90)` — wavelengths of 12 to 102 **cells**.

**Mass.** The density grid is 95 × 60 read off a 380 × 146 particle grid — a factor of four per axis. The
downsample *averaged* the four children rather than summing them, so four fifths of the mass vanished and
every growth reported a 98 % void fraction. Mass conservation is now an assertion, not an assumption:
sum of the painted counts must equal 55,480.

**The lattice.** A perfectly regular seed grid shows its own grid. At 55k particles and 2.6 px per cell the
moire read as woven fabric, and it survived every colour tweak. Jittering each seed by up to ±0.46 cell
removed it and cost nothing physically — N-body initial conditions are not a lattice either.

## 4 · A harness that lied

`simtune.mjs` was written to sweep parameters and pick the best-looking field. It printed *identical*
statistics for five very different parameter sets, because it reimplemented the field instead of calling
`buildWeb()`. This is the second time in this project that a standalone tuning script has produced
confident, meaningless numbers (the first was a bin-counting density that ignored mass). The rule that
came out of it: **a tuning harness must call the shipping code path**, which is why `webstat.mjs` loads
`timeline.js` into jsdom with a real canvas and calls `WingTimeline.web.build()` before printing anything.

## 5 · The 3D models — unchanged, and why

`space/js/detail-viewer.js` is a minified three.js bundle and the harness has no WebGL, so a change to
materials, lighting or geometry cannot be seen, let alone verified, by the only method this repository
trusts (render a PNG and look at it). Two alternatives were considered and rejected:

- **A bounding-box plan per model**, generated by parsing the .glb chunk by chunk. It works — the reader
  is ~90 lines and the Lunar Module has 157 boxes — but the picture is a birdcage, because these assets
  carry large shell primitives that dominate the drawing. Tried in v6.9, deleted.
- **Editing the bundle blind**, on the theory that a small lighting change is low risk. Rejected: "low
  risk" is not the same as "checked", and this project's rule is that every drawn number is checkable.

What did change is the **layer above** the canvas, where a change can be tested: the model canvas is now
focusable, declares `aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown"`, and the arrow keys orbit
the camera around the same target OrbitControls uses — the offset is converted to spherical coordinates,
the polar angle is clamped to 0.22 rad from each pole, and the camera is put back and re-targeted. That
closes the one interaction on the page that a keyboard could not reach.

## 6 · The routing bug, and why no test saw it

Reported after the preview went up: *the Falak page and the Deep Time page do not show.* They never
had, since v6.4 and v6.5.

The wing routes in two places. Its own router paints `home`, `worlds`, `mission`, `game` — and **defers**
on the eight fragments listed in `SM_OWNED`, which belong to the Space Memory router. That router kept a
hand-written table:

```js
const SM_ROUTES = { memory, journey, 'memory-worlds', quiz, comic, atlas };
```

`atlas` was remembered when it was added in v6.3. `falak` (v6.4) and `timeline` (v6.5) were not — even
though both were added to `SM_DATA` beside it. So the click reached the deferral, was handed to a table
that had never heard of the fragment, and returned. No page turned on, nothing threw, and the page's own
fault banner had nothing to report. `#timeline` opened cold was equally dead.

Two things were wrong, and only one of them is the table:

1. **The table** is now derived: `document.querySelectorAll('.page.sm-page')` → route. A page that exists
   in the markup is a route, which is what "page" already meant.
2. **The verification** never clicked anything. `page.test.cjs` asserts that `#nav` links to `#falak` and
   that `#falak` exists — both true, and both useless, because the bug was in the wiring between them.
   `.tmp/shot/routecheck.mjs` now loads the page from the server with every script running, clicks all
   eight entries, opens the two cold, and reads the pixels of the canvases each page draws (a page can
   turn on and still be blank). It reports 30/30; reverting only the table gives 25/30 with exactly the
   four routing failures, so the harness is known to catch it.

## 7 · Verification

```
node routecheck.mjs      30/30 · every wing page reachable by click and by address
node page.test.cjs       392 assertions pass  (was 335)
node timelinecheck.mjs   all timeline checks pass   (30)
node webstat.mjs         g 0.35 σ 0.24 peak 2.2× void 1 %
                         g 0.6  σ 0.42 peak 4.6× void 4 %
                         g 1.0  σ 0.75 peak 11.9× void 21 %
                         g 1.4  σ 1.02 peak 12.0× void 36 %
node render.mjs          web.png · web-g055 · web-g1 · web-g145 · corridor · cine-*
node narrowcheck.mjs 380 narrow-web 380×300
```

Renders: `docs/screenshots/v6.10/`. The plate defaults to growth 1, so `web.png` is the web at *today*;
`web-g055.png` is the same run before the sheets have broken up (grain and clumping, no filaments yet) and
`web-g145.png` is past the fold with the orange caveat lit.

## 8 · What is still open

- **No gravity.** Zel'dovich is a straight-line approximation; a real solver would let the knots keep
  growing past the fold and would show the caustics properly. A 2D particle-mesh solver on a 256² FFT is
  the obvious next step, and needs a truth source before it can be shipped.
- **Two dimensions.** A 3D web slice would be a stronger claim; the same code generalises, at 380 × 146 ×
  146 ≈ 8 M particles, which is a worker, not a mount.
- **The models.** Still waiting on a GPU in the harness.
