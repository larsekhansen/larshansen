# Order 70: every sound, measured

Written by `bun tools/hear.ts --table <this file> --logs <runs>` (in `apps/viking`), of the sound code as at `4319fb6`. Nobody has heard
these sounds: they are worked out by arithmetic from what the code asks of Web Audio (`tools/hear/audio.ts` says what is
modelled and what is not). The numbers say how loud, how long, how high and where; not whether a sound is good.

How to read it:

- **dB**: of the sample value at the speaker, 0 dB being 1.0, where a converter clips. A full-scale sine's RMS is -3.0 dB on
  this scale. Everything is after the synth's master (the viking page's level, 2.219 as heard) and, since order 78, its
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

## He does (the middle of the family: LAF -29.0 dB(A))

| Sound | Where it is asked for | Repeats | Length s | Peak | RMS | LAeq | LAF | Pitch Hz | Energy % | Phone | Edge (inside) | Mean |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| kit step | viking levels: seven steps into a walk, then every 22.4 px he walks (by his stride, order 72: the kit's `afterStep` from `main.ts`); the front page and the maze (`packages/maze/src/scene.ts`): every 14th step he walks on the ground | every 14 steps (0.23 s) at the classic body's run, every 11.2 at the snappy body's; in 340 of 340 runs, shortest gap 5 | 0.032 | -22.8 (-27.2 to -19.0) | -38.1 | -39.8 | -46.0 (-50.7 to -44.1) | noise 200 to 3200 | 12 / 77 / 11 |  | -58.4 (-34.1) | -3.0e-4 |
| kit jump | each jump: viking levels (`afterStep`), the front page | each jump; in 340 of 340 runs, shortest gap 13 | 0.097 | -12.4 | -24.3 | -29.2 | -31.0 | 260 to 480 | 10 / 85 / 5 |  | -75.2 (-10.6) | 5.5e-4 |
| kit land | viking: his helmet landing as he arrives in a level (`main.ts`, `stepArrival`); the front page: a hard landing (`hardLanding`); the maze: he falls | once a level (viking); each hard landing; not in the runs | 0.051 | -19.9 (-23.8 to -15.4) | -35.4 | -38.4 | -42.8 (-46.4 to -40.9) | noise 100 to 3200 | 29 / 63 / 9 |  | -54.3 (-30.1) | -6.6e-4 |
| kit door | viking: through a door, and into a cannon (`ev.loaded`, `main.ts`); the front page's doors; the maze: a level cleared | each door or cannon; in 40 of 340 runs, shortest gap 64 | 0.261 | -4.4 (-5.0 to -3.5) | -18.1 | -35.3 | -33.5 (-33.8 to -33.0) | 60 to 110; noise 300 to 3200 | 99 / 1 / 0 | low: -21.5 dB left | -52.4 (-28.2) | -2.9e-4 |
| kit pickup 0 | viking: the rune, its note the rune's place (`main.ts`); the maze: the key | once a level; in 287 of 340 runs, shortest gap - | 0.232 | -3.8 | -20.7 | -22.4 | -21.4 | 523 to 784 | 0 / 99 / 1 |  | -73.4 (-27.7) | 2.2e-4 |
| kit pickup 9 | viking: the rune, its note the rune's place (`main.ts`); the maze: the key | once a level; in 287 of 340 runs, shortest gap - | 0.232 | -4.0 | -20.7 | -19.6 | -18.7 | 1759 to 2636 | 0 / 46 / 54 |  | -75.2 (-17.8) | 1.1e-5 |
| kit teleport | the maze: a teleport stone | each stone; not in the runs | 0.169 | -7.1 (-7.6 to -6.1) | -23.1 | -23.9 | -24.4 (-24.5 to -24.4) | 659 to 1759; noise 3000 to 7000 | 0 / 96 / 4 |  | -46.6 (-21.1) | -8.1e-5 |
| kit gold | viking: the bracteate, the first time (`main.ts`) | once a level; not in the runs | 0.214 | -7.4 | -23.9 | -23.0 | -21.8 | 1046 to 1567 | 0 / 97 / 3 |  | -74.2 (-11.7) | 6.5e-6 |
| kit coin 0 | viking: a skilling taken (`main.ts`); its note climbs the pentatonic set with each taken close together | each skilling; in 320 of 340 runs, shortest gap 1 | 0.065 | -8.2 | -24.1 | -27.0 | -30.4 | 523 | 0 / 99 / 0 |  | -84.1 (-32.3) | 2.6e-4 |
| kit coin 7 | viking: a skilling taken (`main.ts`); its note climbs the pentatonic set with each taken close together | each skilling; in 320 of 340 runs, shortest gap 1 | 0.065 | -8.4 | -24.2 | -23.5 | -26.8 | 1318 | 0 / 99 / 1 |  | -80.2 (-25.8) | -1.5e-5 |
| kit stomp | viking: a drum he bounces on (`ev.drum`), the plough's clothesline (`main.ts`) | each bounce; in 40 of 340 runs, shortest gap 50 | 0.068 | -12.6 (-13.8 to -11.0) | -25.5 | -30.4 | -33.6 (-33.9 to -33.2) | 220 to 440; noise 150 to 800 | 31 / 64 / 4 |  | -67.2 (-34.4) | -8.6e-4 |
| kit life | viking: the cheese, a life (`main.ts`) | once a level; in 40 of 340 runs, shortest gap - | 0.268 | -6.4 | -21.6 | -22.6 | -21.6 | 523 to 1046 | 0 / 99 / 1 |  | -74.7 (-30.5) | 1.8e-4 |
| kit dash | viking: the ski pole's dash with the classic body (`feel`'s `react` since order 72, `main.ts` before; the snappy body's is `feel`'s `quickDash`) | each dash; in 75 of 340 runs, shortest gap 183 | 0.118 | -9.5 (-9.5 to -7.4) | -27.6 | -27.3 | -28.4 (-29.3 to -28.1) | noise 1200 to 6000 | 2 / 25 / 73 |  | -37.7 (-11.2) | -4.6e-4 |
| kit bench | viking: he sits on a bench (`main.ts`) | each sitting; in 118 of 340 runs, shortest gap 437 | 0.544 | -7.2 | -23.4 | -27.0 | -23.6 | 392 to 523 | 0 / 100 / 0 |  | -74.2 (-34.1) | 1.2e-4 |
| page stomp | `render/feel.ts`: an enemy stomped, with `unglam` at once (`react`) | each stomp; in 305 of 340 runs, shortest gap 31 | 0.068 | -12.6 (-13.8 to -11.0) | -25.5 | -30.4 | -33.6 (-33.9 to -33.2) | 220 to 440; noise 150 to 800 | 31 / 64 / 4 |  | -67.2 (-34.4) | -8.6e-4 |
| page block | `render/feel.ts`: the shield stops a throw, an enemy or a boss (`react`) | each block; in 104 of 340 runs, shortest gap 35 | 0.197 | -9.1 (-9.5 to -9.0) | -24.6 | -24.6 | -23.8 (-23.9 to -23.8) | 960 to 1320; noise 4001 to 7000 | 0 / 93 / 7 |  | -40.6 (-16.5) | -1.7e-4 |
| page dud | `render/feel.ts`: a stomp on a boss that cannot be hurt just then (`react`) | each dud; in 31 of 340 runs, shortest gap 1047 | 0.104 | -10.7 | -29.4 | -28.3 | -30.8 | 1760 | 0 / 98 / 2 |  | -74.1 (-25.6) | 1.4e-5 |
| page bossHit | `render/feel.ts`: the troll or a boss hit (`react`) | three a fight; in 75 of 340 runs, shortest gap 264 | 0.131 | -5.1 (-5.3 to -5.0) | -19.6 | -28.1 | -28.7 (-28.9 to -28.6) | 130 to 660; noise 150 to 3200 | 87 / 12 / 1 | low: -8.8 dB left | -50.8 (-26.7) | -1.6e-3 |
| page land | `render/feel.ts`: a landing from a fall under three tiles, 4 steps in the air or more, not on a sheep, drum or enemy (`react`) | each such landing; in 335 of 340 runs, shortest gap 9 | 0.051 | -19.9 (-23.8 to -15.4) | -35.4 | -38.4 | -42.8 (-46.4 to -40.9) | noise 100 to 3200 | 29 / 63 / 9 |  | -54.3 (-30.1) | -6.6e-4 |
| page thud | `render/feel.ts`: a landing from more than three tiles (`react`) | each such landing; in 338 of 340 runs, shortest gap 17 | 0.154 | -3.7 (-4.0 to -2.9) | -16.8 | -33.6 | -33.6 (-34.1 to -33.1) | 45 to 110; noise 70 to 3200 | 99 / 1 / 0 | low: -19.7 dB left | -49.4 (-25.3) | -5.8e-4 |
| page quickDash | `render/feel.ts`: the ski pole's dash with the snappy body, in its eight steps (`react`, order 72) | each dash; not in the runs | 0.091 | -9.7 (-9.7 to -7.7) | -27.5 | -27.1 | -29.2 (-30.3 to -28.9) | noise 1200 to 6000 | 2 / 25 / 73 |  | -37.7 (-11.5) | -4.6e-4 |
| page heart | `render/feel.ts`: the header's hearts filling one by one after a bench or a lost life (`hud`) | one a heart; not in the runs | 0.067 | -10.5 | -26.3 | -27.2 | -30.4 | 784 | 0 / 98 / 2 |  | -85.5 (-30.8) | 8.8e-5 |
| page pole | `render/feel.ts`: the ski pole given with Holmenkollen's rune (`react`) | once a game; in 19 of 340 runs, shortest gap - | 0.232 | -10.4 (-10.5 to -10.4) | -27.7 | -27.3 | -25.8 (-25.9 to -25.8) | 1047 to 2093; noise 3000 to 8998 | 0 / 93 / 7 |  | -53.4 (-25.0) | -2.5e-4 |
| page feather | `render/feel.ts`: the raven's feather falling to him after the mound (`feather`) | once a game; not in the runs | 0.380 | -15.0 | -29.5 | -28.3 | -26.0 | 2093 to 3136 | 0 / 0 / 100 |  | -73.1 (-25.7) | -8.0e-7 |

## Done to him (the middle of the family: LAF -27.1 dB(A))

| Sound | Where it is asked for | Repeats | Length s | Peak | RMS | LAeq | LAF | Pitch Hz | Energy % | Phone | Edge (inside) | Mean |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| kit splash | asked for by no page: the viking page's fall into water is `feel`'s `splash`, the same parts | never; not in the runs | 0.184 | -3.3 (-6.7 to -2.4) | -23.1 | -23.0 | -22.4 (-23.9 to -22.1) | noise 200 to 2200 | 4 / 76 / 20 |  | -45.3 (-16.7) | -9.4e-4 |
| kit curse | the maze: a curse (`packages/maze/src/scene.ts`) | each curse; not in the runs | 0.230 | -8.8 (-9.5 to -8.1) | -26.2 | -31.7 | -30.2 (-31.0 to -30.0) | 55 to 150; noise 120 to 900 | 57 / 39 / 4 | low: -3.7 dB left | -67.2 (-33.6) | -6.8e-5 |
| kit hurt | asked for by no page: the viking page's heart lost is `feel`'s `hurt`, the same parts | never; not in the runs | 0.167 | -10.0 (-10.8 to -9.1) | -23.9 | -28.2 | -28.0 (-28.1 to -27.5) | 110 to 330; noise 200 to 1500 | 7 / 88 / 6 |  | -58.6 (-28.0) | -7.2e-4 |
| kit over | viking: Game over (`showOver`, `main.ts`) | once a game over; in 1 of 340 runs, shortest gap - | 0.941 | -8.2 | -24.3 | -29.1 | -26.2 | 294 to 587 | 1 / 99 / 0 |  | -74.7 (-31.3) | 5.8e-5 |
| page hurt | `render/feel.ts`: a heart lost to a touch or a fall (`react`) | each heart lost; in 179 of 340 runs, shortest gap 98 | 0.167 | -10.0 (-10.8 to -9.1) | -23.9 | -28.2 | -28.0 (-28.1 to -27.5) | 110 to 330; noise 200 to 1500 | 7 / 88 / 6 |  | -58.6 (-28.0) | -7.2e-4 |
| page splash | `render/feel.ts`: a fall into water (`react`) | each fall; in 39 of 340 runs, shortest gap 88 | 0.184 | -3.3 (-6.7 to -2.4) | -23.1 | -23.0 | -22.4 (-23.9 to -22.1) | noise 200 to 2200 | 4 / 76 / 20 |  | -45.3 (-16.7) | -9.4e-4 |
| page pit | `render/feel.ts`: a fall into a pit (`react`) | each fall; in 7 of 340 runs, shortest gap 151 | 0.420 | -8.2 (-8.3 to -7.4) | -24.9 | -27.7 | -24.2 (-24.6 to -24.2) | 131 to 523; noise 120 to 1800 | 1 / 97 / 2 |  | -55.6 (-25.2) | -3.3e-4 |
| page lifeLost | `render/feel.ts`: a life lost, not the last (`react`) | each life lost; in 19 of 340 runs, shortest gap 906 | 0.680 | -6.3 | -22.9 | -33.3 | -30.5 | 140 to 294 | 78 / 22 / 0 | low: -6.6 dB left | -75.7 (-37.5) | 2.8e-4 |

## World (the middle of the family: LAF -30.7 dB(A))

| Sound | Where it is asked for | Repeats | Length s | Peak | RMS | LAeq | LAF | Pitch Hz | Energy % | Phone | Edge (inside) | Mean |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| kit bleat | viking: he lands on a sheep (`ev.bleat`, `main.ts`) | each landing on a sheep; in 15 of 340 runs, shortest gap 50 | 0.237 | -13.9 | -31.0 | -32.4 | -30.9 | 391 to 555 | 0 / 85 / 15 |  | -89.7 (-10.2) | 2.9e-5 |
| kit fanfare | viking: the shield given at Bygdøy's prow, the troll turned to stone, a boss beaten (`main.ts`); the maze: the mound's prize | a few times a game; in 92 of 340 runs, shortest gap - | 1.039 | -11.6 | -24.2 | -25.1 | -20.2 | 392 to 988 | 0 / 86 / 14 |  | -72.9 (-8.3) | 1.5e-5 |
| kit stone | the maze: a stone lit | each stone; not in the runs | 0.120 | -3.6 (-3.9 to -3.4) | -19.5 | -29.0 | -30.0 (-30.2 to -30.0) | 130 to 220; noise 150 to 3200 | 91 / 9 / 0 | low: -10.5 dB left | -52.4 (-28.2) | -1.7e-3 |
| kit gate | viking: the troll or a boss wakes (`main.ts`); the maze: its gate opens, 14 steps after the key | once a fight; once a maze level; in 75 of 340 runs, shortest gap 943 | 0.259 | -3.4 (-4.0 to -2.5) | -17.8 | -36.8 | -34.9 (-35.5 to -34.4) | 50 to 90; noise 300 to 3200 | 99 / 1 / 0 | low: -20.8 dB left | -52.4 (-28.2) | -2.3e-3 |
| kit hiss | the maze: a snake within 40 px of him | at most every 90 steps (1.5 s); not in the runs | 0.117 | -15.2 (-16.2 to -13.3) | -33.5 | -33.1 | -34.2 (-35.0 to -33.7) | noise 2400 to 5200 | 2 / 28 / 70 |  | -44.9 (-17.7) | -2.7e-4 |
| kit flag | viking: a flag raised as he passes it (`main.ts`) | each flag, once; in 338 of 340 runs, shortest gap 100 | 0.290 | -13.3 | -26.3 | -28.6 | -27.6 | 392 to 587 | 0 / 92 / 8 |  | -74.5 (-11.2) | 4.7e-5 |
| kit cannon | viking: a cannon fires him (`ev.fired`); the troll's or a boss's slam (`main.ts`) | each cannon; each slam; in 95 of 340 runs, shortest gap 64 | 0.255 | -2.4 (-2.9 to -2.1) | -16.8 | -28.0 | -26.1 (-28.2 to -26.1) | 40 to 120; noise 60 to 3200 | 91 / 9 / 0 | low: -10.6 dB left | -49.4 (-25.3) | 1.1e-5 |
| kit bell 0 | viking: a ledge on a beat with a note that he lands on (Rådhuset's bells), and Rådhuset's chime after its rune (`main.ts`) | each landing on a bell; the chime every 14 steps; in 60 of 340 runs, shortest gap 14 | 0.520 | -4.1 | -21.1 | -28.2 | -24.1 | 262 to 524 | 4 / 95 / 0 |  | -75.7 (-37.7) | 2.1e-4 |
| kit bell 4 | viking: a ledge on a beat with a note that he lands on (Rådhuset's bells), and Rådhuset's chime after its rune (`main.ts`) | each landing on a bell; the chime every 14 steps; in 60 of 340 runs, shortest gap 14 | 0.521 | -4.3 | -21.1 | -24.5 | -20.5 | 441 to 881 | 0 / 100 / 0 |  | -75.9 (-32.6) | -3.4e-5 |
| kit clear | viking: the card at a level's end (`showCard`, `main.ts`) | once a level; in 307 of 340 runs, shortest gap - | 0.679 | -6.4 | -22.2 | -24.1 | -19.7 | 392 to 784 | 0 / 99 / 1 |  | -73.2 (-32.5) | 2.9e-5 |
| kit hurra | viking: the rune in a level with a flourish and no chime (Langkaia, Akershus, Slottet, Holmenkollen, Akerselva, Stortinget, Ekeberg, Gamle Oslo; `main.ts`) | once a level; in 151 of 340 runs, shortest gap - | 1.140 | -21.5 (-21.5 to -17.8) | -39.8 | -41.3 | -37.9 (-39.5 to -37.6) | noise 900 to 2600 | 9 / 89 / 2 |  | -71.6 (-37.6) | -2.6e-4 |
| page throw | `render/feel.ts`: a thrower throws (`react`; one sound a step however many throw) | each throw; in 153 of 340 runs, shortest gap 30 | 0.130 | -21.9 (-23.8 to -19.0) | -38.8 | -40.0 | -40.8 (-42.9 to -40.2) | noise 900 to 3999 | 9 / 88 / 3 |  | -71.6 (-37.9) | -3.1e-4 |
| page rise | `render/feel.ts`: the map: line 2 opens, 60 steps after he arrives from the level that opened it (`arrive`) | once a game; not in the runs | 0.200 | -13.2 | -27.9 | -27.2 | -26.5 | 1047 to 1568 | 0 / 100 / 0 |  | -73.1 (-29.7) | 1.1e-5 |
| page tick | `render/feel.ts`: a flag's tick as it reaches the top of its pole (`step`) | each flag, once; in 338 of 340 runs, shortest gap 100 | 0.150 | -13.4 | -28.7 | -27.7 | -27.9 | 1319 to 1976 | 0 / 92 / 8 |  | -73.8 (-25.2) | -1.4e-5 |
| page rattle | `render/feel.ts`: a ledge on a beat near him starting its warning (`step`) | each ledge's beat; in 86 of 340 runs, shortest gap 45 | 0.168 | -28.4 (-36.1 to -26.1) | -46.2 | -48.7 | -49.6 (-56.3 to -47.7) | noise 500 to 600 | 12 / 87 / 0 |  | -80.1 (-46.6) | -2.7e-4 |
| page crumble | `render/feel.ts`: a ledge on a beat near him going, one with a note (`step`) | each ledge's beat; in 46 of 340 runs, shortest gap 100 | 0.146 | -12.3 (-12.3 to -9.5) | -27.0 | -32.2 | -32.5 (-34.0 to -31.9) | 90 to 180; noise 150 to 1400 | 70 / 29 / 1 | low: -5.2 dB left | -59.8 (-28.1) | -5.1e-4 |
| page glug | `render/feel.ts`: a pad or bundle starting to sink (`step`) | each pad; not in the runs | 0.214 | -6.5 | -21.7 | -30.8 | -31.0 | 100 to 960 | 88 / 12 / 0 | low: -9.1 dB left | -73.1 (-41.6) | -9.0e-4 |
| page arrive | `render/feel.ts`: a lift or a train near him coming to a stop; a crane's hook within 4 px of a landing (`step`) | each stop (but see the runs); in 195 of 340 runs, shortest gap 1 | 0.111 | -8.2 (-8.2 to -6.7) | -21.4 | -34.4 | -35.7 (-36.4 to -35.1) | 90 to 140; noise 200 to 3200 | 97 / 3 / 0 | low: -14.9 dB left | -54.3 (-30.1) | 1.3e-3 |
| page leave | `render/feel.ts`: two thirds of a second before a carrier near him leaves; a hook turning at a landing (`step`) | at most once a second a carrier; in 195 of 340 runs, shortest gap 1 | 0.394 | -11.6 | -26.2 | -27.4 | -25.3 | 659 to 880 | 0 / 100 / 0 |  | -73.2 (-29.6) | 3.7e-5 |
| page wake | `render/feel.ts`: a statue or guard near him waking (one sound for a pair turned between; `step`) | each turn; in 40 of 340 runs, shortest gap 1 | 0.334 | -15.9 (-18.2 to -13.6) | -32.7 | -41.9 | -39.2 (-39.8 to -38.5) | 60 to 70; noise 120 to 3200 | 85 / 13 / 2 | low: -8.2 dB left | -54.3 (-30.1) | -9.8e-4 |
| page freeze | `render/feel.ts`: a statue or guard freezing (`step`) | each turn; in 20 of 340 runs, shortest gap 2 | 0.046 | -7.8 (-8.1 to -7.7) | -22.2 | -26.1 | -30.8 (-31.2 to -30.8) | 400 to 420; noise 901 to 2400 | 1 / 97 / 1 |  | -54.0 (-27.1) | 7.9e-6 |
| page hiss | `render/feel.ts`: a swan turning on him, at its step 180 (`step`) | each swan's beat; in 20 of 340 runs, shortest gap 133 | 0.293 | -14.8 (-15.4 to -12.8) | -33.5 | -33.1 | -31.0 (-31.4 to -30.7) | noise 2400 to 5200 | 2 / 27 / 71 |  | -44.9 (-16.8) | -2.2e-4 |
| page rear | `render/feel.ts`: the serpent's tell, and Loki's ring (`react`) | each tell; in 40 of 340 runs, shortest gap 307 | 0.520 | -10.6 (-11.1 to -9.4) | -26.9 | -34.5 | -30.6 (-31.3 to -30.6) | 160 to 1320; noise 1500 to 6000 | 85 / 14 / 1 | low: -8.2 dB left | -64.6 (-33.2) | -3.6e-5 |
| page honk | `render/feel.ts`: a swan coming, at its step 240 (`step`) | each swan's beat; not in the runs | 0.309 | -14.0 | -26.7 | -30.1 | -28.4 | 330 to 392 | 0 / 93 / 6 |  | -74.4 (-11.4) | 1.9e-4 |
| page growl | `render/feel.ts`: the troll's tell, and Loki's club (`react`) | each tell; in 40 of 340 runs, shortest gap 304 | 0.690 | -12.9 | -29.2 | -38.7 | -33.8 | 70 to 130 | 84 / 14 / 2 | low: -7.9 dB left | -75.5 (-10.8) | -5.1e-4 |
| page rev | `render/feel.ts`: the plough's tell, and Loki's rev (`react`) | each tell; in 35 of 340 runs, shortest gap 234 | 0.916 | -14.5 (-15.2 to -14.4) | -31.4 | -39.6 | -34.1 (-34.2 to -34.0) | 90 to 240; noise 300 to 648 | 76 / 21 / 2 | low: -6.2 dB left | -75.8 (-11.3); cut at 0.50 s, -32.3 dB under its start | -2.2e-4 |
| page open | `render/feel.ts`: the map: a station opens, 30 steps after he arrives (`arrive`) | once a station; not in the runs | 0.477 | -8.2 | -24.3 | -24.8 | -21.4 | 523 to 1047 | 0 / 99 / 1 |  | -73.4 (-32.3) | 8.5e-5 |
| page stone | `render/feel.ts`: the map: the rune's stone into its slot as he arrives (`arrive`) | once a level cleared; not in the runs | 0.280 | -15.0 | -29.6 | -28.4 | -26.9 | 2093 to 3136 | 0 / 1 / 99 |  | -73.7 (-22.1) | -1.1e-6 |

## Stings (the middle of the family: LAF -33.7 dB(A))

| Sound | Where it is asked for | Repeats | Length s | Peak | RMS | LAeq | LAF | Pitch Hz | Energy % | Phone | Edge (inside) | Mean |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| page neon | `render/feel.ts`: an invader turning on him (`step`; one a step) | each turn; in 40 of 340 runs, shortest gap 1 | 0.160 | -21.7 | -33.9 | -34.2 | -34.4 | 660 to 1480 | 0 / 82 / 18 |  | -74.0 (-18.3) | 1.5e-5 |
| page unglam | `render/feel.ts`: an enemy stomped: its glamour breaks (`react`, with `stomp`) | each stomp; in 305 of 340 runs, shortest gap 31 | 0.240 | -19.5 | -34.6 | -34.0 | -33.4 | 988 to 2093 | 0 / 79 / 21 |  | -73.6 (-34.6) | -3.7e-6 |
| page headliner | `render/feel.ts`: the troll or a boss wakes, Loki too (`react`) | once a fight; in 75 of 340 runs, shortest gap 943 | 0.620 | -16.8 | -34.1 | -41.2 | -37.0 | 82 to 330 | 76 / 20 / 3 | low: -6.2 dB left | -74.4 (-22.4) | -6.1e-5 |
| page lifted | `render/feel.ts`: the card after a line's last rune: its glamour lifted (`card`) | twice a game; in 33 of 340 runs, shortest gap - | 0.620 | -16.2 | -30.5 | -32.3 | -28.3 | 392 to 784 | 0 / 100 / 0 |  | -73.1 (-39.1) | 6.9e-5 |
| page stab | `render/feel.ts`: Loki poses (`react`) | each pose; in 20 of 340 runs, shortest gap 275 | 0.239 | -17.2 | -35.4 | -41.4 | -39.9 | 147 to 294 | 68 / 27 / 5 | low: -5.0 dB left | -74.5 (-25.3) | 1.1e-4 |
| page snap | `render/feel.ts`: the jaws come up, Loki's bite (`react`) | each bite; in 20 of 340 runs, shortest gap - | 0.089 | -11.0 (-11.4 to -8.7) | -25.5 | -26.7 | -28.8 (-29.6 to -28.1) | 160 to 520; noise 700 to 3200 | 1 / 77 / 22 |  | -46.3 (-19.0) | -5.2e-4 |
| page piece | `render/feel.ts`: a piece of Loki's glamour knocked off (`react`) | three a fight; in 20 of 340 runs, shortest gap 264 | 0.260 | -19.4 | -35.2 | -35.0 | -34.0 | 880 to 1568 | 0 / 99 / 1 |  | -75.9 (-40.3) | 4.9e-6 |
| page houselights | `render/feel.ts`: the encore's stage going plain, 10 steps after he is beaten (`react`, later) | once; in 20 of 340 runs, shortest gap - | 0.719 | -16.2 (-16.2 to -16.2) | -30.5 | -33.8 | -28.8 (-28.8 to -28.8) | 262 to 523; noise 300 to 900 | 0 / 100 / 0 |  | -81.1 (-47.1) | -4.8e-5 |

## The encore's tune, in each of its states

From the real music (`encoreMusic`), asked once a step as the page asks it once a frame, with a pretended Loki: waking, glammed,
one hit, two, three and plain; then the audition's parts (`?debug&music=`), each alone. A state's length is its stretch of the
fight (a loop is 29.9 s); its numbers are over that stretch.

| State | Where | Repeats | Length s | Peak | RMS | LAeq | LAF | Pitch Hz | Energy % | Phone | Edge (inside) | Mean |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| tune intro | `game/tune.ts`, asked once a frame by `main.ts` (`LevelDef.music`) while the encore is played: as Loki wakes, one bar | once a fight | 1.79 | -5.4 | -23.8 | -34.7 | -28.9 | 44 to 1109; noise 200 to 12000 | 94 / 2 / 4 | low: -12.1 dB left | -37.5 (-13.8); the crash cut at 0.50 s, -25.3 dB under its start | 5.4e-4 |
| tune band | `game/tune.ts`, asked once a frame by `main.ts` (`LevelDef.music`) while the encore is played: glammed, all four (drums, bass, riff, lead), one loop | over and over until the next hit (a loop is 29.9 s) | 29.77 | -2.9 | -24.2 | -34.1 | -26.2 |  | 88 / 9 / 3 | low: -9.4 dB left | -37.5 (-13.8); the crash cut at 0.50 s, -25.3 dB under its start | -4.0e-4 |
| tune one hit | `game/tune.ts`, asked once a frame by `main.ts` (`LevelDef.music`) while the encore is played: after the first hit (the wig): drums, bass, riff, one loop | over and over until the next hit (a loop is 29.9 s) | 29.77 | -3.1 | -24.5 | -36.4 | -26.2 |  | 94 / 3 / 2 | low: -12.3 dB left | -37.5 (-13.8); the crash cut at 0.50 s, -25.3 dB under its start | -4.1e-4 |
| tune two hits | `game/tune.ts`, asked once a frame by `main.ts` (`LevelDef.music`) while the encore is played: after the second (the shades): drums and bass, one loop | over and over until the next hit (a loop is 29.9 s) | 29.77 | -3.5 | -24.6 | -37.1 | -29.0 |  | 95 / 2 / 2 | low: -13.3 dB left | -37.5 (-13.8); the crash cut at 0.50 s, -25.3 dB under its start | -4.3e-4 |
| tune plain | `game/tune.ts`, asked once a frame by `main.ts` (`LevelDef.music`) while the encore is played: after the third, a beat after the stage goes plain: the plain notes, once | once a fight | 3.94 | -9.9 | -23.8 | -28.4 | -22.2 |  | 16 / 84 / 0 |  | -73.4 (-47.5) | -3.4e-5 |
| audition drums | `?debug&music=drums` (`game/tune.ts`, the audition) | over and over | 30.37 | -5.3 | -25.7 | -37.3 | -29.1 | 45 to 130; noise 200 to 12000 | 95 / 2 / 3 | low: -12.7 dB left | -37.5 (-13.8); the crash cut at 0.50 s, -25.3 dB under its start | 6.2e-4 |
| audition bass | `?debug&music=bass` (`game/tune.ts`, the audition) | over and over | 30.24 | -13.0 | -30.8 | -46.7 | -38.1 | 44 to 165 | 97 / 3 / 0 | low: -14.7 dB left | -73.0 (-20.4) | -1.0e-3 |
| audition riff | `?debug&music=riff` (`game/tune.ts`, the audition) | over and over | 30.21 | -19.9 | -40.2 | -46.9 | -39.9 | 87 to 330 | 75 / 21 / 4 | low: -6.0 dB left | -73.0 (-28.8) | 2.0e-5 |
| audition lead | `?debug&music=lead` (`game/tune.ts`, the audition) | over and over | 30.33 | -20.0 | -36.2 | -37.7 | -27.5 | 415 to 880 | 0 / 90 / 10 |  | -74.1 (-17.1) | 1.4e-6 |
| audition band | `?debug&music=band` (`game/tune.ts`, the audition) | over and over | 30.37 | -2.9 | -24.2 | -34.0 | -26.1 | 44 to 880; noise 200 to 12000 | 88 / 9 / 3 | low: -9.2 dB left | -37.5 (-13.8); the crash cut at 0.50 s, -25.3 dB under its start | -4.0e-4 |
| audition intro | `?debug&music=intro` (`game/tune.ts`, the audition) | over and over | 5.17 | -5.4 | -24.9 | -35.1 | -28.8 | 45 to 220; noise 200 to 12000 | 92 / 2 / 6 | low: -11.0 dB left | -37.5 (-13.8); the crash cut at 0.50 s, -25.3 dB under its start | 4.4e-4 |
| audition plain | `?debug&music=plain` (`game/tune.ts`, the audition) | over and over | 5.34 | -9.9 | -24.4 | -29.5 | -22.2 | 220 to 1109 | 27 / 73 / 0 |  | -73.4 (-47.5) | -4.9e-5 |

## More than 12 dB from the middle of its family (by LAF; listed for Lars, not mended)

- kit step (he does): LAF -46.0 dB(A), -17.0 dB from the middle (-29.0); over 8 noise seeds -50.7 to -44.1
- kit land (he does): LAF -42.8 dB(A), -13.8 dB from the middle (-29.0); over 8 noise seeds -46.4 to -40.9
- page land (he does): LAF -42.8 dB(A), -13.8 dB from the middle (-29.0); over 8 noise seeds -46.4 to -40.9
- page rattle (world): LAF -49.6 dB(A), -18.8 dB from the middle (-30.7); over 8 noise seeds -56.3 to -47.7

## A phone's speaker: the sounds that live under 250 Hz

- kit door: 99 % of its energy under 250 Hz; above it, -21.5 dB under the whole (tones 60 to 110 Hz)
- kit curse: 57 % of its energy under 250 Hz; above it, -3.7 dB under the whole (tones 55 to 150 Hz)
- kit stone: 91 % of its energy under 250 Hz; above it, -10.5 dB under the whole (tones 130 to 220 Hz)
- kit gate: 99 % of its energy under 250 Hz; above it, -20.8 dB under the whole (tones 50 to 90 Hz)
- kit cannon: 91 % of its energy under 250 Hz; above it, -10.6 dB under the whole (tones 40 to 120 Hz)
- page bossHit: 87 % of its energy under 250 Hz; above it, -8.8 dB under the whole (tones 130 to 660 Hz)
- page thud: 99 % of its energy under 250 Hz; above it, -19.7 dB under the whole (tones 45 to 110 Hz)
- page lifeLost: 78 % of its energy under 250 Hz; above it, -6.6 dB under the whole (tones 140 to 294 Hz)
- page crumble: 70 % of its energy under 250 Hz; above it, -5.2 dB under the whole (tones 90 to 180 Hz)
- page glug: 88 % of its energy under 250 Hz; above it, -9.1 dB under the whole (tones 100 to 960 Hz)
- page arrive: 97 % of its energy under 250 Hz; above it, -14.9 dB under the whole (tones 90 to 140 Hz)
- page wake: 85 % of its energy under 250 Hz; above it, -8.2 dB under the whole (tones 60 to 70 Hz)
- page rear: 85 % of its energy under 250 Hz; above it, -8.2 dB under the whole (tones 160 to 1320 Hz)
- page growl: 84 % of its energy under 250 Hz; above it, -7.9 dB under the whole (tones 70 to 130 Hz)
- page rev: 76 % of its energy under 250 Hz; above it, -6.2 dB under the whole (tones 90 to 240 Hz)
- page headliner: 76 % of its energy under 250 Hz; above it, -6.2 dB under the whole (tones 82 to 330 Hz)
- page stab: 68 % of its energy under 250 Hz; above it, -5.0 dB under the whole (tones 147 to 294 Hz)
- tune intro: 94 % of its energy under 250 Hz; above it, -12.1 dB under the whole (tones 44 to 1109 Hz)
- tune band: 88 % of its energy under 250 Hz; above it, -9.4 dB under the whole
- tune one hit: 94 % of its energy under 250 Hz; above it, -12.3 dB under the whole
- tune two hits: 95 % of its energy under 250 Hz; above it, -13.3 dB under the whole
- audition drums: 95 % of its energy under 250 Hz; above it, -12.7 dB under the whole (tones 45 to 130 Hz)
- audition bass: 97 % of its energy under 250 Hz; above it, -14.7 dB under the whole (tones 44 to 165 Hz)
- audition riff: 75 % of its energy under 250 Hz; above it, -6.0 dB under the whole (tones 87 to 330 Hz)
- audition band: 88 % of its energy under 250 Hz; above it, -9.2 dB under the whole (tones 44 to 880 Hz)
- audition intro: 92 % of its energy under 250 Hz; above it, -11.0 dB under the whole (tones 45 to 220 Hz)

## Edges, cuts and the mean

- Clicks (an edge larger than every step inside its voice): none.
- The largest edge of any voice: tune intro's noise, -37.5 dB against -13.8 dB inside.
- Cut short: page rev's noise is asked for longer than the synth's half second of noise and ends at 0.50 s, its gain then -32.3 dB under its start; the step there -91.8 dB against -76.0 dB in the 10 ms before (the lowpass smooths it): not a click.
- Cut short: tune intro's noise is asked for longer than the synth's half second of noise and ends at 0.50 s, its gain then -25.3 dB under its start; the step there -60.0 dB against -44.2 dB in the 10 ms before (the lowpass smooths it): not a click.
- The mean: the largest is kit gate's, -2.3e-3 (-52.7 dB); nothing is left over DC that a speaker would show.

## Band-limited or naive waves

Rendered with naive waves (an ideal +-1 square, sawtooth and triangle, every harmonic folding back) instead of band-limited ones,
no single sound's peak moves by more than 2.65 dB (page stab), its LAF by more than 1.68 dB (page stab), its
RMS by more than 1.53 dB (page stab). The renderer is band-limited, as the browsers are.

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
