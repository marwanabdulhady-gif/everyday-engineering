# Audit — v6.6 · Deep Time, second pass

**Request.** *"Dig deeper and continue on searching, making and improving a 3d timeline of the
universe."* Search first, then implement; the page already existed (v6.5), so this pass was judged by
whether the page now **knows more**, not by whether it has more objects on it.

**Verdict.** Four additions, all of them checkable: colour is a temperature taken from a number, the
evidence vocabulary became four words with a legend, plate 04 computes the ΛCDM distance relation
instead of quoting distances, and a station became an address. No new dependency, no WebGL, no Arabic
in a canvas.

---

## 1 · What was searched, and what was actually taken

| Project | What it does | Taken | Not taken |
|---|---|---|---|
| `astrotomato/cosmic-truths` part 4 | three.js r128 timeline over 13.8 Gyr; camera radius keyframed 350 → 288 → 25 → 6; all 12 scene groups persist from start to end; 33 clickable events | a dolly keyframe per station (the camera in `camera()` is already keyed to `u`), and the rule that nothing is removed from the scene | the WebGL toolchain |
| `pandakingpunc/cosmic-web-atlas` | "look back in time" slider that draws the sphere the light set out from, redshift, present-day radius, age then; Voronoi filler labelled as estimated | the whole idea of plate 04: print **where it set out** *and* **where it is now**, side by side | the invented filler (this page has no invented matter) |
| `yufengwolf/size-of-space` | 79 objects over 24 decades, GLSL, `#compare=a,b` share links, three languages | `#timeline/stars` — one address per station | GLSL, the 79-object list |
| `Nayruuu/my-universe` v2 | continuous zoom, measured / calculated / simulated / illustrative labels, p95 frame-time panel | the four-word vocabulary, promoted from a free-text `known` field to an enum with a legend | the frame-time debug panel (nothing to profile: no WebGL) |
| `nasa/openmct`, `nasa/edsc-timeline`, `spacelibres/solarsystem` | time bars with play/pause, speed presets, focused-interval props | re-checked only — v6.5 already has play/pause, scrub, arrows, Home/End | the React component model |

## 2 · Colour became a quantity

**Before.** `temp` was a display string (`'3,000 K → 2.7255 K'`), and rings were cream, with orange for
the selection. Colour carried no information.

**Now.** Every station has a numeric `tempK`. `heat(k)` maps log K → RGB through a **warped** ramp
(`u = ((log k − log 2.7255) / (32 − log 2.7255))^0.55`). Ring strokes, ring-top markers and the manifest
dots all read from it; the corridor prints a two-ended key in the lower-left corner.

**A rejected first attempt.** The first ramp was linear in log K with stops at 2.7 K → 10¹⁸ K. Rendered:
every ring the same pale blue. The reason is arithmetic — a straight log ramp gives 10³² → 10⁹ K 81 % of
the track and gives 3,000 K the first 10 %. The warp and the seven stops (`cold blue → steel → ember red
→ gold → pale gold → blue-white → white`) are the fix, and the test suite now pins three of those stops.

**A defect found while doing it.** The patch that added `tempK` mis-aligned two stations: Planck carried
two `tempK` keys (last one wins, so it was accidentally right) and *First life* carried none — which
would have rendered `rgba(NaN,NaN,NaN,…)` for that ring, silently. Fixed, and there is now an assertion
that no station has a duplicate `tempK` and that every station has exactly one.

## 3 · The live readout

`timeAt(u)` interpolates **log time** between the two stations either side of the playhead, and
`ageText()` renders it: `10⁻⁴³ s`, `1.2 ms`, `341 Myr`, `9.56 Gyr`. The upper-right corner now counts
continuously while the camera flies instead of snapping at each station. `ageText` is unit-tested on
both ends (10⁻⁴³ s and 13.8 Gyr) and in the middle (180 s → minutes), because a formatter that silently
returns `0 s` is exactly the class of bug this page has produced before.

## 4 · Four words of evidence

`known` was free text (`'measured in accelerators'`, `'inferred'`). It is now one of
`measured · calculated · simulated · illustrative`, with a legend below the panel:

- **measured** — an instrument produced the number;
- **calculated** — computed from measured things plus a model (the Planck epoch, inflation, the Milky Way's
  assembly, the Sun's redshift);
- **simulated** — nobody has seen it; it is what the simulations say (the dark ages, the first stars);
- **illustrative** — drawn, not observed. Nothing on the timeline is this; the corridor itself is.

## 5 · Plate 04 · the light path

**The maths**, all of it in `timeline.js`, none of it quoted:

- `comovingGly(z) = (c/H₀) ∫₀^z dz′/E(z′)`, `E(z) = √(Ωm(1+z)³ + Ωr(1+z)⁴ + ΩΛ)`;
- `ageAtZ(z) = (1/H₀) ∫₀^{1/(1+z)} da/(a·E(a))`, integrated over the scale factor because the z-form
  with an infinite upper limit does not converge numerically (`t(z=0)` came out at 17.2 Gyr on the first
  attempt; the a-form gives 13.79);
- distance then `= D_comoving/(1+z)`; recession now `= H₀·D_Mpc / c`.

**Checks against the literature** (all four inside a fifth of a percent): CMB 45.23 Gly, GN-z11 31.81 Gly,
z = 6 → 27.47 Gly, Sun's gas 5.58 Gly; `age(0) = 13.791 Gyr`.

**Why the plate matters more than another pretty frame.** Every popular account prints "GN-z11 is 32
billion light-years away" next to a picture of light that has travelled 13.35 billion years: two true
numbers that look like a contradiction until someone shows that the source has been receding the whole
time. That is the whole plate: a bar from *where the light set out* to *where the source is now*, with
Andromeda on the same plate, not receding at all, as the control.

## 6 · Deep links

`#timeline/stars` selects a station on load; `hashchange` follows it; `select()` writes the address back
with `history.replaceState` (not `pushState` — a reader stepping fifteen stations should not have to
press Back fifteen times). Verified in jsdom, not by inspection: load at `#timeline/stars` → the panel
reads "The first stars"; then set the hash to `#timeline/animals` → the panel follows.

## 7 · What was considered and not built

| Idea | Why not |
|---|---|
| The light-horizon sphere drawn in the corridor (from `cosmic-truths`' expansion and `cosmic-web-atlas`' lookback) | the horizon grows from ~0 to 45 Gly but **saturates**: from oxygen to now it moves 0.08 Gly on a log scale. Drawn in the corridor it would be a second kind of ring that does not visibly change, competing with rings that mean stations. Deferred, and said so here rather than drawn and hoped for |
| Hiding past stations behind the camera for "focus" | `cosmic-truths`' opposite rule is better: nothing disappears. The corridor already keeps every ring that is in front of the eye |
| A p95 frame-time panel | nothing to profile — the drawing is 2D canvas, and the frame budget is not the constraint |

## 8 · Evidence

- `.tmp/shot/page.test.cjs` — **247 assertions pass** (212 before).
- `.tmp/shot/timelinecheck.mjs` — 30/30.
- Plates re-rendered and **looked at**: `docs/screenshots/v6.6/{corridor,qa-early,qa-solar,ruler,calendar,light}.png`.
- Every number in the changelog table is asserted from `window.WingTimeline.light`, i.e. from the same
  code the plate draws with.
