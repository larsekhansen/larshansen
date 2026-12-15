# 0064. A colour script: the plan of colour, a sky for each place, him in the colour test

Decided 2026-12-12 by the planner (the lead session) in order 82 (`docs/games/orders/82-a-colour-script.md`), from the aspect map's V1
(art direction: 3 of 5, target 5; gaps G33, no colour script, #191, and G68, five day levels under one sky, #192) and order 81's loose
ends (#243, #244, #246, #247); built by the order 82 implementer. Within [0039](0039-colour-says-what-a-thing-is.md) and
[0044](0044-paint-says-where-to-go.md) (colour says what a thing is), [0054](0054-lights-after-dark.md) (lights after dark),
[0058](0058-calm-oslo-loud-glamour.md) (calm Oslo, loud glamour), [0036](0036-drawn-once-and-copied.md) (painted once and copied) and
[0063](0063-depth-in-layers.md) (depth in layers), which stand. Before and after: `apps/viking/tools/review/o82/`.

## Context

The sixteen levels and the encore were coloured one by one. Nothing written said what each level's light and mood are or how colour
moves along a line, and the kit's skies were shared: the first six levels of line 1 (Langkaia by day, Akershus, Rådhuset, Slottet's 17
May, Holmenkollen's winter day, Akerselva) and the first two of line 2 stood under one day sky (the same gradient, the same sun, the same
seven clouds), their skies' dominant colours 0.3 to 1.3 apart (CIEDE2000; `o82/before.md`). Upright, the night and twilight sky was a
plain gradient: 24 to 64 % of the view at night by order 81's count, Gamlebyen's the plainest. And the colour test held every enemy, role
and platform against every level's fields and skies, but not him.

## Decision

**1. The colour script** (`docs/games/COLOUR.md`). One page plans colour across the game, as a film's colour script does: for each level
its hour and weather, its sky, its key colours (sky, far, street, light, measured from its start and its middle) and its mood in one plain
phrase; for each line a shape (line 1: a day that rises to noon and falls through a burning evening to a winter night; line 2: a summer
day going down from noon to night, then the encore's loud glam evening); how each level differs from its neighbours (no two neighbours on
a line share a sky family); and the colour strip, before and after. It is the plan the game is held to: where they differ, the page is
changed, in the same change.

**2. A sky for each place** (`LevelDef.looks`, `SkyLook`; drawn by `apps/viking/src/alive/heavens.ts`). A level's own sky in an hour is
data in its own file: the sky's colour at its top and at its horizon, a band between where the light has one, where the sun stands and its
colour, its clouds (fair-weather puffs, high streaks or a grey deck: how many, lit and shade, a seed), rain falling far off. It is a
variant of the hour, not a new hour: the night's tint, the dark line after dusk and the lights (ADR 0054) still follow from the hour.
It is drawn in place of the kit's sky, on every screen, through an opt-in of the kit's `beginLayers` (`paint`, the sky's painter; the
front page gives none, so its pictures stay byte-identical); the far layers' haze and the band's tones go toward its horizon (`airOf`);
the upright sky takes its colours (`toneOf`: its clouds, the cloud bands and the far ridge). Its sun, clouds and rain are painted once and
copied. Ten have one: Akershus (a clear gold morning), Rådhuset (grey rain), Slottet (a deep holiday blue), Holmenkollen (a pale winter
day), Akerselva (a green-gold afternoon), Bygdøy (a bright sea noon), Vigelandsparken (a soft peach afternoon), Korketrekkeren (a pink
winter evening), Bjørvika (the harbour's last light) and the encore (a loud purple and magenta evening). Kept: Langkaia (Oslo's real
sky, `sky: null`), Nordmarka and Østensjøvannet (the kit's twilight, on different lines), Stortinget (no sky shows under the ground),
Ekeberg (the Scream's bands over the kit's evening), Gamle Oslo and Gamlebyen (the kit's night, on different lines).

**3. Him in the colour test** (`render/palette.test.ts`). By day his blue, after dusk his white as the page dims him, each stand 10 or
more (CIEDE2000) off every field of every level and every colour of the sky it is drawn under (its own where it has one), in every hour
every level can show. A rule over the share of his figure was measured and not set: no colour can take more than 34 % of him by day or
40 % at night, so it could not fail.

**4. The upright sky after dark** (`alive/upright.ts`, #243). At night and at twilight every upright sky has stars in two sheets, each
at its own speed with the camera (60 at night and 24 at twilight unless a level says); nine thin clouds across the upper sky, lens-shaped,
lit on top by the moon (or the twilight's last light) and from under by a city's glow where a level says one lies under them; the far
ridge against the sky's glow (the city's where it has one; where the northern lights are, they are its glow), lit windows along it where a town lies on it (`windows`), warm and dim,
never a coin's colour. The ridge's foot fades into the air in steps (#247: by Holmenkollen it showed as a flat stripe), and a level may
set it lower (`ridgeDown`).

**5. The mid-ground keeps off water and from behind edge markers** (`alive/midground.ts`, `midClear`, #246). No piece but a ship stands
where the street under it is water, none over a pit, none with a one-way ledge's paint within a tile over the street's line in front of
it; every column under it is looked at (three were). Held by `alive/fore.test.ts`, which reads the map itself under every placed piece
as the view walks across every level.

**6. The near band's snowbanks and boughs** (`alive/band.ts`, #244): a bank of snow is plain snow lit along its top, a bough one mass of
needles under its limb, so they read as near things, not dark slabs or scraps.

**How a new level gets its colours.** Choose its hour and weather from its place and where it stands on its line (the arc). If the
hour's kit sky is free on both sides on its line, it may use it; otherwise it gets its own (`looks`). Write its row in `COLOUR.md`;
`palette.test.ts` must hold (him too); take the strip again (`tools/glance/colours.ts`, `strip.py`) and look.

## Consequences

- Every level's sky stands apart from its neighbours' on its line; the strip shows the arcs (`COLOUR.md`).
- The page's first script grew by 48 bytes, 58,157 to 58,205 by GNU gzip (the painter's opt-in, the look's horizon in `airOf`); the looks themselves are in each
  level's file and feel's file.
- Langkaia's real sky stays the kit's: by day it opens the line in the kit's plain day, beside Akershus's own morning.
- Undo, each in one line: a level's `looks: LOOKS,` (its sky goes back to the kit's); `feelFile?.heaven(...)` in `main.ts` (every level
  under the kit's sky); `const dark = ...` in `skyBand` to `false` (the after-dark stars, thin clouds and glow); a level's `windows:` (its ridge's lit windows); `midClear`'s call in `midPlaced` (the three-point pit
  rule); `kind === "snowbank"` and the bough's mass in `band.ts`; `ridgeDown` in Holmenkollen; the fade in `ridge`.

## Amended by 0078 (order 96, 15 December 2026)

§4's upright sky after dark gains the moon's halo where the kit's moon shows, and low cloud lying along the far ridge lit from under by
the town's glow (or touched by the moon); by day, at evening and at twilight the tall sky gains high thin cloud and low cloud lit by the
hour, gulls by the sea and the river, and under a grey cover its bellies and seam. What each level's tall sky holds is now a column of
`COLOUR.md`'s plan, in each level's hour and weather.
