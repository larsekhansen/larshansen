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

Bonfires on the far shore, three or four in view, each with a thin smoke that leans off the fjord and a road of its light in the water.
