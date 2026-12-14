# Order 93: the aspects it touches, scores proposed

The implementer's proposal, with the evidence; the lead moves the scores (ADR 0060). The scores before are
`docs/games/aspects/state.md`'s: A3 2.5 of 5 (target 4, confidence medium), A1 3 and A2 3. The evidence is the code (the kit's
`sfx.ts`, the viking page's `render/feel.ts`, `game/score/`), its tests (the kit's `sfx.test.ts`, `game/score/score.test.ts`,
`tools/hear.test.ts`) and the hear tool's measures in `before.md` and `after.md`. Nobody has heard any of it: the Pi plays nothing,
and every number is a model's (a phone as one channel +3 LU, its speaker as a Butterworth high-pass at 250 Hz). As the order says,
until a person has heard it on a phone, A3 stays under 3.

## A3 Mix & audio implementation: 2.5, proposed 2.5 (3 once heard on an iPhone; target 4; confidence medium, the same)

### A3.1 Mix balance, priority and voice budget
- **A3.1-1 (music under effects by design; effects never cut music voices): met, wider, with one exception.** Past the whole cap
  (24 at once) an effect now takes a sounding source, the lowest rank first (a bed's note, then a note's ornament, a music note only
  if neither sounds); before, it played over the cap (27 at once in Vigelandsparken). The effects over the music by their own band: a carve of 9 dB round a ducking sound's pitch, the coin with its octave. The coin over line 1's music 7.1 to 7.8 LU
  at the median, 4.5 to 4.9 at the lowest tenth (before 2.3 to 2.6, 0.6 to 0.9); over line 2's 1.3 to 1.8 at the lowest tenth
  broadband, 7.3 to 7.6 as a phone's speaker plays both (its frame drum under 250 Hz); every level's in `after.md`.
- **A3.1-2 (a cap with a stealing rule): met, from partly.** 24 at once (6 kept for effects); past the cap a new source takes the
  quietest, oldest sounding source of the lowest rank no higher than its own, faded over 10 ms (bed, ornament, music, world, his own
  and a boss's). Held by the kit's tests (the music takes the bed's notes, then the ornaments, never the music's own; a bed note with
  nothing of its rank or lower sounding is refused; effects past the whole cap take from the music and are never refused) and by a
  20-minute Akerselva run counting nodes (`hear.test.ts`: the cap never past; the places' 406 calls through 40 panners, a panner a
  call before; of 60 layers made, 3 still connected at the end). In a minute of every level and fight, played as the page plays it:
  at most 24 at once but in a taken source's 10 ms fade (before, 27 in Vigelandsparken: effects came over the cap). Before: a note
  past the cap was refused, an effect never, and the count walked every source per note.
- **A3.1-3 (ducking under key sounds): met, and by rank.** His own and a boss's 6 dB, the world's 4, a coin 1.

### A3.2 Loudness and dynamics
- **A3.2-1 (session loudness near the handheld target, -18 plus or minus 2): met in the model, from partly.** A minute of play as a
  phone plays it -16.8 to -17.8 LUFS in every level, -16.8 on the map, -18.0 in the encore (before -20.4 to -21.6); the fights
  -16.8 to -17.1.
- **A3.2-2 (nothing clips; true peak under -1 dBTP): met.** Every worst case under `--check` at -1.1 dBFS or under (the encore's).
- **A3.2-3 (a limiter on the master): met, as before**; it now takes 1 dB or more 0.3 to 1.1 % of a minute in a level, 2.6 % in the
  encore (before at most 0.65 %), at most 7.0 dB (before 5.1).
- **A3.2-4 (the loudness range suits noisy, small-speaker play): unknown, a person's.** The music's swing as heard 3.0 to 6.8 LU,
  as before (to 0.1 LU but Nordmarka's, whose music as written moved as much): unchanged by the mix, by design (no compressor on the
  music: it flattened the score's own shape, `after.md`). The duck pumps less: its dips under 1 dB 2 to 22 a minute in a level, from
  17 to 57.

### A3.3 Sync and latency
- **A3.3-1 (each sound on its step): met, as before.**
- **A3.3-3 (timed lines and visuals agree with the beat): met for the boss's end, from partly.** A beaten boss: its bars under at the
  blow, its drum struck on the blow, its fall on the next beat of the piece (held by `score.test.ts` for the three bosses). Back from
  the mound, the piece and the bed go on where they were, a held note from its place in the note (`resumed`, tested); before, each
  started a new note on its next attack.
- **A3.3-2 (output latency known or set): unchanged.**

### A3.4 Spatialisation
- **A3.4-2 (distance changes level): met, wider.** A place's distance takes his height (the places' `y`, held inside each map by test).

### A3.5 Audio controls
- **A3.5-2 (music and effects apart): met, from absent (G73).** The pause card's sound button is a choice of three (all, effects only,
  off), both languages; effects only silences the music, the beds and the places (the bus); remembered (`viking.music`, beside the
  site's own mute); `?debug&sound=`.
- **A3.5-1 and A3.5-3: met, as before.**

### A3.7 Phone speaker fit
- **A3.7-1 (the mix checked against a phone speaker's range): met in the model, from partly.** Every margin read as a phone's speaker
  plays both (over 250 Hz) beside the broadband one; the effects' booms under 150 Hz cut (they were the limiter's work).

### Why 2.5 and not 3
The order's rule: A3 under 3 until a person has heard it on a phone. On the evidence of the model alone it would meet the 3-anchor
and most of the 5-anchor (loudness in range with a limiter, a cap with stealing, ducking, music and effects apart); the 5-anchor's
last clause (a person confirms the mix is clear on a phone speaker in a noisy place) is the whole of what is unknown. Proposed: 2.5
now, 3 when Lars has played a level on his iPhone with the sound on and found nothing wrong (`for-lars.md`, "The mix (93)"), and 3.5
if the coins and the swans read over the music there.

## A1 Music: 3, no change proposed
The score is as written; only the carve under a ducking sound (an octave of the music 9 dB down for a moment) and the duck's depth
touch it. Whether the carve is heard as a flutter in the melody under a run of coins is a person's (`for-lars.md`, item 2). The
mound and a beaten boss in time are A1's too (the music's end on the beat), counted under A3.3 here.

## A2 Sound effects: 3, no change proposed
The coin brighter (an octave over it), the swan's hiss 3.5 dB louder; the booms under 150 Hz lighter on headphones. The bosses' voices
stand less over their fights by the broadband reading (the troll's growl 8.2 / 6.2 to 6.0 / 3.8, the plough's rev 6.9 / 4.7 to 5.0 /
3.1, the serpent's rear 10.1 / 4.8 to 8.4 / 3.1), as the effects' low cut takes their lowest notes; as a phone's speaker plays both,
the growl and the rev stand more (3.7 / 2.2 to 4.6 / 2.9; 3.0 / 0.8 to 3.4 / 1.5), the rear about as before. Nothing heard.
