# Order 70: the sound, measured

Branch `sound-measured` (from `origin/main` at `04e2f6b`), not pushed. Lars has not played or heard anything. Every hand-back since order
21 ended "no sound heard"; this order worked out by arithmetic what the sounds will do in a speaker, without one, measured them, made files
he can listen to, and mended nothing, because nothing measured as a fault the order names. It does not judge whether a sound is good.

No change to play, pictures or words, and none to the game's code: no file under `apps/viking/src`, `packages/` or `apps/landing` was
touched. What changed is a tool and its test (`apps/viking/tools/hear.ts`, `tools/hear/`, `tools/hear.test.ts`), this folder, and the docs.

| Item | Done? |
|---|---|
| 1. A renderer that needs no browser | Done: `tools/hear.ts` with `tools/hear/audio.ts`, driving the real code through a pretended Web Audio; proved by six tests; and checked against headless Firefox's own Web Audio rendering offline (63 of 67 sounds within 0.5 dB) |
| 2. Every sound, measured | Done: 67 single sounds and 12 states of the tune a row each (`sounds.md`); every level's loudest moment from 340 sloppy runs and the encore's tune with its loudest effects; five sheets of pictures |
| 3. Files he can listen to | Done: `bun tools/hear.ts --wav <dir>`, 79 WAVs and `tour.wav` (not committed); `resources.md`, `from-a-phone.md`, `for-lars.md` |
| 4. Mend only what is a fault by measure | Done, nothing to mend: no worst case clips and no sound clicks; four rows more than 12 dB from their family's middle listed for Lars; the test that holds it, failing on a planted fault |
| 5. What remains | Done: below, and "What arithmetic cannot say" |

## 1. A renderer that needs no browser

`apps/viking/tools/hear.ts` (the command line, the table of what asks for each sound, the measures, files and sheets) and `tools/hear/`:
`audio.ts` (the pretended Web Audio and the renderer), `measure.ts` (the measures), `fft.ts`, `picture.ts` (the sheets, written as plain
bytes by the repository's `tools/png.ts`), `runs.ts` (the sloppy runs' record of what sounded when) and `worst.json` (the worst cases the
test renders again). No page imports any of it: the build is byte for byte what `origin/main` builds (Measures).

**It drives the real code.** `synth(seed)` gives the kit's real `createSfx` (`packages/pixelkit/src/sfx.ts`) a pretended `window` whose
`AudioContext` records every node made, every connection (to a node or to a parameter), every start and stop, every `.value` and every
scheduled value; it fires the first key (the synth makes nothing before it) and the synth unlocks as it does in the page. The page's own
sounds are its real `VOICES` (`render/feel.ts`) played through the synth's `voice`; the tune is the real `encoreMusic()` (`game/tune.ts`)
asked once a step with a pretended Loki, as the page asks it once a frame. The tool sets the context's clock (`currentTime`) before each
call. A change to any sound changes what is rendered; a new name in `SfxName` (read from `sfx.ts`'s source) or a new voice is in the table
without being added (its "where" then says it has not been read yet).

**What it renders** (by the Web Audio specification, W3C 2021; each said at the top of `audio.ts`):

- `setValueAtTime`, `linearRampToValueAtTime` and `exponentialRampToValueAtTime` as the specification computes them, sample by sample
  (every parameter the code uses is a-rate), with the ramp's start at the event before it; before any event a parameter has its default
  or the value given to `.value` (the default matters: a gain is 1 until its first event). The synth's floor of 0.0001 is simply the
  value its ramps go to. What is connected to a parameter is added to it (the bleat's vibrato: a 22 Hz sine of 40 Hz into its frequency).
- Oscillators of the four types the code uses, from the specification's Fourier series. **Band-limited**: each sample sums only the
  harmonics under half the sample rate at the pitch it is at (from tables of 4,096 points, cached by the number of harmonics), and the
  waves are scaled as Chromium scales its basic waves (Firefox shares that code): by the peak of the series with 2,048 harmonics. So a
  square's or sawtooth's peak is about 1 (its Gibbs ripple) and its RMS 0.85, where an ideal +-1 square's is 1. **Why it does not matter
  for the measures**: rendered with naive waves instead, no sound's peak moves by more than 2.65 dB (Loki's pose, two sawtooths and a
  square), its A-weighted level by more than 1.68 dB, its RMS by more than 1.53 dB (`sounds.md`, "Band-limited or naive"); the nearest any
  moment comes to clipping is 16.5 dB away, and the family comparison's line is 12 dB.
- The noise: the synth's half second of noise, filled once from `Math.random` when it unlocks, through a biquad lowpass whose frequency
  ramps, Q 1 taken in decibels as the specification says for lowpass and highpass, coefficients computed each sample; the buffer plays
  from its start at rate 1 until its stop or its end. **The code does not seed it** (each visit to the page has its own noise), so the
  tool seeds `Math.random` while the synth unlocks, and every sound with noise is measured on eight seeds: the spread is in `sounds.md`
  (the widest: a ledge's rattle, its peak over 10.0 dB and its A-weighted level over 8.6 dB, and his footstep's over 8.9 and 7.8; 28 of
  the 34 sounds with noise move under 2 dB by that level).
- The master: one gain of 0.14 into the destination. **Nothing else is in the chain**: no compressor, limiter, panner or delay
  (`sfx.ts` and every caller read: the viking page, the maze and the front page all play through `createSfx`; the maze makes no sound
  of its own, `joins.test.ts` holds that). The renderer throws on any node or automation it does not model, naming it.

**What it does not model**, and how far its numbers can be trusted: a source starting a fraction of a sample after its time (it starts
at the first sample at or after it; the browsers interpolate), Chromium's tables a third of an octave apart blended two at a time (this
takes the exact number of harmonics), the 128-sample blocks a browser renders in (the code schedules by time, so nothing falls on a
block), and everything after the destination: the operating system's mixer, a phone's own limiter and its speaker. The levels are the
signal the page hands the browser; a phone's speaker will change the low end beyond any of these numbers (item 2, "a phone").

**Checked against a browser's own Web Audio.** Headless Firefox plays no sound, but it renders Web Audio offline: a scratch page
(`~/.cache/claude-scratch-larshansen/o70/browser/`, not committed: `page.html`, `serve.ts`, `compare.ts`) gave the kit's real synth,
bundled from `sfx.ts`, an `OfflineAudioContext` at 44.1 kHz in place of its AudioContext, seeded `Math.random` as the tool does while it
unlocked, played each of the 67 single sounds and posted the samples back to a server of its own on port 5186 (stopped after; nothing
live was opened). Against the tool's render of the same sound on the same seed: **63 of the 67 within 0.5 dB in peak, RMS and LAF alike,
66 of 67 within 0.5 dB in LAF**, the samples' correlation 0.9999 at the median and over 0.995 for 65; the first samples of a noise burst
the same to three figures. The four outside: the plough's rev (peak 0.75 dB under Firefox's), the hurra (0.58), the bleat (0.52), all in
a sawtooth's or a noise burst's highest sample, their levels within 0.2 dB; and a ledge's rattle, 2.8 dB louder here by LAF. The rattle's
first burst is the same in both; its second and third, which start between two of a browser's 128-sample blocks, are 5.5 dB quieter in
Firefox in their first 300 samples, most likely because Firefox computes a filter's coefficients once a block (the frequency at the
block's start is the filter's default, 350 Hz, before the burst's 600 Hz is set), where the specification, Chromium and this tool take
them sample by sample. Chromium could not be asked (it cannot render headless on this Pi). So the tool's numbers stand for what a
browser renders to within half a decibel for almost every sound, and a browser's own ways can move a short burst by a few.

**Proved on what is known exactly** (`tools/hear.test.ts`, in the viking suite): a sine of 1 kHz at 0.5 has its peak (0.5) and RMS
(0.3536) to four places; an exponential ramp from 1 to 0.01 is 0.1 at half time, a linear one its mean, the synth's 8 ms rise its
geometric mean at 4 ms; two sounds at once (the jump and a splash) are their sum to a ten-millionth, sample by sample; the noise is the
same on one seed and differs on another, and a splash's A-weighted level moves under 3 dB over eight; a lowpass at its frequency passes
a sine 1 dB louder (Q 1 dB, as the specification says) and an octave above it more than 9 dB down; the square's scale is 1/1.179 and a
rendered square's peak within 3 % of 1 and RMS 0.848 (the naive one's 1). Two more hold that the record is the code's: every `SfxName`
and every voice is in the table, and every kit sound `main.ts` plays is in the record's copy of its `react`. Nine tests with the worst
cases, 1.9 s in all on a loaded Pi.

## 2. Every sound, measured

`sounds.md` in this folder, written by `bun tools/hear.ts --table sounds.md --logs <runs>`: a row a sound, in four families (the things
he does; the things done to him; the things of the world; the stings), then the tune's states. Each row: where it is asked for (the file
and what he does), how often it can repeat by the code and in the runs, its length, peak, RMS, LAeq (A-weighted RMS over its length) and
LAF (its highest A-weighted Fast level, 125 ms, what a meter shows for a short sound), its lowest and highest pitch, its energy in the
three bands, whether it lives under 250 Hz, its edges and its mean. The scale: dB of the sample value at the speaker, 0 dB being 1.0.

- **67 single sounds**: the kit's 26 names (`coin` at its first note and its eighth, the highest in the runs; `bell` at 0 and 4, the
  highest any bell or chime has; `pickup`, the rune, at 0 and 9, Gamle Oslo's) and the page's 38 voices. Two kit names are asked for by
  no page (`hurt`, `splash`: the viking page plays `feel`'s voices of the same parts). The maze's own sounds and the front page's are
  kit names (the maze: step, gate, hiss, curse, pickup, land, stone, teleport, door, fanfare; the front page: door, and step, jump and
  land through the kit's scene).
- **The tune**, from the real music: as Loki wakes (the intro's bar), glammed (all four), after the first hit (drums, bass, riff), after
  the second (drums and bass), the plain notes after the third; and the audition's seven parts (`?debug&music=`).
- **Loudest and quietest**: by its peak the cannon (-25.8 dB, 0.051 of full scale), then a splash, the gate, the maze's stone (-27.3 to
  -27.6); by LAF the rune's highest note (-42.7 dB(A)), the card's clear (-43.7), the fanfare (-44.2), a bell's highest (-44.5). The
  quietest: a ledge's rattle (LAF -73.6, peak -52.4), his footstep (-72.7), a landing (-68.8), a throw (-64.8). The band is -50.2 dB(A),
  the plain notes -46.2.
- **The middles of the families** (by LAF): the things he does -52.9, done to him -51.1, the world -54.8, the stings -57.7.
- **A phone**: 17 of the 67 sounds have most of their energy under 250 Hz, where a phone's speaker gives almost nothing: the door (99 %;
  what is left above 250 Hz is 22 dB under the whole), the gate (99 %, 21 dB), the thud (99 %, 21 dB), the arrive (97 %, 16 dB), the
  cannon (92 %), the glug, the serpent's rear, the maze's stone, the boss hit, the wake, the growl, the lost life, the rev, the headliner,
  the crumble, the stab and the curse; and the tune's drums, bass and riff (the band 88 %, 9 dB). The pure sines among them (the door's,
  the gate's, the thud's, the cannon's, the kick's, 40 to 140 Hz) have nothing above it but their noise; the squares and sawtooths keep
  their harmonics.
- **Edges**: no clicks. Every tone starts at the floor (0.0001) and rises in 8 ms; it ends at the floor 20 ms before its oscillator
  stops (that step is under -97 dB, below a 16-bit file's smallest). A burst of noise starts at its full gain, but its first sample is
  the lowpass's first output, no larger than the steps inside it (the largest edge of any voice is the intro crash's start, -61.5 dB
  against -37.8 dB inside). **Two noise bursts are cut short**: the tune's crash (1.1 s asked) and the plough's rev (0.9 s) outlast the
  synth's half second of noise and stop at 0.5 s, the crash 25.3 dB and the rev 32.3 dB under its start; the step there is smaller than
  the steps in the 10 ms before it (the lowpass smooths it). Not a click; the crash loses the quietest 0.6 s of its fade.
- **The mean**: the largest is the gate's, -1.5e-4 (-76.7 dB); nothing is left over DC.
- **Repeats**: the code's rule, and in the runs the shortest gap: his footsteps every 14 steps (8 when he stops and starts), skilling
  one step apart in a row, a statue's wake one step apart when he turns back and forth (Vigelandsparken), and `feel`'s "arrive" every
  second or third step and four at once (below, "found").

**The worst cases.** By the game's own rules of what can sound together: the synth has no limit of voices and nothing cuts a sound
(each call makes new nodes; nothing is stopped early), so everything asked for sums at the master. The record of what sounded when comes
from the sloppy player's runs (`tools/hear/runs.ts`): 340 runs, seeds 201 to 210 at +-2 and +-4 steps, every level and the encore,
played through the sloppy player unchanged with `feel`'s real answers, the kit's footsteps and jump and the encore's music attached
through its own step hook. Each run's record played into the real synth gives each level's loudest sample (what sounded there by
the names in `sounds.md`: kit, the kit's named sounds; tune, the encore's notes; the rest `feel`'s own voices):

| Level | Loudest moment | What made it |
|---|---|---|
| Langkaia | 0.149 (-16.5 dB) at 53.2 s, +-4 seed 206; on noise seeds 1 to 8 0.129 to 0.145 | arrive x16, leave x2 |
| Akershus | 0.087 (-21.2 dB) at 39.1 s, +-2 seed 203; on noise seeds 1 to 8 0.075 to 0.087 | thud, kit door |
| Rådhuset | 0.070 (-23.1 dB) at 39.0 s, +-2 seed 206; on noise seeds 1 to 8 0.065 to 0.070 | thud, kit bell 3 |
| Slottet | 0.065 (-23.7 dB) at 26.5 s, +-2 seed 210; on noise seeds 1 to 8 0.064 to 0.066 | kit bell 2, thud, kit jump |
| Holmenkollen | 0.061 (-24.3 dB) at 20.9 s, +-2 seed 205; on noise seeds 1 to 8 0.045 to 0.060 | kit cannon, kit door |
| Akerselva | 0.132 (-17.6 dB) at 78.5 s, +-4 seed 206; on noise seeds 1 to 8 0.112 to 0.128 | arrive x23, leave |
| Nordmarka | 0.077 (-22.3 dB) at 82.6 s, +-4 seed 202; on noise seeds 1 to 8 0.068 to 0.080 | kit cannon, lifeLost, hurt, kit jump |
| Stortinget | 0.054 (-25.4 dB) at 24.3 s, +-2 seed 209; on noise seeds 1 to 8 0.050 to 0.056 | thud, leave, arrive |
| Ekeberg | 0.059 (-24.6 dB) at 21.4 s, +-2 seed 203; on noise seeds 1 to 8 0.055 to 0.059 | thud, kit coin 0 |
| Gamle Oslo | 0.068 (-23.4 dB) at 29.5 s, +-2 seed 210; on noise seeds 1 to 8 0.060 to 0.067 | thud, kit coin 1, kit flag |
| Bygdøy | 0.074 (-22.6 dB) at 56.7 s, +-4 seed 206; on noise seeds 1 to 8 0.064 to 0.072 | arrive x2, leave x2 |
| Vigelandsparken | 0.060 (-24.5 dB) at 24.8 s, +-4 seed 206; on noise seeds 1 to 8 0.048 to 0.059 | arrive x2, kit step |
| Korketrekkeren | 0.045 (-26.9 dB) at 45.9 s, +-4 seed 209; on noise seeds 1 to 8 0.045 to 0.061 | lifeLost, hurt, pit |
| Østensjøvannet | 0.055 (-25.2 dB) at 20.2 s, +-4 seed 205; on noise seeds 1 to 8 0.042 to 0.068 | splash, hurt |
| Bjørvika | 0.056 (-25.0 dB) at 90.5 s, +-2 seed 207; on noise seeds 1 to 8 0.042 to 0.068 | splash, hurt |
| Gamlebyen | 0.059 (-24.6 dB) at 103.5 s, +-2 seed 203; on noise seeds 1 to 8 0.054 to 0.059 | thud, kit fanfare |
| The encore | 0.078 (-22.1 dB) at 7.5 s, +-4 seed 206; on noise seeds 1 to 8 0.065 to 0.078 | tune x5, kit cannon |

The sum of the peaks of what sounds at each moment (no phase can make it louder) is at most 0.571 (Akerselva), still under 1.0. **The
encore's tune with the loudest effects over it**: the encore's loudest effects in its runs (a jump, a heart lost and the cannon, 0.068
alone) laid over the band at every step of its loop: at most 0.105 (in bar 8) on noise seed 1, 0.113 on seeds 1 to 4 in that bar
(`bun tools/hear.ts --check`); the band alone 0.045. **Nothing clips**: the
loudest moment of all is 0.149, 16.5 dB under clipping.

**Pictures**, in `~/.cache/claude-scratch-larshansen/o70/shots/`: `sounds-he-does.png`, `sounds-done-to-him.png`,
`sounds-world.png`, `sounds-stings.png` and `sounds-tune.png`, each sound a row: its waveform as an envelope in dB (-90 at the middle
line, -10 at the edge, dots at -70, -50 and -30) and its spectrogram (40 Hz to 20 kHz upward on a log scale, lines at 250 and 2,000 Hz),
1.2 s across for single sounds and 32 s for the tune, on one scale throughout.

## 3. Files he can listen to

`bun tools/hear.ts --wav ~/.cache/claude-scratch-larshansen/o70/wav` (in `apps/viking`, about 8 s on the Pi) writes 79 WAVs, 16-bit mono at
44.1 kHz (each sound and each state of the tune, named by its row: `kit-cannon.wav`, `page-arrive.wav`, `tune-band.wav`,
`audition-drums.wav`), `tour.wav` (every sound in the order he meets them, a second of quiet between, the tune's five states last; 3.2
minutes) and `tour.txt` (what plays when). The order is the first sounds of each level in the runs, in play order, with the map's, Game
over, the mound's and the bracteate's (which the runs do not reach) put where he meets them; the two kit sounds no page asks for are not
in it. They are at the game's own level, not raised (the loudest sample in the tour is -25.8 dB), so they sound as quiet as the game
will: turn the volume up as for the game. None is committed.

`handbook/resources.md` ("Hearing the sounds") and `from-a-phone.md` ("Hearing the sounds") give the one command, how to play one on the
Pi (`aplay`, `pw-play`, `ffplay` and `vlc` are installed; the Pi's only outputs are its two HDMI ports; nothing was installed and nothing
was played), and how to copy the folder to a phone over ssh (`scp -r lars@rpi.local:.cache/claude-scratch-larshansen/o70/wav .`) or open
`tour.wav` in the phone's browser from a server on the wifi. In `for-lars.md` the line that said nobody had heard a sound now says they
are measured, where the table is and how to hear the tour (two lines more).

## 4. Mend only what is a fault by measure

- **Clipping in a worst case**: none. The loudest moment is 0.149 (Langkaia); with the tune, 0.113. Nothing was lowered: the tune's level
  and the synth's master are as they were.
- **A click at a sound's start or end that the viking page's own code causes**: none (item 2, "Edges"). Nothing changed.
- **More than 12 dB from the middle of its family, by LAF**: listed for Lars, not mended (`sounds.md`):
  - his footstep (kit `step`): -72.7 dB(A), 19.8 dB under the middle of the things he does (-52.9); over eight noise seeds -78.8 to -71.0;
  - a landing (kit `land`, his helmet as he arrives, and `feel`'s `land`, the same parts): -68.8, 15.9 under; over eight seeds -73.3 to
    -67.0;
  - a ledge's rattle before it goes (`feel`'s `rattle`): -73.6, 18.7 under the middle of the things of the world (-54.8); -80.3 to -71.7.
  None is more than 12 dB louder than its family.
- **`packages/pixelkit/src/sfx.ts`**: not changed. No fault in it passed the order's three: its noise outlasted by the crash and the rev
  is not a click (item 2), and lengthening the buffer is not a mend the order allows. The front page and the maze's page play exactly
  what they played; their pictures are untouched (the front page 28 of 28).

**The test that holds it** (`tools/hear.test.ts`, "the worst cases"): each level's loudest moment as found (`tools/hear/worst.json`:
the record from 2.5 s before it to it) played again into the real synth, and the encore's loudest effects laid over the real music's
band at every step of its loudest bar; none may reach 1.0. No limit of voices: everything sums, as in the synth. In the suite it renders
one noise seed (1.7 s alone); `bun tools/hear.ts --check` renders four (its highest: Langkaia 0.139, Akerselva 0.125, the encore's
tune with its effects 0.113; "none over 1.0"). **Planted**: `PLANT=loud bun test tools/hear.test.ts` makes the
synth's master eight times louder (1.12 for 0.14) and the test fails, Langkaia's moment at 1.037.

## 5. What remains

**Found, not mended (it is not one of the order's three faults)**: `feel`'s "arrive", a clunk meant for a lift or a train coming to a
stop (`render/feel.ts`, `step`, "Only what stops on its way"), compares the carrier's drawn place, rounded to whole pixels, with the
step before. A carrier moving slower than a pixel a step stands still in that rounding on some steps (every second or third at 0.4 to
0.6 px a step, every fifth at 0.8), so the clunk is asked for each time:

| Level | Arrives a minute in the runs | Most at once | Longest stretch with one every 3 steps or less |
|---|---|---|---|
| Akerselva (16 logs on the river at 0.45 px a step) | 1,990 | 4 | 48 s |
| Langkaia (rafts and boats at 0.4 and 0.6) | 450 | 4 | 2 s |
| Bygdøy (0.8) | 50 | 2 | 0.1 s |
| every other level | 3 to 15 | 1 or 2 | none |

Four at once are in step (the same parts started on the same sample), so they add: Langkaia's and Akerselva's loudest moments (0.149 and
0.132) are four arrives started together, with a dozen and more of them and a leave or two still sounding. With every arrive taken out
of the record (`~/.cache/claude-scratch-larshansen/o70/bin/noarrive.ts`) they would be 0.055 and 0.069, and the loudest moment of the
game Akershus's thud and door (0.087). Mending it changes no sound's parts and no play, only how often one is asked for; a later order
could ask for it when the carrier's own place (not its drawn one) stands still. `feel.test.ts` counts the hooks' clunks, not a slow
carrier's.

**Doubts for the planner**:

- ADR 0055 says the band "sits under the game's own sounds (its loudest moment, all parts on a downbeat, sums to 0.73 against the
  game's single sounds of 0.1 to 0.5)": a sum of volumes. By measure the band's A-weighted Fast level is -50.2 dB(A), above every one of
  the encore's own stings and tells (the jaws' snap and the house lights -52.8, a boss hit -52.9, the serpent's rear -56.1, the club's
  growl -57.8, a piece of glamour -58.0, the rev -58.1, the headliner -61.0, his pose's stab -63.9) by 2.6 to 13.7 dB. Not changed (ADR
  0055 stands, and the tune's level is his); whether the ADR's sentence should say so is the planner's.
- The whole game is quiet: its loudest sample anywhere is 0.149 (-16.5 dB) and its loudest single sound peaks at 0.051 (-25.8 dB), with
  the synth's master at 0.14. A phone at a given volume will play it well under a video or another game. Not a fault by the order's
  measures (only clipping is); a level for Lars to judge.

## What arithmetic cannot say

- Whether any of it sounds good, reads as what it stands for (a clunk as a raft stopping, a crash as a crash), or is pleasant over a
  level's length: only a person.
- A phone's own speaker (its low end, its resonances, how loud it goes) and its limiter or loudness processing, which can squash a loud
  moment or raise a quiet one; headphones are another thing again.
- Each browser's own oscillators (their tables, their interpolation, a fraction of a sample at a start), its output's resampling to the
  phone's rate (48 kHz on most), and any audio processing of the operating system.
- What the noise sounds like on a given visit: it is new each time the page unlocks its sound; the table gives the spread over eight.
- The sounds the runs do not reach (the map's, the mound's, the bracteate's, the feather's): measured alone, not in a moment with others.

## Measures

| Measure | Result |
|---|---|
| Tests | `packages/pixelkit` 157 pass, `packages/maze` 269 pass, `apps/landing` 18 pass, `apps/viking` 597 pass (origin/main 588; the nine new are `tools/hear.test.ts`'s, 1.9 s of the suite); 0 fail anywhere. `PLANT=loud bun test tools/hear.test.ts` fails, as it should (Langkaia 1.037) |
| tsc | Exit 0 inside each of `packages/pixelkit`, `packages/maze`, `apps/landing`, `apps/iron-maze`, `apps/viking`, and from the root with the workspace's own TypeScript (`apps/viking/node_modules/.bin/tsc -p <each>`). The tool is outside the app's `tsc` (tools stay outside it, `lessons.md`); checked with a passing scratch config that includes it, under the app's strict settings |
| `bun run build` | Exit 0 at the root, all five apps |
| First script | 56,043 bytes by GNU gzip (`gzip -c`; origin/main 56,043; raw 138,580 both). Nothing of the tool is in it |
| Files that grew | None. Every file of the viking page's build (54), the front page's (6) and the maze's page (7) is byte for byte origin/main's (`diff -r` of the two `dist` folders, origin/main built from its archive the same hour): nothing of the tool is in any page's bundle |
| The viking suite's time | Alone, in turn, the same hour (06:45 to 06:59), nothing else running: the branch 215.16 and 214.76 s, origin/main 211.92 and 214.20 s; 597 and 588 tests, 0 fail; on the means 1.9 s more (214.96 against 213.06 s), within the 5 s allowed: about what `tools/hear.test.ts` takes |
| Front page | 28 of 28 byte-identical (`handbook/scripts/frontgate.sh` against the references on disk, from this branch's `apps/landing` build served on 5180; nothing in `packages/pixelkit` or `apps/landing` touched) |
| Sloppy run files | Seeds 201 to 260 at +-2 and +-4, all sixteen levels and the encore, on origin/main's archive and the branch: the 17 files' md5 sums the same, and the same as orders 66 to 69 listed: Langkaia `dd2406a1c3c0`, Akershus `49f3e97eed34`, Rådhuset `cff8003d1f27`, Slottet `0a1e506dd82b`, Holmenkollen `18922a6cdd8b`, Akerselva `40b9c2ab91b0`, Nordmarka `58bfcf501657`, Stortinget `d327a7905945`, Ekeberg `0de3bcfdf03a`, Gamle Oslo `ec4e38c6dea5`, Bygdøy `452e8abd9652`, Vigelandsparken `ac65016a97f9`, Korketrekkeren `90ecd44e4ead`, Østensjøvannet `7bb99e49f57b`, Bjørvika `1fdbdf511c68`, Gamlebyen `54db73ff6304`, the encore `112b3fb514ab`. The sound record's runs (`tools/hear/runs.ts`) play the sloppy player unchanged: its `sloppy.ts` and `fresh.ts` are as they were |
| The maze's runs | `packages/maze/tools/runs.ts` on both checkouts: every level, both speeds, 18 runs, each fingerprint the same; the ghosts byte-identical; origin/main's seven ghosts replayed on the branch, each ends in its finish |
| Cost a frame | Unchanged: no drawing and no code of the page changed (the builds are byte-identical), so not measured again |
| Pictures of every level | Not retaken: the viking page's build is byte-identical with origin/main's, so no picture can differ; no redrawn thing stands anywhere |
| LEVELS.html | Pictures not retaken (the same reason) and its words true (it says nothing of the sound's measures); the FACTS block unchanged (no level changed) |
| The page of every figure | `tools/figures.ts` into `o70/figures/` and origin/main's into `o70/figures-main/`: 219 files each, every one byte-identical; none new, none changed |
| Sound files | 79 WAVs and `tour.wav` (41 MB with `tour.txt`) in `~/.cache/claude-scratch-larshansen/o70/wav/`, none committed: `git ls-files` lists no sound file |
| Docs | Plain text, no control characters (checked with `grep -P` for bytes 0 to 31 but tab and newline); no street address, nothing personal about Lars |

## What only a person can judge, as a list for Lars

- With sound on, at the volume you play at: is the game loud enough beside the rest of the phone? (its loudest moment is 16.5 dB under
  clipping; the tour plays everything at the game's level)
- Your footsteps and the landings: 16 to 20 dB under the rest of what you do. Too quiet to hear, or right for a footstep?
- A ledge's rattle before it goes (Rådhuset's bells, the stair of ledges): 19 dB under the other sounds of the world. Heard in time?
- The encore's band against Loki's stings: the band measures louder than every one of them. Do the stings come through?
- On the phone's speaker: the door, the gate, the cannon's thump, the thud of a long fall and the band's drums and bass live under
  250 Hz. Heard at all?
- Near Akerselva's logs and Langkaia's rafts: a clunk many times a second (found here, not mended). Annoying, or not noticed?
- Everything else in `for-lars.md` "With sound on": too loud, too quiet, too many?

## Departures, doubts, found and not fixed

- **Nothing was mended.** The order's three faults by measure were looked for and none was found: no worst case clips (the nearest
  16.5 dB away) and no edge clicks. The four rows more than 12 dB from their family are listed, as the order says. No line of the game's
  code changed, so no sound, picture, word or run changed; the builds are byte for byte `origin/main`'s.
- **Found, not fixed**: `feel`'s "arrive" every second or third step near a slow carrier (item 5), because it is not one of the order's
  three faults; it makes the two loudest moments in the game. The crash's and the rev's noise stopping at the buffer's half second (not a
  click; lengthening the buffer is a change to `sfx.ts` the order does not allow for it).
- **A copy of the page's own `react`** (`kitSounds` in `tools/hear/runs.ts`): `main.ts` needs a browser, so the kit sounds it plays for
  the rules' events are copied line for line; `hear.test.ts` fails if `main.ts` plays a kit sound the copy does not name (it cannot see a
  changed condition). The arrival's thud, the door he came in by, the map's and the mound's sounds are not in the runs' record; each is
  measured alone.
- **The camera the record hears with** is the sloppy player's own view on him (385 x 207 art pixels, a 1920 x 1080 screen), so what
  `feel` sounds only when it is on the screen (a statue turning, an invader turning on him) is counted as on such a screen, not an upright
  phone's.
- **The cards' sounds** come a flight after the rune (50 steps, or the level's flourish), and the "lifted" sting is played at Gamle Oslo's
  and Gamlebyen's cards as if each finishes its line (the loudest case; in play it comes only with a line's last rune).
- **The music is asked once a step** of the run, where the page asks it once a frame: the same on a phone that keeps sixty frames a
  second. On a slow frame the page's sounds of two steps start together; that is not in the record.
- **The runs** are seeds 201 to 210 at +-2 and +-4 (340 runs), not the 1,020 of the run files' seeds 201 to 260: rendering a run takes
  a second or three, and the loudest moments were the same kind on every seed (a thud, a cannon, a splash, the arrives).
- **The test renders one noise seed** in the suite (its time); `bun tools/hear.ts --check` renders four. The worst moments it holds are
  those found in the runs (`worst.json`); a moment the runs never made is not held by it, though the sum of the peaks of everything
  sounding at any found moment is at most 0.571.
- **The climbing sounds' second rows** are at the highest note the game reaches (a bell's 4, the rune's 9) or the runs reached (a
  skilling's 7): the code would climb a skilling further.
- **No ADR amended**: no decision changed. ADR 0055's sentence on the band's level is a doubt for the planner (item 5), not changed.
- **LEVELS.html's pictures were not retaken**: the viking page's build is byte-identical with `origin/main`'s (every file), so no picture
  of it can differ; the page of every figure was rerun on both and is byte-identical (219 files).
- **Nothing was played aloud**: the Pi's players were found (`aplay` and others), none was run; nothing was installed.
