# Order 49: the tame glamours

Written 28 November 2026, after order 48. Lars has still not played, so no difficulty is
retuned: no route, box, speed, timing, hearts, enemy placement, and no word changes. Order
48 made his sentence ("the bad guys are glam, neon, lights, American, loud" against a calm,
quaint Oslo; ADR 0058) visible in five levels and put a test on it: every look's glammed
self differs from its natural self in at least half its pixels. It named four exceptions
and left one level. This order takes those up. It is a small order: do it well and stop.
All of it is drawing.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0040 tells, 0044 the warning red, 0050 the
  glamour, 0058), orders 38 to 40, 47 and 48, `apps/viking/tools/review/o48/` and
  `alive/natural.test.ts`.
- `git fetch origin`; `git checkout --no-track -b tame-glamours origin/main`. First commit:
  this order, as `docs/games/orders/49-the-tame-glamours.md`. Commit as you go. Do not
  push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Pictures go under
  `~/.cache/claude-scratch-larshansen/o49/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003 and 0055 stand. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. Write only plain text into docs (no control characters).
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical with
  `origin/main`; the maze's runs and ghost replay identical. Front page 28 of 28. First
  script under 60 kB (55,981 bytes now) and no larger than now by more than 200 bytes.
- If a change does not read better than what it replaces, in place at phone size, keep the
  old and say so.

## 1. The four exceptions

The fox (25 %), the cat (15 %), the wasp (33 %) and the ring-throwers (14 %) differ too
little between glammed and natural. For each, in every level it is met:

- give its glammed self a glamour of its own that reads at a glance at phone size and is
  plainly Loki's (neon, chrome, sequins, stage light: a mark, a mane, a collar, a trail),
  not just a recolour, while its natural self stays the calm animal or person it is;
- its tell stays in the warning red by ADR 0044 and reads as well as before (say the
  measure where a test holds one); nothing of the glamour comes near the warning red, the
  yellow paint or a role colour (the palette tests);
- its box, frames' count, timing, speed and behaviour are untouched;
- shown at four times size (the figures tool's sheet, before and after) and in place at
  390 x 844 by day and under each level's sky.

Then take each name off the exception list in `alive/natural.test.ts` where it now passes;
where one cannot honestly reach half (say why), keep it named with its new number.

## 2. Langkaia

Its glamour reads small, and it is the first script's level (so bytes are tight). Look at
what Loki has laid over the quay, the Opera's roof and the saunas, and make it read louder
within the byte limit above, or by moving a drawing into the lazy `feel` file where it is
not needed for the first frame (no pop-in: show it). If it cannot be done within the
limit, say what it would cost and leave it.

## 3. A second look at order 48's pictures

For Stortinget, Korketrekkeren, Holmenkollen, Slottet and the encore at 390 x 844 and
844 x 390: look once more at what order 48 drew (the enamel sign, the dragon heads, the
barge board, the skis, the sequins and bulbs, the cart) and mend anything that reads as
noise or as something else at phone size. If all holds, say so.

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next";
lessons; resources); ADR 0058's amendment gets a line; `apps/viking/tools/review/o49/`
(`after.md`). LEVELS.html's pictures retaken with `apps/viking/tools/pictures.ts` where
they changed and its words kept true; the figures tool rerun into
`~/.cache/claude-scratch-larshansen/o49/figures/`; say which sheets changed.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean; the first script's bytes; the viking
  suite's time against `origin/main` the same hour (add no more than 5 s).
- Front page 28 of 28; run files and the maze's runs as said above; pictures of every
  level byte-identical with `origin/main` except where a changed figure or Langkaia's
  glamour stands, each kind of difference named.
- Cost: no place more than +40 rectangles a frame at 390 x 844. Nothing new moves with
  reduced motion.

## If you cannot do all of it

Order: item 1 (fox, cat, wasp, ring-throwers, each finished before the next); item 2;
item 3. Docs for what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Pictures in `~/.cache/claude-scratch-larshansen/o49/shots/`: each figure before and
   after at four times size and in place; Langkaia before and after.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
