# Order 86: after

Vikingfjorden on the branch `depth2` (from origin/main d6caa7e), as order 86 (`docs/games/orders/86-depth-that-lives.md`) left it; ADR
0068. Before: `before.md`. Pictures as each phone takes them (`tools/shots.ts --phone=iphone` upright, `--phone=android-side`):
`~/.cache/claude-scratch-larshansen/o86/shots/before/` and `.../after/`; the scripts that counted under `.../o86/bin/` (named below).
Written as the work went; the measures that ran last are in part 3.

## 1. The items

1. **The air moves (V5.1-2): done.** Every level and the encore has its own air at two to four depths, chosen from its place, hour and
   mood (`COLOUR.md`'s new table): mist, smoke and flocks far (0.3 of the camera's speed); smoke from the mid-ground's chimneys and
   funnels and birds wheeling over it (0.6); motes just behind the lane (0.85); two to four in front of it on the band's canvas (1.5),
   never over the stretch he reads or anything he must read (the frame walk holds it on every route). Sparse and slow: 2 to 4 mist banks,
   one flock in view about half the time, 5 to 16 motes behind the lane and 2 to 4 in front to a phone's view on its side; mist drifts 3
   to 6 art px a second, smoke rises 3, motes sway over about 6 seconds. Drawn in passes that already ran, by code, the kit's `seeded`
   with hashed seeds, in the place's air, at whole art pixels. With reduced motion what drifts stands still and nothing flies or falls.
2. **The upright frame (#245, #256): done for the band, partly for the sky.** Upright the band rests at 82 % of the view's height on a
   near bank that darkens to the foot: its highest top stands 60 to 68 art px under his feet where it stood 153 to 161 (part 2). The
   plainest tall skies have fair-weather clouds high over him, more streaks and bands, and after dusk a plane's light: empty sky over
   the view (start, middle and the frames a second apart) the encore 31 % to 20, Holmenkollen 37 to 23, Østensjøvannet 23 to 17,
   Bygdøy 21 to 19; Gamlebyen's night not (16 to 16: near clouds are not drawn at night and a grey cover made it plainer; part 7).
3. **Far views with their own light (#255): done.** Five day levels' far layers and mid-ground fade toward a light of their own
   (Akershus the morning's lilac shade, Rådhuset rain's green slate, Slottet a spring green, Bygdøy the summer sea, Vigelandsparken the
   warm afternoon). Every pair of neighbours on a line stands 10 or more apart in the strip's far colours: the least 11.1 (Bygdøy and
   Vigelandsparken), where five pairs stood 4.4 to 8.5.
4. **#252 and #254: done.** A mid-ground piece within 24 art px of water, a pit or a ledge's paint sinks into its bank by as much as it
   is near instead of vanishing: pops (a piece's shown height changing by half or more between two 6 px steps of the camera) 489 to 19
   over the game (part 2). The haze goes toward a look's horizon only while feel's file is there (the first scene waits for it, so this
   mattered only where feel's file failed to load).
5. **#253 and the cost: done (#253); the cost in part 3.** Every `seeded` call in the viking game checked: seven bunched (the first
   number of any seed under 1278 is under a hundredth) and are hashed through `alive/seeds.ts`; the sheep's (`game/sheep.ts`) bunches too
   and is a rule, left (part 7). The kit's generator is unchanged.

## 2. By level

What moves on its own (`moving.ts`: each layer drawn at clocks 600 to 660 with the camera held, at three cameras, wide and upright; a
layer counts when its drawing changes with the clock alone; "sky-tall" is the upright sky band); the band's highest top under his feet
upright (`depthnums.ts`, a model: him on the street two thirds down a 235 x 508 view, every 48 px along the level; the median, art px);
the empty share of the upright view (`skyshare86.py`: order 85's count, empty rows over the far view, the sky capped at 55 % of the
view under the bar so the near bank at the foot is not counted as sky; start and middle at the level's own hour, and at Langkaia,
Holmenkollen and Østensjøvannet the three frames a second apart; the iPhone's pictures).

| Level | Far (0.3) | Mid-ground (0.6) | Behind the lane (0.85) | In front (1.5) | Moving layers | Band under his feet upright | Empty sky upright |
|---|---|---|---|---|---|---|---|
| Langkaia | gulls | the ships' funnels smoking | spray | spray | 5 to 9 | 155 to 62 | 26 % to 25 |
| Akershus | mist | jackdaws round the tower | dust | dust | 4 to 8 | 157 to 64 | 18 to 17 |
| Rådhuset | mist (rain on the far shore) | gulls | rain | rain | 4 to 8 | 159 to 66 | 2 to 2 |
| Slottet | pigeons | (still) | blossom | blossom | 5 to 8 | 161 to 68 | 11 to 11 |
| Holmenkollen | mist | the cabins smoking | (the kit's snow in front) | the kit's snow | 4 to 6 | 157 to 64 | 37 to 23 |
| Akerselva | mist (the falls' spray) | gulls | seeds | seeds | 5 to 9 | 159 to 66 | 15 to 15 |
| Nordmarka | mist | the cabin smoking | moths | moths | 3 to 7 | 159 to 66 | 9 to 9 |
| Stortinget | (no sky) | (the pillars) | dust in the lamplight | dust | 2 to 4 | 159 to 66 | 7 to 7 |
| Ekeberg | smoke over the city, crows | chimneys smoking | leaves | leaves | 4 to 8 | 161 to 68 | 21 to 21 |
| Gamle Oslo | far chimneys smoking | chimneys smoking | (the kit's snow in front) | the kit's snow | 5 to 7 | 159 to 66 | 9 to 9 |
| Bygdøy | gulls | a funnel smoking | spray | spray | 4 to 8 | 157 to 64 | 21 to 19 |
| Vigelandsparken | pigeons | (the hedges) | seeds | seeds | 3 to 6 | 161 to 68 | 16 to 16 |
| Korketrekkeren | pink mist | the cabins smoking | flakes | flakes | 4 to 8 | 155 to 62 | 15 to 15 |
| Østensjøvannet | mist over the lake | a chimney smoking | moths | moths | 4 to 8 | 153 to 60 | 23 to 17 |
| Bjørvika | gulls | a funnel smoking | dust | dust | 4 to 8 | 159 to 66 | 17 to 17 |
| Gamlebyen | mist over the ruins | bats, chimney smoke | moths | moths | 3 to 7 | 161 to 68 | 16 to 16 |
| The encore | the stage's smoke | (the tents) | dust in the lights | (its glitter, as before) | 2 to 4 | 157 to 64 | 31 to 20 |

The new layers moving on their own are the far air (a depth of its own, 0.3), the mid-ground (which never moved on its own), the air
behind the lane (0.85, a depth of its own) and the near air (1.5). Every level gains two to four. The least band distance over the walk
upright fell from 147 to 157 to 54 to 64 art px (the band sinks under the room it keeps, as before: the frame walk finds no piece over
him or what he must read).

**The mid-ground at water (#252)** (`depthnums.ts`: widths 240 and 420, 196 tall, the camera stepping 6 px; a piece-frame is a piece
standing wholly in the view; hidden: not shown at all; a pop: its shown height changing by half its height or more in one step):

| Level | Hidden before, after | Pops before, after (of piece-frames) |
|---|---|---|
| Langkaia | 47 %, 47 % | 20, 0 (of 3272) |
| Akershus | 31, 32 | 54, 11 (of 5016) |
| Rådhuset | 15, 15 | 14, 0 |
| Slottet | 10, 10 | 18, 0 |
| Holmenkollen | 19, 19 | 36, 3 |
| Akerselva | 43, 43 | 57, 1 |
| Nordmarka | 14, 15 | 42, 0 |
| Stortinget | 37, 38 | 18, 0 |
| Ekeberg | 8, 8 | 42, 0 |
| Gamle Oslo | 19, 19 | 60, 3 |
| Bygdøy | 16, 16 | 19, 0 |
| Vigelandsparken | 11, 11 | 14, 0 |
| Korketrekkeren | 2, 2 | 5, 0 |
| Østensjøvannet | 41, 41 | 37, 0 |
| Bjørvika | 47, 47 | 34, 1 |
| Gamlebyen | 19, 19 | 19, 0 |
| The encore | 0, 0 | 0, 0 |

As much is hidden as before (a piece still never stands over water, a pit or a ledge's paint); it goes and comes by sinking. Akershus
keeps 11 pops: where the street steps up the fortress, the street's line under a piece moves with the view, and whether the paint of a
ledge stands within a tile over it changes at once (not looked into further; part 7).

**The far views (#255)** (the strip, `colours.ts` at 844 x 390 and `strip.py`; the larger of start's and middle's distance):

| Neighbours | Far apart before | After |
|---|---|---|
| Langkaia, Akershus | 4.4 | 11.5 |
| Akershus, Rådhuset | 7.4 | 14.9 |
| Rådhuset, Slottet | 6.5 | 18.0 |
| Slottet, Holmenkollen | 8.5 | 18.4 |
| Holmenkollen, Akerselva | 17.9 | 17.9 |
| Akerselva, Nordmarka | 49.2 | 49.2 |
| Nordmarka, Stortinget | 21.9 | 21.9 |
| Stortinget, Ekeberg | 21.3 | 21.3 |
| Ekeberg, Gamle Oslo | 14.8 | 14.8 |
| Bygdøy, Vigelandsparken | 6.9 | 11.1 |
| Vigelandsparken, Korketrekkeren | 34.8 | 36.3 |
| Korketrekkeren, Østensjøvannet | 28.0 | 28.0 |
| Østensjøvannet, Bjørvika | 22.4 | 22.4 |
| Bjørvika, Gamlebyen | 35.3 | 35.3 |

Tried on the way: a gold light at Akershus (15.2 from Langkaia, but its brick roofs came within 6 of a coin's copper:
`warning.test.ts`, `upright.test.ts`), then more haze at Akershus and Rådhuset (their greens within 9 of the copper under the evening's
tint). Both taken out.

## 3. Measures

(Filled in when the batch ends: `measures86.sh`.)

## 4. Pictures

Under `~/.cache/claude-scratch-larshansen/o86/`: `shots/before/` (origin/main's build) and `shots/after/` (the branch's), each with
`iphone/` (upright, 390 x 844 at 3) and `android-side/` (on its side), 43 a phone: every level's start and middle, and three frames a
second apart (steps 600, 660, 720) at Langkaia, Holmenkollen and Østensjøvannet. The contact sheets and crops are in `sheets/`. Every
pair was looked at; what was seen is in part 1 and part 7.

The first five, for Lars:

1. `sheets/upright-middle.png`: every level upright in its middle, before over after (the band on its near bank, the tall skies).
2. `sheets/moves-in-a-second.png`: what changes in one second at Langkaia, Holmenkollen and Østensjøvannet on its side, in magenta,
   before beside after (the mist, the smoke and the motes are the new marks; the clouds and the water moved before).
3. `sheets/strip.png`: each level's sky, far view, street and light before and after (the far row is #255).
4. `sheets/close-ostensjovannet.png`: the upright view at the lake, before beside after (the band's bank, the sky's added clouds).
5. `sheets/side-middle.png`: every level on its side in its middle, before beside after (little should differ: the air is sparse).

Also: `sheets/upright-start.png`, `sheets/side-start.png`, `sheets/frames-<level>-{before,after}.png` (the three frames a second
apart, upright), `sheets/close-akershus-side.png` (the lilac far light under the gold sky).

The share of the picture that changes from one second to the next (pixels moving more than a little, under the bar), before and
after: on its side Langkaia 1.8 % and 2.6 % to 1.9 and 2.7, Holmenkollen 0.5 and 0.5 to 0.8 and 0.8, Østensjøvannet 1.7 and 1.8 to
2.0 and 2.0; upright Langkaia 0.9 and 1.1 to 1.0 and 1.2, Holmenkollen 0.7 and 0.7 to 0.7 and 1.0, Østensjøvannet 0.9 and 1.0 to 1.4
and 1.1. The air adds a few tenths of a per cent of the picture a second: never still, and by this count not busy.

## 5. What only a person can judge

- Whether the air feels deep and alive while scrolling, and never busy: the pictures are stills and frames a second apart; nobody has
  watched it move on a phone.
- Whether a near mote ever catches the eye in play: the walk keeps them off what he reads, not off where he looks.
- Whether the band's near bank upright reads as near ground or as a dark band at the foot of the screen.
- Whether the far views' lights read as each place's own light, or as a tint (Akershus's lilac under a gold sky most of all).
- Whether the mist is too faint by day to be seen at all on a phone in daylight, and the smoke too faint after dusk.

## 6. Undo, each in one line

- The air at all: `airIn` in `render/feel.ts` returns `undefined` (or one level: take `air:` out of its `art`).
- The near motes only: `drawAirNear` not called in `feel.band` (and `air.near` out of the levels).
- The frame walk's check: the `airFaults` line in `game/framewalk.ts` and `expect(w.air)` in `game/frame.test.ts`.
- The chimneys: `chimneyOf` returns `null`.
- The mid-ground's sinking: `midPlaced` back to skipping a piece where `midClear` refuses it (`clearance` unused).
- The band upright: `BAND_UP = 1` in `alive/band.ts` (no bank is drawn then).
- The tall skies: the `near`, `seed`, `streaks`, `bands` and `plane` added in five levels' `UPRIGHT_SKY` or `skyBand` call.
- A far view's light: `farLight` out of the level (all of them: `farAirOf` returns `airOf`).
- The first frames' haze: `!!feelFile` out of `pass` in `main.ts`.
- The hashed seeds: `hashed(...)` back to the sums at the seven call sites (`alive/seeds.ts` lists the reason).

## 7. Departures, doubts, found and not fixed

Departures:
- The band upright no longer stands at the view's foot but at 82 % of its height on a near bank (`alive/band.ts`); 0063 §1 amended
  by 0068 §2. The bank runs on under the pad's buttons as a darkening; the band's pieces are still clipped round them.
- Every other house and every cabin in the mid-ground now has a chimney (`chimneyOf`, `alive/midground.ts`), so the mid-ground
  changes in every level with houses, smoke or not (order 51's walk frames change there).
- The far views' own light is a far light per level (`farLight`, `render/haze.ts` `farAirOf`), not more haze: more haze at Akershus
  and Rådhuset brought their greens within 9 of a coin's copper under the evening's tint (`warning.test.ts`), and was taken out.
- The far air (0.3) and the air behind the lane (0.85) are drawn in passes that already ran (the mid-ground's canvas and the street
  pass, at their own speeds), so the far air takes the mid-ground's haze, not a haze of its own.
- Rådhuset's rain motes fall with the kit's own rain (`packages/pixelkit/src/sky.ts`): two rains, at two depths.

Doubts:
- Every measure of the upright frame is a model: the band's distance (`depthnums.ts`: 235 x 508, him two thirds down), the empty sky
  (`skyshare86.py`, the sky capped at 55 % of the view), the pops (`depthnums.ts`, steps of 6 px). None was measured on a phone.
- The upright test's model (`render/uprightframe.ts`) washed the far layers toward the level's air, not its far light, until the last
  code commit; it does now, as the page does (part 8).
- Østensjøvannet's middle upright: the band's bank shows a piece's dark shape standing on it, low (`sheets/close-ostensjovannet.png`);
  it reads as near ground to me, but it is the first thing under the pad a person sees.
- Whether one second's change of 1 to 3 % of the picture reads as alive or as nothing on a phone: counted in three levels only.

Found and not fixed:
- The kit's snowfall falls over the read zone in Holmenkollen and Gamle Oslo (`packages/pixelkit/src/sky.ts`): the near motes keep
  off it there, the kit's snow does not; making the kit's snow keep off would be opt-in work in the kit.
- The sheep's seeds bunch too (`game/sheep.ts`, `seeded(101 + i * 37)`): a rule, so hashing it would change the run files; left.
- Akershus keeps 11 pops of 5016 piece-frames where the street steps up the fortress (`midPlaced` in `alive/midground.ts`).
- Gamlebyen's night sky upright is as plain as before (16 %): the near clouds are not drawn at night and a grey cover made it plainer
  (`levels/gamlebyen.ts`, `skyBand`).
- Three single streams are left unhashed, where only their first number is biased (`starSheet` and `flakeSheet` in
  `alive/upright.ts`, `seeded(53)` in `render/backdrop.ts`).

## 8. The branch

(Filled in at the end.)
