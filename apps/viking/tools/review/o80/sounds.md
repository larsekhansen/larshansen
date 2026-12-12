# Order 80: the sound, measured

Measured on the branch `the-score`, 11 December 2026, by `tools/hear.ts` (the real code in a pretended Web Audio at 44.1 kHz: ADR
0061's limiter modelled, since order 80 the duck's automation and the panner too). BS.1770 loudness on one channel; a phone's two
speakers read about 3 LU higher ("as a phone plays it"). Nobody has heard any of it: the Pi plays nothing. Before: `before.md`.

## The pieces, the layers, the ending, the places

`bun tools/hear.ts --score ~/.cache/claude-scratch-larshansen/o80/wav --align` (each piece twice round, to hear its seam; each boss's
layer over its piece and bed, in at 4 s and beaten at 40 s; the ending once; each place's call in turn at full nearness, 4 s apart).
At the music's written level (`MUSIC = 1`; order 79's numbers were 4 dB under it).

| What | Seconds | Integrated | Momentary at most | Peak | Sources at once, at most |
|---|---|---|---|---|---|
| The theme (the map) | 133.3 | -24.1 LUFS | -21.8 | -10.7 dBFS | 13 |
| Line 1's piece | 153.6 | -24.6 | -22.4 | -9.0 | 13 |
| Line 2's piece, by day | 160.0 | -25.2 | -21.8 | -7.5 | 13 |
| Line 2's piece, the sledge run | 160.0 | -25.4 | -22.2 | -7.7 | 12 |
| Line 2's piece, at night | 160.0 | -25.6 | -22.2 | -7.6 | 10 |
| The troll's fight (line 1, the forest) | 60.0 | -23.8 | -18.5 | -4.0 | 18 (19 as written) |
| The plough's fight (line 1, the snow) | 60.0 | -24.6 | -21.2 | -7.1 | 18 (20 as written) |
| The serpent's fight (line 2 at night, the street) | 60.0 | -23.7 | -19.8 | -6.5 | 18 (21 as written) |
| The ending | 36.0 | -23.5 | -21.6 | -10.3 | 10 |
| The places, each in turn (at their order-time level; 6 dB more since, below) | 64.0 | -42.0 | -35.2 | -24.2 | 4 |
| Line 1's piece over each bed | 60.0 each | -24.5 to -24.8 | -21.9 to -22.3 | -8.3 to -9.0 | 15 to 16 |

Line 2's piece sits 0.6 to 1.0 LU under line 1's: its drone is lower (more of it under what K-weighting counts) and its call is
slow. The three moods are within 0.4 LU of each other. A boss's layer adds 0.8 to 1.0 LU to its piece and bed (the troll's stamp is
the loudest thing in it: momentary -18.5, a peak of -4.0 dBFS at its fall); the plough's ticking adds least. The ending is as loud as
the theme it comes from (-23.5 against -24.1: slower, so its notes overlap more).

**The places' level.** Rendered at full nearness each call read -35 LUFS momentary at most, 13 LU under the music while it called: a
gull at arm's length would have been lost under line 1's piece. `NEAR = 2` in `places.ts` (6 dB) puts them about 7 LU under the music
while they call, and still at the bed's own level at the edge of their reach (their nearness is squared). The minutes below are with it.

## The duck

The kit's duck (`DUCK`: -6 dB, 10 ms down, held while the sound lasts, 250 ms back; the coin and the kit's stomp -2 dB) on the key
sounds only. My rule for pumping: dips of 3 dB or more more than 12 a minute, or a train of them longer than 2 s. Counted over the
minutes below (`--minute`, the duck's gain read from the render: the share of the time the duck is under -3 dB, its dips under -3 dB a minute, the longest train of
such dips each under half a second after the last; the median run, and the most in any run). The second setting (after the first
measures): the kit's stomp light, the hard landing out, no duck in the encore.

| Level | Down 3 dB or more | Dips of 3 dB a minute | Longest train | Under -1 dB (the light dips too) |
|---|---|---|---|---|
| Langkaia | 2 % (at most 3) | 5 (at most 7) | 0.0 s | 13 % of the time, 25 dips a minute, trains to 2.0 s |
| Nordmarka | 6 % (9) | 8 (12) | 1.6 s | 16 %, 29, 1.9 s |
| Gamle Oslo | 1 % (3) | 5 (8) | 0.0 s | 19 %, 53, 2.9 s |
| Gamlebyen | 7 % (10) | 14 (15) | 1.2 s | 17 %, 37, 5.3 s |
| Korketrekkeren | 2 % (7) | 6 (11) | 0.0 s | 19 %, 57, 2.7 s |
| The encore | none (off) | 0 | | 0 |

The first setting (the kit's stomp at -6, the hard landing in, the encore ducked) measured Gamle Oslo at 27 dips of 3 dB a minute
(its bass drums: nineteen throws a minute), Gamlebyen 18 (four hard landings a minute) and the encore 41 (Loki's blows under its own
band): those three changes are what the second setting is. **Gamlebyen is still over the rule** (14 a minute in its first minute:
seven stomps on its enemies, three statues waking, two blocks, a hit): the moments he acts, left ducked. The light dips (-2 dB, the
coins and the drums) come 25 to 57 a minute; 2 dB is under what I take to be heard as a dip, so they are counted, not ruled.

**Why only the key sounds.** The first duck took the bus down under every sound with a part's volume of 0.15 or more: Langkaia's music
was down 35 % of the time in 63 dips a minute (every landing, coin and jump). My rule for pumping, which the order asked for by its
numbers: dips of 3 dB or more more often than 12 a minute, or a train of dips (each under half a second after the last) longer than
2 s. The key sounds alone stay under it (above); every sound did not.

## The effects over the music

By order 80's way (`margins` in `hear.ts`): each sound laid over the music every second of 30 s, rendered with the music and alone,
the music as heard under it the difference (before the limiter, where the sum is exact); at each placing the sound's loudest 50 ms
(K-weighted) against the music's in the same 50 ms. The median and the lowest tenth of those margins.

| Sound over | Before (order 79: music 4 dB under, no duck) | After (written level, the duck) | The music ducked under it |
|---|---|---|---|
| A stomp over Langkaia (line 1, the harbour) | 3.4 LU median, 2.3 lowest tenth | 4.1, 2.3 | 5.0 LU |
| A coin over Langkaia | 4.4, 3.3 | 2.1, -0.1 | 1.9 |
| A stomp over Bygdøy (line 2 by day, the park) | (line 1's piece then) | 7.0, 1.6 | 5.0 |
| The troll's growl over its fight (piece, layer, forest) | (no layer) | 8.0, 5.9 | 6.0 |
| The plough's rev over its fight | (no layer) | 6.8, 4.2 | 5.2 |
| The serpent's rear over its fight | (no layer) | 10.6, 4.8 | 6.0 |
| The serpent's hiss over its fight | (no layer) | 5.2, 0.4 | 5.1 |

Order 79's way (the effect alone against the music alone, no duck) at the written level: a stomp -0.5 LU at the median, a coin 0.6
(order 79: 3.1 and 4.2 at 4 dB under). That is what the music's 4 dB alone would have cost; the duck gives the stomp back more than
it, and the coin about half of it.

**The bosses' sounds over their layers** (the loud case: the layer throughout, never beaten): the growl stands 8.0 LU over the troll's
fight at the median and 5.9 where the fight is loudest; the rev 6.8 and 4.2; the serpent's rear 10.6 and 4.8. Its hiss is the weak one,
5.2 and 0.4: it is a short noise from 5.2 to 2.4 kHz and the serpent's layer is all under 1 kHz (a tom at 95 Hz, a swell to 1 kHz, a
triangle through a 900 Hz lowpass), so where they are level by loudness they are apart by pitch; whether that is enough is for an ear.

**The coin is the cost.** At the written level a coin stands 2.1 LU over the music at the median (it stood 4.4) and level with it at
the lowest tenth. Its light duck (-2 dB) is what keeps the duck from pumping: coins come 20 to 40 a minute. Its pitch (the top of the
mix, over the melody) helps it more than the 50 ms loudness says. One line moves it back: `MUSIC = 10 ** (-2 / 20)` in `heard.ts`
(about 2 LU to the coin, 1.4 LU off the minute; not measured here).

## A minute of play

`bun tools/hear.ts --minute ~/.cache/claude-scratch-larshansen/o80/runs/r80 levels=...` over order 80's sloppy runs (every level
recorded again with the track; 20 a level, the first 60 s of each), the score played through the page's own `heard` (the piece, the
boss's layer when it wakes, the bed, the places near him), every effect over it, ducked. Before: order 79's numbers (`before.md`; its
own runs, the same seeds and players); Gamlebyen and Korketrekkeren measured on origin/main's archive the same evening.

| Level | Before | After | As a phone plays it | Momentary at most | Peak at most | Sources at once, at most |
|---|---|---|---|---|---|---|
| Langkaia | -26.3 LUFS | -23.9 (-24.1 to -23.8) | -20.9 | -19.1 | -2.2 dBFS | 19 |
| Nordmarka | -27.0 | -24.0 (-24.1 to -23.8) | -21.0 | -18.2 | -1.9 | 22 |
| Gamle Oslo (`nabolaget`) | -26.6 | -24.2 (-24.3 to -23.7) | -21.2 | -19.0 | -2.0 | 21 |
| Gamlebyen | -26.6 | -24.6 (-24.7 to -24.5) | -21.6 | -19.0 | -2.3 | 18 |
| Korketrekkeren | -26.7 | -24.5 (-24.7 to -24.5) | -21.5 | -19.4 | -2.3 | 21 |
| The encore (no duck) | -24.0 | -24.0 (-24.2 to -23.8) | -21.0 | -18.3 | -2.0 | 20 |
| The line map | -27.8 | -23.8 | -20.8 | -21.8 | -10.7 | 13 |

**The fights** (`at=fight`: the minute from six seconds before the boss wakes; runs that never wake it in their recording left out):

| Fight | Integrated | Momentary at most | Peak at most | Sources at once, at most | Down 3 dB or more | Dips of 3 dB a minute | Longest train |
|---|---|---|---|---|---|---|---|
| The troll (Nordmarka, 20 runs) | -23.5 LUFS | -17.2 | -1.8 dBFS | 24 | 19 % (at most 21) | 22 (27) | 2.2 s |
| The plough (Gamle Oslo, 15 runs) | -23.5 | -18.1 | -2.1 | 24 | 17 % (21) | 19 (21) | 1.8 s |
| The serpent (Gamlebyen, 20 runs) | -23.6 | -18.8 | -2.2 | 25 | 13 % (13) | 16 (17) | 0.4 s |

(Before the cap, the first setting of the duck: at most 24, 26 and 26 sources at once; integrated -23.5, -23.6, -23.6.)

**In the fights the duck is over my rule**: 16 to 22 dips of 3 dB a minute, the music down 13 to 19 % of the time. A fight's minute is
its key sounds one after another (the boss's growl, rev or rear, his blows on it, its slams and the cannon, a life lost, the stone or
the beaten fanfare): each takes the music down while it sounds. I left it: those are the sounds the order wants heard over the layer,
and a duck of -2 in a fight would take about 4 dB from their margins over the layer (by the arithmetic, 6 dB of duck against 2; not
measured: the margins below are with -6). It is the first thing to listen for at a boss
(`for-lars.md`), and one line takes it out of the fights (`bus.ducks = !s.def.music && !fight` in `heard.ts`).

**Where it stops.** A minute of play is now -20.9 to -21.6 LUFS as a phone plays it in the levels, -20.8 on the map: 2.0 to 3.0 LU
louder than after order 79 (4.0 on the map; the encore as before, its band has its own level and no duck), and about 3 LU short of
-18. The music is at its written level; more would need it over
its pieces as written, or the effects ducking it deeper and more often: 3 LU more music needs about 3 dB more duck under every effect
that must stay over it, the coin first (20 to 40 a minute, now 2 dB), which is pumping by the rule above. So it stops here, as the
order allows.

## The worst cases

`bun tools/hear.ts --check` (seeds 1 to 4), every level's worst window with its music, its boss's layer (where it has one, the loud
case: throughout) and its bed under it, where `--score --align` found them loudest (new references in `hear/worst.json`):

| Case | Before (order 79) | After |
|---|---|---|
| The encore's tune with its loudest effects over it | 0.8332 (-1.6 dBFS) | 0.8332 (-1.6) |
| The highest level: Akerselva, over line 1 and the river | 0.8162 (-1.8) | 0.8187 (-1.7) |
| Nordmarka, over line 1, the troll's layer and the forest | 0.7906 (-2.0, no layer) | 0.7922 (-2.0) |
| Gamle Oslo, over line 1, the plough's layer and the snow | 0.8072 (-1.9, no layer) | 0.8083 (-1.8) |
| Gamlebyen, over line 2 at night, the serpent's layer and the street | 0.7881 (-2.1, line 1) | 0.7785 (-2.2) |
| Bygdøy, over line 2 and the harbour (the lowest before) | 0.7625 (-2.4) | 0.7869 (-2.1) |
| The lowest after: Ekeberg, over line 1 and the park | 0.7820 (-2.1) | 0.7699 (-2.3) |

None at -1 dBFS. The duck (its second setting) and the cap are in every case (the page's synth); a first run with the first setting
was within 0.02 of these everywhere. **The long noise** (a noise part over 0.5 s now plays to its end on
the bus's 4.3 s noise, looped, where it went silent at 0.5 s): the encore's crash cymbal (1.1 s) and the plough's rev (0.9 s) were the
only parts that long in the game (none on the front page or in the maze), and order 80's falls are written on it (their cymbals 1.4 to
1.6 s, the plough's running-down 0.6 s: without the fix they would stop dead at half a second); the crash's last 0.6 s and the rev's last 0.4 s are now
heard. It changes no worst case to four places (the encore's tune 0.8332 before and after: its peak is the crash's start, not its
tail); in the encore's tune the cymbal now rings out over the next bar's first beat as written, about 25 dB under its stroke.

## Voices at once

The most sources (oscillators and noises) sounding together, the work a phone's audio thread does at once, counted by `--minute`
and `--score` (`voicesAtOnce` in `hear/score.ts`):

| Where | Before (order 79) | After |
|---|---|---|
| The theme; line 1's piece; line 2's piece | 13; 12 | 13; 13; 13 (by day; 12 the sledge, 10 the night) |
| A boss's fight, its music alone (piece, layer, bed) | (no layer) | 19 to 21 as written; 18 with the cap |
| A minute of play, the levels | 18 to 19 | 18 to 22 |
| A fight's minute, everything (the busiest) | (no layer) | 26 before the cap; 24 with it, 25 at one moment of Gamlebyen's |

The fights passed 24 before the cap (26 in the first measures, the serpent's and the plough's). Since then `VOICES_CAP` in the kit:
at most 24 at once on a page with a music bus; a note of the bus plays only the parts that fit under 18 sources at its start (6 kept
for the effects, which come after the music is scheduled), its body first, its doubling an octave up last; none, it is not played. A
bus note's source now stops where its sound ends (its gain at -80 dB), not 20 ms later: else every bar line had the last bar's notes
alive under the next bar's, and the cap took the troll's and the plough's downbeats for them. The fights' minutes with it: the troll's and the plough's at most 24, the serpent's 25 at
one moment in 20 runs (seven effect sources at once over a full bus: refusing at a note's start cannot hold an effect that comes
later; stealing what sounds could).

What the cap takes from the written music, a boss's fight alone (piece, bed, layer; in at 4 s, beaten at 40 s; `work/capcost.ts` in
the scratch folder), by the room kept for the effects:

| Room | Music at most | The troll's (720 sources a minute) | The plough's (1102) | The serpent's (614) |
|---|---|---|---|---|
| **6 (chosen)** | 18 | 2 | 12 (its engine's downbeat twice) | 14 (the sea's swell once, the wave) |
| 5 | 19 | 1 | 2 | 5 |
| 4 | 20 | 0 | 0 | 2 |
| 3 | 21 | 0 | 0 | 0 |

The music alone is at most 19, 20 and 21 at once in the three fights, at bar lines (the drone's crossfade under the downbeat's new
notes). Five kept for the effects cost the music almost nothing, but the fights then measured 25 (Gamle Oslo) and 26 (Gamlebyen);
six holds 24 in all but one moment, at the cost in the table (mostly the doublings an octave up, which go first). With the effects sounding, more of the music gives
way in their moments; that is the cap's purpose.
