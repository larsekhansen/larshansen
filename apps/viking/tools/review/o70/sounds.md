# Order 70: every sound, measured

Written by `bun tools/hear.ts --table <this file> --logs <runs>` (in `apps/viking`), of the sound code as at `0c58c98`. Nobody has heard
these sounds: they are worked out by arithmetic from what the code asks of Web Audio (`tools/hear/audio.ts` says what is
modelled and what is not). The numbers say how loud, how long, how high and where; not whether a sound is good.

How to read it:

- **dB**: of the sample value at the speaker, 0 dB being 1.0, where a converter clips. A full-scale sine's RMS is -3.0 dB on
  this scale. Everything is after the synth's master gain (0.14). A 16-bit file's smallest step is -90.3 dB.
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

## He does (the middle of the family: LAF -52.9 dB(A))

| Sound | Where it is asked for | Repeats | Length s | Peak | RMS | LAeq | LAF | Pitch Hz | Energy % | Phone | Edge (inside) | Mean |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| kit step | every 14th step he walks on the ground: viking levels (the kit's `afterStep` from `main.ts`), the front page, the maze (`packages/maze/src/scene.ts`) | every 14 steps (0.23 s) while he walks; in 340 of 340 runs, shortest gap 8 | 0.034 | -48.9 (-56.1 to -47.2) | -64.4 | -66.8 | -72.7 (-78.8 to -71.0) | noise 200 to 700 | 13 / 87 / 1 |  | -99.9 (-66.9) | -1.6e-5 |
| kit jump | each jump: viking levels (`afterStep`), the front page | each jump; in 340 of 340 runs, shortest gap 13 | 0.097 | -36.4 | -48.3 | -53.2 | -55.0 | 260 to 480 | 10 / 85 / 5 |  | -99.2 (-34.6) | 3.6e-5 |
| kit land | viking: his helmet landing as he arrives in a level (`main.ts`, `stepArrival`); the front page: a hard landing (`hardLanding`); the maze: he falls | once a level (viking); each hard landing; not in the runs | 0.051 | -45.4 (-49.2 to -42.1) | -60.4 | -64.4 | -68.8 (-73.3 to -67.0) | noise 100 to 500 | 30 / 69 / 0 |  | -99.2 (-64.2) | -3.8e-5 |
| kit door | viking: through a door, and into a cannon (`ev.loaded`, `main.ts`); the front page's doors; the maze: a level cleared | each door or cannon; in 40 of 340 runs, shortest gap 64 | 0.261 | -28.4 (-29.0 to -27.5) | -42.1 | -59.6 | -57.7 (-58.0 to -57.3) | 60 to 110; noise 300 to 1200 | 99 / 1 / 0 | low: -22.0 dB left | -106.7 (-64.0) | -1.6e-5 |
| kit pickup 0 | viking: the rune, its note the rune's place (`main.ts`); the maze: the key | once a level; in 287 of 340 runs, shortest gap - | 0.232 | -27.8 | -44.7 | -46.4 | -45.4 | 523 to 784 | 0 / 99 / 1 |  | -97.4 (-51.7) | 1.4e-5 |
| kit pickup 9 | viking: the rune, its note the rune's place (`main.ts`); the maze: the key | once a level; in 287 of 340 runs, shortest gap - | 0.232 | -28.0 | -44.7 | -43.6 | -42.7 | 1759 to 2636 | 0 / 46 / 54 |  | -99.2 (-41.8) | 6.8e-7 |
| kit teleport | the maze: a teleport stone | each stone; not in the runs | 0.169 | -31.1 (-31.6 to -30.1) | -47.1 | -47.9 | -48.4 (-48.5 to -48.4) | 659 to 1759; noise 3000 to 7000 | 0 / 96 / 4 |  | -70.6 (-45.1) | -5.2e-6 |
| kit gold | viking: the bracteate, the first time (`main.ts`) | once a level; not in the runs | 0.214 | -31.4 | -47.9 | -47.0 | -45.8 | 1046 to 1567 | 0 / 97 / 3 |  | -98.2 (-35.7) | 4.2e-7 |
| kit coin 0 | viking: a skilling taken (`main.ts`); its note climbs the pentatonic set with each taken close together | each skilling; in 320 of 340 runs, shortest gap 1 | 0.065 | -32.2 | -48.1 | -51.0 | -54.4 | 523 | 0 / 99 / 0 |  | -108.1 (-56.3) | 1.7e-5 |
| kit coin 7 | viking: a skilling taken (`main.ts`); its note climbs the pentatonic set with each taken close together | each skilling; in 320 of 340 runs, shortest gap 1 | 0.065 | -32.4 | -48.2 | -47.5 | -50.8 | 1318 | 0 / 99 / 1 |  | -104.2 (-49.8) | -9.8e-7 |
| kit stomp | viking: a drum he bounces on (`ev.drum`), the plough's clothesline (`main.ts`) | each bounce; in 40 of 340 runs, shortest gap 50 | 0.068 | -36.6 (-37.8 to -35.0) | -49.5 | -54.4 | -57.6 (-57.9 to -57.2) | 220 to 440; noise 150 to 800 | 31 / 64 / 4 |  | -91.2 (-58.4) | -5.6e-5 |
| kit life | viking: the cheese, a life (`main.ts`) | once a level; in 40 of 340 runs, shortest gap - | 0.268 | -30.4 | -45.6 | -46.6 | -45.6 | 523 to 1046 | 0 / 99 / 1 |  | -98.7 (-54.5) | 1.1e-5 |
| kit dash | viking: the ski pole's dash (`main.ts`) | each dash; in 75 of 340 runs, shortest gap 183 | 0.118 | -33.5 (-33.5 to -31.4) | -51.6 | -51.3 | -52.4 (-53.3 to -52.1) | noise 1200 to 6000 | 2 / 25 / 73 |  | -61.7 (-35.2) | -3.0e-5 |
| kit bench | viking: he sits on a bench (`main.ts`) | each sitting; in 118 of 340 runs, shortest gap 437 | 0.544 | -31.2 | -47.4 | -51.0 | -47.6 | 392 to 523 | 0 / 100 / 0 |  | -98.2 (-58.1) | 7.9e-6 |
| page stomp | `render/feel.ts`: an enemy stomped, with `unglam` at once (`react`) | each stomp; in 305 of 340 runs, shortest gap 31 | 0.068 | -36.6 (-37.8 to -35.0) | -49.5 | -54.4 | -57.6 (-57.9 to -57.2) | 220 to 440; noise 150 to 800 | 31 / 64 / 4 |  | -91.2 (-58.4) | -5.6e-5 |
| page block | `render/feel.ts`: the shield stops a throw, an enemy or a boss (`react`) | each block; in 104 of 340 runs, shortest gap 35 | 0.197 | -33.1 (-33.5 to -33.0) | -48.6 | -48.6 | -47.8 (-47.9 to -47.8) | 960 to 1320; noise 4001 to 7000 | 0 / 93 / 7 |  | -64.6 (-40.5) | -1.1e-5 |
| page dud | `render/feel.ts`: a stomp on a boss that cannot be hurt just then (`react`) | each dud; in 31 of 340 runs, shortest gap 1047 | 0.104 | -34.7 | -53.4 | -52.3 | -54.8 | 1760 | 0 / 98 / 2 |  | -98.1 (-49.6) | 9.2e-7 |
| page bossHit | `render/feel.ts`: the troll or a boss hit (`react`) | three a fight; in 75 of 340 runs, shortest gap 264 | 0.131 | -29.1 (-29.3 to -29.0) | -43.7 | -52.3 | -52.9 (-53.0 to -52.9) | 130 to 660; noise 150 to 600 | 87 / 12 / 1 | low: -8.9 dB left | -98.6 (-38.4) | -1.0e-4 |
| page land | `render/feel.ts`: a landing from a fall under three tiles, 4 steps in the air or more, not on a sheep, drum or enemy (`react`) | each such landing; in 335 of 340 runs, shortest gap 9 | 0.051 | -45.4 (-49.2 to -42.1) | -60.4 | -64.4 | -68.8 (-73.3 to -67.0) | noise 100 to 500 | 30 / 69 / 0 |  | -99.2 (-64.2) | -3.8e-5 |
| page thud | `render/feel.ts`: a landing from more than three tiles (`react`) | each such landing; in 338 of 340 runs, shortest gap 17 | 0.154 | -27.7 (-28.0 to -26.9) | -40.8 | -58.2 | -58.1 (-58.5 to -57.6) | 45 to 110; noise 70 to 400 | 99 / 1 / 0 | low: -20.7 dB left | -100.9 (-65.3) | -3.2e-5 |
| page heart | `render/feel.ts`: the header's hearts filling one by one after a bench or a lost life (`hud`) | one a heart; not in the runs | 0.067 | -34.5 | -50.3 | -51.2 | -54.4 | 784 | 0 / 98 / 2 |  | -109.5 (-54.8) | 5.8e-6 |
| page pole | `render/feel.ts`: the ski pole given with Holmenkollen's rune (`react`) | once a game; in 19 of 340 runs, shortest gap - | 0.232 | -34.4 (-34.5 to -34.4) | -51.7 | -51.3 | -49.8 (-49.9 to -49.8) | 1047 to 2093; noise 3000 to 8998 | 0 / 93 / 7 |  | -77.4 (-49.0) | -1.6e-5 |
| page feather | `render/feel.ts`: the raven's feather falling to him after the mound (`feather`) | once a game; not in the runs | 0.380 | -39.0 | -53.5 | -52.3 | -50.0 | 2093 to 3136 | 0 / 0 / 100 |  | -97.1 (-49.7) | -5.1e-8 |

## Done to him (the middle of the family: LAF -51.1 dB(A))

| Sound | Where it is asked for | Repeats | Length s | Peak | RMS | LAeq | LAF | Pitch Hz | Energy % | Phone | Edge (inside) | Mean |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| kit splash | asked for by no page: the viking page's fall into water is `feel`'s `splash`, the same parts | never; not in the runs | 0.184 | -27.3 (-30.7 to -25.8) | -47.1 | -47.0 | -46.4 (-47.9 to -46.1) | noise 200 to 2200 | 4 / 76 / 20 |  | -69.3 (-40.7) | -6.0e-5 |
| kit curse | the maze: a curse (`packages/maze/src/scene.ts`) | each curse; not in the runs | 0.230 | -32.8 (-33.5 to -32.1) | -50.2 | -55.7 | -54.2 (-55.0 to -54.0) | 55 to 150; noise 120 to 900 | 57 / 39 / 4 | low: -3.7 dB left | -91.2 (-57.6) | -4.3e-6 |
| kit hurt | asked for by no page: the viking page's heart lost is `feel`'s `hurt`, the same parts | never; not in the runs | 0.167 | -34.0 (-34.8 to -33.1) | -47.9 | -52.2 | -52.0 (-52.1 to -51.5) | 110 to 330; noise 200 to 1500 | 7 / 88 / 6 |  | -82.6 (-52.0) | -4.6e-5 |
| kit over | viking: Game over (`showOver`, `main.ts`) | once a game over; in 1 of 340 runs, shortest gap - | 0.941 | -32.2 | -48.3 | -53.1 | -50.2 | 294 to 587 | 1 / 99 / 0 |  | -98.7 (-55.3) | 3.7e-6 |
| page hurt | `render/feel.ts`: a heart lost to a touch or a fall (`react`) | each heart lost; in 179 of 340 runs, shortest gap 98 | 0.167 | -34.0 (-34.8 to -33.1) | -47.9 | -52.2 | -52.0 (-52.1 to -51.5) | 110 to 330; noise 200 to 1500 | 7 / 88 / 6 |  | -82.6 (-52.0) | -4.6e-5 |
| page splash | `render/feel.ts`: a fall into water (`react`) | each fall; in 39 of 340 runs, shortest gap 88 | 0.184 | -27.3 (-30.7 to -25.8) | -47.1 | -47.0 | -46.4 (-47.9 to -46.1) | noise 200 to 2200 | 4 / 76 / 20 |  | -69.3 (-40.7) | -6.0e-5 |
| page pit | `render/feel.ts`: a fall into a pit (`react`) | each fall; in 7 of 340 runs, shortest gap 151 | 0.420 | -32.2 (-32.3 to -31.4) | -48.9 | -51.7 | -48.2 (-48.6 to -48.2) | 131 to 523; noise 120 to 1800 | 1 / 97 / 2 |  | -79.6 (-49.2) | -2.1e-5 |
| page lifeLost | `render/feel.ts`: a life lost, not the last (`react`) | each life lost; in 19 of 340 runs, shortest gap 906 | 0.680 | -30.3 | -46.9 | -57.3 | -54.5 | 140 to 294 | 78 / 22 / 0 | low: -6.6 dB left | -99.7 (-61.5) | 1.8e-5 |

## World (the middle of the family: LAF -54.8 dB(A))

| Sound | Where it is asked for | Repeats | Length s | Peak | RMS | LAeq | LAF | Pitch Hz | Energy % | Phone | Edge (inside) | Mean |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| kit bleat | viking: he lands on a sheep (`ev.bleat`, `main.ts`) | each landing on a sheep; in 15 of 340 runs, shortest gap 50 | 0.237 | -37.9 | -55.0 | -56.4 | -54.9 | 391 to 555 | 0 / 85 / 15 |  | -113.7 (-34.2) | 1.9e-6 |
| kit fanfare | viking: the shield given at Bygdøy's prow, the troll turned to stone, a boss beaten (`main.ts`); the maze: the mound's prize | a few times a game; in 92 of 340 runs, shortest gap - | 1.039 | -35.6 | -48.2 | -49.1 | -44.2 | 392 to 988 | 0 / 86 / 14 |  | -96.9 (-32.3) | 9.7e-7 |
| kit stone | the maze: a stone lit | each stone; not in the runs | 0.120 | -27.6 (-27.9 to -27.4) | -43.5 | -53.2 | -54.2 (-54.4 to -54.2) | 130 to 220; noise 150 to 600 | 91 / 9 / 0 | low: -10.6 dB left | -100.5 (-66.0) | -1.0e-4 |
| kit gate | viking: the troll or a boss wakes (`main.ts`); the maze: its gate opens, 14 steps after the key | once a fight; once a maze level; in 75 of 340 runs, shortest gap 943 | 0.259 | -27.4 (-28.0 to -26.4) | -41.8 | -61.2 | -59.3 (-59.7 to -58.6) | 50 to 90; noise 300 to 900 | 99 / 1 / 0 | low: -21.3 dB left | -102.9 (-59.8) | -1.5e-4 |
| kit hiss | the maze: a snake within 40 px of him | at most every 90 steps (1.5 s); not in the runs | 0.117 | -39.2 (-40.2 to -37.3) | -57.5 | -57.1 | -58.2 (-59.0 to -57.7) | noise 2400 to 5200 | 2 / 28 / 70 |  | -68.9 (-41.7) | -1.7e-5 |
| kit flag | viking: a flag raised as he passes it (`main.ts`) | each flag, once; in 338 of 340 runs, shortest gap 100 | 0.290 | -37.3 | -50.3 | -52.6 | -51.6 | 392 to 587 | 0 / 92 / 8 |  | -98.5 (-35.2) | 3.0e-6 |
| kit cannon | viking: a cannon fires him (`ev.fired`); the troll's or a boss's slam (`main.ts`) | each cannon; each slam; in 95 of 340 runs, shortest gap 64 | 0.254 | -25.8 (-26.9 to -24.5) | -40.4 | -51.9 | -49.9 (-51.4 to -49.8) | 40 to 120; noise 60 to 900 | 92 / 8 / 0 | low: -10.9 dB left | -83.2 (-49.4) | 3.4e-6 |
| kit bell 0 | viking: a ledge on a beat with a note that he lands on (Rådhuset's bells), and Rådhuset's chime after its rune (`main.ts`) | each landing on a bell; the chime every 14 steps; in 60 of 340 runs, shortest gap 14 | 0.520 | -28.1 | -45.1 | -52.2 | -48.1 | 262 to 524 | 4 / 95 / 0 |  | -99.7 (-61.7) | 1.3e-5 |
| kit bell 4 | viking: a ledge on a beat with a note that he lands on (Rådhuset's bells), and Rådhuset's chime after its rune (`main.ts`) | each landing on a bell; the chime every 14 steps; in 60 of 340 runs, shortest gap 14 | 0.521 | -28.3 | -45.1 | -48.5 | -44.5 | 441 to 881 | 0 / 100 / 0 |  | -99.9 (-56.6) | -2.2e-6 |
| kit clear | viking: the card at a level's end (`showCard`, `main.ts`) | once a level; in 307 of 340 runs, shortest gap - | 0.679 | -30.4 | -46.2 | -48.1 | -43.7 | 392 to 784 | 0 / 99 / 1 |  | -97.2 (-56.5) | 1.8e-6 |
| kit hurra | viking: the rune in a level with a flourish and no chime (Langkaia, Akershus, Slottet, Holmenkollen, Akerselva, Stortinget, Ekeberg, Gamle Oslo; `main.ts`) | once a level; in 151 of 340 runs, shortest gap - | 1.140 | -45.5 (-45.5 to -41.8) | -63.8 | -65.3 | -61.9 (-63.5 to -61.6) | noise 900 to 2600 | 9 / 89 / 2 |  | -95.6 (-61.6) | -1.7e-5 |
| page throw | `render/feel.ts`: a thrower throws (`react`; one sound a step however many throw) | each throw; in 153 of 340 runs, shortest gap 30 | 0.130 | -45.9 (-47.8 to -43.0) | -62.8 | -64.0 | -64.8 (-66.9 to -64.2) | noise 900 to 3999 | 9 / 88 / 3 |  | -95.6 (-61.9) | -2.0e-5 |
| page rise | `render/feel.ts`: the map: line 2 opens, 60 steps after he arrives from the level that opened it (`arrive`) | once a game; not in the runs | 0.200 | -37.2 | -51.9 | -51.2 | -50.5 | 1047 to 1568 | 0 / 100 / 0 |  | -97.1 (-53.7) | 7.1e-7 |
| page tick | `render/feel.ts`: a flag's tick as it reaches the top of its pole (`step`) | each flag, once; in 338 of 340 runs, shortest gap 100 | 0.150 | -37.4 | -52.7 | -51.7 | -51.9 | 1319 to 1976 | 0 / 92 / 8 |  | -97.8 (-49.2) | -9.0e-7 |
| page rattle | `render/feel.ts`: a ledge on a beat near him starting its warning (`step`) | each ledge's beat; in 86 of 340 runs, shortest gap 45 | 0.168 | -52.4 (-60.1 to -50.1) | -70.2 | -72.7 | -73.6 (-80.3 to -71.7) | noise 500 to 600 | 12 / 87 / 0 |  | -104.1 (-70.6) | -1.7e-5 |
| page crumble | `render/feel.ts`: a ledge on a beat near him going, one with a note (`step`) | each ledge's beat; in 46 of 340 runs, shortest gap 100 | 0.146 | -36.3 (-36.3 to -33.5) | -51.0 | -56.2 | -56.5 (-58.0 to -55.9) | 90 to 180; noise 150 to 1400 | 70 / 29 / 1 | low: -5.2 dB left | -83.8 (-52.1) | -3.3e-5 |
| page glug | `render/feel.ts`: a pad or bundle starting to sink (`step`) | each pad; not in the runs | 0.210 | -31.4 | -45.8 | -56.3 | -56.5 | 100 to 240 | 92 / 8 / 0 | low: -10.8 dB left | -97.3 (-60.4) | -5.9e-5 |
| page arrive | `render/feel.ts`: a lift or a train near him coming to a stop; a crane's hook within 4 px of a landing (`step`) | each stop (but see the runs); in 195 of 340 runs, shortest gap 0 | 0.111 | -32.3 (-32.3 to -30.8) | -45.4 | -59.0 | -60.2 (-60.7 to -59.9) | 90 to 140; noise 200 to 900 | 97 / 3 / 0 | low: -15.9 dB left | -93.1 (-60.1) | 9.0e-5 |
| page leave | `render/feel.ts`: two thirds of a second before a carrier near him leaves; a hook turning at a landing (`step`) | at most once a second a carrier; in 195 of 340 runs, shortest gap 0 | 0.394 | -35.6 | -50.2 | -51.4 | -49.3 | 659 to 880 | 0 / 100 / 0 |  | -97.2 (-53.6) | 2.3e-6 |
| page wake | `render/feel.ts`: a statue or guard near him waking (one sound for a pair turned between; `step`) | each turn; in 40 of 340 runs, shortest gap 1 | 0.334 | -40.0 (-42.2 to -37.6) | -56.7 | -66.7 | -63.9 (-64.2 to -63.0) | 60 to 70; noise 120 to 300 | 86 / 13 / 1 | low: -8.5 dB left | -109.1 (-73.5) | -6.1e-5 |
| page freeze | `render/feel.ts`: a statue or guard freezing (`step`) | each turn; in 20 of 340 runs, shortest gap 2 | 0.046 | -31.8 (-32.1 to -31.7) | -46.2 | -50.1 | -54.8 (-55.2 to -54.8) | 400 to 420; noise 901 to 2400 | 1 / 97 / 1 |  | -78.0 (-51.1) | 5.2e-7 |
| page hiss | `render/feel.ts`: a swan turning on him, at its step 180 (`step`) | each swan's beat; in 20 of 340 runs, shortest gap 133 | 0.293 | -38.8 (-39.4 to -36.8) | -57.5 | -57.1 | -55.0 (-55.4 to -54.7) | noise 2400 to 5200 | 2 / 27 / 71 |  | -68.9 (-40.8) | -1.4e-5 |
| page rear | `render/feel.ts`: the serpent's tell, and Loki's ring (`react`) | each tell; in 40 of 340 runs, shortest gap 307 | 0.500 | -34.5 (-35.4 to -34.4) | -51.1 | -59.8 | -56.1 (-56.6 to -56.1) | 160 to 330; noise 1500 to 6000 | 92 / 7 / 1 | low: -10.8 dB left | -88.6 (-57.2) | -2.5e-6 |
| page honk | `render/feel.ts`: a swan coming, at its step 240 (`step`) | each swan's beat; not in the runs | 0.309 | -38.0 | -50.7 | -54.1 | -52.4 | 330 to 392 | 0 / 93 / 6 |  | -98.4 (-35.4) | 1.2e-5 |
| page growl | `render/feel.ts`: the troll's tell, and Loki's club (`react`) | each tell; in 40 of 340 runs, shortest gap 304 | 0.690 | -36.9 | -53.2 | -62.7 | -57.8 | 70 to 130 | 84 / 14 / 2 | low: -7.9 dB left | -99.5 (-34.8) | -3.3e-5 |
| page rev | `render/feel.ts`: the plough's tell, and Loki's rev (`react`) | each tell; in 35 of 340 runs, shortest gap 234 | 0.916 | -38.5 (-39.2 to -38.4) | -55.4 | -63.6 | -58.1 (-58.2 to -58.0) | 90 to 240; noise 300 to 648 | 76 / 21 / 2 | low: -6.2 dB left | -99.8 (-35.3); cut at 0.50 s, -32.3 dB under its start | -1.4e-5 |
| page open | `render/feel.ts`: the map: a station opens, 30 steps after he arrives (`arrive`) | once a station; not in the runs | 0.477 | -32.2 | -48.3 | -48.8 | -45.4 | 523 to 1047 | 0 / 99 / 1 |  | -97.4 (-56.3) | 5.4e-6 |
| page stone | `render/feel.ts`: the map: the rune's stone into its slot as he arrives (`arrive`) | once a level cleared; not in the runs | 0.280 | -39.0 | -53.6 | -52.4 | -50.9 | 2093 to 3136 | 0 / 1 / 99 |  | -97.7 (-46.1) | -7.2e-8 |

## Stings (the middle of the family: LAF -57.7 dB(A))

| Sound | Where it is asked for | Repeats | Length s | Peak | RMS | LAeq | LAF | Pitch Hz | Energy % | Phone | Edge (inside) | Mean |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| page neon | `render/feel.ts`: an invader turning on him (`step`; one a step) | each turn; in 40 of 340 runs, shortest gap 1 | 0.160 | -45.7 | -57.9 | -58.2 | -58.4 | 660 to 1480 | 0 / 82 / 18 |  | -98.0 (-42.3) | 1.0e-6 |
| page unglam | `render/feel.ts`: an enemy stomped: its glamour breaks (`react`, with `stomp`) | each stomp; in 305 of 340 runs, shortest gap 31 | 0.240 | -43.5 | -58.6 | -58.0 | -57.4 | 988 to 2093 | 0 / 79 / 21 |  | -97.6 (-58.6) | -2.4e-7 |
| page headliner | `render/feel.ts`: the troll or a boss wakes, Loki too (`react`) | once a fight; in 75 of 340 runs, shortest gap 943 | 0.620 | -40.8 | -58.1 | -65.2 | -61.0 | 82 to 330 | 76 / 20 / 3 | low: -6.2 dB left | -98.4 (-46.4) | -3.9e-6 |
| page lifted | `render/feel.ts`: the card after a line's last rune: its glamour lifted (`card`) | twice a game; in 33 of 340 runs, shortest gap - | 0.620 | -40.2 | -54.5 | -56.3 | -52.3 | 392 to 784 | 0 / 100 / 0 |  | -97.1 (-63.1) | 4.4e-6 |
| page stab | `render/feel.ts`: Loki poses (`react`) | each pose; in 20 of 340 runs, shortest gap 275 | 0.239 | -41.2 | -59.4 | -65.4 | -63.9 | 147 to 294 | 68 / 27 / 5 | low: -5.0 dB left | -98.5 (-49.3) | 6.8e-6 |
| page snap | `render/feel.ts`: the jaws come up, Loki's bite (`react`) | each bite; in 20 of 340 runs, shortest gap - | 0.089 | -35.0 (-35.4 to -32.7) | -49.5 | -50.7 | -52.8 (-53.6 to -52.1) | 160 to 520; noise 700 to 3200 | 1 / 77 / 22 |  | -70.3 (-43.0) | -3.4e-5 |
| page piece | `render/feel.ts`: a piece of Loki's glamour knocked off (`react`) | three a fight; in 20 of 340 runs, shortest gap 264 | 0.260 | -43.4 | -59.2 | -59.0 | -58.0 | 880 to 1568 | 0 / 99 / 1 |  | -99.9 (-64.3) | 3.2e-7 |
| page houselights | `render/feel.ts`: the encore's stage going plain, 10 steps after he is beaten (`react`, later) | once; in 20 of 340 runs, shortest gap - | 0.719 | -40.2 (-40.2 to -40.2) | -54.5 | -57.8 | -52.8 (-52.8 to -52.8) | 262 to 523; noise 300 to 900 | 0 / 100 / 0 |  | -105.1 (-71.1) | -3.0e-6 |

## The encore's tune, in each of its states

From the real music (`encoreMusic`), asked once a step as the page asks it once a frame, with a pretended Loki: waking, glammed,
one hit, two, three and plain; then the audition's parts (`?debug&music=`), each alone. A state's length is its stretch of the
fight (a loop is 29.9 s); its numbers are over that stretch.

| State | Where | Repeats | Length s | Peak | RMS | LAeq | LAF | Pitch Hz | Energy % | Phone | Edge (inside) | Mean |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| tune intro | `game/tune.ts`, asked once a frame by `main.ts` (`LevelDef.music`) while the encore is played: as Loki wakes, one bar | once a fight | 1.79 | -29.4 | -47.8 | -58.7 | -52.9 | 45 to 220; noise 200 to 12000 | 94 / 2 / 4 | low: -12.1 dB left | -61.5 (-37.8); the crash cut at 0.50 s, -25.3 dB under its start | 3.4e-5 |
| tune band | `game/tune.ts`, asked once a frame by `main.ts` (`LevelDef.music`) while the encore is played: glammed, all four (drums, bass, riff, lead), one loop | over and over until the next hit (a loop is 29.9 s) | 29.77 | -26.9 | -48.2 | -58.1 | -50.2 | 44 to 880; noise 200 to 12000 | 88 / 9 / 3 | low: -9.4 dB left | -61.5 (-37.8); the crash cut at 0.50 s, -25.3 dB under its start | -2.6e-5 |
| tune one hit | `game/tune.ts`, asked once a frame by `main.ts` (`LevelDef.music`) while the encore is played: after the first hit (the wig): drums, bass, riff, one loop | over and over until the next hit (a loop is 29.9 s) | 29.77 | -27.1 | -48.5 | -60.4 | -50.2 | 44 to 659; noise 200 to 12000 | 94 / 3 / 2 | low: -12.3 dB left | -61.5 (-37.8); the crash cut at 0.50 s, -25.3 dB under its start | -2.6e-5 |
| tune two hits | `game/tune.ts`, asked once a frame by `main.ts` (`LevelDef.music`) while the encore is played: after the second (the shades): drums and bass, one loop | over and over until the next hit (a loop is 29.9 s) | 29.77 | -27.5 | -48.6 | -61.1 | -53.0 | 44 to 294; noise 200 to 12000 | 95 / 2 / 2 | low: -13.3 dB left | -61.5 (-37.8); the crash cut at 0.50 s, -25.3 dB under its start | -2.7e-5 |
| tune plain | `game/tune.ts`, asked once a frame by `main.ts` (`LevelDef.music`) while the encore is played: after the third, a beat after the stage goes plain: the plain notes, once | once a fight | 3.94 | -33.9 | -47.8 | -52.4 | -46.2 | 220 to 1109 | 16 / 84 / 0 |  | -97.4 (-71.5) | -2.1e-6 |
| audition drums | `?debug&music=drums` (`game/tune.ts`, the audition) | over and over | 30.37 | -29.3 | -49.7 | -61.3 | -53.1 | 45 to 130; noise 200 to 12000 | 95 / 2 / 3 | low: -12.7 dB left | -61.5 (-37.8); the crash cut at 0.50 s, -25.3 dB under its start | 3.9e-5 |
| audition bass | `?debug&music=bass` (`game/tune.ts`, the audition) | over and over | 30.24 | -37.0 | -54.8 | -70.7 | -62.1 | 44 to 165 | 97 / 3 / 0 | low: -14.7 dB left | -97.0 (-44.4) | -6.6e-5 |
| audition riff | `?debug&music=riff` (`game/tune.ts`, the audition) | over and over | 30.21 | -43.9 | -64.2 | -70.9 | -63.9 | 87 to 330 | 75 / 21 / 4 | low: -6.0 dB left | -97.0 (-52.8) | 1.2e-6 |
| audition lead | `?debug&music=lead` (`game/tune.ts`, the audition) | over and over | 30.33 | -44.0 | -60.2 | -61.7 | -51.5 | 415 to 880 | 0 / 90 / 10 |  | -98.1 (-41.1) | 8.8e-8 |
| audition band | `?debug&music=band` (`game/tune.ts`, the audition) | over and over | 30.37 | -26.9 | -48.2 | -58.0 | -50.1 | 44 to 880; noise 200 to 12000 | 88 / 9 / 3 | low: -9.2 dB left | -61.5 (-37.8); the crash cut at 0.50 s, -25.3 dB under its start | -2.5e-5 |
| audition intro | `?debug&music=intro` (`game/tune.ts`, the audition) | over and over | 5.17 | -29.4 | -48.9 | -59.1 | -52.8 | 45 to 220; noise 200 to 12000 | 92 / 2 / 6 | low: -11.0 dB left | -61.5 (-37.8); the crash cut at 0.50 s, -25.3 dB under its start | 2.8e-5 |
| audition plain | `?debug&music=plain` (`game/tune.ts`, the audition) | over and over | 5.34 | -33.9 | -48.4 | -53.5 | -46.2 | 220 to 1109 | 27 / 73 / 0 |  | -97.4 (-71.5) | -3.1e-6 |

## More than 12 dB from the middle of its family (by LAF; listed for Lars, not mended)

- kit step (he does): LAF -72.7 dB(A), -19.8 dB from the middle (-52.9); over 8 noise seeds -78.8 to -71.0
- kit land (he does): LAF -68.8 dB(A), -15.9 dB from the middle (-52.9); over 8 noise seeds -73.3 to -67.0
- page land (he does): LAF -68.8 dB(A), -15.9 dB from the middle (-52.9); over 8 noise seeds -73.3 to -67.0
- page rattle (world): LAF -73.6 dB(A), -18.7 dB from the middle (-54.8); over 8 noise seeds -80.3 to -71.7

## A phone's speaker: the sounds that live under 250 Hz

- kit door: 99 % of its energy under 250 Hz; above it, -22.0 dB under the whole (tones 60 to 110 Hz)
- kit curse: 57 % of its energy under 250 Hz; above it, -3.7 dB under the whole (tones 55 to 150 Hz)
- kit stone: 91 % of its energy under 250 Hz; above it, -10.6 dB under the whole (tones 130 to 220 Hz)
- kit gate: 99 % of its energy under 250 Hz; above it, -21.3 dB under the whole (tones 50 to 90 Hz)
- kit cannon: 92 % of its energy under 250 Hz; above it, -10.9 dB under the whole (tones 40 to 120 Hz)
- page bossHit: 87 % of its energy under 250 Hz; above it, -8.9 dB under the whole (tones 130 to 660 Hz)
- page thud: 99 % of its energy under 250 Hz; above it, -20.7 dB under the whole (tones 45 to 110 Hz)
- page lifeLost: 78 % of its energy under 250 Hz; above it, -6.6 dB under the whole (tones 140 to 294 Hz)
- page crumble: 70 % of its energy under 250 Hz; above it, -5.2 dB under the whole (tones 90 to 180 Hz)
- page glug: 92 % of its energy under 250 Hz; above it, -10.8 dB under the whole (tones 100 to 240 Hz)
- page arrive: 97 % of its energy under 250 Hz; above it, -15.9 dB under the whole (tones 90 to 140 Hz)
- page wake: 86 % of its energy under 250 Hz; above it, -8.5 dB under the whole (tones 60 to 70 Hz)
- page rear: 92 % of its energy under 250 Hz; above it, -10.8 dB under the whole (tones 160 to 330 Hz)
- page growl: 84 % of its energy under 250 Hz; above it, -7.9 dB under the whole (tones 70 to 130 Hz)
- page rev: 76 % of its energy under 250 Hz; above it, -6.2 dB under the whole (tones 90 to 240 Hz)
- page headliner: 76 % of its energy under 250 Hz; above it, -6.2 dB under the whole (tones 82 to 330 Hz)
- page stab: 68 % of its energy under 250 Hz; above it, -5.0 dB under the whole (tones 147 to 294 Hz)
- tune intro: 94 % of its energy under 250 Hz; above it, -12.1 dB under the whole (tones 45 to 220 Hz)
- tune band: 88 % of its energy under 250 Hz; above it, -9.4 dB under the whole (tones 44 to 880 Hz)
- tune one hit: 94 % of its energy under 250 Hz; above it, -12.3 dB under the whole (tones 44 to 659 Hz)
- tune two hits: 95 % of its energy under 250 Hz; above it, -13.3 dB under the whole (tones 44 to 294 Hz)
- audition drums: 95 % of its energy under 250 Hz; above it, -12.7 dB under the whole (tones 45 to 130 Hz)
- audition bass: 97 % of its energy under 250 Hz; above it, -14.7 dB under the whole (tones 44 to 165 Hz)
- audition riff: 75 % of its energy under 250 Hz; above it, -6.0 dB under the whole (tones 87 to 330 Hz)
- audition band: 88 % of its energy under 250 Hz; above it, -9.2 dB under the whole (tones 44 to 880 Hz)
- audition intro: 92 % of its energy under 250 Hz; above it, -11.0 dB under the whole (tones 45 to 220 Hz)

## Edges, cuts and the mean

- Clicks (an edge larger than every step inside its voice): none.
- The largest edge of any voice: tune intro's noise, -61.5 dB against -37.8 dB inside.
- Cut short: page rev's noise is asked for longer than the synth's half second of noise and ends at 0.50 s, its gain then -32.3 dB under its start; the step there -115.8 dB against -100.0 dB in the 10 ms before (the lowpass smooths it): not a click.
- Cut short: tune intro's noise is asked for longer than the synth's half second of noise and ends at 0.50 s, its gain then -25.3 dB under its start; the step there -84.0 dB against -68.2 dB in the 10 ms before (the lowpass smooths it): not a click.
- The mean: the largest is kit gate's, -1.5e-4 (-76.7 dB); nothing is left over DC that a speaker would show.

## Band-limited or naive waves

Rendered with naive waves (an ideal +-1 square, sawtooth and triangle, every harmonic folding back) instead of band-limited ones,
no single sound's peak moves by more than 2.65 dB (page stab), its LAF by more than 1.68 dB (page stab), its
RMS by more than 1.53 dB (page stab). The renderer is band-limited, as the browsers are.

## The loudest moments

By the game's own rules of what sounds together: the synth has no limit of voices and nothing cuts a sound short (every
call makes new nodes; nothing is stopped early), so everything asked for sums at the master. Each level's loudest sample in
its runs (the run's record played into the real synth, its noise seeded by the run's seed), what sounded there, the sum of
their peaks each alone (no phase can make the moment louder than that), and the moment again on noise seeds 1 to 8.
Over 1.0 (0 dB) is clipping.

| Level | Run | At s | Peak | dB | Sum of peaks | Noise seeds 1 to 8 | What sounded (its share of the sample) |
|---|---|---|---|---|---|---|---|
| akerselva | +-4, seed 206 | 78.49 | 0.1324 | -17.6 | 0.5709 | 0.1124 to 0.1281 | page arrive +0.0295, page arrive +0.0295, page arrive +0.0295, page arrive +0.0295, page leave +0.0149, page arrive -0.0005, and 18 more |
| akershus | +-2, seed 203 | 39.14 | 0.0870 | -21.2 | 0.1033 | 0.0752 to 0.0870 | page thud +0.0449, kit door +0.0421 |
| bjorvika | +-2, seed 207 | 90.49 | 0.0565 | -25.0 | 0.0713 | 0.0419 to 0.0685 | page splash +0.0419, page hurt +0.0146 |
| bygdoy | +-4, seed 206 | 56.71 | 0.0743 | -22.6 | 0.0973 | 0.0641 to 0.0725 | page arrive +0.0294, page arrive +0.0294, page leave +0.0154, page leave +0.0002 |
| ekeberg | +-2, seed 203 | 21.40 | 0.0588 | -24.6 | 0.0796 | 0.0553 to 0.0585 | page thud +0.0433, kit coin 0 +0.0155 |
| encore | +-4, seed 206 | 7.54 | 0.0782 | -22.1 | 0.1342 | 0.0645 to 0.0782 | kit cannon +0.0521, tune +0.0275, tune -0.0101, tune +0.0053, tune +0.0031, tune +0.0002 |
| gamlebyen | +-2, seed 203 | 103.48 | 0.0591 | -24.6 | 0.0867 | 0.0543 to 0.0593 | page thud +0.0447, kit fanfare +0.0143 |
| holmenkollen | +-2, seed 205 | 20.90 | 0.0607 | -24.3 | 0.0769 | 0.0452 to 0.0598 | kit cannon -0.0607, kit door -0.0000 |
| korketrekkeren | +-4, seed 209 | 45.89 | 0.0450 | -26.9 | 0.0836 | 0.0455 to 0.0607 | page lifeLost -0.0251, page hurt -0.0100, page pit -0.0098 |
| langkaia | +-4, seed 206 | 53.23 | 0.1490 | -16.5 | 0.4415 | 0.1285 to 0.1454 | page arrive +0.0294, page arrive +0.0294, page arrive +0.0294, page arrive +0.0294, page leave +0.0154, page leave +0.0154, and 12 more |
| nabolaget | +-2, seed 210 | 29.49 | 0.0676 | -23.4 | 0.0987 | 0.0602 to 0.0674 | page thud -0.0386, kit coin 1 -0.0240, kit flag -0.0051 |
| nordmarka | +-4, seed 202 | 82.56 | 0.0769 | -22.3 | 0.1357 | 0.0677 to 0.0803 | kit cannon +0.0515, page lifeLost +0.0144, page hurt +0.0142, kit jump -0.0032 |
| ostensjovannet | +-4, seed 205 | 20.20 | 0.0553 | -25.2 | 0.0707 | 0.0419 to 0.0685 | page splash +0.0417, page hurt +0.0136 |
| radhuset | +-2, seed 206 | 38.96 | 0.0699 | -23.1 | 0.0924 | 0.0649 to 0.0697 | page thud +0.0381, kit bell 3 +0.0318 |
| slottet | +-2, seed 210 | 26.46 | 0.0653 | -23.7 | 0.1074 | 0.0640 to 0.0657 | kit bell 2 -0.0320, page thud -0.0208, kit jump -0.0125 |
| stortinget | +-2, seed 209 | 24.26 | 0.0539 | -25.4 | 0.1053 | 0.0501 to 0.0561 | page thud +0.0322, page leave +0.0147, page arrive +0.0070 |
| vigelandsparken | +-4, seed 206 | 24.81 | 0.0598 | -24.5 | 0.0674 | 0.0482 to 0.0586 | page arrive +0.0296, page arrive +0.0296, kit step +0.0006 |

The encore's tune with the loudest effects over it: the effects' loudest moment in the encore's runs (kit jump, page hurt, kit cannon;
0.0680 alone) laid over the band (all four, the real music's whole loop, 0.0450 alone) at every step of the
loop: the highest sum is 0.1052 (-19.6 dB), in bar 8.

Nothing clips: the loudest moment of all is 0.1490 (-16.5 dB), 16.5 dB under clipping.
