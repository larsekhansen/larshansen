# 0103. A large piece is made as it comes into view, a strip at a time

Decided 2026-12-24 by the order 125 implementer, on the lead's order (`docs/games/orders/125-no-stall-at-first-sight.md`), from the aspect
map's T1. Within [0002](0002-code-drawn-pixels-no-asset-files.md) (drawn by code), [0036](0036-drawn-once-and-copied.md) (drawn once and copied),
[0063](0063-depth-in-layers.md) (the depth canvases), [0072](0072-light-on-the-phone.md) (the ladder), [0101](0101-lighter-frames.md) and
[0102](0102-light-that-falls.md) (light painted once into the pieces), which stand. Amends 0036: "drawn once" is no longer "drawn at once".
Before and after: `apps/viking/tools/review/o125/`.

## Context

What never changes is drawn once and copied (0036), and since order 124 the light is painted into it then too. So the first frame in which a
thing was seen paid for all of it: Fram's hall is 848 by 304 pixels and only 235 of its columns fit a phone, but the frame in which its first
column came in worked out all 848, one function call and one rectangle a pixel, then its light over all of them. A quarter of a second, at a
run. The measure we had (`glance/perf.ts`) draws a still place fifty times and takes the mean, so it never showed.

Read with Firefox's own profiler, the time went to three things: pixels nobody could see yet; the same thing worked out again for every
pixel (where a bed of rock lies in this column, whether any of three hundred holes in the leaves is here); and telling a canvas about one
pixel at a time, which costs far more than the pixel.

## Decision

**First cheaper, then only what is seen. Nothing is made ahead.**

1. **A piece wider than 32 columns is made in strips of 16 as they come into view** (`custom` and `drawProp`, `alive/ground.ts`). He runs two
   to four columns a frame, so a strip lasts several frames. The strip's light (0102) is painted from the plain piece a little further each
   way (the widest band and five), so it is what the whole piece's would be, to the pixel.
2. **A piece painted on a grid** (`prop`, `made`, `alive/props.ts`: the palace, the quarry, the ships and their halls) has its painter run for
   a stretch of about 96 columns at a time. Dots outside the stretch are dropped (`dot`, `box`), and a painter's own large loops keep to it
   (`g.from`, `g.to`).
   A wide sheet of light (0102: a wall's rake, leaf shade, fields) is painted in strips of 32 in the same way, when they are first copied
   (`need`, `alive/falling.ts`).
3. **Pixels are written, not painted**, where a colour is solid (`alive/pixels.ts`): the strips, small pieces and tiles, stonework, the water's textures, and what moves with its
   outline (one canvas a shape where there were four; the outline alone and the shape alone are made only when the dark first wants them).
   Colours one sees through are still painted, because a canvas keeps those multiplied and would round them otherwise.
4. **What every pixel asked is worked out once**: a crest or a bed once a column, a leaf's hole and a tree's shade marked once each, a net of
   light's points once each, a mixed colour once (`MIXED`), a colour's place in the ramp's space once (`ramp.ts`). A maker that works before
   it asks for its piece looks first whether the piece is there (`known`). A piece that is mostly nothing (stars, far snow) or one colour
   from a row down (a ridge's foot) says so, and is not asked pixel by pixel (`dots`, `solid`).
5. **Stonework is worked out a block at a time**, not a pixel (`stones`, `alive/ground.ts`).
6. **The water keeps 24 textures**, not every one it ever made. It made a new one for each height he stood at: on a wide window a visit to
   Rådhuset ended with 127 megapixels of them.

The kit has two new hooks, both unset unless a page sets them: `STONEWORK.square` and `MIXED.by` (`packages/pixelkit/src/paint.ts`). Only the
viking page does; the front page and the maze run the code they ran.

## What a level's author does for a large piece

- Use `prop` or `custom`. A piece asks nothing of you up to a few thousand pixels.
- **A painter only puts dots down, and the same ones each time.** It may be run several times, once a stretch. It takes no random number that
  goes on between runs, and never reads what it has painted.
- **`custom`'s function gives a pixel the same colour whatever was asked before.**
- A painter's loop over a whole wall, where each pixel is worked out, runs from `g.from` to `g.to`.
- Work out once, outside the loop, what depends on the column or the row alone.
- `game/making.test.ts` checks the first two for every piece on every route, and fails when a frame anywhere makes more than its share.
- `bun tools/first.ts <dist> --levels=<id>` says what a phone's browser takes, frame by frame.

## Tried or thought of, and not chosen

- **Making pieces ahead of him, on a budget of 2 ms a frame.** It needs a list of what is coming, and only the drawing knows it: the pieces
  are asked for deep in each level's own functions. Drawing the next view on a canvas nobody sees finds them, but costs a frame's drawing
  each time, more than the budget by itself. A list kept by hand for each level would go wrong the first time a level changed. Once strips
  were cheap enough to make in the frame that needs them, there was nothing left to make early.
- **Making the next level's first view while he stands at its door on the map.** This is what could still halve every way in (below). It has
  the same trouble, and it makes pieces for a door he may not take.
- **Narrower strips.** Eight columns made twice as many calls for the same pixels.
- **A smaller first picture that fills in.** He would see it. The order asks for the same pixels, and it is right to.

## Consequences

- On the Pi, over all seventeen routes both ways up, frames that held by more than 12 ms went from 143 to 58, the worst from 242 ms to 25
  (`apps/viking/tools/review/o125/after.md`). What is left is mostly several small pieces in one frame, and painters whose code is cold.
- The way in to a level is cheaper but is still made in one frame: all of a first view is new at once, and no part of it can wait without
  being seen to. What it reaches at each level is in `after.md`.
- A large piece has no runs of colour to read any more on a page (`Piece.runs` is empty). Where there is no page (the tests, the tools) pieces
  are whole, as before.
- The pictures are the same to the pixel, and one old accident is kept on purpose: a cloud of 46 columns is drawn with room for 80, and the
  light at its end is worked out from the room.
