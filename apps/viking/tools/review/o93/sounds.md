# Order 70: every sound, measured

Written by `bun tools/hear.ts --table <this file> --logs <runs>` (in `apps/viking`), of the sound code as at `8b83cbd`. Nobody has heard
these sounds: they are worked out by arithmetic from what the code asks of Web Audio (`tools/hear/audio.ts` says what is
modelled and what is not). The numbers say how loud, how long, how high and where; not whether a sound is good.

How to read it:

- **dB**: of the sample value at the speaker, 0 dB being 1.0, where a converter clips. A full-scale sine's RMS is -3.0 dB on
  this scale. Everything is after the synth's master (the viking page's level, 3.517 as heard) and, since order 78, its
  limiter (`LIMIT` in the kit's synth, modelled by Chromium's kernel). A 16-bit file's smallest step is -90.3 dB.
- **Peak**: the largest sample. **RMS**: over its length (from its first sample to the last within 60 dB of its peak).
- **LAeq**: the A-weighted RMS over its length (IEC 61672's A-weighting, applied to its spectrum). **LAF**: its highest
  A-weighted level with the Fast time weighting (125 ms), what a sound level meter shows for a short sound. The families are
  compared by LAF. Both in dB(A) on the scale above.
- **Pitch**: the lowest to the highest fundamental of its tones (with the bleat's vibrato), Hz; **noise**: the range its
  noise's lowpass sweeps.
- **Energy**: its share under 250 Hz, 250 to 2,000 Hz, over 2,000 Hz, in per cent. **Phone**: a sound with most of its energy
  under 250 Hz (a phone's speaker gives almost nothing there), and how much quieter what is left above 250 Hz is.
- **Edge**: the largest step at a voice's start or end, against the largest step inside that voice. A click is an edge larger
  than every step inside and larger than a 16-bit step.
- **Mean**: its mean over everything rendered (what is left over DC).
- **Noise**: the synth fills its half second of noise with `Math.random` once a visit (not seeded); a sound with noise is
  measured on 8 seeds: its row is seed 1, the brackets the lowest and highest of the 8.
- **Repeats**: the code's rule; then, in the sloppy player's runs (340 runs: seeds 201 to 210 at +-2 and +-4 steps, all
  sixteen levels and the encore), in how many it sounded and the shortest gap between two of it, in steps of 1/60 s (0: two
  at once). A sound the runs never reach (the map's, the mound's, the bracteate's) says so.

## He does (the middle of the family: LAF -24.8 dB(A))

| Sound | Where it is asked for | Repeats | Length s | Peak | RMS | LAeq | LAF | Pitch Hz | Energy % | Phone | Edge (inside) | Mean |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| kit step | viking levels: seven steps into a walk, then every 22.4 px he walks (by his stride, order 72: the kit's `afterStep` from `main.ts`); the front page and the maze (`packages/maze/src/scene.ts`): every 14th step he walks on the ground | every 14 steps (0.23 s) at the classic body's run, every 11.2 at the snappy body's; in 340 of 340 runs, shortest gap 5 | 0.033 | -17.8 (-23.5 to -15.2) | -34.6 | -35.9 | -42.0 (-46.7 to -40.2) | noise 150 to 3200 | 5 / 83 / 12 |  | -54.4 (-30.1) | -1.3e-12 |
| kit jump | each jump: viking levels (`afterStep`), the front page | each jump; in 340 of 340 runs, shortest gap 13 | 0.096 | -2.7 | -20.8 | -25.4 | -27.3 | 260 to 480; noise 150 | 8 / 87 / 5 |  | -655.4 (-6.7) | 1.2e-7 |
| kit land | viking: his helmet landing as he arrives in a level (`main.ts`, `stepArrival`); the front page: a hard landing (`hardLanding`); the maze: he falls | once a level (viking); each hard landing; not in the runs | 0.050 | -15.5 (-20.9 to -12.7) | -32.1 | -34.3 | -38.8 (-42.5 to -36.9) | noise 100 to 3200 | 15 / 74 / 11 |  | -50.3 (-26.1) | -7.7e-13 |
| kit door | viking: through a door, and into a cannon (`ev.loaded`, `main.ts`); the front page's doors; the maze: a level cleared | each door or cannon; in 40 of 340 runs, shortest gap 64 | 0.232 | -6.4 (-6.8 to -5.3) | -20.3 | -34.8 | -33.3 (-34.1 to -32.6) | 60 to 110; noise 150 to 3200 | 97 / 3 / 0 | low: -14.9 dB left | -48.4 (-24.2) | -8.4e-12 |
| kit pickup 0 | viking: the rune, its note the rune's place (`main.ts`); the maze: the key | once a level; in 287 of 340 runs, shortest gap - | 0.240 | -2.4 | -17.6 | -19.2 | -17.9 | 523 to 784; noise 150 | 0 / 99 / 1 |  | -69.4 (-23.7) | -2.8e-7 |
| kit pickup 9 | viking: the rune, its note the rune's place (`main.ts`); the maze: the key | once a level; in 287 of 340 runs, shortest gap - | 0.238 | -2.2 | -17.8 | -16.7 | -15.5 | 1759 to 2636; noise 150 | 0 / 37 / 63 |  | -71.2 (-13.8) | -3.1e-8 |
| kit teleport | the maze: a teleport stone | each stone; not in the runs | 0.169 | -3.3 (-4.0 to -2.7) | -19.2 | -19.9 | -20.4 (-20.5 to -20.4) | 659 to 1759; noise 150 to 7000 | 0 / 96 / 4 |  | -42.6 (-17.1) | 2.3e-11 |
| kit gold | viking: the bracteate, the first time (`main.ts`) | once a level; not in the runs | 0.214 | -3.6 | -19.9 | -19.0 | -17.8 | 1046 to 1567; noise 150 | 0 / 97 / 3 |  | -70.2 (-7.7) | -2.5e-12 |
| kit coin 0 | viking: a skilling taken (`main.ts`); its note climbs the pentatonic set with each taken close together | each skilling; in 320 of 340 runs, shortest gap 1 | 0.065 | -2.6 | -18.4 | -19.8 | -23.1 | 523 to 1046; noise 150 | 0 / 100 / 0 |  | -69.6 (-22.9) | 1.2e-7 |
| kit coin 7 | viking: a skilling taken (`main.ts`); its note climbs the pentatonic set with each taken close together | each skilling; in 320 of 340 runs, shortest gap 1 | 0.065 | -2.5 | -18.8 | -17.8 | -21.2 | 1318 to 2636; noise 150 | 0 / 59 / 41 |  | -76.2 (-21.8) | -3.7e-8 |
| kit stomp | viking: a drum he bounces on (`ev.drum`), the plough's clothesline (`main.ts`) | each bounce; in 40 of 340 runs, shortest gap 50 | 0.087 | -5.2 (-5.2 to -3.7) | -23.1 | -27.6 | -29.8 (-30.1 to -29.3) | 220 to 440; noise 150 to 800 | 27 / 68 / 5 |  | -63.2 (-30.4) | -1.4e-11 |
| kit life | viking: the cheese, a life (`main.ts`) | once a level; in 40 of 340 runs, shortest gap - | 0.269 | -2.8 | -17.6 | -18.6 | -17.6 | 523 to 1046; noise 150 | 0 / 99 / 1 |  | -70.7 (-26.5) | -2.9e-8 |
| kit dash | viking: the ski pole's dash with the classic body (`feel`'s `react` since order 72, `main.ts` before; the snappy body's is `feel`'s `quickDash`) | each dash; in 75 of 340 runs, shortest gap 183 | 0.118 | -5.5 (-5.9 to -2.7) | -23.7 | -23.3 | -24.4 (-25.3 to -24.1) | noise 150 to 6000 | 1 / 25 / 74 |  | -33.8 (-7.2) | -6.0e-12 |
| kit bench | viking: he sits on a bench (`main.ts`) | each sitting; in 118 of 340 runs, shortest gap 437 | 0.548 | -4.6 | -19.5 | -23.0 | -19.6 | 392 to 523; noise 150 | 0 / 100 / 0 |  | -70.2 (-30.1) | 8.8e-12 |
| page stomp | `render/feel.ts`: an enemy stomped, with `unglam` at once (`react`) | each stomp; in 305 of 340 runs, shortest gap 31 | 0.087 | -5.2 (-5.2 to -3.7) | -23.1 | -27.6 | -29.8 (-30.1 to -29.3) | 220 to 440; noise 150 to 800 | 27 / 68 / 5 |  | -63.2 (-30.4) | -1.4e-11 |
| page block | `render/feel.ts`: the shield stops a throw, an enemy or a boss (`react`) | each block; in 104 of 340 runs, shortest gap 35 | 0.197 | -5.2 (-5.6 to -5.1) | -20.6 | -20.6 | -19.8 (-19.9 to -19.8) | 960 to 1320; noise 150 to 7000 | 0 / 93 / 7 |  | -36.6 (-12.5) | -1.8e-11 |
| page dud | `render/feel.ts`: a stomp on a boss that cannot be hurt just then (`react`) | each dud; in 31 of 340 runs, shortest gap 1047 | 0.104 | -6.8 | -25.4 | -24.3 | -26.8 | 1760; noise 150 | 0 / 98 / 2 |  | -70.1 (-21.6) | -1.0e-11 |
| page bossHit | `render/feel.ts`: the troll or a boss hit (`react`) | three a fight; in 75 of 340 runs, shortest gap 264 | 0.136 | -2.5 (-2.6 to -2.5) | -17.7 | -25.6 | -26.1 (-26.6 to -25.9) | 130 to 660; noise 150 to 3200 | 84 / 15 / 1 | low: -7.9 dB left | -46.8 (-22.7) | -6.1e-6 |
| page land | `render/feel.ts`: a landing from a fall under three tiles, 4 steps in the air or more, not on a sheep, drum or enemy (`react`) | each such landing; in 335 of 340 runs, shortest gap 9 | 0.050 | -15.5 (-20.9 to -12.7) | -32.1 | -34.3 | -38.8 (-42.5 to -36.9) | noise 100 to 3200 | 15 / 74 / 11 |  | -50.3 (-26.1) | -7.7e-13 |
| page thud | `render/feel.ts`: a landing from more than three tiles (`react`) | each such landing; in 338 of 340 runs, shortest gap 17 | 0.128 | -6.0 (-6.0 to -4.1) | -18.9 | -31.8 | -32.4 (-33.4 to -31.8) | 45 to 110; noise 70 to 3200 | 95 / 4 / 1 | low: -13.0 dB left | -45.4 (-21.3) | -1.9e-11 |
| page quickDash | `render/feel.ts`: the ski pole's dash with the snappy body, in its eight steps (`react`, order 72) | each dash; not in the runs | 0.090 | -5.6 (-6.1 to -2.9) | -23.5 | -23.1 | -25.2 (-26.3 to -24.9) | noise 150 to 6000 | 1 / 25 / 74 |  | -33.8 (-7.6) | -1.4e-11 |
| page heart | `render/feel.ts`: the header's hearts filling one by one after a bench or a lost life (`hud`) | one a heart; not in the runs | 0.067 | -7.0 | -22.3 | -23.2 | -26.4 | 784; noise 150 | 0 / 98 / 2 |  | -665.4 (-26.4) | -1.8e-11 |
| page pole | `render/feel.ts`: the ski pole given with Holmenkollen's rune (`react`) | once a game; in 19 of 340 runs, shortest gap - | 0.233 | -6.6 (-6.7 to -6.6) | -23.7 | -23.3 | -21.8 (-21.9 to -21.8) | 1047 to 2093; noise 150 to 8998 | 0 / 93 / 7 |  | -49.4 (-21.0) | 1.9e-12 |
| page feather | `render/feel.ts`: the raven's feather falling to him after the mound (`feather`) | once a game; not in the runs | 0.380 | -11.0 | -25.5 | -24.3 | -22.0 | 2093 to 3136; noise 150 | 0 / 0 / 100 |  | -69.1 (-21.7) | 2.2e-12 |

## Done to him (the middle of the family: LAF -23.3 dB(A))

| Sound | Where it is asked for | Repeats | Length s | Peak | RMS | LAeq | LAF | Pitch Hz | Energy % | Phone | Edge (inside) | Mean |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| kit splash | asked for by no page: the viking page's fall into water is `feel`'s `splash`, the same parts | never; not in the runs | 0.190 | -2.2 (-3.7 to -1.9) | -21.6 | -21.3 | -20.7 (-21.7 to -19.8) | noise 150 to 2200 | 2 / 78 / 20 |  | -41.4 (-12.3) | -9.0e-8 |
| kit curse | the maze: a curse (`packages/maze/src/scene.ts`) | each curse; not in the runs | 0.230 | -2.4 (-2.5 to -2.1) | -25.0 | -28.9 | -27.4 (-28.4 to -27.4) | 55 to 150; noise 120 to 900 | 36 / 58 / 6 |  | -63.2 (-29.6) | -8.2e-6 |
| kit hurt | asked for by no page: the viking page's heart lost is `feel`'s `hurt`, the same parts | never; not in the runs | 0.175 | -2.7 (-3.5 to -2.5) | -20.7 | -24.8 | -24.3 (-24.4 to -23.6) | 110 to 330; noise 150 to 1500 | 6 / 88 / 6 |  | -54.6 (-24.0) | -1.9e-6 |
| kit over | viking: Game over (`showOver`, `main.ts`) | once a game over; in 1 of 340 runs, shortest gap - | 0.927 | -4.6 | -20.4 | -25.1 | -22.2 | 294 to 587; noise 150 | 0 / 99 / 0 |  | -70.7 (-27.3) | 7.2e-12 |
| page hurt | `render/feel.ts`: a heart lost to a touch or a fall (`react`) | each heart lost; in 179 of 340 runs, shortest gap 98 | 0.175 | -2.7 (-3.5 to -2.5) | -20.7 | -24.8 | -24.3 (-24.4 to -23.6) | 110 to 330; noise 150 to 1500 | 6 / 88 / 6 |  | -54.6 (-24.0) | -1.9e-6 |
| page splash | `render/feel.ts`: a fall into water (`react`) | each fall; in 39 of 340 runs, shortest gap 88 | 0.190 | -2.2 (-3.7 to -1.9) | -21.6 | -21.3 | -20.7 (-21.7 to -19.8) | noise 150 to 2200 | 2 / 78 / 20 |  | -41.4 (-12.3) | -9.0e-8 |
| page pit | `render/feel.ts`: a fall into a pit (`react`) | each fall; in 7 of 340 runs, shortest gap 151 | 0.395 | -3.9 (-4.7 to -2.8) | -20.7 | -23.5 | -20.2 (-20.7 to -20.2) | 131 to 523; noise 120 to 1800 | 0 / 98 / 2 |  | -51.6 (-21.2) | 1.2e-11 |
| page lifeLost | `render/feel.ts`: a life lost, not the last (`react`) | each life lost; in 19 of 340 runs, shortest gap 906 | 0.674 | -6.4 | -20.8 | -30.2 | -26.7 | 140 to 294; noise 150 | 68 / 32 / 0 | low: -4.9 dB left | -71.7 (-33.5) | -2.0e-12 |

## World (the middle of the family: LAF -26.8 dB(A))

| Sound | Where it is asked for | Repeats | Length s | Peak | RMS | LAeq | LAF | Pitch Hz | Energy % | Phone | Edge (inside) | Mean |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| kit bleat | viking: he lands on a sheep (`ev.bleat`, `main.ts`) | each landing on a sheep; in 15 of 340 runs, shortest gap 50 | 0.239 | -7.5 | -27.1 | -28.4 | -26.9 | 391 to 555; noise 150 | 0 / 85 / 15 |  | -662.9 (-6.2) | 5.6e-12 |
| kit fanfare | viking: the shield given at Bygdøy's prow, the troll turned to stone, a boss beaten (`main.ts`); the maze: the mound's prize | a few times a game; in 92 of 340 runs, shortest gap - | 1.022 | -3.4 | -20.2 | -21.0 | -16.2 | 392 to 988; noise 150 | 0 / 86 / 14 |  | -68.9 (-4.3) | 1.6e-12 |
| kit stone | the maze: a stone lit | each stone; not in the runs | 0.122 | -4.4 (-4.5 to -4.0) | -16.6 | -25.9 | -26.8 (-27.1 to -26.8) | 130 to 220; noise 150 to 3200 | 89 / 11 / 0 | low: -9.6 dB left | -48.4 (-24.2) | -2.6e-11 |
| kit gate | viking: the troll or a boss wakes (`main.ts`); the maze: its gate opens, 14 steps after the key | once a fight; once a maze level; in 75 of 340 runs, shortest gap 943 | 0.251 | -6.6 (-8.7 to -6.5) | -22.8 | -36.2 | -34.3 (-35.7 to -33.5) | 50 to 90; noise 150 to 3200 | 94 / 6 / 0 | low: -11.9 dB left | -48.4 (-24.2) | 2.1e-11 |
| kit hiss | the maze: a snake within 40 px of him | at most every 90 steps (1.5 s); not in the runs | 0.118 | -11.3 (-11.6 to -8.7) | -29.5 | -29.1 | -30.2 (-31.0 to -29.7) | noise 150 to 5200 | 1 / 28 / 71 |  | -41.0 (-13.7) | -5.2e-12 |
| kit flag | viking: a flag raised as he passes it (`main.ts`) | each flag, once; in 338 of 340 runs, shortest gap 100 | 0.268 | -5.1 | -22.0 | -24.3 | -23.6 | 392 to 587; noise 150 | 0 / 92 / 8 |  | -70.5 (-7.2) | -8.8e-12 |
| kit cannon | viking: a cannon fires him (`ev.fired`); the troll's or a boss's slam (`main.ts`) | each cannon; each slam; in 95 of 340 runs, shortest gap 64 | 0.223 | -2.6 (-2.7 to -2.1) | -17.4 | -24.1 | -22.7 (-26.0 to -22.7) | 40 to 120; noise 60 to 3200 | 71 / 28 / 1 | low: -5.4 dB left | -45.4 (-21.3) | -5.9e-6 |
| kit bell 0 | viking: a ledge on a beat with a note that he lands on (Rådhuset's bells), and Rådhuset's chime after its rune (`main.ts`) | each landing on a bell; the chime every 14 steps; in 60 of 340 runs, shortest gap 14 | 0.518 | -2.6 | -17.7 | -24.7 | -20.6 | 262 to 524; noise 150 | 4 / 96 / 0 |  | -71.7 (-33.7) | -2.4e-5 |
| kit bell 4 | viking: a ledge on a beat with a note that he lands on (Rådhuset's bells), and Rådhuset's chime after its rune (`main.ts`) | each landing on a bell; the chime every 14 steps; in 60 of 340 runs, shortest gap 14 | 0.532 | -2.4 | -18.0 | -21.5 | -17.5 | 441 to 881; noise 150 | 0 / 100 / 0 |  | -71.9 (-28.6) | 2.8e-5 |
| kit clear | viking: the card at a level's end (`showCard`, `main.ts`) | once a level; in 307 of 340 runs, shortest gap - | 0.680 | -2.7 | -18.2 | -20.2 | -15.8 | 392 to 784; noise 150 | 0 / 99 / 1 |  | -69.2 (-28.5) | 8.1e-8 |
| kit hurra | viking: the rune in a level with a flourish and no chime (Langkaia, Akershus, Slottet, Holmenkollen, Akerselva, Stortinget, Ekeberg, Gamle Oslo; `main.ts`) | once a level; in 151 of 340 runs, shortest gap - | 1.140 | -17.9 (-17.9 to -14.2) | -36.1 | -37.3 | -33.9 (-35.6 to -33.7) | noise 150 to 2600 | 4 / 93 / 2 |  | -67.6 (-33.6) | 5.9e-13 |
| page throw | `render/feel.ts`: a thrower throws (`react`; one sound a step however many throw) | each throw; in 153 of 340 runs, shortest gap 30 | 0.130 | -18.3 (-20.7 to -14.8) | -35.0 | -36.0 | -36.8 (-38.9 to -36.2) | noise 150 to 3999 | 4 / 93 / 3 |  | -67.7 (-34.1) | 3.3e-12 |
| page rise | `render/feel.ts`: the map: line 2 opens, 60 steps after he arrives from the level that opened it (`arrive`) | once a game; not in the runs | 0.200 | -9.2 | -23.9 | -23.2 | -22.5 | 1047 to 1568; noise 150 | 0 / 100 / 0 |  | -69.1 (-25.7) | -9.0e-12 |
| page tick | `render/feel.ts`: a flag's tick as it reaches the top of its pole (`step`) | each flag, once; in 338 of 340 runs, shortest gap 100 | 0.150 | -9.4 | -24.7 | -23.7 | -23.9 | 1319 to 1976; noise 150 | 0 / 92 / 8 |  | -69.8 (-21.2) | 2.2e-11 |
| page rattle | `render/feel.ts`: a ledge on a beat near him starting its warning (`step`) | each ledge's beat; in 86 of 340 runs, shortest gap 45 | 0.168 | -24.3 (-32.8 to -22.0) | -42.6 | -44.7 | -45.6 (-52.4 to -43.7) | noise 150 to 600 | 5 / 95 / 1 |  | -76.1 (-42.6) | -4.6e-13 |
| page crumble | `render/feel.ts`: a ledge on a beat near him going, one with a note (`step`) | each ledge's beat; in 46 of 340 runs, shortest gap 100 | 0.146 | -8.1 (-9.4 to -6.2) | -24.5 | -28.4 | -28.7 (-30.3 to -28.1) | 90 to 180; noise 150 to 1400 | 57 / 41 / 2 | low: -3.7 dB left | -55.8 (-24.1) | -6.7e-12 |
| page glug | `render/feel.ts`: a pad or bundle starting to sink (`step`) | each pad; not in the runs | 0.212 | -3.4 | -18.9 | -27.5 | -27.7 | 100 to 960; noise 150 | 84 / 15 / 0 | low: -8.1 dB left | -69.1 (-37.6) | 1.7e-11 |
| page arrive | `render/feel.ts`: a lift or a train near him coming to a stop; a crane's hook within 4 px of a landing (`step`) | each stop (but see the runs); in 195 of 340 runs, shortest gap 1 | 0.103 | -8.1 (-9.4 to -7.5) | -21.3 | -31.7 | -33.3 (-34.6 to -32.4) | 90 to 140; noise 150 to 3200 | 91 / 8 / 1 | low: -10.7 dB left | -50.3 (-26.1) | -2.9e-11 |
| page leave | `render/feel.ts`: two thirds of a second before a carrier near him leaves; a hook turning at a landing (`step`) | at most once a second a carrier; in 195 of 340 runs, shortest gap 1 | 0.393 | -7.4 | -22.2 | -23.4 | -21.3 | 659 to 880; noise 150 | 0 / 100 / 0 |  | -69.2 (-25.6) | 2.5e-11 |
| page wake | `render/feel.ts`: a statue or guard near him waking (one sound for a pair turned between; `step`) | each turn; in 40 of 340 runs, shortest gap 1 | 0.333 | -8.9 (-11.8 to -8.9) | -33.3 | -38.2 | -35.5 (-36.1 to -34.8) | 60 to 70; noise 120 to 3200 | 57 / 38 / 6 | low: -3.6 dB left | -50.3 (-26.1) | -2.8e-12 |
| page freeze | `render/feel.ts`: a statue or guard freezing (`step`) | each turn; in 20 of 340 runs, shortest gap 2 | 0.046 | -4.7 (-5.2 to -4.6) | -18.3 | -22.2 | -26.9 (-27.3 to -26.8) | 400 to 420; noise 150 to 2400 | 1 / 98 / 1 |  | -50.0 (-23.1) | -6.0e-12 |
| page hiss | `render/feel.ts`: a swan turning on him, at its step 180 (`step`) | each swan's beat; in 20 of 340 runs, shortest gap 133 | 0.289 | -7.4 (-7.8 to -4.6) | -26.2 | -25.8 | -23.7 (-24.1 to -23.4) | noise 150 to 5200 | 1 / 27 / 72 |  | -37.5 (-9.3) | 2.6e-12 |
| page rear | `render/feel.ts`: the serpent's tell, and Loki's ring (`react`) | each tell; in 40 of 340 runs, shortest gap 307 | 0.519 | -8.2 (-8.9 to -7.6) | -24.6 | -30.9 | -27.1 (-27.8 to -27.1) | 160 to 1320; noise 150 to 6000 | 78 / 21 / 2 | low: -6.5 dB left | -60.6 (-29.2) | 1.6e-12 |
| page honk | `render/feel.ts`: a swan coming, at its step 240 (`step`) | each swan's beat; not in the runs | 0.309 | -5.0 | -22.8 | -26.2 | -24.4 | 330 to 392; noise 150 | 0 / 94 / 6 |  | -70.4 (-7.4) | -1.3e-11 |
| page growl | `render/feel.ts`: the troll's tell, and Loki's club (`react`) | each tell; in 40 of 340 runs, shortest gap 304 | 0.690 | -3.7 | -30.2 | -35.0 | -30.1 | 70 to 130; noise 150 | 50 / 44 / 6 |  | -657.0 (-7.0) | 6.0e-12 |
| page rev | `render/feel.ts`: the plough's tell, and Loki's rev (`react`) | each tell; in 35 of 340 runs, shortest gap 234 | 0.916 | -5.4 (-6.4 to -5.4) | -30.9 | -35.9 | -30.4 (-30.5 to -30.3) | 90 to 240; noise 150 to 1200 | 48 / 46 / 6 |  | -71.8 (-7.3); cut at 0.50 s, -32.3 dB under its start | -7.1e-12 |
| page open | `render/feel.ts`: the map: a station opens, 30 steps after he arrives (`arrive`) | once a station; not in the runs | 0.477 | -4.4 | -20.3 | -20.8 | -17.4 | 523 to 1047; noise 150 | 0 / 99 / 1 |  | -69.4 (-28.3) | 1.2e-11 |
| page stone | `render/feel.ts`: the map: the rune's stone into its slot as he arrives (`arrive`) | once a level cleared; not in the runs | 0.280 | -11.1 | -25.6 | -24.4 | -22.9 | 2093 to 3136; noise 150 | 0 / 1 / 99 |  | -69.7 (-18.1) | -1.1e-11 |

## Stings (the middle of the family: LAF -29.7 dB(A))

| Sound | Where it is asked for | Repeats | Length s | Peak | RMS | LAeq | LAF | Pitch Hz | Energy % | Phone | Edge (inside) | Mean |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| page neon | `render/feel.ts`: an invader turning on him (`step`; one a step) | each turn; in 40 of 340 runs, shortest gap 1 | 0.160 | -15.1 | -29.9 | -30.2 | -30.4 | 660 to 1480; noise 150 | 0 / 82 / 18 |  | -70.0 (-14.3) | 3.1e-12 |
| page unglam | `render/feel.ts`: an enemy stomped: its glamour breaks (`react`, with `stomp`) | each stomp; in 305 of 340 runs, shortest gap 31 | 0.240 | -15.6 | -30.6 | -30.0 | -29.4 | 988 to 2093; noise 150 | 0 / 79 / 21 |  | -69.6 (-30.6) | -6.2e-12 |
| page headliner | `render/feel.ts`: the troll or a boss wakes, Loki too (`react`) | once a fight; in 75 of 340 runs, shortest gap 943 | 0.620 | -12.5 | -32.7 | -37.5 | -33.3 | 82 to 330; noise 150 | 57 / 36 / 6 | low: -3.7 dB left | -70.4 (-18.4) | 6.4e-12 |
| page lifted | `render/feel.ts`: the card after a line's last rune: its glamour lifted (`card`) | twice a game; in 33 of 340 runs, shortest gap - | 0.620 | -12.1 | -26.5 | -28.3 | -24.3 | 392 to 784; noise 150 | 0 / 100 / 0 |  | -69.1 (-35.1) | 1.6e-11 |
| page stab | `render/feel.ts`: Loki poses (`react`) | each pose; in 20 of 340 runs, shortest gap 275 | 0.239 | -12.6 | -32.7 | -37.7 | -36.2 | 147 to 294; noise 150 | 58 / 35 / 7 | low: -3.8 dB left | -70.5 (-21.3) | 4.0e-12 |
| page snap | `render/feel.ts`: the jaws come up, Loki's bite (`react`) | each bite; in 20 of 340 runs, shortest gap - | 0.109 | -5.3 (-6.4 to -5.3) | -22.4 | -23.6 | -24.9 (-25.6 to -24.1) | 160 to 520; noise 150 to 3200 | 0 / 78 / 22 |  | -42.3 (-15.0) | 1.5e-12 |
| page piece | `render/feel.ts`: a piece of Loki's glamour knocked off (`react`) | three a fight; in 20 of 340 runs, shortest gap 264 | 0.260 | -15.7 | -31.2 | -31.0 | -30.0 | 880 to 1568; noise 150 | 0 / 99 / 1 |  | -71.9 (-36.3) | -2.8e-12 |
| page houselights | `render/feel.ts`: the encore's stage going plain, 10 steps after he is beaten (`react`, later) | once; in 20 of 340 runs, shortest gap - | 0.720 | -12.0 (-12.0 to -12.0) | -26.5 | -29.8 | -24.9 (-24.9 to -24.9) | 262 to 523; noise 150 to 900 | 0 / 100 / 0 |  | -77.1 (-43.1) | -2.1e-12 |

## The encore's tune, in each of its states

From the real music (`encoreMusic`), asked once a step as the page asks it once a frame, with a pretended Loki: waking, glammed,
one hit, two, three and plain; then the audition's parts (`?debug&music=`), each alone. A state's length is its stretch of the
fight (a loop is 29.9 s); its numbers are over that stretch.

| State | Where | Repeats | Length s | Peak | RMS | LAeq | LAF | Pitch Hz | Energy % | Phone | Edge (inside) | Mean |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| tune intro | `game/tune.ts`, asked once a frame by `main.ts` (`LevelDef.music`) while the encore is played: as Loki wakes, one bar | once a fight | 1.78 | -4.5 | -23.1 | -31.6 | -25.2 | 44 to 1109; noise 150 to 12000 | 87 / 4 / 9 | low: -8.8 dB left | -33.5 (-9.8); the crash cut at 0.50 s, -25.3 dB under its start | 8.8e-12 |
| tune band | `game/tune.ts`, asked once a frame by `main.ts` (`LevelDef.music`) while the encore is played: glammed, all four (drums, bass, riff, lead), one loop | over and over until the next hit (a loop is 29.9 s) | 29.78 | -2.8 | -25.3 | -30.6 | -22.4 |  | 63 / 27 / 10 | low: -4.3 dB left | -33.5 (-9.8); the crash cut at 0.50 s, -25.3 dB under its start | -7.9e-10 |
| tune one hit | `game/tune.ts`, asked once a frame by `main.ts` (`LevelDef.music`) while the encore is played: after the first hit (the wig): drums, bass, riff, one loop | over and over until the next hit (a loop is 29.9 s) | 29.78 | -2.6 | -26.3 | -33.1 | -22.4 |  | 78 / 13 / 9 | low: -6.6 dB left | -33.5 (-9.8); the crash cut at 0.50 s, -25.3 dB under its start | -4.5e-8 |
| tune two hits | `game/tune.ts`, asked once a frame by `main.ts` (`LevelDef.music`) while the encore is played: after the second (the shades): drums and bass, one loop | over and over until the next hit (a loop is 29.9 s) | 29.78 | -2.8 | -26.6 | -34.0 | -25.2 |  | 81 / 9 / 10 | low: -7.3 dB left | -33.5 (-9.8); the crash cut at 0.50 s, -25.3 dB under its start | 8.9e-9 |
| tune plain | `game/tune.ts`, asked once a frame by `main.ts` (`LevelDef.music`) while the encore is played: after the third, a beat after the stage goes plain: the plain notes, once | once a fight | 3.93 | -6.2 | -20.0 | -24.5 | -18.2 |  | 14 / 86 / 0 |  | -69.4 (-43.5) | -2.4e-12 |
| audition drums | `?debug&music=drums` (`game/tune.ts`, the audition) | over and over | 30.86 | -5.1 | -27.0 | -34.3 | -25.4 | 45 to 130; noise 150 to 12000 | 82 / 7 / 11 | low: -7.5 dB left | -33.5 (-9.8); the crash cut at 0.50 s, -25.3 dB under its start | 1.6e-12 |
| audition bass | `?debug&music=bass` (`game/tune.ts`, the audition) | over and over | 30.24 | -8.9 | -35.7 | -43.6 | -35.3 | 44 to 165; noise 150 | 75 / 23 / 3 | low: -6.0 dB left | -69.0 (-16.4) | -1.0e-12 |
| audition riff | `?debug&music=riff` (`game/tune.ts`, the audition) | over and over | 30.21 | -14.3 | -38.3 | -43.2 | -36.2 | 87 to 330; noise 150 | 61 / 33 / 6 | low: -4.1 dB left | -69.0 (-24.8) | 2.6e-13 |
| audition lead | `?debug&music=lead` (`game/tune.ts`, the audition) | over and over | 30.33 | -12.0 | -32.2 | -33.7 | -23.5 | 415 to 880; noise 150 | 0 / 90 / 10 |  | -70.1 (-13.1) | -1.9e-12 |
| audition band | `?debug&music=band` (`game/tune.ts`, the audition) | over and over | 30.80 | -2.8 | -25.4 | -30.5 | -22.3 | 44 to 880; noise 150 to 12000 | 62 / 28 / 10 | low: -4.2 dB left | -33.5 (-9.8); the crash cut at 0.50 s, -25.3 dB under its start | -4.0e-9 |
| audition intro | `?debug&music=intro` (`game/tune.ts`, the audition) | over and over | 5.23 | -4.5 | -24.3 | -31.9 | -25.2 | 45 to 220; noise 150 to 12000 | 83 / 5 / 12 | low: -7.7 dB left | -33.5 (-9.8); the crash cut at 0.50 s, -25.3 dB under its start | 4.0e-9 |
| audition plain | `?debug&music=plain` (`game/tune.ts`, the audition) | over and over | 5.28 | -6.2 | -20.6 | -25.6 | -18.2 | 220 to 1109; noise 150 | 24 / 76 / 0 |  | -69.4 (-43.5) | -5.4e-12 |

## More than 12 dB from the middle of its family (by LAF; listed for Lars, not mended)

- kit step (he does): LAF -42.0 dB(A), -17.2 dB from the middle (-24.8); over 8 noise seeds -46.7 to -40.2
- kit land (he does): LAF -38.8 dB(A), -14.0 dB from the middle (-24.8); over 8 noise seeds -42.5 to -36.9
- page land (he does): LAF -38.8 dB(A), -14.0 dB from the middle (-24.8); over 8 noise seeds -42.5 to -36.9
- page rattle (world): LAF -45.6 dB(A), -18.7 dB from the middle (-26.8); over 8 noise seeds -52.4 to -43.7

## A phone's speaker: the sounds that live under 250 Hz

- kit door: 97 % of its energy under 250 Hz; above it, -14.9 dB under the whole (tones 60 to 110 Hz)
- kit stone: 89 % of its energy under 250 Hz; above it, -9.6 dB under the whole (tones 130 to 220 Hz)
- kit gate: 94 % of its energy under 250 Hz; above it, -11.9 dB under the whole (tones 50 to 90 Hz)
- kit cannon: 71 % of its energy under 250 Hz; above it, -5.4 dB under the whole (tones 40 to 120 Hz)
- page bossHit: 84 % of its energy under 250 Hz; above it, -7.9 dB under the whole (tones 130 to 660 Hz)
- page thud: 95 % of its energy under 250 Hz; above it, -13.0 dB under the whole (tones 45 to 110 Hz)
- page lifeLost: 68 % of its energy under 250 Hz; above it, -4.9 dB under the whole (tones 140 to 294 Hz)
- page crumble: 57 % of its energy under 250 Hz; above it, -3.7 dB under the whole (tones 90 to 180 Hz)
- page glug: 84 % of its energy under 250 Hz; above it, -8.1 dB under the whole (tones 100 to 960 Hz)
- page arrive: 91 % of its energy under 250 Hz; above it, -10.7 dB under the whole (tones 90 to 140 Hz)
- page wake: 57 % of its energy under 250 Hz; above it, -3.6 dB under the whole (tones 60 to 70 Hz)
- page rear: 78 % of its energy under 250 Hz; above it, -6.5 dB under the whole (tones 160 to 1320 Hz)
- page headliner: 57 % of its energy under 250 Hz; above it, -3.7 dB under the whole (tones 82 to 330 Hz)
- page stab: 58 % of its energy under 250 Hz; above it, -3.8 dB under the whole (tones 147 to 294 Hz)
- tune intro: 87 % of its energy under 250 Hz; above it, -8.8 dB under the whole (tones 44 to 1109 Hz)
- tune band: 63 % of its energy under 250 Hz; above it, -4.3 dB under the whole
- tune one hit: 78 % of its energy under 250 Hz; above it, -6.6 dB under the whole
- tune two hits: 81 % of its energy under 250 Hz; above it, -7.3 dB under the whole
- audition drums: 82 % of its energy under 250 Hz; above it, -7.5 dB under the whole (tones 45 to 130 Hz)
- audition bass: 75 % of its energy under 250 Hz; above it, -6.0 dB under the whole (tones 44 to 165 Hz)
- audition riff: 61 % of its energy under 250 Hz; above it, -4.1 dB under the whole (tones 87 to 330 Hz)
- audition band: 62 % of its energy under 250 Hz; above it, -4.2 dB under the whole (tones 44 to 880 Hz)
- audition intro: 83 % of its energy under 250 Hz; above it, -7.7 dB under the whole (tones 45 to 220 Hz)

## Edges, cuts and the mean

- Clicks (an edge larger than every step inside its voice): none.
- The largest edge of any voice: tune intro's noise, -33.5 dB against -9.8 dB inside.
- Cut short: page rev's noise is asked for longer than the synth's half second of noise and ends at 0.50 s, its gain then -32.3 dB under its start; the step there -83.4 dB against -72.0 dB in the 10 ms before (the lowpass smooths it): not a click.
- Cut short: tune intro's noise is asked for longer than the synth's half second of noise and ends at 0.50 s, its gain then -25.3 dB under its start; the step there -51.5 dB against -40.2 dB in the 10 ms before (the lowpass smooths it): not a click.
- The mean: the largest is kit bell 4's, 2.8e-5 (-91.0 dB); nothing is left over DC that a speaker would show.

## Band-limited or naive waves

Rendered with naive waves (an ideal +-1 square, sawtooth and triangle, every harmonic folding back) instead of band-limited ones,
no single sound's peak moves by more than 1.45 dB (page rev), its LAF by more than 1.69 dB (page stab), its
RMS by more than 2.28 dB (kit stomp). The renderer is band-limited, as the browsers are.

## The loudest moments

By the game's own rules of what sounds together: the synth has no limit of voices and nothing cuts a sound short (every
call makes new nodes; nothing is stopped early), so everything asked for sums at the master. Each level's loudest sample in
its runs (the run's record played into the real synth, its noise seeded by the run's seed), what sounded there, the sum of
their peaks each alone (no phase can make the moment louder than that), and the moment again on noise seeds 1 to 8.
Over 1.0 (0 dB) is clipping; since order 78 the line is -1 dBFS, after the limiter.

| Level | Run | At s | Peak | dB | Sum of peaks | Noise seeds 1 to 8 | What sounded (its share of the sample) |
|---|---|---|---|---|---|---|---|
| akerselva | +-4, seed 207 | 99.35 | 0.8067 | -1.9 | 1.1128 | 0.7876 to 0.8222 | kit jump +0.0910, kit pickup 5 -0.0352, kit hurra -0.0306, page arrive +0.0164, kit step +0.0000 |
| akershus | +-4, seed 207 | 39.23 | 0.7969 | -2.0 | 1.1825 | 0.7854 to 0.8039 | page thud -0.2595, kit door -0.1916 |
| bjorvika | +-2, seed 207 | 90.49 | 0.7769 | -2.2 | 0.7626 | 0.6642 to 0.8065 | page hurt -0.1403, page splash -0.0032 |
| bygdoy | +-2, seed 203 | 20.85 | 0.7403 | -2.6 | 0.9113 | 0.6815 to 0.7175 | page thud -0.3047, kit flag +0.0246 |
| ekeberg | +-2, seed 203 | 21.40 | 0.7800 | -2.2 | 1.0265 | 0.7696 to 0.7759 | page thud -0.1952, kit coin 0 +0.0347 |
| encore | +-4, seed 206 | 7.55 | 0.7974 | -2.0 | 1.5185 | 0.7774 to 0.8084 | kit cannon -0.3291, tune +0.0782, tune -0.0534, tune -0.0202, tune -0.0111, tune -0.0011 |
| gamlebyen | +-2, seed 207 | 104.95 | 0.7778 | -2.2 | 0.9736 | 0.7649 to 0.7832 | page thud -0.2530, kit fanfare +0.1256 |
| holmenkollen | +-4, seed 205 | 22.47 | 0.7848 | -2.1 | 0.8720 | 0.7168 to 0.7814 | kit cannon +0.2494 |
| korketrekkeren | +-4, seed 209 | 45.90 | 0.7125 | -2.9 | 0.8942 | 0.7204 to 0.7890 | page hurt -0.1117, page pit -0.1005, page lifeLost -0.0055 |
| langkaia | +-2, seed 208 | 17.48 | 0.7732 | -2.2 | 0.9051 | 0.7718 to 0.7882 | kit coin 1 +0.1135, page thud -0.0007 |
| nabolaget | +-2, seed 210 | 29.50 | 0.7923 | -2.0 | 1.0174 | 0.7833 to 0.7991 | kit coin 1 +0.1205, kit flag -0.0331, page thud +0.0112 |
| nordmarka | +-4, seed 206 | 51.21 | 0.8004 | -1.9 | 1.6077 | 0.7678 to 0.7898 | kit cannon +0.0751, page bossHit -0.0348, kit jump +0.0020 |
| ostensjovannet | +-4, seed 205 | 20.21 | 0.7718 | -2.2 | 0.7556 | 0.6642 to 0.8065 | page hurt +0.0639, page splash +0.0007 |
| radhuset | +-4, seed 202 | 48.88 | 0.7993 | -1.9 | 1.1731 | 0.7925 to 0.8005 | page thud -0.3333, kit bell 3 -0.1135, page rattle -0.0000 |
| slottet | +-4, seed 205 | 26.40 | 0.7876 | -2.1 | 1.2356 | 0.7854 to 0.7887 | kit bell 2 -0.3084, page thud +0.1519, kit jump +0.0840 |
| stortinget | +-4, seed 208 | 95.17 | 0.7560 | -2.4 | 0.6536 | 0.7563 to 0.7716 | kit pickup 7 +0.1640, kit jump +0.0874, kit hurra +0.0348 |
| vigelandsparken | +-2, seed 201 | 39.38 | 0.7784 | -2.2 | 0.9535 | 0.7540 to 0.7790 | page hurt +0.1427, page freeze -0.1047, page lifeLost +0.0359, kit step +0.0000 |

The encore's tune with the loudest effects over it: the effects' loudest moment in the encore's runs (kit jump, page hurt, kit cannon;
0.7830 alone) laid over the band (all four, the real music's whole loop, 0.7127 alone) at every step of the
loop: the highest sum is 0.8165 (-1.8 dB), in bar 11.

Nothing reaches -1 dBFS: the loudest moment of all is 0.8222 (-1.7 dB), 1.7 dB under clipping.
