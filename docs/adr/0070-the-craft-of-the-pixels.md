# 0070. The craft of the pixels: ramps that turn, materials that read, quiet behind the play, one rule for less than a pixel

Decided 2026-12-13 by the order 88 implementer, on the lead's order (`docs/games/orders/88-the-craft-of-the-pixels.md`), from the aspect
map's V2 (V2.2, V2.4, V2.7) and V1, gaps G35 (#299), G36 (#300) and G37 (#301). Amends [0049](0049-the-ground-is-textured.md) (the band's
hue spread). Within [0001](0001-front-page-is-the-cloth.md) and [0005](0005-checking-without-a-player.md) (the front page untouched, its
28 pictures byte-identical), [0036](0036-drawn-once-and-copied.md) (texture drawn once and copied), [0039](0039-colour-says-what-a-thing-is.md)
(none of the roles' colours on furniture, held by the order-26 ratchet unloosened), [0053](0053-without-feels-file.md) (every new hook
has its plain drawing), [0064](0064-a-colour-script.md) (each level keeps its light), [0011](0011-levels-on-demand-60kb.md) and
[0035](0035-the-budget-enforced.md) (the first script's budget), which stand. Before and after: `apps/viking/tools/review/o88/`.

## Context

Lars holds the games to Silksong's bar. The aspect map scored V2 (the craft of the pixels) 2.5 of 4. Measured (`o88/before.md`):

- **G35.** The materials' ramps were one hue, lighter or darker: stone 1 to 3 degrees a step, earth's three tones within 1 L* of each
  other in two of them, foliage 0 to 4 degrees; trees were flat discs in two tones; the kit's day cloud a single white.
- **G36.** Right behind the lane, 11 views in 5 levels were within 0.1 of the figures' saturation (Langkaia's red and ochre sheds and the
  longship's stripes, Akerselva's mill brick and painted houses, Ekeberg's red houses, Bygdøy's boat, Nordmarka's lake).
- **G37.** Nothing written said what moves by less than an art pixel and what stands on whole ones.

## Decision

**1. Ramps that turn** (`alive/ramp.ts`, applied by `toned` in `alive/ground.ts`). Every material's ramp is worked out once from the
tones it was given: from its face (the middle tone) each step toward the light turns its hue toward a warm pole (CIELAB hue 80) and each
step into shade toward a cool one (285, or 200 for a grey), about 16 degrees a step (`TURN`), chroma a little less toward the light
(x0.96 a step) and more into shade (x0.88; leaves x0.72); L* as given. Bands over earth (grass, sand) turn less (9 a step). Snow, ice,
steel and the girder stay as given. A tone is then kept back toward its given colour (`kept`) until it is no nearer any role's colours
(him, the enemies without their neons, the calm, what he takes, what calls now, what he uses) than the order-26 ratchet allows
(`ROLE_GUARD`): so where a material cannot turn without coming near a role, it does not (marble, brick, water's shade, stone's light).
0049's band rule becomes: tones of one material within **72** degrees of hue of each other (was 40), so a ramp may turn; span and
local contrast as they were.

**2. Materials that read.**
- *Stone*: blocks lit along their top and left edge, shaded on their bottom and right, the joint the ramp's coolest; pits in some
  blocks; fewer specks. Small stones (the fortress) lit on top only on half of them.
- *Earth*: broken strata that meet at the seams, darker clods the deeper it lies (a tile of earth now knows its depth, 0 to 3, under
  its top), a stone (lit on its upper left, its shadow under it) in about one tile in six at one of three heights, so a wide wall's do
  not stand in rows.
- *Foliage*: every crown near the lane (the mid-ground's trees and birches, the park's limes, the banks' alders and birches, Slottet's
  park, Østensjøvannet's bank, Bygdøy's woods, Ekeberg's park birches) is
  clumps of leaves lit on their upper left round a darker core, a ragged edge, a few shining leaves (`alive/crown.ts`), in five-tone
  ramps that turn (`alive/craft.ts`), each tree drawn once and copied (`stamp`). Spruces' tiers lit on their left.
- *Water*: the lane's surface tile is a piece of its own (`alive/water.ts`): its top row the light, ripples and flecks of the light's
  colour in the face, deeper rows darker, drawn once and copied; the glints move as before. The plain drawing stays without feel's
  file (`LAP.top` in `render/tiles.ts`).
- *Clouds*: where a level keeps no hour of its own (Langkaia, the first level, by the clock), the kit's clouds by day are drawn as the
  places' cumulus (lit tops, shaded undersides
  in the day's colours) through an opt-in hook in the kit (`CLOUD.draw` in `packages/pixelkit/src/sky.ts`; the front page never sets
  it). Evening, twilight, night and a level's own hour keep the kit's clouds.
- *Brick and wood*: the planks' and the crate's shade turned (about 20 degrees); brick has no room to turn (the enemies' reds).

**3. Quiet behind the play.** What stands right behind the lane is measured against the figures (`tools/glance/behind.ts`, each
level under its own hour): its saturation at the 90th percentile no higher than the figures' median less 0.1. What was louder is
quietened by `quiet` (its chroma down by a quarter to 0.3, its lightness and hue kept): the painted red and ochre of Langkaia's sheds,
Akerselva's mills and houses, Ekeberg's houses and Vålerenga's houses, Bygdøy's boat, the longship's sail stripes, Nordmarka's lake;
and the park's farther row of limes has neither shining leaves nor its darkest shade. Colours in the first script are written out and
held equal to `quiet`'s by `alive/craft.test.ts`.

**4. One rule for less than a pixel** (`apps/viking/docs/DESIGN.md`, "How things move by less than a pixel"): a canvas glides by
device pixels (the stage's `nudge` of each depth's canvas by its fraction of an art pixel); what is on a canvas stands on whole art
pixels. Him included: he is drawn on the street's canvas at a whole art pixel and the canvas glides. It was one rule already, not
written; it is not changed. What a phone shows: while the camera tracks him he may rock by up to half an art pixel (2 to 3 device
pixels on an iPhone) against the street; slow clouds step a whole art pixel (5 device pixels on an iPhone) now and then.

## Consequences

- Materials read as stone, earth, leaves, wood and water at the size a phone shows them; the backdrops right behind the lane are below
  the figures' saturation by at least 0.1 in every level measured, so he and the enemies stay first.
- Feel's file grew by the ramps, the crowns and the water piece; the first script only by the two hooks and the written-out colours
  (its size in `o88/after.md`). More pieces are cached (earth by depth and stone, about four times the earth pieces).
- The colour tests pass unloosened; the ground test's hue band is 72 (this record), and a new test holds every material warmer toward
  its light and cooler into its shade than it was given.
- A level's own swatches stay its own file's: ramps made from them are worked out in the level (Vigelandsparken's `LIME`, Akerselva's
  `MILL_BRICK`), since feel's file importing a level's swatches made the chunks import each other and no level came
  (`alive/craft.test.ts` holds it).

## Undo

- Ramps: `toned` returns its grain as given (`alive/ground.ts`); 0049's band back to 40 in `ground.test.ts`, and the new warm/cool test
  out.
- Stone and earth: the `blocks` and `earth` painters and `shared`'s earth depth back to `96ec02b`'s.
- Foliage: the crowns' callers (`alive/midground.ts`, the levels' tree functions) back to `96ec02b`'s.
- Water: `LAP.top` unset (`render/feel.ts`).
- Clouds: `CLOUD.draw` unset (`alive/heavens.ts`); the kit's hook may stay, unused.
- Quiet: each `quiet(...)` back to its given colour.
