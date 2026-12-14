# 0061. Heard and felt

Decided 2026-12-11 in order 78 (`docs/games/orders/78-heard-and-felt.md`), the first round chosen by the aspect map (ADR 0060):
the gaps where the game lagged most for least effort were how it sounds on a phone and how it answers the hand. Within every
earlier record but where it says it amends one. Every change here is undone in one line (each named below).

Amended for the viking page by [0075](0075-the-mix-heard-through.md) (order 93): its master 4 dB louder (28 dB over the kit's level,
not 24) and its limiter's threshold -6.5 dB (the kit's -6 for the front page and the maze), with a high-pass at 150 Hz on its effects.

## Context

The map's ranked gaps put sound and feel first. On an iPhone the game was silent on the first tap and, with the ring switch on
silent, silent throughout (G70, G72); on any phone it was barely there: a minute of play measured -48 to -52 LUFS, against a
handheld game's -16 (G71, G103). A hit held only the picture (ADR 0040) and a stomp nothing (G18); the camera rose and fell
with every jump, 86 % of a plain jump's rise travelled twice (G22); a dash pressed a moment early, or a jump pressed during a
dash, was lost (G01); an error in a step froze the page without a word (G83); there was no pause (G77); and nothing measured the
frame time (G51). Measures: `apps/viking/tools/review/o78/before.md` and `after.md`.

## Decision

- **The audio starts on every event a browser counts as a person's.** The kit's synth listens to `pointerup`, `touchend`,
  `click` and `keydown` as well as `pointerdown`, and resumes a suspended context in each (`UNLOCK_EVENTS` in
  `packages/pixelkit/src/sfx.ts`). Where sound is on it sets `navigator.audioSession.type = "playback"` (Safari 16.4 and later),
  so an iPhone's silent switch does not mute the game, as it does not mute a video; the front page sets it only when the visitor
  turns sound on. Every page. The fallback the order allowed (a hint on the first card) was not made: where the audio session is
  missing, nothing better can be said than the switch's own rule.
- **A limiter on every page's master** (`LIMIT`: a DynamicsCompressorNode, threshold -6 dB of what comes in, no knee, ratio 20,
  attack 1 ms, release 150 ms; a browser's compressor adds its own gain after it, `makeupOf`, so as heard it starts at -2.6 dBFS).
  The master's gain gives that gain back, so a sound under the threshold is heard at the page's level: the front page and the
  maze (0.14, as before) never reach it. Undo: `LIMIT = null`.
- **The viking page is louder** (`SFX_OPTS` in `apps/viking/src/render/feel.ts`): its level 24 dB over the kit's (0.14 to 2.22),
  its loudest sounds alone touching the limiter and what piles up held under it, no peak over -1 dBFS in any level's loudest moment
  nor the encore's tune with its loudest effects (`tools/hear.ts --check`, `hear.test.ts`). A minute of play reads -24 to -29 LUFS
  on the synth's one channel (-21 to -26 as a phone plays it on two): the rest of the way to -16 is the silence between events, which
  a bed of sound (round B, G47) fills, not more level. Undo: `level` out of `SFX_OPTS`.
- **A click for a phone's speaker** on the low sounds: a quiet tick of noise from 3.2 kHz over the start of the kit's steps,
  landings, door, gate, cannon and stone (the kit's `bright` option, the viking page's), and of the page's thud, landing, boss hit,
  arrival, statue's wake (`CLICK` in `feel.ts`); a quiet partial two octaves up on the glug and the serpent's rise. Undo:
  `bright: false` and the `CLICK` parts out.
- **Sounds that vary**: the kit's repeated sounds (step, jump, land, stomp, coin, dash, bleat, splash) and the page's repeated voices
  (`VARIED`) take a random pitch within ±3 % (tones) or ±5 % (noise) and their noise from a random place each time; not the encore's
  tune, the stings, nor the notes that mean one thing. The measuring tool renders them plain unless asked (`--vary`). Undo:
  `vary: false`.
- **The hold is the page's loop's** (amends 0040, whose "not chosen: a hit-stop of the rules" stands: the rules still step every step
  they are given). After a stomp the loop gives the game no step for 3 steps, after a hit (his, a boss's, the troll's) 4 (`HOLDS`):
  time stops, the picture holds, presses wait in the input. The rules, the bots, the routes and the run files never see it. Kept with
  reduced motion (a stillness, not a motion); not while the encore's band plays (its notes are scheduled ahead by the level's clock,
  and a stop would put the beat out). Undo: `HOLDS = { hit: 0, stomp: 0 }`.
  *Amended by [0065](0065-the-moments.md) (order 83):* a hold may also be a moment (a lost life's beat, a boss's entrance), drawn as
  it goes on its own count of the held steps and cut short by any key or touch after its first few; the press is kept as ever. While
  the encore's band plays the loop refuses it and a moment just begun is dropped.
- **The camera holds its height in the air** (amends 0043, whose room for the pad is kept: it is applied after): the viking page's
  camera follows his height on the ground; in the air it holds the height he left from while he stays within a window a third of the
  view tall over it (`steady` and `WINDOW` in `packages/pixelkit/src/camera.ts`, opt-in); above the window it follows with the window
  dragged along, below his take-off at once (a fall is never waited for); on landing it eases to him as before. A plain jump moves
  the view 0 px upright (39 before). Undo: `WINDOW = 0`.
- **Presses kept** (amends 0059; no body's number changes): a dash pressed while it cannot happen is kept as long as the body keeps
  a jump (6 steps classic, 8 snappy) and made the first step it can; a jump pressed in a dash is made on the step the dash ends (from
  the ground he dashed along, with a jump in the air, or kept into his landing as the body keeps a jump); pressed in the dash's last
  3 steps on the ground or with a jump in the air left, it ends the dash and he jumps at once. The shield is a held stance and keeps
  itself. Undo: `KEEP = false` in `game/play.ts`.
- **No silent freeze**: the kit's loop catches an error in a step or a draw, writes it to the console once, tells the page and goes
  on (`GUARD` in `scene.ts`); the viking page stops the game and shows a card in both languages, to restart the level (the page
  again, at that place: its state is not trusted) or go to the map. Undo: `GUARD = false`.
- **Pause**: Escape or P, and the page going out of sight; the loop does not step, the sound is held, the music stops, a card says
  so with Resume and To the map. Only in a level being played (not the map, the mound, nor over a card).
- **The frame time** under `?debug` on a running page, in a corner: the 95th percentile and the worst over ten seconds, and the
  steps a frame gave the game.

## Not done, and why

- **A pause button in the touch bar.** No room: the bar's row during a level has 30.8 px left at 360 x 640 upright, 60.8 at
  390 x 844 and 16.8 (none with line 2's runes) at 667 x 375 with a notch, where a tool takes 56 and its gap (the bar's model,
  `render/barmodel.ts`). On a phone a pause comes by leaving the page (a call, the home screen, the lock), which pauses it. A place
  for the button is a design question of its own (the clock as the target, or a row more).
  *Done by [0067](0067-the-bar-and-the-pause-in-the-games-hand.md) (order 85):* the pause button stands where the restart button
  stood (on a phone at the run's end in a level, where the sound was; the sound and Start again are on the pause's card), and
  resuming shows the world still for a third of a second first.

## Consequences

- The kit's synth, loop and camera grew, each opt-in for the viking page but where every page is meant: the unlock, the limiter,
  the loop's guard. The front page's 28 pictures are byte-identical and its sound is as it was, but for the unlock and a limiter it
  never reaches.
- `tools/hear.ts` models the limiter by Chromium's own kernel and measures BS.1770 loudness (`--minute`); its worst cases must stay
  under -1 dBFS after the limiter.
- Kept presses change the sloppy run files where a bot's press now lands (named in `tools/review/o78/levels.md`).
