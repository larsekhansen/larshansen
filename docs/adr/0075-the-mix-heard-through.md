# 0075. The mix, heard through: 4 dB louder with the effects' booms cut and the limiter's threshold half a decibel lower; the effects over the music by a carve in their own band, a duck's depth by rank, a brighter coin; a cap that steals by rank; panners pooled; places by height and on the way; the mound and a beaten boss in time; music and effects apart

Decided 2026-12-14 by the order 93 implementer, on the lead's order (`docs/games/orders/93-the-mix-heard-through.md`), from the aspect
map's A3 (mix and audio implementation: A3.1-2, A3.3, A3.5; G73; issues #228 to #236). Amends [0062](0062-the-score.md) (the duck, the
cap, the sounds of place, the bus's one switch) and, for the viking page only, [0061](0061-heard-and-felt.md) (the page's level and its
limiter's threshold). Within [0002](0002-code-drawn-pixels-no-asset-files.md) (no audio files: every sound made in code),
[0007](0007-maze-as-optional-bonus.md) (the maze silent) and [0011](0011-levels-on-demand-60kb.md) (the first script's budget), which
stand. Before and after: `apps/viking/tools/review/o93/`. Nobody has heard any of it: the Pi plays nothing, and every number is
`tools/hear.ts`'s.

## Context

Order 80 left the mix measured and short (`o93/before.md`): a minute of play -20.4 to -21.6 LUFS as a phone plays it, 1.5 to 3.6 LU
under the handheld -18 to -16; a coin 2.3 to 4.0 LU over the music at the median and -1.3 to 0.9 at the lowest tenth; the swan's hiss
0.2 over the serpent's fight (#231's "serpent's hiss": the hiss never sounds there; order 80 measured it there) and 2.0 where the swans
are; one duck depth for everything (#230); a cap that refused a bus note at its start and walked every source to decide (#234; 27
sources at once in Vigelandsparken as the page plays it, the effects over the cap); a panner a panned call, never let go (#235); places
by distance across only, their first call wherever he was (#236); the bed starting over after the mound and a held note silent until
its next attack (#229); a beaten boss's fall up to half a second and a beat after the blow (#228); one switch for all sound (G73).

## Decision: loud enough, without pumping (#233)

The page's master 4 dB louder (`level` in `SFX_OPTS`, `render/feel.ts`: 0.14 at 28 dB, from 24), and two things that keep the
limiter from being the way it gets there:
- **The effects' low cut** (the kit's `fxCut`, opt-in): a Butterworth high-pass at 150 Hz between every effect and the master
  (`MIX_CUT`). Under it are the effects' booms (a cannon's sine from 120 Hz down, a hard landing's from 110, a door's, the gate's),
  which no phone's speaker plays and which took the limiter's headroom: at 4 dB louder without it Akershus's limiter took up to 8.7
  dB and 1 dB or more 2.2 % of a minute. The music's bass is not cut (line 2's drone on D2 and A2, line 1's bass line): on headphones
  it is as it was.
- **The limiter's threshold half a decibel lower** for this page (the kit's `limit`, opt-in; the kit's -6 for the front page and the
  maze; `MIX_LIMIT` -6.5): one moment of all the worst cases came through the kit's at -1 dBFS or over at any lift of 3 dB or more
  (-0.9 at 4: the encore's tune with a jump, a hit and a cannon at once, past the limiter's ceiling); at -6.5 it is -1.1 and every
  level's worst -1.1 or under. What is under the threshold is heard as before (its makeup given back, as order 78's).

A minute of play is -16.8 to -17.8 LUFS as a phone plays it in every level (before -20.4 to -21.6), -18.0 in the encore, -16.8 on the
map and -16.8 to -17.1 in the fights; true peak at most -1.2 dBFS. The limiter takes 1 dB or more 0.29 to 1.11 % of a minute (median)
in the levels and at most 2.01 % in any run, the encore 2.55 % (before at most 0.65 %, Akershus, under 0.2 % in the other levels), at
most 7.0 dB (before 5.1). The music's swing as heard is as it was to 0.1 LU but in Nordmarka (whose music as written moved as much: its
places). The duck's dips under 1 dB 2 to 22 a minute in the levels (from 17 to 57). Per level: `o93/after.md`.

## Decision: the effects over the music (#232, #231, #230)

- **The carve** (the kit's `carve`, opt-in; `MIX_CARVE`): under a sound that ducks the music, a peaking filter in the bus between it
  and the duck cuts 9 dB an octave wide (Q 1.4) round that sound's own pitch (its loudest part's middle, no lower than 250 Hz,
  `CARVE_FLOOR`: under it a phone plays nothing and the music's bass is its ground), in over the duck's 10 ms, held while it sounds,
  back over 0.15 s. The music makes room where the sound is: a coin's note in the melody's own octave, a stomp's thump-and-squeak
  at 350 Hz, the hiss at 3.5 kHz. Where a carve meets another it glides to the new pitch (exponentially, over the duck's attack) and
  never lifts.
- **The duck's depth by rank** (the kit's `depth`, opt-in, `DUCK_DEPTH`; #230): his own sounds and a boss's keep the kit's full 6 dB
  (a hit, a stomp, a block, a fall, the bosses' growl, rev, rear and hit), and the swan's hiss, a warning; the world's ducking sounds
  4 (a ledge crumbling, a statue waking, a swan coming, line 2 opening, the glamour lifted, the kit's stone); the coin 1 (the kit's
  2), the carve doing the rest; the kit's stomp its 2.
- **A brighter coin** (the kit's `coin`, opt-in, `MIX_COIN`): the kit's triangle at its own 0.18 and a sine an octave over it at 0.14,
  20 ms shorter, where a phone's speaker is strong. Louder coins were tried: they rang the limiter (below).
- **The swan's hiss 3.5 dB louder** (0.15, from 0.1): at 0.14, 2.9 LU over the serpent's fight at the lowest tenth.

The coin over line 1's music 7.1 to 7.8 LU at the median and 4.5 to 4.9 at the lowest tenth (before 2.3 to 2.6 and 0.6 to 0.9),
with the troll's layer 3.9 (-0.1). The swan's hiss over the serpent's fight 7.9 and 3.5 (4.4 and 0.2), over Østensjøvannet 10.5 and
5.4 (6.9 and 2.0). The stomp over Langkaia 5.4 and 4.0 (4.4 and 2.9). The bosses' voices stand less over their fights by the
broadband reading, as the effects' low cut takes their lowest notes: the growl 6.0 and 3.8 (8.2 and 6.2), the rev 5.0 and 3.1 (6.9 and
4.7), the rear 8.4 and 3.1 (10.1 and 4.8); as a phone's speaker plays both the growl and the rev stand more (2.9 and 1.5 at the lowest
tenth, from 2.2 and 0.8), the rear as before (4.7, 4.9). Each with the speaker's reading (both over 250 Hz) and the band reading (the
third-octave where the sound stands over the music most): `o93/after.md` (`hear.ts --margins`, 60 s each).

Line 2's coins stay under 4 LU at the lowest tenth by the order's broadband reading (1.3 to 1.8; with the serpent's layer -0.9):
there the music's loudest 50 ms are its frame drum's hits, under 250 Hz, which a phone's speaker does not play; as the speaker plays
both the coin is 7.3 to 7.6 over line 2's music at the lowest tenth (6.5 with the serpent's layer), and in its own band 21 dB or more.

## Decision: the voices (A3.1-2; #234, #235)

**The cap takes rather than refuses.** On a page with a music bus at most 24 sources sound at once (`VOICES_CAP`, as order 80), a bus
note still under 18 at its start (6 kept for the effects). Past it, a new source takes one that sounds at its start: of the lowest rank
no higher than its own (`RANK` in the kit's `sfx.ts`: the bed and the places' calls 0, the music's ornaments 1, the music's notes 2,
the world's sounds 3, his own and a boss's 4), the quietest there by its envelope (a source still rising counts at its height, so a
note just begun is not taken for a quiet one), the oldest of equals. A source that has not begun is stopped before it begins; one that
sounds is faded from where its gain is, along its own curve, to nothing over `STEAL` (10 ms) ending as the new one starts (an effect,
from now), and stopped there. With none of a rank no higher to take, the new source is not played (counted, by rank, in `bus.cap`).
Which is which: a bus layer's rank is given when it is made (`bus.layer(level, rank)`: the score's music by default, a bed and the
places' layer `RANK.bed`); a note's first part (its body) is the layer's rank and its later parts (a doubling, a partial for a phone)
the music's ornaments; the kit's named sounds are his own but `WORLD` (flag, bell, bleat, hurra, stone, hiss); the page's voices are
his own (and a boss's) but `WORLDLY` in `render/feel.ts` (a throw, a carrier's stop and start, a ledge's warning and its going, a pad
sinking, a statue waking or freezing, a swan's warning and its coming, an invader turning on him, the map's station, stone and line 2
opening, a flag's tick, the card's glamour lifted), given to the kit as `rank`. A bed's floor is never taken (it is counted). In a
minute of every level and fight, played frame by frame as the page plays it: at most 24 at once but in a taken source's 10 ms fade (27
with it, Vigelandsparken); before, 27 (Vigelandsparken).

**The cap's work is out of the per-note walk.** Every source not yet ended is in a heap by when it ends, so what has ended is let go of
as the clock passes it and the count of what lives is kept as they come and go; a floor apart until its layer ends. Only when that
count (an upper bound: it counts what has not ended, not only what sounds at the new one's start) is at the cap are the sources
sounding at the new one's start counted exactly and the one to take chosen among them. Order 80 walked every source for every part of
every bus note.

**Panners from a pool.** A layer keeps its panners: a panned note takes one whose last call has ended (its pan set anew), or makes one
if none is free; they were one a panned note, never let go. **An ended layer is let go of**: its gain is disconnected (and with it its
panners and anything still fed into it) once its fade has ended, when the next layer is made. Twenty minutes at Akerselva's four falls,
into the mound and out each minute (`tools/hear.test.ts`, the tool's pretended Web Audio): the places' 406 calls through 40 panners
(before, 312 calls and a panner each; the places call more now, soon after he comes near); 60 layers made, 3 still connected at the
end (60 before).

## Decision: music and effects apart (G73)

The pause card's sound button is a choice of three (`choice` in `game/score/heard.ts`): **Sound: all**, **Sound: effects only**,
**Sound: off** (Norwegian **Lyd: alt**, **Lyd: bare effekter**, **Lyd: av**), in order 91's letters as every button on the card; a
press moves it on, all to effects only to off and round. Off is the site's own switch (the bar's button and M, `larshansen.muted`,
shared with the front page and the maze) pressed, so the bar, M and the card always say the same. Effects only is the viking page's
own (`viking.music` "0" in the browser, kept as the switch is): the score plays nothing, its pieces, the bosses' layers, the ending, the
encore's tune (its words still said) **and the beds and the places' sounds**, which are the music's ground and nothing he does or that
is done to him; every effect plays as ever. `?debug&sound=all|effects|none` sets it as the card does, for the visit (the music's half
is not kept; none presses the switch, which is). The logic is in the score's chunk, not the first script, which only hands it the
card's button and names it when the card comes.

## Decision: places, the mound and a beaten boss (#236, #229, #228)

- **Up or down counts.** Each place's height is in its level's definition (`y`, world pixels: the ground or water under it as its map
  has it, raised by what it is: a gull three tiles over the quay, a flag four on its pole, a torch a tile and a half up a wall), and a
  call is as loud as the square of how near it is across and up or down (`Math.hypot`); its pan is by how far across. Korketrekkeren's
  brook and tits have none (a run of ramps, no ground under them in the map): at his height, as before. Rådhuset's sparrows are out of
  reach from the towers' tops.
- **Heard on the way.** A place he comes within 60 % of its reach (`COME`; there a call is 10 dB under its near loudness), out of its
  reach since its last call, calls 0.4 to 1.6 s later (`SOON`), never sooner than its least wait after its last call; its later calls
  keep their waits. Order 80's first call came 30 % to 130 % of its least wait after the level began, wherever he was, so a level
  crossed fast could pass a place unheard.
- **Back from the mound** the piece and the bed go on where they were (the bed did not: it began again). A note sounding at that place
  goes on from its place in the note (`resumed`): a held note with what is left of its rise (or 50 ms, `TAKEN_UP`, under the layer's own
  fade up), hold and fall; in its fall from where its fall is; a swell the same, its filter where its sweep was. A struck note (a tone,
  a hiss) is not struck again: what is left of it is its decay, and an attack there would be a note the score does not have.
- **A beaten boss**: on the blow its layer's bars go under at once, faded over a sixteenth (what was already scheduled with them, half
  a second ahead, goes with it), and a layer of its own takes the end: the boss's drum struck on the blow (`sting` in `fights.ts`: the
  troll's stamp, the plough's clank, the serpent's tom, each its accent), then its fall on the piece's next beat (0.05 s to a beat
  after the blow); where that beat is within a sixteenth of the blow, the fall alone. Why it sounds right on paper: a blow is not on
  the music's grid, and a drum held to the next sixteenth would be up to 150 ms late, which reads as lag on the hit the player made;
  struck at once it is the music answering him. The fall is a phrase's end and belongs on the beat, so the piece that plays on is in
  time with it; and the layer's bars stopping at the blow (not running on half a second and a beat, as order 80's) is what makes the
  blow read as the end.

## Not chosen

Each measured but the last two, which are reasoned (`o93/after.md`, "Ways tried"):
- **The master louder alone**: at 4 dB the limiter took up to 8.7 dB at Akershus and 1 dB or more 2.2 % of a minute (the cannons).
- **A high-pass on the master** (100, 120, 150 Hz): it worked for the limiter at 150 (Akershus 3.1 dB, 0.32 %), but takes the music's
  bass from headphones too; on the effects alone, the same at 150 Hz and the score untouched. At 100 Hz on the effects, Akershus's
  limiter 5.6 dB and 1.32 % (the cannon's sine starts at 120 Hz).
- **A slow compressor on the music bus** before the limiter (-32 dB, knee 10, 2:1, 50 / 500 ms, level-matched): it flattens the score's
  own rise and fall by 1.6 LU (the swing 6.6 to 5.0 at Langkaia) and is 2 LU quieter at the same lift; to make that up, 6 dB more into
  the limiter. Order 80's "a compressor on the master" stays not chosen for its reason (it pumps everything).
- **Lighter ducks for all but the bosses** (3 or 4 dB, the carve doing the rest): the page's stomp fell under its order 80 margin
  (0.9 to 2.0 LU at the lowest tenth, from 2.9). Only the world's sounds duck lighter.
- **A louder coin** (0.22 and 0.25 with its octave): 7.6 / 5.0 LU over Langkaia with no duck at all, but each coin into the limiter
  (1 dB or more 0.92 % of Langkaia's minute, 2.16 % of Akershus's).
- **A deeper or narrower carve** (12 dB; a third of an octave): the deeper dips the melody 3.1 LU for 0.2 LU more coin; the narrower
  misses the coin's own harmonics (4.0 / 1.4).
- **The kit's limiter threshold lowered for every page**: the front page and the maze would change; the page's own instead.
- **A per-scene master** (the encore at order 92's level): the kit makes one master a page; the encore is a level like the others.

## Consequences

- The front page and the maze play what they played: every one of the kit's sounds rendered by `hear.ts --front` has the md5 it had
  (the page's own `hiss` differs there, and the tour that has it: the swan's warning is the viking page's alone). Their 28 pictures,
  the run files, the maze's runs and ghosts and order 51's walk as they were: nothing here touches play.
- All of it is in the kit's synth (on the audio thread, but the cap's books and the scheduling, as before, on the main thread when a
  sound is asked for) and in the score's chunk; the first script only hands the card's button to the score (its size in `after.md`).
- The limiter works more: 1 dB or more 0.3 to 1.1 % of a minute in a level where it was under 0.2 % (Akershus 0.65 %), 2.6 % in the
  encore. The music's swing is not wider (`after.md`). The encore is where to listen for it.
- On headphones the effects' booms under 150 Hz are lighter (a cannon, a hard landing, a door, the troll's growl's lowest note). A
  phone's speaker never played them.
- Nobody has heard any of it. `docs/games/handbook/for-lars.md` says what to listen for and where; `?debug&mix=0` is order 92's mix, for
  hearing the two side by side.

## Undo

Each in one line:
- **The mix** (`render/feel.ts`): `?debug&mix=0` to hear it; in code, `MIX92` true, or each of `fxCut`, `carve`, `depth`, `coin`,
  `limit` out of `SFX_OPTS` and `28` back to `24`. The hiss: its 0.15 back to 0.1. The carve's floor: `CARVE_FLOOR` 20 in the kit
  (a low sound carved at its own pitch, as first tried).
- **The cap's stealing**: `admit` returning `false` past the cap (the kit's `sfx.ts`), as order 80 refused; the ranks: `rank` out of
  `SFX_OPTS` (every voice his own) and `BED_RANK` the music's.
- **The panners' pool**: `pans` never reused (the kit's `layer`: a panner a call); letting ended layers go: `ended` never drained.
- **Places by height**: `y` out of the levels' `places`; the first call when he comes near: `COME` 0.
- **The mound**: `resumed` returning null (a note waits for its next attack); the bed from its start: `bedLeft` never set.
- **A beaten boss**: `beatFight`'s sting out (`heard.ts`: the fall alone on the next beat; the bars still go under at the blow); its
  bars running on to the fall as order 80's: `own` never made.
- **Music and effects apart**: `choice` not called in `main.ts` (the card's button mutes everything, as before; `viking.music` is then
  never read).
