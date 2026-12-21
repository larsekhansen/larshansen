# Order 117: every place finished, upright too

Written 21 December 2026 by the lead session, after order 116 (the mix in the player's hand). Order 114 finished the places that were
still at their first idea, and left a list in #409. Most of what it left shows on an upright phone, which is how most people will play:
- **(3) The night skies upright.** Gamlebyen's tall sky is thin over the wall.
- **(4) Korketrekkeren's run upright.** The snow under the lane is a plain band.
- **(1) Sagene kirke** at Akerselva stands behind the terrace's wall and the trees, so it is only glimpsed.
- **(2) Bygdøy's far view** is seen through one gap.
- **(5) Gamle Oslo's wooden houses.** Their boards have no grain; they were left at mark 2.
- **(7) Kampen kirke's** lit belfry is subtle and may still read as dark on dark at phone size.
- **(6) Thrown things in flight.** No picture has caught the new stone or cone in flight in play. A `?debug` step that holds one in
  flight would let a person see it at speed.

One more from the backlog:
- **#167:** the penguin's drawing is a pixel or two narrower than its box (order 76). The box is a rule of play and stays. The drawing
  is widened to fill it, so what you see is what hits you.

Lars on Silksong: "its art is soooo fucking good". Every place in it is finished to its edges, at every size it is seen. The aspects are
V1 (art direction, priority 3), V3 (colour and light) and W2 (sense of place). #410 (the ridge behind Vigelandsparken, Munch's sky,
the bronzes) waits for Lars; leave those as they are.

Read each issue in full before you start on it: what it says is the measure of done. **Item 0 finds out first** what is still
unfinished, and nothing is changed that is already right.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - V1, V3 and W2 in `docs/games/aspects/model.md` and `state.md`;
  - `docs/games/COLOUR.md` (each level's hour, sky and key colours) and `GRAIN.md`;
  - ADRs 0002 (everything drawn in code), 0014 (privacy), 0039 (the role code), 0063 (depth: the cost rule), 0064 (a colour script),
    0066 (him larger on an upright phone), 0070 (the craft of the pixels), 0072 (the quality ladder), 0085 (the depth between), 0086,
    0087 and 0096;
  - the after.md of orders 114, 104 and 105 (`apps/viking/tools/review/o114/` and the rest), and of order 76 for the penguin;
  - issues #409 and #167.
- **Then the code:**
  - the levels' files in `apps/viking/src/levels/` (`gamlebyen.ts`, `korketrekkeren.ts`, `akerselva.ts`, `bygdoy.ts`, `nabolaget.ts`,
    and whichever draws the penguin);
  - how the upright view is drawn: the tall sky above the bar and the ground below the lane (ADR 0066; the upright sky counts);
  - what is thrown (the slinger's stone, the squirrel's cone) and `debug.ts` (its `?debug` steps);
  - the colour tests (`render/palette.test.ts`, `warning.test.ts`, `alive/ground.test.ts`, `alive/craft.test.ts`, `alive/props.test.ts`);
  - `tools/glance/` (`behind.ts`, `plain.ts`, `repeat.ts`) and `tools/shots.ts`.
- **Branch.** The lead has made `upright` from origin/main with this order as its first commit. Commit as you go on it. Do not push,
  and do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f`, or `pgrep -f` plus kill, with a pattern that matches
    your own shell's command line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o117/`.
  - Take pictures as a phone shows them (`tools/shots.ts --phone=iphone|android|pixel`, each with `-side`), **upright first**, and at
    desktop size (1280 x 800). Use 4x crops for anything small (a church's tower, a board's grain, the penguin).
  - **Never request a file of the live site that does not exist yet.** Cloudflare then keeps the site's HTML under that name for about
    two hours (order 110's lesson).
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - `packages/pixelkit`: only an opt-in that the viking page alone asks for, with the front page's 28 pictures and its sounds the
    same. Say why first in after.md.
  - What #410 asks Lars: Vigelandsparken's ridge, Ekeberg's sky, the bronzes, the Monolith and the Wheel stay as order 114 left them.
  - ADR 0014 stands: real public places only, nothing private, no street addresses.
- **Your context is limited.** The last builders handed back near 125,000 to 370,000 tokens.
  - Keep tool output short (`| tail`, `| head`, counts rather than lists).
  - **Run the viking suite after each item's commit**, not only at the end.
  - Copy order 114's measures chain (`~/.cache/claude-scratch-larshansen/o114/bin/`), with its draws and frame time steps and the
    places lists, and start it the moment the code is final. **Copy its inputs too, make each step check that its input exists, and
    check the paths of the tools it calls.**
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.
- **Pictures are deterministic.** Order 51's walk of the same code is byte-identical from one session to the next. A frame that
  differs, differs because of the code.

## The rules that cannot bend

- **Nothing the game does changes:** all 51 run files and the maze's ghosts stay byte-identical. This order changes how things are
  drawn, never where. Nothing new can be touched, stood on or hit, and no hitbox changes. The penguin's box stays exactly as it is;
  only its drawing grows to fill it.
- **The role code holds** (ADR 0039). Red hurts, pale blue moves, yellow says stand here, cyan says use. No new drawing brings scenery
  within the colour tests' distance of a role colour, and the tests may not be loosened to let it. The penguin stays in its role's
  colours.
- **Him first.** Nothing behind the lane becomes busier or more saturated than the figures. The loud views behind the lane
  (`behind.ts --plain`) stay at 1. The tall sky upright is a sky: it frames him and the bar and never competes with either.
- **Each level keeps its mood.** `COLOUR.md`'s plan for each level's hour, sky and key colours stands. A night stays a night: finish
  it, do not light it up.
- **Real places, drawn as they are.** Sagene kirke, Kampen kirke and Bygdøy's views are real and public. Draw their shapes as a person
  who knows Oslo would recognise them, in the game's own pixel hand. Use public reference only; nothing private.
- **The first script** stays at most 58,500 bytes gzipped. It is 58,461 now by the root build: 39 bytes of room. Everything new goes in
  a level's file or feel's chunk.
- **Cost:** ADR 0063's rule. A level's heaviest frame may have at most 10 % more draws than before (`?debug&perf`, rectangles and
  copies), upright and on its side. What can be drawn once and copied is drawn once. Name the frame time at the ten heaviest places,
  before and after.
- **The quality ladder** (ADR 0072): anything new that is drawn per frame is dropped at the rungs that drop the mid-ground's detail.
- **Difficulty:** untouched (Lars's rule).

## 0. Measure what is still unfinished

For each of #409's seven points and #167, picture it in today's build. Show the upright views on an iPhone and an Android, and the
penguin at 4x with its box drawn over it. Say whether it still holds, partly holds, or is already finished. Put it in `before.md` as a
table: one row per point, its picture, and your verdict.

## 1. The places upright (#409 points 3 and 4)

- **The night skies upright:** Gamlebyen's tall sky, and every other night level's, carries the night as the wide view does (the
  stars, the haze, the moon or the city's glow, as `COLOUR.md` gives each), not a thin band over the wall. List every night level
  upright and finish each one that is thin.
- **Korketrekkeren's run upright:** the snow under the lane is snow, with the grain of a packed, sledged run (tracks, a ridge, the
  light on it), not a plain band. Check every other level's ground under the lane upright too (order 104 carried the ground's
  material down), and name any that is still a plain band.

## 2. The churches and the far view (#409 points 1, 2 and 7)

- **Sagene kirke** seen as itself, not glimpsed: its tower and spire read at phone size where the level shows it.
- **Bygdøy's far view** seen through more than one gap where the level's layout allows it, or say why not.
- **Kampen kirke** reads as a church at phone size, not dark on dark. A night stays a night.

## 3. The penguin and the wooden houses (#167, #409 point 5)

- **The penguin's drawing** fills its box, as the other enemies' drawings fill theirs, with no hitbox change. Picture it at 4x with
  its box drawn over it, before and after.
- **Gamle Oslo's wooden houses:** their boards get a grain (GRAIN.md's rules: a wall never shows one face twice side by side).

## 4. Thrown things in flight (#409 point 6)

Add a `?debug` step that holds a slinger's stone or a squirrel's cone in flight in view, as other steps hold a moment (for example
`?debug&level=bygdoy&thrown`). Picture each at phone size in play, and put the address in for-lars.md.

## Pictures

- `before.md`: item 0's pictures.
- `after.md`: each point before and after side by side, upright on an iPhone first, then on its side, then at desktop size; 4x where
  small.

Look at every picture before you call an item done.

## Docs, in the same change

- **An ADR** only if a rule changes (0098 is the next number). If nothing is a rule, no ADR: say so in after.md.
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `HANDOVER.md`: a short section for order 117, as order 116's;
  - `for-lars.md`: a short section with an address for each thing to look at;
  - `COLOUR.md` and `GRAIN.md` where a level's plan or a material's rule changes.
- **`apps/viking/tools/review/o117/`:**
  - `before.md` (item 0) and `after.md`;
  - `aspects.md`, with your scores for V1, V3 and W2, with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - a test where a test can hold it: the penguin's drawing against its box, and the night skies upright (the upright sky counts);
  - tsc clean inside each app (review.sh's own root check is the one to read);
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - all 51 run files and the maze's ghosts byte-identical;
  - the front page (28 of 28 identical, `apps/landing` untouched) and its sounds;
  - `hear.ts --check`.
- **Order 51's walk:** frames will change. Say how many, and look at the ones that changed most.
- **The frame walk** (`frame.test.ts`) passes on every route, on its side and upright. The mirrored walk
  (`MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"`) is no worse than order 116's (33 pass, 1 fail, Korketrekkeren).
- **Unchanged checks:** the speed count (`alive/speeds.test.ts`), the jetty's test (`alive/between.test.ts`), the upright sky counts,
  the props' colour rule (`alive/props.test.ts`), and `tools/glance/repeat.ts` (still 0 identical pairs side by side) all hold.
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **The first script** at most 58,500 bytes gzipped by the root build.
- **Time:** suite time is no more than 15 s more than origin/main's in the same hour. Draws stay within ADR 0063's rule, and frame time
  is named.

## If you cannot do all of it

In this order:
1. Item 0.
2. Item 1.
3. Item 3.
4. Item 2.
5. Item 4.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done. Start the measures
chain before your context runs low, not after.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **Item 0's table**, with each point's verdict: still held, partly, or already finished.
3. **What each got,** with the paths of the before and after crops. Say where a rule stopped you.
4. **The measures:**
   - tests, tsc and sizes;
   - the front page, the run files and the maze;
   - the walk, the frame walk and the mirrored walk;
   - draws and frame time;
   - the links and suite time.

   Say which did not finish.
5. **Files** under `~/.cache/claude-scratch-larshansen/o117/`, with the three pictures to look at first.
6. **For Lars:** what only a person can judge.
7. **Undo:** every change in one line.
8. **Departures, doubts, and found and not fixed:** one line each, with where.
9. **The branch and commits.** Say what of yours is still running, if anything.
