# Order 53: the places still drawn in rectangles

Written 29 November 2026, after order 52. Lars has still not played: no route, box, speed,
timing, hearts, enemy placement or word changes. His standing word of 17 November: "keep
looking for more assets that should have increased details. and consider them with the
rest of the game. interaction, fit, thematics, etc." and the theme of ADR 0058 (calm,
quaint, Nordic-national-romantic Oslo against loud neon glamour). Orders 51 and 52 marked
everything drawn from 1 to 3 and redrew the plainest; no 3 is left
(`apps/viking/tools/review/o53/after.md`). This order takes the level set pieces that
table still marks 2 because they are rectangles with a few lines beside neighbours drawn
per pixel. All of it is drawing.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40 and 47 to 52 and `apps/viking/tools/review/o52/after.md`.
- `git fetch origin`; `git checkout --no-track -b places-in-rectangles origin/main`. First
  commit: this order, as `docs/games/orders/53-the-places-in-rectangles.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o53/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003 and 0055 stand. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical with
  `origin/main`; the maze's runs and ghost replay identical. Front page 28 of 28 (so
  nothing the front page shares from the kit may change its pictures). First script under
  60 kB (56,026 bytes now) and no larger than now by more than 200 bytes.
- If a change does not read better than what it replaces, in place at phone size, keep the
  old and say so.

## 1. Slottet's public buildings

Stortinget, the theatre and the University along the 17 May street, beside the new town
houses and palace: each as one piece of the props kit as order 52 did (and as cheap or
cheaper a frame), stone or brick with its ramp and light from the top left, columns with
bases and capitals, windows that do not repeat as one grid, cornices, roofs, steps. Any
statue in front is a plain bronze figure on a plinth, nobody's likeness, no name on it.
Ledges stay where the map has them, to the pixel.

## 2. Akerselva

The level with most left in rectangles: the T-bane's glass, the workshop, the chimneys,
the dam, the silo, the smithy, the bridges, the flume and Vaterland's houses. Old
industry on the calm side: red brick with its courses and arched iron windows, a
chimney's bands and soot, timber and wet stone, the silo's concrete with its weather
stains. The wheel and the logs are already per pixel: leave them, and bring the rest up
to them.

## 3. Smaller ones, each finished before the next

- Bygdøy: the museum halls' walls (Fram's hall, the Kon-Tiki hall, the viking ship hall),
  the boathouse;
- Rådhuset: the ferry terminal on the quay (a harbour kiosk of painted planks);
- Ekeberg: the trestle (a riveted girder on braced legs) and the stone gate;
- Korketrekkeren: the gap's sides and Midtstuen's shelter;
- Vigelandsparken: the rose garden's hedge and beds;
- Gamle Oslo's one modern block stays as it is, and Gamle Oslo's houses and Langkaia's
  own drawing are not this order (ADR 0014; the first script).

Each keeps its place, its ledges and doors to the pixel, and what he stands on, rides or
goes through says so by its drawing (orders 37 and 39's rules). Each shown before and
after at four times size and in place at 390 x 844 and 844 x 390 by day and under its
level's sky.

## 4. Mark the table again

`apps/viking/tools/review/o53/after.md`: order 52's table with this order's rows marked
again, every remaining 2 named with why it stays.

Cost: no place more than +60 rectangles a frame at 390 x 844, kept and copied where it
holds still (ADR 0036). Nothing new moves with reduced motion.

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next";
lessons; resources); an ADR's amendment where a decision changed (ADR 0051 if a set
piece's rule did); `apps/viking/tools/review/o53/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o53/figures/`; say which sheets
changed and which are new.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean; the first script's bytes; the viking
  suite's time against `origin/main` the same hour (add no more than 5 s).
- Front page 28 of 28; run files and the maze's runs as said above; pictures of every
  level differ from `origin/main` only where a redrawn thing stands, each named.

## If you cannot do all of it

Order: item 1; item 2; item 3 in the order written; item 4 for what was done. Each thing
finished properly before the next. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Pictures in `~/.cache/claude-scratch-larshansen/o53/shots/`: each thing before and
   after at four times size and in place.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
