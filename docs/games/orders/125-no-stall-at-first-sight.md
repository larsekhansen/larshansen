# Order 125: no stall at first sight

Written 23 December 2026 by the lead session, right after order 124 (light that falls) went live. The aspect is **T1, performance, frame
pacing and loading** (3.5 of 5), and through it P2, responsiveness. It comes before the light for the night places (that is order 126 now)
because of one thing Lars has said from his phone: **it lagged.** Until tonight nobody had found a place where it does.

## What I found

Every measure we have draws one place fifty times and takes the mean. That hides the first drawing. So I moved him along each level and drew
each view twice (`~/.cache/claude-scratch-larshansen/review/hitch/hitch.ts`, on the Pi, upright). The second drawing takes 20 to 30 ms
everywhere. The first, at some places, is another matter, **in one frame, in the middle of a run**:

| Level | Stalls over 25 ms | The worst, first drawing against second |
|---|---|---|
| **Akershus** | **16 of 81 views** | 235 ms against 23 at x 800; 230 at x 1568; 189 at x 704; most of the rest 115 to 137 |
| Bygdøy | 6 | 363 ms against 22 at x 848; 123 at x 2384 |
| Slottet | 5 | 136 ms against 29 at x 3152; the others 54 to 66 |
| Rådhuset | 3 | 62 ms against 21 at x 2768 |
| Ekeberg | 2 | 118 ms against 41 at x 2048 |
| Holmenkollen, Korketrekkeren | 2 each | 57 and 49 ms |
| Langkaia, Akerselva, Vigelandsparken, Bjørvika, Nordmarka, Gamle Oslo, the encore | none | |
| Stortinget, Østensjøvannet, Gamlebyen | not measured | my page asked before their code had come |

Akershus is the second level anyone plays. These are older than order 124; its light adds at most 26 ms, at three or four spots.

**Entering a level** is the same thing at its largest: the first frame takes 0.35 to 0.8 s on the Pi, and order 124's light adds 0.05 to
0.47 s to it (Vigelandsparken, Ekeberg and Akerselva most), every time, since a place's sheets are dropped at the next.

**Why.** Large things are painted the first time they come into view, all in that frame, and kept (ADR 0036):

- Akershus: the kit's `stoneSquare` (`packages/pixelkit/src/paint.ts`), blocks of 128 x 128 painted **one pixel at a time**, 16,384
  `fillRect` calls each, up to three in one frame. Beside them the far planes' 768-wide textures (`alive/depth.ts`).
- Bygdøy: a prop of 848 x 304 (x 848), others of 770 x 288, 496 x 272 and 398 x 272 (`custom` and `drawProp` in `alive/ground.ts`,
  `alive/props.ts`): each pixel asked of a function, then its runs painted.
- The light: `sheet` in `alive/falling.ts` asks its function twice at each change of step.
- Slottet, Rådhuset, Ekeberg, Holmenkollen, Korketrekkeren: not looked into.

## What I want

**He never feels a piece of the world being made.** Nothing drawn for the first time may hold a frame. No picture changes by a pixel.

Two tools, and most places need both:

1. **Cheaper.** The same pixels with less work: runs in place of pixels, a function asked once, pixels written as data where that gives the
   same bytes (check alpha: a premultiplied canvas rounds).
2. **Ahead of him, a little at a time.** What is about to come into view is made in the frames before, inside a small budget, nearest first,
   the way he is going first; a piece too large for one frame's budget is made in parts. If he gets there first (a dash, a fall, a T-bane
   door), it is made at once, as today: never a hole, never a piece missing.

Decide between them by measuring, piece by piece. If cheaper is enough everywhere, build no machinery.

## Before you start

- **Read first:** `CLAUDE.md`; `docs/games/handbook/start-here.md`, `playbook.md`, `lessons.md` (newest first); ADRs 0036, 0041, 0063,
  0072, 0074, 0101, 0102; HANDOVER's sections for orders 90, 122 and 124; `apps/viking/tools/review/o122/after.md`.
- **Then the code:** `packages/pixelkit/src/kept.ts`, `paint.ts` (`stoneSquare`), `apps/viking/src/alive/ground.ts` (`custom`, `drawProp`,
  `onSheet`), `alive/props.ts`, `alive/depth.ts` (`texture`, `wide`), `alive/falling.ts` (`sheet`), `render/sprite.ts`, `main.ts` (`render`, the
  loop, how a level is entered), `tools/laps.ts`, `tools/glance/perf.ts`.
- **Branch.** The lead has made `ahead` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and do
  not delete any branch. End each commit message with the `Co-Authored-By:` line Claude Code gives you, with your own model's name.
- **How to work:**
  - Bun only. **Timing runs go alone**: nothing else heavy beside them. Other checks that do not depend on each other may go side by side
    while the Pi has room (`pi-guard` watches). Split a slow check into the part you need now and leave the whole for the milestone. Make a
    measuring script finish in about a minute a level.
  - Preview ports 5184 to 5189. Kill your own headless Firefox and preview servers by PID, never `pkill -f`, or `pgrep -f` plus kill, with
    a pattern that matches your own shell. Remove `/tmp/tmp-*.xpi`. Scratch scripts run with `bun --no-install` and absolute paths.
  - Everything of yours goes under `~/.cache/claude-scratch-larshansen/o125/`. Order 124's tools are in `o124/bin/`, mine in `review/hitch/`:
    copy them, do not change them there.
  - **Never request a file of the live site that does not exist yet** (Cloudflare keeps the wrong answer for hours).
- **Hands off:** `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`; every issue labelled
  `waits-for-lars`. `packages/pixelkit` changes only as an opt-in the viking page alone asks for, said first in after.md with why: the front
  page and the maze keep the code path they have. GitHub is read only for you.

## 1. A tool that sees it

`apps/viking/tools/first.ts` (name it as you like): plays each level by its own route (`?debug&auto`), **as it is run and at the speed it is
run**, from a cold page, draws the frames he would see, and names every frame that took much longer than its neighbours: level, step, x, ms,
and what was painted for the first time in it (key, size). Upright and on its side. The entry's frame apart. Then the same after entering a
T-bane door, after a lost life, and on a second visit to a place in the same page. My numbers above are views 48 px apart; at a run each frame
brings 2 to 4 px, so yours are the true ones. Put origin/main's table in `apps/viking/tools/review/o125/before.md`, all seventeen levels.

And a guard that does not depend on a clock: a test in the viking suite that plays each route and counts the **work of making** in each frame
(pixels asked, rectangles painted into kept canvases), and fails over a budget. It must catch Akershus as it is on main: show that it does.

## 2. The runs

Worst first: Akershus, Bygdøy, Slottet, then every level whose table shows a frame over the limit. **The goal, on the Pi, upright and on its
side: no frame of any route takes more than 12 ms over the median of the twenty frames round it because something was made.** (At 20 to 30 ms a
frame there, that is at most one frame dropped; a phone is faster.) If a place cannot reach it, say what it reaches and why.

## 3. The way in

Entering a level: its first frame, light on. **At most half of today's time over what the same frame costs when drawn again**, and with the light on no
more than main's was before order 124. A second visit in the same page no slower than the first. Making things while the place's name comes up
is fair, if what he sees and what he can press are as today: no wait is added, and he can move from the same step.

## 4. If there is room

In this order; leave them and say so if not:

- The two places at Akerselva and two at Ekeberg that cost up to 0.6 ms over the limit of 3 on their side (`o124/after.md` §5).
- #433 items 2 and 4: Gamle Oslo's backdrop, about 11.5 ms of 2,600 rectangles a frame; Langkaia's opera drawn whole each frame.

## The rules that cannot bend

- **Every picture byte-identical to origin/main:** the 85 places both ways up with the light on (170) and off (170), order 78's day walk
  (380), the front page (28). And one more, since what is made ahead could be made wrong: frames along three whole routes, one in every
  forty steps, both ways up, against origin/main's.
- **Nothing the game does changes:** the 51 run files and the maze's ghosts byte-identical. What is made ahead reads the play and writes nothing
  to it, and takes no random number the game takes.
- **The mean frame does not grow:** the 85 places' mean at most 0.2 ms over, the ten heaviest no heavier. Making ahead costs at most 2 ms in any
  frame, and nothing at all once all is made.
- **Memory:** what is kept grows by no more than what a whole visit keeps today. Say how many megapixels each level keeps at its end.
- **The quality ladder** (ADR 0072) must not step down because of a frame that made something; say what it does today with a 235 ms frame.
- **The first script** grows by at most 400 bytes gzipped by the root build (53,227; the limit is 58,500).
- No image files (ADR 0002). No privacy slips (ADR 0014): the repo is public.

## Docs, in the same change

- **ADR 0103**: how the world is made ahead of him: what is made cheaper, what is made early and on what budget, what a level's author must
  do for a large piece, what was tried and not chosen. A note at the head of 0036.
- `apps/viking/docs/DESIGN.md`: one paragraph for a level's author. The handbook: start-here, roadmap ("In flight"), lessons, resources (the
  tool); `HANDOVER.md`: a short section; `for-lars.md`: a short section with one thing to feel, Akershus from its start at a run.
- `apps/viking/tools/review/o125/`: `before.md`, `after.md`, `aspects.md` (T1 and P2, with evidence; the lead moves the scores).

## Measures that must hold

- `bun test` green in all four packages, with `REACH=classic` and `TYPE=system`; tsc clean inside each app and `-p tools`; the root build.
- The frame walk passes; the mirrored walk no worse (33 pass, 1 fail, Korketrekkeren). `links.ts` whole in one run. Suite time at most 20 s
  over origin/main's, the new test counted.
- The table of section 1, before and after, all seventeen levels, both ways up; two passes each, alternated in the same hour.

## If you cannot do all of it

Sections 1 and 2 for Akershus, Bygdøy and Slottet are a good round. Then the rest of 2, then 3, then 4. Write after.md as you go and commit
each step. Start nothing new when about half your context is used.

## Hand back

1. **Each section:** done, partly or not, and why.
2. **The table**, before and after: each level's worst frame and how many were over the limit.
3. **What you chose for each large piece** (cheaper, ahead, both), in a line each.
4. **The measures**, with what did not finish.
5. **For Lars:** what only a person can judge.
6. **Undo** in one line.
7. **Departures, doubts, and found and not fixed**, one line each, with where.
8. **The branch and commits**, and what of yours is still running, if anything.
