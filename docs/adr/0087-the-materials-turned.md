# 0087. The materials, turned: value steps where a hue cannot turn, Ekeberg's woods in crowns, Korketrekkeren's snow carried down, a near-black is not loud

Decided 2026-12-19 by the order 105 implementer, on the lead's order (`docs/games/orders/105-the-materials-turned.md`), from the aspect
map's V2 (V2.2, V2.4), issues #303 (items 1 and 3), #369 (its second half) and #371 (items 1, 2 and 4). Amends
[0070](0070-the-craft-of-the-pixels.md) (the materials that could not turn; the trees near the lane) and
[0086](0086-the-grain-of-things.md) (Korketrekkeren's snow; the loud-view measure). Within [0002](0002-code-drawn-pixels-no-asset-files.md),
[0036](0036-drawn-once-and-copied.md), [0039](0039-colour-says-what-a-thing-is.md) (the order-26 ratchet not loosened),
[0063](0063-depth-in-layers.md) (the cost rule) and [0072](0072-light-on-the-phone.md) (the quality ladder), which stand. Before and
after: `apps/viking/tools/review/o105/`.

## Context

Order 88 turned the five most-seen materials' ramps (warm toward the light, cool into shade). Brick, marble, the props' wood, the sand
band, the water's shade and stone's light kept one-hue ramps: every hue turn came within the order-26 ratchet of a coin's copper, an
enemy's red or his blue (`kept`, `ROLE_GUARD`). Ekeberg's far trees and its quarry birch were still ellipses of rows, every frame.
Korketrekkeren's snow under the run was the slope's colour with three lines of shade, 54 % of its cells plain (60 % at a glance), the
plainest ground of any level. `behind.ts` counted Nordmarka's near-black night as saturated: 19 loud views where the eye sees 1.

## Decision

1. **Value steps where a hue cannot turn** (`held` and `valued` in `alive/ramp.ts`). A material whose ramp cannot turn gets a lighter or
   darker tone at its own hue instead, drawn back toward the tone it steps from until it is no nearer any role's colours (`ROLE_ALL`:
   `ROLE_GUARD`'s roles, the enemies' neons and the warning red) than the nearest of the material's own tones (its ramp and its kerb)
   already stands. So a new tone stays within what the material paints, which the ratchet has measured in every level it is drawn in.
   `kept`'s rule (no nearer than the tone it replaces, or `FAR`) is not changed; `FAR` is the farthest any level stood and refuses every
   lighter tone, which is why order 88 found no room.
   - *Brick*: a lit tone (6 L* over its face, chroma x0.8, held): each brick's top lit, its right end in shade over the mortar's dark
     line (`Grain.brick`); one brick in twenty lighter. Rådhuset's walls read in courses.
   - *Marble*: its slabs bevelled as order 88 bevelled stone (lit top and left, shaded foot and right; it was `flat`), its vein soft
     (broken now and then). Its shade cannot turn cool (an enemy's mint) and needs no new tone.
   - *Stone's light*: dressed blocks (`catches`: blocks not flat, not fine, not brick, courses 6 px or more) get a fifth tone, 5 L* over
     their light, held; it lies where the lit top meets the lit side. Only where the material's own tones leave room (the quay's granite,
     whose kerb is lighter); a level's stone with no lighter tone of its own keeps four.
   - *The water's shade*: a darker band right under the lit top of the water's surface tile, broken where a fleck of light catches it.
   - *The sand band*: ripples the wind laid, a short ridge lit along its top over its shade, every eight pixels.
   - *The props' wood*: not reached (see `o105/after.md`).
2. **Ekeberg's woods** (`levels/ekeberg.ts`, `midOaks`, `quarry`). Each oak on the evening hillside at depth 0.2 is a crown of clumps
   (`alive/crown.ts`) in a five-tone ramp round the oak's green a third of the way to the ridge (`OAK`), drawn once and copied (27 crowns
   by radius and seed, both rows); a farther row between them, hazier (`OAK_BACK`), closes the gaps into a wood and is dropped on the quality
   ladder's first rung down. The quarry's birch is a crown in the kit's birch leaves' ramp. Fewer draws than the rows they replace.
3. **Korketrekkeren's snow** (`levels/korketrekkeren.ts`, `bodyAt`). Under each ledge of the run, one copy of a strip a ledge wide
   (`SEG`) and 260 tall, one of `BODY_PERIOD` (96) along the run: wind-packed layers (a crust lit along its top over a line of shade,
   broken), the shade coming in clods wider than tall from 26 px down and the dusk's cool blue under that (`SNOW_DOWN`, every tone one
   the level paints), and marks of its own placed along the period: a buried stone's hump under its lit cap, a drift's edge, an old ski
   track's two lines, a spruce twig. It replaces two rectangles a ledge and two every two pixels: fewer draws.
4. **A near-black is not loud** (`tools/glance/behind.ts`). A colour darker than a value of 0.25 (HSV) counts as unsaturated; the
   tool prints the loud views with that floor and without it; `--plain` stays.
5. **The sky a level paints is sky to the depth check** (the lead, at review). `Art.farSky` (`levels/types.ts`) names the colours a
   level paints as sky in its far layer (Ekeberg: the Scream's bands, `HILL.bands`); `render/depthcheck.ts` leaves them open, so the
   sky seen between a band and the ridge under it counts as sky, not as a hole. Without it the farther row of oaks (point 2), which
   covers that sky at rest, made the mirrored walk report a hole at Ekeberg's lowest camera that a player sees as sky.

## Consequences

- See `o105/after.md` for the measures: the ramps, the plainness, the loud views, the colour tests, draws and frame time.
- The colour tests pass as they are: no threshold was moved.
- The front page is untouched: nothing in the kit changed.

## Undo

- Brick: `BRICKS` back to `[..., BRICK.red, BRICK.red]` and `flat: true`; the `g.brick` branch out of `blocks`.
- Marble: `flat: true` back on `MARBLE`; the vein's `hash(v, x, cy, 17)` out.
- Stone: `toned`'s `catches` step and the `t = 4` line in `blocks` out.
- Water: `y === 1` back to `FACE` with its flecks (`alive/water.ts`).
- The depth check's sky: `farSky` out of `Art` and Ekeberg's art, `coverage`'s `sky` and its check out of `render/depthcheck.ts`.
- Sand: the two ripple lines out of `earth`'s `"sand"` case.
- Ekeberg: `midOaks`' loop and `quarry`'s birch back to `d26390c`'s ellipses.
- Korketrekkeren: `theRun`'s `drawProp(custom("kt-body ..."))` back to the two rectangles and the loop of lines.
- The tool: `FLOOR` out of `behind.ts`.
