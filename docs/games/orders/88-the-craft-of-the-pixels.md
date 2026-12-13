# Order 88: the craft of the pixels

Written 13 December 2026 by the lead session, after order 87 (the pad under the thumb). This is the aspect map's V2, pixel art and
rendering craft, at 2.5 of a target 4 (weight 3, priority 4.5). Lars on Silksong: "its art is soooo fucking good". Ours is clean and
correct; the map says it is plain.

## Why

`state.md` V2 (the red team upheld 2.5):
- **G35** (V2.2, impact 2, effort L; #299): ramps barely shift hue, and large areas are flat two-tone fills, so materials read flat. Trees are
  flat discs in two tones, clouds flat white blocks, and the bridges, quays and walls large flat fills with speckle
  (`docs/games/shots/12-vigelandsparken.png`, `06-akerselva.png`). Ramps stay within one hue (at most 40 degrees across a whole ramp),
  where the teaching sources shift about 20 degrees a step: warmer toward the light, cooler into shadow.
- **G36** (V2.4, impact 2, effort M; #300): backdrops right behind the lane compete in detail and saturation with the enemies. The Akerselva
  mill stands right behind the lane at full saturation and detail, as busy as the enemies in front of it. Ground tiles also repeat
  visibly across wide walls.
- **G37** (V2.7, impact 1, effort S; #301): no single rule for sub-pixel motion. The camera floors to art pixels and the depth canvases glide
  at device pixels: two rules, never written down.

Silksong's craft is in its materials: stone that reads as stone, foliage in clusters lit from one side, light and shadow that change
hue as well as value, and quiet behind the play so the figures read. That is the bar.

## Before you start

- **Read first:**
  - `CLAUDE.md`, `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (the newest first);
  - `docs/games/aspects/README.md`, and in `model.md` and `state.md`: V2 (all of it), V1 (art direction) and V3 (colour and light);
  - `docs/games/COLOUR.md` (each level's plan), `GRAIN.md`, and the ADRs on colour, the role code and ground (`docs/adr/README.md` names
    them: 0039, 0049, 0064 and others);
  - then the code: the kit's `palette.ts`, `paint.ts`, `backdrop.ts`, `oslo.ts` and `landmarks.ts`; the viking game's `render/tiles.ts`
    (`TEXTURED`, `drawTiles`), `render/backdrop.ts`, `alive/midground.ts`, `alive/far.ts`, `alive/natural.ts`, and the colour tests
    (`render/palette.test.ts`, `warning.test.ts`).
- **Branch.** The lead has made `craft` from origin/main with this order as its first commit. Commit as you go on it. Do not push, do
  not delete any branch.
- **How to work:**
  - Bun only. One heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189. Kill your own headless Firefox and preview servers by PID. Never `pkill -f` with a pattern
    that matches your own shell's command line. Remove your runs' `/tmp/tmp-*.xpi` files.
  - Keep pictures and working files under `~/.cache/claude-scratch-larshansen/o88/`.
  - Take pictures as a phone shows them (`tools/shots.ts --phone=iphone|android|pixel`, each with `-side`), and at desktop size
    (1280 x 800), where the art is largest and its faults show most.
- **Hands off:** `post/`, `apps/landing`, `infra/`, `.github/` and `docs/games/aspects/`. ADR 0014 stands.
- **The front page shares the kit's palette, paint and scenery.** Its 28 pictures stay byte-identical. Re-ramp and redraw on the viking
  side, or opt-in in the kit (a new ramp the viking page asks for), never by changing what the front page draws.

## The rules that cannot bend

- **The rules do not change.** Every run file and the maze's runs and ghosts stay byte-identical. This order changes how things are
  drawn, never where.
- **The role code holds.** Red hurts, pale blue moves, yellow says stand here, cyan says use (ADR 0039). No new ramp brings scenery
  within the colour test's distance of a role colour (`warning.test.ts`, `palette.test.ts`); the tests may not be loosened to let it.
- **Him first.** Nothing behind the lane becomes busier or more saturated than the figures. G36 asks for the opposite.
- **Each level keeps its mood.** `COLOUR.md`'s plan for each level's hour, sky and key colours stands. A ramp may shift hue; it may not
  change a level's light.

## 1. Materials that read (G35)

Re-ramp and redraw the five most-seen materials, the way pixel artists teach it: each step toward the light warmer and lighter, each
step into shadow cooler and darker, about 15 to 20 degrees of hue a step, and value steps that read at phone size.
- **Stone** (Akershus's walls, quays, the Opera's ramp): blocks with a lit top edge and a shaded joint, not a flat fill with speckle.
- **Earth** (the ground under the lane, ADR 0049): a few strata and stones, lighter at the top where the grass meets it.
- **Foliage** (trees, hedges, the forest): clusters lit from the top left with a darker core and a few highlight leaves, not flat discs.
- **Brick and wood** (houses, the mill, the quays' boards): courses and grain at one rhythm, lit edge and shaded edge.
- **Water** (the fjord, the river, the lake): a shift from the sky's colour at the top to a deeper colour below, and highlights in the
  light's own hue.
- **Clouds:** lit tops and shaded undersides in the sky's own colours, not flat white blocks.

Measure: for each material, its ramp's hue shift per step and value range, before and after. Show each material close, before and after.

## 2. Quiet behind the play (G36)

- Measure the saturation and value of every backdrop right behind the lane against the figures, in all sixteen levels and the encore.
- Knock back any backdrop within 0.1 of the figures, by saturation, by value toward the level's air, or by less detail. Start with the
  Akerselva mill.
- Break visible repetition on wide walls and grounds (a second tile, a seeded variant, a crack or a stain every so often).

## 3. One rule for sub-pixel motion (G37)

Write in DESIGN.md how things move by less than a pixel: what floors to art pixels and what glides at device pixels, and why. If the two
behaviours today are a fault, make them one. Say what a phone will show.

## Pictures, and looking at them

- **Before and after,** at 1280 x 800 and on the iPhone upright: each level's start and middle.
- **Close crops** of each material, before and after, at four times.
- **Look at every pair yourself.** Do the materials read as stone, earth, leaves, wood and water? Is he still first? Is anything behind
  the lane louder than an enemy? Does each level keep its light?
- **For the lead:** a contact sheet of every level at desktop size, before and after, and the first five pictures to show Lars.

## Docs, in the same change

- ADR 0070: the ramps (hue shift per step, value steps), the materials, quiet behind the play, the sub-pixel rule. Its row in
  `docs/adr/README.md`.
- `COLOUR.md` and `GRAIN.md` where a ramp or a material changes. DESIGN.md: the sub-pixel rule.
- HANDOVER: a section for order 88.
- The handbook: start-here, roadmap ("In flight" while building), lessons, resources, and `for-lars.md` (where to see the materials).
- `apps/viking/tools/review/o88/`: `before.md`, `after.md`, and `aspects.md` with your scores for V2 (V2.2, V2.4, V2.7) and V1, with
  evidence. The lead moves the scores.

## Measures that must hold

- `bun test` green in all four packages and with `REACH=classic`; tsc clean inside each app and from the root; `bun run build` clean.
  Read the pass and fail counts; do not grep for "pass" alone.
- **The first script** under 58,900 bytes gzipped (about 58,544 now). Give each chunk's growth.
- **Unchanged:** the front page 28 of 28 byte-identical, `apps/landing` untouched; every run file; the maze's runs and ghosts;
  `hear.ts --check`.
- **The colour tests** pass unloosened: the role code, the warning distance, him in the palette.
- **Order 51's walk:** say how many frames changed and why; the census of what lies over a target does not get worse.
- **The heaviest frame** of each level within 5 % of order 87's, upright and on its side (texture costs draws: draw once and copy, ADR
  0036).
- **links.ts** passes, and every for-lars address comes up as named.
- **The viking suite's time** against `origin/main` the same hour: add no more than 15 s.

## If you cannot do all of it

In this order:
1. Stone, foliage and earth re-ramped and redrawn.
2. Quiet behind the play.
3. Water, brick and wood, and the clouds.
4. The sub-pixel rule.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each item is done.

## Hand back

1. Each item: done, partly or not, and why.
2. Per material: the ramp before and after (hue shift per step, value range); per level: the backdrop behind the lane against the
   figures before and after.
3. The measures: tests, tsc, sizes, the front page, run files, maze, walk frames changed, suite time, frame time.
4. The contact sheets and crops under `~/.cache/claude-scratch-larshansen/o88/shots/`, with the first five to look at.
5. What only a person can judge, for Lars: do the materials read, does it look crafted rather than clean, is anything too busy.
6. Every undo in one line.
7. Departures, doubts, and found and not fixed (one line each, with where).
8. The branch and commits. Confirm nothing of yours is left running.
