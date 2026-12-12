# Order 80, after: the score, completed

Built on branch `the-score` (from origin/main e3d645c, order 79 merged), 11 December 2026. Nobody has heard a note of it: the Pi plays
nothing. What can be counted is held by tests and measured by `tools/hear.ts`; what only an ear can judge is for Lars
(`docs/games/handbook/for-lars.md`, "The music, with sound on"). Before: `before.md`. The numbers: `sounds.md`. The aspect map:
`aspects.md`. ADR 0062 is amended (its row in `docs/adr/README.md` too).

## Each item

1. **The duck: done, the loudness aim stopped short (as the order allows).** A gain between the music bus and the master, the kit's
   (`DUCK`, `DUCKS`, `LIGHT` in `packages/pixelkit/src/sfx.ts`; opt-in by `duck` in `SfxOptions`, the viking page's `DUCKED` voices in
   `render/feel.ts`): -6 dB in 10 ms under the key sounds, held while they sound, back over 250 ms; a coin and the kit's stomp (a
   drum's throw) -2 dB; off in the encore, whose band is its own fight (`bus.ducks`). Not a compressor. By automation from a curve
   kept in JavaScript (cancel the future, set the value now, ramp), since Firefox has no cancel-and-hold; `hear.ts` models
   `cancelScheduledValues` (the past kept) and counts the duck's dips in `--minute`. The music is at its written level (`MUSIC = 1`).
   A minute of play is 2.0 to 3.0 LU louder in the levels (`sounds.md`), -20.9 to -21.6 LUFS as a phone plays it: about 3 LU short of
   -18. **Where it stops**: the rest needs the coin (20 to 40 a minute) ducked about 3 dB more, which by my rule pumps (dips of 3 dB
   or more more than 12 a minute, or a train of them longer than 2 s). Out of a fight the key sounds make 5 to 8 such dips a minute in
   four of the five levels measured, 14 in Gamlebyen (its enemies are stomped often); **in a fight 16 to 22**, over the rule, left
   because those are the sounds that must be heard there (`sounds.md`, "In the fights"). A second setting after the first measures
   took the kit's stomp to light, the hard landing out and the encore off (they made 27, 18 and 41). Margins before and after: a
   stomp 3.4 to 4.1 LU over the music at the median, a coin 4.4 to 2.1 (`sounds.md`). A cap: at most 24 sources at once (the fights
   reached 26), the music giving way (`VOICES_CAP` in the kit).
2. **The bosses' layer (G12): done.** One mechanism, three characters as data (`game/score/fights.ts`); a level names its own
   (`fight` in its definition). In on the piece's next bar as the boss wakes, out with a fall on a beat as it is beaten, the beaten
   sting over it; down at once if the boss goes back to sleep (a lost life). The motif comes back in it, changed. The bosses' growl,
   rev, rear and hiss duck the music and stand over the layer by 8.0, 6.8, 10.6 and 5.2 LU at the median (5.9, 4.2, 4.8 and 0.4 at the
   lowest tenth: the hiss is apart from the layer by pitch, not loudness). Tested ("the bosses' layers").
3. **Line 2's piece: done.** `game/score/line2.ts`: D Aeolian, 96, 80 s, three moods (below). Its own entry in the score's chunk.
4. **The fixes: done.** The long noise (a noise part over 0.5 s plays to its end on the bus's 4.3 s noise, looped: the encore's crash
   and the plough's rev; no change to any worst case, `sounds.md`); line 1's bass has a sine at four times its note (two octaves up,
   where a phone plays it: `voices.ts`); a layer at nothing is not scheduled (Game over's silence: tested); after the mound the piece
   goes on from where it was (tested; the bed starts again, it has no tune).
5. **A sound of place in every level (G67): done.** `game/score/places.ts` (sixteen kinds) and `places` in each definition (kind and
   x). All six the order required: gulls at Langkaia, the T-bane in its tunnel at Stortinget, the falls on Akerselva, the crowd at
   Holmenkollen, a tram in Gamle Oslo, the ship's creak at Bygdøy. The rest by reading (below). Sparse, bounded (`CAP` 2, tested
   over ten minutes of every kind at once), stated, panned and by distance, never like an enemy or a pickup.
6. **The ending: done.** `game/score/ending.ts`: the theme's eight bars on the map's voices at 60, ending on D major; once ever per
   line (`viking.ended`), where the card says the line is complete (tested); on `?listen`. Then silence and the map's theme.
7. **Docs: done.** ADR 0062 amended and its row; the HANDOVER's order 80 section; `apps/viking/docs/DESIGN.md` (13, the score
   completed); `for-lars.md` (what to listen for on `?listen`, at a boss, at the ending, the duck); `start-here.md`'s table;
   `roadmap.md` (in flight); `lessons.md` (three); `resources.md` (a row); `o80/` here.

## The new music, in a musician's words

**Line 2's piece.** A slow processional in D Aeolian, 96 to the quarter, 4/4, 32 bars (80 s). Four bars of a low open fifth (D2 and
A2, bowed, an octave under line 1's drone) and a frame drum, a deep stroke on one and three and the rim on the and of four. Then the
call: the theme's motif in augmentation, half notes and quarters, on a horn (a sawtooth through a lowpass that opens slowly) in the
fourth octave, D, A, G A, F held into E, D, over i, VII, VI, i (D minor, C, B flat, D minor) and a harp in quarters; then its echo an
octave up on the whistle, quieter, over the same four chords. The B section gives the soft voice a stepwise answer in the fifth octave
over B flat, C, D minor, A minor, B flat, C, G minor, D minor, with the drum turned to three, three and two; four bars of drone and drum;
then A': the call and its echo in canon two bars apart, closing B flat, C (VI, VII), back to D minor, the last half bar silent. By day
the harp; on the sledge run (Korketrekkeren) a running figure in eighths instead and the rim on every off-beat; at night (Gamlebyen)
only the drone, the deep drum, the call, its echo and the answer, room for the serpent.

**The bosses' layers**, each in its piece's key, tempo and bars, from its next bar line. The troll (over line 1's piece, Nordmarka): a
low stamp on one and three, a tom pickup at the end of every fourth bar, a stamping bass on the chord's root (long, short short, long),
the motif stamped in the bass where the piece is the drone alone; it falls with a deep sine drop and a long cymbal. The plough (line
1's, Gamle Oslo): a ticking hi-hat of noise in straight eighths, accents on one and three; an engine in eighths on the root and fifth
(square, with a triangle an octave up); a clank on the and of two and four; it falls with a motor running down and a cymbal. The
serpent (line 2's night, Gamlebyen): a rolling low tom in three, three and two, a swell of the sea every two bars, a held triangle
rolling up and down the chord (the motif rolled where the piece is the drone alone); it falls with a long swell and a cymbal.

**The ending.** The theme's question and answer on the map's chamber voices (the soft voice, a pluck in quarters, the drone's open
fifth) at 60 to the quarter; the bowed line joins for the answer; the eighth bar is D major, held (a Picardy third: the melody's D, the
pluck D F sharp A, the bow on F sharp, the whistle on the high D); a ninth bar lets it ring out. 36 s.

**The places**, one or two a level: gulls on Langkaia's jetty and its buoy, and on Bjørvika's fence; eiders off Akershus; sparrows at
Rådhuset and in Vigelandsparken; the flag over Slottet; the crowd along Holmenkollen's outrun and its flag; the falls on Akerselva
(four); a loon on Sognsvann in Nordmarka; the T-bane far down Stortinget's two tunnels; a ship's horn on the fjord below Ekeberg and
off Bjørvika; the tram in its curve in Gamle Oslo; the Oseberg ship's creak at Bygdøy; the fountain in Vigelandsparken; the brook and
the coal tits on Korketrekkeren; the reeds at Østensjøvannet; the torches in Gamlebyen; the crowd in the encore.

## The measures

- **Tests**: the viking suite 753 pass (735 on origin/main), and with `REACH=classic` (its one failure in that run, the worst-case
  test's list of score keys, fixed after and passed alone with `REACH=classic`); the kit 185, the maze 269, the front page 18, qr 23:
  all pass. The kit's own sound tests 14 (the duck's two and the cap's new).
- **Types**: `tsc --noEmit` clean inside each of the five apps and two packages, and from the root (`-p <dir>/tsconfig.json`).
- **Build**: `bun run build` from the root clean (every app).
- **Sizes** (gzip, against origin/main e3d645c): the first script 58,000 bytes (57,925; +75, under 58,500); the score's chunk 9,432
  (4,774; +4,658: line 2's piece, the fights, the ending, the places); `feel` 72,211 (71,299; +912: the kit's duck, cap and pan, the
  ducked voices); `listen` 2,878 (2,251; +627); each level +16 to +38 (its `places` line, and `fight` on three); the rest within ±4.
  All of the viking page's scripts 446,610 (439,968; +6,642).
- **The front page**: 28 of 28 pictures byte-identical (`frontgate.sh`, on the final build); `apps/landing` untouched (`git diff origin/main -- apps/landing` empty).
- **Run files**: the sloppy player's 2,040 runs a set (17 levels, seeds 201 to 260 at ±2 and ±4), classic, snappy and snappy on its own
  routes: byte-identical to order 79's (`md5.txt` in each set). Checked before the cap's last change, which is in the kit's music bus
  alone (no rule, no step reads it).
- **The maze**: its runs identical to origin/main's archive (both pointers, every level), its ghosts byte-identical, main's ghosts
  replayed on the branch all reach the finish.
- **Order 51's walk**: 380 pictures (190 by day, 190 under each level's sky), 380 byte-identical to order 79's.
- **LEVELS.html**: `tools/facts.ts` writes it unchanged.
- **`?listen`**: the page in both languages (pictures in the scratch folder's `shots/`), every new item listed.
- **`hear.ts --check`**: green, none at -1 dBFS; the highest the encore's tune with its effects, 0.8332 (-1.6 dBFS), as before; each
  boss's level with its layer 0.7785 to 0.8083 (`sounds.md`, "The worst cases").
- **Loudness, a minute of play** (`--minute`, 20 runs a level; as a phone plays it, +3 LU): Langkaia -26.3 to -23.9 LUFS, Nordmarka
  -27.0 to -24.0, Gamle Oslo -26.6 to -24.2, Gamlebyen -26.6 to -24.6, Korketrekkeren -26.7 to -24.5, the encore -24.0 unchanged, the
  line map -27.8 to -23.8. The fights' minutes -23.5 to -23.6. Peaks at most -1.8 dBFS (the troll's fight).
- **Margins** (K-weighted 50 ms, at the median and the lowest tenth): a stomp over Langkaia 3.4 / 2.3 LU before, 4.1 / 2.3 after; a coin
  4.4 / 3.3 before, 2.1 / -0.1 after; a stomp over Bygdøy 7.0 / 1.6; the growl 8.0 / 5.9, the rev 6.8 / 4.2, the rear 10.6 / 4.8,
  the hiss 5.2 / 0.4 over their fights.
- **The duck's dips** of 3 dB or more a minute (median): Langkaia 5, Nordmarka 8, Gamle Oslo 5, Gamlebyen 14, Korketrekkeren 6, the
  encore none; the fights 22, 19, 16.
- **Voices at once**: the pieces 10 to 13; a level's minute 18 to 22; a fight's music alone 19 to 21 as written, 18 with the cap; a
  fight's minute 26 before the cap, 24 with it (25 at one moment of Gamlebyen's, in 20 runs).
- **Suite time** (the viking suite alone, in turn, the same hour): origin/main 255.6 and 256.0 s, the branch 256.6 s (+0.6 s). The
  branch's first run (244.1 s) and its `REACH=classic` run (255.9 s) had the failure above, which ends that test before its check.

## WAVs

In `~/.cache/claude-scratch-larshansen/o80/wav/` (mono, 44.1 kHz, as the page's synth renders them):
- line 2's piece twice round: `line2.wav` (by day), `line2-run.wav` (the sledge), `line2-night.wav`;
- each boss's layer over its piece and bed, in at 4 s, beaten at 40 s (its fall, then the piece alone): `fight-troll.wav`,
  `fight-plough.wav`, `fight-serpent.wav`;
- the ending: `ending.wav`;
- a minute each, the median run with everything (effects, the duck, the music, the bed, the places): `minute-langkaia.wav`,
  `minute-gamlebyen.wav`, and Nordmarka's fight (from six seconds before the troll wakes): `minute-nordmarka-fight.wav`; also
  `minute-nabolaget-fight.wav`, `minute-gamlebyen-fight.wav`, `minute-korketrekkeren.wav`, `minute-nordmarka.wav`,
  `minute-nabolaget.wav`, `minute-encore.wav`, `minute-kart.wav`;
- the places' calls one after another: `places.wav` (at their level before `NEAR`; add 6 dB); order 79's files again at the written
  level (the theme, line 1, the beds, line 1 over each bed).

## For Lars, short

1. `?listen`: line 2 in its three moods; does it belong to the Viking line?
2. `?listen`: each boss's layer, then its fall. Does each sound like its boss? Is the fall a win?
3. `?listen`: the ending. Home, or too sweet?
4. Play Langkaia with sound on: is the music too loud now? Do you hear it dip under a stomp ("breathing")?
5. Fight the troll (Nordmarka) with sound on: the music dips most there. Pumping, or the fight's punch?
6. `?listen`, the places: does any sound like something to react to?

## Every undo, in one line

- The duck: `duck: false` in `SFX_OPTS` (`render/feel.ts`); with it, `MUSIC = 10 ** (-4 / 20)` in `heard.ts` (order 79's level).
- The music's level alone: `MUSIC` in `heard.ts`.
- The coin's light duck: `"coin"` out of `LIGHT` (the kit's `sfx.ts`); the kit's stomp the same.
- The duck in the fights only: `bus.ducks = !s.def.music && !fight` in `heard.ts`; the encore ducked again: `bus.ducks = true`.
- The hard landing ducked again: `"thud"` back in `DUCKED` (`render/feel.ts`).
- The cap: `VOICES_CAP.all` a large number (the kit's `sfx.ts`); a bus note's stop: `end` back to `t + dur + 0.02` in `tone`, and
  `top + fall + 0.02` in `held`.
- Line 2's piece: `LINE2_LEVELS` empty in `line2.ts` (line 2 plays line 1's again); a mood: its entry out of `MOOD_OF`.
- A boss's layer: its `fight:` line out of its level; all three: `fight` read as undefined in `heard.ts`.
- The ending: `state.ending = 0` in `showCard` (`main.ts`).
- A level's places: its `places:` line; all of them: `where` read as undefined in `heard.ts`; their level: `NEAR = 1`.
- The pan: the `pan` argument out of the places' `play` in `heard.ts` (the kit then makes no panner).
- The long noise: `far` false in the kit's `hiss`.
- Line 1's bass harmonic: its last part out of `bass` in `voices.ts`.
- Not scheduling at zero: `p.layer.level > 0 &&` out of `heard.ts`. Going on after the mound: `left` never set in `heard.ts`.
- The hear tool's score through the page's player: a run without `track` (or `score=0`); the check's new references: `git checkout`
  the old `hear/worst.json`.

## Departures and doubts

- **The loudness aim stopped short** by about 3 LU as a phone plays it, by the order's own rule; `sounds.md` has the duck's counts.
  The coin pays for the written level: 2.1 LU over the music at the median, level with it at the lowest tenth (4.4 and 3.3 before).
  If that is too little by ear, `MUSIC = 10 ** (-2 / 20)` is the middle (not measured).
- **A boss's fall is not always on the very next beat**: what the player has scheduled (half a second ahead) cannot be taken back, so
  the fall goes on the first beat not yet scheduled: 0.05 s to half a second and a beat after the blow, under the beaten sting.
- **The order named the serpent's "hiss"**; I measured the rear and the hiss. The hiss is weak by loudness at the fight's loudest tenth
  (0.4 LU), apart by pitch.
- **One piece, three moods** rather than three pieces (the order allowed it); **four beats a bar, not a new metre** (ADR 0062 says why).
- **Places by reading**: Holmenkollen has two kinds (the crowd and the flag), Akerselva four falls of one kind, Gamlebyen three torches.
  None in the maze (silent, ADR 0007). The line map has none.
- **The places are 6 dB over their parts as written near him** (`NEAR = 2`), decided after measuring them 13 LU under the music.
- **The places are not in `--check`** (they come and go; the check plays loops): at their loudest they read 10 LU under the music, and
  `--minute` (which has them) peaks at -2.2 dBFS at most in the levels.
- **The ending plays across the card's way to the map** and the map's theme waits for it; it is not heard again even on `?debug`
  (only `?listen`). A phone whose storage is refused will hear it at every completion.
- **The duck pumps in the fights by my own rule** (16 to 22 dips of 3 dB a minute, the music down 13 to 19 % of the time): left,
  because the dips are the fight's key sounds, which must be heard over the layer; one line takes the duck out of fights.
- **A cap the order asked for if over 24**: the fights reached 26, so `VOICES_CAP` (the music gives way, the effects never). It costs
  the fights' music alone 2, 12 and 14 sources a minute (the troll's of 720, the plough's of 1102, the serpent's of 614), mostly a
  doubling an octave up; twice a minute the plough's engine loses a downbeat. It holds 24 but for one moment of 25 in Gamlebyen's
  fight in 20 runs (seven effect sources over a full bus). Keeping 5 instead of 6 costs the music 1, 2 and 5, and measured 25 and 26.
  With it, a bus note's source stops where its sound ends (20 ms later before): inaudible (-80 dB), but every bus note changes.
- **The duck's second setting came from measuring**, not from ear: the kit's stomp light and the hard landing out (they made Gamle Oslo
  and Gamlebyen pump), the encore off (its band pumped under Loki's blows).
- **Doubts** for an ear: whether the horn call is noble or comic; whether the troll's stamp is too loud (its fight's momentary -17.3,
  the loudest thing in the score); whether the duck is heard as breathing; whether the gulls are too often.

## Found and not fixed

- A boss's fall lands up to half a second and a beat after the blow (what is scheduled cannot be taken back): `beatFight` in
  `game/score/heard.ts`. A shorter look-ahead for the layer alone would tighten it.
- After the mound the piece goes on from where it was, but a note that began before that point (a held drone, a call's long note) is
  not heard until its next attack: `start` with `at` in `heard.ts`.
- After the mound the bed starts again from its first event (it has no tune to lose): `heard.ts`.
- In the fights the duck dips 3 dB or more 16 to 22 times a minute (`sounds.md`): by my own rule that pumps; left, because the dips
  are the fight's own sounds (the boss's voice, its blows, the cannon) and a lighter duck there would cost their margins over the
  layer about 4 dB (by the arithmetic, not measured). A per-sound depth (a map of voices to depths in `SfxOptions.duck`) would let the boss's own voice keep -6 and the rest go light.
- The serpent's hiss stands only 0.4 LU over its fight at the loudest tenth (apart by pitch): `hiss` in `render/feel.ts`, `serpent` in
  `game/score/fights.ts`.
- The coin stands 2.1 LU over the music at the median (4.4 before): `MUSIC` in `heard.ts`, `LIGHT` in the kit's `sfx.ts`.
- A minute of play is about 3 LU under the handheld -18 as a phone plays it (`sounds.md`).
- The cap refuses at a note's start rather than stealing what sounds (an effect over a full bus can pass 24 for its length), and among
  the music's notes it prefers none (the call gives way as readily as a drum, the newest first): `busyAt` and the layer's `play` in
  the kit's `sfx.ts`.
- The cap keeps a list of every source on a page with a bus and walks it at every bus note (forgetting the stopped ones): fine at 24,
  linear in what sounds: `sounding` in the kit's `sfx.ts`.
- The kit makes a stereo panner for every panned note and never disconnects it (the browser collects it when its source ends): the
  layer's `play` in `sfx.ts`.
- The places do not follow his height: a gull on the jetty is as near from the water under it: `hearPlaces` in `game/score/places.ts`.
- A place's first call waits at least 30 % of its least wait after a level opens; a level crossed faster than that near a place never
  hears it: `hearPlaces`.
- The places and the beds do not change with weather or time of day (W2.5-2): `places.ts`, `beds.ts`.
- Line 2's mood is by level, not by the sky: Bjørvika's evening plays the day's: `MOOD_OF` in `line2.ts`.
- `?listen`'s fights take their tempo as a number (100, 96), not from the piece: `listen.ts`.
- The ending is kept per phone (`viking.ended`), not per player; a phone that refuses storage hears it at every completion: `store` in
  `heard.ts`.
- `heard.ts` keeps its state in the module (one scene, one music): the hear tool drives it one run at a time; two synths in one
  process would fight over it (`heardInto` in `tools/hear/score.ts`).
- `defOf` in `tools/hear/score.ts` reads `bed`, `fight` and `places` from a level's source by pattern: a definition written over
  several lines would be missed silently.
- `--minute`'s duck counts divide by the run's length by index after leaving out runs without a duck gain; with every run ducked that
  is right, otherwise off by one: `hear.ts`, "--minute".
- The places are not in `--check` (they come and go; the check plays loops): `check` in `hear.ts`.
- `--check`'s keys join a level's ids with `+`, so a boss level's key repeats its piece (`line1+line1+troll+forest`): `scoreFiles`.
