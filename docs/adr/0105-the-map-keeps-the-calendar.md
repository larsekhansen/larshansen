# 0105. The map keeps the calendar: five days of the year on the line map, by Oslo's clock

Decided 2026-12-24 by the order 127 implementer, on the lead's order (`docs/games/orders/127-the-map-knows-the-day.md`), from the aspect map's
W2 and Q1. Within [0002](0002-code-drawn-pixels-no-asset-files.md), [0014](0014-personal-details-discreetly.md), [0050](0050-the-glamour.md),
[0098](0098-fair-warning.md), [0102](0102-light-that-falls.md) and [0103](0103-made-as-it-comes-into-view.md), which stand. Amends
[0072](0072-light-on-the-phone.md) (how the map rests on New Year's night). Before and after: `apps/viking/tools/review/o127/`.

## Context

The map already had Oslo's hour, and snow in the air from December to February. The snow lay nowhere, and no day differed from another. The
map is where one comes back to, so it is the place where a year can be seen to pass.

## Decision

**1. One place keeps it, the line map.** The levels have their own weather and their own days (Slottet is always 17 May), and none of them
changes with the date.

| Day | When, in Oslo | What the map shows |
|---|---|---|
| Winter | 1 December to the end of February | Snow on everything that has a top, thin ice, a darker and stiller fjord |
| Jul | 1 December to 13 January | A great spruce with white lights, paper stars and seven-armed candlesticks in windows, an oat sheaf with bullfinches; 23 to 26 December a bowl of porridge by Jernhaugen's door |
| New Year's night | 31 December 18:00 to 02:00 | Small rockets far off behind the ridge, and each in the water; the whole ridge for ten minutes from midnight |
| 17 May | that day | Flags on the open stations and along the viaduct, birch by the doors, the longship dressed |
| Midsummer's eve | 23 June 19:00 to 01:00 | Bonfires on the far shore, with smoke and a road of light each |

These five because each is something the town itself puts out, and each can be seen from a bridge over the fjord. 13 January is St Knut's
day, when jul is carried out.

**2. What day it is, is said in one pure function.** `dayOf(now)` in `alive/calendar.ts` takes a moment and answers from Oslo's wall clock, for a
visitor in any time zone. Nothing else works a date out. The kit's `skyFor` still says when there is snow and when flags are out, and the map
follows it.

**3. The drawing is one file, and a day that is none of these draws nothing.** `levels/kartDays.ts`; `kartArt.ts` calls it where each thing
belongs. A plain day is the map as it was, to the pixel. `KEPT` at the top of the file has one switch for each day.

**4. It is something that stands in the town, never a sign.** Nothing is written, nothing can be taken or gone into, and nothing lies over a
rune's stone, a station's mark or a board (`CLEAR`). Snow lies on a board's top edge only. Nothing tells of the porridge.

**5. Fireworks are worked out from the clock, not run.** Which rocket opens when, where and in what colour follows from the seconds from
midnight (`alive/rockets.ts`), so there is nothing to start, and two people who look at the same moment see the same sky. The slots they are
dealt to cannot hold more than three openings in a second, an opening takes half a second, and none is wider than 36 of the view's pixels.

**6. A span comes and goes over three seconds** while someone looks. A map just opened shows its day whole.

**7. On New Year's night the map does not rest as deep.** With a rocket in the air it draws thirty times a second and not fifteen (0072, order 90); with
none it rests as on any night.

**8. `?debug&date=2026-12-31T23:58` sets the map's moment**, in Oslo's time. Without `debug` it does nothing, and it moves the map alone.
Tests go through the days by name (`MAP_DAYS`, `render/fields.ts`), so none depends on the day it is run.

## What each rung drops

| Rung | On the map's days |
|---|---|
| 4 | nothing |
| 3 | the steam from the bowl; the roads of light stand still. The rockets fly |
| 2 | half of the rockets and the glow round the rest; the bonfires; the snow's own light on the far ridge by night. The rockets' light in the water is drawn four times a second |
| 1 | as 2 |
| 0 | as 1; what 0104 hides |

The lying snow, the tree, the stars and the candlesticks stay at every rung. With reduced motion everything stands still, and the fireworks
are one hanging picture: three before midnight and seven for a while after.

## What stays out

- Halloween, Valentine's Day, Easter and the like: shops keep them more than the town does.
- Anything of Loki's: no neon, no glitter ball, no pink. Those say that he has been there (0050).
- Birthdays and names, and where anyone lives (0014).
- A present, a prize or a thing to do on a certain day. Someone who does not come that day has lost nothing.
- A sound. New Year's night is silent; that is a question for Lars.

## Consequences

- The map's colours are held off the roles on every day by `palette.test.ts`; what is laid on the winter's dark water is held on that water by a
  test of its own, since no painted colour says how dark it is.
- Snow by night is laid a second time over the hour's tint, at three tenths of itself, since the tint took it down with everything else. At
  twilight it is not: it came too near the calm outline's pale blue.
- A sixth day is a span in `calendar.ts`, a switch in `KEPT`, its drawing in `kartDays.ts` and its name in `MAP_DAYS`.
