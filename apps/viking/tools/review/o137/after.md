# Order 137, what was done

Drawing alone, and when a sign's words and one card come up. No word, rule, box, place or speed is changed, and nothing in `packages/`. Decision record: `docs/adr/0116-the-darks-own-light.md`. How it is made: DESIGN.md, "He has dressed the city up" and "Who has the words".
Pictures: `~/.cache/claude-scratch-larshansen/o137/pics/hand/`. What was before: `before.md`.

## 1. The first part: three small things

- **A coin is a coin all the way round.** Its edge is three pixels wide with a light in it, its half turns are fuller, and it is on edge for a shorter part of the same turn. Over all sixteen levels, 13,734 looks at a coin each hour:

  | | Under 25 before | after | Fell under |
  |---|---|---|---|
  | By day | 3,991 | 1,356 | 0 |
  | After dark | 3,624 | 493 | 0 |

  What is left is mostly Nordmarka, where a coin outside his lamp is dark on purpose (363 by day, 465 after dark), and Rådhuset by day (168).
- **A warning goes before a sign that only tells** (`warns`, on the sign). It waits no longer than a second and a half of the other one. At Langkaia, by the roofs and in English, the raft's words come 10 steps after he has passed their sign; it was 74. The nine that warn are in bold:

  | Level | Its signs |
  |---|---|
  | Langkaia | The Opera, The quay, **The saunas**, The longship |
  | Akershus festning | The gate, **The moat**, **The saluting battery**, The keep |
  | Rådhuset | Rådhusbrygga, The carillon, The lift, **The roof** |
  | Slottet | 17 May, Spikersuppa, Roadworks, The palace |
  | Holmenkollen | Ice, The steps, Snow cannon, The start |
  | Akerselva | Akerselva, The ski pole, Hjula, Aamodt bru |
  | Nordmarka | The headlamp, Ullevålseter, **The clearing** |
  | Stortinget | Stortinget, **Live rail**, Doors closing |
  | Ekeberg | Ekebergtrikken, **The wind**, Skulpturparken, The view |
  | Gamle Oslo | Vålerenga, Vålerenga kirke, Kruttverket, Snow clearing |
  | Bygdøy | Bygdøy, Fram, **Kon-Tiki**, The Oseberg ship |
  | Vigelandsparken | Vigelandsparken, The Angry Boy, The Monolith |
  | Korketrekkeren | Korketrekkeren, **The sledge**, Midtstuen |
  | Østensjøvannet | Østensjøvannet, The swans, The heron |
  | Bjørvika | Bjørvika, Building site, The hook |
  | Gamlebyen | Gamlebyen, The ruins, The water mirror, The harbour |

- **He gets to see the sky he won.** At Gamle Oslo the card waits five seconds after the rune when he does nothing; a tap brings it. No other level's end hides what it gave.

## 2. Nordmarka: he is afraid of the dark

| Flag | His light | How it goes | What the dark has |
|---|---|---|---|
| 1 The forest's edge | A string of small lamps between the spruces | One after another; the last flickers on again | Glow-worms in the moss |
| 2 The bog | A toadstool, as children have by the bed | It is shy: its cap comes down over its face | Foxfire on the fungus it stood on |
| 3 The marsh | A balloon with one of his boots under it, and its likeness in the water | Rises, smaller and smaller, and is a star | Stars in the still water, fireflies |
| 4 **Ullevålseter** | **Every lamp he could find, on the porch, the roof and the chimney** | Room by room; the candle has to be blown out | More stars, and the clouds that shine by themselves |
| 5 Jernhaugen | A lamp that turns and throws him on the trunks, waving to himself | Runs down like a musical box; a last wave | An owl |
| 6 The clearing | His camp: a hammock still swinging, a sleeping bag, an eye mask, a toy elk in shades. Nobody there | All at once | All of it |

Small ones hang on the way between: paper lanterns, jars, stars. A few at first, closer the darker it gets.

- **Quite dark** between his light and the dark's own: 22, 34, 24, 44, 20 and 28 steps at the six flags, and 10 at the last for one who runs. There all of it has come 50 steps after the flag, and the troll wakes at about 56.
- **While the troll is awake** nothing of it moves, and the dawn is as it was (`levels/nordmarkaHis.test.ts`).
- **By another hour** his lamps hang there and go out; the sky and what is in the water belong to the night.
- **The moon.** Upright it leapt about 110 px at every jump, in the live game too. Now it and the sky hang still.

## 3. Bygdøy: he is the exhibition

| Flag | Him | How it goes | What the place keeps |
|---|---|---|---|
| 1 The pier | A gate that is his head; the carpet is his tongue | Sucked in like spaghetti; he falls flat | An old anchor |
| 2 Fram's hall | A banner | The wind gets under it, and it is off over the roof | The ship's own drawing |
| 3 Fram's deck | Himself in wax and polar furs, in the ship's boat, looking for land | Melts down into himself, his hair last | A sledge on end and a pair of skis |
| 4 The balsa raft | His face on a new sail | It was only paint, and it runs; the wet cloth slides off | The old sail with its red mark |
| 5 **The longship's hall** | **A bust in gold** | **It is foil; under it he is chocolate; and he is hollow** | **A wooden bucket with bands of brass, that stood in him** |
| 6 Behind the prow | His portrait in oils | Snaps up like a blind, in nine steps: the shield's card comes ten to seventeen steps after the flag, and then the way goes out of the hall. The gilding comes off the frame | A strip of old weaving: horses, a wagon |
| 7 The gable | A stall of small ones that nod | They nod faster, and then nod off, one by one | A small boat somebody has carved |

**The Oseberg ship is a grave.** `levels/bygdoyHis.test.ts` lays every pixel of his, at every step, on every pixel of the ship, its stays and its cradle. It found the corner of the portrait's frame over a rope; the portrait hangs eight pixels higher now.

## 4. Measured

On `e56ca1b`, the last commit with code, against `origin/main` (`fcfacef`), on the Pi, headless Firefox. "With" and "without" are the same page with his things on and off. **Where part 0 changes a coin's look, "today" is part 0's own build** (`e076373`), so that a coin's new edge
does not count for the rest.

### A frame

Every step's frame drawn once with and once without, which first in turn, along the whole route, nothing else running.

| Level | Hour | Screen | More a frame, mean | median | 95 in 100 under | Limit |
|---|---|---|---|---|---|---|
| Nordmarka | its night | iPhone upright | **0.82 ms** | 0.66 | 3.56 | 1.2 |
| Nordmarka | its night | iPhone on its side | 0.74 | 0.58 | 3.54 | 1.2 |
| Bygdøy | day | iPhone upright | **0.30** | 0.16 | 2.08 | 1.0 |
| Bygdøy | day | iPhone on its side | 0.33 | 0.18 | 1.88 | 1.0 |

### First sights

| Level, iPhone upright | Frames over 12 ms by something made: before | now | The most: before | now |
|---|---|---|---|---|
| Nordmarka | 4 | 3 | 20.2 | 15.2 |
| Bygdøy | 5 | 6 | 23.6 | 19.5 |

Eight of the nine make nothing of this order's: they are a gorge, spruces, granite, a hall, the ship, the far woods, as before. **The ninth does:** at Bygdøy, step 118, a frame is 12.9 ms over, and one of the nodding dolls is painted ahead in it, beside a sheen of the level's own. (On the build before it was under 12.)
In Nordmarka there was one of 14.8, a lamp's picture beside a piece of the floor; since then a frame that has made a piece of the level's own paints nothing ahead (`ahead`, `alive/dressed.ts`). It does not see a sheen, which is kept elsewhere (`pixelkit/kept.ts`).
The first script: 53,478 bytes gzipped, 1 more than main's 53,477 (the limit is 100).

### Contrast

Every 6 steps along the whole route, every enemy, shot, coin and edge in view (CIE76). The rule: nothing that is 25 or over today may fall under it.

| Level | Screen, hour | Looks | Fell under 25 | Came over it | The least enemy, before and now |
|---|---|---|---|---|---|
| Nordmarka | upright, its night | 2,344 | **0** | 2 | 60.0, 60.0 |
| Nordmarka | on its side, its night | 4,276 | **0** | 6 | 60.0, 60.0 |
| Bygdøy | upright, day | 2,652 | **0** | 2 | 69.2, 69.2 |
| Bygdøy | on its side, day | 4,132 | **0** | 5 | 69.2, 69.2 |
| Bygdøy | upright, night | 2,652 | **0** | 0 | 59.2, 59.2 |
| Bygdøy | on its side, night | 4,132 | **0** | 0 | 63.8, 63.8 |

The troll: 480 looks, the lowest 15.9 before and 15.6 now; under 25 in 27 of them, before and now. In Nordmarka most edges and coins outside his lamp are under 25, as before.

Coins over all sixteen levels: section 1.

### Flashing

`render/flash.test.ts` takes every piece of both levels and is green. In Nordmarka no art pixel goes there and back more than three times in a second, at any flag, either way up; the most that go once are 1,155 (the balloon), of a limit of 6,996 upright. The painted sail was over a desktop's limit at first (1,403 of 1,376); its wet colours lie nearer each other now.

### Signs

Of 232 signs passed along the proved routes, 222 are read to the end by somebody who never stops; it was 223. The one is Langkaia's second, The quay, in English and with the quick body: the raft's warning takes its place after 171 of its 235 steps. None lies over anything he needs.

### Tests and the rest

| | |
|---|---|
| `bun test` in `apps/viking` | 1,351 pass, 0 fail, 458.5 s (main 1,340 pass, 450.0 s: 8.5 s more, of 15 allowed) |
| the same with `REACH=classic`, with `TYPE=system` | 1,351 and 1,351 pass, 0 fail |
| `packages/pixelkit`, `packages/maze`, `apps/landing` | 233, 269 and 18 pass, 0 fail |
| `tsc` in each app, and viking's `-p tools`; the root build | clean; good |
| The frame walk; mirrored | in the suite; 33 pass, 1 fail (Korketrekkeren), as before |
| The 51 run files, the ghosts of the maze | byte-identical, on `fe8fe98`; what came after changes Bygdøy's drawing and two tests, and Bygdøy's three files were run again on the last commit: byte-identical |
| `&undressed`, the 85 places against part 0's build | upright 86 of 86, on its side 86 of 86, to the pixel (the list has 86 rows) |
| The front page | 28 of 28 byte-identical |

**Two held things are widened for the painted sail** (`alive/dressed.test.ts`): it may be near a jump, and with reduced motion it is compared at the same place of the raft's round, for the raft itself moves.

## 5. Not met, and not checked

- **One first sight is over 12 ms with a thing of this order's in it**: 12.9, at Bygdøy, step 118 (section 4).
- **One sign fewer is read to the end** (222 of 232), because a warning goes before it. Asked for, but it is so.
- **Coins under 25 are still many**: 1,356 looks of 13,734 by day. 363 of them are in Nordmarka's dark, 168 at Rådhuset, 100 each at Akershus and Gamlebyen.
- **Everything at Bygdøy has not a rope and a plate** (section 6).
- **Behind the prow the camera leaves the hall** as soon as the shield's card is gone: what the place keeps there is seen beside the shield, dimmed, for two seconds and a half, and clearly for about a third of one.
- **Not checked:** anything on a real phone, at speed, by a person. Whether a runner sees how dark it gets between his light and the dark's own is a guess from strips of pictures. Sound was not touched and not listened to.

## 6. Departures from the order

- **The toadstool grows on a fungus on a spruce,** not on a stump: on the ground there it would stand within three tiles of a jump.
- **The small lamps on the way** between two flags are behind him when he reaches the next, and go out where he does not see it.
- **The banner hangs on the strip of wall by the flag,** and is 94 px high, not as high as the hall: higher up it is out of the picture on its side, and wider it lies behind the coins.
- **The wax figure stands in the ship's boat,** hung over the deck, not on the deck: there he would have stood among what one jumps on.
- **The bust stands on a bracket on the wall.** The museum's own rope is under it.
- **The shop is a stall on two legs,** not a cart: the gable's first step is narrower than a cart.
- **The velvet rope is only at the pier, and a plate at four of the seven** (the pier, the banner, the bust, the portrait). At the others a rope would stand before a coin, the shield or an edge.
- **The painted sail is an exception from the rule of three tiles from a jump** (`RIDES` in `alive/dressed.test.ts`): the order puts it on the raft, and the raft is jumped on to. It hangs where the raft's own sail hangs.
- **Nordmarka's moon and sky hang still** when he jumps. Not in the order; without it all he had won leapt a hundred pixels.

## 7. Found, not mended

- **On its side the top edge of the portrait's frame** is just out of the picture at the sixth flag, since it hangs clear of the ship's stay.
- **With `&undressed` the moon in Nordmarka still leaps** about 110 px at each jump upright, as on the live site today; and the far ridge goes up about 40, dressed or not.
- **Coins in Nordmarka's dark** are often under 25 outside his lamp, down to 3.
- **Two empty folders, `--port=5197` and `--port=5198`,** lie in the root of the checkout on the Pi. git does not see them. Not made in this round, so left.
