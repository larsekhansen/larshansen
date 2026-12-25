# 0102. Light that falls: a place's sun, moon and lamps lie on what stands in them

Decided 2026-12-23 by the order 124 implementer, on the lead's order (`docs/games/orders/124-light-that-falls.md`), from the aspect
map's V3 (light, colour and mood). Within [0002](0002-code-drawn-pixels-no-asset-files.md) (drawn by code), [0036](0036-drawn-once-and-copied.md) (drawn
once and copied), [0044](0044-paint-says-where-to-go.md) (what each colour means), [0063](0063-depth-in-layers.md) (the depth canvases),
[0072](0072-light-on-the-phone.md) (the ladder) and [0098](0098-fair-warning.md) (no flashing), which stand. Amends
[0046](0046-frames-and-shadows.md) and [0054](0054-lights-after-dark.md). Before and after: `apps/viking/tools/review/o124/`.

## Context

Every place had its own sky (order 82) and its own air (order 86), and after dark its lamps were lit (order 32), but none of it reached
anything: the sun stood in the sky and the street under it was as bright on one side as on the other, a lit window did not lie on the
snow before it, and shade was one soft spot under each figure. The light was a colour of the sky and not something that falls.

## Decision

**One engine, `apps/viking/src/alive/falling.ts`, and one small table a level.** The engine is in feel's file, never in the first
script. A level says in its own file what its light does in each hour it is seen in (`LevelDef.falls`, a `Fall`); Langkaia, which is in
the first script and is seen in all four, says it in `alive/falls.ts`. A place without a `Fall` is drawn as before, to the pixel.

A `Fall` has:

- `edges`: how the pieces of each layer (`sky`, `far`, `mid`, `between`, `back`) take the light. A lit line on the side the light
  comes from and on their tops, a softer band inside it, two steps of shade on the far side, and, where the light is high, a line of
  shade under what stands out (`under`). It is painted into a piece **once**, when the piece is first drawn and kept (`dress`; the
  kit's `FINISH` hook in `kept.ts`, which only this page sets), so it costs nothing after that.
- `air`, `wall` and `ground`: three calls a frame. `air` once the layers behind the street are drawn (the sun's glow, shafts, the road on
  the water, dust), `wall` once the street's backdrop is (its cast shade is taken here, a window's glow, a dark hall), `ground` once the
  tiles are (cast shade, the lit top, pools under lamps, windows laid out). Everything he plays with is drawn after all three.
- `him`: the light's colour, the side it comes from and how much of it there is where he is; his edge takes it, eased, and in deep shade
  he goes down a step. `wet`: how much of him the ground holds upside down.
- `most`: the most light and the most shade that lies on any one pixel of each part. `render/palette.test.ts` holds every colour of the
  place under them 10 (CIEDE2000) off every role.

**The sun is in the picture.** Every place is seen against its light, so shade falls toward the viewer: `cast` takes what stands on the
street's backdrop, turns it over at the ground, leans and shortens it, and lays it on the ground in the place's shade colour. It is the
things' own shapes, so nothing has to be drawn twice, and what a level adds to its backdrop casts from the day it is added.
Upright, the sky's sun goes down behind the ridge as he climbs; then one is drawn above it, coming as the other goes, never two whole.

**The grain is kept.** Every piece of light is a `sheet`: a small picture made once, each pixel one of a few named steps of one colour,
edges drawn, no gradient and no blur. What moves is a kept picture moved or one of eight or ten kept pictures shown in turn.

## The rules for a level

1. **One direction**, and one name for it in the level's comment: the sun's side, or no sun and what there is instead.
2. **Warm light, cool shade.** Shade is a dark blue, violet or green of the place, never black or grey over everything.
3. **A shape before a glow.** A window lies on the ground as a window; a beam has bars; shade has the caster's outline.
4. **Uneven.** Shafts differ in width, beginning and strength. Never regular stripes. They begin at what lets them in (a crown, a roof, a window) and
   are seen against something darker: over an open sky they read as reflections on a window pane.
5. **Quiet elsewhere.** Part of the view goes down in value so the lit part is lit; the lane stays the clearest.
6. **`most` first.** Ask how much of the colour the place can take before drawing with it. Never loosen the test: change the light.

## What it may never do

- Lie on what hurts, on the paint, on what he takes or uses, on a boss's tell, on words, boards, the bar, the pad or a card. The paint
  and the dark band at a fatal drop's lip are drawn again over the ground's light (`lips`).
- Look like a ledge: no level bright line anywhere but along ground he can stand on.
- Hide a pit, a spike or an edge.
- Change anything the game does. It reads the play and writes nothing.
- Flash. What lives in it is slow, small, or both; with reduced motion all of it stands still, whole.
- Be the paint's yellow or the glamour's neon.
- Be laid on a far layer that was kept from an earlier frame (rung 2 and under): it would lie twice. Ask `l.keep`.

## What each rung drops (ADR 0072)

| Rung | Of the light |
|---|---|
| 4 | everything |
| 3 | what moves stands still (the net, the roads, the shafts' sway) or goes (dust, glints, the drops); the light on him and his reflection go |
| 2 | as 3, and the far layers that are kept keep the light they were drawn with |
| 1 | as 2: the edges, the cast shade, the lit ground, the sun and the shafts stay |
| 0 | as 1; the mid-ground and the layer between are hidden as before, and the light on them with them |

Off altogether: `falling.on = false`, or `?debug&nolight`: the pictures of before, to the pixel.

## Tried and not chosen

- **WebGL, or `multiply` and `screen` over the whole view.** One pass of either over an upright view is 0.4 ms or more on the Pi for a
  look that cannot keep the grain's steps, and a flat multiply is exactly the grey that rule 2 forbids.
- **A live edge** cut each frame from the layer's own canvas (the layer copied a pixel aside and taken out of itself): right for
  everything at once, 1.1 ms a layer. Baked into the pieces it is free.
- **`source-in` and `copy` on a big canvas**: both reach the whole canvas and not the piece drawn. `source-atop` with an opaque colour, its
  strength on the copy, does the same for the rows needed.
- **Hundreds of dashes a frame for a road of light**: 2 ms. Ten kept pictures of it, one shown at a time: 0.2.
- **Normal maps or a light per pixel.** There is no height in the pieces to take them from, and at this grain a drawn edge reads better.
- **Shade falling away from the viewer** (the light behind us): shade then lies on the backdrop, where it has no room, and the sun could
  not be seen.
