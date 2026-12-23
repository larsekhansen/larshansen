# Order 123: the next sweep, after

The implementer's hand-back for `orders/123-the-next-sweep.md`, on `sweep` (from origin/main 684ebc4). Item 1's check is `before.md`;
scores are `aspects.md`. Scratch: `~/.cache/claude-scratch-larshansen/o123/`.

## 1. Each item

Order chosen for group 2: what a player sees or feels first (#363.2 on every desktop screen's letters, #384.7, #395.3, #395.2), then
tools, tests and docs, oldest issue first (#276.2, #309.6, #314.3, #318.5, #318.7, #318.9, #338.2, #357.1, #357.5, #367.5, #384.6,
#395.4, #395.5, #412.2, #412.3, #418.5, #424.4), #323.2 last. Stopped taking items at about half the context, as the order says.

| Item | State | What changed, and how it is held |
|---|---|---|
| #406.1 a pad on the broken step's card | **Done, fully** | `cardUp` marks the card `broken` (`main.ts`); `alive/padpause.ts` reads it by frames as it reads the pause card (`stuck`, `broke`, the watcher): the cross or the stick moves, A presses, whatever was held as it came must be let go first; Start and B do nothing there (no resume, no back). Test: `padpause.test.ts`, "the broken step's card". The first script +4 bytes (the app's own build). |
| #144.1 a card's bar upright under 390 px | **Doubt settled, not mended** | Measured with `tools/words.ts --what=bars` on the branch's build: over a level's card the bar is **204.3 px at 360 x 640** (198.3 with sixteen runes) and 140.3 at 390 x 844 (134.3), exactly order 85's numbers. The triage's 183 was the bar model's branch for the map under the way in's story (`barmodel.ts:439-443`), not a level's card. Still 32 % of a 640 screen. The mend (the map's arrangement beside the name, `styles.css:1274-1300`, for a level's card too, its reason gone since order 85) needs the bar model's branch and the frame walk's cards to follow: a proposal, small to medium (§8). |
| #352.2 the plough's hit cough | **Done, fully** | The cough as it staggers and as it is beaten in the catching exhaust's frost white `rgba(214, 208, 200, …)` (`levels/nabolaget.ts:1444`), its alpha as before. Stepped pictures at night (Nabolaget's own sky, `?debug&told&pole&level=nabolaget&auto&steps=N&feel=classic`): `plough-cough.png` and `plough-cough-zoom.png` in the scratch, the third blow's stagger at steps 4598 and 4610 and the beaten cough at 4660 and 4672, before and after. Before, dark squares barely darker than the night; after, pale puffs that read as smoke, still faint (the night dims them as everything): an eye's call how much. The first two blows of the scripted run show no cough in the page at the steps Bun named (3804 to 3820, 4128, 4140): the page's run does not stagger the plough there; the third does. |
| #363.2 f and j kerned | **Done, fully** | `fj` in `KERN` (`render/letters.ts:37`) and in the test that every kerned pair keeps a pixel clear, diagonals too (it passes: j's hook under f's arm with a pixel clear). The viking page's bar has no "Vikingfjorden" (its links are Lars Hansen, Gamle Oslo, QR-verkstedet, Jernhaugen, GitHub: `desk-langkaia` is byte-identical), so what changes is every "fj" the letters draw: nb's boards and words (fjord, fjell). No frame of the walk or the 85 places changed (§4). |
| #384.6 a debug address for #379's two bugs | **Done, fully** | `?debug&kept=snappy:` (or `classic`, `help:`, `help:snappy:`) pretends the times under that one key; `&card&ms=60000` gives the card that time, a new best only if it beats the best kept for the level under any key (`debug.ts`). Pictures: `card-kept-snappy`, `card-kept-classic`, `card-ms-new`, `map-seen-snappy` (the map's encore stop with only the snappy key: seen, as `encoreSeen` reads any key). Test: `debug.test.ts`, "`&kept=` pretends the times under one key alone". |
| #384.7 empty hearts over Game over on its side | **Pictured, left to the lead** | Whether they are wrong is an eye's call (order 97 kept the run's row over every card on its side): `pics/b1/side/side-over.png` (Game over on an iPhone on its side; byte-identical before and after). |
| #395.2 debug-only chunks precached | **Done, fully** | `forPlayers` (`home/plugin.ts`): the worker keeps every asset and every chunk the first script reaches without passing through `?debug`'s or `?listen`'s own file. The worker's list from 60 assets to 38: the 22 left out are the two debug chunks, the grain study, the routes and the sixteen levels' scripted routes, and the listening page, **44,506 bytes gzipped** no longer fetched by every installed worker; asked for, they come from the network (`keptFirst` falls back to it). Test: `home.test.ts`, "what the worker keeps". |
| #395.3 a PNG tab icon | **Partly (the tab icon done; start-up images not)** | `index.html`: `icon-192.png` as `rel=icon` (`image/png`, 192 x 192) before the SVG one, which browsers that take SVG prefer. Test in `home.test.ts`. The iOS start-up images stay (medium, need a phone). |
| #357.5 shapes run backwards | **Done, fully** | `tools/review/rhythm.ts` prints a stretch's columns low to high with ", going back" (Nordmarka's arena: "col 201-202, going back"); DESIGN.md's two such cells read "G 201-202 back" and "G 14-18 back", the column's head says so. |
| #357.1 the second after a flag | **Done, as a measure** | `bin/flagsecond.ts` (scratch): every flag and bench of every level, him standing still on it from 30 moments of the level's clock, the first second: 103 flags and benches, 3,090 stands; a heart lost only at Korketrekkeren's two flags on the sledge run (cols 112 and 205), where the run has no map ground and he falls when put there standing: the tool's artefact, not a breach (he is never standing there). No breach found. |
| #309.6 1e-6 at the float's edge | **Done, fully** | `src/game/arcedge.test.ts` in the viking page's suite (the kit untouched): peaks a hair over the ledge's top (0, 1e-9, 1e-7, 9e-7 and a float sum's error) lift him; 2e-6, 1e-5 and 0.5 do not. |
| #276.2 a tenth of the view, or 24 px | **Done, fully** | The rule is 24 px, said in `alive/fore.ts`'s comments and `fore.test.ts`'s test name; the mast stays 24 (a ninth of 216). Nothing drawn changes. |
| #318.9 `edgePath` unused | **Done, fully** | Its docstring says nothing draws it yet and it waits for words over the picture; its test keeps it right. |
| #418.5 `?debug&level=korketrekkeren&x=` | **Done, fully** | `carriedNear` (`debug.ts`): where the map has no ground within four tiles, the level's own carried ground (`grounds.everywhere()`, the sledge run's pieces); test in `debug.test.ts` at x 1000, 2000 and 3500. |
| #314.3 `?debug&steps&perf` overlap | **Partly** | At 1280 x 800 the perf line (the help line, at the foot) and the readout (top right) do not overlap (`pics/b1/desk/desk-perf.png`). Phones not pictured. |
| #318.7 the desktop hint frame in a picture | **Not done** | Tried at `x=420` on Langkaia (`desk-hint-qr`): he lands on the shed's roof, not at the door, so no hint shows; the address needs his `y` at the door. |
| #318.5 the broken card before feel's file | **Not done (left on purpose)** | Hiding the card's words until the letters come would leave a broken card blank whenever feel's file is slow or is what broke; a font switch is the lesser fault. |
| #412.3 a boss's "!" in a fall's hold | **Not done** | Which hold's clock runs when a boss wakes on the step a life is lost decides the mend; not small to settle. Almost never seen. |
| #412.2 the bar's targets census | **Not done** | A browser batch (`tools/words.ts --what=targets`); the round's browser time went to the measures. |
| #395.4, #395.5, #367.5, #338.2, #424.4, #323.2 | **Not reached** | Stopped at half the context. #323.2 needs room in the first script (it has 5,325 bytes) and was last by the order. |
| Tools: `review/` outside tsc (#430.2) | **Done** | `tools/tsconfig.json` says why it is left out: 48 errors in 13 of its 38 old scripts (counted with a config that included them), the record of how each order measured; `sloppy.ts` and `rhythm.ts` are checked by running them. |
| Tools: `shots.ts --dpr` with `--size` (#430.3) | **Done** | The flag was never ignored: the page sees the ratio with `--size` as with `--phone`; Firefox's `--screenshot` writes the screen in CSS pixels whatever the ratio (every `--phone=iphone` picture is 390 x 844). The tool now says so once on stderr when `--dpr` is given, and its header too. |
| Tools: the drawer timing (#433.7) | **Done** | `apps/viking/tools/laps.ts`: `bun tools/laps.ts <outDir>` builds the page with order 122's laps (main.ts's drawers, debug.ts's clock, the kit's pass), unminified, into a folder, and writes every touched file back byte for byte (checked; a place not found stops it before any file is touched); `--table <perf.tsv> [n]` is `laps.py`. `laps.test.ts` holds every patch place found once in today's sources. Never in a real build or the first script. |

## 2. Item 1's check

25 items checked (`before.md`): none done since by orders 121 and 122; all open, one unsure (#424.4). Done now: 14 (10 fully, 2 partly, 1
as a measure, 1 doubt settled), plus the three tools items; left: #384.7 to the lead's eye, and 10 not done or not reached (§1).

## 3. For the lead on GitHub

- **To close** (every item done or settled): none of the issues is wholly done by this order alone; see each below.
- **To comment on**: #406 (item 1 done); #144 (item 1: the doubt settled, 204.3 px at 360; mend proposed); #352 (item 2 done);
  #363 (item 2 done); #384 (item 6 done; item 7 pictured for an eye); #395 (item 2 done, item 3's tab icon done); #357 (item 5 done,
  item 1 measured: no breach); #309 (item 6 done); #276 (item 2 done); #318 (item 9 done; 5 left on purpose; 7 tried); #418 (item 5
  done); #314 (item 3 partly: no overlap at desktop size); #430 (items 2 and 3 done; item 1 this order); #433 (item 7 done).

## 4. The measures

The chain (`bin/measures123.sh`, from order 122's) ran on the final code at 160813d from 08:13 to 11:42; every step finished.

- **Tests during the round**: the viking suite after the first group of commits 1,174 pass, 0 fail (361 s); after every code commit
  1,178 pass, 0 fail (354 s).
- **The first script**: 53,175 bytes gzipped by the viking app's own build against origin/main's 53,171 (+4).

- **tsc** (08:14): 0 lines inside each of apps/viking, apps/landing, apps/iron-maze, apps/qr, apps/portfolio, packages/pixelkit,
  packages/maze, and `-p tools` in apps/viking; the root's bare `tsc` prints its help (141 lines), as in order 122's measure (no root
  tsconfig).
- **The root build** (08:15): exit 0; the first script **53,175 bytes gzipped against origin/main's 53,171 (+4)**, limit 58,500. No other
  chunk grows by 1 kB: `debug` +187, `feel` +58, the rest under 6 (`work/chunks.txt`).
- **The 85 places' pictures** (08:43), upright and on its side, origin/main's build against the final one: **170 same, 0 differ, 0
  missing**. No frame there draws an "fj".

- **Draws and frame time** (09:07; `?debug&perf`, two passes each, before and after alternated, origin/main's build against the
  final one in the same hour): rectangles, colours and copies **unchanged at every place (most growth +0.0 %)**. Frame time, the ten
  heaviest places: upright **36.0 ms before, 36.7 after**; on its side 35.2 before, 34.5 after: noise, as no frame there draws
  anything new (the pictures are identical). origin/main itself read 36.0 upright this hour against order 122's 35.8. The heaviest
  upright: Langkaia's start 39.2 / 39.6 (the cold first place), Nordmarka's third heavy place 38.7 / 40.1, its middle 38.3 / 39.4
  (`work/perf-max.txt`, `shots-heaviest-upright.png`).
- **Order 78's day walk** (09:58), both skies, 380 frames: **380 byte-identical, 0 differ**. No frame of the walk draws an "fj"
  either: #363.2 changes no frame of the walk or the 85 places (they are in English; nb's boards with fjord or fjell were not pictured).

- **The suites** (10:04 to 10:16, in turn, the same hour): origin/main 1,171 pass, 0 fail, **359.2 s**; the branch 1,176 pass, 2 fail,
  **354.8 s**; the branch with `REACH=classic` 1,176 pass, 2 fail, 373.4 s. The two failures in both were `tools/links.test.ts` on this
  order's own for-lars section (an address 101 columns wide, another naming `touch`, which the page does not read): mended in
  5b0b634 (`links.test.ts` 3 pass, 0 fail); the suites run again after the chain are below. Suite time: the branch 4.4 s faster than
  origin/main's (seven tests more).
- **Classic proofs** (`REACH=classic`, `levels.test.ts -t "classic:"`): 32 pass, 0 fail.
- **The other packages**: apps/landing 18 pass, apps/qr 23, packages/maze 269, packages/pixelkit 233 (and 233 with `REACH=classic`),
  0 fail in each.
- **The frame walk in the system font**: 55 pass, 0 fail. **The mirrored walk**: 33 pass, 1 fail (Korketrekkeren), as order 122's.
- **The front page** (10:21): **28 of 28 byte-identical**; `apps/landing` and `packages/` untouched (no line of either in the
  branch's diff), so its sounds are the same.

- **The run files and the maze** (10:57; `work/runfiles.txt`, `work/maze-runs.diff`): the **51 run files byte-identical** to order 120's
  references (the classic body, the snappy body on the classic routes and on its own); the maze's runs the same but for the line naming
  where the ghosts were written (o118's path against o123's), as in order 122; **the ghosts identical** (07b7a1800948).

- **The links** (11:42; `tools/links.ts`, one run, the whole list, on the final build): **326 of 326 addresses came up as named**, exit
  0, 2,658 s (order 122's list was 325; the one more is this order's plough address). 0 binary files in the change.

- **The suites again after the for-lars mend** (11:48 and 11:54): the branch **1,178 pass, 0 fail, 354.7 s**; with `REACH=classic`
  **1,178 pass, 0 fail, 368.4 s** (origin/main's 359.2 s at 10:04: the branch 4.5 s faster). tsc from the root, `-p` each of
  pixelkit, maze, landing, iron-maze and viking (review.sh's root check): 0 lines each.

Every measure the order names finished. Not measured: nb's boards with "fj" (#363.2) in a picture; a phone's frame time (only the Pi).

## 5. Files

Under `~/.cache/claude-scratch-larshansen/o123/`: look first at `plough-cough.png` and `plough-cough-zoom.png` (#352.2), then
`pics/b1/side/side-over.png` (#384.7), `pics/b1/card/*.png` (#384.6). `pics/main/` and `pics/b1/` hold each list before and after;
`work/bars/` the bar census at 360 and 390; `work/flagsecond.txt` the flag measure; `work/measures.log` the chain's log.

## 6. For Lars

- The plough's cough at night: pale puffs now, faint; whether they read as its engine coughing is for an eye.
- The empty hearts over Game over on a phone on its side (#384.7): wrong or right is for an eye.
- The PNG tab icon: only a browser that takes no SVG icon (Safari's tabs) shows it; nobody here has one.

## 7. Undo

- #406.1: `broken` out of `cardUp` (`main.ts`) and `stuck`, `broke` and the watcher's line out of `alive/padpause.ts`.
- #352.2: the cough's colour back to `rgba(40, 38, 36, …)` (`levels/nabolaget.ts`).
- #363.2: `fj` out of `KERN` (`render/letters.ts`) and the test's list.
- #384.6: `kept` and `ms` out of `debugProgress` and `card` (`debug.ts`).
- #395.2: `files` back to every name (`home/plugin.ts`, drop `forPlayers`).
- #395.3: the PNG `rel=icon` line out of `index.html`.
- #418.5: `carriedNear` out of `landNear` (`debug.ts`).
- #357.5: `cols` out of `tools/review/rhythm.ts`; DESIGN.md's two cells back.
- The rest are comments, tests and tools: revert their commits.

## 8. Departures, doubts, and found and not fixed

- #309.6's test is in `apps/viking/src/game/arcedge.test.ts`, not the kit's `arc.test.ts`: the kit is hands off.
- #144.1's mend proposed for a later order (small to medium): the map's under-390 arrangement for a level's card upright, with
  `render/barmodel.ts`'s branch and the frame walk's cards following; a card upright at 360 would gain about what the map did (204 to 175 px).
- The plough's first two blows in the scripted page run show no cough at the steps the Bun run names (`bin/ploughsteps.ts`): the
  page's run and Bun's part before the third blow (the beaten steps agree). Not looked into.
- `bun` without `--no-install` tried to fetch `@larshansen/pixelkit` from npm for a scratch script outside the workspace (a 404, nothing
  installed): scratch scripts run with `--no-install` and absolute paths since.
- #357.1's measure puts him on Korketrekkeren's two run flags with no carried ground under him; it reports them, they are not breaches.
