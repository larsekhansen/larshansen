# Order 72, item 2: what answers him, against the snappy body's pace

Everything the game shows and sounds in answer to him was made for the classic body. Here each is listed with the clock it runs on (the
steps of the clock, the distance he covers, or the step of the event itself) and whether it is late or out of pace with the snappy body
(which runs his own time K = 1.25 faster: the same arcs in four fifths of the steps, a full run in 2 steps, a turn in 3, ADR 0059). Where
it was, it is mended for the snappy body and the classic body's pictures and sounds are left as they were, but where named. The list is
`render/feel.ts`, `alive/` (the answers, his shadow, the beaten), his frames in the kit (`packages/pixelkit/src/him.ts`) and the page
(`main.ts`). The counts of his frames are from `~/.cache/claude-scratch-larshansen/o72/bin/frames.ts` (the real `stepBody` on a flat floor).

## The table

| What | Where | Its clock | With the snappy body | What was done |
|---|---|---|---|---|
| Footsteps | the kit's `footsteps` (every page's), from `main.ts`'s `afterStep` | every 14 steps he walks, whatever his speed | late and out of step: at 2.0 px a step every 28 px, where his feet (a stride of 12 px, `him.ts`) and the classic body's footsteps (every 22.4 px at its run) are | **Mended, both bodies, by his stride**: the first seven steps into a walk, as before, then one every 22.4 px he walks (`strideSteps` in `render/feel.ts`, handed to the kit's `afterStep`; the front page and the maze keep the kit's every fourteenth step). The classic body at a full run sounds on the very steps it did (a test); the snappy body every 11.2 of its steps, by his feet. Where they moved with the classic body: "The footsteps, heard" below |
| The jump's sound | the kit's `afterStep` | the step he leaves the ground | in pace | nothing |
| The run's frames | `runFrame` in `him.ts` | the distance he covers (a frame every 3 px, a stride of 12) | in pace; begins on the step of the key (he is walking, over 0.2 px a step, from the first step: 0.22 px classic, 1.4 snappy) | nothing |
| Standing, his breath, a blink | `himFrame` | the clock | not his motion | nothing |
| Rising, the top, falling | `himFrame`, by his speed up or down (over 1 px a step) | his speed | a held jump: rise 15, top 6, fall 12 steps with the classic body; 12, 5 and 9 with the snappy one (in its pace the top would be 4.8): within a step | nothing |
| The landing's squash | `himFrame`, `LAND_STEPS` 4 (from high, 6) | steps from the landing's step | begins on the landing's step; landing at a full run he goes on 8 px during it (12 from high), the classic body 6.4 (9.6): never a tile on | nothing |
| Dust at take-off | | | there is none, with either body | nothing |
| A landing's dust and sound | `feel`'s `react` | the landing's step; only from a fall at more than 3 px a step | out of pace: he falls K times faster, so the snappy body sounded and kicked up dust from a drop of 7 px (a stair he steps down), where the classic body needs 12 | **Mended, snappy body**: over 3 px a step times his pace (`SOFT_LANDING`, `paceOf`): from a drop of 10 px (the least its steps allow near 12: it lands at the same speed from 10 to 13 px). What the world throws him in falls as the classic body did, and keeps 3. The classic body's as before (a test) |
| A hard landing's thud and dust | `react` | the landing's step; a fall of more than three tiles | in pace (by height) | nothing |
| A turn at a run | his frame faces the key's way at once (`stepBody` sets his facing); `react`'s dust "when he turns at speed" asks for his speed to change sign within a step at more than 1.2 | the key's step | the classic body turns in 15 steps and faces back while still sliding on for 6 of them; the snappy body turns in 3 and slides on 1: nothing but his facing shows it, and `react`'s turn dust fires with neither body (it fires only when he runs into a wall) | **Added, snappy body**: three specks of dust at his heel on the step he turns on the ground at a run (over 0.75 of his run the way he faced), thrown the way he was running, 10 steps; none with reduced motion; the classic body as before (a test) |
| The dash's pose | `himFrame`, while the dash lasts (`p.dash`) | the dash's own steps | in pace (8 steps) | nothing |
| The dash's streak | `react`, three marks every step of the dash | the dash's steps; each mark 12 steps | its marks outlasted his eight-step dash as the classic one's outlast ten | **Mended, snappy body**: each mark 10 steps (12 in his pace); the classic body's 12 as before |
| The dash's rush | the kit's `dash` (a hiss from 6 kHz to 1.2 kHz, 0.14 s), played by the page (`main.ts`) | the dash's first step | made for the classic body's dash of ten steps (0.167 s); the snappy body's lasts eight (0.133 s) | **Mended, snappy body**: feel's `quickDash`, the same rush in 0.112 s. Both are played from `feel`'s `react` now (the classic one is the kit's as before, the same sound on the same step), for the first script's room |
| The feather's trail on a second jump | `react` | the jump's step | in pace | nothing |
| A stomp's dust, sound and the glamour's break | `react` | the stomp's step | in pace | nothing |
| A hit: the picture held 4 steps, the red flash, the burst | `react` | the hit's step; the world's | not his motion | nothing |
| The hurt pose, thrown back | `himFrame`, until he lands | his flight (the world's, ADR 0059) | in pace | nothing |
| Walking into a door | `himFrame`'s push, the kit's walk in (44 steps) | the door's | the page's wait (item 3) | nothing |
| His shadow | `alive/shadows.ts` | every frame, under him | in pace | nothing |
| What answers him in a place (`alive/answers.ts`) | `stepAnswers` from `feel`'s `step` | his place and nearness (birds, branches, ropes, rings, water birds, a crowd's flags), a landing near, prints by his stride's pixels; grass and ferns part as he passes and lean a fifth more over 2 px a step | in pace: all by where he is, how near and how far he has walked; at the snappy run of exactly 2.0 px a step the stems lean as at 1.6 (the dash leans them more, as before); their own times (a flock's flight, a rope's swing) are the world's | nothing |
| The camera | the kit's `follow` (ADR 0043) | eases 130 ms behind him, 22 px ahead of his facing | order 71: inside the classic body's share of the screen at a run, a turn and a dash. The worst case added here: below | nothing: he never comes within a tile and a half of the edge he runs toward |
| The stripe of a lift or a train about to leave | `feel`'s `leaving()` (drawing) | asked his rounded drawn place at three steps, as order 71 found | not his pace, but wrong: a carrier slower than a pixel a step (Akerselva's logs, Langkaia's rafts, Bygdøy's) stood still in its rounding on every second or third step while it moved, and its stripe flashed then | **Mended, both bodies (drawing)**: asked of its timetable as `resting` is (stands at a stop and sets off within 40 steps): below |
| A carrier's clunk and ding-dong | `feel`'s `step` | its timetable (order 71) | in pace | nothing |
| The pad's pressed look | `pad.ts` | the finger's event | at once | nothing |
| The help line going at his first move | the kit's `afterStep` | his first move | at once | nothing |
| The header's hearts filling, a heart's pop | `feel` | 8 steps a heart | not his motion | nothing |

## The camera's worst case

`~/.cache/claude-scratch-larshansen/o72/bin/camera.ts`: order 71's measure (the kit's `follow` stepped once a frame; the page's room for
the pad moves it only up and down) with a run, a turn, a dash, and the worst cases: a turn right after a dash, and a dash back the other
way right after a dash. The nearest his body comes to the edge of the screen he is moving toward, in art pixels and tiles:

| Screen (device pixels a CSS pixel; the view in art pixels) | Run | Turn | Dash | Turn right after a dash | Dash back after a dash |
|---|---|---|---|---|---|
| 360 x 640 (3; 271 x 481) | 140.8 / 137.9 | 119.0 / 129.5 | 123.9 / 119.1 | 111.8 / 116.7 | 122.9 / 119.1 |
| 360 x 640 (2; 241 x 428) | 125.8 / 122.9 | 104.0 / 114.5 | 108.9 / 104.1 | 96.8 / 101.7 | 107.9 / 104.1 |
| 390 x 844 (3; 294 x 634) | 152.3 / 149.4 | 130.5 / 141.0 | 135.4 / 130.6 | 123.3 / 128.2 | 134.4 / 130.6 |
| 844 x 390 (3; 423 x 196) | 216.8 / 213.9 | 195.0 / 205.5 | 199.9 / 195.1 | 187.8 / 192.7 | 198.9 / 195.1 |
| 667 x 375 (2; 446 x 251) | 228.3 / 225.4 | 206.5 / 217.0 | 211.4 / 206.6 | 199.3 / 204.2 | 210.4 / 206.6 |

(classic / snappy, px.) The nearest of all is the classic body's turn after a dash at 360 x 640 on a screen of two device pixels a CSS pixel,
96.8 px (6.1 tiles); the snappy body's nearest is 101.7 px there (6.4 tiles). A tile and a half is 24 px: he never comes near it, so
nothing was mended (ADR 0043 unchanged). The turn is the camera's worst case, as the camera leads by 22 px the way he faces and turns
with him; the snappy body turns so fast that the camera has turned with it before he has gone far.

## The stripe of a carrier about to leave, by its timetable

`~/.cache/claude-scratch-larshansen/o72/bin/leaving.ts` asks the old `leaving()` and the new one for every carrier that stops on its way in
every level, over two of its periods, with reduced motion (the flash steady, so its beat does not hide a difference): `o72` scratch
`out/leaving.txt`. Where the two differ:

- **Wherever a carrier moves under a pixel a step**: Akerselva's sixteen logs (0.45 px a step), Langkaia's rafts (0.4 and 0.6), Bygdøy's
  rafts (0.8) all along, and Stortinget's trains and Gamle Oslo's trams as they ease out of a stop and into the next: the old one flashed
  the stripe while the carrier moved, wherever its rounded place stood still a step and would be elsewhere 40 steps on (a log's 242 to 376
  steps of two periods, a raft's 162 to 279 while moving, a train's 48 to 82, a tram's 64). Now only at a stop, in its last 40 steps.
- **At every stop of every lift and train** (Akershus's hoist, Rådhuset's ferry, lift and swing, Holmenkollen's lift, Vigelandsparken's
  and Bjørvika's lifts, Stortinget's trains, Ekeberg's trams, Bygdøy's ferry): the flash begins one step sooner (the step the carrier
  comes to rest, which the old one, comparing it with the step before, could not see) and ends one step sooner (the step before it moves,
  where the old one waited to see it moved): two steps a stop moved by one, under the flash's own beat of 8 steps.
- Nothing else. With the classic body the pictures differ only where such a carrier's stripe is in the picture on such a step: the walk's
  pictures, `after.md`.

## The footsteps, heard

`tools/hear.ts --runs` (the sloppy player's 340 runs: seeds 201 to 210 at ±2 and ±4, every level and the encore, the classic body, with
every sound asked for written down) on origin/main and on the branch, compared sound by sound
(`~/.cache/claude-scratch-larshansen/o72/bin/footcmp.py`): the runs the same, step for step (their outcomes and lengths), and every sound
but the footsteps asked for on the same step, the classic dash's rush included (it is played from feel's file now, the same sound).
Footsteps: 45,537 before, 43,666 after, 38,614 on the same step. Which ones, through `sloppy.ts`'s own step hook on the same runs with
his speed at every step (`footfull2.ts`): every footstep of a walk at the classic body's full run from its eighth step on, 21,824 of
21,824, falls on the step it did; the first of every walk, seven steps in, too. The rest are walks slower than a full run somewhere after
their seventh step (setting off, stopping at a mark, walking slowly on ice, a slope, the tram or a belt): there they come by the ground he
covers, further apart, and a walk that was slower for a while and then runs on keeps its stride's beat, a few steps off the old count
(188 such footsteps at a full run). Where he is carried faster than he walks they come closer together: the inrun (Holmenkollen, 2,062 to
2,241) and the sledge (Korketrekkeren, where the kit's count and the stride agree on 1,002 of 3,841: the sledge carries him at 2.2 px a
step and more). That footsteps sound at all while he sits on the sledge is as it was, with either rule (the kit counts a walk by his speed
on the ground; the page draws him seated): found, not mended. `tools/hear.ts --check` (each level's loudest moment, rendered again) gives the same eighteen peaks on both checkouts to the
digit; nothing over 1.0.

With the snappy body the footsteps come every 11.2 of its steps at its run, every 22.4 px, by his feet's stride as the classic body's do at
its run (a test: `render/feel.test.ts`, "footsteps by his stride").
