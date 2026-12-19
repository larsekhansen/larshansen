# 0086. The grain of things: the ground under the lane carries its material down, walls never show one face twice side by side, nothing shows under a deck

Decided 2026-12-19 by the order 104 implementer, on the lead's order (`docs/games/orders/104-the-grain-of-things.md`), from the aspect
map's V2 (V2.2, V2.4), issues #303 (items 1, 2, 5) and #367 (item 3). Amends [0070](0070-the-craft-of-the-pixels.md) (the deep earth,
the brick's and marble's value steps), [0049](0049-the-ground-is-textured.md) (four variants become eight for walls and deep earth) and
[0085](0085-the-depth-between.md) (what stands behind a deck). Within [0002](0002-code-drawn-pixels-no-asset-files.md),
[0036](0036-drawn-once-and-copied.md), [0039](0039-colour-says-what-a-thing-is.md) (the order-26 ratchet not loosened) and
[0063](0063-depth-in-layers.md) (the cost rule), which stand. Before and after: `apps/viking/tools/review/o104/`.

## Context

Looking at order 103's pictures on a phone on its side, the plainest thing on screen was the ground under the lane: wide areas of one
colour with a speckle, a fifth to a third of the picture. Stone walls used four variants, so a wide wall showed the same face side by
side (125 such pairs in one view at Rådhuset). On Gamlebyen's quay of planks at night the layer between's lamp post and a tree's trunk,
and a house, showed their feet through the gap under the deck, standing in the water. `behind.ts` measured Gamle Oslo without its
night.

## Decision

1. **Nothing under a deck** (#367 item 3). The street's line knows where it is a deck over water or a gap (`deckAt`, `alive/rise.ts`:
   its top tile solid with water or nothing under it). A piece of the mid-ground's rows or the layer between standing behind one is cut
   `UNDER_DECK` (4) px under the deck's own top (`surfaceAt`; the street's line is eased over a lower quay or the water beside a deck
   and may lie under it) or the street's line where higher (`deckCut`, `alive/midground.ts`), moved by the layer's share of the rise so
   it falls there on the screen (`cutRow`, `cutAbove`); the deck's own five rows of planks hide the cut. Sunk pieces and windows lit
   after dusk are cut there too. Not chosen: placing none there. It took Gamlebyen from 9 speeds across most of its route to 5
   (`alive/speeds.test.ts`), the quay being most of the level. Held by `alive/between.test.ts`: no pixel of the layer between under the
   deck's planks where the lane's ground is not solid, in every level.
2. **The ground under the lane** (`alive/ground.ts`, `deepEarth`, `deepMarks`). Earth under its top tile darkens the way a cut bank does:
   its shade comes in clods (a coarse noise, two to four pixels a clod) from the second tile down until it is about two thirds of it by
   the fourth (clods of its face stay, so it carries its grain down), and the deepest tone comes into the shade under that. Darker by
   lightness (L*), not by a ramp's order (Nordmarka's forest floor lists a lighter tone second). Its strata go on, fainter; roots under
   the top, a seam of darker earth now and then, stones and pebbles as before; sand gets ripples (a tone down, lit a tone up on their
   upper side) and a shell. Every mark is one tone from what is round it. The top tile (depth 0) is as it was, so the lane's top two
   rows are unchanged and stay the strongest line. A level's own earth and concrete are told their depth by `tile()` as the shared
   ground is (they were all drawn as a top tile's), six deep (three until now).
3. **No wall repeats** (#303 item 2). Blocks (every wall: quay, fortress, marble, brick, setts, slabs and the levels' own) and earth
   under its top are drawn in eight variants: the even columns' four and the odd columns' four, so two side by side are never the same
   face. A water stain on two of the eight, a crack on two. Still drawn once and copied: one copy a tile as before; more pieces on the
   sheets.
4. **The loud views with the night** (#303 item 5). `tools/glance/behind.ts` tints the street's layer for the level's hour and lays a
   level's own dark over it, as the page does.

## Measures

- `tools/glance/plain.ts`: the share of 8 x 8 cells under the lane that are plain, at each picture's own place on its side. Two bars:
  one colour on 62 of 64 pixels (the order's), and one colour on 56 of 64 ("plain at a glance", a speckle over a flat fill).
- `tools/glance/repeat.ts`: identical faces side by side in a view of 30 by 15 tiles.

## Consequences

- Every level's picture under the lane changes; the lane's top tile does not. The front page is untouched (the kit is not changed).
- The colour tests pass unloosened: every tone is one a material already had.
- Korketrekkeren's snow under the run is the level's own drawing, in rectangles every frame, and was not given marks here (each would
  be a draw a frame): it stays the plainest (`o104/after.md`).

## Undo

- The deck: `deckCut` returning `undefined` (`alive/midground.ts`).
- The deep earth: `earth()`'s `k.depth >= 1` branch and `deepMarks` out; `DEPTHS` 3 and `tile()`'s depth line out (`alive/ground.ts`).
- The walls: `piece()`'s `v` back to `Math.floor(hash(c, r, 7) * 4)`, the stain out, the crack on `v === 3` alone.
- The tool: `behind.ts --plain`.
