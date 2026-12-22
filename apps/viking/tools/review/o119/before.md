# Order 119, item 0: measured first

Measured on the branch's first commit (`3ef3399`, origin/main `c84e94d` and the order), before any change, on 22 December 2026. Nobody
on the Pi can hear: every sound number is a render of the real code (`tools/hear.ts`, its pretended Web Audio), as orders 78, 80, 93
and 116 measured. Logs and tools: `~/.cache/claude-scratch-larshansen/o119/` (`work/`, `bin/`).

## 1. Every named sound the page plays

**How they were found.** Every call that makes a sound, from the code, not from memory: `grep` for `.play(`, `.voice(`, `voice("`,
`take(` and `sound("` across `apps/viking/src` (tests left out), then each call read where it stands: `render/feel.ts` (its `voice` and
`take` helpers, its `heard`, `react`, `step`, `hud`, `arrive`, `feather`, the interface's clicks, `later`, and `bossHeard`), `main.ts`
(seven kit sounds), `game/score/heard.ts` (the score's layers), `game/tune.ts` (the encore's tune) and `listen.ts`. The kit's
`SfxName` (27) and the page's `VOICES` (61, with his voice's 11 takes and the six speakers' blips) were checked against
`SOUND_OF` in `render/feel.ts`, the page's own table of event and sound. The maze, played inside the page, plays the kit's sounds through
the page's synth (`packages/maze`, hands off: in the middle, as the order says).

**Where it comes from.** The thing's x in the world when it sounds, or none. "Pan" marks what item 2 pans to the thing's x.

| Sound | Who | Where on the screen | Item 2 |
|---|---|---|---|
| kit `step`, `jump` (the kit's `afterStep`, `main.ts`/`feel.ts` `step`) | him | his x | middle |
| kit `land` (`main.ts`, his helmet arriving), page `land`, `thud` (a fall) and `oof` | him | his x | middle |
| kit `dash`, page `quickDash`, `effort` (his breath) | him | his x | middle |
| kit `coin`, `life`, `gold`, `pickup` (a rune), `bell` after a rune (`main.ts`'s chime) | him (what he takes, at his hand) | his x | middle |
| kit `bench`, `fanfare` (a gift), page `gift`, `pole`, `feather`, `heart` | him | his x, or the bar | middle |
| page `hurt`, `grunt`, `sigh`, `lifeLost`, `pit`, `stomp` (on an enemy), `dud`, `block` (the shield), `unglam` | him | his x | middle |
| kit `over`, `clear`, page `lifted`, `press`, `move` (the interface's clicks) | the interface | none | middle |
| the score, the beds (`heard.ts`) | music | none | middle (beds were always) |
| a place's own sounds (`places.ts`, order 80) | the world | the place's x | already panned by his distance across, to 0.8; item 2 brings it to the same most as the named sounds, and to the middle with Mono |
| kit `door` (`heard`: a cannon takes him in, `ev.loaded`) | the world | the cannon's middle | **pan** |
| kit `door` (`main.ts`: a door he goes through) | him | his x | middle |
| kit `cannon` (`heard`: a cannon fires, `ev.fired`) | the world | the cannon's middle | **pan** |
| kit `flag` (a flag goes up) and page `tick` (its hoist done) | the world | the flag's x | **pan** |
| kit `bell` (`heard`: a ledge on a beat he lands on) | the world | the ledge's middle | **pan** |
| kit `bleat` (a sheep) | the world | the sheep's x | **pan** |
| kit `stomp` (a drum, `ev.drum`) | the world | the drum's middle | **pan** |
| kit `hurra` (Slottet's crowd, with the rune) | the world, all round | none | middle |
| page `throw` (a thrower's stone) | the world, an enemy | the thrower's x | **pan** |
| page `splash` (he falls in water) | the world (the water) | where he went in | **pan** |
| page `rattle`, `crumble` (a ledge about to go, and going) | the world | the ledge's middle | **pan** |
| page `glug` (a pad sinking under him) | the world | his x on the pad | **pan** |
| page `arrive`, `leave` (a carrier stops, and is about to go; a hook at a landing) | the world | the carrier's middle | **pan** |
| page `wake`, `freeze` (a statue), `neon` (an invader turns on him) | the world, an enemy | the enemy's x | **pan** |
| page `hiss`, `honk` (a swan) | the world, an enemy | the swan's x | **pan** |
| kit `gate`, `cannon`, `fanfare`, `stomp` from `bossHeard` (a troll or a boss wakes, slams, is beaten, a line) | a boss | the troll's box's middle, the boss's top | **pan** |
| page `headliner`, `growl`, `rev`, `rear`, `bossHit`, the encore's tells, `stab`, `snap`, `piece` | a boss | the same | **pan** |
| page blips (Loki's five spoken lines) | a boss | Loki's top | **pan** |
| page `houselights` (the encore's stage goes plain) | the world, all round | none | middle |
| page `stone`, `open` (the map: a stone arrives, a station opens), `rise` (line 2 opens) | the world (the map) | the station's x; `rise` none | **pan** (`rise` middle) |
| kit `stone`, `curse`, `hiss` and the rest the maze plays | the maze | (the maze's) | middle (hands off) |

Verdict: every world sound was heard in the middle; only a place's own sounds (order 80) were panned, by his distance, to 0.8, whose two
sides added are 1.8 dB under the sound in the middle (`sides`, item 2), more than the order's 1 dB.

## 2. The beds, the hours and the weather

Each kind and its levels (`bed` in each level's definition; `bin/beds.ts`), with the sky each level has (`sky`: a fixed one, or Oslo's
real one) and the hours its own look names (`looks`):

| Kind | Levels (the sky they are played in) |
|---|---|
| harbour | Langkaia (Oslo's real sky), Akershus (day), Rådhuset (day, with far rain in its look), Bygdøy (day), Bjørvika (evening) |
| street | Slottet (day, 17 May), Gamlebyen (night) |
| tunnel | Stortinget (day; underground) |
| snow | Holmenkollen (a winter's day, snowing), Gamle Oslo/Nabolaget (winter: night, snowing), Korketrekkeren (evening) |
| forest | Nordmarka (twilight: a light summer night) |
| river | Akerselva (day) |
| park | Ekeberg (evening), Vigelandsparken (day) |
| lake | Østensjøvannet (twilight), the encore at Middelalderparken (evening) |

**The hours and the weather the game has** (`packages/pixelkit/src/oslo.ts`, `skyFor`): four hours, `day`, `evening` (dusk), `twilight`
(a summer night that stays light, May to July) and `night`; one weather that falls on him, snow (`sky.snow`: December to February in the
real sky, and the skies `winter` and `winterday`). Rain is only far off, in Rådhuset's own day sky (`looks.day.rain`), not falling where
he is; there is no fog or mist in the sky's model (a misty air is a level's `air` colour, not weather).

**How the page knows.** Each scene has a sky control (`skyControl` in the kit's `scene.ts`, `scene.skies` in `main.ts`): the level's
fixed sky, `?sky=`, or Oslo's real sky from the clock. So a level is played in its own sky's hour and weather, and Langkaia in the real
one's (any hour; snow from December to February).

**Can it change while a level is played?** Yes, two ways: the real sky is read again every two seconds (`tick`, every 120 steps), so
Langkaia turns from day to dusk to night as the clock passes; and the T key (on a keyboard, in any level) steps through the real sky,
day, evening, twilight, night, winter (night and snow) and 17 May. So every bed can be heard at every hour, and with snow at night;
the harbour (Langkaia) with snow at any hour; and Rådhuset's far rain by day.

Verdict: every bed is the same at every hour and in snow (#218 holds).

## 3. The first script

58,457 bytes gzipped by GNU gzip (the root build), 58,509 by zlib as the build's budget reads it; 143,879 bytes before gzip; 82
modules. Each module's share, its own code gzipped alone (`bin/stats.config.ts`, `bin/first.py`; the shares add to 84,488, more than
the whole, as each piece is compressed alone):

| Module | Gzipped alone | Share |
|---|---|---|
| `main.ts` | 20,071 | 23.8 % |
| `levels/langkaia.ts` | 6,128 | 7.3 % |
| `game/play.ts` | 5,811 | 6.9 % |
| kit `scene.ts` | 3,540 | 4.2 % |
| kit `text.ts` | 2,738 | 3.2 % |
| `render/tiles.ts` | 2,668 | 3.2 % |
| kit `physics.ts` | 2,502 | 3.0 % |
| `game/enemies.ts` | 2,169 | 2.6 % |
| kit `paint.ts` | 2,141 | 2.5 % |
| `game/i18n.ts` | 1,763 | 2.1 % |
| kit `person.ts`, `sky.ts`, `carrier.ts`, `props.ts` | 1,657, 1,588, 1,548, 1,492 | 2.0, 1.9, 1.8, 1.8 % |
| `render/sprite.ts`, kit `palette.ts`, `levels/index.ts`, `levels/kart.ts`, `render/backdrop.ts`, `game/progress.ts` | 1,428 to 1,184 | 1.7 to 1.4 % each |
| `render/ship.ts` (Langkaia's longship), kit `landmarks.ts` (the Barcode, the Munch), `render/furniture.ts` | 783, 560, 398 | 0.9, 0.7, 0.5 % |
| `game/pause.ts`, `game/card.ts` | 697, 288 | 0.8, 0.3 % |
| the other 57 | under 400 each | |

**What the first frame does not need:**
- **A level's art before it starts: Langkaia.** Langkaia (its map, rules and art) and the two modules only it imports (`render/ship.ts`,
  the kit's `landmarks.ts`) are in the first script, about 7.5 kB alone. A returning visitor's first frame is the line map, which needs
  none of it; a fresh visitor's first frame is Langkaia, which already waits for feel's file (128 kB, fetched as the page starts), so a
  Langkaia file of its own, fetched beside it, adds no round trip. Every other level is a file of its own already.
- **The settings card, the listening page, the maze's glue, the bosses:** already lazy (`settings`, `listen`, `mound`, feel's file and
  the levels' files since orders 79, 98 and 112). What is left of the maze's glue in `main.ts` (`enterMaze`, `leaveMaze`) is woven into
  the page's own state; moving it is a rewrite, not a move.
- **The pause card's and the cards' logic** (`game/pause.ts`, `game/card.ts`, `cardUp`, `showOver` in `main.ts`, about 1.2 kB): not
  drawn in the first frame, but a pause must work without feel's file (ADR 0053), so it stays.

## 4. The four low sounds

`bin/body.ts` (order 116's, with the variation off as the table renders): each sound alone through the page's synth (`SFX_OPTS`), seed 1:
its share of energy over 250 Hz, its loudest A-weighted level (LAF) and as a phone's speaker plays it (order 93's curve, a high-pass at
250 Hz).

| Sound | Under 250 Hz | LAF | As a phone's speaker plays it |
|---|---|---|---|
| the stone (the kit's `stone`; the maze plays it in the page) | 89.2 % | -26.8 dB | -29.7 |
| the arrival (`VOICES.arrive`, a carrier stopping) | 91.5 % | -33.3 | -34.8 |
| the boss's hit (`VOICES.bossHit`) | 83.9 % | -26.1 | -27.9 |
| the glug (`VOICES.glug`) | 84.6 % | -27.7 | -30.0 |
| for the target: the door, the thud (order 116), the cannon | 69.9, 70.1, 71.2 % | -26.6, -28.2, -22.7 | -27.4, -29.1, -23.2 |

Verdict: all four still hold (#415 item 2).

## 5. A minute of play

`bun tools/hear.ts --minute <runs> levels=langkaia,vigelandsparken`, order 116's twenty runs of each (the sloppy player, seeds 201 to
210 at ±2 and ±4, `o116/runs/r116` copied), a minute each, the volumes at 10 (`work/minute-before.log`):

| Level | Integrated (median of 20) | As a phone plays it | Of which its speaker plays (over 250 Hz) | True peak | Most sources at once |
|---|---|---|---|---|---|
| Langkaia | -20.0 LUFS (-20.2 to -19.9) | -17.0 LUFS | -17.9 | -1.6 dBFS | 22 (21 not counting a taken one's fade) |
| Vigelandsparken | -20.7 LUFS (-21.0 to -20.5) | -17.7 LUFS | -20.0 | -1.5 dBFS | 28 (24) |

Order 116's after (the same runs): -17.1 and -17.7 as a phone plays it, true peak -1.6 and -1.5. Within 0.1.
