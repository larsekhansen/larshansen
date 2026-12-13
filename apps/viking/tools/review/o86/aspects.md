# Order 86: the aspects it touches, scores proposed

The implementer's proposal, with the evidence; the lead moves the scores (ADR 0060). Scores before are `docs/games/aspects/state.md`'s
(V5 3, V3 3). Everything here was seen in pictures taken as each phone takes them (`tools/shots.ts --phone=iphone`, `android-side`),
counted by scripts named in `after.md` and held by tests where it says so. Nobody has watched any of it move on a phone: whether the
game now feels deep and alive while scrolling, and whether anything is busy or in the way, is a person's to judge.

## V5 Depth, parallax & layering: 3, proposed 3.5 (target 5; confidence medium)

The anchor for 5 asks for "many distinct speeds from sky to lane, several layers moving on their own, foreground in every level that
frames without hiding, near and far layers softened so the lane stays first, vertical parallax on tall screens, and a person" who has
felt it. Order 81 gave the speeds, the band and the vertical share; what the lead held 3 for was that nobody had scrolled it, the band
sat far below the lane upright and framed little there, and the tall night skies were plain. This order makes several layers move on
their own in every level (the first half of the anchor's second clause, which was missing), brings the band upright 2.4 times closer to
the lane, and fills most of the plainest tall skies. The person is still missing, so half a point, not one.

### V5.1 Layers & speeds
- **V5.1-1 (many distinct speeds): met, more.** Two new speeds: the far air at 0.3 (in every level but Stortinget, which has no sky)
  and the air just behind the lane at 0.85 (in every level but Holmenkollen and Gamle Oslo, where the kit's snow falls in front); the
  near air goes at the band's 1.5. On top of order 81's 6 to 9 by level, so up to two more a level.
- **V5.1-2 (some layers move on their own): met, from partly.** Layers moving on their own with the camera held still (`moving.ts`):
  4 to 9 by level, where 2 to 5 did (`after.md`, part 2): Langkaia 5 to 9, Akershus 4 to 8, Rådhuset 4 to 8, Slottet 5 to 8,
  Holmenkollen 4 to 6, Akerselva 5 to 9, Nordmarka 3 to 7, Stortinget 2 to 4, Ekeberg 4 to 8, Gamle Oslo 5 to 7, Bygdøy 4 to 8,
  Vigelandsparken 3 to 6, Korketrekkeren 4 to 8, Østensjøvannet 4 to 8, Bjørvika 4 to 8, Gamlebyen 3 to 7, the encore 2 to 4. The
  mid-ground and the near layer never moved on their own before; now the mid-ground does in 13 levels and the near air in 14.
- **V5.1-3 (speeds counted per level): met** as order 81 left it; the moving layers are now counted per level too (`moving.ts`).

### V5.3 Foreground layers & focus
- **V5.3-1 (things in front, often enough to be felt): met, more.** The band in every level since order 81; now also two to four motes
  in front of the lane in 14 levels (Holmenkollen and Gamle Oslo have the kit's snow, the encore its glitter), kept off the stretch he reads and all
  he must read on every route (`airFaults`, `frame.test.ts`; a planted fault in `air.test.ts` proves the check bites). Upright the band
  stands 60 to 68 art px under his feet (153 to 161 before; `depthnums.ts`), on a near bank: it frames the play rather than the ground.
- Never hiding what must be read: held for the near motes by the walk; the band's rule unchanged (it sinks under the room it keeps).

### V5.5 Parallax quality
- **V5.5-1 (smooth, snapped, no seams): unknown, as before.** The air is drawn at whole art pixels on canvases that glide at
  device-pixel precision; a mid-ground piece no longer vanishes in a frame at water (pops 489 to 19 over the game, `after.md`). Felt
  smoothness needs a phone.
- **V5.5-2 (vertical parallax upright): met** as order 81 left it.

## V3 Colour, light & atmosphere: 3, proposed 3 (target 4; confidence medium)

The lead held 3 "while nobody has named a mood from a picture, the far views of five neighbour pairs stay under 10 apart, and lamps
still light no figures". The far views are done; the other two are not this order's. Weather and air where the place calls for them
(part of the 5 anchor and V3.4-2) are much more present. I propose 3 held, with V3.5-1 and V3.4-2 moved, because lamps still light no
figure and no mood has been named by a person; the lead may weigh the air as enough for half a point.

- **V3.5-1 (each place differs from its neighbours in colour and light): met, from partly.** Every pair of neighbours on a line stands
  10 or more apart in its far colours (the least 11.1), where five pairs stood 4.4 to 8.5; their skies already did (order 82).
- **V3.4-2 (weather or particles where the place calls for them): met, from partly.** Every level has air of its own: rain at
  Rådhuset in front of and behind the lane, blossom on 17 May at Slottet, seeds along the river and in the park, leaves off Ekeberg,
  moths at the lake, in the forest and over the ruins, dust in Stortinget's lamplight and on Bjørvika's building site, spray at the
  quays, flakes at Korketrekkeren, mist where there is water or forest, smoke from chimneys in the winter and evening places.
- **V3.1-1 (the lane strongest, far layers compressed): held.** The far light washes the far layers at the level's own haze (no more
  haze anywhere); the far rule (`render/farrule.ts`) and the far colours' role test (`warning.test.ts`, `upright.test.ts`) hold every
  far colour 10 or more off every role under every tint, with the far light.
- **V3.1-2, V3.3-1: as before.** No colour of his or of a role moved; `air.test.ts` holds every colour the air draws 10 or more off the
  roles as the fields are held.
