# Order 99: before

The branch `blow`, from origin/main `e08652f` (order 98 merged), the order in `9a6b759`. Measured on origin/main's code: each boss's
fight played by its level's scripted route with the snappy body and drawn as the page draws it each step, in Bun
(`~/.cache/claude-scratch-larshansen/o99/bin/bosses99.ts`, order 77's tool; `o99/shots/before/boss-*.json`, `.txt`), and order 98's
sloppy run files (`o98/sloppy/b98-*`, seeds 201 to 260 at ±2 and ±4, every level and the encore, three sets), which are origin/main's.

## 1. The bosses' frames (G45)

A frame here is a drawing that differs from the one before it, counted from the step of the blow (`hit N`) and from the step it is
beaten (`end`, `out`). The flash is the enemies' white, a strip or the whole body every other few steps.

| Boss | A hit | Its end |
|---|---|---|
| The troll (`levels/nordmarka.ts`) | 1 pose for the 80 steps of `hit` (its stuck pose, eyes shut) with the white flash on and off: 2 | All stone on the step of the third dawn, the club too (order 95); then `stone`, the same: 1, plus the rune |
| The plough (`levels/nabolaget.ts`) | 1 pose for its 70 steps, a white strip over the cab on and off: 2 | Dark on the first step of `beaten`, stage lights and stripe out at once: 1 |
| The serpent (`levels/gamlebyen.ts`) | 1 lying pose for its 50 steps of `reel`, eyes shut: 1 | Order 77's sinking: slides back, sinks, a ring of foam (`SINKING`): about 3 stages; nothing under reduced motion |
| Loki (`levels/encore.ts`, `render/loki.ts`) | 1 `reel` pose (knocked back) while the piece flies off at step 20: 1 | Plain: stands (2 breaths), shrugs, then walks off (3 frames): 4 before he walks |

A boss's burst (feel's `react`) is the level's "now" colour and white; the page holds 4 steps on a boss's hit (order 78), as on an
enemy's. Nothing shakes the view on a boss's hit.

## 2. His hurt area (G58)

His hurt area is his whole body, the kit's `PLAYER` (10 x 14), the same box as his stomp and his ground: an enemy's box that overlaps
any pixel of it (`overlaps` in `game/play.ts`), a shot's, the troll's (`trollHurts`), a boss's (`ploughHurts`, the serpent's and Loki's
`touches`) and the third rail (the kit's `hazardTouched`) cost a heart. His drawing fills it but for a pixel or two at the sides of his
helmet and arms, so a walker's edge that reaches his outline costs a heart.

## 3. The sloppy player (order 98's files, origin/main)

All 17 levels, 120 runs each per set (2,040 a set):

| Set | Clears | Hits (`hurts`: a heart lost to a touch, a throw or a hazard; falls apart) | Per run (`fresh.ts`'s "hearts/run") |
|---|---|---|---|
| Classic body, the classic routes | 1,808 | 1,857 | 0.910 |
| Snappy body, the classic routes | 1,624 | 2,056 | 1.008 |
| Snappy body, its own routes | 1,938 | 1,998 | 0.979 |

Per level, `o99/work/runcmp-*.txt` (with the after) and `o98/sloppy/b98-*/log-*.txt`.
