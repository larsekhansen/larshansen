# Order 78: the sound before and after

Measured by `tools/hear.ts` (arithmetic of what the code asks of Web Audio; nobody has heard it), on the same 340 sloppy runs before
and after: the run records are byte for byte the same on origin/main (`31af6c6`) and on the branch (`4319fb6`), so every difference
below is the synth's. Before: `~/.cache/claude-scratch-larshansen/o78/hear/sounds-before.md` (order 70's table written again on
`31af6c6`). After: `sounds-table.md` beside this file (the same table on the branch). Variation is off in every number (`--vary`
turns it on), so they are exact.

## What changed

1. **A limiter on every page** (`LIMIT` in `packages/pixelkit/src/sfx.ts`): the master gain goes into a `DynamicsCompressorNode`
   (threshold -6 dB, ratio 20, knee 0, attack 1 ms, release 150 ms) and then to the speaker. A browser's compressor adds a fixed
   makeup gain (Chromium's: 3.42 dB at these settings), so the master gain is divided by it: what is heard is the level asked for,
   and the limiting starts at -2.6 dBFS as heard. Under that it passes a sound unchanged but 6 ms later (its look-ahead): held by
   `tools/hear.test.ts` ("under its threshold a sound passes as it was, 6 ms later, times the gain every browser's compressor adds";
   "over it, a steady sound settles near where the curve puts it").
2. **The viking page 24 dB louder** (`SFX_OPTS.level` in `apps/viking/src/render/feel.ts`: 0.14 × 10^(24/20) = 2.219 as heard). The
   front page and the maze ask for nothing (`createSfx({ mutedUntilChosen: true })`, `createSfx()`): their level is the kit's 0.14 as
   before, their loudest sound (the kit's cannon, -25.8 dBFS) is 23 dB under where the limiter starts, so they are as loud as they
   were, sample for sample, 6 ms later.
3. **A click on the low sounds** (`bright` on the viking page): a short burst of noise from 3.2 kHz down to 1.4 kHz, 18 ms, under the
   start of the kit's step, land, door, gate, cannon and stone, and of the page's land, thud, arrive, wake and boss hit
   (`CLICK` in `feel.ts`); the glug gets two partials two octaves up, the serpent's rise one an octave and a half up.
4. **Variation** (`vary` on the viking page): the repeated sounds' pitch within ±3 % (tones) and ±5 % (noise filters), their noise
   from a random place in the half second. Not the tune, the stings, the fanfare, the pickups' notes or the bells, whose pitch says
   something. Off for every measure here.

## A minute of play

ITU-R BS.1770-4 integrated loudness of each run's first 60 seconds (`bun tools/hear.ts --minute <runs> levels=langkaia,nordmarka,encore`;
20 runs each: seeds 201 to 210 at ±2 and ±4 steps). The synth is one channel; a browser plays it on both speakers, which reads 3.0 LU
more (so -28.5 here is -25.5 LUFS as a stereo meter reads it).

| Level | Integrated before | After | Momentary at most, before / after | Peak at most, before / after |
|---|---|---|---|---|
| Langkaia | -52.5 LUFS (-55.4 to -52.2) | -28.5 LUFS (-31.2 to -28.2) | -45.4 / -21.3 LUFS | -25.1 / -2.2 dBFS |
| Nordmarka | -52.0 LUFS (-52.7 to -51.2) | -28.1 LUFS (-29.3 to -27.6) | -42.0 / -18.7 LUFS | -23.5 / -1.9 dBFS |
| The encore (with the band) | -48.0 LUFS (-48.2 to -47.9) | -24.0 LUFS (-24.2 to -23.8) | -40.8 / -18.4 LUFS | -22.1 / -2.0 dBFS |

**Toward -16, and why not to it.** The order asked for the viking page toward -16 LUFS. +24 dB is where I stopped: with the
limiter at -6 dB the worst moment is -1.6 dBFS (the encore's tune with its loudest effects); tried with the limiter at -4 dB, the same
moment went over clipping, because a sudden onset gets through in the limiter's 1 ms attack. More level means more of every loud
moment squashed, for sounds that are short. What is left (8 to 12 LU on one channel, 5 to 9 as a stereo meter reads) is not loudness
the sounds lack but silence: the momentary loudness of play reaches -18.4 LUFS (-15.4 as a stereo meter reads), while integrated over
a minute the quiet between sounds pulls it down. Only a bed of sound under play (a place's ambience, round B) fills that; making the
sounds louder would only push them into the limiter. The encore, with its band always playing, is the proof: -24.0 on one channel,
-21 as heard on two.

## The loudest moments (`--check`, the new references)

Each level's loudest moment in the runs was found again with the new synth (`bun tools/hear.ts --worst <runs>`, written to
`tools/hear/worst.json`), and `--check` renders each again from the real code on noise seeds 1 to 4:

| | Before (`31af6c6`, no limiter) | After |
|---|---|---|
| Each level's loudest moment | -21.2 to -26.9 dBFS | -1.7 (Akerselva) to -3.0 dBFS (Bygdøy) |
| The encore's tune with its loudest effects over it | -19.6 dBFS | -1.6 dBFS |
| At -1 dBFS or over | none | none |

`tools/hear.test.ts` holds it (its last test renders the worst cases and fails at -1 dBFS; with `PLANT=loud` it fails, as it
should). `src/game/tune.test.ts` holds as it was (10 pass): nothing in the tune changed.

## A phone's speaker

The share of each sound's energy over 2 kHz and how much is left above 250 Hz (where a phone's speaker plays), before and after the
clicks (variation off, at the page's level, so the whole is 24 dB louder in every row):

| Sound | Energy under 250 / 250 to 2k / over 2k Hz, %: before | After | Above 250 Hz, under the whole: before | After |
|---|---|---|---|---|
| kit step | 13 / 87 / 1 | 12 / 77 / 11 | (not low) | (not low) |
| kit land, page land | 30 / 69 / 0 | 29 / 63 / 9 | (not low) | (not low) |
| kit door | 99 / 1 / 0 | 99 / 1 / 0 | -22.0 dB | -21.5 dB |
| kit gate | 99 / 1 / 0 | 99 / 1 / 0 | -21.3 dB | -20.8 dB |
| kit cannon | 92 / 8 / 0 | 91 / 9 / 0 | -10.9 dB | -10.6 dB |
| kit stone | 91 / 9 / 0 | 91 / 9 / 0 | -10.6 dB | -10.5 dB |
| page thud | 99 / 1 / 0 | 99 / 1 / 0 | -20.7 dB | -19.7 dB |
| page arrive | 97 / 3 / 0 | 97 / 3 / 0 | -15.9 dB | -14.9 dB |
| page glug | 92 / 8 / 0 | 88 / 12 / 0 | -10.8 dB | -9.1 dB |
| page rear | 92 / 7 / 1 | 85 / 14 / 1 | -10.8 dB | -8.2 dB |
| page wake | 86 / 13 / 1 | 85 / 13 / 2 | -8.5 dB | -8.2 dB |
| page boss hit | 87 / 12 / 1 | 87 / 12 / 1 | -8.9 dB | -8.8 dB |

Read honestly: the clicks give the step and the landing a top they did not have (11 % and 9 % of their energy over 2 kHz, from 1 %
and 0 %), and give the low sounds an attack a phone can play, but by energy they are small (18 ms against a door's quarter second):
the door, gate and thud still keep 99 % of their energy under 250 Hz. What makes them heard on a phone is the level: what is left
above 250 Hz of a door is 24 dB louder than it was. Whether the click reads as the door's attack or as a tick on top is for an ear.
The sounds that are still more than 12 dB under their family's middle are the same four as before (the step, both landings, the
rattle; `sounds-table.md`, "More than 12 dB from the middle").

## Nothing new that a speaker would mind

No clicks at a voice's edge (none before, none after); the largest mean over DC is the kit gate's -52.7 dB (-76.7 before: the
same sound, 24 dB louder). The noise offset never runs past the half second of noise (`dur < 0.5` in `hiss`).
