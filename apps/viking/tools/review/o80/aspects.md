# Order 80 against the aspect map

For each aspect and sub-aspect the order names: what changed, with its evidence, and the score I would give it now against
`docs/games/aspects/model.md`'s rubric. The scores in `docs/games/aspects/` are the lead's to move; nothing there was edited. "Was" is
`state.md`'s score after order 79's review (a sub-aspect with no score of its own there: what `o79/aspects.md` proposed, in brackets).
Nobody has heard a note: where the rubric asks for a person's ear, the score stops short of where the code would put it.

| Aspect | Was | I would give | In a line |
|---|---|---|---|
| A1 Music and score | 2.5 | 3.5 | Every context scored, both lines and the three bosses distinct, a motif in five pieces, layers that follow the fights, a stinger, an ending; no stems that follow ordinary play, unheard |
| A1.1 Coverage | (4) | 4.5 | The ending now has its music; every scene music or a written, tested silence |
| A1.2 Composition and identity | (3) | 3.5 | The motif in the theme, both lines' pieces, the bosses' layers and the ending (held by tests); line 2's horn and frame drum say "older, further north"; memorable is Lars's ear |
| A1.3 Variety | (2) | 4 | Distinct music for the map, each line (line 2 in three moods), each boss, the ending and the encore |
| A1.4 Adaptivity | (1.5) | 3 | A layer per boss in on a bar and out with a fall; moods by level; a lost life dips; nothing yet follows ordinary play |
| A1.5 Transitions and loops | (3.5) | 4 | Every change on a bar or a beat or by a fade; the piece goes on after the mound; loops tested; unheard |
| A1.6 Fit with art and theme | (3) | 3.5 | The Viking line, the night and the sledge each have the music of their picture; a design question for Lars |
| A2 Sound effects, ambience and voice | 3 | 3 | Sounds of place on top of the beds; no hero voice, a silent pad, nobody has listened |
| A2.4 Ambience and soundscapes | (3) | 3.5 | Beds and, over them, things he can see calling now and then, near and to their side |
| A3 Mix and audio implementation | 2 | 2.5 | A duck under the key sounds, the music at its written level, places panned and by distance, a minute 2 to 3 LU louder, a cap of 24 voices; still under the handheld range, the duck over the pumping rule in fights, unheard on a phone |
| W2.5 Living world (sound) | (gap G67) | 3 | The world is no longer silent between events: gulls, trains, falls, crowds, a tram, the ship, now and then; nothing changes with the time of day |

## A1 Music and score: 2.5 to 3.5

- **A1.1-1 (must): met**, as after order 79; **A1.1-2 (should): met**, and now the ending too: where the card says a line is complete
  the theme plays once (`game/score/ending.ts`; `state.ending` in `showCard`, `main.ts`), tested ("the ending": once, across the map,
  never on a later visit). **A1.1-3 (nice): met** (ADR 0062's table, amended).
- **A1.2-1 (must): met in five places**: the motif opens the theme and line 1's piece; it is line 2's call at twice its length and its
  echo (`score.test.ts`, "the motif is its call"); the bosses' layers play it changed in the bare bars (stamped in the troll's bass,
  rolled in the serpent's wave); the ending is the theme, resolved. **A1.2-2 (should): partly**: the timbres are chosen (line 2: a horn's
  call, a frame drum, a drone an octave lower; the troll's stamp, the plough's tick, the serpent's swell); whether they say what they
  mean is Lars's. **A1.2-3 (must): met by rule**: written for the game, no borrowed tune (ADR 0050, 0052, 0062).
- **A1.3-1 (must): met**: distinct pieces for places (line 1, line 2 in three moods), bosses (three layers), the map (the theme) and
  the ending; the encore its own. **A1.3-2 (should): met by construction**: the lines differ in mode (Dorian, Aeolian), tempo (100,
  96), drone register (D3, D2), lead voice (the soft voice, the horn) and drum; the bosses in their drums, ostinati and falls.
- **A1.4-1 (should): met for the fights**: a layer adds as the boss wakes and drops as it is beaten or goes back to sleep (tested,
  "the bosses' layers"); line 2's moods follow the level; a lost life dips. Ordinary play (speed, danger, a chase) moves nothing.
  **A1.4-2 (should): partly**: the boss's fall is a stinger on the beat; the rune's card keeps its own notes; the ending marks the
  line. **A1.4-3 (nice): partly**: the dip after a lost life; Game over's silence; the fight's layer leaves and comes back on a bar.
- **A1.5-1 (must): met by test, unknown by ear**: line 2's loop (80 s) ends with nothing across its seam in each mood; each layer is
  one loop with its piece. **A1.5-2 (should): met**: a layer in on the next bar (it comes up to arrive there), out on a beat with its
  fall, down over the fade otherwise; the ending gives way to the map's theme after it; after the mound the piece goes on from where it
  was (tested). **A1.5-3 (should): partly**: 77 s and 80 s loops against levels of minutes.
- **A1.6-1 (must): a design question, answered on paper**: line 2 is older and further north for the Viking line; Gamlebyen's night
  has the drone and the call alone; Korketrekkeren's run has a running figure. **A1.6-2 (should): met** (as after order 79).

The 3-anchor is passed (music in every context, a theme, seamless loops) and several of the 5-anchor's marks are in (themes for both
sides and for places, a motif across pieces, stingers at events, transitions on the music's grid, failure handled), but stems do not
thin and swell with ordinary play and nobody has heard whether anyone would hum it. 3.5; if the lead holds it lower until Lars has
listened, the reason is the same as order 79's.

## A2 Sound effects, ambience and voice: 3 (unchanged); A2.4 Ambience: 3 to 3.5

- **A2.4-1 (should): met** (the beds, order 79). **A2.4-2 (nice): met for water and wind and people**: the falls, the brook, the
  fountains, the reeds, the flag, the crowds, the gulls and eiders, the T-bane, the tram, the ship's horn and creak, the torches
  (`places` in every level's definition; `game/score/places.ts`), now and then, louder as he comes near (the square of how near within
  360 to 900 px) and to their side. Weather and time of day still change nothing in them.
- A2 stays at 3: its "but" clause's other names stand (no hero voice, a silent pad, nobody has listened on a phone).

## A3 Mix and audio implementation: 2 to 2.5

- **A3.1-1 (must): met by design and measured**: the music under the effects, now with the duck (`o80/sounds.md`): a stomp 4.1 LU
  over Langkaia's music at the median (3.4 before), the bosses' growl 8.0, rev 6.8, rear 10.6 over their layers; a coin 2.1 (4.4
  before), the cost of the written level. **A3.1-2 (should): partly**: a cap of 24 sources at once (`VOICES_CAP`, tested), the music
  giving way to the effects, a note's doubling before the note; but by refusing at a note's start, not by stealing what sounds (`sounds.md`, "Voices at
  once"). **A3.1-3 (nice): partly**: the bus ducks under the key sounds (the kit's `DUCK`, tested to return to unity), counted, and
  within my rule out of a fight in four of five levels; over it in the fights and in Gamlebyen (`sounds.md`, "The duck").
- **A3.2-1 (must): partly**: a minute of play louder than after order 79 (`sounds.md`, "A minute of play"), still under -18 ± 2 as a
  phone plays it; the order's "stop short and say where" is taken: the rest needs about 3 dB more duck under every effect that must stay
  over the music, the coin first (20 to 40 a minute): pumping. **A3.2-2 (must): met**: no worst case at -1 dBFS with the music, a boss's layer and the bed under it (highest -1.6, the
  encore's tune, as before). **A3.2-3: met** (ADR 0061's limiter).
- **A3.4-1 (nice): met for the places** (panned to their side; the effects are not). **A3.4-2 (nice): met for the places** (by distance).
- **A3.7-1 (should): partly**: line 1's bass now has a harmonic a phone plays (`voices.ts`); the whole mix is not checked against a
  speaker's range by a render.

2.5, not 3: the 3-anchor's "music sits under effects" and "nothing clips" hold, the duck and panning are 5-anchor marks, but the level
is still under the handheld range, there is no voice cap, and nobody has heard it on a phone.

## W2.5 Living world: the sound side of G67

- **W2.5-1 (should): met for sound**: every level has one or two things that are heard without the player doing anything, tied to what
  is drawn there (gulls on Langkaia's jetty and Bjørvika's fence, the T-bane in Stortinget's tunnel, the falls on Akerselva, the crowd
  along Holmenkollen's outrun, the tram in Gamle Oslo, the Oseberg ship at Bygdøy, the torches in Gamlebyen). Sparse (a call every 4 to
  28 s by kind, never a loop), at most two at once (tested), never like an enemy or a pickup (no bell, splash, cheer or quack).
- **W2.5-2 (nice): absent**: neither the beds nor the places change with time of day or weather; line 2's night mood is the music's,
  not the place's.

G67 ("the world is silent") is answered in sound; W2 as a whole is the lead's to move (its picture side is unchanged).
