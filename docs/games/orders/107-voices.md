# Order 107: voices

Written 20 December 2026 by the lead session, after order 106 (a hand when wanted). This order covers the aspect map's A2 (sound
effects, ambience and voice: 3 of a target 4, weight 3, confidence low), its gap G50 (the hero has no voice and speech has no talk
blips) and the interface sounds (A2.6). It starts with two bugs found in order 106's review that every player with the default body
meets.

A2's 3-anchor names five faults: a repeated sound identical every time (mended by order 78), no ambient beds (mended by order 79), the
hero with no voice, silent touch controls, and nobody listening on a phone. The last is Lars's. The two in the middle are this order.
Silksong's Hornet is known by her voice as much as her shape: short, few, and always in character. Here the hero is a calm Nordic
viking, and Loki is loud glam. Every voice must keep that contrast (ADR 0058).

## Why

- **#379 item 1** (found in order 106's review; since order 71's two bodies):
  - The finish card's best time reads `progress.best[def.id]`, the classic body's key only (`render/finish.ts`, `finish-line`). So with
    the snappy body, the default, a run that is not a new best shows its own time as the best.
  - The map's encore stop asks `progress.best.encore` (`levels/kartArt.ts`, `seen`), so for a snappy player it never turns plain once
    the encore has been seen.
- **#379 items 2 and 3:**
  - Without feel's file, a Game over with help on goes on from the flag, but its card says the level starts over (`main.ts`,
    `showOver`).
  - The help line says "the last flag or bench" even when he reached none.
- **G50** (#381; A2.5; A2.5-1, A2.5-3): the hero has no voice (effort, hurt, landing), and spoken words have no talk sound.
- **A2.6-1:** buttons, the map's switches, the cards and the pause answer with no sound.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - A2 and A3 in `docs/games/aspects/model.md` and `state.md`;
  - ADRs 0040 (every event a sound), 0057 (the talk panel), 0058 (calm Oslo, loud glamour), 0061 (heard and felt), 0062 (the
    score), 0075 (the mix, heard through), 0088 (a hand when wanted);
  - `apps/viking/tools/review/o70/sounds.md` (the sound table) and order 93's after.md (`tools/review/o93/after.md`: the mix's ranks,
    ducks and carve);
  - issues #379, #211 and #210 (sounds under their family's level and under 250 Hz).
- **Then the code:**
  - `render/feel.ts` (`VOICES`, the ranks, `DUCKS`, the cap, how a page event becomes a sound);
  - `packages/pixelkit/src/sfx.ts` (read only: what the synth can make);
  - `render/talk.ts` and `render/say.ts` (the talk panel and the bubbles: who speaks, and when the words appear), `render/lettering.ts`
    (`talkType`);
  - `render/finish.ts`, `levels/kartArt.ts` (`seen`, `encoreStop`), `game/progress.ts` (`timeKey`), `main.ts` (`showOver`);
  - `tools/hear.ts` and `tools/hear/` (how a sound is rendered and measured; `--check`, `--minute`, `--margins`, `--wav`), and `src/listen.ts`
    (the `?listen` page Lars uses to hear every sound).
- **Branch.** The lead has made `voices` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and
  do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f`, or `pgrep -f` plus kill, with a pattern that matches
    your own shell's command line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o107/`.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - `packages/pixelkit`: the viking page's own voices live in `render/feel.ts`. If the synth truly lacks something a voice needs, an
    opt-in in the kit that only the viking page asks for, with the front page's sounds rendering the same (`hear.ts`), and say why
    first in after.md.
  - ADR 0014 stands.
- **Your context is limited.** The last builders handed back near 200,000 to 350,000 tokens.
  - Keep tool output short (`| tail`, `| head`, counts rather than lists).
  - **Run the viking suite after each item's commit**, not only at the end.
  - Copy order 106's measures chain (`~/.cache/claude-scratch-larshansen/o106/bin/`) and start it the moment the code is final. Drop
    its help-on sloppy runs. Add `hear.ts --check`, `--minute` and `--margins`. **Copy its inputs too, and make each step check that
    its input exists.**
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.

## The rules that cannot bend

- **Nothing the game does changes:** all 51 run files and the maze's ghosts byte-identical; order 51's walk byte-identical (sound
  draws nothing; if a frame differs, find out why). Item 1's fixes change what a card and the map say, not what the game does.
- **The mix holds** (ADR 0075):
  - `hear.ts --check` passes: nothing at -1 dBFS or over.
  - A minute of play stays within order 93's range as a phone plays it (-16.8 to -18.0 LUFS); say the before and after per level.
  - The coin and the bosses' voices keep their margins over the music (`--margins`).
  - Every new voice takes a rank in the cap below his own events and a boss's, never stealing a hit's or a stomp's place.
  - Every new voice has most of its energy above 250 Hz, where a phone speaker plays it.
- **Calm and loud.** The hero's voice is calm and short, a breath or a grunt, never a word or a cry, and never on every jump. Loki may
  be loud. Every voice repeats with variation (ADR 0061, order 78's rule).
- **Few.** A sound that would come more often than once a second in steady play (a step, a plain jump, every letter) is either not
  voiced or thinned. Say, from the sloppy runs, how often each new voice sounds in a minute of play, per level.
- **The mute and the pause card's effects switch** (G73) silence every new voice. Reduced motion changes nothing here.
- **The first script** stays at most 58,500 bytes gzipped. It is 58,491 now: 9 bytes of room. Every voice goes in feel's chunk. If
  anything must touch the first script, move something out first (ADR 0080) and say what. Never raise the limit.
- **The front page:** 28 of 28 identical, `apps/landing` untouched.
- **Difficulty:** untouched.

## 1. Two bugs first (#379 items 1, 2 and 3)

- The finish card's best time and the map's encore stop read the best through `timeKey`, with the body he played and help, as the
  times are kept. Find every other reader of `progress.best` by a bare id, and mend those too.
- Without feel's file, a help-on Game over card says he goes on from the flag.
- Where he reached no flag or bench, the help line says he goes on from the level's start.
- A test for each, failing before the fix.

## 2. The hero's voice (A2.5-1)

A few short voiced sounds, in the synth's family, formant-like (a buzzy source through one or two band-passes gives a vowel), low
and calm:
- a breath of effort on a held high jump or a dash, not on a plain hop;
- a grunt when he is hurt;
- a lower one when he lands from a great height;
- a sigh on a lost life, under the lost life's beat (ADR 0065).

Vary each in pitch and length. Use one voice for him across the game: the same throat, never a cartoon. Give the classic body the same.

## 3. Talk blips (A2.5-3)

While a talk panel's or a bubble's words appear, a blip every few letters, in a pitch and timbre for each speaker:
- the hero low and soft;
- the raven dry and clicking;
- Loki bright and glam;
- the bosses each in their own creature's voice (the creatures' growl, rev and hiss in `VOICES` as the source);
- the narrator (hints, what a boss is doing) none.

Blips stop when the words are all there, and a press that shows the whole line stops them. They are under the music's duck, never
over a hit.

## 4. Interface sounds (A2.6-1, A2.6-2)

A soft click when a card's button, a map switch (Feel, Walk, Help), the pause or the sound switch is pressed, in the same family.
Moving between a card's buttons with keys or the gamepad gives a lighter tick. The touch pad's own presses stay silent where the
action already sounds (a jump, a dash). Say which controls answer and which do not, and why.

## 5. Heard by Lars

Add every new voice to the `?listen` page and `hear.ts --wav`'s tour, named so Lars can find each, in both languages, as earlier
sounds are. Write in `for-lars.md` which three to listen to first.

## Pictures and sound files

- WAVs of every new voice (`hear.ts --wav`), and the sheets (`--shots`) of their waveforms and spectrograms.
- The `?listen` page with the new voices, in a picture.
- The finish card with a run that is not a new best, with the snappy body, before and after; the map's encore stop after the encore,
  before and after.

## Docs, in the same change

- **ADR 0089** (voices), amending 0040, 0057 and 0075 as they need. Its row in `docs/adr/README.md`.
- **HANDOVER:** a section for order 107 (how to add a voice; where a speaker's blip is chosen; the ranks).
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `for-lars.md`: the three voices to hear first, and what to listen for;
  - `resources.md`'s tour if it lists the sounds.
- **`apps/viking/tools/review/o107/`:**
  - `before.md` (the minute of play per level, the margins, the sound count) and `after.md`;
  - `aspects.md`, with your score for A2 (A2.5, A2.6) and A3 (the mix) with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app (review.sh's own root check is the one to read);
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - all 51 run files and the maze's ghosts byte-identical;
  - order 51's walk byte-identical;
  - the front page (28 of 28 identical) and its sounds;
  - the mirrored walk no worse than order 106's (33 pass, 1 fail, Korketrekkeren's known gap).
- **The mix:**
  - `hear.ts --check` passes;
  - the minute of play per level, before and after;
  - the margins;
  - how often each new voice sounds a minute, per level.
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **The first script** at most 58,500 bytes gzipped; say what moved, if anything.
- **Time:** suite time is no more than 15 s more than origin/main's in the same hour.

## If you cannot do all of it

In this order:
1. Item 1 (the bugs).
2. Item 2 (his voice).
3. Item 5 for what is done (Lars must be able to hear it).
4. Item 3 (talk blips).
5. Item 4 (interface sounds).

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done. Start the measures
chain before your context runs low, not after.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **The voices:** each new sound, what it is made of, its rank, its band, how often it sounds a minute, and its WAV's path.
3. **The mix:** the minute of play and the margins, before and after; `--check`.
4. **The bugs:** what was wrong, every reader you mended, and the tests.
5. **The measures:**
   - tests, tsc and sizes;
   - the front page, the run files and the maze;
   - the walk and the mirrored walk;
   - the links and suite time.

   Say which did not finish.
6. **Files** under `~/.cache/claude-scratch-larshansen/o107/`, with the three WAVs to hear first.
7. **For Lars:** what only a person can judge. Is his voice his? Do the blips tire? Are the clicks too much on a phone?
8. **Undo:** every change in one line.
9. **Departures, doubts, and found and not fixed:** one line each, with where.
10. **The branch and commits.** Say what of yours is still running, if anything.
