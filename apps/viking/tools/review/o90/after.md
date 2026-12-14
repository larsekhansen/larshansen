# Order 90: light on the phone, after

Written as the order went (`orders/90-light-on-the-phone.md`; ADR 0072). Before: `before.md`. Proposed scores: `aspects.md`. Scratch
(pictures, frame times, scripts): `~/.cache/claude-scratch-larshansen/o90/`. The final code is the branch `light` at its last code
commit; every number below is of that code's build unless it says otherwise.

## 1. What was done

| Item | Done | Where |
|---|---|---|
| The record and `?perf` (G51, #206, #214) | done | `game/record.ts`, `render/light.ts`; the kit's loop hands the draw the raw gap |
| "How it ran" on the pause's card | done | `render/light.ts` (`WORDS`, the panel), `styles.css`; `frame.test.ts` holds its buttons |
| Idle rest (G53) | done | the kit's `createLoop` (`rest`, `wake`), `game/rest.ts`, `woken()` in `main.ts` |
| Screen Wake Lock | done | `createAwake` in `render/light.ts` |
| Bytes back (#199's half) | done: 494 bytes | `vite.config.ts` (`modulePreload: false`), `game/careful.ts` (the walk to a click) |
| Cheaper frames (#248) | partly: the same pixels, 0.6 to 1.7 ms off the averages upright; order 80's 39 ms not reached | `alive/depth.ts`, the kit's `paint.ts`, `levels/holmenkollen.ts`, `levels/gamlebyen.ts` |
| The quality ladder (G52) | done | `game/ladder.ts`; `layers` in `render/light.ts`; `airIn` in `render/feel.ts`; the kit's `soft` and `beginLayers(…, keep)` |
| The guard (#199) | done | `broken` in `render/light.ts`; `fell` and two listeners in `main.ts` |

## 2. Frame time on the Pi

`?debug&perf` (the frame drawn fifty times, the software renderer, headless Firefox) at order 86's 85 places, origin/main's build
(`before-dist`, 02:43 to 02:50) and the final build (`after-dist`, 03:55 to 04:04), in turn on a quiet machine:

| View | Before: average, 95th | After: average, 95th | Median of the 85 differences |
|---|---|---|---|
| 390 x 844 at 1 (order 80's measure; its average was 39.0) | 44.1, 74.4 | 42.4, 72.6 | -0.9 |
| iPhone upright (390 x 844 at 3) | 26.3, 41.7 | 25.7, 41.1 | -0.5 |
| iPhone on its side (844 x 390 at 3) | 25.5, 45.0 | 26.2, 46.6 | +0.9 |

Where the cheaper frames act (the five places of each level, after less before): Holmenkollen 5.3 to 6.4 ms less at 390 x 844, 3.2 to
4.3 upright, 3.0 to 4.8 on its side (its slope drew 1,600 rectangles a frame, most off the screen; now only those on it); Gamle Oslo
0.3 to 3.7 less upright (its last longship's colours mixed once, its columns only on the screen); Korketrekkeren and Østensjøvannet at
390 x 844 1.2 to 13.6 less (their planes' strips one copy each from a texture tiled once: 16 to 39 fewer copies of a canvas a frame).
Nordmarka by night is still the heaviest place at every size (42 to 116 ms): its dark (`drawDark`) and the kit's backdrop columns,
which no change here touches.

On its side the whole run stood 0.9 ms higher (the median of all 85, the places no change touches among them); Korketrekkeren and
Østensjøvannet rose 0.9 to 4.0 there with fewer copies than before. An earlier run of an earlier build (`work/perf-first-*.tsv`, its
first places disturbed by a typecheck) had them lower. I read it as the Pi's spread between two runs, not a cost, but it is not proved:
the one way to know is the phone's own "How it ran" before and after.

The target, order 80's 39 ms average upright at 390 x 844: 42.4, 3.4 ms short.

## 3. The idle screens

The kit's own loop on a pretended 60 Hz screen, ten seconds on each screen, frames drawn a second in the last five, and the steps the
game took in fifteen (`o90/bin/idlefps.test.ts`; the page's own `createRest` and `LOW`, `BEAT`, `SETTLE`):

| Screen | Before | After | Steps in 15 s, before / after |
|---|---|---|---|
| The map at rest (he and the camera still) | 60 | 15 | 898 / 898 |
| A card over a level (its end, Game over, a file that did not come) | 60 | 15 | 898 / 897 |
| The pause and the broken card | 60 | 1 | (none stepped behind them, as before) |
| A level being played, the mound | 60 | 60 | 898 / 898 |

A first try at a fifteenth of a second drew 12 a second and lost 54 steps in 15 s (lessons, order 90). On the Pi, a frame of the map
costs what a level's does (20 to 45 ms in the table above): at rest the map now draws a quarter of the frames.

## 4. The ladder's rungs

Each rung held by `?quality=N` at three places, the frame fifty times, the final build (`work/rungs-*.tsv`); ms a frame, and what the
picture lost (pixels changed from the rung above, of the picture's 329,160: the iPhone's view as the pictures are taken, 390 x 844):

| Rung (drops) | Nordmarka x 122, iPhone / 390 x 844 | Holmenkollen x 80 | Gamle Oslo x 319 by night | Pixels changed (N / H / G) |
|---|---|---|---|---|
| 4, everything | 74.3 / 105.0 | 24.3 / 41.6 | 26.9 / 45.7 | |
| 3, the air | 70.2 / 99.9 | 23.6 / 39.5 | 26.3 / 44.8 | 2,693 / 0 / 2,954 |
| 2, the far layers' own motion (kept) | 65.5 / 87.9 | 15.0 / 25.6 | 18.2 / 30.8 | 0 / 0 / 0 (a still frame) |
| 1, soft light | 65.7 / 88.2 | 14.8 / 23.4 | 20.0 / 27.5 | 0 / 0 / 175,478 |
| 0, two depth canvases | 64.9 / 85.9 | 13.7 / 21.6 | 15.7 / 24.0 | 56,032 / 61,736 / 66,262 |

- **Rung 3** saves 4 to 5 ms where the air is thick (Nordmarka's mist), under 1 ms elsewhere; under 1 % of the picture, by a shade or
  two (the median change 1 of 255), the motes and the mist.
- **Rung 2**'s saving is the best case here: fifty frames of one still picture, so every far layer is kept after the first. In play,
  a far layer is drawn again when its own place on the screen moves a pixel (a far layer at 0.12 of the camera's speed: every eighth
  pixel he runs), when he rises or falls, and every fifteenth frame. Its picture is the same at the moment it begins; after that the far
  layers' clouds, water and smoke stand still.
- **Rung 1** is the one to look at, and the one I doubt: at Gamle Oslo by night it takes the low moon's warm glow off the sky and the
  water (soft lights): 53 % of the picture, by a median 38 of 255, the night's mood gone flat (`gamlebyen-night-q2` against `-q1`). It
  saves 3.3 ms there at 390 x 844; on the iPhone's view one run gave 0.9 ms, the other 1.8 ms more (the Pi's spread). Where there is no
  soft light (Nordmarka, Holmenkollen by day) it changes and saves nothing. A rung that kept the large glows and dropped only the
  lamps' pools would cost less of the look; it is the lead's call.
- **Rung 0** hides the mid-ground and the near band: 17 to 20 % of the picture (at Holmenkollen the near trees and snow, a median 79 of
  255; at Nordmarka a shade, 4), 1 to 4 ms here; on a phone it also spares the compositor two canvases, which this renderer does not
  measure. Nothing the role code needs is on those canvases: him, the enemies, the hazards, the words and the HUD are not.
- Pictures: `shots/rungs/<place>-q<N>.png`, the iPhone's view.

## 5. Bytes

- **The first script**: 59,079 to **58,585** bytes gzipped (GNU gzip of `dist/assets/index-*.js`, the root build): 494 back (58,583
  to 58,585 across the last three builds, as the other files' hashed names in it change).
- **What moved or went**: Vite's preloading (`modulePreload: false`): its polyfill (540 gzipped alone) and the import lists it handed
  its helper with each lazily loaded file; the kit's walk to a click (`walkto.ts`, and `followGoal` as `follow`) into the `careful` file;
  the guard's judgement and the rungs' drawing into the new `light` file. Each module gzipped alone (`work/mod-*.txt`, origin/main
  against the final code): the polyfill -540, `walkto.ts` -482; the kit's `scene.ts` +229 (the loop's rest and raw gap), `main.ts` +655
  (the light file's hooks, the wakes and the guard's listeners, less the import lists), the kit's `paint.ts` +117 (soft light, pool
  colours), Vite's import helper +94 (it stays, without preloading), `view.ts` +22 (the rung).
- **What it costs the first scene**: nothing it waits for. `feel`, which the first scene waits for, imports the score, which the page
  asks for as it starts. A level opened later fetches its shared pieces (`dark`, `kept`, `looks`, …) a round trip after its own file;
  the levels are fetched ahead from the map, so this is felt only on an address straight into a level. A click before the `careful`
  file has come (it is fetched at the page's first idle moment) walks once it comes.
- **The other files**: `light` 4,471 bytes gzipped, new; `careful` 589 to 903; `feel` 93,985 to 94,090. All the scripts together,
  1,111,871 to 1,119,192 bytes before gzip.

## 6. Measures

- **Order 51's walk at full quality** (every level every 22 columns, by day and under its own sky, the iPhone's view; `walk/`): 380 of
  380 frames byte-identical with origin/main's. The first walk of the final build found six apart (Holmenkollen 154, 176 and 198 under
  both skies: a row of a few dozen pixels where the far hills meet the far water): the water, joined into one rectangle, had been drawn
  under the hills, whose rounded foot reaches a row into it, and the water had covered it. Drawn after the hills, those 22 Holmenkollen
  frames were taken again: all byte-identical. The other 358 are of the build before that change, which touches only Holmenkollen's
  far city (lessons, order 90).
- **The heaviest places at full quality** (Nordmarka at two places, Holmenkollen, Gamle Oslo, Korketrekkeren, the encore; upright at
  390 x 844 and on the iPhone's side; `shots/heavy-*`): all eleven byte-identical with origin/main's.
- **The frame times** in part 2 are of the build before the far city's order was put back: the same fills in the same number, two loops
  over the columns where there was one.

- **The run files**, the sloppy player on seeds 201 to 260 at ±2 and ±4, every level and the encore, on the final code: the classic
  body all seventeen byte-identical with order 89's (order 70's); the snappy body on the classic routes all seventeen as order 89's
  (order 71's reference as order 89 left it); the snappy body on its own routes all seventeen as order 89's (order 72's).
- **The maze** (`packages/maze/tools/runs.ts`): its 18 runs line for line as origin/main's (the one line apart names the file the
  ghosts went to); its seven ghosts byte-identical; origin/main's ghosts replayed on the branch, all seven in the finish.
- **The front page**: 28 of 28 pictures byte-identical (`frontgate.sh`, its build from this branch on 5186).
- **`hear.ts --check`**: none at -1 dBFS or over (the loudest the encore's tune with its effects, -1.6 dB), as before.
- **`links.ts`**: `--form` 146 addresses, 0 faults; the five new addresses in `for-lars.md` (49 to 53) came up as named against the
  final build (`o90/links/`).
- **The suites**: viking 892 pass, 0 fail (290.6 s; origin/main's 862 in 288.2 s the same hour, +2.4 s); with `REACH=classic` 892 pass,
  0 fail (306.1 s); the kit 218 pass, 0 fail; the maze 269 pass, 0 fail; the front page 18 pass, 0 fail.
- **tsc**: clean inside each of the seven (`apps/viking`, `apps/landing`, `apps/iron-maze`, `apps/portfolio`, `apps/qr`,
  `packages/pixelkit`, `packages/maze`) and from the root. **`bun run build`** from the root: clean; the first script 58,585 bytes
  gzipped.
- **Nothing sent**: neither the light file's source (`render/light.ts`, `game/record.ts`, `ladder.ts`, `rest.ts`) nor its built chunk
  names `fetch`, `XMLHttpRequest`, `sendBeacon`, a socket, an event source, storage or cookies; the copied text holds the browser's own
  line, the screen and the frame times, nothing of the player's. The copy goes to the clipboard only when the player presses Copy.

## 7. Pictures

`~/.cache/claude-scratch-larshansen/o90/shots/`:
- `extras-en/`, `extras-nb/`, `extras-side/`: the pause's card with its fifth button (`pause-five`), "How it ran" open after 120 live
  frames (`card-ran`), the `?perf` readout (`readout-*`), in English, Norwegian, and on the iPhone's side; `extras-en/guard-*`: the broken
  card on a running page after an error in a timer, a promise nobody waited on, and a file that broke as it ran.
- `rungs/`: each rung at Nordmarka, Holmenkollen and Gamle Oslo by night.
- `heavy-{main,branch}-{390x844,side}/`: the heaviest places at full quality, before and after.
- `../walk/{main,branch}/{day,own}/`: order 51's walk, before and after; `../walk/branch-h/`: Holmenkollen's 22 again after the far
  water's order was put back.
- `final-en/`, `final-nb/`, `final-side/`: the card, the pause and the readout from the final build (the time in UTC; on its side the
  shorter well, Copy and Back in view).
- `../links/`: the five new addresses of `for-lars.md` as they came up.

## 8. Doubts, departures, and found but not fixed

- **No phone has run any of it.** Every frame time here is the Pi's software renderer; rest and wake lock are proved on a pretended
  screen and a stub. Lars's card from a phone is the first real number.
- **Rung 1** changes Gamle Oslo by night more than "soft light" suggests (part 4); the lead may want the large glows kept.
- **The rungs are numbered down from 4** (4 everything, 0 the fewest canvases), so `?quality=4` is the game as drawn; the order listed
  them 1 to 4 from the first dropped.
- **A click before the `careful` file has come** walks once it comes (it is fetched at the page's first idle moment; how long
  that is on a slow line is not measured); keys and the pad are untouched.
- **`?perf` in `for-lars.md` is `?debug&told&perf#kart`**: the links checker reads only the addresses it knows how to open, and
  `?debug&told` skips the opening card so the readout is seen at once. `?perf` alone works on the live page.
- **Under the stepped harness** (`?debug&steps=N&perf`) the old measuring banner and the new readout both stand at the top
  (`final-side/readout-langkaia.png`); a running page shows the readout alone.
- **Order 80's 39 ms is not reached** (42.4 at 390 x 844): Nordmarka by night (`drawDark`, the kit's backdrop `column`) is the cost
  left, and no rung lowers it much (74 to 65 ms on the iPhone's view at rung 0).
- **Found, not fixed**: `mix()` called inside loops over columns (it parses two hex colours each call), in many levels' far layers;
  the commonest cost left after the ones taken here (`HANDOVER.md`, order 90).
