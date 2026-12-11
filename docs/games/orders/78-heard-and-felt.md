# Order 78: heard and felt

Written 11 December 2026 by the lead session, after order 77 and the aspect map (`docs/games/aspects/`, ADR 0060). This
is the map's round A: the day-sized fixes that change most what a player hears and feels in the hand. It is the first
round since order 76 that is not drawing.

## Why

Lars, 11 December (all of it in `docs/games/handbook/conversations.md`):

> i like silksong for its score, its reponsiveness in controls (its really godlike here), its art is soooo fucking good,
> its paralaxing is also godlike ... while our game is coming into itself more and more and a sort of fun idea, it really
> doesnt feel polished. I would like to focus on getting it polished.

The aspect map scored sound the weakest part of the game (A3 mix and implementation 1.5, A2 sound effects 2.5, A1 music 1)
and the feel functional rather than polished (P5 feedback 2.5, P6 camera 2.5, P2 responsiveness 3, P1 controls 2.5).
Round A's gaps are GitHub issues #170 to #181 (label `aspects`); the lead closes them from the pull request. Read
`docs/games/aspects/README.md` and, for each item below, its gap in `docs/games/aspects/gaps.md` and its aspect in
`state.md` (the evidence, file and line) and `model.md` (what excellent looks like). The gap numbers are the map's.

## Before you start

- Read `CLAUDE.md`; `docs/games/handbook/start-here.md` and `playbook.md`; `docs/games/aspects/README.md`, and in
  `state.md` and `model.md` the sections of A2, A3, P1, P2, P3, P5, P6, I2, T1, T4 and X1; ADR 0060; ADRs 0003, 0040
  (effects and hit-stop), 0043 (the camera and the hand), 0053, 0055 (the encore's tune), 0059 (the two bodies);
  `docs/games/handbook/lessons.md`, the newest entries first (the Pi's two crashes, 9 and 11 December); orders 70 (the
  sound measured; `apps/viking/tools/review/o70/sounds.md`), 71 to 74 (the snappy body, the hand, the camera) and 77 (the
  method of a hand-back). Then the code each item names.
- `git fetch origin`; `git checkout --no-track -b heard-and-felt origin/main`. First commit: this order, as
  `docs/games/orders/78-heard-and-felt.md`. Commit as you go. Do not push, do not delete any branch.
- Bun only; scratch scripts with `bun --no-install`, importing by path. **One heavy job at a time** (a build, the suite,
  a browser batch, a long scratch script): never two at once, never a stray `&`. `~/.local/bin/pi-guard` runs always: it
  kills the largest bun, vite or headless Firefox when the Pi has under 900 MB free and logs it in
  `~/.local/state/pi-guard/blackbox.log` (a run that dies with no error, exit 137: read that log; your script must use
  less memory). A scratch script that keeps per-step drawings keeps only what it needs (order 77's lesson).
- Preview ports 5184 to 5189, stopped by port; kill your own headless Firefox by PID only; remove the `/tmp/tmp-*.xpi`
  files they leave. Pictures and working files under `~/.cache/claude-scratch-larshansen/o78/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014 stands. No word of the story
  changes (`game/story.ts`); new words (the pause, a sound hint) in both languages (ADR 0016) and held by the words test.
- **What may change, and what may not.** Unlike the drawing rounds, this order changes how the game sounds and feels.
  It does not change a level, a box, an enemy's timing, a body's numbers (ADR 0003, 0059: speeds, gravities, jump heights
  stay) or the world's rules. Every change below is either in the page and the kit's sound, or a named addition to input
  handling (item 4), and each is undone in one line (a constant or a flag), named in the hand-back.

## Look first

Into `apps/viking/tools/review/o78/before.md`, before changing anything: the loudness and peak of every sound and of the
loudest moments as `tools/hear.ts` measures them (order 70's table); the events the audio waits for; the hold as it is now
(steps, what freezes, when it fires: `render/feel.ts`); the camera's vertical travel over a plain jump on flat ground and
over a level's first minute, at 390 x 844 and 844 x 390, both bodies (how many art pixels the view moves up and down);
which presses are dropped and when (dash, shield, a jump during a dash) from `game/play.ts` and the kit's physics; and what
happens today when a step or a draw throws.

## 1. Sound that reaches a phone (G70, G72; A3)

- The audio unlocks on the events a browser counts as a user's activation on touch: `pointerup`, `touchend` and `click` as
  well as `keydown` (and `pointerdown`, kept): `packages/pixelkit/src/sfx.ts`. Resume a suspended context in each.
- Where the browser has it, set `navigator.audioSession.type = "playback"` before the first sound, so an iPhone's silent
  switch does not mute the game (a hint on the first card is the fallback only if that cannot be done; say which).
- The sound button and the page's state stay as they are; the front page stays silent until its visitor chooses sound.

Done when: the unlock is held by a test (each event resumes a suspended context, with a stub), and the hand-back says what
a person must check on an iPhone and an Android phone.

## 2. Louder, and safe (G71, G103; A3, X1.8)

- A limiter on the master: a `DynamicsCompressorNode` set as a limiter (threshold near -3 dBFS, fast attack, high ratio)
  between the master gain and the destination, in the kit, for every page.
- The viking page's mix raised toward a handheld level: session loudness near -16 LUFS (order 70's method; the Sony 2012
  handheld target in `state.md`'s A3 section), no peak over -1 dBFS after the limiter. The front page and the maze keep
  their loudness (an option of `createSfx`, the viking page's only).
- Some energy where a phone's speaker plays: for the sounds `o70/sounds.md` names as nearly all under 250 Hz (footsteps,
  landings, thuds), add a quiet upper partial or a click at 1 to 3 kHz so they are heard on a phone; the sound's character
  kept.

Done when: `tools/hear.ts` measures every sound and the loudest moments again (`o78/sounds.md`: before, after, the
loudness of a minute of play in three levels), no peak over -1 dBFS, and the encore's tune (ADR 0055) is the same tune,
only louder and limited (its own check in `tune.test.ts` holds).

## 3. Sounds that vary (G48; A2.3)

Every voice that repeats (footsteps first, then jumps, landings, stomps, coins) varies a little each time: a random pitch
within plus or minus 3 to 5 %, and a random offset into the noise buffer. Not the encore's tune, not the stings. The
measuring tool can turn variation off so its check stays exact.

## 4. A hold you feel, a camera that stays, presses not lost (G18, G22, G01, G08, G83; P5, P6, P2, T4)

- **The hold on a stomp (G18).** A stomp, the hero's only attack, gets a real hold: for 2 to 3 frames the page does not
  step the game (time stops, the picture holds, the input is latched for the step after), and 4 on a hurt (the hold that
  exists now, made real). **Do it in the page's loop, not in the rules**: the rules, the bots, the routes and every run
  file then stay exactly as they are. With reduced motion the hold stays (it is stillness, not motion) unless looking says
  otherwise; say which.
- **A camera that does not bob (G22).** On the viking page the camera holds its height while he is in the air unless he
  leaves a vertical window (about a third of the view's height, the implementer's to choose by looking), and moves to his
  new height when he lands (platform snapping), eased as now. Falling past the window's foot, and the look-ahead down that
  exists, still move it at once. An option of the kit's camera that only the viking page turns on: the front page and the
  maze unchanged. Upright and on its side; the pad's room (ADR 0043) kept; `frame.test.ts` and the camera's tests updated
  and green.
- **Presses not lost (G01, G08).** A dash pressed up to 6 to 8 steps before it can happen is kept and happens when it can;
  a shield the same; a jump pressed during a dash is kept and happens on the step the dash ends; a jump in a dash's last 3
  steps may end the dash and jump. Both bodies. This changes play in the hand, so: the reach search for both bodies green
  (`REACH=classic` too), and the sloppy run files taken again for all three sets: say which levels' files changed and why,
  and that no level got harder (hearts lost a run not up). New references in `o78/levels.md`.
- **No silent freeze (G83).** An error thrown in a step or a draw is caught in the kit's loop (`createLoop` in
  `packages/pixelkit/src/scene.ts`): the loop keeps running, the error is reported to the console, and the viking page shows
  a small card in both languages ("Something went wrong. Restart the level?") with a button that restarts the level. Held by
  a test that throws once. The front page's pictures unchanged.

## 5. A pause (G77; I2)

A pause: Escape or P on a keyboard, a pause button in the bar on touch (`render/barmodel.ts`; room for it at the five phone
sizes of orders 60 to 62, held by their tests), and automatically when the page is hidden or loses focus. Paused, the game
does not step, the sound is suspended and the music stops, and a card in the game's grain (order 57) says "Paused" with
"Resume" and "To the map", in both languages. Resume by the card, the same key, or a tap on the card. Not during the
opening card or a level's end card.

## 6. A frame time a person can read (G51; T1)

With `?debug`, a small readout in a corner: the 95th percentile and the worst frame time over the last 10 seconds, and the
steps run per frame. Not in the page without `?debug`. So that Lars can read it on his phone in the heaviest level.

## Docs, in the same change

- ADR 0061 "Heard and felt": the hold made real in the page's loop (amends 0040); the camera's vertical window on the viking
  page (amends 0043); the presses kept (amends 0059: no body's number changed); the limiter and the viking page's loudness;
  the pause; the frame loop's guard. Its row in `docs/adr/README.md`.
- HANDOVER (a section for order 78), DESIGN.md ("In the hand" and the sound), the handbook (start-here's table, roadmap:
  "In flight" while building; lessons; resources for any new tool), `apps/viking/tools/review/o78/`.
- `o78/aspects.md`: for each aspect and sub-aspect this order touches (A2, A2.3, A3, X1.8, P1, P2, P5, P6, I2, T1, T4),
  what changed with evidence (file:line, a measure), and the score you would give it now against `model.md`'s rubric. The
  lead moves the scores in `docs/games/aspects/`; you do not edit that folder.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the root; `bun run build` clean.
- The front page 28 of 28 byte-identical, `apps/landing` untouched and its tests green; the front page's sound unchanged
  but for the unlock and the limiter.
- The maze's runs and ghost replay identical.
- The reach search green for both bodies; the sloppy run files as item 4 says (changed only by the kept presses, each
  change explained, no level harder).
- `tools/hear.ts --check`: the new references taken, every change named in `o78/sounds.md`.
- First script under 60 kB (56,699 bytes now); say how much it grew and why; above 58,000 only with a reason.
- Order 51's walk pictures: the same but for the frames a hold or the camera changes, each named.
- The viking suite's time against `origin/main` the same hour: add no more than 15 s.

## If you cannot do all of it

Order: items 1, 2, then 4's guard (G83), then 4's hold, camera and presses, then 3, 5 and 6. Docs for what was done are
never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Each item before and after, with its numbers; pictures under `~/.cache/claude-scratch-larshansen/o78/shots/`.
3. Tests, tsc, sizes (each file that grew), front page, run files (which changed and why), reach, the maze's runs, sounds,
   suite time.
4. What only a person can judge, as a short list for Lars to check on his phone with sound on (the first tap's sound, the
   loudness, the hold on a stomp, the camera on a jump, the pause, the frame time in the heaviest level).
5. Every undo in one line. Departures, doubts, found and not fixed (everything you noticed anywhere, one line each, with
   where: the lead files them as issues). Branch and commits. Confirm nothing of yours is left running.
