# 0066. Him larger on an upright phone: the view 216 art pixels wide at least, and a camera that keeps what can reach him in view

Decided 2026-12-13 by the order 84 implementer, on the planner's order (`docs/games/orders/84-him-on-an-upright-phone.md`), from the
aspect map's V4 and P6 (gaps G23, G38, G24, G40; issues #264, #268 to #271). Amends [0019](0019-the-view-on-an-upright-phone.md)
(the upright view's least width, 240 then). Within [0008](0008-hearts-lives-enemies-pits.md) (an enemy is seen for a second before it
can reach him), [0021](0021-the-upright-view-stands-him-two-thirds-down.md) (where he stands upright, unchanged) and
[0065](0065-the-moments.md) (the arenas), which stand. Before and after: `apps/viking/tools/review/o84/`.

## Context

The kit scales the art by a whole number of device pixels (`k`). The viking page asked for a view at least 240 art pixels wide upright
(0019). On the three phones the pictures now stand for, that gave `k` 4: him 14 art pixels tall, 18.7 CSS px on a 390 x 844 iPhone and
on a 360 x 800 Android at a pixel ratio of 3, 21.3 on a 412 x 915 Pixel at 2.625. Every picture tool took upright pictures at a ratio
of 1 until order 84 (#264), so nobody had seen this: they showed 391 art pixels across where the phone shows 294. The smallest tell, the
"!" over a thrower, was 6.7 CSS px wide.

0019 chose a wide view so that he sees what comes. Walked on the three phones along every level's route, it did not quite hold the
promise even so: 43 places (over the three phones) where something came within a tile of him less than a second after it came into
view, or a thrower threw less than a second after it came into view (the least, 39 steps). The kit's camera led him by 22 px, but at
a full run its ease lags his speed by 7.8 steps (16 px), so the lead nearly vanished; and a turn moved where it aimed by 44 px in a step.

## Decision

The view, the camera and the drawing are the page's. The rules, every box, timing and move, the run files and the maze are as they were.

**1. The view is at least 216 art pixels wide upright** (`MIN_WIDTH` in `apps/viking/src/view.ts`, passed to the kit's `openPage`).
216 is where a 360-wide phone at 3 (1080 device pixels) steps to `k` 5, and it is wide enough for him at the view's side (his middle
8 px in) and the furthest-reaching thrower at its reach (12 tiles, 192 px) with half its body, a pixel and its room (11 px): 211, with
5 px over for the camera's ease; 196 (`k` 6 on the iPhone) is not. Where the kit's `k` lands on the three phones:

| Phone | Upright before: `k`, view | Upright now | On its side (as before) |
|---|---|---|---|
| 390 x 844 at 3 (most iPhones) | 4, 294 x 634 | 5, 235 x 508 | 6, 423 x 196 |
| 360 x 800 at 3 (a common Android) | 4, 271 x 601 | 5, 217 x 481 | 5, 481 x 217 |
| 412 x 915 at 2.625 (a Pixel) | 4, 272 x 602 | 5, 218 x 482 | 5, 482 x 218 |

Him: 18.7 → 23.3 CSS px tall on the iPhone and the Android, 21.3 → 26.7 on the Pixel. The "!": 6.7 x 12 → 8.3 x 15 CSS px (7.6 x 13.7
→ 9.5 x 17.1 on the Pixel). Every figure grows by the same quarter. A phone whose `k` was already 5 or more upright (402 and 414 to 430
wide at 3) is as it was; 375 x 812 and 393 x 852 at 3 step as the iPhone does (226 and 237 across), 440 x 956 at 3 to 221. On its
side and on a desktop the height decides `k`, and nothing changes.

**2. The camera's lead** (`alive/lead.ts`, folded into the focus before the kit's `follow`; the kit's camera, and so the front page and
the maze, are not touched):
- the look ahead turns with him over 18 steps (0.3 s): on a turn at a full run the camera's speed changes by at most 1.15 px in a step,
  where the kit's changed by 5.46;
- a lead that grows with his speed, smoothed over a quarter of a second: his speed times the kit's lag (made up) and 12 steps more. At a
  full run the view leads him by 46 px, standing by 22 as before;
- what can reach him is kept wholly in view with him where both fit (`threats`): a thrower that could throw at him from where he is, and
  anything that moves and could reach him within a second (its speed, and his full run toward it if he faces it), eased in over the
  four tiles before it must be all there and asked for three tiles early; never so far that he is less than 8 px from the view's edge.
  Not while a boss's arena is framed (0065). *Amended by [0077](0077-every-fight-in-view.md) (order 95):* a mover counts his motion
  toward it in the last step (his run and what carries him), not his full run because he faces it; his room is 16 px while a threat is
  only easing in, the 8 once it must be all there; the threats come before the arena, which blends from where they left the view.

**3. The edge arrows** (order 23; `arrowFor` in `alive/lead.ts`, drawn by feel's file): a thrower's arrow stands while it could throw at
him within a second (its reach and a second of his run toward it), so its wind-up is told of where the narrow view cannot show it (12
tiles and a second of his run, 312 px, is wider than any upright view). His speed for the arrows is the lead's smoothed one (his own
dropped for a step on a landing and the arrow blinked). A flyer's arrow is as it was.

**4. Arenas upright** (`NARROW` in `alive/arena.ts`): on a view under 240 across, the room round him and the boss at the view's sides is
6 and 2 px (20 and 8 wider), so him and the boss fit one view as often as they can.

**5. ADR 0008's promise, tested on the three phones** (`game/frame.test.ts`, every level's route with the page's body and camera;
`alive/lead.test.ts`, the worst cases on a flat level: a full run at every kind of thing that can reach him, a thrower at every tenth
of its beat): anything that comes within a tile of him was in view a second or more before (or from his first step); a thrower that
throws at him is wholly in view as it throws and was told of (in view, or its arrow) for its wind-up's second.

## What it costs, measured

- **The promise.** Before (240, the kit's camera): 43 faults over the three phones, the least 39 steps. 216 with the kit's camera alone:
  117. 216 with this camera: 2, both one place: Akershus's brazier at column 58 after the cannon shoots him at it at 3.5 px a step,
  first in view 58 steps before he is within a tile of it on the 217 and 218 views (39 at 271 before; 60 on the iPhone). At 3.5 px a
  step a second ahead is 210 px, and with him in his room that asks for about 230 across; the test names it with its floor (`SHORT` in `game/frame.test.ts`). The least
  margins otherwise: 60 steps (the iPhone) for what came near, 61 for a throw (Vigelandsparken's ringer).
- **The bosses upright** (the share of the fight with the boss wholly in view; snappy body, the classic in brackets), on the iPhone, the
  Android and the Pixel: the troll 83, 79, 79 → 74, 71, 71 % (83, 78, 78 → 73, 70, 70); the plough 72, 67, 67 → 62, 59, 59 % (65, 59,
  59 → 53, 49, 49); the serpent 100 → 99, 98, 98 % (100 → 99, 97, 98); Loki 98 → 97 % (98 → 97, 96, 97). The troll's and the plough's
  fights are wider than the view; with the narrow room (4) the serpent and Loki are where they were. On its side the same as after
  order 83.
- **The pad.** Along every route on each phone, he and the ground ahead under a button at no step before or after; the view lifted for
  the pad at 85 % of the steps before and 82 % after, at most 69 → 70 CSS px.
- **The sky.** Upright on the iPhone, the share of the view under the bar in rows of one flat colour (orders 81 and 82's count,
  each level's start and middle): 20 % before, 17 % after on the mean; fewer art rows fill the same screen, and the street's band is
  a quarter taller in CSS px.

## Not chosen

- **Keeping 240.** Him 19 CSS px and the "!" 7 wide, found by where he stands; and the promise was not held at 240 either.
- **196 or less** (`k` 6 on the iPhone). The longest reach does not fit with him: a riveter could throw from off screen.
- **A rule that picks the largest `k` keeping the promise per phone** (232 would give the iPhone 235 and leave the Androids at 271).
  The arenas cost the same on the iPhone; the Androids, where him was smallest, would gain nothing.
- **A longer fixed look ahead.** It would show more ahead at a standstill too, and less behind; the lead that grows with his speed
  shows ahead what his speed brings, and the threats' framing does the rest.
- **Changing the throwers' reach.** The rules would differ from the run files (0019's reason stands).

## Consequences

- He is a quarter larger on most phones held upright; so is everything. The view shows less of a level: about 60 art px less across
  on the iPhone, 54 on the Androids.
- The camera moves more: it leans toward what can reach him and back. Whether that reads as care or as fidgeting needs a person with a
  phone (`o84/after.md`).
- The troll's and the plough's fights upright show the boss whole a tenth less of the time.
- The first script grew by 104 bytes (58,359 to 58,463 gzipped): `view.ts`. The lead, the threats and the arrows' rule are in feel's
  file.
- Undo in one line: `MIN_WIDTH = 240` in `apps/viking/src/view.ts` (and `NARROW.below = 0` in `alive/arena.ts`); the camera's lead,
  the two lines `focus.x += leadOf(...)` and `focus.facing = 0` in feel's `framing`; the threats kept in view, `threats(...)` there.
