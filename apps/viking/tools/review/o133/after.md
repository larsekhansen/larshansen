# Order 133, what was done

No change to the rules, to `packages/` or to any picture with `?debug&undressed`. Decision record: `docs/adr/0112-each-level-dressed-by-one-idea.md`. What the round learnt about cloth: DESIGN.md, "He has dressed the city
up". Pictures: `~/.cache/claude-scratch-larshansen/o133/pics/final/`.

## 1. The two levels

**Akerselva: the mills weave for him.** More of the same cloth at every flag, and each comes undone in its own way.

| Flag | His | How it goes | What is there then |
|---|---|---|---|
| 1 | A ball of yarn as large as the treetop it lies on, a cat on top, the thread off down the river | The ball spins and shrinks under the cat | The cat, with a small ball |
| 2 | A weaving mill with a leopard tongue out of its loading door | Slurped back in | A lamp in the door, a bale of sailcloth on the hoist, a gull |
| 3 | A bolt of it over the flume, on three pegs | The pegs pop, one, two, three, and it sails away | Somebody's washing |
| 4 | A gown pinned on a tailor's dummy | The pins pop, the cuts fall one at a time | The bunad that was being sewn |
| 5 | A chimney laced up in a corset, holding its breath | The laces ping, the corset bursts, and it breathes out | It smokes |
| 6 | **The gown, as large as a factory, two chimneys through its sleeves** | It is unravelled from the hem, row by row, on to the cat's ball | Two chimneys, a washing line, the cat asleep on a very large ball |

**Stortinget: every sign says LOKI.** Four signs, and each turns back as only that kind of sign does.

| Flag | His | How it goes | What is there then |
|---|---|---|---|
| 1 | The station's name on a board of flaps: hearts and LOKI | The flaps run | STORTINGET |
| 2 | The T as a pair of lips | It blows a kiss and turns round on its bolt | The T |
| 3 | **The map, its five lines bent into his profile, with wig and shades** | The lines spring back | The map of the lines |
| 4 | A dressing-room mirror, LOKI on it in lipstick | Wiped off with a cloth on a pole; the wig falls off its shelf | A mirror, a coffee cup, the paper |

The small names on the wall's band are his too, until the flag they belong to. The boards with the trains' times, the trains, and every word of the story are as they were. Each level has an ordinary sign of its own: the river's
lifebuoy on its post, the platform's sign.

## 2. Contrast, and a measure that looked from the wrong place

The first runs drew a picture only every 24th step, so the camera trailed far behind him, and measured views no player has. The figures here are from one that draws every second step, as a slow phone does
(`~/.cache/claude-scratch-larshansen/o133/bin/contrast2.ts`). It found the last flag's pillar, whose yellow edge went by in front of leopard on both screens; the gown got pink there (a tier on the small one, two rows of boa on the
great one). Earlier rounds' contrast figures were measured the first way.

Along the two routes, a look every 24 steps, against `&undressed` (CIE76):

| | Looks | Under 25 undressed, and dressed | Newly under 25 | More than 5 lower | Enemies lower, of looks |
|---|---|---|---|---|---|
| Upright, day | 958 | 198, 170 | 1 (27.9 to 24.9) | 18 | 9 of 130 |
| Upright, night | 958 | 216, 196 | 0 | 30 | 12 of 130 |
| On its side, day | 2,561 | 489, 461 | 3 (26.4 to 24.5, 25.6 to 24.6, 30.4 to 24.7) | 66 | 35 of 439 |
| On its side, night | 2,561 | 602, 579 | 3 (25.6 to 24.4, 25.9 to 24.1, 25.2 to 23.9) | 66 | 31 of 439 |

The lowest look at any enemy is what it was in all four. Measured one to three code commits before the last: the upright night before the great gown's second row of boa, which only adds pink over leopard at its hem; the rest as the pictures are now.

## 3. The measures

On `8c3d6c0`, the last commit with code in it, but where it says otherwise.

| | origin/main (`b075e8b`) | This branch |
|---|---|---|
| First script, gzipped (limit +100) | 53,553 | 53,557 |
| `&undressed`, 86 pictures of the 85 places, to the pixel | - | 86 of 86 upright, 86 of 86 on its side |
| Dressed, upright | - | 79 of 86 the same; the seven others are all in Akerselva and Stortinget |
| The 51 run files; the maze's ghosts | - | 17, 17 and 17 of 17; byte-identical |
| The game's suite, one after the other on one machine (limit +15 s) | 1,298 pass, 420.0 s | 1,298 pass, 421.1 s: +1.1 s |
| with `REACH=classic`, with `TYPE=system` | - | 1,298 pass, 1,298 pass |
| `pixelkit`, `maze`, `landing` | - | 233, 269, 18 pass |
| The frame walk; mirrored | -; 33 pass, 1 fail (as of order 129) | 55 pass; 33 pass, 1 fail (Korketrekkeren) |
| The front page | - | 28 of 28 (a first run gave 22: another of my own pages was on its port) |
| `tsc` in every app and `-p tools`; the root build | - | clean; exit 0, the same files as measured here |
| The three new addresses for Lars | - | 3 of 3, each looked at |

**Flashing** (ADR 0098, limit 1,376 art px at 1280 x 800): the most is the gown's 992, then the bolt's 480 and the
corset's 472; at Stortinget the map's 140. Upright on a phone the great gown is 1,385 of 6,996.

**A frame's cost**, his things on and off in one page, mean of a route (limit 1.0 ms by day, 1.2 by night), one commit earlier (only how the gown is made has changed since):

| | Day | Night |
|---|---|---|
| Akerselva, upright; on its side | 0.74; 0.94 | 0.95; **1.22** |
| Stortinget, upright; on its side | 0.22; 0.26 | 0.24; 0.28 |

**First sights** (limit 12 ms over the frames round it), upright: none of his is over. The great gown took 21 ms in one frame and is made over three now, the same picture to the pixel. Akerselva: 1 frame over (13.9, a
recoloured sprite of 12 x 14, not one of this round's), main 0. Stortinget: 4 over, main 5; all of them are the station's own floors and shafts.

## 4. Not met

- **A frame at Akerselva by night, on its side: 1.22 ms, over by 0.02** (three runs before the last mending gave 1.25, 1.22 and 1.27). It is not one piece: the far layer needs a pass of its own whenever any of his is in view
  (order 129's design), and on a wide screen by the river one always is.
- **Seven looks newly under 25** of 7,038, the lowest 23.9. Five are coins, one a salmon, one a ledge's edge. What is dressed has 99 fewer looks under 25 than what is not, over all four.
- **An enemy's contrast is lower in 87 looks of 1,138.** A piece behind an enemy always changes the number, up or down; the lowest at any enemy is what it was.
- **At a run the flap board and the T finish near the left edge** of an upright screen, and the map's upper edge is cut a little on its side.

- **Not measured:** any real phone, and any sound (there is none in it). Contrast on an iPhone.

## 5. Departures from the order

- The gown does not hang in Aamodt bru's cables: at a run its tower is out of the picture at the touch, 32 px behind its flag. The chimney in the corset is one I put up.
- The wall's posters with a small map on them are not changed, nor the band's name at the far end (x 4048), which no flag has in view.
- The gown is smaller on a phone on its side, and has a pink tier there.

## 6. Found, and not mended

- Near trees at Akerselva's last flag have trunks that end in the air over the pool, on a phone on its side. They did before.
- `contrast.ts`, as used in orders 131 and 132, measures from a camera that lags (section 2).

## 7. To undo it

A level: take `dressed` out of its `art` in `levels/akerselva.ts` or `levels/stortinget.ts`. All of it, the earlier orders' too: `DRESSED.on = false` in `alive/dressed.ts`.
