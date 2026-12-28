# Order 143, what was done

**Part 1, Gamlebyen: whole. Part 2, the last eight who had not seen him: whole, all eight.** Drawing only. No word, rule, box, place, speed, hour, tune or run is changed, and nothing in `packages/`. Decision record: `docs/adr/0122-what-he-lights-a-flag-puts-out.md`. How it is made: DESIGN.md, "Gamlebyen: the fair in the ruins" and "The last eight". Pictures:
`~/.cache/claude-scratch-larshansen/o143/pics/hand/`. What was before: `before.md`.

## 1. The fair in the ruins

One idea: **Loki has built a fair on the old town, and it is night.** At the start the fair lights the whole sky over the ruins. Each flag puts out one ride and takes a seventh of the glow, and what comes instead is what was there, and the stars.

| Flag | His ride | What was there | How it goes |
|---|---|---|---|
| 1, 16 | The gate: two dragons in sunglasses, one pink and one lime, an arch of lamps, a horned helmet on top | A stave church's portal, the same two dragons biting each other's necks, and the church behind it | The lamps fall off the arch, the glasses go, the helmet's horns turn out to be the gable's |
| 2, 52 | The bouncy castle, breathing | St. Clement's, whole, its bell, a candle in each of its two windows | The air goes out of it, a column at a time, and it lies in folds round the church |
| 3, 96 | The carousel, as large as a house, eight-legged horses | A horse mill: a shingled roof on posts, a pole, a stone | The horses shake off four legs each. One stays and walks round; the others go off along the wall |
| 4, 139 | The big wheel, helmets upside down for gondolas, all of it once more in the water, **himself in one of them** | A treadwheel crane, which lifts a stone to the tower that has just built itself, with a mason on top | The gondolas drop off. He is inside the wheel and has to run |
| 5, 182 | The shooting gallery: round targets, tin ducks | Shields along the wall, seven, none like another | The targets turn on edge one by one. The ducks fly |
| 6, 216 | The house of fun: his face over the whole hall, the mouth is the way in, the hair is candyfloss | The hall's front and its door with the light in it. The candyfloss is wool, and somebody spins it | His face goes out from the brow down. The eyes go last |
| 7, 244 | The roller coaster, its train a sea serpent in sunglasses | The dark, and the serpent | The humps sink, one after the other. **Two do not. They move** |
| The rune, 270 | | **The old town in the morning:** turf roofs, smoke straight up, church, stave church, hall, mill, crane, the wall with its shields, ships, a horse, a shutter that opens. A child has the fair's one balloon | There is no joke in it |

**Himself in the wheel.** He sits at the top with his candyfloss until the third flag. Then he comes down over the whole crossing, and there is the viking on a stone in the water. He looks the other way and pulls the helmet down to his eyes, and as the wheel takes him up again he is a great man once more. At the fourth flag it is a treadwheel, and he is on the inside of it. He walks, then runs, the stone goes up; and he is thrown out of it, over the town wall, like a star.

**The sky.** Red-violet over the park, and a step darker for each flag, on the side of the town where the light still burns. From the fourth flag on one sees the Milky Way. At the harbour nothing is left but the torches, the moon and the stars.

**The old town at the harbour.** The blocks with rows of lit windows that stood there are low log houses with grass on their roofs while the level is dressed.

## 2. The last eight have seen him

**The archers show whose turn it is, and where no arrow comes.** Each has forty free steps between two arrows. He who has just shot holds an open hand out toward the other, whose bow is bent just then, and after that he finds himself an arrow and looks along it. To one who is within their four blind tiles both his palms come up: there is nothing he can do. One who is past is waved off. A test asks the rules themselves, at every quarter of a tile, whether an arrow would come there.

**The slingers** (Bygdøy) look after him, have their nose in the bag for a stone, and weigh it with their eyes on him. **The ring-throwers** (Vigelandsparken) find the next ring and then have a good look at him through it. **The bat** (Nordmarka) has two white eyes that go after him whichever way it flies, long ears when it starts, and a grin when it has hit.

The bent bow, the sling going round and the arm with the ring are where they were, at the steps they were. Clock, step and box are untouched.

## 3. Departures

1. **The gate is no gate he goes in under at once:** a stone of the park's own stands in the middle of it, and he jumps that. The arch is over him while he does.
2. **He does not follow the viking's `x` in the wheel,** only the step and the third flag. In a wheel that turned with the viking he would have stood still when the viking did, and the joke is that he cannot stop it.
3. **A dark seam beside fourteen stone edges,** two to six pixels, on the street's own canvas. It is the only thing of this round in the street's plane. Without it 34 looks upright and 72 on its side fell under 25.
4. **The wheel's light lies on the corner of the town wall** it stands behind. That corner is dark on main and nearly vanished before the white gondolas.
5. **The church and the crane's tower are darker toward the foot** than the night would have them, for the same reason.
6. **The carousel has five horses,** not six, and the treadwheel six spokes, for the flashes.
7. **The archers' gestures reach two pixels outside the look's box** to each side. Nothing else in the game that shows he is seen does. In the box one could not see a hand. They stay two pixels inside the bent bow.
8. **The house of fun has nobody in it.** The hall's door with its light is there when the face has gone.
9. **What is part 2 is seen with `&undressed` too,** as the order says.
10. **Older tests that were widened:** the list of who may import `dressed` and which levels are walked (`dressed.test.ts`), the light census's list (`lights.test.ts`: the coaster's own coils), and the mid-ground's test of what pops (`fore.test.ts`), which reckoned with the place a block had before it was moved out of the way.
11. **Sound:** the castle's sigh is the small sound his things already make, twice. No new voice. I have not heard it.
12. **`levels/bjorvikaHis.ts` lost its drawing helpers** to a file of their own (`alive/easel.ts`), which Gamlebyen uses too. Its pictures are the same.
13. **The big wheel's legs are longer when the phone is on its side and he goes up onto the wall.** The bank goes down out of the picture there while the wheel comes up with him, and with the legs it had it hung in the air.

## 4. Proudest and weakest, found and not mended

**Proudest:** the bouncy castle that sinks in folds round St. Clement's, and himself on the way down in the wheel with the helmet over his eyes.

**Weakest:**

1. On its side the castle is whole for only half a second before its flag. Three quarters of it is there for four seconds.
2. Upright, the carousel and the coaster are wider than the picture: 87 and 77 % of them fit at once.
3. A big wheel and a treadwheel share only half their area (48 to 50 %). It is the round and the hub one knows again, not the outline.
4. A ride is gone in a quarter of a second to a second after the flag, and he who runs on looks at the next stone just then. What it became stands there longer than the change does.

**Found, and not mended, worst first (all of it is on main too):**

1. The serpent's neck comes down to 9.4 against what is behind it, in ten looks upright (11.9 on its side, 13.1 on main). Not touched, since the order leaves the serpent alone.
2. Two first sights of the level's own are over 12 ms each way up on main.
3. The ring a flag sends out costs the engine 0.5 to 1 ms a frame for 60 to 100 steps, in every dressed level.
4. Upright, the dawn's sky has two faint level edges while it comes (about 75 and 190 pixels down, step 5320).

## 5. The rides, least first

How long each is seen before its flag, on the proved route. "Whole" is as much of it as fits in the picture at its most; in brackets how much of the ride that is, where it is not all of it. Seconds, and steps after the flag's touch until nine tenths of its light is out / until nine tenths of what was there stands clear.

**Upright**

| Ride | Whole | Three quarters | Half | Light out / the old thing there |
|---|---|---|---|---|
| Coaster | 0.1 (77 %) | 1.3 | 2.1 | 14 / 44 |
| Gallery | 0.3 | 1.0 | 2.1 | 24 / 34 |
| Carousel | 0.3 (87 %) | 1.9 | 2.5 | 14 / 402 |
| House of fun | 0.5 | 2.1 | 3.9 | 54 / 58 |
| Wheel | 0.7 | 4.2 | 5.5 | 14 / 334 |
| Castle | 1.1 | 2.0 | 2.5 | 30 / 60 |
| Gate | 1.4 | 1.7 | 1.7 | 38 / 34 |
| Himself in the wheel | 7.3 unbroken, 3.4 of them down by the viking | | | |

**On its side**

| Ride | Whole | Three quarters | Half | Light out / the old thing there |
|---|---|---|---|---|
| Carousel | 1.1 | 4.3 | 5.5 | 14 / 402 |
| Wheel | 1.3 | 1.6 | 4.9 | 68 / 334 |
| Coaster | 1.4 | 2.6 | 3.6 | 12 / 40 |
| Gate | 1.7 | 1.7 | 1.7 | 42 / 42 |
| Gallery | 2.8 | 4.0 | 4.8 | 24 / 34 |
| Castle | 3.5 (0.5 of them just before the flag) | 4.0 | 5.0 | 38 / 56 |
| House of fun | 5.4 | 5.8 | 6.3 | 54 / 56 |
| Himself in the wheel | 7.4 unbroken, 7.1 of them down by the viking | | | |

The carousel's 402 is the horses, which are still walking away; the wheel's 334 is the tower building itself.

**How much of the shape is the same** (upright / on its side): target and shield 98 / 97 %, castle and church 93 / 92, house and hall 87 / 86, gallery and wall 82 / 83, hump and serpent 64 / 57, carousel and mill 63 / 62, wheel and treadwheel 48 / 50.

**Flashing** (the most at once; limits 6,996 upright, 4,800 on its side, 1,376 on a desktop):

| | Upright | On its side | Desktop |
|---|---|---|---|
| Wheel | 1,884 | 1,884 | 1,372 |
| Carousel | 1,865 | 1,835 | 1,164 |
| House of fun | 2,046 | 2,046 | 1,099 |
| Coaster | 999 | 999 | 910 |
| Castle | 155 | 155 | 155 |
| Gallery | 257 | 257 | 178 |
| Gate | 107 | 107 | 103 |

**The wheel on a desktop is only four from the limit.** It holds, and the test holds it, but nothing more can blink on it.

## 6. The measures

All on `8d69ade`, the last commit with code, against `79c262e` (main).

| What | Limit | Result |
|---|---|---|
| **Not met by the letter:** first sights over 12 ms (four passes, the quickest) | none | Upright 3 (14.2, 13.0, 12.9), on its side 2 (17.3, 16.1). All five are main's own pieces (earth, stone, the church ruin, the bed of the water, a tree). Main has 2 and 2 (19.8, 16.4; 20.7, 17.1; two passes). None of this round's own pieces is over. |
| A frame, with and without the fair in one page, twice | +1.0 ms | Upright +0.91 and +0.95 (median 0.47, the slowest twentieth +3.4). On its side +0.14 and +0.12. Everything painted first: +0.76 and -0.03. |
| Kept pictures | | Upright 10.2 million pixels against main's 4.9, on its side 6.3 against 4.3: about 21 and 8 MB more. |
| First script, gzipped | +100 bytes | 53,346 against 53,352: six fewer. |
| The lane, every second step, both ways up | 0 fell under 25 | 0 of 10,038 looks upright, 0 of 15,855 on its side |
| Flashing at three sizes | 6,996 / 4,800 / 1,376 | 2,046 / 2,046 / 1,372 at most |
| `&undressed`, 86 places, both ways up | as main | 86 of 86 and 86 of 86. What part 2 changes is not in any of the 86 places. |
| Dressed, the same places | only Gamlebyen | 81 of 86 both ways up; the five are Gamlebyen's |
| Front page | 28 of 28 | 28 of 28 |
| Run files, ghosts | byte-identical | 51 of 51, identical |
| Root build, `tsc` in five apps and in `tools` | clean | clean |
| What moves (`tools/motion.ts`, the whole lists) | nothing new that jumps | Main / this, upright: off its own speed 140 / 154, shivers 74 / 81, pops 149 / 176, the camera 68 / 68. On its side: 147 / 161, 68 / 85, 79 / 111, 80 / 80. The camera's lines are the same, one for one. What is new, below. |

**The suites:** viking 1,419 of 1,419 (main 1,402), with `REACH=classic` 1,419, with `TYPE=system` 1,419; pixelkit 233, maze 269, landing 18; the mirrored walk 34 of 34. No test fails. Time: 506 s against main's 512, so six seconds less.

**What is new in the motion lists** (141 lines, 36 gone; I have been through them all by step and size): the rides' own movement (horses, gondolas, the train that dives, ducks and targets that turn, himself running and thrown); the light on the sky, which sinks at each flag; the carousel's poles, which come out from behind the drum in the middle; and at the third flag the mill and its horses, which are drawn from the first step but cut away until the change reaches them, and the tool does not see that. I looked at the frames round steps 976 and 985 upright and 1300 and 1509 on its side: nothing pops.

**The lane, least of each kind** (main / this; what falls under 25 on either is in brackets as looks):

| | Upright | On its side |
|---|---|---|
| Archer | 69.9 / 62.4 | 69.3 / 64.5 |
| Arrow | 52.6 / 51.9 | 52.4 / 50.9 |
| Ball | 69.7 / 67.2 | 69.0 / 72.4 |
| Coin | 27.0 / 27.0 | 27.0 / 27.0 |
| Dog | 72.9 / 63.5 | 72.2 / 60.9 |
| Edge | 10.2 / 10.2 (365 / 221) | 10.4 / 10.4 (527 / 317) |
| Goose | 64.1 / 64.1 | 64.1 / 64.1 |
| Guard | 47.2 / 44.0 | 46.6 / 41.7 |
| Owl | 69.4 / 63.8 | 69.2 / 65.6 |
| Pad | 86.3 / 75.0 | 85.9 / 79.8 |
| Rat | 64.7 / 62.6 | 65.1 / 65.1 |
| Ring | 32.3 / 32.3 | 32.0 / 32.0 |
| Rising stone | 1.3 / 6.3 (25 / 17) | 1.7 / 6.1 (97 / 70) |
| Serpent's head | 47.3 / 47.5 | 45.6 / 42.1 |
| Serpent's neck | 9.4 / 9.4 (10 / 10) | 13.1 / 11.9 (10 / 10) |
| Serpent's tail | 47.2 / 43.2 | 31.7 / 27.4 |
| Sheet | 63.9 / 65.1 | 63.4 / 63.3 |

**Not checked:** nobody has played it. No real phone has shown it, only headless Firefox at a phone's size on the Pi. The castle's sigh and the rest of the sound are not heard. A Safari, and a screen of 120 pictures a second, have not been tried. The ring-throwers', slingers' and the bat's levels are seen in stills only.
