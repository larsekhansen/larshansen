# Order 94: the hero in motion (after)

On the branch `motion`, from origin/main 767c9a9. What was there is `before.md`; the decision is ADR 0076; the scores proposed are
`aspects.md`. Nobody has seen any of it move: the Pi draws no live frames, and every picture here is a stepped one. The tools are in
`~/.cache/claude-scratch-larshansen/o94/bin/`, the pictures in `~/.cache/claude-scratch-larshansen/o94/shots/` and `strips/`.

## What was done, item by item

1. **The run of eight, with its foot test: done** (the snappy body). `MOTION.lean`, "running 1 of 8" to "running 8 of 8":
   contact, down, pass, up for the near foot (frames 1 to 4), the same for the far (5 to 8). A planted boot's middle at 7.5, 5.5, 3.5,
   1.5 px in his box over four frames: 2 px back a frame (`LEAN_STRIDE`), a stride of 16 px, a footfall every 8. The body bobs 0, 1,
   0, -1 rows; the cape's tail and the pompom follow a frame behind it (tossed up on frames 1, 2, 5, 6 as the body drops, low on the
   others as it rises); the near arm swings against the near leg (back, back, back, by his side, high, high, forward, by his side).
   Order 73's lean (the head a pixel forward, the cape streaming) and his colours as they were. The landing at a run is the same eight a
   pixel lower (`leanDip`), two from over three tiles (`leanDipDeep`).
   - **The frame goes by the ground he covers**, counted step by step (`his.leg` in feel's `moving`): 0 the step he sets off, then on
     by the ground of each step rounded to whole frames. At his run (2.0 px a step) a frame a step.
   - **Walking.** The pad and the keys are digital: there is no walk under half his run, only a key tapped or let go. The same eight
     serve it, by the same count: a step of 0.6 px (let go) holds the frame, one of 1.4 (set off) moves one. No frames of its own:
     there is no slow walk to draw them for.
   - **The classic body** keeps the kit's four at 3 px a frame, unchanged: its run of 1.6 px a step fits no whole number of pixels a
     frame (a foot would slide 0.4 px a step whatever was drawn), and the front page's man is the kit's.
2. **The take-off, landings, the turn: done.**
   - **The take-off** (`MOTION.takeoff`): the step his own jump takes him up (from the ground or in the coyote steps; `jumped < 1`),
     already rising: the far leg pushing off down and back, the near knee up, the near arm up in front, the far arm up behind his head,
     the cape and pompom low behind. Then order 73's stretch, which keeps its three steps after the take-off. Never before the press is
     taken (the step before is his run's or his stand's: tested); not with reduced motion; not on a bounce, a throw or the feather's jump.
     Both bodies.
   - **Landings**: order 73's dip and the kit's squash as they were. From more than three tiles the deep one already lasts a step
     longer (at a run 4 steps against 3, the deeper pose the first 2; standing 6 against 4), so nothing was changed. At phone size the
     deep dip is two pixels lower than the run, the plain one one (`shots/poses-phone-x5.png`): both read.
   - **The turn on the spot** (`MOTION.turn`): his facing turns on the ground from 0.2 px a step or less: one step seen from the front
     (both eyes, the cape at both shoulders, his hands at his sides), then the new way's stand or run. A turn at a run is order 73's
     skid, as before. Both bodies.
   - **The idle**: found the kit's breath (the head a pixel down for half of every second) and blink (twice in six seconds), by the
     level's clock from the first step he stood, and with an enemy in his face. Now both only after 30 steps standing (`BREATH_AFTER`)
     and never while something that hurts is within 48 px (`threatNear`: a live enemy, anything thrown, the troll, a boss). They still
     go by the clock, the blink at the breath's turn: `render/reduced.test.ts` holds that his drawing with reduced motion never comes
     back to a picture it left (a breath on a count of its own broke it: lessons). Both bodies.
3. **The shake: done.** The camera's fixed offset is a shake that decays along the blow (`SHAKES`, `shakeAt`, `jolt` in feel):
   below.
4. **`?debug&motion=0`**: all of it off (`MOTION94`), for comparing: order 73's four, no take-off, no turn on the spot, the idle from
   the first step standing, the old fixed offsets.

## The foot census, after

`bin/feet.ts`, as before (`work/feet-after/`): on every pair of steps in a row on the ground in one run cycle, how far each boot on
the ground in both moved in the world, less a belt.

| Case | Body | Pairs compared | Worst slide (px a step), before | after | Mean slide, before | after |
|---|---|---|---|---|---|---|
| flat: rest to a full run | snappy | 57 / 43 | 2.00 | **0.00** | 1.33 | **0.00** |
| flat: running left | snappy | 57 / 42 | 2.00 | **0.00** | 1.33 | **0.00** |
| ramp: up, across and down | snappy | 172 / 129 | 2.00 | **0.00** | 1.33 | **0.00** |
| the pad's walk: a press every other step | snappy | 0 / 0 | 0 | 0 | 0 | 0 |
| held two steps, let go one | snappy | 74 / 50 | 2.40 | **0.60** | 1.16 | **0.24** |
| a landing at a run (off a two-tile step) | snappy | 68 / 52 | 2.00 | **0.00** | 1.32 | **0.00** |
| Stortinget's belts along the route | snappy | 351 / 216 | 8.00 | **0.60** | 1.45 | **0.04** |
| every case | classic | as before | as before | the same | as before | the same |

Fewer pairs after: a foot is on the ground four frames of eight (two of four before), and the frame that sets it down has no pair.
The 0.6 px is the single step he lets go (0.6 px covered, the frame held) or sets off again; at his run the planted foot does not
move at all. Per frame, the snappy body: before "running, leaning 1" to "4" slid 1.05, 1.46, 1.02, 1.46 px on average (worst 2.0 to
2.4); after, "running 2 of 8" to "8 of 8" 0.00 to 0.06 (worst 0.6; "1 of 8" and "5 of 8" set a foot down and have no pair).
`alive/him.test.ts` holds it: 0.5 px or less at his full run (flat both ways, landing at a run), 0.6 or less on any step.

Pictures (`shots/`): `feet-flat-snappy.png` (each boot's contact, a row a step: before on the left zig-zags, after each planted foot is
a straight drop), `feet-held2-snappy.png` (the pad's walk: a 0.6 px creep at each let-go), `feet-ramp-snappy.png`.

**Between two steps**: the page draws him blended between his last two steps (at 120 Hz, halfway once a step). The frame shown is the
newest step's, or the one before while he is drawn more than half a frame's walk behind it (`legDrawn`), and the next while order 92's
lead draws him that far ahead after a press. So a planted boot can be a pixel off for one drawn frame where the frame turns over; a
person with a phone judges whether it is seen.

## The shake, plotted

Art pixels along the blow's way, from the blow's step (the picture moves; the camera goes against the blow). `render/feel.test.ts`
holds the plots, a real stomp's offsets and a real hit's direction.

```
stomp, down          2  1  0 -1 -1 -1  0  0                    (8 steps)
long landing, down   1  1  0  0  0  0                          (6 steps; over three tiles)
hit, away from what  2  1  0 -1 -1 -1  0  0                    (8 steps; the way the hit knocks him)
struck him
club or slam, down   3  2  0 -1 -2 -1  0  1  1  0              (10 steps; the troll's club, a boss's slam)

stomp     |##        |#         |          |-         |-         |-         |          |
land      |#         |#         |          |          |          |          |
hit       |##        |#         |          |-         |-         |-         |          |
slam      |###       |##        |          |-         |--        |-         |          |#         |#         |
```

Before: the camera 2 down for a stomp, 2 against his facing for a hit (whichever side it came from), 3 for a slam, 1 for a long
landing, each held flat for 6 steps and then dropped. Now the first offset is the old one's size (a long landing's, a stomp's, a hit's
and a slam's the same), held while the game is held after the blow (the page's steps stand: a hit's 4, a stomp's 3), then it swings
back once and settles. A blow while one shakes takes over only if its amplitude is at least what is left (a stomp 2 steps into a
stomp: 2 against 1.5, it takes over; a long landing in a slam's first steps: refused): never more than the larger. The bar and the pad
are the page's, over the picture: never moved. Off with reduced motion, as before.

## Pictures

`~/.cache/claude-scratch-larshansen/o94/`:
- `shots/run-before-after-phone-x5.png` and `-8x.png`: order 73's four over the eight, at an iPhone's size (an art pixel 1.33 CSS px,
  him 18.7 CSS px tall; enlarged five times to look at) and at 8x.
- `shots/poses-phone-x5.png`, `poses.png`: standing, turning on the spot, taking off, the stretch, a dip, the deep dip (two frames), the
  kit's deep squash.
- `shots/feet-*.png`: the foot census as pictures (above).
- `shots/game-before/`, `game-after/` and `game-pair-*.png`: three places on the iPhone upright (Langkaia, Akershus, Rådhuset), him
  mid-run, before and after side by side.
- `strips/before/` and `strips/after/`: a step a cell, the classic body over the snappy one, at 4x and at phone size (`-phone.png`):
  run-cycle (flat), ramp (up, across, down), pad-walk (two steps in three), hop, jump-held, long-fall (at a run) and long-fall-still,
  turn-standing, turn (at a run), run-to-rest, stomp, idle.
- `shots/look/`: the five to look at first.

## Measures

One run of the measures at the end (`bin/measures94.sh`, 23:43 to 01:02, nothing else heavy running), then the links it had no time
for, order 51's walk and the frame time, one after the other.

- **Tests**: the viking suite 944 of 944 (935 on origin/main), and 944 of 944 with `REACH=classic`; the kit 223 of 223 (and with
  `REACH=classic`), the maze 269 of 269, the front page 18 of 18, qr 23 of 23. Read from each run's own counts.
- **tsc** `--noEmit -p` in each app and package (viking, landing, iron-maze, qr, portfolio, pixelkit, maze): 0 lines each. (The root
  has no project of its own: `tsc` there prints its help, 144 lines, as on origin/main.)
- **`bun run build`** from the root: exit 0.
- **Run files**: all 51 the same, byte for byte, as order 92's (classic, snappy, snappy's own routes; 17 each). The maze's runs the
  same (the only line that differs names the file the ghosts were written to) and its ghosts the same (`07b7a1800948`).
- **The front page**: 28 of 28 pictures byte-identical; `apps/landing` untouched.
- **`hear.ts --check`**: passes (exit 0; nothing at -1 dBFS or over). No sound changed.
- **links.ts**: 178 of 178 addresses in `for-lars.md` came up as named (`--form`: 178 addresses, 0 faults; in the browser against the
  final build on 5185 and the maze's on 5187, iPhone upright: the first 132 in the measures' run, which stopped at its 20 minutes, the
  last 46 in a second run, `work/links.log` and `work/links-rest.log`). The seven new ones (lines 490 to 514) among them.
- **Order 51's walk** (every level every 22 columns, by day and under its own sky, the iPhone upright, the final build): 374 of 380
  pictures byte-identical to order 93's (`o93/walk/branch`, origin/main's play). The 6 that differ are three places, each by day and
  under its own sky (Akershus at column 198, Rådhuset at 110, Stortinget at 242), where the walk's moment is just after a hit (he
  flashes red): the shake. The picture is knocked the way the hit knocks him, where the old offset put the camera against his facing,
  so the world stands up to 4 art pixels elsewhere and the far layers less (parallax); the bar and the pad are the same. No pose
  differs: everywhere else he is drawn as he was (his breath, now held for his first 30 steps standing, was off at every one of the
  walk's moments before too).
- **Suite time**, the same hour, in turn: the branch 305.6 s, origin/main 300.8 s (+4.7 s; the order allows 15). With
  `REACH=classic` 313.1 s.
- **Frame time** on the Pi (`?debug&perf`, order 86's 85 places on the iPhone upright, origin/main's build and the final one in turn
  twice, 01:36 to 01:48, nothing else running): the average over the 85, before 26.37 and 25.39 ms, after 25.54 and 26.32; the two
  runs' mean 25.88 before, 25.93 after (+0.2 %; the order allows 2 %), the median of the 85 differences +0.05 ms. The ten heaviest
  (Nordmarka's five, Langkaia's start, Østensjøvannet's three, Nabolaget's middle) 46.73 before, 46.92 after (+0.4 %). The same
  rectangles, colours and copies at 78 of the 85; at the other 7 his frame at that moment is another (a run's frame of the eight, the
  turn, the take-off): 2 to 7 rectangles more or fewer of about 1,200 to 6,700, the copies the same. (`work/perf-*-iphone.tsv`,
  `bin/perfsum.py`.)
- **Sizes** (GNU gzip, the root build's): the first script 59,398 bytes, unchanged (the order's line 59,700): every frame and rule
  is in feel's file, so there is no moment he runs on the old four waiting for it. Feel's file 101,608 (+1,218: the 26 frames, the
  shake, the counts). Every other chunk within 4 bytes (the names of feel's file and its neighbours in their imports). Every chunk in
  `~/.cache/claude-scratch-larshansen/o94/work/sizes.txt`.

## Doubts, and found and not fixed

- **The classic body's feet still slide** (1.45 px a step on average, 1.9 at the worst, as before): it keeps the kit's four, as item 1
  allows. Counted step by step on the eight it would slide 0.4 px a step (2 px a frame against its 1.6 a step), under the half pixel,
  but the eight lean, and order 73 kept the lean for the snappy body. The lead's call (`alive/him.ts`, `eight` in `motionFrame`).
- **Between two steps at 120 Hz** a planted boot can be a pixel off for one drawn frame where the frame turns over (`legDrawn` in
  `render/feel.ts`): a stepped picture cannot show it; a person on a phone can.
- **Setting off the other way from a stand** shows the turn for its one step, then the run: he moves 1.4 px in a frame seen from the
  front (`motionFrame`, `turned`). It never delays the press; whether it reads as a stumble is a person's call.
- **The take-off, the turn and the idle are both bodies'**; only the run of eight is the snappy body's alone.
- **Standing still on a belt** (Stortinget) does not count as standing: `his.stood` in feel's `moving` asks his speed too, not only
  his own, so carried by a belt he never breathes or blinks; before, he did, by the clock. Found after the measures and not fixed:
  the fix is to drop `Math.abs(b.vx) <= 0.2` from that line (his own speed, `a`, already says he stands).
- **The cape's lifted tip** (`CAPE_LIFTED`, frames 1, 2, 5, 6) is one pixel touching the cape at a corner: at the iPhone's size it
  reads as the cape flicking up in the strips, but it is the frame most likely to read as a speck.
- **A hit's shake and a lost life**: the shake holds its first offset while the game is held, so through a lost life's beat (order 83,
  30 steps) the picture stays knocked 2 art pixels the way of the blow until the cut, as the old offset held. Unchanged in kind; the
  way is new.

