# Order 78 against the aspect map

For each aspect and sub-aspect the order touches: what changed, with its evidence (file:line on the branch, a measure), and the
score I would give it now against `docs/games/aspects/model.md`'s rubric. The scores in `docs/games/aspects/` are the lead's to move;
nothing there was edited. "Was" is `state.md`'s score. Nothing here was heard or held by a person: where the rubric's top asks for
that, the score stops short of it.

| Aspect | Was | I would give | In a line |
|---|---|---|---|
| A2 Sound effects, ambience and voice | 2.5 | 3 | Variation and a phone's click added; no bed, no voice, nobody has listened |
| A2.3 Variation | no sub-score (A2.3-1 absent) | 3 | Every repeated sound varies in pitch and noise; no alternates, no timing jitter |
| A3 Mix and audio implementation | 1.5 | 2.5 | First tap and silent switch handled, a limiter, 24 dB louder; still well under -16 LUFS, no voice cap, one volume |
| X1.8 Hearing safety | 1 | 3 | A limiter on every page: no peak over -1 dBFS in the worst cases; no master volume but the mute |
| P1 Controls and input | 2.5 | 2.5 | Presses kept are P2's; the pause has no touch button |
| P2 Responsiveness and latency | 3 | 3.5 | The dash and a jump in a dash buffered, a cancel window; nothing measured on a phone |
| P5 Feedback and juice | 2.5 | 3 | A real hit-stop on stomps and hits, scaled by event |
| P6 Camera and framing | 2.5 | 3 | A vertical window: a plain jump no longer moves the view |
| I2 Menus, screens and flow | 2.5 | 3 | A pause on a key and automatic on hiding or blur, resuming exactly; no touch button |
| T1 Performance, frame pacing and loading | 2.5 | 2.5 | A frame-time readout a person can read on a phone; no number from a phone yet |
| T4 Robustness, bugs and QA | 3 | 3.5 | An error no longer stops the loop silently: caught, reported, a card to recover |

## A2 Sound effects, ambience and voice: 2.5 to 3

- **A2.3 Variation (the must item A2.3-1, the should A2.3-2): met.** The kit's repeated sounds (step, jump, land, stomp, coin, dash,
  bleat, splash: `VARIES`, `packages/pixelkit/src/sfx.ts:87`) and the page's repeated voices (`VARIED`, `apps/viking/src/render/feel.ts:165`)
  take a random pitch within ±3 % for tones and ±5 % for noise (`VARY`, `sfx.ts:84`; `varied`, `sfx.ts:161`) and start their noise from
  a random place in the half second (`hiss`, the `jitter` branch), so the footstep, the most frequent sound, is never the same burst
  twice. Held by `sfx.test.ts` ("sounds that vary": 40 steps, more than 30 different filters and offsets, all within the spread; a
  page's voice exact unless marked; the front page never asked). Not the encore's tune, the stings, nor the notes that mean one thing. No alternate samples
  and no timing jitter: a 3, not a 4.
- **A2.2-3 (energy a phone plays): better.** The low sounds have a quiet click of noise from 3.2 kHz over their start (`click`,
  `sfx.ts:212`; the page's `CLICK`, `feel.ts:105`; partials two octaves up on the glug and the serpent's rise). Their share above 250 Hz,
  before and after: `o78/sounds.md`.
- **What keeps it from 4**: no ambient bed (A2.4: 0), no voice for him (A2.5), the touch controls silent (A2.6), and A2.2-2 (a person has
  listened on a phone) still unmet.

## A3 Mix and audio implementation: 1.5 to 2.5

- **The first tap and the silent switch (anchor 1's first clause): handled.** The synth starts on `pointerup`, `touchend`, `click`,
  `keydown` and `pointerdown` (`UNLOCK_EVENTS`, `sfx.ts:64`), resuming a suspended context and starting a sample of silence in each
  (`wake`, `sfx.ts:113`); where sound is on, `navigator.audioSession.type = "playback"` (`playback`, `sfx.ts:357`), so an iPhone's
  ring switch does not mute it. Held by `sfx.test.ts` ("the audio starts on a person's first event": each event resumes a suspended
  stand-in context; the audio session set where sound is on, not on the front page until chosen). Unchecked on a phone.
- **A limiter (A3, anchor 3's "no limiter"): there**, on every page (`LIMIT`, `sfx.ts:72`; modelled by Chromium's kernel in
  `tools/hear/audio.ts`, `compress`).
- **Loudness (A3.2)**: a minute of play from -48 to -52 LUFS to the figures in `o78/sounds.md`, on the synth's one channel (+3.0 as a
  phone plays it on two). The 5's -18 to -16 is not reached: the rest of the gap is the silence between events, which only a bed
  fills (round B).
- **What keeps it at 2.5**: no voice cap or stealing, no ducking, no separate volumes (one mute), loudness still 8 to 10 LU under the
  handheld range, and nobody has heard it on a phone in a noisy place.

## X1.8 Hearing safety: 1 to 3

The rubric's line "one master gain and no limiter is a 1" no longer holds: every page's master goes through the limiter, and the worst
cases found in the sloppy runs (each level's loudest moment, and the encore's tune with its loudest effects over it) stay under -1 dBFS
after it (`tools/hear.ts --check`, `hear.test.ts`'s last test, which fails on the planted fault `PLANT=loud`). Numbers in
`o78/sounds.md`. No master volume beyond the mute, and no check of sustained level in earbuds: a 3.

## P1 Controls and input: 2.5, unchanged

What the order did for the hand is P2's (buffering) and I2's (pause). The pause has no touch control: the touch bar has no room
(`render/barmodel.ts`: 30.8 px left in the row at 360 x 640 upright, 16.8 at 667 x 375 with a notch, where a tool takes 56 and a gap).
On a phone it pauses by leaving the page.

## P2 Responsiveness and latency: 3 to 3.5

- **Other actions buffered (anchor 3's "other actions are not buffered"): the dash.** Kept as long as the body keeps a jump, 6 steps
  classic and 8 snappy (`KEEP`, `apps/viking/src/game/play.ts:45`; `wanted`, `play.ts:669`). **Cancels defined**: a jump pressed in a dash
  is made the step it ends (`p.jumpKept`, `play.ts:697`), and in its last 3 steps on the ground or with a jump in the air it ends the dash
  (`DASH_CANCEL`, `play.ts:46`; `standing`, `play.ts:56`). Held by `rules.test.ts` ("presses kept", both bodies). **Presses kept through
  held moments**: during the hold the loop does not end the step, so a press waits for the next (`main.ts:1794`).
- The shield needs nothing kept: it is held, and a held press carries through the air and a dash to the landing (the test holds it).
- **What keeps it from 4**: no written cancel table with every lock in steps, nothing measured on a phone (touch to light), arcs at 90
  and 120 Hz unverified on devices.

## P5 Feedback and juice: 2.5 to 3

- **A true hit-stop, scaled by event (anchor 3's "the freeze is picture-only or missing on common hits"): there.** A stomp stops the
  game 3 steps, a hit 4 (`HOLDS`, `feel.ts:86`): the page's loop gives the game no step (`stopped`, `main.ts:1794`, `1811`), the picture
  is the held step's, presses wait. Kept with reduced motion. Off while the encore's band plays (its beat is the level's clock).
  Held by `feel.test.ts` (a hit asks for 4, a stomp 3, both the longer; the rules the same step for step).
- **What keeps it from 4**: shakes are still small fixed offsets, his body does not squash, no touch channel (vibration), and nobody
  has called the hits heavy with sound on.

## P6 Camera and framing: 2.5 to 3

- **"The view moves on every jump" (anchor 3): no longer.** The viking page's camera holds the height he left the ground from while he
  is within a window a third of the view tall (`steady`, `WINDOW`, `packages/pixelkit/src/camera.ts:69`, `:76`; `main.ts:1396`; the
  frame test's walk, `game/framewalk.ts`). A plain jump on flat ground at 390 x 844: the camera's travel 39.2 px up and 39.1 down
  before, 0 and 0 after; at 844 x 390 39.1 / 39.1 before, 5.4 / 5.4 after (the pad's room looking ahead of a falling man). Along
  Langkaia's route (classic, 3,600 steps) upright 1,134 up / 1,102 down before, 469 / 437 after (`o78/after.md`). `frame.test.ts` green.
- **What keeps it from 4**: the lead does not grow with speed, turns are as before, nothing frames a boss or a set piece.

## I2 Menus, screens and flow: 2.5 to 3

- **A pause (anchor 3's "there is no pause, nothing pauses when the page is covered"): there**, by Escape or P (resuming with the same
  key, also with the card's button focused) and automatically when the page is hidden or loses focus (`pause`, `main.ts:999`;
  `visibilitychange`, `main.ts:1024`). The loop gives no step, the sound is held, the music stops; the card says Paused, with Resume and
  To the map, in both languages; a tap on the card resumes, exactly where it was. Levels only. The frame test holds the card's buttons
  at its sizes.
- **An honest message for a failure**: a step or a draw that throws puts up a card to restart the level (`showBroken`, `main.ts:1030`).
- **What keeps it from 4**: no touch button for the pause, the map and the mound do not pause, a restart has no guard.

## T1 Performance, frame pacing and loading: 2.5, unchanged

`?debug` on a running page shows the 95th percentile and the worst frame time over ten seconds and the steps a frame gave the game
(`frameTimes`, `apps/viking/src/debug.ts:687`), so a person can read it on a phone in the heaviest level. It is a readout, not a number
from a phone, and nothing fails on a regression: the score moves when Lars has read it.

## T4 Robustness, bugs and QA: 3 to 3.5

- **"One runtime error stops the loop silently" (anchor 3): no longer.** The kit's loop catches an error in a step or a draw, writes
  it to the console once, tells the page and goes on (`GUARD`, `createLoop`, `packages/pixelkit/src/scene.ts:417`, `:433`); held by
  `loop.test.ts` (a step and a draw that throw once: ten frames, ten steps, ten draws, each error written once and handed to the
  page). The viking page stops the game and offers the level again or the map in both languages.
- **What keeps it from 4**: errors outside the loop (an event handler, a promise) are not caught; nothing is checked on a real phone;
  no report path.
