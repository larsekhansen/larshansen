# Order 127, what was done

No change to `packages/pixelkit`. Decision record: `docs/adr/0105-the-map-keeps-the-calendar.md`. To look at a day:
`?debug&told&date=2026-12-24T20:00#kart` (Oslo's time).

| Day | | What still looks weakest in it |
|---|---|---|
| Winter | done | The piers under the water are dark posts by day |
| Jul | done | On its side the tree's lights are a pixel each and it is seen first as a pale cone |
| New Year's night | done | At 18:00 one opens about every thirteen seconds, so the sky is empty half the time or more |
| 17 May | done | The birches by Hjem are thin beside the flags |
| Midsummer's eve | done | At Stortinget held upright the fires are behind the buildings |

## 1. The day, in one place

`alive/calendar.ts`: `dayOf(now)` is a pure function of a moment. It answers from Oslo's wall clock, whatever zone the visitor is in. `date=` goes
through `momentOf` in the same file, sets the map's moment alone and goes on from there with the clock. Without `debug` it does nothing. A
span that begins or ends while the map is open comes or goes over three seconds; a map just opened shows its day whole.

## 2. Winter, 1 December to the end of February

Snow lies on what has a top: the far ridge with its woods dark through it, the far houses' roofs, every place's roofs and trees, the
viaduct's far edge (a low, uneven bank, almost none where the trains stop), the pier heads, the mound, the longship's rail and yard, and in
one line along the boards. Icicles hang under the deck. Thin ice lies round the piers' feet and in plates on the fjord, and the water is darker
and stiller. By day the sky is high and thin with a low sun in it. By night the snow is laid once more over the hour's tint at three tenths of itself,
or it would be as grey as the walls, and a station's lamp is warm on the snow round it and on nothing else. The falling snow is as it was.

## 3. Jul, 1 December to 13 January

One great spruce by the start of the line, taller than the Barcode behind it, with white lights that lie long and broken in the fjord. Paper stars
and seven-armed candlesticks stand in eleven windows along the lines, lit after dark. An oat sheaf stands on its pole with two bullfinches. From
23 to 26 December a bowl of porridge with a candle stands by Jernhaugen's door, and nothing on the map says so.

## 4. New Year's night, 31 December 18:00 to 02:00

Rockets far off behind the ridge: one about every thirteen seconds at 18:00, every other second in the last minutes, two a second for ten
minutes from midnight, and then fewer until 02:00. They are round, a willow, a ring or a palm, in gold, white, a cold green and a soft red. Each climbs, opens over half
a second, hangs, and sinks as its sparks go out one by one. Its light lies in a road on the water, and its sparks upside down in it, broken by
the waves. In the ten minutes the air over the town is faintly lit.

The sky is worked out from the seconds to midnight, so the same moment has the same rockets for everyone, and the year turns without a reload.

## 5. 17 May

A flag at each open station, small ones on the viaduct between the lamps, young birch on both sides of Hjem's and Jernhaugen's doors, and signal
flags on the longship from stem to stern in the day's three colours.

## 6. Midsummer's eve, 23 June 19:00 to 01:00

Bonfires on the far shore, two or three in a view held upright and five or six in one on its side, each with a thin smoke that leans off the
fjord and a road of its light in the water. They burn in the gaps between the places where there is a gap.

## 7. Contrast: what one reads and uses, each day against the plain map at the same hour

The mean of the fifth of a thing's pixels that stand furthest off the ring round it (order 126's measure, CIE76), on 16 pictures a day: four
places, upright and on its side. "Least" is the worst single case that is not under a button.

| | Runes | Stations' marks | Doors | He himself |
|---|---|---|---|---|
| Jul by night | ×1.07 (least 20 to 17) | ×1.00 (20 to 19) | ×1.14 (28 to 28) | ×0.96 (59 to 50) |
| New Year's midnight | ×1.00 (20 to 14) | ×1.00 (20 to 19) | ×1.13 (28 to 28) | ×0.93 (59 to 50) |
| A winter's day | ×0.92 (44 to 35) | ×1.01 (63 to 57) | ×0.99 (56 to 55) | ×1.00 (58 to 56) |
| 17 May | ×1.00 (58 to 55) | ×1.00 (43 to 43) | ×0.99 (56 to 54) | ×1.00 (52 to 52) |
| Midsummer's eve | ×1.00 (31 to 30) | ×1.00 (38 to 38) | ×1.00 (36 to 36) | ×1.00 (52 to 51) |

Three places are below today's:

- **He himself against snow by night**: 59 to 50 at worst. The ground behind him is lighter than the dark ridge was. He is still among the things that
  stand off most.
- **The gold rune stones in a winter's day**: 44 to 35 at worst, the middle one ×0.92. The sky is paler and warmer than October's blue, which is gold's own opposite.
- **Langkaia's empty slot on its side**: 20 to 17 in jul and 14 at midnight. It is the dotted frame for a rune not yet taken, and the tree's
  light and the lit air lie behind it.

## 8. What went back or was made smaller

- The tree was 86 pixels tall, and its star was under "Help: off" on its side. It is 73.
- The tree's light, the glow round it and the lit air at midnight were each brought down for the slot above.
- The snow's own light over the tint at twilight: it came too near the calm outline's pale blue. Only by night now.
- The winter sky's band came within 8.5 of the calm outline by day. The colour was changed (`#b9c5d2`), not the number.
- Small flags within 24 pixels of line 2's sign: gone.
- The far houses under the snow were drawn a stroke at a time. They are in the shore's own kept piece.
- Ice plates by night were drawn and could not be seen. They are not drawn.
- Fewer sparks to a rocket than first made, for the time they took: 34 to a large round one, and it is out after 5.2 seconds.
- Bonfires at Stortinget stood behind the buildings. They were moved to the gaps, and at Stortinget held upright there is hardly one.

## 9. What each rung of the ladder drops

| Rung | |
|---|---|
| 3 | The steam from the bowl. Roads of light stand still |
| 2, 1 | Half of the rockets and the glow round the rest; the bonfires; the snow's own light on the far ridge by night. The rockets' light in the water is drawn four times a second |
| 0 | As 1, and what ADR 0104 hides |

The lying snow, the tree and the stars are the same at every rung (`rung3-jul` to `rung0-jul`). With reduced motion the fireworks are one hanging picture:
three from 18:00, and four more for 25 minutes after midnight, each coming and going over half a minute.

**The map's rest.** On New Year's night the map rests at thirty frames a second while a rocket is in the air, and not at fifteen. With none in the air it rests
as on any night. `light.test.ts` holds it. No phone's battery has been measured.

**A fault found late.** At rung 2 and under the fjord is drawn anew one frame in fifteen, and the rockets in the sky were drawn only in that
frame: they would have blinked four times a second. They are drawn every frame now, and `falling.test.ts` holds the sky the same with the far layers
kept. No still picture could show it.

## 10. Measures

**A frame of the map**, in milliseconds on the Pi, against `origin/main` at the same hour of day (falling snow and all), turn about, the middle of four or six
passes. The limits were 2 at any date and 4 at midnight. The noise is about ±0.5, so jul's worst place is at its limit and not safely under it.

| | Upright | On its side |
|---|---|---|
| A plain day, a plain night | +0.0, +0.3 | 0.0, −0.1 |
| Jul by night | +1.0 to +2.0 | +0.7 to +1.1 |
| A winter's day | +1.1 to +1.7 | +0.4 to +0.8 |
| 31 December, 21:30 | +1.2 to +1.8 | +1.0 to +1.6 |
| New Year's midnight | +2.5 to +2.8 | +2.2 to +2.9 |
| 17 May | 0.0 to +0.7 | −0.5 to +0.4 |
| Midsummer's eve | +0.2 | +0.5 to +0.8 |

| Measure | |
|---|---|
| The plain map (day, evening, twilight, night; four places, both ways up) against `origin/main` | 32 of 32 pictures byte-identical |
| The 85 places and one more of Nordmarka, with `date=2026-12-31T23:59` in the branch's address, both ways up | 172 of 172 byte-identical |
| The front page | 28 of 28; `apps/landing`, `packages/maze` and `packages/pixelkit` unchanged |
| The 51 run files and the maze's ghosts | byte-identical (run on commit `5d9161a`; what came after is drawing and tests) |
| First script | 53,458 bytes gzipped, 55 more than `origin/main` (limit 150) |
| `bun test`, viking | 1217 pass, 0 fail; `TYPE=system` and `REACH=classic` the same. With two other test runs beside it, two sound and score tests of the classic run went past their time limits; alone they pass |
| `bun test`, landing, maze, pixelkit | 18, 269 and 233 pass, 0 fail, in each of the three modes |
| The suite's time, in turn on a quiet machine | 380 s, 375 s for `origin/main` (limit 10 s over) |
| Types, every app and package and `-p tools`; the root build | clean |
| The frame walk; the mirrored walk | 55 pass, 0 fail; 33 pass, 1 fail (Korketrekkeren), as before |
| Every test file with the map in it, as if run on 14 October, 24 December, 31 December 23:59, 1 January 00:03, 17 May and 23 June | 304 pass, 0 fail on each |

Pictures: `~/.cache/claude-scratch-larshansen/o127/`: `sheet-upright.png`, `sheet-side.png` (each day beside the plain map at the same hour), `strip.png`
(a rocket's life, and midnight), and all of them in `pics/dev/iphone` and `pics/dev/iphone-side`.

`tools/links.ts` was not run (the lead runs it), nor `tools/first.ts`, which plays the levels and not the map; the map's making is in
`making.test.ts`. No phone and no person has seen any of it.

## 11. Undo

The whole: revert the branch's commits. One day: its word in `KEPT`, at the top of `src/levels/kartDays.ts`, set to `false` (`winter`, `jul`,
`newYear`, `may17`, `midsummer`). With all five false the map is as it was.
