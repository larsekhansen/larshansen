# Order 112: felt in the hand, and a place for settings

Written 21 December 2026 by the lead session, after order 111 (where you were). This order covers four of the aspect map's gaps:
- **G20** (P5.6; impact 2): no vibration on any device;
- **G95** (X1.7; impact 1): no settings place; no in-game motion switch; nothing says what access features exist;
- **G98** (X2.1; impact 1): no language switch; the browser decides;
- **G82** (T3.4; impact 1): no way to reset progress on purpose.

The gap issue is #401.

Silksong is felt as much as it is seen and heard: a hit, a landing, a parry each arrive in the hands through the controller's rumble.
It also has one place where the player sets the game up: language, sound, vibration, what the game does for access, and starting
over. Vikingfjorden has neither:
- nothing reaches the hand on any device;
- its settings are scattered: the sound and "Walk" on the pause card, Feel and Help on the line map;
- the language, motion and progress can only be changed from outside the game: by the browser, by the system, or by clearing the
  site's data.

## Why

- **G20** is what P5 (feedback and juice, weight 3, 3.5 of 5) names as keeping it from 4: "no touch where the device allows".
- **G82** is T3's last gap after order 111: with it T3 reaches its target.
- **G95 and G98** are small each. A settings place is where vibration can be turned off, and where a reset can live safely behind a
  confirmation.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - P5, X1, X2 and T3 in `docs/games/aspects/model.md` and `state.md`;
  - ADRs 0061 and 0076 (the hit-stop, the shake and its sizes), 0040 (every informative sound has a visual form), 0044 (colour never
    alone), 0012 and 0093 (what is saved, under which keys; the kept run), 0067 (the bar and the pause card), 0088 (help),
    0091 (the gifts), 0080 (the first script's limit), 0014 (privacy).
- **Then the code:**
  - the pause card and its buttons (Sound, Walk, How it ran: `main.ts`, `render/light.ts`, `render/lettering.ts`);
  - the line map's Feel, Help and Walk;
  - `render/feel.ts` (`react`: a stomp, a hit, a lost life, a hard landing, a boss's blow, the shake and its sizes);
  - the kit's input (`packages/pixelkit/src/`: the gamepad);
  - every reader of `prefers-reduced-motion` (`grep -rln reduced-motion apps/viking/src packages/pixelkit/src`);
  - `browserLang` in `packages/pixelkit/src/i18n.ts` and its five callers in the viking page;
  - the `localStorage` keys the viking page writes (`viking.progress`, `viking.run`, `viking.told`, `viking.gifts`, `viking.music`,
    `viking.walk`, `viking.feel`, `viking.help`, `viking.ended`, `viking.crowned`, `viking.feather`);
  - `debug.ts` and `apps/viking/tools/links.ts`'s list.
- **Branch.** The lead has made `settings` from origin/main with this order as its first commit. Commit as you go on it. Do not push,
  and do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f`, or `pgrep -f` plus kill, with a pattern that matches
    your own shell's command line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o112/`.
  - **Never request a file of the live site that does not exist yet.** Cloudflare then keeps the site's HTML under that name for about
    two hours (order 110's lesson).
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - `packages/pixelkit`: only an opt-in that the viking page alone asks for, with the front page's 28 pictures and its sounds the
    same. Say why first in after.md.
  - The page's header and the site's links above the game are the site's, not this order's.
  - The story's words are Lars's: a language switch shows the words that exist; it writes no new story.
  - ADR 0014 stands: nothing leaves the browser.
- **Your context is limited.** The last builders handed back near 130,000 to 370,000 tokens.
  - Keep tool output short (`| tail`, `| head`, counts rather than lists).
  - **Run the viking suite after each item's commit**, not only at the end.
  - Copy order 111's measures chain (`~/.cache/claude-scratch-larshansen/o111/bin/measures111.sh`) and start it the moment the code
    is final. **Copy its inputs too, make each step check that its input exists, and check the paths of the tools it calls.**
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.

## The rules that cannot bend

- **Nothing the game does changes with the settings at their defaults:**
  - all 51 run files and the maze's ghosts byte-identical;
  - order 51's walk 380 of 380 identical;
  - difficulty untouched.

  A setting changes how the game is shown, heard or felt, never its rules.
- **The defaults are today's game.** Language as the browser says; motion as the system says; sound as it is stored now.
  Vibration is on where the device has it, unless the system asks for reduced motion (say what you chose, and why, in ADR 0094).
- **Vibration is restrained:**
  - a few events only, each a short pulse (say each event's length and strength, and keep their ranking the same as the shake's
    four sizes, ADR 0076);
  - never continuous, never while paused or on a card, never on a `?debug` page unless asked;
  - never stronger than the event it answers.
- **The reset is safe:**
  - two separate presses, the second on a confirmation that says in the game's words what will be lost;
  - it clears the progress and the kept run (and say which other keys), but keeps the settings themselves;
  - it is never one press from anything a player presses often.
- **Nothing a player uses today goes further away** than one press, and the pause card grows no taller than it is now on an upright
  390 x 844 phone. If Sound and Walk move into the settings card, the pause card gets shorter; say what you chose.
- **Access:** every row of the settings card can be reached and changed by keys, touch, a game pad and a screen reader, and named in
  the live region when it changes. Targets as large as the pause card's buttons.
- **The first script** stays at most 58,500 bytes gzipped. It is 58,451 now by the root build: 49 bytes of room. Put the card and the
  vibration in a lazy file (feel's, or a new one named in `vite.config.ts`'s chunk rule: order 111's lesson). If anything must touch the
  first script, move something out first (ADR 0080) and say what. Never raise the limit.
- **The front page:** 28 of 28 identical, `apps/landing` untouched, its sounds the same.

## 0. Measure what is there now

- Every setting the game has and where it is (pause card, line map, header, the system, the browser).
- Every reader of reduced motion, and what it changes.
- How tall the pause card is upright and on its side.
- Which `localStorage` keys exist, and which are progress and which are settings.
- What `navigator.vibrate` and a game pad's `vibrationActuator` are in Firefox, in Chrome on Android and in Safari on an iPhone (from
  the documentation; the Pi has no phone).

Write it in before.md, with a picture of the pause card and the line map's controls.

## 1. Felt in the hand (G20)

- **A short pulse on the events that already shake or hold**, ranked as the shake ranks them:
  - a stomp;
  - a landing from over three tiles;
  - a hit on him;
  - a troll's club or a boss's slam;
  - a lost life;
  - a boss beaten.

  Consider the gifts' sting (order 109) and the rune at a level's end too; say which you took and why.
- **Two kinds of device:**
  - a game pad's rumble where the browser has it (`vibrationActuator.playEffect("dual-rumble", ...)`, two motors: say how you use
    the strong and the weak);
  - a phone's `navigator.vibrate` where it exists (Android's browsers).

  An iPhone's Safari has neither: say so in the docs, and do nothing there.
- **Pulses follow the last device used.** Pads rumble only after a pad was used, and phones vibrate only after a touch. A keyboard
  player on a laptop feels nothing.
- **Off** by the settings card, and by reduced motion if you choose so.

## 2. A place for settings (G95, G98, G82)

One card, in the game's own hand and look (the pause card's board, letters and buttons). It is reached from the pause card and from
the line map, and its rows are as follows (name each in both languages):
- **Sound:** today's choices, moved or mirrored here (say which).
- **Language:** as the device, Norsk or English. Every word of the viking page follows it: the bar, the cards, the help line, the signs,
  the story's beats and the live region (say whether at once or from the next scene). The browser's choice stays the default. If
  `browserLang` must learn of it, do it as the viking page's own opt-in in the kit, with the front page unchanged.
- **Motion:** as the device, less or full. Less is everything reduced motion does today. Full ignores the system's reduced motion, by
  the player's own choice.
- **Vibration:** on or off. Show the row only where the device has a way to vibrate (a pad with rumble, or `navigator.vibrate`).
- **Walk** (the thumb) and anything else from the pause card that belongs here: say what you moved.
- **What the game does for access:** one short plain line, or a few, naming what exists. For example:
  - reduced motion honoured;
  - every sound has a sign on screen;
  - colour never alone;
  - keys, touch and a pad;
  - announcements for a screen reader.

  Keep it true and short.
- **Start over** (G82): clears the progress after a confirmation (the rules above), then opens the game as a first visit does.

No text-size row: the game is drawn in whole pixels at its own scale. Say so in the ADR, as a choice.

## 3. Seen by Lars

- Add `?debug` ways to see the card and to pretend each device: for example `&settings`, `&pad`, `&vibrate`.
- Add a log of pulses for the tools: each pulse's event, length and strength, written where a stepped page can read it.
- Add the addresses to `apps/viking/tools/links.ts`.
- Add a section in `for-lars.md`: what to try on his phone and with a pad, and which language and motion rows to flip.

## Pictures

- before.md: the pause card and the line map's controls as they are, upright 390 x 844, on its side 844 x 390, and on a desktop
  1280 x 800.
- after.md:
  - the same views, with the settings card open, in both languages;
  - the reset's confirmation;
  - the game in the other language than the browser's (the bar, a card, a sign);
  - Motion: full under a system that asks for less;
  - a table of the pulses taken from the log during one stepped run of a level with a boss.

Look at every picture before you call an item done.

## Docs, in the same change

- **ADR 0094** (felt in the hand, and a place for settings): the events and pulses, the defaults, the rows, the reset's keys, and no
  text size. Say what it amends (0012 for the reset, 0076 for the pulses beside the shake, any record of the pause card). Its row in
  `docs/adr/README.md`.
- **HANDOVER:** a section for order 112: where the settings are stored, how a pulse is asked for, how a new setting is added.
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `for-lars.md`: settings and vibration, what to try.
- **`apps/viking/tools/review/o112/`:**
  - `before.md` (item 0) and `after.md`;
  - `aspects.md`, with your scores for P5, X1, X2 and T3 with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tests for:
    - each setting stored and read, an old or broken store read as the defaults;
    - the language switch reaching every word list;
    - the reset clearing what it says and keeping the settings;
    - a pulse for each event and none while paused, on a card or on a `?debug` page unasked;
    - a stepped page with the defaults unchanged;
  - tsc clean inside each app (review.sh's own root check is the one to read);
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - all 51 run files and the maze's ghosts byte-identical;
  - order 51's walk: 380 of 380 byte-identical;
  - the front page (28 of 28 identical) and its sounds;
  - the mirrored walk no worse than order 111's (33 pass, 1 fail, Korketrekkeren's known gap).
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **The first script** at most 58,500 bytes gzipped by the root build and the app's own; say what moved, if anything.
- **Time:** suite time is no more than 15 s more than origin/main's in the same hour.

## If you cannot do all of it

In this order:
1. Item 0.
2. Item 1 on a game pad and on `navigator.vibrate`, with its tests.
3. The settings card with Vibration, Language and Start over.
4. Motion, the access line and what moves from the pause card.
5. Item 3.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done. Start the measures
chain before your context runs low, not after.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **The settings:** each row, its default, where it is stored, and how each device reaches it.
3. **The pulses:** each event, its length and strength on a pad and on a phone, and the ones you left out and why.
4. **The reset:** what it clears and what it keeps, and the words of its confirmation in both languages.
5. **The measures:**
   - tests, tsc and sizes;
   - the front page, the run files and the maze;
   - the walk and the mirrored walk;
   - the links and suite time.

   Say which did not finish.
6. **Files** under `~/.cache/claude-scratch-larshansen/o112/`, with the three pictures to look at first.
7. **For Lars:** what only a person can judge.
8. **Undo:** every change in one line.
9. **Departures, doubts, and found and not fixed:** one line each, with where.
10. **The branch and commits.** Say what of yours is still running, if anything.
