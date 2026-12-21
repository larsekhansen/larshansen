# Order 116: the mix in the player's hand

Written 21 December 2026 by the lead session, after order 115 (no rough edges). This order takes the mix, A3 (mix and audio
implementation). It is third on the aspect map's ranking (2.5 of 5, target 4) and the highest one that does not wait for Lars's ear.
Silksong's settings give the player a music volume and a sound volume, each in ten steps, remembered. Its sounds are panned to where
they happen, and every sound carries on a small speaker. Vikingfjorden has one switch with three choices (all, effects only, off), and
four backlog issues on how its sounds sit:
- **#219:** no separate music volume, and no cap on voices. Order 93 added a cap of 24 with stealing by rank, so item 0 checks that half.
- **#222:** a fade waits for the one in progress, so a quick change (a card straight after a level starts) can lag by up to 0.3 s.
- **#211:** the step, both landings and the rattle are more than 12 dB under the middle of their family (order 78's table).
- **#210:** 99 % of the door's, the gate's and the thud's energy is under 250 Hz, which a phone's speaker barely plays.

The aspect map's gaps are G73 (A3.5: no separate music and effect volumes), A3.7 (phone speaker fit) and A3.4 (panning, a "nice").

Read each issue in full before you start on it: what it says is the measure of done. Some may already have been mended by a later round;
**item 0 finds out first**, and nothing is changed that is already right.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - A2 and A3 in `docs/games/aspects/model.md` and `state.md`;
  - ADRs 0061 (heard and felt), 0062 (the score), 0075 (the mix), 0094 (felt in the hand, and a place for settings), 0095 (the pause,
    by every hand), 0080 (the first script's limit), 0014 (privacy);
  - the after.md of orders 78, 79, 80 and 93 (`apps/viking/tools/review/o78/` and the rest), and `o78/sounds-table.md`;
  - issues #219, #222, #211 and #210.
- **Then the code:**
  - `packages/pixelkit/src/sfx.ts`: the bus, `fader`, the duck, the carve, the effects' high-pass, the cap, `LEVEL` and the limiter;
  - `apps/viking/src/game/score/heard.ts` (the three choices and `musicOff`), `game/settings.ts` (what is remembered and what
    starting over keeps), `render/settings.ts` (the settings card), `alive/padpause.ts` (a pad on the cards);
  - `render/feel.ts` (`VOICES`, the page's own sounds), `main.ts` (where the page makes its `createSfx`);
  - `tools/hear.ts` and `tools/hear/` (renders of the sounds, loudness, `--check`).
- **Branch.** The lead has made `mix` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and
  do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (a build, the suite, a browser batch, a render of the sounds), with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f`, or `pgrep -f` plus kill, with a pattern that matches
    your own shell's command line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o116/`.
  - Take pictures as a phone shows them (`tools/shots.ts --phone=iphone|android|pixel`, each with `-side`), and at desktop size
    (1280 x 800), in both languages, for the settings card.
  - **Never request a file of the live site that does not exist yet.** Cloudflare then keeps the site's HTML under that name for about
    two hours (order 110's lesson).
  - Nobody on this Pi can hear a sound. Every sound claim is a measure of a render (`tools/hear.ts`), as orders 78, 80 and 93 did.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - `packages/pixelkit`: only what the viking page alone asks for (an option to `createSfx`, as `music`, `duck` and `click` are), with
    the front page's 28 pictures and its sounds the same. Say why first in after.md.
  - The story's words are Lars's. The settings card's labels are the game's: keep them as short as the rows already there, in both
    languages.
- **Your context is limited.** The last builders handed back near 130,000 to 370,000 tokens.
  - Keep tool output short (`| tail`, `| head`, counts rather than lists).
  - **Run the viking suite after each item's commit**, not only at the end.
  - Copy order 115's measures chain (`~/.cache/claude-scratch-larshansen/o115/bin/measures115.sh` and `after115.sh`) and start it the
    moment the code is final. **Copy its inputs too, make each step check that its input exists, and check the paths of the tools it
    calls.** Add the sound measures below to it.
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.
- **Pictures are deterministic.** Order 51's walk of the same code is byte-identical from one session to the next. A frame that
  differs, differs because of the code.

## The rules that cannot bend

- **Nothing the game does changes:** all 51 run files and the maze's ghosts stay byte-identical. Sound never moves a rule.
- **At the defaults the game sounds as it does today**, except where items 3 and 4 change a sound on purpose. Full music and full
  effects are the defaults, so a player who never opens the settings hears exactly what was heard before items 3 and 4. Show it with
  renders: the same samples, or a difference under -90 dB.
- **A minute of play** stays inside order 93's window as a phone plays it (-16 to -18 LUFS), with the true peak at most -1 dBFS, at
  the defaults. Turning a volume down never raises anything else.
- **The duck, the carve, the cap and the limiter** keep working as order 93 left them. The music still sits under the effects, and the
  effects never cut the music's voices.
- **One truth for the sound.** The bar's switch, M, the pause card's button and the settings card always agree. No two controls may
  contradict each other or leave the player unsure why a sound is silent.
- **Every hand:** keys, touch, a pad and a screen reader can set every new control, as they set the rows there today. A pad changes a
  step with the cross's or the stick's left and right. A screen reader hears the control's name and its value.
- **The settings card fits** a small phone on its side (667 x 375, order 113's) and upright at 360 x 640, with Back in view, in both
  languages.
- **The first script** stays at most 58,500 bytes gzipped. It is 58,462 now by the root build: 38 bytes of room. Put new code in the
  settings card's chunk, feel's chunk or later. If code in the first script must change (the kit's `createSfx` may be there), move
  something out first (ADR 0080) and say what.
- **The front page:** 28 of 28 pictures identical, `apps/landing` untouched, its sounds the same.

## 0. Measure what is still missing

For each issue and each part of it, reproduce it in today's build and measure it: the cap's count at the busiest moment, a fade's lag
on a card straight after a level starts, each of #211's four sounds against its family's middle, and each of #210's three sounds'
energy under 250 Hz. Say whether it still holds, partly holds, or is already mended. Put it in `before.md` as a table: one row per
part, the measure, and your verdict. The lead closes what is mended.

## 1. Two volumes (#219, G73)

- **A music volume and an effects volume** on the settings card, in steps from 0 to 10 (as Silksong's), each showing its value. The
  music volume sets the bus (the music and the places' beds). The effects volume sets everything else: the kit's sounds, his voice, the
  talk blips and the buttons' clicks.
- **They are remembered** with the other settings (`game/settings.ts`), and starting over keeps them, as it keeps the others.
- **The three choices stay** (all, effects only, off) as the quick switch on the bar, M and the pause card. A volume is how loud a
  part is, and the choice is whether it plays. Settle how they read together and say it: for example, music at 0 reads as "effects
  only" on the pause card, or the settings card shows the music row as off while the choice is "effects only". Write the rule in the
  ADR.
- **Heard as it changes:** a change moves by a short ramp, with no click. Where the game is held under the pause card, say what a
  player hears when they change a volume. A short sample of the part (a coin for the effects) is welcome if it can sound without
  letting the game go on.
- **The voice cap** (#219's other half): if item 0 finds it mended by order 93, say so and leave it.

## 2. A fade from where it is (#222)

A fade that starts while another is moving starts from where the gain is now, at once, and does not wait for the first to end. Measure
the lag on a card straight after a level starts, before and after. The fader serves only the bus, which only the viking page has.
Check that, and say so.

## 3. Every sound on a phone's speaker (#210, A3.7)

- **The door, the gate and the thud** get a body above 250 Hz, where a phone's speaker plays. They must still be the same sound in
  character: a door, a gate, a thud. Give the target from the kit's other low sounds after order 78's click: what share of energy over
  250 Hz they have. Meet it, or say why not.
- The change is the viking page's alone (`createSfx`'s options or the page's own voices). The front page's door, if it has one, keeps
  its sound.
- Measure each sound's share over 250 Hz before and after, and its loudness as a phone plays it (order 93's speaker curve).

## 4. Each sound in its family (#211)

The step, both landings and the rattle are within 12 dB of the middle of their family (order 78's table, as a phone plays it), or say
why one should stay quieter. A step heard three times a second may be right well under a jump. Judge it by the table and by what each
sound is for, and write the reason. Viking page only, as in item 3.

## 5. Where a sound happens (A3.4, only if there is room)

Only if items 0 to 4 are done with room in your context: the world's sounds (an enemy hit, a door, a gate, a bell) are panned gently to
where they happen against the view's middle, at most a third of the way to a side. His own sounds stay in the middle. A sound off the
view is not panned past that. It applies with headphones and is harmless on one speaker. Viking page only. If this is not done, say
so; it is a "nice".

## Pictures and renders

- `before.md`: item 0's table.
- `after.md`:
  - the settings card with the two new rows, before and after: iPhone upright, 667 x 375 on its side, 360 x 640 upright, desktop, both
    languages, and a pad's focus on a volume row;
  - for each sound changed, its spectrum before and after (as a picture), and its share over 250 Hz.

Look at every picture before you call an item done.

## Docs, in the same change

- **ADR 0097**, the mix in the player's hand, amending 0062, 0075 and 0094: the two volumes and how they read with the three choices,
  the fade from where it is, and the low sounds' body. Write the undo of each.
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `for-lars.md`: a short section with an address for each thing to listen to. Lars will be the first to hear it.
- **`apps/viking/tools/review/o116/`:**
  - `before.md` (item 0) and `after.md`;
  - `aspects.md`, with your scores for A2 and A3, with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - a test for each item where a test can hold it:
    - the volumes' steps and their memory;
    - starting over keeps them;
    - the three choices and the volumes agree;
    - a fade that starts mid-fade begins from the current gain;
    - each changed sound's share over 250 Hz;
  - tsc clean inside each app (review.sh's own root check is the one to read);
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - all 51 run files and the maze's ghosts byte-identical;
  - the front page (28 of 28 identical, `apps/landing` untouched) and its sounds;
  - `hear.ts --check`;
  - every sound not named in items 3 to 5 the same at the defaults (renders compared).
- **The mix:** a minute of play on two lines, as a phone plays it, at the defaults: LUFS and true peak, before and after. Then the same
  with music at 5 and effects at 10, and with music at 10 and effects at 5.
- **Order 51's walk:** say how many frames change. Expect none, since the bar does not change.
- **The frame walk** (`frame.test.ts`) passes on every route, on its side and upright. The mirrored walk
  (`MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"`) is no worse than order 115's (33 pass, 1 fail, Korketrekkeren).
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **The first script** at most 58,500 bytes gzipped by the root build.
- **Time:** suite time is no more than 15 s more than origin/main's in the same hour.

## If you cannot do all of it

In this order:
1. Item 0.
2. Item 1.
3. Item 2.
4. Item 3.
5. Item 4.
6. Item 5.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done. Start the measures
chain before your context runs low, not after.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **Item 0's table**, with each issue part's verdict: still held, partly, or already mended.
3. **What each got,** with the paths of the pictures and renders. Say where a rule stopped you.
4. **The measures:**
   - tests, tsc and sizes;
   - the front page, the run files and the maze;
   - the mix's loudness at the defaults and at the two other settings;
   - the walk, the frame walk and the mirrored walk;
   - the links and suite time.

   Say which did not finish.
5. **Files** under `~/.cache/claude-scratch-larshansen/o116/`, with the three pictures or renders to look at first.
6. **For Lars:** what only a person can judge (by ear, on his phone).
7. **Undo:** every change in one line.
8. **Departures, doubts, and found and not fixed:** one line each, with where.
9. **The branch and commits.** Say what of yours is still running, if anything.
