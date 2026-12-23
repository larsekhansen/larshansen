# Order 123: the next sweep, before (item 1: the list checked again)

Each item of issue #430's list, checked in the code on `sweep` (684ebc4, origin/main with order 122 merged) on 23 December 2026,
before work on it. Lines are of that commit. Order 121's rows (`../o121/before.md`) give each item's size and why.

| Item | State now |
|---|---|
| #406.1 a pad on the broken step's card | Still open. `src/alive/padpause.ts:163-166` (`up()` reads only the pause card, `paused`), `:204-210` (`poll` asks `up()`); `cardUp` in `src/main.ts:976-996` marks the card `paused` and nothing for `broken`; a broken game takes no step, so `step` never drives it. |
| #144.1 a card's bar upright under 390 px | Still open (to be measured: the model's 183 px at `src/render/barmodel.ts:439-443` is the map's, under the way in's story; the level's card falls through to the plain case). |
| #352.2 the plough's hit cough | Still open: `rgba(40, 38, 36, …)` at `src/levels/nabolaget.ts:1443`. |
| #363.2 f and j kerned | Still open: `src/render/letters.ts:37`, `KERN` has no `fj`. |
| #384.6 a debug address for #379's two bugs | Still open: `src/debug.ts:468` always `newBest: true`. |
| #384.7 empty hearts over Game over on its side | Still open: `src/styles.css:1236-1247`, the run's row stays over every card on its side. |
| #395.2 debug-only chunks precached | Still open: `src/home/plugin.ts:82` keeps every file but `sw.js` and maps. |
| #395.3 a PNG tab icon | Still open: `index.html:18` links only `icon.svg` as `rel=icon` (`:19` is the apple-touch icon). |
| #395.4 `bun run dev` writes no icon, manifest, worker | Still open: `src/home/plugin.ts:73` `apply: "build"`. |
| #395.5 offline progress never checked | Still open: no order since 110 ran it. |
| #367.5 a sliver counts as a row | Still open: `src/alive/speedcount.ts:35` `SEEN = 16`. |
| #357.1 the second after a flag | Still open: only `src/levels/levels.test.ts`'s three-tile rule. |
| #357.5 shapes printed backwards | Still open: `tools/review/rhythm.ts:175` prints `col c0-c1` as found. |
| #338.2 the night under his feet | Still open: `src/render/uprightframe.ts:442` `if (s === night) continue`. |
| #309.6 1e-6 at the float's edge | Still open: the bound at `packages/pixelkit/src/assist.ts:32`, no test at the edge. |
| #276.2 the foreground's tenth or 24 px | Still open: `src/alive/fore.ts:6`, `:45-46`, `src/alive/fore.test.ts:16`. |
| #318.5 the broken card before feel's file | Still open: `typed` at `src/main.ts:794`. |
| #318.7 the desktop hint frame in a picture | Still open: `hintFrame` at `src/render/lettering.ts:168`, no picture named. |
| #318.9 `edgePath` unused | Still open: `src/render/letters.ts:172`, used only by `letters.test.ts:108`. |
| #314.3 `?debug&steps&perf` overlap | Still open: `src/debug.ts:222-235` and `render/light.ts`'s readout. |
| #412.2 the bar's targets census | Still open: no after.md since 115 names `--what=targets` run. |
| #412.3 a boss's "!" in a fall's hold | Still open: `src/render/feel.ts:1455-1456` passes `staged`. |
| #418.5 `?debug&level=korketrekkeren&x=` | Still open: `groundNear` at `src/debug.ts:49`. |
| #323.2 the arrival's glint | Still open: `src/main.ts:1395-1401` (sound and dust only). |
| #424.4 `score.test.ts` in one file order | Unsure, as order 121 left it. |

In short: of 25 items, none was done by orders 121 or 122 since the triage; all 25 open (one unsure).
