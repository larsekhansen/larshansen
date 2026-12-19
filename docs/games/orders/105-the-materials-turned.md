# Order 105: the materials, turned

Written 19 December 2026 by the lead session, after order 104 (the grain of things). This order covers the aspect map's V2 (pixel art
and rendering craft: 3.5 of a target 4, weight 3). It finishes what orders 88 and 104 left of it (#303 items 1 and 3, #369's second
half, #371 items 1, 2 and 4). V2 is the one aspect left near the top of the ranking that a builder can carry to its target without a
person: A1, Q3 and A3 wait for Lars's ears and hands, and P2, P3, S3, T1, V1 and V5 each wait for a phone in a hand or for his call.

Lars on Silksong: "its art is soooo fucking good". Order 88 gave the five most-seen materials ramps that turn warm toward the light and
cool into shade. Order 104 gave the ground under the lane its material all the way down, and the walls eight faces that never stand
twice side by side. What is left is the materials whose ramps could not turn, Ekeberg's trees, which are still ellipses, and
Korketrekkeren's snow, the one level whose ground is still more than half one colour.

## Why

- **#303 item 1** (V2.2): brick, marble, the props' wood, the sand band, the water's shade and stone's light keep one-hue ramps. Every
  hue turn order 88 tried came within the order-26 ratchet of a coin's copper, an enemy's red or his blue (ADR 0070, point 1: `kept`,
  `ROLE_GUARD`). Order 104 did not reach it.
- **#303 item 3:** Ekeberg's far-ridge trees (the evening woods at depth 0.2, `levels/ekeberg.ts`) and its quarry birch are still
  ellipses: beads, not woods. Order 104 did not reach it.
- **#371 item 1:** Korketrekkeren's snow under the run is the level's own drawing, rectangles every frame (`levels/korketrekkeren.ts`,
  `theRun`). It is 54 % plain by order 104's bar and 60 % at a glance; every other level is under 40 % by both.
- **#371 item 2:** the deep earth's clods are square (a 4 x 4 noise in `deepEarth`, `alive/ground.ts`). They read as soil at desktop
  size; at phone size they may read as blocks.
- **#371 item 4:** the loud-view measure (`tools/glance/behind.ts`) counts Nordmarka's near-black night as saturated (HSV at a value
  of 0.15), so it says 19 where the eye sees 1. The lead's call: a near-black colour is not loud.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - V2 and V3 in `docs/games/aspects/model.md` and `state.md`;
  - `docs/games/COLOUR.md` and `GRAIN.md`;
  - ADRs 0002 (everything drawn in code), 0039 (the role code), 0049 (stone walls), 0063 (depth: the cost rule), **0070 (the craft
    of the pixels: read all of it)**, 0072 (the quality ladder) and **0086 (the grain of things)**;
  - order 104's order and after.md (`docs/games/orders/104-the-grain-of-things.md`, `apps/viking/tools/review/o104/after.md`);
  - issues #303, #369 and #371.
- **Then the code:**
  - `alive/ramp.ts` (`kept`, `ROLE_GUARD`, `TURN`), `alive/ground.ts` (`toned`, `deepEarth`, `deepMarks`, `piece`), `alive/crown.ts`,
    `alive/craft.ts`, `alive/water.ts`;
  - `render/tiles.ts` (`TEXTURED`, the deep fill);
  - the colour tests (`render/palette.test.ts`, `warning.test.ts`, `alive/ground.test.ts`, `alive/craft.test.ts`) and what the
    ratchet measures;
  - `levels/ekeberg.ts`, `levels/korketrekkeren.ts`;
  - `tools/glance/behind.ts`, `plain.ts`, `repeat.ts`.
- **Branch.** The lead has made `turned` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and
  do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f`, or `pgrep -f` plus kill, with a pattern that matches
    your own shell's command line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o105/`.
  - Take pictures as a phone shows them (`tools/shots.ts --phone=iphone|android|pixel`, each with `-side`), and at desktop size (1280 x
    800), where the art is largest and its faults show most.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - ADR 0014 stands.
  - The front page shares the kit's palette, paint and scenery, and its 28 pictures stay byte-identical. Re-ramp and redraw on the
    viking side, or make an opt-in in the kit that only the viking page asks for. Never change what the front page draws.
- **Your context is limited.** The last eight builders were made to hand back near 350,000 tokens, before their measures finished.
  Order 104's builder ran out before items 3 and 5, which are this order's first two.
  - Keep tool output short (`| tail`, `| head`, counts rather than lists).
  - **Run the viking suite after each item's commit**, not only at the end.
  - Copy order 104's measures chain (`~/.cache/claude-scratch-larshansen/o104/bin/measures104.sh` and what it calls) and start it the
    moment the code is final. **Copy its inputs too, and make each step check its input exists:** order 104's chain ran its perf step
    without the places lists (`work/places-390x844.tsv`, `work/places-844x390.tsv`, from order 103) and measured nothing; the lead
    reran it (`o104/bin/perfagain.sh`).
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.
- **Pictures are deterministic.** Order 51's walk of the same code is byte-identical from one session to the next. A frame that
  differs, differs because of the code.

## The rules that cannot bend

- **Nothing the game does changes:** all 51 run files and the maze's ghosts stay byte-identical. This order changes how things are drawn,
  never where. Nothing new can be touched, stood on or hit.
- **The role code holds.** Red hurts, pale blue moves, yellow says stand here, cyan says use (ADR 0039). No new ramp or texture brings
  scenery within the colour tests' distance of a role colour. The tests may not be loosened to let it.
- **Him first.** Nothing behind or under the lane becomes busier or more saturated than the figures. The loud views behind the lane
  (`behind.ts --plain`, as order 88 measured) stay at 1. Texture under the lane stays quieter than the lane's own top edge.
- **Each level keeps its mood.** `COLOUR.md`'s plan for each level's hour, sky and key colours stands.
- **The first script** stays at most 58,500 bytes gzipped. It is 58,449 now. Everything new goes in feel's chunk or later.
- **Cost:** ADR 0063's rule. A level's heaviest frame may have at most 10 % more draws than before (`?debug&perf`, rectangles and
  copies), upright and on its side. What can be drawn once and copied is drawn once. Name the frame time at the ten heaviest places,
  before and after.
- **The quality ladder** (ADR 0072): if anything new is drawn per frame, it is dropped at the rungs that drop the mid-ground's detail.
- **Difficulty:** untouched (Lars's rule).

## 1. The materials that could not turn (#303 item 1, #369's second half)

Brick, marble, the props' wood, the sand band, the water's shade and stone's light. Where the hue cannot turn within the ratchet, use
what pixel artists use instead:
- value steps that read at phone size;
- texture by the material's own logic: brick in courses with a lit top and a shaded mortar line, marble with a soft vein and a cool
  shade, wood with grain along the plank and a lit end, sand with ripples lit on one side, the water's shade with a darker band under
  the lit top, stone lit on its upper edge;
- a turn the other way round the hue wheel, where that stays clear of the role colours.

First list where each material is seen (which levels, which pieces, how much of a view on its side). Begin with the most-seen.

Each material gets 4x crops, before and after, at desktop size. The ratchet is not loosened. Say, for each, what it got and where the
ratchet stopped you.

## 2. Ekeberg's trees (#303 item 3)

Ekeberg's far-ridge trees (the evening woods at 0.2) and its quarry birch: give them `alive/crown.ts`'s lit clumps, in the far trees'
softer contrast, drawn once and copied. Make the evening woods read as woods, not beads. Take Ekeberg's ridge at desktop size, before
and after.

## 3. Korketrekkeren's snow

The snow under the run carries its material down, as every other level's ground does since order 104: it darkens with depth into a
cool blue shade, with marks of its own (a buried stone's hump, a drift's edge, a ski track's two lines, a spruce twig), sparse, placed
by key. Draw it once and copy it (a cached piece, as `alive/ground.ts` draws earth), so no draws are added a frame. Bring it under
40 % by both of order 104's bars (`tools/glance/plain.ts`), or say why not.

## 4. The loud-view measure (#371 item 4)

In `tools/glance/behind.ts`, a colour darker than a value of 0.25 (HSV) is not counted as saturated. Print both figures (with and
without the floor) and keep `--plain`. Re-measure every level with the night.

## 5. Rounder clods (#371 item 2), if there is room

If the deep earth's 4 x 4 clods read as blocks in a phone's picture on its side (look at Ekeberg, Gamlebyen and Nordmarka at 390 px
tall, not at desktop size), round them: a noise that is not on a 4 x 4 grid, or clods with their corners cut. If they read as soil, say
so and leave them.

## Pictures, and looking at them

- **Every level and the encore, on its side and upright,** before and after, at the middle of the level.
- **4x crops** of each material in item 1, before and after, at desktop size.
- **Ekeberg's ridge** at desktop size, before and after.
- **Korketrekkeren** on its side, before and after, at the middle of the run.
- Look at each one yourself before you hand back. Say which five the lead should look at first.

## Docs, in the same change

- **ADR 0087** (the materials, turned), amending 0070 and 0086. Its row in `docs/adr/README.md`.
- **HANDOVER:** a section for order 105 (how a material that cannot turn gets its texture; Korketrekkeren's cached snow).
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `for-lars.md`: three places to look at on his phone and what to look for.
- **`apps/viking/tools/review/o105/`:**
  - `before.md` (where each material is seen, the plainness table, the loud views with and without the floor, the pictures' paths)
    and `after.md`;
  - `aspects.md`, with your score for V2 (V2.2, V2.4) and V3 (V3.1) with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app (there is no root tsconfig; review.sh's own root check is the one to read);
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - all 51 run files and the maze's ghosts byte-identical;
  - the front page (28 of 28 identical, `apps/landing` untouched);
  - `hear.ts --check`.
- **Order 51's walk:** frames will change. Say how many, and look at the ones that changed most.
- **The frame walk** (`frame.test.ts`) passes on every route, on its side and upright. The mirrored walk
  (`MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"`) is no worse than order 104's (33 pass, 1 fail, Korketrekkeren).
- **The speed count** (`alive/speeds.test.ts`), the jetty's test (`alive/between.test.ts`) and the upright sky counts hold.
- **The walls:** `tools/glance/repeat.ts` still 0 identical pairs side by side.
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **Time:** suite time is no more than 15 s more than `origin/main`'s in the same hour. Draws stay within ADR 0063's rule; frame time
  is named.

## If you cannot do all of it

In this order:
1. Item 1, the two most-seen materials.
2. Item 2, Ekeberg's trees.
3. Item 4 (small, and it makes the loud-view count honest).
4. Item 3, Korketrekkeren's snow.
5. Item 1, the rest.
6. Item 5.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done. Start the measures
chain before your context runs low, not after.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **The materials:** what each got, with the crops' paths. Say where the ratchet stopped you.
3. **The plainness:** per level, before and after (order 104's table, both bars).
4. **The loud views** behind the lane, with the night, with and without the floor, and `--plain`; before and after.
5. **The measures:**
   - tests, tsc and sizes;
   - the front page, the run files and the maze;
   - the walk, the frame walk and the mirrored walk;
   - the speed count, the jetty's test, the walls, the links and suite time;
   - draws and frame time.

   Say which did not finish.
6. **Pictures** under `~/.cache/claude-scratch-larshansen/o105/shots/`, with the first five to look at.
7. **For Lars:** what only a person can judge. Do the brick, marble and wood read as their material on a phone? Do Ekeberg's woods
   read as woods?
8. **Undo:** every change in one line.
9. **Departures, doubts, and found and not fixed:** one line each, with where.
10. **The branch and commits.** Say what of yours is still running, if anything.
