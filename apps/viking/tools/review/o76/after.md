# Order 76: them in motion. What was done, and the measures

Branch `them-in-motion`, cut from origin/main at ce5a2c8 (order 75 merged). Lars's standing word of 17 November ("keep looking for more
assets that should have increased details. and consider them with the rest of the game. interaction, fit, thematics, etc.") and of 28
November on enemies of the place's own ("yes, draw them"): order 73 gave him poses for the snappy body's pace; this order looked at how the
enemies and the bosses move beside him. Drawing only: no box, speed, timing, step of a wind-up or a tell, placement, heart, rule of play,
word or sound changed, and neither body's numbers (ADR 0003, 0014, 0055 and 0059 stand). Nobody can watch anything move on the Pi: every
claim below is a strip stepped by hand, a count or a picture.

## 1. Mark them moving: done

`before.md`: every enemy look (46, the four drawn as another among them), the four bosses and the mound's raven, a row each, marked 1 to 3
for motion (moves as itself; facing and tell in the snappy body's time; goes out as itself) and ranked. The strips one step or one frame
a cell at three and four times (`~/.cache/claude-scratch-larshansen/o76/strips/before/<look>.png`, with a `.txt` a step each), the montages
(`shots/overview-before/`), the bosses' fights (`strips/before/boss-<name>.png`), and 242 pictures in place at 390 x 844 with him running at
each with the snappy body, glammed and natural, at a stomp and at a turn (`shots/inplace-before/`). How: `before.md`, "How it was looked at".

What it found: every cycle, idle and tell holds (1); what every small enemy shared did not: a thrown thing gone the step it hits him (3),
the stomp's first two steps a pale ghost with no outline and alike for every kind (2), a turn a mirror from one step to the next (2). The
bosses read as themselves; the troll and the plough mirror in a step as they back off (2).

## 2. Redraw the stiffest: done, three of four

From the top of the ranking, each where every look goes through, so every kind has it at once; each kind still its own:

| What | Now | Where | Undo |
|---|---|---|---|
| **What struck him** (rank 1) | a thrown thing the rules take away on the step it hits him is drawn where it struck him on that step and the two after, so the picture of the hit (held four steps) shows the snowball, the chip, the cone, the stone, the ring, the bolt or the gull's dive on him; on the hurt step the two drawings are 0 to 2 px apart (37 to 42 before: the nearest was its thrower) | `struck`, `shotsOf` in `render/dusk.ts`; feel's `react` notes it from what flew a step before (`flying`); `main.ts` and `afterDark` draw shots through it | `STRUCK_STEPS = 0` in `render/dusk.ts` |
| **The stomp the kind's own** (rank 2) | on the hit's two steps (`DEATH.fold`) its glammed shape squashed under his feet, lit a little (0.3 toward white, was 0.55), **in the calm outline** (it had none: beaten, it can no longer hurt him, the outline its natural self keeps from the next step): on the step he lands a pixel lower, his feet on it (within 2 px of its body's top, on its outline or its top rows; it was 1 to 3 px into the shape drawn a pixel up), on the next three fifths of its height, half again as wide as the height it lost. A **bird** (13 looks: the pigeon, the gulls, the crow, the pigeon in flight, the magpie, the nesting gull, the owl, the mallard, the goose, the coot, the penguin, the swan) also loses five feathers in its own natural colours, thrown out, drifting down, swaying, gone by step 24. A **machine** (the scooter, the bicycle, the trolley, the hot-dog cart, the balloon cart, the forklift) is dented instead: its top half pressed down, the middle third a pixel deeper, its wheels as they were, two bits jumping off it and falling, gone by step 20. The rest flattened. Then its natural self as before, the death's steps as before. Solid pixels on the hit's steps: the pigeon 126 a step before, 142 and 130 (44 and 48 before), the hot-dog cart 418, then 440 and 370 (148 and 152 before); every stompable look outlined on every step of it. What it draws under its feet (a ring-thrower's pedestal, a nest) is not squashed (`feet`) | `struckOf`, `squashed`, `drawStruck`, `SQUASH`, `BIRDS`, `MACHINES` in `alive/death.ts`; the kind from feel's `broken` and the census | `drawBreak`'s two `drawStruck` lines back to `shapeAt(b.glammed, 0, -1, (c) => mix(c, WHITE, 0.55))` |
| **The turn** (rank 3) | on the step an enemy's facing changes and the next it is drawn narrowed to three fifths of its width about its middle, its old facing on the first, its new on the second: a walker at its range's end, a flyer at its own, a thrower as he passes it, a statue toward him. Face-on looks (the owl, the bat, the crab, the trolley, the forklift, Akershus's guard) and the umbrella (it blows inside out) turn as before. 303 turns within 200 px of him along the snappy routes | `TURN`, `FACE_ON`, `noteTurns`, `turnAge`, `turnsAs` in `alive/parts.ts`; feel's `step` notes the turns after each step of the rules | `TURN = []` in `alive/parts.ts` |
| The bosses' turns (rank 4) | not redrawn: the troll and the plough are drawings of their own (`levels/nordmarka.ts`, `nabolaget.ts`) whose every tell is timed by their rules; a turn there would be a drawing of their own, left for a round that takes up the bosses | | |

With reduced motion: no turn is narrowed, no stomp squashed, no feather or bit flies (nothing new moves); the beaten glammed self is held
as before, but in the calm outline (it had none). Every tell is as it was and as long: no thrower's wind-up, jumper's water, statue's
waking or swan's warning is touched (`render/tells.test.ts`, `reduced.test.ts` pass).

A look its level draws from a copy of the enemy (Slottet's hot-dog cart, to keep its box; Østensjøvannet's swan, on the water's line)
turns as the enemy does (`turnsAs`).

## 3. With him: done

His stomp on each stompable kind and each kind's hit on him, a strip each under the snappy body (`strips/after/<look>.png`, rows `stomp` and
`hit`; `strips/item3-before.tsv`, `item3-after.tsv`):

- **His stomp**: on the step he lands his feet are on it (2 px over its body's top to 2 px into it, the outline being two pixels: of 36 looks
  8 at 0, 23 within a pixel, 5 at 2; the salmon's staged stomp below); before, 1 to 3 px into a shape drawn a pixel up and with no outline. It is drawn on every step from a step before to three after (before: its
  outline gone on the hit's two steps, a third of its pixels). The death is never drawn over him (he is drawn on the canvas above).
- **A walker's or a flyer's hit**: the drawings 0 to 3 px apart on the hurt step, before and after (the penguin 3: its drawing is narrower
  than its box; a box, so for Lars, below).
- **A thrown thing's hit**: mended (item 2's first row).
- **Found, not mended** (a rule's or a box's): none that needs one. The salmon's stomp in the strips is from a staging that dropped him into
  its pool as it broke the surface (he cannot stand in water in play): not a fault of the game.

## 4. Marked again

The table of item 1, after (moves / facing and tell / out, and the look's mark):

| Figures | Before | After | Why |
|---|---|---|---|
| the throwers (the gull with chips, the kid, the squirrel, the slinger, the ring-throwers, the nesting gull, the riveter, the archer) | 3 | 1 / 1 / 1: **1** | its throw drawn on him at the hit; its stomp squashed in its outline; it turns as he passes narrowed (those that face him) |
| the side-on walkers and flyers that can be stomped (the pigeon, the gull, the rat, the crow, the e-scooter, the balloon cart, the fox, the mallard, the wasp, the pigeon in flight, the track rat, the bicycle, the magpie, the cat, the penguin, the coot, the bishop's guard, the goose, the dog, the hot-dog cart, the sledger, the salmon, the Angry Boy) | 2 | 1 / 1 / 1: **1** | a turn narrowed over two steps; a stomp its own; the sledger, the salmon and the boy never turn in a step |
| the face-on ones that can be stomped (Akershus's guard, the owl, the bat, the trolley, the crab, the forklift) | 2 | 1 / 1 / 1: **1** | a stomp its own; nothing to turn |
| the spiky ones that turn (the hare, the hedgehog, the statues) | 2 | 1 / 1 / -: **1** | a turn narrowed |
| the swan | 2 | 1 / 1 / -: **1** | it turns toward him narrowed, into its warning |
| the brazier, the grill, the anthill, the umbrella | 1 | 1 | as before |
| the troll, the plough | 2 | 2 | as before: their turns are their own drawings |
| the serpent, Loki, the mound's raven | 1 | 1 | as before |

Left at 2: the troll's and the plough's turns (above).

How each reads in place at 390 x 844 (`shots/pairs/<look>.png`: origin/main's picture over the branch's at each moment; the stomps of
six looks together in `shots/stomps-inplace.png`, the turns of eight in `shots/turns-inplace.png`, two throws' hits in
`shots/hits-before-after.png`): **the stomp reads better at once**. Before, on the hit's two steps the kid on Holmenkollen's snow was a pale
smudge the colour of the ground, the pigeon and the rat pale pink blobs on Langkaia's quay, the hot-dog cart a pale shape lost in Slottet's crowd; now each is
its own shape pressed flat under him with a dark line round it, and then itself again. **The turn** shows as the creature narrowing for
two frames as it comes round (a pigeon, a rat, a fox, a duck, a goose, a dog seen nearly head on) where it was one frame mirrored; in a
still it reads as a turn, at speed it lasts 33 ms (for Lars). **What struck him** is on him in the frame of the hit (a snowball against
his chest, a bolt at his side), where the frame showed him hurt with nothing near. Each kept; none was kept old for reading worse.

## Measures

| Measure | Result |
|---|---|
| `review.sh` | `handbook/scripts/review.sh o76` on the branch at a49a803: every tsc exit 0, the four suites 0 fail, the root build clean, the first script 56,695 bytes, the front page 28 of 28, 91 of 91 addresses as named (one new, the stomp's, in `for-lars.md`), no headless Firefox left (`~/.cache/claude-scratch-larshansen/review/o76-check.txt`). After it, 1fb4dc1 (`turnsAs`: `alive/parts.ts` and two levels' drawing) was checked again: tsc inside `apps/viking` and from the root, the viking suite, the build, Slottet's and Østensjøvannet's run files with both bodies, LEVELS.html's pictures, the page of every figure |
| `bun test` | `packages/pixelkit` 166 pass, `packages/maze` 269 pass, `apps/landing` 18 pass (none of their tests touched), `apps/viking` 699 pass (40 files; 693 on origin/main: 6 new in `alive/motion.test.ts`, each shown to fail on the old drawing: a planted `TURN` of none and the old flash); 0 fail anywhere |
| tsc | clean inside each of `packages/pixelkit`, `packages/maze`, `apps/landing`, `apps/iron-maze`, `apps/viking`, and from the root (`-p` each), by `review.sh` |
| `bun run build` | clean: every app built from the root (`review.sh`) |
| First script | 56,707 bytes by GNU gzip on the branch's last build (1fb4dc1; 56,691 on origin/main: 16 more; 56,695 to 56,702 on earlier builds of the branch, the chunks' hashed names); its raw length 139,925 to 139,953, 28 more: `main.ts` draws shots through feel's `shots` (`feel?.shots(p) ?? p.shots`). Everything else of the order is in feel's file and two levels' |
| Built files that grew | Feel's file (where the order's drawing is) 167,588 to 171,867 bytes raw, 67,696 to 69,483 by GNU gzip (the stomp's shapes, the turn, what struck him); Slottet's and Østensjøvannet's 15 bytes raw each (`turnsAs` for the hot-dog cart and the swan); every other built file the same length |
| Front page | 28 of 28 byte-identical (`frontgate.sh` through `review.sh`, the references on disk); `apps/landing` and `packages/` untouched |
| Sloppy run files, classic body | Seeds 201 to 260 at +-2 and +-4, all sixteen levels and the encore, on an archive of the branch (9754353: nothing the players read changed after it; `game/`, `levels/` and the kit are origin/main's): the seventeen md5 sums as order 71 listed them (`o71/levels.md`), every one |
| Sloppy run files, snappy body (`FEEL=snappy`, order 71's reference) | The seventeen md5 sums as order 71 listed them, every one. Slottet's and Østensjøvannet's taken again on 1fb4dc1 (their files' drawing changed), both bodies: the same four sums |
| The maze's runs | `packages/maze/tools/runs.ts` on origin/main's archive and the branch's: 18 runs, each fingerprint the same; the ghosts byte-identical; origin/main's seven ghosts replayed on the branch, each ends in its finish |
| Sounds (`tools/hear.ts --check`) | The same on origin/main's archive and the branch (byte for byte, the eighteen peaks, none over 1.0; the loudest the encore's tune, 0.1132) |
| Order 51's walk | Every level every 22 columns at 390 x 844, by day and under its own sky (order 51's list, 190 places, 380 pictures), the page's own body, from origin/main's build and the branch's last: **all 380 byte-identical** (`walk/walkdiff.txt`), and byte-identical with order 75's pictures of the same walk. No figure this order redrew stands in them changed: a stepped picture at step 1 shows no turn (an enemy's facing is first noted after the first step), no stomp and nothing struck |
| LEVELS.html | Its 23 pictures retaken (`tools/pictures.ts` against the branch's last build): all 23 byte-identical, none committed; the words true as they stand |
| The page of every figure | `tools/figures.ts` on origin/main's archive and the branch into `~/.cache/claude-scratch-larshansen/o76/figures-main/` and `figures/`: 219 files each, none new, none gone; 46 changed, every enemy's sheet (`enemy-<look>.png`: its "glamour breaking" row, the hit's frame now the squash and a bird's feathers or a machine's bits in the next); `figures.json` and every other sheet byte-identical |
| Cost a frame | `tools/glance/perf.ts` at 390 x 844 on origin/main's build and the branch's, at 109 moments of 20 looks (him running at it, the frames after a stomp and one and three steps on, after a turn and one on): the hit's two steps 21 to 117 rectangles **fewer** (the flash was painted a rectangle a run; the squash in its outline is a copy), three steps on at most 5 more (a bird's feathers; a machine's bits 3), a turn and a run the same (the narrowed shape is a copy). Within the +20 allowed (`work/perf-main.tsv`, `perf-b3.tsv`; the branch's last build) |
| The viking suite's time | Alone, in turn, the same hour (`bin/suite.sh`): origin/main 250.21 and 250.41 s (693 tests), the branch 250.18 and 252.93 s (699 tests): 1.2 s more on the means, within the 10 s allowed; the six new tests (`alive/motion.test.ts`) take 45 ms |

## What only a person can judge, for Lars

- Whether a stomp's squash in the calm outline reads as the stomp at 60 frames a second (two steps, 33 ms), or the pale flash it was
  read better as a hit.
- Whether a bird's five feathers read as feathers at a phone's size (two pixels each), and a machine's dent and its two bits as a dent.
- Whether a turn narrowed for two steps reads as the creature turning round or as a flicker; whether a thrower narrowing as he passes it
  is too busy.
- Whether a snowball or a bolt drawn on him in the held picture of the hit reads as what hit him.
- Whether the bosses' turns (the troll, the plough) should have a drawing of their own.

## Departures, doubts, found and not fixed

- **What every kind shared, redrawn once.** The order asks for the stiffest redrawn from the top of the ranking, each finished before the
  next. The top three were faults every small enemy shared, so each was drawn once where every look goes through (`drawBreak`, `parts`,
  the page's shots) and finished before the next (the struck throw, then the stomp, then the turn; a fix to the stomp's first step and one
  for what a look draws under its feet came after the turn, both looked at again in the strips). No single kind's frames were redrawn.
- **The bosses** were marked, not redrawn: their turns are their own drawings in their levels' files and their tells are timed by their
  rules; a turn of their own is a drawing per boss, left for a round that takes them up.
- **A kind of its own**: which looks are birds and which machines is a list by name in `alive/death.ts` (`BIRDS`, `MACHINES`); which are
  drawn face on, in `alive/parts.ts` (`FACE_ON`, and Akershus's guard by its height, as the bishop's guard has the same look and is drawn
  side on). A new enemy must be put in them by hand (HANDOVER says so).
- **A copy turns too**: a look a level draws from a copy of the enemy (the hot-dog cart, the swan) was not told its turn at first (found
  in the strips); `turnsAs` hands the copy the enemy's turn. A new level that draws an enemy from a copy must do the same.
- **The census and the page of every figure** draw a beaten enemy as a body squashed under the foot it has in the census (row 200); the
  page of every figure shows the squash in each enemy's "its glamour breaking" row (46 sheets changed).
- **Found, not mended**: the penguin's drawing is narrower than its box by a pixel or two
  each side, so its hit on him is drawn 3 px off him (a box, for Lars if it is felt); the track rat's tell is small (ADR 0040's note, as
  before).
- **The strips' tool** draws what a look draws plain (a jumper's water) with an outline, as the census did before order 38: the salmon's
  and the track rat's water in the strips are outlined where the page draws them plain. The page is not affected.

Branch `them-in-motion`, not pushed, on origin/main (ce5a2c8): the order (5c22d4a); the stomp the kind's own, the turn, what struck him
(9754353); a pixel at the landing step and the turn's undo one line (2045949); `before.md` (0837f98); the docs (089ef8c); the test and the
review README (a32b4d4); what stands under its feet not squashed (bb27145); `after.md` (a49a803); a copy turns as its enemy, and
`after.md`'s measures (1fb4dc1); `after.md` (the commit after it). Nothing of mine is
left running: no preview server, no headless Firefox, no scratch loop.
