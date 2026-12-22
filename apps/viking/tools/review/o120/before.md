# Order 120, item 0: measured first

Measured on origin/main (`48f2c46`, order 119 merged; `~/.cache/claude-scratch-larshansen/o120/main`) on 22 December 2026, before any
change. Nobody on the Pi can hear: every sound number is a render of the real code (`tools/hear.ts`, its pretended Web Audio). Logs and
tools: `~/.cache/claude-scratch-larshansen/o120/` (`work/`, `item0/`, `bin/`).

## 1. Time against loop

**The run files' lengths** (the 51 sloppy run files of order 119, seeds 201 to 260 at ±2 and ±4; the median of the cleared runs with the
page's own body and routes, `f-snappyr`, a lower bound: they are good runs; `bin/times.py`, `item0/times.txt`).

| Piece or mood (its loop) | Levels | Median seconds a level (P10 to P90) | Seconds, the levels together |
|---|---|---|---|
| The map's theme (66.7 s) | the line map, between levels | (the map is not in the runs: a few seconds to choose a station) | |
| Line 1's piece (76.8 s) | all ten of line 1 | Langkaia 63.4 (60 to 76), Akershus 68.2 (61 to 86), Rådhuset 84.7 (77 to 109), Slottet 58.0 (54 to 63), Holmenkollen 43.9 (44 to 45), Akerselva 70.0 (62 to 82), Nordmarka 58.1 (57 to 73), Stortinget 65.2 (58 to 81), Ekeberg 73.8 (65 to 92), Gamle Oslo 98.8 (86 to 118) | 684 s: **8.9 times round one loop** |
| Line 2, by day (80 s) | Bygdøy, Vigelandsparken, Østensjøvannet, Bjørvika | 75.4, 56.0, 46.6, 86.8 | 265 s, 3.3 times round |
| Line 2, the run (80 s) | Korketrekkeren | 47.9 | 48 s |
| Line 2, at night (80 s) | Gamlebyen | 103.1 | 103 s |

**What a first visit adds.** The good runs lose a life 0 to 0.3 times a level and never read; a first visit adds each lost life (a short
dark and back to the last flag or bench, the piece going on), Game over (the piece out under its card, then from its start), the cards
(the level's own and the rune's), the gifts' moments, and looking around: the order's "half an hour or more" for line 1 is about two and
a half times the runs' 11.4 minutes. The runs stand still too: a median of 13 to 34 s a level on line 1 (`idle` in the run files, no key
held, on the ground), most at Rådhuset's ferries, Akerselva and Nordmarka.

**The longest stretch of one loop in a row, walking line 1** from Langkaia to Gamle Oslo: all ten levels, 684 s of good runs, 8.9 times
round its 76.8 s, broken only by the map's theme between levels (each level starts the piece from its first bar). The longest within one
level: Gamle Oslo, 98.8 s (1.3 times round; 118 s at P90).

## 2. The timbres

From `game/score/voices.ts` and the pieces (register in brackets):

| Piece or mood | Its voices |
|---|---|
| The map's theme | the soft voice (C5 to D6), then the whistle (D6 to D7) with a bowed counter-line (E5 to C6); the pluck (C4 to C5); the drone's open fifth (D3, A3), opening up the second time; no pulse |
| Line 1's piece | the soft voice, a triangle (C5 to D6); the pluck, a triangle (C4 to C5); the drone, a sawtooth through a lowpass at 700 Hz (D3, A3); the bass, a triangle with a square and a sine two octaves up (C2 to A2); the tick, high noise on every beat |
| Line 2 by day | the low drone (D2, A2); the frame drum's deep stroke and edge; the call, a horn (D4 to A4); its echo, the whistle (D5 to A5); the answer, the soft voice (C5 to Bb5); the harp (C3 to Bb3) |
| Line 2 on the run | the day's without the harp; the running figure (C3 to Bb3) and the drive (the edge on every off-beat) |
| Line 2 at night | the low drone, the deep stroke, the call, the echo, the answer: room for the serpent |

**Line 1's places that share every voice: all ten.** The harbour (Langkaia, Akershus, Rådhuset), the palace and the parliament (Slottet,
Stortinget), the snow and the forest (Holmenkollen, Nordmarka, Gamle Oslo) and the river and the hill (Akerselva, Ekeberg) play the same
five voices in the same registers, note for note; only the bed under them and a boss's layer (Nordmarka, Gamle Oslo) differ.

## 3. The events

**Marked musically now:** the rune's card (its climbing notes, the music under it); Game over (its four falling notes, the music out);
a lost life (the music dips for 1.6 s, the life's notes and his sigh); a boss coming on (everything falls away, order 83) and its layer
(in on a bar, out with a fall on a beat); a gift (the moment's sting of the theme's notes with the music fallen away, order 109); the
ending (the theme once).

**Marked only by an effect**, and how often each comes, from 160 recorded runs of all sixteen levels (seeds 201 to 205 at ±2 and ±4,
215 minutes of play; `bin/events.py`, `item0/events.txt`; the kit's or the page's sound for each):

| Event | Its sound | A minute, all levels | Levels where the runs meet it | Verdict |
|---|---|---|---|---|
| a flag raised (each flag once) | kit `flag` | 4.6 (2.5 to 8.3 a level) | 16 | common, as a stomp: **no stinger** |
| a bench sat on | kit `bench` | 0.32 | 5 (Akershus, Bjørvika, Gamlebyen, Langkaia, Rådhuset) | rare, a rest: **a stinger, first sit in a visit** |
| the cheese (a life in a secret) | kit `life` | 0.09 | 2 (Langkaia, Rådhuset) | rare, a secret: **a stinger** |
| the bracteate (the level's gold) | kit `gold` | 0 (off every route) | 0 | the rarest, a treasure: **a stinger, first found only** (one found before is quiet) |
| a gift (the shield, the pole, the feather) | kit `fanfare`, the moment's sting | 0.17 | 4 | already musical (order 109): none |
| a stomp | page `stomp` | 2.8 | 16 | common: never |
| a coin | kit `coin` | 29.3 | 16 | common: never |
| a jump | kit `jump` | 30.2 | 16 | common: never |
| a cannon, a ledge's bell | kit `cannon`, `bell` | 0.5, 2.0 | 4, 3 | the world's, often: none |
| a level's last stretch | (no event) | | | nothing the page knows: none |

## 4. The files

| File (gzipped, the viking build of origin/main) | Bytes |
|---|---|
| The first script (`index-*.js`) | 53,112 |
| The score's file (`score-*.js`: `heard.ts`, the pieces, the beds, the layers) | 11,808 |
| The listening page's (`listen-*.js`) | 4,093 |

## 5. The mix

**`hear.ts --check`**: exit 0, none at -1 dBFS or over (18 cases, four noise seeds each). The worst: the encore's tune with its loudest
effects, over the lake, 0.880 (-1.1 dB); Østensjøvannet over line 2 and the lake 0.877 (-1.1); Bjørvika over line 2 and the harbour
0.876 (-1.1); Akershus over line 1 and the harbour 0.865 (-1.3). `work/check-main.log`.

**A minute of play** (`hear.ts --minute`, the music and the bed under each run, its cards never shown): order 119's runs (`r119`:
Langkaia and Vigelandsparken, seeds 201 to 210 at ±2 and ±4, recorded with the pans; the same as orders 116's and 119's), and item 0's
(`all`: seeds 201 to 205 at ±2 and ±4) for six more levels of line 1, one or more of each mood item 1 will give. The swing is the music's
3-second loudness, P95 less P10, as heard under the effects (as written). `work/minute-r119-main.jsonl`, `work/minute-all-main.jsonl`.

| Level | runs | LUFS (median; range) | as a phone plays it | its speaker (over 250 Hz) | true peak dBFS | most sources at once (heard) | music's swing, heard (written) | duck dips of 3 dB a minute | top's turns a minute (most) |
|---|---|---|---|---|---|---|---|---|---|
| langkaia | 20 | -20.0 (-20.2 to -19.9) | -17.0 | -17.9 | -1.6 | 22 (21) | 6.5 (6.2) | 4.0 | |
| vigelandsparken | 20 | -20.7 (-21.0 to -20.4) | -17.7 | -20.0 | -1.5 | 28 (24) | 4.2 (4.2) | 18.0 | |
| slottet | 10 | -20.2 (-20.3 to -20.1) | -17.2 | -18.1 | -1.6 | 22 (22) | 6.4 (6.4) | 3.0 | |
| holmenkollen | 10 | -19.8 (-20.2 to -19.6) | -16.8 | -17.5 | -1.8 | 25 (24) | 6.6 (6.6) | 4.8 | |
| nordmarka | 10 | -20.2 (-20.2 to -20.1) | -17.2 | -18.3 | -1.4 | 24 (24) | 5.9 (5.8) | 8.0 | |
| akerselva | 10 | -19.8 (-19.9 to -19.6) | -16.8 | -17.6 | -1.2 | 26 (25) | 6.0 (6.0) | 2.0 | |
| ekeberg | 10 | -20.3 (-20.4 to -19.9) | -17.3 | -18.2 | -1.7 | 22 (21) | 7.0 (6.8) | 5.0 | |
| nabolaget | 10 | -20.3 (-20.6 to -20.0) | -17.3 | -18.2 | -1.6 | 25 (24) | 6.5 (6.6) | 4.0 | |

Langkaia's and Vigelandsparken's are order 119's after numbers to the tenth (-20.0 and -20.7 LUFS). **The most sources at once** in a
minute: 22 to 28 (21 to 25 not counting one in its last 10 ms, the cap's 24 and the fades of a taken source beside the one taking it).

