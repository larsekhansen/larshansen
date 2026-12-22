# 0080. Room, and the raft: the first script's room made (the maze's glue, the bosses' answers, the hand, Vite's preload helper); a dash that ends inside moving ground ends on it; which thumb walks on the pause's card; a pad held through a blur; words that name a control follow the last thing played with

Decided 2026-12-15 by the order 98 implementer, on the lead's order (`docs/games/orders/98-room-and-the-raft.md`), from issues #341,
#342, #154 and #343. Amends [0035](0035-the-budget-enforced.md) (what may be lazy, and what was left) and
[0079](0079-under-the-thumbs.md) (point 4, the deck: the classic body's dash; point 5, the words that did not follow the device; point
6 and "Not chosen", the mirror's switch on the pause card). Within [0001](0001-front-page-is-the-cloth.md) and
[0005](0005-checking-without-a-player.md) (the front page untouched, its 28 pictures byte-identical),
[0002](0002-code-drawn-pixels-no-asset-files.md), [0011](0011-levels-on-demand-60kb.md) (the 60 kB budget, which stands) and
[0053](0053-without-feels-file.md) (what the first script draws without feel's file), which stand. Before and after:
`apps/viking/tools/review/o98/`.

Amended by [0099](0099-where-it-happens.md) (order 119): the first level is no longer in the first script; Langkaia comes in its own
file, asked for as the page starts.

## Context

The first script had 11 bytes left of the order before's 59,700 (59,689, #342), so the mirrored layout's switch could not go on the
pause card. Order 42 named what to move next (#154): the maze's glue and the bosses' bubbles' placing. A dash that ended a pixel or two
inside a bobbing or drifting raft fell through it into the water, both bodies (#341): the kit lands him on moving ground only from
above its top, and a raft that rose under him while he dashed level left his feet inside it. Order 97's review left three loose ends
(#343): a window blur left the kit's record of the gamepad stale, the words naming a control followed the screen and not the device,
and no test kept the map's two controls clear of the boards on its side.

## Decision

**1. Room in the first script**: 59,689 bytes gzipped (GNU gzip; origin/main `c2ae5f5`) to **58,341**, with the raft's fix, the pause
card's switch and the device's words in it; item 1 alone on origin/main, 58,175. Nothing a player sees changed (order 51's walk, item 1
alone against origin/main: `apps/viking/tools/review/o98/after.md`), and no frame waits on a moved file where it did not before:

| What | Where it went | The first script, bytes |
|---|---|---|
| Vite's preload helper (`\0vite/preload-helper.js`), which wraps every `import()` even with `modulePreload: false` (order 90): every list it would fetch is empty or names the page's own stylesheet, there before the script | given as what it does there: the import itself (`plainImports` in `vite.config.ts`) | -553 |
| The maze's glue (going in and out of the mound, its bar, the help line it borrows) | `mound.ts`, a file of its own (1.1 kB), fetched with the maze's own files as he walks in | -582 |
| The bosses' bubbles' placing (where the top of a troll or a boss is) | feel's file (`besideBoss` takes the play) | -69 |
| The hand (`game/hand.ts`, order 72): feel's from the first, but not named to the bundler, so it stood in the first script | feel's file (`vite.config.ts`) | -121 |
| A troll's and a boss's sounds and words, and a cannon's dotted arc | feel's file (`bossHeard`, `cannonDots`) | -208 |

Each step measured on the tree as it then stood; together on origin/main they come to 1,514. The raft's fix added 62, the pause card's
switch and the device's words 102 (the kit's opt-in for the pad, the page's `fingers`). Feel's file grew 104,138 to 104,628; what a page
with a mouse fetches before its first frame (the first script, the map's look, feel's file, the stylesheet) 179,878 to 179,045.

ADR 0035's rule for what may be lazy gains one: **what only levels after Langkaia have may go with feel's file**, because every such
level's file imports feel's (the build's chunks), so that level does not open without it; Langkaia and the map have no troll, boss or
cannon. And Vite's helper is not needed while every lazy file's list of what to fetch beside it is empty: a lazy file that brings a
stylesheet of its own would need it back (see Undo).

**2. A dash that ends inside moving ground ends on it, both bodies** (`settle` in `game/play.ts`; `SETTLE`, 2 px). At a dash's end, if
his feet are inside a carrier's top by more than 0.01 and up to `SETTLE`, he is put on its top, as a dash over still ground ends level
on it; the next step lands him there, as on still ground. Deeper than `SETTLE` he is inside it, not on it, and falls through as before.
Every phase of Langkaia's bobbing and drifting rafts and a test raft's, both bodies (`rules.test.ts`, "order 98"): he stands within 1 to
3 steps (before: a fifth to two fifths of the phases fell, `o98/before.md`). The classic body's jump kept through such a dash now
comes the step after it, as on a raft going across (before: never). Order 97's `deck` (the snappy body's kept jump on moving ground,
its own 2 px, `DECK`) stands.

**3. Which thumb walks, on the pause's card** (`#finish-walk`, `render/pad.ts`): a button after the sound, on the pause's card alone
(`styles.css`), on a touch screen alone (the pad's file shows it), saying and turning the same setting as the map's control (`viking.walk`,
remembered), in both languages; a press on it does not resume. Upright the card's six buttons stand in a column; on its side a row (two
in Norwegian). The card's test (`frame.test.ts`, order 65) now holds a pause's card under the bar it has, the play's: it held it under the
map's whole bar, which is never over it, and at 360 x 640 with a notch the sixth button would have pushed Resume under that bar.

**4. The thumbs' loose ends** (#343). (1) The kit's `createInput({ forgetPad: true })`, the viking page's alone: leaving the window
forgets what the gamepad held, and what it holds when the window comes back is held again at the next poll, not pressed. The front page
calls `createInput()` and is as it was. (2) The shield's words as it is given, a door's, a bench's and the shield's lesson's hint, a
sign's touch lines and the card's line for the ski pole follow the last thing he played with (`fingers()` in `main.ts`, `device` of order
97), as the help line does. The pad, the bar and the pad's buttons stay the screen's. (3) `kart.test.ts` holds the map's Feel and Walk
controls clear of every board on its side, as the page frames the map (order 42's model: the camera lifts the picture over the pad), at
the two phones, with notches and without, walking the whole line. It found the Walk control, under the body's, over the stations' boards
at 844 x 390 with a notch: on its side it now stands beside it, to its left in its row (`styles.css`, the body's control's width from
the pad's file as `--feel-w`). Down in Jernhaugen's dip on the short phone (667 x 375) the camera goes down under him and the
stations beside the mound rise to both controls: printed by the test, not held, and not fixed (the body's control has stood there
since order 71).

## Consequences

- The run files: only where a dash ends inside moving ground (`after.md`, measures); every route still clears with both bodies.
- The first script: 58,341 bytes, 58,500 the order's ceiling for this round; the 60 kB build budget (ADR 0011) stands. The next order
  has 159 bytes.
- The cancel table (`DESIGN.md`, "Nothing in the way") has `SETTLE` in the dash's row; `locks.test.ts` reads it.
- Without feel's file (it failed to come) nothing changes where it can be up: Langkaia and the map have no troll, boss or cannon, and
  no later level opens without it.

## Not chosen

- **Moving the kit's modules apart** (its scene, its text): the front page shares them, and ADR 0001 keeps it as it is.
- **A raft's top as ground for the whole dash** (landing him mid-dash): a dash is level flight that rides nothing (ADR 0074's table);
  only its end is settled.
- **`SETTLE` larger**: 3 px inside is a raft he dashed into the side of, not one that rose under him (the test holds 3 falls through).
- **Lowering ADR 0011's 60 kB budget to the order's 58,500**: the order sets a ceiling for this round; the budget is the build's.
- **The walk's control under the body's on its side, the boards kept off by the camera**: the camera already lifts the picture over the
  pad; lifting it for two buttons in the sky's corner as well would push the stations under the bar.

## Undo

- The helper: `plainImports()` out of `plugins` in `vite.config.ts` (needed again the day a lazy file brings a stylesheet of its own).
  The mound's glue: `mound.ts` back into `main.ts` (its git history). The hand: `game/hand` out of feel's rule. The bosses' answers and
  the arc: `bossHeard`, `cannonDots` back into `react` and `drawThings`. The bubbles' placing: `besideBoss`'s top back to the page.
- The raft: the `settle` call out of the dash's end in `play.ts`.
- The pause card's switch: `#finish-walk` out of `index.html` (its rule in `styles.css`, the list in `createPad`).
- The pad's blur: `{ forgetPad: true }` out of `main.ts`. The words: `fingers()` back to `touch`. The side's controls: the `body.touch
  .walk` rule in `styles.css`'s side media out (and `feelWide` in `createPad`).
