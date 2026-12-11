# Order 79: the score measured

Every number here is from `apps/viking/tools/hear.ts`: the real code (the kit's synth with the viking page's options, its music bus,
the page's own player `game/score/heard.ts` on a clock stepped a sixtieth at a time) in a pretended Web Audio, rendered at 44.1 kHz with
Chromium's limiter modelled (ADR 0061), loudness by ITU-R BS.1770-4 on one channel. A phone plays it on two speakers: add 3.0 LU for
"as a phone plays it". Nobody has heard any of it. The files: `~/.cache/claude-scratch-larshansen/o79/wav/` (`score/` has the theme,
line 1's piece and each bed twice round, and line 1's piece over each bed for a minute; `minute-<level>.wav` the median run of each
level below with everything).

To make them again, from `apps/viking`: `bun tools/hear.ts --score <dir> [--align]`, `bun tools/hear.ts --minute <runs>
levels=langkaia,nordmarka,nabolaget,encore,kart [wav=<dir>]` (the runs: `bun tools/hear.ts --runs <dir>`), `bun tools/hear.ts --check`.

## The pieces and the beds alone

| What | Seconds | Integrated | Momentary at most | Peak | Sources at once |
|---|---|---|---|---|---|
| The theme (the map's), twice round | 133.3 | -28.1 LUFS | -25.8 | -14.7 dBFS | 13 |
| Line 1's piece, twice round | 153.6 | -28.7 | -26.6 | -13.5 | 12 |
| Bed: harbour, two cycles | 58.0 | -34.8 | -29.6 | -16.8 | 4 |
| Bed: street | 62.0 | -36.4 | -30.5 | -18.1 | 4 |
| Bed: tunnel | 66.0 | -39.0 | -34.9 | -22.1 | 3 |
| Bed: snow | 68.0 | -37.1 | -30.4 | -19.2 | 5 |
| Bed: forest | 74.0 | -41.2 | -33.0 | -22.5 | 4 |
| Bed: river | 46.0 | -35.3 | -33.5 | -21.5 | 4 |
| Bed: park | 72.0 | -41.4 | -38.0 | -25.1 | 5 |
| Bed: lake | 64.0 | -41.6 | -37.4 | -22.5 | 4 |
| Line 1's piece over the harbour, a minute | 60 | -28.0 | -25.3 | -12.3 | 15 |
| over the street | 60 | -28.3 | -25.5 | -11.6 | 15 |
| over the tunnel | 60 | -28.6 | -26.3 | -12.8 | 15 |
| over the snow | 60 | -28.4 | -25.4 | -12.9 | 15 |
| over the forest | 60 | -28.7 | -26.0 | -12.9 | 14 |
| over the river | 60 | -28.1 | -26.1 | -12.8 | 15 |
| over the park | 60 | -28.8 | -26.4 | -13.1 | 15 |
| over the lake | 60 | -28.8 | -26.4 | -13.4 | 15 |

The order of loudness holds: every bed 6 to 13 LU under the music, and the music under the effects while they sound (below). The
pieces are at `MUSIC` (`heard.ts`, 4 dB under the pieces as written).

**The seams**: no note of either piece and no event of any bed sounds past its loop's end (`score.test.ts`, "every loop"); the
twice-round files are there to hear it. **Voices at once**: the most sources (oscillators and buffers) sounding together, a phone's
audio thread's work: the theme 13, line 1's piece 12, with a bed 15; a minute of play with everything 18 to 19 at its busiest (below).

## The effects over the music

A stomp (`page stomp`) and a coin (`kit coin 0`) alone, against line 1's piece over the harbour (Langkaia's), wherever in a minute of it
they fall (every 50 ms tried):

| | Stomp | Coin |
|---|---|---|
| Peak | -12.6 dBFS | -8.2 dBFS |
| Over the music's peak in the same 150 ms: at the median | 4.9 dB | 9.2 dB |
| at the music's loudest tenth | 2.2 | 6.5 |
| at its very loudest | -0.3 | 4.0 |
| Loudest 50 ms (K-weighted) | -24.6 LUFS | -23.6 LUFS |
| Over the music's 50 ms blocks: at the median | 3.1 LU | 4.2 LU |
| at the music's loudest tenth | 1.4 | 2.4 |

The game's sounds are short and quiet for their peaks: a stomp reads -34 LUFS over 400 ms, so a comparison by momentary loudness would
put it 6 LU under music it is plainly heard over. The fair one is while it sounds (50 ms, `shortLoudness` in `hear/measure.ts`).

## Two aims, one number

The order asked for a minute of play at about -18 to -16 LUFS as a phone plays it, and for the effects clearly over the music. Both
turn on the music's level, and with the effects where ADR 0061 put them they pull opposite ways:

| The music's level (`MUSIC`) | Line 1's piece alone | A minute of Langkaia (as a phone plays it) | Stomp over the music (50 ms, median) | Coin |
|---|---|---|---|---|
| As written (0 dB) | -24.7 LUFS | -23.7 (-20.7) | -0.5 LU | 0.6 LU |
| **4 dB under (chosen)** | -28.7 | -26.3 (-23.3) | 3.1 | 4.2 |
| About 3 dB over, for -18 as a phone plays it (estimated) | about -21.7 | about -21 (-18) | about -3.5 | about -2.5 |

I chose the effects over the music (the order's rule of loudness, A3.1-1's must) and left the minute short of the handheld range. Both
can be had only by making the effects louder, which the limiter's worst case does not allow at ADR 0061's level (the page 4 dB louder
leaves the encore's worst case at -1.1 dBFS without any music: `HEAR_LEVEL=28`), or by ducking the music under the louder effects: a
decision for a later order, not taken here. One number to move: `MUSIC` in `heard.ts`.

## A minute of play

`bun tools/hear.ts --minute <o78 runs>`: the order 78 sloppy runs (20 a level, the first 60 s of each), now with the level's music and
bed under them as the page plays them (the music at its full level throughout: no dips for a lost life, no cards; the loud case).

| Level | Before (order 78) | After | As a phone plays it | Momentary at most | Peak at most | Sources at once |
|---|---|---|---|---|---|---|
| Langkaia (harbour) | -28.5 LUFS | -26.3 (-26.8 to -26.1) | -23.3 | -20.2 | -2.1 dBFS | 18 |
| Nordmarka (forest; the troll) | -28.1 | -27.0 (-27.2 to -26.7) | -24.0 | -18.4 | -1.9 | 18 |
| Gamle Oslo (`nabolaget`, snow; the plough) | -29.2 | -26.6 (-26.9 to -26.1) | -23.6 | -19.7 | -2.0 | 19 |
| The encore (its tune over the lake) | -24.0 | -24.0 (-24.2 to -23.8) | -21.0 | -18.5 | -2.0 | 19 |
| The line map (the theme alone) | his steps only | -27.8 | -24.8 | -25.8 | -14.7 | 13 |

Two to three LU louder in the levels, the map no longer silent; the encore unchanged (its lake is 17 LU under its tune). Still 5 to 6
LU under the handheld -18 (above).

## The worst cases, with the music and the bed under them

`bun tools/hear.ts --check` (seeds 1 to 4). Each level's worst window from the sloppy runs (`hear/worst.json`) is laid so its loudest
moment falls on its score's loudest (where line 1's piece over the level's bed peaks before the limiter: `score` in `worst.json`,
written by `--score --align`); the encore's tune with its loudest effects over the lake. Before: the same check without the score.

| Case | Before | After |
|---|---|---|
| Akerselva (river) | 0.8222 (-1.7 dBFS) | 0.8162 (-1.8) |
| Akershus (harbour) | 0.7921 (-2.0) | 0.8002 (-1.9) |
| Bjørvika (harbour) | 0.7836 (-2.1) | 0.7817 (-2.1) |
| Bygdøy (harbour) | 0.7106 (-3.0) | 0.7625 (-2.4) |
| Ekeberg (park) | 0.7703 (-2.3) | 0.7820 (-2.1) |
| The encore's level window (lake) | 0.8084 (-1.8) | 0.8095 (-1.8) |
| Gamlebyen (street) | 0.7718 (-2.2) | 0.7881 (-2.1) |
| Holmenkollen (snow) | 0.7814 (-2.1) | 0.7771 (-2.2) |
| Korketrekkeren (snow) | 0.7890 (-2.1) | 0.7911 (-2.0) |
| Langkaia (harbour) | 0.7852 (-2.1) | 0.7795 (-2.2) |
| Gamle Oslo (snow) | 0.7963 (-2.0) | 0.8072 (-1.9) |
| Nordmarka (forest) | 0.7898 (-2.0) | 0.7906 (-2.0) |
| Østensjøvannet (lake) | 0.7836 (-2.1) | 0.7800 (-2.2) |
| Rådhuset (harbour) | 0.8005 (-1.9) | 0.8123 (-1.8) |
| Slottet (street) | 0.7887 (-2.1) | 0.7937 (-2.0) |
| Stortinget (tunnel) | 0.7654 (-2.3) | 0.7994 (-1.9) |
| Vigelandsparken (park) | 0.7781 (-2.2) | 0.7784 (-2.2) |
| The encore's tune with its loudest effects | 0.8338 (-1.6) | 0.8332 (-1.6), over the lake |

None at -1 dBFS (0.891). Where a case is lower after, the music has the limiter working a little earlier; the highest is the encore's,
as before. The new references are `worst.json`'s `score` (each level's piece and bed's loudest moment) and `hear.test.ts`, which now
lays the music and the bed under every window and expects every level's in the file.
