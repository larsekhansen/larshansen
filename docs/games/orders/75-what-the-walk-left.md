# Order 75: what the walk left

Written 8 December 2026, after order 74. Order 74 walked the whole game with the
snappy body (`apps/viking/tools/review/o74/walk.md`) and left a few things it could
not mend within its rule (no rule of the page changes). They follow from making him
faster on Lars's word of 7 December, so they are mended here, each small, each for
both bodies unless said, each one line to undo. This order changes NO number of
either body, no level, no rule of play and no word. Do it well and stop.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, history, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 74 (71 to 74 and ADR 0059 and `apps/viking/tools/review/o71/` to `o74/` above all, `o74/walk.md` first; order 69's walk, `o69/walk.md`, for the method; orders 23 to 25 and 38 to 40 and GRAIN.md for his frames), orders 51 to 53, 58, 67 and 68 and their `apps/viking/tools/review/oNN/before.md` and `after.md` (the method and the last marks), orders 54 to 56 and ADR 0051 above all (what answers him, the resting rule, order 65's signs, flags and cannons), orders 41, 42 and 50 (the cards and the safe area), order 29 and ADR 0052 (the encore), orders 44 to 46 and their `apps/viking/tools/review/o45/` and `o46/` (the upright view; ADR 0043 the camera), the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and order 34, ADR 0055 and `apps/viking/tools/review/o34/after.md` (the encore's tune), orders 23 to 25 and 29 where they added sounds, `packages/pixelkit/src/sfx.ts`, `apps/viking/src/game/tune.ts` and `tune.test.ts`, `render/feel.ts` (where sounds are asked for), the maze's `nomusic.test.ts`, and `resources.md`'s "Hearing the encore's tune", orders 36 and 37 and ADR 0056 (the maze), the orders and ADRs of the map and of the cards (find them in start-here's table).
- `git fetch origin`; `git checkout --no-track -b walk-left origin/main`. First
  commit: this order, as `docs/games/orders/75-what-the-walk-left.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o75/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003, 0055 and 0059 stand: neither body's numbers change, nor the three rules for the world's flights. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Run files, the maze's runs, the front page and the first script: as "Measures that must
  hold" says below; this order changes them under neither body.
## 1. A sign he outruns

A sign speaks only while he is within 28 px of it: at a full run 0.58 s with the
classic body and 0.47 s with the snappy one, too short to read. Where he stands, a
sign behaves as now. Once a sign has begun to speak, its words stay up for a time
that fits their length even if he runs on: no less than 1.5 s, and about 60 ms a
character beyond 20 characters, capped at 4 s; they follow the sign (not him), fade
as they do now, and give way at once to the next sign's words, a talk panel, a card
or a boss's words (never two texts at once: show the census of every route, both
bodies, both languages, at 390 x 844 and 844 x 390: no step with two, none with a
text under the bar or a button). With reduced motion: the same times, no fade's
motion beyond what there is. A table a level in `apps/viking/tools/review/o75/signs.md`:
each sign, its characters, the steps it showed along the snappy route before and
after. No word changes; `game/story.ts` is not touched. The line to undo it named.

## 2. The camera under Holmenkollen's jump, upright

As the level's floor drops under the jump the camera's first eased frame moves 26
CSS px at once at 390 x 844 (either body). Find why (ADR 0043's ease for the ground
ahead) and mend it so no frame moves more than the frame test allows elsewhere (24)
and he stays as far from the screen's edges as now; no other place's camera differs
by a pixel on any step (show it: every route, both bodies, both sizes). And make
`game/frame.test.ts` walk the snappy body too (order 74 measured it by hand: 15.1 px
at most), within the suite's time.

## 3. A landing's squash before the dip

Landing at a run from high, the standing squash shows for a step or two before
order 73's dip (20 times classic, 57 snappy along the routes): choose the pose on
the landing's own step from his speed across, so one of the two shows and never
both. Count before and after.

## 4. The shield in the wall

At Vigelandsparken the shield on his back is drawn into the wall he drops beside
(the shield's own drawing, since order 14): the same cut as the cape's
(`outOfWalls`), wherever he carries it. Before and after; count of steps.

## 5. Mark it

`apps/viking/tools/review/o75/after.md`: order 74's "for Lars" and "left" lists, each
line marked mended here, still his, or left with why. In `for-lars.md` take out the
line order 74 added about a sign's half second (it is mended) and add none; the file
no longer than now.

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next" (take out each line this order closes); history.md is the planner's on merge;
lessons; resources); GRAIN.md and DESIGN.md where his frames are described; an amendment to ADR 0059 only if something of it was made more exact (no decision of it changes); `apps/viking/tools/review/o75/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o75/figures/`; say which sheets
changed and which are new.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean.
- The front page 28 of 28 byte-identical, `apps/landing` untouched and its tests green.
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical
  with `origin/main` under the classic body AND under the snappy body (order 71's
  reference, `o71/levels.md`'s sums): no body, level or rule of play changes.
- Every sound `tools/hear.ts` measures identical (`--check`). Pictures of the order 51 walk
  identical but where a mend of this order shows, each named.
- The maze's runs and ghost replay identical (the maze is not touched).
- First script under 60 kB (56,619 bytes now) and no larger than now by more than 200
  bytes.
- The viking suite's time against `origin/main` the same hour: add no more than 10 s.

## If you cannot do all of it

Order: item 1; item 2; item 3; item 4; item 5. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Each item before and after, with its numbers; pictures under `~/.cache/claude-scratch-larshansen/o75/shots/`.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
