# Order 104: the grain of things

Written 19 December 2026 by the lead session, after order 103 (the depth between). This order covers the aspect map's V2 (pixel art and
rendering craft: 3 of a target 4, weight 3, priority 3). Everything ranked above it either waits for a person (A1, Q3, A3: Lars's ears
and hands) or was just done (V5, order 103). It takes what order 88 left (#303) and the one visible fault order 103 left (#367 item 3).

Lars on Silksong: "its art is soooo fucking good". Order 88 gave the five most-seen materials ramps that turn warm toward the light and
cool into shade, stone blocks with lit and shaded edges, earth in strata, and crowns in lit clumps. The lead moved V2 from 2.5 to 3 and
held it there because "brick, marble, wood and sand could not turn within the ratchet, stone walls still repeat four variants, and
nobody has looked in the hand".

Looking at order 103's pictures on a phone on its side, the plainest thing on screen is no longer a wall. It is the **ground under the
lane**: Bygdøy's sand, Ekeberg's earth beside the quarry, Stortinget's platform bed. These are wide areas of one colour with a speckle,
running from the lane to the bottom of the screen. On a phone on its side that is a fifth to a third of the picture.

## Why

- **#303 item 1** (V2.2): brick, marble, the props' wood, the sand band, the water's shade and stone's light keep one-hue ramps. Every
  hue turn order 88 tried came within the order-26 ratchet of a coin's copper, an enemy's red or his blue.
- **#303 item 2** (V2.4): stone walls use four variants (ADR 0049). A wide quay or fortress wall shows its crack on a quarter of its faces,
  so the eye finds the repeat.
- **#303 item 3:** Ekeberg's far-ridge trees (the evening woods at depth 0.2) and its quarry birch are still ellipses.
- **#303 item 5:** `tools/glance/behind.ts` draws Gamle Oslo without its night tint, so it measures louder than the eye sees.
- **#367 item 3:** Gamlebyen's jetty on its side at night (`o103/shots/after-side/gamlebyen.png`, 0:46). Order 103's layer stands on
  the street's line with its pieces' feet run on below it. Where the street is a deck over water, their lower part shows through the gap
  under the deck: a house's lit windows and a tree's trunk standing in the water. It is the one fault order 103 left that a player sees.
- **The ground under the lane** (V2.2, V2.4): the lead's look at order 103's pictures, above. Silksong's ground is never one fill: it
  darkens with depth, carries its material all the way down, and has edges, roots, stones and joints that never repeat in one view.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - V2, V1 and V3 in `docs/games/aspects/model.md` and `state.md`;
  - `docs/games/COLOUR.md` and `GRAIN.md`;
  - ADRs 0002 (everything drawn in code), 0039 (the role code), 0049 (stone walls' variants), 0063 (depth: the cost rule), **0070
    (the craft of the pixels: read all of it)**, 0072 (the quality ladder) and 0085 (the depth between);
  - order 88's order and after.md (`docs/games/orders/88-the-craft-of-the-pixels.md`, `apps/viking/tools/review/o88/after.md`);
  - issues #303 and #367.
- **Then the code:**
  - `render/tiles.ts` (`TEXTURED`, `drawTiles`, `groundFill`, the deep fill);
  - `alive/ground.ts`, `alive/ramp.ts`, `alive/crown.ts` and `alive/between.ts`;
  - the colour tests (`render/palette.test.ts`, `warning.test.ts`) and what the ratchet measures;
  - `levels/ekeberg.ts`, `levels/gamlebyen.ts` and `levels/bygdoy.ts`;
  - `tools/glance/behind.ts`.
- **Branch.** The lead has made `grain` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and do
  not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f`, or `pgrep -f` plus kill, with a pattern that matches
    your own shell's command line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o104/`.
  - Take pictures as a phone shows them (`tools/shots.ts --phone=iphone|android|pixel`, each with `-side`), and at desktop size (1280 x
    800), where the art is largest and its faults show most.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - ADR 0014 stands.
  - The front page shares the kit's palette, paint and scenery, and its 28 pictures stay byte-identical. Re-ramp and redraw on the
    viking side, or make an opt-in in the kit that only the viking page asks for. Never change what the front page draws.
- **Your context is limited.** The last seven builders were made to hand back near 350,000 tokens, before their measures finished.
  - Keep tool output short (`| tail`, `| head`, counts rather than lists).
  - **Run the viking suite after each item's commit**, not only at the end.
  - Copy order 103's measures chain (`~/.cache/claude-scratch-larshansen/o103/bin/measures103.sh` and what it calls) and start it the
    moment the code is final.
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.
- **Pictures are deterministic.** Order 51's walk of the same code is byte-identical from one session to the next. A frame that
  differs, differs because of the code.

## The rules that cannot bend

- **Nothing the game does changes:** all 51 run files and the maze's ghosts stay byte-identical. This order changes how things are drawn,
  never where. Nothing new can be touched, stood on or hit.
- **The role code holds.** Red hurts, pale blue moves, yellow says stand here, cyan says use (ADR 0039). No new ramp or texture brings
  scenery within the colour tests' distance of a role colour. The tests may not be loosened to let it.
- **Him first.** Nothing behind or under the lane becomes busier or more saturated than the figures. Order 88 took the loud views
  behind the lane from 23 to 1; that count may not rise. Texture under the lane is quieter than the lane's own top edge, so the line he
  stands on stays the strongest line there.
- **Each level keeps its mood.** `COLOUR.md`'s plan for each level's hour, sky and key colours stands.
- **The first script** stays at most 58,500 bytes gzipped. It is 58,446 now. Everything new goes in feel's chunk or later.
- **Cost:** ADR 0063's rule. A level's heaviest frame may have at most 10 % more draws than before (`?debug&perf`, rectangles and
  copies), upright and on its side. What can be drawn once and copied is drawn once. Name the frame time at the ten heaviest places,
  before and after.
- **The quality ladder** (ADR 0072): if any new texture is drawn per frame, it is dropped at the rungs that drop the mid-ground's
  detail, so a slow phone draws what it drew.
- **Difficulty:** untouched (Lars's rule).

## 1. The jetty (#367 item 3)

At Gamlebyen, and at every other level where order 103's layer stands over water or a gap, no piece of the layer between may show
below the street's line through a gap in what he walks on. Either cut the pieces at the water's line, or place none where the street
is a deck over water. Choose whichever reads as the place.

Write a test that holds it in every level: no pixel of the layer between drawn below the street's line where the lane's ground is
not solid. Take the picture at 0:46 again.

## 2. The ground under the lane

In every level and the encore, the area from the lane's ground down to the bottom of the screen carries its material all the way down.
It should:
- darken with depth, by value and a cooler hue, the way a cut bank does, so the lane's top edge stays the brightest line;
- carry the material's own marks, sparse and never repeating in one view: stones and roots in earth, ripples and shells in sand,
  joints and stains in a station's or a street's bed, ballast under a track;
- be placed by each tile's key, as order 88 placed the earth's stones, so nothing repeats on a grid;
- stay quiet: fewer marks and less contrast than the lane's top two rows.

First, measure the plainness: in each level's pictures on its side (844 x 390, middle of the level), count the share of 8 x 8 art-pixel
cells below the lane that are one colour, or one colour plus at most two other pixels. Print the table before and after. Bring every
level under 40 %, or say why a level cannot get there.

## 3. The materials that could not turn (#303 item 1)

Brick, marble, the props' wood, the sand band, the water's shade and stone's light. Where hue cannot turn within the ratchet, use what
pixel artists use instead:
- value steps that read at phone size;
- texture by the material's own logic: brick in courses with a lit top and a shaded mortar line, marble with a soft vein and a cool
  shade, wood with grain along the plank and a lit end, sand with ripples lit on one side;
- a turn the other way round the hue wheel, where it stays clear of the role colours.

Each material gets 4x crops, before and after, at desktop size. The ratchet is not loosened.

## 4. No wall repeats (#303 item 2)

A wide stone wall (Akershus's fortress, the quays at Langkaia and Bjørvika, the Opera's ramp) shows no repeat a person can find in one
view. Place each face's cracks, chips and stains by the piece's key, as the earth's stones are placed, or add seeded variants until no
view of 30 columns shows two identical faces side by side. Measure it: across every level, the largest number of identical adjacent
faces in one view, before and after.

## 5. Ekeberg's trees (#303 item 3)

Ekeberg's far-ridge trees (the evening woods at 0.2) and its quarry birch: give them `alive/crown.ts`'s lit clumps, in the far trees'
softer contrast. Make the evening woods read as woods, not beads.

## 6. The tool (#303 item 5)

`tools/glance/behind.ts` draws Gamle Oslo with its night tint (`render/night.ts`), as the game does. Re-measure the loud views behind
the lane with it, every level, and print the count.

## Pictures, and looking at them

- **Every level and the encore, on its side and upright,** before and after, at the middle of the level.
- **4x crops** of each material in items 2 and 3, before and after, at desktop size.
- **Gamlebyen's jetty** at 0:46 on its side, before and after.
- **Ekeberg's ridge** at desktop size, before and after.
- Look at each one yourself before you hand back. Say which five the lead should look at first.

## Docs, in the same change

- **ADR 0086** (the grain of things), amending 0070 (and 0049 for the walls, 0085 for the jetty). Its row in `docs/adr/README.md`.
- **HANDOVER:** a section for order 104 (how a level's ground under the lane is drawn, how a material gets marks by key, the jetty's
  test).
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `for-lars.md`: three places to look at on his phone (Bygdøy, Ekeberg, Akershus) and what to look for: does the ground read as sand,
    earth or stone, and does anything under the lane pull the eye off him?
- **`apps/viking/tools/review/o104/`:**
  - `before.md` (the plainness table, the repeat count, the loud views, the pictures' paths) and `after.md`;
  - `aspects.md`, with your score for V2 (V2.2, V2.4) and V3 (V3.1) with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app and from the root;
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - all 51 run files and the maze's ghosts byte-identical;
  - the front page (28 of 28 identical, `apps/landing` untouched);
  - `hear.ts --check`.
- **Order 51's walk:** frames will change. Say how many, and look at the ones that changed most.
- **The frame walk** (`frame.test.ts`) passes on every route, on its side and upright. The mirrored walk
  (`MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"`) is no worse than order 103's (33 pass, 1 fail, Korketrekkeren).
- **The speed count** (`alive/speeds.test.ts`) and the upright sky counts hold.
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **Time:** suite time is no more than 15 s more than `origin/main`'s in the same hour. Draws stay within ADR 0063's rule; frame time
  is named.

## If you cannot do all of it

In this order:
1. Item 1, the jetty.
2. Item 2's measure, then item 2 in the five plainest levels by it.
3. Item 6 (small, and it makes the loud-view count honest for the rest).
4. Item 2 everywhere else.
5. Item 3.
6. Item 4.
7. Item 5.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **The plainness:** per level, before and after (item 2's table).
3. **The materials:** what each got, with the crops' paths. Say where the ratchet stopped you.
4. **The walls:** the repeat count before and after.
5. **The loud views** behind the lane, with the night tint, before and after.
6. **The measures:**
   - tests, tsc and sizes;
   - the front page, the run files and the maze;
   - the walk, the frame walk and the mirrored walk;
   - the speed count, the links and suite time;
   - draws and frame time.

   Say which did not finish.
7. **Pictures** under `~/.cache/claude-scratch-larshansen/o104/shots/`, with the first five to look at.
8. **For Lars:** what only a person can judge. Does the ground read as its material on a phone? Does anything under the lane pull the
   eye off him?
9. **Undo:** every change in one line.
10. **Departures, doubts, and found and not fixed:** one line each, with where.
11. **The branch and commits.** Say what of yours is still running, if anything.
