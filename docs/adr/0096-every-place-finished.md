# 0096. Every place finished: Vigeland's figures sculpted, the Scream's bands broad, the thrown stone and cone, Gamle Oslo's block, each place its own ridge

Decided 2026-12-21 by the order 114 implementer, on the lead's order (`docs/games/orders/114-every-place-finished.md`), from issues
#150, #146, #147, #151 and #152, and the aspect map's V1, W2 and V3. **Amends [0063](0063-depth-in-layers.md)** point 2 only in which
far hills two levels draw (Slottet's and Vigelandsparken's are their own; the shared fjord's stay Langkaia's, Akershus's and the line
map's). Within [0002](0002-code-drawn-pixels-no-asset-files.md) (everything drawn in code), [0014](0014-personal-details-discreetly.md)
(real public places, nothing private), [0039](0039-colour-says-what-a-thing-is.md) (the role code; every colour test unloosened),
[0070](0070-the-craft-of-the-pixels.md) and [0087](0087-the-materials-turned.md) (materials within the ratchet), [0072](0072-light-on-the-phone.md)
(nothing new drawn per frame that a rung must drop: every new piece is kept and copied) and [0080](0080-room-and-the-raft.md) (nothing
new in the first script). Before and after: `apps/viking/tools/review/o114/`.

## Context

Five issues from the open backlog named places a player can still see as an idea rather than a finished thing: Vigelandsparken's
statues and the Scream's sky (#150, from order 48's glamour table, read here as the drawings themselves), the mark-2 places of orders 58
and 53 (#146, #147), and the far views of order 44 (#151, #152). Item 0 (`o114/before.md`) measured each in today's build: Holmenkollen's
grey cover was done (order 96); the rest still held or partly held.

## Decision

1. **Vigeland's figures** (`levels/vigelandsparken.ts`).
   - The bridge's bronzes and the plateau's granite groups are sculpted pieces (`sculpture`: a silhouette of letters lit from the top
     left by its own outline, the props kit's `sculpt`), drawn once and copied, where `figure` drew a post of rectangles every frame.
     The bronzes are people in motion, one to a post (a man lifting a child over his head, a couple embracing, a man fending off the
     babies clinging to him, a woman with a child on her hip), mirrored by turns; the granite are groups on their plinths (a woman seated
     with her children, an old couple side by side, children climbing on one another, a couple). Granite in the park's own four tones;
     bronze dark, its creases drawn toward the patina's green, its lit tone too (`mix(bronzeLight, patina, 0.3)`), which also holds it
     10 or more off what he takes (the flat props' rule, `alive/props.test.ts`).
   - The walking statues (10 x 16, their box unchanged) have a neck, shoulders wider than the waist, round hips, a knee and hands.
   - The Monolith's bodies are drawn as a sculptor blocks them (three climbing bodies, two a tier on alternate sides, the next tier over
     their shoulders), each lit by its own outline, the mass between in shade: bodies to its tip.
   - The Wheel of Life is seven bodies each lit by its own outline, the crease dark where one lies over the next, head bulging out,
     two legs, an arm over the gap.
2. **The Scream's sky** (`levels/ekeberg.ts`, `screamSky`). Five broad ribbons (ten pixels: a crest lit toward the paler band, the body,
   a trough toward the evening's violet) with a seam of the evening between them, where five thin lines stood; in columns four pixels
   wide, so no more rectangles a frame. Upright, three more ribbons rise into the tall sky, fading into the evening. Every new tone is
   named as sky to the depth check (`farSky`). COLOUR.md updated.
3. **What is thrown.** The slinger's stone (`levels/bygdoy.ts`) is a pebble with a glint of the pale and a dark belly; the squirrel's cone
   (`render/looks.ts`) an oval of scales lit at their left, darkest at its foot. Same boxes, same outline, same frames' count; nothing
   smaller (#148).
4. **Gamle Oslo's block** (`levels/nabolaget.ts`, `blockFacade`): its render in storeys with a lit slab edge, framed bays with lit sills
   and shaded reveals, balconies with railings on every other storey across its right-hand bays, damp from the roof, a lit parapet; one
   kept piece. The windows, their places and their lights are as before.
5. **Kampen kirke** (`levels/nabolaget.ts`, `kampen`): its belfry lit and the moon on its tower's left edge, so it stands out of the dark.
6. **Each place its own ridge** (#152). Slottet and Vigelandsparken draw the wooded ridge to the north-west (`ridgeHills` in each:
   Holmenkollåsen with Tryvannshøgda's crest paler behind, villas' pale walls on the lower slopes), not `drawOsloHills`, the fjord's far
   side. Langkaia keeps the shared drawing (it is its view), and so do Akershus (the same fjord to Nesodden from the fortress) and the
   line map (the city at the fjord, not a place).

## Held

All 51 run files and the maze's ghosts byte-identical; no hitbox, no box, no frame count changed; difficulty untouched. The first
script unchanged in code (every change is in a level's file or in `render/looks.ts`, which is feel's). Every colour test as it was.

## Not done, with why

Sagene kirke (seen only between the terrace's wall and the trees) and Bygdøy's far view through more than one gap: left for a later
round (the order's last items, after the context ran short). The night skies upright (Gamlebyen's tall sky thin), Korketrekkeren's run
under him upright: left at their marks, named in `o114/after.md`.

## Undo

Revert the order's commits on `finished`; nothing stored, no setting, no file format changed.
