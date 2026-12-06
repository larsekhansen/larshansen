# Order 67: the plainest things, again

Written 6 December 2026, after order 66. Lars has still not played: no route, box, speed,
timing, hearts, enemy placement or word changes. His standing word of 17 November: "keep
looking for more assets that should have increased details. and consider them with the
rest of the game. interaction, fit, thematics, etc." Order 51 marked everything drawn
from 1 to 3 and orders 51 to 53 and 58 redrew from the top of that ranking. Fifteen
rounds later the neighbours have changed: what was a 2 beside plain things may be the
plainest thing on its screen now. This order marks everything again and redraws from
the top. All of it is drawing. `for-lars.md` is long enough: add as little as you can
to what he is asked. Do it well and stop.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, history, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 66, orders 51 to 53 and 58 and their `apps/viking/tools/review/oNN/before.md` and `after.md` (the method and the last marks), orders 54 to 56 and ADR 0051 above all (what answers him, the resting rule, order 65's signs, flags and cannons), orders 41, 42 and 50 (the cards and the safe area), order 29 and ADR 0052 (the encore), orders 44 to 46 and their `apps/viking/tools/review/o45/` and `o46/` (the upright view; ADR 0043 the camera), the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and `apps/viking/tools/review/o51/before.md` (the method), orders 36 and 37 and ADR 0056 (the maze), the orders and ADRs of the map and of the cards (find them in start-here's table).
- `git fetch origin`; `git checkout --no-track -b plainest-again origin/main`. First
  commit: this order, as `docs/games/orders/67-the-plainest-again.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o67/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003 and 0055 stand. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical with
  `origin/main`; the maze's runs and ghost replay identical. Front page 28 of 28 (so
  nothing the front page shares from the kit may change its pictures). First script under
  60 kB (56,050 bytes now) and no larger than now by more than 200 bytes.
- If a change does not read better than what it replaces, in place at phone size, keep the
  old and say so.

## 1. Mark everything again

With the figures tool's sheets (all of them, the map's and the mound's pieces and the
answers of orders 54 to 66 too) and pictures of every level's set pieces, the encore,
the map, the cards and the mound in place at 390 x 844, by day and under its sky:
`apps/viking/tools/review/o67/before.md`, order 51's table again by order 51's method
(how much is drawn in it beside what stands next to it in play; whether it fits its
place and ADR 0058; whether what he does with it shows; a mark from 1 to 3), with the
mark it had in orders 51 to 53 and 58 beside today's, and a ranking of the 3s and the
worst 2s.

Left by their ideas and not to be redrawn, whatever their mark (say so in the table):
the night skies, Ekeberg's Scream sky, Vigelandsparken's statues, Langkaia's own
drawing and Gamle Oslo's houses (the first script; ADR 0014), Holmenkollen's grey
cover, Korketrekkeren's run, the sliding wall's groove, the mound's seat, entrance,
pit and lanterns (order 65 looked), the slinger's stone and the squirrel's cone (at
the limit of their size).

## 2. Redraw from the top

From the top of the ranking, as many as can be done well (expect eight to twelve
things), by the methods of orders 38 to 40, 26 to 28 and 51 to 53: GRAIN.md's ramps,
light from the top left, its material's marks, one or two details of its place and
of the theme, glammed and natural where it has both. Each keeps its box, frames'
count, timing, speed and behaviour and every colour rule (ADR 0044's warning red, the
paint, the roles; the tests of orders 37 to 66); what he stands on or goes through
keeps its place to the pixel and says by its drawing that it can be. Each shown before
and after at four times size and in place at 390 x 844 and 844 x 390, by day and under
its sky.

Cost: no place more than +60 rectangles a frame at 390 x 844, kept and copied where it
holds still (ADR 0036). Nothing new moves with reduced motion. If a redraw does not
read better in place at phone size, keep the old and say so.

## 3. Mark the table again

`apps/viking/tools/review/o67/after.md`: the table with this order's rows marked again,
every remaining 3 and 2 named with why it stays.

Not this order: anything marked "Lars" in the roadmap's "Next"; enemies' places; the
bar; words; Korketrekkeren's dusk; Akerselva's trees; Holmenkollen's kid.

`for-lars.md`: at most three new lines in all, each in its place; its ten things stay
ten; its links stay green (`tools/links.ts`).

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next" (take out each line this order closes); history.md is the planner's on merge;
lessons; resources); an ADR's amendment where a decision changed (ADR 0051 if a set
piece's rule did); `apps/viking/tools/review/o67/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o67/figures/`; say which sheets
changed and which are new.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean; the first script's bytes; the viking
  suite's time against `origin/main` the same hour (add no more than 5 s).
- Front page 28 of 28; run files and the maze's runs as said above; pictures of every
  level differ from `origin/main` only where a redrawn thing stands, each named.

## If you cannot do all of it

Order: item 1 for everything; item 2 from the top, each thing finished before the next; item 3. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Pictures in `~/.cache/claude-scratch-larshansen/o67/shots/`: each thing before and
   after at four times size and in place.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
