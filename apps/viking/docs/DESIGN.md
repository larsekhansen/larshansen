# Vikingfjorden: how it is built

A side-view game built the way the front page is built. The reasons (one cloth for all three games, the style bible) are in [`docs/games/PLAN.md`](../../../docs/games/PLAN.md), the levels with a picture of each in [`docs/games/LEVELS.html`](../../../docs/games/LEVELS.html), line 2's plan in [`docs/games/PLAN-LINE-2.md`](../../../docs/games/PLAN-LINE-2.md); this file says what is here.

## The parts

| Where | What |
|---|---|
| `src/levels/types.ts` | What a level is, as data: id, rune, name, landmark, pinned sky, the text map and its legend, ramps, carriers, ledges on a beat, cannons, zones (gusts on a beat among them), hazards, the dark, the troll, the last boss's rules, its own moving ground (`grounds`: rocking decks, sinking pads, a tower that builds itself; and, through `Grounds.map`, stones that change the map it is played on, with `risen` naming their letters), its own rules (`rules`), signs, doors, and its art (which may draw its own enemies and shots). |
| `src/levels/langkaia.ts`, `akershus.ts`, `radhuset.ts`, `slottet.ts`, `holmenkollen.ts`, `akerselva.ts`, `nordmarka.ts`, `stortinget.ts`, `ekeberg.ts`, `nabolaget.ts` | Line 1's ten levels, each 220 to 280 columns, built with `build.ts` (strokes, not typed-out rows). The tenth is shown as Gamle Oslo (ADR 0055; Vålerenga from order 18 to 33, ADR 0038); its id and file stay `nabolaget`. |
| `src/levels/bygdoy.ts`, `vigelandsparken.ts`, `korketrekkeren.ts`, `ostensjovannet.ts`, `bjorvika.ts`, `gamlebyen.ts` | Line 2's six levels (runes V, I, K, I, N, G), each 250 to 272 columns. Each level's swatches (`swatches/museum.ts`, `park.ts`, `sledge.ts`, `lake.ts`, `site.ts`, `ruins.ts`) and its own rules (`LevelDef.rules`: the statues, the sledge, the swans, the guards) come in its file; so do the rocking deck and the oar bank (`deck.ts`, `oars.ts`) with Bygdøy, and the sea serpent (`game/serpent.ts`) with Gamlebyen. The sinking pad (`sink.ts`) is a small file of its own that Bygdøy and Østensjøvannet both fetch. |
| `src/levels/index.ts` | The sixteen stations in order, line 1's ten then line 2's six (name, rune, line, built), and one loader per built level: every level after Langkaia is fetched when first needed. |
| `src/levels/routes/` | The scripted routes through the built levels, for the tests and for `?debug&auto` (whose table of them is in `debug.ts`). Each is its own small file. |
| `src/levels/kart.ts`, `kartArt.ts` | The line map, built as a level from the visitor's progress: its ground, stations, doors and line 2's gate (`kart.ts`); how it looks, both lines (`kartArt.ts`, a chunk of its own fetched as the page starts). |
| `src/game/play.ts` | The rules of a level, pure: a step function over the body, the clock, flags, cannons, drums, sheep, hearts and lives, pits, benches, skilling and the brown cheese, the dash, enemies, hazards, the troll and the last boss, the bracteate and the rune. The page and the tests run the same code. |
| `src/game/enemies.ts` | The five kinds of enemy as small pure rules: walker, spiky, flyer, thrower, jumper. |
| `src/game/plough.ts` | The snow plough in Nabolaget, the last boss, in the troll's shape: parked, waking, driving at him, revving for a second before every charge, stuck in the bank or turning; three hits on its cab (from the washing line, with the dash, from the tram's roof), and it parks. It comes with its level, through the level's boss slot (`LevelDef.boss`), which `play.ts` runs. |
| `src/game/serpent.ts` | The sea serpent at Gamlebyen's quay, the third boss (ADR 0027, 0031): a ring of foam, it rises, rears for its tell, spits a ball of brine along the quay at the height he stands at; the shield sends it back and dazes it, a stomp on its dazed head is a hit; its tail lashes along the quay; after the first hit it rises twice a round, and its tail comes after each ball; three hits, then the dawn. It comes with its level through the boss slot. |
| `src/game/loki.ts`, `src/levels/encore.ts`, `src/render/loki.ts`, `src/game/tune.ts` | The encore (order 29, ADR 0052): Loki's rules in the boss slot (three borrowed moves, each with its boss's tell; his pose the opening; three hits; plain, he leaves and `ends()`), the stage in Middelalderparken (its map, its lights, its neon, its mirror ball) and Loki drawn (a rig of parts built into per-pixel frames at each stage of losing his glamour, plain; the club, the guitar, the ring, the jaws, the wave); since order 34 his tune (`tune.ts`: an original glam-rock tune as data, a sequencer over the kit's synth that follows the fight, and which shouted line is up: ADR 0055). One chunk of its own, fetched when he goes in. |
| `src/game/troll.ts` | The troll of Nordmarka, the first boss, as a small pure rule: asleep, waking, walking, the club raised for a second before every slam, the wave, the dawn and the headlamp, three hits to stone. |
| `src/game/progress.ts` | `localStorage["viking.progress"]`: levels cleared, best time per level, bracteates found, most skilling per level, levels cleared without losing a heart, and a version mark (`v`). Forgiving of missing, old or broken data. A save without the mark (from before the first three levels were lengthened) keeps its runes and bracteates but loses the first three levels' best times, skilling and clean marks, once. Line 2's levels are stored by id beside line 1's; `hasShield` is Bygdøy cleared. |
| `src/game/shield.ts` | The shield (ADR 0024): its rules (`ShieldRules`, run by `play.ts` through `Play.shield`) and its drawing, a chunk of its own fetched when he has the shield or goes to Bygdøy or beyond. |
| `src/main.ts` | The page: which scene the address shows, the header, the card, the kit's sounds, the camera, drawing, the maze. |
| `src/game/score/` | The score (orders 79 and 80, ADR 0062): the theme and the line map's arrangement (`theme.ts`), line 1's piece (`line1.ts`), line 2's (`line2.ts`), the bosses' layers (`fights.ts`), the ending (`ending.ts`), the places' sounds (`places.ts`), the places' beds (`beds.ts`), the voices (`voices.ts`), the notation (`notes.ts`), and the player the page asks once a frame (`heard.ts`), on the audio clock, through the kit's music bus. A chunk of its own, fetched as the page starts; `src/listen.ts` (`?listen`) another. |
| `src/render/feel.ts` | What answers what just happened (order 19, ADR 0040): every event's picture where it happened and its sound, the hold after a hit, the header's hearts breaking and filling, what gives way trembling, the marks of things done and things to use, his rim after dusk. A chunk of its own, fetched with the first scene; it reads the play and never writes to it. |
| `src/render/pad.ts` | The touch pad (order 21, ADR 0043): where each control goes on a screen (`padLayout`), each finger followed on its own (`createThumbs`, `wireThumbs`), what each control says and whether it has anything to do now, the bar's folding during a level, and the help line's notes in the pad's words. A chunk of its own, fetched on a touch screen only. |
| `src/game/frame.ts` | Where the camera goes with room left under him for the pad's buttons (`roomy`, `roomFor`, `aheadOf`): pure, so the tests frame every route at every phone size as the page does. |
| `src/game/card.ts` | The card at a level's end as pure rules: one action after a rune, which keys answer it, six seconds and it goes, where he arrives (ADR 0037). |
| `src/render/letters.ts`, `src/render/lettering.ts` | The game's own letters (order 91, ADR 0073): the face (117 glyphs as bits, measured, painted at whole device pixels or given as an SVG path) and the hand that sets it (sizes per screen, the plates in the bar's hand, the kit's `hand`, the page's own words as inline SVG, drawn once and copied); in `feel`'s file. See "The game's own letters". |
| `src/render/finish.ts` | The card after a rune filled in (order 42): the time, the best, the bracteate, the skilling, a clean run, the last line, and its words; in `feel`'s file. The page (`showCard` in `main.ts`) puts the card up with its title and its button, so without that file the card says where he was and takes him on (ADR 0053, amended). Game over and a load that failed are the page's. |
| `src/game/runes.ts`, `runecells.ts` | The runes as strokes in a 1 x 1 box (`runes.ts`: the header draws them as lines) and as pixels (`runecells.ts`, order 42: in `feel`'s file, for the rune on its stone, its flight and the map's stones). |
| `src/alive/` | Order 23 (ADR 0045 to 0047), fetched with `render/feel.ts` in its file: frames as data (`frames.ts`: rows of letters, a colour a letter, kept as runs); his frames and how one is picked (`him.ts`; both the kit's since order 36, `packages/pixelkit/src/frames.ts` and `him.ts`, re-exported here, so the maze draws the same man; since order 73 the page's own poses in motion beside them, `MOTION`, and how one is picked, `motionFrame`, and the raven's feather too, `pixelkit/feather.ts`; the build keeps them in `feel`'s file); the enemies drawn as frames and how a look's frame is picked (`foes.ts`); `parts` and `stride`, how every other look is drawn with a cycle, a breath and a bob, and since order 76 an enemy narrowed as it turns (`parts.ts`); a beaten enemy's death in three frames, since order 76 squashed, feathered or dented the kind's own way (`death.ts`); the skilling and the cheese, and since order 24 the bench, the bracteate, the rune on its stone, the sheep, the flag the game flies (three frames in its level's wind), the ski pole, the feather, a flame and an oil lamp, and since order 25 the people in a crowd and the flags they wave (`things.ts`); a shadow under everything that moves (`shadows.ts`); the receding plane, pieces of a far layer at a speed of their own and the water lapping at a quay's wall (`depth.ts`); things in front of him (`fore.ts`). For the tests and tools only: every look in every state (`census.ts`), where a thing in front may pass (`forecheck.ts`). |
| `src/alive/glamour.ts`, `natural.ts`, `invasion.ts` | The glamour (order 27, ADR 0050), in `feel`'s file: how a look is drawn just now (glammed, bare, its marks alone: `glam`, `glamFrame`), each level's lean of the glamour's neons (`LEANS`, applied as the page records a shape: `lean` in `render/sprite.ts`), the two-neon sheen on a glammed frame's lit top (`sheened`), the glow after dark (`glows`); every invader's natural self (`NATURAL`: a ramp of its real colours and how it leaves); what the invaders left in each level and the map's mirror balls (`invasion.ts`, its places held by `invasion.test.ts`, chosen with `tools/glance/invasion.ts`). A broken glamour is drawn by `alive/death.ts` (`drawBreak`). |
| `src/game/story.ts` | The story of the glamour (order 27): every line, in both languages, in one file, in `feel`'s file; with other openings and endings for Lars to choose from. |
| `src/render/sprite.ts` | `outlined`: what moves (an enemy, a shot, a boss, a sheep, the heron) drawn into a recorder, painted once per shape with its outline (a near-black line and the warning red, or the calm pale: ADR 0044) and copied after; the eyes it drew, for the shine after dark; every outline of a frame, copied again over the night's tint (`rings`). |
| `src/render/haze.ts` | The haze behind the lane (order 22, A6): each level's far layers' wash and its air. |
| `src/alive/props.ts` | The props at arm's length (order 28, ADR 0051), in `feel`'s file: lamp posts of their place, railings, plank walls, panel doors, posts, ladders, concrete legs, a rowing boat, the sauna rafts' cabins and pontoons, each a per-pixel piece in a material of three to five tones (`Stuff`), kept and copied; `prop` for a level's own; since order 31 the side of the blue tram (`tramSide`, Ekeberg's and Vålerenga's); since order 32 a lamp's pool of light on a slope (`poolAlong`). It fills `TEXTURED.prop` and `TEXTURED.walls` for Langkaia. For the tests: `PROPS`. |
| `src/alive/far.ts` | The far view's brush (order 43, ADR 0047 amended), in `feel`'s file: a far piece (`farPiece`) painted once in three or four tones of its material, lit on its left and its top, shaded on its right, kept and copied, its windows noted so that about half come on after dusk; `drawFar` puts one in a far layer with its foot on a world y. Each level paints its own landmarks with it in its own file (Rådhuset's, Akershus's, Bygdøy's, Vigelandsparken's, Holmenkollen's since order 43; Akerselva's, Gamle Oslo's, Østensjøvannet's, Korketrekkeren's, Slottet's and the encore's since order 44). For the tools: `farPieces`. |
| `src/alive/answers.ts` | What answers him in a place (order 54), in `feel`'s file: the kinds (`shed`: snow, petals or powder a branch or a bank lets go; `flock`: small birds that lift off and come back; `tufts` of a `plant`: grass and ferns that bend aside and spring back; `prints`: his footprints in snow; `ripples`: rings on the water where he lands by it; `ropes`: a barrier's rope that swings), the birds and plants several places share (`JACKDAW`, `SPARROW`, `COAL_TIT`, `grass`), each level's list (`answers`), what each remembers worked out every step from the play by `stepAnswers` (called by `render/feel.ts`'s step: read only), and their drawing (`drawAnswers`, called by a level's `back` and `front`). See "What answers him" below. |
| `src/alive/upright.ts` | The upright phone (order 45), in `feel`'s file: the brush a level fills the tall bands of an upright screen with, which the page asks for there only (`art.sky`, `art.under`; nothing changes on its side or on a desktop). `skyBand`: what that level's sky holds over the far view (the air thickening toward the horizon, thin high streaks, small far clouds low over the horizon, a winter's grey cover, stars thinning toward the horizon, the northern lights' curtains, far birds, a plane's trail; since order 96 high thin cloud, low cloud along the ridge's foot, the moon's halo, gulls and a cover's bellies), in each sky's own colours, from pieces painted once and copied. `underBand`: the level's ground going on down past the play, a fixed depth under its surface wherever its body runs unbroken to the map's foot, in layers, with what lies in it (`inTheGround`: stones, roots; an old pipe) drawn first; since order 46 into its own material's darkest tones (`deep`: snow to packed blue-grey snow and rock, earth to dark wet earth, stone to its shaded courses, marble to its shadowed grey, water to its deep, `DEEP_WATER`, with its depth strips), a pit's foot into the level's dark. |
| `src/alive/langkaiafar.ts` | Langkaia's own far view (order 44), in `feel`'s file because Langkaia is the first script's level: Hovedøya, Lindøya with its cabins, two islets, Ekeberg's hillside, drawn over the shared fjord; the props kit's hook asks for it (`TEXTURED.prop("islands")`), so without `feel`'s file the fjord is as it was (ADR 0053). |
| `src/alive/ground.ts` | The ground under him (order 26, ADR 0049), in `feel`'s file: the textured set. A material (`Grain`) is three to five tones of one hue laid as blocks, planks, earth under its top band, rock, snow, ice, steel, concrete, a crate or a girder; a tile's piece is one of four variants by a hash of its place and is lit, closed, shaded and snowed by its edges as the map has them (`edgesAt`, `EDGE`); pieces are painted once onto sheets and copied (`tile`). It fills `TEXTURED` in `render/tiles.ts` for the shared letters, the one-way ledges' bodies, the ground under the map on a tall screen, the sign boards, the T-bane's entrance and plank doors; a level's own surfaces are drawn with `tile` in its file. For the tests: `DRAWN`. |
| `src/grain/` | The grain study (order 22, part B), only under `?debug&grain=<way>`: the subjects drawn again as per-pixel maps three ways, on two scenes (`docs/games/GRAIN.md`). A chunk of its own; nothing of it is in the game. |
| `src/render/looks.ts` | The enemy looks several levels share and the first does not (gulls standing, scooters, hedgehogs, grills, kids, wasps, foxes, owls, squirrels, the duck of the river and the lake, their chips, cones and snowballs), all drawn as frames since order 24: a chunk of its own, fetched with the first level that has one. |
| `src/render/stand.ts` | What he stands on: the one-way ledges' look and the standing top every platform gets (holds, moves, gives way); and the stripe on what hurts and is not an enemy (`hazardEdge`, here since order 31 so the reduced-motion test can draw it). |
| `src/render/fields.ts`, `palette.test.ts` | For the tests only: every level drawn into a recorder for the colours it paints as fields, colour differences (CIEDE2000), colour-blind simulation; the palette test. Since order 35 its recorders keep what a recorder needs as their own and leave the rest to a prototype (`ANY_METHOD`, `NO_METHOD`) where a proxy was asked on every call, and work out a colour once: the other tests' recorders do the same. |
| `src/alive/figures.ts` | For the tools and the tests only (order 35): every figure the game draws, read from the game's tables (him, every enemy look, every boss, each level's carriers, what each thrower throws, the pickups, the harmless movers, the props as drawn), with each one's name as a player would say it in both languages; `tools/figures.ts` draws a sheet of each. |
| `src/render/night.ts` | A level's own dark (the dark, his headlamp, what shines through): Nordmarka's forest (`drawNight`) and, since order 33, Vålerenga's lane behind the church (`drawNightKept`), called through `Art.night`; it comes with the kit's dark in a file both levels fetch. `drawNight` draws the dark and the lamp's pass in rectangles, a row's piece joined to the same piece in the row above (`merged`, ADR 0041). `drawNightKept` draws the same pixels for a dark whose own lights all stand still: the still dark worked out once in world pixels as one path a darkness, his headlamp's rings once a facing, each filled once a frame under clips (a path of whole-pixel rectangles is filled as a rectangle is; a copy of a see-through piece is not); `night.test.ts` holds it against `drawNight` pixel by pixel. (The lane's dark was not drawn from order 15, when the night moved here and only Nordmarka was given it, to order 33.) |
| `src/render/dusk.ts` | The page's drawing after dusk (`afterDark`: what moves drawn faint over its tinted self, the skilling and the cheese, the hazards' edges, the paint, the outlines and the invaders' glow again, the eye-shine) and of the rune's flight to the header (`runeFlight`), in `feel`'s file since order 33 (they were `main.ts`'s), called with the page's own drawing of an enemy, a shot and the paint; since order 76 what is thrown as the page draws it, a thing that has just struck him with it (`struck`, `shotsOf`). |
| `src/render/read.ts` | Where a sign's words stand while he plays, how long and whose turn it is (order 135, ADR 0114), in `feel`'s file; pure. For the tests only: `src/game/readwalk.ts` asks it along every route, `src/game/read.worker.ts` side by side, `src/render/readtype.ts` measures the letters. |
| `src/render/banner.ts` | How much of the place's name on its plate shows as he arrives (`bannerAlpha`), where a test can ask it (order 33). |
| `src/render/lightcensus.ts` | For the tests and tools only (order 32, ADR 0054): every light a scene registers after dark, drawn as a browser draws it, the passes of a frame in order, with the function that registered it and what a later pass draws over it. `render/lights.test.ts` holds the lights by it. |
| `src/render/` | Tiles and water for any level, the far layers (which a level may raise once the view has climbed above its ground, `climbed`, ADR 0042), the longship, the T-bane entrance; the sheep, the runes, the bracteates and the bench only as plain shapes, for the page without `feel`'s file (their drawings are in `src/alive/things.ts` since order 24, out of the first script). |

The kit (`packages/pixelkit`) holds the map reader, the physics with moving ground, surfaces (ice, an inrun, a belt) and zones that push (`zone.ts`, on a beat for a gust), hazards (`hazard.ts`), the dash, carriers on a path (stopping at stations), an orbit or a lift, flags, cannons and drums, ledges on a beat and pulses (`timed.ts`), the dark with lights through it (`dark.ts`, which the maze's dark level uses too), the camera, doors, props and the scene helpers; and line 2's pieces: the rocking deck (`deck.ts`), the sinking pad (`sink.ts`) and the oar bank (`oars.ts`); how a cannon and a drum look,
apart from their rules (`launcherart.ts`, order 42: Akershus and Slottet draw with it, in `feel`'s file; Holmenkollen and Gamle Oslo draw their own); and what is drawn once and copied (`kept.ts`, ADR 0036, 0041: `kept` for a piece in its place, `keptStrips` for a large one in 128 px strips, `stamp` for a shape alike wherever it stands, `seen` for whether a piece of the street is on the screen at all; a chunk of its own, as `dark.ts` is). Swatches used by one level alone (`swatches/metro.ts`, `hill.ts`, `winter.ts`, `museum.ts`, `park.ts`, `sledge.ts`, `lake.ts`, `site.ts`, `ruins.ts`) are imported by that level directly, so they come in its file.

## The levels

Line 1, LARS HANSEN:

| Stop | Rune | The idea | Where it sits on the line |
|---|---|---|---|
| Langkaia | L | rafts and moving ground, the longship | the first level: everything taught where little can go wrong |
| Akershus festning | A | cannons, a hoist, the saluting battery | the first spiky things and guards |
| Rådhuset | R | bells on a beat, climbing the towers, the clock's hand | the first level that climbs; the carillon is its hard part; its rides wait for him (order 148) |
| Slottet | S | 17 May: banners, the bass drum, the Guard | the easy breather: the rest before the mountain |
| Holmenkollen | H | ice, the inrun, the ski jump | the mountain; clearing it gives the ski pole |
| Akerselva | A | logs, falls that push down, the wheel | the dash in use |
| Nordmarka | N | the dark, the headlamp, the troll at dawn | the first boss |
| Stortinget | S | belts, the third rail, trains' roofs | a breather under the city, by design a little under its band |
| Ekeberg | E | gusts on a beat, sheep over the quarry | the last climb, the hillside over Gamle Oslo |
| Gamle Oslo (`nabolaget`) | N | the roofs of Vålerenga at night, the church's lane and spire, the plough | the last boss, and the end of line 1: an evening walk over the old east side, ending at the yellow house |

Line 2, VIKING (ADR 0025, 0030), opened by clearing Gamle Oslo; all six built:

| Stop | Rune | The idea | State |
|---|---|---|---|
| Bygdøy | V | decks that rock, rafts that drift, balsa that sinks, oars on a beat; the shield, and the slingers | built (order 14) |
| Vigelandsparken | I | statues that move while his back is turned; the Angry Boy's loose slab, the fountain's jets, the Monolith; ring-throwing groups (the shield) | built (order 15) |
| Korketrekkeren | K | the sledge run he cannot stop on (ADR 0026): jump and duck; snowball boys at the hut (the shield) | built (order 15) |
| Østensjøvannet | I | lily pads that sink, swans that mind their water, the heron, the mist; nesting gulls that dive (the shield) | built (order 15) |
| Bjørvika | N | crane hooks he chooses when to leave, a hoist, rebar and a welder's sparks, sliding sheets over shafts in gusts; riveters who throw bolts along a girder (the shield) | built (order 16) |
| Gamlebyen | G | stones that rise as he passes and walls that close behind him, guards that were statues, a tower that builds itself; archers on the wall (the shield); the sea serpent | built (order 16) |

**Difficulty and enemies follow the place** (order 34, ADR 0055). Lars: "keep line 2 harder". "Keep the difficulty thematic. Is it a
touch part of town? Hard. Big event? Can also be hard. Less so, lean easy. Also keep enemies thematic." (read: "tough"). A level is as
hard as its place is: a tough part of town or a big event may be hard; a calm place leans easy; line 2 stays harder than line 1. Its
enemies belong to where they are met: what lives there, works there or comes to its event, glammed (in a winter level nothing that
sleeps through the winter; at a station what is found at a station). When a level is tuned, it is tuned toward its place.
`tools/review/o34/thematic.md` holds every level against this rule (the place, what it is in Oslo, how hard the sloppy player finds it,
its enemies and whether each belongs) with proposals where they disagree, made before Lars had played: nothing was retuned or moved for
it. Order 35 tried a mountain hare in its winter coat in place of Holmenkollen's hedgehog (out of its season); the planner took it out
again in review because it read worse than the hedgehog and signalled "hurts from above" less clearly. A swap must read at least as well.

**Figures of the place's own** (order 47; Lars, 28 November: "swap it for a mountain hare", "Enemies of the place's own: yes, draw
them"). An enemy may be drawn as another figure than its look (`EnemyDef.drawAs`): the rules, the review's tools and the sloppy player's
run files go on naming it by its `look`, so its box, frames' count, timing, speed and behaviour are the look's and the run files stay
byte-identical; the figures' tables, the natural selves and the palette test name it as drawn. Holmenkollen's hedgehog is a mountain hare
in its white winter coat (15 x 12 over the hedgehog's box of 15 x 10: its long ears two rows over it, their black tips, a crest of three
neon spikes along its back when glammed, which says it hurts from above); three of Slottet's seven pigeons are a balloon seller's cart
(13 x 9 for the pigeon's kept box, `fit`; since order 48 two big balloons at two heights over a plain little cart, a coral and a lime
one glammed in colours the sheen leaves alone, a red and a blue over a green cart plain, and no flag of the crowd held up where a cart
walks); Bjørvika's pigeons
at the gate and on the first floor are a small forklift (13 x 9, `fit`); Stortinget's e-scooter is a commuter's bicycle (18 x 13 for the
scooter's kept box). A figure must do honestly what its look does: a pigeon at Slottet only walks, so a cart can be one; a russ in red
overalls or a surveyor is a person, taller than a pigeon's box, and was not drawn. Bygdøy's penguins stay: not of Oslo, but the museum's
joke on Fram's voyage south, which the level makes.

The encore (order 29, ADR 0052): once every rune of both lines is held, a seventeenth stop appears past the longship at the end
of line 2, **Middelalderparken**, a small festival stage on the water. It has no rune, opens nothing and counts in no total; it
keeps a best time (`best.encore`). Loki, the Neon Invaders' front man, plays one more song there (see the rules below). Until
it is seen its stop's neon keeps its light after dark, with a glow of its first neon round the tubes, as an invader's (order
30); and with every rune the map fetches its file when the page is idle, so its first visit has no board.

**A ride or a beat at most three seconds** (order 100, ADR 0082). Outside a boss's fight, a ride (a carrier he cannot leave without
loss) or a beat (a timed rule he must wait out) lasts at most 3 s on the perfect route; a boss's waits are its tells. A carrier that is
the level's rule stays the rule: a ride is made quicker, given something to do, or made a choice. This is a target, not yet every level:
`tools/review/o100/before.md` lists every wait over 3 s outside a boss, per body. Order 100 built cuts at three levels and put them back:
a shorter ride brought him to every timed thing after it in another phase of its beat, and the sloppy player's difficulty moved past what
Lars set then (ADR 0082; since order 148 it is about half a heart a run, and nobody shut out: ADR 0131).

**A cut keeps the phase of what follows it** (order 101, ADR 0083). Every enemy has a phase (`EnemyDef.phase`: its beat and its patrol
that many steps ahead); carriers, timed ledges and beats have their offset. A ride is cut only as a pure shift: the carrier keeps its
round, its stands and its other legs; the quick stretch lies where no one can get on or off; it saves a whole number of steps; and all
that follows is given those steps. Then he meets everything after it as he did, sooner, on the perfect route and on nearly every sloppy
run. The waits over 3 s at the four levels cut (perfect route, classic; snappy on its own routes; seconds, before and after):

| Level | What was cut | Waits over 3 s before | After |
|---|---|---|---|
| Stortinget | the local inside the tunnel, 6 px a step (168 steps) | tunnel 8.2, express coming 5.3, on the express 3.5, platform 2 3.2; snappy 8.3, 5.6, 4.5, 3.6 | tunnel 5.4, express coming 5.3, on the express 3.5, platform 2 3.2; snappy 5.5, 5.6, 4.5, 3.6 |
| Ekeberg | the tram up the trestle, 4 px a step (215) | trestle 7.9, first gust 4.2; snappy 8.0, 4.4, the pond's gust 3.4 | first gust 4.2 (trestle 2.9); snappy 4.4, 3.4 (trestle 2.9) |
| Slottet | the banner over the pond and the second dig, marching (96, 186) | pond 4.5, second dig 4.1, the school's banner coming 3.7; snappy 4.5, 4.2, 3.6 | the school's banner coming 3.7 (pond 2.9, dig 2.6); snappy 3.6 (2.9, 2.7) |
| Bygdøy | the ferry 200 steps on in its round | the boat 5.8, the ferry at the quay 5.3, Fram's bow 3.2; snappy the ferry 5.6 | the boat 5.8, Fram's bow 3.2 (quay 1.9); snappy none (quay 2.3) |

Not cut: Stortinget's express (quicker, the jump onto it is another jump) and its stands (shorter, a late run misses its local);
Bygdøy's boat (the slingers' fight; the two bodies meet it in different phases).

**The shape of each level** (order 100, S2.2 and S2.7): `tools/review/rhythm.ts` along the perfect route. A **group** is a stretch where
something can reach him (an enemy within five tiles across and four up or down, a thrower within its throw, a thrown thing, a boss's
body within ten tiles, the level's hazards within two, water or a pit within two tiles of his feet); a **rest** is two seconds or more
with none. The checkpoints are the start, each flag or bench that moves his save on, and the rune; the longest time between two is
given on the perfect route and on the sloppy player's median clear (seeds 201 to 215 at k = 2). No level has more than a minute
between two (S2.7-1): the longest is Gamlebyen's last bench to the rune through the serpent, 52.5 s (classic). The four-part brief
(ADR 0009): every level's last group is its set piece (the rune's climb or a boss), and its first group or the first after a rest
is where its new thing is taught; practise and twist are not told apart by the tool, and the table does not judge them. Korketrekkeren
is one group by design (the sledge run he cannot stop on).

| Level | Groups / rests (classic; snappy) | At rest | Longest between checkpoints: route, sloppy median (classic; snappy) | The shape along the route (classic): G a group, r a rest, columns (low to high; "back" where the route walks back, in a boss's arena: order 123), seconds |
|---|---|---|---|---|
| langkaia | 3 / 4; 3 / 4 | 36 %; 31 % | 12.9, 15.1 s; 13.7, 13.8 s | r 5-43 (8) G 43-47 (1) r 47-64 (4) G 65-106 (12) r 106-119 (4) G 120-206 (27) r 206-213 (7) |
| akershus | 6 / 5; 6 / 5 | 51 %; 49 % | 16.8, 22.2 s; 17.3, 22.2 s | G 7-21 (4) r 21-53 (7) G 53-82 (6) r 82-104 (4) G 105-110 (1) r 110-142 (6) G 143-223 (12) r 223-224 (6) G 224-233 (3) r 233-254 (5) G 254-265 (2) |
| radhuset | 5 / 5; 5 / 5 | 60 %; 59 % | 19.4, 25.2 s; 22.1, 20.4 s | G 4-11 (1) r 11-36 (11) G 36-51 (4) r 51-73 (5) G 74-109 (8) r 109-119 (2) G 120-146 (13) r 146-176 (8) G 176-184 (5) r 184-203 (20) |
| slottet | 5 / 4; 5 / 4 | 30 %; 33 % | 14.8, 15.5 s; 13.6, 14.5 s | G 4-33 (5) r 33-49 (5) G 50-127 (28) r 127-156 (5) G 156-193 (6) r 193-211 (6) G 211-211 (0) r 211-212 (3) G 212-229 (4) |
| holmenkollen | 4 / 5; 3 / 4 | 42 %; 32 % | 9.3, 10.0 s; 11.1, 10.3 s | r 5-26 (4) G 26-62 (7) r 63-78 (3) G 79-104 (5) r 105-117 (3) G 118-171 (12) r 172-195 (3) G 195-205 (2) r 205-242 (6) |
| akerselva | 4 / 3; 3 / 2 | 20 %; 13 % | 13.8, 16.3 s; 12.7, 17.0 s | G 4-20 (3) r 20-42 (4) G 42-114 (21) r 114-141 (6) G 142-156 (2) r 156-178 (4) G 178-245 (27) |
| nordmarka | 4 / 4; 5 / 5 | 25 %; 27 % | 25.9, 25.9 s; 25.3, 25.9 s | r 4-20 (3) G 20-118 (20) r 118-138 (3) G 138-188 (8) r 188-202 (6) G 201-202 back (6) r 201-209 (3) G 209-217 (11) |
| stortinget | 6 / 5; 5 / 4 | 43 %; 39 % | 18.4, 24.4 s; 17.5, 19.2 s | G 4-13 (2) r 13-20 (2) G 20-46 (5) r 46-77 (8) G 77-90 (2) r 90-98 (6) G 99-160 (12) r 160-173 (8) G 174-244 (10) r 244-259 (3) G 259-269 (5) |
| ekeberg | 7 / 6; 5 / 4 | 41 %; 32 % | 18.0, 20.0 s; 17.7, 20.3 s | G 4-11 (1) r 11-25 (6) G 26-50 (9) r 51-86 (8) G 87-116 (12) r 116-132 (3) G 132-183 (11) r 183-193 (2) G 193-200 (1) r 200-226 (4) G 226-230 (1) r 230-239 (2) G 239-250 (2) |
| nabolaget | 4 / 4; 4 / 4 | 36 %; 38 % | 28.3, 29.9 s; 32.8, 52.2 s | r 4-15 (3) G 16-104 (31) r 104-138 (14) G 138-160 (6) r 161-173 (8) G 174-175 (9) r 175-178 (5) G 179-218 (8) |
| bygdoy | 4 / 3; 4 / 3 | 26 %; 22 % | 17.2, 31.2 s; 12.7, 13.4 s | G 4-65 (19) r 65-95 (10) G 96-164 (20) r 164-177 (6) G 177-183 (1) r 183-207 (4) G 207-251 (17) |
| vigelandsparken | 3 / 3; 2 / 1 | 18 %; 8 % | 8.4, 17.3 s; 6.4, 8.7 s | r 4-18 (2) G 18-105 (20) r 106-119 (2) G 119-167 (11) r 167-189 (5) G 189-239 (15) |
| korketrekkeren | 1 / 0; 1 / 0 | 0 %; 0 % | 8.7, 8.7 s; 8.5, 9.3 s | G 4-261 (48) |
| ostensjovannet | 3 / 4; 1 / 1 | 22 %; 6 % | 10.6, 10.8 s; 9.2, 9.6 s | r 4-17 (2) G 17-26 (1) r 26-40 (2) G 41-92 (12) r 93-105 (2) G 105-230 (26) r 230-250 (4) |
| bjorvika | 4 / 4; 4 / 4 | 24 %; 24 % | 10.6, 18.3 s; 13.9, 15.1 s | G 4-31 (5) r 31-44 (5) G 44-70 (5) r 70-95 (6) G 96-203 (28) r 203-219 (3) G 219-257 (13) r 258-264 (2) |
| gamlebyen | 9 / 8; 6 / 5 | 30 %; 25 % | 52.5, 53.1 s; 51.1, 51.4 s | G 4-11 (1) r 11-21 (2) G 22-36 (3) r 36-51 (4) G 51-87 (8) r 87-96 (2) G 97-128 (6) r 129-143 (4) G 143-169 (5) r 169-188 (4) G 189-210 (5) r 210-219 (2) G 220-246 (17) r 246-246 (7) G 246-246 (11) r 246-246 (6) G 246-269 (15) |
| encore | 1 / 1; 1 / 1 | 17 %; 16 % | 22.0, 22.6 s; 21.4, 22.9 s | r 4-18 (4) G 14-18 back (19) |

Where the tool and the must disagree (a flag inside a group by the five-tile reach, the flattest stretch) is listed in
`tools/review/o100/after.md` for a later round; nothing was changed for it.

## The rules

- **Movement** (two bodies since order 71, ADR 0059): the page plays the **snappy** body by default (`packages/pixelkit/src/snappy.ts`:
  run 2.0, a full run in 2 steps, a stop in 2, a turn in 3 and in the air in 6, the same jumps in four fifths of the time, a jump pressed
  eight steps before landing still happens), and the **classic** one, the front page's, on the line map's control ("Feel") or with
  `?feel=classic` (`?feel=snappy` back), remembered in `viking.feel`. Since order 89 (ADR 0071) the snappy body has four rules more, none
  of them the classic body's: a rising head that clips a ceiling's corner by up to 4 px slides round it, and a dash into a corner by up
  to 4 px goes over or under it; falling past a ledge he moves toward with his feet up to 3 px below its top, he is lifted onto it (each
  lift never above where his feet have been since he left the ground, never into a hazard); near the top of a held jump of his own
  (under 1.08 px a step) gravity is halved, a hang to aim by; and what throws or bounces him (a stomp, a cannon, a drum, a sheep, a
  knock) flies on his clock, the same arc in space in four fifths of the time. A flight the world holds (the inrun, its lip, the sledge)
  is the world's, as with the classic body; with the classic body what the world throws flies as it did. Under `?debug`, `&corner=0`,
  `&ledge=0`, `&apex=0` and `&clock=0` each take one off; all four off is the snappy body before them, byte for byte. Best times are
  kept by body (`timeKey`). The classic body, in the kit's physics with the front page's constants, 60 steps a second: run 1.6, a jump 46 px high and 54 px far; the jump still works ten steps (0.17 s) after walking off an edge, and a jump pressed six steps before landing still happens (ADR 0048: from six to ten in order 23, no route made harder). The **raven's feather** from the maze gives a second jump in the air (91 px high, 101 px far): on when `localStorage["viking.feather"] === "1"`, or with `?feather`. It is read again when he comes out of the mound. With `viking.featherGold === "1"` the pompom and the feather pixels are gold. `?feather` and `?pole` work without `?debug`, deliberately: anyone may try the game with the abilities (and keep a bracteate found so); it is a personal site, not a contest.
- **A level** starts at `S` and ends at its rune: the clock stops, the rune flies to its slot in the header, and a card shows the time, the best, the skilling, the bracteate and what is new. It has one action, "Til kartet" / "To the map": any key newly pressed, a tap or a click takes him there, and after six seconds it goes by itself (a thin line fills under the button; not under reduced motion, where it waits). He arrives at the station he cleared, the next one open ahead of him. Playing a level again is what the map is for; R in a level still restarts it. The Game over card keeps "Try again" (ADR 0037).
- **The header's runes** (order 18): a rune he has is a solid gold tile with the rune dark on it and a tick at its corner; one he has not is an empty slot, a faint dashed outline with the rune barely there; the level he is in is ringed. 27 x 33 on a desktop (21 x 30 with sixteen); on an upright phone the four links share one row, so the runes have a row of their own (30 x 34, sixteen 19 x 28) and the clock, hearts and the rest a row under them, all in view; with sixteen below 1400 px the best time is left to the card. The line map's rune stones speak the same language: gold with a tick once cleared, an empty dashed slot until then, both readable after dark. Since order 41 the bar's other marks are the game's own pixels too: three waffle hearts with an edge in the crust's shade (a heart lost is that edge alone, hollow, where it was the whole heart faint), the helmet for the lives, the skilling's face beside the count and the bracteate beside the gold; and on the map a station that is shut has a padlock on its mark (it was a greyer mark only), the boards under the stations hang in up to three rows so none meets another, and a line's added-up time hangs under them.
- **The map's gold** (order 144, [ADR 0124](../../../docs/adr/0124-the-map-shows-where-the-gold-is.md); `levels/kartGold.ts`): left of the rune's stone by every station he has cleared hangs the bracteate he found there, dot for dot the level's own (`BRACTEATE_MAP` in `alive/things.ts`), or a dashed empty ring of its size with a faint shade in it. By the others nothing. One found since he last saw the map on this page falls into its ring 50 steps after he comes, once the station is on the screen: 26 steps down, turning, a coin's sound as it lands (`Art.landed`), a gleam over it. `had` is what he had then, on the page alone; `main.ts` calls `kartArt.before` as he takes one, before it is counted. All sixteen hang on a string: a bead of gold and one of glass on each side of the loop, and a gleam from station to station every seven seconds. With reduced motion nothing falls and nothing gleams: the ring is empty, and then it is not. Where a roof stands behind it, it hangs over the roof, and on 17 May over the flags (`goldOver` in `kartArt.ts`).
- **Hearts and lives**: three hearts; an enemy's touch, something thrown, or a fall into water or a pit takes one, knocks him back and leaves him blinking and safe for a second and a half (a pale figure every other twelfth of a second, which reads after dark as well; with reduced motion a still pale outline instead). A fall while he still blinks from a hit puts him back but takes no second heart (ADR 0018). Falls put him back at the last flag or bench (or the last firm ground where there is none yet). No hearts left: a life goes and he starts at the last flag or bench with full hearts. No lives left: a plain Game over card, and the level starts over with three lives; nothing cleared or found is lost. In a boss's fight (the boss awake) Game over goes on instead from the bench before it, with three lives and the boss whole and asleep again; the card says so (ADR 0017); and a single lost life there never puts him further back than that bench (ADR 0033). Any way back into a level after a Game over (the card, R, the header's restart, Back, a link) gives three lives. Lives and skilling go with him from level to level during a visit; 100 skilling or a slice of brown cheese is a life. A visit remembers, per level, that the cheese was taken and which skilling and beaten enemies have paid into the purse, so restarting a level farms nothing (ADR 0018). **Help** (order 106, ADR 0088, #376, #377): a choice the player makes, off unless pressed, and remembered on the phone (`viking.help` in localStorage, beside the body's `viking.feel`; nothing sent, ADR 0014): the line map's control "Hjelp: av / på" / "Help: off / on" (`#assist`, the map's look's, beside Feel and Walk; `?debug&help` turns it on for one page). With it a level starts with five hearts (`HELP_HEARTS`, `fullHearts` in `game/play.ts`), a lost life and a bench fill them to five, and the bar draws five waffle hearts; a Game over away from a boss goes on, as ADR 0017's does at one, from the last flag or bench he reached (or the level's start), with three lives and five hearts, the clock running on and what he found kept (`goesOnFrom`, by `againAtBoss`'s path); the card says so. Without it, a Game over that starts the level again offers it: "Fortsett med hjelp" / "Go on with help", a button of the card's own beside "Try again", which turns help on (the map's control then says so) and goes on from the flag; keys reach it as the card's other buttons, and since order 106 a gamepad's cross and A reach a card's buttons (`cardPad`, feel's file). The pause card says when help is on. A run with help keeps its best time apart ("help:snappy:langkaia", `timeKey`), and the map's boards show the times of help as it is set, marked " (hjelp)" / " (help)"; a level cleared with help is cleared, and the ending reached with it is reached. With help off nothing of the game changes: three hearts, every level's difficulty, flags, benches and run files as before.
- **His boxes** (order 99, ADR 0081): his body is the kit's 10 x 14 (`PLAYER`), and it is his stomp (coming down on a thing's top), his
  ground (what he stands on, walls, ledges, carriers) and what a raised shield answers for an enemy. What hurts him (an enemy's touch,
  something thrown, the troll's body, club and wave, a boss's body and what it throws or lashes, the third rail) must reach his **hurt
  area**: his body less 1 px each side and 2 px at the top, 8 x 12, his feet's row as it was (`HURT` and `hurtOver` in
  `src/game/hurt.ts`; the kit's `hazardTouched` takes the same inset, opt-in). An edge that brushes his elbow or his helmet no longer
  costs a heart; landing on something spiky still does (his feet are in it). A boss's touch meets his raised shield when it reaches his
  hurt area. The front page and the maze have their whole body still. `?debug&hurt=0`: his whole body hurts, as before;
  `?debug&box`: his body (cyan), his hurt area (yellow) and every enemy's box (white) drawn over the picture.
- **Benches**: up at a bench to sit; the hearts fill and the bench is where falls bring him back.
- **Enemies** (in every level; how they look, see "Colour says what a thing is" below; since order 18 a quarter larger, their boxes grown with them on Holmenkollen, Nordmarka, Ekeberg, Gamle Oslo, Bygdøy, Vigelandsparken, Korketrekkeren and Østensjøvannet and kept on the other eight, where growing them cost the sloppy player hearts, ADR 0039): walkers, flyers, throwers and jumpers are beaten by landing on them (higher with the jump held); spiky things hurt from above too; throwers lob on a beat after a one-second wind-up, and only while he is within seven tiles; jumpers leap out of water after a ripple. A beaten enemy's glamour breaks (order 27, "The glamour" below: its glammed self flashed, its marks flying off, then its natural self in the calm outline, leaving; nobody dies in this game) and gives a skilling. Langkaia's pigeon on the quay is the first, on its own; Akershus's brazier on the ground before the outer wall is the first spiky thing, Rådhuset's chip-throwing gull the first thrower. A thrower may face one way only (`faces`: Bygdøy's slingers on the storehouses' ridges look out over the yard and throw only at him in front of them, not right under them) and may lead him (`lead`: it aims where he is going when he comes at it, and allows for the drop from above him): walking on under it is what it punishes, and the shield is the answer. Where they stand: no patrol within three tiles of a flag or a bench, no thrower within reach of a flag, a bench or a sign (tested); no patrol within three tiles of where a route's jump over water or a pit takes off or lands, whatever the move is called, and no flyer whose wave crosses the jump's arc (tested from the routes since order 13, the flyers and every move since order 17, with named exceptions: in Nabolaget the snowball kid at the edge of the block's roof and the cat at the foot of the drift, both stomped by the route first; in Østensjøvannet the three swans, whose water the pads lie on and which cannot be touched until he has lingered there; four of line 1's flyers, measured to cost the sloppy player little there); none by a drop, and nothing spiky on or beside ice (checked by the sloppy player, not by a test). After dusk (any sky but the day's) every outline keeps its light (the warning red round what can hurt, the calm pale round what cannot: order 22), each enemy and what it throws gets a little of its own light back through the night's tint, with eye-shine where it has eyes (the pixels it drew in `ENEMY.eye`); the hazards' warning stripe and the paint on what he stands on keep their light, and the skilling shine nearly as by day.
- **Surfaces**: ice has little grip, and the padded rails (blue since order 34) stop a slide; an inrun has none at all, draws him on and lets his speed climb past a run; leaving the ground faster than a run keeps the speed in the air.
- **The shield** (given at Bygdøy's prow; ADR 0024): holding down on the ground raises it, facing the way he faces, in six steps, and it stays up as long as down is held. While it comes up and is up he cannot walk, jump or dash (a jump pressed then is kept a tenth of a second and made as down is let go, ADR 0032); he can turn, and it comes up again the other way. Up, it stops a throw coming at him from in front (faster across than 0.3 px a step towards him; it falls, harmless) and holds off a walker, a spiky thing, a flyer or a boss that runs into him from in front at his height, pushed back a tile (the plough then backs off to rest with the round's hint; the troll steps back and raises its club there, ADR 0032). It does not stop a fall, a stone dropping from above, anything from below (a jumper, the troll's wave), the troll's club, the third rail, or anything from behind. From the level after Bygdøy on he always has it, and everywhere once Bygdøy is cleared. `?shield` gives it for checking, as `?pole` does. On a touch screen the Shield button beside Dash, once he has it (with both, the pad's buttons are smaller). Down meant nothing in a level before it; up still sits at a bench. At Bygdøy's passage, where it is first asked for, its key shows over him ("↓ Shield") and the gift's bubble ends there. With reduced motion it is drawn down until it protects and then up.
- **The ski pole** (from clearing Holmenkollen): a dash of three tiles in ten steps, level, once each time in the air, and on the ground again after a short rest (24 steps). A dash that ends with his feet a pixel or two inside moving ground (a raft that rose under him as he dashed level) ends on its top, as one over still ground does (order 98, both bodies; the cancel table's `SETTLE`). From Akerselva on he always has it, and some gaps need it. On a touch screen the Dash button; the sign and the card that teach it name the button there.
- **Zones** (Akerselva's falls): a rectangle that pushes him while he is in it. A waterfall pushes down: under it a jump barely leaves the ground, and walking off an edge into one drops him in its pool. Jump over a fall's top, or dash through it: the dash ignores the push.
- **The dark** (Nordmarka, and Vålerenga's lane behind the church after dusk, whose lanterns and the church's first window throw their light through it: back since order 33, missing from order 15): under the spruces only his headlamp shows what is there (since order 126 a cone ahead of him and a little light round him, and the dark is the forest's own ranks: ADR 0104); lit windows, the blue trail marks, the sign boards, the bogs' water and the dawn show through, and eyes shine in it; the invaders glow in their neon and keep their red outline over it (order 31: the outline alone, copied again over the dark on its own pixels, so the dark round it is as dark; the palette test holds it at least as far off the forest's fields under the dark as by day). The marsh and the clearings are lighter. The headlamp lights what stands in front of the backdrop (trees, walls, the ground's top edge); where its circle falls on the sky, the far layers or deeper into the soil, the night is put back.
- **The troll** (Nordmarka's end, with a flag and a bench right before): asleep it is a boulder; it wakes when he comes in, walks at him, raises its club for a full second, slams it (a wave runs along the ground: jump it), and the club sticks for three seconds. Stuck where the dawn comes through the trees (a bright shaft with a pool of light on the floor, pulsing while the club is stuck) with his headlamp on it (seven tiles), a third of it turns to stone, the wave stops and it backs off, quickly, out of the light; three times, and it is a boulder with rune N on it. Its lines show in a bubble beside it, on the side away from him. A round with no hit shows a two-line hint over it and sends it back to the far end to come again; so does ten seconds of not being able to get nearer him. Its body hurts only while it walks or raises the club, not while the club is stuck, it flinches or it backs off. A lost life sends it back to sleep, its stone kept; Game over in the fight, see Hearts.
- **Flags** (checkpoints): touched once, the front page's flag goes up the pole, and falls bring him back there. Forwards only.
- **Moving ground** (carriers): rafts that bob or drift (two on Langkaia drift together and stand side by side), a rowing boat moored against the longship's stern (solid, so a step too far bumps into the hull), a ferry that crosses, lifts, a hoist, a bell that swings, banners on a path, logs that drift, lie a second against the rock at the end of their stretch and come round again, buckets on a water wheel and the tips of Rådhuset's clock hand (orbits), a moose's back. He is carried with them, and drawn on the same whole pixels as they are; a jump keeps their speed ("Keeping him moving").
- **Cannons**: walk in, a third of a second in the barrel (the arc is shown, dotted), then the shot. In the air the keys only lean on the flight. A cannon he lands in takes him in: Akershus's saluting battery fires him from one to the next.
- **Ledges on a beat** (the bells): two seconds there, one second of the maze's warning shimmer, two gone. Neighbours are a step apart. Bygdøy's oars are ledges on a beat too, drawn as oars out of their ports (`oars.ts`), each a stroke behind the one below; an oar rings no bell (`note: -1`).
- **Rocking decks** (Bygdøy; `deck.ts`): a deck that tilts on a beat between two angles, a row of narrow ledges (4 px) that rise and fall in whole pixels, the ends most. Standing on it he is carried up and down with the ledge under his middle and slides nowhere; walking along it he is carried the pixel or two from one ledge to the next. Fram's far end must be up for a jump to reach her foredeck.
- **Sinking pads** (Bygdøy's bundles of balsa, Østensjøvannet's lily pads; `sink.ts`): firm for 40 steps under him (a lily pad 100: ADR 0029), then under over 30 (and he with it, into the water), back 90 steps after he leaves; stepping off before it sinks, it forgets him. The reach search takes every height a deck's ledge or a pad ever has, as it takes a log's.
- **A level's own rules** (`LevelDef.rules`, in the level's file, run by `play.ts` each step as it runs the troll's): its own enemies (by their look), ground of its own, the keys he is left with, an after-step hook, and for the reach search what carries him and what ground can ever be there; for the camera, how far it looks ahead on the sledge.
- **Statues** (Vigelandsparken; turning between two, one waking and one freezing in the same step, makes one sound, the grind of the one that wakes): a statue walks toward him (0.8 px a step, half his run) while he faces away from it, and is stone while he faces it: still, harmless (it cannot be touched), in his way as a wall is, and its head is ground he can stand on. Looking is his facing, nothing more: a statue in front of him, or under him (his body over its body), is watched. It goes no further than its patrol, its ground and the walls allow. Granite, or bronze on the bridge; while it walks its eyes show and dust rises at its feet. The reach search takes a statue as a step anywhere along its walk. A wall three rows high is out of a jump's reach from the ground and in reach from a statue's head: the rose garden's statue is climbed onto the pergola, the courtyard's is led to the wall by turning his back on it. At the Wheel of Life the plinth is high and its step up a slab on a beat (two seconds there, one shaking, two and a half gone); he waits at its foot between a statue on the path behind him and one on the plinth ahead, and can face only one of them (since order 17).
- **The Angry Boy and the loose slab** (Vigelandsparken): a jumper high on his post; he stamps for a second, jumps and lands, and the slab over the bridge's broken span (a ledge on his beat) shakes while he is in the air and drops for 50 steps when he lands, then is back for 90.
- **The sledge** (Korketrekkeren; ADR 0026; mounting it, the help line comes back for five seconds to say down ducks, and on a touch screen the Shield button says Duck): from the top of the run to Midtstuen he sits on the sledge, and it carries him right at the stretch's speed (1.2 to 2.2 px a step, never over twice his run) whatever he presses: no walking, no stopping, no dash. He can jump, and duck (down, the shield's key: the shield stays packed, and the sign by the sledge says so; ducking he cannot jump). Ducking lowers his head by seven pixels against what hangs at head height: low branches, the crossing's barrier (a hazard on a beat, its lights blinking for a second before it comes down). A hit costs a heart and he rides on, blinking, with no knock-back. The run is drawn steep but is a stair of four-pixel ledges in the physics (the level's own moving ground); three snow bumps drop away and toss him up. Off the run (the gap) he is put back at the last flag, on the sledge. Sledgers are slower than he is, set off when he is ten tiles behind them, and pull off at the end of their stretch; landing on one is a stomp. From four tiles before that, and for a fifth of a second after, a sledger leans forward over its sledge's nose with its mittens in the snow (drawing only, order 20). On the sledge the camera looks 28 % of the view ahead, so he is drawn left of the middle; with reduced motion there are no speed lines and no shake.
- **Swans** (Østensjøvannet): a swan glides along its stretch of water and cannot be touched; once he has been in its stretch (over its water, on it or jumping over it) three seconds, it turns to him, lowers its neck and hisses, swimming nearer (drawn still with reduced motion); at four it comes at him along the water, its touch a heart, and it cannot be landed on. Leaving its stretch calms it at once, and so does catching him (it lets him be while he blinks). Each stretch is crossed pad to pad in about three and a half seconds.
- **The heron** (Østensjøvannet): a tall step, 28 px above the water, from the pad in the mist up to the second hide's deck; it flies off 60 steps after he lands on it, and is back three seconds later.
- **Throwers that face one way** may also be blind nearer than a tile and a half (`blind`: Bjørvika's riveters and Gamlebyen's archers, four tiles), since from above, leading a man close under them, their throw would come down too steeply for the shield.
- **Straight throws**: a thrower may throw straight and hard at him with no lob (`straight`: Bygdøy's passage slinger along the low passage, Østensjøvannet's gulls diving from their nests), aiming where they will meet when it leads (`lead`); a straight throw does not fall until the shield stops it. A thrower may see further than seven tiles (`reach`).
- **Crane hooks** (Bjørvika): a hook's block, two tiles wide, travels on a beat (`travel`) between two landings, slow at each end (near him it clunks as it comes within four pixels of a landing and ding-dongs as it turns there, as a lift does: `LevelDef.landings`, order 20): at the near end it comes to a tile from the landing's edge, so on is a hop at the moment he picks; at the far end it comes right up to the next landing, and off is a step. Every landing over the drop is four tiles wide or more; the first hook crosses a bay with a safety net under it (a miss costs nothing; its step leads back up); on the traverse three hooks in a row meet a tile apart, the middle one swinging twice as quick as the other two (he goes for it as it comes in), each meeting the next every four seconds, with a gust of its own blowing across the traverse on a beat that is not the hooks'. A hoist (a lift) goes up the first tower's face; rebar sticks up from the floor (a hazard, lit at its edge after dusk), and on the third tower where a man who jumps off the hook instead of stepping off at its end comes down; a welder's sparks fall on a beat with a second's warning; loose sheets of steel slide across the shafts in the third tower's floor while gusts (Ekeberg's) push against him; riveters throw bolts along the girder, and two more along the jib's girder out from the roof, where the shield comes up twice or more. The level's beats are set so the scripted route meets each as it comes (`tools/review/tune-bjorvika.ts`).
- **Stones that rise** (Gamlebyen; ADR 0028): a ruin's missing stones (`Z` walls, `z` ledges, open on the map as written) rise when he comes within six tiles, in a third of a second, and stay: so the way forward shows itself as he goes. One that would rise where he stands waits until he has moved off. Twice a wall rises behind him once he is three tiles past it: from his side four rows high, from the side he came two (a jump), so a fall that puts him back before it never leaves him stuck; from the moment he is past its place until it starts to rise, the ground there trembles, cracks with its stones' tops showing and throws up dust (with reduced motion a still crack: order 20). The water mirror's stepping stones are not alike (since order 17): no gap a full jump wide, wide stones, one that rises only from the edge of the one before, and one that sinks under him a second after he lands and comes up again once he has left it. The level's own ground changes the map it is played on (`Grounds.map`). The bishop's guards stand as statues (calm, harmless, not to be touched) until he comes within five tiles, then walk; a tower builds itself under him, a pixel a step, from the water mirror's far bank to the town wall's walk, and sinks back once he has left it three seconds. Torches light their surroundings after dark.
- **The sea serpent** (Gamlebyen's quay; ADR 0027, 0031): asleep until he passes its bench and the flag beside it; then the whole quay, from the planks' first board to the last longship's prow, is its fight. A ring of foam a second and a half where it will rise (at least four tiles from him, within seven where it can; if he walks up to the ring it moves once, with a fresh ring), it rises and rears for its tell (a second and a half, then a quarter less after each hit, never under a second), and spits a ball of brine straight at him at the height he last stood at (the quay or the prow). With the shield up and facing it the ball goes back and dazes it: its head lies on the quay's edge four seconds, and a stomp on it is a hit. Unblocked, or with his back to it, the ball costs a heart; it watches him two and a half seconds, then rests three. After a round its tail lashes along the quay from behind its neck towards him (its fin breaks the water a second before; the shield does not stop it; jump it) while its neck stays up. After its first hit it rises twice a round (the first ball sent back it ducks and comes up elsewhere with its own ring and tell; the second dazes it) and its tail comes along the quay after each ball, after its second hit closely. Its neck stands in his way while it is up and never hurts. If he goes back off its quay it sinks and waits, its hits kept. Three hits and it sinks; the water stills, the sky turns over five seconds to a dawn with the sun coming up behind the hills, the quay's torches go out one by one, and the rune rises out of the water to the last longship's prow (a carved dragon on its stem); only then can it be taken. Hints beside it, each only when true: as it first rises; "raise the shield while it rears" when its ball hit him facing it or went past him; "face it with the shield" when it hit his back; "jump on its head" two seconds into a daze; "its tail comes along the quay, jump it" as the tail hits him; and again after ten idle seconds, unless he has since done it. Game over in its fight goes on from its bench (ADR 0017).
- **Loki at the encore** (Middelalderparken; ADR 0052): a flag and a bench in the park, a gangway, then the stage (a flat floor, no
  pits, three speaker stacks two tiles high with the paint on their tops). He waits at his mark; as he comes two tiles onto the
  stage the show starts (a second and a half: the lights come up, the ball turns, he strikes a pose). Each round he struts and puts
  on one of the bosses' moves with that boss's tell: the club (raised a full second over his head in the violet, slammed: a wave
  runs out along the floor both ways; jump as it comes down), the charge (down on one knee revving a full second, the beacons on
  his shoulders flashing twice a second in the violet, then a slide on his knees to five tiles past where he stood; be up on a
  speaker), the bite (a ring of neon foam runs after him for three quarters of a second and holds as long again, then jaws come up
  out of it; be out of it). After each move he poses for two and a half seconds under violet stars: a stomp then is a hit. Each
  hit knocks a piece of his glamour off (the hair, the shades, the jacket) and brings in the next move first; a round with no hit
  goes on to the next of the moves he has shown. His body hurts while he struts at him, raises the club or slides, in the red
  outline; revving, conjuring, posing and plain it does not. The shield holds off his strut (he tells there) and his slide (he
  skids and poses), never the club, the wave or the jaws. Hints only when true (the move he borrowed and its answer; the opening
  let go by). After the third hit he is a thin man in a grey wool sweater with a thermos; he shrugs, says his line, walks off by the
  nearer wing, and the level is over (the boss slot's `ends`): the card with the time, the best and the ending line. Going back
  off the stage, or a lost life, sends him back to his mark with his hits kept; the bench before the stage is where a lost life
  or a Game over puts him (ADR 0017, 0033). **His tune** (order 34, ADR 0055, `game/tune.ts`): as he wakes a bar of intro, then a
  sixteen-bar glam-rock loop of the game's own (chorus, verse, solo) by the whole band while he is glammed; the wig takes the lead with it,
  the shades the riff, the jacket the drums and the bass; a beat after the stage goes plain six plain notes, once. It is the page's
  sound: the sound switch, the first key or touch, silent on a card, gone with him, still while the page is hidden; muted it schedules
  nothing (`LevelDef.music`, asked once a frame). Since order 79 it plays through the score's music bus and goes down over 0.3 s where
  it stopped dead, its notes, layers and clock unchanged, over the encore's bed (the lake). **He shouts** while he struts or poses, in time with it, one of four lines of the
  game's own in a bubble beside him (`shout1` to `shout4` in the encore's block of `game/story.ts`), never during a tell and never over
  a line or hint of his. `?debug&music=band|drums|bass|riff|lead|intro|plain` plays the loop at once, a part at a time.
- **The gold bracteate**: one per level, only reachable with the feather. Kept once found, counted in the header.
- **Belts** (Stortinget): the escalators and a walkway carry him along, or against him, as he walks.
- **Trains** (Stortinget): carriers on a timetable that stand at the platforms, five locals on the line, so the wait for one he can still get onto is never much over five seconds; a board counts down to the next. Their roofs are the only way through the tunnels; a low beam sweeps a rider off at the next platform. In the cavern the express passes over the local, which goes down to the depot.
- **Hazards** (Stortinget): the third rail in the open track costs a heart, as an enemy's touch does, and throws him clear, back the way he came.
- **Gusts** (Ekeberg): zones on a beat. Leaves stream through for a second (the warning), then for a second and a half it pushes. The first blows over flat ground with nothing else in it: it is the lesson. Sheep may stand on their knolls (`sheepRange`); three of them bounce him over the quarry.
- **The plough** (Nabolaget's end, with a flag and a bench right before): see `plough.ts`. Its cab is too high to jump onto from the street. It wakes in a second, comes at him, revs for a full second (its beacons flash and its blade lifts; with reduced motion both beacons burn with their glow), charges, and sticks in the bank (rounds one and two) or turns (round three). After a hit it backs off six tiles and comes again. A round with no hit shows that round's hint beside it: stuck or turned with no hit, run into him, or ten seconds of nothing; after running into him, or the ten seconds, it backs off to rest five seconds at the far end of its stretch, and while he leans on it there it does not set off, saying again every ten seconds how to beat it. Its body hurts only while it moves at him, driving or charging; revving in place, standing at the end of its stretch, stuck or turning it is harmless, and standing still it is in his way: he cannot walk through it. Its lines show in a bubble beside it, on the side away from him, never over its cab.
- **The ending**: with all ten runes the helmet turns gold (`viking.crowned` is set), the header's runes are gold, the card says so once (since order 159 in one language, with what is open now and «Én mangler.» alone under it, and nothing else: [ADR 0164](../../../docs/adr/0164-one-is-missing.md)), and the line map has all ten stations open. With all six of line 2 the header's VIKING is gold too, and Gamlebyen's card says so and what is left to find (bracteates, better times); under the last station of a line whose every level has a best time, a board adds them up; with all sixteen, a longship lies at anchor at the end of the line past the last station's boards, its stern lantern lit after dusk, and lanterns stand along the viaducts (ADR 0030, 0031). Gamlebyen's own ending is the dawn above. The Pi's light in the yellow house's window is red until Nabolaget's rune is taken, then green (it was not drawn from order 15 to order 32).
- **Clicking or tapping** walks him there: on the map and the front page as the kit does it (hopping what is in the way); in a level carefully (`game/careful.ts`): never a jump, and he stops at an edge (water, a pit, any drop) or before an enemy rather than walk into it. The levels' help line does not suggest it.
- **The help line** at the foot of the page names the keys; it goes at his first move, and comes back for five seconds whenever what it says changes (the shield given, the sledge mounted or left, the pole the first time). Played by touch it never names a key: it is only that note of what changed, in the pad's words (see "In the hand"); since order 97 its words are those of the last thing he played with (keys, the pad, a gamepad).
- **Loading**: a level's file is fetched when first needed; meanwhile the scene holds dark under a board "Toget til Nordmarka kommer … / The train to Nordmarka is coming …", and the level only opens if he is still waiting for it. If the fetch fails, a card says so plainly ("Innstilt / Cancelled": the train did not come), with "Try again" (the page again, at that level) and "To the map".
- **Upright phones**: the view is never narrower than 216 art pixels (`MIN_WIDTH` in `src/view.ts`, the kit's `minWidth`; ADR 0019, amended by 0066 in order 84: 240 until then). Most phones held upright get a whole `k` of 5 there: 235 x 508 on a 390 x 844 iPhone, 217 x 481 on a 360 x 800 Android, 218 x 482 on a 412 x 915 Pixel, him 23 to 27 CSS px tall (19 to 21 at 240). That is narrower than a long-reach thrower's reach (Bygdøy's passage slinger, twelve tiles; Bjørvika's riveters, ten or twelve; Gamlebyen's archers, ten) and a second of his run: the camera keeps what can reach him in view with him where both fit (`threats` in `alive/lead.ts`), and a thrower that could throw at him within a second and is off the view has its edge arrow (`arrowFor`), so nothing is thrown from off screen untold of (held along every route on the three phones, `game/frame.test.ts`). On a view taller than it is wide he stands about two thirds of the way down (on a touch screen, upright or on its side, two thirds of the screen above the pad's bottom row: ADR 0043), and the bottom row of the map goes on down under him (ground, or deep water); the far layers are drawn as for a view of the usual height round him and moved down to where he stands, so they sit behind the street with the sky above them; under the ground (Stortinget, `underground`) the rock goes on up instead. The help line wraps on a narrow screen (ADR 0021).
- **The banner**: the place's name and landmark on a dark plate near the top, full from the first frame and fading after about two and a half seconds, in every level and on the line map, so it reads over any sky.
- **The line map's two lines** (ADR 0025): line 1 red on its viaduct, line 2 orange, leaving at Stortinget (an orange bar on its station mark), under line 1 on a low deck and up beside line 1's end onto its own viaduct with six stations. Once line 2 is open the map's banner names both lines, on arrival at a station too. Until Gamle Oslo is cleared a gate of boards stands across line 2 with a sign ("Opens once Gamle Oslo is cleared"), and all of line 2 is drawn faint. The header shows line 2's six rune slots once it is open; Gamle Oslo's card says when it opens.
- **Doors**: T-banen at each level's start goes back to the map; from the front page he arrives at Langkaia's start a step clear of Hjem, so his first up is a jump; Hjem goes to the front page (from Langkaia and the map to the Opera's door, from Nabolaget to the start of the front page); Runesmia (`/qr/`) and Verkstedet (GitHub) are sheds on Langkaia's quay, and Runesmia is also the smithy by the wheel at Hjula; Jernhaugen's mound in Nordmarka leads into the maze and back out to Nordmarka; the kiosk under Stortinget is Quintle's, padlocked with the front page's words until it is out. On the map, a station opens when the level before it is cleared.

## Colour says what a thing is

Order 18 (ADR 0039), order 22 (ADR 0044: "red for enemies that can hurt you, in terms of the outline", "the light
blu you had for rats can be for moving npcs that don't hurt", "yellow paint is maybe the industry standard for 'you
can go here'"). Every thing on the screen has a role, every role has its colours, and a role's colours are
used for nothing else. The roles are named in `packages/pixelkit/src/swatches/roles.ts`; each role's colours are
in a file of their own; `src/render/palette.test.ts` holds them apart from each other and from every level's
fields, by day and under the evening, twilight and night tints (CIEDE2000, at least 10).

| Role | Colours | How it is drawn |
|---|---|---|
| Him | his tunic's blue, his skin, his iron helmet (`person.ts`); in the viking game his frames' ramps (`ROLES.him`: the tunic lit and shaded, the skin lit and shaded, order 23) | No field of any level is near his blue by day; where one was (Ekeberg's fjord, city and ridge; Bjørvika's shore and glass; the deep water), the backdrop moved. After dusk the water comes within 5 to 7 of his blue: there a warm rim round him tells him apart (order 19), 14 or more off every tinted field. Since order 84 he has the same rim by day on an upright view (`DAY_RIM`), so his shape reads at a phone's size: 16.6 or more off every other role; where it melts into a pale field (Akershus's, Slottet's and Vigelandsparken's), his tunic and helmet stand 36.9 or more off it. |
| What can hurt him and moves (enemies, what they throw, the bosses while they can hurt) | `swatches/enemy.ts`: the warning red (the outline, never a body); bodies in plum, orange, poison green, each with a lighter shade, a pink and a cool white, and an amber for a wasp's bands (order 26); a darker plum and the white's shade for a ramp (order 23); a near-black; a pale for eyes and one for teeth and claws; and since order 27 the rest of the glamour's neon family (hot pink, magenta, purple and its dark, electric blue, lime: `ROLES.glamour`, "The glamour" below) | Drawn a quarter larger than before order 18, through `outlined` (`render/sprite.ts`): a near-black line round the whole shape and the warning red round that (order 22), painted once per shape and copied. The eyes it draws shine after dark; the outline keeps its light after dark. Bodies go toward what the animal looks like as far as the fields allow (white gulls and swans, pink feet). |
| What moves and cannot hurt him (sheep, the moose, the heron, a watched statue, a guard still stone, a calm swan, a sledger pulled off, the troll asleep or stuck or stone, the plough parked or revving or beaten, the serpent's neck and its dazed head) | `ROLES.calm`: a pale blue-white | The same outline as an enemy's, in the pale (order 22): `outlined(draw, who, ROLES.calm)`, or `calm()` inside a drawing that knows it is harmless. What turns on him turns from the pale to the red at that moment, and a "!" in the red springs up over it (`render/feel.ts`). |
| What can hurt him and is not an enemy (rebar, the third rail, branches, the barrier, sparks) | the enemy palette's warning red, broken by its near-black | The same stripe along the dangerous edge, while it hurts (blinking through its warning). The third rail's cover is the red too. Nothing harmless that he meets (what carries him, ledges, cannons, drums, flags, what stands in front) fills more than 12 pixels of a view within 10 of the warning red, and no prop more than 12 of its own, but by name (order 33: `render/warning.test.ts`, `alive/props.test.ts`); since order 34 the scenery and the ground neither (the far layers washed by their haze, the street's backdrop, the water and the tiles: no more than 24 pixels of a view, but by name). His hat keeps the kit's red. |
| What he can stand on | **What hangs, floats or moves**: `swatches/stand.ts`: yellow paint, worn at the ends; a teal body (light, dark), a dark line under; the near-black of the marks. **The ground, roofs, walls, quays and slopes** (order 146, ADR 0128): two light rows over two dark, in the level's own light (`Art.edge`) | The edge: "What he can stand on has an edge" below. Yellow paint on the top edge, two pixels thick, its outer top pixel at each end worn (order 22). One-way ledges: teal under the paint, a dark line under (`STAND_LEDGE`). Everything else he stands on gets the paint over its own drawing (`standing` in `main.ts`): plain where it holds, black marks leaning in it where it moves (every carrier, the rocking decks, the tower; marching before it sets off), in pieces with a crack between them where it gives way (ledges on a beat, sinking pads, lily pads, the heron, the stone that sinks), the pieces loose and crumbs falling when it is about to (order 146). Crates and the level's own one-way tiles get the paint; so do the lip of every ledge of ground before a fatal drop (six pixels over the dark band), a crane hook's block (yellow and black) and a watched statue's head. The paint keeps its light after dark. Nothing else in the game is that yellow (the palette test names the two exceptions: Rådhuset's clock hand, which he stands on, and lamps' light; its bells were the first until order 52 drew them in bronze). |
| What he takes | copper, and a deep amber gold, with a pale glint (`swatches/coin.ts`) | The copper as before; the gold of the bracteates, the gold count, the header's rune tiles and a cleared station's stone a deep amber (order 22), warmer than the paint, its light the glint's pale. After dusk (order 40, ADR 0044 amended) a line a pixel wide round each skilling, the cheese and the bracteate, in the level's dark (an enemy's near-black line as the sky's tint leaves it: a dark plum in the evening, an indigo at twilight, a navy at night), as the maze's rune key has; never the red, so it is still treasure. The rune's stone has its own dark edge; after dusk (order 41, ADR 0044 amended) its top and left edge, its lit side, are a pale moonlit grey (`runeRim`), not a line all round. `alive/takes.test.ts`. |
| What a boss shows before it acts, and where to hit it | one violet, `ROLES.now` | The troll's raised club, the edges of the dawn's pool while its club is stuck; the plough's blade and beacons while it revs; the serpent's ring of foam, its swelling throat, the stars over its dazed head. |
| Things done | a tick: a dark disc with a pale check | On an earned rune in the header and on the map, on a raised flag. |
| Where he falls | a dark band | Down the bank's face wherever ground stops over deep water or a pit with no floor. |
| Speech | the white bubbles, the dark plate | The kit's `text.ts`. Since order 42 a line a pixel wide of the game's dark (the ink, the words' own colour) round each of the page's bubbles, so a bubble reads on white snow or a cloud (the kit's `bubbleEdge`, set by `feel`'s file; the front page's and the maze's own page's bubbles have none). Since order 91 drawn by the page's own hand in its own letters ("The game's own letters" below): the white plate with an ink edge a glyph pixel wide and cut corners, the dark plate with an edge of the bar's darkest blue. |
| Things to use | one cyan, `ROLES.use` (order 19) | Doors (the map's stations too), benches and signs marked at their four corners, in their own light after dark; the bubble that names the key (up at a door or a bench, down at the shield's lesson) framed in it. |
| Scenery | everything else | Quieter than every role: lower in saturation and contrast. Ekeberg's Scream bands were toned down for it. Nothing in it looks standable (no flat top over a shadow line). What a flat place was given in order 20 (ADR 0042) is drawn once and copied, and no place gains more than 300 rectangles a frame for it. Behind the lane a haze (order 22, A6): the far, mid and near layers wash toward the level's air (`render/haze.ts`: 0.5, 0.4, 0.3; the sky's at the horizon, a grey-white in snow and mist via `LevelDef.air`), the street's own backdrop 0.08; the palette test holds what is behind the lane at most 0.5 saturated over nine tenths of its area. Since order 43 every colour of the far, mid and near layers over six pixels of a view, as each sky leaves it, stands 10 or more off the warning red, the paint and every role's colours, but by name (`render/warning.test.ts`). |

**Adding a level, or a thing to one.** Draw what can hurt him only from `ENEMY` (no body in its red), with its eyes
in `ENEMY.eye`, and let the page outline it (a level's `art.enemy` is called inside `outlined`; wrap what is not its
body, a nest or a ripple, in `plain`). Whatever moves and cannot hurt him is outlined in `ROLES.calm`; one that
changes its mind sets `calm` on itself (the page outlines it by that) or calls `calm()` while drawing. Never paint
anything but a standing place in the paint's yellow. Make its picture's top where its box's top is (the test holds it within two pixels). Draw
what he can stand on so its top is where the physics has it: one-way letters get `STAND_LEDGE` by themselves,
and a level's own moving ground says what it does through `Grounds.stands` (holds, moves, gives way). Keep the
level's fields (anything that covers more than about one part in 250 of what it paints) off every role's
colours: `palette.test.ts` will say which and by how much.

## What he can stand on has an edge

Order 146 ([ADR 0128](../../../docs/adr/0128-easy-to-see.md)). Lars, on his phone, for the second time: "platforms still arent easy enough to see." Two light rows over
two dark ones, closed at each open end, along everything he can stand on: in the paint's yellow on what hangs, floats or moves, in the level's own light on the ground, the
roofs, the walls, the quays and the slopes. Drawn in one place, `src/alive/ground.ts` ("The edge he can stand on"), from the map.

- **A new level** says `edge: [light, dark]` in its art: a light from its sky, near white, and a dark from its shade, near black. Left out, it is a warm light and the game's dark.
  `palette.test.ts` holds both off every role's colours and `easy.test.ts` that they are seen.
- **What a level draws at its own tops begins under the four rows** (tufts, a lip of snow, a platform's line, a waterline): what is drawn over them is laid under the edge anyway.
  A level draws no top line of its own.
- **A top that is no tile** (Korketrekkeren's run) asks for it by `edgeAlong(at, x0, x1, ends)`, from whatever pass draws it.
- **Where it is not**: ground with a slope over it that he walks on (`underSlope`), ground that always hurts, water, and the rows drawn on under the foot of the map.
- **How it goes through a frame**: baked into the ground's pieces (`rim`), a kept strip for tops drawn otherwise, 32-pixel bits along a slope. What was drawn is noted (`edged`) and laid
  once more after the light has fallen (`edgesAgain`, from feel's `fall`), by `EDGE_AGAIN` for the hour: 0.9 by day to 0.75 by night. Over a level's own dark 0.3 more, after the dark. No strokes.
- **What is about to vanish** crumbles, all of it by `standTop(…, "gives", soon)`. Never a frame round it.
- **Something new that looks like a floor and is none** is the worse fault. Bend it, break its top, or take the light from it (Korketrekkeren's boughs, the digs at Slottet).

**The measure**, and what to do when it fails: `render/easy.test.ts`, and in the handbook "The rule for whoever draws a backdrop" (`docs/games/handbook/playbook.md`).

## The glamour

Order 27 (ADR 0050). Lars, on a page of every redrawn figure: "hm. all the pink... im just not sold on pink being a bad guy
color. but maybe if we make it a theme somehow? like, oh no, the 80s glam invaders are here!" The Neon Invaders have put a
glamour (the old word: a spell that makes a thing appear other than it is) on Oslo. Everything under it is glammed up in
neon and out to hurt him; a stomp breaks it and the creature is itself again and leaves; a rune lifts it from a station.
**Natural is Oslo, neon is the glamour**: that is the game's reading at a glance, on top of the outlines.

- **What is thrown keeps its outline clear after dusk** (order 39): its glow starts a pixel further out, past a pixel of the dark, as
  every invader's does over a level's own dark (order 32); a thrown thing is small, and its own neon against its red outline was all
  there was round it (`THROWN`, passed by the page to `outlined` for every throw).
- **One gang by treatment, not by hue.** Bodies are the glamour's family (`ROLES.glamour`): the enemy palette's warm end (its
  plum is the magenta, its orange the laser orange, its poison the acid green) and the rest (hot pink, magenta, purple and its
  dark, electric blue, lime). Every glammed frame gets a sheen of two neons along its lit top, the first over its front half,
  the second over the quarter behind (`sheened`). After dark each invader glows in its commonest neon under its outline
  (`glows`, made once a shape), one colour through its beat (order 50): where a frame's commonest neon changes with a wing beat,
  a fish half out of the water, a flame or a chasing light, its drawing asks for one (`glowing` in `render/sprite.ts`, a look's
  `glow` in `alive/foes.ts`): its glamour colour, or its own light (the gulls' and crows' plum, the salmon's, the squirrel's and
  the sledgers' orange, the braziers' fire magenta, the nesting gull's crest neon, the plough's pink, Loki's jaws' hot pink). A new
  look whose frames change their commonest neon names its glow; `alive/natural.test.ts` and the palette test's walk say which. Each level leans its two neons its own way (`LEANS`: Nordmarka acid green and purple,
  Bjørvika electric blue and hot pink, the plum ramp hot pink there too).
- **Marks drawn into the maps**: a few per figure, pieces marked `glam` (`mark(rows, dx, dy)` in `alive/foes.ts`, in the
  letters `N` and `n`, which are the level's two neons, the near-black and the eye): shades (`SHADES`, side on: the arm, the
  lens, the glint, which is the eye's pixel and still shines after dark), a crest, shoulder pads, a headband, leg warmers, a
  collar, a bolt, neon tubes. A frame with marks has its bare self and its marks (`Frame.bare`, `Frame.marks`).
- **Its natural self** is the same map without its marks in a ramp of its real colours (`NATURAL` in `alive/natural.ts`),
  with how it leaves. A stomp: its glammed self flashed, its marks flying off, glitter in its level's neons, then its natural
  self in the calm outline leaving its way, fading from step 30, gone at 48 (`drawBreak`); with reduced motion a plain change
  of colour. Since order 76 the flash is the kind's own: on the hit's two steps its glammed shape squashed under his feet in the
  calm outline (a bird flattened with five feathers knocked loose, a machine dented with two bits jumping off, anything else
  flattened), where it was a pale ghost with no outline; with reduced motion its glammed self is held in the calm outline. The rune: a ring of daylight runs out from the stone, and every invader it passes is drawn as its natural self in
  the calm outline (`feel`'s `lifted`). Drawing only, both.
- **Fire that hurts burns neon** (`glamFire`: magenta with lime tongues and tips), and its natural self an ordinary orange.
  Fires and lamps that are scenery stay warm.
- **The bosses are headliners**: the troll's moss gone magenta in a mullet and a spiked wristband, the plough a tour bus with a
  two-neon stripe and stage lights, the serpent a neon crest and shades; each loses its glam in its last frames. Every tell is
  where it was, and no glam is the "now" violet.
- **Harmless stays natural**: what moves and cannot hurt him (sheep, the moose, the heron, the parade) uses no neon.
- **Loki, the front man** (order 29, ADR 0052), is met once, at the encore: under the glamour all of him is the enemy palette; since order
  34 (ADR 0055) at the far end of late-1980s glam metal in general and nobody real: hot pink and magenta hair teased as high as the frame
  allows under his pose's stars, a lime headband, wraparound shades with purple shadow over them, a leopard-print jacket in amber with
  white pads and a studded belt, split neon spandex (pink and acid green, tiger-striped), scarves at his wrists, a pointed guitar slung
  behind him, white boots, stage make-up; the wig, the shades and the jacket (with the rest) knocked off by the three hits, and plain he
  is natural colours held off every neon and role. The stage's neon, beams and mirror ball are his glamour and go plain with him. Since
  order 47 his figure carries two marks from his portrait in the talk panel: a lime streak swept back through the wig from his brow,
  and the lime star of his make-up under his eye.

**Adding an enemy** (or a level with one): draw it from the enemy palette as frames, as before; give it one or two glam marks
as `mark` pieces that suit the animal (never more than two pixels over the head he lands on, which for a look drawn taller
than its box may already be its ears: the palette test; never a quarter of it in the purple, the magenta or the electric blue, which sit
near a role: the palette test names them); give it an entry in `NATURAL` (every enemy colour it is drawn in, to its real one; how
it leaves): `alive/natural.test.ts` holds that it has one, that it is never neon, that its ending leaves, and that its glammed self
differs from it in half or more of its own pixels in every level it is met (a body whose own colour is near the glamour's needs marks
of the glamour's own: order 49). A look not drawn through `drawFoe` honours `glam.mode` itself
(`glamFrame`, as the statues and the salmon do). A new level gets a lean in `LEANS` (the family only) and two to four pieces of
evidence in `PLACES` (`tools/glance/invasion.ts` finds where; `invasion.test.ts` holds it). Its words, if the story has any for
it, go in `game/story.ts`, both languages.

## Calm Oslo, loud glamour

Order 47 (ADR 0058). Lars, 28 November: "Maybe that's a good general theme anyway, making Oslo quaint, Nordic-national-romantic, less
technological, less crowded, calm? ... Like, the bad guys are glam, neon, lights, American, loud. Norwegians and Norway is like
described above. ... He is the god of mischief. And why would he really like the nordics anyway, they fucked him over. Yeah. It kinda
does make sense." And: "And the dichotomy."

The game has two sides and tells them apart in everything. **Oslo and its people are calm**: quaint, Nordic and romantic, the wooden
houses and the fjord, wool, wood, stone and snow, a thermos and a straight face, few people, little technology, nothing loud. **The
glamour Loki lays over it is loud**: neon, lights, glitter, big hair, a stage, a show, American in its manner. Natural is Oslo and
neon is the glamour (above); quiet is Oslo and loud is the glamour. The hero is the calm one: beside Loki in the talk panel his face
stays quiet while Loki's goes as far as it can.

**Why Loki does it**: mischief, and a grudge. He is the god of mischief, and the gods of the north wronged him in the old stories, so he
has no love for the north; a man who sulked over a prize paid him, and he took the money and did it his own way. This may be said in
the game only in lines the planner or Lars writes later; no word in the game says it yet, and the story's limits stand (ADR 0050, 0052).

For whoever draws or writes next: a place's enemies are its own creatures and things, glammed; scenery stays natural and quiet; noise,
neon and glitter belong to the invaders alone. The plans Lars asked for on the same day (the city along Oslo's real streets and
stations, the front page as a home, the runes) are the planner's to write; none of them is decided.

**Seen in the levels** (order 48, ADR 0058 amended; every level looked at first in `tools/review/o48/before.md`, the result in
`o48/after.md`). The rules it drew by, for anyone adding to a level:
- **A place that is honestly modern stays modern, and is quietened**: fewer signs and muted colour, never made to look old (Stortinget:
  the T roundel and the station's name once a screen and a half, half the posters, the T-bane's band and the posters' blocks an old
  enamel's colours).
- **The natural side older where the place truly is**: details of the national romantic kind, one or two a screen, each of its place,
  from the props kit (`dragonHead`, `bargeBoard`, `skis` in `alive/props.ts`, a level's own material with `carvedWood` and `skiWood`):
  Frognerseteren's dragon heads (since order 50 a thick neck out of the ridge's end, open jaws, a curled tongue and crest: order
  48's thin necks read as birds on poles at a phone's size) and carved barge board, skis against its wall and against Holmenkollen station's post;
  since order 51 the same dragon heads on the ridge of Gamlebyen's stave-built market hall, in its own weathered timber (the piece is kept by
  its carving's tones); Holmenkollen's
  name board an old enamel sign with the name in capitals, where a white panel with a row of squares read as a screen. A wooden
  material warmer than weathered grey-brown comes near a coin's copper: the props test says so.
- **The glamour louder where it reads tame**, in what Loki has laid over a thing (neon, chrome, sequins, stage light), and gone with the
  glamour, so that its breaking is quiet returning: the encore's stage glitters (sequins, drawn once and copied) and burns a marquee of
  bulbs along its mouth (lights after dark, only those on the screen); plain, the cloth is black and the bulbs dark glass. Since order 59
  the stage is velvet in folds (the sequins thick on the crests, in swags under the bulbs; since order 84 half as many, and none in the
  four tiles over the stage floor, where he and Loki's throws are: `CLEAR` in `levels/encore.ts`), a valance on chrome rails, road cabinets with
  aluminium edges and par cans on yokes; and under it a crowd of Oslo stands still, seen from behind (woolly hats, hoods, a child on her
  father's shoulders): the loud stage and the calm people in one picture, nobody dancing (ADR 0052 amended). The crowd never stands above
  the deck's line and has no outline and no role's colour: scenery, not something to meet. Langkaia
  (order 49), the first script's level, from feel's file which its first frame waits for: LOKI in neon on a billboard on stilts on the
  Opera's roof, and the saunas' tarred cabins in neon, a tube round each window and down each corner (`billboard` and `saunaNeon` in
  `alive/invasion.ts`; their tubes lights after dark, the glamour's own; the billboard held three tiles from what he must read).
- **Glammed and natural differ at a glance**: every look's glammed self differs from its natural self in half or more of its own pixels
  (not what it draws plain: a ring-thrower's pedestal, a nest's twigs, a jumper's ripple), in every level it is met (`alive/natural.test.ts`).
  Since order 49 no look is named as an exception. Where a figure's own colour is the glamour's (an orange fox, a ginger cat) or Lars asked
  for its own (the wasp's amber and black), its glamour is a piece of Loki's own, so that it reads as his: the fox wears his wig (teased
  magenta over its crown with his lime streak, a pink mullet), a pink-dyed tail tip and lime leg warmers; the cat is a leopard in his
  jacket's print (amber, black spots, a ringed tail; its head and white paws its own); the wasp keeps its amber and black and has lit wings
  (lime, white along their leading edge), deely boppers, a neon sting and lime leg warmers; the ring-throwers wear a feather boa (lime, magenta
  feathers) and fling its end up along the throwing arm as they wind up, which makes their tell larger.
- **The characters carry what they are** (one or two marks each, box, frames and timing kept): him the knit's band across his yoke and
  rivets on his helmet's rim (wool and iron); the troll a stone grown into its back and a young spruce on its shoulders (stone and moss,
  older than the town); the plough its fleet number on its door and the marker rod on its blade (the municipality's own); the serpent
  barnacles on its back and kelp off its chin (the fjord's).

## The colour script: each place its sky

Since order 82 (ADR 0064) colour is planned across the game, not level by level: `docs/games/COLOUR.md` gives each level its hour and
weather, its sky, its key colours (sky, far, street, light) and its mood in one plain phrase, and each line a shape. Line 1 is one day
in the city: it rises from the harbour's own hour through a clear gold morning (Akershus), a grey rain (Rådhuset) and the deep blue of
17 May (Slottet) to a pale winter day on the hill (Holmenkollen) and a green-gold afternoon by the river (Akerselva), then falls through a
blue summer night in the forest (Nordmarka), the station under the city, the Scream's burning evening (Ekeberg) to a snowy night walking
home (Gamle Oslo). Line 2 goes down from a bright sea noon (Bygdøy) and a soft peach afternoon in the park (Vigelandsparken) through a
pink winter evening on the sledge run, the blue hour at the lake and the harbour's last light to night over the ruins; past its end the
encore's purple and magenta evening is the loudest sky of the game (ADR 0058: calm Oslo, loud glamour). No two neighbours on a line
stand under one sky.

A place's own sky is a variant of its hour (`LevelDef.looks`): its colours top to horizon, a band of light, where its sun stands, its
clouds and their number, rain far off. The hour still gives the tint over the world, the dark line after dusk and the lights; the far
layers fade toward the place's own horizon, so the whole picture takes its light. Upright after dark the tall sky has stars at their
own speeds, thin clouds lit by the moon or the city, and the far ridge against the sky's glow with a town's windows lit along it.

Since order 96 (ADR 0078) the tall sky is never only a gradient, by day or after dark: high thin cloud in bands by day, at evening and
at twilight (`cirrus`), low cloud lying along the far ridge's foot where the ridge and the haze were one flat band (`low`; lit by the
town's glow or the moon after dark), the moon's soft halo where the kit's moon shows (`horizon`), gulls wheeling slowly by the sea and
the river (`gulls`), the contrail crossing slowly, and under a grey cover its darker bellies and lighter seam. What each level's sky
holds is a table in `COLOUR.md` ("What each tall sky holds"). All of it is quiet, slow and still under reduced motion, and the upright
test holds the plain rows over his head at 30 % of the screen or under, by day, at its own hour and at night. On the viking page the
kit's falling snow keeps off what he reads, as the near motes do (`snowOff` in `alive/air.ts`).

## Faces when they talk

Order 47 (ADR 0057). Lars: "Maybe when he talks you can make a more detailed version of his face, like they do in many pixel games.
Maybe with over the top emoting ... It fits the theme." and "So the bigger face panels when talking. And more detail on the character
anyway."

- **When**: a line said by a character in his own voice: Loki at the encore (his greeting, his three lines as the pieces come off,
  his leaving line, his four shouts). Narration keeps its bubble: the hints, the bosses' lines (a narrator's), the signs, the lines over
  him when he is given the shield or the feather. Who speaks when, and where: "Who has the words", below.
- **What**: two portraits 56 art pixels square (`render/faces.ts`), Loki's on the left facing right, the hero's on the right facing
  him, and the words between them in a box as a bubble's. Loki: six expressions (smug, delighted, outraged, wounded, scheming, a shout)
  at each stage of the fight (glammed, the wig gone, the shades gone, plain), big brows, eyes and mouth, his head forward for a shout or
  back when hurt, shock lines, sparkles, a sweat drop, gloom, speed lines. The hero: four (calm, surprised, set, pleased), quiet. Each
  line's expressions are a tag beside it in `game/story.ts` (`ENCORE_FACES`, below the encore's block).
- **Where** (`render/talk.ts`, `panelLayout`): under the stage's floor over the pad's controls, or between them, or under the bar over
  the play; never over a control, a notch, the home bar or the play; the room it found kept while its line is up; no room, the bubble.
- **How**: in from the sides over eight steps and out over the last six; a shout flashes behind him once; with reduced motion it
  appears and goes. Painted once a portrait and copied, in the encore's file. Off: take `talk` out of the encore's level.
- **The raven in the mound** (order 48, ADR 0057 amended): the maze's raven speaks in its own voice, so its portrait (56 x 56: dry,
  sharp, pleased; a Nordic bird, calm, no neon) stands beside its words in both pages that host the maze (`packages/maze/src/talk.ts`),
  alone (the hero's portraits are this app's, which the maze's package cannot import). By the maze's rule for words it stands at the top
  left under the header, or at the foot where he is under it; failing both, the bubble. In its own file, fetched as the scene loads.

## A page of the story

Order 147 (ADR 0133). Two scenes as still pictures over the game, only by their address: `?debug&page=ekeberg` (twelve turns) and `?debug&page=again` (the
lane, then eleven). `&turn=N` opens at the Nth, `&lang=nb|en` chooses the words, `&quiet=a|b|c` a silence in the lane. Nothing in the game leads to them yet.

| File in `src/page/` | What it has |
|---|---|
| `ink.ts` | The painter: a `Plate` (pixels in memory), a `Shape` (which pixels), a `Pen` (where, how large, how turned): `fill`, `edge` (the light on one side), `stroke` |
| `colours.ts` | The evening's bands, the night, the ravens' black, Loki's neon. The hill's are held to `swatches/hill.ts` by the test |
| `ravens.ts` | The two ravens and every face of each |
| `viking.ts`, `loki.ts`, `hand.ts`, `poster.ts`, `place.ts` | Him seen near, Loki, the glove, the tour poster, the sky, the town, the railing, the planks, the chairs |
| `ekeberg.ts`, `again.ts` | What is in each frame |
| `page.ts`, `frame.ts` | How the frames stand on the screen, upright and on its side, and their uneven borders |
| `said.ts`, `heard.ts` | The words, held to `docs/games/story/script.json`; what a screen reader is given |
| `words.ts`, `mumble.ts`, `nei.ts` | The balloons (set in the game's letters), the line said through a wig, the word in the sky |
| `show.ts` | The page over the game: turning, Back, keys, the silence, the snow |

- **The ravens.** Each is a side view with its eye at (0, 0), `bird` whole and `head` alone; `front` looks at us, `covered` has its wings over its ears, `lying` and `carried` are the dead one. **A face is a row of numbers**
  (`Face`): `open`, `low` (the lower lid), `brow` and `tilt` (the feathers over the eye), `pupil`, `look`, `white` (the lid that goes over), `gape`, `throat`, `crown`. To give him a new feeling, add a row to `OURS` or
  `BROTHERS` and look at it on the sheet beside the others, at the size it will be seen: what cannot be told from its neighbour there is not a face yet.
- **Light.** Every figure takes a `Plumage` or a `Lit`: the colour it lies under, how much, and where the light comes from. Ekeberg's comes from the west and low; after the scream it is nearly gone, and what is left lies on the boards round him.
- **How a new page is made.** Its words in `said.ts` (from the script, with the test), a function a frame in a file of its own, in units of a phone's upright 360 x 780 and placed with `fit`, a `Turn` for each in `page.ts`, a
  sentence for each in `heard.ts`, and a name in `show.ts`. Draw it with `bun tools/page.ts <outDir>`, both ways up and in both languages. Then show it, one picture at a time, to readers who know nothing, first without words
  (`--wordless --each=2`): what they misread is wrong in the drawing. Paint only what is inside the frame (`plate.within`), and look at the times the tool prints: a tenth of a second a picture on the Pi.
- **Every pixel is somebody's.** A picture lies on nothing, so a row that no painter takes is a hole. `page.test.ts` looks for one on four screens.

## Who has the words

Order 135 ([ADR 0114](../../../docs/adr/0114-where-words-stand-while-he-plays.md)). **One voice at a time, and none in his way.** What he may run away from stands still on the screen, where he does not go; what stops him, or
is beside what it is about, stays there.

| Voice | Where | How long | May lie over | Gives way to |
|---|---|---|---|---|
| **A boss's name, a gift's plate** (`render/moments.ts`) | its own plate, the game held | as its moment is staged | the world | nothing: everything below waits |
| **The raven's talk** (`raven/talk.ts`, order 150) | two faces and a balloon over the street, the two of them still seen in it; under the pad's buttons | until it is turned or left; the game stands | the ground, the sky | a sign he stands at that is not read yet, a boss's entrance, a lost life: then it does not open |
| **The raven's call** (`raven/raven.ts`, order 150) | «Vindr!», small, by his bill on the first flag; where he is out of the picture, at its edge with a mark toward him, lit after dark (order 159, [ADR 0165](../../../docs/adr/0165-seen-at-the-edge.md)) | a second; then a second and a half in which nobody has the words | the sky | nothing: a sign's words are away till he flies on, and come back only if they had stood less than a second and a half (order 151, [ADR 0140](../../../docs/adr/0140-what-gives-way-to-the-raven.md)). For two seconds after a talk no sign speaks |
| **A boss's lines, Loki's** (`bossBubbleAt`, the talk panel) | beside its head, on the side away from him; the panel clear of him, the bar and the pad | as `game/story.ts` says | the world, never him or its head | the two above |
| **His own bubble** (the shield, the feather), **the mound's and a shut station's** (on the map) | over him, over the door | 5 s; while he stands there; 3 s | the world | the above |
| **The place's name** (`render/banner.ts`) | under the bar | 2.75 s; from 1.25 s it gives way to a sign that waits, in a quarter of a second | the sky; gone if it would cover him or what he needs | a bubble beside it |
| **A sign's words** (`render/read.ts`) | **the sky under the bar; on a phone on its side the foot of the screen, between the thumbs** | a second and four steps a letter; with another sign waiting, 3.5 steps a letter, a second and a half at least | the sky, the hills, the ground under him; coins more than six tiles from him; never him or anything he needs | all the above. Cut by a boss before it was read, it comes back once |
| **A sign that warns** (`warns` on it in its level, order 137) | as any sign | as any sign | as any sign | as any sign; but it waits for one that only tells no longer than a second and a half of that one, read or not. It is never cut by one that tells |
| **A sign that keeps quiet** (`quiet` on it in its level, order 150, [ADR 0138](../../../docs/adr/0138-signs-that-keep-quiet.md)) | as any sign; three dots in a scrap of a bubble over its board till it speaks | only once he has stood by it half a second (`LINGERS`), or been carried past it standing; gone when he goes | as any sign | as any sign. Never one that warns |
| **The pad's note** (`render/pad.ts`, touch) | under the bar or over the pad | 5 s | nothing he needs | everything above: it waits, and its time with it |
| **The key at a door, a bench, the shield's passage** | at his head | while he stands there | the world | a boss, his own bubble |
| **The help line** (keys) | the foot of the page | till his first move; 5 s when what it says changes | the ground | nothing: a sign's words at the foot stand over it |

The key at a door is a label on a thing, not a voice: it may show while a sign's words stand in their place. So may the boards, and the names over the map's stations.

**A sign's words, in full** (`render/read.ts`, pure; `feel.read` asks it every frame, and `fore` draws them):

- **When.** As he comes within 28 px of the sign with his feet no more than 64 px over its foot, so a sign jumped past speaks too. A small tail points at the sign while it is on the screen.
- **Which place.** `homeOf`: the sky where three rows fit between the bar and his head at the top of a jump. That is every phone held upright, a tablet and a desktop. `LOW` names the eight signs whose way goes up into that sky and
  whose words therefore start at the foot; `HIGH` those that stand in the sky even on a phone on its side.
- **What they never lie over** (`needs`): him, enemies, a boss, what is thrown, a rune, a bracteate, the cheese, a gift, coins within six tiles, and the ledges he could land on next. If one of them comes there, the words move once to the
  other place, and after that step aside until it has been clear for 12 steps. Only the steps they are seen count. Standing still at a sign for a second he is reading: the ledges are not asked, and that sign's words come at once.
- **How long.** Fifteen letters a second and a second to look up. When the next sign waits, seventeen a second. One sign waits at most; one that could not speak within eleven seconds is let be.
- **Which sign warns.** One that names what takes a heart or a life just ahead, or says how to keep clear of it: nine of 58 (`render/read.test.ts` has the list). When in doubt it only tells. A sign beside which a boss wakes is not marked, even if it warns: its
  words would come up and be gone (Gamle Oslo's plough).
- **How they come.** Their rows are painted as he nears the sign, one a frame (`tellAhead`), so nothing is made in the frame they come up. In 8 steps, up four pixels, and they go in 6. Reduced motion: they are there, and gone. `?type=system` gives the kit's bubbles, a plate a line, in the same place.

**When a level or a sign is moved**, `render/read.test.ts` walks every proved route in both bodies and both languages and says what the words lie over. `READ=1 bun test src/render/read.test.ts` does it for thirteen screens and prints every
sign. Try the sign in `LOW` or `HIGH` first; an exception goes in the test with its reason. A boss that wakes at a sign cuts its words: put the sign so far before that they can be read.

## Frames, shadows and depth

Order 23 (ADR 0045, 0046, 0047). Lars chose the grain: the same grid, better drawn ("do way 3 like you suggested. for the
pixels"). For anyone drawing something new:

1. **Draw it as frames, pixel by pixel.** (Since order 25 everything that moves or is picked up is: every enemy of both
   lines, the three bosses, the sheep, the moose, the heron, the parade and the crowds, what is thrown, him on the sledge,
   and the small things every level has; `tools/review/o25/old-style.md` says what is left and why: scenery.) A figure or a
   small thing is a per-pixel map (`frame` in `src/alive/frames.ts`: rows of letters, each letter a colour), with a ramp
   of three to five tones per material, a lit side and a shaded side, eyes. Its tones come from its role's colours (the
   enemy palette's ramps: plum light, plum, plum dark, the near-black; white and its shade; orange, green and pink from
   their light to the near-black), held by `render/palette.test.ts`.
   A look drawn as frames is drawn through `parts` with no bob (`drawFoe`), so a kept box still squashes it to its height;
   one drawn for the box its level keeps says so (`drawFoe(…, fit)`, order 25) and is not squashed, so no row is lost.
2. **Every new enemy has**: an idle of two frames or more (a breath on its own clock; stone that is watched has one); a
   move cycle of three or four, a walker's by the distance it covers (three pixels a frame, so its feet hold), a flyer's
   by its clock; a wind-up pose if it throws, changing its outline by 18 pixels or more (order 19); and its death is the
   page's (three frames from its own shape). A look still drawn in rectangles gets the cycle and the breath from `parts`
   and `stride`; `alive/frames.test.ts` holds every look of every level to it, and that no frame leaves its look's box.
3. **What moves casts a shadow** on the ground under it (`alive/shadows.ts`): nothing to do for an enemy, a sheep, a shot
   or a carrier; a level's own mover that is not one of these draws none. His own, on the ground with his middle past a ledge's or a
   carrier's edge (his box still on it), lies on what he stands on, as much of it as is under his box, cut at the edge (`shadowOn`,
   order 74: it fell on the ground below him, a tile to six down, on the steps to an edge and as long as he stood at one).
4. **Frames are picked from what the rules keep**, never the other way: no box, speed or timing changes for a picture.
5. **Reduced motion** keeps idles and cycles (they say what a thing is doing), and drops squash, stretch and shaking (since order
   76 an enemy's turn, narrowed, and a stomp's squash, feathers and bits too).
   Since order 73 a pose of his is kept with reduced motion (a skid, the lean, the dash, the fall, the feather's jump): poses change,
   nothing extra moves; only the landing's squash or dip and the stretch going up are left out.
6. **Him in motion** (order 73, `alive/him.ts`: `MOTION` and `motionFrame`, beside the kit's table, which stays the maze's man). Each
   pose shows from the step of its key or event and is picked from what the rules keep and the body's own numbers, so one drawing
   serves both bodies: his run's frames go by the distance he walks himself from the stride he sets off in (`STRIDE` 3 px a frame; less a
   belt's speed, so he stands still on one), the snappy body's leaning (his head a pixel forward, the pompom swept back, the cape
   streaming two pixels further, the same in all four, his legs the kit's); a skid (crouched, heels in front, body back) from the step he
   turns at a run, and from the second step he slows from one (his stride, both feet down, on the first: a tap of the keys is no stop),
   three steps at least, seen from the side he slides toward, until he stands or goes the new way; on ice whenever he slides to a stop; going up fast stretched (and the first three steps of any jump), the kit's rise and top by his speed
   in his own pace (the classic pace in a flight the world sent him on), then falling with his arms and cape up, and the top only if he
   went up; the feather's jump its own pose, arms spread; a landing from 16 px or more (none after the short hop or a dash), standing the
   kit's squash (4 steps, 6 from three tiles), walking or running a dip on the run's own legs (3 steps, 4 from high: his feet never held
   while he moves, over well within a tile); the dash low and long on every step of it, on the ground and in the air; on ground his keys
   have no grip on (the inrun) a crouch. Each within the room the page keeps round him (`MARGIN`), in his colours, and no state draws him
   in more than 12 rectangles more than before (`alive/him.test.ts`); `o73/before.md` and `after.md` have the strips. Since order 74
   (`o74/walk.md`): what of a pose reaches out of his box (the streaming cape, the pompom, a raised arm) is not drawn where it would lie
   inside solid ground (`outOfWalls`, applied by `render/feel.ts`'s `him`: dropping down by a wall, the cape stops at it; his box itself
   never is); the sledge's lean (back down a slope, forward up one) changes only after the slope has asked for another three steps
   running (it flickered pose to pose); with the gold feather the pompom alone is gold, the knit keeps its white (`dressed` in
   `alive/him.ts`; the kit's recolours by colour, and the two are one white). Since order 75 (`o75/after.md`): which landing shows is
   picked on the landing's own step by his speed across (`across` in `motionFrame`): going the way he faces, the dip while he runs on;
   standing, the squash until he walks and then his run (it showed a step or two of the squash and then the dip, 105 landings along
   the classic routes and 123 along the snappy ones, 20 and 57 of them from high); the shield he carries is cut at a wall as the cape is
   (`drawShieldOn` with the map, in `game/shield.ts`: what of it lies beside him or over his head inside solid ground is not drawn; the
   ground under his feet is not cut, so the raised shield's foot rests a pixel in it as it always has). Since order 94 (ADR 0076,
   `o94/after.md`): the snappy body runs on eight frames of its own, a frame every 2 px he covers (`LEAN_STRIDE`), counted on step by
   step (`his.leg` in feel's `moving`), so a planted foot holds at his run; a take-off, a turn on the spot and the idle after a moment;
   `?debug&motion=0` shows order 73's. The states and their frames now:

   | State | Classic body | Snappy body | When | Steps |
   |---|---|---|---|---|
   | standing | the kit's stand | the same | still on the ground | while still |
   | the idle (breath, blink) | the kit's breath, blink, both | the same | after 30 steps standing (`BREATH_AFTER`), never with a threat within 48 px; by the clock | a breath every second, a blink twice in six |
   | turning on the spot | `MOTION.turn` (from the front) | the same | his facing turns from 0.2 px a step or less | 1 |
   | running | the kit's run, 4 frames, 3 px a frame | `MOTION.lean`, 8 frames, 2 px a frame, counted by the step | going the way he faces | by the ground |
   | braking | the kit's run frame 0 | the frame he was in | the first step he slows | 1 |
   | skidding | `MOTION.skid`, `skidBack` | the same | a stop or a turn at a run | 3 or more |
   | taking off | `MOTION.takeoff` | the same | the step his own jump takes him up (not with reduced motion) | 1 |
   | rising | `MOTION.stretch`, then the kit's rise | the same | going up fast, and the 3 steps after the take-off | by his speed |
   | the top, falling | the kit's top, `MOTION.fallUp` | the same | by his speed in his pace | by his speed |
   | landing standing | the kit's squash, deep from three tiles | the same | landing not going the way he faces | 4, 6 |
   | landing at a run | `MOTION.dip`, `dipDeep` on the kit's legs | `MOTION.leanDip`, `leanDipDeep` on the eight | landing going the way he faces | 3, 4 (the deep pose 2) |
   | dashing, the inrun, the feather's jump | `MOTION.dashLow`, `crouch`, `feather` | the same | as order 73 | as order 73 |
7. **Depth**: a band of water or snow behind the lane is a receding plane (`plane` in `alive/depth.ts`); a far layer's
   pieces may go at a speed of their own (`spedX`), the farther ones first; aim for five speeds between the sky and the lane
   by splitting what the layer has, not by drawing more. Something in front of him (`alive/fore.ts`) only where
   `fore.test.ts` allows it (nothing he must read in the six tiles ahead as it passes), at most four a level. Since order
   24 each is a shape a person knows at a glance (a mast with its yard and furled sail, a lamp post with its lantern, a trunk
   with bark and roots), drawn a half again larger than the street (it is nearer), in a dark tone of the level's own air,
   never over the banner (clipped out), and gone (faded in a sixth of a second) while a bubble is up or he sits, so it never
   stands over him or what he reads; its height is measured from under the page's bar, which the canvases run on up behind.
   Since order 81 (ADR 0063) that is *what passes between him and the screen*; the near band along the foot of the view (item 12) is
   not one of them: it never crosses the lane.
8. **Things that live in a place** (order 24): water laps at a quay's wall in three frames (`lap`, drawn once and copied,
   through a hook in `drawWater`); a torch's or a fire basket's flame flickers in three (`flame`), an oil lamp gutters now
   and then (`lampFlicker`), all still with reduced motion; the flag the game flies is its own (the kit's is the front
   page's), three frames of a ripple at a pace set by its level's wind (`WIND` in `alive/things.ts`), hanging in still air
   under Stortinget. Smoke from chimneys and birds far off go where a sky was empty, quieter than everything he plays with.
9. **A beat is shapes, and every figure its own shape** (order 38, a third look with every figure on one table). A flyer's wing
   beat goes through shapes, never a bob: the near wing raised over its back, level, pressed down under its belly, half raised
   and bent at the wrist, its body sinking as the wing lifts; any two of its frames 8 pixels or more apart at their best overlay.
   In every level no two figures' still silhouettes come within 12 pixels of each other (`alive/frames.test.ts`). A look met in
   levels that keep their boxes and levels that grow them is drawn at its own height in both, never squashed: `fit` for the box
   its levels keep (the e-scooter), or `above` (`Looks.above`: from that many rows over whatever box it has; the gull and the
   crow, Stortinget's pigeon), so a raised wing stands as far over the box's top as the stomp rule allows (two pixels). What a
   look draws plain inside its outline (a jumper's ripple and splash, the track rat's ballast) is the water's or the track's,
   not the figure's: the census notes it as plain and the figures' sheets leave it without an outline, as the page does.
10. **The far view says where he is** (order 43, "an ode to Oslo"; ADR 0047 amended). What a person who knows Oslo looks for from a
   place stands in its far view, roughly where it is seen from (the side it stands on as seen from there): Rådhuset's two towers
   from Akershus and from across the water at Bygdøy, Akershus from Rådhuset's harbour front and from Bygdøy, the Opera, the Barcode
   and MUNCH from the fortress, Holmenkollen's jump and the TV tower on the ridge from Vigelandsparken's plateau and from Bygdøy. Each
   is a far piece (`alive/far.ts`) drawn once, a silhouette that can be told at phone size, in three or four tones of its material lit
   from the top left, washed by its layer's haze with the rest of the layer; about half its windows lit after dusk (they register as
   the far layers' windows do: the census's "lit backdrop"). **Where it stands**: a thing in a far layer drawn at world x is in the
   middle of the screen when the camera's middle is there, by day and with reduced motion alike (`layerX`); so a landmark is placed by
   the world x it is seen from, and a thing that comes round every N world pixels comes round every N x 0.12 pixels of the screen in the
   far layer: no landmark repeats within two screens. **Where the view is hidden**: where a level's own trees cover its far layer, they
   stand back where the place opens (Bygdøy's woods by the open water between the halls, Vigelandsparken's trees round the Monolith's
   plateau); where the view climbs, the far layers rise with it (`climbed`, Rådhuset's towers, Akershus's walls, Vigelandsparken's
   plateau), so the horizon stays, on an upright screen too since order 45 (there a fjord so lifted runs hundreds of pixels down to the quay and is a
   dozen strips each half again as tall as the one above, `Plane.tall`, where its even strips would be two hundred copies). **Its colours**: never the warning red, the paint's yellow or any role's colour, however small: every
   far colour over six pixels of a view, washed and tinted as each sky leaves it, 10 or more off them, but by name (`render/warning.test.ts`,
   on the walk the warning tests share). Nothing new in it moves; with reduced motion every far layer goes at the camera's speed as before.
   Since order 44 every level, the encore and the map has what is looked for from it (the places as the planner gave them, waiting for
   Lars: `docs/games/handbook/conversations.md`): the jump seen from the town with its inrun steep and its landing hill opening toward him,
   and the TV tower above and behind it a little to its right (Vigelandsparken, Bygdøy, Slottet), close above the top of Korketrekkeren's
   run; Akerselva's Grefsenkollen up the river and its two church spires in the river's order; Gamle Oslo's city toward the fjord,
   Ekeberg's hillside and Kampen kirke; Østensjøvannet's reed beds, ridge blocks and Østmarka's even line; Langkaia's islands; Ekeberg over
   the encore's park. **Where the walk runs the other way from the compass** a landmark stands on the side the line map puts it (Gamle Oslo).
   **Windows in a far piece are single panes with dark between them**, never a lit row: a row of lit windows reads as the yellow paint.
   **A far piece meant to be seen at a level's start** stands at a different screen x upright and on its side (the view's middle is
   120 art pixels in from the left upright, 211 on its side, so a piece at world x moves by 91 x (1 - the layer's speed) between them), and
   on its side the page's bar covers the canvas's top 40 art pixels: place it for both. **Langkaia** is the first script's level: what only it
   shows in its far view is in `feel`'s file (`alive/langkaiafar.ts`, asked for through the props kit's hook), so the first script grows by
   the call alone. The far-colour test walks the line map too (it has no haze), and holds that no far, mid or near layer draws differently
   under another sky, which is what makes the day's walk tinted the same as every sky's.
11. **Them in motion** (order 76, `tools/review/o76/`). Every enemy's cycle, idle, turn, tell, stomp and hit on him was looked at step
   by step with the snappy body (`o76/before.md`); what all of them shared and did not read is drawn once, where every look goes through:
   - **A turn**: on the step an enemy's facing changes and the next it is drawn narrowed to three fifths of its width about its middle,
     its old facing then its new (`TURN`, `noteTurns`, `turnAge` in `alive/parts.ts`, noted by feel's `step` after each step of the
     rules): a walker at its range's end, a flyer at its own, a thrower as he passes. Face-on looks (the owl, the bat, the crab, the
     trolley, the forklift, Akershus's guard) and the umbrella (it blows inside out) turn as before. Not with reduced motion. A look a
     level draws from a copy of the enemy (the hot-dog cart, the swan) hands the copy its turn (`turnsAs`).
   - **A stomp the kind's own**, inside the death's three frames and their steps (`DEATH`): on the hit's two steps its glammed shape
     squashed under his feet (a pixel lower on the step he lands, his feet on its outline, three fifths of its height on the next as
     he rises off it), its colours lit a little, in the calm outline: a bird (`struckOf` in `alive/death.ts`) also loses five feathers in
     its own colours, thrown out and drifting down, gone by step 24; a machine is dented instead (its top half pressed down, its
     middle a pixel deeper, its wheels as they were) and two bits jump off it, gone by step 20. A new enemy that is a bird or a machine
     is named in `BIRDS` or `MACHINES` there.
   - **What struck him is drawn on the hit**: the rules take a thrown thing away on the step it hits him, so the frame of the hit (held
     four steps) showed him hurt by nothing; it is drawn where it struck him on that step and the two after (`struck`, `shotsOf` in
     `render/dusk.ts`, noted by feel's `react`; the page draws its shots through feel's `shots`).
   - **The bosses** (order 77, `tools/review/o77/`), drawn in their levels' files, every tell and phase as their rules time it:
     - **The troll and the plough turn with their weight**: on the step a boss's facing changes and the next (noted by feel's `step` with
       the enemies', `noteTurns` and `turnedAgo` in `alive/parts.ts`), the troll's head and shoulders come round first and its body after
       (`TROLL_TURN` in `levels/nordmarka.ts`: each part's width as a share of its facing, the new facing's sign; its eyes over the dark
       with its head), the plough's front and blade first and its cab after, the snow on its blade thrown off where the blade was
       (`PLOUGH_TURN` in `levels/nabolaget.ts`). Every other step as before; not with reduced motion, nor parked or beaten.
     - **The serpent's tail along the quay is drawn over its neck** (`TAIL_OVER_NECK` in `levels/gamlebyen.ts`): it sweeps over the
       planks he stands on; drawn under the neck it struck him unseen when he stood at it. Its fin in the water before it stays under.
     - **The serpent, beaten, sinks** as its words say (`SINKING`): its head slides back off the planks and goes down into the water with
       its neck in its dive's thirty steps, foam settling where it went until step 60. Gone in a step with reduced motion.
     - **The salmon, stomped, goes back into the river**: its natural self drawn nose down (`levels/akerselva.ts`), nothing of its dive
       drawn under its water's top (`under` in `alive/death.ts`; the top noted by feel's `react` when a jumper that leaps from water is
       stomped).

12. **Depth in layers** (order 81, ADR 0063, `tools/review/o81/`). Every level is six layers deep, each at its own speed, and more where a
   layer splits: the far, middle and near layers (0.12, 0.2, 0.4), a **mid-ground** (0.6: a row of the place's own buildings, trees,
   ships or towers on a bank of land behind the street, hazed, `alive/midground.ts`), the street (1), and a **near band** (1.5: dark
   plain shapes along the foot of the view, `alive/band.ts`). For anyone drawing a level:
   - **Name its band and its mid-ground as data** in its `art` (`band: { kinds, seed }`, `midground: { kinds, seed }`), kinds that fit
     the place: rocks and kelp at a quay, railings in the city, boughs in the woods, reeds at a lake. The band is a silhouette (the
     level's air toward near-black) and sparse (half of any view at most, 30 art pixels high at most); it sinks under anything he must
     read, so place nothing to rely on it showing. The mid-ground is quiet (the palette test holds its colours), its windows lit after
     dusk.
   - **Each layer moves up and down by its own share** as the view rises over the street (`(1 - f) * rise`, eased toward 32 pixels):
     draw a far layer to stand on the street's line with some foot under it; the skirt copies its foot down where it moves, and the frame
     walk finds any gap at a level's highest and lowest camera.
   - **What is far away stands still while the camera does** (order 138, [ADR 0117](../../../docs/adr/0117-what-is-far-away-stands-still.md)).
     Upright the far layers are placed round him, by the height he *stands* at: `standsAt(v)` and `farDown` in `render/farpass.ts`. **Never
     draw anything far away by `him.y`**: it hops at each jump, and a still picture does not show it. `render/still.test.ts` holds it for
     every level. A layer that rises by a sum of the level's own says what it hangs on (`Art.hangs`), so its canvas glides with it.
   - **What the view's height decides comes and goes**, and is not there from one frame to the next (`comes` in `alive/comes.ts`: the moon
     that rises over a ridge, one cloud more for a taller sky). A thing far off that stands on the street's own steps (Ekeberg's lamps and
     birches, Gamle Oslo's trees) slides three pixels a frame to its next step (`footAt`). In a picture of one step it is there or not.
   - **After any change to a layer or the camera, run `tools/motion.ts`** before and after (the playbook, "Measure what moves").
   - **Upright the sky is never empty**: three bands of small clouds and a far ridge under the far row (`skyBand`), on top of orders 45
     and 58's sky; since order 96 high thin cloud, low cloud along the ridge's foot, the moon's halo, gulls and a cover's shape (ADR 0078).
13. **The air that moves** (order 86, ADR 0068, `tools/review/o86/`). Every level's air moves on its own at four depths: far (0.3: mist,
   smoke, a flock), in the mid-ground (its chimneys and funnels smoking, birds wheeling), just behind the lane (0.85: motes) and a few in
   front of it (1.5, on the band's canvas). For anyone drawing a level:
   - **Name its air as data** in its `art` (`air: { far, mid, back, near, seed, wind }`, `alive/air.ts`), from its place, hour and mood
     (`docs/games/COLOUR.md`); sparse and slow: a few things a depth, the near ones fewest.
   - **Nothing that moves on its own lies over what he reads**: the near motes keep off the stretch from a tile behind him to six ahead,
     three tiles over his head to two under his feet, every enemy with its tell, everything thrown, every pickup, the rune and a boss
     (the frame walk holds it). A new thing he must read goes into `keepOff` and the walk's `airFaults`.
   - **Never a role's colour** (held by `air.test.ts`), and with reduced motion what drifts stands still and nothing flies or falls.
   - **Upright the band stands on a near bank** at 82 % of the view's height, still under the room it keeps; on its side as before.
   - **A far view takes its own light** where it would stand near a neighbour's (`farLight`): a light that keeps the far colours off
     every role under every tint.

### How things move by less than a pixel

Order 88 (G37, ADR 0070). One rule: **a canvas glides, what is on it stands on whole art pixels.**

- **The camera** is a point in art pixels with a fraction (`camXf`, `camYf`). Each layer is drawn for its whole part (`aim` in the
  kit's `camera.ts` floors it to `camX`, `camY`; a far layer's own origin `layerOrigin` is floored the same way in `layerX`), so
  everything on a layer's canvas (the ground, the backdrop, him, the enemies, what carries him, the mid-ground's pieces, the far
  hills) is at whole art pixels, and nothing on one canvas ever drifts against another thing on it.
- **Every depth's canvas** (the far layers, the mid-ground, the street, the band in front) is then moved by what is left of its own
  origin, across and down, rounded to whole device pixels (`nudge` in the kit's `stage.ts`, called for every depth by `beginLayers`).
  Down, that is the street's own rest for every canvas while the view is still, and each layer's own while it goes up or down (order 138,
  `render/glide.ts`, put in place of the kit's by the feel file): moved by the street's, a hill that goes a tenth as far shivered a pixel.
  So a pan, a far layer's parallax and the camera's shake glide by device pixels, never by art pixels.
- **The sky's canvas** does not scroll (`nudge(px, 0)` across: the sky is not in the world); what drifts in it (clouds, the sun's
  place, stars) moves on its own clock a whole art pixel at a time.
- **Why both:** art pixels on a canvas keep the art's grid (no pixel smeared between two, no shimmer in a texture); the device
  pixels between canvases keep motion smooth at the scale a phone shows (`k` 5 upright on an iPhone: an art pixel is five device
  pixels, and a pan that stepped by art pixels would step by five). The two are not two behaviours but the two halves of one.
- **What a phone shows:** the world glides with the camera by a third of a CSS pixel on an iPhone (one device pixel). A thing that
  moves through the world (him, an enemy, a raft) moves through it a whole art pixel at a time, so while the camera follows him at a
  steady run he stands still on the screen to within half an art pixel (up to two or three device pixels on an iPhone), rocking
  between the two pixels he is between as the camera glides on; a slow cloud steps five device pixels at a time. Neither is a fault
  of the rule, but only a person on a phone can say whether either is seen (the aspect map's V2.7-2): if his rocking is, the cure is
  to draw him on a canvas of his own moved by his own fraction, as the layers are.

**How a frame is drawn, and what it may skip** (order 122, ADR 0101; `before.md` and `after.md` in `tools/review/o122/` time each
drawer). `render` in `main.ts` draws, in order: the sky and the clears (`beginLayers`), the tall sky upright, the three far layers
(`farPass`, each with its skirt), the mid-ground's two and the near band (feel's file), the street's backdrop, the lane, the things,
after dusk, the level's own night, sparks and answers, the words, the overlay and him, the bar. Each layer but the band is a pass: drawn,
then hazed toward the level's air, tinted for the hour and its windows lit. What saves work, with nothing in the picture changed:
- **A clear canvas is drawn straight onto** (`pass` in `render/light.ts`, `clean` in `main.ts`'s `pass`): the far layers, the
  mid-ground and the street's backdrop. Nothing may draw on those canvases before their pass in a frame; the street's later passes,
  over what is there, are the kit's (its scratch canvas and a copy).
- **The night cuts only the lights on the screen** (`onScreen` in `render/night.ts`): a level's `lights` may give all it has.
- **No canvas is cached between frames** by this: nothing to invalidate. What is kept is order 36's (stone, `kept` pieces, a level's
  stamps, made again when the view's size changes) and the ladder's at rung 2 and under (ADR 0072).
- **Reduced motion** moves every layer as the street (`layerOrigin` with the factor 1), so nothing glides against anything.

## The ground under him

Order 26 (ADR 0049). Everything he stands on and walks past (ground, walls, platforms' bodies, crates, stairs, the props at
arm's length) is drawn from one textured set, `src/alive/ground.ts`. For anyone adding a surface or a level:

1. **Name a material, do not draw a tile.** A level's surface is a `Grain` in the level's file: its name, its `kind`
   (blocks for stone in courses, brick, setts and slabs; planks; earth under a top band of grass, sand, paving, gravel,
   moss, setts, snow or reed; rock in facets; snow in layers; ice; steel; concrete; a crate; a girder), its ramp of three
   to five tones of one hue, darkest first (the joint, the shade, the face, the light, a highlight), and what the kind
   takes (a course's height and a block's width, a kerb's rows for its top, a top band's ramp, accents: moss, salt, a
   tuft, a flower, rivets, a sparkle, a pebble's lit top). Take the tones from what the level already paints for that
   surface; mix between them rather than toward white or black. Since order 88 (ADR 0070) the set hue-shifts every ramp as
   it draws it (`toned`): give the tones as lightnesses of the surface's colour, and the set turns each step into shade cooler
   and each toward the light warmer (`alive/ramp.ts`), as far as the roles' colours let it.
2. **Draw its tiles with `tile(grain, c, r, x, y, map, sky)`** from the level's `art.tile`. The edges come from the map
   (`edgesAt`: the sky over its top, open ends, a different thing below, an overhang, a step beside its top, snow, the
   water's line beside it); a level whose idea of "open" differs passes its own (`edgesAt(map, c, r, sky) & ~EDGE.WET`, or
   bits of `EDGE`). Depth (0 to 3) darkens nothing by itself: a level that darkens deeper down makes a grain a step.
   What a tile has that is not its material (a yellow line along a platform, warning stripes on a beam, rebar, a cross
   cut in a gravestone) is drawn over the piece as before.
3. **The shared letters** (`#` with the level's `ground(c)` and its `kind`, the bed under water, `Q`, `M`, `W`, `X`, `P`,
   `K`, `B`) need nothing: the set draws them. One-way ledges keep the kit's drawing and paint; the set textures their
   body under the paint.
4. **The paint sits on top exactly as now** (ADR 0044): nothing in a material is the paint's yellow, and nothing in it looks
   standable where it is not.
5. **The band.** Every material: three to five tones, of one colour (72 degrees at most between the hues of its coloured tones
   since order 88: two hue-shifted steps each way; 40 until then), its darkest to its lightest at most 40 (CIEDE2000) and below
   the figures' own contrast (38.7); and no new tone of a level's ground nearer any role than that level's ground was before
   order 26 (`render/palette.test.ts`). The shift is held back by that rule as it is worked out (`kept`): a grey's shade goes
   toward a blue-green, not a blue (his helmet), and an earth's light toward copper only as far as a coin allows. Where a tone
   fails, use one the level already paints.
6. **Every solid tile is the set's**, or named with its reason in `alive/ground.test.ts` (a thing, not ground: a boat, a
   rail, a lantern; a house drawn by the back art; what is drawn from the play's state).
7. **Cheap.** A piece is painted once and copied: a tile is one copy. A prop of its own size (a sign board, a door) is a
   piece of its own, kept by its size. Never draw a texture per frame in rectangles.
8. **Crafted, not filled** (order 88, ADR 0070). A block is bevelled: its top and left edge lit, its bottom and right in shade,
   a pit now and then (shaded on its upper left, lit on its lower right); earth has strata that wave a pixel and meet at the
   seams, clods of shade the deeper it lies (lightest under its top; a tile of earth knows how deep it lies, 0 to 3), and a stone
   in about one tile in six at one of three heights (part of a piece's key, so never in rows); a tree's crown is clumps
   (`alive/crown.ts`), each lit on its upper left, a darker core, a few lit leaves, a ragged edge, never a disc; water is
   lighter where it meets the air and deeper below, with ripples lit along their tops (`alive/water.ts`).

`tools/glance/groundsheet.ts` draws every level's every surface outside the page (by day or under its own sky) and
`groundsheet.py` lays them out before and after at any scale; `tools/glance/ground.ts` measures each level's ground against
the roles and the figures.

## Props at arm's length

Order 28 (ADR 0051). What stands in the lane and is not ground, an enemy or a pickup (lamp posts, railings, walls of planks,
doors, posts, ladders, boats, carriers' bodies) is drawn from the props kit, `src/alive/props.ts`, as the ground is drawn from
the textured set. For anyone adding a prop to a level:

1. **Ask the three questions first.** What does he do with it: if he stands on it, its top is where the physics has it and the
   page paints it yellow (draw nothing that competes: no lit top of your own); if he uses it, it is a door, a bench or a sign and
   the page marks its corners in cyan; if it hurts, it is a hazard or an enemy and is outlined in red. A prop that is none of
   these must not look like one: no flat lit top over a shadow line (a railing's rail is a line with a glint, not a ledge),
   nothing in a coin's amber or a rune's gold, nothing shaped like a door that is not one. Does it fit its level: it is of its
   place, as Oslo has it (the old town's cast iron, the square's lamp, the harbour's steel, the park's wrought iron, tarred
   timber on the fjord). Should the glamour touch it: no. Props are Oslo; neon is the invaders' (ADR 0050).
2. **Take it from the kit where the kit has it**: `lamp(kind, x, ground, tall, lit)` (`old`, `square`, `harbour`, `park`; the
   glass is registered as a lamp's light, so it comes on after dark), `railing(kind, x0, x1, top, h, span, stuff)` (`tube`,
   `bars`, `rope`), `plankWall(x, top, w, color, line, ground)`, `panelDoor(door, color, panel)`, `post(stuff, x, top, bottom, w)`,
   `ladder`, `leg`, `rowboat` (since order 40 a post of iron has a cap, a collar and a plinth, one of wood a bolt, a knot and a wet foot;
   the sauna rafts float on a row of tarred drums and their stove pipes have a rain cap). Its material is a `Stuff` (three to five tones of one hue, darkest first): `WOOD`, `POST`, `TAR`,
   `CAST`, `STEEL`, `CONCRETE`, `ROPE`, `painted(color, line)`, or one of the level's own made the same way from the colours the
   level already paints.
3. **Otherwise draw it with `prop(kind, stuffs, key, w, h, x, y, paint)`** in the level's file: `paint` gets a grid and sets its
   pixels (`dot`, `box`, `tone(stuff, i)`) once; the piece is kept by its kind and key and copied every frame. Name every
   material it is drawn in (`stuffs`), so the test can hold them.
4. **Its tones**: no tone lighter than the paint for painted wood (a lighter one comes near his skin and the coins), none lighter
   than the lamp's hat for iron (a lighter grey comes near his helmet); a highlight is a pixel, not a band. `alive/props.test.ts`
   holds every level's props no nearer any role than its flat props were, or than 10, whichever is less, and none within 8 of the
   glamour's family, and every material in order 26's band. Add the level's old prop colours to its `OLD` and what it must draw
   to `EXPECTED` there.
5. **Cheap.** One copy a prop a frame; a long railing is a span copied along. Never texture a prop per frame in rectangles.
6. **Langkaia is in the first script**: it reaches the kit through `TEXTURED.prop` and `TEXTURED.walls` (`render/tiles.ts`), and
   draws each prop plainly (flat rectangles where it stands) if `feel`'s file never comes (order 30, ADR 0053: `TEXTURED.prop?.(…) ||
   R(…)`); any level fetched later imports the kit directly, and `feel`'s file with it.

What the invaders throw is theirs and is not a prop: each shot trails three pixels of its level's first neon behind it, fading
(`trails` in `render/feel.ts`): none once the shield has spent it, none inside the rune's ring, none with reduced motion. The
line map is drawn the same way: each station's skyline a piece of its own (`levels/kartArt.ts`), its piers, decks and station
marks textured. Before and after of anything redrawn: two builds served side by side, the same addresses taken at 1280 x 850
(four screen pixels an art pixel), and `tools/glance/diffcrop.py` crops both to what changed.

Order 31 took a second look (`tools/review/o31/before.md`) and drew three more things so: the blue tram at Ekeberg and Vålerenga
(`tramSide`: one piece copied where it was drawn a column at a time, held by a clip to what shows of it at a stop or a slot, its
windows glass by day and lit after dark, each pane registered as a window's light), Vigelandsparken's main gate (granite pillars
in courses under a moulded cap, wrought-iron lanterns on them) and Korketrekkeren's lit trail (tarred wooden poles with an arm and
an iron hood over the lamp, as Oslo lights its ski trails and sledge runs). Order 32 drew the two it named next: Akerselva's logs (round,
lit along the top and shaded to the wet underside, bark in fissures with a knot, each end sawn with a ring; three variants) and
Holmenkollen's chairlift chairs (grip, hanger, a back of slats, the seat, a footrest), their boxes and tops where they were; since order 33 the back's slats are the frame's painted steel (in red they were a field 6.1 from the warning red).

Order 51 looked once across everything drawn for what had become the plainest beside its neighbours (`tools/review/o51/before.md`) and
redrew the worst as pieces of the props kit: Gamlebyen's market hall and its stall, Vigeland's fountain's six giants, Ekeberg's sculptures
and Ekebergrestauranten, Akershus castle's buildings, its stair tower and the hoist over the moat, Gamlebyen's two longships at the quay,
Østensjøvannet's nest rocks; and two figures by their own frames, Nordmarka's moose and the snow plough parked. For a figure in bronze or
stone, an animal's body or a boulder, the kit has **`silhouette`** (a grid of letters to draw an outline into: `oval`, `limb`, `rect`, and
`mark` for a crease or a highlight on what is drawn) and **`sculpt`** (the letters in a material's ramp, each pixel lit from the top left by
its own outline: a pixel whose top or left neighbour is outside the shape in the lit tone, one whose right or bottom neighbour is outside it
in the shade, the face between), so the light falls the same way on every such thing. A warm wood, a lit bronze or the copper's own green
comes near a coin's copper or the paint's teal as a prop: weather it toward grey (the props test says which and by how much). A prop that
stands where an enemy or a carrier is drawn on top of it (a ledge's slab over a sculpture, the paint along a carrier's back) is drawn for
what lies over it: the moose's head is forward of the paint, the sculptures' tops are under their slabs.

Order 52 redrew what order 51 left (`tools/review/o52/after.md`), each a piece kept and copied while on the screen: Slottet's palace (the
building it is, its ledges where they were; the square in front gravel, from the textured set, with two lamp posts of the props kit), its
eight town houses and the hotel on the corner (no two neighbours alike), Holmenkollen's tower, start hut, inrun and a judges' box,
Rådhuset's bells (bronze, sized by their notes), Stortinget's trains (a livery of the game's own, a destination board), and by their own
frames the riveter's bolt, the slinger's stone, the squirrel's cone and the brown cheese. Two ways that are now the kit's practice:
- **A thing that was scenery drawn flat becomes a prop with its old colours.** The props test holds a level's props no nearer any role than
  its flat props were, or than 10; a building that was drawn in rectangles, not as a prop, had no flat props to stand against, so its old
  colours go into the test's table (`OLD` in `alive/props.test.ts`) when it is redrawn as one: the palace's cream is 5 from a coin's glint
  and always was, Holmenkollen's darkest steel 8.7 from his helmet, Stortinget's lit windows the kit's lamp, 7.7 from the paint.
- **A piece held to what shows of it.** Where a thing is hidden column by column (a train behind a platform's edge, in its tunnel, down in
  its slot), the piece is copied once under a clip of the rectangles that show (`train` in `levels/stortinget.ts`, as Ekeberg's tram is at
  its stop), where it was drawn a column at a time. The tests' recorders ignore a clip and see the whole piece; nothing they hold depends on
  it.
- **Lights only while on the screen.** A building's panes are registered as lights only while it is on the screen: after dusk a light is a
  rectangle wherever it was registered. The lights census draws every scene view by view, so it finds them where they are seen. A glazed
  room or a band of panes lights some of its panes, not the band: a lit row reads as the paint.

Order 53 took the level set pieces order 52's table still marked 2 because they were rectangles beside neighbours drawn per pixel
(`tools/review/o53/after.md`): Slottet's Stortinget, theatre and University; Akerselva's T-bane glass, workshop, chimneys, dam, silo and
mill house, Hjula veveri, Runesmia, bridges, flume, Aamodt bru and Vaterland's houses; Bygdøy's halls and boathouses; Rådhuset's ferry
terminal; Ekeberg's trestle and stone gate; Korketrekkeren's gap and Midtstuen's shelter; Vigelandsparken's rose beds and hedge. For it the
props kit has **building parts** (`src/alive/building.ts`), for any building a level puts behind the lane and for the levels if they are
rebuilt, each painting into a piece the level keeps and copies with `prop`, in world coordinates through a `pen`:
- **Walls**: `plaster` (a face with a little render, lit down its left), `brickwork` (courses with staggered head joints, a brick here and
  there a tone off), `ashlar` (cut stone in courses, each block lit along its top and left, wet toward its foot if asked), `concrete` (the
  lifts of its formwork, tie holes, the weather's stains running down).
- **Openings**: `sash` (a window framed and lit from the top left, the glass dark under its head and down its right reveal, a glint; a
  mullion and a transom, a round head, or an iron frame of small panes; a sill and its shadow), `hood` and `gable` over a window,
  `voussoirs` (a round arch's ring, lit on its left half).
- **Orders and edges**: `cornice` (dentils, brackets or plain), `shaft`, `capital` (Tuscan, Ionic, Corinthian) and `columnBase` for a column
  shaded as round, `pediment` (with a round window if the building has one), `balustrade`.
- **Pieces of their own**: `chimneyStack` (a mill chimney tapering, banded in iron, its crown black with soot, kept by its size) and
  `statue` (a plain bronze figure on a granite plinth, nobody's likeness, no name on it).
Three ways that are now the kit's practice:
- **Scenery that is the ground's own material** (Korketrekkeren's gully of snow) is painted once as a piece with `custom` and copied, not
  through the props kit: the props test's bounds are for things, and the slope's snow is as near the calm outline's pale as it always was.
- **A large wall that never changes is a piece of its own, not part of a kept strip** (Bygdøy's halls, `wallPiece`): outside a browser
  `keptStrips` draws its whole drawing once for each strip, so the tests paid for the walls' finer texture seven times over (the suite took
  about 15 s longer); as a piece they are drawn once a view, and the ships stay in their strips, drawn over them. Where there is no page a
  prop's runs are drawn joined down its rows into rectangles (`rectsOf` in `alive/ground.ts`): the same pixels in fewer calls.
- **A roof is drawn from its ridge down, widest at its eaves**: Vaterland's houses and Bjølsen's mill house had theirs upside down since the
  level was built (as Akershus castle's had until order 51).

Order 67 marked everything again by order 51's method (`tools/review/o67/before.md`) and redrew what had become the plainest beside its
neighbours (`tools/review/o67/after.md`): Bygdøy's Oseberg ship, Fram and Gjøa, the loft and the storehouses, the ferry, the kiosk at
Rådhusbrygga, the balsa raft and the reed boat; Gamlebyen's St. Clement's ruin; Frognerseteren; Ekeberg's wooden houses at the start; the
Wheel of Life; Østensjøvannet's hides. For Oslo's old timber the props kit has:
- **`logWall(g, stuff, x, y, w, h, log, ends, seed)`**: round logs laid one on another (laft), each `log` pixels deep, lit along its top and
  shaded toward its underside, the chinking dark between, a check or a knot now and then, the logs' ends standing out `ends` pixels at the
  corners, round and lit at their top left. Bygdøy's storehouses and loft, Frognerseteren and its shed are drawn with it.
- **`shingles(g, stuff, left, right, eaves, rows, slope, under)`**: a roof of round-ended shingles from its eaves up, courses three rows
  deep set half a shingle over, each row in by `slope` a side, the left verge lit and the right in shade.
- **`woodenHouse(g, w, h, boards, n, materials, roof)`** in `alive/building.ts`: an old wooden house in painted boards with its corner
  boards, frieze, two windows of six panes, a gable of tiles with white barge boards, a brick chimney and a footing of stone (Vaterland's
  of order 53, moved there verbatim; Ekeberg's houses at the hill's foot drawn with it).
Two things learnt: round discs along a rail read at a phone's size as coins (the ship lost its shields, the raft's sun stays square), and
a texture is drawn inside its outline (the ruin's joints had stood in the sky over its broken top since the level was built).

Order 68 took the next 2s order 67 named (`tools/review/o68/before.md`, `after.md`), each a piece of the props kit kept and copied: Rådhuset
as one place (its island ferry, its towers' 104 windows, the granite relief over the passage, the painted wooden frieze along the middle
building, the passage itself), Vigelandsparken's Monolith, Holmenkollen's lift shaft and cage, station shelter and snow cave, Akershus's
copper spire and well, Ekeberg's quarry faces, the rocking decks at Bygdøy; and the fortress guard's coat in his own frames. Ways it used:
- **A column of many figures** (the Monolith): each body laid into a map of which body every pixel belongs to, back to front, and each
  pixel lit where the pixel above or to its left is not its own body and in shade where the one below or to its right is not, the mass
  behind in shade; `sculpt` lights a shape by its outline alone, which inside a solid column draws nothing.
- **Figures in a relief**: the figures sculpted on a sunk ground, each throwing its shadow on the ground at its lower right (`sculptOver`
  in `levels/radhuset.ts`), in a moulded frame lit at its top left; a painted frieze is the same in several painted materials, laid back to
  front, each its own ramp.
- **A thing that moves a segment at a time** (a rocking deck): a small piece for each kind of segment (its planks, a post, a butt), copied
  where the deck has each segment this step: its box and its rocking are the deck's, and it is copies where it was rectangles.
- **A lamp's glass stays the lamps' yellow, drawn over a piece**, not in it: as a prop's colour it comes near the paint (the props test).

Order 69 walked the whole game again as a phone shows it (`tools/review/o69/walk.md`) and settled two of order 68's doubts by looking:
- **Glass by day takes a little of the sky**: a window of one dark tone in a dark frame reads at a phone's size as a hole in the wall.
  Rådhuset's tower windows have a pane pale with the sky, a glint at the glass's top left and a streak; the pale tone stays in the glass's
  band (darkest to lightest under the figures'), and after dark the lights are drawn over the glass as before.
- **Rock is beds and joints, not courses**: beds of one depth with a joint in each read as a wall of blocks. Ekeberg's quarry has beds of
  uneven depth that wander and pinch out, a few joints aslant through several beds, a shade a bed with the rock's grain in it, a slipped
  block and rubble at each face's foot.

## Large things that cost little

Orders 125, 143 and 145 (ADRs 0103, 0125 and 0126), gathered. What a level's author does so that a large thing costs little:

1. **Make it a piece,** never bare `R` in every frame: `prop` or `custom` for what stands in one place, `farPiece` on a far layer, `stamp` for a shape
   that comes again. It is painted once and copied. Ask for it by its name each time it is drawn, and keep no large one in a constant.
2. **It is made as it comes into view.** A piece wider than 32 columns is made in strips, so a palace costs a little in many frames and not a quarter
   of a second in one. A painter given to `prop` only puts dots down (it never reads them) and puts the same ones down each time it is run; a function
   given to `custom` answers the same for a pixel whatever was asked before; a loop over a whole wall runs from `g.from` to `g.to`; what depends on the
   column or the row alone is worked out outside the loop. What is known beforehand to be wanted is made ahead, one a frame (`soon`, `Worn.ahead`).
3. **Draw nothing that is off the screen.** Nobody asks for you in a loop of your own: `seen(x0, x1)` round each thing in it. Slottet drew 136 children
   in every frame, and 8 ms of it were for nobody.
4. **What moves in it is small, or comes a strip at a time.** Order 143's fair stands still as one piece, and only the wheel's cars and the lamps are
   drawn over it (`atRest`). What shines goes round its layer's haze (`shines`), not through a pass of its own.
5. **Fold nothing over the whole view** but with `lay`, `across` and `over` (`alive/falling.ts`): they and the passes go no further than
   something is drawn (`alive/drawnon.ts`). A path, a stroke or a line of text on a layer counts as all of it: keep them off the far ones.
6. **Keep it on a `Shelf`** (`alive/shelf.ts`) if you keep canvases of your own, and it is let go when he is two levels on. All of point 1's are on one.

What a level costs: `bun tools/first.ts <dist> --levels=<id> --runs --laps` (each frame, by drawer, and what was made in it), and `--evening` for what a page
holds after all of them. `game/making.test.ts` holds what a frame may make along every route.

## Light that falls: how a level names its light

Order 124 (ADR 0102). A place's sun, moon, lamps and windows lie on what stands in them. The engine is `alive/falling.ts` (in feel's file);
a level says what its light does in a `Fall` for each hour it is seen in, `falls: { day: … }` in its own file (Langkaia, in the first
script and seen in four hours, in `alive/falls.ts`). A level without one is drawn as if none of this existed. Off everywhere: `?debug&nolight`.

To light a level, in this order:

1. **Say it in one sentence** over its `FALLS`: where the light comes from, what it does here that it does nowhere else. If that sentence
   fits another place too, it is not done.
2. **`edges`**: how the pieces of each layer take it. `side` 1 (from the right) or -1; `lit`, the line on that side and, with `top`, on what
   faces up; `soft`, a band inside it; `shade`, bands on the far side, widest first; `under`, a line under cornices and sills (a high sun).
   It is painted once into every kept piece (`prop`, `kept`, `keptStrips`, `stamp`) and costs nothing after. What a level draws each frame with bare `R` takes
   no edge: make it a piece.
3. **`air(l)`**: behind the street. `sun` (never lower than the ridge behind him), `wash` (the light in the air on its side), `stand` (shafts; he is lit in
   them; they begin at what lets them in and are seen against what is darker, never in the open sky: give it the boxes of the crowns or walls they
   fall on, or lay them there with `within`), `road` (light on far water, from the shore toward him), `motes`, `over` (a farther layer down in value,
   so the nearer stands out).
   `bank` (the land behind a terrace going down into shade). A level that lifts its own far view as he climbs asks `farAt` for the row.
4. **`wall(l, g)`**: on the street's backdrop. `cast` takes the backdrop's shapes here; `glow` round a window, a dark hall as a `sheet`, `ripples` on hulls and piers.
5. **`ground(l, g)`**: on the tiles, before anything he plays with. `tops(l.map)` is the ground in view; `foot` the ground's face going down in shade;
   `cover` a strip along every top; `thrown(g)` lays the cast shade; `pane` a window laid out on the ground; `pools` under lamps; `onlyWater` for what belongs in water.
6. **`him`** (`colour`, `shade`, `side`, `at(l, x, y)`: how much light there is where he stands, below 0 how deep a shade) and, on wet ground, `wet`.
7. **`most`**: every colour laid in each part, with the most of it. `alive/falling.test.ts` draws the level along its route and names any it finds and `most` does
   not; `render/palette.test.ts` then holds every colour of the place under each of them 10 or more off every role. A light that lies on one thing alone
   says so (`on`, or `not`), and must then really do so.
   What a level puts down for its light while it draws (Ekeberg's `TRAMS_AT`) the test must put down too, or it never sees it.

Every piece of light is a `sheet`: a small picture made once from a function that gives each pixel a step, 0 for none; the steps are one
colour at a few strengths (`stepsOf`). Make edges uneven with `wave`, never with noise a pixel wide. On a canvas the size of the view use only `lay`, `across` and `over`
(the cost of the others is in the ADR). Look at it upright first, and switch it off and on: what you do not miss when it is off, take out.

## Light in the dark

Order 126 (ADR 0104). In a dark place the steps above stand, and four things more.

- **The dark is made of what stands there.** Nordmarka's is three ranks of spruces, Gamle Oslo's lane has gables (`drawDarkWood`, `Woods` in
  `alive/dark.ts`: `from` is where it begins, `shape: "roofs"` makes gables of it). It is never one cover over the view.
- **A lamp is a cone and a pool** (`alive/lamplight.ts`). `under` makes the cone and `hang` lays it; `flakes` puts snow or dust in it; `pool` and
  `poolOn` lay the pool, `onto` cuts anything to the ground's tops so it never lies over a hole. `washed` is a wall with lamps along it, `moonlit`
  the ground under a moon, `mistBank` and `mistBy` mist that is warm by a flame.
- **An ending goes by the play's steps** (`morning`, `dawnOf`, `morningOf` in Nordmarka, Gamlebyen and Østensjøvannet): one number from 0 to 1 over
  two seconds or more, 1 at once with reduced motion, and everything that changes reads it.
- **What is read by its colour is lit at every rung**: `ownLight` (`alive/things.ts`), or `KEY` with a colour, never the kit's `soft` or `pool`.

## The days the map keeps

Order 127 (ADR 0105). The line map knows what day it is in Oslo, and no level does.

| Day | When, in Oslo | On the map |
|---|---|---|
| Winter | 1 December to the end of February | Snow on the viaduct's far edge, the pier heads, every roof and tree, the mound, the longship, the boards' tops and the far ridge; icicles; thin ice round the piers; the fjord darker |
| Jul | 1 December to 13 January | The great spruce with its white lights, stars and candlesticks in windows, the oat sheaf and two bullfinches; 23 to 26 December the bowl by Jernhaugen's door |
| New Year's night | 31 December 18:00 to 02:00 | Rockets behind the ridge and in the fjord; from midnight ten minutes of the whole ridge |
| 17 May | the day | A flag at each open station, small ones along the viaduct between the lamps, birch by the doors, the ship dressed |
| Midsummer's eve | 23 June 19:00 to 01:00 | Bonfires on the far shore, each with smoke and a road of light |

- **What day it is**: `dayOf(now)` in `alive/calendar.ts`, and nowhere else. **What it looks like**: `levels/kartDays.ts`, called from
  `kartArt.ts` where each thing belongs. `KEPT` there has a switch for each day.
- **To look at one**: `?debug&date=2026-12-24T20:00#kart` (Oslo's time; a date alone is noon). With `&steps=60` it stands still.
- **A day comes and goes over three seconds** while someone looks (`year`), and is there whole when the map opens.
- **Nothing of it lies over what he reads.** `CLEAR` is the box round a rune's stone; snow on a board is a line along its top.
- **Snow by night** is laid again over the hour's tint (`gleam`), and a station's warm light falls on the snow and nothing else (`warmWinter`).
- **The rockets** (`alive/rockets.ts`) are a pure function of the seconds from midnight. Half a second to open, three openings in a second
  at the most, 36 pixels at the widest: `rockets.test.ts` holds it over the whole night.
- **A test that draws the map** takes its days from `MAP_DAYS` (`render/fields.ts`), never from the day it is run.

## Loki, seen from afar

Order 128 (ADR 0106). The first time anyone enters Langkaia it is the quay of any day, until Loki comes up behind the MUNCH tower and turns it to
neon. Five seconds, drawing and sound only, once in a browser (`viking.quay`).

- **What is still itself** is asked in one place: `ring.calm(x, y)` (`alive/ring.ts`). The billboard, the poster, the saunas' neon and the birds ask it.
- **The clock** is `alive/quay.ts`: it starts at his first step or after a second and a half, and everything is worked out from the show's age in
  steps (`AT`), so any step of it can be drawn alone.
- **The drawing** is `show/quay.ts` and `show/loki.ts`, a file of its own (`show` in `vite.config.ts`), asked for after the first picture. Later than
  `PATIENCE`, and the glamour is simply on.
- **He stands on the near layer** (0.4), so he is across the water and follows a runner. `towerTop()` lets him down in a cradle where the view leaves the
  tower's top behind (a phone on its side).
- **He is never fooled**: `show/quay.test.ts` plays the level flat out, with the pole's dash and the file as late as it may be, and nothing still
  itself comes within 235 px of him.
- **To look at it**: `?debug&glamour&level=langkaia`; with `&steps=170` it stands still, with `&reduced` as reduced motion has it.

## He has dressed the city up

Order 129 (ADR 0107). Loki's own things stand on Oslo's, and each flag takes them off the stretch behind it. Drawing and sound only.

- **The clock** is `alive/dressed.ts`: `since(flag, x, y)` says how long ago a thing at (x, y) was freed, from the step the flag went up. Less than nought, it is his; `PLAIN`,
  it has long been itself. Nothing is kept, so a lost life and a kept run need nothing of their own.
- **The kit** is `alive/wardrobe.ts`: the boa on a lamp, the boots on two mooring posts, a bollard in his hair, his tights on a flagstaff, the lighthouse, and what they are made
  of (`hairOn`, `shades`, `lips`, `looseWig`, `leopard`, `gull`, `splash`, `star`). It is fetched with `feel`.
- **What stood there already** (order 27) has its ordinary self in `alive/plain.ts`: a poster of the place, the town's clock or a path's sign, what stands where a flamingo stood.

**To dress up a landmark in another level:**

1. Take pictures of its flags first, on an upright phone: `?debug&told&auto&level=<id>&steps=<n>` at 360 x 800, three device pixels to one. What is empty there is where a piece can be.
2. Give the level's `art` a `dressed: (his) => [...]`, one entry a flag: its `name`, the `flag` (the first is 0), the layer (`at`), `x` and `y`, how far it reaches (`half`), how
   long it takes (`ends`), its pictures to make ahead, and `draw(x, y, age, t)`. `his` is the kit. A level's own large piece is drawn in the level's own file.
3. Put it on the near layer (`at: 0.4`) if you can. As he touches the flag it is seen at `w / 2 + 0.4 (x - flag.x - 56)`, and it stays in view longer than a thing on the lane does.
   Where the level's far layers climb with the view, `y` is a function: `() => WATER - 3 - up()`. A piece that brings what it stands on says `own: true`.
4. `draw` has three states: `age < 0`, his; from 0 to `ends`, coming off; after that, plain. At `ends` it must draw exactly what it draws at `PLAIN`.
5. One joke, and something calm after it. Never two neighbouring flags the same.
6. `alive/dressed.test.ts` holds the levels of `LEVELS`: add yours to it. A piece as wide as a building goes in `DRAWN_WIDE` too, and is then measured from what it draws. It asks whether each piece is in view at the touch and before, stays plain, fades with reduced motion, and
   wears no colour that means something else.

7. **Look at where the words come.** Since order 135 a sign's words are not over the flag: they stand in the sky under the bar upright, up to 70 CSS px of it, and at the foot on a phone on its side. A piece as tall as that
   (a flag's scarf, a balloon) goes behind them for as long as it is under the bar.
8. **He runs on.** At a run the piece is out of the picture 60 to 90 steps after the touch: the joke begins within 10 steps and is told by 50. What flies off flies the way he goes. Give a
   tall piece a `y` low down, where the ring is first (the jump's scarf), and let the rest come loose upwards.

9. **It must not flash** (ADR 0098). What shakes, swings, spins or streams past flashes with every stripe on it. `render/flash.test.ts` ("what comes off at a flag") measures each piece at three sizes and
   prints them with `FLASH_TABLE=1`; the desktop's is the strict one. What helps: one sway and not a shiver; a turn no faster than three pictures in half a second; tones under a tenth in luminance from each other
   on what moves (his pink, his magenta and his plum are; his light plum, his lime and white are not). `his.soft(picture)` draws a wig's or a leopard's tones that near: give it the pictures of what has let go,
   and keep the loud ones for what stands still.

**Slottet and Holmenkollen** (order 131): their own pieces are in `levels/slottetHis.ts` and `levels/holmenkollenHis.ts`, in their levels' chunks (`vite.config.ts`, `LEVEL`). `PLACES` has a `flag` for a
standing piece that is in view from a flag further back than the rule would give it. The ordinary signs of the two are their own (`signFor` in `alive/plain.ts`).

**Loki on the balcony** (ADR 0110) is `show/balcony.ts`: `step` says how far the show has come, `paceOf` how fast it must go to be over in time, `onBalcony().draw` what is seen. `late: true` on his
entry draws him after the palace's wall has its sunlight (`lateWorn`), or he would be bleached with it. Held by `show/balcony.test.ts`.

**Akerselva and Stortinget** (order 133, ADR 0112): each has one idea of its own, in `levels/akerselvaHis.ts` and `levels/stortingetHis.ts`. **Find the idea before the pieces:** what is this place for, and what would he
use it for? Then make one sketch of the whole level in a row, before any piece is finished. What these two taught:

- **A cloth is a function of its own place** (`cloth(u, v, fold, soft)`): a tongue, a bolt, a sleeve and a skirt are the same leopard, whatever their shape. `along(...)` lays it down a path. `soft` is its look on the move.
- **What is on the move has no dark line round it** (`SOFT_RIM`): the line alone took the flying bolt, the falling cuts and the corset over the limit.
- **A thing that ends by being unmade row by row does not flash at all**: each pixel changes once. It may be as large as you like (the gown is the largest thing of his in the game).
- **Upright and on its side are two pictures**: ask `view.h > view.w` and draw it smaller (the gown) or stand it lower (the chimney, the dummy, the map).
- **Brick near the water goes pale** (`brickAt`), and **where a ledge's yellow edge goes by in front of leopard there is pink** (the gown's tier on its side, its two rows of boa upright): yellow on orange is under 25.

**Gamle Oslo: something over the whole level** (order 136, ADR 0115). `Art.overhead(his)` gives an `Overhead` (`alive/dressed.ts`): `draw(ages, t, still, top)`, with how long ago each flag let go its part; `ahead()`, a small part of what comes
next, made after the picture; `hour(here)`, whether it is the hour it hangs in. `agesOver` is its clock, and stops while a boss is awake. Upright the tall sky asks for it (`LIGHTS` in `alive/upright.ts`), on its side
`heaven` in `render/feel.ts`. How the lights are made (`levels/nabolagetHis.ts`):

- **Everything is strands.** A `Strand` has two states, `his` (a lock that curls) and `sky` (a ray that hangs straight). A pose between is a mix of the two, so a part that lets go never becomes another picture. To move a lock, change its `fall` or `crown`.
- **Light is gathered, then inked.** Strands add up in four sums (pink, lime, green, blue), get a glow (`bloom`), and only then become six tones each (`RAMPS`, `ALPHA`). Drawn as six-tone lines from the start they were noodles.
- **The face** (`face`, `lens`) is a dark violet, two holes, a grin of light. The shades are drawn after the hair. When they go, each hole drifts outward and gets a cloud's lit top.
- **A sheet is a sky at one moment**: `[state, pose, wave]`. Seven poses a flag, four waves of a sky at rest, one faded into the next. `making` makes a sheet in about thirty small parts of one to two milliseconds each. `want` says what is needed next.
- **One part of him lets go at a time.** Two flags close together, or the fifth's part held half way by the plough, are caught up with one after the other, a little faster, never as a jump.
- **What stands on the ground has `light: true`** where it only lays light on what is there already (`Worn.light`): nothing of its own on the lane. `late: true` draws it after the level's own lamps, or their light hides it.
- **Look at it without a browser**: `sheet(w, [state, pose, wave]).ink` is a picture in numbers. Sketch the whole sky before finishing a lock of it.
- **Kruttverket and the yellow house have nothing of his on, before or over them.** The last lock is short for that reason (`LOW`).

**Ekeberg: everybody screams** (`levels/ekebergHis.ts`). `somebody(his, fan, mood)` draws a spruce, a birch, an oak or a lamp with a face and hands in one of eight moods, and `moodAt(age, [...])` says which one when. To let something else scream, give it a `kind` in
`body`. It grows from flag to flag, and one of them is always late. What it taught:

- **A crowd goes on the near layer** (0.4), where it is in view for two or three seconds. On the lane a runner is past before it has fallen silent.
- **That layer rises as he climbs**: whoever stands on it needs a trunk that goes on down (`trunk`), and bushes at the foot, low. High dark bushes hid the coins in front of them.
- **He himself** is `show/railing.ts`, on a crag of his own behind the restaurant, for the deck's railing is out of the picture upright. `AT` has the steps of the show.

**Nordmarka: he is afraid of the dark** (order 137, [ADR 0116](../../../docs/adr/0116-the-darks-own-light.md); `levels/nordmarkaHis.ts`). Night-lights with his hair and his shades all through the wood; at each flag they go out, it is dark for a moment, and the
dark's own light comes up. `hisNight` draws both over the wood's dark (from `forestNight`), `ownSky` the sky behind the trees (from `FALLS`).

- **`dark: true`** (`Worn`): drawn by the level once its dark lies over the street, so it glows. **It cuts nothing out of the dark**: never add a lamp of his to the level's `lights`. **`way: true`**: one of many on the way between two flags.
- **`levels/nordmarkaHis.test.ts` is the headlamp's rule.** Every pixel, mist too, is laid against enemies and their glow, coins, ledges, edges, marks, benches, boards and the hut's window. Move something, run it, and it says what it lies on.
- **Another lamp**: `headLamp(his, r)` is his head as a globe; `lampOf(his, kind)` a table lamp, a lava lamp, a lantern, a candle, a paper lantern, a jar or a star, all with `wig` and `glasses`. The inks are `LAMP_INK`: warm white, soft violet, pale lime.
- **When**: `LATER` and `COMES` say when the dark's own light begins after each flag and how long it takes; `own(i, x, y)` how far it has come at a place; `CLEAR`, `OUT` and `UP` how clear the sky is, how many stars, how much of the shining clouds.
- **The last flag is fifty steps before the troll wakes.** `hurry` makes it all come sooner for one who runs, and holds the forest's clock (`still`) while the troll is awake.
- **Glow-worms seat themselves** (`WORMS`, `seat`) clear of the places in `KEEP_OFF`. A new coin by a tree wants a place there.
- **The sky hangs still when he jumps.** Upright the far ridge goes up with him; what is behind it does not. The kit's moon leapt a hundred pixels with each jump: `still` in the tall sky (`alive/upright.ts`) keeps it where it is.

**Bygdøy: he is the exhibition** (order 137, ADR 0112; `levels/bygdoyHis.ts`). Three museums, and all of them have him; and under each the thing the place really keeps, plain and old and better.

- **One head for all of them** (`headOn`): his face, hair, shades and mouth at any size, on cardboard, cloth, wax, foil, oils. `cast(p, ramp)` makes the same picture in one stuff: gold, chocolate. `figure(name, make)` keeps what several frames are made from; without it a gate cost 29 ms.
- **What is under it is there from the first step**, drawn from `age >= 0`, and it is uncovered, not put there. The bust is hollow: the bucket stood inside.
- **The raft's sail**: while his hangs there, `bareRaft` has the raft drawn without its own (`balsaRaft(at, "hull")`), and the piece draws the old rig under his cloth. It rides, so `alive/dressed.test.ts` has it in `RIDES`.
- **In the longship's hall his things are `late`**: the dusk up there makes grey of gold.
- **A small plate** (`label`) by the three that hang on a wall: his, with his hair on it, until the flag, and then the museum's own. The lines on it are not letters.
- **Behind the prow all is told in nine steps,** before the shield's card holds the game: after it he is out of the hall at once. The weaving hangs beside the shield while it is shown.
- **The Oseberg ship is a grave.** `levels/bygdoyHis.test.ts` lays every pixel of his, at every step, against every pixel of the ship and its stays. It found the corner of a frame over a rope.
- **On its side the picture reaches 105 px over the ground**, so the banner's face is at its foot, and the wax figure stands in the ship's boat just over the deck.

`?debug&undressed` shows the level without any of it.

**Vigelandsparken: the band behind his back** (order 139, [ADR 0118](../../../docs/adr/0118-the-dressing-may-know-the-levels-own-rule.md); `levels/vigelandsparkenHis.ts`). The park's figures play while nobody looks. He who runs sees them play at the far side and turn to stone as he comes, one late.

- **People are made of clay** (`sculpted`): say where the hips, the chest and the head are and where hands and feet go, in units with the foot at 0 and a grown one 29 high; elbows and knees find themselves. A child is `s: 0.55` to `0.78`. Each limb is lit by itself. **Two who hold one another are told
  apart by tone, not by a line**: the one behind is `deep`. Hands that come round somebody are a body of their own, last, with `limbs: true`. Look at it at eight times and then at one: if one must search for the arm, move the arm.
- **`act` is one of the band**: `bar` is what it does while nobody looks, `start` the hop as it is caught, `stone` how it stands with the thing in its hand (stiff, looking straight ahead: that is the joke), `goes` which picture it has as its things come off, `plain` who they were, `moved` the one small thing they do when he has turned his back.
- **`mood` says which.** `far` is how near he must be before it sees him, `late` how many steps later than he does. One in four is late, never two beside one another.
- **What flies hides.** The first drafts threw their hair straight up, over the very people it uncovered. It goes forward and away (`flies`), or drops in a quarter of a second, and the people stand clear by the tenth step.
- **Where they stand:** what a flag gives back mostly 50 to 260 px past it, and their plinths in the plateau's darker stone where a coin hangs before them. On a step he runs down it is a `table`, on two legs: a plinth there looked like one step more.
- **The measure is `tools/review/o139/after.md`'s:** at every stretch, upright, somebody seen whole and playing for a second, and somebody seen stopping.

**Korketrekkeren: the snowball** (order 140, [ADR 0119](../../../docs/adr/0119-the-dressing-may-come-along.md); `levels/korketrekkerenHis.ts`). Loki stands in snow at the top. At the first flag his head comes off, rolls along below the run, takes his next thing at every flag and is larger; at Midtstuen it stops, and falls apart.

- **Where it is** is `ballX(hx)`: a line through the points in `WAY` that never turns back (Fritsch and Carlson), from his `x` alone. To make it lag, hurry or wait, move a point. `SIZES` says how large from where, `HUMPS` and `STUMP` what it hops, `HX` where he is when it meets a thing.
- **What each flag's thing does is timed by the flag; what the ball does by his place.** `hisX(i, age, me)` puts the two together, so a thing is never taken before its flag, also when the test holds him still.
- **It rolls as wide as what sticks out of it** (`OUT`). As fast as its bare snow it flickered with a hot tub on it. Its angle comes from a table of the way it has gone, so a thing it takes sits where it hit it.
- **Snow is round strokes under one low sun** (`snow`, `toneAt`: five tones). White on white is told by the shaded side, the shadow under it, the furrow behind it and the snow it throws up before it.
- **Its lane** is `way.up` and `way.side`, how deep under the run. On its side there is half the room, so it is smaller there and lies deeper. `SAY=1 bun test src/levels/korketrekkerenHis.test.ts` prints what is left between it and each thing he must read.
- **Its pictures are made ahead,** 14 rows a step (`ahead` in the same file): 24 turns of 17 sizes. What is not ready when it is wanted (it has this moment taken something) is never made whole there and then: it shows what it showed last for the three to five steps it takes. Each is written in one go on a canvas of its own (`written`, `alive/pixels.ts`), and let go of when the ball has outgrown it: `stamp` in pixelkit's `frames.ts` keeps every frame for good. A new thing on it needs its pictures in the list of the piece before.
- **What the flags give back**: a coal tit on the headless shoulder; a hare that lies low as it goes by; a snowman that was somebody else's; a cabin with its lamp on; a stack of wood with a sledge against it; three lanterns of snow; at the end one on foot with a sleeper on the sledge behind; and the furrow all the way.
- **It stops at `HEAP`,** which is where it is for the sake of whoever lets go: the sledge stops by itself at 4000, and he who stands there with the phone upright sees 160 px ahead. The proved route runs on and never shows that.
- **The three sledgers** look back as he comes up behind and up as he goes over (`sledgerArt`'s poses).
- **Behind it all, a hill** (`farHill`): where the forest opens (`OPEN`) the far spruces on either side stood on nothing, and one saw it on a phone held the other way (#363). It shows between the trunks nearly all the way, so it is drawn nearly all the way: one outline a colour, for a rectangle a column cost half a millisecond a frame.
- **Where the run begins and ends the hill goes on in under the flat** (`drifted`, order 141): a drift with a blown edge, in strips made as they come into view. What darkens deep down has the flat's tones past the gap (`open` in `Under`, `alive/upright.ts`: the tones for a column with no ground at its foot). It was two lines cut with a ruler.

**An edge he can trust** (order 140). What he lands on is told by its last ten pixels, and those are looked at in the air. Four ways, each in the paint of its place, none of them the yellow of a ledge:

- **A cap as broad as what bears him** (Nabolaget's chimney: it was half as wide as the place he could land on).
- **Snow thick at the end** (the eaves, the terrace, the tower), with a dark line under it. At night the pale rim does it, not the dark one.
- **By day in snow it is the other way round**: pale on pale is told by the shade under the lip (`snowLip`) and by a hole that is dark (`HOLE_SHADE`).
- **What the level's light falls on is dimmed with the wall behind it.** Bygdøy's gunwale lay in the hall's dusk with the hall and no tone of its own could lift it. Its rim is drawn with the tiles, after the dusk (`gunwale`), and so is the snow on Nabolaget's terrace and tower (`deckSnow`).

**Østensjøvannet: Swan Lake** (order 141, [ADR 0120](../../../docs/adr/0120-the-places-own-creatures-may-take-it.md); `levels/ostensjovannetHis.ts`). A whole ballet with only him in it, from the seats to the scenery, and the birds who live there take it home. The ring wakes them; they do it.

- **A bird is letters.** `FLY` has the five on the wing, `BIRD` those that sit, swim and stand, `INK` what the letters are. `flier(kind, x, y, k, facing, beat)` draws one with its body where you say, so what it carries hangs from it; `sitting(kind, x, y)` stands it on its foot. Turned pictures come by themselves (`both`).
- **Who comes for something comes from behind him,** over the far bank on the near layer, and goes up and off with it (the curtain's left half goes back over the lake, high up). Nobody crosses the lane or comes down to it, and nothing is white with a long neck. No glint, no ring on the water, nothing that trembles.
- **Nobody comes out of thin air.** `draw`'s last argument, `soon`, is the steps the ring still needs once the flag is touched: 8 to 16. Who comes is on the way by then (`yet`: how much of the way is left; `comes`: how far off that is), over the left edge of an upright picture or the upper one of a low one. A test holds that they are outside it at the touch. The thrushes come out from behind the birch's leaves, the goose gets up in the reeds, the coot's mate has been there with her straw all along.
- **Hang what they take from the one who takes it.** The curtain is two halves, drawn aside from the middle by three birds each and then lifted off its pole; the painted cloth is eleven strips, each under its own piece of a line the flock holds (`strips`, `wave`); his skirt gets shorter in five steps as the ribbon gets longer (`wound`). One must see the bill close before the thing moves.
- **`near(flag, dx)`** gives the place on the layer that is seen `dx` pixels past the middle as he touches a flag, and rounds it. A half pixel there made the boat flicker forty times as much.
- **A stage** (`STAGE` in `levels/ostensjovannet.ts`, `Stage` in `alive/midground.ts`): stretches where nothing of the mid-ground or the layer between stands since he has been. Their numbers are world x on that thing's own row. Undressed everything stands.
- **He on the raft** (`raftAt`, `dance`, `POSES`): where he is follows from the viking's `x`, what he does from the step, in beats of what plays at the lake (`BEAT`, held to `LINE2.bpm` by a test). A figure is a `Pose`: where elbows, hands, knees and toes are. Four bars before anything comes again: a jump that is far too low, a bow to nobody, a look to see whether somebody looks.
- **What becomes of him**: two geese take the end of his skirt at the sixth flag. `PULL`, `TURNS`, `BOW` and `IN` are when he is pulled, goes round, bows and goes in.
- **The nests** (`small(who, x, y)`, `NEST`): in the curtain's birch, under the applause, on the scenery's pole, and a straw or two in the gulls' on the island (`HIS_STRAW`).
- **The grebes** (`GREBE_HEAD`, `risen`, `UNDER`, `UP`, `MEET`) shake their heads at each other from the last flag on; at the rune they go under, come up with weed in their bills and rise. They are dark against the gold, on the sun's own road.
- **It flashes as stripes do.** A flock is seven, in two beats. A cloth's painted rays are near its painted sky. The strictest place is the scenery on a desktop: 1,338 of 1,376.
- **Say where you draw** (`marked` on a `Worn`, `his.marks`). A pass hazes, tints and copies the whole view, which for a raft of fifty pixels was most of what it cost. This level's `stamp` and `R` note what they cover, and the pass is held to that box. Every piece on the layer must do it, or none is held.
- **Pale yellow is a ledge.** Cardboard, straw and lamps that were the ledges' yellow were taken for something to stand on; what is his is a warmer cream, a peach or a lilac.

**Bjørvika: the statue in the harbour** (order 142, [ADR 0121](../../../docs/adr/0121-one-flag-in-two-places.md); `levels/bjorvikaHis.ts`). The Statue of Liberty is being raised, it is him, and it has come in parts. At each flag a part on the site turns out to be something the site was missing, and the statue out before the sun loses the same part.

- **Two pictures over one another first.** `parts(his)` has every part and what it becomes, drawn with an easel in units of its own (`size()` art pixels each: 1 upright, 0.66 on its side). Draw what the site needs first, then dress it up: a boot is a lorry with its bed tipped, two lenses are two cable drums. `levels/bjorvikaHis.test.ts` holds how much each pair shares (57 to 94 %).
- **The far one** (`farPix(his, k, gone)`, `farStatue`): ten pictures, one for each number of parts gone, made ahead and copied. It is drawn on the sky's own canvas in the light's `air`, right after `sun(...)`, so hills and houses stand before it. It follows the flags and `camX * 0.004`. `BEAT` is how long after the near thing each part goes. What falls off is the difference between two stages (`offIt`).
- **His cables and the viking's.** `slung` hangs a thing of his on two thin pale cables from a bar. What he rides hangs on one thick dark one from a striped block. Never mix them.
- **What climbs with the view.** The near layer rises 0.6 of what he has climbed. `lift()` takes that back, so a thing stands on the floor it is drawn for. The hand would have hung in the sky at the first flag: `lowered()` lets it down as he comes up in the hoist, to a man who stands there already. Both it and the far one's row (`shore` in `bjorvika.ts`) go by the camera before it is rounded, or they tremble as it comes to rest. And a piece's `y()` is asked with the camera moved down as an upright screen has the far layers, its `draw` is not: what goes by the camera's height is reckoned in `y()` and kept for the drawing.
- **A piece marks what it drew.** The first way was a room said beforehand for each, big enough for a fall or a cable. It was two or three times what stood there the rest of the time, so the layer's pass covered 68 % of the view on average, and it was still too small for the tips of the crown, which were cut. Now `told` notes what each piece covers in this picture and marks that. A thing drawn past `R` and `stamp` (the gull) is noted by hand (`drew`).
- **Himself on the pallet** (`himself`, `sitter`, `SITS`, `ROUND`): where he is follows from the viking's `x`, what he does from the step, in rounds of six seconds. His arm shakes, sinks and hangs; he looks left and right; up it goes. At the ninth flag he sees who is there, puts the arm up and is hoisted off as stiff as a statue.
- **One wreath** (`garland`): round his brow, on the hook, and round the sun. Upright the sun moves a hand's breadth to the right in the last climb (`sunX`), so the wreath is free of the hut. On its side the sun is under the picture, and it hangs over the fjord.
- **The light over the site has no edge in the air** (`airFoot`, `airUnder`). The warm wash follows his feet and ends there in a straight row. The ground hides that; a pale sky nearly does; whatever dark thing stands out there does not. It cut the wreath, the far statue's foot and the mast in two colours. While the level is dressed it stays on the roof when he climbs the scaffold, and thins away under him on the last crossing. (Over the whole level it took floor edges under the lane's 25: warm air beside an edge makes the edge harder to see.)
- **The evening** (`beam`, `ferry`, `eveningLights`): four of the crew and a thermos, a ferry by where the statue stood, and the tower's windows, a row every twenty steps.
- **It flashes in its stripes.** Pleats, rods and leaves that move past a pixel turn it on and off. What helped: tones nearer each other, a fall that is quicker, no jolt when something lands. The nearest its limit is himself on a desktop, 1,350 of 1,376.

**Gamlebyen: the fair in the ruins** (order 143, [ADR 0122](../../../docs/adr/0122-what-he-lights-a-flag-puts-out.md); `levels/gamlebyenHis.ts`). Loki has built a fair on the ruins, by night. Each flag puts out one ride, it turns out to be something the old town had, and the sky over it loses a seventh of its glow.

- **The easel is everybody's** (`alive/easel.ts`): the small drawing helpers that painted Bjørvika's statue. `rides(his)` has every ride and what it becomes. `picture(name, box, draw, how)` gives each in two selves from one drawing: `e.on` is lit, and `e.n(colour, dark)` and `e.w(colour, dark)` are the hour's shade and the lamp's light. `levels/gamlebyenHis.test.ts` holds how much each pair shares: 48 % for the two wheels, which are mostly air, 57 for the hump on its side, and 62 to 98 for the rest.
- **It is drawn over the layer's night.** A near layer is tinted after it is painted, and a lamp under a tint is a grey dot. A piece with `shines` is laid on after the haze and the tint, so it has to shade what is not lit itself: `hourOf()` says which hour, and a player may have chosen another than the night.
- **A dark foot** (`How.low`, `How.deep`). The lower part of each lit ride goes into the night's colour in five steps, and so does the church, which is pale stone. What he reads in the lane is seen against the lower part. **And a seam** (`besideTheRides`): two to six pixels of dark beside each stone edge a ride goes by, on the street's own canvas. The list `SEAMS` is by hand. A wall that rises gets its seam once it has risen; before that the seam was two black posts in the air.
- **The sky is one hung sky** (`Overhead`, order 136; `fairSky`). Its glow is a sheet per number of flags raised, and over it stand the extra stars and the Milky Way, which come as it goes. `low` on an `Overhead` says that it wants the far ridge moved down for it. Nabolaget's does, this one does not.
- **He in the wheel** (`turned`): where he is follows from the step and the third flag alone. He sits at the top until it is raised, and is down by the viking three hundred steps later. At the fourth flag he runs in the treadwheel until he falls out of it. On its side the wheel goes up with him onto the wall while the bank goes down, so from half-way up it stands on longer legs (`stilts`).
- **The wheel flashes in its spokes.** Twelve of them and forty-eight boards were 2,145 of a desktop's 1,376. The treadwheel has six and a dark filled rim, and the gondolas that fall are not drawn below the town wall. The carousel had six horses, now five, and the last one walks a little slower. Nearest the limit: the wheel on a desktop, 1,366 of 1,376.
- **What stands still is one picture** (`atRest`). A gate with its lamps and its glow is fifteen copies, the house of fun with its hair thirty. They are laid together once and a frame copies that one. The sky is the same between two flags (`fairSky`'s `asOne`). It took a frame from 1.5 ms over the undressed level to 0.9 upright, painting and all. While a picture is laid together `resting` is set: then nothing is left out for being outside the view, and the glow is painted whole.
- **A large picture is written straight into its canvas** (`canvasOf`). Laid as rectangles, as a frame is (`stamp`), 43,000 px took 13 ms. **And there is one queue** (`queue`): every picture in the order one who runs from the first step will see it, a step a frame, passing over what is there already. Upright and on its side the order at the start is not the same, for on its side the castle is in view from the first step.
- **The serpent's own humps.** `serpentArt` draws nothing while the serpent sleeps on main. While the level is dressed it draws `coils(s, v, fairCoil)`: the serpent's real ones where they really will be, with the coaster's rail and lamps on top. The rail goes at the last flag and they stay. The test lays the two over one another.
- **The morning** (`morning`, `town`) is drawn by the level on its near layer from the serpent's end on, as far as the dawn has come. `small()` is an easel inside another one, for a house in a picture of a town. In the mid-ground "house" becomes `turf` from `Midground.old` on: a low log house with grass on its roof. Undressed the blocks are there.

## As close as the level allows

Order 130 (ADR 0109). On an upright phone a level that has earned it is drawn one whole step closer: `closer: {}` in its file. What the view loses is behind him (`leadOf`'s `less`), and
`?debug&wide` shows the level as it is without it. It lives in `alive/closer.ts` (which view), `alive/lead.ts` (where he stands in it) and `game/closer.test.ts` (what it must hold).

**To draw a level closer:**

1. Leave it if it has a boss, a thrower that reaches 12 tiles, or a camera of its own (`rules.lead`).
2. Put `closer: {}` in its file, its name in the list in `game/closer.test.ts`, and run that test. It walks the level's route on fourteen phone screens and says where it is not as fair as today.
3. **A fault of the promise** (something reached him within a second of coming into view), or fewer px ahead at a run: take `closer` out again. Do not move the enemy.
4. **A hidden landing**: name the edge in `down`: from `x0` to `x1` with his feet at `y`, look down by `by` art px, and by `short` where a browser's bars are up. Near the map's top it takes more
   than the test says, for the camera stands against the edge there.
5. What a far layer shows ahead of him at the start stands nearer the view's side than today, for that layer goes less than the lane does. If it matters (Loki at Langkaia), `opens` holds the view farther
   ahead until he runs.
6. Look at it, today (`&wide`) and closer, at 360 x 800 and 390 x 664: the start, each flag, the longest sign, and a turn at a full run. Behind him there are 26 px.
7. A thing that stands beside a flag must still be in view as he touches it (`alive/dressed.test.ts` asks both widths).

## Lights after dark

Order 32 (ADR 0054). After dusk (any sky but the day's) the street has the night's tint over it, and a lamp drawn in its colours
is a dark lamp. What gives light is lit; nothing else glows. For anyone adding a thing to a level:

1. **A thing that gives light in the place registers its lit part as a light**: `light(x, y, w, h, kind, colour?)` from the kit's
   `paint.ts` (a lamp's glass, a window's pane, a flame, a sign's tubes, a stage's lens), every frame, where it is drawn but never
   inside a kept piece's drawing. After dusk it is drawn in its own colour over the tint (`window` and `lamp` the kit's lamp
   yellow, `lamp` with a faint line of light under it; `soft` see-through; a colour of its own where the light has one). The props
   kit's `lamp` does it for its glass; `tramSide` for its panes.
2. **Nothing drawn after it may dim it.** A light registered while the street's backdrop is drawn (`art.back`) is drawn at the end
   of that pass; whatever a later pass draws see-through over it (a dusk, a mist) dims it. Korketrekkeren's dusk under the trees is
   drawn in `front`, so its lit trail registers its lamps there, after the dusk. What stands in front of a light may hide it, as by
   day. A level's own dark (`Art.night`: Nordmarka's) covers everything after the passes: it lets its lights
   through by `Art.lights` (a rectangle with no dark, a ring of less).
3. **A pool where it helps the player see the lane.** A lamp at the lane lays a small warm pool on the ground under it: the kit's
   `lampPool(x, ground)` on flat ground, `poolAlong(cx, half, under)` from the props kit on a slope, registered in the level's
   `front` (after the tiles, or the tiles cover it: Gamlebyen's did), and only while it is on the screen (`pool` in the props kit does it:
   a pool is a rectangle a column, and a light is drawn whether it is on the screen or not). A lamp behind the lane or high on a wall
   needs none.
4. **Nothing else glows.** A sign board, a door, a coin, a prop, the paint keep only the light their role has after dark (the
   outlines, the eye-shine, what he takes nearly as by day, the paint, the use cyan, his rim: ADR 0023, 0040, 0044). An invader's
   light after dark is its neon glow (`glows`), never a lamp's warm light, even where it is a fire (the braziers, the grills).
5. **Warm and natural**, never a neon of the glamour but where the light is the glamour's own (the encore's stage, its stop on the
   map, the invaders' neon signs, the welder's sparks; since order 49 Langkaia's billboard and the saunas' neon); and 10 or more from what he takes, where he stands and what he uses, but by
   name (the kit's lamp colour is 7.7 from the paint and is never a top edge).
6. **Reduced motion** holds a flicker still (`view.reduced`), as every flicker.
7. **Add its row** to `render/lights.test.ts` (`LIT`: the function that registers it, and what it is). The test draws every scene as
   a browser does (`render/lightcensus.ts`) and holds: each scene lights what its rows name and nothing else; no light is dimmed;
   no pool lies under the tiles; the colours. `bun tools/glance/lights.ts [--sky=…]` prints the census as a table.

The table of every light, what it lights near it and what was decided is `tools/review/o32/before.md`. Since order 33 Vålerenga's lane
behind the church has its dark again: its lanterns' glass is lit and their rings through the dark are their pools; the church's first
window has a clear hole through the dark to its pane's foot and a ring round it.

## What just happened

Order 19 (ADR 0040). Every event answers at once, where it happened, in its role's colour, with a sound, and with
a still answer under reduced motion. The answers are pictures and sounds only, in `src/render/feel.ts`; the rules
never wait for them. For anyone adding an event or a level:

1. **Answer within two frames, where it happened.** Nothing that changes the game's state is silent or unseen. Draw
   the answer at the thing (not at him, unless it is his), in its role's colour: a hit in the hurt red, a pickup in
   copper and gold, a boss in the "now" violet, a thing done with the tick, a thing to use in the use cyan.
2. **A hit is unmistakable.** (A hit that takes his last heart has its own beat since order 83: "A life lost, a boss met" below.) He flashes the hurt red; the game holds four steps (since order 78, ADR 0061, the page's loop gives the
   game no step for them: time stops, the picture holds and presses wait, and the rules, the bots and the run files never see it; until
   then it held the picture only, the rules stepping on under it); the picture is knocked 2 art pixels the way the hit knocks him and
   settles over 8 steps (order 94, ADR 0076: `SHAKES`; a fixed offset against his facing until then); the lost heart breaks in two in the
   header and stays hollow, its edge alone (order 41), and the rest swell once; while he cannot be hurt he blinks a pale figure that reads after dark; at one
   heart left the last keeps a slow pulse (with reduced motion a still red ring).
3. **A stomp pays.** The enemy's glamour breaks (order 27): its glammed self flashes, its marks fly off in a burst of
   glitter in its level's neons, and it turns to its natural self in the calm outline and leaves; its skilling
   rises; his bounce kicks up a little dust, and the game holds three steps (order 78, as a hit's; with reduced motion too, a stillness;
   not while the encore's band plays); the picture is knocked 2 art pixels down and settles over 8 steps (order 94; a troll's club or
   a boss's slam 3 over 10, a landing from over three tiles 1 over 6; two at once never add; none with reduced motion). A stomp that does not kill says so: a hard white spark and two dry
   ticks, never a squash (a boss hit: a violet spark, the boss's sound, the hold).
4. **What he takes goes somewhere.** A skilling pops in a copper ring and the header's count swells; the cheese
   rises from where it lay and the lives count turns green and swells (the cheese is a life, not hearts: the
   bench is what fills hearts, one by one in the header); the bracteate rises with a glint and the gold count
   swells; the feather's landing glints with three high notes; the pole stands up beside him at Holmenkollen's
   rune; the shield's gift rings gold.
5. **What is about to happen is seen before it happens, in its outline.** Whatever gives way trembles first (ledges
   on a beat through their warning, pads and bundles and the sinking stone half a second before they go, the
   heron); give a level's own give-way ground `soon` in its `Grounds.stands` and draw it a `shiver` to and fro.
   A thrower's wind-up (a second) changes its outline by 18 pixels or more; a statue, a guard or a swan that
   changes its mind changes its outline (`feel.test.ts` holds both); a sledger about to set off leans in, and
   the ground where Gamlebyen's wall will close behind him trembles and throws up dust (order 20). A lift or a train about to leave flashes
   its stripe and rings; a crane hook clunks coming in to a landing and ding-dongs as it turns there. Never retime
   anything for a tell: draw it in the lead time that is there.
6. **A fall ends somewhere.** A splash in the water's colours where he went in, dust off a pit's edge, a ring
   closing on him where he is put back; the heart breaking in the header.
7. **Things done stay done in the picture.** A raised flag's tick pops in; a bench he has sat on keeps a tick; a
   cleared station's stone arrives with a flourish the first time only, and the station it opened answers.
8. **Reduced motion.** No shake, no hold, nothing flying, nothing blinking three times a second (the ledges'
   warning holds still); every event still has a still answer: a ring that stands, a tick, a held pose. A drawing that
   reads the clock to turn something on and off holds it with `view.reduced` (or reads `tt = view.reduced ? 0 : t`).
   **Every tell has a still form** (order 39, ADR 0040 amended): what warns of a thing that hurts is seen with reduced motion too, held
   for the whole of its time, appearing and going once (a pose held, a warning lit and steady, the paint's dashes joined, a still crack; the
   salmon's water held broken at its fullest, the track rat's stones held kicked up); a tell that is only a movement shows nothing to the
   players who asked for less motion. `render/reduced.test.ts` holds every jumper's, `render/feel.test.ts` every wind-up and turn both ways.
   **And every tell is big enough to be seen** (order 40): ranked in place by size, contrast and how long it stands
   (`tools/review/o40/tells.tsv`), the weakest were mended by drawing only: the track rat's snout over the third rail's cover (its tell was
   three dark stones), the two stones' tops of a wall closing behind him at Gamlebyen, the water stirring at a lily pad's rim and slopping up
   at a bundle's ends about to sink, a gust's streaks and more leaves while it warns at Ekeberg; and since order 41 the four it left: the
   welder's torch flaring and the curtain of sparks begun at Bjørvika, more of the dust and lit scraps in Bjørvika's gust, the water stirring
   round the pillar of Gamlebyen's stone that sinks and round the heron's legs. `render/tells.test.ts` holds each, and the
   other two jumpers, to a stated number of pixels at every step of it, with motion and without. The "!" over what turns on him stands
   four pixels clear of its head (order 41: its foot met a crest's red outline and the two read as one shape), three pixels wide with its dot
   two pixels tall and its dark edge all round (order 42: two wide, it read as a thin bar on snow and stone), and the arrow at the
   screen's edge keeps off a notch on that side.
   Since order 31 `render/reduced.test.ts` draws every path to find out, however the blink is written: every level's
   scenery across the whole level, and every thing in it as the scripted route finds it, recorded call by call at
   several steps of the clock with the world held. What a level draws across itself must be the same at every step but
   the world's own motion named there (`MOVES`: a wheel turning with its buckets, a gust's leaves with its beat, a board
   counting down); a thing may change (an idle) but never come back to a recording it left within 24 steps. Since order 32
   what takes its place from the clock (a jumper in its leap, a carrier the kit draws) is recorded relative to where it is:
   at a place it is drawn one way (a leap's own named cycle, `LEAP_CYCLES`, as many as its frames); and what `render/feel.ts`
   draws (him, the answers, the marks of things to use, the shadows) is drawn with the world held. Since order 33 what `main.ts`
   drew itself is where the test can draw it: after dusk (`render/dusk.ts`, held along every route at night), the rune's flight
   (one movement; it still flies with reduced motion, a question for Lars) and the banner's fade (`render/banner.ts`: with reduced
   motion there and then gone).
9. **Cheap.** Forty particles at most, plain rectangles, from pools made once; nothing new made in a frame.
10. **A sound for every event**, from the kit's synth (`VOICES`, `SOUND_OF` in `feel.ts`), each its own; a hit, a
    stomp, a block and a dud stomp told apart with eyes shut (the test holds them apart by register, direction
    and noise). The front page's sounds do not change.
11. **Heard on a phone** (order 78, ADR 0061). The sound starts on the first touch however a browser counts it (a lifted finger, a tap's
    click, a key), and an iPhone is told it is playback, so its silent switch does not mute the game. The page is heard 24 dB louder
    than the front page (`SFX_OPTS`), its loudest moments held under -1 dBFS by the kit's limiter on every page (`LIMIT`; the front page
    and the maze never reach it); its low sounds (a landing, a thud, a door, a boss hit) have a quiet click from 3 kHz for a phone's
    speaker, and what repeats (footsteps first) is a little different each time in pitch and noise, never the encore's tune nor a
    sting. Measured by `tools/hear.ts` (`--check`, `--minute`): `tools/review/o78/sounds.md`.
12. **The score** (order 79, ADR 0062). Music where it plays and silence where it is meant: the line map plays the theme (D Dorian, 72
    a minute, a drone on the open fifth, a soft voice over a pluck; the second time round a whistle an octave up, a bowed counter-line
    and the drone opening up), every level plays line 1's piece (the theme at a walk, 100 a minute, with a light pulse; line 2 has its
    own in order 80), the encore its glam tune, the maze nothing (ADR 0007). Every level has a bed of sound for its place under the
    music (`bed` in its definition: the harbour, a street, the tunnels, snow, the forest at night, the river, a park, a lake). The music
    goes down under a card rather than stopping (under the rune's card, out under Game over, held by the pause), dips for a lost
    life, and comes up and goes down over 0.3 s: never a cut. It keeps the audio clock's time, so the hold after a stomp stops the
    game and not the music. Loudest the game's sounds, then the music, then the bed. All of it written as data in `game/score/` for
    the kit's synth, through its music bus (opt-in: `music` in `SFX_OPTS`); `?listen` plays each piece and bed alone. Measured by
    `tools/hear.ts --score` and `--minute`: `tools/review/o79/sounds.md`.
13. **The score, completed** (order 80, ADR 0062). Line 2's six levels play their own piece (`line2.ts`): the theme older and
    further north, D Aeolian at 96, its motif as a slow horn call and its echo an octave up over a drone on D2 and A2 and a frame drum;
    by day with a harp, on Korketrekkeren's sledge run with a running figure, at night in Gamlebyen with the drone, the drum and the
    call alone. Each boss has a layer over its piece (`fights.ts`, `fight` in the level: the troll's stamping bass and low drums, the
    plough's ticking ostinato and engine, the serpent's rolling sea), in on the next bar as it wakes and out on a beat with a fall or a
    cymbal as it is beaten; the motif comes back in it, changed. Where the card says a line is complete, the theme plays once, slowly,
    ending in D major (`ending.ts`), never again on that phone. The music is at its written level and dips 6 dB under the key sounds
    (a stomp, a hit, the bosses' growl, rev, rear and hiss; a coin 2 dB) for as long as they sound, back in a quarter of a second: the
    duck, the kit's, opt-in; not in the encore, whose band is its own fight. At most 24 sounds at once; the music gives way. Every level has one or two sounds of place (`places` in its definition, `places.ts`): gulls, the T-bane
    far down its tunnel, the falls, a crowd, a tram, the ship's creak and more, now and then, louder as he comes near and to their
    side, never more than two at once, none like an enemy or a pickup. Measured: `tools/review/o80/sounds.md`.
14. **The mix, heard through** (order 93, ADR 0075, `tools/review/o93/`). A minute of play is -16.8 to -18.0 LUFS as a phone plays
    it (the handheld -18 to -16; it was -20.4 to -21.6): the page 4 dB louder, the effects' booms under 150 Hz cut (no phone plays
    them; they took the limiter's room), the limiter's threshold -6.5 dB (every worst moment under -1 dBFS). The effects stand over
    the music by their own band more than by the music going down: under a sound that ducks it the music is carved 9 dB an octave
    wide round that sound's pitch (never under 250 Hz), and goes down whole by the sound's rank: his own and a boss's 6 dB, the
    world's 4, a coin 1; the coin has an octave over it, the swan's hiss is 3.5 dB louder. At most 24 sounds at once, and past that a
    new sound takes the quietest, oldest one of the lowest rank sounding (the bed first, then the music's ornaments, the music, the
    world's sounds; his own and a boss's last), faded over 10 ms. A place's sound is as far as he is across and up or down, and calls
    soon after he comes near. Back from the mound the piece and the bed go on where they were, a held note from its place in the
    note. A boss beaten: its bars go under at the blow, its drum struck on the blow, its fall on the next beat. The pause card's sound
    button is a choice of three: all, effects only (no music, no beds, no places), off. `?debug&mix=0` is order 92's mix.

The events and what answers each, before and after, are in `tools/review/o19/` (`before.md`, `after.md`), with
frame strips made by `tools/glance/strips.ts` from `tools/glance/events.tsv`.

## The blow that lands

Order 99 (ADR 0081, G45; `src/alive/blow.ts`, each boss in its own file). Drawing only: each frame is chosen by the steps since the
rules' own phase began (the troll's `hit` 80 steps and `stone`, the plough's `hit` 70 and `beaten`, the serpent's `reel` 50 and
`beaten`, Loki's `reel` 80 and `plain` 150); no box, speed, timing or rule changed, and no flinch holds him or a press (the page's hold
after a boss's hit is order 78's 4 steps, as before). `?debug&blow=0` draws them as order 98 left them (`BLOW99`).

- **A hit reaction** (`BLOW`: `struck` the blow's 4 steps, `recoil` to 12, `stagger` to 40, then itself): the body knocked from where
  the blow landed and swinging back (`knock`, order 94's `shakeAt`), its flash in its own colours (`flashing`: the blow's steps and
  8 to 10), a beat of stagger. With reduced motion the flash stays and the swing goes.
  - *The troll* (the dawn's light from his lamp): head and shoulders thrown back 3 px and swaying at half the shake's speed, its far
    forearm over its eyes (the eyes hidden, in the dark too), the third just turned flashing in the dawn's pale (`DAWN_FLASH`).
  - *The plough* (a stomp on its cab): it sinks 2 px on its springs and rocks back, its cab its lit orange and both beacons hot; then
    its engine coughs dark smoke and its beacons stutter.
  - *The serpent* (a stomp on its dazed head): the head driven down and bouncing, its jaw wide, its scales a tone lighter
    (`SCALE_FLASH`); then its head lolls.
  - *Loki* (a stomp while he poses): squashed, knees going, arms out (`struck`), his colours lit a third toward white; knocked back
    (the old `reel`); two frames of staggering; then standing until his next round.
  - A blow on a boss shakes the view as a stomp on an enemy does (2 px down over 8 steps), and its burst's second colour is its own
    (`LevelDef.bossFlash`: the dawn's pale, the beacon's hot orange, the serpent's light, Loki's hot pink), not white.
- **Its end**, six frames or more:
  - *The troll* (`TROLL_STONE`, the steps into its last `hit`): frozen as it was struck, leaning back from the sun with its arm over
    its eyes; the club (as order 95 left it) and legs at once, the tail at 6, the belly at 12, the arm at 20, the back at 30, the head
    at 42, the hair at 52, the nose at 60, the eyes out at 66, a crack running down it from 70; each part flashing pale for 4 steps as
    it turns. It stays in that pose, stone, with the rune on it.
  - *The plough* (`PLOUGH_END`, the steps into `beaten`): it stalls (a lurch, a cough), its blade drops half way at 8 and into the snow
    at 14 with snow thrown up and banked, its headlights flicker from 20 and go out, its beacons at 38, its stage lights die one by
    one from 44, its neon stripe at 68; dark at 74, as it always ended (but the blade in the snow).
  - *The serpent* (`SINK99`): as it reeled; a last hiss, the head up, eyes open, jaw open (2); down again, eyes shut (8); it slides
    back off the quay's edge (11); it goes under with its neck (18); its snout last (34), bubbles rising; a ring of foam spreading and
    settling until 96 (quick enough that he lands from his last stomp beside it, not in it). Gone in a step with reduced motion, as
    before.
  - *Loki* (`PLAIN99`, the steps into `plain`): he looks down at himself, the jacket gone; he stands; he shrugs (his leaving line);
    he unscrews his thermos (90), takes a sip (105), nods to the crowd (130); then walks off by the nearer wing with it, as before.

## A life lost, a boss met

Order 83 (ADR 0065). Two moments the page stages by holding its loop (ADR 0061's hold, on the moment's own clock). The rules do not
wait for them: a stepped page, the bots and the run files never see them. Any key or touch cuts one short after its first few steps,
and the press reaches the game on its first step after.

**How a life is lost.** When his last heart goes the rules take the life and put him back at the flag (or the boss's bench) in that
step, as always. The page then plays a beat of half a second where he was hit, the boss drawn as it was: the blow held in the hurt red,
then he is thrown up and back away from what hit him, his helmet flying off and turning, and he lands flat on his back with a little
dust. The view darkens; under the dark the camera cuts to him at the flag; the view comes back with the ring closing on him. The lost
life's three falling notes and the music's dip are as they were. On the last life the beat plays and the Game over card comes up over
him lying there. A fall into water or a pit that costs a heart only is not staged (a splash and a ring, as before); one that costs the
last heart has the dark and the cut, with nothing of him drawn. With reduced motion: a still beat, him held where he was hit, the fade,
the cut.

**How a boss is met.** The first time a boss wakes in a visit, the game holds a second. The music, the bed and the places' sounds
fall away; the headliner's chord sounds; the boss's name comes up on a plate under the bar (the name large and white, a line under it
in the boss's glamour: "Trollet / Nordmarkas headliner", "Brøytebilen / Gamle Oslos siste hinder", "Sjøormen / Fjordens egen, med
neonkam"), while the camera eases on to its arena (where he and the boss do not fit one view, it shows the boss first and comes
back to him before the fight starts). Then the fight: the sound comes back, the boss's layer comes in on the next bar,
and its own words come up in their bubbles once the plate has gone. After a lost life it wakes again with no plate and no hold. Loki
has none: his band's intro and his line in the talk panel are his entrance, and the band keeps the level's clock.

**The arena framed.** Through each fight (the troll's, the plough's, the serpent's, Loki's stage) the camera frames the arena across
rather than him alone: on a phone on its side the whole arena where it fits, else him and the boss's whole body, each with room; it
eases in and out and never jumps. Up and down it is his. Measured with each body's route at both sizes: `tools/review/o83/after.md`.
Since order 95 (ADR 0077, `alive/arena.ts`) the camera's rules in a fight are, in this order:
- **What is framed** is the boss's body with what it holds out ahead on the side it faces (`Arena.ahead`: the troll's club 17 px, the
  plough's blade 19), so its tells are in view with it.
- **Where it fits**, the whole arena; else the middle of him and that box, each with its room (him 20 px, the boss 8; on a view under
  240 across 6 and 2, `NARROW`). Where the two cannot both be in view, his room grows by as much as they are too far apart past 16 px,
  up to 16 (`EASY`): he is not held at the very edge for a few pixels more of a boss that is out of view anyway.
- **On a phone on its side** the boss's box is kept clear of the pad's columns first (`padSides`), then him clear of them, and last,
  strictly, him in his own room.
- **Where the camera will be**: the framing is moved by how far the camera's ease trails him (his speed times 130 ms; the larger of his
  speed now and his speed followed with that ease, toward each side), so he never ends behind the view's edge as he runs.
- **A jump of the boss** (more than 8 px in a step: the serpent up at another place) is followed over 120 ms, eased in and out, not at
  once; the fight's start and end blend in and out eased (`ZONE_MS`), from where the lead and the threats left the view (the threats
  come first, the arena after).
- **The way to a boss at its entrance** sets out softly over the first twelve held steps (`setOut`, order 138): it began at sixty pixels a
  frame.
- `?debug&fight=0` frames as before order 95, to compare. The upright views cannot show the troll and the plough whole through their
  fights (about three quarters and a half of their steps): the fights are wider than an upright view with him in his room.

## What answers him

Order 54. Lars's standing word of 17 November: "keep looking for more assets that should have increased details. and consider them with
the rest of the game. interaction, fit, thematics, etc." Orders 51 to 53 redrew what stood plain; this is the other half, "interaction,
fit": a place drawn well can still stand dead when he passes. What answers him there is small, of the place, natural and unhurried (ADR
0058's calm side), and is drawing only. The table of what answers him and what lives in every level, and the ranking it was chosen from,
is `tools/review/o54/before.md`; what each level has now, `o54/after.md`.

- **The kinds** (`src/alive/answers.ts`, the props kit's, so a level rebuilt keeps them): a branch's snow, a rose bed's petals or a bank's
  powder let go as he passes or lands near (`shed`; petals, three off every other bed, flutter down behind him and lie on the path three seconds; powder is thrown up
  and back the way he came); small birds sitting on a wall, a ridge, a hedge, a lamp's hat or the ground that lift off as he comes near
  or lands near, fly off away from him, and are back once he has been gone eight seconds (`flock`: a jackdaw, a house sparrow, a coal
  tit, 7 x 4, perched, pecking now and then, wings up and down); tufts of grass, weeds or ferns that bend aside from his middle as he
  walks through and spring back past upright to rest (`tufts` of a `plant`, painted at five leans); his footprints in fresh snow, a dent
  every stride, both feet where he lands, the last forty kept, each a copy (`prints`; since order 56 a staggered trail that fades, below); rings on open water where he lands on the bank by it (`ripples`);
  a museum's rope barrier that swings when he brushes past (`ropes`).
- **Where**: Holmenkollen (snow off the path's spruces and the old spruce's branches, his prints in the path's snow), Akershus (jackdaws
  on three wall walks' merlons, grass in the joints and the ward), Korketrekkeren (powder off the run's bank at its bumps and bends, coal
  tits on the old fence below the run), Vigelandsparken (petals off the rose beds, sparrows on the courtyard's hedge), Nordmarka (ferns at
  the trees' feet in his headlamp; rings on the bog's pools until order 55 took them out), Rådhuset (sparrows on the square's lamps and pecking on the promenade;
  rings on its harbour were tried and taken out, among the ferry and the harbour's own sparkle they did not read), Bygdøy (the rope barriers round the Oseberg ship), Gamlebyen (weeds in the park and on the ruin). Langkaia had
  none of its own (the first script's level; its gull on the jetty post was there before); since order 55 its gulls on the quay's bollards
  come from feel's file (below).
- **They read the play and never write it.** What each remembers (when it let go, where its prints are, how far a stem leans) is worked
  out every step by `stepAnswers`, which `render/feel.ts`'s step calls with the play; the drawing is a function of that memory and the
  clock, so a stepped picture after N steps shows what N steps left. A level begun again starts them at rest. Nothing draws a random
  number (where a flake starts and how a bird flies is a hash of the answer and its number). `alive/answers.test.ts` plays every level's
  route and holds the play's state the same after the answers are stepped and drawn as before, every step.
- **Nothing reads as a danger, a thing to take or a tell.** No colour near the warning red, the paint, a coin's copper or gold, the use
  cyan, the bosses' violet, the calm pale or his own by day, nor near the warning red, the paint or a coin under the level's own sky (a
  sparrow's warm chestnut came within 6 of a skilling's copper: it is a greyer brown), none near a neon; the place's own colours (its snow,
  its bog) are held as the place is (`alive/answers.test.ts`). None where it could be read as a level's own warning: no powder within two
  tiles of Korketrekkeren's low branches, no dust or rings at Gamlebyen (its closing walls throw dust, its sinking stone stirs the water,
  its serpent rises in a ring of foam), no rings where a pad or bundle sinks. The birds are small, unoutlined and fly away from him.
- **Reduced motion**: each is still or a single change of state with no movement: no flake, petal, powder or ring is drawn, no stem bends,
  no rope swings; a flock is gone at once and back at once; a print appears where his foot came down and stays. `render/reduced.test.ts`
  (part 8) stages every answer's cause and holds it, shown to fail on a stem bending and a flock flying with reduced motion.
- **No sound**: no sound of these families (wings, snow, leaves, a rope) exists in the kit's synth, and the order added none.
- **Cheap**: at rest a bird, a tuft or a rope is a copy of a piece painted once; what moves is a few rectangles while it moves (flakes,
  rings, prints). Only what is on the screen is drawn.
- **Adding one**: make it with the kit's kind in the level's file (`answers(level, [...])`), draw the list in the level's art's `back` (and
  `front` for prints and rings), add its colours' check (the test walks every answer of every level), and name its bird, plant or rope for
  the page of every figure (`FIGURE_NAMES`, group `answer`).

**A second look, and the rest of the answers** (order 55; `tools/review/o55/second-look.md`, `o55/after.md`). Everything orders 51 to 54
drew was looked at again in place on a phone's two sizes; what did not read was mended or taken out, and the levels order 54 left were given
answers of their own:
- **Mended**: his footprints at Holmenkollen are a dent three pixels long in the snow's shadow blue (two pixels of the crust's own shade read
  as its texture); Vigelandsparken's petals are two pixels long, four off a bed, the lighter in the bed's mid pink, lying four seconds;
  Gamlebyen's stall hangs pale dried fish with a head and an open mouth (dark sticks before); Rådhuset's bronze bells have a shine of worn
  bronze on the shoulder and the sound bow; with reduced motion a flock that lifts is drawn once in the air, wings up, for a second
  (`AIR_STEPS`), then gone, back at once long after ("they flew", where before it simply vanished). **Taken out**: Nordmarka's rings on the
  bog (in the forest's dark they were not seen at all). The `ripples` kind stays in the kit, unused: it did not read at Rådhuset nor there.
- **New kinds**: `paddle` (water birds afloat who paddle off away from him and back, a `swimmer` drawn from a letter map, a wake behind
  each unless the level's water warns with a glint), `cheer` (a crowd whose people lift their flags as he passes close by, the level drawing
  its crowd and leaving out a lifted flag, `cheerAt`), and `tufts` a level draws itself (`own`, its lean read by `leanOf`, its reach
  wider for stems taller than he is). New birds: a feral pigeon (a dove grey, a real one's blue-grey is his helmet's iron), a blackbird
  (its beak dulled to a pale olive), a gull (a cool white: a warm one comes near a coin's glint after dark; its beak the same olive).
- **Where** (order 55): Akershus (a fourth flock of jackdaws where he lands on the long wall before the keep, grass on its three wall
  walks), Østensjøvannet (the reeds along the path part as he walks through them; a mallard drake and duck under the second bird hide
  paddle off when he comes onto its deck: no wake and no rings, a glint on the water is a pad's and the heron's warning there), Ekeberg
  (long grass on the hill, none in a gust's reach; a blackbird sitting in the steel ring), Akerselva (plants on the river's banks; two
  pigeons on Hjula veveri's lower sills), Slottet (the crowd lifts its flags as he passes; pigeons on the palace square's gravel), Langkaia
  (gulls on two of the quay's bollards, wholly in feel's file: `alive/langkaiaanswers.ts`, drawn by feel's `invasion` hook, so the first
  level's own file and the first script are untouched). Not given any: Bjørvika (no bollard on its quay; since order 56 a gull on its site fence), Stortinget (a newspaper's page
  on the pale platform would be a pixel tall, as the petals were), the encore (the show answers him; a bulb that dims with where he is
  would ask the lights' census again, ADR 0054).
- **Every bird where nothing else is**: no bird beside or over a coin (a bird beside a coin could be taken for something to take), on an
  enemy's patrol, or under a glammed bird of its kind; `o55/bin/near.ts` in the scratch folder lists what stands round each.

**Loose ends** (order 56; `tools/review/o56/after.md`):
- **Held by a test now**: where it rests, every bird, water bird and lifted flag stands a tile (16 pixels between the boxes) or more from a
  coin, the cheese, the bracteate, the rune, the shield, a door's or a bench's mark and an enemy where it starts (`alive/answers.test.ts`,
  `CLEAR`, which says why a tile). Eleven birds were moved and Slottet's crowd lifts no flag where a lifted one would stand near them
  (`clearOf` in `alive/answers.ts`: a level that places many by a rule asks it). Since order 65 also a tile from a checkpoint's flag and a
  cannon, and no pixel behind a sign's board (drawn after what rests by it; on a phone a board is about twice as wide as on a desktop, its
  words measured in the widest font): Akershus's outer wall's jackdaw, Ekeberg's blackbird (by the ring now, on its plinth) and Bjørvika's
  gull moved, and Slottet's crowd lifts no flag by a checkpoint's (`clearOf` reads `f`).
- **His prints** at Holmenkollen are a staggered trail: each a dent five pixels long under a lip of the snow's white, the far foot's and
  the near foot's two rows apart, a print every eight pixels (`STRIDE`), fresh four seconds and gone at five (`PRINT_FRESH`,
  `PRINT_GONE`; with reduced motion they stay), the last sixty-four kept.
- **Bjørvika** has a gull on the site fence past the gate. Stortinget's newspaper page was tried and left out (a sliver two pixels high
  lying flat, it did not read).

**The quiet places** (order 66; `tools/review/o66/before.md`, `o66/after.md`):
- **Counted, and held**: a level's quietest stretch is the longest run of its route's tile columns where nothing answers him and nothing
  else is alive: no answer of the kit where it stands, nothing on the street that lives by itself or changes with where he is, no light
  after dark there, no enemy, sheep, troll, boss or thing thrown at any step of the route, no snow falling from the level's own sky
  (`src/alive/quiet.ts`, for the tests and tools only: order 54's census made into a module, drawing the street as a browser does at
  views along the route). `alive/answers.test.ts` holds every level's number (`QUIET`): it may not grow, and taking an answer out makes
  it fail. The count runs in two workers (`alive/quiet.worker.ts`); a level whose own sky snows is alive all along and is not drawn.
- **What filled the quietest**: a dipper on the old bridge's stump at Korketrekkeren's gap (the country's own bird of a stream in winter;
  set off from further, so it flies up ahead of the sledge and he passes under it), an eider drake and duck on Akershus's harbour between
  the battery's piers (they paddle off as he comes over them, never as far as a pier), two white wagtails on Langkaia's quay under the
  Opera (from feel's file, as its gulls are), two fieldfares on Bygdøy's yard past the last storehouse. Each rests by the resting rule,
  keeps off every role's colour, and is still or a single change with reduced motion, as its kind is.
- **A bird of another shape** brings its own letter maps (`bird(name, ink, rows)`): its frames' top left is half its width left of its
  feet and its height up (`ox`, `oy`; the kit's 7 x 4 birds keep 3 and 4, so nothing drawn before moved by a pixel). The dipper is 7 x 5
  and bobs where it sits (its `pecking`), the wagtail 9 x 4 and wags its tail, the fieldfare 8 x 5; the eiders are swimmers, 11 x 6.
- **No likeness of an enemy**: a new bird is of none of the kinds the invaders glam somewhere (pigeons, gulls, crows, owls, magpies,
  ducks, geese, swans, coots; the `look:` of every level's enemies), so it can never be taken for one met elsewhere. The kit's pigeon and
  gull (orders 55 and 56) were placed under the older rule, not under a glammed bird of their kind; this is the stricter one.
- **Where nothing fits it is kept, with why** (order 66's after.md): Vigelandsparken's plateau steps (a skilling on every step, the
  ring-throwers over them), Rådhuset's passage through the tower (two tiles tall: nothing could fly off), Nordmarka's forest floor before
  the clearing (its owls are the invaders'; in the dark only his lamp shows), Bjørvika's floor (the site's own life); Stortinget's ticket
  hall again (its pigeons are glammed; underground; nothing small reads on the pale tiles).

## They have seen him

Order 132 ([ADR 0111](../../../docs/adr/0111-what-an-enemy-shows-and-what-it-does.md)). Every enemy with poses shows that he is there, by drawing alone. `alive/notice.ts` reads the play after each step
(`noteNotice`, called in `feel`'s `step`) and keeps what each enemy has noticed; the rules never read it. `foeFrame` asks `seenFrame` after the wind-up, so a wind-up always wins.

**How to give a look its four moments.** Put a `seen: Poses` in its `Looks` and add it to `seeing({ name: LOOK })`, which is what the test walks.

1. **Split the figure**: `legs(k)` is what its cycle moves (0 standing, 1 to 4 going) and goes on under every pose; each pose is the rest of it. A bird on the wing takes a function of `k`, for its body
   rises and sinks. `part(rows, dx, dy, glam)` pads its rows.
2. **Draw `level` first, larger than you think.** A head of five pixels does not turn. What reads at a phone's size: a head a third larger than it carries it, the shades off, a white eye of 2 x 2 with a near-black
   pupil on the side he is on (on a white animal a near-black eye of 2 x 2 with one light pixel), and a pale bill (`a`; orange drowns in the red outline).
3. **`back` is the joke, and it is in the outline**: the head lies over the middle of the back, and the breast stands out in front. `up`, `over`, `down`, `under`, `backUp` and `backDown` are the eye and the bill moved;
   what is left out falls back to the nearest that is there.
4. **`start` and `startBack`** (he may well be behind it): the start, then how it comes down from it. One idea each: all neck, up on its hind legs, stalks out. For one that throws: down and in, never up and back.
5. **`flinch`**: a ball with a ragged edge, then its head up out of it. **`pleased`**: eyes shut as `^`, two drawings turn about.
6. **Keep one pixel of `e`** in every open eye: that letter is what shines after dark. Name the look's neon as `glow` if a pose has another one commonest, or its glow changes colour as it turns its head.
7. **Stay in the box**: no wider than its own frames, no higher than they or its box, feet where they were. In a box a level keeps smaller, two rows can fall together: look at it squashed.

**A look with a clock of its own** (order 141): the swan. The rules count how long he has been in its water, and until now nobody saw them count. It is `calm` to the notice, so it reads its clock itself (`swanSees` in `levels/ostensjovannet.ts`): each of the three seconds has a taller neck (`SWAN_TOPS`), a tail higher up, and a look after him, away and
after him again (`STARES`: how many steps of each second it looks at him; in the last it never looks away). The hiss is its old picture and comes after, low where the third second is tall. Rid of him it shakes its tail for a second and a half (`GLAD`). `levels/ostensjovannetBirds.test.ts` holds that nothing before the hiss is as near to the hiss as to the
swan at peace. **To give another enemy an opinion:** let the pose move away from its warning, never toward it. The gulls on their nests have ordinary `seen` poses, heads only.

**Two who take turns** (order 142): the riveters. One winds up while the other has sixty steps, and one should see who is next. `riveterFrameAt` reads the rules' clock and gives the free one three things to do: he looks after the bolt he threw (`RIVETS.looks`), digs in his bag with his nose in it (`digs`), and weighs the next one with his eyes on the viking. A bolt the shield stopped gets crossed
arms for half a second. A set of poses for each pair of hands (`HANDS`, `SEES`) is the ordinary `Poses` with other arms, and is walked by the same tests. Nothing in any of them reaches within three pixels of the raised arm (`levels/riveters.test.ts`).

**The last eight** (order 143). *The archers* (`archerFrameAt` in `levels/gamlebyen.ts`, `levels/archers.test.ts`) shoot by turns and have forty free steps: he who has shot holds an open hand out toward the other, whose bow is bent just then, and then he finds himself an arrow. To one who is within their four blind tiles they show both palms, and one who is past is waved off. The test asks the rules themselves whether an arrow would come, at every quarter of a tile. These gestures are the only
drawings here that reach outside the look's box, two pixels to each side: a hand has to be clear of the coat to be seen, so the coat is narrower too. They still stay two pixels inside the bent bow. *The slingers* (`slingerFrameAt`, Bygdøy) have their nose in the bag for a stone and weigh it. *The ring-throwers* (`ringerFrameAt`, Vigelandsparken) find the next ring and look at him through it. `levels/throwers.test.ts` holds both. *The bat* (Nordmarka) is drawn from the front, so its eyes do it all.

One he has beaten turns natural in the pose it had: the last of it is often its head back, looking up at him.

`alive/notice.test.ts` holds 4, 6 and 7, and that nothing is shown while a wind-up, a throw or a jumper is on. The numbers (how near, how long, how far apart) are at the top of `notice.ts`.

**Who has none, and why**: jumpers (all that is seen of them is a tell or a leap), what stands and burns, stone, and things without a face (scooters, carts, balloons). Those not yet drawn are in
`tools/review/o132/after.md`. `?debug&unseen` shows the game without any of it.


## They answer him

Order 149 ([ADR 0134](../../../docs/adr/0134-what-an-enemy-may-do-when-it-sees-him.md), [ADR 0135](../../../docs/adr/0135-what-a-boss-does-in-its-last-round.md)). Showing that he is there is one thing ("They have seen him"); doing something about it is another. At
Langkaia and Akershus the pigeon, the gull, the rat and the guard each do one thing because of him, and it is what that creature is like. `?debug&unanswered` shows the game without it.

**How to give a look its reaction.**

1. **Say it in one sentence somebody from Oslo laughs at**: "you run at the pigeon and it takes off". If the sentence is about how clever it is, find another.
2. **The rule** is a function in `game/answer.ts` (`flies`, `dives`, `bolts`, `stands`) with its numbers in one constant over it. What the enemy is at is `Enemy.act`: what, since which step, from where to where, all settled as it begins; a new object each
   time and never changed. `true` back means "I moved it this step". End it with `done(e, t, rest)`. What could hurt him has `TELL` steps of warning first; ask `beat(e, map)` how far its ground goes.
3. **The frames** go in `alive/answer.ts`, drawn at their own size with the feet at the enemy's feet. The **outline** has to be another one than it walks or flies in: down on its belly, wings straight out, up on its hind legs, the bayonet over the cap. Look at it at a phone's size first.
   No taller than two pixels over the box (`palette.test`). Cycles through `beats`, which hold still with reduced motion. Glam marks as in every look; the natural self and what flies off come of themselves.
4. **A sound only where it says something**, from the voices there are (`render/feel.ts`, the enemy events).
5. **The word** (`answers: flies`) on one enemy in one level. Look at the place on film before the next one. Not where he lands blind, not where he has nowhere to move to, not where another thing asks for him at once.
6. **Tell the test player** (`threat()` in `game/bot.ts`), or its hearts say nothing about a person. Then the numbers (ADR 0131), for this one alone as well.

**What the four taught.** Slow is funnier than fast: the guard at 0.4 pixels a step is a guard, at 0.6 a monster. Going away is a reaction too, and it costs nobody a heart. The place matters more than the creature: the same guard is a joke on the quay and a trap under the keep's climb.

**A boss's last round.** The troll's spruce (`levels/nordmarkaFight.ts`) and the plough's bank (`levels/nabolagetFight.ts`) lie in files that come with their level. Everything that is to come down casts its shadow from the step its place is settled, and is outlined in the warning red only while it hurts; once it
lies it is calm, and what can be stood on has its edge (`standTop`, "gives" where it goes again, its pieces loose as the plough revs). After dusk snow is dark unless it is lit: the bank and the load give their own soft light (`light(…, "soft", …)`).

**What stands on air** (#508): Bjørvika's riveters stand in a boom lift's basket or one hung from the jib, where they stood on a level beam he fell through. Whoever is to be out of reach wants something under him that has no level edge.

## The raven who comes along

Order 150 ([ADR 0136](../../../docs/adr/0136-the-raven-comes-along.md), [ADR 0137](../../../docs/adr/0137-how-a-talk-is-turned-and-left.md)), order 151 ([ADR 0139](../../../docs/adr/0139-the-trail-is-found-not-shown.md), [ADR 0140](../../../docs/adr/0140-what-gives-way-to-the-raven.md)) and order 152 ([ADR 0141](../../../docs/adr/0141-by-the-fire.md)).
In all ten levels of line 1. What happens at the end of Ekeberg has [a section of its own](#the-right-word-once), and so have [the lane in Gamle Oslo](#again-once) and [line 2](#line-2-he-does-not-call). The story he is in: [`STORY.md`](../../../docs/games/STORY.md).

| File in `src/raven/` | What it has |
|---|---|
| `raven.ts` | The bird: his places, his flight, what he does while he sits, when he speaks, the call. Pure: it reads the play and is stepped with it |
| `frames.ts`, `word.ts` | His drawings, some thirty; the word he calls, five pixels high |
| `acts.ts` | **What each of the two faces does while a line stands**: a track of looks and steps, one entry a line |
| `cast.ts`, `painter.ts` | The faces behind the names, how they are painted, and the worker that paints them. The drawing is the pages' own (`page/ravens.ts`, `page/viking.ts`) |
| `words.ts` | The lines, held to `docs/games/story/script.json` by the test |
| `scenes.ts` | Which lines and which tracks a level's scene has, and what is behind the faces (`place`: the fjord, the street, the forest by the fire, the station); `after`: how many of the scene's lines are heard in the level before the talk; `rests`: how long the last line is quiet |
| `firelight.ts` | The fire's light on the two faces: what each part turns toward it, and the two strengths it burns in |
| `talk.ts` | How a talk is turned and left. No page in it, so the tests press every key |
| `panel.ts`, `set.ts`, `stage.ts` | The two canvases, where the faces and the words stand on a screen, and the page's side of it |
| `story.ts` | What has been told in this browser (`viking.story`), and **`TALKS`: which levels have something to say, and how it begins** (`stands`: whoever stands by him; `call`: his call is the first line; `once`: it happens, by a scene of its own). `AFTER`: what must have been told before it. `feathered()`: whether the viking has the feather. In feel's file, for a level is another from its first picture by it. He begins only where nothing comes to carry the listener off within `PEACE` steps (`raven.ts`, ADR 0140) |

What the page asks of him is `alive/company.ts`, in feel's file. He is a file of his own (5 kB), asked for after the third picture of a level that has places for him; the talk is another (4 kB), and the painter a third (36 kB), asked for only where
something is not told.

**How the next level gets him**

1. Look at the level in wide strips and pick **five to seven places**, each a thing that stands there: a flag's top, a bench's back, a mast, a gable, a cannon. The first a little way in (`lands: true`: he flies in as the viking comes), one on the first flag, the last by the rune.
2. Write them in the level as `ravens: { perches: [...], call: 0 }` (`Ravens` in `levels/types.ts`): `{ x, y }` is where his feet are in the level's pixels, `{ flag: n }` the top of a flag. `room: true` where he can hop to the side.
3. Mark `talk: true` where he may speak: ground that stands still, where a player is likely to stop anyway. Three to five of them, and the last always.
4. `bun test src/raven`: the test of places fails when one hides a skilling, an enemy's ground or an edge, or stands where he can stand. (It names the levels that have him: add the level.)
5. `?debug&level=<id>&x=<a little before a place>`: does he fly up *ahead*, or across what the player looks at? `&sky=night` too.
6. For a talk of the level's own: its lines in `words.ts` by the script's scene, its tracks in `acts.ts` (looks that are missing: `cast.ts`), the two of them together in `scenes.ts`, and one word in `TALKS` (`story.ts`). Nothing in `company.ts`.
7. Draw the faces first and look at them large, a row a line. Each line should be understood with the words taken out.

**Keep in mind**

- He never says what to do or which way to go.
- In the second and a half after the call nothing else happens. If the level has something that comes loose at its first flag, look at the two together.
- One croak before he speaks. Otherwise he is quiet.
- Whatever he does once a level he does only where it is in the picture (`seen`): it is not spent on nobody.
- With the view that is ahead of a runner he is seldom in it for more than a second. What must be seen belongs where the player stops, or in front of him.

**What a level can give him besides places** (`Ravens` in `levels/types.ts`, order 151)

| Word | What it does |
|---|---|
| `stares: 1` on a place | he leans out and looks that way, a little too long; when somebody comes near he looks away |
| `waits: true` on a place | he does not fly on from there while Loki is still on his way out on the balcony |
| `wet: true` | he shakes himself now and then |
| `answers: (k, t) => ...` | something answers his call: the k-th stroke, what it sounds like and where. He looks up with his bill open, and then lets his head down. He stays for it also when the viking has run on |
| `stays: 1` on a place | he looks that way (a fire, the last of the footprints) and does not fly on before the viking has gone 66 pixels past him |
| `bathes: true` on a place | there is water round it: he bathes, and sits up between two dips so that it can be seen who it is, till the viking is near; then he is wet and caught (`BATH`), and then has never been in the water |
| `wrong: { x, y, hears }` | something answers his call with the wrong word: he is off toward it before it is over, stops in the air, turns round, goes back to where he sat, and his head is down for a moment before he says so (`FOOLED`). The flag's tick is away all that while. For one who runs on too. The talk's first line is the word itself (`speaker` in `words.ts`: a balloon out of a horn, and no face), and `hears` is asked again with `held` as it opens, so there must be something that says it wherever he has `talk` |
| `reach` on a place | one waits a little way off there (the ledge by a departure board), and is spoken to there too |
| `here: true` | what he has to say is said in the level or not at all, never at the rune; and since order 159 whoever runs by is told it as he passes, his feet on the ground ([ADR 0166](../../../docs/adr/0166-the-fire-for-whoever-runs.md)) |
| `chair: { x, y, faces, stage? }` | the chair with its cap, drawn by him (`alive/chair.ts`), before a stage of Loki's if there is one |
| `quiet: true` | line 2: he calls from no flag, does not look when a crow is stomped, and is not put out when he is run past |
| `talk: "bench"` on a place | he has a talk by that name to say there, beside the level's own ([ADR 0152](../../../docs/adr/0152-two-talks-in-one-level.md)) |
| `far: 60` on a place | one comes to stand a little *past* him there (up over a ship's side): whoever stops is spoken to from so far beyond, and he does not fly on before that |
| `soon: 12` on a place | so many steps of standing still are enough there, and not forty: for places one comes up at and goes on from |
| `slips: true` on a place | what he sits on is about to be sat on: he is off as soon as somebody comes running |
| `aside: { at, foot, over, where }` on a place | out of it while the boss is awake (order 160, [ADR 0171](../../../docs/adr/0171-somewhere-else-to-be.md)): on a mast beyond the lane that goes `at` of the picture's way, his back to `where` the boss is; he goes on when it is `over`. Drawn by `behind`, under the lane |
| `ends: 1` on the last place | he stays there also when the rune is taken, and looks that way, and then down at whoever took it, who has looked at the door and looks up (`AT_THE_DOOR` in `raven/raven.ts`) |
| `raft: { x, y, at }` | Loki far off with the one he has in the chair (order 160, [ADR 0169](../../../docs/adr/0169-his-day-off.md)): `show/raft.ts`, its timeline in `AT`, begun when he is well inside the picture. Not in a level where he is met |
| `loki: { x, y }` | when Loki steps back on the balcony (`CHASE.off`) he flies straight at him from wherever he is, comes too late, and sits down in the chair |

**The chair is for the last scene too.** Mode `chair` and the poses `small`, `smalldry`, `smallshut` and `smallup` are how he sits in it; `CHASE.sits` how long. The last scene wants the same drawing and the same poses, and no new ones.

**What is found on the way** (`alive/dent.ts`, `alive/chair.ts`): drawn over the level's own wall, under him and the viking, with no edge, no outline and no movement. A dark mark on stone wants the wall's shade, not its sunlit side. Before a new small thing is drawn large to be recognised: ask what usually stands there. On a chair that is a cushion.

**The fire in the forest** (`alive/hearth.ts`, order 152) is drawn three times: the logs and the flames on the ground (`hearth`), its light in the lamps' own layer (`hearthLights`), and the flames once more over the dark and the
headlamp's mist (`hearthBurns`, but for where the viking stands before it). Its sound is a kind of place in `game/score/places.ts` (`fire`). `clock.held` in `alive/parts.ts` counts the steps a talk has held the game, so that it burns on while they talk.

**The footprints** at Holmenkollen are part of the inrun's piece (`printed` in `levels/holmenkollen.ts`): three toes ahead and one behind, each foot turned a little toward the other. The track has no truss where they are: lines behind them made them a pattern.
Since order 160 they are as large as his feet are beside the viking, and go out over the lip; and **the hole** he made is in the landing hill (`hole`, `HOLE`), in the shape of the dent: `birdIn` in `alive/dent.ts` says how deep he went at a point, turned as one likes, and each place has its own inks for it.

**The nesting box** in the mill wheel at Akerselva (`nestingBox`, `boxAt`, `spilt` in `levels/akerselva.ts`, order 160, [ADR 0170](../../../docs/adr/0170-what-he-tried.md)) is asked for a pixel of the screen at a time, turned as the wheel is, and laid in runs of one colour: a small thing that turns can be that, and then it has no edge that swims.

## The right word, once

Order 153 ([ADR 0143](../../../docs/adr/0143-the-right-word-once.md), [ADR 0144](../../../docs/adr/0144-how-a-page-is-come-to-and-left.md), [ADR 0145](../../../docs/adr/0145-the-rune-that-does-not-help.md)). What happens at the end of Ekeberg the first time, and never again.

| File | What it has |
|---|---|
| `raven/once.ts` | The scene, from the last flag to the rune: `waits`, `flag`, `calls`, `out`, `page`, `after`, and `none` when nothing came of it. It reads the play, and writes to it in three places, which its head names. No page in it: the tests give it one that only counts |
| `ONCE` in `levels/ekeberg.ts` (`Once` in `levels/types.ts`) | Where things are: the flag, the railing, the two chairs, where the page opens and where he stands afterwards, the feather, the poster. And `stop(t)`: the wind has stopped, in the rules and in every layer that shows it |
| `raven/takes.ts` (order 160, [ADR 0168](../../../docs/adr/0168-he-takes-the-feather.md)) | He takes the feather: what he does in which order (`DOES`), his frames for it (`TAKES`) and the feather in his hand (`HELD`). It begins when the card is to go: `outToMap` in `main.ts` asks `feel.stays`, which is `company.stays`, which is the scene's. While it goes on the scene says what he looks like (`pose`) and where the middle of the picture is (`middle`). A press passes it |
| `raven/wind.ts`, `raven/brother.ts` | The word on the wind and the leaves; the small one in the chair |
| `page/over.ts` | The page over a level: its canvas, its keys, the history, what is under it. `page/turning.ts` says what a press does and has no page in it; `page/painter.ts` is the worker; `page/turns.ts` which pictures |
| `alive/company.ts` | Asks for them where `TALKS[level]` is `once` and it is not told, and passes on what the page asks: `page`, `jumps`, `still` |

**The numbers one would want to turn** are at the top of `once.ts` and `turning.ts`: how long it is quiet before he calls (`QUIET`), when the answer comes and he goes (`CALLS`), how far ahead of a runner he sits (`AHEAD`), when the word comes once more (`AGAIN`), how long the first moment of the page is deaf (`DEAF`).

**`?debug&talk&level=ekeberg&cleared=before&x=3226`** is right before the last flag with the story untold and every place before it cleared (`cleared=before`); **`&still`** beside `talk` begins where the page has just closed.

**Keep in mind**

- Four ways out there, and not two: run, stand, dash, and stop by the view's sign. The raven calls only where he is seen, so he has to be where he is seen: ahead of whoever runs (`AHEAD`), sooner and faster for one who dashes (`DASHES`), and for one who has stopped the view looks to him (`looked`) or he comes back.
- Look at it with the page's bar on (`tools/player/page.ts` takes the whole phone). Out on the deck there is little sky under the bar: the word was half behind it in every film of the canvas alone, and nobody had seen that.
- `stop(null)` belongs to every new visit. The level's own objects are changed while the wind stands, so nothing may be left of it.
- What is out of reach is moved, never taken out of its list: a kept run and the count in the bar go by the lists.
- Another scene that happens once: a word in `TALKS`, an `Once` in the level, and a scene like this one. `over.ts` asks for a list of pictures and does not know which level it is over.

## Again, once

Order 154 ([ADR 0146](../../../docs/adr/0146-the-feather-in-his-belt.md), [ADR 0147](../../../docs/adr/0147-the-talk-that-stops-him.md), [ADR 0148](../../../docs/adr/0148-a-sky-without-a-mouth.md)). Gamle Oslo the first time somebody comes there from Ekeberg, and never again.

| File | What it has |
|---|---|
| `raven/again.ts` | The scene, from the last roof to the next flag: `waits`, `page`, `stone`, `flies`, `flag`, and then `done`; `none` when nothing came of it. It writes to the play in one place: he stands still as the page opens. What each line sounds like is `SAYS` |
| `AGAIN` in `levels/nabolaget.ts` (`Again` in `levels/types.ts`) | Where things are: the stone, where he is stopped, where it is too late, which of the raven's places he flies on to. `begins(p, first)`: the sky's mouth, and the fox and the owl |
| `page/pages.ts` | **The pages there are over a level,** Ekeberg's and this: how many pictures, what each is to one who hears it, who paints them, whether it begins with a quiet, whether it snows, whether walking leaves it |
| `page/lane.ts`, `page/snow.ts` | Where the faces and the snow are on a screen; the snow. Apart from `page/again.ts`, which paints, so the page over the level does not fetch the painters |
| `page/lanepainter.ts` | The worker: the lane once, and each line laid over a copy of it |
| `voices(n)` in `game/score/heard.ts` | How many of the snow's own voices play, the ground first; `null`, all of them |
| `quilled`, `worn` in `alive/him.ts` | The feather in his belt, laid on any of his frames |

**Keep in mind**

- **What a level is the first time must be known in its first picture.** `begins` is called as the level is, before anything of the raven has been fetched. That is why `story.ts` is in feel's file.
- The raven is the scene's from the first picture (`about` in `raven.ts` says `"given"`) till he sits on the flag, and the level's again once the viking is by him (`take`).
- How long it is quiet, and how long the first line stands, are in `lane.ts`. Lars is to go by the feel of the first, so nothing he is sent says how long it is.
- Whoever comes hammering has pressed nothing; whoever presses once in the quiet has (`turning.ts`, `turning.test.ts`).
- A tap while the page goes is the page's, but for his buttons (`extra` in `over.ts`). He walked to where it fell.
- He may come down the lane in seven ways, and `again.test.ts` goes them all.
- **Nothing in the inks' file (`page`) may read `over.ts`, `turning.ts`, `pages.ts` or `snow.ts`.** Every talk fetches the inks, and would fetch those with them. So `show.ts` has a file of its own (`manualChunks` in `vite.config.ts`).

## Line 2: he does not call

Order 155 ([ADR 0149](../../../docs/adr/0149-the-last-call.md) to [0152](../../../docs/adr/0152-two-talks-in-one-level.md)). Bygdøy, Vigelandsparken and Korketrekkeren, for whoever has been told of Gamle Oslo.

| Where | What it has |
|---|---|
| `AFTER` in `raven/story.ts` | What must have been told before there is anything of him in a level. Line 2's six all wait for `nabolaget`. `boarded`: whether there is a game on the benches. `calledOut`: whether he has called for the last time |
| `raven/near.ts` | The one picture in place of the two faces: the belt, the feather, his bill. Two looks, `calls` and `listens`, and `hushes` for whoever presses while he listens. Behind the faces there too: `hall`, `deck`, `slope`, `park` |
| `SHIP`, `BOARD`, `SLEDGE`, `STONE` in `raven/acts.ts` | The four talks' faces. `LISTENS` is how long he listens; `near` on a line which look stands when; `goes` when the line goes on by itself; `gone` when its balloon is away; `hush: ALL` no music |
| `alive/rests.ts` | The board, and the viking on the ground beside it. The rules have him on the bench |

**Keep in mind**

- **The silence is a line of its own,** the first of three, and it goes on by itself. A press in it shortens nothing and is not kept, but it is seen: his eye goes to whoever pressed, and back to the feather (`hushes` on the line, `HUSH`). Left and right leave it; but a press that began before its 24th step was on its way before anybody saw the picture, and is not heard (`UNSEEN` in `raven/talk.ts`).
- **He is at the belt fast** (`HOPS` in `raven/raven.ts`): after six steps of standing still he is on his way, in long hops, and it is quiet from the first. Nobody stands by him for longer than they stand anywhere.
- On a phone on its side the page's bar hangs over the sky at Ekeberg's last flag: the answer's height is asked of it (`bar` in `raven/once.ts`).
- One thing at a time is big in the near picture: the eye. Where it looks is what he speaks to. With the balloon over the feather three of three said that he spoke to the viking.
- **What he says at a place, the place has said first**: the sign by the ship speaks («Det har ikke vært rodd siden.») and so does not keep quiet, the bronzes stand still, the sledge is waited for. The joke needs it.
- In Vigelandsparken he sits in the bronze tree over the bench, on the back of the one who lies along the bough. It was on the bridge first, where one waits for the slab; but there the Angry Boy is at one's heels, and a newcomer never stood still. At the bench they sat down and waited for him. The figure behind the viking in the picture stands nowhere in the level, and nobody looks at it.
- **In the silence he blinks once.** Without it the first newcomer took the picture for one that had stuck.
- On Korketrekkeren he sits on the sledge's nose. Whoever comes running has the sledge, and hears it at Midtstuen.
- `?debug&talk&level=<one of the three>` has everything before the level told: the feather, the board, the raven, and what he has to say.

## Line 2, the last three stops

Order 156 ([ADR 0153](../../../docs/adr/0153-the-button-says-what-it-does.md) to [0155](../../../docs/adr/0155-in-the-middle-of-a-sentence.md)). Østensjøvannet, Bjørvika and Gamlebyen, for whoever has been told of Gamle Oslo.

| Where | What it has |
|---|---|
| `LAKESIDE`, `TRIED` and the cranes' acts in `raven/acts.ts` | The three talks' faces. `EARS`, `LAKE` and `THINKS` are how long it is quiet |
| `raven/ears.ts` | The viking's hands over his ears |
| `raven/places.ts` | The lake, the town from the cranes and the market street behind the faces. `lake()` has the ring |
| `raven/sock.ts` | The wind sock on the hut's roof. It hangs while they talk |
| `raven/word.ts` | `OR_MAYBE`, its two rows, the five-pixel letters, how long it stands (`MUTTER`), and where (`beside`: by his bill, or at his back where the level's name hangs on a phone on its side) |
| `raven/mark.ts`, `slot()` in `raven/panel.ts` | The key at the balloon's edge; the large button's word (`ON`, and `NOT_YET` in a silence), and the two small buttons away |
| `watches` on a place in `ravens` | He looks on at something large (the serpent), and ducks when it comes up |
| `keyed` in `alive/padpause.ts` | The keys on a card |

**Keep in mind**

- **The look for a silence must be told apart from a stuck picture in its first second.** In the cranes it is the sock, and that he breathes; by the lake the water.
- **A look with his back to the other** stands in `AWAY` (`acts.ts`) and has `away: true` (`cast.ts`). A test holds the two together. Between one of those and any other it is a cut. The pictures between two looks face as they do (`lookOf`), and a test holds that too.
- **At night the whole picture is darkened after the world is drawn.** Words in the street are drawn with `light(...)`, or they are dark grey.
- **The viking's hands over his ears** shut his eyes first and then open them at the raven. Upright hands are a hare's ears.
- `?debug&talk&level=<one of the three>` has everything before the level told.

**The rafts by the Kon-Tiki.** What holds lies high and dry, in pale logs on a beam, with a post at each end (`raftPiece`). What sinks is dark and green and awash, and its paint stops three pixels short of each end (`bundle`, `stands` in `levels/bygdoy.ts`), so that there is a break in the line when the raft lies up against one. The rules are as they were.

## The last show and the way home

Order 157 ([ADR 0156](../../../docs/adr/0156-the-way-home.md) to [0159](../../../docs/adr/0159-when-it-is-over.md)). The encore in Middelalderparken, once, for whoever has been told of Gamle Oslo. `raven/home.ts` lays it over the level: the front row while the fight is on, Loki's question when he is plain, and the page when he has gone.

| Where | What it has |
|---|---|
| `raven/home.ts` | The order of it (`waits`, `gone`, `page`, `done`), when Loki asks (`ASKS`), and everything that is heard (`SOUNDS`) |
| `raven/front.ts`, `PROPPED` in `raven/brother.ts` | The two chairs, the raven who stands, looks, hops and sits, and the one who has been propped up |
| `last` in `levels/encore.ts`, `HOUSE` in `render/loki.ts` | Where they are; what the stage's own drawing is told of it. `at` is null for everybody else |
| `looksDown`, `turnedTo` in `render/loki.ts` | Loki's looks at the front row |
| `QUESTION`, `LIES` in `raven/acts.ts`; `LOKI`, `loki()` in `raven/cast.ts`; `page/loki.ts` | The three lines, how long the raven thinks, and Loki's own face |
| `page/homeward.ts` | The page's fifteen beats and nothing that is drawn: what each lasts, what plays, how it is left, what is heard. `NOTHING` is the silence |
| `page/homepainter.ts`, `page/park.ts`, `page/board.ts` | Who paints it, in a worker of its own |
| `page/live.ts` | What moves over the painted pictures: the word that gets small, the moth, the leaf, what comes through the floor, the leaves in the wind |
| `page/where.ts` | Where things stand upright and on its side, with no drawing in it |
| `page/playing.ts` | The canvas it is played on, and the button |
| `over()` in `raven/story.ts` | It is over |

**How a beat is left.** `itself`: when it has lasted. `press`: as everywhere else. `button`: by the button with a word on it, and by nothing else, for as long as one likes. `floor` is where Back stops.

**Keep in mind**

- **Only what is different is painted.** A picture's first is the whole of it, and the others with the same name before the point are cut down to what has changed. So a new look costs next to nothing, and a new place costs a screen.
- **What moves all the time moves in `live.ts`,** on the page's own canvas. The worker's pictures are still ones.
- **Whoever is called from, and whoever answers, must be somewhere.** A tail that went out of the picture by the button was the player's own voice. It goes down in a hole now.
- **The leaves go behind a balloon.** One on a letter makes another word of it, and with reduced motion it stays there. `cut` in `page/where.ts` is the balloon as `words.ts` paints it, and a test compares the two.
- **Its painters have a file of their own for a page without workers** (`painted` in `vite.config.ts`). In `page`, which every talk fetches, they would bring `way` along to every level.
- **Loki's looks are in the viking's place** in a talk, and begin with `l_`. What is between two of them is drawn too (`between`), eyes and all: a test paints the whole talk.
- **The house is told, and does not ask.** `render/loki.ts` and the crowd know nothing of the story. They know where somebody sits.
- Addresses: `?debug&talk&level=encore`, with `&x=150` (the chairs), `&last&x=236` (two pieces of Loki are off already) or `&homeward` (straight at the page). As to somebody for whom it is over: `?debug&new&cleared=ekeberg,nabolaget,encore&level=<id>`.

## The first page, and playing it all again

Order 158 ([ADR 0160](../../../docs/adr/0160-the-first-page.md) to [0162](../../../docs/adr/0162-somebody-answers.md)). Four pictures over a first visit, and «Igjen» on the card after the last show.

| Where | What it has |
|---|---|
| `page/opening.ts` | The order of it and nothing that is drawn: five beats (`board`, `lights`, `says`, `dive`, `morning`), what each lasts, what is shown at which step, what is heard |
| `page/first.ts` | The page in the document: when it is up, the two buttons, the keys, the sound, and that it has been told. `tells()` answers with the page or with null |
| `page/openpainter.ts` | Who paints it, in a worker of its own. The cheapest picture comes first |
| `page/high.ts`, `page/town.ts`, `page/ledge.ts` | Where everything stands, upright and on its side; Oslo seen from the top of Barcode; the ledge, the board, the two of them |
| `start()` in `main.ts` | Who gets it, and how long the game waits: half a second after the level could have begun. Since order 159 also, once, whoever has progress and nothing of the story, over the map; he is set down by Langkaia ([ADR 0167](../../../docs/adr/0167-whoever-was-here-before.md)) |
| `retold()`, `retell()` in `raven/story.ts` | That it has been over once (`viking.again`), and what *Again* takes away |
| `page/retell.ts` | The button on the card, the keys while it is there, and what comes after the press |
| `below` in `levels/langkaia.ts`, `KIN` and `below()` in `raven/raven.ts`, `BELOW` in `raven/word.ts` | The answer at the first flag |

**Keep in mind**

- **The page must not import anything of the game's.** It has to be here before the level is. `first` and `firstpainted` in `vite.config.ts` are its two files. Look at what a first visit fetches when either is touched.
- **The level takes no step while it is up.** It is made ready beneath, and its first step is the one after the page has gone. So no run file, no clock and no ghost knows of it.
- **A press is never lost** but in a picture's first fifth of a second (`HIS`), where it was meant for the one before. While the lights come, and while he goes, it is kept and makes the rest go five times as fast (`HURRY`).
- **The lights are two whole pictures and a number for each pixel** (`when` in `town.ts`): what is lit when. It costs one painting and not a hundred.
- **The one who will go** is to the left, thin and with his crest up, and does all that is done in the four pictures: he moves the piece, he speaks, he goes. Ours answers only with his eye.
- **The card after the last picture has nothing on it** but its name and the buttons, the one time they go home (`still` in `raven/home.ts`, `quietCard`; order 159, [ADR 0163](../../../docs/adr/0163-nothing-after-the-end.md)).
- **Nothing is taken away by *Again*** before the page has been turned or passed. `raven/story.test.ts` fills every key the code has, and whatever is not the story's must come out as it went in.
- **The page wakes the sound with a key event of its own** («Unidentified»). Whatever listens for keys underneath must let it by.
- **What answers from below is not drawn as a part of the raven.** He may be out of the picture, and have flown, while the word is still there (`deep` in `raven/raven.ts`).
- **With `?debug` nothing is written,** and `again.begun` holds for that page alone.
- Addresses: `?debug&new&first&level=langkaia` (the page, as a first visit has it) and `?debug&new&again&level=langkaia` (Langkaia in the second telling; with `&x=930` just before the flag).

## No hole he cannot get out of

Order 152 ([ADR 0142](../../../docs/adr/0142-no-hole-he-cannot-get-out-of.md)). When a level's map is changed, `levels/out.test.ts` asks again whether he gets out of every place he can come to, and then wants the map's new number. To look at a level by itself:
`cd tools/review && FEEL=snappy ROUTES=snappy bun ways.ts levels=<id>`. It tells where plain tries seldom take him from, and `TRAP` where most of those who have no plan are still there after twenty seconds.

## Something to play with

Order 134 ([ADR 0113](../../../docs/adr/0113-something-to-play-with.md)). Along the rides, where he stands still for seconds, things of the place hang so that he comes through them, and each sounds a note. The kit is
`alive/chimes.ts`; a level's rows are in `levels/<level>Chimes.ts`, which its own file imports. `stepChimes` reads the play after each step (in `feel`'s `step`) and writes nothing of it. `?debug&unplayed` leaves it all out.

**What a row is.** A `ride` (hung at his chest along the way of a carrier), a `lift` (to the one side and the other of a shaft) or a `hop` (one over the other where the ground stands still). It has an instrument, a look, the things
with a note each, a cord, and the phrase the place plays back.

**How to add one.**

1. **One sentence first** (ADR 0112): what does this place have hanging about that would ring? Then look at what a sound already means there. At Rådhuset a bell is a ledge that moves.
2. **Find the room.** The test says what is in the way (`kept`, `haunts`): two tiles from what he uses, reads or makes a detour for, nine pixels from a coin, no enemy where he stands. What is left between the coins is often
   less than you think: at Akerselva three logs of seven had room.
3. **Space it on paper.** A beat of the score is 36 steps. Pixels a step times 36 is a beat along the way: 16 on a log, 65 on a train, 72 on the ferry. The theme's notes are on beats 0, 1, 2.5, 3, 4, 5.5 and 6. On a slow ride take fewer
   notes, not closer ones: two things nearer than his own width (10 px) ring as one. Where the carrier eases, let the tune slow with it.
4. **His feet need room too.** On a ride a step or two should reach the next and the last. If they are all behind him after a second he has nothing to do but listen.
5. **Never a hop on what moves sideways.** He goes along with it since order 148, but these were hung for feet, and a hop there is a gamble on a narrow ride. Hang nothing just over his head there either.
6. **Draw it by its outline**, 3 to 9 px wide and larger the deeper its note. Grey iron, birch, glass, enamel: not gold, not the paint's yellow, not a warning's red. A dark thing on a dark hill is not seen: the glass floats were drawn
   twice.
7. **The cord is a thing too.** It goes nine pixels over a coin or six under it, and it is not tied to a ledge's top corner: tie it eight pixels down, or the ledge is harder to see.
8. **Give it three strengths**: rung by his feet (with a click, a knock), brushed as he is carried by (softer, less on top), far away (the tone alone). Then put them in their place with `TRIM`, by `shortLoudness`, not by ear alone.
9. **Look at where he is when the place answers.** On a long ride the row is behind him by then, and a sound without a sign is not allowed: let what carries him show it (`answered`; the passengers' heads at Stortinget, the ferry's rings).

**What the test holds** (`alive/chimes.test.ts`): all of the above for every thing, in both bodies, on every carrier that goes there, standing in front, in the middle and at the back; and that the proof fails when one is moved over the
water, out of reach, on to a coin or to a flag.

## Keeping him moving

Order 148 ([ADR 0129](../../../docs/adr/0129-a-jump-keeps-its-speed.md), [ADR 0130](../../../docs/adr/0130-rides-that-wait-for-him.md)); tried behind an address first, in order 144 ([ADR 0123](../../../docs/adr/0123-a-trial-behind-an-address.md)).

**The jump, in every level** (`Feel.keep`, `packages/pixelkit/src/keep.ts`). `his()` in `game/play.ts` gives it to whichever body a play is made with, and that is the only place: the kit's `CLASSIC` and `SNAPPY` do not have it. `stepBody` calls it once a step, before he moves across, and `dashStep` as a dash's step begins.

- On his feet it notes what carries him and how fast that has gone in the last eight steps.
- In the air, over what he left, he moves by just what it moves, also when it stops or turns.
- Past its edge he has its speed, less 8 % a step (`FADE`), and 0.15 px less for each step he steers against it (`AGAINST`).
- A wall takes it, a landing takes it, and being put somewhere else (a flag, a cannon) takes it. Only sideways.
- Two rides alike in one place (a chairlift's chairs passing): he follows the one that goes on as his did.

What it asks of a level: straight up off anything that moves he lands on it again (`game/keeps.test.ts`, every ride in every level). A coin over a ride is taken from a little before it, not from right under it. Forward with a ride at 2 px a step a leap at a run takes him 95 px over the ground, not 64.
A route's `jump(0)` off a ride goes along with it, and one that wants to stay under something leans back (`under` in `levels.test.ts`). The search for what he can reach (`game/reach.ts`) gives him the ride's greatest speed over all of its way.

**Rides that wait for him** (`levels/waits.ts`; Rådhuset's in `levels/radhusetRides.ts`; through `LevelDef.grounds`). There is one trick: a thing's clock is the step plus its `offset`, so a ride that waits is an `offset` that goes down by one each step, and a bell that comes is an `offset` that makes its beat begin now. `carrierAt`,
`timedPhase`, the cues and the warnings then need to know nothing. What each does is worked out from where he is and what he last stood on, and lies in the play's state (`Waits`): the same presses give the same run, and a play can be copied. The level's rides are module data, so `restore(p)` (`Grounds.put`) lays a run's state on them: `stepPlay` does it
as a step begins, and whoever asks where a ride is between two steps of different runs has to do it first.

| What, in Rådhuset | When it comes | When it goes |
|---|---|---|
| The ferry, the lift | he is on that side: it waits there, or turns round if it is empty and on its way from him | 31 steps after his foot is on it, all of them warned; at the other end it stands till he is off |
| The bell on its rod | he is on the bells below it: it waits at the tower's end. Empty, it swings to its end before it comes back | the same |
| The bells in a row | the next one is there while he is on the one before; the first of a row while he is on his way to it | its two seconds, and its second of warning, begin as he lands |
| The clock's hand | from the third bell from the top the hands go at double pace until a tip is 90 steps past the bottom | at its own pace, as soon as he is on it |

**What waits looks as if it waits** (`carrier` in `radhusetRides.ts`): the ferry is made fast to a bollard and her funnel smokes, the bell on its rod is tied to the tower, the clock's hand ticks once a second. The rope is let go in the step he comes aboard. All of it keeps the yellow edge, for he can step on it; the rope, the bollards and the smoke have none.

**Where a ride was some time ago:** `stepThen(then, t, held)`. The rings from the ferry's funnel ask it, for they are drawn from where she was when the note rang.

**The tower is a dance with a rest in it:** four bells up, the ride across on the big bell's rod with nothing to press, six bells up. Each bell gives him three seconds.

**A level that wants it next:** its rides in `<level>Rides.ts`, `waits({ carriers, timed, rides, rows })` as its `grounds`, what makes them look as if they wait, the proved way timed anew, and the careless player counted ([ADR 0131](../../../docs/adr/0131-how-much-harder-or-easier.md)). `waits.ts` then needs a file of its own in `vite.config.ts`.

## In the hand

Order 21 (ADR 0043). On a touch screen (`(pointer: coarse)`; `?debug&touch` to look at one without it) the phone's
screen is the game's. The rules, each checked by `tools/glance/hand.ts` at 360 x 640, 390 x 844, 430 x 932, 844 x 390
and 932 x 430 at a pixel ratio of 3 (`tools/review/o21/`), and where a test can hold it, by a test:

1. **The game gets the screen.** Upright the picture gets at least 62 % of the height, on its side at least 78 %:
   nothing solid lies under it, and while a level is on (under 1024 x 600) the bar is the run alone (runes, clock,
   hearts, lives, skilling, and since order 85 the pause where the sound was), two rows upright, one thin row on its side. The name, the
   site's links and the gold count fold away (body class `playing`) and are whole again on a card; since order 85 the map's bar is folded
   too (the runes, the lives, the gold, the sound) but under the opening card, and over a level's card the bar holds what the map's does
   with the links (no clock, hearts or skilling: the card says them) upright. On its side since order 97 (ADR 0079, #212) the bar over a
   level's card is as in play, its one thin row with the clock, the hearts and the skilling, the sound at its end in the pause's place,
   and the links folded as on the map (`pad.frame` keeps `playing`; the bar's model knows it).
2. **The help line is for keyboards.** Played by touch it never names a key; it says only what changed (the pole,
   the shield, the sledge mounted or left) in the pad's words, for five seconds, in at most two lines at 360 wide,
   under the bar or just over the pad, wherever it covers neither him nor the ground ahead (`pad.test.ts`). Since order 97 (ADR 0079,
   #294) its words follow the last thing he played with, not the screen: the kind of the press a step took (`stepped` in
   `render/light.ts`): a key, the keys' words; the pad, its notes; a gamepad, a gamepad's own words (`game/gamepad.ts`: the stick or the
   cross, A, B or RB, down), back on the line for five seconds when it changes. The pause card's keys follow it too.
3. **The banner does not sit on the game.** A place's name shows on arrival and goes; it stands where it always stood
   or right under the bar, and if both would cover him, an enemy, something thrown or something to take, it has gone. At the first visit it
   waits until the story's opening card has gone, then shows its full time (order 42: it came up under the card); the pad is hidden while that
   card is up (on a short phone its button lay under the pad; hidden by the style sheet, not turned off, so the camera keeps its room).
4. **Buttons fit thumbs.** Every target at least 56 x 56 CSS pixels with 8 between, inside the safe areas: the bar's
   buttons and links (their look at the top of the target), the cards' buttons, the pad's controls. Left and right
   are one wide pad in the bottom left corner that a thumb slides across; jump the biggest and lowest, in the bottom
   right corner; the dash to its left a little higher; one slot for up and down (Go in at a door, Sit at a bench,
   Shield, Duck on the sledge; Go in dimmed with nothing to do), over the move pad upright and over the jump on its
   side (with the pad mirrored, over the move pad on its side too: order 102, ADR 0084, #347). A control with nothing to do now is dimmed, never taken away (`pad.test.ts`).
5. **A button answers the thumb.** Pressed shows in the event that pressed it, darker with a white ring inside its edge (order 41: it
   went white, and over snow or white marble it and its word were gone), and the half of the move pad held has its own ring; a control
   with nothing to do now is fainter and its edge broken in dashes, as an empty rune slot's is; every word on the pad has a dark halo; a
   second finger never cancels the first; lifting one never lets go of the other's; turning the screen, losing focus
   or hiding the page lets go of everything (`pad.test.ts`, synthetic pointer events). Since order 87 a finger that slides off no longer
   lets go at once: the thumb's rules are item 15.
6. **The pad does not hide the game.** The buttons are see-through; he stands at most two thirds of the way down the
   screen above the pad's bottom row, and he, the two tiles under him and six ahead are never under a button: where
   they would be (near a level's ends) the camera eases up from a tile and a half before, for the ground ahead either way
   (order 37: so a turn does not jump it where a notch has pushed a button in) (`game/frame.ts`; `frame.test.ts` along every
   route at the five sizes, pixel ratios 2, 2.625 and 3, without a notch, with one on both sides and with one on either side:
   the camera never moves more than 24 px in a frame beyond where it would go without the buttons; since order 75 it eases up or down
   no more than 24 px in a frame at all, `MOST`: upright at Holmenkollen the level's floor drops for a one-tile gap and rises past the
   gully the cannon throws him over, and the ease's first frame went 26 to 30 px; the test walks the snappy body too). A speech bubble keeps off
   the screen's safe sides as the buttons do (the kit's `safeSides`, set by the pad). On the line map the boards under the stations, as far
   down as the lowest hangs, are kept clear of the pad's bottom row (the move pad, the jump) across the whole view, the same lift everywhere on
   the flat deck (order 42: order 41's lower rows came close to them on a phone on its side), stopping where the stations' doors would go
   under the bar (on a short phone on its side the map's bar is tall, and the stations come first), and at the line's start a board stands
   clear of a notch on the left; the raised slot over the jump on its side stands over the deck itself, and the boards pass under it at the screen's edge
   as the stations do (`levels/kart.test.ts`).
7. **Nothing else moves the page** while a level is on: no panning, zooming, double-tap, selection or callout, no
   300 ms delay. A card scrolls if it must and never goes under the bar; with a mouse too, in a window as narrow as a
   phone, where the header wraps its runes to two rows (order 31: the page's camera gives the header's height to CSS
   as `--bar` every frame, and the game's own cards read it). Its foot is 10 px over the screen's, or off the home bar's strip where that is
   higher (order 42: on a phone on its side the opening card's button and the maze's level list reached 11 px into it); so is the maze's
   list's and card's on the maze's own page. On a short screen (a phone on its side) the opening card is wider, clear of a notch,
   and its words scroll inside it under a hairline while its button stays at its foot, always in reach (order 50: it stood under
   the card's fold). Upright on a short phone (700 px tall or less) its button keeps to its foot the same way, without the hairline,
   so a card that fits draws exactly as before and one that scrolls (360 x 640 with a notch and a home bar: 2 px) keeps its button in
   reach (order 51). Since order 57 every card in this page and on the maze's own is a panel in the game's grain (square, an edge two
   pixels of the ink, a bevel lit top and left, shaded foot and right), drawn as inset shadows inside its own border box, so nothing in it
   moves (ADR 0015 amended); the front page keeps the kit's card.
8. **Turning the phone** lets go of every finger, lays everything out again, and the level goes on.
9. **The buttons are furniture**: see-through, none of the roles' colours, nothing moving by itself (`pad.test.ts` reads the pad's
   styles). Greys and white until order 87; since then the bar's night-blue board, its ink and its cream (item 15).
10. **The upright frame is filled** (order 45, ADR 0043 amended). On a phone held upright the view is 216 art pixels wide or more (240 until
   order 84) and two and a half times as tall (235 x 508 at 390 x 844 and a pixel ratio of 3; 294 x 634 until order 84); he stands two thirds of the way down above the pad (0.60 of the screen), and
   the screen is shared alike in every level that walks a street: about 40 % sky, a strip of far view and street, 45 % ground. Where he stands is
   as before; what fills it is drawing, on an upright screen only (`alive/upright.ts`): the level's tall sky holds what its sky would (`art.sky`:
   the air thickening toward the horizon, high streaks, small far clouds, a winter's grey cover, stars thinning toward the horizon, the northern
   lights' curtains where the night has them, far birds, a plane's trail; nothing new moves with reduced motion; nothing near the warning red, the
   paint or a role's colours), and under the ground its body goes on down into the level's own dark (`art.under`: a fixed depth under the surface
   wherever the ground runs unbroken to the map's foot, never under a pit, a tower's face or a ledge; in layers, with stones, roots or an old pipe
   in it), so it never reads as somewhere to go and the pad's buttons stand on dark ground. And the far layers rise with him upright as on a wide
   screen (`climbed` reckons the view they are drawn for, `FAR_VIEW_H` high round him), so from walls and towers the landmarks stand at his eye.
   **Since order 46** (ADR 0043 amended) the ground goes down in its own material's tones, not into a near-black (snow to packed blue-grey snow
   and then rock, earth to dark wet earth, stone to its shaded courses, marble to its shadowed grey, water to its deep teal with its depth
   strips; a pit's foot keeps the dark), and its layers' lines show from the first; the sky reaches its horizon's colour at his row, where the
   far view stands (the kit's `drawSky` takes the row; the page hands it upright). Every level but Nordmarka (its dark is its idea) and
   Stortinget (under the ground) and the maps has its sky or its ground filled; Ekeberg's fjord far below the viewpoint has its islands, a
   ferry's wake held still and the far shore, Gamlebyen's harbour its depth strips and a mooring, the encore's water mirror the stage upside
   down, faintly, all drawn only upright. `render/upright.test.ts` holds that no band of one flat colour takes more than a fifth of the screen
   under the bar upright, over his head or under his feet, in any level under its own sky and by day (none named since order 46), and the
   colours.
   **Since order 58** (ADR 0043 amended): fair-weather clouds high over him by day and lit from below at evening (`near`, each level's own by
   its `seed`; none at night); snow falling behind the lane upright wherever the sky snows (`snowBehind`, from feel's hook in the street's
   backdrop pass, so it never hides what he meets; still with reduced motion but for the camera; the kit's snow in front as before); a few
   stars under Nordmarka's dark (the dark as dark as before); under Østensjøvannet's lake its old mud past the map's foot, where the kit's
   repeated bed read as deep water; under Gamlebyen's old town the medieval town's layer (a buried course of fieldstones, a pile); and the
   test holds each place filled at what is now true, counting every plain row there, not only the longest run (`HELD`, `HELD_AT`).

11. **The camera holds its height over a jump** (order 78, ADR 0043 amended). In the air the camera keeps the height he left the ground
   from while he is within a window a third of the view tall over it (the kit's `steady`): a plain jump moves the view not at all
   upright and 5 px on its side (39 before), where the pad's room asks for the ground ahead of a falling man; above the window it
   follows him, the window dragged along; below his take-off at once; on landing it eases to him as it always did. Upright and on its
   side, both bodies; the pad's room (item 6) is made after it, and `frame.test.ts` walks it so.
12. **A press is not lost** (order 78, ADR 0059 amended; no body's number changes). A dash pressed while it cannot happen (its rest,
   spent in the air, the shield coming up) is kept as long as the body keeps a jump (6 steps classic, 8 snappy); a jump pressed in a
   dash is made on the step it ends, and pressed in its last three steps on the ground (or with a jump in the air) ends it and jumps at
   once. The shield is held, and keeps itself. **Paused** by Escape or P, or the page going out of sight: the game stops, its sound is
   held (since order 79 the music and the bed go down over 0.3 s first, and Resume brings them back where they were), a card says so
   (Resume, To the map). Since order 85 (ADR 0067) a pause button in the bar (item 14).
   **An error does not freeze the page**: the loop goes on, and a card offers the level again or the map.
13. **The camera leads him, and keeps what can reach him in view** (order 84, ADR 0066; `alive/lead.ts`). The kit's camera aims 22 px
   ahead in the way he faces and eases with a time constant of 130 ms, so at a full run it lagged its own lead away (6 px ahead) and a
   turn moved its aim 44 px in a step. The page's lead turns over 18 steps (0.3 s) and grows with his speed: 46 px ahead at a full run,
   22 standing. Then anything that can reach him within a second (a thrower in its reach, anything that moves at its speed and his
   run), with him, is kept wholly in view where both fit, eased in before it must be; his middle never nearer the view's side than 8 px.
   Since order 95 (ADR 0077) a mover counts his motion toward it in the last step (his run, and what carries him: a belt, a cart), not
   his full run because he faces it, so standing facing a walker far off the view does not lean; and while a threat is only easing in
   his middle keeps 16 px from the side (`EASY`), the 8 px only once the threat must be all there. A level can keep a height clear of
   the bar (`LevelDef.above`, `lookUp` in `alive/arena.ts`): Frognerseteren's dragon heads on a phone on its side, the camera looking up
   as much as it takes (a quarter of the view at most), eased in and out over four tiles.
   **What the camera is given does not jump** (order 138). Its own way of following, 130 ms, is as it was; but a jerk came of what it was
   told to go after. So how fast he goes is taken at once when it grows and let go softly (`movedBy`: a belt takes him one pixel, then two), the
   view comes to a threat over 60 ms and leaves it over 30 (`TUG_MS`), and a level's `floor`, which goes down a step at a column, is come to as the camera eases
   (`floorAt` in `alive/rise.ts`), the sledge's lead over a tenth of a second as he sits down (`seated`), and a boss's frame over twelve
   steps of its entrance (`setOut`). What can reach him is seen as early as before or earlier (in Korketrekkeren a step later).
   A thrower the view cannot show (the longest reach and a second of his run is wider than an upright view) has its edge arrow while it
   could throw at him within a second. Held along every level's route on three phones upright (`game/frame.test.ts`). The kit's camera
   is unchanged: the front page and the maze lead as they did.
14. **The bar, the cards and the pause in the game's own hand** (order 85, ADR 0067). The bar is a board in the night-blue of the plates
   the game draws its place names on, with pixel edges (a lit line at its top, a shade and an ink line at its foot, a hard shadow); the
   runes in it in pixels (a well when empty, a gold tile when lit, a pixel tick), the hearts 21 x 21 CSS px (three an art pixel; two on a
   small phone on its side), the counts in the cream, its buttons square plates with pixel icons. **The pause**: in a level the bar's
   button where the restart stood (on a phone at the run's end, where the sound stood), 56 x 56 on a phone. A press pauses and the
   button turns to a play arrow ("Resume"); the card: Resume (first, focused), Start again, To the map, the sound; upright a column. A
   press on Resume (the card's or the bar's) goes on after a beat of a third of a second, the world still; never at once when the page
   comes back. R starts again at once on a keyboard, also while paused; M turns the sound. **The cards** (a level's end, the endings,
   Game over, the pause, a broken step, the loading board, the opening card) are boards of the same hand with the same buttons, the
   main one in the cream; the maze's own cards keep the cream. Every word on its plate reads at 4.5 to 1 or more and none in the bar or a
   card is under 13 px but the phone's site links (11 px, shown over a card only) (`render/contrast.test.ts`). The whole look is one
   section at the end of `styles.css`.
15. **The pad under the thumb** (order 87, ADR 0069; `render/pad.ts`). Forgiving where the thumb drifts, strict where it only passes
   over, the same in CSS px on every phone:
   - A finger takes the control it lands on; on none but within 24 px of the move pad (`CATCH`), the move pad (a near miss walks, it
     does not send him to where it landed).
   - The move pad: where a thumb lands, left of its middle left, right of it right, and within 10 px of the middle (`DEAD`, a 20 px band,
     drawn as a groove) neither. It keeps its thumb wherever it drifts until the thumb is more than 128 px outside it (`SLACK`); back on it
     or within its catch it walks again, from the drawn middle.
   - **The middle follows the thumb** (order 97, ADR 0079, #297). From the landing on, each finger has its own middle, the drawn one
     at first, pulled along behind the thumb so it is never more than 24 px from it (`TRAIL`): the way he walks is the side of that
     middle the thumb is on, standing within 10 px of it. A thumb drifted anywhere, past the pad's end or up over the play, stands him with
     a slide back of 14 px and turns him with one of 35 (before: back across the drawn middle, 88 px from the end of an upright pad and
     148 from 60 px past it). Between a press of left and one of right the thumb has always moved more than the band's 20 px, so a
     resting, trembling thumb never flickers between them. The drawn halves say where a landing walks; the lit half says the way he
     walks now. Under `?debug`, `&thumb=0` gives every finger the drawn middle (order 87's rule), `&trail=<px>` another trail.
   - A button keeps its thumb within 32 px of it (`HOLD`): a thumb rolling off Jump at the top of a jump does not cut it.
   - Dash and Jump are one pair: a thumb slid 16 px inside the other (`DEEP`) presses it and lets go of the first; a graze presses
     nothing. Nothing else slides: the slot (Go in, Sit, Shield, Duck) is pressed only by a finger that lands on it.
   - Every release as before, and the lift heard on the window too.
   - **Mirrored** (order 97, ADR 0079, #295): the map's control under the body's (`#walk`: "Walk: left thumb" or "Walk: right thumb",
     on a touch screen alone; remembered as `viking.walk`, `?walk=right` sets it) puts the move pad under the right thumb and Jump and
     Dash under the left, each control turned over the middle of the safe width (`padLayout(w, h, safe, true)`): its size and its own
     edge's distance kept. Every rule above reads only the rects, so it is the same mirrored.
   - **The look** is the bar's (item 14), see-through: square plates of the board at 34 %, an edge of the ink, lit top and left in the
     cream, all one pad pixel (two CSS px made whole device pixels) wide; pixel arrows and the pad's words in pixel capitals (3 x 5) in
     the cream with an ink line round them, on one line at three CSS px a cell where it fits, else at two (since order 97: "Go in" and
     "Gå inn" one line at two, not a stack of two at three), and in two lines only where one will not fit at two ("Sett deg"); pressed,
     darker with a cream ring and the lit line at the foot; on the move pad the held half, or the middle when a thumb rests there. A new
     word on the pad needs its letters in `LETTERS` (`pad.test.ts` says which). The targets are as before.

## Nothing in the way

Order 92 (ADR 0074). Every state that holds him or a press, what he can do in it, what cuts it short and from which step, what a press in it
does, and how long it is. A press is **taken** (made in that step), **kept** (made on his first step of his own after), or **swallowed** (lost,
and why). Lengths in steps of a sixtieth of a second; "Before" is order 91's, measured from the code and a stepped run
(`tools/review/o92/before.md`). `game/locks.test.ts` reads every backticked name and number in this table and holds it to the code: a
constant, or a run stepped in the test (the knock's flight). The bodies: classic (the front page's) and snappy (the page's own).

| State | What he can do | What cuts it short, from which step | A press in it | Before | Now |
|---|---|---|---|---|---|
| The dash | nothing but the dash; it goes on its way | a jump in its last 3 steps on the ground, or with a jump in the air left (`DASH_CANCEL` 3); snappy since order 97: on moving ground as on still ground (a carrier's top within `DECK` 2 px of his feet, and he is put on it) | a jump: kept to its end and made in the step after it, or taken in its last 3; a dash: kept for the body's buffer. Before order 97 a jump kept on a raft or a lift came a step later, or (the raft risen a pixel in the dash) not at all; the classic body as before. Both bodies since order 98 (#341): a dash that ends with his feet up to `SETTLE` 2 px inside moving ground (a raft risen under him as he dashed level) ends on its top, as one over still ground ends level on it, and he lands there the next step; before, he fell through it into the water, a jump kept with it too (the classic body's jump kept on a bobbing raft now comes a step after the dash, as on a raft going across) | 10 classic, 8 snappy | `CLASSIC.dash.steps` 10, `SNAPPY.dash.steps` 8 |
| Between two dashes | everything; a dash waits | nothing | a dash: kept for the buffer (`CLASSIC.jump.bufferSteps` 6, `SNAPPY.jump.bufferSteps` 8) | 24 | `DASH_REST` 24 |
| The shield coming up | turn it | down let go; snappy: a jump, or a dash that can go, from its first step | snappy (since order 92): a jump drops it and is taken; a dash drops it and is taken if the pole is his and rested, else swallowed and the shield holds. Classic: a jump swallowed while down is held, made if down is let go within `JUMP_KEPT` 6 steps; a dash swallowed (ADR 0032) | 6 | `RAISE` 6 |
| The shield up | turn it: snappy round in `SNAPPY.swing` 3 steps, classic 6 (the raise again) | the same | the same | as long as down is held; a turn 6 | as long as down is held |
| The shield tapped in the air (snappy, order 97) | everything: it is a press kept, not a hold | left, right, a jump (pressed, or kept by the body from the air), the dash (pressed, or kept), from its first step | down held at any step in the air is kept for the jump's keep; let go before he lands, it comes up on landing as if held, for its least time, then down; anything else pressed: taken in that step, the shield down. Held as he lands: the held stance above. Classic: dropped | down let go in the air: nothing on landing | kept `SNAPPY.jump.bufferSteps` 8 before landing; up on landing for `SNAPPY.tap` 12 steps (up from its 6th) |
| A bench | sit | left, right or a jump, in that step | left or right: taken (stands up and walks); a jump: taken; a dash: swallowed (he is sitting) | until a press | until a press |
| A hit | nothing for the hold (the loop not stepped), then his keys lean on the knock | nothing | in the hold: kept (the loop keeps it latched); in the knock: as in any jump | hold 4, then 22 classic, 17 snappy in the air | `HOLDS.hit` 4, then `knock.classic` 22, `knock.snappy` 17 |
| A stomp | nothing for the hold, then he bounces with his keys his | nothing | in the hold: kept; a jump held makes the bounce higher | 3 | `HOLDS.stomp` 3 |
| A cannon | nothing: loaded, then the world's throw | nothing | swallowed (the page holds him; the throw is the world's) | 20 | `LOAD_STEPS` 20 |
| A door | nothing: drawn to the door's middle, into it, the dark; then the next place opens and comes up out of the dark over `door.fadeIn` 16 steps (as after the mound), his keys his from its first | nothing | a jump in its last 7 steps: kept (snappy); anything else swallowed | 44, then until the place is ready (9 steps from the Pi; 30 to 40 into the maze with a slow network) | the viking page's `door.walk` 24 (`DOOR_WALK`), the next place's files asked for at the press; the front page's and the maze's `WALK_IN_STEPS` 44 |
| The arrival from the front page | nothing: the helmet comes down, the cape unrolls | a press of left, right, jump, up or the dash (a key, the pad or a game pad), from its first step: helmet and cape on at once, the helmet's landing heard and its dust | taken as his first, in that step (up at the door he came out of goes in again, as it would a step later) | 70, every press swallowed but a jump in its last 7 (snappy) | left alone `ARRIVE_STEPS` 70; a press ends it at once |
| The rune's flight | nothing: the rune flies to its slot, the flourish plays | a key, a tap on the game, the jump or the pad's, from step `FLIGHT_BEAT` 12: the card at once | in its first 12 steps swallowed (a jump from the run); after, it shows the card, and is used up there | 50, or the level's flourish (120 to 150), every press swallowed | left alone `FLIGHT_STEPS` 50 or the flourish (at Gamle Oslo 300, order 137: the sky he has won stands whole for three seconds, he looks up at it, and upright the card comes up under it, `LevelDef.skyEnd`); a press from step 12 |
| The card after a clear | read it, go to the map | its button at once; a key or (since order 92) a tap on the game after `CARD_GRACE` 24 | a key or a tap in its first 24 steps: swallowed (a jump from the run, the tap after the one that cut the flight) | goes by itself after 360; a tap at once | `CARD_AUTO` 360 |
| A fall into a pit or water | nothing | (none: no hold) | his next step is his own | 0 | 0 |
| A life lost | nothing (the loop held, the moment drawn) | any key or touch from step 8 | kept for his first step | 30 | `BEAT.steps` 30, cut from `BEAT.least` 8 |
| A boss met | nothing (the loop held, the plate) | any key or touch from step 12 | kept | 60 | `ENTRANCE.steps` 60, cut from `ENTRANCE.least` 12 |
| The talk panel | everything | (none: it holds nothing) | taken | 0 | 0 |
| The pause, resumed | nothing: the world still a beat | nothing | waits for the beat | 20 | `RESUME_BEAT` 20 |
| After a hit or a fall: the blink | everything (nothing hurts him) | (not a lock) | taken | 90 | `SAFE_STEPS` 90 |

## Jernhaugen, the maze

Order 36 (ADR 0056). The maze (`packages/maze`) runs inside this page at `#jernhaugen` and alone at maze.larshansen.dev; its rules are its
own (ADR 0007) and order 36 changed none of them. For anyone drawing in it:

1. **Him is the fjord's man**, from the kit's sheet (`pixelkit/him.ts`): the mound is seen from above with its walls' faces showing, so
   he stands on its floor as the walls stand (his feet at the foot of his six-pixel body), runs by the distance he covers, and carries a
   torch; his ghost is the same man, pale. Since order 37 he shows his back going up a corridor and his face coming down one (the kit's
   `himviews.ts`: the same box, letters and ramps, four run frames at the side run's rhythm), his side along one; which is a little
   sticky (`heading.ts`: the way he moves smoothed, his back or face past 60 degrees, his side under 30, as he was between), so a
   diagonal never flickers between two; he faces the way he goes sideways, his torch on that side; standing keeps the drawing.
2. **The mound is its own place** (`look.ts`, `figures.ts`): iron and a dark hill, no glamour, no neon, no paint. Every material a ramp
   of three to five tones of one hue, light from the top left, four variants a tile by a hash of its place; depth where the floor meets
   a wall (the face's lip lit, its foot in shadow, the wall's shadow on the floor below and to the right). A level's still layer is a
   grid of colours made once a level (`stillPixels`) and copied each frame; a figure is a frame of the kit's (`frame`) or a piece kept
   and copied. Since order 38 the raven is 10 x 13 (a hooked grey bill and a pale eye that
   can be found, its black lit in a blue-violet sheen off the slate; its head turns and blinks; kept as a piece a pose) and the
   mound-dweller one drawing with his face (two pale points of eyes in the dark of his hood that follow him, three frames; since order
   39 a peaked hood, the cloak in folds and one hand on his knee). Since order 57 the hill round the tunnels is the mound's own dark earth
   (`DEEP`, daylight colours the night's tint lands on a warm near-black, darker than the walls and the floor; clods, buried stones, pebbles,
   roots: `hillTile`), and it runs on past the map's edge to the screen's (`hillBlock`, made once a block and copied): there is no void
   round the map. Everything the scene draws over the night's pass is untinted, so a colour drawn there stands paler than the still layer's
   (the rotten floor's slabs, the gate, a groove, the stones). The torches' flames are three pixels with a white heart and a faint halo.
3. **The kit's read where the maze has the thing**: what hurts and moves (an adder) has the near-black line and the warning red round
   it; the walls' warning is the curse's rust-red line along them; what he takes (the rune key) is in the take-gold; the door on has its
   corners in the use cyan. Nothing harmless within 10 of the warning red or the curse's reds (`packages/maze/src/warning.test.ts`).
4. **Reduced motion**: nothing blinks or shakes (`reduced.test.ts`): a warning is steady, a tongue stays out, his breath and blink are idles.
5. **In the hand**: on a touch screen the help line says what a finger does, never a key (`helpFor`), and goes at his first move; the
   raven's words wrap at a narrow screen; the maze marks the page (`mz-touch`) for thumb-sized buttons; this page keeps its own touch
   styles in the mound, its header two rows upright.
6. **Checking**: `packages/maze/src/debug.ts` is both pages' stepped harness (`?debug&steps=N`, `bot=keys|pointer|finger`, `walk`,
   `at`, `records`, `ghost`, `levels`, `perf`, since order 37 `safe`; in this page also `walkin`, `out`, `after`), fetched only under
   `?debug` in both pages, `joins.test.ts` the joins between the maze and its pages, `reduced.test.ts` also the scene itself drawn
   through a curse, a level's end and its card (since order 37), `packages/maze/tools/runs.ts` the rules held step for step against
   another checkout.
7. **The way out** inside this page is Back where the way in made a history entry, and straight to where he came from (the line map,
   or the level whose door he took) where it did not (gone in while the page loaded) or Back does not answer (`game/wayout.ts`, order 37).

## The game's own letters

Order 91, ADR 0073. Every word the game draws in its world, and the bar's numbers and the cards' titles and buttons, is in one pixel
typeface drawn for it (`src/render/letters.ts`: 117 glyphs as bits, the last two Ð and ð for the ravens' Old Norse, order 147; `tools/letters.ts` draws the specimen, prints the glyphs as rows,
packs rows back). The hand that sets it is `src/render/lettering.ts`; both come in feel's file.

- **The face.** A capital seven pixels, the x-height five, descenders two, accents two rows over a capital (an eleven-row box); a
  one-pixel stroke; proportional; a pixel between letters, three for a space; a few pairs a pixel closer (`KERN`). The digits one width
  (four), so a clock does not move. Plain, a little carved: an A with a gable, cut corners, Å's ring a diamond on the gable, Ø's slash out
  of its bowl, I with bars, l with a foot, 1 with a flag. A character with no glyph is drawn as "?" and fails `render/letters.test.ts`,
  which reads every word the game can draw: add its glyph first.
- **Sizes.** A glyph pixel is a whole number of device pixels, never smoothed: for the world's words the least whole number whose
  capital is at least the bar's numbers' 11.66 CSS px (`cellOf`): 5 on a phone at 3 (the art pixel), 5 at 2.625 (the art pixel), 2 on a
  desktop at 1 (half of it), 4 on a small phone on its side at 2 (more than its 3: readable before the grid). Titles 1.6 times that
  (`titleCellOf`), a boss's name at least as large (`nameCellOf`). The bar's numbers' capitals 13 CSS px or more, the cards' titles 1.4
  times their buttons, the buttons 11.66 or more (`pageCellOf`). Nothing in the world is smaller than the bar's numbers.
- **Plates.** In the bar's hand: square, a glyph pixel's edge, the corners cut; never a rounded pill. A bubble: the speech role's white,
  the ink edge, 14 glyph pixels tall, 4 across each side to the words (`PLATE`). The place's name and a boss's: the role's dark plate,
  the bar's darkest blue as the edge, a lit line along the top, the name in the cream and the line in the bar's dim (a boss's line in its
  glamour). The hint: a glyph pixel of the use cyan round the bubble. The talk panel's words box: a bubble's plate.
- **Boards.** The sign paint at the world's cell, the board as wide as the words and 8; ten art pixels tall, or taller where a capital
  and a descender do not fit (`boardRowsOf`: 13 on the small phone on its side), grown up from its foot (down from its top under a
  station on the map). The textured board keeps its two planks.
- **The page's words** (`letterEl`, `letterCard`, all put on by `letterPage` from feel's file): an inline SVG of the letters in the
  element's own colour, the text kept at no size for a reader and a copy. The bar's numbers are hidden until the letters are on or known
  to be off (`html.typed`). Since order 102 (ADR 0084) every short label is in them: the bar's numbers, the cards' titles and buttons,
  the map's Feel and Walk, the site's name and its links, the mound's bar (way out, level, name, clock, best, curses). The site's name
  and the numbers at the bar's numbers' size (capitals 13 px or more), the rest at the buttons' (11.67 px or more), a glyph pixel a
  whole number of device pixels, each pair 4.5 to 1 or more (`render/contrast.test.ts`). A new label in `index.html` is lettered by
  adding its selector to `letterPage`, its characters to `render/letters.test.ts` and its colours to the contrast test.
- **What stays in the system font, and why (ADR 0084 point 5):** running text, which the browser wraps to a card or the screen and a
  reader's own size, and which is selected and copied: the cards' paragraphs, the pause's line, "How it ran"'s copied text and the help
  line. The loading board, up before feel's file brings the face (the first script has no room for it). The raven's talk in the mound
  and the maze's own page, which are `packages/maze`'s.
- **Drawn once, copied:** every line (with its plate) is painted into a canvas the first time it is drawn at a size and copied at whole
  device pixels after (`stamp`), at most 300 kept.
- **`?type=system`:** every word as before, byte for byte.

## Checking

`bun test` plays each level with a scripted player (`src/game/bot.ts`) using the real rules: each must be cleared with the single jump, raising every flag, without losing a heart, and taking at least 40 s (Nabolaget 80 s; 6 to 11 with the ski pole, Bygdøy with the shield it gives; ADR 0020); with the feather each bracteate is reached. Every level is held to the order's measure: 220 to 280 columns, 40 to 80 skilling, eight to twenty enemies, one brown cheese, one or two benches, two to four signs, no enemy at a flag or a bench, no thrower in reach of a flag, a bench or a sign, and no enemy's patrol within three tiles of where a route's jump over a pit or water takes off or lands (the jumps played from the routes; exceptions by name in the test). A search with the real `stepBody` (`src/game/reach.ts`), over a world where every moving thing is everywhere at once, every ledge on a beat is always there and every enemy and sheep is a trampoline all along its patrol, with the ski pole's dash, proves each bracteate cannot be reached without the feather; zones push as they do in the level, gusts searched blowing and calm; standing on moving ground he may drop through it, as he does when it moves away; the ten searches run side by side in workers. The same search keeps its graph (which spot leads to which, and which moves need the dash), and the tests look in it for dead ends: no spot he can get to with what he is sure to have (the single jump; the pole from Akerselva on) from which neither the rune nor a fall that puts him back can be reached, nor one from which the rune can only be reached by falling (Holmenkollen's goal is the hut at the top of the inrun). `rules.test.ts` tests hearts, lives, pits, benches, skilling, the enemies, the drum, the dash, zones and the troll on small made-up levels, and hazards, gusts, sheep on a knoll, the plough and the shield. The kit's own tests cover the rocking deck, the sinking pad and the oar bank (`deck.test.ts`). Bygdøy's promises (the deck's high end, a bundle going under, the oars' stair, the shield given and used, the passage under the loft where a careless walker is always hit and a shielded one never, the waits) are in `levels.test.ts`, as are Vigelandsparken's (the walls a statue is for, the courtyard's statue led, the slab on the boy's beat, the jets' waits, the ring throwers), Korketrekkeren's (no stopping on the sledge, the stair of ledges, ducking, the gap and its flag, every obstacle in view 1.2 s ahead through the real camera at four widths, the riding time) and Østensjøvannet's (the stones between the first pads, the stretches' crossing times, the heron, the diving gulls). Bjørvika's (the hooks a tile from landings four tiles wide or more, the waits, the net, the welder's beat, the riveters: a careless walker hit at most moments, a shielded one never, the gusts) and Gamlebyen's (stones that rise and stay and wait for him to move off, the two walls that close behind him, the guards that were statues, the tower, the archers, the serpent's quay and the route's three hits before the rune) are there too. The reach worker searches Gamlebyen with every stone risen and, from the start and every flag, with none (ADR 0028). `rules.test.ts` also tests the statue, the swan and the sea serpent (its ring and tell, the ball and the shield, the daze and the stomp, quicker tells, the tail, the hints, its neck in his way, Game over at it, reduced motion) on made-up levels. Screenshots come from the harness (`?debug&steps=N&keys=...`, `?debug&auto`, `tools/shots.ts`, `--size=390x844` for an upright phone). Against a built page `?debug&auto` still fetches the level, the route and the scripted player after the load event, where Firefox takes its picture, so shoot it with `--wait=30000`: the tool then opens the address in a frame of a small wrapper page whose load event it holds back until the page says its picture is drawn (since order 35), or that long. The deploy runs all four test suites before it publishes. The adversarial review's tools (the sloppy player, per-jump tries, boss strategies, waits) are in `tools/review/`, with their numbers before order 12, after it and after order 13, and line 2's in `tools/review/line2/`; the sloppy player holds the shield as it holds a direction, its edges off by ±k; with `hesitate=0.2` it also stands 0.5 to 1.5 s before one move in five (ADR 0029). `bun tools/facts.ts` writes the levels' numbers (columns, scripted clear, enemies, skilling, flags, benches) into `docs/games/LEVELS.html`. Since order 17 the tests also hold: from every column of the serpent's quay, the bench and the prow included, a shield held facing it sends its ball back; a life lost in a boss's fight puts him at its bench or a flag past it (all three bosses); the troll and the plough are not frozen by a raised shield; a jump pressed while the shield is up is kept; Bjørvika's jib girder, its traverse's beats and gust and its third rebar; Bygdøy's boat in the yard; Vigelandsparken's step by the Wheel; the lake's overlapping swans; Gamlebyen's varied stepping stones. The build fails if the first script is over 60 kB gzipped (ADR 0035). The review's sloppy player was made honest in order 17 (ADR 0034): its numbers before that are not comparable with later ones. Since order 18, `render/palette.test.ts` holds what colour says (above): every enemy look's colours from the enemy palette, eyes that shine, heads where he lands, every role's distances to every level's fields and to each other, the colour-blind table; and `game/card.test.ts` the card's flow. Since order 19 the palette test also holds his rim after dusk and the use cyan, and `render/feel.test.ts` holds what just happened: the rules step the same, step for step, with the answers attached (a staged hit with its hold, and every level's scripted route), at most forty particles from pools made once, reduced motion, every event's sound and the near ones apart, every thrower's wind-up and every change of mind in outline, and pads and bundles trembling half a second before they sink. Since order 20 it also holds the sledgers' lean before they set off (18 pixels or more of outline), Bjørvika's hooks' two clunks and two ding-dongs a swing, and one sound for a pair of statues turned between. `tools/glance/walk.ts` walks every level along its route, a picture every twenty columns, and `tools/glance/flat.py` marks the flat ones (ADR 0042); `tools/glance/perf.ts` measures a frame at many places at once. Since order 21, `render/pad.test.ts` holds the pad (every control's size, gap and safe area at five phone sizes with and without a notch; each finger followed on its own, through synthetic pointer events; the notes; the pad's colours) and `game/frame.test.ts` frames every level's scripted route at every phone size, as the page does, with him and the ground ahead never under a button; `tools/glance/hand.ts` takes a screen state at a phone's size and pixel ratio with a coarse pointer and measures what covers the picture, and `hand-table.ts` makes its tables. Since order 26, `alive/ground.test.ts` holds that every solid tile of every level is drawn from the textured set (but the named few that are not ground) and that every material keeps the band (three to five tones of one hue, its contrast below the figures'), and `render/palette.test.ts` that no new tone of a level's ground comes nearer a role than its ground did before. Since order 29, `levels/encore.test.ts` holds the encore: its stop absent from the map (and the map as it was) with any rune
missing and present with all; no rune, no total; the floor flat; every attack's tell at least as long as the shortest of the three
bosses' (60 steps) and seen that long in play; the scripted player's win and the sloppy player's on fresh seeds; the story's lines
above the encore's block byte for byte; Loki's colours (the enemy palette under the glamour, plain ones off every neon and role).
Since order 28, `alive/props.test.ts` holds that every level draws its lamp posts, railings, walls, doors and boats from the props kit (and none the kit's flat lamp post or panel door), that no prop is neon, that every prop material keeps the band, and that no level's props come nearer any role than its flat props did (or than 10); and `render/palette.test.ts` that the lane's ground keeps a band of its own (its saturation and the spread of its value by area, and every material's neighbouring pixels at most a sixth of the figures' contrast apart). Since order 30, `levels/lazy.test.ts` holds that only Langkaia can be drawn without `feel`'s file and that, there and on the bare map, every hook's thing and every solid tile is drawn plainly without it (ADR 0053); `render/reduced.test.ts` that nothing blinks with reduced motion (every clock-driven blink in the app and the kit held or named as an idle or a cycle; every boss at each of its moves, every ledge's warning and the map drawn with the clock running); and `levels/encore.test.ts` that the encore's stop glows after dark until seen and that its file is fetched ahead only with every rune.
Since order 31, `render/reduced.test.ts` no longer reads the source for blink idioms: it draws every level's scenery across the whole level and every thing in it as the scripted route finds it (each enemy of every kind, carriers, ledges, cannons, drums, flags, benches, sheep, skilling, cheese, what is thrown, what hurts, the bracteate, the rune, the paint), and the map, into a recording canvas at several steps of the clock with the world held, as a browser would (kept pieces and outlined shapes made once and copied), and holds what it records the same, but the world's own motion it names; and it holds the cards' CSS (every animation on a class the page sets only without reduced motion). `game/words.test.ts` holds that every word kept by language, in every module of the page and every level, has both languages with the same keys, lines and arguments (ADR 0016); `render/palette.test.ts` that under Nordmarka's dark the red outline stands at least as far off the forest's fields as by day; and `alive/props.test.ts` that the tram, the main gate at Vigelandsparken and the lit trail's poles at Korketrekkeren are drawn from the props kit.
Since order 32, `render/lights.test.ts` holds the lights after dark (ADR 0054, "Lights after dark" above) on a census of every scene (`render/lightcensus.ts`): each scene lights what its rows name, no light is dimmed by what is drawn after it, no pool lies under the tiles, the colours are off the neon and the roles but by name; `render/palette.test.ts` that over a level's own dark the red outline stands as far off what is next to it (the dark's own pixel, not its glow) as off the fields by day; `render/reduced.test.ts` the moving things and feel's drawing (above); and `alive/props.test.ts` the logs and the chairs.
Since order 35, `alive/figures.test.ts` holds that every kind any level uses (enemies, what they throw, bosses, carriers; the props in `alive/props.test.ts`) is listed for the figures' page and named in both languages; `render/warning.test.ts` that no light a level registers is within 10 of the warning red and any within 12 is named (Bjørvika's crane lights); and the reach searches run on as many workers as there are cores, the costliest first, each level's tests waiting only for its own (`game/reachlevel.ts`).
Since order 39, `render/reduced.test.ts` holds that every jumper's tell is one still mark at every step of it and at no other with reduced motion; `render/feel.test.ts` that every wind-up, turn and lean changes its outline with reduced motion too; `alive/thrown.test.ts` that what is thrown keeps a dark pixel between its outline and its glow after dusk. Since order 40, `alive/takes.test.ts` holds the line round what he takes after dusk (the pixels beside its shape and no others, in the level's dark, none by day, none round what cannot be taken) and `render/tells.test.ts` that no tell it names is smaller than its stated number of pixels.
Since order 42, `levels/lazy.test.ts` also holds that every level and the map draws its own carriers, ledges on a beat, cannons and drums (the
first script has no plain drawing of them), and `levels/kart.test.ts` that on a touch screen the map's boards keep clear of the pad's bottom
row and, at the line's start, of a notch, at 390 x 844, 844 x 390, 360 x 640 and 667 x 375, as the page frames the map (the lift it costs at
most 48 px, and never taking the stations' doors under the bar); `render/palette.test.ts` that a bubble is seen against every ground by its white
or its edge, `render/feel.test.ts` that the page gives its bubbles that edge, and the kit's `text.test.ts` that a bubble has none unless asked.
Since order 41, `render/palette.test.ts` also holds what is drawn over a level against every level's ground under every sky (the pad's
words at rest, pressed with its ring and dimmed with its dashes, read from the stylesheet; the place's name on its plate, the help line, a
bubble's words; the "!" and the edge arrow); `levels/kart.test.ts` that no two of the line map's boards meet at a phone's width or a
laptop's, with best times or without; `render/tells.test.ts` the four tells order 40 left; `alive/takes.test.ts` the rune's stone's rim.
Since order 38, `alive/frames.test.ts` holds that every flyer's beat is shapes (any two frames 8 pixels or more apart) and that in every level no two figures' silhouettes come within 12 pixels; `render/warning.test.ts` that the e-scooter's own colours stand 10 or more off the warning red and every role. `?debug&natural` draws every invader as its natural self, for a picture in place.
Since order 37, `game/frame.test.ts` holds the camera's ease with a notch too (on both sides and on either side) and `game/wayout.test.ts` the maze's way out on a stand-in history; `alive/figures.test.ts` that every state on the page of every figure has both languages; in the maze, `heading.test.ts` his drawings' stickiness and `reduced.test.ts` the scene itself; in the kit, `text.test.ts` that a bubble keeps off the safe sides. `?debug&safe=left|right|sides|upright` (or four numbers) pretends a notch and a home bar in both pages, and `?debug&live=<frames>` runs that many frames as the page runs them (the camera easing), which a stepped page, whose camera snaps, cannot show.
Since order 45, `render/upright.test.ts` holds the upright frame (drawn in workers, `render/uprightframe.ts`, `upright.worker.ts`): every level, the encore, at four places of its route framed by the page's own camera rule with the pad's buttons at 390 x 844 and 360 x 640 at a pixel ratio of 3, drawn as the page draws it upright (the sky and what the level adds, the far layers shifted, washed and tinted, the street's backdrop, the tiles and what lies under them), by day and under its own sky: no run of rows with detail on under 1 % of the row takes more than a fifth of the screen under the bar over his head or under his feet, and (order 96) all such rows over his head take 30 % or under, at night too; it prints beside it the rows empty to the eye (order 81's rule, `Flats.empty`) (three places were named until order 46 filled them; none is now); and what the upright sky and the band under the ground add stands 10 or more off the warning red, the paint and every role's colours under every sky.
Since order 33, `render/night.test.ts` holds Vålerenga's lane's dark, kept, against `drawNight` pixel by pixel at 48 places of the lane on a phone's and a desktop's screen (every pixel's fills in order, in a stand-in canvas that fills rectangles, paths and clips), and the lane's night still with reduced motion; `render/palette.test.ts` that the red outline reads under the lane's dark at least as well as under Nordmarka's trees; `render/warning.test.ts` and `alive/props.test.ts` that harmless things keep off the warning red (above); and `render/reduced.test.ts` the page's drawing after dusk, the rune's flight and the banner's fade.
Since order 146, `render/easy.test.ts` holds that what he can stand on is seen in front of whatever is drawn behind it, in every level ("What he can stand on has an edge"), and
`game/shots.test.ts` that Holmenkollen's kid under the jump throws. Since order 59, `tools/links.test.ts`
holds Lars's page (`docs/games/handbook/for-lars.md`): plain lines under 100 columns, every address a full link on its own line naming only
what the page reads; `tools/links.ts` opens each against a build (`docs/games/handbook/scripts/review.sh` runs it).
Since order 50, `alive/natural.test.ts` holds that no look's glow after dark changes colour within one state (its still frames, its moving frames) in any level it is met, on the census it already walks; `render/palette.test.ts` the same for every enemy, the troll and the bosses as the route finds them with the frames' clock running (and leaves what it noted and kept on its stand-in document behind it: `night.test.ts` failed after it in one process); `levels/encore.test.ts` that Loki's jaws glow in one colour as they come up, bite and sink. `tools/glance/glows.ts` lists every glow frame by frame, and every light a scene registers step by step.
