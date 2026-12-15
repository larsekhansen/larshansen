# Order 99: after

The branch `blow` (from origin/main `e08652f`), the order in `9a6b759`. Measured on the branch's final code by the chain
`~/.cache/claude-scratch-larshansen/o99/bin/chain99.sh` and `chain99b.sh` (one heavy job at a time); before is origin/main's code
(`before.md`). Nobody has played it, and nothing here was seen on a phone.

## 1. Each item

- **Item 1, the bosses feel the blow (G45): done, all four.** Each boss a hit reaction of 4 stages (struck, recoil, stagger, itself) with
  a flash in its own colours and order 94's shake (none with reduced motion), and an end of 6 to 11 frames of its own. Drawing only:
  outside a blow and an end each boss is drawn as origin/main draws it, and with `?debug&blow=0` its blow and end too (§2).
- **Item 2, a fair hurt (G58): done.** His hurt area is his body less 2 px each side and 3 at the top; Vigelandsparken's statues
  keep his whole body (§8). The full count per level and body is the chain's (§3, unfinished at hand-back).
- **Item 3 (item 1 for the serpent and Loki): done** with item 1.

## 2. The bosses' frames

Stages are the frames as drawn (`src/alive/blow.ts` and each boss's own file); "distinct" counts the different drawings in each
phase of the fight as the Bun tool played it (`o99/work/frames.txt`, from `o99/shots/{before,after}/boss-*.txt`, the page's own
drawing each step: the beacons' beat, the breathing and the flying piece count too).

| Boss | A hit, before | A hit, after | Its end, before | Its end, after |
|---|---|---|---|---|
| The troll | 1 pose, the white flash on and off (2 distinct) | struck (head and shoulders 3 px back from the lamp, its far forearm over its eyes, the third just turned flashing in the dawn's pale), recoil (swinging back at half speed), stagger (swaying; the arm down at 28), itself: 12 distinct | all stone on the third dawn's first step (2 distinct in the last hit, then 1) | frozen as struck, arm over its eyes; the club and legs (0), tail (6), belly (12), arm (20), back (30), head (42), hair (52), nose (60), eyes out (66), a crack (70 to 76), each part flashing pale as it turns: 11 frames, 21 distinct; then stone in that pose (1) |
| The plough | 1 pose, a white strip over its cab on and off (8 distinct with the beacons' beat) | struck (sunk 2 px on its springs, the cab its lit orange, both beacons hot), recoil (rocking back), stagger (a cough of dark smoke, the beacons stuttering), itself: 20 distinct | dark on its first step (1) | a lurch and a cough; the blade half down (8) and into the snow, snow thrown up and banked (14); the headlights flicker (20) and go out (30); the beacons out (38); its six stage lights out one by one (44 to 64); its stripe (68); dark (74): 10 frames, 32 distinct |
| The serpent | 1 lying pose for its 50 steps (1) | struck (driven down, the jaw wide, its scales a tone lighter), recoil (a 2 px bounce), stagger (its head lolling), itself: 12 distinct | slides back, sinks, foam (3 stages, 59 distinct: it moves each step) | lies as it reeled; a last hiss, the head up, eyes open (2); down, eyes shut (8); slides back (11); under with its neck (18); its snout and bubbles (34); a ring of foam settling (46 to 96): 8 frames, 87 distinct |
| Loki | his `reel` pose while the piece flies (55 distinct: the piece moves) | struck (squashed, arms out, his colours lit a third toward white), knocked back (the old `reel`, lit, then not), two frames of staggering, standing: 7 frames, 56 distinct | plain: stands, shrugs, walks off (4 frames before he walks) | looks down at himself, stands, shrugs, unscrews his thermos (90), sips (105), nods to the crowd (130), walks off: 6 frames before he walks, 73 distinct |

- A blow on a boss now shakes the view 2 px down over 8 steps, as a stomp on an enemy does, and its burst's second colour is its own
  (`LevelDef.bossFlash`) where it was white. The page's hold on a boss's hit is order 78's 4 steps, as before; nothing holds him longer.
- **Outside a blow and an end, as before:** every phase of every boss's fight but those, drawn at 9 ages and 3 hit counts (999
  drawings), is byte-identical to origin/main's (`o99/bin/samephase.ts`, `o99/work/same-{main,branch}.txt`); with `?debug&blow=0`
  the blows and ends too (216 drawings, `same-ends-*.txt`). `alive/motion.test.ts`, "the blow that lands (order 99)", holds the
  plough's lights in its fight (§8, the first thing found).

## 3. Item 2: his hurt area

| | Before | After |
|---|---|---|
| What hurts him | his body, 10 x 14 (the kit's `PLAYER`) | his hurt area, 6 x 11: 2 px in at each side, 3 under his top, his feet's row as it was |
| His stomp, his ground, a raised shield's answer to an enemy | his body | his body |
| Vigelandsparken's statues | his body | his body (`LevelRules.whole`) |
| The front page, the maze | the kit's body | the kit's body (the kit's `hazardTouched` takes the inset opt-in) |

**Measured so far** (the classic body, the three run files the suite holds, seeds 201 to 260 at ±2 and ±4, 120 runs each):

| Level | Runs changed | Hits (`hurts`) | Clears | Lives lost |
|---|---|---|---|---|
| Encore | 37 of 120 | 44 to 33 (-25 %) | 120 to 120 | |
| Korketrekkeren | 1 of 120 | 15 to 14 | 120 to 120 | |
| Akershus | 58 of 120 | 89 to 53 (-40 %): k=2 31 to 8, k=4 58 to 45 | 67 to 64 (12 clear to off its route, 9 the reverse: the bot losing its script, not a death) | k=4 2 to 0 |

Akershus's hits fell by more than a third: if the whole count (below) says the same, the smaller shrink to propose is 1 px each side
and 2 at the top (`HURT = { side: 1, top: 2 }`), measured the same way; no level retuned.

**Unfinished at hand-back** (the chain's `measures99.sh`, after the frame times): every level and the encore under the three sets
(classic; snappy; snappy on its own routes) against order 98's files, per level clears, hits per run at k=2, k=4 and all, runs
changed, clears gained and lost (`o99/work/runcmp-{classic,snappy,snappyr}.txt` from `o99/bin/cmp99.py`). Every route still clears:
the suite's route tests pass (`levels.test.ts`, 985 pass, 0 fail); `REACH=classic` is in the chain.

## 4. Measures

| Measure | Result |
|---|---|
| The viking suite | 985 pass, 0 fail, on the final code (`o99/work/suite-fix.log`; 983 before the two new tests) |
| tsc, apps/viking | clean on the final code |
| The first script | 58,445 bytes gzipped (`index-ZS-XIDxU.js`; 58,341 on origin/main; the order's ceiling 58,500) |
| Order 51's walk | taken on both builds (`o99/walk/before`, `after`); the comparison (`walkcmp.sh`) runs after the frame times |
| The bosses outside their blows and ends | 999 drawings byte-identical to origin/main's; with `?debug&blow=0` 216 of 216 (§2) |
| His boxes drawn | `?debug&box` on the branch's build, 8 of 8 pictures (§5) |

**Unfinished at hand-back, left running** (`o99/bin/chain99b.sh`, then `measures99.sh`, log `o99/work/measures.log`): frame time at
the 19 places of `o99/work/places-heavy99.tsv` (o98's 15 heaviest and the four bosses' fights) upright and on its side, twice each;
the walk's comparison; the sloppy runs (§3) with the maze's runs and ghosts against order 98's; the front page's 28 pictures;
`hear.ts --check`; `links.ts` in one run; the suites (branch with `REACH=classic`, origin/main, branch) for time; tsc in every
package and the root; the other packages' tests; the mirrored walk. The lead finishes them.

## 5. Pictures

Under `~/.cache/claude-scratch-larshansen/o99/shots/`:

- `strips/<boss>-hit-4.png` and `-hit-phone.png`: the first hit, before (top) and after (below), at steps -1, 0, 2, 4, 8, 12, 16, 24,
  32 and 48 from the blow, at four times and at an iPhone's size (an art pixel 1.33 CSS px, area-averaged, shown three times larger).
- `strips/<boss>-end-4.png` and `-end-phone.png`: its end, before and after (the troll from its last dawn; the others from `beaten` or
  `plain`, to 120 or 150 steps). `strips/troll-stone-4.png`: the stone troll after.
- `before/`, `after/`: each boss's whole fight as the Bun tool drew it (`boss-*.json`, `.txt`).
- `hurtbox/`: his body (cyan), his hurt area (yellow) and a pigeon's box (white) on Langkaia, `?debug&box` on the branch's build at an
  iPhone's size, with `&hurt=0` (before: the yellow is his whole body) and without (after), at four places near the pigeon;
  `hurtbox-sheet.png` all four pairs, `hurtbox-close.png` one pair three times larger.

The first five to look at, copied into `look/`: the troll turning to stone (4x), the plough's end and the serpent's end at an iPhone's
size, the plough's hit (4x), his boxes before and after (`5-hurtbox-close.png`).

## 6. For Lars

Only a person can judge (`handbook/for-lars.md`, "The blow that lands (99)", with `&blow=0` and `&hurt=0` to compare):

- Does a blow feel heavy? The troll's arm over its eyes and the plough's sink are 4 steps; the stagger is about two thirds of a second.
- Do the ends read on the phone, and are they the right length (the troll 1.3 s, the plough 1.2 s, the serpent 1.6 s, Loki 2.2 s
  before he walks)?
- Is the hurt fair, or now too kind? An edge that brushes his elbow or helmet is free; his feet are not.

## 7. Undo

- The bosses' frames: `BLOW99.on = false` in `src/alive/parts.ts`, or revert `7e50295` and `2560dfa`.
- The plough's lights in its fight: the fix is part of item 1; reverting item 1 reverts both.
- The serpent's quicker sinking: `SINK99` in `src/levels/gamlebyen.ts`.
- The hurt area: `HURT = { side: 0, top: 0 }` in `src/game/hurt.ts` (the run files are order 98's again), or revert `8ae4ed3`.
- The statues' exception: `whole` in Vigelandsparken's `RULES`.
- The docs: revert `b94fda9`.

## 8. Departures, doubts, found and not fixed

- **Found and fixed: the plough had no lights in its fight** from item 1's commit (`7e50295`): the steps into its end were Infinity
  until it was beaten, so its stripe, stage lights, headlights and beacons were all off in every phase. The Bun strips showed it;
  fixed (`-1` until beaten), with a test that its lights are there and the byte comparison with origin/main above. The chain's first
  build had it; its walks and frame times were begun again on the fix (`chain99b.sh`).
- **Departure: Vigelandsparken's statues hurt at his whole body** (`LevelRules.whole`): they turn to stone the step their body meets
  his (`watched`), so with the smaller area their touch never came (the suite's statue tests failed). Not in the order.
- **Departure: the serpent's sinking quickened** after its first version (hiss at 2, not 4; under at 18, not 30): he landed from his
  last stomp inside its head while it still lay on the quay.
- **A boss's touch meets his raised shield when it reaches his hurt area** (the boss's own `hurts` is asked), 2 px later than before;
  an enemy's is still met at his body's edge (`game/play.ts`). Doubt: the two could be made one.
- **Bygdøy's passage**: a careless walker is now missed at one moment of the slinger's beat in a hundred (`levels.test.ts`, 100 to 99).
- **The plough's cough** (dark smoke, `rgba`) is not seen in the Bun strips (the recorder keeps only plain fills); unverified on a page.
- **Loki's struck frames** are lit 35 % toward white in his own colours; whether that reads as "his own colours, not white" needs an
  eye.

## 9. Branch and commits

The branch `blow`, not pushed:

- `9a6b759` Order 99: the blow that lands (the lead's order)
- `7e50295` Order 99, item 1: the bosses feel the blow (G45)
- `8ae4ed3` Order 99, item 2: a fair hurt (G58)
- `b94fda9` Order 99: the docs (ADR 0081, 0008 amended, DESIGN, handover, handbook, before)
- `2560dfa` Order 99: the plough's lights in its fight; the serpent sinks sooner (and `box` in the links' names)
- `7fc6587` Order 99: the first script's size after the fix; a lesson and a check
- the next commit: after.md and aspects.md (the measures finished by hand-back; the chain still running)
