# Order 116: the mix in the player's hand, after

Built 21 December 2026 on the branch `mix` from origin/main `97deaf5`. ADR 0097. Item 0's table: `before.md`. Nobody has heard any of
it: every sound number is a render of the real code (`tools/hear.ts`, its pretended Web Audio), as orders 78, 80 and 93 did.
Scratch files: `~/.cache/claude-scratch-larshansen/o116/` (below, `o116/`).

| Item | State |
|---|---|
| 0. What is still missing | Done: `before.md`. #219's cap mended by order 93; the rest held. |
| 1. Two volumes (#219, G73) | Done. |
| 2. A fade from where it is (#222) | Done. |
| 3. A body for a phone's speaker (#210) | Done: all three at the target. |
| 4. Each in its family (#211) | Done: all four within 12 dB. |
| 5. Panning (A3.4) | Not done: the order's last and optional item; the room went to 0 to 4. |

## Why the kit changed (`packages/pixelkit/src/sfx.ts`)

Each change is an option only the viking page asks for (as `music`, `duck` and `coin` are), and the front page and the maze pass none:
- **`volumes` and `volume`**: the effects' volume must be a gain between every effect and the master, which only the synth makes; the
  music's is the bus's own gain, which only the synth holds (the switch and a pause already move it).
- **The fader** (#222) is the kit's: the bus's and each layer's gain. Only a synth with `music` has one (the viking page's).
- **`named`**: the door, the gate, the step and his helmet's landing are the kit's named sounds, played by `main.ts` (the first script)
  by name; a page's own version of them without touching the first script needs the kit to play them as the page asks.
Without these options the kit is as it was: a test holds it (`sfx.test.ts`, "none unasked"), and the front page's sounds are the same
(below).

## 1. Two volumes

**Music** and **Effects** (Norsk **Musikk**, **Effekter**) after Sound on the settings card, each a plate with its name and value in
the game's letters and ten cells lit to the step. 0 to 10, 10 the default (the game as it was), kept under `viking.musicVolume` and
`viking.effectsVolume` only when not 10; starting over keeps them (`game/settings.test.ts`). A step's gain is the square of its share
(5 is 12 dB down). The music's volume is the bus's (the score, the beds, the places); the effects' is every other sound's, his voice,
the talk blips and the buttons' clicks included. A quieter effect ducks and carves the music less; at 0 none is played.

**How the volumes read with the three choices** (ADR 0097, point 2): the choice says which parts play, a volume how loud. Each row shows
what is heard: the switch off, both rows "off" and still; effects only, the music's row "off" (at 0). The music moved to 0 is "effects
only" (the pause card's button says so; its level is kept as 10); moved up from off it is "all" at that step. The pause card's "all"
brings the music back at its level. The effects at 0 read "off" and leave the choice. Held by `game/settings.test.ts` ("the three
choices and the volumes agree").

**Every hand.** Keys: up and down between rows, left and right a step, Home and End. A pad: the cross's or the stick's left and right
step a focused volume, up and down move (`alive/padpause.test.ts`). A screen reader: the browser's own slider, named "Music" or
"Effects", its value "7 of 10" or "off" (the words on the plate are hidden from it). Touch and the mouse: a tap or a drag across the
plate; a drag that starts up or down is the card's scroll.

**Heard as it changes**: a 50 ms ramp from where the gain is, no click (`sfx.test.ts`). On the line map the music goes on under the card:
a change is heard at once. Under the pause card the game is held and the context suspended: a change is heard as the game goes on, the
music coming up at its new level. No sample is played under the pause: it would mean running the held context, whose clock the score's
notes are scheduled on.

**The card with eight rows.** On a short screen on its side (500 px tall or less) the card is one grid: the rows and Back three across,
Back the last cell, the access line under them. Upright the rows scroll under Back, which stays at the card's foot. Back is in view at
every size taken. (At 360 x 640 upright Back was below the screen's foot before this order, with six rows.)

Pictures (`o116/shots/`): before, `before-<size>-<lang>/pause-settings.png` and `map-settings.png`; after, `after-<size>-<lang>/` the
same, and `pad-music.png` (a pad's focus on Music) and `pad-effects-side.png` (on Effects, at 6 and 3), for `iphone`, `iphone-side`,
`667x375` and `360x640` (each at a ratio of 2) and `desk` (1280 x 800), `en` and `nb`.

**The voice cap** (#219's other half): mended by order 93 (`before.md`: at most 24 at once).

## 2. A fade from where it is

A move asked while another is under way starts at once from where the gain is (cancelled from now, set there, ramped on), as the duck
does. Measured on the kit's code in hear's pretended Web Audio (`o116/bin/fadelag.ts`): a layer coming up from nothing at a level's
start, a card asked 0.05 s after.

| | Heads for the card's level | At it for good |
|---|---|---|
| Before (a layer, at 0.167 on its way up) | 0.25 s late: it first goes on up to 1 (12 dB over the card's level) | 0.550 s after it was asked |
| After (a layer) | at once, straight from 0.167 to 0.25, never over it | 0.300 s after |
| Before (the bus, held again 0.05 s after a pause was let go) | 0.250 s late (up to 1 first) | silent 0.550 s after |
| After (the bus) | at once (0.000 s) | silent 0.300 s after |

The fader serves only the bus and its layers; only the viking page has a bus (`before.md`).

## 3. Every sound on a phone's speaker

The target, from the kit's other low sounds after order 78's click: the cannon's share of energy over 250 Hz, 28.8 % (the stone 10.9,
the curse 63.8; the cannon is their median and the kit's loudest low sound). Each of the three gets its own boom's fourth and sixth
harmonics, sliding with it and quieter than it, so the ear hears the boom where a phone's speaker cannot play it (as his voice, ADR
0089). Seed 1, the page's synth, `o116/bin/fam.ts`:

| Sound | Over 250 Hz, before → after | LAF, before → after | As a phone's speaker plays it (LAF over 250 Hz) | From its family's middle |
|---|---|---|---|---|
| The door (kit; through a door, into a cannon) | 3.3 → 30.1 % | -33.3 → -26.6 | -36.7 → -27.4 | -8.5 → -1.8 |
| The gate (kit; the troll or a boss waking) | 6.4 → 29.9 % | -34.3 → -29.6 | -36.5 → -30.7 | -7.5 → -2.8 |
| The thud (page; a fall over three tiles) | 5.0 → 30.0 % | -32.4 → -28.2 | -34.7 → -29.1 | -7.6 → -3.4 |

Each is louder and nearer the middle of its family, not over it. The front page's door is the kit's own: its WAV is the same (below).
Spectra (waveform and spectrogram, a sheet a family, `hear.ts --shots`): `o116/spectra/main/` and `o116/spectra/branch/` ("he does"
holds the door and the thud, "world" the gate).

## 4. Each sound in its family

| Sound | LAF before → after | From the middle (before → after) | As a phone's speaker plays it, from its middle |
|---|---|---|---|
| The step (kit), 6 dB louder | -42.0 → -36.3 | -17.2 → -11.5 (he does, -24.8) | -17.3 → -11.6 |
| His helmet's landing (kit), 2.5 dB | -38.8 → -36.4 | -14.0 → -11.6 | -14.2 → -11.8 |
| A landing from a fall (page), 2.5 dB | -38.8 → -36.4 | -14.0 → -11.6 | -14.2 → -11.8 |
| A ledge's rattle (page), 7.7 dB | -45.6 → -38.3 | -18.7 → -11.5 (world, -26.8) | -18.6 → -11.3 |

The middles did not move. Why not quieter: the step is heard three times a second, and at 11.5 dB under the middle it is still 9 dB
under the jump, a texture under what he does once; at 17 under, on a phone's speaker over the music, it was not there at all. The
rattle is a ledge's warning, which a player should hear. Held by `tools/hear.test.ts` ("within 12 dB").
`?debug&mix=115` plays all seven as they were.

## Measures

Run by `o116/bin/measures116.sh` (its log `o116/work/measures.log`), at `7d6d4d6`, one job at a time. Every measure finished.

| Measure | Result |
|---|---|
| tsc | Inside each app and package, and from the root with `-p` for each (as `review.sh`): clean. |
| Build | The root build exits 0; the first script 58,461 bytes gzipped, as on origin/main (58,461; the limit 58,500). |
| `bun test`, the viking app | origin/main 1109 pass, 0 fail, 333.6 s; the branch 1118 pass, 1 fail, 335.2 s (1.6 s more; the limit 15). The fail: `links.test.ts` did not know `?debug&volumes` (for-lars's new address); taught in `aa210b7`, then 3 pass. |
| `REACH=classic` | 1118 pass, the same 1 fail (mended as above); the classic proofs 32 pass, 0 fail. |
| The packages | pixelkit 230 pass (and 230 under `REACH=classic`), maze 269, landing 18, qr 23; none fail. |
| `hear.ts --check` | None at -1 dBFS or over; exit 0. |
| Order 51's walk | 380 of 380 pictures byte-identical. |
| The frame walk | 55 pass, 0 fail. |
| The mirrored walk | 33 pass, 1 fail (Korketrekkeren's "the pad does not hide the game"), as before. |
| The renders (`hear.ts --wav`) | 8 of 107 differ: the seven of items 3 and 4 and the tour (which holds them). Every other sound byte-identical. |
| The front page's sounds (`--wav --front`) | Every kit sound byte-identical. 4 of 107 differ: the viking page's land, rattle and thud rendered with the front page's options (the front page plays none of them), and the tour. |
| The sound table (`hear.ts --table`) | Only the seven differ in any measure; 0 sounds more than 12 dB from their family's middle (4 before). The table's Edge column at first changed for every sound: `voices()` in `tools/hear/audio.ts` took the effects' volume (one gain before their low cut) for one voice. Taught to look through it (`f444339`); run again, every row but the seven's is the same as before, its clicks line too ("none"). `hear.test.ts` 22 pass and `--check` exit 0 after it. |
| Binary files | None added. |
| The front page's pictures | 28 of 28 byte-identical. |
| `links.ts` | 291 of 291 addresses came up as named, in one run (exit 0, 43 min). |
| Run files, the maze's ghosts | All 51 byte-identical (classic, snappy, snappy on its own routes); the maze's runs the same (only the path in a line differs) and its ghosts byte-identical. |

### A minute of play (`hear.ts --minute`, 20 runs of 60 s, median)

| | Langkaia: LUFS, as a phone plays it (its speaker), true peak | Vigelandsparken |
|---|---|---|
| Before | -20.1, -17.1 (-17.9), -1.6 | -20.7, -17.7 (-20.1), -1.5 |
| After, the defaults (10, 10) | -20.0, -17.0 (-17.9), -1.6 | -20.7, -17.7 (-20.0), -1.5 |
| After, music 5, effects 10 | -26.3, -23.3 (-23.9), -1.8 | -25.9, -22.9 (-23.7), -1.5 |
| After, music 10, effects 5 | -20.6, -17.6 (-18.5), -3.8 | -21.3, -18.3 (-21.1), -2.5 |

At the defaults the minute is as it was, within 0.1 dB. Music at 5 takes 6 dB off the whole (the minute is mostly the score); effects at 5
take 0.6 dB, and 1 to 2 dB off the peaks. At most 24 sources at once in Vigelandsparken (28 counting a taken one's fade), 22 in Langkaia.
Logs: `o116/work/minute-before.log` and `minute-after-<music>,<effects>.log`.
