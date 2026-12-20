# Order 107: after

Branch `voices` from origin/main dd6211f (order 106 merged). ADR 0089. Before: `before.md`. Scores proposed: `aspects.md`. Scratch:
`~/.cache/claude-scratch-larshansen/o107/` (origin/main's tree `main/` and build `main-dist/`, the chains in `bin/`, logs in `work/`,
the sound measures in `hear/before` and `hear/after`, the runs' records in `runs/`, WAVs in `wav/after/`, the sheets in
`wav/after-shots/`). Nobody has heard any of it: the Pi plays nothing; every sound number is `tools/hear.ts`'s.

**The kit (`packages/pixelkit`) is not touched.** The synth has no band-pass on a tone, but a vowel did not need one: his throat is the
harmonics of a low fundamental at the formants, as sines (`vowel`, `THROAT` in `render/feel.ts`). The front page's sounds are the kit's,
unchanged (`hear.ts --wav --front`'s md5s, below).

## 1. The bugs (#379): done

- **The finish card's best** read `progress.best[def.id]`, the classic body's key. Feel's card now passes `keptAs(id, body, help)` to
  `fillFinish` (`render/finish.ts`: `timeKey` written out there, as `debug.ts` does, so the first script hands feel's file nothing new;
  the body and help from the play feel was last given). The card's line for a 60 s snappy run that is not a new best, its best 50 s
  (`bin/cardline.ts`, each tree's own `render/finish.ts`):

  | Kept | origin/main | voices |
  |---|---|---|
  | classic 70 s, snappy 50 s | 1:00.0 · Your best is 1:10.0. | 1:00.0 · Your best is 0:50.0. |
  | snappy 50 s alone | 1:00.0 · Your best is 1:00.0. (his own time) | 1:00.0 · Your best is 0:50.0. |

- **The map's encore stop** asked `progress.best.encore`: now `encoreSeen(progress)` (`levels/kartArt.ts`), any key of the encore, so the
  stage turns plain for the snappy body, with help or without.
- **Every other reader by a bare id:** `debug.ts`'s pretended card (`progress.best[id]`). Left: its pretended times are the same under
  every key (`""`, `snappy:`, `help:`, `help:snappy:`), so it reads right. No other reader (the map's boards read `bestOf`, by key).
- **Help's Game over line** where he reached no flag or bench: "You go on from the level's start ..." (`OVER_WORDS.start`, both
  languages); with a flag or bench, as before.
- **Without feel's file**, a help-on Game over's line is the map's file's (`KART_WORDS.overHelp`: "You go on from the last flag or bench
  you reached, or else the level's start ..."); the first script's own (`t.overLine`, "The level starts over") stays for help off. If a
  level was opened by address with neither file (no map seen), the first script's line still shows: the rarest case, left.
- **Tests** (`game/card.test.ts`, "the best as it is kept, and help's lines (order 107, #379)"): `keptAs` against `timeKey` for both
  bodies and help; the card's line for every body and help (origin/main's code gives 1:10.0 where 0:50.0 is wanted, as above);
  `encoreSeen` for every body and help, and not for another level; help's line at the start and at a flag; the first script's line
  without feel's file. Before the fix the file fails (the functions are not there, and the readings are the old ones).
- **Pictures not taken:** `?debug&card` pretends a new best, and `?debug&seen` pretends the encore's time under every key, so no address
  shows either bug or its mend; the table above and the tests are the before and after. A `?debug` option for it would be the lead's call.

## 2. His voice: done

His throat: the harmonics of a low fundamental near 500 and 1,000 Hz, two a formant, as sines sliding with the fundamental (`vowel`);
the fundamental not played. Each sound in takes, played in turn (`TAKES`), each varied by the synth (`VARIED`). The classic body has the
same (nothing depends on the body; the test runs both).

| Sound | Takes | Made of | When | Rank |
|---|---|---|---|---|
| effort | 3 (125, 117, 132 Hz; 0.08 to 0.14 s) | a puff of noise from 2.6 kHz down, then "hø" rising 5 % | a dash, or a jump still held and rising 10 steps after it left the ground; at most once in 300 steps | world |
| grunt | 3 (140, 131, 148 Hz falling to 0.8; 0.12 to 0.17 s) | a catch of noise from 1.8 kHz, "uh" falling | a hurt that costs no life, with `hurt` | world |
| oof | 3 (100, 95, 106 Hz falling to 0.85; 0.14 to 0.2 s) | a lower "hm" and a breath out | landing from more than five tiles, with `thud` | world |
| sigh | 2 (118, 110 Hz falling to 0.73; 0.6, 0.7 s) | a long breath out from 1.5 kHz and a falling vowel, 0.12 s in | every life lost, under `lifeLost`'s notes | world |

## 3. Talk blips: partly

Made for all six speakers; sounding in play for Loki alone. A level names its lines said in someone's own voice (`LevelDef.spoken`); the
encore names Loki's five (wake, the three pieces, his leaving). `react` starts a line's blips when its event comes: one for nine letters,
three to five, every six or eight steps, the take by the line's letter there (a vowel or not). They stop when said or when another line
comes; a pause stops them with the steps.

- **Not in play, and why:** every boss line in Nordmarka, Nabolaget and Gamlebyen is the narrator's ("The boulder stands up. It is a
  troll.", "The plough parks.") and has none, as the order says the narrator has none; the hero has no line of his own (his bubbles at
  the feather and the shield tell him what he has: narration); the raven speaks in the mound, drawn by `packages/maze` (hands off).
  Loki's shouts are not given blips: they come in time with his band's tune.
- **"A press that shows the whole line"**: no line here appears letter by letter (the words come whole, as before); there is no such
  press, and making one would change what the page draws.

## 4. The interface: done

`interfaceSounds` in feel's file (installed once a page, from `createFeel`):

| Control | Answers | Why |
|---|---|---|
| A card's buttons (on, again, help, map, sound, walk) | press | a button |
| The map's Feel, Walk, Help | press | buttons |
| The pause button, P or Esc, the gamepad's pause | press, coming and going | the card's `paused` showing or going |
| The sound switch (bar, M, the pause card's) | press when it turns sound on; none turning it off | muted first |
| Keys or the gamepad moving between a card's buttons | move (a lighter tick) | `focusin` from one button to another, the last input not a pointer |
| The maze's bar (back, level) | press | buttons |
| The touch pad | none | not buttons; the jump and the dash it makes sound already |
| The listening page's buttons | none | `data-quiet`: nothing over what is listened to |

## 5. Heard by Lars: done

- **`?listen`** (`?debug&told&listen#kart`): eleven items at the end of its list, both languages: his effort, grunt, a great height's
  grunt (each take a second apart), the sigh with the lost life's notes, Loki's blips on a line as long as his first, the hero's, the
  raven's, the troll's, the plough's and the serpent's (each saying it has no line in play yet), and the buttons (a press, two moves, a
  press). Over and over until stopped.
- **`hear.ts --wav`'s tour**: every take, named `page-<name>.wav`, where he meets it (the buttons first, the efforts after the jump, the
  grunts after the hurt, the oofs after the thud, the sighs after the lost life, Loki's before his stings, the rest last). A sixth family,
  "voices", with its own sheet (`--shots`: `sounds-voices.png`) and middle.
- **Three to hear first** (`for-lars.md`, "Voices (107)"): `page-effort1.wav`, `page-blipLoki1.wav`, `page-press.wav`.

## The voices, measured (`hear.ts --table`)

LAF (dB(A), its loudest, the scale of the table) and its energy under 250 Hz / 250 to 2,000 / over 2,000, per cent. The hurt's own
sound is -24.3, the lost life's -26.7, the "he does" family's middle -24.8; the new family "voices" has its middle at -35.3, and none of
them is more than 12 dB from it.

| Sound | Length s | LAF | Energy % |
|---|---|---|---|
| effort1, 2, 3 | 0.138, 0.170, 0.115 | -30.6, -29.8, -32.0 | 0 / 97 / 2, 0 / 98 / 1, 0 / 96 / 3 |
| grunt1, 2, 3 | 0.160, 0.190, 0.140 | -29.9, -29.9, -31.0 | 0 / 100 / 0 |
| oof1, 2, 3 | 0.190, 0.220, 0.160 | -30.1, -29.9, -30.5 | 0 / 100 / 0 |
| sigh1, 2 | 0.540, 0.650 | -31.3, -31.3 | 0 / 99 / 0, 0 / 100 / 0 |
| blipHero1, 2 | 0.075, 0.070 | -37.0, -37.2 | 0 / 100 / 0 |
| blipRaven1, 2 | 0.042 | -38.3, -38.8 | 0 / 56 / 44, 0 / 62 / 38 |
| blipLoki1, 2 | 0.080 | -35.3, -34.7 | 0 / 89 / 11, 0 / 87 / 13 |
| blipTroll1, 2 | 0.087, 0.089 | -40.2, -38.6 | 13 / 78 / 8, 4 / 88 / 9 |
| blipPlough1, 2 | 0.080 | -39.9, -40.1 | 3 / 88 / 9, 1 / 90 / 9 |
| blipSerpent1, 2 | 0.065 | -36.0, -36.3 | 1 / 47 / 52, 1 / 56 / 43 |
| press | 0.050 | -37.9 | 0 / 84 / 15 |
| move | 0.042 | -41.4 | 0 / 10 / 90 |

## The mix (`hear.ts`, on the branch's tree, 01:40 to 02:56; the same runs' seeds and play as before)

**`--check` passes**: every worst case under -1 dBFS, the loudest -1.1 dB (the encore's tune with its loudest effects over it, over the
lake), as before.

**A minute of play**, before and after (the classic body's sloppy runs, as order 93 measured; `bin/mix.py`): as a phone plays it every
level is where it was to 0.1 LU (Nordmarka -17.3 to -17.2), all within order 93's -16.8 to -18.0. The true peak rises by up to 0.4 dB
where the new voices sound over the music (Bjørvika -2.0 to -1.6, Akerselva and Østensjøvannet to -1.2) and stays under -1; the
limiter's 1 dB or more moves by at most 0.1 % of a minute.

| Level | phone LUFS before | after | true peak before | after | limiter 1 dB+ % before | after |
|---|---|---|---|---|---|---|
| langkaia | -17.1 | -17.1 | -1.7 | -1.6 | 0.63 | 0.63 |
| akershus | -17.3 | -17.3 | -1.9 | -1.6 | 1.03 | 1.12 |
| radhuset | -16.8 | -16.8 | -1.4 | -1.4 | 1.09 | 1.11 |
| slottet | -17.2 | -17.2 | -1.7 | -1.7 | 0.56 | 0.56 |
| holmenkollen | -16.8 | -16.8 | -1.8 | -1.7 | 0.79 | 0.81 |
| akerselva | -16.8 | -16.8 | -1.5 | -1.2 | 0.79 | 0.78 |
| nordmarka | -17.3 | -17.2 | -1.5 | -1.4 | 0.74 | 0.77 |
| stortinget | -17.4 | -17.4 | -1.9 | -1.7 | 0.65 | 0.66 |
| ekeberg | -17.4 | -17.4 | -1.9 | -1.7 | 0.70 | 0.71 |
| nabolaget | -17.5 | -17.5 | -1.8 | -1.6 | 0.75 | 0.79 |
| bygdoy | -17.2 | -17.2 | -1.7 | -1.6 | 0.58 | 0.58 |
| vigelandsparken | -17.7 | -17.7 | -1.7 | -1.5 | 0.62 | 0.70 |
| korketrekkeren | -17.6 | -17.6 | -1.8 | -1.8 | 0.69 | 0.69 |
| ostensjovannet | -17.5 | -17.5 | -1.5 | -1.2 | 0.81 | 0.82 |
| bjorvika | -17.2 | -17.2 | -2.0 | -1.6 | 0.31 | 0.31 |
| gamlebyen | -17.8 | -17.8 | -1.5 | -1.5 | 0.46 | 0.48 |
| encore | -18.0 | -18.0 | -1.7 | -1.6 | 2.55 | 2.59 |
| kart | -16.8 | -16.8 | -6.7 | -6.7 | 0.00 | 0.00 |
| nordmarka (fight) | -17.1 | -17.1 | -1.2 | -1.2 | 1.45 | 1.55 |
| nabolaget (fight) | -17.1 | -17.1 | -1.5 | -1.5 | 0.78 | 0.79 |
| gamlebyen (fight) | -16.8 | -16.8 | -1.8 | -1.6 | 0.36 | 0.36 |

**The margins** (`--margins`): all 28 the same as before to 0.1 LU (the coin over every level's music, the bosses' growl, rev and
rear over their fights, the swan's hiss, the stomp): the new voices are not in the margins' scenes, and nothing they share changed.

**The front page's sounds** (`hear.ts --wav --front`, md5 by file): 80 of 81 the same as origin/main's; `tour.wav` differs because the
tour now has the new voices in it. Every kit sound is byte for byte as before.

**How often each new voice sounds a minute of play**, per level, from the sloppy runs' records (seeds 201 to 210 at ±2 and ±4, each
run whole): the classic body / the snappy body on its own routes (`FEEL=snappy ROUTES=snappy`, 340 records), and every sound a minute
after (before). The interface sounds in no run (the runs press no button).

| Level | effort | grunt | oof | sigh | Loki's blips | all sounds a minute (before) |
|---|---|---|---|---|---|---|
| akerselva | 9.5 / 9.8 | 1.0 / 0.9 | 2.7 / 2.9 | 0.1 / 0.1 | 0.0 / 0.0 | 252 / 266 (239) |
| akershus | 9.4 / 9.9 | 0.3 / 1.1 | 4.5 / 6.5 | 0.0 / 0.0 | 0.0 / 0.0 | 278 / 306 (264) |
| bjorvika | 6.7 / 7.8 | 0.6 / 0.8 | 0.0 / 0.0 | 0.1 / 0.0 | 0.0 / 0.0 | 207 / 222 (200) |
| bygdoy | 7.2 / 7.6 | 0.2 / 0.5 | 1.0 / 1.3 | 0.0 / 0.0 | 0.0 / 0.0 | 225 / 239 (217) |
| ekeberg | 8.5 / 8.6 | 1.2 / 1.4 | 0.7 / 1.6 | 0.1 / 0.2 | 0.0 / 0.0 | 243 / 264 (233) |
| encore | 6.2 / 6.4 | 0.4 / 1.1 | 2.9 / 2.9 | 0.0 / 0.0 | 44.8 / 47.2 | 673 / 746 (619) |
| gamlebyen | 7.5 / 7.9 | 0.3 / 0.3 | 0.6 / 0.7 | 0.0 / 0.0 | 0.0 / 0.0 | 204 / 212 (195) |
| holmenkollen | 8.5 / 7.9 | 0.2 / 0.5 | 4.0 / 4.1 | 0.0 / 0.0 | 0.0 / 0.0 | 245 / 256 (232) |
| korketrekkeren | 2.8 / 3.8 | 0.2 / 0.1 | 0.2 / 0.2 | 0.1 / 0.0 | 0.0 / 0.0 | 134 / 138 (131) |
| langkaia | 9.3 / 9.4 | 0.3 / 0.8 | 0.9 / 1.0 | 0.0 / 0.2 | 0.0 / 0.0 | 273 / 307 (262) |
| nabolaget | 6.4 / 6.7 | 0.4 / 0.6 | 2.3 / 2.7 | 0.0 / 0.2 | 0.0 / 0.0 | 186 / 216 (177) |
| nordmarka | 7.4 / 7.4 | 0.8 / 1.6 | 0.7 / 0.4 | 0.1 / 0.4 | 0.0 / 0.0 | 204 / 212 (195) |
| ostensjovannet | 9.3 / 10.4 | 0.4 / 0.4 | 0.0 / 0.1 | 0.0 / 0.1 | 0.0 / 0.0 | 309 / 345 (299) |
| radhuset | 8.5 / 8.9 | 0.4 / 0.8 | 1.5 / 1.1 | 0.0 / 0.0 | 0.0 / 0.0 | 257 / 272 (247) |
| slottet | 8.5 / 8.8 | 0.1 / 0.7 | 0.8 / 1.4 | 0.0 / 0.0 | 0.0 / 0.0 | 216 / 228 (207) |
| stortinget | 8.9 / 9.3 | 0.8 / 0.3 | 0.7 / 1.8 | 0.0 / 0.0 | 0.0 / 0.0 | 257 / 267 (246) |
| vigelandsparken | 7.5 / 8.0 | 1.3 / 1.2 | 0.3 / 0.6 | 0.3 / 0.1 | 0.0 / 0.0 | 339 / 445 (329) |

The effort comes 3 to 10 times a minute (at most 12: once in five seconds); the oof up to 6.5 in Akershus (its drops), under 1 in most;
the grunt and the sigh under 2. Loki's blips come in bursts of three to five over half a second, five lines an encore: 45 to 47 a minute
of the encore's short runs (each about 25 s). A minute of the classic body's play asks for 3 to 14 more sounds than before (the encore 54 more).

## The measures

Order 107's chain (`bin/measures107.sh`, after `bin/hear.sh`), on the branch's final code (bc43de6; later commits are docs), one heavy
job at a time from 01:40. Logs in `~/.cache/claude-scratch-larshansen/o107/work/`.

- **tsc**: 0 lines in each app and package (viking, landing, iron-maze, qr, portfolio, pixelkit, maze); the root's own check 144 lines,
  as origin/main's 144 (`work/tsc.txt`).
- **Build**: the root build exit 0. **The first script 58,492 bytes gzipped** by the root build (origin/main's 58,491), 58,498 by the
  viking app's own build; both under 58,500. What moved: the card's sound (`sfx.play("clear")`) into feel's card; what came: the
  help-on Game over line's fallback (`(helped && kartWords?.overHelp) ||`).
- **Tests**: the viking suite 1,020 pass, 0 fail (origin/main 1,006), and 1,020 pass with `REACH=classic`; the classic body's proofs
  32 pass, 0 fail; landing 18, qr 23, maze 269, pixelkit 226 (and 226 with `REACH=classic`), all passing. After each item's commit: 1,011
  after item 1, 1,020 after items 2 to 5, 0 fail each.
- **Suite time**, the same hour: origin/main 335.5 s, the branch 337.0 s (+1.5 s), with `REACH=classic` 344.3 s.
- **Order 51's walk**: 380 pictures from origin/main's build and the branch's, 380 byte-identical, 0 differ.
- **The mirrored walk**: 33 pass, 1 fail (Korketrekkeren, order 102's known hole), as order 106.
- **The front page**: 28 of 28 byte-identical; `apps/landing` untouched; its sounds as above.
- **links.ts**: 249 of 249 addresses came up as named, in one run (2,196 s), the voices' two among them.
- **The listening page, pictured** (`~/.cache/claude-scratch-larshansen/o107/shots/listen/index_debug_told_listen_kart_900x3000.png`, and
  upright at 390 x 844 in `shots/listen-phone/`): the eleven new items at the end of its list, after the music. The chain's own step
  for it named the wrong path for `tools/shots.ts` (the repository's root, not the app's); taken by hand after, against the same build.
- **WAVs** of every new voice: `~/.cache/claude-scratch-larshansen/o107/wav/after/page-<name>.wav` (107 files with the tour); the
  sheets: `wav/after-shots/sounds-voices.png` (the new family's waveforms and spectrograms) beside the other families'.
- **The run files**: all 51 (the classic body's seventeen, the snappy body's, the snappy body's on its own routes; help off) byte for
  byte order 106's (`o106/sloppy`); the maze's runs the same (the diff is the ghosts file's path alone) and its ghosts byte-identical
  (07b7a1800948). Help-on runs: not taken (the order dropped them).
- **Not finished:** nothing of the chain. Not done at all: pictures of the card and the map's encore stop before and after (item 1:
  no `?debug` address shows either bug, above).
- **Timing note:** the suites after items 1 and 5 (426 s and 433 s) ran beside the before chain's sound measures, a single process of
  about 600 MB; the timed suites above ran alone.

## For Lars (only a person can judge)

- Is his voice his: a calm Nordic grunt and breath, or a cartoon? The effort comes 3 to 10 times a minute: too often, too seldom?
- Do Loki's blips fit him, and do they tire by his fifth line? Should his shouts have them too?
- The clicks on a phone: too much, too little? Should the tick between a card's buttons be there at all?
- The sigh under the lost life's notes: heard, or lost under them (it is 4.6 dB under them by its loudest)?

## Undo, a line each

- #379's card: `keptAs(...)` out of feel's `card` (back to `fillFinish(..., toMap)`), and `key = def.id` out of `fillFinish`.
- #379's map: `encoreSeen(progress)` back to `progress.best.encore !== undefined` in `kartArt`.
- Help's start line: `p.save ? w.help : w.start` back to `w.help` in `overSaid`; `start` out of `OVER_WORDS`.
- Without feel's file: `(helped && kartWords?.overHelp) ||` out of `showOver`; `overHelp` out of `KART_WORDS`.
- The card's sound: `host.sfx.play?.("clear")` out of feel's card and `sfx.play("clear")` back into `showCard`.
- His voice: the four `take(...)` lines out of `react` (effort, oof, grunt, sigh).
- The blips: `spoken` out of `levels/encore.ts` (and of `LevelDef`), the blip block out of `react`.
- The interface: `interfaceSounds(host.sfx)` out of `createFeel`.
- The voices themselves: their lists out of `VOICES`, `TAKES`, `HIS_VOICE`, `UNDER`, `SOUND_OF`; their rows and tour entries out of
  `tools/hear.ts` (and the "voices" family); `VOICE_ITEMS` and `data-quiet` out of `src/listen.ts`.

## Departures, doubts, found and not fixed

- Talk blips sound for Loki alone in play: the bosses' lines are all the narrator's, the hero has none of his own, the raven is
  `packages/maze`'s (hands off). Their blips are made and on `?listen` (`render/feel.ts`, `TAKES`; `levels/types.ts`, `spoken`).
- "A press that shows the whole line" does not exist here: the words come whole (`main.ts`'s draw); the blips end on their own.
- Loki's shouts have no blips (his tune is his voice there): a choice, `levels/encore.ts`'s `spoken.keys`.
- The effort is thinned by time (once in five seconds), not by the jump's height: a held jump of ten steps is "high" (`EFFORT`).
- The first script has 2 bytes of room by the app's build (58,498), 8 by the root build (58,492): the next order must find its own.
- Without feel's file and without the map's file (a level opened by address), a help-on Game over still says the level starts over
  (`main.ts`, `showOver`): the rarest case, left.
- `debug.ts`'s pretended card reads the best by a bare id (right, as its pretended times are alike under every key); no `?debug` option
  pictures #379's two bugs.
- Found, not fixed: the sigh's breath (0.6 and 0.7 s) is longer than the synth's half second of noise; on the page the bus's long noise
  carries it, in `hear.ts` it ends at 0.5 s, 34 to 40 dB down (no click). Shorten it to 0.48 s if a listener hears it end.
- Found, not fixed: `tools/hear.ts --table` fails on a tree that is not a git checkout (it asks `git log` for the last commit); the
  before table was not written for that, and the before count is the after table's less the new.
- The before chain ran beside my builds and two suites (one process of the sound measures at a time); its numbers are arithmetic and
  do not depend on load.
