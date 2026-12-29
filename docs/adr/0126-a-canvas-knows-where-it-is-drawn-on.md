# 0126. A canvas knows where it is drawn on

Decided 2026-12-29 by the order 145 implementer, on the lead's order (`docs/games/orders/145-as-light-as-before.md`), from the aspect map's T1.
Within [0036](0036-drawn-once-and-copied.md) and [0101](0101-lighter-frames.md), which stand. Amends 0101: the page lays all its passes together itself, also
the one over what stands there already. Before and after: `apps/viking/tools/review/o145/`.

## Context

A frame lays seven layers together, and hazed, tinted and copied every one of them whole: hills along the foot of the view, with sky over them, cost as
much as a wall. And of the 800 to 3,200 pieces and rectangles the levels drew in a frame, in the worst more than half fell beside the view: a wall's merlons along
the whole of Akershus, a ship behind him.

## Decision

**Every layer but the two farthest, and the kit's spare canvas, note the box of what is drawn on them, as it is drawn** (`watch`,
`apps/viking/src/alive/drawnon.ts`). Then

- a pass hazes and tints that box, and copies it (`pass` and `passOver` in `render/light.ts`); `over`, `lay` and `across` (`alive/falling.ts`) go no further when
  they lie on what stands there;
- what falls wholly beside the canvas is not drawn, and `R` does not even choose its colour.

**All of these do nothing to a pixel nobody has drawn on, so no pixel changes.** That is the whole of the reasoning, and what a later change must hold to: a way
of laying that does something to an empty pixel (`source-over` with a sheet, `destination-over`) is not to be held to the box.

A path, a stroke and a line of text count as the whole canvas, and so does anything drawn aslant: what has no plain box is never guessed at. A canvas nobody
watches is wholly drawn on, and the two farthest layers (0.12 and 0.2) are not watched: hills right across the view, laid in single columns (2,234 rectangles in one frame
at Ekeberg), each of which would be noted and none of which is beside the view. So a mistake here costs time, and not a hole.

The kit has one opt-in, unset on the front page and in the maze: `WATCHED.fill` (`paint.ts`); and `Stage` names its spare canvas.

## What whoever draws must do

Nothing. It is worth knowing that a stroke or a line of text on a far layer costs that layer its box.

## Tried or thought of, and not chosen

- **Each level culling its own** (`seen`). It is still right where a loop is long and each thing in it dear (Slottet's parade); but sixteen files had forgotten it somewhere.
- **A box a band of rows,** or cells: closer, for snow and for words at both ends of the view. More to keep than it saves here.
- **Pieces saying where they drew** (`marks`, order 141, for two levels' near layer): taken out again. This does it for all layers, and nobody has to say.
- **Wiping only the box.** It is less to wipe, and it made the frame *slower*: 1.4 ms on the canvas of the words, 0.5 ms on the sky's. A canvas that has been shown is still
  held by the browser as it was shown. Told to wipe it whole, it throws the old picture away; told to wipe a part, it must first copy all of it. (This is the likeliest reason,
  not one read in Firefox's source. The slowness was measured, and went with the change back.)
- **All seven layers watched.** The farthest layer (0.12) was dearer than on main in fifteen of seventeen levels both ways up: 0.5 ms on the mean upright, 1.0 on its side, where the
  view is nearly twice as wide, and 3.6 at Ekeberg there. With the next (0.2) it took back more than half of what the rest had saved on its side.
- **The canvas of the words watched too:** 0.05 to 0.4 ms a frame, less than one run differs from the next.
- **A veil over everything (a gift's moment, 30 ms a frame) blended only in the box and laid under the nothing round it.** On a bench a third of the work, the same pixels; in the
  game nothing at all, for there is always something at both ends of the view, and one box round it is the view.
- **The sky's colours kept on a canvas while the horizon stands still:** on a bench 1.0 to 0.2 ms, in the game 0.3 of a frame's 27. Not worth a hook in the kit and a canvas.

## Consequences

- Played through, all seventeen levels, the mean frame is 26.3 ms upright where main's is 29.1 and it was 29.3 before the dressing; on its side 26.7, 28.2 and 26.9. (With ADR 0125 and Slottet's
  parade drawn where he sees it, which are in the same change.)
- At 29 still places, upright, the mean frame was 20.9 ms where main's was 25.7. The same build without the box took 23.7, and without the leaving out of what is beside the view 23.0:
  about 2.8 and 2.1 ms each. In play, leaving out the second alone cost 2.6 ms at Langkaia, 3.8 at Akershus, 1.2 at Holmenkollen and 2.0 in Nordmarka. (Both timed before the
  two farthest layers were let off.)
- Every rectangle and copy on a watched layer costs a little more, for it is noted. Where a layer is hills across the whole view, that is all it gets: see "All seven layers watched" above.
- The first script is 56 bytes larger, gzipped. No canvas was added.
- On a phone with a graphics chip the haze over a whole canvas costs next to nothing, and only the drawing left out counts there. Nobody has timed that.

To undo: the block `if (kit !== watched)` in `render/light.ts`; the kit's own pass is then back, and every canvas counts as drawn on all over.
