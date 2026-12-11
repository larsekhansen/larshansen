# Order 77: the bosses, in motion (before)

Looked at on origin/main (3bc0ec5, order 76 merged), before anything of order 77 was changed. Order 76 marked how every enemy and boss
moves (`o76/before.md`) and redrew what the small ones shared; it left the bosses as they were (the troll and the plough at 2, as each
mirrors in a step as it backs off) and one strip it could not stage (the salmon's stomp). This file is the method and what was found.

## How it was looked at

- **A boss's whole fight** (`~/.cache/claude-scratch-larshansen/o77/bin/bosses77.ts <out> <troll|plough|serpent|loki>`, order 76's
  `bosses.ts` made lighter after the Pi ran out of memory, `handbook/lessons.md`): the boss's level played by its snappy route with the
  snappy body (the page's own) and feel's answers attached as the page attaches them, the boss drawn by its own art every step with him
  over it as feel draws him, the serpent's spit and Loki's club as the page draws them. One boss a process, a cap of 7000 steps; a step's
  rectangles kept only in a ring of the last forty and for the windows a strip shows. Rows: every change of its drawing in order with its
  phase and the steps held; a step a cell round each of its turns, each hit he lands, each hit on him and its going out. Each step's
  pixels hashed as they end up (`h=` in the `.txt`), so two builds can be compared step by step (`bin/hashcmp.py`). With `--reduced`,
  reduced motion. `strips/before2/boss-<name>.png` and `.txt`, `strips/before2-reduced/`.
- **Measured from it** (`strips/before2/measures-<boss>.tsv`): at each turn the drawn width from a step before to six after; at each hit
  he lands, his feet against its box's top and against its drawing's top under his feet, and over the next four steps; on the step it
  hurts him, how far apart the two drawings are, and a step before and after.
- **Each turn a step at a time** (`bin/turn77.ts`): the boss alone at four times, the steps round each turn, for strips of the turn
  itself (`strips/iter-main/turn-troll-walk.png`, `turn-plough-drive.png`).
- **In place at 390 x 844 and 844 x 390** (`bin/shoot.ts`, the build served on 5184): the page stepped by its own route (`&auto&steps=N`)
  to each step of a turn, glammed and natural (`shots/turns-main-390/`, `turns-main-844/`); the hits and the serpent's going out
  (`shots/item2-main-390/`).
- **The salmon's stomp** (`bin/salmon77.ts`): order 76 dropped him onto the salmon over its pool, where nobody can stand. Here the moment
  was found as it is played: Akerselva's snappy route to step 700, where he rides the log that drifts over the salmon's pool at Bjølsen
  (the salmon at column 70, row 14); from there every plan of a wait, a jump off the log, its hold and a steer was tried by the rules
  (no drawing) until one stomps the salmon and lands back on the log (`strips/salmon/before/tried.txt`); then that moment drawn a step a
  cell. Two: the salmon's nose just out (stomped at 803) and at the top of its leap (806). The same keys on the page, by its own `keys`
  and `on=manual` (`shots/salmon-main-390/`).

## The bosses' rows of order 76's table, as order 76 left them

| Boss | Moves | Facing and tell | Out | Marks | Mark |
|---|---|---|---|---|---|
| the troll | walks by distance, raises its club (violet), slams, turns to stone in parts as the dawn hits it | **turns in a step** as it retreats; every tell its own | stone at last, its own | 1 / 2 / 1 | **2** |
| the snow plough | drives, wheels turning; revs (violet blade), charges with spray, sticks in the snow | **turns in a step** as it backs off | parks, its own | 1 / 2 / 1 | **2** |
| the sea serpent | rears, lashes its tail, spits, dives, dazed with stars | its ring of foam, its swelling throat | its own | 1 / 1 / 1 | **1** |
| Loki | struts, slams, poses with stars, reels as each piece flies off, plain at last with his thermos | every move borrowed with its tell | his own | 1 / 1 / 1 | **1** |
| the salmon (an enemy, for its stomp) | leaps, turns over at the top | its water swells and breaks 60 steps | its stomp the kind's own since 76; its dive not staged | 1 / 1 / 1 | **1** |

## What was found

**The turns** (the troll and the plough along their snappy routes):

| Boss | Turns along the route | Steps | Drawn width over the turn (a step before to six after) |
|---|---|---|---|
| the troll | 4 (two as it backs off from a hit, two as it walks at him again) | 2576, 2707, 3078, 3161 | 47 every step: the whole drawing mirrored from one step to the next |
| the plough | 5 (two as it backs off, three as it drives at him again) | 2714, 2758, 3032, 3076, 3077 | 82 every step; at 3076 and 3077 it mirrored and mirrored back, a frame each way |

With reduced motion the same. Its tells (the troll's raised club, the plough's revving blade) do not fall on a turn's steps.

**Each boss hit and beaten, with him** (`measures-<boss>.tsv`; the snappy body):

| Boss | The step he hits it | The steps it hurts him | The step it hits him | Its going out |
|---|---|---|---|---|
| the troll | hit by the dawn, not by him: he stands 25 to 27 px off it; a third goes to stone | its club's slam (2974): the club's head and him 1 px apart | nothing thrown | stone at last, a boulder with rune N; on the step it turns to stone the club in front goes in a step and its glamour with it (the stone's change and a gold burst cover it) |
| the plough | stomps 1 and 2 (2644, 2962) land on its box's top, **17 px over the bonnet** drawn under his feet (the box is the cab's height over its whole length), held four steps; the words say "Right on the roof." The third (3291) lands on the cab | a charge: its blade is drawn up to 19 px past its box's front, so its drawing runs into him some 8 steps (2291 to 2299) before it hurts him; on the hurt step 0 px | nothing thrown | parks under its snow, its own |
| the serpent | his feet on its head, 3 px in its outline | its lash (3052): **its tail, drawn under its neck, struck him behind the neck**, where only its tip showed (`work/lash.png`); its spit (3574): the ball drawn on him on the hurt step (1 px), held four frames, gone the next step | the spit ball, on him (above) | **gone in a step**, though its words say "The serpent sinks. The water goes still."; feel's gold burst at its box's top, at the reared head's height, 66 px over where its head lay |
| Loki | his feet 7 to 10 px into his hair (hair the glam), 0 to 2 px off | his club and his strut: 0 px | nothing thrown | plain at last, walks off; him drawn over him |

**The salmon's stomp** (`strips/salmon/before/`, `work/salmon-pair.png`): squashed in the calm outline on the hit's two steps (order 76),
then its natural self going out tail first, drawn over the river as it slowly sank, a grey arrowhead over the water for 40 steps, its
lowest row 7 px under the water's top ten steps on and 37 px under it 44 steps on. A fish stomped going home head first would not.

## Ranked, worst first

1. **The troll's and the plough's turns** (2): mirrored in a step (the plough a frame each way at 3076 and 3077).
2. **The serpent's tail struck him unseen** (the hit on him not drawn where it struck him) and **its going out** (gone in a step against
   its own words).
3. **The salmon's dive** drawn over the river, tail first.
4. For Lars, not drawing: the plough's box (a stomp on its front lands over the bonnet; its blade drawn past its box). A box each.
5. The rest hold: Loki, the troll's hits, the serpent's spit (on him on the hurt step, gone a step sooner than order 76's thrown things).
