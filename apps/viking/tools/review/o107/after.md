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

## The measures

MEASURES_PENDING
