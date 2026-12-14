# Order 89: the arc in the hand, before

Looked at on `arc` before any change (the code of origin/main `9a91632`; the branch's first commit `be362eb` is the order alone). The
arcs by a scratch measure of the kit's own `stepBody` (`~/.cache/claude-scratch-larshansen/o89/bin/arcs.ts`), the rest by reading the
code, each with its place.

## What the snappy body did

- **A head bump** (`packages/pixelkit/src/physics.ts:341-346`, `moveY` rising): any column of his head under a solid tile stops the rise
  (`vy = 0`), however little of his head is under it. One pixel of a ceiling's corner over his outer edge stops the jump dead.
- **A dash** (`physics.ts:228`, `dashStep`): `moveX` and nothing else. A step's corner a pixel over his feet, or a lintel's a pixel
  under his head, stops the dash at the wall (`dashStep` returns false, the dash ends).
- **A ledge** (P3.8-1): none. Falling past a ledge's edge with his feet a pixel under its top, he falls on past it.
- **The top of the arc** (`physics.ts:196`): one gravity up (0.406 px a step²) and one down (0.656), nothing different near the top.
- **The world's throws** (`physics.ts:181`, `fly = b.thrown ? CLASSIC : feel`): a stomp's bounce, a cannon, a drum, a sheep, a hit's knock
  and a spiky thing's landing all fly by the classic body's gravity and fastest fall, across no faster than the classic run: the classic
  clock, 4/5 the pace of his own jumps (ADR 0059).

## The arcs (px; steps at 60 a second)

| | Classic | Snappy |
|---|---|---|
| Held jump, high | 45.6 | 45.0 |
| Steps in the air | 34 | 27 |
| Steps within 4 px of the top | 10 | 8 |
| Running jump, far | 54.4 | 54.0 |
| Short hop (let go at once): high, far at a run, steps | 12.4, 27.2, 17 | 13.1, 28.0, 14 |
| The feather's two jumps: highest, farthest | 91.2, 108.8 | 90.0, 108.0 |

The world's throws with the snappy body, steps from launch to landing on flat ground (the classic clock): a cannon (4, -6) 42, a drum
(7) 50, a sheep (7) 50, a held stomp (6) 42, a plain stomp (4.2) 29, a hit's knock (1.8, -3.2) 22, a spiky thing's landing (1.8, -4.2)
29. His own held jump, 27.

## The run files

Taken again on the archive of `be362eb` (`~/.cache/claude-scratch-larshansen/o89/main`), as the playbook says:

- `FEEL=snappy ROUTES=snappy`: all seventeen byte for byte order 72's references (`o72/levels.md`).
- `FEEL=snappy`: all seventeen byte for byte order 71's references (`o71/levels.md`).
- The maze's runs (18) and its seven ghosts written (`o89/runs/ghosts-main.json`), to replay on the branch.

The classic body's files are held by order 70's md5 sums (`o71/levels.md`) and three of them by the suite (`game/runfiles.test.ts`).
The sloppy player's finishing rate on each level, before, is the left column of `levels.md`.

## The suite

`bun test` in `apps/viking` on origin/main's archive, 20:31: 862 pass, 0 fail, 302.2 s (the time the branch's suite is held to).
