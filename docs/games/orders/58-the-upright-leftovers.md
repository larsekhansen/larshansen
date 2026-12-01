# Order 58: the upright leftovers

Written 1 December 2026, after order 57. Lars has still not played: no route, box, speed,
timing, hearts, enemy placement or word changes. His standing word of 17 November: "keep
looking for more assets that should have increased details. and consider them with the
rest of the game. interaction, fit, thematics, etc." and the theme of ADR 0058 (calm,
quaint, Nordic-national-romantic Oslo against loud neon glamour). A phone held upright
is how the game is most likely played, and there a level shows far more sky above him
and ground below him than on its side. Orders 45 and 46 filled that for ten levels and
left the rest marked 2 in their tables, each named with why. Since then orders 47 to 57
redrew much of what stands in those levels, so the plain parts are plainer beside them.
This order finishes the upright view. Drawing only.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 57, orders 44 to 46 and their `apps/viking/tools/review/o45/` and `o46/` (the upright view; ADR 0043 the camera), the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and `apps/viking/tools/review/o51/before.md` (the method), orders 36 and 37 and ADR 0056 (the maze), the orders and ADRs of the map and of the cards (find them in start-here's table).
- `git fetch origin`; `git checkout --no-track -b upright-leftovers origin/main`. First
  commit: this order, as `docs/games/orders/58-the-upright-leftovers.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o58/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003 and 0055 stand. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical with
  `origin/main`; the maze's runs and ghost replay identical. Front page 28 of 28 (so
  nothing the front page shares from the kit may change its pictures). First script under
  60 kB (56,000 bytes now) and no larger than now by more than 200 bytes.
- If a change does not read better than what it replaces, in place at phone size, keep the
  old and say so.

## 1. Look first: order 46's table again

`apps/viking/tools/review/o58/before.md`: order 46's table (`o46/after.md`, and order
45's) marked again as the game now is, with pictures at 390 x 844 (and 360 x 640) of every
level and the encore at its start, a quarter, the middle, three quarters and the end, by
day and under the level's own sky, and of the map in its states. Use the measure those
orders used (the share of the screen that is one flat colour or one plain gradient, above
and below him; `render/fields.ts` and the test that names flat places), and your eye. A
mark from 1 to 3 a level and a ranking of the plain places, worst first. Expect at least:

- Rådhuset, Bygdøy, Østensjøvannet, Bjørvika, the encore, Nordmarka and Stortinget
  (order 45 did not fill them upright; say for each whether "its idea" still holds:
  Nordmarka's dark is its idea, and the dark must stay dark where the play depends on
  the headlamp);
- Langkaia's sky (43 % of the screen at the quay), Slottet's 17 May sky plain blue
  between its clouds, Akerselva's Grefsenkollen behind the hall at the start;
- the three flat places the test names: Ekeberg's fjord far below the viewpoint,
  Gamlebyen's harbour under him at the prow, the encore's water mirror;
- the map upright;
- falling snow, as sparse upright as the kit draws it (Holmenkollen, Korketrekkeren,
  Gamle Oslo, wherever it falls).

## 2. Fill from the top

As many as can be done well, each finished before the next, by the methods of orders 44
to 46 (what is far is of the place: a real direction's skyline, hills, water, weather,
birds, by neighbourhood and place names only, ADR 0014; what is under him is the place's
ground in layers going into the dark) and with the parts orders 51 to 53 made
(`alive/building.ts`, the props kit). What must hold:

- Nothing drawn far or under him may read as a thing to stand on, take, avoid or go
  through: the paint, the warning red and every colour rule of ADR 0044 and the palette
  tests; platforms, coins and enemies stand out from the new drawing at least as well as
  before (measure it where a test already does, show it elsewhere).
- On its side (844 x 390) each level is byte-identical with `origin/main`, or differs
  only where the same far thing is in view and is better for it; say which.
- Langkaia is the first script's level: what is added there lives in a lazy file with no
  pop-in (show it), or is left and its cost named.
- The snow: a fuller fall upright made in the viking page's own drawing, not by changing
  what the kit draws for the front page; it must not hide a thrown thing or a ledge (show
  the busiest place), and with reduced motion it is as still as now.
- The dark of Nordmarka and of the encore's stage stay their ideas: fill with what a
  dark has (a tree line against a lighter sky, a far lamp, stars, the hall's rigging),
  never by lightening.
- Extend the test that names flat places so each place filled is held by it (its limit
  lowered to what is now true), sharing a walk already made; shown to fail on a planted
  fault.

## 3. One small thing: Akershus's hoist

Order 53's table left Akershus's hoist at 2. Redraw it by order 52's method (timber,
iron, rope, the stone it lifts; its box, timing and behaviour untouched), or say why it
stays.

## 4. Mark the table again

`apps/viking/tools/review/o58/after.md`: the table again, every remaining 3 and 2 named
with why; and one short block in `docs/games/handbook/for-lars.md` for what this order
asks him (only questions this order raises; nothing else in that page is reworded).

Cost: no place more than +60 rectangles a frame at 390 x 844, kept and copied where it
holds still (ADR 0036). Nothing new moves with reduced motion.

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next";
lessons; resources); an ADR's amendment where a decision changed (ADR 0051 if a set
piece's rule did); `apps/viking/tools/review/o58/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o58/figures/`; say which sheets
changed and which are new.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean; the first script's bytes; the viking
  suite's time against `origin/main` the same hour (add no more than 5 s).
- Front page 28 of 28; run files and the maze's runs as said above; pictures of every
  level differ from `origin/main` only where a redrawn thing stands, each named.

## If you cannot do all of it

Order: item 1; item 2 from the top, a place finished before the next; item 4; item 3. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Pictures in `~/.cache/claude-scratch-larshansen/o58/shots/`: each thing before and
   after at four times size and in place.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
