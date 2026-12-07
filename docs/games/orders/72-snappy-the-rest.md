# Order 72: snappy, the rest

Written 7 December 2026, after order 71. Lars's relayed words of 7 December
(`conversations.md`): "tighten up controls and movement to it feels more snappy.
inspiration is silksong for this, which is super snappy and responsive and fast." Order
71 gave him the snappy body (ADR 0059) and left the world as it is. He has not played
it yet. This order does what is still inside those words and needs no decision of his:
the game's own players learn the snappy body, what answers him keeps his new pace, and
his hand is measured from the finger to the body. It changes NO number of either body,
no level, no rule of play, and none of ADR 0059's three rules for the world's flights:
"more, less or back" and retuning the world wait for him. Do it well and stop.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, history, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 71 (71 and ADR 0059 and `apps/viking/tools/review/o71/` above all: `after.md`, `feel.md`, `levels.md`), orders 51 to 53, 58, 67 and 68 and their `apps/viking/tools/review/oNN/before.md` and `after.md` (the method and the last marks), orders 54 to 56 and ADR 0051 above all (what answers him, the resting rule, order 65's signs, flags and cannons), orders 41, 42 and 50 (the cards and the safe area), order 29 and ADR 0052 (the encore), orders 44 to 46 and their `apps/viking/tools/review/o45/` and `o46/` (the upright view; ADR 0043 the camera), the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and order 34, ADR 0055 and `apps/viking/tools/review/o34/after.md` (the encore's tune), orders 23 to 25 and 29 where they added sounds, `packages/pixelkit/src/sfx.ts`, `apps/viking/src/game/tune.ts` and `tune.test.ts`, `render/feel.ts` (where sounds are asked for), the maze's `nomusic.test.ts`, and `resources.md`'s "Hearing the encore's tune", orders 36 and 37 and ADR 0056 (the maze), the orders and ADRs of the map and of the cards (find them in start-here's table).
- `git fetch origin`; `git checkout --no-track -b snappy-rest origin/main`. First
  commit: this order, as `docs/games/orders/72-snappy-the-rest.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o72/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003, 0055 and 0059 stand: neither body's numbers change, nor the three rules for the world's flights. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Run files, the maze's runs, the front page and the first script: as "Measures that must
  hold" says below; this order changes them under neither body.
## 1. The game's own players learn the snappy body

Order 71's scripted routes and sloppy players replay plans made for the classic body, so
four routes are excepted (`SNAPPY_ROUTES` in `levels/levels.test.ts`: Radhuset does not
clear, Holmenkollen passes its third flag, Akerselva and Gamlebyen lose hearts) and the
sloppy table says how well old plans fit, not how hard the levels are.

- Give every level and the encore a scripted route for the snappy body that holds every
  assertion the classic route holds (clears, every flag, the rune, the feather's route
  where there is one, no heart lost where the classic route loses none). Where a route
  can be shared by both bodies, share it; where not, a snappy route beside the classic
  one, the classic one untouched (its run files must not move). `SNAPPY_ROUTES` ends
  empty; if a level truly cannot be held to an assertion with the snappy body, that is a
  finding: say so first in the hand-back and leave the level alone.
- The sloppy players (seeds 201 to 260, at 2 and 4 steps of error) on the snappy routes:
  a table a level beside the classic body's on its own routes: clears of 120, hearts a
  run, median time. This is the first honest measure of how much easier the faster body
  makes each level. Write it into `apps/viking/tools/review/o72/levels.md` with, a
  level, the one or two places where the difference comes from.
- The recorded snappy run files of order 71 (the old plans) stay the reference for "the
  body did not change" and stay byte-identical; the new routes' run files are a second
  reference, named apart, with how to take them in the playbook.

## 2. What answers him keeps his pace

Everything the game shows and sounds in answer to him was timed for the classic body.
Go through each (the list is `render/feel.ts`, `alive/`, the figure's frames in the
kit and the page) and write a table in `apps/viking/tools/review/o72/answers.md`: what
it is, what clock it runs on (steps, distance, the event's own step), and whether it
is late or out of pace with the snappy body. Mend what is, for the snappy body, and
leave the classic body's pictures and sounds as they are:

- footsteps sound every 14 steps whatever he does (order 71 found it): by his stride
  (distance), so they fall with his feet with either body; with the classic body at a
  full run they fall where they fell (show it with `tools/hear.ts`);
- the run's frames, dust at take-off and landing, the landing's squash, the turn: each
  begins on the step of the key or the landing, never a step later, and none outlasts
  the motion it belongs to (a landing's squash still playing when he is a tile on);
- a turn at a full run: the snappy body turns in 3 steps; if nothing shows it, a small
  puff of dust at his heel on the step he turns on the ground at a run (snappy body
  only; nothing with reduced motion; within order 54's cost);
- the dash: its trail and sound by its 8 steps, not 10;
- the camera: order 71 measured his place on screen at a run, a turn and a dash; add
  the worst case (a turn right after a dash, upright at 360 x 640) and say whether he
  ever comes within a tile and a half of the screen's edge he is running toward; mend
  only if he does, and only for the snappy body;
- `feel.ts`'s `leaving()` (drawing) still asks a carrier's rounded place (order 71
  found it): ask its timetable, as `resting` does; pictures identical where it stood
  still anyway, the differences named.

No word, level or rule changes. Cost a frame as it is, or less.

## 3. His hand, measured

Order 71 found no step lost between keys, pad or button and the body, and one thing
not mended: a direction tap shorter than a step (under 17 ms) can be missed, in the
kit's `intentFrom`, which is the front page's too.

- In the viking page alone (the kit's function and the front page untouched): a
  direction pressed and let go between two steps still counts for the next step, as a
  jump press already does. A test that fails without it.
- Measure, in steps and by reading the code path with a test each, from the event to
  the body's first changed number: key down; the touch pad's pointer down, a slide
  from left to right across it, and a second finger on the jump button while the first
  holds a direction; the jump button let go (the short hop); a press during a card's
  closing, the map's door, a respawn and a talk panel (where a press is swallowed, how
  long, and whether it should be). Table in `apps/viking/tools/review/o72/hand.md`.
- Anything that waits for a `click` where a pointer down would do, any listener that
  lets the browser wait (a missing `touch-action`, a passive listener that should
  prevent the default, a double-tap zoom on the pad or the button): find and mend, in
  the viking page.
- The jump remembered across what swallows it: a jump pressed in the last 8 steps of a
  respawn's or a door's wait is taken on the first step he has control (the body's own
  buffer says 8); if it is not so now, make it so for the snappy body only, with a
  test, and say what it changed in the snappy run files (it must change nothing: the
  players do not press then; if it does, leave it and say so).

## 4. For Lars, when he has played: what retuning would be (a document, nothing built)

`apps/viking/tools/review/o72/retune.md`, two pages at most, in plain words for a phone:
from item 1's table and order 71's `levels.md`, the three or four ways the world could
follow the faster body (the world's flights by K; carriers, enemies and timed things by
K; only the places item 1 shows much easier; nothing), what each would cost in rounds
and what it would do to the classic body. No recommendation is built. One line in
`for-lars.md` under its first item pointing at it; `for-lars.md` no longer than it is
by more than three lines.

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next" (take out each line this order closes); history.md is the planner's on merge;
lessons; resources); an amendment to ADR 0059 where something of it was made more exact (no decision of it changes); `apps/viking/tools/review/o72/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o72/figures/`; say which sheets
changed and which are new.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean.
- The front page 28 of 28 byte-identical, `apps/landing` untouched and its tests green.
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical
  with `origin/main` under the classic body AND under the snappy body (order 71's
  reference, `o71/levels.md`'s sums): no body, level or rule of play changes.
- With the classic body every picture of the order 51 walk identical, and every sound
  `tools/hear.ts` measures identical (`--check`), but where item 2 says otherwise, each
  named.
- The maze's runs and ghost replay identical (the maze is not touched).
- First script under 60 kB (56,434 bytes now) and no larger than now by more than 200
  bytes.
- The viking suite's time against `origin/main` the same hour: add no more than 15 s; the
  snappy routes of item 1 replace the four excepted ones, they do not double the work.

## If you cannot do all of it

Order: item 1; item 2; item 3; item 4. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. The tables of items 1 and 3; any pictures under `~/.cache/claude-scratch-larshansen/o72/shots/`.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
