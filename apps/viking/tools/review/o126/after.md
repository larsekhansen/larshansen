# Order 126, what was done

No change to `packages/pixelkit`.

## 1. Nordmarka

The dark is a forest: three ranks of spruces, cut out of the night, stand where the flat dark was. His headlamp is one lens, one cone with
mist in it, and what it touches: trunks, the turf ahead, the far wall of a pit. The sun comes up over three seconds from the last blow, on
the stone troll and on the clearing.

## 2. Gamle Oslo

The moon stands on the right: roofs, ledges and the street's snow have a cold top and lie blue on the side away. Kruttverket's twelve
windows lie on the snow with their bars and whoever stands in them, never over the hole in the street. A lamp is a cone with the snow
bright in it and a pool under it. The tram's windows go along the street with it. The plough's headlamps reach 164 px ahead of it. The lane
behind the church uses Nordmarka's headlamp, with gables where the spruces were.

## 3. Stortinget

Every tube throws a cone down the tiles and a pool on the floor, every other one worn and weaker, and the wall between them goes cold
toward its cornice; the last 30 rows over a floor take no shade, because things stand there. The rock over the halls has its layers' lips
in relief, light from under at the slab's edge and the dark gathering upward. The cavern's great lamps have cones of dusty light. A train
has a headlamp on the wall and along the rail ahead of it, and its windows on the platform. A red signal hangs on every fourth pillar.

## 4. Gamlebyen

The moon stands on the right: the right side of every standing stone, the crest of the cobbles and the water take it. Its road, the
torches' roads and what stands over the harbour lie on the water, in place of the ladder of lines. The mist lies between the walls and is
warm where a flame stands in it. When the serpent has gone under, the light comes in over the water in this order: the colour on it, the
sun's road from far out, the pier's crest, the trees and houses, the longship's head. Five seconds, as the dawn was; with reduced motion the
last picture at once.

## 5. Østensjøvannet

The evening's last band lies rose on the left behind the mist, and down in the lake. The mist lies between the far shore and the trees,
and in among the trunks; every birch has its pale edge on the left; the trees stand on their heads in the water he runs over. From the last
stretch on, the sun comes up on the right: its road on the lake, the mist gold, the far hide's boards and posts lit from the side and their
shade out over the bank. How far it has come goes with how far he has walked, and it goes on after the rune.

## 6. The encore

The beams keep their colours, their strength and their slow sweep, and have a heart, haze and dust. Each one lands: an oval on the deck, a
rim on the heads and shoulders of the first rows, its colour down in the water between. The footlights light each fold of the curtain from
under; its top and its troughs go dark, but not over the neon and the bulbs. The low sun lies along one side of the towers and the park's
trees. When he stands there plain, everything is one warm white and still. The show comes on a beam at a time
from the left as Loki wakes, four steps apart (all six in one frame held it); with reduced motion all at once.

## 7. The line map

It has the light of the hour it is in Oslo, all of it behind the viaduct and on the water between the piers. By day and evening the sun's
road lies under the sun, and each place stands on its head in the fjord. After dusk the moon has a narrow, cold road, each open station a
soft glow behind it, and every lit window is drawn out and broken in the water under it. The water darkens toward him in long steps. The
red deck and the boards take no light, so what he walks on and reads is as it was.

## 8. What he takes, at every rung

The medallion, the brown cheese, the rune on its stone and a cleared station's frame on the map were lit by the kit's soft light, which rungs
1 and 0 do not draw. They are now lit by the same colour as a light every rung keeps (`ownLight`, `alive/things.ts`). The same was true of
the serpent's rim and belly, the ring that tells where it will rise, the stars that say "now", its thrown ball, and the stones that rise out
of Gamlebyen's harbour for him to stand on; all are mended the same way. `takes.test.ts` holds it, and reads the code of every level for a
role's colour laid by a soft light. Langkaia by night is byte-identical to main at rungs 4, 3 and 2 (`rungs.png`).

## 9. Gone back

After the first sheets of all seven, beside order 124's eleven, the three weakest were mended: the encore's park (its opening had hardly
changed: now the trees', the lamp's and the bench's long shade lie on the turf and the lamp has a pool), the line map by night (its skyline was
lost in the sky: now a cold band lies low behind it) and Gamlebyen's middle (the mist was too thin to see).

One line a place:

- **Nordmarka**: the best of the seven, and the one that changed most; its opening, before the forest closes, is only a little better.
- **Gamle Oslo**: Kruttverket's windows on the snow are its own; the lane behind the church is still very dark on a phone's screen.
- **Stortinget**: the cones make the station; upright the rock overhead is heavier but still half of the picture.
- **Gamlebyen**: the water and the dawn are its own; between the lamps in the middle it stays the plainest stretch of the seven.
- **Østensjøvannet**: the mist and the mirrored trees are quiet and right; its opening is close to what it was.
- **The encore**: the beams land at last; the footlit folds are easy to miss in the fight.
- **The line map**: the evening is the best hour; by day it is the least changed.

## 10. At first sight

Found only by `tools/first.ts`, near the end: as first built, Nordmarka held a frame for a tenth of a second fifty times along its route, and
its way in took 640 ms against main's 131. A sheet is painted along its rows, and the forest's painter looked its six hundred trees through
for every pixel. What a column asks is now asked once, a row that is one step is not asked pixel by pixel, the cone's left is a copy of its
right, and the morning and the mist's next picture are painted a strip a frame before they are due (ADR 0104, 7 and 8). The way out to the
line map and in again had also thrown the level's sheets and finished pieces away, in every lit place; the map's are kept beside them now.

## 11. The night over the soil, where an edge comes into the lamp's reach

Found by the lead, by reading. In `drawDarkWood` (`alive/dark.ts`) an edge less than 8 px inside the lamp's reach gave the night over the
soil a box of negative width to clear, and a canvas clears that the other way round. Read off the game's own canvas, the edge moved a pixel
at a time, both ways he faces: with the edge 1 to 7 px inside, the soil's columns from there to the eighth lost the night. In Nordmarka (the
pit's edges at x 1648 and 2528) they stood up to 13.7 lighter in CIELAB's L than the night's own; in Gamle Oslo's lane, which has no pit, at
the one crate that stands in it (x 1392 to 1408) up to 11.1. It lasted as long as he stood there. Nordmarka's `heavy1` had it in a picture:
one thin lit line down through the earth.

Nothing is cleared now where there is nothing to clear. At the same places the soil is never lighter than the night (0.1 at the most, where
the lamp itself begins to reach it) and up to 3.5 darker on the edge's own face, as every edge at that distance is. `dark.test.ts` holds it:
every open side of the ground in both places, both ways, ten pixels each, and no box laid or cleared the wrong way round. Without the guard
it fails. Of the 93 pictures of the two places the mend changed two, both of them `heavy1`, by that line.

## 12. The measures

All on this Pi, headless Firefox, against `origin/main` (80ac336).

**A still frame**, 85 places, two passes each, main and this alternated within the hour, at `9787219` (what came after is Gamlebyen's and Gamle
Oslo's trims, section 10's and 11's mends and the encore's entry; the places nearest the limit were timed again after them, below):

| | mean of 85 | ten heaviest | most in one place |
|---|---|---|---|
| upright | -0.02 ms | -3.06 ms | Østensjøvannet heavy3 +2.3 (32.7 ms) |
| on its side | +0.26 ms | -1.90 ms | Gamlebyen heavy2 +3.5, trimmed after: +0.9 |

By place, upright and side: Nordmarka -5.9 and -6.5, Stortinget +1.9 and +2.1, Gamle Oslo +1.4 and +2.2, Gamlebyen +1.3 and +2.5,
Østensjøvannet +1.3 and +1.3, the encore +1.2 and +1.9. An untouched place reads up to 0.8 either way. Nordmarka's middle, the heaviest frame
of the game, went from 37 to 22 ms on its side.

The nearest to 3 ms again on the later code, three or more turns each. On its side: Gamlebyen heavy2 +0.9, heavy3 +1.6; Gamle Oslo's middle +2.2;
Østensjøvannet heavy1 +1.6; the encore +1.4; untouched Slottet -1.0. Upright: Østensjøvannet heavy3 +2.7; Stortinget heavy3 +2.4; Gamlebyen
heavy1 +1.5; Gamle Oslo's middle +3.3, and over five rounds with nothing beside it +2.4; untouched Slottet +0.9, and
+0.1 beside the five. The whole clock of 85 was not run again on the last code.

**At first sight** (`tools/first.ts`, six routes, the quicker of two passes; the line map has no route). Frames more than 12 ms over their
neighbours by something made, the most of them, and the way in from the map, cold / again / after a lost life, in ms:

| | upright, main | upright, now | side, main | side, now |
|---|---|---|---|---|
| Nordmarka | 0, 9.1; 131/32/39 | 3, 19.7; 192/36/43 | 2, 13.4; 127/33/43 | 6, 20.1; 228/33/39 |
| Gamle Oslo | 1, 15.1; 144/35/28 | 5, 18.5; 173/38/32 | 2, 14.0; 128/30/24 | 5, 19.2; 140/33/25 |
| Stortinget | 0, 11.9; 67/20/14 | 4, 19.7; 98/25/15 | 1, 12.8; 64/19/14 | 3, 20.8; 98/25/15 |
| Gamlebyen | 1, 19.7; 106/33/24 | 1, 12.9; 146/40/25 | 1, 13.9; 96/29/21 | 2, 24.0; 138/35/23 |
| Østensjøvannet | 1, 12.9; 116/30/26 | 2, 15.7; 159/35/28 | 0, 11.0; 112/28/22 | 1, 23.8; 171/33/25 |
| The encore | 4, 24.2; 102/24/18 | 4, 26.3; 143/30/20 | 4, 25.5; 99/21/14 | 5, 26.8; 157/24/15 |

So this measure is **not met**, in three ways. Frames over 12 ms: 19 upright against main's 7, 22 on its side against 10. The first way into a
place costs 12 to 101 ms more, once. And two moments are over 25, both in the encore: Loki's shout (step 278) 26.3 upright and 26.8 on its side,
where main has 23.4 and 25.5, because one of the show's beams is made in the same frame (9 to 10 ms); and Loki's delight (step 98) 25.3 on its
side, where main has 23.9 and nothing of the light's is among what costs most. In plain
milliseconds Nordmarka's route is better than it was: main has 111 frames slower than 50 ms, this has none.

**Contrast**, along the routes of Nordmarka and Stortinget every 20 steps, CIELAB distance to what is round the thing, main then this:

| | upright | on its side |
|---|---|---|
| Nordmarka: ground edges | 7.9 to 14.2 | 8.8 to 14.3 |
| Nordmarka: enemies | 72.1 to 71.5 | 73.7 to 72.6 |
| Nordmarka: the troll | 55.6 to 54.2 (least 29.7 to 33.8) | 55.3 to 53.8 (least 19.4 to 19.5) |
| Stortinget: ground edges | 34.0 to 45.2 | 31.6 to 43.3 |
| Stortinget: enemies | 81.6 to 81.2 | 82.0 to 81.6 |
| Stortinget: hazards | 84.3 to 82.6 | 85.5 to 83.6 |

"No lower than today" is met for the edges as a whole and **not met to the letter** for the rest: enemies and hazards stand 0.4 to 1.9 lower at
levels of 54 to 86, where the smallest distance that is easy to see is about 10. The largest single drops: one fox (80.8 to 71.1, one look), one
rat (least 70.3 to 64.3), and one edge in Nordmarka's clearing, after the troll is stone (225,16, on its side: 8.9 to 4.9).

**The canvases** the light keeps: 2.52 megapixels at the most in a place, the line map's counted with the level's. **The first script**: 53,403
bytes against 53,398. No image, font or sound file.

**Against main's pictures.** Light off (`?debug&nolight`): 85 places both ways up 170 of 170 byte-identical, order 78's day walk 380 of 380.
Light on: order 124's eleven places 110 of 110; the six levels here differ, as they should. The front page 28 of 28.

**The game.** 51 run files and the maze's ghosts byte-identical to main's. (Two of the 51, Gamlebyen's with the snappy body, differed from the
kept set; main run anew gives this branch's bytes, so the kept pair is from before `eb39528`.)

**The tests**, on `75d9bfb`: the viking suite 1195 pass, 0 fail in 371 s (main's 1192 in 371 s), the same with `REACH=classic` (383 s) and with
`TYPE=system`; `packages/maze` 269, `packages/pixelkit` 233 and `apps/landing` 18, each with `REACH=classic` too; `apps/qr` 23. The frame walk 55
pass; the mirrored walk 33 pass and 1 fail (Korketrekkeren, as before). tsc clean in every app, both packages and `-p tools`; the root build whole.

**Every address of Lars's page** (`tools/links.ts`, one run of 47 minutes): 339 of 342 came up as named. The three that did not were this order's
own: Østensjøvannet at x=3100 is over the water (he was put on the shore at 3152) and Gamle Oslo at x=2500, twice, is over Kruttverket's pit (put
down at 2692). They are x=3200 and x=2600 now, where he stands, with the walk to the hide before him and Kruttverket's windows on the snow; those
three were run again and came up, the other 339 were not.

**What each rung drops** is in ADR 0104; `rungs.png` and `rungs-seven.png` show rungs 4, 2, 1 and 0.
