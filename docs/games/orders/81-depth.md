# Order 81: depth

Written 12 December 2026 by the lead session, after order 80 (the score, completed). This is the first half of the aspect map's round
C, depth (`docs/games/aspects/README.md`; ADR 0060). The second half, a colour script and a sky of its own for each day level
(G33, G68), is order 82.

## Why

Lars, 11 December: "its paralaxing is also godlike". After the score, the highest gap in the aspect map is V5, depth, parallax and
layering: 2.5 of 5 against a target of 5, weight 3, priority 7.5, now first in the ranking. Read `state.md`'s V5 section; the short
version:

- **Four speeds.** The game has four scroll speeds (`openPage([0.12, 0.2, 0.4, 1])` in `main.ts`), against the model's floor of five distinct speeds.
- **Almost nothing in front.** Fifteen foreground pieces in the whole game (`alive/fore.ts`), and none in seven levels, because order 23's rule
  allows a thing in front only where nothing he must read is behind it, and those levels are too dense for it.
- **An empty upright sky.** An upright phone shows mostly sky above the lane, and it is empty.
- **No vertical parallax.** Nothing moves at its own speed when the view goes up and down.

Silksong's depth is its many layers: dark shapes close to the camera framing the play, mid-grounds and distant silhouettes fading into the air, all
moving at their own speeds both ways.

The gaps are in `gaps.md`, and as GitHub issues with the label `aspects`:
- G41, a near foreground (#188);
- G42, more layers and a filled upright sky (#189);
- G43, vertical parallax (#190).

## Before you start

- **Read first:**
  - `CLAUDE.md`, `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (the newest first);
  - `docs/games/aspects/README.md`, and in `model.md` and `state.md` V1, V3, V4 and V5;
  - ADRs 0019 (the view's width on an upright phone), 0043 (the pad's room), 0059, 0060 and the drawing ADRs that `PLAN.md` §3 names (the style bible);
  - order 23's section 3.4 and order 45 (the upright phone's camera and far layers);
  - order 77's hand-back for how a drawing round measures a frame's cost (`?debug&perf`);
  - then `alive/fore.ts`, `forecheck.ts`, `alive/depth.ts`, `render/haze.ts`, the kit's `openPage` and its depth canvases, and how a level states its far view.
- **Branch.** `git fetch origin`; `git checkout --no-track -b depth origin/main`. The first commit is this order, as `docs/games/orders/81-depth.md`. Commit as you go. Do not push, do not delete any branch.
- **How to work:**
  - Bun only. One heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189. Kill your own headless Firefox by PID and remove its `/tmp/tmp-*.xpi` files.
  - Keep pictures and working files under `~/.cache/claude-scratch-larshansen/o81/`.
- **Hands off:** `post/`, `apps/landing`, `infra/`, `.github/` and `docs/games/aspects/`. ADR 0014 stands. The front page's 28 pictures stay byte-identical: everything new in the kit is opt-in for the viking page.
- **What may change, and what may not.** This order changes how the game is drawn. No level, box, rule, timing, body number, word or sound changes. Every run file and the maze stay identical. Every addition is undone in one line, named in the hand-back.

## The rule that cannot bend: he and what he must read stay readable

Depth must never cost a read. Order 23's rule stands for anything that passes in front of the lane: nothing in front of him over a stretch where he must read something (`forecheck.ts`, `fore.test.ts`).

The new near foreground lives **below the lane**: along the bottom of the view, over the ground's fill and under where he stands, so it frames the play without covering it.

These stay as they are:
- the colour rules (`render/palette.test.ts`): what is drawn over a level against every level's ground under every sky;
- the dark line after dusk;
- the pad's room on touch (ADR 0043): nothing new drawn over the pad's buttons.

## Look first

Write `apps/viking/tools/review/o81/before.md` before changing anything. For every level, at 390 x 844 and 844 x 390, record:
- the layers and their speeds;
- the foreground pieces;
- how much of the view is empty sky upright;
- the frame's cost at its heaviest place (`?debug&perf`).

Take pictures to compare against: `bun tools/shots.ts`, three places a level (the start, the middle, the heaviest), both sizes.

## 1. A near foreground in every level (G41)

A band of dark, plain shapes along the bottom of the view, in front of the ground, moving faster than the camera (about 1.3 to 1.75 times). It frames the lane from below, as Silksong's foregrounds do, and fits each place:
- rocks and kelp at the quays;
- railings and bollards in the city;
- snow-laden branches and stumps in the woods;
- reeds at the lake;
- stones and grave rails at the old town.

**How it is drawn:**
- dark against the level, near-silhouettes with a hint of the sky's colour in them, never a colour a pickup or an enemy uses;
- sparse enough that the ground still reads;
- low enough never to reach his feet's line;
- written as data per level;
- under reduced motion, the band moves with the ground (speed 1).

**Order 23's things in front** (posts, masts, trunks) stay under its rule.

## 2. More layers, and an upright sky that is not empty (G42)

- **Speeds.** At least six distinct scroll speeds in every level, counting the near band.
- **A mid-ground.** A layer of buildings, trees or ships between the far view and the lane, at about 0.6. It is faded toward the air like the others (`render/haze.ts`), so the eye reads near from far.
- **The upright sky.** An upright phone shows a tall sky above the lane. Give it layered life that belongs to the place and its hour: cloud bands at their own speeds, a far skyline lifted into it, birds where they fit. Keep it calm, so it never draws the eye from him.
- **The cost.** Layers are drawn once into their canvases and moved, not drawn again each frame. The heaviest frame of each level costs no more than 10 % over `before.md`'s.

## 3. Vertical parallax (G43)

- **Speeds.** When the view goes up or down, each layer moves by its own share of the vertical, as it does sideways: far layers barely, the near band more than the ground.
- **Where it matters most.** Upright, and in the climbing levels (Holmenkollen, Akershus, Ekeberg's trestle; name them by reading).
- **Edges.** No layer may show an edge or a gap at the highest or lowest the camera goes in any level, at both sizes. Test it from the levels' data.

## Pictures, and looking at them

Before and after, the same places, both sizes, both languages where words show. Look at every pair yourself: he and his targets read at a glance, the band frames without crowding, the sky lives without pulling. Make a contact sheet of all sixteen levels after (`tools/glance/sheet.py`) for the lead. Say which pictures you would show Lars first.

## Docs, in the same change

- ADR 0063, "Depth": the near band below the lane and why below; the speeds; vertical parallax; the cost rule. Order 23's rule amended to name the band. Its row in `docs/adr/README.md`.
- HANDOVER: a section for order 81.
- DESIGN.md: the look.
- The handbook: start-here, roadmap ("In flight" while building), lessons, and resources for any new tool.
- `LEVELS.html`: its pictures taken again, and the FACTS block if it counts layers.
- `apps/viking/tools/review/o81/`: `before.md`, `after.md`, and `aspects.md` with your scores for V5, V5.1 to V5.5, V1 and V4, with evidence. The lead moves the scores.

## Measures that must hold

- `bun test` green in all four packages and with `REACH=classic`; tsc clean inside each app and from the root; `bun run build` clean.
- **The first script** under 58,500 bytes (58,000 now). The layers' data rides in the levels' chunks. Give each chunk's growth.
- **Unchanged:** the front page 28 of 28 byte-identical, `apps/landing` untouched; every run file; the maze's runs and ghosts; `hear.ts --check`.
- **Order 51's walk** changes, since it draws: say how many frames and why. Nothing it held about reading (what lies over a target) gets worse; the census holds.
- **`palette.test.ts`** and `fore.test.ts` green, with their rules extended to the band.
- **The heaviest frame** of each level within 10 % of `before.md`'s.
- **The viking suite's time** against `origin/main` the same hour: add no more than 15 s.

## If you cannot do all of it

In this order:
1. The band in the seven levels with nothing in front.
2. The band everywhere.
3. Vertical parallax.
4. The upright sky.
5. The mid-ground.

Docs for what was done are never skipped.

## Hand back

1. Each item: done, partly or not, and why.
2. Per level, a line each:
   - the speeds before and after;
   - what its band is;
   - what fills its upright sky;
   - the frame cost before and after.
3. The measures: tests, tsc, sizes, the front page, run files, maze, walk frames changed, suite time.
4. The contact sheet, and the pictures under `~/.cache/claude-scratch-larshansen/o81/shots/`, with the first five to look at.
5. What only a person can judge, for Lars on his phone: does it feel deep, does anything pull the eye from him, does it stutter.
6. Every undo in one line.
7. Departures, doubts, and found and not fixed (one line each, with where).
8. The branch and commits. Confirm nothing of yours is left running.
