# Order 120: each place its own song

Written 22 December 2026 by the lead session, after order 119 (where it happens). The top of the aspect map's ranking is music (A1,
3 of 5, target 5, weight 3, priority 6, twice anything else). Lars named Silksong's score as one of the things he loves.

Since orders 79 and 80 the score covers the whole game: the theme on the line map, line 1's piece, line 2's piece in three moods, a
layer for each boss, the ending. What A1's 5-anchor still asks for, and what this order builds:
- **A1.3, variety.** Line 1's ten levels (Langkaia to Gamle Oslo) all play one piece, a loop of 76.8 s. A player walks the whole
  first line, half an hour or more, to the same 77 seconds. In Silksong each area has its own palette: the Citadel a choir, the Docks
  a choir with mining percussion.
- **A1.2-2, timbre that says something about the place.** Line 1's harbour, its palace and parliament, its snow and forest, and its
  river all sound alike.
- **A1.4-1, stems that thin and swell with play.** Only a boss's layer and the encore's band answer play. A level's piece is one
  block from start to end. Silksong writes every track in at least two stems so the arrangement can thin.
- **A1.4-2, stingers.** A few events are marked musically (a rune's card, Game over, a boss's layer, the ending). The rare good
  moments in a level are marked only by an effect.
- **A1.5-3, a loop long enough for the time spent with it.**
- **#424 item 6.** The listening page names a bed at another hour by its day name plus the hour: "The forest at night: … (Nordmarka);
  by day".

The aspects are A1 (music) and A3 (the mix: everything new obeys it).

Read A1 and A3 in `docs/games/aspects/model.md` and `state.md` in full before you start. A1's checklist and its 5-anchor are the
measure of done. **Item 0 finds out first** what is already right, and nothing that is right is changed. **Line 2's piece, the map's
theme, the bosses' layers, the ending and the encore's tune keep their notes.**

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - A1 and A3 in `docs/games/aspects/model.md` and `state.md`;
  - ADRs 0007 (the maze is silent), 0040 (every sound has a sign), 0050 and 0052 (nothing borrowed), 0055 (the encore's tune), 0061
    (heard and felt), 0062 (the score: read all of it), 0075 (the mix heard through), 0089 (voices), 0097 (the mix in the player's
    hand) and 0099 (where it happens);
  - the after.md of orders 79, 80, 93, 116 and 119 (`apps/viking/tools/review/oNN/`);
  - issue #424 (order 119's leftovers; item 6 is yours) and #425 (what Lars is asked to listen to).
- **Then the code:**
  - `apps/viking/src/game/score/`: `heard.ts` (what plays where, the layers, the fades, `AHEAD`), `notes.ts`, `voices.ts`,
    `theme.ts`, `line1.ts`, `line2.ts` (`MOODS`, `MOOD_OF`: the model for this order), `fights.ts`, `ending.ts`, `score.test.ts`;
  - `packages/pixelkit/src/sfx.ts` (the bus, `layer`, the duck, the voice cap, the limiter);
  - `apps/viking/src/listen.ts` (the listening page, `?listen`);
  - `apps/viking/tools/hear.ts` (`--check`, `--minute`, `--table`) and `tools/hear/`;
  - where the page tells the score what happens (`heard`, from `render` in `main.ts`; `render/feel.ts`).
- **Branch.** The lead has made `song` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and
  do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f`, or `pgrep -f` plus kill, with a pattern that matches
    your own shell's command line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o120/`.
  - **Nobody on this Pi can hear.** Measure sound by rendering it offline (`tools/hear.ts`): loudness in LUFS, the true peak, the
    share under 250 Hz, the music's swing, what a phone's speaker plays. Where the ear is the only judge, say so and leave it to Lars.
  - **Never request a file of the live site that does not exist yet.** Cloudflare then keeps the site's HTML under that name for about
    two hours (order 110's lesson).
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - `packages/pixelkit`: only an opt-in that the viking page alone asks for, with the front page's 28 pictures and its sounds the
    same. Say why first in after.md.
  - What waits for Lars (#425 and the rest labelled waits-for-lars) stays as it is.
- **Your context is limited.** The last builders handed back at between 125,000 and 370,000 tokens.
  - Keep tool output short (`| tail`, `| head`, counts rather than lists).
  - **Run the viking suite after each item's commit**, not only at the end.
  - Copy order 119's measures chain (`~/.cache/claude-scratch-larshansen/o119/bin/`, `measures119.sh` and what it calls), with its
    places lists. Start it the moment the code is final. **Copy its inputs too, make each step check that its input exists, and
    check the paths of the tools it calls.** Order 119's chain ran over three hours: drop the steps this order cannot change (say
    which and why), and keep the run files, the front page, the walk, the mix and the links.
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.
- **Pictures and run files are deterministic.** A frame that differs, differs because of the code.

## The rules that cannot bend

- **Nothing the game does changes:**
  - all 51 run files and the maze's ghosts stay byte-identical;
  - sound never feeds back into play: the score may read the game's state, never write it;
  - no timing, speed, hitbox or position changes; no frame of play changes (order 78's day walk stays byte-identical).
- **Difficulty:** untouched (Lars's rule).
- **Every sound has a sign** (ADR 0040). A stinger marks an event the screen already shows; it never replaces the event's own sound.
- **Original music only** (ADR 0050, 0052, A1.2-3): no real song, riff or melody, and no quotation of one. Write every note from the
  game's own theme and motif.
- **The motif returns** (A1.2-1): `score.test.ts`'s "the motif" test holds, and every new mood of line 1 keeps the motif where line 1's
  piece has it (its A and A').
- **The bosses' layers meet the piece.** The troll plays over Nordmarka's music and the plough over Gamle Oslo's: whatever line 1 plays
  there keeps its four beats a bar, its tempo and its bar lines, so a layer still comes in on the bar (ADR 0062).
- **Loops without a seam** (A1.5-1): every new loop starts and ends on a bar line, by test, as the old ones are held.
- **The mix (ADR 0097, 0099):**
  - the order of loudness holds: the game's sounds, then the music, then the bed;
  - the voice cap holds (count a new stem's notes in it);
  - `hear.ts --check` passes, with no new worst case at -1 dBFS or over;
  - a minute of play (`hear.ts --minute`, the same runs and levels as order 116's and 119's) stays within 1 LU of item 0's numbers;
  - the true peak stays at -1.2 dBFS or under;
  - the music and the effects keep their own volumes (ADR 0097), and Mono still puts everything in the middle.
- **The first script** does not grow by more than 200 bytes gzipped by the root build (it is 53,112; the limit is 58,500). The score
  is in its own file: name that file's size before and after, and keep its growth under 6 kB gzipped.
- **Cost:** ADR 0063's rule. A level's heaviest frame may have at most 10 % more draws than before (`?debug&perf`). Name the frame
  time at the ten heaviest places, before and after. The audio thread: name the most notes sounding at once in a minute of play,
  before and after.

## 0. Measure first

Put each in `before.md`:
1. **Time against loop.** For each piece and mood (the map's theme, line 1's piece, line 2's three moods): which levels play it, and
   how long a player stays with it. Use the 51 run files' lengths as the lower bound (they are good runs), and say what a first visit
   adds (deaths, the flag, reading). Then the longest stretch a player hears the same loop in a row, walking line 1 from Langkaia to
   Gamle Oslo, against its 76.8 s loop.
2. **The timbres.** Each piece's and mood's voices (from `voices.ts`): which play, in what register. Say which of line 1's places
   share every voice.
3. **The events.** Every event the score marks musically now (the rune's card, Game over, a lost life's dip, a boss's layer, the
   ending), and every event marked only by an effect: a flag or bench first reached, a secret, a gift, a boss's entrance, a level's
   last stretch, and any other the page knows. Say how often each comes in a minute of play, from the run files, and which are rare
   enough to carry a stinger.
4. **The score's file:** its size gzipped, and the first script's.
5. **The mix:** `hear.ts --check`, and `--minute` for the same runs and levels as order 116 and 119, with LUFS, the true peak, the
   music's swing (3 s loudness, P95 less P10) and the most notes at once.

## 1. Line 1 by place (A1.3, A1.2-2, A1.5-3)

- Give line 1's piece moods by place, as line 2's piece has its three (`MOODS`, `MOOD_OF`): data that says which voices play, and in
  which register, for each group of places. Where a mood needs it, a section or a counter-line of its own, made from the theme.
- A grouping to start from, by what the places are. Change it if item 0 gives a reason, and write the reason down:
  - **the harbour:** Langkaia, Akershus, Rådhuset (water, ships, the fortress);
  - **the city:** Slottet, Stortinget (the palace and the parliament, and the tunnels under them);
  - **the snow and the forest:** Holmenkollen, Nordmarka (the troll), Gamle Oslo (the plough);
  - **the river and the hill:** Akerselva, Ekeberg.
- Each mood is told apart by its timbre first (A1.2-2): the voices that carry the tune and fill under it, chosen for the place. Use
  the kit's synth and `voices.ts`; a new voice is fine where none fits.
- Each mood must:
  - be D Dorian, so line 1 stays line 1 against line 2's darker Aeolian;
  - keep the motif where line 1's piece has it;
  - differ from each other mood of line 1 by at least two of its voices, or a section of its own;
  - leave room for the boss's layer where one comes (Nordmarka, Gamle Oslo), as line 2's night leaves room for the serpent.
- No player hears the same mood of line 1 in more than three levels in a row. Name the longest stretch of one loop after the change,
  against item 0's.

## 2. Stems that thin and swell (A1.4-1)

- Play each level's piece (line 1's moods, line 2's three) as at least two stems on the bus: a floor (the drone and the pulse) and a
  top (the tune and what fills under it).
- The top thins and comes back with play, driven by one thing you choose, name and measure. Silksong thins its arrangement in small
  spaces. Some ways to start from:
  - while he stands still for a few seconds the top goes down, and as he moves on it comes back, so the place's bed and sounds are
    heard when a player stops to look;
  - or a stretch of a level marked as data (a tunnel, a quiet room) where the top is out.
- It must not pump:
  - fade over at least a bar;
  - change no more than a few times a minute;
  - count the changes in a minute of play from the run files, and say how many.
- A boss's layer keeps its rules, and the top comes back as a boss wakes.
- Reading the game's state is fine. Writing it is not.

## 3. Stingers (A1.4-2)

- For **at most three** of the rare events item 0 found (a secret found, a gift, a flag or bench first reached: you choose, with your
  reason), a short phrase on the music's bus:
  - in the key of what is playing;
  - on the next beat, as a boss's layer comes in on the bar;
  - made from the motif, or a piece of it, where it can be.
- Never for a common event: a coin, a stomp, a jump.
- A stinger:
  - is quieter than the event's own sound and never replaces it;
  - obeys the duck and the voice cap;
  - is covered by `hear.ts --check`;
  - is heard by the music's volume and not the effects'.

## 4. The listening page (#424 item 6)

- Put every new mood of line 1 and each stinger on `?listen`, with its words in both languages.
- Name a bed at another hour by words that fit, so no line says "at night … by day". Either the forest's name loses its "at night",
  or each variant gets its own words.

## 5. Optional, only if all of the above is done: a lost life heard as music (A1.4-3)

A lost life now dips the music for 1.6 s. Consider letting the dip land on the piece's next beat with a short fall, as a beaten boss's
layer falls. Leave it if the fall would come later than the screen's own sign.

## Pictures

- The listening page with the new moods and stingers, at desktop size (long), upright on an iPhone, and in Norsk.

Look at every picture before you call an item done. The order's real output is sound, and sound has no picture.

## Docs, in the same change

- **ADR 0100** for the rules this order sets:
  - line 1's moods by place (which places, which voices, why);
  - the stems and what drives them;
  - the stingers and which events.

  Amend ADR 0062 (and any other it changes) with a note at its head.
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `HANDOVER.md`: a short section for order 120, as order 119's;
  - `for-lars.md`: a short section with what to listen for, place by place, with headphones and on the phone's speaker, and the
    addresses.
- **`apps/viking/tools/review/o120/`:**
  - `before.md` (item 0) and `after.md`;
  - `aspects.md`, with your scores for A1 and A3, with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tests where a test can hold it: each mood's voices and that it is D Dorian, the motif in each mood, every loop on a bar line, the
    moods' map from levels (and that line 1 has no run of four levels on one mood), the stems' fade length and how often they can
    change, the stingers' events and their place on the beat;
  - tsc clean inside each app (review.sh's own root check is the one to read);
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - all 51 run files and the maze's ghosts byte-identical;
  - the front page (28 of 28 identical, `apps/landing` untouched) and its sounds;
  - order 78's day walk, every frame byte-identical.
- **The mix:** `hear.ts --check` passes. `--minute` is within 1 LU of item 0's numbers. The music's swing and the most notes at once
  are named, before and after.
- **The frame walk** (`frame.test.ts`) passes on every route, on its side and upright. The mirrored walk
  (`MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"`) is no worse than order 119's (33 pass, 1 fail, Korketrekkeren).
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **The first script** grows by at most 200 bytes; the score's file by under 6 kB.
- **Time:** suite time is no more than 15 s more than origin/main's in the same hour. Draws stay within ADR 0063's rule, and frame time
  is named.

## If you cannot do all of it

In this order:
1. Item 0.
2. Item 1.
3. Item 4's listening page for item 1's moods (the bed names may wait).
4. Item 2.
5. Item 3.
6. The rest of item 4.
7. Item 5.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done. Start the measures
chain before your context runs low, not after.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **Item 0's tables**, with each row's verdict.
3. **What each got**, with the numbers before and after. Say where a rule stopped you.
4. **The measures:**
   - tests, tsc and sizes;
   - the front page, the run files and the maze;
   - the mix (`--check`, `--minute`, the swing, the most notes at once);
   - the walk, the frame walk and the mirrored walk;
   - draws and frame time;
   - the links and suite time.

   Say which did not finish.
5. **Files** under `~/.cache/claude-scratch-larshansen/o120/`, with the pictures to look at first.
6. **For Lars:** what only a person can judge (most of this order: name what to listen for, place by place).
7. **Undo:** every change in one line.
8. **Departures, doubts, and found and not fixed:** one line each, with where.
9. **The branch and commits.** Say what of yours is still running, if anything.
