# Order 132, what was done

No change to the rules, to `packages/` or to any picture with `?debug&unseen`. Decision record: `docs/adr/0111-what-an-enemy-shows-and-what-it-does.md`. How a look is given its four moments: DESIGN.md, "They have seen
him". Every pose of every look, as the page outlines it: `~/.cache/claude-scratch-larshansen/o132/pics/handback/`.

**128 of the 182 enemies show it, in 23 looks.** An enemy looks at him from six and a half tiles, turns its head after him wherever he goes, starts once, flinches when one beside it is stomped, and is pleased for a second when it has
hit him.

## 1. The looks

"All" is the head turning, a start, a flinch and being pleased.

| Look | How many | | Its start | What still looks weakest in it |
|---|---|---|---|---|
| Pigeon | 20 | all | All neck | Right under him, the bill is all that is left of the head |
| Rat | 15 | all | Up on its hind legs in mid-step | The least plain of the four: in its small box it is a taller blob before it is a rat sitting up |
| Gull, crow (flying) | 14, 16 | all | Both wings on, the eye round | On a raised wing the head looking back is half behind it |
| Guard, Akershus | 7 | all | His shades slide down his nose | He looks up with his whole chin, and the cap goes with it |
| Guard, Gamlebyen (woken) | 3 | all | His eyes go wide under the hat | Two pixels of eye; the flinch is only his hat coming down |
| Fox | 7 | all | Its ears and tail go up | The wig gives way to the head as it looks back |
| Kid | 6 | all; faces him always, so no looking back | Mittens to the cheeks | |
| Gull on the bank | 2 | all; faces him | Head down and forward | |
| Squirrel | 4 | all; faces him | Cone to its chest, tail straight up | |
| Owl | 5 | all | Its head tips over on its side | From the front there is no head to turn, only the eyes |
| Hedgehog | 4 | all | Every spine stands | It rolls its eye back; it does not turn |
| Hare | 1 | all | Both ears straight up | |
| Magpie, duck, coot | 4, 4, 2 | all | The tail; the neck; the bill opens | |
| Wasp | 4 | all | The feelers spread | The smallest head of them; seen as an eye, not as a turn |
| Cat, dog | 2, 1 | all | On its toes, the tail a brush; ears and tail up | The cat's pale eye lies next to its pale muzzle |
| Goose, penguin, crab, pigeon in the hall | 2, 2, 2, 1 | all | The neck; the flippers out; the stalks shoot up; all neck | |

**Not drawn, by decision:** jumpers (salmon, the rat on the track, the boy: 8), for all that is ever seen of one is its tell or its leap; stone and bronze (8); what stands and burns (braziers, grills, 6) and the anthill; and
what has no face (scooter, bicycle, hotdog cart, balloons, trolley, forklifts, umbrella: 10).

**Not drawn, for want of room in the round:** those who throw on line 2 and in Vigelandsparken (slinger 3, nester 3, riveter 4, archer 2, ringer 2), the sledger (3), the swan (3) and the bat (1). 21 enemies.

**No sound.** The order allowed an enemy's own voice once for its start. I left it out: nobody here can hear whether it is right.

## 2. How the rules are held

- **Nothing while he reads something to live by.** Along all sixteen levels' routes no enemy shows any of it while it winds up, throws, is calm or is a jumper. A moment that is cut off does not come back. A thrower
  starts only with 90 steps or more until its next throw.
- **No start looks like a throw's beginning.** For each of the throwers with poses, every start, flinch and pleased pose is nearer in outline to the one standing still than to its wind-up, and 20 pixels or more off the wind-up.
- **The box.** No pose leaves what the look's own frames covered; the feet are where they were.
- **After dark** each keeps its look's one neon and an eye that shines. Both were lost in the first drawings, and no test had said so (`lessons.md`). While it is pleased its eyes are shut, a second in which he cannot be hurt.
- **No crowd act.** Two starts never nearer than nine steps; along the routes the nearest are nine.
- **Nothing flashes.** Each moment is one drawing and a settling, ten steps or more each. At most three enemies stand beside another, and no look is over 154 art px: all of them whole would be 462 of the 1,376 that ADR 0098 allows.
- **Reduced motion:** the look only.

All but the flash count are held by `alive/notice.test.ts` (9 tests).

## 3. The measures

On `3ed9cba`, the last commit with code in it.

| | origin/main (`3deee1f`) | This branch |
|---|---|---|
| First script, gzipped (limit +100) | 53,501 | 53,504 |
| `&unseen`, 86 pictures of the 85 places, to the pixel | - | 86 of 86 upright, 86 of 86 on its side |
| As a player sees them, upright | - | 70 of 86 the same; the others have an enemy near him |
| The 51 run files; the maze's ghosts | - | 17, 17 and 17 of 17; byte-identical |
| The game's suite (limit +15 s) | 1,288 pass, 415 to 420 s (order 131's own measure of the same code) | 1,297 pass, 423 s: +3 to +8 s |
| with `REACH=classic`, with `TYPE=system` | - | 1,297 pass, 1,297 pass |
| `pixelkit`, `maze`, `landing` | - | 233, 269, 18 pass |
| The frame walk; mirrored | 55 pass; 33 pass, 1 fail | 55 pass; 33 pass, 1 fail (Korketrekkeren, as before) |
| The front page | - | 28 of 28 |
| `tsc` in every app and `-p tools`; the root build | - | clean; exit 0, the same files as measured here |
| A frame at Slottet, with and without, in one page, mean of the route (limit +0.5 ms) | - | 0.00 ms by day, 0.04 by night |
| Reading the play, a step | - | 1.4 millionths of a second; 0.06 thousandths at most |

**First sights** (limit 12 ms), upright, six levels, the quicker of two passes: main has 20 frames over, this branch 19, nearly all the same things of the city's. One of the branch's was an enemy's shape of 15 x 15 (Ekeberg, step 1570, 18 over); measured again, it was not over, so I take it for the browser clearing up. Nothing else over is an enemy's.

**Contrast**, along twelve levels' routes on the narrowest phone, a look at every enemy in view every 24 steps, against `&unseen` (CIE76):

| | Looks | Mean before, now | Within 0.5 | Higher | Lower, by more than 0.5, 2, 5 | The lowest look before, now |
|---|---|---|---|---|---|---|
| Day | 563 | 88.6, 88.7 | 381 | 108 | 74, 15, 0 | 41.6, 43.7 |
| Night | 563 | 78.6, 78.7 | 340 | 144 | 79, 22, 7 | 31.6, 31.6 |

**Along the scripted routes of all sixteen levels:** 155 starts, 421 looks back, 92 straight up at him as he goes over, 11 flinches. The scripts are never hit, so being pleased is held by a test and seen in a picture, not met on a
route.

`TYPE=system` was run twice. The first time two tests of other orders passed their five seconds, while I had browsers going beside it; alone, all passed.

## 4. Not met

- **"Contrast no lower than today's for any enemy."** The mean and the lowest look are what they were or better, but in 153 looks of 1,126 it is lower by more than 0.5, and by more than 5 in seven: the crabs and a penguin by night
  (82.0 to 75.6 at the most). None of the lowered ones is under 60. A head that moves changes the number both ways; 252 are higher. The crab's eyes were redrawn once for this, and it helped by one at the most.
- **"Every enemy."** 21 enemies that could show it do not yet (above).
- **Not measured:** any real phone, any person. Whether the look is seen at a run is the first question to Lars.

## 5. Departures from the order

- "In view" is a distance, six and a half tiles, not the picture's edge: a stepped page, a test and every phone then agree on when a start comes. On the narrowest upright phone a start can begin just outside the picture.
- Jumpers show nothing at all, not only during the crouch.
- The kid, the squirrel and the gull on the bank always face him, so they have no look over the back.
- No sound, though one was allowed.

## 6. Found

- **`e` is a colour and a lamp.** The eye that shines after dark is wherever a drawing has that letter, and the neon an enemy glows in is the commonest in its drawing. Neither was held by a test for new drawings; for poses both are now.
- **`debug.ts` switches things after a stepped page has taken its steps.** One beaten in those steps keeps its last shape, so `&unseen` is read by `notice.ts` itself. `&undressed` has no such memory and is right as it is.
- **The kept shapes have a ceiling** (800, then all are let go at once, `render/sprite.ts`): the poses make more of them, about 150 in a level of birds, so in a long visit it is reached sooner. What is in view is made again in a frame or two. Not changed by
  this round; **mended in the lead's review**: the ones longest not drawn go first, 200 at a time, and what is in view stays (`alive/thrown.test.ts`).

## 7. To undo it

Take the `noteNotice(p)` call out of `step` in `render/feel.ts`. One look: take `seen` out of its `Looks`.
