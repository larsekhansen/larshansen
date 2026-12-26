# Order 136, what was done

No word, rule, enemy, coin or piece of ground is changed, and nothing in `packages/`. Decision record: `docs/adr/0115-the-sky-may-be-dressed-too.md`. How it is made: DESIGN.md, "He has dressed the city up".
Pictures: `~/.cache/claude-scratch-larshansen/o136/pics/hand/`. What was before: `before.md`.

## 1. The first part: four things in the way

- **Langkaia's signs.** The first is up on the Opera's roof, near where he starts. On the quay route the raft's words now come 74 steps after he has passed their sign (it was 114) with the snappy body in English, 10 in Norwegian (48); with the classic body 10 and 0.
  Whoever runs along the quay has them before the edge. Whoever takes the roofs, in English, gets them about as he jumps. What would be enough for that one too: a rule that a warning goes before a sign that only tells. Not made; it belongs to "Who has the words".
- **The LOKI board** stands a little further along: he no longer starts in front of it.
- **Langkaia's first flag:** its scarf goes off high and behind him, not along with him over the jump.
- **Rådhuset:** the scarf goes back the way he came, over no bell. The white frame is round the one bell he waits for.

## 2. Gamle Oslo: the northern lights are his

| Flag | Where | What is let go | Near him |
|---|---|---|---|
| 1 | The street, before the first roof | The lime lock: its curl goes out of it, and it hangs as a green ray | The snow on the first roof |
| 2 | The block's roof | The left horn folds, and shoots up as the tallest ray | A skylight |
| 3 | The lane behind the church | The left side of the hair hangs straight, lock by lock | The lantern's glass |
| 4 | **The church tower** | **The face: the grin goes out, and the shades drift apart as two dark clouds with a lit top** | The copper spire |
| 5 | By Kruttverket | The right side of the hair, begun at the flag; it waits while the plough is awake | A window in the red house |
| 6 | Kværnertoppen | The last curl; and then the whole sky is the town's | The snow in the street |

- **It is not there in the first frame.** It is made in small parts while the level's name is up, and comes up over two thirds of a second.
- **One part at a time.** Two flags close together, or the fifth's part held half way by the plough, are taken one after the other.
- **After the last flag** there are 24,048 pixels of green and none of his (`levels/nabolagetHis.test.ts`).
- **Left alone:** nothing of his is on, before or over Kruttverket or the yellow house, and nothing says anything about them. What is left of him by then is one short curl high up at the other side. The lane behind the church is as dark as it was: the sky lights nothing there but
  the glass of its lantern.
- **By another hour** (a player may ask for a day on the map) it does not hang, and nothing on the ground has its light.

## 3. Ekeberg: everybody screams

| Flag | Who | How it stops |
|---|---|---|
| 1 | One spruce, its hands to its cheeks | Struck dumb; looks to both sides; coughs; stands as a spruce stands |
| 2 | Two lamps with a banner with his shades | One stops and looks at the other, who goes on alone; then it too; the banner is let down, and they are lit |
| 3 | Two birches hand in hand by the bench | Look at each other, let go, look away |
| 4 | An oak that holds up his poster | Looks at it; puts it behind its back |
| 5 | The whole wood's edge, ten of them | The silence goes through them like a wave; the smallest is last. A blackbird in the top |
| 6 | Loki on a crag, his back to us, waving to the town | The flag; it is quiet; he turns; and now it is he who screams. A second and a half, and he is gone |

Not touched: the sculptures and the sheep.

## 4. Measured

On `f1a5b9b`, the last commit with code, against `origin/main` (`8d40330`), on the Pi, headless Firefox. "With" and "without" are the same page with his things on and off. Frames, first sights and contrast were measured on the commits just before it (`e29450a`, `c4a92a6`); what came after changes what is drawn in one case
alone, with everything switched off, and one number in a test.

### A frame

Every step's frame drawn once with and once without, which first in turn, along the whole route.

| Level | Hour | Screen | More a frame, mean | median | 95 in 100 under | Limit |
|---|---|---|---|---|---|---|
| Gamle Oslo | night | iPhone upright | **1.10 and 1.19 ms** (two builds that differ by nothing it draws) | 0.76, 0.78 | 3.92, 3.98 | 1.2 |
| Gamle Oslo | night | iPhone on its side | 0.60 | 0.22 | 3.42 | 1.2 |
| Ekeberg | evening | iPhone upright | 0.87 | 0.80 | 2.44 | 1.0 |
| Ekeberg | night | iPhone upright | 0.85 | 0.78 | 2.48 | 1.2 |

At Gamle Oslo it is met with nothing to spare. Two thirds of it is the making of the next sky, a part a frame; at rest it is about half a millisecond. The first 500 steps cost 2.4 on the mean, for the first skies are made there.

### First sights

| Level, iPhone upright | Frames over 12 ms by something made: main | now | The most: main | now |
|---|---|---|---|---|
| Gamle Oslo | 5 | 3 | 19.7 | 18.4 |
| Ekeberg | 3 | 2 | 17.9 | 20.6 |

None of them names a thing of this order's: they are a street's tiles, a quarry's wall and a lamp, as on main. The sky waits when a frame has something else new in it. Ways in, cold, again, a life lost: Gamle Oslo 182, 48, 37 ms (main 323, 48, 42; an earlier run of main gave 170 cold), Ekeberg 151, 37, 33 (147, 50, 32).
The first script: 53,422 bytes gzipped, 3 fewer than main's. Gamle Oslo's own file 6.8 kB more, Ekeberg's 6.1, `feel` 0.8.

### Contrast

Every 24 steps along the whole route, every enemy, coin and edge in view, with and without (CIE76). The rule: nothing that is 25 or over today may fall under it.

| Level | Screen, hour | Looks | Fell under 25 | Things whose mean fell under 25 | The least enemy |
|---|---|---|---|---|---|
| Gamle Oslo | upright, night | 484 | 3 (24.9, 23.3, 23.3) | 0 of 101 | 64.7, a cat, as today |
| Gamle Oslo | upright, by day | 484 | 0 | 0 of 101 | 69.4, as today |
| Gamle Oslo | on its side, night | 1,235 | 6 (23.3 to 24.6) | 0 of 100 | 64.6, as today |
| Ekeberg | upright, day | 506 | 0 | 0 | 67.7, a crow, as today |
| Ekeberg | upright, night | 506 | 0 | 0 | 58.8, as today |
| Ekeberg | on its side, day | 1,217 | 5 (24.6, 24.2, 13.1, 16.0, 21.3) | 1 of 98 (24.9) | 60.0, as today |
| Ekeberg | on its side, night | 1,217 | 9 (23.4 to 25.0; from 25.0 to 25.6, and one from 28.9) | 0 of 98 | 50.9, a crow, as today |

The furthest any enemy fell: a crow before his hair, 84 to 66 (Gamle Oslo on its side); at Ekeberg a crow before the crag, 92 to 81.

**The lights keep away from the enemies' own colours.** Nearest of the sky's inks to any of an invader's: 35.6. The strongest pink up there has a chroma of 53 where theirs has 81; the strongest lime 50 where theirs has 95. Held by `levels/nabolagetHis.test.ts`.

### Flashing

`render/flash.test.ts`. Of each piece, the art pixels that go there and back more than three times in a second:

| Piece | iPhone upright (limit 6,996) | on its side (4,800) | desktop (1,376) |
|---|---|---|---|
| The spruce | 7 | 7 | 7 |
| Two lamps | 120 | 120 | 120 |
| Two birches | 33 | 33 | 32 |
| The oak | 477 | 477 | 474 |
| The wood's edge | 632 | 632 | 412 |
| The railing | 404 | 404 | 404 |
| Gamle Oslo's six small things | 0 | 0 | 0 |

**The sky:** no pixel more than three times in a second, at any flag, either way up. There and back once within a second: at most 1,169 pixels (limit for flashing over and over: 1,376).

### The rest

| Check | Result |
|---|---|
| `bun test` in viking | 1,340 pass, 0 fail, 451.1 s; main 1,330 pass, 459.4 s the same hour (a small test of mine ran beside it for some ten seconds) |
| With `REACH=classic`, and with `TYPE=system` | 1,340 pass, 0 fail, both |
| pixelkit, maze, landing | 233, 269 and 18 pass, 0 fail |
| `tsc` in each app and `-p tools`; the root build | clean; exit 0 |
| The frame walk; mirrored | in the suite, 0 fail; 33 pass, 1 fail (Korketrekkeren), as on main |
| The front page | 28 of 28 byte for byte |
| The 51 run files and the ghosts | byte for byte (all on `c4a92a6`, 12 of them again on the last commit) |
| `&undressed`, the 85 places against main | upright 85 of 86, on its side 85 of 86, to the pixel. The one is Langkaia's first step: its sign and its board are moved (section 1) |

**One held number is changed:** `alive/answers.test.ts` holds each level's quietest stretch, and Rådhuset's is 15 columns now, was 14. The bell over the roof stands in column 176, and its white frame reached two pixels into column 175. The frame is gone from the bells he is not at, as the order asks,
and nothing that lives is taken out.

**One limit is changed:** the test of the dash on to a raft (`game/rules.test.ts`) has thirty seconds. The five others the lead named had limits of their own already (60 to 300 seconds).

## 5. Not met, and not checked

- **Contrast is not wholly met.** 23 looks of 5,649 fell under the line that were over it. Nine are at Gamle Oslo, the lowest 23.3: eight coins, most of them seen edge on, and an edge with the flag's ring going by. At Ekeberg on its side two edges of the ground have a pale trunk or a crown go by behind them for a moment, and one coin
  hangs before the woods at the crag's foot; it goes from 7 to 42 as it turns, today too. At night nine looks at coins there go from a
  hair over the line to a hair under it. No enemy, no hazard.
- **The raft's words** for somebody who takes the roofs, in English (section 1).
- **A frame at Gamle Oslo** is at the limit, not well under it.
- **Not checked:** anything on a real phone, at speed, by a person. Frame cost and first sights were measured on the iPhone's size alone. Whether a runner sees Loki turn is a guess from a strip of pictures.

## 6. Departures from the order

- **Loki stands at a railing of his own,** on a crag behind the restaurant, not at the deck's. The last flag is 216 px before the deck, and upright its railing is out of the picture.
- **The gate and the tram's stop do not scream.** Upright they stand behind him at the first flag, out of the picture. Two lamps, two birches and an oak do instead.
- **The far oaks of the hedge have no faces:** at that size a face is four pixels. The wood's edge is ten trees of its own in front of them.
- **The shades' two clouds** stay through the fourth and the fifth flag, and are gone by the last.
- **The window of the red house** is dark while the sky hangs, or its own lamp hid what is mirrored in it.
- **The far ridge** stands lower and lighter under the lights: it covered his grin, and then stood dark behind the coins.

## 7. Found, not mended

- **On its side the last curl is behind the page's own bar** at the fifth flag. It lets go where one hardly sees it.
- **A coin that is seen edge on** is often under 25 in these two levels, with his things or without: down to 7 for a moment of each turn.
- **`first.ts` and the frame tools share ports** with anything else that runs: two batches at once give a page from the wrong build without a word.
