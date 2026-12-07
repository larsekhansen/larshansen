# Order 71, item 5: the two bodies measured, since they cannot be felt

Every row is counted in steps of the game's own physics (60 a second, so a step is 16.7 ms), with the real `stepBody` of
`packages/pixelkit/src/physics.ts` on a flat floor, classic beside snappy. The script is
`~/.cache/claude-scratch-larshansen/o71/bin/feelmeasure.ts` (it writes `feel.json`); the plots are drawn from it by
`~/.cache/claude-scratch-larshansen/o71/bin/plot.py` into `~/.cache/claude-scratch-larshansen/o71/shots/feel-*.png` (one a row that
has a curve, and `feel-sheet.png` with all of them): his speed, his height or how far he has gone against the step, the classic body
in blue and the snappy one in orange. The same numbers are held by tests: `packages/pixelkit/src/snappy.test.ts` (the arcs, the
response, ice, the world's flights) and `apps/viking/src/game/hand.test.ts` (from a key or a touch to the body).

Nobody can feel either body on this Pi: what follows is arithmetic and counting. Whether the snappy body feels snappy is Lars's to say.

## The two bodies

| | Classic (`CLASSIC`, `config.ts`) | Snappy (`SNAPPY`, `snappy.ts`) | How the snappy number is made |
|---|---|---|---|
| Knobs | | `K` = 1.25, `SNAP` = 0.7 | `K`: time; `SNAP`: share of a full run his keys give or take in one step |
| Run, px a step | 1.6 | 2.0 | 1.6 x K |
| Ground accel / decel | 0.22 / 0.32 | 1.4 / 1.4 | run x SNAP |
| Air accel | 0.14 | 0.7 | run x SNAP / 2 |
| Jump speed | 5 | 6.25 | 5 x K |
| Gravity up / down | 0.26 / 0.42 | 0.40625 / 0.65625 | x K x K |
| Fastest fall | 5.5 | 6.875 | x K |
| Short hop's cut | 0.45 | 0.45 | the same |
| Coyote (after an edge) | 10 | 10 | the same (ADR 0048) |
| Buffer (before landing) | 6 | 8 | the order's number |
| A throw's lean | 0.05 | 0.0625 | x K |
| Dash | 4.8 px for 10 steps | 6 px for 8 steps | the same three tiles in 10 / K steps |

**The world's, not his** (ADR 0059): a launcher's throw, a sheep's or an enemy's bounce, a drum, a hit's knock and the inrun's lip
send him on a flight that is the world's, and it goes as it always did in px a step: it falls by the classic body's gravity and goes
across no faster than the classic run, until he lands, jumps himself (the feather) or dashes; his keys answer in it as quickly as
his own body's do, and a throw's lean is the classic one times K. A jump taken where the world holds his speed (ground with no grip:
an inrun; or carried, the sledge) is the classic jump, and its first step is steered as the classic body's was. Belts, pushes,
carriers and ice are unchanged; on ice his keys get an eighth of the snappy body's grip, as they got an eighth of the classic one's.

## Item 5's table

| Row | What is counted | Classic | Snappy |
|---|---|---|---|
| rest to top speed | steps from the first step a direction is held to a full run | 8 (133 ms) | 2 (33 ms) |
| top speed to rest | steps from letting go at a full run to standing | 5 (83 ms) | 2 (33 ms) |
| the slide to rest | px he goes on after letting go at a full run | 3.2 px | 0.6 px |
| a full turn on the ground | steps from a full run one way to a full run the other | 15 (250 ms) | 3 (50 ms) |
| a full turn in the air | the same in the air | 23 (383 ms) | 6 (100 ms) |
| press to leaving the ground | from the step the jump is pressed to the first in the air | 1 (17 ms): that same step | 1 (17 ms) |
| the jump, held: up | steps from the press to the top | 19 (317 ms) | 15 (250 ms) |
| the jump, held: down | steps from the top to landing | 15 (250 ms) | 12 (200 ms) |
| the jump, held: whole | steps from the press to landing | 34 (567 ms) | 27 (450 ms) |
| the jump, held: height | px his feet rise | 45.6 px | 45.0 px |
| the jump: running reach | px across from take-off to landing at a full run | 54.4 px | 54.0 px |
| the feather's second jump: highest | px, the second press at its best step | 91.2 px | 90.0 px |
| the feather's: farthest from a run | px, the second press at its best step | 108.8 px | 108.0 px |
| the short hop (let go at once): up / down / whole | steps | 9 / 8 / 17 (150 / 133 / 283 ms) | 7 / 7 / 14 (117 / 117 / 233 ms) |
| the short hop: height | px | 12.4 px | 13.1 px |
| the dash | steps it lasts, and how far | 10 (167 ms), 48 px | 8 (133 ms), 48 px |
| a tile crossed at a full run | steps for 16 px | 10 (167 ms) | 8 (133 ms) |
| a tile crossed from standing | steps from the press until he has gone 16 px | 14 (233 ms) | 9 (150 ms) |
| the three-tile gap: run-up | steps from standing three tiles back to the jump at the edge | 27 (450 ms) | 19 (317 ms) |
| the three-tile gap jumped | steps from the press to landing beyond it | 34 (567 ms) | 27 (450 ms) |
| on ice: rest to top speed | | 61 (1017 ms) | 12 (200 ms) |
| on ice: top speed to rest | | 42 (700 ms) | 12 (200 ms) |
| on ice: the slide to rest | px | 32.5 px | 10.9 px |
| on ice: a full turn | | 122 (2033 ms) | 24 (400 ms) |
| on ice: the three-tile gap's run-up | from standing three tiles back on ice | 53 (883 ms) | 24 (400 ms) |
| on ice: the three-tile gap jumped | from the press to landing beyond it | 34 (567 ms) | 27 (450 ms) |
| from a hit to control again | steps from the knock to landing (his keys only lean on it until then) | 22 (367 ms) | 22 (367 ms): the knock is the world's |

The arcs keep their shape in space within the order's measures: the held jump 45.0 px against 45.6 (within 1 px of 46), its running
reach 54.0 against 54.4 (within 2 of 54), the feather's 90.0 against 91.2 and 108.0 against 108.8 (within 2; ADR 0003's "101 far" is
another measure of the same reach, the second press at the top: 98.0 against 99.2), the short hop 13.1 against 12.4 (within 1), the
dash 48 px level. Whole steps made none of them miss: gravity was not adjusted.

The classic body's "rest to top speed" is 8 steps by this count (the order wrote 7: 1.6 / 0.22 is 7.3, so the eighth step reaches it).

## Steps to stop on each surface (item 3)

Grip scales the snappy body's keys as it scaled the classic body's: on a surface his rate is the body's accel (or decel) times its
grip (`surfaceSpeed` in `packages/pixelkit/src/surface.ts`, unchanged but for taking the body's numbers). From a full run, letting go:

| Surface | Grip | Classic: steps, px slid | Snappy: steps, px slid | On it against firm ground (classic, snappy) |
|---|---|---|---|---|
| Firm ground | 1 | 5, 3.2 | 2, 0.6 | 1 x, 1 x |
| A grip of a half (none in a level now) | 0.5 | 10, 7.2 | 3, 1.9 | 2 x, 1.5 x |
| A grip of a quarter (none in a level now) | 0.25 | 20, 15.2 | 6, 4.8 | 4 x, 3 x |
| Ice (Holmenkollen) | 0.12 | 42, 32.5 | 12, 10.9 | 8.4 x, 6 x |
| The inrun (Holmenkollen) | 0 | his keys do nothing: the ground draws him to its speed (0.03 a step), as before | the same | |
| Stortinget's escalators and walkway | 1, with a belt | he runs at the belt's speed plus or minus his run | plus or minus 2.0 | |

He still slides on ice with the snappy body (twelve steps and 11 px from a full run, where firm ground takes two steps and 0.6 px),
but a third as far as with the classic body (33 px). Whether ice should slide as far as it did is for Lars (if so: ice's grip a third of
what it is, for the snappy body only; not done).

## From the hand to the body (item 3)

What the page does with a key or a touch (`packages/pixelkit/src/input.ts`, `scene.ts`'s `intentFrom`, `apps/viking/src/render/pad.ts`,
`main.ts`'s `play`): a key's down or a finger's down is written into what is held, and a press is kept as pressed until a step has read
it; each step begins by reading what the hand holds. Counted with the real code (`apps/viking/src/game/hand.test.ts`, a page lent to the
kit for the test), with either body:

| From | To | Steps after the event |
|---|---|---|
| A direction key going down | he moves across | the first step after it |
| The jump key going down | he leaves the ground | the first step after it (the same step its press is read) |
| A finger down on the move pad's right half | he moves across | the first step after it |
| A finger down on the jump button | he leaves the ground | the first step after it |
| The jump key down and up again before the step | a short hop | the first step after it: the press is kept |
| A full run, from the press | | classic 8 steps, snappy 2 |

So nothing costs a step: no intent is read a frame late (the step reads the hand at its start, and the hand is written as the event
comes), the move pad has no threshold to slide past (the half under the finger is the direction at once), and every control answers
its finger's down, not its lift. Between the event and the step that reads it there is at most one frame's wait (the page runs its steps
as the screen draws, `loop.ts`): under 17 ms on a 60 Hz screen. One loss remains, the same for both bodies and not mended: a direction
tapped and let go within one step (under 17 ms, between two frames) is not seen, as `intentFrom` reads what is held; the jump's press
cannot be lost. Mending it would be one line in the kit's `intentFrom`, which the front page reads too, so it was left.

**Landing**: no step in which a pressed direction or jump is ignored. A direction always steers (in the air at the air's rate, on the
ground at the ground's). A jump pressed in the step he lands in, or up to six steps before that (four with the classic body), jumps in
the next step (the buffer); the step he lands in cannot be a jump's step, as he was in the air when it began. His landing pose (four
steps of a crouch, six from high) is drawing only: it holds no input, so there was nothing to end for the snappy body.

## His drawing (item 3)

- **The run's frames were by distance already** (order 23: `runFrame` in `packages/pixelkit/src/him.ts`, a frame every 3 px he covers,
  a stride of four frames in 12 px), so his feet hold on the ground at 2.0 px a step as at 1.6: a stride of 6 steps where it was 7.5,
  each frame shown one or two steps. Nothing was changed.
- **Dust, prints and the answers**: the prints in snow are by distance (a print every stride's 3 px of ground, `alive/answers.ts`), the
  grass and ferns part where he walks at more than 0.3 px a step and lean a fifth more above 2 px a step (at the snappy run of exactly
  2.0 they lean as they did at 1.6), the birds go by how near he is, the landing's dust by how far he fell: all triggered as before.
  The dust when he turns at speed asks for 1.2 px a step one step and the other way the next; neither body turns that sharply (the
  snappy body's turn passes 0.6 and -0.8), so it rises, as before, only when he runs into a wall at speed.
- **The camera** (ADR 0043), the kit's `follow` stepped once a frame at 60 Hz with each body, at 390 x 844 (a view of 294 x 634 art
  pixels) and 844 x 390 (423 x 196), his centre's place across the screen as a share of its width
  (`~/.cache/claude-scratch-larshansen/o71/bin/camera.ts`):

| | 390 x 844 classic | 390 x 844 snappy | 844 x 390 classic | 844 x 390 snappy |
|---|---|---|---|---|
| Standing | 42.5 % | 42.5 % | 44.8 % | 44.8 % |
| At a full run (the camera's steady lag) | 46.5 % | 47.5 % | 47.6 % | 48.3 % |
| A turn at a full run, the most | 54.8 % | 52.5 % | 53.4 % | 51.7 % |
| A dash from a full run, the most | 52.2 % | 53.9 % | 51.6 % | 52.7 % |
| All of it | 42.5 to 54.8 % | 42.5 to 53.9 % | 44.8 to 53.4 % | 44.8 to 52.7 % |

  He stays inside the share of the screen the classic body keeps him in (a full run puts him 3 px further ahead on a phone upright,
  a dash 5 px), so the camera's look-ahead was not scaled. Falling, the snappy body is faster (6.875 px a step at most, 5.5 before);
  the page's camera already looks down by a step's fall times its time constant (`game/frame.ts`), so it reads the body's speed as it is.

## What only a person can judge

Whether two steps to a full run and three to turn feel snappy or twitchy; whether the jump (the same height in four fifths of the time)
feels quick or heavy; whether a bounce off an enemy, which still flies as the classic body's did, feels slow beside it; whether ice
slides enough; whether 2.0 px a step is fast enough ("faster still" is `K` in `packages/pixelkit/src/snappy.ts`, "less sharp" is `SNAP`).
