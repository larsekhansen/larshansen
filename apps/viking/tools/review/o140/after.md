# Order 140, what was done

**Part 1, Korketrekkeren: whole. Part 2, the edges: done where it was worth it,** seventeen edges in four levels. Drawing only. No word, rule, box, place, speed, tune or rumble is changed, and nothing in `packages/`. Decision record: `docs/adr/0119-the-dressing-may-come-along.md`. How it is made: DESIGN.md, "Korketrekkeren: the snowball" and "An edge he can
trust". Pictures: `~/.cache/claude-scratch-larshansen/o140/pics/hand/`. What was before: `before.md`.

## 1. The snowball

One idea: **Loki has had himself built in snow at the top, larger than life, and the head comes off.** It rolls beside the run, below it, a little ahead of whoever rides. At every flag it runs into his next thing, takes it with it and is larger. At Midtstuen it stops, and falls apart.

| Flag | What stands there first | What the ball does | What the evening gets back |
|---|---|---|---|
| 1, the top | Himself, a hand on a hip and the other to the stars, in his own hair and shades | The head nods twice, too heavy for its neck, and goes | A coal tit finds a new place to sit: on the neck. Farther on, two pairs of skis stood in the snow with a rucksack and a flask: they will be back in a minute |
| 2 | His name on a banner between two poles | Rolls through it, and has one pole with his name on it from there | A hare on its evening way over the slope. It lies flat while the ball goes by, and sits up |
| 3 | Five small ones of him, as in a bowling alley, and one behind | Bowls them over, and takes one | The one behind only rocks. Its hair falls off: it was somebody else's snowman all the time |
| 4, before the barrier | His loudspeaker, with the beat on it | Takes it | A cabin. Its lamp is lit when the ball no longer stands before the window |
| 5, before the gap | His hot tub, steaming | Takes it, without the water. Then it jumps the gap beside him, slowly, with everything on it | A stack of wood with an old sledge against it |
| 6 | A string of seven lamps between two spruces | Is held by it. The far tree lets go, then the string gives, and the lamps go round and round the ball | Three lanterns of snow, lit |
| 7, Midtstuen | A tape between two poles: his own finish | Over the line, first of one. It rolls slower and slower, and stops against nothing. A moment. Then it falls apart: a heap with all of his in it, and on top the small head it began as, its shades askew | One on foot going home, with a rope over the shoulder, and on the sledge the one who has fallen asleep |

**A mind of its own.** It hops three humps in the snow as he takes the three bumps in the run. It jumps a stump. It goes behind a bank of snow and comes out with a small spruce on it. It is slow after each thing it has taken, and then in a hurry. After the lamps a second hare sits in its way. It lies flat as the ball comes, runs ahead of it as far as it dares, and turns aside.

**The furrow** is behind it all the way, and stays.

**The three on sledges** look back over a shoulder as he comes up, and up after him as he goes over.

**The hole under the far spruces** (#363, item 1): where the forest opens there is a hill now, and those on either side stand on it.

### Can anybody take it for something he must do something about?

The least distance in the game's own pixels from anything drawn of the ball, what sticks out of it with it, over every step of the ride as the page plays it by itself (the test's own walk, which sets off a little later from the first flag, in brackets where it differs):

| To | Upright | On its side | The test's floor |
|---|---|---|---|
| Himself, the sledge under him | 12, step 487 (16) | **8.8, step 488** (11) | 10 |
| The run's crust, the four rows that show its edge | 3, step 1169 | 2, step 2027 (1) | never touched |
| A sledger he must jump | 6, step 1169 | 8.3, step 2434 | 5 |
| What he must duck for: a branch, the barrier | 17 | 17 | 10 |
| The gap's near edge | 9.9 | 7 | 5 |
| The gap's far edge | 9 (9.2) | 12.6 | 5 |
| The coins over the gap | (43) | (43) | 10 |
| The owl | 126 (125) | 125 | 5 |

**The least of the whole ride is one pixel:** on its side, right before the gap, between the ball's top and the lowest row of the run's crust. It does not touch it. **The 8.8 to him** is the snowman's own head as he rides over it, before it has left its neck; it stands still there, and comes no nearer whatever his speed.

It has no outline and nothing of the red that hurts. Never once is it over the run but at the gap, and there it is below his feet and off the edge he lands on. `levels/korketrekkerenHis.test.ts` holds the floors at every step of its own walk, both ways up.

Stretch by stretch, from flag to flag, as the page plays it. A second is sixty steps.

| After flag | How long, and how much of it whole in the picture | Ahead of him, px | Its radius, up / side | How wide with all on it, up / side | Least to what he must read, up / side |
|---|---|---|---|---|---|
| 1 | 8.0 s, all | 3 (the statue under him) to 142 | 7 to 11.5 / 7 to 10.5 | 18 to 24 / 18 to 23 | the run 6 / the run 2 |
| 2 | 7.6 s, all | 51 to 131 | 11.5 to 15 / 10.5 to 13 | 23 to 41 / 22 to 38 | the run 3 / the run 12 |
| 3 | 6.1 s, all | 52 to 123 | 15 to 18.6 / 13 to 15.7 | 30 to 61 / 26 to 55 | the run 13 / the run 7 |
| 4 | 3.6 s, all | 17 to 80 | 18.6 to 22.2 / 15.7 to 16.4 | 46 to 69 / 40 to 56 | the run 7 / the run 4 |
| 5, the gap | 5.2 s; upright all, **on its side 4.6** | 12 to 100 | 22.2 to 26 / 16.4 to 19.3 | 56 to 76 / 45 to 61 | the run 3 / the run 2 |
| 6 | 7.8 s, all | 43 to 110 | 26 to 30.5 / 19.3 to 21 | 62 to 85 / 56 to 65 | the run 6 / the run 4 |
| 7, till the sledge stops | 1.7 s, all | 40 to 101 | 30.5 / 21 | 71 to 85 / 60 to 65 | the run 7 / the run 5 |

Whole in the picture for 2,406 of 2,406 steps upright, and 2,370 of 2,406 on its side: the 36 are its foot, as it lands after the gap (steps 2041 to 2077). It never meets the words' plate while it rolls; the words were up for 507 steps of the walk.

## 2. An edge he can trust

The worst of the two lists, Nordmarka's apart, are 47 different places. Each was cut out of the picture at the step where it is worst. **Seventeen are mended.** Each before and after, side by side: `pics/hand/edges.png`.

| Place | What was wrong | What was done |
|---|---|---|
| Nabolaget, the fourth house's chimney, both edges (41, 9) | Red brick on navy, half as wide as what bears him, and its foot hung four pixels over the roof | A cap as broad as what bears him, under thick snow; the moon down its side; its foot on the roof |
| Nabolaget, the terrace he waits on, both edges (168 and 173, 14) | No line at all between the wall and the wall behind it | Snow, four pixels deep, out over the ends, and a dark line under |
| Nabolaget, the church tower, both edges (128 and 131, 2) | A thin line with the northern lights behind it | The same snow |
| Nabolaget, two eaves (78, 11 and 112, 11), and the other houses' with them | The roof ran out into the dark | The snow hangs thick at the eave |
| Holmenkollen, the hole in the path, both edges (30 and 32, 9) | The palest thing in the picture was the hole | The hole is in shade, and so is the snow under its two lips |
| Holmenkollen, before the inrun (175, 16) | Snow against snow and sky | The same lip, over its own shade |
| Bygdøy, the longship's gunwale, both ends (172 and 199, 14) | It lay in the hall's dusk with the hall | A pale rim and a dark strake, drawn over the dusk |
| Ekeberg, four ends of the hill (74 and 80, 12; 176, 11; 192, 8) | Olive on brown | The last of the grass is long and bleached with the sun in it, over a dark hollow |

**Looked at and left, seen all the same:** Langkaia 6, 9 (the Opera's own slope going on); Nabolaget 10, 15 (the woodshed has its snow); Akershus 45, 26, 238, 3 and 250, 3 (the merlons' stone against the sky, plain to see); Bjørvika 90, 14 and 200, 10; Rådhuset 206, 3; Akerselva 34, 12, 93, 16 and 128, 12; Østensjøvannet 85, 19 and 140, 19 (a yellow ledge goes on from the edge); Ekeberg 251, 6 (where the
rune is); Holmenkollen 72, 10 and 91, 12 (the blue rail). In all of these the tool compares two boxes of six by four pixels, and the line between them is what one sees.

**Not mine to mend by the order:** Vigelandsparken's, stone against trees, and Nordmarka.

**Left, and not good:** Slottet 132 to 135, 23, where the crowd stands before the edge (below, "Found"); Gamlebyen 56, 19, faint at night.

### What the numbers say, and what they do not

The two lists taken again. Looks at an edge under 25, before and after; a look is one edge at one of every sixteenth step while he is in the air. The other eleven levels' code is unchanged, and their lists were not taken again.

| Level | Upright | On its side |
|---|---|---|
| Ekeberg | 37 to **18**, of 81 | 67 to **33**, of 178 |
| Nabolaget | 36 to **35**, of 105 | 92 to **84**, of 220 |
| Holmenkollen | 14 to **13**, of 45 | 26 to **26**, of 83 |
| Bygdøy | 12 to **12**, of 40 | 27 to **27**, of 78 |
| Coins, in all five levels | unchanged: 23, of 720 | unchanged: 35, of 1,207 |

**By this number only Ekeberg and the chimney are much better** (the chimney's two edges from about 6 to 24 upright and from 10 to 30 on its side). **At Nabolaget's tower and eaves it says worse:** the tower's right edge from 14.6 to 13.1 and from 23.1 to 19.1, its left from 18.6 to 12.8; the eaves from 10 to 6 and from 5 to 2. The tool sets the mean of six pixels by four just inside the edge against the same
just outside. Snow that hangs out over the end is outside to it, and a pale line over a dark one is grey. So the same cut-outs were measured another way too (`bin/rim.py` in the scratch folder): the best contrast across any one line within six pixels of the edge. That is nearer to what an eye does, but it is my own number, made after the mends:

| Edge | The best line, before to after |
|---|---|
| Ekeberg 192, 8; 176, 11; 74, 12; 80, 12 | 21.1 to 29.7; 20.4 to 28.5; 20.0 to 27.6; 16.2 to 18.8 |
| Nabolaget's chimney, both ways up | 16.0 to 23.4; 22.0 to 34.2 |
| Nabolaget's tower | 16.2 to 22.9; 17.1 to 20.4 |
| Nabolaget's eaves 78, 11 and 112, 11 | 21.3 to 27.3; 13.7 to 15.0 (on its side 18.6 to 24.0) |
| Holmenkollen's hole, 30, 9 and 32, 9 | 20.7 to 24.0; 18.8 to 24.8 |
| **Nabolaget's terrace, 173, 14** | **19.4 to 17.8, and 20.8 to 16.8: lower** |
| **Holmenkollen 175, 16** | **10.5 to 7.8: lower** |
| **Bygdøy 172, 14** | **38.5 to 36.4: lower** |

The last three are clearer to my eye all the same: a slab of snow where there was a white corner board and no line; a lip with its shade; a pale rim. **Look at `edges.png` and judge them there, not here.** Bygdøy's gained least.

## 3. Departures from the order

- **The last flag's thing is a tape,** a finish line of his own. The order has nothing for it. The heap comes after it, by itself.
- **The quiet things come with the dressing.** With `&undressed` the slope is as empty as it was. They are what his things leave behind.
- **More than was asked:** the coal tit, the three humps, and the hare that runs before it.
- **It stops 34 pixels sooner than first built.** The sledge stops by itself at Midtstuen, and he who lets go of the stick there saw a quarter of the heap outside the picture, upright. The proved route runs on and never showed it.
- **The first stars are not there.** The run's sky has its own.
- **It turns more slowly than a ball of snow its size would.** What sticks out of it carries it; as fast as the bare ball it flickered on a large screen, over the limit of the flash test.
- **On its side its foot is out of the picture** for some 36 steps as it lands after the gap: there is no more room under the run there.
- **`packages/` is as it was.** Two shared tests know this level now: `alive/dressed.test.ts` (here he rides, and his things lie below the run) and `render/flash.test.ts` (the ball at its largest).

## 4. The measures

On `bb8d6c8`, the last commit the page is made of, where nothing else is said (`0275792` after it shortens one test). After `320aa16` only the drawing of Korketrekkeren is changed: `3f4efe4` is one hare, `d64fdec` and `271cd3a` make the drawing cheaper, `bb8d6c8` is for the tests' own page. The whole walk's pictures, every eighth step, are the same after `271cd3a` as on `3f4efe4` but for three of 776: there the ball has just taken something, and waits three to five steps for its new picture. What is not met, or only nearly, is first.

| Measure | Asked | Got |
|---|---|---|
| Contrast in the lane on Korketrekkeren, every sixth step, against main (on `3f4efe4`) | nothing falls below 25 that is over it today | **One look does, and it is a hazard:** on its side, the barrier at step 1854, 26.2 to 24.1, of 2,783 looks. The bar is on its way down then, and what is measured is where it will lie: the new hill is behind it, a little darker than the fjord was. Closed, it is 44.9 (main 44.6). Upright none of 1,660 |
| Edges in the air, the order's lists | fewer under 25 | Ekeberg halved and the chimney mended; the other three levels nearly as they were, and some edges lower (above) |
| The ball whole in the picture, as he rides | | Upright always. **On its side its foot is out for 36 steps** at the gap |
| Frame, against main | 1.0 ms at the most, on average | 0.63 upright (14.48 to 15.11), 0.85 on its side (13.61 to 14.46), 380 steps, three rounds; main against itself 0.33 and 0.50 either way, so the second decimal says nothing. On `271cd3a`: 0.71 and 0.80. **It was over** (1.01 to 1.13, and 1.34) on the two commits before those, and was mended |
| Suite time | 15 s at most over main's | 490.7 s, main 479.1 right after it, nothing beside them: **11.6 over** (on `0275792`; it was 13.6 to 17.1 over before the ball's flash test was shortened) |
| First sights over 12 ms (on `271cd3a`) | none | None: the most is 12.0 upright and 11.2 on its side. On `3f4efe4` the ball's own picture made up to 20 ms in one frame as it took something; it is made a few rows at a time now, also then |
| Tests | green | pixelkit 233, maze 269, landing 18 (on `320aa16`), viking 1,371; viking with `REACH=classic` 1,371 and with `TYPE=system` 1,371; none fails |
| Mirrored walk | 34 of 34 | 34 of 34 (on `320aa16`); main 33 |
| Types, every app and viking's tools; the root build | clean | clean |
| First script | 100 bytes at most over main's 53,352 | 53,352 bytes, the same |
| Run files (51) and the maze's ghosts | byte-identical | 51 of 51, and the ghosts (on `320aa16`) |
| Front page | 28 of 28 | 28 of 28 (on `320aa16`) |
| `&undressed`, 85 places (86 pictures), against main | identical but for the hole and part 2's mends | 73 of 86 upright, 72 of 86 on its side (on `320aa16`; Korketrekkeren's five again on `271cd3a`, the same answer). Each that differs was looked at: Korketrekkeren's middle and its three heavy places (the hill under the spruces), Nabolaget's start and three heavy places, and its middle on its side (eaves, terrace), Ekeberg's three heavy places, and its middle on its side (grass), Holmenkollen's heavy 3, and heavy 1 upright (the snow's lip) |
| The same places dressed | nothing else differs | The same pictures differ, and no others |
| What moves as it should not (`tools/motion.ts`, Korketrekkeren, on `3f4efe4`) | nothing new that is a fault | No camera jerk, and nothing one sees of the hills or the wood. New pops upright 8, on its side 3: the head as it leaves its neck, and the furrow, which is laid ten pixels at a time under the ball. New on its side: the hare's leap |
| Flashing (`render/flash.test.ts`) | none | None over the limit. The ball's worst second is right after the gap: 1,213 art px, where a desktop allows 1,376 and a phone 4,800 or more. With reduced motion 0 |
| Reduced motion | fades, nothing rolls | Held by `korketrekkerenHis.test.ts`, and looked at every 48 steps: the ball stands where the flag has set it, larger each time |

## 5. Proudest and weakest

- **Proudest:** the gap. He is in the air, and beside and below him it is in the air too, slowly, with a hot tub on it. And the snowman that only rocks, loses its hair, and was somebody else's all the time.
- **Weakest:** on its side it is a small ball. There is half the room under the run, so it is 21 pixels in radius at the end against 30 upright, and its foot is out of the picture as it lands. And in part 2 the numbers move little outside Ekeberg: the pictures are better than the counts say, and by night the tint over everything says how light snow can be.

## 6. Found and not mended

Worst first.

1. **Slottet 132 to 135, 23: a crowd stands before the edges of a gap** and hides them, and a yellow ledge behind it too. A matter of where the crowd stands, not of paint.
2. **Coins at night and in the wood.** Not one coin in the air is easier to see than it was: the lists' coins were not begun, the edges came first. Rådhuset's coin 6 is brown on brown brick, and is told by its light alone.
3. **Vigelandsparken's stone edges against trees** (seven of the worst 47), and Nordmarka's: outside the order.
4. **Gamlebyen 56, 19** is faint at night.
5. **The tool that lists the edges cannot see a line.** It compares the mean of two boxes: a pale line over a dark one averages to the wall's own grey. A better number would take the best split within six pixels (`rim.py` in the scratch folder does).
6. **On its side the words at Midtstuen lie over the lowest three rows of the heap** for some 40 steps, if he runs on without a stop. The words are whole, and lie over it.

To undo it: `git revert` of order 140's commits on `snowball`.
