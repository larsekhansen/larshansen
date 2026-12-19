# Order 104: the aspects it touched, the builder's scores

The lead moves the scores (`docs/games/aspects/state.md`); these are the builder's, with the evidence. Numbers: `before.md`, `after.md`.

## V2 Pixel art and rendering craft: 3 of 5 (target 4). Builder's score: 3 (hold)

- **V2.4 detail density and noise: moved.** The ground under the lane, the plainest thing on a phone on its side, now carries its
  material down: earth darkens in clods with roots, seams and stones, quieter than the lane's top two rows, which are unchanged
  (`alive/ground.ts`, `deepEarth`, `deepMarks`). Plain at a glance (one colour on 56 of an 8 x 8 cell's 64 pixels) under the lane, all
  levels: 34 % before, 24 % after; Ekeberg 65 to 12 %, Nordmarka 60 to 31 %, Gamlebyen 59 to 18 % (`after.md`, the table). Walls:
  identical faces side by side in one view of 30 by 15 tiles, 125 at most (Rådhuset) and 2,571 in all before, 0 after.
- **V2.2 ramps and materials: not moved.** Item 3 (brick, marble, the props' wood, the sand band, the water's shade, stone's light) was
  not done. The deep earth's darkening is by value and the ramp's own cooler shade (order 88's `toned`), within the ratchet.
- **V2.6 environment: a little.** No wall repeats side by side; a water stain and a crack on two variants of eight each.
- **Not reached:** Korketrekkeren's snow under the run (54 % plain by the order's bar, 60 % at a glance) is the level's own drawing in
  rectangles each frame and was not changed; Ekeberg's far-ridge trees (item 5) are still ellipses. Nobody has looked in the hand.

Why hold: the order's two named V2 debts that stood in the way of 3 to 3.5 were the materials that could not turn and the walls that
repeat; one of the two is done. With item 3 and a person's look on a phone, 3.5.

## V3 Colour, light and atmosphere, V3.1 value structure: builder's score: hold

- The lane's top edge stays the lightest line over the ground in every level: the top tile is drawn as before and everything under it
  is its face or darker, by lightness (`steps`), so the ground's value now falls away from the line he stands on, as a cut bank does.
- The loud views behind the lane, measured with the night as the page draws it (`behind.ts`, item 6): 19 before and after (Nordmarka
  17, a dark blue night whose HSV saturation is high at a value of 0.15; Gamle Oslo 2). By the old tool, 1 before and after. No backdrop
  was changed.
- Not measured: the value plan of a whole frame with the deeper ground (a person's look).
