# Order 127: the map knows the day

Written 24 December 2026 by the lead session, on the evening order 126 (light in the dark, ADR 0104) went live. The line map is where every
visit begins and comes back to, and it already keeps Oslo's own hour: sunrise, dusk, the blue summer night. Since order 126 that hour lies on
the fjord as light. **The day of the year hardly shows.** `skyFor` (`packages/pixelkit/src/oslo.ts`) knows the month, that snow falls from
December to February and that 17 May has flags, and the map does little with it.

Oslo is a town that changes with the calendar, and this is a game about Oslo. Someone who opens it on Christmas Eve, on New Year's Eve, on
17 May or at midsummer should find that somebody thought of that day. The aspects are **W2, sense of place**, and **Q1, identity**, with
V1 (one hand) and S4 (small events). This is a **short round**: one place, drawn very well.

## What I saw

I looked at the live build's map with `?debug&sky=winter`, `winterday` and `17mai`, upright and on its side (`o127/saw/up.png`, `side.png`):

- **Winter by night**: a little snow falls. It lies on Jernhaugen and on the floor of the dip, and nowhere else: Slottet's roof, Akershus's tower,
  the ski jump at Holmenkollen, the viaduct's edge and the far ridge are bare. It is the summer map with white dots over it.
- **Winter by day**: snow falls out of a deep blue sky with small summer clouds, onto a bright blue summer fjord. The mound is white and
  the ridge behind it is green.
- **17 May**: exactly an ordinary day in summer. Not one flag more than Slottet's own.
- Tonight is Christmas Eve, and the map does not know it.
- **What is good and must stay so**: the names on their boards, the red line, the runes' empty frames and the still water with the places
  upside down in it. The upright picture has a great empty sky over a thin row of places: that sky is where New Year's night belongs.

## What I want to see

**A picture a person in Oslo would send to someone.** Each of these is quiet, true to how it is here, and drawn with the same hand as the
rest. Nothing blinks, nothing sells, nothing is explained in words.

1. **Winter, 1 December to the end of February** (when `sky.snow` is true). Snow **lies**, it does not only fall: on the viaduct's edge and its
   piers' caps, the stations' roofs, the mound, the ship, the signs' tops and the far ridge; thinner where trains run. By day it is blue
   in its shade, after dark it takes the stations' warm light. The fjord is darker and stiller, with thin ice along the shore. What falls
   from the sky already is not made heavier.
2. **Jul, 1 December to 13 January** (the twentieth day, when it is carried out). After dusk above all:
   - paper stars and seven-armed candlesticks in some of the stations' windows, warm and still;
   - one tall spruce with white lights, where it reads best from the start of the map, and its lights in the water;
   - a sheaf of oats on a pole, with a bullfinch or two;
   - from 23 to 26 December a bowl of porridge on Jernhaugen: it was for the one who lives in the mound. No sign tells it.
3. **New Year's night, 31 December from 18:00 to 02:00.** Fireworks far off over the fjord, behind the skyline and small against it: a rocket
   now and then from 18:00, more toward midnight, and the ten minutes after midnight the whole ridge. They open, hang and sink slowly, in gold,
   white, a cold green and a soft red, and **each lies in the water under it**, broken by the waves.
4. **17 May**: flags on every open station and along the viaduct, a birch branch by the doors, the ship dressed from stem to stern.
5. **Midsummer's eve, 23 June from 19:00 to 01:00**: fires on the far shore, three or four, small, each with its smoke and its road in the water.

**Loki's glamour stays Loki's**: no neon, no glitter ball and no pink in any of this. It is the calm Oslo the game is about (ADR 0050, 0058).

## Before you start

- **Read first:** `CLAUDE.md`; `docs/games/handbook/start-here.md`, `playbook.md`, `lessons.md` (newest first); ADRs 0002, 0014, 0043, 0046,
  0050, 0053, 0058, 0064, 0072, 0098, 0102 to 0104; HANDOVER's sections for orders 90 (how the map rests), 122, 124 and 126; COLOUR's
  row for the map.
- **Then the code:** `apps/viking/src/levels/kart.ts` and `kartArt.ts` (the map; `KART_FALLS` at its foot is order 126's light),
  `packages/pixelkit/src/oslo.ts`, `sky.ts`, how `main.ts` makes the map's sky, `src/alive/falling.ts` (`road`, `mirror`, `sheet`, `glow`),
  `alive/lamplight.ts`, `levels/slottet.ts` (17 May's own things) and `levels/korketrekkeren.ts` (lying snow).
- **Branch.** The lead has made `calendar` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and do
  not delete any branch. End each commit message with the `Co-Authored-By:` line Claude Code gives you, with your own model's name.
- **How to work:**
  - Bun only. One heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching. Split a slow check into the part you
    need now, and leave the whole of it for the end.
  - Preview ports 5184 to 5189. Kill your own headless Firefox and preview servers by PID, never `pkill -f`, or `pgrep -f` plus kill, with
    a pattern that matches your own shell. Remove `/tmp/tmp-*.xpi`. Scratch scripts run with `bun --no-install` and absolute paths.
  - Everything of yours goes under `~/.cache/claude-scratch-larshansen/o127/`; order 126's tools are in `o126/bin/`. `o127/main-dist` is
    origin/main's build (the one that is live) and `o127/runs-main/` its 51 run files.
  - **Never request a file of the live site that does not exist yet** (Cloudflare keeps the wrong answer for hours).
- **Hands off:** `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`, every level but the map;
  `packages/pixelkit` but for an opt-in the viking page alone asks for, with why, first in after.md; every issue labelled `waits-for-lars`.
  GitHub is read only for you.
- **Your context is limited.** Keep tool output short. Pictures are the one thing to spend on.

## 1. The day, in one place

- One small module of the viking page's (`alive/calendar.ts`, in feel's file and not in the first script) says what the day is, from Oslo's
  clock: a pure function of a moment, with a test for the first and last minute of every span, across New Year, and for a visitor in another time
  zone.
- `?debug&date=2026-12-31T23:58` sets the moment for the map, so every one of these can be looked at on any day. Without `debug` it does nothing.
- It follows the clock while the map is open: at midnight on New Year's Eve the fireworks come without a reload, and nothing jumps when a span
  begins or ends while someone looks.
- **No test and no tool may depend on the day it is run.** Run the suite's map tests at 24 December, 31 December 23:59, 1 January, 17 May, 23 June and a
  plain day in October. A test that fails on one of them today, before your change, is a find: mend the test and say so.

## 2. Draw it

**Upright first**, 390 x 844 as an iPhone draws it, then on its side. In this order, each finished before the next: winter and jul by night;
winter by day; New Year's night; 17 May; midsummer. Finished means you have looked at the start of the map, Stortinget, the end of line 1 and
line 2's end, both ways up, and gone back at least once. Then one sheet of all of them beside the plain map, and mend the weakest two.

## The rules that cannot bend

- **The map is for finding the way.** Names, runes, doors, the open and the closed stations, the times and he himself read as well as today at
  every date: prove it with the contrast of each against what is behind it. Nothing of this lies over a word, a board, the bar or a card,
  and nothing looks like a thing he can take or a door.
- **Nothing the game does changes**: the 51 run files and the maze's ghosts byte-identical. **A plain day is byte-identical**: the map on a day in
  October in its four hours is as origin/main draws it, to the pixel, and so is every level at any date.
- **No flashing** (ADR 0098): a rocket opens over at least a third of a second, never more than three openings in any second, never large. With
  reduced motion everything stands still: the fireworks are one hanging picture that changes slowly or not at all.
- **Colours:** the palette test's rows for the map hold with every date's colours in them, 10 or more (CIEDE2000) off every role. Change the
  colour, never the number.
- **Cost**, alternated with origin/main in the same hour, both ways up: the map at most 2 ms over at any date, New Year's midnight at most 4. The
  map still rests as order 90 made it when nothing moves; say what New Year's night does to that. Everything made as it comes into view (ADR 0103).
- **The first script** grows by at most 150 bytes gzipped. No image, sound or font file (ADR 0002). No new sound this round.
- **The quality ladder** (ADR 0072): lying snow, the tree and the stars stay at every rung; name what goes first of the rest.
- No street, no name and nothing that says whose home anything is (ADR 0014). No brand, no real shop's window.

## Pictures for the hand-back

- Each date: the start of the map and its best view, upright and on its side, beside the plain map at the same hour.
- New Year's night as a strip: eight frames over one rocket's life, and midnight.
- `sheet-upright.png` and `sheet-side.png`. Name the four I should open first.

## Docs, in the same change

- ADR 0105: the map keeps the calendar (which days, why these, where it is said, what stays out).
- `apps/viking/docs/DESIGN.md`: a short section with the table of days; `docs/games/COLOUR.md`: the map's row.
- The handbook: start-here, roadmap ("In flight"), lessons; `HANDOVER.md`: a short section; `for-lars.md`: a section with an address for
  each date and one question each.
- `apps/viking/tools/review/o127/`: `before.md` (short), `after.md`, `aspects.md` (W2, Q1, V1, S4 with evidence; the lead moves the scores).

## Measures that must hold

- `bun test` green in all four packages, with `REACH=classic` and `TYPE=system`; tsc clean inside each app and `-p tools`; the root build.
- The plain-day map and the 85 places byte-identical to origin/main; the front page 28 of 28, `apps/landing` untouched.
- The 51 run files and the maze's ghosts byte-identical. The frame walk passes; the mirrored walk no worse (33 pass, 1 fail, Korketrekkeren).
- Of `links.ts` run only your own new addresses; the lead runs them all. Suite time at most 10 s over origin/main's.

## If you cannot do all of it

**Winter and jul by night, and New Year's night, very good**, is a whole round. 17 May and midsummer have months to wait: leave them out rather than
draw them thin, and say so. Start nothing new when about half your context is used. Write after.md as you go and commit each step.

## Hand back

1. **Each date:** done, partly or not, and why.
2. **The four pictures to open first**, then where the rest are.
3. **What you are proudest of and what still looks weakest.**
4. **The measures**, with what did not finish, and what each rung drops.
5. **For Lars:** what only a person can judge.
6. **Undo** in one line, and per date.
7. **Departures, doubts, and found and not fixed**, one line each, with where.
8. **The branch and commits**, and what of yours is still running, if anything.
