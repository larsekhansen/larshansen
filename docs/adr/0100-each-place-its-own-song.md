# 0100. Each place its own song: line 1's piece in four moods by place, a level's piece as two stems that thin and swell, three stingers

Decided 2026-12-22 by the order 120 implementer, on the lead's order (`docs/games/orders/120-each-place-its-own-song.md`), from the
aspect map's A1 (music, the top of its ranking) and #424 item 6. **Amends [0062](0062-the-score.md)** (line 1's piece was one block in
all ten levels; a level's piece was one layer; no event of play had a phrase of the music). Within [0007](0007-maze-as-optional-bonus.md)
(the maze is silent), [0040](0040-felt-at-a-glance.md) (every sound has a sign), [0050](0050-the-glamour.md) and
[0052](0052-the-encore.md) (nothing borrowed), [0055](0055-what-lars-said.md) (the encore's tune), [0061](0061-heard-and-felt.md),
[0075](0075-the-mix-heard-through.md), [0097](0097-the-mix-in-the-players-hand.md) and [0099](0099-where-it-happens.md) (the mix), which
stand. Before and after: `apps/viking/tools/review/o120/`. Nobody has heard any of it: the Pi plays nothing, and every number is
`tools/hear.ts`'s.

**Amended by order 121** (`docs/games/orders/121-loose-ends-and-a-lost-life.md`, #427 item 1, A1.4-3): its "not chosen: a lost life heard
as music" is done. A lost life's dip (ADR 0062's 1.6 s under) now lands on the piece's next beat with a **fall** of the motif's notes
(`FELL`, `fellOf` in `game/score/stings.ts`: A4 G4 F4 E4 D4 on the soft voice, the open fifth D3 and A3 plucked as it lands; every note
in both lines' keys), as a beaten boss's layer falls on its beat. It never comes later than the screen's own sign of the lost life: the
beat's dark, or a beat cut short by a press, tells the score (`lost.dark`, set by `alive/moments.ts`); a fall still waiting for its beat
then falls at once. A fall is given to the audio clock no sooner than `LEAD` (35 ms) before its beat, so a dark in those frames can come
first by at most that. It is on a layer of its own at the music's level (the music's volume, the duck and the cap as the piece's), 9 dB
under the lost life's own notes and sigh by their loudest 125 ms, alone and unducked, and follows a card (Game over) down. None in the
encore (its band is its own music), with the music off, or muted. `?listen` has it ("A life lost: …"), `hear.ts --check` lays it over
the loudest moment, and `--minute lives=1 dark=N` counts how often it lands on the beat and how often at the dark
(`apps/viking/tools/review/o121/after.md`). No rule of 0062 changes: the dip is as long and as deep. Undo: in `heard.ts`, `if (died) dipUntil = now
+ DIP` in place of the fall's block (order 79's dip, at once, without a fall).

## Context

Lars, 11 December 2026: "i like silksong for its score". After order 80 the score covered the game, but line 1's ten levels, Langkaia to
Gamle Oslo, all played one piece, a loop of 76.8 s: the sloppy player's good runs spend 684 s in them (the median of each level, its
page's body and routes), 8.9 times round the same loop, and a first visit two or three times that. Its harbour, its palace and
parliament, its snow and forest and its river all had the same five voices (`o120/before.md` §1 and §2). A level's piece was one block
from start to end: only a boss's layer and the encore's band answered play. The rare good moments of a level (a bench, a secret, the
bracteate) were marked by an effect alone (§3).

## Decision: line 1's moods by place (A1.3, A1.2-2, A1.5-3)

Line 1's piece keeps its 32 bars, its chords, its tempo (100 a minute), its bar lines and its sections (P A B P A'), so a boss's layer
meets every mood on the bar as before; every voice of every mood is written into its bars, and a mood is the voices that play
(`LINE1_MOODS`, `LINE1_MOOD_OF` in `game/score/line1.ts`, as line 2's `MOODS` and `MOOD_OF`). Each is told apart first by the voice that
carries the tune and the one that fills under it, and by its pulse:

| Mood | Places | The tune | Under it | The pulse | Why |
|---|---|---|---|---|---|
| the harbour | Langkaia, Akershus, Rådhuset | the soft voice (a triangle) | the pluck, in eighths (A) and quarters (B) | the bass on one and three, the tick on every beat | the piece as order 79 wrote it: the first place is where the theme was written to walk, and nothing right is changed |
| the city | Slottet, Stortinget | a fiddle (a sawtooth through a lowpass at 2.4 kHz, bowed quickly) | a court's pluck (a triangle and a square), in quarters | the bass, and the frame drum's rim on two and four: a march | the palace and the parliament: strings and a harpsichord's manner, a little ceremony |
| the snow and the forest | Holmenkollen, Nordmarka, Gamle Oslo | the glass (a struck sine ringing past its length, a high partial: a celesta's manner) | the still pluck (slower to die), in quarters | none: the drone alone under it | cold, high and sparse; the bass and the beat are left to the troll's stamp and tread and the plough's ticking and engine |
| the river and the hill | Akerselva, Ekeberg | a flute (a sine with its octave and a breath as it speaks) | the stream: the chord running in eighths through A, B and A' | the bass and the tick | water that runs and never stops |

All four are D Dorian (line 2's is the darker Aeolian), keep the drone's open fifth, and keep the motif where line 1's piece has it: the
tune's voice opens the A section with it and brings it back in A' (`score.test.ts`). Each differs from every other by two voices or
more. The order of line 1 now plays harbour, harbour, harbour, city, snow, river, snow, city, river, snow: never four levels in a row on
one mood, and the longest stretch of one loop in a row, walking line 1, is the harbour's three levels (216 s of good runs, 2.8 times
round), where it was all ten (684 s, 8.9 times round). The order's grouping was kept: item 0 gave no reason to change it.

## Decision: stems that thin and swell (A1.4-1)

A level's piece (line 1's four moods, line 2's three) plays as two stems on the bus, each on a layer of its own from the same origin:
its **floor**, the drone and the pulse (`FLOOR` in `heard.ts`: drone, bass, tick, rim; line 2's low drone, deep stroke, edge and drive),
and its **top**, the tune and what fills under it. The map's theme, the ending, the bosses' layers and the beds are one layer each, as
before. **What drives it: standing still.** When he has not moved more than 6 world pixels (`MOVED`) across or up and down for 4 s
(`STILL`) while he plays, the top goes down to nothing over a bar (2.4 s on line 1, 2.5 s on line 2), so the place's bed and its sounds
are heard when a player stops to look, or sits on a bench; as he moves on, it comes back over a bar. It never comes back sooner than a
bar after it went, never goes down again within eight bars of coming back (`AGAIN`, about 19 s), and comes back at once as a boss wakes
(the fight's music is never thin). While it is down its notes stop being scheduled once its fade is over, so it costs the voice cap
nothing. It reads his position and the boss's state, never writes them. Measured in a minute of the sloppy player's runs: the median run turns it 0 to 2 times a minute, at most 4 (`o120/after.md` §2).

**Chosen over** a stretch of a level marked as data (a tunnel, a quiet room): it would ask for a judgement in every level of what is
quiet, where standing still is the player's own choice and the same in every level. **Over** the top half down: Silksong's stems drop
out rather than dim, and at nothing the floor and the bed are clearly heard.

## Decision: three stingers (A1.4-2)

Item 0 counted every event in 215 minutes of the sloppy player's runs, all sixteen levels (`before.md` §3). Rare enough, and good: a
**bench first sat on** in a visit (0.3 a minute, in five levels), the **cheese** found, a life in a secret (0.1), and the **bracteate**
found for the first time (never on the runs' way: off every route). Not a flag (4.6 a minute, as often as a stomp), and not the gift,
which has its own sting since order 109. Each is a phrase of the theme on the music's bus (`game/score/stings.ts`), on the piece's next
beat, a bar at most:

- **rest**, a bench: the motif's close, F E D, home, on the soft voice over the open fifth: the music sits down with him;
- **secret**, the cheese: the motif's first bar quickly on the glass, D A G A, a call;
- **gold**, the bracteate: the theme's proud bar, A D C D, on the glass over the open fifth.

Every note is a D, E, F, G, A or C: in both lines' modes, so in the key of whatever plays. A stinger marks an event the screen already
shows with its own sound and never replaces it: it starts after the event's sound, under the duck that sound sets off, quieter than it
(6.6 to 9.7 dB under it by the loudest 125 ms of each, alone and unducked: the bench's, the cheese's life, the bracteate's gold), on a layer of its own at the music's level (the music's volume, not the effects'; none with the music off, under a card's
silence or as a boss comes on). The bracteate's needs one line in the first script: `state.gold`, how many were found for the first
time on this page (one found on an earlier visit is quiet, and plays none). Covered by `hear.ts --check` (each laid over the levels'
loudest moment).

## Decision: the listening page

`?listen` has line 1's four moods, each named with its places and its voices, each boss's layer over the snow's mood, line 1's music
over each bed in the mood its levels play there, and each stinger over the harbour's music every seven seconds. A bed at another hour
or in a weather is named by its own words (#424 item 6): "The forest by day (Nordmarka)", "Havna om natta, i snø (Langkaia, …)", never
the bed's own words plus an hour, which read "The forest at night: … (Nordmarka); by day".

## Not chosen

- **A section of its own for each mood**: the bosses' layers are written on line 1's bars (the motif in the bass in its bars of drone
  alone); a mood with other bars would move them. Timbre told the moods apart by two voices or more, which the order asks first.
- **Moods by the hour**: the beds follow the hour (ADR 0099); the music follows the place.
- **A stinger for a flag** (as common as a stomp) or a coin, a stomp, a jump (the order's rule).
- **A lost life heard as music** (the order's item 5, optional): not done; the dip stays as order 79 made it. *Done by order 121* (the note at the head).

## Every undo, in one line

- Line 1's moods: `LINE1_MOOD_OF` empty in `line1.ts` (every level of line 1 the harbour's, the piece as before).
- One mood: its entry out of `LINE1_MOOD_OF`.
- The stems: `stemmed` returning false in `heard.ts` (one layer, the piece as before).
- The thinning alone: `STILL` a large number in `heard.ts`.
- The stingers: `cue` never set in `heard.ts`; one: its event's line there. The bracteate's count: `state.gold++` out of `main.ts`.
- The listening page's bed names: the variant's words back to `${BEDS[k].words…}; ${told(…)}` in `listen.ts`.

## Consequences

- The first script grows by 11 bytes gzipped (53,112 to 53,123: `state.gold`); the score's file by 1,599 (11,808 to 13,407: the moods'
  bars and voices, the stems, the stingers); the listening page's by 683 (4,093 to 4,776).
- The bosses' layers, line 2's piece, the map's theme, the ending and the encore's tune keep their notes; Langkaia, Akershus and
  Rådhuset play line 1's piece as before, note for note, as two stems.
- `tools/hear.ts`: `--score` has the moods; `--check` lays each stinger over the loudest moment; `--minute` counts the top's turns and
  plays a bench and the cheese from a run's record; `hear/worst.json`'s alignment has the moods' keys.
- Lars judges it on his phone at `?listen` and in the levels (`docs/games/handbook/for-lars.md`, "Each place its own song (120)").
