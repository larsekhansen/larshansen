# Order 88: the aspects it touches, scores proposed

The implementer's proposal, with the evidence; the lead moves the scores (ADR 0060). Scores before are `docs/games/aspects/state.md`'s
(V2 2.5, V1 3.5). The evidence is the ramps and backdrops measured by `tools/glance/ramps.ts` and `tools/glance/behind.ts` before and
after (`after.md`, part 2), the code, and pictures taken at 1280 x 800 and as an iPhone shows them upright, each level's start and
middle, looked at in pairs and in crops at four times (`~/.cache/claude-scratch-larshansen/o88/shots/`). No person has looked at the
new materials on a phone.

## V2 Pixel art & rendering craft: 2.5, proposed 3 (target 4; confidence medium)

The 3-anchor names five faults: a second pixel size by design, ramps that barely shift hue, backdrops behind the lane that compete in
detail, no stated rule for sub-pixel motion, and the hero's appeal at phone size unjudged. Three are answered: ramps turn on purpose
(where the roles leave room), what stands behind the lane is quieter than the figures in every level measured, and the rule for less
than a pixel is written. The second pixel size (the near band at 1.5, the soft glows) and his appeal at phone size are untouched. Of
the 5-anchor's five, "ramps that shift hue on purpose", "detail placed where the eye should go" and "one rule for sub-pixel motion"
are partly met (brick, marble and the water's shade cannot turn; whether slow motion steps or shimmers is a phone's to judge). So 3:
the 3-anchor met without three of its five exceptions, nothing of the 5-anchor fully.

### V2.2 Ramps, shading & materials
- **V2.2-1 (each material a ramp of 3 to 5 tones with a shift of hue from light to shade): partly, from partly.** Measured
  (`after.md`): stone's shade turns 18 to 29 degrees a step (was 1 to 3), every crown's five tones 14 a step (was 0 to 4, in three
  tones), the planks' and crate's shade 20 (was 2 to 3), the grass band 9, the path 12 and 34; earth's tones now stand 20, 26, 34 of
  L* (two were the same). The reference is about 20 a step. Not met for brick, marble, the props' wood, the sand and the water's
  shade: each turn came within the order-26 ratchet of a role's colour (a coin's copper, an enemy's red, his blue), and the ratchet was
  not loosened.
- **V2.2-2 (one light direction across figures, ground and props): met**, held: stone lit on its top and left edge, crowns lit on
  their upper left, earth's stone lit on its upper left, the spruce tiers on their left.

### V2.4 Detail density & noise
- **V2.4-1 (detail concentrated on the play lane; backgrounds calmer): partly, from partly.** The materials he stands on gained
  detail (stone edges, strata, stones, the water's ripples); the backdrops lost saturation but the trees behind the lane gained clumps
  and lights. The park's farther limes keep less (no shining leaf, no darkest shade). Compared in the pairs: the crowns read as leaves
  and stay behind the figures by saturation; whether they now pull the eye more than the flat discs did is a person's call.
- **V2.4-2 (background saturation and brightness bands sit below the lane things): met, from partly.** Measured under each level's own
  hour: no backdrop's loudest tenth reaches 0.61 (the figures' middle 0.71 less 0.1) over a tenth of any view, but the tram he rides in
  Gamle Oslo (a lane thing drawn in the backdrop's pass). 23 loud views before, that 1 after.

### V2.7 Motion on the pixel grid
- **V2.7-1 (one stated rule for sub-pixel motion, exceptions listed): met, from absent.** `apps/viking/docs/DESIGN.md`, "How things move
  by less than a pixel": a canvas glides by device pixels, what is on it stands on whole art pixels; the sky's canvas does not scroll;
  reduced motion moves every layer as the street. The before's "two rules" (the camera floors, the layers glide) are the two halves of
  this one: nothing was changed in code.
- **V2.7-2 (slow movers neither step nor shimmer on a phone): unknown**, a phone's to judge. What it may show is written: he may rock
  within half an art pixel (2 to 3 device pixels on an iPhone) against a gliding street; a slow cloud steps 5 device pixels.

### V2.6 Environment & props (touched, not scored by the order)
- Wide walls: the earth's stones no longer stand in rows (a stone is in a piece's key at one of three heights, in about one tile in
  six); walls of stone are still four variants a material (`after.md`, part 7).

## V1 Art direction & visual identity: 3.5, proposed 3.5 (target 5; confidence medium)

The aspect's "What is missing" names "lollipop trees as flat discs" among the plain screens that could be any hobby pixel game: the
discs are gone near the lane in every level that had them (the mid-ground's trees, the park, the river's banks, Slottet's park,
Østensjøvannet's bank, Bygdøy's woods, Ekeberg's park birches; Ekeberg's far ridge keeps small ellipses), and the day's clouds have a
shaded underside. Each level keeps the light of its colour script (`COLOUR.md`; the ramps' poles
are fixed hues, the level's own sky and tint over them as before; Nordmarka's dusk, Gamle Oslo's night and the encore's stage read as
before in the pairs). Not moved: the interface's second hand (G34, G74) is the reason V1 holds at 3.5, and it is untouched; whether a
screenshot now names the game is a person's call.

- **V1.2-1 (figures, places, interface and effects read as one hand): partly**, unchanged: the places' materials are now nearer the
  figures' hand (ramps of several tones, lit edges); the interface is not in scope.
- **V1.3-1 (each level a planned palette, hour and mood): met**, held: the ramps turn toward the same poles in every level, and each
  level's own hour tints them as before.

## Gaps

- **G35** (V2.2): answered for stone, earth, foliage, the planks, the crate, the grass band and the day's cloud; open for brick,
  marble, the props' wood, the sand and the water's shade, which need the order-26 ratchet reconsidered (or a new swatch further from
  the roles) to turn.
- **G36** (V2.4): answered by measure in every level; open as a person's judgement whether the crowns' new detail competes.
- **G37** (V2.7): answered as a written rule; V2.7-2 needs a phone.
