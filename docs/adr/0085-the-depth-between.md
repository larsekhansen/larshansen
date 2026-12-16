# 0085. The depth between: a layer of each place's own things at 0.8 and 0.9 of the camera, a farther mid-ground row at 0.5, the speeds counted and held

Decided 2026-12-16 by the order 103 implementer, on the lead's order (`docs/games/orders/103-the-depth-between.md`), from the aspect map's
V5.1, V5.3 and V5.6 (gap G42's remainder, #365) and #338 item 1. Amends [0063](0063-depth-in-layers.md) (six depth canvases become seven;
its cost and reduced-motion rules stand and are kept) and touches [0078](0078-a-sky-never-empty.md) (the night's eye count printed and
held). Within [0002](0002-code-drawn-pixels-no-asset-files.md), [0036](0036-drawn-once-and-copied.md), [0044](0044-paint-says-where-to-go.md)
and [0072](0072-light-on-the-phone.md), which stand. Before and after: `apps/viking/tools/review/o103/`.

## Context

Between the mid-ground at 0.6 and the lane there was nothing but motes (0.85). Speeds were counted only in order 81's after.md. Lars
named Silksong's parallax as what he loves most in it.

## Decision

1. **The speeds counted** (`alive/speedcount.ts`, `alive/speeds.test.ts`). What moves at a speed of its own asks `sped(f)`
   (`alive/speeds.ts`; always true on the page) before it is drawn: `spedX`, a receding plane (one plane, one speed), the air's mist,
   flocks, far smoke and motes, the tall sky's pieces. The test draws every canvas as the page does at twelve places of each route, on
   its side (844 x 390) and upright (390 x 844), then one speed at a time, and counts a speed where 16 pixels or more show that nothing
   nearer covers. The kit's own sky is not counted (order 81's rule); the things in front (1.75) count where one is on the screen. Each
   level is held at its count after this order, anywhere and across most of its route (half its places or more).
2. **The layer between** (`alive/between.ts`, `Art.between`). A seventh depth canvas at **0.8** (main.ts: the mid-ground's pass in a
   loop over 0.6 and 0.8; 10 bytes of the first script), and a few nearer pieces at **0.9** on it (`near`, by `spedX`). Lamp posts
   (lit after dusk), trunks, birches, spruces, railings, fences, masts, bollards, columns, walls, reeds, flags, light towers and posts,
   each level its own (data in its file; Langkaia's in feel's). They stand on the street's line with their feet run 12 px under it
   (more than the fifth of a 32 px rise the vertical share moves them), never over a pit, on water (but masts, posts and reeds) or
   behind a ledge's paint at the street's height, sinking as they near one (the mid-ground's `clearance`). Hazed at 0.35 of the near
   layer's haze toward the far air. Dropped at rung 0 with the mid-ground (its canvas hidden); with reduced motion at the ground's speed
   and no vertical share, as every layer. Behind the street's canvas, so behind his backdrop (`art.back`) and never over him.
3. **A farther mid-ground row** (`Midground.farther`, 0.5 on the mid-ground's canvas, a fifth smaller): Akershus, Holmenkollen,
   Gamlebyen and Stortinget, where speeds were fewest.
4. **The night** (#338): Slottet's and Østensjøvannet's tall sky after dark lit from under by the town's glow; the eye's count at night
   printed by the upright test and held where it was 30 % or more (the order's 25 % not reached: `o103/after.md`).

## Cost

One more canvas composed a frame; the layer a copy a piece (two to five on a screen). Measured in `o103/after.md` (ADR 0063's rule).

## Not chosen

- **The layer in front of the street's backdrop** (Stortinget's station wall, Slottet's facades): occlusion would say nearer than the
  lane's wall while the speed says farther. Where the backdrop covers, the layer shows in its gaps, as the mid-ground does.
- **Pieces standing on the line he walks** where the route climbs (Akershus's walls): the layer stands on the street's line, as the
  mid-ground; where he is high over it, it is under the view.

## Consequences

- Every level's picture changes behind the lane; the front page is untouched (`openPage` takes the page's factors).
- Undo: drop `0.8` from `openPage` and the loop in main.ts (and from `light.ts`'s list); a level's `between:` or `farther:` for one level.
