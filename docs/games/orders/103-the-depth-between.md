# Order 103: the depth between

Written 16 December 2026 by the lead session, after order 102 (one hand). This order covers the aspect map's V5 (depth, parallax and
layering: 3.5 of a target 5, weight 3, priority 4.5, the highest not waiting on a person). Its sub-aspects are V5.1 (layers and speeds),
V5.3 (things in front and focus) and V5.6 (occlusion, scale): gap G42's remainder (#365). It also takes the first item of #338, the night skies.

Lars named Silksong's parallax as what he loves most in it ("godlike"). The game has six depth canvases (`openPage([0.12, 0.2, 0.4,
0.6, 1, 1.5])` in `main.ts`). After order 81 a level had six to nine distinct scroll speeds on its side (its table,
`apps/viking/tools/review/o81/after.md`): Gamlebyen and the encore six; Stortinget, Bygdøy, Korketrekkeren and Bjørvika seven. Order
86's air may have added one or two (motes at 0.85, far smoke at 0.3); item 1 counts them.
Between the mid-ground at 0.6 and the lane at 1 there is nothing but motes (`BACK`, 0.85, `alive/air.ts`). That is the band where
parallax is felt most: things just behind him that slide past a little slower than the ground. The lead held V5 at 3.5 after order 96
because "the far layers are quieter and fuller but not deeper (no new speed or layer)", because the night sky stays 30 % plain or more
at Slottet, Østensjøvannet and Stortinget, and because nobody has seen the sky move on a phone. This order answers the first two.

## Why

- **G42's remainder** (V5.1; impact 3): few distinct speeds, and no layer of the place's own things between the mid-ground and the lane.
  The model's 5 asks for "many distinct speeds from sky to lane (Open Surge's range, up to 15), several layers moving on their own,
  foreground in every level that frames without hiding, near and far layers softened so the lane stays first".
- **V5.1-3** (should; absent): speeds are not counted per level anywhere but a table in order 81's after.md.
- **#338 item 1:** by the eye's stricter count (`render/upright.test.ts`, printed, not held) the upright night is 30.0 % plain at
  Slottet, 30.4 at Østensjøvannet and 34.8 at Stortinget.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - V5 and V4 in `docs/games/aspects/model.md` and `state.md`;
  - ADRs 0002 (everything drawn in code), **0063 (depth: read all of it; its cost rule and its reduced-motion rule)**, 0064, 0068
    (the air that moves), 0072 (light on the phone: the quality ladder), 0078 (a sky never empty);
  - order 81's after.md (the speeds table) and order 96's; issue #338.
- **Then the code:**
  - `src/main.ts` around `farPass` and `openPage` (the passes and their speeds), `render/haze.ts`, `render/light.ts` (`layers`, the
    rungs);
  - `src/alive/midground.ts`, `band.ts`, `air.ts`, `depth.ts`, `upright.ts`, `fore.ts`, `forecheck.ts`;
  - two or three level files to see how a place's far art is made (`levels/slottet.ts`, `levels/gamlebyen.ts`, `levels/bjorvika.ts`);
  - `src/game/framewalk.ts` and `frame.test.ts` (what must stay readable), `render/upright.test.ts`.
- **Branch.** The lead has made `between` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and
  do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time, with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f` or `pgrep -f` plus kill with a pattern that matches your
    own shell's command line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o103/`.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - ADR 0014 stands.
  - The front page's 28 pictures stay byte-identical. The depth canvases are the kit's (`packages/pixelkit`): change the viking page's
    layers in the viking page's code, never the kit's shared behaviour.
- **Your context is limited.** The last six builders were made to hand back near 350,000 tokens, before their measures finished.
  - Keep tool output short.
  - **Run the viking suite after each item's commit**, not only at the end.
  - Copy order 102's measures chain (`~/.cache/claude-scratch-larshansen/o102/bin/measures102.sh` and what it calls) and start it the
    moment the code is final.
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.
- **Pictures are deterministic.** Order 51's walk of the same code is byte-identical from one session to the next (order 102's lesson,
  "'It is the clouds' is a claim to test"). A frame that differs, differs because of the code.

## The rules that cannot bend

- **Nothing the game does changes:** all 51 run files and the maze's ghosts byte-identical. Nothing new can be touched, stood on or hit.
- **The lane stays first.** Nothing new is drawn over him, an enemy, something to take, or the stretch he reads (the frame walk holds
  it). What is new behind the lane is softened into the level's air (haze, darker or lighter toward it), so a figure on the lane stands
  out from it at least as well as from what was there before: measure his and the enemies' contrast against the new layer where they
  cross it, and say the lowest.
- **The first script** stays at most 58,500 bytes gzipped. It is 58,440 now. Everything new goes in feel's chunk or later, as the
  mid-ground does.
- **Cost:** ADR 0063's rule, a level's heaviest frame at most 10 % more draws than before (`?debug&perf`, rectangles and copies), upright
  and on its side. Upright frames are already slower (#248): name the frame time at the ten heaviest places, before and after.
- **The quality ladder** (ADR 0072): what is new is dropped at the same rungs as the mid-ground, so a slow phone draws what it drew.
- **Reduced motion:** as ADR 0063 says for the band and the mid-ground.
- **Difficulty:** untouched (Lars's rule).

## 1. Count the speeds

Write the count V5.1-3 asks for, as a test: for every level and the encore, on its side (844 x 390) and upright (390 x 844), the
distinct scroll speeds that carry something on screen somewhere in the level (a canvas with nothing drawn on it does not count; a
receding plane counts as one). Print the table; hold each level at its count from now on (a level may gain speeds, not lose them).
Commit it with the counts before.

## 2. The layer between

In every level and the encore, add the place's own things between the mid-ground (0.6) and the lane (1): a layer at about 0.8, or two
(0.75 and 0.9), whichever the place wants. What belongs there is the place's: lamp posts, railings and tree trunks in a park, the masts
and bollards of a quay, columns and arches by the Storting, gravestones' trees and the church wall at Gamlebyen, pylons and fences by
the track, spruce trunks in the forest. They should:
- pass close behind him, so their slide against the ground is the strongest depth the eye gets (V5.1, V5.6);
- be sparse enough that the lane's backdrop still reads: a few pieces per screen, with gaps;
- be drawn in the level's own palette and air, softened as the rule above asks;
- follow the camera up and down by their own share, as the other layers do (ADR 0063's vertical parallax), upright too;
- fit the hour and the sky (a lamp lit at night where the place has lamps).

Draw them in the way the mid-ground is drawn (feel's file), on a canvas of their own if that is what it takes. Say what each costs.

## 3. More speeds where there are fewest

After item 2, every level and the encore on its side has **at least nine** distinct speeds, by item 1's count; upright at least eleven.
Where a level is short, give it the speeds its place suggests: a far band split in two (a ridge behind the far town), the mid-ground's
pieces at two depths, a receding plane. A speed counts only if its pieces are on screen across most of the level, not once.

## 4. The night skies (#338 item 1)

Bring the upright night at Slottet, Østensjøvannet and Stortinget under 25 % plain by the eye's stricter count in
`render/upright.test.ts`, and hold it there with the test, as order 96 held the lighter count. Keep it calm: the night sky is the
place's own (its lights, its haze, the moon), never busier than the levels that already pass.

## Pictures, and looking at them

- **Every level and the encore, on its side and upright,** before and after, at the middle of the level.
- **Parallax in stills:** for three levels (one town, one park or forest, one by the water), three frames 40 art px of camera apart, side
  by side, so the layers' different slides can be seen without a phone.
- **The night skies** at the three levels, upright, before and after.
- Look at each one yourself before you hand back. Say which five the lead should look at first.

## Docs, in the same change

- **ADR 0085** (the depth between), amending 0063 (and 0078 for the night). Its row in `docs/adr/README.md`.
- **HANDOVER:** a section for order 103 (where the new layer is drawn, how a level adds a piece to it, the speed count's test).
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `for-lars.md`: three levels to scroll on his phone and what to watch for (does it feel deep; does anything pull the eye off him?).
- **`apps/viking/tools/review/o103/`:**
  - `before.md` (item 1's counts, the night counts, the pictures' paths) and `after.md`;
  - `aspects.md`, with your score for V5 (V5.1, V5.3, V5.6) and V4 (V4.4) with evidence. The lead moves the scores.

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
- **Order 51's walk:** frames will change; say how many, and look at the ones that changed most.
- **The frame walk** (`frame.test.ts`) passes on every route, on its side and upright; the mirrored walk
  (`MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"`) no worse than order 102's (33 pass, 1 fail, Korketrekkeren).
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **Time:** suite time no more than 15 s more than `origin/main` the same hour. Draws within ADR 0063's rule; frame time named.

## If you cannot do all of it

In this order:
1. Item 1, the count before.
2. Item 2 in the six levels with fewest speeds by item 1's count (after order 81: Gamlebyen, the encore, Stortinget, Bygdøy,
   Korketrekkeren, Bjørvika).
3. Item 2 everywhere else.
4. Item 4.
5. Item 3.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **The speeds:** per level, on its side and upright, before and after (item 1's table).
3. **The layer between:** what each level got, at which speed, and the lowest contrast of a figure against it.
4. **The night skies:** the three counts before and after.
5. **The measures:** tests, tsc, sizes, the front page, run files, maze, the walk, the frame walk and the mirrored walk, the links, suite
   time, draws and frame time; which did not finish.
6. **Pictures** under `~/.cache/claude-scratch-larshansen/o103/shots/`, with the first five to look at.
7. **For Lars:** what only a person can judge. Does it feel deep when he scrolls? Does anything pull the eye off him?
8. **Undo:** every change in one line.
9. **Departures, doubts, and found and not fixed:** one line each, with where.
10. **The branch and commits.** Say what of yours is still running, if anything.
