# Order 74: the snappy game, walked

Written 8 December 2026, after order 73. Since 7 December the viking game plays the
snappy body by default (ADR 0059; orders 71 to 73: the body, the sounds and the hand,
his poses). Every proof is green and nobody has seen it: Lars has not played, and no
round has looked at the whole game as it now plays. He is back soon and will play it
with the snappy body first. This order walks every place with the snappy body and
his new poses, looking for what is plainly broken or ugly, mends the small things,
and brings the two documents he reads first up to date. It changes NO number of
either body, no level, no rule of play; a word only in the docs. Do it well and stop.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, history, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 73 (71 to 73 and ADR 0059 and `apps/viking/tools/review/o71/`, `o72/` and `o73/` above all; order 69's walk, `o69/walk.md`, for the method; orders 23 to 25 and 38 to 40 and GRAIN.md for his frames), orders 51 to 53, 58, 67 and 68 and their `apps/viking/tools/review/oNN/before.md` and `after.md` (the method and the last marks), orders 54 to 56 and ADR 0051 above all (what answers him, the resting rule, order 65's signs, flags and cannons), orders 41, 42 and 50 (the cards and the safe area), order 29 and ADR 0052 (the encore), orders 44 to 46 and their `apps/viking/tools/review/o45/` and `o46/` (the upright view; ADR 0043 the camera), the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and order 34, ADR 0055 and `apps/viking/tools/review/o34/after.md` (the encore's tune), orders 23 to 25 and 29 where they added sounds, `packages/pixelkit/src/sfx.ts`, `apps/viking/src/game/tune.ts` and `tune.test.ts`, `render/feel.ts` (where sounds are asked for), the maze's `nomusic.test.ts`, and `resources.md`'s "Hearing the encore's tune", orders 36 and 37 and ADR 0056 (the maze), the orders and ADRs of the map and of the cards (find them in start-here's table).
- `git fetch origin`; `git checkout --no-track -b snappy-walked origin/main`. First
  commit: this order, as `docs/games/orders/74-the-snappy-game-walked.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o74/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003, 0055 and 0059 stand: neither body's numbers change, nor the three rules for the world's flights. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Run files, the maze's runs, the front page and the first script: as "Measures that must
  hold" says below; this order changes them under neither body.
## 1. Walk it, snappy

With the snappy body and each level's snappy route (`ROUTES=snappy`, `?debug&auto`,
the harness stepped by hand), every level of both lines, the encore, the map and the
mound's entrance: at 390 x 844 and 844 x 390, pictures at every set piece and at every
moment the body's pace could show a fault, and one step a frame through each of these
wherever a level has them: boarding and leaving each kind of carrier; each launcher,
drum and bounce (the world's flight beside his own jump); a stomp; a hit; the dash
through what it breaks or passes; a door; a bench; a flag; the rune and its card;
ice, a belt, the inrun, the sledge; wind; water. Look for: a pose that pops or shows
the wrong way round; him drawn inside ground, a wall or a carrier for a step; his
shadow or dust away from his feet; the camera jerking, or him nearer the screen's
edge than a tile and a half; a sound asked for twice in a step or on a step nothing
happens (count with `tools/hear.ts`); a sign, a talk panel or a card he outruns
before it can be read (how many steps each is on screen at a full run, classic
against snappy: under one second is a fault to name, not to mend, since levels do
not change); anything of orders 54 to 56 (what answers him) that he now passes too
fast to set off, or sets off behind him. Write `apps/viking/tools/review/o74/walk.md`:
a row a level, each fault with its picture's name, marked mended here, for Lars, or
left with why.

## 2. Mend the small things

What item 1 finds that is drawing, timing of a drawing, a sound's count or the
camera's ease, each shown before and after. Nothing that would move a run file.
And three things found by earlier rounds:

- with the gold feather the knit's white turns gold with the pompom (order 73: both
  are the same white, the kit's `dressed` recolours by colour): the knit keeps its
  white, in the viking page's own drawing or by a default that leaves the front page
  as it is; shown before and after;
- the sledge's lean flickers pose to pose with its slope (order 73): held steady, a
  lean changes only after the slope has been another for three steps;
- the arrival from the front page swallows a jump for its 70 steps (order 72 took the
  keeping out for ten bytes): look whether it can be had back within the first
  script's room; if not, leave it and say so.

## 3. The two documents he reads first

- `docs/games/handbook/while-you-were-away.md`: its date line and "Everywhere" brought
  up to 8 December with orders 72 to 74 in his words (what he would see and hear:
  footsteps with his feet, a tap never lost, a jump through a door, his poses), no
  longer than now by more than five lines.
- `docs/games/handbook/for-lars.md`: the first item still right (the four addresses
  come up as named); under it at most two lines for orders 73 and 74's judgements
  (his poses; whatever item 1 leaves for him); the file no longer than now by more
  than four lines; all its addresses checked with `tools/links.ts`.
- `from-a-phone.md` and HANDOVER true for the two bodies (how to ask for each).

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next" (take out each line this order closes); history.md is the planner's on merge;
lessons; resources); GRAIN.md and DESIGN.md where his frames are described; an amendment to ADR 0059 only if something of it was made more exact (no decision of it changes); `apps/viking/tools/review/o74/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o74/figures/`; say which sheets
changed and which are new.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean.
- The front page 28 of 28 byte-identical, `apps/landing` untouched and its tests green.
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical
  with `origin/main` under the classic body AND under the snappy body (order 71's
  reference, `o71/levels.md`'s sums): no body, level or rule of play changes.
- Every sound `tools/hear.ts` measures identical (`--check`). Pictures of the order 51 walk
  identical but where a mend of item 2 shows, each named.
- The maze's runs and ghost replay identical (the maze is not touched).
- First script under 60 kB (56,618 bytes now) and no larger than now by more than 200
  bytes.
- The viking suite's time against `origin/main` the same hour: add no more than 10 s.

## If you cannot do all of it

Order: item 1 for every level; item 3; item 2 from the worst fault down. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Item 1's list of faults with a picture each; pictures under `~/.cache/claude-scratch-larshansen/o74/shots/`.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
