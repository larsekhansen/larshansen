# Order 131, what was done

No change to `packages/pixelkit`. Decision record: `docs/adr/0110-he-may-be-nearly-caught.md`. How it works: DESIGN.md, "He has dressed the city up". To see the levels without it: `?debug&undressed`.

| Part | | What still looks weakest in it |
|---|---|---|
| Slottet, five flags | done | At a run the theatre leaves the picture before the dancers' third kick, and only their boots are seen to fly |
| Loki on the balcony | done | On a phone on its side the top of his wig is cut by the picture's edge while he waves; the curtain's rail is not seen until the viking climbs |
| Order 129's two pieces that flashed: Langkaia's tower, Rådhuset's ship | done (the lead's addition) | The ship's sails no longer bounce at half-mast |
| Holmenkollen, seven flags | done | On its side the jump's hat is over the picture's edge: the scarf and the falling shades are what is seen |
| The two levels' own ordinary signs (#457) | done | |
| No sign's words over a piece at the touch (#457) | done for these two levels | Langkaia's tower, which the issue names, is as it was |

## 1. The pieces

What each does as the ring reaches it. **Bold** is the level's large one.

| Flag | Slottet | Holmenkollen |
|---|---|---|
| 1 | **His hair on Stortinget's dome winds itself up into a soft ice, stands and sways, and goes up over the flagpole** | The snowman's hair whirls off; he blinks, and lifts his own bucket to whoever it was |
| 2 | The theatre's columns are two dancers: three kicks, the boots fly off, the tights fall down as tights do, the frills swim away | The boots take fright and are off |
| 3 | His washing goes its own ways: the gloves fly off as a bird does, the tights run along the line, the jacket takes the wind, the shorts land on a chimney and are blown off it; the house's own towels and socks are run out | The leopard skis lean forward side by side, slide off, and take the jump over the gully by themselves, in a V |
| 4 | The dyed tree shakes itself like a wet dog, and the dye comes down as blossom | The tights climb down the flagstaff and run |
| 5 | The horse before the palace has had enough: it shakes off the mane, which lands on the rider's raised hat, and kicks off the platform boots | The spruce draws breath three times and sneezes hair, shades and snow off |
| 6 | | The boa unwinds from the trail's lamp and swims off |
| 7 | | **The jump's hat fills like a balloon and races him down the inrun, the scarf after it; the shades hang on by one arm, fall, hit the hut and go over its edge** |

**The balcony.** He waves to the crowd with a white glove on. The viking comes near: he sees who it is, stands quite still, backs in behind the curtain still waving, the wig sticks between its halves and is pulled in.
His shades are left on the rail until the rune's ring takes them and the curtain. The show hurries, up to five times its pace, for one who hurries.

## 2. How the rules are held

- **A near miss.** He is gone before anyone is within two tiles, at a run, in the classic body and at a dash, begun whenever (`show/balcony.test.ts`). Once a visit; not for one who is up there already.
- **He is a picture.** No red outline, behind a balustrade, never toward the viking, on no ledge, not over the rune.
- **Never fooled, it stays off, the lanes, the colours, after dark, reduced motion:** order 129's tests now hold these two levels too (`alive/dressed.test.ts`).
- **No flashing** (ADR 0098): no test held this for his pieces before this round. `render/flash.test.ts` ("what comes off at a flag") now measures every piece of all five dressed levels as it comes off, at three sizes,
  with no exception.

Art pixels that flash more than three times in one second, inside a ten-degree field, the camera still. The limit is 6,996 on an upright iPhone, 4,800 on its side, 1,376 at 1280 x 800. All with the final test:

| | Before: upright, on its side, 1280 x 800 | Now | What was done |
|---|---|---|---|
| Langkaia's tower (**live, over the limit from order 129 until this one**) | 1,830, 1,830, **1,816** | 761, 761, 759 | The wig that has come off is drawn in softer tones. Nothing moves differently |
| Rådhuset's ship (**live, over the limit from order 129 until this one**) | 3,776, 3,776, **3,514** | 920, 920, 787 | The sails that fall are in softer tones, and hang still at half-mast where they bounced |
| The dome's hair | 4,606, 3,984, **2,370** | 440, 440, 354 | Turns slower; goes up in softer tones |
| The dancers | 2,364, 2,364, **1,877** | 1,326, 1,326, 1,093 | A kick every 20 steps, not 15; a hop of one pixel with each |
| The jump's hat | 5,894, 4,718, **3,346** | 1,901, 1,853, 1,035 | One sway, not a shiver; the roses pale once it has filled; the shades swing once and bounce lower |

"Before" is `da67381`, where a first cure of the dome and the hat had already been tried. `ends` is the same for the tower and the ship (190). The nearest to the limit now is the boa, 1,354 of 1,376. With the camera
following him, everything that has stripes flashes more, the city's own windows too; ADR 0098 does not count that, and neither does this.

## 3. The measures

The run files, the ghosts, the front page, the mirrored walk and the suites with `REACH=classic` and `TYPE=system` ran on `3cff49e`. After that only drawing changed, and what drawing can touch ran again on `dcd528e`, the
last commit with code in it.

| | origin/main (`38915d8`) | This branch |
|---|---|---|
| First script, gzipped (limit +100) | 53,501 | 53,501 |
| `&undressed`, 86 pictures of the 85 places, to the pixel | - | 86 of 86 upright, 86 of 86 on its side |
| Dressed, upright | - | 79 of 86 the same; the seven others are all in Slottet and Holmenkollen |
| The 51 run files; the maze's ghosts | - | 17, 17 and 17 of 17; byte-identical |
| The game's suite, one after the other on one machine (limit +15 s) | 1,279 pass, 408.7 s | 1,288 pass, 415.2 s: +6.4 s |
| with `REACH=classic`, with `TYPE=system` | - | 1,288 pass, 1,288 pass |
| `pixelkit`, `maze`, `landing` | - | 233, 269, 18 pass |
| The frame walk; mirrored | -; 33 pass, 1 fail (as of order 129) | 55 pass; 33 pass, 1 fail (Korketrekkeren) |
| The front page | - | 28 of 28 |
| `tsc` in every app and `-p tools`; the root build | - | clean; exit 0, the same files as measured here |
| The three new addresses for Lars | - | 3 of 3, each looked at |

**A frame's cost**, his things on and off in one page, mean of a route (limit 1.0 ms by day, 1.2 by night):

| | Day | Night |
|---|---|---|
| Slottet, upright; on its side | 0.62; 0.74 | 0.75; 0.92 |
| Holmenkollen, upright | **1.09** | **1.38** |
| Holmenkollen, on its side | 0.94 | 1.19 |

**Contrast**, along the two routes, a look every 24 steps, against `&undressed` (CIE76):

| | Looks | Under 25 on main, and dressed | Newly under 25 | More than 5 lower | Enemies and hazards lower, of looks |
|---|---|---|---|---|---|
| Upright, day | 681 | 120, 118 | 1 (30.1 to 24.8) | 11 | 17 of 122 |
| Upright, night | 681 | 131, 132 | 1 (28.8 to 22.3) | 12 | 12 of 122 |
| On its side, day | 1,319 | 227, 220 | 1 (28.9 to 23.6) | 32 | 20 of 238 |
| On its side, night | 1,319 | 263, 255 | 3 (25.0 to 22.9, 25.5 to 24.5, 31.7 to 7.2) | 42 | 18 of 238 |

At Langkaia and Rådhuset nothing is newly under 25 or more than 5 lower than on main; three looks at one pigeon are lower, by 2.5 at most (84.1 to 81.6).

## 4. Not met

- **A frame at Holmenkollen, upright: over by 0.09 ms by day and 0.18 by night.** It was 1.15 and 1.43 before the jump's scarf was made one picture and drawn only in view. Not chased further, as the order asks.
- **Six looks newly under 25**, all at coins but one. The one is a ledge's edge before the palace (31.7 to 7.2, one look, the horse's statue behind it), by night, which nobody meets at Slottet: a player's Slottet is always by day.
- **An enemy's contrast may not be lower, says the order; in 67 looks of 720 it is**, by more than 5 in seven. None of them is under 74, and the lowest look at any enemy is what it was. A piece behind an enemy always changes the
  number, up or down.
- **First sights: one of his is still over 12 ms**, upright: the horse's mane at Slottet (13 to 14 over, in a frame that also makes Stortinget's front). Four were; the rider, the tights and the skis are made with less work now, the same
  pictures to the pixel. Frames over in all, his or not, two passes, Slottet and Holmenkollen: main 8 upright and 8 on its side, this branch 9 and 12. Most of the branch's are main's own things (the palace, the University, the
  paving). Two on its side could not be pinned on anything (steps 66 and 2030 at Slottet).
- **Not measured:** any real phone, and any sound. Contrast on an iPhone upright (it was measured on the narrower Android).

## 5. Departures from the order

- Slottet's heart sign stands at column 207 when the city is dressed, not 66, so that a flag's ring finds it in view. With `&undressed` it is where it was.
- The balcony is on no flag's list: he goes in by himself, and the rune takes what he left.
- The washing hangs over the roofs on an upright phone and along the eaves on its side, where there is no room over the roofs. There it is partly behind the school's banner.
- `REACH=classic`, `TYPE=system` and the run files were not run again after the last drawing changes.

## 6. Found

- **"No flashing" was a rule with no measure.** Mended here, see above.
- **A statue took 40 ms to make** because each stroke of it went over the whole picture; so did the tights of order 129. Mended here.
- **`links.ts` can call an address "ok" that is not** (not mended): it checks the level and the `x`, not whether he stands where the text says. This round's first address had him at the foot of a wall, and then on the palace roof.
- Langkaia's tower stands behind a sign's words at the touch (#457). Not touched.

## 7. To undo it

The balcony: take its entry out of `levels/slottetHis.ts`. A level: take `dressed` out of its `art`. All of it, order 129's too: `DRESSED.on = false` in `alive/dressed.ts`.
