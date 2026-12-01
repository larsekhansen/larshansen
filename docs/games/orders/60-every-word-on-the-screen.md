# Order 60: every word on the screen

Written 1 December 2026, after order 59. Lars has still not played: no route, box, speed,
timing, hearts, enemy placement or word changes. Order 59 found that on an upright phone
390 wide the first line of Gamle Oslo's first sign runs off the right edge. That is a
fault a player sees in the first minute of a level, and nobody has checked the other
words the same way. This order checks every word the game puts on the screen, at the
sizes phones have, in both languages, and mends what is cut, covered or off the screen,
without changing a word. A small order: do it well and stop.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 59, order 29 and ADR 0052 (the encore), orders 44 to 46 and their `apps/viking/tools/review/o45/` and `o46/` (the upright view; ADR 0043 the camera), the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and `apps/viking/tools/review/o51/before.md` (the method), orders 36 and 37 and ADR 0056 (the maze), the orders and ADRs of the map and of the cards (find them in start-here's table).
- `git fetch origin`; `git checkout --no-track -b every-word origin/main`. First
  commit: this order, as `docs/games/orders/60-every-word-on-the-screen.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o60/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003 and 0055 stand. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical with
  `origin/main`; the maze's runs and ghost replay identical. Front page 28 of 28 (so
  nothing the front page shares from the kit may change its pictures). First script under
  60 kB (56,004 bytes now) and no larger than now by more than 200 bytes.
- If a change does not read better than what it replaces, in place at phone size, keep the
  old and say so.

## 1. Find every case

A tool (kept in `apps/viking/tools/`, sharing the walk or the staging order 59's link
checker and the debug file already have) that puts on the screen, one after another,
every word the game shows in play: each level's signs, every talk panel and speech
bubble (his, Loki's, the raven's, the bosses' lines), the toasts and notes (touch notes,
"Go in", checkpoints), the level title plate, the HUD, the edge arrow's label if any,
the encore's shouted lines, the map's station names, and the same in the maze inside the
viking page. For each, in English and Norwegian, at 360 x 640, 390 x 844 and 430 x 932
upright and 667 x 375 and 844 x 390 on its side, with and without the pretended notch
and home bar, with the touch buttons shown:

- is any glyph outside the screen or the safe area;
- is any glyph under the HUD, a touch button, a talk panel or another bubble;
- is a line broken in the middle of a word, or a bubble's tail pointing off its speaker;
- contrast of the text on its plate as ADR 0044 and the tests already measure it.

Where he stands matters (a sign near a level's edge, the camera's lead, a turn): take
each sign from where the route first shows it, from the left of it and from the right.
Write the list into `apps/viking/tools/review/o60/before.md`, worst first, with a
picture of each fault.

## 2. Mend them

Without changing any word (`game/story.ts` and every other player-facing string stay
byte-identical) and without changing the front page's pictures (the kit's bubble is
shared: mend in the viking page's own drawing of signs and bubbles, or by an option of
the kit's that defaults to today's behaviour, front page 28 of 28):

- a bubble or sign's plate keeps inside the safe area by sliding along its anchor (its
  tail still points at the sign or the speaker), and wraps at a width that fits the
  screen, never in the middle of a word;
- nothing is placed under the HUD or the touch buttons where it can stand elsewhere;
- text size and plate style stay as they are; a longer plate may be taller.

A sign's box in play, where he must stand to read it, and when it shows do not change;
the run files stay byte-identical. Show before and after for each fault mended.

A test, sharing a walk already made and adding no more than 5 s: every sign and bubble
of every level, both languages, at 360 and 390 wide upright and 667 wide on its side,
is wholly inside the screen and clear of the HUD; shown to fail on a planted fault (a
sign pushed to the edge).

## 3. Two small things from order 59

- The encore's crowd looks, upright, as though it stands in the water. Give it ground to
  stand on that belongs there (the bank's edge, a quay's planks, a strip of grass: the
  park's side), or move it by drawing only so it reads as standing on the bank; no box,
  nothing he can meet, nothing above the deck line; show old and new at 390 x 844 and
  844 x 390 through the fight's moments. If it does not read better, keep the old and
  say so.
- At Nordmarka `?debug&x=1000` and `x=1150` leave him at the start. Find out why and mend
  it in `src/debug.ts` only (lazy; nothing happens without `?debug`), with a test; if
  the cause is in play code, write it down and leave it.

## 4. For Lars

Add to `docs/games/handbook/for-lars.md` only what this order asks him, each with its
checked address (order 59's rules: `tools/links.ts` stays green). Mark Gamle Oslo's sign
as mended where order 59 named it.

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next";
lessons; resources); an ADR's amendment where a decision changed (ADR 0051 if a set
piece's rule did); `apps/viking/tools/review/o60/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o60/figures/`; say which sheets
changed and which are new.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean; the first script's bytes; the viking
  suite's time against `origin/main` the same hour (add no more than 5 s).
- Front page 28 of 28; run files and the maze's runs as said above; pictures of every
  level differ from `origin/main` only where a redrawn thing stands, each named.

## If you cannot do all of it

Order: items 1, 2, 4, 3. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Pictures in `~/.cache/claude-scratch-larshansen/o60/shots/`: each thing before and
   after at four times size and in place.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
