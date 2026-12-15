# Order 98: after

The branch `room`, from origin/main `c2ae5f5`, the order in `c5c1328`; item 2 in `5e55da7`, item 1 in `cfb6d39`, item 3 in `b537bdd`,
item 4 in `58b63d5`, the docs in `e0d5c2f`. Builds: origin/main's (`~/.cache/claude-scratch-larshansen/o98/before-dist`), item 1 alone
on origin/main (`o98/item1`, `git diff 5e55da7 cfb6d39` applied to an archive of `c2ae5f5`; `o98/item1-dist`) and the branch's
(`o98/after-dist`), each vite under Node as `bun run build` runs it; sizes by GNU gzip. Scratch tools in `o98/bin/`. Pictures under
`~/.cache/claude-scratch-larshansen/o98/shots/`.

## 1. Each item

| Item | | |
|---|---|---|
| 2, the raft (#341) | done | A dash that ends with his feet up to 2 px inside moving ground ends on its top, both bodies (`settle`, `SETTLE`) |
| 1, room (#342, #154) | done | 59,689 to 58,341 bytes (58,175 for item 1 alone); order 42's two named things moved, and three more |
| 3, the pause card's switch (#342) | done | `#finish-walk` after the sound, on the pause's card on a touch screen; both languages, both ways up |
| 4, the loose ends (#343) | done | (1) the kit's opt-in `forgetPad`; (2) every word naming a control by the device; (3) a test, which found the Walk control over the boards on its side: moved beside Feel |

## 2. Item 1: the first script

**59,689 to 58,341 bytes gzipped** (`index-*.js`; the order's ceiling 58,500; ADR 0011's build budget of 60 kB stands). Item 1 alone on
origin/main: **58,175** (1,514 less). Each step measured as it went in, on the tree as it then stood:

| Step | First script | Change |
|---|---|---|
| origin/main `c2ae5f5` | 59,689 | |
| the raft's fix (item 2) | 59,751 | +62 |
| Vite's preload helper given as the plain import (`plainImports` in `vite.config.ts`) | 59,198 | -553 |
| the maze's glue into `mound.ts` | 58,616 | -582 |
| the bosses' bubbles' top into feel's file (`besideBoss` takes the play) | 58,547 | -69 |
| items 3 and 4 as first written (the kit's opt-in, `fingers`) | 58,668 | +121 |
| `game/hand.ts` named as feel's in `vite.config.ts` | 58,547 | -121 |
| a troll's and a boss's sounds and words (`bossHeard`) and a cannon's dotted arc (`cannonDots`) into feel's file | 58,339 | -208 |
| item 4's side layout, final | 58,341 | +2 |

**What moved, and where**:

- **Vite's preload helper** (`\0vite/preload-helper.js`, 2,446 bytes, 1,016 gzipped alone, 702 of the whole's share): Vite wraps every
  `import()` in it even with `modulePreload: false`. In origin/main's build every list it is given is `[]` or names
  `assets/index-*.css`, the page's only stylesheet, linked in `index.html` and loaded before the script; with `modulePreload: false` it
  fetches nothing for JavaScript. So all it did was wait a microtask and, on a failed import, fire `vite:preloadError` (nothing listens:
  `grep preloadError` in `src` and the packages finds nothing) and pass the failure on. It is given as `(f) => f()` (a plugin's `load`
  for that id, build only). Every lazy file still comes by the same `import()`, at the same moment.
- **The maze's glue** (`mound.ts`, a chunk of its own, `mound-*.js`, 1,112 bytes): the mound's bar's elements (found when the mound
  first opens, not at load), its buttons' listeners, its words, the help line it borrows and gives back, the bar filled each frame, the
  body's classes, the maze made with its `?debug` aids. Fetched by `mazeFiles` in the same `Promise.all` as the maze's scene, words and
  rules, which the mound already waited for as he walks in (order 92); `main.ts` keeps `enterMaze`, `leaveMaze` and `leaveMazeNow`
  (whose words `wayout.test.ts` reads) and calls `open`, `hud` and `close`.
- **The bosses' bubbles' top**: where a troll's or a boss's top is (`trollRules.box`, `boss.rules.top`), which the page worked out each
  frame of a fight before handing the rest to feel's `besideBoss`; `besideBoss` takes the play now.
- **`game/hand.ts`** (694 bytes, 386 gzipped alone): imported by feel's file alone, written to come with it (its header says so), but
  `vite.config.ts` names feel's modules one by one and an unnamed module lands in the first script. Named.
- **`bossHeard` and `cannonDots`** (feel's file): a troll's and a boss's sounds (the two tables) and words (`bossWords`, said and put
  over it), called from `react` at the same place among the page's other sounds, so the order of sounds in a step is unchanged; and the
  dotted first second of a cannon's arc while he sits in it. Only levels after Langkaia have a troll, a boss or a cannon (`grep` in
  `levels/langkaia.ts` and `kart.ts`: `cannons: []`, no troll or boss), and every such level's chunk imports feel's (in the build, each
  level chunk but Langkaia's and the map's, which are the first script's, has `from "./feel-*.js"`): the level does not open without
  it, so `feel` is there whenever they are.

What grew: feel's file 104,138 to 104,628 (+490), the pad's 5,889 to 6,026 (the pause card's switch, the side's layout), the stylesheet
6,267 to 6,293. What a page fetches before its first frame: with a mouse (the first script, the map's look, feel's file, the stylesheet)
179,878 to 179,045 bytes; on a touch screen with the pad's file 185,767 to 185,071.

**Nothing a player sees changed** (item 1 alone): order 51's walk on item 1 alone (`cfb6d39` built over origin/main) against origin/main's build: 380 of 380 pictures byte-identical. The branch's whole walk against origin/main's: 380 of 380 byte-identical as well (`o98/bin/walkcmp.sh`).

**No frame waits on a moved file where it did not before**: the requests before the first frame (`o98/work/requests-*.txt`) are 8 with a mouse and 9 on touch, on the map and on Langkaia, before and after; on the maze 13 to 14 with a mouse and 14 to 15 on touch, the one more being the `mound` chunk, fetched with the maze's own files (`mazeFiles`), not after them. The moved code is only ever run where the file it went to
is already there: the mound's glue after `mazeFiles` resolves (as the maze's own code was); `besideBoss`, `bossHeard`, `cannonDots` and
the hand where `feel` is set (the hand was feel's already: `main.ts` reads it through `feel`).

Left, with why: a click's walk (`walkto.ts`); the swatches part of which the first script draws with; `game/wayout.ts`'s way out (186
bytes gzipped alone; one module with the way in, which the page needs at once; `wayout.test.ts` reads both in `main.ts`).

## 3. Item 2: the raft

**The fault**: the kit lands him on a carrier only from above it (`landOnCarrier` in `packages/pixelkit/src/physics.ts`: his feet at
or over its top as it stood or stands). A dash is level flight (`dashStep`: no gravity, rides nothing). On Langkaia's rafts, which bob
a whole pixel at a time (`Math.round(rise * sin)`), one that rose under him while he dashed left his feet 1 or 2 px inside its top when
the dash ended, and from inside nothing landed him: he fell through into the water. Both bodies, a fifth to two fifths of the phases
(`before.md` §2).

**The fix** (`game/play.ts`): at a dash's end, both bodies, after a kept jump has had its say, if he is not on the ground, a carrier
under him whose top his feet have gone into by more than 0.01 and up to `SETTLE` (2 px) puts him on its top (`settle`). He is not set
on the ground there: the next step lands him, with the landing as over still ground. Deeper than 2 px is a raft's side, not its top.

**Held** (`rules.test.ts`, "order 98 (#341)"): a test raft bobbing (rise 3, period 120), a test raft drifting and bobbing, Langkaia's
first sauna raft and its drifting raft, both bodies, a dash started at every step of the period: he stands within 1 to 3 steps every
time and his feet end on the top (shown to fail with `SETTLE` at 0: "classic, a raft bobbing, wait 26"). And only up to `SETTLE`: a dash
off the floor into a still carrier 1, 2 and 3 px over his feet ends on it for 1 and 2, not 3. Every moving thing on Langkaia, both
bodies, swept by `o98/bin/raft.ts` (`o98/work/raft-after.txt`): none falls, where before 32 to 120 of each one's phases did.

The classic body's jump kept through a dash that ends on a bobbing raft now comes the step after it (order 97's `presses.ts`: still
ground 1, a raft going across 2, a bobbing raft 2; before "never"); the snappy body's 1, 1, 1 as before (order 97's `deck`).

**The run files**: all 51 byte-identical with order 97's: classic 17 of 17, snappy 17 of 17, snappy's own routes 17 of 17 (`o98/work/runfiles.txt`). No run of record ends a dash a pixel inside a bobbing raft, so the fix changed no route. The maze's runs differ from order 97's only in the printed path (4 lines, as every round); its ghosts are identical (md5 07b7a1800948).

## 4. Measures

Run by the chain `o98/bin/chain98.sh` (14:12 to 17:04 on 15 December); the measures from 15:36 on ran after the builder handed back,
and the lead read them.

| Measure | Result |
|---|---|
| The viking suite (`timing/times.txt`) | branch 974 pass, 0 fail, 316.8 s; origin/main 969 pass, 0 fail, 315.2 s (+1.6 s) |
| The viking suite, `REACH=classic` | 974 pass, 0 fail, 329.3 s |
| pixelkit, maze, iron-maze, the other packages | 226, 269, 18 and 23 pass, 0 fail; pixelkit with `REACH=classic` 226 pass, 0 fail |
| tsc | clean in apps/viking, apps/landing, apps/iron-maze, apps/qr, apps/portfolio, packages/pixelkit and packages/maze (the root has no tsconfig: its 144 lines are tsc's usage text) |
| `bun run build` from the root | exit 0; first script 58,341 bytes gzipped (`index-6sHSU_LS.js`) |
| The front page | 28 of 28 byte-identical; `apps/landing` untouched |
| `hear.ts --check` | exit 0, nothing at -1 dBFS or over |
| `links.ts`, the whole list in one run | 214 of 214 came up as named, exit 0 (1,856 s) |
| Run files | 51 of 51 byte-identical; the maze's ghosts identical |
| Order 51's walk | 380 of 380 byte-identical (item 1 alone, and the whole branch) |
| Frame time, iPhone upright | mean 39.05 to 39.41 ms (+0.9 %); the ten heaviest places 47.71 to 48.26 (+1.1 %); the same draw calls at 15 of 15 places |
| Frame time, iPhone on its side | mean 36.95 to 37.15 ms (+0.5 %); the ten heaviest 45.78 to 45.92 (+0.3 %); 15 of 15 the same |
| The frame walk with the pad mirrored (`MIRROR=1`) | 28 pass, 6 fail: Slottet, Stortinget and Gamlebyen, both bodies, the view lifted over half the screen at 667 x 375 and 844 x 390 with a notch. origin/main fails the same 6 (the lead ran it in a worktree: 28 pass, 6 fail, with more lines: jolts at 844 x 390 and 932 x 430 too), so order 97 left it and order 98 did not make it worse. Never run before this round (order 97's after.md, "Not run") |

## 5. Pictures

Under `~/.cache/claude-scratch-larshansen/o98/shots/`. The first five to look at:

1. `item3/up-nb/paused.png`: the pause card upright in Norwegian, six buttons in a column, "Gå: venstre tommel" after the sound.
2. `item3/side-nb/paused-notch.png`: the same on its side with a pretended notch, a row of five and "Slik gikk det" under it.
3. `item3/side-en/map-side-notch.png`: the map on its side, every station on line 1 timed, a notch: Walk beside Feel, in one row.
4. `side-controls/iphone-side/notch500.png`: the same place before the move: Walk under Feel, over Akerselva's rune tile (and in the
   page's live camera, which a stepped picture does not show, over the stations' boards: §1, item 4).
5. `item3/side-nb/map-side-arrive.png`: arriving on the map on its side in Norwegian with a notch: for its first three seconds the
   place's name ("T-banen", the plate that fades) meets the Walk control's left edge.

Also: `item3/{up,side}-{en,nb}/` (the map and the pause card, upright and on its side, with and without a notch), `side-controls/`
(the map on its side before the move, by the mound's dip, and walking), the walks (`o98/walk/{before,item1,after}/{day,own}/`).

## 6. For Lars

- Whether a dash onto a bobbing raft that ends a pixel inside it and is put on top reads as landing or as a snap up (`for-lars.md`, 98).
- Whether six buttons upright on the pause card is too long a column, and whether "Walk: left thumb" belongs there or lower.
- On its side, whether Walk beside Feel is the right corner, and whether meeting the place's name for three seconds on arrival (picture
  5) is acceptable.
- Whether a gamepad held through switching windows now behaves (no pad here).

## 7. Undo

- The raft: the `settle` call out of the dash's end in `play.ts` (and `SETTLE` out of the cancel table and `locks.test.ts`).
- Vite's helper: `plainImports()` out of `plugins` in `vite.config.ts`.
- The maze's glue: `cfb6d39`'s `main.ts` and `mound.ts` reverted (`git revert` of the part), the `mound` rule out of `vite.config.ts`.
- The bosses' top, sounds, words and the cannon's arc: `besideBoss`, `bossHeard`, `cannonDots` back into `main.ts` (`cfb6d39`).
- The hand: `game\/hand` out of feel's rule in `vite.config.ts`.
- The pause card's switch: `#finish-walk` out of `index.html`, its rule out of `styles.css`, the list back to `#walk` in `createPad`.
- The pad's blur: `{ forgetPad: true }` out of `main.ts` (the kit's option is unused then).
- The words: `fingers()` back to `touch` in `main.ts`.
- The side's controls: the `body.touch .walk` rule in the side's media out of `styles.css`, `feelWide` out of `createPad`.
- The tests: `rules.test.ts` and `kart.test.ts`'s order 98 blocks; `frame.test.ts`'s pause bar back to the map's (it then fails with
  the switch at 360 x 640 with a notch); `hear.test.ts` back to `main.ts` alone; `gamepad.test.ts`'s new test.

## 8. Departures, doubts, found and not fixed

- Items 1, 3 and 4 were committed from one tested tree, staged per item; the commits between were not suite-tested alone (item 1
  alone was built and walked).
- `frame.test.ts` holds the pause card under the play bar, not the map's full bar (the full bar is never over a pause); with the map's,
  the sixth button failed at 360 x 640 with a notch.
- Item 4.3 changed the layout (Walk beside Feel on its side), not only added a test: the test found Walk over the boards.
- The words that follow the device reach further than the order named: the finish card's ski-pole line, the shield's lesson and the
  bench's hint.
- `tools/hear.test.ts` reads `bossHeard` from `feel.ts` now; `tools/hear.ts`'s descriptions follow.
- The builder handed back before the measures from 15:36 on had run; the lead read them (§4).
- Found, not fixed: at 667 x 375 down in Jernhaugen's dip the camera goes down and the boards reach Feel and Walk (Feel has stood there
  since order 71); `kart.test.ts` prints it, does not hold it.
- Found, not fixed: a stepped page's camera runs before the pad is shown (`still()` in `main.ts`), so stepped touch pictures never show
  the pad's room; the pictures suggest `plated` does not avoid the DOM controls.
- Found, not fixed: `wayout.ts`'s way out is still in the first script (186 bytes).
- Found, not fixed (the lead): the frame walk with the pad mirrored fails at Slottet, Stortinget and Gamlebyen on a phone on its side
  with a notch (the view lifted over half the screen), on origin/main as on the branch: order 97's mirrored layout was never walked.

## 9. Branch and commits

`room`, from origin/main `c2ae5f5`:

- `c5c1328` the order
- `5e55da7` item 2, the raft
- `cfb6d39` item 1, room
- `b537bdd` item 3, the pause card's switch
- `58b63d5` item 4, the loose ends
- `e0d5c2f` docs: ADR 0080 with its README row, ADR 0035 and 0079 amended, the handover, for-lars, lessons, roadmap, start-here,
  before.md and aspects.md
- this after.md, committed by the lead with the measures filled in
