# Order 120: each place its own song, after

Built on branch `song` (from origin/main `48f2c46`); ADR 0100. Item 0's measures: `before.md`; scores: `aspects.md`. Nobody on the Pi
can hear: every sound number is a render of the real code (`tools/hear.ts`). Logs and tools: `~/.cache/claude-scratch-larshansen/o120/`
(`work/`, `bin/`; the chain `bin/measures120.sh`, its log `work/measures.log`).

## 1. Each item

| Item | Status | What |
|---|---|---|
| 0 Measure first | done | `before.md`: time against loop, the timbres, every event and how often, the files, the mix |
| 1 Line 1 by place | done | four moods as data (`LINE1_MOODS`, `LINE1_MOOD_OF`), the order's grouping kept; told apart by the tune's voice, the fill and the pulse; D Dorian, the motif in A and A', the bars, chords and bar lines unchanged |
| 2 Stems that thin and swell | done | a level's piece (line 1's four moods, line 2's three) on two layers, the floor and the top; driven by standing still |
| 3 Stingers | done | three: a bench first sat on in a visit, the cheese, a bracteate found for the first time |
| 4 The listening page | done | the moods, the stingers, the bosses over the snow's mood, each bed under the mood its levels play; #424 item 6 |
| 5 A lost life heard as music | not done | optional; left so the order's measures could start while there was room (the dip stays as order 79 made it) |

## 2. What each got, before and after

**Item 1, the moods.** Each mood alone, one loop through the page's synth (`bin/moods.ts`, integrated LUFS on one channel):

| Mood | Levels | Its voices | LUFS alone | The speaker's (over 250 Hz) |
|---|---|---|---|---|
| the harbour (`line1`) | Langkaia, Akershus, Rådhuset | the soft voice, the pluck, the drone, the bass, the tick: note for note as before | -20.6 (as before) | -21.4 |
| the city (`line1-city`) | Slottet, Stortinget | the fiddle, the court's pluck in quarters, the drone, the bass, the rim on two and four | -21.2 | -22.1 |
| the snow (`line1-snow`) | Holmenkollen, Nordmarka, Gamle Oslo | the glass, the still pluck in quarters, the drone | -21.6 | -22.5 |
| the river (`line1-river`) | Akerselva, Ekeberg | the flute, the stream (the chord in eighths throughout), the drone, the bass, the tick | -20.1 | -20.5 |

The first try had the city 2.2 LU and the snow 3.5 LU under the harbour and the river 2.1 over it; the voices' volumes were set again so
each sits within 1.1 LU of it, the snow the quietest by design (no bass, no beat). **Time against loop**, from the same run files as
item 0: the longest stretch of one loop in a row walking line 1 is the harbour's three levels, 216 s of good runs (2.8 times round its
76.8 s), where it was all ten, 684 s (8.9 times round). Each mood in all: the harbour 216 s, the city 123 s (two levels, apart), the snow
201 s (three, apart), the river 144 s (two, apart). Line 1 plays harbour, harbour, harbour, city, snow, river, snow, city, river, snow:
no run of four on one mood.

**Item 2, the stems.** The floor: the drone and the pulse (`FLOOR`: drone, bass, tick, rim; line 2's low drone, deep stroke, edge and
drive). The top: everything else. What drives it: standing still, 4 s without moving 6 world pixels, in play, with no boss awake. Its
fade: a bar (2.4 s on line 1, 2.5 s on line 2) either way. How often: never back sooner than a bar after it went, never down again
within eight bars of coming back (about 19 s), so at most about six turns a minute by construction (the test holds six in a minute of
stopping for five seconds and going for one). Counted in a minute of play from the run files (`--minute`, the bot's runs played through the page's own `heard`): the median run
turns the top 0 times a minute in Langkaia, Vigelandsparken, Slottet, Nordmarka, Akerselva and Gamle Oslo and 2 in Holmenkollen; the
most in any run is 4 a minute (Langkaia, Ekeberg, where the bot waits). A first-time player stands still more than the bot.

**Item 3, the stingers.** Each alone against its event's own sound, through the page's synth (`bin/stings.ts`, the loudest 125 ms):

| Stinger | Its event (sound) | The event, LAF max | The stinger, LAF max | Under it by |
|---|---|---|---|---|
| rest: F E D, home, over the open fifth | a bench first sat on (kit `bench`) | -19.6 | -26.2 | 6.6 dB |
| secret: D A G A on the glass | the cheese (kit `life`) | -17.6 | -27.3 | 9.7 dB |
| gold: A D C D on the glass, over the open fifth | a bracteate found first (kit `gold`) | -17.8 | -26.5 | 8.6 dB |

All three are under their event's duck in play as well (the event's sound ducks the bus as it starts; the stinger comes on the next beat
under it). `hear --check` lays each over the loudest of the levels' moments (Østensjøvannet's): 0.8768, 0.8750 and 0.8747 against the
moment's 0.8767 alone; none at -1 dBFS.

**Item 4.** `?listen` has 3 lines more for line 1's moods and 3 for the stingers; a bed at another hour or in a weather reads "The forest
by day (Nordmarka)", "Havna om natta, i snø (…)" (a test holds that no bed line names two hours).

**The files** (gzipped, the root build against origin/main's):

| File | Before | After | Growth (limit) |
|---|---|---|---|
| the first script | 53,112 | 53,123 | 11 (200) |
| the score's file (`score-*.js`) | 11,808 | 13,407 | 1,599 (6,000) |
| the listening page's (`listen-*.js`) | 4,093 | 4,776 | 683 |

## 3. The measures

**Tests, tsc and sizes.** The viking suite 1,158 pass, 0 fail (origin/main's 1,150 in the same hour), and 1,158 with `REACH=classic`; the
classic body's proofs 32 pass; the landing 18, the QR app 23, the maze 269, the kit 233 (and 233 with `REACH=classic`), every one
passing. `tsc --noEmit` clean in all seven apps and packages; the root check 144 lines, as origin/main's (order 119's count). The root
build clean; the sizes are in §2. Suite time 356 s against origin/main's 346 s in the same hour (+10 s, the limit +15).

**The mix.** `hear.ts --check`: exit 0, none at -1 dBFS or over, 21 cases (18 and the three stingers); the worst unchanged, the encore's
tune with its loudest effects over the lake at 0.880 (-1.1 dB). A minute of play, the same runs as item 0 (`work/minute-*-branch.jsonl`):

| Level | runs | LUFS (median; range) | as a phone plays it | its speaker (over 250 Hz) | true peak dBFS | most sources at once (heard) | music's swing, heard (written) | duck dips of 3 dB a minute | top's turns a minute (most) |
|---|---|---|---|---|---|---|---|---|---|
| langkaia | 20 | -20.0 (-20.3 to -19.9) | -17.0 | -17.9 | -1.6 | 23 (22) | 6.5 (6.3) | 4.0 | 0.0 (4.0) |
| vigelandsparken | 20 | -20.7 (-21.0 to -20.4) | -17.7 | -20.0 | -1.5 | 28 (24) | 4.2 (4.2) | 18.0 | 0.0 (0.0) |
| slottet | 10 | -20.6 (-20.7 to -20.5) | -17.6 | -18.6 | -1.6 | 22 (22) | 5.7 (5.7) | 3.0 | 0.0 (2.0) |
| holmenkollen | 10 | -20.8 (-21.0 to -20.3) | -17.8 | -18.7 | -1.7 | 25 (24) | 6.2 (6.2) | 4.8 | 2.0 (2.4) |
| nordmarka | 10 | -21.0 (-21.2 to -20.9) | -18.0 | -19.2 | -1.5 | 23 (23) | 5.3 (5.6) | 8.0 | 0.0 (2.0) |
| akerselva | 10 | -19.4 (-19.5 to -19.2) | -16.4 | -17.1 | -1.2 | 29 (27) | 6.6 (6.5) | 2.0 | 0.0 (0.0) |
| ekeberg | 10 | -20.0 (-20.2 to -19.6) | -17.0 | -17.7 | -1.8 | 25 (23) | 7.5 (7.3) | 5.0 | 4.0 (4.0) |
| nabolaget | 10 | -21.1 (-21.4 to -20.7) | -18.1 | -19.0 | -1.6 | 24 (24) | 6.3 (6.3) | 4.0 | 0.0 (2.0) |

Against item 0's (LU): Langkaia 0.0 and Vigelandsparken 0.0 (the order's runs and levels: the harbour's piece and line 2's are note for
note as before); Slottet -0.4, Holmenkollen -1.0 (-0.987), Nordmarka -0.8, Akerselva +0.4, Ekeberg +0.3, Gamle Oslo -0.8. Every one
within 1 LU, Holmenkollen at its edge (the snow's mood is the quietest, and its top went down in the bot's waits). The true peak at most
-1.22 dBFS (Akerselva, -1.21 before). **The music's swing** (3 s loudness, P95 less P10, heard; before in brackets): Langkaia 6.5 (6.5),
Vigelandsparken 4.2 (4.2), Slottet 5.7 (6.4), Holmenkollen 6.2 (6.6), Nordmarka 5.3 (5.9), Akerselva 6.6 (6.0), Ekeberg 7.5 (7.0), Gamle
Oslo 6.3 (6.5). **The most sources at once** (not counting one in its last 10 ms): Langkaia 23 (22) from 22 (21), Vigelandsparken 28 (24)
as before, Slottet 22 (22) as before, Holmenkollen 25 (24) as before, Nordmarka 23 (23) from 24 (24), Akerselva 29 (27) from 26 (25),
Ekeberg 25 (23) from 22 (21), Gamle Oslo 24 (24) from 25 (24). The river's mood plays more at once (its flute's three parts and the
stream's eighths); the kit's cap of 24 decides what sounds, as ever.

**The score's pieces** (`--score`, `work/score.log`, 32 rows): each mood is in §2; line 1's piece over each bed -20.5 to -20.8 LUFS, as
before.

**The front page** 28 of 28 addresses byte-identical with origin/main's.

**The run files** all 51 byte-identical (17 levels, the classic body, snappy, and snappy on its own routes); the maze's runs the same
(4 lines differ: the path the ghosts were written to), its ghosts the same (`07b7a1800948`).

**The mirrored walk** 33 pass, 1 fail (Korketrekkeren), as order 119's.

**Draws and frame time** (Firefox headless, iPhone upright and on its side, 85 places, two passes each, origin/main's build against the
branch's): the draws grew +0.0% at every place (ADR 0063: at most 10 %); the ten heaviest places' frame time 49.0 to 47.9 ms upright
(Nordmarka's middle 72.8 to 71.6, its heavy stretches 72.4 to 71.6, 57.1 to 55.9 and 51.8 to 50.7, its start 43.2 to 42.9, Langkaia's
start 41.4 to 39.4, Østensjøvannet's three heavy places 38.0 to 36.9, 37.9 to 37.1 and 37.9 to 37.1, Gamle Oslo's middle 37.9 to 36.0)
and 18.1 to 17.9 ms on its side. No drawing changed; the differences are the Pi's noise.

**Order 78's day walk** 380 of 380 pictures byte-identical.

**Links** (`links.ts`, one run): 320 of 320 addresses came up as named, exit 0, 2,805 s.

**No binary files** in the change (ADR 0002).

**Dropped from order 119's chain** (order 120 changes none of them): the four bodies, the beds at their hours (only the listening page's
words changed), the idle draws and the first frame's fetches (no drawing, and the first script's growth is in §2), item 0's places'
pictures (no drawing). The pictures taken: the listening page (§4).

## 4. Files and pictures

Under `~/.cache/claude-scratch-larshansen/o120/`: `shots/listen-desk-long/` (the listening page at desktop size, every line: look first),
`shots/listen-iphone/`, `shots/listen-iphone-nb/` (upright on an iPhone, and in Norsk), `shots/listen-desk/`; `score-align/` (every piece
and mood as a WAV, `--score`: `line1-city.wav`, `line1-snow.wav`, `line1-river.wav` beside `line1.wav`); `work/` (every log),
`item0/` (item 0's tables), `bin/` (the chain and the scripts).

## 5. Undo, in one line each

See ADR 0100, "Every undo, in one line".

## 6. Departures, doubts, and found and not fixed

- Items 1 to 4 went into one commit (`cc40dc8`, the code shares `heard.ts`), not one commit an item; the suite ran after it (one test,
  the listening page's ids, fixed in `ca1d90a`).
- The snow's mood is 1 LU under the harbour's alone, by design (no bass, no beat, room for the bosses); whether it is too thin at
  Holmenkollen, with no boss, only an ear can say.
- The stems thin on standing still alone; a stretch marked as data (a tunnel, a quiet room) was not built.
- The bracteate's stinger needs `state.gold` in the first script (one count where `main.ts` plays the kit's gold).
- `tools/hear.ts` is outside the app's `tsc -p .` (`include: ["src", …]`): a broken `if … else` there passed it (lessons).
- Item 5 not done.
