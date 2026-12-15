# Order 98: before

The branch `room`, from origin/main `c2ae5f5` (order 97 merged, its loose ends in `0cb98d9` and `d21ef96`), the order in `c5c1328`.
Measured before any change, on origin/main's code: its build (`~/.cache/claude-scratch-larshansen/o98/before-dist`, vite under Node as
`bun run build` runs it, with a stats plugin, `o98/bin/stats.config.ts`); the dash's end stepped in Bun on every moving thing on
Langkaia and two test rafts (`o98/bin/raft.ts`, output `o98/work/raft-before.txt`); the kit's input and the page's words read.

## 1. The first script (#342, #154)

**59,689 bytes gzipped** (GNU gzip; vite's own zlib says 59.73 kB), `index-Dpp6kzNW.js`, 147,328 bytes, 79 modules. The order's
ceiling for this round: 58,500. Its largest parts (each module's own code gzipped alone, so they add up to more than the whole):

| Module | Rendered bytes | Gzipped alone |
|---|---|---|
| `src/main.ts` | 68,304 | 21,114 |
| `src/levels/langkaia.ts` | 17,759 | 6,128 |
| `src/game/play.ts` | 18,695 | 5,603 |
| the kit's `scene.ts` | 9,269 | 3,540 |
| the kit's `text.ts` | 8,436 | 2,738 |
| `src/render/tiles.ts` | 10,014 | 2,668 |
| the kit's `physics.ts` | 8,628 | 2,502 |
| ... | | |
| Vite's `\0vite/preload-helper.js` | 2,446 | 1,016 |
| `src/game/hand.ts` (imported by feel's file alone) | 694 | 386 |
| `src/game/wayout.ts` | 245 | 186 |

What the build's map shows is used only later (the modules' importers, `o98/work/stats-before-graph.json`):

- **The maze's glue in `main.ts`** (order 42's first named): the mound's bar (its seven elements found at load), its words, the
  help line it borrows, going in and coming out (about 1.2 kB of `main.ts`, order 42's estimate). Used only once the maze's own
  files have come.
- **The bosses' bubbles' placing**: where a troll's or a boss's top is, read every frame of a fight; the rest of the placing was
  feel's already. A fight is only in a level after Langkaia.
- **Vite's preload helper**: every `import()` is wrapped in `__vitePreload(() => import(...), deps)` even with `modulePreload: false`
  (order 90). Every `deps` list in the build is empty or names the page's own stylesheet (`index-*.css`, the only stylesheet), which is
  there before the script runs. 1,016 bytes of the first script do nothing but wait a microtask and pass a failure on.
- **`game/hand.ts`**: imported by feel's file alone, and its own header says it "comes with feel's file"; but `vite.config.ts` names
  feel's modules one by one, and a module it does not name lands in the first script.
- **A troll's and a boss's sounds and words** (`react` in `main.ts`) and **a cannon's dotted arc** (`drawThings`): only levels after
  Langkaia have them, and every level's file after Langkaia imports feel's file (the build's chunks: each `import` from `feel-*.js`).

## 2. The raft (#341)

A dash that ends with his feet a pixel or two inside a raft's top falls through it into the water, both bodies. The kit lands him on
a carrier only from above it (`landOnCarrier`: his feet at or over its top, as the carrier stood the step before or as it stands now);
a dash flies level (`dashStep`: no gravity, no ride), so a raft that rises under him while he dashes leaves his feet inside its top when
the dash ends, and from inside it nothing lands him. Dashed onto every moving thing on Langkaia from its left end, one start for every
step of its period (`raft.ts`, the dash's whole length over the raft; "fell" counts the phases where he went into the water):

| Raft | Classic: fell of | Snappy: fell of |
|---|---|---|
| A test raft bobbing (rise 3, period 120) | 47 of 120 | 45 of 120 |
| Langkaia's sauna raft 1 (rise 3, period 200) | 60 of 200 | 48 of 200 |
| Langkaia's sauna raft 2 | 60 of 200 | 48 of 200 |
| Langkaia's drifting raft (across and bobbing) | 120 of 420 | 96 of 420 |
| Langkaia's meeting raft A | 120 of 364 | 96 of 364 |
| Langkaia's meeting raft B | 66 of 259 | 52 of 259 |
| Langkaia's rowing boat (rise 2, period 160) | 40 of 160 | 32 of 160 |

Every fall is a dash that ended 1 or 2 px inside (2 px only at the test raft's faster bob). Order 97's `deck` (the snappy body's
kept jump) settled only a dash with a jump kept through it.

## 3. The thumbs' loose ends (#343)

- **A blur**: `input.clear()` (the kit, on `blur`, `pageshow` and a hidden page) lets go of every held action but keeps `padHeld`,
  the record of what the gamepad held at the last poll. A pad button held through the blur is still in that record when the window
  comes back, so the next poll sees no change: it stays let go until it is let go and pressed again.
- **The words naming a control**: the shield's words as it is given (`shieldWords`), the hint over him at a door, a bench and the
  shield's lesson, a sign's touch lines and the card's line for the ski pole read `touch`, the screen, set once at load; only the help
  line and the pause card's keys follow the last thing played with (order 97's `device`).
- **On its side**: nothing tests where the map's Feel and Walk controls stand against the boards.

## 4. The pause card

Five buttons upright in a column (Resume, Start again, To the map, the sound, How it ran); the mirror's switch only on the map (ADR
0079, "Not chosen": the card's words would have been the first script's, with 11 bytes of room).
