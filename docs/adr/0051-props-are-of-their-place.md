# 0051. Props are of their place, asked three questions, and drawn as the ground is

Decided 2026-11-17 by the planner (order 28, "the last flat things"), with Lars away and his standing instruction: "keep looking
for more assets that should have increased details. and consider them with the rest of the game. interaction, fit, thematics,
etc. ... remember to write docs too btw." Carried out by the order 28 implementer. Within [0049](0049-the-ground-is-textured.md)
(the textured set and its band), [0044](0044-paint-says-where-to-go.md) (what the paint, the cyan and the red mean) and
[0050](0050-the-glamour.md) (neon is the glamour's).

## Context
Orders 23 to 27 redrew everything that moves, everything picked up, the ground and the invaders. What was left in rectangles was
listed in the roadmap (since order 64 in `docs/games/handbook/history.md`, under order 26): lamp posts, railings, panel doors, the
sauna rafts, the sheds' plank walls, the rowing boat, carriers' bodies, and the line map, which is the first thing a visitor sees
after the card. The order asked that each be judged against the whole game, not only drawn better.

## Decision
- **Three questions of every thing**, answered in a table before drawing (`apps/viking/tools/review/o28/before.md`):
  - *What he does with it.* A thing he stands on keeps ADR 0044's yellow paint, which the page puts on its top over whatever is
    drawn; a thing he uses keeps its cyan corners; a thing that hurts its red outline. More detail never makes a harmless thing
    look like one of those: no railing has a lit top over a shadow line (its rails are a line with a glint now and then), no
    prop is in a coin's amber or a rune's gold, nothing is shaped like a door that is not one, and every top he stands on is
    where it was, row for row.
  - *Does it fit its level.* A prop is of its place, with what is true of Oslo: the old town's cast-iron lantern on a fluted post
    (Gamlebyen, Vålerenga, Ekeberg's viewpoint), the square's lamp with its broad hat in cast iron (Rådhuset), a park's lantern
    in the bridge's wrought iron (Vigelandsparken), plain galvanised steel at the harbour (ready in the kit, `lamp("harbour")`,
    for a level that has one); a tube railing at Ekeberg's viewpoint (the railing in Munch's Scream), cast-iron bars on Rådhuset's
    balcony and the terrace at Vålerenga, a twisted rope at Vigelandsparken's broken span; tarred planks on the sauna rafts, a
    clinker boat, a mesh fence and a corrugated container at Bjørvika's site, the island ferry's plates and red band.
    Place names are fine; no addresses (ADR 0014).
  - *Should the glamour touch it.* Props are Oslo, and Oslo is natural: no prop uses a neon of the glamour's family. The map's
    mirror balls are already the glamour's; they now hang from a bracket clamped to the rune stone instead of from nothing.
- **What the invaders throw is theirs.** Order 27 left shots un-glammed. Each now trails three pixels of its level's first neon
  (the lean, as its thrower's marks are), fading, drawn over the night's tint so it glows after dark, starting clear of its
  outline. The shot itself and its outline are untouched, so it is at least as visible as before, and the neon is one of the
  family the palette test already holds ten or more off every field of every level. None once the shield has spent it (it
  falls, harmless), none inside the rune's ring of daylight (the glamour is lifted there), none with reduced motion. Drawing
  only (`trails` in `render/feel.ts`). A frame of sheen on the shot itself was not chosen: shots are four to six pixels, and a
  sheen there would have taken their own colour from them.
- **Drawn as the ground is** (ADR 0049): a prop is a per-pixel piece in three to five tones of one material, lit on the left, a
  shadowed foot, its grain (planks' streaks and nails, iron's flutes and collars, concrete's formwork, rope's twist), painted
  once onto its own canvas and copied: one copy a prop a frame where it was two to twenty rectangles. The kit is
  `apps/viking/src/alive/props.ts` (in `feel`'s file); Langkaia, which is in the first script, reaches it through two hooks
  (`TEXTURED.walls`, `TEXTURED.prop`), and moving its old drawings out made the first script smaller (59.51 to 59.07 kB).
- **The line map is drawn as a level.** Each station's skyline is a piece of its own: the Barcode and the Opera's slope,
  Akershus's battlements and copper spire, Rådhuset's two brick towers and its clock, the palace's portico and flag, the jump at
  Holmenkollen, the mill and its fall, spruces with spires, the parliament's round hall, the restaurant on Ekeberg's brow,
  Vålerenga's wooden houses and the church's spire, Fram's hall and a dragon prow, the Monolith and its limes, the sledge run,
  the lake and its hide, a tower going up under a crane, the ruined church. Tall parts stand clear of the rune stone over the
  station. The viaduct's piers are concrete with a bracket under the deck and stand in the water (the fjord's colour over them
  below its surface); the decks have joints and bolts; the station marks are enamelled; the water darkens in bands.
- **Two debts closed.** The ground joined order 22's band with one of its own (`render/palette.test.ts`, "the lane's ground keeps
  a band of its own"): middle saturation at most 0.6, nine tenths at most 0.8, the middle eight tenths of its value within 0.35;
  and every material quiet in itself, the mean lightness between neighbouring pixels at most a sixth of the figures' contrast
  (6.4). Akershus's fortress (8.3) and Gamlebyen's quay planks (7.1) were over it: their joints were quietened (6.2, 6.0); the
  band was not widened. The worktree that measured the first script larger: see `apps/viking/tools/review/o28/after.md`.

## How it is held
`alive/props.test.ts`: every level draws its lamp posts, railings, walls, doors and boats from the kit (a table of what each level
must draw), and no level imports the kit's flat `lampPost` or `panelDoor` (the front page's, untouched); no prop colour within 8 of
the glamour's family; every material in order 26's band; and no level's props nearer any role than its flat props were, or than
10, whichever is less (role by role, every colour new to its props).

## Not chosen
- **A sheen or neon body on the shots**: they are small; their own colour is what tells a chip from a stone.
- **Glamming any prop**: neon would make a lamp post read as theirs, and the reading "neon is the spell" would blur.
- **Lighter tones for painted wood and grey metal**: a painted plank lit toward white came nearer his skin and the coins, a lit grey
  nearer his helmet; walls and doors keep no tone lighter than their paint, iron none lighter than the lamp's hat.
- **Redrawing the trains and the trams** as pieces: they are drawn a column at a time and clipped by the tunnels and the track,
  with doors, windows, stripes and bogies already; a kept piece would need the same clipping.
- **The kit's own lamp post and doors changed**: the front page shares them; everything here is the viking game's.

## Consequences
- A level author adds a prop from the kit (`lamp`, `railing`, `plankWall`, `panelDoor`, `post`, `ladder`, `leg`, `rowboat`) or
  draws one with `prop` in its file: DESIGN's "Props at arm's length".
- Rectangles a frame fell where the props were (each one copy); see `apps/viking/tools/review/o28/perf.md`.

## A second look (order 31, 21 November 2026)
Order 31 walked every level, the encore and the map again at both sizes by day and under each one's own sky, with the same three
questions (`apps/viking/tools/review/o31/before.md`), and drew the three things that most let their surroundings down: the blue tram
at Ekeberg and Vålerenga (it was a blue box with lamp-yellow windows by day; now one piece from the kit, `tramSide`, glass by day and
lit after dark, its doors, bellows and panel joints, held to what shows of it where it goes in under the ground or rises out of its
slot), Vigelandsparken's main gate (granite pillars in courses under a moulded cap, and wrought-iron lanterns where grey slabs and
dark boxes stood) and Korketrekkeren's lanterns (a grey post with a box on top; now the lit trail's tarred wooden pole with an arm
and a hood, as Oslo lights its ski trails). The rules above held: no neon, no lit band on a cap, nothing nearer a role than what it
replaced (`alive/props.test.ts`, whose table of the old drawings now has the tram's colours).

## The logs and the chairs (order 32, 21 November 2026)
The two things order 31's second look named as the flattest left in the lane are drawn so too: Akerselva's logs (one piece a variant,
round, lit along the top and shaded to the wet underside, bark in fissures with a knot or two, each end sawn with a ring in its lighter
face; only what is above the water shows as before) and Holmenkollen's chairlift chairs (the grip on the cable, the hanger tube, a back
of two red slats on its uprights, the seat of slats, the frame, a footrest on two rods). Both keep their boxes and their tops, which the
page paints yellow; `alive/props.test.ts` holds their colours against their old drawings'.
Order 33 (22 November 2026): the chairs' back of slats is the frame's painted steel; in the arena's red it was a field 6.1 from the
warning red, which is what hurts (ADR 0044, amended; `render/warning.test.ts`). The seat keeps its red, under the paint but for its foot.

## The plainest things (order 51, 29 November 2026)
Order 51 laid everything drawn on one table (`apps/viking/tools/review/o51/before.md`: every figure's sheet and every level's own set pieces
in place, by day and under its sky) and redrew from the top of its ranking what had become the plainest beside its neighbours, by these
rules, as pieces kept and copied: Gamlebyen's stave-built market hall and its stall (with the props kit's dragon heads in its own weathered
timber), its two longships at the quay, Vigeland's fountain's six giants, Ekeberg's eight sculptures and Ekebergrestauranten, Akershus
castle's buildings, stair tower and hoist, Østensjøvannet's nest rocks; Nordmarka's moose and the parked snow plough by their own frames.
Two things were added to the kit for it: `silhouette` and `sculpt` (DESIGN's "Props at arm's length"), so a figure in bronze or stone, an
animal's body or a boulder is lit from the top left by its own outline; and the dragon head is kept by its carving's tones. The props test
holds every new piece as it holds the rest (Østensjøvannet's nest rocks' old colours added to its table): warm wood, lit bronze and the
copper's own green were weathered toward grey where they came within 10 of a coin's copper or the paint's teal.

## The palace and the rest (order 52, 29 November 2026)
Order 52 (`docs/games/orders/52-the-palace-and-the-rest.md`) redrew, by these rules and as pieces kept and copied while on the screen, what
order 51 left at 2 (`apps/viking/tools/review/o52/after.md`): Slottet's palace (the building it is: plaster lit from the top left, its
pavilions and middle standing forward, the portico and the giant order, the pediment and the flagpole on its apex, a low slate roof; every
ledge he stands on where it was), its square (gravel, from the textured set) with two lamp posts of the old town's cast iron, its eight town
houses and the hotel on the corner (no two neighbours alike; no shop's or hotel's name), Holmenkollen's tower, start hut, inrun and a judges'
box, Rådhuset's bells (bronze, sized by their notes), Stortinget's trains, and the riveter's bolt, the slinger's stone, the squirrel's cone
and the brown cheese by their own frames. What was decided with it:
- **A building that was scenery drawn flat takes its old colours into the props test's table** (`OLD` in `alive/props.test.ts`) when it
  becomes a prop, as Østensjøvannet's nest rocks did in order 51: the rule stays "no nearer any role than its flat drawing was, or than
  10". Slottet's palace was always 5 from a coin's glint (its cream), Holmenkollen's jump's darkest steel 8.7 from his helmet, Stortinget's
  trains' lit windows the kit's lamp, 7.7 from the paint; the new drawings keep to those bounds and to 10 everywhere else.
- **The trains are pieces after all** (this record's "Not chosen" said they could not be for the clipping): one piece a train, copied under
  a clip of the rectangles that show of it over the platforms' edges, at the tunnel mouths and down into the slot, as Ekeberg's tram is held
  at its stop (order 31). Their livery is the game's own (a warm grey-white, a band of bottle green), the line's red stripe gone with the
  line's number; a destination board says DEPOT for the local, as the sign on platform 2 says it goes, and EKEBERG for the express, a
  station of the game's own line. No real line's number.
- **A building's panes are lit only while it is on the screen**, so the night costs nothing where it is not; a band of panes lights some of
  them, not all (a lit row reads as the paint).
- **What is thrown keeps its size.** The bolt now reads as a bolt (a head on a threaded shank); the stone and the cone, four to six pixels
  inside a two-pixel outline, have no room for more than their shape and a lit side: said, and left, as the order allowed.

## The places in rectangles (order 53, 30 November 2026)
Order 53 (`docs/games/orders/53-the-places-in-rectangles.md`) redrew, by these rules, the level set pieces order 52's table still marked 2
because they were rectangles beside neighbours drawn per pixel (`apps/viking/tools/review/o53/after.md`): Slottet's Stortinget, theatre and
University; Akerselva's T-bane glass at Nydalen, Myrens verksted, the chimneys, Nydalsdammen, Bjølsen's silo and mill house, Hjula veveri,
Runesmia and its anvil, the footbridges, the flume, Aamodt bru and Vaterland's houses; Bygdøy's halls (Fram's, the Kon-Tiki museum's, the
viking ship hall and its stepped gable) and its boathouses; Rådhuset's ferry terminal; Ekeberg's trestle and the stone gate's legs;
Korketrekkeren's gap and Midtstuen's shelter; Vigelandsparken's rose beds and the courtyard's hedge. Every ledge and door where it was. What
was decided with it:
- **The props kit has building parts** (`apps/viking/src/alive/building.ts`, in `feel`'s file): walls (plaster, brick in courses, cut stone,
  concrete with its weather), windows (framed, round-headed or an iron frame of small panes), hoods, small pediments, arches, cornices,
  columns with their capitals and bases, a pediment, a balustrade, a mill chimney and a statue. They paint into a level's own piece; the
  level keeps and copies it. The palace and the town houses of order 52 keep their own drawing (their pictures are as they were).
- **A statue is a plain bronze figure on a plinth**: nobody's likeness, no name on it (the theatre's two; the old drawing's comment named
  two real people and no longer does).
- **A level's old flat colours go into the props test's table only where its new props need the old bound**: Slottet's public buildings
  and Akerselva's industry keep inside the stricter bounds as drawn, so theirs were not added (Stortinget's old copper would have let a
  colour come within 7.3 of the paint's teal); Bygdøy, which had no props, has its boathouses' old colours, as the rule needs a table for
  every level that draws a prop. Vaterland's ochre house is a paler ochre: its old paint was 2.2 from a coin's gold, with a coin in front.
- **Scenery of the ground's own material is not a prop**: Korketrekkeren's gully of snow is painted once as a piece (`custom` from the
  textured set's module) and copied; the props test's calm bound is for things.
- **A large wall that never changes is a piece of its own** (Bygdøy's halls' walls, `wallPiece` in `levels/bygdoy.ts`): outside a browser a
  kept strip draws its whole drawing once for every strip, and the walls' finer texture made the viking suite some 15 s slower; as a piece
  each is drawn once a view there, and the ships stay in their strips over them. Where there is no page a prop's runs are drawn joined down
  its rows (`rectsOf` in `alive/ground.ts`). The pictures are the same either way.
- **A light behind a nearer building shows through it after dark** (a light is drawn at the end of its pass): Stortinget now ends where the
  town house by Spikersuppa begins, so none of its panes is behind that house.
- **Rådhuset's ferry terminal lights its own windows**: the kit's `pane` drew them (the lights test's `pane props` row at Rådhuset is gone
  into `terminal`'s).

## What answers him (order 54, 30 November 2026)
Order 54 (`docs/games/orders/54-what-answers-him.md`) took the other half of Lars's standing word, "interaction, fit": it looked at what in
each level answers him and what lives by itself (`apps/viking/tools/review/o54/before.md`) and gave the poorest places small answers of their
own (`o54/after.md`). What was decided with it:
- **A place may answer him, by drawing only, from the props kit** (`apps/viking/src/alive/answers.ts`, in `feel`'s file): snow, petals or
  powder let go as he passes, small birds that lift off and come back, grass and ferns that bend aside, footprints in snow, rings on water, a
  rope that swings. Each is of its place (the jackdaws of a fortress, the sparrows of a square, a coal tit in a spruce forest, a rose bed's
  petals, the bog's water), small and unhurried, the calm side of ADR 0058; the glamour touches none of them.
- **An answer reads the play and never writes it.** What it remembers is worked out every step from the play by `render/feel.ts`'s step
  (`stepAnswers`), never by the drawing, so a still picture after N steps is what play leaves; it draws no random number. A run of every
  level's route with them is the same, step for step, as one without (`alive/answers.test.ts`), and the sloppy player's run files are
  byte-identical.
- **Nothing that answers reads as a danger, a thing to take or a tell**: its colours keep off every role's by day and off the warning red,
  the paint and what he takes under the level's own sky (the sparrows are a greyer brown than a real one's chestnut, which came
  near a skilling's copper); none stands where a level's own warning looks like it (dust and rings at Gamlebyen, powder by Korketrekkeren's low
  branches, rings where a pad sinks).
- **With reduced motion an answer is still, or a single change of state** (a flock gone and back, a print that appears and stays); nothing
  flickers (`render/reduced.test.ts`, part 8). No answer has a sound: no sound of its family exists, and none was made.
- **Bygdøy's rope barriers** are drawn over the ship hall's wall piece, not in it, so one can swing; the hall's pictures are otherwise as they were.
- Not taken: rings on Rådhuset's harbour (tried: by the ferry at the quay and among the harbour's own sparkle they did not read; the bog's
  dark water at Nordmarka keeps its rings); a window or lamp that warms as he passes after dark (a light that changes with where he is would ask the lights' census and
  colours again, ADR 0054), a flag stirred by his dash (a level's flags are the checkpoints, which answer him with their tick), a bell that
  swings more (Rådhuset's already sways and rings when he stands on it), anything in Langkaia (the first script's level: what it draws costs
  every visitor).

## A second look, and the rest of the answers (order 55, 30 November 2026)
Order 55 (`docs/games/orders/55-a-second-look.md`) looked again, at a phone's two sizes, by day and under each level's sky, at everything
orders 51 to 54 drew (`apps/viking/tools/review/o55/second-look.md`), and gave the levels order 54 left answers of their own
(`o55/after.md`). What was decided with it:
- **A thing that cannot be made to read is taken out, and a thing that reads is left alone.** Nordmarka's rings on the bog were not seen at
  all (the bog is in the forest's dark, his lamp turned the way he walks on) and are gone; the `ripples` kind stays in the props kit,
  unused, for a place where water is open and lit. Holmenkollen's prints, Vigelandsparken's petals, the stall's stockfish and Rådhuset's
  bells did not read and were mended by drawing (a dent in the snow's shadow blue; petals two pixels long in the bed's mid pink; pale
  fish with a head; a shine of worn bronze); everything else was left.
- **With reduced motion a flock that lifts says that it flew**: each bird drawn once in the air off its perch, wings up, for a second, then
  gone, back at once long after (three still states), where it was simply gone (ADR 0040's still form, for an answer).
- **The first script's level may answer him from feel's file**: Langkaia's gulls on the quay's bollards are registered and drawn in
  `alive/langkaiaanswers.ts`, through feel's `invasion` hook, which the page calls for every level after its backdrop; Langkaia's own file
  and the first script are untouched (the first script's bytes move only by the chunks' hashed names).
- **A bird stands where nothing else is**: not beside or over a coin (it could be taken for something to take), not on an enemy's patrol,
  not under a glammed bird of its kind. Ekeberg's blackbird sits in the steel ring, because every slab over a sculpture carries coins.
- **A level may draw a kind's stems itself** (`tufts(..., own)`, `leanOf`): Østensjøvannet's reeds, drawn and swaying as before, lean away
  from him as he walks through them, their lean the props kit's memory; stems taller than he is part wider than eight pixels, or the
  parting is hidden behind him.
- **Water birds without a wake where the water warns with a glint** (Østensjøvannet's mallards: its pads and heron warn by stirring and
  glinting water). A crowd lifts its own flags (Slottet's), on a stick darker than theirs: their stick is 6 from a coin's dark gold, which
  nothing that answers him may come near.
- Not given any, with why: Bjørvika (no bollard on its quay; a gull would be the one natural bird on a site whose birds are glammed),
  Stortinget (a newspaper's page on the pale platform would be a pixel tall, as the petals were), the encore (the show answers him; a bulb
  that dims with where he is would be a light that changes with him, which the lights' census would have to be asked again for, ADR 0054).

## Loose ends (order 56, 30 November 2026)
Order 56 (`docs/games/orders/56-loose-ends.md`) tied what order 55 left (`apps/viking/tools/review/o56/after.md`). What was decided with it:
- **Where an answer rests is a tile from what a player must tell it from**: every bird, water bird and lifted flag, where it rests,
  stands 16 pixels or more (the gap between the two boxes) from a coin, the cheese, the bracteate, the rune, the shield, a door's or a
  bench's mark of the use cyan and an enemy where it starts, in every level, held by `alive/answers.test.ts`. A tile because order 55
  moved every bird that stood 0 to 10 pixels from such a thing and judged clear every place 20 or more from one; at a phone's size two small
  things nearer than twice a bird's width read as one thing or a pair. The answer moves, never the coin, the door or the enemy: eleven
  birds moved (Akershus's three flocks, Rådhuset's sparrows by the terminal, a sparrow on Vigelandsparken's hedge, a pigeon on Hjula's
  sills, Langkaia's second gull) and Slottet's crowd lifts no flag where a lifted one would stand within a tile of them (`clearOf` in the
  props kit, for a level that places many by a rule). Not in the rule, looked at by eye instead: a sign's board on its post (its mark is
  as wide as its words), a checkpoint's flag, a cannon (Akershus's inner wall's jackdaws were moved off its far end, where a cannon hid
  them).
- **His prints in snow are a trail**: a dent five pixels long under a lip of the snow's own white, the far foot's and the near foot's two
  rows apart, half a stride on, a print every eight pixels, fading after four seconds and gone at five (with reduced motion they stay as
  they came). Order 55's two-pixel dents read as the crust's texture at a phone's size; these read as a staggered trail behind him. The
  lit lip hardly shows on the white crust.
- **Bjørvika has a gull** on the site fence past the gate (order 55 gave it none: "a gull would be the one natural bird on a site whose
  birds are glammed"): the harbour's own, as at Langkaia one station along the quay, on the quay where none of the site's warnings is.
- **Not taken**: a newspaper's page on Stortinget's platform that his wind lifts and settles, built as a kind of its own and looked at in
  place: lying flat in a side view it is a sliver two pixels high, tumbling a speck behind him; at a phone's size it did not read as a page,
  and it is out (the kit keeps no unused kind for it).

## The mound, the map and the cards (order 57, 1 December 2026)
Order 57 (`docs/games/orders/57-the-mound-the-map-the-cards.md`) looked at the three places orders 51 to 56 had not: the maze in the mound,
the line map, and the cards round play (`apps/viking/tools/review/o57/before.md`, `after.md`). On the line map, drawn as a level since order
28, by this record's rules (what he does with it, does it fit, no glamour), as pieces kept and copied:
- **The mound on the map** (the secret way to Jernhaugen) is an old barrow, not a garden bump: turf a little darker and older than the
  garden's grass, lit on its left flank and in shade on its right, tufts over its outline; a passage of dressed slabs held by iron cramps;
  two boulders at its foot; three standing stones on its crown, the middle one with a rune cut in it. The door is the kit's, where it was.
- **The branch's embankments** are turf under the track and the dip's own earth in clods with stones (they were a column of one flat earth
  a pixel), and on an upright screen the dip's ground goes on down through its layers into dark wet earth (order 45's brush, the dip's
  columns only: the map's foot elsewhere is open over the fjord, which the brush would take for a pit).
- **The longship at anchor** at the end of the line, the game's last picture, is drawn as Gamlebyen's are since order 51: clinker strakes,
  round shields with a boss, its sail set and drawing, the stays, the dragon's head and the stern's spiral. Where it lies, its bob, lantern
  and reflection as they were.
- **The gate across line 2** is a hoarding of plywood sheets with screws between timber posts, its stripe where it was.

## One walk through all of it (order 63, 5 December 2026)
Order 63 walked the whole game once where orders 51 to 62's work meets (`apps/viking/tools/review/o63/walk.md`). Two things of this
record's were mended where another order's work hid or undid them:
- **An answer drawn behind a front layer is placed where that layer lets it be seen.** Slottet's pigeons on the palace square (order 55)
  are drawn behind the crowd at the near kerb, and the crowd's held flags (order 25) stood across two of the three: at a phone's size
  they were not seen. The crowd holds no flag up over them now, by its own rule (`FLAGLESS`, orders 31 and 48, as over the first pigeon and
  the balloon carts). Order 56's rule keeps a lifted flag off a coin; it says nothing of a held one.
- **A building's piece stands on what its neighbours stand on.** Akershus castle's round stair tower (order 51) was plaster from its cap
  to the water's line beside blocks that turn to the fortress's stone under their plaster; upright, and from the ward on its side, it
  stood as a white shaft from the grass past the walks. Its plaster ends where theirs does now, and the stone goes on under it.

## Signs, flags and cannons (order 65, 6 December 2026)
Order 65 (`docs/games/orders/65-loose-ends.md`, `apps/viking/tools/review/o65/after.md`) brought into order 56's rule for where an answer
rests what order 56 looked at by eye:
- **A tile from a checkpoint's flag and from a cannon**, as from a coin: both are things of play (the place he comes back to, a thing
  that throws him), and a bird or a lifted flag beside one reads with it. Akershus's third jackdaw on the outer wall moved a merlon from
  the cannon at the wall's end (it stood 9 pixels off it); Slottet's crowd lifts no flag within a tile of a checkpoint's flag (`clearOf`
  reads the flag's letter, its pole and its cloth flying): twelve lifted flags stood 0 to 11 pixels from the five flags' poles and cloth.
- **Nothing behind a sign's board.** A board is drawn after what rests by it, so a bird behind it is hidden; a bird beside or under it
  reads as a bird by a sign, which is no fault (Langkaia's gull on its bollard under "The quay", order 56's place and order 63's "reads as
  meant", stands 9 pixels under it). A board is as wide as its words, measured now in the widest font the game is seen in here
  (`render/widest.ts`) at a phone's sizes: on a phone a board is about twice as wide in art pixels as on a desktop (its words are 11 CSS
  pixels at about a third more CSS pixels to an art pixel), which no one had measured. Ekeberg's blackbird sat inside the steel ring's lower
  curve, wholly behind the "Skulpturparken" board on a phone; it sits on the ring's plinth beside the ring's foot now. Bjørvika's gull stood
  two pixels behind the board's corner and is a pixel further along the fence.
- Held by `alive/answers.test.ts` ("where it rests"); on origin/main's placements it names fifteen.

## The quiet places (order 66, 6 December 2026)
Order 66 (`docs/games/orders/66-quiet-places.md`, `apps/viking/tools/review/o66/before.md`, `after.md`) counted, for every level and the
encore, the longest stretch of the route on which nothing answers him and nothing else is alive, and filled the quietest where an answer
of the place fits. What was decided with it:
- **Quiet is counted, and the count is held.** A stretch is quiet where no answer stands, nothing on the street lives by itself or
  changes with where he is, no light is lit after dark, and no enemy, sheep, troll, boss or thing thrown comes at any step of the route,
  and the level's own sky does not snow (`apps/viking/src/alive/quiet.ts`, order 54's census as a module). Each level's longest is held
  by `alive/answers.test.ts` and may not grow. Counted so, on the screen nothing is quiet for long anywhere (with nothing alive within
  half an upright screen of him, the longest run is 22 columns, at Korketrekkeren's gap); the island at Østensjøvannet, 37 columns at the
  street, is not quiet with its nesting gulls and coot counted.
- **A new bird is of no kind the invaders glam** anywhere in the game: a dipper, an eider, a white wagtail and a fieldfare, where the
  kit's pigeon and gull of orders 55 and 56 share a kind with glammed ones (placed then only away from a glammed bird of their kind). A
  bird may bring its own letter maps (`bird(name, ink, rows)`), placed by its own size (`ox`, `oy`).
- **Of the place, or nothing.** Korketrekkeren's gap has a dipper on the old bridge's stump (a bird of streams in winter), Akershus's
  harbour eiders between the piers, Langkaia's quay two wagtails, Bygdøy's yard two fieldfares. Where nothing of the place fits it is
  kept with why: Vigelandsparken's plateau steps, Rådhuset's passage through the tower, Nordmarka's forest floor, Bjørvika's floor,
  Stortinget's ticket hall.
- **A bird a sledge comes at is set off from further** (the dipper at 112 pixels where a flock's is 48): a bird set off nearer would be
  overtaken by the sledge and fly through him.

## The plainest things again (order 67, 6 December 2026)
Order 67 (`docs/games/orders/67-the-plainest-again.md`, `apps/viking/tools/review/o67/before.md`, `after.md`) marked everything drawn
again by order 51's method, fifteen rounds after it, against the neighbours as they are now, and redrew from the top of its ranking by
these rules, as pieces kept and copied while on the screen: Bygdøy's Oseberg ship on its cradle, Fram and Gjøa, the loft over the passage
and the two storehouses, the Bygdøy ferry, the ticket kiosk at Rådhusbrygga and its bollards, the balsa raft and the reed boat;
Gamlebyen's St. Clement's ruin; Korketrekkeren's Frognerseteren and the sledge shed; Ekeberg's three wooden houses at the hill's foot;
Vigelandsparken's Wheel of Life; Østensjøvannet's hides. Every top he stands on, every box, beat and route where it was. What was decided
with it:
- **The props kit has Oslo's old timber, for any level that has it**: `logWall` (round logs laid one on another, each lit along its top
  and shaded under, the chinking between, checks and knots, the logs' ends standing out at the corners) and `shingles` (courses of
  round-ended shingles, set half a shingle over, the verges lit and shaded) in `alive/props.ts`; and the old wooden house (`woodenHouse`
  in `alive/building.ts`): Vaterland's at Akerselva moved there verbatim, its pictures byte-identical, and Ekeberg's drawn with it.
- **Round yellow discs along a rail read as coins.** At a phone's size the Oseberg ship's shields, drawn round with a boss, were a row of
  skillings; the ship stands in its hall without shields, and is drawn so now. The raft's sun stays a square for the same reason.
- **Scenery drawn flat that becomes a prop gives the props test its old colours where its new drawing needs the old bound** (order 52's
  rule, kept strict as order 53 kept it): Bygdøy's ships, rafts, storehouses, ferry and kiosk (the balsa, the reed and Fram's yellow were
  always 6.7 to 9.5 from his skin), Frognerseteren's warm glass (5.7 from a coin's gold, as it always was). Ekeberg's ochre house went
  paler instead, as Vaterland's did in order 53 (its old paint is 2.2 from a coin's gold).
- **A texture is drawn inside its outline.** St. Clement's ruin's joints and blocks were drawn on every row from its highest point, so
  over its broken top they stood in the sky as a lattice, since the level was built; its stones keep inside its outline now.

## The next look (order 68, 6 December 2026)
Order 68 (`docs/games/orders/68-the-next-look.md`, `apps/viking/tools/review/o68/before.md`, `after.md`) took the 2s order 67 named for
the next look, by these rules, as pieces kept and copied while on the screen: Rådhuset looked at as one place (its island ferry, its
towers' windows, the granite relief over the passage and the painted wooden frieze along the middle building, all invented, of the kind and
not the ones on the building; the passage itself); Vigelandsparken's Monolith; Holmenkollen's lift by the tower, its station's shelter
roof and the snow cave; Akershus's well and copper spire; Ekeberg's quarry faces; Fram's, Gjøa's and the yard boat's rocking decks; and
the fortress guard's coat in his own frames (his box, frames, beat and outline as they were). Every top he stands on, every box, beat and
route where it was. What was decided with it:
- **Two ferries, two boats.** Rådhuset's island ferry is not Bygdøy's: a longer harbour boat, its saloon the length of the main deck under
  the roof he rides and its wheelhouse at the bow end under the same roof behind raked windows, where Bygdøy's is a short boat with its
  wheelhouse at one end over an open deck. Each its own kind (`ferry`, `bygdoy ferry`).
- **A figure in a relief throws its shadow on the ground it stands proud of**, and a column of many figures is lit body by body (each pixel
  by whether the pixels above, left, below and right are its own body), where `sculpt` lights a shape only by its outline.
- **The Monolith's tip is joined to its column.** Its rounded tip had stood two rows clear of the column, a cap in the air, since the level
  was built; the two rows are filled at the tip's own width (its height, the column's outline and every ledge as they were).
- **A thing that moves a segment at a time is a small piece a segment**, copied where the thing has it this step (the rocking decks): the
  deck's box, its rocking and its timing stay the deck's.
- **A lamp's glass is drawn over a piece in the lamps' own yellow**, not in the piece: as a prop's colour it is 7.7 from the paint (the
  props test). The passage's lanterns are so.
- **Scenery drawn flat that becomes a prop gives the props test its old colours where its new drawing needs the old bound** (order 52's
  rule): Akershus's copper spire (its patina 7.3 from the platforms' teal, as it always was).

## One walk, ready for him (order 69, 7 December 2026)
Order 69 (`docs/games/orders/69-ready-for-him.md`, `apps/viking/tools/review/o69/walk.md`, `after.md`) walked the whole game once more as
a player meets it on a phone and settled by looking the two doubts order 68 left about its own drawing. What was decided with it:
- **Glass by day takes a little of the sky.** Rådhuset's tower windows, in their deep reveals, were glass of one dark slate in a dark steel
  frame: at a phone's size, at eight by fifteen screen pixels each, they read as holes in the brick. By day the pane under the first
  transom on the right is pale with the sky, a glint sits at the glass's top left and a streak crosses the left; the reveal, the sill and
  the lintel as they were, and after dark the glass is lit as before (the lights are drawn over it). The glass keeps within its material's
  band (order 26's: 36.6 from its darkest to its lightest, the figures' 38.7), so the glint is the pale pane's tone, not a white.
- **A quarry face is beds and joints, not courses.** Ekeberg's quarry, cut in beds of one depth with a joint in each, read as a wall of
  blocks. Its beds are of uneven depth now (three to fourteen rows), wander along their length and some pinch out; its joints are few,
  each running aslant through one to three beds; each bed is its own shade of the rock with the rock's grain in it, so no bed is one flat
  fill; on the middle face one block has slipped, and each face has rubble at its foot. Its drill holes, crack and rust stain, its
  benches' lit tops, its box and its one copy are as they were; its colours are the same five.

**Order 129, the third question** ([0107](0107-he-has-dressed-the-city-up.md)): "should the glamour touch it" is now yes, for what Loki has dressed up and a flag gives back.
A prop that is only a prop is still Oslo's, with no neon.
