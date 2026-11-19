# Audit — v6.7 · Deep Time, third pass

**Request.** *"Dig deeper and continue on searching, making and improving a 3d timeline of the universe;
search for similar github repos, projects, sites and videos first and then implement it."*

**Verdict.** The page gained the one figure it was missing — the **spacetime diagram in three coordinate
systems** — a text fallback for every number it draws, and layouts that survive a 380 px screen. The
search is recorded below, including the two things I chose not to copy.

---

## 1 · Search

| Source | What it is | Taken | Not taken |
|---|---|---|---|
| **Cosmic Light Cone** (emergentmind visualisation) | a plain-JS/canvas spacetime diagram with proper / comoving / conformal modes, coordinate morphing, Hubble sphere, event and particle horizons | the three-mode switch and the horizon set; the insight that morphing coordinate systems is the *explanation*, not a gimmick | morphing animation (a still, per-mode plate is checkable; an animation is not) |
| **Davis & Lineweaver (2004)**, *Expanding Confusion: Common Misconceptions of Cosmological Horizons* | the canonical 3-panel figure and its numbers | the figure's structure and its three headline numbers (46 Glyr horizon, teardrop light cone) | their conformal *infinite* vertical axis — this plate plots η up to 48 Gly and says so |
| `maveric-007/cosmos-explorer` | numerically integrated past light cone; "the shell radius is comoving distance, not a linear time fraction" | that sentence, turned into an assertion (46.13 Gly, not 13.79) | the 3D point cloud |
| `dforero0896/cosmic_web_explorer` | WebGPU 2LPT cosmic web, T-web knot/filament/void classifier, CSV export | nothing visually — but it is the honest example of a *simulated* layer, which is why the legend has that word | WebGPU, N-body |
| `lucascranach/cranach-timeline` | 3D timeline (WebGPU/TSL) of an artist's works, with a focused-year beam | nothing yet — filed as the closest timeline grammar on a modern stack | the stack |

## 2 · The maths, and the two places it went wrong first

Two cumulative integrals over `ln a`, computed once at load into a 3,001-row table:

```
t(a) = (1/H0) ∫ dln a / E(a)        E(a) = √(Ωm a⁻³ + ΩΛ + Ωr a⁻⁴)
η(a) = (c/H0) ∫ dln a / (a E(a))
```

**Wrong once, in units.** The first pass wrote `dt = dln a / (a E)` and produced an age of 46.1 Gyr and
a horizon of 13,930 Gly. Both numbers were plausible-looking because they were *each other's* values.
The check that caught it was the one this repository has used since v6.5: compare against a number
printed somewhere else. Age 13.79 Gyr and horizon 46.1 Gly are both in the literature; 46 Gyr and 13,930
Gly are not.

**Wrong once, in aspect ratio.** The conformal panel originally filled the same wide plot as the other
two, so a 45° light ray was drawn at about 24° on screen. The panel is now square by construction
(`plotW = min(w − 300, h)`) — the geometry is the claim, so the claim has to be true in pixels.

Derived quantities, all asserted:

| Quantity | Value | Where it comes from |
|---|---|---|
| age | 13.7909 Gyr | t(1) |
| particle horizon now | 46.135 Gly | η(1) |
| event horizon now | 16.67 Gly | η(∞) − η(1), η(∞) = 62.81 Gly |
| Hubble sphere now | 14.51 Gly | c/H₀ |
| widest light cone (proper) | 5.850 Gly at z = 1.59 | max of a·χ(a) |
| comoving distance at recombination | 45.22 Gly | agrees with plate 04's 45.23 |

## 3 · What the three modes actually teach

- **Proper distance:** the cone is a teardrop. Light that left a galaxy when the universe was small was
  carried outwards faster than it could approach us, so the cone swells to 5.85 Gly and comes back.
- **Comoving:** the galaxies are four vertical lines — they never move. Everything that moves is light.
- **Conformal:** both horizons are straight lines at ±45°, and the triangle between them is everything
  that could ever have influenced us.

## 4 · The table

A `<details>` with a six-column table, built at mount from `STATIONS` — the same array the corridor
draws. Arabic names stay in HTML (`dir="rtl" lang="ar"`), never in a canvas, per the standing rule.
The point is not decoration: this page's worst failure mode has been a canvas that silently draws
nothing, and a table cannot do that.

## 5 · Mobile

Rendered at **380 px** for the first time (`.tmp/shot/narrowcorridor.mjs`, `narrowcheck.mjs`). Three
real defects, all fixed:

1. the corridor's fifteen-row manifest covered the corridor — now dropped below 640 px, with the live
   segment line taking its place;
2. plate 04's numbers column was 176 px wide inside a 380 px canvas, so values sat on top of bars — the
   bars now stack under their labels;
3. plate 05's reading column overflowed — dropped, with the diagram taking the width.

## 6 · Considered and not built

| Idea | Why not |
|---|---|
| Coordinate **morphing** between the three panels | beautiful in the source demo, unverifiable in a still, and this repository renders stills to check itself |
| An **event-horizon** curve in the corridor itself | already deferred in v6.6 for the same reason: it saturates, so it would be a second kind of ring that does not change |
| A cosmic-web (LPT) layer | needs WebGL or a shipped simulation; the page has neither, and inventing filler is the one thing the research warned against |

## 7 · Evidence

- `.tmp/shot/page.test.cjs` — **269 assertions pass** (247 before).
- `.tmp/shot/timelinecheck.mjs` — 30/30.
- `docs/screenshots/v6.7/`: `spacetime.png`, `spacetime-comoving.png`, `spacetime-conformal.png`,
  `narrow-spacetime.png`, `narrow-light.png`, `narrow-corridor.png`, `corridor.png`, `light.png`.
