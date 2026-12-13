# Order 86: depth that lives

Written 13 December 2026 by the lead session, after order 85 (the bar and the pause). This is the aspect map's highest gap still open
to a builder: V5, depth, parallax and layering, at 3 of a target 5 (weight 3, priority 6, tied first with A1, which waits for an ear).
Lars named the parallax as one of Silksong's two best things ("its paralaxing is also godlike").

## Why

Orders 81 and 82 gave every level six depth canvases, a near band along the foot of the view, a mid-ground of the place's own buildings,
a sky of its own for ten levels and a colour plan (ADR 0063, ADR 0064, `docs/games/COLOUR.md`). The map's V5 note after order 81 says
what holds it at 3:
- the band sits far below the lane on an upright phone and frames little (#245);
- the night and twilight skies, and some day skies, are still plain upright (#256);
- nothing in the layers moves on its own. The model's 5-anchor asks for "several layers moving on their own" (V5.1-2). Silksong's air is
  never still: dust and ash drift at several depths, mist moves across the far layers, leaves and snow fall in front of the play.

Smaller faults from orders 81 and 82:
- **#252:** mid-ground pieces pop in and out at water's edges (in 35 to 44 % of piece-frames at Akerselva, Østensjøvannet and Bjørvika);
- **#255:** five pairs of neighbouring levels still have far views of nearly one colour (4.4 to 9.1 apart; the game's bar is 10);
- **#254:** the first frames show the kit's sky under the place's own haze;
- **#253:** the kit's seeded random gives near first numbers for near seeds;
- **#248:** upright frames were about 11 % slower on the Pi after order 81, so watch the cost.

## Before you start

- **Read first:**
  - `CLAUDE.md`, `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (the newest first);
  - `docs/games/aspects/README.md`, and in `model.md` and `state.md`: V5 (all of it) and V3 (light and atmosphere);
  - ADRs 0063 (depth in layers), 0064 (a colour script), 0066 (the upright view, 216 wide), 0040 (reduced motion: a still answer),
    and the ADRs `docs/adr/README.md` names for the foreground and what he must read;
  - `docs/games/COLOUR.md` (each level's hour, sky, key colours and mood);
  - orders 81's and 82's hand-backs (`apps/viking/tools/review/o81/after.md`, `o82/after.md`) and the issues above;
  - then the code: `alive/band.ts`, `alive/midground.ts`, `alive/heavens.ts`, `alive/upright.ts`, `alive/depth.ts`, `alive/far.ts`,
    `alive/fore.ts` and `fore.test.ts`, `render/haze.ts`, `openPage` and `farPass` in `main.ts`, the kit's `scene.ts` (`beginLayers`)
    and `paint.ts` (`seeded`).
- **Branch.** The lead has made `depth2` from origin/main with this order as its first commit. Commit as you go on it. Do not push,
  do not delete any branch.
- **How to work:**
  - Bun only. One heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189. Kill your own headless Firefox and preview servers by PID. Never `pkill -f` with a pattern
    that matches your own shell's command line. Remove your runs' `/tmp/tmp-*.xpi` files.
  - Keep pictures and working files under `~/.cache/claude-scratch-larshansen/o86/`.
  - Take pictures as a phone shows them (`tools/shots.ts --phone=iphone|android|pixel`, each with `-side`).
- **Hands off:** `post/`, `apps/landing`, `infra/`, `.github/` and `docs/games/aspects/`. ADR 0014 stands.
- **The front page** shares the kit: its 28 pictures stay byte-identical. Anything new in the kit is opt-in for the viking page.

## The rules that cannot bend

- **The rules do not change.** Every run file and the maze's runs and ghosts stay byte-identical. Nothing in the air touches play.
- **Nothing hides what he must read.** Anything drawn in front of the lane stays out of the six tiles ahead of him and two under him,
  and off every enemy, thrown thing, tell and target (`alive/fore.ts`'s rule, `fore.test.ts`, the frame walk). What moves on its own
  never takes the role colours (ADR 0039: red hurts, pale blue moves, yellow says stand here, cyan says use); the colour test holds it.
- **Reduced motion:** what moves on its own stands still, or is not drawn, under reduced motion (ADR 0040's still answer).
- **Quiet behind him.** The lane stays first: anything new in the far layers is softer and lower in contrast than the figures
  (V5.3, "near and far layers softened so they do not compete").

## 1. The air moves (V5.1-2)

Give each level layers that move on their own, chosen for its place, hour and mood in `COLOUR.md`:
- **at several depths:** something far (mist or haze bands drifting across the far hills, a flock or a far plane), something in the
  mid-ground (smoke, drifting snow or rain, dust in the light) and a few things near, in front of the lane (snowflakes, leaves, sparks,
  motes), each moving with its layer's parallax and its own drift;
- **sparse and slow:** a scene should feel alive, not busy. Count the moving things per frame and keep the near ones few;
- **drawn by code** with the kit's seeded random (see 5 for the seeds), in the art's palette, at whole art pixels;
- per level, list what moves and at what depth, before and after. Count the distinct layers moving on their own (V5.1-2).

## 2. The upright frame (#245, #256)

On an upright phone (now 216 art px wide or more, ADR 0066):
- **the band rises toward the lane** where the view has room under it, still never crossing the lane (ADR 0063's rule). Show how
  much closer it stands to the lane, by level;
- **something in the sky at every hour.** By day the clear looks (Bygdøy, Holmenkollen, the encore) and at night Gamlebyen (58 % plain)
  and Østensjøvannet (39 %): birds, high cloud, a moon with a halo, a plane's light, stars, chosen for the place. Give the plain share
  per level before and after (order 82's sky count, #257 if you mend the count). Nothing in the sky pulls the eye from him.

## 3. Far views with their own light (#255)

Tint each place's far layers toward its own light, as `COLOUR.md` plans its mood, so that neighbouring levels differ in their far views
as well as their skies. Use the strip tool (`?debug&layers`, `tools/glance/colours.ts`): every pair of neighbours at least 10 apart
(CIEDE2000) in the far views, or say which cannot be and why.

## 4. The mid-ground's edges (#252) and the first frames (#254)

- **#252:** mid-ground pieces should not pop. Ease them in and out like the band, or place them so they never stand over water. Give
  the share of piece-frames that pop, before and after.
- **#254:** the first frames of a level with a look should not show the kit's sky under the place's haze.

## 5. Seeds and cost (#253, #248)

- **#253:** check every call of the kit's `seeded` in the viking game for bunching from near seeds; hash the seed where it bunches, or
  add a second, hashed generator to the kit. The front page must stay byte-identical.
- **Cost:** what moves on its own costs draws every frame. The heaviest frame of each level stays within 5 % of order 85's, upright and
  on its side, and the average upright frame on the Pi is no slower than order 85's by more than 5 %. If order 81's 11 % (#248) can be
  won back on the way, say how.

## Pictures, and looking at them

- **Before and after,** on the iPhone upright and the Android on its side: each level's start and middle; three frames a second apart in
  three levels, to show what moves.
- **A strip** of every level's far view, before and after (the colour strip).
- **Look at every pair yourself.** Does the air move? Is the lane still first? Is he found at a glance? Does anything in front cover
  something he must read?
- **For the lead:** a contact sheet of every level upright, before and after, and the first five pictures to show Lars.

## Docs, in the same change

- ADR 0068: the air that moves (what, at which depths, how sparse, reduced motion, the cost), amending 0063 where the band or the
  mid-ground change. Its row in `docs/adr/README.md`.
- `COLOUR.md`: each level's moving air and its far view's light.
- HANDOVER: a section for order 86. DESIGN.md if a rule changes.
- The handbook: start-here, roadmap ("In flight" while building), lessons, resources, and `for-lars.md` (addresses to see the air move).
- `apps/viking/tools/review/o86/`: `before.md`, `after.md`, and `aspects.md` with your scores for V5 (V5.1, V5.3, V5.5) and V3, with
  evidence. The lead moves the scores.

## Measures that must hold

- `bun test` green in all four packages and with `REACH=classic`; tsc clean inside each app and from the root; `bun run build` clean.
  Read the pass and fail counts; do not grep for "pass" alone.
- **The first script** under 58,900 bytes gzipped (58,480 now). New drawing belongs in the feel chunk or a level's own file. Give each
  chunk's growth.
- **Unchanged:** the front page 28 of 28 byte-identical, `apps/landing` untouched; every run file; the maze's runs and ghosts;
  `hear.ts --check`.
- **The foreground and frame tests** pass, and a new test holds that nothing that moves on its own crosses what he must read.
- **The colour test** passes with the new air.
- **Order 51's walk:** say how many frames changed and why; the census of what lies over a target does not get worse.
- **The heaviest frame** and the average upright frame as in 5.
- **The viking suite's time** against `origin/main` the same hour: add no more than 15 s.

## If you cannot do all of it

In this order:
1. The air moves, at least in the line 1 levels.
2. The upright frame.
3. Far views with their own light.
4. The mid-ground's edges and the first frames.
5. Seeds and the cost.

Docs for what was done are never skipped.

## Hand back

1. Each item: done, partly or not, and why.
2. Per level: what moves, at what depth; the layers moving on their own before and after; the upright plain sky before and after; the
   band's distance from the lane upright before and after.
3. The measures: tests, tsc, sizes, the front page, run files, maze, walk frames changed, suite time, frame time.
4. The contact sheets and pictures under `~/.cache/claude-scratch-larshansen/o86/shots/`, with the first five to look at.
5. What only a person can judge, for Lars on his phone: does it feel deep and alive while scrolling; is anything busy or in the way.
6. Every undo in one line.
7. Departures, doubts, and found and not fixed (one line each, with where).
8. The branch and commits. Confirm nothing of yours is left running.
