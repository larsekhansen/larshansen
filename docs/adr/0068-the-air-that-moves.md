# 0068. The air that moves

Decided 2026-12-13 by the order 86 implementer, on the lead's order (`docs/games/orders/86-depth-that-lives.md`), from the aspect map's
V5 (V5.1, V5.2) and V3, and issues #245, #252 to #256. Amends [0063](0063-depth-in-layers.md) (the band upright; the mid-ground at
water; the far layers' haze). Within [0001](0001-front-page-is-the-cloth.md) and [0005](0005-checking-without-a-player.md) (the front page
untouched, its 28 pictures byte-identical), [0011](0011-levels-on-demand-60kb.md) and [0035](0035-the-budget-enforced.md) (the first
script's budget), [0047](0047-depth.md)'s things in front as 0063 amended them (nothing in front of what he reads), [0036](0036-drawn-once-and-copied.md)
(painted once, copied), [0039](0039-colour-says-what-a-thing-is.md) (role colours), [0040](0040-felt-at-a-glance.md) (the still answer under reduced motion) and
[0064](0064-a-colour-script.md) (the colour script), which stand. Before and after: `apps/viking/tools/review/o86/`.

## Context

Order 81 gave every level six depths (ADR 0063) and order 82 a sky of its own (ADR 0064), but with the camera held still almost nothing
between the far hills and the lane moved: two to five layers moved on their own by level (the sky, the clouds in the far layers, a flag),
the mid-ground and the band never. Silksong's air is never still and never busy: mist crosses the far land, smoke rises, dust and leaves
drift at several depths, a few things pass in front. Upright the band stood at the view's foot under a slab of ground fill and the pad's
buttons (#245); some tall skies were still a third empty (#256); the day levels' far views were one pale blue-grey, five neighbouring
pairs under 10 apart (#255); a mid-ground piece vanished in a frame where water began (#252).

## Decision

**1. The air that moves** (V5.1-2, `apps/viking/src/alive/air.ts`, in feel's file). Each level's moving air is data in its own file
(`Art.air`; Langkaia's, the first script's level, in `air.ts`), chosen from its place, hour and mood in `docs/games/COLOUR.md`, at four
depths, each with its own share of the camera's speed and its own drift:

- **far** (0.3): banks of mist over the lane's backdrop, across the far trees and the hills' feet (two to four to a view, low and thick
  or high and thin, drifting 3 to 6 art px a second with the wind); a flock (gulls, crows, pigeons; three to five birds, wings beating
  every nine steps) crossing the far sky in view about half the time; smoke rising from far chimneys;
- **mid** (the mid-ground's 0.6): smoke from the row's chimneys and ships' funnels (every other house and every cabin has a chimney now),
  birds wheeling over it (jackdaws round Akershus's tower, gulls along the quays and the river, bats in Gamlebyen);
- **back** (0.85): motes just behind the lane (rain, dust in the light, seeds, salt spray, blossom, leaves, moths, snow flakes); 5 to 16
  to a phone's view on its side, more to a larger view by area;
- **near** (the band's 1.5, twice the size): two to four motes in front of the lane, on the band's canvas.

The far and mid air are drawn in the mid-ground's own pass (before and after its row), the back motes in the street's backdrop pass, the
near motes on the band's canvas: no new pass and no new canvas (a pass is a full-canvas copy on the Pi). What is painted (mist, puffs) is
painted once and copied; birds and motes are rectangles at whole art pixels. Random numbers are the kit's `seeded`, seeds hashed (#253).

**Never in the way.** The near motes keep off the stretch he reads (from a tile behind him to six ahead, three tiles over his head to two
under his feet), every enemy still up with room for its tell (4 px round, 14 over), everything thrown, every pickup still there, the rune,
the bracteate, the cheese and a boss's body; they fade in over 6 px as they come toward any of these and are gone where they would meet
it; none while a boss is awake; none under the pad's buttons. The frame walk holds it on every route at every screen it walks, every
third step (`airFaults` in `game/framewalk.ts`, `frame.test.ts`), and a planted fault (the motes with nothing kept off) proves the check
finds them (`alive/air.test.ts`).

**Never a role's colour.** Mist is the air lit toward white and seen through; smoke a soft grey drawn toward the air; birds a gull's white
and grey, a crow's and a bat's near-black, a pigeon's grey; motes their own pale or dull colours. After dusk what is drawn in a pass is
tinted with it; the near motes (the band's canvas is not tinted) are dimmed toward a dark grey-blue, never toward the air, whose blue
after dusk is the calm outline's. `air.test.ts` holds every colour 10 or more (CIEDE2000) off his tunic by day and off what he takes, a
boss's tell, the things to use, the calm outline, the warning red and the paint's yellow under every tint.

**Reduced motion** (ADR 0040). What drifts (mist, smoke) stands still where it is at the clock's start; what flies or falls (birds,
motes) is not drawn. `air.test.ts` holds that the drawing does not change with the clock then, and does without it.

**2. The band upright** (#245; amends 0063 §1). On a view more than 1.3 times as tall as wide, the band rests with its foot at 82 % of
the view's height (`BAND_UP`), not at its foot, standing on a near bank: the band's darkest tone deepening in four steps from there to
the view's foot, a row of its body tone along its top. Its rule is 0063's: its highest point is never over the room it keeps under him
(it sinks as before, and the bank's top is never above that room). The bank is a darkening, not a shape, and runs on under the pad's
buttons (they read better over it); the pieces are still clipped round the buttons. On its side and on a desktop nothing changes.

**3. Something in every tall sky** (#256). The plainest tall skies get fair-weather clouds high over him (Holmenkollen two under its
grey cover, Østensjøvannet two in its blue hour, Bygdøy and the encore three), more high streaks and five cloud bands (Gamlebyen,
Østensjøvannet, Bygdøy, Holmenkollen, the encore); after dusk a plane's light crosses high and slowly, blinking pale (never red), at
Gamlebyen, Østensjøvannet and the encore (`plane` in `alive/upright.ts`). Gamlebyen's night stays about as plain as it was: a grey
cover at night made it plainer, and near clouds are not drawn at night (a person's call whether a moonlit one belongs there).

**4. Far views with their own light** (#255; amends 0063 §2's haze). A level may name its far view's light in an hour
(`LevelDef.farLight`); its far layers and its mid-ground fade toward it instead of the air (`farAirOf` in `render/haze.ts`), at the
level's own haze: Akershus the morning's lilac shade under its gold sky, Rådhuset the green slate of rain over the fjord, Slottet a
spring day's green, Bygdøy the summer sea's, Vigelandsparken the warm gold of the afternoon. Every pair of neighbours on a line now stands
10 or more apart in the far colours of the strip (the least 11.1). Tried and not kept: a gold light at Akershus (it drew its brick roofs
within 6 of a coin's copper) and more haze at Akershus and Rådhuset (under the evening's tint their greens came within 9 of the copper).

**5. The mid-ground at water** (#252; amends 0063 §2). A piece within 24 art px (`EASE`) of what it may not stand over (water unless it is
a ship, a pit, a ledge's paint) sinks into its bank by as much as it is near, cut at the bank's top, its windows lit above it only; over
it, it is not there, as before. It no longer vanishes in a frame.

**6. The first frames** (#254). The haze goes toward a look's horizon only while the look can be drawn (feel's file is there); where feel's
file did not come, it goes toward the kit's horizon, under the kit's sky.

## Consequences

- Seven to nine layers move on their own by level, two to four on the encore and Stortinget (from two to five): `o86/after.md`.
- The first script grows by the far light and the first frames' rule only; the air is in feel's file and the levels' files.
- A new level names its air (`air:` in its `art`) and, if its far view stands near a neighbour's, its far light: `COLOUR.md` says how.
- The kit's own snow (`pixelkit/sky.ts`, `snowfall`) still falls in front of everything at a snowy sky, over the stretch he reads too: the
  kit cannot change for the front page's sake; noted in `o86/after.md`.

## Amended by 0078 (order 96, 15 December 2026)

§3's tall skies are filled further: every level's tall sky now holds high thin cloud, low cloud along the far ridge's foot, the moon's
halo after dark, gulls by the sea and the river and, under a grey cover, its bellies and seam (each level as `COLOUR.md` gives it); the
plain rows over his head are held at 30 % or under by the upright test, by day, at its own hour and at night. Gamlebyen's night is no
longer as plain as it was. The consequence that the kit's snow falls over the stretch he reads no longer holds on the viking page: feel's
file keeps the kit's flakes off what the near motes keep off (the kit unchanged), and the frame walk's `airFaults` counts them.
