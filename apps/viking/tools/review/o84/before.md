# Order 84: before

What an upright phone showed of the game on `origin/main` (cba28e3, order 83), measured from pictures taken as each phone takes them
(`tools/shots.ts --phone=`, order 84's first commit, #264) and from the page's own camera stepped along every level's route. The
pictures: `~/.cache/claude-scratch-larshansen/o84/shots/before/<phone>/` (each level's start and middle, each boss's fight at 100 and
200 frames after it wakes, the encore; upright and on its side). The scripts are in `o84/bin/` beside them.

## The phones

`k` is the device pixels to an art pixel, a whole number; the view is the screen's device pixels over `k`, plus one (`viewFor` in the
kit's `stage.ts`). Upright the viking page asked for at least 240 art pixels across (ADR 0019); on its side the height decides `k`.

| Phone | Upright: `k`, view (CSS px an art px) | On its side |
|---|---|---|
| iPhone 390 x 844 at 3 (most iPhones, 12 to 16) | 4, 294 x 634 (1.333) | 6, 423 x 196 (2.0) |
| Android 360 x 800 at 3 (a common Android) | 4, 271 x 601 (1.333) | 5, 481 x 217 (1.667) |
| Pixel 412 x 915 at 2.625 | 4, 272 x 602 (1.524) | 5, 482 x 218 (1.905) |

Every upright picture the tools took before order 84 was at a pixel ratio of 1: at 390 x 844 that shows 391 art pixels across, a
third more of a level than the iPhone (#264). Order 51's walk, every round's contact sheets and LEVELS.html's upright pictures are of
that wider view.

## Sizes on the phones (G40)

As drawn, with each figure's outline, in CSS px (the art pixels times the phone's CSS px an art px). Him upright: 12 x 18.7 on the
iPhone and the Android, 13.7 x 21.3 on the Pixel (2.2 % of the iPhone's height). On its side the iPhone draws him 18 x 28.

| What | Art px | iPhone | Android | Pixel |
|---|---|---|---|---|
| him, standing | 9 x 14 | 12.0 x 18.7 | 12.0 x 18.7 | 13.7 x 21.3 |
| skilling (a coin) | 5 x 5 | 6.7 x 6.7 | 6.7 x 6.7 | 7.6 x 7.6 |
| Vigelandsparken's shot | 6 x 6 | 8.0 x 8.0 | 8.0 x 8.0 | 9.1 x 9.1 |
| Østensjøvannet's shot | 15 x 7 | 20.0 x 9.3 | 20.0 x 9.3 | 22.9 x 10.7 |
| Bjørvika's shot (a rivet) | 7 x 4 | 9.3 x 5.3 | 9.3 x 5.3 | 10.7 x 6.1 |
| Gamlebyen's shot (an arrow) | 11 x 5 | 14.7 x 6.7 | 14.7 x 6.7 | 16.8 x 7.6 |
| the serpent's ball | 18 x 8 | 24.0 x 10.7 | 24.0 x 10.7 | 27.4 x 12.2 |
| line 1's snowball | 6 x 6 | 8.0 x 8.0 | 8.0 x 8.0 | 9.1 x 9.1 |
| pigeon | 15 x 11 | 20.0 x 14.7 | 20.0 x 14.7 | 22.9 x 16.8 |
| gull, crow, wasp, bat (each) | 19 x 9 | 25.3 x 12.0 | 25.3 x 12.0 | 29.0 x 13.7 |
| rat | 24 x 9 | 32.0 x 12.0 | 32.0 x 12.0 | 36.6 x 13.7 |
| brazier | 15 x 15 | 20.0 x 20.0 | 20.0 x 20.0 | 22.9 x 22.9 |
| guard | 13 x 18 | 17.3 x 24.0 | 17.3 x 24.0 | 19.8 x 27.4 |
| gull (thrower) | 14 x 15 | 18.7 x 20.0 | 18.7 x 20.0 | 21.3 x 22.9 |
| scooter, bicycle | 20 x 15 | 26.7 x 20.0 | 26.7 x 20.0 | 30.5 x 22.9 |
| balloons | 14 x 11 | 18.7 x 14.7 | 18.7 x 14.7 | 21.3 x 16.8 |
| hot dog | 27 x 16 | 36.0 x 21.3 | 36.0 x 21.3 | 41.1 x 24.4 |
| kid (thrower) | 11 x 20 | 14.7 x 26.7 | 14.7 x 26.7 | 16.8 x 30.5 |
| fox | 18 x 14 | 24.0 x 18.7 | 24.0 x 18.7 | 27.4 x 21.3 |
| grill | 17 x 16 | 22.7 x 21.3 | 22.7 x 21.3 | 25.9 x 24.4 |
| hare, trolley, crab (the cat 16 wide: 21.3, 24.4 on the Pixel) | 17 x 14 | 22.7 x 18.7 | 22.7 x 18.7 | 25.9 x 21.3 |
| salmon (waiting) | 16 x 5 | 21.3 x 6.7 | 21.3 x 6.7 | 24.4 x 7.6 |
| duck | 16 x 10 | 21.3 x 13.3 | 21.3 x 13.3 | 24.4 x 15.2 |
| hedgehog | 17 x 10 | 22.7 x 13.3 | 22.7 x 13.3 | 25.9 x 15.2 |
| owl | 22 x 12 | 29.3 x 16.0 | 29.3 x 16.0 | 33.5 x 18.3 |
| squirrel | 18 x 19 | 24.0 x 25.3 | 24.0 x 25.3 | 27.4 x 29.0 |
| anthill | 20 x 12 | 26.7 x 16.0 | 26.7 x 16.0 | 30.5 x 18.3 |
| pigeon in flight | 19 x 8 | 25.3 x 10.7 | 25.3 x 10.7 | 29.0 x 12.2 |
| track rat (waiting) | 7 x 5 | 9.3 x 6.7 | 9.3 x 6.7 | 10.7 x 7.6 |
| umbrella | 17 x 12 | 22.7 x 16.0 | 22.7 x 16.0 | 25.9 x 18.3 |
| magpie | 20 x 13 | 26.7 x 17.3 | 26.7 x 17.3 | 30.5 x 19.8 |
| penguin | 12 x 14 | 16.0 x 18.7 | 16.0 x 18.7 | 18.3 x 21.3 |
| slinger (thrower), archer (thrower) | 13 x 18, 13 x 16 | 17.3 x 24.0, 17.3 x 21.3 | the same | 19.8 x 27.4, 19.8 x 24.4 |
| statue, bronze | 12 x 18, 12 x 20 | 16.0 x 24.0, 16.0 x 26.7 | the same | 18.3 x 27.4, 18.3 x 30.5 |
| boy (waiting) | 12 x 19 | 16.0 x 25.3 | 16.0 x 25.3 | 18.3 x 29.0 |
| ringer (thrower) | 16 x 68 | 21.3 x 90.7 | 21.3 x 90.7 | 24.4 x 103.6 |
| sledger | 21 x 17 | 28.0 x 22.7 | 28.0 x 22.7 | 32.0 x 25.9 |
| swan | 29 x 14 | 38.7 x 18.7 | 38.7 x 18.7 | 44.2 x 21.3 |
| coot | 15 x 12 | 20.0 x 16.0 | 20.0 x 16.0 | 22.9 x 18.3 |
| nester (thrower) | 18 x 20 | 24.0 x 26.7 | 24.0 x 26.7 | 27.4 x 30.5 |
| forklift | 15 x 11 | 20.0 x 14.7 | 20.0 x 14.7 | 22.9 x 16.8 |
| riveter (thrower) | 12 x 16 | 16.0 x 21.3 | 16.0 x 21.3 | 18.3 x 24.4 |
| guard (the bishop's), goose | 16 x 12 | 21.3 x 16.0 | 21.3 x 16.0 | 24.4 x 18.3 |
| dog | 19 x 12 | 25.3 x 16.0 | 25.3 x 16.0 | 29.0 x 18.3 |
| the troll (asleep) | 34 x 24 | 45.3 x 32.0 | 45.3 x 32.0 | 51.8 x 36.6 |
| the plough (parked) | 80 x 57 | 106.7 x 76.0 | 106.7 x 76.0 | 121.9 x 86.9 |
| the serpent (its ring of foam) | 86 x 16 | 114.7 x 21.3 | 114.7 x 21.3 | 131.0 x 24.4 |
| Loki, glammed | 20 x 41 | 26.7 x 54.7 | 26.7 x 54.7 | 30.5 x 62.5 |
| the "!" over a thrower or a boss (red, with its dark edge) | 5 x 9 | 6.7 x 12.0 | 6.7 x 12.0 | 7.6 x 13.7 |
| the edge arrow (red, with its dark edge) | 6 x 9 | 8.0 x 12.0 | 8.0 x 12.0 | 9.1 x 13.7 |

Under 16 CSS px on its smaller side on the iPhone and the Android: 24 of them. Him (12 across); the skilling (6.7); every thrown thing
(the rivet 5.3, the arrow 6.7, the snowball and Vigelandsparken's shot 8.0, Østensjøvannet's 9.3, the serpent's ball 10.7); the
salmon waiting in the river (6.7 high); the pigeon, the balloons and the kid (14.7 high or wide); the gull, rat, crow, wasp and bat (12.0 high); the duck and the
hedgehog (13.3); the pigeon in flight (10.7); the track rat (6.7); the forklift (14.7); and the two tells: the "!" (6.7 wide) and the
edge arrow (8.0 wide). Measured: `o84/bin/sizetable.py` (the frames as `render/` draws them, their outline counted).

## Finding him (G38)

On the iPhone upright, each level's start and middle by day (34 pictures, `shots/before/iphone/`; his surroundings cropped at three
times: `o84/work/findhim-before-iphone.png`). `findhim.py` finds his tunic's exact blues and asks how far the nearest pixel elsewhere
of his tunic's or skin's colours lies (within 10 in Lab):
- **None of his colours** anywhere else on 25 of the 34. Far off on 7: Akerselva's middle (182 CSS px), Ekeberg's start (176),
  Korketrekkeren's start (169), Nordmarka's start (216) and middle (80), Østensjøvannet's start (157), Stortinget's start (49).
- **Close on 2**: Slottet's start and middle, the 17 May crowd round him (5 and 6 CSS px; 65 and 89 pixels of skin within 30).
- **Where he stands on the screen**: the same spot on every picture but three, x 159 (or 88 at a level's start, the map's edge) and
  y 553 of 844. Akershus's middle (on the wall, y 411), Bjørvika's middle (y 462) and Korketrekkeren's middle (on the sledge, x 50).

He is found by where he stands, not by his shape: he is never anywhere else, and he is a 12 x 19 CSS px figure in a 390 x 844 screen.
In the crops he reads as a figure (helmet, tunic, legs) only against plain ground; against Slottet's crowd (figures his size, in
colours near his), Holmenkollen's snow trees and the encore's sequins he is a speck among specks. By day he has no rim; the dark
outline he has after dusk is the only edge he gets.

The encore by day (`work/encore-before.png`): the stage's backdrop glitters with sequins at about one in nine art pixels on its crests,
down to the stage floor; he is lost in them at the stage's left.

## What the narrow view must show (ADR 0008)

The promise: anything that can reach him is seen a second before it can, and nothing is thrown at him from off screen. Walked with
the page's own camera along every level's snappy route on each phone upright (`o84/bin/promise.ts`, from `game/framewalk.ts`'s
`promiseWalk`): anything that comes within a tile of him must have been in view (its middle, under the bar) 60 steps before, or from
his first step; a thrower that throws must be wholly in view as it throws, and told of (in view, or its edge arrow) for its wind-up.

Before, at 240 with the kit's camera: **43 faults** over the three phones (the iPhone 11, the Android and the Pixel 16 each). The least: 39 steps (Akershus's brazier
after the cannon, on the Android and the Pixel; the Korketrekkeren kid's throw at step 74, all three). Per level: Akershus 7, Bjørvika
9, Korketrekkeren 6, Akerselva 5, Slottet, Holmenkollen, Nordmarka and Vigelandsparken 3, Stortinget and Ekeberg 2; the rest none.

The kit's camera leads him by 22 px in the way he faces, and eases with a time constant of 130 ms: at his full run (2.0 px a step, the
snappy body) it lags 7.8 steps behind, 16 px, so it leads by 6. A turn moves its aim 44 px in a step.

## The bosses, the sky and the pad

- **The bosses' fights upright** (`o84/bin/fight.ts`, order 83's, at the phones' own views): the share of the fight with the boss wholly
  in view, the iPhone, the Android and the Pixel. The troll 83, 79, 79 %; the plough 72, 67, 67 %; the serpent 100 %; Loki 98 %
  (snappy). On its side the plough stands under the pad's Jump and Dash in about a third of its fight (clear of the pad 68 %, the
  classic body 61 %, on the iPhone).
- **The empty sky upright** (`skyshare.py`, orders 81 and 82's count, on the iPhone): 20 % of the view under the bar on the mean of the
  34 pictures; Holmenkollen the most (37 %), Rådhuset's rain the least (2 %).
- **The pad**: along every route on each phone upright, he and the ground ahead under a button at no step; the view lifted for the pad
  at 85 % of the steps, at most 69 CSS px.
