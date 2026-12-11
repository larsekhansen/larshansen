# Order 79 against the aspect map

For each aspect and sub-aspect the order touches: what changed, with its evidence, and the score I would give it now against
`docs/games/aspects/model.md`'s rubric. The scores in `docs/games/aspects/` are the lead's to move; nothing there was edited. "Was" is
`state.md`'s score. Nobody has heard a note of it: where the rubric asks for a person's ear, the score stops short.

| Aspect | Was | I would give | In a line |
|---|---|---|---|
| A1 Music and score | 1 | 3 | Music or a recorded silence in every scene, a theme whose motif returns, loops without a seam by test, fades; no boss layer, no ending, line 2 borrowing line 1's piece, unheard |
| A1.1 Coverage | (1 scene of 17) | 4 | Every level and the map have music, the maze a written and tested silence, the cards decided one by one; the ending waits for order 80 |
| A1.2 Composition and identity | (one piece, no motif) | 3 | A theme in D Dorian, a two-bar motif in two pieces (held against the ADR by a test), timbres chosen; memorable or not is Lars's ear |
| A1.5 Transitions and loops | (cuts; seam unknown) | 3.5 | No hard cut anywhere (a bus of ramps); loops end with nothing across their seam (tested); 67 s and 77 s loops; not heard |
| A2 Sound effects, ambience and voice | 2.5 | 3 | A bed for every place; the 3-anchor's "no ambient beds" is gone; no hero voice, nobody has listened |
| A2.4 Ambience and soundscapes | 0 | 3 | Eight beds, every level and the encore named one; no weather or time of day in them, unheard |
| A3 Mix and audio implementation | 2 | 2.5 | Music under the effects by design and measured, a minute 2 to 3 LU louder, fades everywhere, the page hidden handled; still under the handheld range, no duck, no separate volume |

## A1 Music and score: 1 to 3

- **A1.1-1 (must): met.** Every level scene has music (line 1's piece in all sixteen, `pieceOf`, `apps/viking/src/game/score/heard.ts`;
  the encore its tune), the map the theme; the maze's silence is ADR 0007's and ADR 0062's, and held by a test (`score.test.ts`, "the
  player": going away ends the music and the bed). **A1.1-2 (should): met**: the line map has the theme; each card is decided (ADR
  0062, "Under a card": the rune's card under, Game over out, the pause held, a broken step out). **A1.1-3 (nice): met** (written and
  tested). **A1.1-4: met**: no place without either.
- **A1.2-1 (must): met.** The motif (`D5 A5 G5 A5 F5 E5 D5`) opens the theme and line 1's piece's A section and returns ornamented in
  its A'; `score.test.ts` ("the motif") finds it in both and in the ADR's list. **A1.2-2 (should): partly**: the timbres are chosen
  for the calm side (a fiddle's open fifth as a drone, a plucked line, a soft voice, a whistle; the glam side keeps its band); whether
  they say Oslo is a design question for Lars. **A1.2-3 (must): met by rule** (ADR 0050, 0052; nothing borrowed, written for the game).
- **A1.3-1 (must): partly**: three pieces (the theme on the map, line 1's piece, the encore's tune); no piece for the bosses, line 2 or
  the ending (order 80). **A1.3-2: absent** (line 2 and the bosses sound like line 1).
- **A1.4: little.** A lost life dips the music (`DIP`, 1.6 s), the rune's card lowers it; no layers that follow play outside the encore.
- **A1.5-1 (must): met by test, unknown by ear**: every loop is the length it says, every note ends inside it, the last half bar is
  silent (`score.test.ts`, "every loop"). **A1.5-2 (should): met**: the bus only ramps (`fader`, `packages/pixelkit/src/sfx.ts`; the
  kit's test "the music bus"), the encore's tune included. **A1.5-3 (should): partly**: 76.8 s against a scripted level of 40 to 80 s,
  but a person takes minutes; the bars of drone and pulse alone are there so it can go round several times.
- **A1.6-2 (should): met**: the calm side now has a score of its own, written as seriously as the loud side's.

The 3-anchor asks for music in every main context, a recognisable theme and seamless loops, with few pieces and little that answers
play: that is where it stands, but a person has not heard whether the theme is recognisable. If the lead holds it at 2.5 until Lars has
listened, that is fair.

## A2 Sound effects, ambience and voice: 2.5 to 3; A2.4 Ambience: 0 to 3

- **A2.4-1 (should): met**: every level and the encore have a bed (`bed` in each definition; `score.test.ts`, "the beds", reads each
  file), eight kinds (`apps/viking/src/game/score/beds.ts`): the harbour, a street, the tunnels, snow, the forest at night, the river, a
  park, a lake. **A2.4-2 (nice): partly**: wind, water and a river are heard; weather and time of day do not change them (Gamle Oslo's
  snow is the same bed by night as Holmenkollen's by day).
- The 3-anchor's "but" clause named "no ambient beds"; that one is gone. The others stand (no hero voice, a silent pad, nobody has
  listened on a phone), so A2 sits at 3, not over it.

## A3 Mix and audio implementation: 2 to 2.5

- **A3.1-1 (must): met by design and measured**: the music 4 dB under its pieces as written (`MUSIC`, `heard.ts`) and the beds under
  the music; a stomp's loudest 50 ms stands 3.1 LU over the music's median 50 ms, a coin's 4.2 (`o79/sounds.md`). Effects never cut a
  music voice (the bus is a separate gain). **A3.1-2: absent** (no cap; the most sources at once in a minute of play is 19).
  **A3.1-3 (nice): absent** (no duck; it is how the two aims below would both be met).
- **A3.2-1 (must): partly**: a minute of play now reads -23.3 to -24.0 LUFS as a phone plays it in the levels (from -25.1 to
  -26.2), the map -24.8 (it was silent); still under -18 ± 2 (`sounds.md`, "Two aims, one number"). **A3.2-2 (must): met**: the worst cases with the music and the bed under each, none at -1 dBFS (highest -1.6).
- **A3.5-2 (should): absent** (the sound button mutes all; a music volume is noted for later). **A3.6-3 (should): met for the music**:
  hidden, the music and the bed go down; a pause holds them; the context resumes where it was.
