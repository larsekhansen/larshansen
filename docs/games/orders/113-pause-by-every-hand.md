# Order 113: the pause, by every hand

Written 21 December 2026 by the lead session, after order 112 (felt in the hand, and a place for settings). This order takes three
backlog issues:
- **#403, item 1:** a game pad cannot pause in a level. Its Start does nothing there, so a pad player reaches the pause card and the
  settings only from the line map.
- **#200:** the line map and the mound do not pause. Esc, P or leaving the page holds a level; on the map and in the mound nothing
  pauses.
- **#403, items 3 and 8:**
  - on a phone on its side under about 375 px tall, the settings card scrolls to reach Back;
  - `render/pad.ts` still filters a `finish-walk` that no longer exists.

Silksong pauses on Start everywhere, and its pause menu is driven entirely by the pad: the stick or the cross moves, one button
chooses, another backs out. Since order 112 a pad rumbles in Vikingfjorden, but it cannot stop the game it is playing. A player on a
couch with a pad who has to answer the door loses a heart.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - P1, I2 and X1 in `docs/games/aspects/model.md` and `state.md`;
  - ADRs 0061 (the pause on leaving the page, the hold), 0067 (the bar and the pause card), 0094 (the settings card, a pad's Start on
    the map), 0088 (a gamepad reaches a card's buttons), 0093 (the kept run), 0080 (the first script's limit), 0014 (privacy).
- **Then the code:**
  - `main.ts`:
    - `pause()` and `resume()`;
    - the keys (Esc, P), the blur and `visibilitychange` listeners;
    - `state.card`, the halts;
    - how a card's buttons are reached by keys and a pad;
  - `alive/setup.ts` (`padStart`, `held`, `openCard`), `render/settings.ts`, `game/gamepad.ts`, `game/hand.ts`;
  - the kit's `packages/pixelkit/src/input.ts` (read; change only as an opt-in the viking page alone asks for);
  - the mound (`enterMaze` in `main.ts`, and `packages/maze`, which is hands-off: read it, do not change it);
  - the way-in story (`render/wayin.ts`) and the gifts (`alive/gifts.ts`), which already take a pad's press.
- **Branch.** The lead has made `pause` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and
  do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f`, or `pgrep -f` plus kill, with a pattern that matches
    your own shell's command line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o113/`.
  - **Never request a file of the live site that does not exist yet.** Cloudflare then keeps the site's HTML under that name for about
    two hours (order 110's lesson).
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - `packages/pixelkit`: only an opt-in that the viking page alone asks for, with the front page's 28 pictures and its sounds the
    same. Say why first in after.md.
  - The page's header and the site's links above the game are the site's, not this order's.
- **Your context is limited.** The last builders handed back near 130,000 to 370,000 tokens.
  - Keep tool output short (`| tail`, `| head`, counts rather than lists).
  - **Run the viking suite after each item's commit**, not only at the end.
  - Copy order 112's measures chain (`~/.cache/claude-scratch-larshansen/o112/bin/`) and start it the moment the code is final. **Copy
    its inputs too, make each step check that its input exists, and check the paths of the tools it calls.**
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.

## The rules that cannot bend

- **Nothing the game does changes while nobody pauses:**
  - all 51 run files and the maze's ghosts byte-identical;
  - order 51's walk 380 of 380 identical;
  - difficulty untouched.

  The bots never press Start.
- **A pause is never a way to cheat.** The clock and every rule stop while paused, as they do for Esc today. Resuming gives the beat
  that order 85 gives (ADR 0067). A Start pressed in the same step as a jump never eats the jump, and a press that resumes is not also
  a press in the game.
- **One press to pause, one to go on.** Start pauses, and Start again resumes. On every card the pad can reach every button:
  - the cross or the stick moves the focus;
  - A (the bottom face button) presses;
  - B (the right face button) backs out: on the pause card it resumes, and on the settings card it is Back.
- **Keys, touch and the screen reader stay exactly as they are.** Only the pad gains.
- **A held direction or button never carries through a pause:** everything is let go on pause and on resume, as a pulled pad already
  is (order 87).
- **The first script** stays at most 58,500 bytes gzipped. It is 58,455 now by the root build: 45 bytes of room. Put the new code in a
  lazy file (feel's: `padStart` is called from feel's `step` every step already). If anything must touch the first script, move
  something out first (ADR 0080) and say what. Never raise the limit.
- **The front page:** 28 of 28 identical, `apps/landing` untouched, its sounds the same.

## 0. Measure what pauses now

For each scene (a level, a boss's arena, the encore, the line map, the mound, the way-in story, a gift, the finish card and the Game
over card) and each hand (keys, touch, a pad, the page hidden, the window blurred on a desktop), write what pauses, what the card
offers, and how its buttons are reached. Pretend a pad the way the tools already do. Put it in before.md as a table, with a picture of
the pause card in a level and of the map.

## 1. Start pauses in a level (#403, item 1)

- **In a level, a boss's arena and the encore:** a pad's Start (button 9) opens the pause card, as Esc and the touch pause button
  do, and Start again resumes.
- **On the pause card and the settings card over it:** the cross and the stick move the focus, A presses and B backs out, as the
  rules say. Read how order 106's cards take a pad first, and use that.
- **The card's line names the pad's buttons** when the pad was the last device used, as order 97's help line does.
- **Where the encore's band plays** (its notes scheduled by the level's clock; see #201), say what a pause does to the music, and keep
  it the same as Esc's.

## 2. The line map and the mound (#200)

- **The line map:** today a pad's Start opens the settings card there (order 112). Esc and P open nothing, and the page hidden holds
  nothing, but there is nothing at stake on the map. Decide what pausing the map means, and make keys, touch and a pad agree:
  - one choice is a small pause card with Resume, Settings and Sound;
  - another is Esc and P opening the settings card, as Start does.

  Say why in the ADR.
- **The mound:**
  - if the viking page can hold the maze's clock and steps from its own side, the mound pauses like a level (by Esc, P, Start, the page
    hidden and the touch pause button), and its card offers what a level's does that fits (Resume, the map, Sound, Settings);
  - if it cannot be done without changing `packages/maze`, keep today's behaviour, say exactly what would be needed in the maze, and
    leave it.

## 3. Small things from #403

- The settings card fits without scrolling on a phone on its side at 667 x 375 and at 640 x 360. Make the rows two or three across,
  or tighten the access line's spacing, without making any target smaller than the pause card's.
- Remove the `finish-walk` filter from `render/pad.ts`.

## 4. Seen by Lars

- Add a `?debug` way to see the pause card and the settings card as a pad player sees them: the focus on a button, and the line naming
  the pad's buttons.
- Add the addresses to `apps/viking/tools/links.ts`.
- Add a short section in `for-lars.md`: with a pad, pause in a level, move through the card, go to the settings and back, and resume.

## Pictures

- before.md: the pause card in a level and the map as they are, upright 390 x 844, on its side 844 x 390, and on a desktop 1280 x 800.
- after.md:
  - the pause card opened by a pad, with the focus on each button in turn;
  - the settings card over it, with a pad;
  - the map's pause as you chose it;
  - the mound paused, if done;
  - the settings card at 667 x 375 and 640 x 360;
  - both languages.

Look at every picture before you call an item done.

## Docs, in the same change

- **ADR 0095** (the pause, by every hand), saying what it amends (0067, 0094, and 0061 if the blur or hidden rules change). Its row in
  `docs/adr/README.md`.
- **HANDOVER:** where a pad's Start and B are read, and how a card is made reachable by a pad.
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `for-lars.md`: the pad's pause.
- **`apps/viking/tools/review/o113/`:**
  - `before.md` (item 0) and `after.md`;
  - `aspects.md`, with your scores for P1 and I2 (and X1 if it moves) with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tests for:
    - Start pausing and resuming a level;
    - A and B on the pause card and the settings card;
    - the focus moved by the cross and the stick;
    - a jump in the same step as Start kept;
    - held input let go on pause and on resume;
    - the clock stopped while paused;
    - the map's pause as you chose it;
    - a stepped page unchanged;
  - tsc clean inside each app (review.sh's own root check is the one to read);
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - all 51 run files and the maze's ghosts byte-identical;
  - order 51's walk: 380 of 380 byte-identical;
  - the front page (28 of 28 identical) and its sounds;
  - the mirrored walk no worse than order 112's (33 pass, 1 fail, Korketrekkeren's known gap).
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **The first script** at most 58,500 bytes gzipped by the root build and the app's own; say what moved, if anything.
- **Time:** suite time is no more than 15 s more than origin/main's in the same hour.

## If you cannot do all of it

In this order:
1. Item 0.
2. Item 1 in a level, with its tests.
3. Item 3.
4. Item 2 for the map.
5. Item 2 for the mound.
6. Item 4.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done. Start the measures
chain before your context runs low, not after.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **What pauses, before and after:** the table from item 0, filled in again.
3. **The choices:** the map's pause, the mound, the encore's music, B on each card, each with its reason.
4. **Access:** keys, touch, a pad and a screen reader, each unchanged or gained.
5. **The measures:**
   - tests, tsc and sizes;
   - the front page, the run files and the maze;
   - the walk and the mirrored walk;
   - the links and suite time.

   Say which did not finish.
6. **Files** under `~/.cache/claude-scratch-larshansen/o113/`, with the three pictures to look at first.
7. **For Lars:** what only a person can judge.
8. **Undo:** every change in one line.
9. **Departures, doubts, and found and not fixed:** one line each, with where.
10. **The branch and commits.** Say what of yours is still running, if anything.
