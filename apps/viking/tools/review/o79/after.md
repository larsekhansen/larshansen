# Order 79, after: a theme, and the sound of places

Built on branch `a-theme` (from origin/main 3c18940), 11 December 2026. Nobody has heard a note of it: the Pi plays nothing. What
can be counted is held by tests and measured by `tools/hear.ts` (the real code in a pretended Web Audio); what only an ear can judge is
for Lars (`docs/games/handbook/for-lars.md`, "The music, with sound on"). Before: `before.md`. The numbers: `sounds.md`. The aspect
map: `aspects.md`.

## Each item

1. **ADR 0062, "The score": done.** Scene by scene where music plays and where silence is meant, what each card does, where the theme
   returns (with the motif's notes, which a test reads), the order of loudness, the audio clock; every undo in one line.
2. **The theme: done.** `apps/viking/src/game/score/theme.ts`, as data; the map plays it (`pieceOf`, `heard.ts`). Below in a musician's
   words.
3. **Line 1's piece: done.** `line1.ts`, played in all ten of line 1's levels and, until order 80, line 2's six. At Bygdøy and
   Vigelandsparken it sits well enough as a stand-in: both are daytime, calm places, and the piece is calm; at Gamlebyen (night,
   the serpent) and Korketrekkeren (a sledging run) it is calmer than the place, which order 80's own piece should answer.
4. **The bus, the fades, the clock: done.** The kit's music bus (`Bus`, `Layer`, `FADE` in `packages/pixelkit/src/sfx.ts`), opt-in
   (`music: true` in the viking page's `SFX_OPTS` only): every change of level is a ramp of 0.3 s; a level starting, a card, a lost life,
   the map, the mound, the page hidden. The encore's tune goes through a layer of it (its notes, layers and clock unchanged; where it
   stopped dead it now goes down over 0.3 s). The score keeps the audio clock, half a second ahead, so order 78's hold stays on while it
   plays. The pause brings the bus down over 0.3 s, then holds the context; Resume brings it back where it was. The sound button mutes it
   with the rest (muted, nothing is scheduled: tested in the kit and in the player).
5. **Beds: done.** Eight kinds (`beds.ts`), each level naming its own (`bed` in its definition): below, a line each.
6. **Loudness: done as measured, the aim partly.** The music 4 dB under its pieces as written, so that the effects stand over it while
   they sound; a minute of play in the levels -23.3 to -24.0 LUFS as a phone plays it (from -25.1 to -26.2), the map -24.8 (it was silent). The
   handheld -18 to -16 is not reached: with the effects where ADR 0061 put them, the music would have to be as loud as a stomp to get
   there (`sounds.md`, "Two aims, one number"). No peak at -1 dBFS in any worst case with the music and the bed under it.
7. **`?listen`: done.** `src/listen.ts`, its own chunk, fetched only under `?listen` (by the score's file, never the first script): a
   plain list in both languages, each item with Play and Stop: the theme, line 1's piece, each bed, Loki's tune, line 1's piece over
   each bed, Loki's tune over its lake. It plays through the page's own bus at the game's level; while it plays the game's own score is
   silent; a button presses the page's own sound switch (the header's is under the list). Pictures: `~/.cache/claude-scratch-larshansen/o79/shots/`.

Docs: ADR 0062 and its row; HANDOVER's order 79 section; `DESIGN.md` (the parts table, "What just happened" item 12, the pause, the
encore's tune); the handbook's `for-lars.md` (the listening page and what to listen for), `start-here.md` (the table), `roadmap.md`
(in flight), `lessons.md` (three), `resources.md` (the tools).

## The theme, in a musician's words

**D Dorian** (D E F G A B C), 4/4. Chosen because Dorian is a minor mode with a major sixth: the minor third (F) gives the wistful
colour, the raised sixth (B) the lift that makes it proud rather than sad, and over a drone on D and A (a fiddle's open strings) it
sounds old without sounding like any tune. The key puts the melody between D5 and D6 (587 to 1,175 Hz), where a phone's speaker is
at its best.

**Eight bars**, a question of four and an answer of four:

| Bar | Chord | Melody | |
|---|---|---|---|
| 1 | Dm (i) | D5 (q) A5 (q.) G5 (e) A5 (q) | the motif: up a fifth, a turn |
| 2 | Dm | F5 (q.) E5 (e) D5 (h) | down by step to the tonic |
| 3 | Em (ii) | E5 (q) B5 (q.) A5 (e) B5 (q) | the motif a step up, to the Dorian sixth |
| 4 | C (VII) | G5 (q.) F5 (e) E5 (h, mordent) | down to the second: the question |
| 5 | Dm | A5 (q) D6 (q.) C6 (e) D6 (q) | the motif from the fifth to the high tonic: the proud bar |
| 6 | G (IV, the Dorian major) | B5 (q.) A5 (e) G5 (h, mordent) | |
| 7 | Am (v) | A5 (q., a mordent leaning on G#) G5 (e) F5 (q) E5 (q) | down by step |
| 8 | Dm | D5 (whole, mordent) | home |

**The motif** is bars 1 and 2: `D5 A5 G5 A5 | F5 E5 D5`, quarter, dotted quarter, eighth, quarter | dotted quarter, eighth, half. It
can be whistled alone. The ornaments are mordents (the note, the one below, the note, in a quick 0.07 s): on A they lean on G#, the
folk fiddle's high fourth, the only note outside the mode, and only there.

**The line map's arrangement** (72 a minute, 20 bars, a loop of 66.7 s): bar 1 the drone alone (D3 and A3, a bowed open fifth: a
sawtooth through a lowpass at 650 Hz, a second's swell); bar 2 the pluck joins (a triangle with a quiet sine an octave up, decaying
in 0.9 s; root, fifth, third, fifth in quarters, C4 to C5); bars 3 to 10 the theme in a soft voice (a triangle, a gentle 30 ms
attack, D5 to D6) over the pluck and the drone. **The second time round** (bars 11 to 18) it changes three ways: the melody an octave
up on a whistle (a sine, D6 to D7), a bowed counter-line where it was (a sawtooth through 1.6 kHz, half and whole notes between E5 and C6,
moving against the tune), the pluck in eighths, and the drone opening up (its lowpass at 1.3 kHz: brighter, the same notes). Bars 19
and 20 a coda of drone and pluck over G and then A minor, which leads back to the D minor the loop starts on; its last half bar is
silent, so nothing sounds across the seam.

## Line 1's piece, in a musician's words

**D Dorian, 4/4, 100 a minute, 32 bars, a loop of 76.8 s**: the theme at a walking pace.

| Bars | Section | What plays |
|---|---|---|
| 1-4 | P | the drone (D3 and A3, struck every four bars) and the pulse alone |
| 5-12 | A | the theme, plain (no ornaments), the pluck in eighths; its last bar climbs A5, B5 toward the B section |
| 13-20 | B | an answering phrase: down by step from the high C in sequence (C6 B5 A5 G5, A5 G5 F5 E5, G5 F5 E5 D5, then E5 held), over F, Dm, C, Am; the second time climbing F5 G5 A5 B5 over G to a held A (with the mordent on G#) over Am; the pluck in quarters |
| 21-24 | P | the drone and the pulse alone again |
| 25-32 | A' | the theme with its ornaments; bar 31 turns home a bar early (A5 G5 F5 D5 over Dm), bar 32 an E over C that leads back to D minor, the last half bar silent |

**The pulse**: a soft bass on the chord's root on beats one and three (a triangle with a quiet square for a phone's speaker, C2 to
A2, half a second), and a quiet tick of noise on every beat (30 ms, filtered 9 to 5 kHz, louder on two and four). **The voices**: the
soft voice (melody, C5 to D6), the pluck (C4 to C5), the drone (D3, A3), the bass (C2 to A2), the tick. No two voices are ever in one
register at once (held by a test).

## The beds, a line each

| Bed | Where | What it is |
|---|---|---|
| harbour | Langkaia, Akershus, Rådhuset, Bygdøy, Bjørvika | a low sea (noise through 420 Hz) and a thin steady wind (a band at 2 kHz); seven waves swelling to 1 kHz and six small laps against stone in a 29 s cycle; no gusts (Ekeberg's and Bjørvika's gusts push him, so a gust is never in a bed) |
| street | Slottet, Gamlebyen | the city's low hum (300 Hz) and a mid band (750 Hz); four cars passing (5.5 s swells to 1.4 kHz) and three slower in 31 s |
| tunnel | Stortinget | deep air under the city (200 Hz) and a band at 480 Hz; three very slow swells in 33 s; nothing like a train |
| snow | Holmenkollen, Gamle Oslo, Korketrekkeren | wind in trees and snow: a wide band at 800 Hz and a low floor; five gusts of wind in the trees (to 2.2 kHz) and two hisses of blown snow in 34 s |
| forest | Nordmarka | night air in the spruces (600 Hz); three slow swells and, once in 37 s, an owl far off (three soft hoots at about 392 Hz) |
| river | Akerselva | running water: bands at 550 Hz and 2.4 kHz, twenty small burbles and two swells in 23 s |
| park | Ekeberg, Vigelandsparken | still air; in 36 s three two-note bird calls near 4 kHz, two quick trills of five, two rising chirps, two soft breaths of wind |
| lake | Østensjøvannet, Middelalderparken (the encore) | small waves (450 Hz and a little air at 1.2 kHz), ten little swells in 32 s, two pairs of high peeps and two calls in the reeds; no quack, no hiss (the swans honk and hiss) |

The line map has no bed: it is a diagram, and the theme is its place.

## The measures

| Measure | Result |
|---|---|
| `bun test`, four packages | viking 735 pass (723 on main: +12, the score's and the hear test's), the kit 182 (177: +5, the bus), the maze 269, the front page 18; 0 fail |
| `REACH=classic` | viking 735 pass, 0 fail (263 s) |
| `tsc` | clean inside every app and package and from the root (`-p` each; TypeScript 5.9.3) |
| `bun run build` | clean, every app (landing, portfolio, iron-maze, qr, viking) |
| The first script | 57,835 to 57,925 bytes gzipped (+90: the score's hook and the bus's getter in `main.ts`), under 58,500 |
| Chunks that grew | `feel` 70,424 to 71,299 (+875: the kit's music bus, which comes with the synth); `encore` 21,726 to 21,990 (+264: the listening page imports the tune, so its module's names are kept); `score` new, 4,774; `listen` new, 2,251 (only under `?listen`); each level's chunk +2 to +9 (its `bed`); the rest within 9 bytes either way (names) |
| The front page | 28 of 28 pictures byte-identical (`frontgate.sh`) |
| `apps/landing` | untouched (no file under it in the diff) |
| Run files | the three sets (classic; snappy; snappy on its own routes: seeds 201 to 260 at ±2 and ±4, every level and the encore), 51 of 51 files byte-identical with order 78's |
| The maze's runs and ghosts | 18 runs' fingerprints identical with origin/main's, the ghosts byte-identical, main's 7 ghosts replayed on the branch each ending in its finish |
| Order 51's walk | 380 of 380 pictures byte-identical with order 78's walk (every level every 22 columns at 390 x 844, by day and under its own sky), from the branch's build |
| `LEVELS.html` | `bun tools/facts.ts` leaves it unchanged |
| `hear.ts --check` | none at -1 dBFS; the highest the encore's tune with its loudest effects over the lake, -1.6 dBFS (as before); each level over its music and bed: `sounds.md` |
| Voices at once | the theme 13 sources, line 1's piece 12, with a bed 15, a minute of play with everything 19 at most |
| The viking suite's time | origin/main 247.1 and 248.5 s, the branch 251.2 and 253.6 s, run in turn in the same quarter hour: +4.6 s (the worst cases now with the music under them, 8.5 s alone) |

## Every undo, in one line

- All of it: `music: false` in `SFX_OPTS` (`apps/viking/src/render/feel.ts`): no bus, no music, no beds, the encore's tune as before.
- The score alone: `const tuned = scored?.(...)` back to `sfx` in `main.ts`'s `render` (and the line in `enterMaze`).
- One level's bed: its `bed:` line; every bed: `bed` read as undefined in `heard.ts`.
- The map's theme or line 1's piece: `pieceOf` in `heard.ts` returning null for it.
- The music's level: `MUSIC` in `heard.ts` (1 is the pieces as written).
- The fade before the pause holds: `hush` null in the kit's `hold` (holds at once, as in order 78).
- The listening page: the `?listen` line at the end of `heard.ts`.
- The renderer's loops (`hear/audio.ts`) and the hear tool's score (`--score`, the score under `--minute` and `--check`): `score=0`
  for the minute, `score` out of `worst.json` for the check.

## Departures and doubts

- **The minute's loudness**: -23.3 to -24.0 LUFS as a phone plays it, not -18 to -16. I put the effects over the music first (the
  order's own rule of loudness); `sounds.md`, "Two aims, one number", has the curve and what would meet both (a duck, or louder effects
  past ADR 0061's level). One number moves it: `MUSIC` in `heard.ts`.
- **Beds by reading, not the order's list**, where the place said otherwise: Slottet a street (the 17 May crowd on the palace square
  and Karl Johan), not a park; Gamle Oslo snow (its sky is winter), not a city hum; Stortinget the tunnels under the city, not a street;
  the encore the lake (Middelalderparken's ponds). The line map has none: it is a diagram, not a place.
- **The cards** (the order let me choose): the rune's card under; Game over and a broken step out (silence: the card's own notes alone);
  the pause held; a lost life a dip of 1.6 s, not a restart of the piece; the opening card the map's theme as on the map.
- **`?listen` is fetched by the score's file**, not by `main.ts`, so it costs the first script nothing; it costs the encore's chunk
  264 bytes (the tune's module kept whole because the list imports it).
- **The check's alignment is a choice, not a search**: each worst window is laid where its score peaks before the limiter (seed 1, one
  loop), not over every offset; the encore's tune is checked over its bed from the loop's start.
- **Doubts**: whether the theme is memorable, whether line 1's piece tires, whether the snow bed is too windy under Gamle Oslo's quiet
  night, and whether the bass is heard on a phone at all are for an ear. Nothing here was heard.

## Found and not fixed

- The kit's noise for a voice is a 0.5 s buffer that does not loop: any `"n"` part longer than that goes silent at 0.5 s (the encore's
  crash, 1.1 s, is cut): `hiss` in `packages/pixelkit/src/sfx.ts`. The bus's own noise loops (`LONG`); the voices' was left as it was.
- Line 1's bass (C2 to A2, 65 to 110 Hz) is under a phone speaker's range: only its square's harmonics carry (`bass` in
  `game/score/voices.ts`).
- The beds do not change with weather or time of day: Holmenkollen's day and Gamle Oslo's night share the snow (`beds.ts`).
- No separate music volume (A3.5-2) and no cap on voices (19 sources at once at the busiest; A3.1-2).
- No duck: the music does not dip under a loud effect (A3.1-3); it would let the music be louder.
- Under Game over the music's layer is at nothing but still scheduled until the level starts again (`heard.ts`): no sound, a little work.
- A fader's move waits for one in progress to end (the kit has no cancel, so the hear tool can model it): a quick change of mind can lag
  up to 0.3 s (`fader` in `sfx.ts`).
- The listening page sits over the game, which still takes keys under it (arrows move him): `listen.ts`.
- The first Play on the listening page may need a second press where a browser unlocks the sound after the button's own handler (one
  retry after 80 ms covers the usual case): `play` in `listen.ts`.
- Line 2's six levels play line 1's piece: calmer than Gamlebyen's night and the serpent, and than Korketrekkeren's run (order 80).
- After the mound the level's piece starts again from its beginning (it was ended going in): `heard.ts`.
- `tools/hear.ts` does not model `setTargetAtTime` or `cancelScheduledValues`, which is why the bus uses only linear ramps.
