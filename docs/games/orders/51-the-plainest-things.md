# Order 51: the plainest things

Written 29 November 2026, after order 50. Lars has still not played: no route, box, speed,
timing, hearts, enemy placement or word changes. His standing word of 17 November: "keep
looking for more assets that should have increased details. and consider them with the
rest of the game. interaction, fit, thematics, etc." and of 28 November: "more detail on
the character anyway" and the theme of ADR 0058 (calm, quaint, Nordic-national-romantic
Oslo against loud neon glamour). Orders 38 to 40 redrew the figures; orders 26 to 28 and
43 to 46 the ground, the props and the far views; orders 47 to 50 the faces, the theme and
the glamours. This order looks once across everything drawn for what is now the plainest
beside its neighbours, and redraws that. All of it is drawing.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0058), orders 26 to
  28, 38 to 40 and 47 to 50 and their `apps/viking/tools/review/oNN/after.md`.
- `git fetch origin`; `git checkout --no-track -b plainest-things origin/main`. First
  commit: this order, as `docs/games/orders/51-the-plainest-things.md`. Commit as you go.
  Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o51/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003 and 0055 stand. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. Write only plain text into docs (no control characters).
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical with
  `origin/main`; the maze's runs and ghost replay identical. Front page 28 of 28 (so
  nothing the front page shares from the kit may change its pictures). First script under
  60 kB (56,014 bytes now) and no larger than now by more than 200 bytes.
- If a change does not read better than what it replaces, in place at phone size, keep the
  old and say so.

## 1. Look first: one table of everything drawn

With the figures tool's sheets (all of them: him, invaders, bosses, carriers, thrown
things, things picked up, company, props, the maze's) and pictures of every level's own
set pieces in place (its buildings, vehicles, machines, signs, doors, the things he stands
on and goes through) at 390 x 844, by day and under its sky: write
`apps/viking/tools/review/o51/before.md`, a row a thing or a group of like things:

- how much is drawn in it (tones of its ramp used, marks that say what it is made of and
  what it is, light from the top left) beside what stands next to it in play;
- whether it fits its place and the theme (ADR 0058: on the calm side wood, stone, wool,
  snow, water, things a little older than today; on Loki's side neon, chrome, sequins);
- whether what he does with it shows (a thing he can stand on, ride, push, pick up or go
  through says so by its drawing: order 37 and 39's rules);
- a mark from 1 to 3, and a ranking of the 3s and the worst 2s.

## 2. Redraw from the top

From the top of the ranking, as many as can be done well (expect ten to fifteen things),
by the methods of orders 38 to 40 and 26 to 28: GRAIN.md's ramps, light from the top
left, its material's marks, one or two details of its place and of the theme, glammed and
natural where it has both; each keeps its box, frames' count, timing, speed and behaviour
and every colour rule (ADR 0044's warning red, the paint, the roles; the tests of orders
37 to 50). Each shown before and after at four times size and in place at 390 x 844 by
day and under its sky.

Cost: no place more than +60 rectangles a frame at 390 x 844, kept and copied where it
holds still (ADR 0036). Nothing new moves with reduced motion.

## 3. One small thing left from order 50

Upright at 360 x 640 with a notch, the opening card's button sits 2 px under the card's
foot. Mend it in the viking page's stylesheet for that case only (a short upright screen
with a safe-area inset); every other upright picture byte-identical; show before and
after.

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next";
lessons; resources); `apps/viking/tools/review/o51/` (`before.md`, `after.md` with the
table again and every 3 that remains named with why). LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o51/figures/`; say which sheets
changed.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean; the first script's bytes; the viking
  suite's time against `origin/main` the same hour (add no more than 5 s).
- Front page 28 of 28; run files and the maze's runs as said above; pictures of every
  level differ from `origin/main` only where a redrawn thing stands, each named.

## If you cannot do all of it

Order: item 1 for everything; item 3; item 2 from the top, each thing finished properly
before the next. Docs for what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why. Your ranking and what you redrew.
2. Pictures in `~/.cache/claude-scratch-larshansen/o51/shots/`: each thing before and
   after at four times size and in place.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
