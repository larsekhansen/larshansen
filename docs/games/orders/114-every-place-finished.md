# Order 114: every place finished

Written 21 December 2026 by the lead session, after order 113 (the pause, by every hand). This order takes five art issues from the
open backlog, each a drawing an earlier round left at its first idea or at mark 2 of the rounds' 1-to-3 scale (3 is the plainest):
- **#150:** Vigelandsparken's statues and the Scream's sky were left at their idea (order 49).
- **#146:** the night skies, the Scream's sky, Korketrekkeren's run and a grey cover are still at mark 2 (order 58).
- **#147:** what is thrown, and Gamle Oslo's houses and block, are still at mark 2 (order 53).
- **#151:** Sagene and Kampen kirke are only glimpsed, and Bygdøy's far view shows through one gap (order 44).
- **#152:** Langkaia shares its far hills and shore with four levels and the map (order 44).

Lars on Silksong: "its art is soooo fucking good". Every place in Silksong is its own, finished to its edges. Vikingfjorden's drawing
is its strongest side (V1 4 of 5, V2 at its target), but these five issues are the places where a player can still see an idea rather
than a finished thing. The aspects are V1 (art direction, 4 of a target 5, weight 3), W2 (world and sense of place, 3 of 4) and V3
(colour, light and atmosphere, 3 of 4). The other aspects near the top of the ranking wait for a person: A1, Q3 and A3 for Lars's ears,
and P2, P3 and T1 for a phone in a hand.

Many rounds have drawn since these issues were written (orders 81, 82, 86, 88, 96, 103, 104 and 105 all touched skies, far views and
materials). Some of the five may already be done. **Item 0 finds out first**, and nothing is redrawn that is already finished.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - V1, V3 and W2 in `docs/games/aspects/model.md` and `state.md`;
  - `docs/games/COLOUR.md` (each level's hour, sky and key colours) and `GRAIN.md`;
  - ADRs 0002 (everything drawn in code), 0014 (privacy), 0039 (the role code), 0063 (depth: the cost rule), 0064 (a colour script),
    0068 (the air that moves), 0070 (the craft of the pixels), 0072 (the quality ladder), 0085 (the depth between), 0086 and 0087;
  - the after.md of the orders each issue names (`apps/viking/tools/review/o44/`, `o49/`, `o53/`, `o58/`), and of orders 96, 104
    and 105;
  - issues #146, #147, #150, #151 and #152.
- **Then the code:**
  - the levels' files in `apps/viking/src/levels/` (`vigelandsparken.ts`, `ekeberg.ts`, `gamlebyen.ts`, `korketrekkeren.ts`,
    `holmenkollen.ts`, `langkaia.ts`, `bygdoy.ts`, `akerselva.ts`, `kartArt.ts`, `encore.ts`, and any other that a far view is shared
    with);
  - the far views and skies: where the shared far hills and shore are drawn, and which levels and the map use them;
  - what is thrown (`render/` and `game/enemies.ts`: the slinger's stone, the squirrel's cone, the snowballs and anything else thrown);
  - the colour tests (`render/palette.test.ts`, `warning.test.ts`, `alive/ground.test.ts`, `alive/craft.test.ts`) and what the
    order-26 ratchet measures;
  - `tools/glance/` (`behind.ts`, `plain.ts`, `repeat.ts`) and `tools/shots.ts`.
- **Branch.** The lead has made `finished` from origin/main with this order as its first commit. Commit as you go on it. Do not push,
  and do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f`, or `pgrep -f` plus kill, with a pattern that matches
    your own shell's command line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o114/`.
  - Take pictures as a phone shows them (`tools/shots.ts --phone=iphone|android|pixel`, each with `-side`), and at desktop size
    (1280 x 800), where the art is largest and its faults show most. Use 4x crops for anything small (a statue, a thrown stone).
  - **Never request a file of the live site that does not exist yet.** Cloudflare then keeps the site's HTML under that name for about
    two hours (order 110's lesson).
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - `packages/pixelkit`: only an opt-in that the viking page alone asks for, with the front page's 28 pictures and its sounds the
    same. Say why first in after.md.
  - ADR 0014 stands: real public places only, nothing private, no street addresses.
- **Your context is limited.** The last builders handed back near 100,000 to 370,000 tokens.
  - Keep tool output short (`| tail`, `| head`, counts rather than lists).
  - **Run the viking suite after each item's commit**, not only at the end.
  - Copy order 113's measures chain (`~/.cache/claude-scratch-larshansen/o113/bin/measures113.sh`) and order 105's draws and frame
    time steps (`~/.cache/claude-scratch-larshansen/o105/bin/`), and start the chain the moment the code is final. **Copy their inputs
    too (the places lists from order 103: `work/places-390x844.tsv`, `work/places-844x390.tsv`), make each step check that its input
    exists, and check the paths of the tools it calls.**
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.
- **Pictures are deterministic.** Order 51's walk of the same code is byte-identical from one session to the next. A frame that
  differs, differs because of the code.

## The rules that cannot bend

- **Nothing the game does changes:** all 51 run files and the maze's ghosts stay byte-identical. This order changes how things are
  drawn, never where. Nothing new can be touched, stood on or hit, and no hitbox changes, not even a thrown thing's.
- **The role code holds.** Red hurts, pale blue moves, yellow says stand here, cyan says use (ADR 0039). A thrown thing stays as
  readable as a threat as it is now, or more so. No new drawing brings scenery within the colour tests' distance of a role colour, and
  the tests may not be loosened to let it.
- **Him first.** Nothing behind the lane becomes busier or more saturated than the figures. The loud views behind the lane
  (`behind.ts --plain`) stay at 1. A statue or a landmark never stands where he or a threat must be read.
- **Each level keeps its mood.** `COLOUR.md`'s plan for each level's hour, sky and key colours stands. A night stays a night: finish
  it, do not light it up.
- **Real places, drawn as they are.** Vigelandsparken's sculptures, Kampen kirke, Sagene kirke, the islands off Langkaia and Bygdøy's
  views are real and public. Draw their shapes as a person who knows Oslo would recognise them, in the game's own pixel hand. Use
  public reference only; nothing private.
- **The first script** stays at most 58,500 bytes gzipped. It is 58,460 now by the root build: 40 bytes of room. Everything new goes in
  a level's file or feel's chunk.
- **Cost:** ADR 0063's rule. A level's heaviest frame may have at most 10 % more draws than before (`?debug&perf`, rectangles and
  copies), upright and on its side. What can be drawn once and copied is drawn once. Name the frame time at the ten heaviest places,
  before and after.
- **The quality ladder** (ADR 0072): anything new that is drawn per frame is dropped at the rungs that drop the mid-ground's detail.
- **Difficulty:** untouched (Lars's rule).

## 0. Measure what is still unfinished

For each of the five issues, find every place it names in today's build. Picture it upright (390 x 844), on its side (844 x 390) and
at desktop size, with 4x crops of anything small. Then judge it on the rounds' 1-to-3 scale (3 the plainest), and say plainly whether
the issue still holds, partly holds or is done, and what a player sees.

Put it in `before.md`: one row for each thing named, with its picture and your judgement. The lead closes the issues that are done.

## 1. Vigelandsparken (#150, and its part of #146)

- **The statues.** The park's granite and bronze figures are the place's whole idea. Make them read as Vigeland's: people in groups,
  the Monolith's column of bodies, the Wheel of Life, the bridge's figures. Each should read as figures at phone size and as sculptures
  at desktop size, not as posts or blobs. Granite is pale grey and weathered; bronze is dark and green-brown.
- **The Scream's sky,** wherever the issue means it (Vigelandsparken's and Ekeberg's): finished as a sky, its bands flowing, its colour
  held to COLOUR.md's plan.

## 2. Gamle Oslo, what is thrown, and the other mark-2 places (#147 and the rest of #146)

Take these in order of how much a player sees them, and say why:
- **What is thrown:** the slinger's stone, the squirrel's cone, snowballs and anything else thrown. Each needs a shape and a light at
  phone size, and stays a threat by the role code. #148 says the stone and the cone are at the limit of their size: do not make them
  smaller.
- **Gamle Oslo's houses and block:** the old wooden houses and the block finished to the standard of orders 88, 104 and 105's
  materials.
- **The night skies:** stars, moon and clouds finished, the dark kept dark.
- **Korketrekkeren's run, and a grey cover's sky** (Holmenkollen's, if that is the one): finished without becoming loud.

## 3. Each place its own far view (#151 and #152)

- **#152:** find every level, and the map, that shares Langkaia's far hills and shore. Give each the far view of where it is: what you
  would see from there across the fjord or the valley. Keep the shared drawing only where the view really is the same.
- **#151:** Sagene kirke and Kampen kirke should be seen, not only glimpsed, in the levels where they are the landmark. Give Bygdøy's
  far view more than one gap.

## 4. Seen by Lars

- Add `?debug` addresses that put the camera on each finished place, and add them to `apps/viking/tools/links.ts`.
- Add a short section in `for-lars.md`: where to look, with an address for each, before and after side by side if a picture is
  attached.

## Pictures

- before.md: item 0's pictures.
- after.md: the same places, the same sizes, before and after side by side, and both languages wherever a sign or a name shows.

Look at every picture before you call an item done, at 4x where the thing is small.

## Docs, in the same change

- **ADR 0096** (every place finished), saying what it amends (0063, 0064 or 0070, if they change).
- **COLOUR.md**, if a level's sky or key colours change in any way.
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `for-lars.md`.
- **`apps/viking/tools/review/o114/`:**
  - `before.md` (item 0) and `after.md`;
  - `aspects.md`, with your scores for V1, W2 and V3, with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app (review.sh's own root check is the one to read);
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - all 51 run files and the maze's ghosts byte-identical;
  - the front page (28 of 28 identical, `apps/landing` untouched) and its sounds;
  - `hear.ts --check`.
- **Order 51's walk:** frames will change. Say how many, and look at the ones that changed most.
- **The frame walk** (`frame.test.ts`) passes on every route, on its side and upright. The mirrored walk
  (`MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"`) is no worse than order 113's (33 pass, 1 fail, Korketrekkeren).
- **Unchanged checks:** the speed count (`alive/speeds.test.ts`), the jetty's test (`alive/between.test.ts`), the upright sky counts,
  and `tools/glance/repeat.ts` (still 0 identical pairs side by side) all hold.
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **The first script** at most 58,500 bytes gzipped by the root build.
- **Time:** suite time is no more than 15 s more than origin/main's in the same hour. Draws stay within ADR 0063's rule, and frame time
  is named.

## If you cannot do all of it

In this order:
1. Item 0.
2. Item 1.
3. Item 2, what is thrown first.
4. Item 3.
5. Item 4.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done. Start the measures
chain before your context runs low, not after.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **Item 0's table**, with each issue's verdict: still holds, partly, or done.
3. **What each place got,** with the paths of the before and after crops. Say where the role code, the ratchet or the cost rule
   stopped you.
4. **The measures:**
   - tests, tsc and sizes;
   - the front page, the run files and the maze;
   - the walk, the frame walk and the mirrored walk;
   - draws and frame time;
   - the links and suite time.

   Say which did not finish.
5. **Files** under `~/.cache/claude-scratch-larshansen/o114/`, with the three pictures to look at first.
6. **For Lars:** what only a person can judge.
7. **Undo:** every change in one line.
8. **Departures, doubts, and found and not fixed:** one line each, with where.
9. **The branch and commits.** Say what of yours is still running, if anything.
