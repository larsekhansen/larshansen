# Order 55: a second look, and the rest of the answers

Built on branch `second-look` on 30 November 2026 (`docs/games/orders/55-a-second-look.md`), from `origin/main` at `17022b3` (order 54
merged). Lars has not played: no route, box, frame count, speed, timing, heart, enemy placement or word changed (no line of `game/story.ts`;
nobody real drawn or named; the limits of ADRs 0050 and 0052 untouched). The plans of 28 November were not touched. Pictures and scratch
scripts in `~/.cache/claude-scratch-larshansen/o55/` (not committed): `look/` (item 1's pictures), `strips/final/` (every new or mended
answer's strip by day, with reduced motion and under its level's sky), `shots/inplace-*` (each in place at 390 x 844), `pairs/` (each mend before and
after from both builds, at four times in `mends4/` and in place at 390 x 844 in `mends-up/`), `shots/before-after/` (those pairs side by
side), `walk/` (every level every 22 columns from both builds), `figures/` and `figures-before/`, `bin/`.

## 1. A second look at orders 51 to 54

Done: `second-look.md`, a row a thing (85 places, 340 pictures: each thing at 390 x 844 and 844 x 390, by day and under its level's sky,
with him beside it, read at 1:1 round him and the doubtful ones at four and eight times). Every known doubt settled, each shown:

| Doubt | Settled | Shown |
|---|---|---|
| Holmenkollen's footprints | **mended**: a dent three pixels long in a shadow blue darker than any tone of the crust (it was two pixels of the crust's own shade, read as its texture); a dotted trail behind him | `strips/final/day/holmenkollen-prints-1`, `pairs/mends4/*/prints-day` |
| The petals | **mended**: two pixels long, four off a bed, the lighter of them the bed's mid pink, lying four seconds (single pale pixels were not seen at 1:1) | `strips/final/day/vigelandsparken-shed-1`, `pairs/mends4/*/petals-day` |
| The bog's rings | **out**: not seen at all at 1:1, in the forest's dark with his lamp turned the way he walks on; the kind stays in the kit, unused | `pairs/mends4/*/rings-twilight` (before: two faint dashes; after: none) |
| The stall's stockfish | **mended**: pale dried fish hung by the tail, a fork and a string, the body lit down its left, the head down with an eye and the mouth open, clear of the barrel and basket (they were dark sticks) | `pairs/mends4/*/stall-day`, `-night` |
| The slinger's stone and the squirrel's cone | **left**: both read as thrown things in the warning's outline (what they must be); as a stone and a cone only at four times, at the limit of their size | `look/main/390x844/52-stone-*`, `52-cone-*` |
| The bronze bells: a sparkle of the calm side? | **mended**: none was left by day until he landed on a bell; now a shine of worn bronze down each bell's shoulder and along its sound bow (a cool pale, 12.2 off a coin's glint) | `pairs/mends4/*/bells-day`, `-night` |
| The darker train in the dark station | **left**: the express reads by its lit windows and against the platform's pale tiles | `look/main/*/52-train3-*` |
| The paler ochre house at Vaterland | **left**: it reads as ochre, and the coin in front of it stands clear | `look/main/*/53-vaterland-*` |
| Bygdøy's halls behind the ships | **left**: quiet; the ships and their ledges are the busier thing | `look/main/*/53-fram-*`, `53-kontiki-*`, `53-shiphall-*` |
| The two statues | **left**: they read as two small bronze statues of nobody either side of the theatre | `look/main/*/53-theatre-*` |
| Reduced motion: the birds vanish | **mended**: each bird drawn once in the air off its perch, wings up, for a second, then gone, back at once long after; read in the strips it says "they flew" where vanishing did not | `strips/final/reduced/akershus-flock-1-reduced`, `radhuset-flock-1-reduced` |

Everything else was left: it reads (the table in `second-look.md` says why, thing by thing).

## 2. The rest of the answers

Done for Akershus, Østensjøvannet, Ekeberg, Akerselva and Slottet, each finished before the next, in the order written, by order 54's
kinds, rules and tests (read only, no random number, still or a single change with reduced motion, nothing in a warning's colour or
shape); and Langkaia, wholly in feel's file. Bjørvika, Stortinget and the encore were given none (below, with why). The props kit gained
what they needed (`alive/answers.ts`): `paddle` (water birds afloat who paddle off and back, drawn by `swimmer` from a letter map), `cheer`
(a crowd whose people lift their flags as he passes, `cheerAt`), stems a level draws itself (`tufts(..., own)`, `leanOf`, a wider reach),
and three birds (`PIGEON`, `BLACKBIRD`, `GULL`).

| Level | What answers him now (order 55) | How it reads | Its strips (`strips/final/`) |
|---|---|---|---|
| Akershus | **Jackdaws** on the merlons of the long wall before the keep, where he is fired onto it: they burst off as he lands and are back once he has long gone (clear of the guard who stands further along it). **Grass** on the three wall walks from the turret to the keep (columns 157 to 216) | the fortress's own small crows; ramparts with grass | `akershus-flock-4`, `akershus-stems-5` to `-7` |
| Østensjøvannet | **The reeds along the path part**: each stem `reeds` draws leans away from him (most at its head, not at its foot) as he walks through, and springs back; their lean is the props kit's tufts' memory, and stems taller than he is part over 13 pixels so that it shows past his body. **A mallard drake and duck** on the water under the second bird hide paddle off from under its deck when he comes onto it (the heron's landing first), and paddle back once he has long gone; no wake | reeds parting round a man on a lake path; mallards seen from a bird hide | `ostensjovannet-stems-1`, `ostensjovannet-paddle-1` |
| Ekeberg | **Long grass** on the hill (five blades, taller than order 54's grass, their tips toward the soil's brown) bends aside as he walks through it; none within a gust's reach plus a tile (leaves flying are the gust's warning). **A blackbird** sitting on the inside of the polished steel ring's lower curve flies off as he comes by | a meadow on the hillside; the park's own songbird in a sculpture | `ekeberg-stems-1` to `-3`, `ekeberg-flock-1` |
| Akerselva | **Plants on the river's banks** (broad-leaved, leaflets on every other row, in the banks' greens) bend aside as he walks through them. **Two pigeons** on the sandstone sills of Hjula veveri's lower windows fly off as he comes along the bank | the river's banks; the old mill's pigeons | `akerselva-stems-1` to `-3`, `akerselva-flock-1` |
| Slottet | **The crowd lifts its flags**: someone with a hand flag near him lifts it three pixels on a longer stick and waves it quicker, and lowers it a second later; as he walks on a wave of flags goes up behind him (the crowd's own people and flags; nobody real, no new face; the stick a darker wood, the flags' own being 6 from a coin's dark gold). **Pigeons** pecking on the palace square's gravel fly up as he comes onto the square | a 17 May crowd cheering him on; the square's pigeons, small and plain beside the glammed ones up the street | `slottet-cheer-2`, `slottet-flock-1` |
| Langkaia | **Gulls** on two of the quay's bollards (columns 13 and 49; the others have a coin, an enemy or a bench beside or over them, or a glammed gull flying over) lift off as he comes down the Opera's roof and along the quay. Wholly in feel's file (`alive/langkaiaanswers.ts`, drawn through feel's `invasion` hook): Langkaia's own file and the first script untouched | the harbour's gulls, as the one on the jetty's last post has been since order 13 | `langkaia-flock-1` |

Each strip: thirteen frames, every sixth step, from 18 steps before the route sets the answer off to 54 after, cropped round it at four
times (96 x 60 art pixels a frame), by day (`day/`), with reduced motion (`reduced/`: the still) and under the level's own sky (`own/`:
Slottet's 17 May, Ekeberg's and Langkaia's evening, Østensjøvannet's twilight; night for Akershus and Akerselva, pinned to the day); each in
place at 390 x 844 at its middle moment (`shots/inplace-day/`, `inplace-own/`, `inplace-reduced/`).

**Not given any, with why:**
- **Bjørvika**: no bollard on its quay (the site's concrete and fence), and a gull would be the one natural bird on a site whose birds are
  glammed crows and pigeons drawn as forklifts; nothing of the place plainly fits that the site's own life (hooks, sheets, the welder's
  sparks, gusts) does not already give.
- **Stortinget**: a newspaper's page on the platform needs a kind of its own (a sheet that lifts and tumbles), and lying on the pale
  platform it is a pixel or two tall, as the petals and rings were before this order mended or took them out; the platform's life is its
  trains and the boards counting down. Left for a later order, named.
- **The encore**: the show already answers him (the lights come up, the ball turns, Loki's every move); a bulb that dims as he passes is a
  light that changes with where he is, which the lights' census and its rules would have to be asked again for (ADR 0054).

**The rules, and how each is held** (as order 54's; `alive/answers.test.ts` and `render/reduced.test.ts` part 8 walk every answer of every
level, the new ones with them):
- **Nothing reads as a danger, a thing to take or a tell.** Every new colour 10 or more off every role by day and off the warning red, the
  paint and what he takes under the level's own sky (Langkaia, not pinned, under every sky), 8 or more off every neon: the pigeon a dove grey
  (a real one's blue-grey is 6.8 from his helmet), the blackbird's and the gull's beaks a pale olive (an ochre came within 7 of a coin's gold
  at evening, a gull's yellow within 8 at night), the gull a cool white (a warm one within 9 of a coin's glint at night), the lifted flag's
  stick a darker wood. No bird beside or over a coin, on an enemy's patrol or under a glammed bird of its kind (`bin/near.ts` lists what
  stands round each). No wake where a glint on the water is a warning; no rings anywhere new.
- **Nothing changes physics, boxes, timing or what a run file records**: `stepAnswers` reads the play; the test plays every level's route
  with every answer stepped and drawn and holds the play the same step for step, and no random number is drawn.
- **With reduced motion** each new answer is still or a single change: water birds are off at once and back at once (two changes, long
  apart), a flag up at once and down at once a second later (no more than two changes a flag that lifted, never back within 24 steps), no
  stem bends. **Shown to fail on planted faults** (each put back): mallards that slide with reduced motion ("69 changes"), a flag that eases
  up with reduced motion ("30 changes for 5 flags lifted"), a flock's still that flies ("62 changes").
- **No sound**: none of these families exists in the kit's synth.

## 3. The table again

Order 54's table again, every level and the encore, the longest quiet stretch measured by its census (`bin/census.ts`, which since this order
draws Langkaia's answers as feel's hook does; `work/census-final.txt`) on the branch's final code, the answers stepped as play steps them.
Marked as order 54 marked: **1** something of the place answers him (beyond its mechanics) and nothing at arm's length is quiet for long
(under 60 columns); **2** one of the two is missing; **3** neither. The census sees an answer only where its five places a view come near it
(order 54's note): the numbers are a floor of what answers him.

| Level | What answers him (order 54; **order 55**) | Longest quiet, after order 54 and now | Mark | What the second look changed, took out, left | What it has left, and why |
|---|---|---|---|---|---|
| Langkaia | the jetty post's gull (order 13); **gulls on two of the quay's bollards** (feel's file) | 31 (5 to 35) to **21** (15 to 35) | 1 | nothing of order 51 to 54 there | the Opera's roof, which he walks down: the first script's level's own drawing |
| Akershus | jackdaws on three walls, grass; **jackdaws on the long wall before the keep, grass on its three walks** | 67 (151 to 217) to **36** (230 to 265) | 2 to **1** | left: the castle, the hoist, the jackdaws and grass | the keep's top and the spire's walk, where its fire baskets burn and the guards walk |
| Rådhuset | sparrows on the lamps and the promenade | 29 (129 to 157) | 1 | **mended**: a shine on the bronze bells; left: the terminal, the sparrows | the towers' foot behind the fountain; the bells sway and ring there |
| Slottet | **the crowd lifts its flags as he passes; pigeons on the palace square** | 18 (212 to 229) | 2 to **1** | left: the palace, the square, the town houses, the hotel, Stortinget, the theatre and its statues, the University | the palace's front, which he climbs; the royals wave at the end |
| Holmenkollen | snow off the spruces and the old spruce, his prints | 48 (157 to 204) | 1 | **mended**: the prints a dent in the snow's shadow blue; left: the tower, inrun and judges' box, the snow off the spruces | the jump's hill, where the lift and the inrun carry him |
| Akerselva | **plants on the banks; pigeons on Hjula's sills** | 6 (240 to 245) | 2 to **1** | left: all of order 53's buildings, the paler ochre house | nothing: the river is alive all the way |
| Nordmarka | ferns in his headlamp (rings on the bog, **taken out**) | 30 (155 to 184) | 1 | **out**: the rings on the bog; left: the moose, the ferns, the cone | the troll's clearing |
| Stortinget | none | 30 (4 to 33) | 2 | left: the trains, the express | the ticket hall; a newspaper's page on the platform named for a later order (above) |
| Ekeberg | **long grass on the hill; a blackbird in the steel ring** | 32 (159 to 190) to **18** (215 to 232) | 2 to **1** | left: the sculptures, the restaurant, the trestle and gate, the cone | the viewpoint's deck, where the town's lights are below |
| Gamle Oslo | his headlamp in the lane behind the church, the Pi's light (its own, before order 54) | 24 (124 to 147) | 1 | left: the plough parked | as before: lived in, at night |
| Bygdøy | the rope barriers | 31 (169 to 199) | 1 | left: the halls (quiet), the boathouses, the stone | the ship hall's floor past the ropes |
| Vigelandsparken | petals, sparrows | 52 (4 to 55) | 1 | **mended**: the petals two pixels, four a bed, the bed's mid pink; left: the giants, the roses and hedge, the sparrows | the gate and the path to the bridge, where the statues wake |
| Korketrekkeren | powder, coal tits | 40 (157 to 196) | 1 | left: the gap, Midtstuen, the powder and the coal tits | the stretch past the crossing, where the low branches are |
| Østensjøvannet | the mist thinning round him, the sun rising as he walks east (its own, before order 54); **its reeds part; mallards paddle off from under the second hide** | 37 (104 to 140) | 1 | left: the nest rocks | the island, where the gulls on their nests are its warning |
| Bjørvika | none | 30 (4 to 33) | 2 | left: the bolt | the site's start; nothing plainly of the place beyond its hooks and gusts (above) |
| Gamlebyen | weeds | 20 (50 to 69) | 1 | **mended**: the stall's stockfish; left: the market hall, the longships, the weeds | the ruins before the water mirror |
| The encore | none (the show) | 4 (7 to 10) | 1 | nothing of orders 51 to 54 there | the show answers him |

## Measures

As run on the Pi on 30 November (scratch scripts in `~/.cache/claude-scratch-larshansen/o55/bin/`; origin/main as an archive of `17022b3`
in `o55/main` with the checkout's `node_modules` copied in, built into `o55/dist-main` and served on 5184; the branch's final build in
`o55/dist-wip` on 5186).

- **Run files**: the sloppy player on seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on origin/main and on the branch
  (`runs-main.sh`, `runs-branch.sh`): **17 of 17 byte-identical** (`sloppy/*/md5.txt`).
- **The maze**: `packages/maze/tools/runs.ts` on both: all 18 runs' fingerprints identical, the ghosts written byte-identical, origin/main's
  seven ghosts replayed on the branch each ending in the finish.
- **Front page**: **28 of 28 byte-identical** (`docs/games/handbook/scripts/frontgate.sh` against `/tmp/shots-before-jernhaugen`, the front
  page built from the branch and served on 5180; the kit and the front page untouched).
- **tsc**: clean inside `apps/viking`, `apps/landing`, `apps/iron-maze`, `packages/maze` and `packages/pixelkit`, and from the repository's
  root with the workspace's TypeScript 5.9.3 on each (`-p`).
- **Build**: `bun run build` at the root clean (every app).
- **Tests**: `bun test` green in all four: `packages/pixelkit` 157, `packages/maze` 264, `apps/landing` 18, `apps/viking` 562 pass, 0 fail
  (562 on origin/main too: no test file added; `alive/answers.test.ts` and `render/reduced.test.ts` hold the new kinds and levels, each new
  hold shown to fail on a planted fault, item 2).
- **Sizes**: the first script **56,010 to 56,011 bytes** by GNU gzip of the root build's (its raw length the same, 138,474: only the chunks'
  hashed names it carries changed; nothing of order 55's drawing is in it, Langkaia's gulls included: `alive/langkaiaanswers.ts` is in
  `feel`'s file and Langkaia's own file is untouched). Grown (GNU gzip of each file, origin/main to the branch): `feel`'s file 58,487 to 59,695 (+1,208: the new kinds, birds and
  Langkaia's gulls), Østensjøvannet's 8,468 to 9,077 (+609: the mallards' letter maps and the reeds' memory), Ekeberg's 10,660 to 10,991
  (+331), Akerselva's 14,996 to 15,324 (+328), Slottet's 17,335 to 17,573 (+238), Akershus's 8,200 to 8,271 (+71), Rådhuset's 7,943 to
  7,980 (+37: the bells' shine), Gamlebyen's 18,617 to 18,649 (+32: the stockfish), Vigelandsparken's 9,729 to 9,737 (+8); Nordmarka's
  11,945 to 11,893 (52 fewer: the rings out); every other file within 5 bytes (its imports' hashed names).
- **Cost a frame**: `tools/glance/perf.ts` at 390 x 844 on both builds, 426 places: every walk place of every level by day and under its
  sky (380), and every new or mended answer's place in place at its middle moment, by day and under its sky (46). **No place draws more
  than 9 rectangles more**: Vigelandsparken's sparrows flying off over the petals lying on the path, +9 (four petals off a bed lying four
  seconds where three lay three); the petals falling, +1; 422 places draw the same, none fewer. Everything new is a copy of a piece:
  copies a frame at most +13 (Akershus's grass on the long wall with the jackdaws there, column 198), +8 to +12 at Akerselva's banks,
  Ekeberg's long grass and the blackbird, and Akershus's new flock; 92 places copy more, none fewer. The order's limit is +40 rectangles.
- **Pictures of every level**: the walk (every level every 22 columns at 390 x 844, by day and under its sky, `bin/walkdiff.py`) from both builds, 380
  pictures each: **284 byte-identical**; the 96 that differ (by day and under the sky alike, 48 places), each where a thing of this order
  stands: Akerselva columns 0 to 242 (the bank's plants; the pigeons on Hjula's sills at 110), Akershus 154 to 220 (the grass on the three
  walks, the jackdaws on the long wall), Ekeberg 0 to 220 (the long grass; the blackbird in the ring at 88), Gamlebyen 176 and 198 (the
  stall's stockfish), Holmenkollen 0 and 154 (a print where he stood, darker), Langkaia 0 to 44 (the gulls on the bollards at 13 and 49),
  Østensjøvannet 88 (the mallards under the hide), Rådhuset 0, 22, 110, 132, 176, 198 (the bells' shine), Slottet 0 to 198 (the crowd's
  flags held up beside him where he stands; the pigeons on the square at 198). No other level differs anywhere: Nordmarka's rings and
  Vigelandsparken's petals are drawn only when he lands or passes, and the reeds at rest are the same pixels as before.
- **LEVELS.html's pictures** (`tools/pictures.ts` from the branch's build): of the eleven levels whose drawing changed, three pictures
  changed and are committed: `04-slottet` (the flag of the one in the crowd by him held up higher), `05-holmenkollen` (the darker print
  under him), `06-akerselva` (the bank's plants); their words say so. The other eight came out byte-identical. The FACTS block is unchanged
  (`tools/facts.ts`: no level's geometry changed).
- **The page of every figure** (`bun tools/figures.ts`, into `~/.cache/claude-scratch-larshansen/o55/figures/`; origin/main's in
  `figures-before/`): 181 sheets where there were 176. **New** (5): `answer-pigeon`, `answer-blackbird`, `answer-gull`, `answer-mallard
  drake` (the drake and the duck, afloat and dabbling, both ways), `answer-bank plants`. **Changed** (4): `answer-grass` (Ekeberg's long
  grass a row of its own), `prop-bell` and `carrier-radhuset` (the bells' shine), `prop-market stall` (the stockfish). The other 172
  byte-identical; in `figures.json` the five and their states in both languages.
- **Reduced motion**: nothing new moves (`render/reduced.test.ts` part 8, and the scenery walk, which draws the answers at rest).
- **The suite's time**: (`suite.sh`: the branch and origin/main in turn, alone, nothing else running), two rounds: the branch 265.9 and 269.6 s
  against origin/main's 259.8 and 263.8 s; then, with the answers' route test drawing every eighth step where it drew every fourth, 269.2
  and 267.0 s against 261.9 and 263.4 s; 562 tests on both. The mean of the four is **267.9 s against 262.2 s, +5.7 s, over the 5 s the
  order allows** (a departure, below). Where it goes: `alive/answers.test.ts` 2.5 to 4.3 s in the suite (it plays six more levels' routes
  with their answers; the route's own steps are most of it); `render/reduced.test.ts` alone takes the same on both trees (45.9 and 45.7 s;
  its scenery walk 18.8 and 19.0 s), and in the suite about 5 s more on the branch, after the files before it (`timing/suite-*.xml`).

## For Lars to judge

- Do the footprints at Holmenkollen now read as prints in the snow? Are the petals seen on Vigelandsparken's path, the stall's stockfish
  read as fish, the bells' shine as a sparkle?
- Do the new birds read as birds of their places (pigeons on a mill's sills and on the palace square, a blackbird in Ekeberg's steel ring,
  gulls on Langkaia's bollards, mallards under Østensjøvannet's bird hide) and never as something to stomp or take? They are small,
  unoutlined, and fly or paddle away from him.
- Does Slottet's crowd lifting its flags as he passes read as people cheering him on, or as flicker? Do Østensjøvannet's reeds read as
  parting round him?
- With reduced motion: does a flock drawn once in the air for a second read better than one that is simply gone?
- None of it makes a sound, none of it has been seen at speed or on a real phone; the motion only in stepped strips.

## Departures, doubts, found and not fixed

- **Item 2's three optional levels given nothing** (Bjørvika, Stortinget, the encore), each with why above; the order allowed it ("only if
  something of the place plainly fits ... else say why not"). Stortinget's newspaper page is the one that could be built: it needs a kind of
  its own and would be a pixel or two tall on the pale platform; named for a later order.
- **Langkaia got gulls on two bollards, not every bollard**: of the quay's eight, the others have a coin, an enemy or a bench beside or over
  them, or a glammed gull flying over. Its own file is untouched (`answers.test.ts` holds that it does not import the answers); the first
  script's bytes moved only by the chunks' hashed names (see "Measures").
- **Østensjøvannet's quiet stretch is where it was** (the island, columns 104 to 140): its answers are at the reeds and the bird hide, and
  the island's nests are the gulls' warning; it was marked 1 before and is.
- **Birds moved after the first strips**: the first placements (Ekeberg's blackbirds on two slabs, Akershus's new jackdaws at the guard's
  feet, four gulls at Langkaia, a pigeon by the rat at Akerselva) were found beside coins, guards, rats and a glammed gull by `bin/near.ts`,
  moved, and every strip, picture, the walk, perf and the census taken again from the build after the move.
- **Order 54's answers near coins were left**: `near.ts` lists order 54's jackdaws and sparrows within a tile or two of a coin at Akershus
  and Rådhuset; they read as birds at 1:1 and were not this order's to move (named for Lars's eye).
- **The viking suite is 5.7 s slower than origin/main's the same hour** (mean of four runs each, alone), where the order allows 5:
  `alive/answers.test.ts` plays six more levels' routes (about 1.6 s, mostly the play's own steps), and `render/reduced.test.ts`, the same
  on both trees alone, takes about 5 s more in the suite after the files before it; drawing the answers every eighth step of the route
  test instead of every fourth changed nothing measurable. Not found further; named for the planner (the spread of origin/main's own runs
  was 259.8 to 263.8 s).
- **"No bird beside a coin" is held by a scratch script, not a test** (`bin/near.ts`): order 54's flocks at Akershus and Rådhuset and its
  sparrows by a statue at Vigelandsparken would each need naming in a test; it is a rule in DESIGN and ADR 0051 for whoever places the
  next bird.
- **The `ripples` kind is unused** (Rådhuset's and Nordmarka's rings both taken out); kept in the kit for open, lit water.
- **The reeds' parting** is drawn by Østensjøvannet's own `reeds` from the kit's memory (`tufts(..., own)`), so the page of every figure has
  no sheet for it (the reeds are scenery, drawn as before).
- **Which build each picture is from**: item 1's look from origin/main's build (5184); every strip, picture in place, the walk's branch half,
  perf and the census from the branch's final build (5186, the drawing of `98275a5`, its last commit; the one after it changes a test only); the mends' pairs taken again from
  it after the walk.
- **Not checked**: anything at speed, on a real phone, or heard. The pictures at 390 x 844 are at a pixel ratio of 1.
