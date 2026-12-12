# 0063. Depth in layers: a band in front, a mid-ground, the tall sky filled, each layer its share of the vertical

Decided 2026-12-12 by the planner (the lead session) in order 81 (`docs/games/orders/81-depth.md`), from the aspect map's V5 (depth,
parallax and layering: 2.5 of 5, target 5, the owner's named love; gaps G41, G42, G43 in `docs/games/aspects/state.md`); built by the
order 81 implementer. Within [0036](0036-drawn-once-and-copied.md) (what never changes is painted once and copied), [0039](0039-colour-says-what-a-thing-is.md)
and [0044](0044-paint-says-where-to-go.md) (colour says what a thing is), [0043](0043-the-game-in-the-hand.md) (the pad's room) and
[0047](0047-depth.md) (planes, more speeds, things in front), which stand; order 23's rule for things in front is amended here (below).
Before and after: `apps/viking/tools/review/o81/`.

## Context

Silksong, the bar (ADR 0060), frames every screen with layers: a dark foreground along the foot of the view, a mid-ground between the
lane and the far land, a sky that is never empty, and each layer moving up and down at its own rate as the view climbs. Before order 81
the game had four depth canvases (0.12, 0.2, 0.4, 1) plus speeds inside them (`spedX`, the receding planes; ADR 0047): three to seven
speeds by level, Gamlebyen three. Fifteen things passed in front of him in nine levels and none in seven. Upright, a third of the view
(a fifth to two thirds by level) was rows of nothing but the sky's gradient. Nothing moved vertically at a rate of its own: the far layers
were drawn in the world and went up and down with the ground, except where a level lifted them by hand (`climbed`). Counted in
`o81/before.md`.

## Decision

**1. The near band** (G41, `apps/viking/src/alive/band.ts`). Along the foot of the view, in front of the ground's fill, dark plain shapes
that fit the place: rocks and kelp at the quays, railings and bollards in the city, snow-laden boughs and stumps in the woods, reeds at the
lake, stones and grave rails at the old town, the festival's barriers at the encore. Each level names its kinds as data (`Art.band`, in
its own file; Langkaia's, the first script's level, in feel's file beside its far view). Near-silhouettes: the level's air drawn toward
the game's near-black (`bandTones`: 90, 82, 68 % toward it, a lighter rim where the sky's light falls; snow 30 %), never a colour a
pickup or an enemy uses (the palette test holds it as a field). Sparse: a gap of about 130 art pixels between pieces, never more than half
of any 240-wide view, none taller than 30 art pixels. Each piece painted once and copied; on its own canvas (the page's sixth depth), in
front of the street's and behind him and the words, so it glides at its own speed, **1.5 times the camera's**. With reduced motion it goes
with the ground (speed 1), as every layer does then.

**Why below the lane, and the rule it keeps.** Order 23's things in front pass *between* him and the screen and so may stand only where
nothing he must read lies ahead (`fore.test.ts`); that left seven levels with none. The band does not cross the lane: its highest point
is never over the lowest of these rows on the screen, and where the view has no room under them the whole band sinks out of sight at once
and comes back a pixel a frame: his feet's line and six pixels under it (`BAND_CLEAR`); the lowest top on the screen that anything can
stand on (a street, a ledge, a one-way board, water's surface); the foot of anything he must read on the screen (an enemy still up, a
pickup still there, the rune, the bracteate, the cheese, something thrown: a coin under the water, a crab in a pit). On a touch screen
nothing of it lies under the pad's buttons (clipped out, two pixels to spare). The frame test's walk holds it along every level's route
at every screen it walks (six sizes, three pixel ratios, with and without notches), every third step: no piece over him or what he must read, none over the room it
keeps (`game/frame.test.ts`, `band`).

**Order 23's rule, amended.** "Something in front of him only where `fore.test.ts` allows it" now reads: *what passes between him and
the screen* (order 23's masts, posts, trunks and reeds) only where `fore.test.ts` allows it, at most four a level; *the near band* along
the foot of the view only under the lane, by the rule above. The band is not something in front in order 23's sense: it never crosses
the lane.

**2. More layers** (G42). Six depth canvases, six speeds every level shares: the far layers at 0.12, 0.2 and 0.4, **a mid-ground at
0.6** (`alive/midground.ts`), the street at 1, the band at 1.5; the speeds a level adds inside a layer come on top (seven to ten by
level: `o81/after.md`). The mid-ground is a row of buildings, trees, ships, towers or pillars that fits each level (`Art.midground`, data
in its file), standing on the street's line a little behind it on a bank of land run down under it (the level's ground drawn toward its
shade and a grey), so a view above the street shows the land it stands on, never a gap; over a pit with nothing at its foot neither
bank nor piece (a bank there read as ground: Holmenkollen's pit looked filled), so the view through it stays as it was; hazed toward the air between the near layer and
the street (60 % of the near layer's haze), its windows lit after dusk as the far pieces' are, each piece painted once. Gamlebyen, which
had no near layer, has one (its nearer roofs, `near` in `levels/gamlebyen.ts`). The palette test holds every level painting on all six.

**3. The tall sky** (G42, `alive/upright.ts`). Upright, on top of orders 45 and 58's sky: three bands of small clouds between the high
streaks and the far row, each at its own speed (0.05, 0.04 and 0.03 of the camera's) and drifting a little, faint at night; and the far skyline lifted into the
sky: a range of hills farther than the far layer's, pale with the air (dark at night), at 0.06 of the camera's speed, its foot behind
the far view. A level can say no (`ridge: 0`, `bands: 0`); none does. On its side and on a desktop nothing changes: the sky band is drawn
upright only.

**4. Each layer its share of the vertical** (G43). The page works out, each frame, how far the view stands above where it would rest for
him on the street here (`rise`): the camera against where the same camera, with the pad's room, puts him standing on the street's line
(`alive/rise.ts`: the lowest top he could stand on in each column, solid, one-way or water; where the map has nothing, a ramp's
surface or the level's own ground that does not move (Korketrekkeren's run is a stair of ledges, not tiles), taken as it is; over a
footless pit the nearer edge;
the lowest of these within 80 pixels either way, so crates or a wall beside the street do not lift it, then averaged over 80 more). Each far layer and the mid-ground is drawn `(1 - f) * rise` higher than the ground would put it
(lower while the view is below its rest): the far hills barely move as he climbs a ledge, the near layer more, the mid-ground more, the
ground fully; the band sinks half as much again as the ground (`BAND_RISE` 1.5) and never rises over where it rests. The rise is eased
in toward 32 pixels (`soften`: 32 tanh(rise / 32)): the far layers were drawn to stand on the street's line with feet of their own depth,
and a tower or a long climb moves them past 32 as before, with the ground, as `climbed` already lifts them where a level climbs. Under
each layer moved up its own foot is copied down by as much (`skirt`), only from the street's line (or the view's foot, where the street
lies deeper) less the shift and 24 pixels down to the mid-ground's bank, which hides what is behind it: so what floats higher in it (a
cable, a gull, a crane's jib) is not doubled, and the copy is a band a few dozen rows high (over the whole view's foot it cost an upright
frame about 6 ms on the Pi). A layer moved down needs none; under the ground its top is copied up. Upright the far view's
lift round him (order 45) stands. Held from the levels' data: the frame test's walk records each level's camera at its highest, its
lowest and furthest from its rest, upright and on its side, draws every layer there as the page does into a record of what is covered,
and finds no gap the share opens (`render/depthcheck.ts`: a run of sky under land wider than 32 pixels, not beside any sky that was there
without the share).

## Cost

The rule: a level's heaviest frame at most 10 % more than before (`?debug&perf`, its rectangles and copies). The band is a few copies a
frame; the mid-ground a copy a piece and its bank a few dozen rectangles (runs of one height); the sky's bands fifteen copies and the ridge
one or two. Two more canvases are composed each frame (the order 23 record chose not to add canvases for their composition cost; here the
band has to glide at its own speed in front of the street and the mid-ground has its own haze). Measured in `o81/after.md`. The first
script carries only the page's calls (the rise, the two passes, the skirt's hook): the layers' data rides in the levels' chunks and
feel's.

## Not chosen

- **The band in the lane, between him and the screen**, Silksong's way: here the lane is read for what comes, and order 23's rule left
  seven levels with nothing. Below the lane it frames the play without covering it.
- **Full vertical parallax** (each far layer fixed in the sky as he climbs a tower): the far layers are drawn for the street's height;
  past 32 pixels their feet show. A level that wants more draws its far view taller and lifts it, as `climbed` does.
- **A skirt over the whole layer**: it doubles what floats (the ski lift's cable, gulls).
- **Redrawing the sky's bands each frame**: they are pieces painted once and copied, as the rest of the sky.

## Consequences

- Every picture of a level changes: the band along its foot, the mid-ground between the near layer and the street, upright the ridge
  and the cloud bands. The front page is untouched (the kit's new canvases are the viking page's own: `openPage` takes its factors).
- The band and the mid-ground are data: a new level names its kinds (`Art.band`, `Art.midground`) or has none; the tests ask every level
  for both.
- What only a person can judge: whether it reads as deep at phone size, whether anything pulls the eye from him, whether the band's sinking
  and the layers' parting read as calm or as a stutter (`o81/after.md`).
