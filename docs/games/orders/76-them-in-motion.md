# Order 76: them, in motion

Written 8 December 2026, after order 75. Order 73 gave him his own poses for the snappy
body's pace; orders 38 and 39 marked every other figure standing still on a table.
Nobody has yet looked at how the enemies and the bosses MOVE: their cycles, their
turns, their wind-ups, how each goes when he stomps it, beside a man who is now a
quarter faster. Lars's standing word of 17 November: "keep looking for more assets
that should have increased details. and consider them with the rest of the game.
interaction, fit, thematics, etc."; on 28 November, enemies of the place's own: "yes,
draw them". This order is drawing only. It changes NO box, speed, timing, count of
steps a wind-up or a tell lasts, placement, heart, rule of play, word or sound, and no
number of either body. Do it well and stop.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, history, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 75 (order 73 and `apps/viking/tools/review/o73/` above all, its method is this order's; orders 71 to 75 and ADR 0059; orders 18, 23, 38, 39 and 47 for the enemies' frames, `apps/viking/src/alive/foes.ts`, `figures.ts`, `death.ts` and `render/feel.ts`; order 69's walk, `o69/walk.md`, for the method; orders 23 to 25 and 38 to 40 and GRAIN.md for his frames), orders 51 to 53, 58, 67 and 68 and their `apps/viking/tools/review/oNN/before.md` and `after.md` (the method and the last marks), orders 54 to 56 and ADR 0051 above all (what answers him, the resting rule, order 65's signs, flags and cannons), orders 41, 42 and 50 (the cards and the safe area), order 29 and ADR 0052 (the encore), orders 44 to 46 and their `apps/viking/tools/review/o45/` and `o46/` (the upright view; ADR 0043 the camera), the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and order 34, ADR 0055 and `apps/viking/tools/review/o34/after.md` (the encore's tune), orders 23 to 25 and 29 where they added sounds, `packages/pixelkit/src/sfx.ts`, `apps/viking/src/game/tune.ts` and `tune.test.ts`, `render/feel.ts` (where sounds are asked for), the maze's `nomusic.test.ts`, and `resources.md`'s "Hearing the encore's tune", orders 36 and 37 and ADR 0056 (the maze), the orders and ADRs of the map and of the cards (find them in start-here's table).
- `git fetch origin`; `git checkout --no-track -b them-in-motion origin/main`. First
  commit: this order, as `docs/games/orders/76-them-in-motion.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o76/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003, 0055 and 0059 stand: neither body's numbers change, nor the three rules for the world's flights. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Run files, the maze's runs, the front page and the first script: as "Measures that must
  hold" says below; this order changes them under neither body.
## 1. Mark them moving

Every enemy kind and every boss, the encore's Loki and the mound's raven among them, in
its glamour and its natural look (`?debug&natural`): a strip of its move cycle, its idle,
its turn, its wind-up or tell, its hit or stomp and its death, at four times size, and
the same in place at 390 x 844 beside him running with the snappy body. Mark each 1 to 3
by order 51's method, for motion only: does it move as the creature or the machine it
is (weight, a foot that holds, a wing that beats, a head that leads a turn), can its
facing and its tell be read in the time the snappy body gives, does it go out as itself
when beaten. Rank them. `apps/viking/tools/review/o76/before.md`.

## 2. Redraw the stiffest

From the top of the ranking, each finished before the next, as frames (GRAIN.md's way
3) or pieces kept and copied. Where it is missing and would read: a turn (one or two
frames, shown only while the enemy's own facing has just changed, taking no step from
its behaviour); a stomp that is the kind's own (a bird flattens with feathers, a machine
dents) inside the page's three death frames and their time; an idle that is alive.
Rules that stand: its box, its feet on the ground a pixel a frame, its colours and ADR
0044's rules and the palette tests; ADR 0058 (the place's own creatures calm, the
invaders loud); a tell stays at least as readable as it is and lasts exactly as long;
with reduced motion nothing new moves and every tell is held as it is now. If a redraw
does not read better in place at phone size, keep the old and say so.

## 3. With him

Where the two meet: his stomp on each kind and each kind's hit on him, a strip each
under the snappy body, looked at for a frame where the two drawings disagree (he lands
on air, the enemy vanishes a frame early or late, the death drawn over him). Mend by
drawing or by draw order only; anything that would need a rule, a box or a time is
written down for Lars, not changed.

## 4. Mark it again

`apps/viking/tools/review/o76/after.md`: the table of item 1 marked again, each change
with how to undo it, what stays at 2 or 3 and why. Cost: no place more than +20
rectangles a frame at 390 x 844 (ADR 0036).

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next" (take out each line this order closes); history.md is the planner's on merge;
lessons; resources); GRAIN.md and DESIGN.md where the enemies' and bosses' frames are described; an amendment to ADR 0059 only if something of it was made more exact (no decision of it changes); `apps/viking/tools/review/o76/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o76/figures/`; say which sheets
changed and which are new.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean.
- The front page 28 of 28 byte-identical, `apps/landing` untouched and its tests green.
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical
  with `origin/main` under the classic body AND under the snappy body (order 71's
  reference, `o71/levels.md`'s sums): no body, level or rule of play changes.
- Every sound `tools/hear.ts` measures identical (`--check`). Pictures of the order 51 walk
  identical but where a figure this order redrew stands, each named.
- The maze's runs and ghost replay identical (the maze is not touched).
- First script under 60 kB (56,691 bytes now) and no larger than now by more than 200
  bytes.
- The viking suite's time against `origin/main` the same hour: add no more than 10 s.

## If you cannot do all of it

Order: item 1; item 2 from the top of its ranking; item 3; item 4. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Each item before and after, with its numbers; pictures under `~/.cache/claude-scratch-larshansen/o76/shots/`.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
