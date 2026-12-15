# Order 94: the hero in motion (before)

Looked at on origin/main (767c9a9, order 93 merged), before anything of order 94 was changed: an archive of it at
`~/.cache/claude-scratch-larshansen/o94/main`, the tools in `~/.cache/claude-scratch-larshansen/o94/bin/`.

## How it was looked at

- **Strips**, one step a cell at four times size, the classic body's row over the snappy body's, played by the real rules with feel's
  answers attached as the page attaches them (order 73's `strips.ts` with `lib.ts`, given a ramp, the pad's walk, a turn on the spot
  and the idle): `~/.cache/claude-scratch-larshansen/o94/strips/before/<strip>.png` and `.txt`, and each picture at an iPhone's size
  (`<strip>-phone.png`: the 4x picture averaged down by 3, so an art pixel is 1.33 CSS px and he stands 18.7 CSS px tall, as upright on
  a phone at k = 4). Strips: run-cycle, ramp, pad-walk, turn-standing, idle, run-to-rest, turn, jump-held, hop, long-fall,
  long-fall-still, stomp.
- **His frames by name** (`bin/sheet.ts`, at 8x and at phone size): `~/.cache/claude-scratch-larshansen/o94/shots/run4-before.png`.
- **A foot census** (`bin/feet.ts`): each body played through seven cases; on every pair of steps in a row where he is on the ground in
  both and both frames are of one run cycle, each boot on the ground's row in both is placed in the world (his box's place, his facing,
  the boot's middle), less what a belt carried him: what is left is how far the foot slid on the ground. `work/feet-before/feet.txt`
  and `.json`.

## What there was

- **The run.** The classic body runs on the kit's four frames (`HIM.run`), the snappy body on order 73's lean of them (`MOTION.lean`,
  the same legs), a frame every 3 px he walks himself (`STRIDE`), counted from the sum of what he walked since he set off. The snappy
  body runs 2.0 px a step, so a frame lasts a step and a half, and a planted boot goes back 3 px a frame while he goes on 2 a step: the
  frames turn over on alternate steps after one and after two. A cycle of four is 12 px, two footfalls: at his run ten cycles a
  second, twenty footfalls.
- **The foot census:**

| Case | Body | Pairs compared | Worst slide (px a step) | Mean slide |
|---|---|---|---|---|
| flat: rest to a full run | classic | 74 | 1.90 | 1.45 |
| flat: running left | classic | 74 | 1.90 | 1.45 |
| ramp: up, across and down | classic | 254 | 1.90 | 1.50 |
| the pad's walk: a press every other step | classic | 0 | 0 | 0 |
| held two steps, let go one | classic | 78 | 2.42 | 1.24 |
| a landing at a run (off a two-tile step) | classic | 102 | 1.90 | 1.47 |
| Stortinget's belts along the route | classic | 411 | 4.98 | 1.48 |
| flat: rest to a full run | snappy | 57 | 2.00 | 1.33 |
| flat: running left | snappy | 57 | 2.00 | 1.33 |
| ramp: up, across and down | snappy | 172 | 2.00 | 1.33 |
| the pad's walk: a press every other step | snappy | 0 | 0 | 0 |
| held two steps, let go one | snappy | 74 | 2.40 | 1.16 |
| a landing at a run (off a two-tile step) | snappy | 68 | 2.00 | 1.32 |
| Stortinget's belts along the route | snappy | 351 | 8.00 | 1.45 |

  A press every other step never gives two run frames in a row (he stands between), so there is nothing to compare. The 8.0 on the
  belts is the braking step: the frame jumped to the stride's first and back.
- **Walking.** The pad and the keys are digital: there is no walk under half his run but a key tapped. Held two steps in three, the
  snappy body goes 1.4, 2.0, 0.6 px; the frames follow the sum.
- **The take-off.** None: the step he leaves the ground he is already in order 73's stretch.
- **Landings.** Order 73's and 75's: standing, the kit's squash (4 steps, 6 from more than three tiles); at a run a dip on the run's legs
  (3 steps, 4 from high, the deeper pose the first two).
- **A turn on the spot.** None: from a stand his facing flips from one step to the next. At a run, order 73's skid.
- **The idle.** The kit's breath (the head a pixel down for half a second in every second) and blink (six steps at 205 and at 354 of
  every 360), by the level's clock from the first step he stands: the breath could come the step he stopped, and with an enemy in his
  face.
- **The shake (G19).** `jolt` set the camera a fixed offset for 6 steps: a stomp 2 art pixels (the camera down), a hit 2 against his
  facing (whichever side the blow came from), a troll's club and a boss's slam 3 (down), a landing from over three tiles 1 (down). No
  decay, no swing: the picture jumped and jumped back. A second blow replaced the first. None with reduced motion. The bar and the pad
  are the page's and never moved.
