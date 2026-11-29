# Order 52: the palace, and the rest of the plain things

Written 29 November 2026, after order 51. Lars has still not played: no route, box, speed,
timing, hearts, enemy placement or word changes. His standing word of 17 November: "keep
looking for more assets that should have increased details. and consider them with the
rest of the game. interaction, fit, thematics, etc." and the theme of ADR 0058 (calm,
quaint, Nordic-national-romantic Oslo against loud neon glamour). Order 51 marked
everything drawn from 1 to 3 (`apps/viking/tools/review/o51/before.md` and `after.md`),
redrew ten things and named what it left. This order redraws what it left. All of it is
drawing.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40 and 47 to 51 and `apps/viking/tools/review/o51/` (both files).
- `git fetch origin`; `git checkout --no-track -b palace-and-rest origin/main`. First
  commit: this order, as `docs/games/orders/52-the-palace-and-the-rest.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o52/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003 and 0055 stand. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical with
  `origin/main`; the maze's runs and ghost replay identical. Front page 28 of 28 (so
  nothing the front page shares from the kit may change its pictures). First script under
  60 kB (56,023 bytes now) and no larger than now by more than 200 bytes.
- If a change does not read better than what it replaces, in place at phone size, keep the
  old and say so.

## 1. Slottet's palace

The largest plain thing left. Redraw the palace of the Slottet level as the building it
is: pale yellow plaster with its ramp of tones and light from the top left, the columned
portico with its pediment over the balcony, rows of windows with their frames and
shadows, the cornice, the low roof, the flagpole, the wide gravel square and the lamps in
front. Calm side of ADR 0058: nothing neon on the building itself; what Loki has laid
over the level stays as it is and must still read against the new drawing. What he
stands on and goes through keeps its place to the pixel and says by its drawing that it
can be stood on or gone through (orders 37 and 39's rules). The far view of the palace,
if the level has one, agrees with the near one.

Shown before and after at 390 x 844 and 844 x 390, by day and under the level's sky, at
the level's start, middle and end.

## 2. Slottet's town houses

The houses along the way to the palace: plaster in the muted colours of the last
century's town houses, window frames, cornices, a doorway or two, roofs with their tiles
or slate and chimneys, so that no two neighbours are the same house. No street address,
no shop's real name.

## 3. The others left by order 51

Each by the same method, each finished before the next:

- Holmenkollen's ski-jump tower (its frame, the in-run, the judges' box, snow where snow
  would lie);
- the carillon's bells (bronze, with their yokes and clappers, by size);
- Stortinget's trains (an invented livery, windows, doors, lamps, a destination board
  with no real line number that would be wrong: a station name already in the game is
  fine);
- the small thrown things: the brown cheese, the slinger's, the riveter's and the
  squirrel's shots. They keep their boxes and must read at a glance as what they are and
  as a thing to avoid, with every colour rule of ADR 0044 and the palette tests; if a
  shot cannot hold more drawing at its size, say so and leave it.

Each keeps its box, frames' count, timing, speed and behaviour. Each shown before and
after at four times size and in place at 390 x 844 by day and under its sky.

## 4. Mark the table again

`apps/viking/tools/review/o52/after.md`: order 51's table with this order's rows marked
again, every remaining 3 and 2 named with why it stays (Langkaia's own drawing and Gamle
Oslo's houses stay on purpose: the first script; ADR 0014).

Cost: no place more than +60 rectangles a frame at 390 x 844, kept and copied where it
holds still (ADR 0036). Nothing new moves with reduced motion.

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next";
lessons; resources); an ADR's amendment where a decision changed (ADR 0051 if a set
piece's rule did); `apps/viking/tools/review/o52/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o52/figures/`; say which sheets
changed and which are new.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean; the first script's bytes; the viking
  suite's time against `origin/main` the same hour (add no more than 5 s).
- Front page 28 of 28; run files and the maze's runs as said above; pictures of every
  level differ from `origin/main` only where a redrawn thing stands, each named.

## If you cannot do all of it

Order: item 1; item 2; item 3 in the order written; item 4 for what was done. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Pictures in `~/.cache/claude-scratch-larshansen/o52/shots/`: each thing before and
   after at four times size and in place.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
