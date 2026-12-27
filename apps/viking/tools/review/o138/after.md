# Order 138, what was done

Where things are drawn, and what the camera is given to follow. No word, rule, box, place, speed or sound is changed, and nothing in `packages/`. Decision record: `docs/adr/0117-what-is-far-away-stands-still.md`. How it is made: DESIGN.md, "each layer its share of the vertical" and "What the camera is given does
not jump". Pictures: `~/.cache/claude-scratch-larshansen/o138/pics/hand/`. What was before: `before.md`.

## 1. What is far away stands still

- **One height, reckoned in one place.** `stand` (`alive/rise.ts`) says once a frame where he *stands*: his height on the ground, held while he is in the air, and eased on the screen when he lands. It goes with the frame's `View` (`stands`), and `farDown` and `farPass` (`render/farpass.ts`) place every far layer by it. The eight places
  that did the sum for themselves ask there. The two sums order 137 made for Nordmarka are gone.
- **A far canvas goes its own share between two pixels too** (`render/glide.ts`). All canvases were moved by what was left of the street's own row, and every hill shivered by a pixel while the view climbed.
- **A test holds it** for every level and the encore, on the way up, at the top and as he lands (`render/still.test.ts`, with `glide.test.ts`; eight seconds).

How far the far, the middle and the near layer go, upright (390 x 844), in art px. In the air: he is 40 px up and the camera has not moved, at four places. On a ledge: he lands two tiles up, and it is the farthest a layer is from its own share of the camera's way.

| Level | In the air, before | now | On a ledge, before | now |
|---|---|---|---|---|
| Langkaia | 0 | 0 | 0 | 0 |
| Akershus | 17, 30, 30, 40; near 0, 0, 30, 0 | 0 | 23, 23, 0 | 0 |
| Rådhuset | 1, 22, 40, 1; near 1 | 0 | 7, 7, 7 | 0 |
| Slottet | 0, 11, 40, 37 | 0 | 11, 11, 0 | **5, 5, 0** |
| Holmenkollen | far 30, mid 22 | 0 | 35, 25, 0 | 0 |
| Akerselva | far 34, mid 30 | 0 | 39, 34, 0 | 0 |
| Nordmarka | far 36, mid 30 | 0 | 41, 34, 0 | 0 |
| Stortinget | 0 | 0 | 0 | 0 |
| Ekeberg | far 35 | 0 | 40, 0, 0 | 0 |
| Gamle Oslo | far 34, mid 30 | 0 | 39, 34, 0 | 0 |
| Bygdøy | 0 | 0 | 0 | 0 |
| Vigelandsparken | far 1, 40, 1, 1 | 0 | 14, 0, 0 | 0 |
| Korketrekkeren | far 40 | 0 | 46, 0, 0 | 1, 0, 0 |
| Østensjøvannet | 0 | 0 | 0 | 0 |
| Bjørvika | all three 34, 0, 34, 34 | 0 | 39, 39, 39 | 0 |
| Gamlebyen | 0 | 0 | 0 | 0 |
| The encore | 0 | 0 | 0 | 0 |

**What moves nearly unseen after he has landed.** Where the camera stands against a level's foot or top (Bjørvika's quays, Akershus's walls) it cannot go with him on to a ledge, and what is far away glides the last of the way by itself, at most 0.4 px a frame and under three seconds. It must: a still picture there has it higher.

**Looked at as films too:** ledges one over another (Ekeberg, Bjørvika), a ledge (Nordmarka), the lift (Rådhuset), a cannon (Holmenkollen), the church tower and the way down from it (Gamle Oslo), a lost life (Ekeberg: the hills go calmly back with the view). A start from the last flag was not filmed: it puts the camera there at once, as a level's start does.

## 2. The game as it moves

`tools/motion.ts` plays all sixteen levels and the encore by their proved routes with the page's own loop and camera, both ways up, and writes down what is drawn on each canvas in every frame. It takes eleven minutes here (659 s), with two browsers; the order said ten.

What is at least a tenth seen, the same tool on both builds:

| | Upright, before | now | On its side, before | now |
|---|---|---|---|---|
| 1. A layer that moves otherwise than its share by more than a pixel | 1,204 | **545** | 931 | **717** |
| of them by more than 6 px | 736 | 93 | 208 | 104 |
| 2. What shivers | 1,349 | **692** | 1,540 | **650** |
| 3. What pops | 1,335 | **723** | 742 | **714** |
| 4. The camera's speed changes in one frame by more than 3 px | 334 | **163** | 534 | **515** |
| by more than 5 px | 145 | 17 | 132 | 117 |
| by more than 7 px | 62 | 6 | 14 | 6 |
| the most | 60 | 10 | 49 | 9.5 |

How far each canvas went up and down in the whole game, art px, with him in the air and the camera at rest:

| | Sky | 0.12 | 0.2 | 0.4 | 0.6 | 0.8 |
|---|---|---|---|---|---|---|
| Upright, before | 19,593 | 8,471 | 9,619 | 10,741 | 1,613 | 5,980 |
| **now** | **6** | **110** | **103** | **501** | **63** | **244** |
| On its side, before | 23 | 159 | 111 | 1,950 | 297 | 3,600 |
| now | 23 | 69 | 20 | 180 | 205 | 137 |

What is left was looked at where it is most: things with a motion of their own, sails first.

**Mended, the worst first:**

- **The camera at a boss's entrance** (Gamle Oslo, 60 px a frame from a standstill; the troll, 30): it sets out over twelve held steps. How long it takes and how far it goes are as before.
- **The whole view to and fro** on what carries him (Bjørvika, Gamlebyen, 8 px every other frame): a belt takes him one pixel, then two, and the closer view led by that. His pace is taken at once when it grows and let go over 50 ms.
- **A threat that comes near or goes** (13 to 17 px in a frame): the view goes to it over 60 ms and leaves it over 30.
- **A level's floor that steps down at a column** (Stortinget, 12), **the sledge's lead as he sits down** (15.6): by degrees.
- **The moon in Gamle Oslo** went eighty pixels up in one frame as he landed on a roof. It sets behind the ridge, and the other comes in half a second. One cloud more for a taller sky comes the same way.
- **Ekeberg's lamps and birches and Gamle Oslo's trees**, which stand on the street's steps far off, hopped forty-seven pixels up a wall and down again. They slide there, three pixels a frame.

**What can reach him is seen as early as before, or earlier.** Upright, on three phones, the fewest steps before it is there: Vigelandsparken 63 to 111, Gamle Oslo 74 to 87, Gamlebyen 109 to 129, Stortinget 71 to 77; the only one lower is Korketrekkeren, 161 to 160.

**Looked at and left**, because no player would see it: sails being set, coins that turn, a train that drives out, flags that go up, a tree that comes from behind a house. The tool cannot tell them from a fault, so its lists do not go to nothing. Only the worst of each list were looked at; the hundreds of small ones below them were not, one by one.

## 3. Measured

On `1f226ce`, the last commit with anything of the game in it, against `origin/main` (`2b18dc4`), on the Pi, headless Firefox. After it only two of the suite's own files are changed (`still.test.ts`, `framewalk.ts`), and the suite was run again.

### A still picture is as it was

| | Upright | On its side |
|---|---|---|
| The 85 places (86 rows) as a player sees them | 86 of 86 to the pixel | 86 of 86 |
| the same with `&undressed` | 86 of 86 | 86 of 86 |

And in the page as it lives: he runs the route to a place and stops there for five seconds, two places a level, upright. Of the 13 where he stands on the ground, 11 are the same to the pixel. The two that differ are where the view itself is still moving: on Langkaia's raft, which rocks, and at Gamlebyen, where something that throws walks to and fro.

### Contrast with him in the air

Every sixteenth step along every route, only when he is in the air: every enemy, hazard, shot, coin and edge in view (CIE76).

| | Looks | Fell under 25 | Came over it | Enemies, hazards, shots: fell | under 25 before and now |
|---|---|---|---|---|---|
| Upright | 4,181 | **74** (40 coins, 34 edges) | 39 | **0** of 566 | 8, 8 |
| On its side | 7,113 | **29** (4 coins, 25 edges) | 1 | **0** of 971 | 25, 25 |

**This is not met as it was written,** and it cannot be, together with the other two. What is behind a coin in a jump is now what is behind it when he stands there, and that picture was not to be changed by a pixel. Of the 103 that fell, 91 are under 25 on today's build too, at the same place with his feet on the ground (measured there).
The other twelve are coins and edges a cloud or a soft edge goes past while the view climbs. Most are Akershus (52, by day, gold and yellow against pale walls and sky) and Ekeberg (31, edges against the evening). A jump used to help him there by chance.

### A frame

Drawn on this Pi, each build in turn and alone, the same frames of the route (every eighth step), the quicker of five drawings of each:

| | Before | Now | Difference |
|---|---|---|---|
| Upright, Ekeberg (438 frames) | 16.4 ms | 15.8 | **-0.6** |
| Upright, Bjørvika (506) | 17.2 | 17.1 | **-0.1** |
| On its side, Holmenkollen (362), the first time, two runs each | 17.7 | 18.6 | +0.9 |
| the same again, four runs each, the order turned about | 18.7 | 18.5 | **-0.2** |

The third line was measured again because it said dearer. One start of the browser lies up to 0.8 ms from the next with the same build, so nothing under that can be told apart here.

**What a layer that stands still saves.** On the lower steps of quality (2 of 4 here) the far layers are kept as pictures and drawn again when they move. In a jump they moved, so a jump cost more than standing; now it does not:

| Quality 2 | Standing, before | In the air, before | Standing, now | In the air, now |
|---|---|---|---|---|
| Ekeberg | 12.1 to 12.5 ms | 20.3 to 22.1 | 12.0 to 12.7 | **12.1 to 13.7** |
| Bjørvika | 17.7 to 20.1 | 24.1 to 26.6 | 18.3 to 20.0 | **18.0 to 20.0** |

At full quality (4) the layers are drawn every frame, before as now, and a jump costs the same as it did.

### First sights

`tools/first.ts --runs`, upright, each build alone; frames that took 12 ms more than those round them and had something made in them, the quicker of two passes:

| | Before | the most | Now | the most |
|---|---|---|---|---|
| Holmenkollen | 1 | 12.7 ms | 0 | 11.8 |
| Nordmarka | 7 | 22.1 | 6 | 18.1 |
| Ekeberg | 5 | 22.8 | 3 | 21.0 |
| Nabolaget | 5 | 17.0 | 3 | 18.2 |
| Bjørvika | 0 | 10.2 | 1 | 12.3 |

**So the 12 ms are not held here, on today's build or on this one** (18 frames before, 13 now). Five of the 13 are not on the list of the build before. It makes the same pieces, at the same step or the one before, and came under the limit with them: the clock differs by that much from pass to pass. In one of the five, Nordmarka's step 60, a piece of the far wood now falls in the same frame as two others. The other eleven levels were not timed.

The first script: 53,355 bytes gzipped, main's 53,421 measured the same way (the order's 53,478 is the build's own count; by that it is 53,416). `main.ts` lost more than it gained: 26 lines in, 53 out.

### Tests and the rest

| | |
|---|---|
| `bun test` in `apps/viking` | 1,360 pass, 0 fail, 465.6 s (main, the same night: 1,351 pass, 457.1 and 459.3 s: 6 to 9 s more, of 15 allowed) |
| the same with `REACH=classic`, with `TYPE=system` | 1,360 and 1,360 pass, 0 fail, on `1f226ce`; the four files that use what was changed after it again on the last commit, 118 and 118 pass |
| `packages/pixelkit`, `packages/maze`, `apps/landing` | 233, 269 and 18 pass, 0 fail |
| `tsc` in each app, and viking's `-p tools`; the root build | clean; good |
| The frame walk; mirrored | in the suite; 33 pass, 1 fail (Korketrekkeren), as before |
| The 51 run files, the ghosts of the maze | byte-identical |
| The front page | 28 of 28 byte-identical |

**What a test held and now holds otherwise:**

- `closer.test.ts`: at Langkaia, one jump down from a ledge (column 212), the landing is out of the view for 31 steps, was 28; the limit is 32 there, was 30. And Rådhuset and Akerselva are named where the closer view may go faster beside the wider one: both go slower than they did, the wider one more so.
- The frame walk chooses the frame farthest from rest by the plain rest, and not by the eased one: else it looked at another frame, in Korketrekkeren one with the old hole in it (below).

## 4. Not met, and not checked

- **First sights:** 13 frames over 12 ms in five levels (18 before), section 3.
- **The motion tool takes eleven minutes,** not ten.
- **Contrast in the air:** 103 looks at coins and edges, section 3.
- **Slottet:** two far layers go 5 px outside their way at a landing on a ledge (11 before).
- **Landings on a ledge** still change the camera's speed by 6 to 10 px a frame: that is its own way of following, and its numbers are Lars's. So are the 10 at the two cannons.
- **Stortinget, the wider view:** the fastest it goes across at 360 x 800 is 21 px a frame, 17 before.
- **Nobody has played it.** Whether the softer way to a threat is felt as slow, no measure here says.
- The start from a last flag is not filmed; with reduced motion, `render/still.test.ts` and `glide.test.ts` hold that nothing glides or fades, and no film was made.

## 5. Found and not mended

- **Korketrekkeren: a hole under the far spruces** in some frames, main's too (known since order 102, the mirrored walk's one fail).
- **Stortinget, on its side, step 2233:** the roof line and shade of a train lie over the rock a second before the train drives out.
- **Ekeberg:** a lamp still goes 3 px up and down once as the view comes to rest on a step.
- **Soft veils over a layer** (haze, a glow) go by whole pixels.
- **The front page** does not have this fault: its far layers are laid by the camera alone and never by him (read in its code, not filmed). In a low, wide window the camera itself goes up when he jumps, and all of it with it.
