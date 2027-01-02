# The games: handover

Read this first if you are about to work on the front page game (`apps/landing`), Vikingfjorden
(`apps/viking`), the maze Jernhaugen (`packages/maze`, `apps/iron-maze`) or the shared kit
(`packages/pixelkit`). It says what exists, how it came to be, what was decided and not decided,
what is known to be weak, and how to work here without breaking things.

Written 2026-11-14 by Claude (the planning and reviewing session), for whoever comes next; brought up to
date by order 15's implementer on 15 November, by order 16's the same night, by order 17's the next day, by order 18's after that, by order 19's, by order 20's, by order 21's, by order 22's, by order 23's, by order 24's, by order 25's, by order 26's, by order 27's, by order 28's, by order 29's, by order 30's, by order 31's, by order 32's, by order 33's, by order 34's, by order 35's, by order 36's, by order 37's, by order 38's, by order 39's, by order 40's, by order 41's, by order 42's, by order 43's, by order 44's, by order 45's, by order 46's, by order 47's, by order 48's, by order 49's, by order 50's, by order 51's, by order 52's, by order 53's, by order 54's, by order 55's, by order 56's, by order 57's, by order 58's, by order 59's, by order 60's, by order 61's, by order 62's, by order 63's, by order 64's, by order 65's, by order 66's, by order 67's, by order 68's, by order 69's, by order 70's, by order 71's, by order 72's, by order 73's, by order 74's, by order 76's, by order 77's, by order 83's, and by order 85's. Keep it current: when something here stops being true,
change it in the same commit.

## Where to look for what

| You want | Read |
|---|---|
| What the code is and the rules of the game as built | [`apps/viking/docs/DESIGN.md`](../../apps/viking/docs/DESIGN.md), [`apps/viking/README.md`](../../apps/viking/README.md) |
| Why things are the way they are | the decision records in [`docs/adr/`](../adr/README.md) |
| The look: tiles, person, palette, voice | [`PLAN.md`](PLAN.md) §3 (style bible) and §4 (one person) |
| How to check anything on this Pi | [`PLAN.md`](PLAN.md) §9, and "Checking" below |
| What each implementer was told to build | [`orders/`](orders/), one file per order |
| The plan for line 2 (six more levels, VIKING) | [`PLAN-LINE-2.md`](PLAN-LINE-2.md) |
| The levels as built, with a screenshot of each | [`LEVELS.html`](LEVELS.html) (see the note below) |
| What the planner knew: what Lars said and chose, what is next, how to run a round, lessons, resources | [`handbook/`](handbook/README.md) |
| Where the game lags, aspect by aspect, against Silksong; what to work on next | [`aspects/`](aspects/README.md) (ADR 0060) |
| The story he is to follow (approved 30 December 2026; third version, to be read by Lars; two scenes of it drawn as still pictures behind an address by order 147, nothing in the game yet) | [`STORY.md`](STORY.md) and [ADR 0132](../adr/0132-the-raven-looks-for-his-brother.md); how it was tested, and its critique, in [`story/`](story/WORK.md) |
| Hosting and deploy | [`../../infra/README.md`](../../infra/README.md), [`../../CLAUDE.md`](../../CLAUDE.md) |

**About `LEVELS.html`.** It began as the plan (13 November) and was rewritten on 14 November to
describe the game as built: real screenshots (`shots/`), column counts, clear times, enemies and
rules read from the levels and their tests, and a last section on where the build left the plan.
The plan's hand-drawn sketches are in the file's git history. Its numbers (columns, scripted clear,
enemies, skilling, flags, benches) are written into the page's FACTS block by
`bun tools/facts.ts` in `apps/viking`: run it when a level changes. The words are by hand. The same
page is published as a private artifact on Lars's claude.ai account.

## Polish by aspects (since 11 December 2026)

Lars asked on 11 December for the game to be made polished on purpose, with Hollow Knight: Silksong as the bar, by first mapping
"aspects of a game" from established frameworks and finding where Vikingfjorden lags. The map is [`aspects/`](aspects/README.md):
36 aspects and 229 sub-aspects built from 146 frameworks, each with what excellent looks like and a rubric; the game scored on every
one with evidence, challenged by a red team; 103 gaps ranked. ADR 0060 makes it the way work is chosen.

- **Choose work from it.** Lars's own requests first; then the ranked gaps, impact over effort (the README groups them into rounds:
  heard and felt, the score, depth). A drawing round is measured against the look aspects (depth, a colour script, the hero's
  readability upright, animation), not "the plainest thing next".
- **Keep it true.** A round that changes an aspect says so in its hand-back with evidence; the lead moves the score in
  `aspects/state.md` and the README's table and re-ranks. The model changes only by a record amending ADR 0060.
- **What it found, short.** Drawing solid (nothing under 2.5); sound the weakest part (music 1, the mix 1.5: music in one scene of
  seventeen, audio unlocked only on pointerdown so an iPhone may stay silent); feel functional, not polished (no hold on the stomp,
  the camera bobs with every jump, a dash swallows a jump); depth thin (2.5); nobody has watched anyone play (playtesting 1.5).

## What exists

- **The front page** (`apps/landing`): a walk through Gamle Oslo with doors to the other apps. It
  is the reference for the look. The door at the top of the Opera is a secret and leads to the
  viking game; it is deliberately not in the header.
- **Vikingfjorden** (`apps/viking`, served at `/viking/`): a T-bane line map with two lines.
  Line 1 has ten levels, one per rune of LARS HANSEN: Langkaia, Akershus festning, Rådhuset,
  Slottet, Holmenkollen, Akerselva, Nordmarka, Stortinget, Ekeberg, Gamle Oslo (shown as Vålerenga from order 18
  to 33, as Gamle Oslo since order 34; its id is still `nabolaget`, ADR 0038, 0055). Each is 220 to 280
  columns with enemies, three hearts, lives, pits, benches, skilling, secrets and a gold bracteate.
  Two bosses: the troll in Nordmarka and the snow plough in Gamle Oslo. Clearing Holmenkollen gives
  the ski pole (a dash). With all ten runes the helmet turns gold. Line 2 (orange, VIKING, ADR 0025)
  leaves at Stortinget and opens when Gamle Oslo is cleared: Bygdøy (order 14) gives the shield (ADR
  0024); Vigelandsparken, Korketrekkeren (the sledge he cannot stop, ADR 0026) and Østensjøvannet came
  with order 15, Bjørvika (crane hooks) and Gamlebyen (the ruins that rise as he passes, ADR 0028; the sea
  serpent, ADR 0027) with order 16. All sixteen are built; with all six of line 2 the header's VIKING is gold,
  and with all sixteen the map gets a longship at anchor at the end of the line and lanterns (ADR 0030, 0031), and since order
  29 one more stop past it: the encore at Middelalderparken, where Loki is met once (ADR 0052). It is extra: no rune, no total.
  Since order 34 it has a tune of its own (ADR 0055).
- **Jernhaugen** (`packages/maze`; alone at maze.larshansen.dev through `apps/iron-maze`, and
  inside the viking game at `#jernhaugen`): seven maze levels. It is a bonus stop on the line and
  is never required. Clearing its level 3 gives the raven's feather (a double jump); all seven
  make it gold. The feather is what reaches the bracteates. Since order 36 (ADR 0056) it is drawn in the viking game's grain:
  him from the fjord's own sheet, the mound its own iron-bound place, the maze in the hand on a phone. Since order 37 he shows his back
  going up a corridor and his face coming down one.
- **The kit** (`packages/pixelkit`): everything the scenes share. Physics (two bodies since order 71: the classic one, the
  default, and the snappy one the viking game plays; ADR 0059), person, sky, palette,
  tile maps, doors, camera, carriers, flags, launchers, ledges on a beat, surfaces, zones,
  hazards, the dark, sounds, the debug harness.

## How it came to be

| When | What | Where |
|---|---|---|
| before 2026-11-10 | The front page rebuilt as the Gamle Oslo walk; a replacement front page built by mistake from a stale checkout and salvaged as `apps/viking` | PRs #45, #48; the story is in `CLAUDE.md` |
| 2026-11-10 | "Three games, one cloth": plan and orders 1 to 5. The kit extracted, the viking game and the maze rebuilt in the front page's style, the joins between the three | `PLAN.md`, `orders/01` to `05`, branch `games-same-cloth` |
| 2026-11-13 | Lars: make the games share style, art and physics; make the viking game ten levels on the theme "Oslo, and me"; make the maze much better and a bonus level without its music; keep the original. Plan page, orders 7 to 9, the level kit, the line map, three short levels, the maze bonus | `LEVELS.html`, `orders/07` to `09`, PR #49 |
| 2026-11-13 to 14 | Lars: build levels 4 to 10; each as good and long as a Mario level; enemies, lives, pits; a splash of Hollow Knight; "be a game designer, plan out something amazing; remember the pixel style from the front page". Order 10 in four batches | `orders/10`, PRs #50 (A: levels 4, 5), #51 (B: 6, 7), #52 (C: 8, 9, 10, ending), #53 (D: 1 to 3 lengthened) |
| 2026-11-14 | Lars gives the personal details: the school banner, home, Kruttverket. This handover and the decision records | branch `personal-touches` |
| 2026-11-14 | An adversarial review plays every level with a sloppy scripted player (`reviews/2026-11-14-adversarial.md`); order 12 fixes what it found about rules, fairness, pacing, the joins and the engineering | `orders/12-make-it-fair.md`, branch `make-it-fair`, PR #57 |
| 2026-11-14 | Order 13: the look (flat areas, trams, the banner, the night, upright phones, the bosses' bubbles), every line of text read again, and the last unfair places by the sloppy player's numbers | `orders/13-look-and-words.md`, branch `look-and-words`, PR #58 |
| 2026-11-14 | Lars asks for more levels; the planner plans line 2. Order 14, its groundwork: line 2 on the map, sixteen runes, the shield, the rocking deck, the sinking pad and the oar bank, and Bygdøy | `PLAN-LINE-2.md`, `orders/14-line-2-groundwork.md`, PR #59 |
| 2026-11-14 to 15 | Order 15: Bygdøy's gull and the passage under the loft; Vigelandsparken (statues), Korketrekkeren (the sledge), Østensjøvannet (swans and lily pads); a level's own rules (`LevelDef.rules`) | `orders/15-three-stations.md`, PR #60 |
| 2026-11-15 | Order 16: the sledge's help line, the lake's sunrise, a hesitating player (and the lake eased for it); Bjørvika (hooks), Gamlebyen (rising ruins), the sea serpent; the end of line 2 | `orders/16-the-last-two.md`, branch `the-last-two` |
| 2026-11-15 | An adversarial review of line 2 (`reviews/2026-11-15-line-2.md`); order 17 makes it good: the serpent's fight and ending, a lost life at a boss, what line 2 teaches and gives made visible, each level asking more of its idea, the review's tools made honest, the first script's budget enforced | `orders/17-line-2-made-good.md`, branch `line-2-made-good` |
| 2026-11-15 | Lars plays on his phone after the speed fix (PR #63): the card takes him out to the map (ADR 0037); Nabolaget is shown as Vålerenga (ADR 0038); runes that read at a glance; enemies a quarter larger, outlined, in a palette of their own; platforms with a standing top; every role's colours named and held apart (ADR 0039) | `orders/18-seen-at-a-glance.md`, branch `seen-at-a-glance` |
| 2026-11-15 | Lars: "do more design polishing like that". Order 19: every event answers at once, where it happened, in its role's colour, with a sound and a still answer under reduced motion; the hold after a hit is the picture's only; things to use in one cyan; his rim after dusk; the header between 760 and 1359 px (ADR 0040) | `orders/19-felt-at-a-glance.md`, branch `felt-at-a-glance` |
| 2026-11-16 | Lars: "i like what i see. keep going"; he plays on a phone. Order 21: the game in the hand. The phone's screen is the game's (the bar the run alone during a level, the pad over the picture), buttons that fit thumbs and answer them finger by finger, the camera keeping him clear of the buttons, the help line on a touch screen only a note of what changed, the banner off what matters (ADR 0043); Stortinget and Slottet drawn at a sixth to a half of the rectangles, the pictures byte-identical | `orders/21-in-the-hand.md`, branch `in-the-hand` |
| 2026-11-16 | Lars, after orders 18 to 20 live: "red for enemies that can hurt you, in terms of the outline", "the light blu you had for rats can be for moving npcs that don't hurt", "yellow paint ... for 'you can go here'", and "i just fear i made a blunder with the pixel design ... the pixels are too big. they need more detail". Order 22: part A (built) the red outline, the calm pale, the yellow paint, every other yellow reconsidered, the haze behind the lane (ADR 0044); part B (a study, not live) three ways to a finer look, for Lars to choose (`GRAIN.md`) | `orders/22-paint-and-grain.md`, branch `paint-and-grain` |
| 2026-11-16 | Lars, in a conversation he saved: the game is "not that engaging"; the research record (`research/2026-11-16-reference-games.md`) on three open-source games. He chooses the grain: way 3, "do way 3 like you suggested. for the pixels" (ADR 0045). Order 23: frames for him and every enemy (him, the first three levels' enemies, the skilling and the cheese drawn pixel by pixel; order 24 the rest of line 1), a shadow under everything that moves, a receding plane on the water and snow, more speeds, something in front of him now and then, the edge's forgiveness from 6 to 10 steps, the alert mark (ADR 0046 to 0048) | `orders/23-alive.md`, branch `alive` |
| 2026-11-16 | Order 24: line 1 redrawn (way 3, ADR 0045): every enemy of line 1, both its bosses, the sheep, the moose, the parade, what is thrown and the small things every level has drawn as per-pixel frames; water lapping at quays, flames that flicker, the serpent's breath and daze, things in front a person knows at a glance, far birds and smoke; three things moved a tile where the edge's longer forgiveness made a late jump fire in the air (ADR 0048 kept, its cost put to Lars) | `orders/24-line-one-redrawn.md`, branch `line-one-redrawn` |
| 2026-11-16 | Order 25: line 2 redrawn (way 3): line 2's own kinds, the sea serpent in every state, the heron, line 2's shots, and what a walk through all sixteen levels and the map still found in rectangles (him lying back on the sledge, the sledge, the crowds at Slottet and Holmenkollen, Bjørvika's welder); one more pass on the wasp, the flying pigeon, the track rat and the kid's hat; the troll's lit side after dusk | `orders/25-line-two-redrawn.md`, branch `line-two-redrawn` |
| 2026-11-16 | Order 26: the ground under him (way 3 for what he stands on and walks past). Every surface of the lane drawn from one textured set: three to five tones of one hue a material, four variants by a hash of the place, a lit top, dark ends, a shadowed foot, moss, salt, tufts, rivets, sparkles; drawn once and copied, the paint on top as before; sign boards, the T-bane's entrance, plank doors, bollards, gravestones, Vålerenga's slate roofs (ADR 0049) | `orders/26-the-ground.md`, branch `the-ground` |
| 2026-11-16 | Lars, on the page of every figure: "all the pink... im just not sold on pink being a bad guy color. but maybe if we make it a theme somehow? like, oh no, the 80s glam invaders are here!" Order 27: the glamour (ADR 0050). The neon family and a level's lean, a sheen and a glow after dark, glam marks on every figure and a natural self it turns to when a stomp breaks the spell, the rune's ring of daylight, the bosses as headliners, the story of who paid Loki, the map's mirror balls, the invaders' scenery and stings; the Angry Boy, the kid, the sledger and the hot-dog cart redrawn as Lars asked | `orders/27-the-neon-invaders.md`, branch `the-neon-invaders` |
| 2026-11-17 | Lars away, with a standing instruction: "keep looking for more assets that should have increased details. and consider them with the rest of the game. interaction, fit, thematics, etc. ... remember to write docs too btw." Order 28: the last flat things, each asked what he does with it, whether it fits its place and whether the glamour should touch it (ADR 0051). The props kit (lamp posts of their place, railings, plank walls, panel doors, posts, a ladder, concrete legs, the rowing boat, the sauna rafts), the ferry and the gondola at Rådhuset, Bjørvika's fence and hut; the line map drawn as a level (a skyline a station, piers in the water, decks, station marks, the mirror balls' brackets); a neon trail behind what the invaders throw; the ground's own band, the fortress and Gamlebyen's planks quietened for it | `orders/28-the-last-flat-things.md`, branch `the-last-flat-things` |
| 2026-11-17 | Order 29: the encore (ADR 0052). With every rune of both lines held, a stop past the longship: a small festival stage on the water in Middelalderparken, where Loki, the Invaders' front man, plays one more song. He borrows the three bosses' moves (the troll's club, the plough's charge, the serpent's bite) with their own tells and answers, poses between them (the opening), loses his hair, shades and jacket to three stomps and walks off a thin man in a wool sweater with a thermos. Extra: no rune, no total, a best time only; the map with any rune missing is as it was | `orders/29-the-encore.md`, branch `the-encore` |
| 2026-11-21 | Order 30: small debts, the things orders 27 to 29 found and left. Langkaia's props drawn plainly if `feel`'s file never comes (ADR 0053), and the bare map's line 2; the encore's stop glowing after dark until seen; Loki's club at the troll's size; the encore's file fetched ahead from the map with every rune; reduced motion photographed and held by a test (the oars' and Slottet's banners' warnings and five other things were still running); a debug card at a level's end, and the card as wide as its lines on a phone; every kind met in several levels looked at in each; `tsc` from the root | `orders/30-small-debts.md`, branch `small-debts` |
| 2026-11-21 | Order 32: lights after dark (ADR 0054). Every light in every level, the encore and the map asked whether it is lit after dusk and whether anything glows that should not (a census of every light each scene registers, and what is drawn over it); one rule held by a test. Korketrekkeren's lit trail over the dusk with pools on the run, Gamlebyen's pools on the cobbles, the encore's stage, the invaders' neon signs, the T sign, Bygdøy's ferry, the map's windows; the braziers' and grills' warm light gone; Vålerenga's Pi and its light and the paper cranes drawn again, missing since order 15 with the lane's dark (which is left for a decision: about 1,580 rectangles a frame). Then order 31's leftovers: the logs and the chairlift's chairs redrawn, a dark pixel between the red outline and the glow over a level's dark, the reduced-motion test watching what moves by the clock and what feel draws, the last Norwegian words seen at 360 wide | `orders/32-lights-after-dark.md`, branch `lights-after-dark` |
| 2026-11-22 | Order 33: the lane behind the church, and room to breathe. Vålerenga's lane behind the church dark again (missing since order 15), kept: the same pixels as `drawNight` draws, at a few path fills a frame where drawing it so cost about 1,580 rectangles; harmless things held off the warning red (the chairlift's chairs, the ferries' bands, the trains' stripe, a balloon, a shirt, a cage's rail recoloured); the first script from 59.60 to 57.94 kB gzipped (the synth, the page's drawing after dusk and of the rune's flight, the maze's feather into lazy files); that drawing held with reduced motion; debug ways to the pole's note and the encore's bite hint | `orders/33-the-lane-behind-the-church.md`, branch `the-lane` |
| 2026-11-22 | Lars answers the questions that waited for him (relayed by his other session; `handbook/conversations.md`). Order 34: what Lars said. The tenth station is Gamle Oslo and its words lose "home" (an ode to Oslo); scenery and ground off the warning red (Stortinget's walls and kiosk, Holmenkollen's padding, Vålerenga's stained glass, Bygdøy's kiosk, a red hire sledge); the encore gets an original glam-rock tune in the game's own synth that follows the fight, Loki at the far end of late-1980s glam in general, and four shouted lines of the game's own; the rule that a level's difficulty and enemies follow its place, with proposals only (ADR 0055) | `orders/34-what-lars-said.md`, branch `what-lars-said` |
| 2026-11-22 | Order 35: housekeeping, and every figure on one page. The viking suite from about 363 s to under 300 on a quiet Pi with nothing it held lost (the tests' recorders without a proxy a call, the reach searches on four workers the costliest first, one walk for the warning tests; every changed test shown to fail on a planted fault); `tools/figures.ts`, a sheet of every figure the game draws and `figures.json` naming each in both languages; the encore's shouts under the harness; blank harness pictures found (taken before the page drew) and named by `tools/shots.ts`; perf at every place in one browser; Bjørvika's crane lights held by name; Holmenkollen's hedgehog a mountain hare in its winter coat (drawing only) | `orders/35-housekeeping-and-the-figures.md`, branch `housekeeping` |
| 2026-11-22 | Order 36: the maze catches up (roadmap idea 8; ADR 0056). Looked at first (`o36/before.md`); one stepped harness for the maze in both pages; him in the mound from the viking game's own sheet (his frames and the feather moved into the kit) with a torch; the mound redrawn by the game's methods as its own iron-bound place (lining, faces, earth, hill, pad, doorways, stones, raven, dweller), adders in the warning red, the key in the take-gold, the door's corners in the use cyan; the help line says what a finger does on a phone, goes at his first move, wraps; the raven's words wrap; thumb-sized targets; nothing blinks with reduced motion; the joins held (a test and stepped pictures in and out of the mound); the figures' bosses outlined as the page outlines them and the maze on the page of every figure; the reduced-motion test's dead watch of the kit's carriers removed. The maze's rules unchanged, step for step | `orders/36-the-maze-catches-up.md`, branch `the-maze-catches-up` |
| 2026-11-23 | Order 37: up and down in the mound, and the phone's notch. His back going up a corridor and his face coming down one in the maze (the kit's `himviews.ts`; which drawing shows a little sticky, `maze/heading.ts`), his ghost's run by distance; the maze's reduced-motion test draws the scene itself through a curse, a level's end and its card; the maze page's checking aids and synth out of its first script (34.40 to 31.93 kB); a pretended notch (`?debug&safe`) and live frames (`?debug&live`) in the harness, the camera's jump on a notched phone reproduced and gone (it eases for the ground ahead either way, ADR 0043 amended), bubbles off the safe sides; the maze's way out falls back where Back has nowhere to go; the figures' states in both languages | `orders/37-up-and-down-in-the-mound.md`, branch `up-and-down` |
| 2026-11-23 | Order 38: a third look, with every figure on one table. All 119 sheets looked at at four times and every enemy in place at phone size, glammed and natural (`?debug&natural`), marked and ranked (`o38/before.md`); the e-scooter redrawn as a hire scooter, the gull, the crow and Stortinget's pigeon on the wing beating through shapes, the salmon's water breaking, the maze's raven and mound-dweller with faces to find, the wasp's beat touched up; a flyer's beat and every level's silhouettes held by a test (ADR 0046 amended); the figures' sheets leave what a look draws plain without an outline. Drawing only | `orders/38-a-third-look.md`, branch `a-third-look` |
| 2026-11-23 | Order 39: the rest of the table. The bishop's guard (a kettle hat, the halberd's blade), the coot (its white in the pale, past the glamour), the squirrel (a tail that is a tail, the cone it throws in its paws) and the mound-dweller (folds, a hand) redrawn; a still tell for the jumpers with reduced motion (the salmon's water and the track rat's stones held, ADR 0040 amended), every other tell checked with motion and without; every boss state, carrier, thrown thing and pickup photographed in place and measured against what is round it, and what is thrown given a dark pixel between its outline and its glow after dusk; order 38's marks kept honest. Drawing only | `orders/39-the-rest-of-the-table.md`, branch `rest-of-the-table` |
| 2026-11-23 | Order 40: what he takes, and what warns. After dusk a line of the level's dark round what he takes (the maze's rule, ADR 0044 amended: every skilling, cheese and bracteate met after dusk 31.6 or more off what is round it, where the evening's left them 14.5 to 18); every tell ranked in place by size, contrast and length, and the weakest mended by drawing: the track rat's snout over the third rail's cover, the stones of a wall closing behind him at Gamlebyen, the water stirring round a lily pad or a bundle about to sink, a gust's streaks while it warns, held by a test to a stated number of pixels; five of the eight figures left at mark 2 redrawn (the stove pipe, the pontoons, the post, the balusters, the fire basket). Drawing only | `orders/40-what-he-takes-and-what-warns.md`, branch `takes-and-warns` |
| 2026-11-24 | Order 41: the screens between, and the last weak tells. Every screen that is not a level on one table (the line map, every card, what is drawn over a level, the maze's own screens; 39 states at both sizes, in both languages, with touch and a pretended notch and with a mouse, `o41/before.md`); from the top of its ranking redrawn: a pressed pad control darker with a white ring (it went white and vanished over white ground), a heart lost hollow (it was faint), a dimmed control with its edge in dashes, the boards under the map's stations in rows so none meets another, the "!" clear of the thrower's head, a padlock on a shut station, the edge arrow off a notch, the bar's skilling and gold and a level's card drawn as the game draws them; the welder's sparks, Bjørvika's gust, Gamlebyen's sinking stone and the heron given a tell a player can see; the rune's stone a pale rim on its lit side after dusk (ADR 0044 amended). Drawing only | `orders/41-the-screens-between.md`, branch `screens-between` |
| 2026-11-24 | Order 42: room, and the edges of the screen. The first script from 58.65 to 55.80 kB gzipped with nothing a player sees changed (what only later files use moved into files that already existed: swatches, the runes as pixels, the cannon's and drum's look, the harness, the card after a rune filled in; dead plain drawings out; ADR 0035 amended), no new fetch before a first frame; a card's foot off the home bar's strip, the maze's list in its own page kept on the screen, the map's plate waiting for the opening card, the pad hidden under it, the map's boards kept clear of the pad's bottom row and a notch (ADR 0043 amended); a thin line of the game's dark round the page's speech bubbles (the kit's, by a setting the page makes); the "!" three pixels wide | `orders/42-room-and-edges.md`, branch `room-and-edges` |
| 2026-11-24 | Order 43: the far view, an ode to Oslo (Lars, 22 November: "It's more of an ode to Oslo"). Every level's far view, the encore's and the line map's looked at on one table, by day and under each one's sky, at both sizes, glammed and natural, alone and with the play (`o43/before.md`); the thinnest given what a person who knows Oslo looks for from there, once each, as silhouettes in their materials' tones (`alive/far.ts`, ADR 0047 amended): Rådhuset (Akershus to the east, Aker Brygge and Tjuvholmen to the west, Hovedøya, the far layers raised up the towers), Akershus (the Opera, the Barcode and MUNCH to the east, Rådhuset to the west, Hovedøya), Bygdøy (the woods open by the water onto Holmenkollen's jump, Rådhuset and Akershus), Vigelandsparken (the trees stand back round the Monolith's plateau onto the ridge with the jump and the TV tower) and Holmenkollen (Rådhuset once, islands); every far colour held off the warning red, the paint and every role under every sky (ADR 0044 amended). Drawing only | `orders/43-the-far-view.md`, branch `far-view` |
| 2026-11-24 | Order 44: the rest of the far view. The places order 43 could not look up given by the planner (from his own knowledge of Oslo, not looked up; they wait for Lars, `handbook/conversations.md`) and the table finished: the jump seen from the town with the TV tower above and behind it, a little to its right (Vigelandsparken mended, Bygdøy's added, Slottet's floating line made the ridge); Akerselva's tower on Grefsenkollen out, Grefsenkollen up the river, Sagene kirke and Paulus kirke once each; Gamle Oslo's Kampen kirke once, the Barcode and the slab by the station, Ekeberg's hillside; Østensjøvannet's reed beds, ridge blocks and Østmarka; Korketrekkeren's TV tower at the top and one opening onto the town's lights and the fjord's islands; Langkaia's islands and Ekeberg (in `feel`'s file); Ekeberg behind the encore's towers. The far-colour test walks the map and holds its own premise (ADR 0044, 0047 amended). Drawing only | `orders/44-the-rest-of-the-far-view.md`, branch `far-view-rest` |
| 2026-11-25 | Order 45: the upright phone. Every level, the encore and the two maps looked at on a phone held upright as a phone shows it (a pixel ratio of 3: 293 x 634 art pixels at 390 x 844, where earlier pictures at a ratio of 1 showed a third more), at five places and swept along each route, the canvases read row by row (`o45/before.md`): about 40 % plain sky, a strip of far view and street, 45 % ground of one material. Where he stands kept (the planner's call); the far layers rise with him upright as on a wide screen (`climbed`, ADR 0043 and 0042 amended), so Akershus's and Rådhuset's landmarks stand at his eye from the walls and towers; a brush for the tall bands (`alive/upright.ts`), upright only: each level's sky (the air thick toward the horizon, high streaks, far clouds, a winter's cover, stars thinning toward the horizon, the northern lights' curtains, far birds, a plane's trail) and the ground under him going down in layers into the level's own dark with stones, roots or an old pipe in it; ten levels filled; a test that no flat band takes more than a fifth of the screen upright. Drawing only | `orders/45-the-upright-phone.md`, branch `upright-phone` |
| 2026-11-25 | Order 46: the rest of the upright phone, and a second look at the dark below. The ground under him upright goes down in its own material's tones, not into a near-black (of three tries a material, the planner's call: snow to packed blue-grey snow and rock, earth to dark wet earth, stone to its shaded courses, marble to its shadowed grey, water to a deep teal with its depth strips; ADR 0043 amended); Rådhuset, Bygdøy, Østensjøvannet, Bjørvika and the encore filled upright, Nordmarka, Stortinget and the maps right as they are; the three flat places order 45 named given what is there (Ekeberg's fjord far below the viewpoint, Gamlebyen's harbour at the prow and its dawn sky, the encore's water mirror) and taken out of the test; the kit's sky takes the row it reaches its horizon at, and the page hands it his row upright. Drawing only | `orders/46-the-rest-upright.md`, branch `upright-rest` |
| 2026-11-28 | Lars answers part of what was waiting (relayed by his other session; `handbook/conversations.md`). Order 47: what Lars said, the second time. The plough beaten says "The plough parks. / Gamle Oslo is clear." as he wrote it, the doors keep "Hjem"; figures of their place's own drawn into other looks' boxes and behaviour (`EnemyDef.drawAs`): Holmenkollen's mountain hare, a balloon seller's cart for three of Slottet's pigeons, a forklift for two of Bjørvika's, a commuter's bicycle for Stortinget's e-scooter; Sagene kirke's spire copper, Paulus kirke's slate; faces when they talk (ADR 0057): Loki's portrait in six expressions at four stages and the hero's in four, beside his words at the encore; two marks from the portrait on his figure; the theme written down (ADR 0058: calm Oslo, loud glamour). No difficulty retuned, no story word changed but the one he gave | `orders/47-what-lars-said-second.md`, branch `lars-28-nov` |
| 2026-11-28 | Order 48: the dichotomy, seen (Lars: "making Oslo quaint, Nordic-national-romantic, less technological, less crowded, calm ... the bad guys are glam, neon, lights, American, loud ... And the dichotomy."). What order 47 left: Slottet's balloon cart redrawn to be named at a glance and the crowd's flags kept off it; the maze's raven given its face beside its words (ADR 0057 amended); the panel on a short phone on its side with the dash shown, photographed (it holds). Every level looked at against the sentence, glammed and natural (`o48/before.md`), and from the top of the ranking: Stortinget quietened (fewer signs, muted colour), Frognerseteren's dragon style and skis, the encore's stage in sequins and a marquee of bulbs while glammed, Holmenkollen's enamel name board and skis; the national romantic pieces in the props kit; the characters' marks (his knit band and rivets, the troll's stone and spruce, the plough's fleet number and marker rod, the serpent's barnacles and kelp); glammed and natural held apart by a test (ADR 0058 amended). Drawing only | `orders/48-the-dichotomy.md`, branch `the-dichotomy` |
| 2026-11-28 | Order 49: the tame glamours. The four looks order 48's test named given a glamour of their own, each a piece of Loki's own: the fox his wig (teased magenta with his lime streak, a pink mullet), a dyed tail tip and lime leg warmers; the cat a leopard in his jacket's print; the wasp, still amber and black, lit wings, deely boppers, a neon sting and leg warmers; the ring-throwers a lime feather boa flung as they wind up. The test counts a look's own pixels in every level and names none (the ring-throwers' 14 % was their pedestal). Langkaia's glamour louder from feel's file: LOKI on a billboard on the Opera's roof, the saunas in neon. Order 48's pictures looked at again on a phone: all hold. Drawing only | `orders/49-the-tame-glamours.md`, branch `tame-glamours` |
| 2026-11-29 | Order 50: steady glows, and small things found. After dark every invader's glow keeps one colour through its beat (it was each frame's commonest neon, so the gulls', the crows', the salmon's, Nordmarka's squirrel's, the sledgers', the braziers', the nesting gull's, the plough's and Loki's jaws' changed colour with the frame, with reduced motion too): a drawing asks for its glow, its glamour colour or its own light, held by three tests; `render/night.test.ts`'s neighbour mended at its root (the palette test left its stand-in's outlines noted); Frognerseteren's dragon heads redrawn to read as carved dragons, not birds on poles; the opening card's button always in reach on a phone on its side. Drawing only | `orders/50-steady-glows.md`, branch `steady-glows` |
| 2026-11-29 | Order 51: the plainest things. Everything drawn looked at once on one table (every figure's sheet, every level's own set pieces in place at 390 x 844 by day and under its sky: `o51/before.md`), marked and ranked, and from the top redrawn as pieces kept and copied: Gamlebyen's stave-built market hall and stall (with the props kit's dragon heads) and its two longships at the quay, Vigeland's fountain's six giants, Nordmarka's moose, the snow plough parked under its snow (its fleet number now reads the right way round when it faces left), Ekeberg's eight sculptures and Ekebergrestauranten, Akershus castle's buildings, stair tower and hoist, Østensjøvannet's nest rocks; the props kit's `silhouette` and `sculpt` for a figure, a body or a boulder lit from the top left by its own outline (ADR 0051 amended); the opening card's button kept at its foot upright on a short phone with a notch (ADR 0043 amended). Drawing only | `orders/51-the-plainest-things.md`, branch `plainest-things` |
| 2026-11-29 | Order 52: the palace, and the rest of the plain things. What order 51 left at 2, redrawn as pieces kept and copied while on the screen: Slottet's palace as the building it is (plaster lit from the top left, pavilions and the middle standing forward, the portico, the giant order and the pediment with the flagpole on its apex, a low slate roof; every ledge where it was), its square gravel with two lamp posts, its eight town houses and the hotel on the corner, no two neighbours alike; Holmenkollen's tower, start hut and inrun and a judges' box; Rådhuset's bells in bronze, sized by their notes; Stortinget's trains in a livery of the game's own with a destination board and no line's number; the riveter's bolt, the slinger's stone, the squirrel's cone and the brown cheese. Drawing only | `orders/52-the-palace-and-the-rest.md`, branch `palace-and-rest` |
| 2026-11-30 | Order 53: the places still drawn in rectangles. What order 52's table still marked 2 for being rectangles beside neighbours drawn per pixel, redrawn as pieces kept and copied while on the screen, from the props kit's new building parts (`alive/building.ts`: walls of plaster, brick, cut stone and concrete; framed, round-headed and iron windows; arches, hoods, cornices, columns, a pediment, a balustrade, a mill chimney, a statue): Slottet's Stortinget (the round hall under its dome), the theatre (paired columns, a pediment, two plain bronze figures on plinths) and the University (an Ionic portico between its wings); all of Akerselva but the wheel and the logs (the T-bane's glass, Myrens verksted, the chimneys, the dam, the silo and mill house, Hjula veveri, Runesmia, the footbridges, the flume, Aamodt bru, Vaterland's houses, whose roofs and the mill house's were drawn upside down); Bygdøy's halls and boathouses; Rådhuset's ferry terminal; Ekeberg's trestle and stone gate; Korketrekkeren's gap and Midtstuen's shelter; Vigelandsparken's rose beds and hedge. Drawing only | `orders/53-the-places-in-rectangles.md`, branch `places-in-rectangles` |
| 2026-11-30 | Order 54: what answers him. Lars's standing word, its other half ("interaction, fit"): what in each level answers him and what lives by itself looked at first, by drawing every path along each route with the clock running and him moved (`o54/before.md`: the longest stretch with nothing at the street 125 columns at Akershus, 134 at Holmenkollen); the poorest given small answers of their own from the props kit (`alive/answers.ts`), read from the play every step and never written: snow off Holmenkollen's spruces and his footprints in its path's snow, jackdaws off Akershus's merlons and grass in its joints, powder off Korketrekkeren's bank and coal tits on its old fence, petals off Vigelandsparken's roses and sparrows on its hedge, Nordmarka's ferns in his headlamp and rings on its bog, Rådhuset's sparrows (rings on its harbour tried and taken out: they did not read), Bygdøy's rope barriers, Gamlebyen's weeds. Still or a single change with reduced motion; no sound. Drawing only | `orders/54-what-answers-him.md`, branch `what-answers-him` |
| 2026-11-30 | Order 55: a second look, and the rest of the answers. Everything orders 51 to 54 drew looked at again in place at a phone's two sizes, by day and under each level's sky, a row a thing (`o55/second-look.md`); what did not read mended (Holmenkollen's prints a dent in the snow's shadow blue, Vigelandsparken's petals larger in the bed's mid pink, the stall's stockfish pale fish with a head, a shine of worn bronze on Rådhuset's bells) or taken out (Nordmarka's rings on the bog); with reduced motion a flock drawn once in the air before it is gone. The rest of the answers by order 54's rules: Akershus's walls to the keep, Østensjøvannet's reeds that part and mallards that paddle off, Ekeberg's long grass and a blackbird, Akerselva's bank plants and pigeons on Hjula's sills, Slottet's crowd lifting its flags and pigeons on the square, Langkaia's gulls on two bollards from feel's file; Bjørvika, Stortinget and the encore given none, with why. Drawing only | `orders/55-a-second-look.md`, branch `second-look` |
| 2026-11-30 | Order 56: loose ends, and one page for Lars. A test that no answer rests within a tile of a coin, a thing to take, a door's or a bench's mark or an enemy where it starts (ten birds moved, among them order 55's own; Slottet's crowd lifts no flag there); Holmenkollen's prints a staggered trail that fades; a gull on Bjørvika's site fence (Stortinget's newspaper page tried and left out); the light census in workers of its own (on the suite's thread it slowed every test after it); `handbook/for-lars.md`, the one page for Lars. Drawing only | `orders/56-loose-ends.md`, branch `loose-ends` |
| 2026-12-01 | Order 57: the mound, the map and the cards. The three places orders 51 to 56 had not looked at, on one table by order 51's method at a phone's two sizes, in both languages and both pages (`o57/before.md`): the mound's hill the mound's own dark earth with stones and roots, running on past the map's edge to the screen's (it was the kit's near-black, a navy field under the night's tint, round a band of the void's flat black: three fifths of the screen upright inside this page); the map's mound an old barrow with a passage of slabs and standing stones, the branch's embankments turf and earth, the dip's ground going down upright; the rotten floor's slabs soft old stone with their cracks first; the longship at anchor drawn as Gamlebyen's; the gate to line 2 a plywood hoarding; the mound's torches as fire; every card in this page and on the maze's own a panel in the game's grain (square, an ink edge, a bevel; nothing in it moved). A sliding wall's groove tried and kept. Drawing only | `orders/57-the-mound-the-map-the-cards.md`, branch `mound-map-cards` |
| 2026-12-01 | Order 58: the upright leftovers. Order 46's upright table marked again as the game stood after order 57, counting every plain row over his head and under his feet as well as the longest run (`o58/before.md`); from the worst: Østensjøvannet's lake bed past the map's foot (the kit's repeated bed read as deep water) its old mud in the island's own bands; Gamlebyen's old town the medieval town's layer under it (a buried course of fieldstones, a pile); fair-weather clouds high over him by day (Slottet, Langkaia from feel's file, Vigelandsparken, Akerselva, Akershus, Rådhuset, Bygdøy) and lit from below at evening (Korketrekkeren, Bjørvika); snow falling behind the lane upright wherever the sky snows; a few stars under Nordmarka's dark; Akershus's hoist on a frame of oak in the moat (its beam hung in the air). The upright test holds each place filled. Drawing only | `orders/58-the-upright-leftovers.md`, branch `upright-leftovers` |
| 2026-12-01 | Order 59: ready for Lars. Holmenkollen's and Gamle Oslo's kids never throw along the scripted routes because each route meets them between beats (only the routes; for a player they throw); Holmenkollen's kid under the jump is a fault since order 10 (its throws vanish in its hand under the inrun's slope), kept as it was until Lars said (order 146 mended it); an address under every question in `handbook/for-lars.md`, each opened against a build and checked by `tools/links.ts` (`?debug&untold` added); the tools' debts paid (the review scripts read no session's scratch, the front page's references from disk, `handbook/from-a-phone.md`); the encore by order 51's method: a still crowd of Oslo under the stage, the stage in velvet, sequins and chrome, the park's trees, the ruin's wall and Bjørvika's towers as kept pieces (ADR 0052 amended). Drawing, docs and tools only | `orders/59-ready-for-lars.md`, branch `ready-for-lars` |
| 2026-12-01 | Order 60: every word on the screen. Every word the game shows in play put on the screen one after another and measured (`apps/viking/tools/words.ts`, `o60/before.md`: every level's signs four ways and along its route, the bosses' lines, his own, the notes, the place's name, the bar, the pad's labels, the map's stations and the mound's and a shut station's words, the maze's start lines; five phone sizes, both languages, with and without a notch: 10,520 frames); from the worst: a line too wide for the screen broken in two or more, never inside a word, at a sentence's end where it can (22 sign lines ran off the right edge upright, Gamle Oslo's first among them); words whose top line stood under the bar (on the map's tall bar, on a short phone on its side where the pad lifts him) lowered over his head or put beside him; a boss's words that the screen's edge slid over him or under the pad put where they are clear; the place's name off a bubble; the bar's sound button out of a notch at 667 x 375; held by a test on the walk the pad's test makes. The encore's crowd on a low jetty; `?debug&x=` over water puts him on the nearest ground (Nordmarka's pools). No word changed | `orders/60-every-word-on-the-screen.md`, branch `every-word` |
| 2026-12-02 | Order 61: the bar on small phones, and the words order 60 did not reach. The top bar measured in every state a player meets it (a level of each line at a first visit and returning, the map's states, the maze in both pages, a card; five phone sizes and 932 x 430, both languages, with and without a notch: `tools/words.ts --what=bars`, `o61/before.md`): during a level within a fifth upright and a quarter on its side but for the notch's own 47 px; on the map and on a card the four links wrapped (24 to 42 % of the screen). The links one row upright from 390 px and, where the run has no room beside them, on its side; under 390 px on the map the lives and the sound beside the name; the maze's own cards below its bar with a notch; a model of the bar held by the frame test and the map's test. The maze's later lines, every card and a first visit's bar in line 2 measured: no word cut. No word changed | `orders/61-the-bar-on-small-phones.md`, branch `small-phone-bar` |
| 2026-12-02 | Order 62: everything a thumb can press. Every target in both pages measured as the browser hits it (`tools/words.ts --what=targets`: each pixel asked which element answers there), at five phone sizes, both languages, with and without a notch (`o62/before.md`): beside order 61's three (the maze's own sound off the screen, the mound's level 35 x 18, the run's row gaps), targets over the screen's top or into the notch, the mound's level under its way out, the own page's link over its level, the level list's Close over its first row, and two of order 61's rows over targets (the runes over the map's sound under 390 px, the run over the links on its side). Mended in both pages' stylesheets: on its side the run over the links; the runes 8 px lower; the mound's level beside its way out, 56 x 46 px to the touch; the own page's sound at the top right upright and its level first; the list's rows clear of Close; boxes square to the touch. The run's row gaps kept (closing them moves every upright level's sky). Held by the bar's model and the frame test; the maze's three unreached lines staged and measured. No word changed | `orders/62-everything-a-thumb-can-press.md`, branch `thumb-targets` |
| 2026-12-05 | Order 63: one walk through all of it, and a short page for Lars. The whole game walked once as a first-time player on a phone meets it (every level's route at 390 x 844 and 844 x 390 under its own sky and by day, the encore to its end at four sizes, the opening card, the map, every card and ending, the mound, reduced motion, Norwegian, every bird at rest at four times; `apps/viking/tools/review/o63/walk.md`), looking where two orders' work meets; from the worst, by drawing: Akerselva's bank trees off the sky (each on the terrace where its layer shows it), Korketrekkeren's dusk under the trees and Østensjøvannet's mist drawn over what they cover (on an upright phone they were curtains through the tall sky and the ground), Slottet's pigeons on the palace square out from behind the crowd's held flags, Akershus's stair tower on the fortress's stone (ADRs 0043, 0047, 0051 amended); `handbook/for-lars.md` opens with ten things for ten minutes and its walk is "If you have an hour"; HANDOVER and start-here read once and corrected. Drawing and docs only | `orders/63-one-walk.md`, branch `one-walk` |
| 2026-12-05 | Order 64: the mound walked, a tree that pops, and a shorter roadmap. The maze's own page (maze.larshansen.dev) walked once as a first-time player on a phone meets it, at 390 x 844, 844 x 390 and 360 x 640, with a pretended notch, in Norwegian and with reduced motion, every level along its route with its curses, cards, list, ghost and finish card, and the mound inside the viking page at the same places (`apps/viking/tools/review/o64/walk.md`); the raven's words kept clear of the card after a level, the level list and the own page's finish card (drawn under them, cut at their edges), a curse's red frame round what the screen shows (it was one stripe down the left) (ADRs 0056, 0057 amended); Akerselva's bank trees no longer go from the screen as a fall's edge passes under them: such a tree stands on the lower terrace behind the fall's edge, each a piece drawn once and copied, held by the frame test's walk (ADR 0047 amended); the roadmap's "Next" one list of what is open, the past rounds in `handbook/history.md`. Drawing and docs only | `orders/64-the-mound-walked.md`, branch `the-mound-walked` |
| 2026-12-06 | Order 65: loose ends nobody is waiting for. In the mound the help line does not show while a card or the level list is up, in both pages (on its side its ends peeped out round the list); the encore's talk panel keeps clear of him by order 60's rule for bubbles, moving once a line, else he is drawn over it (ADR 0057 amended); held by the suite, each shown to fail on a planted fault: what lies over a target (the rune slots, placed by the bar's model) and every card's buttons (a card's model from the stylesheets), Ekeberg's fjord upright (order 43's far rule on the upright frames), signs' boards, checkpoints' flags and cannons in the resting rule (ADR 0051 amended: three birds and Slottet's crowd moved by drawing); the map's pieces and the mound's earth and slab on the page of every figure; the mound's four things left at 2 looked at in place and kept; the frame test's seconds in company traced to the reduced-motion test (`o65/after.md`). No route, box, word or timing changed | `orders/65-loose-ends.md`, branch `loose-ends` |
| 2026-12-06 | Order 66: the quiet places. Every level's and the encore's quietest stretch counted along its route (`o66/before.md`): nothing answering him and nothing else alive, enemies and weather counted, by a module the suite runs (`alive/quiet.ts`) and holds; the quietest filled where an answer of the place fits: a dipper on the old bridge's stump at Korketrekkeren's gap, eiders between Akershus's piers, white wagtails on Langkaia's quay, fieldfares in Bygdøy's yard (new birds of no kind the invaders glam; a bird of its own shape, `bird(..., rows)`); Vigelandsparken's steps, Rådhuset's passage, Nordmarka's forest floor, Bjørvika's floor and Stortinget's ticket hall kept with why; Akerselva's Grefsenkollen looked at and kept. Drawing only | `orders/66-quiet-places.md`, branch `quiet-places` |
| 2026-12-06 | Order 67: the plainest things, again. Everything drawn marked again by order 51's method, and the nine 3s redrawn with one 2, as pieces of the props kit: Bygdøy's Oseberg ship (no shields: round, they read as coins), Fram and Gjøa, the loft and storehouses, the ferry, the kiosk and bollards, the balsa raft and reed boat; Gamlebyen's St. Clement's ruin; Frognerseteren; Ekeberg's wooden houses; the Wheel of Life; Østensjøvannet's hides; `logWall`, `shingles` and `woodenHouse` in the kit (ADR 0051 amended). Drawing only | `orders/67-the-plainest-again.md`, branch `plainest-again` |
| 2026-12-06 | Order 68: the next look. Rådhuset looked at as one place and its plainest redrawn (the island ferry, the towers' 104 windows, the granite relief, the painted frieze, the passage); the Monolith a column of bodies climbing; Holmenkollen's lift, shelter roof and snow cave; Akershus's copper spire and well; the fortress guard's coat; Ekeberg's quarry; the rocking decks planked; the palette, warning and reduced-motion tests' drawing in workers (ADR 0051 amended). Drawing and tests only | `orders/68-the-next-look.md`, branch `next-look` |
| 2026-12-07 | Order 69: ready for him. The whole game walked once more as a player meets it on a phone (`apps/viking/tools/review/o69/walk.md`), every place orders 65 to 68 changed among it; mended by drawing: Rådhuset's tower windows take a little of the sky by day (they read as holes), Ekeberg's quarry in beds and joints (it read as a wall of blocks), the chamber under Karl Johan given its back wall (it showed the sky); the cost a frame at the walk's heaviest places against order 63's; `handbook/while-you-were-away.md`, and `for-lars.md` made shorter (ADR 0051 amended). Drawing and docs only | `orders/69-ready-for-him.md`, branch `ready-for-him` |
| 2026-12-07 | Order 70: the sound, measured. Every sound the games make rendered without a speaker by `apps/viking/tools/hear.ts` (a pretended Web Audio given to the real synth, the page's own voices and the encore's real music, rendered by the specification's arithmetic) and measured, a row a sound (`apps/viking/tools/review/o70/sounds.md`): peak, RMS, A-weighted level, pitch, where its energy is, edges, mean; each level's loudest moment from the sloppy runs' record of what sounded when; WAVs and a tour to listen to (not committed); nothing clips (the loudest moment 16.5 dB under clipping) and nothing clicks, so nothing was mended; four more than 12 dB under their family's middle (his steps, the two landings, a ledge's rattle) listed for Lars; found, not mended: `feel`'s "arrive" asked for every second or third step near a slow carrier. No change to play, pictures, words or the game's code | `orders/70-the-sound-measured.md`, branch `sound-measured` |
| 2026-11-21 | Order 31: loose ends and a second look. The cards keep under the header with a mouse too; Slottet's first pigeon on plain street; Nordmarka's invaders keep their red outline over the dark; reduced motion held by drawing every path, not by reading the source; Stortinget's escalator shafts kept and copied; every word in both languages, held by a test; a second walk for flat things, and the tram, Vigelandsparken's gate and Korketrekkeren's lit trail redrawn | `orders/31-loose-ends-and-a-second-look.md`, branch `loose-ends` |
| 2026-11-15 | Order 20: the places at their best. Nordmarka, Bygdøy and Korketrekkeren drawn at a quarter or less of the rectangles, the pictures byte-identical (ADR 0041); every level walked at both sizes and the flat places given what they have (ADR 0042); what order 19 left (a closing wall's tremble, the sledgers' lean, one sound for two statues, the hooks' sounds, the dawn picture's address, a crop) | `orders/20-places-at-their-best.md`, branch `places-at-their-best` |

Branches worth knowing: `main` (live), `iron-maze-original` (the maze as it was before any
rebuild, music and all, kept so it is not lost; the archived repository `larsekhansen/iron-maze`
holds it too), `games-same-cloth` and `levels-4-10` (merged work branches, safe to delete).

## How the work was run

Lars set the process himself: one session plans and reviews, Opus subagents implement, and he
looks at the live result and comments. He gave leave to push, merge and deploy without asking.
See [ADR 0013](../adr/0013-plan-implement-review.md). In practice:

1. The planner writes a work order: self-contained, naming the files to read first, the rules,
   what to hand back. The implementer is assumed to know nothing else.
2. One Opus implementer per order or batch, working in the main checkout on a work branch, never
   pushing. Each of the eight implementer runs used roughly 0.7 to 0.9 million tokens and one to
   two hours.
3. The planner reviews: re-runs every test suite and build itself, re-shoots the front page and
   compares it byte for byte with the reference, looks at the implementer's screenshots, reads
   the hand-back's list of departures and weaknesses, and either sends corrections or accepts.
4. Accepted work is pushed, opened as a pull request, merged to `main`, and the deploy run is
   watched to the end and the live pages fetched.

Things that went wrong and what to do about them:

- An implementer's worktree was cut from `main` instead of the work branch. Say which branch,
  and have the implementer check `git log` before starting.
- `pkill -f "vite preview"` kills the shell that runs it. Stop servers by port: `fuser -k 5180/tcp`.
- In zsh, a bare `====` separator in a command is read as an expansion. Quote separators.
- Two agents in one checkout: one must never use `git add -A` or `git commit -a`.
- Lazy chunks shared between levels raced the headless screenshot. `vite.config` now keeps shared
  code in the first script and makes each level exactly one fetch.
- Implementers reached "a scripted clear of 60 s" by adding waits on slow rides. Orders now say:
  reach it with distance and things to do.
- A commit's `Co-Authored-By:` line names the model that made it, as Claude Code gives it to that
  session. The history holds several names (Fable 5.2, Opus 5.5, Opus 5.6). Not worth rewriting.

## Checking, and its limits

Nothing in these games has been judged by a person at real speed before it went live. That is
the single most important fact about their state. This Pi cannot run a browser game headless:
Chromium cannot render at all, and headless Firefox draws Canvas 2D but fires no animation
frames. So everything is checked by other means ([ADR 0005](../adr/0005-checking-without-a-player.md)):

- **Scripted players.** Each level has a route (`apps/viking/src/levels/routes/`) played by
  `game/bot.ts` through the real rules in `game/play.ts`. Tests assert it clears with the single
  jump (levels 6 to 11 with the pole, Bygdøy with the shield it gives), raises every flag, loses no
  heart, and takes at least 40 s (Nabolaget 80 s; ADR 0020).
- **Reach search** (`game/reach.ts`): proves each bracteate cannot be reached without the
  feather, for each body (order 71: `search(..., { feel })`; the suite proves the snappy body's, the classic body's are a check of
  their own in the playbook: `REACH=classic bun test src/levels/levels.test.ts -t "classic:"`). It is approximate: 4 px buckets, a fixed set of moves, enemies as trampolines along
  their whole patrol. It does not try a dash straight after a stomp. The same search keeps its
  graph, and the tests look in it for **dead ends**: no spot he can get to with what he is sure to
  have from which neither the rune nor a fall that puts him back can be reached (this found
  Rådhuset's sealed pit and Slottet's slot). Holmenkollen's goal is the hut at the top of the
  inrun, since the search does not model the inrun's speed.
- **The sloppy player and the review's other tools** (`apps/viking/tools/review/`, with a README):
  each route with a person's timing laid over every key (±2, ±4, ±8 steps), and the hesitating player
  that also stops 0.5 to 1.5 s before one move in five (ADR 0029), every jump on its own,
  naive strategies against the bosses, the worst wait on arrival at every wait. Not part of
  `bun test`. `before/`, `after/` and `after13/` hold the numbers from the review, after order 12
  and after order 13, and `line2/` line 2's (orders 14 and 15); `./runall.sh` reruns line 1's study in about
  20 minutes. The sloppy player holds the shield as it holds a direction. The review itself is
  [`reviews/2026-11-14-adversarial.md`](reviews/2026-11-14-adversarial.md), and line 2's
  [`reviews/2026-11-15-line-2.md`](reviews/2026-11-15-line-2.md). **Order 17 made the sloppy player honest**
  (ADR 0034: the serpent's ball and tail moved k times too fast, early jumps were let go at once, two more):
  numbers from before it are not comparable with later ones; `line2-after/` has both lines measured again on
  fresh seeds (101 to 200). Measure on fresh seeds, not the ones a level was tuned on. Remember what the
  sloppy player is: the route's plan with a person's timing. It never finds a better line, and
  "off route" and "gave up" mostly mean it fell somewhere the route never goes.
- **The harness**: `?debug&steps=N&keys=…` (since order 42 the kit's harness comes with the page's `?debug` file) steps the game synchronously and draws one frame (if he is hit in the last
  four of those steps the page holds its picture; since order 35 a frame over canvases a resize has just emptied is drawn
  whatever holds, and `?debug&perf` measures a whole frame there, where it measured nothing); the level's music hears every
  stepped step (order 35), so the encore's shouted lines show in a still picture;
  `?debug&auto&steps=N` plays the scripted route in the page; `bun tools/shots.ts <dir> <url>…`
  takes the pictures with headless Firefox (`--size=390x844` for an upright phone; `--wait=30000`
  for a built page under `?debug&auto`, which fetches after the load event the picture is taken at: since order 35 the page
  says when its picture is drawn and it is taken then, the wait the most it waits; `--lang=nb-NO` in Norwegian). A picture
  with nothing drawn in its middle (the page's own background) is named BLANK and the run ends with 3: the blank pictures of
  orders 32 and 34 were taken before the page had drawn, five seconds being too short for the encore's files on this Pi.
  `?debug&card` puts the level's card at its end over it, as its rune would (order 30), as `&told` and `&seen` set the story's
  card read and the encore seen. `?debug&natural` (order 38) draws every invader as its natural self, as the rune's ring leaves it.
- **The maze's harness** (order 36): `packages/maze/src/debug.ts`, the same in both pages (both fetch it only under `?debug`, the
  maze's own page since order 37): `?debug&level=N&steps=S` with `bot=keys|pointer|finger` (`portals`), `walk=dx,dy`, `at=c,r`, `records=demo|all|gold` (`gold` since order 62: the gold feather held, so the seventh level cleared says "sleeps on"), `ghost`,
  `levels`, `touch`, `reduced`, `perf[&post=<port>]`; inside the viking page `/viking/?debug&told&…#jernhaugen` (`told`, or the story's
  card covers it), and `walkin=N` (through a door once the page has loaded), `out` (out by the maze's own way, Esc) and `after=N` (steps
  of what he comes back to). A picture at step 0 is black (the level fades in for 24 steps): take it at 30. Addresses in
  `apps/iron-maze/README.md`; the maze's rules against another checkout: `bun packages/maze/tools/runs.ts`.
- **A pretended notch and live frames** (order 37): no browser here has a notch or a home bar; `?debug&safe=left|right|sides|upright`
  (or four numbers in CSS pixels, top, right, bottom, left) pretends them in both pages (every stylesheet reads a safe area as
  `var(--safe-*, env(safe-area-inset-*))`; the kit's `safe.ts`, in the debug files). A stepped page snaps its camera, so what happens only
  from frame to frame (the camera easing, and its jump on a turn) does not show in it: `?debug&live=<frames>` (viking page) runs that many
  frames after the stepped start as the page runs them, a sixtieth of a second each, and lists on the help line how far the camera moved
  in each: `/viking/?debug&told&touch&pole&safe=right&level=bygdoy&auto&steps=1923&live=80#bygdoy`. A stepped page on a touch screen frames its camera
  once, before the pad is up (it is "off" until the first frame says it is up), so it has made no room for the pad; a browser's resize observation lays
  the page out again with the pad up, headless Firefox delivers none: call `__game.layout()` before taking the picture (order 42's scratch copy of
  `hand.ts` does) to see the camera as in play.
- **The two bodies** (order 71, ADR 0059): the viking page plays the snappy body unless told, the classic one (the front page's and the
  maze's) one switch away. To ask for each: in the page the line map's "Feel" control or the address (`?feel=classic`, `?feel=snappy`,
  remembered; the same under `?debug`), and `?debug&auto` plays the route of the body on (the snappy body's own where a level has one,
  `SNAPPY_OWN` in `levels/routes.ts`); in the review's tools `FEEL=snappy` (the classic body otherwise) and `ROUTES=snappy` (its own
  routes; the classic ones otherwise); in the suite the snappy body's reach and dead ends, `REACH=classic` for the classic body's (the
  playbook's check). `game/frame.test.ts` walks the classic body on the classic routes, and since order 75 the snappy body on its own
  (the camera's checks; order 74 had measured it by hand, `apps/viking/tools/review/o74/walk.md`): never under a button, the camera's
  jolt for the pad at most 15.1 CSS px (the classic body's 12.5) where the test allows 24, and with either body no move up or down over
  24 in a frame (`MOST` in `game/frame.ts`).
- **The sounds, without a speaker** (order 70): `apps/viking/tools/hear.ts` renders what the real sound code asks of Web Audio and
  measures it (`o70/sounds.md`); `hear.test.ts` holds the loudest moments under clipping. It says how loud, long and high, not how it
  sounds.
- **The front page gate**: 28 reference screenshots of the front page, taken after order 12 (at `0c23c09`). After every kit change they
  must be byte-identical (`cmp`). Since order 59 `handbook/scripts/frontgate.sh` reads them from the copy on disk,
  `~/.cache/claude-scratch-larshansen/front-reference/shots-before-jernhaugen/` (`REF` to point elsewhere), or from
  `/tmp/shots-before-jernhaugen` when that copy is missing (`/tmp` does not survive a reboot), with their addresses in
  `handbook/scripts/front-urls.txt`. Never write to either. Should both be lost, `handbook/resources.md` ("The front page's reference
  pictures") says how to take them again from that commit.
- **The deploy** (`.github/workflows/deploy.yml`) runs the tests of `packages/pixelkit`,
  `packages/maze`, `apps/landing` and `apps/viking` before publishing (about two and a half minutes on the
  Pi after order 16, nearly all of it the viking suite, which since order 68 takes about 214 s alone; about 255 s from order 56 to order 67) and stops on red; the viking build fails if its first
  script is over 60 kB gzipped (ADR 0035). Its smoke test greps the live viking script for `Langkaia`, fetches a level chunk
  and the maze's scene chunk named in it, and greps the maze host for `Jernhaugen`. Bun is pinned
  to the Pi's version (1.4.4).

What none of this can tell you: whether a jump feels fair, whether timing windows are humane,
whether sound, touch, gamepad or reduced motion work, whether the maze inside the viking page
behaves (it loads by dynamic import after the screenshot is taken).

## Speed

Lars found the game lagging on a phone (15 November). `?debug&perf` (ADR 0036) says what a frame
draws and who draws it; `?debug&perf&post=<port>` sends the line to `tools/glance/perf.ts`, which makes a table
of many places at once. Stonework and Stortinget's rock are drawn once and copied (ADR 0036); since order 20
what is off the screen is not drawn, Nordmarka's dark is drawn in rectangles not rows, and large or repeated
pieces are kept or stamped (ADR 0041): Nordmarka from 16,600 to 29,100 rectangles a frame at 390 x 844 to
4,200 to 5,700, Bygdøy from about 22,000 to 5,800 to 7,300, Korketrekkeren from about 15,700 to 3,400 to 3,700.
A change like that must leave the pictures byte-identical: take the same addresses from a build before and a
build after (check which build each preview serves) and compare bytes. Every level's numbers are in
`apps/viking/tools/review/o20/perf.md`. Order 21 did Stortinget (27,900 to 29,900 a frame at 390 x 844 to 3,600 to
9,950: what is off the screen is not drawn, its far rock stamped in blocks) and Slottet (13,300 to 17,800 to 9,000 to
9,800: the ground under the street kept, its slopes only on the screen); every level is now under 15,000 at every place
of its walk, the heaviest Bjørvika (14,600) and Vålerenga (14,300) (`tools/review/o21/perf.md`). Order 23 drew fewer at every
place (copied coins, the fjords as planes of copied strips, Bjørvika's most 14,391 to 9,497; the heaviest now Holmenkollen,
11,618: `tools/review/o23/perf.md`). Order 26 drew fewer again at every place (a solid tile is one copy of a textured piece where it
was two to eighteen rectangles; Rådhuset's most 11,105 to 3,758; the heaviest now Holmenkollen, 10,141, copies up to 1,361 a frame at
Stortinget: `tools/review/o26/perf.md`). Next in line: the far
layers' one rectangle per column, colours set on every rectangle, the five stacked canvases. Order 31 kept Stortinget's escalator shafts
(their back walls whole, and the escalators' truss, glass, handrail and steps) as strips copied: at the shafts 1,363 to 2,947 rectangles a
frame at 390 x 844 where it was 4,259 to 6,630 (`tools/review/o31/perf.md`), the pictures byte-identical. No one has measured on a real
phone: the numbers are the Pi's software renderer. Since order 35 `tools/glance/perf.ts` measures every place in one browser (about two
seconds a place, where a browser a place took five; `--each` is the old way), so all of a round's places are measured, not a sample.
Order 69 measured every place of its walk at both phone sizes on its branch and on order 63's build (`tools/review/o69/after.md`, item 4):
nothing grew since order 63 by more than 24 rectangles, and every place is under 10,000; the heaviest now Gamle Oslo's plough fight (9,706
on its side, 9,610 upright), Østensjøvannet's last stretch (9,362), Bjørvika's first hooks (8,247), Langkaia's end (7,987) and Akerselva
by Vaterland (6,737); Holmenkollen, order 26's heaviest, 6,499 at most.

## Line 2: what is built, what order 17 owes

- **Built (order 14)**: line 2 on the map (orange, from Stortinget, the gate until Nabolaget, the
  hoardings), the header's second group of six runes, the shield (ADR 0024) with its touch button,
  the kit's rocking deck, sinking pad and oar bank (`deck.ts`, `sink.ts`, `oars.ts`, with tests),
  a level's own moving ground (`LevelDef.grounds`), throwers that face one way and lead
  (`EnemyDef.faces`, `lead`), and Bygdøy. Numbers in `apps/viking/tools/review/line2/summary.md`.
- **Built (order 15)**: Vigelandsparken (statues that move while his back is turned), Korketrekkeren
  (the sledge, ADR 0026) and Østensjøvannet (lily pads, swans, the heron). Each level's own rules come
  in its file through `LevelDef.rules` (its own enemies by look, ground of its own, the keys, an
  after-step hook, the reach search's carry, the sledge camera's lead); `Play` gained `riding` and
  `ducking`. A thrower may throw straight (`straight`, with `lead` aiming at where they meet) and see
  further (`reach`). `sink.ts` is a chunk of its own that Bygdøy and Østensjøvannet fetch. Numbers in
  `apps/viking/tools/review/line2/summary.md`.
- **How a new line 2 level is added now**: write `levels/<id>.ts` (Bygdøy or Vigelandsparken is the
  model; rules only it has go in its `rules`) and its route in `levels/routes/`; set `built: true` for it
  in `levels/index.ts` and add its loader there; add it to the `LEVEL` pattern in `vite.config.ts` (and
  any swatch or module only it uses to `OWN`: anything not listed lands in the first script); add it to
  `routes.ts`, `debug.ts`'s `AUTO`, `reach.worker.ts`, `levels.test.ts` (`ROUTE`, `GOLD`, `LEVELS`, `NEW`,
  `POLE`), `tools/facts.ts` and `tools/review/common.ts`. From level 12 on he has the shield in the tests
  and the tools (`hasShield: def.rune > 10`). A route on lily pads must never stand on one (run onto it,
  leap from its end): the sloppy player's corrections round a standing spot sink it.
- **Built (order 16)**: Bjørvika (crane hooks: a hop on, a step off, a hoist, rebar, a welder's sparks,
  sheets over shafts in gusts, riveters on a girder) and Gamlebyen (stones that rise as he passes and two
  walls that close behind him, guards that were statues, a tower that builds itself, archers on the wall
  walk, the harbour's longships, the sea serpent). A level's own ground may change the map it is played on
  (`Grounds.map`, `LevelDef.risen`); the reach worker searches such a level with every stone risen and, from
  the start and every flag, with none (ADR 0028). A one-way thrower may be blind nearer than a tile and a half
  (`EnemyDef.blind`). The serpent is `game/serpent.ts`, through the boss slot; its ball goes back by
  `Boss.hurts` and `shoved`; its neck is `Boss.blocks` (ADR 0027). Nothing is under construction (ADR 0030):
  the hoarding, its bubble and `moreToBuild` are gone. The review's tools gained the hesitating player
  (`hesitate=0.2`, ADR 0029) and ways back the route never takes (`RECOVER`); `tryroute.ts`, `reachone.ts` and
  `tune-bjorvika.ts` help build a level. Numbers in `apps/viking/tools/review/line2/summary.md`.
- **Order 17 (done)**: the review of line 2 (`reviews/2026-11-15-line-2.md`) and its order. The serpent
  (ADR 0031): the whole quay is its fight and its ball flies at his height, so nothing can stall it; its hints
  are only said when true; a flag on its quay, and a lost life at any boss never puts him behind its bench
  (ADR 0033); two rises a round after its first hit and its tail after each ball; a neck four times his height
  with a head, a crest, coils, a tail with a fin, lit; the dawn, the torches going out, the rune rising to a
  dragon prow before it can be taken. The shield keeps a jump pressed while it is up and the troll is not frozen
  by it (ADR 0032). The help line comes back when it changes; the shield's key shows at Bygdøy's passage; the
  map's banner names both lines; the longship lies at anchor in view. Each level asks more of its idea:
  Bygdøy's boat in the yard's slip under a slinger, Vigelandsparken's step on a beat between two statues,
  Østensjøvannet's longer crossing with overlapping swans, Bjørvika's jib girder with riveters, its traverse on
  two beats in a gust and rebar where a careless let-go lands, Gamlebyen's varied stepping stones (one late,
  one sinking) and its owl off the dig. The review's tools made honest (ADR 0034); the first script's budget
  enforced (ADR 0035). **Not met**: the order's hearts-a-run targets for line 2 (they were set on the old
  numbers): measured honestly line 2 does not rise (Bygdøy 0.85, Vigelandsparken 2.41, Korketrekkeren 0.21,
  Østensjøvannet 0.73, Bjørvika 1.64, Gamlebyen 1.04 at ±4, against Akerselva 2.40 and Ekeberg 2.80), and the
  serpent is easy for a player who knows its answer. A next order should retune the six against these numbers.
- **What order 16 handed order 17**, kept for the record: What to attack first: (1) the serpent: its neck never hurts and a ball that
  hits him ends the round with a seven-second rest, which keeps naive players alive (no Game over before
  85 s) but may make the fight slow for a person; is the ring of foam seen in time on a narrow screen (it
  rises within eleven tiles of him where it can)? (2) Gamlebyen's stones: the search proves the two extreme
  worlds and every flag's stretch before its stones rise, not every mixed state; the stones rise within six
  tiles, so a fast player may see them come up only just ahead. (3) Bjørvika and Gamlebyen measure 1.6 and
  2.9 hearts a run at ±4 against about 3 and 3.5 wanted: Bjørvika is the clearest miss (its hooks, once
  the hop off was a step, cost almost nothing; what it loses is to walkers and the rebar). (4) The hesitating player is a crude model: it
  stops on a sinking pad as readily as on a stone; the lake was eased for it (lily pads 1.7 s), the sledge's
  feel at speed and the statues' rule are still unreviewed.
- **First script**: 55.80 kB gzipped after order 42 (55,730 bytes by GNU gzip; ADR 0035 amended, `apps/viking/tools/review/o42/`): 58.65 to 55.70 kB for room,
  what only later files use moved into files that already existed (the kit's swatches no first-script code draws with, the runes as pixels, the cannon's
  and drum's look, the harness, the card after a rune filled in) and the dead plain carrier and ledge taken out; then the plate waiting for the
  opening card, the pad hidden under it, the map's boards kept off the pad (about 0.07 kB) and the bubble's edge (the kit's, 0.05 kB). `feel`'s file
  43.89 to 46.12 kB gzipped. 58.65 kB gzipped after order 41 (58,625 bytes by GNU gzip, 74 more than order 40's: the hearts' edge, 7 bytes, the page asking the map's look for how its stations' boards are laid, about 52, and the chunks' names it carries; the boards' rows themselves, the padlock, the pad's looks, the bar's icons and the cards' are in the map's lazy file, `feel`'s, the pad's and the stylesheet, which the first script's budget does not count: the stylesheet 3,983 to 4,620 bytes gzipped); the mended tells in their levels' files (Bjørvika 7.11 to 7.24, Gamlebyen 16.15 to 16.26, Østensjøvannet 7.35 to 7.41), the rune's rim and the "!" and arrow in `feel`'s file (43.72 to 43.89), the map's look 7.25 to 7.58. 58.56 kB gzipped after order 40 (58,551 bytes by GNU gzip, 21 more than order 39's: the page tells `afterDark` whether the level's bracteate was found before, `PAGE.owned`, 24 bytes, and the chunks' names it carries); the line round what he takes and the redrawn props are in `feel`'s file (42.77 to 43.72 kB gzipped), the mended tells in their levels' files (Stortinget 10.18 to 10.26, Gamlebyen 16.12 to 16.15, Østensjøvannet 7.31 to 7.35, Bygdøy 9.97 to 10.01, Ekeberg 7.75 to 7.77), the balusters and the fire baskets in Slottet's and Akershus's. 58.55 kB gzipped after order 39 (58,530 bytes by GNU gzip, 18 more than order 38's: the page marks what it throws, `THROWN` in `render/sprite.ts`, and the chunks' names it carries); the glow for what is thrown is in `feel`'s file (42.73 to 42.77 kB gzipped), the redrawn figures in their levels' files, the shared looks' and the maze's scene file. 58.53 kB gzipped after order 38 (58,512 bytes by GNU gzip, 10 more than order 37's: the hook a page-less tool is handed what a
  look draws plain, `noPage.plain` in `render/sprite.ts`, and the chunks' names it carries); the birds, the scooter's own colours and `?debug&natural`'s
  switch are in `feel`'s file (42,514 to 42,747 bytes), the raven and the dweller in the maze's scene file (19,500 to 19,667). 58.52 kB gzipped after order 37 (58,502 bytes by GNU gzip, 215 more than order 36's): the maze's way out that falls
  back where Back has nowhere to go (`game/wayout.ts` and its call, 0.13 kB), the kit's bubble keeping off the safe sides, the call that
  sets a pretended notch under `?debug` (the kit's `safe.ts` itself is in `?debug`'s file: `vite.config.ts` says so, or it lands here).
  His back and face (`pixelkit/himviews.ts`) are the maze's alone and go in its file (`vite.config.ts` leaves them to it): the maze's
  scene file from 18.41 to 19.50 kB gzipped. 58.32 kB gzipped after order 36 (58,292 bytes by GNU gzip, 169 more than order 35's): the maze's way in under `?debug`
  (its harness fetched then), the maze told the page is a touch screen, the maze's help line for the device, and the feather's line at the
  mound wrapped at a narrow screen (the kit's `wrapLines`). The maze's own file grew (its scene chunk 14.7 to 18.4 kB gzipped); his frames
  and the feather, moved into the kit, are still in `feel`'s file. 58.14 kB gzipped after order 35 (the stepped page's music asked every step, a frame over emptied canvases:
  0.06 kB). 58.08 kB gzipped after order 34 (the page asks a level's own music once a frame and shows its shouted line: 0.14 kB; the
  tune itself is in the encore's chunk, 8.6 to 11.2 kB gzipped). 57.94 kB gzipped after order 33 (57,903 bytes by GNU gzip, 1,691 fewer than order 32's build): the kit's synth, the page's
  drawing after dusk and of the rune's flight (`render/dusk.ts`) went into `feel`'s file, which the first scene waits for, and the maze's
  feather drawing with the maze (ADR 0053, amended: without `feel`'s file the page is silent and nothing keeps its light after dusk).
  59.60 kB gzipped after order 32, as after order 31 (59,594 bytes by GNU gzip, 2 fewer: only the chunks' names it
  carries changed). 59.59 kB gzipped after order 31 (the camera giving `--bar` to CSS; the rest is the chunks' names it carries).
  59.55 kB gzipped after order 30 (the plain drawings without `feel`'s file, the bare map's line 2, the encore's
  file fetched ahead, `?debug&card`'s hook). 59.34 kB gzipped after order 29 (the encore's stop on the map with every rune, its route in the page, its card
  and best time, `Boss.ends`; the encore itself is a chunk of its own, 8.6 kB gzipped, and its words are in `feel`'s file). 59.07 kB gzipped after order 28 (Langkaia's sauna rafts, club hut, diving tower, boat and posts moved to the props kit in
  `feel`'s file behind one hook, `TEXTURED.prop`, and the shed walls behind `TEXTURED.walls`; the kit's flat lamp post and panel door, which no
  level calls now, left the script). 59.51 kB gzipped after order 27 (the lean as a shape is recorded and the glow's bookkeeping in `render/sprite.ts`,
  the story's hooks in `main.ts`, the map's story sign in `kart.ts`, the new blurb; everything else of it, the neons' ramps, the natural
  ramps, the marks' drawing, the story's words, in `feel`'s file and the levels'). 59.06 kB gzipped after order 26 (the hooks for the textured set in `render/tiles.ts`, `main.ts` and
  `render/furniture.ts`; the set itself is in `feel`'s file, which grew from 20.6 to 28.0 kB gzipped). 58.86 kB gzipped after order 25 (unchanged by it: line 2's drawings are in their levels' files, the crowd's
  and the sledge's in `feel`'s). 58.86 kB gzipped after order 24 (the small things' drawings to `feel`'s file). 59.44 kB gzipped after order 23 (see "Order 23"). 59.85 kB gzipped after order 22 (the outline's dark line and its rings after dark, the paint's marks and
  worn ends, the lips, the haze's air; to make room the careful walk to a clicked spot, `game/careful.ts`, is a chunk fetched
  with the first click. The grain study is a chunk of its own, and anything another chunk imports from the first script makes
  it export more: the study's sheet of subjects is made outside the page for that). Before: 59.47 kB gzipped after order 21 (the banner kept off what matters, the pad's loading; the pad and
  the camera's room for it, `render/pad.ts` and `game/frame.ts`, 3.1 kB, are a chunk fetched on a touch screen only). Before: 59.00 kB gzipped after order 20 (`kept.ts` and the kit's `dark.ts` are chunks of their own now;
  the far layers' `climbed` and `lift` came in). Before: 59.43 kB gzipped after order 19 (its answers to events are `render/feel.ts`, a chunk fetched
  with the first scene, which took the old sparks, the beaten enemies' puff and the page's freeze with it). Before: 59.70 kB gzipped after order 18 (60 is the budget, and the build fails over it; order 18 allowed
  59.8). Earlier: 59.18 kB after order 16 (order 16 allowed 59.5). Order 15 moved Nordmarka's
  night drawing out of `main.ts` into `render/night.ts`, which comes with Nordmarka. Left to move: the enemy
  looks that two or three levels share (`render/pickups.ts`). Never alias a palette namespace in a level
  (`const P = PAINT`): it pulls the whole namespace into the first script.

## Order 18: seen at a glance

Lars played on his phone after the speed fix. Order 18 (`orders/18-seen-at-a-glance.md`, with two sections the
planner added the same day): the card after a level takes him out to the map (ADR 0037); Nabolaget is shown as
Vålerenga (ADR 0038); the header's runes are gold tiles with a tick or empty dashed slots, the level ringed;
and colour says what a thing is (ADR 0039, DESIGN's "Colour says what a thing is"): enemies a quarter larger,
outlined, in a palette of their own; what he stands on with a mint top; pickups, him and the bosses' tells held
apart; `render/palette.test.ts` holds it. What it left:
- Boxes grew only on eight levels (Holmenkollen, Nordmarka, Ekeberg, Vålerenga, Bygdøy, Vigelandsparken,
  Korketrekkeren, Østensjøvannet). On the other eight growing cost the sloppy player more than 0.3 hearts a run
  (the bound then; [ADR 0131](../adr/0131-how-much-harder-or-easier.md) has today's),
  so their enemies keep their old boxes and are drawn to them (`keepBoxes`); `tools/review/o18/summary.md`.
- His tunic's blue is held off every field by day only: under the evening tint the game's water comes within
  5 to 7 of it. (Order 19: a warm rim round him after dusk tells him apart, tested.)
- Carriers, decks and pads keep their own bodies (wood, balsa, lily pads); only their top edge is from the
  platform palette. One-way ledges are wholly in it.
- Doors, benches and signs were not recoloured; flags got the tick when raised. (Order 19: doors, benches and
  signs are marked at their corners in one cyan, `ROLES.use`.)
- Unplayed: none of it has been seen on a phone.

## Order 19: felt at a glance

Order 19 (`orders/19-felt-at-a-glance.md`, ADR 0040, DESIGN's "What just happened") made what just happened
readable: every event answers within two frames, where it happened, in its role's colour, with a sound of the
kit's synth (each its own), and with a still answer under reduced motion. The answers are `render/feel.ts`
(lazy); they read the play and never write to it. What to know:
- **The page no longer freezes the rules** after a stomp or a hit. The hold after a hit is the picture only
  (four steps). The page and the tests now run exactly the same game; `render/feel.test.ts` holds it, and the
  sloppy player's runs on Akershus, Bygdøy, Nordmarka and Gamlebyen (seeds 201 to 260) are byte-identical
  before and after (`tools/review/o19/after.md`).
- **Looking at an event**: `?debug&steps=0&on=<event>` steps to it; `bun tools/glance/strips.ts` makes frame
  strips of every event in `tools/glance/events.tsv` (a strip is made in the page and sent to the tool, so its
  size is not the window's); `?debug&perf&on=<event>&skip=6` measures a frame with the answers in the air;
  `?debug&look=x,y` puts the camera on a point (the contact sheets' subjects; `tools/glance/sheet.py`).
- **Tells**: what gives way trembles (`Standing.soon`, `shiver`); every thrower's wind-up changes its outline by
  18 pixels or more (the gull, slinger, archer and ring-thrower were given bigger poses; a woken guard levels
  its halberd). Tested.
- **Things to use** (doors, benches, signs) are marked at their corners in `ROLES.use`, a cyan held off every
  field and role; the bubble naming the key is framed in it. **His rim** after dusk tells him from the water.
- **The header** from 760 to 1279 px (with sixteen runes to 1359) puts the run on a row of its own: it was
  pushed off the right edge, the clock and hearts with it.
- **Unplayed**: none of it has been heard or seen at speed by a person. The sounds were checked as recipes
  (each different, the near ones apart by register, direction and noise), never listened to on the Pi.

## Order 20: the places at their best

Order 20 (`orders/20-places-at-their-best.md`, ADR 0041, 0042). What to know:
- **Speed.** See "Speed" above. `kept.ts` has `kept` (a piece in its place), `keptStrips` (a large piece in 128 px
  strips), `stamp` (a shape alike wherever it stands, on any layer) and `seen` (is this piece of the street on the
  screen at all); a level that draws across its whole length should use them. The sloppy player's run files on
  Nordmarka, Bygdøy, Korketrekkeren and Bjørvika (seeds 201 to 260, ±2 and ±4) are byte-identical before and after.
- **Flat places.** `tools/glance/walk.ts` walks every level along its route, a place every twenty columns, and
  `tools/glance/flat.py` marks the pictures with a plain area over about a third of the view or an empty far
  backdrop. What each marked place was given is in ADR 0042 and `tools/review/o20/flat.md`. Akershus's far layers
  rise when the view climbs the walls (`climbed` in `render/backdrop.ts`); Slottet's city and hills rise with
  Karl Johan. Left: Nordmarka's dark (by design) and one picture high on Holmenkollen.
- **LEVELS.html's pictures** have their addresses in `apps/viking/tools/pictures.tsv`; `bun tools/pictures.ts
  <base> [name ...]` takes them again from a served build (the dawn at Gamlebyen's prow needs its `wait`).
- **Left from order 19, done**: the walls that close behind him in Gamlebyen tremble and throw dust where they will
  rise, from the moment he is past until they rise; a sledger leans in before it sets off; turning between two
  statues makes one sound; Bjørvika's hooks clunk coming in to a landing and ding-dong as they turn (named by
  `LevelDef.landings`, so the moose and the chairlift stay quiet); Langkaia's one-way ledge crop in the platform
  sheet is away from the sign.
- **Unplayed**: none of it has been seen at speed or heard by a person.

## Order 21: in the hand

Order 21 (`orders/21-in-the-hand.md`, ADR 0043, DESIGN's "In the hand"). Lars plays on a phone; nobody can touch one from
this Pi. What to know:
- **Looking at a phone here.** `tools/glance/hand.ts` opens a screen state in headless Firefox told it has a coarse
  pointer and a pixel ratio of 3 (a phone's), at any size, and measures from the page (it serves the game through
  itself, so its page can read the game's): the bar, the pad and every target, the help line, the cards, and from
  `?debug`'s `window.__game` where he, the enemies and the pickups are and where the banner is drawn (`drawn`).
  `--turn` turns the phone after the first measuring; a headless Firefox delivers no resize observations, so the tool
  calls `__game.layout()`, as the page's observer would. `hand.tsv` lists the states; `hand-table.ts` makes the tables
  (`tools/review/o21/before.md`, `after.md`). `?debug&touch` shows the pad without a touch screen.
- **The pad** is `render/pad.ts`, a chunk fetched on a touch screen only (with `game/frame.ts`): `padLayout` places
  the controls (the same slots whatever is shown; the way in and the shield share one), `createThumbs`/`wireThumbs`
  follow each finger, `frame` folds the bar during a level, dims what has nothing to do and places the help line's
  note; `roomy` (`game/frame.ts`) stands him two thirds down the screen above the pad's bottom row and lifts him over a
  button he would otherwise be under. On a notched phone on its side a turn beside a button the notch had pushed in jumped
  the camera (up to 76 px in a frame); since order 37 the camera eases for the ground ahead either way and it does not (ADR 0043 amended).
  The pad's markup is the viking page's own (`index.html`); the kit's `wirePad` is the front page's alone now.
- **The bar on a phone** is CSS (`styles.css`, "The bar on a phone") on the body's `touch` and `playing` classes; the
  cards read `--bar` to keep below it.
- **Not on a phone during a level**: the restart (the Game over card starts a level again), the gold count, the links.
- **On its side the game is drawn larger** than before order 21: the stage is the window's whole height now, so the
  kit's sizing gives 2 CSS pixels to an art pixel at a pixel ratio of 3 (1.33 before): 26 tiles across 844 px, not 40.
- **He stands higher** on a touch screen: two thirds of the way down the screen above the pad's bottom row.
- **Speed**: see "Speed" above; Stortinget's and Slottet's pictures are byte-identical before and after (both sizes,
  day and night).
- **Unplayed**: none of it has been touched. The list for a person with a phone is in the order's hand-back.
## Order 22: paint and grain

Order 22 (`orders/22-paint-and-grain.md`, ADR 0044, `GRAIN.md`). What to know:
- **The paint (part A, live).** What hurts on touch and moves is outlined in the warning red with a near-black line
  inside it; no body is that red (bodies plum, orange, poison, pink, a cool white). What moves and cannot hurt is
  outlined in `ROLES.calm` (a pale blue-white); a statue, a guard or a swan that turns on him turns red and a "!"
  springs up over it. Outlines keep their light after dark (`rings` in `render/sprite.ts`; the old pale rim is gone).
  What he stands on has yellow paint on its top edge (marks where it moves, dashes where it gives way, worn at the
  ends), and so do the lips of ground before a fatal drop, a hook's block and a statue's head while it is a step.
  The gold of what he takes is a deep amber (`COIN.gold`); the third rail's cover is red. `tools/glance/yellows.ts`
  lists every yellow a level paints; the palette test holds that only the paint, Rådhuset's bells (bronze since order 52: its clock hand now) and lamps' light are
  near the paint's yellow.
- **The haze (A6).** The far layers fade toward the level's air (0.5, 0.4, 0.3), the street's backdrop 0.08, on the
  fill each pass already made (the street's backdrop gains one fill a frame); `tools/glance/haze.ts` prints each level's band, and the palette test holds it.
  Every level has three far canvases at 0.12, 0.2 and 0.4 of the camera (Gamlebyen and the map two): the canvases are
  the kit's, shared by all levels, so a level's speeds are not data to change in one line.
- **The grain study (part B, not live).** `?debug&grain=0|1|2|3|depth` on Langkaia's quay and Stortinget's platform
  (addresses in `GRAIN.md`): the subjects drawn as per-pixel maps (`src/grain/maps.ts`) at today's grain and twice as
  fine. Lars chooses; no ADR yet. Its pictures are in `docs/games/shots/grain/`. An upright phone at a device pixel
  ratio of 3 is photographed as a window of 1170 x 2532 at a ratio of 1 (the same art pixels on the same device
  pixels; headless Firefox here ignores `layout.css.devPixelsPerPx`).
- **The shots.** `tools/glance/paintshots.ts` (the movers' and pickups' sheets), `skies.ts` (day and each level's own
  sky for every sheet), `grainmaps.ts` (the study's maps as JSON).
- **Unplayed**: none of it has been seen on a phone or at speed.

## Order 23: alive

Order 23 (`orders/23-alive.md`, ADR 0045 to 0048, DESIGN's "Frames, shadows and depth"). What to know:
- **The grain is decided** (ADR 0045): the same grid, better drawn. New drawings are per-pixel frames with a ramp of tones
  and a lit side (`apps/viking/src/alive/frames.ts`). Drawn so far: him (every frame), Langkaia's pigeon, gull and rat,
  Akershus's crow, guard and brazier, Rådhuset's standing gull and the scooter, the skilling and the cheese. Orders 24 and 25
  drew the rest (see "Order 24" and "Order 25"); what is left is scenery, listed in `apps/viking/tools/review/o25/old-style.md`.
- **Frames come from what the rules keep** (ADR 0046): him in `alive/him.ts` (picked by `render/feel.ts`, which now draws
  him: the page gives the kit's overlay an alpha of nought once feel's file is here); the looks drawn as frames in
  `alive/foes.ts`; every other look's cycle, breath and bob from `parts` (`alive/parts.ts`, out of the first script); a
  beaten enemy's three-frame death (`alive/death.ts`). `alive/census.ts` draws every look in every state;
  `alive/frames.test.ts` holds that each has its frames. Sheets: `bun tools/glance/frames.ts > f.json; python3
  tools/glance/framesheet.py f.json <dir>`.
- **Shadows** (`alive/shadows.ts`), never on water; held by the palette test against every role but his blue.
- **Depth** (ADR 0047, `alive/depth.ts`): the receding plane (`plane`), pieces of a far layer at their own speed (`spedX`),
  a boat on the fjord, things in front of him (`alive/fore.ts`, where `fore.test.ts` allows: nine levels; `bun
  tools/glance/fore.ts` lists where there is room).
- **The edge** (ADR 0048): `JUMP.coyoteSteps` is 10. The reach search can try a late jump off an edge (`search`'s `edge`,
  only `tools/review/edge.ts` asks for it). The sloppy player's runs before and after are in `apps/viking/tools/review/o23/`.
- **The alert mark** swells and shrinks twice, on more moments; an arrow at the screen's edge for a thrower or flyer about
  to come in (`EDGE_ARROWS` in `render/feel.ts`).
- **First script**: 59.44 kB gzipped (59.85 after order 22): the shared enemies' and the small things' old drawings and
  `parts` moved to feel's file.
- **Unplayed**: none of it has been seen at speed. What only a person can judge is in the order's hand-back.

## Order 24: line 1 redrawn

Order 24 (`orders/24-line-one-redrawn.md`; DESIGN's "Frames, shadows and depth"; numbers in `apps/viking/tools/review/o24/`). What to know:
- **Line 1 is drawn as frames** (ADR 0045): the shared looks (`render/looks.ts`), line 1's own kinds in their levels' files, the
  troll and the plough (shaded pixel by pixel in five tones a material, every tell where it was; the troll's eyes in the dark
  follow its head), the sheep, the moose, Slottet's parade and Guard, the chip, the cone and the snowball, and the small things
  (`alive/things.ts`: the bench, the bracteate, the rune stone, the flag the game flies, the ski pole, the feather; the shield
  in `game/shield.ts`). What is left is line 2's own (`tools/review/o24/old-style.md`). The enemy palette has no tone to add:
  `tools/glance/tones.ts` finds no brown or dark orange that passes the palette test.
- **The first script** lost the bench's, the bracteate's, the rune stone's and the sheep's drawings to `feel`'s file (hooks in
  `LOOKS`, plain shapes if that file never comes): 59.44 to 58.86 kB gzipped.
- **Places live** (section 2): water laps at quay walls (`lap`, a hook in `drawWater`); the keep's fire baskets and Jernhaugen's
  torch flicker, Ullevålseter's lamp gutters; the serpent breathes reared and rocks in its daze (its pixels are order 25's); far
  birds over Slottet and Akerselva, smoke from two of Vålerenga's chimneys.
- **Things in front** are a mast, a lamp post, a trunk a person knows, a half again larger than the street, in a dark tone of
  the level's air, measured from under the page's bar (the canvases run on up behind it: order 23's mast had its head hidden
  there, which is why it read as a line), never over the banner, and faded out while a bubble is up or he sits.
- **The edge** (section 3, `tools/review/edgeplace.ts` replays a seed with 6 and 10 side by side): every place where 10 did
  worse is a short drop (one or two tiles, 11 to 16 steps of fall) followed by a jump: there the 10 steps after leaving an edge
  overlap the 6 steps a press is kept before landing, and a press meant for the landing fires in the air. Langkaia's deck
  pigeon, Akershus's brazier and Vålerenga's fox were moved a tile; Akershus then does no worse anywhere, Langkaia and Vålerenga
  still do at ±4 (see `o24/sloppy-edge.md`). Ekeberg's and Stortinget's runs that left the route are the sloppy player's (the
  sheep crossing; the last stairs), not a person's. Going back to 6 or to 8, or a rule that keeps such a press for the landing,
  is for Lars to choose.
- **Unplayed**: none of it has been seen at speed or on a phone.

## Order 25: line 2 redrawn

Order 25 (`orders/25-line-two-redrawn.md`; DESIGN's "Frames, shadows and depth"; numbers in `apps/viking/tools/review/o25/`). What to know:
- **Everything that moves or is picked up is drawn as frames** (ADR 0045, carried through): line 2's own kinds in their levels'
  files, the sea serpent (its head a map, its body, coils and tail in five tones of scale, every tell where it was), the heron,
  line 2's shots; and what a walk through all sixteen levels and the map found still in rectangles: him lying back on the sledge
  and the sledge (`levels/korketrekkeren.ts`), the crowds at Slottet and Holmenkollen (`person`, `crowdFlag` in
  `alive/things.ts`, each copied), Bjørvika's welder. What is not drawn so is scenery, listed with its reason in
  `tools/review/o25/old-style.md`. The mallard is shared by the river and the lake (`render/looks.ts`).
- **A kept box**: a look drawn for the box its level keeps passes `fit` to `drawFoe` and is not squashed to it (Bjørvika's,
  Gamlebyen's, the lake's coot, Stortinget's flying pigeon and track rat). `frames.test.ts` now also holds that every look
  of every level is drawn pixel by pixel (its body in runs one pixel high).
- **Vigelandsparken's statues** are one figure in four poses: watched, granite with lichen or bronze with verdigris in the
  park's own tones; walking, the enemy's colours, eyes open, a stiff stride whose legs never meet. The moment one turns is
  as before: colour, outline, the "!".
- **The troll after dusk**: its two lightest tones are noted as it is drawn and drawn again, faint, over the forest's dark
  (`overDark`), where the night's lights would not show (drawing only).
- **Looking at things**: `tools/glance/serpent.ts` (the serpent in every state), `states.ts` (a look in chosen states: a
  watched statue, a calm swan, a guard as stone), `line2shots.ts` (the addresses for the pictures in place, the serpent's
  states along the route among them), `frames.ts` (line 2's shots and the heron too); `?debug&fall=<steps>[&gold]` shows the
  maze's feather falling onto him.
- **First script** unchanged, 58.86 kB gzipped. **Speed**: against order 23's table no place rose more than 10 rectangles a
  frame (Nordmarka's dark) and none draws over 11,466; the crowds draw 150 to 270 fewer (each person copied); the troll's fight
  after dusk +78, the serpent's +11 to +19 (`tools/review/o25/perf.md`).
- **Unplayed**: none of it has been seen at speed or on a phone.

## Order 26: the ground under him

Order 26 (`orders/26-the-ground.md`, ADR 0049, DESIGN's "The ground under him"; numbers in `apps/viking/tools/review/o26/`). What to know:
- **The textured set** is `apps/viking/src/alive/ground.ts` (in `feel`'s file). A level names its materials (`Grain`) in its
  own file and draws its tiles with `tile`; the shared letters, the bed under water, the one-way ledges' bodies under the
  paint and the ground under the map on a tall screen (the level's own ground, buried) come through `TEXTURED` in
  `render/tiles.ts`. Until `feel`'s file has come the shared letters are drawn as before; the levels fetched later import
  the set with it.
- **Props at arm's length** drawn as pieces: the sign boards on their posts (every level), the T-bane's entrance (every level),
  the plank doors (Langkaia's shed, Nordmarka's mound), the bollards on the quays, Vålerenga's gravestones and its slate roofs,
  the crates, Stortinget's ticket gates and signal cabinet. Not done: lamp posts, railings, ladders, the panel doors (the kiosk,
  the home), the sauna, the sheds' plank walls, the rowing boat, Holmenkollen's padded rail (`o26/before.md` lists them).
- **Held by tests**: every solid tile is the set's but the named that are not ground (`alive/ground.test.ts`, with reasons);
  every material keeps the band; no new tone nearer a role than before (`render/palette.test.ts`, against
  `alive/ground-before.json`). Korketrekkeren's snow body and Østensjøvannet's bed are still order 20's own pixel drawings (with
  their stones, roots, shells), named in the test.
- **Looking at it**: `tools/glance/groundsheet.ts` and `groundsheet.py` (every surface, outside the page, before and after);
  `tools/glance/ground.ts` (each level's ground against the roles and the figures).
- **Added the same evening (sections 3b to 3d, Lars's words in the order):** every small Norwegian flag is Norway's at a glance
  (the hand flags of the parade's children and of the crowds at Slottet and Holmenkollen 7 x 5 in two or three waves, `handFlag`
  and `HAND_WAVES` in `alive/things.ts`; the far blocks' roof flags and the map's palace flag 7 x 5; the wall flags, Stortinget's,
  the palace's, Holmenkollen's tower's and Akershus's the game's own rippling cloth, `flagFlying`); every spruce ends in a spire
  (Holmenkollen's path, near row and old spruce had a flat top tier five wide, the tip never drawn; Nordmarka's street and middle
  rows, Korketrekkeren's, the far shore's over the fjord; the map's already had tips); the rat's tail is as long as its body,
  trailing and swinging (the track rat's streams behind rising and flies out to the side falling, so its head stays where he lands);
  the wasp is amber and black (`ENEMY.amber`, a body colour added to the enemy palette, passing the palette test as every body does:
  no exception named), its wings the palette's white (a grey-white came within 2 of the snow).
- **The risk the order named** (textured ground hides figures): the surfaces' local contrast rose from 2.4 to 3.6 (mean L*
  difference between neighbouring pixels), the figures' dark line against the ground is 30 to 85; where it rose most is in
  `o26/after.md`. Unplayed: none of it has been seen at speed or on a phone.

## Order 27: the neon invaders

Order 27 (`orders/27-the-neon-invaders.md`, ADR 0050, DESIGN's "The glamour"; numbers in `apps/viking/tools/review/o27/`). What to know:
- **The glamour is the enemies' colour, given a reason.** Natural is Oslo, neon is the glamour. The neon family is `ROLES.glamour`; each
  level leans its two neons (`LEANS` in `alive/glamour.ts`, applied by `lean` in `render/sprite.ts` as a shape is recorded, so the
  palette test sees what the page draws); every glammed frame gets a two-neon sheen on its lit top (`sheened`); after dark each invader
  glows in its own neon under its outline (`glows`, `invaders` in `sprite.ts`, made once a shape).
- **Every figure is one map twice**: glammed with its marks (pieces marked `glam`, `mark` in `alive/foes.ts`; a frame keeps `bare` and
  `marks`) and its natural self (`NATURAL` in `alive/natural.ts`). `glam.mode` says how a look draws now; anything drawn outside `drawFoe`
  honours it itself (the statues, the ringers, the salmon). The census draws both and the ending; `alive/natural.test.ts` holds them.
- **Nobody dies any more**: a stomp breaks the glamour (`drawBreak` in `alive/death.ts`, through `feel`'s `beaten`), and a rune's ring of
  daylight lifts it from what is in view (`feel`'s `lifted`, through `main`'s `foe`). Drawing only: the rules are untouched (the sloppy
  player's runs on Langkaia, Slottet, Nordmarka and Gamlebyen, seeds 201 to 260, are byte-identical before and after).
- **The story** is `game/story.ts` (in `feel`'s file: `vite.config.ts` puts it there): every line, both languages, alternatives beside
  them. The opening card is shown once (`localStorage["viking.told"]`) and told again by the map's sign by Langkaia's station
  (`STORY_SIGN` in `kart.ts`, its words filled by `kartArt.ts`).
- **The invaders' scenery** is `alive/invasion.ts` (`PLACES`, held by `invasion.test.ts`; `tools/glance/invasion.ts` finds places); the
  map's mirror balls are drawn over every station not yet cleared.
- **Looking at it**: `tools/glance/frames.ts` (every figure glammed, natural and its ending), `tools/glance/stomp.ts` (a stomp's strip),
  and `?debug&steps=0&on=<event>&skip=N` alone now takes a picture of a moment (it did only with `perf` or `strip`).
- **Unplayed and unheard**: none of it has been seen at speed or on a phone, and nobody has heard the four stings.

## Order 28: the last flat things

Order 28 (`orders/28-the-last-flat-things.md`, ADR 0051, DESIGN's "Props at arm's length"; numbers and pictures' places in
`apps/viking/tools/review/o28/`). What to know:
- **The table first.** Every thing still flat in or beside the lane, and the map, with what he does with it, whether it fits its
  level, whether the glamour should touch it and the decision: `o28/before.md`; what became of each: `o28/after.md`.
- **The props kit** is `apps/viking/src/alive/props.ts` (in `feel`'s file): `lamp` of four kinds by place, `railing` of three, `plankWall`,
  `panelDoor`, `post`, `ladder`, `leg`, `rowboat`, the sauna rafts' pontoons and cabins, and `prop` for a level's own piece. Every prop is a
  per-pixel piece in a material (`Stuff`), kept and copied. Langkaia (first script) reaches it through `TEXTURED.prop` and `TEXTURED.walls`.
  The kit's own `lampPost`, `panelDoor`, `walls` drawing are the front page's and untouched.
- **Drawn**: the lamp posts at Rådhuset (the square's), Gamlebyen, Vålerenga and Ekeberg's viewpoint (the old town's cast-iron lantern),
  Vigelandsparken's bridge (a park lantern in its iron); railings at Ekeberg's viewpoint, Rådhuset's balcony, Slottet's pond, Vålerenga's
  terrace, the diving tower; plank walls of Langkaia's sheds and club hut and Vålerenga's yellow and red houses; the kiosk's and the home's
  doors; the sauna rafts, the rowing boat, the diving tower's legs and ladder, the posts under the club's deck; Rådhuset's ferry and
  gondola; Slottet's balusters and crowd barriers; Holmenkollen station's posts; Akershus's fire baskets; Bjørvika's mesh fence and
  container; every sign board's post; the rope at Vigelandsparken's broken span. **Left alone, with reasons** (`o28/before.md`): the
  trains and trams (drawn a column at a time, clipped by tunnels and track), the bells, the logs and buckets, the chairlift, the hoist,
  windows, lanterns and torches that already flicker, the Opera's door.
- **The line map** (`levels/kartArt.ts`): every station's skyline is a piece of its own, the piers stand in the water, the decks have joints
  and bolts (line 1's `L` tile is drawn by the map's `tile` now), the station marks are enamelled, the water darkens in bands (a rectangle
  a band where it was one a screen column), the door Hjem is the stage tower's cladding, and the mirror balls hang from a bracket on
  the rune stone.
- **What the invaders throw** trails three pixels of its level's first neon (`trails` in `render/feel.ts`): drawing only, never once the
  shield has spent it, never inside the rune's ring, never with reduced motion. The shots themselves are as they were.
- **The ground's own band** (`render/palette.test.ts`, "the lane's ground keeps a band of its own"): saturation and the spread of value by
  area, and every material's neighbouring pixels at most a sixth of the figures' contrast apart; the fortress at Akershus and
  Gamlebyen's quay planks were quietened to pass it.
- **The first script in a worktree** (order 27's open question): not reproduced; what was ruled out and what was found (vite under Bun
  measures 0.84 kB more and fails the budget) is in `o28/after.md` and `handbook/lessons.md`.
- **Looking at a prop**: serve two builds side by side, take the same addresses at `--size=1280x850` (four screen pixels an art pixel),
  and `python3 tools/glance/diffcrop.py <out> <before> <after>` crops both to what changed.
- **Unplayed**: none of it has been seen at speed or on a phone.

## Order 29: the encore

Order 29 (`orders/29-the-encore.md`, ADR 0052, DESIGN's "Loki at the encore"; numbers and pictures' places in
`apps/viking/tools/review/o29/`). What to know:
- **Gated by every rune, gating nothing.** `kartDef` adds the stop (`ENCORE_STOP` in `levels/index.ts`, the door `E` at column 109 of a
  map 115 wide) only when `allRunes(progress, ORDER)`; otherwise the map is `kartMap(open)` exactly as before (tested for every set
  with one rune missing; the pictures compared byte for byte, `o29/map.md`). The page lets `#encore` open only then (or under
  `?debug`). It is not in `LINE`, `ORDER` or `BUILT`, so no test or count that walks the stations sees it.
- **A level with no rune.** `rune: -1`; its card's title is its landmark ("The encore · Middelalderparken") and its last line its
  `cardLine`; the level ends when the boss slot's `ends()` says so (`play.ts` stops the clock); the page saves `best.encore` and shows
  the card on the boss's `gone` event (`main.ts`).
- **Loki** is `game/loki.ts` (rules), `render/loki.ts` (drawing), `levels/encore.ts` (the stage): one chunk (`vite.config.ts`, `OWN`).
  His frames are built from a rig of parts (head, wig, shades, jacket, sweater, limbs drawn as two- and three-pixel strokes between
  joints), so a pose is a list of joints; `tools/glance/loki.ts` writes his sheet for `framesheet.py`. His glammed colours are the enemy
  palette's; his plain ones are held off every neon and role by `levels/encore.test.ts`.
- **His tells** are the bosses' own lengths (club 60, rev 60, ring 90 steps), tested against the shortest of the three bosses' (60).
- **The route and the sloppy player**: `levels/routes/encore.ts` (one closed-loop fight move); the encore is in `tools/review/common.ts`
  (with the pole and the shield), so `bun fresh.ts levels=encore` measures it.
- **The words** are a block of their own at the end of `game/story.ts` (`ENCORE`, `ENCORE_ALTERNATIVES`); a test holds every line
  above it to its hash on `origin/main`.
- **Unplayed and unheard**: nobody has seen it at speed or on a phone, or heard the four new stings.

## Order 30: small debts

Order 30 (`orders/30-small-debts.md`, ADR 0053; numbers and pictures' places in `apps/viking/tools/review/o30/after.md`). It added
nothing new. What to know:
- **Without `feel`'s file** (ADR 0053): every hook the first script calls into `feel`'s file (`TEXTURED` in `render/tiles.ts`) has a
  plain drawing where its thing stands; Langkaia's props had none (`TEXTURED.prop?.(…) || R(…)` now). Levels fetched later import
  `feel`'s file with them, so they never draw without it. The map without its look (`BARE`, now in `levels/kart.ts`) draws line 2's
  deck and gate. `levels/lazy.test.ts` holds all of it.
- **The encore, finished off**: its stop on the map keeps its neon's light after dark, with a glow of its first neon round the tubes
  (`light()` in `kartArt.ts`'s `encoreStop`), until the encore is seen; Loki's club is drawn at the troll's size (raised, all of it
  the tell's violet); with every rune the map fetches the encore's file when the page is idle (`ahead` in `levels/kart.ts`), never
  with a rune missing.
- **Reduced motion** is held by `render/reduced.test.ts`: every place the drawing reads the clock to turn something on and off (in
  the app and the kit) is held with reduced motion or named as an idle or a cycle; every boss held at each move, every ledge's
  warning and the map drawn with the clock running. It found the kit's oars blinking their warning and Slottet's banners
  theirs, Stortinget's platform board scrolling, the dawn's rays, the fountain's streaks, the serpent's daze and the parked
  plough's wisp running; all held now.
- **`?debug&card`** shows a level's card at its end as its rune would (line 1's ending on Vålerenga with every rune of line 1,
  line 2's on Gamlebyen with all sixteen, the encore's). The card was held to half the screen's width (placed at `left: 50%`
  with no width); on a phone line 2's ending wrapped two or three words a line. It is as wide as its lines now, up to the
  screen less 32 pixels. `tools/shots.ts --lang=nb-NO` photographs in Norwegian.
- **`tsc` from the root** fetches TypeScript 7 (the root has no TypeScript of its own; `bunx` takes the newest), whose DOM types
  say `hidden` may be `"until-found"`: `handbook/lessons.md`. Both are clean.
- **Unplayed**: none of it has been seen on a phone or at speed; reduced motion has been seen only in still pictures.

## Order 31: loose ends and a second look

Order 31 (`orders/31-loose-ends-and-a-second-look.md`; each item done or not, with its measures, in
`apps/viking/tools/review/o31/after.md`). It touched nothing that waits on Lars: no story words, no fight, no difficulty. What to know:
- **The cards with a mouse.** The page's camera gives the header's height to CSS (`--bar`) every frame on any screen, so the game's
  own cards keep below the header in a narrow window too (ADR 0043 amended). Touch screens and wide windows are byte-identical.
- **Slottet's first pigeon** is seen on plain street: the parade joins past its stretch (each pair rising out of the crowd as the
  banners do) and the crowd waves no flag over it. Drawing only; the pigeon where it was, every run file identical.
- **Nordmarka's dark**: the invaders keep their red outline over it (the ring alone, copied again on its own pixels), measured
  against the forest's fields under every depth of the dark (ADR 0044 amended; `render/palette.test.ts`).
- **Reduced motion is held by drawing** (`render/reduced.test.ts`): every level's scenery across the whole level and every thing
  in it as the scripted route finds it, recorded call by call at several steps of the clock with the world held, as in a browser
  (a stand-in `document`, so kept pieces and outlined shapes are made once and copied). What a level draws across itself that moves
  with the clock is the world's own motion, named in `MOVES` with why; a thing never comes back to a recording within 24 steps. It
  found Ekeberg's fjord glints drifting with reduced motion (held now). `hazardEdge` moved from `main.ts` to `render/stand.ts` for it.
  Its limits are in `o31/after.md` (what reads the world from the clock is watched only where it stands still; `main.ts`'s own
  drawing, the banner and the flying rune, is not drawn by it).
- **Stortinget's escalator shafts** are kept strips (roadmap idea 5): 1,363 to 2,947 rectangles a frame at the shafts at 390 x 844
  where they were 4,259 to 6,630, the pictures byte-identical.
- **Both languages** (roadmap idea 11): `game/words.test.ts` looks through every module and every level for words kept by language
  (387 places) and holds both there; nothing was missing. Every line orders 21 to 30 added was seen at 360 wide in both
  (`o31/words.md`); nothing ran out of its box.
- **The second look** (`o31/before.md`): the blue tram at Ekeberg and Vålerenga (`tramSide` in the props kit: one piece held by a
  clip, glass by day and lit after dark), Vigelandsparken's main gate (granite pillars, wrought-iron lanterns) and Korketrekkeren's
  lit trail (tarred poles) redrawn by ADR 0051's rules; the rest looked at and left, with reasons (the logs and the chairlift's
  chairs are the next candidates).
- **Unplayed**: none of it has been seen on a phone or at speed.

## Order 32: lights after dark

Order 32 (`orders/32-lights-after-dark.md`, ADR 0054, DESIGN's "Lights after dark"; the table of every light and its decision in
`apps/viking/tools/review/o32/before.md`, each item done or not with its measures in `o32/after.md`). What to know:
- **One rule**: a thing that gives light registers its lit part as a light, so after dusk it is its own colour over the dark; nothing
  drawn after it dims it; a lamp at the lane lays a small warm pool on the ground under it, registered in the level's `front` (the
  props kit's `pool`, the kit's `lampPool` while it is on the screen, or `poolAlong` on a slope); nothing else glows (an invader's light is its neon glow); light
  colours warm, off the neon and off what he takes, stands on and uses but by name. `render/lights.test.ts` holds it on a census of
  every scene (`render/lightcensus.ts`; `tools/glance/lights.ts` prints it): each scene's lights are named in a table there, so a new
  light is a decision.
- **Vålerenga's night**: from order 15 (`39f30f5`, the night moved out of `main.ts` behind `Art.night`, given to Nordmarka alone),
  Vålerenga's lane behind the church has had no dark, and what its `overDark` draws (the Pi on the yellow house's sill and its red and
  green light, the paper cranes in Kruttverket's window, the eyes over the dark) was not drawn at all. Order 32 draws the Pi and the
  cranes again (its `Art.night`). The lane's dark was still not drawn (about 1,580 rectangles a frame drawn as before); order 33 drew it
  again, kept (below).
- **Over a level's own dark** (`overTheDark` in `alive/glamour.ts`, Nordmarka's): each invader's glow a pixel further out, the night's
  own colour in the pixel next to the red outline (the red against its own orange glow was 22.7, measured 16.8 at the worst; now 44.3
  against 29.2 by day), then the outline.
- **The logs and the chairlift's chairs** are props-kit pieces (ADR 0051 amended).
- **Reduced motion** (`render/reduced.test.ts`): jumpers in their leap and the kit's carriers are recorded where they are (a named leap
  cycle allowed its frames); what `render/feel.ts` draws (him, the answers, the marks of things to use, the shadows) is drawn with the
  world held. Still not drawn: `main.ts`'s own drawing (a test cannot import it).
- **Unplayed**: none of it has been seen on a phone or at speed.

## Order 33: the lane behind the church, and room to breathe

Order 33 (`orders/33-the-lane-behind-the-church.md`; each item done or not, with its measures and pictures' places, in
`apps/viking/tools/review/o33/after.md`). It touched nothing that waits on Lars. What to know:
- **The lane's dark, kept.** Vålerenga's lane behind the church is dark again after dusk (by day, the T key's sky, it is not, as on the
  live site since order 15), with its lanterns' and the church's first window's light through it, his headlamp, and the invaders' glow,
  red outline and eyes over it. `drawNightKept` (`render/night.ts`) draws exactly what `drawNight` would: the still part of the dark is
  worked out once, in world pixels, as one `Path2D` a darkness; his headlamp's rings once a facing; a frame fills each path once in
  its own colour under clips, so every pixel gets the same fills in the same order. Found on the way, in headless Firefox: a path of
  whole-pixel rectangles is filled byte for byte as `fillRect` fills it, also under even-odd clips and with destination-over; a copy
  (`drawImage`) of a see-through piece is not (one or two levels off on opaque ground, more where the ground is see-through), so a
  see-through drawing cannot be kept as copies and stay byte-identical. `render/night.test.ts` holds the kept dark to `drawNight`
  pixel by pixel (a stand-in canvas that fills rectangles, paths and clips); the pictures of 33 places at both sizes are byte-identical
  to a build that draws the lane with `drawNight`. `render/night` now comes with the kit's dark, in a file both levels fetch.
- **What it costs.** In the lane at 390 x 844 no more rectangles than on the live site (the dark makes none; `?debug&perf` does not count
  path fills): 25 to 77 path fills holding 2,500 to 3,800 rectangles and 18 or 19 clips a frame, where `drawNight` made 830 to 1,450
  rectangles and spent about 37 ms of JavaScript a frame working out its rows (0.7 ms kept, in Bun). In Firefox on the Pi (fifty frames,
  median of three, quiet) the lane costs 5 to 8 ms a frame over the live site's 43 to 45 where it is on the screen and nothing elsewhere;
  `drawNight` cost 16 to 45 ms there and 5 off the lane (`o33/after.md`).
- **Harmless things keep off the warning red** (ADR 0044, amended): `render/warning.test.ts` draws every view of every level as the page
  does, what carries him, ledges, cannons, drums, flags and what stands in front with the paint on top, and `alive/props.test.ts` every
  prop piece: no more than 12 pixels within 10 of the warning red but by name. Recoloured for it: the chairlift's chairs' backs (the
  frame's steel), the ferries' bands at Rådhuset and Bygdøy, Stortinget's trains' stripe, Holmenkollen's lift cage rail, Slottet's red
  balloon (the flag's own red), Vålerenga's washing. Not held, and listed in `o33/after.md`: scenery and ground in the kit's red (his
  hat's), among them Stortinget's walls and Holmenkollen's rails.
- **The first script**: 57.94 kB gzipped (see "First script" above).
- **`main.ts`'s own drawing is tested**: after dusk, the rune's flight and the banner's fade are in modules the reduced-motion test
  imports (part 7). The rune still flies with reduced motion: a question for Lars.
- **Debug ways**: `?debug&touch&note=pole|shield|sledge` shows the pad's note of what just changed as the page shows it;
  `?debug&say=<key>` has a level's boss say a line of its words in its bubble (`missBite` at the encore).
- **Unplayed**: none of it has been seen on a phone or at speed.

## Order 34: what Lars said

Order 34 (`orders/34-what-lars-said.md`, ADR 0055; each item done or not, with its measures and pictures' places, in
`apps/viking/tools/review/o34/after.md`). Lars answered the waiting questions on 22 November (`handbook/conversations.md`). What to know:
- **The tenth station is Gamle Oslo** (ADR 0055, superseding 0038's name): the station, banner, cards, gate sign, header and the page's
  description say so; the id is still `nabolaget`. Its own words lose "home" and the claim that a house is his: an ode to Oslo (the banner's
  "A winter night on the east side", the plough's "a quiet evening", "The street is clear, for once", the tenth rune's "Oslo, end to end"),
  with two other ways beside each in `conversations.md`. The doors labelled Hjem lead to the site's front page and keep the label. Code
  calls the house the yellow house (`YELLOW`, `yellowHouse`). Vålerenga is still a place in it (the first sign, the church, the lane).
- **Scenery and ground off the warning red** (ADR 0044 amended): `render/warning.test.ts` now also draws each view's far layers (washed by
  their haze), the street's backdrop, the water and the tiles; at most 24 pixels of a view within 10 of the warning red, but by name (the
  third rail's cover, which hurts). Recoloured in the levels' own files (the kit's palette is the front page's and unchanged): Stortinget's
  brick red-orange tiles' stripe, posters and kiosk sign, its kiosk and ticket machines red-brown, its far signs the trains' red;
  Holmenkollen's padded rails and the jump's lip markers blue; Vålerenga's stained glass ruby; Bygdøy's kiosk sign the ferry's red; the red
  hire sledge at Frognerseteren wine (the order thought Frognerseteren's walls were red: they are tarred logs; the red was the sledge).
- **The encore's tune** (`game/tune.ts`, in the encore's chunk): an original glam-rock tune written down as data and played through the kit's
  `voice` (no change to the kit): a bar of intro as he wakes, a sixteen-bar loop (chorus, verse, solo) by drums, bass, a power-chord riff and a
  lead; the wig takes the lead with it, the shades the riff, the jacket the drums and the bass; six plain notes once the stage goes plain. The
  page asks it once a frame (`LevelDef.music`) with its sound, or none on a card, hidden or gone; muted it schedules nothing; time lost is
  skipped. `game/tune.test.ts` holds it (deterministic, whole bars, ranges and volumes, the layers, the plain notes, silence when muted, the
  shouts). **Nobody has heard it**: headless Firefox plays no sound. `?debug&told&cleared=all#encore` plays the encore with it;
  `?debug&told&level=encore&music=band|drums|bass|riff|lead|intro|plain#encore` plays a part at once.
- **Loki's outfit** (`render/loki.ts`): late-1980s glam metal at its far end, in general (teased hair to under his pose's stars, a headband,
  shades over his eyes with purple shadow, leopard print, split neon spandex, a studded belt, scarves, a pointed guitar slung behind him).
  The shades were two rows at his hairline (hidden by the wig while glammed); they are one row over his eyes now. Every box, tell and timing
  as it was; the sloppy player's run file for the encore byte-identical.
- **He shouts** in time with the tune: four lines of the game's own (`shout1` to `shout4` in the encore's block of `game/story.ts`, an
  alternative each), in a bubble beside him while he struts or poses, never during a tell and never over his lines or hints. Under the
  harness (`?debug&steps=…`) the page draws one frame and the music never saw him wake, so no shout shows there: `&say=shout1` shows one.
- **The thematic rule** (DESIGN, "The levels"; ADR 0055): difficulty and enemies follow the place; `tools/review/o34/thematic.md` holds every
  level against it with proposals, none carried out (he has not played).
- **Unplayed and unheard**: none of it has been seen at speed or on a phone, and nobody has heard the tune.

## Order 35: housekeeping, and every figure on one page

Order 35 (`orders/35-housekeeping-and-the-figures.md`; each item done or not, with its measures, in `apps/viking/tools/review/o35/after.md`).
It retunes nothing. What to know:
- **The suite's time** is under 300 s on a quiet Pi (it was about 363 s): the tests' stand-in contexts keep their methods as their own (a
  proxy round them was asked on every call; `ANY_METHOD`, `NO_METHOD` in `render/fields.ts`) and work a colour out once; the reduced-motion
  recorder mixes numbers into its fingerprint; the warning tests share one walk; the reach searches run on a pool of workers, the
  costliest first (`game/reachlevel.ts`). Every changed test was shown to fail on a planted fault (the table in `after.md`). A new test that
  draws every level should use those recorders, or the walk another test has made.
- **Every figure on one page**: `bun tools/figures.ts <dir>` in `apps/viking` writes a sheet of every figure the game draws and
  `figures.json` naming each in both languages, from the game's tables (`src/alive/figures.ts`; `alive/figures.test.ts`). Nothing it writes is
  committed; the page of every figure (handbook, resources) can be rebuilt from it.
- **The harness**: the stepped page's music hears every step, so the encore's shouts show in a still picture; the blank pictures were taken
  before the page had drawn, and `tools/shots.ts --wait` now waits for the page to say it has drawn and names blank pictures; `?debug&perf`
  measures a whole frame while a hit holds the picture; `tools/glance/perf.ts` measures every place in one browser.
- **Lights near the warning red** are named in the warning test (Bjørvika's crane lights, ADR 0044 amended).
- **Holmenkollen's hare**: order 35 drew a mountain hare where the hedgehog was; the planner took it out again in review (it read as
  a pale blob and its spikes warned less clearly). The hedgehog stood there until order 47, which drew a mountain hare anew in its place
  (Lars, 28 November: "swap it for a mountain hare"; `drawAs`, the hedgehog's box and behaviour).
- **Unplayed**: none of it has been seen on a phone or at speed.

## Order 36: the maze catches up

Order 36 (`orders/36-the-maze-catches-up.md`, ADR 0056, DESIGN's "Jernhaugen, the maze"; each item done or not, with its measures, in
`apps/viking/tools/review/o36/after.md`, and the maze as it was in `o36/before.md`). It changed none of the maze's rules. What to know:
- **The same man**: `packages/pixelkit/src/frames.ts`, `him.ts` and `feather.ts` are the viking game's frames, his sheet and the raven's
  feather, moved into the kit (the viking game's `alive/frames.ts` and `him.ts` re-export them; its `vite.config.ts` keeps them in
  `feel`'s file). The maze draws him from them standing on its floor (a three-quarter view: the walls show their faces), with a torch.
- **The mound** is `packages/maze/src/look.ts` (the still layer as a grid of colours, made once a level: floor, lining, faces with their
  iron band, the hill, the pad, the doorways) and `figures.ts` (the stones, the key, the raven, the mound-dweller, the adders); the gate
  and the crumbling floor are as they were (already drawn with ramps).
- **Held by tests** in `packages/maze`: `reduced.test.ts` (nothing blinks), `warning.test.ts` (nothing harmless in the warning red or
  the curse's reds), `joins.test.ts` (the joins with its two pages); the help line for the device in `i18n.ts` (`helpFor`).
- **The joins** in stepped pictures: in from the map and out to it, in from Nordmarka's mound and back into Nordmarka, the feather's
  moment after the maze. Gone through a door while the page is loading, the address's change replaces the page's history entry (the
  HTML standard's rule for a navigation before load), so the maze's way out, Back, has nowhere to go: no player is at a door then, but
  a stepped picture that walks him in at load showed the maze still (hence `walkin`, after load). Since order 37 the way out falls back
  to where he came from when the way in made no history entry or Back does not answer (`game/wayout.ts`).
- **The figures' page**: the bosses and Loki now have the outline the page gives them (`noPage.outline` in `render/sprite.ts` hands the
  figures tool each shape and its rim where there is no page), and the maze's figures are on it, named in both languages.
- **Unplayed**: none of it has been touched on a phone or seen at speed; the finger is synthetic pointer events in a headless browser.

## Order 37: up and down in the mound, and the phone's notch

Order 37 (`orders/37-up-and-down-in-the-mound.md`; ADR 0056 and 0043 amended; each item done or not, with its measures, in
`apps/viking/tools/review/o37/after.md`). It retunes nothing, in the fjord or in the maze. What to know:
- **His back and his face in the maze**: `packages/pixelkit/src/himviews.ts` (`HIM_VIEWS.away`, `.toward`: standing and breathing, the
  face blinking, a run of four by distance at the side run's rhythm), drawn by the maze's `render.ts` from `Pose.view`. Which shows is
  `packages/maze/src/heading.ts` (smoothed way, 30/60 degrees with stickiness between, facing from a move no steeper than about 63 degrees,
  standing keeps it), held by `heading.test.ts` (no steady diagonal changes it more than once). His ghost's walk is worked out once from its
  points (`ghostWalk`). The figures tool draws all of it (`maze-him`, `maze-ghost`).
- **The maze's reduced-motion test draws the scene itself** (`createMaze` in a stand-in page whose canvases record every call) through a
  curse and a level's end, its card and the next level's start: no shake, nothing round the view's edge, the fade only darkening or clearing
  a twentieth a step, the world and the sharp canvas held. Eight planted faults fail it.
- **The maze's own page** fetches its aids only under `?debug` and the kit's synth a moment after the page (31.93 kB, from 34.40).
- **The notch**: pretended by `?debug&safe`, the jump reproduced by `?debug&live` and gone (above, and ADR 0043 amended); with a notch on its
  side the raven's words ran under it: every bubble keeps off the safe sides once a page sets them (the kit's `safeSides`; the pad and the
  maze set them, the front page never does).
- **The way out of the maze inside this page** falls back to where he came from where Back has nowhere to go (`game/wayout.ts`).
- **`figures.json`'s states** are `{ en, nb }` (the figures' table, `src/alive/figures.ts`: `STATE_WORDS`, `stateWords`); a prop's rows keep
  their pieces' keys in `pieces`. The page of every figure can be rebuilt from it in either language.
- **Unplayed**: none of it has been touched on a phone or seen at speed; the notch is pretended, the finger synthetic.

## Order 38: a third look, with every figure on one table

Order 38 (`orders/38-a-third-look.md`; ADR 0046 amended; the look-first table in `apps/viking/tools/review/o38/before.md`, each item done or not
with its measures in `o38/after.md`). Lars has not played; nothing was retuned: no route, box, speed, timing, heart, enemy or word. What to know:
- **The table first.** Every one of the figures tool's 119 sheets with its silhouette, light and dark, movement, whether it belongs where it is met,
  colours and its commonest colour's share, and a mark from 1 to 3; every enemy also in place at 390 x 844 by day and under its level's sky, glammed
  and natural. `?debug&natural` (feel's `LIFT_ALL`, under `?debug` only) draws every invader as the rune's ring leaves it, for that picture.
- **Redrawn** (the 3s, worst first): the e-scooter (`render/looks.ts`: a hire scooter, wheels, deck, stem, lamp, bar; drawn for its kept box with
  `fit`; its own colours a petrol and graphite, no company's, held off the warning red and every role by `render/warning.test.ts`); the gull and the
  crow on the wing (`alive/foes.ts`, now two birds: a herring gull, a hooded crow) and Stortinget's pigeon in flight (`levels/stortinget.ts`), each
  beating up, level, down and half up, drawn from two rows over whatever box their level keeps (`Looks.above`); the salmon's water (`levels/akerselva.ts`:
  the surface swelling and breaking before it leaps, spray as it breaks out); the maze's raven (10 x 13, a bill and an eye, kept as a piece a pose) and
  mound-dweller (his eyes in his own three frames, `packages/maze/src/figures.ts`). The wasp's half-raised wings swept back (its beat had two frames 5
  pixels apart).
- **Held by tests** (`alive/frames.test.ts`): any two frames of a flyer's beat 8 pixels or more apart at their best overlay; no two figures of a level
  within 12 pixels by silhouette. Both shown to fail (origin/main's pigeon and wasp; a hedgehog drawn as its grill).
- **The sheets tell the truth about water**: the census notes what a look draws plain (`noPage.plain` in `render/sprite.ts`, for a tool with no page),
  and `tools/figures.ts` lays it over the outlined figure without an outline, as the page does: the track rat's "three dots" were its ballast, the
  salmon's "rings" its foam.
- **Left at 2, for a later round**: the bishop's guard and the coot (small for their kept boxes), the squirrel; the ski pole, the tube railing, the
  posts and the stove pipe were struck from the planner's list with reasons (`before.md`). With reduced motion the jumpers show no tell before they leap
  (as before; not changed). Order 39 did all of these: the three redrawn, and a still tell for the jumpers.
- **Unplayed**: none of it has been seen at speed or on a phone.

## Order 39: the rest of the table

Order 39 (`orders/39-the-rest-of-the-table.md`; ADR 0040 amended; the in-place table and order 38's marks kept honest in
`apps/viking/tools/review/o39/before.md`, each item done or not with its measures in `o39/after.md`). Lars has not played; nothing was retuned.
What to know:
- **A tell has a still form** (ADR 0040 amended): with reduced motion the salmon's water is held broken at its fullest and the track rat's
  stones held kicked up, for every step of the tell and no other (they were not drawn at all with reduced motion, since order 23). Every
  other tell, the bosses' and Loki's included, already had one (the table in `o39/after.md`). Held by `render/reduced.test.ts` (every jumper's
  tell) and `render/feel.test.ts` (the throwers' wind-ups, the turns, the sledgers' lean, with reduced motion too). Without reduced motion the
  pictures are byte-identical.
- **Redrawn** (drawing only, each in its box, frames, timing and speed): the bishop's guard (`levels/gamlebyen.ts`: a kettle hat with its
  brim, the halberd levelled with its axe-blade), the coot (`levels/ostensjovannet.ts`: its white shield and bill in `E.pale`, which no sheen or
  lean touches), the squirrel (`render/looks.ts`: a plume of a tail, tufted ears, the cone it throws held and raised in its paws), the
  mound-dweller (`packages/maze/src/figures.ts`: folds, one hand).
- **Looked at in place**: every boss state, every carrier, what each thrower throws and every pickup in every level, by day and under its
  level's own sky, measured as its rim against the pixel beyond (`o39/rim.tsv`, `props.tsv`; the scripts in the scratch folder are described
  in `before.md`). **What is thrown** after dusk had its own glow against its red outline (Bjørvika's bolts 16.5 off it): it now keeps a pixel
  of the dark between them, as every invader does over a level's own dark since order 32 (`THROWN` in `render/sprite.ts`, `glows` in
  `alive/glamour.ts`, `alive/thrown.test.ts`): 40 or more under every level's sky. Left for the planner: what he takes against an evening
  sky, warm on warm.
- **Order 38's marks**: no 3s; eight 2s left, each with why (`o39/before.md`).
- **Unplayed**: none of it has been seen at speed or on a phone, and nobody has turned reduced motion on with a person watching.

## Order 40: what he takes, and what warns

Order 40 (`orders/40-what-he-takes-and-what-warns.md`; ADR 0044 amended; what was looked at first in `apps/viking/tools/review/o40/before.md`,
each item done or not with its measures in `o40/after.md`, the measures a row a subject in `o40/takes.tsv` and `o40/tells.tsv`). Lars has not
played; nothing was retuned. What to know:
- **What he takes after dusk** (ADR 0044 amended, the planner's call): under any sky but the day's a line a pixel wide round each skilling,
  the cheese and the bracteate on the screen, in the level's dark (an enemy's near-black line as the sky's tint leaves it), drawn by
  `takeLines` (`alive/things.ts`) in `afterDark`; none round a bracteate found before (`PAGE.owned`, the page's only change) nor the rune's
  stone (its edge is dark already). By day nothing changes. The shadow side only was tried and not chosen. `alive/takes.test.ts`.
- **The tells, ranked** (`o40/tells.tsv`: each staged as the harness stages it, pictures before and in it, `?debug&where` placing it): the
  weakest mended by drawing only (when each starts and ends is as before): the track rat's snout pokes up over the third rail's cover,
  outlined as the rat is (`levels/stortinget.ts`); a wall closing behind him shows its two stones' tops pale through the ground
  (`levels/gamlebyen.ts`); a lily pad about to sink stirs the water at its rim, a bundle slops it up at its ends (`levels/ostensjovannet.ts`,
  `levels/bygdoy.ts`); a gust at Ekeberg streaks and brings eight leaves from its first step (`levels/ekeberg.ts`). `render/tells.test.ts`
  holds them and the other two jumpers to a stated number of pixels. Left (order 41 did all four): the welder's sparks (fifth weakest), Bjørvika's gust, the sinking
  stone and the heron.
- **The eight left at 2**: redrawn, the stove pipe, the sauna rafts' pontoons and the post (`alive/props.ts`), Slottet's balusters
  (`levels/slottet.ts`), Akershus's fire baskets (`levels/akershus.ts`); the track rat by its tell. Left, with reasons in `o40/before.md` and
  `after.md`: the ski pole, the tube railing (clamps and plates tried, not seen in place).
- **Measuring a tell in place**: `?debug&where=<wx>,<wy>` writes where a world point is on the screen into the picture's two bottom-left pixels;
  the scripts that stage, photograph and measure are in `~/.cache/claude-scratch-larshansen/o40/bin/` (`tells.ts`, `tellmeasure.py`,
  `added.py`), described in `o40/before.md`. A picture pair is noisy where the world moves through the window (him on a route, a train behind
  the track rat); comparing origin/main's picture and the branch's at the same step is exact for what a change adds.
- **Unplayed**: none of it has been seen at speed or on a phone.

## Order 41: the screens between, and the last weak tells

Order 41 (`orders/41-the-screens-between.md`; ADR 0044 amended; the look-first table in `apps/viking/tools/review/o41/before.md`, each item done or not
with its measures in `o41/after.md`). Lars has not played; nothing was retuned: no route, box, speed, timing, heart, enemy placement or word. What to know:
- **Every screen that is not a level, on one table**: the line map, every card, what is drawn over a level (the bar, the pad, the plate, the help line,
  the bubbles, the "!", the edge arrow), the maze's own screens, at 390 x 844 and 844 x 390, in both languages, with touch and a pretended notch and with
  a mouse; each element measured against the worst ground it stands on, for its grain, for whether it sits clear of the notch and the rest, for whether
  its state shows by shape; marked 1 to 3 and the 3s ranked. The scratch tool is a copy of `tools/glance/hand.ts` that also writes every element's place
  (`~/.cache/claude-scratch-larshansen/o41/bin/screens.ts`, `measure.py`); `hand.ts` itself gained `--lang`. There is no pause screen and no language switch.
- **Redrawn** (the 3s, then the cheap 2s): a pressed pad control darker with a white ring inside its edge, and the move pad's held half its own ring
  (`styles.css`: it went white, and over snow or white marble it and its word were gone); a dimmed control fainter by less and its edge in dashes, every
  word on the pad with a dark halo; a heart lost the waffle's edge alone, hollow (`WAFFLE_HEART` in `main.ts` gained an edge in the crust's shade, and
  `.hearts svg.gone` hides the rest); the boards under the map's stations in up to three rows so none meets another, a line's added-up time under them
  (`stationBoards` in `levels/kartArt.ts`, asked by the page's `layoutBoards`; the bare map lays them as before); a padlock on a shut station's mark
  (`stationMark`); the "!" four pixels clear of the head it stands over (`render/feel.ts`); the edge arrow off a notch on its side (the kit's `safeSides`);
  the skilling and the bracteate in the bar and beside a level's card's counts drawn from the game's own maps, as pixel pictures in the stylesheet.
  Left, with why, in `o41/after.md` (order 42 took up all of it but the cards, order 57 the cards): the cards are the site's chrome; the opening card's button and the maze's level list reach into the home bar's strip
  on its side with a notch (mending it moves a touch target); a bubble on white.
- **The tells order 40 left** (drawing only, when each starts and ends as before): the welder's torch flares and the curtain of sparks begins in its
  warning (`levels/bjorvika.ts`, 19 pixels to about 80); Bjørvika's gust brings more dust from its first step and lit scraps; the water stirs round the
  pillar of Gamlebyen's stone that sinks and round the heron's legs in their last half second, still (0 with reduced motion before). `render/tells.test.ts`.
- **The rune's stone after dusk** (ADR 0044 amended, the planner's call): its own edge's top and left pixels a pale moonlit grey (`runeRim`, in `afterDark`);
  not a line all round. By day nothing changes. `alive/takes.test.ts`.
- **Held by tests**: `render/palette.test.ts` (what is drawn over a level against every level's ground under every sky, the pad's colours read from the
  stylesheet), `levels/kart.test.ts` (no two of the map's boards meet), `render/tells.test.ts`, `alive/takes.test.ts`; each shown to fail on origin/main's drawing.
- **Unplayed**: none of it has been touched on a phone or seen at speed.

## Order 42: room, and the edges of the screen

Order 42 (`orders/42-room-and-edges.md`; ADR 0035, 0043 and 0053 amended; what was looked at first in `apps/viking/tools/review/o42/before.md`, each
item done or not with its measures in `o42/after.md`). Lars has not played; nothing was retuned: no route, box, speed, timing, heart, enemy placement
or word. What to know:
- **Room in the first script** (ADR 0035 amended): 58.65 to 55.70 kB gzipped for item 1 alone (the first script's modules on a table, each with what
  needs it, `o42/before.md`), with nothing a player sees changed (every level's places by day and night byte-identical, and a picture of each moved
  thing at its first frame) and the same five fetches before a first frame. What only later files use went into files that already existed: the
  kit's swatches no first-script code draws with (the river's and the ice's to their levels' files; the feather's, the tram's, the creatures' to
  `feel`'s); the runes as pixels (`game/runecells.ts`); how the kit's cannon and drum look, split from their rules (the kit's `launcherart.ts`), drawn
  by Akershus and Slottet themselves; the kit's harness to `?debug`'s file (the harness carries its own runner, so the kit's `launch` no longer
  imports it); the card after a rune filled in by `feel`'s file (`render/finish.ts`, with its words; the page puts the card up with its title and
  button, and the three cards share `cardUp`). The page's plain carrier and plain ledge, which no level drew with, are gone (`levels/lazy.test.ts`
  holds that every level draws its own). A module the bundler is not told about still lands in the first script: name it in `vite.config.ts`.
- **A card's foot keeps off the home bar's strip** (ADR 0043 amended): 10 px over the screen's foot, or the safe area's edge where higher, and it
  scrolls; with no home bar nothing moves. The maze's level list on the maze's own page ran past the screen's foot on a phone on its side, with a
  notch or without: it is kept on the screen the same way there (that page's picture without a notch changed; its first script 32.12 to 31.86 kB,
  the cards' style sheet's comments taken out of the string it is sent).
- **The opening card**: the map's plate waits until it has gone; the pad is hidden under it by the style sheet (on a short phone its button lay under the pad).
- **The map's boards and the pad**: on a touch screen the camera keeps everything from him down to the lowest board clear of the pad's bottom row
  across the whole view (`below` in `game/frame.ts`; on its side at most 45 px higher, nothing upright), and stops where the stations' doors would go
  under the bar; at the line's start a board stands clear of a notch on the left (`stationBoards`). `levels/kart.test.ts`. Not held: the raised slot
  over the jump on its side, which stands over the deck itself; and on a short phone on its side (667 x 375) the map's bar is two or three rows
  (97 or 159 of 375 px: the links wrap, and line 2's runes take a row), so there the stations come first and the lowest boards may reach the pad.
- **A stepped picture on a touch screen is framed before the pad is up** (`handbook/lessons.md`): lay it out again (`__game.layout()`) to see the
  camera as in play; order 42's scratch copy of `hand.ts` does.
- **Two small marks** (item 3): a line a pixel wide of the game's dark (the ink) round each of the page's speech bubbles, so a bubble reads on white
  snow or a cloud: the kit's bubble has an edge only when a page asks (`bubbleEdge`, set by `feel`'s file; the front page and the maze's own page ask
  nothing, the maze inside this page has it); and the "!" over what turns on him three pixels wide (five as it swells), its dot two pixels tall under
  a one-pixel gap, its dark edge all round: tried in place against a dot a pixel tall and against the old, on snow, stone and the dark, it read best.
- **Unplayed**: none of it has been touched on a phone or seen at speed; the notch is pretended.

## Order 43: the far view, an ode to Oslo

Order 43 (`orders/43-the-far-view.md`; ADR 0044 and 0047 amended; what was looked at first in `apps/viking/tools/review/o43/before.md`, each item done
or not with its measures in `o43/after.md`). Lars has not played; nothing was retuned: no route, box, speed, timing, heart, enemy placement or word.
What to know:
- **Every far view on one table** (`o43/before.md`): each level's far, mid and near layers, the encore's and the line map's, by day and under its own
  sky at 390 x 844 and 844 x 390, glammed and natural, and alone (a scratch build that draws the sky and the far layers only, beside one that draws the
  sky only, so the far view is the pixels where they differ); what a person who knows Oslo looks for from each place, whether it is there, repeats,
  the sky, the colours against every role; a mark each. Four levels and the map share their far and mid layers (`drawOsloHills`, `drawFjord`, in the first
  script): Langkaia, Akershus, Rådhuset, Bygdøy and the map. The glamour touches no far view.
- **The far view's brush** (`alive/far.ts`, in `feel`'s file): `farPiece` paints a silhouette once in three or four tones of its material, lit on its
  left and top, and keeps it; `drawFar` copies it into a far layer with its foot on a world y, and about half its windows come on after dusk (the
  census's "lit backdrop"). Each level paints its own landmarks in its own file. **A thing in a far layer drawn at world x is in the middle of the
  screen when the camera's middle is there**, by day and with reduced motion: place a landmark by the world x it is seen from.
- **Redrawn** (the four 3s and the first 2): Rådhuset (Akershus on its rock to the east, Aker Brygge's yard hall, glass, blocks and Tjuvholmen's
  sloping roofs to the west, Hovedøya; the far layers rise as the view climbs the towers); Akershus (Bjørvika to the east: the Opera's roof, the
  Barcode, MUNCH's bent top; Rådhuset's towers to the west; Hovedøya; MUNCH and the Barcode no longer twice, the near layer rising with the walls);
  Bygdøy (the woods behind the street open by the water between the halls onto Holmenkollen's ridge and jump, Rådhuset and Akershus across the
  fjord; Rådhuset's towers no longer three to five a screen); Vigelandsparken (the park's trees stand back round the Monolith's plateau, which shows
  the ridge with the jump and the TV tower on Tryvannshøgda, the far layer rising from the plateau; the spire once); Holmenkollen (Rådhuset by the
  harbour once, where it was two or three a screen; islands on the fjord). The other levels' pictures are byte-identical.
- **Held by a test** (`render/warning.test.ts`, on the walk its tests share): every colour of the far, mid and near layers over six pixels of a view,
  as each sky leaves it, 10 or more off the warning red, the paint and every role's colours, but by name (the far shore's ochre houses, Stortinget's
  far lamps and blue, Kampen's ochre, Bjørvika's fjord by day were there before and are named); shown to fail on the paint's yellow planted in a far
  piece.
- **Unplayed**: none of it has been seen on a phone or at speed; whether each landmark is the place a person knows is for Lars (`o43/after.md`).

## Order 44: the rest of the far view

Order 44 (`orders/44-the-rest-of-the-far-view.md`; ADR 0044 and 0047 amended; each item done or not with its measures in
`apps/viking/tools/review/o44/after.md`). Lars has not played; nothing was retuned: no route, box, speed, timing, heart, enemy placement or word.
The places were given by the planner from his own knowledge of Oslo, not looked up; they wait for Lars (`handbook/conversations.md`). What to know:
- **Every far view has its place now** (order 43's table again, no 2 left): order 43's brush (`alive/far.ts`) in each level's own file.
  - The jump seen from the town (Vigelandsparken, Bygdøy, and Slottet, where a white line floated over the roofs): one looks up into it, the inrun
    steep and the landing hill's clearing fanning out under it; the TV tower above and behind it, a little to its right and clearly higher, a thin
    mast with a thick collar near its top.
  - Akerselva: the tower on Grefsenkollen taken out; Grefsenkollen a rounded wooded hill up the river at the start, once; Sagene kirke on its rise
    and Paulus kirke over the roofs, once each in the river's order (seen from the lower terraces: from the upper ones the bank hides the town).
  - Gamle Oslo: the city toward the fjord (the Barcode's slim blocks and the tall plain slab by the station, windows lit), Ekeberg's hillside close,
    Kampen kirke once on its hill (it stood over every 17th house), in the farthest layer (the houses' layer lies under the view on the roofs). The
    walk runs west, the other way from the line map, so they stand as the map has them: the city and Ekeberg left, Kampen the other way.
  - Østensjøvannet: reed beds at the far water, the ridge's 1950s and 1960s blocks among trees (single windows lit in the twilight), Østmarka's
    dark even line beyond; the sun's glow along that line; the bank's trees stand back over the long crossing. No landmark invented.
  - Korketrekkeren: the TV tower close above the top of the run (placed for both phone sizes at the start: `handbook/lessons.md`); the spruces stand
    back once, over the crossing and the gap, onto the town far below in its small lights, the fjord with three islands, the low hills beyond (the
    far hills were lowered for it).
  - Langkaia: Hovedøya, Lindøya with its rows of cabins and two islets out on the fjord, Ekeberg's hillside to the east; the shared far shore stands
    for Nesodden. Langkaia is the first script's level, so this is in `feel`'s file (`alive/langkaiafar.ts`), asked for through the props kit's hook
    (`TEXTURED.prop("islands")`): the first script grew by the call (12 bytes by zlib).
  - The encore: Ekeberg's hillside over the park, in the farthest layer behind and between the towers, which stand where they were.
  - Slottet: the view down Karl Johan (Stortinget, the University, Nationaltheatret) is the level's own street, left as it was.
- **Held by a test** (`render/warning.test.ts`): the far-colour test walks the line map too (no haze there: its far shore's ochre houses named), and
  holds its own premise, that no far, mid or near layer draws differently under another sky (shown to fail on a planted one).
- **Unplayed**: none of it has been seen on a phone or at speed; whether each landmark is the place and stands where it should is for Lars
  (`o44/after.md`, "What only a person can judge").

## Order 45: the upright phone

Order 45 (`orders/45-the-upright-phone.md`; ADR 0043 and 0042 amended; what was looked at first in `apps/viking/tools/review/o45/before.md`, each item done
or not with its measures in `o45/after.md`). Lars has not played; nothing was retuned: no route, box, speed, timing, heart, enemy placement or word.
What to know:
- **A phone upright is not a window of 390 x 844 at a pixel ratio of 1.** A phone at a ratio of 3 shows 293 x 634 art pixels there (271 x 481 at 360 x 640);
  `tools/shots.ts --size=390x844` shows 391 x 845, a third more of everything. Look at an upright frame as a phone shows it: `tools/glance/hand.ts`
  (or order 45's copy that also reads the canvases row by row, `~/.cache/claude-scratch-larshansen/o45/bin/upright.ts`), with the page laid out again.
- **Upright the screen is shared alike** in every level that walks a street: he stands at 0.60 of it (two thirds of the way down above the pad), about
  40 % sky over the far view, a strip of 5 to 30 % far view and street, 45 % ground under his feet. **Where he stands was kept** (the planner's call):
  lower shows more plain sky, higher more plain ground, and what he must see is in view. **The far layers now rise with him upright** as on a wide
  screen (`climbed` in `render/backdrop.ts` reckons the view they are drawn for, `FAR_VIEW_H` 220 high round him; before it returned nothing upright,
  and from Akershus's walls Rådhuset's towers never showed). Only the four levels that raise their far layers changed by it, only upright.
- **The tall bands are filled by drawing, upright only** (`alive/upright.ts`, in `feel`'s file; the page asks `art.sky(v, top)` after the kit's sky and
  `art.under(v, map)` after the tiles, only where the view is taller than wide, so on its side and on a desktop every picture is byte-identical):
  `skyBand` draws what that level's sky holds (the air thickening toward the horizon, thin high streaks, small far clouds low over the horizon, a winter's
  grey cover, stars thinning toward the horizon, the northern lights' curtains, far birds, a plane's trail; pieces painted once and copied; what drifts
  holds still with reduced motion; in each sky's own colours, as the sky's canvas is not tinted); `underBand` takes the level's ground on down a fixed
  depth under its surface into its own dark, in layers (stops of one gradient: no rectangle a layer), wherever its body runs unbroken to the map's foot
  (its letters are the level's: a tower's face, a ledge or a pit is never darkened), with what lies in it drawn first (`inTheGround`: stones, roots;
  an old pipe), and under a pit's foot the same dark, so a pit reads as one. Filled: Holmenkollen, Korketrekkeren, Vigelandsparken, Slottet, Gamlebyen,
  Gamle Oslo, Langkaia (through `TEXTURED.upright`, in `feel`'s file: its level is the first script's), Ekeberg, Akerselva, and Akershus's sky.
- **Held by a test** (`render/upright.test.ts`): every level and the encore drawn as the page draws it upright (its own small canvas that composites
  the sky, the far layers shifted, washed and tinted, the street: `render/uprightframe.ts`, in workers, `upright.worker.ts`, as on the test's own thread
  it ran two and a half times slower after the reduced-motion test) at four places of its route framed by the page's camera with the pad at both sizes,
  by day and under its own sky: no run of plain rows over his head or under his feet takes more than a fifth of the screen under the bar, but three
  places by name (Ekeberg's fjord far below the viewpoint, Gamlebyen's harbour at the prow, the encore's water mirror); and what the two hooks add
  stands 10 or more off the warning red, the paint and every role's colours under every sky.
- **Unplayed**: none of it has been seen on a real phone or at speed.

## Order 46: the rest of the upright phone

Order 46 (`orders/46-the-rest-upright.md`; ADR 0043 amended; each item done or not with its measures in `apps/viking/tools/review/o46/after.md`).
Lars has not played; nothing was retuned. What to know:
- **The ground under him goes down in its own tones** (the planner's call, `handbook/conversations.md`): `Under.deep` in `alive/upright.ts`, by the
  letter at a column's foot or by the column (Bygdøy's one letter is sand, slabs and earth), the material's darkest ramp steps top to bottom at 0.85:
  snow to packed blue-grey snow and the rock of its boulders, earth to dark wet earth, stone to its shaded courses, marble to its shadowed grey,
  water to `DEEP_WATER` (the tiles' deep water to a dark teal: toward the ink it came within 10 of his tunic). The layers' lines are the tone lit and
  in the joint's shade from the first layer (by alpha alone, over ground of nearly their colour, they did not show and the plain runs grew); in water
  they are its depth strips. A pit's foot, and a column whose foot no `deep` names, go to the level's `dark` as before. Without `deep` a level's band
  is order 45's. The second try (lower, broader layers into the black) and the switch the three builds were made with were not kept.
- **Upright, the sky reaches its horizon's colour at his row**: the kit's `drawSky(sky, t, horizonY, low)` and `beginLayers(..., low)` take the row
  (the canvas's foot by default: the front page passes nothing and is 28 of 28); `render` in `main.ts` passes his row upright. Every upright sky but
  Stortinget's changed by it; the upright test composes it so (`render/uprightframe.ts`).
- **Filled** (item 2): Rådhuset, Bygdøy, Østensjøvannet and Bjørvika's skies (the last two's ground already filled: the lake's old bed in layers,
  the new blocks' façades), Rådhuset's and Bygdøy's ground, the encore's sky, path and water mirror. Right as they are: Nordmarka (its dark is its
  idea), Stortinget (under the ground), the maps.
- **The three flat places** (item 3), upright only: Ekeberg's fjord far below the viewpoint (`fjordOut`: in its far layer only where the view is
  taller than wide; the far shore's point, two islands, a ferry and its wake held still, a skerry, the light on the water; its colours checked by hand
  against every role, washed and tinted as the warning test does, since the warning test's walk is wide and never reaches them: `o46/bin/farcheck.ts`);
  Gamlebyen's harbour (depth strips, a mooring chain) and its dawn sky carried up over the far layer's window (`dawnAbove`: the night stood over it
  with an edge upright, on origin/main too); the encore's water mirror (the stage upside down, faintly, a kept piece). `render/upright.test.ts` names
  no place now.
- **Unplayed**: none of it has been seen on a real phone or at speed.

## Order 47: what Lars said, the second time

Order 47 (`orders/47-what-lars-said-second.md`; ADR 0057 and 0058, 0052 and 0055 amended; each item done or not with its measures in
`apps/viking/tools/review/o47/after.md`). Lars answered on 28 November (relayed; `handbook/conversations.md` has his words and the
planner's reading). He has not played; nothing was retuned. What to know:
- **The words**: the plough beaten at Gamle Oslo says what he wrote, in both languages (`levels/nabolaget.ts`); every other line as live;
  the doors keep "Hjem" / "Home" (asked and kept). The level's first sign: he chose "change it" without saying to what; it is as it was,
  and three ways to word it wait for him in `o47/after.md`. The quote on the opening card was not built (it waits for his word in the
  planner's session: quoting a real person changes ADR 0050's and 0052's limits).
- **Figures of their place's own** (`EnemyDef.drawAs`, DESIGN's "The levels"): an enemy drawn as another figure in its look's box,
  frames' count, timing, speed and behaviour; the rules, the review's tools and the sloppy player's run files name it by its `look`,
  so the run files are byte-identical; the figures' tables, the natural selves (`drawnLook` in `alive/natural.ts`) and the palette test
  name it as drawn. Holmenkollen's hedgehog is a mountain hare (`levels/holmenkollen.ts`), three of Slottet's pigeons a balloon
  seller's cart, two of Bjørvika's a forklift, Stortinget's e-scooter a commuter's bicycle (each in its level's file, registered with
  `foeLooks`). A russ and a surveyor (people, taller than a pigeon's box) were not drawn.
- **The spires** at Akerselva: Sagene kirke's old copper (hazed), Paulus kirke's slate grey (lit down its left).
- **Faces when they talk** (ADR 0057, DESIGN's "Faces when they talk"): `render/faces.ts` (the portraits, built from parts as Loki's
  figure is: a backdrop, shoulders, head, brows, eyes and mouth by expression, hair, shades, the expression's marks, an outline in the
  game's dark) and `render/talk.ts` (`panelLayout`, pure, and `drawPanel`, on the words' canvas), in the encore's file; the encore's
  `talk` hook (`levels/encore.ts`) and the page's one call (`main.ts`, `LevelDef.talk`); the tags in `game/story.ts`
  (`ENCORE_FACES`, below the hashed block). `?debug&say=<key>` shows a line a second after it came up (`&sayage=N` for another age).
  Held by `render/talk.test.ts`.
- **Loki in the level**: a lime streak through his wig, the lime star under his eye (`render/loki.ts`), from his portrait.
- **The theme** (ADR 0058, DESIGN's "Calm Oslo, loud glamour"): calm, quaint, Nordic-romantic Oslo against the loud glamour; Loki's reason
  (mischief, and a grudge against the gods of the north) may be told only in lines Lars or the planner writes later.
- **The page of every figure**: the figures tool draws the new figures and the portraits (`portrait-loki`, `portrait-hero`).
- **Unplayed**: none of it has been seen on a real phone or at speed; the panel's slide and flash have been seen only stepped.

## Order 48: the dichotomy, seen

Order 48 (`orders/48-the-dichotomy.md`; ADR 0058 and 0057 amended; looked at first in `apps/viking/tools/review/o48/before.md`, each item
done or not with its measures in `o48/after.md`). Lars has not played; nothing was retuned: no route, box, speed, timing, heart, enemy
placement or word. The plans of 28 November (real Oslo, the front page as a home, the runes) were not touched. What to know:
- **The theme in the levels, by drawing** (DESIGN's "Calm Oslo, loud glamour", "Seen in the levels"): a place that is honestly modern
  stays modern and is quietened (Stortinget: fewer signs, muted colour); the natural side older where the place truly is, as pieces of
  the props kit (`dragonHead`, `bargeBoard`, `skis` in `alive/props.ts`, with `carvedWood` and `skiWood`: Frognerseteren, Holmenkollen
  station; Holmenkollen's board an enamel sign with the name); the glamour louder where it read tame and gone with the glamour (the
  encore's sequins and marquee, `sequins()` and `marquee()` in `levels/encore.ts`, the bulbs lights after dark, a row in
  `render/lights.test.ts`). Warm wood as a prop comes near a coin's copper: the carving is weathered grey-brown, the skis birch.
- **Slottet's balloon cart** (item 1): two big balloons at two heights over a plain cart, in the pink and the lime (colours the sheen
  leaves alone: a balloon in a sheened colour got a neon hat, and two over a bar made a face); the crowd at the near kerb holds up no flag
  where a cart walks (`FLAGLESS` in `levels/slottet.ts`). The cart has no eyes now (the palette test's list of things with none).
- **The raven's face in the mound** (item 1, ADR 0057 amended): `packages/maze/src/talk.ts` (portraits, the faces' tags `RAVEN_FACE`, the
  placing `ravenLayout`, the drawing), fetched as the scene's module loads; the scene speaks the raven's lines by key (`RavenLine` in
  `i18n.ts`); the maze's harness (`debug.ts`) draws a stepped picture again once the portraits have come, before it says it is drawn.
  The raven alone: the hero's portraits are this app's. Held by `packages/maze/src/talk.test.ts` and two checks in `reduced.test.ts`.
- **The characters' marks** (item 3): his knit band across the yoke and rivets on the helmet's rim are in the kit (`him.ts`, `himviews.ts`),
  so he changed in every picture of every level and in the maze (the front page keeps its own person: 28 of 28); the troll's, the plough's
  and the serpent's in their levels' files.
- **Glammed against natural, held** (`alive/natural.test.ts`, on the census it already walks): every look's glammed self differs from its
  natural self in half or more of its pixels, but by name: the wasp, the ring-throwers, and the fox and the cat (their own orange near the
  glamour's: found here, left for a decision; order 49 gave them a glamour of their own).
- **Unplayed**: none of it has been seen on a real phone or at speed; the raven's panel and the encore's marquee have been seen only stepped.

## Order 49: the tame glamours

Order 49 (`orders/49-the-tame-glamours.md`; ADR 0058 amended; each item done or not with its measures in
`apps/viking/tools/review/o49/after.md`). Lars has not played; nothing was retuned: no route, box, frame count, speed, timing, heart,
enemy placement or word. What to know:
- **A glamour of Loki's own where a figure's own colour is the glamour's** (DESIGN's "Calm Oslo, loud glamour"): the fox (`render/looks.ts`)
  wears his wig (teased magenta over its crown, his lime streak, a pink mullet), a pink-dyed tail tip and lime leg warmers; the cat
  (`levels/nabolaget.ts`) is a leopard in his jacket's print, its head and white paws its own; the wasp (`render/looks.ts`) keeps Lars's
  amber and black and has lit wings (lime, white along their leading edge), deely boppers, a neon sting and lime leg warmers; the ring-throwers
  (`levels/vigelandsparken.ts`, `figureOf(..., boa)`) a lime feather boa with magenta feathers, its end flung up along the throwing arm
  in the wind-up (their tell 40 and 60 pixels of outline to 46 and 60). Natural selves as they were.
- **Glammed against natural** (`alive/natural.test.ts`): measured on a look's own pixels (what it draws plain is left out, as the
  silhouettes' test does) in every level it is met; no look is named. The fox's spikes stand no higher than its ears: drawn 12 high on a
  box 10 high, its ears are already the two pixels over the box's top that stomping allows.
- **Langkaia** (the first script's level) from feel's file, which the first scene waits for: LOKI in neon on a billboard on stilts on the
  Opera's roof (`billboard`, `BILL` in `alive/invasion.ts`, held three tiles from what he must read by `invasion.test.ts`), and the saunas'
  cabins and the club's hut in neon (`saunaNeon`, called from the props kit's hook for the rafts and the hut, one piece copied while on
  the screen); both lights after dark, named in `render/lights.test.ts` as the glamour's own. The first script carries none of it.
- **Order 48's drawing looked at again on a phone** (the enamel board, the dragon heads, the barge board, the skis, the sequins and bulbs,
  the cart): all hold; the dragon heads are thin and could be taken for a bird's head (for Lars).
- **Unplayed**: none of it has been seen on a real phone or at speed.

## Order 50: steady glows, and small things found

Order 50 (`orders/50-steady-glows.md`; ADR 0050 and 0043 amended; each item done or not with its measures in
`apps/viking/tools/review/o50/after.md`). Lars has not
played; nothing was retuned: no route, box, frame count, speed, timing, heart, enemy placement or word. What to know:
- **A glow keeps one colour through its beat** (ADR 0050 amended; DESIGN's "One gang by treatment"): an invader's glow after dark was the commonest of the
  glamour's colours in each frame's shape, so where a frame changed which was commonest it changed colour with the frame, with reduced motion
  too. A drawing now asks for its glow where its frames disagree (`glowing` in `render/sprite.ts`, inside an outlined drawing, in the level's
  lean; a look drawn from frames names it once, `Looks.glow` in `alive/foes.ts`, and `drawFoe` passes it): the gulls and the crows their
  plum, the salmon its back's plum, the squirrel and the sledgers orange, the braziers their fire's magenta, the nesting gull its crest's
  neon (the level's first), the plough its stripe's hot pink, Loki's jaws hot pink. The kept shape carries it (`Sprite.hue`) and `hueOf`
  takes it first. A state's change may still change a glow (Loki's stages). The strength never changed (one alpha), and no prop's light
  changes colour or blinks within a state (the welder's torch flickers at rest with motion, a welding arc, still with reduced motion).
- **Held by tests**: `alive/natural.test.ts` on the census it already walks (no look's glow changes colour within its still or its moving
  frames in any level); `render/palette.test.ts` on its walk along every route (every enemy, the troll and the bosses by state, the frames'
  clock now set as the page sets it, so a flyer beats in it); `levels/encore.test.ts` (the jaws). `tools/glance/glows.ts` lists every glow
  frame by frame (census and play) and every light step by step.
- **A test file leaves things as it found them**: `render/night.test.ts` failed in one process after `render/palette.test.ts`, whose walk drew
  on a stand-in document and left the outlines noted for the frame's glow (the lane's dark then made their glow with no document). The palette
  test now forgets what it noted and kept with its stand-in and puts the document, the view, the target and the frames' clock back;
  `render/talk.test.ts` puts its stand-in document back too (`handbook/lessons.md`).
- **Frognerseteren's dragon heads** (`dragonHead` in `alive/props.ts`, 18 x 20): a thick neck out of the ridge's end, open jaws, a curled
  tongue and crest, the carving's lit tone; order 48's read as birds on poles at a phone's size. On a phone on its side in front of the house
  they stand mostly behind the bar (the camera's).
- **The opening card on a short screen** (ADR 0043 amended; the planner's call, `handbook/conversations.md`): on a phone on its side
  its words scroll inside it under a hairline and its button stays at its foot, in reach; the card wider, clear of a notch. Upright nothing
  moved. The maze's level list is as order 42 left it (its button is at its top).
- **Unplayed**: none of it has been seen on a real phone or at speed.

## Order 51: the plainest things

Order 51 (`orders/51-the-plainest-things.md`; ADR 0051 and 0043 amended; the look-first table in `apps/viking/tools/review/o51/before.md`,
each item done or not with its measures in `o51/after.md`). Lars has not played; nothing was retuned: no route, box, frame count, speed,
timing, heart, enemy placement or word. What to know:
- **The table first**: every one of the figures tool's 129 sheets (montages at four times) and every level's own set pieces in place at
  390 x 844, by day and under its sky (`tools/glance/walk.ts --every=22`: 190 places, 380 pictures), each thing or group of like things
  marked 1 to 3 against what stands next to it in play, its place and the theme (ADR 0058), and whether what he does with it shows. The
  figures held (orders 38 to 50 had redrawn them); the plainest things were set pieces and carriers still drawn in rectangles of one or two
  tones.
- **Redrawn, from the top of the ranking** (each a piece of the props kit kept and copied, or a figure's own frames; boxes, tops, frames'
  counts, timing and behaviour as they were): Gamlebyen's market hall (upright boards and battens, a stone footing, slits where its firelight
  shows, a carved doorway; two tiers of shingles; the props kit's dragon heads in its own weathered carving) and its stall (an awning in
  stripes, stockfish, a counter); Vigeland's fountain's six giants (bronze men holding the bowl, three poses mirrored, where six grey bars
  stood round a stem); Nordmarka's moose (a hump under a dark mane, haunch and shoulder, hair, a belly, palmate antlers, the head forward
  of the paint, knees and pale stockings); the snow plough parked (the same machine as awake, dark and dull, under heaped snow); Ekeberg's
  eight sculptures (a great head with closed eyes, a polished steel ring, a rough-cut block, a reclining woman, a tall figure holding its
  slab, two heads, a column, a figure with a raised arm) and Ekebergrestauranten; Gamlebyen's two longships at the quay (clinker strakes,
  round shields, the furled sail, the stays); Akershus castle's buildings (plaster, quoins, sills and lintels, a hipped slate roof with
  dormers), its round stair tower and the hoist over the moat (the beam's pulley block, chains link by link, an iron-bound platform);
  Østensjøvannet's nest rocks (rounded granite, lichen, the gulls' white). The plough's fleet number was drawn mirrored whenever it faced
  left, parked and on every way back: it reads the right way round now.
- **For whoever draws next** (DESIGN's "Props at arm's length"): `silhouette` (an outline in letters: `oval`, `limb`, `rect`, `mark`) and
  `sculpt` (the letters in a material's ramp, lit from the top left by the outline itself) in `alive/props.ts`; the dragon head is kept by its
  carving's tones. Warm wood, a lit bronze and the copper's own green were weathered toward grey where they came within 10 of a coin's copper
  or the paint's teal (the props test). Østensjøvannet's nest rocks' old colours are in the props test's table.
- **The opening card upright on a short phone** (item 3; ADR 0043 amended): at 360 x 640 with a notch its button's foot stood 2 px under the
  card's; its button row keeps to the card's foot as on a phone on its side, without the hairline. Every other upright card picture
  byte-identical (`o51/after.md`).
- **Left at 2, with reasons** (`o51/after.md`; order 52 redrew all of them but the two left on purpose): Slottet's palace and town houses, the jump's tower, the bells of the carillon, Stortinget's
  trains, the brown cheese, what the slinger, the riveter and the squirrel throw; Langkaia (the first script's level) and Gamle Oslo's
  houses (ADR 0014) left on purpose.
- **Unplayed**: none of it has been seen on a real phone or at speed.

## Order 52: the palace, and the rest of the plain things

Order 52 (`orders/52-the-palace-and-the-rest.md`; ADR 0051 and 0044 amended; order 51's table marked again in
`apps/viking/tools/review/o52/after.md`, with every item done or not and its measures). Lars has not played; nothing was retuned: no route,
box, frame count, speed, timing, heart, enemy placement or word. What to know:
- **Slottet's palace** (`palace`, `palaceFront` in `levels/slottet.ts`): one piece of the props kit, 592 x 170, copied while on the screen
  (it was some 1,500 rectangles a frame wherever he stood): pale yellow plaster lit from the top left; the corner pavilions and the middle
  standing forward, lit down their left edges and throwing their shadow to the right, with quoins; a rusticated ground floor on a granite
  plinth; windows framed with glass dark under the head, a glint, sills and shadows, cornice hoods on the wings' main floor and small
  pediments on the pavilions', sunk panels under them; band, string and main cornices with dentils under the eaves he walks; a low hipped
  slate roof with four chimneys (the old one was a tall roof with dormers). The middle: six Tuscan columns under the balcony with the great
  door in shadow behind them (a fanlight, two leaves of oak in panels), a giant Corinthian order of six over it, the pediment on the eaves
  with the flagpole on its apex (the pole and the flag moved 8 pixels right, onto the axis; the flourish's flag runs up it there). Every ledge
  he stands on is the map's, where it was; the two over the ground floor's windows by the portico are drawn as continuous hoods on consoles.
  The panes are lit after dark while it is on the screen (`render/lights.test.ts`: the `win` row gone into `palace`'s).
- **The square** in front (from column 196) is gravel from the textured set (`GRAVEL`, the level's `ground(c)`), with two lamp posts of the
  old town's cast iron (`lamp("old")`, lit after dark: a row for `lamp alive/props`).
- **The town houses** (`HOUSES`, `houseFront`, `townHouse`): eight, each one piece, no two neighbours alike: muted plaster (a pale ochre,
  grey, a Venetian red, beige, a dusty pink, sage, blue-grey, sand) with its ramp; windows plain, hooded, under small pediments or with round
  heads; string courses; a cornice with brackets or dentils; red tiles, slate or a mansard with dormers; brick chimneys; shops behind dark
  green fascias with no names; two arched doorways and two oriels. They now abut (they stood four pixels apart over the city behind). **The
  hotel on the corner** (`grand`, `grandFront`) is drawn the same way, with its tower's round clock and a dome of weathered copper (the
  copper's own green came within 8 of the paint's teal). Stortinget, the theatre and the University are left at 2, named (order 53 redrew them).
- **Holmenkollen** (`towerPiece`, `inrunPiece`, `judgesPiece` in `levels/holmenkollen.ts`): the tower a steel frame (columns, girders, X
  bracing over the pale net that clads it) with a glazed room at its top under a roof slab and railing (some of its panes lit after dark, not
  the band), snow along every girder; the start hut's red planks; the inrun (and the kids') on a truss of white steel, its deck and grooves
  exactly as they were, its legs where they were, braced, on footings with snow on them; a judges' box on a concrete stem beside the landing
  hill.
- **Rådhuset's bells** (`bellShape`): bronze, sized by their notes (the lowest the largest), with their mouldings, a band of lettering, the
  lip's shadow and the clapper, under oak yokes bound in iron; one piece a note and a sway. The palette test names the gold for the clock
  hand only (ADR 0044 amended).
- **Stortinget's trains** (`train`, `trainPiece`): one piece a train, copied under a clip of what shows of it over the platforms, at the
  tunnel mouths and in the slot (ADR 0051 amended: its "not chosen" said they could not be); a livery of the game's own (grey-white, a band
  of bottle green), lit windows, doors with tall lit windows, a gangway, bogies, a rounded front with a headlamp, a destination board: DEPOT
  for the local (the sign on platform 2 says it goes to the depot), EKEBERG for the express; no line's number. The departure boards on the
  platforms are as they were.
- **What is thrown and the cheese**: the riveter's bolt a head on a threaded shank (`levels/bjorvika.ts`), the slinger's stone a faceted
  pebble (`levels/bygdoy.ts`; a dark crack read as an eye), the squirrel's cone longer than wide with its stalk (`render/looks.ts`), the
  brown cheese a block from a little above with a slice curling off its top (`alive/things.ts`; its soft light after dark over the block
  only). Their boxes, frames' count and timing as they were; the stone and the cone are at the limit of their size.
- **The props test's table** (`OLD` in `alive/props.test.ts`) has the old flat colours of Slottet's palace, Holmenkollen's jump and
  Stortinget's trains, as order 51 added Østensjøvannet's nest rocks': what was scenery in rectangles stands against its own old drawing.
- **Unplayed**: none of it has been seen on a real phone or at speed.

## Order 53: the places still drawn in rectangles

Order 53 (`orders/53-the-places-in-rectangles.md`; ADR 0051 amended; order 52's table marked again in
`apps/viking/tools/review/o53/after.md`, with every item done or not and its measures). Lars has not played; nothing was retuned: no route,
box, frame count, speed, timing, heart, enemy placement or word. What to know:
- **The props kit's building parts** (`alive/building.ts`, in `feel`'s file; DESIGN's "Props at arm's length"): a `pen` on a piece's grid in
  world coordinates; walls (`plaster`, `brickwork`, `ashlar`, `concrete`), openings (`sash`: framed, round-headed or an iron frame of small
  panes, with a sill; `hood`, `gable`, `voussoirs`), `cornice`, `shaft`, `capital`, `columnBase`, `pediment`, `balustrade`, and two pieces of
  their own, `chimneyStack` and `statue`. They paint into a level's own piece (`prop`); the level keeps and copies it while on the screen.
- **Slottet** (`levels/slottet.ts`): Stortinget (yellow brick on granite, the pavilions and the round hall standing forward, the hall's five
  facets turning from the light, a low dome of slate with its lantern and the flag), the theatre (pale stone, three arched doors, paired
  Corinthian columns, tall arched windows, a pediment with a round window, two plain bronze figures on plinths before it, nobody's likeness and
  no name), the University (an Ionic portico of six on steps between wings of three floors); no floor's windows one grid with the next's.
  Stortinget ends where the town house by Spikersuppa begins (a light behind that house would shine through it after dark). `windowRow` is gone.
- **Akerselva** (`levels/akerselva.ts`): all but the wheel and the logs, each a piece while on the screen where it was drawn wherever he
  stood: Nydalen's glass hall, Myrens verksted (sawtooth roof of zinc and north lights, arched iron windows, the gate in its arch), the
  chimneys (`chimneyStack`), Nydalsdammen (cut stone, wet and mossed, the sluice and its wheel), Bjølsen's silo (concrete bins with their
  lifts and stains) and mill house, Hjula veveri (one window bricked up, one with the lamp on, the loading door and hoist, ivy), Runesmia and
  its anvil, the footbridges, the flume on braced trestles, Aamodt bru (towers, chains link by link, backstays, a cast-iron railing) and
  Vaterland's houses. The houses' roofs and the mill house's were drawn upside down since the level was built; they are gables now. The
  ochre house is a paler ochre (its old paint was 2.2 from a coin's gold with a coin in front of it).
- **The smaller ones**: Bygdøy's halls (Fram's boards, grain and glued beams; the Kon-Tiki hall's panels, standing seams and framed windows;
  the ship hall's vaults, pilasters and deep windows; the stepped gable), each wall a piece of its own (`wallPiece`) under the ships, which
  stay in their kept strips (a kept strip draws its whole drawing once a strip where there is no page: the walls cost the tests seven times
  over there), and its boathouses (one piece each); Rådhuset's ferry terminal (a harbour kiosk of painted planks that lights its own windows: the lights test's `pane props` row
  at Rådhuset went into `terminal`'s); Ekeberg's trestle (a riveted girder on braced legs) and the stone gate's legs; Korketrekkeren's gap (a
  gully of snow, a stream, the old bridge's stumps: scenery painted once with `custom`, not a prop) and Midtstuen's shelter; Vigelandsparken's
  rose beds and clipped hedge. Gamle Oslo's block and houses and Langkaia's drawing left (ADR 0014; the first script).
- **The props test's table** (`alive/props.test.ts`): Bygdøy's boathouses' old colours (`OLD`, its first props); Slottet's and Akerselva's new
  props keep inside their stricter bounds, so their old flat colours were not added. Every new kind has its name in both languages for the
  page of every figure (24 new sheets).
- **What the tests pay** (`alive/ground.ts`): where there is no page a prop's runs are drawn joined down its rows into rectangles (`rectsOf`),
  the same pixels in fewer calls; with Bygdøy's walls out of their kept strips the viking suite took 253.5 and 258.7 s against 271.4 and
  275.9 s for origin/main the same hour (before, with the walls in the strips, 296.5 and 283.9 s).
- **Unplayed**: none of it has been seen on a real phone or at speed.

## Order 54: what answers him

Order 54 (`orders/54-what-answers-him.md`; ADR 0051 amended; DESIGN's "What answers him"; the look-first table in
`apps/viking/tools/review/o54/before.md`, every item done or not with its measures in `o54/after.md`). Lars has not played; nothing was
retuned: no route, box, frame count, speed, timing, heart, enemy placement or word. What to know:
- **The table first, by drawing** (`o54/before.md`): a still picture cannot show what moves, so a scratch census (`o54/bin/census.ts`) draws
  every path of every level along its route into a recorder that keeps a fingerprint per tile column, the clock running (what lives by
  itself) and him put at five places (what answers him), and names the functions that drew differently. The longest stretch of a walk with
  nothing living at the street, no light after dark and nothing answering him: Holmenkollen 134 columns, Akershus 125, Korketrekkeren 124,
  Vigelandsparken 91, Nordmarka 87, Rådhuset 70, Bygdøy 62, Gamlebyen 60; the rest 32 or under.
- **The answers** (`apps/viking/src/alive/answers.ts`, in `feel`'s file): `shed` (snow, petals or powder a branch or a bank lets go), `flock`
  (small birds that lift off and come back: `JACKDAW`, `SPARROW`, `COAL_TIT`), `tufts` of a `plant` (grass, weeds, ferns that bend aside and
  spring back), `prints` (footprints in snow), `ripples` (rings on water where he lands by it), `ropes` (a barrier's rope that swings). A level
  registers its list (`answers(level, [...])`) and draws it in its art's `back` and `front` (`drawAnswers`). What each remembers is worked
  out every step from the play by `stepAnswers`, which `render/feel.ts`'s step calls (and `reset` sets at rest): a stepped picture after N
  steps shows what N steps left. Read only; no random number drawn.
- **Where** (DESIGN's "What answers him" has the list): Holmenkollen, Akershus, Korketrekkeren, Vigelandsparken, Nordmarka, Rådhuset, Bygdøy,
  Gamlebyen. Bygdøy's rope barriers in the ship hall are drawn over the hall's wall piece now, not in it. Langkaia has none of its own (the
  first script's level). Gamlebyen has no dust or rings (its closing walls' and sinking stone's and serpent's warnings look so),
  Korketrekkeren no powder by its low branches.
- **Held by tests**: `alive/answers.test.ts` (each fires on its cause and not before, and stops; along every level's route the play's state
  is the same after the answers are stepped and drawn as before, every step, so a run with them is a run without them, and no random number
  is drawn; their colours off every role by day and off the
  warning red, the paint and what he takes under the level's own sky, off the neons; each shown to fail on a planted fault: a flock that
  never comes home, a write to his speed on landing, a jackdaw in the warning red); `render/reduced.test.ts` part 8 (each staged with reduced motion:
  still, a flock gone and back, a print that stays; shown to fail on a stem bending and a flock flying with reduced motion).
- **Looking at one**: `?debug&strip` takes `cw`, `ch` (a frame's size in screen pixels) and the trigger `on=x:<world x>` (`src/debug.ts`);
  `o54/bin/stripplan.ts` finds where each level's route first sets each answer off and writes the strips' addresses.
- **The page of every figure**: six new sheets (`answer-jackdaw`, `answer-sparrow`, `answer-coal tit`, `answer-grass`, `answer-fern`,
  `answer-rope`), group `answer` in `alive/figures.ts`.
- **Unplayed and unheard**: none of it has been seen at speed or on a real phone; the motion has been seen only in stepped strips.

## Order 55: a second look, and the rest of the answers

Order 55 (`orders/55-a-second-look.md`; ADR 0051 amended; DESIGN's "What answers him"; the look in `apps/viking/tools/review/o55/second-look.md`,
every item done or not with its measures in `o55/after.md`). Lars has not played; nothing was retuned: no route, box, frame count, speed,
timing, heart, enemy placement or word. What to know:
- **The second look, a row a thing** (`o55/second-look.md`): every thing orders 51 to 54 drew or added put on the screen with him beside it at
  390 x 844 and 844 x 390, by day and under its level's sky (85 places, 340 pictures), read at 1:1 round him as a phone shows it, the
  doubtful ones at four and eight times. Order 54's answers had been judged in strips at four times; at 1:1 the prints were the snow's texture
  and the petals and the bog's rings were not there.
- **Mended**: Holmenkollen's prints (a dent three pixels long in a shadow blue darker than any tone of the crust), Vigelandsparken's petals
  (two pixels, four a bed, the bed's mid pink, four seconds), Gamlebyen's stall's stockfish (pale fish hung by the tail with a head, where
  they were dark sticks), Rådhuset's bronze bells (a shine of worn bronze down the shoulder and along the sound bow: the level's calm side
  had no sparkle left by day). **Taken out**: Nordmarka's rings on the bog (not seen at all). **With reduced motion** a flock that lifts is
  drawn once in the air, wings up, for a second (`AIR_STEPS`), then gone, back at once long after. Everything else reads and was left
  (the stone and the cone, the express, the paler ochre house, Bygdøy's halls, the two statues: each in the table with why).
- **The rest of the answers** (`alive/answers.ts`'s new kinds: `paddle` and `swimmer`, `cheer` and `cheerAt`, `tufts(..., own)` and
  `leanOf`; new birds `PIGEON`, `BLACKBIRD`, `GULL`): Akershus (jackdaws where he lands on the long wall before the keep, grass on its three
  walks), Østensjøvannet (its reeds part as he walks through them, drawn by its own `reeds` from the kit's memory; a mallard drake and duck
  paddle off from under the second bird hide, no wake: a glint on the water is a pad's and the heron's warning there), Ekeberg (long grass
  out of the gusts' reach; a blackbird in the steel ring, since every slab over a sculpture carries coins), Akerselva (plants on its banks;
  two pigeons on Hjula veveri's lower sills), Slottet (the crowd's flags lifted as he passes, on a darker stick; pigeons on the palace
  square), Langkaia (gulls on two of the quay's bollards, registered and drawn wholly in feel's file, `alive/langkaiaanswers.ts`, through
  feel's `invasion` hook: its own file and the first script untouched). Bjørvika, Stortinget (a newspaper's page) and the encore (a bulb that
  dims) given none, with why (`o55/after.md`).
- **Held by tests**: `alive/answers.test.ts` (the levels with answers are fourteen now, Langkaia's from feel's file and none in its own;
  every new kind fires on its cause and stops, a run with them is a run without them, colours off every role), `render/reduced.test.ts` part 8
  (water birds off and back at once; a flag up and down at once; a flock in the air once, then gone, then back: each shown to fail on a
  planted fault).
- **The census** (order 54's scratch `census.ts`, in `~/.cache/claude-scratch-larshansen/o55/bin/`) now draws Langkaia's answers as feel's hook does, and the strip planner knows
  the new kinds.
- **Measured** (`o55/after.md`): the sloppy player's run files on seeds 201 to 260 for all sixteen levels and the encore 17 of 17
  byte-identical, the maze's 18 runs and ghosts identical; the front page 28 of 28; the first script 56,010 to 56,011 bytes (the chunks'
  hashed names); no place more than 9 rectangles a frame more (everything new a copy, at most 13 copies more); the walk's 380 pictures from
  both builds byte-identical but the 96 where a thing of this order stands; three of LEVELS.html's pictures retaken; five new figure sheets,
  four changed. The viking suite 265.9, 269.6, 269.2 and 267.0 s against 259.8, 263.8, 261.9 and 263.4 s for `origin/main` the same hour, 562 tests:
  5.7 s more, over the 5 the order allowed (`o55/after.md` says where).
- **Unplayed**: none of it has been seen at speed or on a real phone; the motion only in stepped strips.

## Order 56: loose ends, and one page for Lars

Order 56 (`orders/56-loose-ends.md`; ADR 0051 amended; DESIGN's "What answers him"; every item done or not with its measures in
`apps/viking/tools/review/o56/after.md`). Lars has not played; nothing was retuned: no route, box, frame count, speed, timing, heart, coin,
door, enemy placement or word. What to know:
- **Where an answer rests** (`alive/answers.test.ts`, "where it rests"): every bird, water bird and flag a crowd can lift stands 16 pixels
  (a tile, between the boxes) or more from every coin, the cheese, the bracteate, the rune, the shield, every door's and bench's mark and
  every enemy where it starts; the test's `CLEAR` says why a tile. Ten birds were moved (Akershus's three flocks, Rådhuset's sparrows by
  the terminal, a sparrow on Vigelandsparken's hedge, a pigeon on Hjula's sills, Langkaia's second gull to the bollard at 40) and Slottet's
  crowd lifts no flag where a lifted one would stand near them (`clearOf` in `alive/answers.ts`). Signs' boards, checkpoints' flags and
  cannons are not in it: look at a bird beside them in place.
- **His prints** (`prints` in `alive/answers.ts`): a dent five pixels long under a lip of the snow's white, the far foot's and the near
  foot's two rows apart in the crust, a print every eight pixels, fresh four seconds and gone at five (`PRINT_FRESH`, `PRINT_GONE`); with
  reduced motion they stay. `prints()` takes the dent's ink, the lip's and the crust's tone it fades into.
- **Bjørvika** has a gull on its site fence (`levels/bjorvika.ts`, drawn after the fence in `back`). Stortinget's newspaper page was a kind
  of its own for a while (`page`) and is out: it did not read at a phone's size.
- **The light census runs in workers** (`render/lights.worker.ts`, four scenes side by side): drawn on the suite's thread it left every
  file after it slower (the reduced-motion test by about 10 s; not by anything it kept). A new test that draws every scene through stand-in
  canvases belongs in a worker of its own.
- **`handbook/for-lars.md`**: the one page for Lars when he is back; keep it true when a question is answered or an order asks him
  something new.
- **Unplayed**: none of it has been seen at speed or on a real phone; the motion only in stepped strips.

## Order 57: the mound, the map and the cards

Order 57 (`orders/57-the-mound-the-map-the-cards.md`; ADRs 0015, 0051 and 0056 amended; the look-first table in
`apps/viking/tools/review/o57/before.md`, every item done or not with its measures in `o57/after.md`). Lars has not played; nothing was
retuned: no route, wall, box, speed, timing, heart, coin, door, key, enemy placement or word, in the levels or in the maze. What to know:
- **The table first**: the mound in both pages, the line map and the cards, at 390 x 844 and 844 x 390 with touch and a pretended notch,
  in both languages (164 pictures a build, order 41's screens tool taught to wait for the maze's "drawn"), and the maze's still layers drawn
  straight from `look.ts` through the night's tint (`o57/bin/still.ts`). The four 3s were the mound's hill, the map's mound, the rotten
  floor's slabs and the longship at anchor.
- **The mound's hill** (`packages/maze/src/look.ts`: `DEEP`, `hillTile`, `hillBlock`; `render.ts`: `drawHillAround`): the still layer goes
  through the night's tint, so its colours are daylight colours the tint lands right (the floor's orange on a brown); the hill's near-black
  had landed on navy. Now the mound's own dark earth (clods, buried stones, pebbles, roots), and it runs on past the map's edge in blocks
  made once and copied, the same hash inside and out: no void round the map. What the scene draws over the pass (`drawBright`: the slabs,
  the gate, the grooves, the stones, the key) is untinted and stands paler. `warning.test.ts` holds the hill (seamless, off every warning
  colour, warm after the tint, darker than the walls and the floor).
- **The rotten floor's slabs** (`slabAt`) soft old stone, low in contrast so the cracks read first (rotten boards tried: their gaps hid the
  cracks). **The torches** three pixels with a white heart and a halo, still with reduced motion. **A sliding wall's groove** tried as its own
  stone sunk in its slot and kept as it was: it read as wall where he may walk.
- **The map** (`apps/viking/src/levels/kartArt.ts`): the mound an old barrow (`moundPixels`), the branch's embankments turf and earth
  (`bankCell`), the dip's ground going down upright (order 45's `underBand`, the dip's columns only through `dipOnly`: given the whole map it
  took the foot open over the fjord for a pit), the longship at anchor (`shipPixels`, as Gamlebyen's), the gate a plywood hoarding (`gateCell`).
  Each one piece kept and copied; the map draws 431 to 637 rectangles fewer a frame. The map's look file grew 1.85 kB gzipped; the map waits
  for it before it opens, so nothing pops in.
- **The cards** (`.card` in `apps/viking/src/styles.css` and `apps/iron-maze/src/styles.css`; ADR 0015 amended): square, an edge two pixels of
  the ink, a bevel lit top and left and shaded foot and right, as inset shadows inside the card's own border box: every target and card the
  same to the pixel, the words' cream the same. The front page keeps the kit's card.
- **Unplayed**: none of it has been seen at speed or on a real phone.

## Order 58: the upright leftovers

Order 58 (`orders/58-the-upright-leftovers.md`; ADR 0043 amended; the look-first table in `apps/viking/tools/review/o58/before.md`, every item
done or not with its measures in `o58/after.md`). Lars has not played; nothing was retuned: no route, box, speed, timing, heart, coin, door,
enemy placement or word. What to know:
- **The table first**: every level and the encore at five places by how far along the route he has come (the start, a quarter, the middle,
  three quarters, the end), by day and under its own sky, the map in its states, at 390 x 844 and 360 x 640 as a phone shows them; measured
  as the upright test measures, and also by **every plain row** over his head and under his feet (the test's longest run is under a fifth
  everywhere, and misses a sky that one streak breaks). The two 3s were under the ground: Østensjøvannet's lake and Gamlebyen's old town.
- **Fair-weather clouds high over him** (`near`, `seed` in `alive/upright.ts`'s `Weather`; `cumulus`): lobes on a flat base, the middle
  ones tallest, lit along the top, a seam where a lower lobe lies in front, shaded rows over the base; by day white over a blue-grey base, at
  evening violet over a base lit warm from below, none at night; the largest at the top of the band, each level's own shapes and places by
  its seed. Slottet and Vigelandsparken three, Langkaia (its `SKY` in `alive/langkaiafar.ts`, feel's file, which the first scene waits for:
  no pop-in), Akershus, Rådhuset, Akerselva, Bygdøy, Korketrekkeren and Bjørvika two. One copy each.
- **Snow behind the lane upright** (`snowBehind` in `alive/upright.ts`, from feel's `invasion` hook, which the page now hands the view, not
  only its clock): wherever the sky snows (Holmenkollen, Gamle Oslo; Langkaia and the map from December), two kept sheets of far flakes, opaque
  (the street's tint after dusk darkens them as it darkens what is far; with an alpha too they were lost at night), slower and fainter the
  farther, drifting and swaying a little; drawn in the street's backdrop pass, so never over a ledge, a thrown thing or anything he meets.
  With reduced motion still but for the camera. The kit's 110 flakes in front are as they were (the front page draws them).
- **Nordmarka**: its first `art.sky`, 46 stars thinning toward the horizon, under the forest's dark as everything is: the dark as dark.
- **Østensjøvannet** (`lakeMud`, `mudRun`): past the map's foot the kit's `drawBelow` repeated the lake's bed tile to the screen's foot, a
  dim blue that read as deep water under a two-tile lake. Each run of the lake's columns is one kept piece of the lake's old mud there,
  darker deeper, in the island's own bands (order 20's `bank`: a band of peat in every tile's height, running on from column to column),
  pebbles and clay. The island's ground is as it was. The measure does not see the reason: the repeated bed had its stones and weed in every
  tile, so at three quarters along the mud is plainer by it (0.02 to 0.10 of the screen under his feet) and over the lake where it is held
  less plain (0.185 to 0.150); it was kept for what it reads as (`o58/after.md`).
- **Gamlebyen** (`oldLayer`, in its `UNDER.things`): three tiles down under the old town (not the harbour), a layer darker than the earth
  over it with charcoal, bone and a sherd; for four tiles now and then a buried course of fieldstones in two rows, dull (the stones that rise
  are pale and stand in the lane); now and then a pile's stump.
- **Akershus's hoist** (item 3): the beam hung in the air over the moat, which upright shows from the beam to the water. Two posts of its
  weathered oak stand in the moat either side of the platform's way, banded in iron every 56 pixels, a knee brace at the top under the beam
  and above where the platform stops, darker under the water (`frame` in `hoist`, one piece). Nothing crosses the platform's way; box, timing
  and behaviour as they were. Drawn on every screen, so on its side the pictures where the moat is in view differ by it.
- **Held by a test** (`render/upright.test.ts`): `HELD` holds each level filled at a little over what is now true, counting all its plain
  rows over his head or under his feet (`rows()` in `render/uprightframe.ts`, `Flats.all`), at the test's four places or, where they do not
  reach it, at a place of `HELD_AT`'s (Østensjøvannet "over the lake"); shown to fail on a planted fault (Slottet without its clouds). The
  snow: still with reduced motion in every level under a snowing sky (shown to fail on a fall that ignores it), and off every role under every
  sky. Nordmarka's stars and the hoist are held by the colour tests already there (the upright test's and the props test's).
- **Unplayed**: none of it has been seen at speed or on a real phone; the snow's fall and the clouds' drift only in stepped pictures.

## Order 59: ready for Lars

Order 59 (`orders/59-ready-for-lars.md`; ADR 0052 amended; the kids in `apps/viking/tools/review/o59/kids.md`, the encore's table in
`o59/before.md`, every item done or not with its measures in `o59/after.md`). Lars has not played; nothing was retuned: no route, box,
speed, timing, heart, coin, door, enemy placement, enemy behaviour or word. What to know:
- **The kids who never throw** (`o59/kids.md`): along the scripted routes every thrower throws only when its beat comes round with him in
  its reach, and the routes of Holmenkollen and Gamle Oslo meet their kids between beats (stomped or passed), as Rådhuset's gulls and
  Nordmarka's and Ekeberg's squirrels; Gamle Oslo's is a named exception in DESIGN and the level test. For a player every kid throws.
  **One fault**: Holmenkollen's second kid, in the hollow under the jump, winds up, plays the throw's sound and throws nothing: a shot stops
  where it meets a slope, and the shots' hit test asks only whether the shot is lower than the slope at its x, so under the inrun every
  snowball was gone in the step it was thrown. Since the level was built (order 10). Mended by order 146, when Lars had said "fix it" (#129): a slope stops a shot only where
  the shot comes down on it from over it.
- **An address under every question** in `handbook/for-lars.md`: a full link to the live site that opens that place at once on Lars's
  phone (level, place, sky; frozen only where a moment must be held). `apps/viking/tools/links.ts` opens each against a local build as a
  phone does (a frame of the same origin, a pixel ratio of 3, a coarse pointer; a live page run 200 frames by hand) and holds it to what it
  names; `--form` reads the page alone and the suite runs it (`tools/links.test.ts`). `?debug&untold` (in `src/debug.ts`): the opening card
  as on a first visit; `window.__staged` says what `?debug` staged, for the checker. A new question for Lars gets an address checked so.
- **The tools' debts**: `handbook/scripts/frontgate.sh` reads the front page's references from `REF`, by default the copy on disk
  (`~/.cache/claude-scratch-larshansen/front-reference/shots-before-jernhaugen/`), else `/tmp`'s, and their addresses from
  `scripts/front-urls.txt`; `review.sh <name> [<folder>]` writes under `~/.cache/claude-scratch-larshansen/review/` by default, serves and
  stops the builds itself, runs the addresses' check, and fails with a sentence when something is missing. How the references were taken
  and how to take them again: `handbook/resources.md`. Working from a terminal on a phone: `handbook/from-a-phone.md` (and `scripts/look.py`,
  a picture in the terminal).
- **The encore** (`o59/before.md`, `after.md`): a still crowd of Oslo under the stage's front edge (heads and shoulders from behind, never
  above the deck's line; nobody dances); the backdrop and the wing velvet in folds with sequins on the crests and in swags, the roof's front
  a valance on chrome rails, road cabinets, par cans on yokes; the park's trees, the ruin's wall and Bjørvika's towers (their windows lit
  after dusk: a `lit backdrop` row in the light census) as kept pieces. The fight, its tells and the run file as they were; about 360
  rectangles a frame fewer at every moment, about 30 copies more.
- **Unplayed**: none of it has been seen at speed or on a real phone; the addresses have been opened only in headless Firefox.

## Order 60: every word on the screen

Order 60 (`orders/60-every-word-on-the-screen.md`; ADRs 0043 and 0052 amended; the look-first list in `apps/viking/tools/review/o60/before.md`,
every item done or not with its measures in `o60/after.md`). Lars has not played; nothing was retuned: no route, box, speed, timing, heart,
coin, door, enemy placement, enemy behaviour or word. What to know:
- **The census** (`apps/viking/tools/words.ts`, kept): order 59's way of opening the game as a phone does (`tools/links.ts`'s profile, a
  frame of the same origin, `window.__game`), driven through every level's signs (four ways each and as the route first meets them), the
  route with a frame whenever something starts to speak, every line of a boss's words where it first speaks, the map, the maze; each frame
  drawn by the page with its words' canvas listened to (every line's glyphs, every plate) and the page's elements read. Five sizes, both
  languages, with and without the pretended notch: about 17 minutes for the twenty runs. Run it against any build; it ends with 1 on a fault.
- **The words fitted** (`render/say.ts`, in feel's file; `feel.fit`, `settle`, `besideBoss`): the kit's bubble draws a line as one plate and
  does not break it, and is shared with the front page, so the page breaks its lines before it hands them over: as few lines as fit across
  the screen and its safe sides, never inside a word, at a sentence's end where it can, else even; then, where the stack's top would stand
  under the bar, lowered over his head, else beside him clear of the pad (`placed`). A boss's words stand where they always did when that is
  clear; else the first clear of eleven places (`besideBoss`), kept while it stays clear. Measured in the bubble's own font: the Pi's DejaVu
  Sans Bold is wider than a phone's, so a phone breaks fewer lines than the pictures here show. The screen reader hears whole lines, as before.
- **The place's name** keeps off a bubble (`plated`'s `keep`): on a phone on its side it stood over the first sign's words at eleven levels'
  starts. Where both its places meet the words it waits until they have gone (where they meet him or what he meets, it still goes).
- **The bar at 667 x 375** in a level of line 2 with the runes lit: the sound button stood up to 57 px into the right notch; its slots and
  gaps are narrower there (the last rule of `styles.css`).
- **Held** (`game/frame.test.ts`, on the walk the pad's test already makes; 667 x 375 joined its sizes at a pixel ratio of 2): every sign's, boss's and his own
  words at 360 and 390 upright and 667 on its side (a pixel ratio of 3 upright, 2 on its side), with and without a notch, both languages, on the
  screen, off its safe sides, under the bar, clear of the pad and of him; `PLANT=edge` (a sign's words pushed to the screen's edge) and
  `PLANT=unfit` (no line broken, the page before) make it fail. `render/say.test.ts`: every line of the game at each phone's width,
  rejoined to itself. Its widths are DejaVu Sans Bold's at 12 px (`render/widest.ts`), the widest font the game is seen in here.
- **Not mended**: the encore's talk panel keeps the room it found for a line while the line shows, and on a phone on its side he can jump
  into it (order 47's panel; `o60/after.md`).
- **The encore's crowd** stands on a low jetty of the gangway's planks on piles (upright it read as standing in the water); drawn only.
- **`?debug&x=` over water** (Nordmarka's `x=1000`, `x=1150`, pools of the bog: the map's `surfaceBelow` finds water first and the page did
  not move him): under `?debug` he is put on the nearest ground either way (`groundNear`, `landNear` in `src/debug.ts`, before a stepped
  page's steps), with a test. The page's own `x` reading is as it was.
- **Pictures of a stepped address** (`tools/links.ts`) are laid out again as a phone lays them out when its pad comes up (`__game.layout()`):
  before, a stepped picture showed the camera without the pad's room.
- **Unplayed**: none of it has been seen at speed or on a real phone.

## Order 61: the bar on small phones, and the words order 60 did not reach

Order 61 (`orders/61-the-bar-on-small-phones.md`; ADR 0043 amended; the look-first tables in `apps/viking/tools/review/o61/before.md`,
every item done or not with its measures in `o61/after.md`). Lars has not played; nothing was retuned: no route, box, speed, timing, heart,
coin, door, enemy placement, enemy behaviour or word. What to know:
- **The bar, measured** (`tools/words.ts --what=bars`, kept): in every state a player meets it (a level of line 1 and of line 2 at a first
  visit and returning; the map by day, at a shut station, at the mound, at line 2's gate, with every rune and the encore open, with gold
  found; the maze in this page and on its own page; a card), at 360 x 640, 390 x 844, 430 x 932, 667 x 375, 844 x 390 and 932 x 430, in
  both languages, with and without the pretended notch: its height, each thing in it and the rows they make. The languages lay it out
  alike. During a level it is two rows upright (85 px at a first visit, 79 with line 2's sixteen slots) and one on its side (39): within
  a fifth and a quarter everywhere but 360 x 640 with a notch (132, the notch's 47 of it). On the map and on a card, where the links are
  whole, it was the problem: the links wrapped into two rows under 420 px upright (204 px, 251 with a notch) and on a short phone on its
  side (97, 159 with line 2 and a notch).
- **Lower** (`styles.css`, three rules, each with order 61's comment; the planner's call for the targets that move,
  `handbook/conversations.md`): upright from 390 px the links share one row; under 390 px, on the map, the lives, the gold and the sound go beside
  the name and the links under the runes (175 px, 222 with a notch); on its side the bar wraps where the run has no room beside the links
  (69 px). No target smaller in height or under 56 px wide, none nearer another than 8 px; the play area gained is the camera's
  (`bounds.top` is the bar's height). During a level nothing changed.
- **The bar's model** (`render/barmodel.ts`, for tests): lays the bar out from the stylesheets (each size from the rule a phone of that
  size applies, as written; rows packed as the browser packs them; the widest counts in the widest font) and agrees with the browser at
  every size and state measured. `game/frame.test.ts` takes the bar's height from it (85 px upright at a first visit, where it assumed
  80) and holds it; `PLANT=wrap` fails it. `levels/kart.test.ts` takes the map's bar from it too (its constants were order 42's pictures).
  A new rule the model does not read changes nothing in it: when the bar's stylesheet changes, run the census and the model's check.
- **The cards and the words order 60 did not reach** (`--what=cards`, `--what=lines`, `--progress=line1`): every card in both pages at the
  six sizes; the maze's later lines (each level played through, its walls walked into); line 2's levels at a first visit. What was found
  and mended: on a short phone on its side with a notch a level's card, line 2's ending and the encore's put "To the map" under their fold
  (the tall bar; mended with it); the maze's own page's level list and card after a level stood under its bar with a notch (it sets
  `--bar` now and they keep below it). What was found and left: `o61/after.md`.
- **Unplayed**: none of it has been seen at speed or on a real phone; no headless browser here has a notch.

## Order 62: everything a thumb can press

Order 62 (`orders/62-everything-a-thumb-can-press.md`; ADR 0043 amended; the look-first list in `apps/viking/tools/review/o62/before.md`,
every item done or not with its measures in `o62/after.md`). Lars has not played; nothing was retuned: no route, box, speed, timing, heart,
coin, door, enemy placement, enemy behaviour or word. What to know:
- **The census** (`tools/words.ts --what=targets`, kept): every element that answers a tap or a press in both pages (a level at a first
  visit and returning, the encore, the map, the mound at each of its seven levels, its level list and card, every card; the maze's own
  page at each level, its list and cards), at 360 x 640, 390 x 844, 430 x 932, 667 x 375 and 844 x 390, both languages, with and without
  the pretended notch: each CSS pixel of a target asked of `elementFromPoint`, so a target is where the browser answers (its rounded
  corners, a pseudo-element that widens it, the screen's edges and whatever lies over it count), and "how tall" is the least across its
  middle third. About 25 minutes for the twenty runs; the summary script is in the o62 scratch folder (`tsummary.py`).
- **What it found** (worst first in `before.md`): the mound's way out 10 px over the screen's top (into the notch with one), the maze's
  own page's link, level and sound 4 to 6 px over it, and its sound 21 and 5 px off the screen at its fifth and seventh levels at 360 px
  and 8 px into the right notch on its side; the mound's level a target of 35 x 18, and at 360 px under the way out's target at levels
  4, 5 and 7; on the maze's own page the link's target over the level's upright at every level; the level list's Close over its first
  row and its rows 6 px apart; on the map under 390 px the rune slots over the sound's target (36 px tall where a thumb aims) and on its
  side the run's row over the links' (35 px: order 61's own wrap); the links answering as pills (the kit's round ends).
- **Mended** (the stylesheets of both pages and the maze's panel; the planner's call for what moves, `handbook/conversations.md`, each with
  its undo): on its side the map's and a card's run on top of the links (`wrap-reverse`), as during a level; the runes under 390 px 8 px
  lower (the map's bar 183 px, 230 with a notch); in the mound the level beside the way out, 56 x 46 px to the touch, the way out
  from the bar's padding; on the maze's own page upright the sound at the top right and the level first in the run, every target from
  the bar's padding, the sound out of the notch on its side; the level list's rows 8 px apart and clear of Close; the links' and the
  way out's boxes square to the touch. Every pill, word and disc that did not move is byte for byte where it was.
- **Kept**: the run's row break during a level upright (two gaps of 6 px): closing it moves the sound 6 px and the tall sky drawn under
  the bar in sixteen of seventeen upright levels (`o62/after.md`).
- **Held** (`game/frame.test.ts`, by `render/barmodel.ts`'s targets and `mazeBarModel`): every target in the bar and every control of the
  pad on the screen, out of the safe strips, at least 44 px, 8 px apart, both pages, at 360 and 390 upright and 667 on its side;
  `PLANT=push` (the sound 21 px right) fails it. The census's own measure beyond that (what lies over a target) is not in the suite.
- **The maze's three unreached lines** (the snake's curse, the pit's, "sleeps on"): staged (`--what=lines`, and the maze's debug
  `records=gold`, the gold feather held) and measured at five sizes, both languages, with and without a notch: none cut, covered, under
  the bar or over him. Nothing mended.
- **Unplayed**: none of it has been touched on a real phone; the census is headless Firefox's hit testing with a pretended notch.

## Order 63: one walk through all of it, and a short page for Lars

Order 63 (`orders/63-one-walk.md`; ADRs 0043, 0047 and 0051 amended; the walk in `apps/viking/tools/review/o63/walk.md`, every item done
or not with its measures in `o63/after.md`). Lars has not played; nothing was retuned: no route, box, speed, timing, heart, coin, door,
enemy placement, enemy behaviour or word. What to know:
- **The walk**: every level's scripted route stepped in Bun and photographed as a phone opens it (`tools/links.ts --doc`) every 240
  world pixels upright and 400 on its side, under each level's own sky and by day, with the encore at four sizes, everything between the
  levels, reduced motion, Norwegian and every resting bird at four times (the scratch scripts in `~/.cache/claude-scratch-larshansen/o63/bin/`,
  named in `handbook/resources.md`). Seven things where two orders' work meets; five mended, two left with why.
- **Akerselva's bank trees** (`nearTrees`): each on the terrace of the column where its layer shows it (`u`; the farther half, at 0.3 since
  order 23, took a column a quarter of the level behind and stood a terrace or two up on the lower terraces, a row of trees in the sky
  upright), and none over a street a terrace lower than its own (it goes behind the fall's edge as the edge passes under it).
- **Korketrekkeren's dusk under the trees and Østensjøvannet's mist**: they were see-through columns from the view's top to its foot, which
  upright are curtains through the sky and the ground under the map. The dusk begins over the tallest spruce behind the run (`DUSK_TOP`),
  the mist lies on the water (`MIST_TOP` over it down to its top), each with a soft edge (ADR 0043 amended: what a level draws across the
  view's height is drawn over what it covers).
- **Slottet's pigeons on the palace square** (order 55, drawn behind the crowd) were behind the crowd's held flags: the crowd keeps them
  down there (`FLAGLESS`, `SQUARE_PIGEONS`). **Akershus's stair tower** is plaster down to its neighbours' line and stone under it (it was a
  white shaft in the ward upright).
- **Left**: Nordmarka's dark in bands upright (order 46's call); Langkaia's gull by "The quay" (reads as meant).
- **`handbook/for-lars.md`**: "If you have ten minutes" at the top (ten things, a line and an address each, and how to answer); the nine
  questions where they were, word for word; the walk through the game as "If you have an hour"; every block checked against the game and
  every address against a build. The "!" over a thrower's address is live: a stepped page cannot show it (feel raises it only for a thrower
  on the screen, and a stepped page frames its camera after its steps).
- **Unplayed**: none of it has been seen at speed or on a real phone; the trees' going behind a fall's edge only in stills.

## Order 64: the mound walked, a tree that pops, and a shorter roadmap

Order 64 (`orders/64-the-mound-walked.md`; ADRs 0047, 0056 and 0057 amended; the walk in `apps/viking/tools/review/o64/walk.md`, every
item done or not with its measures in `o64/after.md`). Lars has not played; nothing was retuned: no route, box, speed, timing, heart,
coin, door, enemy placement, enemy behaviour or word, in the levels or in the maze. What to know:
- **The walk**: the maze's own page and the mound inside this page, each level from its start along the kept runs' route (the scripted
  player at a finger's speed, every 150 steps), its curses, its card, the level list, the ghost, the finish card, at three sizes, with a
  notch, in Norwegian, with reduced motion (the scratch scripts in `~/.cache/claude-scratch-larshansen/o64/bin/`, named in
  `handbook/resources.md`). Where the two pages differ, each difference is one ADR 0056 chose.
- **The raven's words never under a card** (`packages/maze/src/talk.ts`, `ravenLayout`'s `cards`; `scene.ts`, `cardsOver`): the card after
  a level, the level list and a page's own card are HTML over the scene; the panel keeps clear of each `.card` shown as it keeps clear of
  him, or is not drawn until the card goes. `talk.test.ts` holds it.
- **A curse's frame** (`scene.ts`) goes round what the screen shows of the stage, its top at the bar's foot: the sharp canvas is up to an
  art pixel larger than the screen, so its right and bottom sides were off the screen.
- **Akerselva's bank trees** (`bankTrees` in `levels/akerselva.ts`, pure): a tree that would, while it is drawn, come over a street a
  terrace lower than its own stands on that lower terrace all the while (worked out once for a view's width), hidden behind the higher
  terrace until the fall's face uncovers it; no tree comes or goes on the screen and none stands on nothing. The cost: 8 of the 56 trees
  upright (11 on its side) stand below, so the upper bank is barer for about a screen before each fall (a question in `for-lars.md`). Each tree a piece drawn once
  and copied. `game/frame.test.ts` holds both on its walk at every view's width (`PLANT=pop` fails). Reproduced first with stepped strips
  as a phone shows them, while he walks and while the camera eases (`o64/bin/phonestrip.ts`).
- **The roadmap** (`handbook/roadmap.md`): "In flight" this order only, "Next" one list of what is open with who it waits for and where
  it is written; what each round did and left moved as it was to `handbook/history.md`, newest first, the suite's times a table there.
- **Unplayed**: none of it has been seen at speed or on a real phone; the trees in stepped strips, the cards' and the raven's words in
  stills.

## Order 65: loose ends nobody is waiting for

Order 65 (`orders/65-loose-ends.md`; ADRs 0051, 0056 and 0057 amended; every item done or not with its measures in
`apps/viking/tools/review/o65/after.md`). Lars has not played; nothing was retuned: no route, box, speed, timing, heart, coin, door, key,
enemy placement, enemy behaviour or word, in the levels or in the maze. What to know:
- **No help line under a card** (both pages' stylesheets, `:has`): in the mound, while the level list, the card after a level or the maze's
  own page's finish card is up, the help line does not show, and it is back as it was when the card goes (on its side its ends peeped out
  round the level list before his first move). Outside the mound nothing changed.
- **The encore's talk panel keeps clear of him** (`placePanel` in `render/talk.ts`; ADR 0057 amended): a line's first place clear of him,
  kept while it fits; if he comes into it, one move a line to another clear place (a room, or a room's end, its portraits as large as fit),
  else he is drawn over it, as the page always drew him after the panel. It reads him from the view the page hands the encore's art (no
  byte of the first script). Upright nothing moves.
- **What only a census held, held by the suite**, each shown to fail on a planted fault: what lies over a target (the bar's model places the
  rune slots, which the page paints over the links and the sound; the frame test holds each target 44 px tall where a thumb aims, the sound
  as the disc it is; `PLANT=over`, order 61's wrap, gives the census's 35 px); every card's buttons (`cardModel` in `render/barmodel.ts`:
  a card under the bar, its foot off the home bar, its buttons whole in it, on the screen, 44 px and 8 apart; `PLANT=card`); Ekeberg's
  fjord below its viewpoint, drawn only upright (order 43's far rule, now `render/farrule.ts`, on the upright test's frames: warning-red
  roofs planted there fail it, and the wide walk does not see them); signs' boards, checkpoints' flags and cannons in the resting rule
  (`alive/answers.test.ts`: a tile from a flag and a cannon, nothing behind a board, a board measured as wide as its words in the widest
  font at a phone's sizes, where it is about twice as wide as on a desktop). Mended by drawing: Akershus's third jackdaw on the outer wall a
  merlon from the cannon, Ekeberg's blackbird on the steel ring's plinth (behind the "Skulpturparken" board on a phone, unseen), Bjørvika's
  gull a pixel along the fence, Slottet's crowd lifts no flag within a tile of a checkpoint's (`clearOf` reads `f`). Langkaia's gull under
  "The quay" passes (9 pixels under the board, order 63's "reads as meant").
- **The frame test's walk in workers** (`game/framewalk.ts`, `game/frame.worker.ts`): after the reduced-motion test it took twice as long
  on the suite's thread as alone; no part of that test alone did it, nor a heap as large as it leaves. Its walk now covers the encore too
  (every rune held), under every check it holds.
- **The page of every figure**: six new sheets, the map's barrow, longship, hoarding and embankment (`KART_PIECES` in `levels/kartArt.ts`,
  for the tool) and the mound's earth and a slab of its rotten floor; no sheet changed.
- **The mound's four things left at 2** (the dweller's seat, the entrance's daylight, the pit, the map's lanterns) looked at again in place
  at both sizes in both pages and kept, each with why (`o65/after.md`, item 4).
- **Unplayed**: none of it has been seen at speed or on a real phone; the panel's one move only in stills and the test's walk.

## Order 66: the quiet places

Order 66 (`orders/66-quiet-places.md`; ADR 0051 amended; DESIGN's "What answers him"; the count in `apps/viking/tools/review/o66/before.md`,
every item done or not with its measures in `o66/after.md`). Lars has not played; nothing was retuned: no route, box, speed, timing, heart,
coin, door, enemy placement, enemy behaviour or word. What to know:
- **The quietest stretch, counted and held** (`src/alive/quiet.ts`, for tests and tools only, never imported by the page): along each
  level's scripted route a tile column is alive where an answer of the kit stands, where the street's drawing lives by itself or changes
  with where he is (order 54's census: views 320 x 200 along the route, the clock at four more steps, him at three places), where a light is
  lit after dark, where an enemy, sheep, troll, boss or thing thrown comes at any step of the route, or everywhere if the level's own sky
  snows. The longest run of quiet columns is the level's quietest stretch; `alive/answers.test.ts` holds each (`QUIET`) and fails when an
  answer is taken out. The count draws in two workers (`alive/quiet.worker.ts`: four were slower on the Pi than two); a snowing level is
  not drawn. `o66/bin/quietrun.ts` in the scratch folder runs it on any checkout (`whole` counts beneath the snow).
- **The answers it led to**: a dipper on the old bridge's far stump at Korketrekkeren's gap (set off from 112 pixels, so it flies up ahead
  of the sledge, which would catch a bird set off nearer), an eider drake and duck between Akershus's battery piers (on the harbour a little
  under the piers' caps, where the far water's line stays above them through the shots), two white wagtails on Langkaia's quay under the
  Opera (`alive/langkaiaanswers.ts`, feel's file), two fieldfares on Bygdøy's yard past the last storehouse. The props kit has the four
  birds (`DIPPER`, `WAGTAIL`, `FIELDFARE`, `EIDER_DRAKE`, `EIDER_DUCK`); a bird brings its own letter maps (`bird(name, ink, rows)`) and is
  placed by its own size (`ox`, `oy`; the old 7 x 4 birds draw where they did).
- **Kept, with why**: Vigelandsparken's plateau steps, Rådhuset's passage through the tower, Nordmarka's forest floor, Bjørvika's floor (the
  top eight's other four), Stortinget's ticket hall; Østensjøvannet's island is not quiet with its nesting gulls and coot counted; Gamlebyen's
  quietest is ten columns at its start. Akerselva's Grefsenkollen at the start reads as a wooded hill where it shows and is kept.
- **The page of every figure**: four new sheets (`answer-dipper`, `answer-white wagtail`, `answer-fieldfare`, `answer-eider drake`); none
  changed.
- **Unplayed**: none of it has been seen at speed or on a real phone; the motion only in stepped strips.

## Order 67: the plainest things, again

Order 67 (`orders/67-the-plainest-again.md`; ADR 0051 amended; DESIGN's "Props at arm's length"; the table in
`apps/viking/tools/review/o67/before.md`, what was done and its measures in `o67/after.md`). Lars has not played; nothing was retuned: no
route, box, speed, timing, heart, coin, door, enemy placement, enemy behaviour or word. Drawing only. What to know:
- **Everything marked again** by order 51's method, fifteen rounds after it, against the neighbours as they are now: the figures' sheets,
  every level every 22 columns by day and under its sky, the screens between, the candidates at four times. Nine 3s, all old drawing that
  the orders since had left beside newly drawn neighbours: Bygdøy's Oseberg ship, Fram and Gjøa, its yard's loft and storehouses, its
  ferry and kiosk, its raft and reed boat; Gamlebyen's St. Clement's ruin; Frognerseteren; Ekeberg's wooden houses at the start; the
  Wheel of Life.
- **Redrawn, all nine and Østensjøvannet's hides**, each a piece of the props kit kept and copied while on the screen (the carriers
  copied where they go), every top he stands on where it was. The props kit has Oslo's old timber now: `logWall` and `shingles`
  (`alive/props.ts`), and `woodenHouse` (`alive/building.ts`, Vaterland's moved there verbatim and Ekeberg's drawn with it).
- **The Oseberg ship has no shields**: drawn round in their old cream and yellow they read as a row of coins along the gunwale he walks,
  and the ship stands in its hall without them. **St. Clement's ruin's joints stood in the sky** over its broken top since the level was
  built (a lattice every walk had shown); its stones keep inside its outline now.
- **The props test** names the thirteen new kinds and holds Bygdøy's ships, rafts, storehouses, ferry and kiosk and Frognerseteren's glass
  to their old flat colours as its bound (order 52's rule); Ekeberg's ochre went paler instead.
- **The page of every figure**: thirteen new sheets, four changed (`o67/after.md` names them).
- **Unplayed**: none of it has been seen at speed or on a real phone.

## Order 68: the next look

Order 68 (`orders/68-the-next-look.md`; ADR 0051 amended; DESIGN's "Props at arm's length"; Rådhuset looked at first in
`apps/viking/tools/review/o68/before.md`, what was done and its measures in `o68/after.md`). Lars has not played; nothing was retuned: no
route, box, speed, timing, heart, coin, door, enemy placement, enemy behaviour or word. Drawing and tests only. What to know:
- **Rådhuset as one place**: nine places along it photographed as a phone opens them before anything changed, and its plainest beside its
  neighbours redrawn as pieces of the props kit, kept and copied: the island ferry (a harbour boat of its own, not Bygdøy's: its saloon
  the length of the deck under the roof he rides, its wheelhouse at the bow behind raked windows, plates, the band lit, a boot-top, the
  rail on stanchions, the funnel aft, a lifebuoy), the towers' 104 windows (each in its reveal under a lintel of bricks on end, steel
  glazing, a granite sill; lit after dark as before), the granite relief over the passage (six invented figures at work, sculpted, each
  throwing its shadow on the sunk ground) and the painted wooden frieze along the middle building (the sea, a serpent, a longship, an ash
  with an eagle, a rider, a horn-blower, in painted wood in an oak frame), and the passage itself (brick in shade, three lanterns on their
  brackets, the glass in the lamps' yellow over the piece). The clock, the lantern, the merlons and the upper brick were looked at and kept.
- **The Monolith** is a column of bodies climbing, each lit body by body (a map of which body every pixel is, `sculpt` lighting only an
  outline), smaller toward the top, a figure lying under each ledge; its plinth and steps dressed. Its tip had floated two rows over the
  column since the level was built: joined (its height, outline and ledges otherwise to the pixel).
- **The small things order 67 named**: Holmenkollen's lift shaft (a lattice with its sheave) and cage, the station's shelter roof under its
  snow, the snow cave's layered back wall with the hole's light; Akershus's well (curb, posts, windlass, roof, bucket) and copper spire
  (standing seams, cross seams, the dormer, the finial); the fortress guard's coat (its front's edge, two buttons, the strap's buckle,
  folds, the hem in pleats; his box, frames, beat and outline as they were); Ekeberg's quarry faces in their beds and joints, the drill
  holes, crack and rust as before; Fram's, Gjøa's and the yard boat's rocking decks planked as their hulls, a small piece a segment.
- **Three tests draw in workers now**: the palette, warning and reduced-motion tests' drawing moved verbatim into `render/palette.walk.ts`,
  `warning.walk.ts` and `reduced.walk.ts`, answered in workers (`render/workers.ts`: a pool kept for a file's tests, so the game loads once
  in each); names, counts and assertions as they were, and each fails on a planted fault (`o68/after.md`). A worker loads feel's file as
  the suite's thread had it: without it Langkaia's invaders drew plain and had no eyes.
- **The page of every figure**: new and changed sheets named in `o68/after.md`.
- **Unplayed**: none of it has been seen at speed or on a real phone.

## Order 69: ready for him

Order 69 (`orders/69-ready-for-him.md`; ADR 0051 amended; DESIGN's "Props at arm's length"; the walk in
`apps/viking/tools/review/o69/walk.md`, every item done or not with its measures in `o69/after.md`). Lars has not played; nothing was
retuned: no route, box, speed, timing, heart, coin, door, enemy placement or behaviour, no word. Drawing and docs only. What to know:
- **The walk**: the whole game once more as he will meet it on a phone, by order 63's method and order 64's for the mound, at 390 x 844
  and 844 x 390, under each place's own sky and by day, in both languages where words show, every place orders 65 to 68 changed among
  it (the scratch scripts in `~/.cache/claude-scratch-larshansen/o69/bin/`, named in `handbook/resources.md`). Each fault marked drawing,
  play or words, or nobody's.
- **Mended by drawing**: the chamber under Karl Johan at Slottet had nothing behind it and showed the sky (`chamber` in
  `levels/slottet.ts`, rectangles drawn only on the screen; order 63's walk had it too); Rådhuset's tower windows take a little of the sky
  by day (they read as holes at a phone's size; `towerWindowPiece`, the glass within its material's band); Ekeberg's quarry in beds of
  uneven depth and a few long joints, a slipped block and rubble (it read as a wall of blocks; `quarryPiece`).
- **Every pocket of air under the ground** listed (`o69/bin/pockets.ts`) and photographed: no other shows the sky where it should not.
- **The cost a frame** at every place of the walk at both sizes against order 63's build: `o69/after.md`, item 4, with the five heaviest.
- **`handbook/while-you-were-away.md`**: what changed since 17 November as he would see it playing, place by place, what was decided for
  him and how to undo each, what waits for his word; start-here's first screen points to it. **`for-lars.md`** shorter (`o69/after.md`
  says which lines went and why); its ten things ten, every address kept.
- **Unplayed**: none of it has been seen at speed or on a real phone.

## Order 70: the sound, measured

Order 70 (`orders/70-the-sound-measured.md`; every item done or not with its measures in `apps/viking/tools/review/o70/after.md`, the
table of every sound in `o70/sounds.md`). Lars has not played or heard anything; nothing was retuned and no sound changed: no change to
play, pictures, words or any of the game's code (the tool, its test and docs only). What to know:
- **`apps/viking/tools/hear.ts`** renders every sound without a speaker. It gives the real code (the kit's `createSfx`, the page's
  `VOICES` through `voice`, the encore's `encoreMusic`) a pretended `window` and AudioContext (`tools/hear/audio.ts`) that records every
  node, connection, start, stop and scheduled value, and renders that record at 44,100 Hz by the Web Audio specification's arithmetic:
  the four basic oscillators band-limited and scaled as Chromium scales them, the gain and frequency ramps sample by sample, the noise
  buffer through its lowpass (Q in decibels), the master (0.14); there is nothing after the master (no compressor or limiter). Anything
  it does not model throws. Its noise is the page's `Math.random` (not seeded): every noise sound is measured on eight seeds. Checked
  against headless Firefox's own Web Audio rendering the same synth offline (an `OfflineAudioContext`, the same seeded noise): 63 of the
  67 sounds within 0.5 dB in peak, RMS and A-weighted level (`o70/after.md`, item 1).
- **`tools/hear/runs.ts`**: the sloppy player's runs (unchanged; through its own `__onStep` hook) with `feel`'s real `react` and `step`,
  the kit's `afterStep` and the encore's music attached, writing down every sound asked for and when; the page's `react` in `main.ts`
  needs a browser, so its kit sounds are copied (`kitSounds`; `hear.test.ts` holds that every `sfx.play` in `main.ts` is named there).
- **What was measured**: 67 single sounds (the kit's 26 names, the climbing ones at their lowest and highest note, the page's 38 voices)
  and the tune's 12 states. The loudest single sound by its peak is the cannon (-25.8 dB, 0.051 of full scale); by the A-weighted
  Fast level the rune's highest note (-42.7 dB(A)); the quietest his footstep (-72.7) and a ledge's rattle (-73.6). Nothing clicks;
  nothing is left over DC. The crash's and the plough's rev's noise are asked for longer than the synth's half second of noise and stop
  there, 25 and 32 dB under their start (the lowpass smooths it; not a click).
- **Nothing clips**: each level's loudest moment over 340 runs (seeds 201 to 210 at +-2 and +-4) is at most 0.149 (Langkaia, -16.5 dB);
  the encore's tune with its loudest effects laid over it at every step of the loop 0.105 (0.113 on other noise). So nothing was mended; `hear.test.ts` renders
  each level's worst moment again from the real code (`tools/hear/worst.json`) and fails over 1.0 (`PLANT=loud`, a master eight times
  louder, fails it on Langkaia).
- **Listed for Lars, not mended**: his steps (-19.8 dB from the middle of the things he does), the landings (-15.9) and a ledge's rattle
  (-18.7 from the things of the world). The band (-50.2 dB(A)) is louder than every one of the encore's stings and tells (-52.8 to -63.9),
  where ADR 0055 says it sits under the game's own sounds: a reading for the planner, not changed (ADR 0055 stands). Seventeen of the 67
  sounds, and the tune's drums and bass, live mostly under 250 Hz, which a phone's speaker barely plays (the door, the gate, the cannon,
  the thud, the arrive among them).
- **Found and not mended (not one of the order's three faults)**: `feel`'s "arrive" (a carrier coming to a stop) compares the carrier's
  drawn, whole-pixel place with the step before, so a raft or a log moving under a pixel a step "arrives" whenever its drawn place stands still a step, every second or
  third step at 0.4 to 0.6 px a step:
  near Akerselva's sixteen logs about 33 times a second for up to 48 s, at Langkaia four at once in step (they make its and Akerselva's
  loudest moments, 0.149 and 0.132, where without them they would be 0.055 and 0.069). Mended in order 71 (below).
- **Files to listen to** (not committed): `bun tools/hear.ts --wav <dir>` writes each sound and state as a WAV and `tour.wav`; how to play
  them on the Pi or copy them to a phone is in `handbook/resources.md` and `from-a-phone.md`.
- **Unheard**: still nobody has listened. What arithmetic cannot say (whether it sounds good; a phone's speaker and its limiter; each
  browser's own oscillators) is in `o70/after.md`.

## Order 71: snappy

Order 71 (`orders/71-snappy.md`; the measures in `apps/viking/tools/review/o71/feel.md`, what the faster body does to each level in
`o71/levels.md`, every item done or not in `o71/after.md`; ADR 0059). Lars asked, by relay, for the clunk mended and for the controls
and movement "more snappy ... super snappy and responsive and fast". The first order since he left that changes play. What to know:
- **Two bodies** (`packages/pixelkit/src/config.ts`, `snappy.ts`). A body carries the numbers it plays (`Body.feel`, a `Feel`); one that
  carries none plays `CLASSIC`, which is `MOVE`, `JUMP`, `LAUNCH` and `DASH` themselves, unchanged. The front page and the maze give none
  and are as they were (28 of 28; their runs and ghosts byte-identical). `SNAPPY`: `K` = 1.25 (time: run 2.0, jump 6.25, gravities times
  K squared, fastest fall 6.875, the dash 6 px for 8 steps) and `SNAP` = 0.7 (a full run in 2 steps, a stop in 2, a turn in 3, in the air
  6); buffer 8. Read a body's numbers with `feelOf(b)`, never the constants, in anything that steps him (`play.ts`, `reach.ts` do).
- **The world's flights** (`thrown` in `physics.ts`): a throw, a drum, a bounce off a sheep or an enemy, a hit's knock, the inrun's lip,
  and a jump where the world holds his speed (an inrun, the sledge) fly by the classic body's gravity and across no faster than the
  classic run, whichever body he has, until he lands, jumps himself or dashes. Without it the snappy body broke Holmenkollen's cannon and
  inrun, Korketrekkeren's gap, Ekeberg's sheep, Akershus's and Slottet's routes, and Nabolaget's bracteate came within the search's reach
  without the feather. With the classic body it changes nothing (every classic run file byte-identical).
- **The page** plays the snappy body by default (`main.ts`: `classic`, `body()`), the snappy table coming with feel's file (named in
  `vite.config.ts`; the first scene waits for it). `?feel=classic|snappy` sets it and the page remembers it (`viking.feel`); the line map
  has a control that says which and changes it (`#feel` in `index.html`, wired by the map's look, `levels/kartArt.ts` `feelControl`, its
  words in `KART_WORDS`; styled in `styles.css` under order 71's comment; hidden off the map and under a card). Best times are kept by
  level and body (`timeKey` in `game/progress.ts`: the snappy body's as `snappy:<id>`; every older time is the classic body's).
- **The clunk** (`render/feel.ts`, `resting`): a carrier's arrive and leave are asked of its timetable, once a stop, one of each a step
  (Akerselva's 1,990 a minute to 23; each level's loudest moment taken again, `tools/hear/worst.json`: Langkaia 0.149 to 0.055).
- **Tests**: `packages/pixelkit/src/snappy.test.ts` (both bodies), `apps/viking/src/game/hand.test.ts` (no step lost from a key or a
  touch), `levels/levels.test.ts` (the reach proofs for the snappy body; `REACH=classic` or `REACH=snappy,classic` for the classic body's, the
  playbook's check; the scripted routes and the feather's ways with the snappy body, four routes named in `SNAPPY_ROUTES` where their
  classic timing goes another way), `game/runfiles.test.ts` (three levels' classic run files byte for byte), `render/feel.test.ts` (one clunk an
  arrival), `game/progress.test.ts` (times apart). The review's tools play the classic body unless `FEEL=snappy` (`tools/review/common.ts`).
- **Not retuned**: no level, enemy, carrier or timing. With the snappy body the levels are easier (he is a quarter faster against the same
  world); what Lars might want retuned is listed in `o71/levels.md`. Nobody has felt either body.

## Order 72: snappy, the rest

Order 72 (`orders/72-snappy-the-rest.md`; ADR 0059 amended; the measures in `apps/viking/tools/review/o72/`: `levels.md`, `answers.md`,
`hand.md`, `retune.md` and `after.md`). What was still inside Lars's words of 7 December and needed no decision of his. Neither body's
numbers, none of ADR 0059's three rules for the world's flights, no level, no rule of play and no word changed. What to know:
- **The snappy body's own routes** (`SNAPPY_OWN` in `levels/routes.ts`, each beside the classic route in its level's file): Rådhuset,
  Holmenkollen, Akerselva, Stortinget, Ekeberg, Gamlebyen; the other ten levels and the encore share one route. The levels test holds every
  level's snappy route to all the classic route's asks (`SNAPPY_ROUTES` and `SNAPPY_GOLD` empty) but the time floor, which Østensjøvannet and
  Gamle Oslo clear under with the snappy body (`SNAPPY_FLOOR`, the levels left alone); the encore's test wins with the snappy body too.
  `?debug&auto` plays the route of the body he plays (`debug.ts`). The review's tools take `ROUTES=snappy` (`tools/review/common.ts`):
  `FEEL=snappy ROUTES=snappy` is the second reference of run files, order 71's `FEEL=snappy` (the classic routes) stays the first. A route
  for the snappy body is made for the sloppy player as well as the scripted one: where the sloppy player goes "offroute" far more often
  than with the classic body, the plan does not fit the body (`o72/levels.md` says where and how each was fitted). `bot.ts`'s `stomp`
  takes a `lead` (7 by default, as before).
- **What answers him in his pace** (`render/feel.ts`, `o72/answers.md`): footsteps by his stride with either body (`strideSteps`, handed to
  the kit's `afterStep` as its `steps`; the front page and the maze keep the kit's every fourteenth step); with the snappy body (`paceOf`,
  1 for the classic body) a landing heard from about the same drop, the dash's streak and rush (`quickDash`) in its eight steps, a puff
  at his heel as he turns at a run; a carrier's stripe about to leave asked of its timetable (`leaving()`, both bodies: drawing). The dash's
  rush is played from feel's file for both bodies now.
- **His hand** (`game/hand.ts`, handed to the page by feel's file for the first script's room; `o72/hand.md`): `handIntent` (a direction
  tapped between two steps counts; the kit's `intentFrom` is the front page's and unchanged) and the keeper (a jump pressed in a door's
  wait taken on his first step, the snappy body only, as its buffer would). A respawn holds nothing; nothing in the page's listeners makes
  the browser wait.
- **For Lars, a document, nothing built**: `o72/retune.md`, the ways the world could follow the faster body, what each costs.
- **Unplayed**: nobody has felt either body, heard a footstep or seen the puff at speed.

## Order 73: him in motion

Order 73 (`orders/73-him-in-motion.md`; ADR 0059 amended; DESIGN's "Frames, shadows and depth", item 6; the strips and the census in
`apps/viking/tools/review/o73/`: `before.md`, `after.md`). Lars's words of 7 December ("tighten up controls and movement to it feels more
snappy ... super snappy and responsive and fast") and of 28 November ("more detail on the character anyway"): what was left inside them was
how he looks while he moves. Neither body's numbers, no box, no level, no rule of play and no word changed; the kit's table (the maze's man,
ADR 0056) and the front page are as they were. What to know:
- **His poses in motion are the viking page's own** (`apps/viking/src/alive/him.ts`: `MOTION` beside the kit's `HIM`, both on his sheet as
  `SHEET`; `motionFrame` picks one, asked by `render/feel.ts`'s `pose`, which `him` draws and the strips and tests ask too). The snappy
  body's run leaning (the kit's legs, his head a pixel forward, the pompom swept back, the cape streaming two pixels further); a skid at a
  stop or a turn at a run (crouched, heels in front, body back; mirrored at a turn, so it is seen from the side he slides toward), on ice
  whenever he slides to a stop; a stretch going up fast and for the first three steps of any jump; the kit's rise and top by his speed in
  his own pace (the classic pace in a flight the world sent him on), the top only if he went up; the fall with arms and cape up; the
  feather's jump, arms spread; a landing from 16 px or more, standing the kit's squash, walking a dip on the run's own legs; the dash low
  and long on all its steps; a crouch on the inrun.
- **What picks them** (`feel.ts`'s `moving`, after each step of the rules): his own speed over the ground (less a belt's), its grip, the
  pixels he has walked himself (the run's frames by it, from the stride he sets off in: `strideFrame`), whether this flight went up, the
  feather's jump, a dash's end, a skid (`LEAST_STEPS` 3 at least; a stop only from a run of four steps or more, so a tap of the keys is no
  stop), the drop of his last landing (`LAND`). With reduced motion every pose stays and only the squash, the dip and the stretch go.
- **State by state, which body changed** (`o73/after.md`): the classic body keeps the kit's run, rise, top, squash, sit, shield, hurt and
  push; the skid, the stretch, the fall with the cape up, the feather's pose, the dip, the low dash, the crouch and the run's frames by his
  own walking are both bodies' (each was wrong, or missing, at the classic pace too); the lean is the snappy body's alone.
- **Footsteps are his own walking** (item 3, `ownSpeed`, `strideSteps`): none on the sledge or the inrun, on a belt by what he walks on
  it, with either body; the classic body's full run on plain ground on the very steps as before.
- **Tests**: `alive/him.test.ts` (his frames in the room the page keeps and in his colours, the lean's feet the kit's, every state above
  with both bodies through the real rules and feel, reduced motion, no state more than 12 rectangles over before), `render/feel.test.ts`
  ("footsteps by his own walking").
- **Found, not mended**: with the gold feather the knit's white turns gold with the pompom (both are `#ffffff`; the kit's `dressed`
  recolours by colour), since order 48 gave him the knit.
- **Unplayed**: nobody has seen him move at speed or on a phone.

## Order 74: the snappy game, walked

Order 74 (`orders/74-the-snappy-game-walked.md`; ADR 0059 amended; DESIGN's "Frames, shadows and depth", items 3 and 6; the walk in
`apps/viking/tools/review/o74/walk.md`, every item done or not with its measures in `o74/after.md`). Since order 71 the viking game plays
the snappy body; nobody had looked at the whole game as it now plays. No number of either body, no box, no level, no rule of play and
no word in the game changed. What to know:
- **The walk**: every level of both lines, the encore, the map and the mound's entrance with the snappy body on its own routes
  (`?debug&auto`, `ROUTES=snappy`), at 390 x 844 and 844 x 390: a census of every step of every route with each body on its own route
  (his frame, every sound, his pixels against the tiles, his shadow's ground, dust, the camera at the phone's sizes with the pad, the
  signs' words, what answers him), strips one step a frame at every moment of the list (boarding and leaving each carrier, the launchers,
  drums and bounces beside his own jump, stomps, hits, dashes, doors, benches, flags, the rune, ice, belts, the inrun, the sledge, wind,
  water), the whole walk as a phone opens it, `tools/hear.ts` on the snappy routes, and the frame test's camera checks at its 46 screens.
- **Mended** (drawing and a sound's count; nothing a run file reads): his shadow on the ground at a ledge's or a carrier's edge with his
  middle past it lies on what he stands on, cut at the edge (`shadowOn` in `alive/shadows.ts`; it fell on the ground below); what of a
  pose reaches out of his box into solid ground is not drawn (`outOfWalls` in `alive/him.ts`, from `render/feel.ts`'s `him`; order
  73's streaming cape dropping by a wall); the sledge's lean changes only after the slope has asked for another three steps (`his.lean`
  in `render/feel.ts`); with the gold feather the pompom alone is gold (`dressed` in `alive/him.ts`; the kit's `dressed`, which only this
  page uses, recolours by colour); two of Bjørvika's hooks turning in step ding-dong once (`clunk`, `dingDong` in feel's `step`); a jump
  pressed as the helmet comes down on arriving from the front page is kept for his first step, as at a door (`main.ts`'s `stepOnce`).
- **Named, not mended** (then; order 135 has mended it): a sign speaks only while he stands within 28 px of it, so at a full run its words show 35 steps with the classic
  body and 28 with the snappy one (under half a second; levels do not change, for Lars); the camera's first eased frame as Holmenkollen's
  floor drops under the jump, upright, 26 CSS px with either body (for Lars); the shield on his back drawn into a wall he drops beside
  (the shield's own drawing, line 2); the scripted players' taps at a mark turn the snappy body's facing step by step (theirs, not a
  person's).
- **Unplayed**: none of it seen at speed or on a phone.

## Order 75: what the walk left

Order 75 (`orders/75-what-the-walk-left.md`; ADR 0059 amended; DESIGN's "Faces when they talk", "Frames, shadows and depth" item 6 and
"In the hand" item 6; the signs a level in `apps/viking/tools/review/o75/signs.md`, every item done or not with its measures in
`o75/after.md`). What order 74's walk named and could not mend within its rule, each small, for both bodies, each one line to undo. No
number of either body, no box, no level, no rule of play and no word changed. What to know:
- **A sign's words stay up** (until order 135, which gave them a place on the screen: `render/read.ts`) once it has begun to speak, though he runs on: 90 steps at least, 3.6 a character beyond 20, 240 at most
  (`STAY`, `stayOf`, `lingering` and `standsClear` in `render/say.ts`; feel's `linger`; one line in `main.ts`'s `render`, after the
  hint). They stay on the sign and go at once when their time is up; anything else that speaks takes the words at once (the next sign, a
  boss, the shield given, a talk panel, a door, a card), and they go where the bar, the pad or the screen's foot would cover them (the
  page never moves them for it). He is drawn in front of them if he jumps up into them. At a full run a sign's words were up under half a
  second; along the snappy routes now 52 of 58 signs' words stay 1.5 s or more upright (the other six: a boss, the next sign or the card
  took them, or the sign never spoke).
- **The camera eases up or down no more than 24 CSS px a frame** (`MOST` in `game/frame.ts`, the pad's camera; `MOST=Infinity` undoes
  it): upright at Holmenkollen the level's floor (its `floor`, which only the camera reads) drops for the one-tile gap at x 1296 and
  rises past the gully the cannon throws him over, and the ease's first frame went 26 CSS px at 390 x 844 (30 at 430 x 932). Nowhere
  else at 390 x 844 or 844 x 390 does the camera differ by a pixel; at the frame test's 46 screens also Akershus on its side with a notch
  on the right (one frame of 24.9 with the snappy body). The camera still dips and comes back at that gap (the floor's own dip, a
  level's, for Lars). `game/frame.test.ts` walks the snappy body too, on its own routes (the camera's checks), and holds both bodies to
  24.
- **A landing is the squash or the dip**, picked on its own step by his speed across (`across` in `motionFrame`, set in feel's `react`):
  a standing landing showed a step of the squash and then the dip when he walked on (105 / 123 landings along the classic / snappy
  routes); now the squash and then his run.
- **The shield he carries is cut at a wall** as his cape is (`drawShieldOn` with the map, `inGround` and `shieldPixels` in
  `game/shield.ts`): on his back dropping beside a wall it reached four pixels in (Vigelandsparken 17 / 18 steps, Bygdøy 28 snappy);
  the ground under his feet is not cut, so the raised shield's foot rests in it as before. Where nothing reaches in it is drawn as before.
- **Unplayed**: none of it seen at speed or on a phone.

## Order 76: them in motion

Order 76 (`orders/76-them-in-motion.md`; DESIGN's "Frames, shadows and depth", item 11, and "The glamour"; the strips and marks in
`apps/viking/tools/review/o76/`: `before.md`, `after.md`). Order 73 gave him his poses for the snappy body's pace; nobody had looked at
how the enemies and the bosses move beside a man a quarter faster. Drawing only: no box, speed, timing, step of a wind-up or a tell,
placement, heart, rule, word or sound changed, and neither body's numbers. What to know:
- **Looked at step by step** (`o76/before.md`): every enemy look in the first level it is met in (and the four drawn as another), its
  cycle, idle, turn, tell, natural self, a stomp and its hit on him, played by the real rules with the snappy body, and the four bosses'
  fights along their routes; marked 1 to 3 for motion (moves as itself; facing and tell in the snappy body's time; goes out as itself).
  The cycles, idles and tells hold; what every small enemy shared did not.
- **A stomp the kind's own** (`alive/death.ts`: `struckOf`, `squashed`, `drawStruck`): on the hit's two steps its glammed shape is
  squashed under his feet in the calm outline (a pixel lower on the step he lands, then three fifths of its height), a bird losing five feathers, a machine
  dented with two bits jumping off; it was a pale ghost with no outline, a third of its pixels, the same for every kind. With reduced
  motion its glammed self is held in the calm outline (it had none). The death's steps are as they were (`DEATH`, `BREAK`).
- **A turn** (`alive/parts.ts`: `TURN`, `noteTurns`, `turnAge`; noted by feel's `step`): on the step an enemy's facing changes and the
  next, it is drawn narrowed to three fifths about its middle, its old facing then its new. Face-on looks and the umbrella as before
  (`FACE_ON`); not with reduced motion. A look drawn from a copy of its enemy hands the copy the turn (`turnsAs`: the hot-dog cart, the
  swan).
- **What struck him** (`render/dusk.ts`: `struck`, `shotsOf`; feel's `react` notes it, `main.ts` draws shots through feel's `shots`): a
  thrown thing the rules take away on the step it hits him is drawn where it struck him that step and the two after, so the frame of
  the hit, held four steps, shows what hit him.
- **Left**: the bosses' own turns (the troll and the plough mirror in a step as they back off; their drawings are their own and every
  tell of theirs is timed); the mound's raven (the maze is not touched). For Lars: `o76/after.md`.
- **Unplayed**: none of it seen at speed or on a phone.

## Order 77: the bosses in motion

Order 77 (`orders/77-the-bosses-in-motion.md`; DESIGN's "Frames, shadows and depth", item 11; the strips and marks in
`apps/viking/tools/review/o77/after.md`). Order 76 left the bosses as they were. Drawing only, in the levels' own files (Nordmarka,
Gamle Oslo, Gamlebyen, Akerselva) and a few lines of feel's file, `alive/parts.ts` and `alive/death.ts`: no box, speed, timing, step of
a tell or phase, placement, heart, rule, word or sound changed, and neither body's numbers. What to know:
- **The troll's and the plough's turns** (`TROLL_TURN` in `levels/nordmarka.ts`, `PLOUGH_TURN` in `levels/nabolaget.ts`; a boss's facing
  noted by feel's `step` with the enemies', `noteTurns(enemies, t, boss)` and `turnedAgo` in `alive/parts.ts`): on the step its facing
  changes and the next it is drawn coming round with its weight, each part a share of its width on the new facing's side (the troll's
  head and shoulders lead, its body follows; the plough's front and blade lead, its cab follows, the snow on its blade thrown off where
  the blade was). Every other step draws as before, pixel for pixel (a hash of each step's pixels along the snappy routes); not with
  reduced motion, nor the plough parked or beaten. Each undone by its table set to `[]`.
- **Every boss hit and beaten, with him** (`o77/after.md`, item 2): looked at a step at a time. Mended by draw order and drawing, the
  serpent's: its tail along the quay drawn over its neck (`TAIL_OVER_NECK`; it struck him unseen behind its neck), and beaten it sinks
  (`SINKING`: its words said so and it was gone in a step). Written for Lars, not changed (boxes): the plough's box is the cab's height
  over its whole length, so a stomp on its front half lands 17 px over the bonnet; its blade is drawn up to 19 px past its box, so a
  charge runs into him for several steps before it hurts him.
- **The salmon's stomp** staged as it is played (a jump from the log that drifts over it at Bjølsen): its natural self drawn nose down
  (`levels/akerselva.ts`), its dive not drawn under its water's top (`under` in `alive/death.ts`, the water's top noted by feel's `react`
  at the stomp, a jumper's only). The page's own `keys` and `on=manual` take the moment in place.
- **Scratch tools** that draw a fight step by step keep only the steps they show (a ring and marked windows), stop at a cap and take one
  boss a process: the first version of order 77's ran the Pi out of memory twice (`handbook/lessons.md`).
- **Unplayed**: none of it seen at speed or on a phone.

## Order 78: heard and felt

Order 78 (`orders/78-heard-and-felt.md`; ADR 0061; the first round chosen by the aspect map, ADR 0060: round A of the roadmap; before and
after in `apps/viking/tools/review/o78/`). It changes how the game sounds and answers the hand, not how it is drawn. What to know:
- **The sound on a phone** (`packages/pixelkit/src/sfx.ts`): the synth starts on `pointerup`, `touchend`, `click` and `keydown` as well as
  `pointerdown` (`UNLOCK_EVENTS`), resuming a suspended (or an iPhone's "interrupted") context with a sample of silence in each; where sound is on it sets
  `navigator.audioSession.type = "playback"`, so an iPhone's silent switch does not mute it (the front page only once the visitor turns
  sound on). Every page's master goes through `LIMIT` (a DynamicsCompressorNode), the master given back the gain the compressor adds
  (`makeupOf`), so the front page and the maze are heard at 0.14 as before and never reach it. A paused game holds the context (`hold`).
- **The viking page's own** (`SFX_OPTS` in `render/feel.ts`): its level 24 dB over the kit's, a click from 3.2 kHz on the low sounds
  (`bright`; the page's `CLICK` parts), and the repeated sounds varied (`vary`; the page's `VARIED`). Measured by `tools/hear.ts`, which
  now models the limiter by Chromium's kernel (`hear/audio.ts`, `Comp`, `compress`) and measures BS.1770 loudness (`--minute`); the
  worst cases must stay under -1 dBFS after it (`hear.test.ts`). The minute's loudness and why it is not -16: `o78/sounds.md`.
- **The hold is the page's loop's** (`HOLDS` in `feel.ts`, `stopped` and `holding` in `main.ts`'s loop): a stomp 3 steps, a hit 4, the
  loop giving the game no step; the picture is the held step's, whole (alpha 1, the camera still) until the game steps again; off while
  the encore's band plays. The picture-only hold of order 19 (`held`, `drew`, `emptied`) is gone. The rules, bots, routes and run files
  are untouched by it.
- **The camera's held height** (`steady`, `WINDOW` in `packages/pixelkit/src/camera.ts`; `camera()` in `main.ts` and `look()` in
  `game/framewalk.ts`): in the air the camera keeps the take-off height within a window a third of the view tall. A stepped page snaps
  the camera, so no stepped picture changes; it shows only in a running page (and `?debug&live`).
- **Presses kept** (`KEEP`, `DASH_CANCEL`, `standing` in `game/play.ts`; `rules.test.ts`): a dash kept as long as the body keeps a jump,
  a jump in a dash made as it ends (or ending it in its last three steps). The run files: `o78/levels.md`.
- **The loop's guard** (`GUARD` in the kit's `scene.ts`, `createLoop`'s third argument) and the viking page's `broken` card; **the pause**
  (`pause`, `resume`, `halt` in `main.ts`; Escape, P, the page hidden or blurred; levels only); **the frame time** (`frameTimes` in
  `debug.ts`, a running page under `?debug`). `?debug&steps=N&paused` and `&broken` put the cards up for a picture.
- **Not done**: a pause button in the touch bar (no room: ADR 0061). **Unplayed and unheard**: everything here wants a person with a
  phone and sound on (`o78/after.md`, "For Lars").

## Order 79: a theme, and the sound of places

Order 79 (`orders/79-a-theme-and-the-sound-of-places.md`; ADR 0062; round B's first half by the aspect map, ADR 0060; before and after
in `apps/viking/tools/review/o79/`). It changes how the game sounds, nothing else. What to know:
- **The plan is ADR 0062**: where music plays and where silence is meant, scene by scene (the map the theme, every level line 1's piece
  until order 80 gives line 2 its own, the bosses' layer and the ending order 80's, the encore its glam tune, the maze silent), how
  the music sits under a card, the order of loudness (effects, music, bed) and the motif the tests hold.
- **The kit's music bus** (`packages/pixelkit/src/sfx.ts`: `Bus`, `Layer`, `Part`, `FADE`; opt-in by `music` in `SfxOptions`, the viking
  page's `SFX_OPTS` only; the front page and the maze have none): layers of their own gain that only move by linear ramps (0.3 s),
  ended by a fade that stops what still sounds; held tones (`"h"`) and noise swells (`"s"`) besides the voices' `"t"` and `"n"`; a
  looped noise floor (`floor`). Muted, nothing is scheduled. The pause brings the bus down over `FADE` before it holds the context.
- **The score** (`apps/viking/src/game/score/`, a chunk of its own fetched as the page starts): `notes.ts` (bars as strings of note
  names, `-` held, `.` rest, `~` a mordent; `notesOf` makes a loop of notes), `voices.ts` (the timbres and their registers),
  `theme.ts` (the theme, its motif and the map's arrangement), `line1.ts` (line 1's piece), `beds.ts` (eight beds; a level names its
  own in `bed`, `levels/types.ts`), `heard.ts` (the player: asked once a frame from `render` in `main.ts`, on the audio clock, half a
  second ahead; what a card, a lost life, the maze and a hidden page do to it). The encore's tune is given the score's sound, through
  a layer of the bus. `score.test.ts` holds the notes (mode, loops, seams, registers, the motif against the ADR) and the player.
- **`?listen`** (`src/listen.ts`, its own chunk, fetched only then): a plain list to play and stop each piece, bed and both together,
  through the real bus; the game's own score is silent while it plays. For Lars: `docs/games/handbook/for-lars.md`, "The music".
- **Measured, not heard** (`tools/hear.ts --score`, `--minute` with the score, `--check` with the music and the bed under every worst
  window; `tools/hear/score.ts` drives the page's player on a stepped clock): `o79/sounds.md`. Nobody has heard a note: the Pi plays
  nothing. Undo all of it in one line: `music: false` in `SFX_OPTS`.

## Order 80: the score, completed

Order 80 (`orders/80-the-score-completed.md`; ADR 0062, amended; round B's second half by the aspect map; before and after in
`apps/viking/tools/review/o80/`). It changes how the game sounds, nothing else. What to know:
- **Line 2's piece** (`game/score/line2.ts`): D Aeolian, 96 a minute, 32 bars, 80 s; the motif as a slow call on a horn's voice and its
  echo an octave up, over a drone on D2 and A2 and a frame drum (`deep`, `edge` in `voices.ts`). One piece, three moods by which voices
  play (`MOODS`, `MOOD_OF`): the day's (a harp), the sledge run's (a running figure, Korketrekkeren), the night's (drone, drum, call:
  Gamlebyen). `LINE2_LEVELS` is the score's own list of line 2 (a test holds it to `LINE_2`).
- **The bosses' layers** (`game/score/fights.ts`, one mechanism, each boss as data: drums and an ostinato on the piece's chords, the
  motif changed in the bars where the piece is the drone alone, a fall). A level names its boss's layer in `fight` (`levels/types.ts`:
  Nordmarka's troll, Gamle Oslo's plough, Gamlebyen's serpent). `heard.ts` reads awake and beaten from the play (the troll's phase, a
  boss's own rules): in on the piece's next bar, out with the fall on the first beat not yet scheduled, down at once if the boss goes
  back to sleep (a lost life). The bosses' growl, rev, rear and hiss duck the music.
- **The ending** (`game/score/ending.ts`): the theme's eight bars on the map's voices at 60, the last bar D major (a Picardy third, the
  only F# in the score). `main.ts` sets `state.ending` in `showCard` (1 with the tenth rune, 2 at Gamlebyen with all of line 2); the
  score plays it once ever per line (`viking.ended` in localStorage), across the card's way to the map, the map's theme waiting for it.
- **The duck** (the kit's `DUCK`, `DUCKS`, `LIGHT`; the page's `DUCKED` voices in `render/feel.ts`, opt-in by `duck` in `SfxOptions`): a
  gain between the bus and the master, -6 dB under the key sounds (-2 under a coin and the kit's stomp) in 10 ms, held while the sound
  lasts, back over 250 ms; by automation from a curve kept in JavaScript (Firefox has no cancel-and-hold); off in the encore
  (`bus.ducks`). The music at its written level (`MUSIC = 1`). A cap: at most 24 sources at once on a page with a bus
  (`VOICES_CAP`), the bus's notes giving way past 18 (a doubling before a note), the effects never; a bus note's source stops
  where its sound ends.
- **Places' sounds** (`game/score/places.ts`; each level's `places`, kinds and x in the world): sparse calls, louder as he comes near,
  panned to their side (a layer's note may take a `pan`), at most `CAP` (2) at once, on a layer that follows the bed.
- **Fixed from order 79**: noise parts over 0.5 s (on the bus's long noise, looped); line 1's bass has a harmonic at four times its note;
  nothing is scheduled while a layer is at zero; after the mound the piece goes on from where it was.
- **Measured, not heard** (`o80/sounds.md`): `hear.ts` models the duck (`cancelScheduledValues`) and the panner (the louder side); runs
  recorded since order 80 carry a `track` (his x, lives, the boss awake and beaten) so `--minute` plays the score through the page's
  own `heard` (`heardInto`), and `at=fight` measures the minute around a fight. Undo all of it in one line: `music: false`.
- **Open**: a minute of play is about 3 LU under the handheld -18 as a phone plays it (stopped short: more pumps); in a boss fight the
  duck dips 16 to 22 times a minute, over the rule in `o80/sounds.md` (left, for Lars's ear: `bus.ducks = !s.def.music && !fight`
  takes it out of fights); the serpent's hiss stands only 0.4 LU over its layer at the lowest tenth.

## Order 81: depth

Order 81 (`orders/81-depth.md`; ADR 0063; round C's first half by the aspect map, V5; before and after in
`apps/viking/tools/review/o81/`). It changes how the game is drawn, nothing else. What to know:
- **Six depth canvases** (`openPage([0.12, 0.2, 0.4, 0.6, 1, 1.5])` in `main.ts`; the kit's canvases are the page's own, the front page
  keeps its four): the far, middle and near layers as before, the **mid-ground** at 0.6, the street at 1, the **near band** at 1.5. The
  speeds a level adds inside a layer (`spedX`, the planes, the fore) come on top.
- **The near band** (`alive/band.ts`; each level's `art.band`, Langkaia's `LANGKAIA_BAND` in feel's file): dark plain shapes along the
  foot of the view (rocks, kelp, bollards, railings, boughs, reeds, stones, barriers: `BandKind`), painted once and copied (`custom`), in
  the level's air drawn toward near-black (`bandTones`). Never over the lane: it sinks under his feet's line and six pixels
  (`BAND_CLEAR`), the lowest top anything can stand on, and the foot of anything he must read, and comes back a pixel a frame
  (`bandLayout`, `drawBand`); clipped out of the pad's buttons; with reduced motion at the ground's speed. Order 23's things in front
  (`alive/fore.ts`) stand as they were; the band is not one of them (ADR 0063 amends order 23's rule to name it). Held by the frame
  walk (`band` in `game/framewalk.ts`: nothing he must read under it at any screen) and `alive/fore.test.ts` (sparse, low, its speeds).
- **The mid-ground** (`alive/midground.ts`; each level's `art.midground`, Langkaia's `LANGKAIA_MID`): a row of the place's own buildings,
  trees, ships, towers or pillars (`MidKind`), standing on the street's line a few pixels behind it on a bank (the ground's top colour
  shaded toward grey, run down to the view's foot; none over a footless pit, `openAt`), hazed between the near layer and the street
  (`midHaze`), windows lit after dusk.
  Gamlebyen has a near layer (`near` in `levels/gamlebyen.ts`).
- **The tall sky** (`skyBand` in `alive/upright.ts`, upright only): three bands of cloudlets at 0.05, 0.04 and 0.03 of the camera's speed
  and a far ridge at 0.06 (`ridge`), pale with the air, dark at night. `ridge: 0` or `bands: 0` in a level's `weather` takes them out.
- **Vertical parallax** (`alive/rise.ts`, feel's `rise` and `skirt`, `farPass` in `main.ts`): `rise` is how far the view stands over where
  it would rest for him on the street's line here (the lowest top within 80 pixels, averaged over 80 more; where the map has nothing,
  a ramp's surface or the level's own ground, `grounds.everywhere()`, as it is: Korketrekkeren's run), eased toward 32 pixels
  (`soften`); each layer of factor f is drawn `(1 - f) * rise` higher, the band sinks half as much again; under each layer moved up its
  own foot is copied down
  (the skirt, `skirtSpans`: from 24 pixels over the street's line less the shift down to the mid-ground's bank, so nothing floating is
  doubled and the copy is small). Off with reduced motion. The band keeps under a level's carriers, ledges on a beat and own ground
  too (`groundTop`). Held by the frame walk: at each level's highest, lowest and furthest-from-rest camera, upright and on its side, no gap
  the share opens (`render/depthcheck.ts`, `gaps`). Run `DEPTH=1 bun test game/frame.test.ts -t "the pad does not hide the game [a-z]"`
  to print where each level's camera went.
- **The palette test** holds six depths in every level and takes the band and the mid-ground as fields (`render/fields.ts`).
- **Undo in one line each**: the band, `feel.band(...)` in `main.ts`'s render (or a level's `band:` line); the mid-ground, the
  `farPass(kit.depth(0.6), ...)` before it (or a level's `midground:` line); the vertical share, `const s = view.reduced ? 0 : ...` in
  `farPass` to `const s = 0`; the sky, `w.bands ?? 3` and the ridge's `w.ridge !== 0` in `skyBand`; Gamlebyen's near layer, its `near:`
  line; the two canvases, the factors in `openPage`.
- **Open**: whether it reads as deep at phone size and calm, not busy, needs a person (`o81/after.md`, the pictures to show first).

## Order 82: a colour script

Order 82 (`orders/82-a-colour-script.md`; ADR 0064; round C's second half by the aspect map, V1; before and after in
`apps/viking/tools/review/o82/`). It changes colour and light, nothing else. What to know:
- **The colour script** is `docs/games/COLOUR.md`: each level's hour and weather, its sky, its key colours and its mood; each line's shape;
  how each level differs from its neighbours; the colour strip before and after. Change it in the same change as any level's sky, and
  give a new level its row (the page's last section says how).
- **A sky for each place** (`LevelDef.looks`, the `SkyLook` type in `levels/types.ts`; drawn by `alive/heavens.ts`, feel's file): a
  level's own sky in an hour as data in its own file (`const LOOKS`): `top`, `low`, a `band`, its `sun`, its `clouds` (`puffs`,
  `streaks` or `deck`), `rain`. A variant of the hour: the tint, the dark line and the lights follow the hour as before. The page hands
  `beginLayers` the painter (`feelFile?.heaven(scene.def, sky.phase)`; the kit's `paint` option, which the front page does not use);
  `airOf` (`render/haze.ts`) takes the look's `low` as the horizon; the upright sky takes its colours through `toneOf` (pass `looks: LOOKS`
  in the level's `skyBand` weather). On a phone held upright its clouds are as many to the height of sky as on its side (`drawLook`:
  `n` grows with the room over the horizon past 120 rows). In an hour a level has no look for (the T key), the kit's sky. Ten levels have one (ADR 0064);
  Langkaia keeps the real sky.
- **The tests read each level's own sky**: `skyPainter(def, phase)` in `render/fields.ts` is what every walk draws the sky with
  (`levelPaint`, `lightcensus`, `warning.walk`, `uprightframe`, `palette.walk`'s `skyAreas(id)`); `palette.test.ts`'s `SKY_FIELDS` and
  `skyFields` are by level and phase, a look's sun and its glow left out as the kit's are (`bodiesOf`, `sunGlow`).
- **Him in the colour test** (`palette.test.ts`, "him, against every ground and sky"): by day his blue, after dusk his white as the page
  dims him, 10 or more off every field and sky colour of every level in every hour. A new sky that comes near him fails it.
- **The upright sky after dark** (`skyBand`, `dark`): stars in two sheets at their own speeds (`w.stars`, else 60 at night and 24 at
  twilight), nine thin lens clouds (`wisp`) lit by the moon or the twilight's last light (`MOONLIT`) and from under by `w.glow`, the
  ridge against a glow (none where the northern lights are: they are its glow, and nothing is drawn over them), lit windows on it (`w.windows`, `WINDOW`, kept off the coins' colours by the upright test). The ridge's foot fades
  into the air in steps (`fade` in `ridge`), and `w.ridgeDown` sets it lower (Holmenkollen, #247). Rain on a rainy look's tall sky.
- **The mid-ground** (`midClear`, `midPlaced` in `alive/midground.ts`; `wetAt` in `alive/rise.ts`): no piece but a ship over water, none
  over a pit, none behind a one-way ledge within a tile over the street's line, every column under it looked at; held by
  `alive/fore.test.ts` (#246). The band's snowbanks are plain snow and its boughs one mass of needles (#244).
- **The colour strip** (`tools/glance/colours.ts` and `strip.py`; the page's `?debug&layers`): the dominant colours of each layer as a
  player sees them at each level's start and middle, the strip in line order, and how far apart each level's sky and far colours stand
  from its neighbours'. Take it again when a sky changes.
- **Undo in one line each**: a level's look, its `looks: LOOKS,` line; every look, `feelFile?.heaven(...)` in `main.ts`'s
  `beginLayers` call; the after-dark sky (its stars, thin clouds and glow), `const dark = ...` in `skyBand` to `false`; the moon on the cloud bands, `const moon = MOONLIT[...]` in `cloudlet` to `undefined`; a ridge's windows, its level's `windows:`; the mid-ground's
  rule, `midClear(...)` in `midPlaced` back to the three `openAt`s; the band, `kind === "snowbank"` and the bough's mass in `band.ts`;
  the ridge's fade, `d < 9 ? body : fade[...]` to `body`.
- **Open**: whether each place's mood can be named, whether the arc reads as planned and whether anything pulls the eye from him, on a
  phone, need a person (`o82/after.md`, the pictures to show first).


## Order 83: the moments

Order 83 (`orders/83-the-moments.md`; ADR 0065; the aspect map's V6, P6, P4 and S4: G46, G25, G57, G101; before and after in
`apps/viking/tools/review/o83/`). Page-side only: the rules, the put-back place, the run files and the maze are as they were. What to know:
- **A moment is a hold with its own clock** (`alive/moments.ts`, held by feel's file as `moments`). The loop's `tick` in `main.ts` asks
  `feel?.wait(stopped, input)` each held step: a stop counts down as before, a moment counts its own age and ends early on any key or
  touch once its `least` steps are over (a key's repeats are not presses). `feel.stop()` returns the steps of a moment just begun
  (`moments.hold()`); while the encore's band plays the loop calls `feel?.unheld()` instead, which drops it. The camera in a hold is
  `feel?.held(...)` (none in a beat, easing in an entrance); a cut is `feel.framing` returning true (the camera snaps).
  **Moments are staged only where the loop holds** (`looped`, set by the first `hold()`): a stepped page (`?debug&steps`, strips, the
  tests that step the rules alone) sees none, so every picture tool and walk is as it was. To picture them use **`?debug&film`**
  (`debug.ts`): the page stepped by its own `tick` and drawn by its own `draw` a sixtieth of a second at a time, `film=N` frames after
  the event in `on=`; `press=f` presses the jump in frame f.
- **The lost life's beat** (`BEAT`, `STILL_BEAT`, `poseOf`, `darkness`): 30 steps; the blow held, thrown back (`THROW`, short of a
  wall by `clear`), the flat frame on the ground under where he was hit, dark from 16, the cut at 22. He is drawn by `drawBeat` in
  feel's file from `moments.pose()`; the troll and the boss from the step before (`feel.was`, kept in `moments.before`). His new frames
  are `DOWN` in `alive/him.ts` (`knocked`, `flat`, the helmet's four turns), in `SHEET`. The Game over card waits through
  `feel?.after(showOver)`; then he lies there under `OVER_DIM` until the scene is reset.
- **A boss met** (`ENTRANCE`): the level's `plate` (`LevelDef.plate`: name, line, glamour colour) on its boss's first wake in a visit
  (`met`, cleared by `moments.visit` from feel's `arrival`). The sound falls away through `hushed(secs)` in `game/score/heard.ts`
  (the music, bed and places to 0 with `FALL_AWAY`; the fight layer waits as it waits for any quiet). The sting is the old `headliner`
  voice, played by the moment at step 18 instead of at the wake. The boss's words are kept back while the plate shows (`settle`
  returns no lines while `moments.quiet()`). The plate is laid out by `plateBox` (pure; the words test of the plate is in
  `alive/moments.test.ts`) and drawn on the text canvas by `drawPlate`.
- **Arenas** (`LevelDef.arena`: `x0`, `x1`, `from`; `alive/arena.ts`): framed across while he is in one and the boss is awake
  (`frameArena`, from main.ts's `camera()` through `feel.framing`, and in `game/framewalk.ts`'s `look()` so the frame test checks
  the same camera). Nordmarka, Gamle Oslo (the plough), Gamlebyen (the serpent) and the encore have one. During an entrance's first
  36 steps (`moments.revealing()`, `ENTRANCE.reveal`; the zone all there at once, the camera's own ease alone) the camera shows the boss wholly, its far side `SHOWN` (24 px) in from the edge, where its body is not all in the framed view (`revealX`; on its side the troll's is, 8 px inside the edge, and nothing moves).
- **Loki has no plate**: his band's intro and his talk-panel line are his entrance, and nothing may be held against the band.
- **Tests**: `alive/moments.test.ts` (the beat's length and the rules step for step, a press kept and cutting short, a held direction,
  reduced motion, Game over after the beat, a stepped page stages nothing, a boss met once a visit, the plate on every phone, the arena
  framed and eased); `game/score/score.test.ts` ("a boss met": the quiet and the layer after it).
- **Measures**: `o83/bin/fight.ts` (in the scratch folder; its method in `o83/after.md`) counts the fight's steps with the boss wholly in view.
- **Undo in one line each**: the beat, `if (ev.lifeLost) {` in `moments.react` to `if (false) {`; every moment,
  `Math.max(stopFor, moments.hold())` in feel's `stop` to `stopFor`; a boss's plate, its level's `plate:` line; an arena, its level's
  `arena:` line; every arena, `frameArena(...)` in feel's `framing` removed; the quiet, `hushed(...)` in `moments.ts` (two calls).
- **Open**: whether a lost life feels like a beat or a delay, whether each boss feels like an event, and whether the framing ever loses
  him, need a person with a phone (`o83/after.md`).

## Order 84: him on an upright phone

Order 84 (`orders/84-him-on-an-upright-phone.md`; ADR 0066, amending 0019; the aspect map's V4 and P6: G23, G38, G24, G40, G39;
issues #264 to #265 and #268 to #272; before and after in `apps/viking/tools/review/o84/`). Page-side only: the rules, the run files
and the maze are as they were. What to know:
- **Pictures as a phone shows them** (#264). `tools/shots.ts --phone=iphone|android|pixel` (each with `-side`, or `WxH@ratio`) takes a
  picture at the phone's pixel ratio with a touch pointer; without it a picture is at a ratio of 1 and shows a third more of a level
  across than a phone. The phones the tools stand for are in `handbook/resources.md`. `apps/viking/tools/links.ts` is at 3.
- **The upright view is at least 216 art pixels wide** (`MIN_WIDTH` in `src/view.ts`, passed to the kit's `openPage`; it was 240).
  The three phones step from `k` 4 to 5: 235, 217 and 218 across, him 23 to 27 CSS px tall. `view.ts` is in the first script and
  imports nothing from `alive/` (it also holds `padSides`, the pad's width at each side in art px, for the arenas on its side).
- **The camera's lead** (`alive/lead.ts`, called from feel's `framing` before the kit's `follow`; the kit's camera is untouched, so
  the front page and the maze are as they were): the look ahead turns over 18 steps (`TURN_STEPS`), and grows with his speed,
  smoothed over a quarter of a second (`SPEED_MS`): his speed times the kit's lag and 12 steps more (`AHEAD_STEPS`). While he rides
  a carrier (`p.riding`: the sledge) the speed part is nought, as the carrier leads the camera itself. Then `threats`: anything that can reach him (`dangerOf`: a thrower that
  would throw at him from where he is; a mover within a second of him at its speed and his full run if he faces it, calm ones too) is
  kept wholly in view with him, asked for three tiles early (`EARLY`) and eased in over four more (`RAMP`), never with his middle
  nearer the view's side than 8 px (`ROOM`). Not while an arena is framed (0065). The frame test's walk does the same
  (`game/framewalk.ts`, `look`).
- **The edge arrows** (order 23): `arrowFor` in `alive/lead.ts`. A thrower off the view at a height in it has its arrow while it
  could throw at him within a second (its reach and a second of his run toward it, his speed as the lead smooths it). A flyer's rule is
  as it was.
- **Arenas on a narrow view** (`NARROW` in `alive/arena.ts`): under 240 across the room round him and the boss at the view's sides is
  6 and 2 px. On its side `framedX` takes the pad's sides (`padSides`) and gives him and the boss room off the pad where the view has
  it spare (#265).
- **His rim by day upright** (`DAY_RIM`, `HIM_RIM` in `render/feel.ts`): the warm pale rim he has after dusk, drawn by day on an
  upright view only. `?debug&rim=none|dark|warm` picks it (none was before). `render/palette.test.ts` keeps it apart from every role.
- **The encore's glitter** (`levels/encore.ts`, `SPANGLES`): half as dense, and none within four tiles over the stage floor
  (`CLEAR`); the swags as before.
- **Tests**: `alive/lead.test.ts` (the turn, the lead at a run, the camera's change on a turn against the kit's, every kind of thing
  that can reach him met at a full run on three views, a thrower at every tenth of its beat, and that without `threats` a riveter
  throws from off screen); `game/frame.test.ts`, "what can reach him is seen a second first, upright on three phones (ADR 0008)":
  every level's route on the three phones, with one place named (`SHORT`: Akershus's brazier after the cannon, 58 steps); with
  `PLANT=blind` it must fail. The tests that framed an upright phone at 240 frame it at `MIN_WIDTH`; `render/upright.test.ts`'s hold
  on Østensjøvannet's plain rows over the lake moved from 15.5 to 17.5 % (the same rows a quarter larger).
- **Measures**: `promiseWalk` in `game/framewalk.ts` (each phone's least margin, faults, and the pad's and his place in the view);
  `o84/bin/promise.ts` and `fight.ts` in the scratch folder.
- **Undo in one line each**: the scale, `MIN_WIDTH = 240` in `src/view.ts`; the lead, the two lines `focus.x += leadOf(...)` and
  `focus.facing = 0` in feel's `framing`; the threats kept in view, `threats(...)` there; a thrower's longer arrow, `arrowFor`'s
  thrower line; the narrow arenas' room, `NARROW.below = 0`; his rim by day, `HIM_RIM.day = "none"`; the encore's band, `CLEAR = 0`.
- **Open**: whether he is found at a glance on a phone, whether the camera's lean toward what can reach him reads as care or
  fidgeting (his middle is within 16 art px of the view's side in 5 to 9 % of the steps along the routes, 0.1 % before), and whether
  the encore reads as glamour with half its glitter, need a person with a phone (`o84/after.md`).

## Order 85: the bar and the pause, in the game's own hand

Order 85 (`orders/85-the-bar-and-the-pause.md`; ADR 0067, amending 0015, 0043 and 0061; the aspect map's I1 and I2: G74 to G78;
issues #181 and #279 to #282; before and after in `apps/viking/tools/review/o85/`). Page-side only: the rules, the run files and the
maze are as they were; the front page's bar is the kit's and untouched. What to know:
- **Drawn in CSS and inline pixel SVG**, not on the canvas: the bar and the cards stay HTML (words a screen reader reads, the doors the
  game reads, nothing drawn per frame, headless Firefox shows them). The whole look is one section at the end of
  `apps/viking/src/styles.css`, headed "Order 85 (ADR 0067)", with its colours in `:root` (`--board` `#1d2030`, `--plate`, `--cream`,
  `--dim`); `index.html`'s `theme-color` is the board's. The maze's own cards in this page keep the cream (their stylesheet is the
  maze's, for both its pages).
- **The runes in the bar are pixels** (`barRunes` in `render/dusk.ts`, run when feel's file comes: 7 by 11 cells from `runeCells`;
  `RUNE_STROKES` moved into `game/runecells.ts`, both in feel's chunk). Without feel's file the slots are plain, lit or not (ADR 0053).
- **Sizes**: the hearts 21 x 21 CSS px (three an art pixel; 14 x 12 before), the helmet 21 x 18, the skilling 15, the bracteate 24; on a
  small phone on its side in a level (under 760 wide) two an art pixel. The clock's least width 4.3 em. The best time beside the clock
  from 1400 px only (1500 with sixteen runes). The counts' lit colours are for the board (`ticked` in `render/feel.ts`).
- **The pause** (`game/pause.ts`: `createHalt`, the page's stop, and `wirePause`, the bar's button): the button `#pause` stands where
  the restart did; on a phone it is at the run's end in a level and the sound (`#mute`) is not in the bar there (`body.touch.playing
  #mute`); on the map, in the mound and over a level's other cards the sound is and the pause is not. A press pauses; the same button
  (a play arrow, "Resume") or the card's Resume goes on after `RESUME_BEAT` (20 steps, drawn as a hold; none while the encore's band
  plays). The pause's card (`#finish.paused`): Resume (focused), Start again (`#finish-again`, the level again as R does), To the map,
  the sound (`#finish-sound`, which presses `#mute` and copies its name); upright a column. R starts again at once also while paused.
  While paused a phone's bar stays as in play (`inHand`'s `level`).
- **The map's bar on a phone is folded as in a level** (`body.touch.on-map:not(:has(.card.story))` hides the name and the links): 85 px
  upright, 39 on its side. Under the opening card it unfolds as order 61 laid it out (those rules now say `:has(.card.story)`). Over a
  level's card a phone's bar holds what the map's does with the links (no clock, hearts or skilling, upright as on its side): with the
  larger counts the sound had no room in the row at 360 px. `?debug&card` now draws a frame after it puts the card up, so a staged
  level's end shows the bar as a player sees it there (before, the bar in play).
- **Held**: `game/pause.test.ts` (a press on the pause button holds the steps, Resume lets them go after the beat; the page hidden
  pauses and coming back does not go on), `render/contrast.test.ts` (every word on its plate at 4.5 to 1 or more, read from both
  stylesheets; no word under 13 px in the bar or a card but the phone's site links, 11 px, named), and the bar's model
  (`render/barmodel.ts`: the pause at the run's end in a level, square targets, the counts' sizes from their rules, the pause's card,
  the map folded; a card's em is 14 px) through `game/frame.test.ts` and `levels/kart.test.ts`.
- **Undo** (ADR 0067 lists each): the look, the section at the end of `styles.css`; the beat, `RESUME_BEAT = 0`; the map folded, the
  rule under "The line map on a phone (order 85, G78)".
- **Open**: whether the bar looks like the game's own, whether the pause is where the thumb finds it, whether the beat is right, and
  whether a phone's visitor misses the site's links on the map, need a person with a phone (`o85/after.md`). Whether a notification
  banner or the pulled-down shade blurs the page on a phone is unknown here (ADR 0067, point 5).

## Order 86: depth that lives

Order 86 (`orders/86-depth-that-lives.md`; ADR 0068, amending 0063; the aspect map's V5.1-2 and V3; issues #245, #252 to #256; before
and after in `apps/viking/tools/review/o86/`). Page-side only: the rules, the run files and the maze are as they were; the kit and the
front page untouched. What to know:
- **The air** (`alive/air.ts`, feel's chunk): each level's `art.air` (Langkaia's `LANGKAIA_AIR` in `air.ts`) says what moves far
  (`far`: mist, smoke, a flock), in the mid-ground (`mid`: smoke from its chimneys and funnels, wheeling birds), just behind the lane
  (`back`) and in front of it (`near`), with its `seed` and `wind`. Drawn inside passes that already run: far and mid air in the
  mid-ground's pass (`feel.midground(def, play, phase)`), the back motes in the street's backdrop pass (`feel.invasion(def, v)`), the near
  motes on the band's canvas after the band (`feel.band`). Do not give the air a pass or a canvas of its own: each pass is a full-canvas
  copy on the Pi.
- **Kept off what he reads**: `keepOff` and `nearMotes` in `air.ts`; the frame walk's `airFaults` (`game/framewalk.ts`) checks the
  near motes every third step of every classic route and `frame.test.ts` wants none; `air.test.ts` plants the fault. A new kind of thing
  he must read goes into both `keepOff` and `airFaults`.
- **Colours**: `air.test.ts` holds every colour the air draws (tinted by each hour) off the roles, as the fields are held. The near motes
  are dimmed toward `DUSK` after dusk, never toward the air (the twilight's air is within 10 of the calm outline).
- **The mid-ground**: every other house (`v` even) and every cabin has a chimney (`chimneyOf`), and `smokeFrom` says where a piece
  smokes; pieces near water, a pit or a ledge's paint sink into the bank over `EASE` (24 px) instead of vanishing (`clearance`,
  `midPlaced`'s `sunk`).
- **The band upright** rests with its foot at `BAND_UP` (82 %) of the view on a near bank that darkens to the foot (`bandLayout`'s
  `bank`); on its side unchanged.
- **Far light**: `LevelDef.farLight` and `farAirOf` (`render/haze.ts`, first script); the page's far passes use it, and so do the far
  rule (`render/farrule.ts`) and the warning walk.
- **The tall sky**: `plane` in `alive/upright.ts`'s `Weather`; more streaks and bands in five levels.
- **Undo** (ADR 0068 lists each): the air, `air:` out of a level's `art` (or `airIn` returning nothing in `render/feel.ts`); the band
  upright, `BAND_UP = 1`; the far light, `farLight` out of a level; the sinking, `midPlaced` back to `midClear` alone (`o86/after.md`, part 6).
- **Open**: whether the air feels alive and never busy while scrolling, whether the near motes ever catch the eye in play, and whether
  the band's bank upright reads as near ground, need a person with a phone (`o86/after.md`).

## Order 87: the pad under the thumb

Order 87 (`orders/87-the-pad-under-the-thumb.md`; ADR 0069, amending 0043 and 0067; the aspect map's P1, G14 to G17; issues #284 and
#292 to #295; before and after in `apps/viking/tools/review/o87/`). The rules, the run files and the maze as they were; the kit changed
only in `input.ts` (a gamepad pulled out lets go); the front page's 28 pictures byte-identical. What to know:
- **The thumb's rules** are `createThumbs` in `render/pad.ts`, with its numbers exported: `CATCH` 24 (a landing that near the move pad,
  on no other control, takes it; the catch is an element, `.move .catch`, under the other controls), `DEAD` 10 (half the move pad's
  standing middle), `SLACK` 128 (the move pad keeps its thumb until it is that far outside), `HOLD` 32 (a button keeps its thumb within
  it), `DEEP` 16 (a slide that deep into the other of Dash and Jump presses it; `PAIR` says which slide). A finger is `{ c, x, y, on }`;
  `presses` says what it holds where it is now. Add a control: give it its own rect in `padLayout`, a row in `ACTION`, and decide
  whether it slides (it should not if its action stops him).
- **Tests with synthetic pointers** (`pad.test.ts`): drift, dead zone, catch, two thumbs, every release path, slide both ways and the
  graze. The camera's room for the pad (`game/frame.ts`) and the frame walk use the same `padLayout` rects, unchanged by this order.
- **The look** (`dressMove`, `drawWord` in `createPad`; "The pad in the game's own hand" in `styles.css`): the pad pixel `--px` is
  `whole(2, dpr)`; boxes go through `onPixel`. The words stay the buttons' text (the page and the kit set it: `putWords`, `keysLine`,
  the frame's Go in or Sit); `frame()` draws a word again when its text changed or the page's `textContent` wiped its drawing. The
  letters are `LETTERS` (3 x 5 capitals, Å Æ Ø). Colours: the board's family only (`pad.test.ts`), and order 41's test in
  `palette.test.ts` holds a word off what lies next to it over every ground.
- **The debug aid** `&press=` (`debug.ts`): shows controls pressed for a picture (`left`, `right`, `both`, `rest`, `jump`, `dash`,
  `enter`, `shield`, `slot`, comma-separated).
- **Not done**: help's words following the last device used (G17's second half) and a mirrored pad (G15); ADR 0069 says what each
  needs.
- **Undo** (ADR 0069 lists each): `SLACK`, `CATCH`, `DEAD`, `HOLD` to 0, `PAIR = {}`; the look, the pad's section of `styles.css` and
  `index.html`'s arrows back to `286e770`'s.
- **Open**: whether the thumb stays on the move pad at speed, whether dash-then-jump flows, whether the pad looks like the game's own,
  and whether anything pressed that he did not mean, need Lars's thumbs (`o87/after.md`, `handbook/for-lars.md`).

## Order 88: the craft of the pixels

Order 88 (`orders/88-the-craft-of-the-pixels.md`; ADR 0070, amending 0049's hue band; the aspect map's V2 and V1, G35 to G37; issues
#299 to #301; before and after in `apps/viking/tools/review/o88/`). The rules, the run files and the maze as they were; the kit changed
only by an opt-in hook in `sky.ts` (`CLOUD.draw`, never set by the front page); the front page's 28 pictures byte-identical. What to
know:
- **Ramps that turn** are worked out once per material by `toned` (`alive/ground.ts`) with `alive/ramp.ts`: each step toward the light
  warmer (CIELAB hue 80), into shade cooler (285; a grey toward 200), about 16 degrees a step, then each tone kept back toward its given
  colour until no role's colour is nearer than the order-26 ratchet allows (`kept`, `ROLE_GUARD`). A material that cannot turn does not
  (marble, brick). Snow, ice, steel and the girder are as given. A new material gets this for nothing; `even: true` opts out.
- **Ramps of a level's own swatches** (the park's limes, the mills' brick) are worked out in that level's file, never in `alive/`:
  feel's file importing a level's swatches made the chunks import each other and no level loaded (`alive/craft.test.ts` holds it).
- **Crowns** are `crown(w, h, seed)` (`alive/crown.ts`): a tone a pixel (-1 none, 0 deepest shade to 4 shining leaf); draw it once in a
  five-tone ramp from `alive/craft.ts` and copy it (`stamp`). **Earth** knows its depth under its top (0 to 3, `shared` in
  `alive/ground.ts`); its stone is part of a piece's key, so a wide wall's stones never stand in rows. **The lane's water top** is
  `waterTop` (`alive/water.ts`, through `LAP.top` in `render/tiles.ts`; without feel's file the plain water as before).
- **Quiet behind the play**: `tools/glance/behind.ts` measures every backdrop right behind the lane under the level's own hour against
  the figures; a backdrop's saturation (90th percentile) should stay 0.1 or more below the figures' median. Quieten with `quiet(hex, k)`
  (chroma down, light and hue kept). In a file of the first script write the colour out and add it to `alive/craft.test.ts`.
- **Less than a pixel**: one rule, now written (`apps/viking/docs/DESIGN.md`, "How things move by less than a pixel"): a canvas glides
  by device pixels, what is on a canvas stands on whole art pixels, him included.
- **Undo** (ADR 0070 lists each): `toned` returns its grain; the painters back to `96ec02b`'s; `LAP.top` and `CLOUD.draw` unset; each
  `quiet(...)` back to its colour.
- **Open**: whether the materials read as stone, earth, leaves, wood and water on a phone in a hand, whether he still comes first, and
  whether anything steps or shimmers, need Lars's eyes (`o88/after.md`, `handbook/for-lars.md`).

## Order 89: the arc in the hand

Order 89 (`orders/89-the-arc-in-the-hand.md`; ADR 0071, amending 0003 and 0059; the aspect map's P3, G05 to G07; issues #305 to #307;
before and after in `apps/viking/tools/review/o89/`). Four rules in the snappy body alone; the classic body, the front page and the maze
as they were, to the bit. What to know:
- **The rules are fields of `Feel`** (`packages/pixelkit/src/config.ts`) that `CLASSIC` leaves off and `SNAPPY` sets (`snappy.ts`):
  `corner` 4 px (a rising head, or a dash, that clips a corner goes round it), `ledge` 3 px (falling past a ledge a pixel or two short,
  onto it), `apex` (half gravity while the jump is held and his speed is under 1.083 px a step: Celeste's window in the snappy body's
  gravity), `clock` 1.25 (what the world throws him into flies on his own clock, the same arc in space). Read in `physics.ts`: `moveY`,
  `stepBody`, `dashStep`, `launch`, `bounce`; the two lifts' code (`round`, `slide`, `clear`) is the kit's `assist.ts`, which `SNAPPY`
  carries (`assist`) so that it goes with the feel file and not the first script (it put the first script 270 bytes over the order's
  59,100; `vite.config.ts` puts `assist.ts` with `snappy.ts`). A new body that leaves the four off gets none of them.
- **Never higher than he went, never into harm**: `Body.peak` (his feet's highest since he left the ground) bounds the corner and ledge
  lifts, so a ledge out of a jump's reach (three tiles up) stays out of it with the pole's dash too; `World.hazards` (the viking map carries
  the level's hazards, boxes in px; the reach search's world too) keeps the rules from moving him into a hazard. A new kind of thing that
  hurts and is not in `def.hazards` is not seen by the rules (enemies are not: the rules move him 4 px at most).
- **Flights on the world's clock**: where the world holds his speed in px a step (no grip, the inrun's lip, the sledge) `thrown` is
  `true` and the flight is the classic body's, as 0059 has it; everything else the world throws is `"own"`, on his clock, and his keys
  lean on a throw with speed across K² times as hard a step (`launch.steer`), so a flight leaned on lands where it did.
- **Switches**: `?debug&corner=0`, `&ledge=0`, `&apex=0`, `&clock=0` (all four: the snappy body before order 89, byte for byte);
  `OFF=...` (or `OFF=all`) for the review's tools (`tools/review/common.ts`).
- **The snappy run files moved**: their new md5 sums are in `o89/levels.md` (the reference now); `FEEL=snappy OFF=all` gives order 71's
  back, byte for byte. Three snappy routes changed (Vigelandsparken's plinth, Rådhuset's square, and Akershus, its own route now: the
  leap under the first crow and the cannon over the ditch), each with its reason in its file; `leap` in `game/bot.ts` takes a `hold`.
- **Speed**: every body is made with `peak` (`createBody`, `peak: undefined`), not given it at its first step: added later, it gave the
  engine more shapes of body and the reach search ran 45 % slower over all the levels in one process (the suite +26 to +30 s). A new
  field on `Body` that a step writes belongs in `createBody` too (`handbook/lessons.md`).
- **Undo**: delete the field from `SNAPPY` (one line each).
- **Open**: whether the top hangs enough or too much, whether anything feels like the game cheating for him, and whether a stomp's
  bounce now feels like his own jump, need Lars's hands (`handbook/for-lars.md`, "The arc in the hand").

## Order 90: light on the phone

Order 90 (`orders/90-light-on-the-phone.md`; ADR 0072, amending 0061; the aspect map's T1 and P2, G51 to G53; issues #206, #214, #248,
#199; before and after in `apps/viking/tools/review/o90/`). The game measures its own frames, rests when nothing moves, keeps the screen
awake in play and steps down a ladder of quality where a phone cannot keep up. What to know:
- **One file, `light`** (`render/light.ts` with `game/record.ts`, `game/ladder.ts`, `game/rest.ts`; its own chunk in `vite.config.ts`),
  fetched as the page starts and never waited for. `main.ts` gives it the page's hooks (`screen`, `place`, `moving`, `shown`, `held`,
  `finish`, `wake`) and calls `lit?.frame(gap, work, steps)` after each draw and `lit?.rest()` as the loop's `rest`. Until it comes the
  page runs as before: every frame, full quality.
- **The kit's loop** (`createLoop`) has two opt-in parts: the draw gets the frame's raw gap as a third argument (unclamped; the steps
  still catch up 100 ms at most), and a fourth argument `rest()` says how long the page may go without a frame; `loop.wake()` asks for
  one at once. The front page gives neither and runs as it did.
- **Never miss a change**: a resting page wakes on every event in `WAKES` (`render/light.ts`: keys, pointer, touch, wheel, click, focus,
  resize, a turn, visibility, page shown, hash, history, language, gamepads), on each lazily loaded file arriving (`woken()` in each
  loader in `main.ts`) and on each layout. A new way for the picture to change while the map or a card stands (a timer, a sound's end,
  a file) must call `woken()`; a new thing on the map that moves by itself must be added to `moving` in `main.ts`, or the map rests over it.
- **The ladder** reads only in a level being played, a second after the place opens. Its rung is `quality.rung` (`view.ts`): 3 and under,
  no air (`airIn` in `render/feel.ts`); 2 and under, the far layers' time stands and a far layer whose picture would be the same is kept
  (`layers` in `render/light.ts`, which `main.ts` asks each frame for the depths to keep; the kit's `beginLayers` then leaves those
  canvases as they are); 1 and under, the kit's `soft.on` false (no lamp pools,
  lamp glow or soft lights; `paint.ts`); 0, the mid-ground and the near band not drawn and their canvases hidden. `?quality=N` holds a
  rung (a stepped page too, from `readHarness`). A new costly decoration belongs on a rung; anything the role code needs never does.
- **The card**: "How it ran" is a fifth button on the pause's card (`#finish-ran`, hidden on every other card by `styles.css`); its
  panel `#ran` replaces the card's parts while `#finish.ran`. `frame.test.ts` holds both in both languages at every screen. The
  text's first line names the build's first script and the time in UTC.
- **The guard** (`broken` in `render/light.ts`; `fell` in `main.ts` holds what comes before that file and judges it when it comes):
  `window` listens for `error` and `unhandledrejection`; an `Error` the page threw shows the broken card. A browser's refusal
  (`DOMException`) and a file that did not come are not broken. Each `void import(...)` the page never waits on ends in `fell`
  (`pause.test.ts` holds it). `?debug&throw=event|promise|chunk` tries one on a running page.
- **Cheaper frames (#248), the same pixels**: a plane's strips are one copy each of a texture repeated across the view (`wide` in
  `alive/depth.ts`); a lamp pool's column colours are made once a width (`poolShades` in the kit's `paint.ts`); Holmenkollen's landing
  slope is drawn only where it is on the screen (it drew its 1,600 rectangles every frame) and its far water as one rectangle, drawn
  after the far hills (a hill's rounded foot reaches a row into the water, which covered it); Gamlebyen's
  last longship mixes its two colours once, not twice a column, and draws only its columns on the screen. `mix()` in a loop over columns
  is the commonest cost left (a hex parsed six times a call).
- **Pictures**: `?debug&steps=N&live=F&ran` puts the pause's card up after `F` live frames and presses "How it ran"; `?perf` the readout.
- **The first script** lost Vite's preloading (`modulePreload: false` in `vite.config.ts`: a lazily loaded file's imports are fetched
  when it arrives, a round trip later, not beside it) and the kit's walk to a click (`walkTo` and `follow`, now in `game/careful.ts`,
  fetched at the page's first idle moment; `main.ts` makes no goal until it has come). A new lazily loaded file that the first scene
  waits for should import nothing the page has not already asked for, or it waits a round trip more.
- **Undo**: the light file's `import` in `main.ts` (and the loop's fourth argument) for the record, the card, rest, wake lock and ladder;
  the two `window.addEventListener` lines for the guard; `modulePreload` in `vite.config.ts` for the preloading; `follow` and `walkTo`
  back to the kit's imports in `main.ts` for the walk.

## Order 91: the game's own letters

Order 91 (`orders/91-the-games-own-letters.md`; ADR 0073, amending 0067; the aspect map's V1 (V1.2) and I1 (I1.5, I1.7); before and
after in `apps/viking/tools/review/o91/`). Every word the game draws in its world is in one pixel typeface drawn for it, and so are the
bar's numbers, the cards' titles and buttons and the pad's words. What to know:
- **Two files, both in feel's chunk** (`vite.config.ts`): `render/letters.ts`, the face (115 glyphs as bits in a packed string, `KERN`,
  `width`, `paint`, `path`); `render/lettering.ts`, the hand (sizes per screen, plates, the kit's hook, the page's words, the stamps).
  Never import either from a module in the first script: that would pull feel's file into it. `pad.ts` (its own chunk) imports the face;
  `talk.ts` (the encore's chunk) and `alive/moments.ts` import the hand.
- **On when feel's file comes** (`typed` in `main.ts`): `install` sets the kit's `hand.own` (`packages/pixelkit/src/text.ts`), then the
  bar's numbers and the finish card (and whatever is put in it later: `letterCard` watches it) are set in the letters, then `html.typed`
  shows the bar's numbers. `?type=system` or a feel file that failed the first time: nothing is set, and the visit is in the system font.
  The pad reads `?type=system` itself (`FACE` in `pad.ts`).
- **Measures follow the letters.** Wherever the page measured a line (`plates` and `fit` in `render/feel.ts`, the kit's `wrapLines`,
  `boardWidth` and `platedRect`, the talk panel's `measured` and `screenNow`, the boss plate) it asks `lettered()` first. The walk's
  model (`game/framewalk.ts`) measures the letters too; `TYPE=system bun test src/game/frame.test.ts` measures the system font as before.
  A new place that measures words must do the same, or its plates will not be where they are drawn.
- **A new word with a new character** fails `render/letters.test.ts`. Draw the glyph: `bun tools/letters.ts --rows > face.txt`, add it
  (a line "<char> <top row>", then its rows), `bun tools/letters.ts --pack face.txt`, and paste the string into `DATA`. Look at it with
  `bun tools/letters.ts <dir>` (the specimen at one and four device pixels a glyph pixel, with both pangrams).
- **Sizes** are `cellOf` (the world's words), `titleCellOf`, `nameCellOf` and `pageCellOf` (the page's): whole device pixels a glyph
  pixel, never under the bar's numbers' capital. Boards are taller where the letters are larger than the art (`boardRowsOf`; the kit's
  `Board.h`, drawn by `signBoard` and `alive/ground.ts`'s textured boards; the map's rows of station boards take `h`).
- **Plates** are the bar's hand: `plate` and `frame` in `lettering.ts`. A bubble is 14 glyph pixels tall (`PLATE`); a taller one made
  Gamlebyen's wake land under a button on the small phone on its side.
- **Named**: three birds rest a few pixels under a sign board's edge on the small phone on its side at 2, where the letters are larger
  than the art (`NAMED_UNDER` in `alive/answers.test.ts`).
- **Undo**: the `m?.letter(SYSTEM_TYPE)` line in `typed` (`main.ts`) turns the world's and the page's words back; `FACE` false in `pad.ts`
  the pad's. The kit's hook and `Board.h` then do nothing.

## Order 92: nothing in the way

Order 92 (`orders/92-nothing-in-the-way.md`; ADR 0074, amending 0024; the aspect map's P2 (P2.1, P2.3; G02, G04, G03 in part); before
and after in `apps/viking/tools/review/o92/`). Nothing he presses is lost, and nothing the page does holds him longer than it must. What to
know:
- **The cancel table** is `apps/viking/docs/DESIGN.md`, "Nothing in the way": every state that holds him or a press, what cuts it short,
  what a press does, and how long. `game/locks.test.ts` reads every backticked `NAME` and number in it and holds them to the code: a new
  lock, or a changed length, goes in the table and in the test's `CODE` map, or the test fails. The page's own lengths are in
  `game/locks.ts` (`ARRIVE_STEPS`, `FLIGHT_STEPS`, `FLIGHT_BEAT`, `DOOR_WALK`, `DOOR_FADE_IN`, `PRESSES`).
- **The shield's stance** is the body's: `Feel.leave` and `Feel.swing` (the kit's `config.ts`, set in `snappy.ts`, two more of its
  `RULES`), read in `game/shield.ts`'s `step`, which play.ts now hands whether a dash could go this step. The classic body's stance is
  ADR 0024's with 0032's kept jump, untouched.
- **The page's four rules** (`arrive`, `flight`, `door`, `lead`) are on in `ON` (`game/locks.ts`); `debug.ts`'s `readHarness` turns one
  off for `?debug&<name>=0`, so the first script reads no address for them. A new page rule: add it to `ON`, and its name to
  `VIKING_OPTIONS` in `tools/links.ts`.
- **The door** takes the kit's `walkIn` at the page's own pace (`stepThrough(state, body, DOOR_WALK)`; the kit's `DoorPace`, whose
  default, the front page's and the maze's, is the 44 steps it always was, math for math, held by `doors.test.ts`). `tryEnter` asks for
  the next place's files at the press (`needed(id)`, or `mazeFiles()`); through a door to a scene, `openScene` sets `state.fade` and the
  place comes up out of the dark as after the mound, his keys his own.
- **The newest state drawn** is `game/newest.ts`, in feel's file (re-exported by `render/feel.ts`; `vite.config.ts` names it): `aimed`
  blends, the camera takes the blend, then `drawnAt` moves `shown` for the 6 steps after a step that took a press (`tookAt`, set in
  `play`). `still()` draws the newest step, unled, as before: a stepped picture never shows the lead. Until feel's file comes, the blend.
- **Press to draw** is light's file: it listens for keys and the pad's touches itself, `stepped(took)` at each step's end says whether
  the step took a press of his, and `drew(now)` in the page's draw clocks it to the animation frame's time (the kit's loop now hands its
  draw the frame's time, a fourth argument the front page does not take). On How it ran, under the places.
- **The first script** was 59,015 bytes, is 59,376, and the order's line is 59,400: anything more of this kind goes into feel's file
  (drawing and feel) or light's (measuring), as the lead and the clock did.
- **Undo**: each rule by its switch; in code, `leave` and `swing` out of `SNAPPY`, a rule false in `ON`, `cardTap`'s age test in
  `game/card.ts`.

## Order 93: the mix, heard through

Order 93 (`orders/93-the-mix-heard-through.md`; ADR 0075, amending 0062; the aspect map's A3 (A3.1-2, A3.3, A3.5; G73); before and
after in `apps/viking/tools/review/o93/`). The game louder on a phone without the music pumping, the effects over the music by their own
band, voices that never run out or leak, places heard by height and on the way, the mound and a beaten boss in time, and the music
apart from the effects. Nobody has heard it: every number is `tools/hear.ts`'s. What to know:
- **The mix is the page's options** (`SFX_OPTS` in `render/feel.ts`): `level` (the kit's 0.14 at 28 dB, 4 more than order 78's),
  `limit` (the limiter's threshold, -6.5: at the kit's -6 the encore's worst moment came through at -0.9 dBFS), `fxCut` (a high-pass
  at 150 Hz on the effects alone before the master, the music's bass untouched), `carve` (a peaking cut in the bus at a ducking
  sound's own pitch, never under the kit's `CARVE_FLOOR`, 250 Hz), `depth` (the duck's depth per sound by rank: `DUCK_DEPTH` in
  feel's file), `coin` (the kit's coin with an octave over it, the viking page's own). Each is the kit's, opt-in: the front page and
  the maze build their synth without them and play what they played (`hear.ts --front`: every kit sound's md5 the same). `?debug&mix=0`
  builds the synth as order 92 left it, for hearing the two side by side (`MIX92`).
- **The cap steals** (the kit's `admit` and `take` in `sfx.ts`): by `RANK` (bed 0, ornament 1, music 2, world 3, his own 4), then the
  quietest, then the oldest. A new sound of the kit's is his own unless in `WORLD`; a page voice his own unless in the page's `rank`
  (`WORLDLY` in feel's file). A bus layer is ranked when made (`bus.layer(level, rank)`): the score's pieces the music, beds and places
  `BED_RANK`. What it refused is counted by rank in `bus.cap`.
- **Nothing walks every source per note**: the live sources are a heap by their end; the exact count at a time is taken only when the
  heap's count is at the cap. Panners are pooled per layer; an ended layer's gain is disconnected when the next is made.
  `tools/hear.test.ts` holds both over twenty minutes of Akerselva (the tool's own pretended Web Audio counts the nodes).
- **Places**: a place has `y` in its level's definition (world pixels; tests hold every one inside its map), and `hearPlaces` takes his
  height into the distance. First call: `COME` and `SOON` in `places.ts`.
- **The mound**: `start(..., at)` plays `resumed` parts for what was sounding at `at` (held notes and swells; struck notes are not
  struck again). The bed's place is kept as the piece's (`bedLeft` beside `left` in `heard.ts`).
- **A beaten boss**: `beatFight` in `heard.ts`; the sting per boss is `sting` in `fights.ts`.
- **The three-way switch** is `choice` in `heard.ts` (the score's chunk): the card's button cycles all, effects only, off; off is the
  site's own mute; effects only is `viking.music` "0". Since order 145 what is chosen, and the two volumes, are heard for three seconds also
  under the pause card, and the bar's switch turned on brings the music back ([ADR 0127](../adr/0127-what-is-chosen-is-heard.md), #502). `?debug&sound=all|effects|none`. The first script only hands it the button.
- **The tool**: `hear.ts --margins` (every level's coin, the hiss where swans are and over the serpent's fight, the bosses' voices,
  the stomp; broadband, as a phone's speaker plays both, and in the sound's own band), `--minute` reports the phone model, the
  limiter's work and the music's swing, and plays a run's sounds and the score frame by frame as the page does (`playedWith`: played
  one after the other, the kit's cap could not see the music when an effect came); the runs record his height (`--runs` again for runs
  made before order 93: the places need it). `--table` must run in a git checkout (it names the commit).
  `tools/hear/audio.ts` renders filters of every kind the kit makes, a compressor anywhere in the graph (the bus compressor tried), and
  finds the bus past the carve. Experiments: `~/.cache/claude-scratch-larshansen/o93/bin/` (`exptree.sh`, `mix.py`, `mprobe.ts`).
- **Undo**: in one line each, in ADR 0075.

## Order 94: the hero in motion

Order 94 (`orders/94-the-hero-in-motion.md`; ADR 0076, amending 0059 and 0040; the aspect map's V6.1 and P5.2 to P5.3, G19; before and
after in `apps/viking/tools/review/o94/`). The snappy body runs on eight frames of its own with planted feet; he takes off, turns on
the spot and idles only after a moment; a blow shakes the picture and lets it settle. Nobody has seen it move: every number is a
census's and every picture a stepped one. What to know:
- **The frames** are data in `alive/him.ts`: `STRIDES` (the eight leg blocks), `LEAN_BOB`, the cape (`CAPE_LIFTED`, `CAPE_LOW`), the
  pompom and the near arm (`ARM`, `LEAN_ARM`) put together by `upper` and `stride`; `TAKEOFF` and `TURN`. `MOTION.lean` is the eight,
  `MOTION.lean4` order 73's four, `leanDip` and `leanDipDeep` the landing at a run on the same eight. A planted boot's middle is 7.5,
  5.5, 3.5, 1.5 in his box over frames 0 to 3 (the near) and 4 to 7 (the far): `alive/him.test.ts` holds it. Change a leg block and
  that test says whether the foot rule still holds.
- **The frame's count** is feel's (`his.leg` in `moving`, `legDrawn` in `pose`): from 0 the step he sets off, on by
  `round(ground covered / LEAN_STRIDE)` each step. `motionFrame` reads it as `Motion.leg`. Do not go back to a frame from the sum of
  what he walked: the braking step's 0.6 px then crosses a frame's edge and the foot jumps.
- **The poses' rules** are in `motionFrame`: the take-off when `jumped < 1` (his own jump's step, `his.jumpAt`), the stretch then has
  `LEAST_STEPS` after it; the turn when `turned < 1` (`his.turnAt`, set in `moving` when his facing turns from 0.2 px a step or less);
  the idle (breath and blink) only when `stood >= BREATH_AFTER` and no `threat` (feel's `threatNear` once he has stood that long).
  Breath and blink still go by the clock: `render/reduced.test.ts` (the felt part) fails if they come back within 24 steps.
- **The shake** is `SHAKES`, `shakeAt` and `jolt` in `render/feel.ts`; `nudge(steps)` gives `main.ts`'s camera its offset (the camera
  against the blow). The kind and its way are at each `jolt` call in `react`. The page's steps stand while the game is held, so the
  shake holds its first offset through a hold, as the old offset did.
- **The switch** is `MOTION94` in `alive/him.ts` (`?debug&motion=0`, read in feel's file as the mix's is). The tests turn it off by
  setting `MOTION94.on`; anything new of this kind goes behind it.
- **The figures sheet** has rows for the eight, the four, the turn and take-off, and the landing at a run (`HIM_ROWS`, words in both
  languages in `STATE_WORDS`).
- **The tools**: `~/.cache/claude-scratch-larshansen/o94/bin/` (`feet.ts` the foot census, `footpic.py` its picture, `strips.ts` with
  the ramp, the pad's walk, the turn on the spot and the idle, and a phone-size copy of each, `sheet.ts` frames by name at a scale and
  at phone size, `grid.ts` a frame as letters).
- **Undo**: `MOTION94.on = false`, or revert the order 94 commits; nothing of play changes either way.

## Order 95: every fight in view

Order 95 (`orders/95-every-fight-in-view.md`; ADR 0077, amending 0065 and 0066; the aspect map's V4.1 and V4.4; issues #275, #265,
#149, #274, #161 to #163, #332 item 1; before and after in `apps/viking/tools/review/o95/`). The camera in a fight frames the boss with
its club or blade, keeps it clear of the pad on its side, keeps him in view where the camera will be, and eases where it jumped; the
lean leans only at what can reach him; Frognerseteren's dragon heads stand clear of the bar; four loose ends of the bosses and the belt
mended. Nobody has seen it move. What to know:
- **The camera's chain** is `camera()` in `main.ts` → feel's `framing` → `leadOf`, then `threats` (with his motion in the last step,
  `was.x` from feel's `before`), then `frameArena`, then `lookUp` into `focus.lookUp`; the kit's `follow` and the pad's `roomy` after.
  The walk mirrors it in `game/framewalk.ts`'s `look`; keep the two in step (the tools in `o95/bin/` copy it again).
- **The arena** is `alive/arena.ts`: `readBox` (the body with `Arena.ahead`, set in each level's `arena`), `framedX` (the middle, the
  pad's columns for the boss first, then for him, then his own room strictly, each moved by `lag`; his room grows to `EASY` where they
  cannot fit), `frameArena` (the zone: `v` his speed eased as the camera eases, `off`/`off0`/`since` the hold after a jump over
  `LEAP_MS`, the smoothstep blend). `bossBody` is still the boss's body alone; the shares in `o95/after.md` count it and the told box.
- **The lean** is `alive/lead.ts`: `dangerOf(e, p, moved)` counts `max(its speed toward him, his motion toward it)`; `threats` keeps
  `EASY` (16) of room while the winning threat's share is under one, `ROOM.him` (8) at one. A carrier's motion counts (Slottet's hot
  dog needs it); anything over `MOVED` (6 px) in a step is a put-back and his speed is used.
- **A height kept clear of the bar** is `LevelDef.above` (`{ x0, x1, y }`), read by `lookUp`; only Korketrekkeren has one. On the
  iPhone on its side the pad's room for the ground under him wins over it (72 to 83 % of a head clear, 100 % on the other phones).
- **The switch** is `FIGHT95` in `alive/lead.ts` (`?debug&fight=0`): the camera as before (order, room, trail, jump, blend, look up).
  The loose ends are not behind it. `tools/links.ts` reads `fight` as a name.
- **The loose ends**: the troll's club in `trollBody` (`levels/nordmarka.ts`) is drawn in stone tones from the last hit of the dawn on,
  and in the stone phase; the serpent's `end` hook (`game/serpent.ts`, `Boss.end` in `levels/types.ts`) places its gold burst at its
  head (feel's `react`); the spit is held three steps where it struck by `spat` in `levels/gamlebyen.ts` (noted on its step by `RULES.after`,
  drawn by `ballArt` for `STRUCK_STEPS` from `render/dusk.ts`); `his.stood` in feel's `moving` asks his own speed over the ground only.
- **`?debug&box`** outlines the boss's body over the picture (in `debug.ts`), for pictures of a fight.
- **What the camera cannot do**: upright the troll and the plough are in view about three quarters and a half of their fights (the
  geometric ceiling, `o95/before.md`); the plough on its side at most 90 to 93 %. Only a narrower arena would change that, and it
  changes the fights and their run files.
- **The tools**: `~/.cache/claude-scratch-larshansen/o95/bin/` (`fight95.ts` the shares, `promise95.ts` and `sideshare.py` the promise
  and him at the side, `edge95.ts` why he is at the side outside the fights, `heads95.ts` the dragon heads, `still95.ts` him standing
  with the switch on and off, `trace95.ts` a step-by-step trace, `moments95.ts`/`events95.ts`/`spit95.ts` the pictures' steps).
- **Undo**: `FIGHT95.on = false` (the camera), or revert the order 95 commits; nothing of play changes either way.

## Order 96: a sky never empty

Order 96 (`orders/96-a-sky-never-empty.md`; ADR 0078, amending 0068 and 0064; the aspect map's V5.1, V5.3 and V5.5; issues #256, #289,
#290; before and after in `apps/viking/tools/review/o96/`). Upright the tall sky is never only a gradient; the kit's snow keeps off what
he reads on the viking page; order 86's loose ends looked at. Nobody has seen it move. What to know:
- **The tall sky** is `skyBand` in `alive/upright.ts` (feel's file), called by each level's `art.sky` upright only. Order 96's pieces:
  `cirrus` (high thin cloud, fibres in a lens, by day, evening and twilight, never under a cover), `lowCloud` (`low:`, long flat cloud
  in front of the far ridge's foot, where the flat band was; after dark lit by the level's `glow` or the moon), `halo` (round the kit's
  moon, placed from `horizon:` or `curtains:` as the kit places its moon: `horizonY - camY - 96`), `gull` (`gulls:`, wheeling on an
  ellipse, still under reduced motion) and `bellies` (under `cover:`). The level's fields are in its `skyBand` call (`UPRIGHT_SKY` in
  some files, `SKY` in `alive/langkaiafar.ts`); `COLOUR.md`'s "What each tall sky holds" says what each has and why.
- **The switch** is `TALL96` in `alive/upright.ts` (`?debug&tall=0`): the tall sky as order 95 left it and the kit's snow as it fell.
  `tools/links.ts` reads `tall` as a name.
- **The counts.** `render/upright.test.ts` holds `PLAIN_SKY` (30 %): the test's count of plain rows over his head (under 1 % of a row
  with a neighbour difference over 24), by day, at its own hour and now at night (`flats` in `render/uprightframe.ts` measures the night
  over his head only). It prints the eye's count (order 81's rule: 97 % of a row within 10 of its median), `Flats.empty`, which is
  stricter and not held. A role colour within 10 of a new piece fails the same file's colour test (the cirrus body by day first came
  8.1 from the calm outline; it goes toward the low air now).
- **The kit's snow** is kept off by `snowOff` in `alive/air.ts` (what `keepOff` gives the near motes; thinned over 14 px by each flake's
  index), through `feel.snow` from the page's `drawOverlay` call in `main.ts`. The kit's `snowfall` and `drawSnow` are unchanged; the
  front page draws its snow as before. The frame walk's `airFaults(s, p, air, bare, snow)` counts flakes too, where a level snows
  (`snowy` in `walkLevel`: winter, winter day, Langkaia); `air.test.ts` plants the fault.
- **The mid-ground's pops** (`clearance` in `alive/midground.ts`): where the street line steps within `EASE` of a piece and `near`
  finds something `midClear` could refuse, the clearance is how far the piece's middle may move before it would be refused, each place
  asked at its own street (`refused`); elsewhere the old gap. `fore.test.ts` counts pops along every level (none; Akershus's 11 on the
  old code). It costs about a second more in that test; the page asks it only on a stepping street.
- **The tools**: `~/.cache/claude-scratch-larshansen/o96/bin/` (`plain.ts` and `plainall.sh`/`plaintab.py` the two counts by sky,
  `skypng.ts` the upright frame as the test composes it, in bun, `MARK=1` marking the plain rows, `TALL=0` as before; `snowcount.ts`
  the snow over what he reads along the routes; `bunch.ts` the seeded streams; `pops.ts` the mid-ground's pops).
- **Undo**: `TALL96.on = false` (the sky and the snow; the pops' mend is not behind it), or revert the order 96 commits; nothing of
  play changes either way.

## Order 97: under the thumbs

Order 97 (`orders/97-under-the-thumbs.md`; ADR 0079, amending 0069 and 0074; the aspect map's P1.1, P1.4, P1.5, P1.8; issues #297,
#318 item 2, #208, #202, #294, #295, #212; before and after in `apps/viking/tools/review/o97/`). Nobody has played it with a thumb. What
to know:
- **The pad's middle** is per finger (`Finger.mid` in `createThumbs`, `render/pad.ts`): set to the drawn middle where the finger lands,
  then clamped to within `TRAIL` (24) of the thumb each move. The way is the side of it, `DEAD` either side standing. A finger that let
  go (past `SLACK`) and comes back starts from the drawn middle. `TRAIL` reads `?debug&thumb=0` (Infinity: order 87's rule) and
  `&trail=<px>` once, at load; `createThumbs` takes a trail for the tests. `pad.test.ts` holds the slide to stand and to turn from
  four drifts on six phones, the old rule's numbers, and a trembling thumb never turning him both ways.
- **The pad's words** (`wordFit`): one line at 3, one line at 2, two lines at 3, two at 2, in that order. The kit's `.pad` rules are
  `.pad:not(.own)` (`chrome.css`); the viking page's pad is `class="pad own"` and its `.pad` rule says all it needs itself.
- **The snappy rules** `tap` (12) and `deck` (true) are `Feel` fields in the kit (`config.ts`, `snappy.ts`, in `RULES`, so `?debug&tap=0`
  and `&deck=0` take each off and `OFF=tap` in the review tools). `tap`: `tapped` in `game/shield.ts` (`ShieldState.tap` counts the keep
  down in the air, `least` the steps left on the ground); `play.ts` passes `kept`, a kept dash able to go, so the tap yields to it.
  `deck`: the kit's `assist.deck` (feel's file), called from `standing` in `play.ts` with the carriers (`extraGround`) where the body
  has `deck`; `DECK` is 2 px (a bobbing raft moves a whole pixel a step). `rules.test.ts`, "order 97", holds both; the cancel table has
  their rows (`locks.test.ts` reads `SNAPPY.tap` and `DECK`).
- **The help line's device**: `device` in `main.ts`, from `lit?.stepped(...)`, which now returns the kind of the press a step took
  (`render/light.ts`; the light file is fetched as the page starts, so before it comes nothing switches). `useDevice` sets the words
  and shows the line for five seconds; a gamepad's words are `game/gamepad.ts`, a chunk of its own (`vite.config.ts`). The touch screen
  (`touch`) still decides the pad, the bar and the other words a touch screen gets (the shield's given card, a door's hint, a sign's
  `touch` lines): those do not follow the device (since order 98 they do: `fingers()`).
- **The mirror** is `padLayout`'s fourth argument and the `#walk` button, which `createPad` (the pad's chunk) fills, stores
  (`viking.walk`) and turns; `main.ts` knows nothing of it. Styled as the body's control (`.feel.walk`, 52 px under it). The frame
  walk takes `MIRROR=1` (`game/framewalk.ts`) to walk every level with the pad mirrored; the suite walks it unmirrored. Since order 98
  the pause card has the switch too (`#finish-walk`), and on its side the map's stands beside the body's.
- **The side's bar under a card**: `pad.frame` keeps `playing` where `p.def.id !== "kart"`, the screen is wider than tall and under
  600 tall, and `#finish` is shown; two rules in `styles.css` (the side's media) hide the pause and show the sound there. `barLayout`
  takes `card: true`; `frame.test.ts` checks its rows, its height (the play's) and its targets on its side.
- **The first script** was 59,689 of the order's 59,700 (ADR 0035's 60 kB is vite's). 11 bytes: the next order that adds to `main.ts`
  or `play.ts` will have to move something out first.
- **The tools**: `~/.cache/claude-scratch-larshansen/o97/bin/` (`turn.ts` the slide to stand and to turn from each drift, `presses.ts`
  items 3 and 4 stepped, `fit.ts` the words' fits per phone, `path.ts` and `drawpath.py` a thumb's path drawn over the pad, `padpics.sh`
  the pad's pictures). `tools/links.ts` takes `tap`, `deck`, `thumb`, `trail` and `walk` as names, and says a whole run takes 20 to 30
  minutes.
- **Undo**: ADR 0079's list; each rule has its switch but the mirror (off unless chosen) and the side's bar.

## Order 98: room, and the raft

Order 98 (`orders/98-room-and-the-raft.md`; ADR 0080, amending 0035 and 0079; issues #341, #342, #154, #343; before and after in
`apps/viking/tools/review/o98/`). Nobody has played it. What to know:
- **The first script** is 58,341 bytes by GNU gzip (the order's ceiling 58,500; ADR 0011's build budget 60 kB stands): 159 bytes for
  the next order. Measure it with `gzip -c dist/assets/index-*.js | wc -c` after `bun run build`; read its modules with a stats build
  (`~/.cache/claude-scratch-larshansen/o98/bin/stats.config.ts`, which writes each module's own gzip and the importers' graph).
- **`plainImports` in `vite.config.ts`** gives Vite's preload helper as `(f) => f()`. Safe while every lazy file's list of what to
  fetch beside it is empty or the page's own stylesheet (one stylesheet, `index-*.css`). A lazy file with a stylesheet of its own would
  need the helper back: take the plugin out.
- **`mound.ts`** (its own chunk, `mound`) holds the maze's glue: `open` finds the mound's bar, wires its buttons, sets its words, makes
  the maze and swaps the help line; `hud` fills the bar each frame; `close` gives the page back. `main.ts` fetches it with the maze's
  files (`mazeFiles`) and keeps the way in and out (`enterMaze`, `leaveMaze`, `leaveMazeNow`), whose words `wayout.test.ts` reads.
- **Feel's file now has** the bosses' bubbles' top (`besideBoss` takes the play), `bossHeard` (a troll's and a boss's sounds and words,
  called from `react` where they were; `tools/hear.test.ts` reads its sound tables there) and `cannonDots`, and `game/hand.ts` is named
  in its rule. The rule: only levels after Langkaia have trolls, bosses and cannons, and every such level's chunk imports feel's.
- **The raft** is `settle` in `game/play.ts`, called at a dash's end for both bodies with the carriers (`extraGround`); `SETTLE` is 2 px,
  in the cancel table (`DESIGN.md`) and `locks.test.ts`. `rules.test.ts`, "order 98", dashes onto Langkaia's rafts at every phase.
  `~/.cache/claude-scratch-larshansen/o98/bin/raft.ts <checkout>` sweeps every moving thing on Langkaia, both bodies.
- **The pause card's switch** is `#finish-walk` in `index.html`, hidden but by the pad's file (`createPad` fills and turns it with
  `#walk`; one `mirrored`, one `viking.walk`); `#finish:not(.paused) #finish-walk` hides it on every other card. `frame.test.ts` holds
  the pause's cards under the play's bar (the bar a pause has), with the switch.
- **The kit's `createInput({ forgetPad })`** is opt-in; the front page calls `createInput()`. `input.test.ts` pretends a window whose
  listeners a test can call (`on.blur`).
- **`fingers()`** in `main.ts` is `device === "touch"`: the words naming a control read it; `touch` (the screen) still decides the pad,
  the bar and the pad's own words. `gamepad.test.ts` reads both in `main.ts`.
- **On its side the map's two controls** share a row: `body.touch .walk` stands left of `.feel` by `--feel-w`, which the pad's file sets
  from the body's control's width (an observer, and the map's frames when its words change). `kart.test.ts`, "order 98", walks the line
  with order 42's camera and holds both clear of the boards; down in Jernhaugen's dip at 667 x 375 the stations' boards reach them
  (printed). A stepped picture on a touch screen frames its camera before the pad is up (`still()`: the camera, then the frame that
  turns the pad on), so it shows the camera without the pad's room: read the lift from the model, or lay the page out again first
  (order 42's `__game.layout()`).
- **Undo**: ADR 0080's list.

## Order 99: the blow that lands

Order 99 (`orders/99-the-blow-that-lands.md`; ADR 0081, amending 0008; the aspect map's G45 and G58, issues #349 and #350; before and
after in `apps/viking/tools/review/o99/`). Nobody has played it. What to know:
- **The bosses' blows and ends are drawing only** (`src/alive/blow.ts` in feel's file; each boss in its own file: `levels/nordmarka.ts`,
  `levels/nabolaget.ts`, `levels/gamlebyen.ts`, `render/loki.ts`). Every frame is chosen by the steps since the rules' own phase began
  (`v.t - since`), so the rules, the boxes and the run files never see them. `BLOW` names a hit's stages (struck 4, recoil to 12, stagger
  to 40); `TROLL_STONE`, `PLOUGH_END`, `SINK99` and `PLAIN99` the ends' steps. To change a stage's length, change only those; a stage
  longer than the phase it is drawn in is never seen (the serpent's `reel` is 50 steps, the plough's `hit` 70, the troll's 80).
- **`BLOW99.on`** (in `alive/parts.ts`, not `blow.ts`: feel imports it and `blow.ts` imports feel's shake, which would make a cycle) is
  false with `?debug&blow=0`, and every boss is drawn as order 98 left it. Order 77's serpent test runs with it off; the new tests in
  `alive/motion.test.ts`, "the blow that lands (order 99)", hold three or more frames per hit, no white, the settle, reduced motion and
  six or more frames per end.
- **The troll's last hit is its turning to stone**: from the step of the third dawn its body is drawn frozen as it was struck, parts
  turning by `TROLL_STONE` (`part` tags in `trollBody`), and it stays in that pose in `stone`. The club is order 95's, in the near hand;
  the far arm covers its eyes (`shield`, from `trollBlow`). The flash ramp `DAWN_FLASH` is used only for ramps longer than two (the
  spruce on its head keeps its own).
- **To check that a boss's drawing changed only where it should**, draw every phase at several ages with the branch and with origin/main
  and compare (`~/.cache/claude-scratch-larshansen/o99/bin/samephase.ts`, `ROOT=` an archive; `ENDS=1` the blows and ends with the
  switch off). Order 99's first commit left the plough without its lights through its fight, unseen by the tests; this found it.
- **The plough's blade can go below the street** only by `raised` below zero: rows under the ground line are skipped, its face takes the
  tell's violet only while `raised > 0`.
- **His hurt area** (`src/game/hurt.ts`, in the first script): `HURT = { side: 1, top: 2 }` (8 x 12; the order's 2 and 3 were measured too kind at seven levels and bodies, `o99/after.md` §3) and `hurtOver(body, box)`. Every check that
  costs a heart asks it (`play.ts`'s enemies and shots, `trollHurts`, `ploughHurts`, the serpent's and Loki's `touches`, the kit's
  `hazardTouched` with its opt-in `side` and `top`); the stomp, the ground, pickups and the shield's answer to an enemy use his whole body.
  A boss's touch meets the shield when it reaches the hurt area. `LevelRules.whole` lets a level's own enemy hurt at the whole body
  (Vigelandsparken's statues: they turn to stone the step they meet his body, so inside it they would never hurt). `?debug&hurt=0` sets
  both to 0 (his whole body); `?debug&box` outlines his body (cyan), his hurt area (yellow) and the enemies' boxes (white).
- **The run files moved** with the hurt area, under both bodies: `runfiles.test.ts` holds the classic files' new sums (encore and Akershus; order
  98's in its comment; Korketrekkeren's did not move); the counts per level and body are in `o99/after.md`. The maze's runs and ghosts did not move (the maze has its own body).
- **The first script** is 58,445 bytes by GNU gzip (58,341 before; the order's ceiling 58,500): 55 bytes for the next order. The hurt area
  is the only thing order 99 put there.

## Order 100: the way through

Order 100 (`orders/100-the-way-through.md`; ADR 0082, amending 0079; the aspect map's G27 and G26, issues #354, #355 and #347; before
and after in `apps/viking/tools/review/o100/`). Nothing a player meets changed. What to know:
- **The waits are measured, and none was cut.** `tools/review/waits.ts` and `standing.ts` read the body from `common.ts`
  (`FEEL=snappy ROUTES=snappy` for the snappy body); `o100/before.md` has every wait over 3 s outside a boss's fight, both bodies, each
  sorted as a ride or a beat. Cuts were built for Stortinget (the local through the tunnel at 6 px a step), Ekeberg (the tram up the
  trestle at 4) and Slottet (the banners marching on once he is on) and each met the 3 s rule, but each moved the sloppy player's hearts
  a run past 15 % (Slottet +160 % classic), so each was put back (ADR 0082's table). Bygdøy was not tried.
- **Why a cut moves the difficulty:** a shorter ride brings him to every timed thing after it sooner, in another phase of its beat;
  the routes then need new waits, and the sloppy player's hurts follow the new phases. Walkers cannot be given a phase (`walk()` in
  `game/enemies.ts` steps them from the level's start). (Lars gave that leave on 29 December 2026: ADR 0131.) A later order that cuts a ride needs either a start phase for a walker's patrol
  (so what follows the ride can keep its phase relative to him) or Lars's leave to move the difficulty. The built changes, with a
  per-leg speed for a path carrier in the kit (`legs`), are a patch in the order's scratch folder
  (`~/.cache/claude-scratch-larshansen/o100/work/item1-tried.patch`): apply it to start from there.
- **The mirrored pad's lift (#347) is not mended.** It is at a level's first step on a 667 x 375 phone on its side (190.5 px, half is
  187.5): the camera is at the map's edge and the mirrored jump and raised slot stand behind him. Two changes to `roomy` in
  `game/frame.ts` were tried and put back (`item2-tried.patch` beside the other): room for the raised slot ahead only gives jolts of 54
  to 73 px on a turn. The mirrored walk is not in the suite: it would fail.
- **Each level's shape:** `tools/review/rhythm.ts [level] [--sloppy=N] [--json]` lists groups, rests and checkpoints along the perfect
  route, and the longest time between two checkpoints on the route and on the sloppy player's median clear. The table is in DESIGN.md
  ("The shape of each level"). Its reach (five tiles across) is coarse; it does not judge.

## Order 101: a phase of its own

Order 101 (`orders/101-a-phase-of-its-own.md`; ADR 0083, amending 0082; the aspect map's G27, #354; before and after in
`apps/viking/tools/review/o101/`). Four rides are shorter and nothing after them moved. What to know:
- **Every enemy has a phase** (`EnemyDef.phase`, `game/enemies.ts`): its beat and its patrol that many steps ahead of the level's clock.
  A walker or a flyer is walked ahead at creation (`walk`, `fly`); a thrower's and a jumper's beat read it through their clock (and
  `alive/foes.ts`, `alive/parts.ts` for their looks). `game/phase.test.ts` holds a phase of n steps the same as n steps played. With
  every phase at 0 the run files, suites and order 51's walk were origin/main's (proved on the item's own commit, `eba0a45`).
- **A cut is a pure shift** (ADR 0083): the carrier keeps its round, its stands and its other legs; the quick stretch lies where no one
  can get on or off; its length and speed save a whole number of steps; all that follows gets those steps as its phase or offset. The
  kit's `Path.own` lets a path carrier go its own way along; `pixelkit/legs.ts` (`byLegs`) gives each leg a speed, and is in feel's
  file (`vite.config.ts`), out of the first script.
- **What was cut**: Stortinget's local inside the tunnel at 6 px a step (`TUNNEL_START` to `TUNNEL_END`, 168 steps); Ekeberg's tram up
  the trestle at 4 (215; the route gets on the same tram late, `boardLate` in `levels/routes/common.ts`); Slottet's banners marching over
  the pond (52 to 58, 96) and the second dig (111 to 120, 90 more; `March` and `bannerRow` in `levels/slottet.ts`); Bygdøy's ferry 200
  steps on in its round (`QUAY_SOONER`). Each level's `SOONER` (or `TRESTLE_SOONER`, `QUAY_SOONER`) is what follows it.
- **How to check a cut**: the perfect route's meetings before and after, both bodies (`tools/review/meet.ts <level> all`, with
  `ROOT=` an archive of origin/main for before); then the sloppy player against origin/main's run files, counting the runs that are the
  same run sooner (`o101/after.md`). Three first tries passed the meetings and failed the sloppy player (a march ending a tile too
  late at Slottet, a local quick along platform 1, stands made shorter); `o101/after.md` has them.
- **Not cut**: Stortinget's express (5.3 s coming, 3.5 s on it) and platform 2 (3.2): the express made quicker is another jump onto
  it, a stand made shorter sends a late run onto the next local. Bygdøy's boat (5.8 s classic): the slingers' fight, met by the two
  bodies in different phases. Stortinget's tunnel is 5.4 s, still over 3: the local stands at platform 1 and leaves along it as before.

## Order 102: one hand

Order 102 (`orders/102-one-hand.md`; ADR 0084, amending 0073 point 8 and 0079 point 6; the aspect map's V1.2 and I1.7, #361; and #347;
before and after in `apps/viking/tools/review/o102/`). What to know:
- **The page's own words are lettered from feel's file** (`letterPage` in `render/lettering.ts`, called by `install`): the bar's
  numbers and the cards (order 91), and now the map's Feel and Walk, the site's name and its links, the mound's bar (way out, level,
  name, clock, best, curses). Each is found by its place in `index.html`; a new label there is lettered by adding its selector. The
  first script names none of them (59 bytes smaller than before).
- **Sizes:** the site's name and the mound's clock, best and curses at the bar's numbers' size (`count`), the rest at the buttons'
  (`button`). Upright on a touch screen the links keep one row at 390 px: lettered, their targets keep 3 px either side of the words and
  44 px at the least, their plates are drawn 2 px wider (the order 102 section at the end of `styles.css`). Under a ratio of 3 (a
  Pixel) the lettered links would take two rows, so there they are the system font's (`fitLinks`, `.apps.plain`). The mound's lettered
  lines keep the system font's 16.67 px (negative margins on `.mazehud svg.lt`). The site's name keeps the bold 16 px name's own box
  with its letters drawn over it (`.me[data-lt]`): the bar's height frames every level's start, and order 51's walk is byte-exact.
- **Tests:** `render/barmodel.ts` measures the links in the letters at a ratio (`BarState.dpr`, 3 by default; `TYPE=system` as
  before); `levels/kart.test.ts` the map's two controls; `render/letters.test.ts` reads the bar's words from `index.html` and the
  mound's from the maze's words; `render/contrast.test.ts` holds each new pair.
- **Still in the system font, each for its reason (ADR 0084 point 5):** the cards' paragraphs and the pause's line, the help line, the
  loading board, the raven's talk in the mound (`packages/maze`'s `talk.ts`), the maze's own page.
- **The mirrored pad on its side** (#347): the slot over the move pad (`h > w || mirrored` in `padLayout`). The mirrored walk is a
  command in the playbook, not in the suite (about 50 s); it finds one hole under a far layer at Korketrekkeren at 844 x 390, not mended.

## Order 103: the depth between

Order 103 (`orders/103-the-depth-between.md`; ADR 0085, amending 0063 and touching 0078; the aspect map's V5.1, V5.3, V5.6 and V4.4,
#365 and #338 item 1; before and after in `apps/viking/tools/review/o103/`). What to know:
- **The speeds are counted** (`alive/speeds.test.ts`, about 10 s; `alive/speedcount.ts`). Anything drawn at a speed of its own asks
  `sped(f)` (`alive/speeds.ts`) first; a new moving thing that does not ask is drawn in every speed's picture and is counted at none.
  The test holds each level's count anywhere and across most of its route, on its side and upright (`HELD`); a level may gain.
- **The layer between** (`alive/between.ts`, `art.between` in each level's file; Langkaia's `LANGKAIA_BETWEEN`): a seventh canvas at
  0.8, a few nearer pieces at 0.9 on it. Drawn by feel's `midground(def, p, phase, 0.8)` in main.ts's loop over 0.6 and 0.8, hazed by
  `betweenHaze`. It stands behind the street's canvas: where `art.back` covers the band behind the lane (Stortinget's station, Slottet's
  facades) it shows only in the gaps. Lamps and light towers are lit after dusk by the kit's `light`.
- **A farther mid-ground row** (`Midground.farther`, 0.5, `fartherPlaced`) at Akershus, Holmenkollen, Gamlebyen and Stortinget.
- **Pieces in water**: masts, posts and reeds may stand over water (`clearance` with the ship's rule); the rest sink near water, pits
  and a ledge's paint, as the mid-ground's.
- **The night** (#338): the upright test prints every level's eye count at night and holds Slottet, Østensjøvannet and Stortinget
  where they are (29.6, 30.4, 34.8 %); 25 % was not reached. Stortinget's rows over his head are the station's tiled wall darkened:
  the next try is the wall's own detail or its lamps, not the sky.
- **Not reached**: Akershus and Stortinget keep 7 speeds across most of the route on their side (the order asked nine). Akershus's
  route climbs the fortress far over the street's line the layers stand on; Stortinget's station covers them.


## Order 104: the grain of things

Order 104 (`orders/104-the-grain-of-things.md`; ADR 0086, amending 0070, 0049 and 0085; the aspect map's V2.2 and V2.4, issues #303
and #367 item 3). Before and after: `apps/viking/tools/review/o104/`.

- **How a level's ground under the lane is drawn.** The textured set's earth (`alive/ground.ts`, `earth`) knows how deep under its top a
  tile lies (`Work.depth`, 0 to `DEPTHS` = 6): the shared ground counts its `#` tiles over it, a level's own earth or concrete is counted
  by `tile()` (solid tiles over it), and the map's foot going on down (`TEXTURED.deep`) counts on. Depth 0, the top tile, is drawn as
  it was (the band, the strata, the roots and tufts). From depth 1 `deepEarth` lays each pixel: the face, or in clods of a coarse noise
  its next darker tone by lightness (`steps`, not by its place in the ramp), more of it the deeper (`SHADE_FROM` 16 px to `SHADE_BY` 56,
  at most `SHADE_MOST` 0.68), the next darker again under that (`DEEPEST_FROM`, `DEEPEST`); strata go on, fainter. `deepMarks` adds the
  material's own marks one tone from what is round them: roots under the top, a seam of darker earth; sand, ripples lit on their upper
  side and a shell.
- **How a material gets marks by key.** Everything a piece shows comes from its key (`piece()`: the grain's name, its variant, edges,
  depth, phase and stone), so the same key is the same picture and is drawn once and copied. The variant is a hash of the tile's
  place; for blocks and for earth under its top it is one of eight, the even columns' four and the odd columns' four (`piece()`), so no
  two tiles side by side are the same face. A mark is placed with `hash(v, ...)` inside the piece; to add one, key it on the variant
  and depth, never on the screen.
- **The jetty's test.** `alive/between.test.ts`, "nothing of it shows through a gap under the street": every level, the view stepped 8 px
  at a time, the layer between drawn into a canvas that keeps which pixels are covered (with clips); in each column where the street is
  a deck over water or a gap or a pit (`deckAt`, `openAt` in `alive/rise.ts`), no pixel more than `UNDER_DECK` under the street's line.
  A piece behind a deck is cut there by `deckCut` (`alive/midground.ts`), the mid-ground's rows too: under the deck's own top
  (`surfaceAt`, not the eased street line), moved by the layer's share of the rise (`cutRow`; the page's rise is kept in `RISE`).
- **Measures**: `tools/glance/plain.ts` (the plainness under the lane at the pictures' places, `--places=middle.tsv`, `--png --raw`
  for what it drew), `tools/glance/repeat.ts` (identical wall faces side by side in a view), `tools/glance/behind.ts` (with the night
  since this order; `--plain` as before).

## Order 105: the materials, turned

Order 105 (`orders/105-the-materials-turned.md`; ADR 0087, amending 0070 and 0086; the aspect map's V2.2 and V2.4, issues #303 items 1
and 3, #369, #371 items 1, 2 and 4). Before and after: `apps/viking/tools/review/o105/`.

- **How a material that cannot turn gets its texture.** First ask why it cannot turn: `kept` (`alive/ramp.ts`) refuses any tone nearer a
  role than the tone it replaces, or than `FAR` (the farthest any level's ground stood from that role before order 26), and `FAR` is so
  far that every lighter tone of a brick, a grey stone, marble or wood comes nearer some role. So give it a value step instead: `valued`
  (a tone some L* lighter or darker, its chroma scaled) and `held` (drawn back toward the tone it steps from until it is no nearer any
  of `ROLE_ALL` than the nearest of the material's own tones, its ramp and kerb, stands). Then lay the tones by the material's logic in
  its painter: brick (`Grain.brick` in `blocks`) a lit top and a shaded end over the mortar's dark line; marble bevelled as stone is;
  dressed stone a fifth tone where its lit top meets its lit side (`catches`, `toned`); the water's surface tile a darker band under its
  lit top (`alive/water.ts`); sand ripples lit along their tops (`earth`'s `"sand"` case). A material with no lighter tone of its own
  (most levels' own stone) has no room for a lighter step: say so, do not loosen the ratchet.
- **Seeing a material without a browser.** `apps/viking/tools/review/o105/swatch.ts <dir>` draws each material of item 1 as a wall of
  tiles from the same pieces the page copies, into PPMs; run it in origin/main's tree too for the before.
- **Korketrekkeren's cached snow.** The run is ledges `SEG` (4 px) wide, each at its own top (`TOPS`). Under each ledge the page copies
  one strip, `custom("kt-body k")`, `k` the ledge's place in a period of `BODY_PERIOD` (96) ledges, 260 px tall, worked out pixel by
  pixel by `bodyAt(wx, d)` (`wx` along the period, `d` under the run's surface): `snowTone` lays the shade's clods band by band
  (`SNOW_BANDS`), `SNOW_LAYERS` the wind's crusts, `SNOW_MARKS` the marks. A mark wider than a ledge is cut into strips each at its own
  ledge's top, so it follows the run's slope. To add a mark, add it to `SNOW_MARKS` within the period; never key a strip on the screen.
- **Ekeberg's woods.** `midOaks` stamps a crown (`alive/crown.ts`) per oak, keyed by radius and seed (`ek-oak f|b r k`), in `OAK` and the
  farther row's `OAK_BACK`; the farther row is dropped below the quality ladder's top rung.
- **The loud-view measure.** `tools/glance/behind.ts` counts a colour under a value of 0.25 as unsaturated (`FLOOR`) and prints the loud
  views with and without it.
- **Sky painted in a far layer.** A level that paints sky in one of its layers (Ekeberg's Scream bands, at depth 0.12) names those
  colours in `Art.farSky`; the depth check (`render/depthcheck.ts`) then leaves them open. Without it the check counts the bands as a
  layer, and sky that a nearer layer covers at rest and uncovers at a far camera reads as a hole. Before chasing a mirrored-walk hole,
  print the layers' coverage at that camera and ask whether what shows through is sky.

## Order 106: a hand when wanted

Order 106 (`orders/106-a-hand-when-wanted.md`; ADR 0088, amending 0008 and 0017; the aspect map's S3.3, S3.4 and X1, issues #376 and
#377). Before and after: `apps/viking/tools/review/o106/`.

- **How help changes the rules.** One field, `Play.help` (`newPlay`'s option `help`; off unless given). With it `fullHearts(p)` is five
  (`HELP_HEARTS`), where the start, a lost life, a bench and a Game over that goes on fill the hearts; and `goesOnFrom(p)` answers a Game
  over away from a boss with the last flag or bench (`p.save`) or the start, where without help it answers null (the level again). In a
  boss's fight it is the bench before it, help or not (ADR 0017). `againAtBoss(p)` goes on from whatever `goesOnFrom` says, and only
  re-makes the boss when the Game over was in its fight. Never copy that path; add to `goesOnFrom`.
- **Where it is kept.** `viking.help` in localStorage ("1" or "0"), beside `viking.feel`, read once as the page starts (`helped` in
  `main.ts`); the map's control (`#assist`, built with Feel's in `feelControl`, `levels/kartArt.ts`) flips it, and so does the Game over
  card's offer (`#finish-help`, which presses the map's control, so the control's words follow). A level takes `help: helped` when it
  opens. Best times: `timeKey(id, body, help)`, "help:" before the body's key; the map's boards read the key of help as it is set and mark
  each time " (hjelp)" / " (help)" (`KART_WORDS.helped`).
- **Words.** The control's and the boards' mark are the map's look's (`KART_WORDS`); the Game over card's lines (the boss's, moved there
  from `game/i18n.ts` for room, and help's), the offer and the pause card's line are feel's file's (`OVER_WORDS`, `overSaid` in
  `render/finish.ts`). Both languages, `game/words.test.ts` finds them.
- **The bar's five hearts.** `main.ts` makes five waffle hearts and marks the two that show with help alone `more` (hidden by CSS); where
  five at three CSS px an art pixel would wrap the run's row, `styles.css` draws them at two (upright under 412 px, on its side under
  844) and close together under 375 px upright and on a small phone on its side. `render/barmodel.ts` knows (`BarState.help`), and
  `game/frame.test.ts` holds every size, with a notch and without, against wrapping (one printed exception: 667 x 375 notched on both
  sides with sixteen runes, which no phone is).
- **How to test with it on.** `?debug&help` (not remembered): `?debug&help#kart` for the map's control on, `?debug&help&cleared=all#kart`
  for marked times (the pretended progress has times under every key), `?debug&told&help&level=langkaia&lives=1&x=1448&y=40&steps=240` for a
  Game over that goes on (he drops into the water past the saunas); without `&help` the same address shows the offer. The rules: `game/rules.test.ts` ("help (order 106)"), the card's offer:
  `game/card.test.ts`, times: `game/progress.test.ts`. The sloppy players: `HELP=1` before `fresh.ts` (with `FEEL=snappy ROUTES=snappy`
  as order 72 measured): five hearts, a Game over's card answered at once, counted in the run's `overs`.
- **A gamepad on a card.** `cardPad` (feel's file, run from `feel.step`) moves the focus between a card's shown buttons with the cross
  or the stick and presses one with A, on a card with more than one button, after `CARD_GRACE` and a fresh press. Before order 106 no
  gamepad reached a card's buttons.
- **Room in the first script** came from moving code that could only ever run with feel's file into it (the world's sounds of a step,
  `heard`; the boss's Game over line; the encore's end, `gone`) and from `?debug`'s handle (`now`, `heldBack` in `debug.ts`). There are a
  few bytes left under the order's 58,500; the next order that adds to the first script must find its own room the same way.

## Order 107: voices

Order 107 (`orders/107-voices.md`; ADR 0089, amending 0040, 0057 and 0075; the aspect map's A2.5 and A2.6, G50, issues #379 and #381).
Before and after: `apps/viking/tools/review/o107/`.

- **Two bugs first (#379).** The card's best and the map's encore stop read the best where it is kept, by body and help: feel's card
  through `keptAs` (`render/finish.ts`, `timeKey` written out so the first script hands feel's file nothing new; the test holds them
  alike), the map through `encoreSeen` (`levels/kartArt.ts`, any key of the encore). `debug.ts`'s pretended card still reads a bare id:
  its pretended times are the same under every key. Help's Game over line says the level's start where he reached no flag or bench
  (`OVER_WORDS.start`); without feel's file the first script's line with help on is the map's file's (`KART_WORDS.overHelp`).
- **How to add a voice.** A list of parts in `VOICES` (`render/feel.ts`); if it is his, built of `vowel(f0, f1, dur, vol, delay)` so it
  has his throat (`THROAT`: harmonics of a low fundamental near 500 and 1,000 Hz, the fundamental not played, so nothing under 250 Hz);
  two or three takes of it in `TAKES`, played in turn by `take(k)` in `createFeel`; its rank (`HIS_VOICE`: the world's; `UNDER`: the
  music's); a row in `tools/hear.ts`'s `VOICE_ROWS` (family "voices") and the tour (`TOUR`); an item on the listening page
  (`src/listen.ts`, `VOICE_ITEMS`). Keep it out of `DUCKED` and `DUCK_DEPTH` unless it is an event that counts. `tools/hear.test.ts`
  holds every new voice under 20 % of its energy under 250 Hz and his voice 3 dB under the hurt's sound.
- **Where a speaker's blip is chosen.** A level names its lines said in someone's own voice: `spoken: { who, keys }` on its `LevelDef`
  (the encore: Loki's wake, three pieces and leaving). `react` sees `ev.boss` among `keys`, counts the line's letters (`blipsOf`:
  one blip for nine, three to five) and plays `TAKES[who]` every six or eight steps (`BLIPS`), the take by the letter there
  (`blipTake`). Lines not named are the narrator's, with none. The hero, the raven and the three bosses have blips but no line of their
  own in play: the bosses' are all the narrator's, the hero's bubbles tell him what he has, and the raven's are `packages/maze`'s.
- **The ranks.** His own events and a boss's: `RANK.his` (the default). His voice: `RANK.world`, beside the world's sounds, so it never
  takes a hit's or a stomp's place. The blips and the interface: `RANK.music`, so they never take a warning's place.
- **His voice, few.** An effort at most once in 300 steps (`EFFORT`), on a dash or a jump still held and rising ten steps after it left
  the ground; a lower grunt with the thud from more than five tiles (`FALL_VOICED`); a grunt on a hurt that costs no life; a sigh on
  every life lost. How often each sounds a minute per level: `o107/after.md`.
- **The interface.** `interfaceSounds` (feel's file, installed once a page from `createFeel`): a click on any `button` of the page (not
  under `[data-quiet]`, which the listening page sets), the pause card's `paused` showing or going (a `MutationObserver` on `#finish`),
  and a tick on `focusin` from one button to another when the last input was not a pointer. The touch pad is not buttons and stays
  silent. Two within 80 ms are one.
- **Room in the first script.** The card's `sfx.play("clear")` moved into feel's card; the first script is 58,498 bytes gzipped, two
  under the order's 58,500.

## Order 108: the way in

Order 108 (`orders/108-the-way-in.md`; ADR 0090, amending 0050, 0073 and 0043; the aspect map's G87 and G65's first screen, issue #382).

- **Where it lives.** `apps/viking/src/render/wayin.ts`, in feel's chunk (named in `vite.config.ts` beside `render/feel`). Feel's
  `opening` opens it the first time he comes to the map (as it opened the card); feel's `step` steps it, `him` tells it where he is,
  `hud` draws it on its own canvas. The page knows only that an element is up (`story?.isConnected` in `plated`): nothing of it is in
  the first script. The CSS is `.wayin` at the end of `styles.css`; the old `.card.story` rules are gone.
- **A first visit opens in Langkaia, not on the map** (`start()` in `main.ts`). The way in comes at the first arrival on the map, as
  the card did. Whether it should come first is asked in `for-lars.md`.
- **To change a beat.** `beats` is the title and `STORY.opening` (never reword them: `game/story.ts` is Lars's). Its picture is a case in
  `picture(beat, w, t)`: the line map's skylines by index (`PLACES`: 0 Langkaia, 1 Akershus, 2 Rådhuset, 3 Slottet, 4 Holmenkollen,
  from `levels/kartArt.ts`'s `skyPixels`, lit by `mode`), and frames of the game's drawn with the kit's `paint` (the band's canvas is the
  target, its camera at 0). How long a beat stands is `standFor`; the fades `FADE`, `OUT`; the view's ease `EASE` and `CLOSE`.
- **To picture one.** `?debug&untold&beat=N#kart`, N from 0 (the title) to 4 (him), a second into the beat; `beat=5&steps=0` the moment of
  control held (the view close on him; without `steps` it eases out once, live); `&steps=N` runs the clock (`beat=5&steps=20`: a third of the way out). `&reduced` for
  reduced motion. The order's chain: `~/.cache/claude-scratch-larshansen/o108/bin/beatpics.sh`.
- **The sound.** The way in takes its keys from the window in the capture phase, as the card did; on the first it dispatches a key of
  no name so the kit's `unlock` hears the press (nothing else reads a key with no code). Pointer presses reach the window by themselves;
  only the click is stopped (it would walk him to it, `wirePointer`).
- **What is not done.** A game pad's stick still moves him under it; Esc and a pad cannot start sound (no browser counts them).

## Order 109: the gifts

Order 109 (`orders/109-the-gifts.md`; ADR 0091, amending 0065 and 0024; the aspect map's G101, S4.7 and S5, issue #386).

- **Where it lives.** `apps/viking/src/alive/gifts.ts` (the words, the timings `GIFT`, the drawing, the layout, once per browser) and a
  third kind of moment in `alive/moments.ts` (`gift`, `begin`, `giftAlpha`, `light`, `said`), both in feel's chunk. The plate is
  `giftPlate`/`drawGiftPlate` in `render/lettering.ts`, the sting `gift` in feel's `VOICES`, the lit pad button `.pad .named` in
  `styles.css`. Three calls start one: feel's `react` (`ev.gift`: the shield), `feather` (the feather, gold as `react` last heard) and
  `toCard` (the pole, between the rune's flight and the card: `stepOnce` in `main.ts` calls it where it called `showCard`). The page
  tells feel's `react` the device every step (`device`, the help line's).
- **To add a gift.** A kind in `GiftKind`, its words in `GIFT_WORDS` (both languages, the three devices; the test holds them to the
  game's own lines where there are some), its figure in `FIGURES` (the game's own drawing at its top left, its size), the pad's button
  it names in `GIFT_BUTTON`, and a call to `moments.gift(kind)` where the page gives it. It is once per browser by itself.
- **To picture one.** `?debug&gift=pole|shield|feather|gold` on a running page (the moment now, whatever was given before, not
  remembered); `?debug&steps=0&film=N&gift=<kind>` a picture N steps in (40: all in). The real ones by the film: the shield
  `?debug&told&steps=0&film=N&level=bygdoy&x=3140&y=224&keys=r60&on=gift#bygdoy`, the pole `?debug&told&steps=0&film=N&auto&feel=classic&max=4000&on=rune#holmenkollen`
  (the flight is 120 steps, then the moment, then the card), the feather `?debug&told&steps=0&film=N&x=210&y=224&on=feather#kart` (it
  lands at 100). `&reduced` for reduced motion; `&touch` for the pad and its words. The film steps without a pause, so at a level with
  the shield to take it fetches the shield's face first (`film` in `debug.ts`); a live page has it from feel's `react` long before. The order's scripts: `~/.cache/claude-scratch-larshansen/o109/bin/`
  (`moments.sh`, `sheets109.sh`).
- **What it touches in the first script.** Two calls (the device to `react`; `toCard`), paid for by moving the rune's flight's places
  into feel's file (`flightTo`): the first script is smaller than before (`tools/review/o109/after.md`).
- **What is not done.** A boss's entrance (order 83) is still not cut short by a game pad's button. While a gift shows, the map's
  buttons and the help line are hidden (`body.gifting` in `styles.css`), the pad not: a new control over the stage may want the same.

## Order 110: on the home screen

Order 110 (`orders/110-home-screen.md`; ADR 0092, amending 0002; the aspect map's G80 and G54, issue #393).

- **Where it lives.** `apps/viking/src/home/`: `icon.ts` (the icon's pixels: `CANDIDATES`, `CHOSEN` = his head and shoulders, the top
  ten rows of the kit's `HIM.stand`, taken from the frame's own runs; `ICONS`, the sizes; `iconPixels`, `svgOf`), `png.ts` (a PNG writer,
  zlib, no canvas), `worker.ts` (the service worker: `keeper` and the way back, `away`), `away.ts` (the way back's switch, `AWAY`),
  `plugin.ts` (the Vite plugin `homeScreen`, in `vite.config.ts`), `home.test.ts`. The page's half is `src/keep.ts` (its own chunk,
  `keep`), asked for by `keepLater` in `render/light.ts`. `index.html` links `/viking/icon.svg`, the touch icon and the manifest.
- **How a build makes them.** `homeScreen` runs after Vite's own plugins (`generateBundle`): it writes `icon.svg`, `icon-180.png`,
  `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` and `manifest.json` into `dist`, then `sw.js`: `worker.ts` without its types
  (esbuild) and a call, `keeper(self, {build, scope, first, files})`, where `files` is every file of this build ("" for the page) and
  `build` a hash of them all, so a new build is a new worker. Nothing of it is committed (ADR 0002 amended); `apps/viking/public/` is
  gone. The icon's figure is imported by path (`../../../../packages/pixelkit/src/him`), not by the package's name: Vite bundles its
  config's own imports but leaves a package's to Node, which reads no TypeScript.
- **How the worker decides.** In `/viking/` only, GET only: a navigation to `/viking/` or `/viking/index.html` (any query) from the
  network, revalidated (`cache: no-cache`), the kept page only when the fetch fails; `assets/*` from the kept copy, else the network;
  anything else in scope (icons, manifest) from the network, else the kept copy. Installed, it fetches every file of its list one at a
  time into `vikingfjorden-<build>` and refuses (keeps nothing) if the page is another build's or a file comes back as HTML (nginx's
  `try_files` answers a missing file with the front page, 200). It waits until the old worker's pages are closed (no `skipWaiting`),
  then deletes every other `vikingfjorden-` cache. The page asks for it after its first frame, when idle (`keepLater`): never on a
  `?debug` page without `&sw`.
- **How long a deploy takes.** To an online player: the next load (the page is never kept at Cloudflare's edge and the worker revalidates
  it). The worker itself (`sw.js`, a `.js` file): Cloudflare keeps it at its edge (nginx sends no cache lines; two hours by Cloudflare's
  default), then the browser takes it at its next check (a visit), and it takes over when the old worker's pages are closed. Meanwhile
  offline plays the previous build, whole.
- **How to take it away (the way back).** Set `AWAY = true` in `apps/viking/src/home/away.ts` and push to main. The build then writes
  `sw.js` as a worker that is taken at once (`skipWaiting`), deletes every `vikingfjorden-` cache, unregisters itself and answers no
  request; and the page (never kept at the edge) unregisters the worker and deletes the caches itself at its next load, on every page,
  `?debug` too. A player online sees nothing change; offline the game no longer opens (the browser's own page), as before order 110.
  Leave `AWAY = true` deployed for a few weeks (a phone that does not visit keeps its worker until it does). To try it without changing
  the line: build with `VITE_KEEP=away`. Tested: `home.test.ts` (the way back's worker and the page's half; its tests also pass with
  `AWAY = true`, two skipped), and in headless Firefox (`o110/after.md`, "The way back").
- **How to test offline.** Not with `tools/shots.ts`: Firefox's `--screenshot` loads a page in a windowless browser where any
  navigation a service worker controls hangs (a worker of two lines too, `o110/after.md`). Order 110 drove one headless Firefox session
  over Marionette instead (`~/.cache/claude-scratch-larshansen/o110/bin/mn.ts`, no geckodriver needed: Marionette's own JSON over TCP):
  it serves the builds itself on 5186, opens `?debug&sw&quality=4&steps=60&live=2#kart` (a stepped page draws by `still()`, which never
  asks for the worker; `&quality=4&live=2` runs two frames through the loop once light's file is in), reads the registrations and caches
  in the page, stops its server, loads the map and two levels again, then serves the way back's build and checks that both are gone. In a
  desktop browser: open the page, wait a few seconds, then the developer tools' Application (Chrome) or `about:serviceworkers`
  (Firefox), and offline.
- **What is not done.** No iOS start-up images (an iPhone shows the dark while the page loads). The tab's SVG has no PNG twin for
  Safari on a Mac. The dev server (`bun run dev:viking`) writes none of the files: the icons and the worker exist only in a build.
  Nothing has been tried on a phone.

## Order 111: where you were

Order 111 (`orders/111-where-you-were.md`; ADR 0093, amending 0012; the aspect map's G81, issue #397).

- **Where it lives.** `apps/viking/src/game/back.ts` (pure: `Kept`, the stored shape; `keepRun`, what to keep of a play now, null when
  nothing is; `readRun`, whether a stored run may come back on a new play of a level; `resumeRun`, putting it back; `fallsOut`, where a
  fall in the air would end with nothing pressed; `shapeOf`, a hash of a level's map and enemies; `BACK_MS`, the hour; `OWN`, three of
  `play.ts`'s numbers written out for the first script's room), named to feel's chunk in `vite.config.ts`. The page's half is
  `apps/viking/src/alive/back.ts` (`createBack`: `open`, `react`, `again`, `card`; the words, `BACK_WORDS`; `keptLevel`), made in
  `createFeel` (`render/feel.ts`: `back`, and calls in `reset`, `react` and `card`). The first script has one call, `feel?.back(play,
  pause, session)`, in `openScene` right after `newPlay`. Tests: `game/back.test.ts`.
- **Where the run is kept.** `localStorage["viking.run"]`, beside `viking.progress`, a few hundred bytes of JSON with `v: 1`. The
  progress is untouched (its key, its version 2, its reading).
- **When it is written.** On any event that changes what a reload would give (a flag, a bench, a heart, a life, a skilling, a stomp, the
  bracteate, the shield, a troll's or a boss's turn: `react`), when a run goes on after a Game over (`again`, from `feel.reset`), and as
  the page goes (`visibilitychange` to hidden, `pagehide`). Each write is `keepRun` of the play then; null removes the key. Never on a
  `?debug` page, nor where there is no page (a test that makes feel's file: no `location`, or a `document` without listeners).
- **When it is read.** Once a page: the page's first scene (`open`'s `first`), if it is a level, reads it with `readRun` and, if it may
  come back, `resumeRun`s it on the new play before anything else sees the play (so the camera, `shown`, the bar and the doors are made
  from it); a run at a flag or bench then puts the pause card up (`pause(true)` in a microtask: after `start()` has finished) and puts
  the line in front of the card's own. The game's own address (no hash, not `?from=`), opening the map with the story told, goes on to
  the kept level by setting the hash (`wanted`); its `open` reads it then.
- **When it is dropped.** Any scene opened that is not the run coming back (the map, another level, the same level again: Start again),
  the rune, the encore's end, a Game over (`react`).
- **How a level change drops it.** `shapeOf(def)` (FNV-1a of `def.map` and `def.enemies` as JSON) is stored and compared; the flag or
  bench it names must be one of the level's (`x`, `bottom`), and the flags, skilling and enemies strings must have the level's lengths.
  A changed body (the map's Feel) drops it too: its time would be kept under the other body's key.
- **What it costs, and why** (ADR 0093's table): hearts and lives as they were; in the air what landing would give (`fallsOut` steps a
  copy of his body alone, with the level's ground then, up to 300 steps: water, a pit, or a hazard once he no longer blinks, costs the
  heart); the clock to the step, waiting for his first move; before the first flag only what Start again keeps.
- **How to picture one.** `?debug&cleared=all&back=2&steps=40#langkaia` (the second flag; `&back=bench` the last bench, a boss's;
  `&time=<s>` its clock, `&hits=<n>` its boss's, `&hearts=`, `&lives=`); `&go` as after Resume; `&go&card` the end card with its line. A real
  load, storage and all: `~/.cache/claude-scratch-larshansen/o111/tools/real.ts` (headless Firefox over Marionette: a kept run seeded,
  the page loaded at the level's address and the game's own, what it opened read from the page, a `pagehide` fired and what it wrote).
- **`?debug&hearts=`** moved from `openScene` into `alive/back.ts`'s `open` (the first script's room): it still applies to every scene
  opened, before a pretended run reads the hearts.

## Order 112: felt in the hand, and a place for settings

Order 112 (`orders/112-settings.md`; ADR 0094, amending 0012, 0076 and 0067; the aspect map's G20, G95, G98 and G82, issue #401).

- **Where the settings are stored.** `localStorage`, a key each, beside the progress, read forgivingly by `readSettings` in
  `apps/viking/src/game/settings.ts` (feel's chunk): `viking.lang` (`nb`, `en`), `viking.motion` (`less`, `full`), `viking.vibration`
  (`1`, `0`); no key is the default (the device's language, the system's motion, the pulses on unless the motion is less), and `keep`
  removes the key when a choice is the default again. Storage refused: a choice lasts the visit (`mem`). The sound (`larshansen.muted`,
  `viking.music`), the thumb (`viking.walk`), the body (`viking.feel`) and help (`viking.help`) keep their own keys as before.
- **Where each is read.** The language once, in `main.ts` before anything is worded (`chose`, then `browserLang()` only as the fallback);
  every lazy file asks `langNow()` (`alive/back.ts`, `debug.ts`, `listen.ts`), never `browserLang()` (held by `game/settings.test.ts`).
  The motion by `putMotion()` as feel's file comes (`wireSettings` in `alive/setup.ts`, from `createFeel`): `view.reduced` as chosen,
  and a listener after the kit's that sets the choice again when the system's changes; not on a `?debug` page unless it asks
  (`&motionset=`). The pulses' switch at each pulse (`pulsesOn`).
- **How a pulse is asked for.** `react` in `render/feel.ts` calls `pulses.feel(pulseOf(ev, deep), device, t)` once a step, after the
  landing (`deep`: he fell more than three tiles this step). `pulseOf` (`alive/pulse.ts`) picks the step's largest blow; `PULSES` holds
  each one's rank, pad length and motors and phone length. `createPulse` decides where it goes: the page's last device (`device`, light's
  file's), a touch seen for a phone, no card up, the switch on, not `?debug` unless `&pad` or `&vibrate` (then logged in `pulseLog`,
  `window.__game.pulses`, and nothing sent). A new blow: a kind in `PulseKind` and `PULSES` (ranked beside its shake, shorter than it),
  a line in `pulseOf`, a case in `alive/pulse.test.ts`.
- **The card.** `render/settings.ts`, a chunk of its own (`settings` in `vite.config.ts`), fetched by `openCard` in `alive/setup.ts`.
  `alive/setup.ts` also puts the ways in: `#finish-set` after the pause card's sound (made there, shown on the pause card alone by
  `styles.css`), `#setup` on the map (in `index.html`, shown and worded here; placed by `.setup`, where `.walk` stood), a pad's Start on
  the map (`padStart`, from feel's `step`), and the card opened again after a language was chosen (`sessionStorage["viking.settingsAgain"]`).
  While it is up `held.on` makes feel's `handIntent` clear the input, so nothing moves him on the map. It is a `<dialog>` in `<body>`
  (not the stage: the stage's click walks him), `showModal()`ed; its panels are `main`, `lang` and `over`; keys, a pad (its own frame loop
  while open) and Escape (`cancel`) are its own and stop there. It closes with the pause card under it (a `MutationObserver` on
  `#finish`, as "How it ran" does).
- **How a new setting is added.** A key and a reading in `game/settings.ts` (`SETTING_KEYS`, `Settings`, `readSettings`, `keep`; its
  default today's game), a row in `render/settings.ts` (a button in `rows`, its words in `SETTINGS_WORDS` in both languages, its label in
  `label()`, its click calling `keep` and putting it on), where it is read (at load in feel's file, or where it is used), and tests in
  `game/settings.test.ts` (kept and read, broken read as the default). If it changes the rules, it belongs on the line map, not here.
- **Starting over.** `startOver()` clears `PROGRESS_KEYS` and `PROGRESS_PREFIXES` (`maze.ghost.`); the card then clears them again on
  `pagehide` and `visibilitychange` (the kept run is written as the page goes) and opens `location.pathname`. A new key that is
  progress goes in `PROGRESS_KEYS` (and `game/settings.test.ts`'s store); a setting does not.
- **The first script.** The language's read only (4 to 11 bytes gzipped as the chunks' names change: 58,455 to 58,462 by the app's
  build against 58,451; the limit 58,500). `?debug&reduced` stays in it (moving it to feel's file cost 14 bytes more, not less).

## Order 113: the pause, by every hand

Order 113 (`orders/113-pause-by-every-hand.md`; ADR 0095, amending 0067, 0094 and 0088; issues #403 items 1, 3 and 8, and #200).

- **Where a pad's Start and B are read.** `alive/padpause.ts` (feel's file). While the game steps, feel's `step` (and `wait`, while the
  game is held) calls `padHand.step(p, story)` after the step's rules: Start (button 9) in a level calls the page's own `pause` (handed
  to feel's `back` as each level opens, kept as `padHand.pause`), so it is refused where Escape is; on the map it opens the settings card
  (`openCard`); not while the way in's story is up, the settings card is (`held.on`), or another card is. While the pause card is up the
  steps stop, so the file reads the pad in an animation frame of its own (`poll`, `read`), only while a pad is connected
  (`gamepadconnected` starts it again): Start or B resume (by pressing `#finish-on`), in "How it ran" B presses its Back. On the settings
  card (`render/settings.ts`) its own frame reads the pad through `onSettings`: B is `cancel` (a step back), Start is `goOn` (closed, and
  over the pause card Resume pressed).
- **How a card is made reachable by a pad.** `drive(e, buttons, active, back?)` with the presses of a read (`createEdges().read(handOf(pad))`)
  and the card's buttons shown (`shownButtons`: not `hidden`, with a box, so a button the stylesheet hides is skipped; "How it ran"'s own
  while its text is up): up or left back, down or right on, A presses the focused (or the first), B calls `back`. A new card of the
  game's own (`#finish`) is driven by `padHand.step` after `CARD_GRACE` steps with nothing more to do; a card of its own (a dialog, as
  the settings card) reads the pad in its own animation frame while it is open, with its own `createEdges()` held (`hold()`) as it
  opens, and calls `padShown()` when a pad presses anything, so its focus is drawn (`body.gamepad-hand` in `styles.css`). Every reader holds
  its edges as control passes to it, so a button held across is never a press.
- **What is let go.** As the pause card goes (a `MutationObserver` on `#finish`'s `paused`, by any hand) `went()` calls feel's `letGo`:
  the page's input reads the pad (`pollPad`) and lets go of everything (`clear`), so what the pad holds must be let go and pressed again;
  the input is the one feel's `handIntent` last saw (`hands.input`), and if none was seen yet (a kept run under the pause card at load)
  `hands.due` clears it at the next step instead. Start's own edge is held too.
- **The line.** `came()` puts `PAD_PAUSE_WORDS` (and help's words when help is on) on `#finish-line` where the pad paused or the last
  device (`react`'s `device`) is the pad.
- **The map's pause** is the settings card: `mapPauseKey` and a `keydown` listener in `alive/setup.ts` (Escape, P), Start as above; P in
  the card closes it when the map opened it (`from` is `#setup`).
- **The mound** is unchanged (ADR 0095, point 6, lists what the maze would need).
- **The settings card on a small phone on its side**: the `max-height: 420px` block after `#settings`'s landscape rules in `styles.css`.
- **Seen**: `?debug&steps=40&paused&padfocus=N#<level>` and `&settings&padfocus=N` (`padFocus` marks the button `data-padfocus`: no
  headless window here has the focus, so `:focus` never draws in a picture). `tools/links.ts` checks the line and the focus.
- **Held**: `alive/padpause.test.ts` (the kit's own input reading a pretended pad, the page's stop, the rules stepped, feel's step).
- **Open**: nobody has held a pad to any of it; whether Start on the settings card should go on (chosen) or go back a step (order 112's).

## Order 114: every place finished

Order 114 (`orders/114-every-place-finished.md`; ADR 0096, amending 0063; issues #146, #147, #150, #151 and #152).

- **Sculpture drawn once and copied**: Vigelandsparken's bridge bronzes and plateau granite groups (`levels/vigelandsparken.ts`),
  each a prop (`alive/figures.ts`: "prop-bronze figure", "prop-granite group") held to the props' colour rule, so the bronze's lit tone
  leans to the patina; the walking statues, the Monolith and the Wheel of Life as bodies.
- **Ekeberg's Scream sky** in broad ribbons (`levels/ekeberg.ts`), three more upright; the slinger's stone (`bygdoy.ts`, `STONE_FLIGHT`)
  and the squirrel's cone (`render/looks.ts`, `CONE_SHOT`); Gamle Oslo's block and Kampen kirke (`levels/nabolaget.ts`).
- **Far views**: Slottet and Vigelandsparken see the wooded ridge to the north-west (`levels/slottet.ts`); Akershus and the map keep
  the fjord (ADR 0096).
- **Open**: #409 (Sagene kirke, Bygdøy's second gap, the upright night skies, Korketrekkeren's run upright, the houses' grain), #410
  for Lars.

## Order 115: no rough edges

Order 115 (`orders/115-no-rough-edges.md`; no ADR, as no rule changed; issues #266, #286, #168 and #164; #145 kept).

- **A beat cut short** goes to the flag under the beat's own dark, which lifts while he plays (`alive/moments.ts`, `lift`, `shade`).
- **The "!" over a boss** goes by its entrance's clock while held (`render/feel.ts`, `heldAlertAge`, `moments.entering()`).
- **The camera held at an entrance** keeps the boss's drawing `DRAWN` art px inside the view (`drawnX`) and comes back to him on an
  eased path, still for the hold's last `SETTLED` steps (`settleX`, reading `view.camXf`; no rule reads the camera), in `alive/arena.ts`.
- **The bar**: the tick swells from its left edge; `.runes` takes no press; the empty rune's glyph #636a8c; the phone map's site links
  visually hidden, not removed (`styles.css`).
- **The track rat's tell** shows its head and whiskers, stones up the whole tell (`levels/stortinget.ts`); the diving salmon is clipped
  at the water's top (`alive/death.ts`, `drawBreak`).
- **Open**: #412, #413 for Lars.

## Order 116: the mix in the player's hand

Order 116 (`orders/116-the-mix-in-hand.md`; ADR 0097, amending 0062, 0075 and 0094; issues #219, #222, #210 and #211).

- **The two volumes.** Kept by `game/settings.ts` (`readVolume`, `keepVolume`, `gainOf`: steps of ten, a gain the square of the share);
  in effect in feel's file (`steps`, `volumeNow`, `setVolume`, the volumes in `SFX_OPTS`); heard by the kit's `volumes` option (an
  effects' gain before the low cut, the bus's own fader for the music) and its `volume(part, gain)`. Feel's `createSfx` keeps the synth
  `main.ts` makes, so the card can reach it without the first script.
- **One truth.** `shownVolume` and `movedVolume` (`game/settings.ts`) say what a row shows and what a move does to the choice; the
  score's `musicTo` sets the music's half from either card and calls `musicHook` (feel's file: the synth's music to nothing, or to its
  volume). A new control that touches the sound goes through these, so the bar, M, the pause card and the settings card never disagree.
- **The rows.** `slider` in `render/settings.ts`: a `label.vol` with the words (lettered, hidden from a screen reader) and a range input
  (the keys' and the screen reader's; no pointer). The card's arrows step a focused volume (`stepBy`); `onSettings` takes `step` for a
  pad; `?debug&settings&padfocus=N` reaches the inputs too. The layout for eight rows: the "Eight rows with Back in view" block in
  `styles.css`.
- **The fader** (`fader` in the kit, exported for its test): a move in a move starts from where the gain is (cancel, set, ramp).
- **A kit sound as a page has it**: the kit's `named` (`db`, `body`). The door's and the gate's body (`DOOR_BODY`, `GATE_BODY`), the thud's
  (`THUD_BODY`) and the louder ones (`LOUDER`) are in feel's file; `?debug&mix=115` plays them as order 115 did.
- **Measured by**: `tools/hear.ts` (`volumes=<music>,<effects>` for any of its measures), `tools/hear.test.ts` ("the mix in the player's
  hand"), the kit's `sfx.test.ts`, `game/settings.test.ts`, `alive/padpause.test.ts`.
- **Open**: nobody has heard any of it; panning (A3.4) not done.


## Order 117: every place finished, upright too

Order 117 (`orders/117-the-places-upright.md`; no ADR: drawing and a `?debug` step; issues #409 and #167).

- **The moon upright.** `skyBand` (`alive/upright.ts`): where the far ridge hides the kit's whole moon (96 over the world's horizon,
  `pixelkit/sky.ts`; `hidden` reads the ridge's crest at the moon's columns), it draws the kit's crescent (`moon()`) and order 96's halo
  96 over the ridge's foot; where part of the kit's shows it is left, so never two (`render/upright.test.ts` counts the moon's lit pixels
  in its column after dark). The kit is not touched. A level whose own look draws its night sky, or a cover, gets none, as before.
- **Korketrekkeren's run is ramps, not tiles**, so `underBand`'s `things` never ran under it: `packedRun` (its `under` hook) stamps
  two-tile pieces of packed crust under the ramp's surface from two tiles down to the pit's dark, skipping the gap.
- **Far pieces**: Sagene kirke (`akerselva.ts`, its clock, corner pinnacles, less haze, ten pixels higher), Kampen kirke (`nabolaget.ts`,
  the belfry's and the clock's panes chosen where `pane` lights them, the spire's moonlit edge, six pixels higher), the Opera and the
  Barcode (`bygdoy.ts`, `opera()` at 3560 on the far layer) behind Bygdøy's second gap (`OPEN`, two ranges now).
- **Gamle Oslo's boards**: `boards()` in `nabolaget.ts`, one kept piece a house (`kept`, keyed by its first column).
- **The penguin** (`bygdoy.ts`): 13 across, its box's width; `alive/frames.test.ts` holds it.
- **`?debug&thrown[=look]`** (`debug.ts`, `inFlight`): a stepped page (`steps=0` implied) that puts him four tiles from the level's first
  thrower of that look and steps until the throw is at the top of its arc; staged `thrown:<look>`, checked by `tools/links.ts`.
- **Open**: #418 (Sagene upright at x 1,500 to 2,080, Nordmarka's moon, the aurora's band upright, `x=` at Korketrekkeren),
  #419 for Lars.

## Order 118: fair warning, easy on the eyes

Order 118 (`orders/118-fair-warning.md`; ADR 0098; the aspect map's G61, G96 and G100). Measured first: `tools/review/o118/before.md`.

- **Every timed rule warns half a second before it bites**, read from the rules' own clocks, held by `src/render/fair.test.ts`
  (`FAIR_TABLE=1` prints each lead): ledges on a beat, hazards and gusts, every lift, train, tram, ferry and log that stands, every
  wind-up, ripple and boss tell, and what sinks under him, staged. The two that did not: **Loki's pose and reel** end in the strut and
  **the plough stuck or resting** drives again, each with nothing before it. Now the last 36 steps (`CLOSING` and `closing` in
  `game/loki.ts`, `CATCHING` and `catching` in `game/plough.ts`, drawing only in `render/loki.ts` and `levels/nabolaget.ts`): the
  outline blinks the warning red (ten steps on, ten off; steady with reduced motion; `warns`, `ploughWarns`), Loki's stars go out one by
  one, the plough coughs white exhaust. Their still forms: `render/reduced.test.ts`, "a boss's opening closing". Left, by their nature: what
  he sets off with his own touch (cannons, drums, sheep, statues). `tools/review/o118/when.ts` finds the steps of each for a picture.
- **Flashes** (WCAG 2.3.1): `src/render/flash.test.ts` draws what blinks art pixel by art pixel and holds the general and red flash
  limits in a quarter of a ten-degree field at three sizes (6,996, 4,800 and 1,376 art pixels: iPhone upright, on its side, desktop).
  Nothing failed; the nearest is the plough's windup shake at desktop size (753). A new blink keeps to three a second.
- **Idle**: order 90's rest, measured (`o118` scratch `bin/idle.ts`): cards and the map 15 draws a second, the pause and its settings 1.
  Unchanged.
- **Text**: 11 px to 12 in `styles.css` (the system font's site links on a phone, `.apps.plain`, `?perf`); the plain links' padding 8 px
  to 5 a side so the four keep one row at 390 wide (`TYPE=system bun test src/game/frame.test.ts` holds it, as the default run does not).
- **Open**: #421 (the cards' 15 a second, in the first script; review.sh and the system font), #422 for Lars (a sound for an
  opening closing; the blink).

## Order 119: where it happens

Order 119 (`orders/119-where-it-happens.md`; ADR 0099; the aspect map's A3.4, #218, #415, #421 item 1). Measured first:
`tools/review/o119/before.md`; after: `after.md`; scores: `aspects.md`.

- **The pan** (the kit's `SfxOptions.pan`, the viking page's alone; `game/score/pan.ts`, `whereOf`): `play` and `voice` take an `at`
  `{ pan, db }`. The thing's x against the view's middle over its half width, times 0.55, made up by √2 (`PANNED`) so the middle is the
  sound unpanned; 4 dB quieter half a view past the edge. Every world sound and a boss's (`before.md` §1 has the list); his own, the
  interface's, the music, the crowd and the houselights in the middle. A place's own sounds (order 80) to 0.55 from 0.8. Front page
  and maze: unchanged, all in the middle. `hear/runs.ts` records `at`, so record runs again to measure it.
- **Mono**: the ninth row of the settings card (`viking.mono`, "1" when on), kept by starting over; `mono.on` in `pan.ts`.
- **Beds by hour and weather** (`game/score/beds.ts`: `AT_HOUR`, `SNOWED`, `RAIN`, `bedOf`, `bedId`, `heardIn`; `heard.ts`): a bed's
  id is its kind, or `kind@hour[+snow][+rain]` where it differs; it follows `scene.skies.sky` with a four-second turn (`TURN`) from the
  old bed's place in its cycle. Every bed as written stays the same id and sound. `?listen` has every variant.
- **Room**: Langkaia, `render/ship.ts` and the kit's `landmarks.ts` in Langkaia's own chunk (`LOADERS`, `LEVEL`, `OWN`): the first script
  53,112 bytes gzipped.
- **Bodies**: `STONE_BODY` (through `named`), `ARRIVE_BODY`, `HIT_BODY`, `GLUG_BODY` in `render/feel.ts`, about 30 % over 250 Hz each,
  held by `tools/hear.test.ts`; `?debug&mix=118` plays them as before.
- **Access line**: upright under the title (`styles.css`, "access line in view upright").
- **Rest**: the pause at rest waits for a change or the next whole minute (`game/rest.ts`, `untilMinute`).
- **Not done**: a sample under the pause card (#415 item 3). Nobody has listened to any of it.
- **Open**: #424 (a sample under the pause card, the cards' 15 a second, the first visit's second file, the score test's order, a floor for the quietest night beds, the listening page's names for a bed at another hour), #425 for Lars (listen).

## Order 120: each place its own song

Order 120 (`orders/120-each-place-its-own-song.md`; ADR 0100; the aspect map's A1, #424 item 6). Measured first:
`tools/review/o120/before.md`; after: `after.md`; scores: `aspects.md`.

- **Line 1's moods** (`game/score/line1.ts`: `LINE1_MOODS`, `LINE1_MOOD_OF`, `TUNE_OF`; the voices in `voices.ts`: `fiddle`, `court`,
  `flute`, `glass`): every mood's voices are written into line 1's 32 bars, a mood is the voices that play, as line 2's. The harbour
  (Langkaia, Akershus, Rådhuset) is `line1`, note for note the piece as before; `line1-city` (Slottet, Stortinget), `line1-snow`
  (Holmenkollen, Nordmarka, Gamle Oslo: the troll's and the plough's), `line1-river` (Akerselva, Ekeberg). Same bars, chords and tempo,
  so the bosses' layers are unchanged (`line1+troll` over `line1-snow`).
- **Stems** (`heard.ts`: `FLOOR`, `stemmed`, `Playing.top`, `Playing.off`, `STILL`, `MOVED`, `AGAIN`, `stems.turns`): a level's piece on
  two layers, the floor (drone and pulse) and the top; the top goes down over a bar after 4 s standing still in play and comes back over a
  bar as he moves or at once as a boss wakes; never down again within eight bars of coming back. A test bus sees four layers for a
  level's music and bed, where it saw two.
- **Stingers** (`game/score/stings.ts`, `heard.ts`'s `cue`): a bench first sat on in a visit, the cheese, a bracteate found for the first
  time (`state.gold` in `main.ts`, the one line in the first script), on the piece's next beat on a layer of their own.
- **The listening page**: the moods, the stingers, the bosses over the snow, each bed under the mood its levels play; a bed at another
  hour named by `NAME` and its hour (#424 item 6).
- **Tools**: `hear.ts --score` has the moods; `--check` lays each stinger over the loudest moment (21 cases, was 18); `--minute` prints
  the top's turns a minute and plays a bench and the cheese from a record; `hear/worst.json`'s alignment rewritten for the moods' keys.
- **Not done**: item 5 (a lost life heard as music). Nobody has listened to any of it.
- **Open**: #427 (a lost life heard as music, a second thing to thin the stems, the river's sources over the cap, tsc over `tools/`, Holmenkollen's quiet snow), #428 for Lars (listen).

## Order 121: loose ends, and a lost life heard

Order 121 (`orders/121-loose-ends-and-a-lost-life.md`; ADR 0100 amended; #427 item 1 and the backlog's small items). Item 0's triage:
`tools/review/o121/before.md` (44 issues, 188 items, each item's state in the code and a verdict); after: `after.md`; scores: `aspects.md`.

- **A lost life heard as music** (`game/score/heard.ts`: `falling`, `fell`, `LEAD`, `lost`, `falls`; `stings.ts`: `FELL`, `fellOf`): the
  dip (`DIP`, 1.6 s under) lands on the piece's next beat with a fall of the motif's notes, A4 G4 F4 E4 D4 and the open fifth plucked low,
  on a layer of its own at the music's level, 9 dB under the lost life's own notes and sigh. It waits for its beat unless the screen's dark
  comes first: `alive/moments.ts` sets `lost.dark` at the beat's dark or a beat cut short, and the fall then comes at once. The fall's
  layer follows a card down (Game over). `?listen` has it; `tools/hear.ts --check` lays it over the loudest moment; `--minute lives=1
  dark=<steps>` plays the runs' lives and counts the falls on the beat and at the dark (`tools/hear/score.ts`, `lives`).
- **The backlog's small items**: each in `after.md` §2 with its commit, its test and whether its issue item is fully done.
- **Open**: what `before.md` names open and not picked; the lead closes and comments on the issues from `after.md` §7. Most falls come at the
  screen's dark rather than on the beat (40 % on it with the beat's own dark, 20 % with a press: `after.md` §2, `bin/fallsweep.ts` in
  the order's scratch): whether a fall off the grid sounds wrong is for Lars's ear (§6 names the next eighth as the change if it does).
- **Issues**: closed #143, #148, #237, #238, #285; commented on every issue with an item settled; #430 (the next sweep's list, `tools/review/` outside tsc, `shots.ts --dpr` with `--size`, the fall off the grid), #431 for Lars (listen and feel).

## Order 122: lighter frames

Order 122 (`orders/122-lighter-frames.md`; ADR 0101, ADR 0072 amended; the aspect map's T1; #248, #314 items 1 and 4). Item 0's timing
by drawer: `tools/review/o122/before.md`; after: `after.md`; scores: `aspects.md`.

- **Where a frame's time goes** can be seen again with the scratch lap patch (`~/.cache/claude-scratch-larshansen/o122/bin/lapon.py`,
  `lapoff.py`, `kitlap.patch`, `build.sh <tag> lap`, `lapdev.sh`, `laps.py`): `?debug&perf` then ends its line with each drawer's ms.
  It is not in the page.
- **Nordmarka's night** (`render/night.ts`): `drawNight` leaves out the lights wholly off the screen (`onScreen`, `culled`); a level's
  `lights` may give every light it has. Still the largest part of its frame (about 20 ms at its middle upright): every row is worked out
  and joined though rows away from the lights are the night's alone; a copy of `drawDark` in the app that reuses that row is the next
  cut (`after.md` §8).
- **Clean passes** (`pass` in `render/light.ts`, `clean` in `main.ts`'s `pass`): the far layers, the mid-ground and the street's
  backdrop are drawn on their own canvas, not copied from the kit's scratch. Nothing may draw on those canvases before their pass in a
  frame (ADR 0101).
- **Fewer fills**: same-coloured rectangles that never overlap may be one (Nordmarka's dawn ridges, Østensjøvannet's sun); see-through
  pieces are never copied (ADR 0036).
- **The key light** (`KEY` in `alive/props.ts`): a level's moon, sun, sky glow, their reflection, the encore's beams; drawn as a
  coloured soft light is, kept at rung 1. A new small glow stays `"soft"` (ADR 0072, "The key light").
- **Open**: the maze's own screens draw every frame (the viking page cannot see when its picture stands; `packages/maze` was hands off);
  Gamle Oslo's street backdrop (`brick`, `archWindow`, about 11 ms); Østensjøvannet's sun still about 10 ms of lights; #314 item 3.
- **Issues**: closed #248; commented on #314 (items 1 and 4) and #180; #433 (what is still heavy, what rung 1 drops next, the drawer timing into `tools/`), #434 for Lars (a phone at Nordmarka, the moon at step 1).

## Order 123: the next sweep

Order 123 (`orders/123-the-next-sweep.md`; no ADR: no decision made or reversed; #430's list, #430 items 2 and 3, #433 item 7). Item 1's
check: `tools/review/o123/before.md` (25 items, all still open); after: `after.md`; scores: `aspects.md`.

- **A pad on the broken step's card** (`alive/padpause.ts`: `stuck`, `broke`; `main.ts`'s `cardUp` marks the card `broken`): read by
  frames, as the pause card is, since a broken game takes no step. Every card of the game's now has a pad's hand.
- **The worker keeps no tool's files** (`home/plugin.ts`, `forPlayers`): what only `?debug` and `?listen` load (44.5 kB gzipped) is
  fetched from the network when asked; a new chunk reached only through those pages is left out by itself.
- **Small things**: f and j kerned (`render/letters.ts`, `KERN`); the plough's cough in the frost white; a PNG tab icon before the SVG
  one; `?debug&kept=`, `&card&ms=` (a card's best by key), `&x=` on a carried ground (Korketrekkeren's run); the foreground's rule is
  24 px; `edgePath` waits for words over the picture; the ledge's float bound held by a test in the viking suite.
- **Tools**: `tools/laps.ts` (where a frame's time goes, drawer by drawer: a lapped build into a folder, the tree written back; `--table`);
  `tools/shots.ts` says the ratio is the page's and the pictures are in CSS pixels; `tools/tsconfig.json` says why `review/` is out;
  `tools/review/rhythm.ts` prints columns low to high.
- **Open**: #144 item 1 measured (a card's bar 204.3 px at 360 upright) and its mend proposed; #384 item 7 pictured for an eye; the
  rest of #430's list in `after.md` §1 (not reached or left, each with why).
- **Issues**: commented on #406, #144, #352, #363, #384 (item 7 kept by the lead: the empty hearts over Game over on its side), #395, #357, #309, #276, #318, #418, #314, #430 and #433; #436 (the plough's blows in the page's run against Bun's, the rest of #430's list, a test that fails near a whole minute of the wall clock), #437 for Lars (the plough's cough, the tab icon in Safari).
- **The lead changes**: order 123 was the last round of the Opus 5.5 lead (11 to 23 December). The loop's prompt and how to restart it are in `handbook/playbook.md`, section 7.

## Order 124: light that falls

Order 124 (`orders/124-light-that-falls.md`; [ADR 0102](../adr/0102-light-that-falls.md), amends 0046 and 0054; the aspect map's V3). Before:
`tools/review/o124/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **What it is**: in eleven places the sun, the moon, the lamps and the windows lie on what stands in them: Langkaia (its four hours), Akershus,
  Rådhuset, Slottet, Holmenkollen, Akerselva, Ekeberg, Bygdøy, Vigelandsparken, Korketrekkeren, Bjørvika. Nordmarka, Stortinget,
  Østensjøvannet, Gamle Oslo, Gamlebyen, the encore, the map and the mound are untouched, to the pixel.
- **Where it lives**: the engine `alive/falling.ts` (in feel's file, not the first script), Langkaia's light `alive/falls.ts`, every other
  place's at the foot of its own file (`FALLS`), the type `Fall` in `levels/types.ts`. Three calls in `render` (`fall(0)`, `(1)`, `(2)` in
  `main.ts`), `dress` round each layer's pass and `onHim`, `inWet` in feel's `him`. The kit has one new hook, `FINISH` in `kept.ts`: nothing
  unless a page sets it, and only this page does.
- **Off**: `?debug&nolight`, or `falling.on = false`: the pictures of before, byte for byte. One place: take `falls: FALLS` out of its level.
- **Held by**: `alive/falling.test.ts` (what a place lays is what its `most` says; off is off; still with reduced motion; no fast turn; under
  four megapixels) and `render/palette.test.ts` ("light and shade that fall are never a role's colour").
- **How to light a place, or change one**: DESIGN's "Light that falls". What each has: COLOUR's table.
- **#436 item 3**: `render/light.test.ts` has a clock of its own; it failed when the suite reached it near a whole minute.
- **Issues**: #439 (the seven places without it, the cost on its side at Akerselva and Ekeberg, the weakest thing in each place, the gold medallion brown after dusk at rungs 1 and 0), #440 for Lars (five looks), #441 (one-frame stalls at first sight, older than this order: next); #436 commented.

## Order 125: no stall at first sight

Order 125 (`orders/125-no-stall-at-first-sight.md`; [ADR 0103](../adr/0103-made-as-it-comes-into-view.md), amends 0036; the aspect map's T1; #441).
Before: `tools/review/o125/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **What it is**: the first time a large thing comes into view no longer holds the picture. Pieces wider than 32 columns are made in strips as
  the view reaches them, and what is made is worked out with less work. No picture changed and nothing the game does.
- **Where it lives**: strips in `custom` and `drawProp` (`alive/ground.ts`), stretches of a painter in `made` (`alive/props.ts`), their light in
  `finishPart` and the wide sheets in `need` (`alive/falling.ts`), pixels written in `alive/pixels.ts`, the water's textures in `alive/depth.ts`.
  Two new hooks in the kit that only this page sets: `STONEWORK`, `MIXED` (`pixelkit/src/paint.ts`).
- **Held by**: `game/making.test.ts` (no frame of any route makes more than its share, counted, not timed; every piece the same however it is
  asked for). **Measured by**: `tools/first.ts`.
- **For a level's author**: DESIGN's "Large things that cost little".
- **The shot that was nowhere** (the lead's mend, in the same PR): a thrower with `lead` aims where he will be; at just the shot's own speed
  (`SHOT.fast`, 2, which is the snappy body's full run) or faster and above or below it, the aim was not a number, and drawing the shot stopped
  the game at Bjørvika and Østensjøvannet, and now and then at Gamlebyen (its archers aim so too; found while order 126 was reviewed: 5 of its 120 random
  runs changed with the mend). `stepEnemies` (`game/enemies.ts`) now always aims somewhere; `game/shots.test.ts`.
- **Issues**: #443 (what is left), #444 for Lars (a run at Akershus on a phone); #441 done.

## Order 126: light in the dark

Order 126 (`orders/126-light-in-the-dark.md`; [ADR 0104](../adr/0104-the-dark-has-a-shape.md), amends 0054 and 0072; the aspect map's V3).
Before: `tools/review/o126/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **What it is**: the seven dark places have a light of their own: Nordmarka, Gamle Oslo, Stortinget, Gamlebyen, Østensjøvannet, the encore and
  the line map. The dark is made of what stands there; a lamp is told by what it touches; three places end in a sun that comes up over two
  seconds or more and lies on the ground. Nothing the game does changed.
- **Where it lives**: each place's `FALLS` at the foot of its own file (the map's in `levels/kartArt.ts`, handed to `kartDef` with its look);
  the shaped dark and the headlamp in `alive/dark.ts`; cones, pools, snow in a lamp, mist and moonlit ground in `alive/lamplight.ts`. With
  `?debug&nolight` each place is drawn the old way, whose code is kept beside the new.
- **What he takes, at every rung**: `ownLight` (`alive/things.ts`) or `KEY`, never the kit's `soft` or `pool`, which rungs 1 and 0 drop.
- **Held by**: `render/palette.test.ts` (every colour laid, the encore's and the map's too), `alive/falling.test.ts` and `game/making.test.ts` (both
  now walk the encore and the line map), `alive/takes.test.ts` (nothing read by its colour lit by a light the ladder drops), `alive/dark.test.ts`
  (no box laid the wrong way round where an edge comes into the lamp's reach), `render/night.test.ts` (the lane's dark still with reduced motion).
- **At first sight**: `tools/first.ts` over the six routes; the way into these places costs 10 to 100 ms more than before the order, once
  (`after.md`, 10 and 12). What a sheet asks of a column is asked once (`byColumn`), and a level's kept sheets outlive a walk to the map.
- **Issues**: #446 (what is left), #447 for Lars (five looks on a phone); #439 items 1 and 5 done.

## Order 127: the map knows the day

Order 127 (`orders/127-the-map-knows-the-day.md`; [ADR 0105](../adr/0105-the-map-keeps-the-calendar.md), amends 0072; the aspect map's W2 and Q1).
Before: `tools/review/o127/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **What it is**: the line map keeps five days of the year by Oslo's clock: winter, jul, New Year's night, 17 May, midsummer's eve. No level
  does. On any other day the map is as it was, to the pixel.
- **Where it lives**: what day it is in `alive/calendar.ts` (`dayOf`), what it looks like in `levels/kartDays.ts` (in the map's own file, not in the
  first script), the rockets in `alive/rockets.ts`. `KEPT` in `kartDays.ts` has a switch for each day.
- **To look at one**: `?debug&date=2026-12-31T23:58#kart`, in Oslo's time.
- **How it rests**: with a rocket in the air the map draws thirty times a second, otherwise fifteen as before (`render/light.ts`).
- **Held by**: `alive/calendar.test.ts` (the first and the last minute of every span), `alive/rockets.test.ts` (fair to the eyes over the whole night),
  `render/palette.test.ts` (every colour of every day, and what is laid on winter's water), and the map on its days in `falling.test.ts`,
  `making.test.ts` and `reduced.test.ts`. They take their days from `MAP_DAYS` (`render/fields.ts`).
- **On a weak phone** (rung 2 and under) the far layers are kept from frame to frame, and the map's `air` stops there: what is drawn in the sky goes
  before that line, or it blinks (`falling.test.ts` holds it on the map's days).
- **Issues**: #450 (what is left), #451 (pictures taken with `quality=`), #452 for Lars (five looks on a phone).

## Order 128: the glamour starts at the quay

Order 128 (`orders/128-the-glamour-starts-at-the-quay.md`; [ADR 0106](../adr/0106-loki-is-seen-early.md), amends 0052; W1, Q1, S4, S5; #451).
Before: `tools/review/o128/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **The view stands where it will stand** (#451): `camera()` in `main.ts` puts the bar and the pad in their places before it puts the view in its own.
  On a phone every start was off: upright 68 to 70 CSS px (Langkaia 45), on its side 15 to 116 (Langkaia none). Held by `render/stands.test.ts`.
  Pictures of a phone from before this differ by that much.
- **Loki at Langkaia, once**: DESIGN.md, "Loki, seen from afar", says where it lives. `?debug&glamour&level=langkaia` shows it at any time; no other debug
  address does, so every tool and test sees the level as it was.
- **The level's name and the sign at the roof's foot wait** until he has gone (`holds` in `alive/quay.ts`, asked twice in `main.ts`).
- **Not done**: the two far glimpses (Slottet's balcony, a crane at Bjørvika).
- **Issues**: #454 (what is left), #455 for Lars (three questions). #451 is done.

## Order 129: he has dressed the city up

Order 129 (`orders/129-he-has-dressed-the-city-up.md`; [ADR 0107](../adr/0107-he-has-dressed-the-city-up.md), amends 0050 and 0051; Q1, W2, S4, P5).
Before: `tools/review/o129/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **What it is**: DESIGN.md, "He has dressed the city up", says where it lives and how to dress a landmark in another level.
- **Where**: every flag of Langkaia, Akershus and Rådhuset; the pieces that already stood in all sixteen levels follow the same rule. **Not done**: Slottet's balcony (#454).
- **`&undressed`** gives the scenery as it was before. Use it to compare with pictures from before this order.
- **The heart sign at Langkaia** stands three columns further on when the city is dressed (`dressed` in `PLACES`): the bollard has its old place.
- **Not wholly met**: contrast (39 looks of 9,840 more than 5 lower than on main, 9 newly under 25, no enemy among them; weakest at Akershus on its side), and the frame's cost by night on its side (1.06 and 1.13 ms, limit 1.0).
- **A fault that was live, mended here** (`alive/death.ts`, a commit of its own): where the far layers are kept from frame to frame (rung 2 and under, a slow phone), the street went
  see-through, its ledges too, for about half a second after a stomp.
- **Issues**: #457 (what is left), #458 for Lars.
- **What the game should feel like** is written down since this order's review: [ADR 0108](../adr/0108-what-it-should-feel-like.md), three promises, which every order from 130 answers to.

## Order 130: one step closer

Order 130 (`orders/130-one-step-closer.md`; [ADR 0109](../adr/0109-the-view-is-as-close-as-the-level-allows.md), amends 0066; V4, P6, V1).
Before: `tools/review/o130/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **What it is**: on an upright phone eight levels are drawn one whole step closer (180 art px at the least, 216 before). DESIGN.md, "As close as the level allows", says how a level earns it.
- **Which are not, and why**: the table in ADR 0109. Akershus is one of them (its brazier after the cannon), so the round's pair became Langkaia and Slottet.
- **`&wide`** gives any level the view and the camera from before this order. Use it to compare with older pictures.
- **The kit** has one opt-in more: `Stage.minWidth`, read at each `resize`. Only the viking page sets it.
- **A change to an enemy, a ledge or a sign in a closer level** is asked by `game/closer.test.ts` on fourteen screens. If it fails, look at the change first, then at the level's `down`, then take `closer` out.
- **Not wholly met**: `after.md`, "Not met".
- **Issues**: #460 (what is left), #461 for Lars.

## Order 131: he waves from the balcony

Order 131 (`orders/131-he-waves-from-the-balcony.md`; [ADR 0110](../adr/0110-he-may-be-nearly-caught.md), amends 0106; Q1, W2, S4, P5).
Before: `tools/review/o131/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **What it is**: Slottet and Holmenkollen are dressed up at every flag, as order 129 did the first three levels, and Loki himself is on the palace balcony once a visit. Eleven levels are left.
- **Where**: `levels/slottetHis.ts`, `levels/holmenkollenHis.ts`, `show/balcony.ts`. DESIGN.md, "He has dressed the city up", has what this round learnt about words, runners and the narrow screen.
- **The balcony is a show with its own clock** and is stepped as it is drawn. A still (`&auto&steps=<n>`) shows him waving wherever it lands, for he has not yet been seen: use a live page.
- **Nothing of his may flash as it comes off** (ADR 0098): `render/flash.test.ts` now measures every piece of all five levels at three sizes, with no exception. Two of order 129's, Langkaia's
  tower and Rådhuset's ship, were over the limit at 1280 x 800 from that order until this one; `soft` in the wardrobe is what mended them. The boa is the nearest to it (1,354 art px of 1,376).
- **`&undressed`** takes the balcony away too.
- **Slottet's heart sign** stands at column 207 when the city is dressed (66 before), where the last flag's ring finds it in view.
- **Not wholly met**: `after.md`, "Not met".
- **Issues**: #457 (what is left), #463 for Lars.

## Order 132: they have seen him

Order 132 (`orders/132-they-have-seen-him.md`; [ADR 0111](../adr/0111-what-an-enemy-shows-and-what-it-does.md); P4, V6, P5).
Before: `tools/review/o132/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **What it is**: 23 looks, 128 of the 182 enemies in the sixteen levels, look at him as he comes and after him as he goes, start once, flinch when one beside them is stomped, and are pleased when they have hit him.
- **Where**: `alive/notice.ts` (who has noticed what, and how a pose is chosen), each look's `Poses` beside its frames (`alive/foes.ts`, `render/looks.ts`, the levels' files). DESIGN.md, "They have seen him", says how
  to draw one.
- **The rules never read any of it.** If you want an enemy to act on seeing him, that is #448 and Lars's to decide, and it needs a tell of its own.
- **`noteNotice` must run after every step of the rules**, not every drawing: a page that steps twice between two pictures would miss who hit him.
- **`&unseen`** (under `?debug`) draws every enemy as before. Use it to compare with pictures from before this order.
- **To see one moment**: `posed.as` in `notice.ts` makes every enemy show the same one, for sheets and tests.
- **Not wholly met, and who is not drawn yet**: `after.md`.
- **Issues**: #465 (what is left), #466 for Lars, #448 for what they may do.

## Order 133: the mills weave for him

Order 133 (`orders/133-the-mills-weave-for-him.md`; [ADR 0112](../adr/0112-each-level-dressed-by-one-idea.md), amends 0107; Q1, W2, S4, P5).
Before: `tools/review/o133/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **What it is**: Akerselva and Stortinget are dressed up at every flag, each by one idea of its own. Down the river the mills weave leopard cloth, more of it at every flag, until it is a gown as large as a factory; under
  Stortinget every sign says LOKI. Nine levels are left.
- **Where**: `levels/akerselvaHis.ts`, `levels/stortingetHis.ts`. DESIGN.md, "He has dressed the city up", has what this round learnt about cloth.
- **The cat** is at the first flag and at the last. It is the same cat, and the yarn it keeps is the one thing of his that stays.
- **The band's small names** at Stortinget (`renamed`) are his until the flag they belong to. The boards with the trains' times are not touched (ADR 0044).
- **The departure board hangs beside the map** at the third flag; do not move the map to the right.
- **Not wholly met**: `after.md`, "Not met".
- **Issues**: #457 (what is left, and the levels not dressed yet), #468 for Lars.

## Order 134: something to play while he waits

Order 134 (`orders/134-something-to-play-while-he-waits.md`; [ADR 0113](../adr/0113-something-to-play-with.md); S4, P5, A1, S2).
Before: `tools/review/o134/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **What it is**: ten rows, 43 things, along the rides of Holmenkollen (cowbells), Akerselva (bobbins), Stortinget (a railway's tell-tales) and Rådhuset (glass floats, enamel mugs). Each sounds a note as his body comes to it.
  Standing still he is carried through the theme; with his feet he plays it. Nothing is won.
- **Where**: `alive/chimes.ts` (the kit: sounds, the step, the drawing), `levels/<level>Chimes.ts` (the rows). DESIGN.md, "Something to play with", says how to add one and how to space a ride.
- **The rules never read any of it**, and `stepChimes` must run after every step of the rules, not every drawing.
- **If a carrier, a coin, a flag or an enemy moves in these four levels**, `alive/chimes.test.ts` says which thing is now in the wrong place, and why. Move the thing, not the test.
- **No jump on what moves sideways**: a body in the air does not keep the speed of what it left. If that rule is ever changed in the kit, the rides can be given a second row over his head.
- **A new level file beside a level** (`<level>Chimes.ts`, as `<level>His.ts`) must match `LEVEL` in `vite.config.ts`, or it lands in the first script.
- **`&unplayed`** (under `?debug`) leaves it all out, drawn and heard.
- **Not wholly met**: `after.md`, "Not met".
- **Issues**: #470 (what is left, Rådhuset first), #472 for Lars, and #471 (a jump off a moving carrier), also his.

## Order 135: read it while you run

Order 135 (`orders/135-read-it-while-you-run.md`; [ADR 0114](../adr/0114-where-words-stand-while-he-plays.md); V4, I1, S5, P6).
Before: `tools/review/o135/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **What it is**: a sign's words stand still on the screen while he plays on: in the sky under the bar, on a phone on its side at the foot between the thumbs. Never over him or anything he needs, up as long as they take to read, one voice at a
  time. No word, rule or level is changed.
- **Where**: `render/read.ts` (where, how long, whose turn; pure), `feel.read` and `telltale` in `render/feel.ts` (asked and drawn), `tell` in `render/lettering.ts` (the plate and its tail), one line in `main.ts`. Order 75's `linger`, `lingering`
  and `standsClear` are gone.
- **The table of who gives way to whom**: DESIGN.md, "Who has the words". Anything new that speaks gets a row there first.
- **If a level, a sign or a camera moves**, `render/read.test.ts` says which sign's words now lie over what, on which screen. Try the sign in `LOW` or `HIGH`; then move the sign; only then an exception, with its reason.
- **`READ=1 bun test src/render/read.test.ts`** walks thirteen screens and both bodies and prints every sign. `PLANT=deaf` must fail.
- **`render/read` is in feel's list in `vite.config.ts`**, or it lands in the first script.
- **`__game.words()`** (under `?debug`) says where a sign's words are, for a tool that counts what they cover.
- **Not wholly met**: `after.md`, "Not met".
- **Issues**: #474 (what is left, Langkaia's first signs first), and #475 for Lars.

## Order 136: he has dressed the northern lights

Order 136 (`orders/136-he-has-dressed-the-northern-lights.md`; [ADR 0115](../adr/0115-the-sky-may-be-dressed-too.md); V1, V3, Q1, W2, S4; S5 and V4 for its first part).
Before: `tools/review/o136/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **What it is**: over Gamle Oslo the northern lights are Loki's head, and each flag lets go of a part of it, until the real ones stand there. At Ekeberg everything on the hill screams as for a star, a spruce first and the whole wood last;
  at the last flag he himself turns round, and it is he who screams. Nordmarka is the only level of line 1 not dressed yet.
- **Where**: `levels/nabolagetHis.ts`, `levels/ekebergHis.ts`, `show/railing.ts`; `Overhead` and `agesOver` in `alive/dressed.ts`; `LIGHTS` in `alive/upright.ts`; `heaven` in `render/feel.ts`. How it is made: DESIGN.md, "He has dressed the city up".
- **While the plough is awake the sky stands still**, and the fifth flag's part is finished after the fight. Held by `levels/nabolagetHis.test.ts`.
- **What holds it**: `levels/nabolagetHis.test.ts` (nothing of his left after the last flag, no invader's colour, one part at a time), `levels/ekebergHis.test.ts`, `alive/dressed.test.ts`, and `render/flash.test.ts` ("what hangs over the whole place").
- **Its first part**: Langkaia's first sign is up on the Opera's roof and the LOKI board a little further along, so the raft's words come before the raft for somebody who runs along the quay; the scarf at Langkaia's first flag and
  Rådhuset's no longer blow across the jump and the bells; the white frame is only round the bell he waits for.
- **Not wholly met**: `after.md`, "Not met".
- **Issues**: #477 (what is left, coins seen edge on first), and #478 for Lars.

## Order 137: he is afraid of the dark

Order 137 (`orders/137-he-is-afraid-of-the-dark.md`; [ADR 0116](../adr/0116-the-darks-own-light.md); Q1, W2, V3, S4; V4 and S5 for its first part).
Before: `tools/review/o137/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **Nordmarka**: Loki has hung night-lights with his hair and his shades all through the forest. At each flag they go out, it is quite dark for a moment, and the dark's own light comes up, a little more each time: glow-worms, foxfire, stars in the
  marsh, fireflies, shining night clouds, an owl. `levels/nordmarkaHis.ts`.
- **None of it lights anything he needs**: `levels/nordmarkaHis.test.ts` lays every pixel against what he looks for. Move a coin, an enemy or a ledge there, and it says what now hangs over it.
- **While the troll is awake the dark holds its breath** (`still`), and the dawn is as it was.
- **Bygdøy**: the museums have a new exhibition, him, and under each piece is what the place really keeps. `levels/bygdoyHis.ts`. **Nothing of his is on the Oseberg ship**, at any step: `levels/bygdoyHis.test.ts`.
- **Every level of line 1 is dressed now,** and one of line 2.
- **Its first part**: a skilling is a coin all the way round (`SKILLING` in `alive/things.ts`); a sign with `warns` goes before one that only tells (nine of 58; DESIGN.md, "Who has the words"); at Gamle Oslo the card waits until he has seen the sky he won
  (five seconds, or a tap).
- **The kit's moon leapt a hundred pixels at every jump** in Nordmarka upright. Not any more, but with `&undressed` it does as before.
- **Not wholly met**: `after.md`, "Not met".
- **Issues**: #480 (what is left, coins outside the lamp first), and #481 for Lars.

## Order 138: only when it moves

Order 138 (`orders/138-only-when-it-moves.md`; [ADR 0117](../adr/0117-what-is-far-away-stands-still.md), which amends 0063; V5, P6, T1, V6).
Before: `tools/review/o138/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **What is far away stands still when he jumps.** Upright the hills, the sun and whole towns went up with him in eleven levels of sixteen, and had for sixty orders. They are placed by the height he *stands* at now: `stand` in `alive/rise.ts`, once a
  frame, in the frame's `View` as `stands`; asked for with `standsAt` and `farDown` in `render/farpass.ts`. **Never draw anything far away by `him.y`.** `render/still.test.ts` holds it, every level and the encore.
- **Far layers no longer shiver** while the camera goes up or down: `render/glide.ts` moves each canvas by what is left of its own row. A level whose layer rises by a sum of its own says what it hangs on (`Art.hangs`).
- **The camera follows as it did; what it is given does not jump** (`floorAt`, `threats`, `movedBy`, `seated`, `setOut`). A threat is seen as early as before or earlier, but for one step in Korketrekkeren.
- **The moon, the clouds and the lamps in the wood come and go by degrees** (`alive/comes.ts`).
- **Motion has a tool.** `bun tools/motion.ts <dist>` in `apps/viking` plays the whole game both ways up and lists what moves as it should not (the playbook, "Measure what moves"). Run it before and after anything that touches a layer or the camera.
- **A still picture is what it was,** to the pixel.
- **Not wholly met, and what was found and left**: `after.md`.
- **Issues**: #483 (what is left), and #484 for Lars.

## Order 139: the band behind his back

Order 139 (`orders/139-the-band-behind-his-back.md`; [ADR 0118](../adr/0118-the-dressing-may-know-the-levels-own-rule.md), which amends 0107 and 0112; Q1, W2, S4, P5).
Before: `tools/review/o139/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **Vigelandsparken is dressed, all nine stretches and the wheel.** Every figure Loki got hold of is in his band: hair, shades and an instrument each. They play while nobody looks. As the viking comes near they are stone, one at a time, and one in four is caught at it. Behind him they go on.
- **At each flag they put it down, and one sees who they were:** a child on its father's shoulders under all that hair, a family with the small one swung between them, two back to back who turn round, whispering in a tree, a mother under a harp, somebody's first steps, two old ones with a stick each. They too move once, a little, when he
  has turned his back.
- **It is all in `levels/vigelandsparkenHis.ts`.** `heLooks` is given his place and which way he faces from the level's `Art.back`; `mood` says who plays. **The rules never read it.** The bridge's bronzes, five of the plateau's groups, the fountain's giants and the wheel are drawn there while his things are on (`inHisBand`), and by the level with `&undressed`.
- **Nobody may take them for the statues that walk.** `levels/vigelandsparkenHis.test.ts`: on the park's stone, never a step, never the red. Whoever adds one adds it to that test's list of names.
- **`alive/dressed.test.ts` has the park in it**, with two allowances of its own: its figures' feet are measured from the figures and not from the stone they stand on, and the harp and the Monolith are in view two thirds of a second before their flag, not a whole one.
- **Korketrekkeren is not begun.** The order says that a park that is very good and no snowball is a good round. The order's part 2 stands as it is written, for a round of its own.
- **Issues**: #486 (what is left), and #487 for Lars.

## Order 140: the snowball

Order 140 (`orders/140-the-snowball.md`; [ADR 0119](../adr/0119-the-dressing-may-come-along.md), which amends 0112 and 0118; Q1, W2, S4, P5; V4, S5).
Before: `tools/review/o140/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **Korketrekkeren is dressed, by one thing that comes along.** At the top stands Loki in snow. At the first flag his head comes off and rolls beside the run, below it; at every flag it takes his next thing (a banner, a row of small ones of him, a loudspeaker, a hot tub, a string of lamps) and is larger; at Midtstuen it stops, falls apart, and the small head
  lies on top with its shades askew. Each flag gives back a quiet evening.
- **It is all in `levels/korketrekkerenHis.ts`.** Its place, size and turning are reckoned from his `x` (`ballX`, `WAY`); nothing is remembered, and the rules never read it. The level draws it from `Art.front` (`drawSlope`), so that it lies over the slope and under the words.
- **Nobody may take it for a danger.** `levels/korketrekkerenHis.test.ts` walks the proved route with it, every step, both ways up: never on the run, never behind him, a sledger, a branch, a coin or the gap's edges. Whoever changes `WAY`, `SIZES` or what sticks out of it runs that test and `render/flash.test.ts` first.
- **The three sledgers look back**, and up as he goes over.
- **The hole under the far spruces is mended** (#363, item 1): the mirrored walk (`MIRROR=1`) is 34 of 34.
- **Seventeen edges in four levels** are drawn so that they are seen from the air: Nabolaget's chimney, terrace, tower and eaves; Holmenkollen's hole and the lip of its snow; the longship's gunwale; the ends of Ekeberg's grass. How: DESIGN.md, "An edge he can trust". What was looked at and left: `after.md`.
- **Issues**: #489 (what is left), and #490 for Lars.

## Order 141: Swan Lake

Order 141 (`orders/141-swan-lake.md`; [ADR 0120](../adr/0120-the-places-own-creatures-may-take-it.md), which amends 0111 and 0112; Q1, W2, S4, P5; S5).
Before: `tools/review/o141/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **Østensjøvannet is dressed, as a ballet with only Loki in it, and the birds who live there take it apart.** At each flag the ring wakes them: wigs to mallards, tutus to thrushes, the curtain to a flock, the scenery off the real sunrise. For the long crossing he dances on a raft himself, until two geese unwind his skirt. A piece is told how long the ring still needs to it (`soon`, `alive/dressed.ts`), so that who comes for it is on the way from the touch on. At the rune two great crested grebes rise
  breast to breast; there is no joke in that.
- **It is all in `levels/ostensjovannetHis.ts`.** How the birds are told from the ones that bite is the ADR's second point; the level's own words for danger (a glint, a ring on the water, a tremble, a white neck) are nowhere in it. `levels/ostensjovannetHis.test.ts` holds that he is seen over the crossing, that nothing is remembered, his beats, and reduced motion.
- **A stage is kept free** (`Stage`, `alive/midground.ts`): five stretches where the mid-ground and the layer between leave something out, only while the level is dressed.
- **The three swans show their three seconds** (`swanSees`), and are pleased when he has gone; **the three gulls follow him with their heads**. The rules' clocks are untouched. The swan's neck is joined to its body, also undressed.
- **Korketrekkeren's two seams in the snow are gone** (`drifted`, `open` in `alive/upright.ts`), and **on Slottet the crowd leaves the street open** round the manhole (`OPEN_STREET`).
- **The check for holes under the layers** (`render/depthcheck.ts`) sees straight-edged outlines too; the mirrored walk is part of every review.
- **Issues**: #492 (what is left), and #493 for Lars.

## Order 142: the statue in the harbour

Order 142 (`orders/142-the-statue-in-the-harbour.md`; [ADR 0121](../adr/0121-one-flag-in-two-places.md), which amends 0112; Q1, W2, S4, P5; S5; T1).
Before: `tools/review/o142/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **Bjørvika is dressed by one idea: the Statue of Liberty is being raised in the harbour, it is Loki, and it has come in parts.** At each flag a part on the site turns out to be something the site was missing, with the same shape: a boot is a lorry, a hand a digger's grab, a robe the scaffold's netting, a mirror a pane of glass, shades two cable drums, a crown its reinforcing bars, a wig a roof garden with two hives, an arm with a hair dryer a floodlight mast, and the head has a wreath round its brow. The statue itself stands before the sun from the first step and loses the same part a beat later.
- **It is all in `levels/bjorvikaHis.ts`** (`parts` for the pictures, `hisBjorvika` for the pieces, `farPix` and `farStatue` for the far one). How it is made: DESIGN.md, "Bjørvika: the statue in the harbour". `levels/bjorvikaHis.test.ts` holds how much each pair of shapes shares, that the far one loses one thing a flag, that he hangs out of reach, that nobody of the crew comes out of nothing, that a piece marks all it draws and no more, one wreath, and reduced motion.
- **Loki stands model for it on a pallet** over the whole traverse. The arm sinks, he looks whether anybody saw it, up it goes. His things hang on two thin pale cables, what the viking rides on one thick dark one.
- **The end has no joke:** the wreath round the last sun, four of the crew with a thermos, a ferry where the statue stood, and the tower's windows a row at a time.
- **The four riveters show whose turn it is** (`riveterFrameAt`, `levels/riveters.test.ts`): one has his arm up, the other looks after his bolt, digs in his bag and weighs the next. The rules' clock is untouched.
- **The lake's last minute** (#492): the morning's sheets are painted a strip a frame on the way there (`MORNING`), and with reduced motion the sun stands in the picture at the rune (`sunAcross`), in `levels/ostensjovannet.ts`.
- **One level is left to dress up** (#457): Gamlebyen.
- **What a level paints on the sky before its own things are made** asks for them itself (`farStatue`, as `drawSlope` in Korketrekkeren): else it is not in the first frame, nor in any picture taken with `&steps=N`.
- **Issues**: #495 (what is left), and #496 for Lars.

## Order 143: the fair in the ruins

Order 143 (`orders/143-the-fair-in-the-ruins.md`; [ADR 0122](../adr/0122-what-he-lights-a-flag-puts-out.md), which amends 0112 and 0115; Q1, W2, S4, P5; P4).
Before: `tools/review/o143/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **Gamlebyen is dressed by one idea: Loki has built a fair on the ruins, and it is night.** Each flag puts out one ride, and it turns out to be something the old town had, with the same shape: the gate is a stave church's portal, the bouncy castle a church, the carousel a horse mill, the big wheel a treadwheel crane, the shooting gallery shields along the town wall, the house of fun a hall, the roller coaster nothing but its own dark. The sky's glow goes with them, a seventh a flag, and the Milky Way comes.
- **It is all in `levels/gamlebyenHis.ts`** (`rides` for the pictures, `hisGamlebyen` for the seven pieces, `fairSky` for the sky, `morning` for the end), and `levels/gamlebyenHis.test.ts` holds it. How it is made: DESIGN.md, "Gamlebyen: the fair in the ruins".
- **Himself in the big wheel,** over the whole crossing of the water. He is at the top until the third flag and comes down past the viking after it, from the step and the flag alone. At the fourth flag he runs in the crane's treadwheel until he falls out.
- **Two of the coaster's humps are the sea serpent's own coils** (`fairCoil`), where they will be when it wakes. `serpentArt` draws them asleep only while the level is dressed.
- **The end has no joke:** the old town in the morning, turf roofs and straight smoke, somebody opening a shutter, a horse, and a child with the fair's one balloon.
- **All sixteen levels are dressed** (#457), and **every enemy with a face has seen him** (#465), but for those who have reasons not to (DESIGN.md, "Who has none, and why"). The last eight: the archers here, whose palms come up where no arrow can come, the slingers, the ring-throwers and the bat.
- **New in the engine, for the next one who needs them:** `Worn.shines` (drawn after the layer's tint), `hourOf()` and `standsNow()` in `alive/dressed.ts`, `Overhead.low`, `Midground.old` with its kind `turf`, `farther.stage`, `ripplesSoon` in `alive/falling.ts`, and the easel (`alive/easel.ts`). Each does nothing where it is not asked for.
- **Edges with something lit behind them have a seam** (`besideTheRides`, a list by hand). If a ride is moved, the list has to be gone through again with `bin/contrast6.ts`'s way of measuring (`after.md`, the lane).
- **Issues**: #498 (what is left), and #499 for Lars.

## Order 144: keep him moving

Order 144 (`orders/144-keep-him-moving.md`; [ADR 0123](../adr/0123-a-trial-behind-an-address.md), [ADR 0124](../adr/0124-the-map-shows-where-the-gold-is.md); P3, S2, S4; S6, S1).
Before: `tools/review/o144/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **Lars said yes to both on 29 December, and order 148 put them into the game** (below). The address `try=` and `radhusetTry.ts` are gone. What follows is how it was while it waited.
- **Rådhuset was a trial behind an address:** a jump kept the speed of what it left, and the rides came to him. The live game's rules had not changed: without the word the 51 run files, the maze's runs and the ghosts were byte for byte as before.
- **The way through takes 47 s instead of 73,** and he stands still for 19 % of it instead of 47. The careless player loses as many hearts as before and has to try again a fourth as often.
- **The jump is the kit's `Feel.keep`** (`packages/pixelkit/src/keep.ts`). No body asks for it but the trial's.
- **The rides are `levels/radhusetTry.ts`,** and there is one trick in it: a thing that waits is a thing whose `offset` goes down by one each step. So the drawing, the warnings and the rules ask as they always did. DESIGN.md, "Keeping him moving: a trial".
- **What a yes to the jump costs** is counted for every level (`after.md`): three proved ways have to be timed anew (Akerselva, Stortinget, Nabolaget), hearts move by less than four tenths in any level, both ways, and no coin gets out of reach.
- **After the answer the trial goes away,** whichever it is: ADR 0123, point 5, has the list of files.
- **The line's map shows where the gold is** (`levels/kartGold.ts`), live for everybody: by each cleared station the bracteate he found, or a dashed empty ring. What he brings back falls into its ring while he looks, once.
- **Issues**: #501 (what is left, and what a yes would mean). The answer to the trial belongs on #448 and #471.

## Order 145: as light as before

Order 145 (`orders/145-as-light-as-before.md`; [ADR 0125](../adr/0125-a-levels-own-pictures-go.md), [ADR 0126](../adr/0126-a-canvas-knows-where-it-is-drawn-on.md); T1, T4).
Before: `tools/review/o145/before.md`; after, with every number: `after.md`; scores: `aspects.md`. No picture changed and nothing the game does.

- **A page lasts an evening.** Everything painted stands on a `Shelf` (`alive/shelf.ts`), and what was asked for in neither of the last two levels goes when he comes into the next. After all seventeen the page holds 20.4 megapixels of canvas, not 50.3, and it no longer grows.
- **If you keep canvases of your own, keep them on a `Shelf`,** and ask for a piece by its name each time you draw it. `alive/shelf.test.ts` names the file that does not.
- **A canvas knows where it is drawn on** (`alive/drawnon.ts`), so haze, tint and copies go no further than that, and what falls beside the view is not drawn. You need do nothing for it. A stroke, a path or a line of text on a watched layer counts as the whole of it. The two farthest layers (0.12, 0.2) are not watched: noting thousands of columns cost more there than it saved.
- **What it came to:** 26.3 ms a frame upright on the mean of all levels (main 29.1, before the dressing 29.3), 26.7 on its side (28.2, 26.9). **Not met:** the mean on its side in Ekeberg, Stortinget, Holmenkollen and Bygdøy; the slowest twentieth in four levels upright and nine on its side; and the frames that hold because something is made in them, which nobody worked on (56 upright, each named in `after.md`).
- **For a level's author**: DESIGN's "Large things that cost little", all of it in one place (orders 125, 143 and 145).
- **Measured by**: `tools/first.ts`, which has two new ways: `--runs --laps` (a build by `tools/laps.ts`: each frame by drawer) and `--evening` (what one page holds after every level).
- **Gamle Oslo's sky is made in the time a frame has over,** so two runs of the same build may differ there for some steps after a flag. To compare pictures along its route, hold the clock still (`performance.now`).
- **The routes' tests ask that every number in the play is a number** (`numberless` in `game/bot.ts`; #443, item 5).
- **Two things of the lead's went with it.** The sound's choice is heard under the pause card (ADR 0127, #502). And a player that has never been here
  (`apps/viking/tools/player/`, asked for by Lars): a Claude that sees only the phone's screen, with hands as late as a person's, plays a level and says what it did not understand.
- **Issues**: #505 (what is left). #502 stays open until Lars has heard the music on his phone.

## Order 146: easy to see

Order 146 (`orders/146-easy-to-see.md`; [ADR 0128](../adr/0128-easy-to-see.md); V4; #133, #129, #130, #142).
Before: `tools/review/o146/before.md`; after, with every number: `after.md`; scores: `aspects.md`. He stands, jumps and is hit where he was, but for one kid of Holmenkollen's.

- **Everything he can stand on has an edge**: two light rows over two dark, closed at open ends. In the paint's yellow on what hangs, floats or moves; in the level's own light (`edge` in its art) on ground, roofs, walls, quays and slopes. Drawn in one place, `alive/ground.ts`, from the map. DESIGN, "What he can stand on has an edge".
- **If you draw a backdrop**, run `bun test src/render/easy.test.ts` before and after (five seconds, every level). If it fails, quieten the band behind the lane and leave the edge alone. The rule, with what to do: the handbook's playbook, 8.
- **Draw no top line of your own in a level.** What lies over the first four rows is laid under the edge. A top that is no tile asks for it by `edgeAlong`.
- **The edge is laid once more after the falling light** (`edgesAgain`), and a little over a level's own dark. Something new that is laid over the ground late in the frame must come before that, or it takes the edge away.
- **What is about to vanish crumbles** (`standTop`, "gives"); no white frame, nowhere.
- **What only looks like a floor** is the worse fault. Mended: Slottet's digs and its pond, the pale bands in the water, Korketrekkeren's low boughs, Rådhuset's dotted line. Left, in `after.md`: among others Bjørvika's riveters' beam.
- **A jump does not move the view on its side either** (`held` in `game/frame.ts`; `game/jump-still.test.ts`): the room the thumbs need under him was let go as he rose and taken back as he fell. Upright it never moved.
- **Holmenkollen's kid under the jump throws** (#129): a slope stops a shot only where the shot comes down on it from over it. `game/faults.test.ts` is gone, for it held nothing else.
- **Issues**: #508 (what is left). #129, #130 and #142 are done; #133 stays open for its other half.

## Order 153: the right answer

Order 153 (`orders/153-the-right-answer.md`; [ADR 0143](../adr/0143-the-right-word-once.md), [ADR 0144](../adr/0144-how-a-page-is-come-to-and-left.md), [ADR 0145](../adr/0145-the-rune-that-does-not-help.md)).
Before: `tools/review/o153/before.md`; after, with every number and every reader's and newcomer's answer: `after.md`; what each aspect did: `aspects.md`. How it is made: DESIGN, "The right word, once".

- **The page is in the game.** The first time somebody comes to the last flag on Ekeberg the raven calls «Vindr.», and «Váfuðr.» comes back out of the wind. He is off before it is over. At the end of the deck a chair stands with a small black bird in it, and there the page of still pictures opens over the level by itself.
- **It happens once,** and is laid over the level: no tile, coin or count is another. The scene is `raven/once.ts`; the level's own places for it are `ONCE` in `levels/ekeberg.ts`. **Taking `ekeberg` out of `TALKS` in `raven/story.ts` takes all of it out.**
- **It is told when the rune is taken.** Whoever goes before that has it to come, whole.
- **The page over the level** (`page/over.ts`) is painted in a worker while he plays. A press turns, Back turns back, Escape leaves. From the hand on nothing is heard.
- **Afterwards the wind has stopped,** in the rules too. The rune has its one note and no cheer, the lights of the places he has been come on one by one, and the card says the name of the place.
- **The raven has seven places on the way there,** from the tram stop's sign to the last flag. At the fourth flag he looks out at the town a little too long. He does not call at the first flag here.
- **Quiet signs:** Skulpturparken and the view.
- **The page's pictures lie on dark paper** out to the edge of the screen now (`page/paper.ts`, #513).
- **Addresses:** in `handbook/for-lars.md`. `&cleared=before` is new: every place before the level counts as cleared. `?debug&talk&still&level=ekeberg` begins where the page has just closed.
- **At the review:** a small mark comes on the first picture after four seconds (`TELLS` in `page/turning.ts`), and Loki is gone from his roof when the page closes, whichever way one came.
- **Next:** the lane in Gamle Oslo. What it needs from here is in `after.md`, section 9. What it left: #523.

## Order 154: again

Order 154 (`orders/154-again.md`; [ADR 0146](../adr/0146-the-feather-in-his-belt.md), [ADR 0147](../adr/0147-the-talk-that-stops-him.md), [ADR 0148](../adr/0148-a-sky-without-a-mouth.md)).
Before: `tools/review/o154/before.md`; after, with every number and every reader's and newcomer's answer: `after.md`; what each aspect did: `aspects.md`. How it is made: DESIGN, "Again, once".

- **The first time somebody comes to Gamle Oslo from Ekeberg it is quiet.** No raven on the flags, nobody calls, one voice of the music, snow, and Loki's head in the sky without its mouth.
- **In the lane behind the church he is stopped in the middle of a step,** just past the first gravestone. Nobody speaks. Then somebody does, and the talk of order 147's page is up over the level (`page/over.ts`, `page/pages.ts`). A press turns a line; a way pressed anew walks on.
- **Then the raven is there again:** off the gravestone, low past the viking, and on to the next flag. He has his places in this level from then on, six flags, and calls from none. The music comes back with him, a voice at a time.
- **It is told when the talk is over,** and laid over the level: no tile, coin or count is another. Whoever has not been told of Ekeberg has the level as it was. **Taking `nabolaget` out of `TALKS` in `raven/story.ts` takes it out.**
- **From Ekeberg on he has a feather in his belt,** in every level (`quilled` in `alive/him.ts`). It does not stir till the story is over (order 157). `?debug` shows it only with `&quill` (`&feather` is the second jump), or where the address has come that far in the story.
- **Words:** the two endings in `game/story.ts` say that somebody is missing. The map's sign by Langkaia says so too to whoever has been told, in the four lines it had.
- **Quiet signs:** the church and Kruttverket.
- **Addresses:** in `handbook/for-lars.md`. `&talk&level=nabolaget` counts Ekeberg as told.
- **At the review, on Ekeberg:** from the flag till the word has gone nobody else has the words, and a quiet sign shows no dots while the raven has them. The height of the view goes by where the viking is, not by how far it looks on for the raven (`floor` in `render/feel.ts`).
- **Next:** Bygdøy. What it needs from here is in `after.md`, section 12. What it left: #525.

## Order 155: it usually works

Order 155 (`orders/155-it-usually-works.md`; [ADR 0149](../adr/0149-the-last-call.md), [ADR 0150](../adr/0150-the-answer-is-somebodys.md), [ADR 0151](../adr/0151-a-board-on-the-bench.md), [ADR 0152](../adr/0152-two-talks-in-one-level.md)).
Before: `tools/review/o155/before.md`; after, with every number and every reader's and newcomer's answer: `after.md`; what each aspect did: `aspects.md`. How it is made: DESIGN, "Line 2: he does not call".

- **The raven is on Bygdøy, Vigelandsparken and Korketrekkeren,** seven places in each, for whoever has been told of Gamle Oslo. He calls from no flag there (`quiet` in a level's `ravens`) and no longer looks when a crow is stomped.
- **By the ship from the grave, on Bygdøy, he calls for the last time:** down by the viking's belt, into the feather. One picture in place of the two faces (`raven/near.ts`), two and a half seconds of nothing that no press makes shorter, and then his two lines. Whoever stops there for a third of a second has it, and a press that was on its way before the picture came does not shut it (`UNSEEN` in `raven/talk.ts`). After that he calls from no first flag on line 1 either (`calledOut` in `raven/story.ts`).
- **Two talks in one level:** `bygdoy` and `bygdoy/bench` (ADR 0152). At the rune only the level's own is said.
- **Two short ones:** in the bronze tree over the bench in Vigelandsparken, and on the nose of the sledge on Korketrekkeren.
- **Three new words for a place of his:** `soon`, `far`, `slips` (ADR 0152).
- **At Ekeberg «Váfuðr.» is somebody's:** it stands in a balloon as thin as air, whose tail goes out of the picture to the right (`raven/wind.ts`).
- **On all seven benches of line 2 lies a game somebody has left** (`alive/rests.ts`). The viking rests there as ever, and sits on the ground with his back against the end of the bench. The rules know nothing of it.
- **Quiet signs:** Bygdøy, Fram, Vigelandsparken, the Angry Boy, Midtstuen. The Oseberg ship's speaks: the raven's talk there stands on it.
- **To take a talk out:** its word out of `TALKS` in `raven/story.ts`. To take him out of a level: `ravens` out of the level. The boards: `boarded` to `() => false`.
- **Addresses:** in `handbook/for-lars.md`. `?debug&talk&level=<one of the three>` counts all before the level as told.
- **At the review:** whoever presses in the silence is looked at (`hushes`, `HUSH` in `raven/acts.ts`), and Enter turns a line in every talk.
- **Next:** Østensjøvannet, Bjørvika and Gamlebyen, which have their boards and nothing else. What they need from here is in `after.md`, section 11. What it left: #527.

## Order 156: and who would have fetched me

Order 156 (`orders/156-and-who-would-have-fetched-me.md`; [ADR 0153](../adr/0153-the-button-says-what-it-does.md), [ADR 0154](../adr/0154-silences-on-line-2.md), [ADR 0155](../adr/0155-in-the-middle-of-a-sentence.md)).
Before: `tools/review/o156/before.md`; after, with every number and every reader's and newcomer's answer: `after.md`; what each aspect did: `aspects.md`. How it is made: DESIGN, "Line 2, the last three stops".

- **In every talk the large button says what it does:** «Videre», *Next*, or three dots and dim in a silence. Without a pad a small key at the balloon's edge says that it waits.
- **The raven is on Østensjøvannet, Bjørvika and Gamlebyen,** and so on all of line 2.
- **Østensjøvannet, on the island's bench:** the viking asks with his hands over his ears. Nearly four seconds of the lake, and «Nei.»
- **Bjørvika, on the hut's roof:** he says it to the town. A pause of four seconds and a half, in which the wind sock hangs, and after the last line the viking's face alone.
- **Gamlebyen:** in the middle of a sentence as the viking comes out (a new kind of talk, `passing`), and by the board in the market street it worked once. By the serpent he sits on a dragon's head and looks on.
- **The rafts by the Kon-Tiki** are drawn anew: what holds and what sinks are two things. No rule is changed.
- **Quiet signs:** Østensjøvannet, Bjørvika, Gamlebyen and the water mirror.
- **On a card** the arrows move, and Enter and Space choose.
- **What a picture costs after a talk, cold** (#527, item 5), is the standing still and not the talk: `after.md`, section 10.
- **To take a talk out:** its word out of `TALKS` in `raven/story.ts`. To take him out of a level: `ravens` out of the level.
- **Addresses:** in `handbook/for-lars.md`.
- **At the review:** the three dots (it stood empty), and the raven no longer turns his head for a tenth of a second between two looks straight at one (`lookOf` in `raven/cast.ts`; so it had been in Langkaia's first talk since order 150).
- **Next:** the last show and the way home. What they need from here is in `after.md`, section 15. What it left: #529.

## Order 160: on the way

Order 160 (`orders/160-on-the-way.md`; [ADR 0168](../adr/0168-he-takes-the-feather.md), [0169](../adr/0169-his-day-off.md), [0170](../adr/0170-what-he-tried.md), [0171](../adr/0171-somewhere-else-to-be.md)).
Before: `tools/review/o160/before.md`; after, with every reader's answer whole and every number: `after.md`; what each aspect did: `aspects.md`. **Not one word in it is new.**

- **He takes the feather** when the card on Ekeberg goes (`raven/takes.ts`, in the file of what happens there once). `outToMap` in `main.ts` asks `feel.stays` first. A press passes it, and he has it all the same.
- **Loki is seen once on line 2:** on the fjord at Bjørvika, under the first hook (`show/raft.ts`, `raft` in the level's `ravens`). The raven has a place more there, on the edge of the roof over the water.
- **The two quiet levels** have a trace each: at Holmenkollen the hole in the landing hill (`HOLE`; the shape is the dent's, `birdIn` in `alive/dent.ts`) and larger prints; at Akerselva the nesting box in the wheel (`nestingBox`).
- **Gamle Oslo:** the raven is on a mast with his back to the plough (`aside`), then on the roof over the door (`ends`; where the view lies down, over the window, `low`), and does not fly off when the rune is taken. The flag at the yellow house is no place of his any more.
- **To take one out:** `after.md`, section 5. The feather and Loki are a line each, the others a commit each.
- **The sitting knows them** (`TRACES` in `tools/sitting/hands.ts`), so `clock.ts` has them in its table as things passed.
- **Addresses:** in `handbook/for-lars.md`.
- **Next:** the trace in Akerselva, if it is to be plainer; and what waits in #535. What it left: #537.

## Order 159: in one sitting

Order 159 (`orders/159-in-one-sitting.md`; [ADR 0163](../adr/0163-nothing-after-the-end.md), [0164](../adr/0164-one-is-missing.md), [0165](../adr/0165-seen-at-the-edge.md), [0166](../adr/0166-the-fire-for-whoever-runs.md), [0167](../adr/0167-whoever-was-here-before.md)).
**The analysis is the round: [`story/whole.md`](story/whole.md)** (it gives the story away). Before: `tools/review/o159/before.md`, with the clock of every beat; after, with every critic's answer whole and every number: `after.md`; what each aspect did: `aspects.md`.

- **One save goes from an empty browser to «Igjen».** `tools/sitting/sit.ts` plays it, at the plain address, in five ways (who reads, who runs, who passes it all, who was here before the story, and either body and language), and stops with a picture at the first thing that is not as it should be. Forty minutes; run it before a release that touches the story, a level's rules, the map or the cards. `tools/sitting/clock.ts` says how long it is between the beats.
- **What holds:** the ravens, line 2, the end. **What does not:** the opening text about the prize, which starts a second and weaker story; the plough after the churchyard; four levels on line 1 with nobody in them.
- **Mended:** the card after they have gone home says nothing (`still` in `raven/home.ts`). The tenth rune's card says three things, and the plough is not the last of it. «Vindr!» stands at the edge of the picture, with a mark toward him, for whoever has run on (`word` in `raven/raven.ts`). The fire in Nordmarka is told to whoever runs by it. Whoever has runes from before the story gets its first page once, over the map, and stands by Langkaia when it goes (`page` in `start()` in `main.ts`).
- **A fault it found:** on a page where the last show was the first level entered, the raven was never sent for, and was away from every level after it: also from the whole second telling after «Igjen» (`asked` in `alive/company.ts`).
- **To take one out:** each is a commit of its own.
- **At the review:** the sign by Langkaia says that the raven's brother is missing from the first page on (`told` in `levels/kartArt.ts`), so an old save is told why; and upright the map's buttons stand aside also for what is said by the mound (`bubbled` in `render/feel.ts`).
- **Next:** in `story/whole.md`, "The next three rounds"; order 160 takes the second and the third. The opening text waits for Lars. What it left: #535.

## Order 158: keep up

Order 158 (`orders/158-keep-up.md`; [ADR 0160](../adr/0160-the-first-page.md), [ADR 0161](../adr/0161-again.md), [ADR 0162](../adr/0162-somebody-answers.md)).
Before: `tools/review/o158/before.md`; after, with every number and every reader's and newcomer's answer: `after.md`; what each aspect did: `aspects.md`. How it is made: DESIGN, "The first page, and playing it all again". **The story has its beginning now, and can be told again.**

- **Whoever comes for the first time sees them both first:** two ravens over a board on the top of Barcode, at night; the lights come; the one to the left moves a piece nobody has put there, says «Følg med.», and goes. In the morning there is one, and Langkaia begins in that morning.
- **Nobody waits for it.** It is up before Langkaia's first picture would have been, or it does not come at all. It is passed with one press. Under it the game has not begun.
- **Only for whoever has nothing** at the plain address. No address in use meets it.
- **On the card after the last show there is «Igjen»,** every time it comes while they are both home. It brings the page and then Langkaia, and everything is told again. Nothing that has been won is touched (`retell` in `raven/story.ts`; `viking.again` remembers that it has been over once).
- **The second time somebody answers** at Langkaia's first flag, out of the water, under whoever walks by. The raven looks, and goes on as he always does. Whoever has pressed once has it every time.
- **To take it out:** the page: `page` in `start()` in `main.ts` set to null. The button: the one line in `alive/company.ts` that calls `offer`. The answer: `below` in `levels/langkaia.ts`.
- **Addresses:** in `handbook/for-lars.md`: `?debug&new&first&level=langkaia` and `?debug&new&again&level=langkaia`.
- **At the review:** upright the map's buttons stand aside while a sign's words are up (`.reading` in `styles.css`, `stand` in `render/feel.ts`), and a card's title that is wider than its card is set smaller (`titleFits` in `render/lettering.ts`).
- **Not in it:** what it is to play the levels when it is over; a second raven in them; the caps on line 1. What it left: #533.

## Order 157: was that important

Order 157 (`orders/157-was-that-important.md`; [ADR 0156](../adr/0156-the-way-home.md), [ADR 0157](../adr/0157-one-question.md), [ADR 0158](../adr/0158-the-front-row.md), [ADR 0159](../adr/0159-when-it-is-over.md)).
Before: `tools/review/o157/before.md`; after, with every number and every reader's and newcomer's answer: `after.md`; what each aspect did: `aspects.md`. How it is made: DESIGN, "The last show and the way home". **The story has its end now.**

- **In front of the stage in Middelalderparken stand two chairs,** in a gap in the crowd. In one the dead brother is propped up, and the raven sits down in the other. Loki plays to them: he looks down there whenever he speaks, stands in his pose or loses a piece of himself. The fight is the same to the step.
- **When he has nothing left to take off he asks one thing,** with his own face, in the place of his leaving line. Then he goes, and does not turn round.
- **Then a page opens that is played** (`page/homeward.ts`). The raven cannot call. The button says *Call*, and waits. After it there is seven seconds of nothing, and then somebody answers from under the floor. The wind comes back, and he wakes. The button says *Sit*.
- **When it is over** nothing says that somebody is missing: the map's sign and the two endings have their old words, the raven calls from line 1's first flags again, and the feather in the belt stirs (`over()` in `raven/story.ts`).
- **Only for whoever has been told of Gamle Oslo, and only once.** Whoever closes the page before the last picture has all of it to come. For everybody else the level is as it was.
- **To take it out:** the word `encore` out of `TALKS` in `raven/story.ts`. To take out one part: see the records.
- **Addresses:** in `handbook/for-lars.md`: `?debug&talk&level=encore` with `&x=150`, `&last&x=236` or `&homeward`.
- **At the review:** upright the viking goes up out of the picture of his belt (`top` in `hisBelt`, `page/viking.ts`).
- **Next:** the opening page, and what it is to play it all again. What they need from here is in `after.md`, section 12. What it left: #531.

## Order 152: the fire

Order 152 (`orders/152-the-fire.md`; [ADR 0141](../adr/0141-by-the-fire.md), [ADR 0142](../adr/0142-no-hole-he-cannot-get-out-of.md)).
Before: `tools/review/o152/before.md`; after, with every number and every reader's and newcomer's answer: `after.md`; what each aspect did: `aspects.md`. How it is made: DESIGN, "The raven who comes along".

- **The raven is in the first eight levels.** New: Holmenkollen, Akerselva, Nordmarka and Stortinget.
- **Nordmarka: the fire.** In the clearing before the troll somebody has left a fire, with a log to sit on (the bench there). Whoever stands by it hears the scene (`FIRE` in `raven/words.ts`). After the last line the words go and the two faces stay for two seconds. It is not told at the rune (`here`): whoever runs past has it to come. Taking `here: true` out of `levels/nordmarka.ts` changes that.
- **Stortinget: the wrong word.** He calls from the first flag, and the loudspeakers answer (`wrong` in `levels/stortinget.ts`). He is off before it is over, stops in the air, comes back, and says the one line to whoever stands there. Whoever has run on is told at the next flag, on the ledge by the departure board, at the last flag or at the rune, and wherever it is, the loudspeaker says the word again as the talk's first line, in a balloon out of a drawn horn, and he answers that (`speaker` in `raven/words.ts`, `blare` in `cast.ts`, `SPEAKERS` in the level). Nobody explains the word. **No newcomer has understood it yet**, and none has played it as it is now: `after.md`, sections 4, 8 and 13.
- **Holmenkollen: a bird's footprints** down the middle of the inrun to the lip, and none after. The first eight are seen from the bench by the hut. No call and no talk here.
- **Akerselva: a light day.** The call at the first flag, and he bathes in the last pool until somebody sees it.
- **Quiet signs:** the steps; the river and Aamodt bru; Ullevålseter; the station.
- **No hole he cannot get out of:** `tools/review/ways.ts` has asked all seventeen levels; the well at Akershus was mended. The suite asks a level again when its map is changed.
- **Loki's shades** on Slottet's balcony lie with both glasses to us.
- **Addresses:** in `handbook/for-lars.md`: `nordmarka&x=2990`, `stortinget&x=1320&y=274`, `holmenkollen&x=3340&y=242`, `akerselva&x=3428&y=434`, each with `?debug&new`.
- **At the review:** the counts in the bar are set back with every scene (`reset` in `render/feel.ts`); one that had changed late in a level was drawn up to a hundred times its size in the next.
- **Next:** Ekeberg. What the page needs from the level is in `after.md`, section 9. What it left: #521.

## Order 151: the trail

Order 151 (`orders/151-the-trail.md`; [ADR 0139](../adr/0139-the-trail-is-found-not-shown.md), [ADR 0140](../adr/0140-what-gives-way-to-the-raven.md), which amends 0136, 0137 and 0138 at a point each).
Before: `tools/review/o151/before.md`; after, with every number, every reader's and newcomer's answer: `after.md`; what each aspect did: `aspects.md`. How it is made: DESIGN, "The raven who comes along".

- **The raven is in Akershus, Rådhuset and Slottet too.** Seven places each (`ravens` in the level). He reads the play and never writes to it.
- **Akershus:** a dent in the wall in the shape of a bird (`alive/dent.ts`), beside the first place, which he looks at too long. He sits on a stone there (`jut` in the level, drawn after the light on the wall, or nobody sees it). In the keep, before a narrow curtain of Loki's, one chair with a bottle cap on it (`alive/chair.ts`). Nothing points at either.
- **Rådhuset:** he calls from the fourth flag, under the towers, and the bells answer: three soft strokes (`answer` in `levels/radhuset.ts`). Loki's poster hangs under the last ledge, and its words are in `PAID`, to the letter.
- **Slottet:** his call at the first flag is the first line of a talk (`TALKS` in `raven/story.ts`; the lines and faces in `raven/scenes.ts`). A banner lifts whoever stands right at that flag every three seconds, so most get the talk at the bench past the pond (`PEACE` in `raven.ts`). On the balcony he flies at Loki, too late, and sits down in the chair (`chase`, `chasing` and `chaired` in `raven.ts`; Loki hurries by `state.soon` in `show/balcony.ts`, in the picture alone).
- **A stomped crow:** he leans out, looks, and shakes his head, once a level and only in the picture. Of the levels that have him, Akershus is so far the only one with crows.
- **Quiet signs:** the gate and the keep; the carillon and the lift; Spikersuppa and the palace. `render/read.test.ts` lists them.
- **The view looks back at him** (`company.leans`) while he calls, for a viking who has gone a little past and stopped.
- **The last scene wants the same chair and the same way of sitting.** Both are there to be used, nothing more to draw.
- **Addresses:** `?debug&new&level=akershus&x=440`, `...akershus&x=3560&y=300`, `...radhuset&x=2770&y=480`, `...slottet&x=1060&y=380`, `...slottet&x=3480&y=200`. None of them saves anything.
- **At the review:** the chamber under Karl Johan has a grate over the whole of its ledge, so that one gets out again (`levels/out.test.ts`); the bench's label stands clear of the raven (`lifts` in `raven.ts`).
- **Next:** Holmenkollen, Nordmarka and Stortinget; where he should sit is in `after.md`. What it left: #519.

## Order 150: the raven comes along

Order 150 (`orders/150-the-raven-comes-along.md`; [ADR 0136](../adr/0136-the-raven-comes-along.md), [ADR 0137](../adr/0137-how-a-talk-is-turned-and-left.md), [ADR 0138](../adr/0138-signs-that-keep-quiet.md); W1, W3, I1; #135, #503).
Before: `tools/review/o150/before.md`; after, with every number and the newcomers' answers: `after.md`; scores: `aspects.md`. How it is made, and how the next level gets its raven: DESIGN, "The raven who comes along".

- **At Langkaia a raven is always one place ahead.** Seven places, in the level's data (`ravens` in `levels/langkaia.ts`). He reads the play and never writes to it, so run files, ghosts and times are the same with him.
- **The first talk** opens for whoever stands still by him for 40 steps. A jump or a touch turns it; left, right or the dash closes it and he goes in that very step. Whoever runs past gets it at the first flag, the pier, the longship, or at the rune.
- **The game stands while they talk** through the pause that was there for blows (`stopped` in `main.ts`): feel's `wait` answers how much is left, and less than nothing means that the talk was left with a move and the step is taken.
- **`viking.story`** holds what has been told. It is among `PROGRESS_KEYS`, so starting over tells it again.
- **From the first flag he calls,** and nobody answers. `hushed` in `render/feel.ts` holds the music and the place's sounds down.
- **Three quiet signs** (`quiet: true`): the Opera, the quay, the longship. Other levels are as they were.
- **Four files, each fetched only when wanted:** the raven (with the level), the talk, and the faces' painter (a worker with the drawings of order 147 in it), only where something is not told. `vite.config.ts` says what goes where; a talk never fetches the pages' pictures.
- **Addresses:** `?debug&new&level=langkaia` (as somebody who has never been here), `?debug&talk&level=langkaia&x=840` (right before the talk), `&alone` (without him). None of them saves anything. Any other `?debug` page counts everything as told, so that no tool is held by a talk.
- **Tests:** `raven/raven.test.ts` (his places, his ways, the call), `raven/talk.test.ts` (the words to the letter, every key at each of the first sixty steps), `render/read.test.ts` (the quiet signs).
- **Next:** Akershus, Rådhuset and Slottet; where he should sit is in `after.md`. What it left: #517.

## Order 149: they answer him

Order 149 (`orders/149-they-answer-him.md`; [ADR 0134](../adr/0134-what-an-enemy-may-do-when-it-sees-him.md), [ADR 0135](../adr/0135-what-a-boss-does-in-its-last-round.md); P4, S4, P5; #448, #204, #508).
Before: `tools/review/o149/before.md`; after, with every number: `after.md`; scores: `aspects.md`. How it is made: DESIGN, "They answer him".

- **Langkaia and Akershus:** the pigeon flies up from him who runs, the gull cries and dives where he stood, the rat bolts, the guard comes and presents arms. One word an enemy (`answers: flies`, `dives`, `bolts`, `stands` from `game/answer.ts`); every other level is as it was, to the step.
- **Not every one has it, and that is on purpose:** three of Akershus's seven guards (not where he lands after missing a climb), and not Langkaia's gull over the rafts. The crow is not to be touched.
- **The troll's last tree** (`game/troll.ts`, phase "pull"; `levels/nordmarkaFight.ts`) and **the plough's bank** (`game/plough.ts`, phase "tip"; `levels/nabolagetFight.ts`): last round only. The careless player never meets the bank, for he waits on the terrace.
- **A file named `levels/<level>Fight.ts`** goes with its level (`LEVEL` in `vite.config.ts`). One that the pattern does not know falls into the first script, and the page stops starting.
- **`?debug&unanswered`** turns all of it off, the two last rounds too.
- **Sound on an iPhone** (#204): with "effects only" the page is `ambient` and the player's own music goes on; else `playback`. Opt-in in the kit (`mixes` in `SfxOptions`). Nobody has heard it on an iPhone.
- **Bjørvika's riveters** stand in baskets (#508, 1). The four other false floors of #508, 2 are left.
- **Tests:** `game/answer.test.ts`, `game/trollTree.test.ts`, `game/ploughBank.test.ts`, `render/ambient.test.ts`.
- **Next:** which looks and levels should follow, and what each takes: `after.md`, section 8. What it left: #515.

## Order 148: a jump keeps its speed, and Rådhuset waits for him

Order 148 (`orders/148-keeps-its-speed.md`; [ADR 0129](../adr/0129-a-jump-keeps-its-speed.md), [ADR 0130](../adr/0130-rides-that-wait-for-him.md), [ADR 0131](../adr/0131-how-much-harder-or-easier.md); P3, S2, S4; #471, #448, #501).
Before: `tools/review/o148/before.md`; after, with every number: `after.md`; scores: `aspects.md`.

- **A jump keeps the speed of what it left,** in both bodies and every level. It is given in one place, `his()` in `game/play.ts`. Make him with `newPlay`; a body made any other way does not have it. The front page and the maze do not have it.
- **In Rådhuset the rides wait for him** (`levels/waits.ts` for any level, `levels/radhusetRides.ts` for this one). A ride that waits is one whose `offset` goes down by one each step. DESIGN, "Keeping him moving", has the table and how the next level gets it.
- **Module data that a run moves.** Rådhuset's carriers and bells hold the last run's clocks. Who looks at them between two runs calls `restore(p)`, and a test that wants them at rest calls `RIDES.create()`.
- **One proved way for Rådhuset,** both bodies. It is under 50 s, and a test holds that he stands still for no more than a fifth of it.
- **How hard a level may get has a new rule:** at most about half a heart a run either way, and nobody shut out (ADR 0131). The old bounds (0.3 hearts, 15 %) are history.
- **The careless player's tool** knows three more ways back (`RECOVER` in `tools/review/sloppy.ts`): Akerselva's pocket before the curtain, Rådhuset's tower roof, and behind Stortinget's last steps. Without them a run that comes there is given up as if he were stuck.
- **Issues**: #471 and #501 are done; #448 has two more of its three; #511 has what is left. Next for waiting rides: `after.md`, section 7.

## Order 147: the page on Ekeberg, and "Again"

Order 147 (`orders/147-the-page-on-ekeberg.md`; [ADR 0133](../adr/0133-how-a-page-is-told.md); W1, W3, V2; #503). The first round of the story ([`STORY.md`](STORY.md), ADR 0132): two scenes as still pictures,
**only by their address**. Nothing in the game leads to them, and no level, rule or sound is changed. Before: `tools/review/o147/before.md`; after, with every reader's answers whole: `after.md`; scores: `aspects.md`.

- **The addresses:** `?debug&page=ekeberg` (twelve turns) and `?debug&page=again` (twelve). `&turn=N`, `&lang=nb|en`, and `&quiet=a|b|c` for the silence before "Again". **Lars is not told how long each silence is:** the key is in `after.md` and in `QUIETS` in `src/page/show.ts`, and nowhere he is sent.
- **Everything is in `apps/viking/src/page/`,** a file of its own that only the address fetches (chunk `page`). DESIGN, "A page of the story", has each file, the ravens' sheet and how a new page is made. `bun tools/page.ts <outDir>` draws it all as sheets without a browser.
- **The words are Lars's.** `said.ts` is held to `docs/games/story/script.json` by `src/page/page.test.ts`. Change the script and the test fails until the page follows. Never the other way.
- **Between the hand and «Igjen.» nothing may be funny,** and no picture and no screen reader's sentence may say whom the hand is for (ADR 0133, point 4).
- **The page takes every key before the game sees it.** Any key wakes the game's sound otherwise.
- **The letters have ð and Ð** (117 glyphs now).
- **Next:** the round that puts the page into Ekeberg, when Lars has said whether it hits. What it must know is in `after.md`, section 8; what the pictures left is in #513.

## Known weak spots, as of order 16

Most important first. Lars had not yet played when this was written; expect his comments to
reorder this list.

1. **Unplayed.** See above. Every number below is the sloppy player's, not a person's, and every
   picture a headless browser's at a device pixel ratio of 1.
2. **The line is a rising line, roughly; line 2 is not.** Measured honestly after order 17 (ADR 0034,
   `tools/review/line2-after/`, fresh seeds, ±4): Langkaia 1.2, Akershus 1.0, Rådhuset 1.5, Slottet 0.3,
   Holmenkollen 0.2, Akerselva 2.4, Nordmarka 1.7 (8 Game overs in 100, the troll's third round), Stortinget
   1.5, Ekeberg 2.8, Nabolaget 1.6 (line 1's often end off route, so these are lower bounds); Bygdøy 0.9,
   Vigelandsparken 2.4, Korketrekkeren 0.2, Østensjøvannet 0.7, Bjørvika 1.6, Gamlebyen 1.0. The older
   numbers below were measured with the artefacts. Hearts lost per run by the sloppy player at ±4 after
   order 13 (`tools/review/after13/summary.md`): Langkaia 1.5, Akershus 1.4, Rådhuset 1.6, Slottet
   0.5 (the rest before the mountain, accepted), Holmenkollen 0.6, Akerselva 2.4, Nordmarka 2.0,
   Stortinget 1.4 (accepted), Ekeberg 2.8, Nabolaget 1.6. Line 2 after order 15 (`line2/summary.md`):
   Bygdøy 1.2, Vigelandsparken 2.1, Korketrekkeren 1.0, Østensjøvannet 1.2 (the hesitating player 2.6, ADR 0029), Bjørvika 1.6,
   Gamlebyen 2.9 (order 16; wanted about 3 and 3.5). Holmenkollen is easy for the sloppy
   player because its inrun steers itself; for a person the lip is the test. Thirty runs move by
   ±0.3; `after13/compare90.txt` has ninety-run numbers for the three that looked worse than order 12.
3. **Rådhuset's carillon** is still where the sloppy player most often gives up (6 of 30 at ±4):
   the swinging bell and the bells must be met in step.
4. **Standing still.** Rådhuset 38 %, Akerselva 36 %, Stortinget 36 % and Nordmarka 34 % of the
   route stand still (`after13/standing.txt`). In the first three it is nearly all riding (bells,
   the ferry, the lift, the clock's hand; logs and buckets; trains): standing on the map's own
   ground is 13, 10 and 9 %. Nordmarka's is the troll's fight, waiting in front of the dawn for it
   to come. No forced wait is much over 5 s (Stortinget's locals 5.1 and 4.6 s worst).
5. **The bosses.** The plough now hurts only while it moves and stands in his way when still
   (ADR 0022): no naive strategy reaches Game over before 79 s, and every one sees a hint within
   10 s. A player who leans on the resting plough is never charged: the fight waits, with hints.
   Against the troll, three naive strategies still reach Game over in 72 to 80 s.
6. **The look**, order 13: flat areas broken with placed things, trams on their rails, a plated
   banner, enemies with a rim at night, the yellow house lit by its door lamp, digs that read as
   holes, upright phones that put him two thirds down (ADR 0021). Still plain then: the stone under
   Akershus's quay and walls below the first courses (textured since order 26), the Scream bands are loud
   (kept by their idea, order 49), the moose and the troll are small (the moose redrawn in order 51, the
   troll marked in order 48, both at their size), Karl Johan's window grids repeat (its houses each their
   own since order 52). A tram leaving into Nabolaget's last slot is cut flat at the street, since the
   slot is narrower than the tram.
7. **Untested paths.** The ending from a real stored save; the touch dash button and the Sit button; the loading
   board on a slow line (seen only with `?debug&fetch=hang`); upright phones on a real phone. Since order 36 the way into the maze from
   the map and back, from Nordmarka and back into it, and the feather moment after the maze are stepped pictures (`?debug&walkin`, `&out`,
   `&after`), and what each page remembers of the maze is a test (`packages/maze/src/joins.test.ts`): none of it by a person.
8. **Margins.** The first script is 56,043 bytes by GNU gzip on order 69's branch (16 fewer than order 68's, raw 138,580 as before: the chunks' hashed names; nothing of order 69 is in it: Ekeberg's file 584 bytes more gzipped (its quarry), Slottet's 237 (the chamber under Karl Johan), Rådhuset's 51 (its windows' glass)), 56,059 bytes by GNU gzip after order 68 (12 more than order 67's, raw 138,580 as before: the chunks' hashed names; nothing of order 68 is in it: Rådhuset's file 2,970 bytes more gzipped (its ferry, windows, relief, frieze and passage), Vigelandsparken's 996 (the Monolith), Akershus's 944, Holmenkollen's 752, Ekeberg's 377, Bygdøy's 319; the tests' walk modules and workers are in no build), 56,047 bytes by GNU gzip after order 67 (3 fewer than order 66's, raw 138,580 as before: the chunks' hashed names; nothing of order 67 is in it: Bygdøy's file 3,584 bytes more gzipped (its ships, yard, ferry, kiosk and rafts), feel's file 661 (`logWall`, `shingles`, `woodenHouse`), Gamlebyen's 636, Korketrekkeren's 476, Østensjøvannet's 333, Vigelandsparken's 249, Ekeberg's 206, Akerselva's 271 fewer), 56,050 bytes by GNU gzip after order 66 (3 more than order 65's, raw 138,580 as before: the chunks' hashed names; nothing of order 66 is in it: feel's file 887 bytes more gzipped (the five new birds, the birds placed by their own size, Langkaia's wagtails), Akershus's file 92 more (its eiders), Bygdøy's 62 (its fieldfares), Korketrekkeren's 57 (its dipper)), 56,047 bytes by GNU gzip after order 65 (7 fewer than order 64's, raw 138,580 as before: the chunks' hashed names; nothing of order 65 is in it: the encore's file 519 bytes more gzipped (the talk panel's places), the map's look 116 (its pieces exported for the page of every figure), feel's file 11 (`clearOf` reads a flag), the viking page's stylesheet 21 and the maze's own page's 22 (no help line under a card)), 56,054 bytes by GNU gzip after order 64 (9 more than order 63's, raw 138,580, 2 more: the chunks' hashed names; nothing of order 64 is in it: Akerselva's file 485 bytes more gzipped (its bank trees' plan and pieces), the maze's scene file inside this page 178 more and its talk panel's 42 (the cards the raven keeps clear of, the curse's frame), the maze's own page's first script 33,013 to 33,171 by GNU gzip, 158 more, for the same), 56,045 bytes by GNU gzip after order 63 (4 more than order 62's, raw 138,578 as before: the chunks' hashed names; nothing of order 63 is in it: its drawing is in five levels' own files, Akerselva's 32 bytes more gzipped, Akershus's 15, Korketrekkeren's 31, Østensjøvannet's 88, Slottet's 15), 56,041 bytes by GNU gzip after order 62 (6 fewer than order 61's, raw 138,578 as before: the chunks' hashed names; nothing of order 62 is in it: the stylesheets carry its rules, the viking page's 91 bytes more gzipped, the maze's own page's 143, and the maze's own page's first script 11 more for the level list's two rules), 56,047 bytes by GNU gzip after order 61 (4 fewer than order 60's, raw 138,578 as before: the chunks' hashed names; nothing of order 61 is in it: the stylesheet carries the bar's rules, 79 bytes more gzipped, and the maze's own page's first script 47 more for its `--bar`), 56,051 bytes by GNU gzip after order 60 (47 more than order 59's, raw 138,578, 116 more: the page's calls into feel's file for its words, the place's name's `keep`, the screen reader's key; with the chunks' hashed names made alike, 8 more; feel's file 1,839 more for `render/say.ts`), 56,004 bytes by GNU gzip after order 59 (6 more than order 58's, raw 138,462 as before: the chunks' hashed names; nothing of order 59 is in it: the encore's file carries its drawing, the debug file `untold`), 55,998 bytes by GNU gzip after order 58 (2 fewer than order 57's, raw 138,462, 2 fewer: the page hands feel's backdrop hook the view, `v`, where it handed `v.t`; nothing of order 58's drawing is in it, Langkaia's clouds included, which are feel's file's), 56,000 bytes by GNU gzip after order 57 (13 fewer than order 56's, raw 138,464: the chunks' hashed names; nothing of order 57 is in it: the map's look, the maze's scene file and the stylesheet carry it), 56,013 bytes by GNU gzip after order 56 (2 more than order 55's, raw 138,474 as before: the chunks' hashed names; nothing of order 56 is in it), 56,011 bytes by GNU gzip after order 55 (1 more than order 54's, raw 138,474 as before: the chunks' hashed names; nothing of order 55's drawing is in it, Langkaia's gulls included, which are feel's file's), 56,010 bytes by GNU gzip after order 54 (2 fewer than order 53's, raw 138,474 as before: the chunks' hashed names; nothing of order 54's drawing is in it, `alive/answers.ts` is in `feel`'s file), 56,012 bytes by GNU gzip after order 53 (14 fewer than order 52's, raw 138,474: one export fewer and the chunks' hashed names; nothing of order 53's drawing is in it; a palette name only the first script used, taken up by a lazy level, cost 20 bytes on the way: `handbook/lessons.md`), 56,026 bytes by GNU gzip after order 52 (3 more than order 51's, its raw length the same, 138,483: the chunks' hashed names; nothing of order 52's drawing is in it), 56,023 bytes by GNU gzip after order 51 (9 more than order 50's, its raw length the same: the chunks' hashed names; a first try that imported the kit's `seen` into three levels made it 107 more, each level's new dependency listed in its preload map; nothing of order 51's drawing is in it, the stylesheet 38 bytes more for the opening card upright on a short screen), 56.08 kB gzipped after order 50 (56,014 bytes by GNU gzip, 29 more than order 49's: a drawing's asked glow in `render/sprite.ts`; the stylesheet 89 bytes more for the opening card on a short screen), 56.05 kB gzipped after order 49 (55,985 bytes by GNU gzip, 4 more than order 48's: the chunks' hashed names; nothing of order 49's drawing is in it, Langkaia's included), 56.05 kB gzipped after order 48 (55,981 bytes by GNU gzip, 1 more than order 47's, 56,045 by zlib as vite measures it: the chunks' names it carries; nothing of order 48's drawing is in it; the maze page's own first script 31,876 to 32,095 bytes by GNU gzip for the raven's lazy panel), 56.05 kB gzipped after order 47 (56,045 bytes by zlib as vite measures it, 55,977 by GNU gzip: the page's one call to a level's talk panel, and a shout in it said to a screen reader; 102 bytes more by zlib, 99 by GNU gzip; the portraits and the panel are in the encore's file, 12.0 to 18.4 kB gzipped), 55.94 kB gzipped after order 46 (55,943 bytes by zlib as vite measures it, 55,878 by GNU gzip: the row the page hands the kit's sky upright and the kit's parameter, the chunks' names; 8 bytes more by zlib, 4 by GNU gzip), 55.94 kB gzipped after order 45 (55,935 bytes by zlib as vite measures it, 55,874 by GNU gzip: the page's two calls upright and the bar's rows it passes, Langkaia's two hooks, the chunks' names; 104 bytes more by zlib, 7 by GNU gzip), 55.83 kB gzipped after order 44 (55,831 bytes by zlib, 55,867 by GNU gzip: Langkaia's call to the props kit's hook for its own far view, and the chunks' names), 55.82 kB gzipped after order 43 (55,819 bytes: the land swatches' `island` colour, 18 bytes), 55.80 kB gzipped after order 42 (room made: ADR 0035 amended), 58.65 kB gzipped after order 41, 58.56 kB after order 40, 58.55 kB after order 39, 58.53 kB after order 38, 58.52 after order 37 (58.32 after order 36), 57.94 kB gzipped of a 60 kB budget after order 33 (59.60 after orders 31 and 32), and the build fails over it
   (ADR 0011 says what can still move out, ADR 0035 how it is enforced). The viking test suite takes about
   214 s alone since order 68 (about 250 s from order 31 to order 67; 212 s after order 30; after order 32, 323 s, the new lights test 13 s and the reduced-motion file's
   two new parts about 12 s of it; after order 33, 340 s, at the limit its order set: 323 s for `origin/main` the same hour; after order 34, 370.5 s against 335.0 s for
   `origin/main` the same hour, over the 360 its order set: its scenery walk in `render/warning.test.ts` about 18 s, `o34/after.md` says what could be trimmed;
   after order 35 under 300 s, its three runs in `o35/after.md`; after order 37 268.0 s, 263.1 s for `origin/main` the same hour; after order 38 265.6 s
   warm, 265.8 s for `origin/main` the same hour; after order 39 271.5 s, 270.0 s for `origin/main` the same hour; after order 40 272.6 to 277.0 s alone, 262.2 and 270.9 s for `origin/main` the same hour, 512 tests; after order 41 263.1 and 273.6 s, 273.3 and 275.1 s for `origin/main` the same hour, 530 tests; after order 42 275.6 and 276.1 s, 280.5 and 269.6 s for `origin/main` the same hour, 537 tests; after order 43 277.9 and 272.7 s, 270.5 and 268.2 s for `origin/main` the same hour, 538 tests; after order 44 283.6 and 279.9 s, 281.4 and 282.4 s for `origin/main` the same hour, 539 tests; after order 45 286.6 and 285.6 s, 276.1 and 278.0 s for `origin/main` the same hour, 542 tests, the new test's frames in workers; after order 46 286.3 and 287.1 s, 287.3 and 285.9 s for `origin/main` the same hour, 542 tests; after order 47 289.2 and 290.8 s, 277.1 and 290.0 s for `origin/main` the same hour, 553 tests; after order 48 273.0 and 289.4 s, 278.5 and 288.1 s for `origin/main` the same hour, 554 tests; after order 49 280.9, 305.0 and 282.7 s, 291.4, 290.0 and 287.0 s for `origin/main` the same hour, 554 tests; after order 50 277.3, 279.3 and 276.4 s, 269.5, 283.4 and 279.7 s for `origin/main` the same hour, 557 tests; after order 51 271.5, 277.7 and 275.7 s, 277.8, 271.1 and 278.6 s for `origin/main` the same hour, 557 tests; after order 52 281.9, 272.6 and 274.4 s, 273.3, 275.5 and 281.3 s for `origin/main` the same hour, 557 tests; after order 53 253.5 and 258.7 s, 271.4 and 275.9 s for `origin/main` the same hour, 557 tests: a prop's runs joined into rectangles where there is no page, `rectsOf`; after order 54 264.9 and 260.8 s, 262.6 and 265.0 s for `origin/main` the same hour, 562 tests; after order 55 265.9, 269.6, 269.2 and 267.0 s, 259.8, 263.8, 261.9 and 263.4 s for `origin/main` the same hour, 562 tests: 5.7 s more, over the 5 its order allowed; after order 56 247.8, 249.2 and 249.2 s, 265.2, 257.4 and 261.9 s for `origin/main` the same hour, 563 tests: 12.8 s less, the light census in workers of its own, `o56/after.md`; after order 57 249.7, 254.5 and 246.0 s, 250.8, 251.9 and 246.2 s for `origin/main` the same hour, 563 tests: 0.4 s more, `o57/after.md`; after order 58 254.1, 254.2 and 254.4 s, 254.6, 247.9 and 249.1 s for `origin/main` the same hour, 564 tests: 3.7 s more, `o58/after.md`; after order 59 256.7 and 252.4 s, 249.8 and 254.4 s for `origin/main` the same hour, 570 tests: 2.4 s more, `o59/after.md`; after order 60 253.3 and 252.0 s, 247.7, 247.4 and 250.0 s for `origin/main` the same hour, 578 tests: 4.4 s more, `o60/after.md`; after order 61 256.35 and 261.37 s, 255.59 and 255.20 s for `origin/main` the same hour, 580 tests: 3.5 s more, `o61/after.md`; after order 62 255.72 and 251.98 s, 254.59 and 258.52 s for `origin/main` the same hour, 581 tests: 2.7 s less, `o62/after.md`; after order 63 255.29 and 247.56 s, 255.21 and 257.08 s for `origin/main` the same hour, 581 tests: 4.7 s less, `o63/after.md`; after order 64 252.58 and 251.38 s, 253.22 and 256.48 s for `origin/main` the same hour, 581 tests: 2.9 s less, `o64/after.md`; since order 64 every order's times are a table in `handbook/history.md`): about 100 s of it the reach and dead-end searches on four workers (CPU-bound:
   Akershus's alone takes 52 s), and the reduced-motion test, which draws every level, about 48 s until order 68 drew it in workers (about 24 s alone since; 56 s in the suite before order 56 put the light census in workers: drawn on the suite's thread, it made every file after it slower).
9. **The viking header is solid cream,** not the front page's frosted bar
   ([ADR 0015](../adr/0015-solid-header-in-viking.md)). Since order 21 on a touch phone it is the run alone during a
   level (two rows upright, one on its side, ADR 0043); with a mouse on a narrow window it still wraps as before, and since
   order 31 the game's cards keep below it however many rows it wraps to (the maze's own cards keep their own place).
10. **The maze's words** keep the original game's taunting voice, one exclamation mark included;
   order 13 read the viking game's lines, not the maze's. Order 36 kept them; only the help line changed (on a touch screen it
   says what a finger does).
11. **Line 2 is unplayed too.** Bygdøy, Vigelandsparken, Korketrekkeren, Østensjøvannet, Bjørvika,
   Gamlebyen, the serpent, the shield and the two-line map have been seen only in still pictures and
   played only by scripts. Untested by a person: whether a hook's hop reads as a choice and not a chore;
   whether a rising stone is seen in time; the serpent's rhythm and its hints on a phone. Untested by a
   person: whether a statue's creeping reads when it is at the edge of the screen; the sledge at speed,
   the duck on a touch screen (the Shield button), the camera's lead on a real phone; whether a person
   lingers on the lake's pads long enough for its swans to matter. The pad (since order 21 over the picture, every control
   56 x 56 or more) was not seen on a touch screen. The rocking decks' feel (carried a pixel up or down a
   step as he walks) is untested by a person. On an upright phone with a mouse (in headless Firefox at a device
   pixel ratio of 1) a level's run row was cut at the right, past the lives (at 390 wide it fits whole in order 63's pictures); on a touch phone the bar is the run alone
   since order 21.

## Things considered and not done

- **Real difficulty tuning.** No level has been tuned by play. Numbers (grip 0.12, inrun cap 3.8,
  gust lengths, the troll's 60-step wind-up) are first guesses that passed a script.
- **A pogo or attack move.** Considered with the Hollow Knight borrowings; left out. The stomp is
  the only attack.
- **A map you buy, charms, currency sinks.** Skilling only make lives.
- **Wall jump or wall cling.** Not added; the body has run, jump, optional double jump, dash.
- **More than two bosses.** Kept to levels 7 and 10 on line 1; line 2 has the third, the sea serpent.
- **Enemies in the maze, or hearts there.** The maze keeps its own rules.
- **Cheaper implementers.** Lars suggested lower-tier subagents for grunt work if it saved
  tokens. Every implementer was Opus, because every order was design-heavy; small edits were done
  by the planner inline. Sonnet for whole batches was offered to Lars as a saving and not taken up.
- **Parallel implementers in worktrees.** Used once (the maze, order 9). Levels were built one
  batch at a time in one checkout, because every batch touched `play.ts`, `types.ts` and the kit.
- **A person's playtest before deploy.** Not possible in the process Lars chose; he is the playtest.
- **Sign lines of his own, the fate of the old longhouse and stave tower.** Asked on the plan
  page, not yet answered. The sheep and longship were reused. The 3D printer he did ask for: it is
  in Verkstedet's window on Langkaia (`printer()` in `levels/langkaia.ts`).
- **His childhood street.** Known to the planner, deliberately not put in the public repository
  or the game ([ADR 0014](../adr/0014-personal-details-discreetly.md)).

## If you are asked to change something

- Run `git fetch origin` and compare with `origin/main` first (`CLAUDE.md` says why).
- Bun only.
- Pushing to `main` deploys. Work on a branch.
- A change to a level: edit its file in `apps/viking/src/levels/`, then its route in
  `levels/routes/` if the path changed (and the snappy body's, where the level has its own: `SNAPPY_OWN`, order 72), run `bun test` in
  `apps/viking`, and look at it with the harness. The tests hold every level to the same measure (columns, skilling, enemies, benches,
  signs, clear time); if Lars asks for something outside it, change the measure on purpose.
- Drawing him: the kit's table (`packages/pixelkit/src/him.ts`) is also the maze's man and is left as it is; the viking page's own poses
  are `MOTION` in `apps/viking/src/alive/him.ts` and `motionFrame` picks them (order 73), each from what the rules keep and the body's own
  numbers, within `MARGIN`, in his colours; `alive/him.test.ts` holds them, and the figures tool shows both tables on his sheet.
- A change to how he moves: do not touch `MOVE` or `JUMP`
  ([ADR 0003](../adr/0003-fixed-body-constants.md)). Add to the world or add an ability. The one change since: the edge's
  forgiveness, 6 to 10 steps ([ADR 0048](../adr/0048-the-edge.md)). Since order 71 there are two bodies
  ([ADR 0059](../adr/0059-two-bodies-snappy-by-default.md)): the classic one is `MOVE` and `JUMP` themselves (the front page's, the maze's,
  `CLASSIC`), the snappy one the viking game's (`SNAPPY`, two knobs in `packages/pixelkit/src/snappy.ts`); neither's numbers change
  without Lars, and anything that steps him reads a body's numbers with `feelOf(b)`. A change to either says which of the three sets of
  run files it moves (the playbook).
- A change to the kit: re-run the front page gate.
- A new rule: pure, in `game/play.ts` or a small module beside it, with a test on a made-up
  level in `rules.test.ts`.
- Words: Norwegian and English, both, in the dry voice ([ADR 0016](../adr/0016-two-languages-dry-voice.md)). A bubble's lines are handed
  to the kit as written: the page fits them to the screen and places them clear of the bar, him and the pad (feel's `settle` and
  `besideBoss`, `render/say.ts`, order 60); `game/frame.test.ts` and `render/say.test.ts` hold new ones; `tools/words.ts` puts every word
  on the screen at a phone's sizes in a browser.
- Drawing a prop (a lamp post, a railing, a wall of planks, a door, a boat): from the props kit, of its place, after the three questions
  (DESIGN's "Props at arm's length", ADR 0051); `alive/props.test.ts` says what it may not come near.
- Something in a place that answers him (birds, grass, snow off a branch, prints, rings, a rope; since order 55 water birds, a crowd's flags,
  stems a level draws itself): from the props kit's answers (`alive/answers.ts`, orders 54 to 56), registered in the level's file and drawn in
  its art (Langkaia's in feel's file, `alive/langkaiaanswers.ts`); it reads the play, never writes it; look at it at 1:1 in place, not only in
  a strip at four times; where it rests it stands a tile from a coin, a thing to take, a door's or a bench's mark and an enemy where it
  starts (`alive/answers.test.ts` says which, since order 56), a checkpoint's flag and a cannon, and never behind a sign's board, which on a
  phone is about twice as wide as on a desktop (order 65); a new bird of no kind the invaders glam, and the level's quietest stretch
  (`alive/quiet.ts`) held by the same test, lowered in `QUIET` when an answer shortens it (order 66); DESIGN's "What answers him".
- Drawing a building (a wall, its windows, columns, a cornice, a chimney, a statue): from the props kit's building parts (`alive/building.ts`,
  order 53) into a piece of the level's own; a roof from its ridge down, widest at its eaves.
- Drawing in the maze: its still layer goes through the night's tint, so choose its colours in daylight and look at them through the tint
  (`o57/bin/still.ts` in the order 57 scratch folder draws a level's still layer so); what `drawBright` draws is untinted (DESIGN's
  "Jernhaugen, the maze"). What he may walk on keeps the look of what he walks on.
- A card in this page or the maze's own: its look is the `.card` rule (order 57, ADR 0015 amended); draw inside its own box (inset shadows,
  backgrounds), never around it, so no target moves and a card that scrolls keeps its edge.
- Drawing ground or a wall: from the textured set (DESIGN's "The ground under him", ADR 0049): a material in the level's file,
  its tiles drawn with `tile`; the test names any solid tile that is not.
- Drawing anything new: draw it as per-pixel frames with a ramp of tones and a lit side, with the frames DESIGN's "Frames,
  shadows and depth" asks of it (ADR 0045, 0046); for a level that keeps its boxes, draw it for the kept box and pass `fit`. Its colours come from its role (an enemy from `ENEMY`, never in its red, outlined by the page;
  what moves and does not hurt outlined in `ROLES.calm`; what he stands on with the yellow paint, and nothing else in
  that yellow; DESIGN's "Colour says what a thing is", [ADR 0039](../adr/0039-colour-says-what-a-thing-is.md),
  [ADR 0044](../adr/0044-paint-says-where-to-go.md)).
  `render/palette.test.ts` says which colour is too near which, and by how much.
- Drawing a new enemy: give it one or two glam marks (`mark` pieces) and a natural self (`NATURAL`), and a new level a lean (`LEANS`) and
  two to four pieces of the invaders' scenery (`PLACES`): DESIGN's "The glamour", ADR 0050. Harmless things stay natural: no neon. Since
  order 76: a bird goes in `BIRDS` and a machine in `MACHINES` (`alive/death.ts`) so his stomp knocks its feathers loose or dents it; a
  look drawn face on goes in `FACE_ON` (`alive/parts.ts`) so it turns in a step, not narrowed; one a level draws from a copy of the
  enemy is handed the enemy's turn with `turnsAs`.
- Putting a figure of its place's own where an enemy stands (order 47): draw it as frames for its look's box (`fit` where the level keeps
  boxes), register it with `foeLooks` in the level's file and set `drawAs` on the enemy; give it a `NATURAL` entry and a name in
  `FIGURE_NAMES`. Its `look`, box, speed and behaviour stay, so the run files stay byte-identical; it must do honestly what the look
  does (a walker walks, a flyer flies).
- A character who speaks in his own voice (order 47, ADR 0057): his portraits in `render/faces.ts`, a tag a line beside his words, and
  the level's `talk` hook; narration keeps its bubble.
- A decision made or reversed: add or supersede a record in `docs/adr/` and update this file.
