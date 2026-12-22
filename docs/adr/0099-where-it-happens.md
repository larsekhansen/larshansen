# 0099. Where it happens: the world's sounds panned to the thing and a little quieter beyond the view, Mono; a bed by the hour and the weather; Langkaia a file of its own for the first script's room; four more bodies a phone plays; the pause at rest

Decided 2026-12-22 by the order 119 implementer, on the lead's order (`docs/games/orders/119-where-it-happens.md`), from the aspect map's
A3.4 (#415 item 1), #218, #415 items 2 and 4, and #421 item 1. **Amends [0097](0097-the-mix-in-the-players-hand.md)** (its "not done:
panning"; a ninth row on the settings card), **[0035](0035-the-budget-enforced.md)** and **[0080](0080-room-and-the-raft.md)** (Langkaia
leaves the first script), **[0062](0062-the-score.md)** (a bed changes with the sky; a place's pan) and **[0072](0072-light-on-the-phone.md)**
and **[0098](0098-fair-warning.md)** (the pause's rest). Within [0002](0002-code-drawn-pixels-no-asset-files.md) (every sound made in code),
[0040](0040-felt-at-a-glance.md) (every sound a sign: a pan or an hour changes where or how a sound is heard, never whether its sign is
drawn), [0053](0053-without-feels-file.md) (a scene opens without feel's file) and [0075](0075-the-mix-heard-through.md) (the mix's
order and cap). Before and after: `apps/viking/tools/review/o119/`. Nobody has heard any of it: the Pi plays nothing, and every number
is `tools/hear.ts`'s.

## Context

In Silksong you hear where a thing is before you see it. Here a place's own sounds had been panned to their side since order 80, but
every named sound of the world (a cannon at the view's edge, a gate, a sheep, a bell, an enemy's stone) was heard in the middle. A bed
was the same by day and at night, in snow or not (#218), though Langkaia plays Oslo's real sky and the T key turns any level's. Four
low sounds were still mostly under 250 Hz, where a phone's speaker plays almost nothing. Upright on an iPhone the settings card's
access line sat behind the pinned Back. And the first script had 43 bytes of room under its 58,500: every order meets that wall.

## Decision

**1. Room: Langkaia a file of its own** (`levels/index.ts`, `vite.config.ts`). Langkaia, its longship (`render/ship.ts`) and the kit's
landmarks (`landmarks.ts`, the Barcode and the Munch), which only it draws, come in Langkaia's own file, as every other level's: the
first script 58,457 to 53,106 bytes gzipped (GNU gzip, the root build), 53,112 with everything of this order. ADR 0035's first script is
now the kit, the rules and the line map. A fresh visitor's first frame (Langkaia) already waited for feel's file, fetched as the page
starts; Langkaia's file is asked for beside it, so no round trip is added: what that page fetches before its first frame is 680 bytes
more (two files where one was), a returning visitor's (the map first) 5.2 kB less. Over a modelled phone link (150 ms, 1.6 Mbit/s,
shared) the wait from the first script to the last file the first frame needs moved by -80 to +62 ms (`o119/after.md`). A Langkaia that
does not come is as any level that does not come: the map, with "Try again". ADR 0053 holds: Langkaia still imports nothing of feel's.

**2. Sound where it happens** (the kit's `pan`, opt-in; `game/score/pan.ts`; `render/feel.ts`). A page that asks (`SfxOptions.pan`, the
viking page's alone) may give `play` and `voice` an `at`: `{ pan, db }`. The sound's sources go through a panner of a pool into the
effects, as each layer's since order 93 (`panners`, shared now), free again once it has ended; a panned sound is made up by √2
(`PANNED`), since a panner sends one input to each side at 0.71 in the middle where a sound unpanned plays at 1 on both. The page pans
the world's things: a cannon, a flag and its tick, a ledge's bell, rattle and crumbling, a sheep, a drum, a thrower's stone, a splash,
a pad's glug, a carrier's arrival and leaving, a statue, an invader, a swan, a troll's and a boss's every sound and Loki's blips, and on
the map a station's stone and opening (`before.md` has every sound, with who makes it and where). His own, the interface's and the
music stay in the middle; so do the crowd and the stage's houselights, which are all round. The front page and the maze play every
sound in the middle (they do not ask).
- **How far**: the thing's x against the view's middle, over the view's half width, times `PAN.most` (0.55), clamped there. Upright the
  view is narrower and its half width with it, so a thing at the view's edge is as far to its side upright as on a wide screen.
- **Gently**: at 0.55 the two sides added are 0.84 dB under the sound unpanned, and their power the same (`sides`; at the order's 0.6
  they would be 1.003 dB under, so 0.55). A place's own sounds (order 80) go to the same most, from 0.8 (1.8 dB under).
- **Beyond the edge**: 4 dB quieter at half a view's width past it and further, from nothing at the edge (`PAN.far`); never silent.
- **Mono** (X1): a row on the settings card, "Mono: off" / "Mono: on" ("Mono: av" / "Mono: på"), kept as `viking.mono` (only when on),
  kept by starting over, reached by keys, touch, a pad and a screen reader as every row: every named sound, a place's own sounds and the
  beds in the middle (the beds always were). Beyond the edge is still a little quieter.

**3. A bed by the hour and the weather** (`game/score/beds.ts`: `AT_HOUR`, `SNOWED`, `RAIN`, `bedOf`, `bedId`, `heardIn`). The game's
hours are the kit's sky's: day, dusk (`evening`), a light summer night (`twilight`) and night; its weather, snow (and far rain in
Rådhuset's day sky). Each kind's choice per hour is data: at night quieter (0.65), darker (its filters' pitch 0.6) and sparser (half
its comings and goings), its day birds gone; at dusk between (0.85, 0.8, three quarters, half the birds); a light summer night between
those (0.75, 0.7, 0.6, half the birds). Per kind: the street at night keeps a third of its cars; the river keeps all its water; the park
has an owl at night; the forest, written at night with its owl, loses the owl by day and at dusk and has small birds in its spruces by
day, its air a little brighter; the tunnel hears no hour. In snow (every kind but the snow's own and the tunnel) muffled: its filters'
pitch 0.55, 0.85 as loud, its comings and goings 0.7 softer, half its birds. Far rain: a soft hiss (5.2 kHz) in place of the bed's
highest floor, so a bed keeps two floors at most. Every bed as written where it was written (by day, clear; the forest at night) is
the same bed, the same id: a level whose sky is the written hour sounds as before. Eight levels' skies are not, and now sound
their hour: Rådhuset (day, far rain), Bjørvika (dusk), Gamlebyen (night), Gamle Oslo (night, snow: the snow's own bed at night),
Korketrekkeren (dusk), Ekeberg (dusk), Østensjøvannet (a light night) and the encore (dusk); Langkaia follows the real sky. The score reads the scene's sky (`scene.skies`, the
real sky turning with the clock, the T key turning any) and, where the bed's id changes while he plays, the new bed comes in over four
seconds (`TURN`) from the old one's place in its cycle as the old goes down over the same: no cut. Nothing in any of them can be taken for
something in the game (`beds.test.ts`: birds are short high sine chirps, the owl a low hoot). The listening page (`?listen`) has every
bed at every hour and weather it can be played in (`heardIn`), named in both languages.

**4. Four more bodies a phone plays** (`render/feel.ts`: `STONE_BODY` through the kit's `named`, `ARRIVE_BODY`, `HIT_BODY`,
`GLUG_BODY`), as order 116's door, gate and thud: each its own boom's harmonics, sliding with it, quieter than it. The stone (the kit's,
which the maze plays in this page; the maze's own page keeps its own) and the boss's hit, the second and third of their 220 to 130 Hz;
the arrival, the fourth and sixth of its 140 to 90; the glug, the second of its two gulps. Over 250 Hz: the stone 10.8 to 30.9 %, the
arrival 8.5 to 29.7, the boss's hit 16.1 to 29.6, the glug 15.4 to 29.5 (the cannon's 28.8 the target). `?debug&mix=118` plays them as
before.

**5. The access line upright** (`styles.css`): under the title, before the rows, so it is read as the card opens and nothing pinned is
over it. On its side the grid still puts it under them all.

**6. The pause at rest** (`game/rest.ts`): once the pause card or its cards have stood still, nothing is drawn until something changes
(any input, the page shown, a resize: `render/light.ts` wakes it) or the next whole minute, when Rådhuset's tower clock's hand (the one
thing on a clock of its own) may have moved: about 0.017 frames a second, from 1. The cards over a level and the line map at rest stay
at 15 a second: the world behind a card steps on and the map's fjord, boats and lanterns move, so something on them always moves.

## Not done, with why

- **A sample under the pause card** (#415 item 3, the order's optional item 6): not tried; running the held context for a moment risks
  the pause (ADR 0097's reason), and the order put it last.
- **The cards and the map drawing only on a change**: something on them always moves (above); drawing them less would freeze it.

## Undo

- Room: `langkaia` out of `LOADERS` and `LEVEL`, its import and `loaded`'s first entry back (`levels/index.ts`); `render/ship` and
  `landmarks` out of `OWN` and `OWNED` (`vite.config.ts`).
- The pan: `pan` out of `SFX_OPTS` (the page then plays every sound in the middle); `placePan` back to `* 0.8` (`places.ts`).
- Mono: the row out of `render/settings.ts`; `mono` out of `Settings`.
- The beds: `bedNow` back to `kindOfBed` in `heard.ts` (every bed as written).
- The bodies: `?debug&mix=118`, or the four `*_BODY` empty and `stone` out of `named`.
- The access line: the "access line in view upright" block out of `styles.css`.
- The rest: `untilMinute(clock())` back to `BEAT` in `game/rest.ts`.
