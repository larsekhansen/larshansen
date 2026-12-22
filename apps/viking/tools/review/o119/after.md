# Order 119: after

The order: `docs/games/orders/119-where-it-happens.md`. Measured first: `before.md` beside this. Decision: ADR 0099. Scratch (the
tools, logs and pictures): `~/.cache/claude-scratch-larshansen/o119/` (`bin/`, `work/`, `shots/`, `strips/`). origin/main was c84e94d.
Nobody has heard any of this: the Pi plays nothing, and every sound number is `tools/hear.ts`'s pretended Web Audio.

## 1. The items

| Item | Done? | |
|---|---|---|
| 0 Measure first | done | `before.md` |
| 1 Room to grow; the resting cards | done; the cards and the map partly | Langkaia a file of its own: the first script 58,457 to 53,106 bytes (53,112 with every item). The pause rests until a change or the next minute; the cards and the line map stay at 15 a second, since something on them always moves (§4) |
| 2 Sound where it happens, Mono | done | at most 0.55 to a side (not 0.6: the sum rule), 4 dB quieter half a view past the edge |
| 3 A bed for the hour and the weather | done | as data per kind; follows the sky over four seconds; every variant on `?listen` |
| 4 A body a phone plays | done | about 30 % over 250 Hz each |
| 5 The access line upright | done | under the title upright; on its side as before |
| 6 A sample under the pause card | not tried | optional; the order put it last and the risk to the pause stands (ADR 0097) |

## 2. Item 1: room, and the cards at rest

**Where the bytes went.** Langkaia was the only level in the first script (`levels/index.ts` imported it; the rest came by
`LOADERS`). It, its longship (`render/ship.ts`) and the kit's landmarks (`landmarks.ts`, the Barcode and the Munch; only Langkaia draws
them) now come in Langkaia's own file, as every other level's (`vite.config.ts`: `LEVEL`, `OWN`, `OWNED`).

| | origin/main | item 1 (with item 2's code) | final |
|---|---|---|---|
| the first script, gzipped (GNU gzip, the root build) | 58,457 | 53,106 | 53,112 |
| Langkaia's own file | (in the first script) | 6,125 | 6,126 |
| feel's file | 128,054 | 128,526 | 128,668 |
| the score's file (the beds by hour) | 10,406 | 10,549 | 11,808 |
| the settings card's file (Mono) | 4,046 | 4,125 | 4,121 |
| the listening page's file | 3,921 | | 4,093 |

**The first frame** (`bin/firstframe.sh`, `bin/throttle.ts`, `bin/ffsum.py`: a fresh visitor in headless Firefox over a modelled phone
link, 150 ms round trip and 1.6 Mbit/s shared; the time from the first request after the first script to the last byte of the last
file the first frame waits on: feel's file, the level's or the map's, on a phone the pad's):

| Page | origin/main | item 1 | final build |
|---|---|---|---|
| the map, 1280 x 800 | 908 ms | 907 ms | 942 ms |
| the map, iPhone | 1017 ms | 937 ms | 972 ms |
| Langkaia, 1280 x 800 | 904 ms | 966 ms | 945 ms |
| Langkaia, iPhone | 966 ms | 996 ms | 975 ms |

The final build's column was added by the lead from the chain's `work/ff-sum.txt`. The measure starts after the first script, which
is 5.3 kB lighter: about 27 ms less on the same link, so the whole wait is within about 15 ms of origin/main's on every page, and
shorter on the map on an iPhone.

What a fresh visitor in Langkaia fetches before the first frame: item 1 alone 680 bytes more (the first script 53,835 and Langkaia's
6,171 where the first script was 59,327, by the throttle's zlib), inside the order's 1 kB; items 2 to 4 add 529 to feel's file, which
that frame also waits for. On the map the first script is 5.2 kB smaller and nothing else changes (Langkaia is fetched after feel's).
The script's own running time in headless Firefox varies by more than a second from run to run, so only the link is compared.

**Frames drawn a second at rest** (`bin/idle.ts`: the kit's loop with the page's rest, timers and `Date.now` faked, 120 s after the
first 5; logs `work/idle.txt`, `work/idle-final.txt`):

| Screen | origin/main, 60 Hz | branch, 60 Hz | 120 Hz, branch |
|---|---|---|---|
| a level being played | 60.0 | 60.0 | 120.0 |
| the pause card and its settings, at rest | 0.983 | 0.017 | 0.017 |
| a level's end card or Game over | 15.000 | 15.000 | 15.000 |
| the line map at rest | 15.008 | 15.008 | 15.008 |
| settings opened from the line map | 15.008 | 15.008 | 15.008 |

The pause now draws nothing until something changes (any input, the page shown, a resize) or the next whole minute (Rådhuset's tower
clock's hand is the one thing on a clock of its own): `game/rest.ts`, `untilMinute`; held by `rest.test.ts` and `render/light.test.ts`.
**The cards and the map are not changed**, with why: behind an end card the world steps on (its water, its smoke, the crowd), and on
the line map the fjord, the boats and the lanterns move. Resting them would freeze what is moving; 15 a second is ADR 0072's rest for
a screen where only the scenery moves.

## 3. Items 2 to 5: what each got

**Item 2, sound where it happens.** `whereOf(x, camX, w)`: pan = 0.55 × (x - the view's middle) / its half width, clamped to ±0.55;
beyond the view's edge 4 dB × (how far past it, in half views, less one), at most 4 dB. A panned sound is made up by √2, so the middle is
the sound unpanned and at 0.55 the two sides added are 0.84 dB under it (at 0.6 it would have been 1.003, over the order's 1 dB, so
0.55). The rows `before.md` §1 marked **pan** are all panned. Tests: the kit's `sfx.test.ts` ("sound where it happens", 3: the pool
and the make-up, a page that does not ask unchanged, the gentle sum) and `game/score/pan.test.ts` (6: bounds, upright, beyond the
edge, the sum, Mono, nothing). The places (order 80) go to 0.55 from 0.8.

**Mono** is the ninth row (pictures: `strips/settings-upright.png`, `strips/settings-side.png`, `strips/settings-desk-nb.png`;
each phone in `shots/set-after-*`). Its words: "Mono: off" / "Mono: on", "Mono: av" / "Mono: på". Remembered as `viking.mono` ("1"),
kept by starting over: `game/settings.test.ts`, "Mono (order 119)".

**Item 3, beds.** The game's hours are the kit's sky's: day, dusk (`evening`), a light summer night (`twilight`) and night, and its
weather snow (and a far rain only in Rådhuset's day sky). Each bed at each hour and weather, rendered 40 s alone through the page's
synth (`bin/bedhours.ts`; `work/bedhours.log`; origin/main's beds `work/bedhours-main.log`):

Every bed at every hour and weather is in `work/bedhours.log` (added by the lead). The eight kinds as written are unchanged from origin/main's (`work/bedhours-main.log`). Which bed each level now plays at its own sky (`bedId`): Rådhuset `harbour@day+rain`, Bjørvika `harbour@evening`, Gamlebyen `street@night`, Gamle Oslo `snow@night`, Korketrekkeren `snow@evening`, Ekeberg `park@evening`, Østensjøvannet `lake@twilight`, the encore `lake@evening`; the other nine as before.

What the eight now play, by day on origin/main against their own hour (integrated LUFS; a phone's speaker in brackets):

| Level | origin/main | its own hour |
|---|---|---|
| Rådhuset | -30.6 (-32.1) | -30.0 (-31.2), with the far rain |
| Bjørvika | -30.6 (-32.1) | -35.2 (-37.4) |
| Gamlebyen | -32.4 (-34.0) | -41.6 (-45.3) |
| Gamle Oslo | -33.0 (-33.4) | -42.5 (-43.4) |
| Korketrekkeren | -33.0 (-33.4) | -37.7 (-38.4) |
| Ekeberg | -37.4 (-40.6) | -40.4 (-44.5) |
| Østensjøvannet | -37.5 (-39.3) | -42.7 (-45.7) |
| the encore | -37.5 (-39.3) | -40.6 (-43.1) |

The quietest variants are a night in snow: the lake -50.4 (-57.0 on a phone's speaker), the park -48.7 (-53.0), the street -47.4
(-52.0). Whether a night bed 9 to 11 dB under its day is still heard under the music on a phone is for Lars's ear (the lead's
backlog and listening issues).

**Item 4, four bodies** (`bin/body.ts`, order 116's, variation off; `work/four-final.txt`):

| Sound | Over 250 Hz before | after | LAF before | after | as a phone's speaker plays it, before | after |
|---|---|---|---|---|---|---|
| the stone (the kit's, the maze in the page) | 10.8 % | 30.9 % | -26.8 | -27.0 | -29.7 | -28.7 |
| the arrival | 8.5 % | 29.7 % | -33.3 | -28.8 | -34.8 | -29.4 |
| the boss's hit | 16.1 % | 29.6 % | -26.1 | -26.5 | -27.9 | -27.8 |
| the glug | 15.4 % | 29.5 % | -27.7 | -26.6 | -30.0 | -28.3 |
| for the target: the cannon | 28.8 % | 28.8 % | -22.7 | -22.7 | -23.2 | -23.2 |

Each the harmonics of its own boom, sliding with it and quieter than it; the boom kept. Held by `tools/hear.test.ts` ("the stone, the
arrival, the boss's hit and the glug carry a body over 250 Hz too"): at least the cannon's share less a point, under 40 %.

**Item 5, the access line** (`strips/settings-upright.png`: iPhone, Android and Pixel, before and after in pairs; on its side
`strips/settings-side.png`). Before: on the Android (360 × 800) its last lines sat behind the pinned Back; on the iPhone (390 × 844)
and the Pixel (412 × 915) all of it showed, but only just, and Mono's row would have pushed it under Back there too. After: under the title on all three, read as the card opens; the rows scroll under it to Back as
before. On its side the grid keeps it under the rows, clear of Back, with Mono's row in the grid (three by three).

## 4. The measures

Finished (the chain `bin/measures119.sh`, log `work/measures.log`, started 10:50 on 49f0710):

- **tsc** inside every app and package: 0 lines each. From the root (`bunx tsc --noEmit`): 144 lines, the same as order 118's. review.sh's
  own root check (`tsc -p <package>` from the root) was not run separately.
- **The root build**: exit 0. The first script 53,112 bytes gzipped (origin/main 58,457): 5,388 under 58,500.
- **The viking suite**: origin/main 1,137 pass, 0 fail, 347.9 s; the branch 1,150 pass, 0 fail, 350.9 s (+3 s); `REACH=classic` 1,150
  pass, 0 fail, 351.9 s. The classic proofs 32 pass. Its frame walk, the colour tests, `render/reduced.test.ts`,
  `alive/speeds.test.ts` and the upright sky counts are in it, all passing.
- **The four packages**: landing 18 pass, qr 23, maze 269, pixelkit 233 (and 233 with `REACH=classic`), 0 fail each.
- **`hear.ts --check`**: exit 0, "none at -1 dBFS or over". Against order 118's, two rows moved: Akerselva 0.8568 to 0.8623 (-1.3 dB
  both), Nordmarka 0.8035 to 0.8102 (-1.9 to -1.8 dB). The loudest still Bjørvika and the encore at -1.1.
- **The four bodies** on the final code: as in §3.

Finished by the chain after the hand-back (the lead read `work/measures.log` to its end, MEASURESDONE):
- the runs recorded again with the pans (r119, 40 files) and a minute of each (§5);
- the beds at their hours (§3);
- the idle draws on the final code (the table above: the pause 0.017 a second at 60 and at 120 Hz);
- the first frame on the final build (the table above);
- the front page's 28 pictures: 28 of 28 byte-identical;
- the 51 run files: the same; the maze's runs: only the line naming the folder they were written to; ghosts the same (07b7a1800948);
- the system font's frame walk (`TYPE=system`): 72 pass, 0 fail on origin/main and on the branch;
- the mirrored walk: 33 pass, 1 fail (Korketrekkeren, #363, as on origin/main);
- order 78's day walk: 380 frames, 380 byte-identical;
- `links.ts`: 314 of 314 addresses came up as named, in 2,681 s;
- binary files in the change: 0.

## 5. The mix

Finished by the chain (`work/minute-after.log`, `work/minute-r116-final.log`): a minute of the new, panned runs (r119) and of order 116's runs on the final code are both unchanged from item 0's. Item 0's: Langkaia -20.0 LUFS (-17.0 as a phone plays it), true peak -1.6; Vigelandsparken -20.7 (-17.7), -1.5.

## 6. Draws and frame time

Finished by the chain (`work/perf-*.tsv`, `bin/perfmax.py`, two passes each, 85 places): the most growth in draws +0.0 % upright and on
its side. The mean frame time at the ten heaviest places went from 48.2 to 49.1 ms upright and from 18.1 to 18.5 ms on its side (+1.9 % and
+2.2 %); no place drew more.

## 7. Pictures

Looked at: `strips/settings-upright.png` (iPhone, Android, Pixel; before and after in pairs), `strips/settings-side.png` (the
iPhone on its side, before and after), `strips/settings-desk-nb.png` (desktop in English and Norsk, the iPhone in Norsk). Each picture
in `shots/set-before-*` and `shots/set-after-*`. Taken by the lead after the chain (`bin/pics2.sh`) and looked at: the
listening page at desktop size (the long one showing every bed's hours), on an iPhone, and in Norsk; the settings card on its side on
the Android and the Pixel, and the iPhone on its side in Norsk. Each fits its nine rows and the access line, with nothing clipped.
