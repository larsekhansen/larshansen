# 0078. A sky never empty: high thin cloud, low cloud along the far ridge, the moon's halo, gulls and the cover's shape in every tall sky; the kit's snow kept off what he reads; no mid-ground pops

Decided 2026-12-15 by the order 96 implementer, on the lead's order (`docs/games/orders/96-a-sky-never-empty.md`), from the aspect map's
V5 (V5.1, V5.3, V5.5). Issues #256 (the tall sky), #289 (the kit's snow over the read stretch) and #290 (order 86's loose ends: the mid-ground's pops).
Amends [0068](0068-the-air-that-moves.md) (§3, something in every tall sky; the kit's snow it left falling over the stretch he reads) and
[0064](0064-a-colour-script.md) (§4, the upright sky after dark; what each level's sky holds, now in `COLOUR.md`). Within
[0001](0001-front-page-is-the-cloth.md) and [0005](0005-checking-without-a-player.md) (the front page untouched, its 28 pictures
byte-identical), [0002](0002-code-drawn-pixels-no-asset-files.md) (drawn in code), [0011](0011-levels-on-demand-60kb.md) and
[0035](0035-the-budget-enforced.md) (the first script's budget), [0036](0036-drawn-once-and-copied.md) (painted once, copied),
[0039](0039-colour-says-what-a-thing-is.md) (role colours) and [0040](0040-felt-at-a-glance.md) (the still answer under reduced motion),
which stand. Before and after: `apps/viking/tools/review/o96/`.

## Context

Lars plays on an iPhone held upright, where the top half of the screen is sky. Order 82 counted the plain rows of the tall sky on
screenshots and found Gamlebyen at night 58 % plain and Østensjøvannet 39 %; orders 84 and 86 filled some of it. Counted again before
this order (`o96/before.md`) on today's view, two ways: the test's count (`render/upright.test.ts`: a row is plain when under 1 % of its
pixels differ from a neighbour) said every level was 25 % or under at its own hour, and only Gamlebyen by day (36.7 %) and at evening
(30.9 %) over 30. The eye's count (order 81's rule: a row is empty when 97 % of it lies within 10 of its median) said more: Gamlebyen
33 to 36 % under every sky, Østensjøvannet 31 to 32 %, Slottet and Bygdøy at night 30 to 31. Both found the same two places empty, in
every level alike: between the high clouds near the bar, and most of all a band 30 to 50 art px tall between the far ridge's foot and
the far view round him, where the ridge, the air and the haze over it were one flat colour. A gradient alone is not something in the
sky, and a scatter of one-pixel stars is not much more.

The kit's own snow (`pixelkit/sky.ts`, `snowfall`: 110 flakes drawn on the text canvas in front of everything) fell over the stretch he
reads in every frame of a snowy level: along the classic routes on an upright iPhone, 100 % of frames, 11 to 12.5 flakes a frame over
what he must read. ADR 0068 left it so because the kit could not change for the front page's sake.

## Decision

**1. Something in every tall sky** (#256; amends 0068 §3 and 0064 §4). `skyBand` in `alive/upright.ts` draws, besides what it drew:

- **High thin cloud** (`cirrus: n`): bands of fibres 150 to 220 px long and 12 tall, each fibre rising a pixel every 9 to 16 across a
  lens, broken here and there; by day, at evening and at twilight (not at night, where order 82's thin clouds lit by the moon are),
  never under a grey cover. The first lies across the bar's foot, cut by it, as if it ran on over him. Their body by day goes toward the
  air between the top and the horizon (a blue as deep as the top's, so pale, is the calm outline's role colour).
- **Low cloud along the far ridge** (`low: n`): long flat clouds 120 to 190 px wide lying in front of the ridge's foot, the nearer lower
  and a little quicker with the camera, where the flat band was. By day lit on top, at evening warm under it, after dark lit from under
  by the town's glow (`glow`) or only touched by the moon.
- **The moon's halo**: after dark, round the kit's moon where it shows (`horizon:`, the level's horizon as the page gives the kit), three
  faint rings broken at their edge, 39 px across; not under a cover or where a level's own sky (`looks`) has none.
- **Gulls by the sea and the river** (`gulls: n`): white with grey tips, each wheeling slowly on a wide flat ellipse (a round in about
  half a minute), a wing beat now and then (a fifth of a second, under three a second); still with reduced motion.
- **The cover's shape**: under a grey cover (Holmenkollen) two rows of darker bellies with a lighter seam over them, the far row toward
  the low air, drifting very slowly.
- **The contrail crosses** slowly where a level has one (`trail`), where it stood still.

Each level's sky as `COLOUR.md` now gives it (its "What its sky holds" column). Nothing new is as bright, saturated or quick as a figure
or a tell; nothing is red; the far things move with the camera at 0.004 to 0.08 and drift at 0.001 to 0.035 px a step; with reduced
motion all of it holds still (the upright test draws every level at four moments). The plane's light (order 86) is bright two thirds of a second in two.

The upright test (`render/upright.test.ts`) holds the plain rows over his head at **30 %** of the screen under the bar or under in every
level, measured by day, under its own sky, and now at night as well (over his head only: the bands under him at night are another
matter); it prints the share empty to the eye beside it. `?debug&tall=0` draws the tall sky as it was (and the kit's snow as it fell).

**2. The kit's snow kept off what he reads** (#289; amends 0068's consequence). On the viking page only: feel's file (`snow` on the
feel, `snowOff` in `alive/air.ts`) drops each of the kit's flakes that would meet what the near motes keep off (`keepOff`: the stretch
he reads, every enemy with room for its tell, everything thrown, every pickup, the rune, the bracteate, the cheese, a boss's body), and
thins them over 14 px round it, each flake going at its own distance (the kit draws every flake in one colour, so none can fade). The
page hands the kit's overlay the kept flakes; the kit is unchanged, and the front page with it. The frame walk's `airFaults` now counts
the kit's snow too where it falls (Holmenkollen, Gamle Oslo, Langkaia under a winter sky), with a planted fault (`air.test.ts`): along
the classic routes, no frame with a flake over what he reads (100 % before).

**3. Order 86's loose ends** (#290). A mid-ground piece no longer pops where the street steps (`clearance` in `alive/midground.ts`).
It was asked whether a ledge's paint stood among the rows in front of which it stands, at the street under its middle; that street moves
with the view where the street steps, so a ledge's row came into those rows or left them in one step and the piece stood whole one step
and was gone the next. Where the street steps within `EASE` of it (and something could be refused there at all), its clearance is now
how far its middle may move before the rule would refuse it, each place asked at its own street: a distance along its way, so it sinks
and rises over 24 px of its travel as anywhere else. Where the street is flat, as before. Pops 19 → 0 in the game (Akershus 11 → 0),
held by `alive/fore.test.ts`; hidden as before within a point (Akershus 32 → 31 %, Stortinget 38 → 37), sunk in part a little more
where it popped (Akershus 6.9 → 9.5 %). Tried first and dropped: asking each column at its own street (it stood pieces in front of a
ledge's paint at their own feet, which `fore.test.ts` refuses), and easing by how far a ledge's row is from those rows (it sank pieces
in front of every ledge just over the street: the encore's 0 → 46 % of the time). The seeded streams order 86 named (`starSheet`,
`flakeSheet`, `seeded(53)`) do not bunch and stay as they are; Østensjøvannet's band piece stays where it is (`o96/after.md`); what
moves in a second is counted in every level (`o96/after.md`).

## Consequences

- The first script grows by the overlay's hook only (the snow's keep-off is in feel's file; the sky's new pieces are in feel's file and
  the levels' files).
- A new level names what its sky holds: `cirrus`, `low`, `gulls`, `plane`, `trail` and `horizon` in its `skyBand` call, as `COLOUR.md`
  gives its hour and weather.
- The eye's count is stricter than the test's and is not held: at night Slottet (30 %), Østensjøvannet (30 %) and Stortinget (35 %,
  its station's roof) stand at or over 30 by it.
- Undo: `TALL96.on = false` in `alive/upright.ts` (or `?debug&tall=0`) for both; a level's new fields out of its `skyBand` call for one
  level; `snow:` out of the page's `drawOverlay` call for the snow alone. The pops' mend is not behind the switch: `clearance` in
  `alive/midground.ts` back to order 86's body (drop the `!flat` branch, `near` and `refused`).
