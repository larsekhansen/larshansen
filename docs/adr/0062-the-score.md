# 0062. The score

Decided 2026-12-11 by the planner (the lead session) in order 79 (`docs/games/orders/79-a-theme-and-the-sound-of-places.md`), the first
half of the aspect map's round B (ADR 0060); built by the order 79 implementer. Within [0007](0007-maze-as-optional-bonus.md) (the maze is silent),
[0050](0050-the-glamour.md) and [0052](0052-the-encore.md) (nothing borrowed), [0055](0055-what-lars-said.md) (the encore's tune) and
[0061](0061-heard-and-felt.md) (the limiter, the level, the hold), which stand.

Amended the same day by order 80 (`docs/games/orders/80-the-score-completed.md`, round B's second half): line 2's piece, the bosses'
layer, the ending, the duck, the sounds of place and four fixes, below; what order 79 left "until order 80" is built. Before and after:
`apps/viking/tools/review/o80/`.

Amended by [0075](0075-the-mix-heard-through.md) (order 93, the mix): the duck's depth by rank with a carve in the sound's own band
and the coin's 1 dB, the cap stealing instead of refusing, places by height and a first call when he comes near, the bed and a held
note going on after the mound, a beaten boss's bars under at the blow, and the music apart from the effects (G73, a separate switch
after all). The paragraphs below say where.

Amended by [0099](0099-where-it-happens.md) (order 119): a bed follows the scene's sky (its hour and snow, and far rain), as data per
kind in `beds.ts`, over four seconds with no cut; a place's own sounds panned to at most 0.55 (from 0.8), and in the middle with Mono.

Amended by [0100](0100-each-place-its-own-song.md) (order 120): line 1's piece in four moods by place (the harbour's, as written here; the
city's, the snow's and the river's: other voices on the same bars, chords and bar lines, so the troll and the plough meet the snow's on
the bar); a level's piece as two stems, its top down over a bar while he stands still; three stingers (a bench first sat on, the cheese,
a bracteate found for the first time) on the piece's next beat. "Line 1's ten levels: line 1's piece" in the table below now reads "in
its level's mood".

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
| Line 2's six levels | Their own piece, from the theme (below), in one of three moods read from the level: Korketrekkeren's sledge run, Gamlebyen's night, the others' day; over the level's bed | order 80 |
| The three bosses (the troll, the plough, the serpent) | A layer over their line's piece, in on its next bar as the boss wakes, out on a beat with a fall as it is beaten, down at once if it goes back to sleep | order 80 |
| The encore | Its glam tune (ADR 0055), unchanged in its notes, its layers and its clock, through the same bus; its bed (the lake) under it | order 79 |
| The maze | Silence, by ADR 0007: the music and the bed go down as he goes in | (kept) |
| Every level | A bed of sound for its place, under the music | order 79 |
| Every level | One or two sounds of place, now and then, near and to their side (below) | order 80 |
| A card | The music goes down rather than stopping (below) | order 79 |
| The ending | The theme once, resolved, where the card says a line is complete; once ever for each line (below) | order 80 |

**The decisions of silence.** The maze (ADR 0007). Game over: the music goes out under its card, the bed stays under it, so the card's
four falling notes are heard alone over the place. A broken step or a level's file that would not come: both go out. The page hidden or
the sound switched off: everything goes down. The waiting encore (Loki asleep at his mark): its bed only, as before the band.

**Under a card.** The story's opening card on the map: the theme as on the map (on a first visit the sound starts with the tap that
takes the card away, so the theme is what comes with the map). The card after a rune: the music under (`UNDER`, a quarter), the bed at half, while the card's climbing notes play; then
the map's theme takes over. A lost life: the music dips under for 1.6 s and comes back (the level does not restart its piece). The pause
(order 78): held where it is (the bus goes down over 0.3 s, then the context is held; on Resume it comes up and goes on from there). A
level starting, or the map again: its music from its beginning, coming up over 0.3 s, the one it left going down over 0.3 s.

**Where the theme returns.** Its motif (the first two bars, below) opens line 1's piece's A section and returns, ornamented, in its A'.
Line 2's piece makes it a call at twice its length (an octave lower, then its echo at the theme's own height); the bosses' layers play
it changed (in the bass, stamped or rolled) where the piece is the drone alone; the ending plays the theme once and resolves it. The listed motif is held by a test against the score
(`apps/viking/src/game/score/score.test.ts`, "the motif"):

- **The motif**: `D5 A5 G5 A5 F5 E5 D5` (quarter, dotted quarter, eighth, quarter | dotted quarter, eighth, half), D Dorian.

**How loud.** The order of loudness is the game's sounds, then the music, then the bed. The game's sounds are short and quiet for their
peaks (a stomp's loudest 50 ms is about -25 LUFS on one channel). Order 79 put the music 4 dB under its pieces as written, so a stomp
and a coin stood a few LU over it; since order 80 the music is at its written level (`MUSIC = 1` in `game/score/heard.ts`) and ducks
under the key sounds instead (below), so a stomp stands further over it than before and a minute of play is louder. It still stops
short of the handheld -18 to -16 LUFS as a phone plays it, by about 3 LU (a minute of play is -20.9 to -21.6 in the levels): going
further needs the music ducked deeper and more often (about 3 dB more under every effect that must stay over it, the coin first, 20 to
40 a minute), which pumps (`o80/sounds.md`). Nothing reaches -1 dBFS in any worst case with the
music, a boss's layer and the bed under it (`tools/hear.ts --check`).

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

## Decision: line 2's piece (order 80)

The theme older, stronger and further north. **D Aeolian** (the darker minor; the motif has no B, so it is note for note the theme's),
4/4, 96 a minute, 32 bars, 80 s. Its voices: a drone on D2 and A2, an octave under line 1's (bowed anew where the chord changes what
it may hold; D2 alone under Bb and G minor, where its A would rub); a frame drum (a deep stroke and the rim); the motif as a **call** on
a horn's voice (a sawtooth through a lowpass, slow to speak), each note at twice its length, and its **echo** an octave up, quieter,
as a call over water comes back; an answer on the soft voice in the B section; a harp in quarters. Under the call the harmony steps
down D minor, C, Bb (i, VII, VI), so its long F is always in the chord; the B section moves Bb C Dm Am, Bb C Gm Dm, and the drum turns
to three, three and two; the loop ends Bb, C and back to D minor, its last half bar silent. **Chosen over a new metre** (a lilt in
three, a 6/8): a call leaves room, so the same bars carry the night (Gamlebyen: the drone, the drum and the call alone, room for the
serpent's layer) and the sledge (Korketrekkeren: a running figure in eighths and the rim on every off-beat), and four beats a bar let
the bosses' one mechanism meet both lines on the same bar lines. One piece, three **moods** by which voices play (`MOODS`, `MOOD_OF`
in `game/score/line2.ts`), read from the levels: the sledge run's, the night's, and the day's for the other four.

## Decision: the bosses' layer (G12, order 80)

One mechanism (`game/score/fights.ts`), each boss as data: drums and an ostinato on the piece's own chords, in its tempo and length
(the layer is one loop with the piece, from the same origin), the motif changed in the bars where the piece is the drone alone, and a
**fall** for its end. The **troll** (Nordmarka, over line 1's piece): a low stamp on one and three, a tom at the end of every fourth
bar, a stamping bass on the chord's root (the motif in the bass, stamped, in the bare bars). The **plough** (Gamle Oslo): a ticking
ostinato of noise in eighths, an engine's pulse on the root and fifth, a clank on the off-beats; its fall a falling motor and a cymbal.
The **serpent** (Gamlebyen, over the night's line 2): a rolling tom in three, three and two, a sea swell every two bars, a wave
arpeggio on a held triangle (the motif rolled, in the bare bars); its fall a long swell and a cymbal. **When**: the layer comes in on
the piece's next bar as the boss wakes (`awake` in `heard.ts`: the troll's phase, the other bosses' own rules), coming up from nothing
to arrive on that bar; when the boss is beaten its bars stop and its fall plays on the first beat not yet given to the audio clock (the
player schedules half a second ahead and what is scheduled cannot be taken back: between 0.05 s and half a second and a beat after the
blow, under the beaten sting, which still sounds over it); a boss back asleep (a lost life) takes the layer down at once, and it comes
in on a bar again when it wakes. The bosses' own sounds duck the music (below) and stand over the layer by 6.8 to 10.6 LU at the median, the
troll's growl 8.0, the plough's rev 6.8, the serpent's rear 10.6 (4.2 to 5.9 at the lowest tenth); the serpent's hiss 5.2, but 0.4 at
the lowest tenth, apart by its pitch (`o80/sounds.md`).

## Decision: the ending (order 80)

Where the game says a line is complete: the card after the tenth rune (`viking.crowned`, the card's LARS HANSEN), and Gamlebyen's card
with all six of line 2 (VIKING). `showCard` in `main.ts` sets `state.ending` (1 or 2); the score plays `ending.ts` once, starting under
the card, and the level's music goes out under it. **What**: the theme's first seven bars on the line map's voices (the soft voice, the
pluck in quarters, the drone's open fifth, the bowed line for the answer) at 60 a minute, a beat a second; the eighth bar is D major,
the melody's D held plain, the pluck spelling D F# A, the bow on F#, the whistle on the high D: a Picardy third, the one F# in the
score; a ninth bar lets it ring and fall. 36 s. **Then silence**, and the map's theme after it (the card takes him to the map while
it plays; it goes on across that, and the theme waits until it is over): chosen over the piece going on, because the line is finished
and the map is where the next begins. **How often**: once for each line, ever (`viking.ended` in the page's storage, "1", "2" or both);
`?listen` plays it any time.

## Decision: the duck (A3, order 80)

A gain between the music bus and the master (the kit's, opt-in: `duck` in `SfxOptions`, the viking page's `DUCKED` voices in
`render/feel.ts`), never a compressor on the master: the key sounds (the kit's hurt, life, pickup, fanfare, over, clear, gold, cannon,
gate, curse, stone, splash, door, bench; the page's hurt, stomp, boss hit, block, splash, pit, a life lost, crumble, wake, hiss, honk,
growl, rev, rear, headliner, stab, snap, open, lifted) take the music down 6 dB in 10 ms, hold it while they sound, and let it back
over 250 ms; a coin and the kit's stomp (a bass drum's throw, the plough's line) 2 dB; a lighter duck in a deeper one never lifts it.
By automation from a curve kept in JavaScript (cancel the gain's future, set its value now, ramp), because Firefox has no
cancel-and-hold. *Since order 93 (ADR 0075)*: the depth by rank on the viking page (his own and a boss's 6 dB, the world's 4, the coin
1, the kit's stomp 2), with a carve of 9 dB round the sound's own pitch in the bus. **Not in the encore** (`bus.ducks` off where the scene's music is its own fight): its band is mixed under its
effects already (ADR 0055, 0061), and ducked under each of Loki's blows it pumped. **Why only key sounds**: the first try ducked every
sound over a volume and Langkaia's music was down a third of the time in 63 dips a minute (every landing, coin and jump): pumping. My
rule, by its numbers: dips of 3 dB or more more than 12 a minute, or a train of them longer than 2 s. Counted with the key sounds (the second setting): 5 to 8 dips
of 3 dB a minute in four of the five levels measured, 14 in Gamlebyen, 16 to 22 in a boss fight (over the rule, left: those are the
sounds that must be heard there). With the duck, the music goes to its written level (above).

**A cap on sources at once** (A3.1-2): on a page with a music bus, at most 24 oscillators and noises sound together (`VOICES_CAP` in
the kit): a note of the bus plays only the parts that fit under 18 sources at its start (6 kept for the effects, which come after
the music is scheduled), its first part (its body) first, so a doubling an octave up goes before a note does; none, it is not played.
The music gives way, the effects never. A bus note's source stops where its sound ends (20 ms after it before: every bar line counted
the last bar under the next). The fights reached 26 before it, 24 with it but for one moment of 25 in Gamlebyen's (refusing at a
note's start cannot hold an effect that comes later; stealing could). What it costs the music alone, a minute of each fight: the
troll's 2 sources of 720, the plough's 12 of 1102, the serpent's 14 of 614, mostly doublings an octave up, at bar lines where the
drone's crossfade meets the downbeat (with 5 kept: 1, 2 and 5, but the fights measured 25 and 26). *Since order 93 (ADR 0075)*: past
the cap a new source takes a sounding one of the lowest rank no higher than its own (the quietest, the oldest), effects included;
none refused but where all that sounds outranks it.

## Decision: the sounds of place (G67, order 80)

Each level names one or two things in it that are heard now and then (`places` in its definition: a kind and its x in the world;
`game/score/places.ts` has the kinds): gulls at Langkaia and in Bjørvika, eiders off Akershus, sparrows at Rådhuset and in
Vigelandsparken, the flag at Slottet, the crowd at Holmenkollen and in the encore, the falls on Akerselva, a loon on Sognsvann, the
T-bane far down its tunnel under Stortinget, a ship's horn on the fjord from Ekeberg and Bjørvika, the tram in its curve in Gamle Oslo,
the Viking ship's creak at Bygdøy, the fountain in Vigelandsparken, the brook and the coal tits on Korketrekkeren, the reeds at
Østensjøvannet, the torches in Gamlebyen. **Sparse**: each calls after a random wait (5 to 28 s by kind), never a loop (*since order
93*: the first soon after he comes near). **Near**: as loud as the square of how near he is within its reach (360 to 900 px; *since
order 93* across and up or down), panned to its side (a layer's note may take a pan; a
StereoPannerNode where the browser has one). **Bounded**: at most two sound at once (`CAP`). **On the bed's layer**: a card, the
mound, the pause and the duck do to them what they do to the bed; they call only while he plays. **No meaning**: nothing like an
enemy, a pickup, a bell, a splash or a cheer; where a gull or a duck is an enemy the calls are placed away from it.

## Decision: the bus (G13)

The kit's synth has a music bus, opt-in (`music` in `SfxOptions`, the viking page's): the score and the beds play through gains of their
own, in layers that only ever move by ramps (`FADE`, 0.3 s), never a cut; the encore's tune goes through it too (its stops become fades).
The sound switch mutes it with everything else (muted, nothing is scheduled); a separate music volume is noted for later (G73).
*Since order 93 (ADR 0075)*: the pause card's sound button is a choice of three, all, effects only (the bus silent: music, beds,
places) and off. The
front page and the maze have no bus.

## Every undo, in one line

- All of it: `music: false` in `SFX_OPTS` (`apps/viking/src/render/feel.ts`): no bus, no music, no beds; the encore's tune as before.
- The score alone: the line `const tuned = scored?.(...)` in `main.ts` back to `sfx` (the encore's tune straight to the synth again).
- A level's bed: its `bed:` line out of its definition; all beds: `bed` read as undefined in `heard.ts`.
- The map's theme or line 1's piece: `pieceOf` returning null for it (`game/score/heard.ts`).
- The music's level: `MUSIC` in `heard.ts` (4 dB under the pieces as written; 1 is as written).
- The pause's fade before the hold: `hush` null in the kit's `hold` (it holds at once, as order 78 did).
- Line 2's piece (order 80): `pieceOf` returning `"line1"` for line 2's levels (`LINE2_LEVELS` empty in `line2.ts`); a mood: its entry out of `MOOD_OF`.
- A boss's layer: its `fight:` line out of its level's definition; all three: `fight` read as undefined in `heard.ts`.
- The ending: `state.ending = 0` in `showCard` (`main.ts`).
- The duck: `duck: false` in `SFX_OPTS` (`render/feel.ts`), and `MUSIC` back to `10 ** (-4 / 20)`.
- The cap: `VOICES_CAP.all` a large number in the kit's `sfx.ts`.
- The sounds of place: a level's `places:` line out of its definition; all of them: `where` read as undefined in `heard.ts`.
- The long noise for parts over 0.5 s: `far` false in the kit's `hiss`. Line 1's bass harmonic: its last part out of `bass` in `voices.ts`.
- Nothing scheduled at zero: `p.layer.level > 0` out of `heard.ts`'s loop. The piece going on after the mound: `left` never set.

## Not chosen

- **Music in the maze**: ADR 0007 stands.
- **A separate music volume** now: the sound button mutes all; a second control is a design question for the bar (ADR 0061's note on room).
  *Reversed by order 93 (ADR 0075)*: a choice of three on the pause card, not a volume.
- **Samples or recorded instruments**: the kit's synth only, as every sound in the game.
- **The game's steps as the music's clock** (the encore's way): the hold would put it out of time, and a slow frame would stretch it.
- **A compressor on the master to raise the level** (order 80): it would pump everything, the effects too; the duck moves only the
  music, by known amounts, and is undone in one line.
- **Ducking every sound** (order 80): it pumped (above). **A deeper or more frequent duck to reach -18 LUFS**: the same.
- **A new metre for line 2** (order 80): above. **A boss's own tempo**: the layer would no longer sit on its piece's bars.
- **Places' sounds as loops**: a loop is a bed; the beds are order 79's. A place calls now and then.

## Consequences

- The first script grows only by the score's hook and the bus's getter; the score, the beds and the listening page are chunks of their own.
  Order 80 adds `state.ending` and its line in `showCard`, Langkaia's `places`, and the duck in the kit (58,000 bytes gzip, 75 more than order 79's).
- Lars judges it on his phone at `?listen` (`docs/games/handbook/for-lars.md`); nobody has heard it on the Pi.
