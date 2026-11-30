# Order 56: loose ends, and one page for Lars

Written 30 November 2026, after order 55. Lars has still not played: no route, box, speed,
timing, hearts, enemy placement or word changes. His standing word of 17 November: "keep
looking for more assets that should have increased details. and consider them with the
rest of the game. interaction, fit, thematics, etc." and the theme of ADR 0058 (calm,
quaint, Nordic-national-romantic Oslo against loud neon glamour). Orders 51 to 55 redrew
what stood plain and gave the levels things that answer him. This is a small order: it
ties the loose ends those orders named, and it writes the one page Lars will need when he
is back, because sixteen orders have each ended in a list "for Lars to judge" and nobody
can read sixteen lists. Do it well and stop.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 55, the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and `apps/viking/tools/review/o55/` (all its files).
- `git fetch origin`; `git checkout --no-track -b loose-ends origin/main`. First
  commit: this order, as `docs/games/orders/56-loose-ends.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o56/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003 and 0055 stand. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical with
  `origin/main`; the maze's runs and ghost replay identical. Front page 28 of 28 (so
  nothing the front page shares from the kit may change its pictures). First script under
  60 kB (56,011 bytes now) and no larger than now by more than 200 bytes.
- If a change does not read better than what it replaces, in place at phone size, keep the
  old and say so.

## 1. No answer beside a thing to take or to fear

Order 55 moved its own birds away from coins by a scratch script (`o55/bin/near.ts`) and
left order 54's jackdaws and sparrows near coins at Akershus and Rådhuset. Make it a
test in `alive/answers.test.ts`, sharing a walk already made: no answer's resting place
(a bird, a duck, a lifted flag) stands within a distance you measure and justify of a
coin, a pickup, a door's mark or an enemy's starting place, in any level. Shown to fail
on a planted fault. Then move what fails it (the answer moves; never the coin, the door
or the enemy). Before and after for each move.

## 2. Holmenkollen's footprints

Order 55 darkened them and the planner still found them faint at phone size. Decide by
looking at 390 x 844 and 844 x 390 with him walking and after he has gone: either they
read as a line of prints behind him (larger, paired left and right at his stride, a rim
of light on the far edge, fading after some seconds), or they come out. Show the trial
either way.

## 3. The suite's seconds

Order 55 added 5.7 s to the viking suite: the answers test plays six more routes, and the
reduced-motion test runs about 5 s slower in company than alone, cause not found. Find
it (what is shared or rebuilt between files: a recorder, a kept canvas, a level built
again) and mend it at the root; the answers test should share a walk or a recorder
already made (`render/fields.ts`). Say the suite's time before and after, three runs
each, the same hour. No test is weakened or removed to get there.

## 4. Stortinget's and Bjørvika's answer, if one fits

Order 55 named a newspaper's page on Stortinget's platform as needing a kind of its own
(a sheet a few pixels wide that lifts and settles in his dash's wind, the page's grey
against the pale platform by a dark edge), and found nothing for Bjørvika. Try one for
each (Bjørvika: a tarpaulin's corner on a pallet that flaps as he passes, or a gull off
a crane's rail, if the level's own warnings allow). If it does not read in place, leave
it out and say so. Order 54's rules and tests hold.

## 5. One page for Lars

Write `docs/games/handbook/for-lars.md`: the one page he reads when he is back, plain
text, short lines, readable on a phone in a terminal. Gather every "for Lars to judge",
"only a person can judge" and open question from the hand-backs and `after.md` files of
orders 21 to 56, `conversations.md`'s "Questions waiting for Lars" and the roadmap, and
sort them so he can do it with the game in his hand:

- First, five lines: what changed while he was away, in his words not ours.
- Then the questions only he can answer that block something (each one line, with the
  default that stands if he says nothing). Copy these from `conversations.md` as they
  stand; do not reword what he is asked to decide and do not add any decision of your
  own.
- Then a walk through the game in play order (line 1's levels, then the others, the
  encore, the maze), a level a short block: what to look at there and the one or two
  yes/no questions for it ("do the bells still sparkle?"), each with the order that
  made it so a later planner can find it.
- Then things to check once, anywhere: on a real phone (touch, the notch, turning it),
  with sound on, with reduced motion.
- Then how to answer: any words, in any order; and how to undo a thing he dislikes (the
  order's number is enough).

Where two orders asked the same thing, ask once. Where a later order settled a doubt,
leave it out. Nothing personal about him goes in (the repository is public); no
question is invented that no order asked. Link it from the handbook's README,
start-here and the roadmap's "Questions waiting for Lars".

Cost: no place more than +40 rectangles a frame at 390 x 844, kept and copied where it
holds still (ADR 0036). Nothing new moves with reduced motion.

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next";
lessons; resources); an ADR's amendment where a decision changed (ADR 0051 if a set
piece's rule did); `apps/viking/tools/review/o56/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o56/figures/`; say which sheets
changed and which are new.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean; the first script's bytes; the viking
  suite's time against `origin/main` the same hour (it must not be slower than now; item 3 should make it faster).
- Front page 28 of 28; run files and the maze's runs as said above; pictures of every
  level differ from `origin/main` only where a redrawn thing stands, each named.

## If you cannot do all of it

Order: items 1, 2, 3, 4, 5. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Pictures in `~/.cache/claude-scratch-larshansen/o56/shots/`: each thing before and
   after at four times size and in place.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
