# 0104. The dark has a shape: what a dark place is made of, and how its lights are told

Decided 2026-12-24 by the order 126 implementer, on the lead's order (`docs/games/orders/126-light-in-the-dark.md`), from the aspect map's
V3. Within [0002](0002-code-drawn-pixels-no-asset-files.md), [0036](0036-drawn-once-and-copied.md), [0044](0044-paint-says-where-to-go.md),
[0098](0098-fair-warning.md), [0102](0102-light-that-falls.md) (the engine and its rules) and [0103](0103-made-as-it-comes-into-view.md),
which stand. Amends [0054](0054-lights-after-dark.md) (what the night is drawn with) and [0072](0072-light-on-the-phone.md) (what its two
lowest rungs may drop). Before and after: `apps/viking/tools/review/o126/`.

## Context

Order 124 lit eleven places by a sun, a moon or a window. Seven were left: Nordmarka, Gamle Oslo, Stortinget, Gamlebyen, Østensjøvannet, the
encore and the line map. They are dark, and there the engine's first rule, shade that is cast from one sun, says little. Nordmarka's night
was one even cover with round holes in it. A cover has no depth, and a hole in it does not look like a lamp.

## Decision

**1. The dark is a colour with shapes in it, never a cover.** Where a level has a dark of its own (Nordmarka, Gamle Oslo's lane) it is made
of what stands there: ranks of spruces, or gables, cut out of the night and moving with their own depth, lightest over their tops
(`alive/dark.ts`, `Woods`). How dark it is where he walks is what it was.

**2. A lamp is told by what it touches.** His headlamp is one lens and one cone, soft at its rim. Mist hangs in it. It lies on the near side
of trunks, on the turf ahead, on the far wall of a pit. The same holds for a tube in a station, a street lamp in snow and a beam over a
stage: a cone with something in it (`under`, `flakes`), and a pool where it lands (`pool`, `poolOn`; `alive/lamplight.ts`).

**3. Few lights, each with its own reach.** Between two lamps it is dark again. Every other tube at Stortinget is worn and weaker. Warm
light stands against cold: lamp and flame against moon and snow. The neon is neither, and nothing else takes its colours.

**4. Light on the ground is cut to the ground.** A pool or a window laid on the street stops at a hole's edge (`onto`, `poolOn`). A lit hole
reads as ground.

**5. A place that ends in light ends in an arc.** From the last blow the light comes in an order one can follow (the sky, the water, the
ground, the things, he himself), over two seconds or more, and stays. It goes by the play's own steps and changes none of them. With
reduced motion the last picture is there at once.

**6. What he takes, uses or is hurt by is lit at every rung.** The ladder's rungs 1 and 0 drop the kit's soft lights and pools (0072). A
thing read by its colour may therefore not be lit by one: use `ownLight` (`alive/things.ts`) or `KEY` with the light's own colour.

**7. What a sheet asks of a column is asked once.** A sheet is painted along its rows, so "the last column" is never the same one twice
(`byColumn`, `alive/falling.ts`). A row that is one step from end to end is said so (`flat`) and not asked pixel by pixel. The forest did
neither at first: each strip of it asked six hundred trees for every pixel, and Nordmarka stood still for a tenth of a second fifty times.
The count of rectangles in `making.test.ts` did not see it. `tools/first.ts` did.

**8. One exception to 0103's "nothing is made ahead".** Where the drawing itself knows what comes next, a strip of it may be painted each
frame before it is due (`soon`): the mist's next picture in the lamp, and Nordmarka's morning, through the troll's last round. Nothing else
is made ahead, and there is still no list of what is coming.

The line map has a light of its own now, so its sheets and the level's are kept apart. Otherwise a walk out to the map and in again would
make all of a level's anew.

Rules 1 to 4 lie in the levels' `FALLS`, as 0102 has it; the old way of drawing each is kept and drawn when the light is off.

## What each rung drops

| Rung | In the dark places |
|---|---|
| 4 | nothing |
| 3 | what moves stands still or goes: snow and dust in the lamps, the mist's drift, the roads' glitter; the light on him |
| 2 | as 3; the far layers keep the light they were drawn with |
| 1 | as 2, and the kit's soft lights and pools. The dark's shape, the headlamp, the cones, the pools of this record, the beams, the moon's and the sun's roads and the endings stay |
| 0 | as 1; the mid-ground and the layer between are hidden, as before |

## Considered and not chosen

- **Rays from him to every corner of the ground** (true shadow from the headlamp): a shadow that swings as he runs is movement everywhere on
  the screen at the moment he must see a pit.
- **A lit rim on everything the lamp's cone holds, cut live each frame from the layer**: kept for the trees and the ground's edge alone. A
  whole layer's live edge costs 1.1 ms (0102).
- **Warm light in the colour of a flame** on brick, bark and red paint: it is the copper he takes and the paint's own yellow. All warm
  light here is paler than a flame (`#ffd9ae`, `#ffdca8`, `#ffe0b8`).
- **A pool under each station on the line map**: on the red deck more than 2% of any warm light comes nearer than 10 to a body's colour. The
  light stands behind the station and in the water.
- **Saturated pink and violet beams on the encore's curtain**: past 8 to 14% they come near what hurts. The beams keep their colours at the
  strength they had, and land pale.
