# Order 127, what was done

No change to `packages/pixelkit`. Decision record: `docs/adr/0105-the-map-keeps-the-calendar.md`. To look at a day:
`?debug&told&date=2026-12-24T20:00#kart` (Oslo's time).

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
| A winter's day | ×0.91 (44 to 36) | ×1.01 (63 to 57) | ×0.99 (56 to 55) | ×1.00 (58 to 56) |
| 17 May | ×1.00 (58 to 55) | ×1.00 (43 to 43) | ×0.99 (56 to 54) | ×1.00 (52 to 52) |
| Midsummer's eve | ×1.00 (50 to 49) | ×1.00 (47 to 47) | ×1.00 (36 to 36) | ×1.00 (45 to 45) |

Three places are below today's:

- **He himself against snow by night**: 59 to 50 at worst. The ground behind him is lighter than the dark ridge was. He is still among the things that
  stand off most.
- **The gold rune stones in a winter's day**: 44 to 36. The sky is paler and warmer than October's blue, which is gold's own opposite.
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
- Fewer sparks to a rocket than first made, for the time they took.
- Bonfires at Stortinget stood behind the buildings. They were moved to the gaps, and at Stortinget held upright there is hardly one.

## 9. What each rung of the ladder drops

| Rung | |
|---|---|
| 3 | The steam from the bowl. Roads of light stand still |
| 2, 1 | Half of the rockets and the glow round the rest; the bonfires; the snow's own light on the far ridge by night. The rockets' light in the water is drawn four times a second |
| 0 | As 1, and what ADR 0104 hides |

The lying snow, the tree and the stars are the same at every rung (`rung3-jul` to `rung0-jul`). With reduced motion the fireworks are one hanging picture:
three before midnight, seven for 25 minutes after it, each changing for another over half a minute.

**The map's rest.** On New Year's night the map rests at thirty frames a second while a rocket is in the air, and not at fifteen. With none in the air it rests
as on any night. That is read from the code and a test; no phone's battery has been measured.

## 10. Measures

MEASURES

## 11. Undo

The whole: revert the branch's commits. One day: its word in `KEPT`, at the top of `src/levels/kartDays.ts`, set to `false` (`winter`, `jul`,
`newYear`, `may17`, `midsummer`). With all five false the map is as it was.
