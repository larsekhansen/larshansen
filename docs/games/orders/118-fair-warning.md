# Order 118: fair warning, easy on the eyes

Written 22 December 2026 by the lead session, after order 117 (every place finished, upright too). Three gaps on the aspect map have
waited since it was made. Each is small, each is felt by every player, and none needs Lars's ear or a phone to measure:
- **G61 (S1.3-3, a must).** Every timed or moving rule shows its state at least 0.5 s before it bites: a warning you can see, and hear
  where the rule makes a sound. Nobody has checked every rule against this. The game has many timed rules: carriers, cannons, timed
  ledges, ice, current, belts and wind in line 1; the sledge, the statues, sinking pads, hooks and gusts in line 2; the throwers and the
  bosses.
- **G96 (X1.5).** No flash analysis has been done: of the encore, the plough's beacons, Loki's shouts, the hurt blink (about 6 Hz), a
  blow's flash, or anything else that flashes.
- **G100 (P1.9, comfort over a session).** Cards, the line map and the pause card draw at the display's full rate when nothing on them
  moves (`packages/pixelkit/src/scene.ts`), which costs a phone battery and heat. Some page text is 11 CSS px
  (`apps/viking/src/styles.css`).

Silksong is hard and fair: every attack and every trap shows itself before it bites, so a lost life is the player's own. A game played
on a phone for half an hour must also not flash at the player or warm their phone while they read a card. The aspects are S1 (core
mechanics, priority 2), X1 (access) and P1.9 (comfort).

Read each gap in `docs/games/aspects/state.md` in full before you start on it: what it says is the measure of done. **Item 0 finds out
first** what is already right, and nothing that is right is changed.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - S1, X1 and P1 in `docs/games/aspects/model.md` and `state.md` (G61, G96, G100);
  - ADRs 0009 (a rule a level), 0039 (the role code), 0040 (every sound has a sign), 0044 (colour never alone), 0061 (heard and felt),
    0072 (the quality ladder), 0077 (every fight in view), 0081 (the blow that lands), 0094 (settings) and 0097 (the mix);
  - the after.md of orders 23, 76, 77, 95 and 99 (the enemies' and bosses' tells and wind-ups: `apps/viking/tools/review/o23/` and the
    rest), and of order 78 (the hold and the guard);
  - `render/reduced.test.ts` (every event and tell has a still form).
- **Then the code:**
  - the rules: `apps/viking/src/game/` (each level's rule and its timing), `game/enemies.ts` (wind-ups, `windingUp`), the bosses'
    files, the levels' files in `apps/viking/src/levels/`;
  - what flashes: the encore, the plough's beacons, Loki's lines, the hurt blink, `alive/blow.ts`, the gifts' moments, the cards;
  - the loop: `packages/pixelkit/src/scene.ts` (how a frame is asked for), and how the viking page draws its cards, its map and its
    pause card (`main.ts`, `render/`, `alive/padpause.ts`).
- **Branch.** The lead has made `warning` from origin/main with this order as its first commit. Commit as you go on it. Do not push,
  and do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f`, or `pgrep -f` plus kill, with a pattern that matches
    your own shell's command line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o118/`.
  - Take pictures as a phone shows them (`tools/shots.ts --phone=iphone|android|pixel`, each with `-side`), upright first, and at
    desktop size (1280 x 800). A warning is pictured as a strip of frames (`?debug&on=<event>`), from when it starts to when the rule
    bites.
  - **Never request a file of the live site that does not exist yet.** Cloudflare then keeps the site's HTML under that name for about
    two hours (order 110's lesson).
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - `packages/pixelkit`: only an opt-in that the viking page alone asks for, with the front page's 28 pictures and its sounds the
    same. Say why first in after.md. An idle loop for the viking page is such an opt-in; the front page keeps its loop as it is.
  - What waits for Lars (#410, #416 and the rest labelled waits-for-lars) stays as it is.
- **Your context is limited.** The last builders handed back near 125,000 to 370,000 tokens.
  - Keep tool output short (`| tail`, `| head`, counts rather than lists).
  - **Run the viking suite after each item's commit**, not only at the end.
  - Copy order 117's measures chain (`~/.cache/claude-scratch-larshansen/o117/bin/`), with its draws and frame time steps and the
    places lists, and start it the moment the code is final. **Copy its inputs too, make each step check that its input exists, and
    check the paths of the tools it calls.**
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.
- **Pictures are deterministic.** Order 51's walk of the same code is byte-identical from one session to the next. A frame that
  differs, differs because of the code.

## The rules that cannot bend

- **Nothing the game does changes:** all 51 run files and the maze's ghosts stay byte-identical. A warning is drawn (and heard)
  before the rule bites; **the rule bites at exactly the step it bites now**. No timing, speed, hitbox or position changes. If a rule's
  warning cannot reach 0.5 s without changing when it bites (a rule set off by his own touch, for example), say so and leave its timing.
- **Difficulty:** untouched (Lars's rule). A warning tells; it does not slow anything.
- **The role code holds** (ADR 0039). A warning uses the role colours as the code means them (red hurts, pale blue moves, yellow says
  stand here, cyan says use) and passes the colour tests; the tests may not be loosened. Colour is never the only sign (ADR 0044): a
  warning also has a shape or a motion.
- **Reduced motion:** every new warning has a still form, held by `render/reduced.test.ts`.
- **Sound:** a new warning sound only where the rule's family already speaks, within ADR 0097's mix (its family's level, the voice cap,
  `hear.ts --check`). Every new sound has a sign (ADR 0040), which the warning's drawing is.
- **Him first.** A warning never hides him or another threat. The loud views behind the lane (`behind.ts --plain`) stay at 1.
- **The first script** stays at most 58,500 bytes gzipped. It is 58,458 now by the root build: 42 bytes of room. Put everything new in a
  level's file, feel's chunk or another lazy chunk.
- **Cost:** ADR 0063's rule. A level's heaviest frame may have at most 10 % more draws than before (`?debug&perf`), upright and on its
  side. Name the frame time at the ten heaviest places, before and after.
- **The quality ladder** (ADR 0072): a warning is never dropped by a rung. It is information, not decoration.

## 0. Measure first

Put each in `before.md`:
1. **Every timed or moving rule**, one row each: the level, the rule, what it does to him, and the warning it gives now (what is
   seen, what is heard). Include the time from the warning's first frame to the bite, in steps and seconds, and whether that is 0.5 s
   or more. Do the throwers' and the bosses' attacks too: order 23's wind-ups and the bosses' tells may already meet it. Find the
   rules from the code, not from memory, and say how you found them all.
2. **Everything that flashes**, measured against WCAG 2.3.1's general flash and red flash thresholds: how many flashes in any one
   second, and over what share of the screen, on a phone upright and on its side and at desktop size. One row each: the encore, the
   plough's beacons, Loki's shouts, the hurt blink, a blow's flash, the gifts' moments, any lightning, and anything else you find.
3. **Idle drawing:** frames drawn a second on a level's end card, the line map at rest, the pause card, the settings card and the
   Game over card (count calls to the draw, not the display's rate). Name what still moves on each.
4. **Small text:** every text under 12 CSS px on the viking page, with where it shows.

## 1. Fair warning (G61)

For each rule in item 0's table whose warning is under 0.5 s, or has none, add a warning that starts at least 0.5 s before the rule
bites, without changing when it bites. Draw it in the place's own hand, as the level's rule is drawn: a ledge that trembles and
sheds snow before it drops, a cannon's mouth that glows before it fires, a gust's leaves and lines before the gust. Picture each as a
strip of frames from the warning to the bite. If a rule is better left as it is, say why in after.md.

## 2. Flashes (G96)

For each row of item 0's table that fails WCAG 2.3.1 at any of the three sizes, change it until it passes, keeping what it means:
slower, smaller, or less change in brightness. Under reduced motion nothing flashes at all (check that this still holds). Write the
limit you measured against into a test where a test can hold it.

## 3. Easy on the hands and eyes (G100)

- **Idle screens:** when nothing on a card, the map or the pause card moves, the viking page stops asking for frames, or asks for few
  enough that a still card costs almost nothing. It draws again at once on a press, a change or a sound's sign. What moves on a card
  (a blinking prompt, the map's train) keeps moving at a rate that looks the same. Measure frames drawn a second before and after.
- **Small text:** raise the viking page's text under 12 CSS px to at least 12, where the layout allows it on the three phones, upright
  and on its side. Picture each. If one cannot rise without breaking a layout, say which and why.
- **The hurt blink:** if item 2 found it fine, leave it.

## Pictures

- `before.md`: item 0's tables.
- `after.md`: each new warning as a strip of frames, upright on an iPhone first, then on its side, then at desktop size; each changed
  flash; each raised text.

Look at every picture before you call an item done.

## Docs, in the same change

- **ADR 0098** for the rules this order sets: every timed or moving rule warns at least 0.5 s before it bites; the flash limit; the
  idle loop.
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `HANDOVER.md`: a short section for order 118, as order 117's;
  - `for-lars.md`: a short section with an address for each warning to look at.
- **`apps/viking/tools/review/o118/`:**
  - `before.md` (item 0) and `after.md`;
  - `aspects.md`, with your scores for S1, X1 and P1 (P1.9), with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - a test where a test can hold it: each rule's warning at least 0.5 s before its bite (read from the rules' own clocks), the flash
    limit, and idle frames on a card;
  - tsc clean inside each app (review.sh's own root check is the one to read);
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - all 51 run files and the maze's ghosts byte-identical;
  - the front page (28 of 28 identical, `apps/landing` untouched) and its sounds;
  - `hear.ts --check`.
- **Order 51's walk:** frames will change where a warning shows. Say how many, and look at the ones that changed most.
- **The frame walk** (`frame.test.ts`) passes on every route, on its side and upright. The mirrored walk
  (`MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"`) is no worse than order 117's (33 pass, 1 fail, Korketrekkeren).
- **Unchanged checks:** the colour tests, `render/reduced.test.ts`, the speed count (`alive/speeds.test.ts`), the upright sky counts,
  and `tools/glance/repeat.ts` (still 0 identical pairs side by side) all hold.
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **The first script** at most 58,500 bytes gzipped by the root build.
- **Time:** suite time is no more than 15 s more than origin/main's in the same hour. Draws stay within ADR 0063's rule, and frame time
  is named.

## If you cannot do all of it

In this order:
1. Item 0.
2. Item 1.
3. Item 2.
4. Item 3's idle screens.
5. Item 3's small text.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done. Start the measures
chain before your context runs low, not after.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **Item 0's tables**, with each row's verdict.
3. **What each got,** with the paths of the before and after pictures. Say where a rule stopped you.
4. **The measures:**
   - tests, tsc and sizes;
   - the front page, the run files and the maze;
   - the walk, the frame walk and the mirrored walk;
   - draws and frame time;
   - the links and suite time.

   Say which did not finish.
5. **Files** under `~/.cache/claude-scratch-larshansen/o118/`, with the three pictures to look at first.
6. **For Lars:** what only a person can judge.
7. **Undo:** every change in one line.
8. **Departures, doubts, and found and not fixed:** one line each, with where.
9. **The branch and commits.** Say what of yours is still running, if anything.
