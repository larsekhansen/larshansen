# Order 77: the bosses, in motion

Written 8 December 2026, after order 76. Order 76 marked how every enemy and boss
moves and redrew what the small ones shared (the stomp, the turn, what struck him). It
left the bosses as they were: the troll and the plough at 2, because each mirrors in
one step as it backs off and a turn there is a drawing of its own; and one strip it
could not stage (the salmon's stomp). This order takes those up and brings the page
for Lars up to date. Drawing only: NO box, speed, timing, count of steps of a tell or
a phase, placement, heart, rule of play, word or sound, and no number of either body.
It is a small order. Do it well and stop.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, history, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 76 (order 76 and `apps/viking/tools/review/o76/` above all, both files: its method and its tools are this order's; order 73; orders 71 to 75 and ADR 0059; orders 18, 23, 38, 39 and 47 for the enemies' frames, `apps/viking/src/alive/foes.ts`, `figures.ts`, `death.ts` and `render/feel.ts`; order 69's walk, `o69/walk.md`, for the method; orders 23 to 25 and 38 to 40 and GRAIN.md for his frames), orders 51 to 53, 58, 67 and 68 and their `apps/viking/tools/review/oNN/before.md` and `after.md` (the method and the last marks), orders 54 to 56 and ADR 0051 above all (what answers him, the resting rule, order 65's signs, flags and cannons), orders 41, 42 and 50 (the cards and the safe area), order 29 and ADR 0052 (the encore), orders 44 to 46 and their `apps/viking/tools/review/o45/` and `o46/` (the upright view; ADR 0043 the camera), the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and order 34, ADR 0055 and `apps/viking/tools/review/o34/after.md` (the encore's tune), orders 23 to 25 and 29 where they added sounds, `packages/pixelkit/src/sfx.ts`, `apps/viking/src/game/tune.ts` and `tune.test.ts`, `render/feel.ts` (where sounds are asked for), the maze's `nomusic.test.ts`, and `resources.md`'s "Hearing the encore's tune", orders 36 and 37 and ADR 0056 (the maze), the orders and ADRs of the map and of the cards (find them in start-here's table).
- `git fetch origin`; `git checkout --no-track -b bosses-in-motion origin/main`. First
  commit: this order, as `docs/games/orders/77-the-bosses-in-motion.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o77/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003, 0055 and 0059 stand: neither body's numbers change, nor the three rules for the world's flights. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Run files, the maze's runs, the front page and the first script: as "Measures that must
  hold" says below; this order changes them under neither body.
## 1. The troll's and the plough's turns

Each its own drawing, in its level's file, by GRAIN.md's ways: one or two in-between
frames shown only on the steps just after its facing changes (as order 76's turn: old
facing first, then new), with the weight the thing has: the troll's head and shoulders
lead and the body follows; the plough's blade swings and its snow shifts. No step of
any tell, phase or pause moves: the fights' run files prove it. With reduced motion it
turns in a step as now. Each undone in one line. Shown before and after as strips at
four times size and in place at 390 x 844 and 844 x 390, glammed and natural. If a
turn does not read better in place, keep the old and say so.

## 2. Every boss, hit and beaten, with him

The four bosses and the encore's Loki, under the snappy body, a step at a time: the
step he hits it, the steps it is hurt, the step it hits him (order 76's `struck`: is
what a boss throws drawn where it struck him, as an enemy's now is?), and its going
out. Look for a frame where the drawings disagree (he lands on air, a thing vanishes
before it has hit, the boss drawn over him or its words). Mend by drawing or draw order
only; what would need a rule, a box or a time is written down for Lars, not changed.
Loki's look and the story's limits are not this order's.

## 3. The salmon's stomp

Stage it properly (order 76 could not) and look: does its stomp read as the fish's
own? Mend by drawing if not.

## 4. The page for Lars

`docs/games/handbook/while-you-were-away.md` brought to 8 December with orders 75 to
77, a line each where he would see it playing, in the page's own manner and no longer
than 132 lines; `for-lars.md` checked for orders 75 to 77 (each question once, each
address working with `tools/review` own check). `apps/viking/tools/review/o77/after.md`:
what was done, each undo, the marks of order 76's table for these rows again.
Cost: no place more than +10 rectangles a frame at 390 x 844 (ADR 0036).

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next" (take out each line this order closes); history.md is the planner's on merge;
lessons; resources); GRAIN.md and DESIGN.md where the enemies' and bosses' frames are described; an amendment to ADR 0059 only if something of it was made more exact (no decision of it changes); `apps/viking/tools/review/o77/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o77/figures/`; say which sheets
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
- First script under 60 kB (56,707 bytes now) and no larger than now by more than 200
  bytes.
- The viking suite's time against `origin/main` the same hour: add no more than 10 s.

## If you cannot do all of it

Order: item 1; item 2; item 3; item 4. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Each item before and after, with its numbers; pictures under `~/.cache/claude-scratch-larshansen/o77/shots/`.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
