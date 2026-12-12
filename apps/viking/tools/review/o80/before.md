# Order 80, before: how the game sounded after order 79

Measured on the branch's start (origin/main e3d645c, order 79 merged), 11 December 2026, before any change. Nobody has heard the game:
the Pi plays nothing. The numbers come from `tools/hear.ts` (the real code in a pretended Web Audio, ADR 0061's limiter modelled), the
same runs and the same method as order 79's `after.md`, so they are its numbers again.

## Where music played

| Scene | What played |
|---|---|
| The line map | the theme (`game/score/theme.ts`), no bed |
| Line 1's ten levels | line 1's piece over the level's bed |
| Line 2's six levels | line 1's piece too (ADR 0062: "until order 80"), over the level's bed |
| The three bosses | the piece as in any level: nothing marked the fight in the music |
| The encore | its glam tune through the bus, the lake under it |
| The maze | silence (ADR 0007) |
| A line complete (the tenth rune; Gamlebyen with all six of line 2) | the card's climbing notes, the music under them as after any rune |
| A place's own sounds | the bed alone: a floor of noise and its events (waves, wind); nothing tied to a thing he can see, nothing to one side |

## The mix

- The music 4 dB under its pieces as written (`MUSIC = 10 ** (-4 / 20)` in `heard.ts`), so the effects stood over it; no duck.
- A minute of play (`--minute`, order 78's sloppy runs, 20 a level, the first 60 s, BS.1770 on one channel; a phone's two speakers read
  3 LU higher):

| Level | Integrated (median, range) | As a phone plays it | Momentary at most | Peak at most | Sources at once, at most |
|---|---|---|---|---|---|
| Langkaia | -26.3 LUFS (-26.8 to -26.1) | -23.3 | -20.2 | -2.1 dBFS | 18 |
| Nordmarka | -27.0 (-27.2 to -26.7) | -24.0 | -18.4 | -1.9 | 18 |
| Gamle Oslo (`nabolaget`) | -26.6 (-26.9 to -26.1) | -23.6 | -19.7 | -2.0 | 19 |
| The encore | -24.0 (-24.2 to -23.8) | -21.0 | -18.5 | -2.0 | 19 |
| The line map | -27.8 | -24.8 | -25.8 | -14.7 | 13 |

- **The effects over the music** (order 79's way: a stomp's and a coin's loudest 50 ms, K-weighted, against line 1's piece over the
  harbour's 50 ms blocks, anywhere in a minute): a stomp 3.1 LU at the median, 1.4 at the music's loudest tenth; a coin 4.2 and 2.4.
  By order 80's way (`margins` in `hear.ts`: each placed every second of 30 s, against the music in the same 50 ms): a stomp 3.4 LU at
  the median and 2.3 at the lowest tenth; a coin 4.4 and 3.3.
- **The worst cases** (`--check`, seeds 1 to 4): the loudest the encore's tune with its loudest effects over it, 0.8332 (-1.6 dBFS); the
  levels from Bygdøy's 0.7625 (-2.4) to Akerselva's 0.8162 (-1.8). None at -1 dBFS.

## What order 79 found and left (the order's fixes)

- The kit's noise buffer is half a second long: a noise part longer than that went silent at 0.5 s (in a voice or on the bus).
- Line 1's bass (C2 to A2, 65 to 110 Hz) is under what a phone's speaker plays; on a phone the bass line was mostly not there.
- Under Game over the silent music went on being scheduled (its layer at zero), a note at a time.
- After the maze's mound the level's piece started again from its first bar.

## Sizes

The first script: 57,925 bytes gzipped (order 79's 57,835 and its hook); budget for this order 58,500.

## The aspect map (`docs/games/aspects/state.md`, after order 79's review)

A1 Music and score, A2 Sound effects, ambience and voice, A3 Mix and audio implementation, and W2.5 as the lead moved them after order
79 (`o79/aspects.md` has the evidence). The map is the lead's; this order does not move it.
