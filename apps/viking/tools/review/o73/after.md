# Order 73: him in motion. What was done, and the measures

Branch `in-motion`, cut from origin/main at 28dd925 (order 72 merged). Lars's words of 7 December ("tighten up controls and movement to
it feels more snappy ... super snappy and responsive and fast") and of 28 November ("more detail on the character anyway"): what was left
inside them was how he looks while he moves. No number of either body, none of ADR 0059's rules, no box, no level, no rule of play and no
word changed; the kit's table of his frames (the maze's man, ADR 0056) and the front page are as they were. Nobody can watch anything move
on the Pi: every claim below is a strip stepped by hand, a count or a picture.

## 1. Look first: done

`before.md`: a row a state (24 states), which frames show on which steps, what picks them, what is wrong at the snappy pace, marked 1 to 3
and ranked. The strips one step a cell at four times, the classic body's row over the snappy body's, for every state (rest to a run, a run
to rest, a turn, the held jump standing and running, the hop, the feather's jump, two falls off an edge, a long fall at a run and standing,
the dash on the ground and in the air, a hit, a bounce off an enemy, a drum, a cannon, ice twice, the shield, a bench; along the routes the
sledge, the inrun, Holmenkollen's ice, Stortinget's belt, Ekeberg's sheep, Langkaia's raft): `~/.cache/claude-scratch-larshansen/o73/shots/
strips-before/` (origin/main) and `strips-after/` (the branch), each `<state>.png` with `<state>.txt`, a line a step. How they were
made: `before.md`, "How it was looked at".

## 2. Redraw and retime: done

His new poses are the viking page's own, beside the kit's table (`apps/viking/src/alive/him.ts`: `MOTION`; `motionFrame` picks one; feel's
`moving` keeps what it needs after each step of the rules and `pose` asks it, which `him` draws). Each within the room the page keeps round
his box (`MARGIN` 3; only his cape, pompom and an arm reach outside the box, as before), in his colours, light from the top left. The
kit's `HIM` and `himFrame` are untouched: the maze draws its man from them as before; `HIM.fall` and `HIM.dash` are no longer drawn by this
page.

State by state, what shows now, and which body it is (where the classic body's look changed, why the new one is plainly better at its
pace too):

| State | Now (classic / snappy steps in the strips) | Picked by | Classic body |
|---|---|---|---|
| Standing | as before | the clock | unchanged |
| A run | the kit's four frames (classic); the snappy body's own four, leaning: his head a pixel forward, the pompom swept back off the crown, the cape streaming two pixels further back, the same in all four so nothing but his legs and arm moves in the cycle; the legs the kit's, foot for foot | the pixels he has walked himself since he set off (less a belt's speed; a carrier moves his place, not his walk), `STRIDE` 3 a frame, from frame 1, a stride: his first step from rest is a running pose; the snappy body leans whenever it runs (a lean picked by speed came and went at a mark) | the same frames; its cycle now begins in a stride and goes by what he walks, not by his place in the world: on a belt he stands when he stands, and on a moving raft his feet hold. Plainly better at any pace (it was a moonwalk on a belt); the phase of every run changed, so a picture of him running shows another of the same four frames |
| A stop at a run | his stride on the step he slows (both feet down), then the skid (crouched a row, the near heel out in front, body back, an arm out) 3 steps, then standing (`run-to-rest`: run 9 skid 3 / lean 9 skid 3) | the second step he slows from a run of four steps or more at his run; at least `LEAST_STEPS` 3; over when he stands or runs on | changed: its legs ran 4 steps while it braked and then standing popped in; a stop is a stop at any pace |
| A turn at a run | the skid seen from the side he slides toward (mirrored) from the very step he turns, with order 72's puff for the snappy body, until he goes the new way, 3 steps at least (`turn`: skid 8 / 3) | his facing turned on the ground while his own speed went the other way at 0.4 of his run or more | changed: its legs ran backwards 6 steps and it stood 2 in the middle of the turn |
| The held jump | stretched (legs long, toes down, an arm up) going up fast, the kit's rise, the kit's top, then falling with his arms and cape up (`jump-held`: stretch 5, rise 10, top 6, fall 12 / 4, 8, 5, 9) | his speed up or down in his own pace (`TOP_SPEED` 1 and `STRETCH_SPEED` 3.5 px a step times `paceOf`; the classic pace in a flight the world sent him on): each pose begins and ends at the same height with either body, to 2.5 px (`him.test.ts`) | the stretch and the cape up are new for it too (a cape hanging while he falls is wrong at any pace); its rise and top as before, at the same speeds |
| The short hop | stretch 3, rise, top, fall, and no landing (`hop`) | the stretch for the first 3 steps of any jump; no landing from under 16 px | changed: no squash after a 12 px hop |
| The feather's jump | its own pose: arms spread like a raven's wings, knees up, while it rises (`feather`: 15 / 12 steps) | the step of the jump in the air | new for both: it had no pose |
| A fall off an edge | falling with arms and cape up from the first step; no top (`edge`, `edge-walk`) | the top only if he went up in this flight | changed: the top of a jump he never made, 2 steps |
| A landing at a run | a dip: the run's own legs (they never hold) with his body a row lower 3 steps, two rows then one for 4 from three tiles (`jump-held`, `long-fall`: dip 3, deep 2 + 2) | how far he dropped (16 px or more; three tiles a deep one) and that he walks; steps since the landing | changed: the kit's squash held its feet 6.4 px (9.6 from high) |
| A landing standing | the kit's squash, 4 steps, 6 from three tiles, as before; never after he has walked since landing | the drop, steps since the landing | unchanged |
| The dash | low and long: two rows down, the far leg stretched out behind, the near foot planted ahead, the cape streaming to the edge of his room, on all its steps on the ground and in the air (`dash-ground`: 10 / 8), with order 72's streaks | the dash's steps, its last step and the step in the air a dash on the ground leaves him | changed: the old pose was the run's with the head forward, read as a run at three times his run; its last step showed the top of a jump and a squash from nothing came after |
| The inrun | crouched, riding it, arms back (`inrun`: 49 / 44 steps) | ground his keys have no grip on | changed: its legs ran a frame a step at 3.8 px a step |
| Ice | sliding to a stop, the skid all the way (`ice-run-stop`: 35 / 9 steps); a turn on ice the turn's skid (37 / 13) | slowing on ground with less than full grip | changed: its legs ran while it slid, and backwards in a turn |
| A belt, a carrier | standing he stands; walking, his legs by what he walks on it | his own speed over the belt | changed (both): his legs ran while a belt carried him |
| A hit and its knock | thrown back until he lands, then the kit's squash, as before (`hit`) | as before | unchanged (its one step of legs running backwards after the squash is gone) |
| A bounce, a drum, a cannon | the jump's poses by the world's pace: stretched going up fast, the kit's rise and top, the fall with arms and cape up; a cannon's landing at its speed a dip, then the skid as he brakes (`cannon`: skid 10 / 3) | his speed in the classic pace (the world's flight) | the same as the jump |
| The sledge, the shield, a bench, a door | as before | as before | unchanged |

With reduced motion every pose stays (the skid, the lean, the dash, the fall, the feather's jump, the crouch: poses change, nothing extra
moves); the landing's squash and dip and the stretch going up are left out, as order 23 left the squash out (`him.test.ts`; the
reduced-motion test's walk through every route with feel's drawing passes).

Along every route, each body on its own route (`bin/census.ts`; origin/main against the branch, classic / snappy):

| Counted along the routes | origin/main | branch |
|---|---|---|
| Landings at a run, and px his feet were held while he moved on | 216 / 190, 1,071.7 / 1,127.9 px (most 24.6 / 22.5) | 216 / 190, 0 / 0 |
| Landings from under 16 px with a squash (the hop, a stair) | 127 / 131 | 0 / 0 |
| Steps his run's legs went backwards (a turn) | 256 / 7 | 0 / 0 |
| Standing frames in the middle of a turn | 11 / 0 | 1 / 0 |
| Steps of a top of a jump off an edge | 154 / 81 | 0 / 0 |
| Steps of running legs on the inrun | 177 / 164 | 0 / 0 |
| Steps of running legs sliding on ice with no key | 190 / 74 | 23 / 15 (the first step of each slide, his stride) |
| Steps of running legs while he slows with no key | 1,535 / 895 | 572 / 917 (taps at a mark, and slowing from under a run: no stop) |
| Footsteps while he rode the sledge or slid down the inrun | 162 / 163 | 0 / 0 |
| Poses under 3 steps (a landing standing or walking on one pose), not cut by his own jump | 183 / 220, 119 / 129 | 127 / 150, 90 / 95 |
| Skids; of them under 3 steps; of those, from the keys let go one step (`bin/stutter.ts`) | none | 331 / 56; 9 / 7; 2 / 1 |

A pose under three steps is now nearly always a landing's crouch cut by a skid (both crouched, a row or two low) or the sledge's lean
changing with its slope (as before).

Shown: the strips before and after (above), and seven moments in place at 390 x 844 from both builds and both bodies, cropped round him at
four times beside each other (classic before, classic after, snappy before, snappy after) and whole: `shots/inplace/` (`lk-run`,
`lk-skid`, `lk-jump`: Langkaia by day; `nm-fall`, `nm-run`: Nordmarka in his lamp; `hk-skid`, `hk-run`: Holmenkollen's snow; each
`<moment>.png` and `<moment>-screens.png`; the addresses in `work/moments.tsv`). He reads on the light quay, in his lamp's warm rim in the
dark, and on white snow; the skid, the lean, the stretch and the fall with the cape up each tell apart from the kit's frames beside them.

## 3. Footsteps where he is carried: done

`render/feel.ts`: `ownSpeed` (his speed less a belt's; none on the sledge or on ground with no grip) and `strideSteps` by it, with either
body, through the play feel was last given (`reset`, `before`); the front page and the maze keep the kit's footsteps. A test
(`render/feel.test.ts`, "footsteps by his own walking"): none on Korketrekkeren's sledge or Holmenkollen's inrun along their routes with
either body, none standing on Stortinget's walkway. `tools/hear.ts --runs` (seeds 201 to 210 at +-2 and +-4, every level and the encore) on
origin/main's archive and the branch's (b1, at 1adf428: nothing a sound asks changed after it): the runs the same step for step (their outcomes and
lengths), every sound but the footsteps asked for on the same step, with either body:

| Footsteps (340 runs each) | origin/main | branch | on the same step | where they changed |
|---|---|---|---|---|
| The classic body | 43,666 | 40,445 | 40,031 | Korketrekkeren 3,507 to 674 (the sledge; 665 on the same step), Holmenkollen 2,241 to 1,783 (the inrun; all on the same step), Stortinget 2,328 to 2,398 (the belts: by what he walks on them; 1,993 on the same step) |
| The snappy body (`FEEL=snappy`, the classic routes) | 34,736 | 31,572 | 31,176 | Korketrekkeren 3,408 to 574, Holmenkollen 1,880 to 1,500, Stortinget 1,825 to 1,875 (1,479) |

Every other level's footsteps the same, on the same steps. `--check` (each level's loudest moment and the encore's tune rendered again):
the same eighteen peaks on both, none over 1.0 (`~/.cache/claude-scratch-larshansen/o73/hear/`, `bin/footcmp.py`).

## Docs

HANDOVER (order 73's section, the line on drawing him); DESIGN ("Frames, shadows and depth": reduced motion's line, item 6 "Him in motion";
the `alive/` row); GRAIN.md (his frames in motion); ADR 0059 amended (his poses in his pace, the world's flights in the classic pace; his
footsteps his own walking) and its row in the index; the handbook (start-here's row and state, the roadmap's status, "In flight" and line
3; "Next" had no line this order closes; lessons; resources); the review README; `o73/`. His sheet on the page of every figure shows both
tables (`HIM_ROWS`, `SHEET`, the new rows' words in both languages in `STATE_WORDS`).

## Measures

| Measure | Result |
|---|---|
| `review.sh` | `handbook/scripts/review.sh o73` on the branch at adaca8e: every tsc exit 0, the four suites 0 fail, the root build clean, the first script 56,618 bytes, the front page 28 of 28, 90 of 90 addresses as named, no headless Firefox left (`~/.cache/claude-scratch-larshansen/o73/review/o73-check.txt`) |
| `bun test` | `packages/pixelkit` 166 pass, `packages/maze` 269 pass, `apps/landing` 18 pass (none of their tests touched), `apps/viking` 665 pass (39 files; 650 on origin/main: 15 new, `alive/him.test.ts` 13 and `render/feel.test.ts` 2, footsteps by his own walking); 0 fail anywhere |
| tsc | clean inside each of `packages/pixelkit`, `packages/maze`, `apps/landing`, `apps/iron-maze`, `apps/viking`, and from the root (`-p` each), by `review.sh` |
| `bun run build` | clean: every app built from the root (`review.sh`) |
| First script | 56,618 bytes by GNU gzip (56,612 on origin/main: 6 more, the chunks' hashed names in it; its raw length the same, 139,796; 56,610 to 56,615 on the way, build to build); nothing of order 73 is in it |
| Front page | 28 of 28 byte-identical (`frontgate.sh` through `review.sh`, the references on disk); `apps/landing` and `packages/` untouched |
| Sloppy run files, classic body | Seeds 201 to 260 at +-2 and +-4, all sixteen levels and the encore, on an archive of the branch (b1, 1adf428: nothing the players read changed after it, nor before it: `game/`, `levels/` and the kit are origin/main's): the seventeen md5 sums as order 71 listed them (`o71/levels.md`) and as origin/main's archive gave them the same hour |
| Sloppy run files, snappy body (`FEEL=snappy`, order 71's reference) | The seventeen md5 sums as order 71 listed them |
| The maze's runs | `packages/maze/tools/runs.ts` on origin/main's archive and the branch's: 18 runs, each fingerprint the same; the ghosts byte-identical; origin/main's seven ghosts replayed on the branch, each ends in its finish |
| Sounds (`tools/hear.ts`) | `--check`: the same eighteen peaks on origin/main's archive and the branch's, none over 1.0. `--runs`, both bodies: every sound but the footsteps on the same step; the footsteps as item 3 says |
| Order 51's walk | Every level every 22 columns at 390 x 844, by day and under its own sky (order 51's list, 190 places, 380 pictures), the page's own body (the snappy one), from origin/main's build and the branch's (at 581ae1d; the commits after it change nothing a stepped picture shows): 334 byte-identical, 46 differ (23 places, each by day and under its sky), every one only where he stands, in a box of at most 14 x 17 px round him: placed over a drop, he is a step into a fall, drawn falling with his arms and cape up where the top of a jump was drawn (`walk/walkdiff.txt`) |
| LEVELS.html | Its 23 pictures retaken (`tools/pictures.ts` against the branch's build, and again against adaca8e's: the same): one changed, `16-gamlebyen-dawn.png` (the scripted route with the classic body: his run's frame by the distance he walks, another of the kit's four; his pixels only, 1,840 of them in a 44 x 68 px box with his rim), retaken and committed; the other 22 byte-identical; the words true as they stand |
| The page of every figure | `tools/figures.ts` on both into `~/.cache/claude-scratch-larshansen/o73/figures/` and `figures-main/`: 219 files each; two changed, `him.png` (his sheet: his rows in the order he meets them, the page's own poses added: the lean, the skid, the stretch and the fall in the air, the feather's jump, a landing at a run, the low dash, the crouch; the kit's old dash and fall last) and `figures.json` (his rows' names); none new, none gone |
| Cost a frame | His frames: no state more than 9 rectangles over before (`bin/cost.ts`: the stretch, the fall and the lean after dusk with his rim; the crouch 11 fewer), held under 12 by `him.test.ts`. Whole frames (`tools/glance/perf.ts`) at the fourteen moments in place by day and at night, 390 x 844, both builds: from 3 fewer to 9 more (the 28: 8 fewer, 20 more, 8 of them 9 more: the stretch, the fall and a skid after dusk, his rim round more pixels) (`work/perf-main.tsv`, `perf-branch.tsv`) |
| Feel's file (where all of it is) | 160.25 to 164.92 kB, 64.83 to 66.59 kB gzipped (his frames and their picking); every other file the same but for a byte of a hashed name |
| The viking suite's time | Alone, in turn, the same hour (`bin/suite.sh`): origin/main 243.9 and 244.9 s (650 tests), the branch 244.3 and 242.9 s (665 tests): 0.8 s less on the means, within the 10 s allowed; the 15 new tests are light (a few hundred steps of a made-up level each, two routes' footsteps) |

## What only a person can judge, for Lars

- Whether the snappy body's lean and streaming cape read as quick at a phone's size and speed, or as a hunch; whether the classic body
  should lean too (it does not: the order kept its run).
- Whether the skid reads as a skid (a crouch with the heel out front) at 60 frames a second, and is long enough (3 steps at the snappy
  body's stop, 50 ms); whether a turn's skid seen from the side he slides toward, then the run the other way, reads as a turn or a flip.
- Whether his stride on the first step he slows, before the skid, is seen at all, and whether a tap of the keys should skid (it does not).
- The stretch going up and the arms and cape up falling: whether they read at speed or flicker; the feather's spread arms.
- The dash low and long: whether it reads as the pole's rush or as a stumble.
- Whether the crouch on the inrun and the skid on ice read as riding and sliding.
- Whether a landing at a run (the run's legs, his body a row lower) is felt at all, or the kit's squash standing still was better felt.

## Departures, doubts, found and not fixed

- **The braid.** The order speaks of his cloak and braid streaming; he has no braid (a pompom on his helmet and a cape; the hero's
  portrait shows fair hair under the helmet). The pompom is what streams at his head (swept back off the crown in the snappy run); no braid
  was drawn, as his face and a beard wait for Lars (`conversations.md`).
- **The classic body changed where the old drawing was wrong at its pace too**: the stop, the turn, the jump's stretch and cape, the hop's
  squash, the feather's jump, a fall off an edge, a landing at a run, the dash, the inrun, ice, a belt, and the run's phase (by what he
  walks, from a stride). Its run frames, rise, top, standing squash, the hit, the sledge, the shield, the bench and the door are the kit's
  as before. The lean is the snappy body's alone.
- **The run's phase** now starts in a stride from rest and goes by what he walks himself; every picture of him running (both bodies) shows
  another of the same four frames than before: LEVELS.html's Gamlebyen dawn is one (retaken).
- **A stop's skid begins on the second step he slows** (his stride on the first), so a key let go for a single step shows no skid. A stop
  of the snappy body (2.0, 0.6, 0 px a step) shows its stride at 0.6 and the skid as he stands. A stop counts only after four steps at
  his run (the scripted players tap the keys at a mark every other step).
- **Short poses**: a landing that turns into a walk, or a walk into a stop, still shows a pose a step or two; counted above.
- **Found, not mended**: with the gold feather the knit's white turns gold with the pompom (both are `#ffffff` in `HIM_INK`, and the
  kit's `dressed` recolours by colour), since order 48 gave him the knit. A mend is in the kit's `dressed` (recolour only the first white
  ink a frame has, the pompom's, or give the knit its own white); it changes his look with the gold feather, so it waits.
- **Found, not mended**: the sledge's lean changes with its slope pose to pose in a step or two now and then (as before).

Branch `in-motion`, not pushed, on origin/main (28dd925): the order (9995196); his poses and when each shows, and the footsteps
(4f17eb0); `before.md` (1adf428); the docs (3c938e3); LEVELS.html's Gamlebyen dawn (e813d72); a stop's skid from its second step
(b1208c0), after a fast landing, not at a creep on ice, no squash after a landing walked on from (8ded1f5), only after four steps at a run
(581ae1d); comments (0408e18), DESIGN (64a8c89), his run's frame between two steps (adaca8e); this file (9274572 and the commit after
it) and the first script's record in start-here (1894ee1). Nothing of mine is left running: no preview server, no headless Firefox, no
scratch loop.
