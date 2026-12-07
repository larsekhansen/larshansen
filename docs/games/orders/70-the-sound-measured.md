# Order 70: the sound, measured

Written 7 December 2026, after order 69. Lars has still not played: no route, box, speed,
timing, hearts, enemy placement or word changes. Every hand-back since order 21 ends "no
sound heard": headless Firefox on the Pi plays none, and nobody has listened. The sounds
are synthesised (`packages/pixelkit/src/sfx.ts`: a few oscillator and noise voices with
ramps; the encore's tune in `apps/viking/src/game/tune.ts`), so what they will do in a
speaker can be worked out by arithmetic without one. This order renders every sound to
numbers, measures it, makes files Lars can listen to, and mends only what is plainly a
fault by measure. It does not judge whether a sound is good: that stays his. Do it
well and stop.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, history, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 68, orders 51 to 53, 58, 67 and 68 and their `apps/viking/tools/review/oNN/before.md` and `after.md` (the method and the last marks), orders 54 to 56 and ADR 0051 above all (what answers him, the resting rule, order 65's signs, flags and cannons), orders 41, 42 and 50 (the cards and the safe area), order 29 and ADR 0052 (the encore), orders 44 to 46 and their `apps/viking/tools/review/o45/` and `o46/` (the upright view; ADR 0043 the camera), the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and order 34, ADR 0055 and `apps/viking/tools/review/o34/after.md` (the encore's tune), orders 23 to 25 and 29 where they added sounds, `packages/pixelkit/src/sfx.ts`, `apps/viking/src/game/tune.ts` and `tune.test.ts`, `render/feel.ts` (where sounds are asked for), the maze's `nomusic.test.ts`, and `resources.md`'s "Hearing the encore's tune", orders 36 and 37 and ADR 0056 (the maze), the orders and ADRs of the map and of the cards (find them in start-here's table).
- `git fetch origin`; `git checkout --no-track -b sound-measured origin/main`. First
  commit: this order, as `docs/games/orders/70-the-sound-measured.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o70/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003 and 0055 stand. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical with
  `origin/main`; the maze's runs and ghost replay identical. Front page 28 of 28 (so
  nothing the front page shares from the kit may change its pictures). First script under
  60 kB (56,043 bytes now) and no larger than now by more than 200 bytes.
- If a change does not read better than what it replaces, in place at phone size, keep the
  old and say so.

## 1. A renderer that needs no browser

A tool, `apps/viking/tools/hear.ts` (not shipped: nothing of it in any page's bundle),
that renders what the page's sound code asks of Web Audio into samples at 44,100 Hz by
its own arithmetic: an oscillator of each type the code uses (sine, square, sawtooth,
triangle as Web Audio defines them, band-limited or not: say which and why it does not
matter for the measures), its frequency's exponential ramp, its vibrato where a voice has
one, the gain's ramps exactly as `sfx.ts` schedules them (`setValueAtTime`,
`exponentialRampToValueAtTime`, their floor of 0.0001), the noise buffer through its
filter (the filter's type, its frequency's ramp and its Q as the code sets them; a
biquad by the Web Audio specification's formulas), the master gain, and anything else
the code puts in the chain (read `sfx.ts` and every caller; if there is a compressor or
a limiter, model it or say that it is not modelled and what that does to the numbers).

It must drive the REAL code, not a copy of its tables: give `createSfx` and the tune a
pretended `AudioContext` that records every node, connection and scheduled value, then
render from that record. So a later change to a sound changes what the tool renders.
Where the code reads a clock, the pretended one is stepped by the tool.

Prove the renderer on what can be known exactly: a sine of one frequency and gain has
its peak and its RMS; an exponential ramp has its value at half time; two voices at
once add; the noise is seeded if the code seeds it, and if it does not, measure over
several seeds and give the spread. These are tests (`tools/hear.test.ts` or beside it,
in the viking suite only if they add under 2 s; otherwise the tool's own run).

## 2. Every sound, measured

For each name in `SfxName`, each sound the viking page or the maze makes outside it
(find every caller), the four stings and the encore's tune in each of its states (all
layers, a layer fewer after each hit, the plain notes after the third; the audition's
parts): into `apps/viking/tools/review/o70/sounds.md`, a row a sound:

- where it is asked for (file and what he does to cause it) and how often it can repeat;
- its length, its peak, its RMS and a loudness figure that weighs frequency the way
  an ear does (A-weighted RMS, or the K-weighting of BS.1770 if you can do it rightly;
  say which);
- its lowest and highest pitch and where most of its energy is (three bands: under 250
  Hz, 250 to 2,000, over 2,000): a phone's speaker gives almost nothing under 250 Hz, so
  a sound that lives there will not be heard on a phone: name each such;
- a step at its start or end (the first and the last sample's size, a jump between
  voices): a click;
- whether anything is left of it over DC (its mean).

Then the worst cases, by the game's own rules of what can sound together (read the
code: is there a limit of voices, does a new sound cut an old one?): the loudest moment
of each level's ordinary play taken from a sloppy run's record of what sounded when (the
harness can log the calls; play is not changed), and the encore's tune with the
loudest effects over it. For each: the summed peak after the master gain. Over 1.0 is
clipping in a speaker: name every moment that clips and by how much.

Pictures, which the planner will look at: for each sound a waveform and a spectrogram
(a PNG the tool writes with the game's own canvas code or plain bytes; no new
dependency), on one sheet a family of sounds, under
`~/.cache/claude-scratch-larshansen/o70/shots/`.

## 3. Files he can listen to

`bun tools/hear.ts --wav <dir>` writes each sound and each state of the tune as a 16-bit
mono WAV, and one `tour.wav`: every sound in the order he would meet them, a second of
quiet between, the tune last. They are NOT committed (the repository has no binary
sound); they go under `~/.cache/claude-scratch-larshansen/o70/wav/`. In `resources.md`
and `from-a-phone.md`: the one command that makes them, how to play one on the Pi if it
has a player installed (look; install nothing), and how to copy the folder to a phone
over ssh. In `for-lars.md`, in place of its "no sound heard" lines: one line that says
the sounds are measured, where the table is and how to hear the tour; at most two lines
more than it has now.

## 4. Mend only what is a fault by measure

Not taste. These and no others, each shown as numbers before and after and as a pair of
waveforms:

- clipping in a worst case of item 2: lower what is summed in the viking page's own
  code (the tune's level, or the page's master if it sets one), by the least that brings
  the worst case under 0.9; say what it does to every other sound's level;
- a click by a step at a sound's start or end that the viking page's own code causes;
- a sound more than 12 dB quieter or louder by the weighted figure than the middle of
  its family (the things he does; the things done to him; the things of the world; the
  stings): NOT mended, listed for Lars with the number.

`packages/pixelkit/src/sfx.ts` is shared with the front page and the maze. Do not
change it unless a fault is in it and the mend changes no sound's samples but the
faulty one's; say what the front page and the maze's page play before and after (their
pictures are untouched either way; the front page's 28 hold). If in doubt, do not mend:
write it down for Lars with the number.

A test that holds what was found: no worst case over 1.0 (with the limit you measured
it at), as the tool computes it; shown to fail on a planted fault. Only if it adds
under 3 s to the viking suite; otherwise it is the tool's own check, named in the
playbook's list of what a reviewer runs.

## 5. What remains

`apps/viking/tools/review/o70/after.md`: what was measured, what was mended, what is
listed for Lars with its number, and what arithmetic cannot say (whether it sounds
good; a phone's own speaker and its limiter; a browser's own differences).

Not this order: any picture; anything marked "Lars" in the roadmap's "Next" (the tune's
notes, its look and shouts are his: no note, rhythm or instrument is changed); enemies'
places; the bar; words in the game; the plans of 28 November.

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next" (take out each line this order closes); history.md is the planner's on merge;
lessons; resources); an ADR's amendment where a decision changed (ADR 0051 if a set
piece's rule did); `apps/viking/tools/review/o70/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o70/figures/`; say which sheets
changed and which are new.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean; the first script's bytes; the viking
  suite's time against `origin/main` the same hour (add no more than 5 s).
- Front page 28 of 28; run files and the maze's runs as said above; pictures of every
  level differ from `origin/main` only where a redrawn thing stands, each named.

## If you cannot do all of it

Order: item 1; item 2 for every sound; item 3; item 5; item 4. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Pictures in `~/.cache/claude-scratch-larshansen/o70/`: the sound files in `wav/`, the pictures in `shots/`.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
