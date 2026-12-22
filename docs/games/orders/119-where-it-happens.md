# Order 119: sound where it happens, and room to grow

Written 22 December 2026 by the lead session, after order 118 (fair warning, easy on the eyes). Most ungated gaps on the aspect map are
done. Of what is left, the mix (A3, priority 3) is the largest that needs no phone to build. The rest of this order is what earlier
orders left in the backlog:
- **A3.4 (spatialisation; #415 item 1).** A place's own sounds have been panned to their side since order 80. The world's named
  sounds are all heard in the middle: a cannon at the view's right edge, a gate, a sheep, a bell, a splash, an enemy's stone. In
  Silksong you hear where a thing is before you see it.
- **#218.** A level's bed is the same by day, at dusk and at night, in snow or not. Oslo at night does not sound like Oslo at noon.
- **#415 item 2.** The stone (89 % under 250 Hz), the arrival (91 %), the boss's hit and the glug (84 %) are still mostly where a
  phone's speaker plays almost nothing. Order 116 gave the door, the gate and the thud a body a phone plays.
- **#415 item 4.** Upright on an iPhone, the settings card's access line sits partly behind the pinned Back until the card is
  scrolled.
- **The first script** is 58,457 bytes gzipped, with 43 bytes of room under 58,500. Order 118 had to leave the cards at 15 frames a
  second because their code is in the first script and there was no room. Every later order will meet the same wall.

The aspects are A3 (mix, priority 3), A2 (sound, ambience) and X1 (a mono choice is an access option), plus T1 for the room.

Read A2 and A3 in `docs/games/aspects/state.md` in full before you start: what they say is the measure of done. **Item 0 finds out
first** what is already right, and nothing that is right is changed.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - A2, A3, X1 and T1 in `docs/games/aspects/model.md` and `state.md`;
  - ADRs 0035 (the first script), 0040 (every sound has a sign), 0061 (heard and felt), 0062 (the score), 0075 (the mix heard
    through), 0080 (the first script's room), 0089 (voices), 0094 (settings), 0097 (the mix in the player's hand) and 0098;
  - the after.md of orders 78, 79, 80, 93, 98, 116 and 118 (`apps/viking/tools/review/oNN/`);
  - issues #218, #415 and #421 (order 118's leftovers: item 1 is the idle cards).
- **Then the code:**
  - `packages/pixelkit/src/sfx.ts` (`play`, the layers' panners, `UNLOCK_EVENTS`, the limiter);
  - `apps/viking/src/render/feel.ts` (`VOICES`, `SFX_OPTS`, who calls `play`);
  - `apps/viking/src/game/score/` (`beds.ts`, `places.ts` and its `hearPlaces`, `heard.ts`);
  - `apps/viking/src/render/settings.ts` and `game/settings.ts`;
  - `apps/viking/src/listen.ts` (the listening page, `?listen`);
  - `apps/viking/tools/hear.ts` (`--check`, `--minute`) and `tools/hear/`;
  - how the root build counts the first script (review.sh's step).
- **Branch.** The lead has made `where` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and
  do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f`, or `pgrep -f` plus kill, with a pattern that matches
    your own shell's command line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o119/`.
  - Take pictures as a phone shows them (`tools/shots.ts --phone=iphone|android|pixel`, each with `-side`), upright first, and at
    desktop size (1280 x 800).
  - **Nobody on this Pi can hear.** Measure sound by rendering it offline (`tools/hear.ts`): levels, the share under 250 Hz, the
    pan's balance (left against right), loudness in LUFS and the true peak.
  - **Never request a file of the live site that does not exist yet.** Cloudflare then keeps the site's HTML under that name for about
    two hours (order 110's lesson).
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - `packages/pixelkit`: only an opt-in that the viking page alone asks for, with the front page's 28 pictures and its sounds the
    same. Say why first in after.md. A pan for a named sound is such an opt-in. The front page and the maze play every sound centred,
    as now.
  - What waits for Lars (#416, #419, #422 and the rest labelled waits-for-lars) stays as it is.
- **Your context is limited.** The last builders handed back at between 125,000 and 370,000 tokens.
  - Keep tool output short (`| tail`, `| head`, counts rather than lists).
  - **Run the viking suite after each item's commit**, not only at the end.
  - Copy order 118's measures chain (`~/.cache/claude-scratch-larshansen/o118/bin/`), with its draws and frame-time steps and the
    places lists. Start it the moment the code is final. **Copy its inputs too, make each step check that its input exists, and
    check the paths of the tools it calls.**
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.
- **Pictures and run files are deterministic.** A frame that differs, differs because of the code.

## The rules that cannot bend

- **Nothing the game does changes:**
  - all 51 run files and the maze's ghosts stay byte-identical;
  - sound never feeds back into play;
  - no timing, speed, hitbox or position changes.
- **Difficulty:** untouched (Lars's rule).
- **Every sound has a sign** (ADR 0040). A pan or a bed's hour changes where or how a sound is heard, never whether its sign is drawn.
  Nobody needs to hear the side to play: the sign is still enough.
- **The mix (ADR 0097):**
  - the order of loudness holds: the game's sounds, then the music, then the bed;
  - the voice cap holds;
  - `hear.ts --check` passes, with no new worst case at -1 dBFS or over;
  - a minute of play (`hear.ts --minute`, the same runs and levels as order 116's) stays within 1 LU of item 0's numbers;
  - the true peak stays at -1.2 dBFS or under.
- **Pan gently.** No sound goes harder than 0.6 to one side, and his own sounds, the interface's and the music stay in the middle. A
  phone's one speaker, or one earbud, must lose nothing: with a pan, the sum of the two sides stays within 1 dB of the sound
  unpanned.
- **The first script** ends this order **at least 1,000 bytes under 58,500** gzipped by the root build. Make the room in item 1,
  before anything else is added.
- **Cost:** ADR 0063's rule. A level's heaviest frame may have at most 10 % more draws than before (`?debug&perf`). Name the frame
  time at the ten heaviest places, before and after.
- **Settings (ADR 0094, 0097):** a new choice is reached by keys, touch, a pad and a screen reader, is remembered, and is kept by
  starting over, like the volumes.

## 0. Measure first

Put each in `before.md`:
1. **Every named sound** the viking page plays (`SfxName` and the page's own voices), one row each: who makes it (him, the world, a
   boss, the interface) and where it comes from on the screen when it plays (the thing's x, or none). Find them from the calls to
   `play`, not from memory, and say how you found them all. Mark which ones item 2 will pan.
2. **The beds:** for each of the eight kinds, which levels use it. Then which hours (dawn, day, dusk, night) and which weather (snow,
   rain, fog, clear, as the game has them) each of those levels can be played in. Say how the page knows the hour and the weather at
   a level's start, and whether either can change while the level is played.
3. **The first script:** what is in it by module, with each module's gzipped share. Then what the first frame does not need: a
   level's art before it starts, the settings card, the listening page's parts, the bosses, the maze's glue, and anything else.
4. **The four low sounds:** the share of each under 250 Hz (stone, arrival, the boss's hit, glug), measured as order 116 measured
   the door, the gate and the thud.
5. **A minute of play:** `hear.ts --minute` for the same runs and levels as order 116, with LUFS, the true peak and what a phone's
   speaker plays of it.

## 1. Room to grow (T1, ADR 0035)

- Move what the first frame does not need out of the first script into a lazy chunk (a level's file, feel's chunk, or a new one), so
  that it ends **at least 1,500 bytes under 58,500** before the other items add anything.
- Nothing the page does changes: the run files, the front page, order 51's walk on its unchanged frames, and the time to the first
  frame. Measure that time before and after. What a page fetches before its first frame may not grow by more than 1 kB.
- Then finish what order 118 left for want of room: the cards, the line map and the pause card rest when nothing on them moves (see
  #421 item 1, and ADR 0098). Measure frames drawn a second on each, before and after.

## 2. Sound where it happens (A3.4)

- The world's named sounds are panned to where they happen: the thing's x against the middle of the view, scaled by the view's half
  width, at most 0.6 to a side. This covers an enemy, a cannon, a gate, a sheep, a bell, a splash, a thrown stone and a boss's slam,
  and every row item 0 marked.
- A sound from beyond the view's edge is a little quieter (A3.4-2), by a measured amount you name. It is never silent: its sign is
  still drawn, at the edge or where it is.
- His own sounds, the interface's and the music stay in the middle.
- The pan is an opt-in in the kit that the viking page alone asks for (`play(name, n, pan)`, or as you find best in `sfx.ts`). It
  reuses the layers' pool of panners (order 93) rather than making one a sound.
- **Mono:** a choice on the settings card ("Mono" / "Mono", or the words that fit both languages best), off by default. With it on,
  every sound is in the middle: the named sounds, a place's own sounds and the beds. This is for players with one ear or one earbud
  (X1).
- Upright, the view is narrower, so a thing at the view's edge pans as far as it does on a wide screen. Say how you scaled it.

## 3. A bed for the hour and the weather (#218)

- Each bed kind changes with the hour and the weather it is played in, as a person in Oslo would hear it:
  - at night: quieter, darker and sparser, with its day birds gone and perhaps an owl where the forest has one;
  - at dusk: between day and night;
  - in snow: muffled, with less high end and softer events;
  - rain, if the game has rain: a hiss under it.
- Choose per place, and write the choices down as data, as `beds.ts` is written.
- If the hour or the weather can change while a level is played, the bed follows over a few seconds, with no cut.
- Nothing in a bed can be taken for something in the game (`beds.ts`'s rule): no gull, no bell, no splash, no swan, and no gust where
  gusts push him.
- The listening page (`?listen`) offers every bed at every hour and weather it can be played in, with its words in both languages,
  so Lars can hear each one.

## 4. A body a phone plays (#415 item 2)

- Give the stone, the arrival, the boss's hit and the glug a body above 250 Hz, as order 116 did for the door, the gate and the thud:
  harmonics the ear hears the boom from, with the boom itself kept.
- Measure the share under 250 Hz before and after, and the level of each as a phone plays it.
- Each keeps its character, its sign and its family. `hear.ts --check` passes.

## 5. The settings card upright on an iPhone (#415 item 4)

The access line sits clear of the pinned Back without scrolling, upright on the iPhone, Android and Pixel sizes, and on its side.
Picture it on all three.

## 6. Optional, only if all of the above is done: a sample under the pause card (#415 item 3)

A volume changed over the pause card is heard once, short and quiet, while the game stays paused: the held audio runs for the moment
of the sample, then is held again. Leave it if it cannot be done without risk to the pause.

## Pictures

- The settings card with Mono, upright on the three phones and on its side, at desktop size, in both languages.
- The settings card's access line (item 5), before and after.
- The listening page with the beds' hours.

Look at every picture before you call an item done.

## Docs, in the same change

- **ADR 0099** for the rules this order sets:
  - the pan (what is panned and how far, distance, mono);
  - beds by hour and weather;
  - the first script's room and how it was made;
  - the four sounds' bodies.

  Amend ADR 0097 (and any other it changes) with a note at its head.
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `HANDOVER.md`: a short section for order 119, as order 118's;
  - `for-lars.md`: a short section with what to listen for, with headphones and on the phone's speaker, and the addresses.
- **`apps/viking/tools/review/o119/`:**
  - `before.md` (item 0) and `after.md`;
  - `aspects.md`, with your scores for A2, A3, X1 and T1, with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tests where a test can hold it: the pan's bounds and its sum, mono, the beds' choices (no forbidden sound in any hour), the four
    bodies' share under 250 Hz, the settings choice remembered and kept by starting over, and the idle cards' frames;
  - tsc clean inside each app (review.sh's own root check is the one to read);
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - all 51 run files and the maze's ghosts byte-identical;
  - the front page (28 of 28 identical, `apps/landing` untouched) and its sounds.
- **The mix:** `hear.ts --check` passes, and `--minute` is within 1 LU of item 0's numbers.
- **Order 51's walk:** frames change only on the settings card and where item 1's resting cards show. Say how many changed, and look
  at the ones that changed most.
- **The frame walk** (`frame.test.ts`) passes on every route, on its side and upright. The mirrored walk
  (`MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"`) is no worse than order 118's (33 pass, 1 fail, Korketrekkeren).
- **Unchanged checks:** the colour tests, `render/reduced.test.ts`, the speed count (`alive/speeds.test.ts`), the upright sky counts,
  and `tools/glance/repeat.ts` (still 0 identical pairs side by side) all hold.
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **The first script:** at least 1,000 bytes under 58,500 gzipped by the root build.
- **Time:** suite time is no more than 15 s more than origin/main's in the same hour. Draws stay within ADR 0063's rule, and frame time
  is named.

## If you cannot do all of it

In this order:
1. Item 0.
2. Item 1.
3. Item 2, with mono.
4. Item 3.
5. Item 4.
6. Item 5.
7. Item 6.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done. Start the measures
chain before your context runs low, not after.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **Item 0's tables**, with each row's verdict.
3. **What each got**, with the numbers before and after and the paths of the pictures. Say where a rule stopped you.
4. **The measures:**
   - tests, tsc and sizes;
   - the front page, the run files and the maze;
   - the mix (`--check`, `--minute`);
   - the walk, the frame walk and the mirrored walk;
   - draws and frame time;
   - the links and suite time.

   Say which did not finish.
5. **Files** under `~/.cache/claude-scratch-larshansen/o119/`, with the three pictures to look at first.
6. **For Lars:** what only a person can judge (which is most of this order: name what to listen for).
7. **Undo:** every change in one line.
8. **Departures, doubts, and found and not fixed:** one line each, with where.
9. **The branch and commits.** Say what of yours is still running, if anything.
