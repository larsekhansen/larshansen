# Order 93, before: how the game sounded after order 92

Measured on the branch's start (origin/main f337790, order 92 merged), 14 December 2026, before any change to the game. Nobody has
heard the game: the Pi plays nothing. The numbers come from `tools/hear.ts` (the real code in a pretended Web Audio, the limiter
modelled), order 93's tool on order 92's game: the game's files as on origin/main, the tool's as in this branch (it measures more and
counts the same). Archive: `~/.cache/claude-scratch-larshansen/o93/before/`; the logs and json lines in `o93/hear/before/`.

The runs (order 80's way): `--runs` at seeds 201 to 210, the sloppy player at ±2 and ±4 steps, every level and the encore (340
runs: 307 clear, 29 leave their route, one gives up, one loses its lives, two run out of time; each is measured for as long as it
plays, up to the minute). *Corrected after: this said "each clears".* A minute is a run's first 60 s, its sounds replayed through the synth with the score as the page plays it (the
piece, the bed, the places, by the run's own positions). Every number is a median over a level's 20 runs, with the most where said.

## What is measured, and how

- **LUFS one channel**: BS.1770 integrated loudness of the minute as rendered (one channel; the game is mono but for the places'
  pans). **As a phone plays it**: the same plus 3 LU, both speakers playing it (the handheld target is -18 to -16 LUFS so read). **Its
  speaker**: the same over 250 Hz only (what a phone's speaker plays at all).
- **True peak**: after the limiter, 4 times oversampled.
- **The limiter**: its own gain over the minute: the most it took, and how much of the time it took 1 dB or more (the median run, and
  the most of any run).
- **The music's swing**: the bus as heard (after the duck), its 3 s loudness every 100 ms, the 95th percentile less the 10th, LU:
  how far the music's level moves in a minute. As written: the bus before the duck. A duck that pumps widens it.
- **Dips of 3 dB a minute**: the duck's own gain under -3 dB, counted as dips (order 80's rule: more than 12 a minute pumps).
- **Most sources**: oscillators and noises sounding at once, the effects' and the bus's.
- **Margins** (`--margins`, order 80's way): a sound laid every second for 60 s over a scene's music (piece, bed, the boss's layer
  where said), the sound's loudest 50 ms against the music's same 50 ms (the music with the sound in, less the sound alone), K-weighted:
  LU at the median and the lowest tenth. New in order 93: the same as a phone's speaker plays both (over 250 Hz), and the most the sound
  stands over the music in one third-octave band (where a sound is heard through music: masking is by band), and how far the music dips
  under it.

## A minute of play, every level

| Level | LUFS one channel | as a phone plays it | its speaker (over 250 Hz) | true peak dBFS | limiter: most dB, % of the time 1 dB or more (most run) | swing as heard, median (most) | swing as written | dips of 3 dB a minute | most sources |
|---|---|---|---|---|---|---|---|---|---|
| langkaia | -23.9 | -20.9 | -21.9 | -2.1 | 1.5, 0.04 % | 6.5 (6.7) | 6.2 | 5 | 19 |
| akershus | -23.5 | -20.5 | -22.3 | -1.9 | 5.1, 0.65 % | 6.1 (6.6) | 6.2 | 14 | 20 |
| radhuset | -23.5 | -20.5 | -21.6 | -1.8 | 4.0, 0.11 % | 6.4 (6.5) | 6.2 | 13 | 20 |
| slottet | -24.0 | -21.0 | -22.1 | -1.8 | 4.2, 0.14 % | 6.3 (6.5) | 6.4 | 3 | 20 |
| holmenkollen | -23.4 | -20.4 | -21.6 | -2.0 | 2.1, 0.07 % | 6.5 (6.9) | 6.3 | 5 | 19 |
| akerselva | -23.4 | -20.4 | -21.6 | -1.8 | 3.6, 0.17 % | 6.1 (6.2) | 6.0 | 2 | 21 |
| nordmarka | -24.0 | -21.0 | -22.4 | -1.9 | 2.8, 0.14 % | 6.7 (7.3) | 7.0 | 8 | 22 |
| stortinget | -24.3 | -21.3 | -22.3 | -2.3 | 1.0, 0.00 % | 6.6 (6.9) | 6.7 | 6 | 20 |
| ekeberg | -24.1 | -21.1 | -22.3 | -2.3 | 1.2, 0.02 % | 6.8 (7.0) | 6.8 | 6 | 19 |
| nabolaget | -24.2 | -21.2 | -22.3 | -2.0 | 2.5, 0.10 % | 6.5 (6.9) | 6.6 | 5 | 21 |
| bygdoy | -24.1 | -21.1 | -23.6 | -2.2 | 0.9, 0.00 % | 4.0 (4.2) | 4.0 | 4 | 19 |
| vigelandsparken | -24.6 | -21.6 | -24.1 | -2.3 | 1.2, 0.01 % | 4.3 (4.8) | 4.2 | 17 | 28 |
| korketrekkeren | -24.5 | -21.5 | -23.7 | -2.0 | 0.7, 0.00 % | 3.9 (4.0) | 3.8 | 6 | 21 |
| ostensjovannet | -24.4 | -21.4 | -23.8 | -2.2 | 0.7, 0.00 % | 4.0 (4.5) | 4.2 | 7 | 18 |
| bjorvika | -24.1 | -21.1 | -23.6 | -2.4 | 0.7, 0.00 % | 4.1 (4.3) | 4.0 | 2 | 21 |
| gamlebyen | -24.6 | -21.6 | -24.0 | -2.3 | 1.0, 0.00 % | 3.9 (4.3) | 3.7 | 14 | 18 |
| encore | -24.0 | -21.0 | -25.1 | -2.0 | 4.1, 0.29 % | 3.8 (7.3) | 3.8 | 0 | 20 |
| kart | -23.8 | -20.8 | -21.2 | -10.7 | 0.0, 0.00 % | 3.0 (3.0) | 3.0 | 0 | 13 |
| nordmarka (its fight) | -23.5 | -20.5 | -22.8 | -1.8 | 3.9, 0.39 % | 5.0 (7.5) | 4.3 | 22 | 24 |
| nabolaget (its fight) | -23.5 | -20.5 | -21.9 | -2.1 | 2.2, 0.24 % | 7.4 (8.1) | 6.5 | 19 | 24 |
| gamlebyen (its fight) | -23.6 | -20.6 | -24.0 | -2.0 | 2.0, 0.06 % | 3.9 (5.0) | 3.7 | 16 | 25 |

The line map has no runs: its theme alone (`kart`). The fights: the minute from 6 s before the boss wakes (runs that never wake it
left out: Nabolaget 15 of 20).

- **Loudness**: as a phone plays it -20.4 to -21.6 LUFS in the levels, -20.8 on the map, -21.0 in the encore: 1.5 to 3.6 LU under
  the handheld -18. Line 2's six levels are the quietest (-21.1 to -21.6), its piece sparser.
- **The limiter** takes 1 dB or more at most 0.65 % of a minute (Akershus, its cannons: low sounds, 91 % of their energy under 250 Hz,
  order 78), and at most 5.1 dB. Elsewhere under 0.2 %.
- **The swing**: 6.0 to 6.8 LU in line 1's levels, 3.9 to 4.3 in line 2's, 3.0 on the map; the duck adds at most 0.5 LU to the
  music as written.
- **Most sources**: 18 to 22 in the levels, 28 in Vigelandsparken, 24 and 25 in the fights: over the cap of 24, which refuses a
  bus note at its start but cannot stop an effect that comes after.

## The effects over the music

| Sound | over | LU, median | LU, lowest tenth | as a phone's speaker plays both, median | the same, lowest tenth | own band dB, median | own band, lowest tenth | the music ducked, LU |
|---|---|---|---|---|---|---|---|---|
| kit coin 0 | langkaia | 2.3 | 0.7 | 2.7 | 1.0 | 17.1 | 8.0 | 1.9 |
| kit coin 0 | akershus | 2.3 | 0.7 | 2.7 | 1.0 | 17.1 | 8.0 | 1.9 |
| kit coin 0 | radhuset | 2.3 | 0.7 | 2.7 | 1.0 | 17.1 | 8.0 | 1.9 |
| kit coin 0 | slottet | 2.5 | 0.7 | 2.9 | 0.9 | 19.0 | 8.1 | 1.9 |
| kit coin 0 | holmenkollen | 2.5 | 0.6 | 2.8 | 0.9 | 19.5 | 8.5 | 1.9 |
| kit coin 0 | akerselva | 2.3 | 0.6 | 2.6 | 0.9 | 18.7 | 8.8 | 1.9 |
| kit coin 0 | nordmarka | 2.5 | 0.9 | 2.8 | 1.1 | 19.1 | 8.6 | 1.9 |
| kit coin 0 | nordmarka, its boss's layer in | 2.3 | -0.1 | 2.8 | 1.0 | 17.4 | 9.1 | 1.9 |
| kit coin 0 | stortinget | 2.5 | 0.8 | 2.9 | 1.1 | 19.3 | 8.8 | 1.9 |
| kit coin 0 | ekeberg | 2.6 | 0.8 | 3.0 | 1.1 | 19.6 | 8.7 | 1.9 |
| kit coin 0 | nabolaget | 2.5 | 0.6 | 2.8 | 0.9 | 19.5 | 8.5 | 1.9 |
| kit coin 0 | nabolaget, its boss's layer in | 2.4 | 0.4 | 2.8 | 0.8 | 18.9 | 8.5 | 1.9 |
| kit coin 0 | bygdoy | 3.8 | -1.3 | 6.0 | 2.5 | 17.8 | 12.9 | 1.9 |
| kit coin 0 | vigelandsparken | 3.9 | -1.3 | 7.0 | 2.9 | 18.9 | 15.9 | 1.9 |
| kit coin 0 | korketrekkeren | 3.8 | -1.0 | 6.2 | 2.8 | 19.3 | 16.1 | 1.9 |
| kit coin 0 | ostensjovannet | 3.9 | -1.3 | 7.1 | 2.9 | 18.9 | 14.6 | 1.9 |
| kit coin 0 | bjorvika | 3.8 | -1.3 | 6.0 | 2.5 | 17.8 | 12.9 | 1.9 |
| kit coin 0 | gamlebyen | 4.0 | -0.9 | 6.5 | 2.5 | 18.1 | 15.3 | 1.9 |
| kit coin 0 | gamlebyen, its boss's layer in | 1.5 | -3.4 | 5.2 | 2.0 | 16.4 | 13.3 | 1.9 |
| kit coin 0 | encore | 20.7 | 16.7 | 22.5 | 17.9 | 28.4 | 24.2 | 1.9 |
| kit coin 0 | kart | 2.2 | 0.1 | 2.5 | 0.3 | 18.8 | 6.6 | 1.9 |
| page growl | nordmarka, the troll's fight | 8.2 | 6.2 | 3.7 | 2.2 | 12.1 | 9.1 | 6.0 |
| page rev | nabolaget, the plough's fight | 6.9 | 4.7 | 3.0 | 0.8 | 22.2 | 17.5 | 5.2 |
| page rear | gamlebyen, the serpent's fight | 10.1 | 4.8 | 7.8 | 4.9 | 18.0 | 11.2 | 6.0 |
| page hiss | gamlebyen, the serpent's fight (order 80's case) | 4.4 | 0.2 | 8.2 | 5.3 | 30.2 | 26.3 | 5.0 |
| page hiss | ostensjovannet, where the swans hiss | 6.9 | 2.0 | 10.2 | 6.4 | 43.4 | 34.8 | 5.0 |
| page stomp | langkaia | 4.4 | 2.9 | 3.2 | 1.7 | 15.0 | 13.4 | 5.0 |
| page stomp | bygdoy | 5.6 | 1.0 | 6.5 | 3.4 | 14.9 | 9.4 | 5.0 |

- **The coin** (the kit's, its first note, C5): 2.3 to 4.0 LU over the music at the median, -1.3 to 0.9 at the lowest tenth; -3.4
  in the serpent's fight. In its own band 16 to 20 dB over the music at the median.
- **The hiss** (the page's `hiss`, the swan's warning, `[["n", 5200, 2400, 0.3, 0.1]]`): over the serpent's fight (order 80's case:
  the hiss never sounds there; issue #231's "serpent's hiss") 0.2 LU at the lowest tenth; where the swans are (Østensjøvannet) 2.0.
  In its own band 26 to 43 dB over: heard by band, not by loudness.
- **The bosses' voices** over their fights: the troll's growl 6.2 LU at the lowest tenth, the plough's rev 4.7, the serpent's rear
  4.8.
- **The stomp** (the page's): 2.9 at the lowest tenth over Langkaia, 1.0 over Bygdøy.

## The worst cases (`--check`)

None at -1 dBFS or over: the loudest the encore's tune with its loudest effects over it, 0.8332 (-1.6 dBFS); the levels from
Ekeberg's 0.7699 (-2.3) to Akerselva's 0.8187 (-1.7).

## The front page and the maze

`hear.ts --front`: 81 WAVs, their md5s in `o93/hear/before/front-md5.txt` (to be the same after).

## The voices, the places, the mound and a beaten boss (from the code)

- **The cap** (`VOICES_CAP` in the kit, order 80): a bus note plays only the parts that fit under 18 sources at its start; past it the
  note is refused. Effects are never refused, never stopped: what came over the cap stayed (28 at once in Vigelandsparken). To decide,
  every part of every bus note walked every source the bus had made.
- **Panners**: `layer.play` with a pan made a StereoPannerNode for that call and never let it go; a layer's gain was never
  disconnected when it ended. Over twenty minutes at Akerselva (four falls, into the mound and out each minute): a panner per call (312)
  and 60 layers, all still connected.
- **Places** heard by how far across only (his height ignored: Rådhuset's sparrows as loud from a tower's top as from under them);
  a place's first call 30 % to 130 % of its least wait after the level began, wherever he was (a level crossed fast could pass a place
  unheard).
- **Back from the mound**: the piece went on from its place (order 80), but a note begun before that place was not heard until its
  next attack, and the bed began again from its first event.
- **A beaten boss**: its layer's fall on the first beat not yet scheduled, 0.05 s to half a second and a beat after the blow (`AHEAD`
  0.5 s; up to 1.1 s at line 2's 96).
- **Music and effects**: one switch for all (the bar's, M, the pause card's), no way to keep the effects without the music (G73).

## Sizes

The first script: 59,376 bytes gzipped (order 92's); this order's line 59,600.
