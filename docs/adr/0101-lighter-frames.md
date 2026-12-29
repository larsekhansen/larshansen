# 0101. Lighter frames: the same pixels with less work, and what later drawing must keep for it

Decided 2026-12-23 by the order 122 implementer, on the lead's order (`docs/games/orders/122-lighter-frames.md`), from the aspect map's
T1 (performance) and issues #248 and #314 (item 4). Within [0036](0036-drawn-once-and-copied.md) (what never changes is drawn once;
pictures byte-identical), [0063](0063-depth-in-layers.md) (the depth canvases and their cost rule) and
[0072](0072-light-on-the-phone.md) (the ladder), which stand. Before and after: `apps/viking/tools/review/o122/`.

**Amended by [0126](0126-a-canvas-knows-where-it-is-drawn-on.md) (order 145):** a pass hazes, tints and copies no more of its canvas than something is drawn on, the
one over what stands there already too, which the page now lays together itself.

## Context

The upright frame on the Pi had grown with every layer of depth: 39 ms at order 80, the ten heaviest places 48.5 ms after order 121,
Nordmarka's middle 72 ms. Order 122 timed each drawer of `render` (`before.md`): Nordmarka's night was 20 to 52 ms of its frames, the
kit's pass after each layer (the haze, the night's tint, the lights, the copy onto the layer's canvas) 5.6 ms of an average frame, and
Østensjøvannet's sun about 1,850 lights a frame, one column wide.

## Decision

Each cut changes how a frame is drawn, never what: every picture byte-identical (the 85 places upright and on its side, order 78's
walk, the front page's 28), no canvas added.

1. **The night cuts only the lights that reach the screen** (`drawNight` in `render/night.ts`, `onScreen`, with two pixels to spare). A
   light wholly off the screen cuts the rows it crosses at the screen's edge, where a cut already is, and lightens no pixel on it, so
   leaving it out changes nothing; Nordmarka's `lights` gives all of its 80 to 140 every frame, and every row of the dark asked each.
   `culled.on = false` draws with all of them; `render/night.test.ts` compares the two pixel for pixel along the whole trail.
2. **A clear canvas is drawn straight onto** (`pass` in `render/light.ts`, asked for by `main.ts`'s `pass(..., clean)`). The kit's
   `pass` clears its scratch canvas, draws there, hazes and tints it, lights its windows and copies it onto the layer's canvas; onto a
   canvas that is still clear the copy is the scratch's own pixels (source-over onto nothing), so the same steps are done on the
   layer's canvas itself: a clear and a copy of the view fewer a pass. Used for the three far layers, the mid-ground's two and the
   street's backdrop (the street's first pass); the street's second and third passes, which go over what is already there, keep the
   kit's. Until the light file has come, every pass is the kit's (the same pixels).
3. **The same rectangles in fewer fills** where they never overlap: Nordmarka's dawn bands (`farRidges`) one rectangle a band, its
   ridge and spruce tops a colour set once each; Østensjøvannet's sun (`farShore`) a band's columns of one colour and height as one
   light, the disc's pieces of one colour as one. A see-through fill over two rectangles side by side is the same as over the two
   apart (each pixel gets one fill); a copy of a see-through piece is not (ADR 0036), so none is made.

## The rules that go with it

- **Nothing may draw on a far layer's canvas (0.12, 0.2, 0.4), the mid-ground's (0.6, 0.8) or the street's before its pass in a
  frame.** Those passes now draw on the canvas itself and assume it clear (`beginLayers` cleared it, or the ladder kept it and the
  pass is not made). A new drawing that must go under one of them goes inside its pass; a new pass onto a canvas that already holds
  this frame's drawing is the kit's (`clean` false).
- **A pass that leaves the target on its canvas** (the light file's) is followed by code that sets its own target before drawing
  (`pass` does, `drawBand` and `band` do); a new drawer between the far passes and the street's first must too.
- **The haze of a clean pass is the level's own air** (`air`); a pass with haze and no air is the kit's.
- **A level's `lights` (for its dark) may give every light it has**: the night leaves out what is off the screen. A light's reach is
  its widest ring or its rectangle; a new kind of light that reaches further than that must say so to `onScreen`.
- **Merging fills** is allowed only for rectangles on whole pixels that never overlap and share one colour and one way of being
  laid; a test or the pictures must prove it.

## Not done

- Far canvases kept from the last frame at the top rung (#248): their own time moves (clouds, water, smoke), and `?debug&perf` draws
  one still frame fifty times, so a keep would look free there and is not in play. Rung 2 keeps them (ADR 0072).
- The skirt into its layer's sheet once, the near bank once per view size, a smoke plume as one piece (#248): under a millisecond at
  the heaviest places, and the skirt's foot is see-through.
- `mix()` kept once a value: a kit change for every page; its share of a frame was not measured apart.

## Consequences

- On the Pi: `after.md` has the numbers (the ten heaviest upright, every place's change, on its side).
- Undo: cut 1, `culled.on = false` (or the `splice` line in `drawNight`); cut 2, `clean` false in `main.ts`'s `pass` (or the light
  file's `pass` gone); cut 3, each level's loop as it was (`git show` the order's commit).
