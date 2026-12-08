# Order 73, item 1: every state of him, step by step, with both bodies (before)

Looked at on origin/main (28dd925, order 72 merged), before anything of order 73 was changed. Lars's words of 7 December ("tighten up
controls and movement to it feels more snappy ... super snappy and responsive and fast") and of 28 November ("more detail on the
character anyway"): orders 71 and 72 made the body and what answers it quick; his frames were drawn and timed for the classic body
(orders 23 to 25). This table says, a state a row, which of his frames show on which steps, what clock picks them, and what is wrong
at the snappy body's pace.

## How it was looked at

- **Strips, one step a cell at four times size, the classic body's row over the snappy body's**, for every state below:
  `~/.cache/claude-scratch-larshansen/o73/bin/strips.ts` (with `lib.ts`). Each step is played by the real rules (`stepPlay`) with feel's
  answers attached as the page attaches them (`before`, `react`, `step`), his walk counted by the page's own `strideSteps`, and the frame
  asked of feel (`pose`, the frame `him` draws). Plain ground on a made-up level (a run, a stop, a turn, the jumps, the edges, the dash,
  a hit, a bounce, a drum, a cannon, ice, the shield, a bench); the real levels along their scripted routes for what only they have
  (Korketrekkeren's sledge, Holmenkollen's inrun and ice, Stortinget's belts, Ekeberg's sheep, Langkaia's raft). Run on an archive of
  origin/main with a probe that asks its own picker (`himFrame`) what `him` draws: `strips/before/<state>.png` and `.txt` (a line a step:
  each body's frame, place, speed, his walk, a footstep, the event) and `seq-before.txt` (each strip as runs of frames). The figures tool
  (`tools/figures.ts`) gave his sheet; `bin/draft.ts` draws any frame at a scale with his box marked.
- **A census along every route** (`bin/census.ts`): every level's and the encore's scripted route, each body on its own route (order
  72's), every step's frame as the page draws it, the faults below counted. `out/census-main.tsv` and `.json`.

His frames then (`packages/pixelkit/src/him.ts`, the kit's since order 36, shared with the maze's man): standing, breathing, a blink, a
run of four, rising, the top of a jump, falling, landing and landing from high, a dash, behind the shield, sitting three ways, thrown
back, pushing into a door. The bodies: the classic run 1.6 px a step, reached in 8 steps, a stop in 5, a turn in 15; the snappy run 2.0
px a step, reached in 2, a stop in 2, a turn in 3 (ADR 0059).

## The table

Steps are steps of the rules (60 a second); "classic / snappy". Mark 3: wrong at the snappy pace, seen at once; 2: weak or late; 1: holds.

| State | Frames on which steps | Picked by | What is wrong at the snappy pace | Mark |
|---|---|---|---|---|
| Standing | stand and breath, 30 steps each; a blink of 6 steps at 205 and 354 of every 360 | the clock | nothing: not his motion | 1 |
| Rest to a full run | run 1 to 4 from the first step he moves (0.22 / 1.4 px a step) | the distance by his place in the world (`runFrame`: x / 3 px, mod 4) | the cycle starts wherever his place falls (run 4, a foot passing under him, in the strip for the snappy body; run 3 for the classic): not a stride; the snappy body is at a full run in two steps and nothing says so: no lean, the cape hanging as he stands, the classic run's drawing a quarter faster (a frame every 1.5 steps) | 2 |
| A full run to rest | run frames go on 4 / 1 steps as he slows, then stand pops in (`run-to-rest`) | the distance; walking is any speed over 0.2 px a step | no pose of its own: his legs run while he brakes (1,535 / 895 steps of it along the routes), and he is standing in the next step; at the snappy pace the stop is one run frame | 3 |
| A turn at a run | he faces the new way on the key's step while still sliding on 6 / 1 steps: the run frames by his place go backwards; then, for the classic body, 2 steps of the standing breath in the middle of the turn (its speed under 0.2) before it runs | his facing (the key), the distance backwards | a moonwalk (256 / 7 steps along the routes, most on Gamle Oslo's ice), an idle in the middle of a turn (11 / 0), no skid; the snappy body's turn shows only its facing and order 72's puff | 3 |
| The held jump | rise 15 / 12 steps, top 6 / 5, fall 12 / 9 | his speed up or down, 1 px a step either way (the classic body's numbers for both) | the top by the classic body's speed: with the snappy body it shows over a narrower band of height (1.2 px under the top rising and 0.8 falling, the classic body's 1.9 and 1.2); no stretch going up (the rise's legs tucked from the first step); the fall's arms up, its cape hanging as he stands | 2 |
| The short hop | rise 5, top 6 / 4, fall 5 / 4, then the landing's squash 4 steps (`hop`) | as the jump; the squash by steps after any landing | the top is half the hop; a squash after a 12 px hop (127 / 131 landings from under 16 px along the routes squash) | 2 |
| The feather's second jump | rise again (15 / 12), top, fall (`feather`) | as the jump | no pose of its own: the second jump looks like the first | 2 |
| A fall off an edge | the top of a jump 2 / 1 steps, then the fall (`edge`, `edge-walk`) | his speed (under 1 px a step falling) | the top of a jump he never made, under 3 steps (154 / 81 steps over 83 / 84 falls off an edge) | 2 |
| Landing from a jump or a short fall, at a run | the squash, feet planted, 4 steps (`jump-held`, `edge`) | steps since the landing (`LAND_STEPS` 4) | his feet held while his body goes on 6.4 / 8 px: they slide | 3 |
| Landing from a long fall (over three tiles), at a run | the deep squash 6 steps (`long-fall`) | steps since the landing (6) | his feet held 9.6 / 12 px; along the routes 216 / 190 landings at a run held his feet 1,072 / 1,128 px in all, the most 24.6 / 22.5 px (Holmenkollen, landing from the inrun's flight at its speed) | 3 |
| Landing standing | the squash 4 steps, or 6 from high (`jump-standing`, `long-fall-still`) | steps since the landing | holds | 1 |
| The dash on the ground | dash 9 / 7 of its 10 / 8 steps, its last step the top of a jump, then the landing's squash 4 steps (`dash-ground`) | the dash's steps; then his speed; then steps since a landing | the pose is the run's with the head a pixel forward (order 23's lean into the dash): at three times his run it reads as a run; it leaves him a step in the air at the end and a squash from a drop of nothing after every dash on the ground | 3 |
| The dash in the air | dash 9 / 7 steps, the top 3 / 2, the fall (`dash-air`) | the dash's steps, then his speed | the same pose; its last step not drawn as the dash | 2 |
| A hit and its knock | thrown back from the hit's step until he lands (22 steps), then the squash 4 steps while the classic body slides back 3.5 px, a run frame and stand (`hit`) | within 60 steps of the hit, while the knock carries him | on time; the run frame after it is his legs going backwards for a step (classic) | 1 |
| A bounce off an enemy (or a sheep) | rise from the stomp's step (20 steps at 6 px a step), top, fall (`stomp`, `sheep`) | his speed (the world's flight, the classic pace for both) | on time; the take-off as tucked as a jump's | 1 |
| A throw from a launcher | not drawn in the cannon's barrel (the page hides him), then rise 20 to 24 steps, top 6, fall (`cannon`, `drum`); after the cannon's landing at its speed, the deep squash 6 steps sliding on, then run frames while he slides to a stop | his speed; steps since the landing | the landing at a cannon's speed holds his feet and then runs his legs while he brakes (`cannon`: the classic body 6 run frames sliding) | 2 |
| The sledge | sitting, leaning back or forward by the slope (`sledge`); ducking he is the level's to draw | the seat and the slope | holds; but his footsteps sound while he sits (139 / 140 along Korketrekkeren's route): item 3 | 1 |
| The inrun | the run's frames by his place at up to 3.8 px a step (a frame more than every step: his legs a blur) while his keys do nothing (`inrun`: 61 / 52 steps) | the distance | running on a slope he does not run on (177 / 164 steps along Holmenkollen's routes); footsteps sound there too (23 / 23) | 3 |
| Ice | let go at a run, he slides 30 / 12 steps with his legs running by the distance (`ice-run-stop`: the classic body 78 run frames, its last 30 sliding); a turn on ice runs his legs backwards 26 / 14 steps (`ice-turn`) | the distance | 190 / 74 steps of running legs while he slides with no key along the routes (Gamle Oslo's and Holmenkollen's ice) | 3 |
| A belt (Stortinget's escalators and walkway) | standing on it with no key, the run's frames: it carries him at 0.5 to 0.6 px a step and walking is any speed over 0.2; walking on it, his legs by the world's distance, not the belt's | the distance in the world | his legs run while he stands still on a moving belt, and his footsteps sound (not on the routes, which walk on the belts: found by the rule, held by item 3's test) | 2 |
| Carried (a raft, a lift, a log, a deck) | his own speed (the carrier moves his place, not his speed): standing, he stands; walking, his legs by the world's distance, the carrier's 0.4 to 0.8 px a step in it | the distance in the world | a little slide while he walks on a moving raft | 1 |
| Behind the shield | the brace from the step it is raised (`shield`) | the shield's raise | holds | 1 |
| A bench | sitting from the step he sits (`bench`) | the bench | holds | 1 |
| Walking into a door | pushing, while the page holds the rules and he moves | the door's walk | holds | 1 |

Poses held under three steps along the routes (not the run's or standing's, which go by distance and the clock): 183 / 220, 119 / 129
not cut by his own jump: the top of a jump off an edge or after a dash, a landing's squash cut by a walk.

## Ranked, worst first

1. **A landing at a run holds his feet** (3): 6.4 to 24.6 px of feet sliding, every landing at a run, both bodies.
2. **The turn** (3): a moonwalk, and with the classic body an idle in the middle; the snappy turn has no pose.
3. **The stop** (3): his legs run while he brakes, then standing pops in.
4. **The inrun and ice** (3): his legs run where his keys do nothing or he slides.
5. **The dash** (3 on the ground, 2 in the air): no pose of its own at its speed; a squash from nothing after it.
6. **The run** (2): no lean, no cape streaming, its first frame wherever his place falls.
7. **The jump** (2): no stretch, the top by the classic body's speed, the cape down falling; the hop's squash; the feather's jump with no pose.
8. **A fall off an edge** (2): the top of a jump he never made.
9. **A belt** (2), **a cannon's landing** (2).
10. The rest hold (1): standing, the hit, a bounce, the sledge, the shield, a bench, a door, a carrier.

Item 3, found by order 72 and seen here: footsteps sound while he sits on the sledge (139 / 140) and slides down the inrun (23 / 23).
