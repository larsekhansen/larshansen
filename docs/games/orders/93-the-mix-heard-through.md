# Order 93: the mix, heard through

Written 14 December 2026 by the lead session, after order 92 (nothing in the way). This order covers the aspect map's A3 (mix and
audio implementation: 2.5 of a target 4, weight 3, priority 4.5), the highest-ranked aspect that work alone can move. The map's summary
still says "sound is the weakest part of the game".

Lars on Silksong: "i like silksong for its score". Orders 78 to 80 gave the game a score, beds, a sound of place and a limiter. Order 80
left nine issues on how the mix holds together:
- a minute of play is still about 3 LU under a handheld level;
- a coin stands barely over the music;
- the duck has one depth for everything;
- the voice cap refuses new notes instead of stealing old ones;
- panners leak;
- places' sounds ignore his height;
- a held note and the bed start over after the mound;
- a boss's fall lands up to half a second after the blow.

Nobody can hear the game on the Pi, but `tools/hear.ts` renders every sound from the real code and measures it (BS.1770 loudness, true
peak, spectra). This order fixes the mix by those numbers.

## Why

- **#233:** a minute of play is -20.9 to -21.6 LUFS as a phone plays it, against the handheld -18 to -16. The last 3 dB would take
  about 3 dB more duck under the coin, which pumps.
- **#232:** a coin is 2.1 LU over the music at the median and -0.1 at the lowest tenth (4.4 before order 80).
- **#231:** the serpent's hiss is 0.4 LU over its fight's layer at the lowest tenth.
- **#230:** the duck has one depth for a whole set of sounds.
- **#234:** the cap of 24 refuses a note at its start, with no priority, and walks every source at each note. One run in 20 reached 25.
- **#235:** a StereoPanner is made for every panned note and never disconnected.
- **#236:** places' sounds ignore his height, and a level crossed fast may never sound one.
- **#229:** back from the mound, a note begun earlier is not heard until its next attack, and the bed restarts from its first event.
- **#228:** a beaten boss's layer falls on the first beat not yet scheduled, up to half a second and a beat after the blow.
- **G73** (A3.5; impact 1, effort S; #325): one switch for everything, with no separate music and effect volumes.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - `docs/games/aspects/README.md`, and A1, A2 and A3 in `model.md` and `state.md`;
  - ADRs 0062 (the score) and the records of orders 70, 78, 79 and 80;
  - `apps/viking/tools/review/o80/sounds.md`, `after.md` and `aspects.md`;
  - `apps/viking/tools/hear.ts` with `hear/`, which is your instrument.
- **Then the code:**
  - the kit's `sfx.ts` (shared with the front page and the maze);
  - the viking game's `render/feel.ts` (`VOICES`), `game/score/` (`heard.ts`, `fights.ts`, `places.ts`), and the pause card's sound
    switch.
- **Branch.** The lead has made `mix` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and do
  not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (`hear.ts --runs` and `--minute` are heavy), with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f` with a pattern that matches your own shell's command
    line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything, WAVs included, under `~/.cache/claude-scratch-larshansen/o93/`. No WAV is committed.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`.
  - ADR 0014 stands.
  - The front page and the maze use the kit's synth. What they play stays identical (`hear.ts --front` before and after), so every kit
    change is opt-in, the viking page's own.

## The rules that cannot bend

- **Measure, change, measure.** Write every number in `before.md` before you change anything, from the same tool and the same runs
  (seeds 201 to 210 at ±2 and ±4, as order 80).
- **No peak at -1 dBFS or over.** `hear.ts --check` passes. The limiter is not a loudness knob: say how much gain reduction it does in a
  minute of play, before and after.
- **Nothing pumps.** For every duck or compression you add or change, measure how much the music's level swings in a busy minute (the
  short-term loudness's spread, in LU, over 3 s windows), before and after. The music must not swing more than now.
- **Nothing about play changes.** Every run file (classic, snappy, snappy's own routes), the maze and the front page's pictures stay
  byte-identical. Sound must never steer a rule.
- **The first script** stays under 59,600 bytes gzipped (59,376 now). The sound's code is in feel's file and the score's chunks;
  keep it there.

## 1. Loud enough, without pumping (#233, #232, #231, #230)

Bring a minute of play to -18 to -16 LUFS as a phone plays it (the tool's phone model), in every level, line map included, with a
coin at least 4 LU over the music at the lowest tenth and the serpent's hiss at least 3 LU over its layer.

Ways to look at, and measure each:
- **A carve, not a duck:** a dip in the music's own band where the effects live (a peaking cut of a few dB around the coin's and the
  hiss's fundamentals while they sound), so the effects stand out without the whole music dipping.
- **A depth per voice** (#230): a boss's voice keeps the full -6 dB, and a coin dips less but brighter.
- **The music's own level and its bed's,** rebalanced per level where a level's piece is denser.
- **A gentle bus compressor** before the limiter, slow enough not to pump.

Say what you chose, with numbers for each level:
- LUFS;
- the coin's and the hiss's margin;
- the music's swing;
- the limiter's reduction.

## 2. Voices that do not run out or leak (#234, #235)

- **The cap:** it steals the oldest, quietest voice of the lowest priority instead of refusing the new note. Priority, highest first:
  his own sounds and a boss's, then the world's, then the music's ornaments, then the bed. Keep the cap's work out of the per-note
  linear walk.
- **Panners:** a panner is disconnected when its sound ends, or reused from a pool. Test both by counting nodes over a long run with
  the tool's pretended Web Audio.

## 3. Places and the mound (#236, #229, #228)

- **Height:** a place's sound takes his height into its distance (a bell above him on a tower is farther than one beside him).
- **First call:** it comes soon after he comes near, so a fast crossing still hears it once. Its later calls keep their waits.
- **Back from the mound:** the piece and its bed resume where they were. A held note starts again at its place in the note, not at
  its next attack; the bed takes up at its own position.
- **A beaten boss** (#228): its layer's fall starts within a sixteenth note of the blow, as a sting on the blow, then the fall on the
  next beat. Say what you chose and why it sounds right on paper.

## 4. Music and effects apart (G73)

The pause card's sound switch becomes a choice of three: everything, effects only (music off), and nothing. Its label is in both
languages and in order 91's letters.
- It is remembered as the old switch was.
- Effects only must also silence the beds and the places' sounds, or say why a place's sound counts as an effect.
- `?debug` gets the same three.

## Pictures and listening

The pictures are few:
- the pause card with its new choice, EN and NB, on the iPhone upright.

For each level, write a short WAV of a busy minute (before and after) to `o93/wav/`, and a tour of the before-and-after pairs that
matter most:
- a coin over the music;
- the hiss over its layer;
- a boss beaten;
- back from the mound.

Lars can listen to these. Say where they are in for-lars.

## Docs, in the same change

- **ADR 0075** (the mix): the loudness target and how it is met, the duck or carve rules, the voice priorities, and music apart from
  effects. Add its row in `docs/adr/README.md`. Amend 0062 if its rules change.
- **DESIGN.md:** the mix's rules and numbers.
- **HANDOVER:** a section for order 93.
- **The handbook:**
  - start-here, roadmap ("In flight" while building), lessons and resources;
  - `for-lars.md`: what to listen for, the WAVs' place, the three-way switch.
- **`apps/viking/tools/review/o93/`:**
  - `before.md` and `after.md`, with every measure before and after;
  - `sounds.md` regenerated by the tool;
  - `aspects.md`, with your scores for A3 (A3.2, A3.3, A3.5) and any A1 or A2 effect, with evidence. The lead moves the scores; until a
    person has heard it on a phone, A3 stays under 3.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app and from the root;
  - `bun run build` clean;
  - read the pass and fail counts.
- **Sound:**
  - `hear.ts --check` passes;
  - `hear.ts --front` is the same as before for the front page and the maze.
- **Unchanged:**
  - every run file and the maze;
  - the front page (28 of 28 identical, `apps/landing` untouched);
  - order 51's walk;
  - links.ts passes, and every for-lars address comes up as named.
- **Time:** suite time no more than 15 s more than `origin/main` the same hour. Frame time within 2 % at the heaviest places.
  Audio work is on the audio thread on a phone; say if any of it moved onto the main thread.

## If you cannot do all of it

In this order:
1. `before.md`.
2. The voices (#234, #235).
3. Loudness and margins (#233, #232, #231, #230).
4. Music and effects apart (G73).
5. Places and the mound (#236, #229, #228).

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each item is done.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **The mix, per level, before and after:**
   - LUFS;
   - true peak;
   - the coin's and the hiss's margins;
   - the music's swing;
   - the limiter's reduction;
   - the most voices at once.
3. **What was chosen** for loudness, and the ways tried and dropped, with their numbers.
4. **The measures:** tests, tsc, sizes per chunk, the front page, run files, maze, `--front`, `--check`, the walk, suite time and frame
   time.
5. **The WAVs** under `~/.cache/claude-scratch-larshansen/o93/wav/`, with the five to listen to first.
6. **For Lars:** what only an ear can judge, and where to listen.
7. **Undo:** every change in one line.
8. **Departures, doubts, and found and not fixed:** one line each, with where.
9. **The branch and commits.** Confirm nothing of yours is left running.
