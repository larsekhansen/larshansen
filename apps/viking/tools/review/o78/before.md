# Order 78: how it sounds and feels before

Looked at on `heard-and-felt` before any change (the code of origin/main `31af6c6`). Sound by `tools/hear.ts` (arithmetic of what
the code asks of Web Audio: nobody has heard it); the camera by a scratch measure of the page's own camera code; the rest by reading
the code, each with its place.

## The sound

**What the audio waits for.** The kit's synth starts on the first `keydown` or `pointerdown` and nothing else
(`packages/pixelkit/src/sfx.ts:83`), and each of those resumes a suspended context. On the viking page the synth comes with the feel's
file (`apps/viking/src/main.ts:764`, order 33). On an iPhone a touch's `pointerdown` is not an event Safari lets start audio (it counts
`touchend`, `click` and keys): the context made there waits suspended, and every later tap's `pointerdown` asks again and is refused.
So the first tap is silent, and whether any sound comes depends on a key. Nothing tells the iPhone the page is playback, so with the
ring/silent switch on silent the game is silent whatever is done (G70, G72). The front page is silent until the visitor turns sound on
(`mutedUntilChosen`); the games start with it on.

**How loud.** Every sound goes through one master gain of 0.14 straight to the speaker (`sfx.ts:76`): no limiter. Order 70's table,
written again on `31af6c6` (`~/.cache/claude-scratch-larshansen/o78/hear/sounds-before.md`, the 340 sloppy runs of origin/main):
68 sounds and 12 states of the tune, the loudest moment of every level -21.2 to -26.9 dBFS, and the encore's tune with its loudest
effects over it -19.6 dBFS, in bar 8. Nothing clips: the loudest of all is 19.6 dB under clipping.

A minute of play (`bun tools/hear.ts --minute`, new in this order: ITU-R BS.1770-4's integrated loudness of each run's first 60
seconds, the synth's one channel counted once; a browser plays it on both speakers, which reads 3.0 dB more):

| Level | Runs | Integrated (median, range) | Momentary at most | Peak at most |
|---|---|---|---|---|
| Langkaia | 20 | -52.5 LUFS (-55.4 to -52.2) | -45.4 LUFS | -25.1 dBFS |
| Nordmarka | 20 | -52.0 LUFS (-52.7 to -51.2) | -42.0 LUFS | -23.5 dBFS |
| The encore (with the band) | 20 | -48.0 LUFS (-48.2 to -47.9) | -40.8 LUFS | -22.1 dBFS |

A handheld game's mix is near -16 LUFS. The page is 32 to 36 LU under it: on a phone at a normal volume, it is barely there.

**For a phone's speaker.** Order 70's table marks 17 sounds with most of their energy under 250 Hz (where a phone's speaker gives
almost nothing): the kit's door (-22.0 dB left above 250 Hz), gate (-21.3), cannon (-10.9), stone (-10.6), curse (-3.7); the page's
thud (-20.7), arrive (-15.9), glug (-10.8), rear (-10.8), boss hit (-8.9), wake (-8.5), growl (-7.9), life lost (-6.6), rev and
headliner (-6.2), crumble (-5.2), stab (-5.0); and the encore's tune. A footstep (a noise burst from 700 Hz down) and a landing (from
500 Hz) are not marked but are dull: little over 1 kHz.

**Variation.** None: every sound is the same each time, but for the noise buffer (filled by `Math.random` once a visit, and every
noise burst starts at its first sample, so a footstep is the same burst every time within a visit).

## The hold

`HOLD = 4` steps (`apps/viking/src/render/feel.ts:81`), and it is a hold of the picture only: `hold()` (`feel.ts:536`) asks `render()`
not to draw (`main.ts:1496`), while the game goes on stepping under it. It is asked on a hurt that is not a fall (`feel.ts:811`), a
troll's hit (`feel.ts:908`) and a boss's (`feel.ts:922`); never on a stomp, which has a jolt of two pixels (`feel.ts:785`); and not at
all with reduced motion. ADR 0040 chose it so ("not chosen: a hit-stop of the rules"), so the rules and the run files were not touched.

## The camera over a jump

Measured by the page's camera code (`camera()` in `main.ts`: the kit's `follow` then the pad's room, ADR 0043) on a plain jump on flat
ground at Langkaia's start, and over a level's first minute by the classic and snappy reference routes; art pixels of the camera's
vertical travel (`~/.cache/claude-scratch-larshansen/o78/work/cam-before.txt`):

| What | Body | 390 x 844 up / down | 844 x 390 up / down |
|---|---|---|---|
| A plain jump (he rises 45.6 / 45.0 px) | classic | 39.2 / 39.1 | 39.1 / 39.1 |
| | snappy | 36.3 / 36.2 | 36.2 / 36.2 |
| Langkaia, first 3600 steps | classic | 1134 / 1102 | 1166 / 1134 |
| | snappy (3053 steps) | 1204 / 1133 | 1204 / 1146 |
| Akershus (to its end) | classic | 1382 / 1137 | 2294 / 1830 |
| | snappy | 1539 / 1295 | 2428 / 1964 |
| Holmenkollen (to its end) | classic | 1114 / 1339 | 922 / 1099 |
| | snappy | 1045 / 1269 | 864 / 1040 |

The camera follows him up on every jump and back down on every landing: 86 % of a plain jump's rise is travelled twice.

## Presses that are dropped

- **A dash** (`apps/viking/src/game/play.ts:636`) is taken only on the step it can happen: pressed during the rest after a dash (24
  steps), while the air's dash is spent, while sitting, or in the step the shield takes, it is gone.
- **A jump during a dash** is dropped: a dash steps by `dashStep`, not `stepBody` (`play.ts:645`), so the body's buffer never sees the
  press; when the dash ends he falls, and the press is long gone (the buffer is 6 steps classic, 8 snappy; a dash 10 and 8).
- **The shield** is a held stance (`shield.ts`): it rises on the first step he is on the ground with it held (`shield.ts:57` takes the
  dash and the jump from that step). A held press already carries through the air and a dash to the landing. A tap released before
  then is not kept: there is nothing held to raise.

## When a step or a draw throws

The kit's loop (`packages/pixelkit/src/scene.ts:423`, `createLoop`) asks for the next frame after the step and the draw; an error in
either skips that, so the loop stops: the picture freezes, the sound stops, the keys do nothing, and nothing says so. Under `?debug`
the error is written on the help line (`apps/viking/src/debug.ts:67`); without it, a person sees a frozen game (G83).
