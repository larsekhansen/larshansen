# 0062. The score

Decided 2026-12-11 by the planner (the lead session) in order 79 (`docs/games/orders/79-a-theme-and-the-sound-of-places.md`), the first
half of the aspect map's round B (ADR 0060); built by the order 79 implementer. Within [0007](0007-maze-as-optional-bonus.md) (the maze is silent),
[0050](0050-the-glamour.md) and [0052](0052-the-encore.md) (nothing borrowed), [0055](0055-what-lars-said.md) (the encore's tune) and
[0061](0061-heard-and-felt.md) (the limiter, the level, the hold), which stand.

## Context

Lars, 11 December 2026: "i like silksong for its score". The aspect map's lowest score was music (A1, 1 of 5, weight 3, the top of the
ranking): one scene of seventeen had music (the encore's glam tune), and nothing recorded a decision that the others should be silent
(G10). There was no theme (G11), no sound of place (A2.4 scored 0; G47), and the encore's tune stopped by a cut (G13). A minute of play
measured -28.5 LUFS in Langkaia, -28.1 in Nordmarka and -29.2 in Gamle Oslo (one channel; order 78), 8 to 12 LU under a handheld game:
the silence between sounds, which no master gain fills (ADR 0061, lessons). Before: `apps/viking/tools/review/o79/before.md`.

## Decision: where music plays, and where silence is meant (G10)

| Scene | What plays | Built |
|---|---|---|
| The line map | The theme, slow (72 a minute), its own arrangement; no bed: the map is a diagram, the theme is its place | order 79 |
| Line 1's ten levels | Line 1's piece, made from the theme, over the level's bed | order 79 |
| Line 2's six levels | Their own piece (order 80); until then line 1's, over the level's bed | order 80 |
| The three bosses (the troll, the plough, the serpent) | A layer over their line's piece that drops when the boss is beaten (order 80); until then the piece as in any level | order 80 |
| The encore | Its glam tune (ADR 0055), unchanged in its notes, its layers and its clock, through the same bus; its bed (the lake) under it | order 79 |
| The maze | Silence, by ADR 0007: the music and the bed go down as he goes in | (kept) |
| Every level | A bed of sound for its place, under the music | order 79 |
| A card | The music goes down rather than stopping (below) | order 79 |
| The ending | The theme once, resolved | order 80 |

**The decisions of silence.** The maze (ADR 0007). Game over: the music goes out under its card, the bed stays under it, so the card's
four falling notes are heard alone over the place. A broken step or a level's file that would not come: both go out. The page hidden or
the sound switched off: everything goes down. The waiting encore (Loki asleep at his mark): its bed only, as before the band.

**Under a card.** The story's opening card on the map: the theme as on the map (on a first visit the sound starts with the tap that
takes the card away, so the theme is what comes with the map). The card after a rune: the music under (`UNDER`, a quarter), the bed at half, while the card's climbing notes play; then
the map's theme takes over. A lost life: the music dips under for 1.6 s and comes back (the level does not restart its piece). The pause
(order 78): held where it is (the bus goes down over 0.3 s, then the context is held; on Resume it comes up and goes on from there). A
level starting, or the map again: its music from its beginning, coming up over 0.3 s, the one it left going down over 0.3 s.

**Where the theme returns.** Its motif (the first two bars, below) opens line 1's piece's A section and returns, ornamented, in its A'.
Order 80 brings it back in the bosses' layer and, resolved, at the ending. The listed motif is held by a test against the score
(`apps/viking/src/game/score/score.test.ts`, "the motif"):

- **The motif**: `D5 A5 G5 A5 F5 E5 D5` (quarter, dotted quarter, eighth, quarter | dotted quarter, eighth, half), D Dorian.

**How loud.** The order of loudness is the game's sounds, then the music, then the bed. The game's sounds are short and quiet for their
peaks (a stomp's loudest 50 ms is about -25 LUFS on one channel), so the music sits 4 dB under its pieces as written (`MUSIC` in
`game/score/heard.ts`), where a stomp and a coin stand a few LU over it while they sound, and the beds sit under the music. That
leaves a minute of play under the handheld -18 to -16 LUFS the order aimed at (`o79/sounds.md` has both numbers against the one
level): the two aims meet only with the effects louder, which the limiter's worst case does not allow at ADR 0061's level, or with the
music ducked under them; both are left to a later order. Nothing reaches -1 dBFS in any worst case with the music and the bed under
it (`tools/hear.ts --check`).

**Time.** The score keeps time by the audio clock, scheduled half a second ahead, not by the game's steps: order 78's hold (3 or 4
steps on a stomp or a hit) stops the game and not the music, and stays on while it plays. The encore's tune keeps its own clock (the
level's steps) and order 78's rule for it (no hold while the band plays).

## Decision: the music (G11)

- **Original, and written for this game.** No real song, hymn, folk tune, film or game theme, riff or nameable melody (ADR 0050, 0052):
  nothing of Grieg, nothing of Hollow Knight or Silksong, no Norwegian folk tune anyone could name. What it borrows is a manner:
  Silksong's small chamber ensemble (a plucked continuo, bowed lines, a melody that returns changed) and the Norwegian folk fiddle's open
  fifths, its high fourth and its ornaments on long notes.
- **As data, by the kit's synth.** Bars of notes in strings (`game/score/`), played by the kit's own oscillators and filtered noise, so
  it is of one family with every other sound. Written to be safe without hearing it: stepwise melody, one mode, consonant harmony over
  an open fifth, no two voices in one register at once, phrases of two and four bars, loops that end on a chord leading back with nothing
  sounding at the seam (each held by a test).
- **The theme**: D Dorian, 4/4, eight bars, a question of four and an answer of four that ends home. Line 1's piece: the theme at a
  walk (100 a minute) with a light pulse, an A section on the motif, a B section that answers it, and bars of drone and pulse alone so
  it can loop for minutes. The beds: eight kinds, each level naming its own. Described as a musician would in `o79/after.md`.

## Decision: the bus (G13)

The kit's synth has a music bus, opt-in (`music` in `SfxOptions`, the viking page's): the score and the beds play through gains of their
own, in layers that only ever move by ramps (`FADE`, 0.3 s), never a cut; the encore's tune goes through it too (its stops become fades).
The sound switch mutes it with everything else (muted, nothing is scheduled); a separate music volume is noted for later (G73). The
front page and the maze have no bus.

## Every undo, in one line

- All of it: `music: false` in `SFX_OPTS` (`apps/viking/src/render/feel.ts`): no bus, no music, no beds; the encore's tune as before.
- The score alone: the line `const tuned = scored?.(...)` in `main.ts` back to `sfx` (the encore's tune straight to the synth again).
- A level's bed: its `bed:` line out of its definition; all beds: `bed` read as undefined in `heard.ts`.
- The map's theme or line 1's piece: `pieceOf` returning null for it (`game/score/heard.ts`).
- The music's level: `MUSIC` in `heard.ts` (4 dB under the pieces as written; 1 is as written).
- The pause's fade before the hold: `hush` null in the kit's `hold` (it holds at once, as order 78 did).

## Not chosen

- **Music in the maze**: ADR 0007 stands.
- **A separate music volume** now: the sound button mutes all; a second control is a design question for the bar (ADR 0061's note on room).
- **Samples or recorded instruments**: the kit's synth only, as every sound in the game.
- **The game's steps as the music's clock** (the encore's way): the hold would put it out of time, and a slow frame would stretch it.

## Consequences

- The first script grows only by the score's hook and the bus's getter; the score, the beds and the listening page are chunks of their own.
- Lars judges it on his phone at `?listen` (`docs/games/handbook/for-lars.md`); nobody has heard it on the Pi.
