# Order 124: light that falls, before

Read and looked at on origin/main `b130731` (its build: `~/.cache/claude-scratch-larshansen/o124/main-dist`), four places a level (Langkaia
in six hours and seasons), upright and on its side: `~/.cache/claude-scratch-larshansen/o124/pics/before/`. Frame time and draws are at the end.

## What was true everywhere

- The light was a **colour**, not something that falls. The hour's tint lies evenly over a whole layer; a place's own sky (order 82) and its
  air (order 86) are in the sky and between the layers and touch nothing.
- What had a lit side was drawn with one by hand, piece by piece, and the sides did not agree: about half the houses are lit from the
  left whichever side the sun stands on.
- The only shade on the ground was the soft spot right under a figure (order 23).
- After dusk a window is bright and the ground before it is as dark as anywhere else. A lamp's pool lay on the ground in Vigelandsparken, at
  Rådhuset and in Gamlebyen (order 32) and nowhere else.
- The ground's face, the largest single area upright (a third of the picture), was the same from its top to the bar.

## Place by place

| Place | Where its light comes from | What it fell on | What it should be |
|---|---|---|---|
| Langkaia, night | the moon (right), the foyer's glass, the sheds' and the city's windows, LOKI | the glass itself; the foyer's front row of marble; nothing on the quay | The Opera is a lantern: its glass lies out on the marble in long warm bars, LOKI's pink creeps a little way over the stone round it. The moon draws the roof's edge and a cold road on the fjord. The city stands on its head in the water, and between the windows' warm patches the quay is really dark. |
| Langkaia, day | the sun, upper right; not placed over the picture | nothing | White marble so bright that its shade is blue. The stage tower's shade lies across its own wall with a straight edge; the harbour throws a net of light up on the quay and the hulls. In winter the same, lower and paler, over snow. |
| Langkaia, evening | the low sun, right | a few window panes | Everything seen against it: orange edges, long violet shade toward him, the foyer's glass holding the whole sunset, the sun's road from the far shore to the quay. |
| Langkaia, twilight | the sky's last band, the first lamps | the lamps alone | The one hour with both: a lilac edge on everything from the sky, and small warm patches where a window is already lit. |
| Vigelandsparken | the sun in the west (right), late afternoon | tree crowns' right sides, drawn by hand | Sun through limes: slanting shafts between the trunks, patches of it on the gravel that never lie still, the granite figures lit on one side and cool violet on the other. |
| Korketrekkeren | the low sun behind the hill (left), the trail's lamps, the lodge | the lamps' own glass | Pink light and blue snow. The spruces' long shade goes over the run in stripes that are trees and not a pattern; the lodge's windows lie on the snow; each lamp has its pool down over the bank. |
| Akershus | the sun low in the east (left); the keep's fire baskets | the walls' courses, faintly | The sun almost along the wall, so that every stone has an edge; the merlons' teeth cast on the walk; inside the keep dark, with one beam from each slit and dust in it. |
| Holmenkollen | the winter sun, low (left) | the snow, evenly | Frost in the air: a ring round the sun. Blue shade of spruces laid far over white snow, and glints that come and go. |
| Akerselva | the sun in the west (right) | the falls' white | Between the mills it comes down in shafts and reaches the water; the net of it moves on the piers; in the falls' spray a piece of a bow. |
| Ekeberg | the evening's burning sky, the lamps, the tram | the lamps' own glass | Roofs and chimneys edged in orange, violet shade across the grass, the quarry lit on its upper benches alone, the tram's windows running along the ground beside it. |
| Bjørvika | the low orange sun on the water (right) | the clouds | The long road of the sun on the water, the towers' glass holding it row by row, the cranes' and the scaffolds' shade over the concrete, the open shafts lit down to a slanting line. |
| Bygdøy | the noon sun, overhead | nothing | Salt noon: hard small shade right under things, sparks on the water, the net on stone and hulls. In the ship hall it is cool, and each high window sends down one long fall of light with dust in it. |
| Slottet | the noon sun, high (right) | the palace's front, evenly | A crisp blue line under every cornice and sill, a neighbour's gable aslant across a front, the palace almost white. |
| Rådhuset | none: rain | nothing | One break in the cloud far out and a pale curtain of light on the fjord under it; everything near a step darker for it; the wet quay holding the lamps, the houses and him upside down. |

## What moves under an art pixel

Upright an art pixel is 1.66 CSS px, or 5 of the phone's own. ADR 0070's rule 4 (what moves with the street moves on the street's whole
pixels; a far layer may go between them, moved by its canvas) stood and stands: the far canvases are shifted by the page as whole pictures, so
light laid on them goes with them. What the light adds that moves by itself goes in whole art pixels: the shafts' sway (3 px over 26 s), the
net (8 pictures, each about a fifth of a second), the roads (10 pictures, the same), the dust (single pixels). Nothing of it is placed between pixels, so nothing
shimmers.

## Frame time and draws

origin/main's build (`b130731`) at the 85 places, two passes, each alternated with a pass of the finished branch (its numbers are in `after.md`, section 5).
Milliseconds a frame on the Pi in headless Firefox, the mean of 50 frames after one load; copies are `drawImage` calls. Means of a level's five places.
The two passes of the same build differ by 0.6 ms a place upright and 1.1 ms on its side: that is the noise.

| Level | Upright, ms | copies | On its side, ms | copies |
|---|---|---|---|---|
| Langkaia | 32.0 | 388 | 27.9 | 287 |
| Akershus | 20.9 | 355 | 19.4 | 358 |
| Rådhuset | 19.4 | 401 | 16.4 | 356 |
| Slottet | 26.2 | 590 | 24.6 | 552 |
| Holmenkollen | 22.8 | 376 | 21.6 | 296 |
| Akerselva | 27.6 | 316 | 26.9 | 234 |
| Ekeberg | 30.8 | 487 | 31.9 | 483 |
| Bygdøy | 19.2 | 381 | 18.1 | 309 |
| Vigelandsparken | 18.1 | 338 | 17.3 | 319 |
| Korketrekkeren | 22.1 | 423 | 21.0 | 403 |
| Bjørvika | 29.8 | 439 | 27.5 | 349 |
| Nordmarka, not in the order | 34.5 | 419 | 32.3 | 426 |
| Stortinget, not in the order | 16.5 | 460 | 15.2 | 250 |
| Gamle Oslo, not in the order | 32.2 | 372 | 28.0 | 288 |
| Østensjøvannet, not in the order | 31.4 | 406 | 30.3 | 322 |
| Gamlebyen, not in the order | 25.2 | 255 | 24.2 | 250 |
| The encore, not in the order | 18.4 | 167 | 15.9 | 143 |
| All 85 | 25.1 | 387 | 23.4 | 331 |

The ten heaviest upright are Langkaia's opening (40.4) and nine places in Nordmarka, Gamle Oslo and Østensjøvannet, which the order leaves alone.
