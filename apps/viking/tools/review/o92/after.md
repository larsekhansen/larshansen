# Order 92: after

The branch `nothing` from origin/main at 6aa1c2b (order 91 merged). The order in 14af57d, `before.md` and the cancel table as it stood in
87f4051, items 1 to 4 in 732c703, items 5 and 6 in fd084e3, the first script brought back under its line in 70da6a0, the record after.
Scripts, logs and pictures: `~/.cache/claude-scratch-larshansen/o92/` (`bin/`, `work/`, `shots/`). Measured as in `before.md`: the
rules stepped in Bun, the page stepped by hand in headless Firefox, the doors clocked in real time in headless Firefox on the Pi (an
upper bound: a phone is faster; the steps are the page's own). A step is a sixtieth of a second (16.7 ms).

## 1. What was done

- **1, the cancel table: done.** `docs/DESIGN.md`, "Nothing in the way": 23 rows, every state that holds him or a press, with what he
  can do, what cuts it short and from which step, what a press does, and its length before and now. `src/game/locks.test.ts` reads
  every backticked name and number in the table and holds it to the code (constants, and the knock stepped on Langkaia), both ways: a
  length in the table that is not the code's fails, and a lock the code holds that the table does not name fails.
- **2, the shield a stance he can leave: done, the snappy body only.** The kit's `Feel.leave` and `Feel.swing` (`SNAPPY`'s, off in
  `CLASSIC`; `RULES` now six). A jump pressed while it comes up or is up drops it and he jumps in that step; a dash pressed drops it and
  he dashes in that step when the pole is his and the dash can go, else the shield holds; a turn while it is up comes round in 3 steps,
  not 6. Rules in `game/shield.ts`'s header; ADR 0024 amended; 6 tests in `rules.test.ts`, both bodies and the snappy body with the two
  off. The classic body's stance is unchanged (its test, and the classic run files).
- **3, the arrival cut by a press: done; the rune's flight cut after its beat: done; the respawn and the card measured: done.** A press
  of left, right, jump, up or the dash ends the arrival in that step: helmet and cape on, the helmet's landing sound and dust as the
  flourish, the press taken as his first. A game pad's button cut it only once its poll was moved before the arrival's step (found in
  review: the pad was polled after the arrival looked for a press, and its presses were cleared at the step's end; `locks.test.ts`). The flight: a key, a tap, or the jump (a game pad's A) once 12 steps are flown (`FLIGHT_BEAT`)
  brings the card at once; a press in the first 12 is the run's own and swallowed. The card holds 24 steps against a stray press
  (`CARD_GRACE`) for a tap now too (`cardTap`): before, a tap went through at once, and the tap after the one that cut the flight would
  have gone through the card unread. The respawn holds nothing (he stands at the flag in the step he fell); the card's button answers at
  once: both measured, in the table, unchanged.
- **4, the door walk: done.** The viking page's walk is 24 steps (`DOOR_WALK`: 6 to the door's middle, 10 into it as he fades, 8 of
  dark), from 44; the kit's `walkIn` takes a page's pace (`DoorPace`), and its own, the front page's and the maze's, is the 44 it was,
  step for step (`doors.test.ts`). The next place's files are asked for at the press of up (a station's level, the map's look, the
  mound's three files); through a door to a scene, the place comes up out of the dark over 16 steps with his keys his own (as after the
  mound). Press to control a third and more shorter at every kind of door (section 2).
- **5, the newest state drawn: done.** `game/newest.ts` (in feel's file): the step that took a press is drawn whole in the first frame
  after it, and a lead past it eases back to the blend over 6 steps; clamped to walls and ground; the camera keeps the blend; a stepped
  picture is the newest step, as before. Section 3.
- **6, press to draw on How it ran: done.** `render/light.ts`: from a press's event to the animation frame's time of the first frame
  that draws the step that took it, half under and 95 % under, a line for each kind of input pressed (keys, touch, a game pad), and a
  line that says what it does not count. In both languages; nothing stored or sent. Not measured on a phone: the Pi's headless Firefox
  fires no frames of its own, so the lines are held by `light.test.ts` and seen in a picture with presses fed in by hand.

## 2. The cancel table, before and after

| Lock | Before | After |
|---|---|---|
| The dash, press to his own step again | 10 classic / 8 snappy steps (167 / 133 ms) | the same |
| Between two dashes (`DASH_REST`) | 24 (400 ms), a dash kept for the buffer | the same |
| The shield coming up (`RAISE`) | 6 (100 ms) | the same |
| The shield, a jump pressed with down held | never (made only if down was let go within 6 steps) | snappy: **1 step**, jumps in the step pressed; classic: as before |
| The shield, a dash pressed with down held | never | snappy: **1 step** with the pole, the dash able; classic: as before |
| The shield, a turn while up | 6 (100 ms) | snappy: **3 (50 ms)**; classic 6 |
| A knock from the side, in the air | 22 / 17 | the same |
| A hit's hold, a stomp's hold | 4, 3 | the same |
| A cannon loaded (`LOAD_STEPS`) | 20, a press swallowed | the same (the world's throw: the moment is the cannon's) |
| A bench | until a press | the same |
| The respawn after a fall | 0 | the same |
| A life lost (`BEAT`) | 30, cut from step 8 | the same |
| A boss met (`ENTRANCE`) | 60, cut from step 12 | the same |
| The pause's resume (`RESUME_BEAT`) | 20 | the same |
| **The arrival from the front page** | **70 steps (1167 ms), every press swallowed** (stepped: a tap at 1, 20, a jump at 40: never moves; a jump at 65 taken at step 71) | **cut from its first step**: stepped, a tap of right at 1 or 20, a jump at 40 or 65: he moves in the step after the tap (1 step, 17 ms). A dash at 5 ends it and, with no pole yet, does nothing more |
| **The rune's flight** (Langkaia's flourish) | **150 steps (2.5 s)** whatever is pressed (50 where no flourish) | a jump at step 13: **the card at step 13** (217 ms); at 1 or 5: swallowed, the card at 150 |
| The card after a rune | a key waits 24, a tap 0 | a key and a tap wait 24 (400 ms); `CARD_AUTO` 360 the same |
| **A door, the walk** | **44 steps (733 ms)** | **24 (400 ms)** on the viking page; 44 on the front page and in the maze |
| A door, press to control: a station into Langkaia | 53 steps, 932 ms | 33 steps, **606 ms** (605 to 618); 609 with scripts 300 ms late (from 942) |
| A level's T-bane to the map (Akershus) | 54 steps, 945 ms | 35 steps, **621 ms** (619 to 633); 621 late (from 936) |
| The map's mound into the maze | 48 steps, 929 ms; **1534 ms** late | 26 steps, **566 ms**; **870 ms** late (the files asked for at the press) |
| Nordmarka's mound into the maze | 50 to 55 steps, 1540 ms; **2085 ms** late | 25 steps, **791 ms**; **1216 ms** late |
| The map's encore stop | 53 steps, 1028 ms; 1019 late | 32 steps, **692 ms**; 721 late |

The order's line for the doors, a third off 932 to 945 ms, is 621 to 630 ms: met at every kind of door, the T-bane by 9 ms. With
`?debug&door=0` the walk is the kit's 44 again: a station into Langkaia 52 to 54 steps, 954 ms (935 to 966), as before.

The stepped flight on Langkaia with a real key's event (ArrowRight) at step 30: the card at step 30; a tap (a pointerdown on the game)
at 30: the card at 30; a key at step 8: swallowed, the card at 150; a key at 30 with `&flight=0`: the card at 150. A latched right or
dash at step 30 (as a game pad's stick or a button other than A would give) does not cut it: among a pad's buttons only the jump does.

## 3. The newest state drawn

Measured first in a simulation of the kit's stepper and both bodies on Langkaia's ground (`bin/drawsim.ts`; `work/drawsim-final.txt`):
200 presses at moments spread over a frame, at 60, 90 and 120 Hz, a walk's start, a jump, a dash and a turn; for each, whether the first
frame after the step that took it shows it, the time from the press to that frame, any frame drawn behind the one before it (a step
back), the move a frame in a steady run, and anything drawn in a wall.

| Snappy | Shown in the first frame: walk / jump / dash | Press to draw, half / 95 % under (ms) | Steps back | Steady run, px a frame |
|---|---|---|---|---|
| 60 Hz, the blend (before) | 65 / 92 / 92 % | 11.3 / 29.7 | 0 | 1.93 to 2.07 |
| 60 Hz, `drawnAt` (now) | 100 / 100 / 100 % | 11.0 / 28.3 | 0 | 1.93 to 2.07 |
| 90 Hz, before | 61 / 91 / 91 % | 12.3 / 21.6 | 0 | 1.26 to 1.40 |
| 90 Hz, now | 100 / 100 / 100 % | 10.6 / 26.3 | 0 | 1.26 to 1.40 |
| 120 Hz, before | 29 / 83 / 83 % | 12.1 / 22.9 | 0 | 0.93 to 1.07 |
| 120 Hz, now | 100 / 100 / 100 % | 10.1 / 24.0 | 0 | 0.93 to 1.07 |

The classic body (the front page's; the viking page under `?feel=classic`): jump and dash 91 / 89 / 79 % before at 60 / 90 / 120 Hz,
100 % now; press to draw at 60 Hz 21.4 / 47.8 ms before, 11.5 / 31.3 now. Its walk start moves him under half a pixel in its first step:
nothing to show either way. A turn's facing shows at once in every rule (the pose is the newest step's).

Rejected, from the same simulation: the newest step always (at 90 and 120 Hz a frame in two or three holds still: 0 to 4 px a frame in
a steady run at 60 Hz with frames late, 0 to 2 at 120); extrapolating always (16 to 79 steps back in 100 trials, at each stop); the lead
capped at the newest step (frames still at 120 Hz for most of the 6 steps after a press). The rule chosen has no step back and nothing
drawn in a wall in any trial (the lead clamped by halving to a wall's face, and to the ground he stands on).

In headless Firefox, the built page driven by hand at 60 and 120 Hz on Langkaia (`clock.ts`'s draw case: `__game.frame(t)` at the
rate's spacing, a press latched at a moment that moves through a frame, 12 presses each; `work/draw-after.jsonl`). The measure: how far
the first frame after the step that took the press draws him, as a part of his move from where he was to the newest step (1 = the
newest step; when two steps ran in that frame, the step that took it is at about a half):

| Drawn in the first frame | Jump, 60 Hz | Jump, 120 Hz | Dash, 120 Hz | Walk start, 120 Hz |
|---|---|---|---|---|
| The blend (`&lead=0`, before) | 0 to 1, half 0.72 | 0.04 to 0.50, half 0.27 | 0.04 to 0.50, half 0.19 | 0.04 to 0.50, half 0.27 |
| Now | 0.95 to 1.83, half 1.18 | 1.04 to 1.42, half 1.23 | 1.04 to 1.42, half 1.16 | 1.04 to 1.42, half 1.23 |

Now the step that took the press is drawn whole in the first frame every time (the 0.95 is a frame that ran two steps: drawn past the
first, the one that took it); before, at 120 Hz, never. (The dash moved him in 4 of its 12 trials: the others fell in its rest.)

`?debug&steps=N` pictures: `still()` draws the newest step, unled, as before; order 51's walk (section 4) is the check.

## 4. Measures

- **Run files** (the sloppy player, seeds 201 to 260 at ±2 and ±4, every level and the encore; against order 91's, which are
  origin/main's play code): the classic body's 17 files byte-identical; the maze's runs the same (the only line that differs is the
  path the ghosts were written to) and its ghosts byte-identical (07b7a1800948). The snappy body: 15 of 17 identical, with order 72's
  routes 15 of 17. **Changed: Bygdøy and Gamlebyen**, in both sets: the sloppy player lets the shield's key (down) up late, by up to k
  steps, so a jump it presses coming out of a raised shield now leaves the shield and is made in that step, where before it was held
  off (`JUMP_KEPT`). What changed in them:

  | Set, level | Runs differing | Cleared | Lives lost | Hurts | Median time of a clear |
  |---|---|---|---|---|---|
  | snappy, Bygdøy | 6 of 120 | 120, 120 | 5, 5 | 91 to 94 | 84.83 to 84.93 s |
  | snappy, Gamlebyen | 100 of 120 | 120, 120 | 9, 9 | 138 to 126 | 103.88 to 103.64 s |
  | own routes, Bygdøy | 6 of 120 | 120, 120 | 5, 5 | 91 to 94 | 84.83 to 84.93 s |
  | own routes, Gamlebyen | 100 of 120 | 120, 120 | 3, 3 | 95 to 90 | 103.19 to 103.08 s |

  The new sets are `~/.cache/claude-scratch-larshansen/o92/sloppy/b92-snappy` and `b92-snappyr`.
- **The front page**: 28 of 28 pictures byte-identical (from the root build, served on 5186). `apps/landing` untouched.
- **The maze**: runs and ghosts as above; its own app's typecheck clean.
- **`hear.ts --check`**: exit 0, nothing at -1 dBFS or over (the loudest, the encore's tune with its effects over the lake, -1.6 dB).
- **for-lars**: `links.ts --form` 163 addresses, 0 faults; the order's 11 new addresses (60 to 70) opened against the build: 11 of 11
  came up as named.
- **The suites** (the same hour, one after another): origin/main 905 pass 0 fail in 294.2 s; the branch 928 pass 0 fail in 292.7 s
  (1.5 s less); the branch with `REACH=classic` 928 pass 0 fail in 296.6 s. The kit 219 pass 0 fail (and with `REACH=classic`), the
  maze 269 pass 0 fail, the front page 18 pass 0 fail, the QR page 23 pass 0 fail.
- **tsc** `--noEmit -p` from the root for each app and package (viking, landing, iron-maze, qr, portfolio, pixelkit, maze): 0 lines
  each. (The root has no project of its own: `tsc` there prints its help.)
- **`bun run build`** from the root: exit 0.
- **Order 51's walk** (every level every 22 columns, by day and under its own sky, the iPhone upright, stepped), the final build against
  order 91's walk (origin/main's drawing, its code unchanged since): **380 of 380 pictures byte-identical**. A stepped picture is the
  newest step, unled, as before; nothing else drawn changed.
- **Frame time on the Pi** (`?debug&perf`, order 86's 85 places on the iPhone upright, origin/main's build and the final one in turn
  twice, 12:46 to 12:57, nothing else running): the average over the 85, before 26.34 and 25.14 ms, after 26.09 and 26.14; the two
  runs' mean 25.74 before, 26.11 after (+1.5 %, within the Pi's spread between runs: 1.2 ms between the two before-runs), the median of
  the 85 differences +0.30 ms. The ten heaviest (Nordmarka's five, Langkaia's start, Østensjøvannet's three, Nabolaget's middle) 46.91
  before, 47.15 after (+0.5 %). The same rectangles, colours and copies a frame at all 85. `work/perf-*-iphone.tsv`.

## 5. Sizes

The first script **59,376 bytes** (GNU gzip; the root build's, with the pad read before the arrival), from 59,015: +361 (the order's
line 59,400). The chunks below were compared on the build before that change (59,379), where the measures of sections 2 and 3 were
taken; the change moves one call and nothing else measured. What went in it: the arrival's cut and its
flourish, the flight's cut and the card's tap rule, the door's pace and fetch at the press, the fade out of the dark, the press mark
(`tookAt`) and the calls to feel's and light's files. What went elsewhere: the drawing rule (feel's file, 97,997 to 98,230 bytes, +233),
the press clock (light's, 4,472 to 5,040, +568), the switches' reading (debug's, +32), the shield's stance (the shield's file, +49).
Every other chunk within 7 bytes (their hashed names).

## 6. Pictures

`~/.cache/claude-scratch-larshansen/o92/shots/` (an iPhone upright, 390 x 844 CSS px; the sheets are crops of them side by side):
- `sheet-shield-zoom.png`: the shield up with down held; a jump pressed, 2 and 8 frames on (he goes, the shield gone); the classic body
  and `&leave=0` 8 frames on (still behind the shield).
- `sheet-arrive-zoom.png`: the arrival left alone at step 26 (the cap still on); right pressed at step 21, at 26 and 34 (helmet and cape
  on, walking, dust); `&arrive=0` at 26.
- `sheet-flight.png`: Langkaia's rune 14 steps into its flight; a jump at step 15, 2 steps on (the card); `&flight=0`, the same press.
- `sheet-door.png`: the T-bane door at Akershus, stepped 3 to 46 steps from the press of up, before over after (after: dark at 26; the
  map from 34). `sheet-door-control.png`: the map at the first step of control, before (930 ms) and after (619 ms: still coming up out
  of the dark, his keys his).
- `sheet-ran.png`: How it ran's new lines, English and Norwegian (30 key presses fed in real time to a page driven by a timer, so the
  numbers there are the tool's, not a phone's).

## 7. Found, doubts, departures

- Found and fixed: a game pad's buttons could not cut the arrival (`stepOnce` in `main.ts` polled the pad after the arrival's step).
- Up pressed during the arrival, standing at the door he came out of, takes him in again (back to the front page), as it would a step
  after the arrival; before, the press was lost. Named in the table and the ADR; a doubt for a person.
- The arrival's glint was dropped for the first script's sake; the flourish is the helmet's landing sound and dust.
- The fade out of the dark after a door is 16 steps, the mound's (`DOOR_FADE_IN`); the order asked for the walk to be cut, and the
  place now comes up under his keys, so part of the old wait is seen as light coming up rather than dark.
- The lead draws him up to 0.83 of a step past the newest step for a frame (bounded by walls and ground). Not seen on a 120 Hz screen.
- Press to draw counts to the start of the frame (the animation frame's time), not to light; a touch on the pad counts the pad's own
  pointerdown, not a touch on the game; a game pad's time is the pad's own last change (`Gamepad.timestamp`), read at the step that
  took the press: right for a button pressed alone, later than the press when a stick moved after it.


## 8. Undo, a line each

- The cancel table: the section in `docs/DESIGN.md` and `src/game/locks.test.ts` (nothing in the game reads them).
- The shield's stance: `leave` and `swing` out of `SNAPPY` (`packages/pixelkit/src/snappy.ts`); `?debug&leave=0&swing=0` to feel it.
- The arrival's cut: `ON.arrive` false (`src/game/locks.ts`); `&arrive=0`.
- The flight's cut: `ON.flight` false; `&flight=0`. The card's tap waiting: `cardTap`'s age test (`src/game/card.ts`).
- The door: `ON.door` false (the kit's 44-step walk, no fade out of the dark); `&door=0`. The fetch at the press: the two lines in
  `tryEnter` (`main.ts`).
- The newest state drawn: `ON.lead` false (the blend alone); `&lead=0`.
- Press to draw: the `lit?.drew(now!)` line in `main.ts`'s draw (the lines then never appear).
- The pad read before the arrival: swap `input.pollPad()` and `stepArrival()` back in `stepOnce`.
