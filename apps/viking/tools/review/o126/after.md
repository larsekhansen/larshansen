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
